const estadoCargando = document.querySelector("#tablaEstado");
const tablaMonedas = document.querySelector("#tablaMonedas");
const tablaFechaActualizacion = document.querySelector("#tablaActualizacion");
const atribucion = document.querySelector("#tablaAtribucion");

window.datosListos.then((data) => {
  estadoCargando.classList.add("u-hidden");
  tablaMonedas.classList.remove("u-hidden");
 
  const arrMonedas = [
    { moneda: "Bitcoin", simbolo: "BTC", precio: data.bitcoin.usd },
    { moneda: "Ethereum", simbolo: "ETH", precio: data.ethereum.usd },
    { moneda: "Litecoin", simbolo: "LTC", precio: data.litecoin.usd },
  ];
 
  //tabla
  const table = document.createElement("table");

  const thead = document.createElement("thead");
  thead.innerHTML = `
      <tr>
        <th>Moneda</th>
        <th>Símbolo</th>
        <th>Precio (USD)</th>
      </tr>
    `;

  const tbody = document.createElement("tbody");
  arrMonedas.forEach(({ moneda, simbolo, precio }) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
        <td>${moneda}</td>
        <td>${simbolo}</td>
        <td>${precio}</td>
      `;
    tbody.appendChild(tr);
  });

  table.appendChild(thead);
  table.appendChild(tbody);

  tablaMonedas.innerHTML = "";
  tablaMonedas.appendChild(table);

  // Fecha
  const ahora = new Date();
  const hh = String(ahora.getHours()).padStart(2, "0");
  const mm = String(ahora.getMinutes()).padStart(2, "0");
  tablaFechaActualizacion.textContent = `Última actualización: ${hh}:${mm}`;

  // Mostrar atribución a coingeko
  atribucion.innerHTML = `Datos proporcionados por <a href="https://www.coingecko.com" target="_blank" rel="noopener noreferrer">CoinGecko</a>.`;
})
.catch((error) => {
  estadoCargando.classList.add("u-hidden");
});