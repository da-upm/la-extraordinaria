/* Nombres de los enlaces de la revista, para el aviso "Vas a salir de la página"
   del lector (lector.html). Si el PDF enlaza a una de estas direcciones, el aviso dice
   a dónde lleva; si no está en la lista, dice "a otra página".
   Para añadir uno: una línea nueva con una clave, el texto que se enseña y la dirección
   (la misma que tiene el enlace en el PDF; da igual http o https y la barra del final). */
const DESTINOS = {
  unete:      { nombre: "al formulario para formar parte de la revista", url: "https://forms.gle/RXgxVDG649kN6nb39" },
  encuesta:   { nombre: "al formulario para darnos tu opinión sobre la revista", url: "https://forms.gle/HjXRBF6VJ26nHAoGA" },
  erasmus:    { nombre: "a la web de Erasmus de la UPM", url: "https://www.upm.es/erasmus" },
  normativa:  { nombre: "a la Normativa de Evaluación de la UPM", url: "https://www.upm.es/gsfs/SFS49860" },
  instagram:  { nombre: "a la publicación de Instagram sobre la normativa", url: "https://www.instagram.com/p/Dc0p8UmjV_5/" },
  calendario: { nombre: "al calendario académico de la UPM, con las fechas de exámenes", url: "https://www.upm.es/gsfs/SFS46099" },
  car2uniIos: { nombre: "a car2uni en la App Store (iPhone)", url: "https://apps.apple.com/es/app/car2uni/id6833545012" },
  car2uniAnd: { nombre: "a car2uni en Google Play (Android)", url: "https://play.google.com/store/apps/details?id=es.car2uni.app" },
  speakup:    { nombre: "a la inscripción del taller de inglés «Speak up!»", url: "https://eventos.upm.es/161889/detail/habilidades-orales-en-ingles-presentaciones-y-hablar-en-publico.html" },
  voluntario: { nombre: "al Programa de Voluntariado de la UPM", url: "https://www.upm.es/Estudiantes/CompromisoSocial/Voluntariado" },
  liderazgo:  { nombre: "a la inscripción del taller de habilidades de liderazgo", url: "https://eventos.upm.es/163432/detail/habilidades-de-liderazgo-upm-7o-edicion-campus-sur-rectorado-clyt-y-montegancedo.html" },
  ceInsta:    { nombre: "al Instagram del Consejo de Estudiantes UPM", url: "https://www.instagram.com/ce_upm/" },
  ceX:        { nombre: "a la cuenta de X del Consejo de Estudiantes UPM", url: "https://x.com/ce_upm" },
  ceTiktok:   { nombre: "al TikTok del Consejo de Estudiantes UPM", url: "https://www.tiktok.com/@ce_upm" },
  ceLinkedin: { nombre: "al LinkedIn del Consejo de Estudiantes UPM", url: "https://es.linkedin.com/company/consejo-de-estudiantes-upm" },
  ceWeb:      { nombre: "a la web del Consejo de Estudiantes UPM", url: "https://da.upm.es/" }
};
