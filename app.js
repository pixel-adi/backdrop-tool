(()=>{var yd=0,Lc=1,wd=2;var Lh=1,Md=2,un=3,In=0,st=1,Mt=2,Jt=0,Ri=1,vr=2,Uc=3,Fc=4,Sd=5,jn=100,bd=101,Ed=102,Td=103,Pd=104,Cd=200,Dd=201,Rd=202,Id=203,ao=204,oo=205,Ld=206,Ud=207,Fd=208,Nd=209,Bd=210,Od=211,zd=212,kd=213,Hd=214,lo=0,co=1,ho=2,Fi=3,uo=4,fo=5,po=6,mo=7,Uh=0,Vd=1,Gd=2,Rn=0,wl=1,Ml=2,Sl=3,bl=4,Wd=5,El=6,Tl=7;var Fh=300,Ni=301,Bi=302,go=303,vo=304,kr=306,xo=1e3,Ai=1001,_o=1002,je=1003,Xd=1004;var Xs=1005;var $t=1006,Ra=1007;var Zt=1008;var mn=1009,Nh=1010,Bh=1011,ys=1012,Pl=1013,ei=1014,Lt=1015,pt=1016,Cl=1017,Dl=1018,Oi=1020,Oh=35902,zh=1021,kh=1022,Ut=1023,Hh=1024,Vh=1025,Ii=1026,zi=1027,Hr=1028,Rl=1029,Gh=1030,Il=1031;var Ll=1033,dr=33776,fr=33777,pr=33778,mr=33779,yo=35840,wo=35841,Mo=35842,So=35843,bo=36196,Eo=37492,To=37496,Po=37808,Co=37809,Do=37810,Ro=37811,Io=37812,Lo=37813,Uo=37814,Fo=37815,No=37816,Bo=37817,Oo=37818,zo=37819,ko=37820,Ho=37821,gr=36492,Vo=36494,Go=36495,Wh=36283,Wo=36284,Xo=36285,qo=36286;var xr=2300,Yo=2301,Ia=2302,Nc=2400,Bc=2401,Oc=2402;var qd=3200,Yd=3201;var $d=0,Zd=1,Dn="",ze="srgb",Wi="srgb-linear",Vr="linear",oe="srgb";var pi=7680;var zc=519,Jd=512,jd=513,Qd=514,Xh=515,Kd=516,Af=517,ef=518,tf=519,kc=35044;var Hc="300 es",fn=2e3,_r=2001,Ln=class{addEventListener(A,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[A]===void 0&&(n[A]=[]),n[A].indexOf(e)===-1&&n[A].push(e)}hasEventListener(A,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[A]!==void 0&&n[A].indexOf(e)!==-1}removeEventListener(A,e){if(this._listeners===void 0)return;let i=this._listeners[A];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let n=this._listeners[A.type];if(n!==void 0){A.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,A);A.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var La=Math.PI/180,$o=180/Math.PI;function Es(){let t=Math.random()*4294967295|0,A=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[t&255]+We[t>>8&255]+We[t>>16&255]+We[t>>24&255]+"-"+We[A&255]+We[A>>8&255]+"-"+We[A>>16&15|64]+We[A>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function it(t,A,e){return Math.max(A,Math.min(e,t))}function nf(t,A){return(t%A+A)%A}function Ua(t,A,e){return(1-e)*t+e*A}function ds(t,A){switch(A.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function nt(t,A){switch(A.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var kA=class t{constructor(A=0,e=0){t.prototype.isVector2=!0,this.x=A,this.y=e}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,e){return this.x=A,this.y=e,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let e=this.x,n=this.y,i=A.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,e){return this.x=Math.max(A.x,Math.min(e.x,this.x)),this.y=Math.max(A.y,Math.min(e.y,this.y)),this}clampScalar(A,e){return this.x=Math.max(A,Math.min(e,this.x)),this.y=Math.max(A,Math.min(e,this.y)),this}clampLength(A,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(A,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(A)/e;return Math.acos(it(n,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,n=this.y-A.y;return e*e+n*n}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this}lerpVectors(A,e,n){return this.x=A.x+(e.x-A.x)*n,this.y=A.y+(e.y-A.y)*n,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this}rotateAround(A,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-A.x,r=this.y-A.y;return this.x=s*n-r*i+A.x,this.y=s*i+r*n+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},XA=class t{constructor(A,e,n,i,s,r,a,o,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,e,n,i,s,r,a,o,c)}set(A,e,n,i,s,r,a,o,c){let l=this.elements;return l[0]=A,l[1]=i,l[2]=a,l[3]=e,l[4]=s,l[5]=o,l[6]=n,l[7]=r,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let e=this.elements,n=A.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(A,e,n){return A.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let e=A.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let n=A.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],l=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=i[0],f=i[3],h=i[6],E=i[1],b=i[4],M=i[7],O=i[2],T=i[5],C=i[8];return s[0]=r*x+a*E+o*O,s[3]=r*f+a*b+o*T,s[6]=r*h+a*M+o*C,s[1]=c*x+l*E+u*O,s[4]=c*f+l*b+u*T,s[7]=c*h+l*M+u*C,s[2]=d*x+p*E+g*O,s[5]=d*f+p*b+g*T,s[8]=d*h+p*M+g*C,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[3]*=A,e[6]*=A,e[1]*=A,e[4]*=A,e[7]*=A,e[2]*=A,e[5]*=A,e[8]*=A,this}determinant(){let A=this.elements,e=A[0],n=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],c=A[7],l=A[8];return e*r*l-e*a*c-n*s*l+n*a*o+i*s*c-i*r*o}invert(){let A=this.elements,e=A[0],n=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],c=A[7],l=A[8],u=l*r-a*c,d=a*o-l*s,p=c*s-r*o,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return A[0]=u*x,A[1]=(i*c-l*n)*x,A[2]=(a*n-i*r)*x,A[3]=d*x,A[4]=(l*e-i*o)*x,A[5]=(i*s-a*e)*x,A[6]=p*x,A[7]=(n*o-c*e)*x,A[8]=(r*e-n*s)*x,this}transpose(){let A,e=this.elements;return A=e[1],e[1]=e[3],e[3]=A,A=e[2],e[2]=e[6],e[6]=A,A=e[5],e[5]=e[7],e[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let e=this.elements;return A[0]=e[0],A[1]=e[3],A[2]=e[6],A[3]=e[1],A[4]=e[4],A[5]=e[7],A[6]=e[2],A[7]=e[5],A[8]=e[8],this}setUvTransform(A,e,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+A,-i*c,i*o,-i*(-c*r+o*a)+a+e,0,0,1),this}scale(A,e){return this.premultiply(Fa.makeScale(A,e)),this}rotate(A){return this.premultiply(Fa.makeRotation(-A)),this}translate(A,e){return this.premultiply(Fa.makeTranslation(A,e)),this}makeTranslation(A,e){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,e,0,0,1),this}makeRotation(A){let e=Math.cos(A),n=Math.sin(A);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(A,e){return this.set(A,0,0,0,e,0,0,0,1),this}equals(A){let e=this.elements,n=A.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(A,e=0){for(let n=0;n<9;n++)this.elements[n]=A[n+e];return this}toArray(A=[],e=0){let n=this.elements;return A[e]=n[0],A[e+1]=n[1],A[e+2]=n[2],A[e+3]=n[3],A[e+4]=n[4],A[e+5]=n[5],A[e+6]=n[6],A[e+7]=n[7],A[e+8]=n[8],A}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new XA;function qh(t){for(let A=t.length-1;A>=0;--A)if(t[A]>=65535)return!0;return!1}function yr(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function sf(){let t=yr("canvas");return t.style.display="block",t}var Vc={};function vs(t){t in Vc||(Vc[t]=!0,console.warn(t))}function rf(t,A,e){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(A,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function af(t){let A=t.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function of(t){let A=t.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var KA={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(t,A,e){return this.enabled===!1||A===e||!A||!e||(this.spaces[A].transfer===oe&&(t.r=pn(t.r),t.g=pn(t.g),t.b=pn(t.b)),this.spaces[A].primaries!==this.spaces[e].primaries&&(t.applyMatrix3(this.spaces[A].toXYZ),t.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(t.r=Li(t.r),t.g=Li(t.g),t.b=Li(t.b))),t},fromWorkingColorSpace:function(t,A){return this.convert(t,this.workingColorSpace,A)},toWorkingColorSpace:function(t,A){return this.convert(t,A,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Dn?Vr:this.spaces[t].transfer},getLuminanceCoefficients:function(t,A=this.workingColorSpace){return t.fromArray(this.spaces[A].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,A,e){return t.copy(this.spaces[A].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function pn(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Li(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Gc=[.64,.33,.3,.6,.15,.06],Wc=[.2126,.7152,.0722],Xc=[.3127,.329],qc=new XA().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yc=new XA().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);KA.define({[Wi]:{primaries:Gc,whitePoint:Xc,transfer:Vr,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:Wc,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:Gc,whitePoint:Xc,transfer:oe,toXYZ:qc,fromXYZ:Yc,luminanceCoefficients:Wc,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});var mi,Zo=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let e;if(A instanceof HTMLCanvasElement)e=A;else{mi===void 0&&(mi=yr("canvas")),mi.width=A.width,mi.height=A.height;let n=mi.getContext("2d");A instanceof ImageData?n.putImageData(A,0,0):n.drawImage(A,0,0,A.width,A.height),e=mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let e=yr("canvas");e.width=A.width,e.height=A.height;let n=e.getContext("2d");n.drawImage(A,0,0,A.width,A.height);let i=n.getImageData(0,0,A.width,A.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=pn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(A.data){let e=A.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pn(e[n]/255)*255):e[n]=pn(e[n]);return{data:e,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},lf=0,wr=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Es(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(Na(i[r].image)):s.push(Na(i[r]))}else s=Na(i);n.url=s}return e||(A.images[this.uuid]=n),n}};function Na(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Zo.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cf=0,rt=class t extends Ln{constructor(A=t.DEFAULT_IMAGE,e=t.DEFAULT_MAPPING,n=Ai,i=Ai,s=$t,r=Zt,a=Ut,o=mn,c=t.DEFAULT_ANISOTROPY,l=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Es(),this.name="",this.source=new wr(A),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new kA(0,0),this.repeat=new kA(1,1),this.center=new kA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new XA,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let e=A===void 0||typeof A=="string";if(!e&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(A.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==Fh)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case xo:A.x=A.x-Math.floor(A.x);break;case Ai:A.x=A.x<0?0:1;break;case _o:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case xo:A.y=A.y-Math.floor(A.y);break;case Ai:A.y=A.y<0?0:1;break;case _o:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};rt.DEFAULT_IMAGE=null;rt.DEFAULT_MAPPING=Fh;rt.DEFAULT_ANISOTROPY=1;var ye=class t{constructor(A=0,e=0,n=0,i=1){t.prototype.isVector4=!0,this.x=A,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,e,n,i){return this.x=A,this.y=e,this.z=n,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this.w=A.w+e.w,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this.w+=A.w*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this.w=A.w-e.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let e=this.x,n=this.y,i=this.z,s=this.w,r=A.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let e=Math.sqrt(1-A.w*A.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/e,this.y=A.y/e,this.z=A.z/e),this}setAxisAngleFromRotationMatrix(A){let e,n,i,s,o=A.elements,c=o[0],l=o[4],u=o[8],d=o[1],p=o[5],g=o[9],x=o[2],f=o[6],h=o[10];if(Math.abs(l-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(l+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,M=(p+1)/2,O=(h+1)/2,T=(l+d)/4,C=(u+x)/4,B=(g+f)/4;return b>M&&b>O?b<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(b),i=T/n,s=C/n):M>O?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=T/i,s=B/i):O<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(O),n=C/s,i=B/s),this.set(n,i,s,e),this}let E=Math.sqrt((f-g)*(f-g)+(u-x)*(u-x)+(d-l)*(d-l));return Math.abs(E)<.001&&(E=1),this.x=(f-g)/E,this.y=(u-x)/E,this.z=(d-l)/E,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,e){return this.x=Math.max(A.x,Math.min(e.x,this.x)),this.y=Math.max(A.y,Math.min(e.y,this.y)),this.z=Math.max(A.z,Math.min(e.z,this.z)),this.w=Math.max(A.w,Math.min(e.w,this.w)),this}clampScalar(A,e){return this.x=Math.max(A,Math.min(e,this.x)),this.y=Math.max(A,Math.min(e,this.y)),this.z=Math.max(A,Math.min(e,this.z)),this.w=Math.max(A,Math.min(e,this.w)),this}clampLength(A,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(A,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this.w+=(A.w-this.w)*e,this}lerpVectors(A,e,n){return this.x=A.x+(e.x-A.x)*n,this.y=A.y+(e.y-A.y)*n,this.z=A.z+(e.z-A.z)*n,this.w=A.w+(e.w-A.w)*n,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this.w=A[e+3],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A[e+3]=this.w,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this.w=A.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jo=class extends Ln{constructor(A=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=A,this.height=e,this.depth=1,this.scissor=new ye(0,0,A,e),this.scissorTest=!1,this.viewport=new ye(0,0,A,e);let i={width:A,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new rt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,e,n=1){if(this.width!==A||this.height!==e||this.depth!==n){this.width=A,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=A,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,A,e),this.scissor.set(0,0,A,e)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let n=0,i=A.textures.length;n<i;n++)this.textures[n]=A.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},A.texture.image);return this.texture.source=new wr(e),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends Jo{constructor(A=1,e=1,n={}){super(A,e,n),this.isWebGLRenderTarget=!0}},Mr=class extends rt{constructor(A=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends rt{constructor(A=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:e,height:n,depth:i},this.magFilter=je,this.minFilter=je,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(A=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=A,this._y=e,this._z=n,this._w=i}static slerpFlat(A,e,n,i,s,r,a){let o=n[i+0],c=n[i+1],l=n[i+2],u=n[i+3],d=s[r+0],p=s[r+1],g=s[r+2],x=s[r+3];if(a===0){A[e+0]=o,A[e+1]=c,A[e+2]=l,A[e+3]=u;return}if(a===1){A[e+0]=d,A[e+1]=p,A[e+2]=g,A[e+3]=x;return}if(u!==x||o!==d||c!==p||l!==g){let f=1-a,h=o*d+c*p+l*g+u*x,E=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){let O=Math.sqrt(b),T=Math.atan2(O,h*E);f=Math.sin(f*T)/O,a=Math.sin(a*T)/O}let M=a*E;if(o=o*f+d*M,c=c*f+p*M,l=l*f+g*M,u=u*f+x*M,f===1-a){let O=1/Math.sqrt(o*o+c*c+l*l+u*u);o*=O,c*=O,l*=O,u*=O}}A[e]=o,A[e+1]=c,A[e+2]=l,A[e+3]=u}static multiplyQuaternionsFlat(A,e,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],l=n[i+3],u=s[r],d=s[r+1],p=s[r+2],g=s[r+3];return A[e]=a*g+l*u+o*p-c*d,A[e+1]=o*g+l*d+c*u-a*p,A[e+2]=c*g+l*p+a*d-o*u,A[e+3]=l*g-a*u-o*d-c*p,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,e,n,i){return this._x=A,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,e=!0){let n=A._x,i=A._y,s=A._z,r=A._order,a=Math.cos,o=Math.sin,c=a(n/2),l=a(i/2),u=a(s/2),d=o(n/2),p=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=d*l*u+c*p*g,this._y=c*p*u-d*l*g,this._z=c*l*g+d*p*u,this._w=c*l*u-d*p*g;break;case"YXZ":this._x=d*l*u+c*p*g,this._y=c*p*u-d*l*g,this._z=c*l*g-d*p*u,this._w=c*l*u+d*p*g;break;case"ZXY":this._x=d*l*u-c*p*g,this._y=c*p*u+d*l*g,this._z=c*l*g+d*p*u,this._w=c*l*u-d*p*g;break;case"ZYX":this._x=d*l*u-c*p*g,this._y=c*p*u+d*l*g,this._z=c*l*g-d*p*u,this._w=c*l*u+d*p*g;break;case"YZX":this._x=d*l*u+c*p*g,this._y=c*p*u+d*l*g,this._z=c*l*g-d*p*u,this._w=c*l*u-d*p*g;break;case"XZY":this._x=d*l*u-c*p*g,this._y=c*p*u-d*l*g,this._z=c*l*g+d*p*u,this._w=c*l*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,e){let n=e/2,i=Math.sin(n);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(A){let e=A.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(l-o)*p,this._y=(s-c)*p,this._z=(r-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(l-o)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(o+l)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(r-i)/p,this._x=(s+c)/p,this._y=(o+l)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(A,e){let n=A.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=n):(this._x=0,this._y=-A.z,this._z=A.y,this._w=n)):(this._x=A.y*e.z-A.z*e.y,this._y=A.z*e.x-A.x*e.z,this._z=A.x*e.y-A.y*e.x,this._w=n),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(it(this.dot(A),-1,1)))}rotateTowards(A,e){let n=this.angleTo(A);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,e){let n=A._x,i=A._y,s=A._z,r=A._w,a=e._x,o=e._y,c=e._z,l=e._w;return this._x=n*l+r*a+i*c-s*o,this._y=i*l+r*o+s*a-n*c,this._z=s*l+r*c+n*o-i*a,this._w=r*l-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(A,e){if(e===0)return this;if(e===1)return this.copy(A);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*A._w+n*A._x+i*A._y+s*A._z;if(a<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,a=-a):this.copy(A),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*s+e*this._z,this.normalize(),this}let c=Math.sqrt(o),l=Math.atan2(c,a),u=Math.sin((1-e)*l)/c,d=Math.sin(e*l)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(A,e,n){return this.copy(A).slerp(e,n)}random(){let A=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(e),s*Math.cos(e))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,e=0){return this._x=A[e],this._y=A[e+1],this._z=A[e+2],this._w=A[e+3],this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._w,A}fromBufferAttribute(A,e){return this._x=A.getX(e),this._y=A.getY(e),this._z=A.getZ(e),this._w=A.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class t{constructor(A=0,e=0,n=0){t.prototype.isVector3=!0,this.x=A,this.y=e,this.z=n}set(A,e,n){return n===void 0&&(n=this.z),this.x=A,this.y=e,this.z=n,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,e){switch(A){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,e){return this.x=A.x+e.x,this.y=A.y+e.y,this.z=A.z+e.z,this}addScaledVector(A,e){return this.x+=A.x*e,this.y+=A.y*e,this.z+=A.z*e,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,e){return this.x=A.x-e.x,this.y=A.y-e.y,this.z=A.z-e.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,e){return this.x=A.x*e.x,this.y=A.y*e.y,this.z=A.z*e.z,this}applyEuler(A){return this.applyQuaternion($c.setFromEuler(A))}applyAxisAngle(A,e){return this.applyQuaternion($c.setFromAxisAngle(A,e))}applyMatrix3(A){let e=this.x,n=this.y,i=this.z,s=A.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let e=this.x,n=this.y,i=this.z,s=A.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(A){let e=this.x,n=this.y,i=this.z,s=A.x,r=A.y,a=A.z,o=A.w,c=2*(r*i-a*n),l=2*(a*e-s*i),u=2*(s*n-r*e);return this.x=e+o*c+r*u-a*l,this.y=n+o*l+a*c-s*u,this.z=i+o*u+s*l-r*c,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let e=this.x,n=this.y,i=this.z,s=A.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,e){return this.x=Math.max(A.x,Math.min(e.x,this.x)),this.y=Math.max(A.y,Math.min(e.y,this.y)),this.z=Math.max(A.z,Math.min(e.z,this.z)),this}clampScalar(A,e){return this.x=Math.max(A,Math.min(e,this.x)),this.y=Math.max(A,Math.min(e,this.y)),this.z=Math.max(A,Math.min(e,this.z)),this}clampLength(A,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(A,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,e){return this.x+=(A.x-this.x)*e,this.y+=(A.y-this.y)*e,this.z+=(A.z-this.z)*e,this}lerpVectors(A,e,n){return this.x=A.x+(e.x-A.x)*n,this.y=A.y+(e.y-A.y)*n,this.z=A.z+(e.z-A.z)*n,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,e){let n=A.x,i=A.y,s=A.z,r=e.x,a=e.y,o=e.z;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(A){let e=A.lengthSq();if(e===0)return this.set(0,0,0);let n=A.dot(this)/e;return this.copy(A).multiplyScalar(n)}projectOnPlane(A){return Ba.copy(this).projectOnVector(A),this.sub(Ba)}reflect(A){return this.sub(Ba.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let e=Math.sqrt(this.lengthSq()*A.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(A)/e;return Math.acos(it(n,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let e=this.x-A.x,n=this.y-A.y,i=this.z-A.z;return e*e+n*n+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,e,n){let i=Math.sin(e)*A;return this.x=i*Math.sin(n),this.y=Math.cos(e)*A,this.z=i*Math.cos(n),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,e,n){return this.x=A*Math.sin(e),this.y=n,this.z=A*Math.cos(e),this}setFromMatrixPosition(A){let e=A.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(A){let e=this.setFromMatrixColumn(A,0).length(),n=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(A,e){return this.fromArray(A.elements,e*4)}setFromMatrix3Column(A,e){return this.fromArray(A.elements,e*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,e=0){return this.x=A[e],this.y=A[e+1],this.z=A[e+2],this}toArray(A=[],e=0){return A[e]=this.x,A[e+1]=this.y,A[e+2]=this.z,A}fromBufferAttribute(A,e){return this.x=A.getX(e),this.y=A.getY(e),this.z=A.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(A),this.y=e,this.z=n*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new N,$c=new Un,ti=class{constructor(A=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=e}set(A,e){return this.min.copy(A),this.max.copy(e),this}setFromArray(A){this.makeEmpty();for(let e=0,n=A.length;e<n;e+=3)this.expandByPoint(Dt.fromArray(A,e));return this}setFromBufferAttribute(A){this.makeEmpty();for(let e=0,n=A.count;e<n;e++)this.expandByPoint(Dt.fromBufferAttribute(A,e));return this}setFromPoints(A){this.makeEmpty();for(let e=0,n=A.length;e<n;e++)this.expandByPoint(A[e]);return this}setFromCenterAndSize(A,e){let n=Dt.copy(e).multiplyScalar(.5);return this.min.copy(A).sub(n),this.max.copy(A).add(n),this}setFromObject(A,e=!1){return this.makeEmpty(),this.expandByObject(A,e)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,e=!1){A.updateWorldMatrix(!1,!1);let n=A.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&A.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)A.isMesh===!0?A.getVertexPosition(r,Dt):Dt.fromBufferAttribute(s,r),Dt.applyMatrix4(A.matrixWorld),this.expandByPoint(Dt);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),qs.copy(A.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(A.matrixWorld),this.union(qs)}let i=A.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,e){return e.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,Dt),Dt.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let e,n;return A.normal.x>0?(e=A.normal.x*this.min.x,n=A.normal.x*this.max.x):(e=A.normal.x*this.max.x,n=A.normal.x*this.min.x),A.normal.y>0?(e+=A.normal.y*this.min.y,n+=A.normal.y*this.max.y):(e+=A.normal.y*this.max.y,n+=A.normal.y*this.min.y),A.normal.z>0?(e+=A.normal.z*this.min.z,n+=A.normal.z*this.max.z):(e+=A.normal.z*this.max.z,n+=A.normal.z*this.min.z),e<=-A.constant&&n>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(fs),Ys.subVectors(this.max,fs),gi.subVectors(A.a,fs),vi.subVectors(A.b,fs),xi.subVectors(A.c,fs),Sn.subVectors(vi,gi),bn.subVectors(xi,vi),Wn.subVectors(gi,xi);let e=[0,-Sn.z,Sn.y,0,-bn.z,bn.y,0,-Wn.z,Wn.y,Sn.z,0,-Sn.x,bn.z,0,-bn.x,Wn.z,0,-Wn.x,-Sn.y,Sn.x,0,-bn.y,bn.x,0,-Wn.y,Wn.x,0];return!Oa(e,gi,vi,xi,Ys)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,gi,vi,xi,Ys))?!1:($s.crossVectors(Sn,bn),e=[$s.x,$s.y,$s.z],Oa(e,gi,vi,xi,Ys))}clampPoint(A,e){return e.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,Dt).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(Dt).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(an),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},an=[new N,new N,new N,new N,new N,new N,new N,new N],Dt=new N,qs=new ti,gi=new N,vi=new N,xi=new N,Sn=new N,bn=new N,Wn=new N,fs=new N,Ys=new N,$s=new N,Xn=new N;function Oa(t,A,e,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){Xn.fromArray(t,s);let a=i.x*Math.abs(Xn.x)+i.y*Math.abs(Xn.y)+i.z*Math.abs(Xn.z),o=A.dot(Xn),c=e.dot(Xn),l=n.dot(Xn);if(Math.max(-Math.max(o,c,l),Math.min(o,c,l))>a)return!1}return!0}var hf=new ti,ps=new N,za=new N,ws=class{constructor(A=new N,e=-1){this.isSphere=!0,this.center=A,this.radius=e}set(A,e){return this.center.copy(A),this.radius=e,this}setFromPoints(A,e){let n=this.center;e!==void 0?n.copy(e):hf.setFromPoints(A).getCenter(n);let i=0;for(let s=0,r=A.length;s<r;s++)i=Math.max(i,n.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let e=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=e*e}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,e){let n=this.center.distanceToSquared(A);return e.copy(A),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;ps.subVectors(A,this.center);let e=ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ps,i/n),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(za.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(ps.copy(A.center).add(za)),this.expandByPoint(ps.copy(A.center).sub(za))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},on=new N,ka=new N,Zs=new N,En=new N,Ha=new N,Js=new N,Va=new N,Qo=class{constructor(A=new N,e=new N(0,0,-1)){this.origin=A,this.direction=e}set(A,e){return this.origin.copy(A),this.direction.copy(e),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,e){return e.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,on)),this}closestPointToPoint(A,e){e.subVectors(A,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let e=on.subVectors(A,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(A):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(A))}distanceSqToSegment(A,e,n,i){ka.copy(A).add(e).multiplyScalar(.5),Zs.copy(e).sub(A).normalize(),En.copy(this.origin).sub(ka);let s=A.distanceTo(e)*.5,r=-this.direction.dot(Zs),a=En.dot(this.direction),o=-En.dot(Zs),c=En.lengthSq(),l=Math.abs(1-r*r),u,d,p,g;if(l>0)if(u=r*o-a,d=r*a-o,g=s*l,u>=0)if(d>=-g)if(d<=g){let x=1/l;u*=x,d*=x,p=u*(u+r*d+2*a)+d*(r*u+d+2*o)+c}else d=s,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*o)+c;else d=-s,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*o)+c;else d<=-g?(u=Math.max(0,-(-r*s+a)),d=u>0?-s:Math.min(Math.max(-s,-o),s),p=-u*u+d*(d+2*o)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-o),s),p=d*(d+2*o)+c):(u=Math.max(0,-(r*s+a)),d=u>0?s:Math.min(Math.max(-s,-o),s),p=-u*u+d*(d+2*o)+c);else d=r>0?-s:s,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ka).addScaledVector(Zs,d),p}intersectSphere(A,e){on.subVectors(A.center,this.origin);let n=on.dot(this.direction),i=on.dot(on)-n*n,s=A.radius*A.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;return o<0?null:a<0?this.at(o,e):this.at(a,e)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let e=A.normal.dot(this.direction);if(e===0)return A.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(A.normal)+A.constant)/e;return n>=0?n:null}intersectPlane(A,e){let n=this.distanceToPlane(A);return n===null?null:this.at(n,e)}intersectsPlane(A){let e=A.distanceToPoint(this.origin);return e===0||A.normal.dot(this.direction)*e<0}intersectBox(A,e){let n,i,s,r,a,o,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(A.min.x-d.x)*c,i=(A.max.x-d.x)*c):(n=(A.max.x-d.x)*c,i=(A.min.x-d.x)*c),l>=0?(s=(A.min.y-d.y)*l,r=(A.max.y-d.y)*l):(s=(A.max.y-d.y)*l,r=(A.min.y-d.y)*l),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),u>=0?(a=(A.min.z-d.z)*u,o=(A.max.z-d.z)*u):(a=(A.max.z-d.z)*u,o=(A.min.z-d.z)*u),n>o||a>i)||((a>n||n!==n)&&(n=a),(o<i||i!==i)&&(i=o),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(A){return this.intersectBox(A,on)!==null}intersectTriangle(A,e,n,i,s){Ha.subVectors(e,A),Js.subVectors(n,A),Va.crossVectors(Ha,Js);let r=this.direction.dot(Va),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;En.subVectors(this.origin,A);let o=a*this.direction.dot(Js.crossVectors(En,Js));if(o<0)return null;let c=a*this.direction.dot(Ha.cross(En));if(c<0||o+c>r)return null;let l=-a*En.dot(Va);return l<0?null:this.at(l/r,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class t{constructor(A,e,n,i,s,r,a,o,c,l,u,d,p,g,x,f){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,e,n,i,s,r,a,o,c,l,u,d,p,g,x,f)}set(A,e,n,i,s,r,a,o,c,l,u,d,p,g,x,f){let h=this.elements;return h[0]=A,h[4]=e,h[8]=n,h[12]=i,h[1]=s,h[5]=r,h[9]=a,h[13]=o,h[2]=c,h[6]=l,h[10]=u,h[14]=d,h[3]=p,h[7]=g,h[11]=x,h[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(A){let e=this.elements,n=A.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(A){let e=this.elements,n=A.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(A){let e=A.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(A,e,n){return A.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(A,e,n){return this.set(A.x,e.x,n.x,0,A.y,e.y,n.y,0,A.z,e.z,n.z,0,0,0,0,1),this}extractRotation(A){let e=this.elements,n=A.elements,i=1/_i.setFromMatrixColumn(A,0).length(),s=1/_i.setFromMatrixColumn(A,1).length(),r=1/_i.setFromMatrixColumn(A,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(A){let e=this.elements,n=A.x,i=A.y,s=A.z,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(A.order==="XYZ"){let d=r*l,p=r*u,g=a*l,x=a*u;e[0]=o*l,e[4]=-o*u,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-a*o,e[2]=x-d*c,e[6]=g+p*c,e[10]=r*o}else if(A.order==="YXZ"){let d=o*l,p=o*u,g=c*l,x=c*u;e[0]=d+x*a,e[4]=g*a-p,e[8]=r*c,e[1]=r*u,e[5]=r*l,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=r*o}else if(A.order==="ZXY"){let d=o*l,p=o*u,g=c*l,x=c*u;e[0]=d-x*a,e[4]=-r*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*l,e[9]=x-d*a,e[2]=-r*c,e[6]=a,e[10]=r*o}else if(A.order==="ZYX"){let d=r*l,p=r*u,g=a*l,x=a*u;e[0]=o*l,e[4]=g*c-p,e[8]=d*c+x,e[1]=o*u,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*o,e[10]=r*o}else if(A.order==="YZX"){let d=r*o,p=r*c,g=a*o,x=a*c;e[0]=o*l,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=r*l,e[9]=-a*l,e[2]=-c*l,e[6]=p*u+g,e[10]=d-x*u}else if(A.order==="XZY"){let d=r*o,p=r*c,g=a*o,x=a*c;e[0]=o*l,e[4]=-u,e[8]=c*l,e[1]=d*u+x,e[5]=r*l,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*l,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(A){return this.compose(uf,A,df)}lookAt(A,e,n){let i=this.elements;return ut.subVectors(A,e),ut.lengthSq()===0&&(ut.z=1),ut.normalize(),Tn.crossVectors(n,ut),Tn.lengthSq()===0&&(Math.abs(n.z)===1?ut.x+=1e-4:ut.z+=1e-4,ut.normalize(),Tn.crossVectors(n,ut)),Tn.normalize(),js.crossVectors(ut,Tn),i[0]=Tn.x,i[4]=js.x,i[8]=ut.x,i[1]=Tn.y,i[5]=js.y,i[9]=ut.y,i[2]=Tn.z,i[6]=js.z,i[10]=ut.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,e){let n=A.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],l=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],f=n[10],h=n[14],E=n[3],b=n[7],M=n[11],O=n[15],T=i[0],C=i[4],B=i[8],w=i[12],_=i[1],D=i[5],Q=i[9],X=i[13],K=i[2],nA=i[6],j=i[10],rA=i[14],q=i[3],mA=i[7],_A=i[11],CA=i[15];return s[0]=r*T+a*_+o*K+c*q,s[4]=r*C+a*D+o*nA+c*mA,s[8]=r*B+a*Q+o*j+c*_A,s[12]=r*w+a*X+o*rA+c*CA,s[1]=l*T+u*_+d*K+p*q,s[5]=l*C+u*D+d*nA+p*mA,s[9]=l*B+u*Q+d*j+p*_A,s[13]=l*w+u*X+d*rA+p*CA,s[2]=g*T+x*_+f*K+h*q,s[6]=g*C+x*D+f*nA+h*mA,s[10]=g*B+x*Q+f*j+h*_A,s[14]=g*w+x*X+f*rA+h*CA,s[3]=E*T+b*_+M*K+O*q,s[7]=E*C+b*D+M*nA+O*mA,s[11]=E*B+b*Q+M*j+O*_A,s[15]=E*w+b*X+M*rA+O*CA,this}multiplyScalar(A){let e=this.elements;return e[0]*=A,e[4]*=A,e[8]*=A,e[12]*=A,e[1]*=A,e[5]*=A,e[9]*=A,e[13]*=A,e[2]*=A,e[6]*=A,e[10]*=A,e[14]*=A,e[3]*=A,e[7]*=A,e[11]*=A,e[15]*=A,this}determinant(){let A=this.elements,e=A[0],n=A[4],i=A[8],s=A[12],r=A[1],a=A[5],o=A[9],c=A[13],l=A[2],u=A[6],d=A[10],p=A[14],g=A[3],x=A[7],f=A[11],h=A[15];return g*(+s*o*u-i*c*u-s*a*d+n*c*d+i*a*p-n*o*p)+x*(+e*o*p-e*c*d+s*r*d-i*r*p+i*c*l-s*o*l)+f*(+e*c*u-e*a*p-s*r*u+n*r*p+s*a*l-n*c*l)+h*(-i*a*l-e*o*u+e*a*d+i*r*u-n*r*d+n*o*l)}transpose(){let A=this.elements,e;return e=A[1],A[1]=A[4],A[4]=e,e=A[2],A[2]=A[8],A[8]=e,e=A[6],A[6]=A[9],A[9]=e,e=A[3],A[3]=A[12],A[12]=e,e=A[7],A[7]=A[13],A[13]=e,e=A[11],A[11]=A[14],A[14]=e,this}setPosition(A,e,n){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=e,i[14]=n),this}invert(){let A=this.elements,e=A[0],n=A[1],i=A[2],s=A[3],r=A[4],a=A[5],o=A[6],c=A[7],l=A[8],u=A[9],d=A[10],p=A[11],g=A[12],x=A[13],f=A[14],h=A[15],E=u*f*c-x*d*c+x*o*p-a*f*p-u*o*h+a*d*h,b=g*d*c-l*f*c-g*o*p+r*f*p+l*o*h-r*d*h,M=l*x*c-g*u*c+g*a*p-r*x*p-l*a*h+r*u*h,O=g*u*o-l*x*o-g*a*d+r*x*d+l*a*f-r*u*f,T=e*E+n*b+i*M+s*O;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return A[0]=E*C,A[1]=(x*d*s-u*f*s-x*i*p+n*f*p+u*i*h-n*d*h)*C,A[2]=(a*f*s-x*o*s+x*i*c-n*f*c-a*i*h+n*o*h)*C,A[3]=(u*o*s-a*d*s-u*i*c+n*d*c+a*i*p-n*o*p)*C,A[4]=b*C,A[5]=(l*f*s-g*d*s+g*i*p-e*f*p-l*i*h+e*d*h)*C,A[6]=(g*o*s-r*f*s-g*i*c+e*f*c+r*i*h-e*o*h)*C,A[7]=(r*d*s-l*o*s+l*i*c-e*d*c-r*i*p+e*o*p)*C,A[8]=M*C,A[9]=(g*u*s-l*x*s-g*n*p+e*x*p+l*n*h-e*u*h)*C,A[10]=(r*x*s-g*a*s+g*n*c-e*x*c-r*n*h+e*a*h)*C,A[11]=(l*a*s-r*u*s-l*n*c+e*u*c+r*n*p-e*a*p)*C,A[12]=O*C,A[13]=(l*x*i-g*u*i+g*n*d-e*x*d-l*n*f+e*u*f)*C,A[14]=(g*a*i-r*x*i-g*n*o+e*x*o+r*n*f-e*a*f)*C,A[15]=(r*u*i-l*a*i+l*n*o-e*u*o-r*n*d+e*a*d)*C,this}scale(A){let e=this.elements,n=A.x,i=A.y,s=A.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,e=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],n=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(A,e,n){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(A){let e=Math.cos(A),n=Math.sin(A);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(A){let e=Math.cos(A),n=Math.sin(A);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(A){let e=Math.cos(A),n=Math.sin(A);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=A.x,a=A.y,o=A.z,c=s*r,l=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,l*a+n,l*o-i*r,0,c*o-i*a,l*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(A,e,n){return this.set(A,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(A,e,n,i,s,r){return this.set(1,n,s,0,A,1,r,0,e,i,1,0,0,0,0,1),this}compose(A,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,o=e._w,c=s+s,l=r+r,u=a+a,d=s*c,p=s*l,g=s*u,x=r*l,f=r*u,h=a*u,E=o*c,b=o*l,M=o*u,O=n.x,T=n.y,C=n.z;return i[0]=(1-(x+h))*O,i[1]=(p+M)*O,i[2]=(g-b)*O,i[3]=0,i[4]=(p-M)*T,i[5]=(1-(d+h))*T,i[6]=(f+E)*T,i[7]=0,i[8]=(g+b)*C,i[9]=(f-E)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,e,n){let i=this.elements,s=_i.set(i[0],i[1],i[2]).length(),r=_i.set(i[4],i[5],i[6]).length(),a=_i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),A.x=i[12],A.y=i[13],A.z=i[14],Rt.copy(this);let c=1/s,l=1/r,u=1/a;return Rt.elements[0]*=c,Rt.elements[1]*=c,Rt.elements[2]*=c,Rt.elements[4]*=l,Rt.elements[5]*=l,Rt.elements[6]*=l,Rt.elements[8]*=u,Rt.elements[9]*=u,Rt.elements[10]*=u,e.setFromRotationMatrix(Rt),n.x=s,n.y=r,n.z=a,this}makePerspective(A,e,n,i,s,r,a=fn){let o=this.elements,c=2*s/(e-A),l=2*s/(n-i),u=(e+A)/(e-A),d=(n+i)/(n-i),p,g;if(a===fn)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===_r)p=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=c,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=l,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=g,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(A,e,n,i,s,r,a=fn){let o=this.elements,c=1/(e-A),l=1/(n-i),u=1/(r-s),d=(e+A)*c,p=(n+i)*l,g,x;if(a===fn)g=(r+s)*u,x=-2*u;else if(a===_r)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=2*c,o[4]=0,o[8]=0,o[12]=-d,o[1]=0,o[5]=2*l,o[9]=0,o[13]=-p,o[2]=0,o[6]=0,o[10]=x,o[14]=-g,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(A){let e=this.elements,n=A.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(A,e=0){for(let n=0;n<16;n++)this.elements[n]=A[n+e];return this}toArray(A=[],e=0){let n=this.elements;return A[e]=n[0],A[e+1]=n[1],A[e+2]=n[2],A[e+3]=n[3],A[e+4]=n[4],A[e+5]=n[5],A[e+6]=n[6],A[e+7]=n[7],A[e+8]=n[8],A[e+9]=n[9],A[e+10]=n[10],A[e+11]=n[11],A[e+12]=n[12],A[e+13]=n[13],A[e+14]=n[14],A[e+15]=n[15],A}},_i=new N,Rt=new we,uf=new N(0,0,0),df=new N(1,1,1),Tn=new N,js=new N,ut=new N,Zc=new we,Jc=new Un,gn=class t{constructor(A=0,e=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,e,n,i=this._order){return this._x=A,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,e=this._order,n=!0){let i=A.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],l=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(o,s));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(o,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-it(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(A,e,n){return Zc.makeRotationFromQuaternion(A),this.setFromRotationMatrix(Zc,e,n)}setFromVector3(A,e=this._order){return this.set(A.x,A.y,A.z,e)}reorder(A){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],e=0){return A[e]=this._x,A[e+1]=this._y,A[e+2]=this._z,A[e+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gn.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},ff=0,jc=new N,yi=new Un,ln=new we,Qs=new N,ms=new N,pf=new N,mf=new Un,Qc=new N(1,0,0),Kc=new N(0,1,0),Ah=new N(0,0,1),eh={type:"added"},gf={type:"removed"},wi={type:"childadded",child:null},Ga={type:"childremoved",child:null},Ft=class t extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let A=new N,e=new gn,n=new Un,i=new N(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new XA}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,e){this.quaternion.setFromAxisAngle(A,e)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,e){return yi.setFromAxisAngle(A,e),this.quaternion.multiply(yi),this}rotateOnWorldAxis(A,e){return yi.setFromAxisAngle(A,e),this.quaternion.premultiply(yi),this}rotateX(A){return this.rotateOnAxis(Qc,A)}rotateY(A){return this.rotateOnAxis(Kc,A)}rotateZ(A){return this.rotateOnAxis(Ah,A)}translateOnAxis(A,e){return jc.copy(A).applyQuaternion(this.quaternion),this.position.add(jc.multiplyScalar(e)),this}translateX(A){return this.translateOnAxis(Qc,A)}translateY(A){return this.translateOnAxis(Kc,A)}translateZ(A){return this.translateOnAxis(Ah,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(A,e,n){A.isVector3?Qs.copy(A):Qs.set(A,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(ms,Qs,this.up):ln.lookAt(Qs,ms,this.up),this.quaternion.setFromRotationMatrix(ln),i&&(ln.extractRotation(i.matrixWorld),yi.setFromRotationMatrix(ln),this.quaternion.premultiply(yi.invert()))}add(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(eh),wi.child=A,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(A);return e!==-1&&(A.parent=null,this.children.splice(e,1),A.dispatchEvent(gf),Ga.child=A,this.dispatchEvent(Ga),Ga.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),ln.multiply(A.parent.matrixWorld)),A.applyMatrix4(ln),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(eh),wi.child=A,this.dispatchEvent(wi),wi.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,e){if(this[A]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(A,e);if(r!==void 0)return r}}getObjectsByProperty(A,e,n=[]){this[A]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(A,e,n);return n}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,A,pf),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,mf,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return A.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(A){A(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(A)}traverseAncestors(A){let e=this.parent;e!==null&&(A(e),e.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(A)}updateWorldMatrix(A,e){let n=this.parent;if(A===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(A){let e=A===void 0||typeof A=="string",n={};e&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,o){return a[o.uuid]===void 0&&(a[o.uuid]=o.toJSON(A)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,l=o.length;c<l;c++){let u=o[c];s(A.shapes,u)}else s(A.shapes,o)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(A.materials,this.material[o]));i.material=a}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(A.animations,o))}}if(e){let a=r(A.geometries),o=r(A.materials),c=r(A.textures),l=r(A.images),u=r(A.shapes),d=r(A.skeletons),p=r(A.animations),g=r(A.nodes);a.length>0&&(n.geometries=a),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){let o=[];for(let c in a){let l=a[c];delete l.metadata,o.push(l)}return o}}clone(A){return new this.constructor().copy(this,A)}copy(A,e=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),e===!0)for(let n=0;n<A.children.length;n++){let i=A.children[n];this.add(i.clone())}return this}};Ft.DEFAULT_UP=new N(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var It=new N,cn=new N,Wa=new N,hn=new N,Mi=new N,Si=new N,th=new N,Xa=new N,qa=new N,Ya=new N,$a=new ye,Za=new ye,Ja=new ye,Qn=class t{constructor(A=new N,e=new N,n=new N){this.a=A,this.b=e,this.c=n}static getNormal(A,e,n,i){i.subVectors(n,e),It.subVectors(A,e),i.cross(It);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,e,n,i,s){It.subVectors(i,e),cn.subVectors(n,e),Wa.subVectors(A,e);let r=It.dot(It),a=It.dot(cn),o=It.dot(Wa),c=cn.dot(cn),l=cn.dot(Wa),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*o-a*l)*d,g=(r*l-a*o)*d;return s.set(1-p-g,g,p)}static containsPoint(A,e,n,i){return this.getBarycoord(A,e,n,i,hn)===null?!1:hn.x>=0&&hn.y>=0&&hn.x+hn.y<=1}static getInterpolation(A,e,n,i,s,r,a,o){return this.getBarycoord(A,e,n,i,hn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(s,hn.x),o.addScaledVector(r,hn.y),o.addScaledVector(a,hn.z),o)}static getInterpolatedAttribute(A,e,n,i,s,r){return $a.setScalar(0),Za.setScalar(0),Ja.setScalar(0),$a.fromBufferAttribute(A,e),Za.fromBufferAttribute(A,n),Ja.fromBufferAttribute(A,i),r.setScalar(0),r.addScaledVector($a,s.x),r.addScaledVector(Za,s.y),r.addScaledVector(Ja,s.z),r}static isFrontFacing(A,e,n,i){return It.subVectors(n,e),cn.subVectors(A,e),It.cross(cn).dot(i)<0}set(A,e,n){return this.a.copy(A),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(A,e,n,i){return this.a.copy(A[e]),this.b.copy(A[n]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,e,n,i){return this.a.fromBufferAttribute(A,e),this.b.fromBufferAttribute(A,n),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return It.subVectors(this.c,this.b),cn.subVectors(this.a,this.b),It.cross(cn).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return t.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,e){return t.getBarycoord(A,this.a,this.b,this.c,e)}getInterpolation(A,e,n,i,s){return t.getInterpolation(A,this.a,this.b,this.c,e,n,i,s)}containsPoint(A){return t.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return t.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,e){let n=this.a,i=this.b,s=this.c,r,a;Mi.subVectors(i,n),Si.subVectors(s,n),Xa.subVectors(A,n);let o=Mi.dot(Xa),c=Si.dot(Xa);if(o<=0&&c<=0)return e.copy(n);qa.subVectors(A,i);let l=Mi.dot(qa),u=Si.dot(qa);if(l>=0&&u<=l)return e.copy(i);let d=o*u-l*c;if(d<=0&&o>=0&&l<=0)return r=o/(o-l),e.copy(n).addScaledVector(Mi,r);Ya.subVectors(A,s);let p=Mi.dot(Ya),g=Si.dot(Ya);if(g>=0&&p<=g)return e.copy(s);let x=p*c-o*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Si,a);let f=l*g-p*u;if(f<=0&&u-l>=0&&p-g>=0)return th.subVectors(s,i),a=(u-l)/(u-l+(p-g)),e.copy(i).addScaledVector(th,a);let h=1/(f+x+d);return r=x*h,a=d*h,e.copy(n).addScaledVector(Mi,r).addScaledVector(Si,a)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Ks={h:0,s:0,l:0};function ja(t,A,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?t+(A-t)*6*e:e<1/2?A:e<2/3?t+(A-t)*6*(2/3-e):t}var OA=class{constructor(A,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,e,n)}set(A,e,n){if(e===void 0&&n===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,e,n);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,e=ze){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,KA.toWorkingColorSpace(this,e),this}setRGB(A,e,n,i=KA.workingColorSpace){return this.r=A,this.g=e,this.b=n,KA.toWorkingColorSpace(this,i),this}setHSL(A,e,n,i=KA.workingColorSpace){if(A=nf(A,1),e=it(e,0,1),n=it(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=ja(r,s,A+1/3),this.g=ja(r,s,A),this.b=ja(r,s,A-1/3)}return KA.toWorkingColorSpace(this,i),this}setStyle(A,e=ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,e);return this}setColorName(A,e=ze){let n=Yh[A.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=pn(A.r),this.g=pn(A.g),this.b=pn(A.b),this}copyLinearToSRGB(A){return this.r=Li(A.r),this.g=Li(A.g),this.b=Li(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=ze){return KA.fromWorkingColorSpace(Xe.copy(this),A),Math.round(it(Xe.r*255,0,255))*65536+Math.round(it(Xe.g*255,0,255))*256+Math.round(it(Xe.b*255,0,255))}getHexString(A=ze){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,e=KA.workingColorSpace){KA.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,i=Xe.g,s=Xe.b,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,l=(a+r)/2;if(a===r)o=0,c=0;else{let u=r-a;switch(c=l<=.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return A.h=o,A.s=c,A.l=l,A}getRGB(A,e=KA.workingColorSpace){return KA.fromWorkingColorSpace(Xe.copy(this),e),A.r=Xe.r,A.g=Xe.g,A.b=Xe.b,A}getStyle(A=ze){KA.fromWorkingColorSpace(Xe.copy(this),A);let e=Xe.r,n=Xe.g,i=Xe.b;return A!==ze?`color(${A} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(A,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+A,Pn.s+e,Pn.l+n)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,e){return this.r=A.r+e.r,this.g=A.g+e.g,this.b=A.b+e.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,e){return this.r+=(A.r-this.r)*e,this.g+=(A.g-this.g)*e,this.b+=(A.b-this.b)*e,this}lerpColors(A,e,n){return this.r=A.r+(e.r-A.r)*n,this.g=A.g+(e.g-A.g)*n,this.b=A.b+(e.b-A.b)*n,this}lerpHSL(A,e){this.getHSL(Pn),A.getHSL(Ks);let n=Ua(Pn.h,Ks.h,e),i=Ua(Pn.s,Ks.s,e),s=Ua(Pn.l,Ks.l,e);return this.setHSL(n,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let e=this.r,n=this.g,i=this.b,s=A.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,e=0){return this.r=A[e],this.g=A[e+1],this.b=A[e+2],this}toArray(A=[],e=0){return A[e]=this.r,A[e+1]=this.g,A[e+2]=this.b,A}fromBufferAttribute(A,e){return this.r=A.getX(e),this.g=A.getY(e),this.b=A.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new OA;OA.NAMES=Yh;var vf=0,ki=class extends Ln{static get type(){return"Material"}get type(){return this.constructor.type}set type(A){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Es(),this.name="",this.blending=Ri,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=oo,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new OA(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pi,this.stencilZFail=pi,this.stencilZPass=pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let e in A){let n=A[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(A){let e=A===void 0||typeof A=="string";e&&(A={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(A).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(A).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(A).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(A).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(A).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ri&&(n.blending=this.blending),this.side!==In&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ao&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(A.textures),r=i(A.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let e=A.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Hi=class extends ki{static get type(){return"MeshBasicMaterial"}constructor(A){super(),this.isMeshBasicMaterial=!0,this.color=new OA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var Se=new N,Ar=new kA,ft=class{constructor(A,e,n=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=e,this.count=A!==void 0?A.length/e:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=Lt,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,e){this.updateRanges.push({start:A,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,e,n){A*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=e.array[n+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(A),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(A),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(A){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(A),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(A){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(A),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(A){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(A),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(A,e=0){return this.array.set(A,e),this}getComponent(A,e){let n=this.array[A*this.itemSize+e];return this.normalized&&(n=ds(n,this.array)),n}setComponent(A,e,n){return this.normalized&&(n=nt(n,this.array)),this.array[A*this.itemSize+e]=n,this}getX(A){let e=this.array[A*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(A,e){return this.normalized&&(e=nt(e,this.array)),this.array[A*this.itemSize]=e,this}getY(A){let e=this.array[A*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(A,e){return this.normalized&&(e=nt(e,this.array)),this.array[A*this.itemSize+1]=e,this}getZ(A){let e=this.array[A*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(A,e){return this.normalized&&(e=nt(e,this.array)),this.array[A*this.itemSize+2]=e,this}getW(A){let e=this.array[A*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(A,e){return this.normalized&&(e=nt(e,this.array)),this.array[A*this.itemSize+3]=e,this}setXY(A,e,n){return A*=this.itemSize,this.normalized&&(e=nt(e,this.array),n=nt(n,this.array)),this.array[A+0]=e,this.array[A+1]=n,this}setXYZ(A,e,n,i){return A*=this.itemSize,this.normalized&&(e=nt(e,this.array),n=nt(n,this.array),i=nt(i,this.array)),this.array[A+0]=e,this.array[A+1]=n,this.array[A+2]=i,this}setXYZW(A,e,n,i,s){return A*=this.itemSize,this.normalized&&(e=nt(e,this.array),n=nt(n,this.array),i=nt(i,this.array),s=nt(s,this.array)),this.array[A+0]=e,this.array[A+1]=n,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==kc&&(A.usage=this.usage),A}};var br=class extends ft{constructor(A,e,n){super(new Uint16Array(A),e,n)}};var Er=class extends ft{constructor(A,e,n){super(new Uint32Array(A),e,n)}};var Qe=class extends ft{constructor(A,e,n){super(new Float32Array(A),e,n)}},xf=0,wt=new we,Qa=new Ft,bi=new N,dt=new ti,gs=new ti,Le=new N,Nt=class t extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(qh(A)?Er:br)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,e){return this.attributes[A]=e,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,e,n=0){this.groups.push({start:A,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(A,e){this.drawRange.start=A,this.drawRange.count=e}applyMatrix4(A){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(A),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new XA().getNormalMatrix(A);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return wt.makeRotationFromQuaternion(A),this.applyMatrix4(wt),this}rotateX(A){return wt.makeRotationX(A),this.applyMatrix4(wt),this}rotateY(A){return wt.makeRotationY(A),this.applyMatrix4(wt),this}rotateZ(A){return wt.makeRotationZ(A),this.applyMatrix4(wt),this}translate(A,e,n){return wt.makeTranslation(A,e,n),this.applyMatrix4(wt),this}scale(A,e,n){return wt.makeScale(A,e,n),this.applyMatrix4(wt),this}lookAt(A){return Qa.lookAt(A),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bi).negate(),this.translate(bi.x,bi.y,bi.z),this}setFromPoints(A){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=A.length;i<s;i++){let r=A[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Qe(n,3))}else{for(let n=0,i=e.count;n<i;n++){let s=A[n];e.setXYZ(n,s.x,s.y,s.z||0)}A.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];dt.setFromBufferAttribute(s),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,dt.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,dt.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(dt.min),this.boundingBox.expandByPoint(dt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let A=this.attributes.position,e=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(A){let n=this.boundingSphere.center;if(dt.setFromBufferAttribute(A),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];gs.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(dt.min,gs.min),dt.expandByPoint(Le),Le.addVectors(dt.max,gs.max),dt.expandByPoint(Le)):(dt.expandByPoint(gs.min),dt.expandByPoint(gs.max))}dt.getCenter(n);let i=0;for(let s=0,r=A.count;s<r;s++)Le.fromBufferAttribute(A,s),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let c=0,l=a.count;c<l;c++)Le.fromBufferAttribute(a,c),o&&(bi.fromBufferAttribute(A,c),Le.add(bi)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,e=this.attributes;if(A===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let B=0;B<n.count;B++)a[B]=new N,o[B]=new N;let c=new N,l=new N,u=new N,d=new kA,p=new kA,g=new kA,x=new N,f=new N;function h(B,w,_){c.fromBufferAttribute(n,B),l.fromBufferAttribute(n,w),u.fromBufferAttribute(n,_),d.fromBufferAttribute(s,B),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,_),l.sub(c),u.sub(c),p.sub(d),g.sub(d);let D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(l).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),f.copy(u).multiplyScalar(p.x).addScaledVector(l,-g.x).multiplyScalar(D),a[B].add(x),a[w].add(x),a[_].add(x),o[B].add(f),o[w].add(f),o[_].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:A.count}]);for(let B=0,w=E.length;B<w;++B){let _=E[B],D=_.start,Q=_.count;for(let X=D,K=D+Q;X<K;X+=3)h(A.getX(X+0),A.getX(X+1),A.getX(X+2))}let b=new N,M=new N,O=new N,T=new N;function C(B){O.fromBufferAttribute(i,B),T.copy(O);let w=a[B];b.copy(w),b.sub(O.multiplyScalar(O.dot(w))).normalize(),M.crossVectors(T,w);let D=M.dot(o[B])<0?-1:1;r.setXYZW(B,b.x,b.y,b.z,D)}for(let B=0,w=E.length;B<w;++B){let _=E[B],D=_.start,Q=_.count;for(let X=D,K=D+Q;X<K;X+=3)C(A.getX(X+0)),C(A.getX(X+1)),C(A.getX(X+2))}}computeVertexNormals(){let A=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new N,s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,u=new N;if(A)for(let d=0,p=A.count;d<p;d+=3){let g=A.getX(d+0),x=A.getX(d+1),f=A.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,f),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,f),a.add(l),o.add(l),c.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),l.subVectors(r,s),u.subVectors(i,s),l.cross(u),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let e=0,n=A.count;e<n;e++)Le.fromBufferAttribute(A,e),Le.normalize(),A.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function A(a,o){let c=a.array,l=a.itemSize,u=a.normalized,d=new c.constructor(o.length*l),p=0,g=0;for(let x=0,f=o.length;x<f;x++){a.isInterleavedBufferAttribute?p=o[x]*a.data.stride+a.offset:p=o[x]*l;for(let h=0;h<l;h++)d[g++]=c[p++]}return new ft(d,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new t,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=A(o,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let l=0,u=c.length;l<u;l++){let d=c[l],p=A(d,n);o.push(p)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(A[c]=o[c]);return A}A.data={attributes:{}};let e=this.index;e!==null&&(A.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];A.data.attributes[o]=c.toJSON(A.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],l=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];l.push(p.toJSON(A.data))}l.length>0&&(i[o]=l,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(A.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(A.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=A.name;let n=A.index;n!==null&&this.setIndex(n.clone(e));let i=A.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(e))}let s=A.morphAttributes;for(let c in s){let l=[],u=s[c];for(let d=0,p=u.length;d<p;d++)l.push(u[d].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=A.morphTargetsRelative;let r=A.groups;for(let c=0,l=r.length;c<l;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=A.boundingBox;a!==null&&(this.boundingBox=a.clone());let o=A.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nh=new we,qn=new Qo,er=new ws,ih=new N,tr=new N,nr=new N,ir=new N,Ka=new N,sr=new N,sh=new N,rr=new N,Ue=class extends Ft{constructor(A=new Nt,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=e,this.updateMorphTargets()}copy(A,e){return super.copy(A,e),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(A,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,A);let a=this.morphTargetInfluences;if(s&&a){sr.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let l=a[o],u=s[o];l!==0&&(Ka.fromBufferAttribute(u,A),r?sr.addScaledVector(Ka,l):sr.addScaledVector(Ka.sub(e),l))}e.add(sr)}return e}raycast(A,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(s),qn.copy(A.ray).recast(A.near),!(er.containsPoint(qn.origin)===!1&&(qn.intersectSphere(er,ih)===null||qn.origin.distanceToSquared(ih)>(A.far-A.near)**2))&&(nh.copy(s).invert(),qn.copy(A.ray).applyMatrix4(nh),!(n.boundingBox!==null&&qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(A,e,qn)))}_computeIntersections(A,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){let f=d[g],h=r[f.materialIndex],E=Math.max(f.start,p.start),b=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let M=E,O=b;M<O;M+=3){let T=a.getX(M),C=a.getX(M+1),B=a.getX(M+2);i=ar(this,h,A,n,c,l,u,T,C,B),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let f=g,h=x;f<h;f+=3){let E=a.getX(f),b=a.getX(f+1),M=a.getX(f+2);i=ar(this,r,A,n,c,l,u,E,b,M),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,x=d.length;g<x;g++){let f=d[g],h=r[f.materialIndex],E=Math.max(f.start,p.start),b=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let M=E,O=b;M<O;M+=3){let T=M,C=M+1,B=M+2;i=ar(this,h,A,n,c,l,u,T,C,B),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=f.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=g,h=x;f<h;f+=3){let E=f,b=f+1,M=f+2;i=ar(this,r,A,n,c,l,u,E,b,M),i&&(i.faceIndex=Math.floor(f/3),e.push(i))}}}};function _f(t,A,e,n,i,s,r,a){let o;if(A.side===st?o=n.intersectTriangle(r,s,i,!0,a):o=n.intersectTriangle(i,s,r,A.side===In,a),o===null)return null;rr.copy(a),rr.applyMatrix4(t.matrixWorld);let c=e.ray.origin.distanceTo(rr);return c<e.near||c>e.far?null:{distance:c,point:rr.clone(),object:t}}function ar(t,A,e,n,i,s,r,a,o,c){t.getVertexPosition(a,tr),t.getVertexPosition(o,nr),t.getVertexPosition(c,ir);let l=_f(t,A,e,n,tr,nr,ir,sh);if(l){let u=new N;Qn.getBarycoord(sh,tr,nr,ir,u),i&&(l.uv=Qn.getInterpolatedAttribute(i,a,o,c,u,new kA)),s&&(l.uv1=Qn.getInterpolatedAttribute(s,a,o,c,u,new kA)),r&&(l.normal=Qn.getInterpolatedAttribute(r,a,o,c,u,new N),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:o,c,normal:new N,materialIndex:0};Qn.getNormal(tr,nr,ir,d.normal),l.face=d,l.barycoord=u}return l}var Ms=class t extends Nt{constructor(A=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],l=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,A,r,s,0),g("z","y","x",1,-1,n,e,-A,r,s,1),g("x","z","y",1,1,A,n,e,i,r,2),g("x","z","y",1,-1,A,n,-e,i,r,3),g("x","y","z",1,-1,A,e,n,i,s,4),g("x","y","z",-1,-1,A,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(u,2));function g(x,f,h,E,b,M,O,T,C,B,w){let _=M/C,D=O/B,Q=M/2,X=O/2,K=T/2,nA=C+1,j=B+1,rA=0,q=0,mA=new N;for(let _A=0;_A<j;_A++){let CA=_A*D-X;for(let HA=0;HA<nA;HA++){let Ae=HA*_-Q;mA[x]=Ae*E,mA[f]=CA*b,mA[h]=K,c.push(mA.x,mA.y,mA.z),mA[x]=0,mA[f]=0,mA[h]=T>0?1:-1,l.push(mA.x,mA.y,mA.z),u.push(HA/C),u.push(1-_A/B),rA+=1}}for(let _A=0;_A<B;_A++)for(let CA=0;CA<C;CA++){let HA=d+CA+nA*_A,Ae=d+CA+nA*(_A+1),AA=d+(CA+1)+nA*(_A+1),lA=d+(CA+1)+nA*_A;o.push(HA,Ae,lA),o.push(Ae,AA,lA),q+=6}a.addGroup(p,q,w),p+=q,d+=rA}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new t(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function Vi(t){let A={};for(let e in t){A[e]={};for(let n in t[e]){let i=t[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[e][n]=null):A[e][n]=i.clone():Array.isArray(i)?A[e][n]=i.slice():A[e][n]=i}}return A}function Ze(t){let A={};for(let e=0;e<t.length;e++){let n=Vi(t[e]);for(let i in n)A[i]=n[i]}return A}function yf(t){let A=[];for(let e=0;e<t.length;e++)A.push(t[e].clone());return A}function $h(t){let A=t.getRenderTarget();return A===null?t.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:KA.workingColorSpace}var Bn={clone:Vi,merge:Ze},wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_e=class extends ki{static get type(){return"ShaderMaterial"}constructor(A){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=Vi(A.uniforms),this.uniformsGroups=yf(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let e=super.toJSON(A);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(A).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Tr=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=fn}copy(A,e){return super.copy(A,e),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,e){super.updateWorldMatrix(A,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Cn=new N,rh=new kA,ah=new kA,Je=class extends Tr{constructor(A=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let e=.5*this.getFilmHeight()/A;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(La*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(La*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,e,n){Cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cn.x,Cn.y).multiplyScalar(-A/Cn.z),Cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cn.x,Cn.y).multiplyScalar(-A/Cn.z)}getViewSize(A,e){return this.getViewBounds(A,rh,ah),e.subVectors(ah,rh)}setViewOffset(A,e,n,i,s,r){this.aspect=A/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,e=A*Math.tan(La*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,c=r.fullHeight;s+=r.offsetX*i/o,e-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let a=this.filmOffset;a!==0&&(s+=A*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ei=-90,Ti=1,Ko=class extends Ft{constructor(A,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Je(Ei,Ti,A,e);i.layers=this.layers,this.add(i);let s=new Je(Ei,Ti,A,e);s.layers=this.layers,this.add(s);let r=new Je(Ei,Ti,A,e);r.layers=this.layers,this.add(r);let a=new Je(Ei,Ti,A,e);a.layers=this.layers,this.add(a);let o=new Je(Ei,Ti,A,e);o.layers=this.layers,this.add(o);let c=new Je(Ei,Ti,A,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let A=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let c of e)this.remove(c);if(A===fn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(A===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let c of e)this.add(c),c.updateMatrixWorld()}update(A,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,r,a,o,c,l]=this.children,u=A.getRenderTarget(),d=A.getActiveCubeFace(),p=A.getActiveMipmapLevel(),g=A.xr.enabled;A.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,A.setRenderTarget(n,0,i),A.render(e,s),A.setRenderTarget(n,1,i),A.render(e,r),A.setRenderTarget(n,2,i),A.render(e,a),A.setRenderTarget(n,3,i),A.render(e,o),A.setRenderTarget(n,4,i),A.render(e,c),n.texture.generateMipmaps=x,A.setRenderTarget(n,5,i),A.render(e,l),A.setRenderTarget(u,d,p),A.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Pr=class extends rt{constructor(A,e,n,i,s,r,a,o,c,l){A=A!==void 0?A:[],e=e!==void 0?e:Ni,super(A,e,n,i,s,r,a,o,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},Al=class extends ke{constructor(A=1,e={}){super(A,A,e),this.isWebGLCubeRenderTarget=!0;let n={width:A,height:A,depth:1},i=[n,n,n,n,n,n];this.texture=new Pr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:$t}fromEquirectangularTexture(A,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ms(5,5,5),s=new _e({name:"CubemapFromEquirect",uniforms:Vi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:st,blending:Jt});s.uniforms.tEquirect.value=e;let r=new Ue(i,s),a=e.minFilter;return e.minFilter===Zt&&(e.minFilter=$t),new Ko(1,10,this).update(A,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(A,e,n,i){let s=A.getRenderTarget();for(let r=0;r<6;r++)A.setRenderTarget(this,r),A.clear(e,n,i);A.setRenderTarget(s)}},Ao=new N,Sf=new N,bf=new XA,dn=class{constructor(A=new N(1,0,0),e=0){this.isPlane=!0,this.normal=A,this.constant=e}set(A,e){return this.normal.copy(A),this.constant=e,this}setComponents(A,e,n,i){return this.normal.set(A,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(A,e){return this.normal.copy(A),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(A,e,n){let i=Ao.subVectors(n,e).cross(Sf.subVectors(A,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,e){return e.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,e){let n=A.delta(Ao),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(A.start)===0?e.copy(A.start):null;let s=-(A.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(A.start).addScaledVector(n,s)}intersectsLine(A){let e=this.distanceToPoint(A.start),n=this.distanceToPoint(A.end);return e<0&&n>0||n<0&&e>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,e){let n=e||bf.getNormalMatrix(A),i=this.coplanarPoint(Ao).applyMatrix4(A),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yn=new ws,or=new N,Cr=class{constructor(A=new dn,e=new dn,n=new dn,i=new dn,s=new dn,r=new dn){this.planes=[A,e,n,i,s,r]}set(A,e,n,i,s,r){let a=this.planes;return a[0].copy(A),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(A){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(A.planes[n]);return this}setFromProjectionMatrix(A,e=fn){let n=this.planes,i=A.elements,s=i[0],r=i[1],a=i[2],o=i[3],c=i[4],l=i[5],u=i[6],d=i[7],p=i[8],g=i[9],x=i[10],f=i[11],h=i[12],E=i[13],b=i[14],M=i[15];if(n[0].setComponents(o-s,d-c,f-p,M-h).normalize(),n[1].setComponents(o+s,d+c,f+p,M+h).normalize(),n[2].setComponents(o+r,d+l,f+g,M+E).normalize(),n[3].setComponents(o-r,d-l,f-g,M-E).normalize(),n[4].setComponents(o-a,d-u,f-x,M-b).normalize(),e===fn)n[5].setComponents(o+a,d+u,f+x,M+b).normalize();else if(e===_r)n[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),Yn.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let e=A.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(A){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(A.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(A){let e=this.planes,n=A.center,i=-A.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(A){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(or.x=i.normal.x>0?A.max.x:A.min.x,or.y=i.normal.y>0?A.max.y:A.min.y,or.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(or)<0)return!1}return!0}containsPoint(A){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zh(){let t=null,A=!1,e=null,n=null;function i(s,r){e(s,r),n=t.requestAnimationFrame(i)}return{start:function(){A!==!0&&e!==null&&(n=t.requestAnimationFrame(i),A=!0)},stop:function(){t.cancelAnimationFrame(n),A=!1},setAnimationLoop:function(s){e=s},setContext:function(s){t=s}}}function Ef(t){let A=new WeakMap;function e(a,o){let c=a.array,l=a.usage,u=c.byteLength,d=t.createBuffer();t.bindBuffer(o,d),t.bufferData(o,c,l),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,o,c){let l=o.array,u=o.updateRanges;if(t.bindBuffer(c,a),u.length===0)t.bufferSubData(c,0,l);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];t.bufferSubData(c,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}o.clearUpdateRanges()}o.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),A.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let o=A.get(a);o&&(t.deleteBuffer(o.buffer),A.delete(a))}function r(a,o){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let l=A.get(a);(!l||l.version<a.version)&&A.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=A.get(a);if(c===void 0)A.set(a,e(a,o));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,o),c.version=a.version}}return{get:i,remove:s,update:r}}var Fn=class t extends Nt{constructor(A=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:e,widthSegments:n,heightSegments:i};let s=A/2,r=e/2,a=Math.floor(n),o=Math.floor(i),c=a+1,l=o+1,u=A/a,d=e/o,p=[],g=[],x=[],f=[];for(let h=0;h<l;h++){let E=h*d-r;for(let b=0;b<c;b++){let M=b*u-s;g.push(M,-E,0),x.push(0,0,1),f.push(b/a),f.push(1-h/o)}}for(let h=0;h<o;h++)for(let E=0;E<a;E++){let b=E+c*h,M=E+c*(h+1),O=E+1+c*(h+1),T=E+1+c*h;p.push(b,M,T),p.push(M,O,T)}this.setIndex(p),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(f,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new t(A.width,A.height,A.widthSegments,A.heightSegments)}},Tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,If=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ff=`#ifdef USE_BATCHING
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
#endif`,Nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Hf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jf=`#define PI 3.141592653589793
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
} // validated`,jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,bp=`struct PhysicalMaterial {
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
}`,Ep=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hm=`float getShadowMask() {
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Im=`#include <common>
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
}`,Lm=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Um=`#define DISTANCE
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
}`,Fm=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,zm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#define LAMBERT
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
}`,Gm=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Zm=`#define PHONG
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
}`,Jm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Qm=`#define TOON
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
}`,Km=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,eg=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,ng=`uniform vec3 color;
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
}`,ig=`uniform float rotation;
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
}`,sg=`uniform vec3 diffuse;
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
}`,ZA={alphahash_fragment:Tf,alphahash_pars_fragment:Pf,alphamap_fragment:Cf,alphamap_pars_fragment:Df,alphatest_fragment:Rf,alphatest_pars_fragment:If,aomap_fragment:Lf,aomap_pars_fragment:Uf,batching_pars_vertex:Ff,batching_vertex:Nf,begin_vertex:Bf,beginnormal_vertex:Of,bsdfs:zf,iridescence_fragment:kf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:Xf,color_fragment:qf,color_pars_fragment:Yf,color_pars_vertex:$f,color_vertex:Zf,common:Jf,cube_uv_reflection_fragment:jf,defaultnormal_vertex:Qf,displacementmap_pars_vertex:Kf,displacementmap_vertex:Ap,emissivemap_fragment:ep,emissivemap_pars_fragment:tp,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:ap,envmap_pars_vertex:op,envmap_physical_pars_fragment:xp,envmap_vertex:lp,fog_vertex:cp,fog_pars_vertex:hp,fog_fragment:up,fog_pars_fragment:dp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:vp,lights_toon_fragment:_p,lights_toon_pars_fragment:yp,lights_phong_fragment:wp,lights_phong_pars_fragment:Mp,lights_physical_fragment:Sp,lights_physical_pars_fragment:bp,lights_fragment_begin:Ep,lights_fragment_maps:Tp,lights_fragment_end:Pp,logdepthbuf_fragment:Cp,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Ip,map_fragment:Lp,map_pars_fragment:Up,map_particle_fragment:Fp,map_particle_pars_fragment:Np,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:Op,morphinstance_vertex:zp,morphcolor_vertex:kp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Gp,normal_fragment_begin:Wp,normal_fragment_maps:Xp,normal_pars_fragment:qp,normal_pars_vertex:Yp,normal_vertex:$p,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:Kp,opaque_fragment:Am,packing:em,premultiplied_alpha_fragment:tm,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:lm,shadowmap_vertex:cm,shadowmask_pars_fragment:hm,skinbase_vertex:um,skinning_pars_vertex:dm,skinning_vertex:fm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:vm,tonemapping_pars_fragment:xm,transmission_fragment:_m,transmission_pars_fragment:ym,uv_pars_fragment:wm,uv_pars_vertex:Mm,uv_vertex:Sm,worldpos_vertex:bm,background_vert:Em,background_frag:Tm,backgroundCube_vert:Pm,backgroundCube_frag:Cm,cube_vert:Dm,cube_frag:Rm,depth_vert:Im,depth_frag:Lm,distanceRGBA_vert:Um,distanceRGBA_frag:Fm,equirect_vert:Nm,equirect_frag:Bm,linedashed_vert:Om,linedashed_frag:zm,meshbasic_vert:km,meshbasic_frag:Hm,meshlambert_vert:Vm,meshlambert_frag:Gm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:$m,meshphong_frag:Zm,meshphysical_vert:Jm,meshphysical_frag:jm,meshtoon_vert:Qm,meshtoon_frag:Km,points_vert:Ag,points_frag:eg,shadow_vert:tg,shadow_frag:ng,sprite_vert:ig,sprite_frag:sg},xA={common:{diffuse:{value:new OA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new XA},alphaMap:{value:null},alphaMapTransform:{value:new XA},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new XA}},envmap:{envMap:{value:null},envMapRotation:{value:new XA},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new XA}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new XA}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new XA},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new XA},normalScale:{value:new kA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new XA},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new XA}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new XA}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new XA}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new OA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new OA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new XA},alphaTest:{value:0},uvTransform:{value:new XA}},sprite:{diffuse:{value:new OA(16777215)},opacity:{value:1},center:{value:new kA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new XA},alphaMap:{value:null},alphaMapTransform:{value:new XA},alphaTest:{value:0}}},Yt={basic:{uniforms:Ze([xA.common,xA.specularmap,xA.envmap,xA.aomap,xA.lightmap,xA.fog]),vertexShader:ZA.meshbasic_vert,fragmentShader:ZA.meshbasic_frag},lambert:{uniforms:Ze([xA.common,xA.specularmap,xA.envmap,xA.aomap,xA.lightmap,xA.emissivemap,xA.bumpmap,xA.normalmap,xA.displacementmap,xA.fog,xA.lights,{emissive:{value:new OA(0)}}]),vertexShader:ZA.meshlambert_vert,fragmentShader:ZA.meshlambert_frag},phong:{uniforms:Ze([xA.common,xA.specularmap,xA.envmap,xA.aomap,xA.lightmap,xA.emissivemap,xA.bumpmap,xA.normalmap,xA.displacementmap,xA.fog,xA.lights,{emissive:{value:new OA(0)},specular:{value:new OA(1118481)},shininess:{value:30}}]),vertexShader:ZA.meshphong_vert,fragmentShader:ZA.meshphong_frag},standard:{uniforms:Ze([xA.common,xA.envmap,xA.aomap,xA.lightmap,xA.emissivemap,xA.bumpmap,xA.normalmap,xA.displacementmap,xA.roughnessmap,xA.metalnessmap,xA.fog,xA.lights,{emissive:{value:new OA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ZA.meshphysical_vert,fragmentShader:ZA.meshphysical_frag},toon:{uniforms:Ze([xA.common,xA.aomap,xA.lightmap,xA.emissivemap,xA.bumpmap,xA.normalmap,xA.displacementmap,xA.gradientmap,xA.fog,xA.lights,{emissive:{value:new OA(0)}}]),vertexShader:ZA.meshtoon_vert,fragmentShader:ZA.meshtoon_frag},matcap:{uniforms:Ze([xA.common,xA.bumpmap,xA.normalmap,xA.displacementmap,xA.fog,{matcap:{value:null}}]),vertexShader:ZA.meshmatcap_vert,fragmentShader:ZA.meshmatcap_frag},points:{uniforms:Ze([xA.points,xA.fog]),vertexShader:ZA.points_vert,fragmentShader:ZA.points_frag},dashed:{uniforms:Ze([xA.common,xA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ZA.linedashed_vert,fragmentShader:ZA.linedashed_frag},depth:{uniforms:Ze([xA.common,xA.displacementmap]),vertexShader:ZA.depth_vert,fragmentShader:ZA.depth_frag},normal:{uniforms:Ze([xA.common,xA.bumpmap,xA.normalmap,xA.displacementmap,{opacity:{value:1}}]),vertexShader:ZA.meshnormal_vert,fragmentShader:ZA.meshnormal_frag},sprite:{uniforms:Ze([xA.sprite,xA.fog]),vertexShader:ZA.sprite_vert,fragmentShader:ZA.sprite_frag},background:{uniforms:{uvTransform:{value:new XA},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ZA.background_vert,fragmentShader:ZA.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new XA}},vertexShader:ZA.backgroundCube_vert,fragmentShader:ZA.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ZA.cube_vert,fragmentShader:ZA.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ZA.equirect_vert,fragmentShader:ZA.equirect_frag},distanceRGBA:{uniforms:Ze([xA.common,xA.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ZA.distanceRGBA_vert,fragmentShader:ZA.distanceRGBA_frag},shadow:{uniforms:Ze([xA.lights,xA.fog,{color:{value:new OA(0)},opacity:{value:1}}]),vertexShader:ZA.shadow_vert,fragmentShader:ZA.shadow_frag}};Yt.physical={uniforms:Ze([Yt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new XA},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new XA},clearcoatNormalScale:{value:new kA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new XA},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new XA},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new XA},sheen:{value:0},sheenColor:{value:new OA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new XA},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new XA},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new XA},transmissionSamplerSize:{value:new kA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new XA},attenuationDistance:{value:0},attenuationColor:{value:new OA(0)},specularColor:{value:new OA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new XA},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new XA},anisotropyVector:{value:new kA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new XA}}]),vertexShader:ZA.meshphysical_vert,fragmentShader:ZA.meshphysical_frag};var lr={r:0,b:0,g:0},$n=new gn,rg=new we;function ag(t,A,e,n,i,s,r){let a=new OA(0),o=s===!0?0:1,c,l,u=null,d=0,p=null;function g(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?e:A).get(b)),b}function x(E){let b=!1,M=g(E);M===null?h(a,o):M&&M.isColor&&(h(M,1),b=!0);let O=t.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,r):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function f(E,b){let M=g(b);M&&(M.isCubeTexture||M.mapping===kr)?(l===void 0&&(l=new Ue(new Ms(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:Vi(Yt.backgroundCube.uniforms),vertexShader:Yt.backgroundCube.vertexShader,fragmentShader:Yt.backgroundCube.fragmentShader,side:st,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(O,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),$n.copy(b.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),l.material.uniforms.envMap.value=M,l.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rg.makeRotationFromEuler($n)),l.material.toneMapped=KA.getTransfer(M.colorSpace)!==oe,(u!==M||d!==M.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,p=t.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ue(new Fn(2,2),new _e({name:"BackgroundMaterial",uniforms:Vi(Yt.background.uniforms),vertexShader:Yt.background.vertexShader,fragmentShader:Yt.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=KA.getTransfer(M.colorSpace)!==oe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,p=t.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function h(E,b){E.getRGB(lr,$h(t)),n.buffers.color.setClear(lr.r,lr.g,lr.b,b,r)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,h(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,h(a,o)},render:x,addToRenderList:f}}function og(t,A){let e=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=d(null),s=i,r=!1;function a(_,D,Q,X,K){let nA=!1,j=u(X,Q,D);s!==j&&(s=j,c(s.object)),nA=p(_,X,Q,K),nA&&g(_,X,Q,K),K!==null&&A.update(K,t.ELEMENT_ARRAY_BUFFER),(nA||r)&&(r=!1,M(_,D,Q,X),K!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,A.get(K).buffer))}function o(){return t.createVertexArray()}function c(_){return t.bindVertexArray(_)}function l(_){return t.deleteVertexArray(_)}function u(_,D,Q){let X=Q.wireframe===!0,K=n[_.id];K===void 0&&(K={},n[_.id]=K);let nA=K[D.id];nA===void 0&&(nA={},K[D.id]=nA);let j=nA[X];return j===void 0&&(j=d(o()),nA[X]=j),j}function d(_){let D=[],Q=[],X=[];for(let K=0;K<e;K++)D[K]=0,Q[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:Q,attributeDivisors:X,object:_,attributes:{},index:null}}function p(_,D,Q,X){let K=s.attributes,nA=D.attributes,j=0,rA=Q.getAttributes();for(let q in rA)if(rA[q].location>=0){let _A=K[q],CA=nA[q];if(CA===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(CA=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(CA=_.instanceColor)),_A===void 0||_A.attribute!==CA||CA&&_A.data!==CA.data)return!0;j++}return s.attributesNum!==j||s.index!==X}function g(_,D,Q,X){let K={},nA=D.attributes,j=0,rA=Q.getAttributes();for(let q in rA)if(rA[q].location>=0){let _A=nA[q];_A===void 0&&(q==="instanceMatrix"&&_.instanceMatrix&&(_A=_.instanceMatrix),q==="instanceColor"&&_.instanceColor&&(_A=_.instanceColor));let CA={};CA.attribute=_A,_A&&_A.data&&(CA.data=_A.data),K[q]=CA,j++}s.attributes=K,s.attributesNum=j,s.index=X}function x(){let _=s.newAttributes;for(let D=0,Q=_.length;D<Q;D++)_[D]=0}function f(_){h(_,0)}function h(_,D){let Q=s.newAttributes,X=s.enabledAttributes,K=s.attributeDivisors;Q[_]=1,X[_]===0&&(t.enableVertexAttribArray(_),X[_]=1),K[_]!==D&&(t.vertexAttribDivisor(_,D),K[_]=D)}function E(){let _=s.newAttributes,D=s.enabledAttributes;for(let Q=0,X=D.length;Q<X;Q++)D[Q]!==_[Q]&&(t.disableVertexAttribArray(Q),D[Q]=0)}function b(_,D,Q,X,K,nA,j){j===!0?t.vertexAttribIPointer(_,D,Q,K,nA):t.vertexAttribPointer(_,D,Q,X,K,nA)}function M(_,D,Q,X){x();let K=X.attributes,nA=Q.getAttributes(),j=D.defaultAttributeValues;for(let rA in nA){let q=nA[rA];if(q.location>=0){let mA=K[rA];if(mA===void 0&&(rA==="instanceMatrix"&&_.instanceMatrix&&(mA=_.instanceMatrix),rA==="instanceColor"&&_.instanceColor&&(mA=_.instanceColor)),mA!==void 0){let _A=mA.normalized,CA=mA.itemSize,HA=A.get(mA);if(HA===void 0)continue;let Ae=HA.buffer,AA=HA.type,lA=HA.bytesPerElement,MA=AA===t.INT||AA===t.UNSIGNED_INT||mA.gpuType===Pl;if(mA.isInterleavedBufferAttribute){let gA=mA.data,EA=gA.stride,BA=mA.offset;if(gA.isInstancedInterleavedBuffer){for(let VA=0;VA<q.locationSize;VA++)h(q.location+VA,gA.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=gA.meshPerAttribute*gA.count)}else for(let VA=0;VA<q.locationSize;VA++)f(q.location+VA);t.bindBuffer(t.ARRAY_BUFFER,Ae);for(let VA=0;VA<q.locationSize;VA++)b(q.location+VA,CA/q.locationSize,AA,_A,EA*lA,(BA+CA/q.locationSize*VA)*lA,MA)}else{if(mA.isInstancedBufferAttribute){for(let gA=0;gA<q.locationSize;gA++)h(q.location+gA,mA.meshPerAttribute);_.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=mA.meshPerAttribute*mA.count)}else for(let gA=0;gA<q.locationSize;gA++)f(q.location+gA);t.bindBuffer(t.ARRAY_BUFFER,Ae);for(let gA=0;gA<q.locationSize;gA++)b(q.location+gA,CA/q.locationSize,AA,_A,CA*lA,CA/q.locationSize*gA*lA,MA)}}else if(j!==void 0){let _A=j[rA];if(_A!==void 0)switch(_A.length){case 2:t.vertexAttrib2fv(q.location,_A);break;case 3:t.vertexAttrib3fv(q.location,_A);break;case 4:t.vertexAttrib4fv(q.location,_A);break;default:t.vertexAttrib1fv(q.location,_A)}}}}E()}function O(){B();for(let _ in n){let D=n[_];for(let Q in D){let X=D[Q];for(let K in X)l(X[K].object),delete X[K];delete D[Q]}delete n[_]}}function T(_){if(n[_.id]===void 0)return;let D=n[_.id];for(let Q in D){let X=D[Q];for(let K in X)l(X[K].object),delete X[K];delete D[Q]}delete n[_.id]}function C(_){for(let D in n){let Q=n[D];if(Q[_.id]===void 0)continue;let X=Q[_.id];for(let K in X)l(X[K].object),delete X[K];delete Q[_.id]}}function B(){w(),r=!0,s!==i&&(s=i,c(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:B,resetDefaultState:w,dispose:O,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:f,disableUnusedAttributes:E}}function lg(t,A,e){let n;function i(c){n=c}function s(c,l){t.drawArrays(n,c,l),e.update(l,n,1)}function r(c,l,u){u!==0&&(t.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let p=0;for(let g=0;g<u;g++)p+=l[g];e.update(p,n,1)}function o(c,l,u,d){if(u===0)return;let p=A.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],l[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,l,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=l[x]*d[x];e.update(g,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=o}function cg(t,A,e,n){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let C=A.get("EXT_texture_filter_anisotropic");i=t.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(C){return!(C!==Ut&&n.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let B=C===pt&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(C!==mn&&n.convert(C)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Lt&&!B)}function o(C){if(C==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=o(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),f=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),E=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,T=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:O,maxSamples:T}}function hg(t){let A=this,e=null,n=0,i=!1,s=!1,r=new dn,a=new XA,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=l(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,h=t.get(u);if(!i||g===null||g.length===0||s&&!f)s?l(null):c();else{let E=s?0:n,b=E*4,M=h.clippingState||null;o.value=M,M=l(g,d,b,p);for(let O=0;O!==b;++O)M[O]=e[O];h.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),A.numPlanes=n,A.numIntersection=0}function l(u,d,p,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=o.value,g!==!0||f===null){let h=p+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(f===null||f.length<h)&&(f=new Float32Array(h));for(let b=0,M=p;b!==x;++b,M+=4)r.copy(u[b]).applyMatrix4(E,a),r.normal.toArray(f,M),f[M+3]=r.constant}o.value=f,o.needsUpdate=!0}return A.numPlanes=x,A.numIntersection=0,f}}function ug(t){let A=new WeakMap;function e(r,a){return a===go?r.mapping=Ni:a===vo&&(r.mapping=Bi),r}function n(r){if(r&&r.isTexture){let a=r.mapping;if(a===go||a===vo)if(A.has(r)){let o=A.get(r).texture;return e(o,r.mapping)}else{let o=r.image;if(o&&o.height>0){let c=new Al(o.height);return c.fromEquirectangularTexture(t,r),A.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){let a=r.target;a.removeEventListener("dispose",i);let o=A.get(a);o!==void 0&&(A.delete(a),o.dispose())}function s(){A=new WeakMap}return{get:n,dispose:s}}var Ss=class extends Tr{constructor(A=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(A,e){return super.copy(A,e),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,e,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-A,r=n+A,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=l*this.view.offsetY,o=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let e=super.toJSON(A);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ci=4,oh=[.125,.215,.35,.446,.526,.582],Kn=20,eo=new Ss,lh=new OA,to=null,no=0,io=0,so=!1,Jn=(1+Math.sqrt(5))/2,Pi=1/Jn,ch=[new N(-Jn,Pi,0),new N(Jn,Pi,0),new N(-Pi,0,Jn),new N(Pi,0,Jn),new N(0,Jn,-Pi),new N(0,Jn,Pi),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Dr=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,e=0,n=.1,i=100){to=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(A,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(A,e=null){return this._fromTexture(A,e)}fromCubemap(A,e=null){return this._fromTexture(A,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(to,no,io),this._renderer.xr.enabled=so,A.scissorTest=!1,cr(A,0,0,A.width,A.height)}_fromTexture(A,e){A.mapping===Ni||A.mapping===Bi?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),to=this._renderer.getRenderTarget(),no=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),so=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(A,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:$t,minFilter:$t,generateMipmaps:!1,type:pt,format:Ut,colorSpace:Wi,depthBuffer:!1},i=hh(A,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(A,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dg(s)),this._blurMaterial=fg(s,A,e)}return i}_compileMaterial(A){let e=new Ue(this._lodPlanes[0],A);this._renderer.compile(e,eo)}_sceneToCubeUV(A,e,n,i){let a=new Je(90,1,e,n),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,d=l.toneMapping;l.getClearColor(lh),l.toneMapping=Rn,l.autoClear=!1;let p=new Hi({name:"PMREM.Background",side:st,depthWrite:!1,depthTest:!1}),g=new Ue(new Ms,p),x=!1,f=A.background;f?f.isColor&&(p.color.copy(f),A.background=null,x=!0):(p.color.copy(lh),x=!0);for(let h=0;h<6;h++){let E=h%3;E===0?(a.up.set(0,o[h],0),a.lookAt(c[h],0,0)):E===1?(a.up.set(0,0,o[h]),a.lookAt(0,c[h],0)):(a.up.set(0,o[h],0),a.lookAt(0,0,c[h]));let b=this._cubeSize;cr(i,E*b,h>2?b:0,b,b),l.setRenderTarget(i),x&&l.render(g,a),l.render(A,a)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=d,l.autoClear=u,A.background=f}_textureToCubeUV(A,e){let n=this._renderer,i=A.mapping===Ni||A.mapping===Bi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Ue(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=A;let o=this._cubeSize;cr(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(r,eo)}_applyPMREM(A){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ch[(i-s-1)%ch.length];this._blur(A,s-1,s,r,a)}e.autoClear=n}_blur(A,e,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(A,r,e,n,i,"latitudinal",s),this._halfBlur(r,A,n,n,i,"longitudinal",s)}_halfBlur(A,e,n,i,s,r,a){let o=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Ue(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Kn-1),x=s/g,f=isFinite(s)?1+Math.floor(l*x):Kn;f>Kn&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Kn}`);let h=[],E=0;for(let C=0;C<Kn;++C){let B=C/x,w=Math.exp(-B*B/2);h.push(w),C===0?E+=w:C<f&&(E+=2*w)}for(let C=0;C<h.length;C++)h[C]=h[C]/E;d.envMap.value=A.texture,d.samples.value=f,d.weights.value=h,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let M=this._sizeLods[i],O=3*M*(i>b-Ci?i-b+Ci:0),T=4*(this._cubeSize-M);cr(e,O,T,3*M,2*M),o.setRenderTarget(e),o.render(u,eo)}};function dg(t){let A=[],e=[],n=[],i=t,s=t-Ci+1+oh.length;for(let r=0;r<s;r++){let a=Math.pow(2,i);e.push(a);let o=1/a;r>t-Ci?o=oh[r-t+Ci-1]:r===0&&(o=0),n.push(o);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],p=6,g=6,x=3,f=2,h=1,E=new Float32Array(x*g*p),b=new Float32Array(f*g*p),M=new Float32Array(h*g*p);for(let T=0;T<p;T++){let C=T%3*2/3-1,B=T>2?0:-1,w=[C,B,0,C+2/3,B,0,C+2/3,B+1,0,C,B,0,C+2/3,B+1,0,C,B+1,0];E.set(w,x*g*T),b.set(d,f*g*T);let _=[T,T,T,T,T,T];M.set(_,h*g*T)}let O=new Nt;O.setAttribute("position",new ft(E,x)),O.setAttribute("uv",new ft(b,f)),O.setAttribute("faceIndex",new ft(M,h)),A.push(O),i>Ci&&i--}return{lodPlanes:A,sizeLods:e,sigmas:n}}function hh(t,A,e){let n=new ke(t,A,e);return n.texture.mapping=kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(t,A,e,n,i){t.viewport.set(A,e,n,i),t.scissor.set(A,e,n,i)}function fg(t,A,e){let n=new Float32Array(Kn),i=new N(0,1,0);return new _e({name:"SphericalGaussianBlur",defines:{n:Kn,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:Jt,depthTest:!1,depthWrite:!1})}function uh(){return new _e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:Jt,depthTest:!1,depthWrite:!1})}function dh(){return new _e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jt,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function pg(t){let A=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let o=a.mapping,c=o===go||o===vo,l=o===Ni||o===Bi;if(c||l){let u=A.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Dr(t)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,A.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||l&&p&&i(p)?(e===null&&(e=new Dr(t)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,A.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function i(a){let o=0,c=6;for(let l=0;l<c;l++)a[l]!==void 0&&o++;return o===c}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=A.get(o);c!==void 0&&(A.delete(o),c.dispose())}function r(){A=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function mg(t){let A={};function e(n){if(A[n]!==void 0)return A[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return A[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function gg(t,A,e,n){let i={},s=new WeakMap;function r(u){let d=u.target;d.index!==null&&A.remove(d.index);for(let g in d.attributes)A.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let f=0,h=x.length;f<h;f++)A.remove(x[f])}d.removeEventListener("dispose",r),delete i[d.id];let p=s.get(d);p&&(A.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function o(u){let d=u.attributes;for(let g in d)A.update(d[g],t.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let f=0,h=x.length;f<h;f++)A.update(x[f],t.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let E=p.array;x=p.version;for(let b=0,M=E.length;b<M;b+=3){let O=E[b+0],T=E[b+1],C=E[b+2];d.push(O,T,T,C,C,O)}}else if(g!==void 0){let E=g.array;x=g.version;for(let b=0,M=E.length/3-1;b<M;b+=3){let O=b+0,T=b+1,C=b+2;d.push(O,T,T,C,C,O)}}else return;let f=new(qh(d)?Er:br)(d,1);f.version=x;let h=s.get(u);h&&A.remove(h),s.set(u,f)}function l(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:o,getWireframeAttribute:l}}function vg(t,A,e){let n;function i(d){n=d}let s,r;function a(d){s=d.type,r=d.bytesPerElement}function o(d,p){t.drawElements(n,p,s,d*r),e.update(p,n,1)}function c(d,p,g){g!==0&&(t.drawElementsInstanced(n,p,s,d*r,g),e.update(p,n,g))}function l(d,p,g){if(g===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let f=0;for(let h=0;h<g;h++)f+=p[h];e.update(f,n,1)}function u(d,p,g,x){if(g===0)return;let f=A.get("WEBGL_multi_draw");if(f===null)for(let h=0;h<d.length;h++)c(d[h]/r,p[h],x[h]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,x,0,g);let h=0;for(let E=0;E<g;E++)h+=p[E]*x[E];e.update(h,n,1)}}this.setMode=i,this.setIndex=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function xg(t){let A={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case t.TRIANGLES:e.triangles+=a*(s/3);break;case t.LINES:e.lines+=a*(s/2);break;case t.LINE_STRIP:e.lines+=a*(s-1);break;case t.LINE_LOOP:e.lines+=a*s;break;case t.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:A,render:e,programs:null,autoReset:!0,reset:i,update:n}}function _g(t,A,e){let n=new WeakMap,i=new ye;function s(r,a,o){let c=r.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0,d=n.get(a);if(d===void 0||d.count!==u){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,O=1;M>A.maxTextureSize&&(O=Math.ceil(M/A.maxTextureSize),M=A.maxTextureSize);let T=new Float32Array(M*O*4*u),C=new Mr(T,M,O,u);C.type=Lt,C.needsUpdate=!0;let B=b*4;for(let _=0;_<u;_++){let D=f[_],Q=h[_],X=E[_],K=M*O*4*_;for(let nA=0;nA<D.count;nA++){let j=nA*B;p===!0&&(i.fromBufferAttribute(D,nA),T[K+j+0]=i.x,T[K+j+1]=i.y,T[K+j+2]=i.z,T[K+j+3]=0),g===!0&&(i.fromBufferAttribute(Q,nA),T[K+j+4]=i.x,T[K+j+5]=i.y,T[K+j+6]=i.z,T[K+j+7]=0),x===!0&&(i.fromBufferAttribute(X,nA),T[K+j+8]=i.x,T[K+j+9]=i.y,T[K+j+10]=i.z,T[K+j+11]=X.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new kA(M,O)},n.set(a,d),a.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",r.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;o.getUniforms().setValue(t,"morphTargetBaseInfluence",g),o.getUniforms().setValue(t,"morphTargetInfluences",c)}o.getUniforms().setValue(t,"morphTargetsTexture",d.texture,e),o.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function yg(t,A,e,n){let i=new WeakMap;function s(o){let c=n.render.frame,l=o.geometry,u=A.get(o,l);if(i.get(u)!==c&&(A.update(u),i.set(u,c)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),i.get(o)!==c&&(e.update(o.instanceMatrix,t.ARRAY_BUFFER),o.instanceColor!==null&&e.update(o.instanceColor,t.ARRAY_BUFFER),i.set(o,c))),o.isSkinnedMesh){let d=o.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(o){let c=o.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}var Rr=class extends rt{constructor(A,e,n,i,s,r,a,o,c,l=Ii){if(l!==Ii&&l!==zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Ii&&(n=ei),n===void 0&&l===zi&&(n=Oi),super(null,i,s,r,a,o,l,n,c),this.isDepthTexture=!0,this.image={width:A,height:e},this.magFilter=a!==void 0?a:je,this.minFilter=o!==void 0?o:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let e=super.toJSON(A);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jh=new rt,fh=new Rr(1,1),jh=new Mr,Qh=new jo,Kh=new Pr,ph=[],mh=[],gh=new Float32Array(16),vh=new Float32Array(9),xh=new Float32Array(4);function Xi(t,A,e){let n=t[0];if(n<=0||n>0)return t;let i=A*e,s=ph[i];if(s===void 0&&(s=new Float32Array(i),ph[i]=s),A!==0){n.toArray(s,0);for(let r=1,a=0;r!==A;++r)a+=e,t[r].toArray(s,a)}return s}function Pe(t,A){if(t.length!==A.length)return!1;for(let e=0,n=t.length;e<n;e++)if(t[e]!==A[e])return!1;return!0}function Ce(t,A){for(let e=0,n=A.length;e<n;e++)t[e]=A[e]}function Gr(t,A){let e=mh[A];e===void 0&&(e=new Int32Array(A),mh[A]=e);for(let n=0;n!==A;++n)e[n]=t.allocateTextureUnit();return e}function wg(t,A){let e=this.cache;e[0]!==A&&(t.uniform1f(this.addr,A),e[0]=A)}function Mg(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(t.uniform2f(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Pe(e,A))return;t.uniform2fv(this.addr,A),Ce(e,A)}}function Sg(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(t.uniform3f(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else if(A.r!==void 0)(e[0]!==A.r||e[1]!==A.g||e[2]!==A.b)&&(t.uniform3f(this.addr,A.r,A.g,A.b),e[0]=A.r,e[1]=A.g,e[2]=A.b);else{if(Pe(e,A))return;t.uniform3fv(this.addr,A),Ce(e,A)}}function bg(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(t.uniform4f(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Pe(e,A))return;t.uniform4fv(this.addr,A),Ce(e,A)}}function Eg(t,A){let e=this.cache,n=A.elements;if(n===void 0){if(Pe(e,A))return;t.uniformMatrix2fv(this.addr,!1,A),Ce(e,A)}else{if(Pe(e,n))return;xh.set(n),t.uniformMatrix2fv(this.addr,!1,xh),Ce(e,n)}}function Tg(t,A){let e=this.cache,n=A.elements;if(n===void 0){if(Pe(e,A))return;t.uniformMatrix3fv(this.addr,!1,A),Ce(e,A)}else{if(Pe(e,n))return;vh.set(n),t.uniformMatrix3fv(this.addr,!1,vh),Ce(e,n)}}function Pg(t,A){let e=this.cache,n=A.elements;if(n===void 0){if(Pe(e,A))return;t.uniformMatrix4fv(this.addr,!1,A),Ce(e,A)}else{if(Pe(e,n))return;gh.set(n),t.uniformMatrix4fv(this.addr,!1,gh),Ce(e,n)}}function Cg(t,A){let e=this.cache;e[0]!==A&&(t.uniform1i(this.addr,A),e[0]=A)}function Dg(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(t.uniform2i(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Pe(e,A))return;t.uniform2iv(this.addr,A),Ce(e,A)}}function Rg(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(t.uniform3i(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(Pe(e,A))return;t.uniform3iv(this.addr,A),Ce(e,A)}}function Ig(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(t.uniform4i(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Pe(e,A))return;t.uniform4iv(this.addr,A),Ce(e,A)}}function Lg(t,A){let e=this.cache;e[0]!==A&&(t.uniform1ui(this.addr,A),e[0]=A)}function Ug(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y)&&(t.uniform2ui(this.addr,A.x,A.y),e[0]=A.x,e[1]=A.y);else{if(Pe(e,A))return;t.uniform2uiv(this.addr,A),Ce(e,A)}}function Fg(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z)&&(t.uniform3ui(this.addr,A.x,A.y,A.z),e[0]=A.x,e[1]=A.y,e[2]=A.z);else{if(Pe(e,A))return;t.uniform3uiv(this.addr,A),Ce(e,A)}}function Ng(t,A){let e=this.cache;if(A.x!==void 0)(e[0]!==A.x||e[1]!==A.y||e[2]!==A.z||e[3]!==A.w)&&(t.uniform4ui(this.addr,A.x,A.y,A.z,A.w),e[0]=A.x,e[1]=A.y,e[2]=A.z,e[3]=A.w);else{if(Pe(e,A))return;t.uniform4uiv(this.addr,A),Ce(e,A)}}function Bg(t,A,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?(fh.compareFunction=Xh,s=fh):s=Jh,e.setTexture2D(A||s,i)}function Og(t,A,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(A||Qh,i)}function zg(t,A,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(A||Kh,i)}function kg(t,A,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(A||jh,i)}function Hg(t){switch(t){case 5126:return wg;case 35664:return Mg;case 35665:return Sg;case 35666:return bg;case 35674:return Eg;case 35675:return Tg;case 35676:return Pg;case 5124:case 35670:return Cg;case 35667:case 35671:return Dg;case 35668:case 35672:return Rg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Ug;case 36295:return Fg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return kg}}function Vg(t,A){t.uniform1fv(this.addr,A)}function Gg(t,A){let e=Xi(A,this.size,2);t.uniform2fv(this.addr,e)}function Wg(t,A){let e=Xi(A,this.size,3);t.uniform3fv(this.addr,e)}function Xg(t,A){let e=Xi(A,this.size,4);t.uniform4fv(this.addr,e)}function qg(t,A){let e=Xi(A,this.size,4);t.uniformMatrix2fv(this.addr,!1,e)}function Yg(t,A){let e=Xi(A,this.size,9);t.uniformMatrix3fv(this.addr,!1,e)}function $g(t,A){let e=Xi(A,this.size,16);t.uniformMatrix4fv(this.addr,!1,e)}function Zg(t,A){t.uniform1iv(this.addr,A)}function Jg(t,A){t.uniform2iv(this.addr,A)}function jg(t,A){t.uniform3iv(this.addr,A)}function Qg(t,A){t.uniform4iv(this.addr,A)}function Kg(t,A){t.uniform1uiv(this.addr,A)}function A0(t,A){t.uniform2uiv(this.addr,A)}function e0(t,A){t.uniform3uiv(this.addr,A)}function t0(t,A){t.uniform4uiv(this.addr,A)}function n0(t,A,e){let n=this.cache,i=A.length,s=Gr(e,i);Pe(n,s)||(t.uniform1iv(this.addr,s),Ce(n,s));for(let r=0;r!==i;++r)e.setTexture2D(A[r]||Jh,s[r])}function i0(t,A,e){let n=this.cache,i=A.length,s=Gr(e,i);Pe(n,s)||(t.uniform1iv(this.addr,s),Ce(n,s));for(let r=0;r!==i;++r)e.setTexture3D(A[r]||Qh,s[r])}function s0(t,A,e){let n=this.cache,i=A.length,s=Gr(e,i);Pe(n,s)||(t.uniform1iv(this.addr,s),Ce(n,s));for(let r=0;r!==i;++r)e.setTextureCube(A[r]||Kh,s[r])}function r0(t,A,e){let n=this.cache,i=A.length,s=Gr(e,i);Pe(n,s)||(t.uniform1iv(this.addr,s),Ce(n,s));for(let r=0;r!==i;++r)e.setTexture2DArray(A[r]||jh,s[r])}function a0(t){switch(t){case 5126:return Vg;case 35664:return Gg;case 35665:return Wg;case 35666:return Xg;case 35674:return qg;case 35675:return Yg;case 35676:return $g;case 5124:case 35670:return Zg;case 35667:case 35671:return Jg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return Kg;case 36294:return A0;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}var el=class{constructor(A,e,n){this.id=A,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Hg(e.type)}},tl=class{constructor(A,e,n){this.id=A,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=a0(e.type)}},nl=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(A,e[a.id],n)}}},ro=/(\w+)(\])?(\[|\.)?/g;function _h(t,A){t.seq.push(A),t.map[A.id]=A}function o0(t,A,e){let n=t.name,i=n.length;for(ro.lastIndex=0;;){let s=ro.exec(n),r=ro.lastIndex,a=s[1],o=s[2]==="]",c=s[3];if(o&&(a=a|0),c===void 0||c==="["&&r+2===i){_h(e,c===void 0?new el(a,t,A):new tl(a,t,A));break}else{let u=e.map[a];u===void 0&&(u=new nl(a),_h(e,u)),e=u}}}var Ui=class{constructor(A,e){this.seq=[],this.map={};let n=A.getProgramParameter(e,A.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=A.getActiveUniform(e,i),r=A.getUniformLocation(e,s.name);o0(s,r,this)}}setValue(A,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(A,n,i)}setOptional(A,e,n){let i=e[n];i!==void 0&&this.setValue(A,n,i)}static upload(A,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];o.needsUpdate!==!1&&a.setValue(A,o.value,i)}}static seqWithValue(A,e){let n=[];for(let i=0,s=A.length;i!==s;++i){let r=A[i];r.id in e&&n.push(r)}return n}};function yh(t,A,e){let n=t.createShader(A);return t.shaderSource(n,e),t.compileShader(n),n}var l0=37297,c0=0;function h0(t,A){let e=t.split(`
`),n=[],i=Math.max(A-6,0),s=Math.min(A+6,e.length);for(let r=i;r<s;r++){let a=r+1;n.push(`${a===A?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}var wh=new XA;function u0(t){KA._getMatrix(wh,KA.workingColorSpace,t);let A=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(KA.getTransfer(t)){case Vr:return[A,"LinearTransferOETF"];case oe:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[A,"LinearTransferOETF"]}}function Mh(t,A,e){let n=t.getShaderParameter(A,t.COMPILE_STATUS),i=t.getShaderInfoLog(A).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let r=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+h0(t.getShaderSource(A),r)}else return i}function d0(t,A){let e=u0(A);return[`vec4 ${t}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function f0(t,A){let e;switch(A){case wl:e="Linear";break;case Ml:e="Reinhard";break;case Sl:e="Cineon";break;case bl:e="ACESFilmic";break;case El:e="AgX";break;case Tl:e="Neutral";break;case Wd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),e="Linear"}return"vec3 "+t+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hr=new N;function p0(){KA.getLuminanceCoefficients(hr);let t=hr.x.toFixed(4),A=hr.y.toFixed(4),e=hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${A}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m0(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xs).join(`
`)}function g0(t){let A=[];for(let e in t){let n=t[e];n!==!1&&A.push("#define "+e+" "+n)}return A.join(`
`)}function v0(t,A){let e={},n=t.getProgramParameter(A,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(A,i),r=s.name,a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:t.getAttribLocation(A,r),locationSize:a}}return e}function xs(t){return t!==""}function Sh(t,A){let e=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function bh(t,A){return t.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var x0=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(t){return t.replace(x0,y0)}var _0=new Map;function y0(t,A){let e=ZA[A];if(e===void 0){let n=_0.get(A);if(n!==void 0)e=ZA[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,n);else throw new Error("Can not resolve #include <"+A+">")}return il(e)}var w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eh(t){return t.replace(w0,M0)}function M0(t,A,e,n){let i="";for(let s=parseInt(A);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Th(t){let A=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?A+=`
#define HIGH_PRECISION`:t.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}function S0(t){let A="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Lh?A="SHADOWMAP_TYPE_PCF":t.shadowMapType===Md?A="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===un&&(A="SHADOWMAP_TYPE_VSM"),A}function b0(t){let A="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Ni:case Bi:A="ENVMAP_TYPE_CUBE";break;case kr:A="ENVMAP_TYPE_CUBE_UV";break}return A}function E0(t){let A="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Bi&&(A="ENVMAP_MODE_REFRACTION"),A}function T0(t){let A="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Uh:A="ENVMAP_BLENDING_MULTIPLY";break;case Vd:A="ENVMAP_BLENDING_MIX";break;case Gd:A="ENVMAP_BLENDING_ADD";break}return A}function P0(t){let A=t.envMapCubeUVHeight;if(A===null)return null;let e=Math.log2(A)-2,n=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function C0(t,A,e,n){let i=t.getContext(),s=e.defines,r=e.vertexShader,a=e.fragmentShader,o=S0(e),c=b0(e),l=E0(e),u=T0(e),d=P0(e),p=m0(e),g=g0(s),x=i.createProgram(),f,h,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),f.length>0&&(f+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(xs).join(`
`),h.length>0&&(h+=`
`)):(f=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xs).join(`
`),h=[Th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Rn?"#define TONE_MAPPING":"",e.toneMapping!==Rn?ZA.tonemapping_pars_fragment:"",e.toneMapping!==Rn?f0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ZA.colorspace_pars_fragment,d0("linearToOutputTexel",e.outputColorSpace),p0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xs).join(`
`)),r=il(r),r=Sh(r,e),r=bh(r,e),a=il(a),a=Sh(a,e),a=bh(a,e),r=Eh(r),a=Eh(a),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,h=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let b=E+f+r,M=E+h+a,O=yh(i,i.VERTEX_SHADER,b),T=yh(i,i.FRAGMENT_SHADER,M);i.attachShader(x,O),i.attachShader(x,T),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(D){if(t.debug.checkShaderErrors){let Q=i.getProgramInfoLog(x).trim(),X=i.getShaderInfoLog(O).trim(),K=i.getShaderInfoLog(T).trim(),nA=!0,j=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(nA=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,x,O,T);else{let rA=Mh(i,O,"vertex"),q=Mh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Q+`
`+rA+`
`+q)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(X===""||K==="")&&(j=!1);j&&(D.diagnostics={runnable:nA,programLog:Q,vertexShader:{log:X,prefix:f},fragmentShader:{log:K,prefix:h}})}i.deleteShader(O),i.deleteShader(T),B=new Ui(i,x),w=v0(i,x)}let B;this.getUniforms=function(){return B===void 0&&C(this),B};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(x,l0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=c0++,this.cacheKey=A,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=T,this}var D0=0,sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A){let e=A.vertexShader,n=A.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(A);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(A){let e=this.materialCache.get(A);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(A),this}getVertexShaderID(A){return this._getShaderStage(A.vertexShader).id}getFragmentShaderID(A){return this._getShaderStage(A.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let e=this.materialCache,n=e.get(A);return n===void 0&&(n=new Set,e.set(A,n)),n}_getShaderStage(A){let e=this.shaderCache,n=e.get(A);return n===void 0&&(n=new rl(A),e.set(A,n)),n}},rl=class{constructor(A){this.id=D0++,this.code=A,this.usedTimes=0}};function R0(t,A,e,n,i,s,r){let a=new Sr,o=new sl,c=new Set,l=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function f(w,_,D,Q,X){let K=Q.fog,nA=X.geometry,j=w.isMeshStandardMaterial?Q.environment:null,rA=(w.isMeshStandardMaterial?e:A).get(w.envMap||j),q=rA&&rA.mapping===kr?rA.image.height:null,mA=g[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let _A=nA.morphAttributes.position||nA.morphAttributes.normal||nA.morphAttributes.color,CA=_A!==void 0?_A.length:0,HA=0;nA.morphAttributes.position!==void 0&&(HA=1),nA.morphAttributes.normal!==void 0&&(HA=2),nA.morphAttributes.color!==void 0&&(HA=3);let Ae,AA,lA,MA;if(mA){let GA=Yt[mA];Ae=GA.vertexShader,AA=GA.fragmentShader}else Ae=w.vertexShader,AA=w.fragmentShader,o.update(w),lA=o.getVertexShaderID(w),MA=o.getFragmentShaderID(w);let gA=t.getRenderTarget(),EA=t.state.buffers.depth.getReversed(),BA=X.isInstancedMesh===!0,VA=X.isBatchedMesh===!0,ne=!!w.map,qA=!!w.matcap,le=!!rA,U=!!w.aoMap,ie=!!w.lightMap,YA=!!w.bumpMap,$A=!!w.normalMap,UA=!!w.displacementMap,ce=!!w.emissiveMap,Y=!!w.metalnessMap,y=!!w.roughnessMap,m=w.anisotropy>0,L=w.clearcoat>0,W=w.dispersion>0,J=w.iridescence>0,H=w.sheen>0,cA=w.transmission>0,sA=m&&!!w.anisotropyMap,dA=L&&!!w.clearcoatMap,$=L&&!!w.clearcoatNormalMap,z=L&&!!w.clearcoatRoughnessMap,Z=J&&!!w.iridescenceMap,aA=J&&!!w.iridescenceThicknessMap,yA=H&&!!w.sheenColorMap,tA=H&&!!w.sheenRoughnessMap,SA=!!w.specularMap,TA=!!w.specularColorMap,FA=!!w.specularIntensityMap,P=cA&&!!w.transmissionMap,oA=cA&&!!w.thicknessMap,G=!!w.gradientMap,eA=!!w.alphaMap,vA=w.alphaTest>0,hA=!!w.alphaHash,RA=!!w.extensions,jA=Rn;w.toneMapped&&(gA===null||gA.isXRRenderTarget===!0)&&(jA=t.toneMapping);let he={shaderID:mA,shaderType:w.type,shaderName:w.name,vertexShader:Ae,fragmentShader:AA,defines:w.defines,customVertexShaderID:lA,customFragmentShaderID:MA,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:VA,batchingColor:VA&&X._colorsTexture!==null,instancing:BA,instancingColor:BA&&X.instanceColor!==null,instancingMorph:BA&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:gA===null?t.outputColorSpace:gA.isXRRenderTarget===!0?gA.texture.colorSpace:Wi,alphaToCoverage:!!w.alphaToCoverage,map:ne,matcap:qA,envMap:le,envMapMode:le&&rA.mapping,envMapCubeUVHeight:q,aoMap:U,lightMap:ie,bumpMap:YA,normalMap:$A,displacementMap:d&&UA,emissiveMap:ce,normalMapObjectSpace:$A&&w.normalMapType===Zd,normalMapTangentSpace:$A&&w.normalMapType===$d,metalnessMap:Y,roughnessMap:y,anisotropy:m,anisotropyMap:sA,clearcoat:L,clearcoatMap:dA,clearcoatNormalMap:$,clearcoatRoughnessMap:z,dispersion:W,iridescence:J,iridescenceMap:Z,iridescenceThicknessMap:aA,sheen:H,sheenColorMap:yA,sheenRoughnessMap:tA,specularMap:SA,specularColorMap:TA,specularIntensityMap:FA,transmission:cA,transmissionMap:P,thicknessMap:oA,gradientMap:G,opaque:w.transparent===!1&&w.blending===Ri&&w.alphaToCoverage===!1,alphaMap:eA,alphaTest:vA,alphaHash:hA,combine:w.combine,mapUv:ne&&x(w.map.channel),aoMapUv:U&&x(w.aoMap.channel),lightMapUv:ie&&x(w.lightMap.channel),bumpMapUv:YA&&x(w.bumpMap.channel),normalMapUv:$A&&x(w.normalMap.channel),displacementMapUv:UA&&x(w.displacementMap.channel),emissiveMapUv:ce&&x(w.emissiveMap.channel),metalnessMapUv:Y&&x(w.metalnessMap.channel),roughnessMapUv:y&&x(w.roughnessMap.channel),anisotropyMapUv:sA&&x(w.anisotropyMap.channel),clearcoatMapUv:dA&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:$&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:aA&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:yA&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:tA&&x(w.sheenRoughnessMap.channel),specularMapUv:SA&&x(w.specularMap.channel),specularColorMapUv:TA&&x(w.specularColorMap.channel),specularIntensityMapUv:FA&&x(w.specularIntensityMap.channel),transmissionMapUv:P&&x(w.transmissionMap.channel),thicknessMapUv:oA&&x(w.thicknessMap.channel),alphaMapUv:eA&&x(w.alphaMap.channel),vertexTangents:!!nA.attributes.tangent&&($A||m),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!nA.attributes.color&&nA.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!nA.attributes.uv&&(ne||eA),fog:!!K,useFog:w.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:EA,skinning:X.isSkinnedMesh===!0,morphTargets:nA.morphAttributes.position!==void 0,morphNormals:nA.morphAttributes.normal!==void 0,morphColors:nA.morphAttributes.color!==void 0,morphTargetsCount:CA,morphTextureStride:HA,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:jA,decodeVideoTexture:ne&&w.map.isVideoTexture===!0&&KA.getTransfer(w.map.colorSpace)===oe,decodeVideoTextureEmissive:ce&&w.emissiveMap.isVideoTexture===!0&&KA.getTransfer(w.emissiveMap.colorSpace)===oe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Mt,flipSided:w.side===st,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:RA&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(RA&&w.extensions.multiDraw===!0||VA)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function h(w){let _=[];if(w.shaderID?_.push(w.shaderID):(_.push(w.customVertexShaderID),_.push(w.customFragmentShaderID)),w.defines!==void 0)for(let D in w.defines)_.push(D),_.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(E(_,w),b(_,w),_.push(t.outputColorSpace)),_.push(w.customProgramCacheKey),_.join()}function E(w,_){w.push(_.precision),w.push(_.outputColorSpace),w.push(_.envMapMode),w.push(_.envMapCubeUVHeight),w.push(_.mapUv),w.push(_.alphaMapUv),w.push(_.lightMapUv),w.push(_.aoMapUv),w.push(_.bumpMapUv),w.push(_.normalMapUv),w.push(_.displacementMapUv),w.push(_.emissiveMapUv),w.push(_.metalnessMapUv),w.push(_.roughnessMapUv),w.push(_.anisotropyMapUv),w.push(_.clearcoatMapUv),w.push(_.clearcoatNormalMapUv),w.push(_.clearcoatRoughnessMapUv),w.push(_.iridescenceMapUv),w.push(_.iridescenceThicknessMapUv),w.push(_.sheenColorMapUv),w.push(_.sheenRoughnessMapUv),w.push(_.specularMapUv),w.push(_.specularColorMapUv),w.push(_.specularIntensityMapUv),w.push(_.transmissionMapUv),w.push(_.thicknessMapUv),w.push(_.combine),w.push(_.fogExp2),w.push(_.sizeAttenuation),w.push(_.morphTargetsCount),w.push(_.morphAttributeCount),w.push(_.numDirLights),w.push(_.numPointLights),w.push(_.numSpotLights),w.push(_.numSpotLightMaps),w.push(_.numHemiLights),w.push(_.numRectAreaLights),w.push(_.numDirLightShadows),w.push(_.numPointLightShadows),w.push(_.numSpotLightShadows),w.push(_.numSpotLightShadowsWithMaps),w.push(_.numLightProbes),w.push(_.shadowMapType),w.push(_.toneMapping),w.push(_.numClippingPlanes),w.push(_.numClipIntersection),w.push(_.depthPacking)}function b(w,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),w.push(a.mask)}function M(w){let _=g[w.type],D;if(_){let Q=Yt[_];D=Bn.clone(Q.uniforms)}else D=w.uniforms;return D}function O(w,_){let D;for(let Q=0,X=l.length;Q<X;Q++){let K=l[Q];if(K.cacheKey===_){D=K,++D.usedTimes;break}}return D===void 0&&(D=new C0(t,_,w,s),l.push(D)),D}function T(w){if(--w.usedTimes===0){let _=l.indexOf(w);l[_]=l[l.length-1],l.pop(),w.destroy()}}function C(w){o.remove(w)}function B(){o.dispose()}return{getParameters:f,getProgramCacheKey:h,getUniforms:M,acquireProgram:O,releaseProgram:T,releaseShaderCache:C,programs:l,dispose:B}}function I0(){let t=new WeakMap;function A(r){return t.has(r)}function e(r){let a=t.get(r);return a===void 0&&(a={},t.set(r,a)),a}function n(r){t.delete(r)}function i(r,a,o){t.get(r)[a]=o}function s(){t=new WeakMap}return{has:A,get:e,remove:n,update:i,dispose:s}}function L0(t,A){return t.groupOrder!==A.groupOrder?t.groupOrder-A.groupOrder:t.renderOrder!==A.renderOrder?t.renderOrder-A.renderOrder:t.material.id!==A.material.id?t.material.id-A.material.id:t.z!==A.z?t.z-A.z:t.id-A.id}function Ph(t,A){return t.groupOrder!==A.groupOrder?t.groupOrder-A.groupOrder:t.renderOrder!==A.renderOrder?t.renderOrder-A.renderOrder:t.z!==A.z?A.z-t.z:t.id-A.id}function Ch(){let t=[],A=0,e=[],n=[],i=[];function s(){A=0,e.length=0,n.length=0,i.length=0}function r(u,d,p,g,x,f){let h=t[A];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},t[A]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=g,h.renderOrder=u.renderOrder,h.z=x,h.group=f),A++,h}function a(u,d,p,g,x,f){let h=r(u,d,p,g,x,f);p.transmission>0?n.push(h):p.transparent===!0?i.push(h):e.push(h)}function o(u,d,p,g,x,f){let h=r(u,d,p,g,x,f);p.transmission>0?n.unshift(h):p.transparent===!0?i.unshift(h):e.unshift(h)}function c(u,d){e.length>1&&e.sort(u||L0),n.length>1&&n.sort(d||Ph),i.length>1&&i.sort(d||Ph)}function l(){for(let u=A,d=t.length;u<d;u++){let p=t[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:a,unshift:o,finish:l,sort:c}}function U0(){let t=new WeakMap;function A(n,i){let s=t.get(n),r;return s===void 0?(r=new Ch,t.set(n,[r])):i>=s.length?(r=new Ch,s.push(r)):r=s[i],r}function e(){t=new WeakMap}return{get:A,dispose:e}}function F0(){let t={};return{get:function(A){if(t[A.id]!==void 0)return t[A.id];let e;switch(A.type){case"DirectionalLight":e={direction:new N,color:new OA};break;case"SpotLight":e={position:new N,direction:new N,color:new OA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new OA,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new OA,groundColor:new OA};break;case"RectAreaLight":e={color:new OA,position:new N,halfWidth:new N,halfHeight:new N};break}return t[A.id]=e,e}}}function N0(){let t={};return{get:function(A){if(t[A.id]!==void 0)return t[A.id];let e;switch(A.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kA};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kA};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kA,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[A.id]=e,e}}}var B0=0;function O0(t,A){return(A.castShadow?2:0)-(t.castShadow?2:0)+(A.map?1:0)-(t.map?1:0)}function z0(t){let A=new F0,e=N0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let i=new N,s=new we,r=new we;function a(c){let l=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,f=0,h=0,E=0,b=0,M=0,O=0,T=0,C=0;c.sort(O0);for(let w=0,_=c.length;w<_;w++){let D=c[w],Q=D.color,X=D.intensity,K=D.distance,nA=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)l+=Q.r*X,u+=Q.g*X,d+=Q.b*X;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],X);C++}else if(D.isDirectionalLight){let j=A.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let rA=D.shadow,q=e.get(D);q.shadowIntensity=rA.intensity,q.shadowBias=rA.bias,q.shadowNormalBias=rA.normalBias,q.shadowRadius=rA.radius,q.shadowMapSize=rA.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=nA,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=j,p++}else if(D.isSpotLight){let j=A.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(Q).multiplyScalar(X),j.distance=K,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[x]=j;let rA=D.shadow;if(D.map&&(n.spotLightMap[O]=D.map,O++,rA.updateMatrices(D),D.castShadow&&T++),n.spotLightMatrix[x]=rA.matrix,D.castShadow){let q=e.get(D);q.shadowIntensity=rA.intensity,q.shadowBias=rA.bias,q.shadowNormalBias=rA.normalBias,q.shadowRadius=rA.radius,q.shadowMapSize=rA.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=nA,M++}x++}else if(D.isRectAreaLight){let j=A.get(D);j.color.copy(Q).multiplyScalar(X),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[f]=j,f++}else if(D.isPointLight){let j=A.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let rA=D.shadow,q=e.get(D);q.shadowIntensity=rA.intensity,q.shadowBias=rA.bias,q.shadowNormalBias=rA.normalBias,q.shadowRadius=rA.radius,q.shadowMapSize=rA.mapSize,q.shadowCameraNear=rA.camera.near,q.shadowCameraFar=rA.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=nA,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=j,g++}else if(D.isHemisphereLight){let j=A.get(D);j.skyColor.copy(D.color).multiplyScalar(X),j.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[h]=j,h++}}f>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xA.LTC_FLOAT_1,n.rectAreaLTC2=xA.LTC_FLOAT_2):(n.rectAreaLTC1=xA.LTC_HALF_1,n.rectAreaLTC2=xA.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=d;let B=n.hash;(B.directionalLength!==p||B.pointLength!==g||B.spotLength!==x||B.rectAreaLength!==f||B.hemiLength!==h||B.numDirectionalShadows!==E||B.numPointShadows!==b||B.numSpotShadows!==M||B.numSpotMaps!==O||B.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+O-T,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,B.directionalLength=p,B.pointLength=g,B.spotLength=x,B.rectAreaLength=f,B.hemiLength=h,B.numDirectionalShadows=E,B.numPointShadows=b,B.numSpotShadows=M,B.numSpotMaps=O,B.numLightProbes=C,n.version=B0++)}function o(c,l){let u=0,d=0,p=0,g=0,x=0,f=l.matrixWorldInverse;for(let h=0,E=c.length;h<E;h++){let b=c[h];if(b.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(f),u++}else if(b.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(f),p++}else if(b.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(f),r.identity(),s.copy(b.matrixWorld),s.premultiply(f),r.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(f),d++}else if(b.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(f),x++}}}return{setup:a,setupView:o,state:n}}function Dh(t){let A=new z0(t),e=[],n=[];function i(l){c.camera=l,e.length=0,n.length=0}function s(l){e.push(l)}function r(l){n.push(l)}function a(){A.setup(e)}function o(l){A.setupView(e,l)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:A,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:o,pushLight:s,pushShadow:r}}function k0(t){let A=new WeakMap;function e(i,s=0){let r=A.get(i),a;return r===void 0?(a=new Dh(t),A.set(i,[a])):s>=r.length?(a=new Dh(t),r.push(a)):a=r[s],a}function n(){A=new WeakMap}return{get:e,dispose:n}}var al=class extends ki{static get type(){return"MeshDepthMaterial"}constructor(A){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},ol=class extends ki{static get type(){return"MeshDistanceMaterial"}constructor(A){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}},H0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V0=`uniform sampler2D shadow_pass;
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
}`;function G0(t,A,e){let n=new Cr,i=new kA,s=new kA,r=new ye,a=new al({depthPacking:Yd}),o=new ol,c={},l=e.maxTextureSize,u={[In]:st,[st]:In,[Mt]:Mt},d=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kA},radius:{value:4}},vertexShader:H0,fragmentShader:V0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ue(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let h=this.type;this.render=function(T,C,B){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;let w=t.getRenderTarget(),_=t.getActiveCubeFace(),D=t.getActiveMipmapLevel(),Q=t.state;Q.setBlending(Jt),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let X=h!==un&&this.type===un,K=h===un&&this.type!==un;for(let nA=0,j=T.length;nA<j;nA++){let rA=T[nA],q=rA.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",rA,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let mA=q.getFrameExtents();if(i.multiply(mA),s.copy(q.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(s.x=Math.floor(l/mA.x),i.x=s.x*mA.x,q.mapSize.x=s.x),i.y>l&&(s.y=Math.floor(l/mA.y),i.y=s.y*mA.y,q.mapSize.y=s.y)),q.map===null||X===!0||K===!0){let CA=this.type!==un?{minFilter:je,magFilter:je}:{};q.map!==null&&q.map.dispose(),q.map=new ke(i.x,i.y,CA),q.map.texture.name=rA.name+".shadowMap",q.camera.updateProjectionMatrix()}t.setRenderTarget(q.map),t.clear();let _A=q.getViewportCount();for(let CA=0;CA<_A;CA++){let HA=q.getViewport(CA);r.set(s.x*HA.x,s.y*HA.y,s.x*HA.z,s.y*HA.w),Q.viewport(r),q.updateMatrices(rA,CA),n=q.getFrustum(),M(C,B,q.camera,rA,this.type)}q.isPointLightShadow!==!0&&this.type===un&&E(q,B),q.needsUpdate=!1}h=this.type,f.needsUpdate=!1,t.setRenderTarget(w,_,D)};function E(T,C){let B=A.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ke(i.x,i.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(C,null,B,d,x,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(C,null,B,p,x,null)}function b(T,C,B,w){let _=null,D=B.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)_=D;else if(_=B.isPointLight===!0?o:a,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Q=_.uuid,X=C.uuid,K=c[Q];K===void 0&&(K={},c[Q]=K);let nA=K[X];nA===void 0&&(nA=_.clone(),K[X]=nA,C.addEventListener("dispose",O)),_=nA}if(_.visible=C.visible,_.wireframe=C.wireframe,w===un?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,B.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let Q=t.properties.get(_);Q.light=B}return _}function M(T,C,B,w,_){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&_===un)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld);let X=A.update(T),K=T.material;if(Array.isArray(K)){let nA=X.groups;for(let j=0,rA=nA.length;j<rA;j++){let q=nA[j],mA=K[q.materialIndex];if(mA&&mA.visible){let _A=b(T,mA,w,_);T.onBeforeShadow(t,T,C,B,X,_A,q),t.renderBufferDirect(B,null,X,_A,T,q),T.onAfterShadow(t,T,C,B,X,_A,q)}}}else if(K.visible){let nA=b(T,K,w,_);T.onBeforeShadow(t,T,C,B,X,nA,null),t.renderBufferDirect(B,null,X,nA,T,null),T.onAfterShadow(t,T,C,B,X,nA,null)}}let Q=T.children;for(let X=0,K=Q.length;X<K;X++)M(Q[X],C,B,w,_)}function O(T){T.target.removeEventListener("dispose",O);for(let B in c){let w=c[B],_=T.target.uuid;_ in w&&(w[_].dispose(),delete w[_])}}}var W0={[lo]:co,[ho]:po,[uo]:mo,[Fi]:fo,[co]:lo,[po]:ho,[mo]:uo,[fo]:Fi};function X0(t,A){function e(){let P=!1,oA=new ye,G=null,eA=new ye(0,0,0,0);return{setMask:function(vA){G!==vA&&!P&&(t.colorMask(vA,vA,vA,vA),G=vA)},setLocked:function(vA){P=vA},setClear:function(vA,hA,RA,jA,he){he===!0&&(vA*=jA,hA*=jA,RA*=jA),oA.set(vA,hA,RA,jA),eA.equals(oA)===!1&&(t.clearColor(vA,hA,RA,jA),eA.copy(oA))},reset:function(){P=!1,G=null,eA.set(-1,0,0,0)}}}function n(){let P=!1,oA=!1,G=null,eA=null,vA=null;return{setReversed:function(hA){if(oA!==hA){let RA=A.get("EXT_clip_control");oA?RA.clipControlEXT(RA.LOWER_LEFT_EXT,RA.ZERO_TO_ONE_EXT):RA.clipControlEXT(RA.LOWER_LEFT_EXT,RA.NEGATIVE_ONE_TO_ONE_EXT);let jA=vA;vA=null,this.setClear(jA)}oA=hA},getReversed:function(){return oA},setTest:function(hA){hA?gA(t.DEPTH_TEST):EA(t.DEPTH_TEST)},setMask:function(hA){G!==hA&&!P&&(t.depthMask(hA),G=hA)},setFunc:function(hA){if(oA&&(hA=W0[hA]),eA!==hA){switch(hA){case lo:t.depthFunc(t.NEVER);break;case co:t.depthFunc(t.ALWAYS);break;case ho:t.depthFunc(t.LESS);break;case Fi:t.depthFunc(t.LEQUAL);break;case uo:t.depthFunc(t.EQUAL);break;case fo:t.depthFunc(t.GEQUAL);break;case po:t.depthFunc(t.GREATER);break;case mo:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}eA=hA}},setLocked:function(hA){P=hA},setClear:function(hA){vA!==hA&&(oA&&(hA=1-hA),t.clearDepth(hA),vA=hA)},reset:function(){P=!1,G=null,eA=null,vA=null,oA=!1}}}function i(){let P=!1,oA=null,G=null,eA=null,vA=null,hA=null,RA=null,jA=null,he=null;return{setTest:function(GA){P||(GA?gA(t.STENCIL_TEST):EA(t.STENCIL_TEST))},setMask:function(GA){oA!==GA&&!P&&(t.stencilMask(GA),oA=GA)},setFunc:function(GA,se,de){(G!==GA||eA!==se||vA!==de)&&(t.stencilFunc(GA,se,de),G=GA,eA=se,vA=de)},setOp:function(GA,se,de){(hA!==GA||RA!==se||jA!==de)&&(t.stencilOp(GA,se,de),hA=GA,RA=se,jA=de)},setLocked:function(GA){P=GA},setClear:function(GA){he!==GA&&(t.clearStencil(GA),he=GA)},reset:function(){P=!1,oA=null,G=null,eA=null,vA=null,hA=null,RA=null,jA=null,he=null}}}let s=new e,r=new n,a=new i,o=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,p=[],g=null,x=!1,f=null,h=null,E=null,b=null,M=null,O=null,T=null,C=new OA(0,0,0),B=0,w=!1,_=null,D=null,Q=null,X=null,K=null,nA=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,rA=0,q=t.getParameter(t.VERSION);q.indexOf("WebGL")!==-1?(rA=parseFloat(/^WebGL (\d)/.exec(q)[1]),j=rA>=1):q.indexOf("OpenGL ES")!==-1&&(rA=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),j=rA>=2);let mA=null,_A={},CA=t.getParameter(t.SCISSOR_BOX),HA=t.getParameter(t.VIEWPORT),Ae=new ye().fromArray(CA),AA=new ye().fromArray(HA);function lA(P,oA,G,eA){let vA=new Uint8Array(4),hA=t.createTexture();t.bindTexture(P,hA),t.texParameteri(P,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(P,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let RA=0;RA<G;RA++)P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY?t.texImage3D(oA,0,t.RGBA,1,1,eA,0,t.RGBA,t.UNSIGNED_BYTE,vA):t.texImage2D(oA+RA,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,vA);return hA}let MA={};MA[t.TEXTURE_2D]=lA(t.TEXTURE_2D,t.TEXTURE_2D,1),MA[t.TEXTURE_CUBE_MAP]=lA(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),MA[t.TEXTURE_2D_ARRAY]=lA(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),MA[t.TEXTURE_3D]=lA(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),gA(t.DEPTH_TEST),r.setFunc(Fi),YA(!1),$A(Lc),gA(t.CULL_FACE),U(Jt);function gA(P){l[P]!==!0&&(t.enable(P),l[P]=!0)}function EA(P){l[P]!==!1&&(t.disable(P),l[P]=!1)}function BA(P,oA){return u[P]!==oA?(t.bindFramebuffer(P,oA),u[P]=oA,P===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=oA),P===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=oA),!0):!1}function VA(P,oA){let G=p,eA=!1;if(P){G=d.get(oA),G===void 0&&(G=[],d.set(oA,G));let vA=P.textures;if(G.length!==vA.length||G[0]!==t.COLOR_ATTACHMENT0){for(let hA=0,RA=vA.length;hA<RA;hA++)G[hA]=t.COLOR_ATTACHMENT0+hA;G.length=vA.length,eA=!0}}else G[0]!==t.BACK&&(G[0]=t.BACK,eA=!0);eA&&t.drawBuffers(G)}function ne(P){return g!==P?(t.useProgram(P),g=P,!0):!1}let qA={[jn]:t.FUNC_ADD,[bd]:t.FUNC_SUBTRACT,[Ed]:t.FUNC_REVERSE_SUBTRACT};qA[Td]=t.MIN,qA[Pd]=t.MAX;let le={[Cd]:t.ZERO,[Dd]:t.ONE,[Rd]:t.SRC_COLOR,[ao]:t.SRC_ALPHA,[Bd]:t.SRC_ALPHA_SATURATE,[Fd]:t.DST_COLOR,[Ld]:t.DST_ALPHA,[Id]:t.ONE_MINUS_SRC_COLOR,[oo]:t.ONE_MINUS_SRC_ALPHA,[Nd]:t.ONE_MINUS_DST_COLOR,[Ud]:t.ONE_MINUS_DST_ALPHA,[Od]:t.CONSTANT_COLOR,[zd]:t.ONE_MINUS_CONSTANT_COLOR,[kd]:t.CONSTANT_ALPHA,[Hd]:t.ONE_MINUS_CONSTANT_ALPHA};function U(P,oA,G,eA,vA,hA,RA,jA,he,GA){if(P===Jt){x===!0&&(EA(t.BLEND),x=!1);return}if(x===!1&&(gA(t.BLEND),x=!0),P!==Sd){if(P!==f||GA!==w){if((h!==jn||M!==jn)&&(t.blendEquation(t.FUNC_ADD),h=jn,M=jn),GA)switch(P){case Ri:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case vr:t.blendFunc(t.ONE,t.ONE);break;case Uc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Fc:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ri:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case vr:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Uc:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Fc:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}E=null,b=null,O=null,T=null,C.set(0,0,0),B=0,f=P,w=GA}return}vA=vA||oA,hA=hA||G,RA=RA||eA,(oA!==h||vA!==M)&&(t.blendEquationSeparate(qA[oA],qA[vA]),h=oA,M=vA),(G!==E||eA!==b||hA!==O||RA!==T)&&(t.blendFuncSeparate(le[G],le[eA],le[hA],le[RA]),E=G,b=eA,O=hA,T=RA),(jA.equals(C)===!1||he!==B)&&(t.blendColor(jA.r,jA.g,jA.b,he),C.copy(jA),B=he),f=P,w=!1}function ie(P,oA){P.side===Mt?EA(t.CULL_FACE):gA(t.CULL_FACE);let G=P.side===st;oA&&(G=!G),YA(G),P.blending===Ri&&P.transparent===!1?U(Jt):U(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),r.setFunc(P.depthFunc),r.setTest(P.depthTest),r.setMask(P.depthWrite),s.setMask(P.colorWrite);let eA=P.stencilWrite;a.setTest(eA),eA&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ce(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?gA(t.SAMPLE_ALPHA_TO_COVERAGE):EA(t.SAMPLE_ALPHA_TO_COVERAGE)}function YA(P){_!==P&&(P?t.frontFace(t.CW):t.frontFace(t.CCW),_=P)}function $A(P){P!==yd?(gA(t.CULL_FACE),P!==D&&(P===Lc?t.cullFace(t.BACK):P===wd?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):EA(t.CULL_FACE),D=P}function UA(P){P!==Q&&(j&&t.lineWidth(P),Q=P)}function ce(P,oA,G){P?(gA(t.POLYGON_OFFSET_FILL),(X!==oA||K!==G)&&(t.polygonOffset(oA,G),X=oA,K=G)):EA(t.POLYGON_OFFSET_FILL)}function Y(P){P?gA(t.SCISSOR_TEST):EA(t.SCISSOR_TEST)}function y(P){P===void 0&&(P=t.TEXTURE0+nA-1),mA!==P&&(t.activeTexture(P),mA=P)}function m(P,oA,G){G===void 0&&(mA===null?G=t.TEXTURE0+nA-1:G=mA);let eA=_A[G];eA===void 0&&(eA={type:void 0,texture:void 0},_A[G]=eA),(eA.type!==P||eA.texture!==oA)&&(mA!==G&&(t.activeTexture(G),mA=G),t.bindTexture(P,oA||MA[P]),eA.type=P,eA.texture=oA)}function L(){let P=_A[mA];P!==void 0&&P.type!==void 0&&(t.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function W(){try{t.compressedTexImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{t.compressedTexImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function H(){try{t.texSubImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function cA(){try{t.texSubImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function sA(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function dA(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{t.texStorage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function z(){try{t.texStorage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{t.texImage2D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function aA(){try{t.texImage3D.apply(t,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function yA(P){Ae.equals(P)===!1&&(t.scissor(P.x,P.y,P.z,P.w),Ae.copy(P))}function tA(P){AA.equals(P)===!1&&(t.viewport(P.x,P.y,P.z,P.w),AA.copy(P))}function SA(P,oA){let G=c.get(oA);G===void 0&&(G=new WeakMap,c.set(oA,G));let eA=G.get(P);eA===void 0&&(eA=t.getUniformBlockIndex(oA,P.name),G.set(P,eA))}function TA(P,oA){let eA=c.get(oA).get(P);o.get(oA)!==eA&&(t.uniformBlockBinding(oA,eA,P.__bindingPointIndex),o.set(oA,eA))}function FA(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),l={},mA=null,_A={},u={},d=new WeakMap,p=[],g=null,x=!1,f=null,h=null,E=null,b=null,M=null,O=null,T=null,C=new OA(0,0,0),B=0,w=!1,_=null,D=null,Q=null,X=null,K=null,Ae.set(0,0,t.canvas.width,t.canvas.height),AA.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:gA,disable:EA,bindFramebuffer:BA,drawBuffers:VA,useProgram:ne,setBlending:U,setMaterial:ie,setFlipSided:YA,setCullFace:$A,setLineWidth:UA,setPolygonOffset:ce,setScissorTest:Y,activeTexture:y,bindTexture:m,unbindTexture:L,compressedTexImage2D:W,compressedTexImage3D:J,texImage2D:Z,texImage3D:aA,updateUBOMapping:SA,uniformBlockBinding:TA,texStorage2D:$,texStorage3D:z,texSubImage2D:H,texSubImage3D:cA,compressedTexSubImage2D:sA,compressedTexSubImage3D:dA,scissor:yA,viewport:tA,reset:FA}}function Rh(t,A,e,n){let i=q0(n);switch(e){case zh:return t*A;case Hh:return t*A;case Vh:return t*A*2;case Hr:return t*A/i.components*i.byteLength;case Rl:return t*A/i.components*i.byteLength;case Gh:return t*A*2/i.components*i.byteLength;case Il:return t*A*2/i.components*i.byteLength;case kh:return t*A*3/i.components*i.byteLength;case Ut:return t*A*4/i.components*i.byteLength;case Ll:return t*A*4/i.components*i.byteLength;case dr:case fr:return Math.floor((t+3)/4)*Math.floor((A+3)/4)*8;case pr:case mr:return Math.floor((t+3)/4)*Math.floor((A+3)/4)*16;case wo:case So:return Math.max(t,16)*Math.max(A,8)/4;case yo:case Mo:return Math.max(t,8)*Math.max(A,8)/2;case bo:case Eo:return Math.floor((t+3)/4)*Math.floor((A+3)/4)*8;case To:return Math.floor((t+3)/4)*Math.floor((A+3)/4)*16;case Po:return Math.floor((t+3)/4)*Math.floor((A+3)/4)*16;case Co:return Math.floor((t+4)/5)*Math.floor((A+3)/4)*16;case Do:return Math.floor((t+4)/5)*Math.floor((A+4)/5)*16;case Ro:return Math.floor((t+5)/6)*Math.floor((A+4)/5)*16;case Io:return Math.floor((t+5)/6)*Math.floor((A+5)/6)*16;case Lo:return Math.floor((t+7)/8)*Math.floor((A+4)/5)*16;case Uo:return Math.floor((t+7)/8)*Math.floor((A+5)/6)*16;case Fo:return Math.floor((t+7)/8)*Math.floor((A+7)/8)*16;case No:return Math.floor((t+9)/10)*Math.floor((A+4)/5)*16;case Bo:return Math.floor((t+9)/10)*Math.floor((A+5)/6)*16;case Oo:return Math.floor((t+9)/10)*Math.floor((A+7)/8)*16;case zo:return Math.floor((t+9)/10)*Math.floor((A+9)/10)*16;case ko:return Math.floor((t+11)/12)*Math.floor((A+9)/10)*16;case Ho:return Math.floor((t+11)/12)*Math.floor((A+11)/12)*16;case gr:case Vo:case Go:return Math.ceil(t/4)*Math.ceil(A/4)*16;case Wh:case Wo:return Math.ceil(t/4)*Math.ceil(A/4)*8;case Xo:case qo:return Math.ceil(t/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function q0(t){switch(t){case mn:case Nh:return{byteLength:1,components:1};case ys:case Bh:case pt:return{byteLength:2,components:1};case Cl:case Dl:return{byteLength:2,components:4};case ei:case Pl:case Lt:return{byteLength:4,components:1};case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function Y0(t,A,e,n,i,s,r){let a=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kA,l=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,m){return p?new OffscreenCanvas(y,m):yr("canvas")}function x(y,m,L){let W=1,J=Y(y);if((J.width>L||J.height>L)&&(W=L/Math.max(J.width,J.height)),W<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let H=Math.floor(W*J.width),cA=Math.floor(W*J.height);u===void 0&&(u=g(H,cA));let sA=m?g(H,cA):u;return sA.width=H,sA.height=cA,sA.getContext("2d").drawImage(y,0,0,H,cA),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+H+"x"+cA+")."),sA}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),y;return y}function f(y){return y.generateMipmaps}function h(y){t.generateMipmap(y)}function E(y){return y.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?t.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(y,m,L,W,J=!1){if(y!==null){if(t[y]!==void 0)return t[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let H=m;if(m===t.RED&&(L===t.FLOAT&&(H=t.R32F),L===t.HALF_FLOAT&&(H=t.R16F),L===t.UNSIGNED_BYTE&&(H=t.R8)),m===t.RED_INTEGER&&(L===t.UNSIGNED_BYTE&&(H=t.R8UI),L===t.UNSIGNED_SHORT&&(H=t.R16UI),L===t.UNSIGNED_INT&&(H=t.R32UI),L===t.BYTE&&(H=t.R8I),L===t.SHORT&&(H=t.R16I),L===t.INT&&(H=t.R32I)),m===t.RG&&(L===t.FLOAT&&(H=t.RG32F),L===t.HALF_FLOAT&&(H=t.RG16F),L===t.UNSIGNED_BYTE&&(H=t.RG8)),m===t.RG_INTEGER&&(L===t.UNSIGNED_BYTE&&(H=t.RG8UI),L===t.UNSIGNED_SHORT&&(H=t.RG16UI),L===t.UNSIGNED_INT&&(H=t.RG32UI),L===t.BYTE&&(H=t.RG8I),L===t.SHORT&&(H=t.RG16I),L===t.INT&&(H=t.RG32I)),m===t.RGB_INTEGER&&(L===t.UNSIGNED_BYTE&&(H=t.RGB8UI),L===t.UNSIGNED_SHORT&&(H=t.RGB16UI),L===t.UNSIGNED_INT&&(H=t.RGB32UI),L===t.BYTE&&(H=t.RGB8I),L===t.SHORT&&(H=t.RGB16I),L===t.INT&&(H=t.RGB32I)),m===t.RGBA_INTEGER&&(L===t.UNSIGNED_BYTE&&(H=t.RGBA8UI),L===t.UNSIGNED_SHORT&&(H=t.RGBA16UI),L===t.UNSIGNED_INT&&(H=t.RGBA32UI),L===t.BYTE&&(H=t.RGBA8I),L===t.SHORT&&(H=t.RGBA16I),L===t.INT&&(H=t.RGBA32I)),m===t.RGB&&L===t.UNSIGNED_INT_5_9_9_9_REV&&(H=t.RGB9_E5),m===t.RGBA){let cA=J?Vr:KA.getTransfer(W);L===t.FLOAT&&(H=t.RGBA32F),L===t.HALF_FLOAT&&(H=t.RGBA16F),L===t.UNSIGNED_BYTE&&(H=cA===oe?t.SRGB8_ALPHA8:t.RGBA8),L===t.UNSIGNED_SHORT_4_4_4_4&&(H=t.RGBA4),L===t.UNSIGNED_SHORT_5_5_5_1&&(H=t.RGB5_A1)}return(H===t.R16F||H===t.R32F||H===t.RG16F||H===t.RG32F||H===t.RGBA16F||H===t.RGBA32F)&&A.get("EXT_color_buffer_float"),H}function M(y,m){let L;return y?m===null||m===ei||m===Oi?L=t.DEPTH24_STENCIL8:m===Lt?L=t.DEPTH32F_STENCIL8:m===ys&&(L=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===ei||m===Oi?L=t.DEPTH_COMPONENT24:m===Lt?L=t.DEPTH_COMPONENT32F:m===ys&&(L=t.DEPTH_COMPONENT16),L}function O(y,m){return f(y)===!0||y.isFramebufferTexture&&y.minFilter!==je&&y.minFilter!==$t?Math.log2(Math.max(m.width,m.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?m.mipmaps.length:1}function T(y){let m=y.target;m.removeEventListener("dispose",T),B(m),m.isVideoTexture&&l.delete(m)}function C(y){let m=y.target;m.removeEventListener("dispose",C),_(m)}function B(y){let m=n.get(y);if(m.__webglInit===void 0)return;let L=y.source,W=d.get(L);if(W){let J=W[m.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(y),Object.keys(W).length===0&&d.delete(L)}n.remove(y)}function w(y){let m=n.get(y);t.deleteTexture(m.__webglTexture);let L=y.source,W=d.get(L);delete W[m.__cacheKey],r.memory.textures--}function _(y){let m=n.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),n.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(m.__webglFramebuffer[W]))for(let J=0;J<m.__webglFramebuffer[W].length;J++)t.deleteFramebuffer(m.__webglFramebuffer[W][J]);else t.deleteFramebuffer(m.__webglFramebuffer[W]);m.__webglDepthbuffer&&t.deleteRenderbuffer(m.__webglDepthbuffer[W])}else{if(Array.isArray(m.__webglFramebuffer))for(let W=0;W<m.__webglFramebuffer.length;W++)t.deleteFramebuffer(m.__webglFramebuffer[W]);else t.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&t.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&t.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let W=0;W<m.__webglColorRenderbuffer.length;W++)m.__webglColorRenderbuffer[W]&&t.deleteRenderbuffer(m.__webglColorRenderbuffer[W]);m.__webglDepthRenderbuffer&&t.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let L=y.textures;for(let W=0,J=L.length;W<J;W++){let H=n.get(L[W]);H.__webglTexture&&(t.deleteTexture(H.__webglTexture),r.memory.textures--),n.remove(L[W])}n.remove(y)}let D=0;function Q(){D=0}function X(){let y=D;return y>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+i.maxTextures),D+=1,y}function K(y){let m=[];return m.push(y.wrapS),m.push(y.wrapT),m.push(y.wrapR||0),m.push(y.magFilter),m.push(y.minFilter),m.push(y.anisotropy),m.push(y.internalFormat),m.push(y.format),m.push(y.type),m.push(y.generateMipmaps),m.push(y.premultiplyAlpha),m.push(y.flipY),m.push(y.unpackAlignment),m.push(y.colorSpace),m.join()}function nA(y,m){let L=n.get(y);if(y.isVideoTexture&&UA(y),y.isRenderTargetTexture===!1&&y.version>0&&L.__version!==y.version){let W=y.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{AA(L,y,m);return}}e.bindTexture(t.TEXTURE_2D,L.__webglTexture,t.TEXTURE0+m)}function j(y,m){let L=n.get(y);if(y.version>0&&L.__version!==y.version){AA(L,y,m);return}e.bindTexture(t.TEXTURE_2D_ARRAY,L.__webglTexture,t.TEXTURE0+m)}function rA(y,m){let L=n.get(y);if(y.version>0&&L.__version!==y.version){AA(L,y,m);return}e.bindTexture(t.TEXTURE_3D,L.__webglTexture,t.TEXTURE0+m)}function q(y,m){let L=n.get(y);if(y.version>0&&L.__version!==y.version){lA(L,y,m);return}e.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+m)}let mA={[xo]:t.REPEAT,[Ai]:t.CLAMP_TO_EDGE,[_o]:t.MIRRORED_REPEAT},_A={[je]:t.NEAREST,[Xd]:t.NEAREST_MIPMAP_NEAREST,[Xs]:t.NEAREST_MIPMAP_LINEAR,[$t]:t.LINEAR,[Ra]:t.LINEAR_MIPMAP_NEAREST,[Zt]:t.LINEAR_MIPMAP_LINEAR},CA={[Jd]:t.NEVER,[tf]:t.ALWAYS,[jd]:t.LESS,[Xh]:t.LEQUAL,[Qd]:t.EQUAL,[ef]:t.GEQUAL,[Kd]:t.GREATER,[Af]:t.NOTEQUAL};function HA(y,m){if(m.type===Lt&&A.has("OES_texture_float_linear")===!1&&(m.magFilter===$t||m.magFilter===Ra||m.magFilter===Xs||m.magFilter===Zt||m.minFilter===$t||m.minFilter===Ra||m.minFilter===Xs||m.minFilter===Zt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(y,t.TEXTURE_WRAP_S,mA[m.wrapS]),t.texParameteri(y,t.TEXTURE_WRAP_T,mA[m.wrapT]),(y===t.TEXTURE_3D||y===t.TEXTURE_2D_ARRAY)&&t.texParameteri(y,t.TEXTURE_WRAP_R,mA[m.wrapR]),t.texParameteri(y,t.TEXTURE_MAG_FILTER,_A[m.magFilter]),t.texParameteri(y,t.TEXTURE_MIN_FILTER,_A[m.minFilter]),m.compareFunction&&(t.texParameteri(y,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(y,t.TEXTURE_COMPARE_FUNC,CA[m.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===je||m.minFilter!==Xs&&m.minFilter!==Zt||m.type===Lt&&A.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){let L=A.get("EXT_texture_filter_anisotropic");t.texParameterf(y,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,i.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function Ae(y,m){let L=!1;y.__webglInit===void 0&&(y.__webglInit=!0,m.addEventListener("dispose",T));let W=m.source,J=d.get(W);J===void 0&&(J={},d.set(W,J));let H=K(m);if(H!==y.__cacheKey){J[H]===void 0&&(J[H]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,L=!0),J[H].usedTimes++;let cA=J[y.__cacheKey];cA!==void 0&&(J[y.__cacheKey].usedTimes--,cA.usedTimes===0&&w(m)),y.__cacheKey=H,y.__webglTexture=J[H].texture}return L}function AA(y,m,L){let W=t.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(W=t.TEXTURE_2D_ARRAY),m.isData3DTexture&&(W=t.TEXTURE_3D);let J=Ae(y,m),H=m.source;e.bindTexture(W,y.__webglTexture,t.TEXTURE0+L);let cA=n.get(H);if(H.version!==cA.__version||J===!0){e.activeTexture(t.TEXTURE0+L);let sA=KA.getPrimaries(KA.workingColorSpace),dA=m.colorSpace===Dn?null:KA.getPrimaries(m.colorSpace),$=m.colorSpace===Dn||sA===dA?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,m.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let z=x(m.image,!1,i.maxTextureSize);z=ce(m,z);let Z=s.convert(m.format,m.colorSpace),aA=s.convert(m.type),yA=b(m.internalFormat,Z,aA,m.colorSpace,m.isVideoTexture);HA(W,m);let tA,SA=m.mipmaps,TA=m.isVideoTexture!==!0,FA=cA.__version===void 0||J===!0,P=H.dataReady,oA=O(m,z);if(m.isDepthTexture)yA=M(m.format===zi,m.type),FA&&(TA?e.texStorage2D(t.TEXTURE_2D,1,yA,z.width,z.height):e.texImage2D(t.TEXTURE_2D,0,yA,z.width,z.height,0,Z,aA,null));else if(m.isDataTexture)if(SA.length>0){TA&&FA&&e.texStorage2D(t.TEXTURE_2D,oA,yA,SA[0].width,SA[0].height);for(let G=0,eA=SA.length;G<eA;G++)tA=SA[G],TA?P&&e.texSubImage2D(t.TEXTURE_2D,G,0,0,tA.width,tA.height,Z,aA,tA.data):e.texImage2D(t.TEXTURE_2D,G,yA,tA.width,tA.height,0,Z,aA,tA.data);m.generateMipmaps=!1}else TA?(FA&&e.texStorage2D(t.TEXTURE_2D,oA,yA,z.width,z.height),P&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,z.width,z.height,Z,aA,z.data)):e.texImage2D(t.TEXTURE_2D,0,yA,z.width,z.height,0,Z,aA,z.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){TA&&FA&&e.texStorage3D(t.TEXTURE_2D_ARRAY,oA,yA,SA[0].width,SA[0].height,z.depth);for(let G=0,eA=SA.length;G<eA;G++)if(tA=SA[G],m.format!==Ut)if(Z!==null)if(TA){if(P)if(m.layerUpdates.size>0){let vA=Rh(tA.width,tA.height,m.format,m.type);for(let hA of m.layerUpdates){let RA=tA.data.subarray(hA*vA/tA.data.BYTES_PER_ELEMENT,(hA+1)*vA/tA.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,G,0,0,hA,tA.width,tA.height,1,Z,RA)}m.clearLayerUpdates()}else e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,G,0,0,0,tA.width,tA.height,z.depth,Z,tA.data)}else e.compressedTexImage3D(t.TEXTURE_2D_ARRAY,G,yA,tA.width,tA.height,z.depth,0,tA.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else TA?P&&e.texSubImage3D(t.TEXTURE_2D_ARRAY,G,0,0,0,tA.width,tA.height,z.depth,Z,aA,tA.data):e.texImage3D(t.TEXTURE_2D_ARRAY,G,yA,tA.width,tA.height,z.depth,0,Z,aA,tA.data)}else{TA&&FA&&e.texStorage2D(t.TEXTURE_2D,oA,yA,SA[0].width,SA[0].height);for(let G=0,eA=SA.length;G<eA;G++)tA=SA[G],m.format!==Ut?Z!==null?TA?P&&e.compressedTexSubImage2D(t.TEXTURE_2D,G,0,0,tA.width,tA.height,Z,tA.data):e.compressedTexImage2D(t.TEXTURE_2D,G,yA,tA.width,tA.height,0,tA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):TA?P&&e.texSubImage2D(t.TEXTURE_2D,G,0,0,tA.width,tA.height,Z,aA,tA.data):e.texImage2D(t.TEXTURE_2D,G,yA,tA.width,tA.height,0,Z,aA,tA.data)}else if(m.isDataArrayTexture)if(TA){if(FA&&e.texStorage3D(t.TEXTURE_2D_ARRAY,oA,yA,z.width,z.height,z.depth),P)if(m.layerUpdates.size>0){let G=Rh(z.width,z.height,m.format,m.type);for(let eA of m.layerUpdates){let vA=z.data.subarray(eA*G/z.data.BYTES_PER_ELEMENT,(eA+1)*G/z.data.BYTES_PER_ELEMENT);e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,eA,z.width,z.height,1,Z,aA,vA)}m.clearLayerUpdates()}else e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,Z,aA,z.data)}else e.texImage3D(t.TEXTURE_2D_ARRAY,0,yA,z.width,z.height,z.depth,0,Z,aA,z.data);else if(m.isData3DTexture)TA?(FA&&e.texStorage3D(t.TEXTURE_3D,oA,yA,z.width,z.height,z.depth),P&&e.texSubImage3D(t.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,Z,aA,z.data)):e.texImage3D(t.TEXTURE_3D,0,yA,z.width,z.height,z.depth,0,Z,aA,z.data);else if(m.isFramebufferTexture){if(FA)if(TA)e.texStorage2D(t.TEXTURE_2D,oA,yA,z.width,z.height);else{let G=z.width,eA=z.height;for(let vA=0;vA<oA;vA++)e.texImage2D(t.TEXTURE_2D,vA,yA,G,eA,0,Z,aA,null),G>>=1,eA>>=1}}else if(SA.length>0){if(TA&&FA){let G=Y(SA[0]);e.texStorage2D(t.TEXTURE_2D,oA,yA,G.width,G.height)}for(let G=0,eA=SA.length;G<eA;G++)tA=SA[G],TA?P&&e.texSubImage2D(t.TEXTURE_2D,G,0,0,Z,aA,tA):e.texImage2D(t.TEXTURE_2D,G,yA,Z,aA,tA);m.generateMipmaps=!1}else if(TA){if(FA){let G=Y(z);e.texStorage2D(t.TEXTURE_2D,oA,yA,G.width,G.height)}P&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,Z,aA,z)}else e.texImage2D(t.TEXTURE_2D,0,yA,Z,aA,z);f(m)&&h(W),cA.__version=H.version,m.onUpdate&&m.onUpdate(m)}y.__version=m.version}function lA(y,m,L){if(m.image.length!==6)return;let W=Ae(y,m),J=m.source;e.bindTexture(t.TEXTURE_CUBE_MAP,y.__webglTexture,t.TEXTURE0+L);let H=n.get(J);if(J.version!==H.__version||W===!0){e.activeTexture(t.TEXTURE0+L);let cA=KA.getPrimaries(KA.workingColorSpace),sA=m.colorSpace===Dn?null:KA.getPrimaries(m.colorSpace),dA=m.colorSpace===Dn||cA===sA?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,m.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,m.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,dA);let $=m.isCompressedTexture||m.image[0].isCompressedTexture,z=m.image[0]&&m.image[0].isDataTexture,Z=[];for(let eA=0;eA<6;eA++)!$&&!z?Z[eA]=x(m.image[eA],!0,i.maxCubemapSize):Z[eA]=z?m.image[eA].image:m.image[eA],Z[eA]=ce(m,Z[eA]);let aA=Z[0],yA=s.convert(m.format,m.colorSpace),tA=s.convert(m.type),SA=b(m.internalFormat,yA,tA,m.colorSpace),TA=m.isVideoTexture!==!0,FA=H.__version===void 0||W===!0,P=J.dataReady,oA=O(m,aA);HA(t.TEXTURE_CUBE_MAP,m);let G;if($){TA&&FA&&e.texStorage2D(t.TEXTURE_CUBE_MAP,oA,SA,aA.width,aA.height);for(let eA=0;eA<6;eA++){G=Z[eA].mipmaps;for(let vA=0;vA<G.length;vA++){let hA=G[vA];m.format!==Ut?yA!==null?TA?P&&e.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,vA,0,0,hA.width,hA.height,yA,hA.data):e.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,vA,SA,hA.width,hA.height,0,hA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):TA?P&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,vA,0,0,hA.width,hA.height,yA,tA,hA.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,vA,SA,hA.width,hA.height,0,yA,tA,hA.data)}}}else{if(G=m.mipmaps,TA&&FA){G.length>0&&oA++;let eA=Y(Z[0]);e.texStorage2D(t.TEXTURE_CUBE_MAP,oA,SA,eA.width,eA.height)}for(let eA=0;eA<6;eA++)if(z){TA?P&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,0,0,0,Z[eA].width,Z[eA].height,yA,tA,Z[eA].data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,0,SA,Z[eA].width,Z[eA].height,0,yA,tA,Z[eA].data);for(let vA=0;vA<G.length;vA++){let RA=G[vA].image[eA].image;TA?P&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,vA+1,0,0,RA.width,RA.height,yA,tA,RA.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,vA+1,SA,RA.width,RA.height,0,yA,tA,RA.data)}}else{TA?P&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,0,0,0,yA,tA,Z[eA]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,0,SA,yA,tA,Z[eA]);for(let vA=0;vA<G.length;vA++){let hA=G[vA];TA?P&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,vA+1,0,0,yA,tA,hA.image[eA]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+eA,vA+1,SA,yA,tA,hA.image[eA])}}}f(m)&&h(t.TEXTURE_CUBE_MAP),H.__version=J.version,m.onUpdate&&m.onUpdate(m)}y.__version=m.version}function MA(y,m,L,W,J,H){let cA=s.convert(L.format,L.colorSpace),sA=s.convert(L.type),dA=b(L.internalFormat,cA,sA,L.colorSpace),$=n.get(m),z=n.get(L);if(z.__renderTarget=m,!$.__hasExternalTextures){let Z=Math.max(1,m.width>>H),aA=Math.max(1,m.height>>H);J===t.TEXTURE_3D||J===t.TEXTURE_2D_ARRAY?e.texImage3D(J,H,dA,Z,aA,m.depth,0,cA,sA,null):e.texImage2D(J,H,dA,Z,aA,0,cA,sA,null)}e.bindFramebuffer(t.FRAMEBUFFER,y),$A(m)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,W,J,z.__webglTexture,0,YA(m)):(J===t.TEXTURE_2D||J>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,W,J,z.__webglTexture,H),e.bindFramebuffer(t.FRAMEBUFFER,null)}function gA(y,m,L){if(t.bindRenderbuffer(t.RENDERBUFFER,y),m.depthBuffer){let W=m.depthTexture,J=W&&W.isDepthTexture?W.type:null,H=M(m.stencilBuffer,J),cA=m.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,sA=YA(m);$A(m)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,sA,H,m.width,m.height):L?t.renderbufferStorageMultisample(t.RENDERBUFFER,sA,H,m.width,m.height):t.renderbufferStorage(t.RENDERBUFFER,H,m.width,m.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,cA,t.RENDERBUFFER,y)}else{let W=m.textures;for(let J=0;J<W.length;J++){let H=W[J],cA=s.convert(H.format,H.colorSpace),sA=s.convert(H.type),dA=b(H.internalFormat,cA,sA,H.colorSpace),$=YA(m);L&&$A(m)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,$,dA,m.width,m.height):$A(m)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$,dA,m.width,m.height):t.renderbufferStorage(t.RENDERBUFFER,dA,m.width,m.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function EA(y,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(t.FRAMEBUFFER,y),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(m.depthTexture);W.__renderTarget=m,(!W.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),nA(m.depthTexture,0);let J=W.__webglTexture,H=YA(m);if(m.depthTexture.format===Ii)$A(m)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,J,0,H):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,J,0);else if(m.depthTexture.format===zi)$A(m)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,J,0,H):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function BA(y){let m=n.get(y),L=y.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==y.depthTexture){let W=y.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),W){let J=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,W.removeEventListener("dispose",J)};W.addEventListener("dispose",J),m.__depthDisposeCallback=J}m.__boundDepthTexture=W}if(y.depthTexture&&!m.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");EA(m.__webglFramebuffer,y)}else if(L){m.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(t.FRAMEBUFFER,m.__webglFramebuffer[W]),m.__webglDepthbuffer[W]===void 0)m.__webglDepthbuffer[W]=t.createRenderbuffer(),gA(m.__webglDepthbuffer[W],y,!1);else{let J=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,H=m.__webglDepthbuffer[W];t.bindRenderbuffer(t.RENDERBUFFER,H),t.framebufferRenderbuffer(t.FRAMEBUFFER,J,t.RENDERBUFFER,H)}}else if(e.bindFramebuffer(t.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=t.createRenderbuffer(),gA(m.__webglDepthbuffer,y,!1);else{let W=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=m.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,W,t.RENDERBUFFER,J)}e.bindFramebuffer(t.FRAMEBUFFER,null)}function VA(y,m,L){let W=n.get(y);m!==void 0&&MA(W.__webglFramebuffer,y,y.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),L!==void 0&&BA(y)}function ne(y){let m=y.texture,L=n.get(y),W=n.get(m);y.addEventListener("dispose",C);let J=y.textures,H=y.isWebGLCubeRenderTarget===!0,cA=J.length>1;if(cA||(W.__webglTexture===void 0&&(W.__webglTexture=t.createTexture()),W.__version=m.version,r.memory.textures++),H){L.__webglFramebuffer=[];for(let sA=0;sA<6;sA++)if(m.mipmaps&&m.mipmaps.length>0){L.__webglFramebuffer[sA]=[];for(let dA=0;dA<m.mipmaps.length;dA++)L.__webglFramebuffer[sA][dA]=t.createFramebuffer()}else L.__webglFramebuffer[sA]=t.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){L.__webglFramebuffer=[];for(let sA=0;sA<m.mipmaps.length;sA++)L.__webglFramebuffer[sA]=t.createFramebuffer()}else L.__webglFramebuffer=t.createFramebuffer();if(cA)for(let sA=0,dA=J.length;sA<dA;sA++){let $=n.get(J[sA]);$.__webglTexture===void 0&&($.__webglTexture=t.createTexture(),r.memory.textures++)}if(y.samples>0&&$A(y)===!1){L.__webglMultisampledFramebuffer=t.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(t.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let sA=0;sA<J.length;sA++){let dA=J[sA];L.__webglColorRenderbuffer[sA]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,L.__webglColorRenderbuffer[sA]);let $=s.convert(dA.format,dA.colorSpace),z=s.convert(dA.type),Z=b(dA.internalFormat,$,z,dA.colorSpace,y.isXRRenderTarget===!0),aA=YA(y);t.renderbufferStorageMultisample(t.RENDERBUFFER,aA,Z,y.width,y.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+sA,t.RENDERBUFFER,L.__webglColorRenderbuffer[sA])}t.bindRenderbuffer(t.RENDERBUFFER,null),y.depthBuffer&&(L.__webglDepthRenderbuffer=t.createRenderbuffer(),gA(L.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(t.FRAMEBUFFER,null)}}if(H){e.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture),HA(t.TEXTURE_CUBE_MAP,m);for(let sA=0;sA<6;sA++)if(m.mipmaps&&m.mipmaps.length>0)for(let dA=0;dA<m.mipmaps.length;dA++)MA(L.__webglFramebuffer[sA][dA],y,m,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+sA,dA);else MA(L.__webglFramebuffer[sA],y,m,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+sA,0);f(m)&&h(t.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(cA){for(let sA=0,dA=J.length;sA<dA;sA++){let $=J[sA],z=n.get($);e.bindTexture(t.TEXTURE_2D,z.__webglTexture),HA(t.TEXTURE_2D,$),MA(L.__webglFramebuffer,y,$,t.COLOR_ATTACHMENT0+sA,t.TEXTURE_2D,0),f($)&&h(t.TEXTURE_2D)}e.unbindTexture()}else{let sA=t.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(sA=y.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(sA,W.__webglTexture),HA(sA,m),m.mipmaps&&m.mipmaps.length>0)for(let dA=0;dA<m.mipmaps.length;dA++)MA(L.__webglFramebuffer[dA],y,m,t.COLOR_ATTACHMENT0,sA,dA);else MA(L.__webglFramebuffer,y,m,t.COLOR_ATTACHMENT0,sA,0);f(m)&&h(sA),e.unbindTexture()}y.depthBuffer&&BA(y)}function qA(y){let m=y.textures;for(let L=0,W=m.length;L<W;L++){let J=m[L];if(f(J)){let H=E(y),cA=n.get(J).__webglTexture;e.bindTexture(H,cA),h(H),e.unbindTexture()}}}let le=[],U=[];function ie(y){if(y.samples>0){if($A(y)===!1){let m=y.textures,L=y.width,W=y.height,J=t.COLOR_BUFFER_BIT,H=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,cA=n.get(y),sA=m.length>1;if(sA)for(let dA=0;dA<m.length;dA++)e.bindFramebuffer(t.FRAMEBUFFER,cA.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+dA,t.RENDERBUFFER,null),e.bindFramebuffer(t.FRAMEBUFFER,cA.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+dA,t.TEXTURE_2D,null,0);e.bindFramebuffer(t.READ_FRAMEBUFFER,cA.__webglMultisampledFramebuffer),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,cA.__webglFramebuffer);for(let dA=0;dA<m.length;dA++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(J|=t.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(J|=t.STENCIL_BUFFER_BIT)),sA){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,cA.__webglColorRenderbuffer[dA]);let $=n.get(m[dA]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,$,0)}t.blitFramebuffer(0,0,L,W,0,0,L,W,J,t.NEAREST),o===!0&&(le.length=0,U.length=0,le.push(t.COLOR_ATTACHMENT0+dA),y.depthBuffer&&y.resolveDepthBuffer===!1&&(le.push(H),U.push(H),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,U)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(t.READ_FRAMEBUFFER,null),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),sA)for(let dA=0;dA<m.length;dA++){e.bindFramebuffer(t.FRAMEBUFFER,cA.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+dA,t.RENDERBUFFER,cA.__webglColorRenderbuffer[dA]);let $=n.get(m[dA]).__webglTexture;e.bindFramebuffer(t.FRAMEBUFFER,cA.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+dA,t.TEXTURE_2D,$,0)}e.bindFramebuffer(t.DRAW_FRAMEBUFFER,cA.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&o){let m=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[m])}}}function YA(y){return Math.min(i.maxSamples,y.samples)}function $A(y){let m=n.get(y);return y.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function UA(y){let m=r.render.frame;l.get(y)!==m&&(l.set(y,m),y.update())}function ce(y,m){let L=y.colorSpace,W=y.format,J=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||L!==Wi&&L!==Dn&&(KA.getTransfer(L)===oe?(W!==Ut||J!==mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),m}function Y(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=Q,this.setTexture2D=nA,this.setTexture2DArray=j,this.setTexture3D=rA,this.setTextureCube=q,this.rebindTextures=VA,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=qA,this.updateMultisampleRenderTarget=ie,this.setupDepthRenderbuffer=BA,this.setupFrameBufferTexture=MA,this.useMultisampledRTT=$A}function $0(t,A){function e(n,i=Dn){let s,r=KA.getTransfer(i);if(n===mn)return t.UNSIGNED_BYTE;if(n===Cl)return t.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return t.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===Nh)return t.BYTE;if(n===Bh)return t.SHORT;if(n===ys)return t.UNSIGNED_SHORT;if(n===Pl)return t.INT;if(n===ei)return t.UNSIGNED_INT;if(n===Lt)return t.FLOAT;if(n===pt)return t.HALF_FLOAT;if(n===zh)return t.ALPHA;if(n===kh)return t.RGB;if(n===Ut)return t.RGBA;if(n===Hh)return t.LUMINANCE;if(n===Vh)return t.LUMINANCE_ALPHA;if(n===Ii)return t.DEPTH_COMPONENT;if(n===zi)return t.DEPTH_STENCIL;if(n===Hr)return t.RED;if(n===Rl)return t.RED_INTEGER;if(n===Gh)return t.RG;if(n===Il)return t.RG_INTEGER;if(n===Ll)return t.RGBA_INTEGER;if(n===dr||n===fr||n===pr||n===mr)if(r===oe)if(s=A.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===dr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=A.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===dr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===wo||n===Mo||n===So)if(s=A.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===yo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===So)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===Eo||n===To)if(s=A.get("WEBGL_compressed_texture_etc"),s!==null){if(n===bo||n===Eo)return r===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===To)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Co||n===Do||n===Ro||n===Io||n===Lo||n===Uo||n===Fo||n===No||n===Bo||n===Oo||n===zo||n===ko||n===Ho)if(s=A.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Po)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Co)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===No)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return r===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gr||n===Vo||n===Go)if(s=A.get("EXT_texture_compression_bptc"),s!==null){if(n===gr)return r===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wh||n===Wo||n===Xo||n===qo)if(s=A.get("EXT_texture_compression_rgtc"),s!==null){if(n===gr)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Oi?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:e}}var ll=class extends Je{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},Di=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let e=this._hand;if(e)for(let n of A.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,c=this._hand;if(A&&e.session.visibilityState!=="visible-blurred"){if(c&&A.hand){r=!0;for(let x of A.hand.values()){let f=e.getJointPose(x,n),h=this._getHandJoint(c,x);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=l.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else o!==null&&A.gripSpace&&(s=e.getPose(A.gripSpace,n),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1));a!==null&&(i=e.getPose(A.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return a!==null&&(a.visible=i!==null),o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(A,e){if(A.joints[e.jointName]===void 0){let n=new Di;n.matrixAutoUpdate=!1,n.visible=!1,A.joints[e.jointName]=n,A.add(n)}return A.joints[e.jointName]}},J0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j0=`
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

}`,cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,e,n){if(this.texture===null){let i=new rt,s=A.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(A){if(this.texture!==null&&this.mesh===null){let e=A.cameras[0].viewport,n=new _e({vertexShader:J0,fragmentShader:j0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hl=class extends Ln{constructor(A,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,c=null,l=null,u=null,d=null,p=null,g=null,x=new cl,f=e.getContextAttributes(),h=null,E=null,b=[],M=[],O=new kA,T=null,C=new Je;C.viewport=new ye;let B=new Je;B.viewport=new ye;let w=[C,B],_=new ll,D=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(AA){let lA=b[AA];return lA===void 0&&(lA=new _s,b[AA]=lA),lA.getTargetRaySpace()},this.getControllerGrip=function(AA){let lA=b[AA];return lA===void 0&&(lA=new _s,b[AA]=lA),lA.getGripSpace()},this.getHand=function(AA){let lA=b[AA];return lA===void 0&&(lA=new _s,b[AA]=lA),lA.getHandSpace()};function X(AA){let lA=M.indexOf(AA.inputSource);if(lA===-1)return;let MA=b[lA];MA!==void 0&&(MA.update(AA.inputSource,AA.frame,c||r),MA.dispatchEvent({type:AA.type,data:AA.inputSource}))}function K(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",nA);for(let AA=0;AA<b.length;AA++){let lA=M[AA];lA!==null&&(M[AA]=null,b[AA].disconnect(lA))}D=null,Q=null,x.reset(),A.setRenderTarget(h),p=null,d=null,u=null,i=null,E=null,Ae.stop(),n.isPresenting=!1,A.setPixelRatio(T),A.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(AA){s=AA,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(AA){a=AA,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(AA){c=AA},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(AA){if(i=AA,i!==null){if(h=A.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",K),i.addEventListener("inputsourceschange",nA),f.xrCompatible!==!0&&await e.makeXRCompatible(),T=A.getPixelRatio(),A.getSize(O),i.renderState.layers===void 0){let lA={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,lA),i.updateRenderState({baseLayer:p}),A.setPixelRatio(1),A.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new ke(p.framebufferWidth,p.framebufferHeight,{format:Ut,type:mn,colorSpace:A.outputColorSpace,stencilBuffer:f.stencil})}else{let lA=null,MA=null,gA=null;f.depth&&(gA=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lA=f.stencil?zi:Ii,MA=f.stencil?Oi:ei);let EA={colorFormat:e.RGBA8,depthFormat:gA,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(EA),i.updateRenderState({layers:[d]}),A.setPixelRatio(1),A.setSize(d.textureWidth,d.textureHeight,!1),E=new ke(d.textureWidth,d.textureHeight,{format:Ut,type:mn,depthTexture:new Rr(d.textureWidth,d.textureHeight,MA,void 0,void 0,void 0,void 0,void 0,void 0,lA),stencilBuffer:f.stencil,colorSpace:A.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(a),Ae.setContext(i),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function nA(AA){for(let lA=0;lA<AA.removed.length;lA++){let MA=AA.removed[lA],gA=M.indexOf(MA);gA>=0&&(M[gA]=null,b[gA].disconnect(MA))}for(let lA=0;lA<AA.added.length;lA++){let MA=AA.added[lA],gA=M.indexOf(MA);if(gA===-1){for(let BA=0;BA<b.length;BA++)if(BA>=M.length){M.push(MA),gA=BA;break}else if(M[BA]===null){M[BA]=MA,gA=BA;break}if(gA===-1)break}let EA=b[gA];EA&&EA.connect(MA)}}let j=new N,rA=new N;function q(AA,lA,MA){j.setFromMatrixPosition(lA.matrixWorld),rA.setFromMatrixPosition(MA.matrixWorld);let gA=j.distanceTo(rA),EA=lA.projectionMatrix.elements,BA=MA.projectionMatrix.elements,VA=EA[14]/(EA[10]-1),ne=EA[14]/(EA[10]+1),qA=(EA[9]+1)/EA[5],le=(EA[9]-1)/EA[5],U=(EA[8]-1)/EA[0],ie=(BA[8]+1)/BA[0],YA=VA*U,$A=VA*ie,UA=gA/(-U+ie),ce=UA*-U;if(lA.matrixWorld.decompose(AA.position,AA.quaternion,AA.scale),AA.translateX(ce),AA.translateZ(UA),AA.matrixWorld.compose(AA.position,AA.quaternion,AA.scale),AA.matrixWorldInverse.copy(AA.matrixWorld).invert(),EA[10]===-1)AA.projectionMatrix.copy(lA.projectionMatrix),AA.projectionMatrixInverse.copy(lA.projectionMatrixInverse);else{let Y=VA+UA,y=ne+UA,m=YA-ce,L=$A+(gA-ce),W=qA*ne/y*Y,J=le*ne/y*Y;AA.projectionMatrix.makePerspective(m,L,W,J,Y,y),AA.projectionMatrixInverse.copy(AA.projectionMatrix).invert()}}function mA(AA,lA){lA===null?AA.matrixWorld.copy(AA.matrix):AA.matrixWorld.multiplyMatrices(lA.matrixWorld,AA.matrix),AA.matrixWorldInverse.copy(AA.matrixWorld).invert()}this.updateCamera=function(AA){if(i===null)return;let lA=AA.near,MA=AA.far;x.texture!==null&&(x.depthNear>0&&(lA=x.depthNear),x.depthFar>0&&(MA=x.depthFar)),_.near=B.near=C.near=lA,_.far=B.far=C.far=MA,(D!==_.near||Q!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),D=_.near,Q=_.far),C.layers.mask=AA.layers.mask|2,B.layers.mask=AA.layers.mask|4,_.layers.mask=C.layers.mask|B.layers.mask;let gA=AA.parent,EA=_.cameras;mA(_,gA);for(let BA=0;BA<EA.length;BA++)mA(EA[BA],gA);EA.length===2?q(_,C,B):_.projectionMatrix.copy(C.projectionMatrix),_A(AA,_,gA)};function _A(AA,lA,MA){MA===null?AA.matrix.copy(lA.matrixWorld):(AA.matrix.copy(MA.matrixWorld),AA.matrix.invert(),AA.matrix.multiply(lA.matrixWorld)),AA.matrix.decompose(AA.position,AA.quaternion,AA.scale),AA.updateMatrixWorld(!0),AA.projectionMatrix.copy(lA.projectionMatrix),AA.projectionMatrixInverse.copy(lA.projectionMatrixInverse),AA.isPerspectiveCamera&&(AA.fov=$o*2*Math.atan(1/AA.projectionMatrix.elements[5]),AA.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return o},this.setFoveation=function(AA){o=AA,d!==null&&(d.fixedFoveation=AA),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=AA)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let CA=null;function HA(AA,lA){if(l=lA.getViewerPose(c||r),g=lA,l!==null){let MA=l.views;p!==null&&(A.setRenderTargetFramebuffer(E,p.framebuffer),A.setRenderTarget(E));let gA=!1;MA.length!==_.cameras.length&&(_.cameras.length=0,gA=!0);for(let BA=0;BA<MA.length;BA++){let VA=MA[BA],ne=null;if(p!==null)ne=p.getViewport(VA);else{let le=u.getViewSubImage(d,VA);ne=le.viewport,BA===0&&(A.setRenderTargetTextures(E,le.colorTexture,d.ignoreDepthValues?void 0:le.depthStencilTexture),A.setRenderTarget(E))}let qA=w[BA];qA===void 0&&(qA=new Je,qA.layers.enable(BA),qA.viewport=new ye,w[BA]=qA),qA.matrix.fromArray(VA.transform.matrix),qA.matrix.decompose(qA.position,qA.quaternion,qA.scale),qA.projectionMatrix.fromArray(VA.projectionMatrix),qA.projectionMatrixInverse.copy(qA.projectionMatrix).invert(),qA.viewport.set(ne.x,ne.y,ne.width,ne.height),BA===0&&(_.matrix.copy(qA.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),gA===!0&&_.cameras.push(qA)}let EA=i.enabledFeatures;if(EA&&EA.includes("depth-sensing")){let BA=u.getDepthInformation(MA[0]);BA&&BA.isValid&&BA.texture&&x.init(A,BA,i.renderState)}}for(let MA=0;MA<b.length;MA++){let gA=M[MA],EA=b[MA];gA!==null&&EA!==void 0&&EA.update(gA,lA,c||r)}CA&&CA(AA,lA),lA.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lA}),g=null}let Ae=new Zh;Ae.setAnimationLoop(HA),this.setAnimationLoop=function(AA){CA=AA},this.dispose=function(){}}},Zn=new gn,Q0=new we;function K0(t,A){function e(f,h){f.matrixAutoUpdate===!0&&f.updateMatrix(),h.value.copy(f.matrix)}function n(f,h){h.color.getRGB(f.fogColor.value,$h(t)),h.isFog?(f.fogNear.value=h.near,f.fogFar.value=h.far):h.isFogExp2&&(f.fogDensity.value=h.density)}function i(f,h,E,b,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(f,h):h.isMeshToonMaterial?(s(f,h),u(f,h)):h.isMeshPhongMaterial?(s(f,h),l(f,h)):h.isMeshStandardMaterial?(s(f,h),d(f,h),h.isMeshPhysicalMaterial&&p(f,h,M)):h.isMeshMatcapMaterial?(s(f,h),g(f,h)):h.isMeshDepthMaterial?s(f,h):h.isMeshDistanceMaterial?(s(f,h),x(f,h)):h.isMeshNormalMaterial?s(f,h):h.isLineBasicMaterial?(r(f,h),h.isLineDashedMaterial&&a(f,h)):h.isPointsMaterial?o(f,h,E,b):h.isSpriteMaterial?c(f,h):h.isShadowMaterial?(f.color.value.copy(h.color),f.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(f,h){f.opacity.value=h.opacity,h.color&&f.diffuse.value.copy(h.color),h.emissive&&f.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.bumpMap&&(f.bumpMap.value=h.bumpMap,e(h.bumpMap,f.bumpMapTransform),f.bumpScale.value=h.bumpScale,h.side===st&&(f.bumpScale.value*=-1)),h.normalMap&&(f.normalMap.value=h.normalMap,e(h.normalMap,f.normalMapTransform),f.normalScale.value.copy(h.normalScale),h.side===st&&f.normalScale.value.negate()),h.displacementMap&&(f.displacementMap.value=h.displacementMap,e(h.displacementMap,f.displacementMapTransform),f.displacementScale.value=h.displacementScale,f.displacementBias.value=h.displacementBias),h.emissiveMap&&(f.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,f.emissiveMapTransform)),h.specularMap&&(f.specularMap.value=h.specularMap,e(h.specularMap,f.specularMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest);let E=A.get(h),b=E.envMap,M=E.envMapRotation;b&&(f.envMap.value=b,Zn.copy(M),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),f.envMapRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(Zn)),f.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=h.reflectivity,f.ior.value=h.ior,f.refractionRatio.value=h.refractionRatio),h.lightMap&&(f.lightMap.value=h.lightMap,f.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,f.lightMapTransform)),h.aoMap&&(f.aoMap.value=h.aoMap,f.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,f.aoMapTransform))}function r(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform))}function a(f,h){f.dashSize.value=h.dashSize,f.totalSize.value=h.dashSize+h.gapSize,f.scale.value=h.scale}function o(f,h,E,b){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.size.value=h.size*E,f.scale.value=b*.5,h.map&&(f.map.value=h.map,e(h.map,f.uvTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function c(f,h){f.diffuse.value.copy(h.color),f.opacity.value=h.opacity,f.rotation.value=h.rotation,h.map&&(f.map.value=h.map,e(h.map,f.mapTransform)),h.alphaMap&&(f.alphaMap.value=h.alphaMap,e(h.alphaMap,f.alphaMapTransform)),h.alphaTest>0&&(f.alphaTest.value=h.alphaTest)}function l(f,h){f.specular.value.copy(h.specular),f.shininess.value=Math.max(h.shininess,1e-4)}function u(f,h){h.gradientMap&&(f.gradientMap.value=h.gradientMap)}function d(f,h){f.metalness.value=h.metalness,h.metalnessMap&&(f.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,f.metalnessMapTransform)),f.roughness.value=h.roughness,h.roughnessMap&&(f.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,f.roughnessMapTransform)),h.envMap&&(f.envMapIntensity.value=h.envMapIntensity)}function p(f,h,E){f.ior.value=h.ior,h.sheen>0&&(f.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),f.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(f.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,f.sheenColorMapTransform)),h.sheenRoughnessMap&&(f.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,f.sheenRoughnessMapTransform))),h.clearcoat>0&&(f.clearcoat.value=h.clearcoat,f.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(f.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,f.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(f.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===st&&f.clearcoatNormalScale.value.negate())),h.dispersion>0&&(f.dispersion.value=h.dispersion),h.iridescence>0&&(f.iridescence.value=h.iridescence,f.iridescenceIOR.value=h.iridescenceIOR,f.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(f.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,f.iridescenceMapTransform)),h.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),h.transmission>0&&(f.transmission.value=h.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),h.transmissionMap&&(f.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,f.transmissionMapTransform)),f.thickness.value=h.thickness,h.thicknessMap&&(f.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=h.attenuationDistance,f.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(f.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(f.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=h.specularIntensity,f.specularColor.value.copy(h.specularColor),h.specularColorMap&&(f.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,f.specularColorMapTransform)),h.specularIntensityMap&&(f.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,h){h.matcap&&(f.matcap.value=h.matcap)}function x(f,h){let E=A.get(h).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Av(t,A,e,n){let i={},s={},r=[],a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function o(E,b){let M=b.program;n.uniformBlockBinding(E,M)}function c(E,b){let M=i[E.id];M===void 0&&(g(E),M=l(E),i[E.id]=M,E.addEventListener("dispose",f));let O=b.program;n.updateUBOMapping(E,O);let T=A.render.frame;s[E.id]!==T&&(d(E),s[E.id]=T)}function l(E){let b=u();E.__bindingPointIndex=b;let M=t.createBuffer(),O=E.__size,T=E.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,O,T),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,b,M),M}function u(){for(let E=0;E<a;E++)if(r.indexOf(E)===-1)return r.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let b=i[E.id],M=E.uniforms,O=E.__cache;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let T=0,C=M.length;T<C;T++){let B=Array.isArray(M[T])?M[T]:[M[T]];for(let w=0,_=B.length;w<_;w++){let D=B[w];if(p(D,T,w,O)===!0){let Q=D.__offset,X=Array.isArray(D.value)?D.value:[D.value],K=0;for(let nA=0;nA<X.length;nA++){let j=X[nA],rA=x(j);typeof j=="number"||typeof j=="boolean"?(D.__data[0]=j,t.bufferSubData(t.UNIFORM_BUFFER,Q+K,D.__data)):j.isMatrix3?(D.__data[0]=j.elements[0],D.__data[1]=j.elements[1],D.__data[2]=j.elements[2],D.__data[3]=0,D.__data[4]=j.elements[3],D.__data[5]=j.elements[4],D.__data[6]=j.elements[5],D.__data[7]=0,D.__data[8]=j.elements[6],D.__data[9]=j.elements[7],D.__data[10]=j.elements[8],D.__data[11]=0):(j.toArray(D.__data,K),K+=rA.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,Q,D.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(E,b,M,O){let T=E.value,C=b+"_"+M;if(O[C]===void 0)return typeof T=="number"||typeof T=="boolean"?O[C]=T:O[C]=T.clone(),!0;{let B=O[C];if(typeof T=="number"||typeof T=="boolean"){if(B!==T)return O[C]=T,!0}else if(B.equals(T)===!1)return B.copy(T),!0}return!1}function g(E){let b=E.uniforms,M=0,O=16;for(let C=0,B=b.length;C<B;C++){let w=Array.isArray(b[C])?b[C]:[b[C]];for(let _=0,D=w.length;_<D;_++){let Q=w[_],X=Array.isArray(Q.value)?Q.value:[Q.value];for(let K=0,nA=X.length;K<nA;K++){let j=X[K],rA=x(j),q=M%O,mA=q%rA.boundary,_A=q+mA;M+=mA,_A!==0&&O-_A<rA.storage&&(M+=O-_A),Q.__data=new Float32Array(rA.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=M,M+=rA.storage}}}let T=M%O;return T>0&&(M+=O-T),E.__size=M,E.__cache={},this}function x(E){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function f(E){let b=E.target;b.removeEventListener("dispose",f);let M=r.indexOf(b.__bindingPointIndex);r.splice(M,1),t.deleteBuffer(i[b.id]),delete i[b.id],delete s[b.id]}function h(){for(let E in i)t.deleteBuffer(i[E]);r=[],i={},s={}}return{bind:o,update:c,dispose:h}}var Ir=class{constructor(A={}){let{canvas:e=sf(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=A;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let g=new Uint32Array(4),x=new Int32Array(4),f=null,h=null,E=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=Rn,this.toneMappingExposure=1;let M=this,O=!1,T=0,C=0,B=null,w=-1,_=null,D=new ye,Q=new ye,X=null,K=new OA(0),nA=0,j=e.width,rA=e.height,q=1,mA=null,_A=null,CA=new ye(0,0,j,rA),HA=new ye(0,0,j,rA),Ae=!1,AA=new Cr,lA=!1,MA=!1,gA=new we,EA=new we,BA=new N,VA=new ye,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qA=!1;function le(){return B===null?q:1}let U=n;function ie(v,I){return e.getContext(v,I)}try{let v={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",eA,!1),e.addEventListener("webglcontextrestored",vA,!1),e.addEventListener("webglcontextcreationerror",hA,!1),U===null){let I="webgl2";if(U=ie(I,v),U===null)throw ie(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let YA,$A,UA,ce,Y,y,m,L,W,J,H,cA,sA,dA,$,z,Z,aA,yA,tA,SA,TA,FA,P;function oA(){YA=new mg(U),YA.init(),TA=new $0(U,YA),$A=new cg(U,YA,A,TA),UA=new X0(U,YA),$A.reverseDepthBuffer&&d&&UA.buffers.depth.setReversed(!0),ce=new xg(U),Y=new I0,y=new Y0(U,YA,UA,Y,$A,TA,ce),m=new ug(M),L=new pg(M),W=new Ef(U),FA=new og(U,W),J=new gg(U,W,ce,FA),H=new yg(U,J,W,ce),yA=new _g(U,$A,y),z=new hg(Y),cA=new R0(M,m,L,YA,$A,FA,z),sA=new K0(M,Y),dA=new U0,$=new k0(YA),aA=new ag(M,m,L,UA,H,p,o),Z=new G0(M,H,$A),P=new Av(U,ce,$A,UA),tA=new lg(U,YA,ce),SA=new vg(U,YA,ce),ce.programs=cA.programs,M.capabilities=$A,M.extensions=YA,M.properties=Y,M.renderLists=dA,M.shadowMap=Z,M.state=UA,M.info=ce}oA();let G=new hl(M,U);this.xr=G,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let v=YA.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=YA.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(v){v!==void 0&&(q=v,this.setSize(j,rA,!1))},this.getSize=function(v){return v.set(j,rA)},this.setSize=function(v,I,k=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=v,rA=I,e.width=Math.floor(v*q),e.height=Math.floor(I*q),k===!0&&(e.style.width=v+"px",e.style.height=I+"px"),this.setViewport(0,0,v,I)},this.getDrawingBufferSize=function(v){return v.set(j*q,rA*q).floor()},this.setDrawingBufferSize=function(v,I,k){j=v,rA=I,q=k,e.width=Math.floor(v*k),e.height=Math.floor(I*k),this.setViewport(0,0,v,I)},this.getCurrentViewport=function(v){return v.copy(D)},this.getViewport=function(v){return v.copy(CA)},this.setViewport=function(v,I,k,V){v.isVector4?CA.set(v.x,v.y,v.z,v.w):CA.set(v,I,k,V),UA.viewport(D.copy(CA).multiplyScalar(q).round())},this.getScissor=function(v){return v.copy(HA)},this.setScissor=function(v,I,k,V){v.isVector4?HA.set(v.x,v.y,v.z,v.w):HA.set(v,I,k,V),UA.scissor(Q.copy(HA).multiplyScalar(q).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(v){UA.setScissorTest(Ae=v)},this.setOpaqueSort=function(v){mA=v},this.setTransparentSort=function(v){_A=v},this.getClearColor=function(v){return v.copy(aA.getClearColor())},this.setClearColor=function(){aA.setClearColor.apply(aA,arguments)},this.getClearAlpha=function(){return aA.getClearAlpha()},this.setClearAlpha=function(){aA.setClearAlpha.apply(aA,arguments)},this.clear=function(v=!0,I=!0,k=!0){let V=0;if(v){let F=!1;if(B!==null){let uA=B.texture.format;F=uA===Ll||uA===Il||uA===Rl}if(F){let uA=B.texture.type,fA=uA===mn||uA===ei||uA===ys||uA===Oi||uA===Cl||uA===Dl,wA=aA.getClearColor(),PA=aA.getClearAlpha(),zA=wA.r,WA=wA.g,DA=wA.b;fA?(g[0]=zA,g[1]=WA,g[2]=DA,g[3]=PA,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=zA,x[1]=WA,x[2]=DA,x[3]=PA,U.clearBufferiv(U.COLOR,0,x))}else V|=U.COLOR_BUFFER_BIT}I&&(V|=U.DEPTH_BUFFER_BIT),k&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",eA,!1),e.removeEventListener("webglcontextrestored",vA,!1),e.removeEventListener("webglcontextcreationerror",hA,!1),dA.dispose(),$.dispose(),Y.dispose(),m.dispose(),L.dispose(),H.dispose(),FA.dispose(),P.dispose(),cA.dispose(),G.dispose(),G.removeEventListener("sessionstart",Wt),G.removeEventListener("sessionend",Et),Te.stop()};function eA(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function vA(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let v=ce.autoReset,I=Z.enabled,k=Z.autoUpdate,V=Z.needsUpdate,F=Z.type;oA(),ce.autoReset=v,Z.enabled=I,Z.autoUpdate=k,Z.needsUpdate=V,Z.type=F}function hA(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function RA(v){let I=v.target;I.removeEventListener("dispose",RA),jA(I)}function jA(v){he(v),Y.remove(v)}function he(v){let I=Y.get(v).programs;I!==void 0&&(I.forEach(function(k){cA.releaseProgram(k)}),v.isShaderMaterial&&cA.releaseShaderCache(v))}this.renderBufferDirect=function(v,I,k,V,F,uA){I===null&&(I=ne);let fA=F.isMesh&&F.matrixWorld.determinant()<0,wA=Ge(v,I,k,V,F);UA.setMaterial(V,fA);let PA=k.index,zA=1;if(V.wireframe===!0){if(PA=J.getWireframeAttribute(k),PA===void 0)return;zA=2}let WA=k.drawRange,DA=k.attributes.position,te=WA.start*zA,fe=(WA.start+WA.count)*zA;uA!==null&&(te=Math.max(te,uA.start*zA),fe=Math.min(fe,(uA.start+uA.count)*zA)),PA!==null?(te=Math.max(te,0),fe=Math.min(fe,PA.count)):DA!=null&&(te=Math.max(te,0),fe=Math.min(fe,DA.count));let pe=fe-te;if(pe<0||pe===1/0)return;FA.setup(F,V,wA,k,PA);let tt,re=tA;if(PA!==null&&(tt=W.get(PA),re=SA,re.setIndex(tt)),F.isMesh)V.wireframe===!0?(UA.setLineWidth(V.wireframeLinewidth*le()),re.setMode(U.LINES)):re.setMode(U.TRIANGLES);else if(F.isLine){let IA=V.linewidth;IA===void 0&&(IA=1),UA.setLineWidth(IA*le()),F.isLineSegments?re.setMode(U.LINES):F.isLineLoop?re.setMode(U.LINE_LOOP):re.setMode(U.LINE_STRIP)}else F.isPoints?re.setMode(U.POINTS):F.isSprite&&re.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)re.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(YA.get("WEBGL_multi_draw"))re.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let IA=F._multiDrawStarts,rn=F._multiDrawCounts,ae=F._multiDrawCount,Ct=PA?W.get(PA).bytesPerElement:1,fi=Y.get(V).currentProgram.getUniforms();for(let ht=0;ht<ae;ht++)fi.setValue(U,"_gl_DrawID",ht),re.render(IA[ht]/Ct,rn[ht])}else if(F.isInstancedMesh)re.renderInstances(te,pe,F.count);else if(k.isInstancedBufferGeometry){let IA=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,rn=Math.min(k.instanceCount,IA);re.renderInstances(te,pe,rn)}else re.render(te,pe)};function GA(v,I,k){v.transparent===!0&&v.side===Mt&&v.forceSinglePass===!1?(v.side=st,v.needsUpdate=!0,ct(v,I,k),v.side=In,v.needsUpdate=!0,ct(v,I,k),v.side=Mt):ct(v,I,k)}this.compile=function(v,I,k=null){k===null&&(k=v),h=$.get(k),h.init(I),b.push(h),k.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),v!==k&&v.traverseVisible(function(F){F.isLight&&F.layers.test(I.layers)&&(h.pushLight(F),F.castShadow&&h.pushShadow(F))}),h.setupLights();let V=new Set;return v.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let uA=F.material;if(uA)if(Array.isArray(uA))for(let fA=0;fA<uA.length;fA++){let wA=uA[fA];GA(wA,k,F),V.add(wA)}else GA(uA,k,F),V.add(uA)}),b.pop(),h=null,V},this.compileAsync=function(v,I,k=null){let V=this.compile(v,I,k);return new Promise(F=>{function uA(){if(V.forEach(function(fA){Y.get(fA).currentProgram.isReady()&&V.delete(fA)}),V.size===0){F(v);return}setTimeout(uA,10)}YA.get("KHR_parallel_shader_compile")!==null?uA():setTimeout(uA,10)})};let se=null;function de(v){se&&se(v)}function Wt(){Te.stop()}function Et(){Te.start()}let Te=new Zh;Te.setAnimationLoop(de),typeof self<"u"&&Te.setContext(self),this.setAnimationLoop=function(v){se=v,G.setAnimationLoop(v),v===null?Te.stop():Te.start()},G.addEventListener("sessionstart",Wt),G.addEventListener("sessionend",Et),this.render=function(v,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(I),I=G.getCamera()),v.isScene===!0&&v.onBeforeRender(M,v,I,B),h=$.get(v,b.length),h.init(I),b.push(h),EA.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),AA.setFromProjectionMatrix(EA),MA=this.localClippingEnabled,lA=z.init(this.clippingPlanes,MA),f=dA.get(v,E.length),f.init(),E.push(f),G.enabled===!0&&G.isPresenting===!0){let uA=M.xr.getDepthSensingMesh();uA!==null&&Ye(uA,I,-1/0,M.sortObjects)}Ye(v,I,0,M.sortObjects),f.finish(),M.sortObjects===!0&&f.sort(mA,_A),qA=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,qA&&aA.addToRenderList(f,v),this.info.render.frame++,lA===!0&&z.beginShadows();let k=h.state.shadowsArray;Z.render(k,v,I),lA===!0&&z.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=f.opaque,F=f.transmissive;if(h.setupLights(),I.isArrayCamera){let uA=I.cameras;if(F.length>0)for(let fA=0,wA=uA.length;fA<wA;fA++){let PA=uA[fA];lt(V,F,v,PA)}qA&&aA.render(v);for(let fA=0,wA=uA.length;fA<wA;fA++){let PA=uA[fA];Me(f,v,PA,PA.viewport)}}else F.length>0&&lt(V,F,v,I),qA&&aA.render(v),Me(f,v,I);B!==null&&(y.updateMultisampleRenderTarget(B),y.updateRenderTargetMipmap(B)),v.isScene===!0&&v.onAfterRender(M,v,I),FA.resetDefaultState(),w=-1,_=null,b.pop(),b.length>0?(h=b[b.length-1],lA===!0&&z.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,E.pop(),E.length>0?f=E[E.length-1]:f=null};function Ye(v,I,k,V){if(v.visible===!1)return;if(v.layers.test(I.layers)){if(v.isGroup)k=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(I);else if(v.isLight)h.pushLight(v),v.castShadow&&h.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||AA.intersectsSprite(v)){V&&VA.setFromMatrixPosition(v.matrixWorld).applyMatrix4(EA);let fA=H.update(v),wA=v.material;wA.visible&&f.push(v,fA,wA,k,VA.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||AA.intersectsObject(v))){let fA=H.update(v),wA=v.material;if(V&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),VA.copy(v.boundingSphere.center)):(fA.boundingSphere===null&&fA.computeBoundingSphere(),VA.copy(fA.boundingSphere.center)),VA.applyMatrix4(v.matrixWorld).applyMatrix4(EA)),Array.isArray(wA)){let PA=fA.groups;for(let zA=0,WA=PA.length;zA<WA;zA++){let DA=PA[zA],te=wA[DA.materialIndex];te&&te.visible&&f.push(v,fA,te,k,VA.z,DA)}}else wA.visible&&f.push(v,fA,wA,k,VA.z,null)}}let uA=v.children;for(let fA=0,wA=uA.length;fA<wA;fA++)Ye(uA[fA],I,k,V)}function Me(v,I,k,V){let F=v.opaque,uA=v.transmissive,fA=v.transparent;h.setupLightsView(k),lA===!0&&z.setGlobalState(M.clippingPlanes,k),V&&UA.viewport(D.copy(V)),F.length>0&&et(F,I,k),uA.length>0&&et(uA,I,k),fA.length>0&&et(fA,I,k),UA.buffers.depth.setTest(!0),UA.buffers.depth.setMask(!0),UA.buffers.color.setMask(!0),UA.setPolygonOffset(!1)}function lt(v,I,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[V.id]===void 0&&(h.state.transmissionRenderTarget[V.id]=new ke(1,1,{generateMipmaps:!0,type:YA.has("EXT_color_buffer_half_float")||YA.has("EXT_color_buffer_float")?pt:mn,minFilter:Zt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:KA.workingColorSpace}));let uA=h.state.transmissionRenderTarget[V.id],fA=V.viewport||D;uA.setSize(fA.z,fA.w);let wA=M.getRenderTarget();M.setRenderTarget(uA),M.getClearColor(K),nA=M.getClearAlpha(),nA<1&&M.setClearColor(16777215,.5),M.clear(),qA&&aA.render(k);let PA=M.toneMapping;M.toneMapping=Rn;let zA=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),h.setupLightsView(V),lA===!0&&z.setGlobalState(M.clippingPlanes,V),et(v,k,V),y.updateMultisampleRenderTarget(uA),y.updateRenderTargetMipmap(uA),YA.has("WEBGL_multisampled_render_to_texture")===!1){let WA=!1;for(let DA=0,te=I.length;DA<te;DA++){let fe=I[DA],pe=fe.object,tt=fe.geometry,re=fe.material,IA=fe.group;if(re.side===Mt&&pe.layers.test(V.layers)){let rn=re.side;re.side=st,re.needsUpdate=!0,Xt(pe,k,V,tt,re,IA),re.side=rn,re.needsUpdate=!0,WA=!0}}WA===!0&&(y.updateMultisampleRenderTarget(uA),y.updateRenderTargetMipmap(uA))}M.setRenderTarget(wA),M.setClearColor(K,nA),zA!==void 0&&(V.viewport=zA),M.toneMapping=PA}function et(v,I,k){let V=I.isScene===!0?I.overrideMaterial:null;for(let F=0,uA=v.length;F<uA;F++){let fA=v[F],wA=fA.object,PA=fA.geometry,zA=V===null?fA.material:V,WA=fA.group;wA.layers.test(k.layers)&&Xt(wA,I,k,PA,zA,WA)}}function Xt(v,I,k,V,F,uA){v.onBeforeRender(M,I,k,V,F,uA),v.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),F.onBeforeRender(M,I,k,V,v,uA),F.transparent===!0&&F.side===Mt&&F.forceSinglePass===!1?(F.side=st,F.needsUpdate=!0,M.renderBufferDirect(k,I,V,F,v,uA),F.side=In,F.needsUpdate=!0,M.renderBufferDirect(k,I,V,F,v,uA),F.side=Mt):M.renderBufferDirect(k,I,V,F,v,uA),v.onAfterRender(M,I,k,V,F,uA)}function ct(v,I,k){I.isScene!==!0&&(I=ne);let V=Y.get(v),F=h.state.lights,uA=h.state.shadowsArray,fA=F.state.version,wA=cA.getParameters(v,F.state,uA,I,k),PA=cA.getProgramCacheKey(wA),zA=V.programs;V.environment=v.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(v.isMeshStandardMaterial?L:m).get(v.envMap||V.environment),V.envMapRotation=V.environment!==null&&v.envMap===null?I.environmentRotation:v.envMapRotation,zA===void 0&&(v.addEventListener("dispose",RA),zA=new Map,V.programs=zA);let WA=zA.get(PA);if(WA!==void 0){if(V.currentProgram===WA&&V.lightsStateVersion===fA)return Tt(v,wA),WA}else wA.uniforms=cA.getUniforms(v),v.onBeforeCompile(wA,M),WA=cA.acquireProgram(wA,PA),zA.set(PA,WA),V.uniforms=wA.uniforms;let DA=V.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(DA.clippingPlanes=z.uniform),Tt(v,wA),V.needsLights=Pt(v),V.lightsStateVersion=fA,V.needsLights&&(DA.ambientLightColor.value=F.state.ambient,DA.lightProbe.value=F.state.probe,DA.directionalLights.value=F.state.directional,DA.directionalLightShadows.value=F.state.directionalShadow,DA.spotLights.value=F.state.spot,DA.spotLightShadows.value=F.state.spotShadow,DA.rectAreaLights.value=F.state.rectArea,DA.ltc_1.value=F.state.rectAreaLTC1,DA.ltc_2.value=F.state.rectAreaLTC2,DA.pointLights.value=F.state.point,DA.pointLightShadows.value=F.state.pointShadow,DA.hemisphereLights.value=F.state.hemi,DA.directionalShadowMap.value=F.state.directionalShadowMap,DA.directionalShadowMatrix.value=F.state.directionalShadowMatrix,DA.spotShadowMap.value=F.state.spotShadowMap,DA.spotLightMatrix.value=F.state.spotLightMatrix,DA.spotLightMap.value=F.state.spotLightMap,DA.pointShadowMap.value=F.state.pointShadowMap,DA.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=WA,V.uniformsList=null,WA}function $e(v){if(v.uniformsList===null){let I=v.currentProgram.getUniforms();v.uniformsList=Ui.seqWithValue(I.seq,v.uniforms)}return v.uniformsList}function Tt(v,I){let k=Y.get(v);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function Ge(v,I,k,V,F){I.isScene!==!0&&(I=ne),y.resetTextureUnits();let uA=I.fog,fA=V.isMeshStandardMaterial?I.environment:null,wA=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Wi,PA=(V.isMeshStandardMaterial?L:m).get(V.envMap||fA),zA=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,WA=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),DA=!!k.morphAttributes.position,te=!!k.morphAttributes.normal,fe=!!k.morphAttributes.color,pe=Rn;V.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(pe=M.toneMapping);let tt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,re=tt!==void 0?tt.length:0,IA=Y.get(V),rn=h.state.lights;if(lA===!0&&(MA===!0||v!==_)){let yt=v===_&&V.id===w;z.setState(V,v,yt)}let ae=!1;V.version===IA.__version?(IA.needsLights&&IA.lightsStateVersion!==rn.state.version||IA.outputColorSpace!==wA||F.isBatchedMesh&&IA.batching===!1||!F.isBatchedMesh&&IA.batching===!0||F.isBatchedMesh&&IA.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&IA.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&IA.instancing===!1||!F.isInstancedMesh&&IA.instancing===!0||F.isSkinnedMesh&&IA.skinning===!1||!F.isSkinnedMesh&&IA.skinning===!0||F.isInstancedMesh&&IA.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&IA.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&IA.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&IA.instancingMorph===!1&&F.morphTexture!==null||IA.envMap!==PA||V.fog===!0&&IA.fog!==uA||IA.numClippingPlanes!==void 0&&(IA.numClippingPlanes!==z.numPlanes||IA.numIntersection!==z.numIntersection)||IA.vertexAlphas!==zA||IA.vertexTangents!==WA||IA.morphTargets!==DA||IA.morphNormals!==te||IA.morphColors!==fe||IA.toneMapping!==pe||IA.morphTargetsCount!==re)&&(ae=!0):(ae=!0,IA.__version=V.version);let Ct=IA.currentProgram;ae===!0&&(Ct=ct(V,I,F));let fi=!1,ht=!1,hs=!1,me=Ct.getUniforms(),qt=IA.uniforms;if(UA.useProgram(Ct.program)&&(fi=!0,ht=!0,hs=!0),V.id!==w&&(w=V.id,ht=!0),fi||_!==v){UA.buffers.depth.getReversed()?(gA.copy(v.projectionMatrix),af(gA),of(gA),me.setValue(U,"projectionMatrix",gA)):me.setValue(U,"projectionMatrix",v.projectionMatrix),me.setValue(U,"viewMatrix",v.matrixWorldInverse);let wn=me.map.cameraPosition;wn!==void 0&&wn.setValue(U,BA.setFromMatrixPosition(v.matrixWorld)),$A.logarithmicDepthBuffer&&me.setValue(U,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&me.setValue(U,"isOrthographic",v.isOrthographicCamera===!0),_!==v&&(_=v,ht=!0,hs=!0)}if(F.isSkinnedMesh){me.setOptional(U,F,"bindMatrix"),me.setOptional(U,F,"bindMatrixInverse");let yt=F.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),me.setValue(U,"boneTexture",yt.boneTexture,y))}F.isBatchedMesh&&(me.setOptional(U,F,"batchingTexture"),me.setValue(U,"batchingTexture",F._matricesTexture,y),me.setOptional(U,F,"batchingIdTexture"),me.setValue(U,"batchingIdTexture",F._indirectTexture,y),me.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&me.setValue(U,"batchingColorTexture",F._colorsTexture,y));let us=k.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&yA.update(F,k,Ct),(ht||IA.receiveShadow!==F.receiveShadow)&&(IA.receiveShadow=F.receiveShadow,me.setValue(U,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(qt.envMap.value=PA,qt.flipEnvMap.value=PA.isCubeTexture&&PA.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&I.environment!==null&&(qt.envMapIntensity.value=I.environmentIntensity),ht&&(me.setValue(U,"toneMappingExposure",M.toneMappingExposure),IA.needsLights&&sn(qt,hs),uA&&V.fog===!0&&sA.refreshFogUniforms(qt,uA),sA.refreshMaterialUniforms(qt,V,q,rA,h.state.transmissionRenderTarget[v.id]),Ui.upload(U,$e(IA),qt,y)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ui.upload(U,$e(IA),qt,y),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&me.setValue(U,"center",F.center),me.setValue(U,"modelViewMatrix",F.modelViewMatrix),me.setValue(U,"normalMatrix",F.normalMatrix),me.setValue(U,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let yt=V.uniformsGroups;for(let wn=0,Mn=yt.length;wn<Mn;wn++){let Ic=yt[wn];P.update(Ic,Ct),P.bind(Ic,Ct)}}return Ct}function sn(v,I){v.ambientLightColor.needsUpdate=I,v.lightProbe.needsUpdate=I,v.directionalLights.needsUpdate=I,v.directionalLightShadows.needsUpdate=I,v.pointLights.needsUpdate=I,v.pointLightShadows.needsUpdate=I,v.spotLights.needsUpdate=I,v.spotLightShadows.needsUpdate=I,v.rectAreaLights.needsUpdate=I,v.hemisphereLights.needsUpdate=I}function Pt(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(v,I,k){Y.get(v.texture).__webglTexture=I,Y.get(v.depthTexture).__webglTexture=k;let V=Y.get(v);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=k===void 0,V.__autoAllocateDepthBuffer||YA.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,I){let k=Y.get(v);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(v,I=0,k=0){B=v,T=I,C=k;let V=!0,F=null,uA=!1,fA=!1;if(v){let PA=Y.get(v);if(PA.__useDefaultFramebuffer!==void 0)UA.bindFramebuffer(U.FRAMEBUFFER,null),V=!1;else if(PA.__webglFramebuffer===void 0)y.setupRenderTarget(v);else if(PA.__hasExternalTextures)y.rebindTextures(v,Y.get(v.texture).__webglTexture,Y.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let DA=v.depthTexture;if(PA.__boundDepthTexture!==DA){if(DA!==null&&Y.has(DA)&&(v.width!==DA.image.width||v.height!==DA.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(v)}}let zA=v.texture;(zA.isData3DTexture||zA.isDataArrayTexture||zA.isCompressedArrayTexture)&&(fA=!0);let WA=Y.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(WA[I])?F=WA[I][k]:F=WA[I],uA=!0):v.samples>0&&y.useMultisampledRTT(v)===!1?F=Y.get(v).__webglMultisampledFramebuffer:Array.isArray(WA)?F=WA[k]:F=WA,D.copy(v.viewport),Q.copy(v.scissor),X=v.scissorTest}else D.copy(CA).multiplyScalar(q).floor(),Q.copy(HA).multiplyScalar(q).floor(),X=Ae;if(UA.bindFramebuffer(U.FRAMEBUFFER,F)&&V&&UA.drawBuffers(v,F),UA.viewport(D),UA.scissor(Q),UA.setScissorTest(X),uA){let PA=Y.get(v.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,PA.__webglTexture,k)}else if(fA){let PA=Y.get(v.texture),zA=I||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,PA.__webglTexture,k||0,zA)}w=-1},this.readRenderTargetPixels=function(v,I,k,V,F,uA,fA){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wA=Y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&fA!==void 0&&(wA=wA[fA]),wA){UA.bindFramebuffer(U.FRAMEBUFFER,wA);try{let PA=v.texture,zA=PA.format,WA=PA.type;if(!$A.textureFormatReadable(zA)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$A.textureTypeReadable(WA)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=v.width-V&&k>=0&&k<=v.height-F&&U.readPixels(I,k,V,F,TA.convert(zA),TA.convert(WA),uA)}finally{let PA=B!==null?Y.get(B).__webglFramebuffer:null;UA.bindFramebuffer(U.FRAMEBUFFER,PA)}}},this.readRenderTargetPixelsAsync=async function(v,I,k,V,F,uA,fA){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wA=Y.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&fA!==void 0&&(wA=wA[fA]),wA){let PA=v.texture,zA=PA.format,WA=PA.type;if(!$A.textureFormatReadable(zA))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$A.textureTypeReadable(WA))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=v.width-V&&k>=0&&k<=v.height-F){UA.bindFramebuffer(U.FRAMEBUFFER,wA);let DA=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,DA),U.bufferData(U.PIXEL_PACK_BUFFER,uA.byteLength,U.STREAM_READ),U.readPixels(I,k,V,F,TA.convert(zA),TA.convert(WA),0);let te=B!==null?Y.get(B).__webglFramebuffer:null;UA.bindFramebuffer(U.FRAMEBUFFER,te);let fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rf(U,fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,DA),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,uA),U.deleteBuffer(DA),U.deleteSync(fe),uA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,I=null,k=0){v.isTexture!==!0&&(vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,v=arguments[1]);let V=Math.pow(2,-k),F=Math.floor(v.image.width*V),uA=Math.floor(v.image.height*V),fA=I!==null?I.x:0,wA=I!==null?I.y:0;y.setTexture2D(v,0),U.copyTexSubImage2D(U.TEXTURE_2D,k,0,0,fA,wA,F,uA),UA.unbindTexture()},this.copyTextureToTexture=function(v,I,k=null,V=null,F=0){v.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,v=arguments[1],I=arguments[2],F=arguments[3]||0,k=null);let uA,fA,wA,PA,zA,WA,DA,te,fe,pe=v.isCompressedTexture?v.mipmaps[F]:v.image;k!==null?(uA=k.max.x-k.min.x,fA=k.max.y-k.min.y,wA=k.isBox3?k.max.z-k.min.z:1,PA=k.min.x,zA=k.min.y,WA=k.isBox3?k.min.z:0):(uA=pe.width,fA=pe.height,wA=pe.depth||1,PA=0,zA=0,WA=0),V!==null?(DA=V.x,te=V.y,fe=V.z):(DA=0,te=0,fe=0);let tt=TA.convert(I.format),re=TA.convert(I.type),IA;I.isData3DTexture?(y.setTexture3D(I,0),IA=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(y.setTexture2DArray(I,0),IA=U.TEXTURE_2D_ARRAY):(y.setTexture2D(I,0),IA=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);let rn=U.getParameter(U.UNPACK_ROW_LENGTH),ae=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ct=U.getParameter(U.UNPACK_SKIP_PIXELS),fi=U.getParameter(U.UNPACK_SKIP_ROWS),ht=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,PA),U.pixelStorei(U.UNPACK_SKIP_ROWS,zA),U.pixelStorei(U.UNPACK_SKIP_IMAGES,WA);let hs=v.isDataArrayTexture||v.isData3DTexture,me=I.isDataArrayTexture||I.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let qt=Y.get(v),us=Y.get(I),yt=Y.get(qt.__renderTarget),wn=Y.get(us.__renderTarget);UA.bindFramebuffer(U.READ_FRAMEBUFFER,yt.__webglFramebuffer),UA.bindFramebuffer(U.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let Mn=0;Mn<wA;Mn++)hs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Y.get(v).__webglTexture,F,WA+Mn),v.isDepthTexture?(me&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Y.get(I).__webglTexture,F,fe+Mn),U.blitFramebuffer(PA,zA,uA,fA,DA,te,uA,fA,U.DEPTH_BUFFER_BIT,U.NEAREST)):me?U.copyTexSubImage3D(IA,F,DA,te,fe+Mn,PA,zA,uA,fA):U.copyTexSubImage2D(IA,F,DA,te,fe+Mn,PA,zA,uA,fA);UA.bindFramebuffer(U.READ_FRAMEBUFFER,null),UA.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else me?v.isDataTexture||v.isData3DTexture?U.texSubImage3D(IA,F,DA,te,fe,uA,fA,wA,tt,re,pe.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(IA,F,DA,te,fe,uA,fA,wA,tt,pe.data):U.texSubImage3D(IA,F,DA,te,fe,uA,fA,wA,tt,re,pe):v.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,DA,te,uA,fA,tt,re,pe.data):v.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,DA,te,pe.width,pe.height,tt,pe.data):U.texSubImage2D(U.TEXTURE_2D,F,DA,te,uA,fA,tt,re,pe);U.pixelStorei(U.UNPACK_ROW_LENGTH,rn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ct),U.pixelStorei(U.UNPACK_SKIP_ROWS,fi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,ht),F===0&&I.generateMipmaps&&U.generateMipmap(IA),UA.unbindTexture()},this.copyTextureToTexture3D=function(v,I,k=null,V=null,F=0){return v.isTexture!==!0&&(vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,V=arguments[1]||null,v=arguments[2],I=arguments[3],F=arguments[4]||0),vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,I,k,V,F)},this.initRenderTarget=function(v){Y.get(v).__webglFramebuffer===void 0&&y.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?y.setTextureCube(v,0):v.isData3DTexture?y.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?y.setTexture2DArray(v,0):y.setTexture2D(v,0),UA.unbindTexture()},this.resetState=function(){T=0,C=0,B=null,UA.reset(),FA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let e=this.getContext();e.drawingBufferColorspace=KA._getDrawingBufferColorSpace(A),e.unpackColorSpace=KA._getUnpackColorSpace()}};var Lr=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,e){return super.copy(A,e),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let e=super.toJSON(A);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ur=class extends rt{constructor(A=null,e=1,n=1,i,s,r,a,o,c=je,l=je,u,d){super(null,r,a,o,c,l,i,s,u,d),this.isDataTexture=!0,this.image={data:A,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class extends ft{constructor(A,e,n,i=1){super(A,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(A){return super.copy(A),this.meshPerAttribute=A.meshPerAttribute,this}toJSON(){let A=super.toJSON();return A.meshPerAttribute=this.meshPerAttribute,A.isInstancedBufferAttribute=!0,A}};var Fr=class extends rt{constructor(A,e,n,i,s,r,a,o,c){super(A,e,n,i,s,r,a,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Nr=class t extends Nt{constructor(A=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:A,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),c=0,l=[],u=new N,d=new N,p=[],g=[],x=[],f=[];for(let h=0;h<=n;h++){let E=[],b=h/n,M=0;h===0&&r===0?M=.5/e:h===n&&o===Math.PI&&(M=-.5/e);for(let O=0;O<=e;O++){let T=O/e;u.x=-A*Math.cos(i+T*s)*Math.sin(r+b*a),u.y=A*Math.cos(r+b*a),u.z=A*Math.sin(i+T*s)*Math.sin(r+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(T+M,1-b),E.push(c++)}l.push(E)}for(let h=0;h<n;h++)for(let E=0;E<e;E++){let b=l[h][E+1],M=l[h][E],O=l[h+1][E],T=l[h+1][E+1];(h!==0||r>0)&&p.push(b,M,T),(h!==n-1||o<Math.PI)&&p.push(M,O,T)}this.setIndex(p),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(x,3)),this.setAttribute("uv",new Qe(f,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new t(A.radius,A.widthSegments,A.heightSegments,A.phiStart,A.phiLength,A.thetaStart,A.thetaLength)}};var Br=class extends _e{static get type(){return"RawShaderMaterial"}constructor(A){super(A),this.isRawShaderMaterial=!0}};function ur(t,A,e){return!t||!e&&t.constructor===A?t:typeof A.BYTES_PER_ELEMENT=="number"?new A(t):Array.prototype.slice.call(t)}function ev(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Gi=class{constructor(A,e,n,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(A){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{A:{let r;e:{n:if(!(A<i)){for(let a=n+2;;){if(i===void 0){if(A<s)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],A<i)break A}r=e.length;break e}if(!(A>=s)){let a=e[1];A<a&&(n=2,s=a);for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],A>=s)break A}r=n,n=0;break e}break t}for(;n<r;){let a=n+r>>>1;A<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=A*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ul=class extends Gi{constructor(A,e,n,i){super(A,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(A,e,n){let i=this.parameterPositions,s=A-2,r=A+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:s=A,a=2*e-n;break;case Oc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=A,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Bc:r=A,o=2*n-e;break;case Oc:r=1,o=n+i[1]-i[0];break;default:r=A-1,o=e}let c=(n-e)*.5,l=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(o-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(A,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=A*a,c=o-a,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),x=g*g,f=x*g,h=-d*f+2*d*x-d*g,E=(1+d)*f+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-p)*f+(1.5+p)*x+.5*g,M=p*f-p*x;for(let O=0;O!==a;++O)s[O]=h*r[l+O]+E*r[c+O]+b*r[o+O]+M*r[u+O];return s}},dl=class extends Gi{constructor(A,e,n,i){super(A,e,n,i)}interpolate_(A,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=A*a,c=o-a,l=(n-e)/(i-e),u=1-l;for(let d=0;d!==a;++d)s[d]=r[c+d]*u+r[o+d]*l;return s}},fl=class extends Gi{constructor(A,e,n,i){super(A,e,n,i)}interpolate_(A){return this.copySampleValue_(A-1)}},Bt=class{constructor(A,e,n,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=ur(e,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let e=A.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(A);else{n={name:A.name,times:ur(A.times,Array),values:ur(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(n.interpolation=i)}return n.type=A.ValueTypeName,n}InterpolantFactoryMethodDiscrete(A){return new fl(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new dl(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new ul(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let e;switch(A){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case Yo:e=this.InterpolantFactoryMethodLinear;break;case Ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Yo;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=A}return this}scale(A){if(A!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=A}return this}trim(A,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<A;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let A=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),A=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),A=!1;break}r=o}if(i!==void 0&&ev(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),A=!1;break}}return A}optimize(){let A=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ia,s=A.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=A[a],l=A[a+1];if(c!==l&&(a!==1||c!==A[0]))if(i)o=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[p+g]){o=!0;break}}}if(o){if(a!==r){A[r]=A[a];let u=a*n,d=r*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++r}}if(s>0){A[r]=A[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)e[o+c]=e[a+c];++r}return r!==A.length?(this.times=A.slice(0,r),this.values=e.slice(0,r*n)):(this.times=A,this.values=e),this}clone(){let A=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,A,e);return i.createInterpolant=this.createInterpolant,i}};Bt.prototype.TimeBufferType=Float32Array;Bt.prototype.ValueBufferType=Float32Array;Bt.prototype.DefaultInterpolation=Yo;var ni=class extends Bt{constructor(A,e,n){super(A,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=xr;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Bt{};pl.prototype.ValueTypeName="color";var ml=class extends Bt{};ml.prototype.ValueTypeName="number";var gl=class extends Gi{constructor(A,e,n,i){super(A,e,n,i)}interpolate_(A,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),c=A*a;for(let l=c+a;c!==l;c+=4)Un.slerpFlat(s,0,r,c-a,r,c,o);return s}},Or=class extends Bt{InterpolantFactoryMethodLinear(A){return new gl(this.times,this.values,this.getValueSize(),A)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Bt{constructor(A,e,n){super(A,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=xr;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Bt{};vl.prototype.ValueTypeName="vector";var xl=class{constructor(A,e,n){let i=this,s=!1,r=0,a=0,o,c=[];this.onStart=void 0,this.onLoad=A,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,a),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return o?o(l):l},this.setURLModifier=function(l){return o=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(l))return g}return null}}},tv=new xl,_l=class{constructor(A){this.manager=A!==void 0?A:tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,e){let n=this;return new Promise(function(i,s){n.load(A,i,e,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs=class extends Nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(A){return super.copy(A),this.instanceCount=A.instanceCount,this}toJSON(){let A=super.toJSON();return A.instanceCount=this.instanceCount,A.isInstancedBufferGeometry=!0,A}};var zr=class{constructor(A=!0){this.autoStart=A,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ih(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let A=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Ih();A=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=A}return A}};function Ih(){return performance.now()}var Fl="\\[\\]\\.:\\/",nv=new RegExp("["+Fl+"]","g"),Nl="[^"+Fl+"]",iv="[^"+Fl.replace("\\.","")+"]",sv=/((?:WC+[\/:])*)/.source.replace("WC",Nl),rv=/(WCOD+)?/.source.replace("WCOD",iv),av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),lv=new RegExp("^"+sv+rv+av+ov+"$"),cv=["material","materials","bones","map"],yl=class{constructor(A,e,n){let i=n||xe.parseTrackName(e);this._targetGroup=A,this._bindings=A.subscribe_(e,i)}getValue(A,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(A,e)}setValue(A,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(A,e)}bind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=A.length;e!==n;++e)A[e].bind()}unbind(){let A=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=A.length;e!==n;++e)A[e].unbind()}},xe=class t{constructor(A,e,n){this.path=e,this.parsedPath=n||t.parseTrackName(e),this.node=t.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,e,n){return A&&A.isAnimationObjectGroup?new t.Composite(A,e,n):new t(A,e,n)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(nv,"")}static parseTrackName(A){let e=lv.exec(A);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);cv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return n}static findNode(A,e){if(e===void 0||e===""||e==="."||e===-1||e===A.name||e===A.uuid)return A;if(A.skeleton){let n=A.skeleton.getBoneByName(e);if(n!==void 0)return n}if(A.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,e){A[e]=this.targetObject[this.propertyName]}_getValue_array(A,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)A[e++]=n[i]}_getValue_arrayElement(A,e){A[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,e){this.resolvedProperty.toArray(A,e)}_setValue_direct(A,e){this.targetObject[this.propertyName]=A[e]}_setValue_direct_setNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,e){this.targetObject[this.propertyName]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=A[e++]}_setValue_array_setNeedsUpdate(A,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=A[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=A[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,e){this.resolvedProperty[this.propertyIndex]=A[e]}_setValue_arrayElement_setNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty[this.propertyIndex]=A[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,e){this.resolvedProperty.fromArray(A,e)}_setValue_fromArray_setNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,e){this.resolvedProperty.fromArray(A,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,e){this.bind(),this.getValue(A,e)}_setValue_unbound(A,e){this.bind(),this.setValue(A,e)}bind(){let A=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(A||(A=t.findNode(this.rootNode,e.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let l=0;l<A.length;l++)if(A[l].name===c){c=l;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[n]}if(c!==void 0){if(A[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[c]}}let r=A[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",A);return}let a=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=yl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Wr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var mt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},hv=new Ss(-1,1,1,-1,0,1),Bl=class extends Nt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},uv=new Bl,On=class{constructor(A){this._mesh=new Ue(uv,A)}dispose(){this._mesh.geometry.dispose()}render(A){A.render(this._mesh,hv)}get material(){return this._mesh.material}set material(A){this._mesh.material=A}};var qi=class extends mt{constructor(A,e){super(),this.textureID=e!==void 0?e:"tDiffuse",A instanceof _e?(this.uniforms=A.uniforms,this.material=A):A&&(this.uniforms=Bn.clone(A.uniforms),this.material=new _e({name:A.name!==void 0?A.name:"unspecified",defines:Object.assign({},A.defines),uniforms:this.uniforms,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader})),this.fsQuad=new On(this.material)}render(A,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(A.setRenderTarget(null),this.fsQuad.render(A)):(A.setRenderTarget(e),this.clear&&A.clear(A.autoClearColor,A.autoClearDepth,A.autoClearStencil),this.fsQuad.render(A))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ts=class extends mt{constructor(A,e){super(),this.scene=A,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(A,e,n){let i=A.getContext(),s=A.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),A.setRenderTarget(n),this.clear&&A.clear(),A.render(this.scene,this.camera),A.setRenderTarget(e),this.clear&&A.clear(),A.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Xr=class extends mt{constructor(){super(),this.needsSwap=!1}render(A){A.state.buffers.stencil.setLocked(!1),A.state.buffers.stencil.setTest(!1)}};var qr=class{constructor(A,e){if(this.renderer=A,this._pixelRatio=A.getPixelRatio(),e===void 0){let n=A.getSize(new kA);this._width=n.width,this._height=n.height,e=new ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:pt}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qi(Wr),this.copyPass.material.blending=Jt,this.clock=new zr}swapBuffers(){let A=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=A}addPass(A){this.passes.push(A),A.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(A,e){this.passes.splice(e,0,A),A.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(A){let e=this.passes.indexOf(A);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(A){for(let e=A+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(A){A===void 0&&(A=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,A,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,A),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ts!==void 0&&(r instanceof Ts?n=!0:r instanceof Xr&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(A){if(A===void 0){let e=this.renderer.getSize(new kA);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,A=this.renderTarget1.clone(),A.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=A,this.renderTarget2=A.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(A,e){this._width=A,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(A){this._pixelRatio=A,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yr=class extends mt{constructor(A,e,n=null,i=null,s=null){super(),this.scene=A,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new OA}render(A,e,n){let i=A.autoClear;A.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(A.getClearColor(this._oldClearColor),A.setClearColor(this.clearColor,A.getClearAlpha())),this.clearAlpha!==null&&(s=A.getClearAlpha(),A.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&A.clearDepth(),A.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&A.clear(A.autoClearColor,A.autoClearDepth,A.autoClearStencil),A.render(this.scene,this.camera),this.clearColor!==null&&A.setClearColor(this._oldClearColor),this.clearAlpha!==null&&A.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),A.autoClear=i}};var eu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new OA(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Yi=class t extends mt{constructor(A,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=A!==void 0?new kA(A.x,A.y):new kA(256,256),this.clearColor=new OA(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new ke(s,r,{type:pt}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new ke(s,r,{type:pt});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new ke(s,r,{type:pt});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),r=Math.round(r/2)}let a=eu;this.highPassUniforms=Bn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(o[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new kA(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let l=Wr;this.copyUniforms=Bn.clone(l.uniforms),this.blendMaterial=new _e({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,blending:vr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new OA,this.oldClearAlpha=1,this.basic=new Hi,this.fsQuad=new On(null)}dispose(){for(let A=0;A<this.renderTargetsHorizontal.length;A++)this.renderTargetsHorizontal[A].dispose();for(let A=0;A<this.renderTargetsVertical.length;A++)this.renderTargetsVertical[A].dispose();this.renderTargetBright.dispose();for(let A=0;A<this.separableBlurMaterials.length;A++)this.separableBlurMaterials[A].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(A,e){let n=Math.round(A/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new kA(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(A,e,n,i,s){A.getClearColor(this._oldClearColor),this.oldClearAlpha=A.getClearAlpha();let r=A.autoClear;A.autoClear=!1,A.setClearColor(this.clearColor,0),s&&A.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,A.setRenderTarget(null),A.clear(),this.fsQuad.render(A)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,A.setRenderTarget(this.renderTargetBright),A.clear(),this.fsQuad.render(A);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this.fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=t.BlurDirectionX,A.setRenderTarget(this.renderTargetsHorizontal[o]),A.clear(),this.fsQuad.render(A),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=t.BlurDirectionY,A.setRenderTarget(this.renderTargetsVertical[o]),A.clear(),this.fsQuad.render(A),a=this.renderTargetsVertical[o];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,A.setRenderTarget(this.renderTargetsHorizontal[0]),A.clear(),this.fsQuad.render(A),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&A.state.buffers.stencil.setTest(!0),this.renderToScreen?(A.setRenderTarget(null),this.fsQuad.render(A)):(A.setRenderTarget(n),this.fsQuad.render(A)),A.setClearColor(this._oldClearColor,this.oldClearAlpha),A.autoClear=r}getSeperableBlurMaterial(A){let e=[];for(let n=0;n<A;n++)e.push(.39894*Math.exp(-.5*n*n/(A*A))/A);return new _e({defines:{KERNEL_RADIUS:A},uniforms:{colorTexture:{value:null},invSize:{value:new kA(.5,.5)},direction:{value:new kA(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(A){return new _e({defines:{NUM_MIPS:A},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Yi.BlurDirectionX=new kA(1,0);Yi.BlurDirectionY=new kA(0,1);var tu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var $r=class extends mt{constructor(){super();let A=tu;this.uniforms=Bn.clone(A.uniforms),this.material=new Br({name:A.name,uniforms:this.uniforms,vertexShader:A.vertexShader,fragmentShader:A.fragmentShader}),this.fsQuad=new On(this.material),this._outputColorSpace=null,this._toneMapping=null}render(A,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=A.toneMappingExposure,(this._outputColorSpace!==A.outputColorSpace||this._toneMapping!==A.toneMapping)&&(this._outputColorSpace=A.outputColorSpace,this._toneMapping=A.toneMapping,this.material.defines={},KA.getTransfer(this._outputColorSpace)===oe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===wl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ml?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Sl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===El?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Tl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(A.setRenderTarget(null),this.fsQuad.render(A)):(A.setRenderTarget(e),this.clear&&A.clear(A.autoClearColor,A.autoClearDepth,A.autoClearStencil),this.fsQuad.render(A))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var $l=(t,A,e)=>{if(!A.has(t))throw TypeError("Cannot "+e)},R=(t,A,e)=>($l(t,A,"read from private field"),e?e.call(t):A.get(t)),JA=(t,A,e)=>{if(A.has(t))throw TypeError("Cannot add the same private member more than once");A instanceof WeakSet?A.add(t):A.set(t,e)},Be=(t,A,e,n)=>($l(t,A,"write to private field"),n?n.call(t,e):A.set(t,e),e),dv=(t,A,e,n)=>({set _(i){Be(t,A,i,e)},get _(){return R(t,A,n)}}),QA=(t,A,e)=>($l(t,A,"access private method"),e),ee=new Uint8Array(8),An=new DataView(ee.buffer),Ne=t=>[(t%256+256)%256],ue=t=>(An.setUint16(0,t,!1),[ee[0],ee[1]]),fv=t=>(An.setInt16(0,t,!1),[ee[0],ee[1]]),iu=t=>(An.setUint32(0,t,!1),[ee[1],ee[2],ee[3]]),bA=t=>(An.setUint32(0,t,!1),[ee[0],ee[1],ee[2],ee[3]]),pv=t=>(An.setInt32(0,t,!1),[ee[0],ee[1],ee[2],ee[3]]),ci=t=>(An.setUint32(0,Math.floor(t/2**32),!1),An.setUint32(4,t,!1),[ee[0],ee[1],ee[2],ee[3],ee[4],ee[5],ee[6],ee[7]]),Zl=t=>(An.setInt16(0,2**8*t,!1),[ee[0],ee[1]]),Qt=t=>(An.setInt32(0,2**16*t,!1),[ee[0],ee[1],ee[2],ee[3]]),Ol=t=>(An.setInt32(0,2**30*t,!1),[ee[0],ee[1],ee[2],ee[3]]),Ot=(t,A=!1)=>{let e=Array(t.length).fill(null).map((n,i)=>t.charCodeAt(i));return A&&e.push(0),e},ea=t=>t&&t[t.length-1],Jl=t=>{let A;for(let e of t)(!A||e.presentationTimestamp>A.presentationTimestamp)&&(A=e);return A},Kt=(t,A,e=!0)=>{let n=t*A;return e?Math.round(n):n},su=t=>{let A=t*(Math.PI/180),e=Math.cos(A),n=Math.sin(A);return[e,n,0,-n,e,0,0,0,1]},ru=su(0),au=t=>[Qt(t[0]),Qt(t[1]),Ol(t[2]),Qt(t[3]),Qt(t[4]),Ol(t[5]),Qt(t[6]),Qt(t[7]),Ol(t[8])],Cs=t=>!t||typeof t!="object"?t:Array.isArray(t)?t.map(Cs):Object.fromEntries(Object.entries(t).map(([A,e])=>[A,Cs(e)])),ji=t=>t>=0&&t<2**32,De=(t,A,e)=>({type:t,contents:A&&new Uint8Array(A.flat(10)),children:e}),ge=(t,A,e,n,i)=>De(t,[Ne(A),iu(e),n??[]],i),mv=t=>{let A=512;return t.fragmented?De("ftyp",[Ot("iso5"),bA(A),Ot("iso5"),Ot("iso6"),Ot("mp41")]):De("ftyp",[Ot("isom"),bA(A),Ot("isom"),t.holdsAvc?Ot("avc1"):[],Ot("mp41")])},zl=t=>({type:"mdat",largeSize:t}),gv=t=>({type:"free",size:t}),Zr=(t,A,e=!1)=>De("moov",null,[vv(A,t),...t.map(n=>xv(n,A)),e?qv(t):null]),vv=(t,A)=>{let e=Kt(Math.max(0,...A.filter(r=>r.samples.length>0).map(r=>{let a=Jl(r.samples);return a.presentationTimestamp+a.duration})),Vl),n=Math.max(...A.map(r=>r.id))+1,i=!ji(t)||!ji(e),s=i?ci:bA;return ge("mvhd",+i,0,[s(t),s(t),bA(Vl),s(e),Qt(1),Zl(1),Array(10).fill(0),au(ru),Array(24).fill(0),bA(n)])},xv=(t,A)=>De("trak",null,[_v(t,A),yv(t,A)]),_v=(t,A)=>{let e=Jl(t.samples),n=Kt(e?e.presentationTimestamp+e.duration:0,Vl),i=!ji(A)||!ji(n),s=i?ci:bA,r;return t.info.type==="video"?r=typeof t.info.rotation=="number"?su(t.info.rotation):t.info.rotation:r=ru,ge("tkhd",+i,3,[s(A),s(A),bA(t.id),bA(0),s(n),Array(8).fill(0),ue(0),ue(0),Zl(t.info.type==="audio"?1:0),ue(0),au(r),Qt(t.info.type==="video"?t.info.width:0),Qt(t.info.type==="video"?t.info.height:0)])},yv=(t,A)=>De("mdia",null,[wv(t,A),Mv(t.info.type==="video"?"vide":"soun"),Sv(t)]),wv=(t,A)=>{let e=Jl(t.samples),n=Kt(e?e.presentationTimestamp+e.duration:0,t.timescale),i=!ji(A)||!ji(n),s=i?ci:bA;return ge("mdhd",+i,0,[s(A),s(A),bA(t.timescale),s(n),ue(21956),ue(0)])},Mv=t=>ge("hdlr",0,0,[Ot("mhlr"),Ot(t),bA(0),bA(0),bA(0),Ot("mp4-muxer-hdlr",!0)]),Sv=t=>De("minf",null,[t.info.type==="video"?bv():Ev(),Tv(),Dv(t)]),bv=()=>ge("vmhd",0,1,[ue(0),ue(0),ue(0),ue(0)]),Ev=()=>ge("smhd",0,0,[ue(0),ue(0)]),Tv=()=>De("dinf",null,[Pv()]),Pv=()=>ge("dref",0,0,[bA(1)],[Cv()]),Cv=()=>ge("url ",0,1),Dv=t=>{let A=t.compositionTimeOffsetTable.length>1||t.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return De("stbl",null,[Rv(t),kv(t),Hv(t),Vv(t),Gv(t),Wv(t),A?Xv(t):null])},Rv=t=>ge("stsd",0,0,[bA(1)],[t.info.type==="video"?Iv(tx[t.info.codec],t):Bv(ix[t.info.codec],t)]),Iv=(t,A)=>De(t,[Array(6).fill(0),ue(1),ue(0),ue(0),Array(12).fill(0),ue(A.info.width),ue(A.info.height),bA(4718592),bA(4718592),bA(0),ue(1),Array(32).fill(0),ue(24),fv(65535)],[nx[A.info.codec](A)]),Lv=t=>t.info.decoderConfig&&De("avcC",[...new Uint8Array(t.info.decoderConfig.description)]),Uv=t=>t.info.decoderConfig&&De("hvcC",[...new Uint8Array(t.info.decoderConfig.description)]),Fv=t=>{if(!t.info.decoderConfig)return null;let A=t.info.decoderConfig;if(!A.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=A.codec.split("."),n=Number(e[1]),i=Number(e[2]),a=(Number(e[3])<<4)+(0<<1)+Number(A.colorSpace.fullRange);return ge("vpcC",1,0,[Ne(n),Ne(i),Ne(a),Ne(2),Ne(2),Ne(2),ue(0)])},Nv=()=>{let e=(1<<7)+1;return De("av1C",[e,0,0,0])},Bv=(t,A)=>De(t,[Array(6).fill(0),ue(1),ue(0),ue(0),bA(0),ue(A.info.numberOfChannels),ue(16),ue(0),ue(0),Qt(A.info.sampleRate)],[sx[A.info.codec](A)]),Ov=t=>{let A=new Uint8Array(t.info.decoderConfig.description);return ge("esds",0,0,[bA(58753152),Ne(32+A.byteLength),ue(1),Ne(0),bA(75530368),Ne(18+A.byteLength),Ne(64),Ne(21),iu(0),bA(130071),bA(130071),bA(92307584),Ne(A.byteLength),...A,bA(109084800),Ne(1),Ne(2)])},zv=t=>{let A=3840,e=0,n=t.info.decoderConfig?.description;if(n){if(n.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let i=ArrayBuffer.isView(n)?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(n);A=i.getUint16(10,!0),e=i.getInt16(14,!0)}return De("dOps",[Ne(0),Ne(t.info.numberOfChannels),ue(A),bA(t.info.sampleRate),Zl(e),Ne(0)])},kv=t=>ge("stts",0,0,[bA(t.timeToSampleTable.length),t.timeToSampleTable.map(A=>[bA(A.sampleCount),bA(A.sampleDelta)])]),Hv=t=>{if(t.samples.every(e=>e.type==="key"))return null;let A=[...t.samples.entries()].filter(([,e])=>e.type==="key");return ge("stss",0,0,[bA(A.length),A.map(([e])=>bA(e+1))])},Vv=t=>ge("stsc",0,0,[bA(t.compactlyCodedChunkTable.length),t.compactlyCodedChunkTable.map(A=>[bA(A.firstChunk),bA(A.samplesPerChunk),bA(1)])]),Gv=t=>ge("stsz",0,0,[bA(0),bA(t.samples.length),t.samples.map(A=>bA(A.size))]),Wv=t=>t.finalizedChunks.length>0&&ea(t.finalizedChunks).offset>=2**32?ge("co64",0,0,[bA(t.finalizedChunks.length),t.finalizedChunks.map(A=>ci(A.offset))]):ge("stco",0,0,[bA(t.finalizedChunks.length),t.finalizedChunks.map(A=>bA(A.offset))]),Xv=t=>ge("ctts",0,0,[bA(t.compositionTimeOffsetTable.length),t.compositionTimeOffsetTable.map(A=>[bA(A.sampleCount),bA(A.sampleCompositionTimeOffset)])]),qv=t=>De("mvex",null,t.map(Yv)),Yv=t=>ge("trex",0,0,[bA(t.id),bA(1),bA(0),bA(0),bA(0)]),nu=(t,A)=>De("moof",null,[$v(t),...A.map(Zv)]),$v=t=>ge("mfhd",0,0,[bA(t)]),ou=t=>{let A=0,e=0,n=0,i=0,s=t.type==="delta";return e|=+s,s?A|=1:A|=2,A<<24|e<<16|n<<8|i},Zv=t=>De("traf",null,[Jv(t),jv(t),Qv(t)]),Jv=t=>{let A=0;A|=8,A|=16,A|=32,A|=131072;let e=t.currentChunk.samples[1]??t.currentChunk.samples[0],n={duration:e.timescaleUnitsToNextSample,size:e.size,flags:ou(e)};return ge("tfhd",0,A,[bA(t.id),bA(n.duration),bA(n.size),bA(n.flags)])},jv=t=>ge("tfdt",1,0,[ci(Kt(t.currentChunk.startTimestamp,t.timescale))]),Qv=t=>{let A=t.currentChunk.samples.map(x=>x.timescaleUnitsToNextSample),e=t.currentChunk.samples.map(x=>x.size),n=t.currentChunk.samples.map(ou),i=t.currentChunk.samples.map(x=>Kt(x.presentationTimestamp-x.decodeTimestamp,t.timescale)),s=new Set(A),r=new Set(e),a=new Set(n),o=new Set(i),c=a.size===2&&n[0]!==n[1],l=s.size>1,u=r.size>1,d=!c&&a.size>1,p=o.size>1||[...o].some(x=>x!==0),g=0;return g|=1,g|=4*+c,g|=256*+l,g|=512*+u,g|=1024*+d,g|=2048*+p,ge("trun",1,g,[bA(t.currentChunk.samples.length),bA(t.currentChunk.offset-t.currentChunk.moofOffset||0),c?bA(n[0]):[],t.currentChunk.samples.map((x,f)=>[l?bA(A[f]):[],u?bA(e[f]):[],d?bA(n[f]):[],p?pv(i[f]):[]])])},Kv=t=>De("mfra",null,[...t.map(Ax),ex()]),Ax=(t,A)=>ge("tfra",1,0,[bA(t.id),bA(63),bA(t.finalizedChunks.length),t.finalizedChunks.map(n=>[ci(Kt(n.startTimestamp,t.timescale)),ci(n.moofOffset),bA(A+1),bA(1),bA(1)])]),ex=()=>ge("mfro",0,0,[bA(0)]),tx={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},nx={avc:Lv,hevc:Uv,vp9:Fv,av1:Nv},ix={aac:"mp4a",opus:"Opus"},sx={aac:Ov,opus:zv};var oa=class{},jl=class extends oa{constructor(){super(...arguments),this.buffer=null}},lu=class extends oa{constructor(t){if(super(),this.options=t,typeof t!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(t.onData){if(typeof t.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(t.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(t.chunked!==void 0&&typeof t.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer.")}},rx=class extends oa{constructor(t,A){if(super(),this.stream=t,this.options=A,!(t instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(A!==void 0&&typeof A!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(A&&A.chunkSize!==void 0&&(!Number.isInteger(A.chunkSize)||A.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},si,$i,Ql=class{constructor(){this.pos=0,JA(this,si,new Uint8Array(8)),JA(this,$i,new DataView(R(this,si).buffer)),this.offsets=new WeakMap}seek(t){this.pos=t}writeU32(t){R(this,$i).setUint32(0,t,!1),this.write(R(this,si).subarray(0,4))}writeU64(t){R(this,$i).setUint32(0,Math.floor(t/2**32),!1),R(this,$i).setUint32(4,t,!1),this.write(R(this,si).subarray(0,8))}writeAscii(t){for(let A=0;A<t.length;A++)R(this,$i).setUint8(A%8,t.charCodeAt(A)),A%8===7&&this.write(R(this,si));t.length%8!==0&&this.write(R(this,si).subarray(0,t.length%8))}writeBox(t){if(this.offsets.set(t,this.pos),t.contents&&!t.children)this.writeBoxHeader(t,t.size??t.contents.byteLength+8),this.write(t.contents);else{let A=this.pos;if(this.writeBoxHeader(t,0),t.contents&&this.write(t.contents),t.children)for(let i of t.children)i&&this.writeBox(i);let e=this.pos,n=t.size??e-A;this.seek(A),this.writeBoxHeader(t,n),this.seek(e)}}writeBoxHeader(t,A){this.writeU32(t.largeSize?1:A),this.writeAscii(t.type),t.largeSize&&this.writeU64(A)}measureBoxHeader(t){return 8+(t.largeSize?8:0)}patchBox(t){let A=this.pos;this.seek(this.offsets.get(t)),this.writeBox(t),this.seek(A)}measureBox(t){if(t.contents&&!t.children)return this.measureBoxHeader(t)+t.contents.byteLength;{let A=this.measureBoxHeader(t);if(t.contents&&(A+=t.contents.byteLength),t.children)for(let e of t.children)e&&(A+=this.measureBox(e));return A}}};si=new WeakMap;$i=new WeakMap;var Jr,li,Ls,Ps,jr,kl,ax=class extends Ql{constructor(t){super(),JA(this,jr),JA(this,Jr,void 0),JA(this,li,new ArrayBuffer(2**16)),JA(this,Ls,new Uint8Array(R(this,li))),JA(this,Ps,0),Be(this,Jr,t)}write(t){QA(this,jr,kl).call(this,this.pos+t.byteLength),R(this,Ls).set(t,this.pos),this.pos+=t.byteLength,Be(this,Ps,Math.max(R(this,Ps),this.pos))}finalize(){QA(this,jr,kl).call(this,this.pos),R(this,Jr).buffer=R(this,li).slice(0,Math.max(R(this,Ps),this.pos))}};Jr=new WeakMap;li=new WeakMap;Ls=new WeakMap;Ps=new WeakMap;jr=new WeakSet;kl=function(t){let A=R(this,li).byteLength;for(;A<t;)A*=2;if(A===R(this,li).byteLength)return;let e=new ArrayBuffer(A),n=new Uint8Array(e);n.set(R(this,Ls),0),Be(this,li,e),Be(this,Ls,n)};var Qr,ri,cu=class extends Ql{constructor(t){super(),JA(this,Qr,void 0),JA(this,ri,[]),Be(this,Qr,t)}write(t){R(this,ri).push({data:t.slice(),start:this.pos}),this.pos+=t.byteLength}flush(){if(R(this,ri).length===0)return;let t=[],A=[...R(this,ri)].sort((e,n)=>e.start-n.start);t.push({start:A[0].start,size:A[0].data.byteLength});for(let e=1;e<A.length;e++){let n=t[t.length-1],i=A[e];i.start<=n.start+n.size?n.size=Math.max(n.size,i.start+i.data.byteLength-n.start):t.push({start:i.start,size:i.data.byteLength})}for(let e of t){e.data=new Uint8Array(e.size);for(let n of R(this,ri))e.start<=n.start&&n.start<e.start+e.size&&e.data.set(n.data,n.start-e.start);R(this,Qr).options.onData?.(e.data,e.start)}R(this,ri).length=0}finalize(){}};Qr=new WeakMap;ri=new WeakMap;var ox=2**24,lx=2,ta,zt,vt,na,Hl,Kl,hu,Ac,uu,Ds,ia,du=class extends Ql{constructor(t){if(super(),JA(this,na),JA(this,Kl),JA(this,Ac),JA(this,Ds),JA(this,ta,void 0),JA(this,zt,void 0),JA(this,vt,[]),Be(this,ta,t),Be(this,zt,t.options?.chunkSize??ox),!Number.isInteger(R(this,zt))||R(this,zt)<2**10)throw new Error("Invalid StreamTarget options: chunkSize must be an integer not smaller than 1024.")}write(t){QA(this,na,Hl).call(this,t,this.pos),QA(this,Ds,ia).call(this),this.pos+=t.byteLength}finalize(){QA(this,Ds,ia).call(this,!0)}};ta=new WeakMap;zt=new WeakMap;vt=new WeakMap;na=new WeakSet;Hl=function(t,A){let e=R(this,vt).findIndex(a=>a.start<=A&&A<a.start+R(this,zt));e===-1&&(e=QA(this,Ac,uu).call(this,A));let n=R(this,vt)[e],i=A-n.start,s=t.subarray(0,Math.min(R(this,zt)-i,t.byteLength));n.data.set(s,i);let r={start:i,end:i+s.byteLength};if(QA(this,Kl,hu).call(this,n,r),n.written[0].start===0&&n.written[0].end===R(this,zt)&&(n.shouldFlush=!0),R(this,vt).length>lx){for(let a=0;a<R(this,vt).length-1;a++)R(this,vt)[a].shouldFlush=!0;QA(this,Ds,ia).call(this)}s.byteLength<t.byteLength&&QA(this,na,Hl).call(this,t.subarray(s.byteLength),A+s.byteLength)};Kl=new WeakSet;hu=function(t,A){let e=0,n=t.written.length-1,i=-1;for(;e<=n;){let s=Math.floor(e+(n-e+1)/2);t.written[s].start<=A.start?(e=s+1,i=s):n=s-1}for(t.written.splice(i+1,0,A),(i===-1||t.written[i].end<A.start)&&i++;i<t.written.length-1&&t.written[i].end>=t.written[i+1].start;)t.written[i].end=Math.max(t.written[i].end,t.written[i+1].end),t.written.splice(i+1,1)};Ac=new WeakSet;uu=function(t){let e={start:Math.floor(t/R(this,zt))*R(this,zt),data:new Uint8Array(R(this,zt)),written:[],shouldFlush:!1};return R(this,vt).push(e),R(this,vt).sort((n,i)=>n.start-i.start),R(this,vt).indexOf(e)};Ds=new WeakSet;ia=function(t=!1){for(let A=0;A<R(this,vt).length;A++){let e=R(this,vt)[A];if(!(!e.shouldFlush&&!t)){for(let n of e.written)R(this,ta).options.onData?.(e.data.subarray(n.start,n.end),e.start+n.start);R(this,vt).splice(A--,1)}}};var cx=class extends du{constructor(t){super(new lu({onData:(A,e)=>t.stream.write({type:"write",data:A,position:e}),chunkSize:t.options?.chunkSize}))}},Vl=1e3,hx=["avc","hevc","vp9","av1"],ux=["aac","opus"],dx=2082844800,fx=["strict","offset","cross-track-offset"],LA,NA,sa,gt,He,Fe,Zi,Ji,ec,ai,oi,Rs,Gl,fu,Wl,pu,tc,mu,Xl,gu,nc,vu,Kr,ql,jt,vn,ic,xu,Is,ra,aa,sc,Qi,Us,Aa,Yl,_u=class{constructor(t){if(JA(this,Gl),JA(this,Wl),JA(this,tc),JA(this,Xl),JA(this,nc),JA(this,Kr),JA(this,jt),JA(this,ic),JA(this,Is),JA(this,aa),JA(this,Qi),JA(this,Aa),JA(this,LA,void 0),JA(this,NA,void 0),JA(this,sa,void 0),JA(this,gt,void 0),JA(this,He,null),JA(this,Fe,null),JA(this,Zi,Math.floor(Date.now()/1e3)+dx),JA(this,Ji,[]),JA(this,ec,1),JA(this,ai,[]),JA(this,oi,[]),JA(this,Rs,!1),QA(this,Gl,fu).call(this,t),t.video=Cs(t.video),t.audio=Cs(t.audio),t.fastStart=Cs(t.fastStart),this.target=t.target,Be(this,LA,{firstTimestampBehavior:"strict",...t}),t.target instanceof jl)Be(this,NA,new ax(t.target));else if(t.target instanceof lu)Be(this,NA,t.target.options?.chunked?new du(t.target):new cu(t.target));else if(t.target instanceof rx)Be(this,NA,new cx(t.target));else throw new Error(`Invalid target: ${t.target}`);QA(this,Xl,gu).call(this),QA(this,Wl,pu).call(this)}addVideoChunk(t,A,e,n){if(!(t instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(A&&typeof A!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(n!==void 0&&!Number.isFinite(n))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let i=new Uint8Array(t.byteLength);t.copyTo(i),this.addVideoChunkRaw(i,t.type,e??t.timestamp,t.duration,A,n)}addVideoChunkRaw(t,A,e,n,i,s){if(!(t instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(A!=="key"&&A!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(s!==void 0&&!Number.isFinite(s))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(QA(this,Aa,Yl).call(this),!R(this,LA).video)throw new Error("No video track declared.");if(typeof R(this,LA).fastStart=="object"&&R(this,He).samples.length===R(this,LA).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${R(this,LA).fastStart.expectedVideoChunks}).`);let r=QA(this,Kr,ql).call(this,R(this,He),t,A,e,n,i,s);if(R(this,LA).fastStart==="fragmented"&&R(this,Fe)){for(;R(this,oi).length>0&&R(this,oi)[0].decodeTimestamp<=r.decodeTimestamp;){let a=R(this,oi).shift();QA(this,jt,vn).call(this,R(this,Fe),a)}r.decodeTimestamp<=R(this,Fe).lastDecodeTimestamp?QA(this,jt,vn).call(this,R(this,He),r):R(this,ai).push(r)}else QA(this,jt,vn).call(this,R(this,He),r)}addAudioChunk(t,A,e){if(!(t instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(A&&typeof A!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let n=new Uint8Array(t.byteLength);t.copyTo(n),this.addAudioChunkRaw(n,t.type,e??t.timestamp,t.duration,A)}addAudioChunkRaw(t,A,e,n,i){if(!(t instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(A!=="key"&&A!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(i&&typeof i!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(QA(this,Aa,Yl).call(this),!R(this,LA).audio)throw new Error("No audio track declared.");if(typeof R(this,LA).fastStart=="object"&&R(this,Fe).samples.length===R(this,LA).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${R(this,LA).fastStart.expectedAudioChunks}).`);let s=QA(this,Kr,ql).call(this,R(this,Fe),t,A,e,n,i);if(R(this,LA).fastStart==="fragmented"&&R(this,He)){for(;R(this,ai).length>0&&R(this,ai)[0].decodeTimestamp<=s.decodeTimestamp;){let r=R(this,ai).shift();QA(this,jt,vn).call(this,R(this,He),r)}s.decodeTimestamp<=R(this,He).lastDecodeTimestamp?QA(this,jt,vn).call(this,R(this,Fe),s):R(this,oi).push(s)}else QA(this,jt,vn).call(this,R(this,Fe),s)}finalize(){if(R(this,Rs))throw new Error("Cannot finalize a muxer more than once.");if(R(this,LA).fastStart==="fragmented"){for(let A of R(this,ai))QA(this,jt,vn).call(this,R(this,He),A);for(let A of R(this,oi))QA(this,jt,vn).call(this,R(this,Fe),A);QA(this,aa,sc).call(this,!1)}else R(this,He)&&QA(this,Is,ra).call(this,R(this,He)),R(this,Fe)&&QA(this,Is,ra).call(this,R(this,Fe));let t=[R(this,He),R(this,Fe)].filter(Boolean);if(R(this,LA).fastStart==="in-memory"){let A;for(let n=0;n<2;n++){let i=Zr(t,R(this,Zi)),s=R(this,NA).measureBox(i);A=R(this,NA).measureBox(R(this,gt));let r=R(this,NA).pos+s+A;for(let a of R(this,Ji)){a.offset=r;for(let{data:o}of a.samples)r+=o.byteLength,A+=o.byteLength}if(r<2**32)break;A>=2**32&&(R(this,gt).largeSize=!0)}let e=Zr(t,R(this,Zi));R(this,NA).writeBox(e),R(this,gt).size=A,R(this,NA).writeBox(R(this,gt));for(let n of R(this,Ji))for(let i of n.samples)R(this,NA).write(i.data),i.data=null}else if(R(this,LA).fastStart==="fragmented"){let A=R(this,NA).pos,e=Kv(t);R(this,NA).writeBox(e);let n=R(this,NA).pos-A;R(this,NA).seek(R(this,NA).pos-4),R(this,NA).writeU32(n)}else{let A=R(this,NA).offsets.get(R(this,gt)),e=R(this,NA).pos-A;R(this,gt).size=e,R(this,gt).largeSize=e>=2**32,R(this,NA).patchBox(R(this,gt));let n=Zr(t,R(this,Zi));if(typeof R(this,LA).fastStart=="object"){R(this,NA).seek(R(this,sa)),R(this,NA).writeBox(n);let i=A-R(this,NA).pos;R(this,NA).writeBox(gv(i))}else R(this,NA).writeBox(n)}QA(this,Qi,Us).call(this),R(this,NA).finalize(),Be(this,Rs,!0)}};LA=new WeakMap;NA=new WeakMap;sa=new WeakMap;gt=new WeakMap;He=new WeakMap;Fe=new WeakMap;Zi=new WeakMap;Ji=new WeakMap;ec=new WeakMap;ai=new WeakMap;oi=new WeakMap;Rs=new WeakMap;Gl=new WeakSet;fu=function(t){if(typeof t!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(t.target instanceof oa))throw new TypeError("The target must be provided and an instance of Target.");if(t.video){if(!hx.includes(t.video.codec))throw new TypeError(`Unsupported video codec: ${t.video.codec}`);if(!Number.isInteger(t.video.width)||t.video.width<=0)throw new TypeError(`Invalid video width: ${t.video.width}. Must be a positive integer.`);if(!Number.isInteger(t.video.height)||t.video.height<=0)throw new TypeError(`Invalid video height: ${t.video.height}. Must be a positive integer.`);let A=t.video.rotation;if(typeof A=="number"&&![0,90,180,270].includes(A))throw new TypeError(`Invalid video rotation: ${A}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(A)&&(A.length!==9||A.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${A.join()}`);if(t.video.frameRate!==void 0&&(!Number.isInteger(t.video.frameRate)||t.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${t.video.frameRate}. Must be a positive integer.`)}if(t.audio){if(!ux.includes(t.audio.codec))throw new TypeError(`Unsupported audio codec: ${t.audio.codec}`);if(!Number.isInteger(t.audio.numberOfChannels)||t.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${t.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(t.audio.sampleRate)||t.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${t.audio.sampleRate}. Must be a positive integer.`)}if(t.firstTimestampBehavior&&!fx.includes(t.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${t.firstTimestampBehavior}`);if(typeof t.fastStart=="object"){if(t.video){if(t.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(t.fastStart.expectedVideoChunks)||t.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(t.audio){if(t.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(t.fastStart.expectedAudioChunks)||t.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(t.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.")};Wl=new WeakSet;pu=function(){if(R(this,NA).writeBox(mv({holdsAvc:R(this,LA).video?.codec==="avc",fragmented:R(this,LA).fastStart==="fragmented"})),Be(this,sa,R(this,NA).pos),R(this,LA).fastStart==="in-memory")Be(this,gt,zl(!1));else if(R(this,LA).fastStart!=="fragmented"){if(typeof R(this,LA).fastStart=="object"){let t=QA(this,tc,mu).call(this);R(this,NA).seek(R(this,NA).pos+t)}Be(this,gt,zl(!0)),R(this,NA).writeBox(R(this,gt))}QA(this,Qi,Us).call(this)};tc=new WeakSet;mu=function(){if(typeof R(this,LA).fastStart!="object")return;let t=0,A=[R(this,LA).fastStart.expectedVideoChunks,R(this,LA).fastStart.expectedAudioChunks];for(let e of A)e&&(t+=8*Math.ceil(2/3*e),t+=4*e,t+=12*Math.ceil(2/3*e),t+=4*e,t+=8*e);return t+=4096,t};Xl=new WeakSet;gu=function(){if(R(this,LA).video&&Be(this,He,{id:1,info:{type:"video",codec:R(this,LA).video.codec,width:R(this,LA).video.width,height:R(this,LA).video.height,rotation:R(this,LA).video.rotation??0,decoderConfig:null},timescale:R(this,LA).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),R(this,LA).audio&&(Be(this,Fe,{id:R(this,LA).video?2:1,info:{type:"audio",codec:R(this,LA).audio.codec,numberOfChannels:R(this,LA).audio.numberOfChannels,sampleRate:R(this,LA).audio.sampleRate,decoderConfig:null},timescale:R(this,LA).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),R(this,LA).audio.codec==="aac")){let t=QA(this,nc,vu).call(this,2,R(this,LA).audio.sampleRate,R(this,LA).audio.numberOfChannels);R(this,Fe).info.decoderConfig={codec:R(this,LA).audio.codec,description:t,numberOfChannels:R(this,LA).audio.numberOfChannels,sampleRate:R(this,LA).audio.sampleRate}}};nc=new WeakSet;vu=function(t,A,e){let i=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(A),s=e,r="";r+=t.toString(2).padStart(5,"0"),r+=i.toString(2).padStart(4,"0"),i===15&&(r+=A.toString(2).padStart(24,"0")),r+=s.toString(2).padStart(4,"0");let a=Math.ceil(r.length/8)*8;r=r.padEnd(a,"0");let o=new Uint8Array(r.length/8);for(let c=0;c<r.length;c+=8)o[c/8]=parseInt(r.slice(c,c+8),2);return o};Kr=new WeakSet;ql=function(t,A,e,n,i,s,r){let a=n/1e6,o=(n-(r??0))/1e6,c=i/1e6,l=QA(this,ic,xu).call(this,a,o,t);return a=l.presentationTimestamp,o=l.decodeTimestamp,s?.decoderConfig&&(t.info.decoderConfig===null?t.info.decoderConfig=s.decoderConfig:Object.assign(t.info.decoderConfig,s.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:o,duration:c,data:A,size:A.byteLength,type:e,timescaleUnitsToNextSample:Kt(c,t.timescale)}};jt=new WeakSet;vn=function(t,A){R(this,LA).fastStart!=="fragmented"&&t.samples.push(A);let e=Kt(A.presentationTimestamp-A.decodeTimestamp,t.timescale);if(t.lastTimescaleUnits!==null){let i=Kt(A.decodeTimestamp,t.timescale,!1),s=Math.round(i-t.lastTimescaleUnits);if(t.lastTimescaleUnits+=s,t.lastSample.timescaleUnitsToNextSample=s,R(this,LA).fastStart!=="fragmented"){let r=ea(t.timeToSampleTable);r.sampleCount===1?(r.sampleDelta=s,r.sampleCount++):r.sampleDelta===s?r.sampleCount++:(r.sampleCount--,t.timeToSampleTable.push({sampleCount:2,sampleDelta:s}));let a=ea(t.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===e?a.sampleCount++:t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else t.lastTimescaleUnits=0,R(this,LA).fastStart!=="fragmented"&&(t.timeToSampleTable.push({sampleCount:1,sampleDelta:Kt(A.duration,t.timescale)}),t.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));t.lastSample=A;let n=!1;if(!t.currentChunk)n=!0;else{let i=A.presentationTimestamp-t.currentChunk.startTimestamp;if(R(this,LA).fastStart==="fragmented"){let s=R(this,He)??R(this,Fe);t===s&&A.type==="key"&&i>=1&&(n=!0,QA(this,aa,sc).call(this))}else n=i>=.5}n&&(t.currentChunk&&QA(this,Is,ra).call(this,t),t.currentChunk={startTimestamp:A.presentationTimestamp,samples:[]}),t.currentChunk.samples.push(A)};ic=new WeakSet;xu=function(t,A,e){let n=R(this,LA).firstTimestampBehavior==="strict",i=e.lastDecodeTimestamp===-1;if(n&&i&&A!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${A}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(R(this,LA).firstTimestampBehavior==="offset"||R(this,LA).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=A);let r;R(this,LA).firstTimestampBehavior==="offset"?r=e.firstDecodeTimestamp:r=Math.min(R(this,He)?.firstDecodeTimestamp??1/0,R(this,Fe)?.firstDecodeTimestamp??1/0),A-=r,t-=r}if(A<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${A*1e6}).`);return e.lastDecodeTimestamp=A,{presentationTimestamp:t,decodeTimestamp:A}};Is=new WeakSet;ra=function(t){if(R(this,LA).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(t.currentChunk){if(t.finalizedChunks.push(t.currentChunk),R(this,Ji).push(t.currentChunk),(t.compactlyCodedChunkTable.length===0||ea(t.compactlyCodedChunkTable).samplesPerChunk!==t.currentChunk.samples.length)&&t.compactlyCodedChunkTable.push({firstChunk:t.finalizedChunks.length,samplesPerChunk:t.currentChunk.samples.length}),R(this,LA).fastStart==="in-memory"){t.currentChunk.offset=0;return}t.currentChunk.offset=R(this,NA).pos;for(let A of t.currentChunk.samples)R(this,NA).write(A.data),A.data=null;QA(this,Qi,Us).call(this)}};aa=new WeakSet;sc=function(t=!0){if(R(this,LA).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let A=[R(this,He),R(this,Fe)].filter(a=>a&&a.currentChunk);if(A.length===0)return;let e=dv(this,ec)._++;if(e===1){let a=Zr(A,R(this,Zi),!0);R(this,NA).writeBox(a)}let n=R(this,NA).pos,i=nu(e,A);R(this,NA).writeBox(i);{let a=zl(!1),o=0;for(let l of A)for(let u of l.currentChunk.samples)o+=u.size;let c=R(this,NA).measureBox(a)+o;c>=2**32&&(a.largeSize=!0,c=R(this,NA).measureBox(a)+o),a.size=c,R(this,NA).writeBox(a)}for(let a of A){a.currentChunk.offset=R(this,NA).pos,a.currentChunk.moofOffset=n;for(let o of a.currentChunk.samples)R(this,NA).write(o.data),o.data=null}let s=R(this,NA).pos;R(this,NA).seek(R(this,NA).offsets.get(i));let r=nu(e,A);R(this,NA).writeBox(r),R(this,NA).seek(s);for(let a of A)a.finalizedChunks.push(a.currentChunk),R(this,Ji).push(a.currentChunk),a.currentChunk=null;t&&QA(this,Qi,Us).call(this)};Qi=new WeakSet;Us=function(){R(this,NA)instanceof cu&&R(this,NA).flush()};Aa=new WeakSet;Yl=function(){if(R(this,Rs))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var la=(t,A,e)=>(.2126*t+.7152*A+.0722*e)/255,hi=t=>"#"+t.map(A=>Math.round(Math.min(255,Math.max(0,A))).toString(16).padStart(2,"0")).join("");function yu(t,A){let e=Math.min(2400,t.naturalWidth),n=Math.max(16,Math.round(e*t.naturalHeight/t.naturalWidth)),i=document.createElement("canvas");i.width=e,i.height=n;let s=i.getContext("2d",{willReadFrequently:!0});s.drawImage(t,0,0,e,n);let r=s.getImageData(0,0,e,n).data,a=e*n,o=new Float32Array(a);for(let Y=0;Y<a;Y++)o[Y]=la(r[Y*4],r[Y*4+1],r[Y*4+2]);let c=16,l=9,u=e/c,d=n/l,p=new Float32Array(c*l),g=[];for(let Y=0;Y<l;Y++)for(let y=0;y<c;y++){let m=[];for(let W=Math.floor(Y*d);W<Math.floor((Y+1)*d);W+=2)for(let J=Math.floor(y*u);J<Math.floor((y+1)*u);J+=2)m.push(W*e+J);m.sort((W,J)=>o[W]-o[J]);let L=m[Math.floor(m.length*.4)];p[Y*c+y]=o[L],g.push([r[L*4],r[L*4+1],r[L*4+2]])}let x=[...p].sort((Y,y)=>Y-y)[p.length>>1],f=x<.5,h=new Uint8Array(a),E=[];for(let Y=0;Y<n;Y++)for(let y=0;y<e;y++){let m=Y*e+y,L=p[Math.min(l-1,Math.floor(Y/d))*c+Math.min(c-1,Math.floor(y/u))],W=f?o[m]-L:L-o[m];W>.12&&(h[m]=1,W>.25&&(m&3)===0&&E.push(m))}let b=[],M=Math.max(1,Math.floor(E.length/6e3));for(let Y=0;Y<E.length;Y+=M){let y=E[Y];b.push([r[y*4],r[y*4+1],r[y*4+2]])}let O=[];if(b.length>20){let y=Array.from({length:5},(H,cA)=>b[Math.floor((cA+.5)/5*b.length)].slice());b.sort((H,cA)=>la(...H)-la(...cA)),y=Array.from({length:5},(H,cA)=>b[Math.floor((cA+.5)/5*b.length)].slice());let m=new Int32Array(b.length);for(let H=0;H<12;H++){let cA=Array.from({length:5},()=>[0,0,0,0]);b.forEach((sA,dA)=>{let $=0,z=1e9;y.forEach((aA,yA)=>{let tA=(sA[0]-aA[0])**2+(sA[1]-aA[1])**2+(sA[2]-aA[2])**2;tA<z&&(z=tA,$=yA)}),m[dA]=$;let Z=cA[$];Z[0]+=sA[0],Z[1]+=sA[1],Z[2]+=sA[2],Z[3]++}),y=y.map((sA,dA)=>cA[dA][3]?[cA[dA][0]/cA[dA][3],cA[dA][1]/cA[dA][3],cA[dA][2]/cA[dA][3]]:sA),y.counts=cA.map(sA=>sA[3])}let L=y.map((H,cA)=>({c:H,n:y.counts[cA]})).filter(H=>H.n/b.length>.04);L.sort((H,cA)=>cA.n-H.n);let W=[];for(let H of L){let cA=W.find(sA=>Math.hypot(sA.c[0]-H.c[0],sA.c[1]-H.c[1],sA.c[2]-H.c[2])<28);cA?cA.n+=H.n:W.push({...H})}let J=W.reduce((H,cA)=>H+cA.n,0);O=W.slice(0,6).map(H=>[hi(H.c),Math.max(1,Math.round(H.n/J*100))])}let T=Y=>{let y=[0,0,0],m=0;for(let L=0;L<l;L++)for(let W=0;W<c;W++)if(Y(W/(c-1),L/(l-1))){let J=g[L*c+W];y[0]+=J[0],y[1]+=J[1],y[2]+=J[2],m++}return y.map(L=>L/Math.max(1,m))},C=Y=>la(...Y),B=T(Y=>Y<.2),w=T(Y=>Y>.8),_=T((Y,y)=>y<.2),D=T((Y,y)=>y>.8),Q=T((Y,y)=>Math.abs(Y-.5)<.2&&Math.abs(y-.5)<.25),X=T((Y,y)=>(Y<.15||Y>.85)&&(y<.2||y>.8)),K=C(w)-C(B),nA=C(_)-C(D),j=C(Q)-C(X),rA;if(Math.max(Math.abs(K),Math.abs(nA),Math.abs(j))<.02)rA={bgMode:"solid",bgA:hi(T(()=>!0)),bgB:hi(T(()=>!0))};else if(Math.abs(j)>Math.hypot(K,nA)*1.2)rA={bgMode:"radial",bgA:hi(Q),bgB:hi(X),bgCX:.5,bgCY:.5,bgSpread:1.1};else{let Y=Math.atan2(nA,K),y=Math.cos(Y),m=Math.sin(Y),L=T((J,H)=>(J-.5)*y+(.5-H)*m<-.3),W=T((J,H)=>(J-.5)*y+(.5-H)*m>.3);rA={bgMode:"linear",bgA:hi(L),bgB:hi(W),bgAngle:Math.round(Y*180/Math.PI)}}let q=24,mA=14,_A=new Float32Array(q*mA);for(let Y=0;Y<a;Y++)if(h[Y]){let y=Y%e,m=Y/e|0;_A[Math.min(mA-1,Math.floor(m/n*mA))*q+Math.min(q-1,Math.floor(y/e*q))]++}let CA=0,HA=0,Ae=0,AA=0,lA=0,MA=0;for(let Y=0;Y<q*mA;Y++){let y=(Y%q+.5)/q,m=(Math.floor(Y/q)+.5)/mA,L=_A[Y]**2;CA+=L,HA+=y*L,Ae+=m*L,AA+=_A[Y],lA+=y*_A[Y],MA+=m*_A[Y]}HA/=CA||1,Ae/=CA||1,lA/=AA||1,MA/=AA||1;let gA=lA-.5,EA=.5-MA,BA=Math.hypot(gA,EA*n/e),VA={shiftX:+(HA-.5).toFixed(3),shiftY:+(.5-Ae).toFixed(3)},ne=BA>.06?{scrOn:"on",scrAngle:Math.round(Math.atan2(EA,gA)*180/Math.PI),scrPos:-.3,scrSoft:.3}:{scrOn:"off"},qA=new Uint8Array(a),le=[],U=[],ie=0,YA=new Int32Array(a);for(let Y=0;Y<a;Y++){if(!h[Y]||qA[Y])continue;let y=0,m=0,L=1e9,W=-1,J=1e9,H=-1;for(YA[y++]=Y,qA[Y]=1;y;){let cA=YA[--y],sA=cA%e,dA=cA/e|0;m++,sA<L&&(L=sA),sA>W&&(W=sA),dA<J&&(J=dA),dA>H&&(H=dA);let $=[cA-1,cA+1,cA-e,cA+e];for(let z of $)z>=0&&z<a&&h[z]&&!qA[z]&&Math.abs(z%e-sA)<=1&&(qA[z]=1,YA[y++]=z)}m>=3&&ie++,m>=12&&m<600&&(le.push(m/((W-L+1)*(H-J+1))),U.push(m))}le.sort((Y,y)=>Y-y),U.sort((Y,y)=>Y-y);let $A=le.length?le[le.length>>1]:.78,UA=$A<.6?"triangle":$A>.86?"square":"circle",ce=+Math.min(3,Math.max(.35,Math.sqrt(ie/A))).toFixed(2);return{palette:O,...rA,...VA,...ne,shape:UA,density:ce,info:{comps:ie,fill:+$A.toFixed(2),medianDotPx:U[U.length>>1]||0,dark:f}}}var be=Math.PI*2,px=t=>t-Math.floor(t),bu=t=>t-Math.floor(t*(1/289))*289,zn=t=>bu((t*34+10)*t),mx=t=>1.79284291400159-.85373472095314*t,rc=(t,A)=>t[0]*A[0]+t[1]*A[1]+t[2]*A[2]+t[3]*A[3];function wu(t,A){let e=[0,0,0,0];for(let i=0;i<3;i++)e[i]=Math.floor(px(t*A[i])*7)*A[2]-1;e[3]=1.5-(Math.abs(e[0])+Math.abs(e[1])+Math.abs(e[2]));let n=e[3]<0?1:0;for(let i=0;i<3;i++){let s=e[i]<0?1:0;e[i]+=(s*2-1)*n}return e}function Mu(t){let A=[.138196601125011,.276393202250021,.414589803375032,-.447213595499958],n=(t[0]+t[1]+t[2]+t[3])*.30901699437494745,i=t.map(w=>Math.floor(w+n)),s=(i[0]+i[1]+i[2]+i[3])*A[0],r=t.map((w,_)=>w-i[_]+s),a=[r[0]>=r[1]?1:0,r[0]>=r[2]?1:0,r[0]>=r[3]?1:0],o=[r[1]>=r[2]?1:0,r[1]>=r[3]?1:0,r[2]>=r[3]?1:0],c=[a[0]+a[1]+a[2],1-a[0],1-a[1],1-a[2]];c[1]+=o[0]+o[1],c[2]+=1-o[0],c[3]+=1-o[1],c[2]+=o[2],c[3]+=1-o[2];let l=w=>Math.min(1,Math.max(0,w)),u=c.map(l),d=c.map(w=>l(w-1)),p=c.map(w=>l(w-2)),g=r.map((w,_)=>w-p[_]+A[0]),x=r.map((w,_)=>w-d[_]+A[1]),f=r.map((w,_)=>w-u[_]+A[2]),h=r.map(w=>w+A[3]),E=i.map(bu),b=zn(zn(zn(zn(E[3])+E[2])+E[1])+E[0]),M=[0,1,2,3].map(w=>{let _=[p,d,u,null][w],D=Q=>_?_[Q]:1;return zn(zn(zn(zn(E[3]+D(3))+E[2]+D(2))+E[1]+D(1))+E[0]+D(0))}),O=[1/294,1/49,1/7,0],T=[wu(b,O),...M.map(w=>wu(w,O))];for(let w=0;w<5;w++){let _=mx(rc(T[w],T[w]));for(let D=0;D<4;D++)T[w][D]*=_}let C=[r,g,x,f,h],B=0;for(let w=0;w<5;w++){let _=Math.max(.6-rc(C[w],C[w]),0);_=_*_,B+=_*_*rc(T[w],C[w])}return 49*B}var gx=t=>String(t).replace(/[&<>"']/g,A=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[A]),ac=t=>"#"+t.getHexString(ze);function Su(t){let A=[];for(let n=0;n<10;n++){let i=Math.PI/2+n*Math.PI/5,s=n%2?.42:1;A.push(`${(Math.cos(i)*s).toFixed(4)},${(Math.sin(i)*s).toFixed(4)}`)}let e=1/1.15;return{circle:'<circle r="1"/>',triangle:`<polygon points="${-e},${(-e/Math.sqrt(3)).toFixed(4)} ${e},${(-e/Math.sqrt(3)).toFixed(4)} 0,${(2*e/Math.sqrt(3)).toFixed(4)}"/>`,square:'<rect x="-0.82" y="-0.82" width="1.64" height="1.64"/>',diamond:'<polygon points="1,0 0,1 -1,0 0,-1"/>',ring:'<path fill-rule="evenodd" d="M0.98,0A0.98,0.98 0 1 0 -0.98,0A0.98,0.98 0 1 0 0.98,0ZM0.5,0A0.5,0.5 0 1 1 -0.5,0A0.5,0.5 0 1 1 0.5,0Z"/>',plus:'<path d="M-1,-0.26H-0.26V-1H0.26V-0.26H1V0.26H0.26V1H-0.26V0.26H-1Z"/>',star:`<polygon points="${A.join(" ")}"/>`}[t]}function Eu({U:t,camera:A,lut:e,P:n,W:i,H:s,custom:r,includeBg:a,globeData:o}){let c=n.subject==="globe"&&o;A.updateMatrixWorld(),A.updateProjectionMatrix();let l=$=>t[$].value,u=A.projectionMatrix,d=A.matrixWorldInverse,p=new we().multiplyMatrices(u,d),g=d.elements,x=new N(g[0],g[4],g[8]),f=new N(g[1],g[5],g[9]),h=A.position.clone(),E=l("uRings"),b=l("uPerRing"),M=l("uLen"),O=l("uRM"),T=l("uRT"),C=l("uFlare"),B=l("uCurve"),w=l("uTwist"),_=l("uBend"),D=l("uProfile"),Q=l("uSection"),X=l("uPath"),K=$=>{let z=Math.min(1,Math.max(0,$))*511,Z=Math.floor(z),aA=e[Z],yA=e[Math.min(Z+1,511)];return aA+(yA-aA)*(z-Z)},nA=$=>{$=Math.min(1,Math.max(0,$));let z=O-T,Z;return D===0?Z=T+z*Math.exp(-$*C):D===1?Z=T+z*(Math.exp(-$*C)+Math.exp(-(1-$)*C)):D===2?Z=O:D===3?Z=O+(T-O)*$:D===4?Z=T+z*Math.pow(Math.sin(Math.PI*$),Math.max(C*.25,.05)):Z=T+z*Math.pow(1-$,Math.max(C*.5,.1)),Math.max(Z*(1+l("uRibAmp")*Math.sin(be*l("uRibFreq")*$-l("uRibPhase"))),.01)},j=$=>{if(Q===1){let z=Math.max(l("uSides"),3),Z=Math.PI/z,aA=($%(2*Z)+2*Z)%(2*Z)-Z;return 1+(Math.cos(Z)/Math.cos(aA)-1)*l("uSecAmt")}return Q===2?1+.5*l("uSecAmt")*Math.cos(l("uSides")*$):1},rA=$=>{let z=$*M,Z=l("uPathFreq");if(X===1)return new N(_.x*M*.25*Math.sin(be*Z*$),_.y*M*.25*Math.sin(be*Z*$+1.5708),-z);if(X===2){let aA=be*Z*$,yA=_.x*M*.2*$;return new N(yA*Math.cos(aA),yA*Math.sin(aA)+_.y*M*$*$,-z)}return new N(_.x*M*$*$,_.y*M*$*$,-z)},q=$=>{let z=Math.min(1,Math.max(0,$));return Math.pow(z,B)+(K($)-Math.pow(z,B))*l("uConformal")},mA=l("uSquash"),_A=($,z)=>{let Z=q($),aA=z+w*be*$,yA=nA(Z)*j(aA+l("uSecRot")-l("uSecTwist")*be*Z),tA=rA(Z),SA=rA(Z+.002).sub(rA(Z-.002)).normalize(),TA=Math.abs(SA.y)>.95?new N(1,0,0):new N(0,1,0),FA=new N().crossVectors(TA,SA).normalize(),P=new N().crossVectors(SA,FA),oA=FA.clone().multiplyScalar(Math.cos(aA)*(1+mA)).add(P.clone().multiplyScalar(Math.sin(aA)*(1-mA)));return{P:tA.clone().add(oA.clone().multiplyScalar(yA)),rad:oA,r:yA}},CA=l("uNW"),HA=l("uNWL"),Ae=l("uNK"),AA=l("uNNorm"),lA=($,z,Z)=>(Mu([$,z,Z,CA])*(1-Ae)+Mu([$,z,Z,CA-HA])*Ae)*AA,MA=l("uPal"),gA=l("uCum"),EA=l("uPalN"),BA=l("uBgA"),VA=l("uBgB"),ne=l("uBgMode"),qA=($,z)=>{let Z=$/i,aA=1-z/s,yA=i/s,tA=0;if(ne===1){let SA=l("uBgAngle"),TA=Math.cos(SA),FA=Math.sin(SA),P=(Z-.5)*yA,oA=aA-.5,G=.5*(Math.abs(TA)*yA+Math.abs(FA));tA=Math.min(1,Math.max(0,(P*TA+oA*FA)/(2*G)+.5))}else if(ne===2){let SA=l("uBgCenter");tA=Math.min(1,Math.hypot((Z-SA.x)*yA,aA-SA.y)/Math.max(l("uBgSpread"),.01))}return tA=tA*tA*(3-2*tA),BA.clone().lerp(VA,tA)},le=($,z,Z)=>{let aA=$*374761393+z*668265263+Z*2147483647|0;return aA=Math.imul(aA^aA>>>13,1274126177),aA^=aA>>>16,(aA>>>0)/4294967296},U=$=>{let z=$.clone().applyMatrix4(p);return{x:(z.x*.5+.5)*i,y:(.5-z.y*.5)*s,z:z.z}},ie=($,z,Z)=>{let aA=Math.min(1,Math.max(0,(Z-$)/(z-$)));return aA*aA*(3-2*aA)},YA=l("uFlow"),$A=l("uSpin"),UA=l("uStagger"),ce=l("uJitter"),Y=l("uPhase"),y=n.__period,m=n.seed,L=[],W=[],J=($,z,Z,aA,yA,tA,SA,TA)=>{let FA=$.clone().applyMatrix4(p);if(FA.z<-1||FA.z>1)return;let P=$.clone().add(z).applyMatrix4(p),oA=(P.x-FA.x)*(i/s),G=P.y-FA.y,eA=Math.hypot(oA,G)||1;oA/=eA,G/=eA;let vA=x.clone().multiplyScalar(oA).add(f.clone().multiplyScalar(G)).normalize(),hA=new N().crossVectors(vA,new N().crossVectors(x,f)).normalize(),RA=h.clone().sub($).normalize(),jA=1-Math.abs(RA.dot(aA)),he=l("uAlign")===2?1:ie(.2,1,jA)*(1-l("uStreak")),GA=l("uAspect"),se=(Pt,v)=>{let I=$.clone().add(Z.clone().multiplyScalar(Pt*yA)).add(z.clone().multiplyScalar(v*yA*GA)),k=$.clone().add(hA.clone().multiplyScalar(Pt*yA)).add(vA.clone().multiplyScalar(v*yA*GA));return U(I.lerp(k,he))},de=U($),Wt=se(1,0),Et=se(-1,0),Te=se(0,1),Ye=se(0,-1),Me=[(Wt.x-Et.x)/2,(Wt.y-Et.y)/2,(Te.x-Ye.x)/2,(Te.y-Ye.y)/2],lt=Math.max(Math.hypot(Me[0],Me[1]),Math.hypot(Me[2],Me[3]));if(lt<.15||de.x<-lt*3||de.x>i+lt*3||de.y<-lt*3||de.y>s+lt*3||SA>.985)return;let et=1;a?tA.lerp(qA(de.x,de.y),SA):et=1-SA,tA.r=Math.min(tA.r,1),tA.g=Math.min(tA.g,1),tA.b=Math.min(tA.b,1);let Xt=l("uShapeRot"),ct=Math.cos(Xt),$e=Math.sin(Xt),Tt=l("uPointSign"),Ge=[ct/1.415,-$e/1.415*Tt,$e/1.415,ct/1.415*Tt],sn=[Me[0]*Ge[0]+Me[2]*Ge[2],Me[1]*Ge[0]+Me[3]*Ge[2],Me[0]*Ge[1]+Me[2]*Ge[3],Me[1]*Ge[1]+Me[3]*Ge[3]];(TA?W:L).push({z:de.z,s:`<use href="#d" transform="matrix(${sn.map(Pt=>Pt.toFixed(3)).join(" ")} ${de.x.toFixed(2)} ${de.y.toFixed(2)})" fill="${ac(tA)}"${et<.995?` fill-opacity="${et.toFixed(3)}"`:""}/>`})},H=()=>{let $=l("uLat0"),z=l("uLon0"),Z=l("uRoll"),aA=l("uGR"),yA=Math.cos(Z),tA=Math.sin(Z),SA=(hA,RA)=>{let jA=RA-z,he=Math.cos(hA)*Math.sin(jA),GA=Math.cos($)*Math.sin(hA)-Math.sin($)*Math.cos(hA)*Math.cos(jA),se=Math.sin($)*Math.sin(hA)+Math.cos($)*Math.cos(hA)*Math.cos(jA);return new N(yA*he-tA*GA,tA*he+yA*GA,se)},{geo:TA,land:FA,rnd:P,n:oA}=o,G=l("uOceanCol"),eA=l("uArc"),vA=h.length()-aA;for(let hA=0;hA<oA;hA++){let RA=TA[hA*2],jA=TA[hA*2+1],he=FA[hA],GA=[P[hA*4],P[hA*4+1],P[hA*4+2],P[hA*4+3]],se=SA(RA,jA),de=SA(RA,jA+.01).sub(SA(RA,jA-.01)).normalize(),Wt=new N().crossVectors(se,de).normalize(),Et=lA(Math.cos(RA)*Math.cos(jA)*l("uWarpAng"),Math.sin(RA)*l("uWarpAng"),Math.cos(RA)*Math.sin(jA)*l("uWarpAng")),Te=se.clone().multiplyScalar(aA*(1+l("uWarp")*Et)),Ye=se,Me=l("uAlign")===1?Wt:de,lt=new N().crossVectors(Ye,Me).normalize(),et=1;if(eA<be-.001){let fA=Math.atan2(se.y,se.x),wA=((fA-l("uArcStart")+Math.PI)%be+be)%be-Math.PI;et*=1-ie(eA*.5-l("uArcFeather"),eA*.5+1e-4,Math.abs(wA))}let Xt=Te.clone().applyMatrix4(p);if(l("uScrOn")===1){let fA=Xt.x*(i/s)*.5,wA=Xt.y*.5,PA=l("uScrAngle"),zA=fA*Math.cos(PA)+wA*Math.sin(PA);et*=ie(l("uScrPos")-l("uScrSoft"),l("uScrPos")+l("uScrSoft"),zA)}let ct=h.clone().sub(Te).normalize(),$e=ct.dot(Ye),Tt=Math.min(1,Math.abs($e)),Ge=(l("uOceanOp")+(l("uLandOp")-l("uOceanOp"))*he)*(1-l("uLimbOp")*(1-Tt))*(l("uBack")+(1-l("uBack"))*ie(-.04,.04,$e)),sn=1+l("uShimmer")*Math.sin(be*(Y*l("uShimCycles")+GA[2])),Pt=(1+l("uSizeVar")*(GA[1]*2-1))*sn*et*(l("uOceanSize")+(1-l("uOceanSize"))*he)*(1+(Tt-1)*l("uLimbSize"));Ge<.004&&(Pt=0);let v=.5*l("uDotSize")*(l("uCell")*aA)*Math.max(Pt,0)*1.415;if(v<=0)continue;let I,k=l("uColorMode");if(k===0){let fA=0;for(let wA=0;wA<6;wA++)wA<EA&&GA[3]>gA[wA]&&(fA=wA+1);I=MA[Math.min(fA,EA-1)].clone()}else if(k===1){let fA=Math.min(1,Math.max(0,RA/Math.PI+.5))*(EA-1),wA=Math.floor(fA);I=MA[wA].clone().lerp(MA[Math.min(wA+1,EA-1)],ie(0,1,fA-wA))}else{let fA=Math.floor((jA/be+.5)*l("uArms"));I=MA[(fA%EA+EA)%EA].clone()}he||(I=G.clone()),I.multiplyScalar(l("uIntensity"));let V=Te.distanceTo(h),F=Math.max(1-Ge,l("uDepthFog")*Math.min(1,Math.max(0,(V-vA)/(2*aA)))),uA=v/Math.max(V,.001)*l("uPxScale");F=Math.max(F,1-ie(l("uMinPx")*.35,l("uMinPx"),uA)),J(Te,Me,lt,Ye,v,I,F,$e<0)}};if(c)H();else for(let $=0;$<E;$++)for(let z=0;z<b;z++){let Z=$%y,aA=[0,1,2,3].map(v=>le(Z*7+v,z*13+v*101,m)),yA=(($+YA)%E+E)%E,tA=yA/E,SA=q(tA),TA=$%2,FA=(z+UA*.5*TA+(aA[0]-.5)*ce)/b*be+$A,P=FA+w*be*tA,{P:oA,rad:G,r:eA}=_A(tA,FA),vA=lA(Math.cos(P)*l("uWarpAng"),Math.sin(P)*l("uWarpAng"),SA*l("uWarpLen")),hA=rA(SA);oA=hA.clone().add(oA.clone().sub(hA).multiplyScalar(1+l("uWarp")*vA));let RA=l("uSwayFreq"),jA=[lA(SA*RA,11.3,2.7),lA(SA*RA,-5.1,8.9)];oA.x+=jA[0]*l("uSway")*M*.15*SA,oA.y+=jA[1]*l("uSway")*M*.15*SA,eA*=G.length()*(1+l("uWarp")*vA);let he=.004,GA=_A(tA+he,FA).P.sub(_A(tA-he,FA).P).normalize(),se=G.clone().normalize(),de=GA,Wt=new N().crossVectors(se,GA).normalize();if(l("uAlign")===1){let v=rA(SA+.002).sub(rA(SA-.002)).normalize();de=v.sub(se.clone().multiplyScalar(v.dot(se))).normalize(),Wt=new N().crossVectors(se,de).normalize()}let Et=1,Te=l("uArc");if(Te<be-.001){let v=((P-l("uArcStart")+Math.PI)%be+be)%be-Math.PI;Et*=1-ie(Te*.5-l("uArcFeather"),Te*.5+1e-4,Math.abs(v))}let Ye=oA.clone().applyMatrix4(p);if(l("uScrOn")===1){let v=Ye.x*(i/s)*.5,I=Ye.y*.5,k=l("uScrAngle"),V=v*Math.cos(k)+I*Math.sin(k);Et*=ie(l("uScrPos")-l("uScrSoft"),l("uScrPos")+l("uScrSoft"),V)}let Me=ie(0,l("uMouthFade")+1e-4,tA),lt=1-ie(1-l("uFarFade")-1e-4,1,tA),et=1+l("uShimmer")*Math.sin(be*(Y*l("uShimCycles")+aA[2])),Xt=(1+l("uSizeVar")*(aA[1]*2-1))*et*Me*(.35+.65*lt)*Et,ct=.5*l("uDotSize")*(be*eA/b)*Math.max(Xt,0)*1.415;if(ct<=0||Ye.z<-1||Ye.z>1)continue;let $e,Tt=l("uColorMode");if(Tt===0){let v=0;for(let I=0;I<6;I++)I<EA&&aA[3]>gA[I]&&(v=I+1);$e=MA[Math.min(v,EA-1)].clone()}else if(Tt===1){let v=Math.min(1,Math.max(0,tA))*(EA-1),I=Math.floor(v);$e=MA[I].clone().lerp(MA[Math.min(I+1,EA-1)],ie(0,1,v-I))}else{let v=Math.floor(z/b*l("uArms"));$e=MA[(v%EA+EA)%EA].clone()}$e.multiplyScalar(l("uIntensity"));let Ge=oA.distanceTo(h),sn=Math.max(1-lt,l("uDepthFog")*ie(0,M*1.3,Ge)),Pt=ct/Math.max(Ge,.001)*l("uPxScale");sn=Math.max(sn,1-ie(l("uMinPx")*.35,l("uMinPx"),Pt)),J(oA,de,Wt,se,ct,$e,sn,!1)}L.sort(($,z)=>z.z-$.z),W.sort(($,z)=>z.z-$.z);let cA="";if(c){let $=l("uGR"),z=h.length(),aA=h.clone().normalize().clone().multiplyScalar($*$/z),yA=$*Math.sqrt(Math.max(0,1-$*$/(z*z))),tA=U(aA),SA=U(aA.clone().add(x.clone().multiplyScalar(yA))),TA=Math.hypot(SA.x-tA.x,SA.y-tA.y),FA=Math.max(0,n.gFill),P=Math.max(0,n.gRim),oA=Math.max(0,n.gRimW)*TA,G=x,eA=f;cA=`<defs><radialGradient id="gfill" gradientUnits="userSpaceOnUse" cx="${(tA.x+.212*TA).toFixed(1)}" cy="${(tA.y-.151*TA).toFixed(1)}" r="${(1.5*TA).toFixed(1)}"><stop offset="0" stop-color="#0D3B7A" stop-opacity="${Math.min(1,.55*FA).toFixed(3)}"/><stop offset="0.7" stop-color="#082A5C" stop-opacity="${Math.min(1,.35*FA).toFixed(3)}"/><stop offset="1" stop-color="#041634" stop-opacity="${Math.min(1,.15*FA).toFixed(3)}"/></radialGradient>
<linearGradient id="grim" gradientUnits="userSpaceOnUse" x1="${(tA.x-.976*TA).toFixed(1)}" y1="${(tA.y+.222*TA).toFixed(1)}" x2="${(tA.x+.976*TA).toFixed(1)}" y2="${(tA.y-.222*TA).toFixed(1)}"><stop offset="0" stop-color="#6FC8FF" stop-opacity="${Math.min(1,.2*P).toFixed(3)}"/><stop offset="1" stop-color="#9FDCFF" stop-opacity="${Math.min(1,.8*P).toFixed(3)}"/></linearGradient></defs>
<circle id="globe-fill" cx="${tA.x.toFixed(2)}" cy="${tA.y.toFixed(2)}" r="${TA.toFixed(2)}" fill="url(#gfill)"/>`+(P>0&&oA>0?`
<circle id="globe-rim" cx="${tA.x.toFixed(2)}" cy="${tA.y.toFixed(2)}" r="${(TA-oA/2).toFixed(2)}" fill="none" stroke="url(#grim)" stroke-width="${oA.toFixed(2)}"/>`:"")}let sA;n.shape==="custom"&&r?sA=r.svg?`<g transform="scale(1,-1)"><svg x="-1" y="-1" width="2" height="2" viewBox="${gx(r.viewBox)}" preserveAspectRatio="xMidYMid meet" overflow="visible">${n.keepTex?r.svg:r.svg.replace(/\sfill="(?!none)[^"]*"/gi,"").replace(/fill:\s*(?!none)[^;"]+;?/gi,"")}</svg></g>`:`<g transform="scale(1,-1)"><image x="-1" y="-1" width="2" height="2" href="${r.png}"/></g>`:sA=Su(n.shape)||Su("circle");let dA="";if(a){let $=ac(BA),z=ac(VA);if(ne===0)dA=`<rect width="${i}" height="${s}" fill="${$}"/>`;else if(ne===1){let Z=l("uBgAngle"),aA=i/s,yA=.5*(Math.abs(Math.cos(Z))*aA+Math.abs(Math.sin(Z))),tA=Math.cos(Z)*yA,SA=Math.sin(Z)*yA;dA=`<defs><linearGradient id="bg" gradientUnits="userSpaceOnUse" x1="${(i/2-tA*s).toFixed(1)}" y1="${(s/2+SA*s).toFixed(1)}" x2="${(i/2+tA*s).toFixed(1)}" y2="${(s/2-SA*s).toFixed(1)}"><stop offset="0" stop-color="${$}"/><stop offset="1" stop-color="${z}"/></linearGradient></defs><rect width="${i}" height="${s}" fill="url(#bg)"/>`}else{let Z=l("uBgCenter");dA=`<defs><radialGradient id="bg" gradientUnits="userSpaceOnUse" cx="${(Z.x*i).toFixed(1)}" cy="${((1-Z.y)*s).toFixed(1)}" r="${(l("uBgSpread")*s).toFixed(1)}"><stop offset="0" stop-color="${$}"/><stop offset="1" stop-color="${z}"/></radialGradient></defs><rect width="${i}" height="${s}" fill="url(#bg)"/>`}}return{count:L.length+W.length,svg:`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${i}" height="${s}" viewBox="0 0 ${i} ${s}">
<!-- Tunnel backdrop generator: ${L.length} dots. Glow and grain are raster effects and are not included. -->
<defs><g id="d">${sA}</g></defs>
${dA}
${W.length?`<g id="far-side">
${W.map($=>$.s).join(`
`)}
</g>
`:""}${cA}
<g id="dots">
${L.map($=>$.s).join(`
`)}
</g>
</svg>`}}var Tu=`
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
float mod289(float x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+10.)*x);}
float permute(float x){return mod289(((x*34.)+10.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float taylorInvSqrt(float r){return 1.79284291400159-0.85373472095314*r;}
vec4 grad4(float j, vec4 ip){
  const vec4 ones=vec4(1.,1.,1.,-1.); vec4 p,s;
  p.xyz=floor(fract(vec3(j)*ip.xyz)*7.)*ip.z-1.;
  p.w=1.5-dot(abs(p.xyz),ones.xyz);
  s=vec4(lessThan(p,vec4(0.)));
  p.xyz=p.xyz+(s.xyz*2.-1.)*s.www; return p;}
#define F4 0.309016994374947451
float snoise(vec4 v){
  const vec4 C=vec4(0.138196601125011,0.276393202250021,0.414589803375032,-0.447213595499958);
  vec4 i=floor(v+dot(v,vec4(F4))); vec4 x0=v-i+dot(i,C.xxxx);
  vec4 i0; vec3 isX=step(x0.yzw,x0.xxx); vec3 isYZ=step(x0.zww,x0.yyz);
  i0.x=isX.x+isX.y+isX.z; i0.yzw=1.-isX;
  i0.y+=isYZ.x+isYZ.y; i0.zw+=1.-isYZ.xy; i0.z+=isYZ.z; i0.w+=1.-isYZ.z;
  vec4 i3=clamp(i0,0.,1.); vec4 i2=clamp(i0-1.,0.,1.); vec4 i1=clamp(i0-2.,0.,1.);
  vec4 x1=x0-i1+C.xxxx; vec4 x2=x0-i2+C.yyyy; vec4 x3=x0-i3+C.zzzz; vec4 x4=x0+C.wwww;
  i=mod289(i);
  float j0=permute(permute(permute(permute(i.w)+i.z)+i.y)+i.x);
  vec4 j1=permute(permute(permute(permute(i.w+vec4(i1.w,i2.w,i3.w,1.))+i.z+vec4(i1.z,i2.z,i3.z,1.))+i.y+vec4(i1.y,i2.y,i3.y,1.))+i.x+vec4(i1.x,i2.x,i3.x,1.));
  vec4 ip=vec4(1./294.,1./49.,1./7.,0.);
  vec4 p0=grad4(j0,ip); vec4 p1=grad4(j1.x,ip); vec4 p2=grad4(j1.y,ip); vec4 p3=grad4(j1.z,ip); vec4 p4=grad4(j1.w,ip);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x; p1*=norm.y; p2*=norm.z; p3*=norm.w; p4*=taylorInvSqrt(dot(p4,p4));
  vec3 m0=max(0.6-vec3(dot(x0,x0),dot(x1,x1),dot(x2,x2)),0.);
  vec2 m1=max(0.6-vec2(dot(x3,x3),dot(x4,x4)),0.);
  m0=m0*m0; m1=m1*m1;
  return 49.*(dot(m0*m0,vec3(dot(p0,x0),dot(p1,x1),dot(p2,x2)))+dot(m1*m1,vec2(dot(p3,x3),dot(p4,x4))));}
`,Pu=`
uniform int uBgMode; uniform vec3 uBgA; uniform vec3 uBgB; uniform float uBgAngle;
uniform vec2 uBgCenter; uniform float uBgSpread; uniform vec2 uRes;
vec3 bgAt(vec2 fc){
  vec2 p=fc/uRes; float asp=uRes.x/uRes.y; float t=0.;
  if(uBgMode==1){
    vec2 d=vec2(cos(uBgAngle),sin(uBgAngle)); vec2 q=(p-.5)*vec2(asp,1.);
    float e=.5*(abs(d.x)*asp+abs(d.y)); t=clamp(dot(q,d)/(2.*e)+.5,0.,1.);
  } else if(uBgMode==2){
    vec2 q=(p-uBgCenter)*vec2(asp,1.); t=clamp(length(q)/max(uBgSpread,.01),0.,1.);
  }
  t=t*t*(3.-2.*t);
  return mix(uBgA,uBgB,t);
}
`,Cu=`
void main(){ gl_Position=vec4(position.xy,0.,1.); }`,Du=Pu+`
void main(){ gl_FragColor=vec4(bgAt(gl_FragCoord.xy),1.);
#include <colorspace_fragment>
}`,Ru=Tu+`
#define TAU 6.283185307179586
attribute vec2 aIdx; attribute vec4 aRand;
uniform sampler2D uLut; uniform float uConformal, uPxScale, uMinPx;
uniform float uPointSign;
uniform int uAlign, uScrOn, uGrowMode; uniform float uArc, uArcStart, uArcFeather, uScrAngle, uScrPos, uScrSoft, uStreak, uGrow, uGrowSpread, uScatter; uniform vec2 uRes;
uniform float uRings, uPerRing, uLen, uRM, uRT, uFlare, uCurve, uTwist, uSpin, uStagger, uJitter;
uniform vec2 uBend;
uniform int uProfile, uSection, uPath; uniform float uRibAmp, uRibFreq, uRibPhase, uSides, uSecAmt, uSecRot, uSecTwist, uSquash, uPathFreq;
uniform float uFlow, uPhase;
uniform float uNW, uNWL, uNK, uNNorm, uWarp, uWarpAng, uWarpLen, uSway, uSwayFreq;
uniform float uDotSize, uAspect, uSizeVar, uShimmer, uShimCycles, uMouthFade, uFarFade, uDepthFog, uShapeRot;
uniform int uFacing, uColorMode, uPalN; uniform float uArms, uIntensity;
uniform vec3 uPal[6]; uniform float uCum[6];
varying vec2 vUv; varying vec3 vColor; varying float vFog;

float loopNoise(vec3 p){
  float a=snoise(vec4(p,uNW)); float b=snoise(vec4(p,uNW-uNWL));
  return (a*(1.-uNK)+b*uNK)*uNNorm;
}
float radiusAt(float u){
  u=clamp(u,0.,1.); float d=uRM-uRT, r;
  if(uProfile==0) r=uRT+d*exp(-u*uFlare);                                   // funnel
  else if(uProfile==1) r=uRT+d*(exp(-u*uFlare)+exp(-(1.-u)*uFlare));        // wormhole, flared at both ends
  else if(uProfile==2) r=uRM;                                               // straight tube
  else if(uProfile==3) r=mix(uRM,uRT,u);                                    // cone
  else if(uProfile==4) r=uRT+d*pow(sin(3.14159265*u),max(uFlare*.25,.05)); // bulb
  else r=uRT+d*pow(1.-u,max(uFlare*.5,.1));                                 // trumpet
  return max(r*(1.+uRibAmp*sin(TAU*uRibFreq*u-uRibPhase)),.01);
}
float sectionAt(float a){
  if(uSection==1){ float n=max(uSides,3.), k=3.14159265/n; float m=mod(a,2.*k)-k; return mix(1.,cos(k)/cos(m),uSecAmt); }
  if(uSection==2) return 1.+.5*uSecAmt*cos(uSides*a);
  return 1.;
}
vec3 pathAt(float u){
  float s=u*uLen;
  if(uPath==1) return vec3(uBend.x*uLen*.25*sin(TAU*uPathFreq*u),uBend.y*uLen*.25*sin(TAU*uPathFreq*u+1.5708),-s);
  if(uPath==2){ float th=TAU*uPathFreq*u, A=uBend.x*uLen*.2*u; return vec3(A*cos(th),A*sin(th)+uBend.y*uLen*u*u,-s); }
  return vec3(uBend.x*uLen*u*u,uBend.y*uLen*u*u,-s);
}
float lutAt(float x){ float f=clamp(x,0.,1.)*511.; int i=int(floor(f)); float a=texelFetch(uLut,ivec2(i,0),0).r; float b=texelFetch(uLut,ivec2(min(i+1,511),0),0).r; return mix(a,b,fract(f)); }
vec3 pal(int i){ vec3 c=uPal[0]; for(int k=1;k<6;k++){ if(k==i) c=uPal[k]; } return c; }

// Point on the tunnel wall for a dot at depth sNx (0 mouth..1 far) and lattice angle base, without noise.
vec3 surf(float sNx, float base, out vec3 radOut, out float rOut){
  float u=mix(pow(clamp(sNx,0.,1.),uCurve),lutAt(sNx),uConformal);
  float ang=base+uTwist*TAU*sNx;
  float r=radiusAt(u)*sectionAt(ang+uSecRot-uSecTwist*TAU*u);
  vec3 c=pathAt(u);
  vec3 T=normalize(pathAt(u+.002)-pathAt(u-.002));
  vec3 up=abs(T.y)>.95?vec3(1.,0.,0.):vec3(0.,1.,0.);
  vec3 X=normalize(cross(up,T)); vec3 Y=cross(T,X);
  radOut=cos(ang)*X*(1.+uSquash)+sin(ang)*Y*(1.-uSquash);
  rOut=r;
  return c+r*radOut;
}
float hash12(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }

void main(){
  float ring=mod(aIdx.x+uFlow,uRings);
  float sN=ring/uRings;
  float u=mix(pow(sN,uCurve),lutAt(sN),uConformal);
  float par=mod(aIdx.x,2.);
  float base=(aIdx.y+uStagger*.5*par+(aRand.x-.5)*uJitter)/uPerRing*TAU+uSpin;
  float ang=base+uTwist*TAU*sN;

  vec3 rad; float r;
  vec3 P=surf(sN,base,rad,r);
  // organic warp and body sway on top of the clean surface
  float wn=loopNoise(vec3(cos(ang)*uWarpAng,sin(ang)*uWarpAng,u*uWarpLen));
  vec3 cpt=pathAt(u);
  P=cpt+(P-cpt)*(1.+uWarp*wn);
  vec2 sw=vec2(loopNoise(vec3(u*uSwayFreq,11.3,2.7)),loopNoise(vec3(u*uSwayFreq,-5.1,8.9)));
  P.xy+=sw*uSway*uLen*.15*u;
  r*=length(rad)*(1.+uWarp*wn);

  // directions on the wall: along the spiral line the dot travels (towards the hole), and across it
  vec3 ra,rb; float q1,q2; float e=.004;
  vec3 lineDir=normalize(surf(sN+e,base,ra,q1)-surf(sN-e,base,rb,q2));
  vec3 nrm=normalize(rad);
  vec3 tA=normalize(cross(nrm,lineDir));
  vec3 dir=lineDir, side=tA;
  if(uAlign==1){ vec3 T0=normalize(pathAt(u+.002)-pathAt(u-.002)); dir=normalize(T0-nrm*dot(T0,nrm)); side=normalize(cross(nrm,dir)); }

  // visibility: open arc around the tunnel, and a soft fade across the screen
  float m=1.;
  if(uArc<TAU-1e-3){
    float d=mod(ang-uArcStart+3.14159265,TAU)-3.14159265;
    m*=1.-smoothstep(uArc*.5-uArcFeather,uArc*.5+1e-4,abs(d));
  }
  vec4 clip0=projectionMatrix*viewMatrix*vec4(P,1.);
  vec2 ndc=clip0.xy/max(clip0.w,1e-4);
  if(uScrOn==1){
    vec2 sp=ndc*vec2(uRes.x/uRes.y,1.)*.5;
    float coord=dot(sp,vec2(cos(uScrAngle),sin(uScrAngle)));
    m*=smoothstep(uScrPos-uScrSoft,uScrPos+uScrSoft,coord);
  }

  // build-in / dissolve: each dot flies in from a scattered spot and grows from nothing
  float delay=uGrowMode==0?sN:uGrowMode==1?1.-sN:aRand.z;
  delay=mix(delay,aRand.y,.25);
  float gl=clamp((uGrow*(1.+uGrowSpread)-delay*uGrowSpread),0.,1.);
  gl=gl*gl*(3.-2.*gl);
  vec3 scat=normalize(vec3(hash12(aIdx+3.1)-.5,hash12(aIdx+7.7)-.5,hash12(aIdx+1.3)-.5)+1e-4)*uScatter*r*(.5+aRand.x);
  P+=scat*(1.-gl)+nrm*(1.-gl)*uScatter*r*.5;

  float fadeM=smoothstep(0.,uMouthFade+1e-4,sN);
  float fadeF=1.-smoothstep(1.-uFarFade-1e-4,1.,sN);
  float shim=1.+uShimmer*sin(TAU*(uPhase*uShimCycles+aRand.z));
  float sz=(1.+uSizeVar*(aRand.y*2.-1.))*shim*fadeM*mix(.35,1.,fadeF)*m*gl;
  float h=.5*uDotSize*(TAU*r/uPerRing)*max(sz,0.)*1.415;

  float cs=cos(uShapeRot), sn=sin(uShapeRot);
  vUv=mat2(cs,sn,-sn,cs)*(position.xy*1.415)*vec2(1.,uPointSign);
  vec2 k=position.xy*h;
  vec3 camR=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
  vec3 camU=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  // billboard that still points along the line on screen
  vec4 c1=projectionMatrix*viewMatrix*vec4(P+dir,1.);
  vec2 sd=c1.xy/max(c1.w,1e-4)-ndc; sd.x*=uRes.x/uRes.y;
  sd=length(sd)>1e-6?normalize(sd):vec2(0.,1.);
  vec3 bUp=normalize(camR*sd.x+camU*sd.y), bSide=normalize(cross(bUp,cross(camR,camU)));
  vec3 wSurf=P+side*k.x+dir*k.y*uAspect;
  vec3 wBill=P+bSide*k.x+bUp*k.y*uAspect;
  vec3 view=normalize(cameraPosition-P);
  float graze=1.-abs(dot(view,nrm));                       // 1 when the wall is seen edge-on
  float f=uAlign==2?1.:smoothstep(.2,1.,graze)*(1.-uStreak); // streak 1 = full perspective stretch, 0 = never stretched
  gl_Position=projectionMatrix*viewMatrix*vec4(mix(wSurf,wBill,f),1.);

  int idx=0;
  if(uColorMode==0){ for(int i=0;i<6;i++){ if(i<uPalN && aRand.w>uCum[i]) idx=i+1; } idx=min(idx,uPalN-1); vColor=pal(idx); }
  else if(uColorMode==1){ float f=clamp(sN,0.,1.)*float(uPalN-1); int a=int(floor(f)); vColor=mix(pal(a),pal(min(a+1,uPalN-1)),smoothstep(0.,1.,fract(f))); }
  else { float b=floor(aIdx.y/uPerRing*uArms); idx=int(mod(b,float(uPalN))); vColor=pal(idx); }
  vColor*=uIntensity;
  float dist=length(P-cameraPosition);
  vFog=max(1.-fadeF,uDepthFog*smoothstep(0.,uLen*1.3,dist));
  float px=h/max(dist,1e-3)*uPxScale; // projected half-size in pixels: fade sub-pixel dots instead of letting them shimmer
  vFog=max(vFog,1.-smoothstep(uMinPx*.35,uMinPx,px));
}`,oc=Pu+`
uniform int uShape, uTransparent, uKeepTex; uniform sampler2D uTex;
varying vec2 vUv; varying vec3 vColor; varying float vFog;
float sdBox(vec2 p, vec2 b){ vec2 d=abs(p)-b; return length(max(d,0.))+min(max(d.x,d.y),0.); }
float sdTri(vec2 p){ const float k=1.7320508; p.x=abs(p.x)-1.; p.y=p.y+1./k;
  if(p.x+k*p.y>0.) p=vec2(p.x-k*p.y,-k*p.x-p.y)/2.; p.x-=clamp(p.x,-2.,0.); return -length(p)*sign(p.y); }
float sdStar(vec2 p, float r, float rf){ const vec2 k1=vec2(.809016994375,-.587785252292); const vec2 k2=vec2(-k1.x,k1.y);
  p.x=abs(p.x); p-=2.*max(dot(k1,p),0.)*k1; p-=2.*max(dot(k2,p),0.)*k2; p.x=abs(p.x); p.y-=r;
  vec2 ba=rf*vec2(-k1.y,k1.x)-vec2(0,1); float h=clamp(dot(p,ba)/dot(ba,ba),0.,r);
  return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y); }
void main(){
  vec2 p=vUv; float m; vec4 tex=vec4(1.);
  if(uShape==7){
    vec2 q=p*.5+.5;
    if(q.x<0.||q.x>1.||q.y<0.||q.y>1.) discard;
    tex=texture2D(uTex,q); m=tex.a;
  } else {
    float d;
    if(uShape==0) d=length(p)-1.;
    else if(uShape==1) d=sdTri(p*1.15)/1.15;
    else if(uShape==2) d=sdBox(p,vec2(.82));
    else if(uShape==3) d=(abs(p.x)+abs(p.y)-1.)*.7071;
    else if(uShape==4) d=abs(length(p)-.74)-.24;
    else if(uShape==5) d=min(sdBox(p,vec2(1.,.26)),sdBox(p,vec2(.26,1.)));
    else d=sdStar(p,1.,.45);
    float aa=fwidth(d)*.75;
    m=1.-smoothstep(-aa,aa,d);
  }
  if(m<.004) discard;
  vec3 col=uKeepTex==1&&uShape==7 ? tex.rgb : vColor;
  float a=m;
  if(uTransparent==1) a*=1.-vFog; else col=mix(col,bgAt(gl_FragCoord.xy),vFog);
  gl_FragColor=vec4(col,a);
#include <colorspace_fragment>
}`,Iu={uniforms:{tDiffuse:{value:null},uGrain:{value:0},uVig:{value:0},uSeed:{value:0},uRes:{value:null},uScale:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
uniform sampler2D tDiffuse; uniform float uGrain, uVig, uSeed, uScale; uniform vec2 uRes; varying vec2 vUv;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
void main(){
  vec4 c=texture2D(tDiffuse,vUv);
  vec2 q=(vUv-.5)*vec2(uRes.x/uRes.y,1.);
  c.rgb*=1.-uVig*smoothstep(.35,1.25,length(q));
  vec2 cell=floor(gl_FragCoord.xy/uScale);
  float n=h(cell+uSeed)-.5;
  c.rgb+=n*uGrain*.18;
  c.rgb+=(h(gl_FragCoord.xy+uSeed*1.7)-.5)/255.;
  gl_FragColor=c;
}`},Lu=Tu+`
#define TAU 6.283185307179586
attribute vec2 aGeo; attribute vec4 aRand; attribute float aLand;
uniform float uPxScale, uMinPx, uPointSign;
uniform int uAlign, uScrOn, uGrowMode; uniform float uArc, uArcStart, uArcFeather, uScrAngle, uScrPos, uScrSoft, uStreak, uGrow, uGrowSpread, uScatter; uniform vec2 uRes;
uniform float uLat0, uLon0, uRoll, uGR, uCell, uOceanSize, uLandOp, uOceanOp, uLimbOp, uLimbSize, uBack; uniform vec3 uOceanCol;
uniform float uPhase;
uniform float uNW, uNWL, uNK, uNNorm, uWarp, uWarpAng;
uniform float uDotSize, uAspect, uSizeVar, uShimmer, uShimCycles, uDepthFog, uShapeRot;
uniform int uColorMode, uPalN; uniform float uArms, uIntensity;
uniform vec3 uPal[6]; uniform float uCum[6];
varying vec2 vUv; varying vec3 vColor; varying float vFog;
float loopNoise(vec3 p){ float a=snoise(vec4(p,uNW)); float b=snoise(vec4(p,uNW-uNWL)); return (a*(1.-uNK)+b*uNK)*uNNorm; }
vec3 pal(int i){ vec3 c=uPal[0]; for(int k=1;k<6;k++){ if(k==i) c=uPal[k]; } return c; }
float hash12(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
// orthographic-style globe orientation: (uLat0, uLon0) faces the camera, then roll on screen
vec3 geo(float la, float lo){
  float dl=lo-uLon0;
  vec3 v=vec3(cos(la)*sin(dl), cos(uLat0)*sin(la)-sin(uLat0)*cos(la)*cos(dl), sin(uLat0)*sin(la)+cos(uLat0)*cos(la)*cos(dl));
  float c=cos(uRoll), s=sin(uRoll); return vec3(c*v.x-s*v.y, s*v.x+c*v.y, v.z);
}
void main(){
  float la=aGeo.x, lo=aGeo.y;
  vec3 n0=geo(la,lo);
  vec3 east=normalize(geo(la,lo+.01)-geo(la,lo-.01));
  vec3 north=normalize(cross(n0,east));
  vec3 E=vec3(cos(la)*cos(lo),sin(la),cos(la)*sin(lo));
  float wn=loopNoise(E*uWarpAng);
  float R=uGR*(1.+uWarp*wn);
  vec3 P=n0*R, nrm=n0;
  vec3 dir=uAlign==1?north:east, side=normalize(cross(nrm,dir));

  float m=1.;
  if(uArc<TAU-1e-3){ float ang=atan(n0.y,n0.x); float d=mod(ang-uArcStart+3.14159265,TAU)-3.14159265; m*=1.-smoothstep(uArc*.5-uArcFeather,uArc*.5+1e-4,abs(d)); }
  vec4 clip0=projectionMatrix*viewMatrix*vec4(P,1.);
  vec2 ndc=clip0.xy/max(clip0.w,1e-4);
  if(uScrOn==1){ vec2 sp=ndc*vec2(uRes.x/uRes.y,1.)*.5; float coord=dot(sp,vec2(cos(uScrAngle),sin(uScrAngle))); m*=smoothstep(uScrPos-uScrSoft,uScrPos+uScrSoft,coord); }

  float delay=uGrowMode==0?(1.-n0.z)*.5:uGrowMode==1?(1.+n0.z)*.5:aRand.z;
  delay=mix(delay,aRand.y,.25);
  float gl=clamp((uGrow*(1.+uGrowSpread)-delay*uGrowSpread),0.,1.);
  gl=gl*gl*(3.-2.*gl);
  vec2 id=aGeo*57.3;
  vec3 scat=normalize(vec3(hash12(id+3.1)-.5,hash12(id+7.7)-.5,hash12(id+1.3)-.5)+1e-4)*uScatter*uGR*.25*(.5+aRand.x);
  P+=scat*(1.-gl)+nrm*(1.-gl)*uScatter*uGR*.15;

  vec3 view=normalize(cameraPosition-P);
  float f=dot(view,nrm), af=clamp(abs(f),0.,1.);
  float op=mix(uOceanOp,uLandOp,aLand)*(1.-uLimbOp*(1.-af))*mix(uBack,1.,smoothstep(-.04,.04,f));
  float shim=1.+uShimmer*sin(TAU*(uPhase*uShimCycles+aRand.z));
  float sz=(1.+uSizeVar*(aRand.y*2.-1.))*shim*m*gl*mix(uOceanSize,1.,aLand)*mix(1.,af,uLimbSize);
  if(op<.004) sz=0.;
  float h=.5*uDotSize*(uCell*uGR)*max(sz,0.)*1.415;

  float cs=cos(uShapeRot), sn=sin(uShapeRot);
  vUv=mat2(cs,sn,-sn,cs)*(position.xy*1.415)*vec2(1.,uPointSign);
  vec2 k=position.xy*h;
  vec3 camR=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
  vec3 camU=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
  vec4 c1=projectionMatrix*viewMatrix*vec4(P+dir,1.);
  vec2 sd=c1.xy/max(c1.w,1e-4)-ndc; sd.x*=uRes.x/uRes.y;
  sd=length(sd)>1e-6?normalize(sd):vec2(0.,1.);
  vec3 bUp=normalize(camR*sd.x+camU*sd.y), bSide=normalize(cross(bUp,cross(camR,camU)));
  vec3 wSurf=P+side*k.x+dir*k.y*uAspect;
  vec3 wBill=P+bSide*k.x+bUp*k.y*uAspect;
  float graze=1.-af;
  float fb=uAlign==2?1.:smoothstep(.2,1.,graze)*(1.-uStreak);
  gl_Position=projectionMatrix*viewMatrix*vec4(mix(wSurf,wBill,fb),1.);

  int idx=0;
  if(uColorMode==0){ for(int i=0;i<6;i++){ if(i<uPalN && aRand.w>uCum[i]) idx=i+1; } idx=min(idx,uPalN-1); vColor=pal(idx); }
  else if(uColorMode==1){ float t=clamp(la/3.14159265+.5,0.,1.)*float(uPalN-1); int a=int(floor(t)); vColor=mix(pal(a),pal(min(a+1,uPalN-1)),smoothstep(0.,1.,fract(t))); }
  else { float b=floor((lo/TAU+.5)*uArms); idx=int(mod(b,float(uPalN))); vColor=pal(idx); }
  vColor=mix(uOceanCol,vColor,aLand)*uIntensity;
  float dist=length(P-cameraPosition), dNear=length(cameraPosition)-uGR;
  vFog=max(1.-op,uDepthFog*clamp((dist-dNear)/(2.*uGR),0.,1.));
  float px=h/max(dist,1e-3)*uPxScale;
  vFog=max(vFog,1.-smoothstep(uMinPx*.35,uMinPx,px));
}`,Uu=`
varying vec3 vN; varying vec3 vV;
void main(){ vN=normalize(normalMatrix*normal); vec4 mv=modelViewMatrix*vec4(position,1.); vV=normalize(-mv.xyz); gl_Position=projectionMatrix*mv; }`,Fu=`
uniform vec3 uF0, uF1, uF2, uR0, uR1; uniform float uFill, uRim, uRimF, uGrow;
varying vec3 vN; varying vec3 vV;
void main(){
  float f=clamp(dot(normalize(vN),normalize(vV)),0.,1.);
  vec2 q=normalize(vN).xy;
  float t=length(q-vec2(.212,.151))/1.5;
  vec3 cF; float aF;
  if(t<.7){ float s=t/.7; cF=mix(uF0,uF1,s); aF=mix(.55,.35,s); } else { float s=clamp((t-.7)/.3,0.,1.); cF=mix(uF1,uF2,s); aF=mix(.35,.15,s); }
  aF*=uFill;
  vec2 ps=vec2(786.44+656.98*q.x,786.48-656.98*q.y);
  vec2 d=vec2(1280.98,-291.874); float tr=clamp(dot(ps-vec2(0.,291.874),d)/dot(d,d),0.,1.);
  float fw=fwidth(f)*1.2;
  float band=1.-smoothstep(uRimF-fw,uRimF+fw,f);
  float aR=band*mix(.2,.8,tr)*min(uRim,1.); vec3 cR=mix(uR0,uR1,tr)*max(uRim,1.);
  float a=aR+aF*(1.-aR);
  vec3 c=(cR*aR+cF*aF*(1.-aR))/max(a,1e-4);
  gl_FragColor=vec4(c,a*uGrow);
#include <colorspace_fragment>
}`;var Nu="AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA//8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP379////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICv////TwMAAAAAAAD4/////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///////38DAAAAAMC///////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD89/////////8HgP/n8D/Q//////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////////x/g///n///P/////////8MfCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////jwHg//////////////////+PB/7/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8gP/v////////H4Dz///////////////////x//8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAGAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/A/78/x//////AP7///////////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQfgP+MPX4AAAAAAAQAAAAA+P8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//wAAYPj///8P8P///////////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwPgDAADADwAAAAAAAAAAAAAA/n8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHj//x3/8/////8A+P//////////////////////AQAAAAAAAAAAAAAAAADYn/8PAAAAAAAAADgAAHADAAAAAAAAAAAAAAAA/v8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABPj//3/+H////z8AAP7/////////////////////eAAAAAAAAAAAAAAAGPDx//8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAj///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD////v/////wAAAP//////////////////////AwAAAAAAAAAAAADwz/MN//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8AAADA//+H////DQAAwP//////////////////////BwAAAAAAAAAAAAAA/+dfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP9/+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAfAAD4/zf8/v//BwDw////////////////////////AAAAAAAAAAAAAACQ////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+/H8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwPAP7/4T/A/8v/////A/j///////////////////////8fAAAAAAAAAAAAAAAAfsw/PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgg38ACMDs////Afz///////////////////////8PBAAAAAAAAAAAAAAAIP4f+AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMP8DAACGAxIAAODw//8DAMD////////////////////////nQAAAAAAAAAAAAAAAwP8H8D8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAP4BgAEAAPAPOOAX//8DAAAY4P////////////////////8/AAAAAAAAAAAAAAAAwP8DuA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/AAAAAAIAAAAAAID//zcAAID/////////////////////////HwAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/QAAAAAAAAPwPAP////8DAAD5//////////////////////8fGAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAAAAAAD4AwAAAAAAAAAAAAAA+P8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8cCAA8ADzIe/D/D/t+n/4AAADg//////////////////////8DCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AwAAAAAAAAAAAAAA/P/v/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8F+A/wP4APg9fwDAPwAAAAAAAADAlwHw////////////////////CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P8/AAAAAAAAAAAAABj4/////78AAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADD/w/4f4D/fwCB/wAAAAAAAAAAAAAA/P//////////////////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/38AAAAAAAAAAAAA+P////////8BAAAAAAAAAAD/+A0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////fwCA/+qD/3/8/w8AAAAAAAAA4P//////////////////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/wAAAAAAAAAAAAD+//////////8BAAAAAAAAAAj/P38IAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgn/v/PxyAP/iH/////x8AAAAAAAAAwP////////////////8/eAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAND/BwAAAAAAAAAAAPD///////////8AAAAAAAAAAID//z74fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8BAAAAAPAP/////w8AAAAAAAAAAP7/////////////////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/AQAAAAAAAAAAgP7//////////w8AAAAAAAAAAAA8gAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAwB8AAAAAAAAAAPgEYAAAAAAAAAAAAPz/////////////////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgfAAAAAAAAAAAAgP///////////zAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/z8PAAAAAAAAAAAIAAAAAAAAAAAAAAAAAPj///////////////95AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4PAAAAAAAAAAAAAP//////////H3AAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//9/AAAAAAAA/YD/HwAHAAAAAAAAAAAAAPD///////////////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8BAAAAAAAAAAAA4Pz/////////44MAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////AQAA8APw/+D/B/gH//wPAAAAAAAAAPD//////////////+M/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwH8AAAAAAAEAAMD///////////8fwP/+fwDAXwYAAAAA/AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA//9/PwCA3wOAP+L/A/7x//s/AAAAAAAAAMD//////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8B8AAAAAwAMAAMD///////////+j/////wDA/38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg///5Hx8G/wDP/+D/AP/4//d4AAAAAAAAAAD///////////////sDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/A8AAAAA8A8gAMf//////////////////////38AAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/z/+/78//wD8/8cHgP/x/wP+AwAAAAAAAMD///////////////MDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AMAAAAA+D9gMID//////////////////////38AAAAA/H8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/w////9//gHA/8MDgP/x/3n/BwAAAAAAAMD//////////////x8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gMAAAAA/D9gwB/4/////////////////////98AAACA///9DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/4f///9//AMA/8MBwP/7////HwAAAAAAAOD3//////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/wMAAAAA/h8+/v/Q/////////////////////z8AAgCA/3/8HwAAAAAAAAAAAAAAwP//////////////////////////wf/5AwAAAPj/4z/gfwAgAAAACMD//////38eAAAAAAAAAAAA8AD5////////////////////////////////////D/D///8/AHDADwAwAAAAAAAAAAAAAAAAAAAAAAD/wAAAAAAAAP////////////8/gP////////8f/v//////////////8/8HAAAAAPj//wfg/x8wAAAAAMD///////93AAAAAAAAAAAAgAf4////////////////////////////////////G+D///8PAMABZAA4AAAAAAAAAAAAAAAAAAAAAAD+AAACAAAAAPD///////////8PAAAAAAAAAAD+3wcAAAAAAAAAAAAAAAD8/////w8AAPw/AP////////8EAAAAAAAA/P///////////vAHAAAAAAAAAAAAAAAAAAAAAODJDQAAAAAAAAAA4P8AAADw/z/8//+X///////////////////////f/////////////wEAAAAAAAAAAAAAAAAAAOj//w8MAAAAAAAAABAAAAAAAPj///8AAPh/APz//7///79/AAAAAAD+/f////////9/L+AGAAAAAAAAAAAAAAAAAAAAAPru/wAAAAAAAAAAAAAAAADA/z/4//+f/////////////////////////////////////w8AAAAAAAAAAAAAAAAAwP//////PwAAAAAAAHAAAADA//////8HAPj/AQD+///4//+fAQAAAADP/////////////w8AAAAAAAAAAAAAAAAAAAAA4P3/fwAAAAAAAAAAAABwAADA/z/+/////////////////////////////////////////w8AAAAAAAAAAAAAAAAA8P////////8DAAAAPvxgAADg//////8fQPB/AABgADDg////AwAAAIB/7P///////////38AAAAAAAAAAAAAAAAAAABw/f//PxAAAAAAAAAAAACACQDw/z/+/////////////////////////////////////////w8AAPD4/x8AAAAAAAAA+P//////////BwDj8v9z/APA/////38A4DP+DwDwHwCh////AQAAAAD8+P///////////wcAAAAAAAAAAAAAAAAAAAD3/////18AAAAAAIAAAAAA/h8A/z/+/////////////////////////////////////////3/8/x/w//8DAAAAAAAA/v//////////P+D///////8AgP//x/8D+A/+DwHw/4AR/v//CQAAAAAA+P///////////wAAAAAAAAAAAAAAAAAAAIj/////////AAAAAOADAAAA/P8B/j88/v///////////////////////////////////////////3/g//8//P////8DAAAAAAAAAAAAAAAgAAAAAAAAeADAjx+/D+AFcPAfAP8/DwAA////////BwAAAAAAAAAAwP////////////////////EAAAAAAAAA8P///x//x//DAwDgB8AfHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAA4P////8BAAAAAAAAAAAAAAAAAAAAAAAAwPl/IP//f/oHMPAHgP//ewAA/P////8fAAAAAAAAAAAA/v///////////////////zEAAAAAAAAAwP//4P9/4wPAAACAAwAHMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7///8DAAAAAAAAAAAAAAAAAAAAAAAA+P9/D/z/D/QAAHgC4P8f/AEA4P////8fAgAAAAAAABj//////////////////////xcAAAAAAAAAAPz/gf8HAAAAAAAAAIAPEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///8/AAAAAAAAAAAAAAAAAAAAAAAA/P/4AAB/zxgAAPgAwP8PiAMAAP7///8HAAAAAAAAAPz//////////////////////wEAAAAAAAAAAOD/AH8AAAAAAAAAAIAPEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////AAAAAAAAAAAAAAAAAAAAAAAAAADgAQAAADgAAOAAAP8P/AcAAPD///8HAAAAAAAAAP///////////////////////wAAAAAAAAAAAID/+A8AAAAAAAAAAOAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAACAAAAAAAP///wcAAID///8HAAAAAAAAgP//////////////////////fwAAAAAAAAAAAAD/4AcAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/v//XwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAD4//8PAAAAAAAAwP//////////////////////HwAAAAAAAMAAAAD/gQAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+P8f/gcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+f//fwAADAD4//8HAAAAAAAA8P////////f/////////////BwAAAAAAAAAfAMD7AQAAAAAAAAAAwB8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAwP8DfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8////HwAAPAD+//8HAAAAAAAE/v/////494L/////////////BwAAAAAAAAD4H/yBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAA4D8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgADG/v//PwAA/wD+//8PAAAAAADC/////x9wAAD/////////////AwAAAAAAAADw/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnAeA/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIfj////PwAA/MH///8/AAAAAOD//////88RAAD4////////////AQAAwP8AAADw/wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/g+A//8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAD//8PAQAA+MP///8/AAAAAPD///////8BAAD4////////////AAAA8P8AAADw9w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAfAAD+//7//////////////////////////////////z/+DwD8////XwAAAAAA/////wMAAAAAAMD///8DAAAAAAAAAADA////D8D///8PfOD//////////////////////////////////////////////////////////////////58/AAAcAAAQCP///////////////////////////////////x/+PwD8Df///wAAAAAA/f///wcAAAAAAAD8//8AAAAAAAAAAADg////D+D///8f+P////////////////////////////////////////////////////////////////////8AAAAAAAAAAP7//////////////////////////////////w/+fwAAAP7//wAAAAAA/v///wMAAAAAAAD8/w8AAAAAAAAAAAD4////B/j/////wf////////////////////////////////////////////////////////////////////8HAAAAAAAAAP7/////////////////////////////////P4D/4QcAAPj//wMAAAAA/P///wMAAAAAAADg/wEAAAAAAAAAAADe////A/7///////////////////////////////////////////////////////////////////////////8PAAAANgAAIP//////////////////////////////////AwB4AAEQAOA//gMAAAAA/P///wEAAAAAAAAAHgAAAAAAAAAAAMD3//9/gP////////////////////////////////////////////////////////////////////////////8PAAAAwACA+f//////////////////////////////////DwAQAAAEAOD/8AEAAAAA+P///wAAAAAAAAAAAAAAAAAAAAAAAOD///8P4P////////////////////////////////////////////////////////////////////////////8/AAAAAADA//////////////////////////////////9/AwAAPAAAAID/AwEAAAAA4P//fwAAAAAAAAAAAAAAAAAAAAAAAP7///8D8P////////////////////////////////////////////////////////////////////////////8/AAAAAADg//////////////////////////////////8/AAAAHgA4AADwDwAAAAAA4P//HwAAAAAAAAAAAAAAAAAAAAAAgP////8B+P////////////////////////////////////////////////////////////////////8//P///z84AAAAAAD4//////////////////////////////////8fAAAAADj8/wEAPgAAAAAAgP//HwAAAAAAAAAAAAAAAMAAAAAA8P////8B8P////////////////////////////////////////////////////////////////////8f/////wcAAAAAAAD8//////////////////////////////////8PAAAAABD8/wcAAAAAAAAAAP//HwAAAAAAAAAAAAAAAAAAAAAA+P////8A8P///////////////////////////////////////////////////////////////////+wf/////wAAAAAAAAD8//////////////////////////////////8HAAAAAAD4/x8AAAMAAAAAAP7/HwAAAAAAAAAAAAAAAAAAAAAA+P///38A4P//////////////////////////////////////////////////////////////////A/AD////DwAAAAAAAADo/////3/8//////////////////////////8DAAAAAAD4/z8AAAAAAAAAAPj/DwAAAAAAAAAAAAAAAAAAAAAA+P////8A8P//////////////////////////////////////////////////////////////////AfCA////AQAAAAAAAADg/v///59/8P////////////////////////8BAAAAAAD8//8PAAAAAAAAAFD9DwAAAAAAAAAAAAAAAAAAAAAA+P////8A8P//////////////////////////////////////////////////////////////////AGDA//9/AAAAAAAAAADg/////8d/gP////////////////////////8AAAAAAAD4//+HAAAAAAAAAAD4AwAAAAAAAAAAAAAAAAAAAAAA+P////8D4P9f/P////////////////////////////////////////////////////////////8/AAD8/wcPAAAAAAAAAMCH7////+N/APj///////////////////////8AAAAAAADw//8HAAIAAAAAAADwBwAAAAAAAAAAAAAAAAAAAAEA8P////8PgH8A4P////////////////////////////////////////////////////////////8PAAD+jwAEAAAAAAAAAAACw////+EHAADw/v////////////////////8AAAAAAADw//8HAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAyP////8fAAAA+P////////////////////////////////////////////////////////////8HAAA/AAAAAAAAAAAAAAAAwP//f8AAAAAA/v////////////////////8AAAAAAAD4//8HAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P/3//8PAMAP////////////////////////////////////////////////////////////B/kPAOA/AAAAAAAAAAAAAAAAwP//PwAAAAAA8P////////////////////8AAAAAAAD8//8PgD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP/n//8HAPj/////////////////////////////////////////////////////////fwAAAPAGAPAfAgAAAAAAAAAAAAAAgOPu/wAAAAAAwL////////////////////8AAAAAAAD+//97wH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P/A//8AgP3/////////////////////////////////////////////////////////PwAAAAAAAPiPAQAAAAAAAAAAAAAAAADwPwAAAAAAAG////////////////////8fAAAAAAD+//9/8H8AAAAAAAAAAAAAAAAAAAAAAAAAAADgBwAA4D/A/z8AwPv/////////////////////////////////////////////////////////DwAAAAAAAPwHAAAAAAAAAAAAAAAAAADwHwYAAAAAAFj///////////////////8fAAAAAADw//////8AAAAAAAAAAAAAAAAAAAAAAAAAAIDxAQAAAB/A/z8AQOD/////////////////////////////////////////////////////////AwAAAAAAgP8DAAAAAAAAAAAAAAAAAAD4gwEAAAAAAHj7//////////////////8/AAAAAADg//////8DAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAACA/z8QAOD/////////////////////////////////////////////////////////AQAAAAAA8P8fAAAAAAAAAAAAAAAAAAD88AcAAAAAAFD7//////////////////8/AAAAAADA//////8DAAAAAAAAAAAAAAAAAAAAAAAAAAD7PwAAAAAE/z8M4OH///////////////////////////////////////////////////////9/AAAAAAAA+P8fAAAAAAAAAAAAAAAAAAB/8AEAAAAAAMDx//////////////////8/HAAAAADA//////8HAAAAAAAAAAAAAAAAAAAAAAAAAAD4PwAAAAAH/h8A8OP///////////////////////////////////////////////////////8fAAAAAAAA/P8PAAAAAAAAAAAAAAAAAAAfAAAAAAAAAMDa/////////////////////wEAAADA//////8PAAAAAAAAAAAAAAAAAAAAAAAAAAD8HwAAAOAH/B8A+P////////////////////////////////////////////////////////8HAAAAAAAA//8fAAAAAAAAAAAAAAAAAPADAAAAAAAAAICq/////////////////////wcAAEDA//////8DAAAAAAAAAAAAAAAAAAAAAAAAAAD2DwAAAPAP/C8A+P////////////////////////////////////////////////////////8DAAAAAAAA//8/AAAAAAAAAAAAAAAAAPgBAAAAAAAAAADY/v///////////////////x8AAGDA//////8PAAAAAAAAAAAAAAAAAAAAAAAAAAD4BwAAAPAH/AsA+P////////////////////////////////////////////////////////8BAAAAAACA//83AAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAw//////////////////////8AAADg//////8/AAAAAAAAAAAAAAAAAAAAAAAAAADKPwAAAOBDewAA+P///////////////////////////////////////////////////////38AAAAAAACA//8DAAAAAAAAAAAAAAAAYAMAAAAAAAAAAABo/v////////////////////8HAADw//////9/AAAAAAAAAAAAAAAAAAAAAAAAAADAfwAAAODteQAA8P///////////////////////////////////////////////////////x8AAAAAAACA//8BAAAAAAAAAAAAAAAAPAAAAAAAAAAAAADg+v//////////////////////BwD8////////BQAAAAAAAAAAAAAAAAAAAAAAAPDj/wAAAMCNAQEA8P///////////////////////////////////////////////////////wcAAAAAAACA//8BQAAAAAAAAAAAAADAAwAAAAAAAAAAAACg8P//////////////////////H4D/////////LwAAAAAAAAAAAAAAAAAAAAAAAPzn/AAAAMDjAAAE/////////////////////////////////////////////////////////wMDAAAAAACA//8DAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAA4P//////////////////////H+D/////////fwAAAAAAAAAAAAAAAAAAAAAAAPgH/gMAAIADEOCP/////////////////////////////////////////////////////////z8AAAAAAACA/z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////////////////H8D//////////wAAAAAAAAAAAAAAAAAAAAAAwP8D/AcAAIAfH/z//////////////////////////////////////////////////////////z/xgAEAAACA/w8AAAAAAAAAAAAAAIAAAAAAAAAAAAAAAADg4f3/////////////////////P4D/////////+QAAAAAAAAAAAAAAAAAAAAAAgP8B+A8AAMD//////////////////////////////////////////////////////////////7/xAQEAAAAA/w8AAAAAAAAAAAAAAIgAAAAAAAAAAAAAAADA4P//////////////////////H4D///////9//w8AAAAAAAAAAAAAAAAAAAAAwP8D+A8AAP7/////////////////////////////////////////////////////////////////hwEAAAAA/w8AAAAAAAAAAAAAAAQAAAAAAAAAAAAAAACAAf7/////////////////////34H//////////w8AAAAAAAAAAAAAAAAAAAAAAP+D/x8A8P//////////////////////////////////////////////////////////////////zwMAAAAA/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf7/////////////////////PwP//////////w8AAAAAAAAAAAAAAAAAAAAAgP8D//8B/P//////////////////////////////////////////////////////////////////xwMAAAAA/wAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAvT/////////////////////fwD//////////x8AAAAAAAAAAAAAAAAAAAAAgP8B//8B/P//////////////////////////////////////////////////////////////////7wMAAAAAfgAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAPj//////////////////////wD//////////x8AAAAAAAAAAAAAAAAAAAAAwH+A//8B/v//////////////////////////////////////////////////////////////////7wEAAAAAfgAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAPD//////////////////////4P//////////wcAAAAAAAAAAAAAAAAAAAAA4A/w/38A////////////////////////////////////////////////////////////////////7wMAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD//////////////////////2f//////////xkAAAAAAAAAAAAAAAAAAAAAAAAA/j8A/v//////////////////////////////////////////////////////////////////xwMAAAAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////////////////////////////DwwAAAAAAAAAAAAAAAAAAAAAAAAA///w////////////////////////////////////////////////////////////////////gwcAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABj+////////////////////////////////Bw4AAAAAAAAAAAAAAAAAAAAAAADA/x/+////////////////////////////////////////////////////////////////////wwcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD+////////////////////////////////AQcAAAAAAAAAAAAAAAAAAAAAAADgAQD+////////////////////////////////////////////////////////////////////wQcAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////////////////////////DwAIgAMAAAAAAAAAAAAAAAAAAAAAAAAQAAD/////////////////////////////////////////////////////////////////////ww8AAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDf////////////////////////////BzAAwB8AAAAAAAAAAAAAAAAAAAAAAAAAAMD/////////////////////////////////////////////////////////////////////wQ8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+/v//////////////////////////A+ABwB8BAAAAAAAAAAAAAAAAAAAAAAAAgPH/////////////////////////////////////////////////////////////////////wR8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/P////////////////////////9/4AMHwP8HAAAAAAAAAAAAAAAAAAAAAAAAgP//////////////////////////////////////////////////////////////////////wQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg8f////////////////////////8f/gcA8P8DAAAAAAAAAAAAAAAAAAAAAAAAgP//////////////////////////////////////////////////////////////////////wQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA8/////////////////////////+P/wcA8P8fAAAAAAAAAAAAAAAAAAAAAADA////////////////////////////////////////////////////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA8P/////////////////////////n/wEA+P8HAAAAAAAAAAAAAAAAAAAAAADA//////////////////////////////////////////////////////////////////////9/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA7//////////////////////////7fwAA/P8XAAAAAAAAAAAAAAAAAAAAAACA//////////////////////////////////////////////////////////////////////8/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA7//////////////////////////9/wEAAIA8AAAAAAAAAAAAAAAAAAAAAAAA8P////////////////////////////////////////////////////////////////////8fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA9//////////////////////////+/wEAAEAcAAAAAAAAAAAAAAAAAAAAAAAAwP////////////////////3///////////////////////////////////////////////8PwAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////////wlAAAAYAAAAAAAAAAAAAAAAAAAAAAAAwP//////////////////B/////8H+P////////////////////////////////////////8HwAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////////yNgAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////////////F/wP////8A+P////////////////////////////////////////8HQAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////////4/xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7///////////////AfgP///38A+P////////////////////////////////////////8DQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////////z/QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////PwAfwP///x8A+P////////////////////////////////////////8BAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////////wPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////4///////H8A/4P///wcA+P////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////H/QPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////Yf//////HwD/+f///wPA/////////////////////////////////////////z8AYACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////B/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////Af7/////BwAe8P///wHg/////////////////////////////////////////x8A4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////wAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////Af7/////AwAGwP///wD4/////////////////////////////////////////w8A4AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////8f4AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///x/+Afz/////AwAAAP7//wPw/////////////////////////////////////////wcA4IcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////8HwAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///w/4B/j/////AwAAAPz//wPg/////////////////////////////////////////wMA4H8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//////////////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgfgP///gH4H8D/////AQAAAPD//wfA/////////////////////////////////////////wEA8P8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7///8/YADwHwD/////AAAAAOD//wOA//////////////////////////////////////9/fgAA/v8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7///8fAADwPwD+////AAAAAID//wcA/v////////////////////////////////////8/HAAA/g8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///8/AMDBfwD4//9/AAAAAAD+/w8A/P////////////////////////////////////8PAAAAzQMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//////////////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///8/AMCB/wDg////AAAAAAD+/x8A/v////////////////////////////////////8HAAAAAQMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//////////////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7///8fAMAA/g/A////AMA/AAD+/z8Axv////////////////////////////////////8DAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///8HAIAA/A/A////AfD/AAD//38AxP////////////////////////////////////8BAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///8AAIAA4D/A////V/z/B8D//38AAP////////////////////////////////////8BAAAACgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////////////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//38AAOABwP/A/x888P////////8AgP///////////////////////////////3/8//8BAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////////////////////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//z8AAOABAH7D/w8Y+P////////8H/P///////////////////////////////z/4/38AAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////////////////////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//x8AAOABAD6E/wz4//////////8B/P///////////////////////////////x/8/z8AAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//w8wAOABADgA/wD8//////////8A8P///////////////////////////////wP+/gcAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v//////////////////////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wcwAOABAHAA/gHw//////////8A8P///////////////////////////////wMP8AcAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v//////////////////////CwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wcAAGAAAHAA/AH0//////////8A4P//////////////////////////////vwAC8AcAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////////////////////+/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///w8AAAAAADAA+AXg/////////38AwP//////////////////////////////HwAB8A8AAACAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P////////////////////+/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//wcAAAAAADAA+B/o/////////38AwP//////////////////////////////HwAA+B8AAACAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P////////////////////8/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//wMAAAAACBkAcg7w/////////38AwP//////////////////////////////PwAA+D8AAADABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P////////////////////9/AgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//wMAAAAA/gMA8AnA/////////38A4P///////////////////////////////wEAkH8AAADgBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P////////////////////9/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//wAAAAAA+AEA4APA//////////8AwP////////////////////////////////EBAP8AAADwBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P////////////////////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAL7/fwAAAIAD4AMA4AHA//////////8HwP////////////////////////////////sPAP8AAED4BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+PwCAx/8XgAEAgAEA//7///////8f0P////////////////////////////////8BgP8AAED/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAD///8PAAAAAAAA+PAH/////////////////////////////////////////z8AAP8AAOD/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAOD///8PAAAAAACAAOAB/////////////////////////////////////////z8AAP8AAPD/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////////////////////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAPD///8PAAAAAAAAAAAA/////////////////////////////////////////w8AAP8BAPD/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAP////8fAAAAAAgAAACA/////////////////////////////////////////wcAgP8AyP9/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////////////8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+j/////8fAAAAAOAHAMAD/////////////////////////////////////////wMAgP8A/v8fAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////////////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////8PAAAAAAAAAOAB/////////////////////////////////////////wMAgAcA/78XAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////8HAAAAAAAAAAAA/////////////////////////////////////////wcAgAHAPzwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////8DAAAAAAAAAACA/////////////////////////////////////////x8AAADg4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////8HAAAAAAAAAADA/////////////////////////////////////////x8AAAAQ/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////8fAAAAAAAAAADA/////////////////////////////////////////z8AgAB8fgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/////////////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////9/AAAAAAAAAADg/////////////////////////////////////////z8AAAB+DgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/////////////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////GQAAcAAAAADg/////////////////////////////////////////38AAAD2BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wAA/gEAAADg//////////////////////////////////////////8AAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/////////////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////wMA/wcAAADw//////////////////////////////////////////8BAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/////////////////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///////////wMA/38AAADw/////////////////////////////////////////38DAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAh////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///////////wcA//8PAAL4//////////////////////////////////////////8AAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAB/7//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///////////38A////wB/8//////////////////////////////////////////8BAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/7//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////////////8D//////////////////////////////////////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/7//////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////////+P/////////////////////////////////////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADvz/////////XwD4/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///////////////////////////3///////////////////////////////////78AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHvz//////////wAw/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///////////////////////////x/4//////////////////////////////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPPj//////38AfAAA/AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///////////////////9///////w/w//////////////////////////////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcPj//////38ACAEA+AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P///////////////////7/v/////w/w//////////////////////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4PD//////x8AAAAA8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////////////////z///////x/g//////////////////////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwOH//////wMAAAAA8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P///////////////////3///////x/g//////////////////////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMP//////wEAAAAA8AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQA///////////////////////2/////z/A/////////////////////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AP//////wAAAAAA8AcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACDg///////////////////////F/////z8A/////////////////////////////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8Af//////wAAAAAA8AcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////////////+B/////38A/P///////////////////////////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4A/+/////wAAAAAA4AcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////////////+D//////8A+N///////////////////////////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgA/8/////wAAAAAAwA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//////////////////////8D//////8D4If//////////////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD7w/////wAAAAAAwA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////////////////8D/v////8DAID//////////////////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADjw/////wAAAAAAgA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////////////////8H/P////8DAAD//////////////////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADDw/////wEAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////////8H/P////9jABD//////////////////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHDg/////wAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////////8P+P////93ABjg/////////////////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHiA/////wAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////////////8f8P////9/ABwAOADw/////////////////////////wEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAA////fwAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////////////8f8P////9/AB8AAADg/////////////////////////4ABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA/v//fwAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////////////8/8P////8/AD8AAADA////////////////////////P8ABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAD/P//fwAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////////////////9/wP////9/4H8AAADA////////////////////////P+ABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH+P//fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////9/gP////////8BAAAA////////////////////////H+ABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO8P//fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////9/AP////////8PAAAA/v//////////////////////B/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAE4P//fwAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////////////9/AP////////8fAAAA/P//////////////////////A/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//fwAAAAAA/g8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj///////////////////////9/AP7///////8/AAAAkP/////////////////////+AOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//PwAAAACAhz8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////////////////Af7///////9/AAAAwP////////+f//////////8FAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAgP//fwAAAACAAP8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz/////////////////////////A/7///////9/AAAA+P////////8H//////////8AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//fwAAAAAACPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////////////////B/7///////9/AAAA8M////////8B/////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAAFwACAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////////////////B/7///////8/AAAA4N///////wEA////////4AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAAwP8AAAD/gAEAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////////////////B/z///////8fAAAAwM///////wEA//////8/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAP///wAA4H8AAAD+AQAAAAAAAAAAAAAAAAAAAAAAAAAAAPz/////////////////////////B/z///////8PAAAAgIP//////wEA/v////8PYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///wEA4D8AAADgDwAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////////////////D/j///////8DAAAAAID//////wAA/P////8PQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///wMA4D8AAADwHwAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////////////////D+D///////8DAAAAAMD//////wAA+P////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAP///wcA8B8AAAAAAOcAAAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////////////////D8D///////8BAAAAAMD/////PwAA4P////8D8AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAP7//wcA8B8AAAAAAP4DAAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////////////////D4D///////8BAAAAAMD/////DwAA4P////8B+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAPz//w8A+B8AAAAAAPwPAAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////////////////D4D///////8BAAAAAMD/////BwAA4P////8B/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//x8A/B8AAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////////////////DwD//////38AAAAAAID/////AwAAwP////8BfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD////A/RcAAAAE4Px/AAAAAAAAAAAAAAAAAAAAAAAAAPD/////////////////////////PwD//////z8AAAAAAID/////AQAAgP////8DPAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//////w8AAAB8QHIAfAAAAAAAAAAAAAAAAAAAAAAAAPD/////////////////////////fwD+/////z8AAAAAAID/////AAAAgP////8HAAAAAMAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/////wcAAAAQACAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//////////////////////////wD+/////wMAAAAAAID///8/AAAAgP////8HAAAAAOADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//////////////////////////wH4/////wMAAAAAAID///8fAAAAAP////8PAAAAAOAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAPj//////////////////////////wH4/////wMAAAAAAAD///8HAAAAgP////8fAAAAAOAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj//////////////////////////wHw////HwAAAAAAAAD///8HAAAAgD////8/AAAAAOAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P///wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj//////////////////////////wPw////AwAAAAAAAAD///8DAAAAgB/+//9/AAAAAOAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwH/+/wMAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAIAAAPz//////////////////////////wPw////AQAAAAAAAAD///8AAAAAAAf+////AAAAAOgDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA74/xN+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//////////////////////////wPw////AQAAAAAAAAD+/18AAAAAAAT+////AQAAAPABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//////////////////////////wfw////AAAAAAAAAAD+/x8AAAAAAAD+////AwAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//////////////////////////w/w//8fAAAAAAAAAAD8/w8AAAAAAAD+////BwAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////////////////////////z/g//8DAAAAAAAAAAD8/w8AAAAAAAD8////BwAAAPABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7////////////////////////////g/38AAAAAAAAAAAD4/x8AAAAAAAD8////BwAAAIABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v//AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7////////////////////////////h/z8AAAAAAAAAAAD4/w8AAAAAAAD8////DwAAAMAZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz////////////////////////////D/wcAAAAAAAAAAADw/x8AAAAAAAD8////DwAAAIB9AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz////////////////////////////H/wEAAAAAAAAAAADw/x8AAAAAAAD4/f//DwAAACBoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz////////////////////////////PDwAAAAAAAAAAAADw/x8AAAAAAADw+P//DwAAAMDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz////////////////////////////fBwAAAAAAAAAAAADg/x8AAAAABADw+P//DwAAAMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////////////////////8/AAAAcAAAAAAAAADg/w8AAAAABADwwP//DwAAAIAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAPj///////////////////////////8/AAAAAAAAAAAAAADg/w8AAAAAAADwgP//DwAAAADAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAADgGAAAAAAAAAAAAAAAAAAAAAAAAAOD///////////////////////////8fAAAQAAAAAAAAAADA/wcAAAAAAABwAP7/DwAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AQAAAA4IAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////////////////////8/AAAcAAAAAAAAAACA/wcAAAAAAABwAP7/BwAAAAAcGgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAA4J9/AAAAAAAAAAAAAAAAAAAAAAAAAMD///////////////////////////9/APQfAAAAAAAAAACA/w8AAAAAAABwAP7/AwAAAAAcFgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AQAA/P9/AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////////////////9/AP8fAAAAAAAAAAAA/w8AAAAAAAAwAPj/AAAAAARsBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AwAA/v//PvgQAAAAAAAAAAAAAAAAAAAAAAD/////////////////////////////+f8fAAAAAAAAAAAA/w8AAAAAAAA4AOA/AAAAAASgDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AwAA/s//f/wQAAAAAAAAAAAAAAAAAAAAAAD+//////////////////////////////8fAAAAAAAAAAAA/gMAAAAAAAAwAMAPAAAAAAIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADQBwAA/o////8DAAAAAAAAAAAAAAAAAAAAAAD4//////////////////////////////8fAAAAAAAAAAAA/gEAAAAAAAAQAIAPAAAAAABYAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAH2AA/o////8fAAAAAAAAAAAAAAAAAAAAAAD4//////////////////////////////8PAAAAAAAAAAAA/iEAAAAAAAA4AIADAAAAgAAwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHviD/9////8fAAAAAAAAAAAAAAAAAAAAAADw//////////////////////////////8PAAAAAAAAAAAA/nAAAAAAAAD4AMABAAAAYAAgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfh6H//////8fAAAAAAAAAAAAAAAAAAAAAADw//////////////////////////////8HAAAAAAAAAAAAfHAAAAAAAAD4AMAAAAAAMAAAfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+g/u///////vAAAAAAAAAAAAAAAAAAAAAADg//////////////////////////////8HAAAAAAAAAAAAOPAAAAAAAAD4AAAAAAAAAABgfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAfe////////AwAAAAAAAAAAAAAAAAAAAADg//////////////////////////////8DAAAAAAAAAAAAEPgAAAAAAADwAQAAAAAAAADgfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAf+////////BwAAAAAAAAAAAAAAAAAAAADA//////////////////////////////8BAAAAAAAAAAAAAPgBAAAAAADgAQAAAAAAAAD8fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA78////////DwAAAAAAAAAAAAAAAAAAAADA//////////////////////////////8BAAAAAAAAAAAAAPgBAAAAAADAAQAAAAAAAAAE/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8////////HwAAAAAAAAAAAAAAAAAAAAAA//////////////////////////////8AAAAAAAAAAAAAAPgDAAAAAACAAwAAAAAAAAAE/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4////////HwAAAAAAAAAAAAAAAAAAAAAA/P////////////////////////////8AAAAAAAAAAAAAAPADAAAAAACAHwAAAAAACAAATwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////fwAAAAAAAAAAAAAAAAAAAAAA+P///////////////////////////38AAAAAAAAAAAAAAPABAAAAAAAAHwAAAAAAHgAEHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/////////wAAAAAAAAAAAAAAAAAAAAAA4P////8A/P///////////////////38AAAAAAAAAAAAAAPAAAAAAAAAAfgAAAAAAHgAAHgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////8DAAAAAAAAAAAAAAAAAAAAwP///38A+P///////////////////38AAAAAAAAAAAAAAAAAAAAAAAAA/gAAAAAAPwAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////8fAAAAAAAAAAAAAAAAAAAAgP///wcA8P///////////////////z8AAAAAAAAAAAAAAAAAAAAAAAwA/gEAAACA/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////8/AAAAAAAAAAAAAAAAAAAAAP8v+gEA8P///////////////////x8AAAAAAAAAAAAAAAAAAAAAAPwB/gMAAACA/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////9/AAAAAAAAAAAAAAAAAAAAAPwBIAAA8P///////////////////x8AAAAAAAAAAAAAAAAAAAAAAPwD/AMAAADwfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////AAAAAAAAAAAAAAAAAAAAADAAAAAA4IH//////////////////w8AAAAAAAAAAAAAAAAAAAAAAPgD/AMAAAD8/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAID//////////////////wcAAAAAAAAAAAAAAAAAAAAAAPAH/AMAAAD8PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////////wMAAAAAAAAAAAAAAAAAAAAAAOAP/AMAAQD+HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAED+/////////////////wEAAAAAAAAAAAAAAAAAAAAAAIA/+AMAAAD/DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4////////////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////////wAAAAAAAAAAAAAAAAAAAAAAAAB/8AMAAID/DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4////////////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8////////////////fwAAAAAAAAAAAAAAAAAAAAAAAAD+8AcAAPj/HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////////////////PwAAAAAAAAAAAAAAAAAAAAAAAAD+wQ8AAPz/PwAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////////////////HwAAAAAAAAAAAAAAAAAAAAAAAAD8hw8AAPz/PwAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////////////////BwAAAAAAAAAAAAAAAAAAAAAAAADwHx8AEP7/PwAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////////////////AQAAAAAAAAAAAAAAAAAAAAAAAADwfxwA+P//fwAADCgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAADhfyAA+P///8AABjwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////////////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////////9/AAAAAAAAAAAAAAAAAAAAAAAAAADi/wEA+P//v+D/AxgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////////////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8/AAAAAAAAAAAAAAAAAAAAAAAAAADg/wMA+P//H9D/ATgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////////////dwAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8fAAAAAAAAAAAAAAAAAAAAAAAAAADA/wcA+P//HwgAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////qwEAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAACA/wcA+P//DwgAAAg4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAPj/////////////8wcAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAA/yMA8P//HwgAAAQABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAPz/////////////8/sAAAAAAAAAAAAAAAAAAAAAAAAAAMD///////////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAA/gcA8P//Dxg8AADQPwgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7///////////////sDAAAAAAAAAAAAAAAAAAAAAAAAAID///////////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAQ/h8A8P//BzwPAADwPxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////9///0PAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAw/B8AwP//A/wHAAyAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz/////////////7/4/AAAAAAAAAAAAAAAAAAAAAAAAAAD///////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA/D8DwP//AfwBBgAEPxAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7///////////////8/AAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAA+D8GwP//Af4BAAAAPoA/AAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz///////////////8/BgAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P8NgP//Af4DAAAAaOD/AwAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////////////+/fwwAAAAAAAAAAAAAAAAAAAAAAAD8/////////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P+Pgf//AZ8HAAAB//D/HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//////////////////z8AAAAAAAAAAAAAAAAAAAAAAAD4/////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P8DAHj/AZ8HwPEP/Pn/fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//////////////////38AAAAAAAAAAAAAAAAAAAAAAADw/////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8DAAD4AZwHwAMM/P///wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7///////////////////8BAAAAAAAAAAAAAAAAAAAAAADg/////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8DAAAwARgPAAAAjP///x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////8DAAAAAAAAAAAAAAAAAAAAAADA/////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAAABgOAAAAAP///38AAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////8HAAAAAAAAAAAAAAAAAAAAAACA/////////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4DAAAAABgGAAAAAPj///8AAFgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAA/////////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwDAAAAABgYAAAAAMD///8BABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////////////AwAAAAAAAAAAAAAAAAAAAAAA/////////////wkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAAAAABwYAAAAAAD+//8BAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////////////AwAAAAAAAAAAAAAAAAAAAAAA/v///////////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOADAAAAABwQAAAAAAD8//8DxA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////////////BwAAAAAAAAAAAAAAAAAAAAAA/v///////////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAD4//8f/AMwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////////////BwAAAAAAAAAAAAAAAAAAAAAA/v///////////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAwAD4//9/4ABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj/////////////////////BwAAAAAAAAAAAAAAAAAAAAAA/v///////////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AwEAAAAAAAAAQADw////AADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////////////////////BwAAAAAAAAAAAAAAAAAAAAAA/P///////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+Bw8AAAAAAAAAAADw//8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////////////////DwAAAAAAAAAAAAAAAAAAAAAA+P///////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/78BAAAAAAAAAADw//8fAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////////////////BwAAAAAAAAAAAAAAAAAAAAAA+P///////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/z8AAAAAAABAAAD4//8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////////////////////BwAAAAAAAAAAAAAAAAAAAAAA+P///////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8HAAAAwAAgAAD8/49/AAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////////BwAAAAAAAAAAAAAAAAAAAAAA8P///////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8vAAAABAAAAABe/wP8AAAAEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/////////////////////BwAAAAAAAAAAAAAAAAAAAAAA8P///////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABm2/ES4AMAAAAA/gH4AQAAIEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////BwAAAAAAAAAAAAAAAAAAAAAA8P///////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfcAD+AAAAAAA/APwAQAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////////////AwAAAAAAAAAAAAAAAAAAAAAA+P///////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAA+AHgD0AAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////////////////////AQAAAAAAAAAAAAAAAAAAAAAA8P///////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA6ABwAAAAAAAADAjwAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////////////////////AAAAAAAAAAAAAAAAAAAAAAAA8P///////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADiAAwAAAAAAAACAPwAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8////////////////////AAAAAAAAAAAAAAAAAAAAAAAA8P///////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADCAAQAAAAAAAAAAfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////////////9/AAAAAAAAAAAAAAAAAAAAAAAA4P///////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//////////////////8fAAAAAAAAAAAAAAAAAAAAAAAA4P///////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//////////////////8PAAAAAAAAAAAAAAAAAAAAAAAA4P///////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////////8PAAAAAAAAAAAAAAAAAAAAAAAA4P///////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4BAAAwAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////////8HAAAAAAAAAAAAAAAAAAAAAAAA4P///////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQPAAAwAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//////////////////8HAAAAAAAAAAAAAAAAAAAAAAAA4P///////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/i0A4AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA//////////////////8DAAAAAAAAAAAAAAAAAAAAAAAA8P///////////z8AAIABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw/z8A4AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA//////////////////8BAAAAAAAAAAAAAAAAAAAAAAAA+P///////////z8AAIABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/z8A4AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAA/P///////////z8AAMADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/x8A4AcAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAA/P///////////z8AAOADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/w8A4AcAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAA/v///////////z8AAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/y8A8AcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAA/v///////////z8AAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAf+/w8A4AcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAA/v///////////z8AAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0A/+/wcA4D8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v///////////////38AAAAAAAAAAAAAAAAAAAAAAAAA/v///////////z8AAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8G/+/wMA4H8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P///////////////38AAAAAAAAAAAAAAAAAAAAAAAAA/////////////z8AAP4HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///w8A4P8AAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P///////////////38AAAAAAAAAAAAAAAAAAAAAAAAA/////////////z8AgP8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P///x8A8P8AAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P///////////////38AAAAAAAAAAAAAAAAAAAAAAACA/////////////x8A4P8FAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v///z8A8P8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///////////////38AAAAAAAAAAAAAAAAAAAAAAACA/////////////w8A+P8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v////8B8P8AAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP3//////////////38AAAAAAAAAAAAAAAAAAAAAAACA/////////////wcA/v8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA//////8D8P8AAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj//////////////38AAAAAAAAAAAAAAAAAAAAAAACA/////////////wMA/v8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQ//////8P+P8BAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//////////////z8AAAAAAAAAAAAAAAAAAAAAAACA////////////fwAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC4//////8f+P8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//////////////z8AAAAAAAAAAAAAAAAAAAAAAACA////////////HwAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////9//P8DAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//////////////z8AAAAAAAAAAAAAAAAAAAAAAACA////////////BwAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//////////8DAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////x8AAAAAAAAAAAAAAAAAAAAAAAAA////////////BwAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//////////8DAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////x8AAAAAAAAAAAAAAAAAAAAAAAAA////////////AwAA//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////x8AAAAAAAAAAAAAAAAAAAAAAAAA/v//////////AQAA/v8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////8HAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////x8AAAAAAAAAAAAAAAAAAAAAAAAA/P////////9/AAAA/n8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////x8AAAAAAAAAAAAAAAAAAAAAAAAA/P////////8/AAAA/n8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID///////////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////w8AAAAAAAAAAAAAAAAAAAAAAAAA+P////////8PAAAA/j8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////wcAAAAAAAAAAAAAAAAAAAAAAAAA+P////////8PAAAA/j8AAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7/////////////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////wcAAAAAAAAAAAAAAAAAAAAAAAAA8P////////8PAAAA/z8AAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP//////////////AwAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////wMAAAAAAAAAAAAAAAAAAAAAAAAA8P////////8fAAAA/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v//////////////BwAAAAAADgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////wEAAAAAAAAAAAAAAAAAAAAAAAAA4P////////8fAACA/x8AAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////DwAAAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////wEAAAAAAAAAAAAAAAAAAAAAAAAAwP////////8/AADA/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA////////////////DwAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////wEAAAAAAAAAAAAAAAAAAAAAAAAAwP////////8/AADA/x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////////DwAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////8/AADA/w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4////////////////HwAAAAAAgAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////8/AADA/w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////9/AADA/w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////9/AACA/wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////8/AACA/wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////8/AACA/wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD///////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////////8/AACA/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8/AACA/wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8PAAAA/wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////////8BAAAA/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//////38AAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD5/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj//////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD//////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//////////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD//////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//////////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw//////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD//////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID//////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/////////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//////////////////8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////EwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////////////////38AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4////DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////z8A/////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/////wcA8P///////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD///////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4////AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////HwAAwP///////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////BwAAwP/9/////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//9/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////AAAAgP/8/////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD///////8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////AAAAAP78/////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD///////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg//9/AAAAAD7+/////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////3/8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg/wcAAAAAABz//////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////H/4DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA/wEAAAAAAAz7/////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPD/////P8gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfwAAAAAAAAj5/////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPj//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID4/////wAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADY////fwAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMDB////fwAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPz//////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////PwAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////PwAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//////wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////PwAAAAAAAAAAgAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP///////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA////PwAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///////wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////PwAAAAAAAAAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///////wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v//AQAAAAAAAAAAAD4GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP//////fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8L8/AAAAAAAAAAAAAP8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP//////HwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8fAAAAAAAAAAAAAP8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/////9AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAP8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP////0BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAABh4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/AQAAAAAAAAAAdw8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP///wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD/AQAAAAAAAAAAPwQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQPz//wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/AQAAAAAAAACAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwPj//xEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAADAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYPz//xsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAADAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYPz//xMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAADgDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYP7//wMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC+AAAAAAAAAAD4BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAD+AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/BQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP7//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIP///wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYP//fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwfAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQP//DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkP//AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P//AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P//AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P//BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P//fwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoP//PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v//PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7v//DwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA6v//AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P//AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9P//AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA9P8/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+P8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8fAACAOwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAiP8/AACAHQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAiP8/AABAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAN98AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAG5+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgHvwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHf9AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHD5BwAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOD/HwAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD5/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADj7wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgP8XAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA/w8AAAAAAAAAAAAAAAAAACAA8H8AAP8DAAAAAAAAOAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgI8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/38AAAAAAAAAAAAAAAAAAAAM//8/AP8fAAAA8AD+//8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA8A8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4/x8AAAAAAAAAAAAAAPj/////////4/9/AAD4/wH/////PwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADA9AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMD7//8HAAAAAAAAAAAA/v////////////8H/8H//////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgfgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgMP/////BwAAAAAAAADA/////////////////////////////x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+N////////9/GAAAAAD//////////////////////////////+8HAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADw////////////HwAAAP7///////////////////////////////8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/////////////PwAAAP///////////////////////////////////wEGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAB/D8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMADAPD/////////////HwAAwP///////////////////////////////////38fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAD+D8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAPAPj/////////////HwAA4P//////////////////////////////////////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOTH//8GAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAfAPj/////////////BwAA/////////////////////////////////////////wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADPCP//8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAID/P/7/////////////BwCG/////////////////////////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACMCe//8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAACBAAAAAMAPj///////////////8/AMD//////////////////////////////////////////z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIA//v8HAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAQAPwH/v8ZcBgA8P//////////////////D8j///////////////////////////////////////////8cAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwB+/v8DAAAAAAAAAAAAAAAAAAAAAAAAAGAHGACA//////8/+D/A////////////////////B/j////////////////////////////////////////////4/wcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPh//v8fAAAAAAAAAAAAAAAAAAAAAAAA4OADAID/////////////////////////////////A/z//////////////////////////////////////////////w8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4P9//P8HAAAAAAAAAAAAAAAAAAAAAACA9+P///H/////////////////////////////////APz///////////////////////////////////////////////8JAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAA/ON/+P8PAAAAAAAAAAAAAAAAAAAAAAAA+P////////////////////////////////////9/AP////////////////////////////////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8/x8AAAAAAAAAAMA/+P8/AAAAAAAAAAAAAAAAAAAAAAAA/P////////////////////////////////////8/wP////////////////////////////////////////////////8DAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8A8AAAAAAAAAAP4P/P8PAAAAAAAAAAAAAAAAAAAAAAAA//////////////////////////////////////8//P////////////////////////////////////////////////8CAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMABAAAADAcAAAAAAAAA/v8/AAAAAAAAAAAAAAAAAAAAAAD8//////////////////////////////////////8f//////////////////////////////////////////////////8BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIL//wAA5gcAADwAXwDw////AAAAAAAAAAAAAAAAAAAAAOD///////////////////////////////////////+P/////////////////////////////////////////////////wIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAHAAAAAAAAAAAA/v////8fAP8YCP7///8PAAAAAAAAAAAAAAAAAAAAAPj/////////////////////////////////////////////////////////////////////////////////////////8wEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB+/GcAAAAAAAD/////////3/////////8fAAAAAAAAAAAAAAAAAAAgAPD/////////////////////////////////////////////////////////////////////////////////////////NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADg+AEweAAAAAD4//////////////////8PAAAAAAAAAAAAAAAAAAAgAID/////////////////////////////////////////////////////////////////////////////////////////BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzAAAID/f+ABAACg//////////////////8LAAAAAAAAAAAAAAAAAAAAgP////////////////////////////////////////////////////////////////////////////////////////+/DwAAAAAAAAAAAAAAAAAAAAAAAAAAAPjzD///////P/gAAAAA/////////////////z8DAAAAAAAAAAAAAAAAAAAAwP////////////////////////////////////////////////////////////////////////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P///////////z8AAP8H8P///////////////z8AAAAAAAAAAAAAAAAAAAAA8P////////////////////////////////////////////////////////////////////////////////////////8HAAAAAAAAAAAAAAAAAAAAAAAAAADA/////////////////////////////////////x8AAAAAAAAAAAAAAAAAAABA+P////////////////////////////////////////////////////////////////////////////////////////8DAAAAAAAAAAAAAAAAAAAAAAAAAPz//////////////////////////////////////wAAAAAAAAAAAAAAAAAAAP7///////////////////////////////////////////////////////////////////////////////////////////8PAAAAAAAAAAAAAAAAAAAAAADA5f//////////////////////////////////////AAAAAAAAAAAAAAAAAAAA/P////////////////////////////////////////////////////////////////////////////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAA/f////////////////////////////////////8DAAAAAAAAAAAAAAAAAADw//////////////////////////////////////////////////////////////////////////////////////////////8PAAAAAAAAAAAAAAAAAAAAAAAzgP////////////////////////////////8fAAAAAAAAAAAAAAAAAAAAAAD///////////////////////////////////////////////////////////////////////////////////////////////8PAAAAAAAAAAAAAAAAAACEHwBAgP////////////////////////////////9/AAAAAAAAAAAAAAAAAAAAAPz///////////////////////////////////////////////////////////////////////////////////////////////8/AAAAAAAAAAAAAAAAAAD+/z+A////////////////////////////////////PwAAAAAAAAAAAAAAAAAA4P////////////////////////////////////////////////////////////////////////////////////////////////9/gH8AAAAAAAAAAAAAAAD+/////////////////////////////////////+H//wEAAAAAAAAAAOADAAAA+P//////////////////////////////////////////////////////////////////////////////////////////////////AAAAAAAAAAAAAAAAAADw/////////////////////////////////////T8ACAAAAAAAAAAAAP//AAAA/v//////////////////////////////////////////////////////////////////////////////////////////////////0QQAAAAAAAAAAAAAAAAA/v//////////////////////////////////4f8HAACABwAAAAAAwP//AACA////////////////////////////////////////////////////////////////////////////////////////////////////vwAAAAAAAAAAAAAAPgAA/v//////////////////////////////////BwAAAAD8AAAAAAAA4P//AQAA//////////////////////////////////////////////////////////////////////////////////////////////////8ZAAAAAAAAAAAAAACA/wMAAPD//////////////////////////////////wAAAOAfAAAAAAAA8P//AwAAtx/+/////////////////////////////////////////////////////////////////////////////////////////////z8AAAAAAAAAAAAAAAAA/D8AAAD///////////////////////////////////3/AOAHAgAAAAAA4P//BwAAAAD8/////////////////////////////////////////////////////////////////////////////////////////////x8AAAAAAAAAAAAAAAAAAAgAAACA//////////////////////////////////9/AAAAeADgAAAA/P//BwAAALADAOD//////////////////////////////////////////////////////////////////////////////////////////x8AAAAAAAAAAAAAAAAAAAAAAAD+//////////////////////////////////9/AAAAAAD4AQDw////AQAAAADg/////////////////////////////////////////////////////////////////////////////////////////////wcAAAAAAAAAAAAAAAAAAAAAAAD+////////////////////////////////////AQAAwP//AQD8/z8AAAAAAPz//////////////////////////////////////////////////////////////////////////////////////////////x8AAAAAAAAAAAAAAAAAAAAAAADg////////////////////////////////////Z/gBAAD/AAB+AAAAAAAA/v///////////////////////////////////////////////////////////////////////////////////////////////z8AAAAAAAAAAAAAAAAAAADA////////////////////////////////////////////AQAAAAAAAAAAAPz//////////////////////////////////////////////////////////////////////////////////////////////////z8AAAAAAAAAAAAAAAAAeAAA+P///////////////////////////////////////////wEAAAAAAAAAwP////////////////////////////////////////////////////////////////////////////////////////////////////8AAAAAAAAAAAAAAAAAAAAA4P//////////////////////////////////////////fwAAAAAAAAAA8P////////////////////////////////////////////////////////////////////////////////////////////////////8PAAAAAAAAAAAAAAAAAAAAwP//////////////////////////////////////////fwAAAAD4//8D/P////////////////////////////////////////////////////////////////////////////////////////////////////8/AAAAAAAAAAAAAAAAAAAAAP////////////////////////////////////////////8AAPD////9///////////////////////////////////////////////////////////////////////////////////////////////////////PDwAAAAAAAAAAAAAAAAAA+P////////////////////////////////////////////8DAP///////////////////////////////////////////////////////////////////////////////////////////////////////////////wEAAAAAAAAA/wEAAADw//////////////////////////////////////////////8P4P///////////////////////////////////////////////////////////////////////////////////////////////////////////////x8AAAAAAAAAAP7/H4////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8/AAAAAAAAAADA/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wAAAAAAAACA//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////8AABDw////AQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+//8PAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";var pA=t=>document.querySelector(t),Oe=Math.PI*2,Re=Math.PI/180,Ve=(t,A,e)=>Math.min(e,Math.max(A,t)),dc=[["#FCAA1C",34],["#FCA61C",33],["#FF6B00",17],["#083459",16]],Vt={outW:1920,outH:1080,subject:"tunnel",gLat:18,gLon:78,gRoll:.8,gSpin:6,gSnap:"on",gRock:0,gOceanSize:.55,gLandOp:1,gOceanOp:.36,gLimbOp:.5,gLimbSize:.85,gBack:0,gOceanCol:"#2F6FB5",gFill:1,gRim:1,gRimW:.0076,camAz:-35,camEl:5,camDist:22,camTarget:.12,camRoll:0,fov:50,shiftX:.2,shiftY:0,driftAmp:.35,driftCycles:1,length:26,rMouth:30,rThroat:2,flare:5,bendX:1.5,bendY:0,twist:1.2,profile:"funnel",ribAmp:0,ribFreq:6,ribCycles:0,section:"circle",sides:6,secAmt:1,secRot:0,secTwist:0,squash:0,path:"bend",pathFreq:1,curve:.7,conformal:1,minPx:1.2,rings:112,perRing:96,stagger:1,jitter:.06,shape:"circle",dotSize:.62,aspect:1,sizeVar:.25,facing:"surface",shapeRot:0,mouthFade:.4,farFade:.25,depthFog:.1,shimmer:.12,shimCycles:2,palette:[["#FCAA1C",40],["#FCA61C",35],["#FF6B00",25]],colorMode:"random",arms:6,intensity:1,bgMode:"linear",bgA:"#010d1b",bgB:"#08375e",bgAngle:0,bgCX:.7,bgCY:.5,bgSpread:1.2,loopSec:12,speed:1,flow:2,dir:"in",point:"flow",fit:"auto",spinTurns:0,spinDeg:0,noiseSpeed:.25,warp:.08,warpAng:1.2,warpLen:3,sway:.3,swayFreq:1.5,bloom:.5,bloomRadius:.5,bloomThresh:.25,grain:.2,vignette:.3,align:"lines",streak:.35,arc:360,arcStart:0,arcFeather:30,scrOn:"off",scrAngle:0,scrPos:-.25,scrSoft:.35,growMode:"throat",growSpread:1.5,scatter:1.2,introSec:3,outroSec:0,density:1,energy:1,camMove:"off",camA:null,camB:null,refOpacity:.5,keepTex:!1,transparent:!1,fps:60,loops:1,durMode:"loops",totalSec:30,mbps:40,seed:1,format:"png",batch:[0,2,4],incIntro:!1,incOutro:!1},pa={"Void navy":{dotSize:.62,minPx:1.2,palette:[["#FCAA1C",40],["#FCA61C",35],["#FF6B00",25]],bgMode:"linear",bgA:"#010d1b",bgB:"#08375e",bgAngle:0,bloom:.5,bloomThresh:.25,intensity:1,grain:.2,vignette:.3,colorMode:"random",depthFog:.1},"Daylight (SVG)":{palette:dc,bgMode:"solid",bgA:"#ffffff",bgB:"#ffffff",bloom:0,intensity:1,grain:.04,vignette:0,colorMode:"random",depthFog:.05,minPx:.4,bloomThresh:.9,dotSize:.8},"Midnight glow":{dotSize:.62,minPx:1.2,palette:[["#FCAA1C",45],["#FF6B00",35],["#FFE2A8",20]],bgMode:"radial",bgA:"#0b3a63",bgB:"#01060d",bgCX:.68,bgCY:.5,bgSpread:1.1,bloom:.75,bloomThresh:.3,intensity:1.1,grain:.25,vignette:.45,colorMode:"random",depthFog:.3},"Ember depth":{dotSize:.62,minPx:1.2,palette:[["#FFD27A",1],["#FCAA1C",1],["#FF6B00",1],["#7a2400",1]],bgMode:"solid",bgA:"#040404",bgB:"#040404",bloom:.8,bloomThresh:.2,intensity:1.15,grain:.3,vignette:.5,colorMode:"length",depthFog:.25},"Spiral arms":{dotSize:.62,minPx:1.2,palette:dc.slice(0,3).concat([["#ffffff",10]]),bgMode:"linear",bgA:"#021424",bgB:"#092c4c",bgAngle:90,bloom:.6,intensity:1.1,colorMode:"arms",arms:8,grain:.2,vignette:.35,depthFog:.2}},at={subject:"tunnel",dotSize:.62,profile:"funnel",section:"circle",path:"bend",ribAmp:0,ribCycles:0,secAmt:1,secRot:0,secTwist:0,squash:0,pathFreq:1,bendY:0},zs={"Funnel (reference)":{...at,length:26,rMouth:30,rThroat:2,flare:5,bendX:1.5,twist:1.2},Wormhole:{...at,profile:"wormhole",length:40,rMouth:26,rThroat:2.5,flare:7,bendX:.4,twist:1.5,camTarget:.5,camAz:-70,camEl:12,camDist:48,shiftX:0},"Straight tunnel":{...at,profile:"straight",length:60,rMouth:4,rThroat:4,bendX:.25,twist:1,camAz:0,camEl:0,camDist:2,camTarget:.02,fov:75,shiftX:0},Cone:{...at,profile:"cone",length:30,rMouth:18,rThroat:1,bendX:.6,twist:1.5},"Bulb chamber":{...at,dotSize:.35,profile:"bulb",length:30,rMouth:12,rThroat:1.5,flare:4,bendX:0,twist:1,camAz:-80,camEl:10,camDist:45,camTarget:.5,shiftX:0},Trumpet:{...at,profile:"trumpet",length:30,rMouth:26,rThroat:1.5,flare:6,bendX:1.2,twist:1.2},"Ribbed tube":{...at,profile:"funnel",length:40,rMouth:14,rThroat:3,flare:3,bendX:.8,twist:.6,ribAmp:.18,ribFreq:10,ribCycles:1},"Square corridor":{...at,profile:"straight",section:"polygon",sides:4,secRot:45,length:60,rMouth:5,rThroat:5,bendX:.2,twist:0,camAz:0,camEl:0,camDist:2,camTarget:.02,fov:75,shiftX:0},"Hex vortex":{...at,section:"polygon",sides:6,secTwist:1,length:30,rMouth:24,rThroat:2,flare:5,bendX:.8,twist:1.2},Flower:{...at,section:"petals",sides:6,secAmt:.6,secTwist:.5,length:28,rMouth:26,rThroat:2,flare:5,bendX:.6,twist:1.2},"S-curve":{...at,path:"wave",pathFreq:1,bendX:1.2,bendY:0,length:50,rMouth:10,rThroat:3,flare:3,twist:1,camAz:-60,camEl:15,camDist:50,camTarget:.4,shiftX:0},Corkscrew:{...at,path:"corkscrew",pathFreq:1.5,bendX:1.2,length:50,rMouth:12,rThroat:2.5,flare:3,twist:1.5,camAz:-50,camEl:20,camDist:40,camTarget:.4,shiftX:0},"Oval lens":{...at,squash:.45,length:26,rMouth:30,rThroat:2,flare:5,bendX:1.2,twist:1.2}},Ma={...at,loopSec:12,sway:.3,length:26,rMouth:30,rThroat:2,flare:5,bendX:1.5,twist:1.2,perRing:96,density:1,dotSize:.62,shape:"triangle",align:"lines",streak:.3,arc:260,arcStart:135,arcFeather:60,scrOn:"on",scrAngle:0,scrPos:-.35,scrSoft:.3,camAz:-35,camEl:5,camDist:12,camTarget:.12,camRoll:0,fov:50,shiftX:.15,shiftY:.1,palette:[["#FCAA1C",45],["#FCA61C",40],["#FF6B00",15]],bgMode:"linear",bgA:"#010d1b",bgB:"#08375e",bgAngle:0,bloom:.25,bloomThresh:.25,intensity:1.1,grain:.2,vignette:.3,depthFog:.1,minPx:1.2,colorMode:"random"},vx=[["#FFFFFF",1],["#E8F7FF",1],["#BFE9FF",1],["#8FD8FF",1],["#63C3F5",1]],Bs={subject:"globe",gLat:18,gLon:78,gRoll:.8,gSpin:6,gSnap:"on",gRock:0,gOceanSize:.55,gLandOp:1,gOceanOp:.36,gLimbOp:.5,gLimbSize:.85,gBack:0,gOceanCol:"#2F6FB5",gFill:1,gRim:1,gRimW:.0076,density:1,dotSize:.35,sizeVar:.12,shape:"circle",align:"camera",streak:0,aspect:1,shapeRot:0,arc:360,arcStart:0,arcFeather:30,scrOn:"off",loopSec:60,warp:0,sway:.15,shimmer:.15,shimCycles:6,noiseSpeed:.25,warpAng:2,camMove:"off",camAz:0,camEl:0,camDist:68.7,camRoll:0,fov:20,shiftX:0,shiftY:0,driftAmp:.15,fit:"auto",depthFog:0,minPx:.6,growMode:"throat",palette:vx,colorMode:"random",intensity:1,bgMode:"radial",bgA:"#0a2246",bgB:"#02070f",bgCX:.5,bgCY:.5,bgSpread:1.1,bloom:.35,bloomRadius:.5,bloomThresh:.3,grain:.15,vignette:.3},cc={"Void 3 match":Ma,"Globe (reference)":Bs,"Globe, right of frame":{...Bs,shiftX:.22,camDist:62,camAz:-12,scrOn:"on",scrAngle:0,scrPos:-.3,scrSoft:.35},"Globe, brand colours":{...Bs,palette:[["#FCAA1C",45],["#FCA61C",40],["#FF6B00",15]],gOceanCol:"#2b5d93",bgMode:"linear",bgA:"#010d1b",bgB:"#08375e",bgAngle:0},"Globe, triangles flowing":{...Bs,shape:"triangle",align:"lines",streak:.3,dotSize:.55,gOceanOp:.22,warp:.03,gSpin:12,loopSec:30},...zs},ma={"Swirl from the right":{camAz:-35,camEl:5,camDist:22,camTarget:.12,camRoll:0,fov:50,shiftX:.2,shiftY:0},"Into the throat":{camAz:0,camEl:0,camDist:10,camTarget:.05,camRoll:0,fov:70,shiftX:0,shiftY:0},"Wide wormhole":{camAz:-20,camEl:12,camDist:45,camTarget:.15,camRoll:-8,fov:45,shiftX:.05,shiftY:0},"Side sweep":{camAz:-80,camEl:6,camDist:40,camTarget:.3,camRoll:0,fov:45,shiftX:0,shiftY:0},"From above":{camAz:-20,camEl:65,camDist:40,camTarget:.25,camRoll:0,fov:45,shiftX:0,shiftY:0},"Off-centre left":{camAz:35,camEl:-5,camDist:22,camTarget:.12,camRoll:0,fov:50,shiftX:-.2,shiftY:0}};Object.assign(Vt,Ma);var ts=[["Full HD","16:9",1920,1080],["4K UHD","16:9",3840,2160],["Portrait HD","9:16",1080,1920],["Portrait 4K","9:16",2160,3840],["Square","1:1",2160,2160],["Social post","4:5",1080,1350],["Stage / projector","4:3",2048,1536],["Ultra-wide","21:9",5040,2160],["LED wall","32:9",7680,2160],["LED strip","48:9",5760,1080],["Wide banner","3:1",4500,1500],["Cinema DCI 4K","1.9:1",4096,2160]],Yu=["funnel","wormhole","straight","cone","bulb","trumpet"];function hc(t,A){A=Ve(A,0,1);let e=t.rMouth-t.rThroat,n;switch(S.profile){case"wormhole":n=t.rThroat+e*(Math.exp(-A*t.flare)+Math.exp(-(1-A)*t.flare));break;case"straight":n=t.rMouth;break;case"cone":n=t.rMouth+(t.rThroat-t.rMouth)*A;break;case"bulb":n=t.rThroat+e*Math.pow(Math.sin(Math.PI*A),Math.max(t.flare*.25,.05));break;case"trumpet":n=t.rThroat+e*Math.pow(1-A,Math.max(t.flare*.5,.1));break;default:n=t.rThroat+e*Math.exp(-A*t.flare)}return Math.max(n*(1+t.ribAmp*Math.sin(Oe*t.ribFreq*A)),.01)}var $u=["circle","triangle","square","diamond","ring","plus","star","custom"],S=structuredClone(Vt);try{let t=JSON.parse(localStorage.getItem("tunnel-v1")||"null");t&&(S={...S,...t})}catch{}S.flow<0&&(S.flow=-S.flow,S.dir="out");var At={},Sa=new Set(["outW","outH","rings","perRing","flow","loopSec","spinTurns","shimCycles","driftCycles","ribCycles","density","fps","loops","mbps","seed","arms","stagger"]),ba=()=>{for(let t in S)typeof S[t]=="number"&&(At[t]=S[t])};ba();var Ou,ve=()=>{typeof Wu=="function"&&Wu(),clearTimeout(Ou),Ou=setTimeout(()=>{try{localStorage.setItem("tunnel-v1",JSON.stringify(S))}catch{}},300)},Ie=pA("#c"),Gt=new Ir({canvas:Ie,antialias:!0,alpha:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});Gt.setClearColor(0,0);function Ea(t){let A=document.getElementById("errBox");A||(A=document.createElement("div"),A.id="errBox",A.style.cssText="position:absolute;left:12px;right:12px;bottom:12px;z-index:9;background:#3a0d0d;color:#ffd7d7;border:1px solid #a33;border-radius:8px;padding:10px 12px;font:12px/1.4 ui-monospace,monospace;white-space:pre-wrap;max-height:40%;overflow:auto",document.getElementById("stage").append(A)),A.textContent=`Something went wrong drawing this view. Please send Claude this message:
`+String(t).slice(0,1500)}Gt.debug.onShaderError=(t,A,e,n)=>{Ea(`Shader error
`+(t.getProgramInfoLog(A)||"")+`
`+(t.getShaderInfoLog(e)||"")+`
`+(t.getShaderInfoLog(n)||""))};window.addEventListener("error",t=>Ea((t.message||t)+(t.filename?` (${t.lineno}:${t.colno})`:"")));window.addEventListener("unhandledrejection",t=>Ea(t.reason?.message||t.reason));var kn=new Lr,Ke=new Je(50,16/9,.05,2e3),Zu={uBgMode:{value:1},uBgA:{value:new OA},uBgB:{value:new OA},uBgAngle:{value:0},uBgCenter:{value:new kA},uBgSpread:{value:1},uRes:{value:new kA(1,1)}},di=new Ue(new Fn(2,2),new _e({uniforms:Zu,vertexShader:Cu,fragmentShader:Du,depthTest:!1,depthWrite:!1}));di.frustumCulled=!1;di.renderOrder=-1e3;kn.add(di);var bt=new Fr(document.createElement("canvas")),iA={...Zu,uRings:{value:0},uPerRing:{value:0},uLen:{value:0},uRM:{value:0},uRT:{value:0},uFlare:{value:0},uCurve:{value:1},uTwist:{value:0},uSpin:{value:0},uStagger:{value:0},uJitter:{value:0},uBend:{value:new kA},uFlow:{value:0},uPhase:{value:0},uNW:{value:0},uNWL:{value:0},uNK:{value:0},uNNorm:{value:1},uWarp:{value:0},uWarpAng:{value:1},uWarpLen:{value:1},uSway:{value:0},uSwayFreq:{value:1},uDotSize:{value:0},uAspect:{value:1},uSizeVar:{value:0},uShimmer:{value:0},uShimCycles:{value:1},uMouthFade:{value:0},uFarFade:{value:0},uDepthFog:{value:0},uShapeRot:{value:0},uFacing:{value:0},uColorMode:{value:0},uPalN:{value:1},uArms:{value:6},uIntensity:{value:1},uPal:{value:Array.from({length:6},()=>new OA)},uCum:{value:new Array(6).fill(1)},uShape:{value:0},uTransparent:{value:0},uKeepTex:{value:0},uTex:{value:bt},uLut:{value:null},uConformal:{value:1},uPxScale:{value:1},uMinPx:{value:.8},uPointSign:{value:1},uAlign:{value:0},uScrOn:{value:0},uGrowMode:{value:0},uArc:{value:Oe},uArcStart:{value:0},uArcFeather:{value:.5},uScrAngle:{value:0},uScrPos:{value:0},uScrSoft:{value:.3},uStreak:{value:.3},uGrow:{value:1},uGrowSpread:{value:1.5},uScatter:{value:1},uProfile:{value:0},uSection:{value:0},uPath:{value:0},uRibAmp:{value:0},uRibFreq:{value:1},uRibPhase:{value:0},uSides:{value:6},uSecAmt:{value:1},uSecRot:{value:0},uSecTwist:{value:0},uSquash:{value:0},uPathFreq:{value:1},uLat0:{value:0},uLon0:{value:0},uRoll:{value:0},uGR:{value:10},uCell:{value:.02},uOceanSize:{value:.5},uLandOp:{value:1},uOceanOp:{value:.3},uLimbOp:{value:.5},uLimbSize:{value:.8},uBack:{value:0},uOceanCol:{value:new OA}},fc=10,xx=new _e({uniforms:iA,vertexShader:Ru,fragmentShader:oc,alphaToCoverage:!0,side:Mt}),_x=new _e({uniforms:iA,vertexShader:Lu,fragmentShader:oc,alphaToCoverage:!0,side:Mt}),Os={uF0:{value:new OA("#0D3B7A")},uF1:{value:new OA("#082A5C")},uF2:{value:new OA("#041634")},uR0:{value:new OA("#6FC8FF")},uR1:{value:new OA("#9FDCFF")},uFill:{value:1},uRim:{value:1},uRimF:{value:.12},uGrow:{value:1}},va=new Ue(new Nr(fc,128,96),new _e({uniforms:Os,vertexShader:Uu,fragmentShader:Fu,transparent:!0,depthWrite:!1}));va.visible=!1;kn.add(va);var yx=(()=>{let t=atob(Nu),A=new Uint8Array(t.length);for(let e=0;e<t.length;e++)A[e]=t.charCodeAt(e);return A})(),wx=(t,A)=>{let e=Math.min(1079,Math.max(0,Math.floor((A/Oe+.5)*1080))),n=Math.min(539,Math.max(0,Math.floor((.5-t/Math.PI)*540))),i=n*1080+e;return yx[i>>3]>>(i&7)&1},Ju=null;function xc(){return Math.max(24,Math.round(144*S.density))}function Mx(){let t=xc(),A=Math.PI/t,e=A*1.04,n=[],i=[],s=[];for(let d=0;d<t;d++){let p=-Math.PI/2+(d+.5)*A,g=Math.max(1,Math.round(Oe*Math.cos(p)/e));for(let x=0;x<g;x++){let f=[0,1,2,3].map(E=>ju(d*7+E,x*13+E*101,S.seed)),h=-Math.PI+(x+.5+(S.stagger&&d%2?.5:0)+(f[0]-.5)*S.jitter)*Oe/g;n.push(p,h),i.push(wx(p,h)),s.push(...f)}}let r=i.length,a=new bs,o=new Fn(2,2);a.index=o.index,a.setAttribute("position",o.getAttribute("position"));let c=new Float32Array(n),l=new Float32Array(i),u=new Float32Array(s);return a.setAttribute("aGeo",new Nn(c,2)),a.setAttribute("aLand",new Nn(l,1)),a.setAttribute("aRand",new Nn(u,4)),a.instanceCount=r,Ju={geo:c,land:l,rnd:u,n:r,cell:A},a}var St=null,ca="";function ju(t,A,e){let n=t*374761393+A*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function Ta(){let t=S.rings,A=Math.abs(S.flow)*S.loopSec,e=S.dir==="out"?-1:1;if(A<.5)return{F:0,period:t};let n=[];for(let s=1;s<=t;s++)t%s===0&&(S.stagger===0||s%2===0)&&s>=t/8&&n.push(s);for(let s=2;s<=12;s++)n.push(t*s);let i=n[0];for(let s of n)Math.abs(s-A)<Math.abs(i-A)&&(i=s);return{F:e*i,period:Math.min(i,t)}}function _c(){let t=S.rings,A=S.perRing,{period:e}=Ta();if(S.subject==="globe"){let c=["globe",xc(),S.seed,S.stagger,S.jitter.toFixed(3)].join();if(c===ca)return;ca=c;let l=Mx();St&&(St.geometry.dispose(),kn.remove(St)),St=new Ue(l,_x),St.frustumCulled=!1,kn.add(St);return}let n=[t,A,e,S.seed].join();if(n===ca)return;ca=n;let i=new bs,s=new Fn(2,2);i.index=s.index,i.setAttribute("position",s.getAttribute("position"));let r=new Float32Array(t*A*2),a=new Float32Array(t*A*4),o=0;for(let c=0;c<t;c++)for(let l=0;l<A;l++,o++){let u=c%e;r[o*2]=c,r[o*2+1]=l;for(let d=0;d<4;d++)a[o*4+d]=ju(u*7+d,l*13+d*101,S.seed)}i.setAttribute("aIdx",new Nn(r,2)),i.setAttribute("aRand",new Nn(a,4)),i.instanceCount=t*A,St&&(St.geometry.dispose(),kn.remove(St)),St=new Ue(i,xx),St.frustumCulled=!1,kn.add(St)}var yc=new Float32Array(512),Vs=new Ur(yc,512,1,Hr,Lt);Vs.minFilter=Vs.magFilter=je;Vs.needsUpdate=!0;iA.uLut.value=Vs;var zu="";function Qu(t,A){let e=hc(t,A),n=(hc(t,A+.001)-hc(t,A-.001))/(.002*t.length);return Math.sqrt(1+n*n)/e}function Sx(t){let e=0;for(let n=0;n<2048;n++){let i=(n+.5)/2048;e+=t.length/2048*Qu(t,i)}return e}function ks(){S.perRing=Math.max(6,Math.round(96*S.density)),At.perRing=S.perRing,Hs()}var bx=t=>{let A=pA("#camNote");A&&(A.textContent=t)},Ku=0,Ki=0;function ku(t){Ki=t,Ku=performance.now()}function Hs(){S.rings=Math.min(800,Math.max(20,Math.round(Sx(S)*S.perRing/Oe/S.aspect/2)*2)),At.rings=S.rings,ve(),Ee()}function Ex(t){let A=[t.length,t.rMouth,t.rThroat,t.flare,t.ribAmp,t.ribFreq].map(s=>s.toFixed(4)).join()+S.profile;if(A===zu)return;zu=A;let e=4096,n=new Float64Array(e+1);for(let s=0;s<e;s++){let r=(s+.5)/e;n[s+1]=n[s]+Qu(t,r)}let i=0;for(let s=0;s<512;s++){let r=s/511*n[e];for(;i<e&&n[i+1]<r;)i++;let a=(r-n[i])/Math.max(1e-12,n[i+1]-n[i]);yc[s]=(i+Math.min(1,Math.max(0,a)))/e}Vs.needsUpdate=!0}var Tx=new ke(4,4,{type:pt,samples:4}),tn=new qr(Gt,Tx);tn.addPass(new Yr(kn,Ke));var Hn=new Yi(new kA(256,256),.5,.5,.2),Px=Hn.setSize.bind(Hn);Hn.setSize=(t,A)=>{let e=1080/Math.max(A,1);Px(Math.max(2,Math.round(t*e)),1080)};tn.addPass(Hn);tn.addPass(new $r);var ui=new qi(Iu);ui.uniforms.uRes.value=new kA(1,1);tn.addPass(ui);function Ad(t,A){let e=t.length,n=A*e;if(S.path==="wave")return new N(t.bendX*e*.25*Math.sin(Oe*t.pathFreq*A),t.bendY*e*.25*Math.sin(Oe*t.pathFreq*A+1.5708),-n);if(S.path==="corkscrew"){let i=Oe*t.pathFreq*A,s=t.bendX*e*.2*A;return new N(s*Math.cos(i),s*Math.sin(i)+t.bendY*e*A*A,-n)}return new N(t.bendX*e*A*A,t.bendY*e*A*A,-n)}var ed=["camAz","camEl","camDist","camTarget","camRoll","fov","shiftX","shiftY"];function Cx(t,A){if(S.camMove==="off"||!S.camA||!S.camB)return t;let e=S.camMove==="pingpong"?.5-.5*Math.cos(Oe*A):A*A*(3-2*A),n={...t};for(let i of ed)n[i]=S.camA[i]+(S.camB[i]-S.camA[i])*e;return n}var rs=1,td=()=>S.gSpin?Math.round(S.gSpin*S.loopSec/360)||Math.sign(S.gSpin):0;function Dx(t,A){return S.gSnap==="on"?Oe*td()*A:S.gSpin*Re*t}function as(t,A,e,n){let i=S.loopSec,s=(A%i+i)%i,r=s/i,{F:a}=Ta();iA.uRings.value=S.rings,iA.uPerRing.value=S.perRing,iA.uLen.value=t.length,iA.uRM.value=t.rMouth,iA.uRT.value=t.rThroat,Ex(t),iA.uConformal.value=t.conformal,iA.uFlare.value=t.flare,iA.uCurve.value=t.curve,iA.uTwist.value=t.twist,iA.uStagger.value=S.stagger,iA.uJitter.value=t.jitter,iA.uBend.value.set(t.bendX,t.bendY),iA.uProfile.value=Yu.indexOf(S.profile),iA.uSection.value=["circle","polygon","petals"].indexOf(S.section),iA.uPath.value=["bend","wave","corkscrew"].indexOf(S.path),iA.uRibAmp.value=t.ribAmp,iA.uRibFreq.value=t.ribFreq,iA.uRibPhase.value=Oe*S.ribCycles*r,iA.uSides.value=t.sides,iA.uSecAmt.value=t.secAmt,iA.uSecRot.value=t.secRot*Re,iA.uSecTwist.value=t.secTwist,iA.uSquash.value=t.squash,iA.uPathFreq.value=t.pathFreq,iA.uFlow.value=a*r,iA.uPhase.value=r,iA.uSpin.value=Oe*S.spinTurns*r+t.spinDeg*Re;let o=r*r*(3-2*r);iA.uNW.value=t.noiseSpeed*s,iA.uNWL.value=t.noiseSpeed*i,iA.uNK.value=o,iA.uNNorm.value=1/Math.sqrt((1-o)**2+o*o);let c=t.energy;iA.uWarp.value=t.warp*c,iA.uWarpAng.value=t.warpAng,iA.uWarpLen.value=t.warpLen,iA.uSway.value=t.sway*c,iA.uSwayFreq.value=t.swayFreq,iA.uDotSize.value=t.dotSize,iA.uAspect.value=t.aspect,iA.uSizeVar.value=t.sizeVar,iA.uShimmer.value=t.shimmer*c,iA.uShimCycles.value=S.shimCycles,iA.uMouthFade.value=t.mouthFade,iA.uFarFade.value=t.farFade,iA.uDepthFog.value=t.depthFog,iA.uShapeRot.value=t.shapeRot*Re,iA.uAlign.value={lines:0,axis:1,camera:2}[S.align]??0,iA.uStreak.value=t.streak,iA.uArc.value=Ve(t.arc,1,360)*Re,iA.uArcStart.value=t.arcStart*Re,iA.uArcFeather.value=t.arcFeather*Re,iA.uScrOn.value=S.scrOn==="on"?1:0,iA.uScrAngle.value=t.scrAngle*Re,iA.uScrPos.value=t.scrPos,iA.uScrSoft.value=Math.max(.005,t.scrSoft),iA.uGrow.value=rs,iA.uGrowMode.value={throat:0,mouth:1,random:2}[S.growMode]??0,iA.uGrowSpread.value=t.growSpread,iA.uScatter.value=t.scatter,iA.uColorMode.value={random:0,length:1,arms:2}[S.colorMode]??0,iA.uArms.value=S.arms,iA.uIntensity.value=t.intensity,iA.uShape.value=$u.indexOf(S.shape),iA.uKeepTex.value=S.keepTex?1:0,iA.uPointSign.value=(S.point==="flow"?S.dir:S.point)==="out"?-1:1;let l=S.palette.slice(0,6),u=l.reduce((w,_)=>w+Math.max(0,+_[1]),0)||1,d=0;iA.uPalN.value=Math.max(1,l.length);for(let w=0;w<6;w++){let _=l[w]||l[l.length-1]||["#ffffff",1];iA.uPal.value[w].set(_[0]),d+=l[w]?Math.max(0,+_[1])/u:0,iA.uCum.value[w]=w<l.length-1?d:2}iA.uBgMode.value={solid:0,linear:1,radial:2}[S.bgMode]??0,iA.uBgA.value.set(S.bgA),iA.uBgB.value.set(S.bgB),iA.uBgAngle.value=t.bgAngle*Re,iA.uBgCenter.value.set(t.bgCX,1-t.bgCY),iA.uBgSpread.value=t.bgSpread,iA.uRes.value.set(e,n),ui.uniforms.uRes.value.set(e,n),ui.uniforms.uGrain.value=t.grain,ui.uniforms.uVig.value=t.vignette,ui.uniforms.uSeed.value=A*60%997,ui.uniforms.uScale.value=Math.max(1,n/1080),Hn.strength=t.bloom,Hn.radius=t.bloomRadius,Hn.threshold=t.bloomThresh,Hn.enabled=t.bloom>.001;let p=S.subject==="globe";if(va.visible=p,p){let w=t.sway*c,_=Dx(A,r)+t.gRock*Re*Math.sin(Oe*r);iA.uLat0.value=(t.gLat+w*6*(.65*Math.sin(Oe*r+1.3)+.35*Math.sin(2*Oe*r+4.1)))*Re,iA.uLon0.value=t.gLon*Re-_,iA.uRoll.value=(t.gRoll+w*4*Math.sin(Oe*r+3.3))*Re,iA.uGR.value=fc,iA.uCell.value=Math.PI/xc(),iA.uOceanSize.value=t.gOceanSize,iA.uLandOp.value=t.gLandOp,iA.uOceanOp.value=t.gOceanOp,iA.uLimbOp.value=t.gLimbOp,iA.uLimbSize.value=t.gLimbSize,iA.uBack.value=t.gBack,iA.uOceanCol.value.set(S.gOceanCol),iA.uPointSign.value=(S.point==="flow"?S.gSpin<0?"out":"in":S.point)==="out"?-1:1,iA.uWarpAng.value=t.warpAng,Os.uFill.value=t.gFill,Os.uRim.value=t.gRim,Os.uRimF.value=Math.sqrt(2*Math.max(t.gRimW,1e-4)),Os.uGrow.value=rs,va.scale.setScalar(Math.max(.5,1-t.warp*c-.005))}t=Cx(t,r);let g=p?new N:Ad(t,t.camTarget),x=t.driftAmp*c,f=S.driftCycles,h=Oe*r*f,E=(t.camAz+x*14*(.65*Math.sin(h+1.3)+.35*Math.sin(2*h+4.1)))*Re,b=(t.camEl+x*8*(.6*Math.sin(h+2.2)+.4*Math.sin(3*h+.7)))*Re,M=t.camDist*(1+x*.07*Math.sin(h+5)),O=(t.camRoll+x*3*Math.sin(2*h+3.3))*Re;Ke.position.set(g.x+M*Math.sin(E)*Math.cos(b),g.y+M*Math.sin(b),g.z+M*Math.cos(E)*Math.cos(b)),Ke.up.set(0,1,0),Ke.lookAt(g),Ke.rotateZ(O);let T=e/n,B=S.fit==="width"||S.fit==="auto"&&T<1?2*Math.atan(Math.tan(t.fov*Re/2)/T)/Re:t.fov;Ke.fov=B,Ke.aspect=e/n,Ke.far=p?t.camDist+fc*4:t.length*4+t.camDist*2,Math.abs(t.shiftX)+Math.abs(t.shiftY)>1e-4?Ke.setViewOffset(e,n,-t.shiftX*e,t.shiftY*n,e,n):Ke.clearViewOffset(),Ke.updateProjectionMatrix(),iA.uPxScale.value=n/(2*Math.tan(B*Re/2)),iA.uMinPx.value=t.minPx}var ns=pA("#stage"),es=!0,ay=performance.now(),xa=0,Pa=1,Ca=1,nd=1,xn=null,pc="move";Ie.addEventListener("contextmenu",t=>t.preventDefault());Ie.addEventListener("pointerdown",t=>{Ie.setPointerCapture(t.pointerId);let A=t.button===2?"move":t.shiftKey?pc==="orbit"?"move":"orbit":pc;xn={x:t.clientX,y:t.clientY,mode:A},Ie.dataset.mode=A});Ie.addEventListener("pointermove",t=>{if(!xn)return;let A=t.ctrlKey||t.metaKey||t.altKey?.2:1,e=(t.clientX-xn.x)*A,n=(t.clientY-xn.y)*A;xn.x=t.clientX,xn.y=t.clientY;let i=Ie.getBoundingClientRect();xn.mode==="orbit"?(S.camAz=(S.camAz-e*.3+540)%360-180,S.camEl=Ve(S.camEl+n*.3,-89,89),Ee(["camAz","camEl"])):xn.mode==="move"?(S.shiftX=Ve(S.shiftX+e/i.width,-1,1),S.shiftY=Ve(S.shiftY-n/i.height,-1,1),At.shiftX=S.shiftX,At.shiftY=S.shiftY,Ee(["shiftX","shiftY"])):(S.camRoll=Ve(S.camRoll+e*.3,-180,180),Ee(["camRoll"])),ve()});var id=()=>{xn=null,delete Ie.dataset.mode};Ie.addEventListener("pointerup",id);Ie.addEventListener("pointercancel",id);Ie.addEventListener("wheel",t=>{t.preventDefault();let A=t.ctrlKey||t.metaKey||t.altKey?.2:1,e=(t.deltaMode===1?t.deltaY*30:t.deltaY)*A;t.shiftKey?(S.fov=Ve(S.fov*Math.exp(e*8e-4),8,130),Ee(["fov"])):(S.camDist=Ve(S.camDist*Math.exp(e*.0012),.2,120),Ee(["camDist"])),ve()},{passive:!1});Ie.addEventListener("dblclick",()=>{S.shiftX=0,S.shiftY=0,Ee(["shiftX","shiftY"]),ve()});function wc(t){pc=t,document.querySelectorAll("[data-tool]").forEach(A=>A.setAttribute("aria-pressed",A.dataset.tool===t)),Ie.dataset.tool=t}document.querySelectorAll("[data-tool]").forEach(t=>t.onclick=()=>wc(t.dataset.tool));wc("move");window.addEventListener("keydown",t=>{if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName))return;let A={m:"move",o:"orbit",r:"roll"}[t.key.toLowerCase()];if(A&&!t.ctrlKey&&!t.metaKey){wc(A);return}let e=Ie.getBoundingClientRect(),n=t.shiftKey?10:1,i={ArrowLeft:[-n/e.width,0],ArrowRight:[n/e.width,0],ArrowUp:[0,n/e.height],ArrowDown:[0,-n/e.height]}[t.key];i&&(t.preventDefault(),S.shiftX=Ve(S.shiftX+i[0],-1,1),S.shiftY=Ve(S.shiftY+i[1],-1,1),Ee(["shiftX","shiftY"]),ve())});var Da=0,is=()=>es?Da:xa;function nn(){let t=ns.getBoundingClientRect(),A=!!document.fullscreenElement,e=A?t.width/t.height:S.outW/S.outH,n=A?t.width:t.width-24,i=A?t.height:t.height-24;n/i>e?n=i*e:i=n/e,n=Math.max(40,Math.floor(n)),i=Math.max(24,Math.floor(i)),Ie.style.width=n+"px",Ie.style.height=i+"px";let s=Math.min(window.devicePixelRatio||1,2)*nd;Gt.setPixelRatio(s),Gt.setSize(n,i,!1),tn.setPixelRatio(s),tn.setSize(n,i),Pa=Math.round(n*s),Ca=Math.round(i*s)}new ResizeObserver(nn).observe(ns);var Mc=!1,Hu=performance.now(),ha=0,uc=0,Vu=!1;function sd(t){if(requestAnimationFrame(sd),!Mc)try{Rx(t)}catch(A){Vu||(Vu=!0,Ea(A.stack||A.message||A))}}function Rx(t){let A=Math.min(.1,(t-Hu)/1e3);Hu=t;let e=1-Math.exp(-A*7);for(let a in S)typeof S[a]=="number"&&(At[a]=Sa.has(a)?S[a]:At[a]+(S[a]-At[a])*e);es&&!wa&&(Da+=A*At.speed);let n=is();if(Ki){let a=(Ki>0?S.introSec:S.outroSec||2)*1e3/Math.max(.05,S.speed),o=Ve((t-Ku)/a,0,1);rs=Ki>0?o:1-o,o>=1&&(Ki<0&&setTimeout(()=>{rs=1},600),Ki=0)}_c(),as(At,n,Pa,Ca),di.visible=!0,tn.render();let i=S.loopSec,s=(n%i+i)%i;wa||(pA("#scrub").value=s/i*1e3|0);let r=Math.max(.001,S.speed);pA("#time").textContent=(s/r).toFixed(2)+" / "+(i/r).toFixed(1)+"s"+(Math.abs(r-1)>.004?` \xB7 ${r.toFixed(2)}\xD7`:""),ha+=A,uc++,ha>.5&&(pA("#fpsMeter").textContent=Math.round(uc/ha)+" fps",ha=0,uc=0)}var ot=null;function rd(t){let A=URL.createObjectURL(t),e=new Image;/svg/i.test(t.type)||/\.svg$/i.test(t.name)?t.text().then(n=>{try{let i=new DOMParser().parseFromString(n,"image/svg+xml"),s=i.documentElement;if(s.nodeName.toLowerCase()!=="svg")throw 0;s.querySelectorAll("script,foreignObject").forEach(o=>o.remove()),s.querySelectorAll("*").forEach(o=>[...o.attributes].forEach(c=>{/^on/i.test(c.name)&&o.removeAttribute(c.name)}));let r=s.getAttribute("viewBox")||`0 0 ${parseFloat(s.getAttribute("width"))||100} ${parseFloat(s.getAttribute("height"))||100}`,a=[...s.childNodes].map(o=>new XMLSerializer().serializeToString(o)).join("");ot={...ot,svg:a,viewBox:r}}catch{ot={...ot,svg:null}}}):ot={...ot,svg:null},e.onload=()=>{let i=document.createElement("canvas");i.width=i.height=512;let s=i.getContext("2d"),r=e.naturalWidth||512,a=e.naturalHeight||512,o=512/Math.max(r,a);s.drawImage(e,(512-r*o)/2,(512-a*o)/2,r*o,a*o),ot={...ot,png:i.toDataURL("image/png")},bt.image=i,bt.colorSpace=ze,bt.generateMipmaps=!0,bt.minFilter=Zt,bt.anisotropy=8,bt.flipY=!0,bt.needsUpdate=!0,document.querySelectorAll(".shapePrev").forEach(c=>{let l=document.createElement("canvas");l.width=l.height=64,l.getContext("2d").drawImage(i,0,0,64,64),c.replaceChildren(l)}),document.querySelectorAll(".shapeName").forEach(c=>c.textContent=t.name),S.shape="custom",Ee(["shape"]),URL.revokeObjectURL(A)},e.onerror=()=>{document.querySelectorAll(".shapeName").forEach(n=>n.textContent="Could not read that file. Try an SVG, PNG or WebP."),URL.revokeObjectURL(A)},e.src=A}var Ix=2300,As=null;function ad(t){let A=pA("#refOverlay");A.hidden=!t||!As,A.style.opacity=S.refOpacity,document.querySelectorAll(".refShow").forEach(e=>e.checked=!A.hidden)}function Lx(t){As&&URL.revokeObjectURL(As),As=URL.createObjectURL(t);let A=new Image;A.onload=()=>{let e=yu(A,Ix);cs(Math.min(16384,A.naturalWidth),Math.min(16384,A.naturalHeight));let n={shape:e.shape,bgMode:e.bgMode,bgA:e.bgA,bgB:e.bgB,scrOn:e.scrOn};e.palette.length&&(n.palette=e.palette);for(let o of["bgAngle","bgCX","bgCY","bgSpread","scrAngle","scrPos","scrSoft"])o in e&&(n[o]=e[o]);Vn(n),S.density=e.density,ks(),as(S,is(),Pa,Ca);let i=Ad(S,.3).project(Ke),s=i.x*.5+.5,r=.5-i.y*.5;isFinite(s)&&isFinite(r)&&(S.shiftX=Ve(S.shiftX+(e.shiftX+.5-s),-1,1),S.shiftY=Ve(S.shiftY-(e.shiftY*-1+.5-r),-1,1)),ve(),Ee(),pA("#refOverlay").src=As,ad(!0);let a=`Matched: ${e.palette.length} colours, ${e.shape} dots, about ${e.info.comps.toLocaleString()} dots (density ${e.density}), ${e.bgMode} ${e.info.dark?"dark":"light"} background${e.scrOn==="on"?", faded on one side":""}. Size set to ${S.outW}\xD7${S.outH}. Now drag the view to line it up with the overlay.`;document.querySelectorAll(".refInfo").forEach(o=>o.textContent=a)},A.onerror=()=>document.querySelectorAll(".refInfo").forEach(e=>e.textContent="Could not read that image."),A.src=As}var _n=null,od=null,xt=[],ld="tunnel-formations",Gu=()=>{try{return JSON.parse(localStorage.getItem(ld)||"[]")}catch{return[]}},cd=()=>{try{return localStorage.setItem(ld,JSON.stringify(xt)),!0}catch{return!1}},Sc=()=>_n.collection("data/users/"+od),en=t=>{pA("#fnote").textContent=t};async function Ux(){try{if(window.claude?.use){let[t,A]=await Promise.all([window.claude.use("db"),window.claude.use("user")]),e=A?await A.id():null;t&&e&&(_n=t,od=e)}}catch{_n=null}await Fx()}async function Fx(){if(_n){let t=setTimeout(()=>en("Your saved formations are taking a while to load."),1e4);try{xt=(await Sc().where("kind","==","formation").get()).docs.map(e=>({id:e.id,...e.data()})),en("Saved to your account, so they follow you to other devices.")}catch{_n=null,xt=Gu(),en("Saved in this browser only.")}clearTimeout(t)}else xt=Gu(),en("Saved in this browser only. Use Download to keep a copy.");xt.sort((t,A)=>A.saved-t.saved),bc()}function Nx(){let A=Math.min(240,Math.round(240*S.outH/S.outW)),e=document.createElement("canvas");e.width=240,e.height=A;try{return e.getContext("2d").drawImage(Ie,0,0,240,A),e.toDataURL("image/jpeg",.7)}catch{return""}}async function hd(t){let A="f"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),e=S.shape==="custom"&&ot?JSON.stringify(ot):"",n={kind:"formation",name:(t||"").trim().slice(0,80)||`Formation ${xt.length+1}`,saved:Date.now(),settings:JSON.stringify(S),thumb:Nx(),shape:e.length<15e4?e:""};if(_n)try{await Sc().doc(A).set(n)}catch(i){en(i?.code==="quota_exceeded"?"Storage is full. Delete some formations first.":"Could not save to your account; kept in this browser."),_n=null}xt.unshift({id:A,...n}),_n||cd(),bc(),en(`Saved "${n.name}".`+(e&&!n.shape?" Your uploaded shape was too large to keep with it.":""))}async function Bx(t){if(xt=xt.filter(A=>A.id!==t),_n)try{await Sc().doc(t).delete()}catch{}else cd();bc()}function Ox(t,A){let e=new Image;e.onload=()=>{let n=document.createElement("canvas");n.width=n.height=512,n.getContext("2d").drawImage(e,0,0,512,512),bt.image=n,bt.colorSpace=ze,bt.minFilter=Zt,bt.needsUpdate=!0,document.querySelectorAll(".shapeName").forEach(i=>i.textContent=A||"Saved shape")},e.src=t}function zx(t){let A;try{A=JSON.parse(t.settings)}catch{en("That formation could not be read.");return}let e={};for(let n in Vt)n in A&&(typeof A[n]==typeof Vt[n]||Vt[n]===null)&&(e[n]=A[n]);if(t.shape)try{ot=JSON.parse(t.shape),ot.png&&Ox(ot.png,t.name+" shape")}catch{}else e.shape==="custom"&&(e.shape="circle");S={...structuredClone(Vt),...e},ba();for(let n of Sa)At[n]=S[n];ve(),Ee(),Gn(),Ws(),nn(),_t(),en(`Opened "${t.name}".`)}var kx=t=>new Date(t).toLocaleDateString(void 0,{day:"numeric",month:"short"})+", "+new Date(t).toLocaleTimeString(void 0,{hour:"2-digit",minute:"2-digit"});function bc(){let t=pA("#flist");if(t.textContent="",!xt.length){let A=document.createElement("p");A.className="note",A.textContent="Nothing saved yet. Name the current view and press Save.",t.append(A);return}for(let A of xt){let e=document.createElement("div");e.className="fcard";let n=document.createElement("img");n.alt="",typeof A.thumb=="string"&&A.thumb.startsWith("data:image/")&&(n.src=A.thumb);let i=document.createElement("b");i.textContent=A.name;let s=document.createElement("small");s.textContent=kx(A.saved);let r=document.createElement("button");r.type="button",r.textContent="Open",r.onclick=()=>zx(A);let a=document.createElement("button");a.type="button",a.textContent="Delete",a.className="ghost",a.onclick=()=>{a.dataset.sure?Bx(A.id):(a.dataset.sure=1,a.textContent="Sure?",setTimeout(()=>{delete a.dataset.sure,a.textContent="Delete"},3e3))};let o=document.createElement("div");o.className="fmeta",o.append(i,s);let c=document.createElement("div");c.className="facts",c.append(r,a),e.append(n,o,c),t.append(e)}}var Ht=[JSON.stringify(S)],yn=0,mc;function Wu(){Ht&&(clearTimeout(mc),mc=setTimeout(()=>{let t=JSON.stringify(S);t!==Ht[yn]&&(Ht.splice(yn+1),Ht.push(t),Ht.length>200&&Ht.shift(),yn=Ht.length-1,Ec())},450))}function ud(t){S=JSON.parse(t);for(let A of Sa)At[A]=S[A];try{localStorage.setItem("tunnel-v1",t)}catch{}Ee(),Gn(),Ws(),nn(),_t(),Ec()}function dd(){clearTimeout(mc),yn>0&&ud(Ht[--yn])}function fd(){yn<Ht.length-1&&ud(Ht[++yn])}function Ec(){pA("#undo").disabled=yn<=0,pA("#redo").disabled=yn>=Ht.length-1}var Hx=[["Subject",[["subject","subjectseg"]]],["Look",[["look","looks"],["palette","palette"],["colorMode","Colour mode",["random","length","arms"],["Random mix","Gradient along tunnel","Spiral arms"]],["arms","Arms",1,32,1],["intensity","Brightness",0,3,.01],["bgMode","Background",["solid","linear","radial"],["Solid","Linear gradient","Radial gradient"]],["bgA","Colour A","color"],["bgB","Colour B","color"],["bgAngle","Gradient angle",-180,180,1,"\xB0"],["bgCX","Radial centre X",0,1,.01],["bgCY","Radial centre Y",0,1,.01],["bgSpread","Radial spread",.1,3,.01]]],["Camera",[["cam","cams"],["camAz","Orbit",-180,180,.5,"\xB0"],["camEl","Elevation",-89,89,.5,"\xB0"],["camDist","Distance",.2,120,.1],["camTarget","Look-at depth",0,1,.005],["camRoll","Roll",-180,180,.5,"\xB0"],["fov","Lens (FOV)",8,130,.5,"\xB0"],["shiftX","Position in frame X",-1,1,.001],["shiftY","Position in frame Y",-1,1,.001],["fit","Lens fit",["auto","height","width"],["Auto (shorter side)","Keep height","Keep width"]],["driftAmp","Organic drift",0,2,.01],["driftCycles","Drift cycles per loop",1,6,1]]],["Globe",[["gSpin","Spin speed",-60,60,.1,"\xB0/s"],["gSnap","Spin timing",["on","off"],["Whole turns per loop (seamless)","Exact speed (for timed videos)"]],["gRock","Rocking back and forth",0,45,.5,"\xB0"],["gLat","Facing latitude",-90,90,.1,"\xB0"],["gLon","Facing longitude",-180,180,.1,"\xB0"],["gRoll","Tilt on screen",-180,180,.1,"\xB0"],["gLandOp","Land dot brightness",0,1,.01],["gOceanOp","Ocean dots",0,1,.01],["gOceanSize","Ocean dot size",0,1.5,.01],["gOceanCol","Ocean dot colour","color"],["gLimbOp","Edge fade",0,1,.01],["gLimbSize","Edge shrink",0,1,.01],["gBack","Far side showing through",0,1,.01],["gFill","Glass fill",0,2,.01],["gRim","Rim light",0,3,.01],["gRimW","Rim width",0,.05,5e-4]]],["Tunnel",[["tshape","tshapes"],["profile","Profile",Yu,["Funnel","Wormhole (flared both ends)","Straight tube","Cone","Bulb","Trumpet"]],["section","Cross-section",["circle","polygon","petals"],["Circle","Polygon","Petals / flower"]],["sides","Sides / petals",3,16,1],["secAmt","Section strength",0,1,.01],["secRot","Section rotation",-180,180,1,"\xB0"],["secTwist","Section twist (turns)",-3,3,.01],["squash","Squash (oval)",-.8,.8,.01],["path","Path",["bend","wave","corkscrew"],["Bend","Wave / S-curve","Corkscrew"]],["pathFreq","Path waves / turns",.25,6,.05],["ribAmp","Ribs depth",0,.6,.005],["ribFreq","Ribs count",0,40,.5],["ribCycles","Ribs travel per loop",-6,6,1,"int"],["length","Length",5,200,.5],["rMouth","Mouth radius",.5,80,.1],["rThroat","Throat radius",.05,20,.05],["flare","Flare",0,20,.05],["bendX","Bend / path amount X",-2,2,.01],["bendY","Bend / path amount Y",-2,2,.01],["twist","Spiral twist (turns)",-4,4,.01],["conformal","Even cell spacing",0,1,.01],["curve","Ring spacing curve",.2,2.5,.01],["squareCells","button"]]],["Dots",[["shape","shapes"],["align","Shapes align to",["lines","axis","camera"],["The motion lines (tunnel spiral / globe spin)","The axis (tunnel length / globe north)","Face the camera"]],["streak","Streak length",0,1,.01],["density","Density",.25,4,.01],["rings","Rings",20,800,2,"int"],["perRing","Dots per ring",6,600,1,"int"],["dotSize","Dot size",.02,1.5,.005],["aspect","Stretch",.2,5,.01],["sizeVar","Size variation",0,1,.01],["shapeRot","Shape rotation",-180,180,1,"\xB0"],["stagger","Stagger rows",0,1,1,"int"],["jitter","Jitter",0,1,.01],["mouthFade","Edge fade (mouth)",0,1,.01],["farFade","Fade (far end)",0,1,.01],["depthFog","Depth fog",0,1,.01],["minPx","Tiny-dot fade (px)",0,4,.05],["seed","Random seed",1,999,1,"int"]]],["Visible area",[["arc","Arc coverage",10,360,1,"\xB0"],["arcStart","Arc rotation",-180,180,1,"\xB0"],["arcFeather","Arc edge softness",0,120,1,"\xB0"],["scrOn","Screen fade",["off","on"],["Off","On"]],["scrAngle","Fade direction",-180,180,1,"\xB0"],["scrPos","Fade position",-1,1,.005],["scrSoft","Fade softness",.01,1.5,.005]]],["Build-in",[["growBtns","growbtns"],["growMode","Builds from",["throat","mouth","random"],["Tunnel far end / globe centre","Tunnel mouth / globe edge","Everywhere at random"]],["introSec","Build-in time",.5,20,.1,"s"],["outroSec","Dissolve time (0 = none)",0,20,.1,"s"],["growSpread","Wave spread",0,5,.05],["scatter","Scatter distance",0,6,.05]]],["Camera move",[["cammove","cammove"],["camMove","Move",["off","pingpong","once"],["Off","A to B and back (loops)","A to B once (openers)"]]]],["Speed",[["speed","Master speed",.05,4,.01,"\xD7"],["speedBtns","speedbtns"],["flow","Flow speed",0,30,.1,"/s"],["spinTurns","Spin (turns per loop)",-4,4,1,"int"],["noiseSpeed","Warp speed",0,2,.01],["driftCycles","Camera drift speed (cycles per loop)",1,6,1,"int"],["shimCycles","Shimmer speed (cycles per loop)",1,12,1,"int"],["ribCycles","Ribs travel per loop",-6,6,1,"int"],["loopSec","Loop length",2,120,.5,"s"],["introSec","Build-in time",.5,20,.1,"s"],["outroSec","Dissolve time (0 = none)",0,20,.1,"s"]]],["Motion",[["energy","Motion energy",0,3,.01],["loopSec","Loop length",2,120,.5,"s"],["dir","Direction",["in","out"],["Inward, into the tunnel","Outward, towards the viewer"]],["flow","Flow speed",0,30,.1,"/s"],["point","Shapes point",["flow","in","out"],["With the motion","Inward","Outward"]],["spinTurns","Spin (turns per loop)",-4,4,1,"int"],["spinDeg","Rotation",-180,180,.5,"\xB0"],["warp","Organic warp",0,.6,.002],["warpAng","Warp scale around",0,6,.05],["warpLen","Warp scale along",0,12,.05],["sway","Body sway",0,2,.01],["swayFreq","Sway waviness",0,6,.05],["noiseSpeed","Warp speed",0,2,.01],["shimmer","Dot shimmer",0,1,.01],["shimCycles","Shimmer cycles per loop",1,12,1,"int"]]],["Glow and finish",[["bloom","Glow strength",0,3,.01],["bloomRadius","Glow radius",0,1.5,.01],["bloomThresh","Glow threshold",0,1,.01],["grain","Film grain",0,1,.01],["vignette","Vignette",0,1,.01]]]],Vx=[["subject","subjectseg"],["scene","scenes"],["look","looks"],["shape","shapes"],["density","Density",.25,4,.01],["dotSize","Dot size",.02,1.5,.005],["streak","Streak length",0,1,.01],["dir","Direction",["in","out"],["Inward, into the tunnel","Outward, towards the viewer"]],["speed","Master speed",.05,4,.01,"\xD7"],["speedBtns","speedbtns"],["flow","Flow speed",0,30,.1,"/s"],["gSpin","Spin speed",-60,60,.1,"\xB0/s"],["gOceanOp","Ocean dots",0,1,.01],["gBack","Far side showing through",0,1,.01],["noiseSpeed","Warp speed",0,2,.01],["energy","Motion energy",0,3,.01],["arc","Arc coverage",10,360,1,"\xB0"],["arcStart","Arc rotation",-180,180,1,"\xB0"],["scrOn","Screen fade",["off","on"],["Off","On"]],["scrAngle","Fade direction",-180,180,1,"\xB0"],["bloom","Glow",0,3,.01],["growBtns","growbtns"],["ref","refimg"]],ua=t=>{let A=Math.abs(t)*S.speed/S.loopSec;return A===0?"off":A>=1?`${A.toFixed(2)} per second`:`one every ${(1/A).toFixed(1)}s`},Gx={flow:()=>{let{F:t}=Ta();return t===0?"Still":`${Math.abs(t)} rings per loop, seamless (${Math.abs(t/S.loopSec*S.speed).toFixed(2)}/s on screen)`},speed:()=>`Loop lasts ${(S.loopSec/S.speed).toFixed(1)}s, seamless`,spinTurns:()=>S.spinTurns?"Turn: "+ua(S.spinTurns):"No spin",driftCycles:()=>"Sway: "+ua(S.driftCycles),shimCycles:()=>"Twinkle: "+ua(S.shimCycles),ribCycles:()=>S.ribCycles?"Rib passes: "+ua(S.ribCycles):"Ribs still",gSpin:()=>{if(!S.gSpin)return"Still";let t=td();return S.gSnap==="on"?`${Math.abs(t)} turn${Math.abs(t)>1?"s":""} per ${S.loopSec}s loop, seamless (${(t*360/S.loopSec*S.speed).toFixed(1)}\xB0/s on screen)`:`${(S.gSpin*S.speed).toFixed(1)}\xB0/s exact; loops only if the video length fits`},noiseSpeed:()=>S.speed!==1?`${(S.noiseSpeed*S.speed).toFixed(2)} on screen after master speed`:""},Gs={},da=(t,A)=>A>=1?String(Math.round(t)):(+t).toFixed(A<.01?3:2);function kt(t,A,e){if(t==="subject"&&A!==S.subject){Vn(A==="globe"?Bs:Ma),ks();return}S[t]=A,(Sa.has(t)||typeof A!="number")&&(At[t]=A),ve(),pd(),e&&Ee()}function Vn(t){t.subject==="tunnel"&&S.subject==="globe"&&(t={...Ma,...t});for(let A in t)S[A]=structuredClone(t[A]);ve(),Ee(),Gn(),nn()}var Fs=(t,A)=>{(Gs[t]||=[]).push(A)},Wx=new Set(["tshape","camTarget","flow","dir","rings","perRing","mouthFade","farFade","ribCycles","spinTurns","spinDeg","warpLen","swayFreq","ref","squareCells"]),Xx=(t,A)=>t.startsWith("g")&&t.length>1&&t[1]===t[1].toUpperCase()&&t!=="growBtns"&&t!=="growMode"&&t!=="growSpread"?"globe":Wx.has(t)?"tunnel":"";function qx(){let t=pA("#panel-body");t.textContent="";for(let A in Gs)delete Gs[A];for(let[A,e]of Hx){let n=document.createElement("details");n.open=["Look","Camera","Globe"].includes(A),A==="Tunnel"&&(n.dataset.subj="tunnel"),A==="Globe"&&(n.dataset.subj="globe"),n.innerHTML=`<summary>${A}</summary>`;let i=document.createElement("div");i.className="grp",n.append(i),Xu(e,i),t.append(n)}Xu(Vx,pA("#simple-body")),Gn(),Ee()}function Xu(t,A){for(let e of t){let n=A.children.length;Yx(e,A);let i=Xx(e[0],e[1]);if(i)for(let s=n;s<A.children.length;s++)A.children[s].dataset.subj=i}}function Yx(t,A){{let[e,n]=t,i=document.createElement("div");if(i.className="row",n==="subjectseg"){i.className="row",i.innerHTML='<label>What to show</label><div class="seg subj"><button type="button" data-subject="tunnel">Tunnel</button><button type="button" data-subject="globe">Globe</button></div>',i.querySelectorAll("[data-subject]").forEach(r=>r.onclick=()=>kt("subject",r.dataset.subject,!0)),Fs("subject",r=>i.querySelectorAll("[data-subject]").forEach(a=>a.classList.toggle("on",a.dataset.subject===r))),A.append(i);return}if(n==="looks"||n==="tshapes"||n==="cams"||n==="shapes"||n==="scenes"){let r=n==="scenes"?Object.keys(cc):n==="tshapes"?Object.keys(zs):n==="looks"?Object.keys(pa):n==="cams"?Object.keys(ma):null;if(n==="shapes"){i.className="shapes",i.innerHTML=$u.slice(0,7).map(u=>`<button type="button" class="sh" data-s="${u}" title="${u}">${$x(u)}</button>`).join("")+'<label class="sh up" title="Upload your own shape (SVG, PNG or WebP)"><input class="shapeFile" type="file" accept=".svg,image/svg+xml,image/png,image/webp"><span class="shapePrev">+</span></label>',i.querySelectorAll(".sh[data-s]").forEach(u=>u.onclick=()=>kt("shape",u.dataset.s,!0)),i.querySelector(".shapeFile").onchange=u=>u.target.files[0]&&rd(u.target.files[0]),A.append(i);let c=document.createElement("div");c.className="row note",c.innerHTML='<span class="shapeName">Pick a shape, or press + to upload your own SVG. Drop a file anywhere on the panel too.</span>',A.append(c);let l=document.createElement("label");l.className="row chk",l.innerHTML=`<input type="checkbox"> Keep the uploaded shape's own colours`,A.append(l),l.querySelector("input").onchange=u=>kt("keepTex",u.target.checked),Fs("keepTex",u=>l.querySelector("input").checked=u);return}let a={scenes:"Start from a scene",tshapes:"Tunnel shape preset",looks:"Look preset",cams:"Camera preset"}[n];i.innerHTML=`<label>${a}</label><select${n==="scenes"?' class="scenesel"':""}><option value="">Choose\u2026</option>${r.map((c,l)=>`<option value="${l}">${c}</option>`).join("")}</select>`;let o=i.querySelector("select");o.onchange=()=>{if(o.value==="")return;let c=+o.value;if(n==="scenes"){let l=cc[Object.keys(cc)[c]];Vn(l),l.density?ks():Hs()}else n==="tshapes"?(Vn(zs[Object.keys(zs)[c]]),Hs()):Vn(n==="looks"?pa[Object.keys(pa)[c]]:ma[Object.keys(ma)[c]]);n!=="scenes"?o.value="":document.querySelectorAll("select.scenesel").forEach(l=>l.value=o.value)},A.append(i);return}if(n==="button"){i.innerHTML='<button type="button" style="width:100%">Make cells square (sets ring count)</button>',i.querySelector("button").onclick=Hs,A.append(i);return}if(n==="speedbtns"){i.className="btns",i.innerHTML=[.25,.5,1,1.5,2].map(r=>`<button type="button" data-sp="${r}">${r}\xD7</button>`).join(""),i.querySelectorAll("button").forEach(r=>r.onclick=()=>{kt("speed",+r.dataset.sp),Ee(["speed"])}),A.append(i);return}if(n==="growbtns"){i.className="btns",i.innerHTML='<button type="button" id="playBuild">Preview build-in</button><button type="button" id="playOut">Preview dissolve</button>',i.querySelector("#playBuild").onclick=()=>ku(1),i.querySelector("#playOut").onclick=()=>ku(-1),A.append(i);return}if(n==="cammove"){i.className="btns",i.innerHTML='<button type="button" data-ab="A">Set A from view</button><button type="button" data-ab="B">Set B from view</button>',i.querySelectorAll("[data-ab]").forEach(a=>a.onclick=()=>{let o={};for(let c of ed)o[c]=S[c];S["cam"+a.dataset.ab]=o,S.camMove==="off"&&S.camA&&S.camB&&(S.camMove="pingpong"),ve(),Ee(),bx(`Camera ${a.dataset.ab} saved.`+(S.camA&&S.camB?" The move is on.":" Now set the other one."))}),A.append(i);let r=document.createElement("div");r.className="row note",r.id="camNote",r.textContent="Frame the first view, press Set A. Frame the second, press Set B.",A.append(r);return}if(n==="refimg"){i.className="grp ref",i.innerHTML=`<label class="filebtn"><input type="file" accept="image/jpeg,image/png,image/webp"><span>Match a reference image (JPG or PNG)</span></label>
          <div class="note refInfo">Sets colours, background, framing, the faded side, dot shape and density from the image. Then line up the camera by eye with the overlay.</div>
          <label class="chk"><input type="checkbox" class="refShow"> Show the image over the view</label>
          <div class="rng"><input type="range" class="refOp" min="0" max="1" step="0.01" aria-label="Overlay opacity"><span></span><span></span></div>`,i.querySelector("input[type=file]").onchange=a=>a.target.files[0]&&Lx(a.target.files[0]),i.querySelector(".refShow").onchange=a=>ad(a.target.checked);let r=i.querySelector(".refOp");r.value=S.refOpacity,r.oninput=()=>{S.refOpacity=+r.value,pA("#refOverlay").style.opacity=r.value,ve()},A.append(i);return}if(n==="palette"){i.className="pal",i.id="pal",A.append(i);return}let s=t[1];if(Array.isArray(t[2])){i.innerHTML=`<label>${s}</label><select>${t[2].map((a,o)=>`<option value="${a}">${t[3][o]}</option>`).join("")}</select>`;let r=i.querySelector("select");r.onchange=()=>kt(e,r.value),Fs(e,a=>r.value=a)}else if(t[2]==="color"){i.innerHTML=`<label>${s}</label><input type="color">`;let r=i.querySelector("input");r.oninput=()=>kt(e,r.value),Fs(e,a=>r.value=a)}else{let[,,r,a,o,c]=t;i.innerHTML=`<label>${s}<small class="hint" data-h="${e}"></small></label><div class="rng"><input type="range" min="${r}" max="${a}" step="${o}"><input type="number" min="${r}" max="${a}" step="${o}"><span>${c&&c!=="int"?c:""}</span></div>`;let[l,u]=i.querySelectorAll("input"),d=c==="int"||o>=1,p=g=>{let x=+g;return isFinite(x)?(x=Math.min(a,Math.max(r,x)),d&&(x=Math.round(x)),(e==="rings"||e==="outW"||e==="outH")&&(x=Math.round(x/2)*2),x):null};l.oninput=()=>{let g=p(l.value);u.value=da(g,o),kt(e,g),e==="density"&&ks()},u.onchange=()=>{let g=p(u.value);g!==null&&(l.value=g,u.value=da(g,o),kt(e,g),e==="density"&&ks())},l.ondblclick=()=>{let g=Vt[e];l.value=g,u.value=da(g,o),kt(e,g)},Fs(e,g=>{l.value=g,u.value=da(g,o)})}A.append(i)}}function $x(t){return`<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">${{circle:'<circle cx="12" cy="12" r="7"/>',triangle:'<path d="M12 4 20 18H4z"/>',square:'<rect x="5.5" y="5.5" width="13" height="13"/>',diamond:'<path d="M12 3 21 12 12 21 3 12z"/>',ring:'<circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" stroke-width="3"/>',plus:'<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',star:'<path d="m12 3 2.6 6 6.4.5-4.9 4.2 1.5 6.3L12 16.6 6.4 20l1.5-6.3L3 9.5 9.4 9z"/>'}[t]}</svg>`}function Gn(){let t=pA("#pal");t&&(t.innerHTML="<label>Dot palette <small>colour and share</small></label>"+S.palette.map((A,e)=>`<div class="sw"><input type="color" value="${A[0]}" data-i="${e}"><input type="number" min="0" max="100" value="${A[1]}" data-w="${e}" aria-label="Share"><button type="button" data-x="${e}" aria-label="Remove colour">\xD7</button></div>`).join("")+'<div class="palbtns"><button type="button" id="palAdd">Add colour</button><button type="button" id="palSvg">Use SVG colours</button></div>',t.querySelectorAll("[data-i]").forEach(A=>A.oninput=()=>{S.palette[+A.dataset.i][0]=A.value,ve()}),t.querySelectorAll("[data-w]").forEach(A=>A.onchange=()=>{S.palette[+A.dataset.w][1]=Math.max(0,+A.value||0),ve()}),t.querySelectorAll("[data-x]").forEach(A=>A.onclick=()=>{S.palette.length>1&&(S.palette.splice(+A.dataset.x,1),ve(),Gn())}),pA("#palAdd").onclick=()=>{S.palette.length<6&&(S.palette.push(["#ffffff",10]),ve(),Gn())},pA("#palSvg").onclick=()=>{S.palette=structuredClone(dc),ve(),Gn()})}function Ee(t){document.body.dataset.subj=S.subject;for(let A of t||Object.keys(Gs))(Gs[A]||[]).forEach(e=>e(S[A]));document.querySelectorAll(".sh[data-s]").forEach(A=>A.classList.toggle("on",A.dataset.s===S.shape)),document.querySelector(".sh.up")?.classList.toggle("on",S.shape==="custom"),pd()}function pd(){if(pA("#durNote"))try{_t()}catch{}document.querySelectorAll(".hint").forEach(t=>{let A=Gx[t.dataset.h];t.textContent=A?A():""})}var Ns=null,Zx=!1,Jx=()=>!!(window.claude&&window.claude.use)||window.top!==window.self;async function md(){if(Ns)return Ns;for(let t=0;t<40&&!(window.claude&&window.claude.use);t++)await new Promise(A=>setTimeout(A,250));if(window.claude&&window.claude.use)try{Ns=await window.claude.use("downloads")}catch{Ns=null}return Zx=!0,Ns}md();var fa={declined:"Save cancelled.",rate_limited:"A save window is already open, or too many saves just now. Wait a few seconds and press Export again.",host_unavailable:"This Claude app can't save files (some mobile apps). Open the tool in a web browser on a computer to export.",too_large:"This file is too large for this app. Try a smaller size or a shorter video.",rejected_extension:"This file type can't be saved here.",extension_not_enabled:"This file type is switched off here.",unavailable:"Saving files isn't available in this view. Open the tool link directly in Chrome, Edge or Safari on a computer, signed in to Claude, then export again."};async function _a(t,A){let e=await md();if(e){try{await e.save({filename:t,data:A}),qe(`Saved ${t}`)}catch(i){let s=i?.code||"unavailable";qe(fa[s]||fa.unavailable),fa[s]||console.warn("save failed",i)}return}if(Jx()){qe(fa.unavailable);return}let n=document.createElement("a");n.href=URL.createObjectURL(A),n.download=t,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),6e4),qe(`Saved ${t}`)}var qe=t=>{pA("#status").textContent=t},os=t=>Math.max(2,Math.round(t/2)*2);function gd(t,A){Mc=!0,Gt.setPixelRatio(1),Gt.setSize(t,A,!1),tn.setPixelRatio(1),tn.setSize(t,A)}function vd(){Mc=!1,nn()}function Tc(t,A,e,n){_c(),as(S,t,A,e),n?(di.visible=!1,iA.uTransparent.value=1,Gt.setRenderTarget(null),Gt.clear(),Gt.render(kn,Ke)):(di.visible=!0,iA.uTransparent.value=0,tn.render()),iA.uTransparent.value=0,di.visible=!0}var ya=()=>new Date().toTimeString().slice(0,8).replace(/:/g,""),jx=(t,A,e,n)=>`${S.subject}_${n?n.replace(/[^a-z0-9]+/gi,"-").toLowerCase()+"_":""}${t}x${A}.${e}`,Qx=t=>`tunnel_${S.outW}x${S.outH}_${ya()}.${t}`,ss=!1,ga=!1,gc=()=>new Promise(t=>{let A=new MessageChannel;A.port1.onmessage=()=>t(),A.port2.postMessage(0)});async function xd(t,A,e){if(e==="svg"){_c(),as(S,is(),t,A),Ke.updateMatrixWorld();let{svg:s,count:r}=Eu({U:iA,camera:Ke,lut:yc,P:{...S,__period:Ta().period},W:t,H:A,custom:ot,includeBg:!S.transparent,globeData:Ju});return as(At,is(),Pa,Ca),qe(`SVG has ${r.toLocaleString()} dots.`),new Blob([s],{type:"image/svg+xml"})}let n=Gt.capabilities.maxTextureSize;if(t>n||A>n)throw new Error(`this graphics card caps renders at ${n}px a side`);gd(t,A),Tc(is(),t,A,e==="png"&&S.transparent);let i=await new Promise(s=>Ie.toBlob(s,e==="jpg"?"image/jpeg":"image/png",.95));if(vd(),!i)throw new Error("the browser could not encode that size");return i}async function Kx(t,A,e){if(!("VideoEncoder"in window))throw new Error("this browser cannot encode video; use a current Chrome, Edge or Safari");t=os(t),A=os(A);let n=+S.fps,i=Math.max(.05,S.speed),s=S.incIntro?Math.round(S.introSec/i*n):0,r=S.incOutro?Math.round((S.outroSec||2)/i*n):0,a=Math.max(2,Math.round(S.loopSec/i*n)),o=S.durMode==="time",c=o?Math.max(1,Math.round(Rc()*n)):a*S.loops,l=s+c+r,u=S.mbps*1e6,d=[["avc","avc1.640034"],["avc","avc1.640033"],["avc","avc1.64003C"],["avc","avc1.640028"],["avc","avc1.4D0034"],["vp9","vp09.00.51.08"],["av1","av01.0.16M.08"]],p=null,g=null;for(let[b,M]of d){let O={codec:M,width:t,height:A,bitrate:u,framerate:n,...b==="avc"?{avc:{format:"avc"}}:{}};try{if((await VideoEncoder.isConfigSupported(O)).supported){p=O,g=b;break}}catch{}}if(!p)throw new Error(`no video encoder here supports ${t}\xD7${A}; try a smaller size`);let x=new _u({target:new jl,video:{codec:g,width:t,height:A,frameRate:n},fastStart:"in-memory"}),f=null,h=new VideoEncoder({output:(b,M)=>x.addVideoChunk(b,M),error:b=>{f=b}});h.configure(p),gd(t,A);let E=performance.now();try{for(let b=0;b<l&&!ss&&!f;b++){rs=b<s?b/s:b>=s+c?1-(b-s-c+1)/r:1,Tc(b<s||o?(b-s)/n*i:(b-s)*S.loopSec/a,t,A,!1);let M=new VideoFrame(Ie,{timestamp:Math.round(b*1e6/n),duration:Math.round(1e6/n)});for(h.encode(M,{keyFrame:b%(n*2)===0}),M.close();h.encodeQueueSize>4;)await gc();if(b%3===0){let O=(performance.now()-E)/1e3,T=O/(b+1)*(l-b-1);pA("#bar").style.width=((b+1)/l*100).toFixed(1)+"%",qe(`${e?e+": ":""}frame ${b+1} of ${l}, about ${Math.ceil(T)}s left`),await gc()}}}finally{rs=1,vd()}if(ss)throw h.close(),new Error("cancelled");if(f)throw f;return await h.flush(),x.finalize(),new Blob([x.target.buffer],{type:"video/mp4"})}async function Pc(t){if(ga)return;ga=!0,ss=!1,pA("#cancel").hidden=!1,document.querySelectorAll(".expbtn").forEach(n=>n.disabled=!0);let A=S.format,e=A==="mp4"?"mp4":A;try{let n=[];for(let i=0;i<t.length&&!ss;i++){let[s,r,a]=t[i];qe(`Rendering ${s} ${r}\xD7${a} (${i+1} of ${t.length})\u2026`);let o=A==="mp4"?await Kx(r,a,t.length>1?`${s} (${i+1}/${t.length})`:""):await xd(r,a,A);n.push({name:jx(os(r),os(a),e,t.length>1?s:""),blob:o}),await gc()}if(ss)throw new Error("cancelled");if(n.length===1){let i=n[0];await _a(i.name.replace("."+e,`_${ya()}.${e}`),i.blob)}else{qe("Packing the zip\u2026");let i=await t_(n);await _a(`tunnel_backdrops_${ya()}.zip`,i)}}catch(n){qe(n.message==="cancelled"?"Export cancelled.":"Export stopped: "+(n.message||n))}ga=!1,pA("#cancel").hidden=!0,pA("#bar").style.width="0",document.querySelectorAll(".expbtn").forEach(n=>n.disabled=!1)}var A_=(()=>{let t=new Uint32Array(256);for(let A=0;A<256;A++){let e=A;for(let n=0;n<8;n++)e=e&1?3988292384^e>>>1:e>>>1;t[A]=e>>>0}return t})();function e_(t){let A=4294967295;for(let e=0;e<t.length;e++)A=A_[(A^t[e])&255]^A>>>8;return(A^4294967295)>>>0}async function t_(t){let A=[],e=[],n=0;for(let r of t){let a=new Uint8Array(await r.blob.arrayBuffer()),o=new TextEncoder().encode(r.name),c=e_(a),l=new DataView(new ArrayBuffer(30));l.setUint32(0,67324752,!0),l.setUint16(4,20,!0),l.setUint32(14,c,!0),l.setUint32(18,a.length,!0),l.setUint32(22,a.length,!0),l.setUint16(26,o.length,!0),A.push(l.buffer,o,a);let u=new DataView(new ArrayBuffer(46));u.setUint32(0,33639248,!0),u.setUint16(4,20,!0),u.setUint16(6,20,!0),u.setUint32(16,c,!0),u.setUint32(20,a.length,!0),u.setUint32(24,a.length,!0),u.setUint16(28,o.length,!0),u.setUint32(42,n,!0),e.push(u.buffer,o),n+=30+o.length+a.length}let i=e.reduce((r,a)=>r+a.byteLength,0),s=new DataView(new ArrayBuffer(22));return s.setUint32(0,101010256,!0),s.setUint16(8,t.length,!0),s.setUint16(10,t.length,!0),s.setUint32(12,i,!0),s.setUint32(16,n,!0),new Blob([...A,...e,s.buffer],{type:"application/zip"})}function n_(t,A){let e=26/Math.max(t,A);return`<i style="width:${Math.max(4,t*e).toFixed(1)}px;height:${Math.max(4,A*e).toFixed(1)}px"></i>`}function Ws(){pA("#tpl").innerHTML=ts.map((t,A)=>`<div class="tp${S.outW===t[2]&&S.outH===t[3]?" on":""}" data-i="${A}">
    <button type="button" class="tpsel" data-i="${A}" title="Preview at this size">${n_(t[2],t[3])}<b>${t[0]}</b><small>${t[1]} \xB7 ${t[2]}\xD7${t[3]}</small></button>
    <label class="tpchk" title="Include in batch export"><input type="checkbox" data-b="${A}" ${S.batch.includes(A)?"checked":""}><span>Batch</span></label></div>`).join(""),document.querySelectorAll(".tpsel").forEach(t=>t.onclick=()=>cs(ts[+t.dataset.i][2],ts[+t.dataset.i][3])),document.querySelectorAll("[data-b]").forEach(t=>t.onchange=()=>{let A=+t.dataset.b;S.batch=t.checked?[...new Set([...S.batch,A])].sort((e,n)=>e-n):S.batch.filter(e=>e!==A),ve(),_t()})}function cs(t,A){S.outW=os(Ve(t,16,16384)),S.outH=os(Ve(A,16,16384)),ve(),nn(),Ws(),_t()}var Cc=()=>S.incIntro?S.introSec/Math.max(.05,S.speed):0,Dc=()=>S.incOutro?(S.outroSec||2)/Math.max(.05,S.speed):0,Rc=()=>S.durMode==="time"?Math.max(.1,S.totalSec-Cc()-Dc()):S.loopSec/Math.max(.05,S.speed)*S.loops,i_=()=>Cc()+Rc()+Dc();function s_(){let t=S.incIntro?S.introSec:0,A=S.incOutro?S.outroSec||2:0,e=S.totalSec,n=S.loopSec,i=Math.max(1,Math.round((e*S.speed-t-A)/n)),s=(t+A+i*n)/e;for(;s>4&&i>1;)i--,s=(t+A+i*n)/e;for(;s<.05;)i++,s=(t+A+i*n)/e;S.speed=Math.min(4,+s.toFixed(5)),At.speed=S.speed,ve(),Ee(["speed"]),_t(),qe(`Master speed set to ${S.speed.toFixed(3)}\xD7 so ${i} whole loop${i>1?"s fill":" fills"} ${e}s. The end now joins the start seamlessly.`)}function _t(){let t=S.durMode==="time";pA("#durMode").value=S.durMode,pA("#loopsL").hidden=t,pA("#totalL").hidden=!t,pA("#fitLen").hidden=!t,pA("#totalSec").value=S.totalSec;{let a=Rc()*S.speed/S.loopSec,o=Math.abs(a-Math.round(a))<.01;pA("#durNote").textContent=t?`${S.totalSec}s total = ${a.toFixed(2)} loops of the motion${Cc()?" plus the build-in":""}${Dc()?" plus the dissolve":""}. `+(o?"Whole loops, so it repeats seamlessly.":'It ends mid-loop, which is fine for one play-through. Press "Make it loop" for a seamless repeat.'):`Each loop lasts ${(S.loopSec/S.speed).toFixed(1)}s at the current master speed.`}pA("#outW").value=S.outW,pA("#outH").value=S.outH;let A=(a,o)=>o?A(o,a%o):a,e=A(S.outW,S.outH),n=i_(),i=S.mbps*n/8,s=S.format;pA("#expInfo").textContent=`${S.outW}\xD7${S.outH} (${S.outW/e}:${S.outH/e}) \xB7 ${(S.outW*S.outH/1e6).toFixed(1)} MP`+(s==="mp4"?` \xB7 ${n.toFixed(1)}s at ${S.fps}fps \u2248 ${i.toFixed(0)} MB`:""),document.querySelectorAll("[data-f]").forEach(a=>a.classList.toggle("on",a.dataset.f===s)),pA("#vidOpts").hidden=s!=="mp4",pA("#introOpts").hidden=s!=="mp4",pA("#svgNote").hidden=s!=="svg",pA("#trRow").hidden=s!=="png"&&s!=="svg",pA("#expNow").textContent=`Export ${S.outW}\xD7${S.outH} ${s.toUpperCase()}`;let r=S.batch.length;pA("#expBatch").textContent=r?`Export ${r} ticked size${r>1?"s":""} as one .zip`:"Tick sizes below to batch export",pA("#expBatch").disabled=!r||ga}qx();var vc=pA("#scrub"),wa=!1;vc.oninput=()=>{wa=!0;let t=vc.value/1e3*S.loopSec;xa=t,Da=t};vc.onchange=()=>{wa=!1};pA("#play").onclick=()=>{es?(xa=is(),es=!1):(Da=xa,es=!0),pA("#play").textContent=es?"Pause":"Play"};pA("#guides").onchange=t=>{pA("#guide").hidden=!t.target.checked};pA("#qual").onchange=t=>{nd=+t.target.value,nn()};pA("#cancel").onclick=()=>{ss=!0};for(let t of["incIntro","incOutro"]){let A=pA("#"+t);A.checked=S[t],A.onchange=()=>{S[t]=A.checked,ve(),_t()}}pA("#fsaveBtn").onclick=()=>{hd(pA("#fname").value),pA("#fname").value=""};pA("#fname").onkeydown=t=>{t.key==="Enter"&&pA("#fsaveBtn").click()};pA("#fexp").onclick=()=>_a(`tunnel_formations_${ya()}.json`,new Blob([JSON.stringify(xt.length?xt:[{kind:"formation",name:"Current",saved:Date.now(),settings:JSON.stringify(S)}],null,1)],{type:"application/json"}));pA("#fimp").onchange=async t=>{let A=t.target.files[0];if(A){t.target.value="";try{let e=JSON.parse(await A.text()),n=Array.isArray(e)?e:e.settings?[e]:[{name:A.name.replace(/\.json$/i,""),settings:JSON.stringify(e)}],i=0;for(let s of n){if(typeof s.settings!="string")continue;let r=S;S={...S,...JSON.parse(s.settings)},await hd(String(s.name||"Imported")),S=r,i++}en(`Imported ${i} formation${i===1?"":"s"}.`)}catch{en("That file is not a formations or settings .json.")}}};Ux();pA("#undo").onclick=dd;pA("#redo").onclick=fd;Ec();window.addEventListener("keydown",t=>{if(!(t.ctrlKey||t.metaKey)||/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&document.activeElement.type!=="range")return;let A=t.key.toLowerCase();A==="z"&&!t.shiftKey?(t.preventDefault(),dd()):(A==="z"&&t.shiftKey||A==="y")&&(t.preventDefault(),fd())});pA("#present").onclick=async()=>{try{await ns.requestFullscreen()}catch{qe("Fullscreen was blocked here. Open the artifact in its own tab, then press Present.")}};document.addEventListener("fullscreenchange",()=>{document.body.classList.toggle("presenting",!!document.fullscreenElement),nn()});var qu;ns.addEventListener("pointermove",()=>{ns.classList.remove("idle"),clearTimeout(qu),qu=setTimeout(()=>ns.classList.add("idle"),2e3)});pA("#expNow").onclick=()=>Pc([["",S.outW,S.outH]]);pA("#expBatch").onclick=()=>Pc(S.batch.map(t=>[ts[t][0],ts[t][2],ts[t][3]]));document.querySelectorAll("[data-f]").forEach(t=>t.onclick=()=>{S.format=t.dataset.f,ve(),_t()});pA("#outW").onchange=()=>cs(+pA("#outW").value||S.outW,S.outH);pA("#outH").onchange=()=>cs(S.outW,+pA("#outH").value||S.outH);pA("#swap").onclick=()=>cs(S.outH,S.outW);var _d=t=>{document.querySelectorAll("[data-tab]").forEach(A=>A.setAttribute("aria-selected",A.dataset.tab===t));for(let A of["simple","design","export"])pA("#tab-"+A).hidden=t!==A};document.querySelectorAll("[data-tab]").forEach(t=>t.onclick=()=>_d(t.dataset.tab));pA("#goExport").onclick=()=>_d("export");Ws();pA("#transparent").checked=S.transparent;pA("#transparent").onchange=t=>kt("transparent",t.target.checked);pA("#durMode").onchange=t=>{S.durMode=t.target.value,ve(),_t()};pA("#totalSec").onchange=t=>{S.totalSec=Ve(+t.target.value||30,1,3600),ve(),_t()};pA("#fitLen").onclick=s_;for(let t of["fps","loops","mbps"]){let A=pA("#"+t);A.value=S[t],A.onchange=()=>{S[t]=Math.max(1,+A.value||Vt[t]),ve(),_t()}}Array.isArray(S.batch)||(S.batch=[]);pA("#copyJson").onclick=async()=>{try{await navigator.clipboard.writeText(JSON.stringify(S,null,1)),qe("Settings copied. Paste them back in later to restore this exact scene.")}catch{pA("#json").value=JSON.stringify(S),qe("Copy was blocked. The settings are in the box below.")}};pA("#saveJson").onclick=()=>_a(Qx("json"),new Blob([JSON.stringify(S,null,1)],{type:"application/json"}));pA("#applyJson").onclick=()=>{try{let t=JSON.parse(pA("#json").value),A={};for(let e in Vt)e in t&&typeof t[e]==typeof Vt[e]&&(A[e]=t[e]);Vn(A),ba(),qe("Settings applied.")}catch{qe("That text is not valid settings JSON.")}};pA("#reset").onclick=()=>{S=structuredClone(Vt),ba(),ve(),Ee(),Gn(),nn(),Ws(),_t(),qe("Back to defaults.")};var ls=pA("#panel");ls.addEventListener("dragover",t=>{t.preventDefault(),ls.classList.add("drop")});ls.addEventListener("dragleave",()=>ls.classList.remove("drop"));ls.addEventListener("drop",t=>{t.preventDefault(),ls.classList.remove("drop");let A=t.dataTransfer.files[0];A&&rd(A)});window.addEventListener("keydown",t=>{if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)&&document.activeElement.type!=="range")return;let A={"[":1/1.25,"]":1.25,"\\":0}[t.key];A!==void 0&&(t.preventDefault(),kt("speed",A?Ve(+(S.speed*A).toFixed(3),.05,4):1),Ee(["speed"]))});window.addEventListener("keydown",t=>{t.code==="Space"&&!/INPUT|SELECT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)&&(t.preventDefault(),pA("#play").click())});S.shape==="custom"&&(S.shape="circle");_t();nn();requestAnimationFrame(sd);window.__tunnel={stillBlob:xd,runExport:Pc,setSize:cs,setFrame:as,renderExact:Tc,LOOKS:pa,CAMS:ma,TSHAPES:zs,applyPreset:t=>{Vn(t),t.sq&&Hs()}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
