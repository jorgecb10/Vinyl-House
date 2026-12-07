document.addEventListener('DOMContentLoaded', () => {
    const contenedorViniles = document.querySelector('.viniles')

    function cargarDiscos() {
        const destacados = datosDiscos
            .filter(disco => disco.destacado > 0)
            .sort((a, b) => a.destacado - b.destacado)

        mostrarDiscos(destacados)
    }

    function mostrarDiscos(discos) {
        discos.forEach(disco => {
            const vinil = document.createElement('article')

            vinil.classList.add('vinil')

            vinil.innerHTML = `
                <img src="${disco.imagen}" alt="${disco.album} de ${disco.artista}" class="vinil__imagen">

                <div class="vinil__informacion">
                    <p class="vinil__artista">
                        ${disco.artista}
                    </p>

                    <h3 class="vinil__titulo">
                        ${disco.album}
                    </h3>

                    <p class="vinil__precio">
                        $${disco.precio}
                    </p>
                </div>
            `

            contenedorViniles.appendChild(vinil)
        })
    }

    cargarDiscos()
})