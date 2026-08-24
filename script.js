const numeroWhatsapp = "573232421879"; // pon aquí tu número real

// ---------- ESTRUCTURA DE DATOS ----------

const categorias = [
  {
    id: "mujer",
    nombre: "Mujer",
    imagen: "imagenes/categoria-belleza.png",
    proximamente: false,
    subcategorias: [
      { id: "belleza", nombre: "Belleza", imagen: "imagenes/categoria-belleza.png" },
    ],
  },
  { id: "hombre", nombre: "Hombre", imagen: "imagenes/categoria-belleza.png", proximamente: true, subcategorias: [] },
  { id: "nino", nombre: "Niño", imagen: "imagenes/categoria-belleza.png", proximamente: true, subcategorias: [] },
  { id: "hogar", nombre: "Cosas del hogar", imagen: "imagenes/categoria-belleza.png", proximamente: true, subcategorias: [] },
  { id: "tecnologia", nombre: "Tecnología", imagen: "imagenes/categoria-belleza.png", proximamente: true, subcategorias: [] },
  { id: "electrodomesticos", nombre: "Electrodomésticos", imagen: "imagenes/categoria-belleza.png", proximamente: true, subcategorias: [] },
];

const productos = [
  { nombre: "Delineador de labios", precio: 15000, imagen: "imagenes/delineador-de-labios.png", subcategoria: "belleza" },
  { nombre: "Iluminador", precio: 20000, imagen: "imagenes/iluminadores-con-forma.png", subcategoria: "belleza" },
  { nombre: "Labial líquido", precio: 18000, imagen: "imagenes/labiales-liquidos.png", subcategoria: "belleza" },
  { nombre: "Lip gloss", precio: 12000, imagen: "imagenes/lip-gloss.png", subcategoria: "belleza" },
  { nombre: "Pestañina", precio: 22000, imagen: "imagenes/pestañina.png", subcategoria: "belleza" },
  { nombre: "Polvos compactos", precio: 25000, imagen: "imagenes/polvos-compactos.png", subcategoria: "belleza" },
  { nombre: "Set pomos y esponjas", precio: 17000, imagen: "imagenes/pomos-y-esponjas.png", subcategoria: "belleza" },
  { nombre: "Power blush", precio: 19000, imagen: "imagenes/power-blush.png", subcategoria: "belleza" },
];

let categoriaActual = null;

// ---------- PANTALLA 1: CATEGORÍAS ----------

function mostrarCategorias() {
  const grid = document.getElementById("pantalla-categorias");
  grid.innerHTML = '<div class="grid-categorias" id="grid-cat"></div>';
  const contenedor = document.getElementById("grid-cat");

  categorias.forEach(cat => {
    const div = document.createElement("div");
    div.className = "categoria" + (cat.proximamente ? " proximamente" : "");
    div.innerHTML = `
      <img src="${cat.imagen}" alt="${cat.nombre}">
      <p>${cat.nombre}</p>
      ${cat.proximamente ? '<span class="etiqueta-proximamente">Próximamente</span>' : ""}
    `;
    if (!cat.proximamente) {
      div.addEventListener("click", () => mostrarSubcategorias(cat));
    }
    contenedor.appendChild(div);
  });

  document.getElementById("pantalla-categorias").style.display = "block";
  document.getElementById("pantalla-subcategorias").style.display = "none";
  document.getElementById("pantalla-productos").style.display = "none";
}

// ---------- PANTALLA 2: SUBCATEGORÍAS ----------

function mostrarSubcategorias(categoria) {
  categoriaActual = categoria;
  const contenedor = document.getElementById("grid-subcategorias");
  contenedor.innerHTML = "";

  categoria.subcategorias.forEach(sub => {
    const div = document.createElement("div");
    div.className = "categoria";
    div.innerHTML = `
      <img src="${sub.imagen}" alt="${sub.nombre}">
      <p>${sub.nombre}</p>
    `;
    div.addEventListener("click", () => mostrarProductosPorSubcategoria(sub));
    contenedor.appendChild(div);
  });

  document.getElementById("pantalla-categorias").style.display = "none";
  document.getElementById("pantalla-subcategorias").style.display = "block";
  document.getElementById("pantalla-productos").style.display = "none";
}

document.getElementById("btn-volver-sub").addEventListener("click", mostrarCategorias);

// ---------- PANTALLA 3: PRODUCTOS ----------

function mostrarProductosPorSubcategoria(subcategoria) {
  const lista = productos.filter(p => p.subcategoria === subcategoria.id);
  renderProductos(lista);
  document.getElementById("pantalla-categorias").style.display = "none";
  document.getElementById("pantalla-subcategorias").style.display = "none";
  document.getElementById("pantalla-productos").style.display = "block";
}

function renderProductos(lista) {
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

document.getElementById("btn-volver-prod").addEventListener("click", () => {
  if (categoriaActual) {
    mostrarSubcategorias(categoriaActual);
  } else {
    mostrarCategorias();
  }
});

document.getElementById("buscador").addEventListener("input", (e) => {
  const texto = e.target.value.toLowerCase();
  const filtrados = productos.filter(p => p.nombre.toLowerCase().includes(texto));
  renderProductos(filtrados);
});

// ---------- MODAL DE IMAGEN ----------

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

// ---------- INICIO ----------

mostrarCategorias();