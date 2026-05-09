const rsvpSection = document.getElementById('rsvp-section');
const nameSection = document.getElementById('name-section');
const mensajeNo = document.getElementById('mensajeNo');
const sobre = document.getElementById('envelope');
const nombreEnSobre = document.getElementById('nombre-en-sobre');
const finalInvitation = document.getElementById('final-invitation');

// 1. Mostrar input de nombre
function preguntaNombre() {
    rsvpSection.style.display = 'none';
    nameSection.style.display = 'block';
}

// 2. Si dice que no
function rechazarAsistencia() {
    enviarNotificacion("Invitado Anónimo", "NO ASISTIRÁ");
    rsvpSection.style.display = 'none';
    mensajeNo.style.display = 'block';
}

// 3. Confirmación final y preparación del sobre
function confirmarTodo() {
    const nombre = document.getElementById('nombreInvitado').value.trim();
    if (nombre === "") {
        alert("Por favor, dinos tu nombre completo.");
        return;
    }

    // Notificación a Formspree
    enviarNotificacion(nombre, "SÍ ASISTIRÁ");
    
    nameSection.style.display = 'none';
    sobre.style.display = 'block'; // Muestra el sobre
    nombreEnSobre.innerText = "Para: " + nombre;

    // --- MAGIA AUTOMÁTICA: Desvanecer y Revelar ---
    setTimeout(() => {
        sobre.classList.add('fade-out-envelope'); // Inicia el fade-out del sobre
    }, 1000); // Espera 1 segundo para mostrar el nombre

    setTimeout(() => {
        finalInvitation.style.display = 'flex'; // Muestra la invitación
        finalInvitation.classList.add('fade-in-invitation'); // Inicia el fade-in
    }, 1500); // Empieza 0.5 segundos después de que el sobre empieza a desvanecerse
}

// 4. Envío a Formspree
function enviarNotificacion(nombre, respuesta) {
    fetch("https://formspree.io/f/mykodjgg", {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ Invitado: nombre, Respuesta: respuesta })
    }).catch(err => console.log("Error al notificar respuesta"));
}