let fase = 1;
let nivelActual = 0;
let vidas = 3;

const form = document.getElementById('formulario-nivel');
const preguntaElem = document.getElementById('pregunta');
const mensaje = document.getElementById('mensaje');
const imagenElem = document.getElementById('imagen-nivel');
const vidasElem = document.getElementById('vidas');

const fase1 = Array.from(document.querySelectorAll('#niveles .nivel:not(.fase2)'));
const fase2 = Array.from(document.querySelectorAll('#niveles .nivel.fase2'));

function mostrarPregunta() {
    const lista = fase === 1 ? fase1 : fase2;
    const item = lista[nivelActual];

    preguntaElem.innerHTML = item.innerHTML;
    imagenElem.src = item.dataset.imagen;
}

mostrarPregunta();

form.addEventListener('submit', function(e) {
    e.preventDefault();

    const lista = fase === 1 ? fase1 : fase2;
    const item = lista[nivelActual];
    const respuestaCorrecta = parseInt(item.dataset.respuesta);
    const respuestaUsuario = parseInt(document.getElementById('respuesta').value);

    if (respuestaUsuario === respuestaCorrecta) {
        nivelActual++;
        mensaje.style.color = "green";
        mensaje.textContent = "✅ ¡Correcto!";

        if (nivelActual < lista.length) {
            mostrarPregunta();
            document.getElementById('respuesta').value = '';
        } else if (fase === 1) {
            mensaje.textContent = "🎉 ¡Terminaste la primera fase!";
            form.style.display = 'none';
            preguntaElem.style.display = 'none';
            imagenElem.src = "victoriai.jpg";
            vidasElem.style.display = 'none';

            const btnNext = document.createElement('button');
            btnNext.textContent = "🌟 Continuar a la fase 2";
            btnNext.onclick = () => {
                fase = 2;
                nivelActual = 0;
                vidas = 3;
                vidasElem.style.display = "block";
                vidasElem.textContent = "❤️❤️❤️";
                form.style.display = 'block';
                preguntaElem.style.display = 'block';
                mensaje.textContent = "";
                mostrarPregunta();
                btnNext.remove();
                btnMenu.remove();
            };

            const btnMenu = document.createElement('button');
            btnMenu.textContent = "🏝️ Volver al menú principal";
            btnMenu.onclick = () => window.location.href = "index.html";

            document.getElementById('botones').appendChild(btnNext);
            document.getElementById('botones').appendChild(btnMenu);

        } else {
            mensaje.textContent = "🏆 ¡Completaste todas las divisiones! 🎉";
            form.style.display = 'none';
            preguntaElem.style.display = 'none';
            imagenElem.src = "victoriai.jpg";
            vidasElem.style.display = 'none';
        }

    } else {
        vidas--;
        vidasElem.textContent = "❤️".repeat(vidas);
        mensaje.style.color = "red";
        mensaje.textContent = "❌ Incorrecto, intenta de nuevo";

        if (vidas === 0) {
            mensaje.textContent = "💀 Oh no… te quedaste sin vidas 😢";
            form.style.display = 'none';
            preguntaElem.style.display = 'none';
            imagenElem.src = "derrotai.jpg";
            vidasElem.textContent = "💀";
        }
    }
});
