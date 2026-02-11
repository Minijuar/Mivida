// Fondo degradado animado
let gradients = [
  ["#ffdde1","#ee9ca7"],
  ["#a1c4fd","#c2e9fb"],
  ["#fbc2eb","#a6c1ee"],
  ["#ffecd2","#fcb69f"],
  ["#fddb92","#d1fdff"]
];
let i=0;
setInterval(()=>{
  document.body.style.background = `linear-gradient(120deg,${gradients[i][0]},${gradients[i][1]})`;
  i=(i+1)%gradients.length;
},7000);

// Corazones flotando de fondo
for(let j=0;j<40;j++){
  const h=document.createElement("div");
  h.className="heart";
  h.innerHTML="💖";
  h.style.left=Math.random()*100+"vw";
  h.style.animationDuration=4+Math.random()*6+"s";
  h.style.fontSize=15+Math.random()*25+"px";
  document.body.appendChild(h);
}

// Click / Touch interactivo
function createFloatingEffect(x,y){
  const elem = document.createElement("div");
  elem.className = Math.random()>0.5?"heart":"petal";
  elem.style.left = x+"px";
  elem.style.top = y+"px";
  elem.innerHTML = elem.className==="heart"?"💖":"🌼";
  elem.style.fontSize = (20+Math.random()*30)+"px";
  document.body.appendChild(elem);
  setTimeout(()=>elem.remove(),3000);
}
document.addEventListener("click",(e)=>createFloatingEffect(e.clientX,e.clientY));
document.addEventListener("touchstart",(e)=>{
  const touch = e.touches[0];
  createFloatingEffect(touch.clientX,touch.clientY);
});

// Máquina de escribir desde JSON
async function loadMessages(){
  const res = await fetch("mensajes.json");
  const data = await res.json();
  const container = document.getElementById("container");

  for(const msg of data.mensajes){
    await typeMessage(msg, container);
  }

  setTimeout(()=>document.getElementById("teamo").style.opacity=1,500);
}
loadMessages();

function typeMessage(msg, container){
  return new Promise(resolve=>{
    const div = document.createElement("div");
    div.className="message";
    container.appendChild(div);
    let i=0;
    function type(){
      if(i<msg.length){
        div.textContent += msg[i];
        i++;
        setTimeout(type,30);
      } else{
        div.classList.add("fadeSlide");
        setTimeout(resolve,500);
      }
    }
    type();
  });
}

// Mini juego: atrapa corazones
const gameArea = document.getElementById("gameArea");
let score = 0;
function spawnGameHeart(){
  const h = document.createElement("img");
  h.src = "images/heart.gif";
  h.style.position = "absolute";
  h.style.left = Math.random()*(gameArea.offsetWidth-30)+"px";
  h.style.top = gameArea.offsetHeight+"px";
  h.style.width = "40px";
  h.style.height = "40px";
  gameArea.appendChild(h);

  let pos = gameArea.offsetHeight;
  const anim = setInterval(()=>{
    pos -= 2;
    h.style.top = pos+"px";
    if(pos<=-50){ clearInterval(anim); h.remove(); }
  },20);

  h.addEventListener("click", ()=>{
    h.remove();
    score++;
    growBouquet();
  });
}
setInterval(spawnGameHeart,1500);

// Crecimiento del ramo
const bouquet = document.getElementById("bouquet");
function growBouquet(){
  let current = parseInt(window.getComputedStyle(bouquet).width);
  bouquet.style.width = (current+5)+"px";
  bouquet.style.height = (parseInt(bouquet.style.height)+3)+"px";
}

// Parallax 3D del ramo
document.addEventListener("mousemove",(e)=>{
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  bouquet.style.transform = `translateX(-50%) translateY(${y}px) rotateX(${y}deg) rotateY(${x}deg)`;
});
document.addEventListener("deviceorientation",(e)=>{
  const x = e.gamma / 2;
  const y = e.beta / 2;
  bouquet.style.transform = `translateX(-50%) translateY(${y}px) rotateX(${y}deg) rotateY(${x}deg)`;
});
// ===== Overlay para autoplay de música =====
const overlay = document.getElementById("startOverlay");
const music = document.getElementById("music");

// Al primer clic o toque, inicia música y oculta overlay
overlay.addEventListener("click", () => {
    music.play().catch(e => console.log("No se pudo reproducir:", e));
    overlay.style.display = "none";
});
overlay.addEventListener("touchstart", () => {
    music.play().catch(e => console.log("No se pudo reproducir:", e));
    overlay.style.display = "none";
});
