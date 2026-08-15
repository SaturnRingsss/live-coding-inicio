// Vamos a construir la interactividad paso a paso durante la clase.
console.log("Holaaa");

console.log("eeee");

// Buscar boton
const botonMostrarSaludo = document.querySelector("#boton-saludo");
const mensajeBienvenida = document.querySelector("#mensaje");

const miNombre = "Martu";

const botonTema = document.querySelector("#boton-tema");


console.log(botonMostrarSaludo);

botonMostrarSaludo.addEventListener("click", function(){
    console.log("HOLA");
    mensajeBienvenida.textContent = "Hallo everynyan" + miNombre;
});

botonTema.addEventListener("click", function(){
    document.body.classList.toggle("tema-oscuro");
});

