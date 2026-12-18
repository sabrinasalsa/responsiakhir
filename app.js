// State
let currentMode = "spin"; // "spin" | "cards"
let currentPaket = null;
let currentSlide = 0;
let soundEnabled = true;
let isSpinning = false;
let audioCtx = null;

// Elements
const viewMain = document.getElementById("view-main");
const viewPaket = document.getElementById("view-paket");

const btnModeSpin = document.getElementById("btn-mode-spin");
const btnModeCards = document.getElementById("btn-mode-cards");
const btnSound = document.getElementById("btn-sound");
const btnSpin = document.getElementById("btn-spin");

const modeBadge = document.getElementById("mode-badge");
const bannerTitle = document.getElementById("banner-title");
const bannerSub = document.getElementById("banner-sub");
const cardsGrid = document.getElementById("cards-grid");

const spinModal = document.getElementById("spin-modal");
const modalPaketTitle = document.getElementById("modal-paket-title");
const modalPaketSub = document.getElementById("modal-paket-sub");
const btnOpenPaket = document.getElementById("btn-open-paket");
const btnSpinAgain = document.getElementById("btn-spin-again");

const topbarActionsMain = document.getElementById("topbar-actions-main");
const topbarActionsPaket = document.getElementById("topbar-actions-paket");
const btnBackBottom = document.getElementById("btn-back-bottom");

const carouselViewport = document.getElementById("carousel-viewport");
const carouselTrack = document.getElementById("carousel-track");
const carouselDots = document.getElementById("carousel-dots");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");

// Sound helper (Web Audio API)
function playTone(freq, duration = 0.05, type = "sine", vol = 0.07) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (_) {}
}

function playWinSound() {
  if (!soundEnabled) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
    setTimeout(() => playTone(f, 0.18, "triangle", 0.1), idx * 90);
  });
}

// Render 11 Number Cards
function renderCardsGrid() {
  cardsGrid.innerHTML = "";
  PAKET_DATA.forEach((paket, idx) => {
    const card = document.createElement("div");
    card.className = `num-card ${currentMode === "spin" ? "disabled-click" : ""}`;
    card.dataset.index = idx;
    card.textContent = paket.id;
    card.addEventListener("click", () => {
      if (currentMode !== "cards" || isSpinning) return;
      playTone(540, 0.07, "triangle", 0.08);
      openPaketView(paket);
    });
    cardsGrid.appendChild(card);
  });
}

// Spin Acak (Card Spotlight Roulette)
function spinCards() {
  if (isSpinning) return;
  isSpinning = true;
  btnSpin.disabled = true;

  const cards = Array.from(cardsGrid.querySelectorAll(".num-card"));
  cards.forEach((c) => c.classList.remove("highlight"));

  const targetIdx = Math.floor(Math.random() * PAKET_DATA.length);
  const totalSteps = 22 + targetIdx; // ~2 full loops + land on target
  let step = 0;

  function nextStep() {
    cards.forEach((c) => c.classList.remove("highlight"));
    const activeIdx = step % PAKET_DATA.length;
    cards[activeIdx].classList.add("highlight");
    playTone(500 + activeIdx * 20, 0.035, "square", 0.04);

    if (step < totalSteps) {
      step++;
      // Ease out delay
      const progress = step / totalSteps;
      const delay = 55 + Math.pow(progress, 2.5) * 240;
      setTimeout(nextStep, delay);
    } else {
      isSpinning = false;
      btnSpin.disabled = false;
      const chosen = PAKET_DATA[targetIdx];
      playWinSound();
      setTimeout(() => showSpinModal(chosen), 300);
    }
  }

  nextStep();
}

function showSpinModal(paket) {
  currentPaket = paket;
  modalPaketTitle.textContent = paket.title;
  modalPaketSub.textContent = `${paket.subtitle} • 6 Soal`;
  spinModal.classList.remove("hidden");
}

function hideSpinModal() {
  spinModal.classList.add("hidden");
}

