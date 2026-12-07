
const catalogoGrid = document.querySelector('.catalogo__grid')
const inputBuscar = document.querySelector('#buscar-disco')
const filtros = document.querySelectorAll('.catalogo__filtro')
const selectOrdenar = document.querySelector('#ordenar-discos')
const numeroResultados = document.querySelector('#numero-resultados')
const totalDiscos = document.querySelector('#total-discos')
const totalArtistas = document.querySelector('#total-artistas')
const mensajeVacio = document.querySelector('.catalogo__vacio')

let discos = []
let discosFiltrados = []
let generoSeleccionado = 'todos'

async function cargarDiscos() {
    discos = [...datosDiscos]
    discosFiltrados = [...discos]
    actualizarInformacion()
    mostrarDiscos()
    procesarBusquedaURL()
}

function actualizarInformacion() {
    totalDiscos.textContent = discos.length

    const artistas = new Set(
        discos.map(disco => disco.artista)
    )

    totalArtistas.textContent = artistas.size
}

function crearCard(disco) {
    const card = document.createElement('article')
    card.classList.add('catalogo-card')
    card.dataset.id = `${disco.id}`

    card.innerHTML = `
        <div class="catalogo-card__imagen-contenedor">
            <img
                src="${disco.imagen}"
                alt="${disco.album} de ${disco.artista}"
                class="catalogo-card__imagen"
                loading="lazy"
            >
            <div class="catalogo-card__overlay">
                <button
                    type="button"
                    class="catalogo-card__ver"
                    data-id="${disco.id}"
                >
                    Ver disco
                </button>
            </div>
        </div>
        <div class="catalogo-card__informacion">
            <p class="catalogo-card__artista">${disco.artista}</p>
            <h3 class="catalogo-card__titulo">${disco.album}</h3>
            <div class="catalogo-card__footer">
                <p class="catalogo-card__precio">$${disco.precio}</p>
                <button
                    type="button"
                    class="catalogo-card__carrito"
                    data-agregar-carrito="${disco.id}"
                    aria-label="Agregar ${disco.album} al carrito"
                >
                    +
                </button>
            </div>
        </div>
    `

    return card
}

function mostrarDiscos() {
    catalogoGrid.innerHTML = ''
    numeroResultados.textContent = discosFiltrados.length

    if (discosFiltrados.length === 0) {
        mensajeVacio.classList.add('show')
        return
    }

    mensajeVacio.classList.remove('show')

    discosFiltrados.forEach(disco => {
        const card = crearCard(disco)
        catalogoGrid.appendChild(card)
    })
}

function procesarBusquedaURL() {
    const parametros = new URLSearchParams(window.location.search)
    const idDisco = parametros.get('disco')
    const artista = parametros.get('artista')

    if (artista) {
        inputBuscar.value = artista
        aplicarFiltros()

        inputBuscar.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        })

        return
    }

    if (idDisco) {
        const card = document.querySelector(
            `.catalogo-card[data-id="${idDisco}"]`
        )

        if (!card) return

        card.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        })

        card.classList.add('catalogo-card--encontrado')

        setTimeout(() => {
            card.classList.remove('catalogo-card--encontrado')
        }, 2500)
    }
}

function aplicarFiltros() {
    const busqueda = inputBuscar.value.trim().toLowerCase()

    discosFiltrados = discos.filter(disco => {
        const album = disco.album.toLowerCase()
        const artista = disco.artista.toLowerCase()

        const coincideBusqueda =
            album.includes(busqueda) ||
            artista.includes(busqueda)

        const coincideGenero =
            generoSeleccionado === 'todos' ||
            disco.genero === generoSeleccionado

        return coincideBusqueda && coincideGenero
    })

    ordenarDiscos()
    mostrarDiscos()
}

function ordenarDiscos() {
    const opcion = selectOrdenar.value

    if (opcion === 'default') {
        discosFiltrados.sort((a, b) => a.id - b.id)
    }

    if (opcion === 'precio-menor') {
        discosFiltrados.sort((a, b) => a.precio - b.precio)
    }

    if (opcion === 'precio-mayor') {
        discosFiltrados.sort((a, b) => b.precio - a.precio)
    }

    if (opcion === 'album-az') {
        discosFiltrados.sort((a, b) =>
            a.album.localeCompare(b.album, 'es', {
                sensitivity: 'base'
            })
        )
    }

    if (opcion === 'artista-az') {
        discosFiltrados.sort((a, b) =>
            a.artista.localeCompare(b.artista, 'es', {
                sensitivity: 'base'
            })
        )
    }
}

inputBuscar.addEventListener('input', aplicarFiltros)

filtros.forEach(filtro => {
    filtro.addEventListener('click', () => {
        filtros.forEach(boton => {
            boton.classList.remove('active')
        })

        filtro.classList.add('active')
        generoSeleccionado = filtro.dataset.genero
        aplicarFiltros()
    })
})

selectOrdenar.addEventListener('change', aplicarFiltros)

catalogoGrid.addEventListener('click', e => {
    const botonVer = e.target.closest('.catalogo-card__ver')

    if (botonVer) {
        const id = Number(botonVer.dataset.id)
        const discoSeleccionado = discos.find(disco => disco.id === id)

        console.log('Disco seleccionado:', discoSeleccionado)
    }
})

cargarDiscos()
