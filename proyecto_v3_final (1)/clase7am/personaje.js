

async function cargarDetalle() {

    let contenedor = document.getElementById('contenedor-detalle');


    let personajeId = localStorage.getItem('personaje-id');

  
    if (!personajeId) {
        contenedor.innerHTML = '<p class="mensaje-cargando">No se encontro el personaje. <a href="index.html">Volver</a></p>';
        return;
    }

    contenedor.innerHTML = '<p class="mensaje-cargando">Cargando informacion...</p>';

    try {
       
        let respuesta = await fetch('https://hp-api.onrender.com/api/characters');
        let datos = await respuesta.json();

      
        let personaje = datos.find(function(p) {
            return p.id === personajeId;
        });

        if (!personaje) {
            contenedor.innerHTML = '<p class="mensaje-cargando">Personaje no encontrado. <a href="index.html">Volver</a></p>';
            return;
        }

        document.title = personaje.name;

      
        mostrarDetalle(personaje, contenedor);

    } catch (error) {
        console.error('Error:', error);
        contenedor.innerHTML = '<p class="mensaje-cargando">Error al cargar.</p>';
    }
}



function mostrarDetalle(personaje, contenedor) {

  
    let coloresCasa = {
        'Gryffindor': '#c41e3a',
        'Slytherin':  '#1a6b3c',
        'Hufflepuff': '#d4a017',
        'Ravenclaw':  '#1b3a8c'
    };
    let colorCasa = coloresCasa[personaje.house] || '#ccc';

    let madera   = personaje.wand && personaje.wand.wood   ? personaje.wand.wood   : 'Desconocida';
    let nucleo   = personaje.wand && personaje.wand.core   ? personaje.wand.core   : 'Desconocido';
    let longitud = personaje.wand && personaje.wand.length ? personaje.wand.length + '"' : 'Desconocida';

  
    let nombresAlt = 'Ninguno';
    if (personaje.alternate_names && personaje.alternate_names.length > 0) {
        nombresAlt = personaje.alternate_names.join(', ');
    }

    contenedor.innerHTML = `
        <div class="detalle-contenedor">

            <!-- Parte de arriba: foto + datos basicos -->
            <div class="detalle-hero" style="border-left: 5px solid ${colorCasa};">

                <img class="detalle-imagen"
                     src="${personaje.image}"
                     alt="${personaje.name}"
                     onerror="this.src='https://via.placeholder.com/200x260?text=Sin+imagen'">

                <div class="detalle-info-basica">
                    <h1 class="detalle-nombre">${personaje.name}</h1>
                    <p class="detalle-casa" style="color: ${colorCasa};">
                        ${personaje.house || 'Sin casa'}
                    </p>
                    <p class="detalle-actor">Actor: ${personaje.actor || 'Desconocido'}</p>

                    <!-- Etiquetas de estado -->
                    <div style="margin-top: 12px;">
                        ${personaje.alive
                            ? '<span class="etiqueta vivo">Vivo</span>'
                            : '<span class="etiqueta muerto">Fallecido</span>'}
                        ${personaje.hogwartsStudent ? '<span class="etiqueta estudiante">Estudiante</span>' : ''}
                        ${personaje.hogwartsStaff   ? '<span class="etiqueta profesor">Profesor</span>'   : ''}
                    </div>

                    <!-- Nombres alternativos -->
                    <p class="detalle-alt-nombres">
                        <b>Otros nombres:</b> ${nombresAlt}
                    </p>
                </div>
            </div>

            <!-- Grilla con todos los datos -->
            <h2 class="detalle-subtitulo">Informacion personal</h2>
            <div class="detalle-grilla">
                ${datoDetalle('Especie',        personaje.species     || 'Desconocida')}
                ${datoDetalle('Genero',         personaje.gender      || 'Desconocido')}
                ${datoDetalle('Ascendencia',    personaje.ancestry    || 'Desconocida')}
                ${datoDetalle('Color de ojos',  personaje.eyeColour   || 'Desconocido')}
                ${datoDetalle('Color de cabello', personaje.hairColour || 'Desconocido')}
                ${datoDetalle('Patronus',       personaje.patronus    || 'Ninguno')}
                ${datoDetalle('Fecha de nacimiento', personaje.dateOfBirth || 'Desconocida')}
                ${datoDetalle('Año de nacimiento',   personaje.yearOfBirth || 'Desconocido')}
            </div>

            <!-- Seccion de la varita -->
            <h2 class="detalle-subtitulo">Varita magica</h2>
            <div class="detalle-grilla">
                ${datoDetalle('Madera',   madera)}
                ${datoDetalle('Nucleo',   nucleo)}
                ${datoDetalle('Longitud', longitud)}
            </div>

        </div>
    `;
}




function datoDetalle(etiqueta, valor) {
    return `
        <div class="modal-dato">
            <div class="modal-dato-etiqueta">${etiqueta}</div>
            <div class="modal-dato-valor">${valor}</div>
        </div>
    `;
}


cargarDetalle();
