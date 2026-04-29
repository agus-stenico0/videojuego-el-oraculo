// ============================================================
//  VIDEOJUEGO — El Oráculo
//  Demostración en vivo: while, if/else, variables, DOM básico
// ============================================================

// --- Estado del juego ---
let numeroSecreto = generarNumero();
let intentos = 0;
let juegoActivo = true;

function generarNumero() {
  const resultado = Math.floor(Math.random() * 100) + 1
  return resultado
}

function adivinar() {
  let intento = Number(document.getElementById('inputNumero').value)

  if(Number.isNaN(intento) || intento < 1 || intento > 100) {
    mostrarMensaje('Ingresa un numero entre 1 y 100.')
  }

  intentos++

  if(intento === numeroSecreto) {
    mostrarMensaje(`Correcto, Era el ${numeroSecreto}`)
    mostrarIntentos(`La cantidad de intentos fueron ${intentos}`)
    document.getElementById('btnReset').style.display = 'block'
  } else if (intento < numeroSecreto){
    mostrarMensaje('El numero secreto es mayor')
    mostrarIntentos(`Intentos: ${intentos}`)
  } else {
    mostrarMensaje('El numero secreto es menor')
    mostrarIntentos(`Intentos: ${intentos}`)
  }

  document.getElementById('inputNumero').value = ''
}

function reiniciar() {
  numeroSecreto = generarNumero()
  intentos = 0
  mostrarMensaje('')
  mostrarIntentos('')
  document.getElementById('btnReset').style.display = 'none'
}

// --- Helpers de UI ---
function mostrarMensaje(texto) {
  document.getElementById('mensaje').textContent = texto
} 

function mostrarIntentos(texto) {
  document.getElementById('intentos').textContent = texto
}

// Permitir presionar Enter para adivinar
document
  .getElementById("inputNumero")
  .addEventListener("keydown", function (e) {
    if (e.key === "Enter") adivinar();
  });
