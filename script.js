let points = 0;
let i = 0;
let r = 0;

const text = "13th Monthsary 💜";

// 💖 REASONS
const reasons = [
  "You make me smile without trying",
  "You are my safe place",
  "You understand me even in silence",
  "You stay even when I'm difficult",
  "You make everything feel better",
  "You are my favorite person",
  "You love me in a calm way",
  "You feel like home",
  "You never give up on me",
  "You are real and genuine"
];

// 🎡 SPIN WHEEL
const prizes = [
  "💜 Kiss",
  "💙 Hug",
  "💜 Sweet message",
  "💙 Movie date",
  "💜 Random love note",
  "💙 Try again",
  "💜 Forever us"
];


// 🔐 FIXED UNLOCK (SAFE FOR GITHUB PAGES)
function unlock() {
  const pass = document.getElementById("passwordInput").value.trim();

  document.getElementById("hint").innerText = "CS";

  if (pass === "Babi") {

    const overlay = document.createElement("div");

    overlay.style.position = "fixed";
    overlay.style.top = "0";
    overlay.style.left = "0";
    overlay.style.width = "100%";
    overlay.style.height = "100%";
    overlay.style.background = "linear-gradient(135deg,#4b0082,#1e90ff,#8a2be2)";
    overlay.style.display = "flex";
    overlay.style.flexDirection = "column";
    overlay.style.justifyContent = "center";
    overlay.style.alignItems = "center";
    overlay.style.color = "white";
    overlay.style.fontSize = "22px";
    overlay.style.zIndex = "9999";

    overlay.innerHTML = "💜 Unlocking 13th Monthsary...";

    document.body.appendChild(overlay);

    setTimeout(() => {
      overlay.innerHTML = "💖 Welcome Babi...";
    }, 1500);

    setTimeout(() => {
      overlay.remove();
      document.getElementById("gameArea").classList.remove("hidden");
      showSection("mainSec");
      typeText();
    }, 3000);

  } else {
    document.getElementById("unlockMsg").innerText = "Wrong 💔";
  }
}


// ✨ TYPE TEXT
function typeText() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text[i++];
    setTimeout(typeText, 60);
  }
}


// 📂 SWITCH SECTIONS
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}


// 💖 REASONS
function showReason() {
  document.getElementById("reasonBox").innerText =
    reasons[r++ % reasons.length];
}


// 🎡 SPIN WHEEL
function spinWheel() {
  let idx = Math.floor(Math.random() * prizes.length);
  document.getElementById("wheel").style.transform =
    "rotate(" + (1440 + idx * 60) + "deg)";

  setTimeout(() => {
    document.getElementById("wheelResult").innerText = prizes[idx];
  }, 3000);
}


// 💬 CHAT
function chat() {
  let msgs = ["Hi", "I miss you", "Take care", "Babi 💜"];
  document.getElementById("chatBox").innerText =
    msgs[Math.floor(Math.random() * msgs.length)];
}


// 🏆 POINTS
function addPoint() {
  points++;
  document.getElementById("points").innerText = points + " 💜";
}


// 💞 HEARTS
function heart() {
  let h = document.createElement("div");
  h.innerHTML = "💜";
  h.style.position = "fixed";
  h.style.left = Math.random() * 100 + "vw";
  h.style.bottom = "0";
  h.style.fontSize = "20px";
  h.style.animation = "float 4s linear";
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 4000);
}

setInterval(heart, 300);


// 💞 RELATIONSHIP TIMER
function rel() {
  let start = new Date("2025-03-28");
  let now = new Date();
  let d = Math.floor((now - start) / 86400000);
  document.getElementById("relTimer").innerText =
    d + " days together 💜";
}

setInterval(rel, 1000);
rel();


// ⏳ COUNTDOWN
function countdown() {
  let t = new Date("2026-05-13") - new Date();
  let m = Math.floor(t / 60000);
  document.getElementById("countdown").innerText =
    m + " mins left";
}

setInterval(countdown, 1000);
countdown();
