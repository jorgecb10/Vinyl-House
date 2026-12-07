document.addEventListener('DOMContentLoaded', () => {
    const botonBuscar = document.querySelector('.navegacion__buscar')
    const buscador = document.querySelector('.buscador')
    const formulario = document.querySelector('.buscador__formulario')
    const input = document.querySelector('.buscador__input')
    const botonCerrar = document.querySelector('.buscador__cerrar')
    const mensaje = document.querySelector('.buscador__mensaje')
    const sugerencias = document.querySelector('.buscador__sugerencias')

    let resultados = []

    botonBuscar.addEventListener('click', () => {
        buscador.classList.add('show')
        input.focus()
    })

    botonCerrar.addEventListener('click', () => {
        cerrarBuscador()
    })

    function cerrarBuscador() {
        buscador.classList.remove('show')
        input.value = ''
        mensaje.textContent = ''
        sugerencias.innerHTML = ''
        resultados = []
    }

    function normalizarTexto(texto) {
        return texto
            .toLowerCase()
            .trim()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
    }

    function obtenerArtistas() {
        const artistas = []

        datosDiscos.forEach(disco => {
            const existe = artistas.some(artista => {
                return normalizarTexto(artista) ===
                       normalizarTexto(disco.artista)
            })

            if (!existe) {
                artistas.push(disco.artista)
            }
        })

        return artistas
    }

    function buscarCoincidencias(texto) {
        const busqueda = normalizarTexto(texto)

        if (busqueda === '') {
            return []
        }

        const coincidencias = []
        const artistas = obtenerArtistas()

        artistas.forEach(artista => {
            if (
                normalizarTexto(artista)
                    .includes(busqueda)
            ) {
                coincidencias.push({
                    tipo: 'artista',
                    texto: artista,
                    artista: artista
                })
            }
        })

        datosDiscos.forEach(disco => {
            const album = normalizarTexto(disco.album)
            const artista = normalizarTexto(disco.artista)

            if (
                album.includes(busqueda) ||
                artista.includes(busqueda)
            ) {
                coincidencias.push({
                    tipo: 'disco',
                    texto: disco.album,
                    artista: disco.artista,
                    id: disco.id
                })
            }
        })

        return coincidencias
    }

    function mostrarSugerencias() {
        resultados = buscarCoincidencias(input.value)
        sugerencias.innerHTML = ''
        mensaje.textContent = ''

        if (input.value.trim() === '') {
            return
        }

        if (resultados.length === 0) {
            mensaje.textContent =
                'No encontramos coincidencias'
            return
        }

        resultados
            .slice(0, 7)
            .forEach((resultado, index) => {
                const opcion =
                    document.createElement('button')

                opcion.type = 'button'
                opcion.classList.add(
                    'buscador__sugerencia'
                )

                opcion.dataset.indice = index

                if (index === 0) {
                    opcion.classList.add('active')
                }

                if (resultado.tipo === 'artista') {
                    opcion.textContent =
                        `${resultado.texto} — Artista`
                } else {
                    opcion.textContent =
                        `${resultado.texto} — ${resultado.artista}`
                }

                sugerencias.appendChild(opcion)
            })
    }

    input.addEventListener('input', () => {
        mostrarSugerencias()
    })

    function irResultado(resultado) {
        if (!resultado) return

        if (resultado.tipo === 'artista') {
            window.location.href =
                `discos.html?artista=${encodeURIComponent(resultado.artista)}`
            return
        }

        if (resultado.tipo === 'disco') {
            window.location.href =
                `discos.html?disco=${resultado.id}`
        }
    }

    sugerencias.addEventListener('click', (e) => {
        const opcion = e.target.closest(
            '.buscador__sugerencia'
        )

        if (!opcion) return

        const indice = Number(
            opcion.dataset.indice
        )

        irResultado(
            resultados[indice]
        )
    })

    formulario.addEventListener('submit', (e) => {
        e.preventDefault()

        if (resultados.length > 0) {
            irResultado(resultados[0])
            return
        }

        mensaje.textContent =
            'No encontramos coincidencias'
    })
})