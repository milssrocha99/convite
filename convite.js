/* ==========================================
   PINK VERSE — SCRIPT PRINCIPAL
   Milena Rocha | Spider-Girl
========================================== */


/* ==========================================
   ELEMENTOS PRINCIPAIS
========================================== */

const cover = document.getElementById("cover");
const story = document.getElementById("story");
const sequence = document.getElementById("finalSequence");
const invitationScreen = document.getElementById("invitation");

const startButton = document.getElementById("startButton");
const continueButton = document.getElementById("continueButton");

const sceneImage = document.getElementById("sceneImage");
const pageTurnSheet = document.getElementById("pageTurnSheet");
const turningPageImage = document.getElementById("turningPageImage");

const progressBar = document.getElementById("progressBar");
const music = document.getElementById("backgroundMusic");

/* ==========================================
   PERSONAGENS E SEQUÊNCIA FINAL
========================================== */

const milena1 = document.getElementById("milena1");
const milena2 = document.getElementById("milena2");
const milena3 = document.getElementById("milena3");

const balloon = document.getElementById("secretBalloon");
const fallingInvite = document.getElementById("fallingInvite");

const impatientMilena = document.getElementById("impatientMilena");
const missionConfirmLink = document.querySelector(".mission-confirm-button");

let impatientMilenaTimer = null;
let presenceConfirmedInTime = false;

const IMPATIENT_DELAY = 10 * 1000;



/* ==========================================
   CENAS DA HISTÓRIA
========================================== */

const scenes = [
  { image: "assets/cena1.png", duration: 2800 },
  { image: "assets/cena2.png", duration: 1200 },
  { image: "assets/cena3.png", duration: 1200 },
  { image: "assets/cena4.png", duration: 2000 },
  { image: "assets/cena5.png", duration: 4000 }
];

/* ==========================================
   CONFIGURAÇÕES
========================================== */

const TURN_DURATION = 750;

let currentScene = 0;
let sceneTimer = null;

let storyStarted = false;
let pageTurning = false;
let finishStarted = false;
let progressAnimation = null;


/* ==========================================
   FUNÇÃO DE ESPERA
========================================== */

const wait = (ms) =>
  new Promise(resolve => setTimeout(resolve, ms));


/* ==========================================
   TROCA DE TELAS
========================================== */

function showScreen(screen) {

  if (!screen) {
    console.error("Tela não encontrada.");
    return;
  }

  document.querySelectorAll(".screen").forEach(section => {
    section.classList.remove("active");
  });

  screen.classList.add("active");

}


/* ==========================================
   PRÉ-CARREGAMENTO DAS IMAGENS
========================================== */

function preloadImages() {

  const images = [
    ...scenes.map(scene => scene.image),
    "assets/dobra.png",
    "assets/milena1.png",
    "assets/milena2.png",
    "assets/milena3.png",
    "assets/balao1.png",
    "assets/capa.png"
  ];

  images.forEach(src => {

    const img = new Image();
    img.src = src;

  });

}

preloadImages();


/* ==========================================
   INICIAR HISTÓRIA
========================================== */

if (startButton) {
  startButton.addEventListener("click", startStory);
}

function startStory() {

  if (storyStarted) return;

  storyStarted = true;
  currentScene = 0;

  if (music) {

    music.volume = 0.8;
    music.currentTime = 0;

    music.play().catch(error => {
      console.warn("Não foi possível iniciar a música:", error);
    });

  }

  showScreen(story);

  loadScene();

}


/* ==========================================
   CARREGAR CENA
========================================== */

function loadScene() {

  clearTimeout(sceneTimer);

  pageTurning = false;

  pageTurnSheet.classList.remove("turning");
  pageTurnSheet.style.opacity = "0";

  sceneImage.src = scenes[currentScene].image;

  startSceneTimer();

}


/* ==========================================
   TEMPORIZADOR E BARRA DE PROGRESSO
========================================== */

function startSceneTimer() {

  const duration = scenes[currentScene].duration;

  if (progressAnimation) {
    progressAnimation.cancel();
  }

  progressBar.style.width = "0%";

  progressAnimation = progressBar.animate(
    [
      { width: "0%" },
      { width: "100%" }
    ],
    {
      duration: duration,
      easing: "linear",
      fill: "forwards"
    }
  );

  clearTimeout(sceneTimer);
  sceneTimer = setTimeout(nextScene, duration);

}


/* ==========================================
   VIRADA DE PÁGINA
========================================== */

