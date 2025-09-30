var imagenes = new Array(
    "img/Porsche_911_Gray.jpg",
    "img/Porsche_911_Black.jpg",
    "img/Porsche_911_white.jpg"
);

var posicion = 0;
var img = document.querySelector(".img");
var barras = document.querySelectorAll(".barra");

function mostrarImagen() {
    img.style.backgroundImage = 'url(' + imagenes[posicion] + ')';
    barras.forEach((b, i) => {
        b.classList.toggle("active", i === posicion);
    });
}

function Izquierda() {
    posicion--;
    if (posicion < 0) {
        posicion = imagenes.length - 1;
    }
    mostrarImagen();
}

function Derecha() {
    posicion++; 
    if (posicion >= imagenes.length) {  
        posicion = 0;
    }
    mostrarImagen();
}

function irA(n) {
    posicion = n;
    mostrarImagen();
}

let autoplayInterval = null;
function startAutoplay(interval) {
    stopAutoplay();
    autoplayInterval = setInterval(Derecha, interval);
}
function stopAutoplay() {
    clearInterval(autoplayInterval);
}

mostrarImagen();
startAutoplay(3000);
