let url = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,litecoin&vs_currencies=usd';

window.datosObtenidos = [];
function getDatos() { 
    return fetch(url)
        .then((response) => response.json())
        .catch(() => {
            console.log('Error al obtener los datos desde la API, se cargan datos por defecto.');
            return fetch("DatosDefault.json").then(r => r.json())})
        //.finally(() => console.log('Datos obtenidos correctamente.'))  // ¿que puedo hacer con este finally como buena práctica?
    }

window.datosListos = getDatos().then(data => {
    window.datosObtenidos = data;
    return window.datosObtenidos;
});
