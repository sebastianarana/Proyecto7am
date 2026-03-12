

let carros = [
    { id: 1,  nombre: "Ferrari 488 GTB",         marca: "Ferrari",      origen: "europeo",   año: 2020, potencia: "660 HP",  velocidad: "330 km/h", imagen: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=640&h=360&fit=crop" },
    { id: 2,  nombre: "Lamborghini Huracán",      marca: "Lamborghini",  origen: "europeo",   año: 2021, potencia: "640 HP",  velocidad: "325 km/h", imagen: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=640&h=360&fit=crop" },
    { id: 3,  nombre: "Porsche 911 GT3",          marca: "Porsche",      origen: "europeo",   año: 2022, potencia: "510 HP",  velocidad: "318 km/h", imagen: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=640&h=360&fit=crop" },
    { id: 4,  nombre: "McLaren 720S",             marca: "McLaren",      origen: "europeo",   año: 2019, potencia: "720 HP",  velocidad: "341 km/h", imagen: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=640&h=360&fit=crop" },
    { id: 5,  nombre: "Bugatti Chiron",           marca: "Bugatti",      origen: "europeo",   año: 2021, potencia: "1500 HP", velocidad: "420 km/h", imagen: "https://images.unsplash.com/photo-1566024287286-457247b70310?w=640&h=360&fit=crop" },
    { id: 6,  nombre: "Ford Mustang GT500",       marca: "Ford",         origen: "americano", año: 2020, potencia: "760 HP",  velocidad: "290 km/h", imagen: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=640&h=360&fit=crop" },
    { id: 7,  nombre: "BMW M3 Competition",       marca: "BMW",          origen: "europeo",   año: 2022, potencia: "510 HP",  velocidad: "290 km/h", imagen: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=640&h=360&fit=crop" },
    { id: 8,  nombre: "Mercedes-AMG GT R",        marca: "Mercedes",     origen: "europeo",   año: 2021, potencia: "577 HP",  velocidad: "318 km/h", imagen: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=640&h=360&fit=crop" },
    { id: 9,  nombre: "Audi R8 V10",              marca: "Audi",         origen: "europeo",   año: 2020, potencia: "620 HP",  velocidad: "331 km/h", imagen: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=640&h=360&fit=crop" },
    { id: 10, nombre: "Chevrolet Corvette C8",    marca: "Chevrolet",    origen: "americano", año: 2022, potencia: "495 HP",  velocidad: "312 km/h", imagen: "https://images.unsplash.com/photo-1541443131876-44b03de101c5?w=640&h=360&fit=crop" },
    { id: 11, nombre: "Nissan GT-R Nismo",        marca: "Nissan",       origen: "japones",   año: 2020, potencia: "600 HP",  velocidad: "315 km/h", imagen: "https://images.unsplash.com/photo-1621993202322-45703d2f31dc?w=640&h=360&fit=crop" },
    { id: 12, nombre: "Dodge Challenger Hellcat", marca: "Dodge",        origen: "americano", año: 2021, potencia: "717 HP",  velocidad: "282 km/h", imagen: "https://images.unsplash.com/photo-1567808291548-fc3ee04dbcf0?w=640&h=360&fit=crop" },
    { id: 13, nombre: "Rolls-Royce Phantom",      marca: "Rolls-Royce",  origen: "europeo",   año: 2022, potencia: "563 HP",  velocidad: "250 km/h", imagen: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=640&h=360&fit=crop" },
    { id: 14, nombre: "Bentley Continental GT",   marca: "Bentley",      origen: "europeo",   año: 2021, potencia: "542 HP",  velocidad: "318 km/h", imagen: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=640&h=360&fit=crop" },
    { id: 15, nombre: "Pagani Huayra",            marca: "Pagani",       origen: "europeo",   año: 2019, potencia: "730 HP",  velocidad: "383 km/h", imagen: "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=640&h=360&fit=crop" },
    { id: 16, nombre: "Koenigsegg Agera RS",      marca: "Koenigsegg",   origen: "europeo",   año: 2018, potencia: "1160 HP", velocidad: "447 km/h", imagen: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=640&h=360&fit=crop" },
    { id: 17, nombre: "Tesla Model S Plaid",      marca: "Tesla",        origen: "americano", año: 2022, potencia: "1020 HP", velocidad: "322 km/h", imagen: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=640&h=360&fit=crop" },
    { id: 18, nombre: "Aston Martin Vantage",     marca: "Aston Martin", origen: "europeo",   año: 2021, potencia: "510 HP",  velocidad: "314 km/h", imagen: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?w=640&h=360&fit=crop" },
    { id: 19, nombre: "Alfa Romeo Giulia GTA",    marca: "Alfa Romeo",   origen: "europeo",   año: 2021, potencia: "540 HP",  velocidad: "290 km/h", imagen: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=640&h=360&fit=crop" },
    { id: 20, nombre: "Maserati MC20",            marca: "Maserati",     origen: "europeo",   año: 2022, potencia: "630 HP",  velocidad: "325 km/h", imagen: "https://images.unsplash.com/photo-1471444928139-48c5bf5173f8?w=640&h=360&fit=crop" }
];

let contenedor = document.getElementById('contenedor-carros');




function mostrarCarros(lista) {

    contenedor.innerHTML = '';

    if (lista.length === 0) {
        contenedor.innerHTML = '<p class="mensaje-cargando">No hay carros en esta categoría.</p>';
        return;
    }

    for (let i = 0; i < lista.length; i++) {
        let carro = lista[i];

        let tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-carro';

        tarjeta.innerHTML = `
            <img class="tarjeta-imagen"
                 src="${carro.imagen}"
                 alt="${carro.nombre}"
                 onerror="this.src='https://placehold.co/400x180?text=Sin+imagen'">
            <div class="tarjeta-cuerpo">
                <p class="tarjeta-nombre">${carro.nombre}</p>
                <div class="tarjeta-info">
                    <b>Marca:</b> ${carro.marca}<br>
                    <b>Origen:</b> ${carro.origen}<br>
                    <b>Año:</b> ${carro.año}<br>
                    <b>Potencia:</b> ${carro.potencia}<br>
                    <b>Velocidad:</b> ${carro.velocidad}
                </div>
            </div>
        `;

        contenedor.appendChild(tarjeta);
    }
}


function filtrarCarros(tipo, boton) {

    let botones = document.querySelectorAll('.boton-casa');
    for (let i = 0; i < botones.length; i++) {
        botones[i].classList.remove('activo');
    }
    boton.classList.add('activo');

    if (tipo === 'todos') {
        mostrarCarros(carros);
    } else {
        let filtrados = [];
        for (let i = 0; i < carros.length; i++) {
            if (carros[i].origen === tipo) {
                filtrados.push(carros[i]);
            }
        }
        mostrarCarros(filtrados);
    }
}

mostrarCarros(carros);
