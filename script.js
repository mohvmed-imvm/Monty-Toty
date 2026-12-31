// ==========================================
// غيّر بيانات كل أوردر من هنا بس
// ==========================================
const CONFIG = {
  password: "206208",
  lockTitle: "Hi Montyyyy",
  recipient: "Montyyyy",
  sender: "Totyyy",
  letterTitle: "To My Honey",
  date: "January 1, 2027",
  year: "2027",
  // العداد التنازلي. لو عايز الهدية متتفتحش غير لما يخلص خليها true
  countdownTo: "2027-01-01T00:00:00",
  lockUntilCountdown: false,
  song: "assets/christmas.mp3",
  // أول 6 صور بتظهر على الشجرة، وكلهم بيظهروا في المعرض
  photos: [
    "assets/photo1.jpg",
    "assets/photo2.jpg",
    "assets/photo3.jpg",
    "assets/photo4.jpg",
    "assets/photo5.jpg",
  ],
  message: `
احم احم كالعاده فى المواقف إلى زى دى بكون مش عارفه اقول ايه او اعبر ازاى😂❤️ الايام بتجرى بينا و عدينا سنه كمان سوا بحلوها ومرها و الحمد لله بقينا اقرب و اقرب❤️ سنين عدت وانت محليها وان شاء الله لسه سنين كتير اوى جايه واحنا فى ضهر بعض و سند لبعض ودايما اقرب اتنين لبعض❤️ كل سنه وانت حبيبى وكل سنه واحنا سند بعض و كل سنه واحنا جمب بعض وكل سنه وانت حياتى كلها❤️ مش هقول stay with me السنه دى بس لا هقول stay with me forever ♾️❤️❤️`,
};

// ==========================================
// الكود (مش محتاج تلمسه)
// ==========================================
const $ = (id) => document.getElementById(id);
const make = (tag, className, parent) => {
  const el = document.createElement(tag);
  el.className = className;
  parent.appendChild(el);
  return el;
};

document.querySelectorAll("[data-text]").forEach((el) => {
  el.textContent = CONFIG[el.dataset.text];
});

// التلج
for (let i = 0; i < 65; i++) {
  const s = make("span", "snowflake", $("snow")).style;
  const size = 2 + Math.random() * 5 + "px";
  s.left = Math.random() * 100 + "%";
  s.animationDuration = 7 + Math.random() * 15 + "s";
  s.animationDelay = Math.random() * 15 + "s";
  s.width = s.height = size;
  s.opacity = 0.25 + Math.random() * 0.65;
}

// النجوم
const sparkle = `<svg class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" /> </svg>`;
for (let i = 0; i < 18; i++) {
  $("stars").insertAdjacentHTML("beforeend", sparkle);
  const star = $("stars").lastElementChild;
  star.classList.add("floating-star");
  star.setAttribute("width", 10 + (i % 4) * 5);
  star.setAttribute("height", 10 + (i % 4) * 5);
  star.style.left = ((i * 37 + 7) % 100) + "%";
  star.style.top = ((i * 53 + 11) % 100) + "%";
  star.style.animationDelay = i * 0.4 + "s";
  star.style.animationDuration = 3 + (i % 4) + "s";
}

// الأغنية
const song = $("song");
song.volume = 0.35;
let playing = false;
const icons = { on: `<svg class="lucide lucide-volume-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" /> <path d="M16 9a5 5 0 0 1 0 6" /> <path d="M19.364 18.364a9 9 0 0 0 0-12.728" /> </svg>`, off: `<svg class="lucide lucide-volume-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z" /> <path d="m16.5 14.5 5-5" /> <path d="m16.5 9.5 5 5" /> </svg>` };
function showMusic(on) {
  playing = on;
  $("music").innerHTML = (on ? icons.on : icons.off) + `<span>Music ${on ? "On" : "Off"}</span>`;
}
showMusic(false);
const playSong = () => song.play().then(() => showMusic(true)).catch(() => showMusic(false));
$("music").onclick = () => {
  if (playing) { song.pause(); showMusic(false); } else playSong();
};

// الصور
function openPhoto(src) {
  $("photoModal").querySelector("img").src = src;
  $("photoModal").hidden = false;
}
$("photoModal").onclick = (e) => {
  if (e.target.tagName !== "IMG") $("photoModal").hidden = true;
};

// الصور بتتحمل بعد الباسورد، عشان الموقع يفتح بسرعة
function loadPhotos() {
  const spots = ["one", "two", "three", "four", "five", "six"];
  CONFIG.photos.forEach((src, i) => {
    if (i < spots.length) {
      const b = make("button", "tree-photo photo-" + spots[i], $("tree"));
      b.type = "button";
      b.setAttribute("aria-label", "Open Christmas photo " + (i + 1));
      b.innerHTML = `<img alt="Memory ${i + 1}" decoding="async"><span class="photo-shine"></span>`;
      b.querySelector("img").src = src;
      b.onclick = () => openPhoto(src);
    }
    const card = make("button", "memory-card", $("gallery"));
    card.type = "button";
    card.innerHTML = `<img alt="Memory ${i + 1}" loading="lazy" decoding="async"><span>Memory #${i + 1}</span>`;
    card.querySelector("img").src = src;
    card.onclick = () => openPhoto(src);
  });
}

// الباسورد
const input = $("christmas-password");
input.oninput = () => ($("wrong").hidden = true);
$("form").onsubmit = (e) => {
  e.preventDefault();
  if (input.value.trim() !== CONFIG.password) {
    $("wrong").hidden = false;
    input.value = "";
    return;
  }
  input.blur();
  $("lock").hidden = true;
  $("giftScreen").hidden = false;
  window.scrollTo(0, 0);
  song.src = CONFIG.song;
  loadPhotos();
};

