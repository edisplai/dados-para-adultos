let timer = null;
let segundos = 60; // 1 minuto
let activo = false;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

function actualizarDisplay() {
    const hrs = String(Math.floor(segundos / 3600)).padStart(2, "0");
    const mins = String(Math.floor((segundos % 3600) / 60)).padStart(2, "0");
    const secs = String(segundos % 60).padStart(2, "0");
    timerDisplay.textContent = `${hrs}:${mins}:${secs}`;
}

startBtn.addEventListener("click", () => {
  if (!activo) {
    activo = true;
    timer = setInterval(() => {
      segundos--;
      actualizarDisplay();

      // Cuando el tiempo termina
      if (segundos <= 0) {
        clearInterval(timer);
        activo = false;
        const sonidofin = new Audio("sonidos/Alarma.mp3");
        sonidofin.play();

      // Volver al juego de dados
        setTimeout(() => {
          window.location.href = "dados.html";
        }, 5500);
      }
    }, 1000);
  }
});

pauseBtn.addEventListener("click", () => {
  activo = false;
  clearInterval(timer);
});

resetBtn.addEventListener("click", () => {
  activo = false;
  clearInterval(timer);
  segundos = 60;
  actualizarDisplay();
});

actualizarDisplay();