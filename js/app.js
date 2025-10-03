var imagenes = new Array(
    "img/pibe_valderrama.jpg",
    "img/Falcao.jpg",
    "img/James_rodriguez.jpg"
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
    stopAutoplay(); 
    posicion = (posicion - 1 + imagenes.length) % imagenes.length;
    mostrarImagen();
    startAutoplay(4000);
}

function Derecha() {
    stopAutoplay(); 
    posicion = (posicion + 1) % imagenes.length;
    mostrarImagen();
    startAutoplay(4000); 
}

function irA(n) {
    stopAutoplay();   // ✅ detener autoplay al pulsar barra
    posicion = n;
    mostrarImagen();
    startAutoplay(4000); // ✅ reactivar autoplay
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
startAutoplay(4000);
