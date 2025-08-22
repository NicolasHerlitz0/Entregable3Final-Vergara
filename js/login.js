const inputUsuario = document.querySelector("#inputUsuario");
const inputContrasena = document.querySelector("#inputContrasena");
const btnLogin = document.querySelector("#btnLogin");
const divBloqueLogin = document.querySelector("#bloqueDeLogin");
const divBloqueOperaciones = document.querySelector("#bloqueOperaciones");
const mensajeBienvenida = document.querySelector("#mensajeBienvenida");
const btnCerrarSesion = document.querySelector("#cierreDeSesion");

let listaDeUsuariosLogin = obtenerCredenciales();
let listaDeUsuariosLoginDescargada = listaDeUsuariosLogin[0];

btnLogin.addEventListener("click", () => {
  const user = inputUsuario.value.trim();
  const pass = inputContrasena.value.trim();

  if (
    user === listaDeUsuariosLoginDescargada.usuario &&
    pass === listaDeUsuariosLoginDescargada.contrasena
  ) {
    divBloqueLogin.classList.add("u-hidden");
    divBloqueOperaciones.classList.remove("u-hidden");
    mensajeBienvenida.textContent = `Bienvenido, ${listaDeUsuariosLoginDescargada.usuario}!`;
    mensajeBienvenida.style.textAlign = "center";
    Toastify({
      text: "Login exitoso!",
      duration: 2500,
      gravity: "top",
      position: "right",
      style: { background: "green" },
    }).showToast();
  } else {
    Toastify({
      text: "Usuario o contraseña incorrectos",
      duration: 2500,
      gravity: "top",
      position: "right",
      style: { background: "red" },
    }).showToast();
    inputContrasena.value = "";
  }
});

btnCerrarSesion.addEventListener("click", () => {
  divBloqueLogin.classList.remove("u-hidden");
  divBloqueOperaciones.classList.add("u-hidden");
  mensajeBienvenida.textContent = "";
    inputUsuario.value = "";
    inputContrasena.value = "";
    Toastify({
      text: "Cierre de sesión exitoso",
      duration: 2500,
      gravity: "top",
      position: "right",
      style: { background: "blue" },
    }).showToast();

});


