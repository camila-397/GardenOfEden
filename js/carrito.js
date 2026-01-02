const botones = document.querySelectorAll(".agregarCarrito");
const listaCompras = document.getElementById("listaCarrito");
const numeroCarrito = document.getElementById("contador-carrito");
const totalPagarElemento = document.getElementById("total-pagar");

let carrito = [];

const btnCarrito = document.querySelector(".icon_cart");
const carritoSection = document.querySelector(".carrito");


btnCarrito.addEventListener("click", (e) => {
    carritoSection.classList.toggle("activo");
});


botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const card = boton.closest(".desc_featured, .desc_products");
        const title = card.querySelector(".card-title").textContent;
        const priceText = card.querySelector(".card-price").textContent;
        const price = parseFloat(priceText.replace(/[^0-9.]/g, ""));

        
    
        const existente = carrito.find(item => item.title === title);
        
        if (existente) {
            existente.cantidad += 1;
        } else {
            carrito.push({ title, price, cantidad: 1 });
        }
        actualizarCarrito();
    });
});

function actualizarCarrito() {
    listaCompras.innerHTML = "";
    
    carrito.forEach(producto => {
        const item = document.createElement("li");
        item.innerHTML = `
        ${producto.title} - $${producto.price.toFixed(2)}
        <div>
           <button class="btn_mas">+</button>
           <span class="cantidad">${producto.cantidad}</span>
           <button class="btn_menos">-</button>
        </div>
        `;

        // Botón mas
        item.querySelector(".btn_mas").addEventListener("click", () => {
            producto.cantidad += 1;
            actualizarCarrito();
        });
        
        // Botón menos
        item.querySelector(".btn_menos").addEventListener("click", () => {
            producto.cantidad -= 1;
            if (producto.cantidad <= 0) {
                carrito = carrito.filter(p => p !== producto);
            }
            actualizarCarrito();
        });

        listaCompras.appendChild(item);
    });
    
    // Actualiza contador de items
    const totalCantidad = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    numeroCarrito.textContent = totalCantidad;
    
    // Calcula total a pagar
    const total = carrito.reduce((sum, item) => sum + item.price * item.cantidad, 0);
    totalPagarElemento.textContent = total.toFixed(2);
}



// Botón Vaciar
document.getElementById("eliminarCompra").addEventListener("click", () => {
    if (carrito.length === 0) {
        alert("The cart is already empty.");
        return;
    }
    
    if (confirm("Are you sure you want to clear your cart?")) {
        carrito = [];
        actualizarCarrito();
        alert("🗑️ Cart cleared.");
    }
});


// Botón WhatsApp
document.getElementById("finalizarCompra").addEventListener("click", () => {
    if (carrito.length === 0) {
        alert("The cart is empty.");
        return;
    }

    let numeroDuenio = "3187302078";
    let mensaje = "Hello, I would like to purchase the following products:\n\n";

    carrito.forEach(item => {
        mensaje += `- ${item.title} (x${item.cantidad}) = $${(item.price * item.cantidad).toFixed(2)}\n`;
    });
    
    const total = carrito.reduce((sum, item) => sum + item.price * item.cantidad, 0);
    mensaje += `\nTotal: $${total.toFixed(2)}\n Thank you.`;
    
    let url = `https://wa.me/${numeroDuenio}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
});