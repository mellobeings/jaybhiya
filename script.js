const photos = [
  ["memory-01.jpg","A little Christmas magic"],
  ["memory-02.jpg","The squad, together"],
  ["memory-03.jpg","Golden-hour memories"],
  ["memory-04.jpg","Same moment, same chaos"],
  ["memory-05.jpg","A favourite little snapshot"],
  ["memory-06.jpg","Birthday-party energy"],
  ["memory-07.jpg","A whole different world"],
  ["memory-08.jpg","Adventures with the crew"],
  ["memory-09.jpg","More memories unlocked"],
  ["memory-10.jpg","One for the memory book"],
  ["memory-11.jpg","A moment worth keeping"],
  ["memory-12.jpg","The good old days"]
].filter(([file]) => {
  // Missing images are naturally skipped if fewer than twelve were uploaded.
  return true;
});

const gallery = document.getElementById("gallery");
photos.forEach(([file, caption], i) => {
  const card = document.createElement("button");
  card.className = "gallery-item";
  card.type = "button";
  card.innerHTML = `<span class="gallery-index">MEMORY ${String(i+1).padStart(2,"0")}</span><img src="images/${file}" alt="${caption}" loading="lazy"><div class="gallery-caption">${caption}</div>`;
  card.addEventListener("click", () => openPhoto(i));
  card.querySelector("img").addEventListener("error", () => card.remove());
  gallery.appendChild(card);
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
let currentPhoto = 0;
function openPhoto(index) {
  currentPhoto = index;
  const [file, caption] = photos[index];
  lightboxImage.src = `images/${file}`;
  lightboxCaption.textContent = caption;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden","false");
}
function changePhoto(step) {
  currentPhoto = (currentPhoto + step + photos.length) % photos.length;
  openPhoto(currentPhoto);
}
document.getElementById("lightboxClose").addEventListener("click", closePhoto);
document.getElementById("lightboxPrev").addEventListener("click", () => changePhoto(-1));
document.getElementById("lightboxNext").addEventListener("click", () => changePhoto(1));
lightbox.addEventListener("click", e => { if (e.target === lightbox) closePhoto(); });
function closePhoto(){lightbox.classList.remove("open");lightbox.setAttribute("aria-hidden","true");}
document.addEventListener("keydown", e => {
  if(e.key==="Escape") closePhoto();
  if(lightbox.classList.contains("open") && e.key==="ArrowRight") changePhoto(1);
  if(lightbox.classList.contains("open") && e.key==="ArrowLeft") changePhoto(-1);
});

const candles = [...document.querySelectorAll(".candle")];
const cakeHint = document.getElementById("cakeHint");
candles.forEach(candle => candle.addEventListener("click", () => {
  candle.classList.add("out");
  const remaining = candles.filter(c => !c.classList.contains("out")).length;
  cakeHint.textContent = remaining ? `${remaining} candle${remaining===1?"":"s"} left — keep going!` : "All candles out. Your wish is on its way! ✨";
  if (!remaining) celebrate();
}));
document.getElementById("wishBtn").addEventListener("click", () => {
  candles.forEach(c => c.classList.add("out"));
  cakeHint.textContent = "Wish made. Let the birthday magic begin! ✨";
  document.getElementById("wishResult").textContent = "May this year be your best one yet, Jay. ♡";
  celebrate();
});

function celebrate(){
  const layer = document.getElementById("confettiLayer");
  const colors = ["#e5bfff","#f7d7e8","#f6d58c","#b8d7ff","#d7f0d1"];
  for(let i=0;i<95;i++){
    const bit=document.createElement("i");
    bit.className="confetti";
    bit.style.left=Math.random()*100+"%";
    bit.style.background=colors[Math.floor(Math.random()*colors.length)];
    bit.style.animationDelay=Math.random()*1.2+"s";
    bit.style.animationDuration=(2.5+Math.random()*2)+"s";
    bit.style.transform=`rotate(${Math.random()*180}deg)`;
    layer.appendChild(bit);
    setTimeout(()=>bit.remove(),5200);
  }
}
document.getElementById("replayBtn").addEventListener("click", () => {
  window.scrollTo({top:0,behavior:"smooth"});
  candles.forEach(c => c.classList.remove("out"));
  cakeHint.textContent="Tap each candle to make your wish ✨";
  document.getElementById("wishResult").textContent="";
  celebrate();
});

// Optional soft ambient sound generated locally (no external music file needed).
let audioContext=null, oscillator=null, gainNode=null, soundOn=false;
const soundToggle=document.getElementById("soundToggle");
soundToggle.addEventListener("click", async () => {
  if(!audioContext){
    const AudioCtx=window.AudioContext||window.webkitAudioContext;
    if(!AudioCtx){document.getElementById("soundLabel").textContent="Not supported";return;}
    audioContext=new AudioCtx();
    gainNode=audioContext.createGain();
    gainNode.gain.value=0;
    gainNode.connect(audioContext.destination);
    oscillator=audioContext.createOscillator();
    oscillator.type="sine";
    oscillator.frequency.value=220;
    oscillator.connect(gainNode);
    oscillator.start();
  }
  if(audioContext.state==="suspended") await audioContext.resume();
  soundOn=!soundOn;
  gainNode.gain.setTargetAtTime(soundOn?0.025:0,audioContext.currentTime,0.3);
  document.getElementById("soundIcon").textContent=soundOn?"♫":"♪";
  document.getElementById("soundLabel").textContent=soundOn?"Sound on":"Sound off";
});