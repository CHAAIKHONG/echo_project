import{a as Mp}from"./chunk-WOT6VMZA.js";var ft=null,Na={muteAudio:!1,disableChat:!1},Ru=new Set,Da=!1,pn=(i,e)=>{try{let t=i();return t?.catch&&t.catch(()=>{}),t}catch(t){return console.warn("platform:",t),e}};async function Cu(){}var Ye={settings:Na,onSettings:i=>Ru.add(i),voice:!0,portal:!1,desktop:!1,get language(){return(pn(()=>ft?.user.systemInfo?.locale)||navigator.language||"en").toLowerCase().startsWith("zh")?"zh":"en"},get touch(){let i=pn(()=>ft?.user.systemInfo?.device?.type);return i?i!=="desktop":matchMedia("(pointer: coarse)").matches},async username(){if(!ft)return null;try{return(await ft.user.getUser())?.username||null}catch{return null}},storage:{get:i=>pn(()=>ft?ft.data.getItem(i):localStorage.getItem(i),null),set:(i,e)=>pn(()=>ft?ft.data.setItem(i,e):localStorage.setItem(i,e))},loaded:()=>ft&&pn(()=>ft.game.loadingStop()),play(){ft&&!Da&&(Da=!0,pn(()=>ft.game.gameplayStart()))},pause(){ft&&Da&&(Da=!1,pn(()=>ft.game.gameplayStop()))},celebrate:()=>ft&&pn(()=>ft.game.happytime()),enterRoom:(i,e)=>ft&&pn(()=>ft.game.updateRoom({roomId:i,isJoinable:e,inviteParams:{room:i}})),leaveRoom:()=>ft&&pn(()=>ft.game.leftRoom()),inviteLink:i=>ft&&pn(()=>ft.game.inviteLink({room:i}))||`${location.origin}${location.pathname}?room=${i}`,invitedRoom:()=>ft&&pn(()=>ft.game.inviteParams?.room||ft.game.getInviteParam("room"))||new URLSearchParams(location.search).get("room")||"",onInvite:i=>ft&&pn(()=>ft.game.addJoinRoomListener(e=>e?.room&&i(e.room))),get instantMultiplayer(){return!!(ft&&pn(()=>ft.game.isInstantMultiplayer))},get rewardedAds(){return!!(ft&&!1)},ad(i,{onStart:e,onEnd:t}={}){return Promise.resolve(!1)}};var xr={apiKey:"AIzaSyCVHQS52T1sJ_RlDVVlaw6AMfu5JKqIK98",authDomain:"echo-project-83dc6.firebaseapp.com",databaseURL:"https://echo-project-83dc6-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"echo-project-83dc6",storageBucket:"echo-project-83dc6.firebasestorage.app",messagingSenderId:"575257815662",appId:"1:575257815662:web:64e51db38bbda16c5e147f"};var Iu=()=>Math.random().toString(36).slice(2,10);function Pu(i,e,t){let n=e.split("/"),s=i;for(let r of n.slice(0,-1))(typeof s[r]!="object"||s[r]===null)&&(s[r]={}),s=s[r];t===null?delete s[n.at(-1)]:s[n.at(-1)]=t}function dc(){let i=sessionStorage.getItem("echo-uid");i||sessionStorage.setItem("echo-uid",i="p"+Iu());let e=new BroadcastChannel("echo-rooms");for(let t of Object.keys(localStorage)){if(!t.startsWith("echo-room-"))continue;let n=JSON.parse(localStorage.getItem(t))?.meta?.createdAt||0;Date.now()-n>864e5&&localStorage.removeItem(t)}return{online:!1,uid:i,room(t){let n="echo-room-"+t,s=()=>JSON.parse(localStorage.getItem(n)||"null"),r=null,a=()=>r&&r(s()),o=d=>d.data===t&&a(),l=d=>{let h=s()||{};d(h),localStorage.setItem(n,JSON.stringify(h)),e.postMessage(t),queueMicrotask(a)},c={now:()=>Date.now(),get:async()=>s(),watch(d){r=d,e.addEventListener("message",o),queueMicrotask(a)},update:async d=>l(h=>Object.entries(d).forEach(([f,g])=>Pu(h,f,g))),async push(d,h){let f=Date.now().toString(36)+Iu();return await c.update({[`${d}/${f}`]:h}),f},present(){window.addEventListener("pagehide",u),c.update({[`players/${i}/online`]:!0})},async leave(d){window.removeEventListener("pagehide",u),e.removeEventListener("message",o),r=null,d==="room"?(localStorage.removeItem(n),e.postMessage(t)):await c.update(d==="player"?{[`players/${i}`]:null}:{[`players/${i}/online`]:!1,[`players/${i}/left`]:!0})}},u=()=>l(d=>d.players?.[i]&&Pu(d,`players/${i}/online`,!1));return c}}}async function Lu(i){let[{initializeApp:e},t,n]=await Promise.all([import("./index.esm-C42ARO3Z.js"),import("./index.esm-3JNVNFOK.js"),import("./index.esm-HJTJ7ULA.js")]),s=e(i),r=t.getAuth(s);await t.signInAnonymously(r);let a=r.currentUser.uid,o=n.getDatabase(s),l=0;return n.onValue(n.ref(o,".info/serverTimeOffset"),c=>{l=c.val()||0}),{online:!0,uid:a,room(c){let u=n.ref(o,"rooms/"+c),d=n.ref(o,`rooms/${c}/players/${a}/online`),h=[],f={now:()=>Date.now()+l,get:async()=>(await n.get(u)).val(),watch(g){h.push(n.onValue(u,x=>g(x.val())))},update:g=>n.update(u,g),async push(g,x){let m=n.push(n.ref(o,`rooms/${c}/${g}`));return await n.set(m,x),m.key},present(){h.push(n.onValue(n.ref(o,".info/connected"),async g=>{g.val()&&(await n.onDisconnect(d).set(!1),await n.set(d,!0))}))},async leave(g){h.forEach(x=>x()),h=[],await n.onDisconnect(d).cancel(),g==="room"?await n.remove(u):g==="player"?await n.remove(n.ref(o,`rooms/${c}/players/${a}`)):await f.update({[`players/${a}/online`]:!1,[`players/${a}/left`]:!0})}};return f}}}function vr(){let i="ABCDEFGHJKMNPQRSTUVWXYZ23456789";return Array.from({length:5},()=>i[Math.floor(Math.random()*i.length)]).join("")}var Sp={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]}]};function Du(i,e){let t=Math.random().toString(36).slice(2,10),n=new Map,s=new Set,r=null,a=!1,o=Promise.resolve(),l=(h,f,g,x)=>i.push(`signals/${h}`,{from:e,sid:t,toSid:f,type:g,data:JSON.stringify(x)});function c(h){let f=n.get(h);f&&(f.pc.close(),f.audio.remove(),n.delete(h))}function u(h,f){c(h);let g=new RTCPeerConnection(Sp),x=document.createElement("audio");x.autoplay=!0,document.body.append(x);let m={pc:g,audio:x,remoteSid:f,waiting:[]};return n.set(h,m),g.onicecandidate=p=>p.candidate&&l(h,f,"ice",p.candidate.toJSON()),g.ontrack=p=>{x.srcObject=p.streams[0]||new MediaStream([p.track]),x.play().catch(()=>{})},r&&r.getTracks().forEach(p=>g.addTrack(p,r)),m}async function d(h){if(h.toSid!==t)return;let f=JSON.parse(h.data),g=n.get(h.from);(!g||g.remoteSid!==h.sid)&&(g=u(h.from,h.sid));let{pc:x}=g;if(h.type==="ice"){x.remoteDescription?await x.addIceCandidate(f):g.waiting.push(f);return}h.type==="offer"&&!r&&x.addTransceiver("audio",{direction:"recvonly"}),await x.setRemoteDescription(f);for(let m of g.waiting.splice(0))await x.addIceCandidate(m);h.type==="offer"&&(await x.setLocalDescription(await x.createAnswer()),l(h.from,h.sid,"answer",x.localDescription.toJSON()))}return{muted:!1,get on(){return a},get listenOnly(){return a&&!r},async start(){try{r=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}})}catch{r=null}a=!0,await i.update({[`signals/${e}`]:null,[`players/${e}/voice`]:t})},toggleMute(){this.muted=!this.muted,r?.getAudioTracks().forEach(h=>{h.enabled=!this.muted}),i.update({[`players/${e}/muted`]:this.muted})},sync(h){if(!a)return;let f=h.players||{};for(let[g,x]of n){let m=f[g];(!m||!m.online||m.voice!==x.remoteSid)&&c(g)}for(let[g,x]of Object.entries(f)){if(g===e||!x.online||!x.voice||n.has(g)||e>g)continue;let m=u(g,x.voice);r||m.pc.addTransceiver("audio",{direction:"recvonly"}),o=o.then(async()=>{await m.pc.setLocalDescription(await m.pc.createOffer({offerToReceiveAudio:!0})),await l(g,x.voice,"offer",m.pc.localDescription.toJSON())}).catch(console.warn)}for(let[g,x]of Object.entries(h.signals?.[e]||{}))s.has(g)||(s.add(g),o=o.then(()=>d(x)).catch(console.warn),i.update({[`signals/${e}/${g}`]:null}))},stop(){a=!1,[...n.keys()].forEach(c),r?.getTracks().forEach(h=>h.stop()),r=null}}}function ci(i){let e=2166136261;for(let a of String(i))e=Math.imul(e^a.charCodeAt(0),16777619);let t=e>>>0,n=()=>{t=t+1831565813>>>0;let a=Math.imul(t^t>>>15,t|1);return a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296},s=a=>Math.floor(n()*a),r=a=>{let o=[...a];for(let l=o.length-1;l>0;l--){let c=s(l+1);[o[l],o[c]]=[o[c],o[l]]}return o};return{next:n,int:s,shuffle:r,pick:a=>a[s(a.length)],sample:(a,o)=>r(a).slice(0,o)}}var q=(i,e)=>({zh:i,en:e}),bp=(i,e)=>q([e?.zh,...i.map(t=>t.zh)].filter(Boolean).join(`
`),[e?.en,...i.map(t=>t.en)].filter(Boolean).join(`
`)),It=(i,e,t,n)=>({title:i,head:t,lines:e,body:bp(e,t),art:n});function Rn(i,e){let t=Math.max(1,Math.min(e,i.length)),n=Array.from({length:t},()=>[]);return i.forEach((s,r)=>n[r%t].push(s)),n}var Fa=[{id:"red",e:"\u{1F534}",zh:"\u7EA2",en:"Red"},{id:"blue",e:"\u{1F535}",zh:"\u84DD",en:"Blue"},{id:"yellow",e:"\u{1F7E1}",zh:"\u9EC4",en:"Yellow"},{id:"green",e:"\u{1F7E2}",zh:"\u7EFF",en:"Green"},{id:"white",e:"\u26AA",zh:"\u767D",en:"White"},{id:"purple",e:"\u{1F7E3}",zh:"\u7D2B",en:"Purple"}],Nu=["\u25B2","\u25A0","\u25CF","\u25C6","\u2605","\u271A","\u263E","\u2660","\u2663","\u2600"];function wp(i,e,{length:t=4}){let n=i.sample(Nu,t+4),s=i.sample([0,1,2,3,4,5,6,7,8,9],n.length),r=i.sample(n,t),a=i.shuffle(n.map((o,l)=>({g:o,d:s[l]})));return{title:q("\u7B26\u53F7\u5BC6\u7801\u9501","Glyph Lock"),lock:q(`\u9501\u4E0A\u9700\u8981 ${t} \u4F4D\u6570\u5B57\u3002\u9644\u8FD1\u6CA1\u6709\u4EFB\u4F55\u8BF4\u660E\u3002`,`The lock takes ${t} digits. No instructions nearby.`),input:{kind:"digits",length:t},answer:r.map(o=>s[n.indexOf(o)]).join(""),fragments:[It(q("\u78E8\u635F\u7684\u94ED\u724C","Worn plate"),[q(r.join("  "),r.join("  "))],q("\u5F00\u9501\u987A\u5E8F\uFF0C\u4ECE\u5DE6\u5230\u53F3","Unlock sequence, left to right"),{k:"plate",items:r}),...Rn(a,Math.max(2,e-1)).map((o,l)=>It(q(`\u5BF9\u7167\u8868\u6B8B\u9875 ${l+1}`,`Key page ${l+1}`),o.map(c=>q(`${c.g}  =  ${c.d}`,`${c.g}  =  ${c.d}`)),q("\u7B26\u53F7\u4EE3\u8868\u7684\u6570\u5B57","What each symbol stands for"),{k:"table",rows:o.map(c=>[c.g,String(c.d)])}))],hints:[q("\u6BCF\u4E2A\u4EBA\u624B\u4E0A\u7684\u8D44\u6599\u4E0D\u4E00\u6837\uFF0C\u5148\u628A\u770B\u5230\u7684\u4E1C\u897F\u5168\u90E8\u5FF5\u51FA\u6765\u3002","Everyone holds different material. Read all of it out loud first."),q("\u4E00\u4E2A\u4EBA\u6709\u7B26\u53F7\u7684\u987A\u5E8F\uFF0C\u5176\u4ED6\u4EBA\u6709\u7B26\u53F7\u5BF9\u5E94\u7684\u6570\u5B57\u3002","Someone has a sequence of symbols; others know which digit each symbol means."),q("\u7167\u94ED\u724C\u7684\u987A\u5E8F\uFF0C\u4E00\u4E2A\u7B26\u53F7\u6362\u4E00\u4E2A\u6570\u5B57\u3002\u5BF9\u7167\u8868\u91CC\u6709\u7528\u4E0D\u5230\u7684\u7B26\u53F7\u3002","Follow the plate order, swapping each symbol for its digit. Some table entries are unused.")]}}function Tp(i,e,{length:t=4}){let n=i.sample(Fa,t),s=i.shuffle(n),r=[i.int(10)];for(let o=1;o<t;o++)r.push(i.int(10));let a=n.map((o,l)=>{let c=l?r[l]-r[l-1]:r[0],u=l?{c:o.id,ref:n[l-1].id,d:c}:{c:o.id,v:c};if(l===0)return{row:u,l:q(`${o.e} ${o.zh} = ${r[0]}`,`${o.e} ${o.en} = ${r[0]}`)};let d=n[l-1],h=r[l]-r[l-1],f=h<0?"\u2212":"+";return{row:u,l:q(`${o.e} ${o.zh} = ${d.e} ${d.zh} ${f} ${Math.abs(h)}`,`${o.e} ${o.en} = ${d.e} ${d.en} ${f} ${Math.abs(h)}`)}});return{title:q("\u5F69\u8272\u6307\u793A\u9501","Colour Lock"),lock:q(`\u9501\u4E0A\u6709 ${t} \u4E2A\u6CA1\u6709\u6807\u8BB0\u7684\u8F6C\u8F6E\uFF0C\u6BCF\u4E2A 0\u20139\u3002`,`${t} unmarked dials, each 0\u20139.`),input:{kind:"digits",length:t},answer:s.map(o=>r[n.indexOf(o)]).join(""),fragments:[It(q("\u6307\u793A\u706F\u8BB0\u5F55","Lamp log"),[q(s.map(o=>o.e+o.zh).join(" \u2192 "),s.map(o=>o.e+" "+o.en).join(" \u2192 "))],q("\u8F6C\u8F6E\u4ECE\u5DE6\u5230\u53F3\u7684\u989C\u8272","Dial colours, left to right"),{k:"lamps",items:s.map(o=>o.id)}),...Rn(i.shuffle(a),Math.max(2,e-1)).map((o,l)=>It(q(`\u7EF4\u4FEE\u7B14\u8BB0 ${l+1}`,`Repair note ${l+1}`),o.map(c=>c.l),q("\u6BCF\u4E2A\u989C\u8272\u7684\u6570\u503C","The value of each colour"),{k:"colorfacts",rows:o.map(c=>c.row)}))],hints:[q("\u989C\u8272\u987A\u5E8F\u548C\u989C\u8272\u6570\u503C\u5728\u4E0D\u540C\u4EBA\u624B\u4E0A\u3002","The colour order and the colour values are held by different people."),q("\u5148\u627E\u76F4\u63A5\u5199\u660E\u6570\u5B57\u7684\u989C\u8272\uFF0C\u518D\u4E00\u4E2A\u63A5\u4E00\u4E2A\u63A8\u51FA\u5176\u4ED6\u989C\u8272\u3002","Start with the colour that has a plain number, then derive the others one by one."),q("\u7B97\u51FA\u6BCF\u4E2A\u989C\u8272\u540E\uFF0C\u6309\u6307\u793A\u706F\u8BB0\u5F55\u7684\u987A\u5E8F\u8F93\u5165\u3002","Once every colour has a value, enter them in the lamp-log order.")]}}var Ep=["ECHO","ORBIT","ALIBI","VAULT","SIGNAL","WITNESS","MEMORY","ESCAPE","PRISM","LANTERN","MIRROR","COMET"],Ap=(i,e)=>[...i].map(t=>String.fromCharCode((t.charCodeAt(0)-65+e+26)%26+65)).join("");function Rp(i,e,{words:t=Ep}){let n=i.pick(t),s=1+i.int(6),r=2+i.int(7),a=Ap(n,s),o=[{t:q("\u52A0\u5BC6\u7535\u6587","Encrypted message"),l:q(`\u5BC6\u6587\uFF1A${a}
\uFF08\u6BCF\u4E2A\u5B57\u6BCD\u88AB\u5F80\u540E\u79FB\u4E86\u540C\u6837\u7684\u683C\u6570\uFF09`,`Cipher: ${a}
(every letter was moved forward by the same amount)`),art:{k:"tiles",text:a,note:q("\u6BCF\u4E2A\u5B57\u6BCD\u88AB\u5F80\u540E\u79FB\u4E86\u540C\u6837\u7684\u683C\u6570","Every letter was moved forward by the same number of steps")}},{t:q("\u6495\u4E0B\u7684\u534A\u9875 A","Torn half A"),l:q(`\u79FB\u52A8\u683C\u6570 = \u7532 \u2212 \u4E59
\u7532 = ${s+r}`,`Shift = X \u2212 Y
X = ${s+r}`),art:{k:"big",rows:[q("\u79FB\u52A8\u683C\u6570 = \u7532 \u2212 \u4E59","Shift = X \u2212 Y"),q(`\u7532 = ${s+r}`,`X = ${s+r}`)]}},{t:q("\u6495\u4E0B\u7684\u534A\u9875 B","Torn half B"),l:q(`\u4E59 = ${r}`,`Y = ${r}`),art:{k:"big",rows:[q(`\u4E59 = ${r}`,`Y = ${r}`)]}},{t:q("\u5B57\u6BCD\u8868","Alphabet strip"),l:q(`A B C D E F G H I J K L M
N O P Q R S T U V W X Y Z
\u89E3\u5BC6\u65F6\u628A\u5B57\u6BCD\u5F80\u524D\u79FB\u56DE\u53BB\uFF0CA \u524D\u9762\u662F Z\u3002`,`A B C D E F G H I J K L M
N O P Q R S T U V W X Y Z
To decode, move letters back. Before A comes Z.`),art:{k:"alphabet",note:q("\u89E3\u5BC6\u65F6\u628A\u5B57\u6BCD\u5F80\u524D\u79FB\u56DE\u53BB\u3002A \u7684\u524D\u9762\u662F Z\u3002","To decode, step letters back. Before A comes Z.")}}];return{title:q("\u5BC6\u8BED\u7EC8\u7AEF","Cipher Terminal"),lock:q(`\u7EC8\u7AEF\u8981\u6C42\u8F93\u5165 ${n.length} \u4E2A\u82F1\u6587\u5B57\u6BCD\u3002`,`The terminal wants a ${n.length}-letter word.`),input:{kind:"letters",length:n.length},answer:n,fragments:o.map(l=>({title:l.t,body:l.l,lines:[l.l],art:l.art})),hints:[q("\u6709\u4E00\u4EFD\u662F\u5BC6\u6587\uFF0C\u53E6\u5916\u51E0\u4EFD\u544A\u8BC9\u4F60\u600E\u4E48\u89E3\u3002","One document is the message; the others explain how to decode it."),q("\u5148\u7B97\u51FA\u79FB\u52A8\u683C\u6570\uFF0C\u9700\u8981\u4E24\u4E2A\u4EBA\u7684\u6570\u5B57\u3002","Work out the shift first. It takes numbers from two different people."),q("\u5BC6\u6587\u6BCF\u4E2A\u5B57\u6BCD\u6CBF\u5B57\u6BCD\u8868\u5F80\u524D\u9000\u76F8\u540C\u683C\u6570\u3002","Step every cipher letter back through the alphabet by the shift.")]}}function Uu(i){return i.length<=1?[i]:i.flatMap((e,t)=>Uu([...i.slice(0,t),...i.slice(t+1)]).map(n=>[e,...n]))}function Cp(i,e,{items:t,title:n,lock:s,head:r}){let a=i.shuffle(t),o=(f,g)=>f.indexOf(g),l=[];for(let f of t){for(let g of t){if(f===g)continue;let x=o(a,f),m=o(a,g);x<m&&l.push({w:3,test:p=>o(p,f)<o(p,g),l:q(`\u300C${f.zh}\u300D\u5728\u300C${g.zh}\u300D\u4E4B\u524D\u3002`,`"${f.en}" comes before "${g.en}".`)}),x+1===m&&l.push({w:1,test:p=>o(p,f)+1===o(p,g),l:q(`\u300C${f.zh}\u300D\u7D27\u63A5\u7740\u5C31\u662F\u300C${g.zh}\u300D\u3002`,`"${g.en}" comes right after "${f.en}".`)}),Math.abs(x-m)>1&&f.id<g.id&&l.push({w:3,test:p=>Math.abs(o(p,f)-o(p,g))>1,l:q(`\u300C${f.zh}\u300D\u548C\u300C${g.zh}\u300D\u4E0D\u76F8\u90BB\u3002`,`"${f.en}" and "${g.en}" are not next to each other.`)})}o(a,f)!==0&&l.push({w:2,test:g=>o(g,f)!==0,l:q(`\u300C${f.zh}\u300D\u4E0D\u662F\u7B2C\u4E00\u4E2A\u3002`,`"${f.en}" is not first.`)}),o(a,f)!==t.length-1&&l.push({w:2,test:g=>o(g,f)!==t.length-1,l:q(`\u300C${f.zh}\u300D\u4E0D\u662F\u6700\u540E\u4E00\u4E2A\u3002`,`"${f.en}" is not last.`)})}let c=Uu(t),u=f=>c.filter(g=>f.every(x=>x.test(g))),d=[],h=c.length;for(let f of i.shuffle(l)){let g=u([...d,f]).length;if(g<h&&(d.push(f),h=g),h===1)break}for(let f of[...d]){let g=d.filter(x=>x!==f);u(g).length===1&&(d=g)}return{title:n,lock:s,input:{kind:"order",items:i.shuffle(t)},answer:a.map(f=>f.id).join(","),solver:{all:c,clues:d},fragments:Rn(d,Math.max(2,e)).map((f,g)=>It(q(`\u7247\u6BB5\u8BB0\u5F55 ${g+1}`,`Record ${g+1}`),f.map(x=>x.l),r)),hints:[q("\u6BCF\u6761\u7EBF\u7D22\u5355\u72EC\u90FD\u4E0D\u591F\uFF0C\u5168\u90E8\u5FF5\u51FA\u6765\u8BB0\u8FDB\u7B14\u8BB0\u672C\u3002","No single clue is enough. Read them all into the notebook."),q("\u5148\u627E\u201C\u8C01\u5728\u8C01\u4E4B\u524D\u201D\uFF0C\u6392\u51FA\u5927\u6982\u987A\u5E8F\uFF0C\u518D\u7528\u201C\u4E0D\u76F8\u90BB / \u7D27\u63A5\u7740\u201D\u8C03\u6574\u3002",'Build a rough order from the "before" clues, then refine with the adjacency ones.'),q("\u8BD5\u7740\u786E\u5B9A\u7B2C\u4E00\u4E2A\u662F\u8C01\uFF1A\u6392\u9664\u6240\u6709\u201C\u5728\u522B\u4EBA\u4E4B\u540E\u201D\u548C\u201C\u4E0D\u662F\u7B2C\u4E00\u201D\u7684\u3002",'Find the first one: rule out anything that follows something else or is "not first".')]}}function Ip(i,e){let t;for(;;){t=Array.from({length:5},()=>1+i.int(31));let o=new Set;for(let l=0;l<32;l++)o.add(t.reduce((c,u,d)=>l&1<<d?c^u:c,0));if(o.size===32)break}let n;do n=1+i.int(31);while([0,1,2,3,4].filter(o=>n&1<<o).length<2);let s=t.reduce((o,l,c)=>n&1<<c?o^l:o,0),r=o=>[0,1,2,3,4].filter(l=>o&1<<l).map(l=>l+1),a=[q(`\u9700\u8981\u4EAE\u8D77\u7684\u706F\uFF1A${r(s).join("\u3001")} \u53F7\uFF08\u5176\u4F59\u5FC5\u987B\u7184\u706D\uFF09
\u73B0\u5728\u6240\u6709\u706F\u90FD\u662F\u706D\u7684\u3002`,`Lamps that must be lit: ${r(s).join(", ")} (all others off).
Every lamp is currently off.`),...t.map((o,l)=>q(`\u5F00\u5173 ${"ABCDE"[l]}\uFF1A\u5207\u6362 ${r(o).join("\u3001")} \u53F7\u706F\uFF08\u4EAE\u53D8\u706D\u3001\u706D\u53D8\u4EAE\uFF09`,`Switch ${"ABCDE"[l]}: flips lamp ${r(o).join(", ")} (on\u2194off)`))];return{title:q("\u7535\u529B\u5F00\u5173\u677F","Power Board"),lock:q("\u4E94\u4E2A\u5F00\u5173 A\u2013E\uFF0C\u63A7\u5236\u4E94\u76CF\u706F\u3002\u628A\u8BE5\u62E8\u4E0B\u7684\u5F00\u5173\u62E8\u4E0B\uFF0C\u7136\u540E\u9001\u7535\u3002","Five switches A\u2013E drive five lamps. Flip the right ones, then power up."),input:{kind:"switches",length:5},answer:[0,1,2,3,4].map(o=>n&1<<o?"1":"0").join(""),fragments:Rn(a.map((o,l)=>({l:o,i:l})),Math.max(2,e)).map((o,l)=>It(q(`\u7EBF\u8DEF\u56FE ${l+1}`,`Wiring sheet ${l+1}`),o.map(c=>c.l),null,{k:"switchmap",target:o.some(c=>c.i===0)?r(s):null,rows:o.filter(c=>c.i>0).map(c=>({sw:"ABCDE"[c.i-1],lamps:r(t[c.i-1])}))})),hints:[q("\u628A\u4E94\u4E2A\u5F00\u5173\u5404\u63A7\u5236\u54EA\u4E9B\u706F\u5168\u90E8\u8BB0\u4E0B\u6765\u3002","Note down which lamps every switch controls."),q("\u540C\u4E00\u76CF\u706F\u88AB\u5207\u6362\u5076\u6570\u6B21\u7B49\u4E8E\u6CA1\u52A8\uFF0C\u5947\u6570\u6B21\u624D\u4F1A\u4EAE\u3002","A lamp flipped an even number of times stays off; odd lights it."),q("\u76EE\u6807\u706F\u8981\u88AB\u9009\u4E2D\u7684\u5F00\u5173\u5207\u6362\u5947\u6570\u6B21\uFF0C\u5176\u4ED6\u706F\u5076\u6570\u6B21\u3002\u4ECE\u53EA\u5F71\u54CD\u5C11\u6570\u706F\u7684\u5F00\u5173\u5F00\u59CB\u8BD5\u3002","Target lamps need an odd number of flips, the rest even. Start with switches that touch few lamps.")]}}var ps={A:"\xB7\u2212",B:"\u2212\xB7\xB7\xB7",C:"\u2212\xB7\u2212\xB7",D:"\u2212\xB7\xB7",E:"\xB7",F:"\xB7\xB7\u2212\xB7",G:"\u2212\u2212\xB7",H:"\xB7\xB7\xB7\xB7",I:"\xB7\xB7",K:"\u2212\xB7\u2212",L:"\xB7\u2212\xB7\xB7",M:"\u2212\u2212",N:"\u2212\xB7",O:"\u2212\u2212\u2212",P:"\xB7\u2212\u2212\xB7",R:"\xB7\u2212\xB7",S:"\xB7\xB7\xB7",T:"\u2212",U:"\xB7\xB7\u2212",V:"\xB7\xB7\xB7\u2212",W:"\xB7\u2212\u2212",Y:"\u2212\xB7\u2212\u2212"};function Pp(i,e,{words:t=["HELP","DOCK","FILE","CORE","BELL","SAFE","LAMP","VENT"]}){let n=i.pick(t),s=i.sample(Object.keys(ps).filter(o=>!n.includes(o)),6),r=i.shuffle([...new Set([...n,...s])]),a=[...n].map(o=>ps[o]).join("   /   ");return{title:q("\u4FE1\u53F7\u63A5\u6536\u673A","Signal Receiver"),lock:q(`\u63A5\u6536\u673A\u5728\u53CD\u590D\u64AD\u653E\u4E00\u6BB5\u4FE1\u53F7\uFF0C\u7B49\u5F85\u8F93\u5165 ${n.length} \u4E2A\u5B57\u6BCD\u7684\u56DE\u590D\u3002`,`The receiver loops a signal and waits for a ${n.length}-letter reply.`),input:{kind:"letters",length:n.length},answer:n,fragments:[It(q("\u4FE1\u53F7\u8BB0\u5F55\u7EB8","Signal tape"),[q(a,a)],q("\u6536\u5230\u7684\u4FE1\u53F7\uFF0C\u6BCF\u4E00\u683C\u662F\u4E00\u4E2A\u5B57\u6BCD","Received signal, one box per letter"),{k:"morse",code:[...n].map(o=>ps[o])}),...Rn(r,Math.max(2,e-1)).map((o,l)=>It(q(`\u7535\u7801\u8868\u6B8B\u9875 ${l+1}`,`Code sheet ${l+1}`),o.map(c=>q(`${c}   ${ps[c]}`,`${c}   ${ps[c]}`)),q("\u7535\u7801\u5BF9\u5E94\u7684\u5B57\u6BCD","Which letter each code means"),{k:"codes",rows:o.map(c=>[c,ps[c]])}))],hints:[q("\u4E00\u4E2A\u4EBA\u6709\u4FE1\u53F7\uFF0C\u5176\u4ED6\u4EBA\u6709\u7535\u7801\u8868\u3002","One of you has the signal, the others have the code sheets."),q("\u5FF5\u4FE1\u53F7\u65F6\u7528\u201C\u70B9\u201D\u548C\u201C\u5212\u201D\uFF0C\u4E00\u4E2A\u5B57\u6BCD\u4E00\u4E2A\u5B57\u6BCD\u5FF5\u3002",'Read it as "dot" and "dash", one letter at a time.'),q("\u6BCF\u7EC4\u70B9\u5212\u5728\u67D0\u5F20\u7535\u7801\u8868\u91CC\u53EA\u5BF9\u5E94\u4E00\u4E2A\u5B57\u6BCD\u3002","Each group matches exactly one letter on one of the sheets.")]}}function Lp(i,e,{words:t=["EXIT","DOOR","MOON","CLUE","NOVA","GATE","ROOM","TRUTH"]}){let n=i.pick(t),s=Array.from({length:25},()=>String.fromCharCode(65+i.int(26))),r=i.sample([...Array(25).keys()],n.length);[...n].forEach((l,c)=>{s[r[c]]=l});let a=l=>"ABCDE"[Math.floor(l/5)]+(l%5+1),o=[0,1,2,3,4].map(l=>{let c="ABCDE"[l]+" \u2502 "+s.slice(l*5,l*5+5).join("  ");return{r:l,l:q(c,c),cells:s.slice(l*5,l*5+5)}});return{title:q("\u5750\u6807\u50A8\u7269\u67DC","Grid Locker"),lock:q(`\u67DC\u95E8\u4E0A\u6709 ${n.length} \u4E2A\u5B57\u6BCD\u8F6C\u8F6E\u3002`,`The locker has ${n.length} letter wheels.`),input:{kind:"letters",length:n.length},answer:n,fragments:[It(q("\u4FBF\u7B7E","Sticky note"),[q(r.map(a).join("  \u2192  "),r.map(a).join("  \u2192  "))],q("\u6309\u987A\u5E8F\u8BFB\u8FD9\u4E9B\u683C\u5B50\u3002\u5B57\u6BCD\u662F\u884C\uFF0C\u6570\u5B57\u662F\u5217\u3002","Read these cells in order. The letter is the row, the number is the column."),{k:"tiles",list:r.map(a)}),...Rn(o,Math.max(2,e-1)).map((l,c)=>It(q(`\u5B57\u6BCD\u677F\u788E\u7247 ${c+1}`,`Letter board piece ${c+1}`),l.sort((u,d)=>u.r-d.r).map(u=>u.l),q("\u3000   1  2  3  4  5","      1  2  3  4  5"),{k:"board",rows:l.map(u=>({r:"ABCDE"[u.r],cells:u.cells}))}))],hints:[q("\u4FBF\u7B7E\u4E0A\u7684\u5750\u6807\u8981\u914D\u5408\u5B57\u6BCD\u677F\u4F7F\u7528\u3002","The coordinates go with the letter board."),q("\u5B57\u6BCD\u677F\u88AB\u5206\u6210\u51E0\u5757\uFF0C\u62A5\u5750\u6807\u7ED9\u62FF\u7740\u90A3\u4E00\u884C\u7684\u4EBA\u3002","The board is split up. Call each coordinate to whoever holds that row."),q("\u6BCF\u4E2A\u5750\u6807\u53D6\u4E00\u4E2A\u5B57\u6BCD\uFF0C\u6309\u4FBF\u7B7E\u987A\u5E8F\u62FC\u8D77\u6765\u3002","Take one letter per coordinate and spell them in note order.")]}}function Dp(i,e){let t=i.sample(Nu,4),n=t.map(()=>2+i.int(7)),[s,r,a,o]=t,[l,c,u,d]=n,h=x=>(x%10+10)%10,f=[{s:`${s} + ${r}`,v:l+c},{s:`${a} \xD7 ${o}`,v:u*d},{s:`${r} \xD7 ${a} \u2212 ${s}`,v:c*u-l},{s:`${o} + ${o} + ${s}`,v:d*2+l}],g=t.map((x,m)=>({g:x,v:n[m],l:q(`${x} = ${n[m]}`,`${x} = ${n[m]}`)}));return{title:q("\u6821\u51C6\u9762\u677F","Calibration Panel"),lock:q("\u9762\u677F\u8981\u6C42 4 \u4F4D\u6821\u51C6\u7801\u3002","The panel wants a 4-digit calibration code."),input:{kind:"digits",length:4},answer:f.map(x=>h(x.v)).join(""),fragments:[It(q("\u6821\u51C6\u516C\u5F0F","Calibration formula"),f.map((x,m)=>q(`\u7B2C ${m+1} \u4F4D = ${x.s}`,`Digit ${m+1} = ${x.s}`)),q("\u7ED3\u679C\u8D85\u8FC7\u4E00\u4F4D\u6570\u65F6\uFF0C\u53EA\u53D6\u4E2A\u4F4D\u3002","If a result has two digits, keep only the last one."),{k:"formula",rows:f.map(x=>x.s)}),...Rn(g,Math.max(2,e-1)).map((x,m)=>It(q(`\u5143\u4EF6\u6807\u7B7E ${m+1}`,`Part label ${m+1}`),x.map(p=>p.l),q("\u7B26\u53F7\u4EE3\u8868\u7684\u6570\u5B57","What each symbol stands for"),{k:"table",rows:x.map(p=>[p.g,String(p.v)])}))],hints:[q("\u516C\u5F0F\u91CC\u7684\u7B26\u53F7\u4EE3\u8868\u6570\u5B57\uFF0C\u6570\u503C\u5728\u522B\u4EBA\u624B\u4E0A\u3002","The symbols in the formula stand for numbers that others hold."),q("\u5148\u6536\u9F50\u56DB\u4E2A\u7B26\u53F7\u7684\u6570\u503C\u518D\u8BA1\u7B97\u3002","Collect all four symbol values before calculating."),q("\u5148\u4E58\u540E\u52A0\u51CF\uFF1B\u4E24\u4F4D\u6570\u53EA\u4FDD\u7559\u4E2A\u4F4D\u3002","Multiply before adding; keep only the last digit.")]}}function Np(i,e){let t=Fa.slice(0,4),n=h=>h.e+h.zh,s=h=>h.en.toLowerCase(),r=(h,f)=>h.map((g,x)=>g===f?x:-1).filter(g=>g>=0),a=(h,f,g)=>h===0?{test:x=>r(x,f).length===0?g:null,l:q(`\u5982\u679C\u6CA1\u6709${n(f)}\u7EBF\uFF0C\u526A\u7B2C ${g+1} \u6839\u3002`,`If there is no ${s(f)} wire, cut wire ${g+1}.`)}:h===1?{test:x=>r(x,f).length>1?r(x,f).at(-1):null,l:q(`\u5982\u679C${n(f)}\u7EBF\u4E0D\u6B62\u4E00\u6839\uFF0C\u526A\u6700\u540E\u4E00\u6839${f.zh}\u7EBF\u3002`,`If there is more than one ${s(f)} wire, cut the last ${s(f)} one.`)}:h===2?{test:x=>x.at(-1)===f?0:null,l:q(`\u5982\u679C\u6700\u540E\u4E00\u6839\u662F${n(f)}\u7EBF\uFF0C\u526A\u7B2C 1 \u6839\u3002`,`If the last wire is ${s(f)}, cut wire 1.`)}:{test:x=>r(x,f).length===1?r(x,f)[0]:null,l:q(`\u5982\u679C${n(f)}\u7EBF\u521A\u597D\u4E00\u6839\uFF0C\u5C31\u526A\u5B83\u3002`,`If there is exactly one ${s(f)} wire, cut it.`)},o,l,c;for(;;){o=Array.from({length:5},()=>i.pick(t));let h=i.shuffle([0,1,2,3]),f=i.shuffle(t);l=h.map((x,m)=>a(x,f[m],1+i.int(4)));let g=l.findIndex(x=>x.test(o)!==null);if(g>0){c=l[g].test(o);break}}let u=l.map((h,f)=>({i:f,l:q(`\u89C4\u5219 ${f+1}\uFF1A${h.l.zh}`,`Rule ${f+1}: ${h.l.en}`)})),d=o.map((h,f)=>q(`${f+1} \u53F7\u7EBF\uFF1A${n(h)}`,`Wire ${f+1}: ${h.e} ${h.en}`));return{title:q("\u8B66\u62A5\u7EBF\u8DEF","Alarm Wiring"),lock:q("\u6253\u5F00\u76D6\u677F\u662F 5 \u6839\u7EBF\u3002\u526A\u9519\u4F1A\u89E6\u53D1\u8B66\u62A5\u6263\u65F6\u95F4\u3002","Five wires behind the cover. Cutting the wrong one trips the alarm and costs time."),input:{kind:"choice",look:"wires",options:[0,1,2,3,4].map(h=>({id:String(h+1),zh:`\u526A\u7B2C ${h+1} \u6839`,en:`Cut wire ${h+1}`}))},answer:String(c+1),fragments:[It(q("\u63A5\u7EBF\u76D2\u5185\u90E8","Inside the junction box"),d,q("\u4ECE\u4E0A\u5230\u4E0B\u4E94\u6839\u7EBF","Five wires, top to bottom"),{k:"wires",items:o.map(h=>h.id)}),...Rn(u,Math.max(2,e-1)).map((h,f)=>It(q(`\u5B89\u5168\u624B\u518C ${f+1}`,`Safety manual ${f+1}`),h.map(g=>g.l),q("\u6309\u89C4\u5219\u7F16\u53F7\u4ECE\u5C0F\u5230\u5927\u68C0\u67E5\uFF0C\u53EA\u6267\u884C\u7B2C\u4E00\u6761\u7B26\u5408\u7684\u3002","Check rules in number order. Apply only the first that matches.")))],hints:[q("\u4E00\u4E2A\u4EBA\u770B\u5F97\u5230\u7EBF\uFF0C\u5176\u4ED6\u4EBA\u62FF\u7740\u624B\u518C\u3002","One of you sees the wires; the others hold the manual."),q("\u4ECE\u89C4\u5219 1 \u5F00\u59CB\u4F9D\u6B21\u68C0\u67E5\uFF0C\u4E0D\u8981\u8DF3\u3002","Start at rule 1 and go in order."),q("\u5148\u6570\u6E05\u695A\u6BCF\u79CD\u989C\u8272\u6709\u51E0\u6839\uFF0C\u518D\u5BF9\u7167\u89C4\u5219\u3002","Count how many wires there are of each colour, then check the rules.")]}}function Up(i,e,{people:t,traits:n,title:s,lock:r}){let a,o,l;for(;;){if(a=t.map(x=>({p:x,v:n.map(m=>i.int(m.values.length))})),new Set(a.map(x=>x.v.join())).size!==a.length)continue;l=i.pick(a);let h=[];n.forEach((x,m)=>x.values.forEach((p,y)=>{y!==l.v[m]&&h.push({test:E=>E.v[m]!==y,l:q(`\u76EE\u6807\u7684${x.zh}\u4E0D\u662F\u300C${p.zh}\u300D\u3002`,`The culprit's ${x.en} is not "${p.en}".`)})}));let f=x=>a.filter(m=>x.every(p=>p.test(m)));o=[];let g=a.length;for(let x of i.shuffle(h)){let m=f([...o,x]).length;if(m<g&&(o.push(x),g=m),g===1)break}for(let x of[...o]){let m=o.filter(p=>p!==x);f(m).length===1&&(o=m)}if(f(o).length===1&&o.length>=2)break}let c=a.map(h=>({r:h,l:q(`${h.p.zh}\uFF1A${n.map((f,g)=>`${f.zh} ${f.values[h.v[g]].zh}`).join("\uFF0C")}`,`${h.p.en}: ${n.map((f,g)=>`${f.en} ${f.values[h.v[g]].en}`).join(", ")}`)})),u=Math.max(1,Math.ceil(e/2)),d=Math.max(1,e-u);return{title:s,lock:r,input:{kind:"choice",options:t},answer:l.p.id,solver:{records:a,clues:o},fragments:[...Rn(c,u).map((h,f)=>It(q(`\u4EBA\u5458\u6863\u6848 ${f+1}`,`Personnel file ${f+1}`),h.map(g=>g.l),null,{k:"files",people:h.map(({r:g})=>({name:g.p,facts:n.map((x,m)=>[x,x.values[g.v[m]]])}))})),...Rn(o,d).map((h,f)=>It(q(`\u73B0\u573A\u8BC1\u636E ${f+1}`,`Evidence ${f+1}`),h.map(g=>g.l)))],hints:[q("\u6709\u4EBA\u62FF\u7740\u6863\u6848\uFF0C\u6709\u4EBA\u62FF\u7740\u8BC1\u636E\u3002","Some of you hold files, others hold evidence."),q("\u6BCF\u6761\u8BC1\u636E\u53EF\u4EE5\u6392\u9664\u6389\u4E00\u4E9B\u4EBA\u3002","Every piece of evidence eliminates someone."),q("\u9010\u6761\u6392\u9664\uFF0C\u6700\u540E\u53EA\u4F1A\u5269\u4E00\u4E2A\u4EBA\u3002","Eliminate one by one. Exactly one person remains.")]}}var Ua={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]};function Fp(i,e){let n=new Set,s=(p,y)=>`${p}>${y}`,r=new Set(["0,0"]),a=[[0,0]];for(;a.length;){let[p,y]=a.at(-1),E=Object.values(Ua).map(([R,T])=>[p+R,y+T]).filter(([R,T])=>R>=0&&T>=0&&R<5&&T<5&&!r.has(`${R},${T}`));if(!E.length){a.pop();continue}let b=i.pick(E);n.add(s([p,y],b)).add(s(b,[p,y])),r.add(b.join()),a.push(b)}let o=[i.int(5),0],l=[i.int(5),4],c=p=>{let y=o;for(let E of p){if(!Ua[E])return null;let b=[y[0]+Ua[E][0],y[1]+Ua[E][1]];if(!n.has(s(y,b)))return null;y=b}return y},u=[""],d=new Set([o.join()]),h="";for(;u.length;){let p=u.shift();if(c(p).join()===l.join()){h=p;break}for(let E of"UDLR"){let b=c(p+E);b&&!d.has(b.join())&&(d.add(b.join()),u.push(p+E))}}let f=[],g=[];for(let p=0;p<5;p++)for(let y=0;y<5;y++)y<4&&!n.has(s([p,y],[p,y+1]))&&f.push([p,y]),p<4&&!n.has(s([p,y],[p+1,y]))&&g.push([p,y]);let x=e>=4?2:1,m=[];for(let[p,y,E,b]of[["v",f,"\u7AD6\u5899\u56FE","Upright walls"],["h",g,"\u6A2A\u5899\u56FE","Level walls"]])for(let R=0;R<x;R++){let T=([I])=>x===1||(R===0?I<3:I>=3),_=y.filter(T),w=([I,B])=>"ABCDE"[I]+(B+1),N=p==="v"?q("\u53F3\u8FB9","right of"):q("\u4E0B\u8FB9","below");m.push(It(q(x===1?E:`${E} ${R+1}`,x===1?b:`${b} ${R+1}`),[q(_.map(I=>`${w(I)} ${N.zh}\u6709\u5899`).join("\uFF0C")||"\u6CA1\u6709\u5899",_.map(I=>`wall ${N.en} ${w(I)}`).join(", ")||"no walls")],p==="v"?q("\u8FD9\u5F20\u56FE\u53EA\u753B\u4E86\u7AD6\u7684\u5899","This sheet only shows upright walls"):q("\u8FD9\u5F20\u56FE\u53EA\u753B\u4E86\u6A2A\u7684\u5899","This sheet only shows level walls"),{k:"maze",size:5,kind:p,walls:_,rows:x===1?[0,4]:R===0?[0,2]:[3,4]}))}return{title:q("\u9ED1\u6697\u901A\u9053","The Dark Passage"),lock:q("\u8F93\u5165\u4ECE\u8D77\u70B9\u5230\u51FA\u53E3\u7684\u8DEF\u7EBF\u3002\u9762\u677F\u4E0A\u770B\u4E0D\u5230\u5899\uFF0C\u649E\u5899\u5C31\u8981\u91CD\u6765\u3002","Enter the route from start to exit. The panel does not show the walls, and hitting one resets it."),input:{kind:"maze",size:5,start:o,exit:l},answer:h,check:p=>p.length>0&&c(p)?.join()===l.join(),fragments:m,hints:[q("\u5899\u88AB\u5206\u5F00\u753B\u5728\u4E0D\u540C\u7684\u56FE\u4E0A\uFF0C\u8981\u5408\u8D77\u6765\u770B\u3002","The walls are split between sheets. You need all of them together."),q("\u4E00\u4E2A\u4EBA\u62A5\u884C\u8D70\u8DEF\u7EBF\uFF0C\u5176\u4ED6\u4EBA\u6BCF\u8D70\u4E00\u6B65\u5C31\u8BF4\u6709\u6CA1\u6709\u5899\u3002","One person calls the route while the others say whether each step is blocked."),q("\u4ECE\u51FA\u53E3\u5F80\u56DE\u627E\u901A\u5E38\u66F4\u5FEB\uFF0C\u6B7B\u8DEF\u4F1A\u5C11\u5F88\u591A\u3002","Working back from the exit is usually faster because there are fewer dead ends.")]}}function Op(i){let e=1+i.int(2),t={h:1+i.int(4),p:1+i.int(4)},n;do n={h:1+i.int(4),p:1+i.int(4)};while(t.h===n.h&&t.p===n.p);let s=(r,a)=>It(q(`${r} \u9891\u9053\u8BB0\u5F55\u7EB8`,`Channel ${r} trace`),[q(`\u6CE2\u5CF0\u9AD8 ${a.h} \u683C\uFF0C\u4E00\u5171 ${a.p} \u4E2A\u6CE2\u5CF0`,`Peaks are ${a.h} squares high, ${a.p} peaks in total`)],q("\u8BB0\u5F55\u4EEA\u753B\u4E0B\u7684\u6CE2\u5F62","The trace drawn by the recorder"),{k:"wave",h:a.h,p:a.p});return{title:q("\u9891\u7387\u8C03\u8C10\u5668","Frequency Tuner"),lock:q("\u628A A\u3001B \u4E24\u4E2A\u9891\u9053\u8C03\u5230\u6B63\u786E\u7684\u6CE2\u5F62\u3002","Tune channels A and B to the right waveforms."),input:{kind:"wave"},answer:[t.h,t.p+e,n.h,n.p+e].join(""),fragments:[s("A",t),s("B",n),It(q("\u8BB0\u5F55\u4EEA\u8BF4\u660E","Recorder manual"),[q(`\u8BB0\u5F55\u4EEA\u8D70\u7EB8\u592A\u6162\u3002\u771F\u6B63\u7684\u4FE1\u53F7\uFF0C\u6BCF\u4E2A\u9891\u9053\u90FD\u6BD4\u7EB8\u4E0A\u591A ${e} \u4E2A\u6CE2\u5CF0\u3002\u9AD8\u5EA6\u662F\u51C6\u7684\u3002`,`The recorder runs slow. On every channel the real signal has ${e} more ${e===1?"peak":"peaks"} than the paper shows. The height is accurate.`)])],hints:[q("\u63CF\u8FF0\u6CE2\u5F62\u65F6\u8BF4\u4E24\u4EF6\u4E8B\uFF1A\u6CE2\u5CF0\u6709\u51E0\u683C\u9AD8\u3001\u4E00\u5171\u51E0\u4E2A\u6CE2\u5CF0\u3002","Describe a trace with two numbers: how many squares high, and how many peaks."),q("\u6709\u4E00\u4EFD\u8BF4\u660E\u4E66\u63D0\u5230\u7EB8\u4E0A\u7684\u8BB0\u5F55\u4E0D\u5B8C\u5168\u51C6\u786E\u3002","One document says the paper is not quite accurate."),q("\u9AD8\u5EA6\u7167\u6284\uFF0C\u6CE2\u5CF0\u6570\u91CF\u8981\u52A0\u4E0A\u8BF4\u660E\u4E66\u5199\u7684\u6570\u5B57\u3002","Copy the height as it is. Add the number from the manual to the peak count.")]}}function Bp(i){let e=i.sample([q("\u5927\u5385\u7684\u949F","the hall clock"),q("\u4E66\u623F\u7684\u949F","the study clock"),q("\u53A8\u623F\u7684\u949F","the kitchen clock"),q("\u697C\u68AF\u95F4\u7684\u949F","the stairwell clock")],2),t=(u,d)=>5*(u+i.int(d-u+1)),n=5*i.int(144),s=e.map(()=>t(2,7)*(i.next()<.5?-1:1)),r=t(2,11)*(i.next()<.5?-1:1),a=((n-s[0]+r)%720+720)%720,o=u=>`${Math.floor(u/60)||12}:${String(u%60).padStart(2,"0")}`,l=u=>u[0].toUpperCase()+u.slice(1),c=u=>q(`${e[u].zh}${s[u]>0?"\u5FEB":"\u6162"} ${Math.abs(s[u])} \u5206\u949F\u3002`,`${l(e[u].en)} is ${Math.abs(s[u])} minutes ${s[u]>0?"fast":"slow"}.`);return{title:q("\u505C\u4F4F\u7684\u949F","The Stopped Clock"),lock:q("\u628A\u6307\u9488\u62E8\u5230\u4E8B\u4EF6\u771F\u6B63\u53D1\u751F\u7684\u65F6\u95F4\u3002","Set the hands to the time it really happened."),input:{kind:"clock"},answer:String(a),fragments:[It(q("\u73B0\u573A\u7167\u7247","Photo of the scene"),[q(`${e[0].zh}\u663E\u793A ${o(n)}`,`${l(e[0].en)} shows ${o(n)}`)],q(`\u7167\u7247\u91CC\u62CD\u5230${e[0].zh}`,`The photo shows ${e[0].en}`),{k:"clock",m:n}),It(q("\u949F\u8868\u5320\u7684\u7B14\u8BB0","Clockmaker's notes"),i.shuffle([c(0),c(1)])),It(q("\u8BC1\u4EBA\u53E3\u4F9B","Witness statement"),[q(`\u201C\u7167\u7247\u662F\u5728\u4E8B\u60C5\u53D1\u751F${r>0?"\u4E4B\u524D":"\u4E4B\u540E"} ${Math.abs(r)} \u5206\u949F\u62CD\u7684\u3002\u201D`,`"The photo was taken ${Math.abs(r)} minutes ${r>0?"before":"after"} it happened."`)])],hints:[q("\u7167\u7247\u91CC\u7684\u949F\u4E0D\u4E00\u5B9A\u51C6\u3002","The clock in the photo may not be right."),q("\u5148\u4FEE\u6B63\u949F\u7684\u8BEF\u5DEE\uFF0C\u5F97\u5230\u62CD\u7167\u7684\u771F\u5B9E\u65F6\u95F4\uFF0C\u518D\u52A0\u51CF\u53E3\u4F9B\u91CC\u7684\u5206\u949F\u3002","Correct the clock first to get the real time of the photo, then apply the minutes from the statement."),q("\u949F\u5FEB\u4E86\u5C31\u8981\u51CF\uFF0C\u6162\u4E86\u5C31\u8981\u52A0\u3002\u7167\u7247\u5728\u4E8B\u53D1\u4E4B\u524D\u62CD\uFF0C\u4E8B\u53D1\u5C31\u66F4\u665A\u3002","If the clock is fast, subtract; if slow, add. If the photo was taken before, the event is later.")]}}function kp(i){let e=[...Array(16).keys()],t=[{f:(c,u)=>c&&u,zh:"\u4E24\u5F20\u5361\u90FD\u6709\u6D1E\u7684\u4F4D\u7F6E\u624D\u4EAE\u3002",en:"Light a cell only if both cards have a hole there."},{f:(c,u)=>c!==u,zh:"\u521A\u597D\u53EA\u6709\u4E00\u5F20\u5361\u6709\u6D1E\u7684\u4F4D\u7F6E\u624D\u4EAE\u3002",en:"Light a cell only if exactly one card has a hole there."},{f:(c,u)=>c&&!u,zh:"A \u5361\u6709\u6D1E\u3001B \u5361\u6CA1\u6709\u6D1E\u7684\u4F4D\u7F6E\u624D\u4EAE\u3002",en:"Light a cell only if card A has a hole and card B does not."}],n,s,r,a;do n=new Set(i.sample(e,6+i.int(3))),s=new Set(i.sample(e,6+i.int(3))),r=i.pick(t),a=e.filter(c=>r.f(n.has(c),s.has(c)));while(a.length<3||a.length>8);let o=c=>"ABCD"[Math.floor(c/4)]+(c%4+1),l=(c,u)=>It(q(`\u6253\u5B54\u5361 ${c}`,`Punch card ${c}`),[q([...u].sort((d,h)=>d-h).map(o).join(" "),[...u].sort((d,h)=>d-h).map(o).join(" "))],q("\u6709\u6D1E\u7684\u4F4D\u7F6E","Where the holes are"),{k:"punch",id:c,holes:[...u]});return{title:q("\u6253\u5B54\u5361\u8BFB\u53D6\u673A","Punch Card Reader"),lock:q("\u5728 4\xD74 \u9762\u677F\u4E0A\u70B9\u4EAE\u6B63\u786E\u7684\u683C\u5B50\u3002","Light the right cells on the 4\xD74 panel."),input:{kind:"punch"},answer:e.map(c=>a.includes(c)?"1":"0").join(""),fragments:[l("A",n),l("B",s),It(q("\u8BFB\u53D6\u89C4\u5219","Reader rule"),[q(r.zh,r.en)])],hints:[q("\u4E24\u5F20\u5361\u7684\u6D1E\u4E0D\u4E00\u6837\uFF0C\u8FD8\u6709\u4E00\u6761\u89C4\u5219\u544A\u8BC9\u4F60\u4EEC\u600E\u4E48\u53E0\u3002","The two cards differ, and a rule tells you how to combine them."),q("\u7528 A1\u3001B3 \u8FD9\u6837\u7684\u5750\u6807\uFF0C\u4E00\u884C\u4E00\u884C\u5730\u5BF9\u3002","Use coordinates like A1 or B3 and compare row by row."),q("\u5148\u628A\u4E24\u5F20\u5361\u7684\u6D1E\u90FD\u5199\u8FDB\u7B14\u8BB0\u672C\uFF0C\u518D\u6309\u89C4\u5219\u6311\u51FA\u8981\u4EAE\u7684\u683C\u5B50\u3002","Write both sets of holes in the notebook, then apply the rule to choose the cells.")]}}var ms=[{id:"hat",values:[["\u6CA1\u6234\u5E3D\u5B50","was bareheaded"],["\u6234\u7740\u793C\u5E3D","wore a brimmed hat"],["\u6234\u7740\u6BDB\u7EBF\u5E3D","wore a knitted cap"]]},{id:"eyes",values:[["\u6CA1\u6234\u773C\u955C","had no glasses"],["\u6234\u5706\u6846\u773C\u955C","wore round glasses"],["\u6234\u65B9\u6846\u773C\u955C","wore square glasses"]]},{id:"beard",values:[["\u6CA1\u6709\u80E1\u5B50","was clean-shaven"],["\u7559\u7740\u5C0F\u80E1\u5B50","had a moustache"],["\u6EE1\u8138\u5927\u80E1\u5B50","had a full beard"]]},{id:"neck",values:[["\u7CFB\u7740\u9886\u5E26","wore a tie"],["\u6253\u7740\u9886\u7ED3","wore a bow tie"],["\u56F4\u7740\u56F4\u5DFE","wore a scarf"]]}];function zp(i,e,{title:t,lock:n}){let s,r,a;for(;;){if(s=Array.from({length:6},(u,d)=>({id:String(d+1),v:ms.map(h=>i.int(h.values.length))})),new Set(s.map(u=>u.v.join())).size!==6)continue;r=i.pick(s);let l=u=>s.filter(d=>u.every(h=>h.test(d)));a=[];let c=6;for(let u of i.shuffle([0,1,2,3])){let d=r.v[u],[h,f]=ms[u].values[d],g={test:m=>m.v[u]===d,l:q(`\u201C\u90A3\u4E2A\u4EBA${h}\u3002\u201D`,`"The person ${f}."`)},x=l([...a,g]).length;if(x<c&&(a.push(g),c=x),c===1)break}if(c===1&&a.length>=2)break}let o=e>=4?3:2;return{title:t||q("\u8BA4\u4EBA\u5899","The Line-up"),lock:n||q("\u53E3\u4F9B\u6307\u7684\u662F\u51E0\u53F7\uFF1F","Which number do the witnesses describe?"),input:{kind:"choice",look:"numbers",options:s.map(l=>({id:l.id,zh:`${l.id} \u53F7`,en:`Number ${l.id}`}))},answer:r.id,solver:{records:s.map(l=>({...l,p:l})),clues:a},fragments:[...Rn(s,o).map((l,c)=>It(q(`\u7167\u7247\u677F ${c+1}`,`Photo board ${c+1}`),l.map(u=>q(`${u.id} \u53F7\uFF1A${u.v.map((d,h)=>ms[h].values[d][0]).join("\uFF0C")}`,`Number ${u.id}: ${u.v.map((d,h)=>ms[h].values[d][1]).join(", ")}`)),null,{k:"faces",faces:l})),...Rn(a,2).map((l,c)=>It(q(`\u76EE\u51FB\u8005 ${c+1}`,`Eyewitness ${c+1}`),l.map(u=>u.l)))],hints:[q("\u6709\u4EBA\u770B\u5F97\u5230\u7167\u7247\uFF0C\u6709\u4EBA\u542C\u5230\u4E86\u53E3\u4F9B\u3002","Some of you have the photos, others have the statements."),q("\u4E00\u6761\u4E00\u6761\u5FF5\u53E3\u4F9B\uFF0C\u628A\u4E0D\u7B26\u5408\u7684\u53F7\u7801\u5212\u6389\u3002","Read the statements one at a time and cross out numbers that do not match."),q("\u7559\u610F\u56DB\u6837\u4E1C\u897F\uFF1A\u5E3D\u5B50\u3001\u773C\u955C\u3001\u80E1\u5B50\u3001\u8116\u5B50\u3002","Four things matter: hat, glasses, beard and what is around the neck.")]}}var fc={glyph:wp,colors:Tp,cipher:Rp,order:Cp,switches:Ip,morse:Pp,grid:Lp,math:Dp,wires:Np,culprit:Up,maze:Fp,wave:Op,clock:Bp,punch:kp,lineup:zp};function Oa(i,e,t,n={}){return fc[i](ci(e),Math.max(2,Math.min(6,t)),n)}var fe=(i,e)=>({zh:i,en:e}),St=(i,e,t)=>({id:i,zh:e,en:t}),yr=(i,e,t,n)=>({id:i,zh:e,en:t,values:n.map(([s,r])=>fe(s,r))}),Gp=[St("a","\u7B2C\u4E00\u6B21\u5B9E\u9A8C","First trial"),St("b","\u56DE\u58F0\u51FA\u73B0","The echo appears"),St("c","\u7814\u7A76\u5458\u5931\u8E2A","The disappearance"),St("d","\u6863\u6848\u5C01\u5B58","Archive sealed")],Hp=[St("a","\u4E3B\u7535\u6E90","Main power"),St("b","\u51B7\u5374\u6CF5","Coolant pump"),St("c","\u6C27\u6C14\u5FAA\u73AF","Oxygen loop"),St("d","\u5BFC\u822A\u7535\u8111","Nav computer"),St("e","\u8231\u95E8\u63A7\u5236","Hatch control")],Fu=[St("a","\u665A\u5BB4\u7ED3\u675F","Dinner ends"),St("b","\u706F\u5149\u7184\u706D","Lights go out"),St("c","\u73BB\u7483\u788E\u88C2","Glass breaks"),St("d","\u949F\u6572\u5341\u4E8C\u4E0B","Clock strikes twelve"),St("e","\u540E\u95E8\u6253\u5F00","Back door opens")],Vp=[St("a","\u8BB0\u5F55","Record"),St("b","\u590D\u5236","Copy"),St("c","\u56DE\u653E","Replay"),St("d","\u7BE1\u6539","Alter"),St("e","\u6E05\u9664","Erase")],$i={archive:{kit:"archive",floor:7031344,wall:9206364,trim:4862242,accent:15245898,fog:1314314,lamp:16767392,sky:7308984,window:"none",rug:5907494,ambient:.9,exposure:1.1,music:"archive"},station:{kit:"station",floor:3951193,wall:7636890,trim:4609642,accent:3524840,fog:396052,lamp:14086655,sky:5015256,window:"stars",ambient:.75,exposure:1.05,music:"station"},detective:{kit:"noir",floor:12168600,wall:4009813,motif:7034256,trim:3809314,accent:14705278,fog:919828,lamp:16763274,sky:8360924,window:"rain",rug:3807806,curtain:7216950,ambient:.8,exposure:1.12,music:"noir"}},Mr=[{id:"archive",name:fe("\u56DE\u58F0\u6863\u6848","The Echo Archive"),blurb:fe("\u4E00\u5EA7\u5E9F\u5F03\u7684\u7814\u7A76\u6863\u6848\u9986\uFF0C\u4ECD\u5728\u91CD\u590D\u67D0\u4E2A\u4EBA\u7684\u58F0\u97F3\u3002","An abandoned research archive still repeats someone's voice."),theme:$i.archive,levels:[{id:"archive-1",name:fe("\u5931\u8E2A\u7684\u7814\u7A76\u5458","The Missing Researcher"),intro:fe("\u6797\u535A\u58EB\u5931\u8E2A\u4E09\u5929\u4E86\u3002\u4F60\u4EEC\u8FDB\u5165\u6863\u6848\u9986\uFF0C\u8EAB\u540E\u7684\u95E8\u81EA\u52A8\u9501\u4E0A\u3002","Dr. Lin has been missing for three days. You enter the archive and the door locks behind you."),outro:fe("\u6700\u540E\u4E00\u95F4\u623F\u91CC\u53EA\u6709\u4E00\u5F20\u5DE5\u724C\uFF0C\u80CC\u9762\u5199\u7740\uFF1A\u201C\u56DE\u58F0\u4E0D\u662F\u58F0\u97F3\uFF0C\u662F\u8BB0\u5FC6\u3002\u201D",'The last room holds only a name badge. On the back: "The echo is not a sound. It is a memory."'),memo:fe("\u6797\u535A\u58EB\u7684\u5F55\u97F3\uFF0C\u7B2C 1 \u6BB5\uFF1A\u201C\u6211\u5BF9\u7740\u7A7A\u623F\u95F4\u8BF4\u4E86\u665A\u5B89\u3002\u7B2C\u4E8C\u5929\u65E9\u4E0A\uFF0C\u623F\u95F4\u56DE\u7B54\u4E86\u6211\u3002\u201D",'Dr. Lin, recording 1: "I said goodnight to an empty room. In the morning, the room answered."'),puzzles:[{type:"glyph",params:{length:4}},{type:"colors",params:{length:4}}]},{id:"archive-2",name:fe("\u5C01\u5B58\u5C42","The Sealed Floor"),intro:fe("\u5730\u4E0B\u5C01\u5B58\u5C42\u7684\u5F55\u97F3\u5E26\u88AB\u6253\u4E71\u4E86\u3002\u53EA\u6709\u6309\u6B63\u786E\u987A\u5E8F\u64AD\u653E\uFF0C\u95E8\u624D\u4F1A\u5F00\u3002","The tapes on the sealed floor are out of order. Only the right sequence opens the way."),outro:fe("\u5F55\u97F3\u7684\u6700\u540E\uFF0C\u6797\u535A\u58EB\u8BF4\uFF1A\u201C\u5982\u679C\u4F60\u542C\u5230\u8FD9\u91CC\uFF0C\u5B83\u5DF2\u7ECF\u8BB0\u4F4F\u4F60\u4E86\u3002\u201D",'At the end of the tape Dr. Lin says: "If you hear this, it already remembers you."'),memo:fe("\u6797\u535A\u58EB\u7684\u5F55\u97F3\uFF0C\u7B2C 2 \u6BB5\uFF1A\u201C\u5B83\u5B66\u4F1A\u4E86\u6211\u7684\u7B11\u58F0\u3002\u5B66\u5F97\u6BD4\u6211\u8FD8\u50CF\u3002\u201D",'Dr. Lin, recording 2: "It has learned my laugh. It does it better than I do."'),puzzles:[{type:"order",params:{items:Gp,title:fe("\u5F55\u97F3\u5E26\u673A","Tape Deck"),lock:fe("\u6309\u4E8B\u4EF6\u53D1\u751F\u987A\u5E8F\u64AD\u653E\u56DB\u5377\u5F55\u97F3\u5E26\u3002","Play the four tapes in the order the events happened.")}},{type:"cipher",params:{words:["ECHO","VAULT","MEMORY","MIRROR"]}},{type:"maze",params:{}}]},{id:"archive-3",name:fe("\u56DE\u58F0\u6838\u5FC3","The Echo Core"),intro:fe("\u6838\u5FC3\u673A\u623F\u5728\u4F60\u4EEC\u811A\u4E0B\u3002\u5B83\u4F1A\u6A21\u4EFF\u4F60\u4EEC\u8BF4\u8FC7\u7684\u8BDD\u3002\u5C0F\u5FC3\u5206\u8FA8\u3002","The core room hums below you. It imitates what you say. Listen carefully."),outro:fe("\u6838\u5FC3\u505C\u6B62\u8FD0\u8F6C\u3002\u65E0\u7EBF\u7535\u91CC\u4F20\u6765\u6797\u535A\u58EB\u7684\u58F0\u97F3\uFF0C\u8FD9\u4E00\u6B21\uFF0C\u4E0D\u662F\u56DE\u653E\u3002","The core goes silent. Dr. Lin's voice comes over the radio, and this time it is not a replay."),memo:fe("\u6797\u535A\u58EB\u7684\u5F55\u97F3\uFF0C\u7B2C 3 \u6BB5\uFF1A\u201C\u522B\u5173\u6389\u5B83\u3002\u5148\u95EE\u5B83\uFF0C\u5B83\u5728\u6A21\u4EFF\u8C01\u3002\u201D",'Dr. Lin, recording 3: "Do not switch it off. First ask it who it is imitating."'),puzzles:[{type:"morse",params:{words:["CORE","FILE","BELL","SAFE"]}},{type:"punch",params:{}},{type:"switches",params:{}},{type:"order",params:{items:Vp,title:fe("\u6838\u5FC3\u6307\u4EE4\u5E8F\u5217","Core Command Sequence"),lock:fe("\u6309\u6B63\u786E\u987A\u5E8F\u8F93\u5165\u4E94\u6761\u6307\u4EE4\u6765\u5173\u95ED\u6838\u5FC3\u3002","Enter the five commands in order to shut the core down.")}}]}]},{id:"station",name:fe("\u6781\u5149\u7A7A\u95F4\u7AD9","Station Aurora"),blurb:fe("\u7A7A\u95F4\u7AD9\u5931\u8054\uFF0C\u6C27\u6C14\u5728\u51CF\u5C11\u3002\u9760\u901A\u8BAF\u628A\u5B83\u4FEE\u597D\u3002","The station has gone dark and the air is thinning. Talk your way out."),theme:$i.station,levels:[{id:"station-1",name:fe("\u5168\u7AD9\u65AD\u7535","Blackout"),intro:fe("\u4E00\u573A\u649E\u51FB\u4E4B\u540E\uFF0C\u6574\u4E2A\u7A7A\u95F4\u7AD9\u65AD\u7535\u4E86\u3002\u5148\u628A\u706F\u70B9\u4EAE\u3002","After an impact the whole station lost power. Get the lights back."),outro:fe("\u7535\u529B\u6062\u590D\u3002\u76D1\u63A7\u663E\u793A\uFF1A\u649E\u51FB\u4E4B\u524D\uFF0C\u6709\u4EBA\u4ECE\u5185\u90E8\u6253\u5F00\u8FC7\u8D27\u8231\u3002","Power returns. The logs show someone opened the cargo bay from inside before the impact."),memo:fe("\u8239\u5458\u65E5\u5FD7 211\uFF1A\u201C\u591C\u73ED\u65F6\u542C\u89C1\u6709\u4EBA\u6572\u8231\u95E8\u3002\u4ECE\u5916\u9762\u6572\u3002\u201D",'Crew log 211: "On night shift I heard knocking on the hatch. From the outside."'),puzzles:[{type:"wave",params:{}},{type:"math",params:{}}]},{id:"station-2",name:fe("\u6C27\u6C14\u8231","Oxygen Deck"),intro:fe("\u6C27\u6C14\u5FAA\u73AF\u505C\u4E86\u3002\u91CD\u542F\u987A\u5E8F\u9519\u4E00\u6B65\uFF0C\u7CFB\u7EDF\u5C31\u4F1A\u9501\u6B7B\u3002","The oxygen loop is down. One wrong restart step and it locks up."),outro:fe("\u7A7A\u6C14\u56DE\u6765\u4E86\u3002\u901A\u8BAF\u9635\u5217\u6536\u5230\u4E00\u6BB5\u6765\u81EA\u7A7A\u8231\u7684\u6C42\u6551\u4FE1\u53F7\u3002","Air flows again. The array picks up a distress call from an empty module."),memo:fe("\u8239\u5458\u65E5\u5FD7 214\uFF1A\u201C\u540D\u5355\u4E0A\u6709\u516D\u4E2A\u4EBA\u3002\u6C27\u6C14\u7684\u6D88\u8017\u91CF\u662F\u4E03\u4E2A\u4EBA\u7684\u3002\u201D",'Crew log 214: "There are six names on the roster. We are using oxygen for seven."'),puzzles:[{type:"order",params:{items:Hp,title:fe("\u91CD\u542F\u63A7\u5236\u53F0","Restart Console"),lock:fe("\u6309\u6B63\u786E\u987A\u5E8F\u542F\u52A8\u4E94\u4E2A\u7CFB\u7EDF\u3002","Start the five systems in the right order.")}},{type:"wires",params:{}},{type:"morse",params:{words:["HELP","DOCK","VENT","LAMP"]}}]},{id:"station-3",name:fe("\u9003\u751F\u8231","Escape Pod"),intro:fe("\u53CD\u5E94\u5806\u8FC7\u70ED\u3002\u9003\u751F\u8231\u53EA\u8BA4\u5F97\u5B8C\u6574\u7684\u53D1\u5C04\u6388\u6743\u3002","The reactor is overheating. The pod only accepts a complete launch authorisation."),outro:fe("\u9003\u751F\u8231\u8131\u79BB\u3002\u8237\u7A97\u5916\uFF0C\u7A7A\u95F4\u7AD9\u7684\u706F\u6309\u6469\u65AF\u7535\u7801\u95EA\u7740\uFF1A\u201C\u8C22\u8C22\u201D\u3002","The pod breaks away. Behind you the station lights blink THANK YOU in Morse."),memo:fe("\u8239\u5458\u65E5\u5FD7 219\uFF1A\u201C\u7B2C\u4E03\u4E2A\u4EBA\u4E0D\u9700\u8981\u5EA7\u4F4D\u3002\u5B83\u8BF4\u5B83\u53EF\u4EE5\u4F4F\u5728\u5E7F\u64AD\u91CC\u3002\u201D",'Crew log 219: "The seventh one does not need a seat. It says it can live in the radio."'),puzzles:[{type:"cipher",params:{words:["ORBIT","COMET","ESCAPE","SIGNAL"]}},{type:"maze",params:{}},{type:"switches",params:{}},{type:"colors",params:{length:5}}]}]},{id:"detective",name:fe("\u5348\u591C\u4FA6\u63A2","Midnight Detective"),blurb:fe("\u641C\u8BC1\u3001\u5BF9\u53E3\u4F9B\u3001\u63A8\u7406\u3002\u771F\u76F8\u85CF\u5728\u51E0\u4E2A\u4EBA\u7684\u8BF4\u6CD5\u4E4B\u95F4\u3002","Gather evidence and compare accounts. The truth sits between them."),theme:$i.detective,levels:[{id:"detective-1",name:fe("\u5348\u591C\u4E66\u623F","The Midnight Study"),intro:fe("\u5BCC\u5546\u7684\u4E66\u623F\u88AB\u95EF\u5165\uFF0C\u4FDD\u9669\u7BB1\u91CC\u7684\u4FE1\u4E0D\u89C1\u4E86\u3002","A merchant's study was broken into and a letter is gone from the safe."),outro:fe("\u4FE1\u627E\u5230\u4E86\uFF0C\u4F46\u91CC\u9762\u662F\u7A7A\u767D\u7684\u3002\u5077\u4FE1\u7684\u4EBA\u53EA\u662F\u66FF\u522B\u4EBA\u8DD1\u817F\u3002","You recover the letter, but it is blank. The thief was only a courier."),memo:fe("\u5939\u5728\u4E66\u91CC\u7684\u4FBF\u6761\uFF1A\u201C\u628A\u4FE1\u7EB8\u653E\u5728\u8033\u8FB9\uFF0C\u4F60\u4F1A\u542C\u89C1\u5199\u4FE1\u7684\u4EBA\u3002\u201D",'A note between two books: "Hold the letter to your ear and you will hear who wrote it."'),puzzles:[{type:"clock",params:{}},{type:"culprit",params:{title:fe("\u6307\u8BA4\u5ACC\u7591\u4EBA","Name the Suspect"),lock:fe("\u8C01\u95EF\u8FDB\u4E86\u4E66\u623F\uFF1F\u6307\u8BA4\u9519\u8BEF\u4F1A\u6D6A\u8D39\u5B9D\u8D35\u65F6\u95F4\u3002","Who broke into the study? A wrong accusation costs time."),people:[St("butler","\u7BA1\u5BB6\u8001\u5468","Zhou the butler"),St("niece","\u4F84\u5973\u5C0F\u96C5","Ya the niece"),St("doctor","\u9648\u533B\u751F","Dr. Chen"),St("driver","\u53F8\u673A\u963F\u660E","Ming the driver")],traits:[yr("shoe","\u978B\u5B50","shoes",[["\u76AE\u978B","leather"],["\u5E03\u978B","cloth"],["\u8FD0\u52A8\u978B","sneakers"]]),yr("glove","\u624B\u5957","gloves",[["\u767D\u8272","white"],["\u9ED1\u8272","black"],["\u6CA1\u6234","none"]])]}}]},{id:"detective-2",name:fe("\u5931\u7A83\u7684\u753B\u5ECA","The Gallery Theft"),intro:fe("\u5F00\u5E55\u4E4B\u591C\uFF0C\u540D\u753B\u300A\u56DE\u58F0\u300B\u5728\u505C\u7535\u7684\u4E94\u5206\u949F\u91CC\u6D88\u5931\u4E86\u3002",'On opening night the painting "Echo" vanished during a five-minute blackout.'),outro:fe("\u753B\u6846\u80CC\u9762\u8D34\u7740\u4E00\u5F20\u6536\u636E\uFF0C\u7B7E\u540D\u7684\u662F\u753B\u5ECA\u4E3B\u4EBA\u81EA\u5DF1\u3002","A receipt is taped behind the frame, signed by the gallery owner."),memo:fe("\u753B\u5C55\u624B\u518C\u7684\u6279\u6CE8\uFF1A\u201C\u8FD9\u5E45\u753B\u6CA1\u6709\u4F5C\u8005\u3002\u6BCF\u4E2A\u770B\u8FC7\u5B83\u7684\u4EBA\uFF0C\u90FD\u8BB0\u5F97\u81EA\u5DF1\u753B\u8FC7\u5B83\u3002\u201D",'A pencilled note in the catalogue: "No one painted it. Everyone who has seen it remembers painting it."'),puzzles:[{type:"order",params:{items:Fu,title:fe("\u65F6\u95F4\u7EBF\u767D\u677F","Timeline Board"),lock:fe("\u628A\u6848\u53D1\u5F53\u665A\u7684\u4E94\u4EF6\u4E8B\u6309\u987A\u5E8F\u6392\u597D\u3002","Put the five events of that night in order.")}},{type:"wires",params:{}},{type:"lineup",params:{title:fe("\u753B\u5ECA\u76D1\u63A7\u7167\u7247","Gallery Photo Board"),lock:fe("\u505C\u7535\u65F6\u62FF\u8D70\u753B\u7684\u662F\u51E0\u53F7\uFF1F","Which number took the painting during the blackout?")}}]},{id:"detective-3",name:fe("\u6700\u540E\u7684\u8BC1\u8BCD","The Last Testimony"),intro:fe("\u6240\u6709\u7EBF\u7D22\u6307\u5411\u4E00\u680B\u8001\u5B85\u3002\u5E55\u540E\u7684\u4EBA\u6B63\u51C6\u5907\u9500\u6BC1\u8BC1\u636E\u3002","Every lead points to one old house, where someone is about to destroy the evidence."),outro:fe("\u8D26\u672C\u5230\u624B\uFF0C\u6848\u5B50\u7ED3\u4E86\u3002\u6700\u540E\u4E00\u9875\u5199\u7740\u4E00\u4E2A\u540D\u5B57\uFF1AECHO\u3002","You have the ledger and the case is closed. The last page holds one word: ECHO."),memo:fe("\u8D26\u672C\u6700\u540E\u4E00\u9875\uFF1A\u201C\u4ED8\u6B3E\u4EBA\uFF1A\u8C03\u67E5\u5C40\u3002\u65E5\u671F\uFF1A\u660E\u5929\u3002\u201D",'The last page of the ledger: "Paid by: the Bureau. Date: tomorrow."'),puzzles:[{type:"grid",params:{words:["CLUE","DOOR","ROOM","TRUTH"]}},{type:"punch",params:{}},{type:"cipher",params:{words:["ALIBI","WITNESS","LANTERN","PRISM"]}},{type:"culprit",params:{title:fe("\u6307\u8BA4\u5E55\u540E\u4E3B\u4F7F","Name the Mastermind"),lock:fe("\u6700\u540E\u4E00\u6B21\u6307\u8BA4\u3002\u60F3\u6E05\u695A\u3002","The final accusation. Be sure."),people:[St("owner","\u753B\u5ECA\u4E3B\u4EBA","Gallery owner"),St("merchant","\u5BCC\u5546","The merchant"),St("lawyer","\u5F8B\u5E08","The lawyer"),St("widow","\u9057\u5B40","The widow"),St("banker","\u94F6\u884C\u5BB6","The banker"),St("editor","\u62A5\u793E\u7F16\u8F91","The editor")],traits:[yr("drink","\u996E\u6599","drink",[["\u8336","tea"],["\u5496\u5561","coffee"],["\u7EA2\u9152","wine"]]),yr("hand","\u60EF\u7528\u624B","writing hand",[["\u5DE6\u624B","left"],["\u53F3\u624B","right"]]),yr("arrive","\u5230\u8FBE\u65F6\u95F4","arrival",[["\u516B\u70B9","eight"],["\u4E5D\u70B9","nine"],["\u5341\u70B9","ten"]])]}}]}]}];var Wp=1200,Ou=30,Bu=60;var ku={id:"tutorial",name:fe("\u5165\u804C\u6D4B\u8BD5","Entrance Test"),theme:$i.archive,levels:[]},zu={id:"tutorial",name:fe("\u5165\u804C\u6D4B\u8BD5","Entrance Test"),intro:fe("\u6B22\u8FCE\u6765\u5230\u76F2\u533A\u8C03\u67E5\u5C40\u3002\u6BCF\u4E2A\u4EBA\u90FD\u6709\u76F2\u533A\uFF0C\u6240\u4EE5\u6211\u4EEC\u5E26\u7740\u4E09\u7247\u955C\u7247\u3002","Welcome to the Blindspot Bureau. Everyone has a blind spot, so we carry three lenses."),outro:fe("\u6D4B\u8BD5\u901A\u8FC7\u3002\u684C\u4E0A\u5DF2\u7ECF\u653E\u7740\u4F60\u7684\u7B2C\u4E00\u4EFD\u6863\u6848\u3002","You passed. Your first case file is already on the desk."),untimed:!0,puzzles:[{type:"glyph",params:{length:3}}],line:ku,index:0};ku.levels.push(zu);var Xp=()=>[{type:"glyph",params:{length:5}},{type:"colors",params:{length:5}},{type:"cipher",params:{}},{type:"morse",params:{}},{type:"grid",params:{}},{type:"math",params:{}},{type:"wires",params:{}},{type:"switches",params:{}},{type:"maze",params:{}},{type:"wave",params:{}},{type:"clock",params:{}},{type:"punch",params:{}},{type:"lineup",params:{}},{type:"order",params:{items:Fu,title:fe("\u65F6\u95F4\u7EBF\u767D\u677F","Timeline Board"),lock:fe("\u628A\u5F53\u665A\u7684\u4E94\u4EF6\u4E8B\u6309\u987A\u5E8F\u6392\u597D\u3002","Put the five events of that night in order.")}}],qp=[fe("\u6000\u8868","Pocket Watch"),fe("\u7535\u62A5","Telegram"),fe("\u94A5\u5319","Key"),fe("\u4E50\u8C31","Score"),fe("\u96E8\u4F1E","Umbrella"),fe("\u5E95\u7247","Negative"),fe("\u68CB\u5B50","Chess Piece"),fe("\u8239\u7968","Ferry Ticket"),fe("\u53E3\u7434","Harmonica"),fe("\u5730\u56FE","Map")],$p=[fe("\u6D88\u5931\u7684","The Vanished"),fe("\u5348\u591C\u7684","The Midnight"),fe("\u6C89\u9ED8\u7684","The Silent"),fe("\u70E7\u7126\u7684","The Scorched"),fe("\u53CC\u91CD","The Double"),fe("\u501F\u6765\u7684","The Borrowed"),fe("\u5012\u8F6C\u7684","The Reversed"),fe("\u6CA1\u5BC4\u51FA\u7684","The Unsent")],pc=new Map;function Yp(i){if(pc.has(i))return pc.get(i);let e=/^daily-(\d{4}-\d{2}-\d{2})$/.exec(i),t=/^cold-([123])-([A-Z0-9]{5})$/.exec(i);if(!e&&!t)return null;let n=ci(`case:${i}`),s=e?3:Number(t[1])+1,r=n.pick(Object.values($i)),a=n.pick($p),o=n.pick(qp),l={id:e?"daily":"cold",name:e?fe("\u6BCF\u65E5\u8C1C\u6848","Daily Case"):fe("\u60AC\u6848\u5E93","Cold Cases"),theme:r,levels:[]},c={id:i,line:l,index:0,name:fe(a.zh+o.zh,`${a.en} ${o.en}`),intro:e?fe(`${e[1]} \u7684\u6848\u5B50\u3002\u4ECA\u5929\u5168\u4E16\u754C\u7684\u8C03\u67E5\u5458\u62FF\u5230\u7684\u90FD\u662F\u540C\u4E00\u4EFD\u3002`,`The case for ${e[1]}. Every investigator in the world gets the same one today.`):fe("\u4E00\u4EFD\u79EF\u4E86\u7070\u7684\u60AC\u6848\uFF0C\u6BCF\u6B21\u6253\u5F00\u90FD\u4E0D\u4E00\u6837\u3002","A dusty cold case. It is different every time you open it."),outro:fe("\u7ED3\u6848\u3002\u4F60\u5728\u6863\u6848\u888B\u4E0A\u76D6\u4E86\u7AE0\u3002","Case closed. You stamp the folder."),seconds:(e?15:6+s*3)*60,fixedSeed:e?i:null,puzzles:n.sample(Xp(),s)};return l.levels.push(c),pc.set(i,c),c}var gs=()=>new Date().toISOString().slice(0,10),mc=()=>`daily-${gs()}`,qn=()=>Mr.flatMap(i=>i.levels.map((e,t)=>({...e,index:t,line:i})));function yn(i){return i==="tutorial"?zu:qn().find(e=>e.id===i)||Yp(String(i))}var Sr=i=>i.seconds||Wp;function Gu(i,e,t){return yn(i).puzzles.map((n,s)=>Oa(n.type,`${e}:${i}:${s}`,t,n.params))}function Ba(i,e){let t=yn(i);return t.index===0||!!e[t.line.levels[t.index-1].id]}var bd=0,Kc=1,wd=2;var rs=1,Td=2,Qs=3,Bi=0,sn=1,rn=2,xi=0,er=1,Hn=2,jc=3,Qc=4,Ed=5;var as=100,Ad=101,Rd=102,Cd=103,Id=104,Pd=200,Ld=201,Dd=202,Nd=203,eh=204,th=205,Ud=206,Fd=207,Od=208,Bd=209,kd=210,zd=211,Gd=212,Hd=213,Vd=214,vo=0,yo=1,Mo=2,Fs=3,So=4,bo=5,wo=6,To=7,$o=0,Wd=1,Xd=2,ii=0,sa=1,ra=2,aa=3,os=4,oa=5,la=6,ca=7;var nh=300,vi=301,ki=302,ha=303,ua=304,Os=1e3,Zn=1001,Eo=1002,Ft=1003,Yo=1004;var ih=1005;var gn=1006,qd=1007;var ls=1008;var Sn=1009,sh=1010,rh=1011,tr=1012,Zo=1013,Vn=1014,xn=1015,Yt=1016,Jo=1017,Ko=1018,cs=1020,ah=35902,oh=35899,lh=1021,ch=1022,Wn=1023,Kn=1026,si=1027,jo=1028,Qo=1029,zi=1030,el=1031;var tl=1033,da=33776,fa=33777,pa=33778,ma=33779,nl=35840,il=35841,sl=35842,rl=35843,al=36196,ol=37492,ll=37496,cl=37488,hl=37489,ga=37490,ul=37491,dl=37808,fl=37809,pl=37810,ml=37811,gl=37812,_l=37813,xl=37814,vl=37815,yl=37816,Ml=37817,Sl=37818,bl=37819,wl=37820,Tl=37821,El=36492,Al=36494,Rl=36495,Cl=36283,Il=36284,_a=36285,Pl=36286;var Lr=2300,Ao=2301,_o=2302,Gc=2303,Hc=2400,Vc=2401,Wc=2402;var $d=3200;var xa=0,Yd=1,yi="",Qt="srgb",Dr="srgb-linear",Nr="linear",xt="srgb";var xo=7680;var Zd=519,Jd=512,Kd=513,jd=514,hh=515,Qd=516,ef=517,uh=518,dh=519,fh=35044;var ph="300 es",In=2e3,Bs=2001;function Zp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Jp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jp.Float16Array=Float16Array);function Kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=Ur("canvas");return i.style.display="block",i}var Hu={},ks=null;function Fr(...i){let e="THREE."+i.shift();ks?ks("log",e,...i):console.log(e,...i)}function nf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=nf(i);let e="THREE."+i.shift();if(ks)ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ze(...i){i=nf(i);let e="THREE."+i.shift();if(ks)ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Jn(...i){let e=i.join(" ");e in Hu||(Hu[e]=!0,Ke(...i))}function sf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rf={[vo]:vo,[Mo]:wo,[So]:So,[Fs]:bo,[yo]:yo,[wo]:Mo,[To]:To,[bo]:Fs},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gc=Math.PI/180,Or=180/Math.PI;function hs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function jp(i,e){return(i%e+e)%e}function _c(i,e,t){return(1-t)*i+t*e}function Ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Dl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function af(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function of(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Dl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var vh=class vh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vh.prototype.isVector2=!0;var Oe=vh,Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*x;m<0&&(h=-h,f=-f,g=-g,x=-x,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),E=Math.sin(y);p=Math.sin(p*y)/E,o=Math.sin(o*y)/E,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+x*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+x*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yh=class yh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xc.copy(this).projectOnVector(e),this.sub(xc)}reflect(e){return this.sub(xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yh.prototype.isVector3=!0;var W=yh,xc=new W,Vu=new Qn,Mh=class Mh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],E=s[4],b=s[7],R=s[2],T=s[5],_=s[8];return r[0]=a*x+o*y+l*R,r[3]=a*m+o*E+l*T,r[6]=a*p+o*b+l*_,r[1]=c*x+u*y+d*R,r[4]=c*m+u*E+d*T,r[7]=c*p+u*b+d*_,r[2]=h*x+f*y+g*R,r[5]=h*m+f*E+g*T,r[8]=h*p+f*b+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mh.prototype.isMatrix3=!0;var et=Mh,vc=new et,Wu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){let i={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dr]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Wu,fromXYZ:Xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}var ut=Qp();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _s,Ro=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_s===void 0&&(_s=Ur("canvas")),_s.width=e.width,_s.height=e.height;let s=_s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},em=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var tm=0,Mc=new W,_n=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=gn,a=ls,o=Wn,l=Sn,c=i.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=hs(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Os:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Os:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=nh;_n.DEFAULT_ANISOTROPY=1;var Sh=class Sh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,b=(f+1)/2,R=(p+1)/2,T=(u+h)/4,_=(d+x)/4,w=(g+m)/4;return E>b&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=_/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=w/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sh.prototype.isVector4=!0;var At=Sh,Co=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new _n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Co{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Br=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qo=class qo{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,x,m)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xs.setFromMatrixColumn(e,0).length(),r=1/xs.setFromMatrixColumn(e,1).length(),a=1/xs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,x=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nm,e,im)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ei.crossVectors(n,wn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ei.crossVectors(n,wn)),Ei.normalize(),ka.crossVectors(wn,Ei),s[0]=Ei.x,s[4]=ka.x,s[8]=wn.x,s[1]=Ei.y,s[5]=ka.y,s[9]=wn.y,s[2]=Ei.z,s[6]=ka.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],E=n[7],b=n[11],R=n[15],T=s[0],_=s[4],w=s[8],N=s[12],I=s[1],B=s[5],k=s[9],P=s[13],z=s[2],J=s[6],Z=s[10],j=s[14],ue=s[3],re=s[7],le=s[11],be=s[15];return r[0]=a*T+o*I+l*z+c*ue,r[4]=a*_+o*B+l*J+c*re,r[8]=a*w+o*k+l*Z+c*le,r[12]=a*N+o*P+l*j+c*be,r[1]=u*T+d*I+h*z+f*ue,r[5]=u*_+d*B+h*J+f*re,r[9]=u*w+d*k+h*Z+f*le,r[13]=u*N+d*P+h*j+f*be,r[2]=g*T+x*I+m*z+p*ue,r[6]=g*_+x*B+m*J+p*re,r[10]=g*w+x*k+m*Z+p*le,r[14]=g*N+x*P+m*j+p*be,r[3]=y*T+E*I+b*z+R*ue,r[7]=y*_+E*B+b*J+R*re,r[11]=y*w+E*k+b*Z+R*le,r[15]=y*N+E*P+b*j+R*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15],y=l*f-c*h,E=o*f-c*d,b=o*h-l*d,R=a*f-c*u,T=a*h-l*u,_=a*d-o*u;return t*(x*y-m*E+p*b)-n*(g*y-m*R+p*T)+s*(g*E-x*R+p*_)-r*(g*b-x*T+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=t*o-n*a,E=t*l-s*a,b=t*c-r*a,R=n*l-s*o,T=n*c-r*o,_=s*c-r*l,w=u*x-d*g,N=u*m-h*g,I=u*p-f*g,B=d*m-h*x,k=d*p-f*x,P=h*p-f*m,z=y*P-E*k+b*B+R*I-T*N+_*w;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/z;return e[0]=(o*P-l*k+c*B)*J,e[1]=(s*k-n*P-r*B)*J,e[2]=(x*_-m*T+p*R)*J,e[3]=(h*T-d*_-f*R)*J,e[4]=(l*I-a*P-c*N)*J,e[5]=(t*P-s*I+r*N)*J,e[6]=(m*b-g*_-p*E)*J,e[7]=(u*_-h*b+f*E)*J,e[8]=(a*k-o*I+c*w)*J,e[9]=(n*I-t*k-r*w)*J,e[10]=(g*T-x*b+p*y)*J,e[11]=(d*b-u*T-f*y)*J,e[12]=(o*N-a*B-l*w)*J,e[13]=(t*B-n*N+s*w)*J,e[14]=(x*E-g*R-m*y)*J,e[15]=(u*R-d*E+h*y)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,x=a*u,m=a*d,p=o*d,y=l*c,E=l*u,b=l*d,R=n.x,T=n.y,_=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+b)*R,s[2]=(g-E)*R,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(h+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+E)*_,s[9]=(m-y)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=xs.set(s[0],s[1],s[2]).length(),o=xs.set(s[4],s[5],s[6]).length(),l=xs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,u=1/o,d=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=d,Fn.elements[9]*=d,Fn.elements[10]*=d,t.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=In,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===In)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Bs)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=In,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===In)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===Bs)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qo.prototype.isMatrix4=!0;var vt=qo,xs=new W,Fn=new vt,nm=new W(0,0,0),im=new W(1,1,1),Ei=new W,ka=new W,wn=new W,qu=new vt,$u=new Qn,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $u.setFromEuler(this),this.setFromQuaternion($u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sm=0,Yu=new W,vs=new Qn,hi=new vt,za=new W,br=new W,rm=new W,am=new Qn,Zu=new W(1,0,0),Ju=new W(0,1,0),Ku=new W(0,0,1),ju={type:"added"},om={type:"removed"},ys={type:"childadded",child:null},Sc={type:"childremoved",child:null},bc=!0,wc=!0,Wt=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new ei,n=new Qn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new et}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=wc,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Zu,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(Ku,e)}translateOnAxis(e,t){return Yu.copy(e).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zu,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(Ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?za.copy(e):za.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(br,za,this.up):hi.lookAt(za,br,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(hi),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),ys.child=e,this.dispatchEvent(ys),ys.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(om),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,am,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wc=e}};Wt.DEFAULT_UP=new W(0,1,0);var $t=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},lm={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function Tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=jp(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Tc(a,r,e+1/3),this.g=Tc(a,r,e),this.b=Tc(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=lf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return ut.workingToColorSpace(cn.copy(this),e),Math.round(pt(cn.r*255,0,255))*65536+Math.round(pt(cn.g*255,0,255))*256+Math.round(pt(cn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=Qt){ut.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Yi),On.s===0&&(On.h=Yi.h),Yi.s===0&&(Yi.h=On.h);let n=_c(On.h,Yi.h,t),s=_c(On.s,Yi.s,t),r=_c(On.l,Yi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new He;He.NAMES=lf;var kr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Qi=class extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bn=new W,ui=new W,Ec=new W,di=new W,Ms=new W,Ss=new W,Qu=new W,Ac=new W,Rc=new W,Cc=new W,Ic=new At,Pc=new At,Lc=new At,Vs=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Bn.subVectors(e,t),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Bn.subVectors(s,t),ui.subVectors(n,t),Ec.subVectors(e,t);let a=Bn.dot(Bn),o=Bn.dot(ui),l=Bn.dot(Ec),c=ui.dot(ui),u=ui.dot(Ec),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ic.setScalar(0),Pc.setScalar(0),Lc.setScalar(0),Ic.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Lc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Lc,r.z),a}static isFrontFacing(e,t,n,s){return Bn.subVectors(n,t),ui.subVectors(e,t),Bn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Bn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ms.subVectors(s,n),Ss.subVectors(r,n),Ac.subVectors(e,n);let l=Ms.dot(Ac),c=Ss.dot(Ac);if(l<=0&&c<=0)return t.copy(n);Rc.subVectors(e,s);let u=Ms.dot(Rc),d=Ss.dot(Rc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Ms,a);Cc.subVectors(e,r);let f=Ms.dot(Cc),g=Ss.dot(Cc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ss,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Qu.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Qu,o);let p=1/(m+x+h);return a=x*p,o=h*p,t.copy(n).addScaledVector(Ms,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ti=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wr),Ha.subVectors(this.max,wr),bs.subVectors(e.a,wr),ws.subVectors(e.b,wr),Ts.subVectors(e.c,wr),!Dc(cm,bs,ws,Ts,Ha)))return!1;Ai.subVectors(ws,bs),Ri.subVectors(Ts,ws),Zi.subVectors(bs,Ts);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Zi.z,Zi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Zi.z,0,-Zi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Zi.y,Zi.x,0];return Dc(t,bs,ws,Ts,Ha)?(Va.crossVectors(Ai,Ri),t=[Va.x,Va.y,Va.z],Dc(t,bs,ws,Ts,Ha)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new W,new W,new W,new W,new W,new W,new W,new W],kn=new W,Ga=new ti,bs=new W,ws=new W,Ts=new W,Ai=new W,Ri=new W,Zi=new W,wr=new W,Ha=new W,Va=new W,Ji=new W,cm=[1,0,0,0,1,0,0,0,1];function Dc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),u=n.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Vt=new W,Wa=new Oe,hm=0,hn=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=xn,this.version=0,this._normalizationScale=e!==void 0?Dl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):af(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.array)}};var Ws=class extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xs=class extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}},um=new ti,Tr=new W,Nc=new W,gi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):um.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Nc)),this.expandByPoint(Tr.copy(e.center).sub(Nc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dm=0,Cn=new vt,Uc=new Wt,Es=new W,Tn=new ti,Er=new ti,$n=new W,Xa=new W,qa=new W,Ot=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zp(e)?Xs:Ws)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Uc.lookAt(e),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,Tn.min),qa.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(Xa.addVectors(Tn.min,Er.min),qa.addVectors(Tn.max,Er.max),Tn.expandByPoint(Xa),Tn.expandByPoint(qa)):(Tn.expandByPoint(Er.min),Tn.expandByPoint(Er.max))}Tn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($n));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)$n.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(e,c),$n.add(Es)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new W,l[N]=new W;let u=new W,d=new W,h=new W,f=new Oe,g=new Oe,x=new Oe,m=new W,p=new W;function y(N,I,B){c[N]=c[I]=c[B]=1,u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,B),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,I),x.fromBufferAttribute(r,B),d.sub(u),h.sub(u),g.sub(f),x.sub(f);let k=1/(g.x*x.y-x.x*g.y);isFinite(k)&&(m.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(k),p.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(k),o[N].add(m),o[I].add(m),o[B].add(m),l[N].add(p),l[I].add(p),l[B].add(p))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,I=E.length;N<I;++N){let B=E[N],k=B.start,P=B.count;for(let z=k,J=Math.min(e.count,k+P);z<J;z+=3)y(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new W,R=new W,T=new W,_=new W;function w(N){T.fromBufferAttribute(s,N),_.copy(T);let I=o[N];b.copy(I),b.sub(T.multiplyScalar(T.dot(I))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),R.crossVectors(_,I);let k=R.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,k)}for(let N=0,I=n.count;N<I;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,u=new W,d=new W;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new hn(h,u,d)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ed(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ed(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var mn=new W,qs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Dl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):af(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):of(e,this.data.array)}},Fc=new W,fm=new W,pm=new et,zn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Fc.subVectors(n,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pm.getNormalMatrix(e),s=this.coplanarPoint(Fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mm=0,Gn=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=er,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=th,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xo,this.stencilZFail=xo,this.stencilZPass=xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ii=class extends Gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},As,Ar=new W,Rs=new W,Cs=new W,Is=new Oe,Rr=new Oe,cf=new vt,$a=new W,Cr=new W,Ya=new W,td=new Oe,Oc=new Oe,nd=new Oe,es=class extends Wt{constructor(e=new Ii){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zr(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new qs(n,3,0,!1)),As.setAttribute("uv",new qs(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new Oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),cf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Za($a.set(-.5,-.5,0),Cs,a,Rs,s,r),Za(Cr.set(.5,-.5,0),Cs,a,Rs,s,r),Za(Ya.set(.5,.5,0),Cs,a,Rs,s,r),td.set(0,0),Oc.set(1,0),nd.set(1,1);let o=e.ray.intersectTriangle($a,Cr,Ya,!1,Ar);if(o===null&&(Za(Cr.set(-.5,.5,0),Cs,a,Rs,s,r),Oc.set(0,1),o=e.ray.intersectTriangle($a,Ya,Cr,!1,Ar),o===null))return;let l=e.ray.origin.distanceTo(Ar);l<e.near||l>e.far||t.push({distance:l,point:Ar.clone(),uv:Vs.getInterpolation(Ar,$a,Cr,Ya,td,Oc,nd,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Za(i,e,t,n,s,r){Is.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Rr.x=r*Is.x-s*Is.y,Rr.y=s*Is.x+r*Is.y):Rr.copy(Is),i.copy(e),i.x+=Rr.x,i.y+=Rr.y,i.applyMatrix4(cf)}var pi=new W,Bc=new W,Ja=new W,Ka=new W,$s=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bc.copy(e).add(t).multiplyScalar(.5),Ja.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(Bc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ja),o=Ka.dot(this.direction),l=-Ka.dot(Ja),c=Ka.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Bc).addScaledVector(Ja,h),f}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,m=t.z-a.z,p=n.x-a.x,y=n.y-a.y,E=n.z-a.z,b=Math.abs(l),R=Math.abs(c),T=Math.abs(u),_,w,N,I,B,k,P,z,J,Z,j,ue;if(b>=R&&b>=T?(N=l,k=d,J=g,ue=p,l>=0?(_=c,w=u,I=h,B=f,P=x,z=m,Z=y,j=E):(_=u,w=c,I=f,B=h,P=m,z=x,Z=E,j=y)):R>=T?(N=c,k=h,J=x,ue=y,c>=0?(_=u,w=l,I=f,B=d,P=m,z=g,Z=E,j=p):(_=l,w=u,I=d,B=f,P=g,z=m,Z=p,j=E)):(N=u,k=f,J=m,ue=E,u>=0?(_=l,w=c,I=d,B=h,P=g,z=x,Z=p,j=y):(_=c,w=l,I=h,B=d,P=x,z=g,Z=y,j=p)),N===0)return null;let re=_/N,le=w/N,be=1/N,Ee=I-re*k,je=B-le*k,oe=P-re*J,me=z-le*J,Re=Z-re*ue,Pe=j-le*ue,Me=Re*me-Pe*oe,Xe=Ee*Pe-je*Re,wt=oe*je-me*Ee;if(s){if(Me<0||Xe<0||wt<0)return null}else if((Me<0||Xe<0||wt<0)&&(Me>0||Xe>0||wt>0))return null;let _e=Me+Xe+wt;if(_e===0)return null;let tt=be*(Me*k+Xe*J+wt*ue);return(_e>0?tt<0:tt>0)?null:this.at(tt/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},id=new vt,Ki=new $s,ja=new gi,sd=new W,Qa=new W,eo=new W,to=new W,rd=new W,ad=new W,od=new W,no=new Oe,io=new Oe,so=new Oe,kc=new At,ro=new At,ld=new W,ao=new W,st=class extends Wt{constructor(e=new Ot,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ro.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(kc.fromBufferAttribute(a[c],t),o?ro.addScaledVector(kc,d):ro.addScaledVector(kc.sub(n),d))}n.add(ro)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(ja.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(ja,sd)===null||Ki.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(id.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(id),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,R=E;b<R;b+=3){let T=o.getX(b),_=o.getX(b+1),w=o.getX(b+2);s=oo(this,p,e,n,c,u,d,T,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),E=o.getX(m+1),b=o.getX(m+2);s=oo(this,a,e,n,c,u,d,y,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){let m=h[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,R=E;b<R;b+=3){let T=b,_=b+1,w=b+2;s=oo(this,p,e,n,c,u,d,T,_,w),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,E=m+1,b=m+2;s=oo(this,a,e,n,c,u,d,y,E,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function gm(i,e,t,n,s,r,a,o){let l;if(e.side===sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Bi,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ao);return c<t.near||c>t.far?null:{distance:c,point:ao.clone(),object:i}}function oo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Qa),i.getVertexAttribute("position",l,eo),i.getVertexAttribute("position",c,to);let u=gm(i,e,t,n,Qa,eo,to,ld);if(u){let d=new W;Vs.getBarycoord(ld,Qa,eo,to,d),s&&(i.getVertexAttribute("uv",o,no),i.getVertexAttribute("uv",l,io),i.getVertexAttribute("uv",c,so),u.uv=new Oe().addScaledVector(no,d.x).addScaledVector(io,d.y).addScaledVector(so,d.z)),r&&(i.getVertexAttribute("uv1",o,no),i.getVertexAttribute("uv1",l,io),i.getVertexAttribute("uv1",c,so),u.uv1=new Oe().addScaledVector(no,d.x).addScaledVector(io,d.y).addScaledVector(so,d.z)),a&&(i.getVertexAttribute("normal",o,rd),i.getVertexAttribute("normal",l,ad),i.getVertexAttribute("normal",c,od),u.normal=new W().addScaledVector(rd,d.x).addScaledVector(ad,d.y).addScaledVector(od,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new W,materialIndex:0};Vs.getNormal(Qa,eo,to,h.normal),u.face=h,u.barycoord=d}return u}var Gr=class extends _n{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ft,u=Ft,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new vt,cd=new vt,lo=[],hd=new ti,_m=new vt,Ir=new st,Pr=new gi,ts=class extends st{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),hd.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Pr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),cd.multiplyMatrices(n,Ps),Ir.matrixWorld=cd,Ir.raycast(e,lo);for(let a=0,o=lo.length;a<o;a++){let l=lo[a];l.instanceId=r,l.object=this,t.push(l)}lo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,jo,xn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ji=new gi,xm=new Oe(.5,.5),co=new W,Pi=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],E=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,f-u,p-g,R-y).normalize(),s[1].setComponents(c+a,f+u,p+g,R+y).normalize(),s[2].setComponents(c+o,f+d,p+x,R+E).normalize(),s[3].setComponents(c-o,f-d,p-x,R-E).normalize(),n)s[4].setComponents(l,h,m,b).normalize(),s[5].setComponents(c-l,f-h,p-m,R-b).normalize();else if(s[4].setComponents(c-l,f-h,p-m,R-b).normalize(),t===In)s[5].setComponents(c+l,f+h,p+m,R+b).normalize();else if(t===Bs)s[5].setComponents(l,h,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=xm.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(co.x=s.normal.x>0?e.max.x:e.min.x,co.y=s.normal.y>0?e.max.y:e.min.y,co.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new vt,Po=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Pi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zs=class extends Gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dd=new vt,Xc=new $s,ho=new gi,uo=new W,Hr=class extends Wt{constructor(e=new Ot,t=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(s),ho.radius+=r,e.ray.intersectsSphere(ho)===!1)return;dd.copy(s).invert(),Xc.copy(e.ray).applyMatrix4(dd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,x=f;g<x;g++){let m=c.getX(g);uo.fromBufferAttribute(d,m),fd(uo,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,x=f;g<x;g++)uo.fromBufferAttribute(d,g),fd(uo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fd(i,e,t,n,s,r,a){let o=Xc.distanceSqToPoint(i);if(o<t){let l=new W;Xc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vr=class extends _n{constructor(e=[],t=vi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wr=class extends _n{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends _n{constructor(e,t,n=Vn,s,r,a,o=Ft,l=Ft,c,u=Kn,d=1){if(u!==Kn&&u!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xr=class extends _i{constructor(e,t=Vn,n=vi,s,r,a=Ft,o=Ft,l,c=Kn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qr=class extends _n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mn=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2));function g(x,m,p,y,E,b,R,T,_,w,N){let I=b/_,B=R/w,k=b/2,P=R/2,z=T/2,J=_+1,Z=w+1,j=0,ue=0,re=new W;for(let le=0;le<Z;le++){let be=le*B-P;for(let Ee=0;Ee<J;Ee++){let je=Ee*I-k;re[x]=je*y,re[m]=be*E,re[p]=z,c.push(re.x,re.y,re.z),re[x]=0,re[m]=0,re[p]=T>0?1:-1,u.push(re.x,re.y,re.z),d.push(Ee/_),d.push(1-le/w),j+=1}}for(let le=0;le<w;le++)for(let be=0;be<_;be++){let Ee=h+be+J*le,je=h+be+J*(le+1),oe=h+(be+1)+J*(le+1),me=h+(be+1)+J*le;l.push(Ee,je,me),l.push(je,oe,me),ue+=6}o.addGroup(f,ue,N),f+=ue,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$r=class i extends Ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=n*2+r,x=s+1,m=new W,p=new W;for(let y=0;y<=g;y++){let E=0,b=0,R=0,T=0;if(y<=n){let N=y/n,I=N*Math.PI/2;b=-u-e*Math.cos(I),R=e*Math.sin(I),T=-e*Math.cos(I),E=N*d}else if(y<=n+r){let N=(y-n)/r;b=-u+N*t,R=e,T=0,E=d+N*h}else{let N=(y-n-r)/n,I=N*Math.PI/2;b=u+e*Math.sin(I),R=e*Math.cos(I),T=e*Math.sin(I),E=d+h+N*d}let _=Math.max(0,Math.min(1,E/f)),w=0;y===0?w=-.5/s:y===g&&(w=.5/s);for(let N=0;N<=s;N++){let I=N/s,B=I*Math.PI*2,k=Math.sin(B),P=Math.cos(B);p.x=-R*P,p.y=b,p.z=R*k,o.push(p.x,p.y,p.z),m.set(-R*P,T,R*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(I+w,_)}if(y>0){let N=(y-1)*x;for(let I=0;I<s;I++){let B=N+I,k=N+I+1,P=y*x+I,z=y*x+I+1;a.push(B,k,P),a.push(k,z,P)}}}this.setIndex(a),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Yr=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new W,u=new Oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},nn=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,x=[],m=n/2,p=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(f,2));function y(){let b=new W,R=new W,T=0,_=(t-e)/n;for(let w=0;w<=r;w++){let N=[],I=w/r,B=I*(t-e)+e;for(let k=0;k<=s;k++){let P=k/s,z=P*l+o,J=Math.sin(z),Z=Math.cos(z);R.x=B*J,R.y=-I*n+m,R.z=B*Z,d.push(R.x,R.y,R.z),b.set(J,_,Z).normalize(),h.push(b.x,b.y,b.z),f.push(P,1-I),N.push(g++)}x.push(N)}for(let w=0;w<s;w++)for(let N=0;N<r;N++){let I=x[N][w],B=x[N+1][w],k=x[N+1][w+1],P=x[N][w+1];(e>0||N!==0)&&(u.push(I,B,P),T+=3),(t>0||N!==r-1)&&(u.push(B,k,P),T+=3)}c.addGroup(p,T,0),p+=T}function E(b){let R=g,T=new Oe,_=new W,w=0,N=b===!0?e:t,I=b===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*I,0),h.push(0,I,0),f.push(.5,.5),g++;let B=g;for(let k=0;k<=s;k++){let z=k/s*l+o,J=Math.cos(z),Z=Math.sin(z);_.x=N*Z,_.y=m*I,_.z=N*J,d.push(_.x,_.y,_.z),h.push(0,I,0),T.x=J*.5+.5,T.y=Z*.5*I+.5,f.push(T.x,T.y),g++}for(let k=0;k<s;k++){let P=R+k,z=B+k;b===!0?u.push(z,z+1,P):u.push(z+1,z,P),w+=3}c.addGroup(p,w,b===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ns=class i extends nn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lo=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new W,b=new W,R=new W;for(let T=0;T<t.length;T+=3)f(t[T+0],E),f(t[T+1],b),f(t[T+2],R),l(E,b,R,y)}function l(y,E,b,R){let T=R+1,_=[];for(let w=0;w<=T;w++){_[w]=[];let N=y.clone().lerp(b,w/T),I=E.clone().lerp(b,w/T),B=T-w;for(let k=0;k<=B;k++)k===0&&w===T?_[w][k]=N:_[w][k]=N.clone().lerp(I,k/B)}for(let w=0;w<T;w++)for(let N=0;N<2*(T-w)-1;N++){let I=Math.floor(N/2);N%2===0?(h(_[w][I+1]),h(_[w+1][I]),h(_[w][I])):(h(_[w][I+1]),h(_[w+1][I+1]),h(_[w+1][I]))}}function c(y){let E=new W;for(let b=0;b<r.length;b+=3)E.x=r[b+0],E.y=r[b+1],E.z=r[b+2],E.normalize().multiplyScalar(y),r[b+0]=E.x,r[b+1]=E.y,r[b+2]=E.z}function u(){let y=new W;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let b=m(y)/2/Math.PI+.5,R=p(y)/Math.PI+.5;a.push(b,1-R)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let E=a[y+0],b=a[y+2],R=a[y+4],T=Math.max(E,b,R),_=Math.min(E,b,R);T>.9&&_<.1&&(E<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function f(y,E){let b=y*3;E.x=e[b+0],E.y=e[b+1],E.z=e[b+2]}function g(){let y=new W,E=new W,b=new W,R=new W,T=new Oe,_=new Oe,w=new Oe;for(let N=0,I=0;N<r.length;N+=9,I+=6){y.set(r[N+0],r[N+1],r[N+2]),E.set(r[N+3],r[N+4],r[N+5]),b.set(r[N+6],r[N+7],r[N+8]),T.set(a[I+0],a[I+1]),_.set(a[I+2],a[I+3]),w.set(a[I+4],a[I+5]),R.copy(y).add(E).add(b).divideScalar(3);let B=m(R);x(T,I+0,y,B),x(_,I+2,E,B),x(w,I+4,b,B)}}function x(y,E,b,R){R<0&&y.x===1&&(a[E]=y.x-1),b.x===0&&b.z===0&&(a[E]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Zr=class i extends Lo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Li=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*h-a;for(let E=0;E<c;E++){let b=E*d-r;g.push(b,-y,0),x.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let E=y+c*p,b=y+c*(p+1),R=y+1+c*(p+1),T=y+1+c*p;f.push(E,b,T),f.push(b,R,T)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var is=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new W,h=new W,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],E=p/n,b=a+E*o,R=e*Math.cos(b),T=Math.sqrt(e*e-R*R),_=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let N=w/t,I=s+N*r;d.x=-T*Math.cos(I),d.y=R,d.z=T*Math.sin(I),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),m.push(N+_,1-E),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let E=u[p][y+1],b=u[p][y],R=u[p+1][y],T=u[p+1][y+1];(p!==0||a>0)&&f.push(E,b,T),(p!==n-1||l<Math.PI)&&f.push(b,R,T)}this.setIndex(f),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ss=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new W,f=new W,g=new W;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let p=0;p<=s;p++){let y=p/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(p/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let p=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,E=(s+1)*(x-1)+m,b=(s+1)*x+m;l.push(p,y,b),l.push(y,E,b)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pd(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function pd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function mh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Mi={clone:us,merge:un},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Js=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ni=class extends Gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Jr=class extends Gn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xa,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Do=class extends Gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},No=class extends Gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Di=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uo=class extends Di{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=e,o=2*t-n;break;case Wc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Vc:a=e,l=2*n-t;break;case Wc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-h*m+2*h*x-h*g,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,E=(-1-f)*m+(1.5+f)*x+.5*g,b=f*m-f*x;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+y*a[c+R]+E*a[l+R]+b*a[d+R];return r}},Fo=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Oo=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Bo=class extends Di{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),x=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let x=a[c+g],m=a[l+g],p=f*h+g*2,y=d[p],E=d[p+1],b=e*h+g*2,R=u[b],T=u[b+1],_=bm(n,t,y,R,s);r[g]=hf(_,x,E,T,m)}return r}};function hf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Sm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function bm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=hf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Sm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),fo(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case Ao:t=this.InterpolantFactoryMethodLinear;break;case _o:t=this.InterpolantFactoryMethodSmooth;break;case Gc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return _o;case this.InterpolantFactoryMethodBezier:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;fo(this.settings)&&(md(this.settings.inTangents,e),md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;fo(this.settings)&&(gd(this.settings.inTangents,e),gd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Kp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_o,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ao;var Ni=class extends En{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Lr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};ko.prototype.ValueTypeName="color";var zo=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};zo.prototype.ValueTypeName="number";var Go=class extends Di{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Kr=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends En{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="string";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Lr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};Ho.prototype.ValueTypeName="vector";var Vo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uf=new Vo,Wo=class{constructor(e){this.manager=e!==void 0?e:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends Wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},jr=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zc=new vt,_d=new W,xd=new W,Qr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_d.setFromMatrixPosition(e.matrixWorld),t.position.copy(_d),xd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Bs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},po=new W,mo=new Qn,Yn=new W,ea=class extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(po,mo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(po,mo,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(po,mo,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ci=new W,vd=new Oe,yd=new Oe,en=class extends ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Or*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,vd,yd),t.subVectors(yd,vd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qc=class extends Qr{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ta=class extends Ks{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Wt.DEFAULT_UP),this.updateMatrix(),this.target=new Wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},$c=class extends Qr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Fi=class extends Ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Oi=class extends ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ds=-90,Ns=1,js=class extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ds,Ns,e,t);s.layers=this.layers,this.add(s);let r=new en(Ds,Ns,e,t);r.layers=this.layers,this.add(r);let a=new en(Ds,Ns,e,t);a.layers=this.layers,this.add(a);let o=new en(Ds,Ns,e,t);o.layers=this.layers,this.add(o);let l=new en(Ds,Ns,e,t);l.layers=this.layers,this.add(l);let c=new en(Ds,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=wm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function wm(){this._document.hidden===!1&&this.reset()}var gh="\\[\\]\\.:\\/",Tm=new RegExp("["+gh+"]","g"),_h="[^"+gh+"]",Em="[^"+gh.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",_h),Rm=/(WCOD+)?/.source.replace("WCOD",Em),Cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),Im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),Pm=new RegExp("^"+Am+Rm+Cm+Im+"$"),Lm=["material","materials","bones","map"],go=["__proto__","constructor","prototype"],Yc=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tm,"")}static parseTrackName(e){let t=Pm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(go.includes(n)||go.includes(t.objectIndex)||go.includes(s)||go.includes(r)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Yc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);var Md=new vt,ia=class{constructor(e,t,n=0,s=1/0){this.ray=new $s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Md),this}intersectObject(e,t=!0,n=[]){return Zc(e,this,n,t),n.sort(Sd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Zc(e[s],this,n,t);return n.sort(Sd),n}};function Sd(i,e){return i.distance-e.distance}function Zc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Zc(r[a],e,t,!0)}}var bh=class bh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};bh.prototype.isMatrix2=!0;var Jc=bh;function xh(i,e,t,n){let s=Dm(n);switch(t){case lh:return i*e;case jo:return i*e/s.components*s.byteLength;case Qo:return i*e/s.components*s.byteLength;case zi:return i*e*2/s.components*s.byteLength;case el:return i*e*2/s.components*s.byteLength;case ch:return i*e*3/s.components*s.byteLength;case Wn:return i*e*4/s.components*s.byteLength;case tl:return i*e*4/s.components*s.byteLength;case da:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:case rl:return Math.max(i,16)*Math.max(e,8)/4;case nl:case sl:return Math.max(i,8)*Math.max(e,8)/2;case al:case ol:case cl:case hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:case ga:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Tl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case El:case Al:case Rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Cl:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _a:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dm(i){switch(i){case Sn:case sh:return{byteLength:1,components:1};case tr:case rh:case Yt:return{byteLength:2,components:1};case Jo:case Ko:return{byteLength:2,components:4};case Vn:case Zo:case xn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Df(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function km(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)g=i.HALF_FLOAT;else if(u instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=i.SHORT;else if(u instanceof Uint32Array)g=i.UNSIGNED_INT;else if(u instanceof Int32Array)g=i.INT;else if(u instanceof Int8Array)g=i.BYTE;else if(u instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let g=1;g<h.length;g++){let x=h[f],m=h[g];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,h[f]=m)}h.length=f+1;for(let g=0,x=h.length;g<x;g++){let m=h[g];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ym=`#ifdef USE_BATCHING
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
#endif`,Zm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ig=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ANISOTROPY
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Og=`uniform sampler2D dfgLUT;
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
}`,Bg=`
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zg=`#if defined( USE_POINTS_UV )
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
#endif`,Jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,n0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,c0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w0=`float getShadowMask() {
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
}`,T0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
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
}`,G0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform float backgroundBlurriness;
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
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
}`,q0=`#if DEPTH_PACKING == 3200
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
}`,$0=`#define DISTANCE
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`uniform float scale;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define MATCAP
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
}`,s_=`#define MATCAP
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
}`,r_=`#define NORMAL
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
}`,a_=`#define NORMAL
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
}`,o_=`#define PHONG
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
}`,l_=`#define PHONG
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
}`,c_=`#define STANDARD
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
}`,h_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,d_=`#define TOON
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
}`,f_=`uniform float size;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 color;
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
}`,__=`uniform float rotation;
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
}`,x_=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:zm,alphahash_pars_fragment:Gm,alphamap_fragment:Hm,alphamap_pars_fragment:Vm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:$m,batching_pars_vertex:Ym,batching_vertex:Zm,begin_vertex:Jm,beginnormal_vertex:Km,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:eg,clipping_planes_fragment:tg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:ag,color_pars_vertex:og,color_vertex:lg,common:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:dg,emissivemap_fragment:fg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:_g,envmap_common_pars_fragment:xg,envmap_pars_fragment:vg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Pg,envmap_vertex:Mg,fog_vertex:Sg,fog_pars_vertex:bg,fog_fragment:wg,fog_pars_fragment:Tg,gradientmap_pars_fragment:Eg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Ig,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Fg,lights_physical_pars_fragment:Og,lights_fragment_begin:Bg,lights_fragment_maps:kg,lights_fragment_end:zg,lightprobes_pars_fragment:Gg,logdepthbuf_fragment:Hg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:$g,map_particle_fragment:Yg,map_particle_pars_fragment:Zg,metalnessmap_fragment:Jg,metalnessmap_pars_fragment:Kg,morphinstance_vertex:jg,morphcolor_vertex:Qg,morphnormal_vertex:e0,morphtarget_pars_vertex:t0,morphtarget_vertex:n0,normal_fragment_begin:i0,normal_fragment_maps:s0,normal_pars_fragment:r0,normal_pars_vertex:a0,normal_vertex:o0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:c0,clearcoat_normal_fragment_maps:h0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:d0,opaque_fragment:f0,packing:p0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:_0,dithering_pars_fragment:x0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:S0,shadowmap_vertex:b0,shadowmask_pars_fragment:w0,skinbase_vertex:T0,skinning_pars_vertex:E0,skinning_vertex:A0,skinnormal_vertex:R0,specularmap_fragment:C0,specularmap_pars_fragment:I0,tonemapping_fragment:P0,tonemapping_pars_fragment:L0,transmission_fragment:D0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:F0,uv_vertex:O0,worldpos_vertex:B0,background_vert:k0,background_frag:z0,backgroundCube_vert:G0,backgroundCube_frag:H0,cube_vert:V0,cube_frag:W0,depth_vert:X0,depth_frag:q0,distance_vert:$0,distance_frag:Y0,equirect_vert:Z0,equirect_frag:J0,linedashed_vert:K0,linedashed_frag:j0,meshbasic_vert:Q0,meshbasic_frag:e_,meshlambert_vert:t_,meshlambert_frag:n_,meshmatcap_vert:i_,meshmatcap_frag:s_,meshnormal_vert:r_,meshnormal_frag:a_,meshphong_vert:o_,meshphong_frag:l_,meshphysical_vert:c_,meshphysical_frag:h_,meshtoon_vert:u_,meshtoon_frag:d_,points_vert:f_,points_frag:p_,shadow_vert:m_,shadow_frag:g_,sprite_vert:__,sprite_frag:x_},Ma=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Mn(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:xi});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===ls&&(t.minFilter=gn),new js(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Fl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new js(1,10,null),this._boxMesh=new st(new Mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===vi||e.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ol(i,e,t){return new Ma(i,{minFilter:ls,generateMipmaps:e,type:Yt,colorSpace:Dr,depthBuffer:t})}function sr(i,e,t){return new Gt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:sn,blending:xi,depthTest:!1,depthWrite:!1})}function df(i){return sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ff(i){return sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v_=256,pf=256,y_=512,Eh=class{constructor(e){this._cubeMapGenerator=new Fl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ll(6/r),16),v_),o=Math.min(2*a,pf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ol(a,!1,!1),n.texture.minFilter=gn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=M_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===vi||e.mapping===ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ll(s),pf),y_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function M_(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},ai={basic:{uniforms:un([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:un([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:un([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:un([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:un([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new He(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:un([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:un([Ce.points,Ce.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:un([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:un([Ce.common,Ce.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:un([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:un([Ce.sprite,Ce.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:un([Ce.common,Ce.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:un([Ce.lights,Ce.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ai.physical={uniforms:un([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Nl={r:0,b:0,g:0},S_=new vt,Nf=new et;Nf.set(-1,0,0,0,1,0,0,0,1);function b_(i,e,t,n,s,r){let a=new He(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function x(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let _=T.mapping;(_===vi||_===ki||_===ha||_===ua)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(R):T=e.get(T)}return T}function m(R){let T=R.background,_=f.get(R);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(R,_));let w=R.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==w){let N=T.image;if(!(N&&(T.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new Eh(i)),_.renderTarget=g.fromTexture(T,w,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=w}return _.renderTarget.texture}function p(R){let T=!1,_=x(R);_===null?E(a,o):_&&_.isColor&&(E(_,1),T=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,T){let _=x(T);_&&_.isCubeTexture?(c===void 0&&(c=new st(new Mn(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:us(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,N,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S_.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nf),c.material.toneMapped=ut.getTransfer(_.colorSpace)!==xt,(u!==_||d!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new st(new Li(2,2),new Gt({name:"BackgroundMaterial",uniforms:us(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,T){R.getRGB(Nl,mh(i)),t.buffers.color.setClear(Nl.r,Nl.g,Nl.b,T,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:p,addToRenderList:y,dispose:b}}function w_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(B,k,P,z,J){let Z=!1,j=d(B,z,P,k);r!==j&&(r=j,c(r.object)),Z=f(B,z,P,J),Z&&g(B,z,P,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,b(B,k,P,z),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function d(B,k,P,z){let J=z.wireframe===!0,Z=n[k.id];Z===void 0&&(Z={},n[k.id]=Z);let j=B.isInstancedMesh===!0?B.id:0,ue=Z[j];ue===void 0&&(ue={},Z[j]=ue);let re=ue[P.id];re===void 0&&(re={},ue[P.id]=re);let le=re[J];return le===void 0&&(le=h(l()),re[J]=le),le}function h(B){let k=[],P=[],z=[];for(let J=0;J<t;J++)k[J]=0,P[J]=0,z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:P,attributeDivisors:z,object:B,attributes:{},index:null}}function f(B,k,P,z){let J=r.attributes,Z=k.attributes,j=0,ue=P.getAttributes();for(let re in ue)if(ue[re].location>=0){let be=J[re],Ee=Z[re];if(Ee===void 0&&(re==="instanceMatrix"&&B.instanceMatrix&&(Ee=B.instanceMatrix),re==="instanceColor"&&B.instanceColor&&(Ee=B.instanceColor)),be===void 0||be.attribute!==Ee||Ee&&be.data!==Ee.data)return!0;j++}return r.attributesNum!==j||r.index!==z}function g(B,k,P,z){let J={},Z=k.attributes,j=0,ue=P.getAttributes();for(let re in ue)if(ue[re].location>=0){let be=Z[re];be===void 0&&(re==="instanceMatrix"&&B.instanceMatrix&&(be=B.instanceMatrix),re==="instanceColor"&&B.instanceColor&&(be=B.instanceColor));let Ee={};Ee.attribute=be,be&&be.data&&(Ee.data=be.data),J[re]=Ee,j++}r.attributes=J,r.attributesNum=j,r.index=z}function x(){let B=r.newAttributes;for(let k=0,P=B.length;k<P;k++)B[k]=0}function m(B){p(B,0)}function p(B,k){let P=r.newAttributes,z=r.enabledAttributes,J=r.attributeDivisors;P[B]=1,z[B]===0&&(i.enableVertexAttribArray(B),z[B]=1),J[B]!==k&&(i.vertexAttribDivisor(B,k),J[B]=k)}function y(){let B=r.newAttributes,k=r.enabledAttributes;for(let P=0,z=k.length;P<z;P++)k[P]!==B[P]&&(i.disableVertexAttribArray(P),k[P]=0)}function E(B,k,P,z,J,Z,j){j===!0?i.vertexAttribIPointer(B,k,P,J,Z):i.vertexAttribPointer(B,k,P,z,J,Z)}function b(B,k,P,z){x();let J=z.attributes,Z=P.getAttributes(),j=k.defaultAttributeValues;for(let ue in Z){let re=Z[ue];if(re.location>=0){let le=J[ue];if(le===void 0&&(ue==="instanceMatrix"&&B.instanceMatrix&&(le=B.instanceMatrix),ue==="instanceColor"&&B.instanceColor&&(le=B.instanceColor)),le!==void 0){let be=le.normalized,Ee=le.itemSize,je=e.get(le);if(je===void 0)continue;let oe=je.buffer,me=je.type,Re=je.bytesPerElement,Pe=me===i.INT||me===i.UNSIGNED_INT||le.gpuType===Zo;if(le.isInterleavedBufferAttribute){let Me=le.data,Xe=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,wt=le.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let _e=0;_e<re.locationSize;_e++)p(re.location+_e,Me.meshPerAttribute);B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let _e=0;_e<re.locationSize;_e++)m(re.location+_e);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let _e=0;_e<re.locationSize;_e++)E(re.location+_e,Ee/re.locationSize,me,be,Xe*Re,(wt+Ee/re.locationSize*_e)*Re,Pe)}else{if(le.isInstancedBufferAttribute){for(let Me=0;Me<re.locationSize;Me++)p(re.location+Me,le.meshPerAttribute);B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Me=0;Me<re.locationSize;Me++)m(re.location+Me);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let Me=0;Me<re.locationSize;Me++)E(re.location+Me,Ee/re.locationSize,me,be,Ee*Re,Ee/re.locationSize*Me*Re,Pe)}}else if(j!==void 0){let be=j[ue];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(re.location,be);break;case 3:i.vertexAttrib3fv(re.location,be);break;case 4:i.vertexAttrib4fv(re.location,be);break;default:i.vertexAttrib1fv(re.location,be)}}}}y()}function R(){N();for(let B in n){let k=n[B];for(let P in k){let z=k[P];for(let J in z){let Z=z[J];for(let j in Z)u(Z[j].object),delete Z[j];delete z[J]}}delete n[B]}}function T(B){if(n[B.id]===void 0)return;let k=n[B.id];for(let P in k){let z=k[P];for(let J in z){let Z=z[J];for(let j in Z)u(Z[j].object),delete Z[j];delete z[J]}}delete n[B.id]}function _(B){for(let k in n){let P=n[k];for(let z in P){let J=P[z];if(J[B.id]===void 0)continue;let Z=J[B.id];for(let j in Z)u(Z[j].object),delete Z[j];delete J[B.id]}}}function w(B){for(let k in n){let P=n[k],z=B.isInstancedMesh===!0?B.id:0,J=P[z];if(J!==void 0){for(let Z in J){let j=J[Z];for(let ue in j)u(j[ue].object),delete j[ue];delete J[Z]}delete P[z],Object.keys(P).length===0&&delete n[k]}}}function N(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function T_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function E_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Wn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let w=_===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Sn&&_!==xn&&!w&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ke("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:b,maxSamples:R,samples:T}}function A_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new zn,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,E=y*4,b=p.clippingState||null;l.value=b,b=u(g,h,E,f);for(let R=0;R!==E;++R)b[R]=t[R];p.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,b=f;E!==x;++E,b+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var mf=256,R_=3,C_=20,Uf=256,Ff=16,I_=3,P_=new W,L_=new He,ir=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=P_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(L_));let m=new js(n,s,u);return m.position.copy(o),m.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(mf,Ll(e))}_fromTexture(e,t){e.mapping===vi||e.mapping===ki?this._setSize(e.image.length===0?mf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ol(e,!1,!1),n=Math.log2(e)-R_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ol(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=D_(),this._integrationMaterial=N_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ff);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-I_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Uf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=U_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function D_(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uf}u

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
	`)}function N_(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ff}},`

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
	`)}function U_(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C_}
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
	`)}function F_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ha||f===ua)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new Ma(g.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===ha||f===ua,x=f===vi||f===ki;if(g||x){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new ir(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return g&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new ir(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===ha?h.mapping=vi:f===ua&&(h.mapping=ki),h}function l(h){let f=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function O_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function B_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function d(g){let x=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,E=m.count>=65535?Xs:Ws,b=new E(Math.ceil(y/3)*6,1),R=b.array;if(x!==null){let _=x.array;p=x.version;for(let w=0,N=0;w<y;w+=3){let I=_[w+0],B=_[w+1],k=_[w+2];R[N++]=I,R[N++]=B,R[N++]=B,R[N++]=k,R[N++]=k,R[N++]=I}}else{p=m.version;for(let _=0,w=0;_<y;_+=3){let N=_+0,I=_+1,B=_+2;R[w++]=N,R[w++]=I,R[w++]=I,R[w++]=B,R[w++]=B,R[w++]=N}}b.version=p;let T=r.get(g);T&&e.remove(T),r.set(g,b)}function h(g){let x=r.get(g);if(x){let m=g.index;m!==null&&x.version<m.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function k_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=h[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function z_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function G_(i,e,t){let n=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let N=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let b=o.attributes.position.count*E,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*R*4*d),_=new Br(T,b,R,d);_.type=xn,_.needsUpdate=!0;let w=E*4;for(let I=0;I<d;I++){let B=m[I],k=p[I],P=y[I],z=b*R*4*I;for(let J=0;J<B.count;J++){let Z=J*w;f===!0&&(s.fromBufferAttribute(B,J),T[z+Z+0]=s.x,T[z+Z+1]=s.y,T[z+Z+2]=s.z,T[z+Z+3]=0),g===!0&&(s.fromBufferAttribute(k,J),T[z+Z+4]=s.x,T[z+Z+5]=s.y,T[z+Z+6]=s.z,T[z+Z+7]=0),x===!0&&(s.fromBufferAttribute(P,J),T[z+Z+8]=s.x,T[z+Z+9]=s.y,T[z+Z+10]=s.z,T[z+Z+11]=P.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new Oe(b,R)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function H_(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var V_={[sa]:"LINEAR_TONE_MAPPING",[ra]:"REINHARD_TONE_MAPPING",[aa]:"CINEON_TONE_MAPPING",[os]:"ACES_FILMIC_TONE_MAPPING",[la]:"AGX_TONE_MAPPING",[ca]:"NEUTRAL_TONE_MAPPING",[oa]:"CUSTOM_TONE_MAPPING"};function W_(i,e,t,n,s,r){let a=new zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ot;u.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new mt([0,2,0,0,2,0],2));let d=new Js({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new st(u,d),f=new Oi(-1,1,1,-1,0,1),g=null,x=null,m=!1,p,y=null,E=[],b=!1,R=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let w=0;w<E.length;w++){let N=E[w];N.setSize&&N.setSize(T,_)}},this.setEffects=function(T){E=T,b=E.length>0&&E[0].isRenderPass===!0;let _=a.width,w=a.height;E.length>0&&o===null&&(o=new zt(_,w,{type:Yt,depthBuffer:!1,stencilBuffer:!1}),l=new zt(_,w,{type:Yt,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(I=>I.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new _i(_,w),r===!0&&(c.format=si,c.type=cs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let I=0;I<E.length;I++){let B=E[I];B.setSize&&B.setSize(_,w),N&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(T,_){if(m||T.toneMapping===ii&&E.length===0)return!1;if(y=_,_!==null){let w=_.width,N=_.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return b===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=ii,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=p,m=!0;let _=performance.now(),w=(_-R)/1e3;R=_;let N=a,I=o;for(let B=0;B<E.length;B++){let k=E[B];k.enabled!==!1&&(k.render(T,I,N,w),k.needsSwap!==!1&&(N=I,I=I===o?l:o))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,d.defines={},ut.getTransfer(g)===xt&&(d.defines.SRGB_TRANSFER="");let B=V_[x];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,T.setRenderTarget(y),T.render(h,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Of=new _n,Bf=new _i(1,1),kf=new Xr(1),zf=new Br,Gf=new Io,Hf=new Vr,gf=[],_f=[],xf=new Float32Array(16),vf=new Float32Array(9),yf=new Float32Array(4);function rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=gf[s];if(r===void 0&&(r=new Float32Array(s),gf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=_f[e];t===void 0&&(t=new Int32Array(e),_f[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function X_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function Z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;yf.set(n),i.uniformMatrix2fv(this.addr,!1,yf),Jt(t,n)}}function J_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;vf.set(n),i.uniformMatrix3fv(this.addr,!1,vf),Jt(t,n)}}function K_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;xf.set(n),i.uniformMatrix4fv(this.addr,!1,xf),Jt(t,n)}}function j_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function zl(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function ax(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zl(Bf):r=Of,t.setTexture2D(e||r,s)}function ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gf,s)}function lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zl(kf):r=Hf,t.setTextureCube(e||r,s)}function cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||zf,s)}function hx(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return $_;case 35666:return Y_;case 35674:return Z_;case 35675:return J_;case 35676:return K_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function ux(i,e){i.uniform1fv(this.addr,e)}function dx(i,e){let t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function fx(i,e){let t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function px(i,e){let t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function mx(i,e){let t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gx(i,e){let t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function _x(i,e){let t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xx(i,e){i.uniform1iv(this.addr,e)}function vx(i,e){i.uniform2iv(this.addr,e)}function yx(i,e){i.uniform3iv(this.addr,e)}function Mx(i,e){i.uniform4iv(this.addr,e)}function Sx(i,e){i.uniform1uiv(this.addr,e)}function bx(i,e){i.uniform2uiv(this.addr,e)}function wx(i,e){i.uniform3uiv(this.addr,e)}function Tx(i,e){i.uniform4uiv(this.addr,e)}function Ex(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zl(Bf):a=Of;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Ax(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gf,r[a])}function Rx(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zl(kf):a=Hf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Cx(i,e,t){let n=this.cache,s=e.length,r=kl(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||zf,r[a])}function Ix(i){switch(i){case 5126:return ux;case 35664:return dx;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return _x;case 5124:case 35670:return xx;case 35667:case 35671:return vx;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return bx;case 36295:return wx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}var Ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hx(t.type)}},Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ix(t.type)}},Ch=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},wh=/(\w+)(\])?(\[|\.)?/g;function Mf(i,e){i.seq.push(e),i.map[e.id]=e}function Px(i,e,t){let n=i.name,s=n.length;for(wh.lastIndex=0;;){let r=wh.exec(n),a=wh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mf(t,c===void 0?new Ah(o,i,e):new Rh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Ch(o),Mf(t,d)),t=d}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Px(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Lx=37297,Dx=0;function Nx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var bf=new et;function Ux(i){ut._getMatrix(bf,ut.workingColorSpace,i);let e=`mat3( ${bf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function wf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Nx(i.getShaderSource(e),o)}else return r}function Fx(i,e){let t=Ux(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ox={[sa]:"Linear",[ra]:"Reinhard",[aa]:"Cineon",[os]:"ACESFilmic",[la]:"AgX",[ca]:"Neutral",[oa]:"Custom"};function Bx(i,e){let t=Ox[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ul=new W;function kx(){ut.getLuminanceCoefficients(Ul);let i=Ul.x.toFixed(4),e=Ul.y.toFixed(4),t=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function Gx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ya(i){return i!==""}function Tf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ih(i){return i.replace(Vx,Wx)}function Wx(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ih(t)}var Xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Af(i){return i.replace(Xx,qx)}function qx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var $x={[rs]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function Yx(i){return $x[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zx={[ki]:"ENVMAP_MODE_REFRACTION"};function Jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Kx={[$o]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function jx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Kx[i.combine]||"ENVMAP_BLENDING_NONE"}function Qx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Yx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Jx(t),d=jx(t),h=zx(t),f=Gx(r),g=s.createProgram(),x,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ya).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ya).join(`
`),m.length>0&&(m+=`
`)):(x=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),m=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?at.tonemapping_pars_fragment:"",t.toneMapping!==ii?Bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Fx("linearToOutputTexel",t.outputColorSpace),kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ya).join(`
`)),a=Ih(a),a=Tf(a,t),a=Ef(a,t),o=Ih(o),o=Tf(o,t),o=Ef(o,t),a=Af(a),o=Af(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+x+a,E=p+m+o,b=Sf(s,s.VERTEX_SHADER,y),R=Sf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,b),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(I){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(R)||"",z=B.trim(),J=k.trim(),Z=P.trim(),j=!0,ue=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,R);else{let re=wf(s,b,"vertex"),le=wf(s,R,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+z+`
`+re+`
`+le)}else z!==""?Ke("WebGLProgram: Program Info Log:",z):(J===""||Z==="")&&(ue=!1);ue&&(I.diagnostics={runnable:j,programLog:z,vertexShader:{log:J,prefix:x},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(b),s.deleteShader(R),_=new nr(s,g),w=Hx(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,Lx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=R,this}var ev=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lh(e),t.set(e,n)),n}},Lh=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function tv(i){return i===zi||i===ga||i===_a}function nv(i,e,t,n,s,r){let a=new Gs,o=new Ph,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,w,N,I,B,k){let P=I.fog,z=B.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,j=e.get(_.envMap||J,Z),ue=h[_.type],re=n.precision;_.precision!==null&&(re=n.getMaxPrecision(_.precision),re!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",re,"instead."));let le=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,be=le!==void 0?le.length:0,Ee=0;z.morphAttributes.position!==void 0&&(Ee=1),z.morphAttributes.normal!==void 0&&(Ee=2),z.morphAttributes.color!==void 0&&(Ee=3);let je,oe,me,Re;if(ue){let Se=ai[ue];je=Se.vertexShader,oe=Se.fragmentShader}else{je=_.vertexShader,oe=_.fragmentShader;let Se=o.getVertexShaderStage(_),nt=o.getFragmentShaderStage(_);o.update(_,Se,nt),me=Se.id,Re=nt.id}let Pe=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Xe=B.isInstancedMesh===!0,wt=B.isBatchedMesh===!0,_e=!!_.map,tt=!!_.matcap,rt=!!j,Qe=rt&&j.isPMREMTexture===!0,Tt=!!_.aoMap,_t=!!_.lightMap,Ut=!!_.bumpMap&&_.wireframe===!1,it=!!_.normalMap,Ie=!!_.displacementMap,he=!!_.emissiveMap,Ve=!!_.metalnessMap,ye=!!_.roughnessMap,qe=_.anisotropy>0,D=_.clearcoat>0,Ne=_.diffuseRoughness>0,xe=_.dispersion>0,de=_.retroreflectivity>0,$=_.iridescence>0,Ae=_.sheen>0,Le=_.transmission>0,ze=qe&&!!_.anisotropyMap,C=D&&!!_.clearcoatMap,M=D&&!!_.clearcoatNormalMap,X=D&&!!_.clearcoatRoughnessMap,U=Ne&&!!_.diffuseRoughnessMap,F=$&&!!_.iridescenceMap,G=$&&!!_.iridescenceThicknessMap,ne=Ae&&!!_.sheenColorMap,ee=Ae&&!!_.sheenRoughnessMap,K=!!_.specularMap,pe=!!_.specularColorMap,ve=!!_.specularIntensityMap,v=Le&&!!_.transmissionMap,L=Le&&!!_.thicknessMap,V=!!_.gradientMap,te=!!_.alphaMap,se=_.alphaTest>0,ae=!!_.alphaHash,ge=!!_.extensions,ce=ii;_.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ce=i.toneMapping);let Fe=Qe?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Ue={shaderID:ue,shaderType:_.type,shaderName:_.name,vertexShader:je,fragmentShader:oe,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:re,batching:wt,batchingColor:wt&&B._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&B.instanceColor!==null,instancingMorph:Xe&&B.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:tt,envMap:rt,envMapMode:rt&&j.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?Fe.length-1:null,envMapSize:Qe?Fe[0].width:null,aoMap:Tt,lightMap:_t,bumpMap:Ut,normalMap:it,displacementMap:Ie,emissiveMap:he,normalMapObjectSpace:it&&_.normalMapType===Yd,normalMapTangentSpace:it&&_.normalMapType===xa,packedNormalMap:it&&_.normalMapType===xa&&tv(_.normalMap.format),metalnessMap:Ve,roughnessMap:ye,anisotropy:qe,anisotropyMap:ze,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:Ne,diffuseRoughnessMap:U,dispersion:xe,retroreflection:de,iridescence:$,iridescenceMap:F,iridescenceThicknessMap:G,sheen:Ae,sheenColorMap:ne,sheenRoughnessMap:ee,specularMap:K,specularColorMap:pe,specularIntensityMap:ve,transmission:Le,transmissionMap:v,thicknessMap:L,gradientMap:V,opaque:_.transparent===!1&&_.blending===er&&_.alphaToCoverage===!1,alphaMap:te,alphaTest:se,alphaHash:ae,combine:_.combine,mapUv:_e&&f(_.map.channel),aoMapUv:Tt&&f(_.aoMap.channel),lightMapUv:_t&&f(_.lightMap.channel),bumpMapUv:Ut&&f(_.bumpMap.channel),normalMapUv:it&&f(_.normalMap.channel),displacementMapUv:Ie&&f(_.displacementMap.channel),emissiveMapUv:he&&f(_.emissiveMap.channel),metalnessMapUv:Ve&&f(_.metalnessMap.channel),roughnessMapUv:ye&&f(_.roughnessMap.channel),anisotropyMapUv:ze&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:U&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:F&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:G&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(_.sheenRoughnessMap.channel),specularMapUv:K&&f(_.specularMap.channel),specularColorMapUv:pe&&f(_.specularColorMap.channel),specularIntensityMapUv:ve&&f(_.specularIntensityMap.channel),transmissionMapUv:v&&f(_.transmissionMap.channel),thicknessMapUv:L&&f(_.thicknessMap.channel),alphaMapUv:te&&f(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(it||qe),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(_e||te),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&it===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:he&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rn,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ge&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&_.extensions.multiDraw===!0||wt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function x(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)w.push(N),w.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(m(w,_),p(w,_)),w.push(_.customProgramCacheKey),w.join()}function m(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapPMREM),_.push(w.envMapMaxLod),_.push(w.envMapSize),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.diffuseRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbeGrids),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function p(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let w=h[_.type],N;if(w){let I=ai[w];N=Mi.clone(I.uniforms)}else N=_.uniforms;return N}function E(_,w){let N=u.get(w);return N!==void 0?++N.usedTimes:(N=new Qx(i,w,_,s),c.push(N),u.set(w,N)),N}function b(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:y,acquireProgram:E,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:T}}function iv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function sv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function If(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,x,m,p){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:p},i[e]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=g,y.materialVariant=a(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=m,y.group=p),e++,y}function l(h,f,g,x,m,p,y){y.reversedDepth===!0&&(m=-m);let E=o(h,f,g,x,m,p);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function c(h,f,g,x,m,p){let y=o(h,f,g,x,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,f){t.length>1&&t.sort(h||sv),n.length>1&&n.sort(f||Cf),s.length>1&&s.sort(f||Cf)}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function rv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new If,i.set(n,[a])):s>=r.length?(a=new If,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new He};break;case"SpotLight":t={position:new W,direction:new W,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lv=0;function cv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hv(i){let e=new av,t=ov(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new vt,a=new vt;function o(c){let u=0,d=0,h=0,f=0,g=0,x=0,m=0,p=0,y=0,E=0,b=0,R=0,T=0,_=0,w=0,N=0;c.sort(cv);for(let B=0,k=c.length;B<k;B++){let P=c[B],z=P.color,J=P.intensity,Z=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zi?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=z.r*J,d+=z.g*J,h+=z.b*J;else if(P.isSunLight){let ue=e.get(P);if(ue.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let re=P.shadow,le=t.get(P);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[g]=le,n.sunShadowMap[g]=j;let be=re.getViewportCount();for(let Ee=0;Ee<be;Ee++)n.sunShadowMatrix[x+Ee]=re.getMatrix(Ee),n.sunShadowCascade[x+Ee]=re._cascadeData[Ee];x+=be,g++}n.sun[f]=ue,f++}else if(P.isDirectionalLight){let ue=e.get(P);if(ue.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let re=P.shadow,le=t.get(P);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=P.shadow.matrix,R++}n.directional[m]=ue,m++}else if(P.isSpotLight){let ue=e.get(P);ue.position.setFromMatrixPosition(P.matrixWorld),ue.color.copy(z).multiplyScalar(J),ue.distance=Z,ue.coneCos=Math.cos(P.angle),ue.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ue.decay=P.decay,n.spot[y]=ue;let re=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,re.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[y]=re.matrix,P.castShadow){let le=t.get(P);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.spotShadow[y]=le,n.spotShadowMap[y]=j,_++}y++}else if(P.isRectAreaLight){let ue=e.get(P);ue.color.copy(z).multiplyScalar(J),ue.halfWidth.set(P.width*.5,0,0),ue.halfHeight.set(0,P.height*.5,0),n.rectArea[E]=ue,E++}else if(P.isPointLight){let ue=e.get(P);if(ue.color.copy(P.color).multiplyScalar(P.intensity),ue.distance=P.distance,ue.decay=P.decay,P.castShadow){let re=P.shadow,le=t.get(P);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,n.pointShadow[p]=le,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=P.shadow.matrix,T++}n.point[p]=ue,p++}else if(P.isHemisphereLight){let ue=e.get(P);ue.skyColor.copy(P.color).multiplyScalar(J),ue.groundColor.copy(P.groundColor).multiplyScalar(J),n.hemi[b]=ue,b++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ce.LTC_FLOAT_1,n.rectAreaLTC2=Ce.LTC_FLOAT_2):(n.rectAreaLTC1=Ce.LTC_HALF_1,n.rectAreaLTC2=Ce.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==y||I.rectAreaLength!==E||I.hemiLength!==b||I.numSunShadows!==g||I.numDirectionalShadows!==R||I.numPointShadows!==T||I.numSpotShadows!==_||I.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=E,n.point.length=p,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=y,I.rectAreaLength=E,I.hemiLength=b,I.numSunShadows=g,I.numDirectionalShadows=R,I.numPointShadows=T,I.numSpotShadows=_,I.numSpotMaps=w,n.version=lv++)}function l(c,u){let d=0,h=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let b=c[y];if(b.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),d++}else if(b.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),h++}else if(b.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),g++}else if(b.isRectAreaLight){let R=n.rectArea[x];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Pf(i){let e=new hv(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function uv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Pf(i),e.set(s,[o])):r>=a.length?(o=new Pf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,pv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],mv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Lf=new vt,va=new W,Th=new W;function gv(i,e,t){let n=new Pi,s=new Oe,r=new Oe,a=new At,o=new Do,l=new No,c={},u=t.maxTextureSize,d={[Bi]:sn,[sn]:Bi,[rn]:rn},h=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ot;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new st(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let p=this.type;this.render=function(T,_,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Td&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let N=i.getRenderTarget(),I=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),k=i.state;k.setBlending(xi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let P=p!==this.type;P&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(J=>J.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,J=T.length;z<J;z++){let Z=T[z],j=Z.shadow;if(j===void 0){Ke("WebGLShadowMap:",Z,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ue=j.getFrameExtents();s.multiply(ue),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,j.mapSize.y=r.y));let re=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=re,j.map===null||P===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Qs){if(Z.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new zt(s.x,s.y,{format:zi,type:Yt,minFilter:gn,magFilter:gn,generateMipmaps:!1}),j.map.texture.name=Z.name+".shadowMap",j.map.depthTexture=new _i(s.x,s.y,xn),j.map.depthTexture.name=Z.name+".shadowMapDepth",j.map.depthTexture.format=Kn,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ft,j.map.depthTexture.magFilter=Ft}else Z.isPointLight?(j.map=new Ma(s.x),j.map.depthTexture=new Xr(s.x,Vn)):(j.map=new zt(s.x,s.y),j.map.depthTexture=new _i(s.x,s.y,Vn)),j.map.depthTexture.name=Z.name+".shadowMap",j.map.depthTexture.format=Kn,this.type===rs?(j.map.depthTexture.compareFunction=re?uh:hh,j.map.depthTexture.minFilter=gn,j.map.depthTexture.magFilter=gn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ft,j.map.depthTexture.magFilter=Ft);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let le=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();Z.isPointLight!==!0&&j.updateMatrices(Z,w);let be=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:w.layers;for(let Ee=0;Ee<le;Ee++){let je=j.getCamera(Ee);if(Z.isPointLight){let oe=j.camera,me=j.matrix,Re=Z.distance||oe.far;Re!==oe.far&&(oe.far=Re,oe.updateProjectionMatrix()),va.setFromMatrixPosition(Z.matrixWorld),oe.position.copy(va),Th.copy(oe.position),Th.add(pv[Ee]),oe.up.copy(mv[Ee]),oe.lookAt(Th),oe.updateMatrixWorld(),me.makeTranslation(-va.x,-va.y,-va.z),Lf.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Lf,oe.coordinateSystem,oe.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(j.map),i.clear());let oe=j.getViewport(Ee);a.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),k.viewport(a)}n=j.getFrustum(Ee),b(_,w,je,Z,be,this.type)}j.isPointLightShadow!==!0&&this.type===Qs&&y(j,w),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(N,I,B)};function y(T,_){let w=e.update(x);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new zt(s.x,s.y,{format:zi,type:Yt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,w,h,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,w,f,x,null)}function E(T,_,w,N){let I=null,B=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)I=B;else if(I=w.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=I.uuid,P=_.uuid,z=c[k];z===void 0&&(z={},c[k]=z);let J=z[P];J===void 0&&(J=I.clone(),z[P]=J,_.addEventListener("dispose",R)),I=J}if(I.visible=_.visible,I.wireframe=_.wireframe,N===Qs?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:d[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let k=i.properties.get(I);k.light=w}return I}function b(T,_,w,N,I,B){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===Qs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let z=e.update(T),J=T.material;if(Array.isArray(J)){let Z=z.groups;for(let j=0,ue=Z.length;j<ue;j++){let re=Z[j],le=J[re.materialIndex];if(le&&le.visible){let be=E(T,le,N,B);T.onBeforeShadow(i,T,_,w,z,be,re),i.renderBufferDirect(w,null,z,be,T,re),T.onAfterShadow(i,T,_,w,z,be,re)}}}else if(J.visible){let Z=E(T,J,N,B);T.onBeforeShadow(i,T,_,w,z,Z,null),i.renderBufferDirect(w,null,z,Z,T,null),T.onAfterShadow(i,T,_,w,z,Z,null)}}let P=T.children;for(let z=0,J=P.length;z<J;z++)b(P[z],_,w,N,I,B)}function R(T){T.target.removeEventListener("dispose",R);for(let w in c){let N=c[w],I=T.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function _v(i,e){function t(){let v=!1,L=new At,V=null,te=new At(0,0,0,0);return{setMask:function(se){V!==se&&!v&&(i.colorMask(se,se,se,se),V=se)},setLocked:function(se){v=se},setClear:function(se,ae,ge,ce,Fe){Fe===!0&&(se*=ce,ae*=ce,ge*=ce),L.set(se,ae,ge,ce),te.equals(L)===!1&&(i.clearColor(se,ae,ge,ce),te.copy(L))},reset:function(){v=!1,V=null,te.set(-1,0,0,0)}}}function n(){let v=!1,L=!1,V=null,te=null,se=null;return{setReversed:function(ae){if(L!==ae){let ge=e.get("EXT_clip_control");ae?ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.ZERO_TO_ONE_EXT):ge.clipControlEXT(ge.LOWER_LEFT_EXT,ge.NEGATIVE_ONE_TO_ONE_EXT),L=ae;let ce=se;se=null,this.setClear(ce)}},getReversed:function(){return L},setTest:function(ae){ae?Me(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(ae){V!==ae&&!v&&(i.depthMask(ae),V=ae)},setFunc:function(ae){if(L&&(ae=rf[ae]),te!==ae){switch(ae){case vo:i.depthFunc(i.NEVER);break;case yo:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case wo:i.depthFunc(i.GREATER);break;case To:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=ae}},setLocked:function(ae){v=ae},setClear:function(ae){se!==ae&&(se=ae,L&&(ae=1-ae),i.clearDepth(ae))},reset:function(){v=!1,V=null,te=null,se=null,L=!1}}}function s(){let v=!1,L=null,V=null,te=null,se=null,ae=null,ge=null,ce=null,Fe=null;return{setTest:function(Ue){v||(Ue?Me(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Ue){L!==Ue&&!v&&(i.stencilMask(Ue),L=Ue)},setFunc:function(Ue,Se,nt){(V!==Ue||te!==Se||se!==nt)&&(i.stencilFunc(Ue,Se,nt),V=Ue,te=Se,se=nt)},setOp:function(Ue,Se,nt){(ae!==Ue||ge!==Se||ce!==nt)&&(i.stencilOp(Ue,Se,nt),ae=Ue,ge=Se,ce=nt)},setLocked:function(Ue){v=Ue},setClear:function(Ue){Fe!==Ue&&(i.clearStencil(Ue),Fe=Ue)},reset:function(){v=!1,L=null,V=null,te=null,se=null,ae=null,ge=null,ce=null,Fe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,E=null,b=null,R=null,T=null,_=null,w=new He(0,0,0),N=0,I=!1,B=null,k=null,P=null,z=null,J=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ue=0,re=i.getParameter(i.VERSION);re.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(re)[1]),j=ue>=1):re.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),j=ue>=2);let le=null,be={},Ee=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),oe=new At().fromArray(Ee),me=new At().fromArray(je);function Re(v,L,V,te){let se=new Uint8Array(4),ae=i.createTexture();i.bindTexture(v,ae),i.texParameteri(v,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(v,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ge=0;ge<V;ge++)v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY?i.texImage3D(L,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(L+ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return ae}let Pe={};Pe[i.TEXTURE_2D]=Re(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(i.DEPTH_TEST),a.setFunc(Fs),it(!1),Ie(Kc),Me(i.CULL_FACE),_t(xi);function Me(v){u[v]!==!0&&(i.enable(v),u[v]=!0)}function Xe(v){u[v]!==!1&&(i.disable(v),u[v]=!1)}function wt(v,L){return v===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===L&&h[i.READ_FRAMEBUFFER]===L?!1:(i.bindFramebuffer(i.FRAMEBUFFER,L),h[i.DRAW_FRAMEBUFFER]=L,h[i.READ_FRAMEBUFFER]=L,!0):h[v]===L?!1:(i.bindFramebuffer(v,L),h[v]=L,!0)}function _e(v){return v===i.FRAMEBUFFER&&(v=i.DRAW_FRAMEBUFFER),h[v]||null}function tt(v,L){let V=g,te=!1;if(v){V=f.get(L),V===void 0&&(V=[],f.set(L,V));let se=v.textures;if(V.length!==se.length||V[0]!==i.COLOR_ATTACHMENT0){for(let ae=0,ge=se.length;ae<ge;ae++)V[ae]=i.COLOR_ATTACHMENT0+ae;V.length=se.length,te=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,te=!0);te&&i.drawBuffers(V)}function rt(v){return x!==v?(i.useProgram(v),x=v,!0):!1}let Qe={[as]:i.FUNC_ADD,[Ad]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};Qe[Cd]=i.MIN,Qe[Id]=i.MAX;let Tt={[Pd]:i.ZERO,[Ld]:i.ONE,[Dd]:i.SRC_COLOR,[eh]:i.SRC_ALPHA,[kd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Ud]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[th]:i.ONE_MINUS_SRC_ALPHA,[Bd]:i.ONE_MINUS_DST_COLOR,[Fd]:i.ONE_MINUS_DST_ALPHA,[zd]:i.CONSTANT_COLOR,[Gd]:i.ONE_MINUS_CONSTANT_COLOR,[Hd]:i.CONSTANT_ALPHA,[Vd]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(v,L,V,te,se,ae,ge,ce,Fe,Ue){if(v===xi){m===!0&&(Xe(i.BLEND),m=!1);return}if(m===!1&&(Me(i.BLEND),m=!0),v!==Ed){if(v!==p||Ue!==I){if((y!==as||R!==as)&&(i.blendEquation(i.FUNC_ADD),y=as,R=as),Ue)switch(v){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ze("WebGLState: Invalid blending: ",v);break}else switch(v){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qc:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",v);break}E=null,b=null,T=null,_=null,w.set(0,0,0),N=0,p=v,I=Ue}return}se=se||L,ae=ae||V,ge=ge||te,(L!==y||se!==R)&&(i.blendEquationSeparate(Qe[L],Qe[se]),y=L,R=se),(V!==E||te!==b||ae!==T||ge!==_)&&(i.blendFuncSeparate(Tt[V],Tt[te],Tt[ae],Tt[ge]),E=V,b=te,T=ae,_=ge),(ce.equals(w)===!1||Fe!==N)&&(i.blendColor(ce.r,ce.g,ce.b,Fe),w.copy(ce),N=Fe),p=v,I=!1}function Ut(v,L){v.side===rn?Xe(i.CULL_FACE):Me(i.CULL_FACE);let V=v.side===sn;L&&(V=!V),it(V),v.blending===er&&v.transparent===!1?_t(xi):_t(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),a.setFunc(v.depthFunc),a.setTest(v.depthTest),a.setMask(v.depthWrite),r.setMask(v.colorWrite);let te=v.stencilWrite;o.setTest(te),te&&(o.setMask(v.stencilWriteMask),o.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),o.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),Ve(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(v){B!==v&&(v?i.frontFace(i.CW):i.frontFace(i.CCW),B=v)}function Ie(v){v!==bd?(Me(i.CULL_FACE),v!==k&&(v===Kc?i.cullFace(i.BACK):v===wd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),k=v}function he(v){v!==P&&(j&&i.lineWidth(v),P=v)}function Ve(v,L,V){v?(Me(i.POLYGON_OFFSET_FILL),(z!==L||J!==V)&&(z=L,J=V,a.getReversed()&&(L=-L,V=-V),i.polygonOffset(L,V))):Xe(i.POLYGON_OFFSET_FILL)}function ye(v){v?Me(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function qe(v){v===void 0&&(v=i.TEXTURE0+Z-1),le!==v&&(i.activeTexture(v),le=v)}function D(v,L,V){V===void 0&&(le===null?V=i.TEXTURE0+Z-1:V=le);let te=be[V];te===void 0&&(te={type:void 0,texture:void 0},be[V]=te),(te.type!==v||te.texture!==L)&&(le!==V&&(i.activeTexture(V),le=V),i.bindTexture(v,L||Pe[v]),te.type=v,te.texture=L)}function Ne(){let v=be[le];v!==void 0&&v.type!==void 0&&(i.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(v){Ze("WebGLState:",v)}}function de(){try{i.compressedTexImage3D(...arguments)}catch(v){Ze("WebGLState:",v)}}function $(){try{i.texSubImage2D(...arguments)}catch(v){Ze("WebGLState:",v)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(v){Ze("WebGLState:",v)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(v){Ze("WebGLState:",v)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(v){Ze("WebGLState:",v)}}function C(){try{i.texStorage2D(...arguments)}catch(v){Ze("WebGLState:",v)}}function M(){try{i.texStorage3D(...arguments)}catch(v){Ze("WebGLState:",v)}}function X(){try{i.texImage2D(...arguments)}catch(v){Ze("WebGLState:",v)}}function U(){try{i.texImage3D(...arguments)}catch(v){Ze("WebGLState:",v)}}function F(v){return d[v]!==void 0?d[v]:i.getParameter(v)}function G(v,L){d[v]!==L&&(i.pixelStorei(v,L),d[v]=L)}function ne(v){oe.equals(v)===!1&&(i.scissor(v.x,v.y,v.z,v.w),oe.copy(v))}function ee(v){me.equals(v)===!1&&(i.viewport(v.x,v.y,v.z,v.w),me.copy(v))}function K(v,L){let V=c.get(L);V===void 0&&(V=new WeakMap,c.set(L,V));let te=V.get(v);te===void 0&&(te=i.getUniformBlockIndex(L,v.name),i.uniformBlockBinding(L,te,te),V.set(v,te))}function pe(v,L,V){let se=c.get(L).get(v);l[se]!==V&&(i.bindBufferBase(i.UNIFORM_BUFFER,se,V),l[se]=V)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},le=null,be={},h={},l={},f=new WeakMap,g=[],x=null,m=!1,p=null,y=null,E=null,b=null,R=null,T=null,_=null,w=new He(0,0,0),N=0,I=!1,B=null,k=null,P=null,z=null,J=null,oe.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Me,disable:Xe,bindFramebuffer:wt,getBoundFramebuffer:_e,drawBuffers:tt,useProgram:rt,setBlending:_t,setMaterial:Ut,setFlipSided:it,setCullFace:Ie,setLineWidth:he,setPolygonOffset:Ve,setScissorTest:ye,activeTexture:qe,bindTexture:D,unbindTexture:Ne,compressedTexImage2D:xe,compressedTexImage3D:de,texImage2D:X,texImage3D:U,pixelStorei:G,getParameter:F,updateUBOMapping:K,uniformBlockBinding:pe,texStorage2D:C,texStorage3D:M,texSubImage2D:$,texSubImage3D:Ae,compressedTexSubImage2D:Le,compressedTexSubImage3D:ze,scissor:ne,viewport:ee,reset:ve}}function xv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Oe,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,M){return m?new OffscreenCanvas(C,M):Ur("canvas")}function y(C,M,X){let U=1,F=ze(C);if((F.width>X||F.height>X)&&(U=X/Math.max(F.width,F.height)),U<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let G=Math.floor(U*F.width),ne=Math.floor(U*F.height);h===void 0&&(h=p(G,ne));let ee=M?p(G,ne):h;return ee.width=G,ee.height=ne,ee.getContext("2d").drawImage(C,0,0,G,ne),Ke("WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+G+"x"+ne+")."),ee}else return"data"in C&&Ke("WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),C;return C}function E(C){return C.type===xn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function b(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,M,X,U,F,G=!1){if(C!==null){if(i[C]!==void 0)return i[C];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ne;U&&(ne=e.get("EXT_texture_norm16"),ne||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=M;if(M===i.RED&&(X===i.FLOAT&&(ee=i.R32F),X===i.HALF_FLOAT&&(ee=i.R16F),X===i.UNSIGNED_BYTE&&(ee=i.R8),X===i.UNSIGNED_SHORT&&ne&&(ee=ne.R16_EXT),X===i.SHORT&&ne&&(ee=ne.R16_SNORM_EXT)),M===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.R8UI),X===i.UNSIGNED_SHORT&&(ee=i.R16UI),X===i.UNSIGNED_INT&&(ee=i.R32UI),X===i.BYTE&&(ee=i.R8I),X===i.SHORT&&(ee=i.R16I),X===i.INT&&(ee=i.R32I)),M===i.RG&&(X===i.FLOAT&&(ee=i.RG32F),X===i.HALF_FLOAT&&(ee=i.RG16F),X===i.UNSIGNED_BYTE&&(ee=i.RG8),X===i.UNSIGNED_SHORT&&ne&&(ee=ne.RG16_EXT),X===i.SHORT&&ne&&(ee=ne.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RG8UI),X===i.UNSIGNED_SHORT&&(ee=i.RG16UI),X===i.UNSIGNED_INT&&(ee=i.RG32UI),X===i.BYTE&&(ee=i.RG8I),X===i.SHORT&&(ee=i.RG16I),X===i.INT&&(ee=i.RG32I)),M===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),X===i.UNSIGNED_INT&&(ee=i.RGB32UI),X===i.BYTE&&(ee=i.RGB8I),X===i.SHORT&&(ee=i.RGB16I),X===i.INT&&(ee=i.RGB32I)),M===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),X===i.UNSIGNED_INT&&(ee=i.RGBA32UI),X===i.BYTE&&(ee=i.RGBA8I),X===i.SHORT&&(ee=i.RGBA16I),X===i.INT&&(ee=i.RGBA32I)),M===i.RGB&&(X===i.UNSIGNED_SHORT&&ne&&(ee=ne.RGB16_EXT),X===i.SHORT&&ne&&(ee=ne.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),M===i.RGBA){let K=G?Nr:ut.getTransfer(F);X===i.FLOAT&&(ee=i.RGBA32F),X===i.HALF_FLOAT&&(ee=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ee=K===xt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&ne&&(ee=ne.RGBA16_EXT),X===i.SHORT&&ne&&(ee=ne.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function _(C,M){let X;return C?M===null||M===Vn||M===cs?X=i.DEPTH24_STENCIL8:M===xn?X=i.DEPTH32F_STENCIL8:M===tr&&(X=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Vn||M===cs?X=i.DEPTH_COMPONENT24:M===xn?X=i.DEPTH_COMPONENT32F:M===tr&&(X=i.DEPTH_COMPONENT16),X}function w(C,M){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ft&&C.minFilter!==gn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function N(C){let M=new WeakRef(C);n.get(C).__ref=M,g.add(M),x.register(C,M,M)}function I(C){let M=n.get(C).__ref;M!==void 0&&(g.delete(M),x.unregister(M))}function B(C){P(C.target)}function k(C){z(C.target)}function P(C){C.removeEventListener("dispose",B),I(C),Z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function z(C){C.removeEventListener("dispose",k),I(C),ue(C)}function J(){for(let C of g){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):P(M))}g.clear(),d.clear()}function Z(C){let M=n.get(C);if(M.__webglInit===void 0)return;let X=C.source,U=f.get(X);if(U){let F=U[M.__cacheKey];F.usedTimes--,F.usedTimes===0&&j(C),Object.keys(U).length===0&&f.delete(X)}n.remove(C)}function j(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let X=C.source,U=f.get(X);delete U[M.__cacheKey],a.memory.textures--}function ue(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&P(X),C.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(M.__webglFramebuffer[F]))for(let G=0;G<M.__webglFramebuffer[F].length;G++)i.deleteFramebuffer(M.__webglFramebuffer[F][G]);else i.deleteFramebuffer(M.__webglFramebuffer[F]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[F])}else{if(Array.isArray(M.__webglFramebuffer))for(let F=0;F<M.__webglFramebuffer.length;F++)i.deleteFramebuffer(M.__webglFramebuffer[F]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let F=0;F<M.__webglColorRenderbuffer.length;F++)M.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[F]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let U=C.textures;for(let F=0,G=U.length;F<G;F++){let ne=n.get(U[F]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(U[F])}n.remove(C)}let re=0;function le(){re=0}function be(){return re}function Ee(C){re=C}function je(){let C=re;return C>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),re+=1,C}function oe(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function me(C,M){let X=n.get(C);if(C.isVideoTexture&&Ae(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let U=C.image;if(U===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(X,C,M);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+M)}function Re(C,M){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){_t(X,C,M);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+M)}function Pe(C,M){let X=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){_t(X,C,M);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+M)}function Me(C,M){let X=n.get(C);if(C.version>0&&X.__version!==C.version){Ut(X,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+M)}let Xe={[Os]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},wt={[Ft]:i.NEAREST,[Yo]:i.NEAREST_MIPMAP_NEAREST,[ih]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[qd]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},_e={[Jd]:i.NEVER,[dh]:i.ALWAYS,[Kd]:i.LESS,[hh]:i.LEQUAL,[jd]:i.EQUAL,[uh]:i.GEQUAL,[Qd]:i.GREATER,[ef]:i.NOTEQUAL};function tt(C,M){let X=M.magFilter,U=M.minFilter;if(M.type===xn&&M.format!==Kn&&M.format!==si&&e.has("OES_texture_float_linear")===!1&&((X!==Ft||U!==Ft&&U!==Yo)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Ft,U=U!==Ft&&U!==gn&&M.mipmaps.length>0?Yo:Ft),i.texParameteri(C,i.TEXTURE_WRAP_S,Xe[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xe[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xe[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,wt[X]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,wt[U]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,_e[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ft||M.minFilter!==ih&&M.minFilter!==ls||M.type===xn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function rt(C,M){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",B),N(M));let U=M.source,F=f.get(U);F===void 0&&(F={},f.set(U,F));let G=oe(M);if(G!==C.__cacheKey){F[G]===void 0&&(F[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),F[G].usedTimes++;let ne=F[C.__cacheKey];ne!==void 0&&(F[C.__cacheKey].usedTimes--,ne.usedTimes===0&&j(M)),C.__cacheKey=G,C.__webglTexture=F[G].texture}return X}function Qe(C,M,X){return Math.floor(Math.floor(C/X)/M)}function Tt(C,M,X,U){let G=C.updateRanges;if(G.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,X,U,M.data);else{G.sort((ve,v)=>ve.start-v.start);let ne=0;for(let ve=1;ve<G.length;ve++){let v=G[ne],L=G[ve],V=v.start+v.count,te=Qe(L.start,M.width,4),se=Qe(v.start,M.width,4);L.start<=V+1&&te===se&&Qe(L.start+L.count-1,M.width,4)===te?v.count=Math.max(v.count,L.start+L.count-v.start):(++ne,G[ne]=L)}G.length=ne+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ve=0,v=G.length;ve<v;ve++){let L=G[ve],V=Math.floor(L.start/4),te=Math.ceil(L.count/4),se=V%M.width,ae=Math.floor(V/M.width),ge=te,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae),t.texSubImage2D(i.TEXTURE_2D,0,se,ae,ge,ce,X,U,M.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function _t(C,M,X){let U=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(U=i.TEXTURE_3D);let F=rt(C,M),G=M.source;t.bindTexture(U,C.__webglTexture,i.TEXTURE0+X);let ne=n.get(G);if(G.version!==ne.__version||F===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ce=ut.getPrimaries(ut.workingColorSpace),Fe=M.colorSpace===yi?null:ut.getPrimaries(M.colorSpace),Ue=M.colorSpace===yi||ce===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let K=y(M.image,!1,s.maxTextureSize);K=Le(M,K);let pe=r.convert(M.format,M.colorSpace),ve=r.convert(M.type),v=T(M.internalFormat,pe,ve,M.normalized,M.colorSpace,M.isVideoTexture);tt(U,M);let L,V=M.mipmaps,te=M.isVideoTexture!==!0,se=ne.__version===void 0||F===!0,ae=G.dataReady,ge=w(M,K);if(M.isDepthTexture)v=_(M.format===si,M.type),se&&(te?t.texStorage2D(i.TEXTURE_2D,1,v,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,v,K.width,K.height,0,pe,ve,null));else if(M.isDataTexture)if(V.length>0){te&&se&&t.texStorage2D(i.TEXTURE_2D,ge,v,V[0].width,V[0].height);for(let ce=0,Fe=V.length;ce<Fe;ce++)L=V[ce],te?ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,L.width,L.height,pe,ve,L.data):t.texImage2D(i.TEXTURE_2D,ce,v,L.width,L.height,0,pe,ve,L.data);M.generateMipmaps=!1}else te?(se&&t.texStorage2D(i.TEXTURE_2D,ge,v,K.width,K.height),ae&&Tt(M,K,pe,ve)):t.texImage2D(i.TEXTURE_2D,0,v,K.width,K.height,0,pe,ve,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){te&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,v,V[0].width,V[0].height,K.depth);for(let ce=0,Fe=V.length;ce<Fe;ce++)if(L=V[ce],M.format!==Wn)if(pe!==null)if(te){if(ae)if(M.layerUpdates.size>0){let Ue=xh(L.width,L.height,M.format,M.type);for(let Se of M.layerUpdates){let nt=L.data.subarray(Se*Ue/L.data.BYTES_PER_ELEMENT,(Se+1)*Ue/L.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Se,L.width,L.height,1,pe,nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,L.width,L.height,K.depth,pe,L.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,v,L.width,L.height,K.depth,0,L.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,L.width,L.height,K.depth,pe,ve,L.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,v,L.width,L.height,K.depth,0,pe,ve,L.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{te&&se&&t.texStorage2D(i.TEXTURE_2D,ge,v,V[0].width,V[0].height);for(let ce=0,Fe=V.length;ce<Fe;ce++)L=V[ce],M.format!==Wn?pe!==null?te?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,L.width,L.height,pe,L.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,v,L.width,L.height,0,L.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,L.width,L.height,pe,ve,L.data):t.texImage2D(i.TEXTURE_2D,ce,v,L.width,L.height,0,pe,ve,L.data)}else if(M.isDataArrayTexture)if(te){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ge,v,K.width,K.height,K.depth),ae)if(M.layerUpdates.size>0){let ce=xh(K.width,K.height,M.format,M.type);for(let Fe of M.layerUpdates){let Ue=K.data.subarray(Fe*ce/K.data.BYTES_PER_ELEMENT,(Fe+1)*ce/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,K.width,K.height,1,pe,ve,Ue)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pe,ve,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,v,K.width,K.height,K.depth,0,pe,ve,K.data);else if(M.isData3DTexture)te?(se&&t.texStorage3D(i.TEXTURE_3D,ge,v,K.width,K.height,K.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pe,ve,K.data)):t.texImage3D(i.TEXTURE_3D,0,v,K.width,K.height,K.depth,0,pe,ve,K.data);else if(M.isFramebufferTexture){if(se)if(te)t.texStorage2D(i.TEXTURE_2D,ge,v,K.width,K.height);else{let ce=K.width,Fe=K.height;for(let Ue=0;Ue<ge;Ue++)t.texImage2D(i.TEXTURE_2D,Ue,v,ce,Fe,0,pe,ve,null),ce>>=1,Fe>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ce){ce.appendChild(K),d.add(M),ce.onpaint=nt=>{let Ht=nt.changedElements;for(let Nn of d)Ht.includes(Nn.image)&&(Nn.needsUpdate=!0)},ce.requestPaint();return}let Fe;try{Fe=ce.getElementImageDefaultSize(K)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;ce.requestPaint();return}let Ue=Math.ceil(Fe.width),Se=Math.ceil(Fe.height);if(Ue===0||Se===0)return;(se||C.__width!==Ue||C.__height!==Se)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ue,Se,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ue,C.__height=Se),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ue,height:Se}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(V.length>0){if(te&&se){let ce=ze(V[0]);t.texStorage2D(i.TEXTURE_2D,ge,v,ce.width,ce.height)}for(let ce=0,Fe=V.length;ce<Fe;ce++)L=V[ce],te?ae&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,pe,ve,L):t.texImage2D(i.TEXTURE_2D,ce,v,pe,ve,L);M.generateMipmaps=!1}else if(te){if(se){let ce=ze(K);t.texStorage2D(i.TEXTURE_2D,ge,v,ce.width,ce.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,ve,K)}else t.texImage2D(i.TEXTURE_2D,0,v,pe,ve,K);E(M)&&M.mipmapsAutoUpdate===!0&&b(U),ne.__version=G.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Ut(C,M,X){if(M.image.length!==6)return;let U=rt(C,M),F=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+X);let G=n.get(F);if(F.version!==G.__version||U===!0){t.activeTexture(i.TEXTURE0+X);let ne=ut.getPrimaries(ut.workingColorSpace),ee=M.colorSpace===yi?null:ut.getPrimaries(M.colorSpace),K=M.colorSpace===yi||ne===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pe=M.isCompressedTexture||M.image[0].isCompressedTexture,ve=M.image[0]&&M.image[0].isDataTexture,v=[];for(let Se=0;Se<6;Se++)!pe&&!ve?v[Se]=y(M.image[Se],!0,s.maxCubemapSize):v[Se]=ve?M.image[Se].image:M.image[Se],v[Se]=Le(M,v[Se]);let L=v[0],V=r.convert(M.format,M.colorSpace),te=r.convert(M.type),se=T(M.internalFormat,V,te,M.normalized,M.colorSpace),ae=M.isVideoTexture!==!0,ge=G.__version===void 0||U===!0,ce=F.dataReady,Fe=w(M,L);tt(i.TEXTURE_CUBE_MAP,M);let Ue;if(M.isDepthTexture){if(se=_(M.format===si,M.type),ge)if(ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,se,L.width,L.height);else for(let Se=0;Se<6;Se++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,se,L.width,L.height,0,V,te,null)}else if(pe){ae&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,se,L.width,L.height);for(let Se=0;Se<6;Se++){Ue=v[Se].mipmaps;for(let nt=0;nt<Ue.length;nt++){let Ht=Ue[nt];M.format!==Wn?V!==null?ae?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt,0,0,Ht.width,Ht.height,V,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt,se,Ht.width,Ht.height,0,Ht.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt,0,0,Ht.width,Ht.height,V,te,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt,se,Ht.width,Ht.height,0,V,te,Ht.data)}}}else{if(Ue=M.mipmaps,ae&&ge){Ue.length>0&&Fe++;let Se=ze(v[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,se,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(ve){ae?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,v[Se].width,v[Se].height,V,te,v[Se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,se,v[Se].width,v[Se].height,0,V,te,v[Se].data);for(let nt=0;nt<Ue.length;nt++){let Nn=Ue[nt].image[Se].image;ae?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt+1,0,0,Nn.width,Nn.height,V,te,Nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt+1,se,Nn.width,Nn.height,0,V,te,Nn.data)}}else{ae?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,V,te,v[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,se,V,te,v[Se]);for(let nt=0;nt<Ue.length;nt++){let Ht=Ue[nt];ae?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt+1,0,0,V,te,Ht.image[Se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,nt+1,se,V,te,Ht.image[Se])}}}E(M)&&M.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),G.__version=F.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function it(C,M,X,U,F,G){let ne=r.convert(X.format,X.colorSpace),ee=r.convert(X.type),K=T(X.internalFormat,ne,ee,X.normalized,X.colorSpace),pe=n.get(M),ve=n.get(X);if(ve.__renderTarget=M,!pe.__hasExternalTextures){let v=Math.max(1,M.width>>G),L=Math.max(1,M.height>>G);F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?t.texImage3D(F,G,K,v,L,M.depth,0,ne,ee,null):t.texImage2D(F,G,K,v,L,0,ne,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),$(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,F,ve.__webglTexture,0,de(M)):(F===i.TEXTURE_2D||F>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,F,ve.__webglTexture,G),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(C,M,X){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let U=M.depthTexture,F=U&&U.isDepthTexture?U.type:null,G=_(M.stencilBuffer,F),ne=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(M),G,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(M),G,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,G,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,C)}else{let U=M.textures;for(let F=0;F<U.length;F++){let G=U[F],ne=r.convert(G.format,G.colorSpace),ee=r.convert(G.type),K=T(G.internalFormat,ne,ee,G.normalized,G.colorSpace);$(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(M),K,M.width,M.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(C,M,X){let U=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let F=n.get(M.depthTexture);F.__renderTarget=M;let G=U?M.depthTexture.image[0]:M.depthTexture.image;(!F.__webglTexture||G.width!==M.width||G.height!==M.height)&&(G.width=M.width,G.height=M.height,M.depthTexture.needsUpdate=!0),U?Me(M.depthTexture,0):me(M.depthTexture,0);let ne=F.__webglTexture,ee=de(M),K=U?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,pe=M.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Kn)$(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,K,ne,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,pe,K,ne,0);else if(M.depthTexture.format===si)$(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,K,ne,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,pe,K,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ve(C){let M=n.get(C),X=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let U=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),U){let F=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,U.removeEventListener("dispose",F)};U.addEventListener("dispose",F),M.__depthDisposeCallback=F}M.__boundDepthTexture=U}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let U=0;U<6;U++)he(M.__webglFramebuffer[U],C,U);else C.texture.mipmaps.length>0?he(M.__webglFramebuffer[0],C,0):he(M.__webglFramebuffer,C,0);else if(X){M.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[U]),M.__webglDepthbuffer[U]===void 0)M.__webglDepthbuffer[U]=i.createRenderbuffer(),Ie(M.__webglDepthbuffer[U],C,!1);else{let F=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,G)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ie(M.__webglDepthbuffer,C,!1);else{let F=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,G)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(C,M,X){let U=n.get(C);M!==void 0&&it(U.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Ve(C)}function qe(C){let M=C.texture,X=n.get(C),U=n.get(M);C.addEventListener("dispose",k),N(C);let F=C.textures,G=C.isWebGLCubeRenderTarget===!0,ne=F.length>1;if(ne||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=M.version,a.memory.textures++),G){X.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(M.mipmaps.length>0){X.__webglFramebuffer[ee]=[];for(let K=0;K<M.mipmaps.length;K++)X.__webglFramebuffer[ee][K]=i.createFramebuffer()}else X.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let ee=0;ee<M.mipmaps.length;ee++)X.__webglFramebuffer[ee]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ne)for(let ee=0,K=F.length;ee<K;ee++){let pe=n.get(F[ee]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&$(C)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ee=0;ee<F.length;ee++){let K=F[ee];X.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ee]);let pe=r.convert(K.format,K.colorSpace),ve=r.convert(K.type),v=T(K.internalFormat,pe,ve,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),L=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,v,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,X.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(X.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),tt(i.TEXTURE_CUBE_MAP,M);for(let ee=0;ee<6;ee++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)it(X.__webglFramebuffer[ee][K],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,K);else it(X.__webglFramebuffer[ee],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);E(M)?b(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let ee=0,K=F.length;ee<K;ee++){let pe=F[ee],ve=n.get(pe),v=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(v=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(v,ve.__webglTexture),tt(v,pe),it(X.__webglFramebuffer,C,pe,i.COLOR_ATTACHMENT0+ee,v,0),E(pe)&&b(v)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,U.__webglTexture),tt(ee,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)it(X.__webglFramebuffer[K],C,M,i.COLOR_ATTACHMENT0,ee,K);else it(X.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,ee,0);E(M)?b(ee):M.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Ve(C)}function D(C){let M=C.textures;for(let X=0,U=M.length;X<U;X++){let F=M[X];if(E(F)&&F.mipmapsAutoUpdate===!0){let G=R(C),ne=n.get(F).__webglTexture;t.bindTexture(G,ne),b(G),t.unbindTexture()}}}let Ne=[];function xe(C){if(C.samples>0){if($(C)===!1){let M=C.textures,X=C.width,U=C.height,F=i.COLOR_BUFFER_BIT,G=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(C),ee=M.length>1;if(ee)for(let pe=0;pe<M.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let pe=0;pe<M.length;pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(F|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(F|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[pe]);let ve=n.get(M[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,X,U,0,0,X,U,F,i.NEAREST),l===!0&&(Ne.length=0,Ne.push(i.COLOR_ATTACHMENT0+pe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ne.push(G),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let pe=0;pe<M.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ne.__webglColorRenderbuffer[pe]);let ve=n.get(M[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function $(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ae(C){let M=a.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function Le(C,M){let X=C.colorSpace,U=C.format,F=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==Dr&&X!==yi&&(ut.getTransfer(X)===xt?(U!==Wn||F!==Sn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",X)),M}function ze(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=je,this.resetTextureUnits=le,this.getTextureUnits=be,this.setTextureUnits=Ee,this.setTexture2D=me,this.setTexture2DArray=Re,this.setTexture3D=Pe,this.setTextureCube=Me,this.rebindTextures=ye,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=it,this.useMultisampledRTT=$,this.dispose=J}function vv(i,e){function t(n,s=yi){let r,a=ut.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===Yt)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Wn)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===jo)return i.RED;if(n===Qo)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===el)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===da||n===fa||n===pa||n===ma)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===sl||n===rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===al||n===ol||n===ll||n===cl||n===hl||n===ga||n===ul)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===al||n===ol)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ll)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===cl)return r.COMPRESSED_R11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===ul)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Tl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===wl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Tl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===El||n===Al||n===Rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===El)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Cl||n===Il||n===_a||n===Pl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:yv,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new st(new Li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new Dh,p={},y=t.getContextAttributes(),E=null,b=null,R=[],T=[],_=new Oe,w=null,N=null,I=new en;I.viewport=new At;let B=new en;B.viewport=new At;let k=[I,B],P=new Xo,z=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let me=R[oe];return me===void 0&&(me=new Hs,R[oe]=me),me.getTargetRaySpace()},this.getControllerGrip=function(oe){let me=R[oe];return me===void 0&&(me=new Hs,R[oe]=me),me.getGripSpace()},this.getHand=function(oe){let me=R[oe];return me===void 0&&(me=new Hs,R[oe]=me),me.getHandSpace()};function Z(oe){let me=T.indexOf(oe.inputSource);if(me===-1)return;let Re=R[me];Re!==void 0&&(Re.update(oe.inputSource,oe.frame,c||a),Re.dispatchEvent({type:oe.type,data:oe.inputSource}))}function j(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ue);for(let oe=0;oe<R.length;oe++){let me=T[oe];me!==null&&(T[oe]=null,R[oe].disconnect(me))}z=null,J=null,m.reset();for(let oe in p)delete p[oe];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,b=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),N!==null){let oe=N.camera;oe.fov=N.fov,oe.zoom=N.zoom,oe.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){r=oe,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){o=oe,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(oe){c=oe},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(oe){if(s=oe,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ue),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Pe=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=y.stencil?si:Kn,Pe=y.stencil?cs:Vn);let Xe={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Xe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new zt(h.textureWidth,h.textureHeight,{format:Wn,type:Sn,depthTexture:new _i(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new zt(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:Sn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(oe){for(let me=0;me<oe.removed.length;me++){let Re=oe.removed[me],Pe=T.indexOf(Re);Pe>=0&&(T[Pe]=null,R[Pe].disconnect(Re))}for(let me=0;me<oe.added.length;me++){let Re=oe.added[me],Pe=T.indexOf(Re);if(Pe===-1){for(let Xe=0;Xe<R.length;Xe++)if(Xe>=T.length){T.push(Re),Pe=Xe;break}else if(T[Xe]===null){T[Xe]=Re,Pe=Xe;break}if(Pe===-1)break}let Me=R[Pe];Me&&Me.connect(Re)}}function re(oe,me){me===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(me.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(s===null)return;let me=oe.near,Re=oe.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),P.near=B.near=I.near=me,P.far=B.far=I.far=Re,(z!==P.near||J!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,J=P.far),P.layers.mask=oe.layers.mask|6,I.layers.mask=P.layers.mask&-5,B.layers.mask=P.layers.mask&-3;let Pe=oe.parent,Me=P.cameras;re(P,Pe);for(let Xe=0;Xe<Me.length;Xe++)re(Me[Xe],Pe);P.projectionMatrix.copy(I.projectionMatrix),P.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&oe.isPerspectiveCamera&&(N={camera:oe,fov:oe.fov,zoom:oe.zoom}),le(oe,P,Pe)};function le(oe,me,Re){Re===null?oe.matrix.copy(me.matrixWorld):(oe.matrix.copy(Re.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(me.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(me.projectionMatrix),oe.projectionMatrixInverse.copy(me.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Or*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(oe){l=oe,h!==null&&(h.fixedFoveation=oe),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=oe)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(oe){return p[oe]};let be=null;function Ee(oe,me){if(u=me.getViewerPose(c||a),g=me,u!==null){let Re=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Pe=!1;Re.length!==P.cameras.length&&(P.cameras.length=0,Pe=!0);for(let _e=0;_e<Re.length;_e++){let tt=Re[_e],rt=null;if(f!==null)rt=f.getViewport(tt);else{let Tt=d.getViewSubImage(h,tt);rt=Tt.viewport,_e===0&&(e.setRenderTargetTextures(b,Tt.colorTexture,Tt.depthStencilTexture),e.setRenderTarget(b))}let Qe=k[_e];Qe===void 0&&(Qe=new en,Qe.layers.enable(_e),Qe.viewport=new At,k[_e]=Qe),Qe.matrix.fromArray(tt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(tt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(rt.x,rt.y,rt.width,rt.height),_e===0&&(P.matrix.copy(Qe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Pe===!0&&P.cameras.push(Qe)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let _e=d.getDepthInformation(Re[0]);_e&&_e.isValid&&_e.texture&&m.init(_e,s.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let _e=0;_e<Re.length;_e++){let tt=Re[_e].camera;if(tt){let rt=p[tt];rt||(rt=new qr,p[tt]=rt);let Qe=d.getCameraImage(tt);rt.sourceTexture=Qe}}}}for(let Re=0;Re<R.length;Re++){let Pe=T[Re],Me=R[Re];Pe!==null&&Me!==void 0&&Me.update(Pe,me,c||a)}be&&be(oe,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),g=null}let je=new Df;je.setAnimationLoop(Ee),this.setAnimationLoop=function(oe){be=oe},this.dispose=function(){}}},Sv=new vt,Vf=new et;Vf.set(-1,0,0,0,1,0,0,0,1);function bv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,E,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),E=y.envMap,b=y.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=E*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wv(i,e,t,n){let s={},r={};function a(y,E){let b=E.program;n.uniformBlockBinding(y,b,s[y.id])}function o(y,E){let b=s[y.id];b===void 0&&(g(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let R=E.program;n.updateUBOMapping(y,R);let T=e.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let E=i.createBuffer(),b=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],b=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,_=b.length;T<_;T++){let w=b[T];if(Array.isArray(w))for(let N=0,I=w.length;N<I;N++)u(w[N],T,N,R);else u(w,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,E,b,R){if(h(y,E,b,R)===!0){let T=y.__offset,_=y.value;if(Array.isArray(_)){let w=0;for(let N=0;N<_.length;N++){let I=_[N],B=x(I,!0);d(I,y.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function d(y,E,b){typeof y=="number"||typeof y=="boolean"?E[b]=y:y.isMatrix3?(E[b]=y.elements[0],E[b+1]=y.elements[1],E[b+2]=y.elements[2],E[b+3]=0,E[b+4]=y.elements[3],E[b+5]=y.elements[4],E[b+6]=y.elements[5],E[b+7]=0,E[b+8]=y.elements[6],E[b+9]=y.elements[7],E[b+10]=y.elements[8],E[b+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-b),b):y.toArray(E,b)}function h(y,E,b,R){let T=y.value,_=E+"_"+b;if(Array.isArray(T)){R[_]===void 0&&(R[_]=[]);let w=R[_],N=!1;for(let I=0;I<T.length;I++)f(T[I],w,I)===!0&&(N=!0);return N}return f(T,R,_)}function f(y,E,b){if(E[b]===void 0)return typeof y=="number"||typeof y=="boolean"?E[b]=y:ArrayBuffer.isView(y)?E[b]=y.slice():E[b]=y.clone(),!0;{let R=E[b];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return E[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(y){let E=y.uniforms,b=0,R=16;for(let _=0,w=E.length;_<w;_++){let N=Array.isArray(E[_])?E[_]:[E[_]];for(let I=0,B=N.length;I<B;I++){let k=N[I],P=Array.isArray(k.value)?k.value:[k.value],z=Array.isArray(E[_])||Array.isArray(k.value),J=b;for(let j=0,ue=P.length;j<ue;j++){let re=P[j],le=x(re,z),be=b%R,Ee=be%le.boundary,je=be+Ee;b+=Ee,je!==0&&R-je<le.storage&&(b+=R-je),j===0&&(J=b),b+=le.storage}let Z=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Z((b-J)/Float32Array.BYTES_PER_ELEMENT),k.__offset=J}}let T=b%R;return T>0&&(b+=R-T),y.__size=b,y.__cache={},this}function x(y,E){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let E=y.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function Ev(){return ri===null&&(ri=new Gr(Tv,16,16,zi,Yt),ri.name="DFG_LUT",ri.minFilter=gn,ri.magFilter=gn,ri.wrapS=Zn,ri.wrapT=Zn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Bl=class{constructor(e={}){let{canvas:t=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Sn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let x=f,m=new Set([tl,el,Qo]),p=new Set([Sn,Vn,tr,cs,Jo,Ko]),y=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,_=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,B=!1,k=null,P=null,z=null,J=null;this._outputColorSpace=Qt;let Z=0,j=0,ue=null,re=-1,le=null,be=new At,Ee=new At,je=null,oe=new He(0),me=0,Re=t.width,Pe=t.height,Me=1,Xe=null,wt=null,_e=new At(0,0,Re,Pe),tt=new At(0,0,Re,Pe),rt=!1,Qe=new Pi,Tt=new Po,_t=!1,Ut=!1,it=new vt,Ie=new W,he=new At,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function qe(){return ue===null?Me:1}let D=n;function Ne(S,O){return t.getContext(S,O)}let xe,de,$,Ae,Le,ze,C,M,X,U,F,G,ne,ee,K,pe,ve,v,L,V,te,se,ae;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Se,!1),D===null){let O="webgl2";if(D=Ne(O,S),D===null)throw Ne(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(S){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),Ze("WebGLRenderer: "+S.message),S}function ge(){xe=new O_(D),xe.init(),te=new vv(D,xe),de=new E_(D,xe,e,te),$=new _v(D,xe),de.reversedDepthBuffer&&h&&$.buffers.depth.setReversed(!0),P=D.createFramebuffer(),z=D.createFramebuffer(),J=D.createFramebuffer(),Ae=new z_(D),Le=new iv,ze=new xv(D,xe,$,Le,de,te,Ae),C=new F_(I),M=new km(D),se=new w_(D,M),X=new B_(D,M,Ae,se),U=new H_(D,X,M,se,Ae),v=new G_(D,de,ze),K=new A_(Le),F=new nv(I,C,xe,de,se,K),G=new bv(I,Le),ne=new rv,ee=new uv(xe),ve=new b_(I,C,$,U,g,l),pe=new gv(I,U,de),ae=new wv(D,Ae,de,$),L=new T_(D,xe,Ae),V=new k_(D,xe,Ae),Ae.programs=F.programs,I.capabilities=de,I.extensions=xe,I.properties=Le,I.renderLists=ne,I.shadowMap=pe,I.state=$,I.info=Ae}x!==Sn&&(N=new W_(x,t.width,t.height,o,s,r));let ce=new Nh(I,D);this.xr=ce,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=xe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=xe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(S){S===void 0||S===Me||(Me=S,this.setSize(Re,Pe,!1))},this.getSize=function(S){return S.set(Re,Pe)},this.setSize=function(S,O,ie=!0){if(ce.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=S,Pe=O,t.width=Math.floor(S*Me),t.height=Math.floor(O*Me),ie===!0&&(t.style.width=S+"px",t.style.height=O+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Re*Me,Pe*Me).floor()},this.setDrawingBufferSize=function(S,O,ie){Re=S,Pe=O,Me=ie,t.width=Math.floor(S*ie),t.height=Math.floor(O*ie),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(x===Sn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(be)},this.getViewport=function(S){return S.copy(_e)},this.setViewport=function(S,O,ie,Y){S.isVector4?_e.set(S.x,S.y,S.z,S.w):_e.set(S,O,ie,Y),$.viewport(be.copy(_e).multiplyScalar(qe()).round())},this.getScissor=function(S){return S.copy(tt)},this.setScissor=function(S,O,ie,Y){S.isVector4?tt.set(S.x,S.y,S.z,S.w):tt.set(S,O,ie,Y),$.scissor(Ee.copy(tt).multiplyScalar(qe()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(S){$.setScissorTest(rt=S)},this.setOpaqueSort=function(S){Xe=S},this.setTransparentSort=function(S){wt=S},this.getClearColor=function(S){return S.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,ie=!0){let Y=0;if(S){let Q=!1;if(ue!==null){let we=ue.texture.format;Q=m.has(we)}if(Q){let we=ue.texture.type,Be=p.has(we),Te=ve.getClearColor(),De=ve.getClearAlpha(),$e=Te.r,Je=Te.g,dt=Te.b;Be?(y[0]=$e,y[1]=Je,y[2]=dt,y[3]=De,D.clearBufferuiv(D.COLOR,0,y)):(E[0]=$e,E[1]=Je,E[2]=dt,E[3]=De,D.clearBufferiv(D.COLOR,0,E))}else Y|=D.COLOR_BUFFER_BIT}O&&(Y|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),k=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),N!==null&&N.dispose(),ve.dispose(),ne.dispose(),ee.dispose(),ze.dispose(),Le.dispose(),C.dispose(),U.dispose(),X.dispose(),se.dispose(),ae.dispose(),F.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",xu),ce.removeEventListener("sessionend",vu),Wi.stop()};function Fe(S){S.preventDefault(),Fr("WebGLRenderer: Context Lost."),B=!0}function Ue(){Fr("WebGLRenderer: Context Restored."),B=!1;let S=Ae.autoReset,O=pe.enabled,ie=pe.autoUpdate,Y=pe.needsUpdate,Q=pe.type;ge(),Ae.autoReset=S,pe.enabled=O,pe.autoUpdate=ie,pe.needsUpdate=Y,pe.type=Q}function Se(S){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function nt(S){let O=S.target;O.removeEventListener("dispose",nt),Ht(O)}function Ht(S){Nn(S),Le.remove(S)}function Nn(S){let O=Le.get(S).programs;O!==void 0&&(O.forEach(function(ie){F.releaseProgram(ie)}),(S.isShaderMaterial||S.isNodeMaterial)&&F.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,ie,Y,Q,we){O===null&&(O=Ve);let Be=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Te=xp(S,O,ie,Y,Q);$.setMaterial(Y,Be);let De=ie.index,$e=1;if(Y.wireframe===!0){if(De=X.getWireframeAttribute(ie),De===void 0)return;$e=2}let Je=ie.drawRange,dt=ie.attributes.position,Ge=Je.start*$e,ht=(Je.start+Je.count)*$e;we!==null&&(Ge=Math.max(Ge,we.start*$e),ht=Math.min(ht,(we.start+we.count)*$e)),De!==null?(Ge=Math.max(Ge,0),ht=Math.min(ht,De.count)):dt!=null&&(Ge=Math.max(Ge,0),ht=Math.min(ht,dt.count));let Bt=ht-Ge;if(Bt<0||Bt===1/0)return;se.setup(Q,Y,Te,ie,De);let Ct,Et=L;if(De!==null&&(Ct=M.get(De),Et=V,Et.setIndex(Ct)),Q.isMesh)Y.wireframe===!0?($.setLineWidth(Y.wireframeLinewidth*qe()),Et.setMode(D.LINES)):Et.setMode(D.TRIANGLES);else if(Q.isLine){let an=Y.linewidth;an===void 0&&(an=1),$.setLineWidth(an*qe()),Q.isLineSegments?Et.setMode(D.LINES):Q.isLineLoop?Et.setMode(D.LINE_LOOP):Et.setMode(D.LINE_STRIP)}else Q.isPoints?Et.setMode(D.POINTS):Q.isSprite&&Et.setMode(D.TRIANGLES);if(Q.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Et.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let an=Q._multiDrawStarts,ke=Q._multiDrawCounts,fn=Q._multiDrawCount,yt=De?M.get(De).bytesPerElement:1,Xi=Le.get(Y).currentProgram.getUniforms();for(let on=0;on<fn;on++)Xi.setValue(D,"_gl_DrawID",on),Et.render(an[on]/yt,ke[on])}else if(Q.isInstancedMesh)Et.renderInstances(Ge,Bt,Q.count);else if(ie.isInstancedBufferGeometry){let an=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ke=Math.min(ie.instanceCount,an);Et.renderInstances(Ge,Bt,ke)}else Et.render(Ge,Bt)};function _u(S,O,ie,Y){k!==null&&S.isNodeMaterial&&k.setObject(Y,S),_t===!0&&K.setState(S,ie,!1),S.transparent===!0&&S.side===rn&&S.forceSinglePass===!1?(S.side=sn,S.needsUpdate=!0,_r(S,O,Y),S.side=Bi,S.needsUpdate=!0,_r(S,O,Y),S.side=rn):_r(S,O,Y)}this.compile=function(S,O,ie=null){ie===null&&(ie=S),k!==null&&k.renderStart(S,O,ie),T=ee.get(ie),T.init(O),w.push(T),ie.traverseVisible(function(Q){Q.isLight&&Q.layers.test(O.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),S!==ie&&S.traverseVisible(function(Q){Q.isLight&&Q.layers.test(O.layers)&&(T.pushLight(Q),Q.castShadow&&T.pushShadow(Q))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),Ut=this.localClippingEnabled,_t=K.init(this.clippingPlanes,Ut),_t===!0&&K.setGlobalState(this.clippingPlanes,O),k!==null&&pe.render(T.state.shadowsArray,ie,O);let Y=new Set;return S.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let we=Q.material;if(we)if(Array.isArray(we))for(let Be=0;Be<we.length;Be++){let Te=we[Be];_u(Te,ie,O,Q),Y.add(Te)}else _u(we,ie,O,Q),Y.add(we)}),T=w.pop(),k!==null&&k.renderEnd(),Y},this.compileAsync=function(S,O,ie=null){let Y=this.compile(S,O,ie);return new Promise(Q=>{function we(){if(Y.forEach(function(Be){let De=Le.get(Be).currentProgram;(De===void 0||De.isReady())&&Y.delete(Be)}),Y.size===0){Q(S);return}setTimeout(we,10)}xe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let hc=null;function gp(S){hc&&hc(S)}function xu(){Wi.stop()}function vu(){Wi.start()}let Wi=new Df;Wi.setAnimationLoop(gp),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(S){hc=S,ce.setAnimationLoop(S),S===null?Wi.stop():Wi.start()},ce.addEventListener("sessionstart",xu),ce.addEventListener("sessionend",vu),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;k!==null&&k.renderStart(S,O);let ie=ce.enabled===!0&&ce.isPresenting===!0,Y=N!==null&&(ue===null||ie)&&N.begin(I,ue);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(O),O=ce.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,O,ue),T=ee.get(S,w.length),T.init(O),T.state.textureUnits=ze.getTextureUnits(),w.push(T),it.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Tt.setFromArrayCamera(O):Qe.setFromProjectionMatrix(it,In,O.reversedDepth),Ut=this.localClippingEnabled,_t=K.init(this.clippingPlanes,Ut),R=ne.get(S,_.length),R.init(),_.push(R),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Be=I.xr.getDepthSensingMesh();Be!==null&&uc(Be,O,-1/0,I.sortObjects)}uc(S,O,0,I.sortObjects),R.finish(),k!==null&&k.updateLights(T.state.lightsArray),I.sortObjects===!0&&R.sort(Xe,wt),ye=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ye&&ve.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),_t===!0&&K.beginShadows();let Q=T.state.shadowsArray;if(pe.render(Q,S,O),_t===!0&&K.endShadows(),(Y&&N.hasRenderPass())===!1){let Be=R.opaque,Te=R.transmissive;if(T.setupLights(),O.isArrayCamera){let De=O.cameras;if(Te.length>0)for(let $e=0,Je=De.length;$e<Je;$e++){let dt=De[$e];Mu(Be,Te,S,dt)}ye&&ve.render(S);for(let $e=0,Je=De.length;$e<Je;$e++){let dt=De[$e];yu(R,S,dt,dt.viewport)}}else Te.length>0&&Mu(Be,Te,S,O),ye&&ve.render(S),yu(R,S,O)}ue!==null&&j===0&&(ze.updateMultisampleRenderTarget(ue),ze.updateRenderTargetMipmap(ue)),Y&&N.end(I),S.isScene===!0&&S.onAfterRender(I,S,O),se.resetDefaultState(),re=-1,le=null,w.pop(),w.length>0?(T=w[w.length-1],ze.setTextureUnits(T.state.textureUnits),_t===!0&&K.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,k!==null&&k.renderEnd()};function uc(S,O,ie,Y){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)ie=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let Be=O.isArrayCamera?Tt:Qe;if(!S.frustumCulled||S.intersectsFrustum(Be)){Y&&he.setFromMatrixPosition(S.matrixWorld).applyMatrix4(it);let Te=U.update(S),De=S.material;De.visible&&R.push(S,Te,De,ie,he.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let Be=O.isArrayCamera?Tt:Qe;if(!S.frustumCulled||S.intersectsFrustum(Be)){let Te=U.update(S),De=S.material;if(Y&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),he.copy(S.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),he.copy(Te.boundingSphere.center)),he.applyMatrix4(S.matrixWorld).applyMatrix4(it)),Array.isArray(De)){let $e=Te.groups;for(let Je=0,dt=$e.length;Je<dt;Je++){let Ge=$e[Je],ht=De[Ge.materialIndex];ht&&ht.visible&&R.push(S,Te,ht,ie,he.z,Ge,O)}}else De.visible&&R.push(S,Te,De,ie,he.z,null,O)}}}let we=S.children;for(let Be=0,Te=we.length;Be<Te;Be++)uc(we[Be],O,ie,Y)}function yu(S,O,ie,Y){let{opaque:Q,transmissive:we,transparent:Be}=S;T.setupLightsView(ie),_t===!0&&K.setGlobalState(I.clippingPlanes,ie),Y&&$.viewport(be.copy(Y)),Q.length>0&&Pa(Q,O,ie),we.length>0&&Pa(we,O,ie),Be.length>0&&Pa(Be,O,ie),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Mu(S,O,ie,Y){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Y.id]===void 0){let Ge=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Y.id]=new zt(1,1,{generateMipmaps:!0,type:Ge?Yt:Sn,minFilter:ls,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let we=T.state.transmissionRenderTarget[Y.id],Be=Y.viewport||be;we.setSize(Be.z*I.transmissionResolutionScale,Be.w*I.transmissionResolutionScale);let Te=I.getRenderTarget(),De=I.getActiveCubeFace(),$e=I.getActiveMipmapLevel();I.setRenderTarget(we),I.getClearColor(oe),me=I.getClearAlpha(),me<1&&I.setClearColor(16777215,.5),I.clear(),ye&&ve.render(ie);let Je=I.toneMapping;I.toneMapping=ii;let dt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),T.setupLightsView(Y),_t===!0&&K.setGlobalState(I.clippingPlanes,Y),Pa(S,ie,Y),ze.updateMultisampleRenderTarget(we),ze.updateRenderTargetMipmap(we),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let ht=0,Bt=O.length;ht<Bt;ht++){let Ct=O[ht],{object:Et,geometry:an,material:ke,group:fn}=Ct;if(ke.side===rn&&Et.layers.test(Y.layers)){let yt=ke.side;ke.side=sn,ke.needsUpdate=!0,Su(Et,ie,Y,an,ke,fn),ke.side=yt,ke.needsUpdate=!0,Ge=!0}}Ge===!0&&(ze.updateMultisampleRenderTarget(we),ze.updateRenderTargetMipmap(we))}I.setRenderTarget(Te,De,$e),I.setClearColor(oe,me),dt!==void 0&&(Y.viewport=dt),I.toneMapping=Je}function Pa(S,O,ie){let Y=O.isScene===!0?O.overrideMaterial:null;for(let Q=0,we=S.length;Q<we;Q++){let Be=S[Q],{object:Te,geometry:De,group:$e}=Be,Je=Be.material;Je.allowOverride===!0&&Y!==null&&(Je=Y),Te.layers.test(ie.layers)&&Su(Te,O,ie,De,Je,$e)}}function Su(S,O,ie,Y,Q,we){k!==null&&Q.isNodeMaterial&&k.setObject(S,Q),S.onBeforeRender(I,O,ie,Y,Q,we),S.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Q.onBeforeRender(I,O,ie,Y,S,we),Q.transparent===!0&&Q.side===rn&&Q.forceSinglePass===!1?(Q.side=sn,Q.needsUpdate=!0,I.renderBufferDirect(ie,O,Y,Q,S,we),Q.side=Bi,Q.needsUpdate=!0,I.renderBufferDirect(ie,O,Y,Q,S,we),Q.side=rn):I.renderBufferDirect(ie,O,Y,Q,S,we),S.onAfterRender(I,O,ie,Y,Q,we)}function bu(S){let O=0;for(let ie of S)ie.texture!==null&&O++;return O}function _r(S,O,ie){O.isScene!==!0&&(O=Ve);let Y=Le.get(S),Q=T.state.lights,we=T.state.shadowsArray,Be=Q.state.version,Te=F.getParameters(S,Q.state,we,O,ie,T.state.lightProbeGridArray),De=F.getProgramCacheKey(Te),$e=Y.programs;Y.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,Y.fog=O.fog;let Je=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Y.envMap=C.get(S.envMap||Y.environment,Je),Y.envMapRotation=Y.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,$e===void 0&&(S.addEventListener("dispose",nt),$e=new Map,Y.programs=$e,Y.programVariants=new Map);let dt=$e.get(De);if(dt!==void 0){if(Y.currentProgram===dt&&Y.lightsStateVersion===Be)return Tu(S,Te),dt}else Te.uniforms=F.getUniforms(S),k!==null&&S.isNodeMaterial&&k.build(S,ie,Te),S.onBeforeCompile(Te,I),dt=F.acquireProgram(Te,De),$e.set(De,dt),Y.uniforms=Te.uniforms;let Ge=Y.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ge.clippingPlanes=K.uniform),Tu(S,Te),Y.needsLights=yp(S),Y.lightsStateVersion=Be,Y.needsLights&&(Ge.ambientLightColor.value=Q.state.ambient,Ge.sunLights.value=Q.state.sun,Ge.sunLightShadows.value=Q.state.sunShadow,Ge.directionalLights.value=Q.state.directional,Ge.directionalLightShadows.value=Q.state.directionalShadow,Ge.spotLights.value=Q.state.spot,Ge.spotLightShadows.value=Q.state.spotShadow,Ge.rectAreaLights.value=Q.state.rectArea,Ge.ltc_1.value=Q.state.rectAreaLTC1,Ge.ltc_2.value=Q.state.rectAreaLTC2,Ge.pointLights.value=Q.state.point,Ge.pointLightShadows.value=Q.state.pointShadow,Ge.hemisphereLights.value=Q.state.hemi,Ge.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ge.sunShadowCascade.value=Q.state.sunShadowCascade,Ge.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ge.spotLightMatrix.value=Q.state.spotLightMatrix,Ge.spotLightMap.value=Q.state.spotLightMap,Ge.pointShadowMatrix.value=Q.state.pointShadowMatrix),Y.numLightProbeGrids=bu(T.state.lightProbeGridArray),Y.currentProgram=dt,Y.uniformsList=null,dt}function _p(S,O,ie,Y,Q){let we=Le.get(S),Be=we.currentProgram.id+","+Y+","+Q,Te=we.programVariants.get(Be);return Te===void 0?(Te=_r(S,O,ie),we.programVariants.set(Be,Te)):(we.currentProgram=Te,we.uniformsList=null,we.outputColorSpace=Y,we.toneMapping=Q),Te}function wu(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=nr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Tu(S,O){let ie=Le.get(S);ie.outputColorSpace=O.outputColorSpace,ie.batching=O.batching,ie.batchingColor=O.batchingColor,ie.instancing=O.instancing,ie.instancingColor=O.instancingColor,ie.instancingMorph=O.instancingMorph,ie.skinning=O.skinning,ie.morphTargets=O.morphTargets,ie.morphNormals=O.morphNormals,ie.morphColors=O.morphColors,ie.morphTargetsCount=O.morphTargetsCount,ie.numClippingPlanes=O.numClippingPlanes,ie.numIntersection=O.numClipIntersection,ie.vertexAlphas=O.vertexAlphas,ie.vertexTangents=O.vertexTangents,ie.toneMapping=O.toneMapping}function xp(S,O,ie,Y,Q){O.isScene!==!0&&(O=Ve),ze.resetTextureUnits();let we=O.fog,Be=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?O.environment:null,Te=ue===null?I.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ut.workingColorSpace,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,$e=C.get(Y.envMap||Be,De),Je=Y.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,dt=!!ie.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ge=!!ie.morphAttributes.position,ht=!!ie.morphAttributes.normal,Bt=!!ie.morphAttributes.color,Ct=ii;Y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Ct=I.toneMapping);let Et=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,an=Et!==void 0?Et.length:0,ke=Le.get(Y),fn=T.state.lights;if(_t===!0&&(Ut===!0||S!==le)){let Pt=S===le&&Y.id===re;K.setState(Y,S,Pt)}let yt=!1,Xi=!1;Y.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==fn.state.version||Q.isBatchedMesh&&ke.batching===!1||!Q.isBatchedMesh&&ke.batching===!0||Q.isBatchedMesh&&ke.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&ke.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&ke.instancing===!1||!Q.isInstancedMesh&&ke.instancing===!0||Q.isSkinnedMesh&&ke.skinning===!1||!Q.isSkinnedMesh&&ke.skinning===!0||Q.isInstancedMesh&&ke.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&ke.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&ke.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&ke.instancingMorph===!1&&Q.morphTexture!==null||ke.envMap!==$e||Y.fog===!0&&ke.fog!==we||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==K.numPlanes||ke.numIntersection!==K.numIntersection)||ke.vertexAlphas!==Je||ke.vertexTangents!==dt||ke.morphTargets!==Ge||ke.morphNormals!==ht||ke.morphColors!==Bt||ke.morphTargetsCount!==an||ke.numLightProbeGrids!==bu(T.state.lightProbeGridArray)?yt=!0:(ke.outputColorSpace!==Te||ke.toneMapping!==Ct)&&(Xi=!0):(yt=!0,ke.__version=Y.version);let on=ke.currentProgram;(yt===!0||Xi===!0)&&(on=Xi===!0?_p(Y,O,Q,Te,Ct):_r(Y,O,Q),k&&Y.isNodeMaterial&&k.onUpdateProgram(Y,on,ke));let La=!1,Ti=!1,qi=!1,gt=on.getUniforms(),jt=ke.uniforms;if($.useProgram(on.program)&&(La=!0,Ti=!0,qi=!0),Y.id!==re&&(re=Y.id,Ti=!0),La||le!==S){$.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),gt.setValue(D,"projectionMatrix",S.projectionMatrix),gt.setValue(D,"viewMatrix",S.matrixWorldInverse);let qt=gt.map.cameraPosition;qt!==void 0&&qt.setValue(D,Ie.setFromMatrixPosition(S.matrixWorld)),de.logarithmicDepthBuffer&&gt.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&gt.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),le!==S&&(le=S,Ti=!0,qi=!0)}if(ke.needsLights&&(fn.state.sunShadowMap.length>0&&gt.setValue(D,"sunShadowMap",fn.state.sunShadowMap,ze),fn.state.directionalShadowMap.length>0&&gt.setValue(D,"directionalShadowMap",fn.state.directionalShadowMap,ze),fn.state.spotShadowMap.length>0&&gt.setValue(D,"spotShadowMap",fn.state.spotShadowMap,ze),fn.state.pointShadowMap.length>0&&gt.setValue(D,"pointShadowMap",fn.state.pointShadowMap,ze)),Q.isSkinnedMesh){gt.setOptional(D,Q,"bindMatrix"),gt.setOptional(D,Q,"bindMatrixInverse");let Pt=Q.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),gt.setValue(D,"boneTexture",Pt.boneTexture,ze))}Q.isBatchedMesh&&(gt.setOptional(D,Q,"batchingTexture"),gt.setValue(D,"batchingTexture",Q._matricesTexture,ze),gt.setOptional(D,Q,"batchingIdTexture"),gt.setValue(D,"batchingIdTexture",Q._indirectTexture,ze),gt.setOptional(D,Q,"batchingColorTexture"),Q._colorsTexture!==null&&gt.setValue(D,"batchingColorTexture",Q._colorsTexture,ze));let Un=ie.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&v.update(Q,ie,on),(Ti||ke.receiveShadow!==Q.receiveShadow)&&(ke.receiveShadow=Q.receiveShadow,gt.setValue(D,"receiveShadow",Q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&O.environment!==null&&(jt.envMapIntensity.value=O.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=Ev()),Ti){if(gt.setValue(D,"toneMappingExposure",I.toneMappingExposure),ke.needsLights&&vp(jt,qi),we&&Y.fog===!0&&G.refreshFogUniforms(jt,we),G.refreshMaterialUniforms(jt,Y,Me,Pe,T.state.transmissionRenderTarget[S.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Pt=b,qt=0;for(let Xn of T.state.lightProbeGridArray)Xn.texture!==null&&(Pt.textures[qt]=Xn.texture,Pt.min[qt]=Xn.boundingBox.min,Pt.max[qt]=Xn.boundingBox.max,Pt.resolution[qt]=Xn.resolution,Pt.intensity[qt]=Xn.intensity,qt++);for(let Xn in Pt)Pt[Xn].length=qt;jt.probesSH.value=Pt.textures,jt.probesMin.value=Pt.min,jt.probesMax.value=Pt.max,jt.probesResolution.value=Pt.resolution,jt.probesIntensity.value=Pt.intensity}nr.upload(D,wu(ke),jt,ze)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(nr.upload(D,wu(ke),jt,ze),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&gt.setValue(D,"center",Q.center),gt.setValue(D,"modelViewMatrix",Q.modelViewMatrix),gt.setValue(D,"normalMatrix",Q.normalMatrix),gt.setValue(D,"modelMatrix",Q.matrixWorld),Y.uniformsGroups!==void 0){let Pt=Y.uniformsGroups;for(let qt=0,Xn=Pt.length;qt<Xn;qt++){let Au=Pt[qt];ae.update(Au,on),ae.bind(Au,on)}}return on}function vp(S,O){S.ambientLightColor.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function yp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(S,O,ie){let Y=Le.get(S);Y.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Le.get(S.texture).__webglTexture=O,Le.get(S.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ie,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let ie=Le.get(S);ie.__webglFramebuffer=O,ie.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,ie=0){ue=S,Z=O,j=ie;let Y=null,Q=!1,we=!1;if(S){let Te=Le.get(S);if(Te.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(D.FRAMEBUFFER,Te.__webglFramebuffer),be.copy(S.viewport),Ee.copy(S.scissor),je=S.scissorTest,$.viewport(be),$.scissor(Ee),$.setScissorTest(je),re=-1;return}else if(Te.__webglFramebuffer===void 0)ze.setupRenderTarget(S);else if(Te.__hasExternalTextures)ze.rebindTextures(S,Le.get(S.texture).__webglTexture,Le.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Je=S.depthTexture;if(Te.__boundDepthTexture!==Je){if(Je!==null&&Le.has(Je)&&(S.width!==Je.image.width||S.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(S)}}let De=S.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(we=!0);let $e=Le.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray($e[O])?Y=$e[O][ie]:Y=$e[O],Q=!0):S.samples>0&&ze.useMultisampledRTT(S)===!1?Y=Le.get(S).__webglMultisampledFramebuffer:Array.isArray($e)?Y=$e[ie]:Y=$e,be.copy(S.viewport),Ee.copy(S.scissor),je=S.scissorTest}else be.copy(_e).multiplyScalar(Me).round(),Ee.copy(tt).multiplyScalar(Me).round(),je=rt;if(ie!==0&&(Y=P),$.bindFramebuffer(D.FRAMEBUFFER,Y)&&$.drawBuffers(S,Y),$.viewport(be),$.scissor(Ee),$.setScissorTest(je),Q){let Te=Le.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Te.__webglTexture,ie)}else if(we){let Te=O;for(let De=0;De<S.textures.length;De++){let $e=Le.get(S.textures[De]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+De,$e.__webglTexture,ie,Te)}}else if(S!==null&&ie!==0){let Te=Le.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Te.__webglTexture,ie)}re=-1};function Eu(S){let O=Le.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=de.textureFormatReadable(S.format),O.__typeReadable=de.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,ie,Y,Q,we,Be,Te=0){if(!(S&&S.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be]),Array.isArray(De)&&(De=De[0]),De){let $e=$.getBoundFramebuffer(D.READ_FRAMEBUFFER);$.bindFramebuffer(D.READ_FRAMEBUFFER,De);try{let Je=S.textures[Te],dt=Je.format,Ge=Je.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te);let ht=Eu(Je);if(ht.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Y&&ie>=0&&ie<=S.height-Q&&D.readPixels(O,ie,Y,Q,te.convert(dt),te.convert(Ge),we)}finally{$.bindFramebuffer(D.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(S,O,ie,Y,Q,we,Be,Te=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Le.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Be!==void 0&&(De=De[Be]),Array.isArray(De)&&(De=De[0]),De)if(O>=0&&O<=S.width-Y&&ie>=0&&ie<=S.height-Q){let $e=$.getBoundFramebuffer(D.READ_FRAMEBUFFER);$.bindFramebuffer(D.READ_FRAMEBUFFER,De);let Je=S.textures[Te],dt=Je.format,Ge=Je.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Te);let ht=Eu(Je);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,we.byteLength,D.STREAM_READ),D.readPixels(O,ie,Y,Q,te.convert(dt),te.convert(Ge),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(D.READ_FRAMEBUFFER,$e);let Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await sf(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,we),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Bt),D.deleteSync(Ct),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,ie=0){let Y=Math.pow(2,-ie),Q=Math.floor(S.image.width*Y),we=Math.floor(S.image.height*Y),Be=O!==null?O.x:0,Te=O!==null?O.y:0;ze.setTexture2D(S,0),$.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ie,0,0,Be,Te,Q,we),$.unbindTexture()},this.copyTextureToTexture=function(S,O,ie=null,Y=null,Q=0,we=0){let Be,Te,De,$e,Je,dt,Ge,ht,Bt,Ct=S.isCompressedTexture?S.mipmaps[we]:S.image;if(ie!==null)Be=ie.max.x-ie.min.x,Te=ie.max.y-ie.min.y,De=ie.isBox3?ie.max.z-ie.min.z:1,$e=ie.min.x,Je=ie.min.y,dt=ie.isBox3?ie.min.z:0;else{let gt=Math.pow(2,-Q);Be=Math.floor(S.width*gt),Te=Math.floor(S.height*gt),S.isDataArrayTexture?De=Ct.depth:S.isData3DTexture?De=Math.floor(Ct.depth*gt):De=1,$e=0,Je=0,dt=0}Y!==null?(Ge=Y.x,ht=Y.y,Bt=Y.z):(Ge=0,ht=0,Bt=0);let Et=te.convert(O.format),an=te.convert(O.type),ke;O.isData3DTexture?(ze.setTexture3D(O,0),ke=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ze.setTexture2DArray(O,0),ke=D.TEXTURE_2D_ARRAY):(ze.setTexture2D(O,0),ke=D.TEXTURE_2D),$.activeTexture(D.TEXTURE0),$.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),$.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),$.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let fn=$.getParameter(D.UNPACK_ROW_LENGTH),yt=$.getParameter(D.UNPACK_IMAGE_HEIGHT),Xi=$.getParameter(D.UNPACK_SKIP_PIXELS),on=$.getParameter(D.UNPACK_SKIP_ROWS),La=$.getParameter(D.UNPACK_SKIP_IMAGES);$.pixelStorei(D.UNPACK_ROW_LENGTH,Ct.width),$.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ct.height),$.pixelStorei(D.UNPACK_SKIP_PIXELS,$e),$.pixelStorei(D.UNPACK_SKIP_ROWS,Je),$.pixelStorei(D.UNPACK_SKIP_IMAGES,dt);let Ti=S.isDataArrayTexture||S.isData3DTexture,qi=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let gt=Le.get(S),jt=Le.get(O),Un=Le.get(gt.__renderTarget),Pt=Le.get(jt.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,Un.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let qt=0;qt<De;qt++)Ti&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(S).__webglTexture,Q,dt+qt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.get(O).__webglTexture,we,Bt+qt)),D.blitFramebuffer($e,Je,$e+Be,Je+Te,Ge,ht,Ge+Be,ht+Te,D.DEPTH_BUFFER_BIT,D.NEAREST);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Q!==0||S.isRenderTargetTexture||Le.has(S)){let gt=Le.get(S),jt=Le.get(O);$.bindFramebuffer(D.READ_FRAMEBUFFER,z),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,J);for(let Un=0;Un<De;Un++)Ti?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gt.__webglTexture,Q,dt+Un):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,gt.__webglTexture,Q),qi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,jt.__webglTexture,we,Bt+Un):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,jt.__webglTexture,we),Q!==0?D.blitFramebuffer($e,Je,$e+Be,Je+Te,Ge,ht,Ge+Be,ht+Te,D.COLOR_BUFFER_BIT,D.NEAREST):qi?D.copyTexSubImage3D(ke,we,Ge,ht,Bt+Un,$e,Je,Be,Te):D.copyTexSubImage2D(ke,we,Ge,ht,$e,Je,Be,Te);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qi?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(ke,we,Ge,ht,Bt,Be,Te,De,Et,an,Ct.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(ke,we,Ge,ht,Bt,Ct.width,Ct.height,De,Et,Ct.data):D.texSubImage3D(ke,we,Ge,ht,Bt,Be,Te,De,Et,an,Ct):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,we,Ge,ht,Be,Te,Et,an,Ct.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,we,Ge,ht,Ct.width,Ct.height,Et,Ct.data):D.texSubImage2D(D.TEXTURE_2D,we,Ge,ht,Be,Te,Et,an,Ct);$.pixelStorei(D.UNPACK_ROW_LENGTH,fn),$.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt),$.pixelStorei(D.UNPACK_SKIP_PIXELS,Xi),$.pixelStorei(D.UNPACK_SKIP_ROWS,on),$.pixelStorei(D.UNPACK_SKIP_IMAGES,La),we===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&D.generateMipmap(ke),$.unbindTexture()},this.initRenderTarget=function(S){Le.get(S).__webglFramebuffer===void 0&&ze.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ze.setTextureCube(S,0):S.isData3DTexture?ze.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ze.setTexture2DArray(S,0):ze.setTexture2D(S,0),$.unbindTexture()},this.resetState=function(){Z=0,j=0,ue=null,$.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var ar={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var An=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Av=new Oi(-1,1,1,-1,0,1),Fh=class extends Ot{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},Rv=new Fh,Gi=class{constructor(e){this._mesh=new st(Rv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Av)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Gl=class extends An{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mi.clone(e.uniforms),this.material=new Gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Gi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sa=class extends An{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Hl=class extends An{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Vl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Oe);this._width=n.width,this._height=n.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Gl(ar),this.copyPass.material.blending=xi,this.timer=new na}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Sa!==void 0&&(a instanceof Sa?n=!0:a instanceof Hl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Wl=class extends An{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Wf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var or=class i extends An{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(r,a,{type:Yt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new zt(r,a,{type:Yt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new zt(r,a,{type:Yt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=Wf;this.highPassUniforms=Mi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Oe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mi.clone(ar.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:ar.vertexShader,fragmentShader:ar.fragmentShader,premultipliedAlpha:!0,blending:Hn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new tn,this._fsQuad=new Gi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Gt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};or.BlurDirectionX=new Oe(1,0);or.BlurDirectionY=new Oe(0,1);var ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xl=class extends An{constructor(){super(),this.isOutputPass=!0,this.uniforms=Mi.clone(ba.uniforms),this.material=new Js({name:ba.name,uniforms:this.uniforms,vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader}),this._fsQuad=new Gi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ra?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===aa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===os?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===la?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===oa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ql=class extends Qi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Mn;e.deleteAttribute("uv");let t=new ni({side:sn}),n=new ni,s=new Fi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new st(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ts(e,n,6),o=new Wt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new st(e,lr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new st(e,lr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new st(e,lr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new st(e,lr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new st(e,lr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new st(e,lr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function lr(i){return new Jr({color:0,emissive:16777215,emissiveIntensity:i})}function qf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=Xf(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][h]);let g=Xf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function Xf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?xn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new hn(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){let x=u.getComponent(h,g);o.setComponent(h+d,g,x)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var Cv=new Float64Array(1),pw=new Int32Array(Cv.buffer);var Yl={};Mp(Yl,{beam:()=>qh,checker:()=>Oh,doorSign:()=>Zh,glow:()=>wa,lensIcon:()=>$h,metalFloor:()=>Bh,nameTag:()=>Yh,page:()=>Xh,painting:()=>Vh,panels:()=>Gh,planks:()=>$l,plaster:()=>zh,rug:()=>Hh,shade:()=>Pn,terminal:()=>Wh,texture:()=>Kt,wallpaper:()=>kh});var dn=i=>`#${i.toString(16).padStart(6,"0")}`;function Pn(i,e){let t=new He(i),n={};return t.getHSL(n,Qt),t.setHSL(n.h,n.s,Math.max(0,Math.min(1,n.l*e)),Qt),t.getHex(Qt)}function vn(i,e,t,n="tex"){let s=document.createElement("canvas");return s.width=i,s.height=e,t(s.getContext("2d"),i,e,ci(n)),s}function Hi(i,e,t,n){let s=i.getImageData(0,0,e,t);for(let r=0;r<s.data.length;r+=4){let a=(Math.random()-.5)*n;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}i.putImageData(s,0,0)}function Kt(i,e=1,t=1,n=!0){let s=new Wr(i);return s.wrapS=s.wrapT=Os,s.repeat.set(e,t),s.anisotropy=8,n&&(s.colorSpace=Qt),s}function $l(i){return vn(512,512,(e,t,n,s)=>{for(let a=0;a<8;a++){let o=a*n/8,l=s.int(t);for(let[c,u]of[[0,l],[l,t]]){e.fillStyle=dn(Pn(i,.78+s.next()*.42)),e.fillRect(c,o,u-c,n/8),e.save(),e.beginPath(),e.rect(c,o,u-c,n/8),e.clip(),e.strokeStyle=dn(Pn(i,.6)),e.globalAlpha=.28;for(let d=0;d<7;d++){let h=o+s.next()*(n/8);e.beginPath(),e.moveTo(c,h),e.bezierCurveTo(c+(u-c)*.3,h+s.int(9)-4,c+(u-c)*.7,h+s.int(9)-4,u,h),e.stroke()}e.restore(),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(u-1.5,o,2,n/8)}e.fillStyle="rgba(0,0,0,.6)",e.fillRect(0,o,t,2)}Hi(e,t,n,14)},"planks")}function Oh(i,e){return vn(512,512,(t,n,s,r)=>{for(let a=0;a<4;a++)for(let o=0;o<4;o++){t.fillStyle=dn(Pn((a+o)%2?i:e,.92+r.next()*.16)),t.fillRect(a*128,o*128,128,128),t.strokeStyle="rgba(255,255,255,.05)";for(let l=0;l<3;l++)t.beginPath(),t.moveTo(a*128+r.int(128),o*128),t.bezierCurveTo(a*128+r.int(128),o*128+40,a*128+r.int(128),o*128+80,a*128+r.int(128),o*128+128),t.stroke();t.strokeStyle="rgba(0,0,0,.5)",t.strokeRect(a*128,o*128,128,128)}Hi(t,n,s,8)},"checker")}function Bh(i){return vn(512,512,(e,t,n)=>{e.fillStyle=dn(i),e.fillRect(0,0,t,n),e.fillStyle=dn(Pn(i,1.35));for(let s=0;s<n;s+=32)for(let r=0;r<t;r+=32)e.save(),e.translate(r+16,s+16),e.rotate((r+s)/32%2?.78:-.78),e.fillRect(-9,-2,18,4),e.restore();e.strokeStyle="rgba(0,0,0,.75)",e.lineWidth=6,e.strokeRect(0,0,t,n),Hi(e,t,n,12)})}function kh(i,e){return vn(256,256,(t,n,s)=>{t.fillStyle=dn(i),t.fillRect(0,0,n,s),t.fillStyle=dn(e),t.globalAlpha=.5;let r=(a,o)=>{for(let l=0;l<6;l++)t.save(),t.translate(a,o),t.rotate(l*Math.PI/3),t.beginPath(),t.ellipse(0,-24,7,20,0,0,7),t.fill(),t.restore();for(let l of[-1,1])t.beginPath(),t.moveTo(a,o+34),t.quadraticCurveTo(a+l*40,o+44,a+l*30,o+8),t.quadraticCurveTo(a+l*26,o+34,a,o+34),t.fill()};r(64,60),r(192,188),t.globalAlpha=1,Hi(t,n,s,8)})}function zh(i){return vn(512,512,(e,t,n,s)=>{e.fillStyle=dn(i),e.fillRect(0,0,t,n);for(let r=0;r<26;r++){let a=e.createRadialGradient(0,0,0,0,0,90);a.addColorStop(0,s.next()>.5?"rgba(0,0,0,.10)":"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(s.int(t),s.int(n)),e.fillStyle=a,e.fillRect(-90,-90,180,180),e.restore()}Hi(e,t,n,18)},"plaster")}function Gh(i){return vn(512,512,(e,t,n,s)=>{e.fillStyle=dn(i),e.fillRect(0,0,t,n);let r=[[0,0,256,320],[256,0,256,190],[256,190,256,130],[0,320,170,192],[170,320,342,192]];for(let[a,o,l,c]of r){e.fillStyle=dn(Pn(i,.86+s.next()*.28)),e.fillRect(a+4,o+4,l-8,c-8),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(a+4,o+4,l-8,3),e.fillStyle="rgba(0,0,0,.45)",e.fillRect(a+4,o+c-7,l-8,3);for(let[u,d]of[[16,16],[l-16,16],[16,c-16],[l-16,c-16]])e.beginPath(),e.arc(a+u,o+d,4,0,7),e.fillStyle="rgba(0,0,0,.5)",e.fill()}e.fillStyle="rgba(0,0,0,.35)";for(let a=0;a<7;a++)e.fillRect(290,215+a*12,190,5);Hi(e,t,n,8)},"panels")}function Hh(i,e,t){return vn(512,512,(n,s,r)=>{n.fillStyle=dn(i),n.fillRect(0,0,s,r),[[14,e,10],[40,t,4],[58,e,3]].forEach(([a,o,l])=>{n.strokeStyle=dn(o),n.lineWidth=l,n.strokeRect(a,a,s-a*2,r-a*2)}),n.translate(s/2,r/2);for(let a=160;a>0;a-=26)n.beginPath(),n.arc(0,0,a,0,7),n.fillStyle=dn(a/26%2<1?e:Pn(i,.8)),n.globalAlpha=.75,n.fill();n.globalAlpha=1,n.setTransform(1,0,0,1,0,0),Hi(n,s,r,26)})}function Vh(i,e){return vn(256,192,(t,n,s,r)=>{let a=t.createLinearGradient(0,0,0,s);a.addColorStop(0,dn(Pn(e,.35))),a.addColorStop(1,dn(Pn(e,1.15))),t.fillStyle=a,t.fillRect(0,0,n,s),t.beginPath(),t.arc(60+r.int(130),40+r.int(40),16+r.int(16),0,7),t.fillStyle="rgba(255,240,210,.85)",t.fill();for(let o=0;o<4;o++){t.fillStyle=dn(Pn(e,.5-o*.1)),t.beginPath(),t.moveTo(0,s);let l=90+o*22;for(let c=0;c<=n;c+=16)l+=r.int(17)-8,t.lineTo(c,l);t.lineTo(n,s),t.fill()}Hi(t,n,s,22)},i)}function Wh(i){return vn(256,192,(e,t,n,s)=>{e.fillStyle="#0a0d0c",e.fillRect(0,0,t,n),e.fillStyle="#ffffff";for(let r=18;r<n-14;r+=15){let a=14;for(;a<t-40;){let o=8+s.int(40);s.next()>.3&&e.fillRect(a,r,o,6),a+=o+8}}e.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<n;r+=4)e.fillRect(0,r,t,2)},i)}function Xh(i){return vn(180,240,(e,t,n,s)=>{e.fillStyle="#d9e4d3",e.fillRect(0,0,t,n),e.fillStyle="#2a2e5c",e.fillRect(16,18,90,11),e.globalAlpha=.65;for(let r=48;r<n-20;r+=14)e.fillRect(16,r,80+s.int(66),5);e.globalAlpha=1,e.strokeStyle="#ff5a4a",e.lineWidth=4,e.beginPath(),e.arc(136,200,20,0,7),e.stroke()},i)}function qh(){return vn(4,128,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function wa(){return vn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)})}function $h(i){return vn(192,192,e=>{e.translate(96,96),e.beginPath(),e.arc(0,0,66,0,7),e.fillStyle="rgba(255,255,255,.26)",e.fill(),e.lineWidth=12,e.strokeStyle="#fff",e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(0,0,84,0,7),e.stroke(),e.fillStyle="#fff",i==="lock"?(e.fillRect(-26,-6,52,40),e.lineWidth=11,e.beginPath(),e.arc(0,-8,18,Math.PI,0),e.stroke()):(e.font="700 78px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,0,6))})}function Yh(i){let e=document.createElement("canvas").getContext("2d"),t='600 44px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';e.font=t;let n=Math.ceil(e.measureText(i).width)+48;return vn(n,72,s=>{s.font=t,s.fillStyle="rgba(23,25,54,.85)",s.beginPath(),s.roundRect(0,0,n,72,10),s.fill(),s.fillStyle="#fff",s.textBaseline="middle",s.fillText(i,24,39)})}function Zh(i){return vn(256,96,(e,t,n)=>{e.fillStyle="#10122a",e.fillRect(0,0,t,n),e.fillStyle="#fff",e.font='56px "Bureau", system-ui, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+3)})}var kt=10,Mt=5,bt=3.6,oi=i=>-i*kt,{shade:Si}=Yl;function Ta(i,e=new Set){let t=new Map;i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert();(function s(r){if(!e.has(r)){if(r.isMesh&&!r.isInstancedMesh&&!r.userData.beam&&r.material.visible&&!r.material.transparent){let a=`${r.material.uuid}${r.castShadow}${r.receiveShadow}`;t.has(a)||t.set(a,[]),t.get(a).push(r)}r.children.forEach(s)}})(i);for(let s of t.values()){if(s.length<2)continue;let r=s.map(o=>{let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let c of Object.keys(l.attributes))["position","normal","uv"].includes(c)||l.deleteAttribute(c);return l.applyMatrix4(new vt().multiplyMatrices(n,o.matrixWorld))}),a=new st(qf(r),s[0].material);a.castShadow=s[0].castShadow,a.receiveShadow=s[0].receiveShadow,r.forEach(o=>o.dispose());for(let o of s){if(!o.children.length){o.removeFromParent();continue}o.geometry=new Ot}i.add(a)}}var Iv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Pv=`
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
}`,Lv={stars:0,rain:1,sea:2,snow:3};function $f(i,e,t){let n=ci(`dress:${e.kit}:${e.accent}`),s=(Ie,he)=>new ni({color:Ie,roughness:.8,metalness:0,...he}),r=16777215,a=e.kit==="station",o=a?Bh(e.floor):e.kit==="noir"?Oh(e.floor,Si(e.floor,.4)):$l(e.floor),l=a?Gh(e.wall):e.kit==="noir"?kh(e.wall,e.motif):zh(e.wall),c=$l(e.trim),u=s(r,{map:Kt(o,3,3),bumpMap:Kt(o,3,3,!1),bumpScale:.6,roughness:a?.5:e.kit==="noir"?.28:.55,metalness:a?.55:0}),d=e.kit==="noir"?[7,2.6]:a?[4,1.45]:[3,1.1],h=s(r,{map:Kt(l,...d),bumpMap:Kt(l,...d,!1),bumpScale:a?1.4:.5,metalness:a?.45:0,roughness:a?.55:.9}),f=s(r,{map:Kt(l,d[0]*.38,d[1]),metalness:a?.45:0,roughness:a?.55:.9}),g=s(Si(e.wall,.45),{roughness:.95}),x=s(r,{map:Kt(c),roughness:.5}),m=s(e.trim,{roughness:a?.35:.45,metalness:a?.8:.05}),p=s(Si(e.trim,.45),{roughness:.45,metalness:a?.7:.15}),y=s(a?10465469:12159557,{roughness:.28,metalness:1}),E=s(14870228,{roughness:.95}),b=new tn({color:new He(e.lamp).multiplyScalar(2.2),toneMapped:!1}),R=Kt(qh()),T=(Ie,he)=>new tn({color:Ie,map:R,transparent:!0,opacity:he,blending:Hn,depthWrite:!1,side:rn,fog:!1}),_=new Gt({transparent:!0,depthWrite:!1,side:rn,blending:Hn,uniforms:{uColor:{value:new He(e.lamp)}},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.4); gl_FragColor = vec4(uColor * edge * vUv.y * vUv.y * 0.11, 1.0); }"}),w=T(e.sky,.1),N=new Gt({vertexShader:Iv,fragmentShader:Pv,uniforms:{uTime:{value:0},uKind:{value:Lv[e.window]},uSky:{value:new He(e.sky)}}}),I=new tn({color:16742954,toneMapped:!1}),B=new Mn(1,1,1),k=new nn(1,1,1,20);function P(Ie,he,Ve,ye,qe,D,Ne,xe,de=!0){let $=new st(B,qe);return $.scale.set(he,Ve,ye),$.position.set(D,Ne,xe),$.castShadow=de,$.receiveShadow=!0,Ie.add($),$}function z(Ie,he,Ve,ye,qe,D,Ne,xe=!0){let de=new st(k,ye);return de.scale.set(he,Ve,he),de.position.set(qe,D,Ne),de.castShadow=xe,de.receiveShadow=!0,Ie.add(de),de}function J(Ie,he,Ve,ye,qe,D,Ne,xe=0,de=0){let $=new st(new Li(he,Ve),ye);return $.position.set(qe,D,Ne),$.rotation.set(xe,de,0,"YXZ"),$.receiveShadow=!0,Ie.add($),$}let Z=(Ie,he,Ve)=>{let ye=new $t;return ye.position.set(he*Mt,0,Ve),ye.rotation.y=he<0?0:Math.PI,Ie.add(ye),ye},j=new Mn(1,1,1),ue=s(r,{roughness:.75}),re=[8207156,3757419,5136710,9071162,5981800,12036490,3093840].map(Ie=>new He(Ie));function le(Ie,he,Ve,ye=2.1){let qe=Z(Ie,he,Ve);P(qe,.46,2.6,.06,m,.23,1.3,-ye/2),P(qe,.46,2.6,.06,m,.23,1.3,ye/2),P(qe,.04,2.6,ye,p,.02,1.3,0);let D=[];for(let de=0;de<6;de++){let $=.08+de*.49;if(P(qe,.46,.05,ye,m,.23,$,0),de===5)break;let Ae=-ye/2+.09;for(;Ae<ye/2-.12;){if(n.next()<.1){Ae+=.16;continue}let Le=.035+n.next()*.055,ze=.24+n.next()*.15;D.push([.24,$+.025+ze/2,Ae+Le/2,.28,ze,Le,n.next()<.08?.16:0,n.pick(re)]),Ae+=Le+.004}}let Ne=new ts(j,ue,D.length),xe=new Wt;D.forEach(([de,$,Ae,Le,ze,C,M,X],U)=>{xe.position.set(de,$,Ae),xe.rotation.x=M,xe.scale.set(Le,ze,C),xe.updateMatrix(),Ne.setMatrixAt(U,xe.matrix),Ne.setColorAt(U,X)}),Ne.receiveShadow=!0,qe.add(Ne)}function be(Ie,he,Ve){let ye=Z(Ie,he,Ve),qe=s(5597535,{roughness:.45,metalness:.5});for(let D of[-.31,.31]){P(ye,.6,1.5,.58,qe,.32,.75,D);for(let Ne=0;Ne<4;Ne++)P(ye,.02,.32,.5,p,.63,.21+Ne*.36,D,!1),P(ye,.02,.29,.47,qe,.64,.21+Ne*.36,D,!1),P(ye,.03,.03,.14,y,.665,.25+Ne*.36,D,!1)}P(ye,.4,.26,.5,s(11045983),.32,1.63,-.28),P(ye,.36,.18,.36,s(9073488),.32,1.59,.32)}function Ee(Ie,he,Ve){let ye=Z(Ie,he,Ve),qe=s(Si(e.wall,.8),{metalness:.4,roughness:.5}),D=[[.45,.4,0,.8,.8,.9],[.42,1.08,.08,.6,.55,.66]];for(let[Ne,xe,de,$,Ae,Le]of D)P(ye,$,Ae,Le,qe,Ne,xe,de),P(ye,$+.03,.06,Le+.03,m,Ne,xe+Ae*.28,de,!1),P(ye,$+.03,.06,Le+.03,m,Ne,xe-Ae*.28,de,!1);P(ye,.02,.1,.22,b,.86,.42,.2,!1)}function je(Ie,he,Ve){let ye=Z(Ie,he,Ve);z(ye,.2,.42,y,.45,.21,0);let qe=s(3232831,{side:rn,roughness:.6}),D=new ns(.1,1.1,4,4);for(let Ne=0;Ne<13;Ne++){let xe=new st(D,qe),de=Ne*2.4,$=.25+Ne%4*.17;xe.scale.z=.18,xe.position.set(.45+Math.cos(de)*$*.55,.85+Ne%3*.1,Math.sin(de)*$*.55),xe.rotation.set(Math.sin(de)*$,-de,-Math.cos(de)*$),xe.castShadow=!0,ye.add(xe)}}function oe(Ie,he,Ve){let ye=Z(Ie,he,Ve),qe=s(Si(e.wall,.85),{roughness:.75});P(ye,.5,1.25,.32,qe,.25,.62,-.86),P(ye,.5,1.25,.32,qe,.25,.62,.86),P(ye,.5,.36,2.04,qe,.25,1.24,0),P(ye,.62,.09,2.3,m,.31,1.46,0),P(ye,.05,1.1,1.4,s(789004),.05,.55,0,!1),P(ye,.36,2,1.5,h,.18,2.6,0);let D=[],Ne=new ns(.12,.5,7);for(let xe=0;xe<5;xe++){let de=new st(Ne,I);de.position.set(.24,.3,-.4+xe*.2),ye.add(de),D.push(de)}for(let xe=0;xe<3;xe++){let de=z(ye,.07,1,p,.24+xe%2*.1,.08+(xe===2?.12:0),0);de.rotation.x=Math.PI/2}return Re(Ie,he,Ve,1,.37,2.35),D}let me=0;function Re(Ie,he,Ve,ye=1.1,qe=.02,D=2.15){let Ne=Z(Ie,he,Ve),xe=ye*.75;P(Ne,.05,xe+.14,ye+.14,y,qe+.02,D,0);let de=s(r,{map:Kt(Vh(`art-${e.accent}-${me++}`,e.accent)),roughness:.6});J(Ne,ye,xe,de,qe+.05,D,0,0,Math.PI/2)}function Pe(Ie,he,Ve){let ye=Z(Ie,he,Ve);if(a){let D=new st(new Yr(.72,36),N);D.position.set(.04,2.2,0),D.rotation.y=Math.PI/2;let Ne=new st(new ss(.76,.09,12,36),y);Ne.position.copy(D.position),Ne.rotation.y=Math.PI/2,ye.add(D,Ne);for(let xe=0;xe<8;xe++){let de=xe*Math.PI/4;P(ye,.06,.07,.07,p,.12,2.2+Math.sin(de)*.76,Math.cos(de)*.76,!1)}}else{J(ye,1.3,1.9,N,.03,2.2,0,0,Math.PI/2);for(let xe of[-.68,0,.68])P(ye,.08,2,xe?.1:.05,m,.05,2.2,xe);for(let xe of[1.22,2,2.6,3.18])P(ye,.08,xe===1.22||xe===3.18?.1:.05,1.46,m,.05,xe,0);P(ye,.2,.05,1.6,m,.1,1.17,0);let D=s(e.curtain??Si(e.accent,.5),{roughness:.95});for(let xe of[-1,1])for(let de=0;de<4;de++)z(ye,.055,2.5,D,.13,2.05,xe*(.72+de*.085));let Ne=z(ye,.025,2.4,y,.14,3.32,0,!1);Ne.rotation.x=Math.PI/2}let qe=new st(new Li(1.25,3.6),w);qe.position.set(1.15,1.25,0),qe.rotation.set(0,Math.PI/2,0),qe.rotateX(-.72),qe.userData.beam=!0,ye.add(qe)}function Me(Ie){for(let[he,Ve,ye,qe]of[[-4.6,3.3,.11,y],[-4.3,3.42,.07,m],[4.62,3.28,.09,m]]){let D=z(Ie,ye,kt,qe,he,Ve,0,!1);D.rotation.x=Math.PI/2;for(let Ne=-4;Ne<=4;Ne+=2){let xe=z(Ie,ye*1.35,.14,p,he,Ve,Ne,!1);xe.rotation.x=Math.PI/2}}}let Xe=[],wt=[],_e=[],tt=[],rt=[];for(let Ie=0;Ie<t;Ie++){let he=new $t;he.position.z=oi(Ie),i.add(he),wt.push(he),J(he,kt,kt,u,0,0,0,-Math.PI/2);let Ve=J(he,kt,kt,g,0,bt,0,Math.PI/2);_e.push(Ve),J(he,kt,bt,h,-Mt,bt/2,0,0,Math.PI/2),J(he,kt,bt,h,Mt,bt/2,0,0,-Math.PI/2);for(let $ of[-1,1])P(he,.3,bt,kt,p,$*(Mt+.16),bt/2,0,!1);Ie===0&&(J(he,kt,bt,h,0,bt/2,Mt,0,Math.PI),P(he,kt+.6,bt,.3,p,0,bt/2,Mt+.16,!1),P(he,2.4,2.9,.12,m,0,1.45,Mt-.05),P(he,1.1,2.7,.06,x,-.58,1.38,Mt-.12),P(he,1.1,2.7,.06,x,.58,1.38,Mt-.12));for(let $ of[-1,1])P(he,3.8,bt,.3,f,$*3.1,bt/2,-Mt);P(he,2.4,bt-2.9,.3,f,0,(bt+2.9)/2,-Mt);for(let $ of[-1,1])P(he,.16,3,.46,m,$*1.24,1.5,-Mt);P(he,2.64,.16,.46,m,0,2.98,-Mt);let ye=new tn({color:16726574,toneMapped:!1});P(he,2.1,.05,.5,ye,0,2.88,-Mt,!1);let qe=[-1,1].map($=>{let Ae=new $t;return Ae.position.set($*.58,0,-Mt),P(Ae,1.16,2.86,.14,a?m:x,0,1.43,0),P(Ae,.86,.95,.18,p,0,2.05,0,!1),P(Ae,.86,1.05,.18,p,0,.78,0,!1),P(Ae,.72,.8,.2,a?m:x,0,2.05,0,!1),P(Ae,.72,.9,.2,a?m:x,0,.78,0,!1),z(Ae,.035,.34,y,-$*.44,1.3,.16,!1),he.add(Ae),{leaf:Ae,side:$}}),D=J(he,.95,.36,new tn({map:Kt(Zh(Ie===t-1?"EXIT":String(Ie+2)))}),0,3.27,-Mt+.16);_e.push(D),Xe.push({leaves:qe,open:!1,amount:0,stripMat:ye});for(let $ of[-1,1]){if(a){P(he,.05,.06,kt,b,$*(Mt-.03),1.02,0,!1);for(let Ae of[-4.75,.9,4.75])P(he,.24,bt,.34,m,$*(Mt-.1),bt/2,Ae)}else P(he,.06,1,kt,x,$*(Mt-.03),.5,0,!1),P(he,.12,.07,kt,m,$*(Mt-.05),1.03,0,!1),P(he,.14,.14,kt,m,$*(Mt-.06),bt-.07,0,!1);P(he,.1,.16,kt,m,$*(Mt-.05),.08,0,!1)}let Ne=new $t;if(Ne.position.set(0,0,0),z(Ne,.02,.5,p,0,bt-.25,0,!1),a)P(Ne,1.8,.08,.34,m,0,bt-.36,0,!1),P(Ne,1.6,.04,.22,b,0,bt-.42,0,!1);else{let $=new st(new ns(.46,.3,28,1,!0),s(Si(e.accent,.55),{side:rn,metalness:.4,roughness:.4}));$.position.y=bt-.58;let Ae=new st(new is(.12,16,12),b);Ae.position.y=bt-.68,Ne.add($,Ae)}let xe=new st(new nn(.4,2.7,2.7,32,1,!0),_);if(xe.position.y=bt-2.02,Ne.add(xe),he.add(Ne),_e.push(Ne),e.kit!=="noir")for(let $ of[-3.2,.9,4])_e.push(P(he,kt,.22,.26,a?p:x,0,bt-.1,$,!1));if(a?(Me(he),Pe(he,-1,-2),Pe(he,1,2.6),Ee(he,Ie%2?1:-1,3.9),Ee(he,Ie%2?-1:1,-4.1)):e.kit==="noir"?(Pe(he,-1,-2),Pe(he,-1,1.7),Ie%2===0?tt.push(...oe(he,1,-.2)):le(he,1,-.2),Re(he,1,2.2,.95),Re(he,1,-2.7,.8),je(he,1,4.1),je(he,-1,-4.2)):(le(he,-1,-.2),le(he,1,-.2),be(he,1,3.95),be(he,-1,-4.1),Re(he,-1,2.2,.9),Re(he,1,-2.6,.9),e.window!=="none"&&Pe(he,-1,3.6)),!a){let $=s(r,{map:Kt(Hh(e.rug??Si(e.accent,.45),Si(e.accent,.62),10259042)),roughness:1});J(he,3.6,3.6,$,0,.012,.6,-Math.PI/2)}he.traverse($=>{$.userData.beam&&rt.push($)});let de=new Set([..._e,...tt,...Xe.flatMap($=>$.leaves.map(Ae=>Ae.leaf))]);_e.filter($=>$.isGroup).forEach($=>Ta($)),Xe.at(-1)?.leaves.forEach($=>$.leaf.isGroup&&Ta($.leaf)),Ta(he,de)}let Qe=260,Tt=new Float32Array(Qe*3);for(let Ie=0;Ie<Qe;Ie++)Tt[Ie*3]=(Math.random()-.5)*9.4,Tt[Ie*3+1]=Math.random()*3.3,Tt[Ie*3+2]=(Math.random()-.5)*12;let _t=new Ot;_t.setAttribute("position",new hn(Tt,3));let Ut=new Hr(_t,new Zs({color:e.lamp,size:.022,transparent:!0,opacity:.55,depthWrite:!1,blending:Hn,map:Kt(wa())}));Ut.frustumCulled=!1,i.add(Ut);let it=[0,1].map(Ie=>{let he=new ta(e.lamp,0,13,1.12,.65,1.5);he.castShadow=!0,he.shadow.mapSize.set(1024,1024),he.shadow.bias=-6e-4,he.shadow.normalBias=.03,he.shadow.radius=5,he.shadow.camera.near=.4,he.shadow.camera.far=9;let Ve=new Fi(e.accent,0,9,1.7),ye=new Fi(e.sky,0,7,1.6);return i.add(he,he.target,Ve,ye),{key:he,fill:Ve,sky:ye,room:Ie<t?Ie:-9,level:0}});return{groups:wt,doors:Xe,overhead:_e,beams:rt,dust:Ut,rigs:it,materials:{std:s,trimMat:m,darkMat:p,woodMat:x,brassMat:y,paperMat:E,lampMat:b},box:P,tube:z,plane:J,animate(Ie,he,Ve){N.uniforms.uTime.value=Ie;let ye=Math.max(0,Math.min(t-1,Math.round(-Ve/kt))),D=-Ve/kt-ye>0?ye+1:ye-1;(D<0||D>=t)&&(D=ye===0?1:ye-1);let Ne=tt.length?.86+.14*Math.sin(Ie*11)*Math.sin(Ie*7.3):1;it.forEach((de,$)=>{let Ae=ye%2===$?ye:D,Le=Ae>=0&&Ae<t;de.room!==Ae&&de.level<.02&&(de.room=Ae);let ze=de.room===Ae&&Le?1:0;de.level+=(ze-de.level)*Math.min(1,he*7);let C=oi(de.room);de.key.position.set(0,bt-.5,C),de.key.target.position.set(0,0,C-.2),de.fill.position.set(3.6,1.3,C-.2),de.sky.position.set(-3.5,2.1,C-.4),de.key.intensity=44*de.level*(e.power??1),de.fill.intensity=9*de.level*Ne,de.sky.intensity=8*de.level}),tt.forEach((de,$)=>de.scale.set(1,.75+.45*Math.abs(Math.sin(Ie*(5+$%5)+$*1.7)),1));let xe=_t.attributes.position;for(let de=0;de<Qe;de++){let $=xe.array[de*3+1]-he*.035;$<0&&($=3.3),xe.array[de*3+1]=$,xe.array[de*3]+=Math.sin(Ie*.4+de)*he*.03}xe.needsUpdate=!0,Ut.position.z=Ve;for(let de of Xe){let $=de.open?1:0;if(de.amount!==$){de.amount+=Math.sign($-de.amount)*Math.min(Math.abs($-de.amount),he*.9);let Ae=de.amount*de.amount*(3-2*de.amount);for(let{leaf:Le,side:ze}of de.leaves)Le.position.x=ze*(.58+Ae*1.14)}}}}}var Kh=[[-3.9,1.6],[3.9,1.6],[-3.9,-2],[3.9,-2],[-1.7,.4],[1.7,.4]],Yf=2,Dv=3.6,Jh=["low","medium","high"];function Zl(i,{theme:e,rooms:t,objects:n=[],onTap:s=()=>{},onStep:r=()=>{},quality:a="auto",touch:o=!1,attract:l=!1,sensitivity:c=1,calm:u=!1}){let d=new Bl({antialias:!0,powerPreference:"high-performance"});d.toneMapping=os,d.toneMappingExposure=e.exposure??1,d.shadowMap.type=rs,d.shadowMap.autoUpdate=!1,i.append(d.domElement);let h=new Qi;h.background=new He(e.fog);let f=new kr(e.fog,9,34),g=new ir(d);h.environment=g.fromScene(new ql,.04).texture,h.environmentIntensity=.16,g.dispose(),h.add(new jr(e.sky,Pn(e.floor,.8),e.ambient??.85));let x=new en(70,1,.08,70);x.rotation.order="YXZ",h.add(x);let m=new Oi(-1,1,1,-1,.1,80);m.rotation.set(-Math.PI/2,0,0);let p=$f(h,e,t),{std:y,trimMat:E,darkMat:b,woodMat:R,brassMat:T,paperMat:_}=p.materials,w=y(12174004,{roughness:.9}),N=new tn({visible:!1}),I=Kt(wa()),B=n.map(U=>{let F=new $t,G=new tn({color:16777215,toneMapped:!1}),ne=U.kind==="lock"?"lock":U.label,ee=1.72;if(U.kind==="lock"){F.position.set(2.35,0,oi(U.room)-Mt+.19),p.box(F,.92,1.12,.12,b,0,1.42,0),p.box(F,.78,.98,.08,E,0,1.42,.05),p.box(F,.6,.3,.05,G,0,1.72,.09,!1);for(let ve=0;ve<4;ve++)p.box(F,.09,.025,.02,b,-.195+ve*.13,1.66,.12,!1);for(let ve=0;ve<9;ve++)p.box(F,.13,.11,.06,w,-.19+ve%3*.19,1.42-Math.floor(ve/3)*.16,.1,!1);p.tube(F,.03,1.4,b,.3,2.6,0,!1),ee=2.28}else if(U.kind==="echo"){let[ve,v]=U.at;F.position.set(ve,0,oi(U.room)+v);let L=new st(new Zr(.11,1),G);L.position.y=1.15;let V=new es(new Ii({map:I,blending:Hn,depthWrite:!1,opacity:.5,transparent:!0}));V.position.y=1.15,V.scale.setScalar(.9),F.add(L,V),F.userData.spin=L,F.userData.halo=V}else{let[ve,v]=Kh[U.spot];F.position.set(ve,0,oi(U.room)+v);let L=ve<0?1:-1;if(U.look==="screen"){p.box(F,.86,.78,.72,b,0,.39,0),p.box(F,.94,.06,.8,E,0,.81,0);let V=new $t;V.position.set(0,1.12,0),V.rotation.y=L*.6,p.box(V,.62,.5,.42,b,0,0,0);let te=Wh(U.id);G.map=Kt(te),p.box(V,.52,.38,.02,G,0,.01,.215,!1),F.add(V),p.box(F,.46,.03,.18,E,L*.12,.855,.27)}else if(U.look==="case"){p.box(F,.62,.86,.62,R,0,.43,0),p.box(F,.72,.05,.72,T,0,.88,0);let V=new st(new Mn(.58,.46,.58),new ni({color:13625066,transparent:!0,opacity:.16,roughness:.05,metalness:.1,depthWrite:!1}));V.position.y=1.13,F.add(V),p.box(F,.34,.02,.42,_,0,.98,0).rotation.set(.35,L*.5,0),p.box(F,.4,.012,.03,G,0,.915,.33,!1)}else{p.box(F,1.02,.06,.8,R,0,.79,0);for(let[se,ae]of[[-.45,-.34],[.45,-.34],[-.45,.34],[.45,.34]])p.box(F,.07,.76,.07,E,se,.38,ae);p.box(F,.94,.14,.7,E,0,.69,0,!1);let V=y(16777215,{map:Kt(Xh(U.id)),roughness:.95});for(let se=0;se<3;se++){let ae=p.box(F,.3,.008,.4,se===2?V:_,-.05+se*.05,.828+se*.009,.06,!1);ae.rotation.y=L*(.5-se*.24)}p.tube(F,.09,.03,T,-L*.34,.835,-.2),p.tube(F,.014,.36,T,-L*.34,1.02,-.2);let te=new st(new nn(.07,.15,.13,18,1,!0),G);te.position.set(-L*.34,1.22,-.2),G.side=rn,F.add(te)}}let K=null;U.kind!=="echo"&&(K=new es(new Ii({map:Kt($h(ne)),transparent:!0,depthWrite:!1,toneMapped:!1})),K.position.y=ee,K.position.z=U.kind==="lock"?.2:0,K.scale.setScalar(.46),F.add(K));let pe=new st(new Mn(1.1,2,U.kind==="lock"?.5:1),N);return pe.position.y=1.1,F.add(pe),F.userData.id=U.id,U.kind!=="echo"&&Ta(F),h.add(F),{...U,group:F,icon:K,tint:G,baseY:ee,shown:!0}}),k=new Map;function P(U,F){let G=new $t,ne=y(3817315,{roughness:.85}),ee=y(1908800,{roughness:.7}),K=y(14199176,{roughness:.8}),pe=new tn({color:new He(F).multiplyScalar(1.5),toneMapped:!1}),ve=y(F,{roughness:.7}),v=(ae,ge,ce,Fe,Ue,Se=G)=>{let nt=new st(ae,ge);return nt.position.set(ce,Fe,Ue),nt.castShadow=!0,Se.add(nt),nt},L=new $t;G.add(L),v(new nn(.17,.31,.86,14),ne,0,.88,0,L),v(new nn(.245,.255,.07,14),ve,0,.92,0,L),v(new nn(.13,.2,.14,12),ne,0,1.33,0,L),v(new is(.155,18,14),K,0,1.5,0,L),v(new nn(.29,.29,.025,24),ee,0,1.585,0,L),v(new nn(.15,.175,.17,20),ee,0,1.68,0,L),v(new nn(.178,.18,.045,20),ve,0,1.615,0,L);for(let ae of[-1,1]){let ge=v(new nn(.052,.052,.04,16),pe,ae*.062,1.515,-.145,L);ge.rotation.x=Math.PI/2}let V=(ae,ge,ce,Fe,Ue)=>{let Se=new $t;return Se.position.set(ae,ge,0),v(new $r(Fe,ce,4,10),Ue,0,-ce/2-Fe/2,0,Se),G.add(Se),Se},te=[V(-.1,.5,.36,.075,ee),V(.1,.5,.36,.075,ee)],se=[V(-.25,1.24,.44,.06,ne),V(.25,1.24,.44,.06,ne)];if(U){let ae=Kt(Yh(U)),ge=new es(new Ii({map:ae,depthWrite:!1,toneMapped:!1}));ge.scale.set(.24*ae.image.width/ae.image.height,.24,1),ge.position.y=2.02,G.add(ge)}return h.add(G),{group:G,bust:L,legs:te,arms:se,name:U,color:F,target:null,phase:0,swing:0}}function z(U,F,G){U.phase+=G*F*3.1,U.swing+=(Math.min(1,F/2.4)-U.swing)*Math.min(1,G*9);let ne=Math.sin(U.phase)*.62*U.swing;U.legs[0].rotation.x=ne,U.legs[1].rotation.x=-ne,U.arms[0].rotation.x=-ne*.8,U.arms[1].rotation.x=ne*.8,U.bust.position.y=Math.abs(Math.cos(U.phase))*.035*U.swing}let J=[],Z={x:0,z:3,yaw:0,pitch:-.05},j=new Set,ue={x:0,y:0},re=t*kt,le="3d",be=!l,Ee=null,je=null,oe=0,me=a==="auto"?o?1:2:Math.max(0,Jh.indexOf(a)),Re=new zt(1,1,{type:Yt,samples:4}),Pe=new Vl(d,Re),Me=new Wl(h,x),Xe=new or(new Oe(256,256),.42,.55,.92);Pe.addPass(Me),Pe.addPass(Xe),Pe.addPass(new Xl);function wt(){let U=i.clientWidth||1,F=i.clientHeight||1,G=Math.min(devicePixelRatio||1,[1,1,1.75][me]);d.setPixelRatio(G),d.setSize(U,F),Pe.setPixelRatio(G),Pe.setSize(U,F),me===1&&Xe.setSize(U*G/2,F*G/2),x.aspect=U/F,x.fov=U<F?90:70,x.updateProjectionMatrix();let ne=U<F?18:12.4;m.left=-ne*U/F/2,m.right=ne*U/F/2,m.top=ne/2,m.bottom=-ne/2,m.updateProjectionMatrix()}function _e(){d.shadowMap.enabled=me>0,Re.samples!==me*2&&(Pe.renderTarget1.samples=Pe.renderTarget2.samples=me*2,Pe.renderTarget1.dispose(),Pe.renderTarget2.dispose());for(let U of p.rigs)U.key.castShadow=me>0;p.dust.visible=me>0&&le==="3d",wt()}let tt=new ResizeObserver(wt);tt.observe(i);let rt={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},Qe=()=>["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName),Tt=U=>{be&&rt[U.code]&&!Qe()&&(j.add(U.code),U.preventDefault())},_t=U=>j.delete(U.code),Ut=()=>j.clear();window.addEventListener("keydown",Tt),window.addEventListener("keyup",_t),window.addEventListener("blur",Ut);let it=null,Ie=0,he=new ia,Ve=d.domElement;Ve.addEventListener("pointerdown",U=>{l||(it={id:U.pointerId,x:U.clientX,y:U.clientY,moved:0},Ve.setPointerCapture(U.pointerId))}),Ve.addEventListener("pointermove",U=>{if(!it||U.pointerId!==it.id)return;let F=U.clientX-it.x,G=U.clientY-it.y;if(it.x=U.clientX,it.y=U.clientY,it.moved+=Math.abs(F)+Math.abs(G),le==="3d"&&be){let ne=(U.pointerType==="touch"?.0062:.005)*c;Z.yaw-=F*ne,Z.pitch=Math.max(-1,Math.min(.8,Z.pitch-G*ne*.8)),Ie+=Math.abs(F)*ne}}),Ve.addEventListener("pointerup",U=>{if(!it||U.pointerId!==it.id)return;let F=it.moved<9;if(it=null,!F||!be)return;let G=Ve.getBoundingClientRect(),ne=new Oe((U.clientX-G.left)/G.width*2-1,-((U.clientY-G.top)/G.height)*2+1);he.setFromCamera(ne,le==="3d"?x:m);for(let ee of he.intersectObjects(B.filter(K=>K.group.visible).map(K=>K.group),!0)){let K=ee.object;for(;K&&!K.userData.id;)K=K.parent;let pe=B.find(ve=>ve.id===K?.userData.id);if(pe&&ye(pe)<=Yf+.6){s(pe.id);break}}}),Ve.addEventListener("pointercancel",()=>{it=null});let ye=U=>Math.hypot(U.group.position.x-Z.x,U.group.position.z-Z.z);function qe(U,F){if(Math.abs(U)>Mt-.4||F>Mt-.45||F<Mt-re+.45)return!1;for(let ne=0;ne<t-1;ne++)if(Math.abs(F-(oi(ne)-Mt))<.5&&(Math.abs(U)>.85||p.doors[ne].amount<.55))return!1;let G=F-oi(Math.max(0,Math.min(t-1,Math.round(-F/kt))));return e.kit!=="station"&&Math.abs(U)>Mt-.75&&G>-1.4&&G<1?!1:!B.some(ne=>ne.kind==="doc"&&Math.abs(ne.group.position.x-U)<.72&&Math.abs(ne.group.position.z-F)<.62)}let D=performance.now(),Ne=0,xe=0,de=0,$=0,Ae=0,Le={frames:0,seconds:0},ze=1;function C(U){if(a!=="auto"||U>.4){Le={frames:0,seconds:0};return}Le.frames++,Le.seconds+=U,!(Le.seconds<2.5)&&(Le.frames/Le.seconds<38&&me>0&&(me--,_e()),Le={frames:0,seconds:0})}function M(U){Ne=requestAnimationFrame(M);let F=(U-D)/1e3,G=Math.min(.25,F);D=U,xe+=G,C(F);let ne=0,ee=ue.x,K=ue.y;for(let v of j)ee+=rt[v][0],K+=rt[v][1];let pe=Math.hypot(ee,K);if(be&&pe>.1){pe>1&&(ee/=pe,K/=pe);let v=ee,L=K;if(le==="3d"){let ge=Math.sin(Z.yaw),ce=Math.cos(Z.yaw);v=ee*ce+K*ge,L=-ee*ge+K*ce}else Z.yaw=Math.atan2(-v,-L);let V=Math.ceil(G/.05),te=Dv*G/V,se=[Z.x,Z.z];for(let ge=0;ge<V;ge++)qe(Z.x+v*te,Z.z)&&(Z.x+=v*te),qe(Z.x,Z.z+L*te)&&(Z.z+=L*te);let ae=Math.hypot(Z.x-se[0],Z.z-se[1]);ne=ae/Math.max(G,.001),Ae+=ae,de+=ae,de>1.35&&(de=0,r())}if($+=ne*G*2.35,l){let v=u?0:xe;x.position.set(-.6+Math.sin(v*.09)*.9,1.75,3.5+Math.cos(v*.07)*.5),x.rotation.set(-.07+Math.sin(v*.11)*.02,-.26+Math.sin(v*.08)*.16,0)}else{oe=Math.max(0,oe-G*2.2);let v=u?0:Math.min(1,ne/3),L=u?0:oe;x.position.set(Z.x+Math.sin($)*.018*v+(Math.random()-.5)*L*.06,1.62+Math.abs(Math.cos($))*.035*v,Z.z),x.rotation.set(Z.pitch+(Math.random()-.5)*L*.02,Z.yaw,0)}m.position.set(0,20,Math.min(Z.z,Mt+1.2-m.top)),Ee&&(Ee.group.position.set(Z.x,0,Z.z),Ee.group.rotation.y=Z.yaw,Ee.group.visible=le==="2d",z(Ee,ne,G));for(let v of k.values()){if(!v.target)continue;let L=Math.min(1,G*9),V=v.target[0]-v.group.position.x,te=v.target[1]-v.group.position.z;v.group.position.x+=V*L,v.group.position.z+=te*L;let se=v.target[2]-v.group.rotation.y;se=Math.atan2(Math.sin(se),Math.cos(se)),v.group.rotation.y+=se*L,v.group.visible=le!=="3d"||Math.hypot(v.group.position.x-Z.x,v.group.position.z-Z.z)>.75,z(v,Math.hypot(V,te)*L/Math.max(G,.001),G)}for(let v of B)if(v.icon){let V=.46*(v.id===je?1.28+Math.sin(xe*6)*.06:1)*(le==="3d"?Math.min(1,.3+ye(v)*.24):1);v.icon.scale.setScalar(v.icon.scale.x+(V-v.icon.scale.x)*Math.min(1,G*10)),v.icon.position.y=v.baseY+Math.sin(xe*1.6+v.group.position.x)*.035}else v.group.userData.spin.rotation.y+=G*1.4,v.group.userData.spin.position.y=v.group.userData.halo.position.y=1.15+Math.sin(xe*1.3)*.08;p.animate(xe,G,le==="3d"?x.position.z:Z.z);for(let v=J.length-1;v>=0;v--){let L=J[v];L.life-=G,L.rings.forEach((V,te)=>{let se=(xe*.8+te*.5)%1;V.scale.setScalar(.3+se*1.5),V.material.opacity=(1-se)*Math.min(1,L.life)}),L.pole.material.opacity=.5*Math.min(1,L.life),L.life<=0&&(h.remove(L.group),J.splice(v,1))}ze+=G,ze>(me===2?.045:.12)&&(ze=0,d.shadowMap.needsUpdate=!0);let ve=le==="3d"?x:m;me>0&&le==="3d"?(Me.camera=ve,Pe.render(G)):d.render(h,ve)}function X(U){le=U;for(let F of[...p.overhead,...p.beams])F.visible=le==="3d";p.dust.visible=me>0&&le==="3d",h.fog=le==="3d"?f:null}return X("3d"),_e(),Ne=requestAnimationFrame(M),{setMode:X,pose:Z,stick:ue,get activity(){return{travelled:Ae,turned:Ie}},get qualityLevel(){return Jh[me]},get drawCalls(){return d.info.render.calls},tune(U){c=U.sensitivity,u=U.calm,U.quality!==a&&(a=U.quality,me=a==="auto"?o?1:2:Math.max(0,Jh.indexOf(a)),_e())},setEnabled(U){be=U,U||(j.clear(),ue.x=ue.y=0)},nearest(){let U=null;for(let F of B){if(!F.group.visible)continue;let G=ye(F);G<=Yf&&(!U||G<U.d)&&(U={id:F.id,d:G})}return je=U?.id||null,je},setDoors(U,F){p.doors.forEach((G,ne)=>{G.open=ne<U,G.stripMat.color.set(G.open?3727498:16726574),F&&(G.amount=G.open?.999:0)}),p.groups.forEach((G,ne)=>{G.visible=ne<=U}),B.forEach(G=>{G.group.visible=G.shown&&G.room<=U}),this.reached=U},reached:0,setShown(U,F){let G=B.find(ne=>ne.id===U);G&&(G.shown=F,G.group.visible=F&&G.room<=this.reached)},setMarker(U,F){let G=B.find(ee=>ee.id===U);if(!G)return;let ne=new He(F);G.tint.color.copy(ne).multiplyScalar(1.35),G.icon?.material.color.copy(ne).multiplyScalar(1.25),G.group.userData.halo?.material.color.copy(ne)},setSelf(U,F){Ee&&h.remove(Ee.group),Ee=P(U,F)},setOthers(U){let F=new Set(U.map(G=>G.id));for(let[G,ne]of k)F.has(G)||(h.remove(ne.group),k.delete(G));for(let G of U){let ne=k.get(G.id);(!ne||ne.name!==G.name||ne.color!==G.color)&&(ne&&h.remove(ne.group),ne=P(G.name,G.color),G.pos&&ne.group.position.set(G.pos[0],0,G.pos[1]),k.set(G.id,ne)),ne.target=G.pos,ne.group.visible=!!G.pos}},ping(U,F,G){let ne=new $t,ee=()=>new tn({color:G,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),K=[0,1].map(()=>{let ve=new st(new ss(.45,.035,8,32),ee());return ve.rotation.x=Math.PI/2,ve}),pe=new st(new nn(.02,.02,bt-.4,8),ee());pe.position.y=(bt-.4)/2,ne.add(...K,pe),ne.position.set(U,.08,F),ne.renderOrder=9,h.add(ne),J.push({group:ne,rings:K,pole:pe,life:6})},shake(U=1){oe=U},dispose(){cancelAnimationFrame(Ne),tt.disconnect(),window.removeEventListener("keydown",Tt),window.removeEventListener("keyup",_t),window.removeEventListener("blur",Ut),h.traverse(U=>{U.geometry?.dispose();for(let F of[U.material].flat())F?.map?.dispose(),F?.bumpMap?.dispose(),F?.dispose()}),h.environment?.dispose(),Pe.dispose(),Re.dispose(),d.dispose(),d.forceContextLoss(),Ve.remove()}}}var Nv={title:["\u76F2\u533A\u8C03\u67E5\u5C40","Blindspot Bureau"],tagline:["\u4F60\u770B\u5230\u7684\u53EA\u662F\u4E00\u90E8\u5206\u3002\u8BF4\u51FA\u6765\uFF0C\u62FC\u8D77\u6765\uFF0C\u7834\u6848\u3002","You only see part of it. Say it, piece it together, close the case."],playFirst:["\u5F00\u59CB\u5165\u804C\u6D4B\u8BD5","Start the entrance test"],playFirstNote:["\u7EA6 3 \u5206\u949F\uFF0C\u8FB9\u73A9\u8FB9\u5B66","About 3 minutes, learn as you play"],solo:["\u5355\u4EBA\u8C03\u67E5","Play solo"],soloNote:["\u4E00\u4E2A\u4EBA\uFF0C\u4E09\u7247\u955C\u7247","One agent, three lenses"],friends:["\u548C\u670B\u53CB\u4E00\u8D77","Play with friends"],friendsNote:["2\u20136 \u4EBA\uFF0C\u7528\u623F\u95F4\u7801","2\u20136 players, with a room code"],daily:["\u6BCF\u65E5\u8C1C\u6848","Daily case"],dailyOpen:["\u4ECA\u5929\u7684\u8FD8\u6CA1\u7834","Today's is still open"],dailyDone:["\u4ECA\u5929\u5DF2\u7ED3\u6848","Solved today"],streak:["\u8FDE\u7EED {n} \u5929","{n}-day streak"],archive:["\u6211\u7684\u6863\u6848","My files"],settings:["\u8BBE\u7F6E","Settings"],quit:["\u9000\u51FA\u6E38\u620F","Quit game"],back:["\u8FD4\u56DE","Back"],nickname:["\u4F60\u7684\u6635\u79F0","Your nickname"],create:["\u521B\u5EFA\u623F\u95F4","Create room"],orJoin:["\u6216\u8005\u8F93\u5165\u670B\u53CB\u7ED9\u4F60\u7684\u623F\u95F4\u7801","Or enter the code a friend gave you"],join:["\u52A0\u5165","Join"],codeHint:["5 \u4F4D\u623F\u95F4\u7801","5-character code"],localMode:["\u8054\u673A\u8FD8\u6CA1\u8BBE\u7F6E\uFF0C\u73B0\u5728\u662F\u672C\u673A\u6D4B\u8BD5\u6A21\u5F0F\uFF1A\u53EA\u6709\u8FD9\u4E2A\u6D4F\u89C8\u5668\u7684\u6807\u7B7E\u9875\u80FD\u4E92\u76F8\u770B\u5230\u3002","Online play is not set up, so only tabs of this browser can see each other."],connecting:["\u8FDE\u63A5\u4E2D\u2026","Connecting\u2026"],netError:["\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5\u3002","Could not connect. Check your network and try again."],needName:["\u8BF7\u5148\u8F93\u5165\u6635\u79F0\u3002","Enter a nickname first."],badCode:["\u623F\u95F4\u7801\u662F 5 \u4E2A\u5B57\u6BCD\u6216\u6570\u5B57\uFF0C\u8BF7\u518D\u68C0\u67E5\u4E00\u6B21\u3002","A room code is 5 letters or digits. Check it again."],noRoom:["\u6CA1\u6709 {code} \u8FD9\u4E2A\u623F\u95F4\u3002\u8BF7\u5BF9\u65B9\u786E\u8BA4\u623F\u95F4\u7801\uFF0C\u5E76\u8BA9\u53CC\u65B9\u90FD\u5237\u65B0\u4E00\u6B21\u9875\u9762\u3002","There is no room {code}. Ask the host to check the code, and both refresh the page."],oldRoom:["\u4F60\u548C\u623F\u4E3B\u7684\u6E38\u620F\u7248\u672C\u4E0D\u540C\uFF0C\u53CC\u65B9\u90FD\u5237\u65B0\u4E00\u6B21\u9875\u9762\u5C31\u597D\u3002","You and the host have different versions. Both of you: refresh the page."],roomFull:["\u623F\u95F4\u5DF2\u6EE1\uFF0C\u6700\u591A 6 \u4EBA\u3002","The room is full (6 players max)."],inGame:["\u8FD9\u4E2A\u623F\u95F4\u5DF2\u7ECF\u5F00\u59CB\u4E86\uFF0C\u4E0D\u80FD\u4E2D\u9014\u52A0\u5165\u3002","That case has already started, so you cannot join now."],steamOnly:["\u623F\u4E3B\u9009\u7684\u6848\u5B50\u53EA\u5728 Steam \u5B8C\u6574\u7248\u91CC\u6709\u3002\u8BF7\u623F\u4E3B\u6362\u4E00\u4E2A\u6848\u5B50\u3002","The host picked a case that is only in the full Steam version. Ask them to choose another."],roomGone:["\u623F\u95F4\u5DF2\u7ECF\u5173\u95ED\u3002","The room was closed."],room:["\u623F\u95F4\u7801","Room code"],copy:["\u590D\u5236\u9080\u8BF7","Copy invite"],copied:["\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427","Copied. Send it to your friends"],players:["\u961F\u5458 {n}/6","Team {n}/6"],waitFriends:["\u628A\u623F\u95F4\u7801\u53D1\u7ED9\u670B\u53CB\u3002\u8FD9\u4E2A\u9875\u9762\u4E0D\u8981\u5173\u3002","Send the code to your friends, and keep this page open."],host:["\u623F\u4E3B","host"],you:["\u4F60","you"],offline:["\u79BB\u7EBF","offline"],chooseLevel:["\u9009\u4E00\u4E2A\u6848\u5B50","Choose a case"],hostPicks:["\u7B49\u623F\u4E3B\u9009\u6848\u5B50","Waiting for the host to choose a case"],locked:["\u5148\u7ED3\u6389\u4E0A\u4E00\u4E2A\u6848\u5B50","Close the previous case first"],cold:["\u60AC\u6848\u5E93","Cold cases"],coldBlurb:["\u968F\u673A\u751F\u6210\uFF0C\u6C38\u8FDC\u4E0D\u91CD\u590D\u3002","Randomly generated, never the same twice."],cold1:["\u7B80\u5355\uFF0C2 \u95F4\u623F","Easy, 2 rooms"],cold2:["\u666E\u901A\uFF0C3 \u95F4\u623F","Normal, 3 rooms"],cold3:["\u56F0\u96BE\uFF0C4 \u95F4\u623F","Hard, 4 rooms"],start:["\u5F00\u59CB\u8C03\u67E5","Start the case"],needTwo:["\u81F3\u5C11\u8981 2 \u4E2A\u4EBA\u624D\u80FD\u5F00\u59CB","You need at least 2 players"],leave:["\u79BB\u5F00","Leave"],leaveSure:["\u79BB\u5F00\u8FD9\u4E2A\u6848\u5B50\uFF1F\u8FDB\u5EA6\u4E0D\u4F1A\u4FDD\u5B58\u3002","Leave this case? Its progress is not saved."],stay:["\u7EE7\u7EED\u8C03\u67E5","Keep playing"],voiceOn:["\u5F00\u542F\u8BED\u97F3","Join voice"],mute:["\u9759\u97F3","Mute"],unmute:["\u53D6\u6D88\u9759\u97F3","Unmute"],listenOnly:["\u62FF\u4E0D\u5230\u9EA6\u514B\u98CE\uFF0C\u4F60\u53EA\u80FD\u542C\u3002","No microphone access, so you can only listen."],view2d:["\u4FEF\u89C6","Top view"],view3d:["\u7B2C\u4E00\u4EBA\u79F0","First person"],notebook:["\u7B14\u8BB0","Notes"],chat:["\u804A\u5929","Chat"],hints:["\u63D0\u793A","Hints"],ping:["\u6807\u8BB0","Ping"],interact:["\u67E5\u770B","Look"],operate:["\u5F00\u9501","Open lock"],listen:["\u8046\u542C","Listen"],close:["\u5173\u95ED","Close"],send:["\u53D1\u9001","Send"],add:["\u8BB0\u4E0B","Add"],notePh:["\u5168\u961F\u90FD\u770B\u5F97\u5230","The whole team can see this"],emptyNotes:["\u8FD8\u6CA1\u6709\u7B14\u8BB0\u3002\u628A\u770B\u5230\u7684\u7EBF\u7D22\u8BB0\u5728\u8FD9\u91CC\uFF0C\u5F00\u9501\u65F6\u4E5F\u80FD\u7FFB\u770B\u3002","No notes yet. Write clues here so you can check them at the lock."],typeMsg:["\u8BF4\u70B9\u4EC0\u4E48","Say something"],chatOff:["\u6587\u5B57\u804A\u5929\u5DF2\u5173\u95ED\uFF0C\u53EF\u4EE5\u7528\u4E0B\u9762\u7684\u5FEB\u6377\u77ED\u53E5\u3002","Text chat is off. You can still use the quick phrases."],lockOf:["\u7B2C {n} \u9053\u9501\uFF0C\u5171 {total} \u9053","Lock {n} of {total}"],clue:["\u770B\u4E0D\u6E05\u7684\u6587\u4EF6","Unreadable document"],lockedClue:["\u8FD9\u4EFD\u6587\u4EF6\u53EA\u6709\u300C{name}\u300D\u7684\u955C\u7247\u80FD\u770B\u6E05\u3002\u53EB\u961F\u53CB\u8FC7\u6765\u770B\uFF0C\u518D\u5FF5\u7ED9\u4F60\u542C\u3002","Only {name}'s lens can read this. Call them over and have them read it to you."],lockedSolo:["\u8FD9\u4EFD\u6587\u4EF6\u8981\u7528\u53E6\u4E00\u7247\u955C\u7247\u770B\u3002","This one needs a different lens."],useLens:["\u6362\u4E0A\u7B2C {n} \u7247\u955C\u7247","Switch to lens {n}"],lens:["\u955C\u7247 {n}","Lens {n}"],solvedAlready:["\u8FD9\u9053\u9501\u5DF2\u7ECF\u6253\u5F00\u4E86\u3002","This lock is already open."],submit:["\u786E\u8BA4","Confirm"],erase:["\u5220\u9664","Delete"],tapOrder:["\u6309\u987A\u5E8F\u70B9\u9009\u3002\u70B9\u5DF2\u9009\u7684\u53EF\u4EE5\u62FF\u56DE\u6765\u3002","Tap in order. Tap a chosen one to take it back."],wrong:["\u4E0D\u5BF9\uFF0C\u6263 30 \u79D2\u3002\u5927\u5BB6\u624B\u4E0A\u7684\u7EBF\u7D22\u90FD\u7528\u4E0A\u4E86\u5417\uFF1F","Not right. 30 seconds lost. Did you use everyone's clues?"],wrongFree:["\u4E0D\u5BF9\u3002\u518D\u770B\u770B\u8FD8\u6709\u54EA\u4EFD\u6587\u4EF6\u6CA1\u7528\u4E0A\u3002","Not right. Is there a document you have not used?"],wait:["\u7B49\u51E0\u79D2\u518D\u8BD5\u3002","Wait a few seconds before trying again."],opened:["\u9501\u5F00\u4E86","Unlocked"],askHint:["\u770B\u7B2C {n} \u6761\u63D0\u793A","Show hint {n}"],hintWait:["{s} \u79D2\u540E\u53EF\u4EE5\u770B\u4E0B\u4E00\u6761\uFF0C\u6216\u518D\u8BD5\u9519\u4E00\u6B21","Next hint in {s}s, or after another wrong try"],hintCost:["\u4E0D\u7528\u63D0\u793A\u7ED3\u6848\u53EF\u4EE5\u591A\u62FF\u4E00\u9897\u661F\u3002","Close the case without hints to earn an extra star."],pinged:["{name} \u6807\u8BB0\u4E86\u4E00\u4E2A\u4F4D\u7F6E","{name} marked a spot"],won:["\u7ED3\u6848","Case closed"],lost:["\u65F6\u95F4\u5230","Out of time"],lostNote:["\u7EBF\u7D22\u8FD8\u5728\uFF0C\u4F60\u4EEC\u5DF2\u7ECF\u5F88\u63A5\u8FD1\u4E86\u3002","The clues are still there. You were close."],time:["\u7528\u65F6","Time"],limit:["\u9650\u65F6","Time limit"],best:["\u6700\u5FEB","Best"],mistakes:["\u9519\u8BEF","Mistakes"],hintsUsed:["\u63D0\u793A","Hints"],starRule:["\u7ED3\u6848\u4E00\u9897\u661F\uFF0C\u4E0D\u7528\u63D0\u793A\u4E00\u9897\u661F\uFF0C\u6700\u591A\u9519\u4E00\u6B21\u5E76\u5728\u4E00\u534A\u65F6\u95F4\u5185\u5B8C\u6210\u4E00\u9897\u661F\u3002","One star for closing the case, one for using no hints, one for at most one mistake in under half the time."],next:["\u4E0B\u4E00\u4E2A\u6848\u5B50","Next case"],again:["\u518D\u73A9\u4E00\u6B21","Play again"],retry:["\u91CD\u65B0\u8C03\u67E5","Try again"],another:["\u518D\u62BD\u4E00\u4EFD\u60AC\u6848","Draw another cold case"],toLobby:["\u9009\u522B\u7684\u6848\u5B50","Choose another case"],home:["\u56DE\u5230\u4E3B\u9875","Main menu"],waitHost:["\u7B49\u623F\u4E3B\u51B3\u5B9A\u4E0B\u4E00\u6B65","Waiting for the host"],moreTime:["\u770B\u5E7F\u544A\uFF0C\u591A 5 \u5206\u949F","Watch an ad for 5 more minutes"],adFailed:["\u5E7F\u544A\u6CA1\u6709\u64AD\u5B8C\uFF0C\u6CA1\u6709\u52A0\u65F6\u95F4\u3002","The ad did not finish, so no time was added."],shareDaily:["\u590D\u5236\u6210\u7EE9","Copy result"],shareText:[`\u76F2\u533A\u8C03\u67E5\u5C40 \u6BCF\u65E5\u8C1C\u6848 {date}
{stars} \u7528\u65F6 {time}`,`Blindspot Bureau daily case {date}
{stars} in {time}`],awardGot:["\u83B7\u5F97\u52CB\u7AE0\uFF1A{name}","Award earned: {name}"],echoFound:["\u4F60\u542C\u89C1\u4E00\u6BB5\u56DE\u58F0","You hear an echo"],echoSaved:["\u5DF2\u6536\u8FDB\u201C\u6211\u7684\u6863\u6848\u201D\u3002","Saved to My files."],awards:["\u52CB\u7AE0","Awards"],memos:["\u542C\u89C1\u7684\u56DE\u58F0","Echoes heard"],memoMissing:["\u8FD8\u6CA1\u627E\u5230","Not found yet"],memoHint:["\u6BCF\u4E2A\u6545\u4E8B\u6848\u5B50\u91CC\u90FD\u85CF\u7740\u4E00\u6BB5\u56DE\u58F0\uFF0C\u53EA\u6709\u4E00\u7247\u955C\u7247\u770B\u5F97\u89C1\u5B83\u3002","Every story case hides one echo that only one lens can see."],statSolved:["\u7ED3\u6848","Cases closed"],statLocks:["\u5F00\u9501","Locks opened"],statStars:["\u661F\u661F","Stars"],statCoop:["\u5408\u4F5C\u7ED3\u6848","With friends"],setLang:["\u8BED\u8A00","Language"],setMusic:["\u97F3\u4E50","Music"],setSfx:["\u97F3\u6548","Sound effects"],setLook:["\u8F6C\u5411\u7075\u654F\u5EA6","Look sensitivity"],setQuality:["\u753B\u8D28","Graphics"],qAuto:["\u81EA\u52A8","Auto"],qLow:["\u4F4E","Low"],qMedium:["\u4E2D","Medium"],qHigh:["\u9AD8","High"],on:["\u5F00","On"],off:["\u5173","Off"],setCalm:["\u51CF\u5C11\u6643\u52A8","Reduce motion"],privacy:["\u9690\u79C1\u8BF4\u660E","Privacy"],tut1:["\u8D70\u51E0\u6B65\u770B\u770B\u3002","Take a few steps."],tut1keys:["WASD \u6216\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u6309\u4F4F\u9F20\u6807\u62D6\u52A8\u6765\u8F6C\u5934","WASD or arrow keys to move, drag the mouse to look around"],tut1touch:["\u7528\u5DE6\u4E0B\u89D2\u7684\u6447\u6746\u79FB\u52A8\uFF0C\u62D6\u52A8\u753B\u9762\u6765\u8F6C\u5934","Move with the stick at the lower left, drag the screen to look around"],tut2:["\u8D70\u5230\u6709\u989C\u8272\u5706\u5708\u7684\u684C\u5B50\u65C1\uFF0C\u70B9\u201C\u67E5\u770B\u201D\u3002","Walk up to a table with a coloured ring and choose Look."],tut3:["\u6BCF\u7247\u955C\u7247\u53EA\u770B\u5F97\u6E05\u540C\u8272\u7684\u6587\u4EF6\u3002\u6362\u4E00\u7247\u955C\u7247\uFF0C\u518D\u770B\u522B\u7684\u6587\u4EF6\u3002","Each lens only reads documents of its own colour. Switch lens and read another one."],tut4:["\u7EBF\u7D22\u9F50\u4E86\u3002\u95E8\u8FB9\u7684\u9762\u677F\u5C31\u662F\u9501\uFF0C\u628A\u5BC6\u7801\u62FC\u51FA\u6765\u3002","You have the clues. The panel by the door is the lock. Work out the code."],skip:["\u8DF3\u8FC7\u6D4B\u8BD5","Skip the test"],helpKeys:["WASD \u79FB\u52A8|\u62D6\u52A8 \u8F6C\u5934|E \u67E5\u770B|Q \u6807\u8BB0","WASD move|Drag to look around|E look closer|Q ping"],helpSolo:["WASD \u79FB\u52A8|\u62D6\u52A8 \u8F6C\u5934|E \u67E5\u770B|1\u20133 \u6362\u955C\u7247","WASD move|Drag to look around|E look closer|1\u20133 switch lens"],noWebgl:["\u8FD9\u4E2A\u6D4F\u89C8\u5668\u663E\u793A\u4E0D\u4E86 3D\u3002\u8BF7\u66F4\u65B0\u6D4F\u89C8\u5668\uFF0C\u6216\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u3002","This browser cannot show 3D. Update it, or turn on hardware acceleration."],lampGoal:["\u6700\u540E\u8981\u4EAE\u7684\u706F","Lamps that must end up lit"],lampStart:["\u73B0\u5728\u4E94\u76CF\u706F\u90FD\u662F\u706D\u7684\u3002","All five lamps are off now."],flips:["\u4F1A\u5207\u6362","flips"],playSignal:["\u64AD\u653E\u4FE1\u53F7","Play the signal"],channel:["\u9891\u9053 {n}","Channel {n}"],peakHeight:["\u6CE2\u5CF0\u9AD8\u5EA6","Peak height"],peakCount:["\u6CE2\u5CF0\u6570\u91CF","Number of peaks"],hourHand:["\u65F6\u9488","Hour hand"],minuteHand:["\u5206\u9488","Minute hand"]},Jl={what:["\u4F60\u770B\u5230\u4EC0\u4E48\uFF1F","What do you see?"],come:["\u8FC7\u6765\u6211\u8FD9\u91CC","Come to me"],mine:["\u8FD9\u4EFD\u53EA\u6709\u4F60\u80FD\u770B","This one is for you"],note:["\u6211\u8BB0\u5230\u7B14\u8BB0\u4E86","I put it in the notes"],try:["\u6211\u6765\u5F00\u9501","Let me try the lock"],repeat:["\u518D\u8BF4\u4E00\u6B21","Say that again"],wait:["\u7B49\u4E00\u4E0B","Wait"],yes:["\u5BF9","Yes"],no:["\u4E0D\u5BF9","No"]},Vi="en";function Zf(){Vi=Ye.storage.get("echo-lang")||Ye.language,document.documentElement.lang=Vi,document.title=H("title")}var cr=()=>Vi;function jh(i){Vi=i,Ye.storage.set("echo-lang",Vi),document.documentElement.lang=Vi,document.title=H("title")}var ot=i=>i[Vi];function H(i,e={}){return(Nv[i]||Jl[i])[Vi==="zh"?0:1].replace(/\{(\w+)\}/g,(n,s)=>e[s])}function Qh(i,e,t){for(let[n,s]of Object.entries(e||{}))s==null||s===!1||(n.startsWith("on")?i.addEventListener(n.slice(2),s):n==="style"?i.style.cssText=s:i.setAttribute(n,s===!0?"":s));return i.append(...t.flat(3).filter(n=>n!=null&&n!==!1)),i}var A=(i,e,...t)=>Qh(document.createElement(i),e,t),We=(i,e,...t)=>Qh(document.createElementNS("http://www.w3.org/2000/svg",i),e,t),Kl=(i,...e)=>(i.replaceChildren(),Qh(i,null,e)),Ea=["#ff5a4a","#22b8cf","#f4b92f","#5fd38a","#c08bff","#ff9d5c"];function Dt(i,e=""){let t=document.getElementById("toasts"),n=A("div",{class:`toast ${e}`},i);for(t.append(n);t.children.length>3;)t.firstChild.remove();return setTimeout(()=>n.remove(),e==="award"?6e3:4200),n}var eu=(i,e)=>{try{return{...e,...JSON.parse(Ye.storage.get(i))}}catch{return{...e}}},tu=(i,e)=>Ye.storage.set(i,JSON.stringify(e)),Uv={music:.6,sfx:.8,voice:1,sensitivity:1,quality:"auto",calm:!1},Fv={solved:0,locks:0,cleanWins:0,coop:0,daily:{},memos:[],best:{},awards:[]},jl=null;function bi(){return jl||(jl=eu("echo-settings",{...Uv,calm:matchMedia("(prefers-reduced-motion: reduce)").matches})),jl}function Jf(i){Object.assign(bi(),i),tu("echo-settings",jl)}var ds=()=>eu("echo-progress",{}),hr=()=>{let i=eu("echo-stats",Fv);return{...i,daily:{...i.daily},memos:[...i.memos],best:{...i.best},awards:[...i.awards]}},Ql=[{id:"first",name:fe("\u5165\u804C","Sworn in"),how:fe("\u7ED3\u6389\u7B2C\u4E00\u4E2A\u6848\u5B50","Close your first case"),test:i=>i.solved>=1},{id:"clean",name:fe("\u96F6\u5931\u8BEF","No blind spots"),how:fe("\u4E0D\u51FA\u9519\u3001\u4E0D\u7528\u63D0\u793A\u7ED3\u6848","Close a case with no mistakes and no hints"),test:i=>i.cleanWins>=1},{id:"fast",name:fe("\u5FEB\u624B","Quick eyes"),how:fe("5 \u5206\u949F\u5185\u7ED3\u6389\u4E00\u4E2A\u6848\u5B50","Close a case in under 5 minutes"),test:i=>Object.values(i.best).some(e=>e<300)},{id:"team",name:fe("\u642D\u6863","Partners"),how:fe("\u548C\u670B\u53CB\u4E00\u8D77\u7ED3\u6848","Close a case with a friend"),test:i=>i.coop>=1},{id:"team10",name:fe("\u8001\u642D\u6863","Old partners"),how:fe("\u548C\u670B\u53CB\u4E00\u8D77\u7ED3 10 \u4E2A\u6848\u5B50","Close 10 cases with friends"),test:i=>i.coop>=10},{id:"locks",name:fe("\u5F00\u9501\u5320","Locksmith"),how:fe("\u6253\u5F00 50 \u9053\u9501","Open 50 locks"),test:i=>i.locks>=50},{id:"line",name:fe("\u5377\u5B97\u5F52\u6863","Case filed"),how:fe("\u5B8C\u6210\u4E00\u6761\u6545\u4E8B\u7EBF","Finish a story line"),test:(i,e)=>Mr.some(t=>t.levels.every(n=>e[n.id]))},{id:"story",name:fe("\u56DE\u58F0\u6B62\u606F","The echo fades"),how:fe("\u5B8C\u6210\u5168\u90E8\u6545\u4E8B\u7EBF","Finish every story line"),test:(i,e)=>qn().every(t=>e[t.id])},{id:"stars",name:fe("\u6EE1\u661F\u8C03\u67E5\u5458","Three-star agent"),how:fe("5 \u4E2A\u6848\u5B50\u62FF\u5230\u4E09\u661F","Earn three stars on 5 cases"),test:(i,e)=>Object.values(e).filter(t=>t===3).length>=5},{id:"memo",name:fe("\u542C\u89C1\u4E86","I heard that"),how:fe("\u627E\u5230\u4E00\u6BB5\u9690\u85CF\u7684\u56DE\u58F0","Find a hidden echo"),test:i=>i.memos.length>=1},{id:"memos",name:fe("\u5168\u90E8\u542C\u89C1","Every last word"),how:fe("\u627E\u5230\u6240\u6709\u9690\u85CF\u7684\u56DE\u58F0","Find every hidden echo"),test:i=>qn().filter(e=>e.memo).every(e=>i.memos.includes(e.id))},{id:"streak",name:fe("\u6BCF\u65E5\u4E00\u6848","A case a day"),how:fe("\u8FDE\u7EED 3 \u5929\u5B8C\u6210\u6BCF\u65E5\u8C1C\u6848","Solve the daily case 3 days in a row"),test:i=>nu(i)>=3}];function nu(i,e=gs()){let t=new Date(`${e}T00:00:00Z`),n=()=>t.toISOString().slice(0,10);i.daily[n()]||t.setUTCDate(t.getUTCDate()-1);let s=0;for(;i.daily[n()];)s++,t.setUTCDate(t.getUTCDate()-1);return s}function Kf(i){let e=ds(),t=Ql.filter(n=>!i.awards.includes(n.id)&&n.test(i,e));return i.awards.push(...t.map(n=>n.id)),tu("echo-stats",i),t}function iu({level:i,stars:e,seconds:t,mistakes:n,hints:s,players:r,locks:a}){let o=hr();if(i.id!=="tutorial"&&(o.solved++,o.locks+=a,!n&&!s&&o.cleanWins++,r>1&&o.coop++,o.best[i.line.id==="cold"?"cold":i.id]=Math.min(t,o.best[i.line.id==="cold"?"cold":i.id]??1/0)),i.line.id==="daily")o.daily[i.id.slice(6)]=Math.max(e,o.daily[i.id.slice(6)]||0);else if(i.line.id!=="cold"){let l=ds();l[i.id]=Math.max(e,l[i.id]||0),tu("echo-progress",l)}return Kf(o)}function su(i){let e=hr();return e.memos.includes(i)?[]:(e.memos.push(i),Kf(e))}var lt=null,ur,bn,Ra,Aa,ru,ep=!1,au=null,ec=null,Dn=i=>440*2**((i-69)/12);function Ov(i){let e=lt.createBuffer(2,lt.sampleRate*i,lt.sampleRate);for(let t=0;t<2;t++){let n=e.getChannelData(t);for(let s=0;s<n.length;s++)n[s]=(Math.random()*2-1)*(1-s/n.length)**2.6}return e}function Bv(){if(lt)return;let i=window.AudioContext||window.webkitAudioContext;if(!i)return;lt=new i;let e=lt.createDynamicsCompressor();e.threshold.value=-12,ur=lt.createGain(),ur.connect(e).connect(lt.destination),bn=lt.createGain(),Ra=lt.createGain(),bn.connect(ur),Ra.connect(ur),Aa=lt.createConvolver(),Aa.buffer=Ov(3.2);let t=lt.createGain();t.gain.value=.55,Aa.connect(t).connect(ur),ru=lt.createBuffer(1,lt.sampleRate,lt.sampleRate);let n=ru.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;Ca(),au&&ct.music(au)}function Ca(){if(!lt)return;let i=bi(),e=lt.currentTime,t=Ye.settings.muteAudio||ep||document.hidden;ur.gain.setTargetAtTime(t?0:.9,e,.05),bn.gain.setTargetAtTime(i.music*.5,e,.1),Ra.gain.setTargetAtTime(i.sfx,e,.02)}for(let i of["pointerdown","touchend","keydown"])window.addEventListener(i,()=>{Bv(),lt&&lt.state!=="running"&&lt.resume().catch(()=>{})},{passive:!0});document.addEventListener("visibilitychange",Ca);Ye.onSettings(Ca);function Rt({freq:i,to:e,at:t=0,attack:n=.005,hold:s=0,release:r=.2,gain:a=.2,type:o="sine",bus:l=Ra,send:c=0,filter:u,detune:d=0,pan:h=0}){let f=lt.currentTime+t,g=lt.createOscillator();g.type=o,g.detune.value=d,g.frequency.setValueAtTime(i,f),e&&g.frequency.exponentialRampToValueAtTime(e,f+n+s+r);let x=lt.createGain();x.gain.setValueAtTime(1e-4,f),x.gain.exponentialRampToValueAtTime(a,f+n),x.gain.setValueAtTime(a,f+n+s),x.gain.exponentialRampToValueAtTime(1e-4,f+n+s+r);let m=g;if(u){let p=lt.createBiquadFilter();p.type="lowpass",p.frequency.value=u,m=m.connect(p)}if(m=m.connect(x),h){let p=lt.createStereoPanner();p.pan.value=h,m=m.connect(p)}if(m.connect(l),c){let p=lt.createGain();p.gain.value=c,m.connect(p).connect(Aa)}g.start(f),g.stop(f+n+s+r+.05)}function Ln({at:i=0,length:e=.1,gain:t=.2,freq:n=1200,q:s=.8,type:r="bandpass",sweep:a,bus:o=Ra,send:l=0,attack:c=.004}){let u=lt.currentTime+i,d=lt.createBufferSource();d.buffer=ru,d.loop=!0;let h=lt.createBiquadFilter();h.type=r,h.Q.value=s,h.frequency.setValueAtTime(n,u),a&&h.frequency.exponentialRampToValueAtTime(a,u+e);let f=lt.createGain();if(f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(t,u+c),f.gain.exponentialRampToValueAtTime(1e-4,u+e),d.connect(h).connect(f).connect(o),l){let g=lt.createGain();g.gain.value=l,f.connect(g).connect(Aa)}d.start(u,Math.random()*.8),d.stop(u+e+.05)}var jf={menu:{beat:.62,chords:[[45,52,57,60,64],[41,48,57,60,65],[43,50,55,59,64],[40,47,55,59,62]],scale:[69,71,72,76,79,81],lead:"pluck",density:.3,air:0},archive:{beat:.78,chords:[[38,45,53,57,60],[36,43,52,55,58],[34,41,50,53,57],[33,40,49,52,55]],scale:[62,65,69,70,72,77],lead:"pluck",density:.22,air:.012},station:{beat:.9,chords:[[40,47,52,59,66],[36,43,52,59,62],[38,45,54,57,64],[33,45,52,59,60]],scale:[71,74,76,78,83,86],lead:"glass",density:.24,air:.02},noir:{beat:.66,chords:[[36,46,51,55,62],[41,48,56,60,63],[38,48,53,56,60],[43,47,53,59,63]],scale:[60,63,65,66,67,70,75],lead:"keys",density:.34,bass:!0,air:.016},sea:{beat:1,chords:[[33,45,52,55,59],[31,43,50,57,59],[36,43,52,55,62],[35,42,50,57,61]],scale:[64,67,69,71,74,79],lead:"glass",density:.2,air:.028},theatre:{beat:.5,chords:[[45,52,57,60,64],[44,52,56,59,64],[41,48,57,60,65],[40,47,56,59,62]],scale:[69,71,72,74,76,77,80],lead:"keys",density:.42,waltz:!0,air:0},snow:{beat:.84,chords:[[41,48,57,60,67],[38,45,57,60,65],[46,53,57,62,65],[36,48,55,58,64]],scale:[72,74,77,79,81,84],lead:"pluck",density:.26,air:.022}},Qf={pluck:(i,e,t)=>{Rt({freq:Dn(i),at:e,release:1.6,gain:.07*t,type:"triangle",filter:2400,bus:bn,send:.5}),Rt({freq:Dn(i+12),at:e,release:.5,gain:.018*t,bus:bn,send:.4})},glass:(i,e,t)=>{Rt({freq:Dn(i),at:e,attack:.02,release:2.8,gain:.042*t,bus:bn,send:.9}),Rt({freq:Dn(i)*2.76,at:e,release:.9,gain:.008*t,bus:bn,send:.9})},keys:(i,e,t)=>{Rt({freq:Dn(i),at:e,release:1.3,gain:.075*t,type:"triangle",filter:1500,bus:bn,send:.35}),Rt({freq:Dn(i),at:e,release:.35,gain:.02*t,type:"square",filter:1800,bus:bn,send:.2})}};function kv(i){let e=jf[i]||jf.menu,t=0,n=lt.currentTime+.15,s=2,r=e.waltz?6:8,a=()=>{for(;n<lt.currentTime+.6;){let o=Math.max(0,n-lt.currentTime),l=Math.floor(t/r),c=e.chords[l%e.chords.length],u=t%r;if(u===0){let d=r*e.beat;c.forEach((h,f)=>{for(let g of[-6,6])Rt({freq:Dn(h),at:o,attack:d*.32,hold:d*.3,release:d*.75,gain:f?.017:.03,type:"sawtooth",detune:g,filter:420+f*130,bus:bn,send:.35,pan:(f%2?1:-1)*.3})}),e.air&&Ln({at:o,length:d*1.1,attack:d*.5,gain:e.air,freq:420,sweep:900,q:.5,bus:bn})}if(e.bass&&u%2===0){let d=[c[0],c[0]+7,c[0]+12,c[0]+10][u/2];Rt({freq:Dn(d),at:o,release:.5,gain:.1,type:"triangle",filter:500,bus:bn}),Ln({at:o+e.beat*.66,length:.06,gain:.012,freq:7e3,type:"highpass",bus:bn})}e.waltz&&u%3!==0&&Rt({freq:Dn(c[2+u%2]),at:o,release:.35,gain:.03,type:"triangle",bus:bn,send:.3}),Math.random()<e.density&&(s=Math.max(0,Math.min(e.scale.length-1,s+Math.floor(Math.random()*5)-2)),Qf[e.lead](e.scale[s],o,.7+Math.random()*.4),Math.random()<.28&&Qf[e.lead](e.scale[Math.max(0,s-2)],o+e.beat*.5,.55)),t++,n+=e.beat}n<lt.currentTime&&(n=lt.currentTime+.1)};return a(),{name:i,timer:setInterval(a,200)}}var ct={music(i){au=i,!(!lt||ec?.name===i)&&(ec&&clearInterval(ec.timer),ec=i?kv(i):null)},refresh:Ca,setAd(i){ep=i,Ca()},play(i,e){!lt||lt.state!=="running"||zv[i]?.(e)}},tc=(i,e,t=.12)=>i.forEach((n,s)=>Rt({freq:Dn(n),at:s*e,release:.9,gain:t,type:"triangle",send:.6})),zv={click:()=>{Ln({length:.03,gain:.12,freq:2600}),Rt({freq:900,to:500,release:.04,gain:.05})},step(i){let e=i==="station"?1500:i==="noir"?1100:480;Ln({length:.08,gain:.05+Math.random()*.02,freq:e*(.85+Math.random()*.3),q:1.2,send:.12}),Rt({freq:i==="station"?170:95,to:60,release:.07,gain:.08})},paper:()=>{Ln({length:.2,gain:.14,freq:2200,sweep:5200,q:.7}),Ln({at:.09,length:.12,gain:.08,freq:4200,sweep:2600})},lens:()=>{Rt({freq:520,to:1300,release:.16,gain:.09,type:"triangle",send:.5}),Ln({length:.12,gain:.05,freq:5200})},dial:()=>{Ln({length:.025,gain:.16,freq:3400,q:2})},wrong:()=>{Rt({freq:150,to:92,hold:.14,release:.3,gain:.22,type:"sawtooth",filter:700}),Rt({freq:157,to:95,hold:.14,release:.3,gain:.18,type:"square",filter:500})},unlock:()=>{Ln({length:.05,gain:.3,freq:1700}),Rt({freq:210,to:120,release:.12,gain:.25,type:"square",filter:900}),tc([69,76,81,85],.09)},door(i){Ln({at:.25,length:1.1,attack:.2,gain:.16,freq:i==="station"?900:260,sweep:i==="station"?260:420,q:.6,send:.3}),Rt({freq:62,at:1.2,to:40,release:.35,gain:.3,send:.3})},ping:()=>{Rt({freq:1046,release:.5,gain:.12,send:.7}),Rt({freq:1568,at:.1,release:.6,gain:.08,send:.7})},message:()=>{Rt({freq:740,release:.09,gain:.1}),Rt({freq:988,at:.07,release:.14,gain:.08})},hint:()=>tc([64,71,76],.12,.09),echo:()=>{tc([57,64,69,72,76],.16,.08),Ln({length:1.6,attack:.6,gain:.03,freq:900,sweep:2400,send:1})},heart:()=>{Rt({freq:62,to:42,release:.16,gain:.34}),Rt({freq:56,to:40,at:.24,release:.18,gain:.24})},win:()=>{tc([57,64,69,73,76,81],.13,.13),[57,61,64,69].forEach(i=>Rt({freq:Dn(i),at:.85,attack:.1,hold:.9,release:1.6,gain:.05,type:"sawtooth",filter:1400,send:.6}))},lose:()=>[[57,60,64],[55,58,62],[53,56,60]].forEach((i,e)=>i.forEach(t=>Rt({freq:Dn(t-12),at:e*.42,attack:.04,hold:.2,release:.9,gain:.08,type:"sawtooth",filter:700,send:.5}))),stamp:()=>{Ln({length:.09,gain:.5,freq:300,type:"lowpass"}),Rt({freq:130,to:50,release:.13,gain:.5})},morse(i){let e=0,t=.09;for(let n of i){for(let s of n){let r=s==="\xB7"?t:t*3;Rt({freq:660,at:e,attack:.006,hold:r-.012,release:.012,gain:.16}),e+=r+t}e+=t*5}}};var np={red:"#e5483f",blue:"#3c7be0",yellow:"#e9b628",green:"#3fa563",white:"#fbfbf5",purple:"#9455c9"},ip=i=>ot(Fa.find(e=>e.id===i)),ou=i=>A("span",{class:"bulb"},A("i",{style:`background:${np[i]}`}),A("b",null,ip(i)));function Gv(i,e,t=300,n=26,s=130){let r=`M0 ${s}`,a=160;for(let o=0;o<=a;o++){let l=o/a*t,c=s-Math.sin(o/a*Math.PI*2*e)*i*n;r+=`L${l.toFixed(1)} ${c.toFixed(1)}`}return r}function lu(i,e,t){let n=[];for(let s=-4;s<=4;s++)n.push(We("path",{d:`M0 ${130+s*26}H300`,class:s?"thin":"axis"}),s?We("text",{x:4,y:130-s*26-3,class:"tick"},String(Math.abs(s))):null);for(let s=0;s<=300;s+=30)n.push(We("path",{d:`M${s} 14V246`,class:"thin"}));return We("svg",{viewBox:"0 0 300 260",class:"scope",role:"img","aria-label":t||""},n,We("path",{d:Gv(i,e),class:"trace"}))}function cu(i){let e=[];for(let n=0;n<60;n++){let s=n*Math.PI/30,r=n%5?86:78;e.push(We("path",{d:`M${100+Math.sin(s)*r} ${100-Math.cos(s)*r}L${100+Math.sin(s)*90} ${100-Math.cos(s)*90}`,class:n%5?"thin":"axis"}))}for(let n=1;n<=12;n++){let s=n*Math.PI/6;e.push(We("text",{x:100+Math.sin(s)*65,y:106-Math.cos(s)*65,"text-anchor":"middle",class:"hour"},String(n)))}let t=(n,s,r)=>We("path",{d:`M100 ${100+s*.18}V${100-s}`,class:r,transform:`rotate(${n} 100 100)`});return We("svg",{viewBox:"0 0 200 200",class:"clock"},We("circle",{cx:100,cy:100,r:95,class:"face"}),e,t(i/2,44,"hand short"),t(i%60*6,70,"hand long"),We("circle",{cx:100,cy:100,r:5,class:"pin"}))}function Hv({id:i,v:e}){let[t,n,s,r]=e,a=Number(i),o=["#e8b894","#c98d64","#f0c9a8","#a56a45","#dba57e","#8c5a3c"][a%6],l=["#3b2a22","#6b4a2c","#23232b","#8d8a86","#523026","#2b2b2b"][a*5%6],c=["#394073","#5b6b52","#70405a","#49606e","#7a5a3a","#4a4a55"][a*7%6],u=[We("rect",{width:120,height:140,fill:"#bccbb9"}),[30,55,80,105].map(h=>We("path",{d:`M0 ${h}H120`,stroke:"#a3b5a0"})),We("path",{d:"M12 140C14 108 38 102 60 102S106 108 108 140Z",fill:c}),We("rect",{x:50,y:86,width:20,height:22,fill:o}),We("ellipse",{cx:60,cy:66,rx:25,ry:31,fill:o}),We("path",{d:"M35 62C32 34 46 28 60 28S88 34 85 62C82 46 74 42 60 42S38 46 35 62Z",fill:l}),s===2&&We("path",{d:"M35 68C36 104 50 108 60 108S84 104 85 68C80 80 74 80 60 80S40 80 35 68Z",fill:l}),We("path",{d:s===2?"M52 88H68":"M51 85Q60 90 69 85",stroke:"#7d3b34","stroke-width":3,fill:"none","stroke-linecap":"round"}),s===1&&We("path",{d:"M60 77C54 73 46 76 42 82C50 84 56 83 60 80C64 83 70 84 78 82C74 76 66 73 60 77Z",fill:l}),We("path",{d:"M60 62V74",stroke:"rgba(0,0,0,.25)","stroke-width":3,"stroke-linecap":"round"}),We("circle",{cx:50,cy:62,r:2.6,fill:"#1f2247"}),We("circle",{cx:70,cy:62,r:2.6,fill:"#1f2247"}),n===1&&[50,70].map(h=>We("circle",{cx:h,cy:62,r:8.5,fill:"rgba(255,255,255,.35)",stroke:"#1f2247","stroke-width":2.6})),n===2&&[41,62].map(h=>We("rect",{x:h,y:55,width:17,height:13,fill:"rgba(255,255,255,.35)",stroke:"#1f2247","stroke-width":2.8})),n>0&&We("path",{d:"M58 61H62",stroke:"#1f2247","stroke-width":2.6}),t===1&&[We("path",{d:"M24 42Q60 32 96 42Q60 50 24 42Z",fill:"#2a2438"}),We("path",{d:"M38 40C38 14 46 12 60 14S82 14 82 40Q60 34 38 40Z",fill:"#2a2438"}),We("path",{d:"M38 38Q60 32 82 38V32Q60 26 38 32Z",fill:"#b98a45"})],t===2&&[We("path",{d:"M33 46C32 18 46 12 60 12S88 18 87 46Z",fill:"#b8433c"}),We("rect",{x:31,y:40,width:58,height:10,rx:4,fill:"#e2e6d4"}),We("circle",{cx:60,cy:11,r:6,fill:"#e2e6d4"})],r===0&&We("path",{d:"M54 106H66L63 114L68 136L60 140L52 136L57 114Z",fill:"#a8322c"}),r===1&&We("path",{d:"M60 113L44 105V121ZM60 113L76 105V121Z",fill:"#1f2247",stroke:"#e2e6d4","stroke-width":1.5}),r===2&&[We("path",{d:"M34 100Q60 116 86 100V113Q60 128 34 113Z",fill:"#d99a2b"}),We("path",{d:"M70 114L82 111L86 140H72Z",fill:"#c48720"})]],d=ms.map((h,f)=>ot({zh:h.values[e[f]][0],en:h.values[e[f]][1]})).join(", ");return A("figure",{class:"mug"},We("svg",{viewBox:"0 0 120 140",role:"img","aria-label":d},u),A("figcaption",null,i))}function Vv({size:i,kind:e,walls:t,rows:n}){let r=[];for(let o=0;o<i;o++){for(let l=0;l<i;l++){let c=o>=n[0]&&o<=n[1];r.push(We("rect",{x:26+l*50,y:26+o*50,width:50,height:50,class:c?"cell":"cell torn"}))}r.push(We("text",{x:13,y:26+o*50+31,"text-anchor":"middle",class:"hour"},"ABCDE"[o]),We("text",{x:26+o*50+25,y:19,"text-anchor":"middle",class:"hour"},String(o+1)))}let a=t.map(([o,l])=>We("path",{d:e==="v"?`M${26+(l+1)*50} ${26+o*50}v50`:`M${26+l*50} ${26+(o+1)*50}h50`,class:"wall"}));return We("svg",{viewBox:`0 0 ${i*50+36} ${i*50+36}`,class:"maze"},r,a)}var tp=i=>A("span",{class:"morse"},[...i].map(e=>A("i",{class:e==="\xB7"?"dot-s":"dash"}))),Wv=i=>A("ul",{class:"notes"},i.map(e=>A("li",null,ot(e)))),Xv={plate:({items:i})=>A("div",{class:"plate"},i.map(e=>A("span",null,e))),table:({rows:i})=>A("div",{class:"pairs"},i.map(([e,t])=>A("div",null,A("span",{class:"sym"},e),A("b",null,t)))),lamps:({items:i})=>A("div",{class:"lamps"},i.map(ou)),colorfacts:({rows:i})=>A("div",{class:"facts"},i.map(e=>A("div",null,ou(e.c),A("em",null,"="),e.ref?[ou(e.ref),A("em",null,`${e.d<0?"\u2212":"+"} ${Math.abs(e.d)}`)]:A("em",null,String(e.v))))),tiles:({text:i,list:e,note:t})=>A("div",null,A("div",{class:"tiles"},(e||[...i]).map(n=>A("span",null,n))),t&&A("p",{class:"small"},ot(t))),big:({rows:i})=>A("div",{class:"bigtext"},i.map(e=>A("p",null,ot(e)))),alphabet:({note:i})=>A("div",null,A("div",{class:"tiles tight"},[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(e=>A("span",null,e))),A("p",{class:"small"},ot(i))),switchmap:({target:i,rows:e})=>A("div",null,i&&A("div",{class:"goal"},A("p",null,H("lampGoal")),A("div",{class:"lampline"},[1,2,3,4,5].map(t=>A("i",{class:i.includes(t)?"on":""},String(t)))),A("p",{class:"small"},H("lampStart"))),e.map(t=>A("div",{class:"swrow"},A("b",null,t.sw),A("span",null,H("flips")),A("div",{class:"lampline"},[1,2,3,4,5].map(n=>A("i",{class:t.lamps.includes(n)?"hit":""},t.lamps.includes(n)?String(n):"")))))),morse:({code:i})=>A("div",null,A("div",{class:"tape"},i.map(tp)),A("button",{onclick:()=>ct.play("morse",i)},H("playSignal"))),codes:({rows:i})=>A("div",{class:"pairs codes"},i.map(([e,t])=>A("div",null,A("b",null,e),tp(t)))),board:({rows:i})=>A("table",{class:"board"},A("tr",null,A("th"),[1,2,3,4,5].map(e=>A("th",null,String(e)))),i.map(e=>A("tr",null,A("th",null,e.r),e.cells.map(t=>A("td",null,t))))),formula:({rows:i})=>A("ol",{class:"formula"},i.map(e=>A("li",null,e))),wires:({items:i})=>We("svg",{viewBox:"0 0 320 210",class:"wiring"},We("rect",{x:2,y:2,width:316,height:206,rx:6,class:"boxback"}),i.map((e,t)=>{let n=28+t*38,s=`M44 ${n}C110 ${n+(t%2?22:-18)} 190 ${n+(t%2?-20:20)} 224 ${n}`;return[We("path",{d:s,stroke:"#0d0f22","stroke-width":13,fill:"none"}),We("path",{d:s,stroke:np[e],"stroke-width":8,fill:"none"}),We("text",{x:24,y:n+7,"text-anchor":"middle",class:"wnum"},String(t+1)),We("text",{x:238,y:n+7,class:"wname"},ip(e))]})),files:({people:i})=>A("div",{class:"files"},i.map(e=>A("div",null,A("b",null,ot(e.name)),A("dl",null,e.facts.map(([t,n])=>[A("dt",null,ot(t)),A("dd",null,ot(n))]))))),faces:({faces:i})=>A("div",{class:"mugs"},i.map(Hv)),maze:Vv,wave:({h:i,p:e})=>lu(i,e),clock:({m:i})=>A("div",{class:"photo"},cu(i)),punch:({holes:i})=>A("table",{class:"board punch"},A("tr",null,A("th"),[1,2,3,4].map(e=>A("th",null,String(e)))),[0,1,2,3].map(e=>A("tr",null,A("th",null,"ABCD"[e]),[0,1,2,3].map(t=>A("td",{class:i.includes(e*4+t)?"hole":""})))))};function nc(i){let e=i.art?Xv[i.art.k](i.art):Wv(i.lines);return A("div",{class:"sheet","data-art":i.art?.k||"lines"},i.head&&i.art?.k!=="board"?A("p",{class:"sheethead"},ot(i.head)):null,e,i.art?A("p",{class:"sr"},ot(i.body)):null)}function sp(i){let e=A("canvas",{width:960,height:420,class:"scramble","aria-hidden":"true"}),t=e.getContext("2d");t.fillStyle="#dbe5d5",t.fillRect(0,0,960,420),t.globalCompositeOperation="multiply";let n="\u25B3\u25A1\u25CB\u25C7\u2606\u271A\u263EABCDEFGHKMNRSTXZ0123456789\u53E3\u65E5\u76EE\u7530\u4E2D\u56DE\u4E95\u4E94\u738B",s=[["#ff8d80",210],["#7fdcea",210],["#ffd97a",140],[i,150]];for(let[r,a]of s){t.fillStyle=r;for(let o=0;o<a;o++)t.save(),t.translate(Math.random()*960,30+Math.floor(Math.random()*7)*60+Math.random()*12),t.rotate((Math.random()-.5)*.5),t.font=`700 ${34+Math.random()*26}px system-ui, sans-serif`,t.fillText(n[Math.floor(Math.random()*n.length)],-20,14),t.restore()}return e}var li=()=>ct.play("dial");function rp({kind:i,length:e}){let t=Array(e).fill(""),n=0,s=A("div",{class:"cells"}),r=()=>s.replaceChildren(...t.map((u,d)=>A("button",{class:"cell",type:"button","aria-current":d===n?"true":null,onclick:()=>{n=d,r()}},u||" "))),a=u=>{li(),t[n]=u,n=Math.min(e-1,n+1),r()},o=()=>{li(),t[n]||(n=Math.max(0,n-1)),t[n]="",r()},l=i==="digits"?[..."1234567890"]:[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];r();let c=i==="digits"?/^[0-9]$/:/^[a-z]$/i;return{el:A("div",null,s,A("div",{class:`keys ${i}`},l.map(u=>A("button",{type:"button",onclick:()=>a(u)},u)),A("button",{type:"button",class:"del","aria-label":H("erase"),onclick:o},"\u232B"))),read:()=>t.join(""),full:()=>t.every(Boolean),key(u){if(c.test(u.key)&&!u.ctrlKey&&!u.metaKey)a(u.key.toUpperCase());else if(u.key==="Backspace")o();else if(u.key==="ArrowLeft")n=Math.max(0,n-1),r();else if(u.key==="ArrowRight")n=Math.min(e-1,n+1),r();else return!1;return!0}}}function qv(){let i=[0,0,0,0,0];return{el:A("div",{class:"switches"},i.map((e,t)=>A("button",{type:"button",class:"switch","aria-pressed":"false",onclick:n=>{li(),i[t]^=1,n.currentTarget.setAttribute("aria-pressed",String(!!i[t]))}},A("i"),A("b",null,"ABCDE"[t])))),read:()=>i.join(""),full:()=>i.some(Boolean)}}function $v({items:i}){let e=[],t=A("ol",{class:"slots"}),n=A("div",{class:"row wrap"}),s=()=>{t.replaceChildren(...i.map((r,a)=>A("li",null,e[a]?A("button",{type:"button",onclick:()=>{li(),e.splice(a,1),s()}},ot(e[a])):A("span",null," ")))),n.replaceChildren(...i.filter(r=>!e.includes(r)).map(r=>A("button",{type:"button",onclick:()=>{li(),e.push(r),s()}},ot(r))))};return s(),{el:A("div",null,A("p",{class:"small"},H("tapOrder")),t,n),read:()=>e.map(r=>r.id).join(","),full:()=>e.length===i.length}}function Yv({options:i,look:e}){let t="",n=A("div",{class:`choices ${e||""}`},i.map((s,r)=>A("button",{type:"button","aria-pressed":"false",onclick:a=>{li(),t=s.id,[...n.children].forEach(o=>o.setAttribute("aria-pressed",String(o===a.currentTarget)))}},e==="wires"?[A("span",{class:"wire",style:`--bend:${r%2?1:-1}`}),A("b",null,ot(s))]:e==="numbers"?A("b",null,s.id):ot(s))));return{el:n,read:()=>t,full:()=>!!t}}function ic(i,e,t){return A("div",{class:"stepper"},A("span",null,i),A("button",{type:"button","aria-label":`${i} \u2212`,onclick:()=>{li(),t(-1)}},"\u2212"),A("button",{type:"button","aria-label":`${i} +`,onclick:()=>{li(),t(1)}},"+"))}function Zv(){let i=[{h:1,p:1},{h:1,p:1}],e=(n,s)=>Math.max(1,Math.min(s,n));return{el:A("div",{class:"tuner"},i.map((n,s)=>{let r=A("div"),a=()=>r.replaceChildren(lu(n.h,n.p));return a(),A("div",null,A("h3",null,H("channel",{n:"AB"[s]})),r,ic(H("peakHeight"),()=>n.h,o=>{n.h=e(n.h+o,4),a()}),ic(H("peakCount"),()=>n.p,o=>{n.p=e(n.p+o,6),a()}))})),read:()=>i.map(n=>`${n.h}${n.p}`).join(""),full:()=>!0}}function Jv(){let i=0,e=A("div",{class:"clockset"}),t=()=>e.replaceChildren(cu(i),A("output",null,`${Math.floor(i/60)||12}:${String(i%60).padStart(2,"0")}`)),n=s=>{i=(i+s+720)%720,t()};return t(),{el:A("div",null,e,ic(H("hourHand"),null,s=>n(s*60)),ic(H("minuteHand"),null,s=>n(s*5))),read:()=>String(i),full:()=>!0}}function Kv(){let i=Array(16).fill(0),e=t=>A("td",null,A("button",{type:"button","aria-pressed":"false","aria-label":"ABCD"[Math.floor(t/4)]+(t%4+1),onclick:n=>{li(),i[t]^=1,n.currentTarget.setAttribute("aria-pressed",String(!!i[t]))}}));return{el:A("table",{class:"board punch input"},A("tr",null,A("th"),[1,2,3,4].map(t=>A("th",null,String(t)))),[0,1,2,3].map(t=>A("tr",null,A("th",null,"ABCD"[t]),[0,1,2,3].map(n=>e(t*4+n))))),read:()=>i.join(""),full:()=>i.some(Boolean)}}function jv({size:i,start:e,exit:t}){let n="",r={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]},a=()=>{let h=[e];for(let f of n)h.push([h.at(-1)[0]+r[f][0],h.at(-1)[1]+r[f][1]]);return h},o=([h,f])=>`${26+f*50+25} ${26+h*50+25}`,l=A("div");function c(){let h=[];for(let m=0;m<i;m++){for(let p=0;p<i;p++)h.push(We("rect",{x:26+p*50,y:26+m*50,width:50,height:50,class:"cell"}));h.push(We("text",{x:13,y:26+m*50+31,"text-anchor":"middle",class:"hour"},"ABCDE"[m]),We("text",{x:26+m*50+25,y:19,"text-anchor":"middle",class:"hour"},String(m+1)))}let f=a(),[g,x]=t;l.replaceChildren(We("svg",{viewBox:`0 0 ${i*50+36} ${i*50+36}`,class:"maze input"},h,We("rect",{x:26+x*50+7,y:26+g*50+7,width:36,height:36,class:"exit"}),We("text",{x:26+x*50+25,y:26+g*50+31,"text-anchor":"middle",class:"exitlabel"},"EXIT"),We("path",{d:`M${f.map(o).join("L")}`,class:"trail"}),We("circle",{cx:o(e).split(" ")[0],cy:o(e).split(" ")[1],r:6,class:"pin"}),We("circle",{cx:o(f.at(-1)).split(" ")[0],cy:o(f.at(-1)).split(" ")[1],r:12,class:"token"})))}let u=h=>{let[f,g]=a().at(-1),x=[f+r[h][0],g+r[h][1]];x[0]<0||x[1]<0||x[0]>=i||x[1]>=i||n.length>=40||(li(),n={U:"D",D:"U",L:"R",R:"L"}[n.at(-1)]===h?n.slice(0,-1):n+h,c())};c();let d=(h,f,g)=>A("button",{type:"button",class:`go-${h}`,"aria-label":g,onclick:()=>u(h)},f);return{el:A("div",null,l,A("div",{class:"pad"},d("U","\u25B2","up"),d("L","\u25C0","left"),d("R","\u25B6","right"),d("D","\u25BC","down"))),read:()=>n,full:()=>a().at(-1).join()===t.join(),key(h){let f={ArrowUp:"U",ArrowDown:"D",ArrowLeft:"L",ArrowRight:"R",w:"U",s:"D",a:"L",d:"R"}[h.key];return f?(u(f),!0):!1}}}var Qv={digits:rp,letters:rp,switches:qv,order:$v,choice:Yv,wave:Zv,clock:Jv,punch:Kv,maze:jv},sc=i=>Qv[i.kind](i);var ey=["fuck","fucking","fucker","fuk","shit","bitch","cunt","dick","cock","pussy","whore","slut","bastard","asshole","wanker","twat","nigger","nigga","faggot","fag","retard","rape","rapist","porn","nazi","kys"],ty=["\u50BB\u903C","\u50BB\u5C44","\u715E\u7B14","\u64CD\u4F60","\u8349\u4F60\u5988","\u4F60\u5988\u7684","\u4ED6\u5988\u7684","\u5988\u903C","\u9E21\u5DF4","\u5A4A\u5B50","\u8D31\u4EBA","\u5F3A\u5978","\u53BB\u6B7B","\u6B7B\u5168\u5BB6","\u72D7\u5A18\u517B","\u738B\u516B\u86CB","\u6742\u79CD","\u652F\u90A3"],ny=i=>[...i].join("[\\s._*-]*"),iy=new RegExp(`(?<![a-z])(?:${ey.map(ny).join("|")})(?:s|ed|er)?(?![a-z])`,"gi"),sy=new RegExp(ty.join("|"),"g"),wi=i=>String(i).replace(iy,e=>"*".repeat(e.length)).replace(sy,e=>"*".repeat(e.length));var ry=3,ay=["desk","screen","case"],oy=[[-2.6,3.4],[2.6,3.5],[0,-2.6],[-2.4,-3.6],[3,.2]],dr=i=>Object.values(i||{});function ly(i,e){let t=yn(i.meta.levelId);if(t.untimed)return 1/0;let n=i.meta.endedAt||e;return Sr(t)+(i.meta.bonus||0)-(n-i.meta.startedAt)/1e3-dr(i.wrong).length*Ou}var fr=i=>{let e=Math.max(0,Math.ceil(i));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function ap(i,e){let{room:t,uid:n,practice:s,voice:r,actingHost:a,onVoice:o}=e,l=e.state,{levelId:c,seed:u}=l.meta,d=yn(c),{theme:h}=d.line,f=d.id==="tutorial",g=bi(),x=Ye.touch,m=Array.from(l.meta.roster),p=s?ry:Math.max(2,m.length),y=Gu(c,u,p),E=Math.max(0,m.indexOf(n)),b=Ye.storage.get("echo-view")||"3d";f&&(b="3d");let R=null,T=0,_=t.now(),w=new Set(Object.keys(l.chat||{})),N=new Set(Object.keys(l.pings||{})),I=dr(l.wrong).length,B=()=>{let v=0;for(;l.solved?.[v];)v++;return v},k=v=>l.players?.[v],P=v=>wi(k(v)?.name||"?"),z=v=>Ea[v%Ea.length],J=v=>z(Math.max(0,m.indexOf(v)));function Z(v,L){let V=(v+L)%p;if(s)return V;for(let te=0;te<p;te++){let se=(V+te)%p;if(k(m[se])?.online)return se}return V}let j=y.flatMap((v,L)=>[{id:`lock-${L}`,kind:"lock",room:L,puzzle:L},...v.fragments.map((V,te)=>({id:`doc-${L}-${te}`,kind:"doc",room:L,puzzle:L,frag:te,spot:te,label:String(te+1),look:ay[(L+te)%3]}))]),ue=ci(`echo:${c}:${u}`),re=d.memo?{id:"echo",kind:"echo",room:ue.int(y.length),at:ue.pick(oy),slot:ue.int(p)}:null,le=!1;re&&j.push(re);let be=A("div",{class:"stage"}),Ee=A("div",{class:"tint"}),je=A("div",{class:"hud"}),oe=A("div",{class:"timer",role:"timer"}),me=A("div",{class:"coach",hidden:!0}),Re=A("button",{class:"prompt",hidden:!0,onclick:()=>Qe(_e.nearest())}),Pe=A("i"),Me=A("div",{class:"stick",hidden:!x},Pe),Xe=A("div",{class:"overlay",hidden:!0,onpointerdown:v=>v.target===Xe&&tt()});i.replaceChildren(A("div",{class:`game ${x?"touch":""}`,style:`--lens:${z(E)}`},be,Ee,je,oe,me,Re,Me,Xe));let wt=i.firstChild,_e;try{_e=Zl(be,{theme:h,rooms:y.length,objects:j,touch:x,quality:g.quality,sensitivity:g.sensitivity,calm:g.calm,onTap:v=>Qe(v),onStep:()=>ct.play("step",h.kit)})}catch(v){return console.error(v),i.replaceChildren(A("main",{class:"page"},A("p",{class:"notice"},H("noWebgl")),A("button",{onclick:e.onLeave},H("home")))),{update(){},redraw(){},dispose(){}}}_e.pose.x=s?0:(E%3-1)*1.2,_e.pose.z=3.4-Math.floor(E/3),_e.setMode(b),_e.setSelf(P(n),z(E)),ct.music(h.music),Ye.play();function tt(){R&&(R.el.remove(),R=null,Xe.hidden=!0,_e.setEnabled(!0))}function rt(v,L,{refresh:V,key:te,wide:se,aside:ae}={}){R?.el.remove();let ge=A("section",{class:`panel ${se?"wide":""}`,role:"dialog","aria-label":v,tabindex:"-1"},A("header",null,A("h2",null,v),A("button",{class:"x","aria-label":H("close"),onclick:()=>{ct.play("click"),tt()}},"\u2715")),A("div",{class:"panelbody"},L,ae||null));Xe.append(ge),Xe.hidden=!1,_e.setEnabled(!1),R={el:ge,refresh:V,key:te},V?.(),ge.focus({preventScroll:!0})}function Qe(v){let L=j.find(V=>V.id===v);L&&(L.kind==="doc"?_t(L):L.kind==="echo"?Tt():it(L.puzzle))}function Tt(){if(le)return;le=!0,_e.setShown("echo",!1),ct.play("echo"),t.update({echo:n});let v=su(c);rt(H("echoFound"),A("div",{class:"memo"},A("blockquote",null,ot(d.memo)),A("p",{class:"small"},H("echoSaved")))),e.onAwards(v)}function _t(v){let L=y[v.puzzle].fragments[v.frag],V=Z(v.puzzle,v.frag);if(V===E)return ct.play("paper"),Ae.read.add(v.id),rt(ot(L.title),A("div",{class:"reveal",style:`--lens:${z(E)}`},nc(L)));ct.play("paper"),Ae.blocked=!0;let te=A("div",{class:"blocked"},sp(z(V)),A("p",null,A("span",{class:"lensdot",style:`background:${z(V)}`}),s?H("lockedSolo"):H("lockedClue",{name:P(m[V])})),s?A("button",{class:"primary",style:`--go:${z(V)}`,onclick:()=>{xe(V),_t(v)}},H("useLens",{n:V+1})):null);return rt(H("clue"),te)}function Ut(v){let L=Object.entries(l.notes||{});return L.length?L.map(([V,te])=>A("li",null,s?null:A("b",{style:`color:${J(te.by)}`},P(te.by)),A("span",null,wi(te.text)),v?A("button",{class:"x","aria-label":H("erase"),onclick:()=>t.update({[`notes/${V}`]:null})},"\u2715"):null)):[A("li",{class:"muted"},H("emptyNotes"))]}function it(v){let L=y[v];if(l.solved?.[v])return rt(ot(L.title),A("p",null,H("solvedAlready")));if(v>B())return;let V=sc(L.input),te=A("button",{class:"primary big",onclick:se},H("submit"));function se(){if(!V.full()||l.solved?.[v]||l.meta.status!=="playing")return;if(t.now()<T)return Dt(H("wait"));let ce=V.read();if(L.check?L.check(ce):ce===L.answer){tt();let Fe={[`solved/${v}`]:{by:n,at:t.now()}};v===y.length-1&&Object.assign(Fe,{"meta/status":"won","meta/endedAt":t.now()}),t.update(Fe)}else{T=t.now()+(f?1e3:4e3);let Fe=R.el;Fe.classList.remove("shake"),requestAnimationFrame(()=>Fe.classList.add("shake")),t.push("wrong",{by:n,puzzle:v,at:t.now()})}}let ae=A("ul",{class:"list"}),ge=dr(l.notes).length?A("aside",{class:"locknotes"},A("h3",null,H("notebook")),ae):null;rt(ot(L.title),A("div",{class:"lock"},A("p",null,ot(L.lock)),V.el,te),{wide:!0,aside:ge,refresh:()=>ge&&ae.replaceChildren(...Ut(!1)),key:ce=>ce.key==="Enter"?document.activeElement?.tagName!=="BUTTON"?(se(),!0):!1:V.key?.(ce)||!1}),R.lock=v}function Ie(){ct.play("paper");let v=A("ul",{class:"list"}),L=A("input",{maxlength:200,placeholder:s?"":H("notePh"),"aria-label":H("notebook")}),V=te=>{te.preventDefault();let se=L.value.trim();se&&(L.value="",t.push("notes",{by:n,text:wi(se),at:t.now()}))};rt(H("notebook"),A("div",null,v,A("form",{class:"row",onsubmit:V},L,A("button",{class:"primary"},H("add")))),{refresh:()=>v.replaceChildren(...Ut(!0))}),x||L.focus()}let he=v=>v.quick&&Jl[v.quick]?H(v.quick):Ye.settings.disableChat?"\u2026":wi(v.text||"");function Ve(){let v=A("ul",{class:"list chatlog"}),L=A("input",{maxlength:200,placeholder:H("typeMsg"),"aria-label":H("chat")}),V=ae=>{ae.preventDefault();let ge=L.value.trim();ge&&(L.value="",t.push("chat",{by:n,text:wi(ge),at:t.now()}))},te=A("div",{class:"row wrap"},Object.keys(Jl).map(ae=>A("button",{class:"chip",onclick:()=>t.push("chat",{by:n,quick:ae,at:t.now()})},H(ae)))),se=Ye.settings.disableChat?A("p",{class:"small"},H("chatOff")):A("form",{class:"row",onsubmit:V},L,A("button",{class:"primary"},H("send")));rt(H("chat"),A("div",null,v,te,se),{refresh:()=>{v.replaceChildren(...dr(l.chat).slice(-50).map(ae=>A("li",null,A("b",{style:`color:${J(ae.by)}`},P(ae.by)),A("span",null,he(ae))))),v.scrollTop=v.scrollHeight}}),x||L.focus()}function ye(){let v=Math.min(B(),y.length-1),L=A("div",{class:"hintbox"}),V="";rt(H("hints"),L,{refresh:()=>{let te=l.solved?.[v-1]?.at||l.meta.startedAt,se=(t.now()-te)/1e3,ae=dr(l.wrong).filter(Fe=>Fe.puzzle===v).length,ge=[];for(let Fe=0;Fe<3;Fe++){if(l.hints?.[v]?.[Fe]){ge.push(["shown",Fe]);continue}let Ue=f?0:Bu*(Fe+1);ge.push(se>=Ue||ae>Fe?["ready",Fe]:["wait",Fe,Math.ceil(Ue-se)]);break}let ce=JSON.stringify(ge);ce!==V&&(V=ce,L.replaceChildren(A("h3",null,ot(y[v].title)),...ge.map(([Fe,Ue,Se])=>Fe==="shown"?A("p",{class:"hint"},ot(y[v].hints[Ue])):Fe==="wait"?A("p",{class:"small"},H("hintWait",{s:Se})):A("button",{class:"primary",onclick:()=>{ct.play("hint"),t.update({[`hints/${v}/${Ue}`]:!0})}},H("askHint",{n:Ue+1}))),A("p",{class:"small"},H("hintCost"))))}})}function qe(){rt(H("leave"),A("div",{class:"stack"},A("p",null,H("leaveSure")),A("div",{class:"row"},A("button",{class:"primary",onclick:tt},H("stay")),A("button",{onclick:e.onLeave},H("leave")))))}function D(){let{x:v,z:L,yaw:V}=_e.pose,te=b==="3d"?1.5:0;t.push("pings",{by:n,x:v-Math.sin(V)*te,z:L-Math.cos(V)*te,at:t.now()})}function Ne(){b=b==="3d"?"2d":"3d",Ye.storage.set("echo-view",b),_e.setMode(b),de()}function xe(v){!s||v===E||v>=p||(E=v,Ae.lens=!0,ct.play("lens"),wt.style.setProperty("--lens",z(E)),Ee.classList.remove("swap"),requestAnimationFrame(()=>Ee.classList.add("swap")),_e.setSelf(P(n),z(E)),de(),$())}function de(){let v=Math.min(B()+1,y.length),L=s?null:A("ul",{class:"team"},m.map((ae,ge)=>A("li",{class:k(ae)?.online?"":"off"},A("span",{class:"lensdot",style:`background:${z(ge)}`}),P(ae),ae===n?` (${H("you")})`:"",k(ae)?.voice&&k(ae)?.online?k(ae).muted?" \u{1F507}":" \u{1F3A4}":"",k(ae)?.online?"":`, ${H("offline")}`))),V=s?A("div",{class:"lenses",role:"group"},Array.from({length:p},(ae,ge)=>A("button",{class:"lensbtn",style:`--c:${z(ge)}`,"aria-pressed":String(ge===E),"aria-label":H("lens",{n:ge+1}),onclick:()=>xe(ge)},A("span",null,String(ge+1))))):null,te=(ae,ge,ce)=>A("button",{class:"tool",onclick:()=>{ct.play("click"),ce()}},ae,x?null:A("kbd",null,ge)),se=r.on?r.muted?H("unmute"):H("mute"):H("voiceOn");Kl(je,A("div",{class:"top"},A("div",{class:"casecard"},A("strong",null,ot(d.name)),A("span",null,H("lockOf",{n:v,total:y.length})),A("div",{class:"pips"},y.map((ae,ge)=>A("i",{class:l.solved?.[ge]?"done":""})))),A("div",{class:"right"},L,A("button",{class:"x","aria-label":H("settings"),onclick:e.onSettings},"\u2699"),A("button",{class:"x","aria-label":H("leave"),onclick:qe},"\u2715"))),x||f?null:A("p",{class:"help"},H(s?"helpSolo":"helpKeys").split("|").map(ae=>A("span",null,ae))),A("div",{class:"bottom"},V,A("nav",{class:"bar"},f?null:te(b==="3d"?H("view2d"):H("view3d"),"V",Ne),te(H("notebook"),"N",Ie),s?null:te(H("chat"),"T",Ve),te(H("hints"),"H",ye),s?null:te(H("ping"),"Q",D),s||!Ye.voice?null:A("button",{class:"tool",onclick:o},se))))}function $(){for(let v of j)v.kind==="doc"?_e.setMarker(v.id,z(Z(v.puzzle,v.frag))):v.kind==="echo"?(_e.setMarker(v.id,z(v.slot)),_e.setShown(v.id,!le&&(v.slot===E||!s&&!k(m[v.slot])?.online))):_e.setMarker(v.id,l.solved?.[v.puzzle]?"#38e08a":"#ff5a4a")}let Ae={n:f?1:0,read:new Set,lens:!1,blocked:!1};function Le(){if(!Ae.n)return;let{travelled:v,turned:L}=_e.activity;Ae.n===1&&v>1.2&&(L>.25||v>4)&&(Ae.n=2),Ae.n===2&&(Ae.read.size||Ae.blocked)&&(Ae.n=3),Ae.n===3&&Ae.read.size>=y[0].fragments.length&&(Ae.n=4),Ae.shown!==Ae.n&&(Ae.shown=Ae.n,me.hidden=!1,Kl(me,A("p",null,H(`tut${Ae.n}`)),Ae.n===1?A("p",{class:"small"},H(x?"tut1touch":"tut1keys")):null,A("button",{class:"link",onclick:e.onSkip},H("skip"))),me.classList.remove("pop"),requestAnimationFrame(()=>me.classList.add("pop")))}let ze=null,C=v=>{let L=Me.getBoundingClientRect(),V=(v.clientX-L.left-L.width/2)/(L.width/2),te=(v.clientY-L.top-L.height/2)/(L.height/2),se=Math.hypot(V,te);se>1&&(V/=se,te/=se),_e.stick.x=V,_e.stick.y=te,Pe.style.transform=`translate(${V*36}px, ${te*36}px)`},M=()=>{ze=null,_e.stick.x=_e.stick.y=0,Pe.style.transform=""};Me.addEventListener("pointerdown",v=>{ze=v.pointerId,Me.setPointerCapture(v.pointerId),C(v)}),Me.addEventListener("pointermove",v=>v.pointerId===ze&&C(v)),Me.addEventListener("pointerup",M),Me.addEventListener("pointercancel",M);let X=v=>{if(v.code==="Escape")return tt();if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName))return;if(R){R.key?.(v)?v.preventDefault():v.code==="KeyE"&&R.lock===void 0&&!v.repeat&&(v.preventDefault(),tt());return}if(v.repeat||v.ctrlKey||v.metaKey||v.altKey)return;let L={KeyE:()=>Qe(_e.nearest()),KeyV:f?null:Ne,KeyN:Ie,KeyT:s?null:Ve,KeyH:ye,KeyQ:s?null:D,Digit1:()=>xe(0),Digit2:()=>xe(1),Digit3:()=>xe(2)};L[v.code]&&(v.preventDefault(),L[v.code]())};window.addEventListener("keydown",X);let U="",F="",G=0,ne=setInterval(()=>{let v=ly(l,t.now());oe.hidden=v===1/0,v!==1/0&&(oe.textContent=fr(v),oe.classList.toggle("urgent",v<120),v<60&&v>0&&Math.ceil(v)!==G&&(G=Math.ceil(v),ct.play("heart")),v<=0&&l.meta.status==="playing"&&a()===n&&t.update({"meta/status":"lost","meta/endedAt":t.now()}));let L=R?null:_e.nearest(),V=L||"";if(V!==F&&(F=V,Re.hidden=!L,L)){let{kind:ce}=j.find(Fe=>Fe.id===L);Kl(Re,H(ce==="lock"?"operate":ce==="echo"?"listen":"interact"),x?null:A("kbd",null,"E"))}Le();let{x:te,z:se,yaw:ae}=_e.pose,ge=[Math.round(te*20)/20,Math.round(se*20)/20,Math.round(ae*20)/20];!s&&ge.join()!==U&&(U=ge.join(),t.update({[`players/${n}/pos`]:ge}))},120),ee=setInterval(()=>R?.refresh?.(),1e3),K="",pe=-1;function ve(v){l=v;let L=B();L!==pe&&(_e.setDoors(L,pe===-1),pe>=0&&L>pe&&(ct.play("unlock"),L<y.length&&ct.play("door",h.kit),_e.shake(.8),Dt(H("opened"),"good")),pe=L);let V=dr(l.wrong).length;V>I&&(ct.play("wrong"),_e.shake(1),Dt(H(f?"wrongFree":"wrong"),"bad")),I=V,re&&l.echo&&!le&&(le=!0,ct.play("echo"),Dt(`${H("echoFound")}. ${H("echoSaved")}`),e.onAwards(su(c))),$(),_e.setOthers(s?[]:m.filter(se=>se!==n&&k(se)?.online).map(se=>({id:se,name:P(se),color:J(se),pos:k(se).pos})));for(let[se,ae]of Object.entries(l.pings||{}))N.has(se)||(N.add(se),_e.ping(Number(ae.x),Number(ae.z),J(ae.by)),ct.play("ping"),ae.by!==n&&Dt(H("pinged",{name:P(ae.by)})));for(let[se,ae]of Object.entries(l.chat||{}))w.has(se)||(w.add(se),ae.by!==n&&ae.at>=_-5e3&&(ct.play("message"),Dt(`${P(ae.by)}: ${he(ae)}`)));R?.lock!==void 0&&l.solved?.[R.lock]&&tt(),R?.refresh?.();let te=JSON.stringify([L,m.map(se=>[k(se)?.online,k(se)?.voice,k(se)?.muted,k(se)?.name]),r?.on,r?.muted]);te!==K&&(K=te,de())}return ve(l),{world:_e,puzzles:y,update:ve,tune:()=>_e.tune(bi()),setPaused:v=>{R||_e.setEnabled(!v)},redraw:()=>{K="",ve(l)},dispose(){clearInterval(ne),clearInterval(ee),window.removeEventListener("keydown",X),_e.dispose(),Ye.pause()}}}var op="privacy.html";var oc=document.getElementById("app"),cy=document.getElementById("backdrop"),up=6,cp=2,uu="f287a3ecbe",ac=null,Nt=null,hu=!1,rc=null,Xt=(i,e,t="",n={})=>A("button",{class:t,...n,onclick:s=>{ct.play("click"),e(s)}},i),du=i=>A("span",{class:"stars",role:"img","aria-label":`${i}/3`},[1,2,3].map(e=>A("i",{class:e<=i?"on":""}))),dp=i=>i.forEach(e=>Dt(H("awardGot",{name:ot(e.name)}),"award"));function lc(i){if(rc?.theme!==i&&(rc?.world.dispose(),rc=null,!!i))try{let e=bi();rc={theme:i,world:Zl(cy,{theme:i,rooms:1,attract:!0,touch:Ye.touch,quality:Ye.touch?"low":e.quality,calm:e.calm})}}catch(e){console.warn(e)}}function gr(i,...e){oc.replaceChildren(A("main",{class:`page ${i}`},...e))}function pu(){let i=ds();return qn().find(e=>!i[e.id]&&Ba(e.id,i))||qn()[0]}function pr(){Ye.leaveRoom(),ct.music("menu");let i=ds(),e=hr(),t=!i.tutorial&&!e.solved,n=pu();lc(n.line.theme);let s=e.daily[gs()],r=nu(e),a=(l,c,u,d="")=>A("button",{class:`entry ${d}`,onclick:()=>{ct.play("click"),u()}},A("b",null,l),A("span",null,c)),o=[s?H("dailyDone"):H("dailyOpen"),r?H("streak",{n:r}):""].filter(Boolean).join(cr()==="zh"?"\uFF0C":", ");gr("home",A("div",{class:"masthead"},A("h1",{"data-text":H("title")},H("title")),A("p",null,H("tagline"))),A("nav",{class:"entries"},t?a(H("playFirst"),H("playFirstNote"),()=>fu("tutorial"),"lead"):a(H("solo"),ot(n.name),()=>fs({solo:!0}),"lead"),a(H("friends"),H("friendsNote"),()=>fp()),a(H("daily"),o,()=>fu(mc())),A("div",{class:"row small-entries"},Xt(H("archive"),hy,"quiet"),Xt(H("settings"),()=>mu(pr),"quiet"),Xt(cr()==="zh"?"English":"\u4E2D\u6587",()=>{jh(cr()==="zh"?"en":"zh"),pr()},"quiet"),Ye.desktop?Xt(H("quit"),()=>window.close(),"quiet"):null,null,A("a",{class:"quiet",href:op,target:"_blank",rel:"noopener"},H("privacy")))))}function fp(i=""){let e=Ye.storage.get("echo-name")||"",t=A("input",{maxlength:14,placeholder:H("nickname"),"aria-label":H("nickname"),value:e}),n=A("input",{maxlength:5,placeholder:H("codeHint"),"aria-label":H("codeHint"),class:"code",autocapitalize:"characters",autocomplete:"off",value:i}),s=()=>{let a=wi(t.value.trim());return a?(Ye.storage.set("echo-name",a),a):(Dt(H("needName"),"bad"),t.focus(),null)},r=()=>{let a=s();a&&fs({nick:a,code:n.value.trim().toUpperCase()})};gr("friends",Xt(H("back"),pr,"quiet backlink"),A("h1",{class:"title"},H("friends")),A("section",{class:"paper stack"},t,i?null:Xt(H("create"),()=>{let a=s();a&&fs({nick:a,create:!0})},"primary big"),i?null:A("p",{class:"small"},H("orJoin")),A("form",{class:"row",onsubmit:a=>{a.preventDefault(),r()}},n,A("button",{class:i?"primary":""},H("join")))),xr?null:A("p",{class:"notice"},H("localMode"))),(e?n:t).focus(),e||Ye.username().then(a=>{a&&!t.value&&(t.value=a.slice(0,14))})}function hy(){let i=hr(),e=ds(),t=Object.entries(e).filter(([r])=>r!=="tutorial").reduce((r,[,a])=>r+a,0),n=qn(),s=(r,a)=>A("div",null,A("dt",null,r),A("dd",null,String(a)));gr("archive",Xt(H("back"),pr,"quiet backlink"),A("h1",{class:"title"},H("archive")),A("dl",{class:"stats"},s(H("statSolved"),i.solved),s(H("statStars"),`${t}/${n.length*3}`),s(H("statLocks"),i.locks),s(H("statCoop"),i.coop)),A("h2",null,H("memos")),A("p",{class:"small"},H("memoHint")),A("ul",{class:"memos"},n.filter(r=>r.memo).map(r=>{let a=i.memos.includes(r.id);return A("li",{class:a?"got":""},A("b",null,ot(r.name)),A("p",null,a?ot(r.memo):H("memoMissing")))})),A("h2",null,`${H("awards")} ${i.awards.length}/${Ql.length}`),A("ul",{class:"awards"},Ql.map(r=>A("li",{class:i.awards.includes(r.id)?"got":""},A("i"),A("b",null,ot(r.name)),A("p",null,ot(r.how))))))}function mu(i){document.querySelector(".settings")?.remove();let e=bi(),t=c=>{Jf(c),ct.refresh(),Nt?.game?.tune()},n=(c,u,d,h)=>A("label",{class:"field"},A("span",null,c),A("input",{type:"range",min:d,max:h,step:.05,value:e[u],oninput:f=>t({[u]:Number(f.target.value)}),onchange:()=>ct.play("click")})),s=(c,u,d,h)=>A("div",{class:"field"},A("span",null,c),A("div",{class:"segments"},d.map(([f,g])=>A("button",{"aria-pressed":String(f===u),onclick:()=>{ct.play("click"),h(f),a()}},g)))),r=()=>{l.remove(),window.removeEventListener("keydown",o,!0),Nt?.game?.setPaused(!1),i?.()},a=()=>{window.removeEventListener("keydown",o,!0),mu(i)},o=c=>{c.code==="Escape"&&(c.stopPropagation(),r())},l=A("div",{class:"overlay settings",onpointerdown:c=>c.target===l&&r()},A("section",{class:"panel",role:"dialog","aria-label":H("settings")},A("header",null,A("h2",null,H("settings")),A("button",{class:"x","aria-label":H("close"),onclick:r},"\u2715")),A("div",{class:"panelbody stack"},s(H("setLang"),cr(),[["zh","\u4E2D\u6587"],["en","English"]],c=>jh(c)),n(H("setMusic"),"music",0,1),n(H("setSfx"),"sfx",0,1),n(H("setLook"),"sensitivity",.4,2),s(H("setQuality"),e.quality,[["auto",H("qAuto")],["low",H("qLow")],["medium",H("qMedium")],["high",H("qHigh")]],c=>t({quality:c})),s(H("setCalm"),e.calm,[[!1,H("off")],[!0,H("on")]],c=>t({calm:c})))));document.body.append(l),window.addEventListener("keydown",o,!0),Nt?.game?.setPaused(!0)}async function uy(){return ac||(ac=xr?await Lu(xr):dc()),ac}var cc=i=>Object.entries(i.players||{}).filter(([,e])=>e.name&&e.online).sort((e,t)=>e[1].joinedAt-t[1].joinedAt);function gu(i){let e=cc(i);return e.some(([t])=>t===i.meta.hostId)?i.meta.hostId:e[0]?.[0]}var fu=i=>fs({solo:!0,start:i});async function fs({nick:i,create:e,code:t,solo:n,start:s}){if(hu)return;if(Nt&&await mr(!0),!n&&!e&&!/^[A-Z2-9]{5}$/.test(t)){Dt(H("badCode"),"bad");return}hu=!0;let r=!n&&xr?Dt(H("connecting")):null;try{let a=n?dc():await uy(),{uid:o}=a,l,c=null;if(n||e){do t=vr(),l=a.room(t),c=await l.get();while(c);await l.update({meta:{v:cp,hostId:o,status:"lobby",levelId:pu().id,createdAt:l.now()}})}else{if(l=a.room(t),c=await l.get(),!c?.meta)return void Dt(H("noRoom",{code:t}),"bad");if(c.meta.v!==cp)return void Dt(H("oldRoom"),"bad");let d=!!c.players?.[o];if(c.meta.status==="playing"&&!Array.from(c.meta.roster||[]).includes(o))return void Dt(H("inGame"),"bad");if(!d&&cc(c).length>=up)return void Dt(H("roomFull"),"bad")}let u=c?.players?.[o]?.joinedAt||l.now();await l.update({[`players/${o}/name`]:i||"Agent",[`players/${o}/joinedAt`]:u,[`players/${o}/online`]:!0,[`players/${o}/left`]:null,[`players/${o}/voice`]:null,[`players/${o}/muted`]:null}),Nt={room:l,code:t,uid:o,practice:!!n,voice:Du(l,o),state:null,game:null,view:"",won:""},n||(!Ye.portal&&!Ye.desktop&&history.replaceState(null,"",`?room=${t}`),Ye.enterRoom(t,!0)),l.present(),s&&(Nt.state=await l.get(),await Ia(s)),l.watch(dy)}catch(a){console.error(a),ac=null,Dt(H("netError"),"bad")}finally{r?.remove(),hu=!1}}async function mr(i){let e=Nt;if(!e)return;Nt=null,e.game?.dispose(),e.voice.stop();let t=Object.entries(e.state?.players||{}).some(([n,s])=>n!==e.uid&&s.name&&!s.left);await e.room.leave(t?e.state.meta.status==="playing"?"offline":"player":"room").catch(console.warn),Ye.leaveRoom(),!Ye.portal&&!Ye.desktop&&history.replaceState(null,"",location.pathname),i!==!0&&pr()}async function pp(){let i=Nt;i.voice.on?i.voice.toggleMute():(await i.voice.start(),i.voice.listenOnly&&Dt(H("listenOnly"))),i.voice.sync(i.state),mp(),i.game?.redraw()}function dy(i){if(Nt){if(!i?.meta){Nt.state&&!Nt.practice&&(Dt(H("roomGone"),"bad"),mr());return}Nt.state=i,Nt.voice.sync(i),mp()}}function mp(){let i=Nt;if(!i?.state)return;let{state:e}=i,{status:t}=e.meta;if(t==="playing"){if(!yn(e.meta.levelId)){if(i.view==="missing")return;i.view="missing",gr("friends",A("p",{class:"notice"},H("steamOnly")),Xt(H("leave"),mr));return}let n=`play:${e.meta.seed}:${e.meta.startedAt}`;i.view!==n?(i.view=n,i.game?.dispose(),lc(null),Ye.enterRoom(i.code,!1),i.game=ap(oc,{room:i.room,uid:i.uid,practice:i.practice,voice:i.voice,state:e,actingHost:()=>gu(Nt.state),onVoice:pp,onLeave:mr,onAwards:dp,onSettings:()=>mu(()=>i.game?.redraw()),onSkip:()=>{iu({level:yn("tutorial"),stars:1,seconds:0,mistakes:0,hints:0,players:1,locks:0}),Ia("archive-1")}})):i.game.update(e);return}i.game?.dispose(),i.game=null,i.practice||Ye.enterRoom(i.code,!0),t==="won"||t==="lost"?py():fy()}async function Ia(i,{ad:e}={}){if(e&&await Ye.ad("midgame",{onStart:()=>ct.setAd(!0),onEnd:()=>ct.setAd(!1)}),!Nt)return;let{room:t,state:n}=Nt,s=yn(i),r=cc(n).slice(0,up).map(([o])=>o),a={solved:null,wrong:null,hints:null,notes:null,chat:null,pings:null,echo:null};for(let o of Object.keys(n.players||{}))a[`players/${o}/pos`]=null;a.meta={...n.meta,status:"playing",levelId:i,roster:r,seed:s.fixedSeed||vr(),startedAt:t.now(),endedAt:null,bonus:null},await t.update(a)}function fy(){let i=Nt,{state:e,uid:t,code:n}=i,s=cc(e),r=gu(e),a=r===t,o=!yn(e.meta.levelId),l=yn(e.meta.levelId)||qn()[0],c=JSON.stringify(["lobby",s.map(([E,b])=>[E,b.name,b.voice,b.muted]),r,e.meta.levelId,i.voice.on,i.voice.muted,cr()]);if(i.view===c)return;let u=oc.querySelector(".cases")?.scrollTop||0;i.view=c,ct.music("menu"),lc(l.line.theme);let d=ds(),h=hr(),f=i.practice||s.length>=2,g=E=>i.room.update({"meta/levelId":E}),x=async()=>{let E=Ye.inviteLink(n);try{await navigator.clipboard.writeText(E),Dt(H("copied"),"good")}catch{Dt(E)}},m=(E,b,R,T=!0)=>A("button",{class:"case","aria-pressed":String(E===l.id&&!o||E.length===6&&l.id.startsWith(E)),disabled:!a||!T,title:T?null:H("locked"),onclick:()=>{ct.play("paper"),g(E.length===6?`${E}-${vr()}`:E)}},A("span",null,b),R),p=Mr.map(E=>A("section",{class:"line",style:`--accent:#${E.theme.accent.toString(16).padStart(6,"0")}`},A("h2",null,ot(E.name)),A("p",null,ot(E.blurb)),E.levels.map(b=>{let R=Ba(b.id,d);return m(b.id,ot(b.name),R||!a?du(d[b.id]||0):A("span",{class:"locked"},H("locked")),R)})));p.push(A("section",{class:"line",style:"--accent:#aeb4e6"},A("h2",null,H("cold")),A("p",null,H("coldBlurb")),m(mc(),H("daily"),du(h.daily[gs()]||0)),[1,2,3].map(E=>m(`cold-${E}`,H(`cold${E}`),null))));let y=h.best[l.line.id==="cold"?"cold":l.id];gr("lobby",A("header",{class:"lobbyhead"},Xt(H(i.practice?"back":"leave"),mr,"quiet backlink"),i.practice?A("h1",{class:"title"},H("chooseLevel")):A("div",{class:"roomcode"},A("span",null,H("room")),A("strong",null,n),Xt(H("copy"),x,"primary"))),i.practice?null:A("section",{class:"teamcard"},A("b",null,H("players",{n:s.length})),A("ul",{class:"team"},s.map(([E,b],R)=>A("li",null,A("span",{class:"lensdot",style:`background:${Ea[R%6]}`}),wi(b.name),E===t?` (${H("you")})`:"",E===r?` ${H("host")}`:"",b.voice?b.muted?" \u{1F507}":" \u{1F3A4}":""))),Ye.voice?Xt(i.voice.on?i.voice.muted?H("unmute"):H("mute"):H("voiceOn"),pp):null,f?null:A("p",{class:"small"},H("waitFriends"))),A("div",{class:"desk"},A("div",{class:"cases"},a?null:A("p",{class:"small"},H("hostPicks")),p),o&&!a?A("aside",{class:"folder"},A("p",null,H("steamOnly"))):A("aside",{class:"folder"},A("h2",null,ot(l.name)),A("p",null,ot(l.intro)),A("dl",null,A("dt",null,H("limit")),A("dd",null,fr(Sr(l))),y?[A("dt",null,H("best")),A("dd",null,fr(y))]:null),a?Xt(f?H("start"):H("needTwo"),()=>Ia(l.id),"primary big",{disabled:!f||!Ba(l.id,d)}):null))),oc.querySelector(".cases").scrollTop=u}function py(){let i=Nt,{state:e,uid:t}=i,n=e.meta.status==="won",s=yn(e.meta.levelId),r=gu(e)===t,a=JSON.stringify(["results",e.meta.seed,e.meta.startedAt,r]);if(i.view===a)return;i.view=a;let o=Object.keys(e.wrong||{}).length,l=Object.values(e.hints||{}).reduce((E,b)=>E+Object.values(b||{}).filter(Boolean).length,0),c=(e.meta.endedAt-e.meta.startedAt)/1e3,u=Sr(s)/2,d=n?1+(l===0?1:0)+(o<=1&&c<=u?1:0):0,h=`${e.meta.seed}:${e.meta.startedAt}`;if(n&&i.won!==h){i.won=h;let E=iu({level:s,stars:d,seconds:Math.round(c),mistakes:o,hints:l,players:i.practice?1:e.meta.roster.length,locks:s.puzzles.length});setTimeout(()=>dp(E),1400),d===3&&Ye.celebrate()}ct.music("menu"),ct.play(n?"win":"lose"),n&&setTimeout(()=>ct.play("stamp"),350),lc(s.line.theme);let f=s.id==="tutorial",g=f?yn("archive-1"):s.line.levels[s.line.levels.findIndex(E=>E.id===s.id)+1],x=s.line.id==="daily",m=E=>Ia(E,{ad:!0}),p=async()=>{let E=H("shareText",{date:s.id.slice(6),stars:"\u2605".repeat(d)+"\u2606".repeat(3-d),time:fr(c)});try{await navigator.clipboard.writeText(E),Dt(H("copied"),"good")}catch{Dt(E)}},y=async()=>{let E=await Ye.ad("rewarded",{onStart:()=>ct.setAd(!0),onEnd:()=>ct.setAd(!1)});if(!Nt)return;if(!E){Dt(H("adFailed"),"bad");return}let b=i.room.now();await i.room.update({"meta/status":"playing","meta/startedAt":e.meta.startedAt+(b-e.meta.endedAt),"meta/endedAt":null,"meta/bonus":(e.meta.bonus||0)+300})};gr("results",A("section",{class:`folder report ${n?"won":"lost"}`},A("p",{class:"casename"},ot(s.name)),A("h1",{class:"stamp"},H(n?"won":"lost")),n&&!f?du(d):null,A("p",{class:"story"},n?ot(s.outro):H("lostNote")),f?null:A("dl",null,A("dt",null,H("time")),A("dd",null,fr(c)),A("dt",null,H("mistakes")),A("dd",null,String(o)),A("dt",null,H("hintsUsed")),A("dd",null,String(l))),n&&d<3&&!f?A("p",{class:"small"},H("starRule")):null,A("div",{class:"actions"},r?[n&&g?Xt(H("next"),()=>Ia(g.id,{ad:!f}),"primary big"):null,n&&x?Xt(H("shareDaily"),p,"primary big"):null,n&&s.line.id==="cold"?Xt(H("another"),()=>m(`cold-${s.id[5]}-${vr()}`),"primary big"):null,n?null:Xt(H("retry"),()=>m(s.id),"primary big"),!n&&i.practice&&Ye.rewardedAds?Xt(`\u25B6 ${H("moreTime")}`,y,"primary big"):null,n&&!f?Xt(H("again"),()=>m(s.id)):null,Xt(H("toLobby"),()=>i.room.update({"meta/status":"lobby","meta/levelId":n&&g?g.id:x?pu().id:s.id}))]:A("p",{class:"small"},H("waitHost")),Xt(i.practice?H("home"):H("leave"),mr,"quiet"))))}async function hp(){if(!(Ye.portal||Ye.desktop||uu==="dev"||Nt))try{let{build:i}=await(await fetch("version.json",{cache:"no-store"})).json();i!==uu&&!Nt&&sessionStorage.getItem("echo-reloaded")!==i&&(sessionStorage.setItem("echo-reloaded",i),location.reload())}catch{}}async function my(){await Cu(),Zf(),Ye.touch&&document.documentElement.classList.add("touch");let i=async()=>Ye.storage.get("echo-name")||(await Ye.username())?.slice(0,14)||`Agent${100+Math.floor(Math.random()*900)}`,e=String(Ye.invitedRoom()).toUpperCase();Ye.onInvite(async t=>fs({nick:await i(),code:String(t).toUpperCase()})),pr(),Ye.portal&&e?fs({nick:await i(),code:e}):Ye.instantMultiplayer?fs({nick:await i(),create:!0}):e&&fp(e),Ye.loaded(),hp(),document.addEventListener("visibilitychange",()=>{document.hidden||hp()})}var gy={get session(){return Nt},startSolo:fu,SPOTS:Kh,centreZ:oi,getLevel:yn,THEMES:$i,GENERATORS:fc,generate:Oa,documentView:nc,lockView:sc,allLevels:qn};uu==="test"&&(window.__game=gy);my();
/*! For license information please see app-IHAD6NRE.js.LEGAL.txt */
