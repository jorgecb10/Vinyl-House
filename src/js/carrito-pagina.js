document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.querySelector('#carrito-productos')
    const cantidad = document.querySelector('#carrito-cantidad')
    const resumenCantidad = document.querySelector('#resumen-cantidad')
    const resumenTotal = document.querySelector('#resumen-total')
    const botonVaciar = document.querySelector('#vaciar-carrito')
    const botonFinalizar = document.querySelector('#finalizar-compra')
    const formatoPrecio = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })

    function mostrarCarrito() {
        const productos = window.VinylCarrito.obtenerProductos()
        contenedor.innerHTML = ''
        let subtotal = 0
        let totalProductos = 0

        productos.forEach(item => {
            const disco = datosDiscos.find(disco => disco.id === item.id)
            if (!disco) return

            subtotal += disco.precio * item.cantidad
            totalProductos += item.cantidad

            const articulo = document.createElement('article')
            articulo.className = 'carrito-producto'
            articulo.innerHTML = `
                <img class="carrito-producto__imagen" src="${disco.imagen}" alt="">
                <div class="carrito-producto__informacion">
                    <h3 class="carrito-producto__titulo"></h3>
                    <p class="carrito-producto__artista"></p>
                    <p class="carrito-producto__precio">${formatoPrecio.format(disco.precio)}</p>
                    <div class="carrito-producto__cantidad">
                        <button type="button" data-accion="restar" data-id="${disco.id}">−</button>
                        <span>${item.cantidad}</span>
                        <button type="button" data-accion="sumar" data-id="${disco.id}">+</button>
                    </div>
                </div>
                <div class="carrito-producto__derecha">
                    <button type="button" class="carrito-producto__eliminar" data-accion="eliminar" data-id="${disco.id}" aria-label="Eliminar disco">×</button>
                    <strong>${formatoPrecio.format(disco.precio * item.cantidad)}</strong>
                </div>
            `

            articulo.querySelector('.carrito-producto__titulo').textContent = disco.album
            articulo.querySelector('.carrito-producto__artista').textContent = disco.artista
            contenedor.appendChild(articulo)
        })

        if (productos.length === 0) {
            contenedor.innerHTML = `
                <div class="pagina-carrito__vacio">
                    <span>♫</span>
                    <h3>Tu carrito está vacío</h3>
                    <p>Agrega algunos discos para comenzar tu colección.</p>
                    <a href="discos.html">Explorar discos →</a>
                </div>
            `
        }

        cantidad.textContent = `${totalProductos} ${totalProductos === 1 ? 'producto' : 'productos'}`
        resumenCantidad.textContent = totalProductos
        resumenTotal.textContent = formatoPrecio.format(subtotal)
        botonVaciar.disabled = productos.length === 0
        botonFinalizar.disabled = productos.length === 0
    }

    contenedor.addEventListener('click', e => {
        const boton = e.target.closest('[data-accion]')
        if (!boton) return

        const id = Number(boton.dataset.id)
        const accion = boton.dataset.accion

        if (accion === 'sumar') window.VinylCarrito.cambiarCantidad(id, 1)
        if (accion === 'restar') window.VinylCarrito.cambiarCantidad(id, -1)
        if (accion === 'eliminar') window.VinylCarrito.eliminarProducto(id)
    })

    botonVaciar.addEventListener('click', () => {
        window.VinylCarrito.vaciarCarrito()
    })

    botonFinalizar.addEventListener('click', () => {
        alert('La compra en línea estará disponible próximamente.')
    })

    document.addEventListener('carritoActualizado', mostrarCarrito)
    mostrarCarrito()
})