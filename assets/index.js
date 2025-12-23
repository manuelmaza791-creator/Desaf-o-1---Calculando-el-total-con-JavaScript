precio = 400000

precioSpan = document.querySelector(".precio-inicial");
precioSpan.innerHTML = precio


const botonincrementar = document.querySelector(".incrementar");

const botondecrementar = document.querySelector(".decrementar");

const cantidadSpan = document.querySelector(".cantidad");

const totalSpan = document.querySelector(".valor-total");
let cantidad = 0;

function actualizarTotal() {
    totalSpan.innerHTML = precio * Number(cantidadSpan.innerHTML);
}

botonincrementar.addEventListener("click", function() {
let cantidad = Number(cantidadSpan.innerHTML);
cantidad = cantidad + 1;
cantidadSpan.innerHTML = cantidad;
actualizarTotal();
})

botondecrementar.addEventListener("click", function() {
    let cantidad = Number(cantidadSpan.innerHTML);
    if (cantidad > 0) {
        cantidad = cantidad -1;
        cantidadSpan.innerHTML = cantidad;
        actualizarTotal();
    }
})




