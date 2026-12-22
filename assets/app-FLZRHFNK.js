import{a as Np}from"./chunk-WOT6VMZA.js";var Uu="privacy.html";var Ar="web",Fu=!1,Sc=Ar==="crazygames",pt=null,Xa={muteAudio:!1,disableChat:!1},Ou=new Set,Wa=!1,yn=(i,e)=>{try{let t=i();return t?.catch&&t.catch(()=>{}),t}catch(t){return console.warn("platform:",t),e}};async function Bu(){if(bc&&Up(),!(!Sc||!window.CrazyGames?.SDK))try{await Promise.race([window.CrazyGames.SDK.init(),new Promise((i,e)=>setTimeout(()=>e(new Error("SDK init timed out")),6e3))]),pt=window.CrazyGames.SDK,Object.assign(Xa,pt.game.settings),pt.game.addSettingsChangeListener(i=>{Object.assign(Xa,i),Ou.forEach(e=>e(Xa))})}catch(i){pt=null,console.warn("CrazyGames SDK unavailable:",i)}}var ku=Ar==="web"&&!""&&new URLSearchParams(location.search).get("ads")==="test",bc=Ar==="web"&&(!!""||ku);function Up(){window.adsbygoogle=window.adsbygoogle||[],window.adsbygoogle.push({preloadAdBreaks:"on",sound:"on"});let i=document.createElement("script");i.async=!0,i.crossOrigin="anonymous",ku&&(i.dataset.adbreakTest="on"),i.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${"ca-pub-123456789"}`,document.head.append(i)}function Fp({onStart:i,onEnd:e}){return new Promise(t=>{let n="waiting",s=!1,r=()=>{clearTimeout(a),n="over",t(s)},a=setTimeout(()=>n==="waiting"&&r(),8e3);window.adsbygoogle.push({type:"reward",name:"reward",beforeReward:o=>{n==="waiting"&&(n="showing",o())},beforeAd:()=>i?.(),afterAd:()=>e?.(),adDismissed:()=>{},adViewed:()=>{s=!0},adBreakDone:()=>n!=="over"&&r()})})}var Je={settings:Xa,onSettings:i=>Ou.add(i),voice:!Sc,portal:Sc,desktop:Ar==="steam",get language(){return(yn(()=>pt?.user.systemInfo?.locale)||navigator.language||"en").toLowerCase().startsWith("zh")?"zh":"en"},get touch(){let i=yn(()=>pt?.user.systemInfo?.device?.type);return i?i!=="desktop":matchMedia("(pointer: coarse)").matches},async username(){if(!pt)return null;try{return(await pt.user.getUser())?.username||null}catch{return null}},storage:{get:i=>yn(()=>pt?pt.data.getItem(i):localStorage.getItem(i),null),set:(i,e)=>yn(()=>pt?pt.data.setItem(i,e):localStorage.setItem(i,e))},loaded:()=>pt&&yn(()=>pt.game.loadingStop()),play(){pt&&!Wa&&(Wa=!0,yn(()=>pt.game.gameplayStart()))},pause(){pt&&Wa&&(Wa=!1,yn(()=>pt.game.gameplayStop()))},celebrate:()=>pt&&yn(()=>pt.game.happytime()),enterRoom:(i,e)=>pt&&yn(()=>pt.game.updateRoom({roomId:i,isJoinable:e,inviteParams:{room:i}})),leaveRoom:()=>pt&&yn(()=>pt.game.leftRoom()),inviteLink:i=>pt&&yn(()=>pt.game.inviteLink({room:i}))||(Ar==="steam"?i:`${location.origin}${location.pathname}?room=${i}`),invitedRoom:()=>pt&&yn(()=>pt.game.inviteParams?.room||pt.game.getInviteParam("room"))||new URLSearchParams(location.search).get("room")||"",onInvite:i=>pt&&yn(()=>pt.game.addJoinRoomListener(e=>e?.room&&i(e.room))),get instantMultiplayer(){return!!(pt&&yn(()=>pt.game.isInstantMultiplayer))},get rewardedAds(){return bc||!!(pt&&Fu)},ad(i,{onStart:e,onEnd:t}={}){return bc&&i==="rewarded"?Fp({onStart:e,onEnd:t}):!pt||!Fu?Promise.resolve(!1):new Promise(n=>{let s=!1,r=a=>{s&&t?.(),n(a)};yn(()=>pt.ad.requestAd(i,{adStarted:()=>{s=!0,e?.()},adFinished:()=>r(!0),adError:()=>r(!1)}),null)})}};var Rr={apiKey:"AIzaSyCVHQS52T1sJ_RlDVVlaw6AMfu5JKqIK98",authDomain:"echo-project-83dc6.firebaseapp.com",databaseURL:"https://echo-project-83dc6-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"echo-project-83dc6",storageBucket:"echo-project-83dc6.firebasestorage.app",messagingSenderId:"575257815662",appId:"1:575257815662:web:64e51db38bbda16c5e147f"};var zu=()=>Math.random().toString(36).slice(2,10);function Gu(i,e,t){let n=e.split("/"),s=i;for(let r of n.slice(0,-1))(typeof s[r]!="object"||s[r]===null)&&(s[r]={}),s=s[r];t===null?delete s[n.at(-1)]:s[n.at(-1)]=t}function Tc(){let i=sessionStorage.getItem("echo-uid");i||sessionStorage.setItem("echo-uid",i="p"+zu());let e=new BroadcastChannel("echo-rooms");for(let t of Object.keys(localStorage)){if(!t.startsWith("echo-room-"))continue;let n=JSON.parse(localStorage.getItem(t))?.meta?.createdAt||0;Date.now()-n>864e5&&localStorage.removeItem(t)}return{online:!1,uid:i,room(t){let n="echo-room-"+t,s=()=>JSON.parse(localStorage.getItem(n)||"null"),r=null,a=()=>r&&r(s()),o=d=>d.data===t&&a(),l=d=>{let h=s()||{};d(h),localStorage.setItem(n,JSON.stringify(h)),e.postMessage(t),queueMicrotask(a)},c={now:()=>Date.now(),get:async()=>s(),watch(d){r=d,e.addEventListener("message",o),queueMicrotask(a)},update:async d=>l(h=>Object.entries(d).forEach(([f,m])=>Gu(h,f,m))),async push(d,h){let f=Date.now().toString(36)+zu();return await c.update({[`${d}/${f}`]:h}),f},present(){window.addEventListener("pagehide",u),c.update({[`players/${i}/online`]:!0})},async leave(d){window.removeEventListener("pagehide",u),e.removeEventListener("message",o),r=null,d==="room"?(localStorage.removeItem(n),e.postMessage(t)):await c.update(d==="player"?{[`players/${i}`]:null}:{[`players/${i}/online`]:!1,[`players/${i}/left`]:!0})}},u=()=>l(d=>d.players?.[i]&&Gu(d,`players/${i}/online`,!1));return c}}}async function Hu(i){let[{initializeApp:e},t,n]=await Promise.all([import("./index.esm-C42ARO3Z.js"),import("./index.esm-3JNVNFOK.js"),import("./index.esm-HJTJ7ULA.js")]),s=e(i),r=t.getAuth(s);await t.signInAnonymously(r);let a=r.currentUser.uid,o=n.getDatabase(s),l=0;return n.onValue(n.ref(o,".info/serverTimeOffset"),c=>{l=c.val()||0}),{online:!0,uid:a,room(c){let u=n.ref(o,"rooms/"+c),d=n.ref(o,`rooms/${c}/players/${a}/online`),h=[],f={now:()=>Date.now()+l,get:async()=>(await n.get(u)).val(),watch(m){h.push(n.onValue(u,x=>m(x.val())))},update:m=>n.update(u,m),async push(m,x){let g=n.push(n.ref(o,`rooms/${c}/${m}`));return await n.set(g,x),g.key},present(){h.push(n.onValue(n.ref(o,".info/connected"),async m=>{m.val()&&(await n.onDisconnect(d).set(!1),await n.set(d,!0))}))},async leave(m){h.forEach(x=>x()),h=[],await n.onDisconnect(d).cancel(),m==="room"?await n.remove(u):m==="player"?await n.remove(n.ref(o,`rooms/${c}/players/${a}`)):await f.update({[`players/${a}/online`]:!1,[`players/${a}/left`]:!0})}};return f}}}function Cr(){let i="ABCDEFGHJKMNPQRSTUVWXYZ23456789";return Array.from({length:5},()=>i[Math.floor(Math.random()*i.length)]).join("")}var Op={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]}]};function Vu(i,e){let t=Math.random().toString(36).slice(2,10),n=new Map,s=new Set,r=null,a=!1,o=Promise.resolve(),l=(h,f,m,x)=>i.push(`signals/${h}`,{from:e,sid:t,toSid:f,type:m,data:JSON.stringify(x)});function c(h){let f=n.get(h);f&&(f.pc.close(),f.audio.remove(),n.delete(h))}function u(h,f){c(h);let m=new RTCPeerConnection(Op),x=document.createElement("audio");x.autoplay=!0,document.body.append(x);let g={pc:m,audio:x,remoteSid:f,waiting:[]};return n.set(h,g),m.onicecandidate=p=>p.candidate&&l(h,f,"ice",p.candidate.toJSON()),m.ontrack=p=>{x.srcObject=p.streams[0]||new MediaStream([p.track]),x.play().catch(()=>{})},r&&r.getTracks().forEach(p=>m.addTrack(p,r)),g}async function d(h){if(h.toSid!==t)return;let f=JSON.parse(h.data),m=n.get(h.from);(!m||m.remoteSid!==h.sid)&&(m=u(h.from,h.sid));let{pc:x}=m;if(h.type==="ice"){x.remoteDescription?await x.addIceCandidate(f):m.waiting.push(f);return}h.type==="offer"&&!r&&x.addTransceiver("audio",{direction:"recvonly"}),await x.setRemoteDescription(f);for(let g of m.waiting.splice(0))await x.addIceCandidate(g);h.type==="offer"&&(await x.setLocalDescription(await x.createAnswer()),l(h.from,h.sid,"answer",x.localDescription.toJSON()))}return{muted:!1,get on(){return a},get listenOnly(){return a&&!r},async start(){try{r=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}})}catch{r=null}a=!0,await i.update({[`signals/${e}`]:null,[`players/${e}/voice`]:t})},toggleMute(){this.muted=!this.muted,r?.getAudioTracks().forEach(h=>{h.enabled=!this.muted}),i.update({[`players/${e}/muted`]:this.muted})},sync(h){if(!a)return;let f=h.players||{};for(let[m,x]of n){let g=f[m];(!g||!g.online||g.voice!==x.remoteSid)&&c(m)}for(let[m,x]of Object.entries(f)){if(m===e||!x.online||!x.voice||n.has(m)||e>m)continue;let g=u(m,x.voice);r||g.pc.addTransceiver("audio",{direction:"recvonly"}),o=o.then(async()=>{await g.pc.setLocalDescription(await g.pc.createOffer({offerToReceiveAudio:!0})),await l(m,x.voice,"offer",g.pc.localDescription.toJSON())}).catch(console.warn)}for(let[m,x]of Object.entries(h.signals?.[e]||{}))s.has(m)||(s.add(m),o=o.then(()=>d(x)).catch(console.warn),i.update({[`signals/${e}/${m}`]:null}))},stop(){a=!1,[...n.keys()].forEach(c),r?.getTracks().forEach(h=>h.stop()),r=null}}}function gi(i){let e=2166136261;for(let a of String(i))e=Math.imul(e^a.charCodeAt(0),16777619);let t=e>>>0,n=()=>{t=t+1831565813>>>0;let a=Math.imul(t^t>>>15,t|1);return a^=a+Math.imul(a^a>>>7,a|61),((a^a>>>14)>>>0)/4294967296},s=a=>Math.floor(n()*a),r=a=>{let o=[...a];for(let l=o.length-1;l>0;l--){let c=s(l+1);[o[l],o[c]]=[o[c],o[l]]}return o};return{next:n,int:s,shuffle:r,pick:a=>a[s(a.length)],sample:(a,o)=>r(a).slice(0,o)}}var q=(i,e)=>({zh:i,en:e}),Bp=(i,e)=>q([e?.zh,...i.map(t=>t.zh)].filter(Boolean).join(`
`),[e?.en,...i.map(t=>t.en)].filter(Boolean).join(`
`)),Lt=(i,e,t,n)=>({title:i,head:t,lines:e,body:Bp(e,t),art:n});function Nn(i,e){let t=Math.max(1,Math.min(e,i.length)),n=Array.from({length:t},()=>[]);return i.forEach((s,r)=>n[r%t].push(s)),n}var $a=[{id:"red",e:"\u{1F534}",zh:"\u7EA2",en:"Red"},{id:"blue",e:"\u{1F535}",zh:"\u84DD",en:"Blue"},{id:"yellow",e:"\u{1F7E1}",zh:"\u9EC4",en:"Yellow"},{id:"green",e:"\u{1F7E2}",zh:"\u7EFF",en:"Green"},{id:"white",e:"\u26AA",zh:"\u767D",en:"White"},{id:"purple",e:"\u{1F7E3}",zh:"\u7D2B",en:"Purple"}],Wu=["\u25B2","\u25A0","\u25CF","\u25C6","\u2605","\u271A","\u263E","\u2660","\u2663","\u2600"];function kp(i,e,{length:t=4}){let n=i.sample(Wu,t+4),s=i.sample([0,1,2,3,4,5,6,7,8,9],n.length),r=i.sample(n,t),a=i.shuffle(n.map((o,l)=>({g:o,d:s[l]})));return{title:q("\u7B26\u53F7\u5BC6\u7801\u9501","Glyph Lock"),lock:q(`\u9501\u4E0A\u9700\u8981 ${t} \u4F4D\u6570\u5B57\u3002\u9644\u8FD1\u6CA1\u6709\u4EFB\u4F55\u8BF4\u660E\u3002`,`The lock takes ${t} digits. No instructions nearby.`),input:{kind:"digits",length:t},answer:r.map(o=>s[n.indexOf(o)]).join(""),fragments:[Lt(q("\u78E8\u635F\u7684\u94ED\u724C","Worn plate"),[q(r.join("  "),r.join("  "))],q("\u5F00\u9501\u987A\u5E8F\uFF0C\u4ECE\u5DE6\u5230\u53F3","Unlock sequence, left to right"),{k:"plate",items:r}),...Nn(a,Math.max(2,e-1)).map((o,l)=>Lt(q(`\u5BF9\u7167\u8868\u6B8B\u9875 ${l+1}`,`Key page ${l+1}`),o.map(c=>q(`${c.g}  =  ${c.d}`,`${c.g}  =  ${c.d}`)),q("\u7B26\u53F7\u4EE3\u8868\u7684\u6570\u5B57","What each symbol stands for"),{k:"table",rows:o.map(c=>[c.g,String(c.d)])}))],hints:[q("\u6BCF\u4E2A\u4EBA\u624B\u4E0A\u7684\u8D44\u6599\u4E0D\u4E00\u6837\uFF0C\u5148\u628A\u770B\u5230\u7684\u4E1C\u897F\u5168\u90E8\u5FF5\u51FA\u6765\u3002","Everyone holds different material. Read all of it out loud first."),q("\u4E00\u4E2A\u4EBA\u6709\u7B26\u53F7\u7684\u987A\u5E8F\uFF0C\u5176\u4ED6\u4EBA\u6709\u7B26\u53F7\u5BF9\u5E94\u7684\u6570\u5B57\u3002","Someone has a sequence of symbols; others know which digit each symbol means."),q("\u7167\u94ED\u724C\u7684\u987A\u5E8F\uFF0C\u4E00\u4E2A\u7B26\u53F7\u6362\u4E00\u4E2A\u6570\u5B57\u3002\u5BF9\u7167\u8868\u91CC\u6709\u7528\u4E0D\u5230\u7684\u7B26\u53F7\u3002","Follow the plate order, swapping each symbol for its digit. Some table entries are unused.")]}}function zp(i,e,{length:t=4}){let n=i.sample($a,t),s=i.shuffle(n),r=[i.int(10)];for(let o=1;o<t;o++)r.push(i.int(10));let a=n.map((o,l)=>{let c=l?r[l]-r[l-1]:r[0],u=l?{c:o.id,ref:n[l-1].id,d:c}:{c:o.id,v:c};if(l===0)return{row:u,l:q(`${o.e} ${o.zh} = ${r[0]}`,`${o.e} ${o.en} = ${r[0]}`)};let d=n[l-1],h=r[l]-r[l-1],f=h<0?"\u2212":"+";return{row:u,l:q(`${o.e} ${o.zh} = ${d.e} ${d.zh} ${f} ${Math.abs(h)}`,`${o.e} ${o.en} = ${d.e} ${d.en} ${f} ${Math.abs(h)}`)}});return{title:q("\u5F69\u8272\u6307\u793A\u9501","Colour Lock"),lock:q(`\u9501\u4E0A\u6709 ${t} \u4E2A\u6CA1\u6709\u6807\u8BB0\u7684\u8F6C\u8F6E\uFF0C\u6BCF\u4E2A 0\u20139\u3002`,`${t} unmarked dials, each 0\u20139.`),input:{kind:"digits",length:t},answer:s.map(o=>r[n.indexOf(o)]).join(""),fragments:[Lt(q("\u6307\u793A\u706F\u8BB0\u5F55","Lamp log"),[q(s.map(o=>o.e+o.zh).join(" \u2192 "),s.map(o=>o.e+" "+o.en).join(" \u2192 "))],q("\u8F6C\u8F6E\u4ECE\u5DE6\u5230\u53F3\u7684\u989C\u8272","Dial colours, left to right"),{k:"lamps",items:s.map(o=>o.id)}),...Nn(i.shuffle(a),Math.max(2,e-1)).map((o,l)=>Lt(q(`\u7EF4\u4FEE\u7B14\u8BB0 ${l+1}`,`Repair note ${l+1}`),o.map(c=>c.l),q("\u6BCF\u4E2A\u989C\u8272\u7684\u6570\u503C","The value of each colour"),{k:"colorfacts",rows:o.map(c=>c.row)}))],hints:[q("\u989C\u8272\u987A\u5E8F\u548C\u989C\u8272\u6570\u503C\u5728\u4E0D\u540C\u4EBA\u624B\u4E0A\u3002","The colour order and the colour values are held by different people."),q("\u5148\u627E\u76F4\u63A5\u5199\u660E\u6570\u5B57\u7684\u989C\u8272\uFF0C\u518D\u4E00\u4E2A\u63A5\u4E00\u4E2A\u63A8\u51FA\u5176\u4ED6\u989C\u8272\u3002","Start with the colour that has a plain number, then derive the others one by one."),q("\u7B97\u51FA\u6BCF\u4E2A\u989C\u8272\u540E\uFF0C\u6309\u6307\u793A\u706F\u8BB0\u5F55\u7684\u987A\u5E8F\u8F93\u5165\u3002","Once every colour has a value, enter them in the lamp-log order.")]}}var Gp=["ECHO","ORBIT","ALIBI","VAULT","SIGNAL","WITNESS","MEMORY","ESCAPE","PRISM","LANTERN","MIRROR","COMET"],Hp=(i,e)=>[...i].map(t=>String.fromCharCode((t.charCodeAt(0)-65+e+26)%26+65)).join("");function Vp(i,e,{words:t=Gp}){let n=i.pick(t),s=1+i.int(6),r=2+i.int(7),a=Hp(n,s),o=[{t:q("\u52A0\u5BC6\u7535\u6587","Encrypted message"),l:q(`\u5BC6\u6587\uFF1A${a}
\uFF08\u6BCF\u4E2A\u5B57\u6BCD\u88AB\u5F80\u540E\u79FB\u4E86\u540C\u6837\u7684\u683C\u6570\uFF09`,`Cipher: ${a}
(every letter was moved forward by the same amount)`),art:{k:"tiles",text:a,note:q("\u6BCF\u4E2A\u5B57\u6BCD\u88AB\u5F80\u540E\u79FB\u4E86\u540C\u6837\u7684\u683C\u6570","Every letter was moved forward by the same number of steps")}},{t:q("\u6495\u4E0B\u7684\u534A\u9875 A","Torn half A"),l:q(`\u79FB\u52A8\u683C\u6570 = \u7532 \u2212 \u4E59
\u7532 = ${s+r}`,`Shift = X \u2212 Y
X = ${s+r}`),art:{k:"big",rows:[q("\u79FB\u52A8\u683C\u6570 = \u7532 \u2212 \u4E59","Shift = X \u2212 Y"),q(`\u7532 = ${s+r}`,`X = ${s+r}`)]}},{t:q("\u6495\u4E0B\u7684\u534A\u9875 B","Torn half B"),l:q(`\u4E59 = ${r}`,`Y = ${r}`),art:{k:"big",rows:[q(`\u4E59 = ${r}`,`Y = ${r}`)]}},{t:q("\u5B57\u6BCD\u8868","Alphabet strip"),l:q(`A B C D E F G H I J K L M
N O P Q R S T U V W X Y Z
\u89E3\u5BC6\u65F6\u628A\u5B57\u6BCD\u5F80\u524D\u79FB\u56DE\u53BB\uFF0CA \u524D\u9762\u662F Z\u3002`,`A B C D E F G H I J K L M
N O P Q R S T U V W X Y Z
To decode, move letters back. Before A comes Z.`),art:{k:"alphabet",note:q("\u89E3\u5BC6\u65F6\u628A\u5B57\u6BCD\u5F80\u524D\u79FB\u56DE\u53BB\u3002A \u7684\u524D\u9762\u662F Z\u3002","To decode, step letters back. Before A comes Z.")}}];return{title:q("\u5BC6\u8BED\u7EC8\u7AEF","Cipher Terminal"),lock:q(`\u7EC8\u7AEF\u8981\u6C42\u8F93\u5165 ${n.length} \u4E2A\u82F1\u6587\u5B57\u6BCD\u3002`,`The terminal wants a ${n.length}-letter word.`),input:{kind:"letters",length:n.length},answer:n,fragments:o.map(l=>({title:l.t,body:l.l,lines:[l.l],art:l.art})),hints:[q("\u6709\u4E00\u4EFD\u662F\u5BC6\u6587\uFF0C\u53E6\u5916\u51E0\u4EFD\u544A\u8BC9\u4F60\u600E\u4E48\u89E3\u3002","One document is the message; the others explain how to decode it."),q("\u5148\u7B97\u51FA\u79FB\u52A8\u683C\u6570\uFF0C\u9700\u8981\u4E24\u4E2A\u4EBA\u7684\u6570\u5B57\u3002","Work out the shift first. It takes numbers from two different people."),q("\u5BC6\u6587\u6BCF\u4E2A\u5B57\u6BCD\u6CBF\u5B57\u6BCD\u8868\u5F80\u524D\u9000\u76F8\u540C\u683C\u6570\u3002","Step every cipher letter back through the alphabet by the shift.")]}}function Xu(i){return i.length<=1?[i]:i.flatMap((e,t)=>Xu([...i.slice(0,t),...i.slice(t+1)]).map(n=>[e,...n]))}function Wp(i,e,{items:t,title:n,lock:s,head:r}){let a=i.shuffle(t),o=(f,m)=>f.indexOf(m),l=[];for(let f of t){for(let m of t){if(f===m)continue;let x=o(a,f),g=o(a,m);x<g&&l.push({w:3,test:p=>o(p,f)<o(p,m),l:q(`\u300C${f.zh}\u300D\u5728\u300C${m.zh}\u300D\u4E4B\u524D\u3002`,`"${f.en}" comes before "${m.en}".`)}),x+1===g&&l.push({w:1,test:p=>o(p,f)+1===o(p,m),l:q(`\u300C${f.zh}\u300D\u7D27\u63A5\u7740\u5C31\u662F\u300C${m.zh}\u300D\u3002`,`"${m.en}" comes right after "${f.en}".`)}),Math.abs(x-g)>1&&f.id<m.id&&l.push({w:3,test:p=>Math.abs(o(p,f)-o(p,m))>1,l:q(`\u300C${f.zh}\u300D\u548C\u300C${m.zh}\u300D\u4E0D\u76F8\u90BB\u3002`,`"${f.en}" and "${m.en}" are not next to each other.`)})}o(a,f)!==0&&l.push({w:2,test:m=>o(m,f)!==0,l:q(`\u300C${f.zh}\u300D\u4E0D\u662F\u7B2C\u4E00\u4E2A\u3002`,`"${f.en}" is not first.`)}),o(a,f)!==t.length-1&&l.push({w:2,test:m=>o(m,f)!==t.length-1,l:q(`\u300C${f.zh}\u300D\u4E0D\u662F\u6700\u540E\u4E00\u4E2A\u3002`,`"${f.en}" is not last.`)})}let c=Xu(t),u=f=>c.filter(m=>f.every(x=>x.test(m))),d=[],h=c.length;for(let f of i.shuffle(l)){let m=u([...d,f]).length;if(m<h&&(d.push(f),h=m),h===1)break}for(let f of[...d]){let m=d.filter(x=>x!==f);u(m).length===1&&(d=m)}return{title:n,lock:s,input:{kind:"order",items:i.shuffle(t)},answer:a.map(f=>f.id).join(","),solver:{all:c,clues:d},fragments:Nn(d,Math.max(2,e)).map((f,m)=>Lt(q(`\u7247\u6BB5\u8BB0\u5F55 ${m+1}`,`Record ${m+1}`),f.map(x=>x.l),r)),hints:[q("\u6BCF\u6761\u7EBF\u7D22\u5355\u72EC\u90FD\u4E0D\u591F\uFF0C\u5168\u90E8\u5FF5\u51FA\u6765\u8BB0\u8FDB\u7B14\u8BB0\u672C\u3002","No single clue is enough. Read them all into the notebook."),q("\u5148\u627E\u201C\u8C01\u5728\u8C01\u4E4B\u524D\u201D\uFF0C\u6392\u51FA\u5927\u6982\u987A\u5E8F\uFF0C\u518D\u7528\u201C\u4E0D\u76F8\u90BB / \u7D27\u63A5\u7740\u201D\u8C03\u6574\u3002",'Build a rough order from the "before" clues, then refine with the adjacency ones.'),q("\u8BD5\u7740\u786E\u5B9A\u7B2C\u4E00\u4E2A\u662F\u8C01\uFF1A\u6392\u9664\u6240\u6709\u201C\u5728\u522B\u4EBA\u4E4B\u540E\u201D\u548C\u201C\u4E0D\u662F\u7B2C\u4E00\u201D\u7684\u3002",'Find the first one: rule out anything that follows something else or is "not first".')]}}function Xp(i,e){let t;for(;;){t=Array.from({length:5},()=>1+i.int(31));let o=new Set;for(let l=0;l<32;l++)o.add(t.reduce((c,u,d)=>l&1<<d?c^u:c,0));if(o.size===32)break}let n;do n=1+i.int(31);while([0,1,2,3,4].filter(o=>n&1<<o).length<2);let s=t.reduce((o,l,c)=>n&1<<c?o^l:o,0),r=o=>[0,1,2,3,4].filter(l=>o&1<<l).map(l=>l+1),a=[q(`\u9700\u8981\u4EAE\u8D77\u7684\u706F\uFF1A${r(s).join("\u3001")} \u53F7\uFF08\u5176\u4F59\u5FC5\u987B\u7184\u706D\uFF09
\u73B0\u5728\u6240\u6709\u706F\u90FD\u662F\u706D\u7684\u3002`,`Lamps that must be lit: ${r(s).join(", ")} (all others off).
Every lamp is currently off.`),...t.map((o,l)=>q(`\u5F00\u5173 ${"ABCDE"[l]}\uFF1A\u5207\u6362 ${r(o).join("\u3001")} \u53F7\u706F\uFF08\u4EAE\u53D8\u706D\u3001\u706D\u53D8\u4EAE\uFF09`,`Switch ${"ABCDE"[l]}: flips lamp ${r(o).join(", ")} (on\u2194off)`))];return{title:q("\u7535\u529B\u5F00\u5173\u677F","Power Board"),lock:q("\u4E94\u4E2A\u5F00\u5173 A\u2013E\uFF0C\u63A7\u5236\u4E94\u76CF\u706F\u3002\u628A\u8BE5\u62E8\u4E0B\u7684\u5F00\u5173\u62E8\u4E0B\uFF0C\u7136\u540E\u9001\u7535\u3002","Five switches A\u2013E drive five lamps. Flip the right ones, then power up."),input:{kind:"switches",length:5},answer:[0,1,2,3,4].map(o=>n&1<<o?"1":"0").join(""),fragments:Nn(a.map((o,l)=>({l:o,i:l})),Math.max(2,e)).map((o,l)=>Lt(q(`\u7EBF\u8DEF\u56FE ${l+1}`,`Wiring sheet ${l+1}`),o.map(c=>c.l),null,{k:"switchmap",target:o.some(c=>c.i===0)?r(s):null,rows:o.filter(c=>c.i>0).map(c=>({sw:"ABCDE"[c.i-1],lamps:r(t[c.i-1])}))})),hints:[q("\u628A\u4E94\u4E2A\u5F00\u5173\u5404\u63A7\u5236\u54EA\u4E9B\u706F\u5168\u90E8\u8BB0\u4E0B\u6765\u3002","Note down which lamps every switch controls."),q("\u540C\u4E00\u76CF\u706F\u88AB\u5207\u6362\u5076\u6570\u6B21\u7B49\u4E8E\u6CA1\u52A8\uFF0C\u5947\u6570\u6B21\u624D\u4F1A\u4EAE\u3002","A lamp flipped an even number of times stays off; odd lights it."),q("\u76EE\u6807\u706F\u8981\u88AB\u9009\u4E2D\u7684\u5F00\u5173\u5207\u6362\u5947\u6570\u6B21\uFF0C\u5176\u4ED6\u706F\u5076\u6570\u6B21\u3002\u4ECE\u53EA\u5F71\u54CD\u5C11\u6570\u706F\u7684\u5F00\u5173\u5F00\u59CB\u8BD5\u3002","Target lamps need an odd number of flips, the rest even. Start with switches that touch few lamps.")]}}var bs={A:"\xB7\u2212",B:"\u2212\xB7\xB7\xB7",C:"\u2212\xB7\u2212\xB7",D:"\u2212\xB7\xB7",E:"\xB7",F:"\xB7\xB7\u2212\xB7",G:"\u2212\u2212\xB7",H:"\xB7\xB7\xB7\xB7",I:"\xB7\xB7",K:"\u2212\xB7\u2212",L:"\xB7\u2212\xB7\xB7",M:"\u2212\u2212",N:"\u2212\xB7",O:"\u2212\u2212\u2212",P:"\xB7\u2212\u2212\xB7",R:"\xB7\u2212\xB7",S:"\xB7\xB7\xB7",T:"\u2212",U:"\xB7\xB7\u2212",V:"\xB7\xB7\xB7\u2212",W:"\xB7\u2212\u2212",Y:"\u2212\xB7\u2212\u2212"};function qp(i,e,{words:t=["HELP","DOCK","FILE","CORE","BELL","SAFE","LAMP","VENT"]}){let n=i.pick(t),s=i.sample(Object.keys(bs).filter(o=>!n.includes(o)),6),r=i.shuffle([...new Set([...n,...s])]),a=[...n].map(o=>bs[o]).join("   /   ");return{title:q("\u4FE1\u53F7\u63A5\u6536\u673A","Signal Receiver"),lock:q(`\u63A5\u6536\u673A\u5728\u53CD\u590D\u64AD\u653E\u4E00\u6BB5\u4FE1\u53F7\uFF0C\u7B49\u5F85\u8F93\u5165 ${n.length} \u4E2A\u5B57\u6BCD\u7684\u56DE\u590D\u3002`,`The receiver loops a signal and waits for a ${n.length}-letter reply.`),input:{kind:"letters",length:n.length},answer:n,fragments:[Lt(q("\u4FE1\u53F7\u8BB0\u5F55\u7EB8","Signal tape"),[q(a,a)],q("\u6536\u5230\u7684\u4FE1\u53F7\uFF0C\u6BCF\u4E00\u683C\u662F\u4E00\u4E2A\u5B57\u6BCD","Received signal, one box per letter"),{k:"morse",code:[...n].map(o=>bs[o])}),...Nn(r,Math.max(2,e-1)).map((o,l)=>Lt(q(`\u7535\u7801\u8868\u6B8B\u9875 ${l+1}`,`Code sheet ${l+1}`),o.map(c=>q(`${c}   ${bs[c]}`,`${c}   ${bs[c]}`)),q("\u7535\u7801\u5BF9\u5E94\u7684\u5B57\u6BCD","Which letter each code means"),{k:"codes",rows:o.map(c=>[c,bs[c]])}))],hints:[q("\u4E00\u4E2A\u4EBA\u6709\u4FE1\u53F7\uFF0C\u5176\u4ED6\u4EBA\u6709\u7535\u7801\u8868\u3002","One of you has the signal, the others have the code sheets."),q("\u5FF5\u4FE1\u53F7\u65F6\u7528\u201C\u70B9\u201D\u548C\u201C\u5212\u201D\uFF0C\u4E00\u4E2A\u5B57\u6BCD\u4E00\u4E2A\u5B57\u6BCD\u5FF5\u3002",'Read it as "dot" and "dash", one letter at a time.'),q("\u6BCF\u7EC4\u70B9\u5212\u5728\u67D0\u5F20\u7535\u7801\u8868\u91CC\u53EA\u5BF9\u5E94\u4E00\u4E2A\u5B57\u6BCD\u3002","Each group matches exactly one letter on one of the sheets.")]}}function $p(i,e,{words:t=["EXIT","DOOR","MOON","CLUE","NOVA","GATE","ROOM","TRUTH"]}){let n=i.pick(t),s=Array.from({length:25},()=>String.fromCharCode(65+i.int(26))),r=i.sample([...Array(25).keys()],n.length);[...n].forEach((l,c)=>{s[r[c]]=l});let a=l=>"ABCDE"[Math.floor(l/5)]+(l%5+1),o=[0,1,2,3,4].map(l=>{let c="ABCDE"[l]+" \u2502 "+s.slice(l*5,l*5+5).join("  ");return{r:l,l:q(c,c),cells:s.slice(l*5,l*5+5)}});return{title:q("\u5750\u6807\u50A8\u7269\u67DC","Grid Locker"),lock:q(`\u67DC\u95E8\u4E0A\u6709 ${n.length} \u4E2A\u5B57\u6BCD\u8F6C\u8F6E\u3002`,`The locker has ${n.length} letter wheels.`),input:{kind:"letters",length:n.length},answer:n,fragments:[Lt(q("\u4FBF\u7B7E","Sticky note"),[q(r.map(a).join("  \u2192  "),r.map(a).join("  \u2192  "))],q("\u6309\u987A\u5E8F\u8BFB\u8FD9\u4E9B\u683C\u5B50\u3002\u5B57\u6BCD\u662F\u884C\uFF0C\u6570\u5B57\u662F\u5217\u3002","Read these cells in order. The letter is the row, the number is the column."),{k:"tiles",list:r.map(a)}),...Nn(o,Math.max(2,e-1)).map((l,c)=>Lt(q(`\u5B57\u6BCD\u677F\u788E\u7247 ${c+1}`,`Letter board piece ${c+1}`),l.sort((u,d)=>u.r-d.r).map(u=>u.l),q("\u3000   1  2  3  4  5","      1  2  3  4  5"),{k:"board",rows:l.map(u=>({r:"ABCDE"[u.r],cells:u.cells}))}))],hints:[q("\u4FBF\u7B7E\u4E0A\u7684\u5750\u6807\u8981\u914D\u5408\u5B57\u6BCD\u677F\u4F7F\u7528\u3002","The coordinates go with the letter board."),q("\u5B57\u6BCD\u677F\u88AB\u5206\u6210\u51E0\u5757\uFF0C\u62A5\u5750\u6807\u7ED9\u62FF\u7740\u90A3\u4E00\u884C\u7684\u4EBA\u3002","The board is split up. Call each coordinate to whoever holds that row."),q("\u6BCF\u4E2A\u5750\u6807\u53D6\u4E00\u4E2A\u5B57\u6BCD\uFF0C\u6309\u4FBF\u7B7E\u987A\u5E8F\u62FC\u8D77\u6765\u3002","Take one letter per coordinate and spell them in note order.")]}}function Yp(i,e){let t=i.sample(Wu,4),n=t.map(()=>2+i.int(7)),[s,r,a,o]=t,[l,c,u,d]=n,h=x=>(x%10+10)%10,f=[{s:`${s} + ${r}`,v:l+c},{s:`${a} \xD7 ${o}`,v:u*d},{s:`${r} \xD7 ${a} \u2212 ${s}`,v:c*u-l},{s:`${o} + ${o} + ${s}`,v:d*2+l}],m=t.map((x,g)=>({g:x,v:n[g],l:q(`${x} = ${n[g]}`,`${x} = ${n[g]}`)}));return{title:q("\u6821\u51C6\u9762\u677F","Calibration Panel"),lock:q("\u9762\u677F\u8981\u6C42 4 \u4F4D\u6821\u51C6\u7801\u3002","The panel wants a 4-digit calibration code."),input:{kind:"digits",length:4},answer:f.map(x=>h(x.v)).join(""),fragments:[Lt(q("\u6821\u51C6\u516C\u5F0F","Calibration formula"),f.map((x,g)=>q(`\u7B2C ${g+1} \u4F4D = ${x.s}`,`Digit ${g+1} = ${x.s}`)),q("\u7ED3\u679C\u8D85\u8FC7\u4E00\u4F4D\u6570\u65F6\uFF0C\u53EA\u53D6\u4E2A\u4F4D\u3002","If a result has two digits, keep only the last one."),{k:"formula",rows:f.map(x=>x.s)}),...Nn(m,Math.max(2,e-1)).map((x,g)=>Lt(q(`\u5143\u4EF6\u6807\u7B7E ${g+1}`,`Part label ${g+1}`),x.map(p=>p.l),q("\u7B26\u53F7\u4EE3\u8868\u7684\u6570\u5B57","What each symbol stands for"),{k:"table",rows:x.map(p=>[p.g,String(p.v)])}))],hints:[q("\u516C\u5F0F\u91CC\u7684\u7B26\u53F7\u4EE3\u8868\u6570\u5B57\uFF0C\u6570\u503C\u5728\u522B\u4EBA\u624B\u4E0A\u3002","The symbols in the formula stand for numbers that others hold."),q("\u5148\u6536\u9F50\u56DB\u4E2A\u7B26\u53F7\u7684\u6570\u503C\u518D\u8BA1\u7B97\u3002","Collect all four symbol values before calculating."),q("\u5148\u4E58\u540E\u52A0\u51CF\uFF1B\u4E24\u4F4D\u6570\u53EA\u4FDD\u7559\u4E2A\u4F4D\u3002","Multiply before adding; keep only the last digit.")]}}function Zp(i,e){let t=$a.slice(0,4),n=h=>h.e+h.zh,s=h=>h.en.toLowerCase(),r=(h,f)=>h.map((m,x)=>m===f?x:-1).filter(m=>m>=0),a=(h,f,m)=>h===0?{test:x=>r(x,f).length===0?m:null,l:q(`\u5982\u679C\u6CA1\u6709${n(f)}\u7EBF\uFF0C\u526A\u7B2C ${m+1} \u6839\u3002`,`If there is no ${s(f)} wire, cut wire ${m+1}.`)}:h===1?{test:x=>r(x,f).length>1?r(x,f).at(-1):null,l:q(`\u5982\u679C${n(f)}\u7EBF\u4E0D\u6B62\u4E00\u6839\uFF0C\u526A\u6700\u540E\u4E00\u6839${f.zh}\u7EBF\u3002`,`If there is more than one ${s(f)} wire, cut the last ${s(f)} one.`)}:h===2?{test:x=>x.at(-1)===f?0:null,l:q(`\u5982\u679C\u6700\u540E\u4E00\u6839\u662F${n(f)}\u7EBF\uFF0C\u526A\u7B2C 1 \u6839\u3002`,`If the last wire is ${s(f)}, cut wire 1.`)}:{test:x=>r(x,f).length===1?r(x,f)[0]:null,l:q(`\u5982\u679C${n(f)}\u7EBF\u521A\u597D\u4E00\u6839\uFF0C\u5C31\u526A\u5B83\u3002`,`If there is exactly one ${s(f)} wire, cut it.`)},o,l,c;for(;;){o=Array.from({length:5},()=>i.pick(t));let h=i.shuffle([0,1,2,3]),f=i.shuffle(t);l=h.map((x,g)=>a(x,f[g],1+i.int(4)));let m=l.findIndex(x=>x.test(o)!==null);if(m>0){c=l[m].test(o);break}}let u=l.map((h,f)=>({i:f,l:q(`\u89C4\u5219 ${f+1}\uFF1A${h.l.zh}`,`Rule ${f+1}: ${h.l.en}`)})),d=o.map((h,f)=>q(`${f+1} \u53F7\u7EBF\uFF1A${n(h)}`,`Wire ${f+1}: ${h.e} ${h.en}`));return{title:q("\u8B66\u62A5\u7EBF\u8DEF","Alarm Wiring"),lock:q("\u6253\u5F00\u76D6\u677F\u662F 5 \u6839\u7EBF\u3002\u526A\u9519\u4F1A\u89E6\u53D1\u8B66\u62A5\u6263\u65F6\u95F4\u3002","Five wires behind the cover. Cutting the wrong one trips the alarm and costs time."),input:{kind:"choice",look:"wires",options:[0,1,2,3,4].map(h=>({id:String(h+1),zh:`\u526A\u7B2C ${h+1} \u6839`,en:`Cut wire ${h+1}`}))},answer:String(c+1),fragments:[Lt(q("\u63A5\u7EBF\u76D2\u5185\u90E8","Inside the junction box"),d,q("\u4ECE\u4E0A\u5230\u4E0B\u4E94\u6839\u7EBF","Five wires, top to bottom"),{k:"wires",items:o.map(h=>h.id)}),...Nn(u,Math.max(2,e-1)).map((h,f)=>Lt(q(`\u5B89\u5168\u624B\u518C ${f+1}`,`Safety manual ${f+1}`),h.map(m=>m.l),q("\u6309\u89C4\u5219\u7F16\u53F7\u4ECE\u5C0F\u5230\u5927\u68C0\u67E5\uFF0C\u53EA\u6267\u884C\u7B2C\u4E00\u6761\u7B26\u5408\u7684\u3002","Check rules in number order. Apply only the first that matches.")))],hints:[q("\u4E00\u4E2A\u4EBA\u770B\u5F97\u5230\u7EBF\uFF0C\u5176\u4ED6\u4EBA\u62FF\u7740\u624B\u518C\u3002","One of you sees the wires; the others hold the manual."),q("\u4ECE\u89C4\u5219 1 \u5F00\u59CB\u4F9D\u6B21\u68C0\u67E5\uFF0C\u4E0D\u8981\u8DF3\u3002","Start at rule 1 and go in order."),q("\u5148\u6570\u6E05\u695A\u6BCF\u79CD\u989C\u8272\u6709\u51E0\u6839\uFF0C\u518D\u5BF9\u7167\u89C4\u5219\u3002","Count how many wires there are of each colour, then check the rules.")]}}function Jp(i,e,{people:t,traits:n,title:s,lock:r}){let a,o,l;for(;;){if(a=t.map(x=>({p:x,v:n.map(g=>i.int(g.values.length))})),new Set(a.map(x=>x.v.join())).size!==a.length)continue;l=i.pick(a);let h=[];n.forEach((x,g)=>x.values.forEach((p,v)=>{v!==l.v[g]&&h.push({test:C=>C.v[g]!==v,l:q(`\u76EE\u6807\u7684${x.zh}\u4E0D\u662F\u300C${p.zh}\u300D\u3002`,`The culprit's ${x.en} is not "${p.en}".`)})}));let f=x=>a.filter(g=>x.every(p=>p.test(g)));o=[];let m=a.length;for(let x of i.shuffle(h)){let g=f([...o,x]).length;if(g<m&&(o.push(x),m=g),m===1)break}for(let x of[...o]){let g=o.filter(p=>p!==x);f(g).length===1&&(o=g)}if(f(o).length===1&&o.length>=2)break}let c=a.map(h=>({r:h,l:q(`${h.p.zh}\uFF1A${n.map((f,m)=>`${f.zh} ${f.values[h.v[m]].zh}`).join("\uFF0C")}`,`${h.p.en}: ${n.map((f,m)=>`${f.en} ${f.values[h.v[m]].en}`).join(", ")}`)})),u=Math.max(1,Math.ceil(e/2)),d=Math.max(1,e-u);return{title:s,lock:r,input:{kind:"choice",options:t},answer:l.p.id,solver:{records:a,clues:o},fragments:[...Nn(c,u).map((h,f)=>Lt(q(`\u4EBA\u5458\u6863\u6848 ${f+1}`,`Personnel file ${f+1}`),h.map(m=>m.l),null,{k:"files",people:h.map(({r:m})=>({name:m.p,facts:n.map((x,g)=>[x,x.values[m.v[g]]])}))})),...Nn(o,d).map((h,f)=>Lt(q(`\u73B0\u573A\u8BC1\u636E ${f+1}`,`Evidence ${f+1}`),h.map(m=>m.l)))],hints:[q("\u6709\u4EBA\u62FF\u7740\u6863\u6848\uFF0C\u6709\u4EBA\u62FF\u7740\u8BC1\u636E\u3002","Some of you hold files, others hold evidence."),q("\u6BCF\u6761\u8BC1\u636E\u53EF\u4EE5\u6392\u9664\u6389\u4E00\u4E9B\u4EBA\u3002","Every piece of evidence eliminates someone."),q("\u9010\u6761\u6392\u9664\uFF0C\u6700\u540E\u53EA\u4F1A\u5269\u4E00\u4E2A\u4EBA\u3002","Eliminate one by one. Exactly one person remains.")]}}var qa={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]};function Kp(i,e){let n=new Set,s=(p,v)=>`${p}>${v}`,r=new Set(["0,0"]),a=[[0,0]];for(;a.length;){let[p,v]=a.at(-1),C=Object.values(qa).map(([E,S])=>[p+E,v+S]).filter(([E,S])=>E>=0&&S>=0&&E<5&&S<5&&!r.has(`${E},${S}`));if(!C.length){a.pop();continue}let w=i.pick(C);n.add(s([p,v],w)).add(s(w,[p,v])),r.add(w.join()),a.push(w)}let o=[i.int(5),0],l=[i.int(5),4],c=p=>{let v=o;for(let C of p){if(!qa[C])return null;let w=[v[0]+qa[C][0],v[1]+qa[C][1]];if(!n.has(s(v,w)))return null;v=w}return v},u=[""],d=new Set([o.join()]),h="";for(;u.length;){let p=u.shift();if(c(p).join()===l.join()){h=p;break}for(let C of"UDLR"){let w=c(p+C);w&&!d.has(w.join())&&(d.add(w.join()),u.push(p+C))}}let f=[],m=[];for(let p=0;p<5;p++)for(let v=0;v<5;v++)v<4&&!n.has(s([p,v],[p,v+1]))&&f.push([p,v]),p<4&&!n.has(s([p,v],[p+1,v]))&&m.push([p,v]);let x=e>=4?2:1,g=[];for(let[p,v,C,w]of[["v",f,"\u7AD6\u5899\u56FE","Upright walls"],["h",m,"\u6A2A\u5899\u56FE","Level walls"]])for(let E=0;E<x;E++){let S=([I])=>x===1||(E===0?I<3:I>=3),_=v.filter(S),b=([I,k])=>"ABCDE"[I]+(k+1),N=p==="v"?q("\u53F3\u8FB9","right of"):q("\u4E0B\u8FB9","below");g.push(Lt(q(x===1?C:`${C} ${E+1}`,x===1?w:`${w} ${E+1}`),[q(_.map(I=>`${b(I)} ${N.zh}\u6709\u5899`).join("\uFF0C")||"\u6CA1\u6709\u5899",_.map(I=>`wall ${N.en} ${b(I)}`).join(", ")||"no walls")],p==="v"?q("\u8FD9\u5F20\u56FE\u53EA\u753B\u4E86\u7AD6\u7684\u5899","This sheet only shows upright walls"):q("\u8FD9\u5F20\u56FE\u53EA\u753B\u4E86\u6A2A\u7684\u5899","This sheet only shows level walls"),{k:"maze",size:5,kind:p,walls:_,rows:x===1?[0,4]:E===0?[0,2]:[3,4]}))}return{title:q("\u9ED1\u6697\u901A\u9053","The Dark Passage"),lock:q("\u8F93\u5165\u4ECE\u8D77\u70B9\u5230\u51FA\u53E3\u7684\u8DEF\u7EBF\u3002\u9762\u677F\u4E0A\u770B\u4E0D\u5230\u5899\uFF0C\u649E\u5899\u5C31\u8981\u91CD\u6765\u3002","Enter the route from start to exit. The panel does not show the walls, and hitting one resets it."),input:{kind:"maze",size:5,start:o,exit:l},answer:h,check:p=>p.length>0&&c(p)?.join()===l.join(),fragments:g,hints:[q("\u5899\u88AB\u5206\u5F00\u753B\u5728\u4E0D\u540C\u7684\u56FE\u4E0A\uFF0C\u8981\u5408\u8D77\u6765\u770B\u3002","The walls are split between sheets. You need all of them together."),q("\u4E00\u4E2A\u4EBA\u62A5\u884C\u8D70\u8DEF\u7EBF\uFF0C\u5176\u4ED6\u4EBA\u6BCF\u8D70\u4E00\u6B65\u5C31\u8BF4\u6709\u6CA1\u6709\u5899\u3002","One person calls the route while the others say whether each step is blocked."),q("\u4ECE\u51FA\u53E3\u5F80\u56DE\u627E\u901A\u5E38\u66F4\u5FEB\uFF0C\u6B7B\u8DEF\u4F1A\u5C11\u5F88\u591A\u3002","Working back from the exit is usually faster because there are fewer dead ends.")]}}function jp(i){let e=1+i.int(2),t={h:1+i.int(4),p:1+i.int(4)},n;do n={h:1+i.int(4),p:1+i.int(4)};while(t.h===n.h&&t.p===n.p);let s=(r,a)=>Lt(q(`${r} \u9891\u9053\u8BB0\u5F55\u7EB8`,`Channel ${r} trace`),[q(`\u6CE2\u5CF0\u9AD8 ${a.h} \u683C\uFF0C\u4E00\u5171 ${a.p} \u4E2A\u6CE2\u5CF0`,`Peaks are ${a.h} squares high, ${a.p} peaks in total`)],q("\u8BB0\u5F55\u4EEA\u753B\u4E0B\u7684\u6CE2\u5F62","The trace drawn by the recorder"),{k:"wave",h:a.h,p:a.p});return{title:q("\u9891\u7387\u8C03\u8C10\u5668","Frequency Tuner"),lock:q("\u628A A\u3001B \u4E24\u4E2A\u9891\u9053\u8C03\u5230\u6B63\u786E\u7684\u6CE2\u5F62\u3002","Tune channels A and B to the right waveforms."),input:{kind:"wave"},answer:[t.h,t.p+e,n.h,n.p+e].join(""),fragments:[s("A",t),s("B",n),Lt(q("\u8BB0\u5F55\u4EEA\u8BF4\u660E","Recorder manual"),[q(`\u8BB0\u5F55\u4EEA\u8D70\u7EB8\u592A\u6162\u3002\u771F\u6B63\u7684\u4FE1\u53F7\uFF0C\u6BCF\u4E2A\u9891\u9053\u90FD\u6BD4\u7EB8\u4E0A\u591A ${e} \u4E2A\u6CE2\u5CF0\u3002\u9AD8\u5EA6\u662F\u51C6\u7684\u3002`,`The recorder runs slow. On every channel the real signal has ${e} more ${e===1?"peak":"peaks"} than the paper shows. The height is accurate.`)])],hints:[q("\u63CF\u8FF0\u6CE2\u5F62\u65F6\u8BF4\u4E24\u4EF6\u4E8B\uFF1A\u6CE2\u5CF0\u6709\u51E0\u683C\u9AD8\u3001\u4E00\u5171\u51E0\u4E2A\u6CE2\u5CF0\u3002","Describe a trace with two numbers: how many squares high, and how many peaks."),q("\u6709\u4E00\u4EFD\u8BF4\u660E\u4E66\u63D0\u5230\u7EB8\u4E0A\u7684\u8BB0\u5F55\u4E0D\u5B8C\u5168\u51C6\u786E\u3002","One document says the paper is not quite accurate."),q("\u9AD8\u5EA6\u7167\u6284\uFF0C\u6CE2\u5CF0\u6570\u91CF\u8981\u52A0\u4E0A\u8BF4\u660E\u4E66\u5199\u7684\u6570\u5B57\u3002","Copy the height as it is. Add the number from the manual to the peak count.")]}}function Qp(i){let e=i.sample([q("\u5927\u5385\u7684\u949F","the hall clock"),q("\u4E66\u623F\u7684\u949F","the study clock"),q("\u53A8\u623F\u7684\u949F","the kitchen clock"),q("\u697C\u68AF\u95F4\u7684\u949F","the stairwell clock")],2),t=(u,d)=>5*(u+i.int(d-u+1)),n=5*i.int(144),s=e.map(()=>t(2,7)*(i.next()<.5?-1:1)),r=t(2,11)*(i.next()<.5?-1:1),a=((n-s[0]+r)%720+720)%720,o=u=>`${Math.floor(u/60)||12}:${String(u%60).padStart(2,"0")}`,l=u=>u[0].toUpperCase()+u.slice(1),c=u=>q(`${e[u].zh}${s[u]>0?"\u5FEB":"\u6162"} ${Math.abs(s[u])} \u5206\u949F\u3002`,`${l(e[u].en)} is ${Math.abs(s[u])} minutes ${s[u]>0?"fast":"slow"}.`);return{title:q("\u505C\u4F4F\u7684\u949F","The Stopped Clock"),lock:q("\u628A\u6307\u9488\u62E8\u5230\u4E8B\u4EF6\u771F\u6B63\u53D1\u751F\u7684\u65F6\u95F4\u3002","Set the hands to the time it really happened."),input:{kind:"clock"},answer:String(a),fragments:[Lt(q("\u73B0\u573A\u7167\u7247","Photo of the scene"),[q(`${e[0].zh}\u663E\u793A ${o(n)}`,`${l(e[0].en)} shows ${o(n)}`)],q(`\u7167\u7247\u91CC\u62CD\u5230${e[0].zh}`,`The photo shows ${e[0].en}`),{k:"clock",m:n}),Lt(q("\u949F\u8868\u5320\u7684\u7B14\u8BB0","Clockmaker's notes"),i.shuffle([c(0),c(1)])),Lt(q("\u8BC1\u4EBA\u53E3\u4F9B","Witness statement"),[q(`\u201C\u7167\u7247\u662F\u5728\u4E8B\u60C5\u53D1\u751F${r>0?"\u4E4B\u524D":"\u4E4B\u540E"} ${Math.abs(r)} \u5206\u949F\u62CD\u7684\u3002\u201D`,`"The photo was taken ${Math.abs(r)} minutes ${r>0?"before":"after"} it happened."`)])],hints:[q("\u7167\u7247\u91CC\u7684\u949F\u4E0D\u4E00\u5B9A\u51C6\u3002","The clock in the photo may not be right."),q("\u5148\u4FEE\u6B63\u949F\u7684\u8BEF\u5DEE\uFF0C\u5F97\u5230\u62CD\u7167\u7684\u771F\u5B9E\u65F6\u95F4\uFF0C\u518D\u52A0\u51CF\u53E3\u4F9B\u91CC\u7684\u5206\u949F\u3002","Correct the clock first to get the real time of the photo, then apply the minutes from the statement."),q("\u949F\u5FEB\u4E86\u5C31\u8981\u51CF\uFF0C\u6162\u4E86\u5C31\u8981\u52A0\u3002\u7167\u7247\u5728\u4E8B\u53D1\u4E4B\u524D\u62CD\uFF0C\u4E8B\u53D1\u5C31\u66F4\u665A\u3002","If the clock is fast, subtract; if slow, add. If the photo was taken before, the event is later.")]}}function em(i){let e=[...Array(16).keys()],t=[{f:(c,u)=>c&&u,zh:"\u4E24\u5F20\u5361\u90FD\u6709\u6D1E\u7684\u4F4D\u7F6E\u624D\u4EAE\u3002",en:"Light a cell only if both cards have a hole there."},{f:(c,u)=>c!==u,zh:"\u521A\u597D\u53EA\u6709\u4E00\u5F20\u5361\u6709\u6D1E\u7684\u4F4D\u7F6E\u624D\u4EAE\u3002",en:"Light a cell only if exactly one card has a hole there."},{f:(c,u)=>c&&!u,zh:"A \u5361\u6709\u6D1E\u3001B \u5361\u6CA1\u6709\u6D1E\u7684\u4F4D\u7F6E\u624D\u4EAE\u3002",en:"Light a cell only if card A has a hole and card B does not."}],n,s,r,a;do n=new Set(i.sample(e,6+i.int(3))),s=new Set(i.sample(e,6+i.int(3))),r=i.pick(t),a=e.filter(c=>r.f(n.has(c),s.has(c)));while(a.length<3||a.length>8);let o=c=>"ABCD"[Math.floor(c/4)]+(c%4+1),l=(c,u)=>Lt(q(`\u6253\u5B54\u5361 ${c}`,`Punch card ${c}`),[q([...u].sort((d,h)=>d-h).map(o).join(" "),[...u].sort((d,h)=>d-h).map(o).join(" "))],q("\u6709\u6D1E\u7684\u4F4D\u7F6E","Where the holes are"),{k:"punch",id:c,holes:[...u]});return{title:q("\u6253\u5B54\u5361\u8BFB\u53D6\u673A","Punch Card Reader"),lock:q("\u5728 4\xD74 \u9762\u677F\u4E0A\u70B9\u4EAE\u6B63\u786E\u7684\u683C\u5B50\u3002","Light the right cells on the 4\xD74 panel."),input:{kind:"punch"},answer:e.map(c=>a.includes(c)?"1":"0").join(""),fragments:[l("A",n),l("B",s),Lt(q("\u8BFB\u53D6\u89C4\u5219","Reader rule"),[q(r.zh,r.en)])],hints:[q("\u4E24\u5F20\u5361\u7684\u6D1E\u4E0D\u4E00\u6837\uFF0C\u8FD8\u6709\u4E00\u6761\u89C4\u5219\u544A\u8BC9\u4F60\u4EEC\u600E\u4E48\u53E0\u3002","The two cards differ, and a rule tells you how to combine them."),q("\u7528 A1\u3001B3 \u8FD9\u6837\u7684\u5750\u6807\uFF0C\u4E00\u884C\u4E00\u884C\u5730\u5BF9\u3002","Use coordinates like A1 or B3 and compare row by row."),q("\u5148\u628A\u4E24\u5F20\u5361\u7684\u6D1E\u90FD\u5199\u8FDB\u7B14\u8BB0\u672C\uFF0C\u518D\u6309\u89C4\u5219\u6311\u51FA\u8981\u4EAE\u7684\u683C\u5B50\u3002","Write both sets of holes in the notebook, then apply the rule to choose the cells.")]}}var ws=[{id:"hat",values:[["\u6CA1\u6234\u5E3D\u5B50","was bareheaded"],["\u6234\u7740\u793C\u5E3D","wore a brimmed hat"],["\u6234\u7740\u6BDB\u7EBF\u5E3D","wore a knitted cap"]]},{id:"eyes",values:[["\u6CA1\u6234\u773C\u955C","had no glasses"],["\u6234\u5706\u6846\u773C\u955C","wore round glasses"],["\u6234\u65B9\u6846\u773C\u955C","wore square glasses"]]},{id:"beard",values:[["\u6CA1\u6709\u80E1\u5B50","was clean-shaven"],["\u7559\u7740\u5C0F\u80E1\u5B50","had a moustache"],["\u6EE1\u8138\u5927\u80E1\u5B50","had a full beard"]]},{id:"neck",values:[["\u7CFB\u7740\u9886\u5E26","wore a tie"],["\u6253\u7740\u9886\u7ED3","wore a bow tie"],["\u56F4\u7740\u56F4\u5DFE","wore a scarf"]]}];function tm(i,e,{title:t,lock:n}){let s,r,a;for(;;){if(s=Array.from({length:6},(u,d)=>({id:String(d+1),v:ws.map(h=>i.int(h.values.length))})),new Set(s.map(u=>u.v.join())).size!==6)continue;r=i.pick(s);let l=u=>s.filter(d=>u.every(h=>h.test(d)));a=[];let c=6;for(let u of i.shuffle([0,1,2,3])){let d=r.v[u],[h,f]=ws[u].values[d],m={test:g=>g.v[u]===d,l:q(`\u201C\u90A3\u4E2A\u4EBA${h}\u3002\u201D`,`"The person ${f}."`)},x=l([...a,m]).length;if(x<c&&(a.push(m),c=x),c===1)break}if(c===1&&a.length>=2)break}let o=e>=4?3:2;return{title:t||q("\u8BA4\u4EBA\u5899","The Line-up"),lock:n||q("\u53E3\u4F9B\u6307\u7684\u662F\u51E0\u53F7\uFF1F","Which number do the witnesses describe?"),input:{kind:"choice",look:"numbers",options:s.map(l=>({id:l.id,zh:`${l.id} \u53F7`,en:`Number ${l.id}`}))},answer:r.id,solver:{records:s.map(l=>({...l,p:l})),clues:a},fragments:[...Nn(s,o).map((l,c)=>Lt(q(`\u7167\u7247\u677F ${c+1}`,`Photo board ${c+1}`),l.map(u=>q(`${u.id} \u53F7\uFF1A${u.v.map((d,h)=>ws[h].values[d][0]).join("\uFF0C")}`,`Number ${u.id}: ${u.v.map((d,h)=>ws[h].values[d][1]).join(", ")}`)),null,{k:"faces",faces:l})),...Nn(a,2).map((l,c)=>Lt(q(`\u76EE\u51FB\u8005 ${c+1}`,`Eyewitness ${c+1}`),l.map(u=>u.l)))],hints:[q("\u6709\u4EBA\u770B\u5F97\u5230\u7167\u7247\uFF0C\u6709\u4EBA\u542C\u5230\u4E86\u53E3\u4F9B\u3002","Some of you have the photos, others have the statements."),q("\u4E00\u6761\u4E00\u6761\u5FF5\u53E3\u4F9B\uFF0C\u628A\u4E0D\u7B26\u5408\u7684\u53F7\u7801\u5212\u6389\u3002","Read the statements one at a time and cross out numbers that do not match."),q("\u7559\u610F\u56DB\u6837\u4E1C\u897F\uFF1A\u5E3D\u5B50\u3001\u773C\u955C\u3001\u80E1\u5B50\u3001\u8116\u5B50\u3002","Four things matter: hat, glasses, beard and what is around the neck.")]}}var Ec={glyph:kp,colors:zp,cipher:Vp,order:Wp,switches:Xp,morse:qp,grid:$p,math:Yp,wires:Zp,culprit:Jp,maze:Kp,wave:jp,clock:Qp,punch:em,lineup:tm};function Ya(i,e,t,n={}){return Ec[i](gi(e),Math.max(2,Math.min(6,t)),n)}var pe=(i,e)=>({zh:i,en:e}),Et=(i,e,t)=>({id:i,zh:e,en:t}),Ir=(i,e,t,n)=>({id:i,zh:e,en:t,values:n.map(([s,r])=>pe(s,r))}),nm=[Et("a","\u7B2C\u4E00\u6B21\u5B9E\u9A8C","First trial"),Et("b","\u56DE\u58F0\u51FA\u73B0","The echo appears"),Et("c","\u7814\u7A76\u5458\u5931\u8E2A","The disappearance"),Et("d","\u6863\u6848\u5C01\u5B58","Archive sealed")],im=[Et("a","\u4E3B\u7535\u6E90","Main power"),Et("b","\u51B7\u5374\u6CF5","Coolant pump"),Et("c","\u6C27\u6C14\u5FAA\u73AF","Oxygen loop"),Et("d","\u5BFC\u822A\u7535\u8111","Nav computer"),Et("e","\u8231\u95E8\u63A7\u5236","Hatch control")],qu=[Et("a","\u665A\u5BB4\u7ED3\u675F","Dinner ends"),Et("b","\u706F\u5149\u7184\u706D","Lights go out"),Et("c","\u73BB\u7483\u788E\u88C2","Glass breaks"),Et("d","\u949F\u6572\u5341\u4E8C\u4E0B","Clock strikes twelve"),Et("e","\u540E\u95E8\u6253\u5F00","Back door opens")],sm=[Et("a","\u8BB0\u5F55","Record"),Et("b","\u590D\u5236","Copy"),Et("c","\u56DE\u653E","Replay"),Et("d","\u7BE1\u6539","Alter"),Et("e","\u6E05\u9664","Erase")],ns={archive:{kit:"archive",floor:7031344,wall:9206364,trim:4862242,accent:15245898,fog:1314314,lamp:16767392,sky:7308984,window:"none",rug:5907494,ambient:.9,exposure:1.1,music:"archive"},station:{kit:"station",floor:3951193,wall:7636890,trim:4609642,accent:3524840,fog:396052,lamp:14086655,sky:5015256,window:"stars",ambient:.75,exposure:1.05,music:"station"},detective:{kit:"noir",floor:12168600,wall:4009813,motif:7034256,trim:3809314,accent:14705278,fog:919828,lamp:16763274,sky:8360924,window:"rain",rug:3807806,curtain:7216950,ambient:.8,exposure:1.12,music:"noir"}},Pr=[{id:"archive",name:pe("\u56DE\u58F0\u6863\u6848","The Echo Archive"),blurb:pe("\u4E00\u5EA7\u5E9F\u5F03\u7684\u7814\u7A76\u6863\u6848\u9986\uFF0C\u4ECD\u5728\u91CD\u590D\u67D0\u4E2A\u4EBA\u7684\u58F0\u97F3\u3002","An abandoned research archive still repeats someone's voice."),theme:ns.archive,free:2,levels:[{id:"archive-1",name:pe("\u5931\u8E2A\u7684\u7814\u7A76\u5458","The Missing Researcher"),intro:pe("\u6797\u535A\u58EB\u5931\u8E2A\u4E09\u5929\u4E86\u3002\u4F60\u4EEC\u8FDB\u5165\u6863\u6848\u9986\uFF0C\u8EAB\u540E\u7684\u95E8\u81EA\u52A8\u9501\u4E0A\u3002","Dr. Lin has been missing for three days. You enter the archive and the door locks behind you."),outro:pe("\u6700\u540E\u4E00\u95F4\u623F\u91CC\u53EA\u6709\u4E00\u5F20\u5DE5\u724C\uFF0C\u80CC\u9762\u5199\u7740\uFF1A\u201C\u56DE\u58F0\u4E0D\u662F\u58F0\u97F3\uFF0C\u662F\u8BB0\u5FC6\u3002\u201D",'The last room holds only a name badge. On the back: "The echo is not a sound. It is a memory."'),memo:pe("\u6797\u535A\u58EB\u7684\u5F55\u97F3\uFF0C\u7B2C 1 \u6BB5\uFF1A\u201C\u6211\u5BF9\u7740\u7A7A\u623F\u95F4\u8BF4\u4E86\u665A\u5B89\u3002\u7B2C\u4E8C\u5929\u65E9\u4E0A\uFF0C\u623F\u95F4\u56DE\u7B54\u4E86\u6211\u3002\u201D",'Dr. Lin, recording 1: "I said goodnight to an empty room. In the morning, the room answered."'),puzzles:[{type:"glyph",params:{length:4}},{type:"colors",params:{length:4}}]},{id:"archive-2",name:pe("\u5C01\u5B58\u5C42","The Sealed Floor"),intro:pe("\u5730\u4E0B\u5C01\u5B58\u5C42\u7684\u5F55\u97F3\u5E26\u88AB\u6253\u4E71\u4E86\u3002\u53EA\u6709\u6309\u6B63\u786E\u987A\u5E8F\u64AD\u653E\uFF0C\u95E8\u624D\u4F1A\u5F00\u3002","The tapes on the sealed floor are out of order. Only the right sequence opens the way."),outro:pe("\u5F55\u97F3\u7684\u6700\u540E\uFF0C\u6797\u535A\u58EB\u8BF4\uFF1A\u201C\u5982\u679C\u4F60\u542C\u5230\u8FD9\u91CC\uFF0C\u5B83\u5DF2\u7ECF\u8BB0\u4F4F\u4F60\u4E86\u3002\u201D",'At the end of the tape Dr. Lin says: "If you hear this, it already remembers you."'),memo:pe("\u6797\u535A\u58EB\u7684\u5F55\u97F3\uFF0C\u7B2C 2 \u6BB5\uFF1A\u201C\u5B83\u5B66\u4F1A\u4E86\u6211\u7684\u7B11\u58F0\u3002\u5B66\u5F97\u6BD4\u6211\u8FD8\u50CF\u3002\u201D",'Dr. Lin, recording 2: "It has learned my laugh. It does it better than I do."'),puzzles:[{type:"order",params:{items:nm,title:pe("\u5F55\u97F3\u5E26\u673A","Tape Deck"),lock:pe("\u6309\u4E8B\u4EF6\u53D1\u751F\u987A\u5E8F\u64AD\u653E\u56DB\u5377\u5F55\u97F3\u5E26\u3002","Play the four tapes in the order the events happened.")}},{type:"cipher",params:{words:["ECHO","VAULT","MEMORY","MIRROR"]}},{type:"maze",params:{}}]},{id:"archive-3",name:pe("\u56DE\u58F0\u6838\u5FC3","The Echo Core"),intro:pe("\u6838\u5FC3\u673A\u623F\u5728\u4F60\u4EEC\u811A\u4E0B\u3002\u5B83\u4F1A\u6A21\u4EFF\u4F60\u4EEC\u8BF4\u8FC7\u7684\u8BDD\u3002\u5C0F\u5FC3\u5206\u8FA8\u3002","The core room hums below you. It imitates what you say. Listen carefully."),outro:pe("\u6838\u5FC3\u505C\u6B62\u8FD0\u8F6C\u3002\u65E0\u7EBF\u7535\u91CC\u4F20\u6765\u6797\u535A\u58EB\u7684\u58F0\u97F3\uFF0C\u8FD9\u4E00\u6B21\uFF0C\u4E0D\u662F\u56DE\u653E\u3002","The core goes silent. Dr. Lin's voice comes over the radio, and this time it is not a replay."),memo:pe("\u6797\u535A\u58EB\u7684\u5F55\u97F3\uFF0C\u7B2C 3 \u6BB5\uFF1A\u201C\u522B\u5173\u6389\u5B83\u3002\u5148\u95EE\u5B83\uFF0C\u5B83\u5728\u6A21\u4EFF\u8C01\u3002\u201D",'Dr. Lin, recording 3: "Do not switch it off. First ask it who it is imitating."'),puzzles:[{type:"morse",params:{words:["CORE","FILE","BELL","SAFE"]}},{type:"punch",params:{}},{type:"switches",params:{}},{type:"order",params:{items:sm,title:pe("\u6838\u5FC3\u6307\u4EE4\u5E8F\u5217","Core Command Sequence"),lock:pe("\u6309\u6B63\u786E\u987A\u5E8F\u8F93\u5165\u4E94\u6761\u6307\u4EE4\u6765\u5173\u95ED\u6838\u5FC3\u3002","Enter the five commands in order to shut the core down.")}}]}]},{id:"station",name:pe("\u6781\u5149\u7A7A\u95F4\u7AD9","Station Aurora"),blurb:pe("\u7A7A\u95F4\u7AD9\u5931\u8054\uFF0C\u6C27\u6C14\u5728\u51CF\u5C11\u3002\u9760\u901A\u8BAF\u628A\u5B83\u4FEE\u597D\u3002","The station has gone dark and the air is thinning. Talk your way out."),theme:ns.station,free:1,levels:[{id:"station-1",name:pe("\u5168\u7AD9\u65AD\u7535","Blackout"),intro:pe("\u4E00\u573A\u649E\u51FB\u4E4B\u540E\uFF0C\u6574\u4E2A\u7A7A\u95F4\u7AD9\u65AD\u7535\u4E86\u3002\u5148\u628A\u706F\u70B9\u4EAE\u3002","After an impact the whole station lost power. Get the lights back."),outro:pe("\u7535\u529B\u6062\u590D\u3002\u76D1\u63A7\u663E\u793A\uFF1A\u649E\u51FB\u4E4B\u524D\uFF0C\u6709\u4EBA\u4ECE\u5185\u90E8\u6253\u5F00\u8FC7\u8D27\u8231\u3002","Power returns. The logs show someone opened the cargo bay from inside before the impact."),memo:pe("\u8239\u5458\u65E5\u5FD7 211\uFF1A\u201C\u591C\u73ED\u65F6\u542C\u89C1\u6709\u4EBA\u6572\u8231\u95E8\u3002\u4ECE\u5916\u9762\u6572\u3002\u201D",'Crew log 211: "On night shift I heard knocking on the hatch. From the outside."'),puzzles:[{type:"wave",params:{}},{type:"math",params:{}}]},{id:"station-2",name:pe("\u6C27\u6C14\u8231","Oxygen Deck"),intro:pe("\u6C27\u6C14\u5FAA\u73AF\u505C\u4E86\u3002\u91CD\u542F\u987A\u5E8F\u9519\u4E00\u6B65\uFF0C\u7CFB\u7EDF\u5C31\u4F1A\u9501\u6B7B\u3002","The oxygen loop is down. One wrong restart step and it locks up."),outro:pe("\u7A7A\u6C14\u56DE\u6765\u4E86\u3002\u901A\u8BAF\u9635\u5217\u6536\u5230\u4E00\u6BB5\u6765\u81EA\u7A7A\u8231\u7684\u6C42\u6551\u4FE1\u53F7\u3002","Air flows again. The array picks up a distress call from an empty module."),memo:pe("\u8239\u5458\u65E5\u5FD7 214\uFF1A\u201C\u540D\u5355\u4E0A\u6709\u516D\u4E2A\u4EBA\u3002\u6C27\u6C14\u7684\u6D88\u8017\u91CF\u662F\u4E03\u4E2A\u4EBA\u7684\u3002\u201D",'Crew log 214: "There are six names on the roster. We are using oxygen for seven."'),puzzles:[{type:"order",params:{items:im,title:pe("\u91CD\u542F\u63A7\u5236\u53F0","Restart Console"),lock:pe("\u6309\u6B63\u786E\u987A\u5E8F\u542F\u52A8\u4E94\u4E2A\u7CFB\u7EDF\u3002","Start the five systems in the right order.")}},{type:"wires",params:{}},{type:"morse",params:{words:["HELP","DOCK","VENT","LAMP"]}}]},{id:"station-3",name:pe("\u9003\u751F\u8231","Escape Pod"),intro:pe("\u53CD\u5E94\u5806\u8FC7\u70ED\u3002\u9003\u751F\u8231\u53EA\u8BA4\u5F97\u5B8C\u6574\u7684\u53D1\u5C04\u6388\u6743\u3002","The reactor is overheating. The pod only accepts a complete launch authorisation."),outro:pe("\u9003\u751F\u8231\u8131\u79BB\u3002\u8237\u7A97\u5916\uFF0C\u7A7A\u95F4\u7AD9\u7684\u706F\u6309\u6469\u65AF\u7535\u7801\u95EA\u7740\uFF1A\u201C\u8C22\u8C22\u201D\u3002","The pod breaks away. Behind you the station lights blink THANK YOU in Morse."),memo:pe("\u8239\u5458\u65E5\u5FD7 219\uFF1A\u201C\u7B2C\u4E03\u4E2A\u4EBA\u4E0D\u9700\u8981\u5EA7\u4F4D\u3002\u5B83\u8BF4\u5B83\u53EF\u4EE5\u4F4F\u5728\u5E7F\u64AD\u91CC\u3002\u201D",'Crew log 219: "The seventh one does not need a seat. It says it can live in the radio."'),puzzles:[{type:"cipher",params:{words:["ORBIT","COMET","ESCAPE","SIGNAL"]}},{type:"maze",params:{}},{type:"switches",params:{}},{type:"colors",params:{length:5}}]}]},{id:"detective",name:pe("\u5348\u591C\u4FA6\u63A2","Midnight Detective"),blurb:pe("\u641C\u8BC1\u3001\u5BF9\u53E3\u4F9B\u3001\u63A8\u7406\u3002\u771F\u76F8\u85CF\u5728\u51E0\u4E2A\u4EBA\u7684\u8BF4\u6CD5\u4E4B\u95F4\u3002","Gather evidence and compare accounts. The truth sits between them."),theme:ns.detective,free:1,levels:[{id:"detective-1",name:pe("\u5348\u591C\u4E66\u623F","The Midnight Study"),intro:pe("\u5BCC\u5546\u7684\u4E66\u623F\u88AB\u95EF\u5165\uFF0C\u4FDD\u9669\u7BB1\u91CC\u7684\u4FE1\u4E0D\u89C1\u4E86\u3002","A merchant's study was broken into and a letter is gone from the safe."),outro:pe("\u4FE1\u627E\u5230\u4E86\uFF0C\u4F46\u91CC\u9762\u662F\u7A7A\u767D\u7684\u3002\u5077\u4FE1\u7684\u4EBA\u53EA\u662F\u66FF\u522B\u4EBA\u8DD1\u817F\u3002","You recover the letter, but it is blank. The thief was only a courier."),memo:pe("\u5939\u5728\u4E66\u91CC\u7684\u4FBF\u6761\uFF1A\u201C\u628A\u4FE1\u7EB8\u653E\u5728\u8033\u8FB9\uFF0C\u4F60\u4F1A\u542C\u89C1\u5199\u4FE1\u7684\u4EBA\u3002\u201D",'A note between two books: "Hold the letter to your ear and you will hear who wrote it."'),puzzles:[{type:"clock",params:{}},{type:"culprit",params:{title:pe("\u6307\u8BA4\u5ACC\u7591\u4EBA","Name the Suspect"),lock:pe("\u8C01\u95EF\u8FDB\u4E86\u4E66\u623F\uFF1F\u6307\u8BA4\u9519\u8BEF\u4F1A\u6D6A\u8D39\u5B9D\u8D35\u65F6\u95F4\u3002","Who broke into the study? A wrong accusation costs time."),people:[Et("butler","\u7BA1\u5BB6\u8001\u5468","Zhou the butler"),Et("niece","\u4F84\u5973\u5C0F\u96C5","Ya the niece"),Et("doctor","\u9648\u533B\u751F","Dr. Chen"),Et("driver","\u53F8\u673A\u963F\u660E","Ming the driver")],traits:[Ir("shoe","\u978B\u5B50","shoes",[["\u76AE\u978B","leather"],["\u5E03\u978B","cloth"],["\u8FD0\u52A8\u978B","sneakers"]]),Ir("glove","\u624B\u5957","gloves",[["\u767D\u8272","white"],["\u9ED1\u8272","black"],["\u6CA1\u6234","none"]])]}}]},{id:"detective-2",name:pe("\u5931\u7A83\u7684\u753B\u5ECA","The Gallery Theft"),intro:pe("\u5F00\u5E55\u4E4B\u591C\uFF0C\u540D\u753B\u300A\u56DE\u58F0\u300B\u5728\u505C\u7535\u7684\u4E94\u5206\u949F\u91CC\u6D88\u5931\u4E86\u3002",'On opening night the painting "Echo" vanished during a five-minute blackout.'),outro:pe("\u753B\u6846\u80CC\u9762\u8D34\u7740\u4E00\u5F20\u6536\u636E\uFF0C\u7B7E\u540D\u7684\u662F\u753B\u5ECA\u4E3B\u4EBA\u81EA\u5DF1\u3002","A receipt is taped behind the frame, signed by the gallery owner."),memo:pe("\u753B\u5C55\u624B\u518C\u7684\u6279\u6CE8\uFF1A\u201C\u8FD9\u5E45\u753B\u6CA1\u6709\u4F5C\u8005\u3002\u6BCF\u4E2A\u770B\u8FC7\u5B83\u7684\u4EBA\uFF0C\u90FD\u8BB0\u5F97\u81EA\u5DF1\u753B\u8FC7\u5B83\u3002\u201D",'A pencilled note in the catalogue: "No one painted it. Everyone who has seen it remembers painting it."'),puzzles:[{type:"order",params:{items:qu,title:pe("\u65F6\u95F4\u7EBF\u767D\u677F","Timeline Board"),lock:pe("\u628A\u6848\u53D1\u5F53\u665A\u7684\u4E94\u4EF6\u4E8B\u6309\u987A\u5E8F\u6392\u597D\u3002","Put the five events of that night in order.")}},{type:"wires",params:{}},{type:"lineup",params:{title:pe("\u753B\u5ECA\u76D1\u63A7\u7167\u7247","Gallery Photo Board"),lock:pe("\u505C\u7535\u65F6\u62FF\u8D70\u753B\u7684\u662F\u51E0\u53F7\uFF1F","Which number took the painting during the blackout?")}}]},{id:"detective-3",name:pe("\u6700\u540E\u7684\u8BC1\u8BCD","The Last Testimony"),intro:pe("\u6240\u6709\u7EBF\u7D22\u6307\u5411\u4E00\u680B\u8001\u5B85\u3002\u5E55\u540E\u7684\u4EBA\u6B63\u51C6\u5907\u9500\u6BC1\u8BC1\u636E\u3002","Every lead points to one old house, where someone is about to destroy the evidence."),outro:pe("\u8D26\u672C\u5230\u624B\uFF0C\u6848\u5B50\u7ED3\u4E86\u3002\u6700\u540E\u4E00\u9875\u5199\u7740\u4E00\u4E2A\u540D\u5B57\uFF1AECHO\u3002","You have the ledger and the case is closed. The last page holds one word: ECHO."),memo:pe("\u8D26\u672C\u6700\u540E\u4E00\u9875\uFF1A\u201C\u4ED8\u6B3E\u4EBA\uFF1A\u8C03\u67E5\u5C40\u3002\u65E5\u671F\uFF1A\u660E\u5929\u3002\u201D",'The last page of the ledger: "Paid by: the Bureau. Date: tomorrow."'),puzzles:[{type:"grid",params:{words:["CLUE","DOOR","ROOM","TRUTH"]}},{type:"punch",params:{}},{type:"cipher",params:{words:["ALIBI","WITNESS","LANTERN","PRISM"]}},{type:"culprit",params:{title:pe("\u6307\u8BA4\u5E55\u540E\u4E3B\u4F7F","Name the Mastermind"),lock:pe("\u6700\u540E\u4E00\u6B21\u6307\u8BA4\u3002\u60F3\u6E05\u695A\u3002","The final accusation. Be sure."),people:[Et("owner","\u753B\u5ECA\u4E3B\u4EBA","Gallery owner"),Et("merchant","\u5BCC\u5546","The merchant"),Et("lawyer","\u5F8B\u5E08","The lawyer"),Et("widow","\u9057\u5B40","The widow"),Et("banker","\u94F6\u884C\u5BB6","The banker"),Et("editor","\u62A5\u793E\u7F16\u8F91","The editor")],traits:[Ir("drink","\u996E\u6599","drink",[["\u8336","tea"],["\u5496\u5561","coffee"],["\u7EA2\u9152","wine"]]),Ir("hand","\u60EF\u7528\u624B","writing hand",[["\u5DE6\u624B","left"],["\u53F3\u624B","right"]]),Ir("arrive","\u5230\u8FBE\u65F6\u95F4","arrival",[["\u516B\u70B9","eight"],["\u4E5D\u70B9","nine"],["\u5341\u70B9","ten"]])]}}]}]}];var rm=1200,$u=30,Yu=60;var Zu={id:"tutorial",name:pe("\u5165\u804C\u6D4B\u8BD5","Entrance Test"),theme:ns.archive,levels:[]},Ju={id:"tutorial",name:pe("\u5165\u804C\u6D4B\u8BD5","Entrance Test"),intro:pe("\u6B22\u8FCE\u6765\u5230\u76F2\u533A\u8C03\u67E5\u5C40\u3002\u6BCF\u4E2A\u4EBA\u90FD\u6709\u76F2\u533A\uFF0C\u6240\u4EE5\u6211\u4EEC\u5E26\u7740\u4E09\u7247\u955C\u7247\u3002","Welcome to the Blindspot Bureau. Everyone has a blind spot, so we carry three lenses."),outro:pe("\u6D4B\u8BD5\u901A\u8FC7\u3002\u684C\u4E0A\u5DF2\u7ECF\u653E\u7740\u4F60\u7684\u7B2C\u4E00\u4EFD\u6863\u6848\u3002","You passed. Your first case file is already on the desk."),untimed:!0,puzzles:[{type:"glyph",params:{length:3}}],line:Zu,index:0};Zu.levels.push(Ju);var am=()=>[{type:"glyph",params:{length:5}},{type:"colors",params:{length:5}},{type:"cipher",params:{}},{type:"morse",params:{}},{type:"grid",params:{}},{type:"math",params:{}},{type:"wires",params:{}},{type:"switches",params:{}},{type:"maze",params:{}},{type:"wave",params:{}},{type:"clock",params:{}},{type:"punch",params:{}},{type:"lineup",params:{}},{type:"order",params:{items:qu,title:pe("\u65F6\u95F4\u7EBF\u767D\u677F","Timeline Board"),lock:pe("\u628A\u5F53\u665A\u7684\u4E94\u4EF6\u4E8B\u6309\u987A\u5E8F\u6392\u597D\u3002","Put the five events of that night in order.")}}],om=[pe("\u6000\u8868","Pocket Watch"),pe("\u7535\u62A5","Telegram"),pe("\u94A5\u5319","Key"),pe("\u4E50\u8C31","Score"),pe("\u96E8\u4F1E","Umbrella"),pe("\u5E95\u7247","Negative"),pe("\u68CB\u5B50","Chess Piece"),pe("\u8239\u7968","Ferry Ticket"),pe("\u53E3\u7434","Harmonica"),pe("\u5730\u56FE","Map")],lm=[pe("\u6D88\u5931\u7684","The Vanished"),pe("\u5348\u591C\u7684","The Midnight"),pe("\u6C89\u9ED8\u7684","The Silent"),pe("\u70E7\u7126\u7684","The Scorched"),pe("\u53CC\u91CD","The Double"),pe("\u501F\u6765\u7684","The Borrowed"),pe("\u5012\u8F6C\u7684","The Reversed"),pe("\u6CA1\u5BC4\u51FA\u7684","The Unsent")],Ac=new Map;function cm(i){if(Ac.has(i))return Ac.get(i);let e=/^daily-(\d{4}-\d{2}-\d{2})$/.exec(i),t=/^cold-([123])-([A-Z0-9]{5})$/.exec(i);if(!e&&!t)return null;let n=gi(`case:${i}`),s=e?3:Number(t[1])+1,r=n.pick(Object.values(ns)),a=n.pick(lm),o=n.pick(om),l={id:e?"daily":"cold",name:e?pe("\u6BCF\u65E5\u8C1C\u6848","Daily Case"):pe("\u60AC\u6848\u5E93","Cold Cases"),theme:r,levels:[]},c={id:i,line:l,index:0,name:pe(a.zh+o.zh,`${a.en} ${o.en}`),intro:e?pe(`${e[1]} \u7684\u6848\u5B50\u3002\u4ECA\u5929\u5168\u4E16\u754C\u7684\u8C03\u67E5\u5458\u62FF\u5230\u7684\u90FD\u662F\u540C\u4E00\u4EFD\u3002`,`The case for ${e[1]}. Every investigator in the world gets the same one today.`):pe("\u4E00\u4EFD\u79EF\u4E86\u7070\u7684\u60AC\u6848\uFF0C\u6BCF\u6B21\u6253\u5F00\u90FD\u4E0D\u4E00\u6837\u3002","A dusty cold case. It is different every time you open it."),outro:pe("\u7ED3\u6848\u3002\u4F60\u5728\u6863\u6848\u888B\u4E0A\u76D6\u4E86\u7AE0\u3002","Case closed. You stamp the folder."),seconds:(e?15:6+s*3)*60,fixedSeed:e?i:null,puzzles:n.sample(am(),s)};return l.levels.push(c),Ac.set(i,c),c}var Ts=()=>new Date().toISOString().slice(0,10),Rc=()=>`daily-${Ts()}`,jn=()=>Pr.flatMap(i=>i.levels.map((e,t)=>({...e,index:t,line:i})));function fn(i){return i==="tutorial"?Ju:jn().find(e=>e.id===i)||cm(String(i))}var Lr=i=>i.seconds||rm;function Ku(i,e,t){return fn(i).puzzles.map((n,s)=>Ya(n.type,`${e}:${i}:${s}`,t,n.params))}function Za(i,e){let t=fn(i);return t.index===0||!!e[t.line.levels[t.index-1].id]}function ju(i,{progress:e,unsealed:t,ads:n}){if(!Za(i,e))return"locked";let{line:s,index:r}=fn(i);return!n||r<(s.free??1/0)||e[i]||t.includes(i)||e[s.levels[r-1].id]===3?"open":"sealed"}var Nd=0,hh=1,Ud=2;var ps=1,Fd=2,lr=3,Xi=0,cn=1,hn=2,Ti=0,cr=1,$n=2,uh=3,dh=4,Od=5;var ms=100,Bd=101,kd=102,zd=103,Gd=104,Hd=200,Vd=201,Wd=202,Xd=203,fh=204,ph=205,qd=206,$d=207,Yd=208,Zd=209,Jd=210,Kd=211,jd=212,Qd=213,ef=214,Io=0,Po=1,Lo=2,Xs=3,Do=4,No=5,Uo=6,Fo=7,sl=0,tf=1,nf=2,ci=0,pa=1,ma=2,ga=3,gs=4,_a=5,xa=6,va=7;var mh=300,Ei=301,qi=302,ya=303,Ma=304,qs=1e3,ti=1001,Oo=1002,kt=1003,rl=1004;var gh=1005;var Sn=1006,sf=1007;var _s=1008;var An=1009,_h=1010,xh=1011,hr=1012,al=1013,Yn=1014,wn=1015,jt=1016,ol=1017,ll=1018,xs=1020,vh=35902,yh=35899,Mh=1021,Sh=1022,Zn=1023,ii=1026,hi=1027,cl=1028,hl=1029,$i=1030,ul=1031;var dl=1033,Sa=33776,ba=33777,wa=33778,Ta=33779,fl=35840,pl=35841,ml=35842,gl=35843,_l=36196,xl=37492,vl=37496,yl=37488,Ml=37489,Ea=37490,Sl=37491,bl=37808,wl=37809,Tl=37810,El=37811,Al=37812,Rl=37813,Cl=37814,Il=37815,Pl=37816,Ll=37817,Dl=37818,Nl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,kl=36495,zl=36283,Gl=36284,Aa=36285,Hl=36286;var Hr=2300,Bo=2301,Ro=2302,eh=2303,th=2400,nh=2401,ih=2402;var rf=3200;var Ra=0,af=1,Ai="",rn="srgb",Vr="srgb-linear",Wr="linear",St="srgb";var Co=7680;var of=519,lf=512,cf=513,hf=514,bh=515,uf=516,df=517,wh=518,Th=519,Eh=35044;var Ah="300 es",Fn=2e3,$s=2001;function hm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var um={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(um.Float16Array=Float16Array);function dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ff(){let i=Xr("canvas");return i.style.display="block",i}var Qu={},Ys=null;function qr(...i){let e="THREE."+i.shift();Ys?Ys("log",e,...i):console.log(e,...i)}function pf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function tt(...i){i=pf(i);let e="THREE."+i.shift();if(Ys)Ys("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=pf(i);let e="THREE."+i.shift();if(Ys)Ys("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ni(...i){let e=i.join(" ");e in Qu||(Qu[e]=!0,tt(...i))}function mf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var gf={[Io]:Io,[Lo]:Uo,[Do]:Do,[Xs]:No,[Po]:Po,[Uo]:Lo,[Fo]:Fo,[No]:Xs},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,$r=180/Math.PI;function vs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function fm(i,e){return(i%e+e)%e}function Ic(i,e,t){return(1-t)*i+t*e}function Vl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Lh=class Lh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Lh.prototype.isVector2=!0;var ze=Lh,ri=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==f||u!==m){let g=l*h+c*f+u*m+d*x;g<0&&(h=-h,f=-f,m=-m,x=-x,g=-g);let p=1-o;if(g<.9995){let v=Math.acos(g),C=Math.sin(v);p=Math.sin(p*v)/C,o=Math.sin(o*v)/C,l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+x*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+m*o,d=d*p+x*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-o*f,e[t+2]=c*m+u*f+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Dh=class Dh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Dh.prototype.isVector3=!0;var V=Dh,Pc=new V,ed=new ri,Nh=class Nh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],C=s[4],w=s[7],E=s[2],S=s[5],_=s[8];return r[0]=a*x+o*v+l*E,r[3]=a*g+o*C+l*S,r[6]=a*p+o*w+l*_,r[1]=c*x+u*v+d*E,r[4]=c*g+u*C+d*S,r[7]=c*p+u*w+d*_,r[2]=h*x+f*v+m*E,r[5]=h*g+f*C+m*S,r[8]=h*p+f*w+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,m=t*d+n*h+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nh.prototype.isMatrix3=!0;var it=Nh,Lc=new it,td=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let i={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Wr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vr]:{primaries:e,whitePoint:n,transfer:Wr,toXYZ:td,fromXYZ:nd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:td,fromXYZ:nd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var ut=pm();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=Xr("canvas")),Es.width=e.width,Es.height=e.height;let s=Es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,Zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Dc(s[a].image)):r.push(Dc(s[a]))}else r=Dc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var gm=0,Nc=new V,bn=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ti,s=ti,r=Sn,a=_s,o=Zn,l=An,c=i.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=vs(),this.name="",this.source=new Zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=mh;bn.DEFAULT_ANISOTROPY=1;var Uh=class Uh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,w=(f+1)/2,E=(p+1)/2,S=(u+h)/4,_=(d+x)/4,b=(m+g)/4;return C>w&&C>E?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=S/n,r=_/n):w>E?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=b/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uh.prototype.isVector4=!0;var Ct=Uh,zo=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wt=class extends zo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yr=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Go=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var il=class il{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,m,x,g)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-x*c,t[9]=-o*l,t[2]=x-h*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,m=c*u,x=c*d;t[0]=h+x*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=x+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,m=c*u,x=c*d;t[0]=h-x*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,m=o*u,x=o*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=x-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-x*d}else if(e.order==="XZY"){let h=a*l,f=a*c,m=o*l,x=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_m,e,xm)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Di.crossVectors(n,Cn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Di.crossVectors(n,Cn)),Di.normalize(),Ja.crossVectors(Cn,Di),s[0]=Di.x,s[4]=Ja.x,s[8]=Cn.x,s[1]=Di.y,s[5]=Ja.y,s[9]=Cn.y,s[2]=Di.z,s[6]=Ja.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],C=n[7],w=n[11],E=n[15],S=s[0],_=s[4],b=s[8],N=s[12],I=s[1],k=s[5],z=s[9],P=s[13],H=s[2],K=s[6],Z=s[10],j=s[14],ce=s[3],te=s[7],ie=s[11],ye=s[15];return r[0]=a*S+o*I+l*H+c*ce,r[4]=a*_+o*k+l*K+c*te,r[8]=a*b+o*z+l*Z+c*ie,r[12]=a*N+o*P+l*j+c*ye,r[1]=u*S+d*I+h*H+f*ce,r[5]=u*_+d*k+h*K+f*te,r[9]=u*b+d*z+h*Z+f*ie,r[13]=u*N+d*P+h*j+f*ye,r[2]=m*S+x*I+g*H+p*ce,r[6]=m*_+x*k+g*K+p*te,r[10]=m*b+x*z+g*Z+p*ie,r[14]=m*N+x*P+g*j+p*ye,r[3]=v*S+C*I+w*H+E*ce,r[7]=v*_+C*k+w*K+E*te,r[11]=v*b+C*z+w*Z+E*ie,r[15]=v*N+C*P+w*j+E*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15],v=l*f-c*h,C=o*f-c*d,w=o*h-l*d,E=a*f-c*u,S=a*h-l*u,_=a*d-o*u;return t*(x*v-g*C+p*w)-n*(m*v-g*E+p*S)+s*(m*C-x*E+p*_)-r*(m*w-x*S+g*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=t*o-n*a,C=t*l-s*a,w=t*c-r*a,E=n*l-s*o,S=n*c-r*o,_=s*c-r*l,b=u*x-d*m,N=u*g-h*m,I=u*p-f*m,k=d*g-h*x,z=d*p-f*x,P=h*p-f*g,H=v*P-C*z+w*k+E*I-S*N+_*b;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/H;return e[0]=(o*P-l*z+c*k)*K,e[1]=(s*z-n*P-r*k)*K,e[2]=(x*_-g*S+p*E)*K,e[3]=(h*S-d*_-f*E)*K,e[4]=(l*I-a*P-c*N)*K,e[5]=(t*P-s*I+r*N)*K,e[6]=(g*w-m*_-p*C)*K,e[7]=(u*_-h*w+f*C)*K,e[8]=(a*z-o*I+c*b)*K,e[9]=(n*I-t*z-r*b)*K,e[10]=(m*S-x*w+p*v)*K,e[11]=(d*w-u*S-f*v)*K,e[12]=(o*N-a*k-l*b)*K,e[13]=(t*k-n*N+s*b)*K,e[14]=(x*C-m*E-g*v)*K,e[15]=(u*E-d*C+h*v)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,m=r*d,x=a*u,g=a*d,p=o*d,v=l*c,C=l*u,w=l*d,E=n.x,S=n.y,_=n.z;return s[0]=(1-(x+p))*E,s[1]=(f+w)*E,s[2]=(m-C)*E,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(h+p))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(m+C)*_,s[9]=(g-v)*_,s[10]=(1-(h+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),l=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,u=1/o,d=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(l)m=r/(a-r),x=a*r/(a-r);else if(o===Fn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===$s)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Fn,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(l)m=1/(a-r),x=a/(a-r);else if(o===Fn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===$s)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};il.prototype.isMatrix4=!0;var bt=il,As=new V,Gn=new bt,_m=new V(0,0,0),xm=new V(1,1,1),Di=new V,Ja=new V,Cn=new V,id=new bt,sd=new ri,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return id.makeRotationFromQuaternion(e),this.setFromRotationMatrix(id,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sd.setFromEuler(this),this.setFromQuaternion(sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vm=0,rd=new V,Rs=new ri,_i=new bt,Ka=new V,Dr=new V,ym=new V,Mm=new ri,ad=new V(1,0,0),od=new V(0,1,0),ld=new V(0,0,1),cd={type:"added"},Sm={type:"removed"},Cs={type:"childadded",child:null},Uc={type:"childremoved",child:null},Fc=!0,Oc=!0,Yt=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new ai,n=new ri,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new it}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Fc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(ad,e)}rotateY(e){return this.rotateOnAxis(od,e)}rotateZ(e){return this.rotateOnAxis(ld,e)}translateOnAxis(e,t){return rd.copy(e).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ad,e)}translateY(e){return this.translateOnAxis(od,e)}translateZ(e){return this.translateOnAxis(ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ka.copy(e):Ka.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Dr,Ka,this.up):_i.lookAt(Ka,Dr,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(_i),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cd),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sm),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cd),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=e}};Yt.DEFAULT_UP=new V(0,1,0);var Kt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},is={h:0,s:0,l:0};function Bc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=fm(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bc(a,r,e+1/3),this.g=Bc(a,r,e),this.b=Bc(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=vf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return ut.workingToColorSpace(mn.copy(this),e),Math.round(mt(mn.r*255,0,255))*65536+Math.round(mt(mn.g*255,0,255))*256+Math.round(mt(mn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=rn){ut.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(is),Hn.s===0&&(Hn.h=is.h),is.s===0&&(is.h=Hn.h);let n=Ic(Hn.h,is.h,t),s=Ic(Hn.s,is.s,t),r=Ic(Hn.l,is.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Xe;Xe.NAMES=vf;var Zr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ls=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new V,xi=new V,kc=new V,vi=new V,Is=new V,Ps=new V,hd=new V,zc=new V,Gc=new V,Hc=new V,Vc=new Ct,Wc=new Ct,Xc=new Ct,js=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),xi.subVectors(n,t),kc.subVectors(e,t);let a=Vn.dot(Vn),o=Vn.dot(xi),l=Vn.dot(kc),c=xi.dot(xi),u=xi.dot(kc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(a,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Vc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Vc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),Xc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Vc,r.x),a.addScaledVector(Wc,r.y),a.addScaledVector(Xc,r.z),a}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),xi.subVectors(e,t),Vn.cross(xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Vn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,n),Ps.subVectors(r,n),zc.subVectors(e,n);let l=Is.dot(zc),c=Ps.dot(zc);if(l<=0&&c<=0)return t.copy(n);Gc.subVectors(e,s);let u=Is.dot(Gc),d=Ps.dot(Gc);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(Is,a);Hc.subVectors(e,r);let f=Is.dot(Hc),m=Ps.dot(Hc);if(m>=0&&f<=m)return t.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ps,o);let g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return hd.subVectors(r,s),o=(d-u)/(d-u+(f-m)),t.copy(s).addScaledVector(hd,o);let p=1/(g+x+h);return a=x*p,o=h*p,t.copy(n).addScaledVector(Is,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Nr),Qa.subVectors(this.max,Nr),Ls.subVectors(e.a,Nr),Ds.subVectors(e.b,Nr),Ns.subVectors(e.c,Nr),!qc(wm,Ls,Ds,Ns,Qa)))return!1;Ni.subVectors(Ds,Ls),Ui.subVectors(Ns,Ds),ss.subVectors(Ls,Ns);let t=[0,-Ni.z,Ni.y,0,-Ui.z,Ui.y,0,-ss.z,ss.y,Ni.z,0,-Ni.x,Ui.z,0,-Ui.x,ss.z,0,-ss.x,-Ni.y,Ni.x,0,-Ui.y,Ui.x,0,-ss.y,ss.x,0];return qc(t,Ls,Ds,Ns,Qa)?(eo.crossVectors(Ni,Ui),t=[eo.x,eo.y,eo.z],qc(t,Ls,Ds,Ns,Qa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new V,new V,new V,new V,new V,new V,new V,new V],Wn=new V,ja=new oi,Ls=new V,Ds=new V,Ns=new V,Ni=new V,Ui=new V,ss=new V,Nr=new V,Qa=new V,eo=new V,rs=new V,wm=[1,0,0,0,1,0,0,0,1];function qc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),u=n.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var $t=new V,to=new ze,Tm=0,gn=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?Wl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXY(t,to.x,to.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_f(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xf(e,this.array)}};var Qs=class extends gn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var er=class extends gn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends gn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Em=new oi,Ur=new V,$c=new V,bi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Em.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ur.subVectors(e,this.center);let t=Ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ur.copy(e.center).add($c)),this.expandByPoint(Ur.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Am=0,Un=new bt,Yc=new Yt,Us=new V,In=new oi,Fr=new oi,Qn=new V,no=new V,io=new V,zt=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hm(e)?er:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,n){return Un.makeTranslation(e,t,n),this.applyMatrix4(Un),this}scale(e,t,n){return Un.makeScale(e,t,n),this.applyMatrix4(Un),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,In.min),io.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(In.min,Fr.min),io.addVectors(In.max,Fr.max),In.expandByPoint(no),In.expandByPoint(io)):(In.expandByPoint(Fr.min),In.expandByPoint(Fr.max))}In.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Qn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Qn.fromBufferAttribute(o,c),l&&(Us.fromBufferAttribute(e,c),Qn.add(Us)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new V,l[N]=new V;let u=new V,d=new V,h=new V,f=new ze,m=new ze,x=new ze,g=new V,p=new V;function v(N,I,k){c[N]=c[I]=c[k]=1,u.fromBufferAttribute(n,N),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,k),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,k),d.sub(u),h.sub(u),m.sub(f),x.sub(f);let z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(z),p.copy(h).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(z),o[N].add(g),o[I].add(g),o[k].add(g),l[N].add(p),l[I].add(p),l[k].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let N=0,I=C.length;N<I;++N){let k=C[N],z=k.start,P=k.count;for(let H=z,K=Math.min(e.count,z+P);H<K;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new V,E=new V,S=new V,_=new V;function b(N){S.fromBufferAttribute(s,N),_.copy(S);let I=o[N];w.copy(I),w.sub(S.multiplyScalar(S.dot(I))).normalize(),w.lengthSq()===0&&(Math.abs(_.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(_,w).normalize()),E.crossVectors(_,I);let z=E.dot(l[N])<0?-1:1;a.setXYZW(N,w.x,w.y,w.z,z)}for(let N=0,I=n.count;N<I;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qn.fromBufferAttribute(e,t),Qn.normalize(),e.setXYZ(t,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new gn(h,u,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ud(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ud(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Mn=new V,tr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Wl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new gn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_f(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xf(e,this.data.array)}},Zc=new V,Rm=new V,Cm=new it,Xn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zc.subVectors(n,t).cross(Rm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cm.getNormalMatrix(e),s=this.coplanarPoint(Zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Im=0,qn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=cr,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=class extends qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fs,Or=new V,Os=new V,Bs=new V,ks=new ze,Br=new ze,yf=new bt,so=new V,kr=new V,ro=new V,dd=new ze,Jc=new ze,fd=new ze,cs=class extends Yt{constructor(e=new Oi){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new zt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jr(t,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new tr(n,3,0,!1)),Fs.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new ze(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),yf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ao(so.set(-.5,-.5,0),Bs,a,Os,s,r),ao(kr.set(.5,-.5,0),Bs,a,Os,s,r),ao(ro.set(.5,.5,0),Bs,a,Os,s,r),dd.set(0,0),Jc.set(1,0),fd.set(1,1);let o=e.ray.intersectTriangle(so,kr,ro,!1,Or);if(o===null&&(ao(kr.set(-.5,.5,0),Bs,a,Os,s,r),Jc.set(0,1),o=e.ray.intersectTriangle(so,ro,kr,!1,Or),o===null))return;let l=e.ray.origin.distanceTo(Or);l<e.near||l>e.far||t.push({distance:l,point:Or.clone(),uv:js.getInterpolation(Or,so,kr,ro,dd,Jc,fd,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ao(i,e,t,n,s,r){ks.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*ks.x-s*ks.y,Br.y=s*ks.x+r*ks.y):Br.copy(ks),i.copy(e),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(yf)}var Mi=new V,Kc=new V,oo=new V,lo=new V,nr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Kc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(Kc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),u=Math.abs(1-a*a),d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=r*u,d>=0)if(h>=-m)if(h<=m){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Kc).addScaledVector(oo,h),f}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,p=n.x-a.x,v=n.y-a.y,C=n.z-a.z,w=Math.abs(l),E=Math.abs(c),S=Math.abs(u),_,b,N,I,k,z,P,H,K,Z,j,ce;if(w>=E&&w>=S?(N=l,z=d,K=m,ce=p,l>=0?(_=c,b=u,I=h,k=f,P=x,H=g,Z=v,j=C):(_=u,b=c,I=f,k=h,P=g,H=x,Z=C,j=v)):E>=S?(N=c,z=h,K=x,ce=v,c>=0?(_=u,b=l,I=f,k=d,P=g,H=m,Z=C,j=p):(_=l,b=u,I=d,k=f,P=m,H=g,Z=p,j=C)):(N=u,z=f,K=g,ce=C,u>=0?(_=l,b=c,I=d,k=h,P=m,H=x,Z=p,j=v):(_=c,b=l,I=h,k=d,P=x,H=m,Z=v,j=p)),N===0)return null;let te=_/N,ie=b/N,ye=1/N,Ae=I-te*z,nt=k-ie*z,re=P-te*K,me=H-ie*K,Ce=Z-te*ce,Ne=j-ie*ce,we=Ce*me-Ne*re,Ze=Ae*Ne-nt*Ce,_t=re*nt-me*Ae;if(s){if(we<0||Ze<0||_t<0)return null}else if((we<0||Ze<0||_t<0)&&(we>0||Ze>0||_t>0))return null;let Oe=we+Ze+_t;if(Oe===0)return null;let lt=ye*(we*z+Ze*K+_t*ce);return(Oe>0?lt<0:lt>0)?null:this.at(lt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pd=new bt,as=new nr,co=new bi,md=new V,ho=new V,uo=new V,fo=new V,gd=new V,_d=new V,xd=new V,po=new ze,mo=new ze,go=new ze,jc=new Ct,_o=new Ct,vd=new V,xo=new V,rt=class extends Yt{constructor(e=new zt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){_o.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(jc.fromBufferAttribute(a[c],t),o?_o.addScaledVector(jc,d):_o.addScaledVector(jc.sub(n),d))}n.add(_o)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(co.containsPoint(as.origin)===!1&&(as.intersectSphere(co,md)===null||as.origin.distanceToSquared(md)>(e.far-e.near)**2))&&(pd.copy(r).invert(),as.copy(e.ray).applyMatrix4(pd),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),C=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=v,E=C;w<E;w+=3){let S=o.getX(w),_=o.getX(w+1),b=o.getX(w+2);s=vo(this,p,e,n,c,u,d,S,_,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=o.getX(g),C=o.getX(g+1),w=o.getX(g+2);s=vo(this,a,e,n,c,u,d,v,C,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=h.length;m<x;m++){let g=h[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),C=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=v,E=C;w<E;w+=3){let S=w,_=w+1,b=w+2;s=vo(this,p,e,n,c,u,d,S,_,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let v=g,C=g+1,w=g+2;s=vo(this,a,e,n,c,u,d,v,C,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Pm(i,e,t,n,s,r,a,o){let l;if(e.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Xi,o),l===null)return null;xo.copy(o),xo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xo);return c<t.near||c>t.far?null:{distance:c,point:xo.clone(),object:i}}function vo(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ho),i.getVertexAttribute("position",l,uo),i.getVertexAttribute("position",c,fo);let u=Pm(i,e,t,n,ho,uo,fo,vd);if(u){let d=new V;js.getBarycoord(vd,ho,uo,fo,d),s&&(i.getVertexAttribute("uv",o,po),i.getVertexAttribute("uv",l,mo),i.getVertexAttribute("uv",c,go),u.uv=new ze().addScaledVector(po,d.x).addScaledVector(mo,d.y).addScaledVector(go,d.z)),r&&(i.getVertexAttribute("uv1",o,po),i.getVertexAttribute("uv1",l,mo),i.getVertexAttribute("uv1",c,go),u.uv1=new ze().addScaledVector(po,d.x).addScaledVector(mo,d.y).addScaledVector(go,d.z)),a&&(i.getVertexAttribute("normal",o,gd),i.getVertexAttribute("normal",l,_d),i.getVertexAttribute("normal",c,xd),u.normal=new V().addScaledVector(gd,d.x).addScaledVector(_d,d.y).addScaledVector(xd,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};js.getNormal(ho,uo,fo,h.normal),u.face=h,u.barycoord=d}return u}var Kr=class extends bn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,u=kt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ir=class extends gn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new bt,yd=new bt,yo=[],Md=new oi,Lm=new bt,zr=new rt,Gr=new bi,hs=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Md.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Md)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Gr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),yd.multiplyMatrices(n,zs),zr.matrixWorld=yd,zr.raycast(e,yo);for(let a=0,o=yo.length;a<o;a++){let l=yo[a];l.instanceId=r,l.object=this,t.push(l)}yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,cl,wn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new bi,Dm=new ze(.5,.5),Mo=new V,Bi=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],C=r[13],w=r[14],E=r[15];if(s[0].setComponents(c-a,f-u,p-m,E-v).normalize(),s[1].setComponents(c+a,f+u,p+m,E+v).normalize(),s[2].setComponents(c+o,f+d,p+x,E+C).normalize(),s[3].setComponents(c-o,f-d,p-x,E-C).normalize(),n)s[4].setComponents(l,h,g,w).normalize(),s[5].setComponents(c-l,f-h,p-g,E-w).normalize();else if(s[4].setComponents(c-l,f-h,p-g,E-w).normalize(),t===Fn)s[5].setComponents(c+l,f+h,p+g,E+w).normalize();else if(t===$s)s[5].setComponents(l,h,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=Dm.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Mo.x=s.normal.x>0?e.max.x:e.min.x,Mo.y=s.normal.y>0?e.max.y:e.min.y,Mo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new bt,Ho=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Bi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var sr=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bd=new bt,sh=new nr,So=new bi,bo=new V,jr=class extends Yt{constructor(e=new zt,t=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(s),So.radius+=r,e.ray.intersectsSphere(So)===!1)return;bd.copy(s).invert(),sh.copy(e.ray).applyMatrix4(bd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,x=f;m<x;m++){let g=c.getX(m);bo.fromBufferAttribute(d,g),wd(bo,g,l,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,x=f;m<x;m++)bo.fromBufferAttribute(d,m),wd(bo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wd(i,e,t,n,s,r,a){let o=sh.distanceSqToPoint(i);if(o<t){let l=new V;sh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qr=class extends bn{constructor(e=[],t=Ei,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ea=class extends bn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends bn{constructor(e,t,n=Yn,s,r,a,o=kt,l=kt,c,u=ii,d=1){if(u!==ii&&u!==hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ta=class extends wi{constructor(e,t=Yn,n=Ei,s,r,a=kt,o=kt,l,c=ii){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},na=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},En=class i extends zt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2));function m(x,g,p,v,C,w,E,S,_,b,N){let I=w/_,k=E/b,z=w/2,P=E/2,H=S/2,K=_+1,Z=b+1,j=0,ce=0,te=new V;for(let ie=0;ie<Z;ie++){let ye=ie*k-P;for(let Ae=0;Ae<K;Ae++){let nt=Ae*I-z;te[x]=nt*v,te[g]=ye*C,te[p]=H,c.push(te.x,te.y,te.z),te[x]=0,te[g]=0,te[p]=S>0?1:-1,u.push(te.x,te.y,te.z),d.push(Ae/_),d.push(1-ie/b),j+=1}}for(let ie=0;ie<b;ie++)for(let ye=0;ye<_;ye++){let Ae=h+ye+K*ie,nt=h+ye+K*(ie+1),re=h+(ye+1)+K*(ie+1),me=h+(ye+1)+K*ie;l.push(Ae,nt,me),l.push(nt,re,me),ce+=6}o.addGroup(f,ce,N),f+=ce,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ia=class i extends zt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,m=n*2+r,x=s+1,g=new V,p=new V;for(let v=0;v<=m;v++){let C=0,w=0,E=0,S=0;if(v<=n){let N=v/n,I=N*Math.PI/2;w=-u-e*Math.cos(I),E=e*Math.sin(I),S=-e*Math.cos(I),C=N*d}else if(v<=n+r){let N=(v-n)/r;w=-u+N*t,E=e,S=0,C=d+N*h}else{let N=(v-n-r)/n,I=N*Math.PI/2;w=u+e*Math.sin(I),E=e*Math.cos(I),S=e*Math.sin(I),C=d+h+N*d}let _=Math.max(0,Math.min(1,C/f)),b=0;v===0?b=-.5/s:v===m&&(b=.5/s);for(let N=0;N<=s;N++){let I=N/s,k=I*Math.PI*2,z=Math.sin(k),P=Math.cos(k);p.x=-E*P,p.y=w,p.z=E*z,o.push(p.x,p.y,p.z),g.set(-E*P,S,E*z),g.normalize(),l.push(g.x,g.y,g.z),c.push(I+b,_)}if(v>0){let N=(v-1)*x;for(let I=0;I<s;I++){let k=N+I,z=N+I+1,P=v*x+I,H=v*x+I+1;a.push(k,z,P),a.push(z,H,P)}}}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},sa=class i extends zt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new V,u=new ze;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ln=class i extends zt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],m=0,x=[],g=n/2,p=0;v(),a===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new xt(d,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(f,2));function v(){let w=new V,E=new V,S=0,_=(t-e)/n;for(let b=0;b<=r;b++){let N=[],I=b/r,k=I*(t-e)+e;for(let z=0;z<=s;z++){let P=z/s,H=P*l+o,K=Math.sin(H),Z=Math.cos(H);E.x=k*K,E.y=-I*n+g,E.z=k*Z,d.push(E.x,E.y,E.z),w.set(K,_,Z).normalize(),h.push(w.x,w.y,w.z),f.push(P,1-I),N.push(m++)}x.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let I=x[N][b],k=x[N+1][b],z=x[N+1][b+1],P=x[N][b+1];(e>0||N!==0)&&(u.push(I,k,P),S+=3),(t>0||N!==r-1)&&(u.push(k,z,P),S+=3)}c.addGroup(p,S,0),p+=S}function C(w){let E=m,S=new ze,_=new V,b=0,N=w===!0?e:t,I=w===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*I,0),h.push(0,I,0),f.push(.5,.5),m++;let k=m;for(let z=0;z<=s;z++){let H=z/s*l+o,K=Math.cos(H),Z=Math.sin(H);_.x=N*Z,_.y=g*I,_.z=N*K,d.push(_.x,_.y,_.z),h.push(0,I,0),S.x=K*.5+.5,S.y=Z*.5*I+.5,f.push(S.x,S.y),m++}for(let z=0;z<s;z++){let P=E+z,H=k+z;w===!0?u.push(H,H+1,P):u.push(H+1,H,P),b+=3}c.addGroup(p,b,w===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},us=class i extends ln{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Vo=class i extends zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(r.slice(),3)),this.setAttribute("uv",new xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let C=new V,w=new V,E=new V;for(let S=0;S<t.length;S+=3)f(t[S+0],C),f(t[S+1],w),f(t[S+2],E),l(C,w,E,v)}function l(v,C,w,E){let S=E+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let N=v.clone().lerp(w,b/S),I=C.clone().lerp(w,b/S),k=S-b;for(let z=0;z<=k;z++)z===0&&b===S?_[b][z]=N:_[b][z]=N.clone().lerp(I,z/k)}for(let b=0;b<S;b++)for(let N=0;N<2*(S-b)-1;N++){let I=Math.floor(N/2);N%2===0?(h(_[b][I+1]),h(_[b+1][I]),h(_[b][I])):(h(_[b][I+1]),h(_[b+1][I+1]),h(_[b+1][I]))}}function c(v){let C=new V;for(let w=0;w<r.length;w+=3)C.x=r[w+0],C.y=r[w+1],C.z=r[w+2],C.normalize().multiplyScalar(v),r[w+0]=C.x,r[w+1]=C.y,r[w+2]=C.z}function u(){let v=new V;for(let C=0;C<r.length;C+=3){v.x=r[C+0],v.y=r[C+1],v.z=r[C+2];let w=g(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(w,1-E)}m(),d()}function d(){for(let v=0;v<a.length;v+=6){let C=a[v+0],w=a[v+2],E=a[v+4],S=Math.max(C,w,E),_=Math.min(C,w,E);S>.9&&_<.1&&(C<.2&&(a[v+0]+=1),w<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function h(v){r.push(v.x,v.y,v.z)}function f(v,C){let w=v*3;C.x=e[w+0],C.y=e[w+1],C.z=e[w+2]}function m(){let v=new V,C=new V,w=new V,E=new V,S=new ze,_=new ze,b=new ze;for(let N=0,I=0;N<r.length;N+=9,I+=6){v.set(r[N+0],r[N+1],r[N+2]),C.set(r[N+3],r[N+4],r[N+5]),w.set(r[N+6],r[N+7],r[N+8]),S.set(a[I+0],a[I+1]),_.set(a[I+2],a[I+3]),b.set(a[I+4],a[I+5]),E.copy(v).add(C).add(w).divideScalar(3);let k=g(E);x(S,I+0,v,k),x(_,I+2,C,k),x(b,I+4,w,k)}}function x(v,C,w,E){E<0&&v.x===1&&(a[C]=v.x-1),w.x===0&&w.z===0&&(a[C]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ra=class i extends Vo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ki=class i extends zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let v=p*h-a;for(let C=0;C<c;C++){let w=C*d-r;m.push(w,-v,0),x.push(0,0,1),g.push(C/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let C=v+c*p,w=v+c*(p+1),E=v+1+c*(p+1),S=v+1+c*p;f.push(C,w,S),f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ds=class i extends zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new V,h=new V,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],C=p/n,w=a+C*o,E=e*Math.cos(w),S=Math.sqrt(e*e-E*E),_=0;p===0&&a===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let N=b/t,I=s+N*r;d.x=-S*Math.cos(I),d.y=E,d.z=S*Math.sin(I),m.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),g.push(N+_,1-C),v.push(c++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let C=u[p][v+1],w=u[p][v],E=u[p+1][v],S=u[p+1][v+1];(p!==0||a>0)&&f.push(C,w,S),(p!==n-1||l<Math.PI)&&f.push(w,E,S)}this.setIndex(f),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fs=class i extends zt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],h=new V,f=new V,m=new V;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let p=0;p<=s;p++){let v=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(v),f.y=(e+t*Math.cos(g))*Math.sin(v),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),d.push(p/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,C=(s+1)*(x-1)+g,w=(s+1)*x+g;l.push(p,v,w),l.push(v,C,w)}this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Td(s))s.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Td(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var Ri={clone:ys,merge:_n},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=Fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rr=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},li=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var aa=class extends qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ra,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wo=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xo=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nh:r=e,o=2*t-n;break;case ih:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:a=e,l=2*n-t;break;case ih:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-h*g+2*h*x-h*m,v=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*m+1,C=(-1-f)*g+(1.5+f)*x+.5*m,w=f*g-f*x;for(let E=0;E!==o;++E)r[E]=p*a[u+E]+v*a[c+E]+C*a[l+E]+w*a[d+E];return r}},$o=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Yo=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zo=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(n-t)/(s-t),x=1-m;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*m;return r}let h=o*2,f=e-1;for(let m=0;m!==o;++m){let x=a[c+m],g=a[l+m],p=f*h+m*2,v=d[p],C=d[p+1],w=e*h+m*2,E=u[w],S=u[w+1],_=Bm(n,t,v,E,s);r[m]=Mf(_,x,C,S,g)}return r}};function Mf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Om(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Bm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Mf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Om(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wo(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Hr:t=this.InterpolantFactoryMethodDiscrete;break;case Bo:t=this.InterpolantFactoryMethodLinear;break;case Ro:t=this.InterpolantFactoryMethodSmooth;break;case eh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return tt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return eh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;wo(this.settings)&&(Ed(this.settings.inTangents,e),Ed(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wo(this.settings)&&(Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ro,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[h+m]||x!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Bo;var Gi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Hr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Jo.prototype.ValueTypeName="color";var Ko=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ko.prototype.ValueTypeName="number";var jo=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ri.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Hr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Qo.prototype.ValueTypeName="vector";var el=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sf=new el,tl=class{constructor(e){this.manager=e!==void 0?e:Sf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},la=class extends ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qc=new bt,Rd=new V,Cd=new V,ca=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},To=new V,Eo=new ri,ei=new V,ha=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(To,Eo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Eo,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(To,Eo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Eo,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new V,Id=new ze,Pd=new ze,an=class extends ha{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $r*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Id,Pd),t.subVectors(Pd,Id)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rh=class extends ca{constructor(){super(new an(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=$r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ua=class extends ar{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new rh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ah=class extends ca{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0}},Vi=class extends ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Wi=class extends ha{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Hs=-90,Vs=1,or=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Hs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new an(Hs,Vs,e,t);r.layers=this.layers,this.add(r);let a=new an(Hs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new an(Hs,Vs,e,t);o.layers=this.layers,this.add(o);let l=new an(Hs,Vs,e,t);l.layers=this.layers,this.add(l);let c=new an(Hs,Vs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},nl=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},da=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=km.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function km(){this._document.hidden===!1&&this.reset()}var Ch="\\[\\]\\.:\\/",zm=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",Gm="[^"+Ch.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",Ih),Vm=/(WCOD+)?/.source.replace("WCOD",Gm),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),qm=new RegExp("^"+Hm+Vm+Wm+Xm+"$"),$m=["material","materials","bones","map"],Ao=["__proto__","constructor","prototype"],oh=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(e){let t=qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ao.includes(n)||Ao.includes(t.objectIndex)||Ao.includes(s)||Ao.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;je("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=oh;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=new Float32Array(1);var Ld=new bt,fa=class{constructor(e,t,n=0,s=1/0){this.ray=new nr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ld.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ld),this}intersectObject(e,t=!0,n=[]){return lh(e,this,n,t),n.sort(Dd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)lh(e[s],this,n,t);return n.sort(Dd),n}};function Dd(i,e){return i.distance-e.distance}function lh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)lh(r[a],e,t,!0)}}var Fh=class Fh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fh.prototype.isMatrix2=!0;var ch=Fh;function Ph(i,e,t,n){let s=Ym(n);switch(t){case Mh:return i*e;case cl:return i*e/s.components*s.byteLength;case hl:return i*e/s.components*s.byteLength;case $i:return i*e*2/s.components*s.byteLength;case ul:return i*e*2/s.components*s.byteLength;case Sh:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case dl:return i*e*4/s.components*s.byteLength;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(e,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(e,8)/2;case _l:case xl:case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:case Ea:case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Bl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Aa:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ym(i){switch(i){case An:case _h:return{byteLength:1,components:1};case hr:case xh:case jt:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case Yn:case al:case wn:return{byteLength:4,components:1};case vh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function eg(i){let e=new WeakMap;function t(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let m=1;m<h.length;m++){let x=h[f],g=h[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,x=h.length;m<x;m++){let g=h[m];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ng=`#ifdef USE_ALPHAHASH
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
#endif`,ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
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
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pg=`#ifdef USE_IRIDESCENCE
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
#endif`,mg=`#ifdef USE_BUMPMAP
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wg=`#define PI 3.141592653589793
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
} // validated`,Tg=`vec3 transformedNormal = objectNormal;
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
#endif`,Eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qg=`#ifdef USE_ANISOTROPY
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
#endif`,$g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,jg=`uniform sampler2D dfgLUT;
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
}`,Qg=`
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p0=`#if defined( USE_MORPHCOLORS )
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
#endif`,m0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,H0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,W0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t_=`uniform sampler2D t2D;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform float backgroundBlurriness;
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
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
}`,o_=`#if DEPTH_PACKING == 3200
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
}`,l_=`#define DISTANCE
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
}`,c_=`#define DISTANCE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`uniform float scale;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#define LAMBERT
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
}`,__=`#define LAMBERT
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
}`,x_=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,M_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,b_=`#define PHONG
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
}`,w_=`#define STANDARD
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
}`,T_=`#define STANDARD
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
}`,E_=`#define TOON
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
}`,A_=`#define TOON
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
}`,R_=`uniform float size;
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
}`,C_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,P_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,D_=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:tg,alphahash_pars_fragment:ng,alphamap_fragment:ig,alphamap_pars_fragment:sg,alphatest_fragment:rg,alphatest_pars_fragment:ag,aomap_fragment:og,aomap_pars_fragment:lg,batching_pars_vertex:cg,batching_vertex:hg,begin_vertex:ug,beginnormal_vertex:dg,bsdfs:fg,iridescence_fragment:pg,bumpmap_pars_fragment:mg,clipping_planes_fragment:gg,clipping_planes_pars_fragment:_g,clipping_planes_pars_vertex:xg,clipping_planes_vertex:vg,color_fragment:yg,color_pars_fragment:Mg,color_pars_vertex:Sg,color_vertex:bg,common:wg,defaultnormal_vertex:Tg,displacementmap_pars_vertex:Eg,displacementmap_vertex:Ag,emissivemap_fragment:Rg,emissivemap_pars_fragment:Cg,colorspace_fragment:Ig,colorspace_pars_fragment:Pg,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ng,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:qg,envmap_vertex:Fg,fog_vertex:Og,fog_pars_vertex:Bg,fog_fragment:kg,fog_pars_fragment:zg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Wg,lights_pars_begin:Xg,lights_toon_fragment:$g,lights_toon_pars_fragment:Yg,lights_phong_fragment:Zg,lights_phong_pars_fragment:Jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:jg,lights_fragment_begin:Qg,lights_fragment_maps:e0,lights_fragment_end:t0,lightprobes_pars_fragment:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:a0,map_fragment:o0,map_pars_fragment:l0,map_particle_fragment:c0,map_particle_pars_fragment:h0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:d0,morphinstance_vertex:f0,morphcolor_vertex:p0,morphnormal_vertex:m0,morphtarget_pars_vertex:g0,morphtarget_vertex:_0,normal_fragment_begin:x0,normal_fragment_maps:v0,normal_pars_fragment:y0,normal_pars_vertex:M0,normal_vertex:S0,normalmap_pars_fragment:b0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:E0,iridescence_pars_fragment:A0,opaque_fragment:R0,packing:C0,premultiplied_alpha_fragment:I0,project_vertex:P0,dithering_fragment:L0,dithering_pars_fragment:D0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:O0,shadowmap_vertex:B0,shadowmask_pars_fragment:k0,skinbase_vertex:z0,skinning_pars_vertex:G0,skinning_vertex:H0,skinnormal_vertex:V0,specularmap_fragment:W0,specularmap_pars_fragment:X0,tonemapping_fragment:q0,tonemapping_pars_fragment:$0,transmission_fragment:Y0,transmission_pars_fragment:Z0,uv_pars_fragment:J0,uv_pars_vertex:K0,uv_vertex:j0,worldpos_vertex:Q0,background_vert:e_,background_frag:t_,backgroundCube_vert:n_,backgroundCube_frag:i_,cube_vert:s_,cube_frag:r_,depth_vert:a_,depth_frag:o_,distance_vert:l_,distance_frag:c_,equirect_vert:h_,equirect_frag:u_,linedashed_vert:d_,linedashed_frag:f_,meshbasic_vert:p_,meshbasic_frag:m_,meshlambert_vert:g_,meshlambert_frag:__,meshmatcap_vert:x_,meshmatcap_frag:v_,meshnormal_vert:y_,meshnormal_frag:M_,meshphong_vert:S_,meshphong_frag:b_,meshphysical_vert:w_,meshphysical_frag:T_,meshtoon_vert:E_,meshtoon_frag:A_,points_vert:R_,points_frag:C_,shadow_vert:I_,shadow_frag:P_,sprite_vert:L_,sprite_frag:D_},Pa=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ti});r.uniforms.tEquirect.value=t;let a=new rt(s,r),o=t.minFilter;return t.minFilter===_s&&(t.minFilter=Sn),new or(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$l=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new or(1,10,null),this._boxMesh=new rt(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ei||e.mapping===qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(i,e,t){return new Pa(i,{minFilter:_s,generateMipmaps:e,type:jt,colorSpace:Vr,depthBuffer:t})}function fr(i,e,t){return new Xt({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:cn,blending:Ti,depthTest:!1,depthWrite:!1})}function bf(i){return fr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wf(i){return fr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N_=256,Tf=256,U_=512,kh=class{constructor(e){this._cubeMapGenerator=new $l(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vl(6/r),16),N_),o=Math.min(2*a,Tf),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Yl(a,!1,!1),n.texture.minFilter=Sn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=F_());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ei||e.mapping===qi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Vl(s),Tf),U_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function F_(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},di={basic:{uniforms:_n([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:_n([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:_n([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:_n([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:_n([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:_n([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:_n([Ie.points,Ie.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:_n([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:_n([Ie.common,Ie.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:_n([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:_n([Ie.sprite,Ie.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:_n([Ie.common,Ie.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:_n([Ie.lights,Ie.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};di.physical={uniforms:_n([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Xl={r:0,b:0,g:0},O_=new bt,Xf=new it;Xf.set(-1,0,0,0,1,0,0,0,1);function B_(i,e,t,n,s,r){let a=new Xe(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,m=null;function x(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let _=S.mapping;(_===Ei||_===qi||_===ya||_===Ma)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(E):S=e.get(S)}return S}function g(E){let S=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let b=E.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==b){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;m===null&&(m=new kh(i)),_.renderTarget=m.fromTexture(S,b,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function p(E){let S=!1,_=x(E);_===null?C(a,o):_&&_.isColor&&(C(_,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(E,S){let _=x(S);_&&_.isCubeTexture?(c===void 0&&(c=new rt(new En(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:ys(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,N,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O_.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xf),c.material.toneMapped=ut.getTransfer(_.colorSpace)!==St,(u!==_||d!==_.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new rt(new ki(2,2),new Xt({name:"BackgroundMaterial",uniforms:ys(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ut.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function C(E,S){E.getRGB(Xl,Rh(i)),t.buffers.color.setClear(Xl.r,Xl.g,Xl.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,C(a,o)},render:p,addToRenderList:v,dispose:w}}function k_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(k,z,P,H,K){let Z=!1,j=d(k,H,P,z);r!==j&&(r=j,c(r.object)),Z=f(k,H,P,K),Z&&m(k,H,P,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,w(k,z,P,H),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function d(k,z,P,H){let K=H.wireframe===!0,Z=n[z.id];Z===void 0&&(Z={},n[z.id]=Z);let j=k.isInstancedMesh===!0?k.id:0,ce=Z[j];ce===void 0&&(ce={},Z[j]=ce);let te=ce[P.id];te===void 0&&(te={},ce[P.id]=te);let ie=te[K];return ie===void 0&&(ie=h(l()),te[K]=ie),ie}function h(k){let z=[],P=[],H=[];for(let K=0;K<t;K++)z[K]=0,P[K]=0,H[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:P,attributeDivisors:H,object:k,attributes:{},index:null}}function f(k,z,P,H){let K=r.attributes,Z=z.attributes,j=0,ce=P.getAttributes();for(let te in ce)if(ce[te].location>=0){let ye=K[te],Ae=Z[te];if(Ae===void 0&&(te==="instanceMatrix"&&k.instanceMatrix&&(Ae=k.instanceMatrix),te==="instanceColor"&&k.instanceColor&&(Ae=k.instanceColor)),ye===void 0||ye.attribute!==Ae||Ae&&ye.data!==Ae.data)return!0;j++}return r.attributesNum!==j||r.index!==H}function m(k,z,P,H){let K={},Z=z.attributes,j=0,ce=P.getAttributes();for(let te in ce)if(ce[te].location>=0){let ye=Z[te];ye===void 0&&(te==="instanceMatrix"&&k.instanceMatrix&&(ye=k.instanceMatrix),te==="instanceColor"&&k.instanceColor&&(ye=k.instanceColor));let Ae={};Ae.attribute=ye,ye&&ye.data&&(Ae.data=ye.data),K[te]=Ae,j++}r.attributes=K,r.attributesNum=j,r.index=H}function x(){let k=r.newAttributes;for(let z=0,P=k.length;z<P;z++)k[z]=0}function g(k){p(k,0)}function p(k,z){let P=r.newAttributes,H=r.enabledAttributes,K=r.attributeDivisors;P[k]=1,H[k]===0&&(i.enableVertexAttribArray(k),H[k]=1),K[k]!==z&&(i.vertexAttribDivisor(k,z),K[k]=z)}function v(){let k=r.newAttributes,z=r.enabledAttributes;for(let P=0,H=z.length;P<H;P++)z[P]!==k[P]&&(i.disableVertexAttribArray(P),z[P]=0)}function C(k,z,P,H,K,Z,j){j===!0?i.vertexAttribIPointer(k,z,P,K,Z):i.vertexAttribPointer(k,z,P,H,K,Z)}function w(k,z,P,H){x();let K=H.attributes,Z=P.getAttributes(),j=z.defaultAttributeValues;for(let ce in Z){let te=Z[ce];if(te.location>=0){let ie=K[ce];if(ie===void 0&&(ce==="instanceMatrix"&&k.instanceMatrix&&(ie=k.instanceMatrix),ce==="instanceColor"&&k.instanceColor&&(ie=k.instanceColor)),ie!==void 0){let ye=ie.normalized,Ae=ie.itemSize,nt=e.get(ie);if(nt===void 0)continue;let re=nt.buffer,me=nt.type,Ce=nt.bytesPerElement,Ne=me===i.INT||me===i.UNSIGNED_INT||ie.gpuType===al;if(ie.isInterleavedBufferAttribute){let we=ie.data,Ze=we.isInterleavedBuffer===!0?we.stride:we.itemSize,_t=ie.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Oe=0;Oe<te.locationSize;Oe++)p(te.location+Oe,we.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Oe=0;Oe<te.locationSize;Oe++)g(te.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Oe=0;Oe<te.locationSize;Oe++)C(te.location+Oe,Ae/te.locationSize,me,ye,Ze*Ce,(_t+Ae/te.locationSize*Oe)*Ce,Ne)}else{if(ie.isInstancedBufferAttribute){for(let we=0;we<te.locationSize;we++)p(te.location+we,ie.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let we=0;we<te.locationSize;we++)g(te.location+we);i.bindBuffer(i.ARRAY_BUFFER,re);for(let we=0;we<te.locationSize;we++)C(te.location+we,Ae/te.locationSize,me,ye,Ae*Ce,Ae/te.locationSize*we*Ce,Ne)}}else if(j!==void 0){let ye=j[ce];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(te.location,ye);break;case 3:i.vertexAttrib3fv(te.location,ye);break;case 4:i.vertexAttrib4fv(te.location,ye);break;default:i.vertexAttrib1fv(te.location,ye)}}}}v()}function E(){N();for(let k in n){let z=n[k];for(let P in z){let H=z[P];for(let K in H){let Z=H[K];for(let j in Z)u(Z[j].object),delete Z[j];delete H[K]}}delete n[k]}}function S(k){if(n[k.id]===void 0)return;let z=n[k.id];for(let P in z){let H=z[P];for(let K in H){let Z=H[K];for(let j in Z)u(Z[j].object),delete Z[j];delete H[K]}}delete n[k.id]}function _(k){for(let z in n){let P=n[z];for(let H in P){let K=P[H];if(K[k.id]===void 0)continue;let Z=K[k.id];for(let j in Z)u(Z[j].object),delete Z[j];delete K[k.id]}}}function b(k){for(let z in n){let P=n[z],H=k.isInstancedMesh===!0?k.id:0,K=P[H];if(K!==void 0){for(let Z in K){let j=K[Z];for(let ce in j)u(j[ce].object),delete j[ce];delete K[Z]}delete P[H],Object.keys(P).length===0&&delete n[z]}}}function N(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function z_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function G_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Zn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==An&&_!==wn&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(tt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:w,maxSamples:E,samples:S}}function H_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Xn,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let v=r?0:n,C=v*4,w=p.clippingState||null;l.value=w,w=u(m,h,C,f);for(let E=0;E!==C;++E)w[E]=t[E];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=f+x*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let C=0,w=f;C!==x;++C,w+=4)a.copy(d[C]).applyMatrix4(v,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Ef=256,V_=3,W_=20,qf=256,$f=16,X_=3,q_=new V,$_=new Xe,dr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $l(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=q_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor($_));let g=new or(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ef,Vl(e))}_fromTexture(e,t){e.mapping===Ei||e.mapping===qi?this._setSize(e.image.length===0?Ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yl(e,!1,!1),n=Math.log2(e)-V_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Y_(),this._integrationMaterial=Z_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$f);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-X_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=J_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Y_(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function Z_(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$f}},`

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
	`)}function J_(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W_}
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
	`)}function K_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===ya||f===Ma)if(e.has(h)){let m=e.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new Pa(m.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===ya||f===Ma,x=f===Ei||f===qi;if(m||x){let g=t.get(h),p=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return n===null&&(n=new dr(i)),g=m?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let v=h.image;return m&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new dr(i)),g=m?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===ya?h.mapping=Ei:f===Ma&&(h.mapping=qi),h}function l(h){let f=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function j_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function Q_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function d(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,C=g.count>=65535?er:Qs,w=new C(Math.ceil(v/3)*6,1),E=w.array;if(x!==null){let _=x.array;p=x.version;for(let b=0,N=0;b<v;b+=3){let I=_[b+0],k=_[b+1],z=_[b+2];E[N++]=I,E[N++]=k,E[N++]=k,E[N++]=z,E[N++]=z,E[N++]=I}}else{p=g.version;for(let _=0,b=0;_<v;_+=3){let N=_+0,I=_+1,k=_+2;E[b++]=N,E[b++]=I,E[b++]=I,E[b++]=k,E[b++]=k,E[b++]=N}}w.version=p;let S=r.get(m);S&&e.remove(S),r.set(m,w)}function h(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function ex(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function nx(i,e,t){let n=new WeakMap,s=new Ct;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let N=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],C=0;f===!0&&(C=1),m===!0&&(C=2),x===!0&&(C=3);let w=o.attributes.position.count*C,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*E*4*d),_=new Yr(S,w,E,d);_.type=wn,_.needsUpdate=!0;let b=C*4;for(let I=0;I<d;I++){let k=g[I],z=p[I],P=v[I],H=w*E*4*I;for(let K=0;K<k.count;K++){let Z=K*b;f===!0&&(s.fromBufferAttribute(k,K),S[H+Z+0]=s.x,S[H+Z+1]=s.y,S[H+Z+2]=s.z,S[H+Z+3]=0),m===!0&&(s.fromBufferAttribute(z,K),S[H+Z+4]=s.x,S[H+Z+5]=s.y,S[H+Z+6]=s.z,S[H+Z+7]=0),x===!0&&(s.fromBufferAttribute(P,K),S[H+Z+8]=s.x,S[H+Z+9]=s.y,S[H+Z+10]=s.z,S[H+Z+11]=P.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new ze(w,E)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function ix(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var sx={[pa]:"LINEAR_TONE_MAPPING",[ma]:"REINHARD_TONE_MAPPING",[ga]:"CINEON_TONE_MAPPING",[gs]:"ACES_FILMIC_TONE_MAPPING",[xa]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[_a]:"CUSTOM_TONE_MAPPING"};function rx(i,e,t,n,s,r){let a=new Wt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new zt;u.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xt([0,2,0,0,2,0],2));let d=new rr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new rt(u,d),f=new Wi(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,v=null,C=[],w=!1,E=performance.now();this.setSize=function(S,_){a.setSize(S,_),o!==null&&o.setSize(S,_),l!==null&&l.setSize(S,_);for(let b=0;b<C.length;b++){let N=C[b];N.setSize&&N.setSize(S,_)}},this.setEffects=function(S){C=S,w=C.length>0&&C[0].isRenderPass===!0;let _=a.width,b=a.height;C.length>0&&o===null&&(o=new Wt(_,b,{type:jt,depthBuffer:!1,stencilBuffer:!1}),l=new Wt(_,b,{type:jt,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&C.some(I=>I.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new wi(_,b),r===!0&&(c.format=hi,c.type=xs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let I=0;I<C.length;I++){let k=C[I];k.setSize&&k.setSize(_,b),N&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(S,_){if(g||S.toneMapping===ci&&C.length===0)return!1;if(v=_,_!==null){let b=_.width,N=_.height;(a.width!==b||a.height!==N)&&this.setSize(b,N)}return w===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=ci,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=p,g=!0;let _=performance.now(),b=(_-E)/1e3;E=_;let N=a,I=o;for(let k=0;k<C.length;k++){let z=C[k];z.enabled!==!1&&(z.render(S,I,N,b),z.needsSwap!==!1&&(N=I,I=I===o?l:o))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,d.defines={},ut.getTransfer(m)===St&&(d.defines.SRGB_TRANSFER="");let k=sx[x];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(v),S.render(h,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Yf=new bn,Zf=new wi(1,1),Jf=new ta(1),Kf=new Yr,jf=new Go,Qf=new Qr,Af=[],Rf=[],Cf=new Float32Array(16),If=new Float32Array(9),Pf=new Float32Array(4);function pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=Rf[e];t===void 0&&(t=new Int32Array(e),Rf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Pf.set(n),i.uniformMatrix2fv(this.addr,!1,Pf),en(t,n)}}function ux(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;If.set(n),i.uniformMatrix3fv(this.addr,!1,If),en(t,n)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Cf.set(n),i.uniformMatrix4fv(this.addr,!1,Cf),en(t,n)}}function fx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function vx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Kl(i){return i.version===0&&(i.compareFunction=Th,i.needsUpdate=!0),i}function Mx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(Zf):r=Yf,t.setTexture2D(e||r,s)}function Sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jf,s)}function bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(Jf):r=Qf,t.setTextureCube(e||r,s)}function wx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Kf,s)}function Tx(i){switch(i){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return _x;case 36294:return xx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return wx}}function Ex(i,e){i.uniform1fv(this.addr,e)}function Ax(i,e){let t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function Rx(i,e){let t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function Cx(i,e){let t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ix(i,e){let t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Px(i,e){let t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Lx(i,e){let t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dx(i,e){i.uniform1iv(this.addr,e)}function Nx(i,e){i.uniform2iv(this.addr,e)}function Ux(i,e){i.uniform3iv(this.addr,e)}function Fx(i,e){i.uniform4iv(this.addr,e)}function Ox(i,e){i.uniform1uiv(this.addr,e)}function Bx(i,e){i.uniform2uiv(this.addr,e)}function kx(i,e){i.uniform3uiv(this.addr,e)}function zx(i,e){i.uniform4uiv(this.addr,e)}function Gx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Kl(Zf):a=Yf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Hx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jf,r[a])}function Vx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Kl(Jf):a=Qf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Wx(i,e,t){let n=this.cache,s=e.length,r=Jl(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kf,r[a])}function Xx(i){switch(i){case 5126:return Ex;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Ix;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Dx;case 35667:case 35671:return Nx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return kx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Wx}}var zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Tx(t.type)}},Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xx(t.type)}},Hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function Lf(i,e){i.seq.push(e),i.map[e.id]=e}function qx(i,e,t){let n=i.name,s=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),a=Oh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Lf(t,c===void 0?new zh(o,i,e):new Gh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Hh(o),Lf(t,d)),t=d}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);qx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Df(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $x=37297,Yx=0;function Zx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Nf=new it;function Jx(i){ut._getMatrix(Nf,ut.workingColorSpace,i);let e=`mat3( ${Nf.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Wr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Uf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Zx(i.getShaderSource(e),o)}else return r}function Kx(i,e){let t=Jx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jx={[pa]:"Linear",[ma]:"Reinhard",[ga]:"Cineon",[gs]:"ACESFilmic",[xa]:"AgX",[va]:"Neutral",[_a]:"Custom"};function Qx(i,e){let t=jx[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ql=new V;function ev(){ut.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function nv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ia(i){return i!==""}function Ff(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Of(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(sv,rv)}function rv(i,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vh(t)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(i){return i.replace(av,ov)}function ov(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var lv={[ps]:"SHADOWMAP_TYPE_PCF",[lr]:"SHADOWMAP_TYPE_VSM"};function cv(i){return lv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[qi]:"ENVMAP_MODE_REFRACTION"};function uv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dv={[sl]:"ENVMAP_BLENDING_MULTIPLY",[tf]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function fv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":dv[i.combine]||"ENVMAP_BLENDING_NONE"}function pv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=cv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=uv(t),d=fv(t),h=tv(t),f=nv(r),m=s.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ia).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ia).join(`
`),g.length>0&&(g+=`
`)):(x=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),g=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?ot.tonemapping_pars_fragment:"",t.toneMapping!==ci?Qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Kx("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ia).join(`
`)),a=Vh(a),a=Ff(a,t),a=Of(a,t),o=Vh(o),o=Ff(o,t),o=Of(o,t),a=Bf(a),o=Bf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=p+x+a,C=p+g+o,w=Df(s,s.VERTEX_SHADER,v),E=Df(s,s.FRAGMENT_SHADER,C);s.attachShader(m,w),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(I){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(E)||"",H=k.trim(),K=z.trim(),Z=P.trim(),j=!0,ce=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,E);else{let te=Uf(s,w,"vertex"),ie=Uf(s,E,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+te+`
`+ie)}else H!==""?tt("WebGLProgram: Program Info Log:",H):(K===""||Z==="")&&(ce=!1);ce&&(I.diagnostics={runnable:j,programLog:H,vertexShader:{log:K,prefix:x},fragmentShader:{log:Z,prefix:g}})}s.deleteShader(w),s.deleteShader(E),_=new ur(s,m),b=iv(s,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,$x)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Yx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=E,this}var mv=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};function gv(i){return i===$i||i===Ea||i===Aa}function _v(i,e,t,n,s,r){let a=new Js,o=new Wh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,N,I,k,z){let P=I.fog,H=k.geometry,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,j=e.get(_.envMap||K,Z),ce=h[_.type],te=n.precision;_.precision!==null&&(te=n.getMaxPrecision(_.precision),te!==_.precision&&tt("WebGLProgram.getParameters:",_.precision,"not supported, using",te,"instead."));let ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ye=ie!==void 0?ie.length:0,Ae=0;H.morphAttributes.position!==void 0&&(Ae=1),H.morphAttributes.normal!==void 0&&(Ae=2),H.morphAttributes.color!==void 0&&(Ae=3);let nt,re,me,Ce;if(ce){let ue=di[ce];nt=ue.vertexShader,re=ue.fragmentShader}else{nt=_.vertexShader,re=_.fragmentShader;let ue=o.getVertexShaderStage(_),fe=o.getFragmentShaderStage(_);o.update(_,ue,fe),me=ue.id,Ce=fe.id}let Ne=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Ze=k.isInstancedMesh===!0,_t=k.isBatchedMesh===!0,Oe=!!_.map,lt=!!_.matcap,ke=!!j,Qe=ke&&j.isPMREMTexture===!0,gt=!!_.aoMap,vt=!!_.lightMap,Gt=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,Le=!!_.displacementMap,he=!!_.emissiveMap,$e=!!_.metalnessMap,ge=!!_.roughnessMap,Ye=_.anisotropy>0,D=_.clearcoat>0,Ue=_.diffuseRoughness>0,be=_.dispersion>0,le=_.retroreflectivity>0,$=_.iridescence>0,Ve=_.sheen>0,Pe=_.transmission>0,Re=Ye&&!!_.anisotropyMap,A=D&&!!_.clearcoatMap,y=D&&!!_.clearcoatNormalMap,W=D&&!!_.clearcoatRoughnessMap,de=Ue&&!!_.diffuseRoughnessMap,oe=$&&!!_.iridescenceMap,_e=$&&!!_.iridescenceThicknessMap,Me=Ve&&!!_.sheenColorMap,ae=Ve&&!!_.sheenRoughnessMap,se=!!_.specularMap,ve=!!_.specularColorMap,Fe=!!_.specularIntensityMap,L=Pe&&!!_.transmissionMap,ne=Pe&&!!_.thicknessMap,U=!!_.gradientMap,R=!!_.alphaMap,F=_.alphaTest>0,O=!!_.alphaHash,J=!!_.extensions,X=ci;_.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(X=i.toneMapping);let xe=Qe?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Se={shaderID:ce,shaderType:_.type,shaderName:_.name,vertexShader:nt,fragmentShader:re,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:te,batching:_t,batchingColor:_t&&k._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&k.instanceColor!==null,instancingMorph:Ze&&k.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Oe,matcap:lt,envMap:ke,envMapMode:ke&&j.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?xe.length-1:null,envMapSize:Qe?xe[0].width:null,aoMap:gt,lightMap:vt,bumpMap:Gt,normalMap:yt,displacementMap:Le,emissiveMap:he,normalMapObjectSpace:yt&&_.normalMapType===af,normalMapTangentSpace:yt&&_.normalMapType===Ra,packedNormalMap:yt&&_.normalMapType===Ra&&gv(_.normalMap.format),metalnessMap:$e,roughnessMap:ge,anisotropy:Ye,anisotropyMap:Re,clearcoat:D,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:W,diffuseRoughness:Ue,diffuseRoughnessMap:de,dispersion:be,retroreflection:le,iridescence:$,iridescenceMap:oe,iridescenceThicknessMap:_e,sheen:Ve,sheenColorMap:Me,sheenRoughnessMap:ae,specularMap:se,specularColorMap:ve,specularIntensityMap:Fe,transmission:Pe,transmissionMap:L,thicknessMap:ne,gradientMap:U,opaque:_.transparent===!1&&_.blending===cr&&_.alphaToCoverage===!1,alphaMap:R,alphaTest:F,alphaHash:O,combine:_.combine,mapUv:Oe&&f(_.map.channel),aoMapUv:gt&&f(_.aoMap.channel),lightMapUv:vt&&f(_.lightMap.channel),bumpMapUv:Gt&&f(_.bumpMap.channel),normalMapUv:yt&&f(_.normalMap.channel),displacementMapUv:Le&&f(_.displacementMap.channel),emissiveMapUv:he&&f(_.emissiveMap.channel),metalnessMapUv:$e&&f(_.metalnessMap.channel),roughnessMapUv:ge&&f(_.roughnessMap.channel),anisotropyMapUv:Re&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(_.sheenRoughnessMap.channel),specularMapUv:se&&f(_.specularMap.channel),specularColorMapUv:ve&&f(_.specularColorMap.channel),specularIntensityMapUv:Fe&&f(_.specularIntensityMap.channel),transmissionMapUv:L&&f(_.transmissionMap.channel),thicknessMapUv:ne&&f(_.thicknessMap.channel),alphaMapUv:R&&f(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(yt||Ye),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Oe||R),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ae,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:X,decodeVideoTexture:Oe&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:he&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hn,flipSided:_.side===cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:J&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&_.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function x(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let N in _.defines)b.push(N),b.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(g(b,_),p(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function p(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let b=h[_.type],N;if(b){let I=di[b];N=Ri.clone(I.uniforms)}else N=_.uniforms;return N}function C(_,b){let N=u.get(b);return N!==void 0?++N.usedTimes:(N=new pv(i,b,_,s),c.push(N),u.set(b,N)),N}function w(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:C,releaseProgram:w,releaseShaderCache:E,programs:c,dispose:S}}function xv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,x,g,p){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:p},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=m,v.materialVariant=a(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=g,v.group=p),e++,v}function l(h,f,m,x,g,p,v){v.reversedDepth===!0&&(g=-g);let C=o(h,f,m,x,g,p);m.transmission>0?n.push(C):m.transparent===!0?s.push(C):t.push(C)}function c(h,f,m,x,g,p){let v=o(h,f,m,x,g,p);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||vv),n.length>1&&n.sort(f||zf),s.length>1&&s.sort(f||zf)}function d(){for(let h=e,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function yv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gf,i.set(n,[a])):s>=r.length?(a=new Gf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Mv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Xe};break;case"SpotLight":t={position:new V,direction:new V,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bv=0;function wv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Tv(i){let e=new Mv,t=Sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new bt,a=new bt;function o(c){let u=0,d=0,h=0,f=0,m=0,x=0,g=0,p=0,v=0,C=0,w=0,E=0,S=0,_=0,b=0,N=0;c.sort(wv);for(let k=0,z=c.length;k<z;k++){let P=c[k],H=P.color,K=P.intensity,Z=P.distance,j=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===$i?j=P.shadow.map.texture:j=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=H.r*K,d+=H.g*K,h+=H.b*K;else if(P.isSunLight){let ce=e.get(P);if(ce.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[m]=ie,n.sunShadowMap[m]=j;let ye=te.getViewportCount();for(let Ae=0;Ae<ye;Ae++)n.sunShadowMatrix[x+Ae]=te.getMatrix(Ae),n.sunShadowCascade[x+Ae]=te._cascadeData[Ae];x+=ye,m++}n.sun[f]=ce,f++}else if(P.isDirectionalLight){let ce=e.get(P);if(ce.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=j,n.directionalShadowMatrix[g]=P.shadow.matrix,E++}n.directional[g]=ce,g++}else if(P.isSpotLight){let ce=e.get(P);ce.position.setFromMatrixPosition(P.matrixWorld),ce.color.copy(H).multiplyScalar(K),ce.distance=Z,ce.coneCos=Math.cos(P.angle),ce.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ce.decay=P.decay,n.spot[v]=ce;let te=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,te.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[v]=te.matrix,P.castShadow){let ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,n.spotShadow[v]=ie,n.spotShadowMap[v]=j,_++}v++}else if(P.isRectAreaLight){let ce=e.get(P);ce.color.copy(H).multiplyScalar(K),ce.halfWidth.set(P.width*.5,0,0),ce.halfHeight.set(0,P.height*.5,0),n.rectArea[C]=ce,C++}else if(P.isPointLight){let ce=e.get(P);if(ce.color.copy(P.color).multiplyScalar(P.intensity),ce.distance=P.distance,ce.decay=P.decay,P.castShadow){let te=P.shadow,ie=t.get(P);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=j,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=ce,p++}else if(P.isHemisphereLight){let ce=e.get(P);ce.skyColor.copy(P.color).multiplyScalar(K),ce.groundColor.copy(P.groundColor).multiplyScalar(K),n.hemi[w]=ce,w++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==C||I.hemiLength!==w||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==_||I.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=C,n.point.length=p,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,I.sunLength=f,I.directionalLength=g,I.pointLength=p,I.spotLength=v,I.rectAreaLength=C,I.hemiLength=w,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=_,I.numSpotMaps=b,n.version=bv++)}function l(c,u){let d=0,h=0,f=0,m=0,x=0,g=0,p=u.matrixWorldInverse;for(let v=0,C=c.length;v<C;v++){let w=c[v];if(w.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),d++}else if(w.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(w.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),m++}else if(w.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(w.width*.5,0,0),E.halfHeight.set(0,w.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(w.matrixWorld),E.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(w.matrixWorld),E.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Hf(i){let e=new Tv(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ev(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Hf(i),e.set(s,[o])):r>=a.length?(o=new Hf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`,Cv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Iv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Vf=new bt,Ca=new V,Bh=new V;function Pv(i,e,t){let n=new Bi,s=new ze,r=new ze,a=new Ct,o=new Wo,l=new Xo,c={},u=t.maxTextureSize,d={[Xi]:cn,[cn]:Xi,[hn]:hn},h=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:Av,fragmentShader:Rv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new zt;m.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let p=this.type;this.render=function(S,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===Fd&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let N=i.getRenderTarget(),I=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ti),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=p!==this.type;P&&_.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(K=>K.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,K=S.length;H<K;H++){let Z=S[H],j=Z.shadow;if(j===void 0){tt("WebGLShadowMap:",Z,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ce=j.getFrameExtents();s.multiply(ce),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,j.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=te,j.map===null||P===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===lr){if(Z.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Wt(s.x,s.y,{format:$i,type:jt,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),j.map.texture.name=Z.name+".shadowMap",j.map.depthTexture=new wi(s.x,s.y,wn),j.map.depthTexture.name=Z.name+".shadowMapDepth",j.map.depthTexture.format=ii,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=kt,j.map.depthTexture.magFilter=kt}else Z.isPointLight?(j.map=new Pa(s.x),j.map.depthTexture=new ta(s.x,Yn)):(j.map=new Wt(s.x,s.y),j.map.depthTexture=new wi(s.x,s.y,Yn)),j.map.depthTexture.name=Z.name+".shadowMap",j.map.depthTexture.format=ii,this.type===ps?(j.map.depthTexture.compareFunction=te?wh:bh,j.map.depthTexture.minFilter=Sn,j.map.depthTexture.magFilter=Sn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=kt,j.map.depthTexture.magFilter=kt);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let ie=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();Z.isPointLight!==!0&&j.updateMatrices(Z,b);let ye=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:b.layers;for(let Ae=0;Ae<ie;Ae++){let nt=j.getCamera(Ae);if(Z.isPointLight){let re=j.camera,me=j.matrix,Ce=Z.distance||re.far;Ce!==re.far&&(re.far=Ce,re.updateProjectionMatrix()),Ca.setFromMatrixPosition(Z.matrixWorld),re.position.copy(Ca),Bh.copy(re.position),Bh.add(Cv[Ae]),re.up.copy(Iv[Ae]),re.lookAt(Bh),re.updateMatrixWorld(),me.makeTranslation(-Ca.x,-Ca.y,-Ca.z),Vf.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Vf,re.coordinateSystem,re.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(j.map),i.clear());let re=j.getViewport(Ae);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),z.viewport(a)}n=j.getFrustum(Ae),w(_,b,nt,Z,ye,this.type)}j.isPointLightShadow!==!0&&this.type===lr&&v(j,b),j.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(N,I,k)};function v(S,_){let b=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Wt(s.x,s.y,{format:$i,type:jt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,b,h,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,b,f,x,null)}function C(S,_,b,N){let I=null,k=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)I=k;else if(I=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=I.uuid,P=_.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let K=H[P];K===void 0&&(K=I.clone(),H[P]=K,_.addEventListener("dispose",E)),I=K}if(I.visible=_.visible,I.wireframe=_.wireframe,N===lr?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:d[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=i.properties.get(I);z.light=b}return I}function w(S,_,b,N,I,k){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&k===lr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let H=e.update(S),K=S.material;if(Array.isArray(K)){let Z=H.groups;for(let j=0,ce=Z.length;j<ce;j++){let te=Z[j],ie=K[te.materialIndex];if(ie&&ie.visible){let ye=C(S,ie,N,k);S.onBeforeShadow(i,S,_,b,H,ye,te),i.renderBufferDirect(b,null,H,ye,S,te),S.onAfterShadow(i,S,_,b,H,ye,te)}}}else if(K.visible){let Z=C(S,K,N,k);S.onBeforeShadow(i,S,_,b,H,Z,null),i.renderBufferDirect(b,null,H,Z,S,null),S.onAfterShadow(i,S,_,b,H,Z,null)}}let P=S.children;for(let H=0,K=P.length;H<K;H++)w(P[H],_,b,N,I,k)}function E(S){S.target.removeEventListener("dispose",E);for(let b in c){let N=c[b],I=S.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function Lv(i,e){function t(){let L=!1,ne=new Ct,U=null,R=new Ct(0,0,0,0);return{setMask:function(F){U!==F&&!L&&(i.colorMask(F,F,F,F),U=F)},setLocked:function(F){L=F},setClear:function(F,O,J,X,xe){xe===!0&&(F*=X,O*=X,J*=X),ne.set(F,O,J,X),R.equals(ne)===!1&&(i.clearColor(F,O,J,X),R.copy(ne))},reset:function(){L=!1,U=null,R.set(-1,0,0,0)}}}function n(){let L=!1,ne=!1,U=null,R=null,F=null;return{setReversed:function(O){if(ne!==O){let J=e.get("EXT_clip_control");O?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT),ne=O;let X=F;F=null,this.setClear(X)}},getReversed:function(){return ne},setTest:function(O){O?we(i.DEPTH_TEST):Ze(i.DEPTH_TEST)},setMask:function(O){U!==O&&!L&&(i.depthMask(O),U=O)},setFunc:function(O){if(ne&&(O=gf[O]),R!==O){switch(O){case Io:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}R=O}},setLocked:function(O){L=O},setClear:function(O){F!==O&&(F=O,ne&&(O=1-O),i.clearDepth(O))},reset:function(){L=!1,U=null,R=null,F=null,ne=!1}}}function s(){let L=!1,ne=null,U=null,R=null,F=null,O=null,J=null,X=null,xe=null;return{setTest:function(Se){L||(Se?we(i.STENCIL_TEST):Ze(i.STENCIL_TEST))},setMask:function(Se){ne!==Se&&!L&&(i.stencilMask(Se),ne=Se)},setFunc:function(Se,ue,fe){(U!==Se||R!==ue||F!==fe)&&(i.stencilFunc(Se,ue,fe),U=Se,R=ue,F=fe)},setOp:function(Se,ue,fe){(O!==Se||J!==ue||X!==fe)&&(i.stencilOp(Se,ue,fe),O=Se,J=ue,X=fe)},setLocked:function(Se){L=Se},setClear:function(Se){xe!==Se&&(i.clearStencil(Se),xe=Se)},reset:function(){L=!1,ne=null,U=null,R=null,F=null,O=null,J=null,X=null,xe=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],x=null,g=!1,p=null,v=null,C=null,w=null,E=null,S=null,_=null,b=new Xe(0,0,0),N=0,I=!1,k=null,z=null,P=null,H=null,K=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ce=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(te)[1]),j=ce>=1):te.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),j=ce>=2);let ie=null,ye={},Ae=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),re=new Ct().fromArray(Ae),me=new Ct().fromArray(nt);function Ce(L,ne,U,R){let F=new Uint8Array(4),O=i.createTexture();i.bindTexture(L,O),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let J=0;J<U;J++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,R,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(ne+J,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return O}let Ne={};Ne[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(Xs),yt(!1),Le(hh),we(i.CULL_FACE),vt(Ti);function we(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Ze(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function _t(L,ne){return L===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ne&&h[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),h[i.DRAW_FRAMEBUFFER]=ne,h[i.READ_FRAMEBUFFER]=ne,!0):h[L]===ne?!1:(i.bindFramebuffer(L,ne),h[L]=ne,!0)}function Oe(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),h[L]||null}function lt(L,ne){let U=m,R=!1;if(L){U=f.get(ne),U===void 0&&(U=[],f.set(ne,U));let F=L.textures;if(U.length!==F.length||U[0]!==i.COLOR_ATTACHMENT0){for(let O=0,J=F.length;O<J;O++)U[O]=i.COLOR_ATTACHMENT0+O;U.length=F.length,R=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,R=!0);R&&i.drawBuffers(U)}function ke(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let Qe={[ms]:i.FUNC_ADD,[Bd]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};Qe[zd]=i.MIN,Qe[Gd]=i.MAX;let gt={[Hd]:i.ZERO,[Vd]:i.ONE,[Wd]:i.SRC_COLOR,[fh]:i.SRC_ALPHA,[Jd]:i.SRC_ALPHA_SATURATE,[Yd]:i.DST_COLOR,[qd]:i.DST_ALPHA,[Xd]:i.ONE_MINUS_SRC_COLOR,[ph]:i.ONE_MINUS_SRC_ALPHA,[Zd]:i.ONE_MINUS_DST_COLOR,[$d]:i.ONE_MINUS_DST_ALPHA,[Kd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Qd]:i.CONSTANT_ALPHA,[ef]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(L,ne,U,R,F,O,J,X,xe,Se){if(L===Ti){g===!0&&(Ze(i.BLEND),g=!1);return}if(g===!1&&(we(i.BLEND),g=!0),L!==Od){if(L!==p||Se!==I){if((v!==ms||E!==ms)&&(i.blendEquation(i.FUNC_ADD),v=ms,E=ms),Se)switch(L){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",L);break}else switch(L){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",L);break}C=null,w=null,S=null,_=null,b.set(0,0,0),N=0,p=L,I=Se}return}F=F||ne,O=O||U,J=J||R,(ne!==v||F!==E)&&(i.blendEquationSeparate(Qe[ne],Qe[F]),v=ne,E=F),(U!==C||R!==w||O!==S||J!==_)&&(i.blendFuncSeparate(gt[U],gt[R],gt[O],gt[J]),C=U,w=R,S=O,_=J),(X.equals(b)===!1||xe!==N)&&(i.blendColor(X.r,X.g,X.b,xe),b.copy(X),N=xe),p=L,I=!1}function Gt(L,ne){L.side===hn?Ze(i.CULL_FACE):we(i.CULL_FACE);let U=L.side===cn;ne&&(U=!U),yt(U),L.blending===cr&&L.transparent===!1?vt(Ti):vt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let R=L.stencilWrite;o.setTest(R),R&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),$e(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Ze(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function Le(L){L!==Nd?(we(i.CULL_FACE),L!==z&&(L===hh?i.cullFace(i.BACK):L===Ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ze(i.CULL_FACE),z=L}function he(L){L!==P&&(j&&i.lineWidth(L),P=L)}function $e(L,ne,U){L?(we(i.POLYGON_OFFSET_FILL),(H!==ne||K!==U)&&(H=ne,K=U,a.getReversed()&&(ne=-ne,U=-U),i.polygonOffset(ne,U))):Ze(i.POLYGON_OFFSET_FILL)}function ge(L){L?we(i.SCISSOR_TEST):Ze(i.SCISSOR_TEST)}function Ye(L){L===void 0&&(L=i.TEXTURE0+Z-1),ie!==L&&(i.activeTexture(L),ie=L)}function D(L,ne,U){U===void 0&&(ie===null?U=i.TEXTURE0+Z-1:U=ie);let R=ye[U];R===void 0&&(R={type:void 0,texture:void 0},ye[U]=R),(R.type!==L||R.texture!==ne)&&(ie!==U&&(i.activeTexture(U),ie=U),i.bindTexture(L,ne||Ne[L]),R.type=L,R.texture=ne)}function Ue(){let L=ye[ie];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function le(){try{i.compressedTexImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function $(){try{i.texSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function Ve(){try{i.texSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){je("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){je("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){je("WebGLState:",L)}}function de(){try{i.texImage3D(...arguments)}catch(L){je("WebGLState:",L)}}function oe(L){return d[L]!==void 0?d[L]:i.getParameter(L)}function _e(L,ne){d[L]!==ne&&(i.pixelStorei(L,ne),d[L]=ne)}function Me(L){re.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),re.copy(L))}function ae(L){me.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),me.copy(L))}function se(L,ne){let U=c.get(ne);U===void 0&&(U=new WeakMap,c.set(ne,U));let R=U.get(L);R===void 0&&(R=i.getUniformBlockIndex(ne,L.name),i.uniformBlockBinding(ne,R,R),U.set(L,R))}function ve(L,ne,U){let F=c.get(ne).get(L);l[F]!==U&&(i.bindBufferBase(i.UNIFORM_BUFFER,F,U),l[F]=U)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,ye={},h={},l={},f=new WeakMap,m=[],x=null,g=!1,p=null,v=null,C=null,w=null,E=null,S=null,_=null,b=new Xe(0,0,0),N=0,I=!1,k=null,z=null,P=null,H=null,K=null,re.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:Ze,bindFramebuffer:_t,getBoundFramebuffer:Oe,drawBuffers:lt,useProgram:ke,setBlending:vt,setMaterial:Gt,setFlipSided:yt,setCullFace:Le,setLineWidth:he,setPolygonOffset:$e,setScissorTest:ge,activeTexture:Ye,bindTexture:D,unbindTexture:Ue,compressedTexImage2D:be,compressedTexImage3D:le,texImage2D:W,texImage3D:de,pixelStorei:_e,getParameter:oe,updateUBOMapping:se,uniformBlockBinding:ve,texStorage2D:A,texStorage3D:y,texSubImage2D:$,texSubImage3D:Ve,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Re,scissor:Me,viewport:ae,reset:Fe}}function Dv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,x=new FinalizationRegistry(A=>m.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,y){return g?new OffscreenCanvas(A,y):Xr("canvas")}function v(A,y,W){let de=1,oe=Re(A);if((oe.width>W||oe.height>W)&&(de=W/Math.max(oe.width,oe.height)),de<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let _e=Math.floor(de*oe.width),Me=Math.floor(de*oe.height);h===void 0&&(h=p(_e,Me));let ae=y?p(_e,Me):h;return ae.width=_e,ae.height=Me,ae.getContext("2d").drawImage(A,0,0,_e,Me),tt("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+_e+"x"+Me+")."),ae}else return"data"in A&&tt("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),A;return A}function C(A){return A.type===wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,y,W,de,oe,_e=!1){if(A!==null){if(i[A]!==void 0)return i[A];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Me;de&&(Me=e.get("EXT_texture_norm16"),Me||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=y;if(y===i.RED&&(W===i.FLOAT&&(ae=i.R32F),W===i.HALF_FLOAT&&(ae=i.R16F),W===i.UNSIGNED_BYTE&&(ae=i.R8),W===i.UNSIGNED_SHORT&&Me&&(ae=Me.R16_EXT),W===i.SHORT&&Me&&(ae=Me.R16_SNORM_EXT)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ae=i.R8UI),W===i.UNSIGNED_SHORT&&(ae=i.R16UI),W===i.UNSIGNED_INT&&(ae=i.R32UI),W===i.BYTE&&(ae=i.R8I),W===i.SHORT&&(ae=i.R16I),W===i.INT&&(ae=i.R32I)),y===i.RG&&(W===i.FLOAT&&(ae=i.RG32F),W===i.HALF_FLOAT&&(ae=i.RG16F),W===i.UNSIGNED_BYTE&&(ae=i.RG8),W===i.UNSIGNED_SHORT&&Me&&(ae=Me.RG16_EXT),W===i.SHORT&&Me&&(ae=Me.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ae=i.RG8UI),W===i.UNSIGNED_SHORT&&(ae=i.RG16UI),W===i.UNSIGNED_INT&&(ae=i.RG32UI),W===i.BYTE&&(ae=i.RG8I),W===i.SHORT&&(ae=i.RG16I),W===i.INT&&(ae=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),W===i.UNSIGNED_INT&&(ae=i.RGB32UI),W===i.BYTE&&(ae=i.RGB8I),W===i.SHORT&&(ae=i.RGB16I),W===i.INT&&(ae=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),W===i.UNSIGNED_INT&&(ae=i.RGBA32UI),W===i.BYTE&&(ae=i.RGBA8I),W===i.SHORT&&(ae=i.RGBA16I),W===i.INT&&(ae=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_SHORT&&Me&&(ae=Me.RGB16_EXT),W===i.SHORT&&Me&&(ae=Me.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ae=i.R11F_G11F_B10F)),y===i.RGBA){let se=_e?Wr:ut.getTransfer(oe);W===i.FLOAT&&(ae=i.RGBA32F),W===i.HALF_FLOAT&&(ae=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ae=se===St?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Me&&(ae=Me.RGBA16_EXT),W===i.SHORT&&Me&&(ae=Me.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(A,y){let W;return A?y===null||y===Yn||y===xs?W=i.DEPTH24_STENCIL8:y===wn?W=i.DEPTH32F_STENCIL8:y===hr&&(W=i.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yn||y===xs?W=i.DEPTH_COMPONENT24:y===wn?W=i.DEPTH_COMPONENT32F:y===hr&&(W=i.DEPTH_COMPONENT16),W}function b(A,y){return C(A)===!0||A.isFramebufferTexture&&A.minFilter!==kt&&A.minFilter!==Sn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function N(A){let y=new WeakRef(A);n.get(A).__ref=y,m.add(y),x.register(A,y,y)}function I(A){let y=n.get(A).__ref;y!==void 0&&(m.delete(y),x.unregister(y))}function k(A){P(A.target)}function z(A){H(A.target)}function P(A){A.removeEventListener("dispose",k),I(A),Z(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function H(A){A.removeEventListener("dispose",z),I(A),ce(A)}function K(){for(let A of m){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?H(y):P(y))}m.clear(),d.clear()}function Z(A){let y=n.get(A);if(y.__webglInit===void 0)return;let W=A.source,de=f.get(W);if(de){let oe=de[y.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&j(A),Object.keys(de).length===0&&f.delete(W)}n.remove(A)}function j(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let W=A.source,de=f.get(W);delete de[y.__cacheKey],a.memory.textures--}function ce(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&P(W),A.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(y.__webglFramebuffer[oe]))for(let _e=0;_e<y.__webglFramebuffer[oe].length;_e++)i.deleteFramebuffer(y.__webglFramebuffer[oe][_e]);else i.deleteFramebuffer(y.__webglFramebuffer[oe]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[oe])}else{if(Array.isArray(y.__webglFramebuffer))for(let oe=0;oe<y.__webglFramebuffer.length;oe++)i.deleteFramebuffer(y.__webglFramebuffer[oe]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let oe=0;oe<y.__webglColorRenderbuffer.length;oe++)y.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[oe]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let de=A.textures;for(let oe=0,_e=de.length;oe<_e;oe++){let Me=n.get(de[oe]);Me.__webglTexture&&(i.deleteTexture(Me.__webglTexture),a.memory.textures--),n.remove(de[oe])}n.remove(A)}let te=0;function ie(){te=0}function ye(){return te}function Ae(A){te=A}function nt(){let A=te;return A>=s.maxTextures&&tt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,A}function re(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function me(A,y){let W=n.get(A);if(A.isVideoTexture&&Ve(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let de=A.image;if(de===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(W,A,y);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function Ce(A,y){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){vt(W,A,y);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function Ne(A,y){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){vt(W,A,y);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function we(A,y){let W=n.get(A);if(A.version>0&&W.__version!==A.version){Gt(W,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let Ze={[qs]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},_t={[kt]:i.NEAREST,[rl]:i.NEAREST_MIPMAP_NEAREST,[gh]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[sf]:i.LINEAR_MIPMAP_NEAREST,[_s]:i.LINEAR_MIPMAP_LINEAR},Oe={[lf]:i.NEVER,[Th]:i.ALWAYS,[cf]:i.LESS,[bh]:i.LEQUAL,[hf]:i.EQUAL,[wh]:i.GEQUAL,[uf]:i.GREATER,[df]:i.NOTEQUAL};function lt(A,y){let W=y.magFilter,de=y.minFilter;if(y.type===wn&&y.format!==ii&&y.format!==hi&&e.has("OES_texture_float_linear")===!1&&((W!==kt||de!==kt&&de!==rl)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=kt,de=de!==kt&&de!==Sn&&y.mipmaps.length>0?rl:kt),i.texParameteri(A,i.TEXTURE_WRAP_S,Ze[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ze[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ze[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,_t[W]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,_t[de]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Oe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===kt||y.minFilter!==gh&&y.minFilter!==_s||y.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ke(A,y){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",k),N(y));let de=y.source,oe=f.get(de);oe===void 0&&(oe={},f.set(de,oe));let _e=re(y);if(_e!==A.__cacheKey){oe[_e]===void 0&&(oe[_e]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),oe[_e].usedTimes++;let Me=oe[A.__cacheKey];Me!==void 0&&(oe[A.__cacheKey].usedTimes--,Me.usedTimes===0&&j(y)),A.__cacheKey=_e,A.__webglTexture=oe[_e].texture}return W}function Qe(A,y,W){return Math.floor(Math.floor(A/W)/y)}function gt(A,y,W,de){let _e=A.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,de,y.data);else{_e.sort((Fe,L)=>Fe.start-L.start);let Me=0;for(let Fe=1;Fe<_e.length;Fe++){let L=_e[Me],ne=_e[Fe],U=L.start+L.count,R=Qe(ne.start,y.width,4),F=Qe(L.start,y.width,4);ne.start<=U+1&&R===F&&Qe(ne.start+ne.count-1,y.width,4)===R?L.count=Math.max(L.count,ne.start+ne.count-L.start):(++Me,_e[Me]=ne)}_e.length=Me+1;let ae=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Fe=0,L=_e.length;Fe<L;Fe++){let ne=_e[Fe],U=Math.floor(ne.start/4),R=Math.ceil(ne.count/4),F=U%y.width,O=Math.floor(U/y.width),J=R,X=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,F),t.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,F,O,J,X,W,de,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ae),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function vt(A,y,W){let de=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(de=i.TEXTURE_3D);let oe=ke(A,y),_e=y.source;t.bindTexture(de,A.__webglTexture,i.TEXTURE0+W);let Me=n.get(_e);if(_e.version!==Me.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let X=ut.getPrimaries(ut.workingColorSpace),xe=y.colorSpace===Ai?null:ut.getPrimaries(y.colorSpace),Se=y.colorSpace===Ai||X===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let se=v(y.image,!1,s.maxTextureSize);se=Pe(y,se);let ve=r.convert(y.format,y.colorSpace),Fe=r.convert(y.type),L=S(y.internalFormat,ve,Fe,y.normalized,y.colorSpace,y.isVideoTexture);lt(de,y);let ne,U=y.mipmaps,R=y.isVideoTexture!==!0,F=Me.__version===void 0||oe===!0,O=_e.dataReady,J=b(y,se);if(y.isDepthTexture)L=_(y.format===hi,y.type),F&&(R?t.texStorage2D(i.TEXTURE_2D,1,L,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,L,se.width,se.height,0,ve,Fe,null));else if(y.isDataTexture)if(U.length>0){R&&F&&t.texStorage2D(i.TEXTURE_2D,J,L,U[0].width,U[0].height);for(let X=0,xe=U.length;X<xe;X++)ne=U[X],R?O&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ne.width,ne.height,ve,Fe,ne.data):t.texImage2D(i.TEXTURE_2D,X,L,ne.width,ne.height,0,ve,Fe,ne.data);y.generateMipmaps=!1}else R?(F&&t.texStorage2D(i.TEXTURE_2D,J,L,se.width,se.height),O&&gt(y,se,ve,Fe)):t.texImage2D(i.TEXTURE_2D,0,L,se.width,se.height,0,ve,Fe,se.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){R&&F&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,L,U[0].width,U[0].height,se.depth);for(let X=0,xe=U.length;X<xe;X++)if(ne=U[X],y.format!==Zn)if(ve!==null)if(R){if(O)if(y.layerUpdates.size>0){let Se=Ph(ne.width,ne.height,y.format,y.type);for(let ue of y.layerUpdates){let fe=ne.data.subarray(ue*Se/ne.data.BYTES_PER_ELEMENT,(ue+1)*Se/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ue,ne.width,ne.height,1,ve,fe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ne.width,ne.height,se.depth,ve,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,L,ne.width,ne.height,se.depth,0,ne.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?O&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,ne.width,ne.height,se.depth,ve,Fe,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,L,ne.width,ne.height,se.depth,0,ve,Fe,ne.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{R&&F&&t.texStorage2D(i.TEXTURE_2D,J,L,U[0].width,U[0].height);for(let X=0,xe=U.length;X<xe;X++)ne=U[X],y.format!==Zn?ve!==null?R?O&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,ne.width,ne.height,ve,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,X,L,ne.width,ne.height,0,ne.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?O&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ne.width,ne.height,ve,Fe,ne.data):t.texImage2D(i.TEXTURE_2D,X,L,ne.width,ne.height,0,ve,Fe,ne.data)}else if(y.isDataArrayTexture)if(R){if(F&&t.texStorage3D(i.TEXTURE_2D_ARRAY,J,L,se.width,se.height,se.depth),O)if(y.layerUpdates.size>0){let X=Ph(se.width,se.height,y.format,y.type);for(let xe of y.layerUpdates){let Se=se.data.subarray(xe*X/se.data.BYTES_PER_ELEMENT,(xe+1)*X/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,se.width,se.height,1,ve,Fe,Se)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ve,Fe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,se.width,se.height,se.depth,0,ve,Fe,se.data);else if(y.isData3DTexture)R?(F&&t.texStorage3D(i.TEXTURE_3D,J,L,se.width,se.height,se.depth),O&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ve,Fe,se.data)):t.texImage3D(i.TEXTURE_3D,0,L,se.width,se.height,se.depth,0,ve,Fe,se.data);else if(y.isFramebufferTexture){if(F)if(R)t.texStorage2D(i.TEXTURE_2D,J,L,se.width,se.height);else{let X=se.width,xe=se.height;for(let Se=0;Se<J;Se++)t.texImage2D(i.TEXTURE_2D,Se,L,X,xe,0,ve,Fe,null),X>>=1,xe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let X=i.canvas;if(X.getAttribute("content")!=="drawable"&&X.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==X){X.appendChild(se),d.add(y),X.onpaint=fe=>{let Be=fe.changedElements;for(let st of d)Be.includes(st.image)&&(st.needsUpdate=!0)},X.requestPaint();return}let xe;try{xe=X.getElementImageDefaultSize(se)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;X.requestPaint();return}let Se=Math.ceil(xe.width),ue=Math.ceil(xe.height);if(Se===0||ue===0)return;(F||A.__width!==Se||A.__height!==ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Se,ue,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Se,A.__height=ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,se,{width:Se,height:ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(U.length>0){if(R&&F){let X=Re(U[0]);t.texStorage2D(i.TEXTURE_2D,J,L,X.width,X.height)}for(let X=0,xe=U.length;X<xe;X++)ne=U[X],R?O&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,ve,Fe,ne):t.texImage2D(i.TEXTURE_2D,X,L,ve,Fe,ne);y.generateMipmaps=!1}else if(R){if(F){let X=Re(se);t.texStorage2D(i.TEXTURE_2D,J,L,X.width,X.height)}O&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Fe,se)}else t.texImage2D(i.TEXTURE_2D,0,L,ve,Fe,se);C(y)&&y.mipmapsAutoUpdate===!0&&w(de),Me.__version=_e.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Gt(A,y,W){if(y.image.length!==6)return;let de=ke(A,y),oe=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let _e=n.get(oe);if(oe.version!==_e.__version||de===!0){t.activeTexture(i.TEXTURE0+W);let Me=ut.getPrimaries(ut.workingColorSpace),ae=y.colorSpace===Ai?null:ut.getPrimaries(y.colorSpace),se=y.colorSpace===Ai||Me===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ve=y.isCompressedTexture||y.image[0].isCompressedTexture,Fe=y.image[0]&&y.image[0].isDataTexture,L=[];for(let ue=0;ue<6;ue++)!ve&&!Fe?L[ue]=v(y.image[ue],!0,s.maxCubemapSize):L[ue]=Fe?y.image[ue].image:y.image[ue],L[ue]=Pe(y,L[ue]);let ne=L[0],U=r.convert(y.format,y.colorSpace),R=r.convert(y.type),F=S(y.internalFormat,U,R,y.normalized,y.colorSpace),O=y.isVideoTexture!==!0,J=_e.__version===void 0||de===!0,X=oe.dataReady,xe=b(y,ne);lt(i.TEXTURE_CUBE_MAP,y);let Se;if(y.isDepthTexture){if(F=_(y.format===hi,y.type),J)if(O)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,F,ne.width,ne.height);else for(let ue=0;ue<6;ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,F,ne.width,ne.height,0,U,R,null)}else if(ve){O&&J&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,F,ne.width,ne.height);for(let ue=0;ue<6;ue++){Se=L[ue].mipmaps;for(let fe=0;fe<Se.length;fe++){let Be=Se[fe];y.format!==Zn?U!==null?O?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe,0,0,Be.width,Be.height,U,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe,F,Be.width,Be.height,0,Be.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe,0,0,Be.width,Be.height,U,R,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe,F,Be.width,Be.height,0,U,R,Be.data)}}}else{if(Se=y.mipmaps,O&&J){Se.length>0&&xe++;let ue=Re(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,F,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(Fe){O?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,L[ue].width,L[ue].height,U,R,L[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,F,L[ue].width,L[ue].height,0,U,R,L[ue].data);for(let fe=0;fe<Se.length;fe++){let st=Se[fe].image[ue].image;O?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe+1,0,0,st.width,st.height,U,R,st.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe+1,F,st.width,st.height,0,U,R,st.data)}}else{O?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,U,R,L[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,F,U,R,L[ue]);for(let fe=0;fe<Se.length;fe++){let Be=Se[fe];O?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe+1,0,0,U,R,Be.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe+1,F,U,R,Be.image[ue])}}}C(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),_e.__version=oe.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function yt(A,y,W,de,oe,_e){let Me=r.convert(W.format,W.colorSpace),ae=r.convert(W.type),se=S(W.internalFormat,Me,ae,W.normalized,W.colorSpace),ve=n.get(y),Fe=n.get(W);if(Fe.__renderTarget=y,!ve.__hasExternalTextures){let L=Math.max(1,y.width>>_e),ne=Math.max(1,y.height>>_e);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,_e,se,L,ne,y.depth,0,Me,ae,null):t.texImage2D(oe,_e,se,L,ne,0,Me,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),$(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,oe,Fe.__webglTexture,0,le(y)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,oe,Fe.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(A,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let de=y.depthTexture,oe=de&&de.isDepthTexture?de.type:null,_e=_(y.stencilBuffer,oe),Me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;$(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(y),_e,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(y),_e,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,_e,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,A)}else{let de=y.textures;for(let oe=0;oe<de.length;oe++){let _e=de[oe],Me=r.convert(_e.format,_e.colorSpace),ae=r.convert(_e.type),se=S(_e.internalFormat,Me,ae,_e.normalized,_e.colorSpace);$(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le(y),se,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,le(y),se,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,se,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(A,y,W){let de=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(y.depthTexture);oe.__renderTarget=y;let _e=de?y.depthTexture.image[0]:y.depthTexture.image;(!oe.__webglTexture||_e.width!==y.width||_e.height!==y.height)&&(_e.width=y.width,_e.height=y.height,y.depthTexture.needsUpdate=!0),de?we(y.depthTexture,0):me(y.depthTexture,0);let Me=oe.__webglTexture,ae=le(y),se=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,ve=y.depthTexture.format===hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ii)$(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,se,Me,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,ve,se,Me,0);else if(y.depthTexture.format===hi)$(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,se,Me,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,ve,se,Me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(A){let y=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let de=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),de){let oe=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,de.removeEventListener("dispose",oe)};de.addEventListener("dispose",oe),y.__depthDisposeCallback=oe}y.__boundDepthTexture=de}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(W)for(let de=0;de<6;de++)he(y.__webglFramebuffer[de],A,de);else A.texture.mipmaps.length>0?he(y.__webglFramebuffer[0],A,0):he(y.__webglFramebuffer,A,0);else if(W){y.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[de]),y.__webglDepthbuffer[de]===void 0)y.__webglDepthbuffer[de]=i.createRenderbuffer(),Le(y.__webglDepthbuffer[de],A,!1);else{let oe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Le(y.__webglDepthbuffer,A,!1);else{let oe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(A,y,W){let de=n.get(A);y!==void 0&&yt(de.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&$e(A)}function Ye(A){let y=A.texture,W=n.get(A),de=n.get(y);A.addEventListener("dispose",z),N(A);let oe=A.textures,_e=A.isWebGLCubeRenderTarget===!0,Me=oe.length>1;if(Me||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=y.version,a.memory.textures++),_e){W.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps.length>0){W.__webglFramebuffer[ae]=[];for(let se=0;se<y.mipmaps.length;se++)W.__webglFramebuffer[ae][se]=i.createFramebuffer()}else W.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(y.mipmaps.length>0){W.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)W.__webglFramebuffer[ae]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Me)for(let ae=0,se=oe.length;ae<se;ae++){let ve=n.get(oe[ae]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&$(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ae=0;ae<oe.length;ae++){let se=oe[ae];W.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ae]);let ve=r.convert(se.format,se.colorSpace),Fe=r.convert(se.type),L=S(se.internalFormat,ve,Fe,se.normalized,se.colorSpace,A.isXRRenderTarget===!0),ne=le(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,W.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Le(W.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),lt(i.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)yt(W.__webglFramebuffer[ae][se],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,se);else yt(W.__webglFramebuffer[ae],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);C(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Me){for(let ae=0,se=oe.length;ae<se;ae++){let ve=oe[ae],Fe=n.get(ve),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Fe.__webglTexture),lt(L,ve),yt(W.__webglFramebuffer,A,ve,i.COLOR_ATTACHMENT0+ae,L,0),C(ve)&&w(L)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ae=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,de.__webglTexture),lt(ae,y),y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)yt(W.__webglFramebuffer[se],A,y,i.COLOR_ATTACHMENT0,ae,se);else yt(W.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,ae,0);C(y)?w(ae):y.mipmaps.length>0&&i.texParameteri(ae,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&$e(A)}function D(A){let y=A.textures;for(let W=0,de=y.length;W<de;W++){let oe=y[W];if(C(oe)&&oe.mipmapsAutoUpdate===!0){let _e=E(A),Me=n.get(oe).__webglTexture;t.bindTexture(_e,Me),w(_e),t.unbindTexture()}}}let Ue=[];function be(A){if(A.samples>0){if($(A)===!1){let y=A.textures,W=A.width,de=A.height,oe=i.COLOR_BUFFER_BIT,_e=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(A),ae=y.length>1;if(ae)for(let ve=0;ve<y.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<y.length;ve++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let Fe=n.get(y[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,W,de,0,0,W,de,oe,i.NEAREST),l===!0&&(Ue.length=0,Ue.push(i.COLOR_ATTACHMENT0+ve),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Ue.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ue))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let ve=0;ve<y.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);let Fe=n.get(y[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function le(A){return Math.min(s.maxSamples,A.samples)}function $(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ve(A){let y=a.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function Pe(A,y){let W=A.colorSpace,de=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==Vr&&W!==Ai&&(ut.getTransfer(W)===St?(de!==Zn||oe!==An)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",W)),y}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=ie,this.getTextureUnits=ye,this.setTextureUnits=Ae,this.setTexture2D=me,this.setTexture2DArray=Ce,this.setTexture3D=Ne,this.setTextureCube=we,this.rebindTextures=ge,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=$,this.dispose=K}function Nv(i,e){function t(n,s=Ai){let r,a=ut.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_h)return i.BYTE;if(n===xh)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===Sh)return i.RGB;if(n===Zn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===hi)return i.DEPTH_STENCIL;if(n===cl)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===$i)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===Sa||n===ba||n===wa||n===Ta)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===xl||n===vl||n===yl||n===Ml||n===Ea||n===Sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===xl)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Bl||n===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===Gl||n===Aa||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:Uv,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new qh,p={},v=t.getContextAttributes(),C=null,w=null,E=[],S=[],_=new ze,b=null,N=null,I=new an;I.viewport=new Ct;let k=new an;k.viewport=new Ct;let z=[I,k],P=new nl,H=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let me=E[re];return me===void 0&&(me=new Ks,E[re]=me),me.getTargetRaySpace()},this.getControllerGrip=function(re){let me=E[re];return me===void 0&&(me=new Ks,E[re]=me),me.getGripSpace()},this.getHand=function(re){let me=E[re];return me===void 0&&(me=new Ks,E[re]=me),me.getHandSpace()};function Z(re){let me=S.indexOf(re.inputSource);if(me===-1)return;let Ce=E[me];Ce!==void 0&&(Ce.update(re.inputSource,re.frame,c||a),Ce.dispatchEvent({type:re.type,data:re.inputSource}))}function j(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ce);for(let re=0;re<E.length;re++){let me=S[re];me!==null&&(S[re]=null,E[re].disconnect(me))}H=null,K=null,g.reset();for(let re in p)delete p[re];if(e.setRenderTarget(C),f=null,h=null,d=null,s=null,w=null,nt.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),N!==null){let re=N.camera;re.fov=N.fov,re.zoom=N.zoom,re.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ce),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Ne=null,we=null;v.depth&&(we=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=v.stencil?hi:ii,Ne=v.stencil?xs:Yn);let Ze={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ze),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Wt(h.textureWidth,h.textureHeight,{format:Zn,type:An,depthTexture:new wi(h.textureWidth,h.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ce={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Wt(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(re){for(let me=0;me<re.removed.length;me++){let Ce=re.removed[me],Ne=S.indexOf(Ce);Ne>=0&&(S[Ne]=null,E[Ne].disconnect(Ce))}for(let me=0;me<re.added.length;me++){let Ce=re.added[me],Ne=S.indexOf(Ce);if(Ne===-1){for(let Ze=0;Ze<E.length;Ze++)if(Ze>=S.length){S.push(Ce),Ne=Ze;break}else if(S[Ze]===null){S[Ze]=Ce,Ne=Ze;break}if(Ne===-1)break}let we=E[Ne];we&&we.connect(Ce)}}function te(re,me){me===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(me.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let me=re.near,Ce=re.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),P.near=k.near=I.near=me,P.far=k.far=I.far=Ce,(H!==P.near||K!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),H=P.near,K=P.far),P.layers.mask=re.layers.mask|6,I.layers.mask=P.layers.mask&-5,k.layers.mask=P.layers.mask&-3;let Ne=re.parent,we=P.cameras;te(P,Ne);for(let Ze=0;Ze<we.length;Ze++)te(we[Ze],Ne);P.projectionMatrix.copy(I.projectionMatrix),P.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&re.isPerspectiveCamera&&(N={camera:re,fov:re.fov,zoom:re.zoom}),ie(re,P,Ne)};function ie(re,me,Ce){Ce===null?re.matrix.copy(me.matrixWorld):(re.matrix.copy(Ce.matrixWorld),re.matrix.invert(),re.matrix.multiply(me.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(me.projectionMatrix),re.projectionMatrixInverse.copy(me.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=$r*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(re){l=re,h!==null&&(h.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(re){return p[re]};let ye=null;function Ae(re,me){if(u=me.getViewerPose(c||a),m=me,u!==null){let Ce=u.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Ne=!1;Ce.length!==P.cameras.length&&(P.cameras.length=0,Ne=!0);for(let Oe=0;Oe<Ce.length;Oe++){let lt=Ce[Oe],ke=null;if(f!==null)ke=f.getViewport(lt);else{let gt=d.getViewSubImage(h,lt);ke=gt.viewport,Oe===0&&(e.setRenderTargetTextures(w,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(w))}let Qe=z[Oe];Qe===void 0&&(Qe=new an,Qe.layers.enable(Oe),Qe.viewport=new Ct,z[Oe]=Qe),Qe.matrix.fromArray(lt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(lt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(ke.x,ke.y,ke.width,ke.height),Oe===0&&(P.matrix.copy(Qe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ne===!0&&P.cameras.push(Qe)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Oe=d.getDepthInformation(Ce[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(Oe,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Oe=0;Oe<Ce.length;Oe++){let lt=Ce[Oe].camera;if(lt){let ke=p[lt];ke||(ke=new na,p[lt]=ke);let Qe=d.getCameraImage(lt);ke.sourceTexture=Qe}}}}for(let Ce=0;Ce<E.length;Ce++){let Ne=S[Ce],we=E[Ce];Ne!==null&&we!==void 0&&we.update(Ne,me,c||a)}ye&&ye(re,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),m=null}let nt=new Wf;nt.setAnimationLoop(Ae),this.setAnimationLoop=function(re){ye=re},this.dispose=function(){}}},Ov=new bt,ep=new it;ep.set(-1,0,0,0,1,0,0,0,1);function Bv(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Rh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,C,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,v,C):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),C=v.envMap,w=v.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ep),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,C){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=C*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kv(i,e,t,n){let s={},r={};function a(v,C){let w=C.program;n.uniformBlockBinding(v,w,s[v.id])}function o(v,C){let w=s[v.id];w===void 0&&(m(v),w=l(v),s[v.id]=w,v.addEventListener("dispose",g));let E=C.program;n.updateUBOMapping(v,E);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let C=i.createBuffer(),w=v.__size,E=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(v){let C=s[v.id],w=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let S=0,_=w.length;S<_;S++){let b=w[S];if(Array.isArray(b))for(let N=0,I=b.length;N<I;N++)u(b[N],S,N,E);else u(b,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,C,w,E){if(h(v,C,w,E)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let b=0;for(let N=0;N<_.length;N++){let I=_[N],k=x(I,!0);d(I,v.__data,b),b+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,C,w){typeof v=="number"||typeof v=="boolean"?C[w]=v:v.isMatrix3?(C[w]=v.elements[0],C[w+1]=v.elements[1],C[w+2]=v.elements[2],C[w+3]=0,C[w+4]=v.elements[3],C[w+5]=v.elements[4],C[w+6]=v.elements[5],C[w+7]=0,C[w+8]=v.elements[6],C[w+9]=v.elements[7],C[w+10]=v.elements[8],C[w+11]=0):ArrayBuffer.isView(v)?C.set(v.subarray(0,C.length-w),w):v.toArray(C,w)}function h(v,C,w,E){let S=v.value,_=C+"_"+w;if(Array.isArray(S)){E[_]===void 0&&(E[_]=[]);let b=E[_],N=!1;for(let I=0;I<S.length;I++)f(S[I],b,I)===!0&&(N=!0);return N}return f(S,E,_)}function f(v,C,w){if(C[w]===void 0)return typeof v=="number"||typeof v=="boolean"?C[w]=v:ArrayBuffer.isView(v)?C[w]=v.slice():C[w]=v.clone(),!0;{let E=C[w];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return C[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let C=v.uniforms,w=0,E=16;for(let _=0,b=C.length;_<b;_++){let N=Array.isArray(C[_])?C[_]:[C[_]];for(let I=0,k=N.length;I<k;I++){let z=N[I],P=Array.isArray(z.value)?z.value:[z.value],H=Array.isArray(C[_])||Array.isArray(z.value),K=w;for(let j=0,ce=P.length;j<ce;j++){let te=P[j],ie=x(te,H),ye=w%E,Ae=ye%ie.boundary,nt=ye+Ae;w+=Ae,nt!==0&&E-nt<ie.storage&&(w+=E-nt),j===0&&(K=w),w+=ie.storage}let Z=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Z((w-K)/Float32Array.BYTES_PER_ELEMENT),z.__offset=K}}let S=w%E;return S>0&&(w+=E-S),v.__size=w,v.__cache={},this}function x(v,C){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=16,w.storage=48):v.isMatrix4?(w.boundary=16,w.storage=64):v.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",v),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(v){let C=v.target;C.removeEventListener("dispose",g),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function Gv(){return ui===null&&(ui=new Kr(zv,16,16,$i,jt),ui.name="DFG_LUT",ui.minFilter=Sn,ui.magFilter=Sn,ui.wrapS=ti,ui.wrapT=ti,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var Zl=class{constructor(e={}){let{canvas:t=ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=An}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=f,g=new Set([dl,ul,hl]),p=new Set([An,Yn,hr,xs,ol,ll]),v=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,_=[],b=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,z=null,P=null,H=null,K=null;this._outputColorSpace=rn;let Z=0,j=0,ce=null,te=-1,ie=null,ye=new Ct,Ae=new Ct,nt=null,re=new Xe(0),me=0,Ce=t.width,Ne=t.height,we=1,Ze=null,_t=null,Oe=new Ct(0,0,Ce,Ne),lt=new Ct(0,0,Ce,Ne),ke=!1,Qe=new Bi,gt=new Ho,vt=!1,Gt=!1,yt=new bt,Le=new V,he=new Ct,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function Ye(){return ce===null?we:1}let D=n;function Ue(M,B){return t.getContext(M,B)}let be,le,$,Ve,Pe,Re,A,y,W,de,oe,_e,Me,ae,se,ve,Fe,L,ne,U,R,F,O;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ue,!1),D===null){let B="webgl2";if(D=Ue(B,M),D===null)throw Ue(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}J()}catch(M){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),je("WebGLRenderer: "+M.message),M}function J(){be=new j_(D),be.init(),R=new Nv(D,be),le=new G_(D,be,e,R),$=new Lv(D,be),le.reversedDepthBuffer&&h&&$.buffers.depth.setReversed(!0),P=D.createFramebuffer(),H=D.createFramebuffer(),K=D.createFramebuffer(),Ve=new tx(D),Pe=new xv,Re=new Dv(D,be,$,Pe,le,R,Ve),A=new K_(I),y=new eg(D),F=new k_(D,y),W=new Q_(D,y,Ve,F),de=new ix(D,W,y,F,Ve),L=new nx(D,le,Re),se=new H_(Pe),oe=new _v(I,A,be,le,F,se),_e=new Bv(I,Pe),Me=new yv,ae=new Ev(be),Fe=new B_(I,A,$,de,m,l),ve=new Pv(I,de,le),O=new kv(D,Ve,le,$),ne=new z_(D,be,Ve),U=new ex(D,be,Ve),Ve.programs=oe.programs,I.capabilities=le,I.extensions=be,I.properties=Pe,I.renderLists=Me,I.shadowMap=ve,I.state=$,I.info=Ve}x!==An&&(N=new rx(x,t.width,t.height,o,s,r));let X=new $h(I,D);this.xr=X,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=be.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=be.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(M){M===void 0||M===we||(we=M,this.setSize(Ce,Ne,!1))},this.getSize=function(M){return M.set(Ce,Ne)},this.setSize=function(M,B,ee=!0){if(X.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=M,Ne=B,t.width=Math.floor(M*we),t.height=Math.floor(B*we),ee===!0&&(t.style.width=M+"px",t.style.height=B+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(Ce*we,Ne*we).floor()},this.setDrawingBufferSize=function(M,B,ee){Ce=M,Ne=B,we=ee,t.width=Math.floor(M*ee),t.height=Math.floor(B*ee),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,M,B)},this.setEffects=function(M){if(x===An){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let B=0;B<M.length;B++)if(M[B].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ye)},this.getViewport=function(M){return M.copy(Oe)},this.setViewport=function(M,B,ee,Y){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,B,ee,Y),$.viewport(ye.copy(Oe).multiplyScalar(Ye()).round())},this.getScissor=function(M){return M.copy(lt)},this.setScissor=function(M,B,ee,Y){M.isVector4?lt.set(M.x,M.y,M.z,M.w):lt.set(M,B,ee,Y),$.scissor(Ae.copy(lt).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(M){$.setScissorTest(ke=M)},this.setOpaqueSort=function(M){Ze=M},this.setTransparentSort=function(M){_t=M},this.getClearColor=function(M){return M.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,ee=!0){let Y=0;if(M){let Q=!1;if(ce!==null){let Te=ce.texture.format;Q=g.has(Te)}if(Q){let Te=ce.texture.type,Ge=p.has(Te),Ee=Fe.getClearColor(),De=Fe.getClearAlpha(),Ke=Ee.r,et=Ee.g,ft=Ee.b;Ge?(v[0]=Ke,v[1]=et,v[2]=ft,v[3]=De,D.clearBufferuiv(D.COLOR,0,v)):(C[0]=Ke,C[1]=et,C[2]=ft,C[3]=De,D.clearBufferiv(D.COLOR,0,C))}else Y|=D.COLOR_BUFFER_BIT}B&&(Y|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),z=M},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),N!==null&&N.dispose(),Fe.dispose(),Me.dispose(),ae.dispose(),Re.dispose(),Pe.dispose(),A.dispose(),de.dispose(),W.dispose(),F.dispose(),O.dispose(),oe.dispose(),X.dispose(),X.removeEventListener("sessionstart",nn),X.removeEventListener("sessionend",Jn),Dn.stop()};function xe(M){M.preventDefault(),qr("WebGLRenderer: Context Lost."),k=!0}function Se(){qr("WebGLRenderer: Context Restored."),k=!1;let M=Ve.autoReset,B=ve.enabled,ee=ve.autoUpdate,Y=ve.needsUpdate,Q=ve.type;J(),Ve.autoReset=M,ve.enabled=B,ve.autoUpdate=ee,ve.needsUpdate=Y,ve.type=Q}function ue(M){je("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function fe(M){let B=M.target;B.removeEventListener("dispose",fe),Be(B)}function Be(M){st(M),Pe.remove(M)}function st(M){let B=Pe.get(M).programs;B!==void 0&&(B.forEach(function(ee){oe.releaseProgram(ee)}),(M.isShaderMaterial||M.isNodeMaterial)&&oe.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,ee,Y,Q,Te){B===null&&(B=$e);let Ge=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ee=Pp(M,B,ee,Y,Q);$.setMaterial(Y,Ge);let De=ee.index,Ke=1;if(Y.wireframe===!0){if(De=W.getWireframeAttribute(ee),De===void 0)return;Ke=2}let et=ee.drawRange,ft=ee.attributes.position,We=et.start*Ke,ht=(et.start+et.count)*Ke;Te!==null&&(We=Math.max(We,Te.start*Ke),ht=Math.min(ht,(Te.start+Te.count)*Ke)),De!==null?(We=Math.max(We,0),ht=Math.min(ht,De.count)):ft!=null&&(We=Math.max(We,0),ht=Math.min(ht,ft.count));let Ht=ht-We;if(Ht<0||Ht===1/0)return;F.setup(Q,Y,Ee,ee,De);let Pt,Rt=ne;if(De!==null&&(Pt=y.get(De),Rt=U,Rt.setIndex(Pt)),Q.isMesh)Y.wireframe===!0?($.setLineWidth(Y.wireframeLinewidth*Ye()),Rt.setMode(D.LINES)):Rt.setMode(D.TRIANGLES);else if(Q.isLine){let un=Y.linewidth;un===void 0&&(un=1),$.setLineWidth(un*Ye()),Q.isLineSegments?Rt.setMode(D.LINES):Q.isLineLoop?Rt.setMode(D.LINE_LOOP):Rt.setMode(D.LINE_STRIP)}else Q.isPoints?Rt.setMode(D.POINTS):Q.isSprite&&Rt.setMode(D.TRIANGLES);if(Q.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let un=Q._multiDrawStarts,He=Q._multiDrawCounts,vn=Q._multiDrawCount,wt=De?y.get(De).bytesPerElement:1,es=Pe.get(Y).currentProgram.getUniforms();for(let dn=0;dn<vn;dn++)es.setValue(D,"_gl_DrawID",dn),Rt.render(un[dn]/wt,He[dn])}else if(Q.isInstancedMesh)Rt.renderInstances(We,Ht,Q.count);else if(ee.isInstancedBufferGeometry){let un=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,He=Math.min(ee.instanceCount,un);Rt.renderInstances(We,Ht,He)}else Rt.render(We,Ht)};function qt(M,B,ee,Y){z!==null&&M.isNodeMaterial&&z.setObject(Y,M),vt===!0&&se.setState(M,ee,!1),M.transparent===!0&&M.side===hn&&M.forceSinglePass===!1?(M.side=cn,M.needsUpdate=!0,Er(M,B,Y),M.side=Xi,M.needsUpdate=!0,Er(M,B,Y),M.side=hn):Er(M,B,Y)}this.compile=function(M,B,ee=null){ee===null&&(ee=M),z!==null&&z.renderStart(M,B,ee),S=ae.get(ee),S.init(B),b.push(S),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),M!==ee&&M.traverseVisible(function(Q){Q.isLight&&Q.layers.test(B.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),Gt=this.localClippingEnabled,vt=se.init(this.clippingPlanes,Gt),vt===!0&&se.setGlobalState(this.clippingPlanes,B),z!==null&&ve.render(S.state.shadowsArray,ee,B);let Y=new Set;return M.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Te=Q.material;if(Te)if(Array.isArray(Te))for(let Ge=0;Ge<Te.length;Ge++){let Ee=Te[Ge];qt(Ee,ee,B,Q),Y.add(Ee)}else qt(Te,ee,B,Q),Y.add(Te)}),S=b.pop(),z!==null&&z.renderEnd(),Y},this.compileAsync=function(M,B,ee=null){let Y=this.compile(M,B,ee);return new Promise(Q=>{function Te(){if(Y.forEach(function(Ge){let De=Pe.get(Ge).currentProgram;(De===void 0||De.isReady())&&Y.delete(Ge)}),Y.size===0){Q(M);return}setTimeout(Te,10)}be.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ut=null;function Zt(M){Ut&&Ut(M)}function nn(){Dn.stop()}function Jn(){Dn.start()}let Dn=new Wf;Dn.setAnimationLoop(Zt),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(M){Ut=M,X.setAnimationLoop(M),M===null?Dn.stop():Dn.start()},X.addEventListener("sessionstart",nn),X.addEventListener("sessionend",Jn),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;z!==null&&z.renderStart(M,B);let ee=X.enabled===!0&&X.isPresenting===!0,Y=N!==null&&(ce===null||ee)&&N.begin(I,ce);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(X.cameraAutoUpdate===!0&&X.updateCamera(B),B=X.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,B,ce),S=ae.get(M,b.length),S.init(B),S.state.textureUnits=Re.getTextureUnits(),b.push(S),yt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?gt.setFromArrayCamera(B):Qe.setFromProjectionMatrix(yt,Fn,B.reversedDepth),Gt=this.localClippingEnabled,vt=se.init(this.clippingPlanes,Gt),E=Me.get(M,_.length),E.init(),_.push(E),this.info.render.frame++,X.enabled===!0&&X.isPresenting===!0){let Ge=I.xr.getDepthSensingMesh();Ge!==null&&ji(Ge,B,-1/0,I.sortObjects)}ji(M,B,0,I.sortObjects),E.finish(),z!==null&&z.updateLights(S.state.lightsArray),I.sortObjects===!0&&E.sort(Ze,_t),ge=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,ge&&Fe.addToRenderList(E,M),this.info.autoReset===!0&&this.info.reset(),vt===!0&&se.beginShadows();let Q=S.state.shadowsArray;if(ve.render(Q,M,B),vt===!0&&se.endShadows(),(Y&&N.hasRenderPass())===!1){let Ge=E.opaque,Ee=E.transmissive;if(S.setupLights(),B.isArrayCamera){let De=B.cameras;if(Ee.length>0)for(let Ke=0,et=De.length;Ke<et;Ke++){let ft=De[Ke];Qi(Ge,Ee,M,ft)}ge&&Fe.render(M);for(let Ke=0,et=De.length;Ke<et;Ke++){let ft=De[Ke];mi(E,M,ft,ft.viewport)}}else Ee.length>0&&Qi(Ge,Ee,M,B),ge&&Fe.render(M),mi(E,M,B)}ce!==null&&j===0&&(Re.updateMultisampleRenderTarget(ce),Re.updateRenderTargetMipmap(ce)),Y&&N.end(I),M.isScene===!0&&M.onAfterRender(I,M,B),F.resetDefaultState(),te=-1,ie=null,b.pop(),b.length>0?(S=b[b.length-1],Re.setTextureUnits(S.state.textureUnits),vt===!0&&se.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,z!==null&&z.renderEnd()};function ji(M,B,ee,Y){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)ee=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Ge=B.isArrayCamera?gt:Qe;if(!M.frustumCulled||M.intersectsFrustum(Ge)){Y&&he.setFromMatrixPosition(M.matrixWorld).applyMatrix4(yt);let Ee=de.update(M),De=M.material;De.visible&&E.push(M,Ee,De,ee,he.z,null,B)}}else if(M.isMesh||M.isLine||M.isPoints){let Ge=B.isArrayCamera?gt:Qe;if(!M.frustumCulled||M.intersectsFrustum(Ge)){let Ee=de.update(M),De=M.material;if(Y&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),he.copy(M.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),he.copy(Ee.boundingSphere.center)),he.applyMatrix4(M.matrixWorld).applyMatrix4(yt)),Array.isArray(De)){let Ke=Ee.groups;for(let et=0,ft=Ke.length;et<ft;et++){let We=Ke[et],ht=De[We.materialIndex];ht&&ht.visible&&E.push(M,Ee,ht,ee,he.z,We,B)}}else De.visible&&E.push(M,Ee,De,ee,he.z,null,B)}}}let Te=M.children;for(let Ge=0,Ee=Te.length;Ge<Ee;Ge++)ji(Te[Ge],B,ee,Y)}function mi(M,B,ee,Y){let{opaque:Q,transmissive:Te,transparent:Ge}=M;S.setupLightsView(ee),vt===!0&&se.setGlobalState(I.clippingPlanes,ee),Y&&$.viewport(ye.copy(Y)),Q.length>0&&Ha(Q,B,ee),Te.length>0&&Ha(Te,B,ee),Ge.length>0&&Ha(Ge,B,ee),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Qi(M,B,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let We=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new Wt(1,1,{generateMipmaps:!0,type:We?jt:An,minFilter:_s,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Te=S.state.transmissionRenderTarget[Y.id],Ge=Y.viewport||ye;Te.setSize(Ge.z*I.transmissionResolutionScale,Ge.w*I.transmissionResolutionScale);let Ee=I.getRenderTarget(),De=I.getActiveCubeFace(),Ke=I.getActiveMipmapLevel();I.setRenderTarget(Te),I.getClearColor(re),me=I.getClearAlpha(),me<1&&I.setClearColor(16777215,.5),I.clear(),ge&&Fe.render(ee);let et=I.toneMapping;I.toneMapping=ci;let ft=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),vt===!0&&se.setGlobalState(I.clippingPlanes,Y),Ha(M,ee,Y),Re.updateMultisampleRenderTarget(Te),Re.updateRenderTargetMipmap(Te),be.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ht=0,Ht=B.length;ht<Ht;ht++){let Pt=B[ht],{object:Rt,geometry:un,material:He,group:vn}=Pt;if(He.side===hn&&Rt.layers.test(Y.layers)){let wt=He.side;He.side=cn,He.needsUpdate=!0,Cu(Rt,ee,Y,un,He,vn),He.side=wt,He.needsUpdate=!0,We=!0}}We===!0&&(Re.updateMultisampleRenderTarget(Te),Re.updateRenderTargetMipmap(Te))}I.setRenderTarget(Ee,De,Ke),I.setClearColor(re,me),ft!==void 0&&(Y.viewport=ft),I.toneMapping=et}function Ha(M,B,ee){let Y=B.isScene===!0?B.overrideMaterial:null;for(let Q=0,Te=M.length;Q<Te;Q++){let Ge=M[Q],{object:Ee,geometry:De,group:Ke}=Ge,et=Ge.material;et.allowOverride===!0&&Y!==null&&(et=Y),Ee.layers.test(ee.layers)&&Cu(Ee,B,ee,De,et,Ke)}}function Cu(M,B,ee,Y,Q,Te){z!==null&&Q.isNodeMaterial&&z.setObject(M,Q),M.onBeforeRender(I,B,ee,Y,Q,Te),M.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Q.onBeforeRender(I,B,ee,Y,M,Te),Q.transparent===!0&&Q.side===hn&&Q.forceSinglePass===!1?(Q.side=cn,Q.needsUpdate=!0,I.renderBufferDirect(ee,B,Y,Q,M,Te),Q.side=Xi,Q.needsUpdate=!0,I.renderBufferDirect(ee,B,Y,Q,M,Te),Q.side=hn):I.renderBufferDirect(ee,B,Y,Q,M,Te),M.onAfterRender(I,B,ee,Y,Q,Te)}function Iu(M){let B=0;for(let ee of M)ee.texture!==null&&B++;return B}function Er(M,B,ee){B.isScene!==!0&&(B=$e);let Y=Pe.get(M),Q=S.state.lights,Te=S.state.shadowsArray,Ge=Q.state.version,Ee=oe.getParameters(M,Q.state,Te,B,ee,S.state.lightProbeGridArray),De=oe.getProgramCacheKey(Ee),Ke=Y.programs;Y.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let et=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;Y.envMap=A.get(M.envMap||Y.environment,et),Y.envMapRotation=Y.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,Ke===void 0&&(M.addEventListener("dispose",fe),Ke=new Map,Y.programs=Ke,Y.programVariants=new Map);let ft=Ke.get(De);if(ft!==void 0){if(Y.currentProgram===ft&&Y.lightsStateVersion===Ge)return Lu(M,Ee),ft}else Ee.uniforms=oe.getUniforms(M),z!==null&&M.isNodeMaterial&&z.build(M,ee,Ee),M.onBeforeCompile(Ee,I),ft=oe.acquireProgram(Ee,De),Ke.set(De,ft),Y.uniforms=Ee.uniforms;let We=Y.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(We.clippingPlanes=se.uniform),Lu(M,Ee),Y.needsLights=Dp(M),Y.lightsStateVersion=Ge,Y.needsLights&&(We.ambientLightColor.value=Q.state.ambient,We.sunLights.value=Q.state.sun,We.sunLightShadows.value=Q.state.sunShadow,We.directionalLights.value=Q.state.directional,We.directionalLightShadows.value=Q.state.directionalShadow,We.spotLights.value=Q.state.spot,We.spotLightShadows.value=Q.state.spotShadow,We.rectAreaLights.value=Q.state.rectArea,We.ltc_1.value=Q.state.rectAreaLTC1,We.ltc_2.value=Q.state.rectAreaLTC2,We.pointLights.value=Q.state.point,We.pointLightShadows.value=Q.state.pointShadow,We.hemisphereLights.value=Q.state.hemi,We.sunShadowMatrix.value=Q.state.sunShadowMatrix,We.sunShadowCascade.value=Q.state.sunShadowCascade,We.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,We.spotLightMatrix.value=Q.state.spotLightMatrix,We.spotLightMap.value=Q.state.spotLightMap,We.pointShadowMatrix.value=Q.state.pointShadowMatrix),Y.numLightProbeGrids=Iu(S.state.lightProbeGridArray),Y.currentProgram=ft,Y.uniformsList=null,ft}function Ip(M,B,ee,Y,Q){let Te=Pe.get(M),Ge=Te.currentProgram.id+","+Y+","+Q,Ee=Te.programVariants.get(Ge);return Ee===void 0?(Ee=Er(M,B,ee),Te.programVariants.set(Ge,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=Y,Te.toneMapping=Q),Ee}function Pu(M){if(M.uniformsList===null){let B=M.currentProgram.getUniforms();M.uniformsList=ur.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function Lu(M,B){let ee=Pe.get(M);ee.outputColorSpace=B.outputColorSpace,ee.batching=B.batching,ee.batchingColor=B.batchingColor,ee.instancing=B.instancing,ee.instancingColor=B.instancingColor,ee.instancingMorph=B.instancingMorph,ee.skinning=B.skinning,ee.morphTargets=B.morphTargets,ee.morphNormals=B.morphNormals,ee.morphColors=B.morphColors,ee.morphTargetsCount=B.morphTargetsCount,ee.numClippingPlanes=B.numClippingPlanes,ee.numIntersection=B.numClipIntersection,ee.vertexAlphas=B.vertexAlphas,ee.vertexTangents=B.vertexTangents,ee.toneMapping=B.toneMapping}function Pp(M,B,ee,Y,Q){B.isScene!==!0&&(B=$e),Re.resetTextureUnits();let Te=B.fog,Ge=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,Ee=ce===null?I.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ut.workingColorSpace,De=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ke=A.get(Y.envMap||Ge,De),et=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ft=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),We=!!ee.morphAttributes.position,ht=!!ee.morphAttributes.normal,Ht=!!ee.morphAttributes.color,Pt=ci;Y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Pt=I.toneMapping);let Rt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,un=Rt!==void 0?Rt.length:0,He=Pe.get(Y),vn=S.state.lights;if(vt===!0&&(Gt===!0||M!==ie)){let Ft=M===ie&&Y.id===te;se.setState(Y,M,Ft)}let wt=!1,es=!1;Y.version===He.__version?He.needsLights&&He.lightsStateVersion!==vn.state.version||Q.isBatchedMesh&&He.batching===!1||!Q.isBatchedMesh&&He.batching===!0||Q.isBatchedMesh&&He.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&He.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&He.instancing===!1||!Q.isInstancedMesh&&He.instancing===!0||Q.isSkinnedMesh&&He.skinning===!1||!Q.isSkinnedMesh&&He.skinning===!0||Q.isInstancedMesh&&He.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&He.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&He.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&He.instancingMorph===!1&&Q.morphTexture!==null||He.envMap!==Ke||Y.fog===!0&&He.fog!==Te||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==se.numPlanes||He.numIntersection!==se.numIntersection)||He.vertexAlphas!==et||He.vertexTangents!==ft||He.morphTargets!==We||He.morphNormals!==ht||He.morphColors!==Ht||He.morphTargetsCount!==un||He.numLightProbeGrids!==Iu(S.state.lightProbeGridArray)?wt=!0:(He.outputColorSpace!==Ee||He.toneMapping!==Pt)&&(es=!0):(wt=!0,He.__version=Y.version);let dn=He.currentProgram;(wt===!0||es===!0)&&(dn=es===!0?Ip(Y,B,Q,Ee,Pt):Er(Y,B,Q),z&&Y.isNodeMaterial&&z.onUpdateProgram(Y,dn,He));let Va=!1,Li=!1,ts=!1,Mt=dn.getUniforms(),sn=He.uniforms;if($.useProgram(dn.program)&&(Va=!0,Li=!0,ts=!0),Y.id!==te&&(te=Y.id,Li=!0),Va||ie!==M){$.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Mt.setValue(D,"projectionMatrix",M.projectionMatrix),Mt.setValue(D,"viewMatrix",M.matrixWorldInverse);let Jt=Mt.map.cameraPosition;Jt!==void 0&&Jt.setValue(D,Le.setFromMatrixPosition(M.matrixWorld)),le.logarithmicDepthBuffer&&Mt.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Mt.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),ie!==M&&(ie=M,Li=!0,ts=!0)}if(He.needsLights&&(vn.state.sunShadowMap.length>0&&Mt.setValue(D,"sunShadowMap",vn.state.sunShadowMap,Re),vn.state.directionalShadowMap.length>0&&Mt.setValue(D,"directionalShadowMap",vn.state.directionalShadowMap,Re),vn.state.spotShadowMap.length>0&&Mt.setValue(D,"spotShadowMap",vn.state.spotShadowMap,Re),vn.state.pointShadowMap.length>0&&Mt.setValue(D,"pointShadowMap",vn.state.pointShadowMap,Re)),Q.isSkinnedMesh){Mt.setOptional(D,Q,"bindMatrix"),Mt.setOptional(D,Q,"bindMatrixInverse");let Ft=Q.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),Mt.setValue(D,"boneTexture",Ft.boneTexture,Re))}Q.isBatchedMesh&&(Mt.setOptional(D,Q,"batchingTexture"),Mt.setValue(D,"batchingTexture",Q._matricesTexture,Re),Mt.setOptional(D,Q,"batchingIdTexture"),Mt.setValue(D,"batchingIdTexture",Q._indirectTexture,Re),Mt.setOptional(D,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Mt.setValue(D,"batchingColorTexture",Q._colorsTexture,Re));let zn=ee.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&L.update(Q,ee,dn),(Li||He.receiveShadow!==Q.receiveShadow)&&(He.receiveShadow=Q.receiveShadow,Mt.setValue(D,"receiveShadow",Q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(sn.envMapIntensity.value=B.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Gv()),Li){if(Mt.setValue(D,"toneMappingExposure",I.toneMappingExposure),He.needsLights&&Lp(sn,ts),Te&&Y.fog===!0&&_e.refreshFogUniforms(sn,Te),_e.refreshMaterialUniforms(sn,Y,we,Ne,S.state.transmissionRenderTarget[M.id]),He.needsLights&&He.numLightProbeGrids>0){let Ft=w,Jt=0;for(let Kn of S.state.lightProbeGridArray)Kn.texture!==null&&(Ft.textures[Jt]=Kn.texture,Ft.min[Jt]=Kn.boundingBox.min,Ft.max[Jt]=Kn.boundingBox.max,Ft.resolution[Jt]=Kn.resolution,Ft.intensity[Jt]=Kn.intensity,Jt++);for(let Kn in Ft)Ft[Kn].length=Jt;sn.probesSH.value=Ft.textures,sn.probesMin.value=Ft.min,sn.probesMax.value=Ft.max,sn.probesResolution.value=Ft.resolution,sn.probesIntensity.value=Ft.intensity}ur.upload(D,Pu(He),sn,Re)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ur.upload(D,Pu(He),sn,Re),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Mt.setValue(D,"center",Q.center),Mt.setValue(D,"modelViewMatrix",Q.modelViewMatrix),Mt.setValue(D,"normalMatrix",Q.normalMatrix),Mt.setValue(D,"modelMatrix",Q.matrixWorld),Y.uniformsGroups!==void 0){let Ft=Y.uniformsGroups;for(let Jt=0,Kn=Ft.length;Jt<Kn;Jt++){let Nu=Ft[Jt];O.update(Nu,dn),O.bind(Nu,dn)}}return dn}function Lp(M,B){M.ambientLightColor.needsUpdate=B,M.sunLights.needsUpdate=B,M.sunLightShadows.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function Dp(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(M,B,ee){let Y=Pe.get(M);Y.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Pe.get(M.texture).__webglTexture=B,Pe.get(M.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){let ee=Pe.get(M);ee.__webglFramebuffer=B,ee.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(M,B=0,ee=0){ce=M,Z=B,j=ee;let Y=null,Q=!1,Te=!1;if(M){let Ee=Pe.get(M);if(Ee.__useDefaultFramebuffer!==void 0){$.bindFramebuffer(D.FRAMEBUFFER,Ee.__webglFramebuffer),ye.copy(M.viewport),Ae.copy(M.scissor),nt=M.scissorTest,$.viewport(ye),$.scissor(Ae),$.setScissorTest(nt),te=-1;return}else if(Ee.__webglFramebuffer===void 0)Re.setupRenderTarget(M);else if(Ee.__hasExternalTextures)Re.rebindTextures(M,Pe.get(M.texture).__webglTexture,Pe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let et=M.depthTexture;if(Ee.__boundDepthTexture!==et){if(et!==null&&Pe.has(et)&&(M.width!==et.image.width||M.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(M)}}let De=M.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Te=!0);let Ke=Pe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ke[B])?Y=Ke[B][ee]:Y=Ke[B],Q=!0):M.samples>0&&Re.useMultisampledRTT(M)===!1?Y=Pe.get(M).__webglMultisampledFramebuffer:Array.isArray(Ke)?Y=Ke[ee]:Y=Ke,ye.copy(M.viewport),Ae.copy(M.scissor),nt=M.scissorTest}else ye.copy(Oe).multiplyScalar(we).round(),Ae.copy(lt).multiplyScalar(we).round(),nt=ke;if(ee!==0&&(Y=P),$.bindFramebuffer(D.FRAMEBUFFER,Y)&&$.drawBuffers(M,Y),$.viewport(ye),$.scissor(Ae),$.setScissorTest(nt),Q){let Ee=Pe.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ee.__webglTexture,ee)}else if(Te){let Ee=B;for(let De=0;De<M.textures.length;De++){let Ke=Pe.get(M.textures[De]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+De,Ke.__webglTexture,ee,Ee)}}else if(M!==null&&ee!==0){let Ee=Pe.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ee.__webglTexture,ee)}te=-1};function Du(M){let B=Pe.get(M);return(B.__readFormat!==M.format||B.__readType!==M.type)&&(B.__readFormat=M.format,B.__readType=M.type,B.__formatReadable=le.textureFormatReadable(M.format),B.__typeReadable=le.textureTypeReadable(M.type)),B}this.readRenderTargetPixels=function(M,B,ee,Y,Q,Te,Ge,Ee=0){if(!(M&&M.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Pe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ge!==void 0&&(De=De[Ge]),Array.isArray(De)&&(De=De[0]),De){let Ke=$.getBoundFramebuffer(D.READ_FRAMEBUFFER);$.bindFramebuffer(D.READ_FRAMEBUFFER,De);try{let et=M.textures[Ee],ft=et.format,We=et.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ee);let ht=Du(et);if(ht.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-Y&&ee>=0&&ee<=M.height-Q&&D.readPixels(B,ee,Y,Q,R.convert(ft),R.convert(We),Te)}finally{$.bindFramebuffer(D.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(M,B,ee,Y,Q,Te,Ge,Ee=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Pe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ge!==void 0&&(De=De[Ge]),Array.isArray(De)&&(De=De[0]),De)if(B>=0&&B<=M.width-Y&&ee>=0&&ee<=M.height-Q){let Ke=$.getBoundFramebuffer(D.READ_FRAMEBUFFER);$.bindFramebuffer(D.READ_FRAMEBUFFER,De);let et=M.textures[Ee],ft=et.format,We=et.type;M.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ee);let ht=Du(et);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ht),D.bufferData(D.PIXEL_PACK_BUFFER,Te.byteLength,D.STREAM_READ),D.readPixels(B,ee,Y,Q,R.convert(ft),R.convert(We),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),$.bindFramebuffer(D.READ_FRAMEBUFFER,Ke);let Pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await mf(D,Pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ht),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Te),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ht),D.deleteSync(Pt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,ee=0){let Y=Math.pow(2,-ee),Q=Math.floor(M.image.width*Y),Te=Math.floor(M.image.height*Y),Ge=B!==null?B.x:0,Ee=B!==null?B.y:0;Re.setTexture2D(M,0),$.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ee,0,0,Ge,Ee,Q,Te),$.unbindTexture()},this.copyTextureToTexture=function(M,B,ee=null,Y=null,Q=0,Te=0){let Ge,Ee,De,Ke,et,ft,We,ht,Ht,Pt=M.isCompressedTexture?M.mipmaps[Te]:M.image;if(ee!==null)Ge=ee.max.x-ee.min.x,Ee=ee.max.y-ee.min.y,De=ee.isBox3?ee.max.z-ee.min.z:1,Ke=ee.min.x,et=ee.min.y,ft=ee.isBox3?ee.min.z:0;else{let Mt=Math.pow(2,-Q);Ge=Math.floor(M.width*Mt),Ee=Math.floor(M.height*Mt),M.isDataArrayTexture?De=Pt.depth:M.isData3DTexture?De=Math.floor(Pt.depth*Mt):De=1,Ke=0,et=0,ft=0}Y!==null?(We=Y.x,ht=Y.y,Ht=Y.z):(We=0,ht=0,Ht=0);let Rt=R.convert(B.format),un=R.convert(B.type),He;B.isData3DTexture?(Re.setTexture3D(B,0),He=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Re.setTexture2DArray(B,0),He=D.TEXTURE_2D_ARRAY):(Re.setTexture2D(B,0),He=D.TEXTURE_2D),$.activeTexture(D.TEXTURE0),$.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),$.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),$.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let vn=$.getParameter(D.UNPACK_ROW_LENGTH),wt=$.getParameter(D.UNPACK_IMAGE_HEIGHT),es=$.getParameter(D.UNPACK_SKIP_PIXELS),dn=$.getParameter(D.UNPACK_SKIP_ROWS),Va=$.getParameter(D.UNPACK_SKIP_IMAGES);$.pixelStorei(D.UNPACK_ROW_LENGTH,Pt.width),$.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt.height),$.pixelStorei(D.UNPACK_SKIP_PIXELS,Ke),$.pixelStorei(D.UNPACK_SKIP_ROWS,et),$.pixelStorei(D.UNPACK_SKIP_IMAGES,ft);let Li=M.isDataArrayTexture||M.isData3DTexture,ts=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){let Mt=Pe.get(M),sn=Pe.get(B),zn=Pe.get(Mt.__renderTarget),Ft=Pe.get(sn.__renderTarget);$.bindFramebuffer(D.READ_FRAMEBUFFER,zn.__webglFramebuffer),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let Jt=0;Jt<De;Jt++)Li&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pe.get(M).__webglTexture,Q,ft+Jt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pe.get(B).__webglTexture,Te,Ht+Jt)),D.blitFramebuffer(Ke,et,Ke+Ge,et+Ee,We,ht,We+Ge,ht+Ee,D.DEPTH_BUFFER_BIT,D.NEAREST);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Q!==0||M.isRenderTargetTexture||Pe.has(M)){let Mt=Pe.get(M),sn=Pe.get(B);$.bindFramebuffer(D.READ_FRAMEBUFFER,H),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,K);for(let zn=0;zn<De;zn++)Li?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Mt.__webglTexture,Q,ft+zn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Mt.__webglTexture,Q),ts?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,sn.__webglTexture,Te,Ht+zn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,sn.__webglTexture,Te),Q!==0?D.blitFramebuffer(Ke,et,Ke+Ge,et+Ee,We,ht,We+Ge,ht+Ee,D.COLOR_BUFFER_BIT,D.NEAREST):ts?D.copyTexSubImage3D(He,Te,We,ht,Ht+zn,Ke,et,Ge,Ee):D.copyTexSubImage2D(He,Te,We,ht,Ke,et,Ge,Ee);$.bindFramebuffer(D.READ_FRAMEBUFFER,null),$.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ts?M.isDataTexture||M.isData3DTexture?D.texSubImage3D(He,Te,We,ht,Ht,Ge,Ee,De,Rt,un,Pt.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(He,Te,We,ht,Ht,Pt.width,Pt.height,De,Rt,Pt.data):D.texSubImage3D(He,Te,We,ht,Ht,Ge,Ee,De,Rt,un,Pt):M.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Te,We,ht,Ge,Ee,Rt,un,Pt.data):M.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Te,We,ht,Pt.width,Pt.height,Rt,Pt.data):D.texSubImage2D(D.TEXTURE_2D,Te,We,ht,Ge,Ee,Rt,un,Pt);$.pixelStorei(D.UNPACK_ROW_LENGTH,vn),$.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wt),$.pixelStorei(D.UNPACK_SKIP_PIXELS,es),$.pixelStorei(D.UNPACK_SKIP_ROWS,dn),$.pixelStorei(D.UNPACK_SKIP_IMAGES,Va),Te===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&D.generateMipmap(He),$.unbindTexture()},this.initRenderTarget=function(M){Pe.get(M).__webglFramebuffer===void 0&&Re.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Re.setTextureCube(M,0):M.isData3DTexture?Re.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Re.setTexture2DArray(M,0):Re.setTexture2D(M,0),$.unbindTexture()},this.resetState=function(){Z=0,j=0,ce=null,$.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Hv=new Wi(-1,1,1,-1,0,1),Zh=class extends zt{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}},Vv=new Zh,Yi=class{constructor(e){this._mesh=new rt(Vv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Hv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var jl=class extends Ln{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ri.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Yi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var La=class extends Ln{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ql=class extends Ln{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ec=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ze);this._width=n.width,this._height=n.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jl(mr),this.copyPass.material.blending=Ti,this.timer=new da}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}La!==void 0&&(a instanceof La?n=!0:a instanceof Ql&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var tc=class extends Ln{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Xe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var tp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var gr=class i extends Ln{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new Xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(r,a,{type:jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Wt(r,a,{type:jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new Wt(r,a,{type:jt,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=tp;this.highPassUniforms=Ri.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ze(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ri.clone(mr.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:mr.vertexShader,fragmentShader:mr.fragmentShader,premultipliedAlpha:!0,blending:$n,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Xe,this._oldClearAlpha=1,this._basic=new on,this._fsQuad=new Yi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Xt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};gr.BlurDirectionX=new ze(1,0);gr.BlurDirectionY=new ze(0,1);var Da={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var nc=class extends Ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ri.clone(Da.uniforms),this.material=new rr({name:Da.name,uniforms:this.uniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader}),this._fsQuad=new Yi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===pa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===va?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_a&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ic=class extends ls{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new En;e.deleteAttribute("uv");let t=new li({side:cn}),n=new li,s=new Vi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new rt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new hs(e,n,6),o=new Yt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new rt(e,_r(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new rt(e,_r(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new rt(e,_r(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new rt(e,_r(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new rt(e,_r(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new rt(e,_r(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _r(i){return new aa({color:0,emissive:16777215,emissiveIntensity:i})}function ip(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new zt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let f=i[h].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(let u in r){let d=np(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){let f=[];for(let x=0;x<a[u].length;++x)f.push(a[u][x][h]);let m=np(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function np(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?wn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new gn(a,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let h=0,f=u.count;h<f;h++)for(let m=0;m<t;m++){let x=u.getComponent(h,m);o.setComponent(h+d,m,x)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var Wv=new Float64Array(1),Iw=new Int32Array(Wv.buffer);var rc={};Np(rc,{beam:()=>ru,checker:()=>Jh,doorSign:()=>lu,glow:()=>Na,lensIcon:()=>au,metalFloor:()=>Kh,nameTag:()=>ou,page:()=>su,painting:()=>nu,panels:()=>eu,planks:()=>sc,plaster:()=>Qh,rug:()=>tu,shade:()=>On,terminal:()=>iu,texture:()=>tn,wallpaper:()=>jh});var xn=i=>`#${i.toString(16).padStart(6,"0")}`;function On(i,e){let t=new Xe(i),n={};return t.getHSL(n,rn),t.setHSL(n.h,n.s,Math.max(0,Math.min(1,n.l*e)),rn),t.getHex(rn)}function Tn(i,e,t,n="tex"){let s=document.createElement("canvas");return s.width=i,s.height=e,t(s.getContext("2d"),i,e,gi(n)),s}function Zi(i,e,t,n){let s=i.getImageData(0,0,e,t);for(let r=0;r<s.data.length;r+=4){let a=(Math.random()-.5)*n;s.data[r]+=a,s.data[r+1]+=a,s.data[r+2]+=a}i.putImageData(s,0,0)}function tn(i,e=1,t=1,n=!0){let s=new ea(i);return s.wrapS=s.wrapT=qs,s.repeat.set(e,t),s.anisotropy=8,n&&(s.colorSpace=rn),s}function sc(i){return Tn(512,512,(e,t,n,s)=>{for(let a=0;a<8;a++){let o=a*n/8,l=s.int(t);for(let[c,u]of[[0,l],[l,t]]){e.fillStyle=xn(On(i,.78+s.next()*.42)),e.fillRect(c,o,u-c,n/8),e.save(),e.beginPath(),e.rect(c,o,u-c,n/8),e.clip(),e.strokeStyle=xn(On(i,.6)),e.globalAlpha=.28;for(let d=0;d<7;d++){let h=o+s.next()*(n/8);e.beginPath(),e.moveTo(c,h),e.bezierCurveTo(c+(u-c)*.3,h+s.int(9)-4,c+(u-c)*.7,h+s.int(9)-4,u,h),e.stroke()}e.restore(),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(u-1.5,o,2,n/8)}e.fillStyle="rgba(0,0,0,.6)",e.fillRect(0,o,t,2)}Zi(e,t,n,14)},"planks")}function Jh(i,e){return Tn(512,512,(t,n,s,r)=>{for(let a=0;a<4;a++)for(let o=0;o<4;o++){t.fillStyle=xn(On((a+o)%2?i:e,.92+r.next()*.16)),t.fillRect(a*128,o*128,128,128),t.strokeStyle="rgba(255,255,255,.05)";for(let l=0;l<3;l++)t.beginPath(),t.moveTo(a*128+r.int(128),o*128),t.bezierCurveTo(a*128+r.int(128),o*128+40,a*128+r.int(128),o*128+80,a*128+r.int(128),o*128+128),t.stroke();t.strokeStyle="rgba(0,0,0,.5)",t.strokeRect(a*128,o*128,128,128)}Zi(t,n,s,8)},"checker")}function Kh(i){return Tn(512,512,(e,t,n)=>{e.fillStyle=xn(i),e.fillRect(0,0,t,n),e.fillStyle=xn(On(i,1.35));for(let s=0;s<n;s+=32)for(let r=0;r<t;r+=32)e.save(),e.translate(r+16,s+16),e.rotate((r+s)/32%2?.78:-.78),e.fillRect(-9,-2,18,4),e.restore();e.strokeStyle="rgba(0,0,0,.75)",e.lineWidth=6,e.strokeRect(0,0,t,n),Zi(e,t,n,12)})}function jh(i,e){return Tn(256,256,(t,n,s)=>{t.fillStyle=xn(i),t.fillRect(0,0,n,s),t.fillStyle=xn(e),t.globalAlpha=.5;let r=(a,o)=>{for(let l=0;l<6;l++)t.save(),t.translate(a,o),t.rotate(l*Math.PI/3),t.beginPath(),t.ellipse(0,-24,7,20,0,0,7),t.fill(),t.restore();for(let l of[-1,1])t.beginPath(),t.moveTo(a,o+34),t.quadraticCurveTo(a+l*40,o+44,a+l*30,o+8),t.quadraticCurveTo(a+l*26,o+34,a,o+34),t.fill()};r(64,60),r(192,188),t.globalAlpha=1,Zi(t,n,s,8)})}function Qh(i){return Tn(512,512,(e,t,n,s)=>{e.fillStyle=xn(i),e.fillRect(0,0,t,n);for(let r=0;r<26;r++){let a=e.createRadialGradient(0,0,0,0,0,90);a.addColorStop(0,s.next()>.5?"rgba(0,0,0,.10)":"rgba(255,255,255,.05)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(s.int(t),s.int(n)),e.fillStyle=a,e.fillRect(-90,-90,180,180),e.restore()}Zi(e,t,n,18)},"plaster")}function eu(i){return Tn(512,512,(e,t,n,s)=>{e.fillStyle=xn(i),e.fillRect(0,0,t,n);let r=[[0,0,256,320],[256,0,256,190],[256,190,256,130],[0,320,170,192],[170,320,342,192]];for(let[a,o,l,c]of r){e.fillStyle=xn(On(i,.86+s.next()*.28)),e.fillRect(a+4,o+4,l-8,c-8),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(a+4,o+4,l-8,3),e.fillStyle="rgba(0,0,0,.45)",e.fillRect(a+4,o+c-7,l-8,3);for(let[u,d]of[[16,16],[l-16,16],[16,c-16],[l-16,c-16]])e.beginPath(),e.arc(a+u,o+d,4,0,7),e.fillStyle="rgba(0,0,0,.5)",e.fill()}e.fillStyle="rgba(0,0,0,.35)";for(let a=0;a<7;a++)e.fillRect(290,215+a*12,190,5);Zi(e,t,n,8)},"panels")}function tu(i,e,t){return Tn(512,512,(n,s,r)=>{n.fillStyle=xn(i),n.fillRect(0,0,s,r),[[14,e,10],[40,t,4],[58,e,3]].forEach(([a,o,l])=>{n.strokeStyle=xn(o),n.lineWidth=l,n.strokeRect(a,a,s-a*2,r-a*2)}),n.translate(s/2,r/2);for(let a=160;a>0;a-=26)n.beginPath(),n.arc(0,0,a,0,7),n.fillStyle=xn(a/26%2<1?e:On(i,.8)),n.globalAlpha=.75,n.fill();n.globalAlpha=1,n.setTransform(1,0,0,1,0,0),Zi(n,s,r,26)})}function nu(i,e){return Tn(256,192,(t,n,s,r)=>{let a=t.createLinearGradient(0,0,0,s);a.addColorStop(0,xn(On(e,.35))),a.addColorStop(1,xn(On(e,1.15))),t.fillStyle=a,t.fillRect(0,0,n,s),t.beginPath(),t.arc(60+r.int(130),40+r.int(40),16+r.int(16),0,7),t.fillStyle="rgba(255,240,210,.85)",t.fill();for(let o=0;o<4;o++){t.fillStyle=xn(On(e,.5-o*.1)),t.beginPath(),t.moveTo(0,s);let l=90+o*22;for(let c=0;c<=n;c+=16)l+=r.int(17)-8,t.lineTo(c,l);t.lineTo(n,s),t.fill()}Zi(t,n,s,22)},i)}function iu(i){return Tn(256,192,(e,t,n,s)=>{e.fillStyle="#0a0d0c",e.fillRect(0,0,t,n),e.fillStyle="#ffffff";for(let r=18;r<n-14;r+=15){let a=14;for(;a<t-40;){let o=8+s.int(40);s.next()>.3&&e.fillRect(a,r,o,6),a+=o+8}}e.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<n;r+=4)e.fillRect(0,r,t,2)},i)}function su(i){return Tn(180,240,(e,t,n,s)=>{e.fillStyle="#d9e4d3",e.fillRect(0,0,t,n),e.fillStyle="#2a2e5c",e.fillRect(16,18,90,11),e.globalAlpha=.65;for(let r=48;r<n-20;r+=14)e.fillRect(16,r,80+s.int(66),5);e.globalAlpha=1,e.strokeStyle="#ff5a4a",e.lineWidth=4,e.beginPath(),e.arc(136,200,20,0,7),e.stroke()},i)}function ru(){return Tn(4,128,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function Na(){return Tn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)})}function au(i){return Tn(192,192,e=>{e.translate(96,96),e.beginPath(),e.arc(0,0,66,0,7),e.fillStyle="rgba(255,255,255,.26)",e.fill(),e.lineWidth=12,e.strokeStyle="#fff",e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(0,0,84,0,7),e.stroke(),e.fillStyle="#fff",i==="lock"?(e.fillRect(-26,-6,52,40),e.lineWidth=11,e.beginPath(),e.arc(0,-8,18,Math.PI,0),e.stroke()):(e.font="700 78px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,0,6))})}function ou(i){let e=document.createElement("canvas").getContext("2d"),t='600 44px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';e.font=t;let n=Math.ceil(e.measureText(i).width)+48;return Tn(n,72,s=>{s.font=t,s.fillStyle="rgba(23,25,54,.85)",s.beginPath(),s.roundRect(0,0,n,72,10),s.fill(),s.fillStyle="#fff",s.textBaseline="middle",s.fillText(i,24,39)})}function lu(i){return Tn(256,96,(e,t,n)=>{e.fillStyle="#10122a",e.fillRect(0,0,t,n),e.fillStyle="#fff",e.font='56px "Bureau", system-ui, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+3)})}var Vt=10,Tt=5,At=3.6,fi=i=>-i*Vt,{shade:Ci}=rc;function Ua(i,e=new Set){let t=new Map;i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert();(function s(r){if(!e.has(r)){if(r.isMesh&&!r.isInstancedMesh&&!r.userData.beam&&r.material.visible&&!r.material.transparent){let a=`${r.material.uuid}${r.castShadow}${r.receiveShadow}`;t.has(a)||t.set(a,[]),t.get(a).push(r)}r.children.forEach(s)}})(i);for(let s of t.values()){if(s.length<2)continue;let r=s.map(o=>{let l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();for(let c of Object.keys(l.attributes))["position","normal","uv"].includes(c)||l.deleteAttribute(c);return l.applyMatrix4(new bt().multiplyMatrices(n,o.matrixWorld))}),a=new rt(ip(r),s[0].material);a.castShadow=s[0].castShadow,a.receiveShadow=s[0].receiveShadow,r.forEach(o=>o.dispose());for(let o of s){if(!o.children.length){o.removeFromParent();continue}o.geometry=new zt}i.add(a)}}var Xv="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",qv=`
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
}`,$v={stars:0,rain:1,sea:2,snow:3};function sp(i,e,t){let n=gi(`dress:${e.kit}:${e.accent}`),s=(Le,he)=>new li({color:Le,roughness:.8,metalness:0,...he}),r=16777215,a=e.kit==="station",o=a?Kh(e.floor):e.kit==="noir"?Jh(e.floor,Ci(e.floor,.4)):sc(e.floor),l=a?eu(e.wall):e.kit==="noir"?jh(e.wall,e.motif):Qh(e.wall),c=sc(e.trim),u=s(r,{map:tn(o,3,3),bumpMap:tn(o,3,3,!1),bumpScale:.6,roughness:a?.5:e.kit==="noir"?.28:.55,metalness:a?.55:0}),d=e.kit==="noir"?[7,2.6]:a?[4,1.45]:[3,1.1],h=s(r,{map:tn(l,...d),bumpMap:tn(l,...d,!1),bumpScale:a?1.4:.5,metalness:a?.45:0,roughness:a?.55:.9}),f=s(r,{map:tn(l,d[0]*.38,d[1]),metalness:a?.45:0,roughness:a?.55:.9}),m=s(Ci(e.wall,.45),{roughness:.95}),x=s(r,{map:tn(c),roughness:.5}),g=s(e.trim,{roughness:a?.35:.45,metalness:a?.8:.05}),p=s(Ci(e.trim,.45),{roughness:.45,metalness:a?.7:.15}),v=s(a?10465469:12159557,{roughness:.28,metalness:1}),C=s(14870228,{roughness:.95}),w=new on({color:new Xe(e.lamp).multiplyScalar(2.2),toneMapped:!1}),E=tn(ru()),S=(Le,he)=>new on({color:Le,map:E,transparent:!0,opacity:he,blending:$n,depthWrite:!1,side:hn,fog:!1}),_=new Xt({transparent:!0,depthWrite:!1,side:hn,blending:$n,uniforms:{uColor:{value:new Xe(e.lamp)}},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.4); gl_FragColor = vec4(uColor * edge * vUv.y * vUv.y * 0.11, 1.0); }"}),b=S(e.sky,.1),N=new Xt({vertexShader:Xv,fragmentShader:qv,uniforms:{uTime:{value:0},uKind:{value:$v[e.window]},uSky:{value:new Xe(e.sky)}}}),I=new on({color:16742954,toneMapped:!1}),k=new En(1,1,1),z=new ln(1,1,1,20);function P(Le,he,$e,ge,Ye,D,Ue,be,le=!0){let $=new rt(k,Ye);return $.scale.set(he,$e,ge),$.position.set(D,Ue,be),$.castShadow=le,$.receiveShadow=!0,Le.add($),$}function H(Le,he,$e,ge,Ye,D,Ue,be=!0){let le=new rt(z,ge);return le.scale.set(he,$e,he),le.position.set(Ye,D,Ue),le.castShadow=be,le.receiveShadow=!0,Le.add(le),le}function K(Le,he,$e,ge,Ye,D,Ue,be=0,le=0){let $=new rt(new ki(he,$e),ge);return $.position.set(Ye,D,Ue),$.rotation.set(be,le,0,"YXZ"),$.receiveShadow=!0,Le.add($),$}let Z=(Le,he,$e)=>{let ge=new Kt;return ge.position.set(he*Tt,0,$e),ge.rotation.y=he<0?0:Math.PI,Le.add(ge),ge},j=new En(1,1,1),ce=s(r,{roughness:.75}),te=[8207156,3757419,5136710,9071162,5981800,12036490,3093840].map(Le=>new Xe(Le));function ie(Le,he,$e,ge=2.1){let Ye=Z(Le,he,$e);P(Ye,.46,2.6,.06,g,.23,1.3,-ge/2),P(Ye,.46,2.6,.06,g,.23,1.3,ge/2),P(Ye,.04,2.6,ge,p,.02,1.3,0);let D=[];for(let le=0;le<6;le++){let $=.08+le*.49;if(P(Ye,.46,.05,ge,g,.23,$,0),le===5)break;let Ve=-ge/2+.09;for(;Ve<ge/2-.12;){if(n.next()<.1){Ve+=.16;continue}let Pe=.035+n.next()*.055,Re=.24+n.next()*.15;D.push([.24,$+.025+Re/2,Ve+Pe/2,.28,Re,Pe,n.next()<.08?.16:0,n.pick(te)]),Ve+=Pe+.004}}let Ue=new hs(j,ce,D.length),be=new Yt;D.forEach(([le,$,Ve,Pe,Re,A,y,W],de)=>{be.position.set(le,$,Ve),be.rotation.x=y,be.scale.set(Pe,Re,A),be.updateMatrix(),Ue.setMatrixAt(de,be.matrix),Ue.setColorAt(de,W)}),Ue.receiveShadow=!0,Ye.add(Ue)}function ye(Le,he,$e){let ge=Z(Le,he,$e),Ye=s(5597535,{roughness:.45,metalness:.5});for(let D of[-.31,.31]){P(ge,.6,1.5,.58,Ye,.32,.75,D);for(let Ue=0;Ue<4;Ue++)P(ge,.02,.32,.5,p,.63,.21+Ue*.36,D,!1),P(ge,.02,.29,.47,Ye,.64,.21+Ue*.36,D,!1),P(ge,.03,.03,.14,v,.665,.25+Ue*.36,D,!1)}P(ge,.4,.26,.5,s(11045983),.32,1.63,-.28),P(ge,.36,.18,.36,s(9073488),.32,1.59,.32)}function Ae(Le,he,$e){let ge=Z(Le,he,$e),Ye=s(Ci(e.wall,.8),{metalness:.4,roughness:.5}),D=[[.45,.4,0,.8,.8,.9],[.42,1.08,.08,.6,.55,.66]];for(let[Ue,be,le,$,Ve,Pe]of D)P(ge,$,Ve,Pe,Ye,Ue,be,le),P(ge,$+.03,.06,Pe+.03,g,Ue,be+Ve*.28,le,!1),P(ge,$+.03,.06,Pe+.03,g,Ue,be-Ve*.28,le,!1);P(ge,.02,.1,.22,w,.86,.42,.2,!1)}function nt(Le,he,$e){let ge=Z(Le,he,$e);H(ge,.2,.42,v,.45,.21,0);let Ye=s(3232831,{side:hn,roughness:.6}),D=new us(.1,1.1,4,4);for(let Ue=0;Ue<13;Ue++){let be=new rt(D,Ye),le=Ue*2.4,$=.25+Ue%4*.17;be.scale.z=.18,be.position.set(.45+Math.cos(le)*$*.55,.85+Ue%3*.1,Math.sin(le)*$*.55),be.rotation.set(Math.sin(le)*$,-le,-Math.cos(le)*$),be.castShadow=!0,ge.add(be)}}function re(Le,he,$e){let ge=Z(Le,he,$e),Ye=s(Ci(e.wall,.85),{roughness:.75});P(ge,.5,1.25,.32,Ye,.25,.62,-.86),P(ge,.5,1.25,.32,Ye,.25,.62,.86),P(ge,.5,.36,2.04,Ye,.25,1.24,0),P(ge,.62,.09,2.3,g,.31,1.46,0),P(ge,.05,1.1,1.4,s(789004),.05,.55,0,!1),P(ge,.36,2,1.5,h,.18,2.6,0);let D=[],Ue=new us(.12,.5,7);for(let be=0;be<5;be++){let le=new rt(Ue,I);le.position.set(.24,.3,-.4+be*.2),ge.add(le),D.push(le)}for(let be=0;be<3;be++){let le=H(ge,.07,1,p,.24+be%2*.1,.08+(be===2?.12:0),0);le.rotation.x=Math.PI/2}return Ce(Le,he,$e,1,.37,2.35),D}let me=0;function Ce(Le,he,$e,ge=1.1,Ye=.02,D=2.15){let Ue=Z(Le,he,$e),be=ge*.75;P(Ue,.05,be+.14,ge+.14,v,Ye+.02,D,0);let le=s(r,{map:tn(nu(`art-${e.accent}-${me++}`,e.accent)),roughness:.6});K(Ue,ge,be,le,Ye+.05,D,0,0,Math.PI/2)}function Ne(Le,he,$e){let ge=Z(Le,he,$e);if(a){let D=new rt(new sa(.72,36),N);D.position.set(.04,2.2,0),D.rotation.y=Math.PI/2;let Ue=new rt(new fs(.76,.09,12,36),v);Ue.position.copy(D.position),Ue.rotation.y=Math.PI/2,ge.add(D,Ue);for(let be=0;be<8;be++){let le=be*Math.PI/4;P(ge,.06,.07,.07,p,.12,2.2+Math.sin(le)*.76,Math.cos(le)*.76,!1)}}else{K(ge,1.3,1.9,N,.03,2.2,0,0,Math.PI/2);for(let be of[-.68,0,.68])P(ge,.08,2,be?.1:.05,g,.05,2.2,be);for(let be of[1.22,2,2.6,3.18])P(ge,.08,be===1.22||be===3.18?.1:.05,1.46,g,.05,be,0);P(ge,.2,.05,1.6,g,.1,1.17,0);let D=s(e.curtain??Ci(e.accent,.5),{roughness:.95});for(let be of[-1,1])for(let le=0;le<4;le++)H(ge,.055,2.5,D,.13,2.05,be*(.72+le*.085));let Ue=H(ge,.025,2.4,v,.14,3.32,0,!1);Ue.rotation.x=Math.PI/2}let Ye=new rt(new ki(1.25,3.6),b);Ye.position.set(1.15,1.25,0),Ye.rotation.set(0,Math.PI/2,0),Ye.rotateX(-.72),Ye.userData.beam=!0,ge.add(Ye)}function we(Le){for(let[he,$e,ge,Ye]of[[-4.6,3.3,.11,v],[-4.3,3.42,.07,g],[4.62,3.28,.09,g]]){let D=H(Le,ge,Vt,Ye,he,$e,0,!1);D.rotation.x=Math.PI/2;for(let Ue=-4;Ue<=4;Ue+=2){let be=H(Le,ge*1.35,.14,p,he,$e,Ue,!1);be.rotation.x=Math.PI/2}}}let Ze=[],_t=[],Oe=[],lt=[],ke=[];for(let Le=0;Le<t;Le++){let he=new Kt;he.position.z=fi(Le),i.add(he),_t.push(he),K(he,Vt,Vt,u,0,0,0,-Math.PI/2);let $e=K(he,Vt,Vt,m,0,At,0,Math.PI/2);Oe.push($e),K(he,Vt,At,h,-Tt,At/2,0,0,Math.PI/2),K(he,Vt,At,h,Tt,At/2,0,0,-Math.PI/2);for(let $ of[-1,1])P(he,.3,At,Vt,p,$*(Tt+.16),At/2,0,!1);Le===0&&(K(he,Vt,At,h,0,At/2,Tt,0,Math.PI),P(he,Vt+.6,At,.3,p,0,At/2,Tt+.16,!1),P(he,2.4,2.9,.12,g,0,1.45,Tt-.05),P(he,1.1,2.7,.06,x,-.58,1.38,Tt-.12),P(he,1.1,2.7,.06,x,.58,1.38,Tt-.12));for(let $ of[-1,1])P(he,3.8,At,.3,f,$*3.1,At/2,-Tt);P(he,2.4,At-2.9,.3,f,0,(At+2.9)/2,-Tt);for(let $ of[-1,1])P(he,.16,3,.46,g,$*1.24,1.5,-Tt);P(he,2.64,.16,.46,g,0,2.98,-Tt);let ge=new on({color:16726574,toneMapped:!1});P(he,2.1,.05,.5,ge,0,2.88,-Tt,!1);let Ye=[-1,1].map($=>{let Ve=new Kt;return Ve.position.set($*.58,0,-Tt),P(Ve,1.16,2.86,.14,a?g:x,0,1.43,0),P(Ve,.86,.95,.18,p,0,2.05,0,!1),P(Ve,.86,1.05,.18,p,0,.78,0,!1),P(Ve,.72,.8,.2,a?g:x,0,2.05,0,!1),P(Ve,.72,.9,.2,a?g:x,0,.78,0,!1),H(Ve,.035,.34,v,-$*.44,1.3,.16,!1),he.add(Ve),{leaf:Ve,side:$}}),D=K(he,.95,.36,new on({map:tn(lu(Le===t-1?"EXIT":String(Le+2)))}),0,3.27,-Tt+.16);Oe.push(D),Ze.push({leaves:Ye,open:!1,amount:0,stripMat:ge});for(let $ of[-1,1]){if(a){P(he,.05,.06,Vt,w,$*(Tt-.03),1.02,0,!1);for(let Ve of[-4.75,.9,4.75])P(he,.24,At,.34,g,$*(Tt-.1),At/2,Ve)}else P(he,.06,1,Vt,x,$*(Tt-.03),.5,0,!1),P(he,.12,.07,Vt,g,$*(Tt-.05),1.03,0,!1),P(he,.14,.14,Vt,g,$*(Tt-.06),At-.07,0,!1);P(he,.1,.16,Vt,g,$*(Tt-.05),.08,0,!1)}let Ue=new Kt;if(Ue.position.set(0,0,0),H(Ue,.02,.5,p,0,At-.25,0,!1),a)P(Ue,1.8,.08,.34,g,0,At-.36,0,!1),P(Ue,1.6,.04,.22,w,0,At-.42,0,!1);else{let $=new rt(new us(.46,.3,28,1,!0),s(Ci(e.accent,.55),{side:hn,metalness:.4,roughness:.4}));$.position.y=At-.58;let Ve=new rt(new ds(.12,16,12),w);Ve.position.y=At-.68,Ue.add($,Ve)}let be=new rt(new ln(.4,2.7,2.7,32,1,!0),_);if(be.position.y=At-2.02,Ue.add(be),he.add(Ue),Oe.push(Ue),e.kit!=="noir")for(let $ of[-3.2,.9,4])Oe.push(P(he,Vt,.22,.26,a?p:x,0,At-.1,$,!1));if(a?(we(he),Ne(he,-1,-2),Ne(he,1,2.6),Ae(he,Le%2?1:-1,3.9),Ae(he,Le%2?-1:1,-4.1)):e.kit==="noir"?(Ne(he,-1,-2),Ne(he,-1,1.7),Le%2===0?lt.push(...re(he,1,-.2)):ie(he,1,-.2),Ce(he,1,2.2,.95),Ce(he,1,-2.7,.8),nt(he,1,4.1),nt(he,-1,-4.2)):(ie(he,-1,-.2),ie(he,1,-.2),ye(he,1,3.95),ye(he,-1,-4.1),Ce(he,-1,2.2,.9),Ce(he,1,-2.6,.9),e.window!=="none"&&Ne(he,-1,3.6)),!a){let $=s(r,{map:tn(tu(e.rug??Ci(e.accent,.45),Ci(e.accent,.62),10259042)),roughness:1});K(he,3.6,3.6,$,0,.012,.6,-Math.PI/2)}he.traverse($=>{$.userData.beam&&ke.push($)});let le=new Set([...Oe,...lt,...Ze.flatMap($=>$.leaves.map(Ve=>Ve.leaf))]);Oe.filter($=>$.isGroup).forEach($=>Ua($)),Ze.at(-1)?.leaves.forEach($=>$.leaf.isGroup&&Ua($.leaf)),Ua(he,le)}let Qe=260,gt=new Float32Array(Qe*3);for(let Le=0;Le<Qe;Le++)gt[Le*3]=(Math.random()-.5)*9.4,gt[Le*3+1]=Math.random()*3.3,gt[Le*3+2]=(Math.random()-.5)*12;let vt=new zt;vt.setAttribute("position",new gn(gt,3));let Gt=new jr(vt,new sr({color:e.lamp,size:.022,transparent:!0,opacity:.55,depthWrite:!1,blending:$n,map:tn(Na())}));Gt.frustumCulled=!1,i.add(Gt);let yt=[0,1].map(Le=>{let he=new ua(e.lamp,0,13,1.12,.65,1.5);he.castShadow=!0,he.shadow.mapSize.set(1024,1024),he.shadow.bias=-6e-4,he.shadow.normalBias=.03,he.shadow.radius=5,he.shadow.camera.near=.4,he.shadow.camera.far=9;let $e=new Vi(e.accent,0,9,1.7),ge=new Vi(e.sky,0,7,1.6);return i.add(he,he.target,$e,ge),{key:he,fill:$e,sky:ge,room:Le<t?Le:-9,level:0}});return{groups:_t,doors:Ze,overhead:Oe,beams:ke,dust:Gt,rigs:yt,materials:{std:s,trimMat:g,darkMat:p,woodMat:x,brassMat:v,paperMat:C,lampMat:w},box:P,tube:H,plane:K,animate(Le,he,$e){N.uniforms.uTime.value=Le;let ge=Math.max(0,Math.min(t-1,Math.round(-$e/Vt))),D=-$e/Vt-ge>0?ge+1:ge-1;(D<0||D>=t)&&(D=ge===0?1:ge-1);let Ue=lt.length?.86+.14*Math.sin(Le*11)*Math.sin(Le*7.3):1;yt.forEach((le,$)=>{let Ve=ge%2===$?ge:D,Pe=Ve>=0&&Ve<t;le.room!==Ve&&le.level<.02&&(le.room=Ve);let Re=le.room===Ve&&Pe?1:0;le.level+=(Re-le.level)*Math.min(1,he*7);let A=fi(le.room);le.key.position.set(0,At-.5,A),le.key.target.position.set(0,0,A-.2),le.fill.position.set(3.6,1.3,A-.2),le.sky.position.set(-3.5,2.1,A-.4),le.key.intensity=44*le.level*(e.power??1),le.fill.intensity=9*le.level*Ue,le.sky.intensity=8*le.level}),lt.forEach((le,$)=>le.scale.set(1,.75+.45*Math.abs(Math.sin(Le*(5+$%5)+$*1.7)),1));let be=vt.attributes.position;for(let le=0;le<Qe;le++){let $=be.array[le*3+1]-he*.035;$<0&&($=3.3),be.array[le*3+1]=$,be.array[le*3]+=Math.sin(Le*.4+le)*he*.03}be.needsUpdate=!0,Gt.position.z=$e;for(let le of Ze){let $=le.open?1:0;if(le.amount!==$){le.amount+=Math.sign($-le.amount)*Math.min(Math.abs($-le.amount),he*.9);let Ve=le.amount*le.amount*(3-2*le.amount);for(let{leaf:Pe,side:Re}of le.leaves)Pe.position.x=Re*(.58+Ve*1.14)}}}}}var hu=[[-3.9,1.6],[3.9,1.6],[-3.9,-2],[3.9,-2],[-1.7,.4],[1.7,.4]],rp=2,Yv=3.6,cu=["low","medium","high"];function ac(i,{theme:e,rooms:t,objects:n=[],onTap:s=()=>{},onStep:r=()=>{},quality:a="auto",touch:o=!1,attract:l=!1,sensitivity:c=1,calm:u=!1}){let d=new Zl({antialias:!0,powerPreference:"high-performance"});d.toneMapping=gs,d.toneMappingExposure=e.exposure??1,d.shadowMap.type=ps,d.shadowMap.autoUpdate=!1,i.append(d.domElement);let h=new ls;h.background=new Xe(e.fog);let f=new Zr(e.fog,9,34),m=new dr(d);h.environment=m.fromScene(new ic,.04).texture,h.environmentIntensity=.16,m.dispose(),h.add(new la(e.sky,On(e.floor,.8),e.ambient??.85));let x=new an(70,1,.08,70);x.rotation.order="YXZ",h.add(x);let g=new Wi(-1,1,1,-1,.1,80);g.rotation.set(-Math.PI/2,0,0);let p=sp(h,e,t),{std:v,trimMat:C,darkMat:w,woodMat:E,brassMat:S,paperMat:_}=p.materials,b=v(12174004,{roughness:.9}),N=new on({visible:!1}),I=tn(Na()),k=n.map(R=>{let F=new Kt,O=new on({color:16777215,toneMapped:!1}),J=R.kind==="lock"?"lock":R.label,X=1.72;if(R.kind==="lock"){F.position.set(2.35,0,fi(R.room)-Tt+.19),p.box(F,.92,1.12,.12,w,0,1.42,0),p.box(F,.78,.98,.08,C,0,1.42,.05),p.box(F,.6,.3,.05,O,0,1.72,.09,!1);for(let ue=0;ue<4;ue++)p.box(F,.09,.025,.02,w,-.195+ue*.13,1.66,.12,!1);for(let ue=0;ue<9;ue++)p.box(F,.13,.11,.06,b,-.19+ue%3*.19,1.42-Math.floor(ue/3)*.16,.1,!1);p.tube(F,.03,1.4,w,.3,2.6,0,!1),X=2.28}else if(R.kind==="echo"){let[ue,fe]=R.at;F.position.set(ue,0,fi(R.room)+fe);let Be=new rt(new ra(.11,1),O);Be.position.y=1.15;let st=new cs(new Oi({map:I,blending:$n,depthWrite:!1,opacity:.5,transparent:!0}));st.position.y=1.15,st.scale.setScalar(.9),F.add(Be,st),F.userData.spin=Be,F.userData.halo=st}else{let[ue,fe]=hu[R.spot];F.position.set(ue,0,fi(R.room)+fe);let Be=ue<0?1:-1;if(R.look==="screen"){p.box(F,.86,.78,.72,w,0,.39,0),p.box(F,.94,.06,.8,C,0,.81,0);let st=new Kt;st.position.set(0,1.12,0),st.rotation.y=Be*.6,p.box(st,.62,.5,.42,w,0,0,0);let qt=iu(R.id);O.map=tn(qt),p.box(st,.52,.38,.02,O,0,.01,.215,!1),F.add(st),p.box(F,.46,.03,.18,C,Be*.12,.855,.27)}else if(R.look==="case"){p.box(F,.62,.86,.62,E,0,.43,0),p.box(F,.72,.05,.72,S,0,.88,0);let st=new rt(new En(.58,.46,.58),new li({color:13625066,transparent:!0,opacity:.16,roughness:.05,metalness:.1,depthWrite:!1}));st.position.y=1.13,F.add(st),p.box(F,.34,.02,.42,_,0,.98,0).rotation.set(.35,Be*.5,0),p.box(F,.4,.012,.03,O,0,.915,.33,!1)}else{p.box(F,1.02,.06,.8,E,0,.79,0);for(let[Ut,Zt]of[[-.45,-.34],[.45,-.34],[-.45,.34],[.45,.34]])p.box(F,.07,.76,.07,C,Ut,.38,Zt);p.box(F,.94,.14,.7,C,0,.69,0,!1);let st=v(16777215,{map:tn(su(R.id)),roughness:.95});for(let Ut=0;Ut<3;Ut++){let Zt=p.box(F,.3,.008,.4,Ut===2?st:_,-.05+Ut*.05,.828+Ut*.009,.06,!1);Zt.rotation.y=Be*(.5-Ut*.24)}p.tube(F,.09,.03,S,-Be*.34,.835,-.2),p.tube(F,.014,.36,S,-Be*.34,1.02,-.2);let qt=new rt(new ln(.07,.15,.13,18,1,!0),O);qt.position.set(-Be*.34,1.22,-.2),O.side=hn,F.add(qt)}}let xe=null;R.kind!=="echo"&&(xe=new cs(new Oi({map:tn(au(J)),transparent:!0,depthWrite:!1,toneMapped:!1})),xe.position.y=X,xe.position.z=R.kind==="lock"?.2:0,xe.scale.setScalar(.46),F.add(xe));let Se=new rt(new En(1.1,2,R.kind==="lock"?.5:1),N);return Se.position.y=1.1,F.add(Se),F.userData.id=R.id,R.kind!=="echo"&&Ua(F),h.add(F),{...R,group:F,icon:xe,tint:O,baseY:X,shown:!0}}),z=new Map;function P(R,F){let O=new Kt,J=v(3817315,{roughness:.85}),X=v(1908800,{roughness:.7}),xe=v(14199176,{roughness:.8}),Se=new on({color:new Xe(F).multiplyScalar(1.5),toneMapped:!1}),ue=v(F,{roughness:.7}),fe=(Zt,nn,Jn,Dn,ji,mi=O)=>{let Qi=new rt(Zt,nn);return Qi.position.set(Jn,Dn,ji),Qi.castShadow=!0,mi.add(Qi),Qi},Be=new Kt;O.add(Be),fe(new ln(.17,.31,.86,14),J,0,.88,0,Be),fe(new ln(.245,.255,.07,14),ue,0,.92,0,Be),fe(new ln(.13,.2,.14,12),J,0,1.33,0,Be),fe(new ds(.155,18,14),xe,0,1.5,0,Be),fe(new ln(.29,.29,.025,24),X,0,1.585,0,Be),fe(new ln(.15,.175,.17,20),X,0,1.68,0,Be),fe(new ln(.178,.18,.045,20),ue,0,1.615,0,Be);for(let Zt of[-1,1]){let nn=fe(new ln(.052,.052,.04,16),Se,Zt*.062,1.515,-.145,Be);nn.rotation.x=Math.PI/2}let st=(Zt,nn,Jn,Dn,ji)=>{let mi=new Kt;return mi.position.set(Zt,nn,0),fe(new ia(Dn,Jn,4,10),ji,0,-Jn/2-Dn/2,0,mi),O.add(mi),mi},qt=[st(-.1,.5,.36,.075,X),st(.1,.5,.36,.075,X)],Ut=[st(-.25,1.24,.44,.06,J),st(.25,1.24,.44,.06,J)];if(R){let Zt=tn(ou(R)),nn=new cs(new Oi({map:Zt,depthWrite:!1,toneMapped:!1}));nn.scale.set(.24*Zt.image.width/Zt.image.height,.24,1),nn.position.y=2.02,O.add(nn)}return h.add(O),{group:O,bust:Be,legs:qt,arms:Ut,name:R,color:F,target:null,phase:0,swing:0}}function H(R,F,O){R.phase+=O*F*3.1,R.swing+=(Math.min(1,F/2.4)-R.swing)*Math.min(1,O*9);let J=Math.sin(R.phase)*.62*R.swing;R.legs[0].rotation.x=J,R.legs[1].rotation.x=-J,R.arms[0].rotation.x=-J*.8,R.arms[1].rotation.x=J*.8,R.bust.position.y=Math.abs(Math.cos(R.phase))*.035*R.swing}let K=[],Z={x:0,z:3,yaw:0,pitch:-.05},j=new Set,ce={x:0,y:0},te=t*Vt,ie="3d",ye=!l,Ae=null,nt=null,re=0,me=a==="auto"?o?1:2:Math.max(0,cu.indexOf(a)),Ce=new Wt(1,1,{type:jt,samples:4}),Ne=new ec(d,Ce),we=new tc(h,x),Ze=new gr(new ze(256,256),.42,.55,.92);Ne.addPass(we),Ne.addPass(Ze),Ne.addPass(new nc);function _t(){let R=i.clientWidth||1,F=i.clientHeight||1,O=Math.min(devicePixelRatio||1,[1,1,1.75][me]);d.setPixelRatio(O),d.setSize(R,F),Ne.setPixelRatio(O),Ne.setSize(R,F),me===1&&Ze.setSize(R*O/2,F*O/2),x.aspect=R/F,x.fov=R<F?90:70,x.updateProjectionMatrix();let J=R<F?18:12.4;g.left=-J*R/F/2,g.right=J*R/F/2,g.top=J/2,g.bottom=-J/2,g.updateProjectionMatrix()}function Oe(){d.shadowMap.enabled=me>0,Ce.samples!==me*2&&(Ne.renderTarget1.samples=Ne.renderTarget2.samples=me*2,Ne.renderTarget1.dispose(),Ne.renderTarget2.dispose());for(let R of p.rigs)R.key.castShadow=me>0;p.dust.visible=me>0&&ie==="3d",_t()}let lt=new ResizeObserver(_t);lt.observe(i);let ke={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},Qe=()=>["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName),gt=R=>{ye&&ke[R.code]&&!Qe()&&(j.add(R.code),R.preventDefault())},vt=R=>j.delete(R.code),Gt=()=>j.clear();window.addEventListener("keydown",gt),window.addEventListener("keyup",vt),window.addEventListener("blur",Gt);let yt=!l&&!o&&!!d.domElement.requestPointerLock,Le=0,he=!1,$e=()=>document.pointerLockElement===d.domElement,ge=()=>yt&&ye&&ie==="3d"&&!$e();async function Ye(R=!1){if(ge())try{await d.domElement.requestPointerLock()}catch{R&&setTimeout(Ye,1300)}}let D=()=>{$e()&&document.exitPointerLock()},Ue=()=>{$e()&&(he=!0,le=null,(!ye||ie!=="3d")&&D())},be=(R,F,O)=>{Z.yaw-=R*O,Z.pitch=Math.max(-1,Math.min(.8,Z.pitch-F*O*.8)),$+=Math.abs(R)*O};document.addEventListener("pointerlockchange",Ue);let le=null,$=0,Ve=new fa,Pe=d.domElement;Pe.addEventListener("pointerdown",R=>{if(!l){if($e()){if(R.button===0&&!Re(0,0)){let F=U.nearest();F&&s(F)}return}le={id:R.pointerId,x:R.clientX,y:R.clientY,moved:0},Pe.setPointerCapture(R.pointerId),R.pointerType==="mouse"&&ge()&&(!he&&++Le>3&&(yt=!1),Ye(!0))}}),Pe.addEventListener("pointermove",R=>{if($e()){ye&&Math.abs(R.movementX)<400&&Math.abs(R.movementY)<400&&be(R.movementX,R.movementY,.0024*c);return}if(!le||R.pointerId!==le.id)return;let F=R.clientX-le.x,O=R.clientY-le.y;le.x=R.clientX,le.y=R.clientY,le.moved+=Math.abs(F)+Math.abs(O),ie==="3d"&&ye&&be(F,O,(R.pointerType==="touch"?.0062:.005)*c)}),Pe.addEventListener("pointerup",R=>{if(!le||R.pointerId!==le.id)return;let F=le.moved<9;if(le=null,!F||!ye)return;let O=Pe.getBoundingClientRect();Re((R.clientX-O.left)/O.width*2-1,-((R.clientY-O.top)/O.height)*2+1)});function Re(R,F){Ve.setFromCamera(new ze(R,F),ie==="3d"?x:g);for(let O of Ve.intersectObjects(k.filter(J=>J.group.visible).map(J=>J.group),!0)){let J=O.object;for(;J&&!J.userData.id;)J=J.parent;let X=k.find(xe=>xe.id===J?.userData.id);if(X&&A(X)<=rp+.6)return s(X.id),!0}return!1}Pe.addEventListener("pointercancel",()=>{le=null});let A=R=>Math.hypot(R.group.position.x-Z.x,R.group.position.z-Z.z);function y(R,F){if(Math.abs(R)>Tt-.4||F>Tt-.45||F<Tt-te+.45)return!1;for(let J=0;J<t-1;J++)if(Math.abs(F-(fi(J)-Tt))<.5&&(Math.abs(R)>.85||p.doors[J].amount<.55))return!1;let O=F-fi(Math.max(0,Math.min(t-1,Math.round(-F/Vt))));return e.kit!=="station"&&Math.abs(R)>Tt-.75&&O>-1.4&&O<1?!1:!k.some(J=>J.kind==="doc"&&Math.abs(J.group.position.x-R)<.72&&Math.abs(J.group.position.z-F)<.62)}let W=performance.now(),de=0,oe=0,_e=0,Me=0,ae=0,se={frames:0,seconds:0},ve=1;function Fe(R){if(a!=="auto"||R>.4){se={frames:0,seconds:0};return}se.frames++,se.seconds+=R,!(se.seconds<2.5)&&(se.frames/se.seconds<38&&me>0&&(me--,Oe()),se={frames:0,seconds:0})}function L(R){de=requestAnimationFrame(L);let F=(R-W)/1e3,O=Math.min(.25,F);W=R,oe+=O,Fe(F);let J=0,X=ce.x,xe=ce.y;for(let fe of j)X+=ke[fe][0],xe+=ke[fe][1];let Se=Math.hypot(X,xe);if(ye&&Se>.1){Se>1&&(X/=Se,xe/=Se);let fe=X,Be=xe;if(ie==="3d"){let nn=Math.sin(Z.yaw),Jn=Math.cos(Z.yaw);fe=X*Jn+xe*nn,Be=-X*nn+xe*Jn}else Z.yaw=Math.atan2(-fe,-Be);let st=Math.ceil(O/.05),qt=Yv*O/st,Ut=[Z.x,Z.z];for(let nn=0;nn<st;nn++)y(Z.x+fe*qt,Z.z)&&(Z.x+=fe*qt),y(Z.x,Z.z+Be*qt)&&(Z.z+=Be*qt);let Zt=Math.hypot(Z.x-Ut[0],Z.z-Ut[1]);J=Zt/Math.max(O,.001),ae+=Zt,_e+=Zt,_e>1.35&&(_e=0,r())}if(Me+=J*O*2.35,l){let fe=u?0:oe;x.position.set(-.6+Math.sin(fe*.09)*.9,1.75,3.5+Math.cos(fe*.07)*.5),x.rotation.set(-.07+Math.sin(fe*.11)*.02,-.26+Math.sin(fe*.08)*.16,0)}else{re=Math.max(0,re-O*2.2);let fe=u?0:Math.min(1,J/3),Be=u?0:re;x.position.set(Z.x+Math.sin(Me)*.018*fe+(Math.random()-.5)*Be*.06,1.62+Math.abs(Math.cos(Me))*.035*fe,Z.z),x.rotation.set(Z.pitch+(Math.random()-.5)*Be*.02,Z.yaw,0)}g.position.set(0,20,Math.min(Z.z,Tt+1.2-g.top)),Ae&&(Ae.group.position.set(Z.x,0,Z.z),Ae.group.rotation.y=Z.yaw,Ae.group.visible=ie==="2d",H(Ae,J,O));for(let fe of z.values()){if(!fe.target)continue;let Be=Math.min(1,O*9),st=fe.target[0]-fe.group.position.x,qt=fe.target[1]-fe.group.position.z;fe.group.position.x+=st*Be,fe.group.position.z+=qt*Be;let Ut=fe.target[2]-fe.group.rotation.y;Ut=Math.atan2(Math.sin(Ut),Math.cos(Ut)),fe.group.rotation.y+=Ut*Be,fe.group.visible=ie!=="3d"||Math.hypot(fe.group.position.x-Z.x,fe.group.position.z-Z.z)>.75,H(fe,Math.hypot(st,qt)*Be/Math.max(O,.001),O)}for(let fe of k)if(fe.icon){let st=.46*(fe.id===nt?1.28+Math.sin(oe*6)*.06:1)*(ie==="3d"?Math.min(1,.3+A(fe)*.24):1);fe.icon.scale.setScalar(fe.icon.scale.x+(st-fe.icon.scale.x)*Math.min(1,O*10)),fe.icon.position.y=fe.baseY+Math.sin(oe*1.6+fe.group.position.x)*.035}else fe.group.userData.spin.rotation.y+=O*1.4,fe.group.userData.spin.position.y=fe.group.userData.halo.position.y=1.15+Math.sin(oe*1.3)*.08;p.animate(oe,O,ie==="3d"?x.position.z:Z.z);for(let fe=K.length-1;fe>=0;fe--){let Be=K[fe];Be.life-=O,Be.rings.forEach((st,qt)=>{let Ut=(oe*.8+qt*.5)%1;st.scale.setScalar(.3+Ut*1.5),st.material.opacity=(1-Ut)*Math.min(1,Be.life)}),Be.pole.material.opacity=.5*Math.min(1,Be.life),Be.life<=0&&(h.remove(Be.group),K.splice(fe,1))}ve+=O,ve>(me===2?.045:.12)&&(ve=0,d.shadowMap.needsUpdate=!0);let ue=ie==="3d"?x:g;me>0&&ie==="3d"?(we.camera=ue,Ne.render(O)):d.render(h,ue)}function ne(R){ie=R;for(let F of[...p.overhead,...p.beams])F.visible=ie==="3d";p.dust.visible=me>0&&ie==="3d",h.fog=ie==="3d"?f:null,ie==="3d"?Ye():D()}ne("3d"),Oe(),de=requestAnimationFrame(L);let U={setMode:ne,get looking(){return $e()?"on":ge()?"off":null},pose:Z,stick:ce,get activity(){return{travelled:ae,turned:$}},get qualityLevel(){return cu[me]},get drawCalls(){return d.info.render.calls},tune(R){c=R.sensitivity,u=R.calm,R.quality!==a&&(a=R.quality,me=a==="auto"?o?1:2:Math.max(0,cu.indexOf(a)),Oe())},setEnabled(R){if(ye=R,R){Ye();return}j.clear(),ce.x=ce.y=0,D()},nearest(){let R=null;for(let F of k){if(!F.group.visible)continue;let O=A(F);O<=rp&&(!R||O<R.d)&&(R={id:F.id,d:O})}return nt=R?.id||null,nt},setDoors(R,F){p.doors.forEach((O,J)=>{O.open=J<R,O.stripMat.color.set(O.open?3727498:16726574),F&&(O.amount=O.open?.999:0)}),p.groups.forEach((O,J)=>{O.visible=J<=R}),k.forEach(O=>{O.group.visible=O.shown&&O.room<=R}),this.reached=R},reached:0,setShown(R,F){let O=k.find(J=>J.id===R);O&&(O.shown=F,O.group.visible=F&&O.room<=this.reached)},setMarker(R,F){let O=k.find(X=>X.id===R);if(!O)return;let J=new Xe(F);O.tint.color.copy(J).multiplyScalar(1.35),O.icon?.material.color.copy(J).multiplyScalar(1.25),O.group.userData.halo?.material.color.copy(J)},setSelf(R,F){Ae&&h.remove(Ae.group),Ae=P(R,F)},setOthers(R){let F=new Set(R.map(O=>O.id));for(let[O,J]of z)F.has(O)||(h.remove(J.group),z.delete(O));for(let O of R){let J=z.get(O.id);(!J||J.name!==O.name||J.color!==O.color)&&(J&&h.remove(J.group),J=P(O.name,O.color),O.pos&&J.group.position.set(O.pos[0],0,O.pos[1]),z.set(O.id,J)),J.target=O.pos,J.group.visible=!!O.pos}},ping(R,F,O){let J=new Kt,X=()=>new on({color:O,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),xe=[0,1].map(()=>{let ue=new rt(new fs(.45,.035,8,32),X());return ue.rotation.x=Math.PI/2,ue}),Se=new rt(new ln(.02,.02,At-.4,8),X());Se.position.y=(At-.4)/2,J.add(...xe,Se),J.position.set(R,.08,F),J.renderOrder=9,h.add(J),K.push({group:J,rings:xe,pole:Se,life:6})},shake(R=1){re=R},dispose(){ye=!1,D(),document.removeEventListener("pointerlockchange",Ue),cancelAnimationFrame(de),lt.disconnect(),window.removeEventListener("keydown",gt),window.removeEventListener("keyup",vt),window.removeEventListener("blur",Gt),h.traverse(R=>{R.geometry?.dispose();for(let F of[R.material].flat())F?.map?.dispose(),F?.bumpMap?.dispose(),F?.dispose()}),h.environment?.dispose(),Ne.dispose(),Ce.dispose(),d.dispose(),d.forceContextLoss(),Pe.remove()}};return U}var Zv={title:["\u76F2\u533A\u8C03\u67E5\u5C40","Blindspot Bureau"],tagline:["\u4F60\u770B\u5230\u7684\u53EA\u662F\u4E00\u90E8\u5206\u3002\u8BF4\u51FA\u6765\uFF0C\u62FC\u8D77\u6765\uFF0C\u7834\u6848\u3002","You only see part of it. Say it, piece it together, close the case."],playFirst:["\u5F00\u59CB\u5165\u804C\u6D4B\u8BD5","Start the entrance test"],playFirstNote:["\u7EA6 3 \u5206\u949F\uFF0C\u8FB9\u73A9\u8FB9\u5B66","About 3 minutes, learn as you play"],solo:["\u5355\u4EBA\u8C03\u67E5","Play solo"],soloNote:["\u4E00\u4E2A\u4EBA\uFF0C\u4E09\u7247\u955C\u7247","One agent, three lenses"],friends:["\u548C\u670B\u53CB\u4E00\u8D77","Play with friends"],friendsNote:["2\u20136 \u4EBA\uFF0C\u7528\u623F\u95F4\u7801","2\u20136 players, with a room code"],daily:["\u6BCF\u65E5\u8C1C\u6848","Daily case"],dailyOpen:["\u4ECA\u5929\u7684\u8FD8\u6CA1\u7834","Today's is still open"],dailyDone:["\u4ECA\u5929\u5DF2\u7ED3\u6848","Solved today"],streak:["\u8FDE\u7EED {n} \u5929","{n}-day streak"],archive:["\u6211\u7684\u6863\u6848","My files"],settings:["\u8BBE\u7F6E","Settings"],quit:["\u9000\u51FA\u6E38\u620F","Quit game"],back:["\u8FD4\u56DE","Back"],nickname:["\u4F60\u7684\u6635\u79F0","Your nickname"],create:["\u521B\u5EFA\u623F\u95F4","Create room"],orJoin:["\u6216\u8005\u8F93\u5165\u670B\u53CB\u7ED9\u4F60\u7684\u623F\u95F4\u7801","Or enter the code a friend gave you"],join:["\u52A0\u5165","Join"],codeHint:["5 \u4F4D\u623F\u95F4\u7801","5-character code"],localMode:["\u8054\u673A\u8FD8\u6CA1\u8BBE\u7F6E\uFF0C\u73B0\u5728\u662F\u672C\u673A\u6D4B\u8BD5\u6A21\u5F0F\uFF1A\u53EA\u6709\u8FD9\u4E2A\u6D4F\u89C8\u5668\u7684\u6807\u7B7E\u9875\u80FD\u4E92\u76F8\u770B\u5230\u3002","Online play is not set up, so only tabs of this browser can see each other."],connecting:["\u8FDE\u63A5\u4E2D\u2026","Connecting\u2026"],netError:["\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5\u3002","Could not connect. Check your network and try again."],needName:["\u8BF7\u5148\u8F93\u5165\u6635\u79F0\u3002","Enter a nickname first."],badCode:["\u623F\u95F4\u7801\u662F 5 \u4E2A\u5B57\u6BCD\u6216\u6570\u5B57\uFF0C\u8BF7\u518D\u68C0\u67E5\u4E00\u6B21\u3002","A room code is 5 letters or digits. Check it again."],noRoom:["\u6CA1\u6709 {code} \u8FD9\u4E2A\u623F\u95F4\u3002\u8BF7\u5BF9\u65B9\u786E\u8BA4\u623F\u95F4\u7801\uFF0C\u5E76\u8BA9\u53CC\u65B9\u90FD\u5237\u65B0\u4E00\u6B21\u9875\u9762\u3002","There is no room {code}. Ask the host to check the code, and both refresh the page."],oldRoom:["\u4F60\u548C\u623F\u4E3B\u7684\u6E38\u620F\u7248\u672C\u4E0D\u540C\uFF0C\u53CC\u65B9\u90FD\u5237\u65B0\u4E00\u6B21\u9875\u9762\u5C31\u597D\u3002","You and the host have different versions. Both of you: refresh the page."],roomFull:["\u623F\u95F4\u5DF2\u6EE1\uFF0C\u6700\u591A 6 \u4EBA\u3002","The room is full (6 players max)."],inGame:["\u8FD9\u4E2A\u623F\u95F4\u5DF2\u7ECF\u5F00\u59CB\u4E86\uFF0C\u4E0D\u80FD\u4E2D\u9014\u52A0\u5165\u3002","That case has already started, so you cannot join now."],steamOnly:["\u623F\u4E3B\u9009\u7684\u6848\u5B50\u53EA\u5728 Steam \u5B8C\u6574\u7248\u91CC\u6709\u3002\u8BF7\u623F\u4E3B\u6362\u4E00\u4E2A\u6848\u5B50\u3002","The host picked a case that is only in the full Steam version. Ask them to choose another."],roomGone:["\u623F\u95F4\u5DF2\u7ECF\u5173\u95ED\u3002","The room was closed."],room:["\u623F\u95F4\u7801","Room code"],copy:["\u590D\u5236\u9080\u8BF7","Copy invite"],copied:["\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427","Copied. Send it to your friends"],players:["\u961F\u5458 {n}/6","Team {n}/6"],waitFriends:["\u628A\u623F\u95F4\u7801\u53D1\u7ED9\u670B\u53CB\u3002\u8FD9\u4E2A\u9875\u9762\u4E0D\u8981\u5173\u3002","Send the code to your friends, and keep this page open."],host:["\u623F\u4E3B","host"],you:["\u4F60","you"],offline:["\u79BB\u7EBF","offline"],chooseLevel:["\u9009\u4E00\u4E2A\u6848\u5B50","Choose a case"],hostPicks:["\u7B49\u623F\u4E3B\u9009\u6848\u5B50","Waiting for the host to choose a case"],locked:["\u5148\u7ED3\u6389\u4E0A\u4E00\u4E2A\u6848\u5B50","Close the previous case first"],sealed:["\u5DF2\u5C01\u5B58","Sealed"],sealedNote:["\u8FD9\u4EFD\u6863\u6848\u8FD8\u5C01\u7740\u3002\u770B\u4E00\u652F\u5E7F\u544A\u5C31\u80FD\u6253\u5F00\uFF0C\u6216\u8005\u628A\u4E0A\u4E00\u6848\u300A{name}\u300B\u62FF\u5230\u4E09\u661F\uFF0C\u514D\u8D39\u6253\u5F00\u3002","This file is still sealed. Watch an ad to open it, or earn three stars on the case before it, {name}."],sealedNext:["\u4E0B\u4E00\u4E2A\u6848\u5B50\u300A{name}\u300B\u8FD8\u5C01\u7740\u3002\u770B\u4E00\u652F\u5E7F\u544A\uFF0C\u6216\u8005\u628A\u8FD9\u4E00\u6848\u62FF\u5230\u4E09\u661F\uFF0C\u90FD\u80FD\u6253\u5F00\u3002","The next case, {name}, is sealed. Watch an ad to open it, or earn three stars on this one."],unsealAd:["\u770B\u5E7F\u544A\u6253\u5F00","Watch an ad to open"],unsealStars:["\u53BB\u62FF\u4E09\u661F\u6253\u5F00","Earn three stars"],unsealed:["\u300A{name}\u300B\u6253\u5F00\u4E86","{name} is open"],unsealFailed:["\u5E7F\u544A\u6CA1\u6709\u64AD\u5B8C\uFF0C\u6216\u8005\u73B0\u5728\u6CA1\u6709\u5E7F\u544A\uFF0C\u6848\u5B50\u8FD8\u6CA1\u6253\u5F00\u3002\u7B49\u4E00\u4E0B\u518D\u8BD5\uFF0C\u6216\u628A\u4E0A\u4E00\u6848\u62FF\u5230\u4E09\u661F\u3002","The ad did not finish, or there is none right now, so the case is still sealed. Try again later, or earn three stars on the case before."],adLoading:["\u5E7F\u544A\u8F7D\u5165\u4E2D\u2026","Loading ad\u2026"],cold:["\u60AC\u6848\u5E93","Cold cases"],coldBlurb:["\u968F\u673A\u751F\u6210\uFF0C\u6C38\u8FDC\u4E0D\u91CD\u590D\u3002","Randomly generated, never the same twice."],cold1:["\u7B80\u5355\uFF0C2 \u95F4\u623F","Easy, 2 rooms"],cold2:["\u666E\u901A\uFF0C3 \u95F4\u623F","Normal, 3 rooms"],cold3:["\u56F0\u96BE\uFF0C4 \u95F4\u623F","Hard, 4 rooms"],start:["\u5F00\u59CB\u8C03\u67E5","Start the case"],needTwo:["\u81F3\u5C11\u8981 2 \u4E2A\u4EBA\u624D\u80FD\u5F00\u59CB","You need at least 2 players"],leave:["\u79BB\u5F00","Leave"],leaveSure:["\u79BB\u5F00\u8FD9\u4E2A\u6848\u5B50\uFF1F\u8FDB\u5EA6\u4E0D\u4F1A\u4FDD\u5B58\u3002","Leave this case? Its progress is not saved."],stay:["\u7EE7\u7EED\u8C03\u67E5","Keep playing"],voiceOn:["\u5F00\u542F\u8BED\u97F3","Join voice"],mute:["\u9759\u97F3","Mute"],unmute:["\u53D6\u6D88\u9759\u97F3","Unmute"],listenOnly:["\u62FF\u4E0D\u5230\u9EA6\u514B\u98CE\uFF0C\u4F60\u53EA\u80FD\u542C\u3002","No microphone access, so you can only listen."],view2d:["\u4FEF\u89C6","Top view"],view3d:["\u7B2C\u4E00\u4EBA\u79F0","First person"],notebook:["\u7B14\u8BB0","Notes"],chat:["\u804A\u5929","Chat"],hints:["\u63D0\u793A","Hints"],ping:["\u6807\u8BB0","Ping"],interact:["\u67E5\u770B","Look"],operate:["\u5F00\u9501","Open lock"],listen:["\u8046\u542C","Listen"],close:["\u5173\u95ED","Close"],send:["\u53D1\u9001","Send"],add:["\u8BB0\u4E0B","Add"],notePh:["\u5168\u961F\u90FD\u770B\u5F97\u5230","The whole team can see this"],emptyNotes:["\u8FD8\u6CA1\u6709\u7B14\u8BB0\u3002\u628A\u770B\u5230\u7684\u7EBF\u7D22\u8BB0\u5728\u8FD9\u91CC\uFF0C\u5F00\u9501\u65F6\u4E5F\u80FD\u7FFB\u770B\u3002","No notes yet. Write clues here so you can check them at the lock."],typeMsg:["\u8BF4\u70B9\u4EC0\u4E48","Say something"],chatOff:["\u6587\u5B57\u804A\u5929\u5DF2\u5173\u95ED\uFF0C\u53EF\u4EE5\u7528\u4E0B\u9762\u7684\u5FEB\u6377\u77ED\u53E5\u3002","Text chat is off. You can still use the quick phrases."],lockOf:["\u7B2C {n} \u9053\u9501\uFF0C\u5171 {total} \u9053","Lock {n} of {total}"],clue:["\u770B\u4E0D\u6E05\u7684\u6587\u4EF6","Unreadable document"],lockedClue:["\u8FD9\u4EFD\u6587\u4EF6\u53EA\u6709\u300C{name}\u300D\u7684\u955C\u7247\u80FD\u770B\u6E05\u3002\u53EB\u961F\u53CB\u8FC7\u6765\u770B\uFF0C\u518D\u5FF5\u7ED9\u4F60\u542C\u3002","Only {name}'s lens can read this. Call them over and have them read it to you."],lockedSolo:["\u8FD9\u4EFD\u6587\u4EF6\u8981\u7528\u53E6\u4E00\u7247\u955C\u7247\u770B\u3002","This one needs a different lens."],useLens:["\u6362\u4E0A\u7B2C {n} \u7247\u955C\u7247","Switch to lens {n}"],lens:["\u955C\u7247 {n}","Lens {n}"],solvedAlready:["\u8FD9\u9053\u9501\u5DF2\u7ECF\u6253\u5F00\u4E86\u3002","This lock is already open."],submit:["\u786E\u8BA4","Confirm"],erase:["\u5220\u9664","Delete"],tapOrder:["\u6309\u987A\u5E8F\u70B9\u9009\u3002\u70B9\u5DF2\u9009\u7684\u53EF\u4EE5\u62FF\u56DE\u6765\u3002","Tap in order. Tap a chosen one to take it back."],wrong:["\u4E0D\u5BF9\uFF0C\u6263 30 \u79D2\u3002\u5927\u5BB6\u624B\u4E0A\u7684\u7EBF\u7D22\u90FD\u7528\u4E0A\u4E86\u5417\uFF1F","Not right. 30 seconds lost. Did you use everyone's clues?"],wrongFree:["\u4E0D\u5BF9\u3002\u518D\u770B\u770B\u8FD8\u6709\u54EA\u4EFD\u6587\u4EF6\u6CA1\u7528\u4E0A\u3002","Not right. Is there a document you have not used?"],wait:["\u7B49\u51E0\u79D2\u518D\u8BD5\u3002","Wait a few seconds before trying again."],opened:["\u9501\u5F00\u4E86","Unlocked"],askHint:["\u770B\u7B2C {n} \u6761\u63D0\u793A","Show hint {n}"],hintWait:["{s} \u79D2\u540E\u53EF\u4EE5\u770B\u4E0B\u4E00\u6761\uFF0C\u6216\u518D\u8BD5\u9519\u4E00\u6B21","Next hint in {s}s, or after another wrong try"],hintCost:["\u4E0D\u7528\u63D0\u793A\u7ED3\u6848\u53EF\u4EE5\u591A\u62FF\u4E00\u9897\u661F\u3002","Close the case without hints to earn an extra star."],pinged:["{name} \u6807\u8BB0\u4E86\u4E00\u4E2A\u4F4D\u7F6E","{name} marked a spot"],won:["\u7ED3\u6848","Case closed"],lost:["\u65F6\u95F4\u5230","Out of time"],lostNote:["\u7EBF\u7D22\u8FD8\u5728\uFF0C\u4F60\u4EEC\u5DF2\u7ECF\u5F88\u63A5\u8FD1\u4E86\u3002","The clues are still there. You were close."],time:["\u7528\u65F6","Time"],limit:["\u9650\u65F6","Time limit"],best:["\u6700\u5FEB","Best"],mistakes:["\u9519\u8BEF","Mistakes"],hintsUsed:["\u63D0\u793A","Hints"],starRule:["\u7ED3\u6848\u4E00\u9897\u661F\uFF0C\u4E0D\u7528\u63D0\u793A\u4E00\u9897\u661F\uFF0C\u6700\u591A\u9519\u4E00\u6B21\u5E76\u5728\u4E00\u534A\u65F6\u95F4\u5185\u5B8C\u6210\u4E00\u9897\u661F\u3002","One star for closing the case, one for using no hints, one for at most one mistake in under half the time."],next:["\u4E0B\u4E00\u4E2A\u6848\u5B50","Next case"],again:["\u518D\u73A9\u4E00\u6B21","Play again"],retry:["\u91CD\u65B0\u8C03\u67E5","Try again"],another:["\u518D\u62BD\u4E00\u4EFD\u60AC\u6848","Draw another cold case"],toLobby:["\u9009\u522B\u7684\u6848\u5B50","Choose another case"],home:["\u56DE\u5230\u4E3B\u9875","Main menu"],waitHost:["\u7B49\u623F\u4E3B\u51B3\u5B9A\u4E0B\u4E00\u6B65","Waiting for the host"],moreTime:["\u770B\u5E7F\u544A\uFF0C\u591A 5 \u5206\u949F","Watch an ad for 5 more minutes"],adFailed:["\u5E7F\u544A\u6CA1\u6709\u64AD\u5B8C\uFF0C\u6CA1\u6709\u52A0\u65F6\u95F4\u3002","The ad did not finish, so no time was added."],shareDaily:["\u590D\u5236\u6210\u7EE9","Copy result"],shareText:[`\u76F2\u533A\u8C03\u67E5\u5C40 \u6BCF\u65E5\u8C1C\u6848 {date}
{stars} \u7528\u65F6 {time}`,`Blindspot Bureau daily case {date}
{stars} in {time}`],awardGot:["\u83B7\u5F97\u52CB\u7AE0\uFF1A{name}","Award earned: {name}"],echoFound:["\u4F60\u542C\u89C1\u4E00\u6BB5\u56DE\u58F0","You hear an echo"],echoSaved:["\u5DF2\u6536\u8FDB\u201C\u6211\u7684\u6863\u6848\u201D\u3002","Saved to My files."],awards:["\u52CB\u7AE0","Awards"],memos:["\u542C\u89C1\u7684\u56DE\u58F0","Echoes heard"],memoMissing:["\u8FD8\u6CA1\u627E\u5230","Not found yet"],memoHint:["\u6BCF\u4E2A\u6545\u4E8B\u6848\u5B50\u91CC\u90FD\u85CF\u7740\u4E00\u6BB5\u56DE\u58F0\uFF0C\u53EA\u6709\u4E00\u7247\u955C\u7247\u770B\u5F97\u89C1\u5B83\u3002","Every story case hides one echo that only one lens can see."],statSolved:["\u7ED3\u6848","Cases closed"],statLocks:["\u5F00\u9501","Locks opened"],statStars:["\u661F\u661F","Stars"],statCoop:["\u5408\u4F5C\u7ED3\u6848","With friends"],setLang:["\u8BED\u8A00","Language"],setMusic:["\u97F3\u4E50","Music"],setSfx:["\u97F3\u6548","Sound effects"],setLook:["\u8F6C\u5411\u7075\u654F\u5EA6","Look sensitivity"],setQuality:["\u753B\u8D28","Graphics"],qAuto:["\u81EA\u52A8","Auto"],qLow:["\u4F4E","Low"],qMedium:["\u4E2D","Medium"],qHigh:["\u9AD8","High"],on:["\u5F00","On"],off:["\u5173","Off"],setCalm:["\u51CF\u5C11\u6643\u52A8","Reduce motion"],privacy:["\u9690\u79C1\u8BF4\u660E","Privacy"],tut1:["\u8D70\u51E0\u6B65\u770B\u770B\u3002","Take a few steps."],tut1keys:["WASD \u6216\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u79FB\u52A8\u9F20\u6807\u770B\u56DB\u5468\u3002\u6309 Esc \u53EF\u4EE5\u653E\u5F00\u9F20\u6807\u3002","WASD or arrow keys to move, move the mouse to look around. Esc frees the mouse."],tut1touch:["\u7528\u5DE6\u4E0B\u89D2\u7684\u6447\u6746\u79FB\u52A8\uFF0C\u62D6\u52A8\u753B\u9762\u6765\u8F6C\u5934","Move with the stick at the lower left, drag the screen to look around"],tut2:["\u8D70\u5230\u6709\u989C\u8272\u5706\u5708\u7684\u684C\u5B50\u65C1\uFF0C\u70B9\u201C\u67E5\u770B\u201D\u3002","Walk up to a table with a coloured ring and choose Look."],tut2keys:["\u8D70\u5230\u6709\u989C\u8272\u5706\u5708\u7684\u684C\u5B50\u65C1\uFF0C\u6309 E \u6216\u70B9\u4E00\u4E0B\u9F20\u6807\u3002","Walk up to a table with a coloured ring and press E or click."],tut3:["\u6BCF\u7247\u955C\u7247\u53EA\u770B\u5F97\u6E05\u540C\u8272\u7684\u6587\u4EF6\u3002\u6362\u4E00\u7247\u955C\u7247\uFF0C\u518D\u770B\u522B\u7684\u6587\u4EF6\u3002","Each lens only reads documents of its own colour. Switch lens and read another one."],tut4:["\u7EBF\u7D22\u9F50\u4E86\u3002\u95E8\u8FB9\u7684\u9762\u677F\u5C31\u662F\u9501\uFF0C\u628A\u5BC6\u7801\u62FC\u51FA\u6765\u3002","You have the clues. The panel by the door is the lock. Work out the code."],skip:["\u8DF3\u8FC7\u6D4B\u8BD5","Skip the test"],helpKeys:["WASD \u79FB\u52A8|\u9F20\u6807 \u770B\u56DB\u5468|E \u6216\u70B9\u51FB \u67E5\u770B|Q \u6807\u8BB0|Esc \u653E\u5F00\u9F20\u6807","WASD move|Mouse to look around|E or click to use|Q ping|Esc frees the mouse"],helpSolo:["WASD \u79FB\u52A8|\u9F20\u6807 \u770B\u56DB\u5468|E \u6216\u70B9\u51FB \u67E5\u770B|1\u20133 \u6362\u955C\u7247|Esc \u653E\u5F00\u9F20\u6807","WASD move|Mouse to look around|E or click to use|1\u20133 switch lens|Esc frees the mouse"],lookHint:["\u70B9\u4E00\u4E0B\u753B\u9762\uFF0C\u7528\u9F20\u6807\u770B\u56DB\u5468","Click the view to look around with the mouse"],noWebgl:["\u8FD9\u4E2A\u6D4F\u89C8\u5668\u663E\u793A\u4E0D\u4E86 3D\u3002\u8BF7\u66F4\u65B0\u6D4F\u89C8\u5668\uFF0C\u6216\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u3002","This browser cannot show 3D. Update it, or turn on hardware acceleration."],lampGoal:["\u6700\u540E\u8981\u4EAE\u7684\u706F","Lamps that must end up lit"],lampStart:["\u73B0\u5728\u4E94\u76CF\u706F\u90FD\u662F\u706D\u7684\u3002","All five lamps are off now."],flips:["\u4F1A\u5207\u6362","flips"],playSignal:["\u64AD\u653E\u4FE1\u53F7","Play the signal"],channel:["\u9891\u9053 {n}","Channel {n}"],peakHeight:["\u6CE2\u5CF0\u9AD8\u5EA6","Peak height"],peakCount:["\u6CE2\u5CF0\u6570\u91CF","Number of peaks"],hourHand:["\u65F6\u9488","Hour hand"],minuteHand:["\u5206\u9488","Minute hand"]},oc={what:["\u4F60\u770B\u5230\u4EC0\u4E48\uFF1F","What do you see?"],come:["\u8FC7\u6765\u6211\u8FD9\u91CC","Come to me"],mine:["\u8FD9\u4EFD\u53EA\u6709\u4F60\u80FD\u770B","This one is for you"],note:["\u6211\u8BB0\u5230\u7B14\u8BB0\u4E86","I put it in the notes"],try:["\u6211\u6765\u5F00\u9501","Let me try the lock"],repeat:["\u518D\u8BF4\u4E00\u6B21","Say that again"],wait:["\u7B49\u4E00\u4E0B","Wait"],yes:["\u5BF9","Yes"],no:["\u4E0D\u5BF9","No"]},Ji="en";function ap(){Ji=Je.storage.get("echo-lang")||Je.language,document.documentElement.lang=Ji,document.title=G("title")}var xr=()=>Ji;function uu(i){Ji=i,Je.storage.set("echo-lang",Ji),document.documentElement.lang=Ji,document.title=G("title")}var at=i=>i[Ji];function G(i,e={}){return(Zv[i]||oc[i])[Ji==="zh"?0:1].replace(/\{(\w+)\}/g,(n,s)=>e[s])}function du(i,e,t){for(let[n,s]of Object.entries(e||{}))s==null||s===!1||(n.startsWith("on")?i.addEventListener(n.slice(2),s):n==="style"?i.style.cssText=s:i.setAttribute(n,s===!0?"":s));return i.append(...t.flat(3).filter(n=>n!=null&&n!==!1)),i}var T=(i,e,...t)=>du(document.createElement(i),e,t),qe=(i,e,...t)=>du(document.createElementNS("http://www.w3.org/2000/svg",i),e,t),lc=(i,...e)=>(i.replaceChildren(),du(i,null,e)),Fa=["#ff5a4a","#22b8cf","#f4b92f","#5fd38a","#c08bff","#ff9d5c"];function Dt(i,e=""){let t=document.getElementById("toasts"),n=T("div",{class:`toast ${e}`},i);for(t.append(n);t.children.length>3;)t.firstChild.remove();return setTimeout(()=>n.remove(),e==="award"?6e3:4200),n}var Oa=(i,e)=>{try{return{...e,...JSON.parse(Je.storage.get(i))}}catch{return{...e}}},hc=(i,e)=>Je.storage.set(i,JSON.stringify(e)),Jv={music:.6,sfx:.8,voice:1,sensitivity:1,quality:"auto",calm:!1},Kv={solved:0,locks:0,cleanWins:0,coop:0,daily:{},memos:[],best:{},awards:[]},cc=null;function Ii(){return cc||(cc=Oa("echo-settings",{...Jv,calm:matchMedia("(prefers-reduced-motion: reduce)").matches})),cc}function op(i){Object.assign(Ii(),i),hc("echo-settings",cc)}var Ki=()=>Oa("echo-progress",{}),lp=()=>Object.keys(Oa("echo-unsealed",{})),cp=i=>hc("echo-unsealed",{...Oa("echo-unsealed",{}),[i]:1}),vr=()=>{let i=Oa("echo-stats",Kv);return{...i,daily:{...i.daily},memos:[...i.memos],best:{...i.best},awards:[...i.awards]}},uc=[{id:"first",name:pe("\u5165\u804C","Sworn in"),how:pe("\u7ED3\u6389\u7B2C\u4E00\u4E2A\u6848\u5B50","Close your first case"),test:i=>i.solved>=1},{id:"clean",name:pe("\u96F6\u5931\u8BEF","No blind spots"),how:pe("\u4E0D\u51FA\u9519\u3001\u4E0D\u7528\u63D0\u793A\u7ED3\u6848","Close a case with no mistakes and no hints"),test:i=>i.cleanWins>=1},{id:"fast",name:pe("\u5FEB\u624B","Quick eyes"),how:pe("5 \u5206\u949F\u5185\u7ED3\u6389\u4E00\u4E2A\u6848\u5B50","Close a case in under 5 minutes"),test:i=>Object.values(i.best).some(e=>e<300)},{id:"team",name:pe("\u642D\u6863","Partners"),how:pe("\u548C\u670B\u53CB\u4E00\u8D77\u7ED3\u6848","Close a case with a friend"),test:i=>i.coop>=1},{id:"team10",name:pe("\u8001\u642D\u6863","Old partners"),how:pe("\u548C\u670B\u53CB\u4E00\u8D77\u7ED3 10 \u4E2A\u6848\u5B50","Close 10 cases with friends"),test:i=>i.coop>=10},{id:"locks",name:pe("\u5F00\u9501\u5320","Locksmith"),how:pe("\u6253\u5F00 50 \u9053\u9501","Open 50 locks"),test:i=>i.locks>=50},{id:"line",name:pe("\u5377\u5B97\u5F52\u6863","Case filed"),how:pe("\u5B8C\u6210\u4E00\u6761\u6545\u4E8B\u7EBF","Finish a story line"),test:(i,e)=>Pr.some(t=>t.levels.every(n=>e[n.id]))},{id:"story",name:pe("\u56DE\u58F0\u6B62\u606F","The echo fades"),how:pe("\u5B8C\u6210\u5168\u90E8\u6545\u4E8B\u7EBF","Finish every story line"),test:(i,e)=>jn().every(t=>e[t.id])},{id:"stars",name:pe("\u6EE1\u661F\u8C03\u67E5\u5458","Three-star agent"),how:pe("5 \u4E2A\u6848\u5B50\u62FF\u5230\u4E09\u661F","Earn three stars on 5 cases"),test:(i,e)=>Object.values(e).filter(t=>t===3).length>=5},{id:"memo",name:pe("\u542C\u89C1\u4E86","I heard that"),how:pe("\u627E\u5230\u4E00\u6BB5\u9690\u85CF\u7684\u56DE\u58F0","Find a hidden echo"),test:i=>i.memos.length>=1},{id:"memos",name:pe("\u5168\u90E8\u542C\u89C1","Every last word"),how:pe("\u627E\u5230\u6240\u6709\u9690\u85CF\u7684\u56DE\u58F0","Find every hidden echo"),test:i=>jn().filter(e=>e.memo).every(e=>i.memos.includes(e.id))},{id:"streak",name:pe("\u6BCF\u65E5\u4E00\u6848","A case a day"),how:pe("\u8FDE\u7EED 3 \u5929\u5B8C\u6210\u6BCF\u65E5\u8C1C\u6848","Solve the daily case 3 days in a row"),test:i=>fu(i)>=3}];function fu(i,e=Ts()){let t=new Date(`${e}T00:00:00Z`),n=()=>t.toISOString().slice(0,10);i.daily[n()]||t.setUTCDate(t.getUTCDate()-1);let s=0;for(;i.daily[n()];)s++,t.setUTCDate(t.getUTCDate()-1);return s}function hp(i){let e=Ki(),t=uc.filter(n=>!i.awards.includes(n.id)&&n.test(i,e));return i.awards.push(...t.map(n=>n.id)),hc("echo-stats",i),t}function pu({level:i,stars:e,seconds:t,mistakes:n,hints:s,players:r,locks:a}){let o=vr();if(i.id!=="tutorial"&&(o.solved++,o.locks+=a,!n&&!s&&o.cleanWins++,r>1&&o.coop++,o.best[i.line.id==="cold"?"cold":i.id]=Math.min(t,o.best[i.line.id==="cold"?"cold":i.id]??1/0)),i.line.id==="daily")o.daily[i.id.slice(6)]=Math.max(e,o.daily[i.id.slice(6)]||0);else if(i.line.id!=="cold"){let l=Ki();l[i.id]=Math.max(e,l[i.id]||0),hc("echo-progress",l)}return hp(o)}function mu(i){let e=vr();return e.memos.includes(i)?[]:(e.memos.push(i),hp(e))}var ct=null,yr,Rn,ka,Ba,gu,fp=!1,_u=null,dc=null,kn=i=>440*2**((i-69)/12);function jv(i){let e=ct.createBuffer(2,ct.sampleRate*i,ct.sampleRate);for(let t=0;t<2;t++){let n=e.getChannelData(t);for(let s=0;s<n.length;s++)n[s]=(Math.random()*2-1)*(1-s/n.length)**2.6}return e}function Qv(){if(ct)return;let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ct=new i;let e=ct.createDynamicsCompressor();e.threshold.value=-12,yr=ct.createGain(),yr.connect(e).connect(ct.destination),Rn=ct.createGain(),ka=ct.createGain(),Rn.connect(yr),ka.connect(yr),Ba=ct.createConvolver(),Ba.buffer=jv(3.2);let t=ct.createGain();t.gain.value=.55,Ba.connect(t).connect(yr),gu=ct.createBuffer(1,ct.sampleRate,ct.sampleRate);let n=gu.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;za(),_u&&dt.music(_u)}function za(){if(!ct)return;let i=Ii(),e=ct.currentTime,t=Je.settings.muteAudio||fp||document.hidden;yr.gain.setTargetAtTime(t?0:.9,e,.05),Rn.gain.setTargetAtTime(i.music*.5,e,.1),ka.gain.setTargetAtTime(i.sfx,e,.02)}for(let i of["pointerdown","touchend","keydown"])window.addEventListener(i,()=>{Qv(),ct&&ct.state!=="running"&&ct.resume().catch(()=>{})},{passive:!0});document.addEventListener("visibilitychange",za);Je.onSettings(za);function It({freq:i,to:e,at:t=0,attack:n=.005,hold:s=0,release:r=.2,gain:a=.2,type:o="sine",bus:l=ka,send:c=0,filter:u,detune:d=0,pan:h=0}){let f=ct.currentTime+t,m=ct.createOscillator();m.type=o,m.detune.value=d,m.frequency.setValueAtTime(i,f),e&&m.frequency.exponentialRampToValueAtTime(e,f+n+s+r);let x=ct.createGain();x.gain.setValueAtTime(1e-4,f),x.gain.exponentialRampToValueAtTime(a,f+n),x.gain.setValueAtTime(a,f+n+s),x.gain.exponentialRampToValueAtTime(1e-4,f+n+s+r);let g=m;if(u){let p=ct.createBiquadFilter();p.type="lowpass",p.frequency.value=u,g=g.connect(p)}if(g=g.connect(x),h){let p=ct.createStereoPanner();p.pan.value=h,g=g.connect(p)}if(g.connect(l),c){let p=ct.createGain();p.gain.value=c,g.connect(p).connect(Ba)}m.start(f),m.stop(f+n+s+r+.05)}function Bn({at:i=0,length:e=.1,gain:t=.2,freq:n=1200,q:s=.8,type:r="bandpass",sweep:a,bus:o=ka,send:l=0,attack:c=.004}){let u=ct.currentTime+i,d=ct.createBufferSource();d.buffer=gu,d.loop=!0;let h=ct.createBiquadFilter();h.type=r,h.Q.value=s,h.frequency.setValueAtTime(n,u),a&&h.frequency.exponentialRampToValueAtTime(a,u+e);let f=ct.createGain();if(f.gain.setValueAtTime(1e-4,u),f.gain.exponentialRampToValueAtTime(t,u+c),f.gain.exponentialRampToValueAtTime(1e-4,u+e),d.connect(h).connect(f).connect(o),l){let m=ct.createGain();m.gain.value=l,f.connect(m).connect(Ba)}d.start(u,Math.random()*.8),d.stop(u+e+.05)}var up={menu:{beat:.62,chords:[[45,52,57,60,64],[41,48,57,60,65],[43,50,55,59,64],[40,47,55,59,62]],scale:[69,71,72,76,79,81],lead:"pluck",density:.3,air:0},archive:{beat:.78,chords:[[38,45,53,57,60],[36,43,52,55,58],[34,41,50,53,57],[33,40,49,52,55]],scale:[62,65,69,70,72,77],lead:"pluck",density:.22,air:.012},station:{beat:.9,chords:[[40,47,52,59,66],[36,43,52,59,62],[38,45,54,57,64],[33,45,52,59,60]],scale:[71,74,76,78,83,86],lead:"glass",density:.24,air:.02},noir:{beat:.66,chords:[[36,46,51,55,62],[41,48,56,60,63],[38,48,53,56,60],[43,47,53,59,63]],scale:[60,63,65,66,67,70,75],lead:"keys",density:.34,bass:!0,air:.016},sea:{beat:1,chords:[[33,45,52,55,59],[31,43,50,57,59],[36,43,52,55,62],[35,42,50,57,61]],scale:[64,67,69,71,74,79],lead:"glass",density:.2,air:.028},theatre:{beat:.5,chords:[[45,52,57,60,64],[44,52,56,59,64],[41,48,57,60,65],[40,47,56,59,62]],scale:[69,71,72,74,76,77,80],lead:"keys",density:.42,waltz:!0,air:0},snow:{beat:.84,chords:[[41,48,57,60,67],[38,45,57,60,65],[46,53,57,62,65],[36,48,55,58,64]],scale:[72,74,77,79,81,84],lead:"pluck",density:.26,air:.022}},dp={pluck:(i,e,t)=>{It({freq:kn(i),at:e,release:1.6,gain:.07*t,type:"triangle",filter:2400,bus:Rn,send:.5}),It({freq:kn(i+12),at:e,release:.5,gain:.018*t,bus:Rn,send:.4})},glass:(i,e,t)=>{It({freq:kn(i),at:e,attack:.02,release:2.8,gain:.042*t,bus:Rn,send:.9}),It({freq:kn(i)*2.76,at:e,release:.9,gain:.008*t,bus:Rn,send:.9})},keys:(i,e,t)=>{It({freq:kn(i),at:e,release:1.3,gain:.075*t,type:"triangle",filter:1500,bus:Rn,send:.35}),It({freq:kn(i),at:e,release:.35,gain:.02*t,type:"square",filter:1800,bus:Rn,send:.2})}};function ey(i){let e=up[i]||up.menu,t=0,n=ct.currentTime+.15,s=2,r=e.waltz?6:8,a=()=>{for(;n<ct.currentTime+.6;){let o=Math.max(0,n-ct.currentTime),l=Math.floor(t/r),c=e.chords[l%e.chords.length],u=t%r;if(u===0){let d=r*e.beat;c.forEach((h,f)=>{for(let m of[-6,6])It({freq:kn(h),at:o,attack:d*.32,hold:d*.3,release:d*.75,gain:f?.017:.03,type:"sawtooth",detune:m,filter:420+f*130,bus:Rn,send:.35,pan:(f%2?1:-1)*.3})}),e.air&&Bn({at:o,length:d*1.1,attack:d*.5,gain:e.air,freq:420,sweep:900,q:.5,bus:Rn})}if(e.bass&&u%2===0){let d=[c[0],c[0]+7,c[0]+12,c[0]+10][u/2];It({freq:kn(d),at:o,release:.5,gain:.1,type:"triangle",filter:500,bus:Rn}),Bn({at:o+e.beat*.66,length:.06,gain:.012,freq:7e3,type:"highpass",bus:Rn})}e.waltz&&u%3!==0&&It({freq:kn(c[2+u%2]),at:o,release:.35,gain:.03,type:"triangle",bus:Rn,send:.3}),Math.random()<e.density&&(s=Math.max(0,Math.min(e.scale.length-1,s+Math.floor(Math.random()*5)-2)),dp[e.lead](e.scale[s],o,.7+Math.random()*.4),Math.random()<.28&&dp[e.lead](e.scale[Math.max(0,s-2)],o+e.beat*.5,.55)),t++,n+=e.beat}n<ct.currentTime&&(n=ct.currentTime+.1)};return a(),{name:i,timer:setInterval(a,200)}}var dt={music(i){_u=i,!(!ct||dc?.name===i)&&(dc&&clearInterval(dc.timer),dc=i?ey(i):null)},refresh:za,setAd(i){fp=i,za()},play(i,e){!ct||ct.state!=="running"||ty[i]?.(e)}},fc=(i,e,t=.12)=>i.forEach((n,s)=>It({freq:kn(n),at:s*e,release:.9,gain:t,type:"triangle",send:.6})),ty={click:()=>{Bn({length:.03,gain:.12,freq:2600}),It({freq:900,to:500,release:.04,gain:.05})},step(i){let e=i==="station"?1500:i==="noir"?1100:480;Bn({length:.08,gain:.05+Math.random()*.02,freq:e*(.85+Math.random()*.3),q:1.2,send:.12}),It({freq:i==="station"?170:95,to:60,release:.07,gain:.08})},paper:()=>{Bn({length:.2,gain:.14,freq:2200,sweep:5200,q:.7}),Bn({at:.09,length:.12,gain:.08,freq:4200,sweep:2600})},lens:()=>{It({freq:520,to:1300,release:.16,gain:.09,type:"triangle",send:.5}),Bn({length:.12,gain:.05,freq:5200})},dial:()=>{Bn({length:.025,gain:.16,freq:3400,q:2})},wrong:()=>{It({freq:150,to:92,hold:.14,release:.3,gain:.22,type:"sawtooth",filter:700}),It({freq:157,to:95,hold:.14,release:.3,gain:.18,type:"square",filter:500})},unlock:()=>{Bn({length:.05,gain:.3,freq:1700}),It({freq:210,to:120,release:.12,gain:.25,type:"square",filter:900}),fc([69,76,81,85],.09)},door(i){Bn({at:.25,length:1.1,attack:.2,gain:.16,freq:i==="station"?900:260,sweep:i==="station"?260:420,q:.6,send:.3}),It({freq:62,at:1.2,to:40,release:.35,gain:.3,send:.3})},ping:()=>{It({freq:1046,release:.5,gain:.12,send:.7}),It({freq:1568,at:.1,release:.6,gain:.08,send:.7})},message:()=>{It({freq:740,release:.09,gain:.1}),It({freq:988,at:.07,release:.14,gain:.08})},hint:()=>fc([64,71,76],.12,.09),echo:()=>{fc([57,64,69,72,76],.16,.08),Bn({length:1.6,attack:.6,gain:.03,freq:900,sweep:2400,send:1})},heart:()=>{It({freq:62,to:42,release:.16,gain:.34}),It({freq:56,to:40,at:.24,release:.18,gain:.24})},win:()=>{fc([57,64,69,73,76,81],.13,.13),[57,61,64,69].forEach(i=>It({freq:kn(i),at:.85,attack:.1,hold:.9,release:1.6,gain:.05,type:"sawtooth",filter:1400,send:.6}))},lose:()=>[[57,60,64],[55,58,62],[53,56,60]].forEach((i,e)=>i.forEach(t=>It({freq:kn(t-12),at:e*.42,attack:.04,hold:.2,release:.9,gain:.08,type:"sawtooth",filter:700,send:.5}))),stamp:()=>{Bn({length:.09,gain:.5,freq:300,type:"lowpass"}),It({freq:130,to:50,release:.13,gain:.5})},morse(i){let e=0,t=.09;for(let n of i){for(let s of n){let r=s==="\xB7"?t:t*3;It({freq:660,at:e,attack:.006,hold:r-.012,release:.012,gain:.16}),e+=r+t}e+=t*5}}};var mp={red:"#e5483f",blue:"#3c7be0",yellow:"#e9b628",green:"#3fa563",white:"#fbfbf5",purple:"#9455c9"},gp=i=>at($a.find(e=>e.id===i)),xu=i=>T("span",{class:"bulb"},T("i",{style:`background:${mp[i]}`}),T("b",null,gp(i)));function ny(i,e,t=300,n=26,s=130){let r=`M0 ${s}`,a=160;for(let o=0;o<=a;o++){let l=o/a*t,c=s-Math.sin(o/a*Math.PI*2*e)*i*n;r+=`L${l.toFixed(1)} ${c.toFixed(1)}`}return r}function vu(i,e,t){let n=[];for(let s=-4;s<=4;s++)n.push(qe("path",{d:`M0 ${130+s*26}H300`,class:s?"thin":"axis"}),s?qe("text",{x:4,y:130-s*26-3,class:"tick"},String(Math.abs(s))):null);for(let s=0;s<=300;s+=30)n.push(qe("path",{d:`M${s} 14V246`,class:"thin"}));return qe("svg",{viewBox:"0 0 300 260",class:"scope",role:"img","aria-label":t||""},n,qe("path",{d:ny(i,e),class:"trace"}))}function yu(i){let e=[];for(let n=0;n<60;n++){let s=n*Math.PI/30,r=n%5?86:78;e.push(qe("path",{d:`M${100+Math.sin(s)*r} ${100-Math.cos(s)*r}L${100+Math.sin(s)*90} ${100-Math.cos(s)*90}`,class:n%5?"thin":"axis"}))}for(let n=1;n<=12;n++){let s=n*Math.PI/6;e.push(qe("text",{x:100+Math.sin(s)*65,y:106-Math.cos(s)*65,"text-anchor":"middle",class:"hour"},String(n)))}let t=(n,s,r)=>qe("path",{d:`M100 ${100+s*.18}V${100-s}`,class:r,transform:`rotate(${n} 100 100)`});return qe("svg",{viewBox:"0 0 200 200",class:"clock"},qe("circle",{cx:100,cy:100,r:95,class:"face"}),e,t(i/2,44,"hand short"),t(i%60*6,70,"hand long"),qe("circle",{cx:100,cy:100,r:5,class:"pin"}))}function iy({id:i,v:e}){let[t,n,s,r]=e,a=Number(i),o=["#e8b894","#c98d64","#f0c9a8","#a56a45","#dba57e","#8c5a3c"][a%6],l=["#3b2a22","#6b4a2c","#23232b","#8d8a86","#523026","#2b2b2b"][a*5%6],c=["#394073","#5b6b52","#70405a","#49606e","#7a5a3a","#4a4a55"][a*7%6],u=[qe("rect",{width:120,height:140,fill:"#bccbb9"}),[30,55,80,105].map(h=>qe("path",{d:`M0 ${h}H120`,stroke:"#a3b5a0"})),qe("path",{d:"M12 140C14 108 38 102 60 102S106 108 108 140Z",fill:c}),qe("rect",{x:50,y:86,width:20,height:22,fill:o}),qe("ellipse",{cx:60,cy:66,rx:25,ry:31,fill:o}),qe("path",{d:"M35 62C32 34 46 28 60 28S88 34 85 62C82 46 74 42 60 42S38 46 35 62Z",fill:l}),s===2&&qe("path",{d:"M35 68C36 104 50 108 60 108S84 104 85 68C80 80 74 80 60 80S40 80 35 68Z",fill:l}),qe("path",{d:s===2?"M52 88H68":"M51 85Q60 90 69 85",stroke:"#7d3b34","stroke-width":3,fill:"none","stroke-linecap":"round"}),s===1&&qe("path",{d:"M60 77C54 73 46 76 42 82C50 84 56 83 60 80C64 83 70 84 78 82C74 76 66 73 60 77Z",fill:l}),qe("path",{d:"M60 62V74",stroke:"rgba(0,0,0,.25)","stroke-width":3,"stroke-linecap":"round"}),qe("circle",{cx:50,cy:62,r:2.6,fill:"#1f2247"}),qe("circle",{cx:70,cy:62,r:2.6,fill:"#1f2247"}),n===1&&[50,70].map(h=>qe("circle",{cx:h,cy:62,r:8.5,fill:"rgba(255,255,255,.35)",stroke:"#1f2247","stroke-width":2.6})),n===2&&[41,62].map(h=>qe("rect",{x:h,y:55,width:17,height:13,fill:"rgba(255,255,255,.35)",stroke:"#1f2247","stroke-width":2.8})),n>0&&qe("path",{d:"M58 61H62",stroke:"#1f2247","stroke-width":2.6}),t===1&&[qe("path",{d:"M24 42Q60 32 96 42Q60 50 24 42Z",fill:"#2a2438"}),qe("path",{d:"M38 40C38 14 46 12 60 14S82 14 82 40Q60 34 38 40Z",fill:"#2a2438"}),qe("path",{d:"M38 38Q60 32 82 38V32Q60 26 38 32Z",fill:"#b98a45"})],t===2&&[qe("path",{d:"M33 46C32 18 46 12 60 12S88 18 87 46Z",fill:"#b8433c"}),qe("rect",{x:31,y:40,width:58,height:10,rx:4,fill:"#e2e6d4"}),qe("circle",{cx:60,cy:11,r:6,fill:"#e2e6d4"})],r===0&&qe("path",{d:"M54 106H66L63 114L68 136L60 140L52 136L57 114Z",fill:"#a8322c"}),r===1&&qe("path",{d:"M60 113L44 105V121ZM60 113L76 105V121Z",fill:"#1f2247",stroke:"#e2e6d4","stroke-width":1.5}),r===2&&[qe("path",{d:"M34 100Q60 116 86 100V113Q60 128 34 113Z",fill:"#d99a2b"}),qe("path",{d:"M70 114L82 111L86 140H72Z",fill:"#c48720"})]],d=ws.map((h,f)=>at({zh:h.values[e[f]][0],en:h.values[e[f]][1]})).join(", ");return T("figure",{class:"mug"},qe("svg",{viewBox:"0 0 120 140",role:"img","aria-label":d},u),T("figcaption",null,i))}function sy({size:i,kind:e,walls:t,rows:n}){let r=[];for(let o=0;o<i;o++){for(let l=0;l<i;l++){let c=o>=n[0]&&o<=n[1];r.push(qe("rect",{x:26+l*50,y:26+o*50,width:50,height:50,class:c?"cell":"cell torn"}))}r.push(qe("text",{x:13,y:26+o*50+31,"text-anchor":"middle",class:"hour"},"ABCDE"[o]),qe("text",{x:26+o*50+25,y:19,"text-anchor":"middle",class:"hour"},String(o+1)))}let a=t.map(([o,l])=>qe("path",{d:e==="v"?`M${26+(l+1)*50} ${26+o*50}v50`:`M${26+l*50} ${26+(o+1)*50}h50`,class:"wall"}));return qe("svg",{viewBox:`0 0 ${i*50+36} ${i*50+36}`,class:"maze"},r,a)}var pp=i=>T("span",{class:"morse"},[...i].map(e=>T("i",{class:e==="\xB7"?"dot-s":"dash"}))),ry=i=>T("ul",{class:"notes"},i.map(e=>T("li",null,at(e)))),ay={plate:({items:i})=>T("div",{class:"plate"},i.map(e=>T("span",null,e))),table:({rows:i})=>T("div",{class:"pairs"},i.map(([e,t])=>T("div",null,T("span",{class:"sym"},e),T("b",null,t)))),lamps:({items:i})=>T("div",{class:"lamps"},i.map(xu)),colorfacts:({rows:i})=>T("div",{class:"facts"},i.map(e=>T("div",null,xu(e.c),T("em",null,"="),e.ref?[xu(e.ref),T("em",null,`${e.d<0?"\u2212":"+"} ${Math.abs(e.d)}`)]:T("em",null,String(e.v))))),tiles:({text:i,list:e,note:t})=>T("div",null,T("div",{class:"tiles"},(e||[...i]).map(n=>T("span",null,n))),t&&T("p",{class:"small"},at(t))),big:({rows:i})=>T("div",{class:"bigtext"},i.map(e=>T("p",null,at(e)))),alphabet:({note:i})=>T("div",null,T("div",{class:"tiles tight"},[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(e=>T("span",null,e))),T("p",{class:"small"},at(i))),switchmap:({target:i,rows:e})=>T("div",null,i&&T("div",{class:"goal"},T("p",null,G("lampGoal")),T("div",{class:"lampline"},[1,2,3,4,5].map(t=>T("i",{class:i.includes(t)?"on":""},String(t)))),T("p",{class:"small"},G("lampStart"))),e.map(t=>T("div",{class:"swrow"},T("b",null,t.sw),T("span",null,G("flips")),T("div",{class:"lampline"},[1,2,3,4,5].map(n=>T("i",{class:t.lamps.includes(n)?"hit":""},t.lamps.includes(n)?String(n):"")))))),morse:({code:i})=>T("div",null,T("div",{class:"tape"},i.map(pp)),T("button",{onclick:()=>dt.play("morse",i)},G("playSignal"))),codes:({rows:i})=>T("div",{class:"pairs codes"},i.map(([e,t])=>T("div",null,T("b",null,e),pp(t)))),board:({rows:i})=>T("table",{class:"board"},T("tr",null,T("th"),[1,2,3,4,5].map(e=>T("th",null,String(e)))),i.map(e=>T("tr",null,T("th",null,e.r),e.cells.map(t=>T("td",null,t))))),formula:({rows:i})=>T("ol",{class:"formula"},i.map(e=>T("li",null,e))),wires:({items:i})=>qe("svg",{viewBox:"0 0 320 210",class:"wiring"},qe("rect",{x:2,y:2,width:316,height:206,rx:6,class:"boxback"}),i.map((e,t)=>{let n=28+t*38,s=`M44 ${n}C110 ${n+(t%2?22:-18)} 190 ${n+(t%2?-20:20)} 224 ${n}`;return[qe("path",{d:s,stroke:"#0d0f22","stroke-width":13,fill:"none"}),qe("path",{d:s,stroke:mp[e],"stroke-width":8,fill:"none"}),qe("text",{x:24,y:n+7,"text-anchor":"middle",class:"wnum"},String(t+1)),qe("text",{x:238,y:n+7,class:"wname"},gp(e))]})),files:({people:i})=>T("div",{class:"files"},i.map(e=>T("div",null,T("b",null,at(e.name)),T("dl",null,e.facts.map(([t,n])=>[T("dt",null,at(t)),T("dd",null,at(n))]))))),faces:({faces:i})=>T("div",{class:"mugs"},i.map(iy)),maze:sy,wave:({h:i,p:e})=>vu(i,e),clock:({m:i})=>T("div",{class:"photo"},yu(i)),punch:({holes:i})=>T("table",{class:"board punch"},T("tr",null,T("th"),[1,2,3,4].map(e=>T("th",null,String(e)))),[0,1,2,3].map(e=>T("tr",null,T("th",null,"ABCD"[e]),[0,1,2,3].map(t=>T("td",{class:i.includes(e*4+t)?"hole":""})))))};function pc(i){let e=i.art?ay[i.art.k](i.art):ry(i.lines);return T("div",{class:"sheet","data-art":i.art?.k||"lines"},i.head&&i.art?.k!=="board"?T("p",{class:"sheethead"},at(i.head)):null,e,i.art?T("p",{class:"sr"},at(i.body)):null)}function _p(i){let e=T("canvas",{width:960,height:420,class:"scramble","aria-hidden":"true"}),t=e.getContext("2d");t.fillStyle="#dbe5d5",t.fillRect(0,0,960,420),t.globalCompositeOperation="multiply";let n="\u25B3\u25A1\u25CB\u25C7\u2606\u271A\u263EABCDEFGHKMNRSTXZ0123456789\u53E3\u65E5\u76EE\u7530\u4E2D\u56DE\u4E95\u4E94\u738B",s=[["#ff8d80",210],["#7fdcea",210],["#ffd97a",140],[i,150]];for(let[r,a]of s){t.fillStyle=r;for(let o=0;o<a;o++)t.save(),t.translate(Math.random()*960,30+Math.floor(Math.random()*7)*60+Math.random()*12),t.rotate((Math.random()-.5)*.5),t.font=`700 ${34+Math.random()*26}px system-ui, sans-serif`,t.fillText(n[Math.floor(Math.random()*n.length)],-20,14),t.restore()}return e}var pi=()=>dt.play("dial");function xp({kind:i,length:e}){let t=Array(e).fill(""),n=0,s=T("div",{class:"cells"}),r=()=>s.replaceChildren(...t.map((u,d)=>T("button",{class:"cell",type:"button","aria-current":d===n?"true":null,onclick:()=>{n=d,r()}},u||" "))),a=u=>{pi(),t[n]=u,n=Math.min(e-1,n+1),r()},o=()=>{pi(),t[n]||(n=Math.max(0,n-1)),t[n]="",r()},l=i==="digits"?[..."1234567890"]:[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];r();let c=i==="digits"?/^[0-9]$/:/^[a-z]$/i;return{el:T("div",null,s,T("div",{class:`keys ${i}`},l.map(u=>T("button",{type:"button",onclick:()=>a(u)},u)),T("button",{type:"button",class:"del","aria-label":G("erase"),onclick:o},"\u232B"))),read:()=>t.join(""),full:()=>t.every(Boolean),key(u){if(c.test(u.key)&&!u.ctrlKey&&!u.metaKey)a(u.key.toUpperCase());else if(u.key==="Backspace")o();else if(u.key==="ArrowLeft")n=Math.max(0,n-1),r();else if(u.key==="ArrowRight")n=Math.min(e-1,n+1),r();else return!1;return!0}}}function oy(){let i=[0,0,0,0,0];return{el:T("div",{class:"switches"},i.map((e,t)=>T("button",{type:"button",class:"switch","aria-pressed":"false",onclick:n=>{pi(),i[t]^=1,n.currentTarget.setAttribute("aria-pressed",String(!!i[t]))}},T("i"),T("b",null,"ABCDE"[t])))),read:()=>i.join(""),full:()=>i.some(Boolean)}}function ly({items:i}){let e=[],t=T("ol",{class:"slots"}),n=T("div",{class:"row wrap"}),s=()=>{t.replaceChildren(...i.map((r,a)=>T("li",null,e[a]?T("button",{type:"button",onclick:()=>{pi(),e.splice(a,1),s()}},at(e[a])):T("span",null," ")))),n.replaceChildren(...i.filter(r=>!e.includes(r)).map(r=>T("button",{type:"button",onclick:()=>{pi(),e.push(r),s()}},at(r))))};return s(),{el:T("div",null,T("p",{class:"small"},G("tapOrder")),t,n),read:()=>e.map(r=>r.id).join(","),full:()=>e.length===i.length}}function cy({options:i,look:e}){let t="",n=T("div",{class:`choices ${e||""}`},i.map((s,r)=>T("button",{type:"button","aria-pressed":"false",onclick:a=>{pi(),t=s.id,[...n.children].forEach(o=>o.setAttribute("aria-pressed",String(o===a.currentTarget)))}},e==="wires"?[T("span",{class:"wire",style:`--bend:${r%2?1:-1}`}),T("b",null,at(s))]:e==="numbers"?T("b",null,s.id):at(s))));return{el:n,read:()=>t,full:()=>!!t}}function mc(i,e,t){return T("div",{class:"stepper"},T("span",null,i),T("button",{type:"button","aria-label":`${i} \u2212`,onclick:()=>{pi(),t(-1)}},"\u2212"),T("button",{type:"button","aria-label":`${i} +`,onclick:()=>{pi(),t(1)}},"+"))}function hy(){let i=[{h:1,p:1},{h:1,p:1}],e=(n,s)=>Math.max(1,Math.min(s,n));return{el:T("div",{class:"tuner"},i.map((n,s)=>{let r=T("div"),a=()=>r.replaceChildren(vu(n.h,n.p));return a(),T("div",null,T("h3",null,G("channel",{n:"AB"[s]})),r,mc(G("peakHeight"),()=>n.h,o=>{n.h=e(n.h+o,4),a()}),mc(G("peakCount"),()=>n.p,o=>{n.p=e(n.p+o,6),a()}))})),read:()=>i.map(n=>`${n.h}${n.p}`).join(""),full:()=>!0}}function uy(){let i=0,e=T("div",{class:"clockset"}),t=()=>e.replaceChildren(yu(i),T("output",null,`${Math.floor(i/60)||12}:${String(i%60).padStart(2,"0")}`)),n=s=>{i=(i+s+720)%720,t()};return t(),{el:T("div",null,e,mc(G("hourHand"),null,s=>n(s*60)),mc(G("minuteHand"),null,s=>n(s*5))),read:()=>String(i),full:()=>!0}}function dy(){let i=Array(16).fill(0),e=t=>T("td",null,T("button",{type:"button","aria-pressed":"false","aria-label":"ABCD"[Math.floor(t/4)]+(t%4+1),onclick:n=>{pi(),i[t]^=1,n.currentTarget.setAttribute("aria-pressed",String(!!i[t]))}}));return{el:T("table",{class:"board punch input"},T("tr",null,T("th"),[1,2,3,4].map(t=>T("th",null,String(t)))),[0,1,2,3].map(t=>T("tr",null,T("th",null,"ABCD"[t]),[0,1,2,3].map(n=>e(t*4+n))))),read:()=>i.join(""),full:()=>i.some(Boolean)}}function fy({size:i,start:e,exit:t}){let n="",r={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]},a=()=>{let h=[e];for(let f of n)h.push([h.at(-1)[0]+r[f][0],h.at(-1)[1]+r[f][1]]);return h},o=([h,f])=>`${26+f*50+25} ${26+h*50+25}`,l=T("div");function c(){let h=[];for(let g=0;g<i;g++){for(let p=0;p<i;p++)h.push(qe("rect",{x:26+p*50,y:26+g*50,width:50,height:50,class:"cell"}));h.push(qe("text",{x:13,y:26+g*50+31,"text-anchor":"middle",class:"hour"},"ABCDE"[g]),qe("text",{x:26+g*50+25,y:19,"text-anchor":"middle",class:"hour"},String(g+1)))}let f=a(),[m,x]=t;l.replaceChildren(qe("svg",{viewBox:`0 0 ${i*50+36} ${i*50+36}`,class:"maze input"},h,qe("rect",{x:26+x*50+7,y:26+m*50+7,width:36,height:36,class:"exit"}),qe("text",{x:26+x*50+25,y:26+m*50+31,"text-anchor":"middle",class:"exitlabel"},"EXIT"),qe("path",{d:`M${f.map(o).join("L")}`,class:"trail"}),qe("circle",{cx:o(e).split(" ")[0],cy:o(e).split(" ")[1],r:6,class:"pin"}),qe("circle",{cx:o(f.at(-1)).split(" ")[0],cy:o(f.at(-1)).split(" ")[1],r:12,class:"token"})))}let u=h=>{let[f,m]=a().at(-1),x=[f+r[h][0],m+r[h][1]];x[0]<0||x[1]<0||x[0]>=i||x[1]>=i||n.length>=40||(pi(),n={U:"D",D:"U",L:"R",R:"L"}[n.at(-1)]===h?n.slice(0,-1):n+h,c())};c();let d=(h,f,m)=>T("button",{type:"button",class:`go-${h}`,"aria-label":m,onclick:()=>u(h)},f);return{el:T("div",null,l,T("div",{class:"pad"},d("U","\u25B2","up"),d("L","\u25C0","left"),d("R","\u25B6","right"),d("D","\u25BC","down"))),read:()=>n,full:()=>a().at(-1).join()===t.join(),key(h){let f={ArrowUp:"U",ArrowDown:"D",ArrowLeft:"L",ArrowRight:"R",w:"U",s:"D",a:"L",d:"R"}[h.key];return f?(u(f),!0):!1}}}var py={digits:xp,letters:xp,switches:oy,order:ly,choice:cy,wave:hy,clock:uy,punch:dy,maze:fy},gc=i=>py[i.kind](i);var my=["fuck","fucking","fucker","fuk","shit","bitch","cunt","dick","cock","pussy","whore","slut","bastard","asshole","wanker","twat","nigger","nigga","faggot","fag","retard","rape","rapist","porn","nazi","kys"],gy=["\u50BB\u903C","\u50BB\u5C44","\u715E\u7B14","\u64CD\u4F60","\u8349\u4F60\u5988","\u4F60\u5988\u7684","\u4ED6\u5988\u7684","\u5988\u903C","\u9E21\u5DF4","\u5A4A\u5B50","\u8D31\u4EBA","\u5F3A\u5978","\u53BB\u6B7B","\u6B7B\u5168\u5BB6","\u72D7\u5A18\u517B","\u738B\u516B\u86CB","\u6742\u79CD","\u652F\u90A3"],_y=i=>[...i].join("[\\s._*-]*"),xy=new RegExp(`(?<![a-z])(?:${my.map(_y).join("|")})(?:s|ed|er)?(?![a-z])`,"gi"),vy=new RegExp(gy.join("|"),"g"),Pi=i=>String(i).replace(xy,e=>"*".repeat(e.length)).replace(vy,e=>"*".repeat(e.length));var yy=3,My=["desk","screen","case"],Sy=[[-2.6,3.4],[2.6,3.5],[0,-2.6],[-2.4,-3.6],[3,.2]],Mr=i=>Object.values(i||{});function by(i,e){let t=fn(i.meta.levelId);if(t.untimed)return 1/0;let n=i.meta.endedAt||e;return Lr(t)+(i.meta.bonus||0)-(n-i.meta.startedAt)/1e3-Mr(i.wrong).length*$u}var Sr=i=>{let e=Math.max(0,Math.ceil(i));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function vp(i,e){let{room:t,uid:n,practice:s,voice:r,actingHost:a,onVoice:o}=e,l=e.state,{levelId:c,seed:u}=l.meta,d=fn(c),{theme:h}=d.line,f=d.id==="tutorial",m=Ii(),x=Je.touch,g=Array.from(l.meta.roster),p=s?yy:Math.max(2,g.length),v=Ku(c,u,p),C=Math.max(0,g.indexOf(n)),w=Je.storage.get("echo-view")||"3d";f&&(w="3d");let E=null,S=0,_=t.now(),b=new Set(Object.keys(l.chat||{})),N=new Set(Object.keys(l.pings||{})),I=Mr(l.wrong).length,k=()=>{let U=0;for(;l.solved?.[U];)U++;return U},z=U=>l.players?.[U],P=U=>Pi(z(U)?.name||"?"),H=U=>Fa[U%Fa.length],K=U=>H(Math.max(0,g.indexOf(U)));function Z(U,R){let F=(U+R)%p;if(s)return F;for(let O=0;O<p;O++){let J=(F+O)%p;if(z(g[J])?.online)return J}return F}let j=v.flatMap((U,R)=>[{id:`lock-${R}`,kind:"lock",room:R,puzzle:R},...U.fragments.map((F,O)=>({id:`doc-${R}-${O}`,kind:"doc",room:R,puzzle:R,frag:O,spot:O,label:String(O+1),look:My[(R+O)%3]}))]),ce=gi(`echo:${c}:${u}`),te=d.memo?{id:"echo",kind:"echo",room:ce.int(v.length),at:ce.pick(Sy),slot:ce.int(p)}:null,ie=!1;te&&j.push(te);let ye=T("div",{class:"stage"}),Ae=T("div",{class:"tint"}),nt=T("div",{class:"hud"}),re=T("div",{class:"timer",role:"timer"}),me=T("div",{class:"coach",hidden:!0}),Ce=T("button",{class:"prompt",hidden:!0,onclick:()=>vt(ke.nearest())}),Ne=T("i",{class:"aim",hidden:!0}),we=T("p",{class:"lookhint",hidden:!0},G("lookHint")),Ze=T("i"),_t=T("div",{class:"stick",hidden:!x},Ze),Oe=T("div",{class:"overlay",hidden:!0,onpointerdown:U=>U.target===Oe&&Qe()});i.replaceChildren(T("div",{class:`game ${x?"touch":""}`,style:`--lens:${H(C)}`},ye,Ae,Ne,nt,re,me,Ce,we,_t,Oe));let lt=i.firstChild,ke;try{ke=ac(ye,{theme:h,rooms:v.length,objects:j,touch:x,quality:m.quality,sensitivity:m.sensitivity,calm:m.calm,onTap:U=>vt(U),onStep:()=>dt.play("step",h.kit)})}catch(U){return console.error(U),i.replaceChildren(T("main",{class:"page"},T("p",{class:"notice"},G("noWebgl")),T("button",{onclick:e.onLeave},G("home")))),{update(){},redraw(){},dispose(){}}}ke.pose.x=s?0:(C%3-1)*1.2,ke.pose.z=3.4-Math.floor(C/3),ke.setMode(w),ke.setSelf(P(n),H(C)),dt.music(h.music),Je.play();function Qe(){E&&(E.el.remove(),E=null,Oe.hidden=!0,ke.setEnabled(!0))}function gt(U,R,{refresh:F,key:O,wide:J,aside:X}={}){E?.el.remove();let xe=T("section",{class:`panel ${J?"wide":""}`,role:"dialog","aria-label":U,tabindex:"-1"},T("header",null,T("h2",null,U),T("button",{class:"x","aria-label":G("close"),onclick:()=>{dt.play("click"),Qe()}},"\u2715")),T("div",{class:"panelbody"},R,X||null));Oe.append(xe),Oe.hidden=!1,ke.setEnabled(!1),E={el:xe,refresh:F,key:O},F?.(),xe.focus({preventScroll:!0})}function vt(U){let R=j.find(F=>F.id===U);R&&(R.kind==="doc"?yt(R):R.kind==="echo"?Gt():he(R.puzzle))}function Gt(){if(ie)return;ie=!0,ke.setShown("echo",!1),dt.play("echo"),t.update({echo:n});let U=mu(c);gt(G("echoFound"),T("div",{class:"memo"},T("blockquote",null,at(d.memo)),T("p",{class:"small"},G("echoSaved")))),e.onAwards(U)}function yt(U){let R=v[U.puzzle].fragments[U.frag],F=Z(U.puzzle,U.frag);if(F===C)return dt.play("paper"),Re.read.add(U.id),gt(at(R.title),T("div",{class:"reveal",style:`--lens:${H(C)}`},pc(R)));dt.play("paper"),Re.blocked=!0;let O=T("div",{class:"blocked"},_p(H(F)),T("p",null,T("span",{class:"lensdot",style:`background:${H(F)}`}),s?G("lockedSolo"):G("lockedClue",{name:P(g[F])})),s?T("button",{class:"primary",style:`--go:${H(F)}`,onclick:()=>{$(F),yt(U)}},G("useLens",{n:F+1})):null);return gt(G("clue"),O)}function Le(U){let R=Object.entries(l.notes||{});return R.length?R.map(([F,O])=>T("li",null,s?null:T("b",{style:`color:${K(O.by)}`},P(O.by)),T("span",null,Pi(O.text)),U?T("button",{class:"x","aria-label":G("erase"),onclick:()=>t.update({[`notes/${F}`]:null})},"\u2715"):null)):[T("li",{class:"muted"},G("emptyNotes"))]}function he(U){let R=v[U];if(l.solved?.[U])return gt(at(R.title),T("p",null,G("solvedAlready")));if(U>k())return;let F=gc(R.input),O=T("button",{class:"primary big",onclick:J},G("submit"));function J(){if(!F.full()||l.solved?.[U]||l.meta.status!=="playing")return;if(t.now()<S)return Dt(G("wait"));let Se=F.read();if(R.check?R.check(Se):Se===R.answer){Qe();let ue={[`solved/${U}`]:{by:n,at:t.now()}};U===v.length-1&&Object.assign(ue,{"meta/status":"won","meta/endedAt":t.now()}),t.update(ue)}else{S=t.now()+(f?1e3:4e3);let ue=E.el;ue.classList.remove("shake"),requestAnimationFrame(()=>ue.classList.add("shake")),t.push("wrong",{by:n,puzzle:U,at:t.now()})}}let X=T("ul",{class:"list"}),xe=Mr(l.notes).length?T("aside",{class:"locknotes"},T("h3",null,G("notebook")),X):null;gt(at(R.title),T("div",{class:"lock"},T("p",null,at(R.lock)),F.el,O),{wide:!0,aside:xe,refresh:()=>xe&&X.replaceChildren(...Le(!1)),key:Se=>Se.key==="Enter"?document.activeElement?.tagName!=="BUTTON"?(J(),!0):!1:F.key?.(Se)||!1}),E.lock=U}function $e(){dt.play("paper");let U=T("ul",{class:"list"}),R=T("input",{maxlength:200,placeholder:s?"":G("notePh"),"aria-label":G("notebook")}),F=O=>{O.preventDefault();let J=R.value.trim();J&&(R.value="",t.push("notes",{by:n,text:Pi(J),at:t.now()}))};gt(G("notebook"),T("div",null,U,T("form",{class:"row",onsubmit:F},R,T("button",{class:"primary"},G("add")))),{refresh:()=>U.replaceChildren(...Le(!0))}),x||R.focus()}let ge=U=>U.quick&&oc[U.quick]?G(U.quick):Je.settings.disableChat?"\u2026":Pi(U.text||"");function Ye(){let U=T("ul",{class:"list chatlog"}),R=T("input",{maxlength:200,placeholder:G("typeMsg"),"aria-label":G("chat")}),F=X=>{X.preventDefault();let xe=R.value.trim();xe&&(R.value="",t.push("chat",{by:n,text:Pi(xe),at:t.now()}))},O=T("div",{class:"row wrap"},Object.keys(oc).map(X=>T("button",{class:"chip",onclick:()=>t.push("chat",{by:n,quick:X,at:t.now()})},G(X)))),J=Je.settings.disableChat?T("p",{class:"small"},G("chatOff")):T("form",{class:"row",onsubmit:F},R,T("button",{class:"primary"},G("send")));gt(G("chat"),T("div",null,U,O,J),{refresh:()=>{U.replaceChildren(...Mr(l.chat).slice(-50).map(X=>T("li",null,T("b",{style:`color:${K(X.by)}`},P(X.by)),T("span",null,ge(X))))),U.scrollTop=U.scrollHeight}}),x||R.focus()}function D(){let U=Math.min(k(),v.length-1),R=T("div",{class:"hintbox"}),F="";gt(G("hints"),R,{refresh:()=>{let O=l.solved?.[U-1]?.at||l.meta.startedAt,J=(t.now()-O)/1e3,X=Mr(l.wrong).filter(ue=>ue.puzzle===U).length,xe=[];for(let ue=0;ue<3;ue++){if(l.hints?.[U]?.[ue]){xe.push(["shown",ue]);continue}let fe=f?0:Yu*(ue+1);xe.push(J>=fe||X>ue?["ready",ue]:["wait",ue,Math.ceil(fe-J)]);break}let Se=JSON.stringify(xe);Se!==F&&(F=Se,R.replaceChildren(T("h3",null,at(v[U].title)),...xe.map(([ue,fe,Be])=>ue==="shown"?T("p",{class:"hint"},at(v[U].hints[fe])):ue==="wait"?T("p",{class:"small"},G("hintWait",{s:Be})):T("button",{class:"primary",onclick:()=>{dt.play("hint"),t.update({[`hints/${U}/${fe}`]:!0})}},G("askHint",{n:fe+1}))),T("p",{class:"small"},G("hintCost"))))}})}function Ue(){gt(G("leave"),T("div",{class:"stack"},T("p",null,G("leaveSure")),T("div",{class:"row"},T("button",{class:"primary",onclick:Qe},G("stay")),T("button",{onclick:e.onLeave},G("leave")))))}function be(){let{x:U,z:R,yaw:F}=ke.pose,O=w==="3d"?1.5:0;t.push("pings",{by:n,x:U-Math.sin(F)*O,z:R-Math.cos(F)*O,at:t.now()})}function le(){w=w==="3d"?"2d":"3d",Je.storage.set("echo-view",w),ke.setMode(w),Ve()}function $(U){!s||U===C||U>=p||(C=U,Re.lens=!0,dt.play("lens"),lt.style.setProperty("--lens",H(C)),Ae.classList.remove("swap"),requestAnimationFrame(()=>Ae.classList.add("swap")),ke.setSelf(P(n),H(C)),Ve(),Pe())}function Ve(){let U=Math.min(k()+1,v.length),R=s?null:T("ul",{class:"team"},g.map((X,xe)=>T("li",{class:z(X)?.online?"":"off"},T("span",{class:"lensdot",style:`background:${H(xe)}`}),P(X),X===n?` (${G("you")})`:"",z(X)?.voice&&z(X)?.online?z(X).muted?" \u{1F507}":" \u{1F3A4}":"",z(X)?.online?"":`, ${G("offline")}`))),F=s?T("div",{class:"lenses",role:"group"},Array.from({length:p},(X,xe)=>T("button",{class:"lensbtn",style:`--c:${H(xe)}`,"aria-pressed":String(xe===C),"aria-label":G("lens",{n:xe+1}),onclick:()=>$(xe)},T("span",null,String(xe+1))))):null,O=(X,xe,Se)=>T("button",{class:"tool",onclick:()=>{dt.play("click"),Se()}},X,x?null:T("kbd",null,xe)),J=r.on?r.muted?G("unmute"):G("mute"):G("voiceOn");lc(nt,T("div",{class:"top"},T("div",{class:"casecard"},T("strong",null,at(d.name)),T("span",null,G("lockOf",{n:U,total:v.length})),T("div",{class:"pips"},v.map((X,xe)=>T("i",{class:l.solved?.[xe]?"done":""})))),T("div",{class:"right"},R,T("button",{class:"x","aria-label":G("settings"),onclick:e.onSettings},"\u2699"),T("button",{class:"x","aria-label":G("leave"),onclick:Ue},"\u2715"))),x||f?null:T("p",{class:"help"},G(s?"helpSolo":"helpKeys").split("|").map(X=>T("span",null,X))),T("div",{class:"bottom"},F,T("nav",{class:"bar"},f?null:O(w==="3d"?G("view2d"):G("view3d"),"V",le),O(G("notebook"),"N",$e),s?null:O(G("chat"),"T",Ye),O(G("hints"),"H",D),s?null:O(G("ping"),"Q",be),s||!Je.voice?null:T("button",{class:"tool",onclick:o},J,x?null:T("kbd",null,"M")))))}function Pe(){for(let U of j)U.kind==="doc"?ke.setMarker(U.id,H(Z(U.puzzle,U.frag))):U.kind==="echo"?(ke.setMarker(U.id,H(U.slot)),ke.setShown(U.id,!ie&&(U.slot===C||!s&&!z(g[U.slot])?.online))):ke.setMarker(U.id,l.solved?.[U.puzzle]?"#38e08a":"#ff5a4a")}let Re={n:f?1:0,read:new Set,lens:!1,blocked:!1};function A(){if(!Re.n)return;let{travelled:U,turned:R}=ke.activity;Re.n===1&&U>1.2&&(R>.25||U>4)&&(Re.n=2),Re.n===2&&(Re.read.size||Re.blocked)&&(Re.n=3),Re.n===3&&Re.read.size>=v[0].fragments.length&&(Re.n=4),Re.shown!==Re.n&&(Re.shown=Re.n,me.hidden=!1,lc(me,T("p",null,G(Re.n===2&&!x?"tut2keys":`tut${Re.n}`)),Re.n===1?T("p",{class:"small"},G(x?"tut1touch":"tut1keys")):null,T("button",{class:"link",onclick:e.onSkip},G("skip"))),me.classList.remove("pop"),requestAnimationFrame(()=>me.classList.add("pop")))}let y=null,W=U=>{let R=_t.getBoundingClientRect(),F=(U.clientX-R.left-R.width/2)/(R.width/2),O=(U.clientY-R.top-R.height/2)/(R.height/2),J=Math.hypot(F,O);J>1&&(F/=J,O/=J),ke.stick.x=F,ke.stick.y=O,Ze.style.transform=`translate(${F*36}px, ${O*36}px)`},de=()=>{y=null,ke.stick.x=ke.stick.y=0,Ze.style.transform=""};_t.addEventListener("pointerdown",U=>{y=U.pointerId,_t.setPointerCapture(U.pointerId),W(U)}),_t.addEventListener("pointermove",U=>U.pointerId===y&&W(U)),_t.addEventListener("pointerup",de),_t.addEventListener("pointercancel",de);let oe=U=>{if(U.code==="Escape")return Qe();if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName))return;if(E){E.key?.(U)?U.preventDefault():U.code==="KeyE"&&E.lock===void 0&&!U.repeat&&(U.preventDefault(),Qe());return}if(U.repeat||U.ctrlKey||U.metaKey||U.altKey)return;let R={KeyE:()=>vt(ke.nearest()),KeyV:f?null:le,KeyN:$e,KeyT:s?null:Ye,KeyH:D,KeyQ:s?null:be,KeyM:s||!Je.voice?null:o,Digit1:()=>$(0),Digit2:()=>$(1),Digit3:()=>$(2)};R[U.code]&&(U.preventDefault(),R[U.code]())};window.addEventListener("keydown",oe);let _e="",Me="",ae=0,se=setInterval(()=>{let U=by(l,t.now());re.hidden=U===1/0,U!==1/0&&(re.textContent=Sr(U),re.classList.toggle("urgent",U<120),U<60&&U>0&&Math.ceil(U)!==ae&&(ae=Math.ceil(U),dt.play("heart")),U<=0&&l.meta.status==="playing"&&a()===n&&t.update({"meta/status":"lost","meta/endedAt":t.now()}));let{looking:R}=ke;Ne.hidden=R!=="on",we.hidden=R!=="off";let F=E?null:ke.nearest(),O=F||"";if(O!==Me&&(Me=O,Ce.hidden=!F,F)){let{kind:ue}=j.find(fe=>fe.id===F);lc(Ce,G(ue==="lock"?"operate":ue==="echo"?"listen":"interact"),x?null:T("kbd",null,"E"))}A();let{x:J,z:X,yaw:xe}=ke.pose,Se=[Math.round(J*20)/20,Math.round(X*20)/20,Math.round(xe*20)/20];!s&&Se.join()!==_e&&(_e=Se.join(),t.update({[`players/${n}/pos`]:Se}))},120),ve=setInterval(()=>E?.refresh?.(),1e3),Fe="",L=-1;function ne(U){l=U;let R=k();R!==L&&(ke.setDoors(R,L===-1),L>=0&&R>L&&(dt.play("unlock"),R<v.length&&dt.play("door",h.kit),ke.shake(.8),Dt(G("opened"),"good")),L=R);let F=Mr(l.wrong).length;F>I&&(dt.play("wrong"),ke.shake(1),Dt(G(f?"wrongFree":"wrong"),"bad")),I=F,te&&l.echo&&!ie&&(ie=!0,dt.play("echo"),Dt(`${G("echoFound")}. ${G("echoSaved")}`),e.onAwards(mu(c))),Pe(),ke.setOthers(s?[]:g.filter(J=>J!==n&&z(J)?.online).map(J=>({id:J,name:P(J),color:K(J),pos:z(J).pos})));for(let[J,X]of Object.entries(l.pings||{}))N.has(J)||(N.add(J),ke.ping(Number(X.x),Number(X.z),K(X.by)),dt.play("ping"),X.by!==n&&Dt(G("pinged",{name:P(X.by)})));for(let[J,X]of Object.entries(l.chat||{}))b.has(J)||(b.add(J),X.by!==n&&X.at>=_-5e3&&(dt.play("message"),Dt(`${P(X.by)}: ${ge(X)}`)));E?.lock!==void 0&&l.solved?.[E.lock]&&Qe(),E?.refresh?.();let O=JSON.stringify([R,g.map(J=>[z(J)?.online,z(J)?.voice,z(J)?.muted,z(J)?.name]),r?.on,r?.muted]);O!==Fe&&(Fe=O,Ve())}return ne(l),{world:ke,puzzles:v,update:ne,tune:()=>ke.tune(Ii()),setPaused:U=>{E||ke.setEnabled(!U)},redraw:()=>{Fe="",ne(l)},dispose(){clearInterval(se),clearInterval(ve),window.removeEventListener("keydown",oe),ke.dispose(),Je.pause()}}}var vc=document.getElementById("app"),wy=document.getElementById("backdrop"),bp=6,Mp=2,Su="a07811f44a",xc=null,Nt=null,Mu=!1,_c=null,Bt=(i,e,t="",n={})=>T("button",{class:t,...n,onclick:s=>{dt.play("click"),e(s)}},i),bu=i=>T("span",{class:"stars",role:"img","aria-label":`${i}/3`},[1,2,3].map(e=>T("i",{class:e<=i?"on":""}))),wp=i=>i.forEach(e=>Dt(G("awardGot",{name:at(e.name)}),"award"));function yc(i){if(_c?.theme!==i&&(_c?.world.dispose(),_c=null,!!i))try{let e=Ii();_c={theme:i,world:ac(wy,{theme:i,rooms:1,attract:!0,touch:Je.touch,quality:Je.touch?"low":e.quality,calm:e.calm})}}catch(e){console.warn(e)}}function Tr(i,...e){vc.replaceChildren(T("main",{class:`page ${i}`},...e))}var Ga=i=>ju(i,{progress:Ki(),unsealed:lp(),ads:Je.rewardedAds});function Tu(){let i=Ki(),e=jn().filter(t=>!i[t.id]&&Za(t.id,i));return e.find(t=>Ga(t.id)==="open")||e[0]||jn()[0]}async function Eu(i){let e=T("div",{class:"overlay adwait"},T("p",{class:"notice"},G("adLoading")));document.body.append(e);try{return await Je.ad(i,{onStart:()=>dt.setAd(!0),onEnd:()=>dt.setAd(!1)})}finally{e.remove()}}async function Tp(i){return await Eu("rewarded")?(cp(i),dt.play("unlock"),Dt(G("unsealed",{name:at(fn(i).name)}),"good"),!0):(Dt(G("unsealFailed"),"bad"),!1)}function br(){Je.leaveRoom(),dt.music("menu");let i=Ki(),e=vr(),t=!i.tutorial&&!e.solved,n=Tu();yc(n.line.theme);let s=e.daily[Ts()],r=fu(e),a=(l,c,u,d="")=>T("button",{class:`entry ${d}`,onclick:()=>{dt.play("click"),u()}},T("b",null,l),T("span",null,c)),o=[s?G("dailyDone"):G("dailyOpen"),r?G("streak",{n:r}):""].filter(Boolean).join(xr()==="zh"?"\uFF0C":", ");Tr("home",T("div",{class:"masthead"},T("h1",{"data-text":G("title")},G("title")),T("p",null,G("tagline"))),T("nav",{class:"entries"},t?a(G("playFirst"),G("playFirstNote"),()=>wu("tutorial"),"lead"):a(G("solo"),at(n.name),()=>Ss({solo:!0}),"lead"),a(G("friends"),G("friendsNote"),()=>Ep()),a(G("daily"),o,()=>wu(Rc())),T("div",{class:"row small-entries"},Bt(G("archive"),Ty,"quiet"),Bt(G("settings"),()=>Au(br),"quiet"),Bt(xr()==="zh"?"English":"\u4E2D\u6587",()=>{uu(xr()==="zh"?"en":"zh"),br()},"quiet"),Je.desktop?Bt(G("quit"),()=>window.close(),"quiet"):null,null,T("a",{class:"quiet",href:Uu,target:"_blank",rel:"noopener"},G("privacy")))))}function Ep(i=""){let e=Je.storage.get("echo-name")||"",t=T("input",{maxlength:14,placeholder:G("nickname"),"aria-label":G("nickname"),value:e}),n=T("input",{maxlength:5,placeholder:G("codeHint"),"aria-label":G("codeHint"),class:"code",autocapitalize:"characters",autocomplete:"off",value:i}),s=()=>{let a=Pi(t.value.trim());return a?(Je.storage.set("echo-name",a),a):(Dt(G("needName"),"bad"),t.focus(),null)},r=()=>{let a=s();a&&Ss({nick:a,code:n.value.trim().toUpperCase()})};Tr("friends",Bt(G("back"),br,"quiet backlink"),T("h1",{class:"title"},G("friends")),T("section",{class:"paper stack"},t,i?null:Bt(G("create"),()=>{let a=s();a&&Ss({nick:a,create:!0})},"primary big"),i?null:T("p",{class:"small"},G("orJoin")),T("form",{class:"row",onsubmit:a=>{a.preventDefault(),r()}},n,T("button",{class:i?"primary":""},G("join")))),Rr?null:T("p",{class:"notice"},G("localMode"))),(e?n:t).focus(),e||Je.username().then(a=>{a&&!t.value&&(t.value=a.slice(0,14))})}function Ty(){let i=vr(),e=Ki(),t=Object.entries(e).filter(([r])=>r!=="tutorial").reduce((r,[,a])=>r+a,0),n=jn(),s=(r,a)=>T("div",null,T("dt",null,r),T("dd",null,String(a)));Tr("archive",Bt(G("back"),br,"quiet backlink"),T("h1",{class:"title"},G("archive")),T("dl",{class:"stats"},s(G("statSolved"),i.solved),s(G("statStars"),`${t}/${n.length*3}`),s(G("statLocks"),i.locks),s(G("statCoop"),i.coop)),T("h2",null,G("memos")),T("p",{class:"small"},G("memoHint")),T("ul",{class:"memos"},n.filter(r=>r.memo).map(r=>{let a=i.memos.includes(r.id);return T("li",{class:a?"got":""},T("b",null,at(r.name)),T("p",null,a?at(r.memo):G("memoMissing")))})),T("h2",null,`${G("awards")} ${i.awards.length}/${uc.length}`),T("ul",{class:"awards"},uc.map(r=>T("li",{class:i.awards.includes(r.id)?"got":""},T("i"),T("b",null,at(r.name)),T("p",null,at(r.how))))))}function Au(i){document.querySelector(".settings")?.remove();let e=Ii(),t=c=>{op(c),dt.refresh(),Nt?.game?.tune()},n=(c,u,d,h)=>T("label",{class:"field"},T("span",null,c),T("input",{type:"range",min:d,max:h,step:.05,value:e[u],oninput:f=>t({[u]:Number(f.target.value)}),onchange:()=>dt.play("click")})),s=(c,u,d,h)=>T("div",{class:"field"},T("span",null,c),T("div",{class:"segments"},d.map(([f,m])=>T("button",{"aria-pressed":String(f===u),onclick:()=>{dt.play("click"),h(f),a()}},m)))),r=()=>{l.remove(),window.removeEventListener("keydown",o,!0),Nt?.game?.setPaused(!1),i?.()},a=()=>{window.removeEventListener("keydown",o,!0),Au(i)},o=c=>{c.code==="Escape"&&(c.stopPropagation(),r())},l=T("div",{class:"overlay settings",onpointerdown:c=>c.target===l&&r()},T("section",{class:"panel",role:"dialog","aria-label":G("settings")},T("header",null,T("h2",null,G("settings")),T("button",{class:"x","aria-label":G("close"),onclick:r},"\u2715")),T("div",{class:"panelbody stack"},s(G("setLang"),xr(),[["zh","\u4E2D\u6587"],["en","English"]],c=>uu(c)),n(G("setMusic"),"music",0,1),n(G("setSfx"),"sfx",0,1),n(G("setLook"),"sensitivity",.4,2),s(G("setQuality"),e.quality,[["auto",G("qAuto")],["low",G("qLow")],["medium",G("qMedium")],["high",G("qHigh")]],c=>t({quality:c})),s(G("setCalm"),e.calm,[[!1,G("off")],[!0,G("on")]],c=>t({calm:c})))));document.body.append(l),window.addEventListener("keydown",o,!0),Nt?.game?.setPaused(!0)}async function Ey(){return xc||(xc=Rr?await Hu(Rr):Tc()),xc}var Mc=i=>Object.entries(i.players||{}).filter(([,e])=>e.name&&e.online).sort((e,t)=>e[1].joinedAt-t[1].joinedAt);function Ru(i){let e=Mc(i);return e.some(([t])=>t===i.meta.hostId)?i.meta.hostId:e[0]?.[0]}var wu=i=>Ss({solo:!0,start:i});async function Ss({nick:i,create:e,code:t,solo:n,start:s}){if(Mu)return;if(Nt&&await wr(!0),!n&&!e&&!/^[A-Z2-9]{5}$/.test(t)){Dt(G("badCode"),"bad");return}Mu=!0;let r=!n&&Rr?Dt(G("connecting")):null;try{let a=n?Tc():await Ey(),{uid:o}=a,l,c=null;if(n||e){do t=Cr(),l=a.room(t),c=await l.get();while(c);await l.update({meta:{v:Mp,hostId:o,status:"lobby",levelId:Tu().id,createdAt:l.now()}})}else{if(l=a.room(t),c=await l.get(),!c?.meta)return void Dt(G("noRoom",{code:t}),"bad");if(c.meta.v!==Mp)return void Dt(G("oldRoom"),"bad");let d=!!c.players?.[o];if(c.meta.status==="playing"&&!Array.from(c.meta.roster||[]).includes(o))return void Dt(G("inGame"),"bad");if(!d&&Mc(c).length>=bp)return void Dt(G("roomFull"),"bad")}let u=c?.players?.[o]?.joinedAt||l.now();await l.update({[`players/${o}/name`]:i||"Agent",[`players/${o}/joinedAt`]:u,[`players/${o}/online`]:!0,[`players/${o}/left`]:null,[`players/${o}/voice`]:null,[`players/${o}/muted`]:null}),Nt={room:l,code:t,uid:o,practice:!!n,voice:Vu(l,o),state:null,game:null,view:"",won:""},n||(!Je.portal&&!Je.desktop&&history.replaceState(null,"",`?room=${t}`),Je.enterRoom(t,!0)),l.present(),s&&(Nt.state=await l.get(),await Ms(s)),l.watch(Ay)}catch(a){console.error(a),xc=null,Dt(G("netError"),"bad")}finally{r?.remove(),Mu=!1}}async function wr(i){let e=Nt;if(!e)return;Nt=null,e.game?.dispose(),e.voice.stop();let t=Object.entries(e.state?.players||{}).some(([n,s])=>n!==e.uid&&s.name&&!s.left);await e.room.leave(t?e.state.meta.status==="playing"?"offline":"player":"room").catch(console.warn),Je.leaveRoom(),!Je.portal&&!Je.desktop&&history.replaceState(null,"",location.pathname),i!==!0&&br()}async function Ap(){let i=Nt;i.voice.on?i.voice.toggleMute():(await i.voice.start(),i.voice.listenOnly&&Dt(G("listenOnly"))),i.voice.sync(i.state),Rp(),i.game?.redraw()}function Ay(i){if(Nt){if(!i?.meta){Nt.state&&!Nt.practice&&(Dt(G("roomGone"),"bad"),wr());return}Nt.state=i,Nt.voice.sync(i),Rp()}}function Rp(){let i=Nt;if(!i?.state)return;let{state:e}=i,{status:t}=e.meta;if(t==="playing"){if(!fn(e.meta.levelId)){if(i.view==="missing")return;i.view="missing",Tr("friends",T("p",{class:"notice"},G("steamOnly")),Bt(G("leave"),wr));return}let n=`play:${e.meta.seed}:${e.meta.startedAt}`;i.view!==n?(i.view=n,i.game?.dispose(),yc(null),Je.enterRoom(i.code,!1),i.game=vp(vc,{room:i.room,uid:i.uid,practice:i.practice,voice:i.voice,state:e,actingHost:()=>Ru(Nt.state),onVoice:Ap,onLeave:wr,onAwards:wp,onSettings:()=>Au(()=>i.game?.redraw()),onSkip:()=>{pu({level:fn("tutorial"),stars:1,seconds:0,mistakes:0,hints:0,players:1,locks:0}),Ms("archive-1")}})):i.game.update(e);return}i.game?.dispose(),i.game=null,i.practice||Je.enterRoom(i.code,!0),t==="won"||t==="lost"?Ry():Cp()}async function Ms(i,{ad:e}={}){if(e&&Je.rewardedAds&&await Eu("midgame"),!Nt)return;let{room:t,state:n}=Nt,s=fn(i),r=Mc(n).slice(0,bp).map(([o])=>o),a={solved:null,wrong:null,hints:null,notes:null,chat:null,pings:null,echo:null};for(let o of Object.keys(n.players||{}))a[`players/${o}/pos`]=null;a.meta={...n.meta,status:"playing",levelId:i,roster:r,seed:s.fixedSeed||Cr(),startedAt:t.now(),endedAt:null,bonus:null},await t.update(a)}function Cp(){let i=Nt,{state:e,uid:t,code:n}=i,s=Mc(e),r=Ru(e),a=r===t,o=!fn(e.meta.levelId),l=fn(e.meta.levelId)||jn()[0],c=JSON.stringify(["lobby",s.map(([S,_])=>[S,_.name,_.voice,_.muted]),r,e.meta.levelId,i.voice.on,i.voice.muted,xr()]);if(i.view===c)return;let u=vc.querySelector(".cases")?.scrollTop||0;i.view=c,dt.music("menu"),yc(l.line.theme);let d=Ki(),h=vr(),f=i.practice||s.length>=2,m=S=>i.room.update({"meta/levelId":S}),x=async()=>{let S=Je.inviteLink(n);try{await navigator.clipboard.writeText(S),Dt(G("copied"),"good")}catch{Dt(S)}},g=(S,_,b,N=!0)=>T("button",{class:"case","aria-pressed":String(S===l.id&&!o||S.length===6&&l.id.startsWith(S)),disabled:!a||!N,title:N?null:G("locked"),onclick:()=>{dt.play("paper"),m(S.length===6?`${S}-${Cr()}`:S)}},T("span",null,_),b),p=Pr.map(S=>T("section",{class:"line",style:`--accent:#${S.theme.accent.toString(16).padStart(6,"0")}`},T("h2",null,at(S.name)),T("p",null,at(S.blurb)),S.levels.map(_=>{let b=a?Ga(_.id):"open";return g(_.id,at(_.name),b==="open"?bu(d[_.id]||0):T("span",{class:"locked"},G(b)),b!=="locked")})));p.push(T("section",{class:"line",style:"--accent:#aeb4e6"},T("h2",null,G("cold")),T("p",null,G("coldBlurb")),g(Rc(),G("daily"),bu(h.daily[Ts()]||0)),[1,2,3].map(S=>g(`cold-${S}`,G(`cold${S}`),null))));let v=a&&Ga(l.id)==="sealed",C=v?l.line.levels[l.index-1]:null,w=async()=>{await Tp(l.id),Nt===i&&i.state.meta.status==="lobby"&&(i.view="",Cp())},E=h.best[l.line.id==="cold"?"cold":l.id];Tr("lobby",T("header",{class:"lobbyhead"},Bt(G(i.practice?"back":"leave"),wr,"quiet backlink"),i.practice?T("h1",{class:"title"},G("chooseLevel")):T("div",{class:"roomcode"},T("span",null,G("room")),T("strong",null,n),Bt(G("copy"),x,"primary"))),i.practice?null:T("section",{class:"teamcard"},T("b",null,G("players",{n:s.length})),T("ul",{class:"team"},s.map(([S,_],b)=>T("li",null,T("span",{class:"lensdot",style:`background:${Fa[b%6]}`}),Pi(_.name),S===t?` (${G("you")})`:"",S===r?` ${G("host")}`:"",_.voice?_.muted?" \u{1F507}":" \u{1F3A4}":""))),Je.voice?Bt(i.voice.on?i.voice.muted?G("unmute"):G("mute"):G("voiceOn"),Ap):null,f?null:T("p",{class:"small"},G("waitFriends"))),T("div",{class:"desk"},T("div",{class:"cases"},a?null:T("p",{class:"small"},G("hostPicks")),p),o&&!a?T("aside",{class:"folder"},T("p",null,G("steamOnly"))):T("aside",{class:"folder"},T("h2",null,at(l.name)),T("p",null,at(l.intro)),T("dl",null,T("dt",null,G("limit")),T("dd",null,Sr(Lr(l))),E?[T("dt",null,G("best")),T("dd",null,Sr(E))]:null),v?[T("p",{class:"small"},G("sealedNote",{name:at(C.name)})),Bt(`\u25B6 ${G("unsealAd")}`,w,"primary big"),Bt(G("unsealStars"),()=>m(C.id),"primary big")]:a?Bt(f?G("start"):G("needTwo"),()=>Ms(l.id),"primary big",{disabled:!f||!Za(l.id,d)}):null))),vc.querySelector(".cases").scrollTop=u}function Ry(){let i=Nt,{state:e,uid:t}=i,n=e.meta.status==="won",s=fn(e.meta.levelId),r=Ru(e)===t,a=JSON.stringify(["results",e.meta.seed,e.meta.startedAt,r]);if(i.view===a)return;i.view=a;let o=Object.keys(e.wrong||{}).length,l=Object.values(e.hints||{}).reduce((E,S)=>E+Object.values(S||{}).filter(Boolean).length,0),c=(e.meta.endedAt-e.meta.startedAt)/1e3,u=Lr(s)/2,d=n?1+(l===0?1:0)+(o<=1&&c<=u?1:0):0,h=`${e.meta.seed}:${e.meta.startedAt}`;if(n&&i.won!==h){i.won=h;let E=pu({level:s,stars:d,seconds:Math.round(c),mistakes:o,hints:l,players:i.practice?1:e.meta.roster.length,locks:s.puzzles.length});setTimeout(()=>wp(E),1400),d===3&&Je.celebrate()}dt.music("menu"),dt.play(n?"win":"lose"),n&&setTimeout(()=>dt.play("stamp"),350),yc(s.line.theme);let f=s.id==="tutorial",m=f?fn("archive-1"):s.line.levels[s.line.levels.findIndex(E=>E.id===s.id)+1],x=s.line.id==="daily",g=E=>Ms(E,{ad:!0}),p=!!(n&&m&&r&&Ga(m.id)==="sealed"),v=async()=>{await Tp(m.id)&&Nt===i&&i.state.meta.status==="won"&&Ms(m.id)},C=async()=>{let E=G("shareText",{date:s.id.slice(6),stars:"\u2605".repeat(d)+"\u2606".repeat(3-d),time:Sr(c)});try{await navigator.clipboard.writeText(E),Dt(G("copied"),"good")}catch{Dt(E)}},w=async()=>{let E=await Eu("rewarded");if(!Nt)return;if(!E){Dt(G("adFailed"),"bad");return}let S=i.room.now();await i.room.update({"meta/status":"playing","meta/startedAt":e.meta.startedAt+(S-e.meta.endedAt),"meta/endedAt":null,"meta/bonus":(e.meta.bonus||0)+300})};Tr("results",T("section",{class:`folder report ${n?"won":"lost"}`},T("p",{class:"casename"},at(s.name)),T("h1",{class:"stamp"},G(n?"won":"lost")),n&&!f?bu(d):null,T("p",{class:"story"},n?at(s.outro):G("lostNote")),f?null:T("dl",null,T("dt",null,G("time")),T("dd",null,Sr(c)),T("dt",null,G("mistakes")),T("dd",null,String(o)),T("dt",null,G("hintsUsed")),T("dd",null,String(l))),n&&d<3&&!f?T("p",{class:"small"},G("starRule")):null,T("div",{class:"actions"},r?[p?[T("p",{class:"small"},G("sealedNext",{name:at(m.name)})),Bt(`\u25B6 ${G("unsealAd")}`,v,"primary big"),Bt(G("unsealStars"),()=>Ms(s.id),"primary big")]:n&&m?Bt(G("next"),()=>Ms(m.id,{ad:!f}),"primary big"):null,n&&x?Bt(G("shareDaily"),C,"primary big"):null,n&&s.line.id==="cold"?Bt(G("another"),()=>g(`cold-${s.id[5]}-${Cr()}`),"primary big"):null,n?null:Bt(G("retry"),()=>g(s.id),"primary big"),!n&&i.practice&&Je.rewardedAds?Bt(`\u25B6 ${G("moreTime")}`,w,"primary big"):null,n&&!f&&!p?Bt(G("again"),()=>g(s.id)):null,Bt(G("toLobby"),()=>i.room.update({"meta/status":"lobby","meta/levelId":n&&m?m.id:x?Tu().id:s.id}))]:T("p",{class:"small"},G("waitHost")),Bt(i.practice?G("home"):G("leave"),wr,"quiet"))))}async function Sp(){if(!(Je.portal||Je.desktop||Su==="dev"||Nt))try{let{build:i}=await(await fetch("version.json",{cache:"no-store"})).json();i!==Su&&!Nt&&sessionStorage.getItem("echo-reloaded")!==i&&(sessionStorage.setItem("echo-reloaded",i),location.reload())}catch{}}async function Cy(){await Bu(),ap(),Je.touch&&document.documentElement.classList.add("touch");let i=async()=>Je.storage.get("echo-name")||(await Je.username())?.slice(0,14)||`Agent${100+Math.floor(Math.random()*900)}`,e=String(Je.invitedRoom()).toUpperCase();Je.onInvite(async t=>Ss({nick:await i(),code:String(t).toUpperCase()})),br(),Je.portal&&e?Ss({nick:await i(),code:e}):Je.instantMultiplayer?Ss({nick:await i(),create:!0}):e&&Ep(e),Je.loaded(),Sp(),document.addEventListener("visibilitychange",()=>{document.hidden||Sp()})}var Iy={access:Ga,get session(){return Nt},startSolo:wu,SPOTS:hu,centreZ:fi,getLevel:fn,THEMES:ns,GENERATORS:Ec,generate:Ya,documentView:pc,lockView:gc,allLevels:jn};Su==="test"&&(window.__game=Iy);Cy();
/*! For license information please see app-FLZRHFNK.js.LEGAL.txt */
