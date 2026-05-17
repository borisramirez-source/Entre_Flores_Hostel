

// ===============================
// NAVBAR
// ===============================

const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {

    if(window.scrollY > 50){

        navbar.classList.add('scrolled');

    }else{

        navbar.classList.remove('scrolled');

    }

});

hamburger.addEventListener('click', () => {

    navLinks.classList.toggle('active');

});


// ===============================
// GALERÍAS AUTOMÁTICAS
// ===============================

const hostalImages = [

    "images/hostal1.png",
    "images/hostal2.png",
    "images/hostal3.png",
    "images/hostal4.png"
    

];

const paisajesImages = [

    "images/paisaje1.png",
    "images/paisaje2.png",
    "images/paisaje3.png",
    "images/paisaje4.png"
   

];

const pueblosImages = [

    "images/pueblo1.png",
    "images/pueblo2.png",
    "images/pueblo3.png"

];

let hostalIndex = 0;
let paisajesIndex = 0;
let pueblosIndex = 0;


// CAMBIAR IMAGEN

function cambiarImagen(id, imagenes, index){

    const imagen = document.getElementById(id);

    imagen.style.opacity = 0;

    setTimeout(() => {

        imagen.src = imagenes[index];

        imagen.style.opacity = 1;

    }, 500);

    return (index + 1) % imagenes.length;

}


// SLIDERS

setInterval(() => {

    hostalIndex = cambiarImagen(
        "hostal-slider",
        hostalImages,
        hostalIndex
    );

}, 3000);


setInterval(() => {

    paisajesIndex = cambiarImagen(
        "paisajes-slider",
        paisajesImages,
        paisajesIndex
    );

}, 3500);


setInterval(() => {

    pueblosIndex = cambiarImagen(
        "pueblos-slider",
        pueblosImages,
        pueblosIndex
    );

}, 4000);


// ===============================
// FORMULARIO
// ===============================

const formulario =
document.querySelector('#formulario');

const nombre =
document.querySelector('#nombre');

const email =
document.querySelector('#email');

const mensaje =
document.querySelector('#mensaje');

const entrada =
document.querySelector('#entrada');

const salida =
document.querySelector('#salida');

const personas =
document.querySelector('#personas');

const habitacion =
document.querySelector('#habitacion');

const total =
document.querySelector('#total');

const successMessage =
document.querySelector('#successMessage');


// ===============================
// VALIDAR EMAIL
// ===============================

function validarEmail(correo){

    const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(correo);

}


// ===============================
// MOSTRAR ERROR
// ===============================

function mostrarError(input, mensaje){

    const formGroup = input.parentElement;

    let error =
    formGroup.querySelector('.error');

    if(!error){

        error =
        document.createElement('small');

        error.classList.add('error');

        formGroup.appendChild(error);

    }

    error.textContent = mensaje;

}


// ===============================
// LIMPIAR ERROR
// ===============================

function limpiarError(input){

    const formGroup = input.parentElement;

    const error =
    formGroup.querySelector('.error');

    if(error){

        error.textContent = '';

    }

}


// ===============================
// CALCULAR TOTAL
// ===============================

function calcularTotal(){

    const fechaEntrada =
    new Date(entrada.value);

    const fechaSalida =
    new Date(salida.value);

    const diferencia =
    (fechaSalida - fechaEntrada)
    / (1000 * 60 * 60 * 24);

    const precio =
    parseInt(habitacion.value);

    let resultado =
    diferencia *
    precio *
    parseInt(personas.value);

    if(resultado < 0 || isNaN(resultado)){

        resultado = 0;

    }

    total.textContent = resultado;

}


// EVENTOS CALCULAR

entrada.addEventListener(
    'change',
    calcularTotal
);

salida.addEventListener(
    'change',
    calcularTotal
);

personas.addEventListener(
    'input',
    calcularTotal
);

habitacion.addEventListener(
    'change',
    calcularTotal
);


// ===============================
// VALIDAR FORMULARIO
// ===============================

formulario.addEventListener('submit', (e) => {

    e.preventDefault();

    let valido = true;

    // NOMBRE

    if(nombre.value.trim() === ''){

        mostrarError(
            nombre,
            'Ingresa tu nombre'
        );

        valido = false;

    }else{

        limpiarError(nombre);

    }

    // EMAIL

    if(email.value.trim() === ''){

        mostrarError(
            email,
            'Ingresa tu correo'
        );

        valido = false;

    }else if(!validarEmail(email.value)){

        mostrarError(
            email,
            'Correo inválido'
        );

        valido = false;

    }else{

        limpiarError(email);

    }

    // FECHAS

    if(entrada.value === ''){

        mostrarError(
            entrada,
            'Selecciona fecha entrada'
        );

        valido = false;

    }else{

        limpiarError(entrada);

    }

    if(salida.value === ''){

        mostrarError(
            salida,
            'Selecciona fecha salida'
        );

        valido = false;

    }else{

        limpiarError(salida);

    }

    // VALIDAR DIFERENCIA

    const fechaInicio =
    new Date(entrada.value);

    const fechaFin =
    new Date(salida.value);

    if(fechaFin <= fechaInicio){

        mostrarError(
            salida,
            'La salida debe ser posterior'
        );

        valido = false;

    }

    // MENSAJE

    if(mensaje.value.trim().length < 5){

        mostrarError(
            mensaje,
            'Comentario muy corto'
        );

        valido = false;

    }else{

        limpiarError(mensaje);

    }

    // ÉXITO

    if(valido){

        successMessage.innerHTML = `

        <div style="
            background:#f4fff4;
            border:2px solid #2d5a27;
            padding:20px;
            border-radius:15px;
            margin-top:20px;
        ">

        <h3 style="color:#2d5a27;">
            ✅ Reserva realizada exitosamente
        </h3>

        <p>
            👤 Cliente: ${nombre.value}
        </p>

        <p>
            🛏️ Personas: ${personas.value}
        </p>

        <p>
            💰 Total: $${total.textContent}
        </p>

        </div>

        `;

    }

});


// ===============================
// LIMPIAR ERRORES AL ESCRIBIR
// ===============================

[
    nombre,
    email,
    mensaje,
    entrada,
    salida
].forEach((input) => {

    input.addEventListener('input', () => {

        limpiarError(input);

    });

});


// ===============================
// MODAL LIMPIAR
// ===============================

const limpiarBtn =
document.getElementById('limpiarBtn');

const modal =
document.getElementById('modalLimpiar');

const confirmarLimpiar =
document.getElementById('confirmarLimpiar');

const cancelarLimpiar =
document.getElementById('cancelarLimpiar');


// ABRIR MODAL

limpiarBtn.addEventListener('click', () => {

    modal.classList.add('active');

});


// CANCELAR

cancelarLimpiar.addEventListener('click', () => {

    modal.classList.remove('active');

});


// LIMPIAR FORMULARIO

confirmarLimpiar.addEventListener('click', () => {

    // LIMPIAR INPUTS

    formulario.reset();

    // LIMPIAR TOTAL

    total.textContent = "0";

    // LIMPIAR MENSAJE

    successMessage.innerHTML = "";

    // LIMPIAR ERRORES

    document.querySelectorAll('.error')
    .forEach(error => {

        error.textContent = '';

    });

    // CERRAR MODAL

    modal.classList.remove('active');

});


// CERRAR AL DAR CLICK AFUERA

window.addEventListener('click', (e) => {

    if(e.target === modal){

        modal.classList.remove('active');

    }

});







