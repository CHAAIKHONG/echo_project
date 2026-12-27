import{A as Oc,B as cd,C as _,D as Y,E as Lr,F as Dr,G as At,J as Bc,K as Xn,L as ja,M as ud,a as Qa,b as Qh,c as Mn,d as Uc,e as Rs,f as jh,g as Re,h as Rr,i as Cs,j as Nt,k as ed,l as td,m as nd,n as id,o as sd,p as ns,q as rd,r as ad,s as Cr,t as Fc,u as ni,v as Pn,w as Ir,x as od,y as Pr,z as ld}from"./chunk-52WEZU6O.js";import{a as bm}from"./chunk-WOT6VMZA.js";var hd=()=>Math.random().toString(36).slice(2,10);function dd(i,e,t){let n=e.split("/"),s=i;for(let r of n.slice(0,-1))(typeof s[r]!="object"||s[r]===null)&&(s[r]={}),s=s[r];t===null?delete s[n.at(-1)]:s[n.at(-1)]=t}function kc(){let i=Uc.get("echo-uid");i||Uc.set("echo-uid",i="p"+hd());let e=new BroadcastChannel("echo-rooms");for(let t of Mn.keys()){if(!t.startsWith("echo-room-"))continue;let n=JSON.parse(Mn.get(t));!n?.save&&Date.now()-(n?.meta?.createdAt||0)>864e5&&Mn.remove(t)}return{online:!1,uid:i,room(t){let n="echo-room-"+t,s=()=>JSON.parse(Mn.get(n)||"null"),r=null,a=()=>r&&r(s()),o=d=>d.data===t&&a(),l=d=>{let h=s()||{};d(h),Mn.set(n,JSON.stringify(h)),e.postMessage(t),queueMicrotask(a)},c={now:()=>Date.now(),get:async()=>s(),watch(d){r=d,e.addEventListener("message",o),queueMicrotask(a)},update:async d=>l(h=>Object.entries(d).forEach(([f,p])=>dd(h,f,p))),async push(d,h){let f=Date.now().toString(36)+hd();return await c.update({[`${d}/${f}`]:h}),f},present(){window.addEventListener("pagehide",u),c.update({[`players/${i}/online`]:!0})},async leave(d){window.removeEventListener("pagehide",u),e.removeEventListener("message",o),r=null,d==="room"?(Mn.remove(n),e.postMessage(t)):await c.update(d==="player"?{[`players/${i}`]:null}:{[`players/${i}/online`]:!1,[`players/${i}/left`]:!0})}},u=()=>l(d=>d.players?.[i]&&dd(d,`players/${i}/online`,!1));return c}}}async function fd(i){let[{initializeApp:e},t,n]=await Promise.all([import("./index.esm-C42ARO3Z.js"),import("./index.esm-3JNVNFOK.js"),import("./index.esm-HJTJ7ULA.js")]),s=e(i),r=t.initializeAuth(s,{persistence:[t.indexedDBLocalPersistence,t.browserLocalPersistence,t.browserSessionPersistence]});await t.signInAnonymously(r);let a=r.currentUser.uid;Rs==="meta"&&(n.forceWebSockets(),Mn.keys().filter(c=>c.startsWith("firebase:host:")).forEach(Mn.remove));let o=n.getDatabase(s),l=0;return n.onValue(n.ref(o,".info/serverTimeOffset"),c=>{l=c.val()||0}),{online:!0,uid:a,room(c){let u=n.ref(o,"rooms/"+c),d=n.ref(o,`rooms/${c}/players/${a}/online`),h=[],f={now:()=>Date.now()+l,get:async()=>(await n.get(u)).val(),watch(p){h.push(n.onValue(u,y=>p(y.val())))},update:p=>n.update(u,p),async push(p,y){let g=n.push(n.ref(o,`rooms/${c}/${p}`));return await n.set(g,y),g.key},present(){h.push(n.onValue(n.ref(o,".info/connected"),async p=>{p.val()&&(await n.onDisconnect(d).set(!1),await n.set(d,!0))}))},async leave(p){h.forEach(y=>y()),h=[],await n.onDisconnect(d).cancel(),p==="room"?await n.remove(u):p==="player"?await n.remove(n.ref(o,`rooms/${c}/players/${a}`)):await f.update({[`players/${a}/online`]:!1,[`players/${a}/left`]:!0})}};return f}}}function Nr(){let i="ABCDEFGHJKMNPQRSTUVWXYZ23456789";return Array.from({length:5},()=>i[Math.floor(Math.random()*i.length)]).join("")}var wm={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]}]};function pd(i,e){let t=Math.random().toString(36).slice(2,10),n=new Map,s=new Set,r=null,a=!1,o=Promise.resolve(),l=(h,f,p,y)=>i.push(`signals/${h}`,{from:e,sid:t,toSid:f,type:p,data:JSON.stringify(y)});function c(h){let f=n.get(h);f&&(f.pc.close(),f.audio.remove(),n.delete(h))}function u(h,f){c(h);let p=new RTCPeerConnection(wm),y=document.createElement("audio");y.autoplay=!0,document.body.append(y);let g={pc:p,audio:y,remoteSid:f,waiting:[]};return n.set(h,g),p.onicecandidate=m=>m.candidate&&l(h,f,"ice",m.candidate.toJSON()),p.ontrack=m=>{y.srcObject=m.streams[0]||new MediaStream([m.track]),y.play().catch(()=>{})},r&&r.getTracks().forEach(m=>p.addTrack(m,r)),g}async function d(h){if(h.toSid!==t)return;let f=JSON.parse(h.data),p=n.get(h.from);(!p||p.remoteSid!==h.sid)&&(p=u(h.from,h.sid));let{pc:y}=p;if(h.type==="ice"){y.remoteDescription?await y.addIceCandidate(f):p.waiting.push(f);return}h.type==="offer"&&!r&&y.addTransceiver("audio",{direction:"recvonly"}),await y.setRemoteDescription(f);for(let g of p.waiting.splice(0))await y.addIceCandidate(g);h.type==="offer"&&(await y.setLocalDescription(await y.createAnswer()),l(h.from,h.sid,"answer",y.localDescription.toJSON()))}return{muted:!1,get on(){return a},get listenOnly(){return a&&!r},async start(){try{r=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}})}catch{r=null}a=!0,await i.update({[`signals/${e}`]:null,[`players/${e}/voice`]:t})},toggleMute(){this.muted=!this.muted,r?.getAudioTracks().forEach(h=>{h.enabled=!this.muted}),i.update({[`players/${e}/muted`]:this.muted})},sync(h){if(!a)return;let f=h.players||{};for(let[p,y]of n){let g=f[p];(!g||!g.online||g.voice!==y.remoteSid)&&c(p)}for(let[p,y]of Object.entries(f)){if(p===e||!y.online||!y.voice||n.has(p)||e>p)continue;let g=u(p,y.voice);r||g.pc.addTransceiver("audio",{direction:"recvonly"}),o=o.then(async()=>{await g.pc.setLocalDescription(await g.pc.createOffer({offerToReceiveAudio:!0})),await l(p,y.voice,"offer",g.pc.localDescription.toJSON())}).catch(console.warn)}for(let[p,y]of Object.entries(h.signals?.[e]||{}))s.has(p)||(s.add(p),o=o.then(()=>d(y)).catch(console.warn),i.update({[`signals/${e}/${p}`]:null}))},stop(){a=!1,[...n.keys()].forEach(c),r?.getTracks().forEach(h=>h.stop()),r=null}}}var Jd=0,Mu=1,Kd=2;var ps=1,Qd=2,fr=3,$i=0,un=1,hn=2,Ri=0,pr=1,Qn=2,Su=3,bu=4,jd=5;var ms=100,ef=101,tf=102,nf=103,sf=104,rf=200,af=201,of=202,lf=203,wu=204,Tu=205,cf=206,uf=207,hf=208,df=209,ff=210,pf=211,mf=212,gf=213,_f=214,No=0,Uo=1,Fo=2,Zs=3,Oo=4,Bo=5,ko=6,zo=7,ol=0,xf=1,vf=2,di=0,xa=1,va=2,ya=3,gs=4,Ma=5,Sa=6,ba=7;var Eu=300,Ci=301,Yi=302,wa=303,Ta=304,Js=1e3,ri=1001,Ho=1002,kt=1003,ll=1004;var Au=1005;var bn=1006,yf=1007;var _s=1008;var Rn=1009,Ru=1010,Cu=1011,mr=1012,cl=1013,jn=1014,Tn=1015,jt=1016,ul=1017,hl=1018,xs=1020,Iu=35902,Pu=35899,Lu=1021,Du=1022,ei=1023,oi=1026,fi=1027,dl=1028,fl=1029,Zi=1030,pl=1031;var ml=1033,Ea=33776,Aa=33777,Ra=33778,Ca=33779,gl=35840,_l=35841,xl=35842,vl=35843,yl=36196,Ml=37492,Sl=37496,bl=37488,wl=37489,Ia=37490,Tl=37491,El=37808,Al=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,kl=37821,zl=36492,Hl=36494,Gl=36495,Vl=36283,Wl=36284,Pa=36285,Xl=36286;var Wr=2300,Go=2301,Lo=2302,hu=2303,du=2400,fu=2401,pu=2402;var Mf=3200;var La=0,Sf=1,Ii="",an="srgb",Xr="srgb-linear",qr="linear",yt="srgb";var Do=7680;var bf=519,wf=512,Tf=513,Ef=514,Nu=515,Af=516,Rf=517,Uu=518,Fu=519,Ou=35044;var Bu="300 es",zn=2e3,Ks=2001;function Tm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Em.Float16Array=Float16Array);function Am(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cf(){let i=$r("canvas");return i.style.display="block",i}var md={},Qs=null;function Yr(...i){let e="THREE."+i.shift();Qs?Qs("log",e,...i):console.log(e,...i)}function If(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=If(i);let e="THREE."+i.shift();if(Qs)Qs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=If(i);let e="THREE."+i.shift();if(Qs)Qs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ai(...i){let e=i.join(" ");e in md||(md[e]=!0,Ze(...i))}function Pf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Lf={[No]:No,[Fo]:ko,[Oo]:Oo,[Zs]:Bo,[Uo]:Uo,[ko]:Fo,[zo]:zo,[Bo]:Zs},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zc=Math.PI/180,Zr=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Rm(i,e){return(i%e+e)%e}function Hc(i,e,t){return(1-t)*i+t*e}function ql(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Df(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Nf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Vu=class Vu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Vu.prototype.isVector2=!0;var Fe=Vu,ci=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(d!==y||l!==h||c!==f||u!==p){let g=l*h+c*f+u*p+d*y;g<0&&(h=-h,f=-f,p=-p,y=-y,g=-g);let m=1-o;if(g<.9995){let M=Math.acos(g),A=Math.sin(M);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A,l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+y*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+p*o,d=d*m+y*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*d+l*f-c*h,e[t+1]=l*p+u*h+c*d-o*f,e[t+2]=c*p+u*f+o*h-l*d,e[t+3]=u*p-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wu=class Wu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gc.copy(this).projectOnVector(e),this.sub(Gc)}reflect(e){return this.sub(Gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wu.prototype.isVector3=!0;var $=Wu,Gc=new $,gd=new ci,Xu=class Xu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],y=s[0],g=s[3],m=s[6],M=s[1],A=s[4],T=s[7],R=s[2],E=s[5],x=s[8];return r[0]=a*y+o*M+l*R,r[3]=a*g+o*A+l*E,r[6]=a*m+o*T+l*x,r[1]=c*y+u*M+d*R,r[4]=c*g+u*A+d*E,r[7]=c*m+u*T+d*x,r[2]=h*y+f*M+p*R,r[5]=h*g+f*A+p*E,r[8]=h*m+f*T+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return e[0]=d*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xu.prototype.isMatrix3=!0;var Ke=Xu,Vc=new Ke,_d=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){let i={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===yt&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xr]:{primaries:e,whitePoint:n,transfer:qr,toXYZ:_d,fromXYZ:xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:_d,fromXYZ:xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var at=Cm();function Ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,Vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=$r("canvas")),Is.width=e.width,Is.height=e.height;let s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ti(t[n]/255)*255):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Im=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Pm=0,Xc=new $,wn=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,r=bn,a=_s,o=ei,l=Rn,c=i.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=vs(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Js:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Js:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Eu;wn.DEFAULT_ANISOTROPY=1;var qu=class qu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,T=(f+1)/2,R=(m+1)/2,E=(u+h)/4,x=(d+y)/4,w=(p+g)/4;return A>T&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=E/n,r=x/n):T>R?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=E/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-p)*(g-p)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-y)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qu.prototype.isVector4=!0;var Ct=qu,Wo=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jr=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var al=class al{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,p,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,p,y,g)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,p,y,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=p,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new al().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,y=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+p*c,t[5]=h-y*c,t[9]=-o*l,t[2]=y-h*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h+y*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=y+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,p=c*u,y=c*d;t[0]=h-y*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,y=o*d;t[0]=l*u,t[4]=p*c-f,t[8]=h*c+y,t[1]=l*d,t[5]=y*c+h,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=y-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+p,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,f=a*c,p=o*l,y=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+y,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Dm)}lookAt(e,t,n){let s=this.elements;return Ln.subVectors(e,t),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Fi.crossVectors(n,Ln),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Fi.crossVectors(n,Ln)),Fi.normalize(),eo.crossVectors(Ln,Fi),s[0]=Fi.x,s[4]=eo.x,s[8]=Ln.x,s[1]=Fi.y,s[5]=eo.y,s[9]=Ln.y,s[2]=Fi.z,s[6]=eo.z,s[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],y=n[6],g=n[10],m=n[14],M=n[3],A=n[7],T=n[11],R=n[15],E=s[0],x=s[4],w=s[8],D=s[12],I=s[1],W=s[5],X=s[9],k=s[13],L=s[2],Z=s[6],oe=s[10],J=s[14],fe=s[3],te=s[7],pe=s[11],Me=s[15];return r[0]=a*E+o*I+l*L+c*fe,r[4]=a*x+o*W+l*Z+c*te,r[8]=a*w+o*X+l*oe+c*pe,r[12]=a*D+o*k+l*J+c*Me,r[1]=u*E+d*I+h*L+f*fe,r[5]=u*x+d*W+h*Z+f*te,r[9]=u*w+d*X+h*oe+f*pe,r[13]=u*D+d*k+h*J+f*Me,r[2]=p*E+y*I+g*L+m*fe,r[6]=p*x+y*W+g*Z+m*te,r[10]=p*w+y*X+g*oe+m*pe,r[14]=p*D+y*k+g*J+m*Me,r[3]=M*E+A*I+T*L+R*fe,r[7]=M*x+A*W+T*Z+R*te,r[11]=M*w+A*X+T*oe+R*pe,r[15]=M*D+A*k+T*J+R*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],y=e[7],g=e[11],m=e[15],M=l*f-c*h,A=o*f-c*d,T=o*h-l*d,R=a*f-c*u,E=a*h-l*u,x=a*d-o*u;return t*(y*M-g*A+m*T)-n*(p*M-g*R+m*E)+s*(p*A-y*R+m*x)-r*(p*T-y*E+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],y=e[13],g=e[14],m=e[15],M=t*o-n*a,A=t*l-s*a,T=t*c-r*a,R=n*l-s*o,E=n*c-r*o,x=s*c-r*l,w=u*y-d*p,D=u*g-h*p,I=u*m-f*p,W=d*g-h*y,X=d*m-f*y,k=h*m-f*g,L=M*k-A*X+T*W+R*I-E*D+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/L;return e[0]=(o*k-l*X+c*W)*Z,e[1]=(s*X-n*k-r*W)*Z,e[2]=(y*x-g*E+m*R)*Z,e[3]=(h*E-d*x-f*R)*Z,e[4]=(l*I-a*k-c*D)*Z,e[5]=(t*k-s*I+r*D)*Z,e[6]=(g*T-p*x-m*A)*Z,e[7]=(u*x-h*T+f*A)*Z,e[8]=(a*X-o*I+c*w)*Z,e[9]=(n*I-t*X-r*w)*Z,e[10]=(p*E-y*T+m*M)*Z,e[11]=(d*T-u*E-f*M)*Z,e[12]=(o*D-a*W-l*w)*Z,e[13]=(t*W-n*D+s*w)*Z,e[14]=(y*A-p*R-g*M)*Z,e[15]=(u*R-d*A+h*M)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,y=a*u,g=a*d,m=o*d,M=l*c,A=l*u,T=l*d,R=n.x,E=n.y,x=n.z;return s[0]=(1-(y+m))*R,s[1]=(f+T)*R,s[2]=(p-A)*R,s[3]=0,s[4]=(f-T)*E,s[5]=(1-(h+m))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(p+A)*x,s[9]=(g-M)*x,s[10]=(1-(h+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),l=Ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,u=1/o,d=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,t.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=zn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===zn)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ks)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===zn)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ks)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};al.prototype.isMatrix4=!0;var Mt=al,Ps=new $,qn=new Mt,Lm=new $(0,0,0),Dm=new $(1,1,1),Fi=new $,eo=new $,Ln=new $,vd=new Mt,yd=new ci,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yd.setFromEuler(this),this.setFromQuaternion(yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nm=0,Md=new $,Ls=new ci,yi=new Mt,to=new $,Ur=new $,Um=new $,Fm=new ci,Sd=new $(1,0,0),bd=new $(0,1,0),wd=new $(0,0,1),Td={type:"added"},Om={type:"removed"},Ds={type:"childadded",child:null},qc={type:"childremoved",child:null},$c=!0,Yc=!0,qt=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new $,t=new Hn,n=new ci,s=new $(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new Ke}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=$c,this.matrixWorldAutoUpdate=Yc,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return Md.copy(e).applyQuaternion(this.quaternion),this.position.add(Md.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?to.copy(e):to.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Ur,to,this.up):yi.lookAt(to,Ur,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(yi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Om),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$c=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yc=e}};qt.DEFAULT_UP=new $(0,1,0);var Qt=class extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},is={h:0,s:0,l:0};function Zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Rm(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zc(a,r,e+1/3),this.g=Zc(a,r,e),this.b=Zc(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=Uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return at.workingToColorSpace(_n.copy(this),e),Math.round(ut(_n.r*255,0,255))*65536+Math.round(ut(_n.g*255,0,255))*256+Math.round(ut(_n.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=an){at.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(is),$n.s===0&&($n.h=is.h),is.s===0&&(is.h=$n.h);let n=Hc($n.h,is.h,t),s=Hc($n.s,is.s,t),r=Hc($n.l,is.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new He;He.NAMES=Uf;var Kr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ls=class extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new $,Mi=new $,Jc=new $,Si=new $,Ns=new $,Us=new $,Ed=new $,Kc=new $,Qc=new $,jc=new $,eu=new Ct,tu=new Ct,nu=new Ct,nr=class i{constructor(e=new $,t=new $,n=new $){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Mi.subVectors(n,t),Jc.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Mi),l=Yn.dot(Jc),c=Mi.dot(Mi),u=Mi.dot(Jc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return eu.setScalar(0),tu.setScalar(0),nu.setScalar(0),eu.fromBufferAttribute(e,t),tu.fromBufferAttribute(e,n),nu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(eu,r.x),a.addScaledVector(tu,r.y),a.addScaledVector(nu,r.z),a}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Mi.subVectors(e,t),Yn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Yn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,n),Us.subVectors(r,n),Kc.subVectors(e,n);let l=Ns.dot(Kc),c=Us.dot(Kc);if(l<=0&&c<=0)return t.copy(n);Qc.subVectors(e,s);let u=Ns.dot(Qc),d=Us.dot(Qc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ns,a);jc.subVectors(e,r);let f=Ns.dot(jc),p=Us.dot(jc);if(p>=0&&f<=p)return t.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Us,o);let g=u*p-f*d;if(g<=0&&d-u>=0&&f-p>=0)return Ed.subVectors(r,s),o=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(Ed,o);let m=1/(g+y+h);return a=y*m,o=h*m,t.copy(n).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ui=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fr),io.subVectors(this.max,Fr),Fs.subVectors(e.a,Fr),Os.subVectors(e.b,Fr),Bs.subVectors(e.c,Fr),!iu(km,Fs,Os,Bs,io)))return!1;Oi.subVectors(Os,Fs),Bi.subVectors(Bs,Os),ss.subVectors(Fs,Bs);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ss.z,ss.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ss.z,0,-ss.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ss.y,ss.x,0];return iu(t,Fs,Os,Bs,io)?(so.crossVectors(Oi,Bi),t=[so.x,so.y,so.z],iu(t,Fs,Os,Bs,io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new $,new $,new $,new $,new $,new $,new $,new $],Zn=new $,no=new ui,Fs=new $,Os=new $,Bs=new $,Oi=new $,Bi=new $,ss=new $,Fr=new $,io=new $,so=new $,rs=new $,km=[1,0,0,0,1,0,0,0,1];function iu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Xt=new $,ro=new Fe,zm=0,xn=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=e!==void 0?$l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Df(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.array)}};var ir=class extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sr=class extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hm=new ui,Or=new $,su=new $,Ei=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Or.subVectors(e,this.center);let t=Or.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Or.copy(e.center).add(su)),this.expandByPoint(Or.copy(e.center).sub(su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gm=0,kn=new Mt,ru=new qt,ks=new $,Dn=new ui,Br=new ui,ii=new $,ao=new $,oo=new $,zt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)?sr:ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return ru.lookAt(e),ru.updateMatrix(),this.applyMatrix4(ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,Dn.min),oo.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(ao.addVectors(Dn.min,Br.min),oo.addVectors(Dn.max,Br.max),Dn.expandByPoint(ao),Dn.expandByPoint(oo)):(Dn.expandByPoint(Br.min),Dn.expandByPoint(Br.max))}Dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ii.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ii));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ii.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(e,c),ii.add(ks)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new $,l[D]=new $;let u=new $,d=new $,h=new $,f=new Fe,p=new Fe,y=new Fe,g=new $,m=new $;function M(D,I,W){c[D]=c[I]=c[W]=1,u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,W),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,I),y.fromBufferAttribute(r,W),d.sub(u),h.sub(u),p.sub(f),y.sub(f);let X=1/(p.x*y.y-y.x*p.y);isFinite(X)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(h,-p.y).multiplyScalar(X),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-y.x).multiplyScalar(X),o[D].add(g),o[I].add(g),o[W].add(g),l[D].add(m),l[I].add(m),l[W].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let D=0,I=A.length;D<I;++D){let W=A[D],X=W.start,k=W.count;for(let L=X,Z=Math.min(e.count,X+k);L<Z;L+=3)M(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let T=new $,R=new $,E=new $,x=new $;function w(D){E.fromBufferAttribute(s,D),x.copy(E);let I=o[D];T.copy(I),T.sub(E.multiplyScalar(E.dot(I))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),R.crossVectors(x,I);let X=R.dot(l[D])<0?-1:1;a.setXYZW(D,T.x,T.y,T.z,X)}for(let D=0,I=n.count;D<I;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new $,r=new $,a=new $,o=new $,l=new $,c=new $,u=new $,d=new $;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*u;for(let m=0;m<u;m++)h[p++]=c[f++]}return new xn(h,u,d)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ou,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ad(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ad(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ad(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new $,rr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?$l(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Yr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Yr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Df(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nf(e,this.data.array)}},au=new $,Vm=new $,Wm=new Ke,Jn=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=au.subVectors(n,t).cross(Vm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(au),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wm.getNormalMatrix(e),s=this.coplanarPoint(au).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xm=0,Kn=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=pr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Tu,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zi=class extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zs,kr=new $,Hs=new $,Gs=new $,Vs=new Fe,zr=new Fe,Ff=new Mt,lo=new $,Hr=new $,co=new $,Rd=new Fe,ou=new Fe,Cd=new Fe,cs=class extends qt{constructor(e=new zi){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qr(t,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new rr(n,3,0,!1)),zs.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=zs,this.material=e,this.center=new Fe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),Ff.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;uo(lo.set(-.5,-.5,0),Gs,a,Hs,s,r),uo(Hr.set(.5,-.5,0),Gs,a,Hs,s,r),uo(co.set(.5,.5,0),Gs,a,Hs,s,r),Rd.set(0,0),ou.set(1,0),Cd.set(1,1);let o=e.ray.intersectTriangle(lo,Hr,co,!1,kr);if(o===null&&(uo(Hr.set(-.5,.5,0),Gs,a,Hs,s,r),ou.set(0,1),o=e.ray.intersectTriangle(lo,co,Hr,!1,kr),o===null))return;let l=e.ray.origin.distanceTo(kr);l<e.near||l>e.far||t.push({distance:l,point:kr.clone(),uv:nr.getInterpolation(kr,lo,Hr,co,Rd,ou,Cd,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function uo(i,e,t,n,s,r){Vs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(zr.x=r*Vs.x-s*Vs.y,zr.y=s*Vs.x+r*Vs.y):zr.copy(Vs),i.copy(e),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(Ff)}var wi=new $,lu=new $,ho=new $,fo=new $,ar=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lu.copy(e).add(t).multiplyScalar(.5),ho.copy(t).sub(e).normalize(),fo.copy(this.origin).sub(lu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ho),o=fo.dot(this.direction),l=-fo.dot(ho),c=fo.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lu).addScaledVector(ho,h),f}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,y=t.y-a.y,g=t.z-a.z,m=n.x-a.x,M=n.y-a.y,A=n.z-a.z,T=Math.abs(l),R=Math.abs(c),E=Math.abs(u),x,w,D,I,W,X,k,L,Z,oe,J,fe;if(T>=R&&T>=E?(D=l,X=d,Z=p,fe=m,l>=0?(x=c,w=u,I=h,W=f,k=y,L=g,oe=M,J=A):(x=u,w=c,I=f,W=h,k=g,L=y,oe=A,J=M)):R>=E?(D=c,X=h,Z=y,fe=M,c>=0?(x=u,w=l,I=f,W=d,k=g,L=p,oe=A,J=m):(x=l,w=u,I=d,W=f,k=p,L=g,oe=m,J=A)):(D=u,X=f,Z=g,fe=A,u>=0?(x=l,w=c,I=d,W=h,k=p,L=y,oe=m,J=M):(x=c,w=l,I=h,W=d,k=y,L=p,oe=M,J=m)),D===0)return null;let te=x/D,pe=w/D,Me=1/D,Ee=I-te*X,Je=W-pe*X,le=k-te*Z,ve=L-pe*Z,Pe=oe-te*fe,De=J-pe*fe,Se=Pe*ve-De*le,We=Ee*De-Je*Pe,ht=le*Je-ve*Ee;if(s){if(Se<0||We<0||ht<0)return null}else if((Se<0||We<0||ht<0)&&(Se>0||We>0||ht>0))return null;let ke=Se+We+ht;if(ke===0)return null;let st=Me*(Se*X+We*Z+ht*fe);return(ke>0?st<0:st>0)?null:this.at(st/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Id=new Mt,as=new ar,po=new Ei,Pd=new $,mo=new $,go=new $,_o=new $,Ld=new $,Dd=new $,Nd=new $,xo=new Fe,vo=new Fe,yo=new Fe,cu=new Ct,Mo=new Ct,Ud=new $,So=new $,je=class extends qt{constructor(e=new zt,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Mo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(cu.fromBufferAttribute(a[c],t),o?Mo.addScaledVector(cu,d):Mo.addScaledVector(cu.sub(n),d))}n.add(Mo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(po.containsPoint(as.origin)===!1&&(as.intersectSphere(po,Pd)===null||as.origin.distanceToSquared(Pd)>(e.far-e.near)**2))&&(Id.copy(r).invert(),as.copy(e.ray).applyMatrix4(Id),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=h.length;p<y;p++){let g=h[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let T=M,R=A;T<R;T+=3){let E=o.getX(T),x=o.getX(T+1),w=o.getX(T+2);s=bo(this,m,e,n,c,u,d,E,x,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let M=o.getX(g),A=o.getX(g+1),T=o.getX(g+2);s=bo(this,a,e,n,c,u,d,M,A,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=h.length;p<y;p++){let g=h[p],m=a[g.materialIndex],M=Math.max(g.start,f.start),A=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let T=M,R=A;T<R;T+=3){let E=T,x=T+1,w=T+2;s=bo(this,m,e,n,c,u,d,E,x,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=p,m=y;g<m;g+=3){let M=g,A=g+1,T=g+2;s=bo(this,a,e,n,c,u,d,M,A,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function qm(i,e,t,n,s,r,a,o){let l;if(e.side===un?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===$i,o),l===null)return null;So.copy(o),So.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(So);return c<t.near||c>t.far?null:{distance:c,point:So.clone(),object:i}}function bo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,mo),i.getVertexAttribute("position",l,go),i.getVertexAttribute("position",c,_o);let u=qm(i,e,t,n,mo,go,_o,Ud);if(u){let d=new $;nr.getBarycoord(Ud,mo,go,_o,d),s&&(i.getVertexAttribute("uv",o,xo),i.getVertexAttribute("uv",l,vo),i.getVertexAttribute("uv",c,yo),u.uv=new Fe().addScaledVector(xo,d.x).addScaledVector(vo,d.y).addScaledVector(yo,d.z)),r&&(i.getVertexAttribute("uv1",o,xo),i.getVertexAttribute("uv1",l,vo),i.getVertexAttribute("uv1",c,yo),u.uv1=new Fe().addScaledVector(xo,d.x).addScaledVector(vo,d.y).addScaledVector(yo,d.z)),a&&(i.getVertexAttribute("normal",o,Ld),i.getVertexAttribute("normal",l,Dd),i.getVertexAttribute("normal",c,Nd),u.normal=new $().addScaledVector(Ld,d.x).addScaledVector(Dd,d.y).addScaledVector(Nd,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new $,materialIndex:0};nr.getNormal(mo,go,_o,h.normal),u.face=h,u.barycoord=d}return u}var jr=class extends wn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,u=kt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class extends xn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new Mt,Fd=new Mt,wo=[],Od=new ui,$m=new Mt,Gr=new je,Vr=new Ei,us=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ui),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Od.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(Od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Vr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),Fd.multiplyMatrices(n,Ws),Gr.matrixWorld=Fd,Gr.raycast(e,wo);for(let a=0,o=wo.length;a<o;a++){let l=wo[a];l.instanceId=r,l.object=this,t.push(l)}wo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jr(new Float32Array(s*this.count),s,this.count,dl,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new Ei,Ym=new Fe(.5,.5),To=new $,Hi=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],y=r[9],g=r[10],m=r[11],M=r[12],A=r[13],T=r[14],R=r[15];if(s[0].setComponents(c-a,f-u,m-p,R-M).normalize(),s[1].setComponents(c+a,f+u,m+p,R+M).normalize(),s[2].setComponents(c+o,f+d,m+y,R+A).normalize(),s[3].setComponents(c-o,f-d,m-y,R-A).normalize(),n)s[4].setComponents(l,h,g,T).normalize(),s[5].setComponents(c-l,f-h,m-g,R-T).normalize();else if(s[4].setComponents(c-l,f-h,m-g,R-T).normalize(),t===zn)s[5].setComponents(c+l,f+h,m+g,R+T).normalize();else if(t===Ks)s[5].setComponents(l,h,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=Ym.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bd=new Mt,qo=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hi),n[s].setFromProjectionMatrix(Bd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var lr=class extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kd=new Mt,mu=new ar,Eo=new Ei,Ao=new $,ea=class extends qt{constructor(e=new zt,t=new lr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;kd.copy(s).invert(),mu.copy(e.ray).applyMatrix4(kd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,y=f;p<y;p++){let g=c.getX(p);Ao.fromBufferAttribute(d,g),zd(Ao,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,y=f;p<y;p++)Ao.fromBufferAttribute(d,p),zd(Ao,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zd(i,e,t,n,s,r,a){let o=mu.distanceSqToPoint(i);if(o<t){let l=new $;mu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ta=class extends wn{constructor(e=[],t=Ci,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},na=class extends wn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends wn{constructor(e,t,n=jn,s,r,a,o=kt,l=kt,c,u=oi,d=1){if(u!==oi&&u!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ia=class extends Ai{constructor(e,t=jn,n=Ci,s,r,a=kt,o=kt,l,c=oi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sa=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},An=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function p(y,g,m,M,A,T,R,E,x,w,D){let I=T/x,W=R/w,X=T/2,k=R/2,L=E/2,Z=x+1,oe=w+1,J=0,fe=0,te=new $;for(let pe=0;pe<oe;pe++){let Me=pe*W-k;for(let Ee=0;Ee<Z;Ee++){let Je=Ee*I-X;te[y]=Je*M,te[g]=Me*A,te[m]=L,c.push(te.x,te.y,te.z),te[y]=0,te[g]=0,te[m]=E>0?1:-1,u.push(te.x,te.y,te.z),d.push(Ee/x),d.push(1-pe/w),J+=1}}for(let pe=0;pe<w;pe++)for(let Me=0;Me<x;Me++){let Ee=h+Me+Z*pe,Je=h+Me+Z*(pe+1),le=h+(Me+1)+Z*(pe+1),ve=h+(Me+1)+Z*pe;l.push(Ee,Je,ve),l.push(Je,le,ve),fe+=6}o.addGroup(f,fe,D),f+=fe,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ra=class i extends zt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,p=n*2+r,y=s+1,g=new $,m=new $;for(let M=0;M<=p;M++){let A=0,T=0,R=0,E=0;if(M<=n){let D=M/n,I=D*Math.PI/2;T=-u-e*Math.cos(I),R=e*Math.sin(I),E=-e*Math.cos(I),A=D*d}else if(M<=n+r){let D=(M-n)/r;T=-u+D*t,R=e,E=0,A=d+D*h}else{let D=(M-n-r)/n,I=D*Math.PI/2;T=u+e*Math.sin(I),R=e*Math.cos(I),E=e*Math.sin(I),A=d+h+D*d}let x=Math.max(0,Math.min(1,A/f)),w=0;M===0?w=-.5/s:M===p&&(w=.5/s);for(let D=0;D<=s;D++){let I=D/s,W=I*Math.PI*2,X=Math.sin(W),k=Math.cos(W);m.x=-R*k,m.y=T,m.z=R*X,o.push(m.x,m.y,m.z),g.set(-R*k,E,R*X),g.normalize(),l.push(g.x,g.y,g.z),c.push(I+w,x)}if(M>0){let D=(M-1)*y;for(let I=0;I<s;I++){let W=D+I,X=D+I+1,k=M*y+I,L=M*y+I+1;a.push(W,X,k),a.push(X,L,k)}}}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},aa=class i extends zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new $,u=new Fe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},on=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,y=[],g=n/2,m=0;M(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function M(){let T=new $,R=new $,E=0,x=(t-e)/n;for(let w=0;w<=r;w++){let D=[],I=w/r,W=I*(t-e)+e;for(let X=0;X<=s;X++){let k=X/s,L=k*l+o,Z=Math.sin(L),oe=Math.cos(L);R.x=W*Z,R.y=-I*n+g,R.z=W*oe,d.push(R.x,R.y,R.z),T.set(Z,x,oe).normalize(),h.push(T.x,T.y,T.z),f.push(k,1-I),D.push(p++)}y.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){let I=y[D][w],W=y[D+1][w],X=y[D+1][w+1],k=y[D][w+1];(e>0||D!==0)&&(u.push(I,W,k),E+=3),(t>0||D!==r-1)&&(u.push(W,X,k),E+=3)}c.addGroup(m,E,0),m+=E}function A(T){let R=p,E=new Fe,x=new $,w=0,D=T===!0?e:t,I=T===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,g*I,0),h.push(0,I,0),f.push(.5,.5),p++;let W=p;for(let X=0;X<=s;X++){let L=X/s*l+o,Z=Math.cos(L),oe=Math.sin(L);x.x=D*oe,x.y=g*I,x.z=D*Z,d.push(x.x,x.y,x.z),h.push(0,I,0),E.x=Z*.5+.5,E.y=oe*.5*I+.5,f.push(E.x,E.y),p++}for(let X=0;X<s;X++){let k=R+X,L=W+X;T===!0?u.push(L,L+1,k):u.push(L+1,L,k),w+=3}c.addGroup(m,w,T===!0?1:2),m+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hs=class i extends on{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oa=class i extends zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ft(r,3)),this.setAttribute("normal",new ft(r.slice(),3)),this.setAttribute("uv",new ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let A=new $,T=new $,R=new $;for(let E=0;E<t.length;E+=3)f(t[E+0],A),f(t[E+1],T),f(t[E+2],R),l(A,T,R,M)}function l(M,A,T,R){let E=R+1,x=[];for(let w=0;w<=E;w++){x[w]=[];let D=M.clone().lerp(T,w/E),I=A.clone().lerp(T,w/E),W=E-w;for(let X=0;X<=W;X++)X===0&&w===E?x[w][X]=D:x[w][X]=D.clone().lerp(I,X/W)}for(let w=0;w<E;w++)for(let D=0;D<2*(E-w)-1;D++){let I=Math.floor(D/2);D%2===0?(h(x[w][I+1]),h(x[w+1][I]),h(x[w][I])):(h(x[w][I+1]),h(x[w+1][I+1]),h(x[w+1][I]))}}function c(M){let A=new $;for(let T=0;T<r.length;T+=3)A.x=r[T+0],A.y=r[T+1],A.z=r[T+2],A.normalize().multiplyScalar(M),r[T+0]=A.x,r[T+1]=A.y,r[T+2]=A.z}function u(){let M=new $;for(let A=0;A<r.length;A+=3){M.x=r[A+0],M.y=r[A+1],M.z=r[A+2];let T=g(M)/2/Math.PI+.5,R=m(M)/Math.PI+.5;a.push(T,1-R)}p(),d()}function d(){for(let M=0;M<a.length;M+=6){let A=a[M+0],T=a[M+2],R=a[M+4],E=Math.max(A,T,R),x=Math.min(A,T,R);E>.9&&x<.1&&(A<.2&&(a[M+0]+=1),T<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function f(M,A){let T=M*3;A.x=e[T+0],A.y=e[T+1],A.z=e[T+2]}function p(){let M=new $,A=new $,T=new $,R=new $,E=new Fe,x=new Fe,w=new Fe;for(let D=0,I=0;D<r.length;D+=9,I+=6){M.set(r[D+0],r[D+1],r[D+2]),A.set(r[D+3],r[D+4],r[D+5]),T.set(r[D+6],r[D+7],r[D+8]),E.set(a[I+0],a[I+1]),x.set(a[I+2],a[I+3]),w.set(a[I+4],a[I+5]),R.copy(M).add(A).add(T).divideScalar(3);let W=g(R);y(E,I+0,M,W),y(x,I+2,A,W),y(w,I+4,T,W)}}function y(M,A,T,R){R<0&&M.x===1&&(a[A]=M.x-1),T.x===0&&T.z===0&&(a[A]=R/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},la=class i extends oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ca=class i extends oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Gi=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],p=[],y=[],g=[];for(let m=0;m<u;m++){let M=m*h-a;for(let A=0;A<c;A++){let T=A*d-r;p.push(T,-M,0),y.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let A=M+c*m,T=M+c*(m+1),R=M+1+c*(m+1),E=M+1+c*m;f.push(A,T,E),f.push(T,R,E)}this.setIndex(f),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(y,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ds=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new $,h=new $,f=[],p=[],y=[],g=[];for(let m=0;m<=n;m++){let M=[],A=m/n,T=a+A*o,R=e*Math.cos(T),E=Math.sqrt(e*e-R*R),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let D=w/t,I=s+D*r;d.x=-E*Math.cos(I),d.y=R,d.z=E*Math.sin(I),p.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),g.push(D+x,1-A),M.push(c++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let A=u[m][M+1],T=u[m][M],R=u[m+1][M],E=u[m+1][M+1];(m!==0||a>0)&&f.push(A,T,E),(m!==n-1||l<Math.PI)&&f.push(T,R,E)}this.setIndex(f),this.setAttribute("position",new ft(p,3)),this.setAttribute("normal",new ft(y,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fs=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new $,f=new $,p=new $;for(let y=0;y<=n;y++){let g=a+y/n*o;for(let m=0;m<=s;m++){let M=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,M=(s+1)*(y-1)+g-1,A=(s+1)*(y-1)+g,T=(s+1)*y+g;l.push(m,M,T),l.push(M,A,T)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Hd(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Hd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Hd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ku(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Pi={clone:ys,merge:vn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wt=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new $().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cr=class extends Wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},hi=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ua=class extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$o=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yo=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zo=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fu:r=e,o=2*t-n;break;case pu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:a=e,l=2*n-t;break;case pu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),y=p*p,g=y*p,m=-h*g+2*h*y-h*p,M=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*p+1,A=(-1-f)*g+(1.5+f)*y+.5*p,T=f*g-f*y;for(let R=0;R!==o;++R)r[R]=m*a[u+R]+M*a[c+R]+A*a[l+R]+T*a[d+R];return r}},Jo=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Ko=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qo=class extends Vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),y=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*p;return r}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let y=a[c+p],g=a[l+p],m=f*h+p*2,M=d[m],A=d[m+1],T=e*h+p*2,R=u[T],E=u[T+1],x=jm(n,t,M,R,s);r[p]=Of(x,y,A,E,g)}return r}};function Of(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Of(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Qm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ro(e.settings)&&(n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wr:t=this.InterpolantFactoryMethodDiscrete;break;case Go:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break;case hu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wr;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return hu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ro(this.settings)&&(Gd(this.settings.inTangents,e),Gd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ro(this.settings)&&(Vd(this.settings.inTangents,e),Vd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Am(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let y=t[d+p];if(y!==t[h+p]||y!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Vd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Go;var Wi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Wr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var jo=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};jo.prototype.ValueTypeName="color";var el=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="number";var tl=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},ha=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Wr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="vector";var il=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new il,sl=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},da=class extends ur{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},uu=new Mt,Wd=new $,Xd=new $,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wd),Xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(uu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Co=new $,Io=new ci,si=new $,pa=class extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Co,Io,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Io,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Co,Io,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Co,Io,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ki=new $,qd=new Fe,$d=new Fe,ln=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ki.x,ki.y).multiplyScalar(-e/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-e/ki.z)}getViewSize(e,t){return this.getViewBounds(e,qd,$d),t.subVectors($d,qd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gu=class extends fa{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Zr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ma=class extends ur{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new gu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_u=class extends fa{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0}},qi=class extends ur{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _u}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hr=class extends pa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var qs=-90,$s=1,dr=class extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(qs,$s,e,t);s.layers=this.layers,this.add(s);let r=new ln(qs,$s,e,t);r.layers=this.layers,this.add(r);let a=new ln(qs,$s,e,t);a.layers=this.layers,this.add(a);let o=new ln(qs,$s,e,t);o.layers=this.layers,this.add(o);let l=new ln(qs,$s,e,t);l.layers=this.layers,this.add(l);let c=new ln(qs,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rl=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ga=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=e0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function e0(){this._document.hidden===!1&&this.reset()}var zu="\\[\\]\\.:\\/",t0=new RegExp("["+zu+"]","g"),Hu="[^"+zu+"]",n0="[^"+zu.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",Hu),s0=/(WCOD+)?/.source.replace("WCOD",n0),r0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hu),a0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hu),o0=new RegExp("^"+i0+s0+r0+a0+"$"),l0=["material","materials","bones","map"],Po=["__proto__","constructor","prototype"],xu=class{constructor(e,t,n){let s=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t0,"")}static parseTrackName(e){let t=o0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Po.includes(n)||Po.includes(t.objectIndex)||Po.includes(s)||Po.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=xu;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MM=new Float32Array(1);var Yd=new Mt,_a=class{constructor(e,t,n=0,s=1/0){this.ray=new ar(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yd),this}intersectObject(e,t=!0,n=[]){return vu(e,this,n,t),n.sort(Zd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vu(e[s],this,n,t);return n.sort(Zd),n}};function Zd(i,e){return i.distance-e.distance}function vu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)vu(r[a],e,t,!0)}}var $u=class $u{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};$u.prototype.isMatrix2=!0;var yu=$u;function Gu(i,e,t,n){let s=c0(n);switch(t){case Lu:return i*e;case dl:return i*e/s.components*s.byteLength;case fl:return i*e/s.components*s.byteLength;case Zi:return i*e*2/s.components*s.byteLength;case pl:return i*e*2/s.components*s.byteLength;case Du:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case ml:return i*e*4/s.components*s.byteLength;case Ea:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:case vl:return Math.max(i,16)*Math.max(e,8)/4;case gl:case xl:return Math.max(i,8)*Math.max(e,8)/2;case yl:case Ml:case bl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Ia:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zl:case Hl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Pa:case Xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c0(i){switch(i){case Rn:case Ru:return{byteLength:1,components:1};case mr:case Cu:case jt:return{byteLength:2,components:1};case ul:case hl:return{byteLength:2,components:4};case jn:case cl:case Tn:return{byteLength:4,components:1};case Iu:case Pu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ap(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function m0(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let y=h[f],g=h[p];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,h[f]=g)}h.length=f+1;for(let p=0,y=h.length;p<y;p++){let g=h[p];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var g0=`#ifdef USE_ALPHAHASH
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
}`,nt={alphahash_fragment:g0,alphahash_pars_fragment:_0,alphamap_fragment:x0,alphamap_pars_fragment:v0,alphatest_fragment:y0,alphatest_pars_fragment:M0,aomap_fragment:S0,aomap_pars_fragment:b0,batching_pars_vertex:w0,batching_vertex:T0,begin_vertex:E0,beginnormal_vertex:A0,bsdfs:R0,iridescence_fragment:C0,bumpmap_pars_fragment:I0,clipping_planes_fragment:P0,clipping_planes_pars_fragment:L0,clipping_planes_pars_vertex:D0,clipping_planes_vertex:N0,color_fragment:U0,color_pars_fragment:F0,color_pars_vertex:O0,color_vertex:B0,common:k0,defaultnormal_vertex:z0,displacementmap_pars_vertex:H0,displacementmap_vertex:G0,emissivemap_fragment:V0,emissivemap_pars_fragment:W0,colorspace_fragment:X0,colorspace_pars_fragment:q0,envmap_fragment:$0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:Z0,envmap_pars_vertex:J0,envmap_physical_pars_fragment:og,envmap_vertex:K0,fog_vertex:Q0,fog_pars_vertex:j0,fog_fragment:eg,fog_pars_fragment:tg,gradientmap_pars_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:ag,lights_toon_fragment:lg,lights_toon_pars_fragment:cg,lights_phong_fragment:ug,lights_phong_pars_fragment:hg,lights_physical_fragment:dg,lights_physical_pars_fragment:fg,lights_fragment_begin:pg,lights_fragment_maps:mg,lights_fragment_end:gg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:vg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:Mg,map_fragment:Sg,map_pars_fragment:bg,map_particle_fragment:wg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Rg,morphcolor_vertex:Cg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Pg,morphtarget_vertex:Lg,normal_fragment_begin:Dg,normal_fragment_maps:Ng,normal_pars_fragment:Ug,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Hg,iridescence_pars_fragment:Gg,opaque_fragment:Vg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:$g,dithering_pars_fragment:Yg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Jg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:Qg,shadowmap_vertex:jg,shadowmask_pars_fragment:e_,skinbase_vertex:t_,skinning_pars_vertex:n_,skinning_vertex:i_,skinnormal_vertex:s_,specularmap_fragment:r_,specularmap_pars_fragment:a_,tonemapping_fragment:o_,tonemapping_pars_fragment:l_,transmission_fragment:c_,transmission_pars_fragment:u_,uv_pars_fragment:h_,uv_pars_vertex:d_,uv_vertex:f_,worldpos_vertex:p_,background_vert:m_,background_frag:g_,backgroundCube_vert:__,backgroundCube_frag:x_,cube_vert:v_,cube_frag:y_,depth_vert:M_,depth_frag:S_,distance_vert:b_,distance_frag:w_,equirect_vert:T_,equirect_frag:E_,linedashed_vert:A_,linedashed_frag:R_,meshbasic_vert:C_,meshbasic_frag:I_,meshlambert_vert:P_,meshlambert_frag:L_,meshmatcap_vert:D_,meshmatcap_frag:N_,meshnormal_vert:U_,meshnormal_frag:F_,meshphong_vert:O_,meshphong_frag:B_,meshphysical_vert:k_,meshphysical_frag:z_,meshtoon_vert:H_,meshtoon_frag:G_,points_vert:V_,points_frag:W_,shadow_vert:X_,shadow_frag:q_,sprite_vert:$_,sprite_frag:Y_},Ua=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new Wt({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ri});r.uniforms.tEquirect.value=t;let a=new je(s,r),o=t.minFilter;return t.minFilter===_s&&(t.minFilter=bn),new dr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dr(1,10,null),this._boxMesh=new je(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ci||e.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kl(i,e,t){return new Ua(i,{minFilter:_s,generateMipmaps:e,type:jt,colorSpace:Xr,depthBuffer:t})}function xr(i,e,t){return new Wt({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:un,blending:Ri,depthTest:!1,depthWrite:!1})}function kf(i){return xr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(i){return xr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Z_=256,Hf=256,J_=512,Ju=class{constructor(e){this._cubeMapGenerator=new Jl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ql(6/r),16),Z_),o=Math.min(2*a,Hf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Kl(a,!1,!1),n.texture.minFilter=bn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=K_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ci||e.mapping===Yi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ql(s),Hf),J_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function K_(){return xr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},mi={basic:{uniforms:vn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:vn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:vn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:vn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:vn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new He(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:vn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:vn([Ie.points,Ie.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:vn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:vn([Ie.common,Ie.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:vn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:vn([Ie.sprite,Ie.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:vn([Ie.common,Ie.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:vn([Ie.lights,Ie.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};mi.physical={uniforms:vn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Yl={r:0,b:0,g:0},Q_=new Mt,op=new Ke;op.set(-1,0,0,0,1,0,0,0,1);function j_(i,e,t,n,s,r){let a=new He(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function y(R){let E=R.isScene===!0?R.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Ci||x===Yi||x===wa||x===Ta)&&R.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(R):E=e.get(E)}return E}function g(R){let E=R.background,x=f.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(R,x));let w=R.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==w){let D=E.image;if(!(D&&(E.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new Ju(i)),x.renderTarget=p.fromTexture(E,w,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(R){let E=!1,x=y(R);x===null?A(a,o):x&&x.isColor&&(A(x,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,E){let x=y(E);x&&x.isCubeTexture?(c===void 0&&(c=new je(new An(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:ys(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(op),c.material.toneMapped=at.getTransfer(x.colorSpace)!==yt,(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new je(new Gi(2,2),new Wt({name:"BackgroundMaterial",uniforms:ys(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=at.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,E){R.getRGB(Yl,ku(i)),t.buffers.color.setClear(Yl.r,Yl.g,Yl.b,E,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,E=1){a.set(R),o=E,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:m,addToRenderList:M,dispose:T}}function ex(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(W,X,k,L,Z){let oe=!1,J=d(W,L,k,X);r!==J&&(r=J,c(r.object)),oe=f(W,L,k,Z),oe&&p(W,L,k,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(oe||a)&&(a=!1,T(W,X,k,L),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(W){return i.bindVertexArray(W)}function u(W){return i.deleteVertexArray(W)}function d(W,X,k,L){let Z=L.wireframe===!0,oe=n[X.id];oe===void 0&&(oe={},n[X.id]=oe);let J=W.isInstancedMesh===!0?W.id:0,fe=oe[J];fe===void 0&&(fe={},oe[J]=fe);let te=fe[k.id];te===void 0&&(te={},fe[k.id]=te);let pe=te[Z];return pe===void 0&&(pe=h(l()),te[Z]=pe),pe}function h(W){let X=[],k=[],L=[];for(let Z=0;Z<t;Z++)X[Z]=0,k[Z]=0,L[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:k,attributeDivisors:L,object:W,attributes:{},index:null}}function f(W,X,k,L){let Z=r.attributes,oe=X.attributes,J=0,fe=k.getAttributes();for(let te in fe)if(fe[te].location>=0){let Me=Z[te],Ee=oe[te];if(Ee===void 0&&(te==="instanceMatrix"&&W.instanceMatrix&&(Ee=W.instanceMatrix),te==="instanceColor"&&W.instanceColor&&(Ee=W.instanceColor)),Me===void 0||Me.attribute!==Ee||Ee&&Me.data!==Ee.data)return!0;J++}return r.attributesNum!==J||r.index!==L}function p(W,X,k,L){let Z={},oe=X.attributes,J=0,fe=k.getAttributes();for(let te in fe)if(fe[te].location>=0){let Me=oe[te];Me===void 0&&(te==="instanceMatrix"&&W.instanceMatrix&&(Me=W.instanceMatrix),te==="instanceColor"&&W.instanceColor&&(Me=W.instanceColor));let Ee={};Ee.attribute=Me,Me&&Me.data&&(Ee.data=Me.data),Z[te]=Ee,J++}r.attributes=Z,r.attributesNum=J,r.index=L}function y(){let W=r.newAttributes;for(let X=0,k=W.length;X<k;X++)W[X]=0}function g(W){m(W,0)}function m(W,X){let k=r.newAttributes,L=r.enabledAttributes,Z=r.attributeDivisors;k[W]=1,L[W]===0&&(i.enableVertexAttribArray(W),L[W]=1),Z[W]!==X&&(i.vertexAttribDivisor(W,X),Z[W]=X)}function M(){let W=r.newAttributes,X=r.enabledAttributes;for(let k=0,L=X.length;k<L;k++)X[k]!==W[k]&&(i.disableVertexAttribArray(k),X[k]=0)}function A(W,X,k,L,Z,oe,J){J===!0?i.vertexAttribIPointer(W,X,k,Z,oe):i.vertexAttribPointer(W,X,k,L,Z,oe)}function T(W,X,k,L){y();let Z=L.attributes,oe=k.getAttributes(),J=X.defaultAttributeValues;for(let fe in oe){let te=oe[fe];if(te.location>=0){let pe=Z[fe];if(pe===void 0&&(fe==="instanceMatrix"&&W.instanceMatrix&&(pe=W.instanceMatrix),fe==="instanceColor"&&W.instanceColor&&(pe=W.instanceColor)),pe!==void 0){let Me=pe.normalized,Ee=pe.itemSize,Je=e.get(pe);if(Je===void 0)continue;let le=Je.buffer,ve=Je.type,Pe=Je.bytesPerElement,De=ve===i.INT||ve===i.UNSIGNED_INT||pe.gpuType===cl;if(pe.isInterleavedBufferAttribute){let Se=pe.data,We=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,ht=pe.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let ke=0;ke<te.locationSize;ke++)m(te.location+ke,Se.meshPerAttribute);W.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ke=0;ke<te.locationSize;ke++)g(te.location+ke);i.bindBuffer(i.ARRAY_BUFFER,le);for(let ke=0;ke<te.locationSize;ke++)A(te.location+ke,Ee/te.locationSize,ve,Me,We*Pe,(ht+Ee/te.locationSize*ke)*Pe,De)}else{if(pe.isInstancedBufferAttribute){for(let Se=0;Se<te.locationSize;Se++)m(te.location+Se,pe.meshPerAttribute);W.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Se=0;Se<te.locationSize;Se++)g(te.location+Se);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Se=0;Se<te.locationSize;Se++)A(te.location+Se,Ee/te.locationSize,ve,Me,Ee*Pe,Ee/te.locationSize*Se*Pe,De)}}else if(J!==void 0){let Me=J[fe];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(te.location,Me);break;case 3:i.vertexAttrib3fv(te.location,Me);break;case 4:i.vertexAttrib4fv(te.location,Me);break;default:i.vertexAttrib1fv(te.location,Me)}}}}M()}function R(){D();for(let W in n){let X=n[W];for(let k in X){let L=X[k];for(let Z in L){let oe=L[Z];for(let J in oe)u(oe[J].object),delete oe[J];delete L[Z]}}delete n[W]}}function E(W){if(n[W.id]===void 0)return;let X=n[W.id];for(let k in X){let L=X[k];for(let Z in L){let oe=L[Z];for(let J in oe)u(oe[J].object),delete oe[J];delete L[Z]}}delete n[W.id]}function x(W){for(let X in n){let k=n[X];for(let L in k){let Z=k[L];if(Z[W.id]===void 0)continue;let oe=Z[W.id];for(let J in oe)u(oe[J].object),delete oe[J];delete Z[W.id]}}}function w(W){for(let X in n){let k=n[X],L=W.isInstancedMesh===!0?W.id:0,Z=k[L];if(Z!==void 0){for(let oe in Z){let J=Z[oe];for(let fe in J)u(J[fe].object),delete J[fe];delete Z[oe]}delete k[L],Object.keys(k).length===0&&delete n[X]}}}function D(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function tx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ei&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Rn&&x!==Tn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:T,maxSamples:R,samples:E}}function ix(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Jn,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let M=r?0:n,A=M*4,T=m.clippingState||null;l.value=T,T=u(p,h,A,f);for(let R=0;R!==A;++R)T[R]=t[R];m.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,p!==!0||g===null){let m=f+y*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,T=f;A!==y;++A,T+=4)a.copy(d[A]).applyMatrix4(M,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var Gf=256,sx=3,rx=20,lp=256,cp=16,ax=3,ox=new $,lx=new He,_r=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ox}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(lx));let g=new dr(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gf,ql(e))}_fromTexture(e,t){e.mapping===Ci||e.mapping===Yi?this._setSize(e.image.length===0?Gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Kl(e,!1,!1),n=Math.log2(e)-sx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cx(),this._integrationMaterial=ux());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ax)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(lp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function cx(){return xr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lp}u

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
	`)}function ux(){return xr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cp}},`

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
	`)}function hx(){return xr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function dx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===wa||f===Ta)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let y=new Ua(p.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",c),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===wa||f===Ta,y=f===Ci||f===Yi;if(p||y){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new _r(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return p&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new _r(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===wa?h.mapping=Ci:f===Ta&&(h.mapping=Yi),h}function l(h){let f=0,p=6;for(let y=0;y<p;y++)h[y]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function fx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function px(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(e.remove(y),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(p){let y=p.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function d(p){let y=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,A=g.count>=65535?sr:ir,T=new A(Math.ceil(M/3)*6,1),R=T.array;if(y!==null){let x=y.array;m=y.version;for(let w=0,D=0;w<M;w+=3){let I=x[w+0],W=x[w+1],X=x[w+2];R[D++]=I,R[D++]=W,R[D++]=W,R[D++]=X,R[D++]=X,R[D++]=I}}else{m=g.version;for(let x=0,w=0;x<M;x+=3){let D=x+0,I=x+1,W=x+2;R[w++]=D,R[w++]=I,R[w++]=I,R[w++]=W,R[w++]=W,R[w++]=D}}T.version=m;let E=r.get(p);E&&e.remove(E),r.set(p,T)}function h(p){let y=r.get(p);if(y){let g=p.index;g!==null&&y.version<g.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function mx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=h[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function gx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _x(i,e,t){let n=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),y===!0&&(A=3);let T=o.attributes.position.count*A,R=1;T>e.maxTextureSize&&(R=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let E=new Float32Array(T*R*4*d),x=new Jr(E,T,R,d);x.type=Tn,x.needsUpdate=!0;let w=A*4;for(let I=0;I<d;I++){let W=g[I],X=m[I],k=M[I],L=T*R*4*I;for(let Z=0;Z<W.count;Z++){let oe=Z*w;f===!0&&(s.fromBufferAttribute(W,Z),E[L+oe+0]=s.x,E[L+oe+1]=s.y,E[L+oe+2]=s.z,E[L+oe+3]=0),p===!0&&(s.fromBufferAttribute(X,Z),E[L+oe+4]=s.x,E[L+oe+5]=s.y,E[L+oe+6]=s.z,E[L+oe+7]=0),y===!0&&(s.fromBufferAttribute(k,Z),E[L+oe+8]=s.x,E[L+oe+9]=s.y,E[L+oe+10]=s.z,E[L+oe+11]=k.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new Fe(T,R)},n.set(o,h),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function xx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var vx={[xa]:"LINEAR_TONE_MAPPING",[va]:"REINHARD_TONE_MAPPING",[ya]:"CINEON_TONE_MAPPING",[gs]:"ACES_FILMIC_TONE_MAPPING",[Sa]:"AGX_TONE_MAPPING",[ba]:"NEUTRAL_TONE_MAPPING",[Ma]:"CUSTOM_TONE_MAPPING"};function yx(i,e,t,n,s,r){let a=new Vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new zt;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let d=new cr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new je(u,d),f=new hr(-1,1,1,-1,0,1),p=null,y=null,g=!1,m,M=null,A=[],T=!1,R=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let w=0;w<A.length;w++){let D=A[w];D.setSize&&D.setSize(E,x)}},this.setEffects=function(E){A=E,T=A.length>0&&A[0].isRenderPass===!0;let x=a.width,w=a.height;A.length>0&&o===null&&(o=new Vt(x,w,{type:jt,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(x,w,{type:jt,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(I=>I.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ai(x,w),r===!0&&(c.format=fi,c.type=xs)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let I=0;I<A.length;I++){let W=A[I];W.setSize&&W.setSize(x,w),D&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(E,x){if(g||E.toneMapping===di&&A.length===0)return!1;if(M=x,x!==null){let w=x.width,D=x.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return T===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=di,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=m,g=!0;let x=performance.now(),w=(x-R)/1e3;R=x;let D=a,I=o;for(let W=0;W<A.length;W++){let X=A[W];X.enabled!==!1&&(X.render(E,I,D,w),X.needsSwap!==!1&&(D=I,I=I===o?l:o))}if(p!==E.outputColorSpace||y!==E.toneMapping){p=E.outputColorSpace,y=E.toneMapping,d.defines={},at.getTransfer(p)===yt&&(d.defines.SRGB_TRANSFER="");let W=vx[y];W&&(d.defines[W]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,E.setRenderTarget(M),E.render(h,f),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var up=new wn,hp=new Ai(1,1),dp=new ia(1),fp=new Jr,pp=new Xo,mp=new ta,Vf=[],Wf=[],Xf=new Float32Array(16),qf=new Float32Array(9),$f=new Float32Array(4);function vr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jl(i,e){let t=Wf[e];t===void 0&&(t=new Int32Array(e),Wf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function Tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),tn(t,n)}}function Ex(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),tn(t,n)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Xf.set(n),i.uniformMatrix4fv(this.addr,!1,Xf),tn(t,n)}}function Rx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function ec(i){return i.version===0&&(i.compareFunction=Fu,i.needsUpdate=!0),i}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(hp):r=up,t.setTexture2D(e||r,s)}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pp,s)}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(dp):r=mp,t.setTextureCube(e||r,s)}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fp,s)}function zx(i){switch(i){case 5126:return Mx;case 35664:return Sx;case 35665:return bx;case 35666:return wx;case 35674:return Tx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return Rx;case 35667:case 35671:return Cx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Nx;case 36296:return Ux;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Ox;case 35680:case 36300:case 36308:case 36293:return Bx;case 36289:case 36303:case 36311:case 36292:return kx}}function Hx(i,e){i.uniform1fv(this.addr,e)}function Gx(i,e){let t=vr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vx(i,e){let t=vr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wx(i,e){let t=vr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xx(i,e){let t=vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qx(i,e){let t=vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $x(i,e){let t=vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yx(i,e){i.uniform1iv(this.addr,e)}function Zx(i,e){i.uniform2iv(this.addr,e)}function Jx(i,e){i.uniform3iv(this.addr,e)}function Kx(i,e){i.uniform4iv(this.addr,e)}function Qx(i,e){i.uniform1uiv(this.addr,e)}function jx(i,e){i.uniform2uiv(this.addr,e)}function ev(i,e){i.uniform3uiv(this.addr,e)}function tv(i,e){i.uniform4uiv(this.addr,e)}function nv(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ec(hp):a=up;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function iv(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pp,r[a])}function sv(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ec(dp):a=mp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function rv(i,e,t){let n=this.cache,s=e.length,r=jl(t,s);en(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fp,r[a])}function av(i){switch(i){case 5126:return Hx;case 35664:return Gx;case 35665:return Vx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return $x;case 5124:case 35670:return Yx;case 35667:case 35671:return Zx;case 35668:case 35672:return Jx;case 35669:case 35673:return Kx;case 5125:return Qx;case 36294:return jx;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}var Ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zx(t.type)}},Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=av(t.type)}},ju=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function Yf(i,e){i.seq.push(e),i.map[e.id]=e}function ov(i,e,t){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),a=Yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yf(t,c===void 0?new Ku(o,i,e):new Qu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new ju(o),Yf(t,d)),t=d}}}var gr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ov(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lv=37297,cv=0;function uv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Jf=new Ke;function hv(i){at._getMatrix(Jf,at.workingColorSpace,i);let e=`mat3( ${Jf.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case qr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+uv(i.getShaderSource(e),o)}else return r}function dv(i,e){let t=hv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fv={[xa]:"Linear",[va]:"Reinhard",[ya]:"Cineon",[gs]:"ACESFilmic",[Sa]:"AgX",[ba]:"Neutral",[Ma]:"Custom"};function pv(i,e){let t=fv[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zl=new $;function mv(){at.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),e=Zl.y.toFixed(4),t=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function _v(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Na(i){return i!==""}function Qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vv=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(i){return i.replace(vv,yv)}function yv(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eh(t)}var Mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ep(i){return i.replace(Mv,Sv)}function Sv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var bv={[ps]:"SHADOWMAP_TYPE_PCF",[fr]:"SHADOWMAP_TYPE_VSM"};function wv(i){return bv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tv={[Yi]:"ENVMAP_MODE_REFRACTION"};function Ev(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Av={[ol]:"ENVMAP_BLENDING_MULTIPLY",[xf]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function Rv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Av[i.combine]||"ENVMAP_BLENDING_NONE"}function Cv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=wv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ev(t),d=Rv(t),h=gv(t),f=_v(r),p=s.createProgram(),y,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Na).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Na).join(`
`),g.length>0&&(g+=`
`)):(y=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),g=[tp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?nt.tonemapping_pars_fragment:"",t.toneMapping!==di?pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,dv("linearToOutputTexel",t.outputColorSpace),mv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),a=eh(a),a=Qf(a,t),a=jf(a,t),o=eh(o),o=Qf(o,t),o=jf(o,t),a=ep(a),o=ep(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Bu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+y+a,A=m+g+o,T=Zf(s,s.VERTEX_SHADER,M),R=Zf(s,s.FRAGMENT_SHADER,A);s.attachShader(p,T),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(I){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(p)||"",X=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(R)||"",L=W.trim(),Z=X.trim(),oe=k.trim(),J=!0,fe=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,R);else{let te=Kf(s,T,"vertex"),pe=Kf(s,R,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+te+`
`+pe)}else L!==""?Ze("WebGLProgram: Program Info Log:",L):(Z===""||oe==="")&&(fe=!1);fe&&(I.diagnostics={runnable:J,programLog:L,vertexShader:{log:Z,prefix:y},fragmentShader:{log:oe,prefix:g}})}s.deleteShader(T),s.deleteShader(R),x=new gr(s,p),w=xv(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,lv)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=R,this}var Iv=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nh(e),t.set(e,n)),n}},nh=class{constructor(e){this.id=Iv++,this.code=e,this.usedTimes=0}};function Pv(i){return i===Zi||i===Ia||i===Pa}function Lv(i,e,t,n,s,r){let a=new er,o=new th,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,w,D,I,W,X){let k=I.fog,L=W.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,oe=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=e.get(x.envMap||Z,oe),fe=h[x.type],te=n.precision;x.precision!==null&&(te=n.getMaxPrecision(x.precision),te!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",te,"instead."));let pe=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Me=pe!==void 0?pe.length:0,Ee=0;L.morphAttributes.position!==void 0&&(Ee=1),L.morphAttributes.normal!==void 0&&(Ee=2),L.morphAttributes.color!==void 0&&(Ee=3);let Je,le,ve,Pe;if(fe){let ee=mi[fe];Je=ee.vertexShader,le=ee.fragmentShader}else{Je=x.vertexShader,le=x.fragmentShader;let ee=o.getVertexShaderStage(x),_e=o.getFragmentShaderStage(x);o.update(x,ee,_e),ve=ee.id,Pe=_e.id}let De=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),We=W.isInstancedMesh===!0,ht=W.isBatchedMesh===!0,ke=!!x.map,st=!!x.matcap,Ue=!!J,$e=Ue&&J.isPMREMTexture===!0,pt=!!x.aoMap,vt=!!x.lightMap,Zt=!!x.bumpMap&&x.wireframe===!1,lt=!!x.normalMap,Jt=!!x.displacementMap,wt=!!x.emissiveMap,Et=!!x.metalnessMap,Ot=!!x.roughnessMap,Pt=x.anisotropy>0,V=x.clearcoat>0,Ht=x.diffuseRoughness>0,mt=x.dispersion>0,de=x.retroreflectivity>0,O=x.iridescence>0,Ae=x.sheen>0,ne=x.transmission>0,he=Pt&&!!x.anisotropyMap,b=V&&!!x.clearcoatMap,v=V&&!!x.clearcoatNormalMap,U=V&&!!x.clearcoatRoughnessMap,z=Ht&&!!x.diffuseRoughnessMap,H=O&&!!x.iridescenceMap,ce=O&&!!x.iridescenceThicknessMap,ge=Ae&&!!x.sheenColorMap,ie=Ae&&!!x.sheenRoughnessMap,ae=!!x.specularMap,ye=!!x.specularColorMap,Ne=!!x.specularIntensityMap,N=ne&&!!x.transmissionMap,se=ne&&!!x.thicknessMap,me=!!x.gradientMap,F=!!x.alphaMap,Q=x.alphaTest>0,ue=!!x.alphaHash,xe=!!x.extensions,C=di;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(C=i.toneMapping);let q=$e?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,B={shaderID:fe,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:le,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:te,batching:ht,batchingColor:ht&&W._colorsTexture!==null,instancing:We,instancingColor:We&&W.instanceColor!==null,instancingMorph:We&&W.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:st,envMap:Ue,envMapMode:Ue&&J.mapping,envMapPMREM:$e,envMapMaxLod:$e?q.length-1:null,envMapSize:$e?q[0].width:null,aoMap:pt,lightMap:vt,bumpMap:Zt,normalMap:lt,displacementMap:Jt,emissiveMap:wt,normalMapObjectSpace:lt&&x.normalMapType===Sf,normalMapTangentSpace:lt&&x.normalMapType===La,packedNormalMap:lt&&x.normalMapType===La&&Pv(x.normalMap.format),metalnessMap:Et,roughnessMap:Ot,anisotropy:Pt,anisotropyMap:he,clearcoat:V,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:U,diffuseRoughness:Ht,diffuseRoughnessMap:z,dispersion:mt,retroreflection:de,iridescence:O,iridescenceMap:H,iridescenceThicknessMap:ce,sheen:Ae,sheenColorMap:ge,sheenRoughnessMap:ie,specularMap:ae,specularColorMap:ye,specularIntensityMap:Ne,transmission:ne,transmissionMap:N,thicknessMap:se,gradientMap:me,opaque:x.transparent===!1&&x.blending===pr&&x.alphaToCoverage===!1,alphaMap:F,alphaTest:Q,alphaHash:ue,combine:x.combine,mapUv:ke&&f(x.map.channel),aoMapUv:pt&&f(x.aoMap.channel),lightMapUv:vt&&f(x.lightMap.channel),bumpMapUv:Zt&&f(x.bumpMap.channel),normalMapUv:lt&&f(x.normalMap.channel),displacementMapUv:Jt&&f(x.displacementMap.channel),emissiveMapUv:wt&&f(x.emissiveMap.channel),metalnessMapUv:Et&&f(x.metalnessMap.channel),roughnessMapUv:Ot&&f(x.roughnessMap.channel),anisotropyMapUv:he&&f(x.anisotropyMap.channel),clearcoatMapUv:b&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:z&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:H&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(x.sheenRoughnessMap.channel),specularMapUv:ae&&f(x.specularMap.channel),specularColorMapUv:ye&&f(x.specularColorMap.channel),specularIntensityMapUv:Ne&&f(x.specularIntensityMap.channel),transmissionMapUv:N&&f(x.transmissionMap.channel),thicknessMapUv:se&&f(x.thicknessMap.channel),alphaMapUv:F&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(lt||Pt),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!L.attributes.uv&&(ke||F),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(ee=>ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:C,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===yt,decodeVideoTextureEmissive:wt&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===yt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hn,flipSided:x.side===un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return B.vertexUv1s=l.has(1),B.vertexUv2s=l.has(2),B.vertexUv3s=l.has(3),l.clear(),B}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)w.push(D),w.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let w=h[x.type],D;if(w){let I=mi[w];D=Pi.clone(I.uniforms)}else D=x.uniforms;return D}function A(x,w){let D=u.get(w);return D!==void 0?++D.usedTimes:(D=new Cv(i,w,x,s),c.push(D),u.set(w,D)),D}function T(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:M,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:c,dispose:E}}function Dv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ip(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,y,g,m){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:m},i[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=p,M.materialVariant=a(h),M.groupOrder=y,M.renderOrder=h.renderOrder,M.z=g,M.group=m),e++,M}function l(h,f,p,y,g,m,M){M.reversedDepth===!0&&(g=-g);let A=o(h,f,p,y,g,m);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(h,f,p,y,g,m){let M=o(h,f,p,y,g,m);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||Nv),n.length>1&&n.sort(f||np),s.length>1&&s.sort(f||np)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Uv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new ip,i.set(n,[a])):s>=r.length?(a=new ip,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Fv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new He};break;case"SpotLight":t={position:new $,direction:new $,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new $,halfWidth:new $,halfHeight:new $};break}return i[e.id]=t,t}}}function Ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Bv=0;function kv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zv(i){let e=new Fv,t=Ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Mt,a=new Mt;function o(c){let u=0,d=0,h=0,f=0,p=0,y=0,g=0,m=0,M=0,A=0,T=0,R=0,E=0,x=0,w=0,D=0;c.sort(kv);for(let W=0,X=c.length;W<X;W++){let k=c[W],L=k.color,Z=k.intensity,oe=k.distance,J=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Zi?J=k.shadow.map.texture:J=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=L.r*Z,d+=L.g*Z,h+=L.b*Z;else if(k.isSunLight){let fe=e.get(k);if(fe.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let te=k.shadow,pe=t.get(k);pe.shadowIntensity=te.intensity,pe.shadowBias=te.bias,pe.shadowNormalBias=te.normalBias,pe.shadowRadius=te.radius,pe.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[p]=pe,n.sunShadowMap[p]=J;let Me=te.getViewportCount();for(let Ee=0;Ee<Me;Ee++)n.sunShadowMatrix[y+Ee]=te.getMatrix(Ee),n.sunShadowCascade[y+Ee]=te._cascadeData[Ee];y+=Me,p++}n.sun[f]=fe,f++}else if(k.isDirectionalLight){let fe=e.get(k);if(fe.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let te=k.shadow,pe=t.get(k);pe.shadowIntensity=te.intensity,pe.shadowBias=te.bias,pe.shadowNormalBias=te.normalBias,pe.shadowRadius=te.radius,pe.shadowMapSize=te.mapSize,n.directionalShadow[g]=pe,n.directionalShadowMap[g]=J,n.directionalShadowMatrix[g]=k.shadow.matrix,R++}n.directional[g]=fe,g++}else if(k.isSpotLight){let fe=e.get(k);fe.position.setFromMatrixPosition(k.matrixWorld),fe.color.copy(L).multiplyScalar(Z),fe.distance=oe,fe.coneCos=Math.cos(k.angle),fe.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),fe.decay=k.decay,n.spot[M]=fe;let te=k.shadow;if(k.map&&(n.spotLightMap[w]=k.map,w++,te.updateMatrices(k),k.castShadow&&D++),n.spotLightMatrix[M]=te.matrix,k.castShadow){let pe=t.get(k);pe.shadowIntensity=te.intensity,pe.shadowBias=te.bias,pe.shadowNormalBias=te.normalBias,pe.shadowRadius=te.radius,pe.shadowMapSize=te.mapSize,n.spotShadow[M]=pe,n.spotShadowMap[M]=J,x++}M++}else if(k.isRectAreaLight){let fe=e.get(k);fe.color.copy(L).multiplyScalar(Z),fe.halfWidth.set(k.width*.5,0,0),fe.halfHeight.set(0,k.height*.5,0),n.rectArea[A]=fe,A++}else if(k.isPointLight){let fe=e.get(k);if(fe.color.copy(k.color).multiplyScalar(k.intensity),fe.distance=k.distance,fe.decay=k.decay,k.castShadow){let te=k.shadow,pe=t.get(k);pe.shadowIntensity=te.intensity,pe.shadowBias=te.bias,pe.shadowNormalBias=te.normalBias,pe.shadowRadius=te.radius,pe.shadowMapSize=te.mapSize,pe.shadowCameraNear=te.camera.near,pe.shadowCameraFar=te.camera.far,n.pointShadow[m]=pe,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=k.shadow.matrix,E++}n.point[m]=fe,m++}else if(k.isHemisphereLight){let fe=e.get(k);fe.skyColor.copy(k.color).multiplyScalar(Z),fe.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[T]=fe,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==M||I.rectAreaLength!==A||I.hemiLength!==T||I.numSunShadows!==p||I.numDirectionalShadows!==R||I.numPointShadows!==E||I.numSpotShadows!==x||I.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=g,n.spot.length=M,n.rectArea.length=A,n.point.length=m,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=M,I.rectAreaLength=A,I.hemiLength=T,I.numSunShadows=p,I.numDirectionalShadows=R,I.numPointShadows=E,I.numSpotShadows=x,I.numSpotMaps=w,n.version=Bv++)}function l(c,u){let d=0,h=0,f=0,p=0,y=0,g=0,m=u.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let T=c[M];if(T.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(m),d++}else if(T.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),h++}else if(T.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function sp(i){let e=new zv(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Hv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sp(i),e.set(s,[o])):r>=a.length?(o=new sp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Gv=`void main() {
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
}`,Wv=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Xv=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],rp=new Mt,Da=new $,Zu=new $;function qv(i,e,t){let n=new Hi,s=new Fe,r=new Fe,a=new Ct,o=new $o,l=new Yo,c={},u=t.maxTextureSize,d={[$i]:un,[un]:$i,[hn]:hn},h=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Gv,fragmentShader:Vv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new zt;p.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new je(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let m=this.type;this.render=function(E,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Qd&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let D=i.getRenderTarget(),I=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ri),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let k=m!==this.type;k&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(Z=>Z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,Z=E.length;L<Z;L++){let oe=E[L],J=oe.shadow;if(J===void 0){Ze("WebGLShadowMap:",oe,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let fe=J.getFrameExtents();s.multiply(fe),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/fe.x),s.x=r.x*fe.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/fe.y),s.y=r.y*fe.y,J.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=te,J.map===null||k===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===fr){if(oe.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new Vt(s.x,s.y,{format:Zi,type:jt,minFilter:bn,magFilter:bn,generateMipmaps:!1}),J.map.texture.name=oe.name+".shadowMap",J.map.depthTexture=new Ai(s.x,s.y,Tn),J.map.depthTexture.name=oe.name+".shadowMapDepth",J.map.depthTexture.format=oi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=kt,J.map.depthTexture.magFilter=kt}else oe.isPointLight?(J.map=new Ua(s.x),J.map.depthTexture=new ia(s.x,jn)):(J.map=new Vt(s.x,s.y),J.map.depthTexture=new Ai(s.x,s.y,jn)),J.map.depthTexture.name=oe.name+".shadowMap",J.map.depthTexture.format=oi,this.type===ps?(J.map.depthTexture.compareFunction=te?Uu:Nu,J.map.depthTexture.minFilter=bn,J.map.depthTexture.magFilter=bn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=kt,J.map.depthTexture.magFilter=kt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let pe=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();oe.isPointLight!==!0&&J.updateMatrices(oe,w);let Me=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let Ee=0;Ee<pe;Ee++){let Je=J.getCamera(Ee);if(oe.isPointLight){let le=J.camera,ve=J.matrix,Pe=oe.distance||le.far;Pe!==le.far&&(le.far=Pe,le.updateProjectionMatrix()),Da.setFromMatrixPosition(oe.matrixWorld),le.position.copy(Da),Zu.copy(le.position),Zu.add(Wv[Ee]),le.up.copy(Xv[Ee]),le.lookAt(Zu),le.updateMatrixWorld(),ve.makeTranslation(-Da.x,-Da.y,-Da.z),rp.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),J._frustum.setFromProjectionMatrix(rp,le.coordinateSystem,le.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(J.map),i.clear());let le=J.getViewport(Ee);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),X.viewport(a)}n=J.getFrustum(Ee),T(x,w,Je,oe,Me,this.type)}J.isPointLightShadow!==!0&&this.type===fr&&M(J,w),J.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,I,W)};function M(E,x){let w=e.update(y);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vt(s.x,s.y,{format:Zi,type:jt}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,w,h,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,w,f,y,null)}function A(E,x,w,D){let I=null,W=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(W!==void 0)I=W;else if(I=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let X=I.uuid,k=x.uuid,L=c[X];L===void 0&&(L={},c[X]=L);let Z=L[k];Z===void 0&&(Z=I.clone(),L[k]=Z,x.addEventListener("dispose",R)),I=Z}if(I.visible=x.visible,I.wireframe=x.wireframe,D===fr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let X=i.properties.get(I);X.light=w}return I}function T(E,x,w,D,I,W){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&W===fr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let L=e.update(E),Z=E.material;if(Array.isArray(Z)){let oe=L.groups;for(let J=0,fe=oe.length;J<fe;J++){let te=oe[J],pe=Z[te.materialIndex];if(pe&&pe.visible){let Me=A(E,pe,D,W);E.onBeforeShadow(i,E,x,w,L,Me,te),i.renderBufferDirect(w,null,L,Me,E,te),E.onAfterShadow(i,E,x,w,L,Me,te)}}}else if(Z.visible){let oe=A(E,Z,D,W);E.onBeforeShadow(i,E,x,w,L,oe,null),i.renderBufferDirect(w,null,L,oe,E,null),E.onAfterShadow(i,E,x,w,L,oe,null)}}let k=E.children;for(let L=0,Z=k.length;L<Z;L++)T(k[L],x,w,D,I,W)}function R(E){E.target.removeEventListener("dispose",R);for(let w in c){let D=c[w],I=E.target.uuid;I in D&&(D[I].dispose(),delete D[I])}}}function $v(i,e){function t(){let N=!1,se=new Ct,me=null,F=new Ct(0,0,0,0);return{setMask:function(Q){me!==Q&&!N&&(i.colorMask(Q,Q,Q,Q),me=Q)},setLocked:function(Q){N=Q},setClear:function(Q,ue,xe,C,q){q===!0&&(Q*=C,ue*=C,xe*=C),se.set(Q,ue,xe,C),F.equals(se)===!1&&(i.clearColor(Q,ue,xe,C),F.copy(se))},reset:function(){N=!1,me=null,F.set(-1,0,0,0)}}}function n(){let N=!1,se=!1,me=null,F=null,Q=null;return{setReversed:function(ue){if(se!==ue){let xe=e.get("EXT_clip_control");ue?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),se=ue;let C=Q;Q=null,this.setClear(C)}},getReversed:function(){return se},setTest:function(ue){ue?Se(i.DEPTH_TEST):We(i.DEPTH_TEST)},setMask:function(ue){me!==ue&&!N&&(i.depthMask(ue),me=ue)},setFunc:function(ue){if(se&&(ue=Lf[ue]),F!==ue){switch(ue){case No:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case Oo:i.depthFunc(i.EQUAL);break;case Bo:i.depthFunc(i.GEQUAL);break;case ko:i.depthFunc(i.GREATER);break;case zo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}F=ue}},setLocked:function(ue){N=ue},setClear:function(ue){Q!==ue&&(Q=ue,se&&(ue=1-ue),i.clearDepth(ue))},reset:function(){N=!1,me=null,F=null,Q=null,se=!1}}}function s(){let N=!1,se=null,me=null,F=null,Q=null,ue=null,xe=null,C=null,q=null;return{setTest:function(B){N||(B?Se(i.STENCIL_TEST):We(i.STENCIL_TEST))},setMask:function(B){se!==B&&!N&&(i.stencilMask(B),se=B)},setFunc:function(B,ee,_e){(me!==B||F!==ee||Q!==_e)&&(i.stencilFunc(B,ee,_e),me=B,F=ee,Q=_e)},setOp:function(B,ee,_e){(ue!==B||xe!==ee||C!==_e)&&(i.stencilOp(B,ee,_e),ue=B,xe=ee,C=_e)},setLocked:function(B){N=B},setClear:function(B){q!==B&&(i.clearStencil(B),q=B)},reset:function(){N=!1,se=null,me=null,F=null,Q=null,ue=null,xe=null,C=null,q=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],y=null,g=!1,m=null,M=null,A=null,T=null,R=null,E=null,x=null,w=new He(0,0,0),D=0,I=!1,W=null,X=null,k=null,L=null,Z=null,oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,fe=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(te)[1]),J=fe>=1):te.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),J=fe>=2);let pe=null,Me={},Ee=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),le=new Ct().fromArray(Ee),ve=new Ct().fromArray(Je);function Pe(N,se,me,F){let Q=new Uint8Array(4),ue=i.createTexture();i.bindTexture(N,ue),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<me;xe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,F,0,i.RGBA,i.UNSIGNED_BYTE,Q):i.texImage2D(se+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Q);return ue}let De={};De[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(i.DEPTH_TEST),a.setFunc(Zs),lt(!1),Jt(Mu),Se(i.CULL_FACE),vt(Ri);function Se(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function We(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function ht(N,se){return N===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===se&&h[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),h[i.DRAW_FRAMEBUFFER]=se,h[i.READ_FRAMEBUFFER]=se,!0):h[N]===se?!1:(i.bindFramebuffer(N,se),h[N]=se,!0)}function ke(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),h[N]||null}function st(N,se){let me=p,F=!1;if(N){me=f.get(se),me===void 0&&(me=[],f.set(se,me));let Q=N.textures;if(me.length!==Q.length||me[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,xe=Q.length;ue<xe;ue++)me[ue]=i.COLOR_ATTACHMENT0+ue;me.length=Q.length,F=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,F=!0);F&&i.drawBuffers(me)}function Ue(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let $e={[ms]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};$e[nf]=i.MIN,$e[sf]=i.MAX;let pt={[rf]:i.ZERO,[af]:i.ONE,[of]:i.SRC_COLOR,[wu]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[Tu]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[uf]:i.ONE_MINUS_DST_ALPHA,[pf]:i.CONSTANT_COLOR,[mf]:i.ONE_MINUS_CONSTANT_COLOR,[gf]:i.CONSTANT_ALPHA,[_f]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(N,se,me,F,Q,ue,xe,C,q,B){if(N===Ri){g===!0&&(We(i.BLEND),g=!1);return}if(g===!1&&(Se(i.BLEND),g=!0),N!==jd){if(N!==m||B!==I){if((M!==ms||R!==ms)&&(i.blendEquation(i.FUNC_ADD),M=ms,R=ms),B)switch(N){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFunc(i.ONE,i.ONE);break;case Su:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",N);break}else switch(N){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Su:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",N);break}A=null,T=null,E=null,x=null,w.set(0,0,0),D=0,m=N,I=B}return}Q=Q||se,ue=ue||me,xe=xe||F,(se!==M||Q!==R)&&(i.blendEquationSeparate($e[se],$e[Q]),M=se,R=Q),(me!==A||F!==T||ue!==E||xe!==x)&&(i.blendFuncSeparate(pt[me],pt[F],pt[ue],pt[xe]),A=me,T=F,E=ue,x=xe),(C.equals(w)===!1||q!==D)&&(i.blendColor(C.r,C.g,C.b,q),w.copy(C),D=q),m=N,I=!1}function Zt(N,se){N.side===hn?We(i.CULL_FACE):Se(i.CULL_FACE);let me=N.side===un;se&&(me=!me),lt(me),N.blending===pr&&N.transparent===!1?vt(Ri):vt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let F=N.stencilWrite;o.setTest(F),F&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Et(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):We(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(N){W!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),W=N)}function Jt(N){N!==Jd?(Se(i.CULL_FACE),N!==X&&(N===Mu?i.cullFace(i.BACK):N===Kd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):We(i.CULL_FACE),X=N}function wt(N){N!==k&&(J&&i.lineWidth(N),k=N)}function Et(N,se,me){N?(Se(i.POLYGON_OFFSET_FILL),(L!==se||Z!==me)&&(L=se,Z=me,a.getReversed()&&(se=-se,me=-me),i.polygonOffset(se,me))):We(i.POLYGON_OFFSET_FILL)}function Ot(N){N?Se(i.SCISSOR_TEST):We(i.SCISSOR_TEST)}function Pt(N){N===void 0&&(N=i.TEXTURE0+oe-1),pe!==N&&(i.activeTexture(N),pe=N)}function V(N,se,me){me===void 0&&(pe===null?me=i.TEXTURE0+oe-1:me=pe);let F=Me[me];F===void 0&&(F={type:void 0,texture:void 0},Me[me]=F),(F.type!==N||F.texture!==se)&&(pe!==me&&(i.activeTexture(me),pe=me),i.bindTexture(N,se||De[N]),F.type=N,F.texture=se)}function Ht(){let N=Me[pe];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function O(){try{i.texSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function b(){try{i.texStorage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function v(){try{i.texStorage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function U(){try{i.texImage2D(...arguments)}catch(N){Xe("WebGLState:",N)}}function z(){try{i.texImage3D(...arguments)}catch(N){Xe("WebGLState:",N)}}function H(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function ce(N,se){d[N]!==se&&(i.pixelStorei(N,se),d[N]=se)}function ge(N){le.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),le.copy(N))}function ie(N){ve.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ve.copy(N))}function ae(N,se){let me=c.get(se);me===void 0&&(me=new WeakMap,c.set(se,me));let F=me.get(N);F===void 0&&(F=i.getUniformBlockIndex(se,N.name),i.uniformBlockBinding(se,F,F),me.set(N,F))}function ye(N,se,me){let Q=c.get(se).get(N);l[Q]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Q,me),l[Q]=me)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},pe=null,Me={},h={},l={},f=new WeakMap,p=[],y=null,g=!1,m=null,M=null,A=null,T=null,R=null,E=null,x=null,w=new He(0,0,0),D=0,I=!1,W=null,X=null,k=null,L=null,Z=null,le.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:We,bindFramebuffer:ht,getBoundFramebuffer:ke,drawBuffers:st,useProgram:Ue,setBlending:vt,setMaterial:Zt,setFlipSided:lt,setCullFace:Jt,setLineWidth:wt,setPolygonOffset:Et,setScissorTest:Ot,activeTexture:Pt,bindTexture:V,unbindTexture:Ht,compressedTexImage2D:mt,compressedTexImage3D:de,texImage2D:U,texImage3D:z,pixelStorei:ce,getParameter:H,updateUBOMapping:ae,uniformBlockBinding:ye,texStorage2D:b,texStorage3D:v,texSubImage2D:O,texSubImage3D:Ae,compressedTexSubImage2D:ne,compressedTexSubImage3D:he,scissor:ge,viewport:ie,reset:Ne}}function Yv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,y=new FinalizationRegistry(b=>p.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,v){return g?new OffscreenCanvas(b,v):$r("canvas")}function M(b,v,U){let z=1,H=he(b);if((H.width>U||H.height>U)&&(z=U/Math.max(H.width,H.height)),z<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ce=Math.floor(z*H.width),ge=Math.floor(z*H.height);h===void 0&&(h=m(ce,ge));let ie=v?m(ce,ge):h;return ie.width=ce,ie.height=ge,ie.getContext("2d").drawImage(b,0,0,ce,ge),Ze("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+ce+"x"+ge+")."),ie}else return"data"in b&&Ze("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),b;return b}function A(b){return b.type===Tn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function T(b){i.generateMipmap(b)}function R(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(b,v,U,z,H,ce=!1){if(b!==null){if(i[b]!==void 0)return i[b];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ge;z&&(ge=e.get("EXT_texture_norm16"),ge||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=v;if(v===i.RED&&(U===i.FLOAT&&(ie=i.R32F),U===i.HALF_FLOAT&&(ie=i.R16F),U===i.UNSIGNED_BYTE&&(ie=i.R8),U===i.UNSIGNED_SHORT&&ge&&(ie=ge.R16_EXT),U===i.SHORT&&ge&&(ie=ge.R16_SNORM_EXT)),v===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(ie=i.R8UI),U===i.UNSIGNED_SHORT&&(ie=i.R16UI),U===i.UNSIGNED_INT&&(ie=i.R32UI),U===i.BYTE&&(ie=i.R8I),U===i.SHORT&&(ie=i.R16I),U===i.INT&&(ie=i.R32I)),v===i.RG&&(U===i.FLOAT&&(ie=i.RG32F),U===i.HALF_FLOAT&&(ie=i.RG16F),U===i.UNSIGNED_BYTE&&(ie=i.RG8),U===i.UNSIGNED_SHORT&&ge&&(ie=ge.RG16_EXT),U===i.SHORT&&ge&&(ie=ge.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(ie=i.RG8UI),U===i.UNSIGNED_SHORT&&(ie=i.RG16UI),U===i.UNSIGNED_INT&&(ie=i.RG32UI),U===i.BYTE&&(ie=i.RG8I),U===i.SHORT&&(ie=i.RG16I),U===i.INT&&(ie=i.RG32I)),v===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),U===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),U===i.UNSIGNED_INT&&(ie=i.RGB32UI),U===i.BYTE&&(ie=i.RGB8I),U===i.SHORT&&(ie=i.RGB16I),U===i.INT&&(ie=i.RGB32I)),v===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),U===i.UNSIGNED_INT&&(ie=i.RGBA32UI),U===i.BYTE&&(ie=i.RGBA8I),U===i.SHORT&&(ie=i.RGBA16I),U===i.INT&&(ie=i.RGBA32I)),v===i.RGB&&(U===i.UNSIGNED_SHORT&&ge&&(ie=ge.RGB16_EXT),U===i.SHORT&&ge&&(ie=ge.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),v===i.RGBA){let ae=ce?qr:at.getTransfer(H);U===i.FLOAT&&(ie=i.RGBA32F),U===i.HALF_FLOAT&&(ie=i.RGBA16F),U===i.UNSIGNED_BYTE&&(ie=ae===yt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ge&&(ie=ge.RGBA16_EXT),U===i.SHORT&&ge&&(ie=ge.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(b,v){let U;return b?v===null||v===jn||v===xs?U=i.DEPTH24_STENCIL8:v===Tn?U=i.DEPTH32F_STENCIL8:v===mr&&(U=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===jn||v===xs?U=i.DEPTH_COMPONENT24:v===Tn?U=i.DEPTH_COMPONENT32F:v===mr&&(U=i.DEPTH_COMPONENT16),U}function w(b,v){return A(b)===!0||b.isFramebufferTexture&&b.minFilter!==kt&&b.minFilter!==bn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function D(b){let v=new WeakRef(b);n.get(b).__ref=v,p.add(v),y.register(b,v,v)}function I(b){let v=n.get(b).__ref;v!==void 0&&(p.delete(v),y.unregister(v))}function W(b){k(b.target)}function X(b){L(b.target)}function k(b){b.removeEventListener("dispose",W),I(b),oe(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&d.delete(b)}function L(b){b.removeEventListener("dispose",X),I(b),fe(b)}function Z(){for(let b of p){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?L(v):k(v))}p.clear(),d.clear()}function oe(b){let v=n.get(b);if(v.__webglInit===void 0)return;let U=b.source,z=f.get(U);if(z){let H=z[v.__cacheKey];H.usedTimes--,H.usedTimes===0&&J(b),Object.keys(z).length===0&&f.delete(U)}n.remove(b)}function J(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let U=b.source,z=f.get(U);delete z[v.__cacheKey],a.memory.textures--}function fe(b){let v=n.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&k(U),b.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(v.__webglFramebuffer[H]))for(let ce=0;ce<v.__webglFramebuffer[H].length;ce++)i.deleteFramebuffer(v.__webglFramebuffer[H][ce]);else i.deleteFramebuffer(v.__webglFramebuffer[H]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[H])}else{if(Array.isArray(v.__webglFramebuffer))for(let H=0;H<v.__webglFramebuffer.length;H++)i.deleteFramebuffer(v.__webglFramebuffer[H]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let H=0;H<v.__webglColorRenderbuffer.length;H++)v.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[H]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let z=b.textures;for(let H=0,ce=z.length;H<ce;H++){let ge=n.get(z[H]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(z[H])}n.remove(b)}let te=0;function pe(){te=0}function Me(){return te}function Ee(b){te=b}function Je(){let b=te;return b>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,b}function le(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function ve(b,v){let U=n.get(b);if(b.isVideoTexture&&Ae(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let z=b.image;if(z===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(U,b,v);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+v)}function Pe(b,v){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){vt(U,b,v);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+v)}function De(b,v){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){vt(U,b,v);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+v)}function Se(b,v){let U=n.get(b);if(b.version>0&&U.__version!==b.version){Zt(U,b,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+v)}let We={[Js]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},ht={[kt]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[Au]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[yf]:i.LINEAR_MIPMAP_NEAREST,[_s]:i.LINEAR_MIPMAP_LINEAR},ke={[wf]:i.NEVER,[Fu]:i.ALWAYS,[Tf]:i.LESS,[Nu]:i.LEQUAL,[Ef]:i.EQUAL,[Uu]:i.GEQUAL,[Af]:i.GREATER,[Rf]:i.NOTEQUAL};function st(b,v){let U=v.magFilter,z=v.minFilter;if(v.type===Tn&&v.format!==oi&&v.format!==fi&&e.has("OES_texture_float_linear")===!1&&((U!==kt||z!==kt&&z!==ll)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=kt,z=z!==kt&&z!==bn&&v.mipmaps.length>0?ll:kt),i.texParameteri(b,i.TEXTURE_WRAP_S,We[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,We[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,We[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,ht[U]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,ht[z]),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ke[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===kt||v.minFilter!==Au&&v.minFilter!==_s||v.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ue(b,v){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",W),D(v));let z=v.source,H=f.get(z);H===void 0&&(H={},f.set(z,H));let ce=le(v);if(ce!==b.__cacheKey){H[ce]===void 0&&(H[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),H[ce].usedTimes++;let ge=H[b.__cacheKey];ge!==void 0&&(H[b.__cacheKey].usedTimes--,ge.usedTimes===0&&J(v)),b.__cacheKey=ce,b.__webglTexture=H[ce].texture}return U}function $e(b,v,U){return Math.floor(Math.floor(b/U)/v)}function pt(b,v,U,z){let ce=b.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,U,z,v.data);else{ce.sort((Ne,N)=>Ne.start-N.start);let ge=0;for(let Ne=1;Ne<ce.length;Ne++){let N=ce[ge],se=ce[Ne],me=N.start+N.count,F=$e(se.start,v.width,4),Q=$e(N.start,v.width,4);se.start<=me+1&&F===Q&&$e(se.start+se.count-1,v.width,4)===F?N.count=Math.max(N.count,se.start+se.count-N.start):(++ge,ce[ge]=se)}ce.length=ge+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ne=0,N=ce.length;Ne<N;Ne++){let se=ce[Ne],me=Math.floor(se.start/4),F=Math.ceil(se.count/4),Q=me%v.width,ue=Math.floor(me/v.width),xe=F,C=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(i.TEXTURE_2D,0,Q,ue,xe,C,U,z,v.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function vt(b,v,U){let z=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(z=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(z=i.TEXTURE_3D);let H=Ue(b,v),ce=v.source;t.bindTexture(z,b.__webglTexture,i.TEXTURE0+U);let ge=n.get(ce);if(ce.version!==ge.__version||H===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let C=at.getPrimaries(at.workingColorSpace),q=v.colorSpace===Ii?null:at.getPrimaries(v.colorSpace),B=v.colorSpace===Ii||C===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ae=M(v.image,!1,s.maxTextureSize);ae=ne(v,ae);let ye=r.convert(v.format,v.colorSpace),Ne=r.convert(v.type),N=E(v.internalFormat,ye,Ne,v.normalized,v.colorSpace,v.isVideoTexture);st(z,v);let se,me=v.mipmaps,F=v.isVideoTexture!==!0,Q=ge.__version===void 0||H===!0,ue=ce.dataReady,xe=w(v,ae);if(v.isDepthTexture)N=x(v.format===fi,v.type),Q&&(F?t.texStorage2D(i.TEXTURE_2D,1,N,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,N,ae.width,ae.height,0,ye,Ne,null));else if(v.isDataTexture)if(me.length>0){F&&Q&&t.texStorage2D(i.TEXTURE_2D,xe,N,me[0].width,me[0].height);for(let C=0,q=me.length;C<q;C++)se=me[C],F?ue&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,se.width,se.height,ye,Ne,se.data):t.texImage2D(i.TEXTURE_2D,C,N,se.width,se.height,0,ye,Ne,se.data);v.generateMipmaps=!1}else F?(Q&&t.texStorage2D(i.TEXTURE_2D,xe,N,ae.width,ae.height),ue&&pt(v,ae,ye,Ne)):t.texImage2D(i.TEXTURE_2D,0,N,ae.width,ae.height,0,ye,Ne,ae.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){F&&Q&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,N,me[0].width,me[0].height,ae.depth);for(let C=0,q=me.length;C<q;C++)if(se=me[C],v.format!==ei)if(ye!==null)if(F){if(ue)if(v.layerUpdates.size>0){let B=Gu(se.width,se.height,v.format,v.type);for(let ee of v.layerUpdates){let _e=se.data.subarray(ee*B/se.data.BYTES_PER_ELEMENT,(ee+1)*B/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,ee,se.width,se.height,1,ye,_e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,se.width,se.height,ae.depth,ye,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,C,N,se.width,se.height,ae.depth,0,se.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,se.width,se.height,ae.depth,ye,Ne,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,C,N,se.width,se.height,ae.depth,0,ye,Ne,se.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{F&&Q&&t.texStorage2D(i.TEXTURE_2D,xe,N,me[0].width,me[0].height);for(let C=0,q=me.length;C<q;C++)se=me[C],v.format!==ei?ye!==null?F?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,C,0,0,se.width,se.height,ye,se.data):t.compressedTexImage2D(i.TEXTURE_2D,C,N,se.width,se.height,0,se.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ue&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,se.width,se.height,ye,Ne,se.data):t.texImage2D(i.TEXTURE_2D,C,N,se.width,se.height,0,ye,Ne,se.data)}else if(v.isDataArrayTexture)if(F){if(Q&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,N,ae.width,ae.height,ae.depth),ue)if(v.layerUpdates.size>0){let C=Gu(ae.width,ae.height,v.format,v.type);for(let q of v.layerUpdates){let B=ae.data.subarray(q*C/ae.data.BYTES_PER_ELEMENT,(q+1)*C/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,ae.width,ae.height,1,ye,Ne,B)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ne,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,ae.width,ae.height,ae.depth,0,ye,Ne,ae.data);else if(v.isData3DTexture)F?(Q&&t.texStorage3D(i.TEXTURE_3D,xe,N,ae.width,ae.height,ae.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ne,ae.data)):t.texImage3D(i.TEXTURE_3D,0,N,ae.width,ae.height,ae.depth,0,ye,Ne,ae.data);else if(v.isFramebufferTexture){if(Q)if(F)t.texStorage2D(i.TEXTURE_2D,xe,N,ae.width,ae.height);else{let C=ae.width,q=ae.height;for(let B=0;B<xe;B++)t.texImage2D(i.TEXTURE_2D,B,N,C,q,0,ye,Ne,null),C>>=1,q>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let C=i.canvas;if(C.getAttribute("content")!=="drawable"&&C.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==C){C.appendChild(ae),d.add(v),C.onpaint=_e=>{let Ge=_e.changedElements;for(let gt of d)Ge.includes(gt.image)&&(gt.needsUpdate=!0)},C.requestPaint();return}let q;try{q=C.getElementImageDefaultSize(ae)}catch(_e){if(_e.name!=="InvalidStateError")throw _e;C.requestPaint();return}let B=Math.ceil(q.width),ee=Math.ceil(q.height);if(B===0||ee===0)return;(Q||b.__width!==B||b.__height!==ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,B,ee,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=B,b.__height=ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:B,height:ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(F&&Q){let C=he(me[0]);t.texStorage2D(i.TEXTURE_2D,xe,N,C.width,C.height)}for(let C=0,q=me.length;C<q;C++)se=me[C],F?ue&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,ye,Ne,se):t.texImage2D(i.TEXTURE_2D,C,N,ye,Ne,se);v.generateMipmaps=!1}else if(F){if(Q){let C=he(ae);t.texStorage2D(i.TEXTURE_2D,xe,N,C.width,C.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ne,ae)}else t.texImage2D(i.TEXTURE_2D,0,N,ye,Ne,ae);A(v)&&v.mipmapsAutoUpdate===!0&&T(z),ge.__version=ce.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Zt(b,v,U){if(v.image.length!==6)return;let z=Ue(b,v),H=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);let ce=n.get(H);if(H.version!==ce.__version||z===!0){t.activeTexture(i.TEXTURE0+U);let ge=at.getPrimaries(at.workingColorSpace),ie=v.colorSpace===Ii?null:at.getPrimaries(v.colorSpace),ae=v.colorSpace===Ii||ge===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ye=v.isCompressedTexture||v.image[0].isCompressedTexture,Ne=v.image[0]&&v.image[0].isDataTexture,N=[];for(let ee=0;ee<6;ee++)!ye&&!Ne?N[ee]=M(v.image[ee],!0,s.maxCubemapSize):N[ee]=Ne?v.image[ee].image:v.image[ee],N[ee]=ne(v,N[ee]);let se=N[0],me=r.convert(v.format,v.colorSpace),F=r.convert(v.type),Q=E(v.internalFormat,me,F,v.normalized,v.colorSpace),ue=v.isVideoTexture!==!0,xe=ce.__version===void 0||z===!0,C=H.dataReady,q=w(v,se);st(i.TEXTURE_CUBE_MAP,v);let B;if(v.isDepthTexture){if(Q=x(v.format===fi,v.type),xe)if(ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Q,se.width,se.height);else for(let ee=0;ee<6;ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Q,se.width,se.height,0,me,F,null)}else if(ye){ue&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,q,Q,se.width,se.height);for(let ee=0;ee<6;ee++){B=N[ee].mipmaps;for(let _e=0;_e<B.length;_e++){let Ge=B[_e];v.format!==ei?me!==null?ue?C&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,0,0,Ge.width,Ge.height,me,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,Q,Ge.width,Ge.height,0,Ge.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,0,0,Ge.width,Ge.height,me,F,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e,Q,Ge.width,Ge.height,0,me,F,Ge.data)}}}else{if(B=v.mipmaps,ue&&xe){B.length>0&&q++;let ee=he(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,q,Q,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(Ne){ue?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,N[ee].width,N[ee].height,me,F,N[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Q,N[ee].width,N[ee].height,0,me,F,N[ee].data);for(let _e=0;_e<B.length;_e++){let gt=B[_e].image[ee].image;ue?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,0,0,gt.width,gt.height,me,F,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,Q,gt.width,gt.height,0,me,F,gt.data)}}else{ue?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,me,F,N[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Q,me,F,N[ee]);for(let _e=0;_e<B.length;_e++){let Ge=B[_e];ue?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,0,0,me,F,Ge.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,_e+1,Q,me,F,Ge.image[ee])}}}A(v)&&v.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ce.__version=H.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function lt(b,v,U,z,H,ce){let ge=r.convert(U.format,U.colorSpace),ie=r.convert(U.type),ae=E(U.internalFormat,ge,ie,U.normalized,U.colorSpace),ye=n.get(v),Ne=n.get(U);if(Ne.__renderTarget=v,!ye.__hasExternalTextures){let N=Math.max(1,v.width>>ce),se=Math.max(1,v.height>>ce);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,ce,ae,N,se,v.depth,0,ge,ie,null):t.texImage2D(H,ce,ae,N,se,0,ge,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),O(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,z,H,Ne.__webglTexture,0,de(v)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,z,H,Ne.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(b,v,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer){let z=v.depthTexture,H=z&&z.isDepthTexture?z.type:null,ce=x(v.stencilBuffer,H),ge=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;O(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(v),ce,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(v),ce,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ce,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,b)}else{let z=v.textures;for(let H=0;H<z.length;H++){let ce=z[H],ge=r.convert(ce.format,ce.colorSpace),ie=r.convert(ce.type),ae=E(ce.internalFormat,ge,ie,ce.normalized,ce.colorSpace);O(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(v),ae,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(v),ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(b,v,U){let z=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(v.depthTexture);H.__renderTarget=v;let ce=z?v.depthTexture.image[0]:v.depthTexture.image;(!H.__webglTexture||ce.width!==v.width||ce.height!==v.height)&&(ce.width=v.width,ce.height=v.height,v.depthTexture.needsUpdate=!0),z?Se(v.depthTexture,0):ve(v.depthTexture,0);let ge=H.__webglTexture,ie=de(v),ae=z?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,ye=v.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===oi)O(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ae,ge,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ae,ge,0);else if(v.depthTexture.format===fi)O(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ae,ge,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ae,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(b){let v=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let z=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),z){let H=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,z.removeEventListener("dispose",H)};z.addEventListener("dispose",H),v.__depthDisposeCallback=H}v.__boundDepthTexture=z}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(U)for(let z=0;z<6;z++)wt(v.__webglFramebuffer[z],b,z);else b.texture.mipmaps.length>0?wt(v.__webglFramebuffer[0],b,0):wt(v.__webglFramebuffer,b,0);else if(U){v.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[z]),v.__webglDepthbuffer[z]===void 0)v.__webglDepthbuffer[z]=i.createRenderbuffer(),Jt(v.__webglDepthbuffer[z],b,!1);else{let H=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer[z];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,ce)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Jt(v.__webglDepthbuffer,b,!1);else{let H=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(b,v,U){let z=n.get(b);v!==void 0&&lt(z.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Et(b)}function Pt(b){let v=b.texture,U=n.get(b),z=n.get(v);b.addEventListener("dispose",X),D(b);let H=b.textures,ce=b.isWebGLCubeRenderTarget===!0,ge=H.length>1;if(ge||(z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture()),z.__version=v.version,a.memory.textures++),ce){U.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(v.mipmaps.length>0){U.__webglFramebuffer[ie]=[];for(let ae=0;ae<v.mipmaps.length;ae++)U.__webglFramebuffer[ie][ae]=i.createFramebuffer()}else U.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(v.mipmaps.length>0){U.__webglFramebuffer=[];for(let ie=0;ie<v.mipmaps.length;ie++)U.__webglFramebuffer[ie]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ie=0,ae=H.length;ie<ae;ie++){let ye=n.get(H[ie]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&O(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ie=0;ie<H.length;ie++){let ae=H[ie];U.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ie]);let ye=r.convert(ae.format,ae.colorSpace),Ne=r.convert(ae.type),N=E(ae.internalFormat,ye,Ne,ae.normalized,ae.colorSpace,b.isXRRenderTarget===!0),se=de(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,N,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,U.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(U.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture),st(i.TEXTURE_CUBE_MAP,v);for(let ie=0;ie<6;ie++)if(v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)lt(U.__webglFramebuffer[ie][ae],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae);else lt(U.__webglFramebuffer[ie],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);A(v)?T(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ie=0,ae=H.length;ie<ae;ie++){let ye=H[ie],Ne=n.get(ye),N=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(N=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ne.__webglTexture),st(N,ye),lt(U.__webglFramebuffer,b,ye,i.COLOR_ATTACHMENT0+ie,N,0),A(ye)&&T(N)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ie=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,z.__webglTexture),st(ie,v),v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)lt(U.__webglFramebuffer[ae],b,v,i.COLOR_ATTACHMENT0,ie,ae);else lt(U.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,ie,0);A(v)?T(ie):v.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Et(b)}function V(b){let v=b.textures;for(let U=0,z=v.length;U<z;U++){let H=v[U];if(A(H)&&H.mipmapsAutoUpdate===!0){let ce=R(b),ge=n.get(H).__webglTexture;t.bindTexture(ce,ge),T(ce),t.unbindTexture()}}}let Ht=[];function mt(b){if(b.samples>0){if(O(b)===!1){let v=b.textures,U=b.width,z=b.height,H=i.COLOR_BUFFER_BIT,ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(b),ie=v.length>1;if(ie)for(let ye=0;ye<v.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ye=0;ye<v.length;ye++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[ye]);let Ne=n.get(v[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,U,z,0,0,U,z,H,i.NEAREST),l===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+ye),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Ht.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ye=0;ye<v.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ge.__webglColorRenderbuffer[ye]);let Ne=n.get(v[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let v=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function de(b){return Math.min(s.maxSamples,b.samples)}function O(b){let v=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ae(b){let v=a.render.frame;u.get(b)!==v&&(u.set(b,v),b.update())}function ne(b,v){let U=b.colorSpace,z=b.format,H=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==Xr&&U!==Ii&&(at.getTransfer(U)===yt?(z!==ei||H!==Rn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",U)),v}function he(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=pe,this.getTextureUnits=Me,this.setTextureUnits=Ee,this.setTexture2D=ve,this.setTexture2DArray=Pe,this.setTexture3D=De,this.setTextureCube=Se,this.rebindTextures=Ot,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=O,this.dispose=Z}function Zv(i,e){function t(n,s=Ii){let r,a=at.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Iu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Cu)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===jn)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Du)return i.RGB;if(n===ei)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===Ea||n===Aa||n===Ra||n===Ca)if(a===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===_l||n===xl||n===vl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Ia||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yl||n===Ml)return a===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Hl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return a===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Wl||n===Pa||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Jv=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wt({vertexShader:Jv,fragmentShader:Kv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sh=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,y=typeof XRWebGLBinding<"u",g=new ih,m={},M=t.getContextAttributes(),A=null,T=null,R=[],E=[],x=new Fe,w=null,D=null,I=new ln;I.viewport=new Ct;let W=new ln;W.viewport=new Ct;let X=[I,W],k=new rl,L=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let ve=R[le];return ve===void 0&&(ve=new tr,R[le]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(le){let ve=R[le];return ve===void 0&&(ve=new tr,R[le]=ve),ve.getGripSpace()},this.getHand=function(le){let ve=R[le];return ve===void 0&&(ve=new tr,R[le]=ve),ve.getHandSpace()};function oe(le){let ve=E.indexOf(le.inputSource);if(ve===-1)return;let Pe=R[ve];Pe!==void 0&&(Pe.update(le.inputSource,le.frame,c||a),Pe.dispatchEvent({type:le.type,data:le.inputSource}))}function J(){s.removeEventListener("select",oe),s.removeEventListener("selectstart",oe),s.removeEventListener("selectend",oe),s.removeEventListener("squeeze",oe),s.removeEventListener("squeezestart",oe),s.removeEventListener("squeezeend",oe),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",fe);for(let le=0;le<R.length;le++){let ve=E[le];ve!==null&&(E[le]=null,R[le].disconnect(ve))}L=null,Z=null,g.reset();for(let le in m)delete m[le];if(e.setRenderTarget(A),f=null,h=null,d=null,s=null,T=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),D!==null){let le=D.camera;le.fov=D.fov,le.zoom=D.zoom,le.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(le){c=le},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",oe),s.addEventListener("selectstart",oe),s.addEventListener("selectend",oe),s.addEventListener("squeeze",oe),s.addEventListener("squeezestart",oe),s.addEventListener("squeezeend",oe),s.addEventListener("end",J),s.addEventListener("inputsourceschange",fe),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,De=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=M.stencil?fi:oi,De=M.stencil?xs:jn);let We={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(We),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),T=new Vt(h.textureWidth,h.textureHeight,{format:ei,type:Rn,depthTexture:new Ai(h.textureWidth,h.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Vt(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function fe(le){for(let ve=0;ve<le.removed.length;ve++){let Pe=le.removed[ve],De=E.indexOf(Pe);De>=0&&(E[De]=null,R[De].disconnect(Pe))}for(let ve=0;ve<le.added.length;ve++){let Pe=le.added[ve],De=E.indexOf(Pe);if(De===-1){for(let We=0;We<R.length;We++)if(We>=E.length){E.push(Pe),De=We;break}else if(E[We]===null){E[We]=Pe,De=We;break}if(De===-1)break}let Se=R[De];Se&&Se.connect(Pe)}}function te(le,ve){ve===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(ve.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let ve=le.near,Pe=le.far;g.texture!==null&&(g.depthNear>0&&(ve=g.depthNear),g.depthFar>0&&(Pe=g.depthFar)),k.near=W.near=I.near=ve,k.far=W.far=I.far=Pe,(L!==k.near||Z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,Z=k.far),k.layers.mask=le.layers.mask|6,I.layers.mask=k.layers.mask&-5,W.layers.mask=k.layers.mask&-3;let De=le.parent,Se=k.cameras;te(k,De);for(let We=0;We<Se.length;We++)te(Se[We],De);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),D===null&&le.isPerspectiveCamera&&(D={camera:le,fov:le.fov,zoom:le.zoom}),pe(le,k,De)};function pe(le,ve,Pe){Pe===null?le.matrix.copy(ve.matrixWorld):(le.matrix.copy(Pe.matrixWorld),le.matrix.invert(),le.matrix.multiply(ve.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ve.projectionMatrix),le.projectionMatrixInverse.copy(ve.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Zr*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(le){l=le,h!==null&&(h.fixedFoveation=le),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=le)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(le){return m[le]};let Me=null;function Ee(le,ve){if(u=ve.getViewerPose(c||a),p=ve,u!==null){let Pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let De=!1;Pe.length!==k.cameras.length&&(k.cameras.length=0,De=!0);for(let ke=0;ke<Pe.length;ke++){let st=Pe[ke],Ue=null;if(f!==null)Ue=f.getViewport(st);else{let pt=d.getViewSubImage(h,st);Ue=pt.viewport,ke===0&&(e.setRenderTargetTextures(T,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(T))}let $e=X[ke];$e===void 0&&($e=new ln,$e.layers.enable(ke),$e.viewport=new Ct,X[ke]=$e),$e.matrix.fromArray(st.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(st.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ke===0&&(k.matrix.copy($e.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),De===!0&&k.cameras.push($e)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let ke=d.getDepthInformation(Pe[0]);ke&&ke.isValid&&ke.texture&&g.init(ke,s.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let ke=0;ke<Pe.length;ke++){let st=Pe[ke].camera;if(st){let Ue=m[st];Ue||(Ue=new sa,m[st]=Ue);let $e=d.getCameraImage(st);Ue.sourceTexture=$e}}}}for(let Pe=0;Pe<R.length;Pe++){let De=E[Pe],Se=R[Pe];De!==null&&Se!==void 0&&Se.update(De,ve,c||a)}Me&&Me(le,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),p=null}let Je=new ap;Je.setAnimationLoop(Ee),this.setAnimationLoop=function(le){Me=le},this.dispose=function(){}}},Qv=new Mt,gp=new Ke;gp.set(-1,0,0,0,1,0,0,0,1);function jv(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ku(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,A,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,M,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===un&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===un&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),A=M.envMap,T=M.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ey(i,e,t,n){let s={},r={};function a(M,A){let T=A.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,A){let T=s[M.id];T===void 0&&(p(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",g));let R=A.program;n.updateUBOMapping(M,R);let E=e.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let A=i.createBuffer(),T=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],T=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let E=0,x=T.length;E<x;E++){let w=T[E];if(Array.isArray(w))for(let D=0,I=w.length;D<I;D++)u(w[D],E,D,R);else u(w,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,T,R){if(h(M,A,T,R)===!0){let E=M.__offset,x=M.value;if(Array.isArray(x)){let w=0;for(let D=0;D<x.length;D++){let I=x[D],W=y(I,!0);d(I,M.__data,w),w+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,M.__data)}}function d(M,A,T){typeof M=="number"||typeof M=="boolean"?A[T]=M:M.isMatrix3?(A[T]=M.elements[0],A[T+1]=M.elements[1],A[T+2]=M.elements[2],A[T+3]=0,A[T+4]=M.elements[3],A[T+5]=M.elements[4],A[T+6]=M.elements[5],A[T+7]=0,A[T+8]=M.elements[6],A[T+9]=M.elements[7],A[T+10]=M.elements[8],A[T+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-T),T):M.toArray(A,T)}function h(M,A,T,R){let E=M.value,x=A+"_"+T;if(Array.isArray(E)){R[x]===void 0&&(R[x]=[]);let w=R[x],D=!1;for(let I=0;I<E.length;I++)f(E[I],w,I)===!0&&(D=!0);return D}return f(E,R,x)}function f(M,A,T){if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:ArrayBuffer.isView(M)?A[T]=M.slice():A[T]=M.clone(),!0;{let R=A[T];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function p(M){let A=M.uniforms,T=0,R=16;for(let x=0,w=A.length;x<w;x++){let D=Array.isArray(A[x])?A[x]:[A[x]];for(let I=0,W=D.length;I<W;I++){let X=D[I],k=Array.isArray(X.value)?X.value:[X.value],L=Array.isArray(A[x])||Array.isArray(X.value),Z=T;for(let J=0,fe=k.length;J<fe;J++){let te=k[J],pe=y(te,L),Me=T%R,Ee=Me%pe.boundary,Je=Me+Ee;T+=Ee,Je!==0&&R-Je<pe.storage&&(T+=R-Je),J===0&&(Z=T),T+=pe.storage}let oe=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new oe((T-Z)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Z}}let E=T%R;return E>0&&(T+=R-E),M.__size=T,M.__cache={},this}function y(M,A){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(M){let A=M.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var ty=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function ny(){return pi===null&&(pi=new jr(ty,16,16,Zi,jt),pi.name="DFG_LUT",pi.minFilter=bn,pi.magFilter=bn,pi.wrapS=ri,pi.wrapT=ri,pi.generateMipmaps=!1,pi.needsUpdate=!0),pi}var Ql=class{constructor(e={}){let{canvas:t=Cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Rn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let y=f,g=new Set([ml,pl,fl]),m=new Set([Rn,jn,mr,xs,ul,hl]),M=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,E=null,x=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,W=!1,X=null,k=null,L=null,Z=null;this._outputColorSpace=an;let oe=0,J=0,fe=null,te=-1,pe=null,Me=new Ct,Ee=new Ct,Je=null,le=new He(0),ve=0,Pe=t.width,De=t.height,Se=1,We=null,ht=null,ke=new Ct(0,0,Pe,De),st=new Ct(0,0,Pe,De),Ue=!1,$e=new Hi,pt=new qo,vt=!1,Zt=!1,lt=new Mt,Jt=new $,wt=new Ct,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function Pt(){return fe===null?Se:1}let V=n;function Ht(S,G){return t.getContext(S,G)}let mt,de,O,Ae,ne,he,b,v,U,z,H,ce,ge,ie,ae,ye,Ne,N,se,me,F,Q,ue;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",B,!1),t.addEventListener("webglcontextcreationerror",ee,!1),V===null){let G="webgl2";if(V=Ht(G,S),V===null)throw Ht(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(S){throw t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Xe("WebGLRenderer: "+S.message),S}function xe(){mt=new fx(V),mt.init(),F=new Zv(V,mt),de=new nx(V,mt,e,F),O=new $v(V,mt),de.reversedDepthBuffer&&h&&O.buffers.depth.setReversed(!0),k=V.createFramebuffer(),L=V.createFramebuffer(),Z=V.createFramebuffer(),Ae=new gx(V),ne=new Dv,he=new Yv(V,mt,O,ne,de,F,Ae),b=new dx(I),v=new m0(V),Q=new ex(V,v),U=new px(V,v,Ae,Q),z=new xx(V,U,v,Q,Ae),N=new _x(V,de,he),ae=new ix(ne),H=new Lv(I,b,mt,de,Q,ae),ce=new jv(I,ne),ge=new Uv,ie=new Hv(mt),Ne=new j_(I,b,O,z,p,l),ye=new qv(I,z,de),ue=new ey(V,Ae,de,O),se=new tx(V,mt,Ae),me=new mx(V,mt,Ae),Ae.programs=H.programs,I.capabilities=de,I.extensions=mt,I.properties=ne,I.renderLists=ge,I.shadowMap=ye,I.state=O,I.info=Ae}y!==Rn&&(D=new yx(y,t.width,t.height,o,s,r));let C=new sh(I,V);this.xr=C,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let S=mt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=mt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(S){S===void 0||S===Se||(Se=S,this.setSize(Pe,De,!1))},this.getSize=function(S){return S.set(Pe,De)},this.setSize=function(S,G,re=!0){if(C.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=S,De=G,t.width=Math.floor(S*Se),t.height=Math.floor(G*Se),re===!0&&(t.style.width=S+"px",t.style.height=G+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(Pe*Se,De*Se).floor()},this.setDrawingBufferSize=function(S,G,re){Pe=S,De=G,Se=re,t.width=Math.floor(S*re),t.height=Math.floor(G*re),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,S,G)},this.setEffects=function(S){if(y===Rn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let G=0;G<S.length;G++)if(S[G].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Me)},this.getViewport=function(S){return S.copy(ke)},this.setViewport=function(S,G,re,K){S.isVector4?ke.set(S.x,S.y,S.z,S.w):ke.set(S,G,re,K),O.viewport(Me.copy(ke).multiplyScalar(Pt()).round())},this.getScissor=function(S){return S.copy(st)},this.setScissor=function(S,G,re,K){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,G,re,K),O.scissor(Ee.copy(st).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(S){O.setScissorTest(Ue=S)},this.setOpaqueSort=function(S){We=S},this.setTransparentSort=function(S){ht=S},this.getClearColor=function(S){return S.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(S=!0,G=!0,re=!0){let K=0;if(S){let j=!1;if(fe!==null){let we=fe.texture.format;j=g.has(we)}if(j){let we=fe.texture.type,Oe=m.has(we),Te=Ne.getClearColor(),Le=Ne.getClearAlpha(),Ve=Te.r,Ye=Te.g,ct=Te.b;Oe?(M[0]=Ve,M[1]=Ye,M[2]=ct,M[3]=Le,V.clearBufferuiv(V.COLOR,0,M)):(A[0]=Ve,A[1]=Ye,A[2]=ct,A[3]=Le,V.clearBufferiv(V.COLOR,0,A))}else K|=V.COLOR_BUFFER_BIT}G&&(K|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),X=S},this.dispose=function(){t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",B,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),D!==null&&D.dispose(),Ne.dispose(),ge.dispose(),ie.dispose(),he.dispose(),ne.dispose(),b.dispose(),z.dispose(),U.dispose(),Q.dispose(),ue.dispose(),H.dispose(),C.dispose(),C.removeEventListener("sessionstart",dt),C.removeEventListener("sessionend",Bt),Lt.stop()};function q(S){S.preventDefault(),Yr("WebGLRenderer: Context Lost."),W=!0}function B(){Yr("WebGLRenderer: Context Restored."),W=!1;let S=Ae.autoReset,G=ye.enabled,re=ye.autoUpdate,K=ye.needsUpdate,j=ye.type;xe(),Ae.autoReset=S,ye.enabled=G,ye.autoUpdate=re,ye.needsUpdate=K,ye.type=j}function ee(S){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function _e(S){let G=S.target;G.removeEventListener("dispose",_e),Ge(G)}function Ge(S){gt(S),ne.remove(S)}function gt(S){let G=ne.get(S).programs;G!==void 0&&(G.forEach(function(re){H.releaseProgram(re)}),(S.isShaderMaterial||S.isNodeMaterial)&&H.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,re,K,j,we){G===null&&(G=Et);let Oe=j.isMesh&&j.matrixWorld.determinantAffine()<0,Te=ym(S,G,re,K,j);O.setMaterial(K,Oe);let Le=re.index,Ve=1;if(K.wireframe===!0){if(Le=U.getWireframeAttribute(re),Le===void 0)return;Ve=2}let Ye=re.drawRange,ct=re.attributes.position,ze=Ye.start*Ve,rt=(Ye.start+Ye.count)*Ve;we!==null&&(ze=Math.max(ze,we.start*Ve),rt=Math.min(rt,(we.start+we.count)*Ve)),Le!==null?(ze=Math.max(ze,0),rt=Math.min(rt,Le.count)):ct!=null&&(ze=Math.max(ze,0),rt=Math.min(rt,ct.count));let Gt=rt-ze;if(Gt<0||Gt===1/0)return;Q.setup(j,K,Te,re,Le);let It,Rt=se;if(Le!==null&&(It=v.get(Le),Rt=me,Rt.setIndex(It)),j.isMesh)K.wireframe===!0?(O.setLineWidth(K.wireframeLinewidth*Pt()),Rt.setMode(V.LINES)):Rt.setMode(V.TRIANGLES);else if(j.isLine){let pn=K.linewidth;pn===void 0&&(pn=1),O.setLineWidth(pn*Pt()),j.isLineSegments?Rt.setMode(V.LINES):j.isLineLoop?Rt.setMode(V.LINE_LOOP):Rt.setMode(V.LINE_STRIP)}else j.isPoints?Rt.setMode(V.POINTS):j.isSprite&&Rt.setMode(V.TRIANGLES);if(j.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let pn=j._multiDrawStarts,Be=j._multiDrawCounts,yn=j._multiDrawCount,St=Le?v.get(Le).bytesPerElement:1,es=ne.get(K).currentProgram.getUniforms();for(let mn=0;mn<yn;mn++)es.setValue(V,"_gl_DrawID",mn),Rt.render(pn[mn]/St,Be[mn])}else if(j.isInstancedMesh)Rt.renderInstances(ze,Gt,j.count);else if(re.isInstancedBufferGeometry){let pn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Be=Math.min(re.instanceCount,pn);Rt.renderInstances(ze,Gt,Be)}else Rt.render(ze,Gt)};function be(S,G,re,K){X!==null&&S.isNodeMaterial&&X.setObject(K,S),vt===!0&&ae.setState(S,re,!1),S.transparent===!0&&S.side===hn&&S.forceSinglePass===!1?(S.side=un,S.needsUpdate=!0,Bn(S,G,K),S.side=$i,S.needsUpdate=!0,Bn(S,G,K),S.side=hn):Bn(S,G,K)}this.compile=function(S,G,re=null){re===null&&(re=S),X!==null&&X.renderStart(S,G,re),E=ie.get(re),E.init(G),w.push(E),re.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),S!==re&&S.traverseVisible(function(j){j.isLight&&j.layers.test(G.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),X!==null&&X.updateLights(E.state.lightsArray),Zt=this.localClippingEnabled,vt=ae.init(this.clippingPlanes,Zt),vt===!0&&ae.setGlobalState(this.clippingPlanes,G),X!==null&&ye.render(E.state.shadowsArray,re,G);let K=new Set;return S.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let we=j.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){let Te=we[Oe];be(Te,re,G,j),K.add(Te)}else be(we,re,G,j),K.add(we)}),E=w.pop(),X!==null&&X.renderEnd(),K},this.compileAsync=function(S,G,re=null){let K=this.compile(S,G,re);return new Promise(j=>{function we(){if(K.forEach(function(Oe){let Le=ne.get(Oe).currentProgram;(Le===void 0||Le.isReady())&&K.delete(Oe)}),K.size===0){j(S);return}setTimeout(we,10)}mt.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let qe=null;function et(S){qe&&qe(S)}function dt(){Lt.stop()}function Bt(){Lt.start()}let Lt=new ap;Lt.setAnimationLoop(et),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(S){qe=S,C.setAnimationLoop(S),S===null?Lt.stop():Lt.start()},C.addEventListener("sessionstart",dt),C.addEventListener("sessionend",Bt),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;X!==null&&X.renderStart(S,G);let re=C.enabled===!0&&C.isPresenting===!0,K=D!==null&&(fe===null||re)&&D.begin(I,fe);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(C.cameraAutoUpdate===!0&&C.updateCamera(G),G=C.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,G,fe),E=ie.get(S,w.length),E.init(G),E.state.textureUnits=he.getTextureUnits(),w.push(E),lt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pt.setFromArrayCamera(G):$e.setFromProjectionMatrix(lt,zn,G.reversedDepth),Zt=this.localClippingEnabled,vt=ae.init(this.clippingPlanes,Zt),R=ge.get(S,x.length),R.init(),x.push(R),this.info.render.frame++,C.enabled===!0&&C.isPresenting===!0){let Oe=I.xr.getDepthSensingMesh();Oe!==null&&En(Oe,G,-1/0,I.sortObjects)}En(S,G,0,I.sortObjects),R.finish(),X!==null&&X.updateLights(E.state.lightsArray),I.sortObjects===!0&&R.sort(We,ht),Ot=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,Ot&&Ne.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ae.beginShadows();let j=E.state.shadowsArray;if(ye.render(j,S,G),vt===!0&&ae.endShadows(),(K&&D.hasRenderPass())===!1){let Oe=R.opaque,Te=R.transmissive;if(E.setupLights(),G.isArrayCamera){let Le=G.cameras;if(Te.length>0)for(let Ve=0,Ye=Le.length;Ve<Ye;Ve++){let ct=Le[Ve];fn(Oe,Te,S,ct)}Ot&&Ne.render(S);for(let Ve=0,Ye=Le.length;Ve<Ye;Ve++){let ct=Le[Ve];sn(R,S,ct,ct.viewport)}}else Te.length>0&&fn(Oe,Te,S,G),Ot&&Ne.render(S),sn(R,S,G)}fe!==null&&J===0&&(he.updateMultisampleRenderTarget(fe),he.updateRenderTargetMipmap(fe)),K&&D.end(I),S.isScene===!0&&S.onAfterRender(I,S,G),Q.resetDefaultState(),te=-1,pe=null,w.pop(),w.length>0?(E=w[w.length-1],he.setTextureUnits(E.state.textureUnits),vt===!0&&ae.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,X!==null&&X.renderEnd()};function En(S,G,re,K){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)re=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let Oe=G.isArrayCamera?pt:$e;if(!S.frustumCulled||S.intersectsFrustum(Oe)){K&&wt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(lt);let Te=z.update(S),Le=S.material;Le.visible&&R.push(S,Te,Le,re,wt.z,null,G)}}else if(S.isMesh||S.isLine||S.isPoints){let Oe=G.isArrayCamera?pt:$e;if(!S.frustumCulled||S.intersectsFrustum(Oe)){let Te=z.update(S),Le=S.material;if(K&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),wt.copy(S.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),wt.copy(Te.boundingSphere.center)),wt.applyMatrix4(S.matrixWorld).applyMatrix4(lt)),Array.isArray(Le)){let Ve=Te.groups;for(let Ye=0,ct=Ve.length;Ye<ct;Ye++){let ze=Ve[Ye],rt=Le[ze.materialIndex];rt&&rt.visible&&R.push(S,Te,rt,re,wt.z,ze,G)}}else Le.visible&&R.push(S,Te,Le,re,wt.z,null,G)}}}let we=S.children;for(let Oe=0,Te=we.length;Oe<Te;Oe++)En(we[Oe],G,re,K)}function sn(S,G,re,K){let{opaque:j,transmissive:we,transparent:Oe}=S;E.setupLightsView(re),vt===!0&&ae.setGlobalState(I.clippingPlanes,re),K&&O.viewport(Me.copy(K)),j.length>0&&On(j,G,re),we.length>0&&On(we,G,re),Oe.length>0&&On(Oe,G,re),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function fn(S,G,re,K){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[K.id]===void 0){let ze=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[K.id]=new Vt(1,1,{generateMipmaps:!0,type:ze?jt:Rn,minFilter:_s,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let we=E.state.transmissionRenderTarget[K.id],Oe=K.viewport||Me;we.setSize(Oe.z*I.transmissionResolutionScale,Oe.w*I.transmissionResolutionScale);let Te=I.getRenderTarget(),Le=I.getActiveCubeFace(),Ve=I.getActiveMipmapLevel();I.setRenderTarget(we),I.getClearColor(le),ve=I.getClearAlpha(),ve<1&&I.setClearColor(16777215,.5),I.clear(),Ot&&Ne.render(re);let Ye=I.toneMapping;I.toneMapping=di;let ct=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),E.setupLightsView(K),vt===!0&&ae.setGlobalState(I.clippingPlanes,K),On(S,re,K),he.updateMultisampleRenderTarget(we),he.updateRenderTargetMipmap(we),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let rt=0,Gt=G.length;rt<Gt;rt++){let It=G[rt],{object:Rt,geometry:pn,material:Be,group:yn}=It;if(Be.side===hn&&Rt.layers.test(K.layers)){let St=Be.side;Be.side=un,Be.needsUpdate=!0,ji(Rt,re,K,pn,Be,yn),Be.side=St,Be.needsUpdate=!0,ze=!0}}ze===!0&&(he.updateMultisampleRenderTarget(we),he.updateRenderTargetMipmap(we))}I.setRenderTarget(Te,Le,Ve),I.setClearColor(le,ve),ct!==void 0&&(K.viewport=ct),I.toneMapping=Ye}function On(S,G,re){let K=G.isScene===!0?G.overrideMaterial:null;for(let j=0,we=S.length;j<we;j++){let Oe=S[j],{object:Te,geometry:Le,group:Ve}=Oe,Ye=Oe.material;Ye.allowOverride===!0&&K!==null&&(Ye=K),Te.layers.test(re.layers)&&ji(Te,G,re,Le,Ye,Ve)}}function ji(S,G,re,K,j,we){X!==null&&j.isNodeMaterial&&X.setObject(S,j),S.onBeforeRender(I,G,re,K,j,we),S.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),j.onBeforeRender(I,G,re,K,S,we),j.transparent===!0&&j.side===hn&&j.forceSinglePass===!1?(j.side=un,j.needsUpdate=!0,I.renderBufferDirect(re,G,K,j,S,we),j.side=$i,j.needsUpdate=!0,I.renderBufferDirect(re,G,K,j,S,we),j.side=hn):I.renderBufferDirect(re,G,K,j,S,we),S.onAfterRender(I,G,re,K,j,we)}function Es(S){let G=0;for(let re of S)re.texture!==null&&G++;return G}function Bn(S,G,re){G.isScene!==!0&&(G=Et);let K=ne.get(S),j=E.state.lights,we=E.state.shadowsArray,Oe=j.state.version,Te=H.getParameters(S,j.state,we,G,re,E.state.lightProbeGridArray),Le=H.getProgramCacheKey(Te),Ve=K.programs;K.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?G.environment:null,K.fog=G.fog;let Ye=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;K.envMap=b.get(S.envMap||K.environment,Ye),K.envMapRotation=K.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,Ve===void 0&&(S.addEventListener("dispose",_e),Ve=new Map,K.programs=Ve,K.programVariants=new Map);let ct=Ve.get(Le);if(ct!==void 0){if(K.currentProgram===ct&&K.lightsStateVersion===Oe)return Zh(S,Te),ct}else Te.uniforms=H.getUniforms(S),X!==null&&S.isNodeMaterial&&X.build(S,re,Te),S.onBeforeCompile(Te,I),ct=H.acquireProgram(Te,Le),Ve.set(Le,ct),K.uniforms=Te.uniforms;let ze=K.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ze.clippingPlanes=ae.uniform),Zh(S,Te),K.needsLights=Sm(S),K.lightsStateVersion=Oe,K.needsLights&&(ze.ambientLightColor.value=j.state.ambient,ze.sunLights.value=j.state.sun,ze.sunLightShadows.value=j.state.sunShadow,ze.directionalLights.value=j.state.directional,ze.directionalLightShadows.value=j.state.directionalShadow,ze.spotLights.value=j.state.spot,ze.spotLightShadows.value=j.state.spotShadow,ze.rectAreaLights.value=j.state.rectArea,ze.ltc_1.value=j.state.rectAreaLTC1,ze.ltc_2.value=j.state.rectAreaLTC2,ze.pointLights.value=j.state.point,ze.pointLightShadows.value=j.state.pointShadow,ze.hemisphereLights.value=j.state.hemi,ze.sunShadowMatrix.value=j.state.sunShadowMatrix,ze.sunShadowCascade.value=j.state.sunShadowCascade,ze.directionalShadowMatrix.value=j.state.directionalShadowMatrix,ze.spotLightMatrix.value=j.state.spotLightMatrix,ze.spotLightMap.value=j.state.spotLightMap,ze.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=Es(E.state.lightProbeGridArray),K.currentProgram=ct,K.uniformsList=null,ct}function As(S,G,re,K,j){let we=ne.get(S),Oe=we.currentProgram.id+","+K+","+j,Te=we.programVariants.get(Oe);return Te===void 0?(Te=Bn(S,G,re),we.programVariants.set(Oe,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=K,we.toneMapping=j),Te}function Yh(S){if(S.uniformsList===null){let G=S.currentProgram.getUniforms();S.uniformsList=gr.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function Zh(S,G){let re=ne.get(S);re.outputColorSpace=G.outputColorSpace,re.batching=G.batching,re.batchingColor=G.batchingColor,re.instancing=G.instancing,re.instancingColor=G.instancingColor,re.instancingMorph=G.instancingMorph,re.skinning=G.skinning,re.morphTargets=G.morphTargets,re.morphNormals=G.morphNormals,re.morphColors=G.morphColors,re.morphTargetsCount=G.morphTargetsCount,re.numClippingPlanes=G.numClippingPlanes,re.numIntersection=G.numClipIntersection,re.vertexAlphas=G.vertexAlphas,re.vertexTangents=G.vertexTangents,re.toneMapping=G.toneMapping}function ym(S,G,re,K,j){G.isScene!==!0&&(G=Et),he.resetTextureUnits();let we=G.fog,Oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?G.environment:null,Te=fe===null?I.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:at.workingColorSpace,Le=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ve=b.get(K.envMap||Oe,Le),Ye=K.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ct=!!re.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!re.morphAttributes.position,rt=!!re.morphAttributes.normal,Gt=!!re.morphAttributes.color,It=di;K.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(It=I.toneMapping);let Rt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,pn=Rt!==void 0?Rt.length:0,Be=ne.get(K),yn=E.state.lights;if(vt===!0&&(Zt===!0||S!==pe)){let Dt=S===pe&&K.id===te;ae.setState(K,S,Dt)}let St=!1,es=!1;K.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==yn.state.version||j.isBatchedMesh&&Be.batching===!1||!j.isBatchedMesh&&Be.batching===!0||j.isBatchedMesh&&Be.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Be.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Be.instancing===!1||!j.isInstancedMesh&&Be.instancing===!0||j.isSkinnedMesh&&Be.skinning===!1||!j.isSkinnedMesh&&Be.skinning===!0||j.isInstancedMesh&&Be.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Be.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Be.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Be.instancingMorph===!1&&j.morphTexture!==null||Be.envMap!==Ve||K.fog===!0&&Be.fog!==we||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ae.numPlanes||Be.numIntersection!==ae.numIntersection)||Be.vertexAlphas!==Ye||Be.vertexTangents!==ct||Be.morphTargets!==ze||Be.morphNormals!==rt||Be.morphColors!==Gt||Be.morphTargetsCount!==pn||Be.numLightProbeGrids!==Es(E.state.lightProbeGridArray)?St=!0:(Be.outputColorSpace!==Te||Be.toneMapping!==It)&&(es=!0):(St=!0,Be.__version=K.version);let mn=Be.currentProgram;(St===!0||es===!0)&&(mn=es===!0?As(K,G,j,Te,It):Bn(K,G,j),X&&K.isNodeMaterial&&X.onUpdateProgram(K,mn,Be));let Ka=!1,Ui=!1,ts=!1,_t=mn.getUniforms(),rn=Be.uniforms;if(O.useProgram(mn.program)&&(Ka=!0,Ui=!0,ts=!0),K.id!==te&&(te=K.id,Ui=!0),Ka||pe!==S){O.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),_t.setValue(V,"projectionMatrix",S.projectionMatrix),_t.setValue(V,"viewMatrix",S.matrixWorldInverse);let Kt=_t.map.cameraPosition;Kt!==void 0&&Kt.setValue(V,Jt.setFromMatrixPosition(S.matrixWorld)),de.logarithmicDepthBuffer&&_t.setValue(V,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&_t.setValue(V,"isOrthographic",S.isOrthographicCamera===!0),pe!==S&&(pe=S,Ui=!0,ts=!0)}if(Be.needsLights&&(yn.state.sunShadowMap.length>0&&_t.setValue(V,"sunShadowMap",yn.state.sunShadowMap,he),yn.state.directionalShadowMap.length>0&&_t.setValue(V,"directionalShadowMap",yn.state.directionalShadowMap,he),yn.state.spotShadowMap.length>0&&_t.setValue(V,"spotShadowMap",yn.state.spotShadowMap,he),yn.state.pointShadowMap.length>0&&_t.setValue(V,"pointShadowMap",yn.state.pointShadowMap,he)),j.isSkinnedMesh){_t.setOptional(V,j,"bindMatrix"),_t.setOptional(V,j,"bindMatrixInverse");let Dt=j.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),_t.setValue(V,"boneTexture",Dt.boneTexture,he))}j.isBatchedMesh&&(_t.setOptional(V,j,"batchingTexture"),_t.setValue(V,"batchingTexture",j._matricesTexture,he),_t.setOptional(V,j,"batchingIdTexture"),_t.setValue(V,"batchingIdTexture",j._indirectTexture,he),_t.setOptional(V,j,"batchingColorTexture"),j._colorsTexture!==null&&_t.setValue(V,"batchingColorTexture",j._colorsTexture,he));let Wn=re.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&N.update(j,re,mn),(Ui||Be.receiveShadow!==j.receiveShadow)&&(Be.receiveShadow=j.receiveShadow,_t.setValue(V,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&G.environment!==null&&(rn.envMapIntensity.value=G.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=ny()),Ui){if(_t.setValue(V,"toneMappingExposure",I.toneMappingExposure),Be.needsLights&&Mm(rn,ts),we&&K.fog===!0&&ce.refreshFogUniforms(rn,we),ce.refreshMaterialUniforms(rn,K,Se,De,E.state.transmissionRenderTarget[S.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Dt=T,Kt=0;for(let ti of E.state.lightProbeGridArray)ti.texture!==null&&(Dt.textures[Kt]=ti.texture,Dt.min[Kt]=ti.boundingBox.min,Dt.max[Kt]=ti.boundingBox.max,Dt.resolution[Kt]=ti.resolution,Dt.intensity[Kt]=ti.intensity,Kt++);for(let ti in Dt)Dt[ti].length=Kt;rn.probesSH.value=Dt.textures,rn.probesMin.value=Dt.min,rn.probesMax.value=Dt.max,rn.probesResolution.value=Dt.resolution,rn.probesIntensity.value=Dt.intensity}gr.upload(V,Yh(Be),rn,he)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(gr.upload(V,Yh(Be),rn,he),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&_t.setValue(V,"center",j.center),_t.setValue(V,"modelViewMatrix",j.modelViewMatrix),_t.setValue(V,"normalMatrix",j.normalMatrix),_t.setValue(V,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let Dt=K.uniformsGroups;for(let Kt=0,ti=Dt.length;Kt<ti;Kt++){let Kh=Dt[Kt];ue.update(Kh,mn),ue.bind(Kh,mn)}}return mn}function Mm(S,G){S.ambientLightColor.needsUpdate=G,S.sunLights.needsUpdate=G,S.sunLightShadows.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function Sm(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(S,G,re){let K=ne.get(S);K.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ne.get(S.texture).__webglTexture=G,ne.get(S.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:re,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,G){let re=ne.get(S);re.__webglFramebuffer=G,re.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(S,G=0,re=0){fe=S,oe=G,J=re;let K=null,j=!1,we=!1;if(S){let Te=ne.get(S);if(Te.__useDefaultFramebuffer!==void 0){O.bindFramebuffer(V.FRAMEBUFFER,Te.__webglFramebuffer),Me.copy(S.viewport),Ee.copy(S.scissor),Je=S.scissorTest,O.viewport(Me),O.scissor(Ee),O.setScissorTest(Je),te=-1;return}else if(Te.__webglFramebuffer===void 0)he.setupRenderTarget(S);else if(Te.__hasExternalTextures)he.rebindTextures(S,ne.get(S.texture).__webglTexture,ne.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ye=S.depthTexture;if(Te.__boundDepthTexture!==Ye){if(Ye!==null&&ne.has(Ye)&&(S.width!==Ye.image.width||S.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(S)}}let Le=S.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(we=!0);let Ve=ne.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?K=Ve[G][re]:K=Ve[G],j=!0):S.samples>0&&he.useMultisampledRTT(S)===!1?K=ne.get(S).__webglMultisampledFramebuffer:Array.isArray(Ve)?K=Ve[re]:K=Ve,Me.copy(S.viewport),Ee.copy(S.scissor),Je=S.scissorTest}else Me.copy(ke).multiplyScalar(Se).round(),Ee.copy(st).multiplyScalar(Se).round(),Je=Ue;if(re!==0&&(K=k),O.bindFramebuffer(V.FRAMEBUFFER,K)&&O.drawBuffers(S,K),O.viewport(Me),O.scissor(Ee),O.setScissorTest(Je),j){let Te=ne.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Te.__webglTexture,re)}else if(we){let Te=G;for(let Le=0;Le<S.textures.length;Le++){let Ve=ne.get(S.textures[Le]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Le,Ve.__webglTexture,re,Te)}}else if(S!==null&&re!==0){let Te=ne.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Te.__webglTexture,re)}te=-1};function Jh(S){let G=ne.get(S);return(G.__readFormat!==S.format||G.__readType!==S.type)&&(G.__readFormat=S.format,G.__readType=S.type,G.__formatReadable=de.textureFormatReadable(S.format),G.__typeReadable=de.textureTypeReadable(S.type)),G}this.readRenderTargetPixels=function(S,G,re,K,j,we,Oe,Te=0){if(!(S&&S.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(Le=Le[Oe]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ve=O.getBoundFramebuffer(V.READ_FRAMEBUFFER);O.bindFramebuffer(V.READ_FRAMEBUFFER,Le);try{let Ye=S.textures[Te],ct=Ye.format,ze=Ye.type;S.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let rt=Jh(Ye);if(rt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-K&&re>=0&&re<=S.height-j&&V.readPixels(G,re,K,j,F.convert(ct),F.convert(ze),we)}finally{O.bindFramebuffer(V.READ_FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(S,G,re,K,j,we,Oe,Te=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ne.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Oe!==void 0&&(Le=Le[Oe]),Array.isArray(Le)&&(Le=Le[0]),Le)if(G>=0&&G<=S.width-K&&re>=0&&re<=S.height-j){let Ve=O.getBoundFramebuffer(V.READ_FRAMEBUFFER);O.bindFramebuffer(V.READ_FRAMEBUFFER,Le);let Ye=S.textures[Te],ct=Ye.format,ze=Ye.type;S.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Te);let rt=Jh(Ye);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Gt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Gt),V.bufferData(V.PIXEL_PACK_BUFFER,we.byteLength,V.STREAM_READ),V.readPixels(G,re,K,j,F.convert(ct),F.convert(ze),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),O.bindFramebuffer(V.READ_FRAMEBUFFER,Ve);let It=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Pf(V,It,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Gt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,we),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Gt),V.deleteSync(It),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,G=null,re=0){let K=Math.pow(2,-re),j=Math.floor(S.image.width*K),we=Math.floor(S.image.height*K),Oe=G!==null?G.x:0,Te=G!==null?G.y:0;he.setTexture2D(S,0),O.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,re,0,0,Oe,Te,j,we),O.unbindTexture()},this.copyTextureToTexture=function(S,G,re=null,K=null,j=0,we=0){let Oe,Te,Le,Ve,Ye,ct,ze,rt,Gt,It=S.isCompressedTexture?S.mipmaps[we]:S.image;if(re!==null)Oe=re.max.x-re.min.x,Te=re.max.y-re.min.y,Le=re.isBox3?re.max.z-re.min.z:1,Ve=re.min.x,Ye=re.min.y,ct=re.isBox3?re.min.z:0;else{let _t=Math.pow(2,-j);Oe=Math.floor(S.width*_t),Te=Math.floor(S.height*_t),S.isDataArrayTexture?Le=It.depth:S.isData3DTexture?Le=Math.floor(It.depth*_t):Le=1,Ve=0,Ye=0,ct=0}K!==null?(ze=K.x,rt=K.y,Gt=K.z):(ze=0,rt=0,Gt=0);let Rt=F.convert(G.format),pn=F.convert(G.type),Be;G.isData3DTexture?(he.setTexture3D(G,0),Be=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(he.setTexture2DArray(G,0),Be=V.TEXTURE_2D_ARRAY):(he.setTexture2D(G,0),Be=V.TEXTURE_2D),O.activeTexture(V.TEXTURE0),O.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),O.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),O.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let yn=O.getParameter(V.UNPACK_ROW_LENGTH),St=O.getParameter(V.UNPACK_IMAGE_HEIGHT),es=O.getParameter(V.UNPACK_SKIP_PIXELS),mn=O.getParameter(V.UNPACK_SKIP_ROWS),Ka=O.getParameter(V.UNPACK_SKIP_IMAGES);O.pixelStorei(V.UNPACK_ROW_LENGTH,It.width),O.pixelStorei(V.UNPACK_IMAGE_HEIGHT,It.height),O.pixelStorei(V.UNPACK_SKIP_PIXELS,Ve),O.pixelStorei(V.UNPACK_SKIP_ROWS,Ye),O.pixelStorei(V.UNPACK_SKIP_IMAGES,ct);let Ui=S.isDataArrayTexture||S.isData3DTexture,ts=G.isDataArrayTexture||G.isData3DTexture;if(S.isDepthTexture){let _t=ne.get(S),rn=ne.get(G),Wn=ne.get(_t.__renderTarget),Dt=ne.get(rn.__renderTarget);O.bindFramebuffer(V.READ_FRAMEBUFFER,Wn.__webglFramebuffer),O.bindFramebuffer(V.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Kt=0;Kt<Le;Kt++)Ui&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ne.get(S).__webglTexture,j,ct+Kt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ne.get(G).__webglTexture,we,Gt+Kt)),V.blitFramebuffer(Ve,Ye,Ve+Oe,Ye+Te,ze,rt,ze+Oe,rt+Te,V.DEPTH_BUFFER_BIT,V.NEAREST);O.bindFramebuffer(V.READ_FRAMEBUFFER,null),O.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(j!==0||S.isRenderTargetTexture||ne.has(S)){let _t=ne.get(S),rn=ne.get(G);O.bindFramebuffer(V.READ_FRAMEBUFFER,L),O.bindFramebuffer(V.DRAW_FRAMEBUFFER,Z);for(let Wn=0;Wn<Le;Wn++)Ui?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_t.__webglTexture,j,ct+Wn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_t.__webglTexture,j),ts?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rn.__webglTexture,we,Gt+Wn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rn.__webglTexture,we),j!==0?V.blitFramebuffer(Ve,Ye,Ve+Oe,Ye+Te,ze,rt,ze+Oe,rt+Te,V.COLOR_BUFFER_BIT,V.NEAREST):ts?V.copyTexSubImage3D(Be,we,ze,rt,Gt+Wn,Ve,Ye,Oe,Te):V.copyTexSubImage2D(Be,we,ze,rt,Ve,Ye,Oe,Te);O.bindFramebuffer(V.READ_FRAMEBUFFER,null),O.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else ts?S.isDataTexture||S.isData3DTexture?V.texSubImage3D(Be,we,ze,rt,Gt,Oe,Te,Le,Rt,pn,It.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(Be,we,ze,rt,Gt,It.width,It.height,Le,Rt,It.data):V.texSubImage3D(Be,we,ze,rt,Gt,Oe,Te,Le,Rt,pn,It):S.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,we,ze,rt,Oe,Te,Rt,pn,It.data):S.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,we,ze,rt,It.width,It.height,Rt,It.data):V.texSubImage2D(V.TEXTURE_2D,we,ze,rt,Oe,Te,Rt,pn,It);O.pixelStorei(V.UNPACK_ROW_LENGTH,yn),O.pixelStorei(V.UNPACK_IMAGE_HEIGHT,St),O.pixelStorei(V.UNPACK_SKIP_PIXELS,es),O.pixelStorei(V.UNPACK_SKIP_ROWS,mn),O.pixelStorei(V.UNPACK_SKIP_IMAGES,Ka),we===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(Be),O.unbindTexture()},this.initRenderTarget=function(S){ne.get(S).__webglFramebuffer===void 0&&he.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?he.setTextureCube(S,0):S.isData3DTexture?he.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?he.setTexture2DArray(S,0):he.setTexture2D(S,0),O.unbindTexture()},this.resetState=function(){oe=0,J=0,fe=null,O.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var yr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},iy=new hr(-1,1,1,-1,0,1),ah=class extends zt{constructor(){super(),this.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ft([0,2,0,0,2,0],2))}},sy=new ah,Ji=class{constructor(e){this._mesh=new je(sy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var tc=class extends Un{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Pi.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ji(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Fa=class extends Un{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},nc=class extends Un{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ic=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Fe);this._width=n.width,this._height=n.height,t=new Vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new tc(yr),this.copyPass.material.blending=Ri,this.timer=new ga}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Fa!==void 0&&(a instanceof Fa?n=!0:a instanceof nc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var sc=class extends Un{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var _p={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Mr=class i extends Un{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Fe(e.x,e.y):new Fe(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Vt(r,a,{type:jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Vt(r,a,{type:jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new Vt(r,a,{type:jt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=_p;this.highPassUniforms=Pi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Fe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Pi.clone(yr.uniforms),this.blendMaterial=new Wt({uniforms:this.copyUniforms,vertexShader:yr.vertexShader,fragmentShader:yr.fragmentShader,premultipliedAlpha:!0,blending:Qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new cn,this._fsQuad=new Ji(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Fe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Wt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Fe(.5,.5)},direction:{value:new Fe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Mr.BlurDirectionX=new Fe(1,0);Mr.BlurDirectionY=new Fe(0,1);var Oa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var rc=class extends Un{constructor(){super(),this.isOutputPass=!0,this.uniforms=Pi.clone(Oa.uniforms),this.material=new cr({name:Oa.name,uniforms:this.uniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader}),this._fsQuad=new Ji(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===xa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===va?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Sa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ba?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ma&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ac=class extends ls{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new An;e.deleteAttribute("uv");let t=new hi({side:un}),n=new hi,s=new qi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new je(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new us(e,n,6),o=new qt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new je(e,Sr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new je(e,Sr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new je(e,Sr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new je(e,Sr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new je(e,Sr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new je(e,Sr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Sr(i){return new ua({color:0,emissive:16777215,emissiveIntensity:i})}function vp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new zt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=xp(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let y=0;y<a[u].length;++y)f.push(a[u][y][h]);let p=xp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(p)}}}return l}function xp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?Tn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new xn(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let p=0;p<t;p++){let y=u.getComponent(h,p);o.setComponent(h+d,p,y)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var ry=new Float64Array(1),uw=new Int32Array(ry.buffer);var cc={};bm(cc,{beam:()=>_h,checker:()=>oh,dirt:()=>fh,doorSign:()=>yh,glow:()=>Ba,lensIcon:()=>xh,metalFloor:()=>lh,nameTag:()=>vh,page:()=>lc,painting:()=>mh,panels:()=>hh,planks:()=>oc,plaster:()=>uh,rockWall:()=>dh,rug:()=>ph,shade:()=>Cn,terminal:()=>gh,texture:()=>Yt,wallpaper:()=>ch});var $t=i=>`#${i.toString(16).padStart(6,"0")}`;function Cn(i,e){let t=new He(i),n={};return t.getHSL(n,an),t.setHSL(n.h,n.s,Math.max(0,Math.min(1,n.l*e)),an),t.getHex(an)}function dn(i,e,t,n="tex"){let s=document.createElement("canvas");return s.width=i,s.height=e,t(s.getContext("2d"),i,e,Cs(n)),s}function gi(i,e,t,n){let s=i.getImageData(0,0,e,t);for(let r=0;r<s.data.length;r+=4){let a=(Math.random()-.5)*n;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}i.putImageData(s,0,0)}function Yt(i,e=1,t=1,n=!0){let s=new na(i);return s.wrapS=s.wrapT=Js,s.repeat.set(e,t),s.anisotropy=8,n&&(s.colorSpace=an),s}function oc(i){return dn(512,512,(e,t,n,s)=>{for(let a=0;a<8;a++){let o=a*n/8,l=s.int(t);for(let[c,u]of[[0,l],[l,t]]){e.fillStyle=$t(Cn(i,.78+s.next()*.42)),e.fillRect(c,o,u-c,n/8),e.save(),e.beginPath(),e.rect(c,o,u-c,n/8),e.clip(),e.strokeStyle=$t(Cn(i,.6)),e.globalAlpha=.28;for(let d=0;d<7;d++){let h=o+s.next()*(n/8);e.beginPath(),e.moveTo(c,h),e.bezierCurveTo(c+(u-c)*.3,h+s.int(9)-4,c+(u-c)*.7,h+s.int(9)-4,u,h),e.stroke()}e.restore(),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(u-1.5,o,2,n/8)}e.fillStyle="rgba(0,0,0,.6)",e.fillRect(0,o,t,2)}gi(e,t,n,14)},"planks")}function oh(i,e){return dn(512,512,(t,n,s,r)=>{for(let a=0;a<4;a++)for(let o=0;o<4;o++){t.fillStyle=$t(Cn((a+o)%2?i:e,.92+r.next()*.16)),t.fillRect(a*128,o*128,128,128),t.strokeStyle="rgba(255,255,255,.05)";for(let l=0;l<3;l++)t.beginPath(),t.moveTo(a*128+r.int(128),o*128),t.bezierCurveTo(a*128+r.int(128),o*128+40,a*128+r.int(128),o*128+80,a*128+r.int(128),o*128+128),t.stroke();t.strokeStyle="rgba(0,0,0,.5)",t.strokeRect(a*128,o*128,128,128)}gi(t,n,s,8)},"checker")}function lh(i){return dn(512,512,(e,t,n)=>{e.fillStyle=$t(i),e.fillRect(0,0,t,n),e.fillStyle=$t(Cn(i,1.35));for(let s=0;s<n;s+=32)for(let r=0;r<t;r+=32)e.save(),e.translate(r+16,s+16),e.rotate((r+s)/32%2?.78:-.78),e.fillRect(-9,-2,18,4),e.restore();e.strokeStyle="rgba(0,0,0,.75)",e.lineWidth=6,e.strokeRect(0,0,t,n),gi(e,t,n,12)})}function ch(i,e){return dn(256,256,(t,n,s)=>{t.fillStyle=$t(i),t.fillRect(0,0,n,s),t.fillStyle=$t(e),t.globalAlpha=.5;let r=(a,o)=>{for(let l=0;l<6;l++)t.save(),t.translate(a,o),t.rotate(l*Math.PI/3),t.beginPath(),t.ellipse(0,-24,7,20,0,0,7),t.fill(),t.restore();for(let l of[-1,1])t.beginPath(),t.moveTo(a,o+34),t.quadraticCurveTo(a+l*40,o+44,a+l*30,o+8),t.quadraticCurveTo(a+l*26,o+34,a,o+34),t.fill()};r(64,60),r(192,188),t.globalAlpha=1,gi(t,n,s,8)})}function uh(i){return dn(512,512,(e,t,n,s)=>{e.fillStyle=$t(i),e.fillRect(0,0,t,n);for(let r=0;r<26;r++){let a=e.createRadialGradient(0,0,0,0,0,90);a.addColorStop(0,s.next()>.5?"rgba(0,0,0,.10)":"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(s.int(t),s.int(n)),e.fillStyle=a,e.fillRect(-90,-90,180,180),e.restore()}gi(e,t,n,18)},"plaster")}function hh(i){return dn(512,512,(e,t,n,s)=>{e.fillStyle=$t(i),e.fillRect(0,0,t,n);let r=[[0,0,256,320],[256,0,256,190],[256,190,256,130],[0,320,170,192],[170,320,342,192]];for(let[a,o,l,c]of r){e.fillStyle=$t(Cn(i,.86+s.next()*.28)),e.fillRect(a+4,o+4,l-8,c-8),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(a+4,o+4,l-8,3),e.fillStyle="rgba(0,0,0,.45)",e.fillRect(a+4,o+c-7,l-8,3);for(let[u,d]of[[16,16],[l-16,16],[16,c-16],[l-16,c-16]])e.beginPath(),e.arc(a+u,o+d,4,0,7),e.fillStyle="rgba(0,0,0,.5)",e.fill()}e.fillStyle="rgba(0,0,0,.35)";for(let a=0;a<7;a++)e.fillRect(290,215+a*12,190,5);gi(e,t,n,8)},"panels")}function dh(i,e){return dn(512,512,(t,n,s,r)=>{let o=n/7,l=Array.from({length:49},()=>[(r.next()-.5)*o*.72,(r.next()-.5)*o*.72,r.next()]),c=(f,p)=>l[(p+7)%7*7+(f+7)%7],u=(f,p)=>[f*o+c(f,p)[0],p*o+c(f,p)[1]],d=Array.from({length:7},()=>.86+r.next()*.3),h=f=>{let[p,y,g]=f.map(([A,T])=>[...u(A,T),c(A,T)[2]]),m=(y[2]-p[2])*.5+(g[2]-p[2])*.6,M=(f[0][1]%7+7)%7;t.fillStyle=$t(Cn(i,d[M]*(1+m*.42))),t.strokeStyle=t.fillStyle,t.beginPath(),t.moveTo(p[0],p[1]),t.lineTo(y[0],y[1]),t.lineTo(g[0],g[1]),t.closePath(),t.fill(),t.stroke()};for(let f=-1;f<=7;f++)for(let p=-1;p<=7;p++)h([[p,f],[p+1,f],[p,f+1]]),h([[p+1,f+1],[p+1,f],[p,f+1]]);t.strokeStyle="rgba(0,0,0,.38)",t.lineWidth=1.4;for(let f=0;f<6;f++){let p=r.int(n),y=r.int(s);t.beginPath(),t.moveTo(p,y);for(let g=0;g<5;g++)p+=r.int(60)-30,y+=14+r.int(26),t.lineTo(p,y);t.stroke()}t.fillStyle=$t(e);for(let f=0;f<22;f++)t.globalAlpha=.4+r.next()*.6,t.fillRect(r.int(n),r.int(s),2+r.int(4),2+r.int(3));t.globalAlpha=1,gi(t,n,s,22)},"rock")}function fh(i){return dn(512,512,(e,t,n,s)=>{e.fillStyle=$t(i),e.fillRect(0,0,t,n);for(let r=0;r<420;r++){let a=2+s.next()**3*15,o=s.int(t),l=s.int(n);e.fillStyle="rgba(0,0,0,.35)",e.beginPath(),e.ellipse(o+2,l+2,a,a*.75,s.next()*3,0,7),e.fill(),e.fillStyle=$t(Cn(i,.8+s.next()*.75)),e.beginPath(),e.ellipse(o,l,a,a*.72,s.next()*3,0,7),e.fill()}gi(e,t,n,34)},"dirt")}function ph(i,e,t){return dn(512,512,(n,s,r)=>{n.fillStyle=$t(i),n.fillRect(0,0,s,r),[[14,e,10],[40,t,4],[58,e,3]].forEach(([a,o,l])=>{n.strokeStyle=$t(o),n.lineWidth=l,n.strokeRect(a,a,s-a*2,r-a*2)}),n.translate(s/2,r/2);for(let a=160;a>0;a-=26)n.beginPath(),n.arc(0,0,a,0,7),n.fillStyle=$t(a/26%2<1?e:Cn(i,.8)),n.globalAlpha=.75,n.fill();n.globalAlpha=1,n.setTransform(1,0,0,1,0,0),gi(n,s,r,26)})}function mh(i,e){return dn(256,192,(t,n,s,r)=>{let a=t.createLinearGradient(0,0,0,s);a.addColorStop(0,$t(Cn(e,.35))),a.addColorStop(1,$t(Cn(e,1.15))),t.fillStyle=a,t.fillRect(0,0,n,s),t.beginPath(),t.arc(60+r.int(130),40+r.int(40),16+r.int(16),0,7),t.fillStyle="rgba(255,240,210,.85)",t.fill();for(let o=0;o<4;o++){t.fillStyle=$t(Cn(e,.5-o*.1)),t.beginPath(),t.moveTo(0,s);let l=90+o*22;for(let c=0;c<=n;c+=16)l+=r.int(17)-8,t.lineTo(c,l);t.lineTo(n,s),t.fill()}gi(t,n,s,22)},i)}function gh(i){return dn(256,192,(e,t,n,s)=>{e.fillStyle="#0a0d0c",e.fillRect(0,0,t,n),e.fillStyle="#ffffff";for(let r=18;r<n-14;r+=15){let a=14;for(;a<t-40;){let o=8+s.int(40);s.next()>.3&&e.fillRect(a,r,o,6),a+=o+8}}e.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<n;r+=4)e.fillRect(0,r,t,2)},i)}function lc(i){return dn(180,240,(e,t,n,s)=>{e.fillStyle="#d9e4d3",e.fillRect(0,0,t,n),e.fillStyle="#2a2e5c",e.fillRect(16,18,90,11),e.globalAlpha=.65;for(let r=48;r<n-20;r+=14)e.fillRect(16,r,80+s.int(66),5);e.globalAlpha=1,e.strokeStyle="#ff5a4a",e.lineWidth=4,e.beginPath(),e.arc(136,200,20,0,7),e.stroke()},i)}function _h(){return dn(4,128,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function Ba(){return dn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)})}function xh(i){return dn(192,192,e=>{e.translate(96,96),e.beginPath(),e.arc(0,0,66,0,7),e.fillStyle="rgba(255,255,255,.26)",e.fill(),e.lineWidth=12,e.strokeStyle="#fff",e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(0,0,84,0,7),e.stroke(),e.fillStyle="#fff",i==="lock"?(e.fillRect(-26,-6,52,40),e.lineWidth=11,e.beginPath(),e.arc(0,-8,18,Math.PI,0),e.stroke()):(e.font="700 78px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,0,6))})}function vh(i){let e=document.createElement("canvas").getContext("2d"),t='600 44px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';e.font=t;let n=Math.ceil(e.measureText(i).width)+48;return dn(n,72,s=>{s.font=t,s.fillStyle="rgba(23,25,54,.85)",s.beginPath(),s.roundRect(0,0,n,72,10),s.fill(),s.fillStyle="#fff",s.textBaseline="middle",s.fillText(i,24,39)})}function yh(i){return dn(256,96,(e,t,n)=>{e.fillStyle="#10122a",e.fillRect(0,0,t,n),e.fillStyle="#fff",e.font='56px "Bureau", system-ui, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+3)})}var Ft=10,tt=5,xt=3.6,Fn=i=>-i*Ft,{shade:Li}=cc;function ka(i,e=new Set){let t=new Map;i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert();(function s(r){if(!e.has(r)){if(r.isMesh&&!r.isInstancedMesh&&!r.userData.beam&&r.material.visible&&!r.material.transparent){let a=`${r.material.uuid}${r.castShadow}${r.receiveShadow}`;t.has(a)||t.set(a,[]),t.get(a).push(r)}r.children.forEach(s)}})(i);for(let s of t.values()){if(s.length<2)continue;let r=s.map(o=>{let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let c of Object.keys(l.attributes))["position","normal","uv"].includes(c)||l.deleteAttribute(c);return l.applyMatrix4(new Mt().multiplyMatrices(n,o.matrixWorld))}),a=new je(vp(r),s[0].material);a.castShadow=s[0].castShadow,a.receiveShadow=s[0].receiveShadow,r.forEach(o=>o.dispose());for(let o of s){if(!o.children.length){o.removeFromParent();continue}o.geometry=new zt}i.add(a)}}var ay="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",oy=`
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
}`,ly={stars:0,rain:1,sea:2,snow:3};function yp(i,e,t){let n=Cs(`dress:${e.kit}:${e.accent}`),s=(de,O)=>new hi({color:de,roughness:.8,metalness:0,...O}),r=16777215,a=e.kit==="station",o=e.kit==="mine",l=a?lh(e.floor):e.kit==="noir"?oh(e.floor,Li(e.floor,.4)):o?fh(e.floor):oc(e.floor),c=a?hh(e.wall):e.kit==="noir"?ch(e.wall,e.motif):o?dh(e.wall,e.accent):uh(e.wall),u=oc(e.trim),d=s(r,{map:Yt(l,3,3),bumpMap:Yt(l,3,3,!1),bumpScale:o?2.2:.6,roughness:a?.5:e.kit==="noir"?.28:o?.95:.55,metalness:a?.55:0}),h=e.kit==="noir"?[7,2.6]:a?[4,1.45]:[3,1.1],f=s(r,{map:Yt(c,...h),bumpMap:Yt(c,...h,!1),bumpScale:a?1.4:o?4:.5,metalness:a?.45:0,roughness:a?.55:.9}),p=s(r,{map:Yt(c,h[0]*.38,h[1]),metalness:a?.45:0,roughness:a?.55:.9}),y=s(Li(e.wall,.45),{roughness:.95}),g=s(r,{map:Yt(u),roughness:.5}),m=s(e.trim,{roughness:a?.35:.45,metalness:a?.8:.05}),M=s(Li(e.trim,.45),{roughness:.45,metalness:a?.7:.15}),A=s(a?10465469:12159557,{roughness:.28,metalness:1}),T=s(14870228,{roughness:.95}),R=new cn({color:new He(e.lamp).multiplyScalar(2.2),toneMapped:!1}),E=Yt(_h()),x=(de,O)=>new cn({color:de,map:E,transparent:!0,opacity:O,blending:Qn,depthWrite:!1,side:hn,fog:!1}),w=new Wt({transparent:!0,depthWrite:!1,side:hn,blending:Qn,uniforms:{uColor:{value:new He(e.lamp)}},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.4); gl_FragColor = vec4(uColor * edge * vUv.y * vUv.y * 0.11, 1.0); }"}),D=x(e.sky,.1),I=new Wt({vertexShader:ay,fragmentShader:oy,uniforms:{uTime:{value:0},uKind:{value:ly[e.window]},uSky:{value:new He(e.sky)}}}),W=new cn({color:16742954,toneMapped:!1}),X=new An(1,1,1),k=new on(1,1,1,20);function L(de,O,Ae,ne,he,b,v,U,z=!0){let H=new je(X,he);return H.scale.set(O,Ae,ne),H.position.set(b,v,U),H.castShadow=z,H.receiveShadow=!0,de.add(H),H}function Z(de,O,Ae,ne,he,b,v,U=!0){let z=new je(k,ne);return z.scale.set(O,Ae,O),z.position.set(he,b,v),z.castShadow=U,z.receiveShadow=!0,de.add(z),z}function oe(de,O,Ae,ne,he,b,v,U=0,z=0){let H=new je(new Gi(O,Ae),ne);return H.position.set(he,b,v),H.rotation.set(U,z,0,"YXZ"),H.receiveShadow=!0,de.add(H),H}let J=(de,O,Ae)=>{let ne=new Qt;return ne.position.set(O*tt,0,Ae),ne.rotation.y=O<0?0:Math.PI,de.add(ne),ne},fe=new An(1,1,1),te=s(r,{roughness:.75}),pe=[8207156,3757419,5136710,9071162,5981800,12036490,3093840].map(de=>new He(de));function Me(de,O,Ae,ne=2.1){let he=J(de,O,Ae);L(he,.46,2.6,.06,m,.23,1.3,-ne/2),L(he,.46,2.6,.06,m,.23,1.3,ne/2),L(he,.04,2.6,ne,M,.02,1.3,0);let b=[];for(let z=0;z<6;z++){let H=.08+z*.49;if(L(he,.46,.05,ne,m,.23,H,0),z===5)break;let ce=-ne/2+.09;for(;ce<ne/2-.12;){if(n.next()<.1){ce+=.16;continue}let ge=.035+n.next()*.055,ie=.24+n.next()*.15;b.push([.24,H+.025+ie/2,ce+ge/2,.28,ie,ge,n.next()<.08?.16:0,n.pick(pe)]),ce+=ge+.004}}let v=new us(fe,te,b.length),U=new qt;b.forEach(([z,H,ce,ge,ie,ae,ye,Ne],N)=>{U.position.set(z,H,ce),U.rotation.x=ye,U.scale.set(ge,ie,ae),U.updateMatrix(),v.setMatrixAt(N,U.matrix),v.setColorAt(N,Ne)}),v.receiveShadow=!0,he.add(v)}function Ee(de,O,Ae){let ne=J(de,O,Ae),he=s(5597535,{roughness:.45,metalness:.5});for(let b of[-.31,.31]){L(ne,.6,1.5,.58,he,.32,.75,b);for(let v=0;v<4;v++)L(ne,.02,.32,.5,M,.63,.21+v*.36,b,!1),L(ne,.02,.29,.47,he,.64,.21+v*.36,b,!1),L(ne,.03,.03,.14,A,.665,.25+v*.36,b,!1)}L(ne,.4,.26,.5,s(11045983),.32,1.63,-.28),L(ne,.36,.18,.36,s(9073488),.32,1.59,.32)}function Je(de,O,Ae){let ne=J(de,O,Ae),he=s(Li(e.wall,.8),{metalness:.4,roughness:.5}),b=[[.45,.4,0,.8,.8,.9],[.42,1.08,.08,.6,.55,.66]];for(let[v,U,z,H,ce,ge]of b)L(ne,H,ce,ge,he,v,U,z),L(ne,H+.03,.06,ge+.03,m,v,U+ce*.28,z,!1),L(ne,H+.03,.06,ge+.03,m,v,U-ce*.28,z,!1);L(ne,.02,.1,.22,R,.86,.42,.2,!1)}function le(de,O,Ae){let ne=J(de,O,Ae);Z(ne,.2,.42,A,.45,.21,0);let he=s(3232831,{side:hn,roughness:.6}),b=new hs(.1,1.1,4,4);for(let v=0;v<13;v++){let U=new je(b,he),z=v*2.4,H=.25+v%4*.17;U.scale.z=.18,U.position.set(.45+Math.cos(z)*H*.55,.85+v%3*.1,Math.sin(z)*H*.55),U.rotation.set(Math.sin(z)*H,-z,-Math.cos(z)*H),U.castShadow=!0,ne.add(U)}}function ve(de,O,Ae){let ne=J(de,O,Ae),he=s(Li(e.wall,.85),{roughness:.75});L(ne,.5,1.25,.32,he,.25,.62,-.86),L(ne,.5,1.25,.32,he,.25,.62,.86),L(ne,.5,.36,2.04,he,.25,1.24,0),L(ne,.62,.09,2.3,m,.31,1.46,0),L(ne,.05,1.1,1.4,s(789004),.05,.55,0,!1),L(ne,.36,2,1.5,f,.18,2.6,0);let b=[],v=new hs(.12,.5,7);for(let U=0;U<5;U++){let z=new je(v,W);z.position.set(.24,.3,-.4+U*.2),ne.add(z),b.push(z)}for(let U=0;U<3;U++){let z=Z(ne,.07,1,M,.24+U%2*.1,.08+(U===2?.12:0),0);z.rotation.x=Math.PI/2}return De(de,O,Ae,1,.37,2.35),b}let Pe=0;function De(de,O,Ae,ne=1.1,he=.02,b=2.15){let v=J(de,O,Ae),U=ne*.75;L(v,.05,U+.14,ne+.14,A,he+.02,b,0);let z=s(r,{map:Yt(mh(`art-${e.accent}-${Pe++}`,e.accent)),roughness:.6});oe(v,ne,U,z,he+.05,b,0,0,Math.PI/2)}function Se(de,O,Ae){let ne=J(de,O,Ae);if(a){let b=new je(new aa(.72,36),I);b.position.set(.04,2.2,0),b.rotation.y=Math.PI/2;let v=new je(new fs(.76,.09,12,36),A);v.position.copy(b.position),v.rotation.y=Math.PI/2,ne.add(b,v);for(let U=0;U<8;U++){let z=U*Math.PI/4;L(ne,.06,.07,.07,M,.12,2.2+Math.sin(z)*.76,Math.cos(z)*.76,!1)}}else{oe(ne,1.3,1.9,I,.03,2.2,0,0,Math.PI/2);for(let U of[-.68,0,.68])L(ne,.08,2,U?.1:.05,m,.05,2.2,U);for(let U of[1.22,2,2.6,3.18])L(ne,.08,U===1.22||U===3.18?.1:.05,1.46,m,.05,U,0);L(ne,.2,.05,1.6,m,.1,1.17,0);let b=s(e.curtain??Li(e.accent,.5),{roughness:.95});for(let U of[-1,1])for(let z=0;z<4;z++)Z(ne,.055,2.5,b,.13,2.05,U*(.72+z*.085));let v=Z(ne,.025,2.4,A,.14,3.32,0,!1);v.rotation.x=Math.PI/2}let he=new je(new Gi(1.25,3.6),D);he.position.set(1.15,1.25,0),he.rotation.set(0,Math.PI/2,0),he.rotateX(-.72),he.userData.beam=!0,ne.add(he)}function We(de){for(let[O,Ae,ne,he]of[[-4.6,3.3,.11,A],[-4.3,3.42,.07,m],[4.62,3.28,.09,m]]){let b=Z(de,ne,Ft,he,O,Ae,0,!1);b.rotation.x=Math.PI/2;for(let v=-4;v<=4;v+=2){let U=Z(de,ne*1.35,.14,M,O,Ae,v,!1);U.rotation.x=Math.PI/2}}}let ht=[3432900,15777070,13202494,9410726].map(de=>s(de,{roughness:.35,metalness:.45})),ke=new la(1,0);function st(de,O,Ae,ne,he,b){let v=new je(ke,Ae);v.scale.set(O,O*(.75+n.next()*.3),O*(.8+n.next()*.3)),v.rotation.set(n.next()*3,n.next()*3,0),v.position.set(ne,he,b),v.castShadow=!0,v.receiveShadow=!0,de.add(v)}function Ue(de){for(let O=-9;O<=9;O++)L(de,1.3,.05,.2,g,0,.02,O*.52,!1);for(let O of[-.42,.42])L(de,.07,.09,Ft,A,O,.09,0,!1)}function $e(de,O,Ae,ne){let he=J(de,O,Ae),b=s(4869980,{roughness:.5,metalness:.7});L(he,.9,.12,1.2,M,.62,.32,0);for(let[v,U,z,H,ce,ge]of[[.06,.62,1.4,.16,.7,0],[.06,.62,1.4,1.08,.7,0],[.92,.62,.06,.62,.7,-.68],[.92,.62,.06,.62,.7,.68]])L(he,v,U,z,b,H,ce,ge);for(let v of[.16,1.08])L(he,.1,.06,1.5,m,v,1.02,0);for(let v of[-.42,.42])for(let U of[.2,1.04]){let z=Z(he,.2,.08,M,U,.2,v);z.rotation.z=Math.PI/2}for(let v=0;v<15;v++)st(he,.15+n.next()*.1,v%3?ne:M,.3+n.next()*.62,.92+n.next()*.22,(n.next()-.5)*1.1)}function pt(de,O,Ae,ne,he=1){let b=J(de,O,Ae),v=s(ne,{roughness:.12,metalness:.1,emissive:ne,emissiveIntensity:.75}),U=new on(.02,.13,1,6);for(let z=0;z<9;z++){let H=new je(U,v),ce=(.35+n.next()*.75)*he,ge=z/9*Math.PI-Math.PI/2,ie=.2+n.next()*.5;H.scale.set(he,ce,he),H.position.set(.25+Math.cos(ge)*.24*he,ce/2-.05,Math.sin(ge)*.45*he),H.rotation.set(Math.sin(ge)*ie,0,-Math.cos(ge)*ie),H.castShadow=!0,b.add(H)}for(let z=0;z<5;z++)st(b,.12+n.next()*.16,f,.2+n.next()*.4,.08,(n.next()-.5)*1.5*he)}function vt(de,O){for(let Ae of[-1,1]){L(de,.3,xt,.32,g,Ae*(tt-.17),xt/2,O);let ne=L(de,.2,1.3,.22,g,Ae*(tt-.66),xt-.6,O,!1);ne.rotation.z=Ae*-.85,L(de,.3,.03,.03,M,Ae*(tt-.44),2.42,O,!1),Z(de,.1,.05,M,Ae*(tt-.56),2.32,O,!1),Z(de,.07,.2,R,Ae*(tt-.56),2.2,O,!1),Z(de,.1,.04,M,Ae*(tt-.56),2.09,O,!1)}}function Zt(de,O,Ae){let ne=J(de,O,Ae);for(let[v,U,z]of[[.42,-.3,.9],[.46,.38,.9],[.95,.05,.7]]){Z(ne,.3,z,g,v,z/2,U);for(let H of[.2,z-.16])Z(ne,.315,.06,M,v,H,U,!1)}L(ne,.05,1.25,.05,g,1.2,.6,-.42).rotation.set(.3,0,.25),L(ne,.05,.07,.72,A,1.05,1.16,-.22).rotation.set(.3,0,.25)}let lt=[],Jt=[],wt=[],Et=[];for(let de=0;de<t;de++){let O=new Qt;O.position.z=Fn(de),i.add(O),Jt.push(O),oe(O,Ft,Ft,d,0,0,0,-Math.PI/2);let Ae=oe(O,Ft,Ft,y,0,xt,0,Math.PI/2);wt.push(Ae),oe(O,Ft,xt,f,-tt,xt/2,0,0,Math.PI/2),oe(O,Ft,xt,f,tt,xt/2,0,0,-Math.PI/2);for(let H of[-1,1])L(O,.3,xt,Ft,M,H*(tt+.16),xt/2,0,!1);de===0&&(oe(O,Ft,xt,f,0,xt/2,tt,0,Math.PI),L(O,Ft+.6,xt,.3,M,0,xt/2,tt+.16,!1),L(O,2.4,2.9,.12,m,0,1.45,tt-.05),L(O,1.1,2.7,.06,g,-.58,1.38,tt-.12),L(O,1.1,2.7,.06,g,.58,1.38,tt-.12));for(let H of[-1,1])L(O,3.8,xt,.3,p,H*3.1,xt/2,-tt);L(O,2.4,xt-2.9,.3,p,0,(xt+2.9)/2,-tt);for(let H of[-1,1])L(O,.16,3,.46,m,H*1.24,1.5,-tt);L(O,2.64,.16,.46,m,0,2.98,-tt);let ne=new cn({color:16726574,toneMapped:!1});L(O,2.1,.05,.5,ne,0,2.88,-tt,!1);let he=[-1,1].map(H=>{let ce=new Qt;return ce.position.set(H*.58,0,-tt),L(ce,1.16,2.86,.14,a?m:g,0,1.43,0),L(ce,.86,.95,.18,M,0,2.05,0,!1),L(ce,.86,1.05,.18,M,0,.78,0,!1),L(ce,.72,.8,.2,a?m:g,0,2.05,0,!1),L(ce,.72,.9,.2,a?m:g,0,.78,0,!1),Z(ce,.035,.34,A,-H*.44,1.3,.16,!1),O.add(ce),{leaf:ce,side:H}}),b=oe(O,.95,.36,new cn({map:Yt(yh(de===t-1?"EXIT":String(de+2)))}),0,3.27,-tt+.16);wt.push(b),lt.push({leaves:he,open:!1,amount:0,stripMat:ne});for(let H of[-1,1]){if(a){L(O,.05,.06,Ft,R,H*(tt-.03),1.02,0,!1);for(let ce of[-4.75,.9,4.75])L(O,.24,xt,.34,m,H*(tt-.1),xt/2,ce)}else if(o)for(let ce=0;ce<14;ce++)st(O,.08+n.next()*.2,f,H*(tt-.05-n.next()*.2),.05,(n.next()-.5)*9.4);else L(O,.06,1,Ft,g,H*(tt-.03),.5,0,!1),L(O,.12,.07,Ft,m,H*(tt-.05),1.03,0,!1),L(O,.14,.14,Ft,m,H*(tt-.06),xt-.07,0,!1);o||L(O,.1,.16,Ft,m,H*(tt-.05),.08,0,!1)}let v=new Qt;if(v.position.set(0,0,0),Z(v,.02,.5,M,0,xt-.25,0,!1),a)L(v,1.8,.08,.34,m,0,xt-.36,0,!1),L(v,1.6,.04,.22,R,0,xt-.42,0,!1);else{let H=new je(new hs(.46,.3,28,1,!0),s(Li(e.accent,.55),{side:hn,metalness:.4,roughness:.4}));H.position.y=xt-.58;let ce=new je(new ds(.12,16,12),R);ce.position.y=xt-.68,v.add(H,ce)}let U=new je(new on(.4,2.7,2.7,32,1,!0),w);if(U.position.y=xt-2.02,v.add(U),O.add(v),wt.push(v),e.kit!=="noir")for(let H of[-3.2,.9,4])wt.push(L(O,Ft,.22,.26,a?M:g,0,xt-.1,H,!1));if(a?(We(O),Se(O,-1,-2),Se(O,1,2.6),Je(O,de%2?1:-1,3.9),Je(O,de%2?-1:1,-4.1)):e.kit==="noir"?(Se(O,-1,-2),Se(O,-1,1.7),de%2===0?Et.push(...ve(O,1,-.2)):Me(O,1,-.2),De(O,1,2.2,.95),De(O,1,-2.7,.8),le(O,1,4.1),le(O,-1,-4.2)):o?(Ue(O),vt(O,-3.2),vt(O,3.2),$e(O,de%2?1:-1,-.2,ht[de%4]),pt(O,de%2?-1:1,-.2,e.crystal,1.15),pt(O,de%2?1:-1,-4.2,e.accent,.8),Zt(O,de%2?-1:1,4.1)):(Me(O,-1,-.2),Me(O,1,-.2),Ee(O,1,3.95),Ee(O,-1,-4.1),De(O,-1,2.2,.9),De(O,1,-2.6,.9),e.window!=="none"&&Se(O,-1,3.6)),!a&&!o){let H=s(r,{map:Yt(ph(e.rug??Li(e.accent,.45),Li(e.accent,.62),10259042)),roughness:1});oe(O,3.6,3.6,H,0,.012,.6,-Math.PI/2)}let z=new Set([...wt,...Et,...lt.flatMap(H=>H.leaves.map(ce=>ce.leaf))]);wt.filter(H=>H.isGroup).forEach(H=>ka(H)),lt.at(-1)?.leaves.forEach(H=>H.leaf.isGroup&&ka(H.leaf)),ka(O,z)}let Ot=260,Pt=new Float32Array(Ot*3);for(let de=0;de<Ot;de++)Pt[de*3]=(Math.random()-.5)*9.4,Pt[de*3+1]=Math.random()*3.3,Pt[de*3+2]=(Math.random()-.5)*12;let V=new zt;V.setAttribute("position",new xn(Pt,3));let Ht=new ea(V,new lr({color:e.lamp,size:.022,transparent:!0,opacity:.55,depthWrite:!1,blending:Qn,map:Yt(Ba())}));Ht.frustumCulled=!1,i.add(Ht);let mt=[0,1].map(de=>{let O=new ma(e.lamp,0,13,1.12,.65,1.5);O.castShadow=!0,O.shadow.mapSize.set(1024,1024),O.shadow.bias=-6e-4,O.shadow.normalBias=.03,O.shadow.radius=5,O.shadow.camera.near=.4,O.shadow.camera.far=9;let Ae=new qi(e.accent,0,9,1.7),ne=new qi(e.sky,0,7,1.6);return i.add(O,O.target,Ae,ne),{key:O,fill:Ae,sky:ne,room:de<t?de:-9,level:0}});return{groups:Jt,doors:lt,dust:Ht,rigs:mt,materials:{std:s,trimMat:m,darkMat:M,woodMat:g,brassMat:A,paperMat:T,lampMat:R},box:L,tube:Z,plane:oe,animate(de,O,Ae){I.uniforms.uTime.value=de;let ne=Math.max(0,Math.min(t-1,Math.round(-Ae/Ft))),b=-Ae/Ft-ne>0?ne+1:ne-1;(b<0||b>=t)&&(b=ne===0?1:ne-1);let v=Et.length?.86+.14*Math.sin(de*11)*Math.sin(de*7.3):1;mt.forEach((z,H)=>{let ce=ne%2===H?ne:b,ge=ce>=0&&ce<t;z.room!==ce&&z.level<.02&&(z.room=ce);let ie=z.room===ce&&ge?1:0;z.level+=(ie-z.level)*Math.min(1,O*7);let ae=Fn(z.room);z.key.position.set(0,xt-.5,ae),z.key.target.position.set(0,0,ae-.2),z.fill.position.set(3.6,1.3,ae-.2),z.sky.position.set(-3.5,2.1,ae-.4),z.key.intensity=44*z.level*(e.power??1),z.fill.intensity=9*z.level*v,z.sky.intensity=8*z.level}),Et.forEach((z,H)=>z.scale.set(1,.75+.45*Math.abs(Math.sin(de*(5+H%5)+H*1.7)),1));let U=V.attributes.position;for(let z=0;z<Ot;z++){let H=U.array[z*3+1]-O*.035;H<0&&(H=3.3),U.array[z*3+1]=H,U.array[z*3]+=Math.sin(de*.4+z)*O*.03}U.needsUpdate=!0,Ht.position.z=Ae;for(let z of lt){let H=z.open?1:0;if(z.amount!==H){z.amount+=Math.sign(H-z.amount)*Math.min(Math.abs(H-z.amount),O*.9);let ce=z.amount*z.amount*(3-2*z.amount);for(let{leaf:ge,side:ie}of z.leaves)ge.position.x=ie*(.58+ce*1.14)}}}}}var Sh=[[-3.9,1.6],[3.9,1.6],[-3.9,-2],[3.9,-2],[-1.7,.4],[1.7,.4]],Mp=2,cy=3.6,Mh=["low","medium","high"];function uc(i,{theme:e,rooms:t,objects:n=[],onTap:s=()=>{},onStep:r=()=>{},quality:a="auto",touch:o=!1,attract:l=!1,sensitivity:c=1,calm:u=!1}){let d=new Ql({antialias:!0,powerPreference:"high-performance"});d.toneMapping=gs,d.toneMappingExposure=e.exposure??1,d.shadowMap.type=ps,d.shadowMap.autoUpdate=!1,i.append(d.domElement);let h=new ls;h.background=new He(e.fog),h.fog=new Kr(e.fog,9,34);let f=new _r(d);h.environment=f.fromScene(new ac,.04).texture,h.environmentIntensity=.16,f.dispose(),h.add(new da(e.sky,Cn(e.floor,.8),e.ambient??.85));let p=new ln(70,1,.08,70);p.rotation.order="YXZ",h.add(p);let y=yp(h,e,t),{std:g,trimMat:m,darkMat:M,woodMat:A,brassMat:T,paperMat:R}=y.materials,E=g(12174004,{roughness:.9}),x=new cn({visible:!1}),w=Yt(Ba()),D=n.map(C=>{let q=new Qt,B=new cn({color:16777215,toneMapped:!1}),ee=C.kind==="lock"?"lock":C.label,_e=1.72;if(C.kind==="lock"){q.position.set(2.35,0,Fn(C.room)-tt+.19),y.box(q,.92,1.12,.12,M,0,1.42,0),y.box(q,.78,.98,.08,m,0,1.42,.05),y.box(q,.6,.3,.05,B,0,1.72,.09,!1);for(let be=0;be<4;be++)y.box(q,.09,.025,.02,M,-.195+be*.13,1.66,.12,!1);for(let be=0;be<9;be++)y.box(q,.13,.11,.06,E,-.19+be%3*.19,1.42-Math.floor(be/3)*.16,.1,!1);y.tube(q,.03,1.4,M,.3,2.6,0,!1),_e=2.28}else if(C.kind==="echo"){let[be,qe]=C.at;q.position.set(be,0,Fn(C.room)+qe);let et=new je(new ca(.11,1),B);et.position.y=1.15;let dt=new cs(new zi({map:w,blending:Qn,depthWrite:!1,opacity:.5,transparent:!0}));dt.position.y=1.15,dt.scale.setScalar(.9),q.add(et,dt),q.userData.spin=et,q.userData.halo=dt}else{let[be,qe]=Sh[C.spot];q.position.set(be,0,Fn(C.room)+qe);let et=be<0?1:-1;if(C.look==="screen"){y.box(q,.86,.78,.72,M,0,.39,0),y.box(q,.94,.06,.8,m,0,.81,0);let dt=new Qt;dt.position.set(0,1.12,0),dt.rotation.y=et*.6,y.box(dt,.62,.5,.42,M,0,0,0);let Bt=gh(C.id);B.map=Yt(Bt),y.box(dt,.52,.38,.02,B,0,.01,.215,!1),q.add(dt),y.box(q,.46,.03,.18,m,et*.12,.855,.27)}else if(C.look==="crate"){y.box(q,.86,.74,.76,A,0,.39,0);for(let Lt of[.1,.68])y.box(q,.9,.09,.8,M,0,Lt,0,!1);for(let Lt of[-.42,.42])y.box(q,.08,.74,.8,M,Lt,.39,0,!1);let dt=g(16777215,{map:Yt(lc(C.id)),roughness:.95}),Bt=y.box(q,.32,.01,.42,dt,et*.12,.775,.06,!1);Bt.rotation.y=et*.4,y.tube(q,.1,.04,M,-et*.24,.79,-.14),y.tube(q,.072,.2,B,-et*.24,.91,-.14,!1),y.tube(q,.1,.04,M,-et*.24,1.03,-.14),y.tube(q,.012,.14,T,-et*.24,1.1,-.14,!1)}else if(C.look==="case"){y.box(q,.62,.86,.62,A,0,.43,0),y.box(q,.72,.05,.72,T,0,.88,0);let dt=new je(new An(.58,.46,.58),new hi({color:13625066,transparent:!0,opacity:.16,roughness:.05,metalness:.1,depthWrite:!1}));dt.position.y=1.13,q.add(dt),y.box(q,.34,.02,.42,R,0,.98,0).rotation.set(.35,et*.5,0),y.box(q,.4,.012,.03,B,0,.915,.33,!1)}else{y.box(q,1.02,.06,.8,A,0,.79,0);for(let[Lt,En]of[[-.45,-.34],[.45,-.34],[-.45,.34],[.45,.34]])y.box(q,.07,.76,.07,m,Lt,.38,En);y.box(q,.94,.14,.7,m,0,.69,0,!1);let dt=g(16777215,{map:Yt(lc(C.id)),roughness:.95});for(let Lt=0;Lt<3;Lt++){let En=y.box(q,.3,.008,.4,Lt===2?dt:R,-.05+Lt*.05,.828+Lt*.009,.06,!1);En.rotation.y=et*(.5-Lt*.24)}y.tube(q,.09,.03,T,-et*.34,.835,-.2),y.tube(q,.014,.36,T,-et*.34,1.02,-.2);let Bt=new je(new on(.07,.15,.13,18,1,!0),B);Bt.position.set(-et*.34,1.22,-.2),B.side=hn,q.add(Bt)}}let Ge=null;C.kind!=="echo"&&(Ge=new cs(new zi({map:Yt(xh(ee)),transparent:!0,depthWrite:!1,toneMapped:!1})),Ge.position.y=_e,Ge.position.z=C.kind==="lock"?.2:0,Ge.scale.setScalar(.46),q.add(Ge));let gt=new je(new An(1.1,2,C.kind==="lock"?.5:1),x);return gt.position.y=1.1,q.add(gt),q.userData.id=C.id,C.kind!=="echo"&&ka(q),h.add(q),{...C,group:q,icon:Ge,tint:B,baseY:_e,shown:!0}}),I=new Map;function W(C,q){let B=new Qt,ee=g(3817315,{roughness:.85}),_e=g(1908800,{roughness:.7}),Ge=g(14199176,{roughness:.8}),gt=new cn({color:new He(q).multiplyScalar(1.5),toneMapped:!1}),be=g(q,{roughness:.7}),qe=(sn,fn,On,ji,Es,Bn=B)=>{let As=new je(sn,fn);return As.position.set(On,ji,Es),As.castShadow=!0,Bn.add(As),As},et=new Qt;B.add(et),qe(new on(.17,.31,.86,14),ee,0,.88,0,et),qe(new on(.245,.255,.07,14),be,0,.92,0,et),qe(new on(.13,.2,.14,12),ee,0,1.33,0,et),qe(new ds(.155,18,14),Ge,0,1.5,0,et),qe(new on(.29,.29,.025,24),_e,0,1.585,0,et),qe(new on(.15,.175,.17,20),_e,0,1.68,0,et),qe(new on(.178,.18,.045,20),be,0,1.615,0,et);for(let sn of[-1,1]){let fn=qe(new on(.052,.052,.04,16),gt,sn*.062,1.515,-.145,et);fn.rotation.x=Math.PI/2}let dt=(sn,fn,On,ji,Es)=>{let Bn=new Qt;return Bn.position.set(sn,fn,0),qe(new ra(ji,On,4,10),Es,0,-On/2-ji/2,0,Bn),B.add(Bn),Bn},Bt=[dt(-.1,.5,.36,.075,_e),dt(.1,.5,.36,.075,_e)],Lt=[dt(-.25,1.24,.44,.06,ee),dt(.25,1.24,.44,.06,ee)];if(C){let sn=Yt(vh(C)),fn=new cs(new zi({map:sn,depthWrite:!1,toneMapped:!1}));fn.scale.set(.24*sn.image.width/sn.image.height,.24,1),fn.position.y=2.02,B.add(fn)}h.add(B);let En=[ee,_e,Ge,be].map(sn=>[sn,sn.color.clone()]);return{group:B,bust:et,legs:Bt,arms:Lt,name:C,color:q,cloth:En,target:null,phase:0,swing:0}}function X(C,q,B){let{x:ee,z:_e}=C.group.position,Ge=Math.min(1,.36+Math.hypot(ee,_e-Fn(Math.max(0,Math.round(-_e/Ft))))*.24);for(let[be,qe]of C.cloth)be.color.copy(qe).multiplyScalar(Ge);C.phase+=B*q*3.1,C.swing+=(Math.min(1,q/2.4)-C.swing)*Math.min(1,B*9);let gt=Math.sin(C.phase)*.62*C.swing;C.legs[0].rotation.x=gt,C.legs[1].rotation.x=-gt,C.arms[0].rotation.x=-gt*.8,C.arms[1].rotation.x=gt*.8,C.bust.position.y=Math.abs(Math.cos(C.phase))*.035*C.swing}let k=[],L={x:0,z:3,yaw:0,pitch:-.05},Z=new Set,oe={x:0,y:0},J=t*Ft,fe="first",te=0,pe=0,Me=!l,Ee=null,Je=null,le=0,ve=a==="auto"?o?1:2:Math.max(0,Mh.indexOf(a)),Pe=new Vt(1,1,{type:jt,samples:4}),De=new ic(d,Pe),Se=new sc(h,p),We=new Mr(new Fe(256,256),.42,.55,.92);De.addPass(Se),De.addPass(We),De.addPass(new rc);function ht(){let C=i.clientWidth||1,q=i.clientHeight||1,B=Math.min(devicePixelRatio||1,[1,1,1.75][ve]);d.setPixelRatio(B),d.setSize(C,q),De.setPixelRatio(B),De.setSize(C,q),ve===1&&We.setSize(C*B/2,q*B/2),p.aspect=C/q,p.fov=C<q?fe==="third"?80:90:70,p.updateProjectionMatrix()}function ke(){d.shadowMap.enabled=ve>0,Pe.samples!==ve*2&&(De.renderTarget1.samples=De.renderTarget2.samples=ve*2,De.renderTarget1.dispose(),De.renderTarget2.dispose());for(let C of y.rigs)C.key.castShadow=ve>0;y.dust.visible=ve>0,ht()}let st=new ResizeObserver(ht);st.observe(i);let Ue={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},$e=()=>["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName),pt=C=>{Me&&Ue[C.code]&&!$e()&&(Z.add(C.code),C.preventDefault())},vt=C=>Z.delete(C.code),Zt=()=>Z.clear();window.addEventListener("keydown",pt),window.addEventListener("keyup",vt),window.addEventListener("blur",Zt);let lt=!l&&!o&&!!d.domElement.requestPointerLock,Jt=0,wt=!1,Et=()=>document.pointerLockElement===d.domElement,Ot=()=>lt&&Me&&!Et();async function Pt(C=!1){if(Ot())try{await d.domElement.requestPointerLock()}catch{C&&setTimeout(Pt,1300)}}let V=()=>{Et()&&document.exitPointerLock()},Ht=()=>{Et()&&(wt=!0,de=null,Me||V())},mt=(C,q,B)=>{L.yaw-=C*B,L.pitch=Math.max(-1,Math.min(.8,L.pitch-q*B*.8)),O+=Math.abs(C)*B};document.addEventListener("pointerlockchange",Ht);let de=null,O=0,Ae=new _a,ne=d.domElement;ne.addEventListener("pointerdown",C=>{if(!l){if(Et()){if(C.button===0&&!he(0,0)){let q=xe.nearest();q&&s(q)}return}de={id:C.pointerId,x:C.clientX,y:C.clientY,moved:0},ne.setPointerCapture(C.pointerId),C.pointerType==="mouse"&&Ot()&&(!wt&&++Jt>3&&(lt=!1),Pt(!0))}}),ne.addEventListener("pointermove",C=>{if(Et()){Me&&Math.abs(C.movementX)<400&&Math.abs(C.movementY)<400&&mt(C.movementX,C.movementY,.0024*c);return}if(!de||C.pointerId!==de.id)return;let q=C.clientX-de.x,B=C.clientY-de.y;de.x=C.clientX,de.y=C.clientY,de.moved+=Math.abs(q)+Math.abs(B),Me&&mt(q,B,(C.pointerType==="touch"?.0062:.005)*c)}),ne.addEventListener("pointerup",C=>{if(!de||C.pointerId!==de.id)return;let q=de.moved<9;if(de=null,!q||!Me)return;let B=ne.getBoundingClientRect();he((C.clientX-B.left)/B.width*2-1,-((C.clientY-B.top)/B.height)*2+1)});function he(C,q){Ae.setFromCamera(new Fe(C,q),p);for(let B of Ae.intersectObjects(D.filter(ee=>ee.group.visible).map(ee=>ee.group),!0)){let ee=B.object;for(;ee&&!ee.userData.id;)ee=ee.parent;let _e=D.find(Ge=>Ge.id===ee?.userData.id);if(_e&&b(_e)<=Mp+.6)return s(_e.id),!0}return!1}ne.addEventListener("pointercancel",()=>{de=null});let b=C=>Math.hypot(C.group.position.x-L.x,C.group.position.z-L.z);function v(C,q){if(Math.abs(C)>tt-.4||q>tt-.45||q<tt-J+.45)return!1;for(let _e=0;_e<t-1;_e++)if(Math.abs(q-(Fn(_e)-tt))<.5&&(Math.abs(C)>.85||y.doors[_e].amount<.55))return!1;let B=q-Fn(Math.max(0,Math.min(t-1,Math.round(-q/Ft)))),ee=e.kit==="mine"?1.5:.75;return e.kit!=="station"&&Math.abs(C)>tt-ee&&B>(ee>1?-1.1:-1.4)&&B<(ee>1?.75:1)?!1:!D.some(_e=>_e.kind==="doc"&&Math.abs(_e.group.position.x-C)<.72&&Math.abs(_e.group.position.z-q)<.62)}function U(C,q,B){if(Math.abs(C)>tt-.3||q<.3||q>xt-1||B>tt-.3||B<tt-J+.3)return!1;for(let _e=0;_e<t-1;_e++)if(Math.abs(B-(Fn(_e)-tt))<.35&&(Math.abs(C)>1||q>2.6||y.doors[_e].amount<.55))return!1;let ee=B-Fn(Math.max(0,Math.min(t-1,Math.round(-B/Ft))));return e.kit!=="station"&&q<2.4&&Math.abs(C)>tt-.75&&ee>-1.5&&ee<1.1?!1:!D.some(_e=>_e.kind==="doc"&&q<1.5&&Math.abs(_e.group.position.x-C)<.6&&Math.abs(_e.group.position.z-B)<.55)}let z=new $,H=new Hn(0,0,0,"YXZ");function ce(C){let q=p.aspect<1;z.set(q?.34:.78,.34,q?2.9:2.5).applyEuler(H.set(L.pitch,L.yaw,0));let B=0;for(let ee=1;ee<=20;ee++){let _e=ee/20;if(!U(L.x+z.x*_e,1.52+z.y*_e,L.z+z.z*_e))break;B=_e}te=B<te?B:te+(B-te)*Math.min(1,C*5),p.position.set(L.x+z.x*te,1.52+z.y*te,L.z+z.z*te)}let ge=performance.now(),ie=0,ae=0,ye=0,Ne=0,N=0,se={frames:0,seconds:0},me=1;function F(C){if(a!=="auto"||C>.4){se={frames:0,seconds:0};return}se.frames++,se.seconds+=C,!(se.seconds<2.5)&&(se.frames/se.seconds<38&&ve>0&&(ve--,ke()),se={frames:0,seconds:0})}function Q(C){ie=requestAnimationFrame(Q);let q=(C-ge)/1e3,B=Math.min(.25,q);ge=C,ae+=B,F(q);let ee=0,_e=oe.x,Ge=oe.y;for(let be of Z)_e+=Ue[be][0],Ge+=Ue[be][1];let gt=Math.hypot(_e,Ge);if(Me&&gt>.1){gt>1&&(_e/=gt,Ge/=gt);let be=Math.sin(L.yaw),qe=Math.cos(L.yaw),et=_e*qe+Ge*be,dt=-_e*be+Ge*qe,Bt=Math.atan2(-et,-dt)-pe;pe+=Math.atan2(Math.sin(Bt),Math.cos(Bt))*Math.min(1,B*11);let Lt=Math.ceil(B/.05),En=cy*B/Lt,sn=[L.x,L.z];for(let On=0;On<Lt;On++)v(L.x+et*En,L.z)&&(L.x+=et*En),v(L.x,L.z+dt*En)&&(L.z+=dt*En);let fn=Math.hypot(L.x-sn[0],L.z-sn[1]);ee=fn/Math.max(B,.001),N+=fn,ye+=fn,ye>1.35&&(ye=0,r())}if(Ne+=ee*B*2.35,l){let be=u?0:ae;p.position.set(-.6+Math.sin(be*.09)*.9,1.75,3.5+Math.cos(be*.07)*.5),p.rotation.set(-.07+Math.sin(be*.11)*.02,-.26+Math.sin(be*.08)*.16,0)}else{le=Math.max(0,le-B*2.2);let be=u?0:Math.min(1,ee/3),qe=u?0:le;fe==="third"?(ce(B),p.position.x+=(Math.random()-.5)*qe*.06):p.position.set(L.x+Math.sin(Ne)*.018*be+(Math.random()-.5)*qe*.06,1.62+Math.abs(Math.cos(Ne))*.035*be,L.z),p.rotation.set(L.pitch+(Math.random()-.5)*qe*.02,L.yaw,0)}Ee&&(Ee.group.position.set(L.x,0,L.z),Ee.group.rotation.y=pe,Ee.group.visible=fe==="third"&&te>.3,X(Ee,ee,B));for(let be of I.values()){if(!be.target)continue;let qe=Math.min(1,B*9),et=be.target[0]-be.group.position.x,dt=be.target[1]-be.group.position.z;be.group.position.x+=et*qe,be.group.position.z+=dt*qe;let Bt=be.target[2]-be.group.rotation.y;Bt=Math.atan2(Math.sin(Bt),Math.cos(Bt)),be.group.rotation.y+=Bt*qe,be.group.visible=Math.hypot(be.group.position.x-p.position.x,be.group.position.z-p.position.z)>.75,X(be,Math.hypot(et,dt)*qe/Math.max(B,.001),B)}for(let be of D)if(be.icon){let et=.46*(be.id===Je?1.28+Math.sin(ae*6)*.06:1)*Math.min(1,.3+b(be)*.24);be.icon.scale.setScalar(be.icon.scale.x+(et-be.icon.scale.x)*Math.min(1,B*10)),be.icon.position.y=be.baseY+Math.sin(ae*1.6+be.group.position.x)*.035}else be.group.userData.spin.rotation.y+=B*1.4,be.group.userData.spin.position.y=be.group.userData.halo.position.y=1.15+Math.sin(ae*1.3)*.08;y.animate(ae,B,l?p.position.z:L.z);for(let be=k.length-1;be>=0;be--){let qe=k[be];qe.life-=B,qe.rings.forEach((et,dt)=>{let Bt=(ae*.8+dt*.5)%1;et.scale.setScalar(.3+Bt*1.5),et.material.opacity=(1-Bt)*Math.min(1,qe.life)}),qe.pole.material.opacity=.5*Math.min(1,qe.life),qe.life<=0&&(h.remove(qe.group),k.splice(be,1))}me+=B,me>(ve===2?.045:.12)&&(me=0,d.shadowMap.needsUpdate=!0),ve>0?De.render(B):d.render(h,p)}function ue(C){fe=C,pe=L.yaw,te=0,ht(),Pt()}ke(),ie=requestAnimationFrame(Q);let xe={scene:h,setMode:ue,get looking(){return Et()?"on":Ot()?"off":null},pose:L,get heading(){return fe==="third"?pe:L.yaw},stick:oe,get eye(){return{x:p.position.x,y:p.position.y,z:p.position.z,back:fe==="third"?te:0}},get activity(){return{travelled:N,turned:O}},get qualityLevel(){return Mh[ve]},get drawCalls(){return d.info.render.calls},tune(C){c=C.sensitivity,u=C.calm,C.quality!==a&&(a=C.quality,ve=a==="auto"?o?1:2:Math.max(0,Mh.indexOf(a)),ke())},setEnabled(C){if(Me=C,C){Pt();return}Z.clear(),oe.x=oe.y=0,V()},nearest(){let C=null;for(let q of D){if(!q.group.visible)continue;let B=b(q);B<=Mp&&(!C||B<C.d)&&(C={id:q.id,d:B})}return Je=C?.id||null,Je},setDoors(C,q){y.doors.forEach((B,ee)=>{B.open=ee<C,B.stripMat.color.set(B.open?3727498:16726574),q&&(B.amount=B.open?.999:0)}),y.groups.forEach((B,ee)=>{B.visible=ee<=C}),D.forEach(B=>{B.group.visible=B.shown&&B.room<=C}),this.reached=C},reached:0,setShown(C,q){let B=D.find(ee=>ee.id===C);B&&(B.shown=q,B.group.visible=q&&B.room<=this.reached)},setMarker(C,q){let B=D.find(_e=>_e.id===C);if(!B)return;let ee=new He(q);B.tint.color.copy(ee).multiplyScalar(1.35),B.icon?.material.color.copy(ee).multiplyScalar(1.25),B.group.userData.halo?.material.color.copy(ee)},setSelf(C){Ee&&h.remove(Ee.group),Ee=W("",C)},setOthers(C){let q=new Set(C.map(B=>B.id));for(let[B,ee]of I)q.has(B)||(h.remove(ee.group),I.delete(B));for(let B of C){let ee=I.get(B.id);(!ee||ee.name!==B.name||ee.color!==B.color)&&(ee&&h.remove(ee.group),ee=W(B.name,B.color),B.pos&&ee.group.position.set(B.pos[0],0,B.pos[1]),I.set(B.id,ee)),ee.target=B.pos,ee.group.visible=!!B.pos}},ping(C,q,B){let ee=new Qt,_e=()=>new cn({color:B,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),Ge=[0,1].map(()=>{let be=new je(new fs(.45,.035,8,32),_e());return be.rotation.x=Math.PI/2,be}),gt=new je(new on(.02,.02,xt-.4,8),_e());gt.position.y=(xt-.4)/2,ee.add(...Ge,gt),ee.position.set(C,.08,q),ee.renderOrder=9,h.add(ee),k.push({group:ee,rings:Ge,pole:gt,life:6})},shake(C=1){le=C},dispose(){Me=!1,V(),document.removeEventListener("pointerlockchange",Ht),cancelAnimationFrame(ie),st.disconnect(),window.removeEventListener("keydown",pt),window.removeEventListener("keyup",vt),window.removeEventListener("blur",Zt),h.traverse(C=>{C.geometry?.dispose();for(let q of[C.material].flat())q?.map?.dispose(),q?.bumpMap?.dispose(),q?.dispose()}),h.environment?.dispose(),De.dispose(),Pe.dispose(),d.dispose(),d.forceContextLoss(),ne.remove()}};return xe}var uy={title:["\u76F2\u533A\u8C03\u67E5\u5C40","Blindspot Bureau"],tagline:["\u4F60\u770B\u5230\u7684\u53EA\u662F\u4E00\u90E8\u5206\u3002\u8BF4\u51FA\u6765\uFF0C\u62FC\u8D77\u6765\uFF0C\u7834\u6848\u3002","You only see part of it. Say it, piece it together, close the case."],solo:["\u5355\u4EBA\u8C03\u67E5","Play solo"],soloNote:["{themes} \u4E2A\u4E3B\u9898\uFF0C{cases} \u5173","{themes} themes, {cases} cases"],friends:["\u548C\u670B\u53CB\u4E00\u8D77","Play with friends"],friendsNote:["2\u20136 \u4EBA\uFF0C\u4F1A\u81EA\u52A8\u5B58\u6863","2\u20136 players, saved as you go"],daily:["\u6BCF\u65E5\u8C1C\u6848","Daily case"],dailyOpen:["\u4ECA\u5929\u7684\u8FD8\u6CA1\u7834","Today's is still open"],dailyDone:["\u4ECA\u5929\u5DF2\u7ED3\u6848","Solved today"],streak:["\u8FDE\u7EED {n} \u5929","{n}-day streak"],archive:["\u6211\u7684\u6863\u6848","My files"],settings:["\u8BBE\u7F6E","Settings"],quit:["\u9000\u51FA\u6E38\u620F","Quit game"],back:["\u8FD4\u56DE","Back"],nickname:["\u4F60\u7684\u6635\u79F0","Your nickname"],create:["\u5F00\u65B0\u623F\u95F4","Start a new room"],orJoin:["\u6216\u8005\u8F93\u5165\u670B\u53CB\u7ED9\u4F60\u7684\u623F\u95F4\u7801","Or enter the code a friend gave you"],join:["\u52A0\u5165","Join"],codeHint:["5 \u4F4D\u623F\u95F4\u7801","5-character code"],localMode:["\u8054\u673A\u8FD8\u6CA1\u8BBE\u7F6E\uFF0C\u73B0\u5728\u662F\u672C\u673A\u6D4B\u8BD5\u6A21\u5F0F\uFF1A\u53EA\u6709\u8FD9\u4E2A\u6D4F\u89C8\u5668\u7684\u6807\u7B7E\u9875\u80FD\u4E92\u76F8\u770B\u5230\u3002","Online play is not set up, so only tabs of this browser can see each other."],connecting:["\u8FDE\u63A5\u4E2D\u2026","Connecting\u2026"],netError:["\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5\u3002","Could not connect. Check your network and try again."],needName:["\u8BF7\u5148\u8F93\u5165\u6635\u79F0\u3002","Enter a nickname first."],badCode:["\u623F\u95F4\u7801\u662F 5 \u4E2A\u5B57\u6BCD\u6216\u6570\u5B57\uFF0C\u8BF7\u518D\u68C0\u67E5\u4E00\u6B21\u3002","A room code is 5 letters or digits. Check it again."],noRoom:["\u6CA1\u6709 {code} \u8FD9\u4E2A\u623F\u95F4\u3002\u8BF7\u5BF9\u65B9\u786E\u8BA4\u623F\u95F4\u7801\uFF0C\u5E76\u8BA9\u53CC\u65B9\u90FD\u5237\u65B0\u4E00\u6B21\u9875\u9762\u3002","There is no room {code}. Ask the host to check the code, and both refresh the page."],oldRoom:["\u4F60\u548C\u623F\u4E3B\u7684\u6E38\u620F\u7248\u672C\u4E0D\u540C\uFF0C\u53CC\u65B9\u90FD\u5237\u65B0\u4E00\u6B21\u9875\u9762\u5C31\u597D\u3002","You and the host have different versions. Both of you: refresh the page."],roomFull:["\u623F\u95F4\u5DF2\u6EE1\uFF0C\u6700\u591A 6 \u4EBA\u3002","The room is full (6 players max)."],inGame:["\u8FD9\u4E2A\u623F\u95F4\u5DF2\u7ECF\u5F00\u59CB\u4E86\uFF0C\u4E0D\u80FD\u4E2D\u9014\u52A0\u5165\u3002","That case has already started, so you cannot join now."],steamOnly:["\u623F\u4E3B\u9009\u7684\u6848\u5B50\u53EA\u5728 Steam \u5B8C\u6574\u7248\u91CC\u6709\u3002\u8BF7\u623F\u4E3B\u6362\u4E00\u4E2A\u6848\u5B50\u3002","The host picked a case that is only in the full Steam version. Ask them to choose another."],roomGone:["\u623F\u95F4\u5DF2\u7ECF\u5173\u95ED\u3002","The room was closed."],room:["\u623F\u95F4\u7801","Room code"],copy:["\u590D\u5236\u9080\u8BF7","Copy invite"],inviteFriends:["\u9080\u8BF7\u670B\u53CB","Invite friends"],inviteText:["\u6211\u53EA\u770B\u5F97\u5230\u4E00\u534A\u7684\u7EBF\u7D22\u3002\u5FEB\u6765\u5E2E\u6211\u5F00\u9501\uFF01","I can only see half of the clues. Come and help me open this lock!"],inviteCode:["\u8BF7\u628A\u623F\u95F4\u7801 {code} \u544A\u8BC9\u670B\u53CB\u3002","Tell your friends the room code {code}."],copied:["\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427","Copied. Send it to your friends"],players:["\u961F\u5458 {n}/6","Team {n}/6"],waitFriends:["\u628A\u623F\u95F4\u7801\u53D1\u7ED9\u670B\u53CB\u3002\u8FD9\u4E2A\u9875\u9762\u4E0D\u8981\u5173\u3002","Send the code to your friends, and keep this page open."],host:["\u623F\u4E3B","host"],you:["\u4F60","you"],offline:["\u79BB\u7EBF","offline"],hostPicks:["\u7B49\u623F\u4E3B\u9009\u6848\u5B50","Waiting for the host to choose a case"],locked:["\u5148\u7ED3\u6389\u4E0A\u4E00\u4E2A\u6848\u5B50","Close the previous case first"],sealed:["\u5DF2\u5C01\u5B58","Sealed"],lockedShort:["\u672A\u89E3\u9501","Locked"],sealedNote:["\u8FD9\u4EFD\u6863\u6848\u8FD8\u5C01\u7740\u3002\u770B\u4E00\u652F\u5E7F\u544A\u5C31\u80FD\u6253\u5F00\uFF0C\u6216\u8005\u628A\u4E0A\u4E00\u6848\u300A{name}\u300B\u62FF\u5230\u4E09\u661F\uFF0C\u514D\u8D39\u6253\u5F00\u3002","This file is still sealed. Watch an ad to open it, or earn three stars on the case before it, {name}."],sealedNext:["\u4E0B\u4E00\u4E2A\u6848\u5B50\u300A{name}\u300B\u8FD8\u5C01\u7740\u3002\u770B\u4E00\u652F\u5E7F\u544A\uFF0C\u6216\u8005\u628A\u8FD9\u4E00\u6848\u62FF\u5230\u4E09\u661F\uFF0C\u90FD\u80FD\u6253\u5F00\u3002","The next case, {name}, is sealed. Watch an ad to open it, or earn three stars on this one."],unsealAd:["\u770B\u5E7F\u544A\u6253\u5F00","Watch an ad to open"],unsealStars:["\u53BB\u62FF\u4E09\u661F\u6253\u5F00","Earn three stars"],unsealed:["\u300A{name}\u300B\u6253\u5F00\u4E86","{name} is open"],unsealFailed:["\u5E7F\u544A\u6CA1\u6709\u64AD\u5B8C\uFF0C\u6216\u8005\u73B0\u5728\u6CA1\u6709\u5E7F\u544A\uFF0C\u6848\u5B50\u8FD8\u6CA1\u6253\u5F00\u3002\u7B49\u4E00\u4E0B\u518D\u8BD5\uFF0C\u6216\u628A\u4E0A\u4E00\u6848\u62FF\u5230\u4E09\u661F\u3002","The ad did not finish, or there is none right now, so the case is still sealed. Try again later, or earn three stars on the case before."],adLoading:["\u5E7F\u544A\u8F7D\u5165\u4E2D\u2026","Loading ad\u2026"],cold:["\u968F\u673A\u6848\u5B50","Random cases"],coldBlurb:["\u7528\u8FD9\u4E2A\u4E3B\u9898\u7684\u8C1C\u9898\u968F\u673A\u7EC4\u6210\uFF0C\u6BCF\u6B21\u90FD\u4E0D\u4E00\u6837\u3002","Put together from this theme's puzzles, different every time."],cold1:["2 \u9053\u9501","2 locks"],cold2:["3 \u9053\u9501","3 locks"],cold3:["4 \u9053\u9501","4 locks"],start:["\u5F00\u59CB\u8C03\u67E5","Start the case"],needTwo:["\u81F3\u5C11\u8981 2 \u4E2A\u4EBA\u624D\u80FD\u5F00\u59CB","You need at least 2 players"],leave:["\u79BB\u5F00","Leave"],leaveSure:["\u79BB\u5F00\u8FD9\u4E00\u5173\uFF1F\u5DF2\u7ECF\u7ED3\u6389\u7684\u6848\u5B50\u90FD\u5B58\u597D\u4E86\uFF0C\u8FD9\u4E00\u5173\u8981\u91CD\u65B0\u5F00\u59CB\u3002","Leave this case? Closed cases are saved, but this one starts over."],stay:["\u7EE7\u7EED\u8C03\u67E5","Keep playing"],voiceOn:["\u5F00\u542F\u8BED\u97F3","Join voice"],mute:["\u9759\u97F3","Mute"],unmute:["\u53D6\u6D88\u9759\u97F3","Unmute"],listenOnly:["\u62FF\u4E0D\u5230\u9EA6\u514B\u98CE\uFF0C\u4F60\u53EA\u80FD\u542C\u3002","No microphone access, so you can only listen."],viewThird:["\u7B2C\u4E09\u4EBA\u79F0","Third person"],viewFirst:["\u7B2C\u4E00\u4EBA\u79F0","First person"],notebook:["\u7B14\u8BB0","Notes"],chat:["\u804A\u5929","Chat"],hints:["\u63D0\u793A","Hints"],ping:["\u6807\u8BB0","Ping"],interact:["\u67E5\u770B","Look"],operate:["\u5F00\u9501","Open lock"],listen:["\u8046\u542C","Listen"],close:["\u5173\u95ED","Close"],send:["\u53D1\u9001","Send"],add:["\u8BB0\u4E0B","Add"],notePh:["\u5168\u961F\u90FD\u770B\u5F97\u5230","The whole team can see this"],emptyNotes:["\u8FD8\u6CA1\u6709\u7B14\u8BB0\u3002\u628A\u770B\u5230\u7684\u7EBF\u7D22\u8BB0\u5728\u8FD9\u91CC\uFF0C\u5F00\u9501\u65F6\u4E5F\u80FD\u7FFB\u770B\u3002","No notes yet. Write clues here so you can check them at the lock."],typeMsg:["\u8BF4\u70B9\u4EC0\u4E48","Say something"],chatOff:["\u6587\u5B57\u804A\u5929\u5DF2\u5173\u95ED\uFF0C\u53EF\u4EE5\u7528\u4E0B\u9762\u7684\u5FEB\u6377\u77ED\u53E5\u3002","Text chat is off. You can still use the quick phrases."],lockOf:["\u7B2C {n} \u9053\u9501\uFF0C\u5171 {total} \u9053","Lock {n} of {total}"],clue:["\u770B\u4E0D\u6E05\u7684\u6587\u4EF6","Unreadable document"],lockedClue:["\u8FD9\u4EFD\u6587\u4EF6\u53EA\u6709\u300C{name}\u300D\u7684\u955C\u7247\u80FD\u770B\u6E05\u3002\u53EB\u961F\u53CB\u8FC7\u6765\u770B\uFF0C\u518D\u5FF5\u7ED9\u4F60\u542C\u3002","Only {name}'s lens can read this. Call them over and have them read it to you."],lockedSolo:["\u8FD9\u4EFD\u6587\u4EF6\u8981\u7528\u53E6\u4E00\u7247\u955C\u7247\u770B\u3002","This one needs a different lens."],useLens:["\u6362\u4E0A\u7B2C {n} \u7247\u955C\u7247","Switch to lens {n}"],lens:["\u955C\u7247 {n}","Lens {n}"],solvedAlready:["\u8FD9\u9053\u9501\u5DF2\u7ECF\u6253\u5F00\u4E86\u3002","This lock is already open."],submit:["\u786E\u8BA4","Confirm"],erase:["\u5220\u9664","Delete"],wrong:["\u4E0D\u5BF9\uFF0C\u6263 30 \u79D2\u3002\u6253\u5F00\u201C\u63D0\u793A\u201D\u770B\u770B\u8FD8\u7F3A\u54EA\u4E00\u4EFD\u7EBF\u7D22\u3002","Not right. 30 seconds lost. Open Hints to see which clue is missing."],wrongFree:["\u4E0D\u5BF9\u3002\u518D\u770B\u770B\u8FD8\u6709\u54EA\u4EFD\u6587\u4EF6\u6CA1\u7528\u4E0A\u3002","Not right. Is there a document you have not used?"],wait:["\u7B49\u51E0\u79D2\u518D\u8BD5\u3002","Wait a few seconds before trying again."],opened:["\u9501\u5F00\u4E86","Unlocked"],askHint:["\u4E0B\u4E00\u6B65\uFF1A{step}","Next: {step}"],hintWait:["{s} \u79D2\u540E\u53EF\u4EE5\u770B\uFF1A{step}","In {s}s: {step}"],hintCost:["\u770B\u4E86\u63D0\u793A\uFF0C\u7ED3\u6848\u65F6\u5C11\u4E00\u9897\u661F\u3002\u4E00\u6B21\u53EA\u770B\u4E00\u6B65\uFF0C\u770B\u61C2\u4E86\u5C31\u81EA\u5DF1\u8BD5\u3002","Using hints costs one star. They come one step at a time, so try again after each."],pinged:["{name} \u6807\u8BB0\u4E86\u4E00\u4E2A\u4F4D\u7F6E","{name} marked a spot"],won:["\u7ED3\u6848","Case closed"],lost:["\u65F6\u95F4\u5230","Out of time"],lostNote:["\u7EBF\u7D22\u8FD8\u5728\uFF0C\u4F60\u4EEC\u5DF2\u7ECF\u5F88\u63A5\u8FD1\u4E86\u3002","The clues are still there. You were close."],time:["\u7528\u65F6","Time"],limit:["\u9650\u65F6","Time limit"],best:["\u6700\u5FEB","Best"],mistakes:["\u9519\u8BEF","Mistakes"],hintsUsed:["\u63D0\u793A","Hints"],starRule:["\u7ED3\u6848\u4E00\u9897\u661F\uFF0C\u4E0D\u7528\u63D0\u793A\u4E00\u9897\u661F\uFF0C\u6700\u591A\u9519\u4E00\u6B21\u5E76\u5728\u4E00\u534A\u65F6\u95F4\u5185\u5B8C\u6210\u4E00\u9897\u661F\u3002\u770B\u4E86\u7B54\u6848\u5C31\u53EA\u6709\u4E00\u9897\u661F\u3002","One star for closing the case, one for using no hints, one for at most one mistake in under half the time. Looking at the answer leaves you with one star."],next:["\u4E0B\u4E00\u4E2A\u6848\u5B50","Next case"],again:["\u518D\u73A9\u4E00\u6B21","Play again"],retry:["\u91CD\u65B0\u8C03\u67E5","Try again"],another:["\u518D\u6765\u4E00\u4E2A\u968F\u673A\u6848\u5B50","Another random case"],toLobby:["\u9009\u522B\u7684\u6848\u5B50","Choose another case"],home:["\u56DE\u5230\u4E3B\u9875","Main menu"],waitHost:["\u7B49\u623F\u4E3B\u51B3\u5B9A\u4E0B\u4E00\u6B65","Waiting for the host"],moreTime:["\u770B\u5E7F\u544A\uFF0C\u591A 5 \u5206\u949F","Watch an ad for 5 more minutes"],adFailed:["\u5E7F\u544A\u6CA1\u6709\u64AD\u5B8C\uFF0C\u6CA1\u6709\u52A0\u65F6\u95F4\u3002","The ad did not finish, so no time was added."],shareDaily:["\u590D\u5236\u6210\u7EE9","Copy result"],shareText:[`\u76F2\u533A\u8C03\u67E5\u5C40 \u6BCF\u65E5\u8C1C\u6848 {date}
{stars} \u7528\u65F6 {time}`,`Blindspot Bureau daily case {date}
{stars} in {time}`],awardGot:["\u83B7\u5F97\u52CB\u7AE0\uFF1A{name}","Award earned: {name}"],echoFound:["\u4F60\u542C\u89C1\u4E00\u6BB5\u56DE\u58F0","You hear an echo"],echoSaved:["\u5DF2\u6536\u8FDB\u201C\u6211\u7684\u6863\u6848\u201D\u3002","Saved to My files."],awards:["\u52CB\u7AE0","Awards"],memos:["\u542C\u89C1\u7684\u56DE\u58F0","Echoes heard"],memoMissing:["\u8FD8\u6CA1\u627E\u5230","Not found yet"],memoHint:["\u6BCF\u4E2A\u6545\u4E8B\u6848\u5B50\u91CC\u90FD\u85CF\u7740\u4E00\u6BB5\u56DE\u58F0\uFF0C\u53EA\u6709\u4E00\u7247\u955C\u7247\u770B\u5F97\u89C1\u5B83\u3002","Every story case hides one echo that only one lens can see."],statSolved:["\u7ED3\u6848","Cases closed"],statLocks:["\u5F00\u9501","Locks opened"],statStars:["\u661F\u661F","Stars"],statCoop:["\u5408\u4F5C\u7ED3\u6848","With friends"],setLang:["\u8BED\u8A00","Language"],setMusic:["\u97F3\u4E50","Music"],setSfx:["\u97F3\u6548","Sound effects"],setLook:["\u8F6C\u5411\u7075\u654F\u5EA6","Look sensitivity"],setQuality:["\u753B\u8D28","Graphics"],qAuto:["\u81EA\u52A8","Auto"],qLow:["\u4F4E","Low"],qMedium:["\u4E2D","Medium"],qHigh:["\u9AD8","High"],on:["\u5F00","On"],off:["\u5173","Off"],cookieTitle:["Cookie \u7531\u4F60\u51B3\u5B9A","Your cookies, your choice"],cookieText:["\u5FC5\u8981\u7684\u8D44\u6599\u7528\u6765\u4FDD\u5B58\u4F60\u7684\u8FDB\u5EA6\u548C\u8BBE\u7F6E\u3002\u4F60\u540C\u610F\u7684\u8BDD\uFF0C\u6211\u4EEC\u4E5F\u4F1A\u5728\u4F60\u7684\u8BBE\u5907\u4E0A\u7559\u4E00\u4E2A\u5C0F\u8BB0\u53F7\uFF0C\u7528\u6765\u6570\u6709\u591A\u5C11\u4EBA\u56DE\u6765\u73A9\u3002","What the game needs saves your progress and settings. If you agree, we also leave a small note on your device to count how many players come back."],cookieTextAds:["\u5FC5\u8981\u7684\u8D44\u6599\u7528\u6765\u4FDD\u5B58\u4F60\u7684\u8FDB\u5EA6\u548C\u8BBE\u7F6E\u3002\u4F60\u540C\u610F\u7684\u8BDD\uFF0C\u6211\u4EEC\u4E5F\u4F1A\u6570\u6709\u591A\u5C11\u4EBA\u56DE\u6765\u73A9\uFF0CGoogle \u4E5F\u53EF\u4EE5\u7528 Cookie \u653E\u9002\u5408\u4F60\u7684\u5E7F\u544A\u3002","What the game needs saves your progress and settings. If you agree, we also count how many players come back, and Google may use cookies to show ads that suit you."],cookieMore:["\u4E86\u89E3\u66F4\u591A","Learn more"],cookieAll:["\u5168\u90E8\u63A5\u53D7","Accept all"],cookieNone:["\u53EA\u8981\u5FC5\u8981\u7684","Necessary only"],cookiePick:["Cookie \u8BBE\u7F6E","Cookie settings"],cookieSave:["\u4FDD\u5B58\u6211\u7684\u9009\u62E9","Save my choice"],cookieNeeded:["\u5FC5\u8981\u7684\uFF08\u4E00\u76F4\u5F00\u7740\uFF09","Necessary (always on)"],cookieNeededText:["\u4F60\u7684\u8FDB\u5EA6\u3001\u661F\u661F\u3001\u8BBE\u7F6E\u3001\u6635\u79F0\u548C\u623F\u95F4\u5B58\u6863\u3002\u6CA1\u6709\u8FD9\u4E9B\uFF0C\u6E38\u620F\u8BB0\u4E0D\u4F4F\u4F60\u73A9\u5230\u54EA\u91CC\u3002","Your progress, stars, settings, nickname and saved rooms. Without them the game cannot remember where you were."],cookieStats:["\u533F\u540D\u7EDF\u8BA1","Anonymous statistics"],cookieStatsText:["\u5728\u4F60\u7684\u8BBE\u5907\u4E0A\u8BB0\u4E0B\u201C\u6765\u8FC7\u4E86\u201D\uFF0C\u8BA9\u6211\u4EEC\u77E5\u9053\u6709\u591A\u5C11\u4EBA\u56DE\u6765\u73A9\u3001\u65B0\u73A9\u5BB6\u5728\u54EA\u4E00\u6B65\u79BB\u5F00\u3002\u53EA\u6709\u603B\u6570\uFF0C\u4E0D\u77E5\u9053\u662F\u8C01\u3002","Notes on your device that you have been here, so we know how many players return and where new ones leave. Totals only, never who."],cookieAds:["\u4E2A\u6027\u5316\u5E7F\u544A","Personalised ads"],cookieAdsText:["\u8BA9 Google \u7528 Cookie \u653E\u9002\u5408\u4F60\u7684\u5E7F\u544A\u3002\u5173\u6389\u4EE5\u540E\u8FD8\u662F\u4F1A\u6709\u5E7F\u544A\uFF0C\u53EA\u662F\u4E0D\u6309\u4F60\u7684\u559C\u597D\u6311\u3002","Lets Google use cookies to show ads that suit you. If this is off there are still ads, but they are not chosen for you."],setCalm:["\u51CF\u5C11\u6643\u52A8","Reduce motion"],guide:["\u73A9\u6CD5\u653B\u7565","Guide"],privacy:["\u9690\u79C1\u8BF4\u660E","Privacy"],tut1:["\u5148\u8D70\u51E0\u6B65\uFF0C\u770B\u770B\u56DB\u5468\u3002","Take a few steps and look around."],tut1keys:["WASD \u6216\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u79FB\u52A8\u9F20\u6807\u770B\u56DB\u5468\u3002\u6309 Esc \u53EF\u4EE5\u653E\u5F00\u9F20\u6807\u3002","WASD or arrow keys to move, move the mouse to look around. Esc frees the mouse."],tut1touch:["\u7528\u5DE6\u4E0B\u89D2\u7684\u6447\u6746\u79FB\u52A8\uFF0C\u62D6\u52A8\u753B\u9762\u6765\u8F6C\u5934","Move with the stick at the lower left, drag the screen to look around"],tut2:["\u6709\u7F16\u53F7\u7684\u5706\u5708\u5C31\u662F\u7EBF\u7D22\u3002\u8D70\u5230\u65C1\u8FB9\uFF0C\u70B9\u201C\u67E5\u770B\u201D\u3002","The numbered circles are clues. Walk up to one and choose Look."],tut2keys:["\u6709\u7F16\u53F7\u7684\u5706\u5708\u5C31\u662F\u7EBF\u7D22\u3002\u8D70\u5230\u65C1\u8FB9\uFF0C\u6309 E \u6216\u70B9\u4E00\u4E0B\u9F20\u6807\u3002","The numbered circles are clues. Walk up to one and press E or click."],tut3:["\u770B\u4E0D\u6E05\uFF1F\u6362\u4E0A\u540C\u4E00\u4E2A\u989C\u8272\u7684\u955C\u7247\u518D\u770B\u3002\u628A\u4E09\u4EFD\u7EBF\u7D22\u90FD\u770B\u5B8C\u3002","Too blurry? Switch to the lens of the same colour. Read all three clues."],tut4:["\u7EBF\u7D22\u9F50\u4E86\u3002\u53BB\u95E8\u8FB9\u6709\u9501\u56FE\u6848\u7684\u9762\u677F\uFF0C\u628A\u5BC6\u7801\u62FC\u51FA\u6765\u3002","You have all the clues. Go to the panel with the lock by the door and work out the code."],skip:["\u8DF3\u8FC7\u6559\u5B66","Skip the training"],helpKeys:["WASD \u79FB\u52A8|\u9F20\u6807 \u770B\u56DB\u5468|E \u6216\u70B9\u51FB \u67E5\u770B|Q \u6807\u8BB0|Esc \u653E\u5F00\u9F20\u6807","WASD move|Mouse to look around|E or click to use|Q ping|Esc frees the mouse"],helpSolo:["WASD \u79FB\u52A8|\u9F20\u6807 \u770B\u56DB\u5468|E \u6216\u70B9\u51FB \u67E5\u770B|1\u20133 \u6362\u955C\u7247|Esc \u653E\u5F00\u9F20\u6807","WASD move|Mouse to look around|E or click to use|1\u20133 switch lens|Esc frees the mouse"],lookHint:["\u70B9\u4E00\u4E0B\u753B\u9762\uFF0C\u7528\u9F20\u6807\u770B\u56DB\u5468","Click the view to look around with the mouse"],noWebgl:["\u8FD9\u4E2A\u6D4F\u89C8\u5668\u663E\u793A\u4E0D\u4E86 3D\u3002\u8BF7\u66F4\u65B0\u6D4F\u89C8\u5668\uFF0C\u6216\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u3002","This browser cannot show 3D. Update it, or turn on hardware acceleration."],lampGoal:["\u6700\u540E\u8981\u4EAE\u7684\u706F","Lamps that must end up lit"],lampStart:["\u73B0\u5728\u4E94\u76CF\u706F\u90FD\u662F\u706D\u7684\u3002","All five lamps are off now."],flips:["\u4F1A\u5207\u6362","flips"],playSignal:["\u64AD\u653E\u4FE1\u53F7","Play the signal"],channel:["\u9891\u9053 {n}","Channel {n}"],peakHeight:["\u6CE2\u5CF0\u9AD8\u5EA6","Peak height"],peakCount:["\u6CE2\u5CF0\u6570\u91CF","Number of peaks"],hourHand:["\u65F6\u9488","Hour hand"],minuteHand:["\u5206\u9488","Minute hand"],friendsSaved:["\u6709 {n} \u4E2A\u5B58\u6863\u53EF\u4EE5\u7EE7\u7EED","{n} saved rooms to continue"],training:["\u65B0\u624B\u6559\u5B66","Training"],trainingFirst:["\u7B2C\u4E00\u6B21\u73A9\u4F1A\u5148\u5E26\u4F60\u505A\u4E00\u6B21\u6559\u5B66\uFF0C\u5927\u7EA6 2 \u5206\u949F\u3002","The first time, a 2-minute training comes first."],createNote:["\u65B0\u623F\u95F4\u4ECE\u7B2C\u4E00\u5173\u5F00\u59CB\uFF0C\u548C\u4F60\u81EA\u5DF1\u7684\u8FDB\u5EA6\u5206\u5F00\u3002","A new room starts from the first case, separate from your solo progress."],savedRooms:["\u7EE7\u7EED\u4E0A\u6B21\u7684\u623F\u95F4","Continue a saved room"],roomWith:["\u548C {names}","With {names}"],roomAlone:["\u8FD8\u6CA1\u6709\u961F\u53CB\u8FDB\u6765\u8FC7","No teammates yet"],roomDone:["\u7ED3\u6848 {n}/{total}\uFF0C{stars} \u9897\u661F","{n}/{total} cases closed, {stars} stars"],roomFresh:["\u8FD8\u6CA1\u7ED3\u6848","No cases closed yet"],continueRoom:["\u7EE7\u7EED","Continue"],eraseRoom:["\u5220\u9664","Delete"],eraseSure:["\u771F\u7684\u5220\u9664\uFF1F","Really delete?"],roomSaves:["\u7ED3\u6389\u7684\u6848\u5B50\u4F1A\u81EA\u52A8\u5B58\u8FDB\u8FD9\u4E2A\u623F\u95F4\u3002","Closed cases are saved in this room."],themes:["\u6362\u4E3B\u9898","Themes"],chooseTheme:["\u9009\u4E00\u4E2A\u4E3B\u9898","Choose a theme"],themeDone:["\u7ED3\u6848 {n}/{total}","{n}/{total} closed"],locks:["\u9501","Locks"],unread:["\u8FD8\u6709 {n} \u4EFD\u7EBF\u7D22\u6CA1\u4EBA\u770B\u8FC7\u3002\u5148\u53BB\u770B\u5B8C\uFF0C\u7B54\u6848\u624D\u62FC\u5F97\u9F50\u3002","{n} of the clues have not been read yet. You need all of them."],hintStep1:["\u4ECE\u54EA\u91CC\u5F00\u59CB","Where to start"],hintStep2:["\u5148\u505A\u597D\u7B2C\u4E00\u6B65","The first step, done for you"],hintStep3:["\u53EA\u5DEE\u6700\u540E\u4E00\u6B65","Everything but the last step"],hintStep4:["\u7B54\u6848","The answer"],answerCost:["\u76F4\u63A5\u770B\u7B54\u6848\uFF0C\u8FD9\u4E00\u6848\u6700\u591A\u4E00\u9897\u661F\u3002","If you look at the answer, this case earns one star at most."],clueN:["\u7EBF\u7D22 {n}","Clue {n}"],clueRead:["\u770B\u8FC7\u4E86","Read"],clueUnread:["\u8FD8\u6CA1\u770B","Not read"],cluesLeft:["\u5148\u628A\u8FD8\u6CA1\u770B\u7684 {n} \u4EFD\u7EBF\u7D22\u770B\u5B8C\uFF0C\u53EB\u90A3\u4F4D\u961F\u53CB\u5FF5\u51FA\u6765\u3002","First get the {n} unread clues read: ask that teammate to read them out."],cluesLeftSolo:["\u5148\u6362\u4E0A\u90A3\u4E2A\u989C\u8272\u7684\u955C\u7247\uFF0C\u628A\u8FD8\u6CA1\u770B\u7684 {n} \u4EFD\u7EBF\u7D22\u770B\u5B8C\u3002","First switch to the lens of that colour and read the {n} unread clues."],nudge:["\u5361\u4F4F\u4E86\uFF1F\u6309 H \u6253\u5F00\u63D0\u793A\uFF0C\u4F1A\u4E00\u6B65\u4E00\u6B65\u6559\u4F60\u3002","Stuck? Press H for hints, one step at a time."],nudgeTouch:["\u5361\u4F4F\u4E86\uFF1F\u70B9\u201C\u63D0\u793A\u201D\uFF0C\u4F1A\u4E00\u6B65\u4E00\u6B65\u6559\u4F60\u3002","Stuck? Tap Hints for help, one step at a time."],trained:["\u5B66\u4F1A\u4E86","Trained"],startReal:["\u5F00\u59CB\u6B63\u5F0F\u7684\u6848\u5B50","On to the real cases"],learn1:["\u51E0\u4E2A\u4EBA\u73A9\uFF0C\u6BCF\u9053\u9501\u5C31\u6709\u51E0\u4EFD\u7EBF\u7D22\uFF0C\u6BCF\u4E2A\u4EBA\u53EA\u770B\u5F97\u6E05\u81EA\u5DF1\u989C\u8272\u7684\u90A3\u4E00\u4EFD\u3002","Every lock has as many clues as there are players, and you can only read the ones in your colour."],learn2:["\u628A\u770B\u5230\u7684\u8BF4\u51FA\u6765\uFF0C\u6216\u8005\u8BB0\u8FDB\u7B14\u8BB0\uFF0C\u5168\u961F\u90FD\u770B\u5F97\u5230\u3002","Say what you see, or write it in the notes for the whole team."],learn3:["\u5361\u4F4F\u5C31\u6253\u5F00\u201C\u63D0\u793A\u201D\uFF0C\u5B83\u4F1A\u4E00\u6B65\u4E00\u6B65\u6559\u4F60\uFF0C\u6700\u540E\u8FD8\u53EF\u4EE5\u76F4\u63A5\u770B\u7B54\u6848\u3002","If you get stuck, open Hints. It helps one step at a time, and can show the answer in the end."],trainStep:["\u65B0\u624B\u6559\u5B66 {n}/4","Training {n}/4"],tut3team:["\u5DF2\u770B {n}/{total}\u3002\u548C\u670B\u53CB\u73A9\u7684\u65F6\u5019\uFF0C\u4E00\u79CD\u989C\u8272\u5C31\u662F\u4E00\u4E2A\u4EBA\uFF0C\u8981\u9760\u4ED6\u5FF5\u7ED9\u4F60\u542C\u3002","{n}/{total} read. With friends, each colour is one player, and they read their clue out to you."],tut4keys:["\u5FD8\u4E86\u7EBF\u7D22\u53EF\u4EE5\u8D70\u56DE\u53BB\u518D\u770B\u3002\u6309 N \u8BB0\u7B14\u8BB0\uFF0C\u6309 H \u770B\u63D0\u793A\u3002","You can walk back and read a clue again. N opens your notes, H the hints."],tut4touch:["\u5FD8\u4E86\u7EBF\u7D22\u53EF\u4EE5\u8D70\u56DE\u53BB\u518D\u770B\u3002\u4E0B\u9762\u53EF\u4EE5\u8BB0\u7B14\u8BB0\uFF0C\u4E5F\u53EF\u4EE5\u770B\u63D0\u793A\u3002","You can walk back and read a clue again. Notes and hints are at the bottom."],shelfTop:["\u4E0A\u5C42","Top shelf"],shelfMid:["\u4E2D\u5C42","Middle shelf"],shelfLow:["\u4E0B\u5C42","Bottom shelf"],nobody:["\u6CA1\u6709\u4EBA","Nobody"],sample:["\u6837\u672C {n}","Sample {n}"],hardness:["\u786C\u5EA6 {n}","Hardness {n}"],wagon:["{n} \u53F7\u77FF\u8F66","Wagon {n}"],ore_coal:["\u7164","coal"],ore_iron:["\u94C1\u77FF","iron"],ore_copper:["\u94DC\u77FF","copper"],ore_silver:["\u94F6\u77FF","silver"],ore_gold:["\u91D1\u77FF","gold"],metres:["{n} \u7C73","{n} m"],picked:["\u5DF2\u9009 {n}/{total}","{n}/{total} picked"],toRight:["\u5F80\u53F3 {n}","{n} right"],toLeft:["\u5F80\u5DE6 {n}","{n} left"],centred:["\u5DE6\u53F3\u5C45\u4E2D","centred"],toTop:["\u5F80\u4E0A {n}","{n} up"],toBottom:["\u5F80\u4E0B {n}","{n} down"],level:["\u4E0A\u4E0B\u5C45\u4E2D","level"],oclock:["\u6307\u7740 {n} \u70B9","at {n} o'clock"],turnLeft:["\u9006\u65F6\u9488\u8F6C","Turn anticlockwise"],turnRight:["\u987A\u65F6\u9488\u8F6C","Turn clockwise"],chooseOre:["\u9009\u4E00\u79CD\u77FF\u77F3","Choose a mineral"],previous:["\u4E0A\u4E00\u4E2A","Previous"],following:["\u4E0B\u4E00\u4E2A","Next"],left:["\u5DE6","Left"],right:["\u53F3","Right"],floor:["\u7B2C {n} \u5C42","Level {n}"],undo:["\u9000\u4E00\u6B65","Undo"],emptyCell:["\u7A7A\u683C\u5B50","Empty cell"],how_digits:["\u70B9\u6570\u5B57\u8F93\u5165\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6253\u952E\u76D8\u3002","Tap the digits, or type them."],how_letters:["\u70B9\u5B57\u6BCD\u8F93\u5165\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6253\u952E\u76D8\u3002","Tap the letters, or type them."],how_switches:["\u70B9\u4E00\u4E0B\u5F00\u5173\u5C31\u4F1A\u7FFB\u8F6C\uFF0C\u518D\u70B9\u4E00\u4E0B\u7FFB\u56DE\u6765\u3002","Tap a switch to flip it, tap again to flip it back."],how_order:["\u7167\u987A\u5E8F\u4E00\u4E2A\u4E00\u4E2A\u70B9\u3002\u70B9\u9519\u4E86\uFF0C\u70B9\u4E0A\u9762\u7684\u683C\u5B50\u62FF\u56DE\u6765\u3002","Tap them in order. Made a mistake? Tap it in the list to take it back."],how_choice:["\u9009\u4E00\u4E2A\uFF0C\u518D\u6309\u786E\u8BA4\u3002","Choose one, then confirm."],how_wave:["\u7528 + \u548C \u2212 \u8C03\u5230\u548C\u771F\u6B63\u7684\u6CE2\u5F62\u4E00\u6837\u3002","Use + and \u2212 until it matches the real wave."],how_clock:["\u7528 + \u548C \u2212 \u62E8\u65F6\u9488\u548C\u5206\u9488\u3002","Use + and \u2212 to move the hands."],how_punch:["\u70B9\u4E00\u4E0B\u683C\u5B50\u5C31\u4F1A\u4EAE\uFF0C\u518D\u70B9\u4E00\u4E0B\u5C31\u706D\u3002","Tap a square to light it, tap again to put it out."],how_maze:["\u7528\u7BAD\u5934\u4E00\u6B65\u4E00\u6B65\u8D70\uFF0C\u8D70\u9519\u4E86\u53EF\u4EE5\u9000\u4E00\u6B65\u3002\u5899\u4E0D\u4F1A\u663E\u793A\u51FA\u6765\u3002","Walk with the arrows, one step at a time. You can undo a step. The walls are not shown."],how_stars:["\u7167\u822A\u7EBF\u7684\u987A\u5E8F\u70B9\u661F\u661F\u3002\u70B9\u5DF2\u7ECF\u9009\u8FC7\u7684\u661F\uFF0C\u5C31\u56DE\u5230\u90A3\u9897\u661F\u4E4B\u524D\u3002","Tap the stars in route order. Tapping a chosen star goes back to just before it."],how_valves:["\u6BCF\u4E2A\u6C14\u7F50\u7528 + \u548C \u2212 \u8C03\u5230\u6B63\u786E\u7684\u6570\u5B57\uFF0C\u4ECE 0 \u5230 9\u3002","Set every tank with + and \u2212, from 0 to 9."],how_dock:["\u7BAD\u5934\u79FB\u52A8\u98DE\u8239\uFF0C\u5706\u7BAD\u5934\u8F6C\u52A8\u3002\u6BCF\u6309\u4E00\u6B21\u79FB\u52A8\u4E00\u683C\uFF0C\u6216\u8F6C\u4E00\u4E2A\u949F\u70B9\u3002","The arrows move the ship, the round arrows turn it: one square or one hour per press."],how_map:["\u5728\u5730\u56FE\u4E0A\u70B9\u4E00\u4E2A\u8DEF\u53E3\u3002\u518D\u70B9\u522B\u7684\u8DEF\u53E3\u53EF\u4EE5\u6539\u3002","Tap a crossing on the map. Tap another one to change it."],how_pick:["\u6BCF\u4E2A\u6837\u672C\u5DE6\u53F3\u7FFB\uFF0C\u627E\u5230\u5BF9\u7684\u77FF\u77F3\u3002","Flip through the minerals for each sample."],how_drill:["\u6309\u94AE\u8BA9\u94BB\u5934\u5F80\u4E0B\u6216\u5F80\u4E0A\uFF0C\u6570\u5B57\u662F\u79BB\u5730\u9762\u51E0\u7C73\u3002","The buttons lower or raise the drill. The number is the depth in metres."],how_track:["\u6BCF\u4E2A\u9053\u5C94\u9009\u5DE6\u6216\u53F3\uFF0C\u77FF\u8F66\u4F1A\u7167\u4EAE\u8D77\u6765\u7684\u8F68\u9053\u8D70\u3002","Choose left or right at every junction. The cart follows the lit track."],how_lift:["\u6309\u987A\u5E8F\u70B9\u7F50\u7B3C\u505C\u8FC7\u7684\u5C42\u6570\u3002\u70B9\u9519\u4E86\u53EF\u4EE5\u9000\u4E00\u6B65\u3002","Tap the levels in the order the cage stopped. You can undo a step."],how_tray:["\u5148\u70B9\u4E00\u4E2A\u683C\u5B50\uFF0C\u518D\u70B9\u4E00\u9897\u5B9D\u77F3\u653E\u8FDB\u53BB\u3002","Tap a cell, then tap the gem that goes there."]},hc={what:["\u4F60\u770B\u5230\u4EC0\u4E48\uFF1F","What do you see?"],come:["\u8FC7\u6765\u6211\u8FD9\u91CC","Come to me"],mine:["\u8FD9\u4EFD\u53EA\u6709\u4F60\u80FD\u770B","This one is for you"],note:["\u6211\u8BB0\u5230\u7B14\u8BB0\u4E86","I put it in the notes"],try:["\u6211\u6765\u5F00\u9501","Let me try the lock"],repeat:["\u518D\u8BF4\u4E00\u6B21","Say that again"],wait:["\u7B49\u4E00\u4E0B","Wait"],yes:["\u5BF9","Yes"],no:["\u4E0D\u5BF9","No"]},Ki="en";function Sp(){Ki=Re.storage.get("echo-lang")||Re.language,document.documentElement.lang=Ki,document.title=P("title")}var Di=()=>Ki;function bh(i){Ki=i,Re.storage.set("echo-lang",Ki),document.documentElement.lang=Ki,document.title=P("title")}var Ce=i=>i[Ki];function P(i,e={}){return(uy[i]||hc[i])[Ki==="zh"?0:1].replace(/\{(\w+)\}/g,(n,s)=>e[s])}var za=(i,e)=>{try{return{...e,...JSON.parse(Re.storage.get(i))}}catch{return{...e}}},fc=(i,e)=>Re.storage.set(i,JSON.stringify(e)),hy={music:.6,sfx:.8,voice:1,sensitivity:1,quality:"auto",calm:!1},dy={solved:0,locks:0,cleanWins:0,coop:0,daily:{},memos:[],best:{},awards:[]},dc=null;function _i(){return dc||(dc=za("echo-settings",{...hy,calm:matchMedia("(prefers-reduced-motion: reduce)").matches})),dc}function bp(i){Object.assign(_i(),i),fc("echo-settings",dc)}var Ms=()=>za("echo-progress",{}),wp=()=>Object.keys(za("echo-unsealed",{})),Tp=i=>fc("echo-unsealed",{...za("echo-unsealed",{}),[i]:1}),Qi=()=>{let i=za("echo-stats",dy);return{...i,daily:{...i.daily},memos:[...i.memos],best:{...i.best},awards:[...i.awards]}},pc=[{id:"first",name:Nt("\u5165\u804C","Sworn in"),how:Nt("\u7ED3\u6389\u7B2C\u4E00\u4E2A\u6848\u5B50","Close your first case"),test:i=>i.solved>=1},{id:"clean",name:Nt("\u96F6\u5931\u8BEF","No blind spots"),how:Nt("\u4E0D\u51FA\u9519\u3001\u4E0D\u7528\u63D0\u793A\u7ED3\u6848","Close a case with no mistakes and no hints"),test:i=>i.cleanWins>=1},{id:"fast",name:Nt("\u5FEB\u624B","Quick eyes"),how:Nt("5 \u5206\u949F\u5185\u7ED3\u6389\u4E00\u4E2A\u6848\u5B50","Close a case in under 5 minutes"),test:i=>Object.values(i.best).some(e=>e<300)},{id:"team",name:Nt("\u642D\u6863","Partners"),how:Nt("\u548C\u670B\u53CB\u4E00\u8D77\u7ED3\u6848","Close a case with a friend"),test:i=>i.coop>=1},{id:"team10",name:Nt("\u8001\u642D\u6863","Old partners"),how:Nt("\u548C\u670B\u53CB\u4E00\u8D77\u7ED3 10 \u4E2A\u6848\u5B50","Close 10 cases with friends"),test:i=>i.coop>=10},{id:"locks",name:Nt("\u5F00\u9501\u5320","Locksmith"),how:Nt("\u6253\u5F00 50 \u9053\u9501","Open 50 locks"),test:i=>i.locks>=50},{id:"line",name:Nt("\u5377\u5B97\u5F52\u6863","Case filed"),how:Nt("\u5B8C\u6210\u4E00\u6761\u6545\u4E8B\u7EBF","Finish a story line"),test:(i,e)=>ns.some(t=>t.levels.every(n=>e[n.id]))},{id:"story",name:Nt("\u56DE\u58F0\u6B62\u606F","The echo fades"),how:Nt("\u5B8C\u6210\u5168\u90E8\u6545\u4E8B\u7EBF","Finish every story line"),test:(i,e)=>ni().every(t=>e[t.id])},{id:"stars",name:Nt("\u6EE1\u661F\u8C03\u67E5\u5458","Three-star agent"),how:Nt("5 \u4E2A\u6848\u5B50\u62FF\u5230\u4E09\u661F","Earn three stars on 5 cases"),test:(i,e)=>Object.values(e).filter(t=>t===3).length>=5},{id:"memo",name:Nt("\u542C\u89C1\u4E86","I heard that"),how:Nt("\u627E\u5230\u4E00\u6BB5\u9690\u85CF\u7684\u56DE\u58F0","Find a hidden echo"),test:i=>i.memos.length>=1},{id:"memos",name:Nt("\u5168\u90E8\u542C\u89C1","Every last word"),how:Nt("\u627E\u5230\u6240\u6709\u9690\u85CF\u7684\u56DE\u58F0","Find every hidden echo"),test:i=>ni().filter(e=>e.memo).every(e=>i.memos.includes(e.id))},{id:"streak",name:Nt("\u6BCF\u65E5\u4E00\u6848","A case a day"),how:Nt("\u8FDE\u7EED 3 \u5929\u5B8C\u6210\u6BCF\u65E5\u8C1C\u6848","Solve the daily case 3 days in a row"),test:i=>wh(i)>=3}];function wh(i,e=Cr()){let t=new Date(`${e}T00:00:00Z`),n=()=>t.toISOString().slice(0,10);i.daily[n()]||t.setUTCDate(t.getUTCDate()-1);let s=0;for(;i.daily[n()];)s++,t.setUTCDate(t.getUTCDate()-1);return s}function Ep(i){let e=Ms(),t=pc.filter(n=>!i.awards.includes(n.id)&&n.test(i,e));return i.awards.push(...t.map(n=>n.id)),fc("echo-stats",i),t}function Th({level:i,stars:e,seconds:t,mistakes:n,hints:s,players:r,locks:a}){let o=Qi();if(i.id!=="tutorial"&&(o.solved++,o.locks+=a,!n&&!s&&o.cleanWins++,r>1&&o.coop++,o.best[i.line.id==="cold"?"cold":i.id]=Math.min(t,o.best[i.line.id==="cold"?"cold":i.id]??1/0)),i.line.id==="daily")o.daily[i.id.slice(6)]=Math.max(e,o.daily[i.id.slice(6)]||0);else if(i.line.id!=="cold"){let l=Ms();l[i.id]=Math.max(e,l[i.id]||0),fc("echo-progress",l)}return Ep(o)}function Eh(i){let e=Qi();return e.memos.includes(i)?[]:(e.memos.push(i),Ep(e))}var it=null,br,In,Ga,Ha,Ah,Cp=!1,Rh=null,mc=null,Vn=i=>440*2**((i-69)/12);function fy(i){let e=it.createBuffer(2,it.sampleRate*i,it.sampleRate);for(let t=0;t<2;t++){let n=e.getChannelData(t);for(let s=0;s<n.length;s++)n[s]=(Math.random()*2-1)*(1-s/n.length)**2.6}return e}function py(){if(it)return;let i=window.AudioContext||window.webkitAudioContext;if(!i)return;it=new i;let e=it.createDynamicsCompressor();e.threshold.value=-12,br=it.createGain(),br.connect(e).connect(it.destination),In=it.createGain(),Ga=it.createGain(),In.connect(br),Ga.connect(br),Ha=it.createConvolver(),Ha.buffer=fy(3.2);let t=it.createGain();t.gain.value=.55,Ha.connect(t).connect(br),Ah=it.createBuffer(1,it.sampleRate,it.sampleRate);let n=Ah.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;Va(),Rh&&Qe.music(Rh)}function Va(){if(!it)return;let i=_i(),e=it.currentTime,t=Re.settings.muteAudio||Cp||document.hidden;br.gain.setTargetAtTime(t?0:.9,e,.05),In.gain.setTargetAtTime(i.music*.5,e,.1),Ga.gain.setTargetAtTime(i.sfx,e,.02)}for(let i of["pointerdown","touchend","keydown"])window.addEventListener(i,()=>{py(),it&&it.state!=="running"&&it.resume().catch(()=>{})},{passive:!0});document.addEventListener("visibilitychange",Va);Re.onSettings(Va);function Tt({freq:i,to:e,at:t=0,attack:n=.005,hold:s=0,release:r=.2,gain:a=.2,type:o="sine",bus:l=Ga,send:c=0,filter:u,detune:d=0,pan:h=0}){let f=it.currentTime+t,p=it.createOscillator();p.type=o,p.detune.value=d,p.frequency.setValueAtTime(i,f),e&&p.frequency.exponentialRampToValueAtTime(e,f+n+s+r);let y=it.createGain();y.gain.setValueAtTime(1e-4,f),y.gain.exponentialRampToValueAtTime(a,f+n),y.gain.setValueAtTime(a,f+n+s),y.gain.exponentialRampToValueAtTime(1e-4,f+n+s+r);let g=p;if(u){let m=it.createBiquadFilter();m.type="lowpass",m.frequency.value=u,g=g.connect(m)}if(g=g.connect(y),h){let m=it.createStereoPanner();m.pan.value=h,g=g.connect(m)}if(g.connect(l),c){let m=it.createGain();m.gain.value=c,g.connect(m).connect(Ha)}p.start(f),p.stop(f+n+s+r+.05)}function Gn({at:i=0,length:e=.1,gain:t=.2,freq:n=1200,q:s=.8,type:r="bandpass",sweep:a,bus:o=Ga,send:l=0,attack:c=.004}){let u=it.currentTime+i,d=it.createBufferSource();d.buffer=Ah,d.loop=!0;let h=it.createBiquadFilter();h.type=r,h.Q.value=s,h.frequency.setValueAtTime(n,u),a&&h.frequency.exponentialRampToValueAtTime(a,u+e);let f=it.createGain();if(f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(t,u+c),f.gain.exponentialRampToValueAtTime(1e-4,u+e),d.connect(h).connect(f).connect(o),l){let p=it.createGain();p.gain.value=l,f.connect(p).connect(Ha)}d.start(u,Math.random()*.8),d.stop(u+e+.05)}var Ap={menu:{beat:.62,chords:[[45,52,57,60,64],[41,48,57,60,65],[43,50,55,59,64],[40,47,55,59,62]],scale:[69,71,72,76,79,81],lead:"pluck",density:.3,air:0},archive:{beat:.78,chords:[[38,45,53,57,60],[36,43,52,55,58],[34,41,50,53,57],[33,40,49,52,55]],scale:[62,65,69,70,72,77],lead:"pluck",density:.22,air:.012},station:{beat:.9,chords:[[40,47,52,59,66],[36,43,52,59,62],[38,45,54,57,64],[33,45,52,59,60]],scale:[71,74,76,78,83,86],lead:"glass",density:.24,air:.02},noir:{beat:.66,chords:[[36,46,51,55,62],[41,48,56,60,63],[38,48,53,56,60],[43,47,53,59,63]],scale:[60,63,65,66,67,70,75],lead:"keys",density:.34,bass:!0,air:.016},mine:{beat:.92,chords:[[34,46,53,58,61],[37,44,53,56,61],[32,44,51,56,60],[30,42,49,54,58]],scale:[65,68,70,73,75,77],lead:"pluck",density:.18,air:.03},sea:{beat:1,chords:[[33,45,52,55,59],[31,43,50,57,59],[36,43,52,55,62],[35,42,50,57,61]],scale:[64,67,69,71,74,79],lead:"glass",density:.2,air:.028},theatre:{beat:.5,chords:[[45,52,57,60,64],[44,52,56,59,64],[41,48,57,60,65],[40,47,56,59,62]],scale:[69,71,72,74,76,77,80],lead:"keys",density:.42,waltz:!0,air:0},snow:{beat:.84,chords:[[41,48,57,60,67],[38,45,57,60,65],[46,53,57,62,65],[36,48,55,58,64]],scale:[72,74,77,79,81,84],lead:"pluck",density:.26,air:.022}},Rp={pluck:(i,e,t)=>{Tt({freq:Vn(i),at:e,release:1.6,gain:.07*t,type:"triangle",filter:2400,bus:In,send:.5}),Tt({freq:Vn(i+12),at:e,release:.5,gain:.018*t,bus:In,send:.4})},glass:(i,e,t)=>{Tt({freq:Vn(i),at:e,attack:.02,release:2.8,gain:.042*t,bus:In,send:.9}),Tt({freq:Vn(i)*2.76,at:e,release:.9,gain:.008*t,bus:In,send:.9})},keys:(i,e,t)=>{Tt({freq:Vn(i),at:e,release:1.3,gain:.075*t,type:"triangle",filter:1500,bus:In,send:.35}),Tt({freq:Vn(i),at:e,release:.35,gain:.02*t,type:"square",filter:1800,bus:In,send:.2})}};function my(i){let e=Ap[i]||Ap.menu,t=0,n=it.currentTime+.15,s=2,r=e.waltz?6:8,a=()=>{for(;n<it.currentTime+.6;){let o=Math.max(0,n-it.currentTime),l=Math.floor(t/r),c=e.chords[l%e.chords.length],u=t%r;if(u===0){let d=r*e.beat;c.forEach((h,f)=>{for(let p of[-6,6])Tt({freq:Vn(h),at:o,attack:d*.32,hold:d*.3,release:d*.75,gain:f?.017:.03,type:"sawtooth",detune:p,filter:420+f*130,bus:In,send:.35,pan:(f%2?1:-1)*.3})}),e.air&&Gn({at:o,length:d*1.1,attack:d*.5,gain:e.air,freq:420,sweep:900,q:.5,bus:In})}if(e.bass&&u%2===0){let d=[c[0],c[0]+7,c[0]+12,c[0]+10][u/2];Tt({freq:Vn(d),at:o,release:.5,gain:.1,type:"triangle",filter:500,bus:In}),Gn({at:o+e.beat*.66,length:.06,gain:.012,freq:7e3,type:"highpass",bus:In})}e.waltz&&u%3!==0&&Tt({freq:Vn(c[2+u%2]),at:o,release:.35,gain:.03,type:"triangle",bus:In,send:.3}),Math.random()<e.density&&(s=Math.max(0,Math.min(e.scale.length-1,s+Math.floor(Math.random()*5)-2)),Rp[e.lead](e.scale[s],o,.7+Math.random()*.4),Math.random()<.28&&Rp[e.lead](e.scale[Math.max(0,s-2)],o+e.beat*.5,.55)),t++,n+=e.beat}n<it.currentTime&&(n=it.currentTime+.1)};return a(),{name:i,timer:setInterval(a,200)}}var Qe={music(i){Rh=i,!(!it||mc?.name===i)&&(mc&&clearInterval(mc.timer),mc=i?my(i):null)},refresh:Va,setAd(i){Cp=i,Va()},play(i,e){!it||it.state!=="running"||gy[i]?.(e)}},gc=(i,e,t=.12)=>i.forEach((n,s)=>Tt({freq:Vn(n),at:s*e,release:.9,gain:t,type:"triangle",send:.6})),gy={click:()=>{Gn({length:.03,gain:.12,freq:2600}),Tt({freq:900,to:500,release:.04,gain:.05})},step(i){let e=i==="station"?1500:i==="noir"?1100:i==="mine"?760:480;Gn({length:.08,gain:.05+Math.random()*.02,freq:e*(.85+Math.random()*.3),q:1.2,send:.12}),Tt({freq:i==="station"?170:95,to:60,release:.07,gain:.08})},paper:()=>{Gn({length:.2,gain:.14,freq:2200,sweep:5200,q:.7}),Gn({at:.09,length:.12,gain:.08,freq:4200,sweep:2600})},lens:()=>{Tt({freq:520,to:1300,release:.16,gain:.09,type:"triangle",send:.5}),Gn({length:.12,gain:.05,freq:5200})},dial:()=>{Gn({length:.025,gain:.16,freq:3400,q:2})},wrong:()=>{Tt({freq:150,to:92,hold:.14,release:.3,gain:.22,type:"sawtooth",filter:700}),Tt({freq:157,to:95,hold:.14,release:.3,gain:.18,type:"square",filter:500})},unlock:()=>{Gn({length:.05,gain:.3,freq:1700}),Tt({freq:210,to:120,release:.12,gain:.25,type:"square",filter:900}),gc([69,76,81,85],.09)},door(i){Gn({at:.25,length:1.1,attack:.2,gain:.16,freq:i==="station"?900:260,sweep:i==="station"?260:420,q:.6,send:.3}),Tt({freq:62,at:1.2,to:40,release:.35,gain:.3,send:.3})},ping:()=>{Tt({freq:1046,release:.5,gain:.12,send:.7}),Tt({freq:1568,at:.1,release:.6,gain:.08,send:.7})},message:()=>{Tt({freq:740,release:.09,gain:.1}),Tt({freq:988,at:.07,release:.14,gain:.08})},hint:()=>gc([64,71,76],.12,.09),echo:()=>{gc([57,64,69,72,76],.16,.08),Gn({length:1.6,attack:.6,gain:.03,freq:900,sweep:2400,send:1})},heart:()=>{Tt({freq:62,to:42,release:.16,gain:.34}),Tt({freq:56,to:40,at:.24,release:.18,gain:.24})},win:()=>{gc([57,64,69,73,76,81],.13,.13),[57,61,64,69].forEach(i=>Tt({freq:Vn(i),at:.85,attack:.1,hold:.9,release:1.6,gain:.05,type:"sawtooth",filter:1400,send:.6}))},lose:()=>[[57,60,64],[55,58,62],[53,56,60]].forEach((i,e)=>i.forEach(t=>Tt({freq:Vn(t-12),at:e*.42,attack:.04,hold:.2,release:.9,gain:.08,type:"sawtooth",filter:700,send:.5}))),stamp:()=>{Gn({length:.09,gain:.5,freq:300,type:"lowpass"}),Tt({freq:130,to:50,release:.13,gain:.5})},bells(i){let e=0;for(let t of i){for(let n=0;n<t;n++)Tt({freq:880,at:e,attack:.002,release:.9,gain:.16,type:"triangle",send:.4}),Tt({freq:880*2.76,at:e,attack:.002,release:.35,gain:.05,send:.3}),e+=.34;e+=.75}},morse(i){let e=0,t=.09;for(let n of i){for(let s of n){let r=s==="\xB7"?t:t*3;Tt({freq:660,at:e,attack:.006,hold:r-.012,release:.012,gain:.16}),e+=r+t}e+=t*5}}};var _c={red:"#e5483f",blue:"#3c7be0",yellow:"#e9b628",green:"#3fa563",white:"#fbfbf5",purple:"#9455c9"},Wa="#1b1e3c",_y={red:["#e2604a","#a8322c"],blue:["#4b9be8","#2456a8"],yellow:["#f1c84b","#b8862a"]};function xc(i){let[e,t]=i.split("-"),[n,s]=_y[e],r={fill:"none",stroke:"#e6dcc0","stroke-width":5};return Y("svg",{viewBox:"0 0 80 64",class:"planet","aria-hidden":"true"},t==="ring"&&Y("path",{d:"M6 40A36 11 -14 0 1 74 24",...r}),Y("circle",{cx:40,cy:32,r:23,fill:n}),Y("path",{d:"M40 55A23 23 0 0 0 54 14A28 28 0 0 1 40 55Z",fill:s,opacity:.55}),t==="bands"&&[["M20 22Q40 28 60 22",5],["M17 33Q40 39 63 33",7],["M21 45Q40 50 59 45",4]].map(([a,o])=>Y("path",{d:a,stroke:s,"stroke-width":o,fill:"none"})),t==="spots"&&[[31,24,5.5],[48,30,7],[35,42,6.5],[50,45,3.5],[40,15,3]].map(([a,o,l])=>Y("circle",{cx:a,cy:o,r:l,fill:s})),t==="ring"&&Y("path",{d:"M6 40A36 11 -14 0 0 74 24",...r}))}function vc({cols:i,rows:e,sky:t,route:n=[],onpick:s}){let a=l=>[30+l.c*56+28,24+l.r*56+28],o=[];for(let l=0;l<i;l++)o.push(Y("text",{x:30+l*56+28,y:16,class:"skynum","text-anchor":"middle"},String(l+1)));for(let l=0;l<e;l++)o.push(Y("text",{x:14,y:24+l*56+33,class:"skynum","text-anchor":"middle"},String(l+1)));for(let l=0;l<=i;l++)o.push(Y("path",{d:`M${30+l*56} 24v${e*56}`,class:"skygrid"}));for(let l=0;l<=e;l++)o.push(Y("path",{d:`M30 ${24+l*56}h${i*56}`,class:"skygrid"}));return Y("svg",{viewBox:`0 0 ${i*56+38} ${e*56+32}`,class:"sky"},Y("rect",{x:30,y:24,width:i*56,height:e*56,class:"skyback"}),o,n.length>1&&Y("path",{d:`M${n.map(l=>a(l).join(" ")).join("L")}`,class:"skyroute"}),t.map(l=>{let[c,u]=a(l),d=n.indexOf(l),h=7+l.bright*2;return Y("g",{class:`star ${d>=0?"on":""}`,"data-star":l.id,onclick:s&&(()=>s(l))},s&&Y("rect",{x:c-28,y:u-28,width:56,height:56,fill:"transparent"}),Y("path",{d:`M${c} ${u-h}L${c+h*.28} ${u-h*.28}L${c+h} ${u}L${c+h*.28} ${u+h*.28}L${c} ${u+h}L${c-h*.28} ${u+h*.28}L${c-h} ${u}L${c-h*.28} ${u-h*.28}Z`}),d>=0&&[Y("circle",{cx:c+15,cy:u-15,r:10,class:"skytag"}),Y("text",{x:c+15,y:u-10,"text-anchor":"middle",class:"skytagnum"},String(d+1))],l.name&&Y("text",{x:c,y:u+25,"text-anchor":"middle",class:"starname"},l.name))}))}function Ip({axis:i,v:e}){let s=[];for(let o=-5;o<=5;o++)s.push(Y("path",{d:i==="x"?`M${143+o*26} 14V272`:`M14 ${143+o*26}H272`,class:o?"thin":"axis"}),o!==0&&Y("text",i==="x"?{x:143+o*26,y:268,"text-anchor":"middle",class:"tick"}:{x:20,y:143+o*26+4,class:"tick"},String(Math.abs(o))));let[r,a]=i==="x"?[143+e*26,143]:[143,143-e*26];return Y("svg",{viewBox:"0 0 286 286",class:"cam"},Y("rect",{x:1,y:1,width:284,height:284,rx:10,class:"camback"}),s,yc(r,a,22,null))}function yc(i,e,t,n){let s=n*Math.PI/6;return Y("g",null,Y("circle",{cx:i,cy:e,r:t,fill:"#c9d3dc",stroke:Wa,"stroke-width":t/9}),Y("circle",{cx:i,cy:e,r:t*.62,fill:"#33415c",stroke:Wa,"stroke-width":t/14}),[0,1,2,3].map(r=>Y("path",{d:`M${i} ${e-t*.62}V${e-t*.86}`,stroke:"#6d7a90","stroke-width":t/7,transform:`rotate(${r*90+45} ${i} ${e})`})),n!==null&&Y("path",{d:`M${i+Math.sin(s)*t*.5} ${e-Math.cos(s)*t*.5}L${i+Math.sin(s)*t*1.18} ${e-Math.cos(s)*t*1.18}`,stroke:"#ff3b2f","stroke-width":t/4,"stroke-linecap":"round"}))}function Pp(i){let e=[];for(let t=1;t<=12;t++){let n=t*Math.PI/6;e.push(Y("text",{x:110+Math.sin(n)*94,y:116-Math.cos(n)*94,"text-anchor":"middle",class:"hour"},String(t)))}return Y("svg",{viewBox:"0 0 220 220",class:"portdial"},e,yc(110,110,62,i))}var xy=[0,90,180,270];function Mc({size:i,marks:e=[],start:t,rows:n=[0,i-1],picked:s,onpick:r}){let o=f=>48+f*62,l=o(i-1),c=f=>f>=n[0]&&f<=n[1],u=[];for(let f=0;f<i-1;f++)for(let p=0;p<i-1;p++)(c(f)||c(f+1))&&u.push(Y("rect",{x:o(p)+11,y:o(f)+11,width:40,height:40,rx:3,class:`block b${(f*3+p*5)%4}`}));for(let f=0;f<i;f++)u.push(Y("text",{x:o(f),y:20,"text-anchor":"middle",class:"hour"},String(f+1)),Y("text",{x:14,y:o(f)+6,"text-anchor":"middle",class:c(f)?"hour":"hour gone"},"ABCDE"[f]));let d=o(n[0]),h=o(n[1]);return Y("svg",{viewBox:`0 0 ${l+48} ${l+40}`,class:"city"},Y("rect",{x:28,y:d-20,width:l-8,height:h-d+40,rx:4,class:"ground"}),u,e.map(f=>Y("g",{class:"shop"},Y("circle",{cx:o(f.c),cy:o(f.r),r:6}),Y("text",{x:o(f.c),y:o(f.r)-11,"text-anchor":"middle"},f.label))),t&&Y("path",{d:"M0 -17L12 12L0 5L-12 12Z",class:"thief",transform:`translate(${o(t.c)} ${o(t.r)}) rotate(${xy[t.dir]})`}),r&&Array.from({length:i*i},(f,p)=>{let y=Math.floor(p/i),g=p%i,m=s&&s.r===y&&s.c===g;return Y("g",{class:`crossing ${m?"on":""}`,"data-cell":`${y},${g}`,onclick:()=>r({r:y,c:g})},Y("circle",{cx:o(g),cy:o(y),r:28,fill:"transparent"}),Y("circle",{cx:o(g),cy:o(y),r:m?15:9,class:"dot"}))}),r?null:Y("g",{class:"compass",transform:`translate(${l+34} ${d})`},Y("path",{d:"M0 -14L6 4H-6Z"}),Y("text",{y:20,"text-anchor":"middle"},"N")))}var wr=(i,e)=>`rgb(${[1,3,5].map(t=>Math.max(0,Math.min(255,Math.round(parseInt(i.slice(t,t+2),16)*e)))).join(",")})`;function Sc(i,e={}){return Y("svg",{viewBox:"0 0 60 50",class:"rock","aria-hidden":"true",...e},Lp(i))}var Lp=i=>[Y("path",{d:"M6 34L14 12L32 4L50 14L56 34L42 47H16Z",fill:i}),Y("path",{d:"M14 12L32 4L30 20Z",fill:wr(i,1.25)}),Y("path",{d:"M32 4L50 14L30 20Z",fill:wr(i,1.1)}),Y("path",{d:"M50 14L56 34L38 32L30 20Z",fill:wr(i,.86)}),Y("path",{d:"M56 34L42 47L38 32Z",fill:wr(i,.68)}),Y("path",{d:"M38 32L42 47H16L20 33Z",fill:wr(i,.76)}),Y("path",{d:"M6 34L14 12L30 20L20 33Z",fill:wr(i,.98)}),Y("path",{d:"M6 34L14 12L32 4L50 14L56 34L42 47H16Z",fill:"none",stroke:Wa,"stroke-width":1.6})],vy={coal:"#33343c",iron:"#8b8f99",copper:"#c9743e",silver:"#dfe4ea",gold:"#f0bd2e"},Ch=(i,e,t,n)=>Y("g",{transform:`translate(${e} ${t}) scale(${n/60})`},Lp(vy[i]));function Dp({left:i,right:e,kg:t}){let n=[...e.flatMap(a=>Array(a.count).fill(a.ore)),...t?["kg"]:[]],s=34,r=236-n.length*s/2;return Y("svg",{viewBox:"0 0 330 132",class:"balance"},Y("path",{d:"M165 22V112M130 118H200",class:"beam"}),Y("path",{d:"M86 34H244",class:"beam"}),Y("circle",{cx:165,cy:34,r:7,class:"pin"}),[86,244].map(a=>[Y("path",{d:`M${a} 34L${a-40} 88M${a} 34L${a+40} 88`,class:"string"}),Y("path",{d:`M${a-62} 88H${a+62}Q${a+50} 104 ${a} 104T${a-62} 88Z`,class:"pan"})]),Ch(i,64,50,46),n.map((a,o)=>a==="kg"?Y("g",null,Y("path",{d:`M${r+o*s+13} 58h12v7h7l4 23h-34l4 -23h7Z`,class:"weight"}),Y("text",{x:r+o*s+19,y:84,"text-anchor":"middle",class:"kg"},String(t))):Ch(a,r+o*s,58,36)))}function Np(i){let e=i.flatMap(t=>Array(t.count).fill(t.ore));return Y("svg",{viewBox:"0 0 250 120",class:"wagon"},e.map((t,n)=>Ch(t,34+n%3*58+(n>2?24:0),n>2?4:28,60)),Y("path",{d:"M18 58H232L214 100H36Z",class:"tub"}),Y("path",{d:"M14 54H236V63H14Z",class:"rim"}),[70,180].map(t=>[Y("circle",{cx:t,cy:104,r:13,class:"wheel"}),Y("circle",{cx:t,cy:104,r:4,class:"hub"})]))}var yy={soil:"#7a5a3a",sand:"#d9b878",shale:"#7c8a94",lime:"#d8d4c2",coal:"#2b2b30",basalt:"#4a4f5a",granite:"#b98d86"};function Xa(i,e,t,n,s){let r=[],a=(o,l,c=1.6)=>r.push(Y("path",{d:o,stroke:l,"stroke-width":c,fill:"none","stroke-linecap":"round"}));for(let o=0;o*12+7<s;o++){let l=t+7+o*12;for(let c=0;c*16+8<n-4;c++){let u=e+8+c*16+(o%2?6:0);u>e+n-7||(i==="soil"&&a(`M${u} ${l}l3 -3`,"#4e3822",2.4),i==="sand"&&a(`M${u} ${l}h.1M${u+7} ${l+4}h.1`,"#8d6c34",2.6),i==="shale"&&a(`M${u-3} ${l}h10`,"#48535c"),i==="lime"&&a(`M${u-6} ${l+5}h16v-11`,"#8f8a72",1.3),i==="coal"&&a(`M${u} ${l}l4 2`,"#6b6b78",1.4),i==="basalt"&&a(`M${u} ${l-5}v11`,"#23262e",2),i==="granite"&&a(`M${u-3} ${l}h6M${u} ${l-3}v6`,"#6d4a45"))}}return Y("g",null,Y("rect",{x:e,y:t,width:n,height:s,fill:yy[i]}),r,Y("rect",{x:e,y:t,width:n,height:s,fill:"none",stroke:Wa,"stroke-width":2}))}var Up=i=>Y("svg",{viewBox:"0 0 72 34",class:"swatch","aria-hidden":"true"},Xa(i,1,1,70,32)),My={ruby:["#e2304a","M18 6H42L54 20V34L42 48H18L6 34V20Z","M20 16H40L46 24V31L40 39H20L14 31V24Z"],sapphire:["#2f62d8","M30 4C48 4 55 15 55 27S48 50 30 50S5 39 5 27S12 4 30 4Z","M30 15C41 15 45 21 45 27S41 39 30 39S15 33 15 27S19 15 30 15Z"],emerald:["#1fa567","M12 5H48L54 12V42L48 49H12L6 42V12Z","M19 14H41L45 18V36L41 40H19L15 36V18Z"],topaz:["#f0b323","M30 3C38 14 52 24 52 35C52 45 42 51 30 51S8 45 8 35C8 24 22 14 30 3Z","M30 19C35 25 42 30 42 36C42 41 37 43 30 43S18 41 18 36C18 30 25 25 30 19Z"],amethyst:["#8c4bd0","M30 3L54 16V38L30 51L6 38V16Z","M30 14L44 21.5V32.500L30 40L16 32.500V21.5Z"],diamond:["#cfeaf5","M14 9H46L57 22L30 50L3 22Z","M20 9L16 22L30 50L44 22L40 9M3 22H57"]};function Ih(i){let[e,t,n]=My[i];return Y("svg",{viewBox:"0 0 60 54",class:"gem","aria-hidden":"true"},Y("path",{d:t,fill:e}),Y("path",{d:n,fill:i==="diamond"?"none":"rgba(255,255,255,.28)",stroke:i==="diamond"?"#7fb3c8":"rgba(255,255,255,.5)","stroke-width":1.6}),Y("path",{d:t,fill:"none",stroke:Wa,"stroke-width":2,"stroke-linejoin":"round"}))}function Fp(i){let e=t=>46+t*76;return Y("svg",{viewBox:"0 0 370 130",class:"track"},Y("path",{d:"M8 65H352",class:"bed"}),i.map((t,n)=>Y("g",null,Y("path",{d:`M${e(n)} 65C${e(n)+22} 65 ${e(n)+24} 22 ${e(n)+50} 22`,class:t==="L"?"rail on":"rail"}),Y("path",{d:`M${e(n)} 65C${e(n)+22} 65 ${e(n)+24} 108 ${e(n)+50} 108`,class:t==="R"?"rail on":"rail"}),Y("circle",{cx:e(n),cy:65,r:12,class:"node"}),Y("text",{x:e(n),y:71,"text-anchor":"middle",class:"nodenum"},String(n+1)))))}var Ph=i=>Y("svg",{viewBox:`0 0 ${i*26} 28`,class:"bells",style:`width:${i*26}px`,"aria-hidden":"true"},Array.from({length:i},(e,t)=>Y("path",{d:`M${t*26+13} 3C${t*26+21} 4 ${t*26+20} 15 ${t*26+24} 20H${t*26+2}C${t*26+6} 15 ${t*26+5} 4 ${t*26+13} 3ZM${t*26+10} 22h6l-3 4Z`,class:"bell"})));var Bp=i=>Ce(ed.find(e=>e.id===i)),Lh=i=>_("span",{class:"bulb"},_("i",{style:`background:${_c[i]}`}),_("b",null,Bp(i)));function Sy(i,e,t=300,n=26,s=130){let r=`M0 ${s}`,a=160;for(let o=0;o<=a;o++){let l=o/a*t,c=s-Math.sin(o/a*Math.PI*2*e)*i*n;r+=`L${l.toFixed(1)} ${c.toFixed(1)}`}return r}function Dh(i,e,t){let n=[];for(let s=-4;s<=4;s++)n.push(Y("path",{d:`M0 ${130+s*26}H300`,class:s?"thin":"axis"}),s?Y("text",{x:4,y:130-s*26-3,class:"tick"},String(Math.abs(s))):null);for(let s=0;s<=300;s+=30)n.push(Y("path",{d:`M${s} 14V246`,class:"thin"}));return Y("svg",{viewBox:"0 0 300 260",class:"scope",role:"img","aria-label":t||""},n,Y("path",{d:Sy(i,e),class:"trace"}))}function Nh(i){let e=[];for(let n=0;n<60;n++){let s=n*Math.PI/30,r=n%5?86:78;e.push(Y("path",{d:`M${100+Math.sin(s)*r} ${100-Math.cos(s)*r}L${100+Math.sin(s)*90} ${100-Math.cos(s)*90}`,class:n%5?"thin":"axis"}))}for(let n=1;n<=12;n++){let s=n*Math.PI/6;e.push(Y("text",{x:100+Math.sin(s)*65,y:106-Math.cos(s)*65,"text-anchor":"middle",class:"hour"},String(n)))}let t=(n,s,r)=>Y("path",{d:`M100 ${100+s*.18}V${100-s}`,class:r,transform:`rotate(${n} 100 100)`});return Y("svg",{viewBox:"0 0 200 200",class:"clock"},Y("circle",{cx:100,cy:100,r:95,class:"face"}),e,t(i/2,44,"hand short"),t(i%60*6,70,"hand long"),Y("circle",{cx:100,cy:100,r:5,class:"pin"}))}function by({id:i,v:e}){let[t,n,s,r]=e,a=Number(i),o=["#e8b894","#c98d64","#f0c9a8","#a56a45","#dba57e","#8c5a3c"][a%6],l=["#3b2a22","#6b4a2c","#23232b","#8d8a86","#523026","#2b2b2b"][a*5%6],c=["#394073","#5b6b52","#70405a","#49606e","#7a5a3a","#4a4a55"][a*7%6],u=[Y("rect",{width:120,height:140,fill:"#bccbb9"}),[30,55,80,105].map(h=>Y("path",{d:`M0 ${h}H120`,stroke:"#a3b5a0"})),Y("path",{d:"M12 140C14 108 38 102 60 102S106 108 108 140Z",fill:c}),Y("rect",{x:50,y:86,width:20,height:22,fill:o}),Y("ellipse",{cx:60,cy:66,rx:25,ry:31,fill:o}),Y("path",{d:"M35 62C32 34 46 28 60 28S88 34 85 62C82 46 74 42 60 42S38 46 35 62Z",fill:l}),s===2&&Y("path",{d:"M35 68C36 104 50 108 60 108S84 104 85 68C80 80 74 80 60 80S40 80 35 68Z",fill:l}),Y("path",{d:s===2?"M52 88H68":"M51 85Q60 90 69 85",stroke:"#7d3b34","stroke-width":3,fill:"none","stroke-linecap":"round"}),s===1&&Y("path",{d:"M60 77C54 73 46 76 42 82C50 84 56 83 60 80C64 83 70 84 78 82C74 76 66 73 60 77Z",fill:l}),Y("path",{d:"M60 62V74",stroke:"rgba(0,0,0,.25)","stroke-width":3,"stroke-linecap":"round"}),Y("circle",{cx:50,cy:62,r:2.6,fill:"#1f2247"}),Y("circle",{cx:70,cy:62,r:2.6,fill:"#1f2247"}),n===1&&[50,70].map(h=>Y("circle",{cx:h,cy:62,r:8.5,fill:"rgba(255,255,255,.35)",stroke:"#1f2247","stroke-width":2.6})),n===2&&[41,62].map(h=>Y("rect",{x:h,y:55,width:17,height:13,fill:"rgba(255,255,255,.35)",stroke:"#1f2247","stroke-width":2.8})),n>0&&Y("path",{d:"M58 61H62",stroke:"#1f2247","stroke-width":2.6}),t===1&&[Y("path",{d:"M24 42Q60 32 96 42Q60 50 24 42Z",fill:"#2a2438"}),Y("path",{d:"M38 40C38 14 46 12 60 14S82 14 82 40Q60 34 38 40Z",fill:"#2a2438"}),Y("path",{d:"M38 38Q60 32 82 38V32Q60 26 38 32Z",fill:"#b98a45"})],t===2&&[Y("path",{d:"M33 46C32 18 46 12 60 12S88 18 87 46Z",fill:"#b8433c"}),Y("rect",{x:31,y:40,width:58,height:10,rx:4,fill:"#e2e6d4"}),Y("circle",{cx:60,cy:11,r:6,fill:"#e2e6d4"})],r===0&&Y("path",{d:"M54 106H66L63 114L68 136L60 140L52 136L57 114Z",fill:"#a8322c"}),r===1&&Y("path",{d:"M60 113L44 105V121ZM60 113L76 105V121Z",fill:"#1f2247",stroke:"#e2e6d4","stroke-width":1.5}),r===2&&[Y("path",{d:"M34 100Q60 116 86 100V113Q60 128 34 113Z",fill:"#d99a2b"}),Y("path",{d:"M70 114L82 111L86 140H72Z",fill:"#c48720"})]],d=td.map((h,f)=>Ce({zh:h.values[e[f]][0],en:h.values[e[f]][1]})).join(", ");return _("figure",{class:"mug"},Y("svg",{viewBox:"0 0 120 140",role:"img","aria-label":d},u),_("figcaption",null,i))}function wy({size:i,kind:e,walls:t,rows:n}){let r=[];for(let o=0;o<i;o++){for(let l=0;l<i;l++){let c=o>=n[0]&&o<=n[1];r.push(Y("rect",{x:26+l*50,y:26+o*50,width:50,height:50,class:c?"cell":"cell torn"}))}r.push(Y("text",{x:13,y:26+o*50+31,"text-anchor":"middle",class:"hour"},"ABCDE"[o]),Y("text",{x:26+o*50+25,y:19,"text-anchor":"middle",class:"hour"},String(o+1)))}let a=t.map(([o,l])=>Y("path",{d:e==="v"?`M${26+(l+1)*50} ${26+o*50}v50`:`M${26+l*50} ${26+(o+1)*50}h50`,class:"wall"}));return Y("svg",{viewBox:`0 0 ${i*50+36} ${i*50+36}`,class:"maze"},r,a)}var Op=i=>_("span",{class:"morse"},[...i].map(e=>_("i",{class:e==="\xB7"?"dot-s":"dash"}))),kp=i=>_("ul",{class:"notes"},i.map(e=>_("li",null,Ce(e))));function Ty({r:i,books:e}){return Y("svg",{viewBox:`0 0 ${e.length*52+26} 150`,class:"books"},Y("rect",{x:0,y:0,width:e.length*52+26,height:150,class:"case"}),e.map((n,s)=>{let r=14+n.tall*5,a=13+s*52,o=n.color==="white"||n.color==="yellow";return Y("g",null,Y("rect",{x:a+2,y:r,width:47,height:132-r,rx:3,fill:_c[n.color]}),Y("path",{d:`M${a+2} ${r+13}h47M${a+2} ${r+19}h47`,class:o?"band ink":"band"}),Y("rect",{x:a+6,y:84,width:39,height:24,class:"label"}),Y("text",{x:a+52/2-.5,y:102,"text-anchor":"middle",class:"spine"},n.code))}),Y("rect",{x:0,y:132,width:e.length*52+26,height:18,class:"plank"}),Y("text",{x:13,y:146,class:"plankname"},P(["shelfTop","shelfMid","shelfLow"][i])))}var Ey={white:"#f7f7f2",black:"#222228",rust:"#a2482f",gold:"#e2b21f",lead:"#7f8894",green:"#8fd0a4",dark:"#39483a",blue:"#7db4ea"},zp=i=>Y("svg",{viewBox:"0 0 90 34",class:"streak","aria-hidden":"true"},Y("rect",{x:1,y:1,width:88,height:32,rx:4,fill:"#e9ebf2",stroke:"#1b1e3c","stroke-width":1.5}),Y("path",{d:"M12 22C28 10 52 26 78 12",stroke:Ey[i],"stroke-width":8,"stroke-linecap":"round",fill:"none"})),Hp=i=>Y("svg",{viewBox:"0 0 40 36",class:"magnet","aria-hidden":"true"},Y("path",{d:"M8 5V18A12 12 0 0 0 32 18V5",stroke:"#d5402f","stroke-width":8,fill:"none"}),Y("path",{d:"M8 3v6M32 3v6",stroke:"#e9ebf2","stroke-width":8}),i?null:Y("path",{d:"M4 34L36 2",stroke:"#1b1e3c","stroke-width":4})),Ay={streak:({v:i,l:e})=>[zp(i),_("span",null,Ce(e))],hard:({l:i})=>[_("span",null,Ce(i))],shine:({l:i})=>[_("span",null,Ce(i))],magnet:({v:i,l:e})=>[Hp(i),_("span",null,Ce(e))]},Ry=i=>typeof i=="string"?_("em",null,i):_("b",{class:"gas"},i.gas),Cy=({title:i,head:e,lines:t,art:n})=>_("section",null,_("h3",null,Ce(i)),e&&n?.k!=="board"?_("p",{class:"small"},Ce(e)):null,n?Gp[n.k](n):kp(t)),Gp={plate:({items:i})=>_("div",{class:"plate"},i.map(e=>_("span",null,e))),table:({rows:i})=>_("div",{class:"pairs"},i.map(([e,t])=>_("div",null,_("span",{class:"sym"},e),_("b",null,t)))),lamps:({items:i})=>_("div",{class:"lamps"},i.map(Lh)),colorfacts:({rows:i})=>_("div",{class:"facts"},i.map(e=>_("div",null,Lh(e.c),_("em",null,"="),e.ref?[Lh(e.ref),_("em",null,`${e.d<0?"\u2212":"+"} ${Math.abs(e.d)}`)]:_("em",null,String(e.v))))),tiles:({text:i,list:e,note:t})=>_("div",null,_("div",{class:"tiles"},(e||[...i]).map(n=>_("span",null,n))),t?_("p",{class:"small"},Ce(t)):null),big:({rows:i})=>_("div",{class:"bigtext"},i.map(e=>_("p",null,Ce(e)))),alphabet:({note:i})=>_("div",null,_("div",{class:"tiles tight"},[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(e=>_("span",null,e))),_("p",{class:"small"},Ce(i))),switchmap:({target:i,rows:e})=>_("div",null,i&&_("div",{class:"goal"},_("p",null,P("lampGoal")),_("div",{class:"lampline"},[1,2,3,4,5].map(t=>_("i",{class:i.includes(t)?"on":""},String(t)))),_("p",{class:"small"},P("lampStart"))),e.map(t=>_("div",{class:"swrow"},_("b",null,t.sw),_("span",null,P("flips")),_("div",{class:"lampline"},[1,2,3,4,5].map(n=>_("i",{class:t.lamps.includes(n)?"hit":""},t.lamps.includes(n)?String(n):"")))))),morse:({code:i})=>_("div",null,_("div",{class:"tape"},i.map(Op)),_("button",{onclick:()=>Qe.play("morse",i)},P("playSignal"))),codes:({rows:i})=>_("div",{class:"pairs codes"},i.map(([e,t])=>_("div",null,_("b",null,e),Op(t)))),board:({rows:i})=>_("table",{class:"board"},_("tr",null,_("th"),[1,2,3,4,5].map(e=>_("th",null,String(e)))),i.map(e=>_("tr",null,_("th",null,e.r),e.cells.map(t=>_("td",null,t))))),formula:({rows:i})=>_("ol",{class:"formula"},i.map(e=>_("li",{value:e.n,"data-n":e.n},e.s))),wires:({items:i})=>Y("svg",{viewBox:"0 0 320 210",class:"wiring"},Y("rect",{x:2,y:2,width:316,height:206,rx:6,class:"boxback"}),i.map((e,t)=>{if(!e)return null;let n=28+t*38,s=`M44 ${n}C110 ${n+(t%2?22:-18)} 190 ${n+(t%2?-20:20)} 224 ${n}`;return[Y("path",{d:s,stroke:"#0d0f22","stroke-width":13,fill:"none"}),Y("path",{d:s,stroke:_c[e],"stroke-width":8,fill:"none"}),Y("text",{x:24,y:n+7,"text-anchor":"middle",class:"wnum"},String(t+1)),Y("text",{x:238,y:n+7,class:"wname"},Bp(e))]})),files:({people:i})=>_("div",{class:"files"},i.map(e=>_("div",null,_("b",null,Ce(e.name)),_("dl",null,e.facts.map(([t,n])=>[_("dt",null,Ce(t)),_("dd",null,Ce(n))]))))),faces:({faces:i})=>_("div",{class:"mugs"},i.map(by)),maze:wy,wave:({h:i,p:e})=>Dh(i,e),clock:({m:i})=>_("div",{class:"photo"},Nh(i)),punch:({holes:i,rows:e})=>_("table",{class:"board punch"},_("tr",null,_("th"),[1,2,3,4].map(t=>_("th",null,String(t)))),e.map(t=>_("tr",null,_("th",null,"ABCD"[t]),[0,1,2,3].map(n=>_("td",{class:i.includes(t*4+n)?"hole":""}))))),stack:({parts:i})=>_("div",{class:"parts"},i.map(Cy)),shelf:({shelves:i})=>_("div",{class:"shelves"},i.map(Ty)),cards:({rows:i,look:e})=>_("div",{class:`cards ${e}`},i.map(t=>_("div",null,_("b",null,Ce(t.top)),t.items.length?_("ul",null,t.items.map(n=>_("li",null,Ce(n)))):_("p",null,P("nobody"))))),planets:({rows:i})=>_("div",{class:"planets"},i.map(e=>_("figure",null,xc(e.id),_("figcaption",null,Ce(e.name))))),stars:({cols:i,rows:e,sky:t})=>vc({cols:i,rows:e,sky:t.map(n=>({...n,name:n.name&&Ce(n.name)}))}),gas:({rows:i})=>_("div",{class:"facts"},i.map(e=>_("div",null,e.map(Ry)))),camera:Ip,port:({hour:i})=>Pp(i),streets:i=>Mc({...i,marks:i.marks.map(e=>({...e,label:Ce(e.name).replace(/^the /,"")}))}),samples:({rows:i})=>_("div",{class:"samples"},i.map(e=>_("div",null,_("b",null,P("sample",{n:e.id})),_("ul",null,e.tests.map(t=>_("li",null,Ay[t.k](t))))))),minerals:({rows:i})=>_("div",{class:"minerals"},i.map(e=>_("div",null,Sc(e.color),_("div",null,_("b",null,Ce(e)),_("p",null,P("hardness",{n:e.hard})," \xB7 ",Ce(e.shine)),_("p",{class:"line"},zp(e.streak.id),_("span",null,Ce(e.streak))),_("p",{class:"line"},Hp(e.magnet),_("span",null,Ce(e.pull))))))),scales:({rows:i})=>_("div",{class:"scales"},i.map(e=>e.wagon?_("figure",null,_("figcaption",null,P("wagon",{n:e.wagon})),Np(e.load)):_("figure",null,Dp(e),_("figcaption",{class:"keys-ore"},[e.left,...e.right.map(t=>t.ore)].map(t=>_("span",{class:`ore-${t}`},P(`ore_${t}`))))))),strata:({layers:i})=>Y("svg",{viewBox:`0 0 300 ${i.length*46+8}`,class:"column"},i.map((e,t)=>[Xa(e.id,10,4+t*46,130,46),Y("text",{x:156,y:33+t*46,class:"wname"},Ce(e))])),layers:({rows:i})=>_("div",{class:"pairs layers"},i.map(e=>_("div",null,Up(e.id),_("span",null,Ce(e)),_("b",null,P("metres",{n:e.m}))))),ticket:({rows:i})=>_("dl",{class:"ticket"},i.map(e=>[_("dt",null,Ce(e.tag)),_("dd",null,Ce(e.v))])),bells:({rings:i})=>_("div",null,_("ol",{class:"rings"},i.map(e=>_("li",null,Ph(e)))),_("button",{onclick:()=>Qe.play("bells",i)},P("playSignal"))),bellcode:({rows:i})=>_("div",{class:"facts"},i.map(e=>_("div",null,Ph(e.r),_("em",null,"="),_("span",null,`${e.m>0?"\u2193":"\u2191"} ${Ce(e.say)}`))))};function bc(i){let e=i.art?Gp[i.art.k](i.art):kp(i.lines);return _("div",{class:"sheet","data-art":i.art?.k||"lines"},i.head&&i.art?.k!=="board"?_("p",{class:"sheethead"},Ce(i.head)):null,e,i.art?_("p",{class:"sr"},Ce(i.body)):null)}function Vp(i){let e=_("canvas",{width:960,height:420,class:"scramble","aria-hidden":"true"}),t=e.getContext("2d");t.fillStyle="#dbe5d5",t.fillRect(0,0,960,420),t.globalCompositeOperation="multiply";let n="\u25B3\u25A1\u25CB\u25C7\u2606\u271A\u263EABCDEFGHKMNRSTXZ0123456789\u53E3\u65E5\u76EE\u7530\u4E2D\u56DE\u4E95\u4E94\u738B",s=[["#ff8d80",210],["#7fdcea",210],["#ffd97a",140],[i,150]];for(let[r,a]of s){t.fillStyle=r;for(let o=0;o<a;o++)t.save(),t.translate(Math.random()*960,30+Math.floor(Math.random()*7)*60+Math.random()*12),t.rotate((Math.random()-.5)*.5),t.font=`700 ${34+Math.random()*26}px system-ui, sans-serif`,t.fillText(n[Math.floor(Math.random()*n.length)],-20,14),t.restore()}return e}var nn=()=>Qe.play("dial");function Wp({kind:i,length:e}){let t=Array(e).fill(""),n=0,s=_("div",{class:"cells"}),r=()=>s.replaceChildren(...t.map((u,d)=>_("button",{class:"cell",type:"button","aria-current":d===n?"true":null,onclick:()=>{n=d,r()}},u||" "))),a=u=>{nn(),t[n]=u,n=Math.min(e-1,n+1),r()},o=()=>{nn(),t[n]||(n=Math.max(0,n-1)),t[n]="",r()},l=i==="digits"?[..."1234567890"]:[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];r();let c=i==="digits"?/^[0-9]$/:/^[a-z]$/i;return{el:_("div",null,s,_("div",{class:`keys ${i}`},l.map(u=>_("button",{type:"button",onclick:()=>a(u)},u)),_("button",{type:"button",class:"del","aria-label":P("erase"),onclick:o},"\u232B"))),read:()=>t.join(""),full:()=>t.every(Boolean),key(u){if(c.test(u.key)&&!u.ctrlKey&&!u.metaKey)a(u.key.toUpperCase());else if(u.key==="Backspace")o();else if(u.key==="ArrowLeft")n=Math.max(0,n-1),r();else if(u.key==="ArrowRight")n=Math.min(e-1,n+1),r();else return!1;return!0}}}function Iy(){let i=[0,0,0,0,0];return{el:_("div",{class:"switches"},i.map((e,t)=>_("button",{type:"button",class:"switch","aria-pressed":"false",onclick:n=>{nn(),i[t]^=1,n.currentTarget.setAttribute("aria-pressed",String(!!i[t]))}},_("i"),_("b",null,"ABCDE"[t])))),read:()=>i.join(""),full:()=>i.some(Boolean)}}function Py({items:i,look:e}){let t=o=>e==="planets"?[xc(o.id),_("span",null,Ce(o))]:Ce(o),n=[],s=_("ol",{class:"slots"}),r=_("div",{class:"row wrap"}),a=()=>{s.replaceChildren(...i.map((o,l)=>_("li",null,n[l]?_("button",{type:"button",onclick:()=>{nn(),n.splice(l,1),a()}},t(n[l])):_("span",null," ")))),r.replaceChildren(...i.filter(o=>!n.includes(o)).map(o=>_("button",{type:"button",onclick:()=>{nn(),n.push(o),a()}},t(o))))};return a(),{el:_("div",{class:e||null},s,r),read:()=>n.map(o=>o.id).join(","),full:()=>n.length===i.length}}function Ly({options:i,look:e}){let t="",n=_("div",{class:`choices ${e||""}`},i.map((s,r)=>_("button",{type:"button","aria-pressed":"false",onclick:a=>{nn(),t=s.id,[...n.children].forEach(o=>o.setAttribute("aria-pressed",String(o===a.currentTarget)))}},e==="wires"?[_("span",{class:"wire",style:`--bend:${r%2?1:-1}`}),_("b",null,Ce(s))]:e==="numbers"?_("b",null,s.id):Ce(s))));return{el:n,read:()=>t,full:()=>!!t}}function qa(i,e,t){return _("div",{class:"stepper"},_("span",null,i),_("button",{type:"button","aria-label":`${i} \u2212`,onclick:()=>{nn(),t(-1)}},"\u2212"),_("button",{type:"button","aria-label":`${i} +`,onclick:()=>{nn(),t(1)}},"+"))}function Dy({channels:i=2}){let e=Array.from({length:i},()=>({h:1,p:1})),t=(s,r)=>Math.max(1,Math.min(r,s));return{el:_("div",{class:"tuner"},e.map((s,r)=>{let a=_("div"),o=()=>a.replaceChildren(Dh(s.h,s.p));return o(),_("div",null,_("h3",null,P("channel",{n:"ABC"[r]})),a,qa(P("peakHeight"),()=>s.h,l=>{s.h=t(s.h+l,4),o()}),qa(P("peakCount"),()=>s.p,l=>{s.p=t(s.p+l,6),o()}))})),read:()=>e.map(s=>`${s.h}${s.p}`).join(""),full:()=>!0}}function Ny(){let i=0,e=_("div",{class:"clockset"}),t=()=>e.replaceChildren(Nh(i),_("output",null,`${Math.floor(i/60)||12}:${String(i%60).padStart(2,"0")}`)),n=s=>{i=(i+s+720)%720,t()};return t(),{el:_("div",null,e,qa(P("hourHand"),null,s=>n(s*60)),qa(P("minuteHand"),null,s=>n(s*5))),read:()=>String(i),full:()=>!0}}function Uy(){let i=Array(16).fill(0),e=t=>_("td",null,_("button",{type:"button","aria-pressed":"false","aria-label":"ABCD"[Math.floor(t/4)]+(t%4+1),onclick:n=>{nn(),i[t]^=1,n.currentTarget.setAttribute("aria-pressed",String(!!i[t]))}}));return{el:_("table",{class:"board punch input"},_("tr",null,_("th"),[1,2,3,4].map(t=>_("th",null,String(t)))),[0,1,2,3].map(t=>_("tr",null,_("th",null,"ABCD"[t]),[0,1,2,3].map(n=>e(t*4+n))))),read:()=>i.join(""),full:()=>i.some(Boolean)}}function Fy({size:i,start:e,exit:t}){let n="",r={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]},a=()=>{let h=[e];for(let f of n)h.push([h.at(-1)[0]+r[f][0],h.at(-1)[1]+r[f][1]]);return h},o=([h,f])=>`${26+f*50+25} ${26+h*50+25}`,l=_("div");function c(){let h=[];for(let g=0;g<i;g++){for(let m=0;m<i;m++)h.push(Y("rect",{x:26+m*50,y:26+g*50,width:50,height:50,class:"cell"}));h.push(Y("text",{x:13,y:26+g*50+31,"text-anchor":"middle",class:"hour"},"ABCDE"[g]),Y("text",{x:26+g*50+25,y:19,"text-anchor":"middle",class:"hour"},String(g+1)))}let f=a(),[p,y]=t;l.replaceChildren(Y("svg",{viewBox:`0 0 ${i*50+36} ${i*50+36}`,class:"maze input"},h,Y("rect",{x:26+y*50+7,y:26+p*50+7,width:36,height:36,class:"exit"}),Y("text",{x:26+y*50+25,y:26+p*50+31,"text-anchor":"middle",class:"exitlabel"},"EXIT"),Y("path",{d:`M${f.map(o).join("L")}`,class:"trail"}),Y("circle",{cx:o(e).split(" ")[0],cy:o(e).split(" ")[1],r:6,class:"pin"}),Y("circle",{cx:o(f.at(-1)).split(" ")[0],cy:o(f.at(-1)).split(" ")[1],r:12,class:"token"})))}let u=h=>{let[f,p]=a().at(-1),y=[f+r[h][0],p+r[h][1]];y[0]<0||y[1]<0||y[0]>=i||y[1]>=i||n.length>=40||(nn(),n={U:"D",D:"U",L:"R",R:"L"}[n.at(-1)]===h?n.slice(0,-1):n+h,c())};c();let d=(h,f,p)=>_("button",{type:"button",class:`go-${h}`,"aria-label":p,onclick:()=>u(h)},f);return{el:_("div",null,l,_("div",{class:"pad"},d("U","\u25B2","up"),d("L","\u25C0","left"),d("R","\u25B6","right"),d("D","\u25BC","down"))),read:()=>n,full:()=>a().at(-1).join()===t.join(),key(h){let f={ArrowUp:"U",ArrowDown:"D",ArrowLeft:"L",ArrowRight:"R",w:"U",s:"D",a:"L",d:"R"}[h.key];return f?(u(f),!0):!1}}}function Oy({cols:i,rows:e,sky:t,length:n}){let s=[],r=_("div"),a=_("p",{class:"small"});function o(){r.replaceChildren(vc({cols:i,rows:e,sky:t,route:s,onpick:l})),a.textContent=P("picked",{n:s.length,total:n})}function l(c){let u=s.indexOf(c);u<0&&s.length===n||(nn(),s=u<0?[...s,c]:s.slice(0,u),o())}return o(),{el:_("div",null,r,a),read:()=>s.map(c=>c.id).join(","),full:()=>s.length===n}}function By({items:i,max:e}){let t=i.map(()=>0);return{el:_("div",{class:"valves"},i.map((s,r)=>{let a=_("i"),o=_("output",null,"0"),l=c=>{t[r]=Math.max(0,Math.min(e,t[r]+c)),a.style.height=`${t[r]/e*100}%`,o.textContent=String(t[r])};return _("div",null,_("b",null,s.id),_("small",null,Ce(s)),_("div",{class:"tank"},a,o),qa(Ce(s),null,l))})),read:()=>t.join(""),full:()=>!0}}function ky({max:i}){let e=0,t=0,n=12,s=_("div",{class:"dockview"}),r=_("output"),a=u=>Math.max(-i,Math.min(i,u));function o(){let h=[];for(let y=-i;y<=i;y++)h.push(Y("path",{d:`M${143+y*24} 18V268M18 ${143+y*24}H268`,class:y?"thin":"axis"}));s.replaceChildren(Y("svg",{viewBox:"0 0 286 286",class:"cam"},Y("rect",{x:1,y:1,width:284,height:284,rx:10,class:"camback"}),h,yc(143+e*24,143-t*24,24,n)));let f=e?P(e>0?"toRight":"toLeft",{n:Math.abs(e)}):P("centred"),p=t?P(t>0?"toTop":"toBottom",{n:Math.abs(t)}):P("level");r.textContent=`${f} \xB7 ${p} \xB7 ${P("oclock",{n})}`}o();let l=(u,d,h=0)=>{nn(),e=a(e+u),t=a(t+d),n=(n+h+11)%12+1,o()},c=(u,d,h,f)=>_("button",{type:"button",class:u,"aria-label":h,onclick:f},d);return{el:_("div",{class:"docker"},s,r,_("div",{class:"row"},_("div",{class:"pad"},c("go-U","\u25B2","up",()=>l(0,1)),c("go-L","\u25C0","left",()=>l(-1,0)),c("go-R","\u25B6","right",()=>l(1,0)),c("go-D","\u25BC","down",()=>l(0,-1))),_("div",{class:"spin"},c("spin-l","\u27F2",P("turnLeft"),()=>l(0,0,-1)),c("spin-r","\u27F3",P("turnRight"),()=>l(0,0,1))))),read:()=>`${e},${t},${n}`,full:()=>!0,key(u){let d={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0],q:[0,0,-1],e:[0,0,1]}[u.key];return d?(l(...d),!0):!1}}}function zy({size:i}){let e=null,t=_("div"),n=()=>t.replaceChildren(Mc({size:i,picked:e,onpick:s=>{nn(),e=s,n()}}));return n(),{el:t,read:()=>e?`${e.r},${e.c}`:"",full:()=>!!e}}function Hy({rows:i,options:e}){let t=i.map(()=>-1);return{el:_("div",{class:"trays"},i.map((s,r)=>{let a=_("div",{class:"specimen"}),o=()=>{let c=e[t[r]];a.replaceChildren(c?Sc(c.color):_("i",null,"?"),_("b",null,c?Ce(c):P("chooseOre")))},l=c=>{nn(),t[r]=t[r]<0?c>0?0:e.length-1:(t[r]+c+e.length)%e.length,o()};return o(),_("div",null,_("h3",null,Ce(s)),_("div",{class:"row"},_("button",{type:"button","aria-label":P("previous"),onclick:()=>l(-1)},"\u25C0"),a,_("button",{type:"button","aria-label":P("following"),onclick:()=>l(1)},"\u25B6")))})),read:()=>t.map(s=>e[s]?.id).join(","),full:()=>t.every(s=>s>=0)}}function Gy({max:i}){let e=0,t=_("div",{class:"shaft"}),n=()=>{let a=24+e/i*214,o=[];for(let l=0;l<=i;l+=10)o.push(Y("path",{d:`M112 ${24+l/i*214}h10`,class:"axis"}),Y("text",{x:128,y:28+l/i*214,class:"tick"},`${l} m`));t.replaceChildren(Y("svg",{viewBox:"0 0 240 262",class:"drill"},Y("rect",{x:8,y:24,width:104,height:230,class:"earth"}),Xa("soil",8,24,104,18),Y("rect",{x:48,y:24,width:24,height:a-24,class:"hole"}),Y("path",{d:`M60 2V${a-4}`,class:"rod"}),Y("path",{d:`M50 ${a-8}H70L60 ${a+12}Z`,class:"bit"}),o),_("output",null,P("metres",{n:e})))},s=a=>{nn(),e=Math.max(0,Math.min(i,e+a)),n()};n();let r=a=>_("button",{type:"button",onclick:()=>s(a)},a>0?`+${a}`:`\u2212${-a}`);return{el:_("div",null,t,_("div",{class:"row centre"},r(-10),r(-1),r(1),r(10))),read:()=>String(e),full:()=>e>0,key(a){let o={ArrowDown:1,ArrowUp:-1,PageDown:10,PageUp:-10}[a.key];return o?(s(o),!0):!1}}}function Vy({length:i}){let e=Array(i).fill(""),t=_("div"),n=()=>t.replaceChildren(Fp(e));return n(),{el:_("div",null,t,_("div",{class:"levers"},e.map((s,r)=>{let a=o=>l=>{nn(),e[r]=o,[...l.currentTarget.parentNode.querySelectorAll("button")].forEach(c=>c.setAttribute("aria-pressed",String(c===l.currentTarget))),n()};return _("div",null,_("b",null,String(r+1)),_("button",{type:"button","aria-pressed":"false",onclick:a("L")},P("left")),_("button",{type:"button","aria-pressed":"false",onclick:a("R")},P("right")))}))),read:()=>e.join(""),full:()=>e.every(Boolean)}}function Wy({levels:i,length:e}){let t=[],n=_("div",{class:"cells"}),s=_("div",{class:"levels"}),r=()=>{n.replaceChildren(...Array.from({length:e},(l,c)=>_("span",{class:"cell"},t[c]?String(t[c]):" "))),s.replaceChildren(...Array.from({length:i},(l,c)=>_("button",{type:"button",class:t.at(-1)===c+1?"here":"",onclick:()=>a(c+1)},P("floor",{n:c+1}))))},a=l=>{t.length<e&&(Qe.play("bells",[1]),t=[...t,l],r())},o=()=>{nn(),t=t.slice(0,-1),r()};return r(),{el:_("div",null,n,_("div",{class:"liftbox"},s,_("button",{type:"button",class:"del",onclick:o},P("undo")))),read:()=>t.join(""),full:()=>t.length===e,key(l){if(/^[1-9]$/.test(l.key)&&Number(l.key)<=i)a(Number(l.key));else if(l.key==="Backspace")o();else return!1;return!0}}}function Xy({gems:i}){let e=Array(6).fill(null),t=0,n=_("div",{class:"tray"}),s=_("div",{class:"stock"}),r=()=>{n.replaceChildren(...e.map((o,l)=>_("button",{type:"button","aria-current":l===t?"true":null,"aria-label":o?Ce(o):P("emptyCell"),onclick:()=>{nn(),l===t&&(e[l]=null),t=l,r()}},o?[Ih(o.id),_("small",null,Ce(o))]:null))),s.replaceChildren(...i.map(o=>_("button",{type:"button",class:e.includes(o)?"used":"",onclick:()=>a(o)},Ih(o.id),_("small",null,Ce(o)))))};function a(o){nn();let l=e.indexOf(o);l>=0&&(e[l]=null),e[t]=o;let c=[1,2,3,4,5].map(u=>(t+u)%6).find(u=>!e[u]);c!==void 0&&(t=c),r()}return r(),{el:_("div",null,n,s),read:()=>e.map(o=>o?.id).join(","),full:()=>e.every(Boolean)}}var qy={digits:Wp,letters:Wp,switches:Iy,order:Py,choice:Ly,wave:Dy,clock:Ny,punch:Uy,maze:Fy,stars:Oy,valves:By,dock:ky,map:zy,pick:Hy,drill:Gy,track:Vy,lift:Wy,tray:Xy},wc=i=>qy[i.kind](i);var $y=["fuck","fucking","fucker","fuk","shit","bitch","cunt","dick","cock","pussy","whore","slut","bastard","asshole","wanker","twat","nigger","nigga","faggot","fag","retard","rape","rapist","porn","nazi","kys"],Yy=["\u50BB\u903C","\u50BB\u5C44","\u715E\u7B14","\u64CD\u4F60","\u8349\u4F60\u5988","\u4F60\u5988\u7684","\u4ED6\u5988\u7684","\u5988\u903C","\u9E21\u5DF4","\u5A4A\u5B50","\u8D31\u4EBA","\u5F3A\u5978","\u53BB\u6B7B","\u6B7B\u5168\u5BB6","\u72D7\u5A18\u517B","\u738B\u516B\u86CB","\u6742\u79CD","\u652F\u90A3"],Zy=i=>[...i].join("[\\s._*-]*"),Jy=new RegExp(`(?<![a-z])(?:${$y.map(Zy).join("|")})(?:s|ed|er)?(?![a-z])`,"gi"),Ky=new RegExp(Yy.join("|"),"g"),xi=i=>String(i).replace(Jy,e=>"*".repeat(e.length)).replace(Ky,e=>"*".repeat(e.length));var Qy=3,Xp={mine:["desk","crate","crate"],other:["desk","screen","case"]},Uh=["hintStep1","hintStep2","hintStep3","hintStep4"],jy=150,eM=[[-2.6,3.4],[2.6,3.5],[0,-2.6],[-2.4,-3.6],[3,.2]],Tr=i=>Object.values(i||{});function Fh(i,e){let t=Pn(i.meta.levelId);if(t.untimed)return 1/0;let n=i.meta.endedAt||e;return Pr(t)+(i.meta.bonus||0)-(n-i.meta.startedAt)/1e3-Tr(i.wrong).length*rd}var Er=i=>{let e=Math.max(0,Math.ceil(i));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function qp(i,e){let{room:t,uid:n,practice:s,voice:r,actingHost:a,onVoice:o}=e,l=e.state,{levelId:c,seed:u}=l.meta,d=Pn(c),{theme:h}=d.line,f=d.id==="tutorial",p=_i(),y=Re.touch,g=Array.from(l.meta.roster),m=s?Qy:Math.max(2,g.length),M=ld(c,u,m),A=Math.max(0,g.indexOf(n)),T=!f&&["third","2d"].includes(Re.storage.get("echo-view"))?"third":"first",R=null,E=0,x=t.now(),w=new Set(Object.keys(l.chat||{})),D=new Set(Object.keys(l.pings||{})),I=Tr(l.wrong).length,W=()=>{let F=0;for(;l.solved?.[F];)F++;return F},X=F=>l.players?.[F],k=F=>xi(X(F)?.name||"?"),L=F=>Dr[F%Dr.length],Z=F=>L(Math.max(0,g.indexOf(F)));function oe(F,Q){let ue=(F+Q)%m;if(s)return ue;for(let xe=0;xe<m;xe++){let C=(ue+xe)%m;if(X(g[C])?.online)return C}return ue}let J=M.flatMap((F,Q)=>[{id:`lock-${Q}`,kind:"lock",room:Q,puzzle:Q},...F.fragments.map((ue,xe)=>({id:`doc-${Q}-${xe}`,kind:"doc",room:Q,puzzle:Q,frag:xe,spot:xe,label:String(xe+1),look:(Xp[h.kit]||Xp.other)[(Q+xe)%3]}))]),fe=Cs(`echo:${c}:${u}`),te=d.memo?{id:"echo",kind:"echo",room:fe.int(M.length),at:fe.pick(eM),slot:fe.int(m)}:null,pe=!1;te&&J.push(te);let Me=_("div",{class:"stage"}),Ee=_("div",{class:"tint"}),Je=_("div",{class:"hud"}),le=_("div",{class:"timer",role:"timer"}),ve=_("div",{class:"coach",hidden:!0}),Pe=_("button",{class:"prompt",hidden:!0,onclick:()=>vt(Ue.nearest())}),De=_("i",{class:"aim",hidden:!0}),Se=_("p",{class:"lookhint",hidden:!0},P("lookHint")),We=_("i"),ht=_("div",{class:"stick",hidden:!y},We),ke=_("div",{class:"overlay",hidden:!0,onpointerdown:F=>F.target===ke&&$e()});i.replaceChildren(_("div",{class:`game ${y?"touch":""}`,style:`--lens:${L(A)}`},Me,Ee,De,Je,le,ve,Pe,Se,ht,ke));let st=i.firstChild,Ue;try{Ue=uc(Me,{theme:h,rooms:M.length,objects:J,touch:y,quality:p.quality,sensitivity:p.sensitivity,calm:p.calm,onTap:F=>vt(F),onStep:()=>Qe.play("step",h.kit)})}catch(F){return console.error(F),i.replaceChildren(_("main",{class:"page"},_("p",{class:"notice"},P("noWebgl")),_("button",{onclick:e.onLeave},P("home")))),{update(){},redraw(){},dispose(){}}}Ue.pose.x=s?0:(A%3-1)*1.2,Ue.pose.z=(T==="third"?2.3:3.4)-Math.floor(A/3),Ue.setMode(T),Ue.setSelf(L(A)),Qe.music(h.music),Re.play();function $e(){R&&(R.el.remove(),R=null,ke.hidden=!0,Ue.setEnabled(!0))}function pt(F,Q,{refresh:ue,key:xe,wide:C,aside:q}={}){R?.el.remove();let B=_("section",{class:`panel ${C?"wide":""}`,role:"dialog","aria-label":F,tabindex:"-1"},_("header",null,_("h2",null,F),_("button",{class:"x","aria-label":P("close"),onclick:()=>{Qe.play("click"),$e()}},"\u2715")),_("div",{class:"panelbody"},Q,q||null));ke.append(B),ke.hidden=!1,Ue.setEnabled(!1),R={el:B,refresh:ue,key:xe},ue?.(),B.focus({preventScroll:!0})}function vt(F){let Q=J.find(ue=>ue.id===F);Q&&(Q.kind==="doc"?lt(Q):Q.kind==="echo"?Zt():wt(Q.puzzle))}function Zt(){if(pe)return;pe=!0,Ue.setShown("echo",!1),Qe.play("echo"),t.update({echo:n});let F=Eh(c);pt(P("echoFound"),_("div",{class:"memo"},_("blockquote",null,Ce(d.memo)),_("p",{class:"small"},P("echoSaved")))),e.onAwards(F)}function lt(F){let Q=M[F.puzzle].fragments[F.frag],ue=oe(F.puzzle,F.frag);if(ue===A)return Qe.play("paper"),he.read.add(F.id),l.read?.[F.puzzle]?.[F.frag]||t.update({[`read/${F.puzzle}/${F.frag}`]:!0}),pt(Ce(Q.title),_("div",{class:"reveal",style:`--lens:${L(A)}`},bc(Q)));Qe.play("paper"),he.blocked=!0;let xe=_("div",{class:"blocked"},Vp(L(ue)),_("p",null,_("span",{class:"lensdot",style:`background:${L(ue)}`}),s?P("lockedSolo"):P("lockedClue",{name:k(g[ue])})),s?_("button",{class:"primary",style:`--go:${L(ue)}`,onclick:()=>{O(ue),lt(F)}},P("useLens",{n:ue+1})):null);return pt(P("clue"),xe)}function Jt(F){let Q=Object.entries(l.notes||{});return Q.length?Q.map(([ue,xe])=>_("li",null,s?null:_("b",{style:`color:${Z(xe.by)}`},k(xe.by)),_("span",null,xi(xe.text)),F?_("button",{class:"x","aria-label":P("erase"),onclick:()=>t.update({[`notes/${ue}`]:null})},"\u2715"):null)):[_("li",{class:"muted"},P("emptyNotes"))]}function wt(F){let Q=M[F];if(l.solved?.[F])return pt(Ce(Q.title),_("p",null,P("solvedAlready")));if(F>W())return;let ue=wc(Q.input),xe=_("button",{class:"primary big",onclick:C},P("submit"));function C(){if(!ue.full()||l.solved?.[F]||l.meta.status!=="playing")return;if(t.now()<E)return At(P("wait"));let _e=ue.read();if(Q.check?Q.check(_e):_e===Q.answer){$e();let Ge={[`solved/${F}`]:{by:n,at:t.now()}};F===M.length-1&&Object.assign(Ge,{"meta/status":"won","meta/endedAt":t.now()}),t.update(Ge)}else{E=t.now()+(f?1e3:4e3);let Ge=R.el;Ge.classList.remove("shake"),requestAnimationFrame(()=>Ge.classList.add("shake")),t.push("wrong",{by:n,puzzle:F,at:t.now()})}}let q=_("ul",{class:"list"}),B=Tr(l.notes).length?_("aside",{class:"locknotes"},_("h3",null,P("notebook")),q):null,ee=Q.fragments.filter((_e,Ge)=>!l.read?.[F]?.[Ge]).length;pt(Ce(Q.title),_("div",{class:"lock"},_("div",null,_("p",null,Ce(Q.lock)),_("p",{class:"small"},P(`how_${Q.input.kind}`)),f?_("p",{class:"hint"},Ce(Q.hints[0])):ee?_("p",{class:"small warn"},P("unread",{n:ee})):null),ue.el,xe),{wide:!0,aside:B,refresh:()=>B&&q.replaceChildren(...Jt(!1)),key:_e=>_e.key==="Enter"?document.activeElement?.tagName!=="BUTTON"?(C(),!0):!1:ue.key?.(_e)||!1}),R.lock=F}function Et(){Qe.play("paper");let F=_("ul",{class:"list"}),Q=_("input",{maxlength:200,placeholder:s?"":P("notePh"),"aria-label":P("notebook")}),ue=xe=>{xe.preventDefault();let C=Q.value.trim();C&&(Q.value="",t.push("notes",{by:n,text:xi(C),at:t.now()}))};pt(P("notebook"),_("div",null,F,_("form",{class:"row",onsubmit:ue},Q,_("button",{class:"primary"},P("add")))),{refresh:()=>F.replaceChildren(...Jt(!0))}),y||Q.focus()}let Ot=F=>F.quick&&hc[F.quick]?P(F.quick):Re.settings.disableChat?"\u2026":xi(F.text||"");function Pt(){let F=_("ul",{class:"list chatlog"}),Q=_("input",{maxlength:200,placeholder:P("typeMsg"),"aria-label":P("chat")}),ue=q=>{q.preventDefault();let B=Q.value.trim();B&&(Q.value="",t.push("chat",{by:n,text:xi(B),at:t.now()}))},xe=_("div",{class:"row wrap"},Object.keys(hc).map(q=>_("button",{class:"chip",onclick:()=>t.push("chat",{by:n,quick:q,at:t.now()})},P(q)))),C=Re.settings.disableChat?_("p",{class:"small"},P("chatOff")):_("form",{class:"row",onsubmit:ue},Q,_("button",{class:"primary"},P("send")));pt(P("chat"),_("div",null,F,xe,C),{refresh:()=>{F.replaceChildren(...Tr(l.chat).slice(-50).map(q=>_("li",null,_("b",{style:`color:${Z(q.by)}`},k(q.by)),_("span",null,Ot(q))))),F.scrollTop=F.scrollHeight}}),y||Q.focus()}function V(){let F=Math.min(W(),M.length-1),Q=M[F],ue=_("div",{class:"hintbox"}),xe="";pt(P("hints"),ue,{refresh:()=>{let C=l.hints?.[F]||{},q=Tr(l.wrong).filter(be=>be.puzzle===F).length,B=0;for(;B<4&&C[B];)B++;let ee=!B||f||q>=B?0:Math.max(0,Math.ceil(ad-(t.now()-C[B-1])/1e3)),_e=Q.fragments.map((be,qe)=>({owner:oe(F,qe),read:!!l.read?.[F]?.[qe]})),Ge=JSON.stringify([B,ee,_e]);if(Ge===xe)return;xe=Ge;let gt=_e.filter(be=>!be.read).length;Lr(ue,_("h3",null,Ce(Q.title)),_("p",null,Ce(Q.lock)),_("ul",{class:"clues"},_e.map((be,qe)=>_("li",{class:be.read?"read":""},_("span",{class:"lensdot",style:`background:${L(be.owner)}`}),_("b",null,P("clueN",{n:qe+1})),_("span",null,s?P("lens",{n:be.owner+1}):k(g[be.owner])),_("em",null,P(be.read?"clueRead":"clueUnread"))))),gt?_("p",{class:"small"},P(s?"cluesLeftSolo":"cluesLeft",{n:gt})):null,B?_("ol",{class:"steps"},Uh.slice(0,B).map((be,qe)=>_("li",{class:qe===3?"hint final":"hint"},_("b",null,P(be)),_("p",null,Ce(qe===3?Q.solution:Q.hints[qe]))))):null,B===4?null:_("button",{class:"primary",disabled:ee>0,onclick:()=>{Qe.play("hint"),t.update({[`hints/${F}/${B}`]:t.now()})}},ee?P("hintWait",{s:ee,step:P(Uh[B])}):P("askHint",{step:P(Uh[B])})),f||B===4?null:_("p",{class:"small"},P(B===3?"answerCost":"hintCost")))}})}function Ht(){pt(P("leave"),_("div",{class:"stack"},_("p",null,P("leaveSure")),_("div",{class:"row"},_("button",{class:"primary",onclick:$e},P("stay")),_("button",{onclick:e.onLeave},P("leave")))))}function mt(){let{x:F,z:Q,yaw:ue}=Ue.pose;t.push("pings",{by:n,x:F-Math.sin(ue)*1.5,z:Q-Math.cos(ue)*1.5,at:t.now()})}function de(){T=T==="first"?"third":"first",Re.storage.set("echo-view",T),Ue.setMode(T),Ae()}function O(F){!s||F===A||F>=m||(A=F,he.lens=!0,Qe.play("lens"),st.style.setProperty("--lens",L(A)),Ee.classList.remove("swap"),requestAnimationFrame(()=>Ee.classList.add("swap")),Ue.setSelf(L(A)),Ae(),ne())}function Ae(){let F=Math.min(W()+1,M.length),Q=s?null:_("ul",{class:"team"},g.map((q,B)=>_("li",{class:X(q)?.online?"":"off"},_("span",{class:"lensdot",style:`background:${L(B)}`}),k(q),q===n?` (${P("you")})`:"",X(q)?.voice&&X(q)?.online?X(q).muted?" \u{1F507}":" \u{1F3A4}":"",X(q)?.online?"":`, ${P("offline")}`))),ue=s?_("div",{class:"lenses",role:"group"},Array.from({length:m},(q,B)=>_("button",{class:"lensbtn",style:`--c:${L(B)}`,"aria-pressed":String(B===A),"aria-label":P("lens",{n:B+1}),onclick:()=>O(B)},_("span",null,String(B+1))))):null,xe=(q,B,ee)=>_("button",{class:"tool",onclick:()=>{Qe.play("click"),ee()}},q,y?null:_("kbd",null,B)),C=r.on?r.muted?P("unmute"):P("mute"):P("voiceOn");Lr(Je,_("div",{class:"top"},_("div",{class:"casecard"},_("strong",null,Ce(d.name)),_("span",null,P("lockOf",{n:F,total:M.length})),_("div",{class:"pips"},M.map((q,B)=>_("i",{class:l.solved?.[B]?"done":""})))),_("div",{class:"right"},Q,_("button",{class:"x","aria-label":P("settings"),onclick:e.onSettings},"\u2699"),_("button",{class:"x","aria-label":P("leave"),onclick:Ht},"\u2715"))),y||f?null:_("p",{class:"help"},P(s?"helpSolo":"helpKeys").split("|").map(q=>_("span",null,q))),_("div",{class:"bottom"},ue,_("nav",{class:"bar"},f?null:xe(P(T==="first"?"viewThird":"viewFirst"),"V",de),xe(P("notebook"),"N",Et),s?null:xe(P("chat"),"T",Pt),xe(P("hints"),"H",V),s?null:xe(P("ping"),"Q",mt),s||!Re.voice?null:_("button",{class:"tool",onclick:o},C,y?null:_("kbd",null,"M")))))}function ne(){for(let F of J)F.kind==="doc"?Ue.setMarker(F.id,L(oe(F.puzzle,F.frag))):F.kind==="echo"?(Ue.setMarker(F.id,L(F.slot)),Ue.setShown(F.id,!pe&&(F.slot===A||!s&&!X(g[F.slot])?.online))):Ue.setMarker(F.id,l.solved?.[F.puzzle]?"#38e08a":"#ff5a4a")}let he={n:f?1:0,read:new Set,lens:!1,blocked:!1};function b(){if(!he.n)return;let{travelled:F,turned:Q}=Ue.activity,ue=M[0].fragments.length;he.n===1&&F>1.2&&(Q>.25||F>4)&&(he.n=2),he.n===2&&(he.read.size||he.blocked)&&(he.n=3),he.n===3&&he.read.size>=ue&&(he.n=4);let xe=`${he.n}:${he.read.size}`;if(he.shown===xe)return;let C=!he.shown?.startsWith(`${he.n}:`);he.shown=xe,ve.hidden=!1,Lr(ve,_("span",{class:"small"},P("trainStep",{n:he.n})),_("p",null,P(he.n===2&&!y?"tut2keys":`tut${he.n}`)),he.n===1?_("p",{class:"small"},P(y?"tut1touch":"tut1keys")):null,he.n===3?_("p",{class:"small"},P("tut3team",{n:he.read.size,total:ue})):null,he.n===4?_("p",{class:"small"},P(y?"tut4touch":"tut4keys")):null,_("button",{class:"link",onclick:e.onSkip},P("skip"),y?null:_("kbd",null,"K"))),C&&(ve.classList.remove("pop"),requestAnimationFrame(()=>ve.classList.add("pop")))}let v=null,U=F=>{let Q=ht.getBoundingClientRect(),ue=(F.clientX-Q.left-Q.width/2)/(Q.width/2),xe=(F.clientY-Q.top-Q.height/2)/(Q.height/2),C=Math.hypot(ue,xe);C>1&&(ue/=C,xe/=C),Ue.stick.x=ue,Ue.stick.y=xe,We.style.transform=`translate(${ue*36}px, ${xe*36}px)`},z=()=>{v=null,Ue.stick.x=Ue.stick.y=0,We.style.transform=""};ht.addEventListener("pointerdown",F=>{v=F.pointerId,ht.setPointerCapture(F.pointerId),U(F)}),ht.addEventListener("pointermove",F=>F.pointerId===v&&U(F)),ht.addEventListener("pointerup",z),ht.addEventListener("pointercancel",z);let H=F=>{if(F.code==="Escape")return $e();if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName))return;if(R){R.key?.(F)?F.preventDefault():F.code==="KeyE"&&R.lock===void 0&&!F.repeat&&(F.preventDefault(),$e());return}if(F.repeat||F.ctrlKey||F.metaKey||F.altKey)return;let Q={KeyE:()=>vt(Ue.nearest()),KeyV:f?null:de,KeyN:Et,KeyT:s?null:Pt,KeyH:V,KeyK:f?e.onSkip:null,KeyQ:s?null:mt,KeyM:s||!Re.voice?null:o,Digit1:()=>O(0),Digit2:()=>O(1),Digit3:()=>O(2)};Q[F.code]&&(F.preventDefault(),Q[F.code]())};window.addEventListener("keydown",H);let ce="",ge="",ie=0,ae=setInterval(()=>{let F=Fh(l,t.now());le.hidden=F===1/0,F!==1/0&&(le.textContent=Er(F),le.classList.toggle("urgent",F<120),F<60&&F>0&&Math.ceil(F)!==ie&&(ie=Math.ceil(F),Qe.play("heart")),F<=0&&l.meta.status==="playing"&&a()===n&&t.update({"meta/status":"lost","meta/endedAt":t.now()}));let{looking:Q}=Ue;De.hidden=Q!=="on",Se.hidden=Q!=="off";let ue=R?null:Ue.nearest(),xe=ue||"";if(xe!==ge&&(ge=xe,Pe.hidden=!ue,ue)){let{kind:ee}=J.find(_e=>_e.id===ue);Lr(Pe,P(ee==="lock"?"operate":ee==="echo"?"listen":"interact"),y?null:_("kbd",null,"E"))}b();let{x:C,z:q}=Ue.pose,B=[Math.round(C*20)/20,Math.round(q*20)/20,Math.round(Ue.heading*20)/20];!s&&B.join()!==ce&&(ce=B.join(),t.update({[`players/${n}/pos`]:B}))},120),ye=new Set,Ne=setInterval(()=>{R?.refresh?.();let F=W();f||R||ye.has(F)||l.hints?.[F]||F>=M.length||t.now()-(l.solved?.[F-1]?.at||l.meta.startedAt)<jy*1e3||(ye.add(F),At(P(y?"nudgeTouch":"nudge")))},1e3),N="",se=-1;function me(F){l=F;let Q=W();Q!==se&&(Ue.setDoors(Q,se===-1),se>=0&&Q>se&&(Qe.play("unlock"),Q<M.length&&Qe.play("door",h.kit),Ue.shake(.8),At(P("opened"),"good")),se=Q);let ue=Tr(l.wrong).length;ue>I&&(Qe.play("wrong"),Ue.shake(1),At(P(f?"wrongFree":"wrong"),"bad")),I=ue,te&&l.echo&&!pe&&(pe=!0,Qe.play("echo"),At(`${P("echoFound")}. ${P("echoSaved")}`),e.onAwards(Eh(c))),ne(),Ue.setOthers(s?[]:g.filter(C=>C!==n&&X(C)?.online).map(C=>({id:C,name:k(C),color:Z(C),pos:X(C).pos})));for(let[C,q]of Object.entries(l.pings||{}))D.has(C)||(D.add(C),Ue.ping(Number(q.x),Number(q.z),Z(q.by)),Qe.play("ping"),q.by!==n&&At(P("pinged",{name:k(q.by)})));for(let[C,q]of Object.entries(l.chat||{}))w.has(C)||(w.add(C),q.by!==n&&q.at>=x-5e3&&(Qe.play("message"),At(`${k(q.by)}: ${Ot(q)}`)));R?.lock!==void 0&&l.solved?.[R.lock]&&$e(),R?.refresh?.();let xe=JSON.stringify([Q,g.map(C=>[X(C)?.online,X(C)?.voice,X(C)?.muted,X(C)?.name]),r?.on,r?.muted]);xe!==N&&(N=xe,Ae())}return me(l),{world:Ue,puzzles:M,update:me,tune:()=>Ue.tune(_i()),setPaused:F=>{R||Ue.setEnabled(!F)},redraw:()=>{N="",me(l)},dispose(){clearInterval(ae),clearInterval(Ne),window.removeEventListener("keydown",H),Ue.dispose(),Re.pause()}}}var $p="echo-rooms",tM=20,Oh=()=>{try{return JSON.parse(Re.storage.get($p))||{}}catch{return{}}},Yp=i=>Re.storage.set($p,JSON.stringify(i)),Bh=()=>Object.entries(Oh()).map(([i,e])=>({code:i,...e})).sort((i,e)=>e.at-i.at);function Zp(i,{names:e,save:t}){let n=Oh(),s=n[i],r={names:e.length?e:s?.names||[],progress:t?.progress||{},unsealed:t?.unsealed||{}};if(!(s&&JSON.stringify([s.names,s.progress,s.unsealed])===JSON.stringify([r.names,r.progress,r.unsealed])&&Date.now()-s.at<6e4)){n[i]={...r,at:Date.now()};for(let a of Object.keys(n).sort((o,l)=>n[l].at-n[o].at).slice(tM))delete n[a];Yp(n)}}function Jp(i){let e=Oh();delete e[i],Yp(e)}var Tc={solved:null,wrong:null,hints:null,read:null,notes:null,chat:null,pings:null,echo:null};var Qp=/^echo-(?!room-|live$|nostats$)[\w-]+$/;function nM(i){return`#move=${encodeURIComponent(JSON.stringify(Object.fromEntries(i.keys().filter(e=>Qp.test(e)).map(e=>[e,i.get(e)]))))}`}function iM(i,e){if(!i.startsWith("#move=")||e.get("echo-progress"))return!1;try{let t=Object.entries(JSON.parse(decodeURIComponent(i.slice(6)))).filter(([n,s])=>Qp.test(n)&&typeof s=="string"&&s.length<2e5);return t.forEach(([n,s])=>e.set(n,s)),t.length>0}catch{return!1}}function jp(){return Rs!=="web"||(location.hash.startsWith("#move=")&&(iM(location.hash,Mn),history.replaceState(null,"",location.pathname+location.search)),!""||!location.href.startsWith(Qh))?!1:(location.replace(""+location.search+nM(Mn)),!0)}var em="echo-consent",tm=()=>{try{return JSON.parse(Mn.get(em))||{}}catch{return{}}},nm=()=>{},im=i=>{nm=i};function Ss(){let i=tm(),e=navigator.globalPrivacyControl?!1:null;return{stats:i.stats??e,ads:i.ads??e}}var Ec=()=>Rs==="web"&&(Ss().stats===null||Re.googleAds&&Ss().ads===null);function Ac(i){let e={stats:i.stats,at:new Date().toISOString().slice(0,10)};Re.googleAds&&(e.ads=i.ads),Mn.set(em,JSON.stringify({...tm(),...e})),nm()}var $a=(i,e,t="")=>_("button",{type:"button",class:t,onclick:()=>{Qe.play("click"),e()}},i);function kh(i){if(!Ec())return null;let e=t=>{Ac({stats:t,ads:t}),i()};return _("section",{class:"consent","aria-label":P("cookieTitle")},_("h2",null,P("cookieTitle")),_("p",null,P(Re.googleAds?"cookieTextAds":"cookieText")," ",_("a",{href:`${Qa}#cookies`,target:"_blank",rel:"noopener"},P("cookieMore"))),_("div",{class:"row wrap"},$a(P("cookieAll"),()=>e(!0),"yes"),$a(P("cookieNone"),()=>e(!1),"yes"),$a(P("cookiePick"),()=>Rc(i),"quiet")))}function Rc(i){document.querySelector(".cookies")?.remove();let e=Ss(),t=(u,d,{on:h=!1,fixed:f=!1}={})=>{let p=_("input",{type:"checkbox",checked:h,disabled:f});return{input:p,el:_("label",{class:"cookie"},p,_("b",null,u),_("span",null,d))}},n=t(P("cookieNeeded"),P("cookieNeededText"),{on:!0,fixed:!0}),s=t(P("cookieStats"),P("cookieStatsText"),{on:e.stats===!0}),r=Re.googleAds?t(P("cookieAds"),P("cookieAdsText"),{on:e.ads===!0}):null,a=()=>{c.remove(),window.removeEventListener("keydown",o,!0)},o=u=>{u.code==="Escape"&&(u.stopPropagation(),a())},l=u=>{Ac(u),a(),i?.()},c=_("div",{class:"overlay settings cookies",onpointerdown:u=>u.target===c&&a()},_("section",{class:"panel",role:"dialog","aria-modal":"true","aria-label":P("cookiePick"),tabindex:"-1"},_("header",null,_("h2",null,P("cookiePick")),_("button",{class:"x","aria-label":P("close"),onclick:a},"\u2715")),_("div",{class:"panelbody stack"},n.el,s.el,r?.el,_("div",{class:"row wrap"},$a(P("cookieSave"),()=>l({stats:s.input.checked,ads:r?.input.checked}),"primary"),$a(P("cookieAll"),()=>l({stats:!0,ads:!0}))))));document.body.append(c),window.addEventListener("keydown",o,!0),c.firstChild.focus({preventScroll:!0})}var bs=document.getElementById("app"),sM=document.getElementById("backdrop"),lm=6,cm=3,Hh="7dd69d1a21",Ic=null,ot=null,zh=!1,Cc=null,bt=(i,e,t="",n={})=>_("button",{class:t,...n,onclick:s=>{Qe.play("click"),e(s)}},i),Vh=i=>_("span",{class:"stars",role:"img","aria-label":`${i}/3`},[1,2,3].map(e=>_("i",{class:e<=i?"on":""}))),um=i=>i.forEach(e=>At(P("awardGot",{name:Ce(e.name)}),"award"));function Dc(i){if(Cc?.theme!==i&&(Cc?.world.dispose(),Cc=null,!!i))try{let e=_i();Cc={theme:i,world:uc(sM,{theme:i,rooms:1,attract:!0,touch:Re.touch,quality:Re.touch?"low":e.quality,calm:e.calm})}}catch(e){console.warn(e)}}function ws(i,...e){bs.replaceChildren(_("main",{class:`page ${i}`},...e.filter(Boolean)))}var Ya=i=>!i||i.practice?Ms():i.state?.save?.progress||{},rM=i=>!i||i.practice?wp():Object.keys(i.state?.save?.unsealed||{}),Za=(i,e=Ya(ot))=>cd(i,{progress:e,unsealed:rM(ot),ads:Re.rewardedAds});function Nc(i=Ya(ot),e=ni()){let t=e.filter(n=>!i[n.id]&&Oc(n.id,i));return t.find(n=>Za(n.id,i)==="open")||t[0]||e[0]}async function Wh(i){let e=_("div",{class:"overlay adwait"},_("p",{class:"notice"},P("adLoading")));document.body.append(e);try{i==="rewarded"&&Xn("ad_ask");let t=await Re.ad(i,{onStart:()=>Qe.setAd(!0),onEnd:()=>Qe.setAd(!1)});return t&&i==="rewarded"&&Xn("ad_done"),t}finally{e.remove()}}async function hm(i){return await Wh("rewarded")?(!ot||ot.practice?Tp(i):await ot.room.update({[`save/unsealed/${i}`]:1}),Qe.play("unlock"),At(P("unsealed",{name:Ce(Pn(i).name)}),"good"),!0):(At(P("unsealFailed"),"bad"),!1)}var dm=()=>!!(Ms().tutorial||Qi().solved),Pc=i=>dm()?i():vi({solo:!0,start:"tutorial",after:i});function Ni(){Re.leaveRoom(),Qe.music("menu");let i=Qi(),e=Nc(Ms());Dc(e.line.theme);let t=i.daily[Cr()],n=wh(i),s=(o,l,c,u="")=>_("button",{class:`entry ${u}`,onclick:()=>{Qe.play("click"),c()}},_("b",null,o),_("span",null,l)),r=[t?P("dailyDone"):P("dailyOpen"),n?P("streak",{n}):""].filter(Boolean).join(Di()==="zh"?"\uFF0C":", "),a=Bh().length;ws(Ec()?"home asking":"home",_("div",{class:"masthead"},_("h1",{"data-text":P("title")},P("title")),_("p",null,P("tagline"))),_("nav",{class:"entries"},dm()?null:_("p",{class:"small"},P("trainingFirst")),s(P("solo"),P("soloNote",{themes:ns.length,cases:ni().length}),()=>Pc(()=>vi({solo:!0})),"lead"),s(P("friends"),a?P("friendsSaved",{n:a}):P("friendsNote"),()=>Pc(()=>Lc())),s(P("daily"),r,()=>Pc(()=>Gh(Fc()))),_("div",{class:"row small-entries"},bt(P("training"),()=>Gh("tutorial"),"quiet"),bt(P("archive"),lM,"quiet"),Re.portal||Re.desktop?null:_("a",{class:"quiet",href:Di()==="zh"?"guide-zh.html":"guide.html"},P("guide")),bt(P("settings"),()=>Xh(Ni),"quiet"),bt(Di()==="zh"?"English":"\u4E2D\u6587",()=>{bh(Di()==="zh"?"en":"zh"),Ni()},"quiet"),Re.desktop?bt(P("quit"),()=>window.close(),"quiet"):null,null,Re.privacyLink?bt(P("privacy"),Re.privacyLink,"quiet"):_("a",{class:"quiet",href:Qa,target:"_blank",rel:"noopener"},P("privacy")))),kh(Ni))}var aM=i=>Object.values(i).reduce((e,t)=>e+t,0);function Lc(i=""){let e=Re.storage.get("echo-name")||"",t=_("input",{maxlength:14,placeholder:P("nickname"),"aria-label":P("nickname"),value:e}),n=_("input",{maxlength:5,placeholder:P("codeHint"),"aria-label":P("codeHint"),class:"code",autocapitalize:"characters",autocomplete:"off",value:i}),s=()=>{let l=xi(t.value.trim());return l?(Re.storage.set("echo-name",l),l):(At(P("needName"),"bad"),t.focus(),null)},r=()=>{let l=s();l&&vi({nick:l,code:n.value.trim().toUpperCase()})},a=l=>{let{progress:c}=l,u=bt(P("eraseRoom"),()=>{if(!u.classList.contains("sure")){u.classList.add("sure"),u.textContent=P("eraseSure");return}Jp(l.code),oM(l.code),Lc(i)},"quiet");return _("li",null,_("strong",null,l.code),_("div",null,_("b",null,l.names.length?P("roomWith",{names:l.names.map(xi).join(Di()==="zh"?"\u3001":", ")}):P("roomAlone")),_("span",null,Object.keys(c).length?P("roomDone",{n:Object.keys(c).length,total:ni().length,stars:aM(c)}):P("roomFresh"))),bt(P("continueRoom"),()=>{let d=s();d&&vi({nick:d,code:l.code,restore:l})},"primary"),u)},o=i?[]:Bh();ws(Ec()?"friends asking":"friends",bt(P("back"),Ni,"quiet backlink"),_("h1",{class:"title"},P("friends")),_("div",{class:"friendsdesk"},_("section",{class:"paper stack"},t,i?null:bt(P("create"),()=>{let l=s();l&&vi({nick:l,create:!0})},"primary big"),i?null:_("p",{class:"small"},P("createNote")),i?null:_("p",{class:"small"},P("orJoin")),_("form",{class:"row",onsubmit:l=>{l.preventDefault(),r()}},n,_("button",{class:i?"primary":""},P("join")))),o.length?_("section",{class:"saves"},_("h2",null,P("savedRooms")),_("ul",null,o.map(a))):null),Rr?null:_("p",{class:"notice"},P("localMode")),kh(()=>Lc(i))),(e?n:t).focus(),e||Re.username().then(l=>{l&&!t.value&&(t.value=l.slice(0,14))})}async function oM(i){try{let e=await fm(),t=e.room(i),n=await t.get();if(!n)return;let s=Object.entries(n.players||{}).some(([r,a])=>r!==e.uid&&a.name);await t.leave(s?"player":"room")}catch(e){console.warn(e)}}function lM(){let i=Qi(),e=Ms(),t=Object.entries(e).filter(([r])=>r!=="tutorial").reduce((r,[,a])=>r+a,0),n=ni(),s=(r,a)=>_("div",null,_("dt",null,r),_("dd",null,String(a)));ws("archive",bt(P("back"),Ni,"quiet backlink"),_("h1",{class:"title"},P("archive")),_("dl",{class:"stats"},s(P("statSolved"),i.solved),s(P("statStars"),`${t}/${n.length*3}`),s(P("statLocks"),i.locks),s(P("statCoop"),i.coop)),_("h2",null,P("memos")),_("p",{class:"small"},P("memoHint")),_("ul",{class:"memos"},n.filter(r=>r.memo).map(r=>{let a=i.memos.includes(r.id);return _("li",{class:a?"got":""},_("b",null,Ce(r.name)),_("p",null,a?Ce(r.memo):P("memoMissing")))})),_("h2",null,`${P("awards")} ${i.awards.length}/${pc.length}`),_("ul",{class:"awards"},pc.map(r=>_("li",{class:i.awards.includes(r.id)?"got":""},_("i"),_("b",null,Ce(r.name)),_("p",null,Ce(r.how))))))}function Xh(i){document.querySelector(".settings")?.remove();let e=_i(),t=c=>{bp(c),Qe.refresh(),ot?.game?.tune()},n=(c,u,d,h)=>_("label",{class:"field"},_("span",null,c),_("input",{type:"range",min:d,max:h,step:.05,value:e[u],oninput:f=>t({[u]:Number(f.target.value)}),onchange:()=>Qe.play("click")})),s=(c,u,d,h)=>_("div",{class:"field"},_("span",null,c),_("div",{class:"segments"},d.map(([f,p])=>_("button",{"aria-pressed":String(f===u),onclick:()=>{Qe.play("click"),h(f),a()}},p)))),r=()=>{l.remove(),window.removeEventListener("keydown",o,!0),ot?.game?.setPaused(!1),i?.()},a=()=>{window.removeEventListener("keydown",o,!0),Xh(i)},o=c=>{c.code==="Escape"&&(c.stopPropagation(),r())},l=_("div",{class:"overlay settings",onpointerdown:c=>c.target===l&&r()},_("section",{class:"panel",role:"dialog","aria-label":P("settings")},_("header",null,_("h2",null,P("settings")),_("button",{class:"x","aria-label":P("close"),onclick:r},"\u2715")),_("div",{class:"panelbody stack"},s(P("setLang"),Di(),[["zh","\u4E2D\u6587"],["en","English"]],c=>bh(c)),n(P("setMusic"),"music",0,1),n(P("setSfx"),"sfx",0,1),n(P("setLook"),"sensitivity",.4,2),s(P("setQuality"),e.quality,[["auto",P("qAuto")],["low",P("qLow")],["medium",P("qMedium")],["high",P("qHigh")]],c=>t({quality:c})),s(P("setCalm"),e.calm,[[!1,P("off")],[!0,P("on")]],c=>t({calm:c})),Re.portal||Re.desktop?null:_("div",{class:"field"},_("span",null,"Cookie"),_("div",{class:"segments"},_("button",{onclick:()=>{Qe.play("click"),Rc()}},P("cookiePick")))))));document.body.append(l),window.addEventListener("keydown",o,!0),ot?.game?.setPaused(!0)}async function fm(){return Ic||(Ic=Rr?await fd(Rr):kc()),Ic}var Ja=i=>Object.entries(i.players||{}).filter(([,e])=>e.name&&e.online).sort((e,t)=>e[1].joinedAt-t[1].joinedAt);function qh(i){let e=Ja(i);return e.some(([t])=>t===i.meta.hostId)?i.meta.hostId:e[0]?.[0]}var Gh=i=>vi({solo:!0,start:i}),rm=(i,e)=>({v:cm,hostId:e,status:"lobby",levelId:"",createdAt:i.now()}),cM=(i,e,t)=>i.meta.status==="lobby"||i.meta.status==="playing"&&Array.from(i.meta.roster||[]).includes(e)&&!!Pn(i.meta.levelId)&&Fh(i,t)>0;function pm(i){let e=i.save?.progress||{};return{...Tc,signals:null,"meta/status":"lobby","meta/roster":null,"meta/endedAt":null,"meta/bonus":null,"meta/levelId":Object.keys(e).length?Nc(e).id:""}}async function vi({nick:i,create:e,code:t,solo:n,start:s,restore:r,after:a}){if(zh)return;if(ot&&await Ts(!0),!n&&!e&&!/^[A-Z2-9]{5}$/.test(t)){At(P("badCode"),"bad");return}zh=!0;let o=!n&&Rr?At(P("connecting")):null;try{let l=n?kc():await fm(),{uid:c}=l,u,d=null;if(n||e){do t=Nr(),u=l.room(t),d=await u.get();while(d);await u.update({meta:rm(u,c),...n?{}:{save:{startedAt:u.now()}}}),n||Xn("room_new")}else{if(u=l.room(t),d=await u.get(),!d?.meta&&r&&(await u.update({meta:rm(u,c),save:{startedAt:u.now(),progress:r.progress,unsealed:r.unsealed}}),d=await u.get()),!d?.meta)return void At(P("noRoom",{code:t}),"bad");if(d.meta.v!==cm)return void At(P("oldRoom"),"bad");!Ja(d).some(([p])=>p!==c)&&!cM(d,c,u.now())&&(await u.update(pm(d)),d=await u.get());let f=!!d.players?.[c];if(d.meta.status==="playing"&&!Array.from(d.meta.roster||[]).includes(c))return void At(P("inGame"),"bad");if(!f&&Ja(d).length>=lm)return void At(P("roomFull"),"bad");Xn(r?"room_back":"room_join")}let h=d?.players?.[c]?.joinedAt||u.now();await u.update({[`players/${c}/name`]:i||"Agent",[`players/${c}/joinedAt`]:h,[`players/${c}/online`]:!0,[`players/${c}/left`]:null,[`players/${c}/voice`]:null,[`players/${c}/muted`]:null}),ot={room:u,code:t,uid:c,practice:!!n,voice:pd(u,c),state:null,game:null,view:"",won:"",after:a},n||(!Re.portal&&!Re.desktop&&history.replaceState(null,"",`?room=${t}`),Re.enterRoom(t,!0)),u.present(),s&&(ot.state=await u.get(),await Ar(s)),u.watch(uM)}catch(l){console.error(l),Ic=null,At(P("netError"),"bad")}finally{o?.remove(),zh=!1}}async function Ts(i){let e=ot;e&&(ot=null,e.game?.dispose(),e.voice.stop(),!e.practice&&e.state&&(gm(e),Object.entries(e.state.players||{}).some(([n,s])=>n!==e.uid&&s.name&&!s.left)||await e.room.update(pm(e.state)).catch(console.warn)),await e.room.leave(e.practice?"room":"offline").catch(console.warn),Re.leaveRoom(),!Re.portal&&!Re.desktop&&history.replaceState(null,"",location.pathname),i!==!0&&Ni())}async function mm(){let i=ot;i.voice.on?i.voice.toggleMute():(await i.voice.start(),i.voice.listenOnly&&At(P("listenOnly"))),i.voice.sync(i.state),$h(),i.game?.redraw()}var gm=i=>Zp(i.code,{names:Object.entries(i.state.players||{}).filter(([e,t])=>e!==i.uid&&t.name).map(([,e])=>e.name),save:i.state.save});function uM(i){if(ot){if(!i?.meta){ot.state&&!ot.practice&&(At(P("roomGone"),"bad"),Ts());return}ot.state=i,ot.practice||gm(ot),ot.voice.sync(i),$h()}}function $h(){let i=ot;if(!i?.state)return;let{state:e}=i,{status:t}=e.meta;if(t==="playing"){if(!Pn(e.meta.levelId)){if(i.view==="missing")return;i.view="missing",ws("friends",_("p",{class:"notice"},P("steamOnly")),bt(P("leave"),Ts));return}let n=`play:${e.meta.seed}:${e.meta.startedAt}`;i.view!==n?(i.view=n,ja(e.meta.levelId==="tutorial"?"tutorial":"play"),i.game?.dispose(),Dc(null),Re.enterRoom(i.code,!1),i.game=qp(bs,{room:i.room,uid:i.uid,practice:i.practice,voice:i.voice,state:e,actingHost:()=>qh(ot.state),onVoice:mm,onLeave:Ts,onAwards:um,onSettings:()=>Xh(()=>i.game?.redraw()),onSkip:()=>{ja("trained"),Th({level:Pn("tutorial"),stars:1,seconds:0,mistakes:0,hints:0,players:1,locks:0}),_m()}})):i.game.update(e);return}i.game?.dispose(),i.game=null,i.practice||Re.enterRoom(i.code,!0),t==="won"||t==="lost"?pM():hM()}async function _m(){let i=ot?.after;await Ts(!0),i?i():Ni()}async function Ar(i,{ad:e}={}){if(e&&Re.rewardedAds&&await Wh("midgame"),!ot)return;let{room:t,state:n}=ot,s=Pn(i),r=Ja(n).slice(0,lm).map(([o])=>o),a={...Tc};for(let o of Object.keys(n.players||{}))a[`players/${o}/pos`]=null;a.meta={...n.meta,status:"playing",levelId:i,roster:r,seed:s.fixedSeed||Nr(),startedAt:t.now(),endedAt:null,bonus:null},await t.update(a),Xn(`play_${Bc(s)}`),i!=="tutorial"&&Xn(`team_${r.length}`)}var xm=i=>`--accent:#${i.accent.toString(16).padStart(6,"0")}`;function hM(){let i=ot,{state:e,uid:t,code:n}=i,s=Ja(e),r=qh(e),a=r===t,{levelId:o}=e.meta,l=o?Pn(o):null,c=!!o&&!l,u=a&&i.theme!==void 0?ns.find(M=>M.id===i.theme):l&&Ir(l),d=JSON.stringify(["lobby",s.map(([M,A])=>[M,A.name,A.voice,A.muted]),r,o,u?.id,e.save,i.voice.on,i.voice.muted,Di()]);if(i.view===d)return;let h=i.shown===`${u?.id}`&&bs.querySelector(".lobby"),f=h?[bs.querySelector(".lobby").scrollTop,bs.querySelector(".cases")?.scrollTop||0]:[0,0];i.view=d,i.shown=`${u?.id}`,Qe.music("menu");let p=Ya(i);Dc((u||Nc(p).line).theme);let y=async()=>{if(Re.canInvite){await Re.invite(n,P("inviteText"))||At(P("inviteCode",{code:n}));return}let M=Re.inviteLink(n);try{await navigator.clipboard.writeText(M),At(P("copied"),"good")}catch{At(M)}},g=()=>{i.view="",ot===i&&$h()},m={s:i,list:s,isHost:a,selected:l,progress:p,enough:i.practice||s.length>=2,choose:M=>i.room.update({"meta/levelId":M}),go:M=>{i.theme=M,g()},again:g};if(ws(`lobby ${u?"incases":"inthemes"}`,_("header",{class:"lobbyhead"},u&&a?bt(`\u2190 ${P("themes")}`,()=>m.go(null),"quiet backlink"):bt(P(i.practice?"back":"leave"),Ts,"quiet backlink"),i.practice?null:_("div",{class:"roomcode"},_("span",null,P("room")),_("strong",null,n),bt(P(Re.canInvite?"inviteFriends":"copy"),y,"primary"))),i.practice?null:_("section",{class:"teamcard"},_("b",null,P("players",{n:s.length})),_("ul",{class:"team"},s.map(([M,A],T)=>_("li",null,_("span",{class:"lensdot",style:`background:${Dr[T%6]}`}),xi(A.name),M===t?` (${P("you")})`:"",M===r?` ${P("host")}`:"",A.voice?A.muted?" \u{1F507}":" \u{1F3A4}":""))),Re.voice?bt(i.voice.on?i.voice.muted?P("unmute"):P("mute"):P("voiceOn"),mm):null,_("p",{class:"small"},P(m.enough?"roomSaves":"waitFriends"))),c&&!a?_("p",{class:"notice"},P("steamOnly")):u?fM(u,m):a?dM(m):_("p",{class:"notice"},P("hostPicks"))),h){bs.querySelector(".lobby").scrollTop=f[0];let M=bs.querySelector(".cases");M&&(M.scrollTop=f[1])}}var vm=(i,e)=>Nc(e,ni().filter(t=>t.line===i));function dM({progress:i,choose:e,go:t,selected:n}){let s=Qi(),r=Pn(Fc()),a=o=>{Qe.play("paper"),t(o.id),(!n||Ir(n)!==o)&&e(vm(o,i).id)};return _("div",{class:"themes"},_("h1",{class:"title"},P("chooseTheme")),_("div",{class:"prints"},ns.map(o=>{let l=o.levels.reduce((u,d)=>u+(i[d.id]||0),0),c=o.levels.filter(u=>i[u.id]).length;return _("button",{class:"print","data-theme":o.id,style:xm(o.theme),onclick:()=>a(o)},o.picture?_("img",{src:o.picture,alt:"",width:640,height:800,loading:"lazy"}):_("i",{class:"noimg"}),_("b",null,Ce(o.name)),_("span",null,Ce(o.blurb)),_("em",null,P("themeDone",{n:c,total:o.levels.length}),_("span",{class:"stars"},_("i",{class:"on"})),`${l}/${o.levels.length*3}`))})),_("button",{class:"entry daily",onclick:()=>{Qe.play("paper"),t(r.line.home),e(r.id)}},_("b",null,P("daily")),_("span",null,`${Ce(r.name)} (${Ce(Ir(r).name)})`),Vh(s.daily[Cr()]||0)))}function fM(i,{s:e,isHost:t,selected:n,progress:s,enough:r,choose:a,again:o}){let l=Qi(),c=n&&Ir(n)===i?n:vm(i,s),u=(M,A,T,{open:R=!0,n:E}={})=>_("button",{class:"case","aria-pressed":String(M===c.id),disabled:!t||!R,title:R?null:P("locked"),onclick:()=>{Qe.play("paper"),a(M)}},E?_("i",null,String(E)):null,_("span",null,A),T),d=i.levels.map((M,A)=>{let T=t?Za(M.id):"open";return u(M.id,Ce(M.name),T==="open"?Vh(s[M.id]||0):_("span",{class:"locked"},P(T==="locked"?"lockedShort":T)),{open:T!=="locked",n:A+1})}),h=od(i)?_("div",{class:"random"},_("h3",null,P("cold")),_("p",{class:"small"},P("coldBlurb")),_("div",{class:"row"},[1,2,3].map(M=>_("button",{class:"case",disabled:!t,"aria-pressed":String(c.id.startsWith(`cold-${M}`)),onclick:()=>{Qe.play("paper"),a(`cold-${M}-${Nr()}-${i.id}`)}},P(`cold${M}`))))):null,f=c.line.id===i.id,p=t&&f&&Za(c.id)==="sealed",y=p?i.levels[c.index-1]:null,g=async()=>{await hm(c.id),ot===e&&e.state.meta.status==="lobby"&&o()},m=l.best[c.line.id==="cold"?"cold":c.id];return _("div",{class:"desk",style:xm(i.theme)},_("div",{class:"cases"},_("div",{class:"line"},_("h1",{class:"title"},Ce(i.name)),_("p",null,Ce(i.blurb))),t?null:_("p",{class:"small"},P("hostPicks")),d,h),_("aside",{class:"folder"},_("h2",null,Ce(c.name)),_("p",null,Ce(c.intro)),_("dl",null,_("dt",null,P("locks")),_("dd",null,String(c.puzzles.length)),_("dt",null,P("limit")),_("dd",null,Er(Pr(c))),m?[_("dt",null,P("best")),_("dd",null,Er(m))]:null),p?[_("p",{class:"small"},P("sealedNote",{name:Ce(y.name)})),bt(`\u25B6 ${P("unsealAd")}`,g,"primary big"),bt(P("unsealStars"),()=>a(y.id),"primary big")]:t?bt(r?P("start"):P("needTwo"),()=>Ar(c.id),"primary big",{disabled:!r||f&&!Oc(c.id,s)}):null))}function pM(){let i=ot,{state:e,uid:t}=i,n=e.meta.status==="won",s=Pn(e.meta.levelId),r=qh(e)===t,a=JSON.stringify(["results",e.meta.seed,e.meta.startedAt,r]);if(i.view===a)return;i.view=a;let o=Object.keys(e.wrong||{}).length,l=Object.values(e.hints||{}).map(D=>Object.keys(D||{}).filter(I=>D[I])),c=l.flat().length,u=l.flat().includes("3"),d=(e.meta.endedAt-e.meta.startedAt)/1e3,h=Pr(s)/2,f=n?u?1:1+(c===0?1:0)+(o<=1&&d<=h?1:0):0,p=`${e.meta.seed}:${e.meta.startedAt}`;if(n&&i.won!==p){i.won=p;let D=Th({level:s,stars:f,seconds:Math.round(d),mistakes:o,hints:c,players:i.practice?1:e.meta.roster.length,locks:s.puzzles.length});setTimeout(()=>um(D),1400),f===3&&Re.celebrate(),!i.practice&&ns.includes(s.line)&&f>(Ya(i)[s.id]||0)&&i.room.update({[`save/progress/${s.id}`]:f})}if(n&&ja(s.id==="tutorial"?"trained":"win"),r&&i.counted!==`${p}:${n}`){i.counted=`${p}:${n}`;let D=Bc(s);Xn(`${n?"win":"lose"}_${D}`),Xn(`hint_${D}`,c),n&&(Xn(`secs_${D}`,d),Xn(`stars_${D}`,f))}Qe.music("menu"),Qe.play(n?"win":"lose"),n&&setTimeout(()=>Qe.play("stamp"),350),Dc(s.line.theme);let y=s.id==="tutorial",g={...Ya(i)};n&&(g[s.id]=Math.max(f,g[s.id]||0));let m=s.line.levels[s.line.levels.findIndex(D=>D.id===s.id)+1],M=s.line.id==="daily",A=D=>Ar(D,{ad:!0}),T=!!(n&&m&&r&&Za(m.id,g)==="sealed"),R=async()=>{await hm(m.id)&&ot===i&&i.state.meta.status==="won"&&Ar(m.id)},E=async()=>{let D=P("shareText",{date:s.id.slice(6),stars:"\u2605".repeat(f)+"\u2606".repeat(3-f),time:Er(d)});try{await navigator.clipboard.writeText(D),At(P("copied"),"good")}catch{At(D)}},x=async()=>{let D=await Wh("rewarded");if(!ot)return;if(!D){At(P("adFailed"),"bad");return}let I=i.room.now();await i.room.update({"meta/status":"playing","meta/startedAt":e.meta.startedAt+(I-e.meta.endedAt),"meta/endedAt":null,"meta/bonus":(e.meta.bonus||0)+300})};if(y)return i.after??=()=>vi({solo:!0}),ws("results",_("section",{class:"folder report won"},_("h1",{class:"stamp"},P("trained")),_("p",{class:"story"},Ce(s.outro)),_("ul",{class:"learned"},["learn1","learn2","learn3"].map(D=>_("li",null,P(D)))),_("div",{class:"actions"},bt(P("startReal"),_m,"primary big"))));let w=()=>{i.theme=n&&!m&&s.line.id!=="cold"?null:void 0,i.room.update({...Tc,"meta/status":"lobby","meta/levelId":n&&m?m.id:s.id})};return ws("results",_("section",{class:`folder report ${n?"won":"lost"}`},_("p",{class:"casename"},Ce(s.name)),_("h1",{class:"stamp"},P(n?"won":"lost")),n?Vh(f):null,_("p",{class:"story"},n?Ce(s.outro):P("lostNote")),_("dl",null,_("dt",null,P("time")),_("dd",null,Er(d)),_("dt",null,P("mistakes")),_("dd",null,String(o)),_("dt",null,P("hintsUsed")),_("dd",null,String(c))),n&&f<3?_("p",{class:"small"},P("starRule")):null,_("div",{class:"actions"},r?[T?[_("p",{class:"small"},P("sealedNext",{name:Ce(m.name)})),bt(`\u25B6 ${P("unsealAd")}`,R,"primary big"),bt(P("unsealStars"),()=>Ar(s.id),"primary big")]:n&&m?bt(P("next"),()=>Ar(m.id,{ad:!0}),"primary big"):null,n&&M?bt(P("shareDaily"),E,"primary big"):null,n&&s.line.id==="cold"?bt(P("another"),()=>A(`cold-${s.id[5]}-${Nr()}-${s.line.home}`),"primary big"):null,n?null:bt(P("retry"),()=>A(s.id),"primary big"),!n&&i.practice&&Re.rewardedAds?bt(`\u25B6 ${P("moreTime")}`,x,"primary big"):null,n&&!T?bt(P("again"),()=>A(s.id)):null,bt(P("toLobby"),w)]:_("p",{class:"small"},P("waitHost")),bt(i.practice?P("home"):P("leave"),Ts,"quiet"))))}async function am(){if(!(Re.portal||Re.desktop||Hh==="dev"||ot))try{let{build:i}=await(await fetch("version.json",{cache:"no-store"})).json();i!==Hh&&!ot&&sessionStorage.getItem("echo-reloaded")!==i&&(sessionStorage.setItem("echo-reloaded",i),location.reload())}catch{}}function om(){ud({stats:Ss().stats,touch:Re.touch,lang:Di()}),Re.personalAds(Ss().ads===!0)}async function mM(){if(jp())return;await jh(),Sp(),_i().stats===!1&&Ss().stats===null&&Ac({stats:!1,ads:!1}),im(om),om(),Re.touch&&document.documentElement.classList.add("touch");let i=async()=>Re.storage.get("echo-name")||(await Re.username())?.slice(0,14)||`Agent${100+Math.floor(Math.random()*900)}`,e=String(Re.invitedRoom()).toUpperCase();Re.onInvite(async t=>vi({nick:await i(),code:String(t).toUpperCase()})),Ni(),Re.portal&&e?vi({nick:await i(),code:e}):Re.instantMultiplayer?vi({nick:await i(),create:!0}):e&&Pc(()=>Lc(e)),location.hash==="#cookies"&&(history.replaceState(null,"",location.pathname+location.search),!Re.portal&&!Re.desktop&&Rc(ot?null:Ni)),Re.loaded(),am(),document.addEventListener("visibilitychange",()=>{document.hidden||am()})}var gM={access:Za,get session(){return ot},startSolo:Gh,SPOTS:Sh,centreZ:Fn,getLevel:Pn,THEMES:sd,GENERATORS:nd,generate:id,documentView:bc,lockView:wc,allLevels:ni};Hh==="test"&&(window.__game=gM);mM();
/*! For license information please see app-OIAKVZVC.js.LEGAL.txt */
