document.addEventListener("DOMContentLoaded", () => {
  let nombre1 = "";
  let nombre2 = "";

  const input1 = document.getElementById("jugador1");
  const input2 = document.getElementById("jugador2");
  const btn1 = document.getElementById("btn1");
  const btn2 = document.getElementById("btn2");
  const resultado = document.getElementById("resultado");

  // 🔧 Función para mostrar los nombres correctamente
  function mostrarNombres() {
    const texto1 = nombre1 || "Jugador 1";
    const texto2 = nombre2 || "Jugador 2";

    resultado.innerHTML = `
      🎮 <span style="color: blue;">${texto1}</span> vs 
      <span style="color: red;">${texto2}</span>
    `;
  }

  // 🎯 Botón Jugador 1
  btn1.addEventListener("click", () => {
    nombre1 = input1.value.trim();
    if (nombre1) {
      console.log(`Jugador 1 guardado: ${nombre1}`);
      mostrarNombres();
      verificarAmbos();
    } else {
      alert("Por favor, escribe un nombre para el Jugador 1");
    }
  });

  // 🎯 Botón Jugador 2
  btn2.addEventListener("click", () => {
    nombre2 = input2.value.trim();
    if (nombre2) {
      console.log(`Jugador 2 guardado: ${nombre2}`);
      mostrarNombres();
      verificarAmbos();
    } else {
      alert("Por favor, escribe un nombre para el Jugador 2");
    }

    function verificarAmbos() {
        if (nombre1 && nombre2) {
            localStorage.setItem("jugador1", nombre1);
            localStorage.setItem("jugador2", nombre2);

            //dirigir a los dados
            window.location.href = "dados.html";
        }
    }
  });
});

const { act } = require("react");

moveTarget(); //Posicion inicial
let timer;
let segundos = 60;
let activo = false;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");

//funcion para actualizar temporizador 
function actualizarDisplay() {
    let hrs = String(Math.floor(segundos / 3600)).padStart(2, '0');
    let mins = String(Math.floor((segundos % 3600) / 60)).padStart(2, '0');
    let secs = String(segundos % 60).padStart(2, '0');
    timerDisplay.textContent = `${hrs}:${mins}:${secs}`;
}

startBtn.addEventListener('click', () => {
    if (!activo) {
        activo = true;
        timer = setInterval(() => {
            segundos--;
            if (segundos <= 0) {
                clearInterval(timer)
                activo = false;
            }
            actualizarDisplaya();
        }, 1000);
    }
});

 //pausar
pauseBtn.addEventListener('click', () =>{
    activo = false;
    clearInterval(timer);
});

//Reiniciar
resetBtn.addEventListener('click', () =>{
    activo = false;
    clearInterval(timer);
    segundos = 60; 
    actualizarDisplay();
});

