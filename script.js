const steps = [...document.querySelectorAll(".step")];
const nextButtons = document.querySelectorAll("[data-next]");
const restartButton = document.querySelector("[data-restart]");
const stepNow = document.getElementById("stepNow");
const cursorGlow = document.querySelector(".cursor-glow");
const petals = document.querySelector(".petals");
const loveConfetti = document.querySelector(".love-confetti");
const music = document.getElementById("music");
const musicToggle = document.querySelector("[data-music-toggle]");
const musicStatus = document.querySelector("[data-music-status]");
let currentStep = 0;

function showStep(index) {
  currentStep = Math.max(0, Math.min(index, steps.length - 1));
  steps.forEach((step, stepIndex) => step.classList.toggle("active", stepIndex === currentStep));
  stepNow.textContent = currentStep + 1;
}

nextButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (button.classList.contains("locked")) return;
    showStep(currentStep + 1);
  });
});

restartButton.addEventListener("click", () => showStep(0));

document.addEventListener("mousemove", (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

for (let i = 0; i < 28; i += 1) {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.animationDuration = `${8 + Math.random() * 8}s`;
  petal.style.animationDelay = `${Math.random() * 8}s`;
  petal.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
  petals.appendChild(petal);
}

setTimeout(() => {
  const loadingButton = document.querySelector(".loading .primary");
  if (loadingButton) loadingButton.classList.remove("hidden");
}, 2600);

music.addEventListener("error", () => {
  musicToggle.classList.add("missing");
  musicStatus.textContent = "Upload dulu assets/lagu.mp3";
  musicToggle.setAttribute("aria-label", "File lagu belum ada");
});

musicToggle.addEventListener("click", async () => {
  if (musicToggle.classList.contains("missing")) return;
  if (music.paused) {
    await music.play();
    musicToggle.classList.add("playing");
    musicToggle.textContent = "Ⅱ";
    musicStatus.textContent = "Lagi muter nih";
    musicToggle.setAttribute("aria-label", "Jeda lagu");
    return;
  }
  music.pause();
  musicToggle.classList.remove("playing");
  musicToggle.textContent = "♪";
  musicStatus.textContent = "Lagu bucin ready";
  musicToggle.setAttribute("aria-label", "Putar lagu");
});

const choiceResult = document.querySelector(".choice-result");
const choiceCopy = {
  manis: "Manis mode aktif. Gula kalah, kamu menang telak.",
  lucu: "Receh mode aktif. Kita random, tapi kok ya gemes sendiri.",
  deep: "Baper mode aktif. Siapkan tisu, atau minimal pura-pura kuat."
};

document.querySelectorAll("[data-choice]").forEach((button) => {
  button.addEventListener("click", () => {
    choiceResult.textContent = choiceCopy[button.dataset.choice];
  });
});

const gameField = document.querySelector(".game-field");
const scoreText = document.getElementById("score");
const gameNext = document.querySelector(".game .primary");
const gameLine = document.querySelector(".game-line");
const gameLines = [
  "Lumayan, hatinya mulai luluh.",
  "Awas, makin dekat makin baper.",
  "Hati ini sponsored by kamu.",
  "Dikit lagi, jangan kasih kendor.",
  "Ini bukan game, ini latihan sayang."
];
let score = 0;

function spawnHeart() {
  if (score >= 13) return;
  const heart = document.createElement("button");
  heart.className = "game-heart";
  heart.type = "button";
  heart.textContent = "♡";
  heart.style.left = `${Math.random() * 86}%`;
  heart.style.top = `${Math.random() * 78}%`;
  heart.addEventListener("click", () => {
    score += 1;
    scoreText.textContent = score;
    gameLine.textContent = gameLines[score % gameLines.length];
    heart.remove();
    if (score >= 13) {
      gameNext.classList.remove("locked");
      gameNext.textContent = "Buka memori, baper sudah legal";
      gameLine.textContent = "13 hati terkumpul. Resmi boleh senyum-senyum sendiri.";
      return;
    }
    spawnHeart();
  });
  gameField.appendChild(heart);
}

for (let i = 0; i < 5; i += 1) spawnHeart();

const photoList = [
  "assets/foto/1.jpg",
  "assets/foto/2.jpg",
  "assets/foto/3.jpg",
  "assets/foto/4.jpg",
  "assets/foto/5.jpg",
  "assets/foto/6.jpg",
  "assets/foto/7.jpg",
  "assets/foto/8.jpg"
];
const photoCaptions = [
  "Foto ini kelihatan biasa, tapi efek kangennya tidak biasa.",
  "Momen kecil, rasa besarnya kelewatan.",
  "Ini bukti kalau bahagia kadang cuma butuh kita berdua.",
  "Senangnya sederhana, nempelnya lama.",
  "Kalau memori bisa ngomong, ini pasti bilang : ulang dong.",
  "Foto ini punya aura : jangan lupa senyum.",
  "Random day, special karena ada kamu.",
  "Kenangan ini resmi masuk folder favorit hati."
];
const slide = document.getElementById("slide");
const slideLabel = document.getElementById("slideLabel");
const emptyGallery = document.querySelector(".empty-gallery");
const galleryThumbs = document.getElementById("galleryThumbs");
const photoCaption = document.getElementById("photoCaption");
let slideIndex = 0;
let availablePhotos = [];

function checkImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(src);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

async function initGallery() {
  const checked = await Promise.all(photoList.map(checkImage));
  availablePhotos = checked.filter(Boolean);
  renderThumbs();
  renderSlide();
}

function renderThumbs() {
  galleryThumbs.innerHTML = "";
  availablePhotos.forEach((src, index) => {
    const button = document.createElement("button");
    const image = document.createElement("img");
    button.type = "button";
    button.className = "gallery-thumb";
    button.setAttribute("aria-label", `Buka foto ${index + 1}`);
    image.src = src;
    image.alt = `Foto kenangan ${index + 1}`;
    button.appendChild(image);
    button.addEventListener("click", () => {
      slideIndex = index;
      renderSlide();
    });
    galleryThumbs.appendChild(button);
  });
}

function renderSlide() {
  if (!availablePhotos.length) {
    slide.style.display = "none";
    emptyGallery.style.display = "block";
    galleryThumbs.style.display = "none";
    photoCaption.textContent = "Caption foto akan muncul setelah foto diupload.";
    slideLabel.textContent = "0 / 0";
    return;
  }
  slide.src = availablePhotos[slideIndex];
  slide.style.display = "block";
  galleryThumbs.style.display = "grid";
  emptyGallery.style.display = "none";
  photoCaption.textContent = photoCaptions[slideIndex] || "Foto ini lucu, manis, dan agak bikin senyum sendiri.";
  slideLabel.textContent = `${slideIndex + 1} / ${availablePhotos.length}`;
  document.querySelectorAll(".gallery-thumb").forEach((thumb, index) => {
    thumb.classList.toggle("active", index === slideIndex);
  });
}

document.querySelector("[data-prev]").addEventListener("click", () => {
  if (!availablePhotos.length) return;
  slideIndex = (slideIndex - 1 + availablePhotos.length) % availablePhotos.length;
  renderSlide();
});

document.querySelector("[data-next-photo]").addEventListener("click", () => {
  if (!availablePhotos.length) return;
  slideIndex = (slideIndex + 1) % availablePhotos.length;
  renderSlide();
});

setInterval(() => {
  if (!availablePhotos.length || currentStep !== 9) return;
  slideIndex = (slideIndex + 1) % availablePhotos.length;
  renderSlide();
}, 3200);

function burstLoveConfetti() {
  loveConfetti.innerHTML = "";
  for (let i = 0; i < 42; i += 1) {
    const heart = document.createElement("span");
    heart.textContent = i % 3 === 0 ? "♥" : "♡";
    heart.style.left = `${8 + Math.random() * 84}%`;
    heart.style.animationDelay = `${Math.random() * 0.35}s`;
    heart.style.setProperty("--float", `${-80 + Math.random() * 160}px`);
    heart.style.setProperty("--spin", `${-35 + Math.random() * 70}deg`);
    loveConfetti.appendChild(heart);
  }
  setTimeout(() => {
    loveConfetti.innerHTML = "";
  }, 2600);
}

document.querySelector("[data-open-letter]").addEventListener("click", () => {
  document.querySelector(".letter-paper").classList.add("open");
  burstLoveConfetti();
});

initGallery();
showStep(0);