// الهدية
$("gift").onclick = () => {
  if (CONFIG.lockUntilCountdown && Date.now() < new Date(CONFIG.countdownTo)) return;
  $("giftScreen").hidden = true;
  $("experience").hidden = false;
  $("music").hidden = false;
  $("app").classList.add("is-opened");
  window.scrollTo(0, 0);
  playSong();
};

$("discover").onclick = () => $("christmas-tree-section").scrollIntoView({ behavior: "smooth" });

$("memories").onclick = () => {
  const show = $("gallery").hidden;
  $("gallery").hidden = !show;
  $("memories").querySelector("span").textContent = show ? "اقفلها تاني" : "شوف صورنا";
};

// الجواب
let delay = 0;
CONFIG.message.split("\n").forEach((line) => {
  const p = make("p", "letter-line", $("message"));
  if (!line) return (p.textContent = "\u00A0");
  line.split(" ").forEach((word) => {
    const w = make("span", "word", p);
    w.textContent = word;
    w.style.animationDelay = delay + "s";
    delay += 0.1; // سرعة الكتابة
    p.append(" ");
  });
});
const envelope = $("envelope");
envelope.onclick = () => {
  if (envelope.classList.contains("letter-animating")) return;
  envelope.classList.add("letter-animating");
  setTimeout(() => {
    $("reveal").hidden = false;
    $("message").hidden = true;
    $("letter").hidden = false;
    envelope.classList.remove("letter-animating");
  }, 1000);
};
$("reveal").onclick = () => {
  $("reveal").hidden = true;
  $("message").hidden = false;
};
$("letter").onclick = (e) => {
  if (e.target === $("letter") || e.target.closest(".letter-close")) $("letter").hidden = true;
};

// العداد التنازلي
function tick() {
  const left = new Date(CONFIG.countdownTo) - Date.now();
  if (left <= 0) return ($("countdown").textContent = "🎉 Happy New Year 🎉");
  const parts = { Days: left / 864e5, Hours: (left / 36e5) % 24, Mins: (left / 6e4) % 60, Secs: (left / 1e3) % 60 };
  $("countdown").innerHTML = Object.entries(parts)
    .map(([name, v]) => `<div><b>${String(Math.floor(v)).padStart(2, "0")}</b><small>${name}</small></div>`).join("");
}
tick();
setInterval(tick, 1000);

// الشجرة: فروع طبيعية وتلج ولمبات
(function () {
  const tiers = [[20, 160, 100], [95, 265, 137], [180, 365, 167], [265, 455, 192]];
  const colors = ["#ffd45c", "#ff6b81", "#7fd4ff", "#fff3c4"];
  let out = "";
  tiers.map((t, i) => [t, i]).reverse().forEach(([[top, bottom, w], i]) => {
    let edge = `M${185 - w} ${bottom}`;
    const n = 7, step = (w * 2) / n;
    for (let k = 0; k < n; k++) edge += `q${step / 2} ${k % 2 ? 18 : 26} ${step} 0`;
    out += `<path d="${edge}Q${185 + w * 0.35} ${top + 80} 185 ${top}Q${185 - w * 0.35} ${top + 80} ${185 - w} ${bottom}Z" fill="${["#2c8a5b", "#237a50", "#1c6b46", "#175c3d"][i]}"/>`;
    for (let k = 0; k < 70; k++) {
      const r = 0.2 + Math.random() * 0.8, x = 185 + (Math.random() * 2 - 1) * w * r * 0.85, y = top + (bottom - top) * r;
      out += `<path d="M${x} ${y}l${x < 185 ? -8 : 8} 7" stroke="#6fbf8c" stroke-width="1.5" opacity=".45"/>`;
    }
    out += `<path d="${edge}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="22 13" opacity=".95"/>`;
    // تلج متراكم على جناب كل دور
    [-1, 1].forEach((side) => {
      for (let k = 2; k < 9; k++) {
        const r = k / 9, x = 185 + side * w * r * r * 0.35 + side * w * r * 0.6, y = top + (bottom - top) * r;
        out += `<ellipse cx="${x}" cy="${y}" rx="${7 + r * 12}" ry="${3 + r * 3}" fill="#fff" transform="rotate(${side * 38} ${x} ${y})"/>`;
      }
    });
    for (let k = 0; k < 14; k++) {
      const r = 0.3 + Math.random() * 0.65;
      out += `<ellipse cx="${185 + (Math.random() * 2 - 1) * w * r * 0.6}" cy="${top + (bottom - top) * r}" rx="${5 + Math.random() * 9}" ry="3.5" fill="#fff" opacity=".85"/>`;
    }
    for (let k = 0; k < 9; k++) {
      const x = 185 - w * 0.8 + k * w * 0.2, y = bottom - 14 - Math.sin((k / 8) * Math.PI) * -12;
      out += `<circle class="bulb" cx="${x}" cy="${y}" r="4.5" fill="${colors[(k + i) % 4]}" style="color:${colors[(k + i) % 4]};animation-delay:${Math.random() * 2}s"/>`;
    }
  });
  out += `<path d="M185 16Q200 38 214 66Q204 62 200 74Q193 60 186 70Q178 60 170 76Q166 62 156 66Q170 38 185 16Z" fill="#fff"/>`;
  $("tree").insertAdjacentHTML("afterbegin", `<svg class="real-tree" viewBox="0 0 370 490">${out}</svg>`);
})();