function nextScene() {

  if (pageTurning || finishStarted) return;

  const nextIndex = currentScene + 1;

  if (nextIndex >= scenes.length) {

    finishStory();
    return;

  }

  pageTurning = true;

  if (progressAnimation) {
    progressAnimation.cancel();
    progressAnimation = null;
  }

  clearTimeout(sceneTimer);

  turningPageImage.src = scenes[currentScene].image;

  const nextImage = new Image();

  nextImage.onload = () => {

    sceneImage.src = nextImage.src;

    animatePageTurn(nextIndex);

  };

  nextImage.onerror = () => {

    sceneImage.src = scenes[nextIndex].image;

    animatePageTurn(nextIndex);

  };

  nextImage.src = scenes[nextIndex].image;

}


/* ==========================================
   ANIMAÇÃO DA VIRADA DE PÁGINA
========================================== */

function animatePageTurn(nextIndex) {

  pageTurnSheet.classList.remove("turning");

  void pageTurnSheet.offsetWidth;

  pageTurnSheet.style.opacity = "1";

  pageTurnSheet.classList.add("turning");

  function handleTurn(event) {

    if (event.target !== pageTurnSheet) return;

    pageTurnSheet.removeEventListener(
      "animationend",
      handleTurn
    );

    currentScene = nextIndex;

    pageTurnSheet.classList.remove("turning");
    pageTurnSheet.style.opacity = "0";

    pageTurning = false;

    startSceneTimer();

  }

  pageTurnSheet.addEventListener(
    "animationend",
    handleTurn
  );

}


/* ==========================================
   FINAL DA HISTÓRIA
   SEQUÊNCIA DA MILENA
========================================== */

async function finishStory() {

  if (finishStarted) return;

  finishStarted = true;

  clearTimeout(sceneTimer);

  if (
    !sequence ||
    !milena1 ||
    !milena2 ||
    !milena3 ||
    !balloon ||
    !fallingInvite
  ) {

    console.error(
      "Erro: algum elemento da sequência final não foi encontrado."
    );

    return;

  }

  showScreen(sequence);

  [milena1, milena2, milena3].forEach(character => {

    character.classList.remove(
      "visible",
      "entering"
    );

  });

  balloon.classList.remove("show", "hide");

  fallingInvite.classList.remove("fall");

  await wait(900);

  milena1.classList.add(
    "visible",
    "entering"
  );

  await wait(1100);

  milena1.classList.remove("entering");

  milena1.classList.remove("visible");

  await wait(250);

  milena2.classList.add("visible");

  await wait(650);

  balloon.classList.add("show");

  await wait(3000);

  balloon.classList.remove("show");
  balloon.classList.add("hide");

  await wait(300);

  balloon.classList.remove("hide");

  milena2.classList.remove("visible");

  await wait(250);

  milena3.classList.add("visible");

  await wait(650);

  fallingInvite.classList.add("fall");

  await wait(1150);

  milena3.classList.remove("visible");

  await wait(250);

  milena1.classList.add("visible");

}


/* ==========================================
   ABRIR CONVITE DE ANIVERSÁRIO
========================================== */

if (continueButton) {

continueButton.addEventListener("click", () => {
    showScreen(invitationScreen);

    startImpatientMilenaTimer();

    if ("vibrate" in navigator) {
        navigator.vibrate(80);
    }
});

}


/* ==========================================
   NAVEGAÇÃO DO PAINEL DE MISSÃO
========================================== */

const missionSlides = Array.from(
  document.querySelectorAll(".mission-slide")
);

const missionPrev = document.getElementById("missionPrev");
const missionNext = document.getElementById("missionNext");

const missionCounter = document.getElementById("missionCounter");
const missionStepName = document.getElementById("missionStepName");
const missionProgress = document.getElementById("missionProgress");
const missionViewport = document.getElementById("missionViewport");

// Milena impaciente: só aparece se o agente demorar na confirmação.


function hideImpatientMilena() {
  clearTimeout(impatientMilenaTimer);
  impatientMilenaTimer = null;
  impatientMilena?.classList.remove("show");
}

function syncImpatientMilenaTimer() {
  // O cronômetro só vale enquanto a etapa de confirmação estiver aberta.
  hideImpatientMilena();

  const isConfirmationSlide = currentMissionSlide === 3;
  const missionIsVisible = invitationScreen?.classList.contains("active");

  if (!isConfirmationSlide || !missionIsVisible || !impatientMilena) return;

  impatientMilenaTimer = setTimeout(() => {
    // Confere novamente antes de mostrar, evitando aparição fora da confirmação.
    if (
      invitationScreen?.classList.contains("active") &&
      currentMissionSlide === 3
    ) {
      impatientMilena.classList.add("show");
    }
  }, IMPATIENT_DELAY);
}

