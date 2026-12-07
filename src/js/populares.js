document.addEventListener('DOMContentLoaded', () => {
    const contenedorRanking = document.querySelector('.ranking')
    const contenedorBuscados = document.querySelector('.buscados__grid')
    const contenedorArtistas = document.querySelector('.artistas-populares__grid')
    const contenedorImperdible = document.querySelector('.imperdible__card')

    const discosPopulares = datosDiscos
        .filter(disco => disco.popularidad > 0)
        .sort((a, b) => a.popularidad - b.popularidad)

    function mostrarTopVinyl() {
        if (!contenedorRanking) {
            return
        }

        contenedorRanking.innerHTML = ''

        const topTres = discosPopulares.slice(0, 3)

        topTres.forEach(disco => {
            const articulo = document.createElement('article')
            articulo.classList.add('ranking__disco')
            articulo.innerHTML = `
                <p class="ranking__numero">
                    ${String(disco.popularidad).padStart(2, '0')}
                </p>

                <img
                    src="${disco.imagen}"
                    alt="${disco.album} de ${disco.artista}"
                    class="ranking__imagen"
                >

                <div class="ranking__informacion">
                    <h3 class="ranking__album">
                        ${disco.album}
                    </h3>

                    <p class="ranking__artista">
                        ${disco.artista}
                    </p>

                    <p class="ranking__precio">
                        $${disco.precio}
                    </p>
                </div>

                <button
                    type="button"
                    class="ranking__carrito"
                    data-id="${disco.id}"
                    aria-label="Agregar ${disco.album} al carrito"
                >
                    <img
                        src="images/plus.webp"
                        alt=""
                    >
                </button>
            `

            contenedorRanking.appendChild(articulo)
        })
    }

    function mostrarMasBuscados() {
        if (!contenedorBuscados) {
            return
        }

        contenedorBuscados.innerHTML = ''

        const masBuscados = discosPopulares.slice(3, 7)
        masBuscados.forEach(disco => {
            const articulo = document.createElement('article')
            articulo.classList.add('popular-card')
            articulo.innerHTML = `
                <div class="popular-card__imagen-contenedor">
                    <img
                        src="${disco.imagen}"
                        alt="${disco.album} de ${disco.artista}"
                        class="popular-card__imagen"
                        loading="lazy"
                    >
                </div>

                <h3 class="popular-card__titulo">
                    ${disco.album}
                </h3>

                <p class="popular-card__artista">
                    ${disco.artista}
                </p>

                <div class="popular-card__footer">
                    <p class="popular-card__precio">
                        $${disco.precio}
                    </p>

                    <button
                        type="button"
                        class="popular-card__carrito"
                        data-id="${disco.id}"
                        aria-label="Agregar ${disco.album} al carrito"
                    >
                        <img
                            src="images/plus.webp"
                            alt=""
                        >
                    </button>
                </div>
            `

            contenedorBuscados.appendChild(articulo)
        })
    }

    function mostrarArtistas() {
        if (!contenedorArtistas) {
            return
        }

        contenedorArtistas.innerHTML = ''

        const artistas = []
        discosPopulares.forEach(disco => {
            const artistaExistente = artistas.find(artista => {
                return artista.nombre === disco.artista
            })

            if (!artistaExistente) {
                artistas.push({
                    nombre: disco.artista,
                    imagen: disco.imagen
                })
            }
        })

        const artistasMostrar = artistas.slice(0, 4)
        artistasMostrar.forEach(artista => {
            const articulo = document.createElement('article');
            articulo.classList.add('artista-popular');
            articulo.innerHTML = `
                <div class="artista-popular__imagen">
                    <img
                        src="${artista.imagen}"
                        alt="${artista.nombre}"
                        loading="lazy"
                    >
                </div>

                <h3>
                    ${artista.nombre}
                </h3>

            `

            contenedorArtistas.appendChild(articulo)
        })
    }

    function mostrarImperdible() {
        if (!contenedorImperdible) {
            return
        }

        const disco = discosPopulares[0]

        if (!disco) {
            return
        }

        contenedorImperdible.innerHTML = `
            <div class="imperdible__visual">
                <div class="imperdible__vinilo"></div>

                <img
                    src="${disco.imagen}"
                    alt="${disco.album} de ${disco.artista}"
                    class="imperdible__imagen"
                    loading="lazy"
                >
            </div>

            <div class="imperdible__informacion">
                <p class="imperdible__artista">
                    ${disco.artista}
                </p>

                <h3 class="imperdible__album">
                    ${disco.album}
                </h3>

                <p class="imperdible__descripcion">
                    Uno de los discos favoritos de Vinyl House
                    y una pieza que no puede faltar en tu colección.
                </p>

                <div class="imperdible__etiquetas">
                    <span>Vinyl</span>
                    <span>Popular</span>
                </div>

                <div class="imperdible__footer">
                    <p class="imperdible__precio">
                        $${disco.precio}
                    </p>

                    <a
                        href="discos.html"
                        class="imperdible__boton"
                    >
                        Ver disco

                        <span>→</span>
                    </a>
                </div>
            </div>
        `
    }

    function obtenerDisco(id) {
        return datosDiscos.find(disco => {
            return disco.id === id
        })
    }

    if (contenedorRanking) {
        contenedorRanking.addEventListener('click', e => {
            const boton = e.target.closest('.ranking__carrito')

            if (!boton) {
                return
            }
        })
    }

    if (contenedorBuscados) {
        contenedorBuscados.addEventListener('click', e => {
            const boton = e.target.closest('.popular-card__carrito')

            if (!boton) {
                return
            }
        })
    }

    mostrarTopVinyl();
    mostrarMasBuscados();
    mostrarArtistas();
    mostrarImperdible();
})