// Open Paket View (6-Card Carousel)
function openPaketView(paket) {
  currentPaket = paket;
  currentSlide = 0;

  carouselTrack.innerHTML = "";
  carouselDots.innerHTML = "";

  const pktCode = `PKT-${String(paket.id).padStart(2, "0")}`;
  const totalStr = String(paket.questions.length).padStart(2, "0");

  paket.questions.forEach((q, idx) => {
    const isCase = q.type.toLowerCase().includes("kasus");
    const soalNumStr = String(q.no).padStart(2, "0");
    const partText = isCase
      ? "Bagian 2 dari 2 • Studi Kasus"
      : "Bagian 1 dari 2 • Pemahaman Konsep";

    const slide = document.createElement("div");
    slide.className = "question-slide";
    slide.innerHTML = `
      <div class="question-card">
        <div class="q-meta-row">
          <span class="q-soal-code">SOAL ${soalNumStr} / ${totalStr}</span>
          <span class="q-type-pill ${isCase ? "case" : ""}">${isCase ? "Studi Kasus" : "Soal Teori"}</span>
        </div>

        <div class="q-main-text">${escapeHtml(q.question)}</div>

        <div>
          <button class="secondary-btn toggle-answer-btn" data-idx="${idx}" style="margin-bottom: 0.75rem;">
            👁️ Lihat Pembahasan
          </button>
          <div class="q-answer-box" id="answer-box-${idx}">
            <div class="q-answer-label">Pembahasan / Jawaban</div>
            <div class="q-answer-text">${escapeHtml(q.answer)}</div>
          </div>

          <div class="q-footer-row">
            <span>${partText}</span>
            <span class="q-pkt-code">${pktCode}</span>
          </div>
        </div>
      </div>
    `;
    carouselTrack.appendChild(slide);

    const dot = document.createElement("button");
    dot.className = `dot-btn ${isCase ? "case-pill" : ""} ${idx === 0 ? "active" : ""}`;
    dot.textContent = isCase ? `6. Studi Kasus` : `${q.no}. Teori`;
    dot.addEventListener("click", () => goToSlide(idx));
    carouselDots.appendChild(dot);
  });

  carouselTrack.querySelectorAll(".toggle-answer-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = btn.getAttribute("data-idx");
      const box = document.getElementById(`answer-box-${idx}`);
      const isOpen = box.classList.toggle("open");
      btn.textContent = isOpen ? "🙈 Sembunyikan Pembahasan" : "👁️ Lihat Pembahasan";
    });
  });

  updateCarousel();
  topbarActionsMain.classList.add("hidden");
  topbarActionsPaket.classList.remove("hidden");
  viewMain.classList.remove("active");
  viewPaket.classList.add("active");
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function goToSlide(index) {
  if (!currentPaket) return;
  const max = currentPaket.questions.length - 1;
  currentSlide = Math.max(0, Math.min(index, max));
  updateCarousel();
}

function updateCarousel() {
  carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  const total = currentPaket.questions.length;
  btnPrev.disabled = currentSlide === 0;
  btnNext.disabled = currentSlide === total - 1;

  carouselDots.querySelectorAll(".dot-btn").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === currentSlide);
  });
}

// Mode Switching
function setMode(mode) {
  if (isSpinning) return;
  currentMode = mode;
  btnModeSpin.classList.toggle("active", mode === "spin");
  btnModeCards.classList.toggle("active", mode === "cards");
  btnModeSpin.setAttribute("aria-selected", mode === "spin");
  btnModeCards.setAttribute("aria-selected", mode === "cards");

  if (mode === "spin") {
    modeBadge.textContent = "Mode Spin Acak";
    bannerTitle.textContent = "Tekan tombol putar untuk mengundi 1 dari 11 paket praktikum";
    btnSpin.style.display = "inline-block";
  } else {
    modeBadge.textContent = "Mode Pilih Sendiri";
    bannerTitle.textContent = "Klik salah satu kartu (1–11) di bawah untuk memilih paket praktikum";
    btnSpin.style.display = "none";
  }

  viewPaket.classList.remove("active");
  viewMain.classList.add("active");
  renderCardsGrid();
}

// Touch / Mouse Swipe for Carousel
let startX = 0;
let isDragging = false;

carouselViewport.addEventListener("pointerdown", (e) => {
  if (e.target.closest("button")) return;
  startX = e.clientX;
  isDragging = true;
});

carouselViewport.addEventListener("pointerup", (e) => {
  if (!isDragging) return;
  isDragging = false;
  const diff = e.clientX - startX;
  if (diff < -50) goToSlide(currentSlide + 1);
  else if (diff > 50) goToSlide(currentSlide - 1);
});

carouselViewport.addEventListener("pointercancel", () => {
  isDragging = false;
});

// Keyboard navigation
document.addEventListener("keydown", (e) => {
  if (!viewPaket.classList.contains("active")) return;
  if (e.key === "ArrowRight") goToSlide(currentSlide + 1);
  if (e.key === "ArrowLeft") goToSlide(currentSlide - 1);
});

// Event Listeners
btnModeSpin.addEventListener("click", () => setMode("spin"));
btnModeCards.addEventListener("click", () => setMode("cards"));

btnSound.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  btnSound.textContent = soundEnabled ? "🔊" : "🔇";
});

btnSpin.addEventListener("click", spinCards);

btnOpenPaket.addEventListener("click", () => {
  hideSpinModal();
  if (currentPaket) openPaketView(currentPaket);
});

btnSpinAgain.addEventListener("click", () => {
  hideSpinModal();
  spinCards();
});

function goBackToMain() {
  topbarActionsPaket.classList.add("hidden");
  topbarActionsMain.classList.remove("hidden");
  viewPaket.classList.remove("active");
  viewMain.classList.add("active");
}

document.getElementById("btn-back").addEventListener("click", goBackToMain);
btnBackBottom.addEventListener("click", goBackToMain);

btnPrev.addEventListener("click", () => goToSlide(currentSlide - 1));
btnNext.addEventListener("click", () => goToSlide(currentSlide + 1));

// Init
renderCardsGrid();
