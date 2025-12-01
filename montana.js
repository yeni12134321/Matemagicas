let nivelActual = 0;
let vidas = 3;
let modoDificil = false;

const form = document.getElementById('formulario-nivel');
const preguntaElem = document.getElementById('pregunta');
const mensaje = document.getElementById('mensaje');
const imagenElem = document.getElementById('imagen-nivel');
const vidasElem = document.getElementById('vidas');
const contenedor = document.getElementById('nivel-container');

const preguntasNormales = Array.from(document.querySelectorAll(".pregunta-item:not(.fase2)"));
const preguntasDificiles = Array.from(document.querySelectorAll(".pregunta-item.fase2"));

function cargarNivel() {
    const set = modoDificil ? preguntasDificiles : preguntasNormales;
    if (nivelActual < set.length) {
        const item = set[nivelActual];
        preguntaElem.innerHTML = item.innerHTML;
        imagenElem.src = item.dataset.imagen;
    }
}

cargarNivel();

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
            mensaje.textContent = "✅ ¡Muy bien! Avanzas otro nivel 🏔️❄️";
            mensaje.style.color = "#0066cc";
        } else {
            if (!modoDificil) {
                mensaje.textContent = "🏆 ¡Terminaste la Montaña! ¿Quieres un reto más difícil?";
                mensaje.style.color = "#cc0000";
                preguntaElem.style.display = 'none';
                form.style.display = 'none';
                vidasElem.style.display = 'none';
                imagenElem.src = "victoriam.GIF";

                const btnContinuar = document.createElement('button');
                btnContinuar.textContent = "⛰️ Continuar al nivel 2";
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
            } else {
                mensaje.textContent = "🎉 ¡Eres un maestro de la Montaña! ❄️🏔️";
                mensaje.style.color = "#cc0000";
                preguntaElem.style.display = 'none';
                form.style.display = 'none';
                vidasElem.style.display = 'none';
                imagenElem.src = "victoriam.GIF";
            }
        }
    } else {
        vidas--;
        if (vidas > 0) {
            mensaje.style.color = "red";
            mensaje.textContent = "❌ Intenta otra vez.";
            vidasElem.textContent = "❤️".repeat(vidas);
        } else {
            mensaje.textContent = "💀 Te quedaste sin vidas. Los animalitos cayeron 🐧❄️";
            mensaje.style.color = "black";
            form.style.display = 'none';
            preguntaElem.style.display = 'none';
            imagenElem.src = "derrotam.gif";
            vidasElem.textContent = "💀";
        }
    }
});
