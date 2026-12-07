document.addEventListener('DOMContentLoaded', () => {
    const botonMenu = document.querySelector('.navegacion__menu');
    const navegacion = document.querySelector('.navegacion__opciones');
    const iconMenu = document.querySelector('.icon-menu');

    botonMenu.addEventListener('click', () => {
        navegacion.classList.toggle('show')
        const menuAbierto = navegacion.classList.contains('show')

        botonMenu.setAttribute(
            'aria-expanded',
            menuAbierto
        )

        iconMenu.classList.add('icono-cambiando');

        setTimeout(() => {
            iconMenu.src.includes('menu')
                ? iconMenu.src = 'images/x.webp'
                : iconMenu.src = 'images/menu.webp'
            iconMenu.classList.remove('icono-cambiando')
        }, 150)
    })

    const enlaces = document.querySelectorAll('.navegacion__opcion');

    enlaces.forEach(enlace => {
        const href = enlace.getAttribute('href')

        if (href === '#') {
            return
        }

        const urlEnlace = new URL(enlace.href)

        if (urlEnlace.pathname === window.location.pathname) {
            enlace.classList.add('active')
        }
    })
})