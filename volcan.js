let nivelActual = 0;
let vidas = 3;
let modoDificil = false;

// Selección de elementos
const form = document.getElementById('formulario-nivel');
const preguntaElem = document.getElementById('pregunta');
const mensaje = document.getElementById('mensaje');
const imagenElem = document.getElementById('imagen-nivel');
const vidasElem = document.getElementById('vidas');
const contenedor = document.getElementById('nivel-container');

// Seleccionamos todas las preguntas del HTML
const preguntasNormales = Array.from(document.querySelectorAll(".pregunta-item:not([data-dificil])"));
const preguntasDificiles = Array.from(document.querySelectorAll(".pregunta-item[data-dificil]"));

// Función para mostrar pregunta actual
function cargarNivel() {
    const set = modoDificil ? preguntasDificiles : preguntasNormales;
    const item = set[nivelActual];

    preguntaElem.innerHTML = item.innerHTML;
    imagenElem.src = item.dataset.imagen;
}

// Inicializar primera pregunta
cargarNivel();

// Evento del formulario
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const set = modoDificil ? preguntasDificiles : preguntasNormales;
    const item = set[nivelActual];
    const respuestaCorrecta = parseInt(item.dataset.respuesta);
    const respuestaUsuario = parseInt(document.getElementById('respuesta').value);

    if (respuestaUsuario === respuestaCorrecta) {
        nivelActual++;
        if (nivelActual < set.length) {
            cargarNivel();
            document.getElementById('respuesta').value = '';
            mensaje.textContent = "✅ ¡Muy bien! El dragón avanza otro nivel 🔥🐉";
            mensaje.style.color = "#ff3300";
        } else {
            // FIN DEL NIVEL NORMAL
            if (!modoDificil) {
                mensaje.textContent = "🏆 ¡Terminaste el volcán! ¿Quieres un reto más difícil?";
                mensaje.style.color = "#cc0000";
                preguntaElem.style.display = 'none';
                form.style.display = 'none';
                vidasElem.style.display = 'none';
                imagenElem.src = "victoria.GIF";

                const btnContinuar = document.createElement('button');
                btnContinuar.textContent = "🔥 Continuar al nivel más difícil";
                btnContinuar.onclick = () => {
                    modoDificil = true;
                    nivelActual = 0;
                    vidas = 3;
                    vidasElem.textContent = "❤️❤️❤️";
                    mensaje.textContent = "";
                    preguntaElem.style.display = 'block';
                    form.style.display = 'block';
                    vidasElem.style.display = 'block';
                    btnContinuar.remove();
                    btnMenu.remove();
                    cargarNivel();
                };

                const btnMenu = document.createElement('button');
                btnMenu.textContent = "🏡 Regresar al menú principal";
                btnMenu.onclick = () => { window.location.href = "index.html"; };

                contenedor.appendChild(btnContinuar);
                contenedor.appendChild(btnMenu);
            } 
            // FIN DEL NIVEL DIFÍCIL
            else {
                mensaje.textContent = "🎉 ¡Eres un maestro del volcán! 🔥🐉";
                mensaje.style.color = "#cc0000";
                preguntaElem.style.display = 'none';
                form.style.display = 'none';
                vidasElem.style.display = 'none';
                imagenElem.src = "victoria.GIF";
            }
        }
    } else {
        vidas--;
        if (vidas > 0) {
            mensaje.style.color = "red";
            mensaje.textContent = "❌ Intenta otra vez.";
            vidasElem.textContent = "❤️".repeat(vidas);
        } else {
            mensaje.textContent = "💀 Te quedaste sin vidas. El dragón cayó al volcán.";
            mensaje.style.color = "black";
            form.style.display = 'none';
            preguntaElem.style.display = 'none';
            imagenElem.src = "derrota.gif";
            vidasElem.textContent = "💀";
        }
    }
});