if (missionConfirmLink) {
  missionConfirmLink.addEventListener("click", hideImpatientMilena);
}


const missionNames = [
  "BRIEFING",
  "DADOS DA OPERAÇÃO",
  "COORDENADAS",
  "CONFIRMAÇÃO"
];

let currentMissionSlide = 0;
let missionTouchStartX = 0;
let missionTouchStartY = 0;


function showMissionSlide(index) {

  if (!missionSlides.length) return;

  currentMissionSlide = Math.max(
    0,
    Math.min(index, missionSlides.length - 1)
  );

  missionSlides.forEach((slide, i) => {

    slide.classList.toggle(
      "active",
      i === currentMissionSlide
    );

    slide.setAttribute(
      "aria-hidden",
      i === currentMissionSlide ? "false" : "true"
    );

  });

  if (missionCounter) {

    missionCounter.textContent =
      `${String(currentMissionSlide + 1).padStart(2, "0")} / ${String(missionSlides.length).padStart(2, "0")}`;

  }

  if (missionStepName) {

    missionStepName.textContent =
      missionNames[currentMissionSlide] || "MISSÃO";

  }

  if (missionPrev) {

    missionPrev.disabled =
      currentMissionSlide === 0;

  }

  if (missionNext) {

    missionNext.disabled =
      currentMissionSlide === missionSlides.length - 1;

  }

  if (missionProgress) {

    missionProgress.querySelectorAll("span").forEach((dot, i) => {

      dot.classList.toggle(
        "current",
        i === currentMissionSlide
      );

    });

  }

  syncImpatientMilenaTimer();

}


/* SETA ANTERIOR */

if (missionPrev) {

  missionPrev.addEventListener("click", () => {

    showMissionSlide(currentMissionSlide - 1);

  });

}


/* SETA PRÓXIMA */

if (missionNext) {

  missionNext.addEventListener("click", () => {

    showMissionSlide(currentMissionSlide + 1);

  });

}


/* ==========================================
   DESLIZAR PARA OS LADOS NO CELULAR
========================================== */

// O mapa mantém seus próprios gestos de toque.

if (missionViewport) {

  missionViewport.addEventListener("touchstart", event => {

    if (event.target.closest(".mission-map-frame")) return;

    missionTouchStartX =
      event.changedTouches[0].clientX;

    missionTouchStartY =
      event.changedTouches[0].clientY;

  }, { passive: true });


  missionViewport.addEventListener("touchend", event => {

    if (event.target.closest(".mission-map-frame")) return;

    const deltaX =
      event.changedTouches[0].clientX - missionTouchStartX;

    const deltaY =
      event.changedTouches[0].clientY - missionTouchStartY;

    if (
      Math.abs(deltaX) > 55 &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.2
    ) {

      showMissionSlide(
        currentMissionSlide + (deltaX < 0 ? 1 : -1)
      );

    }

  }, { passive: true });

}


/* INICIA NA PRIMEIRA ETAPA */

showMissionSlide(0);


/* ==========================================
   LIMPEZA AO SAIR DA PÁGINA
========================================== */

window.addEventListener("pagehide", () => {

  clearTimeout(sceneTimer);
  hideImpatientMilena();

  if (progressAnimation) {
    progressAnimation.cancel();
  }

  if (music) {
    music.pause();
  }

});

const IMPATIENT_VISIBLE_TIME = 5 * 1000;


// Inicia o ciclo da Milena
function startImpatientMilenaTimer() {
    clearTimeout(impatientMilenaTimer);

    presenceConfirmedInTime = false;

    impatientMilena?.classList.remove("show");

    scheduleImpatientMilena();
}


// Agenda a próxima aparição
function scheduleImpatientMilena() {

    if (presenceConfirmedInTime) return;

    impatientMilenaTimer = setTimeout(() => {

        if (presenceConfirmedInTime) return;

        // Faz a Milena aparecer
        impatientMilena?.classList.add("show");

        // Após 5 segundos, ela desaparece
        impatientMilenaTimer = setTimeout(() => {

            impatientMilena?.classList.remove("show");

            // Aguarda mais 10 segundos e repete
            scheduleImpatientMilena();

        }, IMPATIENT_VISIBLE_TIME);

    }, IMPATIENT_DELAY);
}


// Para definitivamente quando confirmar presença
function confirmPresence() {

    presenceConfirmedInTime = true;

    clearTimeout(impatientMilenaTimer);
    impatientMilenaTimer = null;

    impatientMilena?.classList.remove("show");
}

if (missionConfirmLink) {
    missionConfirmLink.addEventListener("click", confirmPresence);
}