
document.addEventListener("DOMContentLoaded", () => {
 
    const formulario = document.getElementById("formularioRegistro");
    
    if (formulario) {
        formulario.addEventListener("submit", function (event) {
            event.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const cuenta = document.getElementById("cuenta").value.trim();
            const charla = document.getElementById("charla").value.trim();
            const cupo = document.getElementById("cupo").value.trim();

            if (!nombre || !cuenta || !charla) {
                alert("Por favor, completa todos los campos correctamente.");
                return;
            }

            const alumno = {
                id: Date.now(),
                nombre: nombre,
                cuenta: cuenta,
                charla: charla,
                cupo: cupo,
            };

            let panelistas = JSON.parse(localStorage.getItem("panelistas")) || [];
            panelistas.push(alumno);
            localStorage.setItem("panelistas", JSON.stringify(panelistas));

            alert("Registro realizado con éxito");
            formulario.reset();
            
            console.log("Alumno registrado:", alumno);
        });
    }

    const tabla = document.getElementById('tablaPanelistas');
    if (tabla) {
        mostrarPanelistas();
    }

    function mostrarPanelistas() {
        const panelistas = JSON.parse(localStorage.getItem('panelistas')) || [];
        tabla.innerHTML = "";

        panelistas.forEach(function(alumno) {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${alumno.nombre}</td>
                <td>${alumno.cuenta}</td>
                <td>${alumno.charla}</td>
                <td>${alumno.cupo}</td>
            `;
            tabla.appendChild(fila);
        });
    }
});