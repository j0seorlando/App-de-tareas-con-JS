let tareas = [];


const txtTarea = document.getElementById(txtTarea);
const prioridad = document.getElementById(prioridad);
const btnAgregar = document.getElementById(btnAgregar);
const listaTareas = document.getElementById(listaTareas);
const contador = document.getElementById(contador);


function agregarTarea(){
const nombreTarea = txtTarea.value.trim();
const prioridadTarea = prioridad.value;

if (nombreTarea == "" || prioridadTarea == "") {

    Swal.fire({
        icon: "warning",
        title: "Campos incompletos",
        text: "Debes escribir una tarea y seleccionar una prioridad.",
        confirmButtonText: 'Aceptar'
    });

return;


}


}

btnAgregar.addEventListener("click", agregarTarea);











