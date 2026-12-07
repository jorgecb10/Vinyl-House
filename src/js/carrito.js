
document.addEventListener('DOMContentLoaded', () => {
    const clave = 'vinylHouseCarrito'
    const botonCarrito = document.querySelector('#carrito')
    let temporizadorNotificacion
    let carrito = []

    try {
        const guardado = JSON.parse(localStorage.getItem(clave)) || []

        if (Array.isArray(guardado)) {
            carrito = guardado.filter(item =>
                Number.isInteger(item.id) &&
                Number.isInteger(item.cantidad) &&
                item.cantidad > 0 &&
                datosDiscos.some(disco => disco.id === item.id)
            )
        }
    } catch (error) {
        carrito = []
    }

    function guardarCarrito() {
        try {
            localStorage.setItem(clave, JSON.stringify(carrito))
        } catch (error) {
            console.warn('No se pudo guardar el carrito')
        }

        actualizarIndicador()
        document.dispatchEvent(new CustomEvent('carritoActualizado'))
    }

    function actualizarIndicador() {
        if (!botonCarrito) return

        let indicador = botonCarrito.querySelector('.carrito-indicador')

        if (!indicador) {
            indicador = document.createElement('span')
            indicador.className = 'carrito-indicador'
            botonCarrito.appendChild(indicador)
        }

        const cantidad = carrito.reduce((total, item) => total + item.cantidad, 0)

        indicador.textContent = cantidad > 99 ? '99+' : cantidad
        indicador.hidden = cantidad === 0
    }

    function mostrarNotificacion(disco) {
        let notificacion = document.querySelector('.carrito-notificacion')

        if (!notificacion) {
            notificacion = document.createElement('div')
            notificacion.className = 'carrito-notificacion'
            notificacion.setAttribute('role', 'status')
            notificacion.setAttribute('aria-live', 'polite')
            document.body.appendChild(notificacion)
        }

        notificacion.textContent = `${disco.album} agregado al carrito`

        clearTimeout(temporizadorNotificacion)
        notificacion.classList.remove('show')

        requestAnimationFrame(() => {
            notificacion.classList.add('show')
        })

        temporizadorNotificacion = setTimeout(() => {
            notificacion.classList.remove('show')
        }, 3000)
    }

    function agregarProducto(id) {
        const disco = datosDiscos.find(disco => disco.id === id)
        if (!disco) return

        const producto = carrito.find(item => item.id === id)

        if (producto) {
            producto.cantidad++
        } else {
            carrito.push({ id, cantidad: 1 })
        }

        guardarCarrito()
        mostrarNotificacion(disco)
    }

    document.addEventListener('click', e => {
        const boton = e.target.closest(
            '[data-agregar-carrito], .catalogo-card__carrito, .ranking__carrito, .popular-card__carrito'
        )

        if (!boton) return

        const id = Number(boton.dataset.agregarCarrito || boton.dataset.id)

        if (Number.isInteger(id)) {
            agregarProducto(id)
        }
    })

    window.VinylCarrito = {
        obtenerProductos: () => carrito.map(item => ({ ...item })),

        cambiarCantidad(id, cambio) {
            const producto = carrito.find(item => item.id === id)
            if (!producto) return

            producto.cantidad += cambio

            if (producto.cantidad <= 0) {
                carrito = carrito.filter(item => item.id !== id)
            }

            guardarCarrito()
        },

        eliminarProducto(id) {
            carrito = carrito.filter(item => item.id !== id)
            guardarCarrito()
        },

        vaciarCarrito() {
            carrito = []
            guardarCarrito()
        }
    }

    actualizarIndicador()
})
