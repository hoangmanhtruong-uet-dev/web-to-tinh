const canvas = document.querySelector("#sky");
const ctx = canvas.getContext("2d");
const yesBtn = document.querySelector("#yesBtn");
const noBtn = document.querySelector("#noBtn");
const pleadNote = document.querySelector("#pleadNote");
const modal = document.querySelector("#loveModal");
const closeBtn = document.querySelector("#closeBtn");
const celebrateBtn = document.querySelector("#celebrateBtn");

let width = 0;
let height = 0;
let particles = [];
let refuseCount = 0;
const pleadLines = [
  "Ơ kìa, nghĩ lại xíu đi mà, tớ thích cậu nhiều lắm đó.",
  "Đừng từ chối vội nha, cho tớ thêm một cơ hội bé xíu thôi.",
  "Cậu bấm đồng ý đi, tớ hứa sẽ ngoan và thương cậu thật nhiều.",
  "Không được buồn tớ nha, tim tớ đang đợi câu trả lời của cậu.",
  "Nếu cậu đồng ý, hôm nay sẽ là ngày dễ thương nhất của tớ.",
  "Năn nỉ luôn á, làm người yêu tớ nha, nha, nha!"
];

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  makeParticles();
}

function makeParticles() {
  const count = Math.min(90, Math.floor((width * height) / 12000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 1.4 + Math.random() * 3.8,
    speed: 0.25 + Math.random() * 0.8,
    drift: -0.35 + Math.random() * 0.7,
    alpha: 0.24 + Math.random() * 0.5,
    heart: Math.random() > 0.72
  }));
}

function drawHeart(x, y, size, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 18, size / 18);
  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(-12, -4, -8, -15, 0, -8);
  ctx.bezierCurveTo(8, -15, 12, -4, 0, 6);
  ctx.fillStyle = `rgba(231, 53, 111, ${alpha})`;
  ctx.fill();
  ctx.restore();
}

function animateSky() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += particle.drift;

    if (particle.y < -20) {
      particle.y = height + 20;
      particle.x = Math.random() * width;
    }

    if (particle.x < -20) particle.x = width + 20;
    if (particle.x > width + 20) particle.x = -20;

    if (particle.heart) {
      drawHeart(particle.x, particle.y, particle.size * 4.2, particle.alpha);
      return;
    }

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${particle.alpha})`;
    ctx.fill();
  });

  requestAnimationFrame(animateSky);
}

function burstHearts(originX = window.innerWidth / 2, originY = window.innerHeight / 2) {
  for (let index = 0; index < 34; index += 1) {
    const heart = document.createElement("span");
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 180;

    heart.className = "burst-heart";
    heart.textContent = "♥";
    heart.style.setProperty("--x", `${originX}px`);
    heart.style.setProperty("--y", `${originY}px`);
    heart.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    heart.style.setProperty("--dy", `${Math.sin(angle) * distance - 90}px`);
    heart.style.setProperty("--size", `${18 + Math.random() * 30}px`);
    document.body.appendChild(heart);
    window.setTimeout(() => heart.remove(), 1200);
  }
}

function sayYes(event) {
  modal.hidden = false;
  const rect = event.currentTarget.getBoundingClientRect();
  burstHearts(rect.left + rect.width / 2, rect.top + rect.height / 2);
}

function pleadForYes() {
  const line = pleadLines[refuseCount % pleadLines.length];
  const nextCount = refuseCount + 1;
  const yesScale = Math.min(2.35, 1 + nextCount * 0.18);
  const noScale = Math.max(0.08, 1 - nextCount * 0.16);

  pleadNote.textContent = line;
  pleadNote.classList.add("is-visible", "bump");
  noBtn.classList.add("is-sad");
  yesBtn.style.setProperty("--button-scale", yesScale);
  noBtn.style.setProperty("--button-scale", noScale);
  yesBtn.querySelector("span").textContent = nextCount >= 4 ? "Đồng ý nha" : "Đồng ý";
  noBtn.querySelector("span").textContent = nextCount >= 3 ? "Nhỏ xíu rồi nè" : "Từ chối";

  if (nextCount >= 6) {
    noBtn.classList.add("is-gone");
    pleadNote.textContent = "Hết đường từ chối rồi nha, bấm đồng ý với tớ đi mà.";
  }

  window.setTimeout(() => pleadNote.classList.remove("bump"), 380);
  window.setTimeout(() => noBtn.classList.remove("is-sad"), 300);
  burstHearts(window.innerWidth / 2, window.innerHeight * 0.52);
  refuseCount = nextCount;
}

yesBtn.addEventListener("click", sayYes);
celebrateBtn.addEventListener("click", () => burstHearts());
closeBtn.addEventListener("click", () => {
  modal.hidden = true;
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.hidden = true;
  }
});

noBtn.addEventListener("click", pleadForYes);

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateSky();
