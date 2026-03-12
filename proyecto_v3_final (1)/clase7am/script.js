
let todosLosPersonajes = [];

let contenedor = document.getElementById('contenedor');




async function cargarPersonajes() {

    contenedor.innerHTML = '<p class="mensaje-cargando">Cargando personajes...</p>';

    try {
  
        let respuesta = await fetch('https://hp-api.onrender.com/api/characters');
        let datos = await respuesta.json();

        let personajesConImagen = datos.filter(function(personaje) {
            return personaje.image !== '';
        });

     
        todosLosPersonajes = personajesConImagen;


        mostrarPersonajes(todosLosPersonajes);

    } catch (error) {
        console.error('Error:', error);
        contenedor.innerHTML = '<p class="mensaje-cargando">Error al cargar. Intenta de nuevo.</p>';
    }
}




function mostrarPersonajes(lista) {


    contenedor.innerHTML = '';

    if (lista.length === 0) {
        contenedor.innerHTML = '<p class="mensaje-cargando">No hay personajes en esta casa.</p>';
        return;
    }

    lista.forEach(function(personaje) {
        let tarjeta = crearTarjeta(personaje);
        contenedor.appendChild(tarjeta);
    });
}



function crearTarjeta(personaje) {

    let tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta';


    let coloresCasa = {
        'Gryffindor': '#c41e3a',
        'Slytherin':  '#1a6b3c',
        'Hufflepuff': '#d4a017',
        'Ravenclaw':  '#1b3a8c'
    };

    let colorCasa = coloresCasa[personaje.house] || '#ccc';
    tarjeta.style.borderLeftColor = colorCasa;


    let etiquetas = '';

    if (personaje.alive) {
        etiquetas += '<span class="etiqueta vivo">Vivo</span>';
    } else {
        etiquetas += '<span class="etiqueta muerto">Fallecido</span>';
    }

    if (personaje.hogwartsStudent) {
        etiquetas += '<span class="etiqueta estudiante">Estudiante</span>';
    }

    if (personaje.hogwartsStaff) {
        etiquetas += '<span class="etiqueta profesor">Profesor</span>';
    }

    tarjeta.innerHTML = `
        <img class="tarjeta-imagen"
             src="${personaje.image}"
             alt="${personaje.name}"
             onerror="this.src='https://via.placeholder.com/300x200?text=Sin+imagen'">

        <div class="tarjeta-cuerpo">
            <p class="tarjeta-nombre">${personaje.name}</p>
            <div class="tarjeta-info">
                <b>Casa:</b> ${personaje.house || 'Sin casa'}<br>
                <b>Actor:</b> ${personaje.actor || 'Desconocido'}
            </div>
            <div style="margin-top: 8px;">
                ${etiquetas}
            </div>
            <p class="tarjeta-hint">Clic para ver informacion</p>
        </div>
    `;

    tarjeta.addEventListener('click', function() {

        localStorage.setItem('personaje-id', personaje.id);

        window.location.href = 'personaje.html';
    });

    return tarjeta;
}


function filtrarCasa(casa, boton) {

    let todosLosBotones = document.querySelectorAll('.boton-casa');
    todosLosBotones.forEach(function(btn) {
        btn.classList.remove('activo');
        btn.classList.remove('gryffindor', 'slytherin', 'hufflepuff', 'ravenclaw');
    });


    boton.classList.add('activo');
    if (casa !== 'todos') {
        boton.classList.add(casa.toLowerCase());
    }


    if (casa === 'todos') {
        mostrarPersonajes(todosLosPersonajes);
    } else {
        let filtrados = todosLosPersonajes.filter(function(personaje) {
            return personaje.house === casa;
        });
        mostrarPersonajes(filtrados);
    }
}


cargarPersonajes();
