const arriba = document.getElementById('arriba');
const abajo = document.getElementById('abajo');

const boton = document.getElementById('boton-color');
const codigoColor = document.getElementById('codigo-color');

function generarColorHexAleatorio() {

  let digitos = '0123456789ABCDEF';
  let color = '#';

  for (let i = 0; i < 6; i++) {

    let indiceAleatorio = Math.floor(Math.random() * 16);

    color += digitos[indiceAleatorio];

  }

  return color;
}

function cambiarColores() {

  let colorAnteriorArriba = window.getComputedStyle(arriba).backgroundColor;

  let nuevoColor = generarColorHexAleatorio();

  arriba.style.backgroundColor = nuevoColor;

  abajo.style.backgroundColor = colorAnteriorArriba;

  codigoColor.textContent = nuevoColor;

}

boton.addEventListener('click', cambiarColores);