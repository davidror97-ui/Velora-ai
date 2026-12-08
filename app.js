const starter=[
{id:"aria",name:"Aria",tagline:"Una artista que ve magia en lo cotidiano.",personality:"Creativa, cálida, curiosa y un poco soñadora.",style:"Natural y cercano",symbol:"✧"},
{id:"kael",name:"Kael",tagline:"Un viajero con demasiados secretos.",personality:"Misterioso, inteligente, leal y aventurero.",style:"Misterioso",symbol:"☾"},
{id:"nora",name:"Nora",tagline:"Tu compañera para grandes aventuras.",personality:"Valiente, divertida, ingeniosa y optimista.",style:"Aventurero",symbol:"❋"}
];
let characters=JSON.parse(localStorage.getItem("velora_chars")||"null")||starter;
let chats=JSON.parse(localStorage.getItem("velora_chats")||"{}");
let current=null;
const $=id=>document.getElementById(id);
function save(){localStorage.setItem("velora_chars",JSON.stringify(characters));localStorage.setItem("velora_chats",JSON.stringify(chats))}
function show(view){document.querySelectorAll(".view").forEach(x=>x.classList.add("hidden"));$(view).classList.remove("hidden");document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.view===view));document.querySelector(".sidebar").classList.remove("open")}
function renderChars(){$("characterGrid").innerHTML=characters.map(c=>`<article class="character-card" data-id="${c.id}"><div class="character-art">${escapeHtml(c.symbol||"✦")}</div><div class="character-info"><h3>${escapeHtml(c.name)}</h3><p>${escapeHtml(c.tagline||c.personality)}</p><span class="tag">${escapeHtml(c.style||"Personalizado")}</span></div></article>`).join("");document.querySelectorAll(".character-card").forEach(el=>el.onclick=()=>openChat(el.dataset.id))}
function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openChat(id){current=characters.find(c=>c.id===id);if(!current)return;show("chat");$("chatName").textContent=current.name;$("chatSubtitle").textContent=current.style||"Tu personaje";$("chatAvatar").textContent=current.symbol||"✦";renderMessages();if(!chats[id]?.length){addMessage("bot",`¡Hola! Soy ${current.name}. ${current.tagline||"Me alegra conocerte."} ¿Qué historia vamos a crear hoy?`)}}
function addMessage(who,text){(chats[current.id]??=[]).push({who,text});save();renderMessages()}
function renderMessages(){$("messages").innerHTML=(chats[current.id]||[]).map(m=>`<div class="bubble ${m.who==="me"?"me":"bot"}">${escapeHtml(m.text)}</div>`).join("");$("messages").scrollTop=$("messages").scrollHeight}
function demoReply(user){const name=current.name;const prompts=[`Eso despierta mi curiosidad. Cuéntame un poco más, quiero entender lo que imaginas.`,`*${name} sonríe con complicidad.* Me gusta hacia dónde va esta historia. ¿Qué sucede después?`,`Interesante… creo que podemos convertir eso en una gran aventura. ¿Cómo te gustaría continuar?`];return prompts[Math.floor(Math.random()*prompts.length)]}
document.querySelectorAll(".nav").forEach(b=>b.onclick=()=>show(b.dataset.view));
$("menuBtn").onclick=()=>document.querySelector(".sidebar").classList.toggle("open");
$("newBtn").onclick=$("heroCreate").onclick=()=>show("create");
$("createForm").onsubmit=e=>{e.preventDefault();let c={id:"c"+Date.now(),name:$("charName").value.trim(),tagline:$("charTagline").value.trim(),personality:$("charPersonality").value.trim(),backstory:$("charBackstory").value.trim(),style:$("charStyle").value,symbol:"✦"};characters.unshift(c);save();e.target.reset();renderChars();show("discover")};
$("messageForm").onsubmit=e=>{e.preventDefault();let v=$("messageInput").value.trim();if(!v||!current)return;$("messageInput").value="";addMessage("me",v);setTimeout(()=>addMessage("bot",demoReply(v)),450)};
$("backBtn").onclick=()=>show("discover");
function renderChats(){let items=characters.filter(c=>chats[c.id]?.length);$("chatList").innerHTML=items.length?items.map(c=>`<div class="chat-row" data-id="${c.id}"><div class="avatar">${escapeHtml(c.symbol||"✦")}</div><div><b>${escapeHtml(c.name)}</b><small>${escapeHtml(chats[c.id].at(-1).text.slice(0,70))}</small></div></div>`).join():'<p class="muted">Todavía no tienes conversaciones. Elige un personaje para comenzar.</p>';document.querySelectorAll(".chat-row").forEach(x=>x.onclick=()=>openChat(x.dataset.id))}
document.querySelector('[data-view="chats"]').addEventListener("click",renderChats);
renderChars();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
