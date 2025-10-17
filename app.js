const formulario = document.getElementById("formulario");
const mensaje = document.querySelector(".mensaje");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const edad = document.getElementById("edad");
  const pais = document.getElementById("pais");

  nombre.style.border = "";
  correo.style.border = "";
  edad.style.border = "";
  pais.style.border = "";

  mensaje.textContent = "";

  let hayVacios = false;

  if (nombre.value.trim() === "") {
    nombre.style.border = "2px solid red";
    hayVacios = true;
  }

  if (correo.value.trim() === "") {
    correo.style.border = "2px solid red";
    hayVacios = true;
  }

  if (edad.value === "") {
    edad.style.border = "2px solid red";
    hayVacios = true;
  }

  if (pais.value === "") {
    pais.style.border = "2px solid red";
    hayVacios = true;
  }

  if (hayVacios) {
    mensaje.textContent = "Se te pide que llenes los campos.";
    mensaje.style.color = "red";
  } else {
    mensaje.textContent = "Formulario correcto";
    mensaje.style.color = "green";
  }
});
