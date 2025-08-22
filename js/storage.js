let historialOperaciones = [];
function obtenerCredenciales() {return listaDeUsuarios};
// localStorage.clear(); // Limpiador por si es necesario para el desarrollador

function cargarHistorial() {
  const datos = localStorage.getItem("historialOperaciones");
  if (datos) {
    historialOperaciones = JSON.parse(datos);
  } else {
    historialOperaciones = [];
    localStorage.setItem(
      "historialOperaciones",
      JSON.stringify(historialOperaciones)
    );
  }
}

function guardarHistorial() {
  localStorage.setItem(
    "historialOperaciones",
    JSON.stringify(historialOperaciones)
  );
}

let listaDeUsuarios = [];
function cargarUsuarios() {
  const datos = localStorage.getItem("listaDeUsuarios");
  if (datos) {
    listaDeUsuarios = JSON.parse(datos);
  } else {
    listaDeUsuarios = [
      {
      usuario: "usuariofalso123",
      contrasena: "clavefalsa123",
    }
  ];
    localStorage.setItem("listaDeUsuarios", JSON.stringify(listaDeUsuarios));
  }
}

// Inicialización automática
cargarHistorial();
cargarUsuarios();






//pendiente, enlazar el historial a un solo login especifico
//pendiente, agregar opcion crear usuario nuevo y eliminar usuario y contraseña del codigo por seguridad