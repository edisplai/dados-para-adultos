function getNumRand(min, max) {
  return Math.round(Math.random() * (max - min) + parseInt(min));
}
const jugador1 = localStorage.getItem("jugador1") || "jugador1";
const jugador2 = localStorage.getItem("jugador2") || "jugador2";
let turno = localStorage.getItem("turnoActual");
if (!turno){
  turno = "jugador1";
  localStorage.setItem("turnoActual", turno);
}
//mostrar turno 
const resultado = document.getElementById("resultado");
resultado.textContent = ` Turno de ${turno === "jugador1" ? jugador1 : jugador2}`;



function lanzarDados() {
  const dado1 = document.getElementById("imagenDado1");
  const dado2 = document.getElementById("imagenDado2");
  const resultado = document.getElementById("resultado");
  const palabras1 = ["perro", "gato", "loro", "leon", "sapo", "tigre"];
  const palabras2 = ["carro", "nintendo", "play2", "xbox", "sega", "atari"];
  const sonido = new Audio("sonidos/dado.mp3.m4a");
  sonido.play();

  //activa la animación
  dado1.classList.add("animar");
  dado2.classList.add("animar");

  // Esperar a que la animación termine 
  setTimeout(() => {
    let num1 = getNumRand(1, 6);
    let num2 = getNumRand(1, 6);
    let palabra1 = palabras1[num1 - 1];
    let palabra2 = palabras2[num2 - 1];



    // Cambiar imágenes
    dado1.src = `imagenes/dado${num1}.svg`;
    dado2.src = `imagenes/dado${num2}.svg`;

    // Quitar la animación para que se pueda repetir
    dado1.classList.remove("animar");
    dado2.classList.remove("animar");

    // Mostrar resultado
  
    if (turno === "jugador1") {
      resultado.textContent = `🎯 ${jugador1}: ${palabra1} ${palabra2}`;
      localStorage.setItem("turnoActual", "jugador2");
    } else {
      resultado.textContent = `🎯 ${jugador2}: ${palabra1} ${palabra2}`;
      localStorage.setItem("turnoActual", "jugador1");
    }

    // ⏱️ Esperar un poco antes de abrir la pantalla de tiempo
    setTimeout(() => {
      window.location.href = "tiempo.html";
    }, 1500);
  }, 800);
}