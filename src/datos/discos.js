const datosDiscos = [
    {
        id: 1,
        artista: "Travis Scott",
        album: "ASTROWORLD",
        precio: 899,
        imagen: "images/discos/astroworld.webp",
        destacado: 1,
        popularidad: 1
    },
    {
        id: 2,
        artista: "Travis Scott",
        album: "Rodeo",
        precio: 799,
        imagen: "images/discos/rodeo.webp",
        destacado: 0,
        popularidad: 10
    },
    {
        id: 3,
        artista: "Travis Scott",
        album: "UTOPIA",
        precio: 999,
        imagen: "images/discos/utopia.webp",
        destacado: 0,
        popularidad: 5
    },
    {
        id: 4,
        artista: "Travis Scott",
        album: "Birds in the Trap Sing McKnight",
        precio: 849,
        imagen: "images/discos/birds in the trap sing mcknight.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 5,
        artista: "JACKBOYS",
        album: "JACKBOYS",
        precio: 749,
        imagen: "images/discos/jackboys.webp",
        destacado: 2,
        popularidad: 0
    },
    {
        id: 6,
        artista: "JACKBOYS & Travis Scott",
        album: "JACKBOYS 2",
        precio: 899,
        imagen: "images/discos/jackboys 2.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 7,
        artista: "Kendrick Lamar",
        album: "good kid, m.A.A.d city",
        precio: 849,
        imagen: "images/discos/good kid.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 8,
        artista: "Kendrick Lamar",
        album: "DAMN.",
        precio: 899,
        imagen: "images/discos/damn.webp",
        destacado: 0,
        popularidad: 4
    },
    {
        id: 9,
        artista: "Kendrick Lamar",
        album: "Mr. Morale & The Big Steppers",
        precio: 999,
        imagen: "images/discos/mr morale & the big steppers.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 10,
        artista: "Kendrick Lamar",
        album: "GNX",
        precio: 949,
        imagen: "images/discos/gnx.webp",
        destacado: 0,
        popularidad: 8
    },
    {
        id: 11,
        artista: "Juice WRLD",
        album: "Goodbye & Good Riddance",
        precio: 749,
        imagen: "images/discos/goodbye & good riddance.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 12,
        artista: "Juice WRLD",
        album: "Death Race for Love",
        precio: 849,
        imagen: "images/discos/death race for love.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 13,
        artista: "Juice WRLD",
        album: "Legends Never Die",
        precio: 799,
        imagen: "images/discos/legends never die.webp",
        destacado: 3,
        popularidad: 2
    },
    {
        id: 14,
        artista: "Juice WRLD",
        album: "Fighting Demons",
        precio: 849,
        imagen: "images/discos/fighting demons.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 15,
        artista: "Juice WRLD",
        album: "The Party Never Ends",
        precio: 899,
        imagen: "images/discos/the party never ends.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 16,
        artista: "Don Toliver",
        album: "Heaven or Hell",
        precio: 699,
        imagen: "images/discos/heaven or hell clear.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 17,
        artista: "Don Toliver",
        album: "Love Sick",
        precio: 849,
        imagen: "images/discos/love sick.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 18,
        artista: "Don Toliver",
        album: "Hardstone Psycho",
        precio: 799,
        imagen: "images/discos/hardstone psycho 2.webp",
        destacado: 4,
        popularidad: 6
    },
    {
        id: 19,
        artista: "Don Toliver",
        album: "OCTANE",
        precio: 749,
        imagen: "images/discos/octane 2lp.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 20,
        artista: "Future",
        album: "DS2",
        precio: 749,
        imagen: "images/discos/ds2.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 21,
        artista: "Future & Metro Boomin",
        album: "WE DON'T TRUST YOU",
        precio: 899,
        imagen: "images/discos/we don´t trust you.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 22,
        artista: "Metro Boomin",
        album: "Metro Boomin Presents: A Futuristic Summa",
        precio: 899,
        imagen: "images/discos/a futuristic summa.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 23,
        artista: "21 Savage",
        album: "american dream",
        precio: 799,
        imagen: "images/discos/american dream.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 24,
        artista: "21 Savage",
        album: "i am > i was",
        precio: 749,
        imagen: "images/discos/i am i was.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 25,
        artista: "Playboi Carti",
        album: "Playboi Carti",
        precio: 749,
        imagen: "images/discos/black 1lp.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 26,
        artista: "Playboi Carti",
        album: "Die Lit",
        precio: 849,
        imagen: "images/discos/die lit.webp",
        destacado: 5,
        popularidad: 3
    },
    {
        id: 27,
        artista: "Playboi Carti",
        album: "Whole Lotta Red",
        precio: 899,
        imagen: "images/discos/whole lotta red.webp",
        destacado: 0,
        popularidad: 7
    },
    {
        id: 28,
        artista: "XXXTENTACION",
        album: "17",
        precio: 699,
        imagen: "images/discos/17.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 29,
        artista: "Lana Del Rey",
        album: "Ultraviolence",
        precio: 849,
        imagen: "images/discos/ultraviolence.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 30,
        artista: "Post Malone",
        album: "Hollywood's Bleeding",
        precio: 799,
        imagen: "images/discos/hollywods-bleding.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 31,
        artista: "Post Malone",
        album: "Twelve Carat Toothache",
        precio: 899,
        imagen: "images/discos/twelve carat toothache.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 32,
        artista: "Kanye West",
        album: "My Beautiful Dark Twisted Fantasy",
        precio: 999,
        imagen: "images/discos/my beautiful dark twisted fantasy.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 33,
        artista: "¥$",
        album: "VULTURES 1",
        precio: 799,
        imagen: "images/discos/vultures 1.webp",
        destacado: 0,
        popularidad: 0
    },
    {
        id: 34,
        artista: "Kanye West",
        album: "BULLY",
        precio: 899,
        imagen: "images/discos/bully.webp",
        destacado: 6,
        popularidad: 0
    },
    {
        id: 35,
        artista: "Olivia Rodrigo",
        album: "GUTS",
        precio: 749,
        imagen: "images/discos/guts.webp",
        destacado: 0,
        popularidad: 9
    }
];