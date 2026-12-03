// ===== Datos =====
const API_URL = "https://dummyjson.com/products/category/groceries?limit=12";
const TASA = 1200; // pesos por dólar (valor fijo de referencia, se puede cambiar)
const TRADUCCIONES = {
  "Apple": "Manzana", "Beef Steak": "Bife de res", "Cat Food": "Alimento para gatos",
  "Chicken Meat": "Carne de pollo", "Cooking Oil": "Aceite de cocina", "Cucumber": "Pepino",
  "Dog Food": "Alimento para perros", "Eggs": "Huevos", "Fish Steak": "Filete de pescado",
  "Green Bell Pepper": "Pimiento verde", "Green Chili Pepper": "Ají verde", "Honey Jar": "Frasco de miel",
  "Ice Cream": "Helado", "Juice": "Jugo", "Kiwi": "Kiwi", "Lemon": "Limón", "Milk": "Leche",
  "Mulberry": "Mora", "Nescafe Coffee": "Café Nescafé", "Potatoes": "Papas",
  "Protein Powder": "Proteína en polvo", "Red Onions": "Cebollas rojas", "Rice": "Arroz",
  "Soft Drinks": "Gaseosas", "Strawberry": "Frutilla", "Tissue Paper": "Pañuelos de papel", "Water": "Agua"
};
let productos = [];
let carrito = leerCarrito();

// ===== Elementos del DOM =====
const listaProductos = document.getElementById("productos-lista");
const contador = document.getElementById("cart-count");
const listaCarrito = document.getElementById("carrito-items");
const totalCarrito = document.getElementById("carrito-total");
const msgCarrito = document.getElementById("carrito-msg");

// ===== Utilidades =====
function esc(texto) {
  const mapa = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(texto).replace(/[&<>"']/g, (c) => mapa[c]);
}

const dinero = (n) => n.toLocaleString("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 });

function leerCarrito() {
  try {
    return JSON.parse(localStorage.getItem("carrito")) || [];
  } catch {
    return [];
  }
}

// ===== API: traer y mostrar productos =====
async function cargarProductos() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Respuesta no válida");
    const data = await res.json();
    // traduzco el título y paso el precio de USD a pesos
    productos = data.products.map((p) => ({
      ...p,
      title: TRADUCCIONES[p.title] || p.title,
      price: Math.round(p.price * TASA),
    }));
    mostrarProductos();
  } catch (error) {
    listaProductos.innerHTML = "<p>No pudimos cargar los productos. Probá de nuevo más tarde.</p>";
    console.error(error);
  }
}

function mostrarProductos() {
  listaProductos.innerHTML = productos.map((p) => `
    <article class="card-producto">
      <img src="${esc(p.thumbnail)}" alt="${esc(p.title)}" loading="lazy">
      <h3>${esc(p.title)}</h3>
      <p class="precio">${dinero(p.price)}</p>
      <button class="btn btn-warning" data-id="${p.id}">Agregar al carrito</button>
    </article>
  `).join("");
}

// ===== Carrito =====
function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function agregar(id) {
  const existente = carrito.find((i) => i.id === id);
  if (existente) {
    existente.cantidad++;
  } else {
    const p = productos.find((prod) => prod.id === id);
    carrito.push({ id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail, cantidad: 1 });
  }
  msgCarrito.textContent = "";
  guardarCarrito();
}

function cambiarCantidad(id, cambio) {
  const item = carrito.find((i) => i.id === id);
  if (!item) return;
  item.cantidad += cambio;
  if (item.cantidad <= 0) carrito = carrito.filter((i) => i.id !== id);
  guardarCarrito();
}

function quitar(id) {
  carrito = carrito.filter((i) => i.id !== id);
  guardarCarrito();
}

function mostrarCarrito() {
  const cantidadTotal = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  const total = carrito.reduce((acc, i) => acc + i.price * i.cantidad, 0);

  contador.textContent = cantidadTotal;
  totalCarrito.textContent = dinero(total);

  if (carrito.length === 0) {
    listaCarrito.innerHTML = "<li>Tu carrito está vacío.</li>";
    return;
  }

  listaCarrito.innerHTML = carrito.map((i) => `
    <li class="item-carrito">
      <img src="${esc(i.thumbnail)}" alt="${esc(i.title)}">
      <div>
        <strong>${esc(i.title)}</strong>
        <div>${dinero(i.price)} x ${i.cantidad} = ${dinero(i.price * i.cantidad)}</div>
        <div class="item-carrito__acciones">
          <button class="btn btn-sm btn-outline-secondary" data-accion="menos" data-id="${i.id}" aria-label="Restar uno a ${esc(i.title)}">−</button>
          <span>${i.cantidad}</span>
          <button class="btn btn-sm btn-outline-secondary" data-accion="mas" data-id="${i.id}" aria-label="Sumar uno a ${esc(i.title)}">+</button>
          <button class="btn btn-sm btn-outline-danger" data-accion="quitar" data-id="${i.id}" aria-label="Eliminar ${esc(i.title)}">Eliminar</button>
        </div>
      </div>
    </li>
  `).join("");
}

listaProductos.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-id]");
  if (boton) agregar(Number(boton.dataset.id));
});

listaCarrito.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;
  const id = Number(boton.dataset.id);
  if (boton.dataset.accion === "mas") cambiarCantidad(id, 1);
  if (boton.dataset.accion === "menos") cambiarCantidad(id, -1);
  if (boton.dataset.accion === "quitar") quitar(id);
});

document.getElementById("btn-vaciar").addEventListener("click", () => {
  carrito = [];
  msgCarrito.textContent = "";
  guardarCarrito();
});

document.getElementById("btn-comprar").addEventListener("click", () => {
  if (carrito.length === 0) {
    msgCarrito.textContent = "Agregá al menos un producto para comprar.";
    return;
  }
  carrito = [];
  guardarCarrito();
  msgCarrito.textContent = "¡Gracias por tu compra! (simulación)";
});

// ===== Formulario de contacto =====
const form = document.getElementById("form-contacto");
const estado = document.getElementById("form-estado");
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function marcarError(campo, mensaje) {
  document.getElementById(`error-${campo}`).textContent = mensaje;
  document.getElementById(campo).setAttribute("aria-invalid", mensaje ? "true" : "false");
  return !mensaje;
}

function validarFormulario() {
  const nombre = form.nombre.value.trim();
  const email = form.email.value.trim();
  const mensaje = form.mensaje.value.trim();

  const okNombre = marcarError("nombre", nombre.length < 2 ? "Ingresá tu nombre (mínimo 2 letras)." : "");
  const okEmail = marcarError("email", !regexEmail.test(email) ? "Ingresá un correo válido." : "");
  const okMensaje = marcarError("mensaje", mensaje.length < 10 ? "El mensaje debe tener al menos 10 caracteres." : "");

  return okNombre && okEmail && okMensaje;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  estado.textContent = "";
  if (!validarFormulario()) return;

  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error("Error al enviar");
    estado.textContent = "¡Mensaje enviado! Gracias por escribirnos.";
    form.reset();
  } catch (error) {
    estado.textContent = "Hubo un problema al enviar. Probá de nuevo.";
  }
});

// ===== Inicio =====
mostrarCarrito();
cargarProductos();
