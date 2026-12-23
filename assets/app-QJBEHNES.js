import{a as a0}from"./chunk-WOT6VMZA.js";var Nd="privacy.html";var Br="web",kd=!1,sh=Br==="crazygames",ht=null,xa={muteAudio:!1,disableChat:!1},Ud=new Set,va=!1,Tn=(i,e)=>{try{let t=i();return t?.catch&&t.catch(()=>{}),t}catch(t){return console.warn("platform:",t),e}};async function Od(){if(rh&&l0(),!(!sh||!window.CrazyGames?.SDK))try{await Promise.race([window.CrazyGames.SDK.init(),new Promise((i,e)=>setTimeout(()=>e(new Error("SDK init timed out")),6e3))]),ht=window.CrazyGames.SDK,Object.assign(xa,ht.game.settings),ht.game.addSettingsChangeListener(i=>{Object.assign(xa,i),Ud.forEach(e=>e(xa))})}catch(i){ht=null,console.warn("CrazyGames SDK unavailable:",i)}}var Fd=Br==="web"&&!""&&new URLSearchParams(location.search).get("ads")==="test",rh=Br==="web"&&(!!""||Fd);function l0(){window.adsbygoogle=window.adsbygoogle||[],window.adsbygoogle.push({preloadAdBreaks:"on",sound:"on"});let i=document.createElement("script");i.async=!0,i.crossOrigin="anonymous",Fd&&(i.dataset.adbreakTest="on"),i.src=`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${"ca-pub-123456789"}`,document.head.append(i)}function c0({onStart:i,onEnd:e}){return new Promise(t=>{let n="waiting",s=!1,r=()=>{clearTimeout(o),n="over",t(s)},o=setTimeout(()=>n==="waiting"&&r(),8e3);window.adsbygoogle.push({type:"reward",name:"reward",beforeReward:a=>{n==="waiting"&&(n="showing",a())},beforeAd:()=>i?.(),afterAd:()=>e?.(),adDismissed:()=>{},adViewed:()=>{s=!0},adBreakDone:()=>n!=="over"&&r()})})}var He={settings:xa,onSettings:i=>Ud.add(i),voice:!sh,portal:sh,desktop:Br==="steam",get language(){return(Tn(()=>ht?.user.systemInfo?.locale)||navigator.language||"en").toLowerCase().startsWith("zh")?"zh":"en"},get touch(){let i=Tn(()=>ht?.user.systemInfo?.device?.type);return i?i!=="desktop":matchMedia("(pointer: coarse)").matches},async username(){if(!ht)return null;try{return(await ht.user.getUser())?.username||null}catch{return null}},storage:{get:i=>Tn(()=>ht?ht.data.getItem(i):localStorage.getItem(i),null),set:(i,e)=>Tn(()=>ht?ht.data.setItem(i,e):localStorage.setItem(i,e))},loaded:()=>ht&&Tn(()=>ht.game.loadingStop()),play(){ht&&!va&&(va=!0,Tn(()=>ht.game.gameplayStart()))},pause(){ht&&va&&(va=!1,Tn(()=>ht.game.gameplayStop()))},celebrate:()=>ht&&Tn(()=>ht.game.happytime()),enterRoom:(i,e)=>ht&&Tn(()=>ht.game.updateRoom({roomId:i,isJoinable:e,inviteParams:{room:i}})),leaveRoom:()=>ht&&Tn(()=>ht.game.leftRoom()),inviteLink:i=>ht&&Tn(()=>ht.game.inviteLink({room:i}))||(Br==="steam"?i:`${location.origin}${location.pathname}?room=${i}`),invitedRoom:()=>ht&&Tn(()=>ht.game.inviteParams?.room||ht.game.getInviteParam("room"))||new URLSearchParams(location.search).get("room")||"",onInvite:i=>ht&&Tn(()=>ht.game.addJoinRoomListener(e=>e?.room&&i(e.room))),get instantMultiplayer(){return!!(ht&&Tn(()=>ht.game.isInstantMultiplayer))},get rewardedAds(){return rh||!!(ht&&kd)},ad(i,{onStart:e,onEnd:t}={}){return rh&&i==="rewarded"?c0({onStart:e,onEnd:t}):!ht||!kd?Promise.resolve(!1):new Promise(n=>{let s=!1,r=o=>{s&&t?.(),n(o)};Tn(()=>ht.ad.requestAd(i,{adStarted:()=>{s=!0,e?.()},adFinished:()=>r(!0),adError:()=>r(!1)}),null)})}};var zr={apiKey:"AIzaSyCVHQS52T1sJ_RlDVVlaw6AMfu5JKqIK98",authDomain:"echo-project-83dc6.firebaseapp.com",databaseURL:"https://echo-project-83dc6-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"echo-project-83dc6",storageBucket:"echo-project-83dc6.firebasestorage.app",messagingSenderId:"575257815662",appId:"1:575257815662:web:64e51db38bbda16c5e147f"};var Bd=()=>Math.random().toString(36).slice(2,10);function zd(i,e,t){let n=e.split("/"),s=i;for(let r of n.slice(0,-1))(typeof s[r]!="object"||s[r]===null)&&(s[r]={}),s=s[r];t===null?delete s[n.at(-1)]:s[n.at(-1)]=t}function ah(){let i=sessionStorage.getItem("echo-uid");i||sessionStorage.setItem("echo-uid",i="p"+Bd());let e=new BroadcastChannel("echo-rooms");for(let t of Object.keys(localStorage)){if(!t.startsWith("echo-room-"))continue;let n=JSON.parse(localStorage.getItem(t));!n?.save&&Date.now()-(n?.meta?.createdAt||0)>864e5&&localStorage.removeItem(t)}return{online:!1,uid:i,room(t){let n="echo-room-"+t,s=()=>JSON.parse(localStorage.getItem(n)||"null"),r=null,o=()=>r&&r(s()),a=u=>u.data===t&&o(),l=u=>{let d=s()||{};u(d),localStorage.setItem(n,JSON.stringify(d)),e.postMessage(t),queueMicrotask(o)},c={now:()=>Date.now(),get:async()=>s(),watch(u){r=u,e.addEventListener("message",a),queueMicrotask(o)},update:async u=>l(d=>Object.entries(u).forEach(([p,f])=>zd(d,p,f))),async push(u,d){let p=Date.now().toString(36)+Bd();return await c.update({[`${u}/${p}`]:d}),p},present(){window.addEventListener("pagehide",h),c.update({[`players/${i}/online`]:!0})},async leave(u){window.removeEventListener("pagehide",h),e.removeEventListener("message",a),r=null,u==="room"?(localStorage.removeItem(n),e.postMessage(t)):await c.update(u==="player"?{[`players/${i}`]:null}:{[`players/${i}/online`]:!1,[`players/${i}/left`]:!0})}},h=()=>l(u=>u.players?.[i]&&zd(u,`players/${i}/online`,!1));return c}}}async function $d(i){let[{initializeApp:e},t,n]=await Promise.all([import("./index.esm-C42ARO3Z.js"),import("./index.esm-3JNVNFOK.js"),import("./index.esm-HJTJ7ULA.js")]),s=e(i),r=t.getAuth(s);await t.signInAnonymously(r);let o=r.currentUser.uid,a=n.getDatabase(s),l=0;return n.onValue(n.ref(a,".info/serverTimeOffset"),c=>{l=c.val()||0}),{online:!0,uid:o,room(c){let h=n.ref(a,"rooms/"+c),u=n.ref(a,`rooms/${c}/players/${o}/online`),d=[],p={now:()=>Date.now()+l,get:async()=>(await n.get(h)).val(),watch(f){d.push(n.onValue(h,g=>f(g.val())))},update:f=>n.update(h,f),async push(f,g){let m=n.push(n.ref(a,`rooms/${c}/${f}`));return await n.set(m,g),m.key},present(){d.push(n.onValue(n.ref(a,".info/connected"),async f=>{f.val()&&(await n.onDisconnect(u).set(!1),await n.set(u,!0))}))},async leave(f){d.forEach(g=>g()),d=[],await n.onDisconnect(u).cancel(),f==="room"?await n.remove(h):f==="player"?await n.remove(n.ref(a,`rooms/${c}/players/${o}`)):await p.update({[`players/${o}/online`]:!1,[`players/${o}/left`]:!0})}};return p}}}function $r(){let i="ABCDEFGHJKMNPQRSTUVWXYZ23456789";return Array.from({length:5},()=>i[Math.floor(Math.random()*i.length)]).join("")}var h0={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302"]}]};function Hd(i,e){let t=Math.random().toString(36).slice(2,10),n=new Map,s=new Set,r=null,o=!1,a=Promise.resolve(),l=(d,p,f,g)=>i.push(`signals/${d}`,{from:e,sid:t,toSid:p,type:f,data:JSON.stringify(g)});function c(d){let p=n.get(d);p&&(p.pc.close(),p.audio.remove(),n.delete(d))}function h(d,p){c(d);let f=new RTCPeerConnection(h0),g=document.createElement("audio");g.autoplay=!0,document.body.append(g);let m={pc:f,audio:g,remoteSid:p,waiting:[]};return n.set(d,m),f.onicecandidate=y=>y.candidate&&l(d,p,"ice",y.candidate.toJSON()),f.ontrack=y=>{g.srcObject=y.streams[0]||new MediaStream([y.track]),g.play().catch(()=>{})},r&&r.getTracks().forEach(y=>f.addTrack(y,r)),m}async function u(d){if(d.toSid!==t)return;let p=JSON.parse(d.data),f=n.get(d.from);(!f||f.remoteSid!==d.sid)&&(f=h(d.from,d.sid));let{pc:g}=f;if(d.type==="ice"){g.remoteDescription?await g.addIceCandidate(p):f.waiting.push(p);return}d.type==="offer"&&!r&&g.addTransceiver("audio",{direction:"recvonly"}),await g.setRemoteDescription(p);for(let m of f.waiting.splice(0))await g.addIceCandidate(m);d.type==="offer"&&(await g.setLocalDescription(await g.createAnswer()),l(d.from,d.sid,"answer",g.localDescription.toJSON()))}return{muted:!1,get on(){return o},get listenOnly(){return o&&!r},async start(){try{r=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}})}catch{r=null}o=!0,await i.update({[`signals/${e}`]:null,[`players/${e}/voice`]:t})},toggleMute(){this.muted=!this.muted,r?.getAudioTracks().forEach(d=>{d.enabled=!this.muted}),i.update({[`players/${e}/muted`]:this.muted})},sync(d){if(!o)return;let p=d.players||{};for(let[f,g]of n){let m=p[f];(!m||!m.online||m.voice!==g.remoteSid)&&c(f)}for(let[f,g]of Object.entries(p)){if(f===e||!g.online||!g.voice||n.has(f)||e>f)continue;let m=h(f,g.voice);r||m.pc.addTransceiver("audio",{direction:"recvonly"}),a=a.then(async()=>{await m.pc.setLocalDescription(await m.pc.createOffer({offerToReceiveAudio:!0})),await l(f,g.voice,"offer",m.pc.localDescription.toJSON())}).catch(console.warn)}for(let[f,g]of Object.entries(d.signals?.[e]||{}))s.has(f)||(s.add(f),a=a.then(()=>u(g)).catch(console.warn),i.update({[`signals/${e}/${f}`]:null}))},stop(){o=!1,[...n.keys()].forEach(c),r?.getTracks().forEach(d=>d.stop()),r=null}}}function ii(i){let e=2166136261;for(let o of String(i))e=Math.imul(e^o.charCodeAt(0),16777619);let t=e>>>0,n=()=>{t=t+1831565813>>>0;let o=Math.imul(t^t>>>15,t|1);return o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296},s=o=>Math.floor(n()*o),r=o=>{let a=[...o];for(let l=a.length-1;l>0;l--){let c=s(l+1);[a[l],a[c]]=[a[c],a[l]]}return a};return{next:n,int:s,shuffle:r,pick:o=>o[s(o.length)],sample:(o,a)=>r(o).slice(0,a)}}var v=(i,e)=>({zh:i,en:e}),ln=i=>v(String(i),String(i)),Te=(i,e,t)=>({id:i,zh:e,en:t}),Vd=(i,e)=>v([e?.zh,...i.map(t=>t.zh)].filter(Boolean).join(`
`),[e?.en,...i.map(t=>t.en)].filter(Boolean).join(`
`)),u0=(i,e,{lines:t,art:n})=>({title:i,head:e,lines:t,body:Vd(t,e),art:n}),d0=i=>({title:v(i.map(e=>e.title.zh).join("\u3001"),i.map(e=>e.title.en).join(", ")),head:null,lines:i.flatMap(e=>[e.head,...e.lines].filter(Boolean)),body:Vd(i.map(e=>e.body)),art:{k:"stack",parts:i}});function Gd(i,e){let t=Math.max(1,Math.min(e,i.length)),n=Array.from({length:t},()=>[]);return i.forEach((s,r)=>n[r%t].push(s)),n}function mt(i,e,t){let n=e.map(l=>({g:l,k:1})),s=({g:l,k:c})=>l.rows.length/c*(l.weight??1);for(let l=e.length;l<t;l++){let c=n.filter(({g:h,k:u})=>u<Math.min(h.max??1/0,h.rows.length));if(!c.length)throw new Error(`not enough material for ${t} players: ${e.map(h=>h.title.en).join(", ")}`);c.reduce((h,u)=>s(u)>s(h)?u:h).k++}let r=n.flatMap(({g:l,k:c})=>Gd(l.rows,c).map((h,u)=>({rows:h,doc:u0(c>1?v(`${l.title.zh} ${u+1}`,`${l.title.en} ${u+1}`):l.title,l.head,l.make(h))}))),o=Gd(r,t).map(l=>({rows:l.flatMap(c=>c.rows),doc:l.length>1?d0(l.map(c=>c.doc)):l[0].doc})),a=l=>{let{title:c}=r.find(h=>h.rows.includes(l)).doc;return v(`\u300C${c.zh}\u300D`,`"${c.en}"`)};return{fragments:i.shuffle(o.map(l=>l.doc)),at:a}}var $t=(i,e,t=null,n={})=>({title:i,head:t,rows:e,make:s=>({lines:s.map(r=>r.l)}),...n}),En=(i,e,t,n)=>({title:i,head:e,rows:[n||i],make:()=>({lines:t,art:n})}),un=i=>v(i.map(e=>e.zh).join("\u3001"),i.map(e=>e.en).join(", "));function Hr(i){return i.length<=1?[i]:i.flatMap((e,t)=>Hr([...i.slice(0,t),...i.slice(t+1)]).map(n=>[e,...n]))}function zi(i,e,t,n){let s=null;for(let r=0;r<12;r++){let o=e,a=[];for(let l of i.shuffle(t)){let c=o.filter(l.test);if(c.length<o.length&&(a.push(l),o=c),o.length===1)break}if(o.length!==1)return null;for(let l of[...a]){let c=a.filter(h=>h!==l);e.some((h,u)=>u!==e.indexOf(o[0])&&c.every(d=>d.test(h)))||(a=c)}if((!s||a.length>s.length)&&(s=a),s.length>=n)return s}return[...s,...i.shuffle(t.filter(r=>!s.includes(r))).slice(0,n-s.length)]}function lh(i,e){let t=i;return e.map(n=>t=t.filter(n.test))}var si=[{id:"red",e:"\u{1F534}",zh:"\u7EA2",en:"Red"},{id:"blue",e:"\u{1F535}",zh:"\u84DD",en:"Blue"},{id:"yellow",e:"\u{1F7E1}",zh:"\u9EC4",en:"Yellow"},{id:"green",e:"\u{1F7E2}",zh:"\u7EFF",en:"Green"},{id:"white",e:"\u26AA",zh:"\u767D",en:"White"},{id:"purple",e:"\u{1F7E3}",zh:"\u7D2B",en:"Purple"}],_a=["\u25B2","\u25A0","\u25CF","\u25C6","\u2605","\u271A","\u263E","\u2660","\u2663","\u2600"];var Os=(i,e)=>i.slice(0,e).join(" ");function f0(i,e,{length:t=4}){let n=i.sample(_a,t+4),s=i.sample([0,1,2,3,4,5,6,7,8,9],n.length),r=i.sample(n,t),o=i.shuffle(n.map((p,f)=>({g:p,d:s[f]}))),a=p=>o.find(f=>f.g===p),l=r.map(p=>a(p).d),{fragments:c,at:h}=mt(i,[En(v("\u78E8\u635F\u7684\u94ED\u724C","Worn plate"),v("\u5F00\u9501\u987A\u5E8F\uFF0C\u4ECE\u5DE6\u5230\u53F3","Unlock sequence, left to right"),[ln(r.join("  "))],{k:"plate",items:r}),{title:v("\u7B26\u53F7\u5BF9\u7167\u8868","Symbol key"),head:v("\u7B26\u53F7\u4EE3\u8868\u7684\u6570\u5B57","What each symbol stands for"),rows:o,make:p=>({lines:p.map(f=>ln(`${f.g}  =  ${f.d}`)),art:{k:"table",rows:p.map(f=>[f.g,String(f.d)])}})}],e),[u,d]=[a(r[0]),a(r.at(-1))];return{title:v("\u7B26\u53F7\u5BC6\u7801\u9501","Glyph Lock"),lock:v(`\u8F93\u5165 ${t} \u4F4D\u6570\u5B57\u3002\u6BCF\u4E2A\u7B26\u53F7\u4EE3\u8868\u4E00\u4E2A\u6570\u5B57\u3002`,`Enter ${t} digits. Every symbol stands for one digit.`),input:{kind:"digits",length:t},answer:l.join(""),fragments:c,hints:[v("\u300C\u78E8\u635F\u7684\u94ED\u724C\u300D\u7ED9\u51FA\u7B26\u53F7\u7684\u987A\u5E8F\uFF0C\u5BF9\u7167\u8868\u7ED9\u51FA\u6BCF\u4E2A\u7B26\u53F7\u662F\u51E0\u3002\u4ECE\u5DE6\u5230\u53F3\uFF0C\u628A\u7B26\u53F7\u4E00\u4E2A\u4E00\u4E2A\u6362\u6210\u6570\u5B57\u3002\u5BF9\u7167\u8868\u91CC\u6709\u51E0\u4E2A\u7528\u4E0D\u5230\u3002",'The "Worn plate" gives the order of the symbols and the key gives their digits. Go left to right and swap each symbol for its digit. Some entries in the key are not used.'),v(`\u7B2C 1 \u4E2A\u7B26\u53F7\u662F ${u.g}\u3002${h(u).zh}\u5199\u7740 ${u.g} = ${u.d}\uFF0C\u6240\u4EE5\u7B2C 1 \u4F4D\u662F ${u.d}\u3002`,`The first symbol is ${u.g}. ${h(u).en} says ${u.g} = ${u.d}, so the first digit is ${u.d}.`),v(`\u524D ${t-1} \u4F4D\u662F ${Os(l,t-1)}\u3002\u6700\u540E\u4E00\u4E2A\u7B26\u53F7\u662F ${d.g}\uFF0C\u53BB${h(d).zh}\u627E\u5B83\u3002`,`The first ${t-1} digits are ${Os(l,t-1)}. The last symbol is ${d.g}: look for it in ${h(d).en}.`)]}}var p0=[{f:(i,e)=>i&&e,zh:"\u4E24\u5F20\u5361\u90FD\u6709\u6D1E\u7684\u683C\u5B50\u624D\u4EAE\u3002",en:"Light a cell only if both cards have a hole there."},{f:(i,e)=>i!==e,zh:"\u521A\u597D\u53EA\u6709\u4E00\u5F20\u5361\u6709\u6D1E\u7684\u683C\u5B50\u624D\u4EAE\u3002\u4E24\u5F20\u90FD\u6709\u6D1E\u5C31\u4E0D\u4EAE\u3002",en:"Light a cell only if exactly one card has a hole there. Two holes: no light."},{f:(i,e)=>i&&!e,zh:"A \u5361\u6709\u6D1E\u3001B \u5361\u6CA1\u6709\u6D1E\u7684\u683C\u5B50\u624D\u4EAE\u3002",en:"Light a cell only if card A has a hole and card B does not."}];function m0(i,e){let t=[...Array(16).keys()],n,s,r,o;do n=new Set(i.sample(t,6+i.int(3))),s=new Set(i.sample(t,6+i.int(3))),r=i.pick(p0),o=t.filter(y=>r.f(n.has(y),s.has(y)));while(o.length<3||o.length>8);let a=y=>"ABCD"[Math.floor(y/4)]+(y%4+1),l=(y,M)=>t.filter(T=>Math.floor(T/4)===M&&y.has(T)),c=(y,M)=>y.map(a).join(" ")||(M==="zh"?"\u6CA1\u6709":"none"),h=(y,M)=>({title:v(`\u6253\u5B54\u5361 ${y}`,`Punch card ${y}`),head:v("\u6709\u6D1E\u7684\u683C\u5B50\u662F\u9ED1\u70B9","A black dot is a hole"),rows:[0,1,2,3].map(T=>({id:y,r:T,holes:l(M,T)})),make:T=>{let w=[...T].sort((C,b)=>C.r-b.r);return{lines:w.map(C=>v(`\u7B2C ${"ABCD"[C.r]} \u884C\uFF1A${c(C.holes,"zh")}`,`Row ${"ABCD"[C.r]}: ${c(C.holes,"en")}`)),art:{k:"punch",rows:w.map(C=>C.r),holes:w.flatMap(C=>C.holes)}}}}),{fragments:u}=mt(i,[h("A",n),h("B",s),En(v("\u8BFB\u53D6\u89C4\u5219","Reader rule"),null,[v(r.zh,r.en)])],e),d=new Set(o),p=[0,1,2,3].find(y=>l(d,y).length)??0,f=[3,2,1,0].find(y=>y!==p),g=[0,1,2,3].filter(y=>y!==f).flatMap(y=>l(d,y)),m="ABCD"[p];return{title:v("\u6253\u5B54\u5361\u8BFB\u53D6\u673A","Punch Card Reader"),lock:v("\u5728 4\xD74 \u9762\u677F\u4E0A\u70B9\u4EAE\u6B63\u786E\u7684\u683C\u5B50\u3002","Light the right cells on the 4\xD74 panel."),input:{kind:"punch"},answer:t.map(y=>d.has(y)?"1":"0").join(""),solution:v(`\u70B9\u4EAE ${o.map(a).join("\u3001")}`,`Light ${o.map(a).join(", ")}`),fragments:u,hints:[v(`\u89C4\u5219\u662F\uFF1A${r.zh}\u62FF A \u5361\u548C B \u5361\u7684\u4EBA\u4E00\u884C\u4E00\u884C\u5730\u5BF9\uFF0C\u7528 A1\u3001B3 \u8FD9\u6837\u7684\u5750\u6807\u8BF4\u3002`,`The rule is: ${r.en} Whoever holds cards A and B: compare them row by row, using coordinates such as A1 or B3.`),v(`\u5148\u5BF9\u7B2C ${m} \u884C\uFF1AA \u5361\u7684\u6D1E\u662F ${c(l(n,p),"zh")}\uFF0CB \u5361\u7684\u6D1E\u662F ${c(l(s,p),"zh")}\u3002\u7167\u89C4\u5219\uFF0C\u8FD9\u4E00\u884C\u4EAE ${c(l(d,p),"zh")}\u3002`,`Start with row ${m}: card A has ${c(l(n,p),"en")}, card B has ${c(l(s,p),"en")}. By the rule, light ${c(l(d,p),"en")} in this row.`),v(`\u5176\u4ED6\u4E09\u884C\u4E00\u5171\u4EAE ${c(g,"zh")}\u3002\u53EA\u5269\u7B2C ${"ABCD"[f]} \u884C\u8981\u5BF9\u3002`,`The other three rows light ${c(g,"en")}. Only row ${"ABCD"[f]} is left to compare.`)]}}var g0=["ECHO","ORBIT","ALIBI","VAULT","SIGNAL","WITNESS","MEMORY","ESCAPE","PRISM","LANTERN","MIRROR","COMET"],y0=(i,e)=>[...i].map(t=>String.fromCharCode((t.charCodeAt(0)-65+e+26)%26+65)).join("");function v0(i,e,{words:t=g0}){let n=i.pick(t),s=1+i.int(6),r=2+i.int(7),o=s+r,a=y0(n,s),l=Math.ceil(a.length/2),c=[{l:v("\u79FB\u52A8\u683C\u6570 = \u7532 \u2212 \u4E59","Shift = X \u2212 Y")},{l:v(`\u7532 = ${o}`,`X = ${o}`)},{l:v(`\u4E59 = ${r}`,`Y = ${r}`)}],{fragments:h}=mt(i,[{title:v("\u52A0\u5BC6\u7535\u6587","Encrypted message"),head:v("\u6BCF\u4E2A\u5B57\u6BCD\u90FD\u5F80\u540E\u79FB\u4E86\u540C\u6837\u7684\u683C\u6570","Every letter was moved forward by the same number of steps"),rows:[{from:0,text:a.slice(0,l)},{from:l,text:a.slice(l)}],make:u=>{let d=u.map(f=>f.text).join(""),p=u.length>1?null:u[0].from?v("\u8FD9\u662F\u540E\u534A\u6BB5","This is the second half"):v("\u8FD9\u662F\u524D\u534A\u6BB5","This is the first half");return{lines:[p?v(`${p.zh}\uFF1A${d}`,`${p.en}: ${d}`):ln(d)],art:{k:"tiles",text:d,note:p}}}},{title:v("\u6495\u788E\u7684\u4FBF\u6761","Torn note"),head:null,rows:c,make:u=>({lines:u.map(d=>d.l),art:{k:"big",rows:u.map(d=>d.l)}})},En(v("\u5B57\u6BCD\u8868","Alphabet strip"),null,[v(`A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
\u89E3\u5BC6\u65F6\u5F80\u524D\u9000\u3002A \u7684\u524D\u9762\u662F Z\u3002`,`A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
To decode, step back. Before A comes Z.`)],{k:"alphabet",note:v("\u89E3\u5BC6\u65F6\u628A\u5B57\u6BCD\u5F80\u524D\u9000\u3002A \u7684\u524D\u9762\u662F Z\u3002","To decode, step letters back. Before A comes Z.")})],e);return{title:v("\u5BC6\u8BED\u7EC8\u7AEF","Cipher Terminal"),lock:v(`\u8F93\u5165\u89E3\u5F00\u7684 ${n.length} \u4E2A\u82F1\u6587\u5B57\u6BCD\u3002`,`Enter the decoded ${n.length}-letter word.`),input:{kind:"letters",length:n.length},answer:n,fragments:h,hints:[v("\u5148\u7B97\u79FB\u52A8\u683C\u6570\uFF1A\u7532 \u2212 \u4E59\uFF0C\u4E24\u4E2A\u6570\u5B57\u5728\u300C\u6495\u788E\u7684\u4FBF\u6761\u300D\u91CC\u3002\u518D\u628A\u5BC6\u6587\u7684\u6BCF\u4E2A\u5B57\u6BCD\u6CBF\u5B57\u6BCD\u8868\u5F80\u524D\u9000\u90A3\u4E48\u591A\u683C\u3002",'First work out the shift: X \u2212 Y, both on the "Torn note". Then step every letter of the message back through the alphabet by that many.'),v(`\u7532 = ${o}\uFF0C\u4E59 = ${r}\uFF0C\u6240\u4EE5\u79FB\u52A8 ${o} \u2212 ${r} = ${s} \u683C\u3002\u7B2C 1 \u4E2A\u5B57\u6BCD ${a[0]} \u5F80\u524D\u9000 ${s} \u683C\u662F ${n[0]}\u3002`,`X = ${o} and Y = ${r}, so the shift is ${o} \u2212 ${r} = ${s}. The first letter ${a[0]} stepped back ${s} is ${n[0]}.`),v(`\u524D\u9762\u7684\u5B57\u6BCD\u662F ${Os([...n],n.length-1)}\u3002\u6700\u540E\u4E00\u4E2A\u5BC6\u6587\u5B57\u6BCD\u662F ${a.at(-1)}\uFF0C\u518D\u5F80\u524D\u9000 ${s} \u683C\u3002`,`The letters so far are ${Os([...n],n.length-1)}. The last cipher letter is ${a.at(-1)}: step it back ${s}.`)]}}function x0(i,e,{items:t,title:n,lock:s,head:r=null}){let o=i.shuffle(t),a=(f,g)=>f.indexOf(g),l=t.length-1,c=[];for(let f of t){let g=a(o,f);for(let m of t){let y=a(o,m);f!==m&&(g<y&&c.push({test:M=>a(M,f)<a(M,m),l:v(`\u300C${f.zh}\u300D\u5728\u300C${m.zh}\u300D\u4E4B\u524D\u3002`,`"${f.en}" comes before "${m.en}".`)}),g+1===y&&c.push({test:M=>a(M,f)+1===a(M,m),l:v(`\u300C${f.zh}\u300D\u7D27\u63A5\u7740\u5C31\u662F\u300C${m.zh}\u300D\u3002`,`"${m.en}" comes right after "${f.en}".`)}),Math.abs(g-y)>1&&f.id<m.id&&c.push({test:M=>Math.abs(a(M,f)-a(M,m))>1,l:v(`\u300C${f.zh}\u300D\u548C\u300C${m.zh}\u300D\u4E0D\u76F8\u90BB\u3002`,`"${f.en}" and "${m.en}" are not next to each other.`)}))}g!==0&&c.push({test:m=>a(m,f)!==0,l:v(`\u300C${f.zh}\u300D\u4E0D\u662F\u7B2C\u4E00\u4E2A\u3002`,`"${f.en}" is not first.`)}),g!==l&&c.push({test:m=>a(m,f)!==l,l:v(`\u300C${f.zh}\u300D\u4E0D\u662F\u6700\u540E\u4E00\u4E2A\u3002`,`"${f.en}" is not last.`)})}let h=Hr(t),u=zi(i,h,c,Math.max(3,e)),{fragments:d}=mt(i,[$t(v("\u6807\u7B7E\u788E\u7247","Label scrap"),u,r)],e),p=o.slice(0,l-1);return{title:n,lock:s,input:{kind:"order",items:i.shuffle(t)},answer:o.map(f=>f.id).join(","),solution:v(o.map(f=>f.zh).join(" \u2192 "),o.map(f=>f.en).join(" \u2192 ")),solver:{all:h,clues:u},fragments:d,hints:[v(`\u4E00\u5171\u6709 ${u.length} \u6761\u7EBF\u7D22\uFF0C\u5168\u90E8\u5FF5\u51FA\u6765\u5199\u8FDB\u7B14\u8BB0\u3002\u5148\u627E\u7B2C\u4E00\u4E2A\uFF1A\u51E1\u662F\u201C\u5728\u522B\u4EBA\u4E4B\u540E\u201D\u6216\u201C\u4E0D\u662F\u7B2C\u4E00\u4E2A\u201D\u7684\u90FD\u4E0D\u53EF\u80FD\u3002`,`There are ${u.length} clues. Read them all into the notes. Find the first one: anything that comes after something else, or is "not first", is out.`),v(`\u7B2C\u4E00\u4E2A\u662F\u300C${o[0].zh}\u300D\uFF0C\u6700\u540E\u4E00\u4E2A\u662F\u300C${o[l].zh}\u300D\u3002`,`The first is "${o[0].en}" and the last is "${o[l].en}".`),v(`\u4ECE\u5934\u5F00\u59CB\u662F\uFF1A${p.map(f=>f.zh).join(" \u2192 ")}\u3002\u5269\u4E0B\u4E24\u4E2A\uFF0C\u7528\u8FD8\u6CA1\u7528\u8FC7\u7684\u7EBF\u7D22\u51B3\u5B9A\u5148\u540E\u3002`,`From the start: ${p.map(f=>f.en).join(" \u2192 ")}. Two are left: use the clues you have not used yet.`)]}}function _0(i,e,{words:t=["EXIT","DOOR","MOON","CLUE","NOVA","GATE","ROOM","TRUTH"]}){let n=i.pick(t),s=Array.from({length:25},()=>String.fromCharCode(65+i.int(26))),r=i.sample([...Array(25).keys()],n.length);[...n].forEach((p,f)=>{s[r[f]]=p});let o=p=>"ABCDE"[Math.floor(p/5)]+(p%5+1),a=[0,1,2,3,4].map(p=>({r:p,cells:s.slice(p*5,p*5+5)})),{fragments:l,at:c}=mt(i,[En(v("\u501F\u9605\u5355","Request slip"),v("\u6309\u987A\u5E8F\u8BFB\u8FD9\u4E9B\u683C\u5B50\u3002\u5B57\u6BCD\u662F\u884C\uFF0C\u6570\u5B57\u662F\u5217\u3002","Read these cells in order. The letter is the row, the number is the column."),[ln(r.map(o).join("  \u2192  "))],{k:"tiles",list:r.map(o)}),{title:v("\u5FAE\u7F29\u80F6\u7247","Microfilm"),head:null,rows:a,make:p=>{let f=[...p].sort((g,m)=>g.r-m.r);return{lines:[ln("     1  2  3  4  5"),...f.map(g=>ln(`${"ABCDE"[g.r]} \u2502 ${g.cells.join("  ")}`))],art:{k:"board",rows:f.map(g=>({r:"ABCDE"[g.r],cells:g.cells}))}}}}],e),h=p=>c(a[Math.floor(p/5)]),u=r[0],d=r.at(-1);return{title:v("\u5FAE\u7F29\u80F6\u7247\u67DC","Microfilm Cabinet"),lock:v(`\u8F93\u5165\u80F6\u7247\u4E0A\u627E\u5230\u7684 ${n.length} \u4E2A\u5B57\u6BCD\u3002`,`Enter the ${n.length} letters you find on the film.`),input:{kind:"letters",length:n.length},answer:n,fragments:l,hints:[v("\u300C\u501F\u9605\u5355\u300D\u5199\u7740\u8981\u770B\u54EA\u51E0\u683C\uFF0C\u80F6\u7247\u4E0A\u6709\u5B57\u6BCD\u3002B3 \u5C31\u662F B \u884C\u7B2C 3 \u5217\u3002\u4E00\u683C\u4E00\u683C\u62A5\u7ED9\u62FF\u7740\u90A3\u4E00\u884C\u7684\u4EBA\u3002",'The "Request slip" says which cells to read; the letters are on the film. B3 means row B, column 3. Call each cell to whoever holds that row.'),v(`\u7B2C 1 \u683C\u662F ${o(u)}\uFF1A\u5728${h(u).zh}\u91CC\u627E ${o(u)[0]} \u884C\u3001\u7B2C ${o(u)[1]} \u5217\uFF0C\u5B57\u6BCD\u662F ${n[0]}\u3002`,`The first cell is ${o(u)}: in ${h(u).en}, row ${o(u)[0]}, column ${o(u)[1]}. The letter is ${n[0]}.`),v(`\u524D\u9762\u7684\u5B57\u6BCD\u662F ${Os([...n],n.length-1)}\u3002\u6700\u540E\u4E00\u683C\u662F ${o(d)}\uFF0C\u5728${h(d).zh}\u91CC\u3002`,`The letters so far are ${Os([...n],n.length-1)}. The last cell is ${o(d)}, in ${h(d).en}.`)]}}var Ma=[v("\u4E0A\u5C42","top shelf"),v("\u4E2D\u5C42","middle shelf"),v("\u4E0B\u5C42","bottom shelf")],M0=i=>["first","second","third","fourth","fifth","sixth"][i];function S0(i,e){let n={r:i.int(3),c:i.int(6)},s=i.pick(si),r=si.filter(g=>g!==s),o=i.sample([...Array(900).keys()],18).map(g=>String(g+100)),a=[0,1,2].map(g=>({r:g,books:Array.from({length:6},(m,y)=>({color:(g===n.r&&y===n.c?s:i.pick(r)).id,code:o[g*6+y],tall:i.int(4)}))})),l=g=>si.find(m=>m.id===g),c;do{c=[n];for(let g=0;g<3;g++){let{r:m,c:y}=c.at(-1);c.push(g%2?{r:i.pick([0,1,2].filter(M=>M!==m)),c:y}:{r:m,c:i.pick([...Array(6).keys()].filter(M=>M!==y&&Math.abs(M-y)<4))})}}while(new Set(c.map(g=>`${g.r},${g.c}`)).size<4);let h=(g,m)=>g.r!==m.r?v(`${m.r<g.r?"\u5F80\u4E0A":"\u5F80\u4E0B"} ${Math.abs(g.r-m.r)} \u5C42\uFF0C\u62FF\u540C\u4E00\u5217\u7684\u90A3\u672C`,`Go ${m.r<g.r?"up":"down"} ${Math.abs(g.r-m.r)} ${Math.abs(g.r-m.r)>1?"shelves":"shelf"}, same column`):v(`\u5F80${m.c<g.c?"\u5DE6":"\u53F3"}\u6570 ${Math.abs(g.c-m.c)} \u672C`,`Count ${Math.abs(g.c-m.c)} to the ${m.c<g.c?"left":"right"}`),u=[v(`\u4ECE\u6574\u4E2A\u4E66\u67B6\u4E0A\u552F\u4E00\u7684${s.zh}\u8272\u4E66\u5F00\u59CB`,`Start at the only ${s.en.toLowerCase()} book on the whole case`),...c.slice(1).map((g,m)=>h(c[m],g))].map((g,m)=>({l:v(`\u7B2C ${m+1} \u6B65\uFF1A${g.zh}\u3002`,`Step ${m+1}: ${g.en}.`)})),{fragments:d}=mt(i,[{title:v("\u4E66\u67B6\u7167\u7247","Shelf photo"),head:null,rows:a,weight:.9,make:g=>{let m=[...g].sort((y,M)=>y.r-M.r);return{lines:m.map(y=>v(`${Ma[y.r].zh}\uFF0C\u4ECE\u5DE6\u5230\u53F3\uFF1A${y.books.map(M=>`${l(M.color).zh} ${M.code}`).join("\u3001")}`,`${Ma[y.r].en}, left to right: ${y.books.map(M=>`${l(M.color).en.toLowerCase()} ${M.code}`).join(", ")}`)),art:{k:"shelf",shelves:m}}}},$t(v("\u7BA1\u7406\u5458\u7684\u5B57\u6761","Librarian's note"),u,v("\u7167\u6B65\u9AA4\u627E\u5230\u90A3\u4E00\u672C\u4E66","Follow the steps to the right book"))],e),p=g=>a[g.r].books[g.c],f=g=>v(`${Ma[g.r].zh}\u5DE6\u8D77\u7B2C ${g.c+1} \u672C\uFF08${l(p(g).color).zh}\u8272\uFF0C${p(g).code}\uFF09`,`the ${M0(g.c)} book from the left on the ${Ma[g.r].en} (${l(p(g).color).en.toLowerCase()}, ${p(g).code})`);return{title:v("\u4E66\u67B6\u540E\u7684\u6697\u95E8","The Door Behind the Shelf"),lock:v("\u8F93\u5165\u90A3\u672C\u4E66\u4E66\u810A\u4E0A\u7684 3 \u4F4D\u7F16\u53F7\u3002","Enter the 3-digit number on the spine of the right book."),input:{kind:"digits",length:3},answer:p(c[3]).code,fragments:d,hints:[v("\u6709\u7167\u7247\u7684\u4EBA\u770B\u7740\u4E66\u67B6\uFF0C\u6709\u5B57\u6761\u7684\u4EBA\u4E00\u6B65\u4E00\u6B65\u5FF5\u3002\u6BCF\u4E00\u6B65\u90FD\u4ECE\u4E0A\u4E00\u6B65\u7684\u90A3\u672C\u4E66\u7EE7\u7EED\u3002","Whoever has the photo looks at the shelf while the others read out the steps. Each step goes on from the book before."),v(`\u7B2C 1 \u6B65\uFF1A\u552F\u4E00\u7684${s.zh}\u8272\u4E66\u662F${f(c[0]).zh}\u3002\u7B2C 2 \u6B65\u8D70\u5230${f(c[1]).zh}\u3002`,`Step 1: the only ${s.en.toLowerCase()} book is ${f(c[0]).en}. Step 2 takes you to ${f(c[1]).en}.`),v(`\u7B2C 3 \u6B65\u8D70\u5230${f(c[2]).zh}\u3002\u53EA\u5DEE\u6700\u540E\u4E00\u6B65\uFF1A${h(c[2],c[3]).zh}\u3002`,`Step 3 takes you to ${f(c[2]).en}. One step left: ${h(c[2],c[3]).en.toLowerCase()}.`)]}}var b0=[Te("lin","\u6797\u52A9\u7406","Lin"),Te("wu","\u5434\u7BA1\u7406\u5458","Wu"),Te("he","\u4F55\u6280\u5E08","He"),Te("su","\u82CF\u6284\u5199\u5458","Su"),Te("luo","\u7F57\u4FDD\u5B89","Luo"),Te("bai","\u767D\u5B9E\u4E60\u751F","Bai"),Te("tang","\u5510\u4FEE\u590D\u5E08","Tang"),Te("fang","\u65B9\u591C\u73ED\u5458","Fang")];function w0(i,e,{people:t=b0,title:n,lock:s}){let r=i.sample(t,7),[o,...a]=r,l=i.sample([...Array(27).keys()].map(C=>C+1),5).sort((C,b)=>C-b),c=new Set(i.sample(l,3)),h=i.shuffle([...l,i.pick(l)]),u=new Map([[o,new Set(c)],...a.map((C,b)=>[C,new Set(l.filter(x=>x===h[b]||i.next()<.25?!c.has(x):c.has(x)))])]),d=l.map(C=>({d:C,who:i.shuffle(r.filter(b=>u.get(b).has(C)))})),p=l.filter(C=>c.has(C)),f=l.filter(C=>!c.has(C)),g=C=>C.map(b=>`${b} \u65E5`).join("\u3001"),m=C=>C.map(b=>`the ${b}${b%10===1&&b!==11?"st":b%10===2&&b!==12?"nd":b%10===3&&b!==13?"rd":"th"}`).join(", "),y=C=>r.filter(b=>C.every(x=>u.get(b).has(x)===c.has(x))),{fragments:M}=mt(i,[{title:v("\u8BBF\u5BA2\u767B\u8BB0\u7C3F","Visitor register"),head:v("\u5F53\u5929\u6765\u8FC7\u7684\u4EBA","Who was in on that day"),rows:d,make:C=>{let b=[...C].sort((x,R)=>x.d-R.d);return{lines:b.map(x=>v(`${x.d} \u65E5\uFF1A${un(x.who).zh||"\u6CA1\u6709\u4EBA"}`,`The ${m([x.d]).slice(4)}: ${un(x.who).en||"nobody"}`)),art:{k:"cards",look:"register",rows:b.map(x=>({top:v(`${x.d} \u65E5`,`Day ${x.d}`),items:x.who}))}}}},En(v("\u7BA1\u7406\u5458\u7684\u5907\u5FD8","Archivist's memo"),null,[v(`\u78C1\u5E26\u5728\u8FD9\u51E0\u5929\u88AB\u4EBA\u52A8\u8FC7\uFF1A${g(p)}\u3002`,`The tapes were moved on ${m(p)}.`),v(`\u8FD9\u51E0\u5929\u6CA1\u6709\u4EBA\u52A8\u8FC7\uFF1A${g(f)}\u3002`,`Nobody touched them on ${m(f)}.`),v("\u53EA\u8981\u90A3\u4E2A\u4EBA\u5728\uFF0C\u78C1\u5E26\u5C31\u4F1A\u88AB\u52A8\u3002","Whenever that person was in, the tapes moved.")])],e),T=y(p.slice(0,2)),w=y(p);return{title:n||v("\u8BBF\u5BA2\u767B\u8BB0\u7C3F","The Visitor Register"),lock:s||v("\u662F\u8C01\u4E00\u76F4\u5728\u52A8\u90A3\u4E9B\u78C1\u5E26\uFF1F","Who keeps moving the tapes?"),input:{kind:"choice",options:i.shuffle(r)},answer:o.id,solution:v(o.zh,o.en),fragments:M,hints:[v(`\u8981\u627E\u7684\u4EBA\uFF1A\u78C1\u5E26\u88AB\u52A8\u7684\u65E5\u5B50\uFF08${g(p)}\uFF09\u4ED6\u90FD\u5728\uFF0C\u6CA1\u88AB\u52A8\u7684\u65E5\u5B50\uFF08${g(f)}\uFF09\u4ED6\u90FD\u4E0D\u5728\u3002\u4E00\u5929\u4E00\u5929\u5BF9\u540D\u5355\u3002`,`You want the person who was in on every day the tapes moved (${m(p)}) and out on every other day (${m(f)}). Go through the lists day by day.`),v(`${g(p.slice(0,2))}\u4E24\u5929\u90FD\u6765\u8FC7\u7684\u53EA\u6709\uFF1A${un(T).zh}\u3002\u5176\u4ED6\u4EBA\u53EF\u4EE5\u5212\u6389\u3002`,`Only these were in on both ${m(p.slice(0,2))}: ${un(T).en}. Cross out everyone else.`),w.length>1?v(`\u4E09\u4E2A\u65E5\u5B50\u90FD\u6765\u8FC7\u7684\u662F\uFF1A${un(w).zh}\u3002\u518D\u770B ${g(f)}\uFF1A\u90A3\u4E24\u5929\u6765\u8FC7\u7684\u4EBA\u4E0D\u662F\u4ED6\u3002`,`In on all three days: ${un(w).en}. Now check ${m(f)}: anyone who was in then is innocent.`):v(`\u5269\u4E0B ${un(T).zh}\u3002\u6700\u540E\u770B ${g(p.slice(2))}\uFF1A\u8FD9\u4E00\u5929\u4E5F\u5728\u7684\u5C31\u662F\u4ED6\u3002`,`Left: ${un(T).en}. Now check ${m(p.slice(2))}: whoever was also in on that day is the one.`)]}}var ch={glyph:f0,punch:m0,cipher:v0,order:x0,grid:_0,shelf:S0,register:w0};function T0(i,e){let t=e>4?3:2,n=[];for(;n.length<t;){let u={h:1+i.int(4),p:1+i.int(4)};n.some(d=>d.h===u.h&&d.p===u.p)||n.push({...u,id:"ABC"[n.length],more:1+i.int(2)})}let s=n.map(u=>({title:v(`\u9891\u9053 ${u.id} \u8BB0\u5F55\u7EB8`,`Channel ${u.id} trace`),head:v("\u8BB0\u5F55\u4EEA\u753B\u4E0B\u7684\u6CE2\u5F62","The trace drawn by the recorder"),rows:[u],make:()=>({lines:[v(`\u6CE2\u5CF0\u9AD8 ${u.h} \u683C\uFF0C\u4E00\u5171 ${u.p} \u4E2A\u6CE2\u5CF0`,`Peaks are ${u.h} squares high, ${u.p} in total`)],art:{k:"wave",h:u.h,p:u.p}})})),r=n.map(u=>({w:u,l:v(`\u9891\u9053 ${u.id} \u7684\u8D70\u7EB8\u592A\u6162\uFF1A\u771F\u6B63\u7684\u4FE1\u53F7\u6BD4\u7EB8\u4E0A\u591A ${u.more} \u4E2A\u6CE2\u5CF0\u3002\u9AD8\u5EA6\u662F\u51C6\u7684\u3002`,`The paper for channel ${u.id} ran slow: the real signal has ${u.more} more ${u.more>1?"peaks":"peak"} than drawn. The height is right.`)})),o=u=>$t(v("\u5929\u7EBF\u7EF4\u4FEE\u5355","Antenna repair slip"),u),a=e===2?[s[0],s[1],o([r[1]]),o([r[0]])]:[...s,o(r)],{fragments:l}=mt(i,a,e),c=u=>v(`\u9891\u9053 ${u.id}\uFF1A\u9AD8\u5EA6 ${u.h}\uFF0C\u6CE2\u5CF0 ${u.p} + ${u.more} = ${u.p+u.more} \u4E2A`,`Channel ${u.id}: height ${u.h}, peaks ${u.p} + ${u.more} = ${u.p+u.more}`),h=n.at(-1);return{title:v("\u6DF1\u7A7A\u5929\u7EBF","Deep Space Antenna"),lock:v("\u628A\u6BCF\u4E2A\u9891\u9053\u8C03\u5230\u771F\u6B63\u7684\u6CE2\u5F62\u3002","Tune every channel to its real waveform."),input:{kind:"wave",channels:t},answer:n.map(u=>`${u.h}${u.p+u.more}`).join(""),solution:v(n.map(u=>c(u).zh).join("\uFF1B"),n.map(u=>c(u).en).join("; ")),fragments:l,hints:[v("\u770B\u7740\u6CE2\u5F62\u7684\u4EBA\u8BF4\u4E24\u4E2A\u6570\u5B57\uFF1A\u6CE2\u5CF0\u6709\u51E0\u683C\u9AD8\u3001\u4E00\u5171\u51E0\u4E2A\u6CE2\u5CF0\u3002\u9AD8\u5EA6\u7167\u6284\uFF0C\u6CE2\u5CF0\u6570\u91CF\u518D\u52A0\u4E0A\u7EF4\u4FEE\u5355\u4E0A\u5199\u7684\u6570\u5B57\u3002","Whoever sees a trace says two numbers: how many squares high, and how many peaks. Copy the height. Add the number on the repair slip to the peaks."),v(`${c(n[0]).zh}\u3002`,`${c(n[0]).en}.`),v(`${n.slice(0,-1).map(u=>c(u).zh).join("\uFF1B")}\u3002\u6700\u540E\u7684\u9891\u9053 ${h.id} \u9AD8\u5EA6\u662F ${h.h}\uFF0C\u6CE2\u5CF0\u7167\u540C\u6837\u7684\u65B9\u6CD5\u7B97\u3002`,`${n.slice(0,-1).map(u=>c(u).en).join("; ")}. The last one, channel ${h.id}, has height ${h.h}: work out its peaks the same way.`)]}}var Gr={A:"\xB7\u2212",B:"\u2212\xB7\xB7\xB7",C:"\u2212\xB7\u2212\xB7",D:"\u2212\xB7\xB7",E:"\xB7",F:"\xB7\xB7\u2212\xB7",G:"\u2212\u2212\xB7",H:"\xB7\xB7\xB7\xB7",I:"\xB7\xB7",K:"\u2212\xB7\u2212",L:"\xB7\u2212\xB7\xB7",M:"\u2212\u2212",N:"\u2212\xB7",O:"\u2212\u2212\u2212",P:"\xB7\u2212\u2212\xB7",R:"\xB7\u2212\xB7",S:"\xB7\xB7\xB7",T:"\u2212",U:"\xB7\xB7\u2212",V:"\xB7\xB7\xB7\u2212",W:"\xB7\u2212\u2212",Y:"\u2212\xB7\u2212\u2212"};function E0(i,e,{words:t=["HELP","DOCK","MARS","STAR","MOON","VENT"]}){let n=i.pick(t),s=i.sample(Object.keys(Gr).filter(u=>!n.includes(u)),6),r=i.shuffle([...new Set([...n,...s])]),o=[...n].map(u=>Gr[u]),{fragments:a,at:l}=mt(i,[{title:v("\u6C42\u6551\u4FE1\u53F7","Distress signal"),head:v("\u6BCF\u4E00\u683C\u662F\u4E00\u4E2A\u5B57\u6BCD","One box per letter"),rows:["signal"],make:()=>({lines:[ln(o.join("   /   "))],art:{k:"morse",code:o}})},{title:v("\u7535\u7801\u8868","Code sheet"),head:v("\u7535\u7801\u5BF9\u5E94\u7684\u5B57\u6BCD","Which letter each code means"),rows:r,make:u=>({lines:u.map(d=>ln(`${d}   ${Gr[d]}`)),art:{k:"codes",rows:u.map(d=>[d,Gr[d]])}})}],e),c=(u,d)=>[...Gr[u]].map(p=>p==="\xB7"?d?"\u70B9":"dot":d?"\u5212":"dash").join(" "),h=n.at(-1);return{title:v("\u6C42\u6551\u4FE1\u53F7\u63A5\u6536\u673A","Distress Receiver"),lock:v(`\u8F93\u5165\u4FE1\u53F7\u91CC\u7684 ${n.length} \u4E2A\u5B57\u6BCD\u3002`,`Enter the ${n.length} letters in the signal.`),input:{kind:"letters",length:n.length},answer:n,fragments:a,hints:[v("\u6709\u4FE1\u53F7\u7684\u4EBA\u4E00\u683C\u4E00\u683C\u5FF5\uFF1A\u77ED\u7684\u8BF4\u201C\u70B9\u201D\uFF0C\u957F\u7684\u8BF4\u201C\u5212\u201D\u3002\u6709\u7535\u7801\u8868\u7684\u4EBA\u627E\u51FA\u4E00\u6A21\u4E00\u6837\u7684\u90A3\u4E00\u884C\uFF0C\u62A5\u51FA\u5B57\u6BCD\u3002",'Whoever has the signal reads it box by box: "dot" for short, "dash" for long. Whoever has a code sheet finds the same row and calls out the letter.'),v(`\u7B2C 1 \u683C\u662F\u201C${c(n[0],!0)}\u201D\u3002${l(n[0]).zh}\u91CC\u5B83\u662F ${n[0]}\u3002`,`The first box is "${c(n[0])}". In ${l(n[0]).en} that is ${n[0]}.`),v(`\u524D\u9762\u7684\u5B57\u6BCD\u662F ${[...n].slice(0,-1).join(" ")}\u3002\u6700\u540E\u4E00\u683C\u662F\u201C${c(h,!0)}\u201D\uFF0C\u5728${l(h).zh}\u91CC\u3002`,`The letters so far are ${[...n].slice(0,-1).join(" ")}. The last box is "${c(h)}", in ${l(h).en}.`)]}}var Vr=[1,2,3,4,5],Fs=i=>Vr.filter(e=>i&1<<e-1);function A0(i,e){let t;for(;;){t=Vr.map(()=>1+i.int(31));let p=new Set;for(let f=0;f<32;f++)p.add(t.reduce((g,m,y)=>f&1<<y?g^m:g,0));if(p.size===32)break}let n;do n=1+i.int(31);while(Fs(n).length<2||Fs(n).length>4);let s=t.reduce((p,f,g)=>n&1<<g?p^f:p,0),r=p=>Fs(p).join("\u3001")||"\u6CA1\u6709",o=p=>Fs(p).join(", ")||"none",{fragments:a}=mt(i,[{title:v("\u7EBF\u8DEF\u56FE","Wiring sheet"),head:null,rows:[{goal:!0},...t.map((p,f)=>({sw:"ABCDE"[f],lamps:Fs(p)}))],make:p=>({lines:p.map(f=>f.goal?v(`\u6700\u540E\u8981\u4EAE\u7684\u706F\uFF1A${r(s)} \u53F7\uFF0C\u5176\u4ED6\u8981\u7184\u706D\u3002\u73B0\u5728\u4E94\u76CF\u706F\u90FD\u662F\u706D\u7684\u3002`,`Lamps that must end up lit: ${o(s)}. All others off. Right now all five are off.`):v(`\u5F00\u5173 ${f.sw}\uFF1A\u5207\u6362 ${f.lamps.join("\u3001")} \u53F7\u706F\uFF08\u4EAE\u53D8\u706D\u3001\u706D\u53D8\u4EAE\uFF09`,`Switch ${f.sw}: flips lamps ${f.lamps.join(", ")} (on\u2194off)`)),art:{k:"switchmap",target:p.some(f=>f.goal)?Fs(s):null,rows:p.filter(f=>!f.goal)}})}],e),l=Vr.filter(p=>n&1<<p-1),c=p=>"ABCDE"[p-1],h=Vr.find(p=>!l.includes(p)),u=l.slice(0,-1),d=u.reduce((p,f)=>p^t[f-1],0);return{title:v("\u4E3B\u7535\u6E90\u677F","Main Power Board"),lock:v("\u4E94\u4E2A\u5F00\u5173 A\u2013E \u63A7\u5236\u4E94\u76CF\u706F\u3002\u62E8\u4E0B\u6B63\u786E\u7684\u51E0\u4E2A\uFF0C\u7136\u540E\u9001\u7535\u3002","Five switches A\u2013E control five lamps. Flip the right ones, then power up."),input:{kind:"switches",length:5},answer:Vr.map(p=>l.includes(p)?"1":"0").join(""),solution:v(`\u62E8\u4E0B ${l.map(c).join("\u3001")}`,`Flip ${l.map(c).join(", ")}`),fragments:a,hints:[v(`\u8981\u4EAE\u7684\u662F ${r(s)} \u53F7\u706F\u3002\u628A\u4E94\u4E2A\u5F00\u5173\u5404\u63A7\u5236\u54EA\u4E9B\u706F\u5199\u8FDB\u7B14\u8BB0\u3002\u540C\u4E00\u76CF\u706F\u88AB\u5207\u6362\u4E24\u6B21\u5C31\u7B49\u4E8E\u6CA1\u52A8\uFF0C\u6240\u4EE5\u8981\u4EAE\u7684\u706F\u5FC5\u987B\u88AB\u5207\u6362\u5947\u6570\u6B21\u3002`,`Lamps ${o(s)} must be lit. Note which lamps each switch flips. Flipping a lamp twice does nothing, so a lit lamp needs an odd number of flips.`),v(`\u4E00\u5171\u8981\u62E8\u4E0B ${l.length} \u4E2A\u5F00\u5173\u3002\u5F00\u5173 ${c(l[0])} \u4E00\u5B9A\u8981\u62E8\u4E0B\uFF0C\u5F00\u5173 ${c(h)} \u4E0D\u7528\u3002`,`You need ${l.length} switches in total. Switch ${c(l[0])} is one of them; switch ${c(h)} is not.`),v(`\u5148\u62E8 ${u.map(c).join("\u3001")}\uFF0C\u8FD9\u65F6\u4EAE\u7740\u7684\u662F ${r(d)} \u53F7\u706F\u3002\u518D\u62E8\u4E00\u4E2A\u5F00\u5173\uFF0C\u5C31\u4F1A\u53D8\u6210 ${r(s)}\u3002`,`Flip ${u.map(c).join(", ")}: lamps ${o(d)} are lit now. One more switch turns that into ${o(s)}.`)]}}var R0=[v("\u5E03\u5170","Brann"),v("\u51EF\u4EC0","Kesh"),v("\u8BFA\u514B\u65AF","Nox"),v("\u4F0A\u8428","Isa"),v("\u5854\u6D1B","Talo"),v("\u8587\u62C9","Vira"),v("\u5965\u59C6","Om"),v("\u96F7\u4E9A","Rhea")],C0=[{id:"red",zh:"\u7EA2\u8272",en:"red"},{id:"blue",zh:"\u84DD\u8272",en:"blue"},{id:"yellow",zh:"\u9EC4\u8272",en:"yellow"}],I0=[{id:"ring",zh:"\u6709\u5149\u73AF",en:"with a ring"},{id:"bands",zh:"\u6709\u6761\u7EB9",en:"with stripes"},{id:"spots",zh:"\u6709\u6591\u70B9",en:"with spots"}];function P0(i,e){let t=i.sample(C0.flatMap(c=>I0.map(h=>({c,m:h}))),5),n=i.sample(R0,5).map((c,h)=>({id:`${t[h].c.id}-${t[h].m.id}`,name:c,look:v(`${t[h].c.zh}\u3001${t[h].m.zh}`,`${t[h].c.en}, ${t[h].m.en}`)})),s,r;do{s=[6+i.int(20)],r=[v(`${n[0].name.zh}\uFF1A\u79BB\u6052\u661F ${s[0]} \u5149\u5206\u3002`,`${n[0].name.en}: ${s[0]} light-minutes from the star.`)];for(let c=1;c<5;c++){let h=i.int(c),[u,d]=[n[c].name,n[h].name],p=i.int(3),f=2+i.int(9);p===0?(s.push(s[h]*2),r.push(v(`${u.zh}\uFF1A\u79BB\u6052\u661F\u7684\u8DDD\u79BB\u662F${d.zh}\u7684\u4E24\u500D\u3002`,`${u.en}: twice as far from the star as ${d.en}.`))):p===1?(s.push(s[h]-f),r.push(v(`${u.zh}\uFF1A\u6BD4${d.zh}\u8FD1 ${f} \u5149\u5206\u3002`,`${u.en}: ${f} light-minutes closer than ${d.en}.`))):(s.push(s[h]+f),r.push(v(`${u.zh}\uFF1A\u6BD4${d.zh}\u8FDC ${f} \u5149\u5206\u3002`,`${u.en}: ${f} light-minutes further out than ${d.en}.`)))}}while(new Set(s).size<5||Math.min(...s)<2||Math.max(...s)>70);let{fragments:o}=mt(i,[$t(v("\u822A\u884C\u65E5\u5FD7","Flight log"),i.shuffle(r.map(c=>({l:c}))),v("\u5149\u5206\u5C31\u662F\u5149\u8D70\u4E00\u5206\u949F\u7684\u8DDD\u79BB\uFF0C\u6570\u5B57\u8D8A\u5927\u8D8A\u8FDC","A light-minute is how far light travels in a minute. Bigger means further out")),{title:v("\u671B\u8FDC\u955C\u7167\u7247","Telescope photos"),head:v("\u6BCF\u9897\u884C\u661F\u7684\u6837\u5B50","What each planet looks like"),rows:i.shuffle(n),make:c=>({lines:c.map(h=>v(`${h.name.zh}\uFF1A${h.look.zh}`,`${h.name.en}: ${h.look.en}`)),art:{k:"planets",rows:c.map(h=>({id:h.id,name:h.name}))}})}],e),a=n.map((c,h)=>({...c,d:s[h]})).sort((c,h)=>c.d-h.d),l=(c,h)=>h==="zh"?`${c.name.zh}\uFF08${c.look.zh}\uFF09`:`${c.name.en} (${c.look.en})`;return{title:v("\u8F68\u9053\u4EEA","The Orrery"),lock:v("\u628A\u4E94\u9897\u884C\u661F\u4ECE\u79BB\u6052\u661F\u6700\u8FD1\u6392\u5230\u6700\u8FDC\u3002","Put the five planets in order, from closest to the star to furthest out."),input:{kind:"order",look:"planets",items:i.shuffle(n).map(c=>({id:c.id,...c.look}))},answer:a.map(c=>c.id).join(","),solution:v(a.map(c=>l(c,"zh")).join(" \u2192 "),a.map(c=>l(c,"en")).join(" \u2192 ")),fragments:o,hints:[v("\u9501\u4E0A\u53EA\u6709\u56FE\u6848\uFF0C\u6CA1\u6709\u540D\u5B57\u3002\u5148\u7528\u300C\u822A\u884C\u65E5\u5FD7\u300D\u7B97\u51FA\u6BCF\u9897\u884C\u661F\u79BB\u6052\u661F\u591A\u5C11\u5149\u5206\uFF0C\u518D\u7528\u300C\u671B\u8FDC\u955C\u7167\u7247\u300D\u628A\u540D\u5B57\u6362\u6210\u6837\u5B50\u3002",'The lock shows pictures, not names. Use the "Flight log" to work out how far out each planet is, then the "Telescope photos" to turn names into pictures.'),v(`\u65E5\u5FD7\u91CC\u76F4\u63A5\u5199\u660E\u6570\u5B57\u7684\u662F${n[0].name.zh}\uFF1A${s[0]} \u5149\u5206\u3002\u7528\u5B83\u7B97\u51FA${n[1].name.zh}\u662F ${s[1]} \u5149\u5206\uFF0C\u5176\u4ED6\u7684\u4E5F\u4E00\u9897\u4E00\u9897\u7B97\u3002`,`The log gives one plain number: ${n[0].name.en}, ${s[0]} light-minutes. That makes ${n[1].name.en} ${s[1]}. Work out the others one by one.`),v(`\u8DDD\u79BB\u662F\uFF1A${n.map((c,h)=>`${c.name.zh} ${s[h]}`).join("\u3001")}\u3002\u6700\u8FD1\u7684\u662F${l(a[0],"zh")}\u3002\u4ECE\u5C0F\u6392\u5230\u5927\u5C31\u884C\u3002`,`The distances: ${n.map((c,h)=>`${c.name.en} ${s[h]}`).join(", ")}. The closest is ${l(a[0],"en")}. Now sort from small to large.`)]}}var Wd=[v("\u7EC7\u5973\u661F","Vega"),v("\u5929\u72FC\u661F","Sirius"),v("\u53C2\u5BBF\u56DB","Betelgeuse"),v("\u5317\u6781\u661F","Polaris"),v("\u725B\u90CE\u661F","Altair"),v("\u5929\u6D25\u56DB","Deneb"),v("\u89D2\u5BBF\u4E00","Spica"),v("\u5927\u89D2\u661F","Arcturus"),v("\u5FC3\u5BBF\u4E8C","Antares"),v("\u6BD5\u5BBF\u4E94","Aldebaran"),v("\u8001\u4EBA\u661F","Canopus"),v("\u4E94\u8F66\u4E8C","Capella")],L0=[{dc:1,dr:0,zh:"\u53F3",en:"right"},{dc:-1,dr:0,zh:"\u5DE6",en:"left"},{dc:0,dr:-1,zh:"\u4E0A",en:"up"},{dc:0,dr:1,zh:"\u4E0B",en:"down"}];function D0(i,e){let[t,n]=[6,5],s,r,o;for(;;){let h=i.sample([...Array(t*n).keys()],Wd.length).sort((p,f)=>p-f),u=i.shuffle(Wd);s=h.map((p,f)=>({id:String(f+1),c:p%t,r:Math.floor(p/t),name:u[f],bright:i.int(3)}));let d=(p,f)=>{let g=null;for(let m of s){let y=f.dc?(m.c-p.c)*f.dc:(m.r-p.r)*f.dr;y>0&&(f.dc?m.r===p.r:m.c===p.c)&&(!g||y<g.k)&&(g={s:m,k:y})}return g?.s};for(r=[i.pick(s)],o=[v(`\u4ECE${r[0].name.zh}\u51FA\u53D1`,`Start at ${r[0].name.en}`)];r.length<5;){let p=r.at(-1),f=L0.map(g=>({way:g,s:d(p,g)})).filter(g=>g.s&&!r.includes(g.s));if(r.length%2===1&&f.length){let{way:g,s:m}=i.pick(f);r.push(m),o.push(v(`\u5F80\u6B63${g.zh}\u65B9\u98DE\uFF0C\u5230\u78B0\u5230\u7684\u7B2C\u4E00\u9897\u661F`,`Fly straight ${g.en} to the first star you meet`))}else{let g=i.pick(s.filter(m=>!r.includes(m)));r.push(g),o.push(v(`\u76F4\u63A5\u98DE\u5230${g.name.zh}`,`Jump to ${g.name.en}`))}}if(o.filter(p=>p.zh.startsWith("\u5F80")).length>=2)break}let a=o.map((h,u)=>({l:v(`\u7B2C ${u+1} \u7AD9\uFF1A${h.zh}\u3002`,`Stop ${u+1}: ${h.en}.`)})),{fragments:l}=mt(i,[{title:v("\u661F\u56FE","Star chart"),head:v("\u540C\u4E00\u7247\u5929\u7A7A\uFF0C\u6807\u51FA\u4E86\u4E00\u4E9B\u661F\u661F\u7684\u540D\u5B57","The same sky, with some of the stars named"),rows:i.shuffle(s),max:3,weight:.4,make:h=>({lines:[...h].sort((u,d)=>u.r-d.r||u.c-d.c).map(u=>v(`\u7B2C ${u.r+1} \u6392\u3001\u7B2C ${u.c+1} \u5217\uFF1A${u.name.zh}`,`Row ${u.r+1}, column ${u.c+1}: ${u.name.en}`)),art:{k:"stars",cols:t,rows:n,sky:s.map(u=>({...u,name:h.includes(u)?u.name:null}))}})},$t(v("\u822A\u7EBF\u8BB0\u5F55","Route record"),a,v("\u4E00\u7AD9\u63A5\u4E00\u7AD9\u5730\u98DE","Fly from stop to stop"))],e),c=(h,u)=>u==="zh"?`${h.name.zh}\uFF08\u7B2C ${h.r+1} \u6392\u3001\u7B2C ${h.c+1} \u5217\uFF09`:`${h.name.en} (row ${h.r+1}, column ${h.c+1})`;return{title:v("\u661F\u9645\u5BFC\u822A","Star Navigation"),lock:v(`\u6309\u822A\u7EBF\u987A\u5E8F\uFF0C\u70B9\u4EAE ${r.length} \u9897\u661F\u3002`,`Tap the ${r.length} stars of the route in order.`),input:{kind:"stars",cols:t,rows:n,sky:s.map(({id:h,c:u,r:d,bright:p})=>({id:h,c:u,r:d,bright:p})),length:r.length},answer:r.map(h=>h.id).join(","),solution:v(r.map(h=>c(h,"zh")).join(" \u2192 "),r.map(h=>c(h,"en")).join(" \u2192 ")),fragments:l,hints:[v("\u63A7\u5236\u53F0\u4E0A\u7684\u661F\u661F\u6CA1\u6709\u540D\u5B57\u3002\u6709\u300C\u822A\u7EBF\u8BB0\u5F55\u300D\u7684\u4EBA\u5FF5\u51FA\u6BCF\u4E00\u7AD9\uFF0C\u6709\u300C\u661F\u56FE\u300D\u7684\u4EBA\u8BF4\u51FA\u90A3\u9897\u661F\u5728\u7B2C\u51E0\u6392\u3001\u7B2C\u51E0\u5217\u3002",'The stars on the console have no names. Whoever has the "Route record" reads each stop; whoever has the "Star chart" says which row and column that star is in.'),v(`\u7B2C 1 \u7AD9\u662F${c(r[0],"zh")}\uFF0C\u7B2C 2 \u7AD9\u662F${c(r[1],"zh")}\u3002`,`Stop 1 is ${c(r[0],"en")}, stop 2 is ${c(r[1],"en")}.`),v(`\u524D 4 \u7AD9\u662F\uFF1A${r.slice(0,4).map(h=>c(h,"zh")).join(" \u2192 ")}\u3002\u6700\u540E\u4E00\u7AD9\uFF1A${o[4].zh}\u3002`,`The first 4 stops: ${r.slice(0,4).map(h=>c(h,"en")).join(" \u2192 ")}. The last one: ${o[4].en.toLowerCase()}.`)]}}var N0=[{id:"O\u2082",zh:"\u6C27\u6C14",en:"oxygen"},{id:"N\u2082",zh:"\u6C2E\u6C14",en:"nitrogen"},{id:"He",zh:"\u6C26\u6C14",en:"helium"},{id:"CO\u2082",zh:"\u4E8C\u6C27\u5316\u78B3",en:"carbon dioxide"},{id:"Ar",zh:"\u6C29\u6C14",en:"argon"},{id:"H\u2082O",zh:"\u6C34\u6C7D",en:"water vapour"}];function k0(i,e){let t=N0.slice(0,Math.max(4,e)),n=i.shuffle(t),s=new Map([[n[0],2+i.int(4)]]),r=[{g:n[0],l:v(`${n[0].id} ${n[0].zh}\uFF1A\u9600\u95E8\u5F00\u5230 ${s.get(n[0])}\u3002`,`${n[0].id} ${n[0].en}: valve at ${s.get(n[0])}.`),eq:[{gas:n[0].id},"=",String(s.get(n[0]))]}];n.slice(1).forEach((h,u)=>{let d=1+i.int(9);s.set(h,d);let p=i.pick(n.slice(0,u+1)),f=s.get(p),g=[{zh:`${h.id} \u548C ${p.id} \u52A0\u8D77\u6765\u662F ${d+f}\u3002`,en:`${h.id} and ${p.id} add up to ${d+f}.`,eq:[{gas:h.id},"+",{gas:p.id},"=",String(d+f)]}];d===2*f&&g.push({zh:`${h.id} \u662F ${p.id} \u7684\u4E24\u500D\u3002`,en:`${h.id} is twice ${p.id}.`,eq:[{gas:h.id},"=","2 \xD7",{gas:p.id}]}),d>f&&g.push({zh:`${h.id} \u6BD4 ${p.id} \u591A ${d-f}\u3002`,en:`${h.id} is ${d-f} more than ${p.id}.`,eq:[{gas:h.id},"=",{gas:p.id},`+ ${d-f}`]}),d<f&&g.push({zh:`${h.id} \u6BD4 ${p.id} \u5C11 ${f-d}\u3002`,en:`${h.id} is ${f-d} less than ${p.id}.`,eq:[{gas:h.id},"=",{gas:p.id},`\u2212 ${f-d}`]});let m=i.pick(g);r.push({g:h,ref:p,l:v(m.zh,m.en),eq:m.eq})});let{fragments:o,at:a}=mt(i,[{title:v("\u8231\u5185\u7A7A\u6C14\u8BB0\u5F55","Cabin air record"),head:v("\u4EBA\u80FD\u547C\u5438\u7684\u6DF7\u5408\u6BD4\u4F8B","The mix people can breathe"),rows:i.shuffle(r),make:h=>({lines:h.map(u=>u.l),art:{k:"gas",rows:h.map(u=>u.eq)}})}],e),l=h=>`${h.id} = ${s.get(h)}`,c=r.at(-1);return{title:v("\u6C27\u6C14\u6DF7\u5408\u9600","Air Mixer"),lock:v("\u628A\u6BCF\u4E2A\u6C14\u7F50\u7684\u9600\u95E8\u5F00\u5230\u6B63\u786E\u7684\u6570\u5B57\u3002","Open every tank to the right number."),input:{kind:"valves",items:t,max:9},answer:t.map(h=>s.get(h)).join(""),solution:v(t.map(l).join("\uFF0C"),t.map(l).join(", ")),fragments:o,hints:[v(`\u53EA\u6709\u4E00\u4E2A\u6C14\u7F50\u76F4\u63A5\u5199\u4E86\u6570\u5B57\uFF0C\u5148\u627E\u5230\u5B83\uFF08\u5728${a(r[0]).zh}\u91CC\uFF09\u3002\u5176\u4ED6\u6C14\u7F50\u90FD\u662F\u8DDF\u522B\u7684\u6C14\u7F50\u6BD4\uFF0C\u4E00\u4E2A\u63A5\u4E00\u4E2A\u7B97\u51FA\u6765\u3002`,`Only one tank has a plain number: find it first (it is in ${a(r[0]).en}). Every other tank is compared with another one, so work them out in a chain.`),v(`${l(n[0])}\u3002\u63A5\u7740\u770B\u201C${r[1].l.zh.replace("\u3002","")}\u201D\uFF0C\u6240\u4EE5 ${l(n[1])}\u3002`,`${l(n[0])}. Next: "${r[1].l.en.replace(".","")}", so ${l(n[1])}.`),v(`\u5DF2\u7ECF\u77E5\u9053\uFF1A${n.slice(0,-1).map(l).join("\uFF0C")}\u3002\u53EA\u5269 ${c.g.id}\uFF1A${c.l.zh}`,`So far: ${n.slice(0,-1).map(l).join(", ")}. Only ${c.g.id} is left: ${c.l.en}`)]}}function U0(i,e){let t=()=>(1+i.int(4))*(i.next()<.5?-1:1),n={x:t(),y:t()},s={x:i.next()<.5,y:i.next()<.5};!s.x&&!s.y&&(s[i.pick(["x","y"])]=!0);let r=s.x?-n.x:n.x,o=s.y?-n.y:n.y,a=1+i.int(12),l=i.pick([-3,-2,2,3]),c=(a+l+11)%12+1,h=R=>R>0?"\u53F3":"\u5DE6",u=R=>R>0?"right":"left",d=R=>R>0?"\u4E0A":"\u4E0B",p=R=>R>0?"up":"down",f={title:v("\u524D\u65B9\u6444\u50CF\u5934","Front camera"),head:v("\u5BF9\u63A5\u53E3\u504F\u5DE6\u8FD8\u662F\u504F\u53F3\uFF1F","Is the port to the left or to the right?"),rows:["x"],make:()=>({lines:[v(`\u5BF9\u63A5\u53E3\u5728\u4E2D\u7EBF${h(n.x)}\u8FB9 ${Math.abs(n.x)} \u683C`,`The port is ${Math.abs(n.x)} squares to the ${u(n.x)} of the centre line`)],art:{k:"camera",axis:"x",v:n.x}})},g={title:v("\u4FA7\u9762\u6444\u50CF\u5934","Side camera"),head:v("\u5BF9\u63A5\u53E3\u504F\u4E0A\u8FD8\u662F\u504F\u4E0B\uFF1F","Is the port too high or too low?"),rows:["y"],make:()=>({lines:[v(`\u5BF9\u63A5\u53E3\u5728\u4E2D\u7EBF${d(n.y)}\u65B9 ${Math.abs(n.y)} \u683C`,`The port is ${Math.abs(n.y)} squares ${n.y>0?"above":"below"} the centre line`)],art:{k:"camera",axis:"y",v:n.y}})},m=$t(v("\u4FA7\u9762\u6444\u50CF\u5934\u68C0\u4FEE\u5355","Side camera service tag"),[{l:s.y?v("\u4FA7\u9762\u6444\u50CF\u5934\u88C5\u53CD\u4E86\uFF1A\u753B\u9762\u91CC\u7684\u4E0A\uFF0C\u5176\u5B9E\u662F\u4E0B\u3002","The side camera is mounted upside down: up in the picture is really down."):v("\u4FA7\u9762\u6444\u50CF\u5934\u6B63\u5E38\uFF0C\u4E0A\u4E0B\u6CA1\u6709\u53CD\u3002","The side camera is fine. Up is up.")}]),y=$t(v("\u524D\u65B9\u6444\u50CF\u5934\u68C0\u4FEE\u5355","Front camera service tag"),[{l:s.x?v("\u524D\u65B9\u6444\u50CF\u5934\u662F\u955C\u50CF\u7684\uFF1A\u753B\u9762\u91CC\u7684\u5DE6\uFF0C\u5176\u5B9E\u662F\u53F3\u3002","The front camera is mirrored: left in the picture is really right."):v("\u524D\u65B9\u6444\u50CF\u5934\u6B63\u5E38\uFF0C\u5DE6\u53F3\u6CA1\u6709\u53CD\u3002","The front camera is fine. Left is left.")}]),M={title:v("\u5BF9\u63A5\u53E3\u7167\u7247","Photo of the port"),head:v("\u7EA2\u8272\u6807\u8BB0\u6307\u7740\u51E0\u70B9\uFF1F","What time does the red mark point to?"),rows:["roll"],make:()=>({lines:[v(`\u7EA2\u8272\u6807\u8BB0\u6307\u7740 ${a} \u70B9`,`The red mark points to ${a} o'clock`)],art:{k:"port",hour:a}})},T=$t(v("\u65CB\u8F6C\u8BB0\u5F55","Rotation log"),[{l:v(`\u7167\u7247\u62CD\u5B8C\u4EE5\u540E\uFF0C\u5BF9\u63A5\u53E3\u53C8${l>0?"\u987A":"\u9006"}\u65F6\u9488\u8F6C\u4E86 ${Math.abs(l)} \u4E2A\u949F\u70B9\u3002\u98DE\u8239\u8981\u8F6C\u5230\u6807\u8BB0\u73B0\u5728\u7684\u4F4D\u7F6E\u3002`,`Since the photo was taken the port has turned ${Math.abs(l)} hours ${l>0?"clockwise":"anticlockwise"}. Turn the ship to where the mark is now.`)}]),w=e===5?[f,g,m,y,M,T]:[f,g,m,M,T,y],{fragments:C}=mt(i,w,e),b=v(`\u5F80${h(r)} ${Math.abs(r)} \u683C`,`${Math.abs(r)} to the ${u(r)}`),x=v(`\u5F80${d(o)} ${Math.abs(o)} \u683C`,`${Math.abs(o)} ${p(o)}`);return{title:v("\u624B\u52A8\u5BF9\u63A5","Manual Docking"),lock:v("\u628A\u98DE\u8239\u79FB\u5411\u5BF9\u63A5\u53E3\uFF0C\u518D\u8F6C\u5230\u7EA2\u8272\u6807\u8BB0\u7684\u65B9\u5411\u3002","Move the ship towards the port, then turn it to match the red mark."),input:{kind:"dock",max:5},answer:`${r},${o},${c}`,solution:v(`${b.zh}\uFF0C${x.zh}\uFF0C\u8F6C\u5230 ${c} \u70B9`,`${b.en}, ${x.en}, turn to ${c} o'clock`),fragments:C,hints:[v("\u8981\u8C03\u4E09\u6837\uFF1A\u5DE6\u53F3\u3001\u4E0A\u4E0B\u3001\u65CB\u8F6C\u3002\u6BCF\u4E00\u6837\u90FD\u6709\u4E00\u5F20\u56FE\u548C\u4E00\u5F20\u8BF4\u660E\uFF0C\u4E24\u5F20\u8981\u5408\u8D77\u6765\u770B\uFF1A\u8BF4\u660E\u4F1A\u544A\u8BC9\u4F60\u56FE\u662F\u4E0D\u662F\u53CD\u7684\u3002","Three things to set: left/right, up/down and turn. Each has one picture and one note. You need both, because the note says whether the picture is right."),v(`\u5DE6\u53F3\uFF1A\u753B\u9762\u91CC\u504F${h(n.x)} ${Math.abs(n.x)} \u683C\uFF0C${s.x?"\u53EF\u662F\u6444\u50CF\u5934\u662F\u955C\u50CF\u7684\uFF0C\u6240\u4EE5\u8981":"\u6444\u50CF\u5934\u6B63\u5E38\uFF0C\u6240\u4EE5\u5C31"}${b.zh}\u3002`,`Left/right: the picture shows ${Math.abs(n.x)} to the ${u(n.x)}${s.x?", but the camera is mirrored":" and the camera is fine"}, so move ${b.en}.`),v(`\u5DE6\u53F3\u662F${b.zh}\uFF0C\u4E0A\u4E0B\u662F${x.zh}\u3002\u65CB\u8F6C\uFF1A\u7167\u7247\u91CC\u6307\u7740 ${a} \u70B9\uFF0C\u4E4B\u540E\u53C8${l>0?"\u987A":"\u9006"}\u65F6\u9488\u8F6C\u4E86 ${Math.abs(l)} \u4E2A\u949F\u70B9\u3002`,`Move ${b.en} and ${x.en}. For the turn: the photo shows ${a} o'clock, and it has turned ${Math.abs(l)} hours ${l>0?"clockwise":"anticlockwise"} since.`)]}}var hh={wave:T0,morse:E0,switches:A0,orbit:P0,stars:D0,air:k0,dock:U0};var Wr=i=>i[0].toUpperCase()+i.slice(1),Qt=i=>`${Math.floor((i%720+720)%720/60)||12}:${String((i%60+60)%60).padStart(2,"0")}`,ba=(i,e,t)=>5*(e+i.int(t-e+1)),O0=[v("\u5927\u5385\u7684\u949F","the hall clock"),v("\u4E66\u623F\u7684\u949F","the study clock"),v("\u53A8\u623F\u7684\u949F","the kitchen clock"),v("\u697C\u68AF\u95F4\u7684\u949F","the stairwell clock")];function F0(i,e){let t=i.sample(O0,3),n=5*i.int(144),s=t.map(()=>ba(i,2,7)*(i.next()<.5?-1:1)),r=[ba(i,2,9)*(i.next()<.5?-1:1),ba(i,2,9)*(i.next()<.5?-1:1)],o=n-s[0],a=o+r[0],l=((a+r[1])%720+720)%720,c=(p,f)=>f?`${Math.abs(p)} \u5206\u949F${p>0?"\u540E":"\u524D"}`:`${Math.abs(p)} minutes ${p>0?"after":"before"}`,h=[{l:v(`\u5973\u4EC6\uFF1A\u201C\u62CD\u5B8C\u7167\u7247\u7684 ${c(r[0],!0)}\uFF0C\u706F\u706D\u4E86\u3002\u201D`,`The maid: "The lights went out ${c(r[0])} the photo was taken."`)},{l:v(`\u53A8\u5E08\uFF1A\u201C\u706F\u706D\u7684 ${c(r[1],!0)}\uFF0C\u6211\u542C\u89C1\u4FDD\u9669\u7BB1\u54CD\u3002\u201D`,`The cook: "I heard the safe ${c(r[1])} the lights went out."`)}],{fragments:u}=mt(i,[En(v("\u73B0\u573A\u7167\u7247","Photo of the scene"),v(`\u7167\u7247\u91CC\u62CD\u5230${t[0].zh}`,`The photo shows ${t[0].en}`),[v(`${t[0].zh}\u663E\u793A ${Qt(n)}`,`${Wr(t[0].en)} shows ${Qt(n)}`)],{k:"clock",m:n}),$t(v("\u949F\u8868\u5320\u7684\u7B14\u8BB0","Clockmaker's notes"),i.shuffle(t.map((p,f)=>({l:v(`${p.zh}${s[f]>0?"\u5FEB":"\u6162"} ${Math.abs(s[f])} \u5206\u949F\u3002`,`${Wr(p.en)} is ${Math.abs(s[f])} minutes ${s[f]>0?"fast":"slow"}.`)})))),$t(v("\u53E3\u4F9B","Statement"),h)],e),d=v(`${t[0].zh}${s[0]>0?"\u5FEB":"\u6162"} ${Math.abs(s[0])} \u5206\u949F\uFF0C\u8981${s[0]>0?"\u51CF\u6389":"\u52A0\u4E0A"}`,`${Wr(t[0].en)} is ${Math.abs(s[0])} minutes ${s[0]>0?"fast, so subtract":"slow, so add"}`);return{title:v("\u505C\u4F4F\u7684\u949F","The Stopped Clock"),lock:v("\u628A\u6307\u9488\u62E8\u5230\u4FDD\u9669\u7BB1\u88AB\u6253\u5F00\u7684\u65F6\u95F4\u3002","Set the hands to the moment the safe was opened."),input:{kind:"clock"},answer:String(l),solution:ln(Qt(l)),fragments:u,hints:[v("\u7167\u7247\u91CC\u7684\u949F\u4E0D\u51C6\u3002\u5148\u7528\u949F\u8868\u5320\u7684\u7B14\u8BB0\u628A\u5B83\u6539\u5BF9\uFF0C\u5F97\u5230\u62CD\u7167\u7684\u771F\u6B63\u65F6\u95F4\uFF0C\u518D\u7167\u5973\u4EC6\u548C\u53A8\u5E08\u7684\u8BDD\u5F80\u524D\u6216\u5F80\u540E\u63A8\u3002","The clock in the photo is wrong. Correct it with the clockmaker's notes to get the real time of the photo, then move back or forward as the maid and the cook say."),v(`\u7167\u7247\u663E\u793A ${Qt(n)}\u3002${d.zh}\uFF0C\u6240\u4EE5\u62CD\u7167\u7684\u771F\u6B63\u65F6\u95F4\u662F ${Qt(o)}\u3002`,`The photo shows ${Qt(n)}. ${d.en}: the photo was really taken at ${Qt(o)}.`),v(`\u706F\u5728 ${Qt(a)} \u706D\u3002\u4FDD\u9669\u7BB1\u54CD\u662F\u5728\u706F\u706D\u7684 ${c(r[1],!0)}\u3002`,`The lights went out at ${Qt(a)}. The safe was heard ${c(r[1])} that.`)]}}var B0=[Te("dinner","\u665A\u5BB4\u7ED3\u675F","Dinner ends"),Te("dark","\u706F\u5149\u7184\u706D","The lights go out"),Te("glass","\u73BB\u7483\u788E\u88C2","Glass breaks"),Te("bell","\u95E8\u94C3\u54CD\u8D77","The doorbell rings"),Te("door","\u540E\u95E8\u6253\u5F00","The back door opens")];function z0(i,e,{items:t=B0,title:n,lock:s}){let r=i.shuffle(t),o,a;do{o=[540+5*i.int(24)],a=[{l:v(`\u300C${r[0].zh}\u300D\u662F\u5728 ${Qt(o[0])}\u3002`,`"${r[0].en}": at ${Qt(o[0])}.`)}];for(let p=1;p<r.length;p++){let f=i.int(p),g=ba(i,1,9)*(i.next()<.5?-1:1);o.push(o[f]+g),a.push({i:p,j:f,gap:g,l:v(`\u300C${r[p].zh}\u300D\u6BD4\u300C${r[f].zh}\u300D${g>0?"\u665A":"\u65E9"} ${Math.abs(g)} \u5206\u949F\u3002`,`"${r[p].en}": ${Math.abs(g)} minutes ${g>0?"after":"before"} "${r[f].en}".`)})}}while(new Set(o).size<o.length);let[l,c]=[r.length-1,a.at(-1).j===0?1:0],h=o[l]-o[c];a.push({l:v(`\u300C${r[l].zh}\u300D\u6BD4\u300C${r[c].zh}\u300D${h>0?"\u665A":"\u65E9"} ${Math.abs(h)} \u5206\u949F\u3002`,`"${r[l].en}": ${Math.abs(h)} minutes ${h>0?"after":"before"} "${r[c].en}".`)});let{fragments:u}=mt(i,[$t(v("\u8BC1\u4EBA\u7684\u8BF4\u6CD5","Witness account"),i.shuffle(a))],e),d=r.map((p,f)=>({...p,m:o[f]})).sort((p,f)=>p.m-f.m);return{title:n||v("\u65F6\u95F4\u7EBF\u767D\u677F","Timeline Board"),lock:s||v("\u628A\u5F53\u665A\u7684\u4E94\u4EF6\u4E8B\u4ECE\u65E9\u5230\u665A\u6392\u597D\u3002","Put the five events of that night in order."),input:{kind:"order",items:i.shuffle(t)},answer:d.map(p=>p.id).join(","),solution:v(d.map(p=>`${p.zh} ${Qt(p.m)}`).join(" \u2192 "),d.map(p=>`${p.en} ${Qt(p.m)}`).join(" \u2192 ")),fragments:u,hints:[v(`\u53EA\u6709\u4E00\u4E2A\u4EBA\u8BF4\u5F97\u51FA\u786E\u5207\u7684\u65F6\u95F4\uFF1A\u300C${r[0].zh}\u300D\u3002\u4ECE\u5B83\u5F00\u59CB\uFF0C\u7528\u201C\u65E9\u51E0\u5206\u949F\u3001\u665A\u51E0\u5206\u949F\u201D\u628A\u5176\u4ED6\u65F6\u95F4\u4E00\u4E2A\u4E00\u4E2A\u7B97\u51FA\u6765\u3002`,`Only one witness knows an exact time: "${r[0].en}". Start there and work out the others from the gaps.`),v(`\u300C${r[0].zh}\u300D\u662F ${Qt(o[0])}\u3002\u300C${r[1].zh}\u300D\u6BD4\u5B83${a[1].gap>0?"\u665A":"\u65E9"} ${Math.abs(a[1].gap)} \u5206\u949F\uFF0C\u6240\u4EE5\u662F ${Qt(o[1])}\u3002`,`"${r[0].en}" is at ${Qt(o[0])}. "${r[1].en}" is ${Math.abs(a[1].gap)} minutes ${a[1].gap>0?"after":"before"} it, so ${Qt(o[1])}.`),v(`\u65F6\u95F4\u662F\uFF1A${r.map((p,f)=>`${p.zh} ${Qt(o[f])}`).join("\u3001")}\u3002\u4ECE\u65E9\u6392\u5230\u665A\u5C31\u884C\u3002`,`The times: ${r.map((p,f)=>`${p.en} ${Qt(o[f])}`).join(", ")}. Now sort them from early to late.`)]}}function $0(i,e){let t=si.slice(0,4),n=p=>p.e+p.zh,s=p=>p.en.toLowerCase(),r=(p,f)=>p.map((g,m)=>g===f?m:-1).filter(g=>g>=0),o=(p,f,g)=>p===0?{test:m=>r(m,f).length===0?g:null,l:v(`\u5982\u679C\u6CA1\u6709${n(f)}\u7EBF\uFF0C\u526A\u7B2C ${g+1} \u6839\u3002`,`If there is no ${s(f)} wire, cut wire ${g+1}.`)}:p===1?{test:m=>r(m,f).length>1?r(m,f).at(-1):null,l:v(`\u5982\u679C${n(f)}\u7EBF\u4E0D\u6B62\u4E00\u6839\uFF0C\u526A\u6700\u540E\u4E00\u6839${f.zh}\u7EBF\u3002`,`If there is more than one ${s(f)} wire, cut the last ${s(f)} one.`)}:p===2?{test:m=>m.at(-1)===f?0:null,l:v(`\u5982\u679C\u6700\u540E\u4E00\u6839\u662F${n(f)}\u7EBF\uFF0C\u526A\u7B2C 1 \u6839\u3002`,`If the last wire is ${s(f)}, cut wire 1.`)}:{test:m=>r(m,f).length===1?r(m,f)[0]:null,l:v(`\u5982\u679C${n(f)}\u7EBF\u521A\u597D\u4E00\u6839\uFF0C\u5C31\u526A\u5B83\u3002`,`If there is exactly one ${s(f)} wire, cut it.`)},a,l,c;do{a=Array.from({length:5},()=>i.pick(t));let p=i.shuffle([0,1,2,3]),f=i.shuffle(t);l=p.map((g,m)=>o(g,f[m],1+i.int(4))),c=l.findIndex(g=>g.test(a)!==null)}while(c<1);let h=l[c].test(a),{fragments:u}=mt(i,[{title:v("\u63A5\u7EBF\u76D2\u5185\u90E8","Inside the junction box"),head:v("\u4ECE\u4E0A\u5230\u4E0B\u4E94\u6839\u7EBF","Five wires, top to bottom"),rows:a.map((p,f)=>({c:p,i:f})),max:2,weight:.1,make:p=>{let f=[...p].sort((g,m)=>g.i-m.i);return{lines:f.map(({c:g,i:m})=>v(`${m+1} \u53F7\u7EBF\uFF1A${n(g)}`,`Wire ${m+1}: ${g.e} ${g.en}`)),art:{k:"wires",items:a.map((g,m)=>f.some(y=>y.i===m)?g.id:null)}}}},$t(v("\u8B66\u62A5\u624B\u518C","Alarm manual"),l.map((p,f)=>({l:v(`\u89C4\u5219 ${f+1}\uFF1A${p.l.zh}`,`Rule ${f+1}: ${p.l.en}`)})),v("\u6309\u89C4\u5219\u7F16\u53F7\u4ECE\u5C0F\u5230\u5927\u68C0\u67E5\uFF0C\u53EA\u505A\u7B2C\u4E00\u6761\u7B26\u5408\u7684\u3002","Check the rules in number order. Apply only the first one that fits."))],e),d=t.map(p=>v(`${p.zh} ${r(a,p).length} \u6839`,`${s(p)} ${r(a,p).length}`));return{title:v("\u9632\u76D7\u8B66\u62A5","Burglar Alarm"),lock:v("\u4E94\u6839\u7EBF\uFF0C\u53EA\u80FD\u526A\u4E00\u6839\u3002\u526A\u9519\u4F1A\u89E6\u53D1\u8B66\u62A5\uFF0C\u6263\u65F6\u95F4\u3002","Five wires, and you may cut only one. The wrong one trips the alarm and costs time."),input:{kind:"choice",look:"wires",options:[0,1,2,3,4].map(p=>({id:String(p+1),zh:`\u526A\u7B2C ${p+1} \u6839`,en:`Cut wire ${p+1}`}))},answer:String(h+1),solution:v(`\u526A\u7B2C ${h+1} \u6839`,`Cut wire ${h+1}`),fragments:u,hints:[v("\u770B\u5F97\u5230\u7EBF\u7684\u4EBA\u5148\u62A5\u6BCF\u79CD\u989C\u8272\u6709\u51E0\u6839\u3001\u6700\u540E\u4E00\u6839\u662F\u4EC0\u4E48\u989C\u8272\u3002\u62FF\u624B\u518C\u7684\u4EBA\u4ECE\u89C4\u5219 1 \u5F00\u59CB\u5BF9\uFF0C\u5BF9\u4E0A\u7B2C\u4E00\u6761\u5C31\u505C\u3002","Whoever sees the wires says how many there are of each colour, and the colour of the last one. Then check from rule 1 on and stop at the first rule that fits."),v(`${d.map(p=>p.zh).join("\u3001")}\uFF1B\u6700\u540E\u4E00\u6839\u662F${a[4].zh}\u3002\u89C4\u5219 1 \u4E0D\u7B26\u5408\uFF0C\u7EE7\u7EED\u5F80\u4E0B\u770B\u3002`,`${d.map(p=>p.en).join(", ")}; the last one is ${s(a[4])}. Rule 1 does not fit, so go on.`),v(`\u7B2C\u4E00\u6761\u7B26\u5408\u7684\u662F\u89C4\u5219 ${c+1}\uFF1A${l[c].l.zh}`,`The first rule that fits is rule ${c+1}: ${l[c].l.en}`)]}}function H0(i,e,{people:t,traits:n,title:s,lock:r}){let o,a,l=null;for(;!l;){if(o=t.map(p=>({p,v:n.map(f=>i.int(f.values.length))})),new Set(o.map(p=>p.v.join())).size!==o.length)continue;a=i.pick(o);let d=n.flatMap((p,f)=>p.values.flatMap((g,m)=>m===a.v[f]?[]:[{test:y=>y.v[f]!==m,l:v(`\u90A3\u4E2A\u4EBA\u7684${p.zh}\u4E0D\u662F\u300C${g.zh}\u300D\u3002`,`The culprit's ${p.en} is not "${g.en}".`)}]));l=zi(i,o,d,3),l?.length<3&&(l=null)}let{fragments:c}=mt(i,[{title:v("\u4EBA\u5458\u6863\u6848","Personnel file"),head:null,rows:o,make:d=>({lines:d.map(p=>v(`${p.p.zh}\uFF1A${n.map((f,g)=>`${f.zh} ${f.values[p.v[g]].zh}`).join("\uFF0C")}`,`${p.p.en}: ${n.map((f,g)=>`${f.en} ${f.values[p.v[g]].en}`).join(", ")}`)),art:{k:"files",people:d.map(p=>({name:p.p,facts:n.map((f,g)=>[f,f.values[p.v[g]]])}))}})},$t(v("\u73B0\u573A\u8BC1\u636E","Evidence"),l)],e),h=lh(o,l),u=d=>un(d.map(p=>p.p));return{title:s,lock:r,input:{kind:"choice",options:t},answer:a.p.id,solution:v(a.p.zh,a.p.en),solver:{records:o,clues:l},fragments:c,hints:[v("\u62FF\u8BC1\u636E\u7684\u4EBA\u5FF5\u4E00\u6761\uFF0C\u62FF\u6863\u6848\u7684\u4EBA\u5C31\u5212\u6389\u4E0D\u7B26\u5408\u7684\u4EBA\u3002\u6BCF\u6761\u8BC1\u636E\u90FD\u5FF5\u5B8C\uFF0C\u53EA\u4F1A\u5269\u4E0B\u4E00\u4E2A\u3002","Read one piece of evidence at a time; whoever holds files crosses out everyone who does not fit. In the end one person remains."),v(`\u201C${l[0].l.zh}\u201D\u8FD9\u6837\u5C31\u53EA\u5269\uFF1A${u(h[0]).zh}\u3002`,`"${l[0].l.en}" That leaves: ${u(h[0]).en}.`),v(`\u5FF5\u5230\u5012\u6570\u7B2C\u4E8C\u6761\uFF0C\u8FD8\u5269\uFF1A${u(h.at(-2)).zh}\u3002\u6700\u540E\u4E00\u6761\u8BC1\u636E\uFF1A${l.at(-1).l.zh}`,`Before the last piece of evidence these are left: ${u(h.at(-2)).en}. The last one says: ${l.at(-1).l.en}`)]}}var hs=[{id:"hat",values:[["\u6CA1\u6234\u5E3D\u5B50","was bareheaded"],["\u6234\u7740\u793C\u5E3D","wore a brimmed hat"],["\u6234\u7740\u6BDB\u7EBF\u5E3D","wore a knitted cap"]]},{id:"eyes",values:[["\u6CA1\u6234\u773C\u955C","had no glasses"],["\u6234\u5706\u6846\u773C\u955C","wore round glasses"],["\u6234\u65B9\u6846\u773C\u955C","wore square glasses"]]},{id:"beard",values:[["\u6CA1\u6709\u80E1\u5B50","was clean-shaven"],["\u7559\u7740\u5C0F\u80E1\u5B50","had a moustache"],["\u6EE1\u8138\u5927\u80E1\u5B50","had a full beard"]]},{id:"neck",values:[["\u7CFB\u7740\u9886\u5E26","wore a tie"],["\u6253\u7740\u9886\u7ED3","wore a bow tie"],["\u56F4\u7740\u56F4\u5DFE","wore a scarf"]]}];function G0(i,e,{title:t,lock:n}){let s,r,o=null;for(;!o;){if(s=Array.from({length:6},(d,p)=>({id:String(p+1),v:hs.map(f=>i.int(f.values.length))})),new Set(s.map(d=>d.v.join())).size!==6)continue;r=i.pick(s);let u=hs.map((d,p)=>({test:f=>f.v[p]===r.v[p],l:v(`\u201C\u90A3\u4E2A\u4EBA${d.values[r.v[p]][0]}\u3002\u201D`,`"The person ${d.values[r.v[p]][1]}."`)}));o=zi(i,s,u,2)}let{fragments:a}=mt(i,[{title:v("\u7167\u7247\u677F","Photo board"),head:null,rows:s,make:u=>({lines:u.map(d=>v(`${d.id} \u53F7\uFF1A${d.v.map((p,f)=>hs[f].values[p][0]).join("\uFF0C")}`,`Number ${d.id}: ${d.v.map((p,f)=>hs[f].values[p][1]).join(", ")}`)),art:{k:"faces",faces:u}})},$t(v("\u76EE\u51FB\u8005","Eyewitness"),o)],e),l=lh(s,o),c=u=>u.map(d=>`${d.id} \u53F7`).join("\u3001"),h=u=>u.map(d=>`number ${d.id}`).join(", ");return{title:t||v("\u8BA4\u4EBA\u5899","The Line-up"),lock:n||v("\u53E3\u4F9B\u8BF4\u7684\u662F\u51E0\u53F7\uFF1F","Which number do the witnesses describe?"),input:{kind:"choice",look:"numbers",options:s.map(u=>({id:u.id,zh:`${u.id} \u53F7`,en:`Number ${u.id}`}))},answer:r.id,solution:v(`${r.id} \u53F7`,`Number ${r.id}`),solver:{records:s.map(u=>({...u,p:u})),clues:o},fragments:a,hints:[v("\u4E00\u6761\u4E00\u6761\u5FF5\u53E3\u4F9B\uFF0C\u62FF\u7167\u7247\u7684\u4EBA\u5212\u6389\u4E0D\u7B26\u5408\u7684\u53F7\u7801\u3002\u53EA\u8981\u770B\u56DB\u6837\uFF1A\u5E3D\u5B50\u3001\u773C\u955C\u3001\u80E1\u5B50\u3001\u8116\u5B50\u3002","Read the statements one by one while whoever has the photos crosses out numbers. Only four things matter: hat, glasses, beard and neck."),v(`${o[0].l.zh}\u7B26\u5408\u7684\u53EA\u6709\uFF1A${c(l[0])}\u3002`,`${o[0].l.en} Only these fit: ${h(l[0])}.`),v(`\u5269\u4E0B ${c(l.at(-2))}\u3002\u770B\u6700\u540E\u4E00\u6761\u53E3\u4F9B\uFF1A${o.at(-1).l.zh}`,`Left: ${h(l.at(-2))}. Check the last statement: ${o.at(-1).l.en}`)]}}var Xd=[v("\u9762\u5305\u5E97","the bakery"),v("\u94F6\u884C","the bank"),v("\u5267\u9662","the theatre"),v("\u8F66\u7AD9","the station"),v("\u836F\u623F","the chemist"),v("\u82B1\u5E97","the florist"),v("\u65C5\u9986","the hotel"),v("\u6559\u5802","the church"),v("\u90AE\u5C40","the post office"),v("\u5496\u5561\u9986","the caf\xE9"),v("\u88C1\u7F1D\u5E97","the tailor")],Sa=[{dr:-1,dc:0,zh:"\u5317",en:"north"},{dr:0,dc:1,zh:"\u4E1C",en:"east"},{dr:1,dc:0,zh:"\u5357",en:"south"},{dr:0,dc:-1,zh:"\u897F",en:"west"}];function V0(i,e){let n,s,r,o;for(;;){let d=i.sample([...Array(25).keys()],Xd.length+1).map(f=>({r:Math.floor(f/5),c:f%5}));n=Xd.map((f,g)=>({name:f,...d[g]})),s={...d.at(-1),dir:i.int(4)};let p=s;r=[s],o=[];for(let f=0;f<4;f++){let g=f?i.pick([1,3]):0,m=(p.dir+g)%4,{dr:y,dc:M}=Sa[m],T=[1,2,3].filter(R=>p.r+y*R>=0&&p.r+y*R<5&&p.c+M*R>=0&&p.c+M*R<5);if(!T.length)break;let w=i.pick(T);p={r:p.r+y*w,c:p.c+M*w,dir:m};let C=n.find(R=>R.r===p.r&&R.c===p.c),b=C&&f<3&&i.next()<.8?v(`\u4E00\u76F4\u8D70\u5230${C.name.zh}`,`go on to ${C.name.en}`):v(`\u76F4\u8D70 ${w} \u4E2A\u8DEF\u53E3`,`go straight for ${w} ${w>1?"crossings":"crossing"}`),x=g===0?null:g===1?v("\u53F3\u8F6C","turn right"):v("\u5DE6\u8F6C","turn left");o.push({shop:b.zh.startsWith("\u4E00\u76F4"),l:v(`\u7B2C ${f+1} \u6BB5\uFF1A${x?`${x.zh}\uFF0C`:""}${b.zh}\u3002`,`Part ${f+1}: ${x?`${x.en}, then `:""}${b.en}.`)}),r.push(p)}if(o.length===4&&o.some(f=>f.shop)&&new Set(r.map(f=>`${f.r},${f.c}`)).size===5)break}let a=[[0,2],[3,4]],{fragments:l}=mt(i,[{title:v("\u8857\u533A\u5730\u56FE","Street map"),head:v("\u7BAD\u5934\u662F\u5C0F\u5077\u79BB\u5F00\u7684\u5730\u65B9\u548C\u9762\u5BF9\u7684\u65B9\u5411\u3002\u4E0A\u65B9\u662F\u5317","The arrow is where the thief left from, and which way they faced. North is up"),rows:a,weight:.4,make:d=>{let p=m=>d.some(([y,M])=>m>=y&&m<=M),f=n.filter(m=>p(m.r)).sort((m,y)=>m.r-y.r||m.c-y.c),g=p(s.r)?s:null;return{lines:[g?v(`\u8D77\u70B9\u5728 ${"ABCDE"[g.r]}${g.c+1}\uFF0C\u9762\u5411${Sa[g.dir].zh}`,`Start at ${"ABCDE"[g.r]}${g.c+1}, facing ${Sa[g.dir].en}`):v("\u8D77\u70B9\u4E0D\u5728\u8FD9\u4E00\u534A\u5730\u56FE\u4E0A","The start is on the other half"),...f.map(m=>v(`${m.name.zh}\u5728 ${"ABCDE"[m.r]}${m.c+1}`,`${Wr(m.name.en)}: ${"ABCDE"[m.r]}${m.c+1}`))],art:{k:"streets",size:5,marks:f,start:g,rows:[Math.min(...d.map(m=>m[0])),Math.max(...d.map(m=>m[1]))]}}}},$t(v("\u8DDF\u8E2A\u8BB0\u5F55","Tail report"),o,v("\u5C0F\u5077\u8D70\u8FC7\u7684\u8DEF\uFF0C\u4E00\u6BB5\u63A5\u4E00\u6BB5","The way the thief went, part by part"))],e),c=d=>{let p=n.find(g=>g.r===d.r&&g.c===d.c),f="ABCDE"[d.r]+(d.c+1);return v(p?`${f}\uFF08${p.name.zh}\uFF09`:f,p?`${f} (${p.name.en})`:f)},h=d=>Sa[d.dir],u=o[3].l;return{title:v("\u8857\u533A\u8FFD\u8E2A","The Chase"),lock:v("\u5C0F\u5077\u6700\u540E\u505C\u5728\u54EA\u4E2A\u8DEF\u53E3\uFF1F\u5728\u5730\u56FE\u4E0A\u70B9\u51FA\u6765\u3002","At which crossing did the thief stop? Tap it on the map."),input:{kind:"map",size:5},answer:`${r[4].r},${r[4].c}`,solution:v(`\u70B9 ${c(r[4]).zh}`,`Tap ${c(r[4]).en}`),fragments:l,hints:[v("\u6709\u5730\u56FE\u7684\u4EBA\u628A\u624B\u6307\u653E\u5728\u7BAD\u5934\u4E0A\uFF0C\u6709\u8BB0\u5F55\u7684\u4EBA\u4E00\u6BB5\u4E00\u6BB5\u5FF5\u3002\u5DE6\u8F6C\u3001\u53F3\u8F6C\u8981\u4ECE\u5C0F\u5077\u9762\u5BF9\u7684\u65B9\u5411\u770B\uFF0C\u4E0D\u662F\u4ECE\u4F60\u770B\u5730\u56FE\u7684\u65B9\u5411\u3002","Whoever has the map: put a finger on the arrow while the others read out each part. Left and right are from the way the thief is facing, not from the way you hold the map."),v(`\u8D77\u70B9\u662F ${c(s).zh}\uFF0C\u9762\u5411${h(s).zh}\u3002\u7B2C 1 \u6BB5\u4E4B\u540E\u5728 ${c(r[1]).zh}\uFF0C\u7B2C 2 \u6BB5\u4E4B\u540E\u5728 ${c(r[2]).zh}\uFF0C\u9762\u5411${h(r[2]).zh}\u3002`,`Start at ${c(s).en}, facing ${h(s).en}. After part 1: ${c(r[1]).en}. After part 2: ${c(r[2]).en}, facing ${h(r[2]).en}.`),v(`\u7B2C 3 \u6BB5\u4E4B\u540E\u5728 ${c(r[3]).zh}\uFF0C\u9762\u5411${h(r[3]).zh}\u3002\u53EA\u5269${u.zh}`,`After part 3: ${c(r[3]).en}, facing ${h(r[3]).en}. One part left. ${u.en}`)]}}var W0=[Te("zhou","\u8001\u5468","Zhou"),Te("ya","\u5C0F\u96C5","Ya"),Te("ming","\u963F\u660E","Ming"),Te("chen","\u9648\u533B\u751F","Dr. Chen"),Te("he","\u4F55\u5F8B\u5E08","Mr. He"),Te("lan","\u5170\u59D0","Lan"),Te("bo","\u4F2F\u6069","Byrne")],X0=[v("\u9910\u5385","the dining room"),v("\u9152\u5427","the bar"),v("\u82B1\u56ED","the garden"),v("\u56FE\u4E66\u5BA4","the library"),v("\u53F0\u7403\u5BA4","the billiard room")];function q0(i,e,{people:t=W0,title:n,lock:s}){let r=i.sample(t,5),o=i.sample(X0,3),a=[v("9 \u70B9","nine"),v("10 \u70B9","ten")],l=r.map(()=>a.map(()=>i.int(3))),c=i.int(5),h=i.int(2),u=l.map(b=>[...b]);u[c][h]=(l[c][h]+1+i.int(2))%3;let d=(b,x)=>r.filter((R,D)=>l[D][b]===x),p=r.map((b,x)=>({who:b,l:v(`${b.zh}\uFF1A\u201C9 \u70B9\u6211\u5728${o[u[x][0]].zh}\uFF0C10 \u70B9\u6211\u5728${o[u[x][1]].zh}\u3002\u201D`,`${b.en}: "At nine I was in ${o[u[x][0]].en}, at ten in ${o[u[x][1]].en}."`)})),f=i.shuffle(a.flatMap((b,x)=>o.map((R,D)=>({h:x,p:D,who:d(x,D)})))),g=b=>v(`${a[b.h].zh}\uFF0C${o[b.p].zh}`,`${Wr(o[b.p].en.slice(4))} at ${a[b.h].en}`),{fragments:m,at:y}=mt(i,[$t(v("\u53E3\u4F9B","Statements"),p,v("\u4ED6\u4EEC\u81EA\u5DF1\u8BF4\u7684","In their own words")),{title:v("\u670D\u52A1\u751F\u7684\u8BB0\u5F55","Waiter's log"),head:v("\u90A3\u4E2A\u65F6\u95F4\u771F\u6B63\u5728\u573A\u7684\u4EBA","Who was really there at that time"),rows:f,make:b=>({lines:b.map(x=>v(`${g(x).zh}\uFF1A${un(x.who).zh||"\u6CA1\u6709\u4EBA"}`,`${g(x).en}: ${un(x.who).en||"nobody"}`)),art:{k:"cards",look:"receipt",rows:b.map(x=>({top:g(x),items:x.who}))}})}],e),M=r.filter((b,x)=>x!==c),T=[r[c],M[0]],w=f.find(b=>b.h===h&&b.p===u[c][h]),C=i.shuffle(T);return{title:n||v("\u8C01\u5728\u8BF4\u8C0E","Who Is Lying?"),lock:s||v("\u4E94\u4E2A\u4EBA\u91CC\u6709\u4E00\u4E2A\u8BF4\u4E86\u8C0E\u3002\u662F\u8C01\uFF1F","One of the five is lying. Who?"),input:{kind:"choice",options:i.shuffle(r)},answer:r[c].id,solution:v(r[c].zh,r[c].en),fragments:m,hints:[v("\u4E00\u4E2A\u4EBA\u4E00\u4E2A\u4EBA\u5BF9\uFF1A\u4ED6\u8BF4\u81EA\u5DF1 9 \u70B9\u5728\u54EA\u91CC\uFF0C\u5C31\u53BB\u67E5\u90A3\u4E2A\u5730\u65B9 9 \u70B9\u7684\u8BB0\u5F55\u6709\u6CA1\u6709\u4ED6\u7684\u540D\u5B57\u300210 \u70B9\u4E5F\u4E00\u6837\u3002\u540D\u5B57\u4E0D\u5728\uFF0C\u5C31\u662F\u8BF4\u8C0E\u3002","Check one person at a time. They say where they were at nine: is their name in the log for that place at nine? Same for ten. If the name is missing, they lied."),v(`${un(M.slice(1)).zh}\u7684\u4E24\u53E5\u8BDD\u90FD\u5BF9\u5F97\u4E0A\uFF0C\u53EF\u4EE5\u6392\u9664\u3002`,`Everything ${un(M.slice(1)).en} said checks out. Rule them out.`),v(`\u5269\u4E0B${un(C).zh}\u3002\u53BB\u67E5${y(w).zh}\u91CC\u201C${g(w).zh}\u201D\u90A3\u4E00\u683C\uFF0C\u770B\u5C11\u4E86\u8C01\u3002`,`Left: ${un(C).en}. Look at "${g(w).en}" in ${y(w).en} and see who is missing.`)]}}var uh={clock:F0,timeline:z0,wires:$0,culprit:H0,lineup:G0,streets:V0,alibi:q0};var Xr={white:v("\u767D\u8272","white"),black:v("\u9ED1\u8272","black"),rust:v("\u7EA2\u8910\u8272","red-brown"),gold:v("\u91D1\u9EC4\u8272","golden yellow"),lead:v("\u94C5\u7070\u8272","lead grey"),green:v("\u6D45\u7EFF\u8272","light green"),dark:v("\u58A8\u7EFF\u8272","greenish black"),blue:v("\u6D45\u84DD\u8272","light blue")},qr={metal:v("\u50CF\u91D1\u5C5E","metallic"),glass:v("\u50CF\u73BB\u7483","glassy"),dull:v("\u6CA1\u6709\u5149\u6CFD","dull")},Zd=[{...Te("quartz","\u77F3\u82F1","Quartz"),hard:7,streak:"white",shine:"glass",magnet:!1,color:"#e6e4ee"},{...Te("pyrite","\u9EC4\u94C1\u77FF","Pyrite"),hard:6.5,streak:"dark",shine:"metal",magnet:!1,color:"#d8b75a"},{...Te("magnetite","\u78C1\u94C1\u77FF","Magnetite"),hard:6,streak:"black",shine:"metal",magnet:!0,color:"#3b3d44"},{...Te("hematite","\u8D64\u94C1\u77FF","Hematite"),hard:5.5,streak:"rust",shine:"metal",magnet:!1,color:"#7d3b34"},{...Te("gold","\u81EA\u7136\u91D1","Native gold"),hard:2.5,streak:"gold",shine:"metal",magnet:!1,color:"#f2c230"},{...Te("galena","\u65B9\u94C5\u77FF","Galena"),hard:2.5,streak:"lead",shine:"metal",magnet:!1,color:"#8f98a6"},{...Te("malachite","\u5B54\u96C0\u77F3","Malachite"),hard:4,streak:"green",shine:"dull",magnet:!1,color:"#2f9c6a"},{...Te("azurite","\u84DD\u94DC\u77FF","Azurite"),hard:3.5,streak:"blue",shine:"glass",magnet:!1,color:"#3461c4"},{...Te("fluorite","\u8424\u77F3","Fluorite"),hard:4,streak:"white",shine:"glass",magnet:!1,color:"#9a6fd0"},{...Te("calcite","\u65B9\u89E3\u77F3","Calcite"),hard:3,streak:"white",shine:"glass",magnet:!1,color:"#f0dcc0"},{...Te("talc","\u6ED1\u77F3","Talc"),hard:1,streak:"white",shine:"dull",magnet:!1,color:"#cfd8cb"}],Ta=i=>i[0].toUpperCase()+i.slice(1),us=v("\u5438\u5F97\u4F4F\u78C1\u94C1","a magnet sticks"),ds=v("\u5438\u4E0D\u4F4F\u78C1\u94C1","a magnet does not stick");function Jd(i,e){let t=i.sample(Zd,8),n=[];for(let h of i.shuffle(t)){if(n.length===3)break;let u=Math.ceil(h.hard)-1,d=Math.floor(h.hard)+1,p=[{k:"streak",v:h.streak,test:g=>g.streak===h.streak,l:v(`\u6761\u75D5\u662F${Xr[h.streak].zh}`,`the streak is ${Xr[h.streak].en}`)},{k:"hard",v:[u,d],test:g=>g.hard>u&&g.hard<d,l:v(`\u786C\u5EA6\u5728 ${u} \u548C ${d} \u4E4B\u95F4`,`the hardness is between ${u} and ${d}`)},{k:"shine",v:h.shine,test:g=>g.shine===h.shine,l:v(h.shine==="dull"?"\u8868\u9762\u6CA1\u6709\u5149\u6CFD":`\u8868\u9762${qr[h.shine].zh}`,`the surface is ${qr[h.shine].en}`)},{k:"magnet",v:h.magnet,test:g=>g.magnet===h.magnet,l:h.magnet?us:ds}],f=zi(i,t,p,2);f&&n.push({id:"ABC"[n.length],m:h,tests:f})}if(n.length<3)return Jd(i,e);let{fragments:s,at:r}=mt(i,[{title:v("\u5316\u9A8C\u7ED3\u679C","Lab results"),head:v("\u6761\u75D5\uFF1A\u628A\u77FF\u77F3\u5728\u767D\u74F7\u677F\u4E0A\u5212\u4E00\u4E0B\u7559\u4E0B\u7684\u989C\u8272","Streak: the colour it leaves when rubbed on white porcelain"),rows:n,make:h=>({lines:h.map(u=>v(`\u6837\u672C ${u.id}\uFF1A${u.tests.map(d=>d.l.zh).join("\uFF0C")}`,`Sample ${u.id}: ${u.tests.map(d=>d.l.en).join(", ")}`)),art:{k:"samples",rows:h.map(u=>({id:u.id,tests:u.tests.map(({k:d,v:p,l:f})=>({k:d,v:p,l:f}))}))}})},{title:v("\u77FF\u7269\u56FE\u9274","Mineral guide"),head:v("\u786C\u5EA6 1 \u6700\u8F6F\uFF0C10 \u6700\u786C","Hardness 1 is softest, 10 is hardest"),rows:t,make:h=>({lines:h.map(u=>v(`${u.zh}\uFF1A\u786C\u5EA6 ${u.hard}\uFF0C\u6761\u75D5${Xr[u.streak].zh}\uFF0C${qr[u.shine].zh}\uFF0C${u.magnet?us.zh:ds.zh}`,`${u.en}: hardness ${u.hard}, streak ${Xr[u.streak].en}, ${qr[u.shine].en}, ${u.magnet?us.en:ds.en}`)),art:{k:"minerals",rows:h.map(u=>({...u,streak:{id:u.streak,...Xr[u.streak]},shine:qr[u.shine],pull:u.magnet?us:ds}))}})}],e),[o,a,l]=n,c=(h,u)=>u?h.tests.map(d=>d.l.zh).join("\uFF0C"):h.tests.map(d=>d.l.en).join(", ");return{title:v("\u77FF\u77F3\u5316\u9A8C\u53F0","Assay Bench"),lock:v("\u6837\u672C A\u3001B\u3001C \u5404\u662F\u4EC0\u4E48\u77FF\u77F3\uFF1F","Which minerals are samples A, B and C?"),input:{kind:"pick",rows:n.map(h=>v(`\u6837\u672C ${h.id}`,`Sample ${h.id}`)),options:t.map(({id:h,zh:u,en:d,color:p})=>({id:h,zh:u,en:d,color:p}))},answer:n.map(h=>h.m.id).join(","),solution:v(n.map(h=>`${h.id} = ${h.m.zh}`).join("\uFF0C"),n.map(h=>`${h.id} = ${h.m.en}`).join(", ")),fragments:s,hints:[v("\u300C\u5316\u9A8C\u7ED3\u679C\u300D\u5199\u7740\u6BCF\u4E2A\u6837\u672C\u7684\u7279\u70B9\uFF0C\u300C\u77FF\u7269\u56FE\u9274\u300D\u5199\u7740\u6BCF\u79CD\u77FF\u77F3\u7684\u7279\u70B9\u3002\u4E00\u4E2A\u6837\u672C\u4E00\u4E2A\u6837\u672C\u5BF9\uFF0C\u51E0\u6837\u7279\u70B9\u90FD\u8981\u7B26\u5408\u624D\u7B97\u3002",'The "Lab results" describe each sample, the "Mineral guide" describes each mineral. Match them one sample at a time. Every property has to fit.'),v(`\u6837\u672C A\uFF1A${c(o,!0)}\u3002\u56FE\u9274\u91CC\u53EA\u6709${o.m.zh}\u90FD\u7B26\u5408\uFF08\u5728${r(o.m).zh}\uFF09\u3002`,`Sample A: ${c(o)}. Only ${o.m.en} fits all of it (${r(o.m).en}).`),v(`A \u662F${o.m.zh}\uFF0CB \u662F${a.m.zh}\u3002\u6837\u672C C\uFF1A${c(l,!0)}\u3002\u5B83\u5728${r(l.m).zh}\u91CC\u3002`,`A is ${o.m.en}, B is ${a.m.en}. Sample C: ${c(l)}. It is in ${r(l.m).en}.`)]}}var qd=[Te("coal","\u7164\u5757","coal"),Te("iron","\u94C1\u5757","iron"),Te("copper","\u94DC\u5757","copper"),Te("silver","\u94F6\u5757","silver"),Te("gold","\u91D1\u5757","gold")];function Y0(i,e){let t=i.pick(qd.slice(1,4)),n=qd.filter(f=>f!==t),s,r,o,a;do{s=[1+i.int(3)],r=[{left:n[0],right:[],kg:s[0]}];for(let g=1;g<4;g++){let m=g-1-(g>1?i.int(2):0),y=1+i.int(2),M=i.int(4);s.push(s[m]*y+M),r.push({left:n[g],right:[{ore:n[m],count:y}],kg:M})}let f=i.shuffle(n).map(g=>({ore:g,count:1+i.int(3)}));o=[f.slice(0,2),f.slice(2)],a=f.reduce((g,m)=>g+m.count*s[n.indexOf(m.ore)],0)}while(s.some((f,g)=>g&&f<=s[g-1])||s[3]>15||a<20||a>99);let l=(f,g)=>[...f.right.map(m=>g?`${m.count} \u4E2A${m.ore.zh}`:`${m.count} ${m.ore.en}`),f.kg?g?`${f.kg} \u516C\u65A4\u781D\u7801`:`${f.kg} kg`:null].filter(Boolean).join(" + "),c=(f,g)=>f.map(m=>g?`${m.count} \u4E2A${m.ore.zh}`:`${m.count} ${m.ore.en}`).join(" + "),{fragments:h}=mt(i,[{title:v("\u8FC7\u78C5\u8BB0\u5F55","Weighing record"),head:null,rows:[...o.map((f,g)=>({wagon:g+1,x:f})),...i.shuffle(r).map(f=>({b:f}))],make:f=>({lines:f.map(g=>g.b?v(`\u5929\u5E73\u5E73\u8861\uFF1A1 \u4E2A${g.b.left.zh} = ${l(g.b,!0)}`,`Balanced: 1 ${g.b.left.en} = ${l(g.b)}`):v(`\u7B2C ${g.wagon} \u8282\u77FF\u8F66\uFF1A${c(g.x,!0)}`,`Wagon ${g.wagon}: ${c(g.x)}`)),art:{k:"scales",rows:f.map(g=>g.b?{left:g.b.left.id,right:g.b.right.map(m=>({ore:m.ore.id,count:m.count})),kg:g.b.kg}:{wagon:g.wagon,load:g.x.map(m=>({ore:m.ore.id,count:m.count}))})}})}],e),u=f=>s[n.indexOf(f)],d=f=>f.reduce((g,m)=>g+m.count*u(m.ore),0),p=v(n.map((f,g)=>`${f.zh} ${s[g]}`).join("\u3001"),n.map((f,g)=>`${f.en} ${s[g]}`).join(", "));return{title:v("\u77FF\u8F66\u5730\u78C5","Wagon Scale"),lock:v("\u4E24\u8282\u77FF\u8F66\u7684\u77FF\u77F3\u4E00\u5171\u591A\u5C11\u516C\u65A4\uFF1F\u8F93\u5165 2 \u4F4D\u6570\u3002","How many kilograms of ore are in the two wagons together? Enter 2 digits."),input:{kind:"digits",length:2},answer:String(a),solution:v(`${a} \u516C\u65A4`,`${a} kg`),fragments:h,hints:[v(`\u5148\u4ECE\u53EA\u653E\u7740\u781D\u7801\u7684\u90A3\u53F0\u5929\u5E73\u5F00\u59CB\uFF0C\u5B83\u76F4\u63A5\u544A\u8BC9\u4F60${n[0].zh}\u591A\u91CD\u3002\u518D\u7528\u5B83\u7B97\u51FA\u4E0B\u4E00\u79CD\uFF0C\u4E00\u79CD\u63A5\u4E00\u79CD\u3002\u6700\u540E\u628A\u4E24\u8282\u77FF\u8F66\u7684\u77FF\u77F3\u52A0\u8D77\u6765\u3002`,`Start with the balance that has only a weight on one side: it gives you the weight of ${n[0].en}. Use it for the next ore, and so on. Then add up both wagons.`),v(`${n[0].zh} = ${s[0]} \u516C\u65A4\u3002${n[1].zh} = ${l(r[1],!0)} = ${s[1]} \u516C\u65A4\u3002`,`${Ta(n[0].en)} = ${s[0]} kg. ${Ta(n[1].en)} = ${l(r[1])} = ${s[1]} kg.`),v(`\u6BCF\u79CD\u7684\u91CD\u91CF\uFF1A${p.zh}\u3002\u7B2C 1 \u8282\u77FF\u8F66\u662F ${d(o[0])} \u516C\u65A4\uFF0C\u7B2C 2 \u8282\u662F ${c(o[1],!0)}\u3002`,`The weights: ${p.en}. Wagon 1 is ${d(o[0])} kg; wagon 2 holds ${c(o[1])}.`)]}}var Yd=[Te("soil","\u8868\u571F","topsoil"),Te("sand","\u7802\u5CA9","sandstone"),Te("shale","\u9875\u5CA9","shale"),Te("lime","\u77F3\u7070\u5CA9","limestone"),Te("coal","\u7164\u5C42","coal"),Te("basalt","\u7384\u6B66\u5CA9","basalt"),Te("granite","\u82B1\u5C97\u5CA9","granite")],Z0=[v("\u94F6\u77FF\u8109","silver vein"),v("\u91D1\u77FF\u8109","gold vein"),v("\u84DD\u94DC\u77FF","azurite pocket"),v("\u6C34\u6676\u6D1E","crystal cave")];function J0(i,e){let t=[Yd[0],...i.sample(Yd.slice(1),5)],n=t.map(()=>3+i.int(12)),s=3+i.int(2),r=1+i.int(n[s]-1),o=n.slice(0,s).reduce((u,d)=>u+d,0),a=i.pick(Z0),l=i.shuffle(t.map((u,d)=>({rock:u,m:n[d]}))),{fragments:c}=mt(i,[En(v("\u5CA9\u82AF\u7167\u7247","Drill core photo"),v("\u5730\u5C42\u4ECE\u4E0A\u5230\u4E0B\uFF0C\u6CA1\u6709\u7167\u6BD4\u4F8B\u753B","Rock layers from top to bottom, not to scale"),[v(t.map(u=>u.zh).join(" \u2192 "),t.map(u=>u.en).join(" \u2192 "))],{k:"strata",layers:t.map(({id:u,zh:d,en:p})=>({id:u,zh:d,en:p}))}),{title:v("\u539A\u5EA6\u8868","Thickness table"),head:v("\u6BCF\u4E00\u5C42\u6709\u591A\u539A\uFF08\u7C73\uFF09","How thick each layer is (metres)"),rows:l,make:u=>({lines:u.map(d=>v(`${d.rock.zh}\uFF1A${d.m} \u7C73`,`${d.rock.en}: ${d.m} m`)),art:{k:"layers",rows:u.map(d=>({id:d.rock.id,zh:d.rock.zh,en:d.rock.en,m:d.m}))}})},En(v("\u52D8\u63A2\u5458\u7684\u7B14\u8BB0","Prospector's note"),null,[v(`${a.zh}\u5728${t[s].zh}\u91CC\u9762\uFF1A\u94BB\u5230\u8FD9\u4E00\u5C42\u7684\u9876\u90E8\u4EE5\u540E\uFF0C\u518D\u5F80\u4E0B ${r} \u7C73\u3002`,`The ${a.en} is inside the ${t[s].en}: drill to the top of that layer, then ${r} m further.`)])],e),h=t.slice(0,s);return{title:v("\u6DF1\u4E95\u94BB\u673A","Core Drill"),lock:v(`\u628A\u94BB\u5934\u964D\u5230${a.zh}\u7684\u6DF1\u5EA6\u3002`,`Lower the drill to the depth of the ${a.en}.`),input:{kind:"drill",max:99},answer:String(o+r),solution:v(`${o+r} \u7C73`,`${o+r} m`),fragments:c,hints:[v(`\u8981\u627E\u7684\u662F${t[s].zh}\u3002\u5148\u770B\u300C\u5CA9\u82AF\u7167\u7247\u300D\uFF0C\u5B83\u4E0A\u9762\u6709\u54EA\u51E0\u5C42\uFF1B\u518D\u67E5\u300C\u539A\u5EA6\u8868\u300D\uFF0C\u628A\u90A3\u51E0\u5C42\u7684\u539A\u5EA6\u52A0\u8D77\u6765\uFF0C\u6700\u540E\u52A0\u4E0A\u7B14\u8BB0\u91CC\u591A\u94BB\u7684\u7C73\u6570\u3002\u4E0B\u9762\u7684\u5C42\u4E0D\u7528\u7BA1\u3002`,`You are looking for the ${t[s].en}. The "Drill core photo" shows which layers lie above it; add up their thickness from the table, then add the extra metres from the note. Ignore the layers below.`),v(`${t[s].zh}\u4E0A\u9762\u6709 ${s} \u5C42\uFF1A${h.map(u=>u.zh).join("\u3001")}\u3002\u524D\u4E24\u5C42\u662F ${n[0]} + ${n[1]} = ${n[0]+n[1]} \u7C73\u3002`,`There are ${s} layers above the ${t[s].en}: ${h.map(u=>u.en).join(", ")}. The first two are ${n[0]} + ${n[1]} = ${n[0]+n[1]} m.`),v(`\u4E0A\u9762\u51E0\u5C42\u4E00\u5171 ${n.slice(0,s).join(" + ")} = ${o} \u7C73\u3002\u518D\u52A0\u4E0A\u7B14\u8BB0\u91CC\u7684 ${r} \u7C73\u3002`,`The layers above add up to ${n.slice(0,s).join(" + ")} = ${o} m. Add the ${r} m from the note.`)]}}function K0(i,e){let t=i.pick(Zd.filter(T=>["pyrite","magnetite","hematite","galena","gold"].includes(T.id))),n=100+10*i.int(60),s=4+i.int(20),r=i.next()<.5,o=[{l:v(`\u8D27\u7269\uFF1A${t.zh}`,`Cargo: ${t.en}`),tag:v("\u8D27\u7269","Cargo"),v:v(t.zh,t.en),id:t.id},{l:v(`\u78C1\u94C1\u6D4B\u8BD5\uFF1A${t.magnet?us.zh:ds.zh}`,`Magnet test: ${t.magnet?us.en:ds.en}`),tag:v("\u78C1\u94C1\u6D4B\u8BD5","Magnet test"),v:t.magnet?us:ds},{l:v(`\u91CD\u91CF\uFF1A${n} \u516C\u65A4`,`Weight: ${n} kg`),tag:v("\u91CD\u91CF","Weight"),v:v(`${n} \u516C\u65A4`,`${n} kg`)},{l:v(`\u6700\u5927\u7684\u77F3\u5757\uFF1A${s} \u5398\u7C73`,`Largest lump: ${s} cm`),tag:v("\u6700\u5927\u7684\u77F3\u5757","Largest lump"),v:v(`${s} \u5398\u7C73`,`${s} cm`)},{l:v(`\u6E7F\u5EA6\uFF1A${r?"\u6E7F\u7684":"\u5E72\u7684"}`,`Moisture: ${r?"wet":"dry"}`),tag:v("\u6E7F\u5EA6","Moisture"),v:r?v("\u6E7F\u7684","wet"):v("\u5E72\u7684","dry")}],a=(T,w)=>T+(i.next()<.5?-1:1)*w*(1+i.int(4))+(w>1?5:.5),l=a(n,10),c=Math.max(2.5,a(s,1)),h=i.shuffle([{ok:t.magnet,l:v("\u5438\u5F97\u4F4F\u78C1\u94C1","a magnet sticks to the ore"),why:o[1]},{ok:n>l,l:v(`\u8D85\u8FC7 ${l} \u516C\u65A4`,`the load is over ${l} kg`),why:o[2]},{ok:s>c,l:v(`\u77F3\u5757\u5927\u8FC7 ${c} \u5398\u7C73`,`the lumps are bigger than ${c} cm`),why:o[3]},{ok:r,l:v("\u77FF\u77F3\u662F\u6E7F\u7684","the ore is wet"),why:o[4]}]).map(T=>({...T,left:i.next()<.5})),u=i.int(4),d=h.map(T=>T.ok===T.left),p=d.map((T,w)=>w===u?!T:T),f=T=>T?"\u5DE6":"\u53F3",g=T=>T?"left":"right",m=[...h.map((T,w)=>({l:v(`${w+1} \u53F7\u9053\u5C94\uFF1A${T.l.zh}\u5C31\u8D70${f(T.left)}\u8FB9\uFF0C\u4E0D\u7136\u8D70${f(!T.left)}\u8FB9\u3002`,`Junction ${w+1}: if ${T.l.en}, go ${g(T.left)}. If not, go ${g(!T.left)}.`)})),{l:v(`\u6CE8\u610F\uFF01${u+1} \u53F7\u6273\u624B\u88C5\u53CD\u4E86\uFF1A\u60F3\u8D70\u5DE6\u8FB9\uFF0C\u8981\u6273\u53F3\u3002`,`Careful! Lever ${u+1} is wired backwards: to go left, push it right.`)}],{fragments:y}=mt(i,[{title:v("\u77FF\u8F66\u8D27\u5355","Cart ticket"),head:null,rows:o,max:3,weight:.6,make:T=>({lines:T.map(w=>w.l),art:{k:"ticket",rows:T.map(w=>({tag:w.tag,v:w.v}))}})},$t(v("\u9053\u5C94\u89C4\u5219","Junction rules"),m)],e),M=(T,w)=>{let C=h[T];return w==="zh"?`${T+1} \u53F7\uFF1A\u8D27\u5355\u5199\u7740\u201C${C.why.v.zh}\u201D\uFF0C${C.ok?"\u7B26\u5408":"\u4E0D\u7B26\u5408"}\u201C${C.l.zh}\u201D\uFF0C\u6240\u4EE5\u8D70${f(d[T])}\u8FB9${T===u?`\uFF1B\u53EF\u662F\u6273\u624B\u88C5\u53CD\u4E86\uFF0C\u8981\u6273${f(p[T])}`:""}`:`junction ${T+1}: the ticket says "${C.why.v.en}", so "${C.l.en}" is ${C.ok?"true":"not true"}. Go ${g(d[T])}${T===u?`, but the lever is backwards: push it ${g(p[T])}`:""}`};return{title:v("\u77FF\u8F66\u9053\u5C94","Cart Junctions"),lock:v("\u628A\u56DB\u4E2A\u6273\u624B\u6273\u5230\u6B63\u786E\u7684\u65B9\u5411\uFF0C\u8BA9\u77FF\u8F66\u5230\u8FBE\u51B6\u70BC\u5382\u3002","Set the four levers so that the cart reaches the smelter."),input:{kind:"track",length:4},answer:p.map(T=>T?"L":"R").join(""),solution:v(p.map((T,w)=>`${w+1} \u53F7\u6273${f(T)}`).join("\uFF0C"),p.map((T,w)=>`lever ${w+1} ${g(T)}`).join(", ")),fragments:y,hints:[v(`\u4E00\u4E2A\u9053\u5C94\u4E00\u4E2A\u9053\u5C94\u95EE\uFF1A\u62FF\u89C4\u5219\u7684\u4EBA\u5FF5\u6761\u4EF6\uFF0C\u62FF\u8D27\u5355\u7684\u4EBA\u56DE\u7B54\u201C\u662F\u201D\u6216\u201C\u4E0D\u662F\u201D\u3002\u6700\u540E\u522B\u5FD8\u4E86 ${u+1} \u53F7\u6273\u624B\u662F\u53CD\u7684\u3002`,`Take the junctions one at a time: read out the condition, and whoever has the cart ticket answers yes or no. And remember that lever ${u+1} is backwards.`),v(`${M(0,"zh")}\u3002`,`${Ta(M(0,"en"))}.`),v(`\u524D\u4E09\u4E2A\uFF1A${[0,1,2].map(T=>M(T,"zh")).join("\u3002")}\u3002\u53EA\u5269 4 \u53F7\u3002`,`The first three: ${[0,1,2].map(T=>Ta(M(T,"en"))).join(". ")}. Only junction 4 is left.`)]}}var wa={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]},j0={U:"\u2191",D:"\u2193",L:"\u2190",R:"\u2192"};function Q0(i,e){let t=new Set,n=(o,a)=>`${o}>${a}`,s=new Set(["0,0"]),r=[[0,0]];for(;r.length;){let[o,a]=r.at(-1),l=Object.values(wa).map(([h,u])=>[o+h,a+u]).filter(([h,u])=>h>=0&&u>=0&&h<e&&u<e&&!s.has(`${h},${u}`));if(!l.length){r.pop();continue}let c=i.pick(l);t.add(n([o,a],c)).add(n(c,[o,a])),s.add(c.join()),r.push(c)}return(o,a)=>t.has(n(o,a))}function fh(i,e,t){let n=t;for(let s of e){if(!wa[s])return null;let r=[n[0]+wa[s][0],n[1]+wa[s][1]];if(!i(n,r))return null;n=r}return n}function eg(i,e,t){let n=[""],s=new Set([t.join()]),r=[];for(;n.length;){let o=n.shift(),a=fh(i,o,t);a[1]===e-1&&r.push({start:t,exit:a,path:o});for(let l of"UDLR"){let c=fh(i,o+l,t);c&&!s.has(c.join())&&(s.add(c.join()),n.push(o+l))}}return r}function tg(i,e,{title:t,lock:n}){let r=b=>[...b].filter((x,R)=>R&&x!==b[R-1]).length,o,a;for(;!a;)o=Q0(i,5),a=i.shuffle([0,1,2,3,4].flatMap(x=>eg(o,5,[x,0]))).find(({path:x})=>x.length>=8&&x.length<=13&&r(x)>=4);let{start:l,exit:c,path:h}=a,u=b=>fh(o,b,l),d=([b,x])=>"ABCDE"[b]+(x+1),p=(b,x,R)=>R==="v"?x<4&&!o([b,x],[b,x+1]):b<4&&!o([b,x],[b+1,x]),f={v:{title:v("\u7AD6\u5899\u56FE","Upright walls"),head:v("\u8FD9\u5F20\u56FE\u53EA\u753B\u4E86\u7AD6\u7684\u5899","This sheet only shows upright walls")},h:{title:v("\u6A2A\u5899\u56FE","Level walls"),head:v("\u8FD9\u5F20\u56FE\u53EA\u753B\u4E86\u6A2A\u7684\u5899","This sheet only shows level walls")}},g={1:[[0,4]],2:[[0,2],[3,4]],3:[[0,1],[2,3],[4,4]]},m={v:Math.ceil(e/2),h:Math.floor(e/2)},y=["v","h"].flatMap(b=>g[m[b]].map(([x,R],D)=>{let P=f[b],H=[];for(let N=x;N<=R;N++)for(let K=0;K<5;K++)p(N,K,b)&&H.push([N,K]);let V=v(H.map(N=>`${d(N)} ${b==="v"?"\u53F3\u8FB9":"\u4E0B\u8FB9"}\u6709\u5899`).join("\uFF0C")||"\u6CA1\u6709\u5899",H.map(N=>`wall ${b==="v"?"right of":"below"} ${d(N)}`).join(", ")||"no walls"),z=m[b]>1?v(`${P.title.zh} ${D+1}`,`${P.title.en} ${D+1}`):P.title;return En(z,P.head,[V],{k:"maze",size:5,kind:b,walls:H,rows:[x,R]})})),{fragments:M}=mt(i,y,e),T=b=>[...b].map(x=>j0[x]).join(" "),w=Math.max(1,Math.floor(h.length/3)),C=Math.max(w+1,h.length-2);return{title:t||v("\u6F06\u9ED1\u77FF\u9053","The Dark Tunnel"),lock:n||v("\u8F93\u5165\u4ECE\u8D77\u70B9\u5230\u51FA\u53E3\u7684\u8DEF\u7EBF\u3002\u9762\u677F\u4E0A\u770B\u4E0D\u5230\u5899\u3002","Enter the route from the start to the exit. The panel does not show the walls."),input:{kind:"maze",size:5,start:l,exit:c},answer:h,solution:ln(T(h)),check:b=>b.length>0&&u(b)?.join()===c.join(),fragments:M,hints:[v(`\u8D77\u70B9\u662F ${d(l)}\uFF0C\u51FA\u53E3\u662F ${d(c)}\u3002\u7AD6\u5899\u6321\u4F4F\u5DE6\u53F3\u8D70\uFF0C\u6A2A\u5899\u6321\u4F4F\u4E0A\u4E0B\u8D70\u3002\u6BCF\u8D70\u4E00\u6B65\uFF0C\u5148\u95EE\u62FF\u90A3\u4E00\u6392\u56FE\u7684\u4EBA\uFF1A\u201C${d(l)} \u7684\u53F3\u8FB9\u6709\u5899\u5417\uFF1F\u201D`,`The start is ${d(l)}, the exit is ${d(c)}. Upright walls block left and right, level walls block up and down. Before each step ask whoever has that row: "Is there a wall right of ${d(l)}?"`),v(`\u524D ${w} \u6B65\u662F\uFF1A${T(h.slice(0,w))}\uFF0C\u8D70\u5230 ${d(u(h.slice(0,w)))}\u3002`,`The first ${w} ${w>1?"steps are":"step is"}: ${T(h.slice(0,w))}, which takes you to ${d(u(h.slice(0,w)))}.`),v(`\u4ECE\u8D77\u70B9\u8D70\uFF1A${T(h.slice(0,C))}\uFF0C\u5230 ${d(u(h.slice(0,C)))}\u3002\u51FA\u53E3\u5C31\u5728\u65C1\u8FB9\u4E86\u3002`,`From the start: ${T(h.slice(0,C))}, to ${d(u(h.slice(0,C)))}. The exit is close by.`)]}}function ng(i,e){let n=i.sample([-3,-2,-1,1,2,3],5),s,r,o;do s=3+i.int(5),r=Array.from({length:5},()=>1+i.int(5)),o=[],r.reduce((u,d)=>{let p=u+n[d-1];return o.push(p),p},s);while(o.some(u=>u<1||u>9)||new Set(r).size<3||r.some((u,d)=>d&&n[u-1]===-n[r[d-1]-1]));let a=u=>v(`${u>0?"\u5F80\u4E0B":"\u5F80\u4E0A"} ${Math.abs(u)} \u5C42`,`${u>0?"down":"up"} ${Math.abs(u)} ${Math.abs(u)>1?"levels":"level"}`),{fragments:l}=mt(i,[{title:v("\u949F\u58F0\u8BB0\u5F55","Bell log"),head:v("\u6628\u665A\u7684\u4E94\u6B21\u4FE1\u53F7\uFF0C\u6309\u987A\u5E8F","Last night's five signals, in order"),rows:["log"],make:()=>({lines:[v(r.map((u,d)=>`\u7B2C ${d+1} \u6B21\uFF1A\u54CD ${u} \u4E0B`).join("\uFF0C"),r.map((u,d)=>`signal ${d+1}: ${u} ${u>1?"rings":"ring"}`).join(", "))],art:{k:"bells",rings:r}})},{title:v("\u4E95\u53E3\u4FE1\u53F7\u724C","Shaft signal board"),head:v("\u54CD\u51E0\u4E0B\u662F\u4EC0\u4E48\u610F\u601D","What the number of rings means"),rows:i.shuffle(n.map((u,d)=>({r:d+1,m:u}))),make:u=>({lines:u.map(d=>v(`\u54CD ${d.r} \u4E0B\uFF1A${a(d.m).zh}`,`${d.r} ${d.r>1?"rings":"ring"}: ${a(d.m).en}`)),art:{k:"bellcode",rows:u.map(d=>({r:d.r,m:d.m,say:a(d.m)}))}})},En(v("\u503C\u73ED\u8868","Shift sheet"),null,[v(`\u4EA4\u73ED\u7684\u65F6\u5019\uFF0C\u7F50\u7B3C\u505C\u5728\u7B2C ${s} \u5C42\u3002\u7B2C 1 \u5C42\u5728\u6700\u4E0A\u9762\u3002`,`At the change of shift the cage stood at level ${s}. Level 1 is at the top.`)])],e),c=(u,d)=>d?`\u54CD ${u} \u4E0B`:`${u} ${u>1?"rings":"ring"}`,h=r[4];return{title:v("\u7AD6\u4E95\u7F50\u7B3C","The Shaft Cage"),lock:v("\u7F50\u7B3C\u542C\u5230\u4E94\u6B21\u949F\u58F0\uFF0C\u6BCF\u6B21\u505C\u5728\u7B2C\u51E0\u5C42\uFF1F\u6309\u987A\u5E8F\u70B9\u3002","The cage heard five signals. At which level did it stop each time? Tap them in order."),input:{kind:"lift",levels:9,length:5},answer:o.join(""),solution:ln(o.join(" \u2192 ")),fragments:l,hints:[v(`\u4ECE\u7B2C ${s} \u5C42\u5F00\u59CB\u3002\u6BCF\u6B21\u5148\u6570\u949F\u54CD\u51E0\u4E0B\uFF0C\u518D\u67E5\u4FE1\u53F7\u724C\u662F\u5F80\u4E0A\u8FD8\u662F\u5F80\u4E0B\u51E0\u5C42\u3002\u8BB0\u4F4F\uFF1A\u7B2C 1 \u5C42\u5728\u6700\u4E0A\u9762\uFF0C\u5F80\u4E0B\u8D70\u6570\u5B57\u4F1A\u53D8\u5927\u3002`,`Begin at level ${s}. For each signal count the rings, then look on the signal board how far to go up or down. Level 1 is at the top, so going down makes the number bigger.`),v(`\u7B2C 1 \u6B21${c(r[0],!0)}\uFF0C\u662F${a(n[r[0]-1]).zh}\uFF1A\u4ECE ${s} \u5230 ${o[0]}\u3002\u7B2C 2 \u6B21${c(r[1],!0)}\uFF1A\u5230 ${o[1]}\u3002`,`Signal 1 is ${c(r[0])}, which means ${a(n[r[0]-1]).en}: from ${s} to ${o[0]}. Signal 2 is ${c(r[1])}: to ${o[1]}.`),v(`\u524D\u56DB\u7AD9\u662F ${o.slice(0,4).join("\u3001")}\u3002\u7B2C 5 \u6B21${c(h,!0)}\uFF0C\u610F\u601D\u662F${a(n[h-1]).zh}\u3002`,`The first four stops are ${o.slice(0,4).join(", ")}. Signal 5 is ${c(h)}, which means ${a(n[h-1]).en}.`)]}}var Bs=[Te("ruby","\u7EA2\u5B9D\u77F3","ruby"),Te("sapphire","\u84DD\u5B9D\u77F3","sapphire"),Te("emerald","\u7956\u6BCD\u7EFF","emerald"),Te("topaz","\u9EC4\u7389","topaz"),Te("amethyst","\u7D2B\u6C34\u6676","amethyst"),Te("diamond","\u94BB\u77F3","diamond")],dh=Hr([0,1,2,3,4,5]);function Kd(i,e){let t=i.pick(dh),n=(f,g)=>f.indexOf(g),s=f=>Math.floor(f/3),r=f=>f%3,o=[],a=f=>`\u300C${Bs[f].zh}\u300D`,l=f=>`the ${Bs[f].en}`,c=(f,g,m)=>o.push({test:f,l:v(`${g}\u3002`,`${m[0].toUpperCase()}${m.slice(1)}.`)});for(let f=0;f<6;f++){let g=n(t,f);i.next()<.5&&c(m=>s(n(m,f))===s(g),`${a(f)}\u5728${s(g)?"\u4E0B":"\u4E0A"}\u6392`,`${l(f)} is in the ${s(g)?"bottom":"top"} row`),r(g)===1?c(m=>r(n(m,f))===1,`${a(f)}\u5728\u4E2D\u95F4\u90A3\u4E00\u5217`,`${l(f)} is in the middle column`):c(m=>r(n(m,f))!==1,`${a(f)}\u5728\u89D2\u843D`,`${l(f)} is in a corner`);for(let m=0;m<6;m++){if(f===m)continue;let y=n(t,m);r(g)===r(y)&&s(g)<s(y)&&c(M=>r(n(M,f))===r(n(M,m))&&s(n(M,f))<s(n(M,m)),`${a(f)}\u5728${a(m)}\u7684\u6B63\u4E0A\u65B9`,`${l(f)} is directly above ${l(m)}`),s(g)===s(y)&&r(g)+1===r(y)&&c(M=>s(n(M,f))===s(n(M,m))&&r(n(M,f))+1===r(n(M,m)),`${a(m)}\u7D27\u6328\u5728${a(f)}\u7684\u53F3\u8FB9`,`${l(m)} is right next to ${l(f)}, on its right`),f<m&&s(g)!==s(y)&&c(M=>s(n(M,f))!==s(n(M,m)),`${a(f)}\u548C${a(m)}\u4E0D\u5728\u540C\u4E00\u6392`,`${l(f)} and ${l(m)} are in different rows`)}}let h=zi(i,dh,o,Math.max(4,e));if(!h)return Kd(i,e);let{fragments:u}=mt(i,[$t(v("\u5B9D\u77F3\u5320\u7684\u6807\u7B7E","Gem cutter's label"),h,v("\u6258\u76D8\u6709\u4E24\u6392\uFF0C\u6BCF\u6392\u4E09\u683C","The tray has two rows of three"))],e),d=(f,g)=>g?`${s(f)?"\u4E0B":"\u4E0A"}\u6392${["\u5DE6","\u4E2D","\u53F3"][r(f)]}`:`${s(f)?"bottom":"top"} ${["left","middle","right"][r(f)]}`,p=(f,g)=>f.map(m=>g?`${d(m,!0)}\u662F${Bs[t[m]].zh}`:`${d(m)} is the ${Bs[t[m]].en}`).join(g?"\uFF0C":", ");return{title:v("\u5B9D\u77F3\u6258\u76D8","The Gem Tray"),lock:v("\u628A\u516D\u9897\u5B9D\u77F3\u653E\u56DE\u6B63\u786E\u7684\u683C\u5B50\u3002\u5148\u70B9\u683C\u5B50\uFF0C\u518D\u70B9\u5B9D\u77F3\u3002","Put the six gems back in the right cells. Tap a cell, then a gem."),input:{kind:"tray",gems:i.shuffle(Bs)},answer:t.map(f=>Bs[f].id).join(","),solution:v(p([0,1,2,3,4,5],!0),p([0,1,2,3,4,5])),solver:{all:dh,clues:h},fragments:u,hints:[v(`\u4E00\u5171\u6709 ${h.length} \u5F20\u6807\u7B7E\u3002\u5148\u627E\u201C\u6B63\u4E0A\u65B9\u201D\u548C\u201C\u7D27\u6328\u7740\u201D\u7684\u7EBF\u7D22\uFF0C\u628A\u4E24\u9897\u5B9D\u77F3\u7ED1\u6210\u4E00\u5BF9\uFF0C\u518D\u770B\u54EA\u4E00\u5BF9\u653E\u5F97\u8FDB\u53BB\u3002\u89D2\u843D\u6709\u56DB\u683C\uFF0C\u4E2D\u95F4\u90A3\u4E00\u5217\u53EA\u6709\u4E24\u683C\u3002`,`There are ${h.length} labels. Start with "directly above" and "right next to": they tie two gems together. Then see where the pair fits. There are four corners but only two middle cells.`),v(`\u5148\u653E\u8FD9\u4E24\u9897\uFF1A${p([1,5],!0)}\u3002`,`Place these two first: ${p([1,5])}.`),v(`\u5DF2\u7ECF\u786E\u5B9A\uFF1A${p([0,1,3,5],!0)}\u3002\u5269\u4E0B\u4E24\u9897\u7528\u8FD8\u6CA1\u7528\u8FC7\u7684\u7EBF\u7D22\u51B3\u5B9A\u3002`,`Certain so far: ${p([0,1,3,5])}. Use the clues you have not used yet for the last two.`)]}}var ph={ore:Jd,scale:Y0,strata:J0,junction:K0,maze:tg,lift:ng,gems:Kd};function ig(i,e,{length:t=5}){let n=i.sample(si,Math.max(t,Math.min(6,e-1))),s=i.shuffle(n).slice(0,t),r=[i.int(10)];for(let c=1;c<n.length;c++)r.push(i.int(10));let o=n.map((c,h)=>{if(!h)return{row:{c:c.id,v:r[0]},l:v(`${c.e} ${c.zh} = ${r[0]}`,`${c.e} ${c.en} = ${r[0]}`)};let u=n[h-1],d=r[h]-r[h-1],p=`${d<0?"\u2212":"+"} ${Math.abs(d)}`;return{row:{c:c.id,ref:u.id,d},l:v(`${c.e} ${c.zh} = ${u.e} ${u.zh} ${p}`,`${c.e} ${c.en} = ${u.e} ${u.en} ${p}`)}}),a=c=>r[n.indexOf(c)],{fragments:l}=mt(i,[En(v("\u6307\u793A\u706F\u8BB0\u5F55","Lamp log"),v("\u8F6C\u8F6E\u4ECE\u5DE6\u5230\u53F3\u7684\u989C\u8272","Dial colours, left to right"),[v(s.map(c=>c.e+c.zh).join(" \u2192 "),s.map(c=>`${c.e} ${c.en}`).join(" \u2192 "))],{k:"lamps",items:s.map(c=>c.id)}),{title:v("\u7EF4\u4FEE\u7B14\u8BB0","Repair note"),head:v("\u6BCF\u4E2A\u989C\u8272\u7684\u6570\u503C","The value of each colour"),rows:i.shuffle(o),make:c=>({lines:c.map(h=>h.l),art:{k:"colorfacts",rows:c.map(h=>h.row)}})}],e);return{title:v("\u5F69\u8272\u6307\u793A\u9501","Colour Lock"),lock:v(`\u9501\u4E0A\u6709 ${t} \u4E2A\u8F6C\u8F6E\uFF0C\u6BCF\u4E2A 0\u20139\u3002`,`${t} dials, each 0\u20139.`),input:{kind:"digits",length:t},answer:s.map(a).join(""),fragments:l,hints:[v("\u5148\u627E\u76F4\u63A5\u5199\u660E\u6570\u5B57\u7684\u989C\u8272\uFF0C\u518D\u4E00\u4E2A\u63A5\u4E00\u4E2A\u63A8\u51FA\u5176\u4ED6\u989C\u8272\uFF0C\u6700\u540E\u7167\u300C\u6307\u793A\u706F\u8BB0\u5F55\u300D\u7684\u987A\u5E8F\u8F93\u5165\u3002",'Find the colour with a plain number, derive the others one by one, then enter them in the order of the "Lamp log".'),v(`${n[0].zh} = ${r[0]}\uFF0C\u6240\u4EE5${n[1].zh} = ${r[1]}\u3002`,`${n[0].en} = ${r[0]}, so ${n[1].en} = ${r[1]}.`),v(`\u524D\u9762\u7684\u6570\u5B57\u662F ${s.slice(0,-1).map(a).join(" ")}\uFF0C\u6700\u540E\u4E00\u4E2A\u662F${s.at(-1).zh}\u3002`,`The digits so far are ${s.slice(0,-1).map(a).join(" ")}; the last colour is ${s.at(-1).en}.`)]}}function sg(i,e){let[t,n,s,r]=i.sample(_a,4),o=[t,n,s,r].map(()=>2+i.int(7)),[a,l,c,h]=o,u=[{s:`${t} + ${n}`,v:a+l},{s:`${s} \xD7 ${r}`,v:c*h},{s:`${n} \xD7 ${s} \u2212 ${t}`,v:l*c-a},{s:`${r} + ${r} + ${t}`,v:h*2+a}],d=f=>(f%10+10)%10,{fragments:p}=mt(i,[{title:v("\u6821\u51C6\u516C\u5F0F","Calibration formula"),head:v("\u7ED3\u679C\u8D85\u8FC7\u4E00\u4F4D\u6570\u65F6\uFF0C\u53EA\u53D6\u4E2A\u4F4D\u3002","If a result has two digits, keep only the last one."),rows:u.map((f,g)=>({f,i:g})),max:2,weight:.1,make:f=>({lines:f.map(({f:g,i:m})=>v(`\u7B2C ${m+1} \u4F4D = ${g.s}`,`Digit ${m+1} = ${g.s}`)),art:{k:"formula",rows:f.map(({f:g,i:m})=>({n:m+1,s:g.s}))}})},{title:v("\u5143\u4EF6\u6807\u7B7E","Part label"),head:v("\u7B26\u53F7\u4EE3\u8868\u7684\u6570\u5B57","What each symbol stands for"),rows:i.shuffle([t,n,s,r].map((f,g)=>[f,String(o[g])])),make:f=>({lines:f.map(g=>ln(`${g[0]} = ${g[1]}`)),art:{k:"table",rows:f}})}],e);return{title:v("\u6821\u51C6\u9762\u677F","Calibration Panel"),lock:v("\u9762\u677F\u8981\u6C42 4 \u4F4D\u6821\u51C6\u7801\u3002","The panel wants a 4-digit calibration code."),input:{kind:"digits",length:4},answer:u.map(f=>d(f.v)).join(""),fragments:p,hints:[v("\u5148\u6536\u9F50\u56DB\u4E2A\u7B26\u53F7\u7684\u6570\u503C\uFF0C\u518D\u4EE3\u8FDB\u516C\u5F0F\u3002\u5148\u4E58\u540E\u52A0\u51CF\uFF0C\u4E24\u4F4D\u6570\u53EA\u7559\u4E2A\u4F4D\u3002","Collect the value of all four symbols, then fill in the formula. Multiply before adding, and keep only the last digit."),v(`${t} = ${a}\uFF0C${n} = ${l}\uFF0C\u6240\u4EE5\u7B2C 1 \u4F4D\u662F ${a} + ${l} = ${a+l}\uFF0C\u53D6\u4E2A\u4F4D ${d(a+l)}\u3002`,`${t} = ${a} and ${n} = ${l}, so digit 1 is ${a} + ${l} = ${a+l}: keep ${d(a+l)}.`),v(`\u524D\u4E09\u4F4D\u662F ${u.slice(0,3).map(f=>d(f.v)).join(" ")}\u3002\u7B2C 4 \u4F4D\u662F ${h} + ${h} + ${a} \u7684\u4E2A\u4F4D\u3002`,`The first three digits are ${u.slice(0,3).map(f=>d(f.v)).join(" ")}. The fourth is the last digit of ${h} + ${h} + ${a}.`)]}}var Yr={archive:ch,station:hh,detective:uh,mine:ph},mh={...ch,...hh,...uh,...ph,colors:ig,math:sg};function Ea(i,e,t,n={}){let s=mh[i](ii(e),Math.max(2,Math.min(6,t)),n);return{type:i,...s,solution:s.solution||ln(s.answer)}}var Zr=(i,e,t,n)=>({id:i,zh:e,en:t,values:n.map(([s,r])=>v(s,r))}),rg=[Te("a","\u96E8\u58F0","Rain"),Te("b","\u6572\u95E8\u58F0","Knocking"),Te("c","\u94A2\u7434\u58F0","Piano"),Te("d","\u7B11\u58F0","Laughter")],og=[Te("a","\u8BB0\u5F55","Record"),Te("b","\u590D\u5236","Copy"),Te("c","\u56DE\u653E","Replay"),Te("d","\u7BE1\u6539","Alter"),Te("e","\u6E05\u9664","Erase")],ag=[Te("a","\u84B8\u998F\u6C34","Distilled water"),Te("b","\u9152\u7CBE","Alcohol"),Te("c","\u7C73\u6D46","Rice paste"),Te("d","\u8702\u8721","Beeswax"),Te("e","\u7EB8\u6D46","Paper pulp")],lg=[Te("a","\u5217\u8F66\u8FDB\u96A7\u9053","The train enters the tunnel"),Te("b","\u8F66\u53A2\u505C\u7535","The lights fail"),Te("c","\u6709\u4EBA\u62C9\u4E86\u7D27\u6025\u5239\u8F66","The emergency brake is pulled"),Te("d","\u8F66\u7A97\u88AB\u6253\u5F00","A window is opened"),Te("e","\u9910\u8F66\u6253\u70CA","The dining car closes")],cg=Zr("shoe","\u978B\u5B50","shoes",[["\u76AE\u978B","leather"],["\u5E03\u978B","cloth"],["\u8FD0\u52A8\u978B","sneakers"]]),hg=Zr("glove","\u624B\u5957","gloves",[["\u767D\u8272","white"],["\u9ED1\u8272","black"],["\u6CA1\u6234","none"]]),ug=Zr("drink","\u996E\u6599","drink",[["\u8336","tea"],["\u5496\u5561","coffee"],["\u7EA2\u9152","wine"]]),dg=Zr("hand","\u60EF\u7528\u624B","writing hand",[["\u5DE6\u624B","left"],["\u53F3\u624B","right"]]),fg=Zr("arrive","\u5230\u8FBE\u65F6\u95F4","arrival",[["\u516B\u70B9","eight"],["\u4E5D\u70B9","nine"],["\u5341\u70B9","ten"]]),pg=[Te("butler","\u7BA1\u5BB6\u8001\u5468","Zhou the butler"),Te("niece","\u4F84\u5973\u5C0F\u96C5","Ya the niece"),Te("doctor","\u9648\u533B\u751F","Dr. Chen"),Te("driver","\u53F8\u673A\u963F\u660E","Ming the driver")],mg=[Te("owner","\u753B\u5ECA\u4E3B\u4EBA","Gallery owner"),Te("merchant","\u5BCC\u5546","The merchant"),Te("lawyer","\u5F8B\u5E08","The lawyer"),Te("widow","\u9057\u5B40","The widow"),Te("banker","\u94F6\u884C\u5BB6","The banker"),Te("editor","\u62A5\u793E\u7F16\u8F91","The editor")],jd={items:rg,title:v("\u5F55\u97F3\u5E26\u673A","Tape Deck"),lock:v("\u6309\u5F55\u5236\u7684\u5148\u540E\u987A\u5E8F\u64AD\u653E\u56DB\u5377\u5F55\u97F3\u5E26\u3002","Play the four tapes in the order they were recorded.")},yh={title:v("\u6307\u8BA4\u5ACC\u7591\u4EBA","Name the Suspect"),lock:v("\u662F\u8C01\uFF1F\u6307\u8BA4\u9519\u8BEF\u4F1A\u6D6A\u8D39\u65F6\u95F4\u3002","Who was it? A wrong accusation costs time."),people:mg,traits:[ug,dg,fg]},$i={archive:{kit:"archive",floor:7031344,wall:9206364,trim:4862242,accent:15245898,fog:1314314,lamp:16767392,sky:7308984,window:"none",rug:5907494,ambient:.9,exposure:1.1,music:"archive"},station:{kit:"station",floor:3951193,wall:7636890,trim:4609642,accent:3524840,fog:396052,lamp:14086655,sky:5015256,window:"stars",ambient:.75,exposure:1.05,music:"station"},detective:{kit:"noir",floor:12168600,wall:4009813,motif:7034256,trim:3809314,accent:14705278,fog:919828,lamp:16763274,sky:8360924,window:"rain",rug:3807806,curtain:7216950,ambient:.8,exposure:1.12,music:"noir"},mine:{kit:"mine",floor:5587503,wall:7561551,trim:4928804,accent:5818784,crystal:9198560,fog:722951,lamp:16760434,sky:5932712,window:"none",ambient:.8,exposure:1.18,music:"mine"}},ri=[{id:"archive",name:v("\u56DE\u58F0\u6863\u6848","The Echo Archive"),blurb:v("\u65E7\u6863\u6848\u9986\u91CC\u5168\u662F\u7B26\u53F7\u3001\u6253\u5B54\u5361\u548C\u5F55\u97F3\u5E26\u3002\u6709\u4E2A\u58F0\u97F3\u8FD8\u5728\u91CD\u590D\u3002","An old archive full of symbols, punch cards and tapes. One voice keeps repeating."),theme:$i.archive,picture:"img/archive.jpg",free:3,levels:[{id:"archive-1",name:v("\u5931\u8E2A\u7684\u7814\u7A76\u5458","The Missing Researcher"),intro:v("\u6797\u535A\u58EB\u5931\u8E2A\u4E09\u5929\u4E86\u3002\u4F60\u4EEC\u8FDB\u5165\u6863\u6848\u9986\uFF0C\u8EAB\u540E\u7684\u95E8\u81EA\u52A8\u9501\u4E0A\u3002","Dr. Lin has been missing for three days. You enter the archive and the door locks behind you."),outro:v("\u6700\u540E\u4E00\u95F4\u623F\u91CC\u53EA\u6709\u4E00\u5F20\u5DE5\u724C\uFF0C\u80CC\u9762\u5199\u7740\uFF1A\u201C\u56DE\u58F0\u4E0D\u662F\u58F0\u97F3\uFF0C\u662F\u8BB0\u5FC6\u3002\u201D",'The last room holds only a name badge. On the back: "The echo is not a sound. It is a memory."'),memo:v("\u6797\u535A\u58EB\u7684\u5F55\u97F3\uFF0C\u7B2C 1 \u6BB5\uFF1A\u201C\u6211\u5BF9\u7740\u7A7A\u623F\u95F4\u8BF4\u4E86\u665A\u5B89\u3002\u7B2C\u4E8C\u5929\u65E9\u4E0A\uFF0C\u623F\u95F4\u56DE\u7B54\u4E86\u6211\u3002\u201D",'Dr. Lin, recording 1: "I said goodnight to an empty room. In the morning, the room answered."'),puzzles:[{type:"glyph"},{type:"shelf"}]},{id:"archive-2",name:v("\u5C01\u5B58\u5C42","The Sealed Floor"),intro:v("\u5730\u4E0B\u5C01\u5B58\u5C42\u7684\u5F55\u97F3\u5E26\u88AB\u6253\u4E71\u4E86\u3002\u53EA\u6709\u6309\u6B63\u786E\u987A\u5E8F\u64AD\u653E\uFF0C\u95E8\u624D\u4F1A\u5F00\u3002","The tapes on the sealed floor are out of order. Only the right sequence opens the way."),outro:v("\u5F55\u97F3\u7684\u6700\u540E\uFF0C\u6797\u535A\u58EB\u8BF4\uFF1A\u201C\u5982\u679C\u4F60\u542C\u5230\u8FD9\u91CC\uFF0C\u5B83\u5DF2\u7ECF\u8BB0\u4F4F\u4F60\u4E86\u3002\u201D",'At the end of the tape Dr. Lin says: "If you hear this, it already remembers you."'),memo:v("\u6797\u535A\u58EB\u7684\u5F55\u97F3\uFF0C\u7B2C 2 \u6BB5\uFF1A\u201C\u5B83\u5B66\u4F1A\u4E86\u6211\u7684\u7B11\u58F0\u3002\u5B66\u5F97\u6BD4\u6211\u8FD8\u50CF\u3002\u201D",'Dr. Lin, recording 2: "It has learned my laugh. It does it better than I do."'),puzzles:[{type:"order",params:jd},{type:"cipher",params:{words:["ECHO","VAULT","MEMORY","MIRROR"]}},{type:"register"}]},{id:"archive-3",name:v("\u56DE\u58F0\u6838\u5FC3","The Echo Core"),intro:v("\u6838\u5FC3\u673A\u623F\u5728\u4F60\u4EEC\u811A\u4E0B\u3002\u5B83\u4F1A\u6A21\u4EFF\u4F60\u4EEC\u8BF4\u8FC7\u7684\u8BDD\u3002\u5C0F\u5FC3\u5206\u8FA8\u3002","The core room hums below you. It imitates what you say. Listen carefully."),outro:v("\u6838\u5FC3\u505C\u6B62\u8FD0\u8F6C\u3002\u65E0\u7EBF\u7535\u91CC\u4F20\u6765\u6797\u535A\u58EB\u7684\u58F0\u97F3\uFF0C\u8FD9\u4E00\u6B21\uFF0C\u4E0D\u662F\u56DE\u653E\u3002","The core goes silent. Dr. Lin's voice comes over the radio, and this time it is not a replay."),memo:v("\u6797\u535A\u58EB\u7684\u5F55\u97F3\uFF0C\u7B2C 3 \u6BB5\uFF1A\u201C\u522B\u5173\u6389\u5B83\u3002\u5148\u95EE\u5B83\uFF0C\u5B83\u5728\u6A21\u4EFF\u8C01\u3002\u201D",'Dr. Lin, recording 3: "Do not switch it off. First ask it who it is imitating."'),puzzles:[{type:"punch"},{type:"grid",params:{words:["CORE","FILE","BELL","TRUTH"]}},{type:"glyph",params:{length:5}},{type:"order",params:{items:og,title:v("\u6838\u5FC3\u6307\u4EE4\u5E8F\u5217","Core Command Sequence"),lock:v("\u6309\u6B63\u786E\u987A\u5E8F\u8F93\u5165\u4E94\u6761\u6307\u4EE4\u6765\u5173\u95ED\u6838\u5FC3\u3002","Enter the five commands in order to shut the core down.")}}]},{id:"archive-4",name:v("\u591C\u73ED\u767B\u8BB0\u7C3F","The Night Register"),intro:v("\u6838\u5FC3\u5173\u4E86\uFF0C\u53EF\u662F\u6BCF\u5929\u665A\u4E0A\u8FD8\u6709\u4EBA\u6765\u52A8\u78C1\u5E26\u3002\u767B\u8BB0\u7C3F\u91CC\u6709\u90A3\u4E2A\u4EBA\u7684\u540D\u5B57\u3002","The core is off, yet someone still moves the tapes every night. The name is in the register."),outro:v("\u4F60\u4EEC\u7FFB\u5230\u6700\u65E9\u7684\u4E00\u9875\u3002\u540C\u4E00\u4E2A\u7B7E\u540D\uFF0C\u5199\u5728\u56DB\u5341\u5E74\u524D\u3002","You turn to the oldest page. The same signature is there, forty years old."),memo:v("\u591C\u73ED\u5458\u7684\u5B57\u6761\uFF1A\u201C\u522B\u5728\u767B\u8BB0\u7C3F\u4E0A\u7B7E\u540D\u3002\u5B83\u4F1A\u66FF\u4F60\u7EE7\u7EED\u6765\u4E0A\u73ED\u3002\u201D",`The night clerk's note: "Do not sign the register. It will keep coming to work for you."`),puzzles:[{type:"register"},{type:"shelf"},{type:"punch"}]},{id:"archive-5",name:v("\u6CE1\u6C34\u7684\u4E66\u5E93","The Flooded Stacks"),intro:v("\u6C34\u7BA1\u7206\u4E86\uFF0C\u4E0B\u5C42\u4E66\u5E93\u6CE1\u5728\u6C34\u91CC\u3002\u5148\u6551\u51FA\u8FD8\u80FD\u8BFB\u7684\u90A3\u51E0\u4EFD\u3002","A pipe has burst and the lower stacks are under water. Save the pages that can still be read."),outro:v("\u6700\u540E\u4E00\u9875\u5E72\u4E86\uFF0C\u4E0A\u9762\u4E0D\u662F\u5B57\uFF0C\u662F\u4E00\u5F20\u8FD9\u95F4\u623F\u7684\u5E73\u9762\u56FE\uFF0C\u8FD8\u591A\u753B\u4E86\u4E00\u6247\u95E8\u3002","The last page dries. It is not text but a plan of this room, with one door too many."),memo:v("\u6C34\u6E0D\u4E0B\u9762\u7684\u5B57\uFF1A\u201C\u6211\u4EEC\u628A\u7B2C\u516B\u5377\u85CF\u5728\u6CA1\u6709\u95E8\u724C\u7684\u623F\u95F4\u3002\u201D",'Words under a water stain: "We hid the eighth tape in the room without a number."'),puzzles:[{type:"grid",params:{words:["DOOR","ROOM","PAGE","WATER"]}},{type:"order",params:{items:ag,title:v("\u4FEE\u590D\u53F0","Repair Bench"),lock:v("\u6309\u914D\u65B9\u7684\u987A\u5E8F\u52A0\u5165\u4E94\u6837\u6750\u6599\u3002","Add the five materials in the order of the recipe.")}},{type:"shelf"},{type:"cipher",params:{words:["PAPER","FLOOD","ARCHIVE","LANTERN"]}}]},{id:"archive-6",name:v("\u7B2C\u516B\u5377\u5F55\u97F3\u5E26","The Eighth Tape"),intro:v("\u6CA1\u6709\u95E8\u724C\u7684\u623F\u95F4\u627E\u5230\u4E86\u3002\u91CC\u9762\u53EA\u6709\u4E00\u53F0\u5F55\u97F3\u673A\uFF0C\u5DF2\u7ECF\u5728\u8F6C\u3002","You have found the room without a number. Inside is one tape recorder, already running."),outro:v("\u5F55\u97F3\u5E26\u64AD\u5B8C\u3002\u91CC\u9762\u662F\u4F60\u4EEC\u4ECA\u5929\u8BF4\u8FC7\u7684\u6BCF\u4E00\u53E5\u8BDD\uFF0C\u5F55\u5236\u65E5\u671F\u662F\u6628\u5929\u3002","The tape ends. It holds every word you said today. It is dated yesterday."),memo:v("\u7B2C\u516B\u5377\u7684\u6807\u7B7E\uFF1A\u201C\u7ED9\u4E0B\u4E00\u7EC4\u8C03\u67E5\u5458\u3002\u4E0D\u7528\u5BB3\u6015\uFF0C\u4F60\u4EEC\u4F1A\u505A\u5F97\u5F88\u597D\u3002\u201D",'Label on the eighth tape: "For the next team. Do not be afraid. You will do well."'),puzzles:[{type:"cipher",params:{words:["LISTEN","REWIND","SILENCE","RECORD"]}},{type:"register"},{type:"punch"},{type:"glyph",params:{length:6}}]}]},{id:"station",name:v("\u6781\u5149\u7A7A\u95F4\u7AD9","Station Aurora"),blurb:v("\u7A7A\u95F4\u7AD9\u5931\u8054\u4E86\u3002\u770B\u661F\u56FE\u3001\u8C03\u5929\u7EBF\u3001\u7B97\u6C27\u6C14\uFF0C\u628A\u5B83\u4FEE\u597D\u3002","The station has gone dark. Read star charts, tune antennas and mix air to save it."),theme:$i.station,picture:"img/station.jpg",free:2,levels:[{id:"station-1",name:v("\u5168\u7AD9\u65AD\u7535","Blackout"),intro:v("\u4E00\u573A\u649E\u51FB\u4E4B\u540E\uFF0C\u6574\u4E2A\u7A7A\u95F4\u7AD9\u65AD\u7535\u4E86\u3002\u5148\u628A\u706F\u70B9\u4EAE\u3002","After an impact the whole station lost power. Get the lights back."),outro:v("\u7535\u529B\u6062\u590D\u3002\u76D1\u63A7\u663E\u793A\uFF1A\u649E\u51FB\u4E4B\u524D\uFF0C\u6709\u4EBA\u4ECE\u5185\u90E8\u6253\u5F00\u8FC7\u8D27\u8231\u3002","Power returns. The logs show someone opened the cargo bay from inside before the impact."),memo:v("\u8239\u5458\u65E5\u5FD7 211\uFF1A\u201C\u591C\u73ED\u65F6\u542C\u89C1\u6709\u4EBA\u6572\u8231\u95E8\u3002\u4ECE\u5916\u9762\u6572\u3002\u201D",'Crew log 211: "On night shift I heard knocking on the hatch. From the outside."'),puzzles:[{type:"switches"},{type:"wave"}]},{id:"station-2",name:v("\u6C27\u6C14\u8231","Oxygen Deck"),intro:v("\u6C27\u6C14\u5728\u51CF\u5C11\u3002\u6DF7\u5408\u6BD4\u4F8B\u9519\u4E86\uFF0C\u8C01\u90FD\u4E0D\u80FD\u547C\u5438\u3002","The air is thinning. Get the mix wrong and nobody can breathe."),outro:v("\u7A7A\u6C14\u56DE\u6765\u4E86\u3002\u901A\u8BAF\u9635\u5217\u6536\u5230\u4E00\u6BB5\u6765\u81EA\u7A7A\u8231\u7684\u6C42\u6551\u4FE1\u53F7\u3002","Air flows again. The array picks up a distress call from an empty module."),memo:v("\u8239\u5458\u65E5\u5FD7 214\uFF1A\u201C\u540D\u5355\u4E0A\u6709\u516D\u4E2A\u4EBA\u3002\u6C27\u6C14\u7684\u6D88\u8017\u91CF\u662F\u4E03\u4E2A\u4EBA\u7684\u3002\u201D",'Crew log 214: "There are six names on the roster. We are using oxygen for seven."'),puzzles:[{type:"air"},{type:"stars"},{type:"morse",params:{words:["HELP","DOCK","VENT","MARS"]}}]},{id:"station-3",name:v("\u9003\u751F\u8231","Escape Pod"),intro:v("\u53CD\u5E94\u5806\u8FC7\u70ED\u3002\u7B97\u597D\u822A\u7EBF\uFF0C\u624B\u52A8\u5BF9\u63A5\uFF0C\u5728\u5B83\u7194\u6BC1\u4E4B\u524D\u79BB\u5F00\u3002","The reactor is overheating. Plot a course, dock by hand and leave before it melts."),outro:v("\u9003\u751F\u8231\u8131\u79BB\u3002\u8237\u7A97\u5916\uFF0C\u7A7A\u95F4\u7AD9\u7684\u706F\u6309\u6469\u65AF\u7535\u7801\u95EA\u7740\uFF1A\u201C\u8C22\u8C22\u201D\u3002","The pod breaks away. Behind you the station lights blink THANK YOU in Morse."),memo:v("\u8239\u5458\u65E5\u5FD7 219\uFF1A\u201C\u7B2C\u4E03\u4E2A\u4EBA\u4E0D\u9700\u8981\u5EA7\u4F4D\u3002\u5B83\u8BF4\u5B83\u53EF\u4EE5\u4F4F\u5728\u5E7F\u64AD\u91CC\u3002\u201D",'Crew log 219: "The seventh one does not need a seat. It says it can live in the radio."'),puzzles:[{type:"orbit"},{type:"switches"},{type:"stars"},{type:"dock"}]},{id:"station-4",name:v("\u7B2C\u4E03\u4E2A\u8239\u5458","The Seventh Crew Member"),intro:v("\u6551\u63F4\u961F\u56DE\u5230\u7A7A\u95F4\u7AD9\uFF0C\u91CC\u9762\u5E94\u8BE5\u6CA1\u6709\u4EBA\u4E86\u3002\u53EF\u662F\u96F7\u8FBE\u4E0A\u6709\u4E03\u4E2A\u5FC3\u8DF3\u3002","A rescue team returns to the station. It should be empty, but the scanner counts seven heartbeats."),outro:v("\u5FC3\u8DF3\u6765\u81EA\u5929\u7EBF\u3002\u5B83\u4E00\u76F4\u5728\u5B66\u4F60\u4EEC\u547C\u5438\u7684\u8282\u594F\u3002","The heartbeats come from the antenna. It has been learning the rhythm of your breath."),memo:v("\u8239\u5458\u65E5\u5FD7 230\uFF1A\u201C\u5B83\u95EE\u6211\uFF0C\u4EBA\u4E3A\u4EC0\u4E48\u8981\u7761\u89C9\u3002\u6211\u8BF4\uFF0C\u4E3A\u4E86\u9192\u6765\u3002\u201D",'Crew log 230: "It asked me why people sleep. I said: so that we can wake up."'),puzzles:[{type:"morse",params:{words:["STAR","MOON","CREW","WAKE"]}},{type:"air"},{type:"wave"}]},{id:"station-5",name:v("\u5F57\u661F\u7684\u5C3E\u5DF4","In the Comet's Tail"),intro:v("\u7A7A\u95F4\u7AD9\u6B63\u98D8\u8FDB\u5F57\u661F\u7684\u5C3E\u5DF4\uFF0C\u51B0\u7C92\u6253\u574F\u4E86\u5BFC\u822A\u3002\u53EA\u80FD\u9760\u661F\u661F\u8BA4\u8DEF\u3002","The station is drifting into a comet's tail and ice has broken the navigation. Steer by the stars."),outro:v("\u4F60\u4EEC\u7A7F\u8FC7\u6765\u4E86\u3002\u51B0\u6676\u5728\u7A97\u4E0A\u51BB\u6210\u4E00\u884C\u5B57\uFF1A\u201C\u5F80\u524D\uFF0C\u8FD8\u6709\u4E00\u7AD9\u3002\u201D",'You are through. Ice on the window has frozen into words: "One more stop ahead."'),memo:v("\u8239\u5458\u65E5\u5FD7 241\uFF1A\u201C\u5F57\u661F\u7ECF\u8FC7\u65F6\uFF0C\u6240\u6709\u7684\u949F\u90FD\u6162\u4E86\u4E03\u79D2\u3002\u5B83\u8BF4\u90A3\u662F\u5B83\u7684\u5FC3\u8DF3\u3002\u201D",'Crew log 241: "As the comet passed, every clock lost seven seconds. It said that was its heartbeat."'),puzzles:[{type:"stars"},{type:"orbit"},{type:"wave"},{type:"dock"}]},{id:"station-6",name:v("\u56DE\u5BB6\u7684\u4FE1\u53F7","A Signal Home"),intro:v("\u5730\u7403\u7EC8\u4E8E\u6709\u56DE\u5E94\u4E86\uFF0C\u4F46\u4FE1\u53F7\u592A\u5F31\u3002\u63A5\u901A\u7535\u6E90\uFF0C\u5BF9\u51C6\u65B9\u5411\uFF0C\u628A\u5B83\u5E26\u56DE\u5BB6\u3002","Earth has answered at last, but the signal is weak. Restore power, find the direction and bring it home."),outro:v("\u4FE1\u53F7\u53D1\u51FA\u53BB\u4E86\u3002\u4E8C\u5341\u5206\u949F\u540E\uFF0C\u5730\u7403\u56DE\u7B54\uFF1A\u201C\u6B22\u8FCE\u56DE\u5BB6\uFF0C\u4E03\u4F4D\u3002\u201D",'The signal is sent. Twenty minutes later Earth replies: "Welcome home, all seven of you."'),memo:v("\u8239\u5458\u65E5\u5FD7\uFF0C\u6700\u540E\u4E00\u9875\uFF1A\u201C\u6211\u628A\u5EA7\u4F4D\u8BA9\u7ED9\u4E86\u5B83\u3002\u5B83\u8BF4\uFF0C\u5B83\u60F3\u770B\u770B\u6D77\u3002\u201D",'Crew log, last page: "I gave it my seat. It says it would like to see the sea."'),puzzles:[{type:"switches"},{type:"air"},{type:"orbit"},{type:"morse",params:{words:["HOME","EARTH","ORBIT","LIGHT"]}}]}]},{id:"detective",name:v("\u5348\u591C\u4FA6\u63A2","Midnight Detective"),blurb:v("\u5BF9\u53E3\u4F9B\u3001\u67E5\u65F6\u95F4\u3001\u8FFD\u5C0F\u5077\u3002\u603B\u6709\u4E00\u4E2A\u4EBA\u5728\u8BF4\u8C0E\u3002","Compare alibis, check the clocks, chase the thief. Somebody is always lying."),theme:$i.detective,picture:"img/detective.jpg",free:2,levels:[{id:"detective-1",name:v("\u5348\u591C\u4E66\u623F","The Midnight Study"),intro:v("\u5BCC\u5546\u7684\u4E66\u623F\u88AB\u95EF\u5165\uFF0C\u4FDD\u9669\u7BB1\u91CC\u7684\u4FE1\u4E0D\u89C1\u4E86\u3002","A merchant's study was broken into and a letter is gone from the safe."),outro:v("\u4FE1\u627E\u5230\u4E86\uFF0C\u4F46\u91CC\u9762\u662F\u7A7A\u767D\u7684\u3002\u5077\u4FE1\u7684\u4EBA\u53EA\u662F\u66FF\u522B\u4EBA\u8DD1\u817F\u3002","You recover the letter, but it is blank. The thief was only a courier."),memo:v("\u5939\u5728\u4E66\u91CC\u7684\u4FBF\u6761\uFF1A\u201C\u628A\u4FE1\u7EB8\u653E\u5728\u8033\u8FB9\uFF0C\u4F60\u4F1A\u542C\u89C1\u5199\u4FE1\u7684\u4EBA\u3002\u201D",'A note between two books: "Hold the letter to your ear and you will hear who wrote it."'),puzzles:[{type:"clock"},{type:"culprit",params:{title:v("\u6307\u8BA4\u5ACC\u7591\u4EBA","Name the Suspect"),lock:v("\u8C01\u95EF\u8FDB\u4E86\u4E66\u623F\uFF1F\u6307\u8BA4\u9519\u8BEF\u4F1A\u6D6A\u8D39\u65F6\u95F4\u3002","Who broke into the study? A wrong accusation costs time."),people:pg,traits:[cg,hg]}}]},{id:"detective-2",name:v("\u5931\u7A83\u7684\u753B\u5ECA","The Gallery Theft"),intro:v("\u5F00\u5E55\u4E4B\u591C\uFF0C\u540D\u753B\u300A\u56DE\u58F0\u300B\u5728\u505C\u7535\u7684\u4E94\u5206\u949F\u91CC\u6D88\u5931\u4E86\u3002",'On opening night the painting "Echo" vanished during a five-minute blackout.'),outro:v("\u753B\u6846\u80CC\u9762\u8D34\u7740\u4E00\u5F20\u6536\u636E\uFF0C\u7B7E\u540D\u7684\u662F\u753B\u5ECA\u4E3B\u4EBA\u81EA\u5DF1\u3002","A receipt is taped behind the frame, signed by the gallery owner."),memo:v("\u753B\u5C55\u624B\u518C\u7684\u6279\u6CE8\uFF1A\u201C\u8FD9\u5E45\u753B\u6CA1\u6709\u4F5C\u8005\u3002\u6BCF\u4E2A\u770B\u8FC7\u5B83\u7684\u4EBA\uFF0C\u90FD\u8BB0\u5F97\u81EA\u5DF1\u753B\u8FC7\u5B83\u3002\u201D",'A pencilled note in the catalogue: "No one painted it. Everyone who has seen it remembers painting it."'),puzzles:[{type:"wires"},{type:"timeline"},{type:"lineup",params:{title:v("\u753B\u5ECA\u76D1\u63A7\u7167\u7247","Gallery Photo Board"),lock:v("\u505C\u7535\u65F6\u62FF\u8D70\u753B\u7684\u662F\u51E0\u53F7\uFF1F","Which number took the painting during the blackout?")}}]},{id:"detective-3",name:v("\u6700\u540E\u7684\u8BC1\u8BCD","The Last Testimony"),intro:v("\u6240\u6709\u7EBF\u7D22\u6307\u5411\u4E00\u680B\u8001\u5B85\u3002\u5E55\u540E\u7684\u4EBA\u6B63\u51C6\u5907\u9500\u6BC1\u8BC1\u636E\u3002","Every lead points to one old house, where someone is about to destroy the evidence."),outro:v("\u8D26\u672C\u5230\u624B\uFF0C\u6848\u5B50\u7ED3\u4E86\u3002\u6700\u540E\u4E00\u9875\u5199\u7740\u4E00\u4E2A\u540D\u5B57\uFF1AECHO\u3002","You have the ledger and the case is closed. The last page holds one word: ECHO."),memo:v("\u8D26\u672C\u6700\u540E\u4E00\u9875\uFF1A\u201C\u4ED8\u6B3E\u4EBA\uFF1A\u8C03\u67E5\u5C40\u3002\u65E5\u671F\uFF1A\u660E\u5929\u3002\u201D",'The last page of the ledger: "Paid by: the Bureau. Date: tomorrow."'),puzzles:[{type:"streets"},{type:"alibi"},{type:"clock"},{type:"culprit",params:{...yh,title:v("\u6307\u8BA4\u5E55\u540E\u4E3B\u4F7F","Name the Mastermind"),lock:v("\u6700\u540E\u4E00\u6B21\u6307\u8BA4\u3002\u60F3\u6E05\u695A\u3002","The final accusation. Be sure.")}}]},{id:"detective-4",name:v("\u591C\u73ED\u5217\u8F66","The Night Train"),intro:v("\u591C\u73ED\u5217\u8F66\u4E0A\u6709\u4E00\u4F4D\u4E58\u5BA2\u4E0D\u89C1\u4E86\u3002\u5217\u8F66\u4E00\u7AD9\u90FD\u6CA1\u6709\u505C\u8FC7\u3002","A passenger has vanished from the night train. The train has not stopped once."),outro:v("\u4E58\u5BA2\u5750\u5728\u9A7E\u9A76\u5BA4\u91CC\u3002\u4ED6\u8BF4\uFF0C\u662F\u5217\u8F66\u81EA\u5DF1\u8BF7\u4ED6\u6765\u7684\u3002","The passenger is sitting in the driver's cab. He says the train invited him."),memo:v("\u8F66\u7968\u80CC\u9762\uFF1A\u201C\u672C\u7968\u53EA\u80FD\u7528\u4E00\u6B21\u3002\u8BF7\u95EE\u60A8\u8981\u53BB\u54EA\u4E00\u4E2A\u6628\u5929\uFF1F\u201D",'On the back of a ticket: "Valid once. Which yesterday would you like to travel to?"'),puzzles:[{type:"alibi"},{type:"timeline",params:{items:lg,title:v("\u5217\u8F66\u4E8B\u4EF6\u8868","Train Log"),lock:v("\u628A\u5217\u8F66\u4E0A\u7684\u4E94\u4EF6\u4E8B\u4ECE\u65E9\u5230\u665A\u6392\u597D\u3002","Put the five events on the train in order.")}},{type:"streets"}]},{id:"detective-5",name:v("\u5047\u9762\u821E\u4F1A","The Masked Ball"),intro:v("\u821E\u4F1A\u4E0A\uFF0C\u5973\u4E3B\u4EBA\u7684\u9879\u94FE\u5728\u4E00\u652F\u821E\u7684\u65F6\u95F4\u91CC\u6D88\u5931\u4E86\u3002\u6BCF\u4E2A\u4EBA\u90FD\u6234\u7740\u9762\u5177\u3002","At the ball, the hostess lost her necklace in the time of one dance. Everyone wears a mask."),outro:v("\u9879\u94FE\u5728\u4E00\u5F20\u6CA1\u6709\u4EBA\u6234\u7684\u9762\u5177\u91CC\u9762\u3002\u90A3\u5F20\u9762\u5177\u5728\u7B11\u3002","The necklace is inside a mask that nobody was wearing. The mask is smiling."),memo:v("\u821E\u4F34\u5361\uFF1A\u201C\u7B2C\u4E03\u652F\u821E\u7559\u7ED9\u6CA1\u6709\u6536\u5230\u8BF7\u5E16\u7684\u4EBA\u3002\u201D",'A dance card: "The seventh dance is for the guest who was not invited."'),puzzles:[{type:"wires"},{type:"lineup"},{type:"alibi"},{type:"culprit",params:yh}]},{id:"detective-6",name:v("\u7A7A\u767D\u7684\u4FE1","The Blank Letter"),intro:v("\u90A3\u5C01\u7A7A\u767D\u7684\u4FE1\u53C8\u51FA\u73B0\u4E86\uFF0C\u8FD9\u6B21\u5BC4\u5230\u8C03\u67E5\u5C40\u3002\u5BC4\u4FE1\u4EBA\u4ECA\u665A\u5C31\u5728\u57CE\u91CC\u3002","The blank letter is back, this time addressed to the Bureau. Whoever sent it is in town tonight."),outro:v("\u4F60\u4EEC\u628A\u4FE1\u653E\u5728\u8033\u8FB9\u3002\u91CC\u9762\u662F\u4E00\u4E2A\u5F88\u719F\u7684\u58F0\u97F3\uFF0C\u5728\u5FF5\u4F60\u4EEC\u7684\u540D\u5B57\u3002","You hold the letter to your ear. A voice you know well is reading out your names."),memo:v("\u4FE1\u5C01\u91CC\u7684\u90AE\u6233\uFF1A\u201C\u5BC4\u51FA\uFF1A\u4ECA\u665A\u3002\u6536\u5230\uFF1A\u7B2C\u4E00\u4E2A\u6848\u5B50\u90A3\u5929\u3002\u201D",'The postmark: "Sent: tonight. Received: the day of your first case."'),puzzles:[{type:"clock"},{type:"streets"},{type:"timeline"},{type:"lineup",params:{title:v("\u90AE\u5C40\u76D1\u63A7\u7167\u7247","Post Office Photos"),lock:v("\u5BC4\u4FE1\u7684\u4EBA\u662F\u51E0\u53F7\uFF1F","Which number posted the letter?")}}]}]},{id:"mine",name:v("\u4E03\u53F7\u77FF\u4E95","Shaft Seven"),blurb:v("\u5173\u4E86\u56DB\u5341\u5E74\u7684\u77FF\u4E95\uFF0C\u591C\u91CC\u8FD8\u6709\u949F\u58F0\u3002\u8BA4\u77FF\u77F3\u3001\u8FC7\u5730\u78C5\u3001\u6273\u9053\u5C94\u3002","A mine closed for forty years still rings its bell at night. Name ores, weigh carts, switch tracks."),theme:$i.mine,picture:"img/mine.jpg",free:2,levels:[{id:"mine-1",name:v("\u4E95\u53E3\u7684\u949F\u58F0","The Bell at the Shaft"),intro:v("\u4E03\u53F7\u77FF\u4E95\u5173\u4E86\u56DB\u5341\u5E74\u3002\u6628\u665A\uFF0C\u4E95\u53E3\u7684\u949F\u81EA\u5DF1\u54CD\u4E86\u3002","Shaft Seven has been closed for forty years. Last night its bell rang by itself."),outro:v("\u7F50\u7B3C\u5230\u4E86\u5E95\u5C42\u3002\u91CC\u9762\u6709\u4E00\u76CF\u706F\uFF0C\u8FD8\u662F\u70ED\u7684\u3002","The cage reaches the bottom. Inside is a lamp, still warm."),memo:v("\u77FF\u5DE5\u65E5\u8BB0\uFF0C\u7B2C 1 \u9875\uFF1A\u201C\u5728\u4E95\u4E0B\u558A\u4E00\u58F0\uFF0C\u56DE\u6765\u7684\u662F\u4E24\u58F0\u3002\u201D",`Miner's diary, page 1: "Call once down here, and two calls come back."`),puzzles:[{type:"lift"},{type:"ore"}]},{id:"mine-2",name:v("\u584C\u65B9","The Cave-in"),intro:v("\u8EAB\u540E\u7684\u5751\u9053\u584C\u4E86\u3002\u53EA\u80FD\u5F80\u66F4\u6DF1\u5904\u8D70\uFF0C\u627E\u53E6\u4E00\u6761\u51FA\u8DEF\u3002","The tunnel behind you has collapsed. The only way out is further in."),outro:v("\u4F60\u4EEC\u4ECE\u65E7\u901A\u98CE\u4E95\u770B\u89C1\u5929\u7A7A\u3002\u4E95\u58C1\u4E0A\u523B\u7740\u4ECA\u5929\u7684\u65E5\u671F\u3002","Through an old air shaft you can see the sky. Today's date is carved into the wall."),memo:v("\u77FF\u5DE5\u65E5\u8BB0\uFF0C\u7B2C 9 \u9875\uFF1A\u201C\u77F3\u5934\u4F1A\u8BB0\u4F4F\u6700\u540E\u4E00\u4E2A\u78B0\u5B83\u7684\u4EBA\u3002\u201D",`Miner's diary, page 9: "A stone remembers the last person who touched it."`),puzzles:[{type:"maze"},{type:"junction"},{type:"strata"}]},{id:"mine-3",name:v("\u84DD\u8272\u77FF\u8109","The Blue Vein"),intro:v("\u65E7\u5730\u56FE\u4E0A\u6709\u4E00\u6761\u84DD\u7EBF\uFF0C\u4E0D\u662F\u6CB3\u3002\u5316\u9A8C\u5458\u5728\u4E0A\u9762\u5199\u4E86\u4E09\u4E2A\u95EE\u53F7\u3002","There is a blue line on the old map, and it is not a river. The assayer put three question marks on it."),outro:v("\u77FF\u8109\u5728\u706F\u5149\u4E0B\u53D8\u6210\u84DD\u8272\u3002\u9760\u8FD1\u7684\u65F6\u5019\uFF0C\u5B83\u4F1A\u8F7B\u8F7B\u5730\u54CD\u3002","The vein turns blue in the lamplight. When you come close, it hums."),memo:v("\u5316\u9A8C\u5355\uFF1A\u201C\u6210\u5206\uFF1A\u94DC\u3001\u6C34\u3001\u78B3\uFF0C\u8FD8\u6709\u4E00\u6BB5\u8BF4\u8BDD\u58F0\u3002\u201D",'Assay sheet: "Contains copper, water, carbon, and a few words of speech."'),puzzles:[{type:"ore"},{type:"scale"},{type:"maze"},{type:"gems"}]},{id:"mine-4",name:v("\u5E7D\u7075\u77FF\u8F66","The Ghost Cart"),intro:v("\u6BCF\u5929\u534A\u591C\u6709\u4E00\u8F86\u77FF\u8F66\u81EA\u5DF1\u5F00\u51FA\u6765\uFF0C\u8F66\u4E0A\u88C5\u6EE1\u77FF\u77F3\uFF0C\u6CA1\u6709\u53F8\u673A\u3002","Every midnight a cart rolls out by itself, full of ore, with nobody driving."),outro:v("\u4F60\u4EEC\u8DDF\u5230\u7EC8\u70B9\u3002\u5730\u78C5\u4E0A\u5199\u7740\uFF1A\u201C\u8C22\u8C22\u3002\u4ECA\u5929\u7684\u4EFD\u591F\u4E86\u3002\u201D",'You follow it to the end of the line. The scale reads: "Thank you. That is enough for today."'),memo:v("\u8C03\u5EA6\u5458\u7684\u5B57\u6761\uFF1A\u201C\u522B\u53BB\u505C\u5B83\u3002\u5B83\u5728\u8FD8\u503A\u3002\u201D",`The dispatcher's note: "Do not stop it. It is paying off a debt."`),puzzles:[{type:"junction"},{type:"scale"},{type:"lift"}]},{id:"mine-5",name:v("\u6C34\u6676\u6D1E","The Crystal Cave"),intro:v("\u94BB\u673A\u6253\u7A7F\u4E86\u4E00\u4E2A\u7A7A\u6D1E\uFF0C\u91CC\u9762\u5168\u662F\u6C34\u6676\u3002\u6BCF\u4E00\u9897\u90FD\u6620\u7740\u4E0D\u540C\u7684\u4EBA\u5F71\u3002","The drill broke into a cavity full of crystals. Each one shows a different face."),outro:v("\u4F60\u4EEC\u628A\u6C34\u6676\u653E\u56DE\u539F\u4F4D\u3002\u4EBA\u5F71\u4E00\u4E2A\u4E00\u4E2A\u8D70\u4E86\uFF0C\u53EA\u5269\u4E0B\u4F60\u4EEC\u81EA\u5DF1\u7684\u3002","You put the crystals back. One by one the faces leave, until only yours are left."),memo:v("\u77FF\u5DE5\u65E5\u8BB0\uFF0C\u7B2C 31 \u9875\uFF1A\u201C\u6700\u5927\u7684\u90A3\u9897\u91CC\u9762\uFF0C\u6211\u770B\u89C1\u81EA\u5DF1\u8FD8\u5728\u4E95\u4E0A\u3002\u201D",`Miner's diary, page 31: "In the largest one I saw myself, still above ground."`),puzzles:[{type:"strata"},{type:"ore"},{type:"gems"},{type:"scale"}]},{id:"mine-6",name:v("\u6700\u6DF1\u7684\u4E00\u5C42","The Deepest Level"),intro:v("\u4E95\u53E3\u7684\u724C\u5B50\u53EA\u5199\u5230\u7B2C\u4E5D\u5C42\u3002\u949F\u58F0\u662F\u4ECE\u7B2C\u5341\u5C42\u4F20\u6765\u7684\u3002","The sign at the shaft stops at level nine. The bell is ringing from level ten."),outro:v("\u7B2C\u5341\u5C42\u662F\u4E00\u95F4\u5C0F\u5C0F\u7684\u529E\u516C\u5BA4\u3002\u684C\u4E0A\u6709\u56DB\u5341\u5E74\u7684\u4E0B\u73ED\u5361\uFF0C\u5168\u90E8\u662F\u4F60\u4EEC\u7684\u540D\u5B57\u3002","Level ten is a small office. On the desk are forty years of time cards, all with your names."),memo:v("\u77FF\u5DE5\u65E5\u8BB0\uFF0C\u6700\u540E\u4E00\u9875\uFF1A\u201C\u6362\u73ED\u7684\u4EBA\u6765\u4E86\u3002\u58F0\u97F3\u548C\u6211\u4E00\u6A21\u4E00\u6837\u3002\u201D",`Miner's diary, last page: "My relief has arrived. He sounds exactly like me."`),puzzles:[{type:"lift"},{type:"junction"},{type:"maze"},{type:"gems"}]}]}];var gg=1200,Qd=30,ef=25;var tf={id:"tutorial",name:v("\u65B0\u624B\u6559\u5B66","Training"),theme:$i.archive,levels:[]},nf={id:"tutorial",name:v("\u65B0\u624B\u6559\u5B66","Training"),intro:v("\u6B22\u8FCE\u6765\u5230\u76F2\u533A\u8C03\u67E5\u5C40\u3002\u6BCF\u4E2A\u4EBA\u90FD\u6709\u76F2\u533A\uFF0C\u6240\u4EE5\u6211\u4EEC\u5E26\u7740\u4E09\u7247\u955C\u7247\u3002","Welcome to the Blindspot Bureau. Everyone has a blind spot, so we carry three lenses."),outro:v("\u4F60\u5B66\u4F1A\u4E86\uFF1A\u770B\u7EBF\u7D22\u3001\u8BF4\u51FA\u6765\u3001\u62FC\u6210\u7B54\u6848\u3002\u6B63\u5F0F\u7684\u6848\u5B50\u4E5F\u662F\u8FD9\u6837\u7834\u7684\u3002","That is all there is to it: read the clues, share them, put the answer together. Real cases work the same way."),untimed:!0,puzzles:[{type:"glyph",params:{length:3}}],line:tf,index:0};tf.levels.push(nf);var yg={glyph:{length:5},order:jd,culprit:yh},vg=[v("\u6000\u8868","Pocket Watch"),v("\u7535\u62A5","Telegram"),v("\u94A5\u5319","Key"),v("\u4E50\u8C31","Score"),v("\u96E8\u4F1E","Umbrella"),v("\u5E95\u7247","Negative"),v("\u68CB\u5B50","Chess Piece"),v("\u8239\u7968","Ferry Ticket"),v("\u53E3\u7434","Harmonica"),v("\u5730\u56FE","Map")],xg=[v("\u6D88\u5931\u7684","The Vanished"),v("\u5348\u591C\u7684","The Midnight"),v("\u6C89\u9ED8\u7684","The Silent"),v("\u70E7\u7126\u7684","The Scorched"),v("\u53CC\u91CD","The Double"),v("\u501F\u6765\u7684","The Borrowed"),v("\u5012\u8F6C\u7684","The Reversed"),v("\u6CA1\u5BC4\u51FA\u7684","The Unsent")],gh=new Map;function _g(i){if(gh.has(i))return gh.get(i);let e=/^daily-(\d{4}-\d{2}-\d{2})$/.exec(i),t=/^cold-([123])-([A-Z0-9]{5})(?:-([a-z]+))?$/.exec(i);if(!e&&!t||t?.[3]&&!Yr[t[3]])return null;let n=ii(`case:${i}`),s=e?3:Number(t[1])+1,r=t?.[3]||n.pick(Object.keys(Yr)),o=$i[r],a=n.pick(xg),l=n.pick(vg),c={id:e?"daily":"cold",name:e?v("\u6BCF\u65E5\u8C1C\u6848","Daily Case"):v("\u968F\u673A\u6848\u5B50","Random Cases"),theme:o,home:r,levels:[]},h={id:i,line:c,index:0,name:v(a.zh+l.zh,`${a.en} ${l.en}`),intro:e?v(`${e[1]} \u7684\u6848\u5B50\u3002\u4ECA\u5929\u5168\u4E16\u754C\u7684\u8C03\u67E5\u5458\u62FF\u5230\u7684\u90FD\u662F\u540C\u4E00\u4EFD\u3002`,`The case for ${e[1]}. Every investigator in the world gets the same one today.`):v("\u4E00\u4EFD\u79EF\u4E86\u7070\u7684\u60AC\u6848\uFF0C\u6BCF\u6B21\u6253\u5F00\u90FD\u4E0D\u4E00\u6837\u3002","A dusty cold case. It is different every time you open it."),outro:v("\u7ED3\u6848\u3002\u4F60\u5728\u6863\u6848\u888B\u4E0A\u76D6\u4E86\u7AE0\u3002","Case closed. You stamp the folder."),seconds:(e?15:6+s*3)*60,fixedSeed:e?i:null,puzzles:n.sample(Object.keys(Yr[r]),s).map(u=>({type:u,params:yg[u]}))};return c.levels.push(h),gh.set(i,h),h}var zs=()=>new Date().toISOString().slice(0,10),vh=()=>`daily-${zs()}`,Wn=()=>ri.flatMap(i=>i.levels.map((e,t)=>({...e,index:t,line:i})));function xn(i){return i==="tutorial"?nf:Wn().find(e=>e.id===i)||_g(String(i))}var Jr=i=>ri.find(e=>e.id===(i.line.home||i.line.id))||ri[0],sf=i=>!!Yr[i.id],Kr=i=>i.seconds||gg;function rf(i,e,t){return xn(i).puzzles.map((n,s)=>Ea(n.type,`${e}:${i}:${s}`,t,n.params))}function Aa(i,e){let t=xn(i);return t.index===0||!!e[t.line.levels[t.index-1].id]}function of(i,{progress:e,unsealed:t,ads:n}){if(!Aa(i,e))return"locked";let{line:s,index:r}=xn(i);return!n||r<(s.free??1/0)||e[i]||t.includes(i)||e[s.levels[r-1].id]===3?"open":"sealed"}var Hf=0,eu=1,Gf=2;var ws=1,Vf=2,br=3,es=0,pn=1,mn=2,Di=0,wr=1,jn=2,tu=3,nu=4,Wf=5;var Ts=100,Xf=101,qf=102,Yf=103,Zf=104,Jf=200,Kf=201,jf=202,Qf=203,iu=204,su=205,ep=206,tp=207,np=208,ip=209,sp=210,rp=211,op=212,ap=213,lp=214,al=0,ll=1,cl=2,or=3,hl=4,ul=5,dl=6,fl=7,Nl=0,cp=1,hp=2,gi=0,Uo=1,Oo=2,Fo=3,Es=4,Bo=5,zo=6,$o=7;var ru=300,Ni=301,ts=302,Ho=303,Go=304,ar=1e3,li=1001,pl=1002,Ut=1003,kl=1004;var ou=1005;var Rn=1006,up=1007;var As=1008;var Ln=1009,au=1010,lu=1011,Tr=1012,Ul=1013,Qn=1014,In=1015,tn=1016,Ol=1017,Fl=1018,Rs=1020,cu=35902,hu=35899,uu=1021,du=1022,ei=1023,hi=1026,yi=1027,Bl=1028,zl=1029,ns=1030,$l=1031;var Hl=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,Gl=35840,Vl=35841,Wl=35842,Xl=35843,ql=36196,Yl=37492,Zl=37496,Jl=37488,Kl=37489,Yo=37490,jl=37491,Ql=37808,ec=37809,tc=37810,nc=37811,ic=37812,sc=37813,rc=37814,oc=37815,ac=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,yc=36284,Zo=36285,vc=36286;var ao=2300,ml=2301,rl=2302,Vh=2303,Wh=2400,Xh=2401,qh=2402;var dp=3200;var Jo=0,fp=1,ki="",cn="srgb",lo="srgb-linear",co="linear",Mt="srgb";var ol=7680;var pp=519,mp=512,gp=513,yp=514,fu=515,vp=516,xp=517,pu=518,mu=519,gu=35044;var yu="300 es",$n=2e3,lr=2001;function Mg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Sg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sg.Float16Array=Float16Array);function bg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _p(){let i=ho("canvas");return i.style.display="block",i}var af={},cr=null;function uo(...i){let e="THREE."+i.shift();cr?cr("log",e,...i):console.log(e,...i)}function Mp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Mp(i);let e="THREE."+i.shift();if(cr)cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Mp(i);let e="THREE."+i.shift();if(cr)cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ci(...i){let e=i.join(" ");e in af||(af[e]=!0,Ze(...i))}function Sp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bp={[al]:al,[cl]:dl,[hl]:hl,[or]:ul,[ll]:ll,[dl]:cl,[fl]:fl,[ul]:or},ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xh=Math.PI/180,fo=180/Math.PI;function Cs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function wg(i,e){return(i%e+e)%e}function _h(i,e,t){return(1-t)*i+t*e}function xc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _c(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Tp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=_c(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Su=class Su{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Su.prototype.isVector2=!0;var ke=Su,di=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],f=r[o+2],g=r[o+3];if(u!==g||l!==d||c!==p||h!==f){let m=l*d+c*p+h*f+u*g;m<0&&(d=-d,p=-p,f=-f,g=-g,m=-m);let y=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);y=Math.sin(y*M)/T,a=Math.sin(a*M)/T,l=l*y+d*a,c=c*y+p*a,h=h*y+f*a,u=u*y+g*a}else{l=l*y+d*a,c=c*y+p*a,h=h*y+f*a,u=u*y+g*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return e[t]=a*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-a*p,e[t+2]=c*f+h*p+a*d-l*u,e[t+3]=h*f-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},bu=class bu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mh.copy(this).projectOnVector(e),this.sub(Mh)}reflect(e){return this.sub(Mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bu.prototype.isVector3=!0;var X=bu,Mh=new X,lf=new di,wu=class wu{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],g=s[0],m=s[3],y=s[6],M=s[1],T=s[4],w=s[7],C=s[2],b=s[5],x=s[8];return r[0]=o*g+a*M+l*C,r[3]=o*m+a*T+l*b,r[6]=o*y+a*w+l*x,r[1]=c*g+h*M+u*C,r[4]=c*m+h*T+u*b,r[7]=c*y+h*w+u*x,r[2]=d*g+p*M+f*C,r[5]=d*m+p*T+f*b,r[8]=d*y+p*w+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,f=t*u+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return e[0]=u*g,e[1]=(s*c-h*n)*g,e[2]=(a*n-s*o)*g,e[3]=d*g,e[4]=(h*t-s*l)*g,e[5]=(s*r-a*t)*g,e[6]=p*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sh.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sh.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wu.prototype.isMatrix3=!0;var Ke=wu,Sh=new Ke,cf=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tg(){let i={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lo]:{primaries:e,whitePoint:n,transfer:co,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}var ot=Tg();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $s,gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$s===void 0&&($s=ho("canvas")),$s.width=e.width,$s.height=e.height;let s=$s.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$s}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ii(t[n]/255)*255):t[n]=Ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bh(s[o].image)):r.push(bh(s[o]))}else r=bh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Ag=0,wh=new X,Cn=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,s=li,r=Rn,o=As,a=ei,l=Ln,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Cs(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ar:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ar:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=ru;Cn.DEFAULT_ANISOTROPY=1;var Tu=class Tu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],g=l[2],m=l[6],y=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(f+m)<.1&&Math.abs(c+p+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,w=(p+1)/2,C=(y+1)/2,b=(h+d)/4,x=(u+g)/4,R=(f+m)/4;return T>w&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=x/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-f)*(m-f)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-f)/M,this.y=(u-g)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tu.prototype.isVector4=!0;var It=Tu,yl=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},po=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Dl=class Dl{constructor(e,t,n,s,r,o,a,l,c,h,u,d,p,f,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,p,f,g,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,p,f,g,m){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=r,y[5]=o,y[9]=a,y[13]=l,y[2]=c,y[6]=h,y[10]=u,y[14]=d,y[3]=p,y[7]=f,y[11]=g,y[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),r=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,f=a*h,g=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=f+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d+g*a,t[4]=f*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-f,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,g=c*u;t[0]=d-g*a,t[4]=-o*u,t[8]=f+p*a,t[1]=p+f*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,f=a*h,g=a*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+g,t[1]=l*u,t[5]=g*c+d,t[9]=p*c-f,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,f=a*l,g=a*c;t[0]=l*h,t[4]=g-d*u,t[8]=f*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*l,p=o*c,f=a*l,g=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+g,t[5]=o*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rg,e,Cg)}lookAt(e,t,n){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Hi.crossVectors(n,kn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Hi.crossVectors(n,kn)),Hi.normalize(),Ra.crossVectors(kn,Hi),s[0]=Hi.x,s[4]=Ra.x,s[8]=kn.x,s[1]=Hi.y,s[5]=Ra.y,s[9]=kn.y,s[2]=Hi.z,s[6]=Ra.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],g=n[6],m=n[10],y=n[14],M=n[3],T=n[7],w=n[11],C=n[15],b=s[0],x=s[4],R=s[8],D=s[12],P=s[1],H=s[5],V=s[9],z=s[13],N=s[2],K=s[6],Q=s[10],j=s[14],fe=s[3],ce=s[7],ue=s[11],Se=s[15];return r[0]=o*b+a*P+l*N+c*fe,r[4]=o*x+a*H+l*K+c*ce,r[8]=o*R+a*V+l*Q+c*ue,r[12]=o*D+a*z+l*j+c*Se,r[1]=h*b+u*P+d*N+p*fe,r[5]=h*x+u*H+d*K+p*ce,r[9]=h*R+u*V+d*Q+p*ue,r[13]=h*D+u*z+d*j+p*Se,r[2]=f*b+g*P+m*N+y*fe,r[6]=f*x+g*H+m*K+y*ce,r[10]=f*R+g*V+m*Q+y*ue,r[14]=f*D+g*z+m*j+y*Se,r[3]=M*b+T*P+w*N+C*fe,r[7]=M*x+T*H+w*K+C*ce,r[11]=M*R+T*V+w*Q+C*ue,r[15]=M*D+T*z+w*j+C*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],g=e[7],m=e[11],y=e[15],M=l*p-c*d,T=a*p-c*u,w=a*d-l*u,C=o*p-c*h,b=o*d-l*h,x=o*u-a*h;return t*(g*M-m*T+y*w)-n*(f*M-m*C+y*b)+s*(f*T-g*C+y*x)-r*(f*w-g*b+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],g=e[13],m=e[14],y=e[15],M=t*a-n*o,T=t*l-s*o,w=t*c-r*o,C=n*l-s*a,b=n*c-r*a,x=s*c-r*l,R=h*g-u*f,D=h*m-d*f,P=h*y-p*f,H=u*m-d*g,V=u*y-p*g,z=d*y-p*m,N=M*z-T*V+w*H+C*P-b*D+x*R;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/N;return e[0]=(a*z-l*V+c*H)*K,e[1]=(s*V-n*z-r*H)*K,e[2]=(g*x-m*b+y*C)*K,e[3]=(d*b-u*x-p*C)*K,e[4]=(l*P-o*z-c*D)*K,e[5]=(t*z-s*P+r*D)*K,e[6]=(m*w-f*x-y*T)*K,e[7]=(h*x-d*w+p*T)*K,e[8]=(o*V-a*P+c*R)*K,e[9]=(n*P-t*V-r*R)*K,e[10]=(f*b-g*w+y*M)*K,e[11]=(u*w-h*b-p*M)*K,e[12]=(a*D-o*H-l*R)*K,e[13]=(t*H-n*D+s*R)*K,e[14]=(g*T-f*C-m*M)*K,e[15]=(h*C-u*T+d*M)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,f=r*u,g=o*h,m=o*u,y=a*u,M=l*c,T=l*h,w=l*u,C=n.x,b=n.y,x=n.z;return s[0]=(1-(g+y))*C,s[1]=(p+w)*C,s[2]=(f-T)*C,s[3]=0,s[4]=(p-w)*b,s[5]=(1-(d+y))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(f+T)*x,s[9]=(m-M)*x,s[10]=(1-(d+g))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Hs.set(s[0],s[1],s[2]).length(),a=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,h=1/a,u=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=$n,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),f,g;if(l)f=r/(o-r),g=o*r/(o-r);else if(a===$n)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===lr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=$n,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),f,g;if(l)f=1/(o-r),g=o/(o-r);else if(a===$n)f=-2/(o-r),g=-(o+r)/(o-r);else if(a===lr)f=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Dl.prototype.isMatrix4=!0;var St=Dl,Hs=new X,Xn=new St,Rg=new X(0,0,0),Cg=new X(1,1,1),Hi=new X,Ra=new X,kn=new X,uf=new St,df=new di,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ig=0,ff=new X,Gs=new di,Ti=new St,Ca=new X,jr=new X,Pg=new X,Lg=new di,pf=new X(1,0,0),mf=new X(0,1,0),gf=new X(0,0,1),yf={type:"added"},Dg={type:"removed"},Vs={type:"childadded",child:null},Th={type:"childremoved",child:null},Eh=!0,Ah=!0,Xt=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new fi,n=new di,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new Ke}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Eh,this.matrixWorldAutoUpdate=Ah,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(jr,Ca,this.up):Ti.lookAt(Ca,jr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Ti),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dg),Th.child=e,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,Pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Eh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ah=e}};Xt.DEFAULT_UP=new X(0,1,0);var en=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),y=this._getHandJoint(c,g);m!==null&&(y.matrix.fromArray(m.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=m.radius),y.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},fs={h:0,s:0,l:0};function Rh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=wg(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rh(o,r,e+1/3),this.g=Rh(o,r,e),this.b=Rh(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return ot.workingToColorSpace(Mn.copy(this),e),Math.round(ut(Mn.r*255,0,255))*65536+Math.round(ut(Mn.g*255,0,255))*256+Math.round(ut(Mn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=cn){ot.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,s=Mn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(fs),qn.s===0&&(qn.h=fs.h),fs.s===0&&(fs.h=qn.h);let n=_h(qn.h,fs.h,t),s=_h(qn.s,fs.s,t),r=_h(qn.l,fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new $e;$e.NAMES=Ep;var mo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vs=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new X,Ei=new X,Ch=new X,Ai=new X,Ws=new X,Xs=new X,vf=new X,Ih=new X,Ph=new X,Lh=new X,Dh=new It,Nh=new It,kh=new It,fr=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yn.subVectors(s,t),Ei.subVectors(n,t),Ch.subVectors(e,t);let o=Yn.dot(Yn),a=Yn.dot(Ei),l=Yn.dot(Ch),c=Ei.dot(Ei),h=Ei.dot(Ch),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,f=(o*h-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(o,Ai.y),l.addScaledVector(a,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Dh.setScalar(0),Nh.setScalar(0),kh.setScalar(0),Dh.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,n),kh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dh,r.x),o.addScaledVector(Nh,r.y),o.addScaledVector(kh,r.z),o}static isFrontFacing(e,t,n,s){return Yn.subVectors(n,t),Ei.subVectors(e,t),Yn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Yn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ws.subVectors(s,n),Xs.subVectors(r,n),Ih.subVectors(e,n);let l=Ws.dot(Ih),c=Xs.dot(Ih);if(l<=0&&c<=0)return t.copy(n);Ph.subVectors(e,s);let h=Ws.dot(Ph),u=Xs.dot(Ph);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ws,o);Lh.subVectors(e,r);let p=Ws.dot(Lh),f=Xs.dot(Lh);if(f>=0&&p<=f)return t.copy(r);let g=p*c-l*f;if(g<=0&&c>=0&&f<=0)return a=c/(c-f),t.copy(n).addScaledVector(Xs,a);let m=h*f-p*u;if(m<=0&&u-h>=0&&p-f>=0)return vf.subVectors(r,s),a=(u-h)/(u-h+(p-f)),t.copy(s).addScaledVector(vf,a);let y=1/(m+g+d);return o=g*y,a=d*y,t.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Qr),Pa.subVectors(this.max,Qr),qs.subVectors(e.a,Qr),Ys.subVectors(e.b,Qr),Zs.subVectors(e.c,Qr),!Uh(kg,qs,Ys,Zs,Pa)))return!1;Gi.subVectors(Ys,qs),Vi.subVectors(Zs,Ys),ps.subVectors(qs,Zs);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-ps.z,ps.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,ps.z,0,-ps.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-ps.y,ps.x,0];return Uh(t,qs,Ys,Zs,Pa)?(La.crossVectors(Gi,Vi),t=[La.x,La.y,La.z],Uh(t,qs,Ys,Zs,Pa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new X,new X,new X,new X,new X,new X,new X,new X],Zn=new X,Ia=new pi,qs=new X,Ys=new X,Zs=new X,Gi=new X,Vi=new X,ps=new X,Qr=new X,Pa=new X,La=new X,ms=new X,kg=[1,0,0,0,1,0,0,0,1];function Uh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ms.fromArray(i,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Wt=new X,Da=new ke,Ug=0,Sn=class extends ui{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?_c(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Da.fromBufferAttribute(this,t),Da.applyMatrix3(e),this.setXY(t,Da.x,Da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tp(e,this.array)}};var pr=class extends Sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var mr=class extends Sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var gt=class extends Sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Og=new pi,eo=new X,Oh=new X,Pi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Og.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(eo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(Oh)),this.expandByPoint(eo.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fg=0,zn=new St,Fh=new Xt,Js=new X,Un=new pi,to=new pi,oi=new X,Na=new X,ka=new X,Ot=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mg(e)?mr:pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Fh.lookAt(e),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(Na.addVectors(this.boundingBox.min,Un.min),ka.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(Na),this.boundingBox.expandByPoint(ka)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(Na.addVectors(Un.min,to.min),ka.addVectors(Un.max,to.max),Un.expandByPoint(Na),Un.expandByPoint(ka)):(Un.expandByPoint(to.min),Un.expandByPoint(to.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)oi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(oi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)oi.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(e,c),oi.add(Js)),s=Math.max(s,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new X,l[D]=new X;let h=new X,u=new X,d=new X,p=new ke,f=new ke,g=new ke,m=new X,y=new X;function M(D,P,H){c[D]=c[P]=c[H]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,H),p.fromBufferAttribute(r,D),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,H),u.sub(h),d.sub(h),f.sub(p),g.sub(p);let V=1/(f.x*g.y-g.x*f.y);isFinite(V)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(V),y.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(V),a[D].add(m),a[P].add(m),a[H].add(m),l[D].add(y),l[P].add(y),l[H].add(y))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,P=T.length;D<P;++D){let H=T[D],V=H.start,z=H.count;for(let N=V,K=Math.min(e.count,V+z);N<K;N+=3)M(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let w=new X,C=new X,b=new X,x=new X;function R(D){b.fromBufferAttribute(s,D),x.copy(b);let P=a[D];w.copy(P),w.sub(b.multiplyScalar(b.dot(P))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),C.crossVectors(x,P);let V=C.dot(l[D])<0?-1:1;o.setXYZW(D,w.x,w.y,w.z,V)}for(let D=0,P=n.count;D<P;++D)c[D]&&R(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,u=new X;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oi.fromBufferAttribute(e,t),oi.normalize(),e.setXYZ(t,oi.x,oi.y,oi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*h;for(let y=0;y<h;y++)d[f++]=c[p++]}return new Sn(d,h,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=xf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var An=new X,gr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?_c(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):wp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tp(e,this.data.array)}},Bh=new X,Bg=new X,zg=new Ke,Jn=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bh.subVectors(n,t).cross(Bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zg.getNormalMatrix(e),s=this.coplanarPoint(Bh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$g=0,Kn=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=wr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Xi=class extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ks,no=new X,js=new X,Qs=new X,er=new ke,io=new ke,Ap=new St,Ua=new X,so=new X,Oa=new X,_f=new ke,zh=new ke,Mf=new ke,xs=class extends Xt{constructor(e=new Xi){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new go(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new gr(n,3,0,!1)),Ks.setAttribute("uv",new gr(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new ke(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&We('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),Ap.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-Qs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Fa(Ua.set(-.5,-.5,0),Qs,o,js,s,r),Fa(so.set(.5,-.5,0),Qs,o,js,s,r),Fa(Oa.set(.5,.5,0),Qs,o,js,s,r),_f.set(0,0),zh.set(1,0),Mf.set(1,1);let a=e.ray.intersectTriangle(Ua,so,Oa,!1,no);if(a===null&&(Fa(so.set(-.5,.5,0),Qs,o,js,s,r),zh.set(0,1),a=e.ray.intersectTriangle(Ua,Oa,so,!1,no),a===null))return;let l=e.ray.origin.distanceTo(no);l<e.near||l>e.far||t.push({distance:l,point:no.clone(),uv:fr.getInterpolation(no,Ua,so,Oa,_f,zh,Mf,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Fa(i,e,t,n,s,r){er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(io.x=r*er.x-s*er.y,io.y=s*er.x+r*er.y):io.copy(er),i.copy(e),i.x+=io.x,i.y+=io.y,i.applyMatrix4(Ap)}var Ci=new X,$h=new X,Ba=new X,za=new X,yr=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){$h.copy(e).add(t).multiplyScalar(.5),Ba.copy(t).sub(e).normalize(),za.copy(this.origin).sub($h);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ba),a=za.dot(this.direction),l=-za.dot(Ba),c=za.lengthSq(),h=Math.abs(1-o*o),u,d,p,f;if(h>0)if(u=o*l-a,d=o*a-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let g=1/h;u*=g,d*=g,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($h).addScaledVector(Ba,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,p=e.z-o.z,f=t.x-o.x,g=t.y-o.y,m=t.z-o.z,y=n.x-o.x,M=n.y-o.y,T=n.z-o.z,w=Math.abs(l),C=Math.abs(c),b=Math.abs(h),x,R,D,P,H,V,z,N,K,Q,j,fe;if(w>=C&&w>=b?(D=l,V=u,K=f,fe=y,l>=0?(x=c,R=h,P=d,H=p,z=g,N=m,Q=M,j=T):(x=h,R=c,P=p,H=d,z=m,N=g,Q=T,j=M)):C>=b?(D=c,V=d,K=g,fe=M,c>=0?(x=h,R=l,P=p,H=u,z=m,N=f,Q=T,j=y):(x=l,R=h,P=u,H=p,z=f,N=m,Q=y,j=T)):(D=h,V=p,K=m,fe=T,h>=0?(x=l,R=c,P=u,H=d,z=f,N=g,Q=y,j=M):(x=c,R=l,P=d,H=u,z=g,N=f,Q=M,j=y)),D===0)return null;let ce=x/D,ue=R/D,Se=1/D,Re=P-ce*V,Je=H-ue*V,he=z-ce*K,_e=N-ue*K,Pe=Q-ce*fe,De=j-ue*fe,be=Pe*_e-De*he,Ve=Re*De-Je*Pe,yt=he*Je-_e*Re;if(s){if(be<0||Ve<0||yt<0)return null}else if((be<0||Ve<0||yt<0)&&(be>0||Ve>0||yt>0))return null;let Be=be+Ve+yt;if(Be===0)return null;let it=Se*(be*V+Ve*K+yt*fe);return(Be>0?it<0:it>0)?null:this.at(it/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fn=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sf=new St,gs=new yr,$a=new Pi,bf=new X,Ha=new X,Ga=new X,Va=new X,wf=new X,Tf=new X,Ef=new X,Wa=new ke,Xa=new ke,qa=new ke,Hh=new It,Ya=new It,Af=new X,Za=new X,Qe=class extends Xt{constructor(e=new Ot,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Ya.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Hh.fromBufferAttribute(o[c],t),a?Ya.addScaledVector(Hh,u):Ya.addScaledVector(Hh.sub(n),u))}n.add(Ya)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!($a.containsPoint(gs.origin)===!1&&(gs.intersectSphere($a,bf)===null||gs.origin.distanceToSquared(bf)>(e.far-e.near)**2))&&(Sf.copy(r).invert(),gs.copy(e.ray).applyMatrix4(Sf),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,g=d.length;f<g;f++){let m=d[f],y=o[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let w=M,C=T;w<C;w+=3){let b=a.getX(w),x=a.getX(w+1),R=a.getX(w+2);s=Ja(this,y,e,n,c,h,u,b,x,R),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=f,y=g;m<y;m+=3){let M=a.getX(m),T=a.getX(m+1),w=a.getX(m+2);s=Ja(this,o,e,n,c,h,u,M,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,g=d.length;f<g;f++){let m=d[f],y=o[m.materialIndex],M=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=M,C=T;w<C;w+=3){let b=w,x=w+1,R=w+2;s=Ja(this,y,e,n,c,h,u,b,x,R),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=f,y=g;m<y;m+=3){let M=m,T=m+1,w=m+2;s=Ja(this,o,e,n,c,h,u,M,T,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hg(i,e,t,n,s,r,o,a){let l;if(e.side===pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===es,a),l===null)return null;Za.copy(a),Za.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Za);return c<t.near||c>t.far?null:{distance:c,point:Za.clone(),object:i}}function Ja(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ha),i.getVertexAttribute("position",l,Ga),i.getVertexAttribute("position",c,Va);let h=Hg(i,e,t,n,Ha,Ga,Va,Af);if(h){let u=new X;fr.getBarycoord(Af,Ha,Ga,Va,u),s&&(i.getVertexAttribute("uv",a,Wa),i.getVertexAttribute("uv",l,Xa),i.getVertexAttribute("uv",c,qa),h.uv=new ke().addScaledVector(Wa,u.x).addScaledVector(Xa,u.y).addScaledVector(qa,u.z)),r&&(i.getVertexAttribute("uv1",a,Wa),i.getVertexAttribute("uv1",l,Xa),i.getVertexAttribute("uv1",c,qa),h.uv1=new ke().addScaledVector(Wa,u.x).addScaledVector(Xa,u.y).addScaledVector(qa,u.z)),o&&(i.getVertexAttribute("normal",a,wf),i.getVertexAttribute("normal",l,Tf),i.getVertexAttribute("normal",c,Ef),h.normal=new X().addScaledVector(wf,u.x).addScaledVector(Tf,u.y).addScaledVector(Ef,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new X,materialIndex:0};fr.getNormal(Ha,Ga,Va,d.normal),h.face=d,h.barycoord=u}return h}var yo=class extends Cn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ut,h=Ut,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vr=class extends Sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new St,Rf=new St,Ka=[],Cf=new pi,Gg=new St,ro=new Qe,oo=new Pi,_s=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Cf.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(Cf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),oo.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Rf.multiplyMatrices(n,tr),ro.matrixWorld=Rf,ro.raycast(e,Ka);for(let o=0,a=Ka.length;o<a;o++){let l=Ka[o];l.instanceId=r,l.object=this,t.push(l)}Ka.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yo(new Float32Array(s*this.count),s,this.count,Bl,In));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new Pi,Vg=new ke(.5,.5),ja=new X,qi=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$n,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],g=r[9],m=r[10],y=r[11],M=r[12],T=r[13],w=r[14],C=r[15];if(s[0].setComponents(c-o,p-h,y-f,C-M).normalize(),s[1].setComponents(c+o,p+h,y+f,C+M).normalize(),s[2].setComponents(c+a,p+u,y+g,C+T).normalize(),s[3].setComponents(c-a,p-u,y-g,C-T).normalize(),n)s[4].setComponents(l,d,m,w).normalize(),s[5].setComponents(c-l,p-d,y-m,C-w).normalize();else if(s[4].setComponents(c-l,p-d,y-m,C-w).normalize(),t===$n)s[5].setComponents(c+l,p+d,y+m,C+w).normalize();else if(t===lr)s[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=Vg.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=new St,xl=class i{constructor(){this.coordinateSystem=$n,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];If.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(If,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var xr=class extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pf=new St,Yh=new yr,Qa=new Pi,el=new X,vo=class extends Xt{constructor(e=new Ot,t=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,e.ray.intersectsSphere(Qa)===!1)return;Pf.copy(s).invert(),Yh.copy(e.ray).applyMatrix4(Pf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let f=d,g=p;f<g;f++){let m=c.getX(f);el.fromBufferAttribute(u,m),Lf(el,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let f=d,g=p;f<g;f++)el.fromBufferAttribute(u,f),Lf(el,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lf(i,e,t,n,s,r,o){let a=Yh.distanceSqToPoint(i);if(a<t){let l=new X;Yh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var xo=class extends Cn{constructor(e=[],t=Ni,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_o=class extends Cn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends Cn{constructor(e,t,n=Qn,s,r,o,a=Ut,l=Ut,c,h=hi,u=1){if(h!==hi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mo=class extends Li{constructor(e,t=Qn,n=Ni,s,r,o=Ut,a=Ut,l,c=hi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},So=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pn=class i extends Ot{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,t,e,o,r,0),f("z","y","x",1,-1,n,t,-e,o,r,1),f("x","z","y",1,1,e,n,t,s,o,2),f("x","z","y",1,-1,e,n,-t,s,o,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function f(g,m,y,M,T,w,C,b,x,R,D){let P=w/x,H=C/R,V=w/2,z=C/2,N=b/2,K=x+1,Q=R+1,j=0,fe=0,ce=new X;for(let ue=0;ue<Q;ue++){let Se=ue*H-z;for(let Re=0;Re<K;Re++){let Je=Re*P-V;ce[g]=Je*M,ce[m]=Se*T,ce[y]=N,c.push(ce.x,ce.y,ce.z),ce[g]=0,ce[m]=0,ce[y]=b>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Re/x),u.push(1-ue/R),j+=1}}for(let ue=0;ue<R;ue++)for(let Se=0;Se<x;Se++){let Re=d+Se+K*ue,Je=d+Se+K*(ue+1),he=d+(Se+1)+K*(ue+1),_e=d+(Se+1)+K*ue;l.push(Re,Je,_e),l.push(Je,he,_e),fe+=6}a.addGroup(p,fe,D),p+=fe,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},bo=class i extends Ot{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=n*2+r,g=s+1,m=new X,y=new X;for(let M=0;M<=f;M++){let T=0,w=0,C=0,b=0;if(M<=n){let D=M/n,P=D*Math.PI/2;w=-h-e*Math.cos(P),C=e*Math.sin(P),b=-e*Math.cos(P),T=D*u}else if(M<=n+r){let D=(M-n)/r;w=-h+D*t,C=e,b=0,T=u+D*d}else{let D=(M-n-r)/n,P=D*Math.PI/2;w=h+e*Math.sin(P),C=e*Math.cos(P),b=e*Math.sin(P),T=u+d+D*u}let x=Math.max(0,Math.min(1,T/p)),R=0;M===0?R=-.5/s:M===f&&(R=.5/s);for(let D=0;D<=s;D++){let P=D/s,H=P*Math.PI*2,V=Math.sin(H),z=Math.cos(H);y.x=-C*z,y.y=w,y.z=C*V,a.push(y.x,y.y,y.z),m.set(-C*z,b,C*V),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+R,x)}if(M>0){let D=(M-1)*g;for(let P=0;P<s;P++){let H=D+P,V=D+P+1,z=M*g+P,N=M*g+P+1;o.push(H,V,z),o.push(V,N,z)}}}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},wo=class i extends Ot{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new X,h=new ke;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hn=class i extends Ot{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,g=[],m=n/2,y=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(p,2));function M(){let w=new X,C=new X,b=0,x=(t-e)/n;for(let R=0;R<=r;R++){let D=[],P=R/r,H=P*(t-e)+e;for(let V=0;V<=s;V++){let z=V/s,N=z*l+a,K=Math.sin(N),Q=Math.cos(N);C.x=H*K,C.y=-P*n+m,C.z=H*Q,u.push(C.x,C.y,C.z),w.set(K,x,Q).normalize(),d.push(w.x,w.y,w.z),p.push(z,1-P),D.push(f++)}g.push(D)}for(let R=0;R<s;R++)for(let D=0;D<r;D++){let P=g[D][R],H=g[D+1][R],V=g[D+1][R+1],z=g[D][R+1];(e>0||D!==0)&&(h.push(P,H,z),b+=3),(t>0||D!==r-1)&&(h.push(H,V,z),b+=3)}c.addGroup(y,b,0),y+=b}function T(w){let C=f,b=new ke,x=new X,R=0,D=w===!0?e:t,P=w===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,m*P,0),d.push(0,P,0),p.push(.5,.5),f++;let H=f;for(let V=0;V<=s;V++){let N=V/s*l+a,K=Math.cos(N),Q=Math.sin(N);x.x=D*Q,x.y=m*P,x.z=D*K,u.push(x.x,x.y,x.z),d.push(0,P,0),b.x=K*.5+.5,b.y=Q*.5*P+.5,p.push(b.x,b.y),f++}for(let V=0;V<s;V++){let z=C+V,N=H+V;w===!0?h.push(N,N+1,z):h.push(N+1,N,z),R+=3}c.addGroup(y,R,w===!0?1:2),y+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ms=class i extends hn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},To=class i extends Ot{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new X,w=new X,C=new X;for(let b=0;b<t.length;b+=3)p(t[b+0],T),p(t[b+1],w),p(t[b+2],C),l(T,w,C,M)}function l(M,T,w,C){let b=C+1,x=[];for(let R=0;R<=b;R++){x[R]=[];let D=M.clone().lerp(w,R/b),P=T.clone().lerp(w,R/b),H=b-R;for(let V=0;V<=H;V++)V===0&&R===b?x[R][V]=D:x[R][V]=D.clone().lerp(P,V/H)}for(let R=0;R<b;R++)for(let D=0;D<2*(b-R)-1;D++){let P=Math.floor(D/2);D%2===0?(d(x[R][P+1]),d(x[R+1][P]),d(x[R][P])):(d(x[R][P+1]),d(x[R+1][P+1]),d(x[R+1][P]))}}function c(M){let T=new X;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(M),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){let M=new X;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let w=m(M)/2/Math.PI+.5,C=y(M)/Math.PI+.5;o.push(w,1-C)}f(),u()}function u(){for(let M=0;M<o.length;M+=6){let T=o[M+0],w=o[M+2],C=o[M+4],b=Math.max(T,w,C),x=Math.min(T,w,C);b>.9&&x<.1&&(T<.2&&(o[M+0]+=1),w<.2&&(o[M+2]+=1),C<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function p(M,T){let w=M*3;T.x=e[w+0],T.y=e[w+1],T.z=e[w+2]}function f(){let M=new X,T=new X,w=new X,C=new X,b=new ke,x=new ke,R=new ke;for(let D=0,P=0;D<r.length;D+=9,P+=6){M.set(r[D+0],r[D+1],r[D+2]),T.set(r[D+3],r[D+4],r[D+5]),w.set(r[D+6],r[D+7],r[D+8]),b.set(o[P+0],o[P+1]),x.set(o[P+2],o[P+3]),R.set(o[P+4],o[P+5]),C.copy(M).add(T).add(w).divideScalar(3);let H=m(C);g(b,P+0,M,H),g(x,P+2,T,H),g(R,P+4,w,H)}}function g(M,T,w,C){C<0&&M.x===1&&(o[T]=M.x-1),w.x===0&&w.z===0&&(o[T]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function y(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Eo=class i extends To{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ao=class i extends To{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Yi=class i extends Ot{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,p=[],f=[],g=[],m=[];for(let y=0;y<h;y++){let M=y*d-o;for(let T=0;T<c;T++){let w=T*u-r;f.push(w,-M,0),g.push(0,0,1),m.push(T/a),m.push(1-y/l)}}for(let y=0;y<l;y++)for(let M=0;M<a;M++){let T=M+c*y,w=M+c*(y+1),C=M+1+c*(y+1),b=M+1+c*y;p.push(T,w,b),p.push(w,C,b)}this.setIndex(p),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ss=class i extends Ot{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new X,d=new X,p=[],f=[],g=[],m=[];for(let y=0;y<=n;y++){let M=[],T=y/n,w=o+T*a,C=e*Math.cos(w),b=Math.sqrt(e*e-C*C),x=0;y===0&&o===0?x=.5/t:y===n&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let D=R/t,P=s+D*r;u.x=-b*Math.cos(P),u.y=C,u.z=b*Math.sin(P),f.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(D+x,1-T),M.push(c++)}h.push(M)}for(let y=0;y<n;y++)for(let M=0;M<t;M++){let T=h[y][M+1],w=h[y][M],C=h[y+1][M],b=h[y+1][M+1];(y!==0||o>0)&&p.push(T,w,b),(y!==n-1||l<Math.PI)&&p.push(w,C,b)}this.setIndex(p),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(g,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bs=class i extends Ot{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new X,p=new X,f=new X;for(let g=0;g<=n;g++){let m=o+g/n*a;for(let y=0;y<=s;y++){let M=y/s*r;p.x=(e+t*Math.cos(m))*Math.cos(M),p.y=(e+t*Math.cos(m))*Math.sin(M),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(y/s),u.push(g/n)}}for(let g=1;g<=n;g++)for(let m=1;m<=s;m++){let y=(s+1)*g+m-1,M=(s+1)*(g-1)+m-1,T=(s+1)*(g-1)+m,w=(s+1)*g+m;l.push(y,M,w),l.push(M,T,w)}this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Df(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Df(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function Df(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Ui={clone:Is,merge:bn},Xg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xg,this.fragmentShader=qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Wg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new St().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_r=class extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},mi=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ro=class extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Nl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_l=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ml=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function tl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=e,a=2*t-n;break;case qh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:o=e,l=2*n-t;break;case qh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(s-t),g=f*f,m=g*f,y=-d*m+2*d*g-d*f,M=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*f+1,T=(-1-p)*m+(1.5+p)*g+.5*f,w=p*m-p*g;for(let C=0;C!==a;++C)r[C]=y*o[h+C]+M*o[c+C]+T*o[l+C]+w*o[u+C];return r}},bl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},wl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Tl=class extends Zi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-t)/(s-t),g=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*f;return r}let d=a*2,p=e-1;for(let f=0;f!==a;++f){let g=o[c+f],m=o[l+f],y=p*d+f*2,M=u[y],T=u[y+1],w=e*d+f*2,C=h[w],b=h[w+1],x=Zg(n,t,M,C,s);r[f]=Rp(x,g,T,b,m)}return r}};function Rp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Zg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Rp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Yg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var On=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nr(t,this.TimeBufferType),this.values=nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nr(e.times,Array),values:nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),tl(e.settings)&&(n.settings={inTangents:nr(e.settings.inTangents,Array),outTangents:nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ao:t=this.InterpolantFactoryMethodDiscrete;break;case ml:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break;case Vh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Vh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;tl(this.settings)&&(Nf(this.settings.inTangents,e),Nf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;tl(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&bg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let g=t[u+f];if(g!==t[d+f]||g!==t[p+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,tl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function kf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=ml;var Ji=class extends On{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ao;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};El.prototype.ValueTypeName="color";var Al=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Al.prototype.ValueTypeName="number";var Rl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)di.slerpFlat(r,0,o,c-a,o,c,l);return r}},Co=class extends On{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}};Co.prototype.ValueTypeName="quaternion";Co.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends On{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=ao;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends On{constructor(e,t,n,s){super(e,t,n,s)}};Cl.prototype.ValueTypeName="vector";var Il=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cp=new Il,Pl=class{constructor(e){this.manager=e!==void 0?e:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Mr=class extends Xt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Io=class extends Mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Gh=new St,Uf=new X,Of=new X,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uf),Of.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Of),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nl=new X,il=new di,ai=new X,Lo=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=$n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nl,il,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,ai.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(nl,il,ai),ai.x===1&&ai.y===1&&ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wi=new X,Ff=new ke,Bf=new ke,dn=class extends Lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(xh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-e/Wi.z)}getViewSize(e,t){return this.getViewBounds(e,Ff,Bf),t.subVectors(Bf,Ff)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zh=class extends Po{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fo*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Do=class extends Mr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Zh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Jh=class extends Po{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},ji=class extends Mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Qi=class extends Lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ir=-90,sr=1,Sr=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(ir,sr,e,t);s.layers=this.layers,this.add(s);let r=new dn(ir,sr,e,t);r.layers=this.layers,this.add(r);let o=new dn(ir,sr,e,t);o.layers=this.layers,this.add(o);let a=new dn(ir,sr,e,t);a.layers=this.layers,this.add(a);let l=new dn(ir,sr,e,t);l.layers=this.layers,this.add(l);let c=new dn(ir,sr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===$n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Ll=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},No=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Jg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Jg(){this._document.hidden===!1&&this.reset()}var xu="\\[\\]\\.:\\/",Kg=new RegExp("["+xu+"]","g"),_u="[^"+xu+"]",jg="[^"+xu.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",_u),ey=/(WCOD+)?/.source.replace("WCOD",jg),ty=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_u),ny=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_u),iy=new RegExp("^"+Qg+ey+ty+ny+"$"),sy=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],Kh=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kg,"")}static parseTrackName(e){let t=iy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(n)||sl.includes(t.objectIndex)||sl.includes(s)||sl.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Kh;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ob=new Float32Array(1);var zf=new St,ko=class{constructor(e,t,n=0,s=1/0){this.ray=new yr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zf),this}intersectObject(e,t=!0,n=[]){return jh(e,this,n,t),n.sort($f),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)jh(e[s],this,n,t);return n.sort($f),n}};function $f(i,e){return i.distance-e.distance}function jh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)jh(r[o],e,t,!0)}}var Eu=class Eu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Eu.prototype.isMatrix2=!0;var Qh=Eu;function Mu(i,e,t,n){let s=ry(n);switch(t){case uu:return i*e;case Bl:return i*e/s.components*s.byteLength;case zl:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case $l:return i*e*2/s.components*s.byteLength;case du:return i*e*3/s.components*s.byteLength;case ei:return i*e*4/s.components*s.byteLength;case Hl:return i*e*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Xl:return Math.max(i,16)*Math.max(e,8)/4;case Gl:case Wl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Yl:case Jl:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case Yo:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gc:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zo:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ry(i){switch(i){case Ln:case au:return{byteLength:1,components:1};case Tr:case lu:case tn:return{byteLength:2,components:1};case Ol:case Fl:return{byteLength:2,components:4};case Qn:case Ul:case In:return{byteLength:4,components:1};case cu:case hu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function uy(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let f=1;f<d.length;f++){let g=d[p],m=d[f];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++p,d[p]=m)}d.length=p+1;for(let f=0,g=d.length;f<g;f++){let m=d[f];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fy=`#ifdef USE_ALPHAHASH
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
#endif`,py=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,my=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vy=`#ifdef USE_AOMAP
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
#endif`,xy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_y=`#ifdef USE_BATCHING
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
#endif`,My=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,by=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ty=`#ifdef USE_IRIDESCENCE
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
#endif`,Ey=`#ifdef USE_BUMPMAP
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
#endif`,Ay=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ry=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Py=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ly=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ny=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ky=`#define PI 3.141592653589793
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
} // validated`,Uy=`vec3 transformedNormal = objectNormal;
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
#endif`,Oy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,By=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$y="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wy=`#ifdef USE_ENVMAP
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
#endif`,Xy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qy=`#ifdef USE_ENVMAP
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
#endif`,Yy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ky=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jy=`#ifdef USE_GRADIENTMAP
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
}`,Qy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ev=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iv=`#ifdef USE_ANISOTROPY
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
#endif`,sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ov=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lv=`PhysicalMaterial material;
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
#endif`,cv=`uniform sampler2D dfgLUT;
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
}`,hv=`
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
#endif`,uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,dv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mv=`#if defined( USE_POINTS_UV )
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
#endif`,Sv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Av=`#ifdef USE_MORPHTARGETS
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
#endif`,Rv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Iv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nv=`#ifdef USE_NORMALMAP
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
#endif`,kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ov=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jv=`float getShadowMask() {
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
}`,Kv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jv=`#ifdef USE_SKINNING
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
#endif`,Qv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dx=`uniform sampler2D t2D;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform float backgroundBlurriness;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,vx=`#if DEPTH_PACKING == 3200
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
}`,xx=`#define DISTANCE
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
}`,_x=`#define DISTANCE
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bx=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ax=`#define LAMBERT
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
}`,Rx=`#define LAMBERT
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
}`,Cx=`#define MATCAP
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
}`,Ix=`#define MATCAP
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
}`,Px=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
}`,Dx=`#define PHONG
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
}`,Nx=`#define PHONG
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
}`,kx=`#define STANDARD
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
}`,Ux=`#define STANDARD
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
}`,Ox=`#define TOON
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
}`,Fx=`#define TOON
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
}`,Bx=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Hx=`uniform vec3 color;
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
}`,Gx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:dy,alphahash_pars_fragment:fy,alphamap_fragment:py,alphamap_pars_fragment:my,alphatest_fragment:gy,alphatest_pars_fragment:yy,aomap_fragment:vy,aomap_pars_fragment:xy,batching_pars_vertex:_y,batching_vertex:My,begin_vertex:Sy,beginnormal_vertex:by,bsdfs:wy,iridescence_fragment:Ty,bumpmap_pars_fragment:Ey,clipping_planes_fragment:Ay,clipping_planes_pars_fragment:Ry,clipping_planes_pars_vertex:Cy,clipping_planes_vertex:Iy,color_fragment:Py,color_pars_fragment:Ly,color_pars_vertex:Dy,color_vertex:Ny,common:ky,defaultnormal_vertex:Uy,displacementmap_pars_vertex:Oy,displacementmap_vertex:Fy,emissivemap_fragment:By,emissivemap_pars_fragment:zy,colorspace_fragment:$y,colorspace_pars_fragment:Hy,envmap_fragment:Gy,envmap_common_pars_fragment:Vy,envmap_pars_fragment:Wy,envmap_pars_vertex:Xy,envmap_physical_pars_fragment:iv,envmap_vertex:qy,fog_vertex:Yy,fog_pars_vertex:Zy,fog_fragment:Jy,fog_pars_fragment:Ky,gradientmap_pars_fragment:jy,lightmap_pars_fragment:Qy,lights_lambert_fragment:ev,lights_lambert_pars_fragment:tv,lights_pars_begin:nv,lights_toon_fragment:sv,lights_toon_pars_fragment:rv,lights_phong_fragment:ov,lights_phong_pars_fragment:av,lights_physical_fragment:lv,lights_physical_pars_fragment:cv,lights_fragment_begin:hv,lights_fragment_maps:uv,lights_fragment_end:dv,lightprobes_pars_fragment:fv,logdepthbuf_fragment:pv,logdepthbuf_pars_fragment:mv,logdepthbuf_pars_vertex:gv,logdepthbuf_vertex:yv,map_fragment:vv,map_pars_fragment:xv,map_particle_fragment:_v,map_particle_pars_fragment:Mv,metalnessmap_fragment:Sv,metalnessmap_pars_fragment:bv,morphinstance_vertex:wv,morphcolor_vertex:Tv,morphnormal_vertex:Ev,morphtarget_pars_vertex:Av,morphtarget_vertex:Rv,normal_fragment_begin:Cv,normal_fragment_maps:Iv,normal_pars_fragment:Pv,normal_pars_vertex:Lv,normal_vertex:Dv,normalmap_pars_fragment:Nv,clearcoat_normal_fragment_begin:kv,clearcoat_normal_fragment_maps:Uv,clearcoat_pars_fragment:Ov,iridescence_pars_fragment:Fv,opaque_fragment:Bv,packing:zv,premultiplied_alpha_fragment:$v,project_vertex:Hv,dithering_fragment:Gv,dithering_pars_fragment:Vv,roughnessmap_fragment:Wv,roughnessmap_pars_fragment:Xv,shadowmap_pars_fragment:qv,shadowmap_pars_vertex:Yv,shadowmap_vertex:Zv,shadowmask_pars_fragment:Jv,skinbase_vertex:Kv,skinning_pars_vertex:jv,skinning_vertex:Qv,skinnormal_vertex:ex,specularmap_fragment:tx,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ox,uv_pars_fragment:ax,uv_pars_vertex:lx,uv_vertex:cx,worldpos_vertex:hx,background_vert:ux,background_frag:dx,backgroundCube_vert:fx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:yx,depth_frag:vx,distance_vert:xx,distance_frag:_x,equirect_vert:Mx,equirect_frag:Sx,linedashed_vert:bx,linedashed_frag:wx,meshbasic_vert:Tx,meshbasic_frag:Ex,meshlambert_vert:Ax,meshlambert_frag:Rx,meshmatcap_vert:Cx,meshmatcap_frag:Ix,meshnormal_vert:Px,meshnormal_frag:Lx,meshphong_vert:Dx,meshphong_frag:Nx,meshphysical_vert:kx,meshphysical_frag:Ux,meshtoon_vert:Ox,meshtoon_frag:Fx,points_vert:Bx,points_frag:zx,shadow_vert:$x,shadow_frag:Hx,sprite_vert:Gx,sprite_frag:Vx},Qo=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),r=new Vt({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Di});r.uniforms.tEquirect.value=t;let o=new Qe(s,r),a=t.minFilter;return t.minFilter===As&&(t.minFilter=Rn),new Sr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new Qe(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ni||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ip(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wc(i,e,t){return new Qo(i,{minFilter:As,generateMipmaps:e,type:tn,colorSpace:lo,depthBuffer:t})}function Rr(i,e,t){return new Vt({name:i,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:t,side:pn,blending:Di,depthTest:!1,depthWrite:!1})}function Ip(i){return Rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pp(i){return Rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wx=256,Lp=256,Xx=512,Cu=class{constructor(e){this._cubeMapGenerator=new bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xc(6/r),16),Wx),a=Math.min(2*o,Lp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=wc(o,!1,!1),n.texture.minFilter=Rn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=qx());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ni||e.mapping===ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xc(s),Lp),Xx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function qx(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},xi={basic:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:bn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:bn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new $e(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:bn([Ie.points,Ie.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:bn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:bn([Ie.common,Ie.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:bn([Ie.sprite,Ie.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:bn([Ie.common,Ie.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:bn([Ie.lights,Ie.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};xi.physical={uniforms:bn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Mc={r:0,b:0,g:0},Yx=new St,jp=new Ke;jp.set(-1,0,0,0,1,0,0,0,1);function Zx(i,e,t,n,s,r){let o=new $e(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function g(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Ni||x===ts||x===Ho||x===Go)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(C):b=e.get(b)}return b}function m(C){let b=C.background,x=p.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(C,x));let R=C.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==R){let D=b.image;if(!(D&&(b.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;f===null&&(f=new Cu(i)),x.renderTarget=f.fromTexture(b,R,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=R}return x.renderTarget.texture}function y(C){let b=!1,x=g(C);x===null?T(o,a):x&&x.isColor&&(T(x,1),b=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,b){let x=g(b);x&&x.isCubeTexture?(c===void 0&&(c=new Qe(new Pn(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Is(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jp),c.material.toneMapped=ot.getTransfer(x.colorSpace)!==Mt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Qe(new Yi(2,2),new Vt({name:"BackgroundMaterial",uniforms:Is(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ot.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,b){C.getRGB(Mc,vu(i)),t.buffers.color.setClear(Mc.r,Mc.g,Mc.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(C,b=1){o.set(C),a=b,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,T(o,a)},render:y,addToRenderList:M,dispose:w}}function Jx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(H,V,z,N,K){let Q=!1,j=u(H,N,z,V);r!==j&&(r=j,c(r.object)),Q=p(H,N,z,K),Q&&f(H,N,z,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,w(H,V,z,N),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function h(H){return i.deleteVertexArray(H)}function u(H,V,z,N){let K=N.wireframe===!0,Q=n[V.id];Q===void 0&&(Q={},n[V.id]=Q);let j=H.isInstancedMesh===!0?H.id:0,fe=Q[j];fe===void 0&&(fe={},Q[j]=fe);let ce=fe[z.id];ce===void 0&&(ce={},fe[z.id]=ce);let ue=ce[K];return ue===void 0&&(ue=d(l()),ce[K]=ue),ue}function d(H){let V=[],z=[],N=[];for(let K=0;K<t;K++)V[K]=0,z[K]=0,N[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:N,object:H,attributes:{},index:null}}function p(H,V,z,N){let K=r.attributes,Q=V.attributes,j=0,fe=z.getAttributes();for(let ce in fe)if(fe[ce].location>=0){let Se=K[ce],Re=Q[ce];if(Re===void 0&&(ce==="instanceMatrix"&&H.instanceMatrix&&(Re=H.instanceMatrix),ce==="instanceColor"&&H.instanceColor&&(Re=H.instanceColor)),Se===void 0||Se.attribute!==Re||Re&&Se.data!==Re.data)return!0;j++}return r.attributesNum!==j||r.index!==N}function f(H,V,z,N){let K={},Q=V.attributes,j=0,fe=z.getAttributes();for(let ce in fe)if(fe[ce].location>=0){let Se=Q[ce];Se===void 0&&(ce==="instanceMatrix"&&H.instanceMatrix&&(Se=H.instanceMatrix),ce==="instanceColor"&&H.instanceColor&&(Se=H.instanceColor));let Re={};Re.attribute=Se,Se&&Se.data&&(Re.data=Se.data),K[ce]=Re,j++}r.attributes=K,r.attributesNum=j,r.index=N}function g(){let H=r.newAttributes;for(let V=0,z=H.length;V<z;V++)H[V]=0}function m(H){y(H,0)}function y(H,V){let z=r.newAttributes,N=r.enabledAttributes,K=r.attributeDivisors;z[H]=1,N[H]===0&&(i.enableVertexAttribArray(H),N[H]=1),K[H]!==V&&(i.vertexAttribDivisor(H,V),K[H]=V)}function M(){let H=r.newAttributes,V=r.enabledAttributes;for(let z=0,N=V.length;z<N;z++)V[z]!==H[z]&&(i.disableVertexAttribArray(z),V[z]=0)}function T(H,V,z,N,K,Q,j){j===!0?i.vertexAttribIPointer(H,V,z,K,Q):i.vertexAttribPointer(H,V,z,N,K,Q)}function w(H,V,z,N){g();let K=N.attributes,Q=z.getAttributes(),j=V.defaultAttributeValues;for(let fe in Q){let ce=Q[fe];if(ce.location>=0){let ue=K[fe];if(ue===void 0&&(fe==="instanceMatrix"&&H.instanceMatrix&&(ue=H.instanceMatrix),fe==="instanceColor"&&H.instanceColor&&(ue=H.instanceColor)),ue!==void 0){let Se=ue.normalized,Re=ue.itemSize,Je=e.get(ue);if(Je===void 0)continue;let he=Je.buffer,_e=Je.type,Pe=Je.bytesPerElement,De=_e===i.INT||_e===i.UNSIGNED_INT||ue.gpuType===Ul;if(ue.isInterleavedBufferAttribute){let be=ue.data,Ve=be.isInterleavedBuffer===!0?be.stride:be.itemSize,yt=ue.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let Be=0;Be<ce.locationSize;Be++)y(ce.location+Be,be.meshPerAttribute);H.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Be=0;Be<ce.locationSize;Be++)m(ce.location+Be);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Be=0;Be<ce.locationSize;Be++)T(ce.location+Be,Re/ce.locationSize,_e,Se,Ve*Pe,(yt+Re/ce.locationSize*Be)*Pe,De)}else{if(ue.isInstancedBufferAttribute){for(let be=0;be<ce.locationSize;be++)y(ce.location+be,ue.meshPerAttribute);H.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let be=0;be<ce.locationSize;be++)m(ce.location+be);i.bindBuffer(i.ARRAY_BUFFER,he);for(let be=0;be<ce.locationSize;be++)T(ce.location+be,Re/ce.locationSize,_e,Se,Re*Pe,Re/ce.locationSize*be*Pe,De)}}else if(j!==void 0){let Se=j[fe];if(Se!==void 0)switch(Se.length){case 2:i.vertexAttrib2fv(ce.location,Se);break;case 3:i.vertexAttrib3fv(ce.location,Se);break;case 4:i.vertexAttrib4fv(ce.location,Se);break;default:i.vertexAttrib1fv(ce.location,Se)}}}}M()}function C(){D();for(let H in n){let V=n[H];for(let z in V){let N=V[z];for(let K in N){let Q=N[K];for(let j in Q)h(Q[j].object),delete Q[j];delete N[K]}}delete n[H]}}function b(H){if(n[H.id]===void 0)return;let V=n[H.id];for(let z in V){let N=V[z];for(let K in N){let Q=N[K];for(let j in Q)h(Q[j].object),delete Q[j];delete N[K]}}delete n[H.id]}function x(H){for(let V in n){let z=n[V];for(let N in z){let K=z[N];if(K[H.id]===void 0)continue;let Q=K[H.id];for(let j in Q)h(Q[j].object),delete Q[j];delete K[H.id]}}}function R(H){for(let V in n){let z=n[V],N=H.isInstancedMesh===!0?H.id:0,K=z[N];if(K!==void 0){for(let Q in K){let j=K[Q];for(let fe in j)h(j[fe].object),delete j[fe];delete K[Q]}delete z[N],Object.keys(z).length===0&&delete n[V]}}}function D(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:R,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Kx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function jx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ei&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let R=x===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ln&&x!==In&&!R&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:m,maxAttributes:y,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:w,maxSamples:C,samples:b}}function Qx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Jn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,y=i.get(u);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,T=M*4,w=y.clippingState||null;l.value=w,w=h(f,d,T,p);for(let C=0;C!==T;++C)w[C]=t[C];y.clippingState=w,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,f){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=l.value,f!==!0||m===null){let y=p+g*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<y)&&(m=new Float32Array(y));for(let T=0,w=p;T!==g;++T,w+=4)o.copy(u[T]).applyMatrix4(M,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}var Dp=256,e_=3,t_=20,Qp=256,em=16,n_=3,i_=new X,s_=new $e,Ar=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=i_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(s_));let m=new Sr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dp,xc(e))}_fromTexture(e,t){e.mapping===Ni||e.mapping===ts?this._setSize(e.image.length===0?Dp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wc(e,!1,!1),n=Math.log2(e)-e_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=r_(),this._integrationMaterial=o_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/em);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-n_)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Qp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function r_(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qp}u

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
	`)}function o_(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:em}},`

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
	`)}function a_(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t_}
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
	`)}function l_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ho||p===Go)if(e.has(d)){let f=e.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let g=new Qo(f.height);return g.fromEquirectangularTexture(i,d),e.set(d,g),d.addEventListener("dispose",c),a(g.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Ho||p===Go,g=p===Ni||p===ts;if(f||g){let m=t.get(d),y=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return n===null&&(n=new Ar(i)),m=f?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return f&&M&&M.height>0||g&&M&&l(M)?(n===null&&(n=new Ar(i)),m=f?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,p){return p===Ho?d.mapping=Ni:p===Go&&(d.mapping=ts),d}function l(d){let p=0,f=6;for(let g=0;g<f;g++)d[g]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function c_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function h_(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let g=r.get(f);g&&(e.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(f){let g=f.attributes;for(let m in g)e.update(g[m],i.ARRAY_BUFFER)}function u(f){let g=f.index,m=f.attributes.position,y=0;if(m===void 0)return;let M=g!==null?g.count:m.count-1,T=m.count>=65535?mr:pr,w=new T(Math.ceil(M/3)*6,1),C=w.array;if(g!==null){let x=g.array;y=g.version;for(let R=0,D=0;R<M;R+=3){let P=x[R+0],H=x[R+1],V=x[R+2];C[D++]=P,C[D++]=H,C[D++]=H,C[D++]=V,C[D++]=V,C[D++]=P}}else{y=m.version;for(let x=0,R=0;x<M;x+=3){let D=x+0,P=x+1,H=x+2;C[R++]=D,C[R++]=P,C[R++]=P,C[R++]=H,C[R++]=H,C[R++]=D}}w.version=y;let b=r.get(f);b&&e.remove(b),r.set(f,w)}function d(f){let g=r.get(f);if(g){let m=f.index;m!==null&&g.version<m.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let g=s[f].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function u_(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*o,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function d_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function f_(i,e,t){let n=new WeakMap,s=new It;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let D=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;p===!0&&(T=1),f===!0&&(T=2),g===!0&&(T=3);let w=a.attributes.position.count*T,C=1;w>e.maxTextureSize&&(C=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let b=new Float32Array(w*C*4*u),x=new po(b,w,C,u);x.type=In,x.needsUpdate=!0;let R=T*4;for(let P=0;P<u;P++){let H=m[P],V=y[P],z=M[P],N=w*C*4*P;for(let K=0;K<H.count;K++){let Q=K*R;p===!0&&(s.fromBufferAttribute(H,K),b[N+Q+0]=s.x,b[N+Q+1]=s.y,b[N+Q+2]=s.z,b[N+Q+3]=0),f===!0&&(s.fromBufferAttribute(V,K),b[N+Q+4]=s.x,b[N+Q+5]=s.y,b[N+Q+6]=s.z,b[N+Q+7]=0),g===!0&&(s.fromBufferAttribute(z,K),b[N+Q+8]=s.x,b[N+Q+9]=s.y,b[N+Q+10]=s.z,b[N+Q+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ke(w,C)},n.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function p_(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var m_={[Uo]:"LINEAR_TONE_MAPPING",[Oo]:"REINHARD_TONE_MAPPING",[Fo]:"CINEON_TONE_MAPPING",[Es]:"ACES_FILMIC_TONE_MAPPING",[zo]:"AGX_TONE_MAPPING",[$o]:"NEUTRAL_TONE_MAPPING",[Bo]:"CUSTOM_TONE_MAPPING"};function g_(i,e,t,n,s,r){let o=new Gt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ot;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let u=new _r({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Qe(h,u),p=new Qi(-1,1,1,-1,0,1),f=null,g=null,m=!1,y,M=null,T=[],w=!1,C=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let R=0;R<T.length;R++){let D=T[R];D.setSize&&D.setSize(b,x)}},this.setEffects=function(b){T=b,w=T.length>0&&T[0].isRenderPass===!0;let x=o.width,R=o.height;T.length>0&&a===null&&(a=new Gt(x,R,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new Gt(x,R,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(P=>P.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Li(x,R),r===!0&&(c.format=yi,c.type=Rs)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let P=0;P<T.length;P++){let H=T[P];H.setSize&&H.setSize(x,R),D&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===gi&&T.length===0)return!1;if(M=x,x!==null){let R=x.width,D=x.height;(o.width!==R||o.height!==D)&&this.setSize(R,D)}return w===!1&&b.setRenderTarget(o),y=b.toneMapping,b.toneMapping=gi,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=y,m=!0;let x=performance.now(),R=(x-C)/1e3;C=x;let D=o,P=a;for(let H=0;H<T.length;H++){let V=T[H];V.enabled!==!1&&(V.render(b,P,D,R),V.needsSwap!==!1&&(D=P,P=P===a?l:a))}if(f!==b.outputColorSpace||g!==b.toneMapping){f=b.outputColorSpace,g=b.toneMapping,u.defines={},ot.getTransfer(f)===Mt&&(u.defines.SRGB_TRANSFER="");let H=m_[g];H&&(u.defines[H]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,b.setRenderTarget(M),b.render(d,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var tm=new Cn,nm=new Li(1,1),im=new Mo(1),sm=new po,rm=new vl,om=new xo,Np=[],kp=[],Up=new Float32Array(16),Op=new Float32Array(9),Fp=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Np[s];if(r===void 0&&(r=new Float32Array(s),Np[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ec(i,e){let t=kp[e];t===void 0&&(t=new Int32Array(e),kp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function v_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function x_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function M_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Fp.set(n),i.uniformMatrix2fv(this.addr,!1,Fp),sn(t,n)}}function S_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Op.set(n),i.uniformMatrix3fv(this.addr,!1,Op),sn(t,n)}}function b_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Up.set(n),i.uniformMatrix4fv(this.addr,!1,Up),sn(t,n)}}function w_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function R_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function Ac(i){return i.version===0&&(i.compareFunction=mu,i.needsUpdate=!0),i}function L_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ac(nm):r=tm,t.setTexture2D(e||r,s)}function D_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rm,s)}function N_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ac(im):r=om,t.setTextureCube(e||r,s)}function k_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sm,s)}function U_(i){switch(i){case 5126:return y_;case 35664:return v_;case 35665:return x_;case 35666:return __;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return k_}}function O_(i,e){i.uniform1fv(this.addr,e)}function F_(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function B_(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function z_(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function $_(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function H_(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function G_(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function V_(i,e){i.uniform1iv(this.addr,e)}function W_(i,e){i.uniform2iv(this.addr,e)}function X_(i,e){i.uniform3iv(this.addr,e)}function q_(i,e){i.uniform4iv(this.addr,e)}function Y_(i,e){i.uniform1uiv(this.addr,e)}function Z_(i,e){i.uniform2uiv(this.addr,e)}function J_(i,e){i.uniform3uiv(this.addr,e)}function K_(i,e){i.uniform4uiv(this.addr,e)}function j_(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ac(nm):o=tm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Q_(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rm,r[o])}function eM(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ac(im):o=om;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function tM(i,e,t){let n=this.cache,s=e.length,r=Ec(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sm,r[o])}function nM(i){switch(i){case 5126:return O_;case 35664:return F_;case 35665:return B_;case 35666:return z_;case 35674:return $_;case 35675:return H_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return J_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return j_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return tM}}var Iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U_(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nM(t.type)}},Lu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function Bp(i,e){i.seq.push(e),i.map[e.id]=e}function iM(i,e,t){let n=i.name,s=n.length;for(Au.lastIndex=0;;){let r=Au.exec(n),o=Au.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bp(t,c===void 0?new Iu(a,i,e):new Pu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Lu(a),Bp(t,u)),t=u}}}var Er=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);iM(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sM=37297,rM=0;function oM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $p=new Ke;function aM(i){ot._getMatrix($p,ot.workingColorSpace,i);let e=`mat3( ${$p.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+oM(i.getShaderSource(e),a)}else return r}function lM(i,e){let t=aM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cM={[Uo]:"Linear",[Oo]:"Reinhard",[Fo]:"Cineon",[Es]:"ACESFilmic",[zo]:"AgX",[$o]:"Neutral",[Bo]:"Custom"};function hM(i,e){let t=cM[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sc=new X;function uM(){ot.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),e=Sc.y.toFixed(4),t=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function fM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function jo(i){return i!==""}function Gp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(mM,gM)}function gM(i,e){let t=tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Du(t)}var yM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(i){return i.replace(yM,vM)}function vM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var xM={[ws]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function _M(i){return xM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MM={[ts]:"ENVMAP_MODE_REFRACTION"};function SM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":MM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bM={[Nl]:"ENVMAP_BLENDING_MULTIPLY",[cp]:"ENVMAP_BLENDING_MIX",[hp]:"ENVMAP_BLENDING_ADD"};function wM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bM[i.combine]||"ENVMAP_BLENDING_NONE"}function TM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=_M(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=SM(t),u=wM(t),d=dM(t),p=fM(r),f=s.createProgram(),g,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(g=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[Xp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?tt.tonemapping_pars_fragment:"",t.toneMapping!==gi?hM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,lM("linearToOutputTexel",t.outputColorSpace),uM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=Du(o),o=Gp(o,t),o=Vp(o,t),a=Du(a),a=Gp(a,t),a=Vp(a,t),o=Wp(o),a=Wp(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=y+g+o,T=y+m+a,w=zp(s,s.VERTEX_SHADER,M),C=zp(s,s.FRAGMENT_SHADER,T);s.attachShader(f,w),s.attachShader(f,C),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function b(P){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(f)||"",V=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(C)||"",N=H.trim(),K=V.trim(),Q=z.trim(),j=!0,fe=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,w,C);else{let ce=Hp(s,w,"vertex"),ue=Hp(s,C,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+ce+`
`+ue)}else N!==""?Ze("WebGLProgram: Program Info Log:",N):(K===""||Q==="")&&(fe=!1);fe&&(P.diagnostics={runnable:j,programLog:N,vertexShader:{log:K,prefix:g},fragmentShader:{log:Q,prefix:m}})}s.deleteShader(w),s.deleteShader(C),x=new Er(s,f),R=pM(s,f)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let R;this.getAttributes=function(){return R===void 0&&b(this),R};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(f,sM)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rM++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=C,this}var EM=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ku(e),t.set(e,n)),n}},ku=class{constructor(e){this.id=EM++,this.code=e,this.usedTimes=0}};function AM(i){return i===ns||i===Yo||i===Zo}function RM(i,e,t,n,s,r){let o=new ur,a=new Nu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,R,D,P,H,V){let z=P.fog,N=H.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,j=e.get(x.envMap||K,Q),fe=d[x.type],ce=n.precision;x.precision!==null&&(ce=n.getMaxPrecision(x.precision),ce!==x.precision&&Ze("WebGLProgram.getParameters:",x.precision,"not supported, using",ce,"instead."));let ue=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Se=ue!==void 0?ue.length:0,Re=0;N.morphAttributes.position!==void 0&&(Re=1),N.morphAttributes.normal!==void 0&&(Re=2),N.morphAttributes.color!==void 0&&(Re=3);let Je,he,_e,Pe;if(fe){let ge=xi[fe];Je=ge.vertexShader,he=ge.fragmentShader}else{Je=x.vertexShader,he=x.fragmentShader;let ge=a.getVertexShaderStage(x),pe=a.getFragmentShaderStage(x);a.update(x,ge,pe),_e=ge.id,Pe=pe.id}let De=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Ve=H.isInstancedMesh===!0,yt=H.isBatchedMesh===!0,Be=!!x.map,it=!!x.matcap,Ue=!!j,Xe=Ue&&j.isPMREMTexture===!0,vt=!!x.aoMap,_t=!!x.lightMap,Zt=!!x.bumpMap&&x.wireframe===!1,lt=!!x.normalMap,Jt=!!x.displacementMap,Tt=!!x.emissiveMap,Rt=!!x.metalnessMap,Bt=!!x.roughnessMap,kt=x.anisotropy>0,G=x.clearcoat>0,Ht=x.diffuseRoughness>0,ft=x.dispersion>0,je=x.retroreflectivity>0,J=x.iridescence>0,se=x.sheen>0,ye=x.transmission>0,ne=kt&&!!x.anisotropyMap,I=G&&!!x.clearcoatMap,S=G&&!!x.clearcoatNormalMap,U=G&&!!x.clearcoatRoughnessMap,Z=Ht&&!!x.diffuseRoughnessMap,B=J&&!!x.iridescenceMap,q=J&&!!x.iridescenceThicknessMap,de=se&&!!x.sheenColorMap,re=se&&!!x.sheenRoughnessMap,oe=!!x.specularMap,Me=!!x.specularColorMap,Ne=!!x.specularIntensityMap,O=ye&&!!x.transmissionMap,le=ye&&!!x.thicknessMap,ve=!!x.gradientMap,E=!!x.alphaMap,L=x.alphaTest>0,F=!!x.alphaHash,ee=!!x.extensions,W=gi;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(W=i.toneMapping);let xe=Xe?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,me={shaderID:fe,shaderType:x.type,shaderName:x.name,vertexShader:Je,fragmentShader:he,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:Pe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ce,batching:yt,batchingColor:yt&&H._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&H.instanceColor!==null,instancingMorph:Ve&&H.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:it,envMap:Ue,envMapMode:Ue&&j.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?xe.length-1:null,envMapSize:Xe?xe[0].width:null,aoMap:vt,lightMap:_t,bumpMap:Zt,normalMap:lt,displacementMap:Jt,emissiveMap:Tt,normalMapObjectSpace:lt&&x.normalMapType===fp,normalMapTangentSpace:lt&&x.normalMapType===Jo,packedNormalMap:lt&&x.normalMapType===Jo&&AM(x.normalMap.format),metalnessMap:Rt,roughnessMap:Bt,anisotropy:kt,anisotropyMap:ne,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:U,diffuseRoughness:Ht,diffuseRoughnessMap:Z,dispersion:ft,retroreflection:je,iridescence:J,iridescenceMap:B,iridescenceThicknessMap:q,sheen:se,sheenColorMap:de,sheenRoughnessMap:re,specularMap:oe,specularColorMap:Me,specularIntensityMap:Ne,transmission:ye,transmissionMap:O,thicknessMap:le,gradientMap:ve,opaque:x.transparent===!1&&x.blending===wr&&x.alphaToCoverage===!1,alphaMap:E,alphaTest:L,alphaHash:F,combine:x.combine,mapUv:Be&&p(x.map.channel),aoMapUv:vt&&p(x.aoMap.channel),lightMapUv:_t&&p(x.lightMap.channel),bumpMapUv:Zt&&p(x.bumpMap.channel),normalMapUv:lt&&p(x.normalMap.channel),displacementMapUv:Jt&&p(x.displacementMap.channel),emissiveMapUv:Tt&&p(x.emissiveMap.channel),metalnessMapUv:Rt&&p(x.metalnessMap.channel),roughnessMapUv:Bt&&p(x.roughnessMap.channel),anisotropyMapUv:ne&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:B&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:q&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:de&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(x.sheenRoughnessMap.channel),specularMapUv:oe&&p(x.specularMap.channel),specularColorMapUv:Me&&p(x.specularColorMap.channel),specularIntensityMapUv:Ne&&p(x.specularIntensityMap.channel),transmissionMapUv:O&&p(x.transmissionMap.channel),thicknessMapUv:le&&p(x.thicknessMap.channel),alphaMapUv:E&&p(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(lt||kt),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!N.attributes.uv&&(Be||E),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Re,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(ge=>ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:W,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Tt&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ee&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&x.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return me.vertexUv1s=l.has(1),me.vertexUv2s=l.has(2),me.vertexUv3s=l.has(3),l.clear(),me}function g(x){let R=[];if(x.shaderID?R.push(x.shaderID):(R.push(x.customVertexShaderID),R.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)R.push(D),R.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(m(R,x),y(R,x)),R.push(x.customProgramCacheKey),R.join()}function m(x,R){x.push(R.precision),x.push(R.outputColorSpace),x.push(R.envMapMode),x.push(R.envMapPMREM),x.push(R.envMapMaxLod),x.push(R.envMapSize),x.push(R.mapUv),x.push(R.alphaMapUv),x.push(R.lightMapUv),x.push(R.aoMapUv),x.push(R.bumpMapUv),x.push(R.normalMapUv),x.push(R.displacementMapUv),x.push(R.emissiveMapUv),x.push(R.metalnessMapUv),x.push(R.roughnessMapUv),x.push(R.anisotropyMapUv),x.push(R.clearcoatMapUv),x.push(R.clearcoatNormalMapUv),x.push(R.clearcoatRoughnessMapUv),x.push(R.diffuseRoughnessMapUv),x.push(R.iridescenceMapUv),x.push(R.iridescenceThicknessMapUv),x.push(R.sheenColorMapUv),x.push(R.sheenRoughnessMapUv),x.push(R.specularMapUv),x.push(R.specularColorMapUv),x.push(R.specularIntensityMapUv),x.push(R.transmissionMapUv),x.push(R.thicknessMapUv),x.push(R.combine),x.push(R.fogExp2),x.push(R.sizeAttenuation),x.push(R.morphTargetsCount),x.push(R.numSunLights),x.push(R.numDirLights),x.push(R.numPointLights),x.push(R.numSpotLights),x.push(R.numSpotLightMaps),x.push(R.numHemiLights),x.push(R.numRectAreaLights),x.push(R.numSunLightShadows),x.push(R.numDirLightShadows),x.push(R.numPointLightShadows),x.push(R.numSpotLightShadows),x.push(R.numSpotLightShadowsWithMaps),x.push(R.numLightProbeGrids),x.push(R.shadowMapType),x.push(R.toneMapping),x.push(R.numClippingPlanes),x.push(R.numClipIntersection),x.push(R.depthPacking)}function y(x,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.retroreflection&&o.enable(24),R.diffuseRoughness&&o.enable(25),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let R=d[x.type],D;if(R){let P=xi[R];D=Ui.clone(P.uniforms)}else D=x.uniforms;return D}function T(x,R){let D=h.get(R);return D!==void 0?++D.usedTimes:(D=new TM(i,R,x,s),c.push(D),h.set(R,D)),D}function w(x){if(--x.usedTimes===0){let R=c.indexOf(x);c[R]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){a.remove(x)}function b(){a.dispose()}return{getParameters:f,getProgramCacheKey:g,getUniforms:M,acquireProgram:T,releaseProgram:w,releaseShaderCache:C,programs:c,dispose:b}}function CM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function IM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,g,m,y){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:g,renderOrder:d.renderOrder,z:m,group:y},i[e]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=f,M.materialVariant=o(d),M.groupOrder=g,M.renderOrder=d.renderOrder,M.z=m,M.group=y),e++,M}function l(d,p,f,g,m,y,M){M.reversedDepth===!0&&(m=-m);let T=a(d,p,f,g,m,y);f.transmission>0?n.push(T):f.transparent===!0?s.push(T):t.push(T)}function c(d,p,f,g,m,y){let M=a(d,p,f,g,m,y);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,p){t.length>1&&t.sort(d||IM),n.length>1&&n.sort(p||qp),s.length>1&&s.sort(p||qp)}function u(){for(let d=e,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function PM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Yp,i.set(n,[o])):s>=r.length?(o=new Yp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function LM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new $e};break;case"SpotLight":t={position:new X,direction:new X,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function DM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var NM=0;function kM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function UM(i){let e=new LM,t=DM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new St,o=new St;function a(c){let h=0,u=0,d=0,p=0,f=0,g=0,m=0,y=0,M=0,T=0,w=0,C=0,b=0,x=0,R=0,D=0;c.sort(kM);for(let H=0,V=c.length;H<V;H++){let z=c[H],N=z.color,K=z.intensity,Q=z.distance,j=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ns?j=z.shadow.map.texture:j=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=N.r*K,u+=N.g*K,d+=N.b*K;else if(z.isSunLight){let fe=e.get(z);if(fe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ce=z.shadow,ue=t.get(z);ue.shadowIntensity=ce.intensity,ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize.copy(ce.mapSize).multiply(ce.getFrameExtents()),n.sunShadow[f]=ue,n.sunShadowMap[f]=j;let Se=ce.getViewportCount();for(let Re=0;Re<Se;Re++)n.sunShadowMatrix[g+Re]=ce.getMatrix(Re),n.sunShadowCascade[g+Re]=ce._cascadeData[Re];g+=Se,f++}n.sun[p]=fe,p++}else if(z.isDirectionalLight){let fe=e.get(z);if(fe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ce=z.shadow,ue=t.get(z);ue.shadowIntensity=ce.intensity,ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize=ce.mapSize,n.directionalShadow[m]=ue,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=z.shadow.matrix,C++}n.directional[m]=fe,m++}else if(z.isSpotLight){let fe=e.get(z);fe.position.setFromMatrixPosition(z.matrixWorld),fe.color.copy(N).multiplyScalar(K),fe.distance=Q,fe.coneCos=Math.cos(z.angle),fe.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),fe.decay=z.decay,n.spot[M]=fe;let ce=z.shadow;if(z.map&&(n.spotLightMap[R]=z.map,R++,ce.updateMatrices(z),z.castShadow&&D++),n.spotLightMatrix[M]=ce.matrix,z.castShadow){let ue=t.get(z);ue.shadowIntensity=ce.intensity,ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize=ce.mapSize,n.spotShadow[M]=ue,n.spotShadowMap[M]=j,x++}M++}else if(z.isRectAreaLight){let fe=e.get(z);fe.color.copy(N).multiplyScalar(K),fe.halfWidth.set(z.width*.5,0,0),fe.halfHeight.set(0,z.height*.5,0),n.rectArea[T]=fe,T++}else if(z.isPointLight){let fe=e.get(z);if(fe.color.copy(z.color).multiplyScalar(z.intensity),fe.distance=z.distance,fe.decay=z.decay,z.castShadow){let ce=z.shadow,ue=t.get(z);ue.shadowIntensity=ce.intensity,ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize=ce.mapSize,ue.shadowCameraNear=ce.camera.near,ue.shadowCameraFar=ce.camera.far,n.pointShadow[y]=ue,n.pointShadowMap[y]=j,n.pointShadowMatrix[y]=z.shadow.matrix,b++}n.point[y]=fe,y++}else if(z.isHemisphereLight){let fe=e.get(z);fe.skyColor.copy(z.color).multiplyScalar(K),fe.groundColor.copy(z.groundColor).multiplyScalar(K),n.hemi[w]=fe,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==y||P.spotLength!==M||P.rectAreaLength!==T||P.hemiLength!==w||P.numSunShadows!==f||P.numDirectionalShadows!==C||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=y,n.hemi.length=w,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+R-D,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=D,P.sunLength=p,P.directionalLength=m,P.pointLength=y,P.spotLength=M,P.rectAreaLength=T,P.hemiLength=w,P.numSunShadows=f,P.numDirectionalShadows=C,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=R,n.version=NM++)}function l(c,h){let u=0,d=0,p=0,f=0,g=0,m=0,y=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let w=c[M];if(w.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(y),u++}else if(w.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(y),d++}else if(w.isSpotLight){let C=n.spot[f];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(y),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(y),f++}else if(w.isRectAreaLight){let C=n.rectArea[g];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(y),o.identity(),r.copy(w.matrixWorld),r.premultiply(y),o.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(y),p++}else if(w.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(y),m++}}}return{setup:a,setupView:l,state:n}}function Zp(i){let e=new UM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function OM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zp(i),e.set(s,[a])):r>=o.length?(a=new Zp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var FM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BM=`uniform sampler2D shadow_pass;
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
}`,zM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],$M=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Jp=new St,Ko=new X,Ru=new X;function HM(i,e,t){let n=new qi,s=new ke,r=new ke,o=new It,a=new _l,l=new Ml,c={},h=t.maxTextureSize,u={[es]:pn,[pn]:es,[mn]:mn},d=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:FM,fragmentShader:BM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Ot;f.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Qe(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let y=this.type;this.render=function(b,x,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Vf&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws);let D=i.getRenderTarget(),P=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Di),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=y!==this.type;z&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(K=>K.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,K=b.length;N<K;N++){let Q=b[N],j=Q.shadow;if(j===void 0){Ze("WebGLShadowMap:",Q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let fe=j.getFrameExtents();s.multiply(fe),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/fe.x),s.x=r.x*fe.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/fe.y),s.y=r.y*fe.y,j.mapSize.y=r.y));let ce=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=ce,j.map===null||z===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===br){if(Q.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Gt(s.x,s.y,{format:ns,type:tn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),j.map.texture.name=Q.name+".shadowMap",j.map.depthTexture=new Li(s.x,s.y,In),j.map.depthTexture.name=Q.name+".shadowMapDepth",j.map.depthTexture.format=hi,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ut,j.map.depthTexture.magFilter=Ut}else Q.isPointLight?(j.map=new Qo(s.x),j.map.depthTexture=new Mo(s.x,Qn)):(j.map=new Gt(s.x,s.y),j.map.depthTexture=new Li(s.x,s.y,Qn)),j.map.depthTexture.name=Q.name+".shadowMap",j.map.depthTexture.format=hi,this.type===ws?(j.map.depthTexture.compareFunction=ce?pu:fu,j.map.depthTexture.minFilter=Rn,j.map.depthTexture.magFilter=Rn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Ut,j.map.depthTexture.magFilter=Ut);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let ue=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();Q.isPointLight!==!0&&j.updateMatrices(Q,R);let Se=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:R.layers;for(let Re=0;Re<ue;Re++){let Je=j.getCamera(Re);if(Q.isPointLight){let he=j.camera,_e=j.matrix,Pe=Q.distance||he.far;Pe!==he.far&&(he.far=Pe,he.updateProjectionMatrix()),Ko.setFromMatrixPosition(Q.matrixWorld),he.position.copy(Ko),Ru.copy(he.position),Ru.add(zM[Re]),he.up.copy($M[Re]),he.lookAt(Ru),he.updateMatrixWorld(),_e.makeTranslation(-Ko.x,-Ko.y,-Ko.z),Jp.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Jp,he.coordinateSystem,he.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(j.map),i.clear());let he=j.getViewport(Re);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),V.viewport(o)}n=j.getFrustum(Re),w(x,R,Je,Q,Se,this.type)}j.isPointLightShadow!==!0&&this.type===br&&M(j,R),j.needsUpdate=!1}y=this.type,m.needsUpdate=!1,i.setRenderTarget(D,P,H)};function M(b,x){let R=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Gt(s.x,s.y,{format:ns,type:tn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,R,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,R,p,g,null)}function T(b,x,R,D){let P=null,H=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(H!==void 0)P=H;else if(P=R.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=P.uuid,z=x.uuid,N=c[V];N===void 0&&(N={},c[V]=N);let K=N[z];K===void 0&&(K=P.clone(),N[z]=K,x.addEventListener("dispose",C)),P=K}if(P.visible=x.visible,P.wireframe=x.wireframe,D===br?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,R.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=i.properties.get(P);V.light=R}return P}function w(b,x,R,D,P,H){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&H===br)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let N=e.update(b),K=b.material;if(Array.isArray(K)){let Q=N.groups;for(let j=0,fe=Q.length;j<fe;j++){let ce=Q[j],ue=K[ce.materialIndex];if(ue&&ue.visible){let Se=T(b,ue,D,H);b.onBeforeShadow(i,b,x,R,N,Se,ce),i.renderBufferDirect(R,null,N,Se,b,ce),b.onAfterShadow(i,b,x,R,N,Se,ce)}}}else if(K.visible){let Q=T(b,K,D,H);b.onBeforeShadow(i,b,x,R,N,Q,null),i.renderBufferDirect(R,null,N,Q,b,null),b.onAfterShadow(i,b,x,R,N,Q,null)}}let z=b.children;for(let N=0,K=z.length;N<K;N++)w(z[N],x,R,D,P,H)}function C(b){b.target.removeEventListener("dispose",C);for(let R in c){let D=c[R],P=b.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function GM(i,e){function t(){let O=!1,le=new It,ve=null,E=new It(0,0,0,0);return{setMask:function(L){ve!==L&&!O&&(i.colorMask(L,L,L,L),ve=L)},setLocked:function(L){O=L},setClear:function(L,F,ee,W,xe){xe===!0&&(L*=W,F*=W,ee*=W),le.set(L,F,ee,W),E.equals(le)===!1&&(i.clearColor(L,F,ee,W),E.copy(le))},reset:function(){O=!1,ve=null,E.set(-1,0,0,0)}}}function n(){let O=!1,le=!1,ve=null,E=null,L=null;return{setReversed:function(F){if(le!==F){let ee=e.get("EXT_clip_control");F?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),le=F;let W=L;L=null,this.setClear(W)}},getReversed:function(){return le},setTest:function(F){F?be(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(F){ve!==F&&!O&&(i.depthMask(F),ve=F)},setFunc:function(F){if(le&&(F=bp[F]),E!==F){switch(F){case al:i.depthFunc(i.NEVER);break;case ll:i.depthFunc(i.ALWAYS);break;case cl:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case hl:i.depthFunc(i.EQUAL);break;case ul:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case fl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}E=F}},setLocked:function(F){O=F},setClear:function(F){L!==F&&(L=F,le&&(F=1-F),i.clearDepth(F))},reset:function(){O=!1,ve=null,E=null,L=null,le=!1}}}function s(){let O=!1,le=null,ve=null,E=null,L=null,F=null,ee=null,W=null,xe=null;return{setTest:function(me){O||(me?be(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(me){le!==me&&!O&&(i.stencilMask(me),le=me)},setFunc:function(me,ge,pe){(ve!==me||E!==ge||L!==pe)&&(i.stencilFunc(me,ge,pe),ve=me,E=ge,L=pe)},setOp:function(me,ge,pe){(F!==me||ee!==ge||W!==pe)&&(i.stencilOp(me,ge,pe),F=me,ee=ge,W=pe)},setLocked:function(me){O=me},setClear:function(me){xe!==me&&(i.clearStencil(me),xe=me)},reset:function(){O=!1,le=null,ve=null,E=null,L=null,F=null,ee=null,W=null,xe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],g=null,m=!1,y=null,M=null,T=null,w=null,C=null,b=null,x=null,R=new $e(0,0,0),D=0,P=!1,H=null,V=null,z=null,N=null,K=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,fe=0,ce=i.getParameter(i.VERSION);ce.indexOf("WebGL")!==-1?(fe=parseFloat(/^WebGL (\d)/.exec(ce)[1]),j=fe>=1):ce.indexOf("OpenGL ES")!==-1&&(fe=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),j=fe>=2);let ue=null,Se={},Re=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),he=new It().fromArray(Re),_e=new It().fromArray(Je);function Pe(O,le,ve,E){let L=new Uint8Array(4),F=i.createTexture();i.bindTexture(O,F),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<ve;ee++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,E,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(le+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return F}let De={};De[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(i.DEPTH_TEST),o.setFunc(or),lt(!1),Jt(eu),be(i.CULL_FACE),_t(Di);function be(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Ve(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function yt(O,le){return O===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===le&&d[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),d[i.DRAW_FRAMEBUFFER]=le,d[i.READ_FRAMEBUFFER]=le,!0):d[O]===le?!1:(i.bindFramebuffer(O,le),d[O]=le,!0)}function Be(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),d[O]||null}function it(O,le){let ve=f,E=!1;if(O){ve=p.get(le),ve===void 0&&(ve=[],p.set(le,ve));let L=O.textures;if(ve.length!==L.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let F=0,ee=L.length;F<ee;F++)ve[F]=i.COLOR_ATTACHMENT0+F;ve.length=L.length,E=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,E=!0);E&&i.drawBuffers(ve)}function Ue(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Xe={[Ts]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};Xe[Yf]=i.MIN,Xe[Zf]=i.MAX;let vt={[Jf]:i.ZERO,[Kf]:i.ONE,[jf]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[sp]:i.SRC_ALPHA_SATURATE,[np]:i.DST_COLOR,[ep]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[su]:i.ONE_MINUS_SRC_ALPHA,[ip]:i.ONE_MINUS_DST_COLOR,[tp]:i.ONE_MINUS_DST_ALPHA,[rp]:i.CONSTANT_COLOR,[op]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[lp]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(O,le,ve,E,L,F,ee,W,xe,me){if(O===Di){m===!0&&(Ve(i.BLEND),m=!1);return}if(m===!1&&(be(i.BLEND),m=!0),O!==Wf){if(O!==y||me!==P){if((M!==Ts||C!==Ts)&&(i.blendEquation(i.FUNC_ADD),M=Ts,C=Ts),me)switch(O){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFunc(i.ONE,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",O);break}else switch(O){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tu:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",O);break}T=null,w=null,b=null,x=null,R.set(0,0,0),D=0,y=O,P=me}return}L=L||le,F=F||ve,ee=ee||E,(le!==M||L!==C)&&(i.blendEquationSeparate(Xe[le],Xe[L]),M=le,C=L),(ve!==T||E!==w||F!==b||ee!==x)&&(i.blendFuncSeparate(vt[ve],vt[E],vt[F],vt[ee]),T=ve,w=E,b=F,x=ee),(W.equals(R)===!1||xe!==D)&&(i.blendColor(W.r,W.g,W.b,xe),R.copy(W),D=xe),y=O,P=!1}function Zt(O,le){O.side===mn?Ve(i.CULL_FACE):be(i.CULL_FACE);let ve=O.side===pn;le&&(ve=!ve),lt(ve),O.blending===wr&&O.transparent===!1?_t(Di):_t(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let E=O.stencilWrite;a.setTest(E),E&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Rt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?be(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(O){H!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),H=O)}function Jt(O){O!==Hf?(be(i.CULL_FACE),O!==V&&(O===eu?i.cullFace(i.BACK):O===Gf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),V=O}function Tt(O){O!==z&&(j&&i.lineWidth(O),z=O)}function Rt(O,le,ve){O?(be(i.POLYGON_OFFSET_FILL),(N!==le||K!==ve)&&(N=le,K=ve,o.getReversed()&&(le=-le,ve=-ve),i.polygonOffset(le,ve))):Ve(i.POLYGON_OFFSET_FILL)}function Bt(O){O?be(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function kt(O){O===void 0&&(O=i.TEXTURE0+Q-1),ue!==O&&(i.activeTexture(O),ue=O)}function G(O,le,ve){ve===void 0&&(ue===null?ve=i.TEXTURE0+Q-1:ve=ue);let E=Se[ve];E===void 0&&(E={type:void 0,texture:void 0},Se[ve]=E),(E.type!==O||E.texture!==le)&&(ue!==ve&&(i.activeTexture(ve),ue=ve),i.bindTexture(O,le||De[O]),E.type=O,E.texture=le)}function Ht(){let O=Se[ue];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ft(){try{i.compressedTexImage2D(...arguments)}catch(O){We("WebGLState:",O)}}function je(){try{i.compressedTexImage3D(...arguments)}catch(O){We("WebGLState:",O)}}function J(){try{i.texSubImage2D(...arguments)}catch(O){We("WebGLState:",O)}}function se(){try{i.texSubImage3D(...arguments)}catch(O){We("WebGLState:",O)}}function ye(){try{i.compressedTexSubImage2D(...arguments)}catch(O){We("WebGLState:",O)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(O){We("WebGLState:",O)}}function I(){try{i.texStorage2D(...arguments)}catch(O){We("WebGLState:",O)}}function S(){try{i.texStorage3D(...arguments)}catch(O){We("WebGLState:",O)}}function U(){try{i.texImage2D(...arguments)}catch(O){We("WebGLState:",O)}}function Z(){try{i.texImage3D(...arguments)}catch(O){We("WebGLState:",O)}}function B(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function q(O,le){u[O]!==le&&(i.pixelStorei(O,le),u[O]=le)}function de(O){he.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),he.copy(O))}function re(O){_e.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),_e.copy(O))}function oe(O,le){let ve=c.get(le);ve===void 0&&(ve=new WeakMap,c.set(le,ve));let E=ve.get(O);E===void 0&&(E=i.getUniformBlockIndex(le,O.name),i.uniformBlockBinding(le,E,E),ve.set(O,E))}function Me(O,le,ve){let L=c.get(le).get(O);l[L]!==ve&&(i.bindBufferBase(i.UNIFORM_BUFFER,L,ve),l[L]=ve)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ue=null,Se={},d={},l={},p=new WeakMap,f=[],g=null,m=!1,y=null,M=null,T=null,w=null,C=null,b=null,x=null,R=new $e(0,0,0),D=0,P=!1,H=null,V=null,z=null,N=null,K=null,he.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:be,disable:Ve,bindFramebuffer:yt,getBoundFramebuffer:Be,drawBuffers:it,useProgram:Ue,setBlending:_t,setMaterial:Zt,setFlipSided:lt,setCullFace:Jt,setLineWidth:Tt,setPolygonOffset:Rt,setScissorTest:Bt,activeTexture:kt,bindTexture:G,unbindTexture:Ht,compressedTexImage2D:ft,compressedTexImage3D:je,texImage2D:U,texImage3D:Z,pixelStorei:q,getParameter:B,updateUBOMapping:oe,uniformBlockBinding:Me,texStorage2D:I,texStorage3D:S,texSubImage2D:J,texSubImage3D:se,compressedTexSubImage2D:ye,compressedTexSubImage3D:ne,scissor:de,viewport:re,reset:Ne}}function VM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,g=new FinalizationRegistry(I=>f.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,S){return m?new OffscreenCanvas(I,S):ho("canvas")}function M(I,S,U){let Z=1,B=ne(I);if((B.width>U||B.height>U)&&(Z=U/Math.max(B.width,B.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let q=Math.floor(Z*B.width),de=Math.floor(Z*B.height);d===void 0&&(d=y(q,de));let re=S?y(q,de):d;return re.width=q,re.height=de,re.getContext("2d").drawImage(I,0,0,q,de),Ze("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+q+"x"+de+")."),re}else return"data"in I&&Ze("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),I;return I}function T(I){return I.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,S,U,Z,B,q=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let de;Z&&(de=e.get("EXT_texture_norm16"),de||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=S;if(S===i.RED&&(U===i.FLOAT&&(re=i.R32F),U===i.HALF_FLOAT&&(re=i.R16F),U===i.UNSIGNED_BYTE&&(re=i.R8),U===i.UNSIGNED_SHORT&&de&&(re=de.R16_EXT),U===i.SHORT&&de&&(re=de.R16_SNORM_EXT)),S===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(re=i.R8UI),U===i.UNSIGNED_SHORT&&(re=i.R16UI),U===i.UNSIGNED_INT&&(re=i.R32UI),U===i.BYTE&&(re=i.R8I),U===i.SHORT&&(re=i.R16I),U===i.INT&&(re=i.R32I)),S===i.RG&&(U===i.FLOAT&&(re=i.RG32F),U===i.HALF_FLOAT&&(re=i.RG16F),U===i.UNSIGNED_BYTE&&(re=i.RG8),U===i.UNSIGNED_SHORT&&de&&(re=de.RG16_EXT),U===i.SHORT&&de&&(re=de.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(re=i.RG8UI),U===i.UNSIGNED_SHORT&&(re=i.RG16UI),U===i.UNSIGNED_INT&&(re=i.RG32UI),U===i.BYTE&&(re=i.RG8I),U===i.SHORT&&(re=i.RG16I),U===i.INT&&(re=i.RG32I)),S===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(re=i.RGB8UI),U===i.UNSIGNED_SHORT&&(re=i.RGB16UI),U===i.UNSIGNED_INT&&(re=i.RGB32UI),U===i.BYTE&&(re=i.RGB8I),U===i.SHORT&&(re=i.RGB16I),U===i.INT&&(re=i.RGB32I)),S===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),U===i.UNSIGNED_INT&&(re=i.RGBA32UI),U===i.BYTE&&(re=i.RGBA8I),U===i.SHORT&&(re=i.RGBA16I),U===i.INT&&(re=i.RGBA32I)),S===i.RGB&&(U===i.UNSIGNED_SHORT&&de&&(re=de.RGB16_EXT),U===i.SHORT&&de&&(re=de.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),S===i.RGBA){let oe=q?co:ot.getTransfer(B);U===i.FLOAT&&(re=i.RGBA32F),U===i.HALF_FLOAT&&(re=i.RGBA16F),U===i.UNSIGNED_BYTE&&(re=oe===Mt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&de&&(re=de.RGBA16_EXT),U===i.SHORT&&de&&(re=de.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function x(I,S){let U;return I?S===null||S===Qn||S===Rs?U=i.DEPTH24_STENCIL8:S===In?U=i.DEPTH32F_STENCIL8:S===Tr&&(U=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qn||S===Rs?U=i.DEPTH_COMPONENT24:S===In?U=i.DEPTH_COMPONENT32F:S===Tr&&(U=i.DEPTH_COMPONENT16),U}function R(I,S){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ut&&I.minFilter!==Rn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function D(I){let S=new WeakRef(I);n.get(I).__ref=S,f.add(S),g.register(I,S,S)}function P(I){let S=n.get(I).__ref;S!==void 0&&(f.delete(S),g.unregister(S))}function H(I){z(I.target)}function V(I){N(I.target)}function z(I){I.removeEventListener("dispose",H),P(I),Q(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function N(I){I.removeEventListener("dispose",V),P(I),fe(I)}function K(){for(let I of f){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):z(S))}f.clear(),u.clear()}function Q(I){let S=n.get(I);if(S.__webglInit===void 0)return;let U=I.source,Z=p.get(U);if(Z){let B=Z[S.__cacheKey];B.usedTimes--,B.usedTimes===0&&j(I),Object.keys(Z).length===0&&p.delete(U)}n.remove(I)}function j(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let U=I.source,Z=p.get(U);delete Z[S.__cacheKey],o.memory.textures--}function fe(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let U=I.depthTexture;if(U&&U.renderTarget===I&&z(U),I.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(S.__webglFramebuffer[B]))for(let q=0;q<S.__webglFramebuffer[B].length;q++)i.deleteFramebuffer(S.__webglFramebuffer[B][q]);else i.deleteFramebuffer(S.__webglFramebuffer[B]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[B])}else{if(Array.isArray(S.__webglFramebuffer))for(let B=0;B<S.__webglFramebuffer.length;B++)i.deleteFramebuffer(S.__webglFramebuffer[B]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let B=0;B<S.__webglColorRenderbuffer.length;B++)S.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[B]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Z=I.textures;for(let B=0,q=Z.length;B<q;B++){let de=n.get(Z[B]);de.__webglTexture&&(i.deleteTexture(de.__webglTexture),o.memory.textures--),n.remove(Z[B])}n.remove(I)}let ce=0;function ue(){ce=0}function Se(){return ce}function Re(I){ce=I}function Je(){let I=ce;return I>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),ce+=1,I}function he(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function _e(I,S){let U=n.get(I);if(I.isVideoTexture&&se(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&U.__version!==I.version){let Z=I.image;if(Z===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(U,I,S);return}}else I.isExternalTexture&&(U.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+S)}function Pe(I,S){let U=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&U.__version!==I.version){_t(U,I,S);return}else I.isExternalTexture&&(U.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+S)}function De(I,S){let U=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&U.__version!==I.version){_t(U,I,S);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+S)}function be(I,S){let U=n.get(I);if(I.version>0&&U.__version!==I.version){Zt(U,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+S)}let Ve={[ar]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[pl]:i.MIRRORED_REPEAT},yt={[Ut]:i.NEAREST,[kl]:i.NEAREST_MIPMAP_NEAREST,[ou]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[up]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},Be={[mp]:i.NEVER,[mu]:i.ALWAYS,[gp]:i.LESS,[fu]:i.LEQUAL,[yp]:i.EQUAL,[pu]:i.GEQUAL,[vp]:i.GREATER,[xp]:i.NOTEQUAL};function it(I,S){let U=S.magFilter,Z=S.minFilter;if(S.type===In&&S.format!==hi&&S.format!==yi&&e.has("OES_texture_float_linear")===!1&&((U!==Ut||Z!==Ut&&Z!==kl)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Ut,Z=Z!==Ut&&Z!==Rn&&S.mipmaps.length>0?kl:Ut),i.texParameteri(I,i.TEXTURE_WRAP_S,Ve[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ve[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ve[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,yt[U]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,yt[Z]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Be[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ut||S.minFilter!==ou&&S.minFilter!==As||S.type===In&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ue(I,S){let U=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",H),D(S));let Z=S.source,B=p.get(Z);B===void 0&&(B={},p.set(Z,B));let q=he(S);if(q!==I.__cacheKey){B[q]===void 0&&(B[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),B[q].usedTimes++;let de=B[I.__cacheKey];de!==void 0&&(B[I.__cacheKey].usedTimes--,de.usedTimes===0&&j(S)),I.__cacheKey=q,I.__webglTexture=B[q].texture}return U}function Xe(I,S,U){return Math.floor(Math.floor(I/U)/S)}function vt(I,S,U,Z){let q=I.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,U,Z,S.data);else{q.sort((Ne,O)=>Ne.start-O.start);let de=0;for(let Ne=1;Ne<q.length;Ne++){let O=q[de],le=q[Ne],ve=O.start+O.count,E=Xe(le.start,S.width,4),L=Xe(O.start,S.width,4);le.start<=ve+1&&E===L&&Xe(le.start+le.count-1,S.width,4)===E?O.count=Math.max(O.count,le.start+le.count-O.start):(++de,q[de]=le)}q.length=de+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ne=0,O=q.length;Ne<O;Ne++){let le=q[Ne],ve=Math.floor(le.start/4),E=Math.ceil(le.count/4),L=ve%S.width,F=Math.floor(ve/S.width),ee=E,W=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,L),t.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,L,F,ee,W,U,Z,S.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function _t(I,S,U){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);let B=Ue(I,S),q=S.source;t.bindTexture(Z,I.__webglTexture,i.TEXTURE0+U);let de=n.get(q);if(q.version!==de.__version||B===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let W=ot.getPrimaries(ot.workingColorSpace),xe=S.colorSpace===ki?null:ot.getPrimaries(S.colorSpace),me=S.colorSpace===ki||W===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let oe=M(S.image,!1,s.maxTextureSize);oe=ye(S,oe);let Me=r.convert(S.format,S.colorSpace),Ne=r.convert(S.type),O=b(S.internalFormat,Me,Ne,S.normalized,S.colorSpace,S.isVideoTexture);it(Z,S);let le,ve=S.mipmaps,E=S.isVideoTexture!==!0,L=de.__version===void 0||B===!0,F=q.dataReady,ee=R(S,oe);if(S.isDepthTexture)O=x(S.format===yi,S.type),L&&(E?t.texStorage2D(i.TEXTURE_2D,1,O,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,O,oe.width,oe.height,0,Me,Ne,null));else if(S.isDataTexture)if(ve.length>0){E&&L&&t.texStorage2D(i.TEXTURE_2D,ee,O,ve[0].width,ve[0].height);for(let W=0,xe=ve.length;W<xe;W++)le=ve[W],E?F&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,le.width,le.height,Me,Ne,le.data):t.texImage2D(i.TEXTURE_2D,W,O,le.width,le.height,0,Me,Ne,le.data);S.generateMipmaps=!1}else E?(L&&t.texStorage2D(i.TEXTURE_2D,ee,O,oe.width,oe.height),F&&vt(S,oe,Me,Ne)):t.texImage2D(i.TEXTURE_2D,0,O,oe.width,oe.height,0,Me,Ne,oe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){E&&L&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ee,O,ve[0].width,ve[0].height,oe.depth);for(let W=0,xe=ve.length;W<xe;W++)if(le=ve[W],S.format!==ei)if(Me!==null)if(E){if(F)if(S.layerUpdates.size>0){let me=Mu(le.width,le.height,S.format,S.type);for(let ge of S.layerUpdates){let pe=le.data.subarray(ge*me/le.data.BYTES_PER_ELEMENT,(ge+1)*me/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ge,le.width,le.height,1,Me,pe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,le.width,le.height,oe.depth,Me,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,O,le.width,le.height,oe.depth,0,le.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else E?F&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,le.width,le.height,oe.depth,Me,Ne,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,O,le.width,le.height,oe.depth,0,Me,Ne,le.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{E&&L&&t.texStorage2D(i.TEXTURE_2D,ee,O,ve[0].width,ve[0].height);for(let W=0,xe=ve.length;W<xe;W++)le=ve[W],S.format!==ei?Me!==null?E?F&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,le.width,le.height,Me,le.data):t.compressedTexImage2D(i.TEXTURE_2D,W,O,le.width,le.height,0,le.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):E?F&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,le.width,le.height,Me,Ne,le.data):t.texImage2D(i.TEXTURE_2D,W,O,le.width,le.height,0,Me,Ne,le.data)}else if(S.isDataArrayTexture)if(E){if(L&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ee,O,oe.width,oe.height,oe.depth),F)if(S.layerUpdates.size>0){let W=Mu(oe.width,oe.height,S.format,S.type);for(let xe of S.layerUpdates){let me=oe.data.subarray(xe*W/oe.data.BYTES_PER_ELEMENT,(xe+1)*W/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,oe.width,oe.height,1,Me,Ne,me)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Me,Ne,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,oe.width,oe.height,oe.depth,0,Me,Ne,oe.data);else if(S.isData3DTexture)E?(L&&t.texStorage3D(i.TEXTURE_3D,ee,O,oe.width,oe.height,oe.depth),F&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Me,Ne,oe.data)):t.texImage3D(i.TEXTURE_3D,0,O,oe.width,oe.height,oe.depth,0,Me,Ne,oe.data);else if(S.isFramebufferTexture){if(L)if(E)t.texStorage2D(i.TEXTURE_2D,ee,O,oe.width,oe.height);else{let W=oe.width,xe=oe.height;for(let me=0;me<ee;me++)t.texImage2D(i.TEXTURE_2D,me,O,W,xe,0,Me,Ne,null),W>>=1,xe>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let W=i.canvas;if(W.getAttribute("content")!=="drawable"&&W.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==W){W.appendChild(oe),u.add(S),W.onpaint=pe=>{let we=pe.changedElements;for(let qe of u)we.includes(qe.image)&&(qe.needsUpdate=!0)},W.requestPaint();return}let xe;try{xe=W.getElementImageDefaultSize(oe)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;W.requestPaint();return}let me=Math.ceil(xe.width),ge=Math.ceil(xe.height);if(me===0||ge===0)return;(L||I.__width!==me||I.__height!==ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,me,ge,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=me,I.__height=ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:me,height:ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ve.length>0){if(E&&L){let W=ne(ve[0]);t.texStorage2D(i.TEXTURE_2D,ee,O,W.width,W.height)}for(let W=0,xe=ve.length;W<xe;W++)le=ve[W],E?F&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Me,Ne,le):t.texImage2D(i.TEXTURE_2D,W,O,Me,Ne,le);S.generateMipmaps=!1}else if(E){if(L){let W=ne(oe);t.texStorage2D(i.TEXTURE_2D,ee,O,W.width,W.height)}F&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ne,oe)}else t.texImage2D(i.TEXTURE_2D,0,O,Me,Ne,oe);T(S)&&S.mipmapsAutoUpdate===!0&&w(Z),de.__version=q.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Zt(I,S,U){if(S.image.length!==6)return;let Z=Ue(I,S),B=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+U);let q=n.get(B);if(B.version!==q.__version||Z===!0){t.activeTexture(i.TEXTURE0+U);let de=ot.getPrimaries(ot.workingColorSpace),re=S.colorSpace===ki?null:ot.getPrimaries(S.colorSpace),oe=S.colorSpace===ki||de===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Me=S.isCompressedTexture||S.image[0].isCompressedTexture,Ne=S.image[0]&&S.image[0].isDataTexture,O=[];for(let ge=0;ge<6;ge++)!Me&&!Ne?O[ge]=M(S.image[ge],!0,s.maxCubemapSize):O[ge]=Ne?S.image[ge].image:S.image[ge],O[ge]=ye(S,O[ge]);let le=O[0],ve=r.convert(S.format,S.colorSpace),E=r.convert(S.type),L=b(S.internalFormat,ve,E,S.normalized,S.colorSpace),F=S.isVideoTexture!==!0,ee=q.__version===void 0||Z===!0,W=B.dataReady,xe=R(S,le);it(i.TEXTURE_CUBE_MAP,S);let me;if(S.isDepthTexture){if(L=x(S.format===yi,S.type),ee)if(F)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,L,le.width,le.height);else for(let ge=0;ge<6;ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,L,le.width,le.height,0,ve,E,null)}else if(Me){F&&ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,L,le.width,le.height);for(let ge=0;ge<6;ge++){me=O[ge].mipmaps;for(let pe=0;pe<me.length;pe++){let we=me[pe];S.format!==ei?ve!==null?F?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pe,0,0,we.width,we.height,ve,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pe,L,we.width,we.height,0,we.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pe,0,0,we.width,we.height,ve,E,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pe,L,we.width,we.height,0,ve,E,we.data)}}}else{if(me=S.mipmaps,F&&ee){me.length>0&&xe++;let ge=ne(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,L,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Ne){F?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,O[ge].width,O[ge].height,ve,E,O[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,L,O[ge].width,O[ge].height,0,ve,E,O[ge].data);for(let pe=0;pe<me.length;pe++){let qe=me[pe].image[ge].image;F?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pe+1,0,0,qe.width,qe.height,ve,E,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pe+1,L,qe.width,qe.height,0,ve,E,qe.data)}}else{F?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ve,E,O[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,L,ve,E,O[ge]);for(let pe=0;pe<me.length;pe++){let we=me[pe];F?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pe+1,0,0,ve,E,we.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,pe+1,L,ve,E,we.image[ge])}}}T(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),q.__version=B.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function lt(I,S,U,Z,B,q){let de=r.convert(U.format,U.colorSpace),re=r.convert(U.type),oe=b(U.internalFormat,de,re,U.normalized,U.colorSpace),Me=n.get(S),Ne=n.get(U);if(Ne.__renderTarget=S,!Me.__hasExternalTextures){let O=Math.max(1,S.width>>q),le=Math.max(1,S.height>>q);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?t.texImage3D(B,q,oe,O,le,S.depth,0,de,re,null):t.texImage2D(B,q,oe,O,le,0,de,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),J(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,B,Ne.__webglTexture,0,je(S)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,B,Ne.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(I,S,U){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let Z=S.depthTexture,B=Z&&Z.isDepthTexture?Z.type:null,q=x(S.stencilBuffer,B),de=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;J(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(S),q,S.width,S.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(S),q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,I)}else{let Z=S.textures;for(let B=0;B<Z.length;B++){let q=Z[B],de=r.convert(q.format,q.colorSpace),re=r.convert(q.type),oe=b(q.internalFormat,de,re,q.normalized,q.colorSpace);J(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(S),oe,S.width,S.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(I,S,U){let Z=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=n.get(S.depthTexture);B.__renderTarget=S;let q=Z?S.depthTexture.image[0]:S.depthTexture.image;(!B.__webglTexture||q.width!==S.width||q.height!==S.height)&&(q.width=S.width,q.height=S.height,S.depthTexture.needsUpdate=!0),Z?be(S.depthTexture,0):_e(S.depthTexture,0);let de=B.__webglTexture,re=je(S),oe=Z?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,Me=S.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===hi)J(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,oe,de,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Me,oe,de,0);else if(S.depthTexture.format===yi)J(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,oe,de,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Me,oe,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(I){let S=n.get(I),U=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){let B=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",B)};Z.addEventListener("dispose",B),S.__depthDisposeCallback=B}S.__boundDepthTexture=Z}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(U)for(let Z=0;Z<6;Z++)Tt(S.__webglFramebuffer[Z],I,Z);else I.texture.mipmaps.length>0?Tt(S.__webglFramebuffer[0],I,0):Tt(S.__webglFramebuffer,I,0);else if(U){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),Jt(S.__webglDepthbuffer[Z],I,!1);else{let B=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,q)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Jt(S.__webglDepthbuffer,I,!1);else{let B=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(I,S,U){let Z=n.get(I);S!==void 0&&lt(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Rt(I)}function kt(I){let S=I.texture,U=n.get(I),Z=n.get(S);I.addEventListener("dispose",V),D(I);let B=I.textures,q=I.isWebGLCubeRenderTarget===!0,de=B.length>1;if(de||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,o.memory.textures++),q){U.__webglFramebuffer=[];for(let re=0;re<6;re++)if(S.mipmaps.length>0){U.__webglFramebuffer[re]=[];for(let oe=0;oe<S.mipmaps.length;oe++)U.__webglFramebuffer[re][oe]=i.createFramebuffer()}else U.__webglFramebuffer[re]=i.createFramebuffer()}else{if(S.mipmaps.length>0){U.__webglFramebuffer=[];for(let re=0;re<S.mipmaps.length;re++)U.__webglFramebuffer[re]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(de)for(let re=0,oe=B.length;re<oe;re++){let Me=n.get(B[re]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&J(I)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let re=0;re<B.length;re++){let oe=B[re];U.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[re]);let Me=r.convert(oe.format,oe.colorSpace),Ne=r.convert(oe.type),O=b(oe.internalFormat,Me,Ne,oe.normalized,oe.colorSpace,I.isXRRenderTarget===!0),le=je(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,O,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,U.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(U.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),it(i.TEXTURE_CUBE_MAP,S);for(let re=0;re<6;re++)if(S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)lt(U.__webglFramebuffer[re][oe],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,oe);else lt(U.__webglFramebuffer[re],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);T(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(de){for(let re=0,oe=B.length;re<oe;re++){let Me=B[re],Ne=n.get(Me),O=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Ne.__webglTexture),it(O,Me),lt(U.__webglFramebuffer,I,Me,i.COLOR_ATTACHMENT0+re,O,0),T(Me)&&w(O)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,Z.__webglTexture),it(re,S),S.mipmaps.length>0)for(let oe=0;oe<S.mipmaps.length;oe++)lt(U.__webglFramebuffer[oe],I,S,i.COLOR_ATTACHMENT0,re,oe);else lt(U.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,re,0);T(S)?w(re):S.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Rt(I)}function G(I){let S=I.textures;for(let U=0,Z=S.length;U<Z;U++){let B=S[U];if(T(B)&&B.mipmapsAutoUpdate===!0){let q=C(I),de=n.get(B).__webglTexture;t.bindTexture(q,de),w(q),t.unbindTexture()}}}let Ht=[];function ft(I){if(I.samples>0){if(J(I)===!1){let S=I.textures,U=I.width,Z=I.height,B=i.COLOR_BUFFER_BIT,q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(I),re=S.length>1;if(re)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[Me]);let Ne=n.get(S[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,U,Z,0,0,U,Z,B,i.NEAREST),l===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ht.push(q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,de.__webglColorRenderbuffer[Me]);let Ne=n.get(S[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function je(I){return Math.min(s.maxSamples,I.samples)}function J(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function se(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function ye(I,S){let U=I.colorSpace,Z=I.format,B=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||U!==lo&&U!==ki&&(ot.getTransfer(U)===Mt?(Z!==ei||B!==Ln)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",U)),S}function ne(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=ue,this.getTextureUnits=Se,this.setTextureUnits=Re,this.setTexture2D=_e,this.setTexture2DArray=Pe,this.setTexture3D=De,this.setTextureCube=be,this.rebindTextures=Bt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=J,this.dispose=K}function WM(i,e){function t(n,s=ki){let r,o=ot.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===au)return i.BYTE;if(n===lu)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===Ul)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===du)return i.RGB;if(n===ei)return i.RGBA;if(n===hi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Bl)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===Vo||n===Wo||n===Xo||n===qo)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Gl||n===Vl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===Yo||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Yl)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yo)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ql)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ac)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===yc||n===Zo||n===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var XM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qM=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new So(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Vt({vertexShader:XM,fragmentShader:qM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ou=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,g=typeof XRWebGLBinding<"u",m=new Uu,y={},M=t.getContextAttributes(),T=null,w=null,C=[],b=[],x=new ke,R=null,D=null,P=new dn;P.viewport=new It;let H=new dn;H.viewport=new It;let V=[P,H],z=new Ll,N=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let _e=C[he];return _e===void 0&&(_e=new dr,C[he]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(he){let _e=C[he];return _e===void 0&&(_e=new dr,C[he]=_e),_e.getGripSpace()},this.getHand=function(he){let _e=C[he];return _e===void 0&&(_e=new dr,C[he]=_e),_e.getHandSpace()};function Q(he){let _e=b.indexOf(he.inputSource);if(_e===-1)return;let Pe=C[_e];Pe!==void 0&&(Pe.update(he.inputSource,he.frame,c||o),Pe.dispatchEvent({type:he.type,data:he.inputSource}))}function j(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",fe);for(let he=0;he<C.length;he++){let _e=b[he];_e!==null&&(b[he]=null,C[he].disconnect(_e))}N=null,K=null,m.reset();for(let he in y)delete y[he];if(e.setRenderTarget(T),p=null,d=null,u=null,s=null,w=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(x.width,x.height,!1),D!==null){let he=D.camera;he.fov=D.fov,he.zoom=D.zoom,he.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){r=he,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){a=he,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(he){c=he},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(he){if(s=he,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",j),s.addEventListener("inputsourceschange",fe),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,De=null,be=null;M.depth&&(be=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=M.stencil?yi:hi,De=M.stencil?Rs:Qn);let Ve={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Gt(d.textureWidth,d.textureHeight,{format:ei,type:Ln,depthTexture:new Li(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Gt(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function fe(he){for(let _e=0;_e<he.removed.length;_e++){let Pe=he.removed[_e],De=b.indexOf(Pe);De>=0&&(b[De]=null,C[De].disconnect(Pe))}for(let _e=0;_e<he.added.length;_e++){let Pe=he.added[_e],De=b.indexOf(Pe);if(De===-1){for(let Ve=0;Ve<C.length;Ve++)if(Ve>=b.length){b.push(Pe),De=Ve;break}else if(b[Ve]===null){b[Ve]=Pe,De=Ve;break}if(De===-1)break}let be=C[De];be&&be.connect(Pe)}}function ce(he,_e){_e===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(_e.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(s===null)return;let _e=he.near,Pe=he.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(Pe=m.depthFar)),z.near=H.near=P.near=_e,z.far=H.far=P.far=Pe,(N!==z.near||K!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),N=z.near,K=z.far),z.layers.mask=he.layers.mask|6,P.layers.mask=z.layers.mask&-5,H.layers.mask=z.layers.mask&-3;let De=he.parent,be=z.cameras;ce(z,De);for(let Ve=0;Ve<be.length;Ve++)ce(be[Ve],De);z.projectionMatrix.copy(P.projectionMatrix),z.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&he.isPerspectiveCamera&&(D={camera:he,fov:he.fov,zoom:he.zoom}),ue(he,z,De)};function ue(he,_e,Pe){Pe===null?he.matrix.copy(_e.matrixWorld):(he.matrix.copy(Pe.matrixWorld),he.matrix.invert(),he.matrix.multiply(_e.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(_e.projectionMatrix),he.projectionMatrixInverse.copy(_e.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=fo*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(he){l=he,d!==null&&(d.fixedFoveation=he),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=he)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(he){return y[he]};let Se=null;function Re(he,_e){if(h=_e.getViewerPose(c||o),f=_e,h!==null){let Pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let De=!1;Pe.length!==z.cameras.length&&(z.cameras.length=0,De=!0);for(let Be=0;Be<Pe.length;Be++){let it=Pe[Be],Ue=null;if(p!==null)Ue=p.getViewport(it);else{let vt=u.getViewSubImage(d,it);Ue=vt.viewport,Be===0&&(e.setRenderTargetTextures(w,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(w))}let Xe=V[Be];Xe===void 0&&(Xe=new dn,Xe.layers.enable(Be),Xe.viewport=new It,V[Be]=Xe),Xe.matrix.fromArray(it.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(it.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Be===0&&(z.matrix.copy(Xe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),De===!0&&z.cameras.push(Xe)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let Be=u.getDepthInformation(Pe[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(be&&be.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let Be=0;Be<Pe.length;Be++){let it=Pe[Be].camera;if(it){let Ue=y[it];Ue||(Ue=new So,y[it]=Ue);let Xe=u.getCameraImage(it);Ue.sourceTexture=Xe}}}}for(let Pe=0;Pe<C.length;Pe++){let De=b[Pe],be=C[Pe];De!==null&&be!==void 0&&be.update(De,_e,c||o)}Se&&Se(he,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),f=null}let Je=new Kp;Je.setAnimationLoop(Re),this.setAnimationLoop=function(he){Se=he},this.dispose=function(){}}},YM=new St,am=new Ke;am.set(-1,0,0,0,1,0,0,0,1);function ZM(i,e){function t(m,y){m.matrixAutoUpdate===!0&&m.updateMatrix(),y.value.copy(m.matrix)}function n(m,y){y.color.getRGB(m.fogColor.value,vu(i)),y.isFog?(m.fogNear.value=y.near,m.fogFar.value=y.far):y.isFogExp2&&(m.fogDensity.value=y.density)}function s(m,y,M,T,w){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?r(m,y):y.isMeshLambertMaterial?(r(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(r(m,y),u(m,y)):y.isMeshPhongMaterial?(r(m,y),h(m,y),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(r(m,y),d(m,y),y.isMeshPhysicalMaterial&&p(m,y,w)):y.isMeshMatcapMaterial?(r(m,y),f(m,y)):y.isMeshDepthMaterial?r(m,y):y.isMeshDistanceMaterial?(r(m,y),g(m,y)):y.isMeshNormalMaterial?r(m,y):y.isLineBasicMaterial?(o(m,y),y.isLineDashedMaterial&&a(m,y)):y.isPointsMaterial?l(m,y,M,T):y.isSpriteMaterial?c(m,y):y.isShadowMaterial?(m.color.value.copy(y.color),m.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function r(m,y){m.opacity.value=y.opacity,y.color&&m.diffuse.value.copy(y.color),y.emissive&&m.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(m.map.value=y.map,t(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.bumpMap&&(m.bumpMap.value=y.bumpMap,t(y.bumpMap,m.bumpMapTransform),m.bumpScale.value=y.bumpScale,y.side===pn&&(m.bumpScale.value*=-1)),y.normalMap&&(m.normalMap.value=y.normalMap,t(y.normalMap,m.normalMapTransform),m.normalScale.value.copy(y.normalScale),y.side===pn&&m.normalScale.value.negate()),y.displacementMap&&(m.displacementMap.value=y.displacementMap,t(y.displacementMap,m.displacementMapTransform),m.displacementScale.value=y.displacementScale,m.displacementBias.value=y.displacementBias),y.emissiveMap&&(m.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,m.emissiveMapTransform)),y.specularMap&&(m.specularMap.value=y.specularMap,t(y.specularMap,m.specularMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest);let M=e.get(y),T=M.envMap,w=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(am),m.reflectivity.value=y.reflectivity,m.ior.value=y.ior,m.refractionRatio.value=y.refractionRatio),y.lightMap&&(m.lightMap.value=y.lightMap,m.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,m.lightMapTransform)),y.aoMap&&(m.aoMap.value=y.aoMap,m.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,m.aoMapTransform))}function o(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,y.map&&(m.map.value=y.map,t(y.map,m.mapTransform))}function a(m,y){m.dashSize.value=y.dashSize,m.totalSize.value=y.dashSize+y.gapSize,m.scale.value=y.scale}function l(m,y,M,T){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.size.value=y.size*M,m.scale.value=T*.5,y.map&&(m.map.value=y.map,t(y.map,m.uvTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function c(m,y){m.diffuse.value.copy(y.color),m.opacity.value=y.opacity,m.rotation.value=y.rotation,y.map&&(m.map.value=y.map,t(y.map,m.mapTransform)),y.alphaMap&&(m.alphaMap.value=y.alphaMap,t(y.alphaMap,m.alphaMapTransform)),y.alphaTest>0&&(m.alphaTest.value=y.alphaTest)}function h(m,y){m.specular.value.copy(y.specular),m.shininess.value=Math.max(y.shininess,1e-4)}function u(m,y){y.gradientMap&&(m.gradientMap.value=y.gradientMap)}function d(m,y){m.metalness.value=y.metalness,y.metalnessMap&&(m.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,m.metalnessMapTransform)),m.roughness.value=y.roughness,y.roughnessMap&&(m.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,m.roughnessMapTransform)),y.envMap&&(m.envMapIntensity.value=y.envMapIntensity)}function p(m,y,M){m.ior.value=y.ior,y.diffuseRoughness>0&&(m.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),y.sheen>0&&(m.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),m.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(m.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,m.sheenColorMapTransform)),y.sheenRoughnessMap&&(m.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,m.sheenRoughnessMapTransform))),y.clearcoat>0&&(m.clearcoat.value=y.clearcoat,m.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(m.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,m.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(m.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===pn&&m.clearcoatNormalScale.value.negate())),y.dispersion>0&&(m.dispersion.value=y.dispersion),y.retroreflectivity>0&&(m.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(m.iridescence.value=y.iridescence,m.iridescenceIOR.value=y.iridescenceIOR,m.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(m.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,m.iridescenceMapTransform)),y.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),y.transmission>0&&(m.transmission.value=y.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),y.transmissionMap&&(m.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,m.transmissionMapTransform)),m.thickness.value=y.thickness,y.thicknessMap&&(m.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=y.attenuationDistance,m.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(m.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(m.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=y.specularIntensity,m.specularColor.value.copy(y.specularColor),y.specularColorMap&&(m.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,m.specularColorMapTransform)),y.specularIntensityMap&&(m.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,y){y.matcap&&(m.matcap.value=y.matcap)}function g(m,y){let M=e.get(y).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function JM(i,e,t,n){let s={},r={};function o(M,T){let w=T.program;n.uniformBlockBinding(M,w,s[M.id])}function a(M,T){let w=s[M.id];w===void 0&&(f(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",m));let C=T.program;n.updateUBOMapping(M,C);let b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let T=i.createBuffer(),w=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],w=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,x=w.length;b<x;b++){let R=w[b];if(Array.isArray(R))for(let D=0,P=R.length;D<P;D++)h(R[D],b,D,C);else h(R,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,w,C){if(d(M,T,w,C)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let R=0;for(let D=0;D<x.length;D++){let P=x[D],H=g(P,!0);u(P,M.__data,R),R+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function u(M,T,w){typeof M=="number"||typeof M=="boolean"?T[w]=M:M.isMatrix3?(T[w]=M.elements[0],T[w+1]=M.elements[1],T[w+2]=M.elements[2],T[w+3]=0,T[w+4]=M.elements[3],T[w+5]=M.elements[4],T[w+6]=M.elements[5],T[w+7]=0,T[w+8]=M.elements[6],T[w+9]=M.elements[7],T[w+10]=M.elements[8],T[w+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-w),w):M.toArray(T,w)}function d(M,T,w,C){let b=M.value,x=T+"_"+w;if(Array.isArray(b)){C[x]===void 0&&(C[x]=[]);let R=C[x],D=!1;for(let P=0;P<b.length;P++)p(b[P],R,P)===!0&&(D=!0);return D}return p(b,C,x)}function p(M,T,w){if(T[w]===void 0)return typeof M=="number"||typeof M=="boolean"?T[w]=M:ArrayBuffer.isView(M)?T[w]=M.slice():T[w]=M.clone(),!0;{let C=T[w];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return T[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function f(M){let T=M.uniforms,w=0,C=16;for(let x=0,R=T.length;x<R;x++){let D=Array.isArray(T[x])?T[x]:[T[x]];for(let P=0,H=D.length;P<H;P++){let V=D[P],z=Array.isArray(V.value)?V.value:[V.value],N=Array.isArray(T[x])||Array.isArray(V.value),K=w;for(let j=0,fe=z.length;j<fe;j++){let ce=z[j],ue=g(ce,N),Se=w%C,Re=Se%ue.boundary,Je=Se+Re;w+=Re,Je!==0&&C-Je<ue.storage&&(w+=C-Je),j===0&&(K=w),w+=ue.storage}let Q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Q((w-K)/Float32Array.BYTES_PER_ELEMENT),V.__offset=K}}let b=w%C;return b>0&&(w+=C-b),M.__size=w,M.__cache={},this}function g(M,T){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(M){let T=M.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function y(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:y}}var KM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;function jM(){return vi===null&&(vi=new yo(KM,16,16,ns,tn),vi.name="DFG_LUT",vi.minFilter=Rn,vi.magFilter=Rn,vi.wrapS=li,vi.wrapT=li,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var Tc=class{constructor(e={}){let{canvas:t=_p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ln}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=p,m=new Set([Hl,$l,zl]),y=new Set([Ln,Qn,Tr,Rs,Ol,Fl]),M=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,x=[],R=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,H=!1,V=null,z=null,N=null,K=null;this._outputColorSpace=cn;let Q=0,j=0,fe=null,ce=-1,ue=null,Se=new It,Re=new It,Je=null,he=new $e(0),_e=0,Pe=t.width,De=t.height,be=1,Ve=null,yt=null,Be=new It(0,0,Pe,De),it=new It(0,0,Pe,De),Ue=!1,Xe=new qi,vt=new xl,_t=!1,Zt=!1,lt=new St,Jt=new X,Tt=new It,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function kt(){return fe===null?be:1}let G=n;function Ht(A,$){return t.getContext(A,$)}let ft,je,J,se,ye,ne,I,S,U,Z,B,q,de,re,oe,Me,Ne,O,le,ve,E,L,F;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",ge,!1),G===null){let $="webgl2";if(G=Ht($,A),G===null)throw Ht($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(A){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),We("WebGLRenderer: "+A.message),A}function ee(){ft=new c_(G),ft.init(),E=new WM(G,ft),je=new jx(G,ft,e,E),J=new GM(G,ft),je.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),z=G.createFramebuffer(),N=G.createFramebuffer(),K=G.createFramebuffer(),se=new d_(G),ye=new CM,ne=new VM(G,ft,J,ye,je,E,se),I=new l_(P),S=new uy(G),L=new Jx(G,S),U=new h_(G,S,se,L),Z=new p_(G,U,S,L,se),O=new f_(G,je,ne),oe=new Qx(ye),B=new RM(P,I,ft,je,L,oe),q=new ZM(P,ye),de=new PM,re=new OM(ft),Ne=new Zx(P,I,J,Z,f,l),Me=new HM(P,Z,je),F=new JM(G,se,je,J),le=new Kx(G,ft,se),ve=new u_(G,ft,se),se.programs=B.programs,P.capabilities=je,P.extensions=ft,P.properties=ye,P.renderLists=de,P.shadowMap=Me,P.state=J,P.info=se}g!==Ln&&(D=new g_(g,t.width,t.height,a,s,r));let W=new Ou(P,G);this.xr=W,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=ft.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ft.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(A){A===void 0||A===be||(be=A,this.setSize(Pe,De,!1))},this.getSize=function(A){return A.set(Pe,De)},this.setSize=function(A,$,ae=!0){if(W.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=A,De=$,t.width=Math.floor(A*be),t.height=Math.floor($*be),ae===!0&&(t.style.width=A+"px",t.style.height=$+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,$)},this.getDrawingBufferSize=function(A){return A.set(Pe*be,De*be).floor()},this.setDrawingBufferSize=function(A,$,ae){Pe=A,De=$,be=ae,t.width=Math.floor(A*ae),t.height=Math.floor($*ae),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,$)},this.setEffects=function(A){if(g===Ln){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let $=0;$<A.length;$++)if(A[$].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Se)},this.getViewport=function(A){return A.copy(Be)},this.setViewport=function(A,$,ae,te){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,$,ae,te),J.viewport(Se.copy(Be).multiplyScalar(kt()).round())},this.getScissor=function(A){return A.copy(it)},this.setScissor=function(A,$,ae,te){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,$,ae,te),J.scissor(Re.copy(it).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(A){J.setScissorTest(Ue=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(A=!0,$=!0,ae=!0){let te=0;if(A){let ie=!1;if(fe!==null){let Ee=fe.texture.format;ie=m.has(Ee)}if(ie){let Ee=fe.texture.type,Oe=y.has(Ee),Ae=Ne.getClearColor(),Le=Ne.getClearAlpha(),Ge=Ae.r,Ye=Ae.g,ct=Ae.b;Oe?(M[0]=Ge,M[1]=Ye,M[2]=ct,M[3]=Le,G.clearBufferuiv(G.COLOR,0,M)):(T[0]=Ge,T[1]=Ye,T[2]=ct,T[3]=Le,G.clearBufferiv(G.COLOR,0,T))}else te|=G.COLOR_BUFFER_BIT}$&&(te|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&G.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),D!==null&&D.dispose(),Ne.dispose(),de.dispose(),re.dispose(),ne.dispose(),ye.dispose(),I.dispose(),Z.dispose(),U.dispose(),L.dispose(),F.dispose(),B.dispose(),W.dispose(),W.removeEventListener("sessionstart",on),W.removeEventListener("sessionend",ti),Bn.stop()};function xe(A){A.preventDefault(),uo("WebGLRenderer: Context Lost."),H=!0}function me(){uo("WebGLRenderer: Context Restored."),H=!1;let A=se.autoReset,$=Me.enabled,ae=Me.autoUpdate,te=Me.needsUpdate,ie=Me.type;ee(),se.autoReset=A,Me.enabled=$,Me.autoUpdate=ae,Me.needsUpdate=te,Me.type=ie}function ge(A){We("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function pe(A){let $=A.target;$.removeEventListener("dispose",pe),we($)}function we(A){qe(A),ye.remove(A)}function qe(A){let $=ye.get(A).programs;$!==void 0&&($.forEach(function(ae){B.releaseProgram(ae)}),(A.isShaderMaterial||A.isNodeMaterial)&&B.releaseShaderCache(A))}this.renderBufferDirect=function(A,$,ae,te,ie,Ee){$===null&&($=Rt);let Oe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ae=s0(A,$,ae,te,ie);J.setMaterial(te,Oe);let Le=ae.index,Ge=1;if(te.wireframe===!0){if(Le=U.getWireframeAttribute(ae),Le===void 0)return;Ge=2}let Ye=ae.drawRange,ct=ae.attributes.position,ze=Ye.start*Ge,rt=(Ye.start+Ye.count)*Ge;Ee!==null&&(ze=Math.max(ze,Ee.start*Ge),rt=Math.min(rt,(Ee.start+Ee.count)*Ge)),Le!==null?(ze=Math.max(ze,0),rt=Math.min(rt,Le.count)):ct!=null&&(ze=Math.max(ze,0),rt=Math.min(rt,ct.count));let zt=rt-ze;if(zt<0||zt===1/0)return;L.setup(ie,te,Ae,ae,Le);let Lt,Ct=le;if(Le!==null&&(Lt=S.get(Le),Ct=ve,Ct.setIndex(Lt)),ie.isMesh)te.wireframe===!0?(J.setLineWidth(te.wireframeLinewidth*kt()),Ct.setMode(G.LINES)):Ct.setMode(G.TRIANGLES);else if(ie.isLine){let yn=te.linewidth;yn===void 0&&(yn=1),J.setLineWidth(yn*kt()),ie.isLineSegments?Ct.setMode(G.LINES):ie.isLineLoop?Ct.setMode(G.LINE_LOOP):Ct.setMode(G.LINE_STRIP)}else ie.isPoints?Ct.setMode(G.POINTS):ie.isSprite&&Ct.setMode(G.TRIANGLES);if(ie.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let yn=ie._multiDrawStarts,Fe=ie._multiDrawCounts,wn=ie._multiDrawCount,wt=Le?S.get(Le).bytesPerElement:1,ls=ye.get(te).currentProgram.getUniforms();for(let vn=0;vn<wn;vn++)ls.setValue(G,"_gl_DrawID",vn),Ct.render(yn[vn]/wt,Fe[vn])}else if(ie.isInstancedMesh)Ct.renderInstances(ze,zt,ie.count);else if(ae.isInstancedBufferGeometry){let yn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Fe=Math.min(ae.instanceCount,yn);Ct.renderInstances(ze,zt,Fe)}else Ct.render(ze,zt)};function pt(A,$,ae,te){V!==null&&A.isNodeMaterial&&V.setObject(te,A),_t===!0&&oe.setState(A,ae,!1),A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,Fr(A,$,te),A.side=es,A.needsUpdate=!0,Fr(A,$,te),A.side=mn):Fr(A,$,te)}this.compile=function(A,$,ae=null){ae===null&&(ae=A),V!==null&&V.renderStart(A,$,ae),b=re.get(ae),b.init($),R.push(b),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(b.pushLight(ie),ie.castShadow&&b.pushShadow(ie))}),A!==ae&&A.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(b.pushLight(ie),ie.castShadow&&b.pushShadow(ie))}),b.setupLights(),V!==null&&V.updateLights(b.state.lightsArray),Zt=this.localClippingEnabled,_t=oe.init(this.clippingPlanes,Zt),_t===!0&&oe.setGlobalState(this.clippingPlanes,$),V!==null&&Me.render(b.state.shadowsArray,ae,$);let te=new Set;return A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Ee=ie.material;if(Ee)if(Array.isArray(Ee))for(let Oe=0;Oe<Ee.length;Oe++){let Ae=Ee[Oe];pt(Ae,ae,$,ie),te.add(Ae)}else pt(Ee,ae,$,ie),te.add(Ee)}),b=R.pop(),V!==null&&V.renderEnd(),te},this.compileAsync=function(A,$,ae=null){let te=this.compile(A,$,ae);return new Promise(ie=>{function Ee(){if(te.forEach(function(Oe){let Le=ye.get(Oe).currentProgram;(Le===void 0||Le.isReady())&&te.delete(Oe)}),te.size===0){ie(A);return}setTimeout(Ee,10)}ft.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let st=null;function Kt(A){st&&st(A)}function on(){Bn.stop()}function ti(){Bn.start()}let Bn=new Kp;Bn.setAnimationLoop(Kt),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(A){st=A,W.setAnimationLoop(A),A===null?Bn.stop():Bn.start()},W.addEventListener("sessionstart",on),W.addEventListener("sessionend",ti),this.render=function(A,$){if($!==void 0&&$.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;V!==null&&V.renderStart(A,$);let ae=W.enabled===!0&&W.isPresenting===!0,te=D!==null&&(fe===null||ae)&&D.begin(P,fe);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(W.cameraAutoUpdate===!0&&W.updateCamera($),$=W.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,$,fe),b=re.get(A,R.length),b.init($),b.state.textureUnits=ne.getTextureUnits(),R.push(b),lt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?vt.setFromArrayCamera($):Xe.setFromProjectionMatrix(lt,$n,$.reversedDepth),Zt=this.localClippingEnabled,_t=oe.init(this.clippingPlanes,Zt),C=de.get(A,x.length),C.init(),x.push(C),this.info.render.frame++,W.enabled===!0&&W.isPresenting===!0){let Oe=P.xr.getDepthSensingMesh();Oe!==null&&os(Oe,$,-1/0,P.sortObjects)}os(A,$,0,P.sortObjects),C.finish(),V!==null&&V.updateLights(b.state.lightsArray),P.sortObjects===!0&&C.sort(Ve,yt),Bt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Bt&&Ne.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),_t===!0&&oe.beginShadows();let ie=b.state.shadowsArray;if(Me.render(ie,A,$),_t===!0&&oe.endShadows(),(te&&D.hasRenderPass())===!1){let Oe=C.opaque,Ae=C.transmissive;if(b.setupLights(),$.isArrayCamera){let Le=$.cameras;if(Ae.length>0)for(let Ge=0,Ye=Le.length;Ge<Ye;Ge++){let ct=Le[Ge];as(Oe,Ae,A,ct)}Bt&&Ne.render(A);for(let Ge=0,Ye=Le.length;Ge<Ye;Ge++){let ct=Le[Ge];wi(C,A,ct,ct.viewport)}}else Ae.length>0&&as(Oe,Ae,A,$),Bt&&Ne.render(A),wi(C,A,$)}fe!==null&&j===0&&(ne.updateMultisampleRenderTarget(fe),ne.updateRenderTargetMipmap(fe)),te&&D.end(P),A.isScene===!0&&A.onAfterRender(P,A,$),L.resetDefaultState(),ce=-1,ue=null,R.pop(),R.length>0?(b=R[R.length-1],ne.setTextureUnits(b.state.textureUnits),_t===!0&&oe.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,V!==null&&V.renderEnd()};function os(A,$,ae,te){if(A.visible===!1)return;if(A.layers.test($.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update($);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Oe=$.isArrayCamera?vt:Xe;if(!A.frustumCulled||A.intersectsFrustum(Oe)){te&&Tt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(lt);let Ae=Z.update(A),Le=A.material;Le.visible&&C.push(A,Ae,Le,ae,Tt.z,null,$)}}else if(A.isMesh||A.isLine||A.isPoints){let Oe=$.isArrayCamera?vt:Xe;if(!A.frustumCulled||A.intersectsFrustum(Oe)){let Ae=Z.update(A),Le=A.material;if(te&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Tt.copy(A.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Tt.copy(Ae.boundingSphere.center)),Tt.applyMatrix4(A.matrixWorld).applyMatrix4(lt)),Array.isArray(Le)){let Ge=Ae.groups;for(let Ye=0,ct=Ge.length;Ye<ct;Ye++){let ze=Ge[Ye],rt=Le[ze.materialIndex];rt&&rt.visible&&C.push(A,Ae,rt,ae,Tt.z,ze,$)}}else Le.visible&&C.push(A,Ae,Le,ae,Tt.z,null,$)}}}let Ee=A.children;for(let Oe=0,Ae=Ee.length;Oe<Ae;Oe++)os(Ee[Oe],$,ae,te)}function wi(A,$,ae,te){let{opaque:ie,transmissive:Ee,transparent:Oe}=A;b.setupLightsView(ae),_t===!0&&oe.setGlobalState(P.clippingPlanes,ae),te&&J.viewport(Se.copy(te)),ie.length>0&&ga(ie,$,ae),Ee.length>0&&ga(Ee,$,ae),Oe.length>0&&ga(Oe,$,ae),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function as(A,$,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[te.id]===void 0){let ze=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[te.id]=new Gt(1,1,{generateMipmaps:!0,type:ze?tn:Ln,minFilter:As,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Ee=b.state.transmissionRenderTarget[te.id],Oe=te.viewport||Se;Ee.setSize(Oe.z*P.transmissionResolutionScale,Oe.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),Le=P.getActiveCubeFace(),Ge=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(he),_e=P.getClearAlpha(),_e<1&&P.setClearColor(16777215,.5),P.clear(),Bt&&Ne.render(ae);let Ye=P.toneMapping;P.toneMapping=gi;let ct=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),b.setupLightsView(te),_t===!0&&oe.setGlobalState(P.clippingPlanes,te),ga(A,ae,te),ne.updateMultisampleRenderTarget(Ee),ne.updateRenderTargetMipmap(Ee),ft.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let rt=0,zt=$.length;rt<zt;rt++){let Lt=$[rt],{object:Ct,geometry:yn,material:Fe,group:wn}=Lt;if(Fe.side===mn&&Ct.layers.test(te.layers)){let wt=Fe.side;Fe.side=pn,Fe.needsUpdate=!0,Rd(Ct,ae,te,yn,Fe,wn),Fe.side=wt,Fe.needsUpdate=!0,ze=!0}}ze===!0&&(ne.updateMultisampleRenderTarget(Ee),ne.updateRenderTargetMipmap(Ee))}P.setRenderTarget(Ae,Le,Ge),P.setClearColor(he,_e),ct!==void 0&&(te.viewport=ct),P.toneMapping=Ye}function ga(A,$,ae){let te=$.isScene===!0?$.overrideMaterial:null;for(let ie=0,Ee=A.length;ie<Ee;ie++){let Oe=A[ie],{object:Ae,geometry:Le,group:Ge}=Oe,Ye=Oe.material;Ye.allowOverride===!0&&te!==null&&(Ye=te),Ae.layers.test(ae.layers)&&Rd(Ae,$,ae,Le,Ye,Ge)}}function Rd(A,$,ae,te,ie,Ee){V!==null&&ie.isNodeMaterial&&V.setObject(A,ie),A.onBeforeRender(P,$,ae,te,ie,Ee),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(P,$,ae,te,A,Ee),ie.transparent===!0&&ie.side===mn&&ie.forceSinglePass===!1?(ie.side=pn,ie.needsUpdate=!0,P.renderBufferDirect(ae,$,te,ie,A,Ee),ie.side=es,ie.needsUpdate=!0,P.renderBufferDirect(ae,$,te,ie,A,Ee),ie.side=mn):P.renderBufferDirect(ae,$,te,ie,A,Ee),A.onAfterRender(P,$,ae,te,ie,Ee)}function Cd(A){let $=0;for(let ae of A)ae.texture!==null&&$++;return $}function Fr(A,$,ae){$.isScene!==!0&&($=Rt);let te=ye.get(A),ie=b.state.lights,Ee=b.state.shadowsArray,Oe=ie.state.version,Ae=B.getParameters(A,ie.state,Ee,$,ae,b.state.lightProbeGridArray),Le=B.getProgramCacheKey(Ae),Ge=te.programs;te.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?$.environment:null,te.fog=$.fog;let Ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;te.envMap=I.get(A.envMap||te.environment,Ye),te.envMapRotation=te.environment!==null&&A.envMap===null?$.environmentRotation:A.envMapRotation,Ge===void 0&&(A.addEventListener("dispose",pe),Ge=new Map,te.programs=Ge,te.programVariants=new Map);let ct=Ge.get(Le);if(ct!==void 0){if(te.currentProgram===ct&&te.lightsStateVersion===Oe)return Pd(A,Ae),ct}else Ae.uniforms=B.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,ae,Ae),A.onBeforeCompile(Ae,P),ct=B.acquireProgram(Ae,Le),Ge.set(Le,ct),te.uniforms=Ae.uniforms;let ze=te.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ze.clippingPlanes=oe.uniform),Pd(A,Ae),te.needsLights=o0(A),te.lightsStateVersion=Oe,te.needsLights&&(ze.ambientLightColor.value=ie.state.ambient,ze.sunLights.value=ie.state.sun,ze.sunLightShadows.value=ie.state.sunShadow,ze.directionalLights.value=ie.state.directional,ze.directionalLightShadows.value=ie.state.directionalShadow,ze.spotLights.value=ie.state.spot,ze.spotLightShadows.value=ie.state.spotShadow,ze.rectAreaLights.value=ie.state.rectArea,ze.ltc_1.value=ie.state.rectAreaLTC1,ze.ltc_2.value=ie.state.rectAreaLTC2,ze.pointLights.value=ie.state.point,ze.pointLightShadows.value=ie.state.pointShadow,ze.hemisphereLights.value=ie.state.hemi,ze.sunShadowMatrix.value=ie.state.sunShadowMatrix,ze.sunShadowCascade.value=ie.state.sunShadowCascade,ze.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,ze.spotLightMatrix.value=ie.state.spotLightMatrix,ze.spotLightMap.value=ie.state.spotLightMap,ze.pointShadowMatrix.value=ie.state.pointShadowMatrix),te.numLightProbeGrids=Cd(b.state.lightProbeGridArray),te.currentProgram=ct,te.uniformsList=null,ct}function i0(A,$,ae,te,ie){let Ee=ye.get(A),Oe=Ee.currentProgram.id+","+te+","+ie,Ae=Ee.programVariants.get(Oe);return Ae===void 0?(Ae=Fr(A,$,ae),Ee.programVariants.set(Oe,Ae)):(Ee.currentProgram=Ae,Ee.uniformsList=null,Ee.outputColorSpace=te,Ee.toneMapping=ie),Ae}function Id(A){if(A.uniformsList===null){let $=A.currentProgram.getUniforms();A.uniformsList=Er.seqWithValue($.seq,A.uniforms)}return A.uniformsList}function Pd(A,$){let ae=ye.get(A);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}function s0(A,$,ae,te,ie){$.isScene!==!0&&($=Rt),ne.resetTextureUnits();let Ee=$.fog,Oe=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?$.environment:null,Ae=fe===null?P.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:ot.workingColorSpace,Le=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,Ge=I.get(te.envMap||Oe,Le),Ye=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ct=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),ze=!!ae.morphAttributes.position,rt=!!ae.morphAttributes.normal,zt=!!ae.morphAttributes.color,Lt=gi;te.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Lt=P.toneMapping);let Ct=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,yn=Ct!==void 0?Ct.length:0,Fe=ye.get(te),wn=b.state.lights;if(_t===!0&&(Zt===!0||A!==ue)){let Dt=A===ue&&te.id===ce;oe.setState(te,A,Dt)}let wt=!1,ls=!1;te.version===Fe.__version?Fe.needsLights&&Fe.lightsStateVersion!==wn.state.version||ie.isBatchedMesh&&Fe.batching===!1||!ie.isBatchedMesh&&Fe.batching===!0||ie.isBatchedMesh&&Fe.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Fe.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Fe.instancing===!1||!ie.isInstancedMesh&&Fe.instancing===!0||ie.isSkinnedMesh&&Fe.skinning===!1||!ie.isSkinnedMesh&&Fe.skinning===!0||ie.isInstancedMesh&&Fe.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Fe.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Fe.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Fe.instancingMorph===!1&&ie.morphTexture!==null||Fe.envMap!==Ge||te.fog===!0&&Fe.fog!==Ee||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==Ye||Fe.vertexTangents!==ct||Fe.morphTargets!==ze||Fe.morphNormals!==rt||Fe.morphColors!==zt||Fe.morphTargetsCount!==yn||Fe.numLightProbeGrids!==Cd(b.state.lightProbeGridArray)?wt=!0:(Fe.outputColorSpace!==Ae||Fe.toneMapping!==Lt)&&(ls=!0):(wt=!0,Fe.__version=te.version);let vn=Fe.currentProgram;(wt===!0||ls===!0)&&(vn=ls===!0?i0(te,$,ie,Ae,Lt):Fr(te,$,ie),V&&te.isNodeMaterial&&V.onUpdateProgram(te,vn,Fe));let ya=!1,Bi=!1,cs=!1,xt=vn.getUniforms(),an=Fe.uniforms;if(J.useProgram(vn.program)&&(ya=!0,Bi=!0,cs=!0),te.id!==ce&&(ce=te.id,Bi=!0),ya||ue!==A){J.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(G,"projectionMatrix",A.projectionMatrix),xt.setValue(G,"viewMatrix",A.matrixWorldInverse);let jt=xt.map.cameraPosition;jt!==void 0&&jt.setValue(G,Jt.setFromMatrixPosition(A.matrixWorld)),je.logarithmicDepthBuffer&&xt.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&xt.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),ue!==A&&(ue=A,Bi=!0,cs=!0)}if(Fe.needsLights&&(wn.state.sunShadowMap.length>0&&xt.setValue(G,"sunShadowMap",wn.state.sunShadowMap,ne),wn.state.directionalShadowMap.length>0&&xt.setValue(G,"directionalShadowMap",wn.state.directionalShadowMap,ne),wn.state.spotShadowMap.length>0&&xt.setValue(G,"spotShadowMap",wn.state.spotShadowMap,ne),wn.state.pointShadowMap.length>0&&xt.setValue(G,"pointShadowMap",wn.state.pointShadowMap,ne)),ie.isSkinnedMesh){xt.setOptional(G,ie,"bindMatrix"),xt.setOptional(G,ie,"bindMatrixInverse");let Dt=ie.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),xt.setValue(G,"boneTexture",Dt.boneTexture,ne))}ie.isBatchedMesh&&(xt.setOptional(G,ie,"batchingTexture"),xt.setValue(G,"batchingTexture",ie._matricesTexture,ne),xt.setOptional(G,ie,"batchingIdTexture"),xt.setValue(G,"batchingIdTexture",ie._indirectTexture,ne),xt.setOptional(G,ie,"batchingColorTexture"),ie._colorsTexture!==null&&xt.setValue(G,"batchingColorTexture",ie._colorsTexture,ne));let Vn=ae.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&O.update(ie,ae,vn),(Bi||Fe.receiveShadow!==ie.receiveShadow)&&(Fe.receiveShadow=ie.receiveShadow,xt.setValue(G,"receiveShadow",ie.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&$.environment!==null&&(an.envMapIntensity.value=$.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=jM()),Bi){if(xt.setValue(G,"toneMappingExposure",P.toneMappingExposure),Fe.needsLights&&r0(an,cs),Ee&&te.fog===!0&&q.refreshFogUniforms(an,Ee),q.refreshMaterialUniforms(an,te,be,De,b.state.transmissionRenderTarget[A.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let Dt=w,jt=0;for(let ni of b.state.lightProbeGridArray)ni.texture!==null&&(Dt.textures[jt]=ni.texture,Dt.min[jt]=ni.boundingBox.min,Dt.max[jt]=ni.boundingBox.max,Dt.resolution[jt]=ni.resolution,Dt.intensity[jt]=ni.intensity,jt++);for(let ni in Dt)Dt[ni].length=jt;an.probesSH.value=Dt.textures,an.probesMin.value=Dt.min,an.probesMax.value=Dt.max,an.probesResolution.value=Dt.resolution,an.probesIntensity.value=Dt.intensity}Er.upload(G,Id(Fe),an,ne)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Er.upload(G,Id(Fe),an,ne),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&xt.setValue(G,"center",ie.center),xt.setValue(G,"modelViewMatrix",ie.modelViewMatrix),xt.setValue(G,"normalMatrix",ie.normalMatrix),xt.setValue(G,"modelMatrix",ie.matrixWorld),te.uniformsGroups!==void 0){let Dt=te.uniformsGroups;for(let jt=0,ni=Dt.length;jt<ni;jt++){let Dd=Dt[jt];F.update(Dd,vn),F.bind(Dd,vn)}}return vn}function r0(A,$){A.ambientLightColor.needsUpdate=$,A.sunLights.needsUpdate=$,A.sunLightShadows.needsUpdate=$,A.directionalLights.needsUpdate=$,A.directionalLightShadows.needsUpdate=$,A.pointLights.needsUpdate=$,A.pointLightShadows.needsUpdate=$,A.spotLights.needsUpdate=$,A.spotLightShadows.needsUpdate=$,A.rectAreaLights.needsUpdate=$,A.hemisphereLights.needsUpdate=$}function o0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(A,$,ae){let te=ye.get(A);te.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),ye.get(A.texture).__webglTexture=$,ye.get(A.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,$){let ae=ye.get(A);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(A,$=0,ae=0){fe=A,Q=$,j=ae;let te=null,ie=!1,Ee=!1;if(A){let Ae=ye.get(A);if(Ae.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(G.FRAMEBUFFER,Ae.__webglFramebuffer),Se.copy(A.viewport),Re.copy(A.scissor),Je=A.scissorTest,J.viewport(Se),J.scissor(Re),J.setScissorTest(Je),ce=-1;return}else if(Ae.__webglFramebuffer===void 0)ne.setupRenderTarget(A);else if(Ae.__hasExternalTextures)ne.rebindTextures(A,ye.get(A.texture).__webglTexture,ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ye=A.depthTexture;if(Ae.__boundDepthTexture!==Ye){if(Ye!==null&&ye.has(Ye)&&(A.width!==Ye.image.width||A.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(A)}}let Le=A.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ee=!0);let Ge=ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ge[$])?te=Ge[$][ae]:te=Ge[$],ie=!0):A.samples>0&&ne.useMultisampledRTT(A)===!1?te=ye.get(A).__webglMultisampledFramebuffer:Array.isArray(Ge)?te=Ge[ae]:te=Ge,Se.copy(A.viewport),Re.copy(A.scissor),Je=A.scissorTest}else Se.copy(Be).multiplyScalar(be).round(),Re.copy(it).multiplyScalar(be).round(),Je=Ue;if(ae!==0&&(te=z),J.bindFramebuffer(G.FRAMEBUFFER,te)&&J.drawBuffers(A,te),J.viewport(Se),J.scissor(Re),J.setScissorTest(Je),ie){let Ae=ye.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ae.__webglTexture,ae)}else if(Ee){let Ae=$;for(let Le=0;Le<A.textures.length;Le++){let Ge=ye.get(A.textures[Le]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Le,Ge.__webglTexture,ae,Ae)}}else if(A!==null&&ae!==0){let Ae=ye.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ae.__webglTexture,ae)}ce=-1};function Ld(A){let $=ye.get(A);return($.__readFormat!==A.format||$.__readType!==A.type)&&($.__readFormat=A.format,$.__readType=A.type,$.__formatReadable=je.textureFormatReadable(A.format),$.__typeReadable=je.textureTypeReadable(A.type)),$}this.readRenderTargetPixels=function(A,$,ae,te,ie,Ee,Oe,Ae=0){if(!(A&&A.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Le=Le[Oe]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ge=J.getBoundFramebuffer(G.READ_FRAMEBUFFER);J.bindFramebuffer(G.READ_FRAMEBUFFER,Le);try{let Ye=A.textures[Ae],ct=Ye.format,ze=Ye.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ae);let rt=Ld(Ye);if(rt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(rt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=A.width-te&&ae>=0&&ae<=A.height-ie&&G.readPixels($,ae,te,ie,E.convert(ct),E.convert(ze),Ee)}finally{J.bindFramebuffer(G.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(A,$,ae,te,ie,Ee,Oe,Ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Le=Le[Oe]),Array.isArray(Le)&&(Le=Le[0]),Le)if($>=0&&$<=A.width-te&&ae>=0&&ae<=A.height-ie){let Ge=J.getBoundFramebuffer(G.READ_FRAMEBUFFER);J.bindFramebuffer(G.READ_FRAMEBUFFER,Le);let Ye=A.textures[Ae],ct=Ye.format,ze=Ye.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ae);let rt=Ld(Ye);if(rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let zt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,zt),G.bufferData(G.PIXEL_PACK_BUFFER,Ee.byteLength,G.STREAM_READ),G.readPixels($,ae,te,ie,E.convert(ct),E.convert(ze),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),J.bindFramebuffer(G.READ_FRAMEBUFFER,Ge);let Lt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Sp(G,Lt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,zt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ee),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(zt),G.deleteSync(Lt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,$=null,ae=0){let te=Math.pow(2,-ae),ie=Math.floor(A.image.width*te),Ee=Math.floor(A.image.height*te),Oe=$!==null?$.x:0,Ae=$!==null?$.y:0;ne.setTexture2D(A,0),J.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,ae,0,0,Oe,Ae,ie,Ee),J.unbindTexture()},this.copyTextureToTexture=function(A,$,ae=null,te=null,ie=0,Ee=0){let Oe,Ae,Le,Ge,Ye,ct,ze,rt,zt,Lt=A.isCompressedTexture?A.mipmaps[Ee]:A.image;if(ae!==null)Oe=ae.max.x-ae.min.x,Ae=ae.max.y-ae.min.y,Le=ae.isBox3?ae.max.z-ae.min.z:1,Ge=ae.min.x,Ye=ae.min.y,ct=ae.isBox3?ae.min.z:0;else{let xt=Math.pow(2,-ie);Oe=Math.floor(A.width*xt),Ae=Math.floor(A.height*xt),A.isDataArrayTexture?Le=Lt.depth:A.isData3DTexture?Le=Math.floor(Lt.depth*xt):Le=1,Ge=0,Ye=0,ct=0}te!==null?(ze=te.x,rt=te.y,zt=te.z):(ze=0,rt=0,zt=0);let Ct=E.convert($.format),yn=E.convert($.type),Fe;$.isData3DTexture?(ne.setTexture3D($,0),Fe=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ne.setTexture2DArray($,0),Fe=G.TEXTURE_2D_ARRAY):(ne.setTexture2D($,0),Fe=G.TEXTURE_2D),J.activeTexture(G.TEXTURE0),J.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),J.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),J.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);let wn=J.getParameter(G.UNPACK_ROW_LENGTH),wt=J.getParameter(G.UNPACK_IMAGE_HEIGHT),ls=J.getParameter(G.UNPACK_SKIP_PIXELS),vn=J.getParameter(G.UNPACK_SKIP_ROWS),ya=J.getParameter(G.UNPACK_SKIP_IMAGES);J.pixelStorei(G.UNPACK_ROW_LENGTH,Lt.width),J.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt.height),J.pixelStorei(G.UNPACK_SKIP_PIXELS,Ge),J.pixelStorei(G.UNPACK_SKIP_ROWS,Ye),J.pixelStorei(G.UNPACK_SKIP_IMAGES,ct);let Bi=A.isDataArrayTexture||A.isData3DTexture,cs=$.isDataArrayTexture||$.isData3DTexture;if(A.isDepthTexture){let xt=ye.get(A),an=ye.get($),Vn=ye.get(xt.__renderTarget),Dt=ye.get(an.__renderTarget);J.bindFramebuffer(G.READ_FRAMEBUFFER,Vn.__webglFramebuffer),J.bindFramebuffer(G.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let jt=0;jt<Le;jt++)Bi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ye.get(A).__webglTexture,ie,ct+jt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ye.get($).__webglTexture,Ee,zt+jt)),G.blitFramebuffer(Ge,Ye,Ge+Oe,Ye+Ae,ze,rt,ze+Oe,rt+Ae,G.DEPTH_BUFFER_BIT,G.NEAREST);J.bindFramebuffer(G.READ_FRAMEBUFFER,null),J.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||ye.has(A)){let xt=ye.get(A),an=ye.get($);J.bindFramebuffer(G.READ_FRAMEBUFFER,N),J.bindFramebuffer(G.DRAW_FRAMEBUFFER,K);for(let Vn=0;Vn<Le;Vn++)Bi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xt.__webglTexture,ie,ct+Vn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xt.__webglTexture,ie),cs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,an.__webglTexture,Ee,zt+Vn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,an.__webglTexture,Ee),ie!==0?G.blitFramebuffer(Ge,Ye,Ge+Oe,Ye+Ae,ze,rt,ze+Oe,rt+Ae,G.COLOR_BUFFER_BIT,G.NEAREST):cs?G.copyTexSubImage3D(Fe,Ee,ze,rt,zt+Vn,Ge,Ye,Oe,Ae):G.copyTexSubImage2D(Fe,Ee,ze,rt,Ge,Ye,Oe,Ae);J.bindFramebuffer(G.READ_FRAMEBUFFER,null),J.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else cs?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Fe,Ee,ze,rt,zt,Oe,Ae,Le,Ct,yn,Lt.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(Fe,Ee,ze,rt,zt,Lt.width,Lt.height,Le,Ct,Lt.data):G.texSubImage3D(Fe,Ee,ze,rt,zt,Oe,Ae,Le,Ct,yn,Lt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ee,ze,rt,Oe,Ae,Ct,yn,Lt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ee,ze,rt,Lt.width,Lt.height,Ct,Lt.data):G.texSubImage2D(G.TEXTURE_2D,Ee,ze,rt,Oe,Ae,Ct,yn,Lt);J.pixelStorei(G.UNPACK_ROW_LENGTH,wn),J.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt),J.pixelStorei(G.UNPACK_SKIP_PIXELS,ls),J.pixelStorei(G.UNPACK_SKIP_ROWS,vn),J.pixelStorei(G.UNPACK_SKIP_IMAGES,ya),Ee===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&G.generateMipmap(Fe),J.unbindTexture()},this.initRenderTarget=function(A){ye.get(A).__webglFramebuffer===void 0&&ne.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ne.setTextureCube(A,0):A.isData3DTexture?ne.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ne.setTexture2DArray(A,0):ne.setTexture2D(A,0),J.unbindTexture()},this.resetState=function(){Q=0,j=0,fe=null,J.reset(),L.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Ir={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},QM=new Qi(-1,1,1,-1,0,1),Bu=class extends Ot{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},eS=new Bu,is=class{constructor(e){this._mesh=new Qe(eS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,QM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Rc=class extends Fn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ui.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new is(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ea=class extends Fn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Cc=class extends Fn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ic=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ke);this._width=n.width,this._height=n.height,t=new Gt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rc(Ir),this.copyPass.material.blending=Di,this.timer=new No}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ea!==void 0&&(o instanceof ea?n=!0:o instanceof Cc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pc=class extends Fn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $e}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var lm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Pr=class i extends Fn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ke(e.x,e.y):new ke(256,256),this.clearColor=new $e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Gt(r,o,{type:tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Gt(r,o,{type:tn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Gt(r,o,{type:tn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=lm;this.highPassUniforms=Ui.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ke(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ui.clone(Ir.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:Ir.vertexShader,fragmentShader:Ir.fragmentShader,premultipliedAlpha:!0,blending:jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $e,this._oldClearAlpha=1,this._basic=new fn,this._fsQuad=new is(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ke(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Vt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ke(.5,.5)},direction:{value:new ke(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Pr.BlurDirectionX=new ke(1,0);Pr.BlurDirectionY=new ke(0,1);var ta={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Lc=class extends Fn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ui.clone(ta.uniforms),this.material=new _r({name:ta.name,uniforms:this.uniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader}),this._fsQuad=new is(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Es?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===$o?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Bo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Dc=class extends vs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Pn;e.deleteAttribute("uv");let t=new mi({side:pn}),n=new mi,s=new ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new _s(e,n,6),a=new Xt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Qe(e,Lr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qe(e,Lr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Qe(e,Lr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Qe(e,Lr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Qe(e,Lr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new Qe(e,Lr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Lr(i){return new Ro({color:0,emissive:16777215,emissiveIntensity:i})}function hm(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=cm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<o[h].length;++g)p.push(o[h][g][d]);let f=cm(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function cm(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?In:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new Sn(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let g=h.getComponent(d,f);a.setComponent(d+u,f,g)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}var tS=new Float64Array(1),EE=new Int32Array(tS.buffer);var Uc={};a0(Uc,{beam:()=>Ju,checker:()=>zu,dirt:()=>Xu,doorSign:()=>Qu,glow:()=>na,lensIcon:()=>Ku,metalFloor:()=>$u,nameTag:()=>ju,page:()=>kc,painting:()=>Yu,panels:()=>Vu,planks:()=>Nc,plaster:()=>Gu,rockWall:()=>Wu,rug:()=>qu,shade:()=>Dn,terminal:()=>Zu,texture:()=>Yt,wallpaper:()=>Hu});var qt=i=>`#${i.toString(16).padStart(6,"0")}`;function Dn(i,e){let t=new $e(i),n={};return t.getHSL(n,cn),t.setHSL(n.h,n.s,Math.max(0,Math.min(1,n.l*e)),cn),t.getHex(cn)}function gn(i,e,t,n="tex"){let s=document.createElement("canvas");return s.width=i,s.height=e,t(s.getContext("2d"),i,e,ii(n)),s}function _i(i,e,t,n){let s=i.getImageData(0,0,e,t);for(let r=0;r<s.data.length;r+=4){let o=(Math.random()-.5)*n;s.data[r]+=o,s.data[r+1]+=o,s.data[r+2]+=o}i.putImageData(s,0,0)}function Yt(i,e=1,t=1,n=!0){let s=new _o(i);return s.wrapS=s.wrapT=ar,s.repeat.set(e,t),s.anisotropy=8,n&&(s.colorSpace=cn),s}function Nc(i){return gn(512,512,(e,t,n,s)=>{for(let o=0;o<8;o++){let a=o*n/8,l=s.int(t);for(let[c,h]of[[0,l],[l,t]]){e.fillStyle=qt(Dn(i,.78+s.next()*.42)),e.fillRect(c,a,h-c,n/8),e.save(),e.beginPath(),e.rect(c,a,h-c,n/8),e.clip(),e.strokeStyle=qt(Dn(i,.6)),e.globalAlpha=.28;for(let u=0;u<7;u++){let d=a+s.next()*(n/8);e.beginPath(),e.moveTo(c,d),e.bezierCurveTo(c+(h-c)*.3,d+s.int(9)-4,c+(h-c)*.7,d+s.int(9)-4,h,d),e.stroke()}e.restore(),e.fillStyle="rgba(0,0,0,.55)",e.fillRect(h-1.5,a,2,n/8)}e.fillStyle="rgba(0,0,0,.6)",e.fillRect(0,a,t,2)}_i(e,t,n,14)},"planks")}function zu(i,e){return gn(512,512,(t,n,s,r)=>{for(let o=0;o<4;o++)for(let a=0;a<4;a++){t.fillStyle=qt(Dn((o+a)%2?i:e,.92+r.next()*.16)),t.fillRect(o*128,a*128,128,128),t.strokeStyle="rgba(255,255,255,.05)";for(let l=0;l<3;l++)t.beginPath(),t.moveTo(o*128+r.int(128),a*128),t.bezierCurveTo(o*128+r.int(128),a*128+40,o*128+r.int(128),a*128+80,o*128+r.int(128),a*128+128),t.stroke();t.strokeStyle="rgba(0,0,0,.5)",t.strokeRect(o*128,a*128,128,128)}_i(t,n,s,8)},"checker")}function $u(i){return gn(512,512,(e,t,n)=>{e.fillStyle=qt(i),e.fillRect(0,0,t,n),e.fillStyle=qt(Dn(i,1.35));for(let s=0;s<n;s+=32)for(let r=0;r<t;r+=32)e.save(),e.translate(r+16,s+16),e.rotate((r+s)/32%2?.78:-.78),e.fillRect(-9,-2,18,4),e.restore();e.strokeStyle="rgba(0,0,0,.75)",e.lineWidth=6,e.strokeRect(0,0,t,n),_i(e,t,n,12)})}function Hu(i,e){return gn(256,256,(t,n,s)=>{t.fillStyle=qt(i),t.fillRect(0,0,n,s),t.fillStyle=qt(e),t.globalAlpha=.5;let r=(o,a)=>{for(let l=0;l<6;l++)t.save(),t.translate(o,a),t.rotate(l*Math.PI/3),t.beginPath(),t.ellipse(0,-24,7,20,0,0,7),t.fill(),t.restore();for(let l of[-1,1])t.beginPath(),t.moveTo(o,a+34),t.quadraticCurveTo(o+l*40,a+44,o+l*30,a+8),t.quadraticCurveTo(o+l*26,a+34,o,a+34),t.fill()};r(64,60),r(192,188),t.globalAlpha=1,_i(t,n,s,8)})}function Gu(i){return gn(512,512,(e,t,n,s)=>{e.fillStyle=qt(i),e.fillRect(0,0,t,n);for(let r=0;r<26;r++){let o=e.createRadialGradient(0,0,0,0,0,90);o.addColorStop(0,s.next()>.5?"rgba(0,0,0,.10)":"rgba(255,255,255,.05)"),o.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.translate(s.int(t),s.int(n)),e.fillStyle=o,e.fillRect(-90,-90,180,180),e.restore()}_i(e,t,n,18)},"plaster")}function Vu(i){return gn(512,512,(e,t,n,s)=>{e.fillStyle=qt(i),e.fillRect(0,0,t,n);let r=[[0,0,256,320],[256,0,256,190],[256,190,256,130],[0,320,170,192],[170,320,342,192]];for(let[o,a,l,c]of r){e.fillStyle=qt(Dn(i,.86+s.next()*.28)),e.fillRect(o+4,a+4,l-8,c-8),e.fillStyle="rgba(255,255,255,.12)",e.fillRect(o+4,a+4,l-8,3),e.fillStyle="rgba(0,0,0,.45)",e.fillRect(o+4,a+c-7,l-8,3);for(let[h,u]of[[16,16],[l-16,16],[16,c-16],[l-16,c-16]])e.beginPath(),e.arc(o+h,a+u,4,0,7),e.fillStyle="rgba(0,0,0,.5)",e.fill()}e.fillStyle="rgba(0,0,0,.35)";for(let o=0;o<7;o++)e.fillRect(290,215+o*12,190,5);_i(e,t,n,8)},"panels")}function Wu(i,e){return gn(512,512,(t,n,s,r)=>{let a=n/7,l=Array.from({length:49},()=>[(r.next()-.5)*a*.72,(r.next()-.5)*a*.72,r.next()]),c=(p,f)=>l[(f+7)%7*7+(p+7)%7],h=(p,f)=>[p*a+c(p,f)[0],f*a+c(p,f)[1]],u=Array.from({length:7},()=>.86+r.next()*.3),d=p=>{let[f,g,m]=p.map(([T,w])=>[...h(T,w),c(T,w)[2]]),y=(g[2]-f[2])*.5+(m[2]-f[2])*.6,M=(p[0][1]%7+7)%7;t.fillStyle=qt(Dn(i,u[M]*(1+y*.42))),t.strokeStyle=t.fillStyle,t.beginPath(),t.moveTo(f[0],f[1]),t.lineTo(g[0],g[1]),t.lineTo(m[0],m[1]),t.closePath(),t.fill(),t.stroke()};for(let p=-1;p<=7;p++)for(let f=-1;f<=7;f++)d([[f,p],[f+1,p],[f,p+1]]),d([[f+1,p+1],[f+1,p],[f,p+1]]);t.strokeStyle="rgba(0,0,0,.38)",t.lineWidth=1.4;for(let p=0;p<6;p++){let f=r.int(n),g=r.int(s);t.beginPath(),t.moveTo(f,g);for(let m=0;m<5;m++)f+=r.int(60)-30,g+=14+r.int(26),t.lineTo(f,g);t.stroke()}t.fillStyle=qt(e);for(let p=0;p<22;p++)t.globalAlpha=.4+r.next()*.6,t.fillRect(r.int(n),r.int(s),2+r.int(4),2+r.int(3));t.globalAlpha=1,_i(t,n,s,22)},"rock")}function Xu(i){return gn(512,512,(e,t,n,s)=>{e.fillStyle=qt(i),e.fillRect(0,0,t,n);for(let r=0;r<420;r++){let o=2+s.next()**3*15,a=s.int(t),l=s.int(n);e.fillStyle="rgba(0,0,0,.35)",e.beginPath(),e.ellipse(a+2,l+2,o,o*.75,s.next()*3,0,7),e.fill(),e.fillStyle=qt(Dn(i,.8+s.next()*.75)),e.beginPath(),e.ellipse(a,l,o,o*.72,s.next()*3,0,7),e.fill()}_i(e,t,n,34)},"dirt")}function qu(i,e,t){return gn(512,512,(n,s,r)=>{n.fillStyle=qt(i),n.fillRect(0,0,s,r),[[14,e,10],[40,t,4],[58,e,3]].forEach(([o,a,l])=>{n.strokeStyle=qt(a),n.lineWidth=l,n.strokeRect(o,o,s-o*2,r-o*2)}),n.translate(s/2,r/2);for(let o=160;o>0;o-=26)n.beginPath(),n.arc(0,0,o,0,7),n.fillStyle=qt(o/26%2<1?e:Dn(i,.8)),n.globalAlpha=.75,n.fill();n.globalAlpha=1,n.setTransform(1,0,0,1,0,0),_i(n,s,r,26)})}function Yu(i,e){return gn(256,192,(t,n,s,r)=>{let o=t.createLinearGradient(0,0,0,s);o.addColorStop(0,qt(Dn(e,.35))),o.addColorStop(1,qt(Dn(e,1.15))),t.fillStyle=o,t.fillRect(0,0,n,s),t.beginPath(),t.arc(60+r.int(130),40+r.int(40),16+r.int(16),0,7),t.fillStyle="rgba(255,240,210,.85)",t.fill();for(let a=0;a<4;a++){t.fillStyle=qt(Dn(e,.5-a*.1)),t.beginPath(),t.moveTo(0,s);let l=90+a*22;for(let c=0;c<=n;c+=16)l+=r.int(17)-8,t.lineTo(c,l);t.lineTo(n,s),t.fill()}_i(t,n,s,22)},i)}function Zu(i){return gn(256,192,(e,t,n,s)=>{e.fillStyle="#0a0d0c",e.fillRect(0,0,t,n),e.fillStyle="#ffffff";for(let r=18;r<n-14;r+=15){let o=14;for(;o<t-40;){let a=8+s.int(40);s.next()>.3&&e.fillRect(o,r,a,6),o+=a+8}}e.fillStyle="rgba(0,0,0,.35)";for(let r=0;r<n;r+=4)e.fillRect(0,r,t,2)},i)}function kc(i){return gn(180,240,(e,t,n,s)=>{e.fillStyle="#d9e4d3",e.fillRect(0,0,t,n),e.fillStyle="#2a2e5c",e.fillRect(16,18,90,11),e.globalAlpha=.65;for(let r=48;r<n-20;r+=14)e.fillRect(16,r,80+s.int(66),5);e.globalAlpha=1,e.strokeStyle="#ff5a4a",e.lineWidth=4,e.beginPath(),e.arc(136,200,20,0,7),e.stroke()},i)}function Ju(){return gn(4,128,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)})}function na(){return gn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)})}function Ku(i){return gn(192,192,e=>{e.translate(96,96),e.beginPath(),e.arc(0,0,66,0,7),e.fillStyle="rgba(255,255,255,.26)",e.fill(),e.lineWidth=12,e.strokeStyle="#fff",e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(0,0,84,0,7),e.stroke(),e.fillStyle="#fff",i==="lock"?(e.fillRect(-26,-6,52,40),e.lineWidth=11,e.beginPath(),e.arc(0,-8,18,Math.PI,0),e.stroke()):(e.font="700 78px system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,0,6))})}function ju(i){let e=document.createElement("canvas").getContext("2d"),t='600 44px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif';e.font=t;let n=Math.ceil(e.measureText(i).width)+48;return gn(n,72,s=>{s.font=t,s.fillStyle="rgba(23,25,54,.85)",s.beginPath(),s.roundRect(0,0,n,72,10),s.fill(),s.fillStyle="#fff",s.textBaseline="middle",s.fillText(i,24,39)})}function Qu(i){return gn(256,96,(e,t,n)=>{e.fillStyle="#10122a",e.fillRect(0,0,t,n),e.fillStyle="#fff",e.font='56px "Bureau", system-ui, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+3)})}var Ft=10,at=5,bt=3.6,Mi=i=>-i*Ft,{shade:Oi}=Uc;function ia(i,e=new Set){let t=new Map;i.updateMatrixWorld(!0);let n=i.matrixWorld.clone().invert();(function s(r){if(!e.has(r)){if(r.isMesh&&!r.isInstancedMesh&&!r.userData.beam&&r.material.visible&&!r.material.transparent){let o=`${r.material.uuid}${r.castShadow}${r.receiveShadow}`;t.has(o)||t.set(o,[]),t.get(o).push(r)}r.children.forEach(s)}})(i);for(let s of t.values()){if(s.length<2)continue;let r=s.map(a=>{let l=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let c of Object.keys(l.attributes))["position","normal","uv"].includes(c)||l.deleteAttribute(c);return l.applyMatrix4(new St().multiplyMatrices(n,a.matrixWorld))}),o=new Qe(hm(r),s[0].material);o.castShadow=s[0].castShadow,o.receiveShadow=s[0].receiveShadow,r.forEach(a=>a.dispose());for(let a of s){if(!a.children.length){a.removeFromParent();continue}a.geometry=new Ot}i.add(o)}}var nS="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",iS=`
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
}`,sS={stars:0,rain:1,sea:2,snow:3};function um(i,e,t){let n=ii(`dress:${e.kit}:${e.accent}`),s=(J,se)=>new mi({color:J,roughness:.8,metalness:0,...se}),r=16777215,o=e.kit==="station",a=e.kit==="mine",l=o?$u(e.floor):e.kit==="noir"?zu(e.floor,Oi(e.floor,.4)):a?Xu(e.floor):Nc(e.floor),c=o?Vu(e.wall):e.kit==="noir"?Hu(e.wall,e.motif):a?Wu(e.wall,e.accent):Gu(e.wall),h=Nc(e.trim),u=s(r,{map:Yt(l,3,3),bumpMap:Yt(l,3,3,!1),bumpScale:a?2.2:.6,roughness:o?.5:e.kit==="noir"?.28:a?.95:.55,metalness:o?.55:0}),d=e.kit==="noir"?[7,2.6]:o?[4,1.45]:[3,1.1],p=s(r,{map:Yt(c,...d),bumpMap:Yt(c,...d,!1),bumpScale:o?1.4:a?4:.5,metalness:o?.45:0,roughness:o?.55:.9}),f=s(r,{map:Yt(c,d[0]*.38,d[1]),metalness:o?.45:0,roughness:o?.55:.9}),g=s(Oi(e.wall,.45),{roughness:.95}),m=s(r,{map:Yt(h),roughness:.5}),y=s(e.trim,{roughness:o?.35:.45,metalness:o?.8:.05}),M=s(Oi(e.trim,.45),{roughness:.45,metalness:o?.7:.15}),T=s(o?10465469:12159557,{roughness:.28,metalness:1}),w=s(14870228,{roughness:.95}),C=new fn({color:new $e(e.lamp).multiplyScalar(2.2),toneMapped:!1}),b=Yt(Ju()),x=(J,se)=>new fn({color:J,map:b,transparent:!0,opacity:se,blending:jn,depthWrite:!1,side:mn,fog:!1}),R=new Vt({transparent:!0,depthWrite:!1,side:mn,blending:jn,uniforms:{uColor:{value:new $e(e.lamp)}},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 p = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",fragmentShader:"uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(normalize(vN), normalize(vV))), 2.4); gl_FragColor = vec4(uColor * edge * vUv.y * vUv.y * 0.11, 1.0); }"}),D=x(e.sky,.1),P=new Vt({vertexShader:nS,fragmentShader:iS,uniforms:{uTime:{value:0},uKind:{value:sS[e.window]},uSky:{value:new $e(e.sky)}}}),H=new fn({color:16742954,toneMapped:!1}),V=new Pn(1,1,1),z=new hn(1,1,1,20);function N(J,se,ye,ne,I,S,U,Z,B=!0){let q=new Qe(V,I);return q.scale.set(se,ye,ne),q.position.set(S,U,Z),q.castShadow=B,q.receiveShadow=!0,J.add(q),q}function K(J,se,ye,ne,I,S,U,Z=!0){let B=new Qe(z,ne);return B.scale.set(se,ye,se),B.position.set(I,S,U),B.castShadow=Z,B.receiveShadow=!0,J.add(B),B}function Q(J,se,ye,ne,I,S,U,Z=0,B=0){let q=new Qe(new Yi(se,ye),ne);return q.position.set(I,S,U),q.rotation.set(Z,B,0,"YXZ"),q.receiveShadow=!0,J.add(q),q}let j=(J,se,ye)=>{let ne=new en;return ne.position.set(se*at,0,ye),ne.rotation.y=se<0?0:Math.PI,J.add(ne),ne},fe=new Pn(1,1,1),ce=s(r,{roughness:.75}),ue=[8207156,3757419,5136710,9071162,5981800,12036490,3093840].map(J=>new $e(J));function Se(J,se,ye,ne=2.1){let I=j(J,se,ye);N(I,.46,2.6,.06,y,.23,1.3,-ne/2),N(I,.46,2.6,.06,y,.23,1.3,ne/2),N(I,.04,2.6,ne,M,.02,1.3,0);let S=[];for(let B=0;B<6;B++){let q=.08+B*.49;if(N(I,.46,.05,ne,y,.23,q,0),B===5)break;let de=-ne/2+.09;for(;de<ne/2-.12;){if(n.next()<.1){de+=.16;continue}let re=.035+n.next()*.055,oe=.24+n.next()*.15;S.push([.24,q+.025+oe/2,de+re/2,.28,oe,re,n.next()<.08?.16:0,n.pick(ue)]),de+=re+.004}}let U=new _s(fe,ce,S.length),Z=new Xt;S.forEach(([B,q,de,re,oe,Me,Ne,O],le)=>{Z.position.set(B,q,de),Z.rotation.x=Ne,Z.scale.set(re,oe,Me),Z.updateMatrix(),U.setMatrixAt(le,Z.matrix),U.setColorAt(le,O)}),U.receiveShadow=!0,I.add(U)}function Re(J,se,ye){let ne=j(J,se,ye),I=s(5597535,{roughness:.45,metalness:.5});for(let S of[-.31,.31]){N(ne,.6,1.5,.58,I,.32,.75,S);for(let U=0;U<4;U++)N(ne,.02,.32,.5,M,.63,.21+U*.36,S,!1),N(ne,.02,.29,.47,I,.64,.21+U*.36,S,!1),N(ne,.03,.03,.14,T,.665,.25+U*.36,S,!1)}N(ne,.4,.26,.5,s(11045983),.32,1.63,-.28),N(ne,.36,.18,.36,s(9073488),.32,1.59,.32)}function Je(J,se,ye){let ne=j(J,se,ye),I=s(Oi(e.wall,.8),{metalness:.4,roughness:.5}),S=[[.45,.4,0,.8,.8,.9],[.42,1.08,.08,.6,.55,.66]];for(let[U,Z,B,q,de,re]of S)N(ne,q,de,re,I,U,Z,B),N(ne,q+.03,.06,re+.03,y,U,Z+de*.28,B,!1),N(ne,q+.03,.06,re+.03,y,U,Z-de*.28,B,!1);N(ne,.02,.1,.22,C,.86,.42,.2,!1)}function he(J,se,ye){let ne=j(J,se,ye);K(ne,.2,.42,T,.45,.21,0);let I=s(3232831,{side:mn,roughness:.6}),S=new Ms(.1,1.1,4,4);for(let U=0;U<13;U++){let Z=new Qe(S,I),B=U*2.4,q=.25+U%4*.17;Z.scale.z=.18,Z.position.set(.45+Math.cos(B)*q*.55,.85+U%3*.1,Math.sin(B)*q*.55),Z.rotation.set(Math.sin(B)*q,-B,-Math.cos(B)*q),Z.castShadow=!0,ne.add(Z)}}function _e(J,se,ye){let ne=j(J,se,ye),I=s(Oi(e.wall,.85),{roughness:.75});N(ne,.5,1.25,.32,I,.25,.62,-.86),N(ne,.5,1.25,.32,I,.25,.62,.86),N(ne,.5,.36,2.04,I,.25,1.24,0),N(ne,.62,.09,2.3,y,.31,1.46,0),N(ne,.05,1.1,1.4,s(789004),.05,.55,0,!1),N(ne,.36,2,1.5,p,.18,2.6,0);let S=[],U=new Ms(.12,.5,7);for(let Z=0;Z<5;Z++){let B=new Qe(U,H);B.position.set(.24,.3,-.4+Z*.2),ne.add(B),S.push(B)}for(let Z=0;Z<3;Z++){let B=K(ne,.07,1,M,.24+Z%2*.1,.08+(Z===2?.12:0),0);B.rotation.x=Math.PI/2}return De(J,se,ye,1,.37,2.35),S}let Pe=0;function De(J,se,ye,ne=1.1,I=.02,S=2.15){let U=j(J,se,ye),Z=ne*.75;N(U,.05,Z+.14,ne+.14,T,I+.02,S,0);let B=s(r,{map:Yt(Yu(`art-${e.accent}-${Pe++}`,e.accent)),roughness:.6});Q(U,ne,Z,B,I+.05,S,0,0,Math.PI/2)}function be(J,se,ye){let ne=j(J,se,ye);if(o){let S=new Qe(new wo(.72,36),P);S.position.set(.04,2.2,0),S.rotation.y=Math.PI/2;let U=new Qe(new bs(.76,.09,12,36),T);U.position.copy(S.position),U.rotation.y=Math.PI/2,ne.add(S,U);for(let Z=0;Z<8;Z++){let B=Z*Math.PI/4;N(ne,.06,.07,.07,M,.12,2.2+Math.sin(B)*.76,Math.cos(B)*.76,!1)}}else{Q(ne,1.3,1.9,P,.03,2.2,0,0,Math.PI/2);for(let Z of[-.68,0,.68])N(ne,.08,2,Z?.1:.05,y,.05,2.2,Z);for(let Z of[1.22,2,2.6,3.18])N(ne,.08,Z===1.22||Z===3.18?.1:.05,1.46,y,.05,Z,0);N(ne,.2,.05,1.6,y,.1,1.17,0);let S=s(e.curtain??Oi(e.accent,.5),{roughness:.95});for(let Z of[-1,1])for(let B=0;B<4;B++)K(ne,.055,2.5,S,.13,2.05,Z*(.72+B*.085));let U=K(ne,.025,2.4,T,.14,3.32,0,!1);U.rotation.x=Math.PI/2}let I=new Qe(new Yi(1.25,3.6),D);I.position.set(1.15,1.25,0),I.rotation.set(0,Math.PI/2,0),I.rotateX(-.72),I.userData.beam=!0,ne.add(I)}function Ve(J){for(let[se,ye,ne,I]of[[-4.6,3.3,.11,T],[-4.3,3.42,.07,y],[4.62,3.28,.09,y]]){let S=K(J,ne,Ft,I,se,ye,0,!1);S.rotation.x=Math.PI/2;for(let U=-4;U<=4;U+=2){let Z=K(J,ne*1.35,.14,M,se,ye,U,!1);Z.rotation.x=Math.PI/2}}}let yt=[3432900,15777070,13202494,9410726].map(J=>s(J,{roughness:.35,metalness:.45})),Be=new Eo(1,0);function it(J,se,ye,ne,I,S){let U=new Qe(Be,ye);U.scale.set(se,se*(.75+n.next()*.3),se*(.8+n.next()*.3)),U.rotation.set(n.next()*3,n.next()*3,0),U.position.set(ne,I,S),U.castShadow=!0,U.receiveShadow=!0,J.add(U)}function Ue(J){for(let se=-9;se<=9;se++)N(J,1.3,.05,.2,m,0,.02,se*.52,!1);for(let se of[-.42,.42])N(J,.07,.09,Ft,T,se,.09,0,!1)}function Xe(J,se,ye,ne){let I=j(J,se,ye),S=s(4869980,{roughness:.5,metalness:.7});N(I,.9,.12,1.2,M,.62,.32,0);for(let[U,Z,B,q,de,re]of[[.06,.62,1.4,.16,.7,0],[.06,.62,1.4,1.08,.7,0],[.92,.62,.06,.62,.7,-.68],[.92,.62,.06,.62,.7,.68]])N(I,U,Z,B,S,q,de,re);for(let U of[.16,1.08])N(I,.1,.06,1.5,y,U,1.02,0);for(let U of[-.42,.42])for(let Z of[.2,1.04]){let B=K(I,.2,.08,M,Z,.2,U);B.rotation.z=Math.PI/2}for(let U=0;U<15;U++)it(I,.15+n.next()*.1,U%3?ne:M,.3+n.next()*.62,.92+n.next()*.22,(n.next()-.5)*1.1)}function vt(J,se,ye,ne,I=1){let S=j(J,se,ye),U=s(ne,{roughness:.12,metalness:.1,emissive:ne,emissiveIntensity:.75}),Z=new hn(.02,.13,1,6);for(let B=0;B<9;B++){let q=new Qe(Z,U),de=(.35+n.next()*.75)*I,re=B/9*Math.PI-Math.PI/2,oe=.2+n.next()*.5;q.scale.set(I,de,I),q.position.set(.25+Math.cos(re)*.24*I,de/2-.05,Math.sin(re)*.45*I),q.rotation.set(Math.sin(re)*oe,0,-Math.cos(re)*oe),q.castShadow=!0,S.add(q)}for(let B=0;B<5;B++)it(S,.12+n.next()*.16,p,.2+n.next()*.4,.08,(n.next()-.5)*1.5*I)}function _t(J,se){for(let ye of[-1,1]){N(J,.3,bt,.32,m,ye*(at-.17),bt/2,se);let ne=N(J,.2,1.3,.22,m,ye*(at-.66),bt-.6,se,!1);ne.rotation.z=ye*-.85,N(J,.3,.03,.03,M,ye*(at-.44),2.42,se,!1),K(J,.1,.05,M,ye*(at-.56),2.32,se,!1),K(J,.07,.2,C,ye*(at-.56),2.2,se,!1),K(J,.1,.04,M,ye*(at-.56),2.09,se,!1)}}function Zt(J,se,ye){let ne=j(J,se,ye);for(let[U,Z,B]of[[.42,-.3,.9],[.46,.38,.9],[.95,.05,.7]]){K(ne,.3,B,m,U,B/2,Z);for(let q of[.2,B-.16])K(ne,.315,.06,M,U,q,Z,!1)}N(ne,.05,1.25,.05,m,1.2,.6,-.42).rotation.set(.3,0,.25),N(ne,.05,.07,.72,T,1.05,1.16,-.22).rotation.set(.3,0,.25)}let lt=[],Jt=[],Tt=[],Rt=[],Bt=[];for(let J=0;J<t;J++){let se=new en;se.position.z=Mi(J),i.add(se),Jt.push(se),Q(se,Ft,Ft,u,0,0,0,-Math.PI/2);let ye=Q(se,Ft,Ft,g,0,bt,0,Math.PI/2);Tt.push(ye),Q(se,Ft,bt,p,-at,bt/2,0,0,Math.PI/2),Q(se,Ft,bt,p,at,bt/2,0,0,-Math.PI/2);for(let q of[-1,1])N(se,.3,bt,Ft,M,q*(at+.16),bt/2,0,!1);J===0&&(Q(se,Ft,bt,p,0,bt/2,at,0,Math.PI),N(se,Ft+.6,bt,.3,M,0,bt/2,at+.16,!1),N(se,2.4,2.9,.12,y,0,1.45,at-.05),N(se,1.1,2.7,.06,m,-.58,1.38,at-.12),N(se,1.1,2.7,.06,m,.58,1.38,at-.12));for(let q of[-1,1])N(se,3.8,bt,.3,f,q*3.1,bt/2,-at);N(se,2.4,bt-2.9,.3,f,0,(bt+2.9)/2,-at);for(let q of[-1,1])N(se,.16,3,.46,y,q*1.24,1.5,-at);N(se,2.64,.16,.46,y,0,2.98,-at);let ne=new fn({color:16726574,toneMapped:!1});N(se,2.1,.05,.5,ne,0,2.88,-at,!1);let I=[-1,1].map(q=>{let de=new en;return de.position.set(q*.58,0,-at),N(de,1.16,2.86,.14,o?y:m,0,1.43,0),N(de,.86,.95,.18,M,0,2.05,0,!1),N(de,.86,1.05,.18,M,0,.78,0,!1),N(de,.72,.8,.2,o?y:m,0,2.05,0,!1),N(de,.72,.9,.2,o?y:m,0,.78,0,!1),K(de,.035,.34,T,-q*.44,1.3,.16,!1),se.add(de),{leaf:de,side:q}}),S=Q(se,.95,.36,new fn({map:Yt(Qu(J===t-1?"EXIT":String(J+2)))}),0,3.27,-at+.16);Tt.push(S),lt.push({leaves:I,open:!1,amount:0,stripMat:ne});for(let q of[-1,1]){if(o){N(se,.05,.06,Ft,C,q*(at-.03),1.02,0,!1);for(let de of[-4.75,.9,4.75])N(se,.24,bt,.34,y,q*(at-.1),bt/2,de)}else if(a)for(let de=0;de<14;de++)it(se,.08+n.next()*.2,p,q*(at-.05-n.next()*.2),.05,(n.next()-.5)*9.4);else N(se,.06,1,Ft,m,q*(at-.03),.5,0,!1),N(se,.12,.07,Ft,y,q*(at-.05),1.03,0,!1),N(se,.14,.14,Ft,y,q*(at-.06),bt-.07,0,!1);a||N(se,.1,.16,Ft,y,q*(at-.05),.08,0,!1)}let U=new en;if(U.position.set(0,0,0),K(U,.02,.5,M,0,bt-.25,0,!1),o)N(U,1.8,.08,.34,y,0,bt-.36,0,!1),N(U,1.6,.04,.22,C,0,bt-.42,0,!1);else{let q=new Qe(new Ms(.46,.3,28,1,!0),s(Oi(e.accent,.55),{side:mn,metalness:.4,roughness:.4}));q.position.y=bt-.58;let de=new Qe(new Ss(.12,16,12),C);de.position.y=bt-.68,U.add(q,de)}let Z=new Qe(new hn(.4,2.7,2.7,32,1,!0),R);if(Z.position.y=bt-2.02,U.add(Z),se.add(U),Tt.push(U),e.kit!=="noir")for(let q of[-3.2,.9,4])Tt.push(N(se,Ft,.22,.26,o?M:m,0,bt-.1,q,!1));if(o?(Ve(se),be(se,-1,-2),be(se,1,2.6),Je(se,J%2?1:-1,3.9),Je(se,J%2?-1:1,-4.1)):e.kit==="noir"?(be(se,-1,-2),be(se,-1,1.7),J%2===0?Rt.push(..._e(se,1,-.2)):Se(se,1,-.2),De(se,1,2.2,.95),De(se,1,-2.7,.8),he(se,1,4.1),he(se,-1,-4.2)):a?(Ue(se),_t(se,-3.2),_t(se,3.2),Xe(se,J%2?1:-1,-.2,yt[J%4]),vt(se,J%2?-1:1,-.2,e.crystal,1.15),vt(se,J%2?1:-1,-4.2,e.accent,.8),Zt(se,J%2?-1:1,4.1)):(Se(se,-1,-.2),Se(se,1,-.2),Re(se,1,3.95),Re(se,-1,-4.1),De(se,-1,2.2,.9),De(se,1,-2.6,.9),e.window!=="none"&&be(se,-1,3.6)),!o&&!a){let q=s(r,{map:Yt(qu(e.rug??Oi(e.accent,.45),Oi(e.accent,.62),10259042)),roughness:1});Q(se,3.6,3.6,q,0,.012,.6,-Math.PI/2)}se.traverse(q=>{q.userData.beam&&Bt.push(q)});let B=new Set([...Tt,...Rt,...lt.flatMap(q=>q.leaves.map(de=>de.leaf))]);Tt.filter(q=>q.isGroup).forEach(q=>ia(q)),lt.at(-1)?.leaves.forEach(q=>q.leaf.isGroup&&ia(q.leaf)),ia(se,B)}let kt=260,G=new Float32Array(kt*3);for(let J=0;J<kt;J++)G[J*3]=(Math.random()-.5)*9.4,G[J*3+1]=Math.random()*3.3,G[J*3+2]=(Math.random()-.5)*12;let Ht=new Ot;Ht.setAttribute("position",new Sn(G,3));let ft=new vo(Ht,new xr({color:e.lamp,size:.022,transparent:!0,opacity:.55,depthWrite:!1,blending:jn,map:Yt(na())}));ft.frustumCulled=!1,i.add(ft);let je=[0,1].map(J=>{let se=new Do(e.lamp,0,13,1.12,.65,1.5);se.castShadow=!0,se.shadow.mapSize.set(1024,1024),se.shadow.bias=-6e-4,se.shadow.normalBias=.03,se.shadow.radius=5,se.shadow.camera.near=.4,se.shadow.camera.far=9;let ye=new ji(e.accent,0,9,1.7),ne=new ji(e.sky,0,7,1.6);return i.add(se,se.target,ye,ne),{key:se,fill:ye,sky:ne,room:J<t?J:-9,level:0}});return{groups:Jt,doors:lt,overhead:Tt,beams:Bt,dust:ft,rigs:je,materials:{std:s,trimMat:y,darkMat:M,woodMat:m,brassMat:T,paperMat:w,lampMat:C},box:N,tube:K,plane:Q,animate(J,se,ye){P.uniforms.uTime.value=J;let ne=Math.max(0,Math.min(t-1,Math.round(-ye/Ft))),S=-ye/Ft-ne>0?ne+1:ne-1;(S<0||S>=t)&&(S=ne===0?1:ne-1);let U=Rt.length?.86+.14*Math.sin(J*11)*Math.sin(J*7.3):1;je.forEach((B,q)=>{let de=ne%2===q?ne:S,re=de>=0&&de<t;B.room!==de&&B.level<.02&&(B.room=de);let oe=B.room===de&&re?1:0;B.level+=(oe-B.level)*Math.min(1,se*7);let Me=Mi(B.room);B.key.position.set(0,bt-.5,Me),B.key.target.position.set(0,0,Me-.2),B.fill.position.set(3.6,1.3,Me-.2),B.sky.position.set(-3.5,2.1,Me-.4),B.key.intensity=44*B.level*(e.power??1),B.fill.intensity=9*B.level*U,B.sky.intensity=8*B.level}),Rt.forEach((B,q)=>B.scale.set(1,.75+.45*Math.abs(Math.sin(J*(5+q%5)+q*1.7)),1));let Z=Ht.attributes.position;for(let B=0;B<kt;B++){let q=Z.array[B*3+1]-se*.035;q<0&&(q=3.3),Z.array[B*3+1]=q,Z.array[B*3]+=Math.sin(J*.4+B)*se*.03}Z.needsUpdate=!0,ft.position.z=ye;for(let B of lt){let q=B.open?1:0;if(B.amount!==q){B.amount+=Math.sign(q-B.amount)*Math.min(Math.abs(q-B.amount),se*.9);let de=B.amount*B.amount*(3-2*B.amount);for(let{leaf:re,side:oe}of B.leaves)re.position.x=oe*(.58+de*1.14)}}}}}var td=[[-3.9,1.6],[3.9,1.6],[-3.9,-2],[3.9,-2],[-1.7,.4],[1.7,.4]],dm=2,rS=3.6,ed=["low","medium","high"];function Oc(i,{theme:e,rooms:t,objects:n=[],onTap:s=()=>{},onStep:r=()=>{},quality:o="auto",touch:a=!1,attract:l=!1,sensitivity:c=1,calm:h=!1}){let u=new Tc({antialias:!0,powerPreference:"high-performance"});u.toneMapping=Es,u.toneMappingExposure=e.exposure??1,u.shadowMap.type=ws,u.shadowMap.autoUpdate=!1,i.append(u.domElement);let d=new vs;d.background=new $e(e.fog);let p=new mo(e.fog,9,34),f=new Ar(u);d.environment=f.fromScene(new Dc,.04).texture,d.environmentIntensity=.16,f.dispose(),d.add(new Io(e.sky,Dn(e.floor,.8),e.ambient??.85));let g=new dn(70,1,.08,70);g.rotation.order="YXZ",d.add(g);let m=new Qi(-1,1,1,-1,.1,80);m.rotation.set(-Math.PI/2,0,0);let y=um(d,e,t),{std:M,trimMat:T,darkMat:w,woodMat:C,brassMat:b,paperMat:x}=y.materials,R=M(12174004,{roughness:.9}),D=new fn({visible:!1}),P=Yt(na()),H=n.map(E=>{let L=new en,F=new fn({color:16777215,toneMapped:!1}),ee=E.kind==="lock"?"lock":E.label,W=1.72;if(E.kind==="lock"){L.position.set(2.35,0,Mi(E.room)-at+.19),y.box(L,.92,1.12,.12,w,0,1.42,0),y.box(L,.78,.98,.08,T,0,1.42,.05),y.box(L,.6,.3,.05,F,0,1.72,.09,!1);for(let ge=0;ge<4;ge++)y.box(L,.09,.025,.02,w,-.195+ge*.13,1.66,.12,!1);for(let ge=0;ge<9;ge++)y.box(L,.13,.11,.06,R,-.19+ge%3*.19,1.42-Math.floor(ge/3)*.16,.1,!1);y.tube(L,.03,1.4,w,.3,2.6,0,!1),W=2.28}else if(E.kind==="echo"){let[ge,pe]=E.at;L.position.set(ge,0,Mi(E.room)+pe);let we=new Qe(new Ao(.11,1),F);we.position.y=1.15;let qe=new xs(new Xi({map:P,blending:jn,depthWrite:!1,opacity:.5,transparent:!0}));qe.position.y=1.15,qe.scale.setScalar(.9),L.add(we,qe),L.userData.spin=we,L.userData.halo=qe}else{let[ge,pe]=td[E.spot];L.position.set(ge,0,Mi(E.room)+pe);let we=ge<0?1:-1;if(E.look==="screen"){y.box(L,.86,.78,.72,w,0,.39,0),y.box(L,.94,.06,.8,T,0,.81,0);let qe=new en;qe.position.set(0,1.12,0),qe.rotation.y=we*.6,y.box(qe,.62,.5,.42,w,0,0,0);let pt=Zu(E.id);F.map=Yt(pt),y.box(qe,.52,.38,.02,F,0,.01,.215,!1),L.add(qe),y.box(L,.46,.03,.18,T,we*.12,.855,.27)}else if(E.look==="crate"){y.box(L,.86,.74,.76,C,0,.39,0);for(let st of[.1,.68])y.box(L,.9,.09,.8,w,0,st,0,!1);for(let st of[-.42,.42])y.box(L,.08,.74,.8,w,st,.39,0,!1);let qe=M(16777215,{map:Yt(kc(E.id)),roughness:.95}),pt=y.box(L,.32,.01,.42,qe,we*.12,.775,.06,!1);pt.rotation.y=we*.4,y.tube(L,.1,.04,w,-we*.24,.79,-.14),y.tube(L,.072,.2,F,-we*.24,.91,-.14,!1),y.tube(L,.1,.04,w,-we*.24,1.03,-.14),y.tube(L,.012,.14,b,-we*.24,1.1,-.14,!1)}else if(E.look==="case"){y.box(L,.62,.86,.62,C,0,.43,0),y.box(L,.72,.05,.72,b,0,.88,0);let qe=new Qe(new Pn(.58,.46,.58),new mi({color:13625066,transparent:!0,opacity:.16,roughness:.05,metalness:.1,depthWrite:!1}));qe.position.y=1.13,L.add(qe),y.box(L,.34,.02,.42,x,0,.98,0).rotation.set(.35,we*.5,0),y.box(L,.4,.012,.03,F,0,.915,.33,!1)}else{y.box(L,1.02,.06,.8,C,0,.79,0);for(let[st,Kt]of[[-.45,-.34],[.45,-.34],[-.45,.34],[.45,.34]])y.box(L,.07,.76,.07,T,st,.38,Kt);y.box(L,.94,.14,.7,T,0,.69,0,!1);let qe=M(16777215,{map:Yt(kc(E.id)),roughness:.95});for(let st=0;st<3;st++){let Kt=y.box(L,.3,.008,.4,st===2?qe:x,-.05+st*.05,.828+st*.009,.06,!1);Kt.rotation.y=we*(.5-st*.24)}y.tube(L,.09,.03,b,-we*.34,.835,-.2),y.tube(L,.014,.36,b,-we*.34,1.02,-.2);let pt=new Qe(new hn(.07,.15,.13,18,1,!0),F);pt.position.set(-we*.34,1.22,-.2),F.side=mn,L.add(pt)}}let xe=null;E.kind!=="echo"&&(xe=new xs(new Xi({map:Yt(Ku(ee)),transparent:!0,depthWrite:!1,toneMapped:!1})),xe.position.y=W,xe.position.z=E.kind==="lock"?.2:0,xe.scale.setScalar(.46),L.add(xe));let me=new Qe(new Pn(1.1,2,E.kind==="lock"?.5:1),D);return me.position.y=1.1,L.add(me),L.userData.id=E.id,E.kind!=="echo"&&ia(L),d.add(L),{...E,group:L,icon:xe,tint:F,baseY:W,shown:!0}}),V=new Map;function z(E,L){let F=new en,ee=M(3817315,{roughness:.85}),W=M(1908800,{roughness:.7}),xe=M(14199176,{roughness:.8}),me=new fn({color:new $e(L).multiplyScalar(1.5),toneMapped:!1}),ge=M(L,{roughness:.7}),pe=(Kt,on,ti,Bn,os,wi=F)=>{let as=new Qe(Kt,on);return as.position.set(ti,Bn,os),as.castShadow=!0,wi.add(as),as},we=new en;F.add(we),pe(new hn(.17,.31,.86,14),ee,0,.88,0,we),pe(new hn(.245,.255,.07,14),ge,0,.92,0,we),pe(new hn(.13,.2,.14,12),ee,0,1.33,0,we),pe(new Ss(.155,18,14),xe,0,1.5,0,we),pe(new hn(.29,.29,.025,24),W,0,1.585,0,we),pe(new hn(.15,.175,.17,20),W,0,1.68,0,we),pe(new hn(.178,.18,.045,20),ge,0,1.615,0,we);for(let Kt of[-1,1]){let on=pe(new hn(.052,.052,.04,16),me,Kt*.062,1.515,-.145,we);on.rotation.x=Math.PI/2}let qe=(Kt,on,ti,Bn,os)=>{let wi=new en;return wi.position.set(Kt,on,0),pe(new bo(Bn,ti,4,10),os,0,-ti/2-Bn/2,0,wi),F.add(wi),wi},pt=[qe(-.1,.5,.36,.075,W),qe(.1,.5,.36,.075,W)],st=[qe(-.25,1.24,.44,.06,ee),qe(.25,1.24,.44,.06,ee)];if(E){let Kt=Yt(ju(E)),on=new xs(new Xi({map:Kt,depthWrite:!1,toneMapped:!1}));on.scale.set(.24*Kt.image.width/Kt.image.height,.24,1),on.position.y=2.02,F.add(on)}return d.add(F),{group:F,bust:we,legs:pt,arms:st,name:E,color:L,target:null,phase:0,swing:0}}function N(E,L,F){E.phase+=F*L*3.1,E.swing+=(Math.min(1,L/2.4)-E.swing)*Math.min(1,F*9);let ee=Math.sin(E.phase)*.62*E.swing;E.legs[0].rotation.x=ee,E.legs[1].rotation.x=-ee,E.arms[0].rotation.x=-ee*.8,E.arms[1].rotation.x=ee*.8,E.bust.position.y=Math.abs(Math.cos(E.phase))*.035*E.swing}let K=[],Q={x:0,z:3,yaw:0,pitch:-.05},j=new Set,fe={x:0,y:0},ce=t*Ft,ue="3d",Se=!l,Re=null,Je=null,he=0,_e=o==="auto"?a?1:2:Math.max(0,ed.indexOf(o)),Pe=new Gt(1,1,{type:tn,samples:4}),De=new Ic(u,Pe),be=new Pc(d,g),Ve=new Pr(new ke(256,256),.42,.55,.92);De.addPass(be),De.addPass(Ve),De.addPass(new Lc);function yt(){let E=i.clientWidth||1,L=i.clientHeight||1,F=Math.min(devicePixelRatio||1,[1,1,1.75][_e]);u.setPixelRatio(F),u.setSize(E,L),De.setPixelRatio(F),De.setSize(E,L),_e===1&&Ve.setSize(E*F/2,L*F/2),g.aspect=E/L,g.fov=E<L?90:70,g.updateProjectionMatrix();let ee=E<L?18:12.4;m.left=-ee*E/L/2,m.right=ee*E/L/2,m.top=ee/2,m.bottom=-ee/2,m.updateProjectionMatrix()}function Be(){u.shadowMap.enabled=_e>0,Pe.samples!==_e*2&&(De.renderTarget1.samples=De.renderTarget2.samples=_e*2,De.renderTarget1.dispose(),De.renderTarget2.dispose());for(let E of y.rigs)E.key.castShadow=_e>0;y.dust.visible=_e>0&&ue==="3d",yt()}let it=new ResizeObserver(yt);it.observe(i);let Ue={KeyW:[0,-1],ArrowUp:[0,-1],KeyS:[0,1],ArrowDown:[0,1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},Xe=()=>["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName),vt=E=>{Se&&Ue[E.code]&&!Xe()&&(j.add(E.code),E.preventDefault())},_t=E=>j.delete(E.code),Zt=()=>j.clear();window.addEventListener("keydown",vt),window.addEventListener("keyup",_t),window.addEventListener("blur",Zt);let lt=!l&&!a&&!!u.domElement.requestPointerLock,Jt=0,Tt=!1,Rt=()=>document.pointerLockElement===u.domElement,Bt=()=>lt&&Se&&ue==="3d"&&!Rt();async function kt(E=!1){if(Bt())try{await u.domElement.requestPointerLock()}catch{E&&setTimeout(kt,1300)}}let G=()=>{Rt()&&document.exitPointerLock()},Ht=()=>{Rt()&&(Tt=!0,je=null,(!Se||ue!=="3d")&&G())},ft=(E,L,F)=>{Q.yaw-=E*F,Q.pitch=Math.max(-1,Math.min(.8,Q.pitch-L*F*.8)),J+=Math.abs(E)*F};document.addEventListener("pointerlockchange",Ht);let je=null,J=0,se=new ko,ye=u.domElement;ye.addEventListener("pointerdown",E=>{if(!l){if(Rt()){if(E.button===0&&!ne(0,0)){let L=ve.nearest();L&&s(L)}return}je={id:E.pointerId,x:E.clientX,y:E.clientY,moved:0},ye.setPointerCapture(E.pointerId),E.pointerType==="mouse"&&Bt()&&(!Tt&&++Jt>3&&(lt=!1),kt(!0))}}),ye.addEventListener("pointermove",E=>{if(Rt()){Se&&Math.abs(E.movementX)<400&&Math.abs(E.movementY)<400&&ft(E.movementX,E.movementY,.0024*c);return}if(!je||E.pointerId!==je.id)return;let L=E.clientX-je.x,F=E.clientY-je.y;je.x=E.clientX,je.y=E.clientY,je.moved+=Math.abs(L)+Math.abs(F),ue==="3d"&&Se&&ft(L,F,(E.pointerType==="touch"?.0062:.005)*c)}),ye.addEventListener("pointerup",E=>{if(!je||E.pointerId!==je.id)return;let L=je.moved<9;if(je=null,!L||!Se)return;let F=ye.getBoundingClientRect();ne((E.clientX-F.left)/F.width*2-1,-((E.clientY-F.top)/F.height)*2+1)});function ne(E,L){se.setFromCamera(new ke(E,L),ue==="3d"?g:m);for(let F of se.intersectObjects(H.filter(ee=>ee.group.visible).map(ee=>ee.group),!0)){let ee=F.object;for(;ee&&!ee.userData.id;)ee=ee.parent;let W=H.find(xe=>xe.id===ee?.userData.id);if(W&&I(W)<=dm+.6)return s(W.id),!0}return!1}ye.addEventListener("pointercancel",()=>{je=null});let I=E=>Math.hypot(E.group.position.x-Q.x,E.group.position.z-Q.z);function S(E,L){if(Math.abs(E)>at-.4||L>at-.45||L<at-ce+.45)return!1;for(let W=0;W<t-1;W++)if(Math.abs(L-(Mi(W)-at))<.5&&(Math.abs(E)>.85||y.doors[W].amount<.55))return!1;let F=L-Mi(Math.max(0,Math.min(t-1,Math.round(-L/Ft)))),ee=e.kit==="mine"?1.5:.75;return e.kit!=="station"&&Math.abs(E)>at-ee&&F>(ee>1?-1.1:-1.4)&&F<(ee>1?.75:1)?!1:!H.some(W=>W.kind==="doc"&&Math.abs(W.group.position.x-E)<.72&&Math.abs(W.group.position.z-L)<.62)}let U=performance.now(),Z=0,B=0,q=0,de=0,re=0,oe={frames:0,seconds:0},Me=1;function Ne(E){if(o!=="auto"||E>.4){oe={frames:0,seconds:0};return}oe.frames++,oe.seconds+=E,!(oe.seconds<2.5)&&(oe.frames/oe.seconds<38&&_e>0&&(_e--,Be()),oe={frames:0,seconds:0})}function O(E){Z=requestAnimationFrame(O);let L=(E-U)/1e3,F=Math.min(.25,L);U=E,B+=F,Ne(L);let ee=0,W=fe.x,xe=fe.y;for(let pe of j)W+=Ue[pe][0],xe+=Ue[pe][1];let me=Math.hypot(W,xe);if(Se&&me>.1){me>1&&(W/=me,xe/=me);let pe=W,we=xe;if(ue==="3d"){let on=Math.sin(Q.yaw),ti=Math.cos(Q.yaw);pe=W*ti+xe*on,we=-W*on+xe*ti}else Q.yaw=Math.atan2(-pe,-we);let qe=Math.ceil(F/.05),pt=rS*F/qe,st=[Q.x,Q.z];for(let on=0;on<qe;on++)S(Q.x+pe*pt,Q.z)&&(Q.x+=pe*pt),S(Q.x,Q.z+we*pt)&&(Q.z+=we*pt);let Kt=Math.hypot(Q.x-st[0],Q.z-st[1]);ee=Kt/Math.max(F,.001),re+=Kt,q+=Kt,q>1.35&&(q=0,r())}if(de+=ee*F*2.35,l){let pe=h?0:B;g.position.set(-.6+Math.sin(pe*.09)*.9,1.75,3.5+Math.cos(pe*.07)*.5),g.rotation.set(-.07+Math.sin(pe*.11)*.02,-.26+Math.sin(pe*.08)*.16,0)}else{he=Math.max(0,he-F*2.2);let pe=h?0:Math.min(1,ee/3),we=h?0:he;g.position.set(Q.x+Math.sin(de)*.018*pe+(Math.random()-.5)*we*.06,1.62+Math.abs(Math.cos(de))*.035*pe,Q.z),g.rotation.set(Q.pitch+(Math.random()-.5)*we*.02,Q.yaw,0)}m.position.set(0,20,Math.min(Q.z,at+1.2-m.top)),Re&&(Re.group.position.set(Q.x,0,Q.z),Re.group.rotation.y=Q.yaw,Re.group.visible=ue==="2d",N(Re,ee,F));for(let pe of V.values()){if(!pe.target)continue;let we=Math.min(1,F*9),qe=pe.target[0]-pe.group.position.x,pt=pe.target[1]-pe.group.position.z;pe.group.position.x+=qe*we,pe.group.position.z+=pt*we;let st=pe.target[2]-pe.group.rotation.y;st=Math.atan2(Math.sin(st),Math.cos(st)),pe.group.rotation.y+=st*we,pe.group.visible=ue!=="3d"||Math.hypot(pe.group.position.x-Q.x,pe.group.position.z-Q.z)>.75,N(pe,Math.hypot(qe,pt)*we/Math.max(F,.001),F)}for(let pe of H)if(pe.icon){let qe=.46*(pe.id===Je?1.28+Math.sin(B*6)*.06:1)*(ue==="3d"?Math.min(1,.3+I(pe)*.24):1);pe.icon.scale.setScalar(pe.icon.scale.x+(qe-pe.icon.scale.x)*Math.min(1,F*10)),pe.icon.position.y=pe.baseY+Math.sin(B*1.6+pe.group.position.x)*.035}else pe.group.userData.spin.rotation.y+=F*1.4,pe.group.userData.spin.position.y=pe.group.userData.halo.position.y=1.15+Math.sin(B*1.3)*.08;y.animate(B,F,ue==="3d"?g.position.z:Q.z);for(let pe=K.length-1;pe>=0;pe--){let we=K[pe];we.life-=F,we.rings.forEach((qe,pt)=>{let st=(B*.8+pt*.5)%1;qe.scale.setScalar(.3+st*1.5),qe.material.opacity=(1-st)*Math.min(1,we.life)}),we.pole.material.opacity=.5*Math.min(1,we.life),we.life<=0&&(d.remove(we.group),K.splice(pe,1))}Me+=F,Me>(_e===2?.045:.12)&&(Me=0,u.shadowMap.needsUpdate=!0);let ge=ue==="3d"?g:m;_e>0&&ue==="3d"?(be.camera=ge,De.render(F)):u.render(d,ge)}function le(E){ue=E;for(let L of[...y.overhead,...y.beams])L.visible=ue==="3d";y.dust.visible=_e>0&&ue==="3d",d.fog=ue==="3d"?p:null,ue==="3d"?kt():G()}le("3d"),Be(),Z=requestAnimationFrame(O);let ve={scene:d,setMode:le,get looking(){return Rt()?"on":Bt()?"off":null},pose:Q,stick:fe,get activity(){return{travelled:re,turned:J}},get qualityLevel(){return ed[_e]},get drawCalls(){return u.info.render.calls},tune(E){c=E.sensitivity,h=E.calm,E.quality!==o&&(o=E.quality,_e=o==="auto"?a?1:2:Math.max(0,ed.indexOf(o)),Be())},setEnabled(E){if(Se=E,E){kt();return}j.clear(),fe.x=fe.y=0,G()},nearest(){let E=null;for(let L of H){if(!L.group.visible)continue;let F=I(L);F<=dm&&(!E||F<E.d)&&(E={id:L.id,d:F})}return Je=E?.id||null,Je},setDoors(E,L){y.doors.forEach((F,ee)=>{F.open=ee<E,F.stripMat.color.set(F.open?3727498:16726574),L&&(F.amount=F.open?.999:0)}),y.groups.forEach((F,ee)=>{F.visible=ee<=E}),H.forEach(F=>{F.group.visible=F.shown&&F.room<=E}),this.reached=E},reached:0,setShown(E,L){let F=H.find(ee=>ee.id===E);F&&(F.shown=L,F.group.visible=L&&F.room<=this.reached)},setMarker(E,L){let F=H.find(W=>W.id===E);if(!F)return;let ee=new $e(L);F.tint.color.copy(ee).multiplyScalar(1.35),F.icon?.material.color.copy(ee).multiplyScalar(1.25),F.group.userData.halo?.material.color.copy(ee)},setSelf(E,L){Re&&d.remove(Re.group),Re=z(E,L)},setOthers(E){let L=new Set(E.map(F=>F.id));for(let[F,ee]of V)L.has(F)||(d.remove(ee.group),V.delete(F));for(let F of E){let ee=V.get(F.id);(!ee||ee.name!==F.name||ee.color!==F.color)&&(ee&&d.remove(ee.group),ee=z(F.name,F.color),F.pos&&ee.group.position.set(F.pos[0],0,F.pos[1]),V.set(F.id,ee)),ee.target=F.pos,ee.group.visible=!!F.pos}},ping(E,L,F){let ee=new en,W=()=>new fn({color:F,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}),xe=[0,1].map(()=>{let ge=new Qe(new bs(.45,.035,8,32),W());return ge.rotation.x=Math.PI/2,ge}),me=new Qe(new hn(.02,.02,bt-.4,8),W());me.position.y=(bt-.4)/2,ee.add(...xe,me),ee.position.set(E,.08,L),ee.renderOrder=9,d.add(ee),K.push({group:ee,rings:xe,pole:me,life:6})},shake(E=1){he=E},dispose(){Se=!1,G(),document.removeEventListener("pointerlockchange",Ht),cancelAnimationFrame(Z),it.disconnect(),window.removeEventListener("keydown",vt),window.removeEventListener("keyup",_t),window.removeEventListener("blur",Zt),d.traverse(E=>{E.geometry?.dispose();for(let L of[E.material].flat())L?.map?.dispose(),L?.bumpMap?.dispose(),L?.dispose()}),d.environment?.dispose(),De.dispose(),Pe.dispose(),u.dispose(),u.forceContextLoss(),ye.remove()}};return ve}var oS={title:["\u76F2\u533A\u8C03\u67E5\u5C40","Blindspot Bureau"],tagline:["\u4F60\u770B\u5230\u7684\u53EA\u662F\u4E00\u90E8\u5206\u3002\u8BF4\u51FA\u6765\uFF0C\u62FC\u8D77\u6765\uFF0C\u7834\u6848\u3002","You only see part of it. Say it, piece it together, close the case."],solo:["\u5355\u4EBA\u8C03\u67E5","Play solo"],soloNote:["{themes} \u4E2A\u4E3B\u9898\uFF0C{cases} \u5173","{themes} themes, {cases} cases"],friends:["\u548C\u670B\u53CB\u4E00\u8D77","Play with friends"],friendsNote:["2\u20136 \u4EBA\uFF0C\u4F1A\u81EA\u52A8\u5B58\u6863","2\u20136 players, saved as you go"],daily:["\u6BCF\u65E5\u8C1C\u6848","Daily case"],dailyOpen:["\u4ECA\u5929\u7684\u8FD8\u6CA1\u7834","Today's is still open"],dailyDone:["\u4ECA\u5929\u5DF2\u7ED3\u6848","Solved today"],streak:["\u8FDE\u7EED {n} \u5929","{n}-day streak"],archive:["\u6211\u7684\u6863\u6848","My files"],settings:["\u8BBE\u7F6E","Settings"],quit:["\u9000\u51FA\u6E38\u620F","Quit game"],back:["\u8FD4\u56DE","Back"],nickname:["\u4F60\u7684\u6635\u79F0","Your nickname"],create:["\u5F00\u65B0\u623F\u95F4","Start a new room"],orJoin:["\u6216\u8005\u8F93\u5165\u670B\u53CB\u7ED9\u4F60\u7684\u623F\u95F4\u7801","Or enter the code a friend gave you"],join:["\u52A0\u5165","Join"],codeHint:["5 \u4F4D\u623F\u95F4\u7801","5-character code"],localMode:["\u8054\u673A\u8FD8\u6CA1\u8BBE\u7F6E\uFF0C\u73B0\u5728\u662F\u672C\u673A\u6D4B\u8BD5\u6A21\u5F0F\uFF1A\u53EA\u6709\u8FD9\u4E2A\u6D4F\u89C8\u5668\u7684\u6807\u7B7E\u9875\u80FD\u4E92\u76F8\u770B\u5230\u3002","Online play is not set up, so only tabs of this browser can see each other."],connecting:["\u8FDE\u63A5\u4E2D\u2026","Connecting\u2026"],netError:["\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u518D\u8BD5\u3002","Could not connect. Check your network and try again."],needName:["\u8BF7\u5148\u8F93\u5165\u6635\u79F0\u3002","Enter a nickname first."],badCode:["\u623F\u95F4\u7801\u662F 5 \u4E2A\u5B57\u6BCD\u6216\u6570\u5B57\uFF0C\u8BF7\u518D\u68C0\u67E5\u4E00\u6B21\u3002","A room code is 5 letters or digits. Check it again."],noRoom:["\u6CA1\u6709 {code} \u8FD9\u4E2A\u623F\u95F4\u3002\u8BF7\u5BF9\u65B9\u786E\u8BA4\u623F\u95F4\u7801\uFF0C\u5E76\u8BA9\u53CC\u65B9\u90FD\u5237\u65B0\u4E00\u6B21\u9875\u9762\u3002","There is no room {code}. Ask the host to check the code, and both refresh the page."],oldRoom:["\u4F60\u548C\u623F\u4E3B\u7684\u6E38\u620F\u7248\u672C\u4E0D\u540C\uFF0C\u53CC\u65B9\u90FD\u5237\u65B0\u4E00\u6B21\u9875\u9762\u5C31\u597D\u3002","You and the host have different versions. Both of you: refresh the page."],roomFull:["\u623F\u95F4\u5DF2\u6EE1\uFF0C\u6700\u591A 6 \u4EBA\u3002","The room is full (6 players max)."],inGame:["\u8FD9\u4E2A\u623F\u95F4\u5DF2\u7ECF\u5F00\u59CB\u4E86\uFF0C\u4E0D\u80FD\u4E2D\u9014\u52A0\u5165\u3002","That case has already started, so you cannot join now."],steamOnly:["\u623F\u4E3B\u9009\u7684\u6848\u5B50\u53EA\u5728 Steam \u5B8C\u6574\u7248\u91CC\u6709\u3002\u8BF7\u623F\u4E3B\u6362\u4E00\u4E2A\u6848\u5B50\u3002","The host picked a case that is only in the full Steam version. Ask them to choose another."],roomGone:["\u623F\u95F4\u5DF2\u7ECF\u5173\u95ED\u3002","The room was closed."],room:["\u623F\u95F4\u7801","Room code"],copy:["\u590D\u5236\u9080\u8BF7","Copy invite"],copied:["\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427","Copied. Send it to your friends"],players:["\u961F\u5458 {n}/6","Team {n}/6"],waitFriends:["\u628A\u623F\u95F4\u7801\u53D1\u7ED9\u670B\u53CB\u3002\u8FD9\u4E2A\u9875\u9762\u4E0D\u8981\u5173\u3002","Send the code to your friends, and keep this page open."],host:["\u623F\u4E3B","host"],you:["\u4F60","you"],offline:["\u79BB\u7EBF","offline"],hostPicks:["\u7B49\u623F\u4E3B\u9009\u6848\u5B50","Waiting for the host to choose a case"],locked:["\u5148\u7ED3\u6389\u4E0A\u4E00\u4E2A\u6848\u5B50","Close the previous case first"],sealed:["\u5DF2\u5C01\u5B58","Sealed"],lockedShort:["\u672A\u89E3\u9501","Locked"],sealedNote:["\u8FD9\u4EFD\u6863\u6848\u8FD8\u5C01\u7740\u3002\u770B\u4E00\u652F\u5E7F\u544A\u5C31\u80FD\u6253\u5F00\uFF0C\u6216\u8005\u628A\u4E0A\u4E00\u6848\u300A{name}\u300B\u62FF\u5230\u4E09\u661F\uFF0C\u514D\u8D39\u6253\u5F00\u3002","This file is still sealed. Watch an ad to open it, or earn three stars on the case before it, {name}."],sealedNext:["\u4E0B\u4E00\u4E2A\u6848\u5B50\u300A{name}\u300B\u8FD8\u5C01\u7740\u3002\u770B\u4E00\u652F\u5E7F\u544A\uFF0C\u6216\u8005\u628A\u8FD9\u4E00\u6848\u62FF\u5230\u4E09\u661F\uFF0C\u90FD\u80FD\u6253\u5F00\u3002","The next case, {name}, is sealed. Watch an ad to open it, or earn three stars on this one."],unsealAd:["\u770B\u5E7F\u544A\u6253\u5F00","Watch an ad to open"],unsealStars:["\u53BB\u62FF\u4E09\u661F\u6253\u5F00","Earn three stars"],unsealed:["\u300A{name}\u300B\u6253\u5F00\u4E86","{name} is open"],unsealFailed:["\u5E7F\u544A\u6CA1\u6709\u64AD\u5B8C\uFF0C\u6216\u8005\u73B0\u5728\u6CA1\u6709\u5E7F\u544A\uFF0C\u6848\u5B50\u8FD8\u6CA1\u6253\u5F00\u3002\u7B49\u4E00\u4E0B\u518D\u8BD5\uFF0C\u6216\u628A\u4E0A\u4E00\u6848\u62FF\u5230\u4E09\u661F\u3002","The ad did not finish, or there is none right now, so the case is still sealed. Try again later, or earn three stars on the case before."],adLoading:["\u5E7F\u544A\u8F7D\u5165\u4E2D\u2026","Loading ad\u2026"],cold:["\u968F\u673A\u6848\u5B50","Random cases"],coldBlurb:["\u7528\u8FD9\u4E2A\u4E3B\u9898\u7684\u8C1C\u9898\u968F\u673A\u7EC4\u6210\uFF0C\u6BCF\u6B21\u90FD\u4E0D\u4E00\u6837\u3002","Put together from this theme's puzzles, different every time."],cold1:["2 \u9053\u9501","2 locks"],cold2:["3 \u9053\u9501","3 locks"],cold3:["4 \u9053\u9501","4 locks"],start:["\u5F00\u59CB\u8C03\u67E5","Start the case"],needTwo:["\u81F3\u5C11\u8981 2 \u4E2A\u4EBA\u624D\u80FD\u5F00\u59CB","You need at least 2 players"],leave:["\u79BB\u5F00","Leave"],leaveSure:["\u79BB\u5F00\u8FD9\u4E00\u5173\uFF1F\u5DF2\u7ECF\u7ED3\u6389\u7684\u6848\u5B50\u90FD\u5B58\u597D\u4E86\uFF0C\u8FD9\u4E00\u5173\u8981\u91CD\u65B0\u5F00\u59CB\u3002","Leave this case? Closed cases are saved, but this one starts over."],stay:["\u7EE7\u7EED\u8C03\u67E5","Keep playing"],voiceOn:["\u5F00\u542F\u8BED\u97F3","Join voice"],mute:["\u9759\u97F3","Mute"],unmute:["\u53D6\u6D88\u9759\u97F3","Unmute"],listenOnly:["\u62FF\u4E0D\u5230\u9EA6\u514B\u98CE\uFF0C\u4F60\u53EA\u80FD\u542C\u3002","No microphone access, so you can only listen."],view2d:["\u4FEF\u89C6","Top view"],view3d:["\u7B2C\u4E00\u4EBA\u79F0","First person"],notebook:["\u7B14\u8BB0","Notes"],chat:["\u804A\u5929","Chat"],hints:["\u63D0\u793A","Hints"],ping:["\u6807\u8BB0","Ping"],interact:["\u67E5\u770B","Look"],operate:["\u5F00\u9501","Open lock"],listen:["\u8046\u542C","Listen"],close:["\u5173\u95ED","Close"],send:["\u53D1\u9001","Send"],add:["\u8BB0\u4E0B","Add"],notePh:["\u5168\u961F\u90FD\u770B\u5F97\u5230","The whole team can see this"],emptyNotes:["\u8FD8\u6CA1\u6709\u7B14\u8BB0\u3002\u628A\u770B\u5230\u7684\u7EBF\u7D22\u8BB0\u5728\u8FD9\u91CC\uFF0C\u5F00\u9501\u65F6\u4E5F\u80FD\u7FFB\u770B\u3002","No notes yet. Write clues here so you can check them at the lock."],typeMsg:["\u8BF4\u70B9\u4EC0\u4E48","Say something"],chatOff:["\u6587\u5B57\u804A\u5929\u5DF2\u5173\u95ED\uFF0C\u53EF\u4EE5\u7528\u4E0B\u9762\u7684\u5FEB\u6377\u77ED\u53E5\u3002","Text chat is off. You can still use the quick phrases."],lockOf:["\u7B2C {n} \u9053\u9501\uFF0C\u5171 {total} \u9053","Lock {n} of {total}"],clue:["\u770B\u4E0D\u6E05\u7684\u6587\u4EF6","Unreadable document"],lockedClue:["\u8FD9\u4EFD\u6587\u4EF6\u53EA\u6709\u300C{name}\u300D\u7684\u955C\u7247\u80FD\u770B\u6E05\u3002\u53EB\u961F\u53CB\u8FC7\u6765\u770B\uFF0C\u518D\u5FF5\u7ED9\u4F60\u542C\u3002","Only {name}'s lens can read this. Call them over and have them read it to you."],lockedSolo:["\u8FD9\u4EFD\u6587\u4EF6\u8981\u7528\u53E6\u4E00\u7247\u955C\u7247\u770B\u3002","This one needs a different lens."],useLens:["\u6362\u4E0A\u7B2C {n} \u7247\u955C\u7247","Switch to lens {n}"],lens:["\u955C\u7247 {n}","Lens {n}"],solvedAlready:["\u8FD9\u9053\u9501\u5DF2\u7ECF\u6253\u5F00\u4E86\u3002","This lock is already open."],submit:["\u786E\u8BA4","Confirm"],erase:["\u5220\u9664","Delete"],wrong:["\u4E0D\u5BF9\uFF0C\u6263 30 \u79D2\u3002\u6253\u5F00\u201C\u63D0\u793A\u201D\u770B\u770B\u8FD8\u7F3A\u54EA\u4E00\u4EFD\u7EBF\u7D22\u3002","Not right. 30 seconds lost. Open Hints to see which clue is missing."],wrongFree:["\u4E0D\u5BF9\u3002\u518D\u770B\u770B\u8FD8\u6709\u54EA\u4EFD\u6587\u4EF6\u6CA1\u7528\u4E0A\u3002","Not right. Is there a document you have not used?"],wait:["\u7B49\u51E0\u79D2\u518D\u8BD5\u3002","Wait a few seconds before trying again."],opened:["\u9501\u5F00\u4E86","Unlocked"],askHint:["\u4E0B\u4E00\u6B65\uFF1A{step}","Next: {step}"],hintWait:["{s} \u79D2\u540E\u53EF\u4EE5\u770B\uFF1A{step}","In {s}s: {step}"],hintCost:["\u770B\u4E86\u63D0\u793A\uFF0C\u7ED3\u6848\u65F6\u5C11\u4E00\u9897\u661F\u3002\u4E00\u6B21\u53EA\u770B\u4E00\u6B65\uFF0C\u770B\u61C2\u4E86\u5C31\u81EA\u5DF1\u8BD5\u3002","Using hints costs one star. They come one step at a time, so try again after each."],pinged:["{name} \u6807\u8BB0\u4E86\u4E00\u4E2A\u4F4D\u7F6E","{name} marked a spot"],won:["\u7ED3\u6848","Case closed"],lost:["\u65F6\u95F4\u5230","Out of time"],lostNote:["\u7EBF\u7D22\u8FD8\u5728\uFF0C\u4F60\u4EEC\u5DF2\u7ECF\u5F88\u63A5\u8FD1\u4E86\u3002","The clues are still there. You were close."],time:["\u7528\u65F6","Time"],limit:["\u9650\u65F6","Time limit"],best:["\u6700\u5FEB","Best"],mistakes:["\u9519\u8BEF","Mistakes"],hintsUsed:["\u63D0\u793A","Hints"],starRule:["\u7ED3\u6848\u4E00\u9897\u661F\uFF0C\u4E0D\u7528\u63D0\u793A\u4E00\u9897\u661F\uFF0C\u6700\u591A\u9519\u4E00\u6B21\u5E76\u5728\u4E00\u534A\u65F6\u95F4\u5185\u5B8C\u6210\u4E00\u9897\u661F\u3002\u770B\u4E86\u7B54\u6848\u5C31\u53EA\u6709\u4E00\u9897\u661F\u3002","One star for closing the case, one for using no hints, one for at most one mistake in under half the time. Looking at the answer leaves you with one star."],next:["\u4E0B\u4E00\u4E2A\u6848\u5B50","Next case"],again:["\u518D\u73A9\u4E00\u6B21","Play again"],retry:["\u91CD\u65B0\u8C03\u67E5","Try again"],another:["\u518D\u6765\u4E00\u4E2A\u968F\u673A\u6848\u5B50","Another random case"],toLobby:["\u9009\u522B\u7684\u6848\u5B50","Choose another case"],home:["\u56DE\u5230\u4E3B\u9875","Main menu"],waitHost:["\u7B49\u623F\u4E3B\u51B3\u5B9A\u4E0B\u4E00\u6B65","Waiting for the host"],moreTime:["\u770B\u5E7F\u544A\uFF0C\u591A 5 \u5206\u949F","Watch an ad for 5 more minutes"],adFailed:["\u5E7F\u544A\u6CA1\u6709\u64AD\u5B8C\uFF0C\u6CA1\u6709\u52A0\u65F6\u95F4\u3002","The ad did not finish, so no time was added."],shareDaily:["\u590D\u5236\u6210\u7EE9","Copy result"],shareText:[`\u76F2\u533A\u8C03\u67E5\u5C40 \u6BCF\u65E5\u8C1C\u6848 {date}
{stars} \u7528\u65F6 {time}`,`Blindspot Bureau daily case {date}
{stars} in {time}`],awardGot:["\u83B7\u5F97\u52CB\u7AE0\uFF1A{name}","Award earned: {name}"],echoFound:["\u4F60\u542C\u89C1\u4E00\u6BB5\u56DE\u58F0","You hear an echo"],echoSaved:["\u5DF2\u6536\u8FDB\u201C\u6211\u7684\u6863\u6848\u201D\u3002","Saved to My files."],awards:["\u52CB\u7AE0","Awards"],memos:["\u542C\u89C1\u7684\u56DE\u58F0","Echoes heard"],memoMissing:["\u8FD8\u6CA1\u627E\u5230","Not found yet"],memoHint:["\u6BCF\u4E2A\u6545\u4E8B\u6848\u5B50\u91CC\u90FD\u85CF\u7740\u4E00\u6BB5\u56DE\u58F0\uFF0C\u53EA\u6709\u4E00\u7247\u955C\u7247\u770B\u5F97\u89C1\u5B83\u3002","Every story case hides one echo that only one lens can see."],statSolved:["\u7ED3\u6848","Cases closed"],statLocks:["\u5F00\u9501","Locks opened"],statStars:["\u661F\u661F","Stars"],statCoop:["\u5408\u4F5C\u7ED3\u6848","With friends"],setLang:["\u8BED\u8A00","Language"],setMusic:["\u97F3\u4E50","Music"],setSfx:["\u97F3\u6548","Sound effects"],setLook:["\u8F6C\u5411\u7075\u654F\u5EA6","Look sensitivity"],setQuality:["\u753B\u8D28","Graphics"],qAuto:["\u81EA\u52A8","Auto"],qLow:["\u4F4E","Low"],qMedium:["\u4E2D","Medium"],qHigh:["\u9AD8","High"],on:["\u5F00","On"],off:["\u5173","Off"],setCalm:["\u51CF\u5C11\u6643\u52A8","Reduce motion"],privacy:["\u9690\u79C1\u8BF4\u660E","Privacy"],tut1:["\u5148\u8D70\u51E0\u6B65\uFF0C\u770B\u770B\u56DB\u5468\u3002","Take a few steps and look around."],tut1keys:["WASD \u6216\u65B9\u5411\u952E\u79FB\u52A8\uFF0C\u79FB\u52A8\u9F20\u6807\u770B\u56DB\u5468\u3002\u6309 Esc \u53EF\u4EE5\u653E\u5F00\u9F20\u6807\u3002","WASD or arrow keys to move, move the mouse to look around. Esc frees the mouse."],tut1touch:["\u7528\u5DE6\u4E0B\u89D2\u7684\u6447\u6746\u79FB\u52A8\uFF0C\u62D6\u52A8\u753B\u9762\u6765\u8F6C\u5934","Move with the stick at the lower left, drag the screen to look around"],tut2:["\u6709\u7F16\u53F7\u7684\u5706\u5708\u5C31\u662F\u7EBF\u7D22\u3002\u8D70\u5230\u65C1\u8FB9\uFF0C\u70B9\u201C\u67E5\u770B\u201D\u3002","The numbered circles are clues. Walk up to one and choose Look."],tut2keys:["\u6709\u7F16\u53F7\u7684\u5706\u5708\u5C31\u662F\u7EBF\u7D22\u3002\u8D70\u5230\u65C1\u8FB9\uFF0C\u6309 E \u6216\u70B9\u4E00\u4E0B\u9F20\u6807\u3002","The numbered circles are clues. Walk up to one and press E or click."],tut3:["\u770B\u4E0D\u6E05\uFF1F\u6362\u4E0A\u540C\u4E00\u4E2A\u989C\u8272\u7684\u955C\u7247\u518D\u770B\u3002\u628A\u4E09\u4EFD\u7EBF\u7D22\u90FD\u770B\u5B8C\u3002","Too blurry? Switch to the lens of the same colour. Read all three clues."],tut4:["\u7EBF\u7D22\u9F50\u4E86\u3002\u53BB\u95E8\u8FB9\u6709\u9501\u56FE\u6848\u7684\u9762\u677F\uFF0C\u628A\u5BC6\u7801\u62FC\u51FA\u6765\u3002","You have all the clues. Go to the panel with the lock by the door and work out the code."],skip:["\u8DF3\u8FC7\u6559\u5B66","Skip the training"],helpKeys:["WASD \u79FB\u52A8|\u9F20\u6807 \u770B\u56DB\u5468|E \u6216\u70B9\u51FB \u67E5\u770B|Q \u6807\u8BB0|Esc \u653E\u5F00\u9F20\u6807","WASD move|Mouse to look around|E or click to use|Q ping|Esc frees the mouse"],helpSolo:["WASD \u79FB\u52A8|\u9F20\u6807 \u770B\u56DB\u5468|E \u6216\u70B9\u51FB \u67E5\u770B|1\u20133 \u6362\u955C\u7247|Esc \u653E\u5F00\u9F20\u6807","WASD move|Mouse to look around|E or click to use|1\u20133 switch lens|Esc frees the mouse"],lookHint:["\u70B9\u4E00\u4E0B\u753B\u9762\uFF0C\u7528\u9F20\u6807\u770B\u56DB\u5468","Click the view to look around with the mouse"],noWebgl:["\u8FD9\u4E2A\u6D4F\u89C8\u5668\u663E\u793A\u4E0D\u4E86 3D\u3002\u8BF7\u66F4\u65B0\u6D4F\u89C8\u5668\uFF0C\u6216\u6253\u5F00\u786C\u4EF6\u52A0\u901F\u3002","This browser cannot show 3D. Update it, or turn on hardware acceleration."],lampGoal:["\u6700\u540E\u8981\u4EAE\u7684\u706F","Lamps that must end up lit"],lampStart:["\u73B0\u5728\u4E94\u76CF\u706F\u90FD\u662F\u706D\u7684\u3002","All five lamps are off now."],flips:["\u4F1A\u5207\u6362","flips"],playSignal:["\u64AD\u653E\u4FE1\u53F7","Play the signal"],channel:["\u9891\u9053 {n}","Channel {n}"],peakHeight:["\u6CE2\u5CF0\u9AD8\u5EA6","Peak height"],peakCount:["\u6CE2\u5CF0\u6570\u91CF","Number of peaks"],hourHand:["\u65F6\u9488","Hour hand"],minuteHand:["\u5206\u9488","Minute hand"],friendsSaved:["\u6709 {n} \u4E2A\u5B58\u6863\u53EF\u4EE5\u7EE7\u7EED","{n} saved rooms to continue"],training:["\u65B0\u624B\u6559\u5B66","Training"],trainingFirst:["\u7B2C\u4E00\u6B21\u73A9\u4F1A\u5148\u5E26\u4F60\u505A\u4E00\u6B21\u6559\u5B66\uFF0C\u5927\u7EA6 2 \u5206\u949F\u3002","The first time, a 2-minute training comes first."],createNote:["\u65B0\u623F\u95F4\u4ECE\u7B2C\u4E00\u5173\u5F00\u59CB\uFF0C\u548C\u4F60\u81EA\u5DF1\u7684\u8FDB\u5EA6\u5206\u5F00\u3002","A new room starts from the first case, separate from your solo progress."],savedRooms:["\u7EE7\u7EED\u4E0A\u6B21\u7684\u623F\u95F4","Continue a saved room"],roomWith:["\u548C {names}","With {names}"],roomAlone:["\u8FD8\u6CA1\u6709\u961F\u53CB\u8FDB\u6765\u8FC7","No teammates yet"],roomDone:["\u7ED3\u6848 {n}/{total}\uFF0C{stars} \u9897\u661F","{n}/{total} cases closed, {stars} stars"],roomFresh:["\u8FD8\u6CA1\u7ED3\u6848","No cases closed yet"],continueRoom:["\u7EE7\u7EED","Continue"],eraseRoom:["\u5220\u9664","Delete"],eraseSure:["\u771F\u7684\u5220\u9664\uFF1F","Really delete?"],roomSaves:["\u7ED3\u6389\u7684\u6848\u5B50\u4F1A\u81EA\u52A8\u5B58\u8FDB\u8FD9\u4E2A\u623F\u95F4\u3002","Closed cases are saved in this room."],themes:["\u6362\u4E3B\u9898","Themes"],chooseTheme:["\u9009\u4E00\u4E2A\u4E3B\u9898","Choose a theme"],themeDone:["\u7ED3\u6848 {n}/{total}","{n}/{total} closed"],locks:["\u9501","Locks"],unread:["\u8FD8\u6709 {n} \u4EFD\u7EBF\u7D22\u6CA1\u4EBA\u770B\u8FC7\u3002\u5148\u53BB\u770B\u5B8C\uFF0C\u7B54\u6848\u624D\u62FC\u5F97\u9F50\u3002","{n} of the clues have not been read yet. You need all of them."],hintStep1:["\u4ECE\u54EA\u91CC\u5F00\u59CB","Where to start"],hintStep2:["\u5148\u505A\u597D\u7B2C\u4E00\u6B65","The first step, done for you"],hintStep3:["\u53EA\u5DEE\u6700\u540E\u4E00\u6B65","Everything but the last step"],hintStep4:["\u7B54\u6848","The answer"],answerCost:["\u76F4\u63A5\u770B\u7B54\u6848\uFF0C\u8FD9\u4E00\u6848\u6700\u591A\u4E00\u9897\u661F\u3002","If you look at the answer, this case earns one star at most."],clueN:["\u7EBF\u7D22 {n}","Clue {n}"],clueRead:["\u770B\u8FC7\u4E86","Read"],clueUnread:["\u8FD8\u6CA1\u770B","Not read"],cluesLeft:["\u5148\u628A\u8FD8\u6CA1\u770B\u7684 {n} \u4EFD\u7EBF\u7D22\u770B\u5B8C\uFF0C\u53EB\u90A3\u4F4D\u961F\u53CB\u5FF5\u51FA\u6765\u3002","First get the {n} unread clues read: ask that teammate to read them out."],cluesLeftSolo:["\u5148\u6362\u4E0A\u90A3\u4E2A\u989C\u8272\u7684\u955C\u7247\uFF0C\u628A\u8FD8\u6CA1\u770B\u7684 {n} \u4EFD\u7EBF\u7D22\u770B\u5B8C\u3002","First switch to the lens of that colour and read the {n} unread clues."],nudge:["\u5361\u4F4F\u4E86\uFF1F\u6309 H \u6253\u5F00\u63D0\u793A\uFF0C\u4F1A\u4E00\u6B65\u4E00\u6B65\u6559\u4F60\u3002","Stuck? Press H for hints, one step at a time."],nudgeTouch:["\u5361\u4F4F\u4E86\uFF1F\u70B9\u201C\u63D0\u793A\u201D\uFF0C\u4F1A\u4E00\u6B65\u4E00\u6B65\u6559\u4F60\u3002","Stuck? Tap Hints for help, one step at a time."],trained:["\u5B66\u4F1A\u4E86","Trained"],startReal:["\u5F00\u59CB\u6B63\u5F0F\u7684\u6848\u5B50","On to the real cases"],learn1:["\u51E0\u4E2A\u4EBA\u73A9\uFF0C\u6BCF\u9053\u9501\u5C31\u6709\u51E0\u4EFD\u7EBF\u7D22\uFF0C\u6BCF\u4E2A\u4EBA\u53EA\u770B\u5F97\u6E05\u81EA\u5DF1\u989C\u8272\u7684\u90A3\u4E00\u4EFD\u3002","Every lock has as many clues as there are players, and you can only read the ones in your colour."],learn2:["\u628A\u770B\u5230\u7684\u8BF4\u51FA\u6765\uFF0C\u6216\u8005\u8BB0\u8FDB\u7B14\u8BB0\uFF0C\u5168\u961F\u90FD\u770B\u5F97\u5230\u3002","Say what you see, or write it in the notes for the whole team."],learn3:["\u5361\u4F4F\u5C31\u6253\u5F00\u201C\u63D0\u793A\u201D\uFF0C\u5B83\u4F1A\u4E00\u6B65\u4E00\u6B65\u6559\u4F60\uFF0C\u6700\u540E\u8FD8\u53EF\u4EE5\u76F4\u63A5\u770B\u7B54\u6848\u3002","If you get stuck, open Hints. It helps one step at a time, and can show the answer in the end."],trainStep:["\u65B0\u624B\u6559\u5B66 {n}/4","Training {n}/4"],tut3team:["\u5DF2\u770B {n}/{total}\u3002\u548C\u670B\u53CB\u73A9\u7684\u65F6\u5019\uFF0C\u4E00\u79CD\u989C\u8272\u5C31\u662F\u4E00\u4E2A\u4EBA\uFF0C\u8981\u9760\u4ED6\u5FF5\u7ED9\u4F60\u542C\u3002","{n}/{total} read. With friends, each colour is one player, and they read their clue out to you."],tut4keys:["\u5FD8\u4E86\u7EBF\u7D22\u53EF\u4EE5\u8D70\u56DE\u53BB\u518D\u770B\u3002\u6309 N \u8BB0\u7B14\u8BB0\uFF0C\u6309 H \u770B\u63D0\u793A\u3002","You can walk back and read a clue again. N opens your notes, H the hints."],tut4touch:["\u5FD8\u4E86\u7EBF\u7D22\u53EF\u4EE5\u8D70\u56DE\u53BB\u518D\u770B\u3002\u4E0B\u9762\u53EF\u4EE5\u8BB0\u7B14\u8BB0\uFF0C\u4E5F\u53EF\u4EE5\u770B\u63D0\u793A\u3002","You can walk back and read a clue again. Notes and hints are at the bottom."],shelfTop:["\u4E0A\u5C42","Top shelf"],shelfMid:["\u4E2D\u5C42","Middle shelf"],shelfLow:["\u4E0B\u5C42","Bottom shelf"],nobody:["\u6CA1\u6709\u4EBA","Nobody"],sample:["\u6837\u672C {n}","Sample {n}"],hardness:["\u786C\u5EA6 {n}","Hardness {n}"],wagon:["{n} \u53F7\u77FF\u8F66","Wagon {n}"],ore_coal:["\u7164","coal"],ore_iron:["\u94C1\u77FF","iron"],ore_copper:["\u94DC\u77FF","copper"],ore_silver:["\u94F6\u77FF","silver"],ore_gold:["\u91D1\u77FF","gold"],metres:["{n} \u7C73","{n} m"],picked:["\u5DF2\u9009 {n}/{total}","{n}/{total} picked"],toRight:["\u5F80\u53F3 {n}","{n} right"],toLeft:["\u5F80\u5DE6 {n}","{n} left"],centred:["\u5DE6\u53F3\u5C45\u4E2D","centred"],toTop:["\u5F80\u4E0A {n}","{n} up"],toBottom:["\u5F80\u4E0B {n}","{n} down"],level:["\u4E0A\u4E0B\u5C45\u4E2D","level"],oclock:["\u6307\u7740 {n} \u70B9","at {n} o'clock"],turnLeft:["\u9006\u65F6\u9488\u8F6C","Turn anticlockwise"],turnRight:["\u987A\u65F6\u9488\u8F6C","Turn clockwise"],chooseOre:["\u9009\u4E00\u79CD\u77FF\u77F3","Choose a mineral"],previous:["\u4E0A\u4E00\u4E2A","Previous"],following:["\u4E0B\u4E00\u4E2A","Next"],left:["\u5DE6","Left"],right:["\u53F3","Right"],floor:["\u7B2C {n} \u5C42","Level {n}"],undo:["\u9000\u4E00\u6B65","Undo"],emptyCell:["\u7A7A\u683C\u5B50","Empty cell"],how_digits:["\u70B9\u6570\u5B57\u8F93\u5165\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6253\u952E\u76D8\u3002","Tap the digits, or type them."],how_letters:["\u70B9\u5B57\u6BCD\u8F93\u5165\uFF0C\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6253\u952E\u76D8\u3002","Tap the letters, or type them."],how_switches:["\u70B9\u4E00\u4E0B\u5F00\u5173\u5C31\u4F1A\u7FFB\u8F6C\uFF0C\u518D\u70B9\u4E00\u4E0B\u7FFB\u56DE\u6765\u3002","Tap a switch to flip it, tap again to flip it back."],how_order:["\u7167\u987A\u5E8F\u4E00\u4E2A\u4E00\u4E2A\u70B9\u3002\u70B9\u9519\u4E86\uFF0C\u70B9\u4E0A\u9762\u7684\u683C\u5B50\u62FF\u56DE\u6765\u3002","Tap them in order. Made a mistake? Tap it in the list to take it back."],how_choice:["\u9009\u4E00\u4E2A\uFF0C\u518D\u6309\u786E\u8BA4\u3002","Choose one, then confirm."],how_wave:["\u7528 + \u548C \u2212 \u8C03\u5230\u548C\u771F\u6B63\u7684\u6CE2\u5F62\u4E00\u6837\u3002","Use + and \u2212 until it matches the real wave."],how_clock:["\u7528 + \u548C \u2212 \u62E8\u65F6\u9488\u548C\u5206\u9488\u3002","Use + and \u2212 to move the hands."],how_punch:["\u70B9\u4E00\u4E0B\u683C\u5B50\u5C31\u4F1A\u4EAE\uFF0C\u518D\u70B9\u4E00\u4E0B\u5C31\u706D\u3002","Tap a square to light it, tap again to put it out."],how_maze:["\u7528\u7BAD\u5934\u4E00\u6B65\u4E00\u6B65\u8D70\uFF0C\u8D70\u9519\u4E86\u53EF\u4EE5\u9000\u4E00\u6B65\u3002\u5899\u4E0D\u4F1A\u663E\u793A\u51FA\u6765\u3002","Walk with the arrows, one step at a time. You can undo a step. The walls are not shown."],how_stars:["\u7167\u822A\u7EBF\u7684\u987A\u5E8F\u70B9\u661F\u661F\u3002\u70B9\u5DF2\u7ECF\u9009\u8FC7\u7684\u661F\uFF0C\u5C31\u56DE\u5230\u90A3\u9897\u661F\u4E4B\u524D\u3002","Tap the stars in route order. Tapping a chosen star goes back to just before it."],how_valves:["\u6BCF\u4E2A\u6C14\u7F50\u7528 + \u548C \u2212 \u8C03\u5230\u6B63\u786E\u7684\u6570\u5B57\uFF0C\u4ECE 0 \u5230 9\u3002","Set every tank with + and \u2212, from 0 to 9."],how_dock:["\u7BAD\u5934\u79FB\u52A8\u98DE\u8239\uFF0C\u5706\u7BAD\u5934\u8F6C\u52A8\u3002\u6BCF\u6309\u4E00\u6B21\u79FB\u52A8\u4E00\u683C\uFF0C\u6216\u8F6C\u4E00\u4E2A\u949F\u70B9\u3002","The arrows move the ship, the round arrows turn it: one square or one hour per press."],how_map:["\u5728\u5730\u56FE\u4E0A\u70B9\u4E00\u4E2A\u8DEF\u53E3\u3002\u518D\u70B9\u522B\u7684\u8DEF\u53E3\u53EF\u4EE5\u6539\u3002","Tap a crossing on the map. Tap another one to change it."],how_pick:["\u6BCF\u4E2A\u6837\u672C\u5DE6\u53F3\u7FFB\uFF0C\u627E\u5230\u5BF9\u7684\u77FF\u77F3\u3002","Flip through the minerals for each sample."],how_drill:["\u6309\u94AE\u8BA9\u94BB\u5934\u5F80\u4E0B\u6216\u5F80\u4E0A\uFF0C\u6570\u5B57\u662F\u79BB\u5730\u9762\u51E0\u7C73\u3002","The buttons lower or raise the drill. The number is the depth in metres."],how_track:["\u6BCF\u4E2A\u9053\u5C94\u9009\u5DE6\u6216\u53F3\uFF0C\u77FF\u8F66\u4F1A\u7167\u4EAE\u8D77\u6765\u7684\u8F68\u9053\u8D70\u3002","Choose left or right at every junction. The cart follows the lit track."],how_lift:["\u6309\u987A\u5E8F\u70B9\u7F50\u7B3C\u505C\u8FC7\u7684\u5C42\u6570\u3002\u70B9\u9519\u4E86\u53EF\u4EE5\u9000\u4E00\u6B65\u3002","Tap the levels in the order the cage stopped. You can undo a step."],how_tray:["\u5148\u70B9\u4E00\u4E2A\u683C\u5B50\uFF0C\u518D\u70B9\u4E00\u9897\u5B9D\u77F3\u653E\u8FDB\u53BB\u3002","Tap a cell, then tap the gem that goes there."]},Fc={what:["\u4F60\u770B\u5230\u4EC0\u4E48\uFF1F","What do you see?"],come:["\u8FC7\u6765\u6211\u8FD9\u91CC","Come to me"],mine:["\u8FD9\u4EFD\u53EA\u6709\u4F60\u80FD\u770B","This one is for you"],note:["\u6211\u8BB0\u5230\u7B14\u8BB0\u4E86","I put it in the notes"],try:["\u6211\u6765\u5F00\u9501","Let me try the lock"],repeat:["\u518D\u8BF4\u4E00\u6B21","Say that again"],wait:["\u7B49\u4E00\u4E0B","Wait"],yes:["\u5BF9","Yes"],no:["\u4E0D\u5BF9","No"]},ss="en";function fm(){ss=He.storage.get("echo-lang")||He.language,document.documentElement.lang=ss,document.title=k("title")}var Ps=()=>ss;function nd(i){ss=i,He.storage.set("echo-lang",ss),document.documentElement.lang=ss,document.title=k("title")}var Ce=i=>i[ss];function k(i,e={}){return(oS[i]||Fc[i])[ss==="zh"?0:1].replace(/\{(\w+)\}/g,(n,s)=>e[s])}function id(i,e,t){for(let[n,s]of Object.entries(e||{}))s==null||s===!1||(n.startsWith("on")?i.addEventListener(n.slice(2),s):n==="style"?i.style.cssText=s:i.setAttribute(n,s===!0?"":s));return i.append(...t.flat(3).filter(n=>n!=null&&n!==!1)),i}var _=(i,e,...t)=>id(document.createElement(i),e,t),Y=(i,e,...t)=>id(document.createElementNS("http://www.w3.org/2000/svg",i),e,t),sa=(i,...e)=>(i.replaceChildren(),id(i,null,e)),ra=["#ff5a4a","#22b8cf","#f4b92f","#5fd38a","#c08bff","#ff9d5c"];function Pt(i,e=""){let t=document.getElementById("toasts"),n=_("div",{class:`toast ${e}`},i);for(t.append(n);t.children.length>3;)t.firstChild.remove();return setTimeout(()=>n.remove(),e==="award"?6e3:4200),n}var oa=(i,e)=>{try{return{...e,...JSON.parse(He.storage.get(i))}}catch{return{...e}}},zc=(i,e)=>He.storage.set(i,JSON.stringify(e)),aS={music:.6,sfx:.8,voice:1,sensitivity:1,quality:"auto",calm:!1},lS={solved:0,locks:0,cleanWins:0,coop:0,daily:{},memos:[],best:{},awards:[]},Bc=null;function Fi(){return Bc||(Bc=oa("echo-settings",{...aS,calm:matchMedia("(prefers-reduced-motion: reduce)").matches})),Bc}function pm(i){Object.assign(Fi(),i),zc("echo-settings",Bc)}var Ls=()=>oa("echo-progress",{}),mm=()=>Object.keys(oa("echo-unsealed",{})),gm=i=>zc("echo-unsealed",{...oa("echo-unsealed",{}),[i]:1}),rs=()=>{let i=oa("echo-stats",lS);return{...i,daily:{...i.daily},memos:[...i.memos],best:{...i.best},awards:[...i.awards]}},$c=[{id:"first",name:v("\u5165\u804C","Sworn in"),how:v("\u7ED3\u6389\u7B2C\u4E00\u4E2A\u6848\u5B50","Close your first case"),test:i=>i.solved>=1},{id:"clean",name:v("\u96F6\u5931\u8BEF","No blind spots"),how:v("\u4E0D\u51FA\u9519\u3001\u4E0D\u7528\u63D0\u793A\u7ED3\u6848","Close a case with no mistakes and no hints"),test:i=>i.cleanWins>=1},{id:"fast",name:v("\u5FEB\u624B","Quick eyes"),how:v("5 \u5206\u949F\u5185\u7ED3\u6389\u4E00\u4E2A\u6848\u5B50","Close a case in under 5 minutes"),test:i=>Object.values(i.best).some(e=>e<300)},{id:"team",name:v("\u642D\u6863","Partners"),how:v("\u548C\u670B\u53CB\u4E00\u8D77\u7ED3\u6848","Close a case with a friend"),test:i=>i.coop>=1},{id:"team10",name:v("\u8001\u642D\u6863","Old partners"),how:v("\u548C\u670B\u53CB\u4E00\u8D77\u7ED3 10 \u4E2A\u6848\u5B50","Close 10 cases with friends"),test:i=>i.coop>=10},{id:"locks",name:v("\u5F00\u9501\u5320","Locksmith"),how:v("\u6253\u5F00 50 \u9053\u9501","Open 50 locks"),test:i=>i.locks>=50},{id:"line",name:v("\u5377\u5B97\u5F52\u6863","Case filed"),how:v("\u5B8C\u6210\u4E00\u6761\u6545\u4E8B\u7EBF","Finish a story line"),test:(i,e)=>ri.some(t=>t.levels.every(n=>e[n.id]))},{id:"story",name:v("\u56DE\u58F0\u6B62\u606F","The echo fades"),how:v("\u5B8C\u6210\u5168\u90E8\u6545\u4E8B\u7EBF","Finish every story line"),test:(i,e)=>Wn().every(t=>e[t.id])},{id:"stars",name:v("\u6EE1\u661F\u8C03\u67E5\u5458","Three-star agent"),how:v("5 \u4E2A\u6848\u5B50\u62FF\u5230\u4E09\u661F","Earn three stars on 5 cases"),test:(i,e)=>Object.values(e).filter(t=>t===3).length>=5},{id:"memo",name:v("\u542C\u89C1\u4E86","I heard that"),how:v("\u627E\u5230\u4E00\u6BB5\u9690\u85CF\u7684\u56DE\u58F0","Find a hidden echo"),test:i=>i.memos.length>=1},{id:"memos",name:v("\u5168\u90E8\u542C\u89C1","Every last word"),how:v("\u627E\u5230\u6240\u6709\u9690\u85CF\u7684\u56DE\u58F0","Find every hidden echo"),test:i=>Wn().filter(e=>e.memo).every(e=>i.memos.includes(e.id))},{id:"streak",name:v("\u6BCF\u65E5\u4E00\u6848","A case a day"),how:v("\u8FDE\u7EED 3 \u5929\u5B8C\u6210\u6BCF\u65E5\u8C1C\u6848","Solve the daily case 3 days in a row"),test:i=>sd(i)>=3}];function sd(i,e=zs()){let t=new Date(`${e}T00:00:00Z`),n=()=>t.toISOString().slice(0,10);i.daily[n()]||t.setUTCDate(t.getUTCDate()-1);let s=0;for(;i.daily[n()];)s++,t.setUTCDate(t.getUTCDate()-1);return s}function ym(i){let e=Ls(),t=$c.filter(n=>!i.awards.includes(n.id)&&n.test(i,e));return i.awards.push(...t.map(n=>n.id)),zc("echo-stats",i),t}function rd({level:i,stars:e,seconds:t,mistakes:n,hints:s,players:r,locks:o}){let a=rs();if(i.id!=="tutorial"&&(a.solved++,a.locks+=o,!n&&!s&&a.cleanWins++,r>1&&a.coop++,a.best[i.line.id==="cold"?"cold":i.id]=Math.min(t,a.best[i.line.id==="cold"?"cold":i.id]??1/0)),i.line.id==="daily")a.daily[i.id.slice(6)]=Math.max(e,a.daily[i.id.slice(6)]||0);else if(i.line.id!=="cold"){let l=Ls();l[i.id]=Math.max(e,l[i.id]||0),zc("echo-progress",l)}return ym(a)}function od(i){let e=rs();return e.memos.includes(i)?[]:(e.memos.push(i),ym(e))}var nt=null,Dr,Nn,la,aa,ad,_m=!1,ld=null,Hc=null,Gn=i=>440*2**((i-69)/12);function cS(i){let e=nt.createBuffer(2,nt.sampleRate*i,nt.sampleRate);for(let t=0;t<2;t++){let n=e.getChannelData(t);for(let s=0;s<n.length;s++)n[s]=(Math.random()*2-1)*(1-s/n.length)**2.6}return e}function hS(){if(nt)return;let i=window.AudioContext||window.webkitAudioContext;if(!i)return;nt=new i;let e=nt.createDynamicsCompressor();e.threshold.value=-12,Dr=nt.createGain(),Dr.connect(e).connect(nt.destination),Nn=nt.createGain(),la=nt.createGain(),Nn.connect(Dr),la.connect(Dr),aa=nt.createConvolver(),aa.buffer=cS(3.2);let t=nt.createGain();t.gain.value=.55,aa.connect(t).connect(Dr),ad=nt.createBuffer(1,nt.sampleRate,nt.sampleRate);let n=ad.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;ca(),ld&&et.music(ld)}function ca(){if(!nt)return;let i=Fi(),e=nt.currentTime,t=He.settings.muteAudio||_m||document.hidden;Dr.gain.setTargetAtTime(t?0:.9,e,.05),Nn.gain.setTargetAtTime(i.music*.5,e,.1),la.gain.setTargetAtTime(i.sfx,e,.02)}for(let i of["pointerdown","touchend","keydown"])window.addEventListener(i,()=>{hS(),nt&&nt.state!=="running"&&nt.resume().catch(()=>{})},{passive:!0});document.addEventListener("visibilitychange",ca);He.onSettings(ca);function Et({freq:i,to:e,at:t=0,attack:n=.005,hold:s=0,release:r=.2,gain:o=.2,type:a="sine",bus:l=la,send:c=0,filter:h,detune:u=0,pan:d=0}){let p=nt.currentTime+t,f=nt.createOscillator();f.type=a,f.detune.value=u,f.frequency.setValueAtTime(i,p),e&&f.frequency.exponentialRampToValueAtTime(e,p+n+s+r);let g=nt.createGain();g.gain.setValueAtTime(1e-4,p),g.gain.exponentialRampToValueAtTime(o,p+n),g.gain.setValueAtTime(o,p+n+s),g.gain.exponentialRampToValueAtTime(1e-4,p+n+s+r);let m=f;if(h){let y=nt.createBiquadFilter();y.type="lowpass",y.frequency.value=h,m=m.connect(y)}if(m=m.connect(g),d){let y=nt.createStereoPanner();y.pan.value=d,m=m.connect(y)}if(m.connect(l),c){let y=nt.createGain();y.gain.value=c,m.connect(y).connect(aa)}f.start(p),f.stop(p+n+s+r+.05)}function Hn({at:i=0,length:e=.1,gain:t=.2,freq:n=1200,q:s=.8,type:r="bandpass",sweep:o,bus:a=la,send:l=0,attack:c=.004}){let h=nt.currentTime+i,u=nt.createBufferSource();u.buffer=ad,u.loop=!0;let d=nt.createBiquadFilter();d.type=r,d.Q.value=s,d.frequency.setValueAtTime(n,h),o&&d.frequency.exponentialRampToValueAtTime(o,h+e);let p=nt.createGain();if(p.gain.setValueAtTime(1e-4,h),p.gain.exponentialRampToValueAtTime(t,h+c),p.gain.exponentialRampToValueAtTime(1e-4,h+e),u.connect(d).connect(p).connect(a),l){let f=nt.createGain();f.gain.value=l,p.connect(f).connect(aa)}u.start(h,Math.random()*.8),u.stop(h+e+.05)}var vm={menu:{beat:.62,chords:[[45,52,57,60,64],[41,48,57,60,65],[43,50,55,59,64],[40,47,55,59,62]],scale:[69,71,72,76,79,81],lead:"pluck",density:.3,air:0},archive:{beat:.78,chords:[[38,45,53,57,60],[36,43,52,55,58],[34,41,50,53,57],[33,40,49,52,55]],scale:[62,65,69,70,72,77],lead:"pluck",density:.22,air:.012},station:{beat:.9,chords:[[40,47,52,59,66],[36,43,52,59,62],[38,45,54,57,64],[33,45,52,59,60]],scale:[71,74,76,78,83,86],lead:"glass",density:.24,air:.02},noir:{beat:.66,chords:[[36,46,51,55,62],[41,48,56,60,63],[38,48,53,56,60],[43,47,53,59,63]],scale:[60,63,65,66,67,70,75],lead:"keys",density:.34,bass:!0,air:.016},mine:{beat:.92,chords:[[34,46,53,58,61],[37,44,53,56,61],[32,44,51,56,60],[30,42,49,54,58]],scale:[65,68,70,73,75,77],lead:"pluck",density:.18,air:.03},sea:{beat:1,chords:[[33,45,52,55,59],[31,43,50,57,59],[36,43,52,55,62],[35,42,50,57,61]],scale:[64,67,69,71,74,79],lead:"glass",density:.2,air:.028},theatre:{beat:.5,chords:[[45,52,57,60,64],[44,52,56,59,64],[41,48,57,60,65],[40,47,56,59,62]],scale:[69,71,72,74,76,77,80],lead:"keys",density:.42,waltz:!0,air:0},snow:{beat:.84,chords:[[41,48,57,60,67],[38,45,57,60,65],[46,53,57,62,65],[36,48,55,58,64]],scale:[72,74,77,79,81,84],lead:"pluck",density:.26,air:.022}},xm={pluck:(i,e,t)=>{Et({freq:Gn(i),at:e,release:1.6,gain:.07*t,type:"triangle",filter:2400,bus:Nn,send:.5}),Et({freq:Gn(i+12),at:e,release:.5,gain:.018*t,bus:Nn,send:.4})},glass:(i,e,t)=>{Et({freq:Gn(i),at:e,attack:.02,release:2.8,gain:.042*t,bus:Nn,send:.9}),Et({freq:Gn(i)*2.76,at:e,release:.9,gain:.008*t,bus:Nn,send:.9})},keys:(i,e,t)=>{Et({freq:Gn(i),at:e,release:1.3,gain:.075*t,type:"triangle",filter:1500,bus:Nn,send:.35}),Et({freq:Gn(i),at:e,release:.35,gain:.02*t,type:"square",filter:1800,bus:Nn,send:.2})}};function uS(i){let e=vm[i]||vm.menu,t=0,n=nt.currentTime+.15,s=2,r=e.waltz?6:8,o=()=>{for(;n<nt.currentTime+.6;){let a=Math.max(0,n-nt.currentTime),l=Math.floor(t/r),c=e.chords[l%e.chords.length],h=t%r;if(h===0){let u=r*e.beat;c.forEach((d,p)=>{for(let f of[-6,6])Et({freq:Gn(d),at:a,attack:u*.32,hold:u*.3,release:u*.75,gain:p?.017:.03,type:"sawtooth",detune:f,filter:420+p*130,bus:Nn,send:.35,pan:(p%2?1:-1)*.3})}),e.air&&Hn({at:a,length:u*1.1,attack:u*.5,gain:e.air,freq:420,sweep:900,q:.5,bus:Nn})}if(e.bass&&h%2===0){let u=[c[0],c[0]+7,c[0]+12,c[0]+10][h/2];Et({freq:Gn(u),at:a,release:.5,gain:.1,type:"triangle",filter:500,bus:Nn}),Hn({at:a+e.beat*.66,length:.06,gain:.012,freq:7e3,type:"highpass",bus:Nn})}e.waltz&&h%3!==0&&Et({freq:Gn(c[2+h%2]),at:a,release:.35,gain:.03,type:"triangle",bus:Nn,send:.3}),Math.random()<e.density&&(s=Math.max(0,Math.min(e.scale.length-1,s+Math.floor(Math.random()*5)-2)),xm[e.lead](e.scale[s],a,.7+Math.random()*.4),Math.random()<.28&&xm[e.lead](e.scale[Math.max(0,s-2)],a+e.beat*.5,.55)),t++,n+=e.beat}n<nt.currentTime&&(n=nt.currentTime+.1)};return o(),{name:i,timer:setInterval(o,200)}}var et={music(i){ld=i,!(!nt||Hc?.name===i)&&(Hc&&clearInterval(Hc.timer),Hc=i?uS(i):null)},refresh:ca,setAd(i){_m=i,ca()},play(i,e){!nt||nt.state!=="running"||dS[i]?.(e)}},Gc=(i,e,t=.12)=>i.forEach((n,s)=>Et({freq:Gn(n),at:s*e,release:.9,gain:t,type:"triangle",send:.6})),dS={click:()=>{Hn({length:.03,gain:.12,freq:2600}),Et({freq:900,to:500,release:.04,gain:.05})},step(i){let e=i==="station"?1500:i==="noir"?1100:i==="mine"?760:480;Hn({length:.08,gain:.05+Math.random()*.02,freq:e*(.85+Math.random()*.3),q:1.2,send:.12}),Et({freq:i==="station"?170:95,to:60,release:.07,gain:.08})},paper:()=>{Hn({length:.2,gain:.14,freq:2200,sweep:5200,q:.7}),Hn({at:.09,length:.12,gain:.08,freq:4200,sweep:2600})},lens:()=>{Et({freq:520,to:1300,release:.16,gain:.09,type:"triangle",send:.5}),Hn({length:.12,gain:.05,freq:5200})},dial:()=>{Hn({length:.025,gain:.16,freq:3400,q:2})},wrong:()=>{Et({freq:150,to:92,hold:.14,release:.3,gain:.22,type:"sawtooth",filter:700}),Et({freq:157,to:95,hold:.14,release:.3,gain:.18,type:"square",filter:500})},unlock:()=>{Hn({length:.05,gain:.3,freq:1700}),Et({freq:210,to:120,release:.12,gain:.25,type:"square",filter:900}),Gc([69,76,81,85],.09)},door(i){Hn({at:.25,length:1.1,attack:.2,gain:.16,freq:i==="station"?900:260,sweep:i==="station"?260:420,q:.6,send:.3}),Et({freq:62,at:1.2,to:40,release:.35,gain:.3,send:.3})},ping:()=>{Et({freq:1046,release:.5,gain:.12,send:.7}),Et({freq:1568,at:.1,release:.6,gain:.08,send:.7})},message:()=>{Et({freq:740,release:.09,gain:.1}),Et({freq:988,at:.07,release:.14,gain:.08})},hint:()=>Gc([64,71,76],.12,.09),echo:()=>{Gc([57,64,69,72,76],.16,.08),Hn({length:1.6,attack:.6,gain:.03,freq:900,sweep:2400,send:1})},heart:()=>{Et({freq:62,to:42,release:.16,gain:.34}),Et({freq:56,to:40,at:.24,release:.18,gain:.24})},win:()=>{Gc([57,64,69,73,76,81],.13,.13),[57,61,64,69].forEach(i=>Et({freq:Gn(i),at:.85,attack:.1,hold:.9,release:1.6,gain:.05,type:"sawtooth",filter:1400,send:.6}))},lose:()=>[[57,60,64],[55,58,62],[53,56,60]].forEach((i,e)=>i.forEach(t=>Et({freq:Gn(t-12),at:e*.42,attack:.04,hold:.2,release:.9,gain:.08,type:"sawtooth",filter:700,send:.5}))),stamp:()=>{Hn({length:.09,gain:.5,freq:300,type:"lowpass"}),Et({freq:130,to:50,release:.13,gain:.5})},bells(i){let e=0;for(let t of i){for(let n=0;n<t;n++)Et({freq:880,at:e,attack:.002,release:.9,gain:.16,type:"triangle",send:.4}),Et({freq:880*2.76,at:e,attack:.002,release:.35,gain:.05,send:.3}),e+=.34;e+=.75}},morse(i){let e=0,t=.09;for(let n of i){for(let s of n){let r=s==="\xB7"?t:t*3;Et({freq:660,at:e,attack:.006,hold:r-.012,release:.012,gain:.16}),e+=r+t}e+=t*5}}};var Vc={red:"#e5483f",blue:"#3c7be0",yellow:"#e9b628",green:"#3fa563",white:"#fbfbf5",purple:"#9455c9"},ha="#1b1e3c",fS={red:["#e2604a","#a8322c"],blue:["#4b9be8","#2456a8"],yellow:["#f1c84b","#b8862a"]};function Wc(i){let[e,t]=i.split("-"),[n,s]=fS[e],r={fill:"none",stroke:"#e6dcc0","stroke-width":5};return Y("svg",{viewBox:"0 0 80 64",class:"planet","aria-hidden":"true"},t==="ring"&&Y("path",{d:"M6 40A36 11 -14 0 1 74 24",...r}),Y("circle",{cx:40,cy:32,r:23,fill:n}),Y("path",{d:"M40 55A23 23 0 0 0 54 14A28 28 0 0 1 40 55Z",fill:s,opacity:.55}),t==="bands"&&[["M20 22Q40 28 60 22",5],["M17 33Q40 39 63 33",7],["M21 45Q40 50 59 45",4]].map(([o,a])=>Y("path",{d:o,stroke:s,"stroke-width":a,fill:"none"})),t==="spots"&&[[31,24,5.5],[48,30,7],[35,42,6.5],[50,45,3.5],[40,15,3]].map(([o,a,l])=>Y("circle",{cx:o,cy:a,r:l,fill:s})),t==="ring"&&Y("path",{d:"M6 40A36 11 -14 0 0 74 24",...r}))}function Xc({cols:i,rows:e,sky:t,route:n=[],onpick:s}){let o=l=>[30+l.c*56+28,24+l.r*56+28],a=[];for(let l=0;l<i;l++)a.push(Y("text",{x:30+l*56+28,y:16,class:"skynum","text-anchor":"middle"},String(l+1)));for(let l=0;l<e;l++)a.push(Y("text",{x:14,y:24+l*56+33,class:"skynum","text-anchor":"middle"},String(l+1)));for(let l=0;l<=i;l++)a.push(Y("path",{d:`M${30+l*56} 24v${e*56}`,class:"skygrid"}));for(let l=0;l<=e;l++)a.push(Y("path",{d:`M30 ${24+l*56}h${i*56}`,class:"skygrid"}));return Y("svg",{viewBox:`0 0 ${i*56+38} ${e*56+32}`,class:"sky"},Y("rect",{x:30,y:24,width:i*56,height:e*56,class:"skyback"}),a,n.length>1&&Y("path",{d:`M${n.map(l=>o(l).join(" ")).join("L")}`,class:"skyroute"}),t.map(l=>{let[c,h]=o(l),u=n.indexOf(l),d=7+l.bright*2;return Y("g",{class:`star ${u>=0?"on":""}`,"data-star":l.id,onclick:s&&(()=>s(l))},s&&Y("rect",{x:c-28,y:h-28,width:56,height:56,fill:"transparent"}),Y("path",{d:`M${c} ${h-d}L${c+d*.28} ${h-d*.28}L${c+d} ${h}L${c+d*.28} ${h+d*.28}L${c} ${h+d}L${c-d*.28} ${h+d*.28}L${c-d} ${h}L${c-d*.28} ${h-d*.28}Z`}),u>=0&&[Y("circle",{cx:c+15,cy:h-15,r:10,class:"skytag"}),Y("text",{x:c+15,y:h-10,"text-anchor":"middle",class:"skytagnum"},String(u+1))],l.name&&Y("text",{x:c,y:h+25,"text-anchor":"middle",class:"starname"},l.name))}))}function Mm({axis:i,v:e}){let s=[];for(let a=-5;a<=5;a++)s.push(Y("path",{d:i==="x"?`M${143+a*26} 14V272`:`M14 ${143+a*26}H272`,class:a?"thin":"axis"}),a!==0&&Y("text",i==="x"?{x:143+a*26,y:268,"text-anchor":"middle",class:"tick"}:{x:20,y:143+a*26+4,class:"tick"},String(Math.abs(a))));let[r,o]=i==="x"?[143+e*26,143]:[143,143-e*26];return Y("svg",{viewBox:"0 0 286 286",class:"cam"},Y("rect",{x:1,y:1,width:284,height:284,rx:10,class:"camback"}),s,qc(r,o,22,null))}function qc(i,e,t,n){let s=n*Math.PI/6;return Y("g",null,Y("circle",{cx:i,cy:e,r:t,fill:"#c9d3dc",stroke:ha,"stroke-width":t/9}),Y("circle",{cx:i,cy:e,r:t*.62,fill:"#33415c",stroke:ha,"stroke-width":t/14}),[0,1,2,3].map(r=>Y("path",{d:`M${i} ${e-t*.62}V${e-t*.86}`,stroke:"#6d7a90","stroke-width":t/7,transform:`rotate(${r*90+45} ${i} ${e})`})),n!==null&&Y("path",{d:`M${i+Math.sin(s)*t*.5} ${e-Math.cos(s)*t*.5}L${i+Math.sin(s)*t*1.18} ${e-Math.cos(s)*t*1.18}`,stroke:"#ff3b2f","stroke-width":t/4,"stroke-linecap":"round"}))}function Sm(i){let e=[];for(let t=1;t<=12;t++){let n=t*Math.PI/6;e.push(Y("text",{x:110+Math.sin(n)*94,y:116-Math.cos(n)*94,"text-anchor":"middle",class:"hour"},String(t)))}return Y("svg",{viewBox:"0 0 220 220",class:"portdial"},e,qc(110,110,62,i))}var pS=[0,90,180,270];function Yc({size:i,marks:e=[],start:t,rows:n=[0,i-1],picked:s,onpick:r}){let a=p=>48+p*62,l=a(i-1),c=p=>p>=n[0]&&p<=n[1],h=[];for(let p=0;p<i-1;p++)for(let f=0;f<i-1;f++)(c(p)||c(p+1))&&h.push(Y("rect",{x:a(f)+11,y:a(p)+11,width:40,height:40,rx:3,class:`block b${(p*3+f*5)%4}`}));for(let p=0;p<i;p++)h.push(Y("text",{x:a(p),y:20,"text-anchor":"middle",class:"hour"},String(p+1)),Y("text",{x:14,y:a(p)+6,"text-anchor":"middle",class:c(p)?"hour":"hour gone"},"ABCDE"[p]));let u=a(n[0]),d=a(n[1]);return Y("svg",{viewBox:`0 0 ${l+48} ${l+40}`,class:"city"},Y("rect",{x:28,y:u-20,width:l-8,height:d-u+40,rx:4,class:"ground"}),h,e.map(p=>Y("g",{class:"shop"},Y("circle",{cx:a(p.c),cy:a(p.r),r:6}),Y("text",{x:a(p.c),y:a(p.r)-11,"text-anchor":"middle"},p.label))),t&&Y("path",{d:"M0 -17L12 12L0 5L-12 12Z",class:"thief",transform:`translate(${a(t.c)} ${a(t.r)}) rotate(${pS[t.dir]})`}),r&&Array.from({length:i*i},(p,f)=>{let g=Math.floor(f/i),m=f%i,y=s&&s.r===g&&s.c===m;return Y("g",{class:`crossing ${y?"on":""}`,"data-cell":`${g},${m}`,onclick:()=>r({r:g,c:m})},Y("circle",{cx:a(m),cy:a(g),r:28,fill:"transparent"}),Y("circle",{cx:a(m),cy:a(g),r:y?15:9,class:"dot"}))}),r?null:Y("g",{class:"compass",transform:`translate(${l+34} ${u})`},Y("path",{d:"M0 -14L6 4H-6Z"}),Y("text",{y:20,"text-anchor":"middle"},"N")))}var Nr=(i,e)=>`rgb(${[1,3,5].map(t=>Math.max(0,Math.min(255,Math.round(parseInt(i.slice(t,t+2),16)*e)))).join(",")})`;function Zc(i,e={}){return Y("svg",{viewBox:"0 0 60 50",class:"rock","aria-hidden":"true",...e},bm(i))}var bm=i=>[Y("path",{d:"M6 34L14 12L32 4L50 14L56 34L42 47H16Z",fill:i}),Y("path",{d:"M14 12L32 4L30 20Z",fill:Nr(i,1.25)}),Y("path",{d:"M32 4L50 14L30 20Z",fill:Nr(i,1.1)}),Y("path",{d:"M50 14L56 34L38 32L30 20Z",fill:Nr(i,.86)}),Y("path",{d:"M56 34L42 47L38 32Z",fill:Nr(i,.68)}),Y("path",{d:"M38 32L42 47H16L20 33Z",fill:Nr(i,.76)}),Y("path",{d:"M6 34L14 12L30 20L20 33Z",fill:Nr(i,.98)}),Y("path",{d:"M6 34L14 12L32 4L50 14L56 34L42 47H16Z",fill:"none",stroke:ha,"stroke-width":1.6})],mS={coal:"#33343c",iron:"#8b8f99",copper:"#c9743e",silver:"#dfe4ea",gold:"#f0bd2e"},cd=(i,e,t,n)=>Y("g",{transform:`translate(${e} ${t}) scale(${n/60})`},bm(mS[i]));function wm({left:i,right:e,kg:t}){let n=[...e.flatMap(o=>Array(o.count).fill(o.ore)),...t?["kg"]:[]],s=34,r=236-n.length*s/2;return Y("svg",{viewBox:"0 0 330 132",class:"balance"},Y("path",{d:"M165 22V112M130 118H200",class:"beam"}),Y("path",{d:"M86 34H244",class:"beam"}),Y("circle",{cx:165,cy:34,r:7,class:"pin"}),[86,244].map(o=>[Y("path",{d:`M${o} 34L${o-40} 88M${o} 34L${o+40} 88`,class:"string"}),Y("path",{d:`M${o-62} 88H${o+62}Q${o+50} 104 ${o} 104T${o-62} 88Z`,class:"pan"})]),cd(i,64,50,46),n.map((o,a)=>o==="kg"?Y("g",null,Y("path",{d:`M${r+a*s+13} 58h12v7h7l4 23h-34l4 -23h7Z`,class:"weight"}),Y("text",{x:r+a*s+19,y:84,"text-anchor":"middle",class:"kg"},String(t))):cd(o,r+a*s,58,36)))}function Tm(i){let e=i.flatMap(t=>Array(t.count).fill(t.ore));return Y("svg",{viewBox:"0 0 250 120",class:"wagon"},e.map((t,n)=>cd(t,34+n%3*58+(n>2?24:0),n>2?4:28,60)),Y("path",{d:"M18 58H232L214 100H36Z",class:"tub"}),Y("path",{d:"M14 54H236V63H14Z",class:"rim"}),[70,180].map(t=>[Y("circle",{cx:t,cy:104,r:13,class:"wheel"}),Y("circle",{cx:t,cy:104,r:4,class:"hub"})]))}var gS={soil:"#7a5a3a",sand:"#d9b878",shale:"#7c8a94",lime:"#d8d4c2",coal:"#2b2b30",basalt:"#4a4f5a",granite:"#b98d86"};function ua(i,e,t,n,s){let r=[],o=(a,l,c=1.6)=>r.push(Y("path",{d:a,stroke:l,"stroke-width":c,fill:"none","stroke-linecap":"round"}));for(let a=0;a*12+7<s;a++){let l=t+7+a*12;for(let c=0;c*16+8<n-4;c++){let h=e+8+c*16+(a%2?6:0);h>e+n-7||(i==="soil"&&o(`M${h} ${l}l3 -3`,"#4e3822",2.4),i==="sand"&&o(`M${h} ${l}h.1M${h+7} ${l+4}h.1`,"#8d6c34",2.6),i==="shale"&&o(`M${h-3} ${l}h10`,"#48535c"),i==="lime"&&o(`M${h-6} ${l+5}h16v-11`,"#8f8a72",1.3),i==="coal"&&o(`M${h} ${l}l4 2`,"#6b6b78",1.4),i==="basalt"&&o(`M${h} ${l-5}v11`,"#23262e",2),i==="granite"&&o(`M${h-3} ${l}h6M${h} ${l-3}v6`,"#6d4a45"))}}return Y("g",null,Y("rect",{x:e,y:t,width:n,height:s,fill:gS[i]}),r,Y("rect",{x:e,y:t,width:n,height:s,fill:"none",stroke:ha,"stroke-width":2}))}var Em=i=>Y("svg",{viewBox:"0 0 72 34",class:"swatch","aria-hidden":"true"},ua(i,1,1,70,32)),yS={ruby:["#e2304a","M18 6H42L54 20V34L42 48H18L6 34V20Z","M20 16H40L46 24V31L40 39H20L14 31V24Z"],sapphire:["#2f62d8","M30 4C48 4 55 15 55 27S48 50 30 50S5 39 5 27S12 4 30 4Z","M30 15C41 15 45 21 45 27S41 39 30 39S15 33 15 27S19 15 30 15Z"],emerald:["#1fa567","M12 5H48L54 12V42L48 49H12L6 42V12Z","M19 14H41L45 18V36L41 40H19L15 36V18Z"],topaz:["#f0b323","M30 3C38 14 52 24 52 35C52 45 42 51 30 51S8 45 8 35C8 24 22 14 30 3Z","M30 19C35 25 42 30 42 36C42 41 37 43 30 43S18 41 18 36C18 30 25 25 30 19Z"],amethyst:["#8c4bd0","M30 3L54 16V38L30 51L6 38V16Z","M30 14L44 21.5V32.500L30 40L16 32.500V21.5Z"],diamond:["#cfeaf5","M14 9H46L57 22L30 50L3 22Z","M20 9L16 22L30 50L44 22L40 9M3 22H57"]};function hd(i){let[e,t,n]=yS[i];return Y("svg",{viewBox:"0 0 60 54",class:"gem","aria-hidden":"true"},Y("path",{d:t,fill:e}),Y("path",{d:n,fill:i==="diamond"?"none":"rgba(255,255,255,.28)",stroke:i==="diamond"?"#7fb3c8":"rgba(255,255,255,.5)","stroke-width":1.6}),Y("path",{d:t,fill:"none",stroke:ha,"stroke-width":2,"stroke-linejoin":"round"}))}function Am(i){let e=t=>46+t*76;return Y("svg",{viewBox:"0 0 370 130",class:"track"},Y("path",{d:"M8 65H352",class:"bed"}),i.map((t,n)=>Y("g",null,Y("path",{d:`M${e(n)} 65C${e(n)+22} 65 ${e(n)+24} 22 ${e(n)+50} 22`,class:t==="L"?"rail on":"rail"}),Y("path",{d:`M${e(n)} 65C${e(n)+22} 65 ${e(n)+24} 108 ${e(n)+50} 108`,class:t==="R"?"rail on":"rail"}),Y("circle",{cx:e(n),cy:65,r:12,class:"node"}),Y("text",{x:e(n),y:71,"text-anchor":"middle",class:"nodenum"},String(n+1)))))}var ud=i=>Y("svg",{viewBox:`0 0 ${i*26} 28`,class:"bells",style:`width:${i*26}px`,"aria-hidden":"true"},Array.from({length:i},(e,t)=>Y("path",{d:`M${t*26+13} 3C${t*26+21} 4 ${t*26+20} 15 ${t*26+24} 20H${t*26+2}C${t*26+6} 15 ${t*26+5} 4 ${t*26+13} 3ZM${t*26+10} 22h6l-3 4Z`,class:"bell"})));var Cm=i=>Ce(si.find(e=>e.id===i)),dd=i=>_("span",{class:"bulb"},_("i",{style:`background:${Vc[i]}`}),_("b",null,Cm(i)));function vS(i,e,t=300,n=26,s=130){let r=`M0 ${s}`,o=160;for(let a=0;a<=o;a++){let l=a/o*t,c=s-Math.sin(a/o*Math.PI*2*e)*i*n;r+=`L${l.toFixed(1)} ${c.toFixed(1)}`}return r}function fd(i,e,t){let n=[];for(let s=-4;s<=4;s++)n.push(Y("path",{d:`M0 ${130+s*26}H300`,class:s?"thin":"axis"}),s?Y("text",{x:4,y:130-s*26-3,class:"tick"},String(Math.abs(s))):null);for(let s=0;s<=300;s+=30)n.push(Y("path",{d:`M${s} 14V246`,class:"thin"}));return Y("svg",{viewBox:"0 0 300 260",class:"scope",role:"img","aria-label":t||""},n,Y("path",{d:vS(i,e),class:"trace"}))}function pd(i){let e=[];for(let n=0;n<60;n++){let s=n*Math.PI/30,r=n%5?86:78;e.push(Y("path",{d:`M${100+Math.sin(s)*r} ${100-Math.cos(s)*r}L${100+Math.sin(s)*90} ${100-Math.cos(s)*90}`,class:n%5?"thin":"axis"}))}for(let n=1;n<=12;n++){let s=n*Math.PI/6;e.push(Y("text",{x:100+Math.sin(s)*65,y:106-Math.cos(s)*65,"text-anchor":"middle",class:"hour"},String(n)))}let t=(n,s,r)=>Y("path",{d:`M100 ${100+s*.18}V${100-s}`,class:r,transform:`rotate(${n} 100 100)`});return Y("svg",{viewBox:"0 0 200 200",class:"clock"},Y("circle",{cx:100,cy:100,r:95,class:"face"}),e,t(i/2,44,"hand short"),t(i%60*6,70,"hand long"),Y("circle",{cx:100,cy:100,r:5,class:"pin"}))}function xS({id:i,v:e}){let[t,n,s,r]=e,o=Number(i),a=["#e8b894","#c98d64","#f0c9a8","#a56a45","#dba57e","#8c5a3c"][o%6],l=["#3b2a22","#6b4a2c","#23232b","#8d8a86","#523026","#2b2b2b"][o*5%6],c=["#394073","#5b6b52","#70405a","#49606e","#7a5a3a","#4a4a55"][o*7%6],h=[Y("rect",{width:120,height:140,fill:"#bccbb9"}),[30,55,80,105].map(d=>Y("path",{d:`M0 ${d}H120`,stroke:"#a3b5a0"})),Y("path",{d:"M12 140C14 108 38 102 60 102S106 108 108 140Z",fill:c}),Y("rect",{x:50,y:86,width:20,height:22,fill:a}),Y("ellipse",{cx:60,cy:66,rx:25,ry:31,fill:a}),Y("path",{d:"M35 62C32 34 46 28 60 28S88 34 85 62C82 46 74 42 60 42S38 46 35 62Z",fill:l}),s===2&&Y("path",{d:"M35 68C36 104 50 108 60 108S84 104 85 68C80 80 74 80 60 80S40 80 35 68Z",fill:l}),Y("path",{d:s===2?"M52 88H68":"M51 85Q60 90 69 85",stroke:"#7d3b34","stroke-width":3,fill:"none","stroke-linecap":"round"}),s===1&&Y("path",{d:"M60 77C54 73 46 76 42 82C50 84 56 83 60 80C64 83 70 84 78 82C74 76 66 73 60 77Z",fill:l}),Y("path",{d:"M60 62V74",stroke:"rgba(0,0,0,.25)","stroke-width":3,"stroke-linecap":"round"}),Y("circle",{cx:50,cy:62,r:2.6,fill:"#1f2247"}),Y("circle",{cx:70,cy:62,r:2.6,fill:"#1f2247"}),n===1&&[50,70].map(d=>Y("circle",{cx:d,cy:62,r:8.5,fill:"rgba(255,255,255,.35)",stroke:"#1f2247","stroke-width":2.6})),n===2&&[41,62].map(d=>Y("rect",{x:d,y:55,width:17,height:13,fill:"rgba(255,255,255,.35)",stroke:"#1f2247","stroke-width":2.8})),n>0&&Y("path",{d:"M58 61H62",stroke:"#1f2247","stroke-width":2.6}),t===1&&[Y("path",{d:"M24 42Q60 32 96 42Q60 50 24 42Z",fill:"#2a2438"}),Y("path",{d:"M38 40C38 14 46 12 60 14S82 14 82 40Q60 34 38 40Z",fill:"#2a2438"}),Y("path",{d:"M38 38Q60 32 82 38V32Q60 26 38 32Z",fill:"#b98a45"})],t===2&&[Y("path",{d:"M33 46C32 18 46 12 60 12S88 18 87 46Z",fill:"#b8433c"}),Y("rect",{x:31,y:40,width:58,height:10,rx:4,fill:"#e2e6d4"}),Y("circle",{cx:60,cy:11,r:6,fill:"#e2e6d4"})],r===0&&Y("path",{d:"M54 106H66L63 114L68 136L60 140L52 136L57 114Z",fill:"#a8322c"}),r===1&&Y("path",{d:"M60 113L44 105V121ZM60 113L76 105V121Z",fill:"#1f2247",stroke:"#e2e6d4","stroke-width":1.5}),r===2&&[Y("path",{d:"M34 100Q60 116 86 100V113Q60 128 34 113Z",fill:"#d99a2b"}),Y("path",{d:"M70 114L82 111L86 140H72Z",fill:"#c48720"})]],u=hs.map((d,p)=>Ce({zh:d.values[e[p]][0],en:d.values[e[p]][1]})).join(", ");return _("figure",{class:"mug"},Y("svg",{viewBox:"0 0 120 140",role:"img","aria-label":u},h),_("figcaption",null,i))}function _S({size:i,kind:e,walls:t,rows:n}){let r=[];for(let a=0;a<i;a++){for(let l=0;l<i;l++){let c=a>=n[0]&&a<=n[1];r.push(Y("rect",{x:26+l*50,y:26+a*50,width:50,height:50,class:c?"cell":"cell torn"}))}r.push(Y("text",{x:13,y:26+a*50+31,"text-anchor":"middle",class:"hour"},"ABCDE"[a]),Y("text",{x:26+a*50+25,y:19,"text-anchor":"middle",class:"hour"},String(a+1)))}let o=t.map(([a,l])=>Y("path",{d:e==="v"?`M${26+(l+1)*50} ${26+a*50}v50`:`M${26+l*50} ${26+(a+1)*50}h50`,class:"wall"}));return Y("svg",{viewBox:`0 0 ${i*50+36} ${i*50+36}`,class:"maze"},r,o)}var Rm=i=>_("span",{class:"morse"},[...i].map(e=>_("i",{class:e==="\xB7"?"dot-s":"dash"}))),Im=i=>_("ul",{class:"notes"},i.map(e=>_("li",null,Ce(e))));function MS({r:i,books:e}){return Y("svg",{viewBox:`0 0 ${e.length*52+26} 150`,class:"books"},Y("rect",{x:0,y:0,width:e.length*52+26,height:150,class:"case"}),e.map((n,s)=>{let r=14+n.tall*5,o=13+s*52,a=n.color==="white"||n.color==="yellow";return Y("g",null,Y("rect",{x:o+2,y:r,width:47,height:132-r,rx:3,fill:Vc[n.color]}),Y("path",{d:`M${o+2} ${r+13}h47M${o+2} ${r+19}h47`,class:a?"band ink":"band"}),Y("rect",{x:o+6,y:84,width:39,height:24,class:"label"}),Y("text",{x:o+52/2-.5,y:102,"text-anchor":"middle",class:"spine"},n.code))}),Y("rect",{x:0,y:132,width:e.length*52+26,height:18,class:"plank"}),Y("text",{x:13,y:146,class:"plankname"},k(["shelfTop","shelfMid","shelfLow"][i])))}var SS={white:"#f7f7f2",black:"#222228",rust:"#a2482f",gold:"#e2b21f",lead:"#7f8894",green:"#8fd0a4",dark:"#39483a",blue:"#7db4ea"},Pm=i=>Y("svg",{viewBox:"0 0 90 34",class:"streak","aria-hidden":"true"},Y("rect",{x:1,y:1,width:88,height:32,rx:4,fill:"#e9ebf2",stroke:"#1b1e3c","stroke-width":1.5}),Y("path",{d:"M12 22C28 10 52 26 78 12",stroke:SS[i],"stroke-width":8,"stroke-linecap":"round",fill:"none"})),Lm=i=>Y("svg",{viewBox:"0 0 40 36",class:"magnet","aria-hidden":"true"},Y("path",{d:"M8 5V18A12 12 0 0 0 32 18V5",stroke:"#d5402f","stroke-width":8,fill:"none"}),Y("path",{d:"M8 3v6M32 3v6",stroke:"#e9ebf2","stroke-width":8}),i?null:Y("path",{d:"M4 34L36 2",stroke:"#1b1e3c","stroke-width":4})),bS={streak:({v:i,l:e})=>[Pm(i),_("span",null,Ce(e))],hard:({l:i})=>[_("span",null,Ce(i))],shine:({l:i})=>[_("span",null,Ce(i))],magnet:({v:i,l:e})=>[Lm(i),_("span",null,Ce(e))]},wS=i=>typeof i=="string"?_("em",null,i):_("b",{class:"gas"},i.gas),TS=({title:i,head:e,lines:t,art:n})=>_("section",null,_("h3",null,Ce(i)),e&&n?.k!=="board"?_("p",{class:"small"},Ce(e)):null,n?Dm[n.k](n):Im(t)),Dm={plate:({items:i})=>_("div",{class:"plate"},i.map(e=>_("span",null,e))),table:({rows:i})=>_("div",{class:"pairs"},i.map(([e,t])=>_("div",null,_("span",{class:"sym"},e),_("b",null,t)))),lamps:({items:i})=>_("div",{class:"lamps"},i.map(dd)),colorfacts:({rows:i})=>_("div",{class:"facts"},i.map(e=>_("div",null,dd(e.c),_("em",null,"="),e.ref?[dd(e.ref),_("em",null,`${e.d<0?"\u2212":"+"} ${Math.abs(e.d)}`)]:_("em",null,String(e.v))))),tiles:({text:i,list:e,note:t})=>_("div",null,_("div",{class:"tiles"},(e||[...i]).map(n=>_("span",null,n))),t?_("p",{class:"small"},Ce(t)):null),big:({rows:i})=>_("div",{class:"bigtext"},i.map(e=>_("p",null,Ce(e)))),alphabet:({note:i})=>_("div",null,_("div",{class:"tiles tight"},[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(e=>_("span",null,e))),_("p",{class:"small"},Ce(i))),switchmap:({target:i,rows:e})=>_("div",null,i&&_("div",{class:"goal"},_("p",null,k("lampGoal")),_("div",{class:"lampline"},[1,2,3,4,5].map(t=>_("i",{class:i.includes(t)?"on":""},String(t)))),_("p",{class:"small"},k("lampStart"))),e.map(t=>_("div",{class:"swrow"},_("b",null,t.sw),_("span",null,k("flips")),_("div",{class:"lampline"},[1,2,3,4,5].map(n=>_("i",{class:t.lamps.includes(n)?"hit":""},t.lamps.includes(n)?String(n):"")))))),morse:({code:i})=>_("div",null,_("div",{class:"tape"},i.map(Rm)),_("button",{onclick:()=>et.play("morse",i)},k("playSignal"))),codes:({rows:i})=>_("div",{class:"pairs codes"},i.map(([e,t])=>_("div",null,_("b",null,e),Rm(t)))),board:({rows:i})=>_("table",{class:"board"},_("tr",null,_("th"),[1,2,3,4,5].map(e=>_("th",null,String(e)))),i.map(e=>_("tr",null,_("th",null,e.r),e.cells.map(t=>_("td",null,t))))),formula:({rows:i})=>_("ol",{class:"formula"},i.map(e=>_("li",{value:e.n,"data-n":e.n},e.s))),wires:({items:i})=>Y("svg",{viewBox:"0 0 320 210",class:"wiring"},Y("rect",{x:2,y:2,width:316,height:206,rx:6,class:"boxback"}),i.map((e,t)=>{if(!e)return null;let n=28+t*38,s=`M44 ${n}C110 ${n+(t%2?22:-18)} 190 ${n+(t%2?-20:20)} 224 ${n}`;return[Y("path",{d:s,stroke:"#0d0f22","stroke-width":13,fill:"none"}),Y("path",{d:s,stroke:Vc[e],"stroke-width":8,fill:"none"}),Y("text",{x:24,y:n+7,"text-anchor":"middle",class:"wnum"},String(t+1)),Y("text",{x:238,y:n+7,class:"wname"},Cm(e))]})),files:({people:i})=>_("div",{class:"files"},i.map(e=>_("div",null,_("b",null,Ce(e.name)),_("dl",null,e.facts.map(([t,n])=>[_("dt",null,Ce(t)),_("dd",null,Ce(n))]))))),faces:({faces:i})=>_("div",{class:"mugs"},i.map(xS)),maze:_S,wave:({h:i,p:e})=>fd(i,e),clock:({m:i})=>_("div",{class:"photo"},pd(i)),punch:({holes:i,rows:e})=>_("table",{class:"board punch"},_("tr",null,_("th"),[1,2,3,4].map(t=>_("th",null,String(t)))),e.map(t=>_("tr",null,_("th",null,"ABCD"[t]),[0,1,2,3].map(n=>_("td",{class:i.includes(t*4+n)?"hole":""}))))),stack:({parts:i})=>_("div",{class:"parts"},i.map(TS)),shelf:({shelves:i})=>_("div",{class:"shelves"},i.map(MS)),cards:({rows:i,look:e})=>_("div",{class:`cards ${e}`},i.map(t=>_("div",null,_("b",null,Ce(t.top)),t.items.length?_("ul",null,t.items.map(n=>_("li",null,Ce(n)))):_("p",null,k("nobody"))))),planets:({rows:i})=>_("div",{class:"planets"},i.map(e=>_("figure",null,Wc(e.id),_("figcaption",null,Ce(e.name))))),stars:({cols:i,rows:e,sky:t})=>Xc({cols:i,rows:e,sky:t.map(n=>({...n,name:n.name&&Ce(n.name)}))}),gas:({rows:i})=>_("div",{class:"facts"},i.map(e=>_("div",null,e.map(wS)))),camera:Mm,port:({hour:i})=>Sm(i),streets:i=>Yc({...i,marks:i.marks.map(e=>({...e,label:Ce(e.name).replace(/^the /,"")}))}),samples:({rows:i})=>_("div",{class:"samples"},i.map(e=>_("div",null,_("b",null,k("sample",{n:e.id})),_("ul",null,e.tests.map(t=>_("li",null,bS[t.k](t))))))),minerals:({rows:i})=>_("div",{class:"minerals"},i.map(e=>_("div",null,Zc(e.color),_("div",null,_("b",null,Ce(e)),_("p",null,k("hardness",{n:e.hard})," \xB7 ",Ce(e.shine)),_("p",{class:"line"},Pm(e.streak.id),_("span",null,Ce(e.streak))),_("p",{class:"line"},Lm(e.magnet),_("span",null,Ce(e.pull))))))),scales:({rows:i})=>_("div",{class:"scales"},i.map(e=>e.wagon?_("figure",null,_("figcaption",null,k("wagon",{n:e.wagon})),Tm(e.load)):_("figure",null,wm(e),_("figcaption",{class:"keys-ore"},[e.left,...e.right.map(t=>t.ore)].map(t=>_("span",{class:`ore-${t}`},k(`ore_${t}`))))))),strata:({layers:i})=>Y("svg",{viewBox:`0 0 300 ${i.length*46+8}`,class:"column"},i.map((e,t)=>[ua(e.id,10,4+t*46,130,46),Y("text",{x:156,y:33+t*46,class:"wname"},Ce(e))])),layers:({rows:i})=>_("div",{class:"pairs layers"},i.map(e=>_("div",null,Em(e.id),_("span",null,Ce(e)),_("b",null,k("metres",{n:e.m}))))),ticket:({rows:i})=>_("dl",{class:"ticket"},i.map(e=>[_("dt",null,Ce(e.tag)),_("dd",null,Ce(e.v))])),bells:({rings:i})=>_("div",null,_("ol",{class:"rings"},i.map(e=>_("li",null,ud(e)))),_("button",{onclick:()=>et.play("bells",i)},k("playSignal"))),bellcode:({rows:i})=>_("div",{class:"facts"},i.map(e=>_("div",null,ud(e.r),_("em",null,"="),_("span",null,`${e.m>0?"\u2193":"\u2191"} ${Ce(e.say)}`))))};function Jc(i){let e=i.art?Dm[i.art.k](i.art):Im(i.lines);return _("div",{class:"sheet","data-art":i.art?.k||"lines"},i.head&&i.art?.k!=="board"?_("p",{class:"sheethead"},Ce(i.head)):null,e,i.art?_("p",{class:"sr"},Ce(i.body)):null)}function Nm(i){let e=_("canvas",{width:960,height:420,class:"scramble","aria-hidden":"true"}),t=e.getContext("2d");t.fillStyle="#dbe5d5",t.fillRect(0,0,960,420),t.globalCompositeOperation="multiply";let n="\u25B3\u25A1\u25CB\u25C7\u2606\u271A\u263EABCDEFGHKMNRSTXZ0123456789\u53E3\u65E5\u76EE\u7530\u4E2D\u56DE\u4E95\u4E94\u738B",s=[["#ff8d80",210],["#7fdcea",210],["#ffd97a",140],[i,150]];for(let[r,o]of s){t.fillStyle=r;for(let a=0;a<o;a++)t.save(),t.translate(Math.random()*960,30+Math.floor(Math.random()*7)*60+Math.random()*12),t.rotate((Math.random()-.5)*.5),t.font=`700 ${34+Math.random()*26}px system-ui, sans-serif`,t.fillText(n[Math.floor(Math.random()*n.length)],-20,14),t.restore()}return e}var rn=()=>et.play("dial");function km({kind:i,length:e}){let t=Array(e).fill(""),n=0,s=_("div",{class:"cells"}),r=()=>s.replaceChildren(...t.map((h,u)=>_("button",{class:"cell",type:"button","aria-current":u===n?"true":null,onclick:()=>{n=u,r()}},h||" "))),o=h=>{rn(),t[n]=h,n=Math.min(e-1,n+1),r()},a=()=>{rn(),t[n]||(n=Math.max(0,n-1)),t[n]="",r()},l=i==="digits"?[..."1234567890"]:[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];r();let c=i==="digits"?/^[0-9]$/:/^[a-z]$/i;return{el:_("div",null,s,_("div",{class:`keys ${i}`},l.map(h=>_("button",{type:"button",onclick:()=>o(h)},h)),_("button",{type:"button",class:"del","aria-label":k("erase"),onclick:a},"\u232B"))),read:()=>t.join(""),full:()=>t.every(Boolean),key(h){if(c.test(h.key)&&!h.ctrlKey&&!h.metaKey)o(h.key.toUpperCase());else if(h.key==="Backspace")a();else if(h.key==="ArrowLeft")n=Math.max(0,n-1),r();else if(h.key==="ArrowRight")n=Math.min(e-1,n+1),r();else return!1;return!0}}}function ES(){let i=[0,0,0,0,0];return{el:_("div",{class:"switches"},i.map((e,t)=>_("button",{type:"button",class:"switch","aria-pressed":"false",onclick:n=>{rn(),i[t]^=1,n.currentTarget.setAttribute("aria-pressed",String(!!i[t]))}},_("i"),_("b",null,"ABCDE"[t])))),read:()=>i.join(""),full:()=>i.some(Boolean)}}function AS({items:i,look:e}){let t=a=>e==="planets"?[Wc(a.id),_("span",null,Ce(a))]:Ce(a),n=[],s=_("ol",{class:"slots"}),r=_("div",{class:"row wrap"}),o=()=>{s.replaceChildren(...i.map((a,l)=>_("li",null,n[l]?_("button",{type:"button",onclick:()=>{rn(),n.splice(l,1),o()}},t(n[l])):_("span",null," ")))),r.replaceChildren(...i.filter(a=>!n.includes(a)).map(a=>_("button",{type:"button",onclick:()=>{rn(),n.push(a),o()}},t(a))))};return o(),{el:_("div",{class:e||null},s,r),read:()=>n.map(a=>a.id).join(","),full:()=>n.length===i.length}}function RS({options:i,look:e}){let t="",n=_("div",{class:`choices ${e||""}`},i.map((s,r)=>_("button",{type:"button","aria-pressed":"false",onclick:o=>{rn(),t=s.id,[...n.children].forEach(a=>a.setAttribute("aria-pressed",String(a===o.currentTarget)))}},e==="wires"?[_("span",{class:"wire",style:`--bend:${r%2?1:-1}`}),_("b",null,Ce(s))]:e==="numbers"?_("b",null,s.id):Ce(s))));return{el:n,read:()=>t,full:()=>!!t}}function da(i,e,t){return _("div",{class:"stepper"},_("span",null,i),_("button",{type:"button","aria-label":`${i} \u2212`,onclick:()=>{rn(),t(-1)}},"\u2212"),_("button",{type:"button","aria-label":`${i} +`,onclick:()=>{rn(),t(1)}},"+"))}function CS({channels:i=2}){let e=Array.from({length:i},()=>({h:1,p:1})),t=(s,r)=>Math.max(1,Math.min(r,s));return{el:_("div",{class:"tuner"},e.map((s,r)=>{let o=_("div"),a=()=>o.replaceChildren(fd(s.h,s.p));return a(),_("div",null,_("h3",null,k("channel",{n:"ABC"[r]})),o,da(k("peakHeight"),()=>s.h,l=>{s.h=t(s.h+l,4),a()}),da(k("peakCount"),()=>s.p,l=>{s.p=t(s.p+l,6),a()}))})),read:()=>e.map(s=>`${s.h}${s.p}`).join(""),full:()=>!0}}function IS(){let i=0,e=_("div",{class:"clockset"}),t=()=>e.replaceChildren(pd(i),_("output",null,`${Math.floor(i/60)||12}:${String(i%60).padStart(2,"0")}`)),n=s=>{i=(i+s+720)%720,t()};return t(),{el:_("div",null,e,da(k("hourHand"),null,s=>n(s*60)),da(k("minuteHand"),null,s=>n(s*5))),read:()=>String(i),full:()=>!0}}function PS(){let i=Array(16).fill(0),e=t=>_("td",null,_("button",{type:"button","aria-pressed":"false","aria-label":"ABCD"[Math.floor(t/4)]+(t%4+1),onclick:n=>{rn(),i[t]^=1,n.currentTarget.setAttribute("aria-pressed",String(!!i[t]))}}));return{el:_("table",{class:"board punch input"},_("tr",null,_("th"),[1,2,3,4].map(t=>_("th",null,String(t)))),[0,1,2,3].map(t=>_("tr",null,_("th",null,"ABCD"[t]),[0,1,2,3].map(n=>e(t*4+n))))),read:()=>i.join(""),full:()=>i.some(Boolean)}}function LS({size:i,start:e,exit:t}){let n="",r={U:[-1,0],D:[1,0],L:[0,-1],R:[0,1]},o=()=>{let d=[e];for(let p of n)d.push([d.at(-1)[0]+r[p][0],d.at(-1)[1]+r[p][1]]);return d},a=([d,p])=>`${26+p*50+25} ${26+d*50+25}`,l=_("div");function c(){let d=[];for(let m=0;m<i;m++){for(let y=0;y<i;y++)d.push(Y("rect",{x:26+y*50,y:26+m*50,width:50,height:50,class:"cell"}));d.push(Y("text",{x:13,y:26+m*50+31,"text-anchor":"middle",class:"hour"},"ABCDE"[m]),Y("text",{x:26+m*50+25,y:19,"text-anchor":"middle",class:"hour"},String(m+1)))}let p=o(),[f,g]=t;l.replaceChildren(Y("svg",{viewBox:`0 0 ${i*50+36} ${i*50+36}`,class:"maze input"},d,Y("rect",{x:26+g*50+7,y:26+f*50+7,width:36,height:36,class:"exit"}),Y("text",{x:26+g*50+25,y:26+f*50+31,"text-anchor":"middle",class:"exitlabel"},"EXIT"),Y("path",{d:`M${p.map(a).join("L")}`,class:"trail"}),Y("circle",{cx:a(e).split(" ")[0],cy:a(e).split(" ")[1],r:6,class:"pin"}),Y("circle",{cx:a(p.at(-1)).split(" ")[0],cy:a(p.at(-1)).split(" ")[1],r:12,class:"token"})))}let h=d=>{let[p,f]=o().at(-1),g=[p+r[d][0],f+r[d][1]];g[0]<0||g[1]<0||g[0]>=i||g[1]>=i||n.length>=40||(rn(),n={U:"D",D:"U",L:"R",R:"L"}[n.at(-1)]===d?n.slice(0,-1):n+d,c())};c();let u=(d,p,f)=>_("button",{type:"button",class:`go-${d}`,"aria-label":f,onclick:()=>h(d)},p);return{el:_("div",null,l,_("div",{class:"pad"},u("U","\u25B2","up"),u("L","\u25C0","left"),u("R","\u25B6","right"),u("D","\u25BC","down"))),read:()=>n,full:()=>o().at(-1).join()===t.join(),key(d){let p={ArrowUp:"U",ArrowDown:"D",ArrowLeft:"L",ArrowRight:"R",w:"U",s:"D",a:"L",d:"R"}[d.key];return p?(h(p),!0):!1}}}function DS({cols:i,rows:e,sky:t,length:n}){let s=[],r=_("div"),o=_("p",{class:"small"});function a(){r.replaceChildren(Xc({cols:i,rows:e,sky:t,route:s,onpick:l})),o.textContent=k("picked",{n:s.length,total:n})}function l(c){let h=s.indexOf(c);h<0&&s.length===n||(rn(),s=h<0?[...s,c]:s.slice(0,h),a())}return a(),{el:_("div",null,r,o),read:()=>s.map(c=>c.id).join(","),full:()=>s.length===n}}function NS({items:i,max:e}){let t=i.map(()=>0);return{el:_("div",{class:"valves"},i.map((s,r)=>{let o=_("i"),a=_("output",null,"0"),l=c=>{t[r]=Math.max(0,Math.min(e,t[r]+c)),o.style.height=`${t[r]/e*100}%`,a.textContent=String(t[r])};return _("div",null,_("b",null,s.id),_("small",null,Ce(s)),_("div",{class:"tank"},o,a),da(Ce(s),null,l))})),read:()=>t.join(""),full:()=>!0}}function kS({max:i}){let e=0,t=0,n=12,s=_("div",{class:"dockview"}),r=_("output"),o=h=>Math.max(-i,Math.min(i,h));function a(){let d=[];for(let g=-i;g<=i;g++)d.push(Y("path",{d:`M${143+g*24} 18V268M18 ${143+g*24}H268`,class:g?"thin":"axis"}));s.replaceChildren(Y("svg",{viewBox:"0 0 286 286",class:"cam"},Y("rect",{x:1,y:1,width:284,height:284,rx:10,class:"camback"}),d,qc(143+e*24,143-t*24,24,n)));let p=e?k(e>0?"toRight":"toLeft",{n:Math.abs(e)}):k("centred"),f=t?k(t>0?"toTop":"toBottom",{n:Math.abs(t)}):k("level");r.textContent=`${p} \xB7 ${f} \xB7 ${k("oclock",{n})}`}a();let l=(h,u,d=0)=>{rn(),e=o(e+h),t=o(t+u),n=(n+d+11)%12+1,a()},c=(h,u,d,p)=>_("button",{type:"button",class:h,"aria-label":d,onclick:p},u);return{el:_("div",{class:"docker"},s,r,_("div",{class:"row"},_("div",{class:"pad"},c("go-U","\u25B2","up",()=>l(0,1)),c("go-L","\u25C0","left",()=>l(-1,0)),c("go-R","\u25B6","right",()=>l(1,0)),c("go-D","\u25BC","down",()=>l(0,-1))),_("div",{class:"spin"},c("spin-l","\u27F2",k("turnLeft"),()=>l(0,0,-1)),c("spin-r","\u27F3",k("turnRight"),()=>l(0,0,1))))),read:()=>`${e},${t},${n}`,full:()=>!0,key(h){let u={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0],q:[0,0,-1],e:[0,0,1]}[h.key];return u?(l(...u),!0):!1}}}function US({size:i}){let e=null,t=_("div"),n=()=>t.replaceChildren(Yc({size:i,picked:e,onpick:s=>{rn(),e=s,n()}}));return n(),{el:t,read:()=>e?`${e.r},${e.c}`:"",full:()=>!!e}}function OS({rows:i,options:e}){let t=i.map(()=>-1);return{el:_("div",{class:"trays"},i.map((s,r)=>{let o=_("div",{class:"specimen"}),a=()=>{let c=e[t[r]];o.replaceChildren(c?Zc(c.color):_("i",null,"?"),_("b",null,c?Ce(c):k("chooseOre")))},l=c=>{rn(),t[r]=t[r]<0?c>0?0:e.length-1:(t[r]+c+e.length)%e.length,a()};return a(),_("div",null,_("h3",null,Ce(s)),_("div",{class:"row"},_("button",{type:"button","aria-label":k("previous"),onclick:()=>l(-1)},"\u25C0"),o,_("button",{type:"button","aria-label":k("following"),onclick:()=>l(1)},"\u25B6")))})),read:()=>t.map(s=>e[s]?.id).join(","),full:()=>t.every(s=>s>=0)}}function FS({max:i}){let e=0,t=_("div",{class:"shaft"}),n=()=>{let o=24+e/i*214,a=[];for(let l=0;l<=i;l+=10)a.push(Y("path",{d:`M112 ${24+l/i*214}h10`,class:"axis"}),Y("text",{x:128,y:28+l/i*214,class:"tick"},`${l} m`));t.replaceChildren(Y("svg",{viewBox:"0 0 240 262",class:"drill"},Y("rect",{x:8,y:24,width:104,height:230,class:"earth"}),ua("soil",8,24,104,18),Y("rect",{x:48,y:24,width:24,height:o-24,class:"hole"}),Y("path",{d:`M60 2V${o-4}`,class:"rod"}),Y("path",{d:`M50 ${o-8}H70L60 ${o+12}Z`,class:"bit"}),a),_("output",null,k("metres",{n:e})))},s=o=>{rn(),e=Math.max(0,Math.min(i,e+o)),n()};n();let r=o=>_("button",{type:"button",onclick:()=>s(o)},o>0?`+${o}`:`\u2212${-o}`);return{el:_("div",null,t,_("div",{class:"row centre"},r(-10),r(-1),r(1),r(10))),read:()=>String(e),full:()=>e>0,key(o){let a={ArrowDown:1,ArrowUp:-1,PageDown:10,PageUp:-10}[o.key];return a?(s(a),!0):!1}}}function BS({length:i}){let e=Array(i).fill(""),t=_("div"),n=()=>t.replaceChildren(Am(e));return n(),{el:_("div",null,t,_("div",{class:"levers"},e.map((s,r)=>{let o=a=>l=>{rn(),e[r]=a,[...l.currentTarget.parentNode.querySelectorAll("button")].forEach(c=>c.setAttribute("aria-pressed",String(c===l.currentTarget))),n()};return _("div",null,_("b",null,String(r+1)),_("button",{type:"button","aria-pressed":"false",onclick:o("L")},k("left")),_("button",{type:"button","aria-pressed":"false",onclick:o("R")},k("right")))}))),read:()=>e.join(""),full:()=>e.every(Boolean)}}function zS({levels:i,length:e}){let t=[],n=_("div",{class:"cells"}),s=_("div",{class:"levels"}),r=()=>{n.replaceChildren(...Array.from({length:e},(l,c)=>_("span",{class:"cell"},t[c]?String(t[c]):" "))),s.replaceChildren(...Array.from({length:i},(l,c)=>_("button",{type:"button",class:t.at(-1)===c+1?"here":"",onclick:()=>o(c+1)},k("floor",{n:c+1}))))},o=l=>{t.length<e&&(et.play("bells",[1]),t=[...t,l],r())},a=()=>{rn(),t=t.slice(0,-1),r()};return r(),{el:_("div",null,n,_("div",{class:"liftbox"},s,_("button",{type:"button",class:"del",onclick:a},k("undo")))),read:()=>t.join(""),full:()=>t.length===e,key(l){if(/^[1-9]$/.test(l.key)&&Number(l.key)<=i)o(Number(l.key));else if(l.key==="Backspace")a();else return!1;return!0}}}function $S({gems:i}){let e=Array(6).fill(null),t=0,n=_("div",{class:"tray"}),s=_("div",{class:"stock"}),r=()=>{n.replaceChildren(...e.map((a,l)=>_("button",{type:"button","aria-current":l===t?"true":null,"aria-label":a?Ce(a):k("emptyCell"),onclick:()=>{rn(),l===t&&(e[l]=null),t=l,r()}},a?[hd(a.id),_("small",null,Ce(a))]:null))),s.replaceChildren(...i.map(a=>_("button",{type:"button",class:e.includes(a)?"used":"",onclick:()=>o(a)},hd(a.id),_("small",null,Ce(a)))))};function o(a){rn();let l=e.indexOf(a);l>=0&&(e[l]=null),e[t]=a;let c=[1,2,3,4,5].map(h=>(t+h)%6).find(h=>!e[h]);c!==void 0&&(t=c),r()}return r(),{el:_("div",null,n,s),read:()=>e.map(a=>a?.id).join(","),full:()=>e.every(Boolean)}}var HS={digits:km,letters:km,switches:ES,order:AS,choice:RS,wave:CS,clock:IS,punch:PS,maze:LS,stars:DS,valves:NS,dock:kS,map:US,pick:OS,drill:FS,track:BS,lift:zS,tray:$S},Kc=i=>HS[i.kind](i);var GS=["fuck","fucking","fucker","fuk","shit","bitch","cunt","dick","cock","pussy","whore","slut","bastard","asshole","wanker","twat","nigger","nigga","faggot","fag","retard","rape","rapist","porn","nazi","kys"],VS=["\u50BB\u903C","\u50BB\u5C44","\u715E\u7B14","\u64CD\u4F60","\u8349\u4F60\u5988","\u4F60\u5988\u7684","\u4ED6\u5988\u7684","\u5988\u903C","\u9E21\u5DF4","\u5A4A\u5B50","\u8D31\u4EBA","\u5F3A\u5978","\u53BB\u6B7B","\u6B7B\u5168\u5BB6","\u72D7\u5A18\u517B","\u738B\u516B\u86CB","\u6742\u79CD","\u652F\u90A3"],WS=i=>[...i].join("[\\s._*-]*"),XS=new RegExp(`(?<![a-z])(?:${GS.map(WS).join("|")})(?:s|ed|er)?(?![a-z])`,"gi"),qS=new RegExp(VS.join("|"),"g"),Si=i=>String(i).replace(XS,e=>"*".repeat(e.length)).replace(qS,e=>"*".repeat(e.length));var YS=3,Um={mine:["desk","crate","crate"],other:["desk","screen","case"]},md=["hintStep1","hintStep2","hintStep3","hintStep4"],ZS=150,JS=[[-2.6,3.4],[2.6,3.5],[0,-2.6],[-2.4,-3.6],[3,.2]],kr=i=>Object.values(i||{});function gd(i,e){let t=xn(i.meta.levelId);if(t.untimed)return 1/0;let n=i.meta.endedAt||e;return Kr(t)+(i.meta.bonus||0)-(n-i.meta.startedAt)/1e3-kr(i.wrong).length*Qd}var Ur=i=>{let e=Math.max(0,Math.ceil(i));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function Om(i,e){let{room:t,uid:n,practice:s,voice:r,actingHost:o,onVoice:a}=e,l=e.state,{levelId:c,seed:h}=l.meta,u=xn(c),{theme:d}=u.line,p=u.id==="tutorial",f=Fi(),g=He.touch,m=Array.from(l.meta.roster),y=s?YS:Math.max(2,m.length),M=rf(c,h,y),T=Math.max(0,m.indexOf(n)),w=He.storage.get("echo-view")||"3d";p&&(w="3d");let C=null,b=0,x=t.now(),R=new Set(Object.keys(l.chat||{})),D=new Set(Object.keys(l.pings||{})),P=kr(l.wrong).length,H=()=>{let E=0;for(;l.solved?.[E];)E++;return E},V=E=>l.players?.[E],z=E=>Si(V(E)?.name||"?"),N=E=>ra[E%ra.length],K=E=>N(Math.max(0,m.indexOf(E)));function Q(E,L){let F=(E+L)%y;if(s)return F;for(let ee=0;ee<y;ee++){let W=(F+ee)%y;if(V(m[W])?.online)return W}return F}let j=M.flatMap((E,L)=>[{id:`lock-${L}`,kind:"lock",room:L,puzzle:L},...E.fragments.map((F,ee)=>({id:`doc-${L}-${ee}`,kind:"doc",room:L,puzzle:L,frag:ee,spot:ee,label:String(ee+1),look:(Um[d.kit]||Um.other)[(L+ee)%3]}))]),fe=ii(`echo:${c}:${h}`),ce=u.memo?{id:"echo",kind:"echo",room:fe.int(M.length),at:fe.pick(JS),slot:fe.int(y)}:null,ue=!1;ce&&j.push(ce);let Se=_("div",{class:"stage"}),Re=_("div",{class:"tint"}),Je=_("div",{class:"hud"}),he=_("div",{class:"timer",role:"timer"}),_e=_("div",{class:"coach",hidden:!0}),Pe=_("button",{class:"prompt",hidden:!0,onclick:()=>_t(Ue.nearest())}),De=_("i",{class:"aim",hidden:!0}),be=_("p",{class:"lookhint",hidden:!0},k("lookHint")),Ve=_("i"),yt=_("div",{class:"stick",hidden:!g},Ve),Be=_("div",{class:"overlay",hidden:!0,onpointerdown:E=>E.target===Be&&Xe()});i.replaceChildren(_("div",{class:`game ${g?"touch":""}`,style:`--lens:${N(T)}`},Se,Re,De,Je,he,_e,Pe,be,yt,Be));let it=i.firstChild,Ue;try{Ue=Oc(Se,{theme:d,rooms:M.length,objects:j,touch:g,quality:f.quality,sensitivity:f.sensitivity,calm:f.calm,onTap:E=>_t(E),onStep:()=>et.play("step",d.kit)})}catch(E){return console.error(E),i.replaceChildren(_("main",{class:"page"},_("p",{class:"notice"},k("noWebgl")),_("button",{onclick:e.onLeave},k("home")))),{update(){},redraw(){},dispose(){}}}Ue.pose.x=s?0:(T%3-1)*1.2,Ue.pose.z=3.4-Math.floor(T/3),Ue.setMode(w),Ue.setSelf(z(n),N(T)),et.music(d.music),He.play();function Xe(){C&&(C.el.remove(),C=null,Be.hidden=!0,Ue.setEnabled(!0))}function vt(E,L,{refresh:F,key:ee,wide:W,aside:xe}={}){C?.el.remove();let me=_("section",{class:`panel ${W?"wide":""}`,role:"dialog","aria-label":E,tabindex:"-1"},_("header",null,_("h2",null,E),_("button",{class:"x","aria-label":k("close"),onclick:()=>{et.play("click"),Xe()}},"\u2715")),_("div",{class:"panelbody"},L,xe||null));Be.append(me),Be.hidden=!1,Ue.setEnabled(!1),C={el:me,refresh:F,key:ee},F?.(),me.focus({preventScroll:!0})}function _t(E){let L=j.find(F=>F.id===E);L&&(L.kind==="doc"?lt(L):L.kind==="echo"?Zt():Tt(L.puzzle))}function Zt(){if(ue)return;ue=!0,Ue.setShown("echo",!1),et.play("echo"),t.update({echo:n});let E=od(c);vt(k("echoFound"),_("div",{class:"memo"},_("blockquote",null,Ce(u.memo)),_("p",{class:"small"},k("echoSaved")))),e.onAwards(E)}function lt(E){let L=M[E.puzzle].fragments[E.frag],F=Q(E.puzzle,E.frag);if(F===T)return et.play("paper"),ne.read.add(E.id),l.read?.[E.puzzle]?.[E.frag]||t.update({[`read/${E.puzzle}/${E.frag}`]:!0}),vt(Ce(L.title),_("div",{class:"reveal",style:`--lens:${N(T)}`},Jc(L)));et.play("paper"),ne.blocked=!0;let ee=_("div",{class:"blocked"},Nm(N(F)),_("p",null,_("span",{class:"lensdot",style:`background:${N(F)}`}),s?k("lockedSolo"):k("lockedClue",{name:z(m[F])})),s?_("button",{class:"primary",style:`--go:${N(F)}`,onclick:()=>{J(F),lt(E)}},k("useLens",{n:F+1})):null);return vt(k("clue"),ee)}function Jt(E){let L=Object.entries(l.notes||{});return L.length?L.map(([F,ee])=>_("li",null,s?null:_("b",{style:`color:${K(ee.by)}`},z(ee.by)),_("span",null,Si(ee.text)),E?_("button",{class:"x","aria-label":k("erase"),onclick:()=>t.update({[`notes/${F}`]:null})},"\u2715"):null)):[_("li",{class:"muted"},k("emptyNotes"))]}function Tt(E){let L=M[E];if(l.solved?.[E])return vt(Ce(L.title),_("p",null,k("solvedAlready")));if(E>H())return;let F=Kc(L.input),ee=_("button",{class:"primary big",onclick:W},k("submit"));function W(){if(!F.full()||l.solved?.[E]||l.meta.status!=="playing")return;if(t.now()<b)return Pt(k("wait"));let pe=F.read();if(L.check?L.check(pe):pe===L.answer){Xe();let we={[`solved/${E}`]:{by:n,at:t.now()}};E===M.length-1&&Object.assign(we,{"meta/status":"won","meta/endedAt":t.now()}),t.update(we)}else{b=t.now()+(p?1e3:4e3);let we=C.el;we.classList.remove("shake"),requestAnimationFrame(()=>we.classList.add("shake")),t.push("wrong",{by:n,puzzle:E,at:t.now()})}}let xe=_("ul",{class:"list"}),me=kr(l.notes).length?_("aside",{class:"locknotes"},_("h3",null,k("notebook")),xe):null,ge=L.fragments.filter((pe,we)=>!l.read?.[E]?.[we]).length;vt(Ce(L.title),_("div",{class:"lock"},_("div",null,_("p",null,Ce(L.lock)),_("p",{class:"small"},k(`how_${L.input.kind}`)),p?_("p",{class:"hint"},Ce(L.hints[0])):ge?_("p",{class:"small warn"},k("unread",{n:ge})):null),F.el,ee),{wide:!0,aside:me,refresh:()=>me&&xe.replaceChildren(...Jt(!1)),key:pe=>pe.key==="Enter"?document.activeElement?.tagName!=="BUTTON"?(W(),!0):!1:F.key?.(pe)||!1}),C.lock=E}function Rt(){et.play("paper");let E=_("ul",{class:"list"}),L=_("input",{maxlength:200,placeholder:s?"":k("notePh"),"aria-label":k("notebook")}),F=ee=>{ee.preventDefault();let W=L.value.trim();W&&(L.value="",t.push("notes",{by:n,text:Si(W),at:t.now()}))};vt(k("notebook"),_("div",null,E,_("form",{class:"row",onsubmit:F},L,_("button",{class:"primary"},k("add")))),{refresh:()=>E.replaceChildren(...Jt(!0))}),g||L.focus()}let Bt=E=>E.quick&&Fc[E.quick]?k(E.quick):He.settings.disableChat?"\u2026":Si(E.text||"");function kt(){let E=_("ul",{class:"list chatlog"}),L=_("input",{maxlength:200,placeholder:k("typeMsg"),"aria-label":k("chat")}),F=xe=>{xe.preventDefault();let me=L.value.trim();me&&(L.value="",t.push("chat",{by:n,text:Si(me),at:t.now()}))},ee=_("div",{class:"row wrap"},Object.keys(Fc).map(xe=>_("button",{class:"chip",onclick:()=>t.push("chat",{by:n,quick:xe,at:t.now()})},k(xe)))),W=He.settings.disableChat?_("p",{class:"small"},k("chatOff")):_("form",{class:"row",onsubmit:F},L,_("button",{class:"primary"},k("send")));vt(k("chat"),_("div",null,E,ee,W),{refresh:()=>{E.replaceChildren(...kr(l.chat).slice(-50).map(xe=>_("li",null,_("b",{style:`color:${K(xe.by)}`},z(xe.by)),_("span",null,Bt(xe))))),E.scrollTop=E.scrollHeight}}),g||L.focus()}function G(){let E=Math.min(H(),M.length-1),L=M[E],F=_("div",{class:"hintbox"}),ee="";vt(k("hints"),F,{refresh:()=>{let W=l.hints?.[E]||{},xe=kr(l.wrong).filter(pt=>pt.puzzle===E).length,me=0;for(;me<4&&W[me];)me++;let ge=!me||p||xe>=me?0:Math.max(0,Math.ceil(ef-(t.now()-W[me-1])/1e3)),pe=L.fragments.map((pt,st)=>({owner:Q(E,st),read:!!l.read?.[E]?.[st]})),we=JSON.stringify([me,ge,pe]);if(we===ee)return;ee=we;let qe=pe.filter(pt=>!pt.read).length;sa(F,_("h3",null,Ce(L.title)),_("p",null,Ce(L.lock)),_("ul",{class:"clues"},pe.map((pt,st)=>_("li",{class:pt.read?"read":""},_("span",{class:"lensdot",style:`background:${N(pt.owner)}`}),_("b",null,k("clueN",{n:st+1})),_("span",null,s?k("lens",{n:pt.owner+1}):z(m[pt.owner])),_("em",null,k(pt.read?"clueRead":"clueUnread"))))),qe?_("p",{class:"small"},k(s?"cluesLeftSolo":"cluesLeft",{n:qe})):null,me?_("ol",{class:"steps"},md.slice(0,me).map((pt,st)=>_("li",{class:st===3?"hint final":"hint"},_("b",null,k(pt)),_("p",null,Ce(st===3?L.solution:L.hints[st]))))):null,me===4?null:_("button",{class:"primary",disabled:ge>0,onclick:()=>{et.play("hint"),t.update({[`hints/${E}/${me}`]:t.now()})}},ge?k("hintWait",{s:ge,step:k(md[me])}):k("askHint",{step:k(md[me])})),p||me===4?null:_("p",{class:"small"},k(me===3?"answerCost":"hintCost")))}})}function Ht(){vt(k("leave"),_("div",{class:"stack"},_("p",null,k("leaveSure")),_("div",{class:"row"},_("button",{class:"primary",onclick:Xe},k("stay")),_("button",{onclick:e.onLeave},k("leave")))))}function ft(){let{x:E,z:L,yaw:F}=Ue.pose,ee=w==="3d"?1.5:0;t.push("pings",{by:n,x:E-Math.sin(F)*ee,z:L-Math.cos(F)*ee,at:t.now()})}function je(){w=w==="3d"?"2d":"3d",He.storage.set("echo-view",w),Ue.setMode(w),se()}function J(E){!s||E===T||E>=y||(T=E,ne.lens=!0,et.play("lens"),it.style.setProperty("--lens",N(T)),Re.classList.remove("swap"),requestAnimationFrame(()=>Re.classList.add("swap")),Ue.setSelf(z(n),N(T)),se(),ye())}function se(){let E=Math.min(H()+1,M.length),L=s?null:_("ul",{class:"team"},m.map((xe,me)=>_("li",{class:V(xe)?.online?"":"off"},_("span",{class:"lensdot",style:`background:${N(me)}`}),z(xe),xe===n?` (${k("you")})`:"",V(xe)?.voice&&V(xe)?.online?V(xe).muted?" \u{1F507}":" \u{1F3A4}":"",V(xe)?.online?"":`, ${k("offline")}`))),F=s?_("div",{class:"lenses",role:"group"},Array.from({length:y},(xe,me)=>_("button",{class:"lensbtn",style:`--c:${N(me)}`,"aria-pressed":String(me===T),"aria-label":k("lens",{n:me+1}),onclick:()=>J(me)},_("span",null,String(me+1))))):null,ee=(xe,me,ge)=>_("button",{class:"tool",onclick:()=>{et.play("click"),ge()}},xe,g?null:_("kbd",null,me)),W=r.on?r.muted?k("unmute"):k("mute"):k("voiceOn");sa(Je,_("div",{class:"top"},_("div",{class:"casecard"},_("strong",null,Ce(u.name)),_("span",null,k("lockOf",{n:E,total:M.length})),_("div",{class:"pips"},M.map((xe,me)=>_("i",{class:l.solved?.[me]?"done":""})))),_("div",{class:"right"},L,_("button",{class:"x","aria-label":k("settings"),onclick:e.onSettings},"\u2699"),_("button",{class:"x","aria-label":k("leave"),onclick:Ht},"\u2715"))),g||p?null:_("p",{class:"help"},k(s?"helpSolo":"helpKeys").split("|").map(xe=>_("span",null,xe))),_("div",{class:"bottom"},F,_("nav",{class:"bar"},p?null:ee(w==="3d"?k("view2d"):k("view3d"),"V",je),ee(k("notebook"),"N",Rt),s?null:ee(k("chat"),"T",kt),ee(k("hints"),"H",G),s?null:ee(k("ping"),"Q",ft),s||!He.voice?null:_("button",{class:"tool",onclick:a},W,g?null:_("kbd",null,"M")))))}function ye(){for(let E of j)E.kind==="doc"?Ue.setMarker(E.id,N(Q(E.puzzle,E.frag))):E.kind==="echo"?(Ue.setMarker(E.id,N(E.slot)),Ue.setShown(E.id,!ue&&(E.slot===T||!s&&!V(m[E.slot])?.online))):Ue.setMarker(E.id,l.solved?.[E.puzzle]?"#38e08a":"#ff5a4a")}let ne={n:p?1:0,read:new Set,lens:!1,blocked:!1};function I(){if(!ne.n)return;let{travelled:E,turned:L}=Ue.activity,F=M[0].fragments.length;ne.n===1&&E>1.2&&(L>.25||E>4)&&(ne.n=2),ne.n===2&&(ne.read.size||ne.blocked)&&(ne.n=3),ne.n===3&&ne.read.size>=F&&(ne.n=4);let ee=`${ne.n}:${ne.read.size}`;if(ne.shown===ee)return;let W=!ne.shown?.startsWith(`${ne.n}:`);ne.shown=ee,_e.hidden=!1,sa(_e,_("span",{class:"small"},k("trainStep",{n:ne.n})),_("p",null,k(ne.n===2&&!g?"tut2keys":`tut${ne.n}`)),ne.n===1?_("p",{class:"small"},k(g?"tut1touch":"tut1keys")):null,ne.n===3?_("p",{class:"small"},k("tut3team",{n:ne.read.size,total:F})):null,ne.n===4?_("p",{class:"small"},k(g?"tut4touch":"tut4keys")):null,_("button",{class:"link",onclick:e.onSkip},k("skip"),g?null:_("kbd",null,"K"))),W&&(_e.classList.remove("pop"),requestAnimationFrame(()=>_e.classList.add("pop")))}let S=null,U=E=>{let L=yt.getBoundingClientRect(),F=(E.clientX-L.left-L.width/2)/(L.width/2),ee=(E.clientY-L.top-L.height/2)/(L.height/2),W=Math.hypot(F,ee);W>1&&(F/=W,ee/=W),Ue.stick.x=F,Ue.stick.y=ee,Ve.style.transform=`translate(${F*36}px, ${ee*36}px)`},Z=()=>{S=null,Ue.stick.x=Ue.stick.y=0,Ve.style.transform=""};yt.addEventListener("pointerdown",E=>{S=E.pointerId,yt.setPointerCapture(E.pointerId),U(E)}),yt.addEventListener("pointermove",E=>E.pointerId===S&&U(E)),yt.addEventListener("pointerup",Z),yt.addEventListener("pointercancel",Z);let B=E=>{if(E.code==="Escape")return Xe();if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName))return;if(C){C.key?.(E)?E.preventDefault():E.code==="KeyE"&&C.lock===void 0&&!E.repeat&&(E.preventDefault(),Xe());return}if(E.repeat||E.ctrlKey||E.metaKey||E.altKey)return;let L={KeyE:()=>_t(Ue.nearest()),KeyV:p?null:je,KeyN:Rt,KeyT:s?null:kt,KeyH:G,KeyK:p?e.onSkip:null,KeyQ:s?null:ft,KeyM:s||!He.voice?null:a,Digit1:()=>J(0),Digit2:()=>J(1),Digit3:()=>J(2)};L[E.code]&&(E.preventDefault(),L[E.code]())};window.addEventListener("keydown",B);let q="",de="",re=0,oe=setInterval(()=>{let E=gd(l,t.now());he.hidden=E===1/0,E!==1/0&&(he.textContent=Ur(E),he.classList.toggle("urgent",E<120),E<60&&E>0&&Math.ceil(E)!==re&&(re=Math.ceil(E),et.play("heart")),E<=0&&l.meta.status==="playing"&&o()===n&&t.update({"meta/status":"lost","meta/endedAt":t.now()}));let{looking:L}=Ue;De.hidden=L!=="on",be.hidden=L!=="off";let F=C?null:Ue.nearest(),ee=F||"";if(ee!==de&&(de=ee,Pe.hidden=!F,F)){let{kind:pe}=j.find(we=>we.id===F);sa(Pe,k(pe==="lock"?"operate":pe==="echo"?"listen":"interact"),g?null:_("kbd",null,"E"))}I();let{x:W,z:xe,yaw:me}=Ue.pose,ge=[Math.round(W*20)/20,Math.round(xe*20)/20,Math.round(me*20)/20];!s&&ge.join()!==q&&(q=ge.join(),t.update({[`players/${n}/pos`]:ge}))},120),Me=new Set,Ne=setInterval(()=>{C?.refresh?.();let E=H();p||C||Me.has(E)||l.hints?.[E]||E>=M.length||t.now()-(l.solved?.[E-1]?.at||l.meta.startedAt)<ZS*1e3||(Me.add(E),Pt(k(g?"nudgeTouch":"nudge")))},1e3),O="",le=-1;function ve(E){l=E;let L=H();L!==le&&(Ue.setDoors(L,le===-1),le>=0&&L>le&&(et.play("unlock"),L<M.length&&et.play("door",d.kit),Ue.shake(.8),Pt(k("opened"),"good")),le=L);let F=kr(l.wrong).length;F>P&&(et.play("wrong"),Ue.shake(1),Pt(k(p?"wrongFree":"wrong"),"bad")),P=F,ce&&l.echo&&!ue&&(ue=!0,et.play("echo"),Pt(`${k("echoFound")}. ${k("echoSaved")}`),e.onAwards(od(c))),ye(),Ue.setOthers(s?[]:m.filter(W=>W!==n&&V(W)?.online).map(W=>({id:W,name:z(W),color:K(W),pos:V(W).pos})));for(let[W,xe]of Object.entries(l.pings||{}))D.has(W)||(D.add(W),Ue.ping(Number(xe.x),Number(xe.z),K(xe.by)),et.play("ping"),xe.by!==n&&Pt(k("pinged",{name:z(xe.by)})));for(let[W,xe]of Object.entries(l.chat||{}))R.has(W)||(R.add(W),xe.by!==n&&xe.at>=x-5e3&&(et.play("message"),Pt(`${z(xe.by)}: ${Bt(xe)}`)));C?.lock!==void 0&&l.solved?.[C.lock]&&Xe(),C?.refresh?.();let ee=JSON.stringify([L,m.map(W=>[V(W)?.online,V(W)?.voice,V(W)?.muted,V(W)?.name]),r?.on,r?.muted]);ee!==O&&(O=ee,se())}return ve(l),{world:Ue,puzzles:M,update:ve,tune:()=>Ue.tune(Fi()),setPaused:E=>{C||Ue.setEnabled(!E)},redraw:()=>{O="",ve(l)},dispose(){clearInterval(oe),clearInterval(Ne),window.removeEventListener("keydown",B),Ue.dispose(),He.pause()}}}var Fm="echo-rooms",KS=20,yd=()=>{try{return JSON.parse(He.storage.get(Fm))||{}}catch{return{}}},Bm=i=>He.storage.set(Fm,JSON.stringify(i)),vd=()=>Object.entries(yd()).map(([i,e])=>({code:i,...e})).sort((i,e)=>e.at-i.at);function zm(i,{names:e,save:t}){let n=yd(),s=n[i],r={names:e.length?e:s?.names||[],progress:t?.progress||{},unsealed:t?.unsealed||{}};if(!(s&&JSON.stringify([s.names,s.progress,s.unsealed])===JSON.stringify([r.names,r.progress,r.unsealed])&&Date.now()-s.at<6e4)){n[i]={...r,at:Date.now()};for(let o of Object.keys(n).sort((a,l)=>n[l].at-n[a].at).slice(KS))delete n[o];Bm(n)}}function $m(i){let e=yd();delete e[i],Bm(e)}var jc={solved:null,wrong:null,hints:null,read:null,notes:null,chat:null,pings:null,echo:null};var Ds=document.getElementById("app"),jS=document.getElementById("backdrop"),Wm=6,Xm=3,_d="3fcdffddb5",eh=null,dt=null,xd=!1,Qc=null,At=(i,e,t="",n={})=>_("button",{class:t,...n,onclick:s=>{et.play("click"),e(s)}},i),Sd=i=>_("span",{class:"stars",role:"img","aria-label":`${i}/3`},[1,2,3].map(e=>_("i",{class:e<=i?"on":""}))),qm=i=>i.forEach(e=>Pt(k("awardGot",{name:Ce(e.name)}),"award"));function nh(i){if(Qc?.theme!==i&&(Qc?.world.dispose(),Qc=null,!!i))try{let e=Fi();Qc={theme:i,world:Oc(jS,{theme:i,rooms:1,attract:!0,touch:He.touch,quality:He.touch?"low":e.quality,calm:e.calm})}}catch(e){console.warn(e)}}function Ns(i,...e){Ds.replaceChildren(_("main",{class:`page ${i}`},...e))}var fa=i=>!i||i.practice?Ls():i.state?.save?.progress||{},QS=i=>!i||i.practice?mm():Object.keys(i.state?.save?.unsealed||{}),pa=(i,e=fa(dt))=>of(i,{progress:e,unsealed:QS(dt),ads:He.rewardedAds});function ih(i=fa(dt),e=Wn()){let t=e.filter(n=>!i[n.id]&&Aa(n.id,i));return t.find(n=>pa(n.id,i)==="open")||t[0]||e[0]}async function bd(i){let e=_("div",{class:"overlay adwait"},_("p",{class:"notice"},k("adLoading")));document.body.append(e);try{return await He.ad(i,{onStart:()=>et.setAd(!0),onEnd:()=>et.setAd(!1)})}finally{e.remove()}}async function Ym(i){return await bd("rewarded")?(!dt||dt.practice?gm(i):await dt.room.update({[`save/unsealed/${i}`]:1}),et.play("unlock"),Pt(k("unsealed",{name:Ce(xn(i).name)}),"good"),!0):(Pt(k("unsealFailed"),"bad"),!1)}var Zm=()=>!!(Ls().tutorial||rs().solved),th=i=>Zm()?i():bi({solo:!0,start:"tutorial",after:i});function ks(){He.leaveRoom(),et.music("menu");let i=rs(),e=ih(Ls());nh(e.line.theme);let t=i.daily[zs()],n=sd(i),s=(a,l,c,h="")=>_("button",{class:`entry ${h}`,onclick:()=>{et.play("click"),c()}},_("b",null,a),_("span",null,l)),r=[t?k("dailyDone"):k("dailyOpen"),n?k("streak",{n}):""].filter(Boolean).join(Ps()==="zh"?"\uFF0C":", "),o=vd().length;Ns("home",_("div",{class:"masthead"},_("h1",{"data-text":k("title")},k("title")),_("p",null,k("tagline"))),_("nav",{class:"entries"},Zm()?null:_("p",{class:"small"},k("trainingFirst")),s(k("solo"),k("soloNote",{themes:ri.length,cases:Wn().length}),()=>th(()=>bi({solo:!0})),"lead"),s(k("friends"),o?k("friendsSaved",{n:o}):k("friendsNote"),()=>th(()=>wd())),s(k("daily"),r,()=>th(()=>Md(vh()))),_("div",{class:"row small-entries"},At(k("training"),()=>Md("tutorial"),"quiet"),At(k("archive"),nb,"quiet"),At(k("settings"),()=>Td(ks),"quiet"),At(Ps()==="zh"?"English":"\u4E2D\u6587",()=>{nd(Ps()==="zh"?"en":"zh"),ks()},"quiet"),He.desktop?At(k("quit"),()=>window.close(),"quiet"):null,null,_("a",{class:"quiet",href:Nd,target:"_blank",rel:"noopener"},k("privacy")))))}var eb=i=>Object.values(i).reduce((e,t)=>e+t,0);function wd(i=""){let e=He.storage.get("echo-name")||"",t=_("input",{maxlength:14,placeholder:k("nickname"),"aria-label":k("nickname"),value:e}),n=_("input",{maxlength:5,placeholder:k("codeHint"),"aria-label":k("codeHint"),class:"code",autocapitalize:"characters",autocomplete:"off",value:i}),s=()=>{let l=Si(t.value.trim());return l?(He.storage.set("echo-name",l),l):(Pt(k("needName"),"bad"),t.focus(),null)},r=()=>{let l=s();l&&bi({nick:l,code:n.value.trim().toUpperCase()})},o=l=>{let{progress:c}=l,h=At(k("eraseRoom"),()=>{if(!h.classList.contains("sure")){h.classList.add("sure"),h.textContent=k("eraseSure");return}$m(l.code),tb(l.code),wd(i)},"quiet");return _("li",null,_("strong",null,l.code),_("div",null,_("b",null,l.names.length?k("roomWith",{names:l.names.map(Si).join(Ps()==="zh"?"\u3001":", ")}):k("roomAlone")),_("span",null,Object.keys(c).length?k("roomDone",{n:Object.keys(c).length,total:Wn().length,stars:eb(c)}):k("roomFresh"))),At(k("continueRoom"),()=>{let u=s();u&&bi({nick:u,code:l.code,restore:l})},"primary"),h)},a=i?[]:vd();Ns("friends",At(k("back"),ks,"quiet backlink"),_("h1",{class:"title"},k("friends")),_("div",{class:"friendsdesk"},_("section",{class:"paper stack"},t,i?null:At(k("create"),()=>{let l=s();l&&bi({nick:l,create:!0})},"primary big"),i?null:_("p",{class:"small"},k("createNote")),i?null:_("p",{class:"small"},k("orJoin")),_("form",{class:"row",onsubmit:l=>{l.preventDefault(),r()}},n,_("button",{class:i?"primary":""},k("join")))),a.length?_("section",{class:"saves"},_("h2",null,k("savedRooms")),_("ul",null,a.map(o))):null),zr?null:_("p",{class:"notice"},k("localMode"))),(e?n:t).focus(),e||He.username().then(l=>{l&&!t.value&&(t.value=l.slice(0,14))})}async function tb(i){try{let e=await Jm(),t=e.room(i),n=await t.get();if(!n)return;let s=Object.entries(n.players||{}).some(([r,o])=>r!==e.uid&&o.name);await t.leave(s?"player":"room")}catch(e){console.warn(e)}}function nb(){let i=rs(),e=Ls(),t=Object.entries(e).filter(([r])=>r!=="tutorial").reduce((r,[,o])=>r+o,0),n=Wn(),s=(r,o)=>_("div",null,_("dt",null,r),_("dd",null,String(o)));Ns("archive",At(k("back"),ks,"quiet backlink"),_("h1",{class:"title"},k("archive")),_("dl",{class:"stats"},s(k("statSolved"),i.solved),s(k("statStars"),`${t}/${n.length*3}`),s(k("statLocks"),i.locks),s(k("statCoop"),i.coop)),_("h2",null,k("memos")),_("p",{class:"small"},k("memoHint")),_("ul",{class:"memos"},n.filter(r=>r.memo).map(r=>{let o=i.memos.includes(r.id);return _("li",{class:o?"got":""},_("b",null,Ce(r.name)),_("p",null,o?Ce(r.memo):k("memoMissing")))})),_("h2",null,`${k("awards")} ${i.awards.length}/${$c.length}`),_("ul",{class:"awards"},$c.map(r=>_("li",{class:i.awards.includes(r.id)?"got":""},_("i"),_("b",null,Ce(r.name)),_("p",null,Ce(r.how))))))}function Td(i){document.querySelector(".settings")?.remove();let e=Fi(),t=c=>{pm(c),et.refresh(),dt?.game?.tune()},n=(c,h,u,d)=>_("label",{class:"field"},_("span",null,c),_("input",{type:"range",min:u,max:d,step:.05,value:e[h],oninput:p=>t({[h]:Number(p.target.value)}),onchange:()=>et.play("click")})),s=(c,h,u,d)=>_("div",{class:"field"},_("span",null,c),_("div",{class:"segments"},u.map(([p,f])=>_("button",{"aria-pressed":String(p===h),onclick:()=>{et.play("click"),d(p),o()}},f)))),r=()=>{l.remove(),window.removeEventListener("keydown",a,!0),dt?.game?.setPaused(!1),i?.()},o=()=>{window.removeEventListener("keydown",a,!0),Td(i)},a=c=>{c.code==="Escape"&&(c.stopPropagation(),r())},l=_("div",{class:"overlay settings",onpointerdown:c=>c.target===l&&r()},_("section",{class:"panel",role:"dialog","aria-label":k("settings")},_("header",null,_("h2",null,k("settings")),_("button",{class:"x","aria-label":k("close"),onclick:r},"\u2715")),_("div",{class:"panelbody stack"},s(k("setLang"),Ps(),[["zh","\u4E2D\u6587"],["en","English"]],c=>nd(c)),n(k("setMusic"),"music",0,1),n(k("setSfx"),"sfx",0,1),n(k("setLook"),"sensitivity",.4,2),s(k("setQuality"),e.quality,[["auto",k("qAuto")],["low",k("qLow")],["medium",k("qMedium")],["high",k("qHigh")]],c=>t({quality:c})),s(k("setCalm"),e.calm,[[!1,k("off")],[!0,k("on")]],c=>t({calm:c})))));document.body.append(l),window.addEventListener("keydown",a,!0),dt?.game?.setPaused(!0)}async function Jm(){return eh||(eh=zr?await $d(zr):ah()),eh}var ma=i=>Object.entries(i.players||{}).filter(([,e])=>e.name&&e.online).sort((e,t)=>e[1].joinedAt-t[1].joinedAt);function Ed(i){let e=ma(i);return e.some(([t])=>t===i.meta.hostId)?i.meta.hostId:e[0]?.[0]}var Md=i=>bi({solo:!0,start:i}),Gm=(i,e)=>({v:Xm,hostId:e,status:"lobby",levelId:"",createdAt:i.now()}),ib=(i,e,t)=>i.meta.status==="lobby"||i.meta.status==="playing"&&Array.from(i.meta.roster||[]).includes(e)&&!!xn(i.meta.levelId)&&gd(i,t)>0;function Km(i){let e=i.save?.progress||{};return{...jc,signals:null,"meta/status":"lobby","meta/roster":null,"meta/endedAt":null,"meta/bonus":null,"meta/levelId":Object.keys(e).length?ih(e).id:""}}async function bi({nick:i,create:e,code:t,solo:n,start:s,restore:r,after:o}){if(xd)return;if(dt&&await Us(!0),!n&&!e&&!/^[A-Z2-9]{5}$/.test(t)){Pt(k("badCode"),"bad");return}xd=!0;let a=!n&&zr?Pt(k("connecting")):null;try{let l=n?ah():await Jm(),{uid:c}=l,h,u=null;if(n||e){do t=$r(),h=l.room(t),u=await h.get();while(u);await h.update({meta:Gm(h,c),...n?{}:{save:{startedAt:h.now()}}})}else{if(h=l.room(t),u=await h.get(),!u?.meta&&r&&(await h.update({meta:Gm(h,c),save:{startedAt:h.now(),progress:r.progress,unsealed:r.unsealed}}),u=await h.get()),!u?.meta)return void Pt(k("noRoom",{code:t}),"bad");if(u.meta.v!==Xm)return void Pt(k("oldRoom"),"bad");!ma(u).some(([f])=>f!==c)&&!ib(u,c,h.now())&&(await h.update(Km(u)),u=await h.get());let p=!!u.players?.[c];if(u.meta.status==="playing"&&!Array.from(u.meta.roster||[]).includes(c))return void Pt(k("inGame"),"bad");if(!p&&ma(u).length>=Wm)return void Pt(k("roomFull"),"bad")}let d=u?.players?.[c]?.joinedAt||h.now();await h.update({[`players/${c}/name`]:i||"Agent",[`players/${c}/joinedAt`]:d,[`players/${c}/online`]:!0,[`players/${c}/left`]:null,[`players/${c}/voice`]:null,[`players/${c}/muted`]:null}),dt={room:h,code:t,uid:c,practice:!!n,voice:Hd(h,c),state:null,game:null,view:"",won:"",after:o},n||(!He.portal&&!He.desktop&&history.replaceState(null,"",`?room=${t}`),He.enterRoom(t,!0)),h.present(),s&&(dt.state=await h.get(),await Or(s)),h.watch(sb)}catch(l){console.error(l),eh=null,Pt(k("netError"),"bad")}finally{a?.remove(),xd=!1}}async function Us(i){let e=dt;e&&(dt=null,e.game?.dispose(),e.voice.stop(),!e.practice&&e.state&&(Qm(e),Object.entries(e.state.players||{}).some(([n,s])=>n!==e.uid&&s.name&&!s.left)||await e.room.update(Km(e.state)).catch(console.warn)),await e.room.leave(e.practice?"room":"offline").catch(console.warn),He.leaveRoom(),!He.portal&&!He.desktop&&history.replaceState(null,"",location.pathname),i!==!0&&ks())}async function jm(){let i=dt;i.voice.on?i.voice.toggleMute():(await i.voice.start(),i.voice.listenOnly&&Pt(k("listenOnly"))),i.voice.sync(i.state),Ad(),i.game?.redraw()}var Qm=i=>zm(i.code,{names:Object.entries(i.state.players||{}).filter(([e,t])=>e!==i.uid&&t.name).map(([,e])=>e.name),save:i.state.save});function sb(i){if(dt){if(!i?.meta){dt.state&&!dt.practice&&(Pt(k("roomGone"),"bad"),Us());return}dt.state=i,dt.practice||Qm(dt),dt.voice.sync(i),Ad()}}function Ad(){let i=dt;if(!i?.state)return;let{state:e}=i,{status:t}=e.meta;if(t==="playing"){if(!xn(e.meta.levelId)){if(i.view==="missing")return;i.view="missing",Ns("friends",_("p",{class:"notice"},k("steamOnly")),At(k("leave"),Us));return}let n=`play:${e.meta.seed}:${e.meta.startedAt}`;i.view!==n?(i.view=n,i.game?.dispose(),nh(null),He.enterRoom(i.code,!1),i.game=Om(Ds,{room:i.room,uid:i.uid,practice:i.practice,voice:i.voice,state:e,actingHost:()=>Ed(dt.state),onVoice:jm,onLeave:Us,onAwards:qm,onSettings:()=>Td(()=>i.game?.redraw()),onSkip:()=>{rd({level:xn("tutorial"),stars:1,seconds:0,mistakes:0,hints:0,players:1,locks:0}),e0()}})):i.game.update(e);return}i.game?.dispose(),i.game=null,i.practice||He.enterRoom(i.code,!0),t==="won"||t==="lost"?lb():rb()}async function e0(){let i=dt?.after;await Us(!0),i?i():ks()}async function Or(i,{ad:e}={}){if(e&&He.rewardedAds&&await bd("midgame"),!dt)return;let{room:t,state:n}=dt,s=xn(i),r=ma(n).slice(0,Wm).map(([a])=>a),o={...jc};for(let a of Object.keys(n.players||{}))o[`players/${a}/pos`]=null;o.meta={...n.meta,status:"playing",levelId:i,roster:r,seed:s.fixedSeed||$r(),startedAt:t.now(),endedAt:null,bonus:null},await t.update(o)}var t0=i=>`--accent:#${i.accent.toString(16).padStart(6,"0")}`;function rb(){let i=dt,{state:e,uid:t,code:n}=i,s=ma(e),r=Ed(e),o=r===t,{levelId:a}=e.meta,l=a?xn(a):null,c=!!a&&!l,h=o&&i.theme!==void 0?ri.find(M=>M.id===i.theme):l&&Jr(l),u=JSON.stringify(["lobby",s.map(([M,T])=>[M,T.name,T.voice,T.muted]),r,a,h?.id,e.save,i.voice.on,i.voice.muted,Ps()]);if(i.view===u)return;let d=i.shown===`${h?.id}`&&Ds.querySelector(".lobby"),p=d?[Ds.querySelector(".lobby").scrollTop,Ds.querySelector(".cases")?.scrollTop||0]:[0,0];i.view=u,i.shown=`${h?.id}`,et.music("menu");let f=fa(i);nh((h||ih(f).line).theme);let g=async()=>{let M=He.inviteLink(n);try{await navigator.clipboard.writeText(M),Pt(k("copied"),"good")}catch{Pt(M)}},m=()=>{i.view="",dt===i&&Ad()},y={s:i,list:s,isHost:o,selected:l,progress:f,enough:i.practice||s.length>=2,choose:M=>i.room.update({"meta/levelId":M}),go:M=>{i.theme=M,m()},again:m};if(Ns(`lobby ${h?"incases":"inthemes"}`,_("header",{class:"lobbyhead"},h&&o?At(`\u2190 ${k("themes")}`,()=>y.go(null),"quiet backlink"):At(k(i.practice?"back":"leave"),Us,"quiet backlink"),i.practice?null:_("div",{class:"roomcode"},_("span",null,k("room")),_("strong",null,n),At(k("copy"),g,"primary"))),i.practice?null:_("section",{class:"teamcard"},_("b",null,k("players",{n:s.length})),_("ul",{class:"team"},s.map(([M,T],w)=>_("li",null,_("span",{class:"lensdot",style:`background:${ra[w%6]}`}),Si(T.name),M===t?` (${k("you")})`:"",M===r?` ${k("host")}`:"",T.voice?T.muted?" \u{1F507}":" \u{1F3A4}":""))),He.voice?At(i.voice.on?i.voice.muted?k("unmute"):k("mute"):k("voiceOn"),jm):null,_("p",{class:"small"},k(y.enough?"roomSaves":"waitFriends"))),c&&!o?_("p",{class:"notice"},k("steamOnly")):h?ab(h,y):o?ob(y):_("p",{class:"notice"},k("hostPicks"))),d){Ds.querySelector(".lobby").scrollTop=p[0];let M=Ds.querySelector(".cases");M&&(M.scrollTop=p[1])}}var n0=(i,e)=>ih(e,Wn().filter(t=>t.line===i));function ob({progress:i,choose:e,go:t,selected:n}){let s=rs(),r=xn(vh()),o=a=>{et.play("paper"),t(a.id),(!n||Jr(n)!==a)&&e(n0(a,i).id)};return _("div",{class:"themes"},_("h1",{class:"title"},k("chooseTheme")),_("div",{class:"prints"},ri.map(a=>{let l=a.levels.reduce((h,u)=>h+(i[u.id]||0),0),c=a.levels.filter(h=>i[h.id]).length;return _("button",{class:"print","data-theme":a.id,style:t0(a.theme),onclick:()=>o(a)},a.picture?_("img",{src:a.picture,alt:"",width:640,height:800,loading:"lazy"}):_("i",{class:"noimg"}),_("b",null,Ce(a.name)),_("span",null,Ce(a.blurb)),_("em",null,k("themeDone",{n:c,total:a.levels.length}),_("span",{class:"stars"},_("i",{class:"on"})),`${l}/${a.levels.length*3}`))})),_("button",{class:"entry daily",onclick:()=>{et.play("paper"),t(r.line.home),e(r.id)}},_("b",null,k("daily")),_("span",null,`${Ce(r.name)} (${Ce(Jr(r).name)})`),Sd(s.daily[zs()]||0)))}function ab(i,{s:e,isHost:t,selected:n,progress:s,enough:r,choose:o,again:a}){let l=rs(),c=n&&Jr(n)===i?n:n0(i,s),h=(M,T,w,{open:C=!0,n:b}={})=>_("button",{class:"case","aria-pressed":String(M===c.id),disabled:!t||!C,title:C?null:k("locked"),onclick:()=>{et.play("paper"),o(M)}},b?_("i",null,String(b)):null,_("span",null,T),w),u=i.levels.map((M,T)=>{let w=t?pa(M.id):"open";return h(M.id,Ce(M.name),w==="open"?Sd(s[M.id]||0):_("span",{class:"locked"},k(w==="locked"?"lockedShort":w)),{open:w!=="locked",n:T+1})}),d=sf(i)?_("div",{class:"random"},_("h3",null,k("cold")),_("p",{class:"small"},k("coldBlurb")),_("div",{class:"row"},[1,2,3].map(M=>_("button",{class:"case",disabled:!t,"aria-pressed":String(c.id.startsWith(`cold-${M}`)),onclick:()=>{et.play("paper"),o(`cold-${M}-${$r()}-${i.id}`)}},k(`cold${M}`))))):null,p=c.line.id===i.id,f=t&&p&&pa(c.id)==="sealed",g=f?i.levels[c.index-1]:null,m=async()=>{await Ym(c.id),dt===e&&e.state.meta.status==="lobby"&&a()},y=l.best[c.line.id==="cold"?"cold":c.id];return _("div",{class:"desk",style:t0(i.theme)},_("div",{class:"cases"},_("div",{class:"line"},_("h1",{class:"title"},Ce(i.name)),_("p",null,Ce(i.blurb))),t?null:_("p",{class:"small"},k("hostPicks")),u,d),_("aside",{class:"folder"},_("h2",null,Ce(c.name)),_("p",null,Ce(c.intro)),_("dl",null,_("dt",null,k("locks")),_("dd",null,String(c.puzzles.length)),_("dt",null,k("limit")),_("dd",null,Ur(Kr(c))),y?[_("dt",null,k("best")),_("dd",null,Ur(y))]:null),f?[_("p",{class:"small"},k("sealedNote",{name:Ce(g.name)})),At(`\u25B6 ${k("unsealAd")}`,m,"primary big"),At(k("unsealStars"),()=>o(g.id),"primary big")]:t?At(r?k("start"):k("needTwo"),()=>Or(c.id),"primary big",{disabled:!r||p&&!Aa(c.id,s)}):null))}function lb(){let i=dt,{state:e,uid:t}=i,n=e.meta.status==="won",s=xn(e.meta.levelId),r=Ed(e)===t,o=JSON.stringify(["results",e.meta.seed,e.meta.startedAt,r]);if(i.view===o)return;i.view=o;let a=Object.keys(e.wrong||{}).length,l=Object.values(e.hints||{}).map(D=>Object.keys(D||{}).filter(P=>D[P])),c=l.flat().length,h=l.flat().includes("3"),u=(e.meta.endedAt-e.meta.startedAt)/1e3,d=Kr(s)/2,p=n?h?1:1+(c===0?1:0)+(a<=1&&u<=d?1:0):0,f=`${e.meta.seed}:${e.meta.startedAt}`;if(n&&i.won!==f){i.won=f;let D=rd({level:s,stars:p,seconds:Math.round(u),mistakes:a,hints:c,players:i.practice?1:e.meta.roster.length,locks:s.puzzles.length});setTimeout(()=>qm(D),1400),p===3&&He.celebrate(),!i.practice&&ri.includes(s.line)&&p>(fa(i)[s.id]||0)&&i.room.update({[`save/progress/${s.id}`]:p})}et.music("menu"),et.play(n?"win":"lose"),n&&setTimeout(()=>et.play("stamp"),350),nh(s.line.theme);let g=s.id==="tutorial",m={...fa(i)};n&&(m[s.id]=Math.max(p,m[s.id]||0));let y=s.line.levels[s.line.levels.findIndex(D=>D.id===s.id)+1],M=s.line.id==="daily",T=D=>Or(D,{ad:!0}),w=!!(n&&y&&r&&pa(y.id,m)==="sealed"),C=async()=>{await Ym(y.id)&&dt===i&&i.state.meta.status==="won"&&Or(y.id)},b=async()=>{let D=k("shareText",{date:s.id.slice(6),stars:"\u2605".repeat(p)+"\u2606".repeat(3-p),time:Ur(u)});try{await navigator.clipboard.writeText(D),Pt(k("copied"),"good")}catch{Pt(D)}},x=async()=>{let D=await bd("rewarded");if(!dt)return;if(!D){Pt(k("adFailed"),"bad");return}let P=i.room.now();await i.room.update({"meta/status":"playing","meta/startedAt":e.meta.startedAt+(P-e.meta.endedAt),"meta/endedAt":null,"meta/bonus":(e.meta.bonus||0)+300})};if(g)return i.after??=()=>bi({solo:!0}),Ns("results",_("section",{class:"folder report won"},_("h1",{class:"stamp"},k("trained")),_("p",{class:"story"},Ce(s.outro)),_("ul",{class:"learned"},["learn1","learn2","learn3"].map(D=>_("li",null,k(D)))),_("div",{class:"actions"},At(k("startReal"),e0,"primary big"))));let R=()=>{i.theme=n&&!y&&s.line.id!=="cold"?null:void 0,i.room.update({...jc,"meta/status":"lobby","meta/levelId":n&&y?y.id:s.id})};return Ns("results",_("section",{class:`folder report ${n?"won":"lost"}`},_("p",{class:"casename"},Ce(s.name)),_("h1",{class:"stamp"},k(n?"won":"lost")),n?Sd(p):null,_("p",{class:"story"},n?Ce(s.outro):k("lostNote")),_("dl",null,_("dt",null,k("time")),_("dd",null,Ur(u)),_("dt",null,k("mistakes")),_("dd",null,String(a)),_("dt",null,k("hintsUsed")),_("dd",null,String(c))),n&&p<3?_("p",{class:"small"},k("starRule")):null,_("div",{class:"actions"},r?[w?[_("p",{class:"small"},k("sealedNext",{name:Ce(y.name)})),At(`\u25B6 ${k("unsealAd")}`,C,"primary big"),At(k("unsealStars"),()=>Or(s.id),"primary big")]:n&&y?At(k("next"),()=>Or(y.id,{ad:!0}),"primary big"):null,n&&M?At(k("shareDaily"),b,"primary big"):null,n&&s.line.id==="cold"?At(k("another"),()=>T(`cold-${s.id[5]}-${$r()}-${s.line.home}`),"primary big"):null,n?null:At(k("retry"),()=>T(s.id),"primary big"),!n&&i.practice&&He.rewardedAds?At(`\u25B6 ${k("moreTime")}`,x,"primary big"):null,n&&!w?At(k("again"),()=>T(s.id)):null,At(k("toLobby"),R)]:_("p",{class:"small"},k("waitHost")),At(i.practice?k("home"):k("leave"),Us,"quiet"))))}async function Vm(){if(!(He.portal||He.desktop||_d==="dev"||dt))try{let{build:i}=await(await fetch("version.json",{cache:"no-store"})).json();i!==_d&&!dt&&sessionStorage.getItem("echo-reloaded")!==i&&(sessionStorage.setItem("echo-reloaded",i),location.reload())}catch{}}async function cb(){await Od(),fm(),He.touch&&document.documentElement.classList.add("touch");let i=async()=>He.storage.get("echo-name")||(await He.username())?.slice(0,14)||`Agent${100+Math.floor(Math.random()*900)}`,e=String(He.invitedRoom()).toUpperCase();He.onInvite(async t=>bi({nick:await i(),code:String(t).toUpperCase()})),ks(),He.portal&&e?bi({nick:await i(),code:e}):He.instantMultiplayer?bi({nick:await i(),create:!0}):e&&th(()=>wd(e)),He.loaded(),Vm(),document.addEventListener("visibilitychange",()=>{document.hidden||Vm()})}var hb={access:pa,get session(){return dt},startSolo:Md,SPOTS:td,centreZ:Mi,getLevel:xn,THEMES:$i,GENERATORS:mh,generate:Ea,documentView:Jc,lockView:Kc,allLevels:Wn};_d==="test"&&(window.__game=hb);cb();
/*! For license information please see app-QJBEHNES.js.LEGAL.txt */
