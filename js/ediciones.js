/* Datos de las ediciones de La Extraordinaria.
   Los usan la portada (index.html), el lector de la revista (lector.html)
   y los pasatiempos (pasatiempos.html), así que solo hay que cambiarlos aquí. */

/* EDICIONES: la más nueva, arriba del todo. Para añadir una, copia el bloque
   y cambia los datos. Si "enlace" está vacío (""), sale como próxima edición.
   "enlace" es el PDF; la web lo abre dentro de su propio lector (lector.html). */
const EDICIONES = [
  {
    numero: 1,
    fecha: "Diciembre de 2026", corta: "12/2026",
    sale: "2026-12-21T14:00:00+01:00",   // hasta esta hora no se puede abrir (hora de España)
    titulo: "Querido Papá Noel: solo te pido un 5",
    descripcion: "El primer número llega con gorro de Papá Noel. Upi y Moka se despiden en la cafetería antes de las vacaciones, y entre medias te explicamos la nueva Normativa de Evaluación para que enero te pille con la lección aprendida.",
    dentro: ["Bingo de exámenes", "Cómic de Moka y Upi", "Ranking del terror", "Manual de supervivencia", "Películas navideñas", "152 asociaciones", "Ferias de Empleo", "La Liga UPM", "Pasatiempos"],
    portada: "img/portada-01.jpg",
    textoPortada: "Portada: Upi y Moka, con gorros de Papá Noel, decoran un árbol de Navidad",
    enlace: "ediciones/La_Extraordinaria_Edicion_1_Diciembre_2026.pdf",
    tamano: "17 MB",
    pasatiempos: "pasatiempos.html",
    /* Enlaces que solo existen en la web (lector.html), encima de la revista.
       pagina: número de página. rect: [izquierda, arriba, derecha, abajo] en puntos del PDF
       (la página mide 595 × 842). redondo: true para los circulitos. */
    extras: [
      { pagina: 5, rect: [552.8, 151.1, 593.8, 192.1], redondo: true, url: "https://www.instagram.com/daetsiaab/", nombre: "al Instagram de la Delegación de Alumnos de Agrónomos (ETSIAAB)" },
      { pagina: 5, rect: [548.5, 207.5, 589.5, 248.5], redondo: true, url: "https://www.instagram.com/daetsiiupm/", nombre: "al Instagram de la Delegación de Alumnos de Industriales (ETSII)" },
      { pagina: 5, rect: [538.5, 256.5, 579.5, 297.5], redondo: true, url: "https://www.instagram.com/daetsidi/", nombre: "al Instagram de la Delegación de Alumnos de Diseño Industrial (ETSIDI)" },
      { pagina: 5, rect: [523.5, 306.5, 564.5, 347.5], redondo: true, url: "https://www.instagram.com/daetsiinf/", nombre: "al Instagram de la Delegación de Alumnos de Informáticos (ETSIINF)" },
      { pagina: 5, rect: [468.5, 331.5, 509.5, 372.5], redondo: true, url: "https://www.instagram.com/daetsem/", nombre: "al Instagram de la Delegación de Alumnos de Edificación (ETSEM)" },
      { pagina: 5, rect: [509.5, 379.5, 550.5, 420.5], redondo: true, url: "https://www.instagram.com/archivecsdmm/", nombre: "al Instagram de la Delegación de Alumnos de Moda (CSDMM)" },
      { pagina: 5, rect: [458.5, 412.5, 499.5, 453.5], redondo: true, url: "https://www.instagram.com/daetsisi/", nombre: "al Instagram de la Delegación de Alumnos de Sistemas Informáticos (ETSISI)" },
      { pagina: 5, rect: [478.5, 456.5, 519.5, 497.5], redondo: true, url: "https://www.instagram.com/delegacion_iccp/", nombre: "al Instagram de la Delegación de Alumnos de Caminos (ETSICCP)" },
      { pagina: 5, rect: [543.1, 439.1, 584.1, 480.1], redondo: true, url: "https://www.instagram.com/damfmn/", nombre: "al Instagram de la Delegación de Alumnos de Montes (ETSIMFMN)" },
      { pagina: 5, rect: [4.0, 424.3, 45.0, 465.3], redondo: true, url: "https://www.instagram.com/delegacionaero/", nombre: "al Instagram de la Delegación de Alumnos de Aeronáutica (ETSIAE)" },
      { pagina: 5, rect: [4.5, 476.5, 45.5, 517.5], redondo: true, url: "https://www.instagram.com/da.epes/", nombre: "al Instagram de la Delegación de Alumnos de la EPES" },
      { pagina: 5, rect: [36.0, 511.5, 77.0, 552.5], redondo: true, url: "https://www.instagram.com/daetsam/", nombre: "al Instagram de la Delegación de Alumnos de Arquitectura (ETSAM)" },
      { pagina: 5, rect: [8.5, 552.1, 49.5, 593.1], redondo: true, url: "https://www.instagram.com/dalum_etsist/", nombre: "al Instagram de la Delegación de Alumnos de Sistemas de Telecomunicación (ETSIST)" },
      { pagina: 5, rect: [36.0, 600.0, 77.0, 641.0], redondo: true, url: "https://www.instagram.com/estudiantesinef/", nombre: "al Instagram de la Delegación de Alumnos del INEF" },
      { pagina: 5, rect: [71.5, 640.5, 112.5, 681.5], redondo: true, url: "https://www.instagram.com/daetsitgc/", nombre: "al Instagram de la Delegación de Alumnos de Topografía (ETSITGC)" },
      { pagina: 5, rect: [61.5, 690.5, 102.5, 731.5], redondo: true, url: "https://www.instagram.com/dat_etsit/", nombre: "al Instagram de la Delegación de Alumnos de Teleco (ETSIT)" },
      { pagina: 5, rect: [6.5, 708.5, 47.5, 749.5], redondo: true, url: "https://www.instagram.com/daetsime/", nombre: "al Instagram de la Delegación de Alumnos de Minas y Energía (ETSIME)" },
      { pagina: 5, rect: [88.5, 731.0, 129.5, 772.0], redondo: true, url: "https://www.instagram.com/da.etsin/", nombre: "al Instagram de la Delegación de Alumnos de Navales (ETSIN)" },
      { pagina: 17, rect: [36, 188, 287, 306], url: "https://foro.satelec.etsit.upm.es/", nombre: "a la web de Satelec, el foro de empleo de Teleco (ETSIT)" },
      { pagina: 17, rect: [296, 188, 548, 306], url: "https://eventos.upm.es/145093/detail/wavelink-donde-teleco-campus-sur-se-encuentra-con-las-empresas.html", nombre: "a la página de WaveLink, la feria de empleo de la ETSIST" },
      { pagina: 17, rect: [296, 316, 548, 433], url: "https://tryit.upm.es/", nombre: "a la web del congreso Try IT! (ETSIINF)" },
      { pagina: 17, rect: [296, 444, 548, 562], url: "https://aeroempleo.etsiae.upm.es/", nombre: "a la web de AeroEmpleo, la feria de empleo de la ETSIAE" },
      { pagina: 17, rect: [36, 571, 287, 690], url: "https://induforum.com/", nombre: "a la web de Induforum, la feria de empleo de Industriales (ETSII)" },
      { pagina: 20, rect: [11, 110, 590, 378], url: "pasatiempos.html#crucigrama", nombre: "a los pasatiempos online, para hacer el crucigrama", sitio: "Pasatiempos de La Extraordinaria" },
      { pagina: 20, rect: [20, 385, 585, 620], url: "pasatiempos.html#crucigrama", nombre: "a los pasatiempos online, para hacer el crucigrama", sitio: "Pasatiempos de La Extraordinaria" },
      { pagina: 21, rect: [4, 53, 296, 470], url: "pasatiempos.html#sopa", nombre: "a los pasatiempos online, para hacer la sopa de letras", sitio: "Pasatiempos de La Extraordinaria" },
      { pagina: 21, rect: [287, 53, 584, 330], url: "pasatiempos.html#sudoku", nombre: "a los pasatiempos online, para hacer el sudoku", sitio: "Pasatiempos de La Extraordinaria" },
      { pagina: 21, rect: [21, 470, 585, 603], url: "pasatiempos.html#palabras", nombre: "a los pasatiempos online, para hacer las palabras del día", sitio: "Pasatiempos de La Extraordinaria" }
    ]
  },
  {
    numero: 2,
    fecha: "Próximamente",
    titulo: "La segunda edición se está cocinando",
    descripcion: "Upi ya tiene veinte ideas, tres posibles títulos y ningún plan. Moka ha pedido que se las cuente después del café, y van por el cuarto. De momento solo se han puesto de acuerdo en una cosa: que llegue cuando la biblioteca esté a rebosar, en la cafetería ya solo se pida café con hielo y los apuntes huelan un poco a crema solar. Echa cuentas.",
    dentro: [], portada: "", enlace: ""
  }
];
