import{A as Nc,B as ld,C as _,D as $,E as Rr,F as Cr,G as Tt,J as Uc,K as On,L as Ja,M as cd,a as Za,b as Kh,c as _n,d as Lc,e as ws,f as Qh,g as Ae,h as wr,i as Ts,j as It,k as jh,l as ed,m as td,n as nd,o as id,p as es,q as sd,r as rd,s as Tr,t as Dc,u as Zn,v as En,w as Er,x as ad,y as Ar,z as od}from"./chunk-DPJYHRMF.js";import{a as bm}from"./chunk-WOT6VMZA.js";var ud=()=>Math.random().toString(36).slice(2,10);function hd(i,e,t){let n=e.split("/"),s=i;for(let r of n.slice(0,-1))(typeof s[r]!="object"||s[r]===null)&&(s[r]={}),s=s[r];t===null?delete s[n.at(-1)]:s[n.at(-1)]=t}function Fc(){let i=Lc.get("echo-uid");i||Lc.set("echo-uid",i="p"+ud());let e=new BroadcastChannel("echo-rooms");for(let t of _n.keys()){if(!t.startsWith("echo-room-"))continue;let n=JSON.parse(_n.get(t));!n?.save&&Date.now()-(n?.meta?.createdAt||0)>864e5&&_n.remove(t)}return{online:!1,uid:i,room(t){let n="echo-room-"+t,s=()=>JSON.parse(_n.get(n)||"null"),r=null,a=()=>r&&r(s()),o=d=>d.data===t&&a(),l=d=>{let h=s()||{};d(h),_n.set(n,JSON.stringify(h)),e.postMessage(t),queueMicrotask(a)},c={now:()=>Date.now(),get:async()=>s(),watch(d){r=d,e.addEventListener("message",o),queueMicrotask(a)},update:async d=>l(h=>Object.entries(d).forEach(([f,m])=>hd(h,f,m))),async push(d,h){let f=Date.now().toString(36)+ud();return await c.update({[`${d}/${f}`]:h}),f},present(){window.addEventListener("pagehide",u),c.update({[`players/${i}/online`]:!0})},async leave(d){window.removeEventListener("pagehide",u),e.removeEventListener("message",o),r=null,d==="room"?(_n.remove(n),e.postMessage(t)):await c.update(d==="player"?{[`players/${i}`]:null}:{[`players/${i}/online`]:!1,[`players/${i}/left`]:!0})}},u=()=>l(d=>d.players?.[i]&&hd(d,`players/${i}/online`,!1));return c}}}async function dd(i){let[{initializeApp:e},t,n]=await Promise.all([import("./index.esm-C42ARO3Z.js"),import("./index.esm-3JNVNFOK.js"),import("./index.esm-HJTJ7ULA.js")]),s=e(i),r=t.initializeAuth(s,{persistence:[t.indexedDBLocalPersistence,t.browserLocalPersistence,t.browserSessionPersistence]});await t.signInAnonymously(r);let a=r.currentUser.uid;ws==="meta"&&(n.forceWebSockets(),_n.keys().filter(c=>c.startsWith("firebase:host:")).forEach(_n.remove));let o=n.getDatabase(s),l=0;return n.onValue(n.ref(o,".info/serverTimeOffset"),c=>{l=c.val()||0}),{online:!0,uid:a,room(c){let u=n.ref(o,"rooms/"+c),d=n.ref(o,`rooms/${c}/players/${a}/online`),h=[],f={now:()=>Date.now()+l,get:async()=>(await n.get(u)).val(),watch(m){h.push(n.onValue(u,y=>m(y.val())))},update:m=>n.update(u,m),async push(m,y){let g=n.push(n.ref(o,`rooms/${c}/${m}`));return await n.set(g,y),g.key},present(){h.push(n.onValue(n.ref(o,".info/connected"),async m=>{m.val()&&(await n.onDisconnect(d).set(!1),await n.set(d,!0))}))},async leave(m){h.forEach(y=>y()),h=[],await n.onDisconnect(d).cancel(),m==="room"?await n.remove(u):m==="player"?await n.remove(n.ref(o,`rooms/${c}/players/${a}`)):await f.update({[`players/${a}/online`]:!1,[`players/${a}/left`]:!0})}};return f}}}function Ir(){let i="ABCDEFGHJKMNPQRSTUVWXYZ23456789";return Array.from({length:5},()=>i[Math.floor(Math.random()*i.length)]).join("")}var wm={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]}]};function fd(i,e){let t=Math.random().toString(36).slice(2,10),n=new Map,s=new Set,r=null,a=!1,o=Promise.resolve(),l=(h,f,m,y)=>i.push(`signals/${h}`,{from:e,sid:t,toSid:f,type:m,data:JSON.stringify(y)});function c(h){let f=n.get(h);f&&(f.pc.close(),f.audio.remove(),n.delete(h))}function u(h,f){c(h);let m=new RTCPeerConnection(wm),y=document.createElement("audio");y.autoplay=!0,document.body.append(y);let g={pc:m,audio:y,remoteSid:f,waiting:[]};return n.set(h,g),m.onicecandidate=p=>p.candidate&&l(h,f,"ice",p.candidate.toJSON()),m.ontrack=p=>{y.srcObject=p.streams[0]||new MediaStream([p.track]),y.play().catch(()=>{})},r&&r.getTracks().forEach(p=>m.addTrack(p,r)),g}async function d(h){if(h.toSid!==t)return;let f=JSON.parse(h.data),m=n.get(h.from);(!m||m.remoteSid!==h.sid)&&(m=u(h.from,h.sid));let{pc:y}=m;if(h.type==="ice"){y.remoteDescription?await y.addIceCandidate(f):m.waiting.push(f);return}h.type==="offer"&&!r&&y.addTransceiver("audio",{direction:"recvonly"}),await y.setRemoteDescription(f);for(let g of m.waiting.splice(0))await y.addIceCandidate(g);h.type==="offer"&&(await y.setLocalDescription(await y.createAnswer()),l(h.from,h.sid,"answer",y.localDescription.toJSON()))}return{muted:!1,get on(){return a},get listenOnly(){return a&&!r},async start(){try{r=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}})}catch{r=null}a=!0,await i.update({[`signals/${e}`]:null,[`players/${e}/voice`]:t})},toggleMute(){this.muted=!this.muted,r?.getAudioTracks().forEach(h=>{h.enabled=!this.muted}),i.update({[`players/${e}/muted`]:this.muted})},sync(h){if(!a)return;let f=h.players||{};for(let[m,y]of n){let g=f[m];(!g||!g.online||g.voice!==y.remoteSid)&&c(m)}for(let[m,y]of Object.entries(f)){if(m===e||!y.online||!y.voice||n.has(m)||e>m)continue;let g=u(m,y.voice);r||g.pc.addTransceiver("audio",{direction:"recvonly"}),o=o.then(async()=>{await g.pc.setLocalDescription(await g.pc.createOffer({offerToReceiveAudio:!0})),await l(m,y.voice,"offer",g.pc.localDescription.toJSON())}).catch(console.warn)}for(let[m,y]of Object.entries(h.signals?.[e]||{}))s.has(m)||(s.add(m),o=o.then(()=>d(y)).catch(console.warn),i.update({[`signals/${e}/${m}`]:null}))},stop(){a=!1,[...n.keys()].forEach(c),r?.getTracks().forEach(h=>h.stop()),r=null}}}var Zd=0,xu=1,Jd=2;var ds=1,Kd=2,lr=3,Wi=0,on=1,ln=2,wi=0,cr=1,Wn=2,vu=3,yu=4,Qd=5;var fs=100,jd=101,ef=102,tf=103,nf=104,sf=200,rf=201,af=202,of=203,Mu=204,Su=205,lf=206,cf=207,uf=208,hf=209,df=210,ff=211,pf=212,mf=213,gf=214,Po=0,Lo=1,Do=2,Xs=3,No=4,Uo=5,Fo=6,Oo=7,sl=0,_f=1,xf=2,ai=0,pa=1,ma=2,ga=3,ps=4,_a=5,xa=6,va=7;var bu=300,Ti=301,Xi=302,ya=303,Ma=304,qs=1e3,Qn=1001,Bo=1002,Dt=1003,rl=1004;var wu=1005;var vn=1006,vf=1007;var ms=1008;var bn=1009,Tu=1010,Eu=1011,ur=1012,al=1013,Xn=1014,Mn=1015,Jt=1016,ol=1017,ll=1018,gs=1020,Au=35902,Ru=35899,Cu=1021,Iu=1022,qn=1023,ei=1026,oi=1027,cl=1028,ul=1029,qi=1030,hl=1031;var dl=1033,Sa=33776,ba=33777,wa=33778,Ta=33779,fl=35840,pl=35841,ml=35842,gl=35843,_l=36196,xl=37492,vl=37496,yl=37488,Ml=37489,Ea=37490,Sl=37491,bl=37808,wl=37809,Tl=37810,El=37811,Al=37812,Rl=37813,Cl=37814,Il=37815,Pl=37816,Ll=37817,Dl=37818,Nl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,kl=36495,zl=36283,Hl=36284,Aa=36285,Gl=36286;var zr=2300,ko=2301,Co=2302,lu=2303,cu=2400,uu=2401,hu=2402;var yf=3200;var Ra=0,Mf=1,Ei="",nn="srgb",Hr="srgb-linear",Gr="linear",_t="srgb";var Io=7680;var Sf=519,bf=512,wf=513,Tf=514,Pu=515,Ef=516,Af=517,Lu=518,Du=519,Nu=35044;var Uu="300 es",Dn=2e3,$s=2001;function Tm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Em.Float16Array=Float16Array);function Am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=Vr("canvas");return i.style.display="block",i}var pd={},Ys=null;function Wr(...i){let e="THREE."+i.shift();Ys?Ys("log",e,...i):console.log(e,...i)}function Cf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=Cf(i);let e="THREE."+i.shift();if(Ys)Ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=Cf(i);let e="THREE."+i.shift();if(Ys)Ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function jn(...i){let e=i.join(" ");e in pd||(pd[e]=!0,$e(...i))}function If(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Pf={[Po]:Po,[Do]:Fo,[No]:No,[Xs]:Uo,[Lo]:Lo,[Fo]:Do,[Oo]:Oo,[Uo]:Xs},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oc=Math.PI/180,Xr=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Rm(i,e){return(i%e+e)%e}function Bc(i,e,t){return(1-t)*i+t*e}function Vl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Df(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var zu=class zu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var Ne=zu,ni=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==f||u!==m){let g=l*h+c*f+u*m+d*y;g<0&&(h=-h,f=-f,m=-m,y=-y,g=-g);let p=1-o;if(g<.9995){let M=Math.acos(g),R=Math.sin(M);p=Math.sin(p*M)/R,o=Math.sin(o*M)/R,l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+y*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+y*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-o*f,e[t+2]=c*m+u*f+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Hu=class Hu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(md.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(md.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Hu.prototype.isVector3=!0;var X=Hu,kc=new X,md=new ni,Gu=class Gu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],y=s[0],g=s[3],p=s[6],M=s[1],R=s[4],E=s[7],C=s[2],A=s[5],x=s[8];return r[0]=a*y+o*M+l*C,r[3]=a*g+o*R+l*A,r[6]=a*p+o*E+l*x,r[1]=c*y+u*M+d*C,r[4]=c*g+u*R+d*A,r[7]=c*p+u*E+d*x,r[2]=h*y+f*M+m*C,r[5]=h*g+f*R+m*A,r[8]=h*p+f*E+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=t*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(e,t)),this}rotate(e){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-e)),this}translate(e,t){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Gu.prototype.isMatrix3=!0;var Ze=Gu,zc=new Ze,gd=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_d=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){let i={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Hr]:{primaries:e,whitePoint:n,transfer:Gr,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:gd,fromXYZ:_d,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var st=Cm();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=Vr("canvas")),Es.width=e.width,Es.height=e.height;let s=Es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Im=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hc(s[a].image)):r.push(Hc(s[a]))}else r=Hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var Pm=0,Gc=new X,yn=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Qn,s=Qn,r=vn,a=ms,o=qn,l=bn,c=i.DEFAULT_ANISOTROPY,u=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=_s(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case Bo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case Bo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=bu;yn.DEFAULT_ANISOTROPY=1;var Vu=class Vu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,E=(f+1)/2,C=(p+1)/2,A=(u+h)/4,x=(d+y)/4,T=(m+g)/4;return R>E&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=A/n,r=x/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=A/s,r=T/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=T/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vu.prototype.isVector4=!0;var At=Vu,Ho=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends Ho{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qr=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var il=class il{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,m,y,g)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,m=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,m=c*u,y=c*d;t[0]=h+y*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,m=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,m=o*u,y=o*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Dm)}lookAt(e,t,n){let s=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Li.crossVectors(n,An),Li.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Li.crossVectors(n,An)),Li.normalize(),Ka.crossVectors(An,Li),s[0]=Li.x,s[4]=Ka.x,s[8]=An.x,s[1]=Li.y,s[5]=Ka.y,s[9]=An.y,s[2]=Li.z,s[6]=Ka.z,s[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],y=n[6],g=n[10],p=n[14],M=n[3],R=n[7],E=n[11],C=n[15],A=s[0],x=s[4],T=s[8],D=s[12],I=s[1],G=s[5],V=s[9],k=s[13],F=s[2],Q=s[6],K=s[10],J=s[14],de=s[3],le=s[7],ue=s[11],Me=s[15];return r[0]=a*A+o*I+l*F+c*de,r[4]=a*x+o*G+l*Q+c*le,r[8]=a*T+o*V+l*K+c*ue,r[12]=a*D+o*k+l*J+c*Me,r[1]=u*A+d*I+h*F+f*de,r[5]=u*x+d*G+h*Q+f*le,r[9]=u*T+d*V+h*K+f*ue,r[13]=u*D+d*k+h*J+f*Me,r[2]=m*A+y*I+g*F+p*de,r[6]=m*x+y*G+g*Q+p*le,r[10]=m*T+y*V+g*K+p*ue,r[14]=m*D+y*k+g*J+p*Me,r[3]=M*A+R*I+E*F+C*de,r[7]=M*x+R*G+E*Q+C*le,r[11]=M*T+R*V+E*K+C*ue,r[15]=M*D+R*k+E*J+C*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],y=e[7],g=e[11],p=e[15],M=l*f-c*h,R=o*f-c*d,E=o*h-l*d,C=a*f-c*u,A=a*h-l*u,x=a*d-o*u;return t*(y*M-g*R+p*E)-n*(m*M-g*C+p*A)+s*(m*R-y*C+p*x)-r*(m*E-y*A+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],y=e[13],g=e[14],p=e[15],M=t*o-n*a,R=t*l-s*a,E=t*c-r*a,C=n*l-s*o,A=n*c-r*o,x=s*c-r*l,T=u*y-d*m,D=u*g-h*m,I=u*p-f*m,G=d*g-h*y,V=d*p-f*y,k=h*p-f*g,F=M*k-R*V+E*G+C*I-A*D+x*T;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/F;return e[0]=(o*k-l*V+c*G)*Q,e[1]=(s*V-n*k-r*G)*Q,e[2]=(y*x-g*A+p*C)*Q,e[3]=(h*A-d*x-f*C)*Q,e[4]=(l*I-a*k-c*D)*Q,e[5]=(t*k-s*I+r*D)*Q,e[6]=(g*E-m*x-p*R)*Q,e[7]=(u*x-h*E+f*R)*Q,e[8]=(a*V-o*I+c*T)*Q,e[9]=(n*I-t*V-r*T)*Q,e[10]=(m*A-y*E+p*M)*Q,e[11]=(d*E-u*A-f*M)*Q,e[12]=(o*D-a*G-l*T)*Q,e[13]=(t*G-n*D+s*T)*Q,e[14]=(y*R-m*C-g*M)*Q,e[15]=(u*C-d*R+h*M)*Q,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,y=a*u,g=a*d,p=o*d,M=l*c,R=l*u,E=l*d,C=n.x,A=n.y,x=n.z;return s[0]=(1-(y+p))*C,s[1]=(f+E)*C,s[2]=(m-R)*C,s[3]=0,s[4]=(f-E)*A,s[5]=(1-(h+p))*A,s[6]=(g+M)*A,s[7]=0,s[8]=(m+R)*x,s[9]=(g-M)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,u=1/o,d=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Dn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===$s)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Dn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===$s)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};il.prototype.isMatrix4=!0;var xt=il,As=new X,Bn=new xt,Lm=new X(0,0,0),Dm=new X(1,1,1),Li=new X,Ka=new X,An=new X,xd=new xt,vd=new ni,ii=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nm=0,yd=new X,Rs=new ni,gi=new xt,Qa=new X,Pr=new X,Um=new X,Fm=new ni,Md=new X(1,0,0),Sd=new X(0,1,0),bd=new X(0,0,1),wd={type:"added"},Om={type:"removed"},Cs={type:"childadded",child:null},Vc={type:"childremoved",child:null},Wc=!0,Xc=!0,Gt=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new ii,n=new ni,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ze}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Wc,this.matrixWorldAutoUpdate=Xc,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(Sd,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(Sd,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Pr,Qa,this.up):gi.lookAt(Qa,Pr,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(gi),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wd),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Om),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wd),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xc=e}};Gt.DEFAULT_UP=new X(0,1,0);var Zt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},ts={h:0,s:0,l:0};function qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Rm(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qc(a,r,e+1/3),this.g=qc(a,r,e),this.b=qc(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=nn){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nn){let n=Nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nn){return st.workingToColorSpace(fn.copy(this),e),Math.round(ct(fn.r*255,0,255))*65536+Math.round(ct(fn.g*255,0,255))*256+Math.round(ct(fn.b*255,0,255))}getHexString(e=nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(fn.copy(this),t);let n=fn.r,s=fn.g,r=fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=nn){st.workingToColorSpace(fn.copy(this),e);let t=fn.r,n=fn.g,s=fn.b;return e!==nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(ts),kn.s===0&&(kn.h=ts.h),ts.s===0&&(ts.h=kn.h);let n=Bc(kn.h,ts.h,t),s=Bc(kn.s,ts.s,t),r=Bc(kn.l,ts.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ze;ze.NAMES=Nf;var $r=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},as=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new X,_i=new X,$c=new X,xi=new X,Is=new X,Ps=new X,Td=new X,Yc=new X,Zc=new X,Jc=new X,Kc=new At,Qc=new At,jc=new At,Qs=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),_i.subVectors(n,t),$c.subVectors(e,t);let a=zn.dot(zn),o=zn.dot(_i),l=zn.dot($c),c=_i.dot(_i),u=_i.dot($c),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Kc.setScalar(0),Qc.setScalar(0),jc.setScalar(0),Kc.fromBufferAttribute(e,t),Qc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kc,r.x),a.addScaledVector(Qc,r.y),a.addScaledVector(jc,r.z),a}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),_i.subVectors(e,t),zn.cross(_i).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),zn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,n),Ps.subVectors(r,n),Yc.subVectors(e,n);let l=Is.dot(Yc),c=Ps.dot(Yc);if(l<=0&&c<=0)return t.copy(n);Zc.subVectors(e,s);let u=Is.dot(Zc),d=Ps.dot(Zc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Is,a);Jc.subVectors(e,r);let f=Is.dot(Jc),m=Ps.dot(Jc);if(m>=0&&f<=m)return t.copy(r);let y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ps,o);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Td.subVectors(r,s),o=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(Td,o);let p=1/(g+y+h);return a=y*p,o=h*p,t.copy(n).addScaledVector(Is,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},si=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Lr),eo.subVectors(this.max,Lr),Ls.subVectors(e.a,Lr),Ds.subVectors(e.b,Lr),Ns.subVectors(e.c,Lr),!eu(km,Ls,Ds,Ns,eo)))return!1;Di.subVectors(Ds,Ls),Ni.subVectors(Ns,Ds),ns.subVectors(Ls,Ns);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ns.z,ns.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ns.z,0,-ns.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ns.y,ns.x,0];return eu(t,Ls,Ds,Ns,eo)?(to.crossVectors(Di,Ni),t=[to.x,to.y,to.z],eu(t,Ls,Ds,Ns,eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new X,new X,new X,new X,new X,new X,new X,new X],Hn=new X,ja=new si,Ls=new X,Ds=new X,Ns=new X,Di=new X,Ni=new X,ns=new X,Lr=new X,eo=new X,to=new X,is=new X,km=[1,0,0,0,1,0,0,0,1];function eu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=e.dot(is),c=t.dot(is),u=n.dot(is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ht=new X,no=new Ne,zm=0,pn=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nu,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?Wl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Df(e,this.array)}};var js=class extends pn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var er=class extends pn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends pn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hm=new si,Dr=new X,tu=new X,Si=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(tu)),this.expandByPoint(Dr.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gm=0,Ln=new xt,nu=new Gt,Us=new X,Rn=new si,Nr=new si,Jn=new X,io=new X,so=new X,Nt=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)?er:js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,Rn.min),so.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(io.addVectors(Rn.min,Nr.min),so.addVectors(Rn.max,Nr.max),Rn.expandByPoint(io),Rn.expandByPoint(so)):(Rn.expandByPoint(Nr.min),Rn.expandByPoint(Nr.max))}Rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jn.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(e,c),Jn.add(Us)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new X,l[D]=new X;let u=new X,d=new X,h=new X,f=new Ne,m=new Ne,y=new Ne,g=new X,p=new X;function M(D,I,G){c[D]=c[I]=c[G]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,G),f.fromBufferAttribute(r,D),m.fromBufferAttribute(r,I),y.fromBufferAttribute(r,G),d.sub(u),h.sub(u),m.sub(f),y.sub(f);let V=1/(m.x*y.y-y.x*m.y);isFinite(V)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(h,-m.y).multiplyScalar(V),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-y.x).multiplyScalar(V),o[D].add(g),o[I].add(g),o[G].add(g),l[D].add(p),l[I].add(p),l[G].add(p))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let D=0,I=R.length;D<I;++D){let G=R[D],V=G.start,k=G.count;for(let F=V,Q=Math.min(e.count,V+k);F<Q;F+=3)M(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let E=new X,C=new X,A=new X,x=new X;function T(D){A.fromBufferAttribute(s,D),x.copy(A);let I=o[D];E.copy(I),E.sub(A.multiplyScalar(A.dot(I))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),C.crossVectors(x,I);let V=C.dot(l[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,V)}for(let D=0,I=n.count;D<I;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new X,r=new X,a=new X,o=new X,l=new X,c=new X,u=new X,d=new X;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jn.fromBufferAttribute(e,t),Jn.normalize(),e.setXYZ(t,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new pn(h,u,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nu,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ed(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var xn=new X,tr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Wl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Df(e,this.data.array)}},iu=new X,Vm=new X,Wm=new Ze,Gn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=iu.subVectors(n,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wm.getNormalMatrix(e),s=this.coplanarPoint(iu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xm=0,Vn=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=cr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=Su,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Gn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fi=class extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fs,Ur=new X,Os=new X,Bs=new X,ks=new Ne,Fr=new Ne,Uf=new xt,ro=new X,Or=new X,ao=new X,Ad=new Ne,su=new Ne,Rd=new Ne,os=class extends Gt{constructor(e=new Fi){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new Nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new tr(n,3,0,!1)),Fs.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ve('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Uf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;oo(ro.set(-.5,-.5,0),Bs,a,Os,s,r),oo(Or.set(.5,-.5,0),Bs,a,Os,s,r),oo(ao.set(.5,.5,0),Bs,a,Os,s,r),Ad.set(0,0),su.set(1,0),Rd.set(1,1);let o=e.ray.intersectTriangle(ro,Or,ao,!1,Ur);if(o===null&&(oo(Or.set(-.5,.5,0),Bs,a,Os,s,r),su.set(0,1),o=e.ray.intersectTriangle(ro,ao,Or,!1,Ur),o===null))return;let l=e.ray.origin.distanceTo(Ur);l<e.near||l>e.far||t.push({distance:l,point:Ur.clone(),uv:Qs.getInterpolation(Ur,ro,Or,ao,Ad,su,Rd,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function oo(i,e,t,n,s,r){ks.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Fr.x=r*ks.x-s*ks.y,Fr.y=s*ks.x+r*ks.y):Fr.copy(ks),i.copy(e),i.x+=Fr.x,i.y+=Fr.y,i.applyMatrix4(Uf)}var yi=new X,ru=new X,lo=new X,co=new X,nr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ru.copy(e).add(t).multiplyScalar(.5),lo.copy(t).sub(e).normalize(),co.copy(this.origin).sub(ru);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ru).addScaledVector(lo,h),f}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,p=n.x-a.x,M=n.y-a.y,R=n.z-a.z,E=Math.abs(l),C=Math.abs(c),A=Math.abs(u),x,T,D,I,G,V,k,F,Q,K,J,de;if(E>=C&&E>=A?(D=l,V=d,Q=m,de=p,l>=0?(x=c,T=u,I=h,G=f,k=y,F=g,K=M,J=R):(x=u,T=c,I=f,G=h,k=g,F=y,K=R,J=M)):C>=A?(D=c,V=h,Q=y,de=M,c>=0?(x=u,T=l,I=f,G=d,k=g,F=m,K=R,J=p):(x=l,T=u,I=d,G=f,k=m,F=g,K=p,J=R)):(D=u,V=f,Q=g,de=R,u>=0?(x=l,T=c,I=d,G=h,k=m,F=y,K=p,J=M):(x=c,T=l,I=h,G=d,k=y,F=m,K=M,J=p)),D===0)return null;let le=x/D,ue=T/D,Me=1/D,Ee=I-le*V,Ye=G-ue*V,ce=k-le*Q,ve=F-ue*Q,Ie=K-le*de,Le=J-ue*de,Se=Ie*ve-Le*ce,Ge=Ee*Le-Ye*Ie,ft=ce*Ye-ve*Ee;if(s){if(Se<0||Ge<0||ft<0)return null}else if((Se<0||Ge<0||ft<0)&&(Se>0||Ge>0||ft>0))return null;let Be=Se+Ge+ft;if(Be===0)return null;let tt=Me*(Se*V+Ge*Q+ft*de);return(Be>0?tt<0:tt>0)?null:this.at(tt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cd=new xt,ss=new nr,uo=new Si,Id=new X,ho=new X,fo=new X,po=new X,Pd=new X,Ld=new X,Dd=new X,mo=new Ne,go=new Ne,_o=new Ne,au=new At,xo=new At,Nd=new X,vo=new X,Qe=class extends Gt{constructor(e=new Nt,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){xo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(au.fromBufferAttribute(a[c],t),o?xo.addScaledVector(au,d):xo.addScaledVector(au.sub(n),d))}n.add(xo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(uo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(uo,Id)===null||ss.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Cd.copy(r).invert(),ss.copy(e.ray).applyMatrix4(Cd),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let g=h[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),R=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let E=M,C=R;E<C;E+=3){let A=o.getX(E),x=o.getX(E+1),T=o.getX(E+2);s=yo(this,p,e,n,c,u,d,A,x,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let M=o.getX(g),R=o.getX(g+1),E=o.getX(g+2);s=yo(this,a,e,n,c,u,d,M,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let g=h[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),R=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=M,C=R;E<C;E+=3){let A=E,x=E+1,T=E+2;s=yo(this,p,e,n,c,u,d,A,x,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){let M=g,R=g+1,E=g+2;s=yo(this,a,e,n,c,u,d,M,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function qm(i,e,t,n,s,r,a,o){let l;if(e.side===on?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Wi,o),l===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(vo);return c<t.near||c>t.far?null:{distance:c,point:vo.clone(),object:i}}function yo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ho),i.getVertexAttribute("position",l,fo),i.getVertexAttribute("position",c,po);let u=qm(i,e,t,n,ho,fo,po,Nd);if(u){let d=new X;Qs.getBarycoord(Nd,ho,fo,po,d),s&&(i.getVertexAttribute("uv",o,mo),i.getVertexAttribute("uv",l,go),i.getVertexAttribute("uv",c,_o),u.uv=new Ne().addScaledVector(mo,d.x).addScaledVector(go,d.y).addScaledVector(_o,d.z)),r&&(i.getVertexAttribute("uv1",o,mo),i.getVertexAttribute("uv1",l,go),i.getVertexAttribute("uv1",c,_o),u.uv1=new Ne().addScaledVector(mo,d.x).addScaledVector(go,d.y).addScaledVector(_o,d.z)),a&&(i.getVertexAttribute("normal",o,Pd),i.getVertexAttribute("normal",l,Ld),i.getVertexAttribute("normal",c,Dd),u.normal=new X().addScaledVector(Pd,d.x).addScaledVector(Ld,d.y).addScaledVector(Dd,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new X,materialIndex:0};Qs.getNormal(ho,fo,po,h.normal),u.face=h,u.barycoord=d}return u}var Zr=class extends yn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Dt,u=Dt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends pn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new xt,Ud=new xt,Mo=[],Fd=new si,$m=new xt,Br=new Qe,kr=new Si,ls=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Fd.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Fd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),kr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),e.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Ud.multiplyMatrices(n,zs),Br.matrixWorld=Ud,Br.raycast(e,Mo);for(let a=0,o=Mo.length;a<o;a++){let l=Mo[a];l.instanceId=r,l.object=this,t.push(l)}Mo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,cl,Mn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rs=new Si,Ym=new Ne(.5,.5),So=new X,Oi=class{constructor(e=new Gn,t=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],y=r[9],g=r[10],p=r[11],M=r[12],R=r[13],E=r[14],C=r[15];if(s[0].setComponents(c-a,f-u,p-m,C-M).normalize(),s[1].setComponents(c+a,f+u,p+m,C+M).normalize(),s[2].setComponents(c+o,f+d,p+y,C+R).normalize(),s[3].setComponents(c-o,f-d,p-y,C-R).normalize(),n)s[4].setComponents(l,h,g,E).normalize(),s[5].setComponents(c-l,f-h,p-g,C-E).normalize();else if(s[4].setComponents(c-l,f-h,p-g,C-E).normalize(),t===Dn)s[5].setComponents(c+l,f+h,p+g,C+E).normalize();else if(t===$s)s[5].setComponents(l,h,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=Ym.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(So.x=s.normal.x>0?e.max.x:e.min.x,So.y=s.normal.y>0?e.max.y:e.min.y,So.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new xt,Vo=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(Od,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Oi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var sr=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bd=new xt,du=new nr,bo=new Si,wo=new X,Jr=class extends Gt{constructor(e=new Nt,t=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;Bd.copy(s).invert(),du.copy(e.ray).applyMatrix4(Bd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,y=f;m<y;m++){let g=c.getX(m);wo.fromBufferAttribute(d,g),kd(wo,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,y=f;m<y;m++)wo.fromBufferAttribute(d,m),kd(wo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function kd(i,e,t,n,s,r,a){let o=du.distanceSqToPoint(i);if(o<t){let l=new X;du.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Kr=class extends yn{constructor(e=[],t=Ti,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qr=class extends yn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends yn{constructor(e,t,n=Xn,s,r,a,o=Dt,l=Dt,c,u=ei,d=1){if(u!==ei&&u!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},jr=class extends bi{constructor(e,t=Xn,n=Ti,s,r,a=Dt,o=Dt,l,c=ei){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ea=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(d,2));function m(y,g,p,M,R,E,C,A,x,T,D){let I=E/x,G=C/T,V=E/2,k=C/2,F=A/2,Q=x+1,K=T+1,J=0,de=0,le=new X;for(let ue=0;ue<K;ue++){let Me=ue*G-k;for(let Ee=0;Ee<Q;Ee++){let Ye=Ee*I-V;le[y]=Ye*M,le[g]=Me*R,le[p]=F,c.push(le.x,le.y,le.z),le[y]=0,le[g]=0,le[p]=A>0?1:-1,u.push(le.x,le.y,le.z),d.push(Ee/x),d.push(1-ue/T),J+=1}}for(let ue=0;ue<T;ue++)for(let Me=0;Me<x;Me++){let Ee=h+Me+Q*ue,Ye=h+Me+Q*(ue+1),ce=h+(Me+1)+Q*(ue+1),ve=h+(Me+1)+Q*ue;l.push(Ee,Ye,ve),l.push(Ye,ce,ve),de+=6}o.addGroup(f,de,D),f+=de,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ta=class i extends Nt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,m=n*2+r,y=s+1,g=new X,p=new X;for(let M=0;M<=m;M++){let R=0,E=0,C=0,A=0;if(M<=n){let D=M/n,I=D*Math.PI/2;E=-u-e*Math.cos(I),C=e*Math.sin(I),A=-e*Math.cos(I),R=D*d}else if(M<=n+r){let D=(M-n)/r;E=-u+D*t,C=e,A=0,R=d+D*h}else{let D=(M-n-r)/n,I=D*Math.PI/2;E=u+e*Math.sin(I),C=e*Math.cos(I),A=e*Math.sin(I),R=d+h+D*d}let x=Math.max(0,Math.min(1,R/f)),T=0;M===0?T=-.5/s:M===m&&(T=.5/s);for(let D=0;D<=s;D++){let I=D/s,G=I*Math.PI*2,V=Math.sin(G),k=Math.cos(G);p.x=-C*k,p.y=E,p.z=C*V,o.push(p.x,p.y,p.z),g.set(-C*k,A,C*V),g.normalize(),l.push(g.x,g.y,g.z),c.push(I+T,x)}if(M>0){let D=(M-1)*y;for(let I=0;I<s;I++){let G=D+I,V=D+I+1,k=M*y+I,F=M*y+I+1;a.push(G,V,k),a.push(V,F,k)}}}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},na=class i extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new X,u=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(o,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},sn=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,y=[],g=n/2,p=0;M(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2));function M(){let E=new X,C=new X,A=0,x=(t-e)/n;for(let T=0;T<=r;T++){let D=[],I=T/r,G=I*(t-e)+e;for(let V=0;V<=s;V++){let k=V/s,F=k*l+o,Q=Math.sin(F),K=Math.cos(F);C.x=G*Q,C.y=-I*n+g,C.z=G*K,d.push(C.x,C.y,C.z),E.set(Q,x,K).normalize(),h.push(E.x,E.y,E.z),f.push(k,1-I),D.push(m++)}y.push(D)}for(let T=0;T<s;T++)for(let D=0;D<r;D++){let I=y[D][T],G=y[D+1][T],V=y[D+1][T+1],k=y[D][T+1];(e>0||D!==0)&&(u.push(I,G,k),A+=3),(t>0||D!==r-1)&&(u.push(G,V,k),A+=3)}c.addGroup(p,A,0),p+=A}function R(E){let C=m,A=new Ne,x=new X,T=0,D=E===!0?e:t,I=E===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,g*I,0),h.push(0,I,0),f.push(.5,.5),m++;let G=m;for(let V=0;V<=s;V++){let F=V/s*l+o,Q=Math.cos(F),K=Math.sin(F);x.x=D*K,x.y=g*I,x.z=D*Q,d.push(x.x,x.y,x.z),h.push(0,I,0),A.x=Q*.5+.5,A.y=K*.5*I+.5,f.push(A.x,A.y),m++}for(let V=0;V<s;V++){let k=C+V,F=G+V;E===!0?u.push(F,F+1,k):u.push(F+1,F,k),T+=3}c.addGroup(p,T,E===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cs=class i extends sn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ia=class i extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let R=new X,E=new X,C=new X;for(let A=0;A<t.length;A+=3)f(t[A+0],R),f(t[A+1],E),f(t[A+2],C),l(R,E,C,M)}function l(M,R,E,C){let A=C+1,x=[];for(let T=0;T<=A;T++){x[T]=[];let D=M.clone().lerp(E,T/A),I=R.clone().lerp(E,T/A),G=A-T;for(let V=0;V<=G;V++)V===0&&T===A?x[T][V]=D:x[T][V]=D.clone().lerp(I,V/G)}for(let T=0;T<A;T++)for(let D=0;D<2*(A-T)-1;D++){let I=Math.floor(D/2);D%2===0?(h(x[T][I+1]),h(x[T+1][I]),h(x[T][I])):(h(x[T][I+1]),h(x[T+1][I+1]),h(x[T+1][I]))}}function c(M){let R=new X;for(let E=0;E<r.length;E+=3)R.x=r[E+0],R.y=r[E+1],R.z=r[E+2],R.normalize().multiplyScalar(M),r[E+0]=R.x,r[E+1]=R.y,r[E+2]=R.z}function u(){let M=new X;for(let R=0;R<r.length;R+=3){M.x=r[R+0],M.y=r[R+1],M.z=r[R+2];let E=g(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;a.push(E,1-C)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){let R=a[M+0],E=a[M+2],C=a[M+4],A=Math.max(R,E,C),x=Math.min(R,E,C);A>.9&&x<.1&&(R<.2&&(a[M+0]+=1),E<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,R){let E=M*3;R.x=e[E+0],R.y=e[E+1],R.z=e[E+2]}function m(){let M=new X,R=new X,E=new X,C=new X,A=new Ne,x=new Ne,T=new Ne;for(let D=0,I=0;D<r.length;D+=9,I+=6){M.set(r[D+0],r[D+1],r[D+2]),R.set(r[D+3],r[D+4],r[D+5]),E.set(r[D+6],r[D+7],r[D+8]),A.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),T.set(a[I+4],a[I+5]),C.copy(M).add(R).add(E).divideScalar(3);let G=g(C);y(A,I+0,M,G),y(x,I+2,R,G),y(T,I+4,E,G)}}function y(M,R,E,C){C<0&&M.x===1&&(a[R]=M.x-1),E.x===0&&E.z===0&&(a[R]=C/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},sa=class i extends ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ra=class i extends ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Bi=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let M=p*h-a;for(let R=0;R<c;R++){let E=R*d-r;m.push(E,-M,0),y.push(0,0,1),g.push(R/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let R=M+c*p,E=M+c*(p+1),C=M+1+c*(p+1),A=M+1+c*p;f.push(R,E,A),f.push(E,C,A)}this.setIndex(f),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var us=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new X,h=new X,f=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let M=[],R=p/n,E=a+R*o,C=e*Math.cos(E),A=Math.sqrt(e*e-C*C),x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let D=T/t,I=s+D*r;d.x=-A*Math.cos(I),d.y=C,d.z=A*Math.sin(I),m.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),g.push(D+x,1-R),M.push(c++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let R=u[p][M+1],E=u[p][M],C=u[p+1][M],A=u[p+1][M+1];(p!==0||a>0)&&f.push(R,E,A),(p!==n-1||l<Math.PI)&&f.push(E,C,A)}this.setIndex(f),this.setAttribute("position",new dt(m,3)),this.setAttribute("normal",new dt(y,3)),this.setAttribute("uv",new dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hs=class i extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new X,f=new X,m=new X;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let p=0;p<=s;p++){let M=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(p/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let p=(s+1)*y+g-1,M=(s+1)*(y-1)+g-1,R=(s+1)*(y-1)+g,E=(s+1)*y+g;l.push(p,M,E),l.push(M,R,E)}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zd(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function zd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Ai={clone:xs,merge:mn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rr=class extends zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ri=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var aa=class extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wo=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xo=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function To(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uu:r=e,o=2*t-n;break;case hu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:a=e,l=2*n-t;break;case hu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,p=-h*g+2*h*y-h*m,M=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*m+1,R=(-1-f)*g+(1.5+f)*y+.5*m,E=f*g-f*y;for(let C=0;C!==o;++C)r[C]=p*a[u+C]+M*a[c+C]+R*a[l+C]+E*a[d+C];return r}},$o=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Yo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zo=class extends ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-t)/(s-t),y=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*m;return r}let h=o*2,f=e-1;for(let m=0;m!==o;++m){let y=a[c+m],g=a[l+m],p=f*h+m*2,M=d[p],R=d[p+1],E=e*h+m*2,C=u[E],A=u[E+1],x=jm(n,t,M,C,s);r[m]=Ff(x,y,R,A,g)}return r}};function Ff(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ff(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hs(t,this.TimeBufferType),this.values=Hs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Hs(e.times,Array),values:Hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),To(e.settings)&&(n.settings={inTangents:Hs(e.settings.inTangents,Array),outTangents:Hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case ko:t=this.InterpolantFactoryMethodLinear;break;case Co:t=this.InterpolantFactoryMethodSmooth;break;case lu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;To(this.settings)&&(Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;To(this.settings)&&(Gd(this.settings.inTangents,e),Gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Am(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let y=t[d+m];if(y!==t[h+m]||y!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=ko;var zi=class extends Cn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=zr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="color";var Ko=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};Ko.prototype.ValueTypeName="number";var Qo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ni.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=zr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Cn{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="vector";var el=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new el,tl=class{constructor(e){this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},la=class extends ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ou=new xt,Vd=new X,Wd=new X,ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eo=new X,Ao=new ni,Kn=new X,ua=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,Ao,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ao,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Eo,Ao,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ao,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new X,Xd=new Ne,qd=new Ne,rn=class extends ua{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Oc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Xd,qd),t.subVectors(qd,Xd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fu=class extends ca{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ha=class extends ar{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},pu=class extends ca{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0}},Gi=class extends ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new pu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Vi=class extends ua{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Gs=-90,Vs=1,or=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Gs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new rn(Gs,Vs,e,t);r.layers=this.layers,this.add(r);let a=new rn(Gs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new rn(Gs,Vs,e,t);o.layers=this.layers,this.add(o);let l=new rn(Gs,Vs,e,t);l.layers=this.layers,this.add(l);let c=new rn(Gs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nl=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},da=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=e0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function e0(){this._document.hidden===!1&&this.reset()}var Ou="\\[\\]\\.:\\/",t0=new RegExp("["+Ou+"]","g"),Bu="[^"+Ou+"]",n0="[^"+Ou.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",Bu),s0=/(WCOD+)?/.source.replace("WCOD",n0),r0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),o0=new RegExp("^"+i0+s0+r0+a0+"$"),l0=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],mu=class{constructor(e,t,n){let s=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t0,"")}static parseTrackName(e){let t=o0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(t.objectIndex)||Ro.includes(s)||Ro.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=mu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MM=new Float32Array(1);var $d=new xt,fa=class{constructor(e,t,n=0,s=1/0){this.ray=new nr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ve("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $d.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($d),this}intersectObject(e,t=!0,n=[]){return gu(e,this,n,t),n.sort(Yd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gu(e[s],this,n,t);return n.sort(Yd),n}};function Yd(i,e){return i.distance-e.distance}function gu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)gu(r[a],e,t,!0)}}var Wu=class Wu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Wu.prototype.isMatrix2=!0;var _u=Wu;function ku(i,e,t,n){let s=c0(n);switch(t){case Cu:return i*e;case cl:return i*e/s.components*s.byteLength;case ul:return i*e/s.components*s.byteLength;case qi:return i*e*2/s.components*s.byteLength;case hl:return i*e*2/s.components*s.byteLength;case Iu:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case dl:return i*e*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(e,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(e,8)/2;case _l:case xl:case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:case Ea:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Bl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Aa:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c0(i){switch(i){case bn:case Tu:return{byteLength:1,components:1};case ur:case Eu:case Jt:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case Xn:case al:case Mn:return{byteLength:4,components:1};case Au:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function m0(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let m=1;m<h.length;m++){let y=h[f],g=h[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,y=h.length;m<y;m++){let g=h[m];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var g0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,M0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,S0=`#ifdef USE_AOMAP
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
#endif`,b0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,w0=`#ifdef USE_BATCHING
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
#endif`,T0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,E0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,A0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,R0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,C0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,U0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,G0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,W0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,X0="gl_FragColor = linearToOutputTexel( gl_FragColor );",q0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ng=`#ifdef USE_GRADIENTMAP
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
}`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,og=`#ifdef USE_ANISOTROPY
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,fg=`uniform sampler2D dfgLUT;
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
}`,pg=`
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ng=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$g=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e_=`float getShadowMask() {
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
}`,t_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g_=`uniform sampler2D t2D;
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform float backgroundBlurriness;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`#include <common>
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
}`,S_=`#if DEPTH_PACKING == 3200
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
}`,b_=`#define DISTANCE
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
}`,w_=`#define DISTANCE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`uniform float scale;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#define LAMBERT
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
}`,L_=`#define LAMBERT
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
}`,D_=`#define MATCAP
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
}`,N_=`#define MATCAP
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
}`,U_=`#define NORMAL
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
}`,F_=`#define NORMAL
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
}`,O_=`#define PHONG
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
}`,B_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,z_=`#define STANDARD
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
}`,H_=`#define TOON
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
}`,G_=`#define TOON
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
}`,V_=`uniform float size;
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
}`,W_=`uniform vec3 diffuse;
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
}`,X_=`#include <common>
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
}`,q_=`uniform vec3 color;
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
}`,$_=`uniform float rotation;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:g0,alphahash_pars_fragment:_0,alphamap_fragment:x0,alphamap_pars_fragment:v0,alphatest_fragment:y0,alphatest_pars_fragment:M0,aomap_fragment:S0,aomap_pars_fragment:b0,batching_pars_vertex:w0,batching_vertex:T0,begin_vertex:E0,beginnormal_vertex:A0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:I0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:N0,color_fragment:U0,color_pars_fragment:F0,color_pars_vertex:O0,color_vertex:B0,common:k0,defaultnormal_vertex:z0,displacementmap_pars_vertex:H0,displacementmap_vertex:G0,emissivemap_fragment:V0,emissivemap_pars_fragment:W0,colorspace_fragment:X0,colorspace_pars_fragment:q0,envmap_fragment:$0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:Z0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:og,envmap_vertex:K0,fog_vertex:Q0,fog_pars_vertex:j0,fog_fragment:eg,fog_pars_fragment:tg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:cg,lights_phong_fragment:ug,lights_phong_pars_fragment:hg,lights_physical_fragment:dg,lights_physical_pars_fragment:fg,lights_fragment_begin:pg,lights_fragment_maps:mg,lights_fragment_end:gg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:Mg,map_fragment:Sg,map_pars_fragment:bg,map_particle_fragment:wg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Pg,morphtarget_vertex:Lg,normal_fragment_begin:Dg,normal_fragment_maps:Ng,normal_pars_fragment:Ug,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Gg,opaque_fragment:Vg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:$g,dithering_pars_fragment:Yg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Qg,shadowmap_vertex:jg,shadowmask_pars_fragment:e_,skinbase_vertex:t_,skinning_pars_vertex:n_,skinning_vertex:i_,skinnormal_vertex:s_,specularmap_fragment:r_,specularmap_pars_fragment:a_,tonemapping_fragment:o_,tonemapping_pars_fragment:l_,transmission_fragment:c_,transmission_pars_fragment:u_,uv_pars_fragment:h_,uv_pars_vertex:d_,uv_vertex:f_,worldpos_vertex:p_,background_vert:m_,background_frag:g_,backgroundCube_vert:__,backgroundCube_frag:x_,cube_vert:v_,cube_frag:y_,depth_vert:M_,depth_frag:S_,distance_vert:b_,distance_frag:w_,equirect_vert:T_,equirect_frag:E_,linedashed_vert:A_,linedashed_frag:R_,meshbasic_vert:C_,meshbasic_frag:I_,meshlambert_vert:P_,meshlambert_frag:L_,meshmatcap_vert:D_,meshmatcap_frag:N_,meshnormal_vert:U_,meshnormal_frag:F_,meshphong_vert:O_,meshphong_frag:B_,meshphysical_vert:k_,meshphysical_frag:z_,meshtoon_vert:H_,meshtoon_frag:G_,points_vert:V_,points_frag:W_,shadow_vert:X_,shadow_frag:q_,sprite_vert:$_,sprite_frag:Y_},Pa=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:wi});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===ms&&(t.minFilter=vn),new or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$l=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new or(1,10,null),this._boxMesh=new Qe(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ti||e.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(i,e,t){return new Pa(i,{minFilter:ms,generateMipmaps:e,type:Jt,colorSpace:Hr,depthBuffer:t})}function fr(i,e,t){return new zt({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:on,blending:wi,depthTest:!1,depthWrite:!1})}function Bf(i){return fr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kf(i){return fr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Z_=256,zf=256,J_=512,$u=class{constructor(e){this._cubeMapGenerator=new $l(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vl(6/r),16),Z_),o=Math.min(2*a,zf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yl(a,!1,!1),n.texture.minFilter=vn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=K_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ti||e.mapping===Xi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Vl(s),zf),J_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function K_(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ci={basic:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:mn([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:mn([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:mn([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new ze(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:mn([Ce.points,Ce.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:mn([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:mn([Ce.common,Ce.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:mn([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:mn([Ce.sprite,Ce.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:mn([Ce.common,Ce.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:mn([Ce.lights,Ce.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};ci.physical={uniforms:mn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Xl={r:0,b:0,g:0},Q_=new xt,ap=new Ze;ap.set(-1,0,0,0,1,0,0,0,1);function j_(i,e,t,n,s,r){let a=new ze(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,m=null;function y(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let x=A.mapping;(x===Ti||x===Xi||x===ya||x===Ma)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(C):A=e.get(A)}return A}function g(C){let A=C.background,x=f.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(C,x));let T=C.backgroundBlurriness;if(x.texture!==A||x.version!==A.pmremVersion||x.blurriness!==T){let D=A.image;if(!(D&&(A.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new $u(i)),x.renderTarget=m.fromTexture(A,T,x.renderTarget),x.texture!==A&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),A.addEventListener("dispose",x.onTextureDispose),x.texture=A),x.version=A.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function p(C){let A=!1,x=y(C);x===null?R(a,o):x&&x.isColor&&(R(x,1),A=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,A){let x=y(A);x&&x.isCubeTexture?(c===void 0&&(c=new Qe(new Sn(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:xs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(A.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ap),c.material.toneMapped=st.getTransfer(x.colorSpace)!==_t,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qe(new Bi(2,2),new zt({name:"BackgroundMaterial",uniforms:xs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=st.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,A){C.getRGB(Xl,Fu(i)),t.buffers.color.setClear(Xl.r,Xl.g,Xl.b,A,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(C,A=1){a.set(C),o=A,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,R(a,o)},render:p,addToRenderList:M,dispose:E}}function ex(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(G,V,k,F,Q){let K=!1,J=d(G,F,k,V);r!==J&&(r=J,c(r.object)),K=f(G,F,k,Q),K&&m(G,F,k,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,E(G,V,k,F),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function u(G){return i.deleteVertexArray(G)}function d(G,V,k,F){let Q=F.wireframe===!0,K=n[V.id];K===void 0&&(K={},n[V.id]=K);let J=G.isInstancedMesh===!0?G.id:0,de=K[J];de===void 0&&(de={},K[J]=de);let le=de[k.id];le===void 0&&(le={},de[k.id]=le);let ue=le[Q];return ue===void 0&&(ue=h(l()),le[Q]=ue),ue}function h(G){let V=[],k=[],F=[];for(let Q=0;Q<t;Q++)V[Q]=0,k[Q]=0,F[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:k,attributeDivisors:F,object:G,attributes:{},index:null}}function f(G,V,k,F){let Q=r.attributes,K=V.attributes,J=0,de=k.getAttributes();for(let le in de)if(de[le].location>=0){let Me=Q[le],Ee=K[le];if(Ee===void 0&&(le==="instanceMatrix"&&G.instanceMatrix&&(Ee=G.instanceMatrix),le==="instanceColor"&&G.instanceColor&&(Ee=G.instanceColor)),Me===void 0||Me.attribute!==Ee||Ee&&Me.data!==Ee.data)return!0;J++}return r.attributesNum!==J||r.index!==F}function m(G,V,k,F){let Q={},K=V.attributes,J=0,de=k.getAttributes();for(let le in de)if(de[le].location>=0){let Me=K[le];Me===void 0&&(le==="instanceMatrix"&&G.instanceMatrix&&(Me=G.instanceMatrix),le==="instanceColor"&&G.instanceColor&&(Me=G.instanceColor));let Ee={};Ee.attribute=Me,Me&&Me.data&&(Ee.data=Me.data),Q[le]=Ee,J++}r.attributes=Q,r.attributesNum=J,r.index=F}function y(){let G=r.newAttributes;for(let V=0,k=G.length;V<k;V++)G[V]=0}function g(G){p(G,0)}function p(G,V){let k=r.newAttributes,F=r.enabledAttributes,Q=r.attributeDivisors;k[G]=1,F[G]===0&&(i.enableVertexAttribArray(G),F[G]=1),Q[G]!==V&&(i.vertexAttribDivisor(G,V),Q[G]=V)}function M(){let G=r.newAttributes,V=r.enabledAttributes;for(let k=0,F=V.length;k<F;k++)V[k]!==G[k]&&(i.disableVertexAttribArray(k),V[k]=0)}function R(G,V,k,F,Q,K,J){J===!0?i.vertexAttribIPointer(G,V,k,Q,K):i.vertexAttribPointer(G,V,k,F,Q,K)}function E(G,V,k,F){y();let Q=F.attributes,K=k.getAttributes(),J=V.defaultAttributeValues;for(let de in K){let le=K[de];if(le.location>=0){let ue=Q[de];if(ue===void 0&&(de==="instanceMatrix"&&G.instanceMatrix&&(ue=G.instanceMatrix),de==="instanceColor"&&G.instanceColor&&(ue=G.instanceColor)),ue!==void 0){let Me=ue.normalized,Ee=ue.itemSize,Ye=e.get(ue);if(Ye===void 0)continue;let ce=Ye.buffer,ve=Ye.type,Ie=Ye.bytesPerElement,Le=ve===i.INT||ve===i.UNSIGNED_INT||ue.gpuType===al;if(ue.isInterleavedBufferAttribute){let Se=ue.data,Ge=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,ft=ue.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Be=0;Be<le.locationSize;Be++)p(le.location+Be,Se.meshPerAttribute);G.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Be=0;Be<le.locationSize;Be++)g(le.location+Be);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Be=0;Be<le.locationSize;Be++)R(le.location+Be,Ee/le.locationSize,ve,Me,Ge*Ie,(ft+Ee/le.locationSize*Be)*Ie,Le)}else{if(ue.isInstancedBufferAttribute){for(let Se=0;Se<le.locationSize;Se++)p(le.location+Se,ue.meshPerAttribute);G.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Se=0;Se<le.locationSize;Se++)g(le.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Se=0;Se<le.locationSize;Se++)R(le.location+Se,Ee/le.locationSize,ve,Me,Ee*Ie,Ee/le.locationSize*Se*Ie,Le)}}else if(J!==void 0){let Me=J[de];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(le.location,Me);break;case 3:i.vertexAttrib3fv(le.location,Me);break;case 4:i.vertexAttrib4fv(le.location,Me);break;default:i.vertexAttrib1fv(le.location,Me)}}}}M()}function C(){D();for(let G in n){let V=n[G];for(let k in V){let F=V[k];for(let Q in F){let K=F[Q];for(let J in K)u(K[J].object),delete K[J];delete F[Q]}}delete n[G]}}function A(G){if(n[G.id]===void 0)return;let V=n[G.id];for(let k in V){let F=V[k];for(let Q in F){let K=F[Q];for(let J in K)u(K[J].object),delete K[J];delete F[Q]}}delete n[G.id]}function x(G){for(let V in n){let k=n[V];for(let F in k){let Q=k[F];if(Q[G.id]===void 0)continue;let K=Q[G.id];for(let J in K)u(K[J].object),delete K[J];delete Q[G.id]}}}function T(G){for(let V in n){let k=n[V],F=G.isInstancedMesh===!0?G.id:0,Q=k[F];if(Q!==void 0){for(let K in Q){let J=Q[K];for(let de in J)u(J[de].object),delete J[de];delete Q[K]}delete k[F],Object.keys(k).length===0&&delete n[V]}}}function D(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function tx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==qn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===Jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==bn&&x!==Mn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:E,maxSamples:C,samples:A}}function ix(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Gn,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let M=r?0:n,R=M*4,E=p.clippingState||null;l.value=E,E=u(m,h,R,f);for(let C=0;C!==R;++C)E[C]=t[C];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let p=f+y*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let R=0,E=f;R!==y;++R,E+=4)a.copy(d[R]).applyMatrix4(M,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Hf=256,sx=3,rx=20,op=256,lp=16,ax=3,ox=new X,lx=new ze,dr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $l(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ox}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(lx));let g=new or(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hf,Vl(e))}_fromTexture(e,t){e.mapping===Ti||e.mapping===Xi?this._setSize(e.image.length===0?Hf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yl(e,!1,!1),n=Math.log2(e)-sx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cx(),this._integrationMaterial=ux());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/lp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ax)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(op*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function cx(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${op}u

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
	`)}function ux(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lp}},`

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
	`)}function hx(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rx}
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
	`)}function dx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ya||f===Ma)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let y=new Pa(m.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===ya||f===Ma,y=f===Ti||f===Xi;if(m||y){let g=t.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new dr(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return m&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new dr(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===ya?h.mapping=Ti:f===Ma&&(h.mapping=Xi),h}function l(h){let f=0,m=6;for(let y=0;y<m;y++)h[y]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function fx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&jn("WebGLRenderer: "+n+" extension not supported."),s}}}function px(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(e.remove(y),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(m){let y=m.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function d(m){let y=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,R=g.count>=65535?er:js,E=new R(Math.ceil(M/3)*6,1),C=E.array;if(y!==null){let x=y.array;p=y.version;for(let T=0,D=0;T<M;T+=3){let I=x[T+0],G=x[T+1],V=x[T+2];C[D++]=I,C[D++]=G,C[D++]=G,C[D++]=V,C[D++]=V,C[D++]=I}}else{p=g.version;for(let x=0,T=0;x<M;x+=3){let D=x+0,I=x+1,G=x+2;C[T++]=D,C[T++]=I,C[T++]=I,C[T++]=G,C[T++]=G,C[T++]=D}}E.version=p;let A=r.get(m);A&&e.remove(A),r.set(m,E)}function h(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function mx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=h[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _x(i,e,t){let n=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],R=0;f===!0&&(R=1),m===!0&&(R=2),y===!0&&(R=3);let E=o.attributes.position.count*R,C=1;E>e.maxTextureSize&&(C=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let A=new Float32Array(E*C*4*d),x=new qr(A,E,C,d);x.type=Mn,x.needsUpdate=!0;let T=R*4;for(let I=0;I<d;I++){let G=g[I],V=p[I],k=M[I],F=E*C*4*I;for(let Q=0;Q<G.count;Q++){let K=Q*T;f===!0&&(s.fromBufferAttribute(G,Q),A[F+K+0]=s.x,A[F+K+1]=s.y,A[F+K+2]=s.z,A[F+K+3]=0),m===!0&&(s.fromBufferAttribute(V,Q),A[F+K+4]=s.x,A[F+K+5]=s.y,A[F+K+6]=s.z,A[F+K+7]=0),y===!0&&(s.fromBufferAttribute(k,Q),A[F+K+8]=s.x,A[F+K+9]=s.y,A[F+K+10]=s.z,A[F+K+11]=k.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new Ne(E,C)},n.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function xx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var vx={[pa]:"LINEAR_TONE_MAPPING",[ma]:"REINHARD_TONE_MAPPING",[ga]:"CINEON_TONE_MAPPING",[ps]:"ACES_FILMIC_TONE_MAPPING",[xa]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[_a]:"CUSTOM_TONE_MAPPING"};function yx(i,e,t,n,s,r){let a=new kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Nt;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));let d=new rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Qe(u,d),f=new Vi(-1,1,1,-1,0,1),m=null,y=null,g=!1,p,M=null,R=[],E=!1,C=performance.now();this.setSize=function(A,x){a.setSize(A,x),o!==null&&o.setSize(A,x),l!==null&&l.setSize(A,x);for(let T=0;T<R.length;T++){let D=R[T];D.setSize&&D.setSize(A,x)}},this.setEffects=function(A){R=A,E=R.length>0&&R[0].isRenderPass===!0;let x=a.width,T=a.height;R.length>0&&o===null&&(o=new kt(x,T,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),l=new kt(x,T,{type:Jt,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&R.some(I=>I.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new bi(x,T),r===!0&&(c.format=oi,c.type=gs)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let I=0;I<R.length;I++){let G=R[I];G.setSize&&G.setSize(x,T),D&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(A,x){if(g||A.toneMapping===ai&&R.length===0)return!1;if(M=x,x!==null){let T=x.width,D=x.height;(a.width!==T||a.height!==D)&&this.setSize(T,D)}return E===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=ai,!0},this.hasRenderPass=function(){return E},this.end=function(A){A.toneMapping=p,g=!0;let x=performance.now(),T=(x-C)/1e3;C=x;let D=a,I=o;for(let G=0;G<R.length;G++){let V=R[G];V.enabled!==!1&&(V.render(A,I,D,T),V.needsSwap!==!1&&(D=I,I=I===o?l:o))}if(m!==A.outputColorSpace||y!==A.toneMapping){m=A.outputColorSpace,y=A.toneMapping,d.defines={},st.getTransfer(m)===_t&&(d.defines.SRGB_TRANSFER="");let G=vx[y];G&&(d.defines[G]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,A.setRenderTarget(M),A.render(h,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var cp=new yn,up=new bi(1,1),hp=new jr(1),dp=new qr,fp=new Go,pp=new Kr,Gf=[],Vf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gf[s];if(r===void 0&&(r=new Float32Array(s),Gf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;qf.set(n),i.uniformMatrix2fv(this.addr,!1,qf),Qt(t,n)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),Qt(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),Qt(t,n)}}function Rx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function Kl(i){return i.version===0&&(i.compareFunction=Du,i.needsUpdate=!0),i}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(up):r=cp,t.setTexture2D(e||r,s)}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fp,s)}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(hp):r=pp,t.setTextureCube(e||r,s)}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dp,s)}function zx(i){switch(i){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return wx;case 35674:return Tx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return kx}}function Hx(i,e){i.uniform1fv(this.addr,e)}function Gx(i,e){let t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vx(i,e){let t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wx(i,e){let t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xx(i,e){let t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qx(i,e){let t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $x(i,e){let t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yx(i,e){i.uniform1iv(this.addr,e)}function Zx(i,e){i.uniform2iv(this.addr,e)}function Jx(i,e){i.uniform3iv(this.addr,e)}function Kx(i,e){i.uniform4iv(this.addr,e)}function Qx(i,e){i.uniform1uiv(this.addr,e)}function jx(i,e){i.uniform2uiv(this.addr,e)}function ev(i,e){i.uniform3uiv(this.addr,e)}function tv(i,e){i.uniform4uiv(this.addr,e)}function nv(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kl(up):a=cp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function iv(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fp,r[a])}function sv(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kl(hp):a=pp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function rv(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||dp,r[a])}function av(i){switch(i){case 5126:return Hx;case 35664:return Gx;case 35665:return Vx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return $x;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return Qx;case 36294:return jx;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}var Yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zx(t.type)}},Zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=av(t.type)}},Ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function $f(i,e){i.seq.push(e),i.map[e.id]=e}function ov(i,e,t){let n=i.name,s=n.length;for(Xu.lastIndex=0;;){let r=Xu.exec(n),a=Xu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$f(t,c===void 0?new Yu(o,i,e):new Zu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ju(o),$f(t,d)),t=d}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ov(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lv=37297,cv=0;function uv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zf=new Ze;function hv(i){st._getMatrix(Zf,st.workingColorSpace,i);let e=`mat3( ${Zf.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Gr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+uv(i.getShaderSource(e),o)}else return r}function dv(i,e){let t=hv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fv={[pa]:"Linear",[ma]:"Reinhard",[ga]:"Cineon",[ps]:"ACESFilmic",[xa]:"AgX",[va]:"Neutral",[_a]:"Custom"};function pv(i,e){let t=fv[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ql=new X;function mv(){st.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function _v(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ia(i){return i!==""}function Kf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(i){return i.replace(vv,yv)}function yv(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ku(t)}var Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(i){return i.replace(Mv,Sv)}function Sv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ep(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var bv={[ds]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function wv(i){return bv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tv={[Xi]:"ENVMAP_MODE_REFRACTION"};function Ev(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Av={[sl]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function Rv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Av[i.combine]||"ENVMAP_BLENDING_NONE"}function Cv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=wv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ev(t),d=Rv(t),h=gv(t),f=_v(r),m=s.createProgram(),y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ia).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ia).join(`
`),g.length>0&&(g+=`
`)):(y=[ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),g=[ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?je.tonemapping_pars_fragment:"",t.toneMapping!==ai?pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,dv("linearToOutputTexel",t.outputColorSpace),mv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Ku(a),a=Kf(a,t),a=Qf(a,t),o=Ku(o),o=Kf(o,t),o=Qf(o,t),a=jf(a),o=jf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=p+y+a,R=p+g+o,E=Yf(s,s.VERTEX_SHADER,M),C=Yf(s,s.FRAGMENT_SHADER,R);s.attachShader(m,E),s.attachShader(m,C),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(I){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(C)||"",F=G.trim(),Q=V.trim(),K=k.trim(),J=!0,de=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,E,C);else{let le=Jf(s,E,"vertex"),ue=Jf(s,C,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+le+`
`+ue)}else F!==""?$e("WebGLProgram: Program Info Log:",F):(Q===""||K==="")&&(de=!1);de&&(I.diagnostics={runnable:J,programLog:F,vertexShader:{log:Q,prefix:y},fragmentShader:{log:K,prefix:g}})}s.deleteShader(E),s.deleteShader(C),x=new hr(s,m),T=xv(s,m)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,lv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=C,this}var Iv=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ju(e),t.set(e,n)),n}},ju=class{constructor(e){this.id=Iv++,this.code=e,this.usedTimes=0}};function Pv(i){return i===qi||i===Ea||i===Aa}function Lv(i,e,t,n,s,r){let a=new Js,o=new Qu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,D,I,G,V){let k=I.fog,F=G.geometry,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||Q,K),de=h[x.type],le=n.precision;x.precision!==null&&(le=n.getMaxPrecision(x.precision),le!==x.precision&&$e("WebGLProgram.getParameters:",x.precision,"not supported, using",le,"instead."));let ue=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Me=ue!==void 0?ue.length:0,Ee=0;F.morphAttributes.position!==void 0&&(Ee=1),F.morphAttributes.normal!==void 0&&(Ee=2),F.morphAttributes.color!==void 0&&(Ee=3);let Ye,ce,ve,Ie;if(de){let me=ci[de];Ye=me.vertexShader,ce=me.fragmentShader}else{Ye=x.vertexShader,ce=x.fragmentShader;let me=o.getVertexShaderStage(x),fe=o.getFragmentShaderStage(x);o.update(x,me,fe),ve=me.id,Ie=fe.id}let Le=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ge=G.isInstancedMesh===!0,ft=G.isBatchedMesh===!0,Be=!!x.map,tt=!!x.matcap,Ue=!!J,We=Ue&&J.isPMREMTexture===!0,pt=!!x.aoMap,gt=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,ot=!!x.normalMap,qt=!!x.displacementMap,Mt=!!x.emissiveMap,wt=!!x.metalnessMap,Ft=!!x.roughnessMap,Lt=x.anisotropy>0,H=x.clearcoat>0,Bt=x.diffuseRoughness>0,ut=x.dispersion>0,Ke=x.retroreflectivity>0,Z=x.iridescence>0,ie=x.sheen>0,ge=x.transmission>0,te=Lt&&!!x.anisotropyMap,w=H&&!!x.clearcoatMap,v=H&&!!x.clearcoatNormalMap,N=H&&!!x.clearcoatRoughnessMap,Y=Bt&&!!x.diffuseRoughnessMap,B=Z&&!!x.iridescenceMap,q=Z&&!!x.iridescenceThicknessMap,he=ie&&!!x.sheenColorMap,se=ie&&!!x.sheenRoughnessMap,re=!!x.specularMap,ye=!!x.specularColorMap,De=!!x.specularIntensityMap,U=ge&&!!x.transmissionMap,oe=ge&&!!x.thicknessMap,_e=!!x.gradientMap,S=!!x.alphaMap,L=x.alphaTest>0,O=!!x.alphaHash,j=!!x.extensions,W=ai;x.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(W=i.toneMapping);let xe=We?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,pe={shaderID:de,shaderType:x.type,shaderName:x.name,vertexShader:Ye,fragmentShader:ce,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:le,batching:ft,batchingColor:ft&&G._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&G.instanceColor!==null,instancingMorph:Ge&&G.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:tt,envMap:Ue,envMapMode:Ue&&J.mapping,envMapPMREM:We,envMapMaxLod:We?xe.length-1:null,envMapSize:We?xe[0].width:null,aoMap:pt,lightMap:gt,bumpMap:Xt,normalMap:ot,displacementMap:qt,emissiveMap:Mt,normalMapObjectSpace:ot&&x.normalMapType===Mf,normalMapTangentSpace:ot&&x.normalMapType===Ra,packedNormalMap:ot&&x.normalMapType===Ra&&Pv(x.normalMap.format),metalnessMap:wt,roughnessMap:Ft,anisotropy:Lt,anisotropyMap:te,clearcoat:H,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:N,diffuseRoughness:Bt,diffuseRoughnessMap:Y,dispersion:ut,retroreflection:Ke,iridescence:Z,iridescenceMap:B,iridescenceThicknessMap:q,sheen:ie,sheenColorMap:he,sheenRoughnessMap:se,specularMap:re,specularColorMap:ye,specularIntensityMap:De,transmission:ge,transmissionMap:U,thicknessMap:oe,gradientMap:_e,opaque:x.transparent===!1&&x.blending===cr&&x.alphaToCoverage===!1,alphaMap:S,alphaTest:L,alphaHash:O,combine:x.combine,mapUv:Be&&f(x.map.channel),aoMapUv:pt&&f(x.aoMap.channel),lightMapUv:gt&&f(x.lightMap.channel),bumpMapUv:Xt&&f(x.bumpMap.channel),normalMapUv:ot&&f(x.normalMap.channel),displacementMapUv:qt&&f(x.displacementMap.channel),emissiveMapUv:Mt&&f(x.emissiveMap.channel),metalnessMapUv:wt&&f(x.metalnessMap.channel),roughnessMapUv:Ft&&f(x.roughnessMap.channel),anisotropyMapUv:te&&f(x.anisotropyMap.channel),clearcoatMapUv:w&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Y&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:B&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:q&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(x.sheenRoughnessMap.channel),specularMapUv:re&&f(x.specularMap.channel),specularColorMapUv:ye&&f(x.specularColorMap.channel),specularIntensityMapUv:De&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:oe&&f(x.thicknessMap.channel),alphaMapUv:S&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ot||Lt),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!F.attributes.uv&&(Be||S),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ee,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:W,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===_t,decodeVideoTextureEmissive:Mt&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===_t,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ln,flipSided:x.side===on,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:j&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j&&x.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)T.push(D),T.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(T,x),p(T,x)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let T=h[x.type],D;if(T){let I=ci[T];D=Ai.clone(I.uniforms)}else D=x.uniforms;return D}function R(x,T){let D=u.get(T);return D!==void 0?++D.usedTimes:(D=new Cv(i,T,x,s),c.push(D),u.set(T,D)),D}function E(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:R,releaseProgram:E,releaseShaderCache:C,programs:c,dispose:A}}function Dv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function tp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function np(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,y,g,p){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:p},i[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=m,M.materialVariant=a(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=g,M.group=p),e++,M}function l(h,f,m,y,g,p,M){M.reversedDepth===!0&&(g=-g);let R=o(h,f,m,y,g,p);m.transmission>0?n.push(R):m.transparent===!0?s.push(R):t.push(R)}function c(h,f,m,y,g,p){let M=o(h,f,m,y,g,p);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||Nv),n.length>1&&n.sort(f||tp),s.length>1&&s.sort(f||tp)}function d(){for(let h=e,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Uv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new np,i.set(n,[a])):s>=r.length?(a=new np,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new ze};break;case"SpotLight":t={position:new X,direction:new X,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function Ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bv=0;function kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zv(i){let e=new Fv,t=Ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new xt,a=new xt;function o(c){let u=0,d=0,h=0,f=0,m=0,y=0,g=0,p=0,M=0,R=0,E=0,C=0,A=0,x=0,T=0,D=0;c.sort(kv);for(let G=0,V=c.length;G<V;G++){let k=c[G],F=k.color,Q=k.intensity,K=k.distance,J=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===qi?J=k.shadow.map.texture:J=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=F.r*Q,d+=F.g*Q,h+=F.b*Q;else if(k.isSunLight){let de=e.get(k);if(de.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let le=k.shadow,ue=t.get(k);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[m]=ue,n.sunShadowMap[m]=J;let Me=le.getViewportCount();for(let Ee=0;Ee<Me;Ee++)n.sunShadowMatrix[y+Ee]=le.getMatrix(Ee),n.sunShadowCascade[y+Ee]=le._cascadeData[Ee];y+=Me,m++}n.sun[f]=de,f++}else if(k.isDirectionalLight){let de=e.get(k);if(de.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let le=k.shadow,ue=t.get(k);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize=le.mapSize,n.directionalShadow[g]=ue,n.directionalShadowMap[g]=J,n.directionalShadowMatrix[g]=k.shadow.matrix,C++}n.directional[g]=de,g++}else if(k.isSpotLight){let de=e.get(k);de.position.setFromMatrixPosition(k.matrixWorld),de.color.copy(F).multiplyScalar(Q),de.distance=K,de.coneCos=Math.cos(k.angle),de.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),de.decay=k.decay,n.spot[M]=de;let le=k.shadow;if(k.map&&(n.spotLightMap[T]=k.map,T++,le.updateMatrices(k),k.castShadow&&D++),n.spotLightMatrix[M]=le.matrix,k.castShadow){let ue=t.get(k);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize=le.mapSize,n.spotShadow[M]=ue,n.spotShadowMap[M]=J,x++}M++}else if(k.isRectAreaLight){let de=e.get(k);de.color.copy(F).multiplyScalar(Q),de.halfWidth.set(k.width*.5,0,0),de.halfHeight.set(0,k.height*.5,0),n.rectArea[R]=de,R++}else if(k.isPointLight){let de=e.get(k);if(de.color.copy(k.color).multiplyScalar(k.intensity),de.distance=k.distance,de.decay=k.decay,k.castShadow){let le=k.shadow,ue=t.get(k);ue.shadowIntensity=le.intensity,ue.shadowBias=le.bias,ue.shadowNormalBias=le.normalBias,ue.shadowRadius=le.radius,ue.shadowMapSize=le.mapSize,ue.shadowCameraNear=le.camera.near,ue.shadowCameraFar=le.camera.far,n.pointShadow[p]=ue,n.pointShadowMap[p]=J,n.pointShadowMatrix[p]=k.shadow.matrix,A++}n.point[p]=de,p++}else if(k.isHemisphereLight){let de=e.get(k);de.skyColor.copy(k.color).multiplyScalar(Q),de.groundColor.copy(k.groundColor).multiplyScalar(Q),n.hemi[E]=de,E++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==R||I.hemiLength!==E||I.numSunShadows!==m||I.numDirectionalShadows!==C||I.numPointShadows!==A||I.numSpotShadows!==x||I.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=R,n.point.length=p,n.hemi.length=E,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=M,I.rectAreaLength=R,I.hemiLength=E,I.numSunShadows=m,I.numDirectionalShadows=C,I.numPointShadows=A,I.numSpotShadows=x,I.numSpotMaps=T,n.version=Bv++)}function l(c,u){let d=0,h=0,f=0,m=0,y=0,g=0,p=u.matrixWorldInverse;for(let M=0,R=c.length;M<R;M++){let E=c[M];if(E.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(p),d++}else if(E.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),h++}else if(E.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),m++}else if(E.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function ip(i){let e=new zv(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Hv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ip(i),e.set(s,[o])):r>=a.length?(o=new ip(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`,Wv=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],Xv=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],sp=new xt,Ca=new X,qu=new X;function qv(i,e,t){let n=new Oi,s=new Ne,r=new Ne,a=new At,o=new Wo,l=new Xo,c={},u=t.maxTextureSize,d={[Wi]:on,[on]:Wi,[ln]:ln},h=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Gv,fragmentShader:Vv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Nt;m.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Qe(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let p=this.type;this.render=function(A,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Kd&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ds);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),V=i.state;V.setBlending(wi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let k=p!==this.type;k&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(Q=>Q.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,Q=A.length;F<Q;F++){let K=A[F],J=K.shadow;if(J===void 0){$e("WebGLShadowMap:",K,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let de=J.getFrameExtents();s.multiply(de),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/de.x),s.x=r.x*de.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/de.y),s.y=r.y*de.y,J.mapSize.y=r.y));let le=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=le,J.map===null||k===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===lr){if(K.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new kt(s.x,s.y,{format:qi,type:Jt,minFilter:vn,magFilter:vn,generateMipmaps:!1}),J.map.texture.name=K.name+".shadowMap",J.map.depthTexture=new bi(s.x,s.y,Mn),J.map.depthTexture.name=K.name+".shadowMapDepth",J.map.depthTexture.format=ei,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Dt,J.map.depthTexture.magFilter=Dt}else K.isPointLight?(J.map=new Pa(s.x),J.map.depthTexture=new jr(s.x,Xn)):(J.map=new kt(s.x,s.y),J.map.depthTexture=new bi(s.x,s.y,Xn)),J.map.depthTexture.name=K.name+".shadowMap",J.map.depthTexture.format=ei,this.type===ds?(J.map.depthTexture.compareFunction=le?Lu:Pu,J.map.depthTexture.minFilter=vn,J.map.depthTexture.magFilter=vn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=Dt,J.map.depthTexture.magFilter=Dt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ue=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();K.isPointLight!==!0&&J.updateMatrices(K,T);let Me=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:T.layers;for(let Ee=0;Ee<ue;Ee++){let Ye=J.getCamera(Ee);if(K.isPointLight){let ce=J.camera,ve=J.matrix,Ie=K.distance||ce.far;Ie!==ce.far&&(ce.far=Ie,ce.updateProjectionMatrix()),Ca.setFromMatrixPosition(K.matrixWorld),ce.position.copy(Ca),qu.copy(ce.position),qu.add(Wv[Ee]),ce.up.copy(Xv[Ee]),ce.lookAt(qu),ce.updateMatrixWorld(),ve.makeTranslation(-Ca.x,-Ca.y,-Ca.z),sp.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),J._frustum.setFromProjectionMatrix(sp,ce.coordinateSystem,ce.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(J.map),i.clear());let ce=J.getViewport(Ee);a.set(r.x*ce.x,r.y*ce.y,r.x*ce.z,r.y*ce.w),V.viewport(a)}n=J.getFrustum(Ee),E(x,T,Ye,K,Me,this.type)}J.isPointLightShadow!==!0&&this.type===lr&&M(J,T),J.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(D,I,G)};function M(A,x){let T=e.update(y);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new kt(s.x,s.y,{format:qi,type:Jt}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,T,h,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,T,f,y,null)}function R(A,x,T,D){let I=null,G=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(G!==void 0)I=G;else if(I=T.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=I.uuid,k=x.uuid,F=c[V];F===void 0&&(F={},c[V]=F);let Q=F[k];Q===void 0&&(Q=I.clone(),F[k]=Q,x.addEventListener("dispose",C)),I=Q}if(I.visible=x.visible,I.wireframe=x.wireframe,D===lr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=i.properties.get(I);V.light=T}return I}function E(A,x,T,D,I,G){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&G===lr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let F=e.update(A),Q=A.material;if(Array.isArray(Q)){let K=F.groups;for(let J=0,de=K.length;J<de;J++){let le=K[J],ue=Q[le.materialIndex];if(ue&&ue.visible){let Me=R(A,ue,D,G);A.onBeforeShadow(i,A,x,T,F,Me,le),i.renderBufferDirect(T,null,F,Me,A,le),A.onAfterShadow(i,A,x,T,F,Me,le)}}}else if(Q.visible){let K=R(A,Q,D,G);A.onBeforeShadow(i,A,x,T,F,K,null),i.renderBufferDirect(T,null,F,K,A,null),A.onAfterShadow(i,A,x,T,F,K,null)}}let k=A.children;for(let F=0,Q=k.length;F<Q;F++)E(k[F],x,T,D,I,G)}function C(A){A.target.removeEventListener("dispose",C);for(let T in c){let D=c[T],I=A.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function $v(i,e){function t(){let U=!1,oe=new At,_e=null,S=new At(0,0,0,0);return{setMask:function(L){_e!==L&&!U&&(i.colorMask(L,L,L,L),_e=L)},setLocked:function(L){U=L},setClear:function(L,O,j,W,xe){xe===!0&&(L*=W,O*=W,j*=W),oe.set(L,O,j,W),S.equals(oe)===!1&&(i.clearColor(L,O,j,W),S.copy(oe))},reset:function(){U=!1,_e=null,S.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,_e=null,S=null,L=null;return{setReversed:function(O){if(oe!==O){let j=e.get("EXT_clip_control");O?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),oe=O;let W=L;L=null,this.setClear(W)}},getReversed:function(){return oe},setTest:function(O){O?Se(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(O){_e!==O&&!U&&(i.depthMask(O),_e=O)},setFunc:function(O){if(oe&&(O=Pf[O]),S!==O){switch(O){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}S=O}},setLocked:function(O){U=O},setClear:function(O){L!==O&&(L=O,oe&&(O=1-O),i.clearDepth(O))},reset:function(){U=!1,_e=null,S=null,L=null,oe=!1}}}function s(){let U=!1,oe=null,_e=null,S=null,L=null,O=null,j=null,W=null,xe=null;return{setTest:function(pe){U||(pe?Se(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(pe){oe!==pe&&!U&&(i.stencilMask(pe),oe=pe)},setFunc:function(pe,me,fe){(_e!==pe||S!==me||L!==fe)&&(i.stencilFunc(pe,me,fe),_e=pe,S=me,L=fe)},setOp:function(pe,me,fe){(O!==pe||j!==me||W!==fe)&&(i.stencilOp(pe,me,fe),O=pe,j=me,W=fe)},setLocked:function(pe){U=pe},setClear:function(pe){xe!==pe&&(i.clearStencil(pe),xe=pe)},reset:function(){U=!1,oe=null,_e=null,S=null,L=null,O=null,j=null,W=null,xe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],y=null,g=!1,p=null,M=null,R=null,E=null,C=null,A=null,x=null,T=new ze(0,0,0),D=0,I=!1,G=null,V=null,k=null,F=null,Q=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,de=0,le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(le)[1]),J=de>=1):le.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),J=de>=2);let ue=null,Me={},Ee=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),ce=new At().fromArray(Ee),ve=new At().fromArray(Ye);function Ie(U,oe,_e,S){let L=new Uint8Array(4),O=i.createTexture();i.bindTexture(U,O),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let j=0;j<_e;j++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,S,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(oe+j,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return O}let Le={};Le[i.TEXTURE_2D]=Ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=Ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=Ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=Ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(Xs),ot(!1),qt(xu),Se(i.CULL_FACE),gt(wi);function Se(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function Ge(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ft(U,oe){return U===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===oe&&h[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),h[i.DRAW_FRAMEBUFFER]=oe,h[i.READ_FRAMEBUFFER]=oe,!0):h[U]===oe?!1:(i.bindFramebuffer(U,oe),h[U]=oe,!0)}function Be(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),h[U]||null}function tt(U,oe){let _e=m,S=!1;if(U){_e=f.get(oe),_e===void 0&&(_e=[],f.set(oe,_e));let L=U.textures;if(_e.length!==L.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let O=0,j=L.length;O<j;O++)_e[O]=i.COLOR_ATTACHMENT0+O;_e.length=L.length,S=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,S=!0);S&&i.drawBuffers(_e)}function Ue(U){return y!==U?(i.useProgram(U),y=U,!0):!1}let We={[fs]:i.FUNC_ADD,[jd]:i.FUNC_SUBTRACT,[ef]:i.FUNC_REVERSE_SUBTRACT};We[tf]=i.MIN,We[nf]=i.MAX;let pt={[sf]:i.ZERO,[rf]:i.ONE,[af]:i.SRC_COLOR,[Mu]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[of]:i.ONE_MINUS_SRC_COLOR,[Su]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(U,oe,_e,S,L,O,j,W,xe,pe){if(U===wi){g===!0&&(Ge(i.BLEND),g=!1);return}if(g===!1&&(Se(i.BLEND),g=!0),U!==Qd){if(U!==p||pe!==I){if((M!==fs||C!==fs)&&(i.blendEquation(i.FUNC_ADD),M=fs,C=fs),pe)switch(U){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wn:i.blendFunc(i.ONE,i.ONE);break;case vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",U);break}else switch(U){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vu:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",U);break}R=null,E=null,A=null,x=null,T.set(0,0,0),D=0,p=U,I=pe}return}L=L||oe,O=O||_e,j=j||S,(oe!==M||L!==C)&&(i.blendEquationSeparate(We[oe],We[L]),M=oe,C=L),(_e!==R||S!==E||O!==A||j!==x)&&(i.blendFuncSeparate(pt[_e],pt[S],pt[O],pt[j]),R=_e,E=S,A=O,x=j),(W.equals(T)===!1||xe!==D)&&(i.blendColor(W.r,W.g,W.b,xe),T.copy(W),D=xe),p=U,I=!1}function Xt(U,oe){U.side===ln?Ge(i.CULL_FACE):Se(i.CULL_FACE);let _e=U.side===on;oe&&(_e=!_e),ot(_e),U.blending===cr&&U.transparent===!1?gt(wi):gt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let S=U.stencilWrite;o.setTest(S),S&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),wt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(U){G!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),G=U)}function qt(U){U!==Zd?(Se(i.CULL_FACE),U!==V&&(U===xu?i.cullFace(i.BACK):U===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),V=U}function Mt(U){U!==k&&(J&&i.lineWidth(U),k=U)}function wt(U,oe,_e){U?(Se(i.POLYGON_OFFSET_FILL),(F!==oe||Q!==_e)&&(F=oe,Q=_e,a.getReversed()&&(oe=-oe,_e=-_e),i.polygonOffset(oe,_e))):Ge(i.POLYGON_OFFSET_FILL)}function Ft(U){U?Se(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function Lt(U){U===void 0&&(U=i.TEXTURE0+K-1),ue!==U&&(i.activeTexture(U),ue=U)}function H(U,oe,_e){_e===void 0&&(ue===null?_e=i.TEXTURE0+K-1:_e=ue);let S=Me[_e];S===void 0&&(S={type:void 0,texture:void 0},Me[_e]=S),(S.type!==U||S.texture!==oe)&&(ue!==_e&&(i.activeTexture(_e),ue=_e),i.bindTexture(U,oe||Le[U]),S.type=U,S.texture=oe)}function Bt(){let U=Me[ue];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(U){Ve("WebGLState:",U)}}function Ke(){try{i.compressedTexImage3D(...arguments)}catch(U){Ve("WebGLState:",U)}}function Z(){try{i.texSubImage2D(...arguments)}catch(U){Ve("WebGLState:",U)}}function ie(){try{i.texSubImage3D(...arguments)}catch(U){Ve("WebGLState:",U)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(U){Ve("WebGLState:",U)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(U){Ve("WebGLState:",U)}}function w(){try{i.texStorage2D(...arguments)}catch(U){Ve("WebGLState:",U)}}function v(){try{i.texStorage3D(...arguments)}catch(U){Ve("WebGLState:",U)}}function N(){try{i.texImage2D(...arguments)}catch(U){Ve("WebGLState:",U)}}function Y(){try{i.texImage3D(...arguments)}catch(U){Ve("WebGLState:",U)}}function B(U){return d[U]!==void 0?d[U]:i.getParameter(U)}function q(U,oe){d[U]!==oe&&(i.pixelStorei(U,oe),d[U]=oe)}function he(U){ce.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ce.copy(U))}function se(U){ve.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ve.copy(U))}function re(U,oe){let _e=c.get(oe);_e===void 0&&(_e=new WeakMap,c.set(oe,_e));let S=_e.get(U);S===void 0&&(S=i.getUniformBlockIndex(oe,U.name),i.uniformBlockBinding(oe,S,S),_e.set(U,S))}function ye(U,oe,_e){let L=c.get(oe).get(U);l[L]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,L,_e),l[L]=_e)}function De(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ue=null,Me={},h={},l={},f=new WeakMap,m=[],y=null,g=!1,p=null,M=null,R=null,E=null,C=null,A=null,x=null,T=new ze(0,0,0),D=0,I=!1,G=null,V=null,k=null,F=null,Q=null,ce.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:Ge,bindFramebuffer:ft,getBoundFramebuffer:Be,drawBuffers:tt,useProgram:Ue,setBlending:gt,setMaterial:Xt,setFlipSided:ot,setCullFace:qt,setLineWidth:Mt,setPolygonOffset:wt,setScissorTest:Ft,activeTexture:Lt,bindTexture:H,unbindTexture:Bt,compressedTexImage2D:ut,compressedTexImage3D:Ke,texImage2D:N,texImage3D:Y,pixelStorei:q,getParameter:B,updateUBOMapping:re,uniformBlockBinding:ye,texStorage2D:w,texStorage3D:v,texSubImage2D:Z,texSubImage3D:ie,compressedTexSubImage2D:ge,compressedTexSubImage3D:te,scissor:he,viewport:se,reset:De}}function Yv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,y=new FinalizationRegistry(w=>m.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,v){return g?new OffscreenCanvas(w,v):Vr("canvas")}function M(w,v,N){let Y=1,B=te(w);if((B.width>N||B.height>N)&&(Y=N/Math.max(B.width,B.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let q=Math.floor(Y*B.width),he=Math.floor(Y*B.height);h===void 0&&(h=p(q,he));let se=v?p(q,he):h;return se.width=q,se.height=he,se.getContext("2d").drawImage(w,0,0,q,he),$e("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+q+"x"+he+")."),se}else return"data"in w&&$e("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),w;return w}function R(w){return w.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function E(w){i.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(w,v,N,Y,B,q=!1){if(w!==null){if(i[w]!==void 0)return i[w];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let he;Y&&(he=e.get("EXT_texture_norm16"),he||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=v;if(v===i.RED&&(N===i.FLOAT&&(se=i.R32F),N===i.HALF_FLOAT&&(se=i.R16F),N===i.UNSIGNED_BYTE&&(se=i.R8),N===i.UNSIGNED_SHORT&&he&&(se=he.R16_EXT),N===i.SHORT&&he&&(se=he.R16_SNORM_EXT)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(se=i.R8UI),N===i.UNSIGNED_SHORT&&(se=i.R16UI),N===i.UNSIGNED_INT&&(se=i.R32UI),N===i.BYTE&&(se=i.R8I),N===i.SHORT&&(se=i.R16I),N===i.INT&&(se=i.R32I)),v===i.RG&&(N===i.FLOAT&&(se=i.RG32F),N===i.HALF_FLOAT&&(se=i.RG16F),N===i.UNSIGNED_BYTE&&(se=i.RG8),N===i.UNSIGNED_SHORT&&he&&(se=he.RG16_EXT),N===i.SHORT&&he&&(se=he.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(se=i.RG8UI),N===i.UNSIGNED_SHORT&&(se=i.RG16UI),N===i.UNSIGNED_INT&&(se=i.RG32UI),N===i.BYTE&&(se=i.RG8I),N===i.SHORT&&(se=i.RG16I),N===i.INT&&(se=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(se=i.RGB8UI),N===i.UNSIGNED_SHORT&&(se=i.RGB16UI),N===i.UNSIGNED_INT&&(se=i.RGB32UI),N===i.BYTE&&(se=i.RGB8I),N===i.SHORT&&(se=i.RGB16I),N===i.INT&&(se=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),N===i.UNSIGNED_INT&&(se=i.RGBA32UI),N===i.BYTE&&(se=i.RGBA8I),N===i.SHORT&&(se=i.RGBA16I),N===i.INT&&(se=i.RGBA32I)),v===i.RGB&&(N===i.UNSIGNED_SHORT&&he&&(se=he.RGB16_EXT),N===i.SHORT&&he&&(se=he.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),v===i.RGBA){let re=q?Gr:st.getTransfer(B);N===i.FLOAT&&(se=i.RGBA32F),N===i.HALF_FLOAT&&(se=i.RGBA16F),N===i.UNSIGNED_BYTE&&(se=re===_t?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&he&&(se=he.RGBA16_EXT),N===i.SHORT&&he&&(se=he.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(w,v){let N;return w?v===null||v===Xn||v===gs?N=i.DEPTH24_STENCIL8:v===Mn?N=i.DEPTH32F_STENCIL8:v===ur&&(N=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Xn||v===gs?N=i.DEPTH_COMPONENT24:v===Mn?N=i.DEPTH_COMPONENT32F:v===ur&&(N=i.DEPTH_COMPONENT16),N}function T(w,v){return R(w)===!0||w.isFramebufferTexture&&w.minFilter!==Dt&&w.minFilter!==vn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function D(w){let v=new WeakRef(w);n.get(w).__ref=v,m.add(v),y.register(w,v,v)}function I(w){let v=n.get(w).__ref;v!==void 0&&(m.delete(v),y.unregister(v))}function G(w){k(w.target)}function V(w){F(w.target)}function k(w){w.removeEventListener("dispose",G),I(w),K(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function F(w){w.removeEventListener("dispose",V),I(w),de(w)}function Q(){for(let w of m){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?F(v):k(v))}m.clear(),d.clear()}function K(w){let v=n.get(w);if(v.__webglInit===void 0)return;let N=w.source,Y=f.get(N);if(Y){let B=Y[v.__cacheKey];B.usedTimes--,B.usedTimes===0&&J(w),Object.keys(Y).length===0&&f.delete(N)}n.remove(w)}function J(w){let v=n.get(w);i.deleteTexture(v.__webglTexture);let N=w.source,Y=f.get(N);delete Y[v.__cacheKey],a.memory.textures--}function de(w){let v=n.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let N=w.depthTexture;if(N&&N.renderTarget===w&&k(N),w.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(v.__webglFramebuffer[B]))for(let q=0;q<v.__webglFramebuffer[B].length;q++)i.deleteFramebuffer(v.__webglFramebuffer[B][q]);else i.deleteFramebuffer(v.__webglFramebuffer[B]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[B])}else{if(Array.isArray(v.__webglFramebuffer))for(let B=0;B<v.__webglFramebuffer.length;B++)i.deleteFramebuffer(v.__webglFramebuffer[B]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let B=0;B<v.__webglColorRenderbuffer.length;B++)v.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[B]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Y=w.textures;for(let B=0,q=Y.length;B<q;B++){let he=n.get(Y[B]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(Y[B])}n.remove(w)}let le=0;function ue(){le=0}function Me(){return le}function Ee(w){le=w}function Ye(){let w=le;return w>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),le+=1,w}function ce(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ve(w,v){let N=n.get(w);if(w.isVideoTexture&&ie(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&N.__version!==w.version){let Y=w.image;if(Y===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(N,w,v);return}}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function Ie(w,v){let N=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){gt(N,w,v);return}else w.isExternalTexture&&(N.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function Le(w,v){let N=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){gt(N,w,v);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function Se(w,v){let N=n.get(w);if(w.version>0&&N.__version!==w.version){Xt(N,w,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let Ge={[qs]:i.REPEAT,[Qn]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},ft={[Dt]:i.NEAREST,[rl]:i.NEAREST_MIPMAP_NEAREST,[wu]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[vf]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},Be={[bf]:i.NEVER,[Du]:i.ALWAYS,[wf]:i.LESS,[Pu]:i.LEQUAL,[Tf]:i.EQUAL,[Lu]:i.GEQUAL,[Ef]:i.GREATER,[Af]:i.NOTEQUAL};function tt(w,v){let N=v.magFilter,Y=v.minFilter;if(v.type===Mn&&v.format!==ei&&v.format!==oi&&e.has("OES_texture_float_linear")===!1&&((N!==Dt||Y!==Dt&&Y!==rl)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Dt,Y=Y!==Dt&&Y!==vn&&v.mipmaps.length>0?rl:Dt),i.texParameteri(w,i.TEXTURE_WRAP_S,Ge[v.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ge[v.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ge[v.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ft[N]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ft[Y]),v.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Dt||v.minFilter!==wu&&v.minFilter!==ms||v.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ue(w,v){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",G),D(v));let Y=v.source,B=f.get(Y);B===void 0&&(B={},f.set(Y,B));let q=ce(v);if(q!==w.__cacheKey){B[q]===void 0&&(B[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),B[q].usedTimes++;let he=B[w.__cacheKey];he!==void 0&&(B[w.__cacheKey].usedTimes--,he.usedTimes===0&&J(v)),w.__cacheKey=q,w.__webglTexture=B[q].texture}return N}function We(w,v,N){return Math.floor(Math.floor(w/N)/v)}function pt(w,v,N,Y){let q=w.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,N,Y,v.data);else{q.sort((De,U)=>De.start-U.start);let he=0;for(let De=1;De<q.length;De++){let U=q[he],oe=q[De],_e=U.start+U.count,S=We(oe.start,v.width,4),L=We(U.start,v.width,4);oe.start<=_e+1&&S===L&&We(oe.start+oe.count-1,v.width,4)===S?U.count=Math.max(U.count,oe.start+oe.count-U.start):(++he,q[he]=oe)}q.length=he+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let De=0,U=q.length;De<U;De++){let oe=q[De],_e=Math.floor(oe.start/4),S=Math.ceil(oe.count/4),L=_e%v.width,O=Math.floor(_e/v.width),j=S,W=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,L),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,L,O,j,W,N,Y,v.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function gt(w,v,N){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let B=Ue(w,v),q=v.source;t.bindTexture(Y,w.__webglTexture,i.TEXTURE0+N);let he=n.get(q);if(q.version!==he.__version||B===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let W=st.getPrimaries(st.workingColorSpace),xe=v.colorSpace===Ei?null:st.getPrimaries(v.colorSpace),pe=v.colorSpace===Ei||W===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let re=M(v.image,!1,s.maxTextureSize);re=ge(v,re);let ye=r.convert(v.format,v.colorSpace),De=r.convert(v.type),U=A(v.internalFormat,ye,De,v.normalized,v.colorSpace,v.isVideoTexture);tt(Y,v);let oe,_e=v.mipmaps,S=v.isVideoTexture!==!0,L=he.__version===void 0||B===!0,O=q.dataReady,j=T(v,re);if(v.isDepthTexture)U=x(v.format===oi,v.type),L&&(S?t.texStorage2D(i.TEXTURE_2D,1,U,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,U,re.width,re.height,0,ye,De,null));else if(v.isDataTexture)if(_e.length>0){S&&L&&t.texStorage2D(i.TEXTURE_2D,j,U,_e[0].width,_e[0].height);for(let W=0,xe=_e.length;W<xe;W++)oe=_e[W],S?O&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,oe.width,oe.height,ye,De,oe.data):t.texImage2D(i.TEXTURE_2D,W,U,oe.width,oe.height,0,ye,De,oe.data);v.generateMipmaps=!1}else S?(L&&t.texStorage2D(i.TEXTURE_2D,j,U,re.width,re.height),O&&pt(v,re,ye,De)):t.texImage2D(i.TEXTURE_2D,0,U,re.width,re.height,0,ye,De,re.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){S&&L&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,U,_e[0].width,_e[0].height,re.depth);for(let W=0,xe=_e.length;W<xe;W++)if(oe=_e[W],v.format!==qn)if(ye!==null)if(S){if(O)if(v.layerUpdates.size>0){let pe=ku(oe.width,oe.height,v.format,v.type);for(let me of v.layerUpdates){let fe=oe.data.subarray(me*pe/oe.data.BYTES_PER_ELEMENT,(me+1)*pe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,me,oe.width,oe.height,1,ye,fe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,oe.width,oe.height,re.depth,ye,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,U,oe.width,oe.height,re.depth,0,oe.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else S?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,oe.width,oe.height,re.depth,ye,De,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,U,oe.width,oe.height,re.depth,0,ye,De,oe.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{S&&L&&t.texStorage2D(i.TEXTURE_2D,j,U,_e[0].width,_e[0].height);for(let W=0,xe=_e.length;W<xe;W++)oe=_e[W],v.format!==qn?ye!==null?S?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,oe.width,oe.height,ye,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,W,U,oe.width,oe.height,0,oe.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):S?O&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,oe.width,oe.height,ye,De,oe.data):t.texImage2D(i.TEXTURE_2D,W,U,oe.width,oe.height,0,ye,De,oe.data)}else if(v.isDataArrayTexture)if(S){if(L&&t.texStorage3D(i.TEXTURE_2D_ARRAY,j,U,re.width,re.height,re.depth),O)if(v.layerUpdates.size>0){let W=ku(re.width,re.height,v.format,v.type);for(let xe of v.layerUpdates){let pe=re.data.subarray(xe*W/re.data.BYTES_PER_ELEMENT,(xe+1)*W/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,re.width,re.height,1,ye,De,pe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ye,De,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,re.width,re.height,re.depth,0,ye,De,re.data);else if(v.isData3DTexture)S?(L&&t.texStorage3D(i.TEXTURE_3D,j,U,re.width,re.height,re.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ye,De,re.data)):t.texImage3D(i.TEXTURE_3D,0,U,re.width,re.height,re.depth,0,ye,De,re.data);else if(v.isFramebufferTexture){if(L)if(S)t.texStorage2D(i.TEXTURE_2D,j,U,re.width,re.height);else{let W=re.width,xe=re.height;for(let pe=0;pe<j;pe++)t.texImage2D(i.TEXTURE_2D,pe,U,W,xe,0,ye,De,null),W>>=1,xe>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let W=i.canvas;if(W.getAttribute("content")!=="drawable"&&W.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==W){W.appendChild(re),d.add(v),W.onpaint=fe=>{let be=fe.changedElements;for(let Xe of d)be.includes(Xe.image)&&(Xe.needsUpdate=!0)},W.requestPaint();return}let xe;try{xe=W.getElementImageDefaultSize(re)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;W.requestPaint();return}let pe=Math.ceil(xe.width),me=Math.ceil(xe.height);if(pe===0||me===0)return;(L||w.__width!==pe||w.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,pe,me,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=pe,w.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:pe,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(S&&L){let W=te(_e[0]);t.texStorage2D(i.TEXTURE_2D,j,U,W.width,W.height)}for(let W=0,xe=_e.length;W<xe;W++)oe=_e[W],S?O&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ye,De,oe):t.texImage2D(i.TEXTURE_2D,W,U,ye,De,oe);v.generateMipmaps=!1}else if(S){if(L){let W=te(re);t.texStorage2D(i.TEXTURE_2D,j,U,W.width,W.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,De,re)}else t.texImage2D(i.TEXTURE_2D,0,U,ye,De,re);R(v)&&v.mipmapsAutoUpdate===!0&&E(Y),he.__version=q.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Xt(w,v,N){if(v.image.length!==6)return;let Y=Ue(w,v),B=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+N);let q=n.get(B);if(B.version!==q.__version||Y===!0){t.activeTexture(i.TEXTURE0+N);let he=st.getPrimaries(st.workingColorSpace),se=v.colorSpace===Ei?null:st.getPrimaries(v.colorSpace),re=v.colorSpace===Ei||he===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ye=v.isCompressedTexture||v.image[0].isCompressedTexture,De=v.image[0]&&v.image[0].isDataTexture,U=[];for(let me=0;me<6;me++)!ye&&!De?U[me]=M(v.image[me],!0,s.maxCubemapSize):U[me]=De?v.image[me].image:v.image[me],U[me]=ge(v,U[me]);let oe=U[0],_e=r.convert(v.format,v.colorSpace),S=r.convert(v.type),L=A(v.internalFormat,_e,S,v.normalized,v.colorSpace),O=v.isVideoTexture!==!0,j=q.__version===void 0||Y===!0,W=B.dataReady,xe=T(v,oe);tt(i.TEXTURE_CUBE_MAP,v);let pe;if(v.isDepthTexture){if(L=x(v.format===oi,v.type),j)if(O)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,L,oe.width,oe.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,L,oe.width,oe.height,0,_e,S,null)}else if(ye){O&&j&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,L,oe.width,oe.height);for(let me=0;me<6;me++){pe=U[me].mipmaps;for(let fe=0;fe<pe.length;fe++){let be=pe[fe];v.format!==qn?_e!==null?O?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,fe,0,0,be.width,be.height,_e,be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,fe,L,be.width,be.height,0,be.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,fe,0,0,be.width,be.height,_e,S,be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,fe,L,be.width,be.height,0,_e,S,be.data)}}}else{if(pe=v.mipmaps,O&&j){pe.length>0&&xe++;let me=te(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,L,me.width,me.height)}for(let me=0;me<6;me++)if(De){O?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,U[me].width,U[me].height,_e,S,U[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,L,U[me].width,U[me].height,0,_e,S,U[me].data);for(let fe=0;fe<pe.length;fe++){let Xe=pe[fe].image[me].image;O?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,fe+1,0,0,Xe.width,Xe.height,_e,S,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,fe+1,L,Xe.width,Xe.height,0,_e,S,Xe.data)}}else{O?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,_e,S,U[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,L,_e,S,U[me]);for(let fe=0;fe<pe.length;fe++){let be=pe[fe];O?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,fe+1,0,0,_e,S,be.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,fe+1,L,_e,S,be.image[me])}}}R(v)&&v.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),q.__version=B.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ot(w,v,N,Y,B,q){let he=r.convert(N.format,N.colorSpace),se=r.convert(N.type),re=A(N.internalFormat,he,se,N.normalized,N.colorSpace),ye=n.get(v),De=n.get(N);if(De.__renderTarget=v,!ye.__hasExternalTextures){let U=Math.max(1,v.width>>q),oe=Math.max(1,v.height>>q);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?t.texImage3D(B,q,re,U,oe,v.depth,0,he,se,null):t.texImage2D(B,q,re,U,oe,0,he,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Z(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,B,De.__webglTexture,0,Ke(v)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,B,De.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(w,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,w),v.depthBuffer){let Y=v.depthTexture,B=Y&&Y.isDepthTexture?Y.type:null,q=x(v.stencilBuffer,B),he=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Z(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(v),q,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(v),q,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,q,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,w)}else{let Y=v.textures;for(let B=0;B<Y.length;B++){let q=Y[B],he=r.convert(q.format,q.colorSpace),se=r.convert(q.type),re=A(q.internalFormat,he,se,q.normalized,q.colorSpace);Z(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(v),re,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(v),re,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,re,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(w,v,N){let Y=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=n.get(v.depthTexture);B.__renderTarget=v;let q=Y?v.depthTexture.image[0]:v.depthTexture.image;(!B.__webglTexture||q.width!==v.width||q.height!==v.height)&&(q.width=v.width,q.height=v.height,v.depthTexture.needsUpdate=!0),Y?Se(v.depthTexture,0):ve(v.depthTexture,0);let he=B.__webglTexture,se=Ke(v),re=Y?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ye=v.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ei)Z(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,he,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,he,0);else if(v.depthTexture.format===oi)Z(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,re,he,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,ye,re,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function wt(w){let v=n.get(w),N=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let Y=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let B=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",B)};Y.addEventListener("dispose",B),v.__depthDisposeCallback=B}v.__boundDepthTexture=Y}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(N)for(let Y=0;Y<6;Y++)Mt(v.__webglFramebuffer[Y],w,Y);else w.texture.mipmaps.length>0?Mt(v.__webglFramebuffer[0],w,0):Mt(v.__webglFramebuffer,w,0);else if(N){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),qt(v.__webglDepthbuffer[Y],w,!1);else{let B=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,q)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),qt(v.__webglDepthbuffer,w,!1);else{let B=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(w,v,N){let Y=n.get(w);v!==void 0&&ot(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&wt(w)}function Lt(w){let v=w.texture,N=n.get(w),Y=n.get(v);w.addEventListener("dispose",V),D(w);let B=w.textures,q=w.isWebGLCubeRenderTarget===!0,he=B.length>1;if(he||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,a.memory.textures++),q){N.__webglFramebuffer=[];for(let se=0;se<6;se++)if(v.mipmaps.length>0){N.__webglFramebuffer[se]=[];for(let re=0;re<v.mipmaps.length;re++)N.__webglFramebuffer[se][re]=i.createFramebuffer()}else N.__webglFramebuffer[se]=i.createFramebuffer()}else{if(v.mipmaps.length>0){N.__webglFramebuffer=[];for(let se=0;se<v.mipmaps.length;se++)N.__webglFramebuffer[se]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(he)for(let se=0,re=B.length;se<re;se++){let ye=n.get(B[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Z(w)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let se=0;se<B.length;se++){let re=B[se];N.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[se]);let ye=r.convert(re.format,re.colorSpace),De=r.convert(re.type),U=A(re.internalFormat,ye,De,re.normalized,re.colorSpace,w.isXRRenderTarget===!0),oe=Ke(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,U,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,N.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),qt(N.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),tt(i.TEXTURE_CUBE_MAP,v);for(let se=0;se<6;se++)if(v.mipmaps.length>0)for(let re=0;re<v.mipmaps.length;re++)ot(N.__webglFramebuffer[se][re],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else ot(N.__webglFramebuffer[se],w,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);R(v)?E(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(he){for(let se=0,re=B.length;se<re;se++){let ye=B[se],De=n.get(ye),U=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(U=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,De.__webglTexture),tt(U,ye),ot(N.__webglFramebuffer,w,ye,i.COLOR_ATTACHMENT0+se,U,0),R(ye)&&E(U)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(se=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,Y.__webglTexture),tt(se,v),v.mipmaps.length>0)for(let re=0;re<v.mipmaps.length;re++)ot(N.__webglFramebuffer[re],w,v,i.COLOR_ATTACHMENT0,se,re);else ot(N.__webglFramebuffer,w,v,i.COLOR_ATTACHMENT0,se,0);R(v)?E(se):v.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&wt(w)}function H(w){let v=w.textures;for(let N=0,Y=v.length;N<Y;N++){let B=v[N];if(R(B)&&B.mipmapsAutoUpdate===!0){let q=C(w),he=n.get(B).__webglTexture;t.bindTexture(q,he),E(q),t.unbindTexture()}}}let Bt=[];function ut(w){if(w.samples>0){if(Z(w)===!1){let v=w.textures,N=w.width,Y=w.height,B=i.COLOR_BUFFER_BIT,q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(w),se=v.length>1;if(se)for(let ye=0;ye<v.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ye=0;ye<v.length;ye++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[ye]);let De=n.get(v[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,De,0)}i.blitFramebuffer(0,0,N,Y,0,0,N,Y,B,i.NEAREST),l===!0&&(Bt.length=0,Bt.push(i.COLOR_ATTACHMENT0+ye),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Bt.push(q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<v.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,he.__webglColorRenderbuffer[ye]);let De=n.get(v[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,De,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Ke(w){return Math.min(s.maxSamples,w.samples)}function Z(w){let v=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ie(w){let v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function ge(w,v){let N=w.colorSpace,Y=w.format,B=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==Hr&&N!==Ei&&(st.getTransfer(N)===_t?(Y!==qn||B!==bn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",N)),v}function te(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ye,this.resetTextureUnits=ue,this.getTextureUnits=Me,this.setTextureUnits=Ee,this.setTexture2D=ve,this.setTexture2DArray=Ie,this.setTexture3D=Le,this.setTextureCube=Se,this.rebindTextures=Ft,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Z,this.dispose=Q}function Zv(i,e){function t(n,s=Ei){let r,a=st.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Tu)return i.BYTE;if(n===Eu)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===Jt)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Iu)return i.RGB;if(n===qn)return i.RGBA;if(n===ei)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===qi)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===Sa||n===ba||n===wa||n===Ta)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===xl||n===vl||n===yl||n===Ml||n===Ea||n===Sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===xl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Bl||n===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Hl||n===Aa||n===Gl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kv=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:Jv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},th=class extends ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,y=typeof XRWebGLBinding<"u",g=new eh,p={},M=t.getContextAttributes(),R=null,E=null,C=[],A=[],x=new Ne,T=null,D=null,I=new rn;I.viewport=new At;let G=new rn;G.viewport=new At;let V=[I,G],k=new nl,F=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let ve=C[ce];return ve===void 0&&(ve=new Ks,C[ce]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ce){let ve=C[ce];return ve===void 0&&(ve=new Ks,C[ce]=ve),ve.getGripSpace()},this.getHand=function(ce){let ve=C[ce];return ve===void 0&&(ve=new Ks,C[ce]=ve),ve.getHandSpace()};function K(ce){let ve=A.indexOf(ce.inputSource);if(ve===-1)return;let Ie=C[ve];Ie!==void 0&&(Ie.update(ce.inputSource,ce.frame,c||a),Ie.dispatchEvent({type:ce.type,data:ce.inputSource}))}function J(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",de);for(let ce=0;ce<C.length;ce++){let ve=A[ce];ve!==null&&(A[ce]=null,C[ce].disconnect(ve))}F=null,Q=null,g.reset();for(let ce in p)delete p[ce];if(e.setRenderTarget(R),f=null,h=null,d=null,s=null,E=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),D!==null){let ce=D.camera;ce.fov=D.fov,ce.zoom=D.zoom,ce.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){r=ce,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){o=ce,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ce){c=ce},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ce){if(s=ce,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",J),s.addEventListener("inputsourceschange",de),M.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Le=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=M.stencil?oi:ei,Le=M.stencil?gs:Xn);let Ge={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ge),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new kt(h.textureWidth,h.textureHeight,{format:qn,type:bn,depthTexture:new bi(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ie={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new kt(f.framebufferWidth,f.framebufferHeight,{format:qn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function de(ce){for(let ve=0;ve<ce.removed.length;ve++){let Ie=ce.removed[ve],Le=A.indexOf(Ie);Le>=0&&(A[Le]=null,C[Le].disconnect(Ie))}for(let ve=0;ve<ce.added.length;ve++){let Ie=ce.added[ve],Le=A.indexOf(Ie);if(Le===-1){for(let Ge=0;Ge<C.length;Ge++)if(Ge>=A.length){A.push(Ie),Le=Ge;break}else if(A[Ge]===null){A[Ge]=Ie,Le=Ge;break}if(Le===-1)break}let Se=C[Le];Se&&Se.connect(Ie)}}function le(ce,ve){ve===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(ve.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(s===null)return;let ve=ce.near,Ie=ce.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(Ie=g.depthFar)),k.near=G.near=I.near=ve,k.far=G.far=I.far=Ie,(F!==k.near||Q!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),F=k.near,Q=k.far),k.layers.mask=ce.layers.mask|6,I.layers.mask=k.layers.mask&-5,G.layers.mask=k.layers.mask&-3;let Le=ce.parent,Se=k.cameras;le(k,Le);for(let Ge=0;Ge<Se.length;Ge++)le(Se[Ge],Le);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&ce.isPerspectiveCamera&&(D={camera:ce,fov:ce.fov,zoom:ce.zoom}),ue(ce,k,Le)};function ue(ce,ve,Ie){Ie===null?ce.matrix.copy(ve.matrixWorld):(ce.matrix.copy(Ie.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(ve.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(ve.projectionMatrix),ce.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=Xr*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(ce){l=ce,h!==null&&(h.fixedFoveation=ce),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ce)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(ce){return p[ce]};let Me=null;function Ee(ce,ve){if(u=ve.getViewerPose(c||a),m=ve,u!==null){let Ie=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Le=!1;Ie.length!==k.cameras.length&&(k.cameras.length=0,Le=!0);for(let Be=0;Be<Ie.length;Be++){let tt=Ie[Be],Ue=null;if(f!==null)Ue=f.getViewport(tt);else{let pt=d.getViewSubImage(h,tt);Ue=pt.viewport,Be===0&&(e.setRenderTargetTextures(E,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(E))}let We=V[Be];We===void 0&&(We=new rn,We.layers.enable(Be),We.viewport=new At,V[Be]=We),We.matrix.fromArray(tt.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(tt.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Be===0&&(k.matrix.copy(We.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Le===!0&&k.cameras.push(We)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Be=d.getDepthInformation(Ie[0]);Be&&Be.isValid&&Be.texture&&g.init(Be,s.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Be=0;Be<Ie.length;Be++){let tt=Ie[Be].camera;if(tt){let Ue=p[tt];Ue||(Ue=new ea,p[tt]=Ue);let We=d.getCameraImage(tt);Ue.sourceTexture=We}}}}for(let Ie=0;Ie<C.length;Ie++){let Le=A[Ie],Se=C[Ie];Le!==null&&Se!==void 0&&Se.update(Le,ve,c||a)}Me&&Me(ce,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),m=null}let Ye=new rp;Ye.setAnimationLoop(Ee),this.setAnimationLoop=function(ce){Me=ce},this.dispose=function(){}}},Qv=new xt,mp=new Ze;mp.set(-1,0,0,0,1,0,0,0,1);function jv(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Fu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,R,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,R):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),R=M.envMap,E=M.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mp),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,R){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=R*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ey(i,e,t,n){let s={},r={};function a(M,R){let E=R.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,R){let E=s[M.id];E===void 0&&(m(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",g));let C=R.program;n.updateUBOMapping(M,C);let A=e.render.frame;r[M.id]!==A&&(c(M),r[M.id]=A)}function l(M){let R=i.createBuffer(),E=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(M){let R=s[M.id],E=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let A=0,x=E.length;A<x;A++){let T=E[A];if(Array.isArray(T))for(let D=0,I=T.length;D<I;D++)u(T[D],A,D,C);else u(T,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,R,E,C){if(h(M,R,E,C)===!0){let A=M.__offset,x=M.value;if(Array.isArray(x)){let T=0;for(let D=0;D<x.length;D++){let I=x[D],G=y(I,!0);d(I,M.__data,T),T+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,M.__data)}}function d(M,R,E){typeof M=="number"||typeof M=="boolean"?R[E]=M:M.isMatrix3?(R[E]=M.elements[0],R[E+1]=M.elements[1],R[E+2]=M.elements[2],R[E+3]=0,R[E+4]=M.elements[3],R[E+5]=M.elements[4],R[E+6]=M.elements[5],R[E+7]=0,R[E+8]=M.elements[6],R[E+9]=M.elements[7],R[E+10]=M.elements[8],R[E+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-E),E):M.toArray(R,E)}function h(M,R,E,C){let A=M.value,x=R+"_"+E;if(Array.isArray(A)){C[x]===void 0&&(C[x]=[]);let T=C[x],D=!1;for(let I=0;I<A.length;I++)f(A[I],T,I)===!0&&(D=!0);return D}return f(A,C,x)}function f(M,R,E){if(R[E]===void 0)return typeof M=="number"||typeof M=="boolean"?R[E]=M:ArrayBuffer.isView(M)?R[E]=M.slice():R[E]=M.clone(),!0;{let C=R[E];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return R[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function m(M){let R=M.uniforms,E=0,C=16;for(let x=0,T=R.length;x<T;x++){let D=Array.isArray(R[x])?R[x]:[R[x]];for(let I=0,G=D.length;I<G;I++){let V=D[I],k=Array.isArray(V.value)?V.value:[V.value],F=Array.isArray(R[x])||Array.isArray(V.value),Q=E;for(let J=0,de=k.length;J<de;J++){let le=k[J],ue=y(le,F),Me=E%C,Ee=Me%ue.boundary,Ye=Me+Ee;E+=Ee,Ye!==0&&C-Ye<ue.storage&&(E+=C-Ye),J===0&&(Q=E),E+=ue.storage}let K=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new K((E-Q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Q}}let A=E%C;return A>0&&(E+=C-A),M.__size=E,M.__cache={},this}function y(M,R){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(M){let R=M.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function ny(){return li===null&&(li=new Zr(ty,16,16,qi,Jt),li.name="DFG_LUT",li.minFilter=vn,li.magFilter=vn,li.wrapS=Qn,li.wrapT=Qn,li.generateMipmaps=!1,li.needsUpdate=!0),li}var Zl=class{constructor(e={}){let{canvas:t=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let y=f,g=new Set([dl,hl,ul]),p=new Set([bn,Xn,ur,gs,ol,ll]),M=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,A=null,x=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,G=!1,V=null,k=null,F=null,Q=null;this._outputColorSpace=nn;let K=0,J=0,de=null,le=-1,ue=null,Me=new At,Ee=new At,Ye=null,ce=new ze(0),ve=0,Ie=t.width,Le=t.height,Se=1,Ge=null,ft=null,Be=new At(0,0,Ie,Le),tt=new At(0,0,Ie,Le),Ue=!1,We=new Oi,pt=new Vo,gt=!1,Xt=!1,ot=new xt,qt=new X,Mt=new At,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Lt(){return de===null?Se:1}let H=n;function Bt(b,z){return t.getContext(b,z)}let ut,Ke,Z,ie,ge,te,w,v,N,Y,B,q,he,se,re,ye,De,U,oe,_e,S,L,O;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",me,!1),H===null){let z="webgl2";if(H=Bt(z,b),H===null)throw Bt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}j()}catch(b){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Ve("WebGLRenderer: "+b.message),b}function j(){ut=new fx(H),ut.init(),S=new Zv(H,ut),Ke=new nx(H,ut,e,S),Z=new $v(H,ut),Ke.reversedDepthBuffer&&h&&Z.buffers.depth.setReversed(!0),k=H.createFramebuffer(),F=H.createFramebuffer(),Q=H.createFramebuffer(),ie=new gx(H),ge=new Dv,te=new Yv(H,ut,Z,ge,Ke,S,ie),w=new dx(I),v=new m0(H),L=new ex(H,v),N=new px(H,v,ie,L),Y=new xx(H,N,v,L,ie),U=new _x(H,Ke,te),re=new ix(ge),B=new Lv(I,w,ut,Ke,L,re),q=new jv(I,ge),he=new Uv,se=new Hv(ut),De=new j_(I,w,Z,Y,m,l),ye=new qv(I,Y,Ke),O=new ey(H,ie,Ke,Z),oe=new tx(H,ut,ie),_e=new mx(H,ut,ie),ie.programs=B.programs,I.capabilities=Ke,I.extensions=ut,I.properties=ge,I.renderLists=he,I.shadowMap=ye,I.state=Z,I.info=ie}y!==bn&&(D=new yx(y,t.width,t.height,o,s,r));let W=new th(I,H);this.xr=W,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let b=ut.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ut.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b===void 0||b===Se||(Se=b,this.setSize(Ie,Le,!1))},this.getSize=function(b){return b.set(Ie,Le)},this.setSize=function(b,z,ae=!0){if(W.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=b,Le=z,t.width=Math.floor(b*Se),t.height=Math.floor(z*Se),ae===!0&&(t.style.width=b+"px",t.style.height=z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Ie*Se,Le*Se).floor()},this.setDrawingBufferSize=function(b,z,ae){Ie=b,Le=z,Se=ae,t.width=Math.floor(b*ae),t.height=Math.floor(z*ae),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(y===bn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Me)},this.getViewport=function(b){return b.copy(Be)},this.setViewport=function(b,z,ae,ee){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,z,ae,ee),Z.viewport(Me.copy(Be).multiplyScalar(Lt()).round())},this.getScissor=function(b){return b.copy(tt)},this.setScissor=function(b,z,ae,ee){b.isVector4?tt.set(b.x,b.y,b.z,b.w):tt.set(b,z,ae,ee),Z.scissor(Ee.copy(tt).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(b){Z.setScissorTest(Ue=b)},this.setOpaqueSort=function(b){Ge=b},this.setTransparentSort=function(b){ft=b},this.getClearColor=function(b){return b.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,ae=!0){let ee=0;if(b){let ne=!1;if(de!==null){let we=de.texture.format;ne=g.has(we)}if(ne){let we=de.texture.type,Fe=p.has(we),Te=De.getClearColor(),Pe=De.getClearAlpha(),He=Te.r,qe=Te.g,lt=Te.b;Fe?(M[0]=He,M[1]=qe,M[2]=lt,M[3]=Pe,H.clearBufferuiv(H.COLOR,0,M)):(R[0]=He,R[1]=qe,R[2]=lt,R[3]=Pe,H.clearBufferiv(H.COLOR,0,R))}else ee|=H.COLOR_BUFFER_BIT}z&&(ee|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ee|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&H.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),D!==null&&D.dispose(),De.dispose(),he.dispose(),se.dispose(),te.dispose(),ge.dispose(),w.dispose(),Y.dispose(),N.dispose(),L.dispose(),O.dispose(),B.dispose(),W.dispose(),W.removeEventListener("sessionstart",en),W.removeEventListener("sessionend",$n),Pn.stop()};function xe(b){b.preventDefault(),Wr("WebGLRenderer: Context Lost."),G=!0}function pe(){Wr("WebGLRenderer: Context Restored."),G=!1;let b=ie.autoReset,z=ye.enabled,ae=ye.autoUpdate,ee=ye.needsUpdate,ne=ye.type;j(),ie.autoReset=b,ye.enabled=z,ye.autoUpdate=ae,ye.needsUpdate=ee,ye.type=ne}function me(b){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function fe(b){let z=b.target;z.removeEventListener("dispose",fe),be(z)}function be(b){Xe(b),ge.remove(b)}function Xe(b){let z=ge.get(b).programs;z!==void 0&&(z.forEach(function(ae){B.releaseProgram(ae)}),(b.isShaderMaterial||b.isNodeMaterial)&&B.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,ae,ee,ne,we){z===null&&(z=wt);let Fe=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Te=ym(b,z,ae,ee,ne);Z.setMaterial(ee,Fe);let Pe=ae.index,He=1;if(ee.wireframe===!0){if(Pe=N.getWireframeAttribute(ae),Pe===void 0)return;He=2}let qe=ae.drawRange,lt=ae.attributes.position,ke=qe.start*He,it=(qe.start+qe.count)*He;we!==null&&(ke=Math.max(ke,we.start*He),it=Math.min(it,(we.start+we.count)*He)),Pe!==null?(ke=Math.max(ke,0),it=Math.min(it,Pe.count)):lt!=null&&(ke=Math.max(ke,0),it=Math.min(it,lt.count));let Ot=it-ke;if(Ot<0||Ot===1/0)return;L.setup(ne,ee,Te,ae,Pe);let Rt,Et=oe;if(Pe!==null&&(Rt=v.get(Pe),Et=_e,Et.setIndex(Rt)),ne.isMesh)ee.wireframe===!0?(Z.setLineWidth(ee.wireframeLinewidth*Lt()),Et.setMode(H.LINES)):Et.setMode(H.TRIANGLES);else if(ne.isLine){let un=ee.linewidth;un===void 0&&(un=1),Z.setLineWidth(un*Lt()),ne.isLineSegments?Et.setMode(H.LINES):ne.isLineLoop?Et.setMode(H.LINE_LOOP):Et.setMode(H.LINE_STRIP)}else ne.isPoints?Et.setMode(H.POINTS):ne.isSprite&&Et.setMode(H.TRIANGLES);if(ne.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Et.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let un=ne._multiDrawStarts,Oe=ne._multiDrawCounts,gn=ne._multiDrawCount,yt=Pe?v.get(Pe).bytesPerElement:1,Qi=ge.get(ee).currentProgram.getUniforms();for(let hn=0;hn<gn;hn++)Qi.setValue(H,"_gl_DrawID",hn),Et.render(un[hn]/yt,Oe[hn])}else if(ne.isInstancedMesh)Et.renderInstances(ke,Ot,ne.count);else if(ae.isInstancedBufferGeometry){let un=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Oe=Math.min(ae.instanceCount,un);Et.renderInstances(ke,Ot,Oe)}else Et.render(ke,Ot)};function ht(b,z,ae,ee){V!==null&&b.isNodeMaterial&&V.setObject(ee,b),gt===!0&&re.setState(b,ae,!1),b.transparent===!0&&b.side===ln&&b.forceSinglePass===!1?(b.side=on,b.needsUpdate=!0,br(b,z,ee),b.side=Wi,b.needsUpdate=!0,br(b,z,ee),b.side=ln):br(b,z,ee)}this.compile=function(b,z,ae=null){ae===null&&(ae=b),V!==null&&V.renderStart(b,z,ae),A=se.get(ae),A.init(z),T.push(A),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(A.pushLight(ne),ne.castShadow&&A.pushShadow(ne))}),b!==ae&&b.traverseVisible(function(ne){ne.isLight&&ne.layers.test(z.layers)&&(A.pushLight(ne),ne.castShadow&&A.pushShadow(ne))}),A.setupLights(),V!==null&&V.updateLights(A.state.lightsArray),Xt=this.localClippingEnabled,gt=re.init(this.clippingPlanes,Xt),gt===!0&&re.setGlobalState(this.clippingPlanes,z),V!==null&&ye.render(A.state.shadowsArray,ae,z);let ee=new Set;return b.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let we=ne.material;if(we)if(Array.isArray(we))for(let Fe=0;Fe<we.length;Fe++){let Te=we[Fe];ht(Te,ae,z,ne),ee.add(Te)}else ht(we,ae,z,ne),ee.add(we)}),A=T.pop(),V!==null&&V.renderEnd(),ee},this.compileAsync=function(b,z,ae=null){let ee=this.compile(b,z,ae);return new Promise(ne=>{function we(){if(ee.forEach(function(Fe){let Pe=ge.get(Fe).currentProgram;(Pe===void 0||Pe.isReady())&&ee.delete(Fe)}),ee.size===0){ne(b);return}setTimeout(we,10)}ut.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let nt=null;function $t(b){nt&&nt(b)}function en(){Pn.stop()}function $n(){Pn.start()}let Pn=new rp;Pn.setAnimationLoop($t),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(b){nt=b,W.setAnimationLoop(b),b===null?Pn.stop():Pn.start()},W.addEventListener("sessionstart",en),W.addEventListener("sessionend",$n),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;V!==null&&V.renderStart(b,z);let ae=W.enabled===!0&&W.isPresenting===!0,ee=D!==null&&(de===null||ae)&&D.begin(I,de);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera(z),z=W.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,z,de),A=se.get(b,T.length),A.init(z),A.state.textureUnits=te.getTextureUnits(),T.push(A),ot.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?pt.setFromArrayCamera(z):We.setFromProjectionMatrix(ot,Dn,z.reversedDepth),Xt=this.localClippingEnabled,gt=re.init(this.clippingPlanes,Xt),C=he.get(b,x.length),C.init(),x.push(C),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let Fe=I.xr.getDepthSensingMesh();Fe!==null&&Ji(Fe,z,-1/0,I.sortObjects)}Ji(b,z,0,I.sortObjects),C.finish(),V!==null&&V.updateLights(A.state.lightsArray),I.sortObjects===!0&&C.sort(Ge,ft),Ft=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Ft&&De.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),gt===!0&&re.beginShadows();let ne=A.state.shadowsArray;if(ye.render(ne,b,z),gt===!0&&re.endShadows(),(ee&&D.hasRenderPass())===!1){let Fe=C.opaque,Te=C.transmissive;if(A.setupLights(),z.isArrayCamera){let Pe=z.cameras;if(Te.length>0)for(let He=0,qe=Pe.length;He<qe;He++){let lt=Pe[He];Ki(Fe,Te,b,lt)}Ft&&De.render(b);for(let He=0,qe=Pe.length;He<qe;He++){let lt=Pe[He];mi(C,b,lt,lt.viewport)}}else Te.length>0&&Ki(Fe,Te,b,z),Ft&&De.render(b),mi(C,b,z)}de!==null&&J===0&&(te.updateMultisampleRenderTarget(de),te.updateRenderTargetMipmap(de)),ee&&D.end(I),b.isScene===!0&&b.onAfterRender(I,b,z),L.resetDefaultState(),le=-1,ue=null,T.pop(),T.length>0?(A=T[T.length-1],te.setTextureUnits(A.state.textureUnits),gt===!0&&re.setGlobalState(I.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,V!==null&&V.renderEnd()};function Ji(b,z,ae,ee){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)ae=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let Fe=z.isArrayCamera?pt:We;if(!b.frustumCulled||b.intersectsFrustum(Fe)){ee&&Mt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ot);let Te=Y.update(b),Pe=b.material;Pe.visible&&C.push(b,Te,Pe,ae,Mt.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){let Fe=z.isArrayCamera?pt:We;if(!b.frustumCulled||b.intersectsFrustum(Fe)){let Te=Y.update(b),Pe=b.material;if(ee&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Mt.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Mt.copy(Te.boundingSphere.center)),Mt.applyMatrix4(b.matrixWorld).applyMatrix4(ot)),Array.isArray(Pe)){let He=Te.groups;for(let qe=0,lt=He.length;qe<lt;qe++){let ke=He[qe],it=Pe[ke.materialIndex];it&&it.visible&&C.push(b,Te,it,ae,Mt.z,ke,z)}}else Pe.visible&&C.push(b,Te,Pe,ae,Mt.z,null,z)}}}let we=b.children;for(let Fe=0,Te=we.length;Fe<Te;Fe++)Ji(we[Fe],z,ae,ee)}function mi(b,z,ae,ee){let{opaque:ne,transmissive:we,transparent:Fe}=b;A.setupLightsView(ae),gt===!0&&re.setGlobalState(I.clippingPlanes,ae),ee&&Z.viewport(Me.copy(ee)),ne.length>0&&$a(ne,z,ae),we.length>0&&$a(we,z,ae),Fe.length>0&&$a(Fe,z,ae),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Ki(b,z,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[ee.id]===void 0){let ke=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[ee.id]=new kt(1,1,{generateMipmaps:!0,type:ke?Jt:bn,minFilter:ms,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let we=A.state.transmissionRenderTarget[ee.id],Fe=ee.viewport||Me;we.setSize(Fe.z*I.transmissionResolutionScale,Fe.w*I.transmissionResolutionScale);let Te=I.getRenderTarget(),Pe=I.getActiveCubeFace(),He=I.getActiveMipmapLevel();I.setRenderTarget(we),I.getClearColor(ce),ve=I.getClearAlpha(),ve<1&&I.setClearColor(16777215,.5),I.clear(),Ft&&De.render(ae);let qe=I.toneMapping;I.toneMapping=ai;let lt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),A.setupLightsView(ee),gt===!0&&re.setGlobalState(I.clippingPlanes,ee),$a(b,ae,ee),te.updateMultisampleRenderTarget(we),te.updateRenderTargetMipmap(we),ut.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let it=0,Ot=z.length;it<Ot;it++){let Rt=z[it],{object:Et,geometry:un,material:Oe,group:gn}=Rt;if(Oe.side===ln&&Et.layers.test(ee.layers)){let yt=Oe.side;Oe.side=on,Oe.needsUpdate=!0,Xh(Et,ae,ee,un,Oe,gn),Oe.side=yt,Oe.needsUpdate=!0,ke=!0}}ke===!0&&(te.updateMultisampleRenderTarget(we),te.updateRenderTargetMipmap(we))}I.setRenderTarget(Te,Pe,He),I.setClearColor(ce,ve),lt!==void 0&&(ee.viewport=lt),I.toneMapping=qe}function $a(b,z,ae){let ee=z.isScene===!0?z.overrideMaterial:null;for(let ne=0,we=b.length;ne<we;ne++){let Fe=b[ne],{object:Te,geometry:Pe,group:He}=Fe,qe=Fe.material;qe.allowOverride===!0&&ee!==null&&(qe=ee),Te.layers.test(ae.layers)&&Xh(Te,z,ae,Pe,qe,He)}}function Xh(b,z,ae,ee,ne,we){V!==null&&ne.isNodeMaterial&&V.setObject(b,ne),b.onBeforeRender(I,z,ae,ee,ne,we),b.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ne.onBeforeRender(I,z,ae,ee,b,we),ne.transparent===!0&&ne.side===ln&&ne.forceSinglePass===!1?(ne.side=on,ne.needsUpdate=!0,I.renderBufferDirect(ae,z,ee,ne,b,we),ne.side=Wi,ne.needsUpdate=!0,I.renderBufferDirect(ae,z,ee,ne,b,we),ne.side=ln):I.renderBufferDirect(ae,z,ee,ne,b,we),b.onAfterRender(I,z,ae,ee,ne,we)}function qh(b){let z=0;for(let ae of b)ae.texture!==null&&z++;return z}function br(b,z,ae){z.isScene!==!0&&(z=wt);let ee=ge.get(b),ne=A.state.lights,we=A.state.shadowsArray,Fe=ne.state.version,Te=B.getParameters(b,ne.state,we,z,ae,A.state.lightProbeGridArray),Pe=B.getProgramCacheKey(Te),He=ee.programs;ee.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,ee.fog=z.fog;let qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ee.envMap=w.get(b.envMap||ee.environment,qe),ee.envMapRotation=ee.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,He===void 0&&(b.addEventListener("dispose",fe),He=new Map,ee.programs=He,ee.programVariants=new Map);let lt=He.get(Pe);if(lt!==void 0){if(ee.currentProgram===lt&&ee.lightsStateVersion===Fe)return Yh(b,Te),lt}else Te.uniforms=B.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,ae,Te),b.onBeforeCompile(Te,I),lt=B.acquireProgram(Te,Pe),He.set(Pe,lt),ee.uniforms=Te.uniforms;let ke=ee.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=re.uniform),Yh(b,Te),ee.needsLights=Sm(b),ee.lightsStateVersion=Fe,ee.needsLights&&(ke.ambientLightColor.value=ne.state.ambient,ke.sunLights.value=ne.state.sun,ke.sunLightShadows.value=ne.state.sunShadow,ke.directionalLights.value=ne.state.directional,ke.directionalLightShadows.value=ne.state.directionalShadow,ke.spotLights.value=ne.state.spot,ke.spotLightShadows.value=ne.state.spotShadow,ke.rectAreaLights.value=ne.state.rectArea,ke.ltc_1.value=ne.state.rectAreaLTC1,ke.ltc_2.value=ne.state.rectAreaLTC2,ke.pointLights.value=ne.state.point,ke.pointLightShadows.value=ne.state.pointShadow,ke.hemisphereLights.value=ne.state.hemi,ke.sunShadowMatrix.value=ne.state.sunShadowMatrix,ke.sunShadowCascade.value=ne.state.sunShadowCascade,ke.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,ke.spotLightMatrix.value=ne.state.spotLightMatrix,ke.spotLightMap.value=ne.state.spotLightMap,ke.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=qh(A.state.lightProbeGridArray),ee.currentProgram=lt,ee.uniformsList=null,lt}function vm(b,z,ae,ee,ne){let we=ge.get(b),Fe=we.currentProgram.id+","+ee+","+ne,Te=we.programVariants.get(Fe);return Te===void 0?(Te=br(b,z,ae),we.programVariants.set(Fe,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=ee,we.toneMapping=ne),Te}function $h(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=hr.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Yh(b,z){let ae=ge.get(b);ae.outputColorSpace=z.outputColorSpace,ae.batching=z.batching,ae.batchingColor=z.batchingColor,ae.instancing=z.instancing,ae.instancingColor=z.instancingColor,ae.instancingMorph=z.instancingMorph,ae.skinning=z.skinning,ae.morphTargets=z.morphTargets,ae.morphNormals=z.morphNormals,ae.morphColors=z.morphColors,ae.morphTargetsCount=z.morphTargetsCount,ae.numClippingPlanes=z.numClippingPlanes,ae.numIntersection=z.numClipIntersection,ae.vertexAlphas=z.vertexAlphas,ae.vertexTangents=z.vertexTangents,ae.toneMapping=z.toneMapping}function ym(b,z,ae,ee,ne){z.isScene!==!0&&(z=wt),te.resetTextureUnits();let we=z.fog,Fe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?z.environment:null,Te=de===null?I.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:st.workingColorSpace,Pe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,He=w.get(ee.envMap||Fe,Pe),qe=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,lt=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!ae.morphAttributes.position,it=!!ae.morphAttributes.normal,Ot=!!ae.morphAttributes.color,Rt=ai;ee.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Rt=I.toneMapping);let Et=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,un=Et!==void 0?Et.length:0,Oe=ge.get(ee),gn=A.state.lights;if(gt===!0&&(Xt===!0||b!==ue)){let Ct=b===ue&&ee.id===le;re.setState(ee,b,Ct)}let yt=!1,Qi=!1;ee.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==gn.state.version||ne.isBatchedMesh&&Oe.batching===!1||!ne.isBatchedMesh&&Oe.batching===!0||ne.isBatchedMesh&&Oe.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&Oe.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&Oe.instancing===!1||!ne.isInstancedMesh&&Oe.instancing===!0||ne.isSkinnedMesh&&Oe.skinning===!1||!ne.isSkinnedMesh&&Oe.skinning===!0||ne.isInstancedMesh&&Oe.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&Oe.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&Oe.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&Oe.instancingMorph===!1&&ne.morphTexture!==null||Oe.envMap!==He||ee.fog===!0&&Oe.fog!==we||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==re.numPlanes||Oe.numIntersection!==re.numIntersection)||Oe.vertexAlphas!==qe||Oe.vertexTangents!==lt||Oe.morphTargets!==ke||Oe.morphNormals!==it||Oe.morphColors!==Ot||Oe.morphTargetsCount!==un||Oe.numLightProbeGrids!==qh(A.state.lightProbeGridArray)?yt=!0:(Oe.outputColorSpace!==Te||Oe.toneMapping!==Rt)&&(Qi=!0):(yt=!0,Oe.__version=ee.version);let hn=Oe.currentProgram;(yt===!0||Qi===!0)&&(hn=Qi===!0?vm(ee,z,ne,Te,Rt):br(ee,z,ne),V&&ee.isNodeMaterial&&V.onUpdateProgram(ee,hn,Oe));let Ya=!1,Pi=!1,ji=!1,mt=hn.getUniforms(),tn=Oe.uniforms;if(Z.useProgram(hn.program)&&(Ya=!0,Pi=!0,ji=!0),ee.id!==le&&(le=ee.id,Pi=!0),Ya||ue!==b){Z.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(H,"projectionMatrix",b.projectionMatrix),mt.setValue(H,"viewMatrix",b.matrixWorldInverse);let Yt=mt.map.cameraPosition;Yt!==void 0&&Yt.setValue(H,qt.setFromMatrixPosition(b.matrixWorld)),Ke.logarithmicDepthBuffer&&mt.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&mt.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),ue!==b&&(ue=b,Pi=!0,ji=!0)}if(Oe.needsLights&&(gn.state.sunShadowMap.length>0&&mt.setValue(H,"sunShadowMap",gn.state.sunShadowMap,te),gn.state.directionalShadowMap.length>0&&mt.setValue(H,"directionalShadowMap",gn.state.directionalShadowMap,te),gn.state.spotShadowMap.length>0&&mt.setValue(H,"spotShadowMap",gn.state.spotShadowMap,te),gn.state.pointShadowMap.length>0&&mt.setValue(H,"pointShadowMap",gn.state.pointShadowMap,te)),ne.isSkinnedMesh){mt.setOptional(H,ne,"bindMatrix"),mt.setOptional(H,ne,"bindMatrixInverse");let Ct=ne.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),mt.setValue(H,"boneTexture",Ct.boneTexture,te))}ne.isBatchedMesh&&(mt.setOptional(H,ne,"batchingTexture"),mt.setValue(H,"batchingTexture",ne._matricesTexture,te),mt.setOptional(H,ne,"batchingIdTexture"),mt.setValue(H,"batchingIdTexture",ne._indirectTexture,te),mt.setOptional(H,ne,"batchingColorTexture"),ne._colorsTexture!==null&&mt.setValue(H,"batchingColorTexture",ne._colorsTexture,te));let Fn=ae.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&U.update(ne,ae,hn),(Pi||Oe.receiveShadow!==ne.receiveShadow)&&(Oe.receiveShadow=ne.receiveShadow,mt.setValue(H,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&z.environment!==null&&(tn.envMapIntensity.value=z.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=ny()),Pi){if(mt.setValue(H,"toneMappingExposure",I.toneMappingExposure),Oe.needsLights&&Mm(tn,ji),we&&ee.fog===!0&&q.refreshFogUniforms(tn,we),q.refreshMaterialUniforms(tn,ee,Se,Le,A.state.transmissionRenderTarget[b.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Ct=E,Yt=0;for(let Yn of A.state.lightProbeGridArray)Yn.texture!==null&&(Ct.textures[Yt]=Yn.texture,Ct.min[Yt]=Yn.boundingBox.min,Ct.max[Yt]=Yn.boundingBox.max,Ct.resolution[Yt]=Yn.resolution,Ct.intensity[Yt]=Yn.intensity,Yt++);for(let Yn in Ct)Ct[Yn].length=Yt;tn.probesSH.value=Ct.textures,tn.probesMin.value=Ct.min,tn.probesMax.value=Ct.max,tn.probesResolution.value=Ct.resolution,tn.probesIntensity.value=Ct.intensity}hr.upload(H,$h(Oe),tn,te)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(hr.upload(H,$h(Oe),tn,te),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&mt.setValue(H,"center",ne.center),mt.setValue(H,"modelViewMatrix",ne.modelViewMatrix),mt.setValue(H,"normalMatrix",ne.normalMatrix),mt.setValue(H,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){let Ct=ee.uniformsGroups;for(let Yt=0,Yn=Ct.length;Yt<Yn;Yt++){let Jh=Ct[Yt];O.update(Jh,hn),O.bind(Jh,hn)}}return hn}function Mm(b,z){b.ambientLightColor.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Sm(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(b,z,ae){let ee=ge.get(b);ee.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),ge.get(b.texture).__webglTexture=z,ge.get(b.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){let ae=ge.get(b);ae.__webglFramebuffer=z,ae.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,ae=0){de=b,K=z,J=ae;let ee=null,ne=!1,we=!1;if(b){let Te=ge.get(b);if(Te.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(H.FRAMEBUFFER,Te.__webglFramebuffer),Me.copy(b.viewport),Ee.copy(b.scissor),Ye=b.scissorTest,Z.viewport(Me),Z.scissor(Ee),Z.setScissorTest(Ye),le=-1;return}else if(Te.__webglFramebuffer===void 0)te.setupRenderTarget(b);else if(Te.__hasExternalTextures)te.rebindTextures(b,ge.get(b.texture).__webglTexture,ge.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let qe=b.depthTexture;if(Te.__boundDepthTexture!==qe){if(qe!==null&&ge.has(qe)&&(b.width!==qe.image.width||b.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(b)}}let Pe=b.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(we=!0);let He=ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(He[z])?ee=He[z][ae]:ee=He[z],ne=!0):b.samples>0&&te.useMultisampledRTT(b)===!1?ee=ge.get(b).__webglMultisampledFramebuffer:Array.isArray(He)?ee=He[ae]:ee=He,Me.copy(b.viewport),Ee.copy(b.scissor),Ye=b.scissorTest}else Me.copy(Be).multiplyScalar(Se).round(),Ee.copy(tt).multiplyScalar(Se).round(),Ye=Ue;if(ae!==0&&(ee=k),Z.bindFramebuffer(H.FRAMEBUFFER,ee)&&Z.drawBuffers(b,ee),Z.viewport(Me),Z.scissor(Ee),Z.setScissorTest(Ye),ne){let Te=ge.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,Te.__webglTexture,ae)}else if(we){let Te=z;for(let Pe=0;Pe<b.textures.length;Pe++){let He=ge.get(b.textures[Pe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Pe,He.__webglTexture,ae,Te)}}else if(b!==null&&ae!==0){let Te=ge.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Te.__webglTexture,ae)}le=-1};function Zh(b){let z=ge.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Ke.textureFormatReadable(b.format),z.__typeReadable=Ke.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,ae,ee,ne,we,Fe,Te=0){if(!(b&&b.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let He=Z.getBoundFramebuffer(H.READ_FRAMEBUFFER);Z.bindFramebuffer(H.READ_FRAMEBUFFER,Pe);try{let qe=b.textures[Te],lt=qe.format,ke=qe.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Te);let it=Zh(qe);if(it.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(it.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-ee&&ae>=0&&ae<=b.height-ne&&H.readPixels(z,ae,ee,ne,S.convert(lt),S.convert(ke),we)}finally{Z.bindFramebuffer(H.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(b,z,ae,ee,ne,we,Fe,Te=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(z>=0&&z<=b.width-ee&&ae>=0&&ae<=b.height-ne){let He=Z.getBoundFramebuffer(H.READ_FRAMEBUFFER);Z.bindFramebuffer(H.READ_FRAMEBUFFER,Pe);let qe=b.textures[Te],lt=qe.format,ke=qe.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Te);let it=Zh(qe);if(it.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(it.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ot),H.bufferData(H.PIXEL_PACK_BUFFER,we.byteLength,H.STREAM_READ),H.readPixels(z,ae,ee,ne,S.convert(lt),S.convert(ke),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Z.bindFramebuffer(H.READ_FRAMEBUFFER,He);let Rt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await If(H,Rt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ot),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,we),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ot),H.deleteSync(Rt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,ae=0){let ee=Math.pow(2,-ae),ne=Math.floor(b.image.width*ee),we=Math.floor(b.image.height*ee),Fe=z!==null?z.x:0,Te=z!==null?z.y:0;te.setTexture2D(b,0),Z.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ae,0,0,Fe,Te,ne,we),Z.unbindTexture()},this.copyTextureToTexture=function(b,z,ae=null,ee=null,ne=0,we=0){let Fe,Te,Pe,He,qe,lt,ke,it,Ot,Rt=b.isCompressedTexture?b.mipmaps[we]:b.image;if(ae!==null)Fe=ae.max.x-ae.min.x,Te=ae.max.y-ae.min.y,Pe=ae.isBox3?ae.max.z-ae.min.z:1,He=ae.min.x,qe=ae.min.y,lt=ae.isBox3?ae.min.z:0;else{let mt=Math.pow(2,-ne);Fe=Math.floor(b.width*mt),Te=Math.floor(b.height*mt),b.isDataArrayTexture?Pe=Rt.depth:b.isData3DTexture?Pe=Math.floor(Rt.depth*mt):Pe=1,He=0,qe=0,lt=0}ee!==null?(ke=ee.x,it=ee.y,Ot=ee.z):(ke=0,it=0,Ot=0);let Et=S.convert(z.format),un=S.convert(z.type),Oe;z.isData3DTexture?(te.setTexture3D(z,0),Oe=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(te.setTexture2DArray(z,0),Oe=H.TEXTURE_2D_ARRAY):(te.setTexture2D(z,0),Oe=H.TEXTURE_2D),Z.activeTexture(H.TEXTURE0),Z.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),Z.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Z.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);let gn=Z.getParameter(H.UNPACK_ROW_LENGTH),yt=Z.getParameter(H.UNPACK_IMAGE_HEIGHT),Qi=Z.getParameter(H.UNPACK_SKIP_PIXELS),hn=Z.getParameter(H.UNPACK_SKIP_ROWS),Ya=Z.getParameter(H.UNPACK_SKIP_IMAGES);Z.pixelStorei(H.UNPACK_ROW_LENGTH,Rt.width),Z.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Rt.height),Z.pixelStorei(H.UNPACK_SKIP_PIXELS,He),Z.pixelStorei(H.UNPACK_SKIP_ROWS,qe),Z.pixelStorei(H.UNPACK_SKIP_IMAGES,lt);let Pi=b.isDataArrayTexture||b.isData3DTexture,ji=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){let mt=ge.get(b),tn=ge.get(z),Fn=ge.get(mt.__renderTarget),Ct=ge.get(tn.__renderTarget);Z.bindFramebuffer(H.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Yt=0;Yt<Pe;Yt++)Pi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ge.get(b).__webglTexture,ne,lt+Yt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ge.get(z).__webglTexture,we,Ot+Yt)),H.blitFramebuffer(He,qe,He+Fe,qe+Te,ke,it,ke+Fe,it+Te,H.DEPTH_BUFFER_BIT,H.NEAREST);Z.bindFramebuffer(H.READ_FRAMEBUFFER,null),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ne!==0||b.isRenderTargetTexture||ge.has(b)){let mt=ge.get(b),tn=ge.get(z);Z.bindFramebuffer(H.READ_FRAMEBUFFER,F),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,Q);for(let Fn=0;Fn<Pe;Fn++)Pi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,mt.__webglTexture,ne,lt+Fn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,mt.__webglTexture,ne),ji?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tn.__webglTexture,we,Ot+Fn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,tn.__webglTexture,we),ne!==0?H.blitFramebuffer(He,qe,He+Fe,qe+Te,ke,it,ke+Fe,it+Te,H.COLOR_BUFFER_BIT,H.NEAREST):ji?H.copyTexSubImage3D(Oe,we,ke,it,Ot+Fn,He,qe,Fe,Te):H.copyTexSubImage2D(Oe,we,ke,it,He,qe,Fe,Te);Z.bindFramebuffer(H.READ_FRAMEBUFFER,null),Z.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ji?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(Oe,we,ke,it,Ot,Fe,Te,Pe,Et,un,Rt.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(Oe,we,ke,it,Ot,Rt.width,Rt.height,Pe,Et,Rt.data):H.texSubImage3D(Oe,we,ke,it,Ot,Fe,Te,Pe,Et,un,Rt):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,we,ke,it,Fe,Te,Et,un,Rt.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,we,ke,it,Rt.width,Rt.height,Et,Rt.data):H.texSubImage2D(H.TEXTURE_2D,we,ke,it,Fe,Te,Et,un,Rt);Z.pixelStorei(H.UNPACK_ROW_LENGTH,gn),Z.pixelStorei(H.UNPACK_IMAGE_HEIGHT,yt),Z.pixelStorei(H.UNPACK_SKIP_PIXELS,Qi),Z.pixelStorei(H.UNPACK_SKIP_ROWS,hn),Z.pixelStorei(H.UNPACK_SKIP_IMAGES,Ya),we===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&H.generateMipmap(Oe),Z.unbindTexture()},this.initRenderTarget=function(b){ge.get(b).__webglFramebuffer===void 0&&te.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?te.setTextureCube(b,0):b.isData3DTexture?te.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?te.setTexture2DArray(b,0):te.setTexture2D(b,0),Z.unbindTexture()},this.resetState=function(){K=0,J=0,de=null,Z.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var In=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iy=new Vi(-1,1,1,-1,0,1),ih=class extends Nt{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}},sy=new ih,$i=class{constructor(e){this._mesh=new Qe(sy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ql=class extends In{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ai.clone(e.uniforms),this.material=new zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $i(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var La=class extends In{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},jl=class extends In{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ec=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ne);this._width=n.width,this._height=n.height,t=new kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ql(mr),this.copyPass.material.blending=wi,this.timer=new da}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}La!==void 0&&(a instanceof La?n=!0:a instanceof jl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var tc=class extends In{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ze}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var gp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var gr=class i extends In{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new kt(r,a,{type:Jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new kt(r,a,{type:Jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new kt(r,a,{type:Jt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=gp;this.highPassUniforms=Ai.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ai.clone(mr.uniforms),this.blendMaterial=new zt({uniforms:this.copyUniforms,vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,premultipliedAlpha:!0,blending:Wn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new an,this._fsQuad=new $i(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ne(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new zt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};gr.BlurDirectionX=new Ne(1,0);gr.BlurDirectionY=new Ne(0,1);var Da={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var nc=class extends In{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ai.clone(Da.uniforms),this.material=new rr({name:Da.name,uniforms:this.uniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader}),this._fsQuad=new $i(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ps?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===va?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_a&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ic=class extends as{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Sn;e.deleteAttribute("uv");let t=new ri({side:on}),n=new ri,s=new Gi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ls(e,n,6),o=new Gt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Qe(e,_r(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qe(e,_r(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Qe(e,_r(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new Qe(e,_r(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new Qe(e,_r(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new Qe(e,_r(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _r(i){return new aa({color:0,emissive:16777215,emissiveIntensity:i})}function xp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Nt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=_p(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][h]);let m=_p(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function _p(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?Mn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new pn(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<t;m++){let y=u.getComponent(h,m);o.setComponent(h+d,m,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var ry=new Float64Array(1),uw=new Int32Array(ry.buffer);var ac={};bm(ac,{beam:()=>ph,checker:()=>sh,dirt:()=>uh,doorSign:()=>_h,glow:()=>Na,lensIcon:()=>mh,metalFloor:()=>rh,nameTag:()=>gh,page:()=>rc,painting:()=>dh,panels:()=>lh,planks:()=>sc,plaster:()=>oh,rockWall:()=>ch,rug:()=>hh,shade:()=>wn,terminal:()=>fh,texture:()=>Wt,wallpaper:()=>ah});var Vt=i=>`#${i.toString(16).padStart(6,"0")}`;function wn(i,e){let t=new ze(i),n={};return t.getHSL(n,nn),t.setHSL(n.h,n.s,Math.max(0,Math.min(1,n.l*e)),nn),t.getHex(nn)}function cn(i,e,t,n="tex"){let s=document.createElement("canvas");return s.width=i,s.height=e,t(s.getContext("2d"),i,e,Ts(n)),s}function ui(i,e,t,n){let s=i.getImageData(0,0,e,t);for(let r=0;r<s.data.length;r+=4){let a=(Math.random()-.5)*n;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}i.putImageData(s,0,0)}function Wt(i,e=1,t=1,n=!0){let s=new Qr(i);return s.wrapS=s.wrapT=qs,s.repeat.set(e,t),s.anisotropy=8,n&&(s.colorSpace=nn),s}function sc(i){return cn(512,512,(e,t,n,s)=>{for(let a=0;a<8;a++){let o=a*n/8,l=s.int(t);for(let[c,u]of[[0,l],[l,t]]){e.fillStyle=Vt(wn(i,.78+s.next()*.42)),e.fillRect(c,o,u-c,n/8),e.save(),e.beginPath(),e.rect(c,o,u-c,n/8),e.clip(),e.strokeStyle=Vt(wn(i,.6)),e.globalAlpha=.28;for(let d=0;d<7;d++){let h=o+s.next()*(n/8);e.beginPath(),e.moveTo(c,h),e.bezierCurveTo(c+(u-c)*.3,h+s.int(9)-4,c+(u-c)*.7,h+s.int(9)-4,u,h),e.stroke()}e.restore(),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(u-1.5,o,2,n/8)}e.fillStyle="rgba(0,0,0,.6)",e.fillRect(0,o,t,2)}ui(e,t,n,14)},"planks")}function sh(i,e){return cn(512,512,(t,n,s,r)=>{for(let a=0;a<4;a++)for(let o=0;o<4;o++){t.fillStyle=Vt(wn((a+o)%2?i:e,.92+r.next()*.16)),t.fillRect(a*128,o*128,128,128),t.strokeStyle="rgba(255,255,255,.05)";for(let l=0;l<3;l++)t.beginPath(),t.moveTo(a*128+r.int(128),o*128),t.bezierCurveTo(a*128+r.int(128),o*128+40,a*128+r.int(128),o*128+80,a*128+r.int(128),o*128+128),t.stroke();t.strokeStyle="rgba(0,0,0,.5)",t.strokeRect(a*128,o*128,128,128)}ui(t,n,s,8)},"checker")}function rh(i){return cn(512,512,(e,t,n)=>{e.fillStyle=Vt(i),e.fillRect(0,0,t,n),e.fillStyle=Vt(wn(i,1.35));for(let s=0;s<n;s+=32)for(let r=0;r<t;r+=32)e.save(),e.translate(r+16,s+16),e.rotate((r+s)/32%2?.78:-.78),e.fillRect(-9,-2,18,4),e.restore();e.strokeStyle="rgba(0,0,0,.75)",e.lineWidth=6,e.strokeRect(0,0,t,n),ui(e,t,n,12)})}function ah(i,e){return cn(256,256,(t,n,s)=>{t.fillStyle=Vt(i),t.fillRect(0,0,n,s),t.fillStyle=Vt(e),t.globalAlpha=.5;let r=(a,o)=>{for(let l=0;l<6;l++)t.save(),t.translate(a,o),t.rotate(l*Math.PI/3),t.beginPath(),t.ellipse(0,-24,7,20,0,0,7),t.fill(),t.restore();for(let l of[-1,1])t.beginPath(),t.moveTo(a,o+34),t.quadraticCurveTo(a+l*40,o+44,a+l*30,o+8),t.quadraticCurveTo(a+l*26,o+34,a,o+34),t.fill()};r(64,60),r(192,188),t.globalAlpha=1,ui(t,n,s,8)})}function oh(i){return cn(512,512,(e,t,n,s)=>{e.fillStyle=Vt(i),e.fillRect(0,0,t,n);for(let r=0;r<26;r++){let a=e.createRadialGradient(0,0,0,0,0,90);a.addColorStop(0,s.next()>.5?"rgba(0,0,0,.10)":"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(s.int(t),s.int(n)),e.fillStyle=a,e.fillRect(-90,-90,180,180),e.restore()}ui(e,t,n,18)},"plaster")}function lh(i){return cn(512,512,(e,t,n,s)=>{e.fillStyle=Vt(i),e.fillRect(0,0,t,n);let r=[[0,0,256,320],[256,0,256,190],[256,190,256,130],[0,320,170,192],[170,320,342,192]];for(let[a,o,l,c]of r){e.fillStyle=Vt(wn(i,.86+s.next()*.28)),e.fillRect(a+4,o+4,l-8,c-8),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(a+4,o+4,l-8,3),e.fillStyle="rgba(0,0,0,.45)",e.fillRect(a+4,o+c-7,l-8,3);for(let[u,d]of[[16,16],[l-16,16],[16,c-16],[l-16,c-16]])e.beginPath(),e.arc(a+u,o+d,4,0,7),e.fillStyle="rgba(0,0,0,.5)",e.fill()}e.fillStyle="rgba(0,0,0,.35)";for(let a=0;a<7;a++)e.fillRect(290,215+a*12,190,5);ui(e,t,n,8)},"panels")}function ch(i,e){return cn(512,512,(t,n,s,r)=>{let o=n/7,l=Array.from({length:49},()=>[(r.next()-.5)*o*.72,(r.next()-.5)*o*.72,r.next()]),c=(f,m)=>l[(m+7)%7*7+(f+7)%7],u=(f,m)=>[f*o+c(f,m)[0],m*o+c(f,m)[1]],d=Array.from({length:7},()=>.86+r.next()*.3),h=f=>{let[m,y,g]=f.map(([R,E])=>[...u(R,E),c(R,E)[2]]),p=(y[2]-m[2])*.5+(g[2]-m[2])*.6,M=(f[0][1]%7+7)%7;t.fillStyle=Vt(wn(i,d[M]*(1+p*.42))),t.strokeStyle=t.fillStyle,t.beginPath(),t.moveTo(m[0],m[1]),t.lineTo(y[0],y[1]),t.lineTo(g[0],g[1]),t.closePath(),t.fill(),t.stroke()};for(let f=-1;f<=7;f++)for(let m=-1;m<=7;m++)h([[m,f],[m+1,f],[m,f+1]]),h([[m+1,f+1],[m+1,f],[m,f+1]]);t.strokeStyle="rgba(0,0,0,.38)",t.lineWidth=1.4;for(let f=0;f<6;f++){let m=r.int(n),y=r.int(s);t.beginPath(),t.moveTo(m,y);for(let g=0;g<5;g++)m+=r.int(60)-30,y+=14+r.int(26),t.lineTo(m,y);t.stroke()}t.fillStyle=Vt(e);for(let f=0;f<22;f++)t.globalAlpha=.4+r.next()*.6,t.fillRect(r.int(n),r.int(s),2+r.int(4),2+r.int(3));t.globalAlpha=1,ui(t,n,s,22)},"rock")}function uh(i){return cn(512,512,(e,t,n,s)=>{e.fillStyle=Vt(i),e.fillRect(0,0,t,n);for(let r=0;r<420;r++){let a=2+s.next()**3*15,o=s.int(t),l=s.int(n);e.fillStyle="rgba(0,0,0,.35)",e.beginPath(),e.ellipse(o+2,l+2,a,a*.75,s.next()*3,0,7),e.fill(),e.fillStyle=Vt(wn(i,.8+s.next()*.75)),e.beginPath(),e.ellipse(o,l,a,a*.72,s.next()*3,0,7),e.fill()}ui(e,t,n,34)},"dirt")}function hh(i,e,t){return cn(512,512,(n,s,r)=>{n.fillStyle=Vt(i),n.fillRect(0,0,s,r),[[14,e,10],[40,t,4],[58,e,3]].forEach(([a,o,l])=>{n.strokeStyle=Vt(o),n.lineWidth=l,n.strokeRect(a,a,s-a*2,r-a*2)}),n.translate(s/2,r/2);for(let a=160;a>0;a-=26)n.beginPath(),n.arc(0,0,a,0,7),n.fillStyle=Vt(a/26%2<1?e:wn(i,.8)),n.globalAlpha=.75,n.fill();n.globalAlpha=1,n.setTransform(1,0,0,1,0,0),ui(n,s,r,26)})}function dh(i,e){return cn(256,192,(t,n,s,r)=>{let a=t.createLinearGradient(0,0,0,s);a.addColorStop(0,Vt(wn(e,.35))),a.addColorStop(1,Vt(wn(e,1.15))),t.fillStyle=a,t.fillRect(0,0,n,s),t.beginPath(),t.arc(60+r.int(130),40+r.int(40),16+r.int(16),0,7),t.fillStyle="rgba(255,240,210,.85)",t.fill();for(let o=0;o<4;o++){t.fillStyle=Vt(wn(e,.5-o*.1)),t.beginPath(),t.moveTo(0,s);let l=90+o*22;for(let c=0;c<=n;c+=16)l+=r.int(17)-8,t.lineTo(c,l);t.lineTo(n,s),t.fill()}ui(t,n,s,22)},i)}function fh(i){return cn(256,192,(e,t,n,s)=>{e.fillStyle="#0a0d0c",e.fillRect(0,0,t,n),e.fillStyle="#ffffff";for(let r=18;r<n-14;r+=15){let a=14;for(;a<t-40;){let o=8+s.int(40);s.next()>.3&&e.fillRect(a,r,o,6),a+=o+8}}e.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<n;r+=4)e.fillRect(0,r,t,2)},i)}function rc(i){return cn(180,240,(e,t,n,s)=>{e.fillStyle="#d9e4d3",e.fillRect(0,0,t,n),e.fillStyle="#2a2e5c",e.fillRect(16,18,90,11),e.globalAlpha=.65;for(let r=48;r<n-20;r+=14)e.fillRect(16,r,80+s.int(66),5);e.globalAlpha=1,e.strokeStyle="#ff5a4a",e.lineWidth=4,e.beginPath(),e.arc(136,200,20,0,7),e.stroke()},i)}function ph(){return cn(4,128,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function Na(){return cn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)})}function mh(i){return cn(192,192,e=>{e.translate(96,96),e.beginPath(),e.arc(0,0,66,0,7),e.fillStyle="rgba(255,255,255,.26)",e.fill(),e.lineWidth=12,e.strokeStyle="#fff",e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(0,0,84,0,7),e.stroke(),e.fillStyle="#fff",i==="lock"?(e.fillRect(-26,-6,52,40),e.lineWidth=11,e.beginPath(),e.arc(0,-8,18,Math.PI,0),e.stroke()):(e.font="700 78px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,0,6))})}function gh(i){let e=document.createElement("canvas").getContext("2d"),t='600 44px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';e.font=t;let n=Math.ceil(e.measureText(i).width)+48;return cn(n,72,s=>{s.font=t,s.fillStyle="rgba(23,25,54,.85)",s.beginPath(),s.roundRect(0,0,n,72,10),s.fill(),s.fillStyle="#fff",s.textBaseline="middle",s.fillText(i,24,39)})}function _h(i){return cn(256,96,(e,t,n)=>{e.fillStyle="#10122a",e.fillRect(0,0,t,n),e.fillStyle="#fff",e.font='56px "Bureau", system-ui, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+3)})}var Ut=10,rt=5,vt=3.6,hi=i=>-i*Ut,{shade:Ri}=ac;function Ua(i,e=new Set){let t=new Map;i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert();(function s(r){if(!e.has(r)){if(r.isMesh&&!r.isInstancedMesh&&!r.userData.beam&&r.material.visible&&!r.material.transparent){let a=`${r.material.uuid}${r.castShadow}${r.receiveShadow}`;t.has(a)||t.set(a,[]),t.get(a).push(r)}r.children.forEach(s)}})(i);for(let s of t.values()){if(s.length<2)continue;let r=s.map(o=>{let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let c of Object.keys(l.attributes))["position","normal","uv"].includes(c)||l.deleteAttribute(c);return l.applyMatrix4(new xt().multiplyMatrices(n,o.matrixWorld))}),a=new Qe(xp(r),s[0].material);a.castShadow=s[0].castShadow,a.receiveShadow=s[0].receiveShadow,r.forEach(o=>o.dispose());for(let o of s){if(!o.children.length){o.removeFromParent();continue}o.geometry=new Nt}i.add(a)}}var ay="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",oy=`
uniform float uTime; uniform int uKind; uniform vec3 uSky; varying vec2 vUv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
void main(){
  vec2 p = vUv; vec3 c = uSky * (0.35 + 0.65 * p.y);
  if (uKind == 0) { // stars and a planet
    c = uSky * 0.10;
    vec2 g = floor(p * 46.0); float s = hash(g);
    if (s > 0.955) c += vec3(0.9) * smoothstep(0.45, 0.0, length(fract(p * 46.0) - 0.5)) * (0.55 + 0.45 * sin(uTime * 2.0 + s * 90.0));
    vec2 q = p - vec2(0.72, 0.18); float d = length(q * vec2(1.25, 1.0));
    float lit = clamp(dot(normalize(vec3(q, 0.35)), normalize(vec3(-0.6, 0.7, 0.4))), 0.0, 1.0);
    c = mix(c, uSky * (0.15 + 1.5 * lit), smoothstep(0.405, 0.395, d));
    c += uSky * 0.7 * smoothstep(0.52, 0.40, d) * step(0.4, d) * lit;
  } else if (uKind == 1) { // rain
    c += vec3(0.55, 0.6, 0.75) * smoothstep(0.17, 0.15, length(p - vec2(0.7, 0.74)));
    for (int i = 0; i < 3; i++) {
      float f = float(i); vec2 q = vec2(p.x * (26.0 + f * 17.0) + p.y * 2.0, p.y * (2.0 + f) + uTime * (2.2 + f));
      c += vec3(0.32, 0.37, 0.5) * step(0.90, hash(floor(q))) * smoothstep(0.5, 0.0, abs(fract(q.x) - 0.5)) * 0.65;
    }
    float flash = step(0.994, hash(vec2(floor(uTime * 5.0), 3.0))); c += flash * vec3(0.7, 0.75, 1.0);
  } else if (uKind == 2) { // deep water
    float a = sin(p.x * 13.0 + uTime * 0.8 + sin(p.y * 9.0 + uTime)) * sin(p.y * 11.0 - uTime * 0.6);
    c += uSky * 0.55 * pow(max(a, 0.0), 3.0) * p.y;
    for (int i = 0; i < 4; i++) {
      float f = float(i); vec2 q = p - vec2(fract(uTime * (0.03 + 0.012 * f) + f * 0.31) * 1.3 - 0.15, 0.25 + 0.17 * f + 0.03 * sin(uTime + f));
      float body = length(q * vec2(9.0, 24.0)); float tail = length((q + vec2(0.105, 0.0)) * vec2(24.0, 20.0 + 100.0 * abs(q.y)));
      c = mix(c, uSky * 0.05, max(smoothstep(1.0, 0.85, body), smoothstep(1.0, 0.8, tail)));
    }
  } else { // snow
    for (int i = 0; i < 4; i++) {
      float f = float(i); vec2 q = p * (9.0 + f * 5.0) + vec2(sin(uTime * 0.5 + f) * 0.6, uTime * (1.1 + 0.3 * f));
      vec2 id = floor(q); vec2 o = vec2(hash(id), hash(id + 7.0)) * 0.6 + 0.2;
      c += vec3(0.8) * smoothstep(0.16, 0.04, length(fract(q) - o)) * step(0.45, hash(id + 3.0));
    }
    c += vec3(0.35, 0.4, 0.5) * smoothstep(0.32, 0.0, p.y + 0.05 * sin(p.x * 7.0));
  }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ly={stars:0,rain:1,sea:2,snow:3};function vp(i,e,t){let n=Ts(`dress:${e.kit}:${e.accent}`),s=(Z,ie)=>new ri({color:Z,roughness:.8,metalness:0,...ie}),r=16777215,a=e.kit==="station",o=e.kit==="mine",l=a?rh(e.floor):e.kit==="noir"?sh(e.floor,Ri(e.floor,.4)):o?uh(e.floor):sc(e.floor),c=a?lh(e.wall):e.kit==="noir"?ah(e.wall,e.motif):o?ch(e.wall,e.accent):oh(e.wall),u=sc(e.trim),d=s(r,{map:Wt(l,3,3),bumpMap:Wt(l,3,3,!1),bumpScale:o?2.2:.6,roughness:a?.5:e.kit==="noir"?.28:o?.95:.55,metalness:a?.55:0}),h=e.kit==="noir"?[7,2.6]:a?[4,1.45]:[3,1.1],f=s(r,{map:Wt(c,...h),bumpMap:Wt(c,...h,!1),bumpScale:a?1.4:o?4:.5,metalness:a?.45:0,roughness:a?.55:.9}),m=s(r,{map:Wt(c,h[0]*.38,h[1]),metalness:a?.45:0,roughness:a?.55:.9}),y=s(Ri(e.wall,.45),{roughness:.95}),g=s(r,{map:Wt(u),roughness:.5}),p=s(e.trim,{roughness:a?.35:.45,metalness:a?.8:.05}),M=s(Ri(e.trim,.45),{roughness:.45,metalness:a?.7:.15}),R=s(a?10465469:12159557,{roughness:.28,metalness:1}),E=s(14870228,{roughness:.95}),C=new an({color:new ze(e.lamp).multiplyScalar(2.2),toneMapped:!1}),A=Wt(ph()),x=(Z,ie)=>new an({color:Z,map:A,transparent:!0,opacity:ie,blending:Wn,depthWrite:!1,side:ln,fog:!1}),T=new zt({transparent:!0,depthWrite:!1,side:ln,blending:Wn,uniforms:{uColor:{value:new ze(e.lamp)}},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.4); gl_FragColor = vec4(uColor * edge * vUv.y * vUv.y * 0.11, 1.0); }"}),D=x(e.sky,.1),I=new zt({vertexShader:ay,fragmentShader:oy,uniforms:{uTime:{value:0},uKind:{value:ly[e.window]},uSky:{value:new ze(e.sky)}}}),G=new an({color:16742954,toneMapped:!1}),V=new Sn(1,1,1),k=new sn(1,1,1,20);function F(Z,ie,ge,te,w,v,N,Y,B=!0){let q=new Qe(V,w);return q.scale.set(ie,ge,te),q.position.set(v,N,Y),q.castShadow=B,q.receiveShadow=!0,Z.add(q),q}function Q(Z,ie,ge,te,w,v,N,Y=!0){let B=new Qe(k,te);return B.scale.set(ie,ge,ie),B.position.set(w,v,N),B.castShadow=Y,B.receiveShadow=!0,Z.add(B),B}function K(Z,ie,ge,te,w,v,N,Y=0,B=0){let q=new Qe(new Bi(ie,ge),te);return q.position.set(w,v,N),q.rotation.set(Y,B,0,"YXZ"),q.receiveShadow=!0,Z.add(q),q}let J=(Z,ie,ge)=>{let te=new Zt;return te.position.set(ie*rt,0,ge),te.rotation.y=ie<0?0:Math.PI,Z.add(te),te},de=new Sn(1,1,1),le=s(r,{roughness:.75}),ue=[8207156,3757419,5136710,9071162,5981800,12036490,3093840].map(Z=>new ze(Z));function Me(Z,ie,ge,te=2.1){let w=J(Z,ie,ge);F(w,.46,2.6,.06,p,.23,1.3,-te/2),F(w,.46,2.6,.06,p,.23,1.3,te/2),F(w,.04,2.6,te,M,.02,1.3,0);let v=[];for(let B=0;B<6;B++){let q=.08+B*.49;if(F(w,.46,.05,te,p,.23,q,0),B===5)break;let he=-te/2+.09;for(;he<te/2-.12;){if(n.next()<.1){he+=.16;continue}let se=.035+n.next()*.055,re=.24+n.next()*.15;v.push([.24,q+.025+re/2,he+se/2,.28,re,se,n.next()<.08?.16:0,n.pick(ue)]),he+=se+.004}}let N=new ls(de,le,v.length),Y=new Gt;v.forEach(([B,q,he,se,re,ye,De,U],oe)=>{Y.position.set(B,q,he),Y.rotation.x=De,Y.scale.set(se,re,ye),Y.updateMatrix(),N.setMatrixAt(oe,Y.matrix),N.setColorAt(oe,U)}),N.receiveShadow=!0,w.add(N)}function Ee(Z,ie,ge){let te=J(Z,ie,ge),w=s(5597535,{roughness:.45,metalness:.5});for(let v of[-.31,.31]){F(te,.6,1.5,.58,w,.32,.75,v);for(let N=0;N<4;N++)F(te,.02,.32,.5,M,.63,.21+N*.36,v,!1),F(te,.02,.29,.47,w,.64,.21+N*.36,v,!1),F(te,.03,.03,.14,R,.665,.25+N*.36,v,!1)}F(te,.4,.26,.5,s(11045983),.32,1.63,-.28),F(te,.36,.18,.36,s(9073488),.32,1.59,.32)}function Ye(Z,ie,ge){let te=J(Z,ie,ge),w=s(Ri(e.wall,.8),{metalness:.4,roughness:.5}),v=[[.45,.4,0,.8,.8,.9],[.42,1.08,.08,.6,.55,.66]];for(let[N,Y,B,q,he,se]of v)F(te,q,he,se,w,N,Y,B),F(te,q+.03,.06,se+.03,p,N,Y+he*.28,B,!1),F(te,q+.03,.06,se+.03,p,N,Y-he*.28,B,!1);F(te,.02,.1,.22,C,.86,.42,.2,!1)}function ce(Z,ie,ge){let te=J(Z,ie,ge);Q(te,.2,.42,R,.45,.21,0);let w=s(3232831,{side:ln,roughness:.6}),v=new cs(.1,1.1,4,4);for(let N=0;N<13;N++){let Y=new Qe(v,w),B=N*2.4,q=.25+N%4*.17;Y.scale.z=.18,Y.position.set(.45+Math.cos(B)*q*.55,.85+N%3*.1,Math.sin(B)*q*.55),Y.rotation.set(Math.sin(B)*q,-B,-Math.cos(B)*q),Y.castShadow=!0,te.add(Y)}}function ve(Z,ie,ge){let te=J(Z,ie,ge),w=s(Ri(e.wall,.85),{roughness:.75});F(te,.5,1.25,.32,w,.25,.62,-.86),F(te,.5,1.25,.32,w,.25,.62,.86),F(te,.5,.36,2.04,w,.25,1.24,0),F(te,.62,.09,2.3,p,.31,1.46,0),F(te,.05,1.1,1.4,s(789004),.05,.55,0,!1),F(te,.36,2,1.5,f,.18,2.6,0);let v=[],N=new cs(.12,.5,7);for(let Y=0;Y<5;Y++){let B=new Qe(N,G);B.position.set(.24,.3,-.4+Y*.2),te.add(B),v.push(B)}for(let Y=0;Y<3;Y++){let B=Q(te,.07,1,M,.24+Y%2*.1,.08+(Y===2?.12:0),0);B.rotation.x=Math.PI/2}return Le(Z,ie,ge,1,.37,2.35),v}let Ie=0;function Le(Z,ie,ge,te=1.1,w=.02,v=2.15){let N=J(Z,ie,ge),Y=te*.75;F(N,.05,Y+.14,te+.14,R,w+.02,v,0);let B=s(r,{map:Wt(dh(`art-${e.accent}-${Ie++}`,e.accent)),roughness:.6});K(N,te,Y,B,w+.05,v,0,0,Math.PI/2)}function Se(Z,ie,ge){let te=J(Z,ie,ge);if(a){let v=new Qe(new na(.72,36),I);v.position.set(.04,2.2,0),v.rotation.y=Math.PI/2;let N=new Qe(new hs(.76,.09,12,36),R);N.position.copy(v.position),N.rotation.y=Math.PI/2,te.add(v,N);for(let Y=0;Y<8;Y++){let B=Y*Math.PI/4;F(te,.06,.07,.07,M,.12,2.2+Math.sin(B)*.76,Math.cos(B)*.76,!1)}}else{K(te,1.3,1.9,I,.03,2.2,0,0,Math.PI/2);for(let Y of[-.68,0,.68])F(te,.08,2,Y?.1:.05,p,.05,2.2,Y);for(let Y of[1.22,2,2.6,3.18])F(te,.08,Y===1.22||Y===3.18?.1:.05,1.46,p,.05,Y,0);F(te,.2,.05,1.6,p,.1,1.17,0);let v=s(e.curtain??Ri(e.accent,.5),{roughness:.95});for(let Y of[-1,1])for(let B=0;B<4;B++)Q(te,.055,2.5,v,.13,2.05,Y*(.72+B*.085));let N=Q(te,.025,2.4,R,.14,3.32,0,!1);N.rotation.x=Math.PI/2}let w=new Qe(new Bi(1.25,3.6),D);w.position.set(1.15,1.25,0),w.rotation.set(0,Math.PI/2,0),w.rotateX(-.72),w.userData.beam=!0,te.add(w)}function Ge(Z){for(let[ie,ge,te,w]of[[-4.6,3.3,.11,R],[-4.3,3.42,.07,p],[4.62,3.28,.09,p]]){let v=Q(Z,te,Ut,w,ie,ge,0,!1);v.rotation.x=Math.PI/2;for(let N=-4;N<=4;N+=2){let Y=Q(Z,te*1.35,.14,M,ie,ge,N,!1);Y.rotation.x=Math.PI/2}}}let ft=[3432900,15777070,13202494,9410726].map(Z=>s(Z,{roughness:.35,metalness:.45})),Be=new sa(1,0);function tt(Z,ie,ge,te,w,v){let N=new Qe(Be,ge);N.scale.set(ie,ie*(.75+n.next()*.3),ie*(.8+n.next()*.3)),N.rotation.set(n.next()*3,n.next()*3,0),N.position.set(te,w,v),N.castShadow=!0,N.receiveShadow=!0,Z.add(N)}function Ue(Z){for(let ie=-9;ie<=9;ie++)F(Z,1.3,.05,.2,g,0,.02,ie*.52,!1);for(let ie of[-.42,.42])F(Z,.07,.09,Ut,R,ie,.09,0,!1)}function We(Z,ie,ge,te){let w=J(Z,ie,ge),v=s(4869980,{roughness:.5,metalness:.7});F(w,.9,.12,1.2,M,.62,.32,0);for(let[N,Y,B,q,he,se]of[[.06,.62,1.4,.16,.7,0],[.06,.62,1.4,1.08,.7,0],[.92,.62,.06,.62,.7,-.68],[.92,.62,.06,.62,.7,.68]])F(w,N,Y,B,v,q,he,se);for(let N of[.16,1.08])F(w,.1,.06,1.5,p,N,1.02,0);for(let N of[-.42,.42])for(let Y of[.2,1.04]){let B=Q(w,.2,.08,M,Y,.2,N);B.rotation.z=Math.PI/2}for(let N=0;N<15;N++)tt(w,.15+n.next()*.1,N%3?te:M,.3+n.next()*.62,.92+n.next()*.22,(n.next()-.5)*1.1)}function pt(Z,ie,ge,te,w=1){let v=J(Z,ie,ge),N=s(te,{roughness:.12,metalness:.1,emissive:te,emissiveIntensity:.75}),Y=new sn(.02,.13,1,6);for(let B=0;B<9;B++){let q=new Qe(Y,N),he=(.35+n.next()*.75)*w,se=B/9*Math.PI-Math.PI/2,re=.2+n.next()*.5;q.scale.set(w,he,w),q.position.set(.25+Math.cos(se)*.24*w,he/2-.05,Math.sin(se)*.45*w),q.rotation.set(Math.sin(se)*re,0,-Math.cos(se)*re),q.castShadow=!0,v.add(q)}for(let B=0;B<5;B++)tt(v,.12+n.next()*.16,f,.2+n.next()*.4,.08,(n.next()-.5)*1.5*w)}function gt(Z,ie){for(let ge of[-1,1]){F(Z,.3,vt,.32,g,ge*(rt-.17),vt/2,ie);let te=F(Z,.2,1.3,.22,g,ge*(rt-.66),vt-.6,ie,!1);te.rotation.z=ge*-.85,F(Z,.3,.03,.03,M,ge*(rt-.44),2.42,ie,!1),Q(Z,.1,.05,M,ge*(rt-.56),2.32,ie,!1),Q(Z,.07,.2,C,ge*(rt-.56),2.2,ie,!1),Q(Z,.1,.04,M,ge*(rt-.56),2.09,ie,!1)}}function Xt(Z,ie,ge){let te=J(Z,ie,ge);for(let[N,Y,B]of[[.42,-.3,.9],[.46,.38,.9],[.95,.05,.7]]){Q(te,.3,B,g,N,B/2,Y);for(let q of[.2,B-.16])Q(te,.315,.06,M,N,q,Y,!1)}F(te,.05,1.25,.05,g,1.2,.6,-.42).rotation.set(.3,0,.25),F(te,.05,.07,.72,R,1.05,1.16,-.22).rotation.set(.3,0,.25)}let ot=[],qt=[],Mt=[],wt=[],Ft=[];for(let Z=0;Z<t;Z++){let ie=new Zt;ie.position.z=hi(Z),i.add(ie),qt.push(ie),K(ie,Ut,Ut,d,0,0,0,-Math.PI/2);let ge=K(ie,Ut,Ut,y,0,vt,0,Math.PI/2);Mt.push(ge),K(ie,Ut,vt,f,-rt,vt/2,0,0,Math.PI/2),K(ie,Ut,vt,f,rt,vt/2,0,0,-Math.PI/2);for(let q of[-1,1])F(ie,.3,vt,Ut,M,q*(rt+.16),vt/2,0,!1);Z===0&&(K(ie,Ut,vt,f,0,vt/2,rt,0,Math.PI),F(ie,Ut+.6,vt,.3,M,0,vt/2,rt+.16,!1),F(ie,2.4,2.9,.12,p,0,1.45,rt-.05),F(ie,1.1,2.7,.06,g,-.58,1.38,rt-.12),F(ie,1.1,2.7,.06,g,.58,1.38,rt-.12));for(let q of[-1,1])F(ie,3.8,vt,.3,m,q*3.1,vt/2,-rt);F(ie,2.4,vt-2.9,.3,m,0,(vt+2.9)/2,-rt);for(let q of[-1,1])F(ie,.16,3,.46,p,q*1.24,1.5,-rt);F(ie,2.64,.16,.46,p,0,2.98,-rt);let te=new an({color:16726574,toneMapped:!1});F(ie,2.1,.05,.5,te,0,2.88,-rt,!1);let w=[-1,1].map(q=>{let he=new Zt;return he.position.set(q*.58,0,-rt),F(he,1.16,2.86,.14,a?p:g,0,1.43,0),F(he,.86,.95,.18,M,0,2.05,0,!1),F(he,.86,1.05,.18,M,0,.78,0,!1),F(he,.72,.8,.2,a?p:g,0,2.05,0,!1),F(he,.72,.9,.2,a?p:g,0,.78,0,!1),Q(he,.035,.34,R,-q*.44,1.3,.16,!1),ie.add(he),{leaf:he,side:q}}),v=K(ie,.95,.36,new an({map:Wt(_h(Z===t-1?"EXIT":String(Z+2)))}),0,3.27,-rt+.16);Mt.push(v),ot.push({leaves:w,open:!1,amount:0,stripMat:te});for(let q of[-1,1]){if(a){F(ie,.05,.06,Ut,C,q*(rt-.03),1.02,0,!1);for(let he of[-4.75,.9,4.75])F(ie,.24,vt,.34,p,q*(rt-.1),vt/2,he)}else if(o)for(let he=0;he<14;he++)tt(ie,.08+n.next()*.2,f,q*(rt-.05-n.next()*.2),.05,(n.next()-.5)*9.4);else F(ie,.06,1,Ut,g,q*(rt-.03),.5,0,!1),F(ie,.12,.07,Ut,p,q*(rt-.05),1.03,0,!1),F(ie,.14,.14,Ut,p,q*(rt-.06),vt-.07,0,!1);o||F(ie,.1,.16,Ut,p,q*(rt-.05),.08,0,!1)}let N=new Zt;if(N.position.set(0,0,0),Q(N,.02,.5,M,0,vt-.25,0,!1),a)F(N,1.8,.08,.34,p,0,vt-.36,0,!1),F(N,1.6,.04,.22,C,0,vt-.42,0,!1);else{let q=new Qe(new cs(.46,.3,28,1,!0),s(Ri(e.accent,.55),{side:ln,metalness:.4,roughness:.4}));q.position.y=vt-.58;let he=new Qe(new us(.12,16,12),C);he.position.y=vt-.68,N.add(q,he)}let Y=new Qe(new sn(.4,2.7,2.7,32,1,!0),T);if(Y.position.y=vt-2.02,N.add(Y),ie.add(N),Mt.push(N),e.kit!=="noir")for(let q of[-3.2,.9,4])Mt.push(F(ie,Ut,.22,.26,a?M:g,0,vt-.1,q,!1));if(a?(Ge(ie),Se(ie,-1,-2),Se(ie,1,2.6),Ye(ie,Z%2?1:-1,3.9),Ye(ie,Z%2?-1:1,-4.1)):e.kit==="noir"?(Se(ie,-1,-2),Se(ie,-1,1.7),Z%2===0?wt.push(...ve(ie,1,-.2)):Me(ie,1,-.2),Le(ie,1,2.2,.95),Le(ie,1,-2.7,.8),ce(ie,1,4.1),ce(ie,-1,-4.2)):o?(Ue(ie),gt(ie,-3.2),gt(ie,3.2),We(ie,Z%2?1:-1,-.2,ft[Z%4]),pt(ie,Z%2?-1:1,-.2,e.crystal,1.15),pt(ie,Z%2?1:-1,-4.2,e.accent,.8),Xt(ie,Z%2?-1:1,4.1)):(Me(ie,-1,-.2),Me(ie,1,-.2),Ee(ie,1,3.95),Ee(ie,-1,-4.1),Le(ie,-1,2.2,.9),Le(ie,1,-2.6,.9),e.window!=="none"&&Se(ie,-1,3.6)),!a&&!o){let q=s(r,{map:Wt(hh(e.rug??Ri(e.accent,.45),Ri(e.accent,.62),10259042)),roughness:1});K(ie,3.6,3.6,q,0,.012,.6,-Math.PI/2)}ie.traverse(q=>{q.userData.beam&&Ft.push(q)});let B=new Set([...Mt,...wt,...ot.flatMap(q=>q.leaves.map(he=>he.leaf))]);Mt.filter(q=>q.isGroup).forEach(q=>Ua(q)),ot.at(-1)?.leaves.forEach(q=>q.leaf.isGroup&&Ua(q.leaf)),Ua(ie,B)}let Lt=260,H=new Float32Array(Lt*3);for(let Z=0;Z<Lt;Z++)H[Z*3]=(Math.random()-.5)*9.4,H[Z*3+1]=Math.random()*3.3,H[Z*3+2]=(Math.random()-.5)*12;let Bt=new Nt;Bt.setAttribute("position",new pn(H,3));let ut=new Jr(Bt,new sr({color:e.lamp,size:.022,transparent:!0,opacity:.55,depthWrite:!1,blending:Wn,map:Wt(Na())}));ut.frustumCulled=!1,i.add(ut);let Ke=[0,1].map(Z=>{let ie=new ha(e.lamp,0,13,1.12,.65,1.5);ie.castShadow=!0,ie.shadow.mapSize.set(1024,1024),ie.shadow.bias=-6e-4,ie.shadow.normalBias=.03,ie.shadow.radius=5,ie.shadow.camera.near=.4,ie.shadow.camera.far=9;let ge=new Gi(e.accent,0,9,1.7),te=new Gi(e.sky,0,7,1.6);return i.add(ie,ie.target,ge,te),{key:ie,fill:ge,sky:te,room:Z<t?Z:-9,level:0}});return{groups:qt,doors:ot,overhead:Mt,beams:Ft,dust:ut,rigs:Ke,materials:{std:s,trimMat:p,darkMat:M,woodMat:g,brassMat:R,paperMat:E,lampMat:C},box:F,tube:Q,plane:K,animate(Z,ie,ge){I.uniforms.uTime.value=Z;let te=Math.max(0,Math.min(t-1,Math.round(-ge/Ut))),v=-ge/Ut-te>0?te+1:te-1;(v<0||v>=t)&&(v=te===0?1:te-1);let N=wt.length?.86+.14*Math.sin(Z*11)*Math.sin(Z*7.3):1;Ke.forEach((B,q)=>{let he=te%2===q?te:v,se=he>=0&&he<t;B.room!==he&&B.level<.02&&(B.room=he);let re=B.room===he&&se?1:0;B.level+=(re-B.level)*Math.min(1,ie*7);let ye=hi(B.room);B.key.position.set(0,vt-.5,ye),B.key.target.position.set(0,0,ye-.2),B.fill.position.set(3.6,1.3,ye-.2),B.sky.position.set(-3.5,2.1,ye-.4),B.key.intensity=44*B.level*(e.power??1),B.fill.intensity=9*B.level*N,B.sky.intensity=8*B.level}),wt.forEach((B,q)=>B.scale.set(1,.75+.45*Math.abs(Math.sin(Z*(5+q%5)+q*1.7)),1));let Y=Bt.attributes.position;for(let B=0;B<Lt;B++){let q=Y.array[B*3+1]-ie*.035;q<0&&(q=3.3),Y.array[B*3+1]=q,Y.array[B*3]+=Math.sin(Z*.4+B)*ie*.03}Y.needsUpdate=!0,ut.position.z=ge;for(let B of ot){let q=B.open?1:0;if(B.amount!==q){B.amount+=Math.sign(q-B.amount)*Math.min(Math.abs(q-B.amount),ie*.9);let he=B.amount*B.amount*(3-2*B.amount);for(let{leaf:se,side:re}of B.leaves)se.position.x=re*(.58+he*1.14)}}}}}var vh=[[-3.9,1.6],[3.9,1.6],[-3.9,-2],[3.9,-2],[-1.7,.4],[1.7,.4]],yp=2,cy=3.6,xh=["low","medium","high"];function oc(i,{theme:e,rooms:t,objects:n=[],onTap:s=()=>{},onStep:r=()=>{},quality:a="auto",touch:o=!1,attract:l=!1,sensitivity:c=1,calm:u=!1}){let d=new Zl({antialias:!0,powerPreference:"high-performance"});d.toneMapping=ps,d.toneMappingExposure=e.exposure??1,d.shadowMap.type=ds,d.shadowMap.autoUpdate=!1,i.append(d.domElement);let h=new as;h.background=new ze(e.fog);let f=new $r(e.fog,9,34),m=new dr(d);h.environment=m.fromScene(new ic,.04).texture,h.environmentIntensity=.16,m.dispose(),h.add(new la(e.sky,wn(e.floor,.8),e.ambient??.85));let y=new rn(70,1,.08,70);y.rotation.order="YXZ",h.add(y);let g=new Vi(-1,1,1,-1,.1,80);g.rotation.set(-Math.PI/2,0,0);let p=vp(h,e,t),{std:M,trimMat:R,darkMat:E,woodMat:C,brassMat:A,paperMat:x}=p.materials,T=M(12174004,{roughness:.9}),D=new an({visible:!1}),I=Wt(Na()),G=n.map(S=>{let L=new Zt,O=new an({color:16777215,toneMapped:!1}),j=S.kind==="lock"?"lock":S.label,W=1.72;if(S.kind==="lock"){L.position.set(2.35,0,hi(S.room)-rt+.19),p.box(L,.92,1.12,.12,E,0,1.42,0),p.box(L,.78,.98,.08,R,0,1.42,.05),p.box(L,.6,.3,.05,O,0,1.72,.09,!1);for(let me=0;me<4;me++)p.box(L,.09,.025,.02,E,-.195+me*.13,1.66,.12,!1);for(let me=0;me<9;me++)p.box(L,.13,.11,.06,T,-.19+me%3*.19,1.42-Math.floor(me/3)*.16,.1,!1);p.tube(L,.03,1.4,E,.3,2.6,0,!1),W=2.28}else if(S.kind==="echo"){let[me,fe]=S.at;L.position.set(me,0,hi(S.room)+fe);let be=new Qe(new ra(.11,1),O);be.position.y=1.15;let Xe=new os(new Fi({map:I,blending:Wn,depthWrite:!1,opacity:.5,transparent:!0}));Xe.position.y=1.15,Xe.scale.setScalar(.9),L.add(be,Xe),L.userData.spin=be,L.userData.halo=Xe}else{let[me,fe]=vh[S.spot];L.position.set(me,0,hi(S.room)+fe);let be=me<0?1:-1;if(S.look==="screen"){p.box(L,.86,.78,.72,E,0,.39,0),p.box(L,.94,.06,.8,R,0,.81,0);let Xe=new Zt;Xe.position.set(0,1.12,0),Xe.rotation.y=be*.6,p.box(Xe,.62,.5,.42,E,0,0,0);let ht=fh(S.id);O.map=Wt(ht),p.box(Xe,.52,.38,.02,O,0,.01,.215,!1),L.add(Xe),p.box(L,.46,.03,.18,R,be*.12,.855,.27)}else if(S.look==="crate"){p.box(L,.86,.74,.76,C,0,.39,0);for(let nt of[.1,.68])p.box(L,.9,.09,.8,E,0,nt,0,!1);for(let nt of[-.42,.42])p.box(L,.08,.74,.8,E,nt,.39,0,!1);let Xe=M(16777215,{map:Wt(rc(S.id)),roughness:.95}),ht=p.box(L,.32,.01,.42,Xe,be*.12,.775,.06,!1);ht.rotation.y=be*.4,p.tube(L,.1,.04,E,-be*.24,.79,-.14),p.tube(L,.072,.2,O,-be*.24,.91,-.14,!1),p.tube(L,.1,.04,E,-be*.24,1.03,-.14),p.tube(L,.012,.14,A,-be*.24,1.1,-.14,!1)}else if(S.look==="case"){p.box(L,.62,.86,.62,C,0,.43,0),p.box(L,.72,.05,.72,A,0,.88,0);let Xe=new Qe(new Sn(.58,.46,.58),new ri({color:13625066,transparent:!0,opacity:.16,roughness:.05,metalness:.1,depthWrite:!1}));Xe.position.y=1.13,L.add(Xe),p.box(L,.34,.02,.42,x,0,.98,0).rotation.set(.35,be*.5,0),p.box(L,.4,.012,.03,O,0,.915,.33,!1)}else{p.box(L,1.02,.06,.8,C,0,.79,0);for(let[nt,$t]of[[-.45,-.34],[.45,-.34],[-.45,.34],[.45,.34]])p.box(L,.07,.76,.07,R,nt,.38,$t);p.box(L,.94,.14,.7,R,0,.69,0,!1);let Xe=M(16777215,{map:Wt(rc(S.id)),roughness:.95});for(let nt=0;nt<3;nt++){let $t=p.box(L,.3,.008,.4,nt===2?Xe:x,-.05+nt*.05,.828+nt*.009,.06,!1);$t.rotation.y=be*(.5-nt*.24)}p.tube(L,.09,.03,A,-be*.34,.835,-.2),p.tube(L,.014,.36,A,-be*.34,1.02,-.2);let ht=new Qe(new sn(.07,.15,.13,18,1,!0),O);ht.position.set(-be*.34,1.22,-.2),O.side=ln,L.add(ht)}}let xe=null;S.kind!=="echo"&&(xe=new os(new Fi({map:Wt(mh(j)),transparent:!0,depthWrite:!1,toneMapped:!1})),xe.position.y=W,xe.position.z=S.kind==="lock"?.2:0,xe.scale.setScalar(.46),L.add(xe));let pe=new Qe(new Sn(1.1,2,S.kind==="lock"?.5:1),D);return pe.position.y=1.1,L.add(pe),L.userData.id=S.id,S.kind!=="echo"&&Ua(L),h.add(L),{...S,group:L,icon:xe,tint:O,baseY:W,shown:!0}}),V=new Map;function k(S,L){let O=new Zt,j=M(3817315,{roughness:.85}),W=M(1908800,{roughness:.7}),xe=M(14199176,{roughness:.8}),pe=new an({color:new ze(L).multiplyScalar(1.5),toneMapped:!1}),me=M(L,{roughness:.7}),fe=($t,en,$n,Pn,Ji,mi=O)=>{let Ki=new Qe($t,en);return Ki.position.set($n,Pn,Ji),Ki.castShadow=!0,mi.add(Ki),Ki},be=new Zt;O.add(be),fe(new sn(.17,.31,.86,14),j,0,.88,0,be),fe(new sn(.245,.255,.07,14),me,0,.92,0,be),fe(new sn(.13,.2,.14,12),j,0,1.33,0,be),fe(new us(.155,18,14),xe,0,1.5,0,be),fe(new sn(.29,.29,.025,24),W,0,1.585,0,be),fe(new sn(.15,.175,.17,20),W,0,1.68,0,be),fe(new sn(.178,.18,.045,20),me,0,1.615,0,be);for(let $t of[-1,1]){let en=fe(new sn(.052,.052,.04,16),pe,$t*.062,1.515,-.145,be);en.rotation.x=Math.PI/2}let Xe=($t,en,$n,Pn,Ji)=>{let mi=new Zt;return mi.position.set($t,en,0),fe(new ta(Pn,$n,4,10),Ji,0,-$n/2-Pn/2,0,mi),O.add(mi),mi},ht=[Xe(-.1,.5,.36,.075,W),Xe(.1,.5,.36,.075,W)],nt=[Xe(-.25,1.24,.44,.06,j),Xe(.25,1.24,.44,.06,j)];if(S){let $t=Wt(gh(S)),en=new os(new Fi({map:$t,depthWrite:!1,toneMapped:!1}));en.scale.set(.24*$t.image.width/$t.image.height,.24,1),en.position.y=2.02,O.add(en)}return h.add(O),{group:O,bust:be,legs:ht,arms:nt,name:S,color:L,target:null,phase:0,swing:0}}function F(S,L,O){S.phase+=O*L*3.1,S.swing+=(Math.min(1,L/2.4)-S.swing)*Math.min(1,O*9);let j=Math.sin(S.phase)*.62*S.swing;S.legs[0].rotation.x=j,S.legs[1].rotation.x=-j,S.arms[0].rotation.x=-j*.8,S.arms[1].rotation.x=j*.8,S.bust.position.y=Math.abs(Math.cos(S.phase))*.035*S.swing}let Q=[],K={x:0,z:3,yaw:0,pitch:-.05},J=new Set,de={x:0,y:0},le=t*Ut,ue="3d",Me=!l,Ee=null,Ye=null,ce=0,ve=a==="auto"?o?1:2:Math.max(0,xh.indexOf(a)),Ie=new kt(1,1,{type:Jt,samples:4}),Le=new ec(d,Ie),Se=new tc(h,y),Ge=new gr(new Ne(256,256),.42,.55,.92);Le.addPass(Se),Le.addPass(Ge),Le.addPass(new nc);function ft(){let S=i.clientWidth||1,L=i.clientHeight||1,O=Math.min(devicePixelRatio||1,[1,1,1.75][ve]);d.setPixelRatio(O),d.setSize(S,L),Le.setPixelRatio(O),Le.setSize(S,L),ve===1&&Ge.setSize(S*O/2,L*O/2),y.aspect=S/L,y.fov=S<L?90:70,y.updateProjectionMatrix();let j=S<L?18:12.4;g.left=-j*S/L/2,g.right=j*S/L/2,g.top=j/2,g.bottom=-j/2,g.updateProjectionMatrix()}function Be(){d.shadowMap.enabled=ve>0,Ie.samples!==ve*2&&(Le.renderTarget1.samples=Le.renderTarget2.samples=ve*2,Le.renderTarget1.dispose(),Le.renderTarget2.dispose());for(let S of p.rigs)S.key.castShadow=ve>0;p.dust.visible=ve>0&&ue==="3d",ft()}let tt=new ResizeObserver(ft);tt.observe(i);let Ue={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},We=()=>["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName),pt=S=>{Me&&Ue[S.code]&&!We()&&(J.add(S.code),S.preventDefault())},gt=S=>J.delete(S.code),Xt=()=>J.clear();window.addEventListener("keydown",pt),window.addEventListener("keyup",gt),window.addEventListener("blur",Xt);let ot=!l&&!o&&!!d.domElement.requestPointerLock,qt=0,Mt=!1,wt=()=>document.pointerLockElement===d.domElement,Ft=()=>ot&&Me&&ue==="3d"&&!wt();async function Lt(S=!1){if(Ft())try{await d.domElement.requestPointerLock()}catch{S&&setTimeout(Lt,1300)}}let H=()=>{wt()&&document.exitPointerLock()},Bt=()=>{wt()&&(Mt=!0,Ke=null,(!Me||ue!=="3d")&&H())},ut=(S,L,O)=>{K.yaw-=S*O,K.pitch=Math.max(-1,Math.min(.8,K.pitch-L*O*.8)),Z+=Math.abs(S)*O};document.addEventListener("pointerlockchange",Bt);let Ke=null,Z=0,ie=new fa,ge=d.domElement;ge.addEventListener("pointerdown",S=>{if(!l){if(wt()){if(S.button===0&&!te(0,0)){let L=_e.nearest();L&&s(L)}return}Ke={id:S.pointerId,x:S.clientX,y:S.clientY,moved:0},ge.setPointerCapture(S.pointerId),S.pointerType==="mouse"&&Ft()&&(!Mt&&++qt>3&&(ot=!1),Lt(!0))}}),ge.addEventListener("pointermove",S=>{if(wt()){Me&&Math.abs(S.movementX)<400&&Math.abs(S.movementY)<400&&ut(S.movementX,S.movementY,.0024*c);return}if(!Ke||S.pointerId!==Ke.id)return;let L=S.clientX-Ke.x,O=S.clientY-Ke.y;Ke.x=S.clientX,Ke.y=S.clientY,Ke.moved+=Math.abs(L)+Math.abs(O),ue==="3d"&&Me&&ut(L,O,(S.pointerType==="touch"?.0062:.005)*c)}),ge.addEventListener("pointerup",S=>{if(!Ke||S.pointerId!==Ke.id)return;let L=Ke.moved<9;if(Ke=null,!L||!Me)return;let O=ge.getBoundingClientRect();te((S.clientX-O.left)/O.width*2-1,-((S.clientY-O.top)/O.height)*2+1)});function te(S,L){ie.setFromCamera(new Ne(S,L),ue==="3d"?y:g);for(let O of ie.intersectObjects(G.filter(j=>j.group.visible).map(j=>j.group),!0)){let j=O.object;for(;j&&!j.userData.id;)j=j.parent;let W=G.find(xe=>xe.id===j?.userData.id);if(W&&w(W)<=yp+.6)return s(W.id),!0}return!1}ge.addEventListener("pointercancel",()=>{Ke=null});let w=S=>Math.hypot(S.group.position.x-K.x,S.group.position.z-K.z);function v(S,L){if(Math.abs(S)>rt-.4||L>rt-.45||L<rt-le+.45)return!1;for(let W=0;W<t-1;W++)if(Math.abs(L-(hi(W)-rt))<.5&&(Math.abs(S)>.85||p.doors[W].amount<.55))return!1;let O=L-hi(Math.max(0,Math.min(t-1,Math.round(-L/Ut)))),j=e.kit==="mine"?1.5:.75;return e.kit!=="station"&&Math.abs(S)>rt-j&&O>(j>1?-1.1:-1.4)&&O<(j>1?.75:1)?!1:!G.some(W=>W.kind==="doc"&&Math.abs(W.group.position.x-S)<.72&&Math.abs(W.group.position.z-L)<.62)}let N=performance.now(),Y=0,B=0,q=0,he=0,se=0,re={frames:0,seconds:0},ye=1;function De(S){if(a!=="auto"||S>.4){re={frames:0,seconds:0};return}re.frames++,re.seconds+=S,!(re.seconds<2.5)&&(re.frames/re.seconds<38&&ve>0&&(ve--,Be()),re={frames:0,seconds:0})}function U(S){Y=requestAnimationFrame(U);let L=(S-N)/1e3,O=Math.min(.25,L);N=S,B+=O,De(L);let j=0,W=de.x,xe=de.y;for(let fe of J)W+=Ue[fe][0],xe+=Ue[fe][1];let pe=Math.hypot(W,xe);if(Me&&pe>.1){pe>1&&(W/=pe,xe/=pe);let fe=W,be=xe;if(ue==="3d"){let en=Math.sin(K.yaw),$n=Math.cos(K.yaw);fe=W*$n+xe*en,be=-W*en+xe*$n}else K.yaw=Math.atan2(-fe,-be);let Xe=Math.ceil(O/.05),ht=cy*O/Xe,nt=[K.x,K.z];for(let en=0;en<Xe;en++)v(K.x+fe*ht,K.z)&&(K.x+=fe*ht),v(K.x,K.z+be*ht)&&(K.z+=be*ht);let $t=Math.hypot(K.x-nt[0],K.z-nt[1]);j=$t/Math.max(O,.001),se+=$t,q+=$t,q>1.35&&(q=0,r())}if(he+=j*O*2.35,l){let fe=u?0:B;y.position.set(-.6+Math.sin(fe*.09)*.9,1.75,3.5+Math.cos(fe*.07)*.5),y.rotation.set(-.07+Math.sin(fe*.11)*.02,-.26+Math.sin(fe*.08)*.16,0)}else{ce=Math.max(0,ce-O*2.2);let fe=u?0:Math.min(1,j/3),be=u?0:ce;y.position.set(K.x+Math.sin(he)*.018*fe+(Math.random()-.5)*be*.06,1.62+Math.abs(Math.cos(he))*.035*fe,K.z),y.rotation.set(K.pitch+(Math.random()-.5)*be*.02,K.yaw,0)}g.position.set(0,20,Math.min(K.z,rt+1.2-g.top)),Ee&&(Ee.group.position.set(K.x,0,K.z),Ee.group.rotation.y=K.yaw,Ee.group.visible=ue==="2d",F(Ee,j,O));for(let fe of V.values()){if(!fe.target)continue;let be=Math.min(1,O*9),Xe=fe.target[0]-fe.group.position.x,ht=fe.target[1]-fe.group.position.z;fe.group.position.x+=Xe*be,fe.group.position.z+=ht*be;let nt=fe.target[2]-fe.group.rotation.y;nt=Math.atan2(Math.sin(nt),Math.cos(nt)),fe.group.rotation.y+=nt*be,fe.group.visible=ue!=="3d"||Math.hypot(fe.group.position.x-K.x,fe.group.position.z-K.z)>.75,F(fe,Math.hypot(Xe,ht)*be/Math.max(O,.001),O)}for(let fe of G)if(fe.icon){let Xe=.46*(fe.id===Ye?1.28+Math.sin(B*6)*.06:1)*(ue==="3d"?Math.min(1,.3+w(fe)*.24):1);fe.icon.scale.setScalar(fe.icon.scale.x+(Xe-fe.icon.scale.x)*Math.min(1,O*10)),fe.icon.position.y=fe.baseY+Math.sin(B*1.6+fe.group.position.x)*.035}else fe.group.userData.spin.rotation.y+=O*1.4,fe.group.userData.spin.position.y=fe.group.userData.halo.position.y=1.15+Math.sin(B*1.3)*.08;p.animate(B,O,ue==="3d"?y.position.z:K.z);for(let fe=Q.length-1;fe>=0;fe--){let be=Q[fe];be.life-=O,be.rings.forEach((Xe,ht)=>{let nt=(B*.8+ht*.5)%1;Xe.scale.setScalar(.3+nt*1.5),Xe.material.opacity=(1-nt)*Math.min(1,be.life)}),be.pole.material.opacity=.5*Math.min(1,be.life),be.life<=0&&(h.remove(be.group),Q.splice(fe,1))}ye+=O,ye>(ve===2?.045:.12)&&(ye=0,d.shadowMap.needsUpdate=!0);let me=ue==="3d"?y:g;ve>0&&ue==="3d"?(Se.camera=me,Le.render(O)):d.render(h,me)}function oe(S){ue=S;for(let L of[...p.overhead,...p.beams])L.visible=ue==="3d";p.dust.visible=ve>0&&ue==="3d",h.fog=ue==="3d"?f:null,ue==="3d"?Lt():H()}oe("3d"),Be(),Y=requestAnimationFrame(U);let _e={scene:h,setMode:oe,get looking(){return wt()?"on":Ft()?"off":null},pose:K,stick:de,get activity(){return{travelled:se,turned:Z}},get qualityLevel(){return xh[ve]},get drawCalls(){return d.info.render.calls},tune(S){c=S.sensitivity,u=S.calm,S.quality!==a&&(a=S.quality,ve=a==="auto"?o?1:2:Math.max(0,xh.indexOf(a)),Be())},setEnabled(S){if(Me=S,S){Lt();return}J.clear(),de.x=de.y=0,H()},nearest(){let S=null;for(let L of G){if(!L.group.visible)continue;let O=w(L);O<=yp&&(!S||O<S.d)&&(S={id:L.id,d:O})}return Ye=S?.id||null,Ye},setDoors(S,L){p.doors.forEach((O,j)=>{O.open=j<S,O.stripMat.color.set(O.open?3727498:16726574),L&&(O.amount=O.open?.999:0)}),p.groups.forEach((O,j)=>{O.visible=j<=S}),G.forEach(O=>{O.group.visible=O.shown&&O.room<=S}),this.reached=S},reached:0,setShown(S,L){let O=G.find(j=>j.id===S);O&&(O.shown=L,O.group.visible=L&&O.room<=this.reached)},setMarker(S,L){let O=G.find(W=>W.id===S);if(!O)return;let j=new ze(L);O.tint.color.copy(j).multiplyScalar(1.35),O.icon?.material.color.copy(j).multiplyScalar(1.25),O.group.userData.halo?.material.color.copy(j)},setSelf(S,L){Ee&&h.remove(Ee.group),Ee=k(S,L)},setOthers(S){let L=new Set(S.map(O=>O.id));for(let[O,j]of V)L.has(O)||(h.remove(j.group),V.delete(O));for(let O of S){let j=V.get(O.id);(!j||j.name!==O.name||j.color!==O.color)&&(j&&h.remove(j.group),j=k(O.name,O.color),O.pos&&j.group.position.set(O.pos[0],0,O.pos[1]),V.set(O.id,j)),j.target=O.pos,j.group.visible=!!O.pos}},ping(S,L,O){let j=new Zt,W=()=>new an({color:O,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),xe=[0,1].map(()=>{let me=new Qe(new hs(.45,.035,8,32),W());return me.rotation.x=Math.PI/2,me}),pe=new Qe(new sn(.02,.02,vt-.4,8),W());pe.position.y=(vt-.4)/2,j.add(...xe,pe),j.position.set(S,.08,L),j.renderOrder=9,h.add(j),Q.push({group:j,rings:xe,pole:pe,life:6})},shake(S=1){ce=S},dispose(){Me=!1,H(),document.removeEventListener("pointerlockchange",Bt),cancelAnimationFrame(Y),tt.disconnect(),window.removeEventListener("keydown",pt),window.removeEventListener("keyup",gt),window.removeEventListener("blur",Xt),h.traverse(S=>{S.geometry?.dispose();for(let L of[S.material].flat())L?.map?.dispose(),L?.bumpMap?.dispose(),L?.dispose()}),h.environment?.dispose(),Le.dispose(),Ie.dispose(),d.dispose(),d.forceContextLoss(),ge.remove()}};return _e}var uy={title:["\u76F2\u533A\u8C03\u67E5\u5C40","Blindspot Bureau"],tagline:["\u4F60\u770B\u5230\u7684\u53EA\u662F\u4E00\u90E8\u5206\u3002\u8BF4\u51FA\u6765\uFF0C\u62FC\u8D77\u6765\uFF0C\u7834\u6848\u3002","You only see part of it. Say it, piece it together, close the case."],solo:["\u5355\u4EBA\u8C03\u67E5","Play solo"],soloNote:["{themes} \u4E2A\u4E3B\u9898\uFF0C{cases} \u5173","{themes} themes, {cases} cases"],friends:["\u548C\u670B\u53CB\u4E00\u8D77","Play with friends"],friendsNote:["2\u20136 \u4EBA\uFF0C\u4F1A\u81EA\u52A8\u5B58\u6863","2\u20136 players, saved as you go"],daily:["\u6BCF\u65E5\u8C1C\u6848","Daily case"],dailyOpen:["\u4ECA\u5929\u7684\u8FD8\u6CA1\u7834","Today's is still open"],dailyDone:["\u4ECA\u5929\u5DF2\u7ED3\u6848","Solved today"],streak:["\u8FDE\u7EED {n} \u5929","{n}-day streak"],archive:["\u6211\u7684\u6863\u6848","My files"],settings:["\u8BBE\u7F6E","Settings"],quit:["\u9000\u51FA\u6E38\u620F","Quit game"],back:["\u8FD4\u56DE","Back"],nickname:["\u4F60\u7684\u6635\u79F0","Your nickname"],create:["\u5F00\u65B0\u623F\u95F4","Start a new room"],orJoin:["\u6216\u8005\u8F93\u5165\u670B\u53CB\u7ED9\u4F60\u7684\u623F\u95F4\u7801","Or enter the code a friend gave you"],join:["\u52A0\u5165","Join"],codeHint:["5 \u4F4D\u623F\u95F4\u7801","5-character code"],localMode:["\u8054\u673A\u8FD8\u6CA1\u8BBE\u7F6E\uFF0C\u73B0\u5728\u662F\u672C\u673A\u6D4B\u8BD5\u6A21\u5F0F\uFF1A\u53EA\u6709\u8FD9\u4E2A\u6D4F\u89C8\u5668\u7684\u6807\u7B7E\u9875\u80FD\u4E92\u76F8\u770B\u5230\u3002","Online play is not set up, so only tabs of this browser can see each other."],connecting:["\u8FDE\u63A5\u4E2D\u2026","Connecting\u2026"],netError:["\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5\u3002","Could not connect. Check your network and try again."],needName:["\u8BF7\u5148\u8F93\u5165\u6635\u79F0\u3002","Enter a nickname first."],badCode:["\u623F\u95F4\u7801\u662F 5 \u4E2A\u5B57\u6BCD\u6216\u6570\u5B57\uFF0C\u8BF7\u518D\u68C0\u67E5\u4E00\u6B21\u3002","A room code is 5 letters or digits. Check it again."],noRoom:["\u6CA1\u6709 {code} \u8FD9\u4E2A\u623F\u95F4\u3002\u8BF7\u5BF9\u65B9\u786E\u8BA4\u623F\u95F4\u7801\uFF0C\u5E76\u8BA9\u53CC\u65B9\u90FD\u5237\u65B0\u4E00\u6B21\u9875\u9762\u3002","There is no room {code}. Ask the host to check the code, and both refresh the page."],oldRoom:["\u4F60\u548C\u623F\u4E3B\u7684\u6E38\u620F\u7248\u672C\u4E0D\u540C\uFF0C\u53CC\u65B9\u90FD\u5237\u65B0\u4E00\u6B21\u9875\u9762\u5C31\u597D\u3002","You and the host have different versions. Both of you: refresh the page."],roomFull:["\u623F\u95F4\u5DF2\u6EE1\uFF0C\u6700\u591A 6 \u4EBA\u3002","The room is full (6 players max)."],inGame:["\u8FD9\u4E2A\u623F\u95F4\u5DF2\u7ECF\u5F00\u59CB\u4E86\uFF0C\u4E0D\u80FD\u4E2D\u9014\u52A0\u5165\u3002","That case has already started, so you cannot join now."],steamOnly:["\u623F\u4E3B\u9009\u7684\u6848\u5B50\u53EA\u5728 Steam \u5B8C\u6574\u7248\u91CC\u6709\u3002\u8BF7\u623F\u4E3B\u6362\u4E00\u4E2A\u6848\u5B50\u3002","The host picked a case that is only in the full Steam version. Ask them to choose another."],roomGone:["\u623F\u95F4\u5DF2\u7ECF\u5173\u95ED\u3002","The room was closed."],room:["\u623F\u95F4\u7801","Room code"],copy:["\u590D\u5236\u9080\u8BF7","Copy invite"],inviteFriends:["\u9080\u8BF7\u670B\u53CB","Invite friends"],inviteText:["\u6211\u53EA\u770B\u5F97\u5230\u4E00\u534A\u7684\u7EBF\u7D22\u3002\u5FEB\u6765\u5E2E\u6211\u5F00\u9501\uFF01","I can only see half of the clues. Come and help me open this lock!"],inviteCode:["\u8BF7\u628A\u623F\u95F4\u7801 {code} \u544A\u8BC9\u670B\u53CB\u3002","Tell your friends the room code {code}."],copied:["\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427","Copied. Send it to your friends"],players:["\u961F\u5458 {n}/6","Team {n}/6"],waitFriends:["\u628A\u623F\u95F4\u7801\u53D1\u7ED9\u670B\u53CB\u3002\u8FD9\u4E2A\u9875\u9762\u4E0D\u8981\u5173\u3002","Send the code to your friends, and keep this page open."],host:["\u623F\u4E3B","host"],you:["\u4F60","you"],offline:["\u79BB\u7EBF","offline"],hostPicks:["\u7B49\u623F\u4E3B\u9009\u6848\u5B50","Waiting for the host to choose a case"],locked:["\u5148\u7ED3\u6389\u4E0A\u4E00\u4E2A\u6848\u5B50","Close the previous case first"],sealed:["\u5DF2\u5C01\u5B58","Sealed"],lockedShort:["\u672A\u89E3\u9501","Locked"],sealedNote:["\u8FD9\u4EFD\u6863\u6848\u8FD8\u5C01\u7740\u3002\u770B\u4E00\u652F\u5E7F\u544A\u5C31\u80FD\u6253\u5F00\uFF0C\u6216\u8005\u628A\u4E0A\u4E00\u6848\u300A{name}\u300B\u62FF\u5230\u4E09\u661F\uFF0C\u514D\u8D39\u6253\u5F00\u3002","This file is still sealed. Watch an ad to open it, or earn three stars on the case before it, {name}."],sealedNext:["\u4E0B\u4E00\u4E2A\u6848\u5B50\u300A{name}\u300B\u8FD8\u5C01\u7740\u3002\u770B\u4E00\u652F\u5E7F\u544A\uFF0C\u6216\u8005\u628A\u8FD9\u4E00\u6848\u62FF\u5230\u4E09\u661F\uFF0C\u90FD\u80FD\u6253\u5F00\u3002","The next case, {name}, is sealed. Watch an ad to open it, or earn three stars on this one."],unsealAd:["\u770B\u5E7F\u544A\u6253\u5F00","Watch an ad to open"],unsealStars:["\u53BB\u62FF\u4E09\u661F\u6253\u5F00","Earn three stars"],unsealed:["\u300A{name}\u300B\u6253\u5F00\u4E86","{name} is open"],unsealFailed:["\u5E7F\u544A\u6CA1\u6709\u64AD\u5B8C\uFF0C\u6216\u8005\u73B0\u5728\u6CA1\u6709\u5E7F\u544A\uFF0C\u6848\u5B50\u8FD8\u6CA1\u6253\u5F00\u3002\u7B49\u4E00\u4E0B\u518D\u8BD5\uFF0C\u6216\u628A\u4E0A\u4E00\u6848\u62FF\u5230\u4E09\u661F\u3002","The ad did not finish, or there is none right now, so the case is still sealed. Try again later, or earn three stars on the case before."],adLoading:["\u5E7F\u544A\u8F7D\u5165\u4E2D\u2026","Loading ad\u2026"],cold:["\u968F\u673A\u6848\u5B50","Random cases"],coldBlurb:["\u7528\u8FD9\u4E2A\u4E3B\u9898\u7684\u8C1C\u9898\u968F\u673A\u7EC4\u6210\uFF0C\u6BCF\u6B21\u90FD\u4E0D\u4E00\u6837\u3002","Put together from this theme's puzzles, different every time."],cold1:["2 \u9053\u9501","2 locks"],cold2:["3 \u9053\u9501","3 locks"],cold3:["4 \u9053\u9501","4 locks"],start:["\u5F00\u59CB\u8C03\u67E5","Start the case"],needTwo:["\u81F3\u5C11\u8981 2 \u4E2A\u4EBA\u624D\u80FD\u5F00\u59CB","You need at least 2 players"],leave:["\u79BB\u5F00","Leave"],leaveSure:["\u79BB\u5F00\u8FD9\u4E00\u5173\uFF1F\u5DF2\u7ECF\u7ED3\u6389\u7684\u6848\u5B50\u90FD\u5B58\u597D\u4E86\uFF0C\u8FD9\u4E00\u5173\u8981\u91CD\u65B0\u5F00\u59CB\u3002","Leave this case? Closed cases are saved, but this one starts over."],stay:["\u7EE7\u7EED\u8C03\u67E5","Keep playing"],voiceOn:["\u5F00\u542F\u8BED\u97F3","Join voice"],mute:["\u9759\u97F3","Mute"],unmute:["\u53D6\u6D88\u9759\u97F3","Unmute"],listenOnly:["\u62FF\u4E0D\u5230\u9EA6\u514B\u98CE\uFF0C\u4F60\u53EA\u80FD\u542C\u3002","No microphone access, so you can only listen."],view2d:["\u4FEF\u89C6","Top view"],view3d:["\u7B2C\u4E00\u4EBA\u79F0","First person"],notebook:["\u7B14\u8BB0","Notes"],chat:["\u804A\u5929","Chat"],hints:["\u63D0\u793A","Hints"],ping:["\u6807\u8BB0","Ping"],interact:["\u67E5\u770B","Look"],operate:["\u5F00\u9501","Open lock"],listen:["\u8046\u542C","Listen"],close:["\u5173\u95ED","Close"],send:["\u53D1\u9001","Send"],add:["\u8BB0\u4E0B","Add"],notePh:["\u5168\u961F\u90FD\u770B\u5F97\u5230","The whole team can see this"],emptyNotes:["\u8FD8\u6CA1\u6709\u7B14\u8BB0\u3002\u628A\u770B\u5230\u7684\u7EBF\u7D22\u8BB0\u5728\u8FD9\u91CC\uFF0C\u5F00\u9501\u65F6\u4E5F\u80FD\u7FFB\u770B\u3002","No notes yet. Write clues here so you can check them at the lock."],typeMsg:["\u8BF4\u70B9\u4EC0\u4E48","Say something"],chatOff:["\u6587\u5B57\u804A\u5929\u5DF2\u5173\u95ED\uFF0C\u53EF\u4EE5\u7528\u4E0B\u9762\u7684\u5FEB\u6377\u77ED\u53E5\u3002","Text chat is off. You can still use the quick phrases."],lockOf:["\u7B2C {n} \u9053\u9501\uFF0C\u5171 {total} \u9053","Lock {n} of {total}"],clue:["\u770B\u4E0D\u6E05\u7684\u6587\u4EF6","Unreadable document"],lockedClue:["\u8FD9\u4EFD\u6587\u4EF6\u53EA\u6709\u300C{name}\u300D\u7684\u955C\u7247\u80FD\u770B\u6E05\u3002\u53EB\u961F\u53CB\u8FC7\u6765\u770B\uFF0C\u518D\u5FF5\u7ED9\u4F60\u542C\u3002","Only {name}'s lens can read this. Call them over and have them read it to you."],lockedSolo:["\u8FD9\u4EFD\u6587\u4EF6\u8981\u7528\u53E6\u4E00\u7247\u955C\u7247\u770B\u3002","This one needs a different lens."],useLens:["\u6362\u4E0A\u7B2C {n} \u7247\u955C\u7247","Switch to lens {n}"],lens:["\u955C\u7247 {n}","Lens {n}"],solvedAlready:["\u8FD9\u9053\u9501\u5DF2\u7ECF\u6253\u5F00\u4E86\u3002","This lock is already open."],submit:["\u786E\u8BA4","Confirm"],erase:["\u5220\u9664","Delete"],wrong:["\u4E0D\u5BF9\uFF0C\u6263 30 \u79D2\u3002\u6253\u5F00\u201C\u63D0\u793A\u201D\u770B\u770B\u8FD8\u7F3A\u54EA\u4E00\u4EFD\u7EBF\u7D22\u3002","Not right. 30 seconds lost. Open Hints to see which clue is missing."],wrongFree:["\u4E0D\u5BF9\u3002\u518D\u770B\u770B\u8FD8\u6709\u54EA\u4EFD\u6587\u4EF6\u6CA1\u7528\u4E0A\u3002","Not right. Is there a document you have not used?"],wait:["\u7B49\u51E0\u79D2\u518D\u8BD5\u3002","Wait a few seconds before trying again."],opened:["\u9501\u5F00\u4E86","Unlocked"],askHint:["\u4E0B\u4E00\u6B65\uFF1A{step}","Next: {step}"],hintWait:["{s} \u79D2\u540E\u53EF\u4EE5\u770B\uFF1A{step}","In {s}s: {step}"],hintCost:["\u770B\u4E86\u63D0\u793A\uFF0C\u7ED3\u6848\u65F6\u5C11\u4E00\u9897\u661F\u3002\u4E00\u6B21\u53EA\u770B\u4E00\u6B65\uFF0C\u770B\u61C2\u4E86\u5C31\u81EA\u5DF1\u8BD5\u3002","Using hints costs one star. They come one step at a time, so try again after each."],pinged:["{name} \u6807\u8BB0\u4E86\u4E00\u4E2A\u4F4D\u7F6E","{name} marked a spot"],won:["\u7ED3\u6848","Case closed"],lost:["\u65F6\u95F4\u5230","Out of time"],lostNote:["\u7EBF\u7D22\u8FD8\u5728\uFF0C\u4F60\u4EEC\u5DF2\u7ECF\u5F88\u63A5\u8FD1\u4E86\u3002","The clues are still there. You were close."],time:["\u7528\u65F6","Time"],limit:["\u9650\u65F6","Time limit"],best:["\u6700\u5FEB","Best"],mistakes:["\u9519\u8BEF","Mistakes"],hintsUsed:["\u63D0\u793A","Hints"],starRule:["\u7ED3\u6848\u4E00\u9897\u661F\uFF0C\u4E0D\u7528\u63D0\u793A\u4E00\u9897\u661F\uFF0C\u6700\u591A\u9519\u4E00\u6B21\u5E76\u5728\u4E00\u534A\u65F6\u95F4\u5185\u5B8C\u6210\u4E00\u9897\u661F\u3002\u770B\u4E86\u7B54\u6848\u5C31\u53EA\u6709\u4E00\u9897\u661F\u3002","One star for closing the case, one for using no hints, one for at most one mistake in under half the time. Looking at the answer leaves you with one star."],next:["\u4E0B\u4E00\u4E2A\u6848\u5B50","Next case"],again:["\u518D\u73A9\u4E00\u6B21","Play again"],retry:["\u91CD\u65B0\u8C03\u67E5","Try again"],another:["\u518D\u6765\u4E00\u4E2A\u968F\u673A\u6848\u5B50","Another random case"],toLobby:["\u9009\u522B\u7684\u6848\u5B50","Choose another case"],home:["\u56DE\u5230\u4E3B\u9875","Main menu"],waitHost:["\u7B49\u623F\u4E3B\u51B3\u5B9A\u4E0B\u4E00\u6B65","Waiting for the host"],moreTime:["\u770B\u5E7F\u544A\uFF0C\u591A 5 \u5206\u949F","Watch an ad for 5 more minutes"],adFailed:["\u5E7F\u544A\u6CA1\u6709\u64AD\u5B8C\uFF0C\u6CA1\u6709\u52A0\u65F6\u95F4\u3002","The ad did not finish, so no time was added."],shareDaily:["\u590D\u5236\u6210\u7EE9","Copy result"],shareText:[`\u76F2\u533A\u8C03\u67E5\u5C40 \u6BCF\u65E5\u8C1C\u6848 {date}
{stars} \u7528\u65F6 {time}`,`Blindspot Bureau daily case {date}
{stars} in {time}`],awardGot:["\u83B7\u5F97\u52CB\u7AE0\uFF1A{name}","Award earned: {name}"],echoFound:["\u4F60\u542C\u89C1\u4E00\u6BB5\u56DE\u58F0","You hear an echo"],echoSaved:["\u5DF2\u6536\u8FDB\u201C\u6211\u7684\u6863\u6848\u201D\u3002","Saved to My files."],awards:["\u52CB\u7AE0","Awards"],memos:["\u542C\u89C1\u7684\u56DE\u58F0","Echoes heard"],memoMissing:["\u8FD8\u6CA1\u627E\u5230","Not found yet"],memoHint:["\u6BCF\u4E2A\u6545\u4E8B\u6848\u5B50\u91CC\u90FD\u85CF\u7740\u4E00\u6BB5\u56DE\u58F0\uFF0C\u53EA\u6709\u4E00\u7247\u955C\u7247\u770B\u5F97\u89C1\u5B83\u3002","Every story case hides one echo that only one lens can see."],statSolved:["\u7ED3\u6848","Cases closed"],statLocks:["\u5F00\u9501","Locks opened"],statStars:["\u661F\u661F","Stars"],statCoop:["\u5408\u4F5C\u7ED3\u6848","With friends"],setLang:["\u8BED\u8A00","Language"],setMusic:["\u97F3\u4E50","Music"],setSfx:["\u97F3\u6548","Sound effects"],setLook:["\u8F6C\u5411\u7075\u654F\u5EA6","Look sensitivity"],setQuality:["\u753B\u8D28","Graphics"],qAuto:["\u81EA\u52A8","Auto"],qLow:["\u4F4E","Low"],qMedium:["\u4E2D","Medium"],qHigh:["\u9AD8","High"],on:["\u5F00","On"],off:["\u5173","Off"],cookieTitle:["Cookie \u7531\u4F60\u51B3\u5B9A","Your cookies, your choice"],cookieText:["\u5FC5\u8981\u7684\u8D44\u6599\u7528\u6765\u4FDD\u5B58\u4F60\u7684\u8FDB\u5EA6\u548C\u8BBE\u7F6E\u3002\u4F60\u540C\u610F\u7684\u8BDD\uFF0C\u6211\u4EEC\u4E5F\u4F1A\u5728\u4F60\u7684\u8BBE\u5907\u4E0A\u7559\u4E00\u4E2A\u5C0F\u8BB0\u53F7\uFF0C\u7528\u6765\u6570\u6709\u591A\u5C11\u4EBA\u56DE\u6765\u73A9\u3002","What the game needs saves your progress and settings. If you agree, we also leave a small note on your device to count how many players come back."],cookieTextAds:["\u5FC5\u8981\u7684\u8D44\u6599\u7528\u6765\u4FDD\u5B58\u4F60\u7684\u8FDB\u5EA6\u548C\u8BBE\u7F6E\u3002\u4F60\u540C\u610F\u7684\u8BDD\uFF0C\u6211\u4EEC\u4E5F\u4F1A\u6570\u6709\u591A\u5C11\u4EBA\u56DE\u6765\u73A9\uFF0CGoogle \u4E5F\u53EF\u4EE5\u7528 Cookie \u653E\u9002\u5408\u4F60\u7684\u5E7F\u544A\u3002","What the game needs saves your progress and settings. If you agree, we also count how many players come back, and Google may use cookies to show ads that suit you."],cookieMore:["\u4E86\u89E3\u66F4\u591A","Learn more"],cookieAll:["\u5168\u90E8\u63A5\u53D7","Accept all"],cookieNone:["\u53EA\u8981\u5FC5\u8981\u7684","Necessary only"],cookiePick:["Cookie \u8BBE\u7F6E","Cookie settings"],cookieSave:["\u4FDD\u5B58\u6211\u7684\u9009\u62E9","Save my choice"],cookieNeeded:["\u5FC5\u8981\u7684\uFF08\u4E00\u76F4\u5F00\u7740\uFF09","Necessary (always on)"],cookieNeededText:["\u4F60\u7684\u8FDB\u5EA6\u3001\u661F\u661F\u3001\u8BBE\u7F6E\u3001\u6635\u79F0\u548C\u623F\u95F4\u5B58\u6863\u3002\u6CA1\u6709\u8FD9\u4E9B\uFF0C\u6E38\u620F\u8BB0\u4E0D\u4F4F\u4F60\u73A9\u5230\u54EA\u91CC\u3002","Your progress, stars, settings, nickname and saved rooms. Without them the game cannot remember where you were."],cookieStats:["\u533F\u540D\u7EDF\u8BA1","Anonymous statistics"],cookieStatsText:["\u5728\u4F60\u7684\u8BBE\u5907\u4E0A\u8BB0\u4E0B\u201C\u6765\u8FC7\u4E86\u201D\uFF0C\u8BA9\u6211\u4EEC\u77E5\u9053\u6709\u591A\u5C11\u4EBA\u56DE\u6765\u73A9\u3001\u65B0\u73A9\u5BB6\u5728\u54EA\u4E00\u6B65\u79BB\u5F00\u3002\u53EA\u6709\u603B\u6570\uFF0C\u4E0D\u77E5\u9053\u662F\u8C01\u3002","Notes on your device that you have been here, so we know how many players return and where new ones leave. Totals only, never who."],cookieAds:["\u4E2A\u6027\u5316\u5E7F\u544A","Personalised ads"],cookieAdsText:["\u8BA9 Google \u7528 Cookie \u653E\u9002\u5408\u4F60\u7684\u5E7F\u544A\u3002\u5173\u6389\u4EE5\u540E\u8FD8\u662F\u4F1A\u6709\u5E7F\u544A\uFF0C\u53EA\u662F\u4E0D\u6309\u4F60\u7684\u559C\u597D\u6311\u3002","Lets Google use cookies to show ads that suit you. If this is off there are still ads, but they are not chosen for you."],setCalm:["\u51CF\u5C11\u6643\u52A8","Reduce motion"],guide:["\u73A9\u6CD5\u653B\u7565","Guide"],privacy:["\u9690\u79C1\u8BF4\u660E","Privacy"],tut1:["\u5148\u8D70\u51E0\u6B65\uFF0C\u770B\u770B\u56DB\u5468\u3002","Take a few steps and look around."],tut1keys:["WASD \u6216\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u79FB\u52A8\u9F20\u6807\u770B\u56DB\u5468\u3002\u6309 Esc \u53EF\u4EE5\u653E\u5F00\u9F20\u6807\u3002","WASD or arrow keys to move, move the mouse to look around. Esc frees the mouse."],tut1touch:["\u7528\u5DE6\u4E0B\u89D2\u7684\u6447\u6746\u79FB\u52A8\uFF0C\u62D6\u52A8\u753B\u9762\u6765\u8F6C\u5934","Move with the stick at the lower left, drag the screen to look around"],tut2:["\u6709\u7F16\u53F7\u7684\u5706\u5708\u5C31\u662F\u7EBF\u7D22\u3002\u8D70\u5230\u65C1\u8FB9\uFF0C\u70B9\u201C\u67E5\u770B\u201D\u3002","The numbered circles are clues. Walk up to one and choose Look."],tut2keys:["\u6709\u7F16\u53F7\u7684\u5706\u5708\u5C31\u662F\u7EBF\u7D22\u3002\u8D70\u5230\u65C1\u8FB9\uFF0C\u6309 E \u6216\u70B9\u4E00\u4E0B\u9F20\u6807\u3002","The numbered circles are clues. Walk up to one and press E or click."],tut3:["\u770B\u4E0D\u6E05\uFF1F\u6362\u4E0A\u540C\u4E00\u4E2A\u989C\u8272\u7684\u955C\u7247\u518D\u770B\u3002\u628A\u4E09\u4EFD\u7EBF\u7D22\u90FD\u770B\u5B8C\u3002","Too blurry? Switch to the lens of the same colour. Read all three clues."],tut4:["\u7EBF\u7D22\u9F50\u4E86\u3002\u53BB\u95E8\u8FB9\u6709\u9501\u56FE\u6848\u7684\u9762\u677F\uFF0C\u628A\u5BC6\u7801\u62FC\u51FA\u6765\u3002","You have all the clues. Go to the panel with the lock by the door and work out the code."],skip:["\u8DF3\u8FC7\u6559\u5B66","Skip the training"],helpKeys:["WASD \u79FB\u52A8|\u9F20\u6807 \u770B\u56DB\u5468|E \u6216\u70B9\u51FB \u67E5\u770B|Q \u6807\u8BB0|Esc \u653E\u5F00\u9F20\u6807","WASD move|Mouse to look around|E or click to use|Q ping|Esc frees the mouse"],helpSolo:["WASD \u79FB\u52A8|\u9F20\u6807 \u770B\u56DB\u5468|E \u6216\u70B9\u51FB \u67E5\u770B|1\u20133 \u6362\u955C\u7247|Esc \u653E\u5F00\u9F20\u6807","WASD move|Mouse to look around|E or click to use|1\u20133 switch lens|Esc frees the mouse"],lookHint:["\u70B9\u4E00\u4E0B\u753B\u9762\uFF0C\u7528\u9F20\u6807\u770B\u56DB\u5468","Click the view to look around with the mouse"],noWebgl:["\u8FD9\u4E2A\u6D4F\u89C8\u5668\u663E\u793A\u4E0D\u4E86 3D\u3002\u8BF7\u66F4\u65B0\u6D4F\u89C8\u5668\uFF0C\u6216\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u3002","This browser cannot show 3D. Update it, or turn on hardware acceleration."],lampGoal:["\u6700\u540E\u8981\u4EAE\u7684\u706F","Lamps that must end up lit"],lampStart:["\u73B0\u5728\u4E94\u76CF\u706F\u90FD\u662F\u706D\u7684\u3002","All five lamps are off now."],flips:["\u4F1A\u5207\u6362","flips"],playSignal:["\u64AD\u653E\u4FE1\u53F7","Play the signal"],channel:["\u9891\u9053 {n}","Channel {n}"],peakHeight:["\u6CE2\u5CF0\u9AD8\u5EA6","Peak height"],peakCount:["\u6CE2\u5CF0\u6570\u91CF","Number of peaks"],hourHand:["\u65F6\u9488","Hour hand"],minuteHand:["\u5206\u9488","Minute hand"],friendsSaved:["\u6709 {n} \u4E2A\u5B58\u6863\u53EF\u4EE5\u7EE7\u7EED","{n} saved rooms to continue"],training:["\u65B0\u624B\u6559\u5B66","Training"],trainingFirst:["\u7B2C\u4E00\u6B21\u73A9\u4F1A\u5148\u5E26\u4F60\u505A\u4E00\u6B21\u6559\u5B66\uFF0C\u5927\u7EA6 2 \u5206\u949F\u3002","The first time, a 2-minute training comes first."],createNote:["\u65B0\u623F\u95F4\u4ECE\u7B2C\u4E00\u5173\u5F00\u59CB\uFF0C\u548C\u4F60\u81EA\u5DF1\u7684\u8FDB\u5EA6\u5206\u5F00\u3002","A new room starts from the first case, separate from your solo progress."],savedRooms:["\u7EE7\u7EED\u4E0A\u6B21\u7684\u623F\u95F4","Continue a saved room"],roomWith:["\u548C {names}","With {names}"],roomAlone:["\u8FD8\u6CA1\u6709\u961F\u53CB\u8FDB\u6765\u8FC7","No teammates yet"],roomDone:["\u7ED3\u6848 {n}/{total}\uFF0C{stars} \u9897\u661F","{n}/{total} cases closed, {stars} stars"],roomFresh:["\u8FD8\u6CA1\u7ED3\u6848","No cases closed yet"],continueRoom:["\u7EE7\u7EED","Continue"],eraseRoom:["\u5220\u9664","Delete"],eraseSure:["\u771F\u7684\u5220\u9664\uFF1F","Really delete?"],roomSaves:["\u7ED3\u6389\u7684\u6848\u5B50\u4F1A\u81EA\u52A8\u5B58\u8FDB\u8FD9\u4E2A\u623F\u95F4\u3002","Closed cases are saved in this room."],themes:["\u6362\u4E3B\u9898","Themes"],chooseTheme:["\u9009\u4E00\u4E2A\u4E3B\u9898","Choose a theme"],themeDone:["\u7ED3\u6848 {n}/{total}","{n}/{total} closed"],locks:["\u9501","Locks"],unread:["\u8FD8\u6709 {n} \u4EFD\u7EBF\u7D22\u6CA1\u4EBA\u770B\u8FC7\u3002\u5148\u53BB\u770B\u5B8C\uFF0C\u7B54\u6848\u624D\u62FC\u5F97\u9F50\u3002","{n} of the clues have not been read yet. You need all of them."],hintStep1:["\u4ECE\u54EA\u91CC\u5F00\u59CB","Where to start"],hintStep2:["\u5148\u505A\u597D\u7B2C\u4E00\u6B65","The first step, done for you"],hintStep3:["\u53EA\u5DEE\u6700\u540E\u4E00\u6B65","Everything but the last step"],hintStep4:["\u7B54\u6848","The answer"],answerCost:["\u76F4\u63A5\u770B\u7B54\u6848\uFF0C\u8FD9\u4E00\u6848\u6700\u591A\u4E00\u9897\u661F\u3002","If you look at the answer, this case earns one star at most."],clueN:["\u7EBF\u7D22 {n}","Clue {n}"],clueRead:["\u770B\u8FC7\u4E86","Read"],clueUnread:["\u8FD8\u6CA1\u770B","Not read"],cluesLeft:["\u5148\u628A\u8FD8\u6CA1\u770B\u7684 {n} \u4EFD\u7EBF\u7D22\u770B\u5B8C\uFF0C\u53EB\u90A3\u4F4D\u961F\u53CB\u5FF5\u51FA\u6765\u3002","First get the {n} unread clues read: ask that teammate to read them out."],cluesLeftSolo:["\u5148\u6362\u4E0A\u90A3\u4E2A\u989C\u8272\u7684\u955C\u7247\uFF0C\u628A\u8FD8\u6CA1\u770B\u7684 {n} \u4EFD\u7EBF\u7D22\u770B\u5B8C\u3002","First switch to the lens of that colour and read the {n} unread clues."],nudge:["\u5361\u4F4F\u4E86\uFF1F\u6309 H \u6253\u5F00\u63D0\u793A\uFF0C\u4F1A\u4E00\u6B65\u4E00\u6B65\u6559\u4F60\u3002","Stuck? Press H for hints, one step at a time."],nudgeTouch:["\u5361\u4F4F\u4E86\uFF1F\u70B9\u201C\u63D0\u793A\u201D\uFF0C\u4F1A\u4E00\u6B65\u4E00\u6B65\u6559\u4F60\u3002","Stuck? Tap Hints for help, one step at a time."],trained:["\u5B66\u4F1A\u4E86","Trained"],startReal:["\u5F00\u59CB\u6B63\u5F0F\u7684\u6848\u5B50","On to the real cases"],learn1:["\u51E0\u4E2A\u4EBA\u73A9\uFF0C\u6BCF\u9053\u9501\u5C31\u6709\u51E0\u4EFD\u7EBF\u7D22\uFF0C\u6BCF\u4E2A\u4EBA\u53EA\u770B\u5F97\u6E05\u81EA\u5DF1\u989C\u8272\u7684\u90A3\u4E00\u4EFD\u3002","Every lock has as many clues as there are players, and you can only read the ones in your colour."],learn2:["\u628A\u770B\u5230\u7684\u8BF4\u51FA\u6765\uFF0C\u6216\u8005\u8BB0\u8FDB\u7B14\u8BB0\uFF0C\u5168\u961F\u90FD\u770B\u5F97\u5230\u3002","Say what you see, or write it in the notes for the whole team."],learn3:["\u5361\u4F4F\u5C31\u6253\u5F00\u201C\u63D0\u793A\u201D\uFF0C\u5B83\u4F1A\u4E00\u6B65\u4E00\u6B65\u6559\u4F60\uFF0C\u6700\u540E\u8FD8\u53EF\u4EE5\u76F4\u63A5\u770B\u7B54\u6848\u3002","If you get stuck, open Hints. It helps one step at a time, and can show the answer in the end."],trainStep:["\u65B0\u624B\u6559\u5B66 {n}/4","Training {n}/4"],tut3team:["\u5DF2\u770B {n}/{total}\u3002\u548C\u670B\u53CB\u73A9\u7684\u65F6\u5019\uFF0C\u4E00\u79CD\u989C\u8272\u5C31\u662F\u4E00\u4E2A\u4EBA\uFF0C\u8981\u9760\u4ED6\u5FF5\u7ED9\u4F60\u542C\u3002","{n}/{total} read. With friends, each colour is one player, and they read their clue out to you."],tut4keys:["\u5FD8\u4E86\u7EBF\u7D22\u53EF\u4EE5\u8D70\u56DE\u53BB\u518D\u770B\u3002\u6309 N \u8BB0\u7B14\u8BB0\uFF0C\u6309 H \u770B\u63D0\u793A\u3002","You can walk back and read a clue again. N opens your notes, H the hints."],tut4touch:["\u5FD8\u4E86\u7EBF\u7D22\u53EF\u4EE5\u8D70\u56DE\u53BB\u518D\u770B\u3002\u4E0B\u9762\u53EF\u4EE5\u8BB0\u7B14\u8BB0\uFF0C\u4E5F\u53EF\u4EE5\u770B\u63D0\u793A\u3002","You can walk back and read a clue again. Notes and hints are at the bottom."],shelfTop:["\u4E0A\u5C42","Top shelf"],shelfMid:["\u4E2D\u5C42","Middle shelf"],shelfLow:["\u4E0B\u5C42","Bottom shelf"],nobody:["\u6CA1\u6709\u4EBA","Nobody"],sample:["\u6837\u672C {n}","Sample {n}"],hardness:["\u786C\u5EA6 {n}","Hardness {n}"],wagon:["{n} \u53F7\u77FF\u8F66","Wagon {n}"],ore_coal:["\u7164","coal"],ore_iron:["\u94C1\u77FF","iron"],ore_copper:["\u94DC\u77FF","copper"],ore_silver:["\u94F6\u77FF","silver"],ore_gold:["\u91D1\u77FF","gold"],metres:["{n} \u7C73","{n} m"],picked:["\u5DF2\u9009 {n}/{total}","{n}/{total} picked"],toRight:["\u5F80\u53F3 {n}","{n} right"],toLeft:["\u5F80\u5DE6 {n}","{n} left"],centred:["\u5DE6\u53F3\u5C45\u4E2D","centred"],toTop:["\u5F80\u4E0A {n}","{n} up"],toBottom:["\u5F80\u4E0B {n}","{n} down"],level:["\u4E0A\u4E0B\u5C45\u4E2D","level"],oclock:["\u6307\u7740 {n} \u70B9","at {n} o'clock"],turnLeft:["\u9006\u65F6\u9488\u8F6C","Turn anticlockwise"],turnRight:["\u987A\u65F6\u9488\u8F6C","Turn clockwise"],chooseOre:["\u9009\u4E00\u79CD\u77FF\u77F3","Choose a mineral"],previous:["\u4E0A\u4E00\u4E2A","Previous"],following:["\u4E0B\u4E00\u4E2A","Next"],left:["\u5DE6","Left"],right:["\u53F3","Right"],floor:["\u7B2C {n} \u5C42","Level {n}"],undo:["\u9000\u4E00\u6B65","Undo"],emptyCell:["\u7A7A\u683C\u5B50","Empty cell"],how_digits:["\u70B9\u6570\u5B57\u8F93\u5165\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6253\u952E\u76D8\u3002","Tap the digits, or type them."],how_letters:["\u70B9\u5B57\u6BCD\u8F93\u5165\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6253\u952E\u76D8\u3002","Tap the letters, or type them."],how_switches:["\u70B9\u4E00\u4E0B\u5F00\u5173\u5C31\u4F1A\u7FFB\u8F6C\uFF0C\u518D\u70B9\u4E00\u4E0B\u7FFB\u56DE\u6765\u3002","Tap a switch to flip it, tap again to flip it back."],how_order:["\u7167\u987A\u5E8F\u4E00\u4E2A\u4E00\u4E2A\u70B9\u3002\u70B9\u9519\u4E86\uFF0C\u70B9\u4E0A\u9762\u7684\u683C\u5B50\u62FF\u56DE\u6765\u3002","Tap them in order. Made a mistake? Tap it in the list to take it back."],how_choice:["\u9009\u4E00\u4E2A\uFF0C\u518D\u6309\u786E\u8BA4\u3002","Choose one, then confirm."],how_wave:["\u7528 + \u548C \u2212 \u8C03\u5230\u548C\u771F\u6B63\u7684\u6CE2\u5F62\u4E00\u6837\u3002","Use + and \u2212 until it matches the real wave."],how_clock:["\u7528 + \u548C \u2212 \u62E8\u65F6\u9488\u548C\u5206\u9488\u3002","Use + and \u2212 to move the hands."],how_punch:["\u70B9\u4E00\u4E0B\u683C\u5B50\u5C31\u4F1A\u4EAE\uFF0C\u518D\u70B9\u4E00\u4E0B\u5C31\u706D\u3002","Tap a square to light it, tap again to put it out."],how_maze:["\u7528\u7BAD\u5934\u4E00\u6B65\u4E00\u6B65\u8D70\uFF0C\u8D70\u9519\u4E86\u53EF\u4EE5\u9000\u4E00\u6B65\u3002\u5899\u4E0D\u4F1A\u663E\u793A\u51FA\u6765\u3002","Walk with the arrows, one step at a time. You can undo a step. The walls are not shown."],how_stars:["\u7167\u822A\u7EBF\u7684\u987A\u5E8F\u70B9\u661F\u661F\u3002\u70B9\u5DF2\u7ECF\u9009\u8FC7\u7684\u661F\uFF0C\u5C31\u56DE\u5230\u90A3\u9897\u661F\u4E4B\u524D\u3002","Tap the stars in route order. Tapping a chosen star goes back to just before it."],how_valves:["\u6BCF\u4E2A\u6C14\u7F50\u7528 + \u548C \u2212 \u8C03\u5230\u6B63\u786E\u7684\u6570\u5B57\uFF0C\u4ECE 0 \u5230 9\u3002","Set every tank with + and \u2212, from 0 to 9."],how_dock:["\u7BAD\u5934\u79FB\u52A8\u98DE\u8239\uFF0C\u5706\u7BAD\u5934\u8F6C\u52A8\u3002\u6BCF\u6309\u4E00\u6B21\u79FB\u52A8\u4E00\u683C\uFF0C\u6216\u8F6C\u4E00\u4E2A\u949F\u70B9\u3002","The arrows move the ship, the round arrows turn it: one square or one hour per press."],how_map:["\u5728\u5730\u56FE\u4E0A\u70B9\u4E00\u4E2A\u8DEF\u53E3\u3002\u518D\u70B9\u522B\u7684\u8DEF\u53E3\u53EF\u4EE5\u6539\u3002","Tap a crossing on the map. Tap another one to change it."],how_pick:["\u6BCF\u4E2A\u6837\u672C\u5DE6\u53F3\u7FFB\uFF0C\u627E\u5230\u5BF9\u7684\u77FF\u77F3\u3002","Flip through the minerals for each sample."],how_drill:["\u6309\u94AE\u8BA9\u94BB\u5934\u5F80\u4E0B\u6216\u5F80\u4E0A\uFF0C\u6570\u5B57\u662F\u79BB\u5730\u9762\u51E0\u7C73\u3002","The buttons lower or raise the drill. The number is the depth in metres."],how_track:["\u6BCF\u4E2A\u9053\u5C94\u9009\u5DE6\u6216\u53F3\uFF0C\u77FF\u8F66\u4F1A\u7167\u4EAE\u8D77\u6765\u7684\u8F68\u9053\u8D70\u3002","Choose left or right at every junction. The cart follows the lit track."],how_lift:["\u6309\u987A\u5E8F\u70B9\u7F50\u7B3C\u505C\u8FC7\u7684\u5C42\u6570\u3002\u70B9\u9519\u4E86\u53EF\u4EE5\u9000\u4E00\u6B65\u3002","Tap the levels in the order the cage stopped. You can undo a step."],how_tray:["\u5148\u70B9\u4E00\u4E2A\u683C\u5B50\uFF0C\u518D\u70B9\u4E00\u9897\u5B9D\u77F3\u653E\u8FDB\u53BB\u3002","Tap a cell, then tap the gem that goes there."]},lc={what:["\u4F60\u770B\u5230\u4EC0\u4E48\uFF1F","What do you see?"],come:["\u8FC7\u6765\u6211\u8FD9\u91CC","Come to me"],mine:["\u8FD9\u4EFD\u53EA\u6709\u4F60\u80FD\u770B","This one is for you"],note:["\u6211\u8BB0\u5230\u7B14\u8BB0\u4E86","I put it in the notes"],try:["\u6211\u6765\u5F00\u9501","Let me try the lock"],repeat:["\u518D\u8BF4\u4E00\u6B21","Say that again"],wait:["\u7B49\u4E00\u4E0B","Wait"],yes:["\u5BF9","Yes"],no:["\u4E0D\u5BF9","No"]},Yi="en";function Mp(){Yi=Ae.storage.get("echo-lang")||Ae.language,document.documentElement.lang=Yi,document.title=P("title")}var Ci=()=>Yi;function yh(i){Yi=i,Ae.storage.set("echo-lang",Yi),document.documentElement.lang=Yi,document.title=P("title")}var Re=i=>i[Yi];function P(i,e={}){return(uy[i]||lc[i])[Yi==="zh"?0:1].replace(/\{(\w+)\}/g,(n,s)=>e[s])}var Fa=(i,e)=>{try{return{...e,...JSON.parse(Ae.storage.get(i))}}catch{return{...e}}},uc=(i,e)=>Ae.storage.set(i,JSON.stringify(e)),hy={music:.6,sfx:.8,voice:1,sensitivity:1,quality:"auto",calm:!1},dy={solved:0,locks:0,cleanWins:0,coop:0,daily:{},memos:[],best:{},awards:[]},cc=null;function di(){return cc||(cc=Fa("echo-settings",{...hy,calm:matchMedia("(prefers-reduced-motion: reduce)").matches})),cc}function Sp(i){Object.assign(di(),i),uc("echo-settings",cc)}var vs=()=>Fa("echo-progress",{}),bp=()=>Object.keys(Fa("echo-unsealed",{})),wp=i=>uc("echo-unsealed",{...Fa("echo-unsealed",{}),[i]:1}),Zi=()=>{let i=Fa("echo-stats",dy);return{...i,daily:{...i.daily},memos:[...i.memos],best:{...i.best},awards:[...i.awards]}},hc=[{id:"first",name:It("\u5165\u804C","Sworn in"),how:It("\u7ED3\u6389\u7B2C\u4E00\u4E2A\u6848\u5B50","Close your first case"),test:i=>i.solved>=1},{id:"clean",name:It("\u96F6\u5931\u8BEF","No blind spots"),how:It("\u4E0D\u51FA\u9519\u3001\u4E0D\u7528\u63D0\u793A\u7ED3\u6848","Close a case with no mistakes and no hints"),test:i=>i.cleanWins>=1},{id:"fast",name:It("\u5FEB\u624B","Quick eyes"),how:It("5 \u5206\u949F\u5185\u7ED3\u6389\u4E00\u4E2A\u6848\u5B50","Close a case in under 5 minutes"),test:i=>Object.values(i.best).some(e=>e<300)},{id:"team",name:It("\u642D\u6863","Partners"),how:It("\u548C\u670B\u53CB\u4E00\u8D77\u7ED3\u6848","Close a case with a friend"),test:i=>i.coop>=1},{id:"team10",name:It("\u8001\u642D\u6863","Old partners"),how:It("\u548C\u670B\u53CB\u4E00\u8D77\u7ED3 10 \u4E2A\u6848\u5B50","Close 10 cases with friends"),test:i=>i.coop>=10},{id:"locks",name:It("\u5F00\u9501\u5320","Locksmith"),how:It("\u6253\u5F00 50 \u9053\u9501","Open 50 locks"),test:i=>i.locks>=50},{id:"line",name:It("\u5377\u5B97\u5F52\u6863","Case filed"),how:It("\u5B8C\u6210\u4E00\u6761\u6545\u4E8B\u7EBF","Finish a story line"),test:(i,e)=>es.some(t=>t.levels.every(n=>e[n.id]))},{id:"story",name:It("\u56DE\u58F0\u6B62\u606F","The echo fades"),how:It("\u5B8C\u6210\u5168\u90E8\u6545\u4E8B\u7EBF","Finish every story line"),test:(i,e)=>Zn().every(t=>e[t.id])},{id:"stars",name:It("\u6EE1\u661F\u8C03\u67E5\u5458","Three-star agent"),how:It("5 \u4E2A\u6848\u5B50\u62FF\u5230\u4E09\u661F","Earn three stars on 5 cases"),test:(i,e)=>Object.values(e).filter(t=>t===3).length>=5},{id:"memo",name:It("\u542C\u89C1\u4E86","I heard that"),how:It("\u627E\u5230\u4E00\u6BB5\u9690\u85CF\u7684\u56DE\u58F0","Find a hidden echo"),test:i=>i.memos.length>=1},{id:"memos",name:It("\u5168\u90E8\u542C\u89C1","Every last word"),how:It("\u627E\u5230\u6240\u6709\u9690\u85CF\u7684\u56DE\u58F0","Find every hidden echo"),test:i=>Zn().filter(e=>e.memo).every(e=>i.memos.includes(e.id))},{id:"streak",name:It("\u6BCF\u65E5\u4E00\u6848","A case a day"),how:It("\u8FDE\u7EED 3 \u5929\u5B8C\u6210\u6BCF\u65E5\u8C1C\u6848","Solve the daily case 3 days in a row"),test:i=>Mh(i)>=3}];function Mh(i,e=Tr()){let t=new Date(`${e}T00:00:00Z`),n=()=>t.toISOString().slice(0,10);i.daily[n()]||t.setUTCDate(t.getUTCDate()-1);let s=0;for(;i.daily[n()];)s++,t.setUTCDate(t.getUTCDate()-1);return s}function Tp(i){let e=vs(),t=hc.filter(n=>!i.awards.includes(n.id)&&n.test(i,e));return i.awards.push(...t.map(n=>n.id)),uc("echo-stats",i),t}function Sh({level:i,stars:e,seconds:t,mistakes:n,hints:s,players:r,locks:a}){let o=Zi();if(i.id!=="tutorial"&&(o.solved++,o.locks+=a,!n&&!s&&o.cleanWins++,r>1&&o.coop++,o.best[i.line.id==="cold"?"cold":i.id]=Math.min(t,o.best[i.line.id==="cold"?"cold":i.id]??1/0)),i.line.id==="daily")o.daily[i.id.slice(6)]=Math.max(e,o.daily[i.id.slice(6)]||0);else if(i.line.id!=="cold"){let l=vs();l[i.id]=Math.max(e,l[i.id]||0),uc("echo-progress",l)}return Tp(o)}function bh(i){let e=Zi();return e.memos.includes(i)?[]:(e.memos.push(i),Tp(e))}var et=null,xr,Tn,Ba,Oa,wh,Rp=!1,Th=null,dc=null,Un=i=>440*2**((i-69)/12);function fy(i){let e=et.createBuffer(2,et.sampleRate*i,et.sampleRate);for(let t=0;t<2;t++){let n=e.getChannelData(t);for(let s=0;s<n.length;s++)n[s]=(Math.random()*2-1)*(1-s/n.length)**2.6}return e}function py(){if(et)return;let i=window.AudioContext||window.webkitAudioContext;if(!i)return;et=new i;let e=et.createDynamicsCompressor();e.threshold.value=-12,xr=et.createGain(),xr.connect(e).connect(et.destination),Tn=et.createGain(),Ba=et.createGain(),Tn.connect(xr),Ba.connect(xr),Oa=et.createConvolver(),Oa.buffer=fy(3.2);let t=et.createGain();t.gain.value=.55,Oa.connect(t).connect(xr),wh=et.createBuffer(1,et.sampleRate,et.sampleRate);let n=wh.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;ka(),Th&&Je.music(Th)}function ka(){if(!et)return;let i=di(),e=et.currentTime,t=Ae.settings.muteAudio||Rp||document.hidden;xr.gain.setTargetAtTime(t?0:.9,e,.05),Tn.gain.setTargetAtTime(i.music*.5,e,.1),Ba.gain.setTargetAtTime(i.sfx,e,.02)}for(let i of["pointerdown","touchend","keydown"])window.addEventListener(i,()=>{py(),et&&et.state!=="running"&&et.resume().catch(()=>{})},{passive:!0});document.addEventListener("visibilitychange",ka);Ae.onSettings(ka);function bt({freq:i,to:e,at:t=0,attack:n=.005,hold:s=0,release:r=.2,gain:a=.2,type:o="sine",bus:l=Ba,send:c=0,filter:u,detune:d=0,pan:h=0}){let f=et.currentTime+t,m=et.createOscillator();m.type=o,m.detune.value=d,m.frequency.setValueAtTime(i,f),e&&m.frequency.exponentialRampToValueAtTime(e,f+n+s+r);let y=et.createGain();y.gain.setValueAtTime(1e-4,f),y.gain.exponentialRampToValueAtTime(a,f+n),y.gain.setValueAtTime(a,f+n+s),y.gain.exponentialRampToValueAtTime(1e-4,f+n+s+r);let g=m;if(u){let p=et.createBiquadFilter();p.type="lowpass",p.frequency.value=u,g=g.connect(p)}if(g=g.connect(y),h){let p=et.createStereoPanner();p.pan.value=h,g=g.connect(p)}if(g.connect(l),c){let p=et.createGain();p.gain.value=c,g.connect(p).connect(Oa)}m.start(f),m.stop(f+n+s+r+.05)}function Nn({at:i=0,length:e=.1,gain:t=.2,freq:n=1200,q:s=.8,type:r="bandpass",sweep:a,bus:o=Ba,send:l=0,attack:c=.004}){let u=et.currentTime+i,d=et.createBufferSource();d.buffer=wh,d.loop=!0;let h=et.createBiquadFilter();h.type=r,h.Q.value=s,h.frequency.setValueAtTime(n,u),a&&h.frequency.exponentialRampToValueAtTime(a,u+e);let f=et.createGain();if(f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(t,u+c),f.gain.exponentialRampToValueAtTime(1e-4,u+e),d.connect(h).connect(f).connect(o),l){let m=et.createGain();m.gain.value=l,f.connect(m).connect(Oa)}d.start(u,Math.random()*.8),d.stop(u+e+.05)}var Ep={menu:{beat:.62,chords:[[45,52,57,60,64],[41,48,57,60,65],[43,50,55,59,64],[40,47,55,59,62]],scale:[69,71,72,76,79,81],lead:"pluck",density:.3,air:0},archive:{beat:.78,chords:[[38,45,53,57,60],[36,43,52,55,58],[34,41,50,53,57],[33,40,49,52,55]],scale:[62,65,69,70,72,77],lead:"pluck",density:.22,air:.012},station:{beat:.9,chords:[[40,47,52,59,66],[36,43,52,59,62],[38,45,54,57,64],[33,45,52,59,60]],scale:[71,74,76,78,83,86],lead:"glass",density:.24,air:.02},noir:{beat:.66,chords:[[36,46,51,55,62],[41,48,56,60,63],[38,48,53,56,60],[43,47,53,59,63]],scale:[60,63,65,66,67,70,75],lead:"keys",density:.34,bass:!0,air:.016},mine:{beat:.92,chords:[[34,46,53,58,61],[37,44,53,56,61],[32,44,51,56,60],[30,42,49,54,58]],scale:[65,68,70,73,75,77],lead:"pluck",density:.18,air:.03},sea:{beat:1,chords:[[33,45,52,55,59],[31,43,50,57,59],[36,43,52,55,62],[35,42,50,57,61]],scale:[64,67,69,71,74,79],lead:"glass",density:.2,air:.028},theatre:{beat:.5,chords:[[45,52,57,60,64],[44,52,56,59,64],[41,48,57,60,65],[40,47,56,59,62]],scale:[69,71,72,74,76,77,80],lead:"keys",density:.42,waltz:!0,air:0},snow:{beat:.84,chords:[[41,48,57,60,67],[38,45,57,60,65],[46,53,57,62,65],[36,48,55,58,64]],scale:[72,74,77,79,81,84],lead:"pluck",density:.26,air:.022}},Ap={pluck:(i,e,t)=>{bt({freq:Un(i),at:e,release:1.6,gain:.07*t,type:"triangle",filter:2400,bus:Tn,send:.5}),bt({freq:Un(i+12),at:e,release:.5,gain:.018*t,bus:Tn,send:.4})},glass:(i,e,t)=>{bt({freq:Un(i),at:e,attack:.02,release:2.8,gain:.042*t,bus:Tn,send:.9}),bt({freq:Un(i)*2.76,at:e,release:.9,gain:.008*t,bus:Tn,send:.9})},keys:(i,e,t)=>{bt({freq:Un(i),at:e,release:1.3,gain:.075*t,type:"triangle",filter:1500,bus:Tn,send:.35}),bt({freq:Un(i),at:e,release:.35,gain:.02*t,type:"square",filter:1800,bus:Tn,send:.2})}};function my(i){let e=Ep[i]||Ep.menu,t=0,n=et.currentTime+.15,s=2,r=e.waltz?6:8,a=()=>{for(;n<et.currentTime+.6;){let o=Math.max(0,n-et.currentTime),l=Math.floor(t/r),c=e.chords[l%e.chords.length],u=t%r;if(u===0){let d=r*e.beat;c.forEach((h,f)=>{for(let m of[-6,6])bt({freq:Un(h),at:o,attack:d*.32,hold:d*.3,release:d*.75,gain:f?.017:.03,type:"sawtooth",detune:m,filter:420+f*130,bus:Tn,send:.35,pan:(f%2?1:-1)*.3})}),e.air&&Nn({at:o,length:d*1.1,attack:d*.5,gain:e.air,freq:420,sweep:900,q:.5,bus:Tn})}if(e.bass&&u%2===0){let d=[c[0],c[0]+7,c[0]+12,c[0]+10][u/2];bt({freq:Un(d),at:o,release:.5,gain:.1,type:"triangle",filter:500,bus:Tn}),Nn({at:o+e.beat*.66,length:.06,gain:.012,freq:7e3,type:"highpass",bus:Tn})}e.waltz&&u%3!==0&&bt({freq:Un(c[2+u%2]),at:o,release:.35,gain:.03,type:"triangle",bus:Tn,send:.3}),Math.random()<e.density&&(s=Math.max(0,Math.min(e.scale.length-1,s+Math.floor(Math.random()*5)-2)),Ap[e.lead](e.scale[s],o,.7+Math.random()*.4),Math.random()<.28&&Ap[e.lead](e.scale[Math.max(0,s-2)],o+e.beat*.5,.55)),t++,n+=e.beat}n<et.currentTime&&(n=et.currentTime+.1)};return a(),{name:i,timer:setInterval(a,200)}}var Je={music(i){Th=i,!(!et||dc?.name===i)&&(dc&&clearInterval(dc.timer),dc=i?my(i):null)},refresh:ka,setAd(i){Rp=i,ka()},play(i,e){!et||et.state!=="running"||gy[i]?.(e)}},fc=(i,e,t=.12)=>i.forEach((n,s)=>bt({freq:Un(n),at:s*e,release:.9,gain:t,type:"triangle",send:.6})),gy={click:()=>{Nn({length:.03,gain:.12,freq:2600}),bt({freq:900,to:500,release:.04,gain:.05})},step(i){let e=i==="station"?1500:i==="noir"?1100:i==="mine"?760:480;Nn({length:.08,gain:.05+Math.random()*.02,freq:e*(.85+Math.random()*.3),q:1.2,send:.12}),bt({freq:i==="station"?170:95,to:60,release:.07,gain:.08})},paper:()=>{Nn({length:.2,gain:.14,freq:2200,sweep:5200,q:.7}),Nn({at:.09,length:.12,gain:.08,freq:4200,sweep:2600})},lens:()=>{bt({freq:520,to:1300,release:.16,gain:.09,type:"triangle",send:.5}),Nn({length:.12,gain:.05,freq:5200})},dial:()=>{Nn({length:.025,gain:.16,freq:3400,q:2})},wrong:()=>{bt({freq:150,to:92,hold:.14,release:.3,gain:.22,type:"sawtooth",filter:700}),bt({freq:157,to:95,hold:.14,release:.3,gain:.18,type:"square",filter:500})},unlock:()=>{Nn({length:.05,gain:.3,freq:1700}),bt({freq:210,to:120,release:.12,gain:.25,type:"square",filter:900}),fc([69,76,81,85],.09)},door(i){Nn({at:.25,length:1.1,attack:.2,gain:.16,freq:i==="station"?900:260,sweep:i==="station"?260:420,q:.6,send:.3}),bt({freq:62,at:1.2,to:40,release:.35,gain:.3,send:.3})},ping:()=>{bt({freq:1046,release:.5,gain:.12,send:.7}),bt({freq:1568,at:.1,release:.6,gain:.08,send:.7})},message:()=>{bt({freq:740,release:.09,gain:.1}),bt({freq:988,at:.07,release:.14,gain:.08})},hint:()=>fc([64,71,76],.12,.09),echo:()=>{fc([57,64,69,72,76],.16,.08),Nn({length:1.6,attack:.6,gain:.03,freq:900,sweep:2400,send:1})},heart:()=>{bt({freq:62,to:42,release:.16,gain:.34}),bt({freq:56,to:40,at:.24,release:.18,gain:.24})},win:()=>{fc([57,64,69,73,76,81],.13,.13),[57,61,64,69].forEach(i=>bt({freq:Un(i),at:.85,attack:.1,hold:.9,release:1.6,gain:.05,type:"sawtooth",filter:1400,send:.6}))},lose:()=>[[57,60,64],[55,58,62],[53,56,60]].forEach((i,e)=>i.forEach(t=>bt({freq:Un(t-12),at:e*.42,attack:.04,hold:.2,release:.9,gain:.08,type:"sawtooth",filter:700,send:.5}))),stamp:()=>{Nn({length:.09,gain:.5,freq:300,type:"lowpass"}),bt({freq:130,to:50,release:.13,gain:.5})},bells(i){let e=0;for(let t of i){for(let n=0;n<t;n++)bt({freq:880,at:e,attack:.002,release:.9,gain:.16,type:"triangle",send:.4}),bt({freq:880*2.76,at:e,attack:.002,release:.35,gain:.05,send:.3}),e+=.34;e+=.75}},morse(i){let e=0,t=.09;for(let n of i){for(let s of n){let r=s==="\xB7"?t:t*3;bt({freq:660,at:e,attack:.006,hold:r-.012,release:.012,gain:.16}),e+=r+t}e+=t*5}}};var pc={red:"#e5483f",blue:"#3c7be0",yellow:"#e9b628",green:"#3fa563",white:"#fbfbf5",purple:"#9455c9"},za="#1b1e3c",_y={red:["#e2604a","#a8322c"],blue:["#4b9be8","#2456a8"],yellow:["#f1c84b","#b8862a"]};function mc(i){let[e,t]=i.split("-"),[n,s]=_y[e],r={fill:"none",stroke:"#e6dcc0","stroke-width":5};return $("svg",{viewBox:"0 0 80 64",class:"planet","aria-hidden":"true"},t==="ring"&&$("path",{d:"M6 40A36 11 -14 0 1 74 24",...r}),$("circle",{cx:40,cy:32,r:23,fill:n}),$("path",{d:"M40 55A23 23 0 0 0 54 14A28 28 0 0 1 40 55Z",fill:s,opacity:.55}),t==="bands"&&[["M20 22Q40 28 60 22",5],["M17 33Q40 39 63 33",7],["M21 45Q40 50 59 45",4]].map(([a,o])=>$("path",{d:a,stroke:s,"stroke-width":o,fill:"none"})),t==="spots"&&[[31,24,5.5],[48,30,7],[35,42,6.5],[50,45,3.5],[40,15,3]].map(([a,o,l])=>$("circle",{cx:a,cy:o,r:l,fill:s})),t==="ring"&&$("path",{d:"M6 40A36 11 -14 0 0 74 24",...r}))}function gc({cols:i,rows:e,sky:t,route:n=[],onpick:s}){let a=l=>[30+l.c*56+28,24+l.r*56+28],o=[];for(let l=0;l<i;l++)o.push($("text",{x:30+l*56+28,y:16,class:"skynum","text-anchor":"middle"},String(l+1)));for(let l=0;l<e;l++)o.push($("text",{x:14,y:24+l*56+33,class:"skynum","text-anchor":"middle"},String(l+1)));for(let l=0;l<=i;l++)o.push($("path",{d:`M${30+l*56} 24v${e*56}`,class:"skygrid"}));for(let l=0;l<=e;l++)o.push($("path",{d:`M30 ${24+l*56}h${i*56}`,class:"skygrid"}));return $("svg",{viewBox:`0 0 ${i*56+38} ${e*56+32}`,class:"sky"},$("rect",{x:30,y:24,width:i*56,height:e*56,class:"skyback"}),o,n.length>1&&$("path",{d:`M${n.map(l=>a(l).join(" ")).join("L")}`,class:"skyroute"}),t.map(l=>{let[c,u]=a(l),d=n.indexOf(l),h=7+l.bright*2;return $("g",{class:`star ${d>=0?"on":""}`,"data-star":l.id,onclick:s&&(()=>s(l))},s&&$("rect",{x:c-28,y:u-28,width:56,height:56,fill:"transparent"}),$("path",{d:`M${c} ${u-h}L${c+h*.28} ${u-h*.28}L${c+h} ${u}L${c+h*.28} ${u+h*.28}L${c} ${u+h}L${c-h*.28} ${u+h*.28}L${c-h} ${u}L${c-h*.28} ${u-h*.28}Z`}),d>=0&&[$("circle",{cx:c+15,cy:u-15,r:10,class:"skytag"}),$("text",{x:c+15,y:u-10,"text-anchor":"middle",class:"skytagnum"},String(d+1))],l.name&&$("text",{x:c,y:u+25,"text-anchor":"middle",class:"starname"},l.name))}))}function Cp({axis:i,v:e}){let s=[];for(let o=-5;o<=5;o++)s.push($("path",{d:i==="x"?`M${143+o*26} 14V272`:`M14 ${143+o*26}H272`,class:o?"thin":"axis"}),o!==0&&$("text",i==="x"?{x:143+o*26,y:268,"text-anchor":"middle",class:"tick"}:{x:20,y:143+o*26+4,class:"tick"},String(Math.abs(o))));let[r,a]=i==="x"?[143+e*26,143]:[143,143-e*26];return $("svg",{viewBox:"0 0 286 286",class:"cam"},$("rect",{x:1,y:1,width:284,height:284,rx:10,class:"camback"}),s,_c(r,a,22,null))}function _c(i,e,t,n){let s=n*Math.PI/6;return $("g",null,$("circle",{cx:i,cy:e,r:t,fill:"#c9d3dc",stroke:za,"stroke-width":t/9}),$("circle",{cx:i,cy:e,r:t*.62,fill:"#33415c",stroke:za,"stroke-width":t/14}),[0,1,2,3].map(r=>$("path",{d:`M${i} ${e-t*.62}V${e-t*.86}`,stroke:"#6d7a90","stroke-width":t/7,transform:`rotate(${r*90+45} ${i} ${e})`})),n!==null&&$("path",{d:`M${i+Math.sin(s)*t*.5} ${e-Math.cos(s)*t*.5}L${i+Math.sin(s)*t*1.18} ${e-Math.cos(s)*t*1.18}`,stroke:"#ff3b2f","stroke-width":t/4,"stroke-linecap":"round"}))}function Ip(i){let e=[];for(let t=1;t<=12;t++){let n=t*Math.PI/6;e.push($("text",{x:110+Math.sin(n)*94,y:116-Math.cos(n)*94,"text-anchor":"middle",class:"hour"},String(t)))}return $("svg",{viewBox:"0 0 220 220",class:"portdial"},e,_c(110,110,62,i))}var xy=[0,90,180,270];function xc({size:i,marks:e=[],start:t,rows:n=[0,i-1],picked:s,onpick:r}){let o=f=>48+f*62,l=o(i-1),c=f=>f>=n[0]&&f<=n[1],u=[];for(let f=0;f<i-1;f++)for(let m=0;m<i-1;m++)(c(f)||c(f+1))&&u.push($("rect",{x:o(m)+11,y:o(f)+11,width:40,height:40,rx:3,class:`block b${(f*3+m*5)%4}`}));for(let f=0;f<i;f++)u.push($("text",{x:o(f),y:20,"text-anchor":"middle",class:"hour"},String(f+1)),$("text",{x:14,y:o(f)+6,"text-anchor":"middle",class:c(f)?"hour":"hour gone"},"ABCDE"[f]));let d=o(n[0]),h=o(n[1]);return $("svg",{viewBox:`0 0 ${l+48} ${l+40}`,class:"city"},$("rect",{x:28,y:d-20,width:l-8,height:h-d+40,rx:4,class:"ground"}),u,e.map(f=>$("g",{class:"shop"},$("circle",{cx:o(f.c),cy:o(f.r),r:6}),$("text",{x:o(f.c),y:o(f.r)-11,"text-anchor":"middle"},f.label))),t&&$("path",{d:"M0 -17L12 12L0 5L-12 12Z",class:"thief",transform:`translate(${o(t.c)} ${o(t.r)}) rotate(${xy[t.dir]})`}),r&&Array.from({length:i*i},(f,m)=>{let y=Math.floor(m/i),g=m%i,p=s&&s.r===y&&s.c===g;return $("g",{class:`crossing ${p?"on":""}`,"data-cell":`${y},${g}`,onclick:()=>r({r:y,c:g})},$("circle",{cx:o(g),cy:o(y),r:28,fill:"transparent"}),$("circle",{cx:o(g),cy:o(y),r:p?15:9,class:"dot"}))}),r?null:$("g",{class:"compass",transform:`translate(${l+34} ${d})`},$("path",{d:"M0 -14L6 4H-6Z"}),$("text",{y:20,"text-anchor":"middle"},"N")))}var vr=(i,e)=>`rgb(${[1,3,5].map(t=>Math.max(0,Math.min(255,Math.round(parseInt(i.slice(t,t+2),16)*e)))).join(",")})`;function vc(i,e={}){return $("svg",{viewBox:"0 0 60 50",class:"rock","aria-hidden":"true",...e},Pp(i))}var Pp=i=>[$("path",{d:"M6 34L14 12L32 4L50 14L56 34L42 47H16Z",fill:i}),$("path",{d:"M14 12L32 4L30 20Z",fill:vr(i,1.25)}),$("path",{d:"M32 4L50 14L30 20Z",fill:vr(i,1.1)}),$("path",{d:"M50 14L56 34L38 32L30 20Z",fill:vr(i,.86)}),$("path",{d:"M56 34L42 47L38 32Z",fill:vr(i,.68)}),$("path",{d:"M38 32L42 47H16L20 33Z",fill:vr(i,.76)}),$("path",{d:"M6 34L14 12L30 20L20 33Z",fill:vr(i,.98)}),$("path",{d:"M6 34L14 12L32 4L50 14L56 34L42 47H16Z",fill:"none",stroke:za,"stroke-width":1.6})],vy={coal:"#33343c",iron:"#8b8f99",copper:"#c9743e",silver:"#dfe4ea",gold:"#f0bd2e"},Eh=(i,e,t,n)=>$("g",{transform:`translate(${e} ${t}) scale(${n/60})`},Pp(vy[i]));function Lp({left:i,right:e,kg:t}){let n=[...e.flatMap(a=>Array(a.count).fill(a.ore)),...t?["kg"]:[]],s=34,r=236-n.length*s/2;return $("svg",{viewBox:"0 0 330 132",class:"balance"},$("path",{d:"M165 22V112M130 118H200",class:"beam"}),$("path",{d:"M86 34H244",class:"beam"}),$("circle",{cx:165,cy:34,r:7,class:"pin"}),[86,244].map(a=>[$("path",{d:`M${a} 34L${a-40} 88M${a} 34L${a+40} 88`,class:"string"}),$("path",{d:`M${a-62} 88H${a+62}Q${a+50} 104 ${a} 104T${a-62} 88Z`,class:"pan"})]),Eh(i,64,50,46),n.map((a,o)=>a==="kg"?$("g",null,$("path",{d:`M${r+o*s+13} 58h12v7h7l4 23h-34l4 -23h7Z`,class:"weight"}),$("text",{x:r+o*s+19,y:84,"text-anchor":"middle",class:"kg"},String(t))):Eh(a,r+o*s,58,36)))}function Dp(i){let e=i.flatMap(t=>Array(t.count).fill(t.ore));return $("svg",{viewBox:"0 0 250 120",class:"wagon"},e.map((t,n)=>Eh(t,34+n%3*58+(n>2?24:0),n>2?4:28,60)),$("path",{d:"M18 58H232L214 100H36Z",class:"tub"}),$("path",{d:"M14 54H236V63H14Z",class:"rim"}),[70,180].map(t=>[$("circle",{cx:t,cy:104,r:13,class:"wheel"}),$("circle",{cx:t,cy:104,r:4,class:"hub"})]))}var yy={soil:"#7a5a3a",sand:"#d9b878",shale:"#7c8a94",lime:"#d8d4c2",coal:"#2b2b30",basalt:"#4a4f5a",granite:"#b98d86"};function Ha(i,e,t,n,s){let r=[],a=(o,l,c=1.6)=>r.push($("path",{d:o,stroke:l,"stroke-width":c,fill:"none","stroke-linecap":"round"}));for(let o=0;o*12+7<s;o++){let l=t+7+o*12;for(let c=0;c*16+8<n-4;c++){let u=e+8+c*16+(o%2?6:0);u>e+n-7||(i==="soil"&&a(`M${u} ${l}l3 -3`,"#4e3822",2.4),i==="sand"&&a(`M${u} ${l}h.1M${u+7} ${l+4}h.1`,"#8d6c34",2.6),i==="shale"&&a(`M${u-3} ${l}h10`,"#48535c"),i==="lime"&&a(`M${u-6} ${l+5}h16v-11`,"#8f8a72",1.3),i==="coal"&&a(`M${u} ${l}l4 2`,"#6b6b78",1.4),i==="basalt"&&a(`M${u} ${l-5}v11`,"#23262e",2),i==="granite"&&a(`M${u-3} ${l}h6M${u} ${l-3}v6`,"#6d4a45"))}}return $("g",null,$("rect",{x:e,y:t,width:n,height:s,fill:yy[i]}),r,$("rect",{x:e,y:t,width:n,height:s,fill:"none",stroke:za,"stroke-width":2}))}var Np=i=>$("svg",{viewBox:"0 0 72 34",class:"swatch","aria-hidden":"true"},Ha(i,1,1,70,32)),My={ruby:["#e2304a","M18 6H42L54 20V34L42 48H18L6 34V20Z","M20 16H40L46 24V31L40 39H20L14 31V24Z"],sapphire:["#2f62d8","M30 4C48 4 55 15 55 27S48 50 30 50S5 39 5 27S12 4 30 4Z","M30 15C41 15 45 21 45 27S41 39 30 39S15 33 15 27S19 15 30 15Z"],emerald:["#1fa567","M12 5H48L54 12V42L48 49H12L6 42V12Z","M19 14H41L45 18V36L41 40H19L15 36V18Z"],topaz:["#f0b323","M30 3C38 14 52 24 52 35C52 45 42 51 30 51S8 45 8 35C8 24 22 14 30 3Z","M30 19C35 25 42 30 42 36C42 41 37 43 30 43S18 41 18 36C18 30 25 25 30 19Z"],amethyst:["#8c4bd0","M30 3L54 16V38L30 51L6 38V16Z","M30 14L44 21.5V32.500L30 40L16 32.500V21.5Z"],diamond:["#cfeaf5","M14 9H46L57 22L30 50L3 22Z","M20 9L16 22L30 50L44 22L40 9M3 22H57"]};function Ah(i){let[e,t,n]=My[i];return $("svg",{viewBox:"0 0 60 54",class:"gem","aria-hidden":"true"},$("path",{d:t,fill:e}),$("path",{d:n,fill:i==="diamond"?"none":"rgba(255,255,255,.28)",stroke:i==="diamond"?"#7fb3c8":"rgba(255,255,255,.5)","stroke-width":1.6}),$("path",{d:t,fill:"none",stroke:za,"stroke-width":2,"stroke-linejoin":"round"}))}function Up(i){let e=t=>46+t*76;return $("svg",{viewBox:"0 0 370 130",class:"track"},$("path",{d:"M8 65H352",class:"bed"}),i.map((t,n)=>$("g",null,$("path",{d:`M${e(n)} 65C${e(n)+22} 65 ${e(n)+24} 22 ${e(n)+50} 22`,class:t==="L"?"rail on":"rail"}),$("path",{d:`M${e(n)} 65C${e(n)+22} 65 ${e(n)+24} 108 ${e(n)+50} 108`,class:t==="R"?"rail on":"rail"}),$("circle",{cx:e(n),cy:65,r:12,class:"node"}),$("text",{x:e(n),y:71,"text-anchor":"middle",class:"nodenum"},String(n+1)))))}var Rh=i=>$("svg",{viewBox:`0 0 ${i*26} 28`,class:"bells",style:`width:${i*26}px`,"aria-hidden":"true"},Array.from({length:i},(e,t)=>$("path",{d:`M${t*26+13} 3C${t*26+21} 4 ${t*26+20} 15 ${t*26+24} 20H${t*26+2}C${t*26+6} 15 ${t*26+5} 4 ${t*26+13} 3ZM${t*26+10} 22h6l-3 4Z`,class:"bell"})));var Op=i=>Re(jh.find(e=>e.id===i)),Ch=i=>_("span",{class:"bulb"},_("i",{style:`background:${pc[i]}`}),_("b",null,Op(i)));function Sy(i,e,t=300,n=26,s=130){let r=`M0 ${s}`,a=160;for(let o=0;o<=a;o++){let l=o/a*t,c=s-Math.sin(o/a*Math.PI*2*e)*i*n;r+=`L${l.toFixed(1)} ${c.toFixed(1)}`}return r}function Ih(i,e,t){let n=[];for(let s=-4;s<=4;s++)n.push($("path",{d:`M0 ${130+s*26}H300`,class:s?"thin":"axis"}),s?$("text",{x:4,y:130-s*26-3,class:"tick"},String(Math.abs(s))):null);for(let s=0;s<=300;s+=30)n.push($("path",{d:`M${s} 14V246`,class:"thin"}));return $("svg",{viewBox:"0 0 300 260",class:"scope",role:"img","aria-label":t||""},n,$("path",{d:Sy(i,e),class:"trace"}))}function Ph(i){let e=[];for(let n=0;n<60;n++){let s=n*Math.PI/30,r=n%5?86:78;e.push($("path",{d:`M${100+Math.sin(s)*r} ${100-Math.cos(s)*r}L${100+Math.sin(s)*90} ${100-Math.cos(s)*90}`,class:n%5?"thin":"axis"}))}for(let n=1;n<=12;n++){let s=n*Math.PI/6;e.push($("text",{x:100+Math.sin(s)*65,y:106-Math.cos(s)*65,"text-anchor":"middle",class:"hour"},String(n)))}let t=(n,s,r)=>$("path",{d:`M100 ${100+s*.18}V${100-s}`,class:r,transform:`rotate(${n} 100 100)`});return $("svg",{viewBox:"0 0 200 200",class:"clock"},$("circle",{cx:100,cy:100,r:95,class:"face"}),e,t(i/2,44,"hand short"),t(i%60*6,70,"hand long"),$("circle",{cx:100,cy:100,r:5,class:"pin"}))}function by({id:i,v:e}){let[t,n,s,r]=e,a=Number(i),o=["#e8b894","#c98d64","#f0c9a8","#a56a45","#dba57e","#8c5a3c"][a%6],l=["#3b2a22","#6b4a2c","#23232b","#8d8a86","#523026","#2b2b2b"][a*5%6],c=["#394073","#5b6b52","#70405a","#49606e","#7a5a3a","#4a4a55"][a*7%6],u=[$("rect",{width:120,height:140,fill:"#bccbb9"}),[30,55,80,105].map(h=>$("path",{d:`M0 ${h}H120`,stroke:"#a3b5a0"})),$("path",{d:"M12 140C14 108 38 102 60 102S106 108 108 140Z",fill:c}),$("rect",{x:50,y:86,width:20,height:22,fill:o}),$("ellipse",{cx:60,cy:66,rx:25,ry:31,fill:o}),$("path",{d:"M35 62C32 34 46 28 60 28S88 34 85 62C82 46 74 42 60 42S38 46 35 62Z",fill:l}),s===2&&$("path",{d:"M35 68C36 104 50 108 60 108S84 104 85 68C80 80 74 80 60 80S40 80 35 68Z",fill:l}),$("path",{d:s===2?"M52 88H68":"M51 85Q60 90 69 85",stroke:"#7d3b34","stroke-width":3,fill:"none","stroke-linecap":"round"}),s===1&&$("path",{d:"M60 77C54 73 46 76 42 82C50 84 56 83 60 80C64 83 70 84 78 82C74 76 66 73 60 77Z",fill:l}),$("path",{d:"M60 62V74",stroke:"rgba(0,0,0,.25)","stroke-width":3,"stroke-linecap":"round"}),$("circle",{cx:50,cy:62,r:2.6,fill:"#1f2247"}),$("circle",{cx:70,cy:62,r:2.6,fill:"#1f2247"}),n===1&&[50,70].map(h=>$("circle",{cx:h,cy:62,r:8.5,fill:"rgba(255,255,255,.35)",stroke:"#1f2247","stroke-width":2.6})),n===2&&[41,62].map(h=>$("rect",{x:h,y:55,width:17,height:13,fill:"rgba(255,255,255,.35)",stroke:"#1f2247","stroke-width":2.8})),n>0&&$("path",{d:"M58 61H62",stroke:"#1f2247","stroke-width":2.6}),t===1&&[$("path",{d:"M24 42Q60 32 96 42Q60 50 24 42Z",fill:"#2a2438"}),$("path",{d:"M38 40C38 14 46 12 60 14S82 14 82 40Q60 34 38 40Z",fill:"#2a2438"}),$("path",{d:"M38 38Q60 32 82 38V32Q60 26 38 32Z",fill:"#b98a45"})],t===2&&[$("path",{d:"M33 46C32 18 46 12 60 12S88 18 87 46Z",fill:"#b8433c"}),$("rect",{x:31,y:40,width:58,height:10,rx:4,fill:"#e2e6d4"}),$("circle",{cx:60,cy:11,r:6,fill:"#e2e6d4"})],r===0&&$("path",{d:"M54 106H66L63 114L68 136L60 140L52 136L57 114Z",fill:"#a8322c"}),r===1&&$("path",{d:"M60 113L44 105V121ZM60 113L76 105V121Z",fill:"#1f2247",stroke:"#e2e6d4","stroke-width":1.5}),r===2&&[$("path",{d:"M34 100Q60 116 86 100V113Q60 128 34 113Z",fill:"#d99a2b"}),$("path",{d:"M70 114L82 111L86 140H72Z",fill:"#c48720"})]],d=ed.map((h,f)=>Re({zh:h.values[e[f]][0],en:h.values[e[f]][1]})).join(", ");return _("figure",{class:"mug"},$("svg",{viewBox:"0 0 120 140",role:"img","aria-label":d},u),_("figcaption",null,i))}function wy({size:i,kind:e,walls:t,rows:n}){let r=[];for(let o=0;o<i;o++){for(let l=0;l<i;l++){let c=o>=n[0]&&o<=n[1];r.push($("rect",{x:26+l*50,y:26+o*50,width:50,height:50,class:c?"cell":"cell torn"}))}r.push($("text",{x:13,y:26+o*50+31,"text-anchor":"middle",class:"hour"},"ABCDE"[o]),$("text",{x:26+o*50+25,y:19,"text-anchor":"middle",class:"hour"},String(o+1)))}let a=t.map(([o,l])=>$("path",{d:e==="v"?`M${26+(l+1)*50} ${26+o*50}v50`:`M${26+l*50} ${26+(o+1)*50}h50`,class:"wall"}));return $("svg",{viewBox:`0 0 ${i*50+36} ${i*50+36}`,class:"maze"},r,a)}var Fp=i=>_("span",{class:"morse"},[...i].map(e=>_("i",{class:e==="\xB7"?"dot-s":"dash"}))),Bp=i=>_("ul",{class:"notes"},i.map(e=>_("li",null,Re(e))));function Ty({r:i,books:e}){return $("svg",{viewBox:`0 0 ${e.length*52+26} 150`,class:"books"},$("rect",{x:0,y:0,width:e.length*52+26,height:150,class:"case"}),e.map((n,s)=>{let r=14+n.tall*5,a=13+s*52,o=n.color==="white"||n.color==="yellow";return $("g",null,$("rect",{x:a+2,y:r,width:47,height:132-r,rx:3,fill:pc[n.color]}),$("path",{d:`M${a+2} ${r+13}h47M${a+2} ${r+19}h47`,class:o?"band ink":"band"}),$("rect",{x:a+6,y:84,width:39,height:24,class:"label"}),$("text",{x:a+52/2-.5,y:102,"text-anchor":"middle",class:"spine"},n.code))}),$("rect",{x:0,y:132,width:e.length*52+26,height:18,class:"plank"}),$("text",{x:13,y:146,class:"plankname"},P(["shelfTop","shelfMid","shelfLow"][i])))}var Ey={white:"#f7f7f2",black:"#222228",rust:"#a2482f",gold:"#e2b21f",lead:"#7f8894",green:"#8fd0a4",dark:"#39483a",blue:"#7db4ea"},kp=i=>$("svg",{viewBox:"0 0 90 34",class:"streak","aria-hidden":"true"},$("rect",{x:1,y:1,width:88,height:32,rx:4,fill:"#e9ebf2",stroke:"#1b1e3c","stroke-width":1.5}),$("path",{d:"M12 22C28 10 52 26 78 12",stroke:Ey[i],"stroke-width":8,"stroke-linecap":"round",fill:"none"})),zp=i=>$("svg",{viewBox:"0 0 40 36",class:"magnet","aria-hidden":"true"},$("path",{d:"M8 5V18A12 12 0 0 0 32 18V5",stroke:"#d5402f","stroke-width":8,fill:"none"}),$("path",{d:"M8 3v6M32 3v6",stroke:"#e9ebf2","stroke-width":8}),i?null:$("path",{d:"M4 34L36 2",stroke:"#1b1e3c","stroke-width":4})),Ay={streak:({v:i,l:e})=>[kp(i),_("span",null,Re(e))],hard:({l:i})=>[_("span",null,Re(i))],shine:({l:i})=>[_("span",null,Re(i))],magnet:({v:i,l:e})=>[zp(i),_("span",null,Re(e))]},Ry=i=>typeof i=="string"?_("em",null,i):_("b",{class:"gas"},i.gas),Cy=({title:i,head:e,lines:t,art:n})=>_("section",null,_("h3",null,Re(i)),e&&n?.k!=="board"?_("p",{class:"small"},Re(e)):null,n?Hp[n.k](n):Bp(t)),Hp={plate:({items:i})=>_("div",{class:"plate"},i.map(e=>_("span",null,e))),table:({rows:i})=>_("div",{class:"pairs"},i.map(([e,t])=>_("div",null,_("span",{class:"sym"},e),_("b",null,t)))),lamps:({items:i})=>_("div",{class:"lamps"},i.map(Ch)),colorfacts:({rows:i})=>_("div",{class:"facts"},i.map(e=>_("div",null,Ch(e.c),_("em",null,"="),e.ref?[Ch(e.ref),_("em",null,`${e.d<0?"\u2212":"+"} ${Math.abs(e.d)}`)]:_("em",null,String(e.v))))),tiles:({text:i,list:e,note:t})=>_("div",null,_("div",{class:"tiles"},(e||[...i]).map(n=>_("span",null,n))),t?_("p",{class:"small"},Re(t)):null),big:({rows:i})=>_("div",{class:"bigtext"},i.map(e=>_("p",null,Re(e)))),alphabet:({note:i})=>_("div",null,_("div",{class:"tiles tight"},[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(e=>_("span",null,e))),_("p",{class:"small"},Re(i))),switchmap:({target:i,rows:e})=>_("div",null,i&&_("div",{class:"goal"},_("p",null,P("lampGoal")),_("div",{class:"lampline"},[1,2,3,4,5].map(t=>_("i",{class:i.includes(t)?"on":""},String(t)))),_("p",{class:"small"},P("lampStart"))),e.map(t=>_("div",{class:"swrow"},_("b",null,t.sw),_("span",null,P("flips")),_("div",{class:"lampline"},[1,2,3,4,5].map(n=>_("i",{class:t.lamps.includes(n)?"hit":""},t.lamps.includes(n)?String(n):"")))))),morse:({code:i})=>_("div",null,_("div",{class:"tape"},i.map(Fp)),_("button",{onclick:()=>Je.play("morse",i)},P("playSignal"))),codes:({rows:i})=>_("div",{class:"pairs codes"},i.map(([e,t])=>_("div",null,_("b",null,e),Fp(t)))),board:({rows:i})=>_("table",{class:"board"},_("tr",null,_("th"),[1,2,3,4,5].map(e=>_("th",null,String(e)))),i.map(e=>_("tr",null,_("th",null,e.r),e.cells.map(t=>_("td",null,t))))),formula:({rows:i})=>_("ol",{class:"formula"},i.map(e=>_("li",{value:e.n,"data-n":e.n},e.s))),wires:({items:i})=>$("svg",{viewBox:"0 0 320 210",class:"wiring"},$("rect",{x:2,y:2,width:316,height:206,rx:6,class:"boxback"}),i.map((e,t)=>{if(!e)return null;let n=28+t*38,s=`M44 ${n}C110 ${n+(t%2?22:-18)} 190 ${n+(t%2?-20:20)} 224 ${n}`;return[$("path",{d:s,stroke:"#0d0f22","stroke-width":13,fill:"none"}),$("path",{d:s,stroke:pc[e],"stroke-width":8,fill:"none"}),$("text",{x:24,y:n+7,"text-anchor":"middle",class:"wnum"},String(t+1)),$("text",{x:238,y:n+7,class:"wname"},Op(e))]})),files:({people:i})=>_("div",{class:"files"},i.map(e=>_("div",null,_("b",null,Re(e.name)),_("dl",null,e.facts.map(([t,n])=>[_("dt",null,Re(t)),_("dd",null,Re(n))]))))),faces:({faces:i})=>_("div",{class:"mugs"},i.map(by)),maze:wy,wave:({h:i,p:e})=>Ih(i,e),clock:({m:i})=>_("div",{class:"photo"},Ph(i)),punch:({holes:i,rows:e})=>_("table",{class:"board punch"},_("tr",null,_("th"),[1,2,3,4].map(t=>_("th",null,String(t)))),e.map(t=>_("tr",null,_("th",null,"ABCD"[t]),[0,1,2,3].map(n=>_("td",{class:i.includes(t*4+n)?"hole":""}))))),stack:({parts:i})=>_("div",{class:"parts"},i.map(Cy)),shelf:({shelves:i})=>_("div",{class:"shelves"},i.map(Ty)),cards:({rows:i,look:e})=>_("div",{class:`cards ${e}`},i.map(t=>_("div",null,_("b",null,Re(t.top)),t.items.length?_("ul",null,t.items.map(n=>_("li",null,Re(n)))):_("p",null,P("nobody"))))),planets:({rows:i})=>_("div",{class:"planets"},i.map(e=>_("figure",null,mc(e.id),_("figcaption",null,Re(e.name))))),stars:({cols:i,rows:e,sky:t})=>gc({cols:i,rows:e,sky:t.map(n=>({...n,name:n.name&&Re(n.name)}))}),gas:({rows:i})=>_("div",{class:"facts"},i.map(e=>_("div",null,e.map(Ry)))),camera:Cp,port:({hour:i})=>Ip(i),streets:i=>xc({...i,marks:i.marks.map(e=>({...e,label:Re(e.name).replace(/^the /,"")}))}),samples:({rows:i})=>_("div",{class:"samples"},i.map(e=>_("div",null,_("b",null,P("sample",{n:e.id})),_("ul",null,e.tests.map(t=>_("li",null,Ay[t.k](t))))))),minerals:({rows:i})=>_("div",{class:"minerals"},i.map(e=>_("div",null,vc(e.color),_("div",null,_("b",null,Re(e)),_("p",null,P("hardness",{n:e.hard})," \xB7 ",Re(e.shine)),_("p",{class:"line"},kp(e.streak.id),_("span",null,Re(e.streak))),_("p",{class:"line"},zp(e.magnet),_("span",null,Re(e.pull))))))),scales:({rows:i})=>_("div",{class:"scales"},i.map(e=>e.wagon?_("figure",null,_("figcaption",null,P("wagon",{n:e.wagon})),Dp(e.load)):_("figure",null,Lp(e),_("figcaption",{class:"keys-ore"},[e.left,...e.right.map(t=>t.ore)].map(t=>_("span",{class:`ore-${t}`},P(`ore_${t}`))))))),strata:({layers:i})=>$("svg",{viewBox:`0 0 300 ${i.length*46+8}`,class:"column"},i.map((e,t)=>[Ha(e.id,10,4+t*46,130,46),$("text",{x:156,y:33+t*46,class:"wname"},Re(e))])),layers:({rows:i})=>_("div",{class:"pairs layers"},i.map(e=>_("div",null,Np(e.id),_("span",null,Re(e)),_("b",null,P("metres",{n:e.m}))))),ticket:({rows:i})=>_("dl",{class:"ticket"},i.map(e=>[_("dt",null,Re(e.tag)),_("dd",null,Re(e.v))])),bells:({rings:i})=>_("div",null,_("ol",{class:"rings"},i.map(e=>_("li",null,Rh(e)))),_("button",{onclick:()=>Je.play("bells",i)},P("playSignal"))),bellcode:({rows:i})=>_("div",{class:"facts"},i.map(e=>_("div",null,Rh(e.r),_("em",null,"="),_("span",null,`${e.m>0?"\u2193":"\u2191"} ${Re(e.say)}`))))};function yc(i){let e=i.art?Hp[i.art.k](i.art):Bp(i.lines);return _("div",{class:"sheet","data-art":i.art?.k||"lines"},i.head&&i.art?.k!=="board"?_("p",{class:"sheethead"},Re(i.head)):null,e,i.art?_("p",{class:"sr"},Re(i.body)):null)}function Gp(i){let e=_("canvas",{width:960,height:420,class:"scramble","aria-hidden":"true"}),t=e.getContext("2d");t.fillStyle="#dbe5d5",t.fillRect(0,0,960,420),t.globalCompositeOperation="multiply";let n="\u25B3\u25A1\u25CB\u25C7\u2606\u271A\u263EABCDEFGHKMNRSTXZ0123456789\u53E3\u65E5\u76EE\u7530\u4E2D\u56DE\u4E95\u4E94\u738B",s=[["#ff8d80",210],["#7fdcea",210],["#ffd97a",140],[i,150]];for(let[r,a]of s){t.fillStyle=r;for(let o=0;o<a;o++)t.save(),t.translate(Math.random()*960,30+Math.floor(Math.random()*7)*60+Math.random()*12),t.rotate((Math.random()-.5)*.5),t.font=`700 ${34+Math.random()*26}px system-ui, sans-serif`,t.fillText(n[Math.floor(Math.random()*n.length)],-20,14),t.restore()}return e}var jt=()=>Je.play("dial");function Vp({kind:i,length:e}){let t=Array(e).fill(""),n=0,s=_("div",{class:"cells"}),r=()=>s.replaceChildren(...t.map((u,d)=>_("button",{class:"cell",type:"button","aria-current":d===n?"true":null,onclick:()=>{n=d,r()}},u||" "))),a=u=>{jt(),t[n]=u,n=Math.min(e-1,n+1),r()},o=()=>{jt(),t[n]||(n=Math.max(0,n-1)),t[n]="",r()},l=i==="digits"?[..."1234567890"]:[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];r();let c=i==="digits"?/^[0-9]$/:/^[a-z]$/i;return{el:_("div",null,s,_("div",{class:`keys ${i}`},l.map(u=>_("button",{type:"button",onclick:()=>a(u)},u)),_("button",{type:"button",class:"del","aria-label":P("erase"),onclick:o},"\u232B"))),read:()=>t.join(""),full:()=>t.every(Boolean),key(u){if(c.test(u.key)&&!u.ctrlKey&&!u.metaKey)a(u.key.toUpperCase());else if(u.key==="Backspace")o();else if(u.key==="ArrowLeft")n=Math.max(0,n-1),r();else if(u.key==="ArrowRight")n=Math.min(e-1,n+1),r();else return!1;return!0}}}function Iy(){let i=[0,0,0,0,0];return{el:_("div",{class:"switches"},i.map((e,t)=>_("button",{type:"button",class:"switch","aria-pressed":"false",onclick:n=>{jt(),i[t]^=1,n.currentTarget.setAttribute("aria-pressed",String(!!i[t]))}},_("i"),_("b",null,"ABCDE"[t])))),read:()=>i.join(""),full:()=>i.some(Boolean)}}function Py({items:i,look:e}){let t=o=>e==="planets"?[mc(o.id),_("span",null,Re(o))]:Re(o),n=[],s=_("ol",{class:"slots"}),r=_("div",{class:"row wrap"}),a=()=>{s.replaceChildren(...i.map((o,l)=>_("li",null,n[l]?_("button",{type:"button",onclick:()=>{jt(),n.splice(l,1),a()}},t(n[l])):_("span",null," ")))),r.replaceChildren(...i.filter(o=>!n.includes(o)).map(o=>_("button",{type:"button",onclick:()=>{jt(),n.push(o),a()}},t(o))))};return a(),{el:_("div",{class:e||null},s,r),read:()=>n.map(o=>o.id).join(","),full:()=>n.length===i.length}}function Ly({options:i,look:e}){let t="",n=_("div",{class:`choices ${e||""}`},i.map((s,r)=>_("button",{type:"button","aria-pressed":"false",onclick:a=>{jt(),t=s.id,[...n.children].forEach(o=>o.setAttribute("aria-pressed",String(o===a.currentTarget)))}},e==="wires"?[_("span",{class:"wire",style:`--bend:${r%2?1:-1}`}),_("b",null,Re(s))]:e==="numbers"?_("b",null,s.id):Re(s))));return{el:n,read:()=>t,full:()=>!!t}}function Ga(i,e,t){return _("div",{class:"stepper"},_("span",null,i),_("button",{type:"button","aria-label":`${i} \u2212`,onclick:()=>{jt(),t(-1)}},"\u2212"),_("button",{type:"button","aria-label":`${i} +`,onclick:()=>{jt(),t(1)}},"+"))}function Dy({channels:i=2}){let e=Array.from({length:i},()=>({h:1,p:1})),t=(s,r)=>Math.max(1,Math.min(r,s));return{el:_("div",{class:"tuner"},e.map((s,r)=>{let a=_("div"),o=()=>a.replaceChildren(Ih(s.h,s.p));return o(),_("div",null,_("h3",null,P("channel",{n:"ABC"[r]})),a,Ga(P("peakHeight"),()=>s.h,l=>{s.h=t(s.h+l,4),o()}),Ga(P("peakCount"),()=>s.p,l=>{s.p=t(s.p+l,6),o()}))})),read:()=>e.map(s=>`${s.h}${s.p}`).join(""),full:()=>!0}}function Ny(){let i=0,e=_("div",{class:"clockset"}),t=()=>e.replaceChildren(Ph(i),_("output",null,`${Math.floor(i/60)||12}:${String(i%60).padStart(2,"0")}`)),n=s=>{i=(i+s+720)%720,t()};return t(),{el:_("div",null,e,Ga(P("hourHand"),null,s=>n(s*60)),Ga(P("minuteHand"),null,s=>n(s*5))),read:()=>String(i),full:()=>!0}}function Uy(){let i=Array(16).fill(0),e=t=>_("td",null,_("button",{type:"button","aria-pressed":"false","aria-label":"ABCD"[Math.floor(t/4)]+(t%4+1),onclick:n=>{jt(),i[t]^=1,n.currentTarget.setAttribute("aria-pressed",String(!!i[t]))}}));return{el:_("table",{class:"board punch input"},_("tr",null,_("th"),[1,2,3,4].map(t=>_("th",null,String(t)))),[0,1,2,3].map(t=>_("tr",null,_("th",null,"ABCD"[t]),[0,1,2,3].map(n=>e(t*4+n))))),read:()=>i.join(""),full:()=>i.some(Boolean)}}function Fy({size:i,start:e,exit:t}){let n="",r={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]},a=()=>{let h=[e];for(let f of n)h.push([h.at(-1)[0]+r[f][0],h.at(-1)[1]+r[f][1]]);return h},o=([h,f])=>`${26+f*50+25} ${26+h*50+25}`,l=_("div");function c(){let h=[];for(let g=0;g<i;g++){for(let p=0;p<i;p++)h.push($("rect",{x:26+p*50,y:26+g*50,width:50,height:50,class:"cell"}));h.push($("text",{x:13,y:26+g*50+31,"text-anchor":"middle",class:"hour"},"ABCDE"[g]),$("text",{x:26+g*50+25,y:19,"text-anchor":"middle",class:"hour"},String(g+1)))}let f=a(),[m,y]=t;l.replaceChildren($("svg",{viewBox:`0 0 ${i*50+36} ${i*50+36}`,class:"maze input"},h,$("rect",{x:26+y*50+7,y:26+m*50+7,width:36,height:36,class:"exit"}),$("text",{x:26+y*50+25,y:26+m*50+31,"text-anchor":"middle",class:"exitlabel"},"EXIT"),$("path",{d:`M${f.map(o).join("L")}`,class:"trail"}),$("circle",{cx:o(e).split(" ")[0],cy:o(e).split(" ")[1],r:6,class:"pin"}),$("circle",{cx:o(f.at(-1)).split(" ")[0],cy:o(f.at(-1)).split(" ")[1],r:12,class:"token"})))}let u=h=>{let[f,m]=a().at(-1),y=[f+r[h][0],m+r[h][1]];y[0]<0||y[1]<0||y[0]>=i||y[1]>=i||n.length>=40||(jt(),n={U:"D",D:"U",L:"R",R:"L"}[n.at(-1)]===h?n.slice(0,-1):n+h,c())};c();let d=(h,f,m)=>_("button",{type:"button",class:`go-${h}`,"aria-label":m,onclick:()=>u(h)},f);return{el:_("div",null,l,_("div",{class:"pad"},d("U","\u25B2","up"),d("L","\u25C0","left"),d("R","\u25B6","right"),d("D","\u25BC","down"))),read:()=>n,full:()=>a().at(-1).join()===t.join(),key(h){let f={ArrowUp:"U",ArrowDown:"D",ArrowLeft:"L",ArrowRight:"R",w:"U",s:"D",a:"L",d:"R"}[h.key];return f?(u(f),!0):!1}}}function Oy({cols:i,rows:e,sky:t,length:n}){let s=[],r=_("div"),a=_("p",{class:"small"});function o(){r.replaceChildren(gc({cols:i,rows:e,sky:t,route:s,onpick:l})),a.textContent=P("picked",{n:s.length,total:n})}function l(c){let u=s.indexOf(c);u<0&&s.length===n||(jt(),s=u<0?[...s,c]:s.slice(0,u),o())}return o(),{el:_("div",null,r,a),read:()=>s.map(c=>c.id).join(","),full:()=>s.length===n}}function By({items:i,max:e}){let t=i.map(()=>0);return{el:_("div",{class:"valves"},i.map((s,r)=>{let a=_("i"),o=_("output",null,"0"),l=c=>{t[r]=Math.max(0,Math.min(e,t[r]+c)),a.style.height=`${t[r]/e*100}%`,o.textContent=String(t[r])};return _("div",null,_("b",null,s.id),_("small",null,Re(s)),_("div",{class:"tank"},a,o),Ga(Re(s),null,l))})),read:()=>t.join(""),full:()=>!0}}function ky({max:i}){let e=0,t=0,n=12,s=_("div",{class:"dockview"}),r=_("output"),a=u=>Math.max(-i,Math.min(i,u));function o(){let h=[];for(let y=-i;y<=i;y++)h.push($("path",{d:`M${143+y*24} 18V268M18 ${143+y*24}H268`,class:y?"thin":"axis"}));s.replaceChildren($("svg",{viewBox:"0 0 286 286",class:"cam"},$("rect",{x:1,y:1,width:284,height:284,rx:10,class:"camback"}),h,_c(143+e*24,143-t*24,24,n)));let f=e?P(e>0?"toRight":"toLeft",{n:Math.abs(e)}):P("centred"),m=t?P(t>0?"toTop":"toBottom",{n:Math.abs(t)}):P("level");r.textContent=`${f} \xB7 ${m} \xB7 ${P("oclock",{n})}`}o();let l=(u,d,h=0)=>{jt(),e=a(e+u),t=a(t+d),n=(n+h+11)%12+1,o()},c=(u,d,h,f)=>_("button",{type:"button",class:u,"aria-label":h,onclick:f},d);return{el:_("div",{class:"docker"},s,r,_("div",{class:"row"},_("div",{class:"pad"},c("go-U","\u25B2","up",()=>l(0,1)),c("go-L","\u25C0","left",()=>l(-1,0)),c("go-R","\u25B6","right",()=>l(1,0)),c("go-D","\u25BC","down",()=>l(0,-1))),_("div",{class:"spin"},c("spin-l","\u27F2",P("turnLeft"),()=>l(0,0,-1)),c("spin-r","\u27F3",P("turnRight"),()=>l(0,0,1))))),read:()=>`${e},${t},${n}`,full:()=>!0,key(u){let d={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0],q:[0,0,-1],e:[0,0,1]}[u.key];return d?(l(...d),!0):!1}}}function zy({size:i}){let e=null,t=_("div"),n=()=>t.replaceChildren(xc({size:i,picked:e,onpick:s=>{jt(),e=s,n()}}));return n(),{el:t,read:()=>e?`${e.r},${e.c}`:"",full:()=>!!e}}function Hy({rows:i,options:e}){let t=i.map(()=>-1);return{el:_("div",{class:"trays"},i.map((s,r)=>{let a=_("div",{class:"specimen"}),o=()=>{let c=e[t[r]];a.replaceChildren(c?vc(c.color):_("i",null,"?"),_("b",null,c?Re(c):P("chooseOre")))},l=c=>{jt(),t[r]=t[r]<0?c>0?0:e.length-1:(t[r]+c+e.length)%e.length,o()};return o(),_("div",null,_("h3",null,Re(s)),_("div",{class:"row"},_("button",{type:"button","aria-label":P("previous"),onclick:()=>l(-1)},"\u25C0"),a,_("button",{type:"button","aria-label":P("following"),onclick:()=>l(1)},"\u25B6")))})),read:()=>t.map(s=>e[s]?.id).join(","),full:()=>t.every(s=>s>=0)}}function Gy({max:i}){let e=0,t=_("div",{class:"shaft"}),n=()=>{let a=24+e/i*214,o=[];for(let l=0;l<=i;l+=10)o.push($("path",{d:`M112 ${24+l/i*214}h10`,class:"axis"}),$("text",{x:128,y:28+l/i*214,class:"tick"},`${l} m`));t.replaceChildren($("svg",{viewBox:"0 0 240 262",class:"drill"},$("rect",{x:8,y:24,width:104,height:230,class:"earth"}),Ha("soil",8,24,104,18),$("rect",{x:48,y:24,width:24,height:a-24,class:"hole"}),$("path",{d:`M60 2V${a-4}`,class:"rod"}),$("path",{d:`M50 ${a-8}H70L60 ${a+12}Z`,class:"bit"}),o),_("output",null,P("metres",{n:e})))},s=a=>{jt(),e=Math.max(0,Math.min(i,e+a)),n()};n();let r=a=>_("button",{type:"button",onclick:()=>s(a)},a>0?`+${a}`:`\u2212${-a}`);return{el:_("div",null,t,_("div",{class:"row centre"},r(-10),r(-1),r(1),r(10))),read:()=>String(e),full:()=>e>0,key(a){let o={ArrowDown:1,ArrowUp:-1,PageDown:10,PageUp:-10}[a.key];return o?(s(o),!0):!1}}}function Vy({length:i}){let e=Array(i).fill(""),t=_("div"),n=()=>t.replaceChildren(Up(e));return n(),{el:_("div",null,t,_("div",{class:"levers"},e.map((s,r)=>{let a=o=>l=>{jt(),e[r]=o,[...l.currentTarget.parentNode.querySelectorAll("button")].forEach(c=>c.setAttribute("aria-pressed",String(c===l.currentTarget))),n()};return _("div",null,_("b",null,String(r+1)),_("button",{type:"button","aria-pressed":"false",onclick:a("L")},P("left")),_("button",{type:"button","aria-pressed":"false",onclick:a("R")},P("right")))}))),read:()=>e.join(""),full:()=>e.every(Boolean)}}function Wy({levels:i,length:e}){let t=[],n=_("div",{class:"cells"}),s=_("div",{class:"levels"}),r=()=>{n.replaceChildren(...Array.from({length:e},(l,c)=>_("span",{class:"cell"},t[c]?String(t[c]):" "))),s.replaceChildren(...Array.from({length:i},(l,c)=>_("button",{type:"button",class:t.at(-1)===c+1?"here":"",onclick:()=>a(c+1)},P("floor",{n:c+1}))))},a=l=>{t.length<e&&(Je.play("bells",[1]),t=[...t,l],r())},o=()=>{jt(),t=t.slice(0,-1),r()};return r(),{el:_("div",null,n,_("div",{class:"liftbox"},s,_("button",{type:"button",class:"del",onclick:o},P("undo")))),read:()=>t.join(""),full:()=>t.length===e,key(l){if(/^[1-9]$/.test(l.key)&&Number(l.key)<=i)a(Number(l.key));else if(l.key==="Backspace")o();else return!1;return!0}}}function Xy({gems:i}){let e=Array(6).fill(null),t=0,n=_("div",{class:"tray"}),s=_("div",{class:"stock"}),r=()=>{n.replaceChildren(...e.map((o,l)=>_("button",{type:"button","aria-current":l===t?"true":null,"aria-label":o?Re(o):P("emptyCell"),onclick:()=>{jt(),l===t&&(e[l]=null),t=l,r()}},o?[Ah(o.id),_("small",null,Re(o))]:null))),s.replaceChildren(...i.map(o=>_("button",{type:"button",class:e.includes(o)?"used":"",onclick:()=>a(o)},Ah(o.id),_("small",null,Re(o)))))};function a(o){jt();let l=e.indexOf(o);l>=0&&(e[l]=null),e[t]=o;let c=[1,2,3,4,5].map(u=>(t+u)%6).find(u=>!e[u]);c!==void 0&&(t=c),r()}return r(),{el:_("div",null,n,s),read:()=>e.map(o=>o?.id).join(","),full:()=>e.every(Boolean)}}var qy={digits:Vp,letters:Vp,switches:Iy,order:Py,choice:Ly,wave:Dy,clock:Ny,punch:Uy,maze:Fy,stars:Oy,valves:By,dock:ky,map:zy,pick:Hy,drill:Gy,track:Vy,lift:Wy,tray:Xy},Mc=i=>qy[i.kind](i);var $y=["fuck","fucking","fucker","fuk","shit","bitch","cunt","dick","cock","pussy","whore","slut","bastard","asshole","wanker","twat","nigger","nigga","faggot","fag","retard","rape","rapist","porn","nazi","kys"],Yy=["\u50BB\u903C","\u50BB\u5C44","\u715E\u7B14","\u64CD\u4F60","\u8349\u4F60\u5988","\u4F60\u5988\u7684","\u4ED6\u5988\u7684","\u5988\u903C","\u9E21\u5DF4","\u5A4A\u5B50","\u8D31\u4EBA","\u5F3A\u5978","\u53BB\u6B7B","\u6B7B\u5168\u5BB6","\u72D7\u5A18\u517B","\u738B\u516B\u86CB","\u6742\u79CD","\u652F\u90A3"],Zy=i=>[...i].join("[\\s._*-]*"),Jy=new RegExp(`(?<![a-z])(?:${$y.map(Zy).join("|")})(?:s|ed|er)?(?![a-z])`,"gi"),Ky=new RegExp(Yy.join("|"),"g"),fi=i=>String(i).replace(Jy,e=>"*".repeat(e.length)).replace(Ky,e=>"*".repeat(e.length));var Qy=3,Wp={mine:["desk","crate","crate"],other:["desk","screen","case"]},Lh=["hintStep1","hintStep2","hintStep3","hintStep4"],jy=150,eM=[[-2.6,3.4],[2.6,3.5],[0,-2.6],[-2.4,-3.6],[3,.2]],yr=i=>Object.values(i||{});function Dh(i,e){let t=En(i.meta.levelId);if(t.untimed)return 1/0;let n=i.meta.endedAt||e;return Ar(t)+(i.meta.bonus||0)-(n-i.meta.startedAt)/1e3-yr(i.wrong).length*sd}var Mr=i=>{let e=Math.max(0,Math.ceil(i));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function Xp(i,e){let{room:t,uid:n,practice:s,voice:r,actingHost:a,onVoice:o}=e,l=e.state,{levelId:c,seed:u}=l.meta,d=En(c),{theme:h}=d.line,f=d.id==="tutorial",m=di(),y=Ae.touch,g=Array.from(l.meta.roster),p=s?Qy:Math.max(2,g.length),M=od(c,u,p),R=Math.max(0,g.indexOf(n)),E=Ae.storage.get("echo-view")||"3d";f&&(E="3d");let C=null,A=0,x=t.now(),T=new Set(Object.keys(l.chat||{})),D=new Set(Object.keys(l.pings||{})),I=yr(l.wrong).length,G=()=>{let S=0;for(;l.solved?.[S];)S++;return S},V=S=>l.players?.[S],k=S=>fi(V(S)?.name||"?"),F=S=>Cr[S%Cr.length],Q=S=>F(Math.max(0,g.indexOf(S)));function K(S,L){let O=(S+L)%p;if(s)return O;for(let j=0;j<p;j++){let W=(O+j)%p;if(V(g[W])?.online)return W}return O}let J=M.flatMap((S,L)=>[{id:`lock-${L}`,kind:"lock",room:L,puzzle:L},...S.fragments.map((O,j)=>({id:`doc-${L}-${j}`,kind:"doc",room:L,puzzle:L,frag:j,spot:j,label:String(j+1),look:(Wp[h.kit]||Wp.other)[(L+j)%3]}))]),de=Ts(`echo:${c}:${u}`),le=d.memo?{id:"echo",kind:"echo",room:de.int(M.length),at:de.pick(eM),slot:de.int(p)}:null,ue=!1;le&&J.push(le);let Me=_("div",{class:"stage"}),Ee=_("div",{class:"tint"}),Ye=_("div",{class:"hud"}),ce=_("div",{class:"timer",role:"timer"}),ve=_("div",{class:"coach",hidden:!0}),Ie=_("button",{class:"prompt",hidden:!0,onclick:()=>gt(Ue.nearest())}),Le=_("i",{class:"aim",hidden:!0}),Se=_("p",{class:"lookhint",hidden:!0},P("lookHint")),Ge=_("i"),ft=_("div",{class:"stick",hidden:!y},Ge),Be=_("div",{class:"overlay",hidden:!0,onpointerdown:S=>S.target===Be&&We()});i.replaceChildren(_("div",{class:`game ${y?"touch":""}`,style:`--lens:${F(R)}`},Me,Ee,Le,Ye,ce,ve,Ie,Se,ft,Be));let tt=i.firstChild,Ue;try{Ue=oc(Me,{theme:h,rooms:M.length,objects:J,touch:y,quality:m.quality,sensitivity:m.sensitivity,calm:m.calm,onTap:S=>gt(S),onStep:()=>Je.play("step",h.kit)})}catch(S){return console.error(S),i.replaceChildren(_("main",{class:"page"},_("p",{class:"notice"},P("noWebgl")),_("button",{onclick:e.onLeave},P("home")))),{update(){},redraw(){},dispose(){}}}Ue.pose.x=s?0:(R%3-1)*1.2,Ue.pose.z=3.4-Math.floor(R/3),Ue.setMode(E),Ue.setSelf(k(n),F(R)),Je.music(h.music),Ae.play();function We(){C&&(C.el.remove(),C=null,Be.hidden=!0,Ue.setEnabled(!0))}function pt(S,L,{refresh:O,key:j,wide:W,aside:xe}={}){C?.el.remove();let pe=_("section",{class:`panel ${W?"wide":""}`,role:"dialog","aria-label":S,tabindex:"-1"},_("header",null,_("h2",null,S),_("button",{class:"x","aria-label":P("close"),onclick:()=>{Je.play("click"),We()}},"\u2715")),_("div",{class:"panelbody"},L,xe||null));Be.append(pe),Be.hidden=!1,Ue.setEnabled(!1),C={el:pe,refresh:O,key:j},O?.(),pe.focus({preventScroll:!0})}function gt(S){let L=J.find(O=>O.id===S);L&&(L.kind==="doc"?ot(L):L.kind==="echo"?Xt():Mt(L.puzzle))}function Xt(){if(ue)return;ue=!0,Ue.setShown("echo",!1),Je.play("echo"),t.update({echo:n});let S=bh(c);pt(P("echoFound"),_("div",{class:"memo"},_("blockquote",null,Re(d.memo)),_("p",{class:"small"},P("echoSaved")))),e.onAwards(S)}function ot(S){let L=M[S.puzzle].fragments[S.frag],O=K(S.puzzle,S.frag);if(O===R)return Je.play("paper"),te.read.add(S.id),l.read?.[S.puzzle]?.[S.frag]||t.update({[`read/${S.puzzle}/${S.frag}`]:!0}),pt(Re(L.title),_("div",{class:"reveal",style:`--lens:${F(R)}`},yc(L)));Je.play("paper"),te.blocked=!0;let j=_("div",{class:"blocked"},Gp(F(O)),_("p",null,_("span",{class:"lensdot",style:`background:${F(O)}`}),s?P("lockedSolo"):P("lockedClue",{name:k(g[O])})),s?_("button",{class:"primary",style:`--go:${F(O)}`,onclick:()=>{Z(O),ot(S)}},P("useLens",{n:O+1})):null);return pt(P("clue"),j)}function qt(S){let L=Object.entries(l.notes||{});return L.length?L.map(([O,j])=>_("li",null,s?null:_("b",{style:`color:${Q(j.by)}`},k(j.by)),_("span",null,fi(j.text)),S?_("button",{class:"x","aria-label":P("erase"),onclick:()=>t.update({[`notes/${O}`]:null})},"\u2715"):null)):[_("li",{class:"muted"},P("emptyNotes"))]}function Mt(S){let L=M[S];if(l.solved?.[S])return pt(Re(L.title),_("p",null,P("solvedAlready")));if(S>G())return;let O=Mc(L.input),j=_("button",{class:"primary big",onclick:W},P("submit"));function W(){if(!O.full()||l.solved?.[S]||l.meta.status!=="playing")return;if(t.now()<A)return Tt(P("wait"));let fe=O.read();if(L.check?L.check(fe):fe===L.answer){We();let be={[`solved/${S}`]:{by:n,at:t.now()}};S===M.length-1&&Object.assign(be,{"meta/status":"won","meta/endedAt":t.now()}),t.update(be)}else{A=t.now()+(f?1e3:4e3);let be=C.el;be.classList.remove("shake"),requestAnimationFrame(()=>be.classList.add("shake")),t.push("wrong",{by:n,puzzle:S,at:t.now()})}}let xe=_("ul",{class:"list"}),pe=yr(l.notes).length?_("aside",{class:"locknotes"},_("h3",null,P("notebook")),xe):null,me=L.fragments.filter((fe,be)=>!l.read?.[S]?.[be]).length;pt(Re(L.title),_("div",{class:"lock"},_("div",null,_("p",null,Re(L.lock)),_("p",{class:"small"},P(`how_${L.input.kind}`)),f?_("p",{class:"hint"},Re(L.hints[0])):me?_("p",{class:"small warn"},P("unread",{n:me})):null),O.el,j),{wide:!0,aside:pe,refresh:()=>pe&&xe.replaceChildren(...qt(!1)),key:fe=>fe.key==="Enter"?document.activeElement?.tagName!=="BUTTON"?(W(),!0):!1:O.key?.(fe)||!1}),C.lock=S}function wt(){Je.play("paper");let S=_("ul",{class:"list"}),L=_("input",{maxlength:200,placeholder:s?"":P("notePh"),"aria-label":P("notebook")}),O=j=>{j.preventDefault();let W=L.value.trim();W&&(L.value="",t.push("notes",{by:n,text:fi(W),at:t.now()}))};pt(P("notebook"),_("div",null,S,_("form",{class:"row",onsubmit:O},L,_("button",{class:"primary"},P("add")))),{refresh:()=>S.replaceChildren(...qt(!0))}),y||L.focus()}let Ft=S=>S.quick&&lc[S.quick]?P(S.quick):Ae.settings.disableChat?"\u2026":fi(S.text||"");function Lt(){let S=_("ul",{class:"list chatlog"}),L=_("input",{maxlength:200,placeholder:P("typeMsg"),"aria-label":P("chat")}),O=xe=>{xe.preventDefault();let pe=L.value.trim();pe&&(L.value="",t.push("chat",{by:n,text:fi(pe),at:t.now()}))},j=_("div",{class:"row wrap"},Object.keys(lc).map(xe=>_("button",{class:"chip",onclick:()=>t.push("chat",{by:n,quick:xe,at:t.now()})},P(xe)))),W=Ae.settings.disableChat?_("p",{class:"small"},P("chatOff")):_("form",{class:"row",onsubmit:O},L,_("button",{class:"primary"},P("send")));pt(P("chat"),_("div",null,S,j,W),{refresh:()=>{S.replaceChildren(...yr(l.chat).slice(-50).map(xe=>_("li",null,_("b",{style:`color:${Q(xe.by)}`},k(xe.by)),_("span",null,Ft(xe))))),S.scrollTop=S.scrollHeight}}),y||L.focus()}function H(){let S=Math.min(G(),M.length-1),L=M[S],O=_("div",{class:"hintbox"}),j="";pt(P("hints"),O,{refresh:()=>{let W=l.hints?.[S]||{},xe=yr(l.wrong).filter(ht=>ht.puzzle===S).length,pe=0;for(;pe<4&&W[pe];)pe++;let me=!pe||f||xe>=pe?0:Math.max(0,Math.ceil(rd-(t.now()-W[pe-1])/1e3)),fe=L.fragments.map((ht,nt)=>({owner:K(S,nt),read:!!l.read?.[S]?.[nt]})),be=JSON.stringify([pe,me,fe]);if(be===j)return;j=be;let Xe=fe.filter(ht=>!ht.read).length;Rr(O,_("h3",null,Re(L.title)),_("p",null,Re(L.lock)),_("ul",{class:"clues"},fe.map((ht,nt)=>_("li",{class:ht.read?"read":""},_("span",{class:"lensdot",style:`background:${F(ht.owner)}`}),_("b",null,P("clueN",{n:nt+1})),_("span",null,s?P("lens",{n:ht.owner+1}):k(g[ht.owner])),_("em",null,P(ht.read?"clueRead":"clueUnread"))))),Xe?_("p",{class:"small"},P(s?"cluesLeftSolo":"cluesLeft",{n:Xe})):null,pe?_("ol",{class:"steps"},Lh.slice(0,pe).map((ht,nt)=>_("li",{class:nt===3?"hint final":"hint"},_("b",null,P(ht)),_("p",null,Re(nt===3?L.solution:L.hints[nt]))))):null,pe===4?null:_("button",{class:"primary",disabled:me>0,onclick:()=>{Je.play("hint"),t.update({[`hints/${S}/${pe}`]:t.now()})}},me?P("hintWait",{s:me,step:P(Lh[pe])}):P("askHint",{step:P(Lh[pe])})),f||pe===4?null:_("p",{class:"small"},P(pe===3?"answerCost":"hintCost")))}})}function Bt(){pt(P("leave"),_("div",{class:"stack"},_("p",null,P("leaveSure")),_("div",{class:"row"},_("button",{class:"primary",onclick:We},P("stay")),_("button",{onclick:e.onLeave},P("leave")))))}function ut(){let{x:S,z:L,yaw:O}=Ue.pose,j=E==="3d"?1.5:0;t.push("pings",{by:n,x:S-Math.sin(O)*j,z:L-Math.cos(O)*j,at:t.now()})}function Ke(){E=E==="3d"?"2d":"3d",Ae.storage.set("echo-view",E),Ue.setMode(E),ie()}function Z(S){!s||S===R||S>=p||(R=S,te.lens=!0,Je.play("lens"),tt.style.setProperty("--lens",F(R)),Ee.classList.remove("swap"),requestAnimationFrame(()=>Ee.classList.add("swap")),Ue.setSelf(k(n),F(R)),ie(),ge())}function ie(){let S=Math.min(G()+1,M.length),L=s?null:_("ul",{class:"team"},g.map((xe,pe)=>_("li",{class:V(xe)?.online?"":"off"},_("span",{class:"lensdot",style:`background:${F(pe)}`}),k(xe),xe===n?` (${P("you")})`:"",V(xe)?.voice&&V(xe)?.online?V(xe).muted?" \u{1F507}":" \u{1F3A4}":"",V(xe)?.online?"":`, ${P("offline")}`))),O=s?_("div",{class:"lenses",role:"group"},Array.from({length:p},(xe,pe)=>_("button",{class:"lensbtn",style:`--c:${F(pe)}`,"aria-pressed":String(pe===R),"aria-label":P("lens",{n:pe+1}),onclick:()=>Z(pe)},_("span",null,String(pe+1))))):null,j=(xe,pe,me)=>_("button",{class:"tool",onclick:()=>{Je.play("click"),me()}},xe,y?null:_("kbd",null,pe)),W=r.on?r.muted?P("unmute"):P("mute"):P("voiceOn");Rr(Ye,_("div",{class:"top"},_("div",{class:"casecard"},_("strong",null,Re(d.name)),_("span",null,P("lockOf",{n:S,total:M.length})),_("div",{class:"pips"},M.map((xe,pe)=>_("i",{class:l.solved?.[pe]?"done":""})))),_("div",{class:"right"},L,_("button",{class:"x","aria-label":P("settings"),onclick:e.onSettings},"\u2699"),_("button",{class:"x","aria-label":P("leave"),onclick:Bt},"\u2715"))),y||f?null:_("p",{class:"help"},P(s?"helpSolo":"helpKeys").split("|").map(xe=>_("span",null,xe))),_("div",{class:"bottom"},O,_("nav",{class:"bar"},f?null:j(E==="3d"?P("view2d"):P("view3d"),"V",Ke),j(P("notebook"),"N",wt),s?null:j(P("chat"),"T",Lt),j(P("hints"),"H",H),s?null:j(P("ping"),"Q",ut),s||!Ae.voice?null:_("button",{class:"tool",onclick:o},W,y?null:_("kbd",null,"M")))))}function ge(){for(let S of J)S.kind==="doc"?Ue.setMarker(S.id,F(K(S.puzzle,S.frag))):S.kind==="echo"?(Ue.setMarker(S.id,F(S.slot)),Ue.setShown(S.id,!ue&&(S.slot===R||!s&&!V(g[S.slot])?.online))):Ue.setMarker(S.id,l.solved?.[S.puzzle]?"#38e08a":"#ff5a4a")}let te={n:f?1:0,read:new Set,lens:!1,blocked:!1};function w(){if(!te.n)return;let{travelled:S,turned:L}=Ue.activity,O=M[0].fragments.length;te.n===1&&S>1.2&&(L>.25||S>4)&&(te.n=2),te.n===2&&(te.read.size||te.blocked)&&(te.n=3),te.n===3&&te.read.size>=O&&(te.n=4);let j=`${te.n}:${te.read.size}`;if(te.shown===j)return;let W=!te.shown?.startsWith(`${te.n}:`);te.shown=j,ve.hidden=!1,Rr(ve,_("span",{class:"small"},P("trainStep",{n:te.n})),_("p",null,P(te.n===2&&!y?"tut2keys":`tut${te.n}`)),te.n===1?_("p",{class:"small"},P(y?"tut1touch":"tut1keys")):null,te.n===3?_("p",{class:"small"},P("tut3team",{n:te.read.size,total:O})):null,te.n===4?_("p",{class:"small"},P(y?"tut4touch":"tut4keys")):null,_("button",{class:"link",onclick:e.onSkip},P("skip"),y?null:_("kbd",null,"K"))),W&&(ve.classList.remove("pop"),requestAnimationFrame(()=>ve.classList.add("pop")))}let v=null,N=S=>{let L=ft.getBoundingClientRect(),O=(S.clientX-L.left-L.width/2)/(L.width/2),j=(S.clientY-L.top-L.height/2)/(L.height/2),W=Math.hypot(O,j);W>1&&(O/=W,j/=W),Ue.stick.x=O,Ue.stick.y=j,Ge.style.transform=`translate(${O*36}px, ${j*36}px)`},Y=()=>{v=null,Ue.stick.x=Ue.stick.y=0,Ge.style.transform=""};ft.addEventListener("pointerdown",S=>{v=S.pointerId,ft.setPointerCapture(S.pointerId),N(S)}),ft.addEventListener("pointermove",S=>S.pointerId===v&&N(S)),ft.addEventListener("pointerup",Y),ft.addEventListener("pointercancel",Y);let B=S=>{if(S.code==="Escape")return We();if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName))return;if(C){C.key?.(S)?S.preventDefault():S.code==="KeyE"&&C.lock===void 0&&!S.repeat&&(S.preventDefault(),We());return}if(S.repeat||S.ctrlKey||S.metaKey||S.altKey)return;let L={KeyE:()=>gt(Ue.nearest()),KeyV:f?null:Ke,KeyN:wt,KeyT:s?null:Lt,KeyH:H,KeyK:f?e.onSkip:null,KeyQ:s?null:ut,KeyM:s||!Ae.voice?null:o,Digit1:()=>Z(0),Digit2:()=>Z(1),Digit3:()=>Z(2)};L[S.code]&&(S.preventDefault(),L[S.code]())};window.addEventListener("keydown",B);let q="",he="",se=0,re=setInterval(()=>{let S=Dh(l,t.now());ce.hidden=S===1/0,S!==1/0&&(ce.textContent=Mr(S),ce.classList.toggle("urgent",S<120),S<60&&S>0&&Math.ceil(S)!==se&&(se=Math.ceil(S),Je.play("heart")),S<=0&&l.meta.status==="playing"&&a()===n&&t.update({"meta/status":"lost","meta/endedAt":t.now()}));let{looking:L}=Ue;Le.hidden=L!=="on",Se.hidden=L!=="off";let O=C?null:Ue.nearest(),j=O||"";if(j!==he&&(he=j,Ie.hidden=!O,O)){let{kind:fe}=J.find(be=>be.id===O);Rr(Ie,P(fe==="lock"?"operate":fe==="echo"?"listen":"interact"),y?null:_("kbd",null,"E"))}w();let{x:W,z:xe,yaw:pe}=Ue.pose,me=[Math.round(W*20)/20,Math.round(xe*20)/20,Math.round(pe*20)/20];!s&&me.join()!==q&&(q=me.join(),t.update({[`players/${n}/pos`]:me}))},120),ye=new Set,De=setInterval(()=>{C?.refresh?.();let S=G();f||C||ye.has(S)||l.hints?.[S]||S>=M.length||t.now()-(l.solved?.[S-1]?.at||l.meta.startedAt)<jy*1e3||(ye.add(S),Tt(P(y?"nudgeTouch":"nudge")))},1e3),U="",oe=-1;function _e(S){l=S;let L=G();L!==oe&&(Ue.setDoors(L,oe===-1),oe>=0&&L>oe&&(Je.play("unlock"),L<M.length&&Je.play("door",h.kit),Ue.shake(.8),Tt(P("opened"),"good")),oe=L);let O=yr(l.wrong).length;O>I&&(Je.play("wrong"),Ue.shake(1),Tt(P(f?"wrongFree":"wrong"),"bad")),I=O,le&&l.echo&&!ue&&(ue=!0,Je.play("echo"),Tt(`${P("echoFound")}. ${P("echoSaved")}`),e.onAwards(bh(c))),ge(),Ue.setOthers(s?[]:g.filter(W=>W!==n&&V(W)?.online).map(W=>({id:W,name:k(W),color:Q(W),pos:V(W).pos})));for(let[W,xe]of Object.entries(l.pings||{}))D.has(W)||(D.add(W),Ue.ping(Number(xe.x),Number(xe.z),Q(xe.by)),Je.play("ping"),xe.by!==n&&Tt(P("pinged",{name:k(xe.by)})));for(let[W,xe]of Object.entries(l.chat||{}))T.has(W)||(T.add(W),xe.by!==n&&xe.at>=x-5e3&&(Je.play("message"),Tt(`${k(xe.by)}: ${Ft(xe)}`)));C?.lock!==void 0&&l.solved?.[C.lock]&&We(),C?.refresh?.();let j=JSON.stringify([L,g.map(W=>[V(W)?.online,V(W)?.voice,V(W)?.muted,V(W)?.name]),r?.on,r?.muted]);j!==U&&(U=j,ie())}return _e(l),{world:Ue,puzzles:M,update:_e,tune:()=>Ue.tune(di()),setPaused:S=>{C||Ue.setEnabled(!S)},redraw:()=>{U="",_e(l)},dispose(){clearInterval(re),clearInterval(De),window.removeEventListener("keydown",B),Ue.dispose(),Ae.pause()}}}var qp="echo-rooms",tM=20,Nh=()=>{try{return JSON.parse(Ae.storage.get(qp))||{}}catch{return{}}},$p=i=>Ae.storage.set(qp,JSON.stringify(i)),Uh=()=>Object.entries(Nh()).map(([i,e])=>({code:i,...e})).sort((i,e)=>e.at-i.at);function Yp(i,{names:e,save:t}){let n=Nh(),s=n[i],r={names:e.length?e:s?.names||[],progress:t?.progress||{},unsealed:t?.unsealed||{}};if(!(s&&JSON.stringify([s.names,s.progress,s.unsealed])===JSON.stringify([r.names,r.progress,r.unsealed])&&Date.now()-s.at<6e4)){n[i]={...r,at:Date.now()};for(let a of Object.keys(n).sort((o,l)=>n[l].at-n[o].at).slice(tM))delete n[a];$p(n)}}function Zp(i){let e=Nh();delete e[i],$p(e)}var Sc={solved:null,wrong:null,hints:null,read:null,notes:null,chat:null,pings:null,echo:null};var Kp=/^echo-(?!room-|live$|nostats$)[\w-]+$/;function nM(i){return`#move=${encodeURIComponent(JSON.stringify(Object.fromEntries(i.keys().filter(e=>Kp.test(e)).map(e=>[e,i.get(e)]))))}`}function iM(i,e){if(!i.startsWith("#move=")||e.get("echo-progress"))return!1;try{let t=Object.entries(JSON.parse(decodeURIComponent(i.slice(6)))).filter(([n,s])=>Kp.test(n)&&typeof s=="string"&&s.length<2e5);return t.forEach(([n,s])=>e.set(n,s)),t.length>0}catch{return!1}}function Qp(){return ws!=="web"||(location.hash.startsWith("#move=")&&(iM(location.hash,_n),history.replaceState(null,"",location.pathname+location.search)),!""||!location.href.startsWith(Kh))?!1:(location.replace(""+location.search+nM(_n)),!0)}var jp="echo-consent",em=()=>{try{return JSON.parse(_n.get(jp))||{}}catch{return{}}},tm=()=>{},nm=i=>{tm=i};function ys(){let i=em(),e=navigator.globalPrivacyControl?!1:null;return{stats:i.stats??e,ads:i.ads??e}}var bc=()=>ws==="web"&&(ys().stats===null||Ae.googleAds&&ys().ads===null);function wc(i){let e={stats:i.stats,at:new Date().toISOString().slice(0,10)};Ae.googleAds&&(e.ads=i.ads),_n.set(jp,JSON.stringify({...em(),...e})),tm()}var Va=(i,e,t="")=>_("button",{type:"button",class:t,onclick:()=>{Je.play("click"),e()}},i);function Fh(i){if(!bc())return null;let e=t=>{wc({stats:t,ads:t}),i()};return _("section",{class:"consent","aria-label":P("cookieTitle")},_("h2",null,P("cookieTitle")),_("p",null,P(Ae.googleAds?"cookieTextAds":"cookieText")," ",_("a",{href:`${Za}#cookies`,target:"_blank",rel:"noopener"},P("cookieMore"))),_("div",{class:"row wrap"},Va(P("cookieAll"),()=>e(!0),"yes"),Va(P("cookieNone"),()=>e(!1),"yes"),Va(P("cookiePick"),()=>Tc(i),"quiet")))}function Tc(i){document.querySelector(".cookies")?.remove();let e=ys(),t=(u,d,{on:h=!1,fixed:f=!1}={})=>{let m=_("input",{type:"checkbox",checked:h,disabled:f});return{input:m,el:_("label",{class:"cookie"},m,_("b",null,u),_("span",null,d))}},n=t(P("cookieNeeded"),P("cookieNeededText"),{on:!0,fixed:!0}),s=t(P("cookieStats"),P("cookieStatsText"),{on:e.stats===!0}),r=Ae.googleAds?t(P("cookieAds"),P("cookieAdsText"),{on:e.ads===!0}):null,a=()=>{c.remove(),window.removeEventListener("keydown",o,!0)},o=u=>{u.code==="Escape"&&(u.stopPropagation(),a())},l=u=>{wc(u),a(),i?.()},c=_("div",{class:"overlay settings cookies",onpointerdown:u=>u.target===c&&a()},_("section",{class:"panel",role:"dialog","aria-modal":"true","aria-label":P("cookiePick"),tabindex:"-1"},_("header",null,_("h2",null,P("cookiePick")),_("button",{class:"x","aria-label":P("close"),onclick:a},"\u2715")),_("div",{class:"panelbody stack"},n.el,s.el,r?.el,_("div",{class:"row wrap"},Va(P("cookieSave"),()=>l({stats:s.input.checked,ads:r?.input.checked}),"primary"),Va(P("cookieAll"),()=>l({stats:!0,ads:!0}))))));document.body.append(c),window.addEventListener("keydown",o,!0),c.firstChild.focus({preventScroll:!0})}var Ms=document.getElementById("app"),sM=document.getElementById("backdrop"),om=6,lm=3,Bh="7e0639f968",Ac=null,at=null,Oh=!1,Ec=null,St=(i,e,t="",n={})=>_("button",{class:t,...n,onclick:s=>{Je.play("click"),e(s)}},i),zh=i=>_("span",{class:"stars",role:"img","aria-label":`${i}/3`},[1,2,3].map(e=>_("i",{class:e<=i?"on":""}))),cm=i=>i.forEach(e=>Tt(P("awardGot",{name:Re(e.name)}),"award"));function Ic(i){if(Ec?.theme!==i&&(Ec?.world.dispose(),Ec=null,!!i))try{let e=di();Ec={theme:i,world:oc(sM,{theme:i,rooms:1,attract:!0,touch:Ae.touch,quality:Ae.touch?"low":e.quality,calm:e.calm})}}catch(e){console.warn(e)}}function Ss(i,...e){Ms.replaceChildren(_("main",{class:`page ${i}`},...e.filter(Boolean)))}var Wa=i=>!i||i.practice?vs():i.state?.save?.progress||{},rM=i=>!i||i.practice?bp():Object.keys(i.state?.save?.unsealed||{}),Xa=(i,e=Wa(at))=>ld(i,{progress:e,unsealed:rM(at),ads:Ae.rewardedAds});function Pc(i=Wa(at),e=Zn()){let t=e.filter(n=>!i[n.id]&&Nc(n.id,i));return t.find(n=>Xa(n.id,i)==="open")||t[0]||e[0]}async function Hh(i){let e=_("div",{class:"overlay adwait"},_("p",{class:"notice"},P("adLoading")));document.body.append(e);try{i==="rewarded"&&On("ad_ask");let t=await Ae.ad(i,{onStart:()=>Je.setAd(!0),onEnd:()=>Je.setAd(!1)});return t&&i==="rewarded"&&On("ad_done"),t}finally{e.remove()}}async function um(i){return await Hh("rewarded")?(!at||at.practice?wp(i):await at.room.update({[`save/unsealed/${i}`]:1}),Je.play("unlock"),Tt(P("unsealed",{name:Re(En(i).name)}),"good"),!0):(Tt(P("unsealFailed"),"bad"),!1)}var hm=()=>!!(vs().tutorial||Zi().solved),Rc=i=>hm()?i():pi({solo:!0,start:"tutorial",after:i});function Ii(){Ae.leaveRoom(),Je.music("menu");let i=Zi(),e=Pc(vs());Ic(e.line.theme);let t=i.daily[Tr()],n=Mh(i),s=(o,l,c,u="")=>_("button",{class:`entry ${u}`,onclick:()=>{Je.play("click"),c()}},_("b",null,o),_("span",null,l)),r=[t?P("dailyDone"):P("dailyOpen"),n?P("streak",{n}):""].filter(Boolean).join(Ci()==="zh"?"\uFF0C":", "),a=Uh().length;Ss(bc()?"home asking":"home",_("div",{class:"masthead"},_("h1",{"data-text":P("title")},P("title")),_("p",null,P("tagline"))),_("nav",{class:"entries"},hm()?null:_("p",{class:"small"},P("trainingFirst")),s(P("solo"),P("soloNote",{themes:es.length,cases:Zn().length}),()=>Rc(()=>pi({solo:!0})),"lead"),s(P("friends"),a?P("friendsSaved",{n:a}):P("friendsNote"),()=>Rc(()=>Cc())),s(P("daily"),r,()=>Rc(()=>kh(Dc()))),_("div",{class:"row small-entries"},St(P("training"),()=>kh("tutorial"),"quiet"),St(P("archive"),lM,"quiet"),Ae.portal||Ae.desktop?null:_("a",{class:"quiet",href:Ci()==="zh"?"guide-zh.html":"guide.html"},P("guide")),St(P("settings"),()=>Gh(Ii),"quiet"),St(Ci()==="zh"?"English":"\u4E2D\u6587",()=>{yh(Ci()==="zh"?"en":"zh"),Ii()},"quiet"),Ae.desktop?St(P("quit"),()=>window.close(),"quiet"):null,null,Ae.privacyLink?St(P("privacy"),Ae.privacyLink,"quiet"):_("a",{class:"quiet",href:Za,target:"_blank",rel:"noopener"},P("privacy")))),Fh(Ii))}var aM=i=>Object.values(i).reduce((e,t)=>e+t,0);function Cc(i=""){let e=Ae.storage.get("echo-name")||"",t=_("input",{maxlength:14,placeholder:P("nickname"),"aria-label":P("nickname"),value:e}),n=_("input",{maxlength:5,placeholder:P("codeHint"),"aria-label":P("codeHint"),class:"code",autocapitalize:"characters",autocomplete:"off",value:i}),s=()=>{let l=fi(t.value.trim());return l?(Ae.storage.set("echo-name",l),l):(Tt(P("needName"),"bad"),t.focus(),null)},r=()=>{let l=s();l&&pi({nick:l,code:n.value.trim().toUpperCase()})},a=l=>{let{progress:c}=l,u=St(P("eraseRoom"),()=>{if(!u.classList.contains("sure")){u.classList.add("sure"),u.textContent=P("eraseSure");return}Zp(l.code),oM(l.code),Cc(i)},"quiet");return _("li",null,_("strong",null,l.code),_("div",null,_("b",null,l.names.length?P("roomWith",{names:l.names.map(fi).join(Ci()==="zh"?"\u3001":", ")}):P("roomAlone")),_("span",null,Object.keys(c).length?P("roomDone",{n:Object.keys(c).length,total:Zn().length,stars:aM(c)}):P("roomFresh"))),St(P("continueRoom"),()=>{let d=s();d&&pi({nick:d,code:l.code,restore:l})},"primary"),u)},o=i?[]:Uh();Ss(bc()?"friends asking":"friends",St(P("back"),Ii,"quiet backlink"),_("h1",{class:"title"},P("friends")),_("div",{class:"friendsdesk"},_("section",{class:"paper stack"},t,i?null:St(P("create"),()=>{let l=s();l&&pi({nick:l,create:!0})},"primary big"),i?null:_("p",{class:"small"},P("createNote")),i?null:_("p",{class:"small"},P("orJoin")),_("form",{class:"row",onsubmit:l=>{l.preventDefault(),r()}},n,_("button",{class:i?"primary":""},P("join")))),o.length?_("section",{class:"saves"},_("h2",null,P("savedRooms")),_("ul",null,o.map(a))):null),wr?null:_("p",{class:"notice"},P("localMode")),Fh(()=>Cc(i))),(e?n:t).focus(),e||Ae.username().then(l=>{l&&!t.value&&(t.value=l.slice(0,14))})}async function oM(i){try{let e=await dm(),t=e.room(i),n=await t.get();if(!n)return;let s=Object.entries(n.players||{}).some(([r,a])=>r!==e.uid&&a.name);await t.leave(s?"player":"room")}catch(e){console.warn(e)}}function lM(){let i=Zi(),e=vs(),t=Object.entries(e).filter(([r])=>r!=="tutorial").reduce((r,[,a])=>r+a,0),n=Zn(),s=(r,a)=>_("div",null,_("dt",null,r),_("dd",null,String(a)));Ss("archive",St(P("back"),Ii,"quiet backlink"),_("h1",{class:"title"},P("archive")),_("dl",{class:"stats"},s(P("statSolved"),i.solved),s(P("statStars"),`${t}/${n.length*3}`),s(P("statLocks"),i.locks),s(P("statCoop"),i.coop)),_("h2",null,P("memos")),_("p",{class:"small"},P("memoHint")),_("ul",{class:"memos"},n.filter(r=>r.memo).map(r=>{let a=i.memos.includes(r.id);return _("li",{class:a?"got":""},_("b",null,Re(r.name)),_("p",null,a?Re(r.memo):P("memoMissing")))})),_("h2",null,`${P("awards")} ${i.awards.length}/${hc.length}`),_("ul",{class:"awards"},hc.map(r=>_("li",{class:i.awards.includes(r.id)?"got":""},_("i"),_("b",null,Re(r.name)),_("p",null,Re(r.how))))))}function Gh(i){document.querySelector(".settings")?.remove();let e=di(),t=c=>{Sp(c),Je.refresh(),at?.game?.tune()},n=(c,u,d,h)=>_("label",{class:"field"},_("span",null,c),_("input",{type:"range",min:d,max:h,step:.05,value:e[u],oninput:f=>t({[u]:Number(f.target.value)}),onchange:()=>Je.play("click")})),s=(c,u,d,h)=>_("div",{class:"field"},_("span",null,c),_("div",{class:"segments"},d.map(([f,m])=>_("button",{"aria-pressed":String(f===u),onclick:()=>{Je.play("click"),h(f),a()}},m)))),r=()=>{l.remove(),window.removeEventListener("keydown",o,!0),at?.game?.setPaused(!1),i?.()},a=()=>{window.removeEventListener("keydown",o,!0),Gh(i)},o=c=>{c.code==="Escape"&&(c.stopPropagation(),r())},l=_("div",{class:"overlay settings",onpointerdown:c=>c.target===l&&r()},_("section",{class:"panel",role:"dialog","aria-label":P("settings")},_("header",null,_("h2",null,P("settings")),_("button",{class:"x","aria-label":P("close"),onclick:r},"\u2715")),_("div",{class:"panelbody stack"},s(P("setLang"),Ci(),[["zh","\u4E2D\u6587"],["en","English"]],c=>yh(c)),n(P("setMusic"),"music",0,1),n(P("setSfx"),"sfx",0,1),n(P("setLook"),"sensitivity",.4,2),s(P("setQuality"),e.quality,[["auto",P("qAuto")],["low",P("qLow")],["medium",P("qMedium")],["high",P("qHigh")]],c=>t({quality:c})),s(P("setCalm"),e.calm,[[!1,P("off")],[!0,P("on")]],c=>t({calm:c})),Ae.portal||Ae.desktop?null:_("div",{class:"field"},_("span",null,"Cookie"),_("div",{class:"segments"},_("button",{onclick:()=>{Je.play("click"),Tc()}},P("cookiePick")))))));document.body.append(l),window.addEventListener("keydown",o,!0),at?.game?.setPaused(!0)}async function dm(){return Ac||(Ac=wr?await dd(wr):Fc()),Ac}var qa=i=>Object.entries(i.players||{}).filter(([,e])=>e.name&&e.online).sort((e,t)=>e[1].joinedAt-t[1].joinedAt);function Vh(i){let e=qa(i);return e.some(([t])=>t===i.meta.hostId)?i.meta.hostId:e[0]?.[0]}var kh=i=>pi({solo:!0,start:i}),sm=(i,e)=>({v:lm,hostId:e,status:"lobby",levelId:"",createdAt:i.now()}),cM=(i,e,t)=>i.meta.status==="lobby"||i.meta.status==="playing"&&Array.from(i.meta.roster||[]).includes(e)&&!!En(i.meta.levelId)&&Dh(i,t)>0;function fm(i){let e=i.save?.progress||{};return{...Sc,signals:null,"meta/status":"lobby","meta/roster":null,"meta/endedAt":null,"meta/bonus":null,"meta/levelId":Object.keys(e).length?Pc(e).id:""}}async function pi({nick:i,create:e,code:t,solo:n,start:s,restore:r,after:a}){if(Oh)return;if(at&&await bs(!0),!n&&!e&&!/^[A-Z2-9]{5}$/.test(t)){Tt(P("badCode"),"bad");return}Oh=!0;let o=!n&&wr?Tt(P("connecting")):null;try{let l=n?Fc():await dm(),{uid:c}=l,u,d=null;if(n||e){do t=Ir(),u=l.room(t),d=await u.get();while(d);await u.update({meta:sm(u,c),...n?{}:{save:{startedAt:u.now()}}}),n||On("room_new")}else{if(u=l.room(t),d=await u.get(),!d?.meta&&r&&(await u.update({meta:sm(u,c),save:{startedAt:u.now(),progress:r.progress,unsealed:r.unsealed}}),d=await u.get()),!d?.meta)return void Tt(P("noRoom",{code:t}),"bad");if(d.meta.v!==lm)return void Tt(P("oldRoom"),"bad");!qa(d).some(([m])=>m!==c)&&!cM(d,c,u.now())&&(await u.update(fm(d)),d=await u.get());let f=!!d.players?.[c];if(d.meta.status==="playing"&&!Array.from(d.meta.roster||[]).includes(c))return void Tt(P("inGame"),"bad");if(!f&&qa(d).length>=om)return void Tt(P("roomFull"),"bad");On(r?"room_back":"room_join")}let h=d?.players?.[c]?.joinedAt||u.now();await u.update({[`players/${c}/name`]:i||"Agent",[`players/${c}/joinedAt`]:h,[`players/${c}/online`]:!0,[`players/${c}/left`]:null,[`players/${c}/voice`]:null,[`players/${c}/muted`]:null}),at={room:u,code:t,uid:c,practice:!!n,voice:fd(u,c),state:null,game:null,view:"",won:"",after:a},n||(!Ae.portal&&!Ae.desktop&&history.replaceState(null,"",`?room=${t}`),Ae.enterRoom(t,!0)),u.present(),s&&(at.state=await u.get(),await Sr(s)),u.watch(uM)}catch(l){console.error(l),Ac=null,Tt(P("netError"),"bad")}finally{o?.remove(),Oh=!1}}async function bs(i){let e=at;e&&(at=null,e.game?.dispose(),e.voice.stop(),!e.practice&&e.state&&(mm(e),Object.entries(e.state.players||{}).some(([n,s])=>n!==e.uid&&s.name&&!s.left)||await e.room.update(fm(e.state)).catch(console.warn)),await e.room.leave(e.practice?"room":"offline").catch(console.warn),Ae.leaveRoom(),!Ae.portal&&!Ae.desktop&&history.replaceState(null,"",location.pathname),i!==!0&&Ii())}async function pm(){let i=at;i.voice.on?i.voice.toggleMute():(await i.voice.start(),i.voice.listenOnly&&Tt(P("listenOnly"))),i.voice.sync(i.state),Wh(),i.game?.redraw()}var mm=i=>Yp(i.code,{names:Object.entries(i.state.players||{}).filter(([e,t])=>e!==i.uid&&t.name).map(([,e])=>e.name),save:i.state.save});function uM(i){if(at){if(!i?.meta){at.state&&!at.practice&&(Tt(P("roomGone"),"bad"),bs());return}at.state=i,at.practice||mm(at),at.voice.sync(i),Wh()}}function Wh(){let i=at;if(!i?.state)return;let{state:e}=i,{status:t}=e.meta;if(t==="playing"){if(!En(e.meta.levelId)){if(i.view==="missing")return;i.view="missing",Ss("friends",_("p",{class:"notice"},P("steamOnly")),St(P("leave"),bs));return}let n=`play:${e.meta.seed}:${e.meta.startedAt}`;i.view!==n?(i.view=n,Ja(e.meta.levelId==="tutorial"?"tutorial":"play"),i.game?.dispose(),Ic(null),Ae.enterRoom(i.code,!1),i.game=Xp(Ms,{room:i.room,uid:i.uid,practice:i.practice,voice:i.voice,state:e,actingHost:()=>Vh(at.state),onVoice:pm,onLeave:bs,onAwards:cm,onSettings:()=>Gh(()=>i.game?.redraw()),onSkip:()=>{Ja("trained"),Sh({level:En("tutorial"),stars:1,seconds:0,mistakes:0,hints:0,players:1,locks:0}),gm()}})):i.game.update(e);return}i.game?.dispose(),i.game=null,i.practice||Ae.enterRoom(i.code,!0),t==="won"||t==="lost"?pM():hM()}async function gm(){let i=at?.after;await bs(!0),i?i():Ii()}async function Sr(i,{ad:e}={}){if(e&&Ae.rewardedAds&&await Hh("midgame"),!at)return;let{room:t,state:n}=at,s=En(i),r=qa(n).slice(0,om).map(([o])=>o),a={...Sc};for(let o of Object.keys(n.players||{}))a[`players/${o}/pos`]=null;a.meta={...n.meta,status:"playing",levelId:i,roster:r,seed:s.fixedSeed||Ir(),startedAt:t.now(),endedAt:null,bonus:null},await t.update(a),On(`play_${Uc(s)}`),i!=="tutorial"&&On(`team_${r.length}`)}var _m=i=>`--accent:#${i.accent.toString(16).padStart(6,"0")}`;function hM(){let i=at,{state:e,uid:t,code:n}=i,s=qa(e),r=Vh(e),a=r===t,{levelId:o}=e.meta,l=o?En(o):null,c=!!o&&!l,u=a&&i.theme!==void 0?es.find(M=>M.id===i.theme):l&&Er(l),d=JSON.stringify(["lobby",s.map(([M,R])=>[M,R.name,R.voice,R.muted]),r,o,u?.id,e.save,i.voice.on,i.voice.muted,Ci()]);if(i.view===d)return;let h=i.shown===`${u?.id}`&&Ms.querySelector(".lobby"),f=h?[Ms.querySelector(".lobby").scrollTop,Ms.querySelector(".cases")?.scrollTop||0]:[0,0];i.view=d,i.shown=`${u?.id}`,Je.music("menu");let m=Wa(i);Ic((u||Pc(m).line).theme);let y=async()=>{if(Ae.canInvite){await Ae.invite(n,P("inviteText"))||Tt(P("inviteCode",{code:n}));return}let M=Ae.inviteLink(n);try{await navigator.clipboard.writeText(M),Tt(P("copied"),"good")}catch{Tt(M)}},g=()=>{i.view="",at===i&&Wh()},p={s:i,list:s,isHost:a,selected:l,progress:m,enough:i.practice||s.length>=2,choose:M=>i.room.update({"meta/levelId":M}),go:M=>{i.theme=M,g()},again:g};if(Ss(`lobby ${u?"incases":"inthemes"}`,_("header",{class:"lobbyhead"},u&&a?St(`\u2190 ${P("themes")}`,()=>p.go(null),"quiet backlink"):St(P(i.practice?"back":"leave"),bs,"quiet backlink"),i.practice?null:_("div",{class:"roomcode"},_("span",null,P("room")),_("strong",null,n),St(P(Ae.canInvite?"inviteFriends":"copy"),y,"primary"))),i.practice?null:_("section",{class:"teamcard"},_("b",null,P("players",{n:s.length})),_("ul",{class:"team"},s.map(([M,R],E)=>_("li",null,_("span",{class:"lensdot",style:`background:${Cr[E%6]}`}),fi(R.name),M===t?` (${P("you")})`:"",M===r?` ${P("host")}`:"",R.voice?R.muted?" \u{1F507}":" \u{1F3A4}":""))),Ae.voice?St(i.voice.on?i.voice.muted?P("unmute"):P("mute"):P("voiceOn"),pm):null,_("p",{class:"small"},P(p.enough?"roomSaves":"waitFriends"))),c&&!a?_("p",{class:"notice"},P("steamOnly")):u?fM(u,p):a?dM(p):_("p",{class:"notice"},P("hostPicks"))),h){Ms.querySelector(".lobby").scrollTop=f[0];let M=Ms.querySelector(".cases");M&&(M.scrollTop=f[1])}}var xm=(i,e)=>Pc(e,Zn().filter(t=>t.line===i));function dM({progress:i,choose:e,go:t,selected:n}){let s=Zi(),r=En(Dc()),a=o=>{Je.play("paper"),t(o.id),(!n||Er(n)!==o)&&e(xm(o,i).id)};return _("div",{class:"themes"},_("h1",{class:"title"},P("chooseTheme")),_("div",{class:"prints"},es.map(o=>{let l=o.levels.reduce((u,d)=>u+(i[d.id]||0),0),c=o.levels.filter(u=>i[u.id]).length;return _("button",{class:"print","data-theme":o.id,style:_m(o.theme),onclick:()=>a(o)},o.picture?_("img",{src:o.picture,alt:"",width:640,height:800,loading:"lazy"}):_("i",{class:"noimg"}),_("b",null,Re(o.name)),_("span",null,Re(o.blurb)),_("em",null,P("themeDone",{n:c,total:o.levels.length}),_("span",{class:"stars"},_("i",{class:"on"})),`${l}/${o.levels.length*3}`))})),_("button",{class:"entry daily",onclick:()=>{Je.play("paper"),t(r.line.home),e(r.id)}},_("b",null,P("daily")),_("span",null,`${Re(r.name)} (${Re(Er(r).name)})`),zh(s.daily[Tr()]||0)))}function fM(i,{s:e,isHost:t,selected:n,progress:s,enough:r,choose:a,again:o}){let l=Zi(),c=n&&Er(n)===i?n:xm(i,s),u=(M,R,E,{open:C=!0,n:A}={})=>_("button",{class:"case","aria-pressed":String(M===c.id),disabled:!t||!C,title:C?null:P("locked"),onclick:()=>{Je.play("paper"),a(M)}},A?_("i",null,String(A)):null,_("span",null,R),E),d=i.levels.map((M,R)=>{let E=t?Xa(M.id):"open";return u(M.id,Re(M.name),E==="open"?zh(s[M.id]||0):_("span",{class:"locked"},P(E==="locked"?"lockedShort":E)),{open:E!=="locked",n:R+1})}),h=ad(i)?_("div",{class:"random"},_("h3",null,P("cold")),_("p",{class:"small"},P("coldBlurb")),_("div",{class:"row"},[1,2,3].map(M=>_("button",{class:"case",disabled:!t,"aria-pressed":String(c.id.startsWith(`cold-${M}`)),onclick:()=>{Je.play("paper"),a(`cold-${M}-${Ir()}-${i.id}`)}},P(`cold${M}`))))):null,f=c.line.id===i.id,m=t&&f&&Xa(c.id)==="sealed",y=m?i.levels[c.index-1]:null,g=async()=>{await um(c.id),at===e&&e.state.meta.status==="lobby"&&o()},p=l.best[c.line.id==="cold"?"cold":c.id];return _("div",{class:"desk",style:_m(i.theme)},_("div",{class:"cases"},_("div",{class:"line"},_("h1",{class:"title"},Re(i.name)),_("p",null,Re(i.blurb))),t?null:_("p",{class:"small"},P("hostPicks")),d,h),_("aside",{class:"folder"},_("h2",null,Re(c.name)),_("p",null,Re(c.intro)),_("dl",null,_("dt",null,P("locks")),_("dd",null,String(c.puzzles.length)),_("dt",null,P("limit")),_("dd",null,Mr(Ar(c))),p?[_("dt",null,P("best")),_("dd",null,Mr(p))]:null),m?[_("p",{class:"small"},P("sealedNote",{name:Re(y.name)})),St(`\u25B6 ${P("unsealAd")}`,g,"primary big"),St(P("unsealStars"),()=>a(y.id),"primary big")]:t?St(r?P("start"):P("needTwo"),()=>Sr(c.id),"primary big",{disabled:!r||f&&!Nc(c.id,s)}):null))}function pM(){let i=at,{state:e,uid:t}=i,n=e.meta.status==="won",s=En(e.meta.levelId),r=Vh(e)===t,a=JSON.stringify(["results",e.meta.seed,e.meta.startedAt,r]);if(i.view===a)return;i.view=a;let o=Object.keys(e.wrong||{}).length,l=Object.values(e.hints||{}).map(D=>Object.keys(D||{}).filter(I=>D[I])),c=l.flat().length,u=l.flat().includes("3"),d=(e.meta.endedAt-e.meta.startedAt)/1e3,h=Ar(s)/2,f=n?u?1:1+(c===0?1:0)+(o<=1&&d<=h?1:0):0,m=`${e.meta.seed}:${e.meta.startedAt}`;if(n&&i.won!==m){i.won=m;let D=Sh({level:s,stars:f,seconds:Math.round(d),mistakes:o,hints:c,players:i.practice?1:e.meta.roster.length,locks:s.puzzles.length});setTimeout(()=>cm(D),1400),f===3&&Ae.celebrate(),!i.practice&&es.includes(s.line)&&f>(Wa(i)[s.id]||0)&&i.room.update({[`save/progress/${s.id}`]:f})}if(n&&Ja(s.id==="tutorial"?"trained":"win"),r&&i.counted!==`${m}:${n}`){i.counted=`${m}:${n}`;let D=Uc(s);On(`${n?"win":"lose"}_${D}`),On(`hint_${D}`,c),n&&(On(`secs_${D}`,d),On(`stars_${D}`,f))}Je.music("menu"),Je.play(n?"win":"lose"),n&&setTimeout(()=>Je.play("stamp"),350),Ic(s.line.theme);let y=s.id==="tutorial",g={...Wa(i)};n&&(g[s.id]=Math.max(f,g[s.id]||0));let p=s.line.levels[s.line.levels.findIndex(D=>D.id===s.id)+1],M=s.line.id==="daily",R=D=>Sr(D,{ad:!0}),E=!!(n&&p&&r&&Xa(p.id,g)==="sealed"),C=async()=>{await um(p.id)&&at===i&&i.state.meta.status==="won"&&Sr(p.id)},A=async()=>{let D=P("shareText",{date:s.id.slice(6),stars:"\u2605".repeat(f)+"\u2606".repeat(3-f),time:Mr(d)});try{await navigator.clipboard.writeText(D),Tt(P("copied"),"good")}catch{Tt(D)}},x=async()=>{let D=await Hh("rewarded");if(!at)return;if(!D){Tt(P("adFailed"),"bad");return}let I=i.room.now();await i.room.update({"meta/status":"playing","meta/startedAt":e.meta.startedAt+(I-e.meta.endedAt),"meta/endedAt":null,"meta/bonus":(e.meta.bonus||0)+300})};if(y)return i.after??=()=>pi({solo:!0}),Ss("results",_("section",{class:"folder report won"},_("h1",{class:"stamp"},P("trained")),_("p",{class:"story"},Re(s.outro)),_("ul",{class:"learned"},["learn1","learn2","learn3"].map(D=>_("li",null,P(D)))),_("div",{class:"actions"},St(P("startReal"),gm,"primary big"))));let T=()=>{i.theme=n&&!p&&s.line.id!=="cold"?null:void 0,i.room.update({...Sc,"meta/status":"lobby","meta/levelId":n&&p?p.id:s.id})};return Ss("results",_("section",{class:`folder report ${n?"won":"lost"}`},_("p",{class:"casename"},Re(s.name)),_("h1",{class:"stamp"},P(n?"won":"lost")),n?zh(f):null,_("p",{class:"story"},n?Re(s.outro):P("lostNote")),_("dl",null,_("dt",null,P("time")),_("dd",null,Mr(d)),_("dt",null,P("mistakes")),_("dd",null,String(o)),_("dt",null,P("hintsUsed")),_("dd",null,String(c))),n&&f<3?_("p",{class:"small"},P("starRule")):null,_("div",{class:"actions"},r?[E?[_("p",{class:"small"},P("sealedNext",{name:Re(p.name)})),St(`\u25B6 ${P("unsealAd")}`,C,"primary big"),St(P("unsealStars"),()=>Sr(s.id),"primary big")]:n&&p?St(P("next"),()=>Sr(p.id,{ad:!0}),"primary big"):null,n&&M?St(P("shareDaily"),A,"primary big"):null,n&&s.line.id==="cold"?St(P("another"),()=>R(`cold-${s.id[5]}-${Ir()}-${s.line.home}`),"primary big"):null,n?null:St(P("retry"),()=>R(s.id),"primary big"),!n&&i.practice&&Ae.rewardedAds?St(`\u25B6 ${P("moreTime")}`,x,"primary big"):null,n&&!E?St(P("again"),()=>R(s.id)):null,St(P("toLobby"),T)]:_("p",{class:"small"},P("waitHost")),St(i.practice?P("home"):P("leave"),bs,"quiet"))))}async function rm(){if(!(Ae.portal||Ae.desktop||Bh==="dev"||at))try{let{build:i}=await(await fetch("version.json",{cache:"no-store"})).json();i!==Bh&&!at&&sessionStorage.getItem("echo-reloaded")!==i&&(sessionStorage.setItem("echo-reloaded",i),location.reload())}catch{}}function am(){cd({stats:ys().stats,touch:Ae.touch,lang:Ci()}),Ae.personalAds(ys().ads===!0)}async function mM(){if(Qp())return;await Qh(),Mp(),di().stats===!1&&ys().stats===null&&wc({stats:!1,ads:!1}),nm(am),am(),Ae.touch&&document.documentElement.classList.add("touch");let i=async()=>Ae.storage.get("echo-name")||(await Ae.username())?.slice(0,14)||`Agent${100+Math.floor(Math.random()*900)}`,e=String(Ae.invitedRoom()).toUpperCase();Ae.onInvite(async t=>pi({nick:await i(),code:String(t).toUpperCase()})),Ii(),Ae.portal&&e?pi({nick:await i(),code:e}):Ae.instantMultiplayer?pi({nick:await i(),create:!0}):e&&Rc(()=>Cc(e)),location.hash==="#cookies"&&(history.replaceState(null,"",location.pathname+location.search),!Ae.portal&&!Ae.desktop&&Tc(at?null:Ii)),Ae.loaded(),rm(),document.addEventListener("visibilitychange",()=>{document.hidden||rm()})}var gM={access:Xa,get session(){return at},startSolo:kh,SPOTS:vh,centreZ:hi,getLevel:En,THEMES:id,GENERATORS:td,generate:nd,documentView:yc,lockView:Mc,allLevels:Zn};Bh==="test"&&(window.__game=gM);mM();
/*! For license information please see app-KKXVQK5Q.js.LEGAL.txt */
