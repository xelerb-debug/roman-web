/* =========================================================
   Webs de ejemplo que se ven dentro del teléfono.
   Todos los negocios son inventados.

   Para añadir o cambiar un ejemplo, copia un bloque { ... }
   y cambia los textos. Campos:
     tab      texto del botón
     name     nombre del negocio
     place    pueblo
     color    color principal de su web
     accent   color secundario
     icon     dibujo de la cabecera: casa | meson | aventura | horno
     tagline  frase de presentación
     cta      botón principal
     chips    etiquetas cortas
     sections listas de precios/horarios; o "calendar" para fechas libres
     why      título, ventajas y paquete recomendado (google | sencilla | completa)
   ========================================================= */
window.DEMOS = [
  {
    id: 'casa',
    tab: 'Casa rural',
    name: 'Casa Rural El Avellano',
    place: 'Riopar',
    color: '#2f6b4f',
    accent: '#f2c14b',
    icon: 'casa',
    tagline: 'Casa entera para 6 personas, con chimenea y vistas a la sierra. A 10 minutos en coche del Nacimiento del Río Mundo.',
    cta: 'Consultar fechas',
    chips: ['6 personas', '3 habitaciones', 'Chimenea', 'Wifi'],
    sections: [
      { title: 'Precios', rows: [
        ['Noche, de domingo a jueves', '110 €'],
        ['Fin de semana, 2 noches', '240 €'],
        ['Semana completa', '650 €']
      ]},
      { title: 'Fechas libres en enero', calendar: {
        offset: 4,            /* 1 de enero de 2027 cae en viernes (lunes = 0) */
        days: 31,
        busy: [1, 2, 3, 5, 6, 8, 9, 15, 16, 22, 23, 29, 30]
      }}
    ],
    why: {
      title: 'Una web para tu casa rural',
      items: [
        'Reservas directas, sin comisión de plataformas',
        'Calendario de fechas libres siempre al día',
        'En español y en inglés para quien viene de fuera'
      ],
      plan: 'completa'
    }
  },
  {
    id: 'meson',
    tab: 'Mesón',
    name: 'Mesón La Fragua',
    place: 'Riopar',
    color: '#7a4424',
    accent: '#f2c14b',
    icon: 'meson',
    tagline: 'Cocina de la sierra: gazpacho manchego, trucha del río y carnes a la brasa. Menú del día de martes a viernes.',
    cta: 'Reservar mesa',
    chips: ['Menú del día 14 €', 'Terraza', 'Lunes cerrado'],
    sections: [
      { title: 'De la carta', rows: [
        ['Gazpacho manchego', '12 €'],
        ['Ajo mataero', '8 €'],
        ['Trucha del río', '13 €'],
        ['Chuletas de cordero', '16 €'],
        ['Atascaburras', '9 €']
      ]},
      { title: 'Horario', rows: [
        ['Martes a domingo', '13:00–16:00'],
        ['Cenas viernes y sábado', '20:30–23:00']
      ]}
    ],
    why: {
      title: 'Una web para tu bar o restaurante',
      items: [
        'La carta en el móvil, sin imprimir nada',
        'Reservas de mesa por WhatsApp en un toque',
        'Sales cuando buscan “dónde comer en Riopar”'
      ],
      plan: 'sencilla'
    }
  },
  {
    id: 'aventura',
    tab: 'Aventura',
    name: 'Pinar Aventura',
    place: 'Sierra de Alcaraz',
    color: '#0b7d75',
    accent: '#f2c14b',
    icon: 'aventura',
    tagline: 'Rutas guiadas, barranquismo y kayak para grupos y familias. Te recogemos en Riopar.',
    cta: 'Reservar actividad',
    chips: ['Desde 8 años', 'Material incluido', 'Grupos'],
    sections: [
      { title: 'Actividades', rows: [
        ['Ruta guiada por la sierra', '15 €/persona'],
        ['Barranquismo de iniciación', '40 €/persona'],
        ['Kayak en el embalse', '30 €/persona'],
        ['Escalada para empezar', '35 €/persona']
      ]},
      { title: 'Temporada', rows: [
        ['De abril a octubre', 'todos los días'],
        ['De noviembre a marzo', 'con reserva']
      ]}
    ],
    why: {
      title: 'Una web para turismo activo',
      items: [
        'Reservas con fecha y número de personas',
        'Galería con fotos de tus rutas, que venden solas',
        'Sales cuando buscan “qué hacer en Riopar”'
      ],
      plan: 'completa'
    }
  },
  {
    id: 'horno',
    tab: 'Panadería',
    name: 'Horno La Espiga',
    place: 'Elche de la Sierra',
    color: '#9a5a22',
    accent: '#f2c14b',
    icon: 'horno',
    tagline: 'Pan de leña, tortas y dulces de la sierra. Hacemos encargos para fiestas y celebraciones.',
    cta: 'Hacer un encargo',
    chips: ['Pan de leña', 'Encargos', 'Abierto el domingo'],
    sections: [
      { title: 'Hoy en el horno', rows: [
        ['Pan de pueblo', '1,30 €'],
        ['Torta de chicharrones', '4,50 €'],
        ['Rollos de anís, docena', '6 €'],
        ['Magdalenas, docena', '5 €']
      ]},
      { title: 'Horario', rows: [
        ['Lunes a sábado', '8:00–14:00'],
        ['Domingo', '8:30–13:00']
      ]}
    ],
    why: {
      title: 'Una web para tu tienda',
      items: [
        'Encargos por WhatsApp, sin llamadas perdidas',
        'Horario claro, también en fiestas',
        'Te encuentran desde los pueblos de al lado'
      ],
      plan: 'sencilla'
    }
  }
];
