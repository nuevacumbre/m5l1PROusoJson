// Seleccionamos los elementos del DOM donde mostraremos info
const listaCursos = document.getElementById("lista-cursos");
const estadoCarga = document.getElementById("estado-carga");

// 1) Usamos fetch para leer el archivo cursos.json
fetch("cursos.json")
  .then((respuesta) => {
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar el archivo JSON");
    }
    return respuesta.json(); // 2) Convertimos la respuesta a objeto JS
  })
  .then((cursos) => {
    // 3) Cuando tenemos los datos, actualizamos la interfaz
    mostrarCursos(cursos);
  })
  .catch((error) => {
    // 4) Si algo falla, mostramos un mensaje de error
    console.error(error);
    estadoCarga.textContent = "Error al cargar los cursos 😢";
    estadoCarga.style.backgroundColor = "#ffcdd2";
    estadoCarga.style.color = "#b71c1c";
    estadoCarga.style.borderColor = "#ef9a9a";
  });

// Función que recibe un array de cursos y los pinta en el HTML
function mostrarCursos(cursos) {
  // Ocultamos el mensaje de "Cargando..."
  estadoCarga.style.display = "none";

  // Limpiamos por si acaso
  listaCursos.innerHTML = "";

  // Recorremos el array del JSON
  cursos.forEach((curso) => {
    // Creamos un div para la tarjeta
    const card = document.createElement("article");
    card.classList.add("curso-card");

    // Título del curso
    const titulo = document.createElement("h2");
    titulo.textContent = curso.titulo;

    // Nivel
    const nivel = document.createElement("p");
    nivel.classList.add("curso-detalle");
    nivel.textContent = `Nivel: ${curso.nivel}`;

    // Duración
    const duracion = document.createElement("p");
    duracion.classList.add("curso-detalle");
    duracion.textContent = `Duración: ${curso.duracion}`;

    // Etiquetas
    const etiquetaNivel = document.createElement("span");
    etiquetaNivel.classList.add("curso-etiqueta", "etiqueta-nivel");
    etiquetaNivel.textContent = curso.nivel;

    const etiquetaEstado = document.createElement("span");
    etiquetaEstado.classList.add("curso-etiqueta");
    if (curso.activo) {
      etiquetaEstado.classList.add("etiqueta-activo");
      etiquetaEstado.textContent = "Disponible";
    } else {
      etiquetaEstado.classList.add("etiqueta-inactivo");
      etiquetaEstado.textContent = "No disponible";
    }

    // Armamos la tarjeta
    card.appendChild(titulo);
    card.appendChild(nivel);
    card.appendChild(duracion);
    card.appendChild(etiquetaNivel);
    card.appendChild(etiquetaEstado);

    // Agregamos la tarjeta al contenedor principal
    listaCursos.appendChild(card);
  });
}
