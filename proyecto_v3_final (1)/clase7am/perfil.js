
async function cargarPerfil() {

  
    let contenedor = document.getElementById('contenedor-perfil');

    try {

        let respuesta = await fetch('perfil.json');
        let datos = await respuesta.json();

  
        document.title = datos.nombre + ' - Mi Perfil';

        contenedor.innerHTML = construirPagina(datos);

        setTimeout(function() {
            animarHabilidades();
        }, 200);

    } catch (error) {
        console.error("Error al cargar perfil.json:", error);
        contenedor.innerHTML = '<p style="text-align:center; padding:40px; color:red;">❌ Error al cargar el perfil.</p>';
    }
}


function construirPagina(datos) {

    let html = '';

    html += construirHero(datos);
    html += construirHabilidades(datos);
    html += construirProyectos(datos);
    html += construirContacto(datos);

    return html;
}



function construirHero(datos) {
    return `
        <div class="perfil-contenedor">
            <div class="perfil-hero">

                <!-- Foto de perfil -->
                <img class="perfil-foto"
                     src="${datos.foto}"
                     alt="${datos.nombre}"
                     onerror="this.src='https://via.placeholder.com/120x120?text=Foto'">

                <!-- Información básica -->
                <div>
                    <h1 class="perfil-nombre">${datos.nombre}</h1>
                    <p class="perfil-titulo">💼 ${datos.titulo}</p>
                    <p class="perfil-ubicacion">📍 ${datos.ubicacion}</p>
                </div>
            </div>

            <!-- Descripción personal -->
            <div class="perfil-descripcion">
                <p>${datos.descripcion}</p>
            </div>
        </div>
    `;
}




function construirHabilidades(datos) {


    let filasHabilidades = '';


    datos.habilidades.forEach(function(habilidad) {

        filasHabilidades += `
            <div class="habilidad-fila">
                <span class="habilidad-nombre">${habilidad.nombre}</span>
                <div class="habilidad-barra-fondo">
                    <!-- data-nivel guarda el porcentaje para animarlo con JS -->
                    <div class="habilidad-barra-relleno"
                         data-nivel="${habilidad.nivel}">
                    </div>
                </div>
                <span class="habilidad-porcentaje">${habilidad.nivel}%</span>
            </div>
        `;
    });

    return `
        <div class="perfil-contenedor">
            <div class="perfil-tarjeta">
                <p class="perfil-titulo-seccion">🛠️ Mis Habilidades</p>
                ${filasHabilidades}
            </div>
        </div>
    `;
}




function construirProyectos(datos) {


    let tarjetasProyectos = '';

    datos.proyectos.forEach(function(proyecto) {


        let tecnologias = '';
        proyecto.tecnologias.forEach(function(tech) {
            tecnologias += `<span class="tech-etiqueta">${tech}</span>`;
        });

        tarjetasProyectos += `
            <div class="proyecto-item">
                <p class="proyecto-nombre">
                    <!-- Si tiene link, lo hago clickeable -->
                    <a href="${proyecto.link}"
                       style="color: #1a1a2e; text-decoration: none;">
                        ${proyecto.nombre} →
                    </a>
                </p>
                <p class="proyecto-descripcion">${proyecto.descripcion}</p>
                <div class="proyecto-tecnologias">
                    ${tecnologias}
                </div>
            </div>
        `;
    });

    return `
        <div class="perfil-contenedor">
            <div class="perfil-tarjeta">
                <p class="perfil-titulo-seccion">🚀 Mis Proyectos</p>
                ${tarjetasProyectos}
            </div>
        </div>
    `;
}




function construirContacto(datos) {


    let botones = '';

    if (datos.email) {
        botones += `<a href="mailto:${datos.email}" class="contacto-link">✉️ Email</a>`;
    }

    if (datos.github) {
        botones += `<a href="https://github.com/${datos.github}" target="_blank" class="contacto-link">💻 GitHub</a>`;
    }

    return `
        <div class="perfil-contenedor">
            <div class="perfil-tarjeta">
                <p class="perfil-titulo-seccion">📬 Contacto</p>
                <p style="color: #666; margin-bottom: 16px; font-size: 15px;">
                    ¿Quieres colaborar o tienes alguna pregunta? ¡Escríbeme!
                </p>
                ${botones}
            </div>

            <!-- Pie de página pequeño -->
            <p style="text-align: center; color: #bbb; font-size: 12px; padding: 30px 0;">
                Hecho con HTML, CSS y JavaScript 💛
            </p>
        </div>
    `;
}




function animarHabilidades() {

    let barras = document.querySelectorAll('.habilidad-barra-relleno');

    barras.forEach(function(barra) {
  
        let nivel = barra.getAttribute('data-nivel');

        barra.style.width = nivel + '%';
    });
}


cargarPerfil();
