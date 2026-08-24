const numeroWhatsapp = "573232421879";

const productos = [
  { nombre: "Labial líquido Sky High", precio: 15000, imagen: "imagenesca/delineador-de-labios.png" },
  { nombre: "Iluminador", precio: 20000, imagen: "imagenesca/iluminadores-con-forma.png" },
  { nombre: "Lip gloss", precio: 18000, imagen: "imagenesca/labiales-liquidos.png" },
  { nombre: "Lip gloss con particulas de brillos", precio: 12000, imagen: "imagenesca/lip-gloss.png" },
  { nombre: "Pestañina", precio: 22000, imagen: "imagenesca/pestañina.png" },
  { nombre: "Polvos compactos", precio: 25000, imagen: "imagenesca/polvos-compactos.png" },
  { nombre: "Set pomos y esponjas", precio: 17000, imagen: "imagenesca/pomos-y-esponjas.png" },
  { nombre: "Power blush", precio: 19000, imagen: "imagenesca/power-blush.png" },
];

function mostrarProductos(lista) {
  const grid = document.getElementById("grid-productos");
  grid.innerHTML = "";

  lista.forEach(producto => {
    const mensaje = encodeURIComponent(`¡Lo quiero! ${producto.nombre} - $${producto.precio.toLocaleString("es-CO")}`);
    const linkWhatsapp = `https://wa.me/${numeroWhatsapp}?text=${mensaje}`;

    const card = document.createElement("div");
    card.className = "card-producto";
    card.innerHTML = `
           <img src="${producto.imagen}" alt="${producto.nombre}" onclick="ampliarImagen('${producto.imagen}')">
      <h3>${producto.nombre}</h3>
      <p>$${producto.precio.toLocaleString("es-CO")}</p>
      <a href="${linkWhatsapp}" target="_blank" class="btn-quiero">Lo quiero</a>
    `;
    grid.appendChild(card);
  });
}

document.getElementById("cat-belleza").addEventListener("click", () => {
  document.getElementById("categorias").style.display = "none";
  document.getElementById("productos").style.display = "block";
  mostrarProductos(productos);
});

document.getElementById("buscador").addEventListener("input", (e) => {
  const texto = e.target.value.toLowerCase();
  const filtrados = productos.filter(p => p.nombre.toLowerCase().includes(texto));
  mostrarProductos(filtrados);
});
document.getElementById("btn-volver").addEventListener("click", () => {
  document.getElementById("productos").style.display = "none";
  document.getElementById("categorias").style.display = "flex";
});
function ampliarImagen(src) {
  document.getElementById("imagen-ampliada").src = src;
  document.getElementById("modal-imagen").style.display = "flex";
}

document.getElementById("cerrar-modal").addEventListener("click", () => {
  document.getElementById("modal-imagen").style.display = "none";
});

document.getElementById("modal-imagen").addEventListener("click", (e) => {
  if (e.target.id === "modal-imagen") {
    document.getElementById("modal-imagen").style.display = "none";
  }
});