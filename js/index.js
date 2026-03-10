const input = document.getElementById("inputUrl");
const boton = document.getElementById("btnAgregar");
const container = document.getElementById("contenedor");
let imagenes = [];

boton.addEventListener("click", (e) => {
  e.preventDefault();
  if (input.value != "") {
    imagenes.push(input.value);
    container.innerHTML = "";
    console.log(imagenes);

    imagenes.forEach((image) => {
      let miImage = document.createElement("img");
      miImage.classList.add("imagenes__image");
      miImage.src = image;
      container.appendChild(miImage);
    });
  } else {
    alert("Pero leiste bien?? Escribe la URL");
  }
});
