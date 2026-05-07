import { db } from "./firebase-config.js"; // Asegúrate de tener tu config lista
import { collection, addDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const formInscripcion = document.getElementById('form-inscripcion');

formInscripcion.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Recolectamos todos los datos del formulario
    const nuevoAlumno = {
        alumno: {
            apellidoPaterno: document.getElementById('apellidoPaterno').value,
            apellidoMaterno: document.getElementById('apellidoMaterno').value,
            nombre: document.getElementById('nombreAlumno').value,
            curp: document.getElementById('curpAlumno').value,
            fechaNacimiento: document.getElementById('fechaNacimiento').value,
            sexo: document.getElementById('sexo').value,
            direccion: {
                calle: document.getElementById('calle').value,
                colonia: document.getElementById('colonia').value,
                cp: document.getElementById('cp').value
            },
            estado: "Activo", // Por defecto entra como activo
            fechaRegistro: new Date().toISOString()
        },
        padre: {
            nombre: document.getElementById('nombrePadre').value,
            curp: document.getElementById('curpPadre').value,
            telefono: document.getElementById('telPadre').value,
            ocupacion: document.getElementById('ocupacionPadre').value
        },
        madre: {
            nombre: document.getElementById('nombreMadre').value,
            curp: document.getElementById('curpMadre').value,
            telefono: document.getElementById('telMadre').value,
            ocupacion: document.getElementById('ocupacionMadre').value
        }
    };

    try {
        // 2. Enviamos el objeto a la colección "inscripciones" en Firebase
        const docRef = await addDoc(collection(db, "inscripciones"), nuevoAlumno);
        
        alert("¡Datos guardados con éxito! Folio: " + docRef.id);
        formInscripcion.reset(); // Limpia el formulario
    } catch (error) {
        console.error("Error al guardar:", error);
        alert("Hubo un error al guardar los datos.");
    }
});