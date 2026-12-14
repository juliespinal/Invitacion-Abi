/**
 * Configuración centralizada del evento — Etapa 2 (placeholder de estructura).
 * Se completa con datos reales en la Etapa 5 (Experiencia principal).
 *
 * No dispersar estos datos en componentes individuales (regla CLAUDE.md §38).
 */

export interface EventLocation {
  date: string;
  time: string;
  location: string;
  direction: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
}

export interface DressCodeColor {
  name: string;
  hex: string;
}

export interface EventConfig {
  birthdayPerson: string;
  blessing: EventLocation;
  party: EventLocation;
  spotifyPlaylistUrl: string;
  dressCode: {
    label: string;
    colors: DressCodeColor[];
  };
  cardAmount: number;
  cardMessage: string;
}

export const eventConfig: EventConfig = {
  birthdayPerson: "Abi",

  // --- Datos de prueba (Etapa 5b) — reemplazar por los reales del evento.
  // mapsEmbedUrl usa el formato de embed por texto (maps.google.com/maps?q=
  // ...&output=embed): no requiere API key ni un place_id real (esos hay que
  // generarlos desde Google Maps -> Compartir -> Insertar un mapa, y no se
  // pueden fabricar a mano — un place_id inventado carga el iframe en
  // blanco). El formato por texto sí resuelve cualquier dirección real. ---
  blessing: {
    date: "Sábado 20 de marzo de 2027",
    time: "19:00 hs",
    location: "Iglesia Ministerio Profético Jireh",
    direction: "Calabria 5177, Mar del Plata",
    mapsUrl: "https://maps.app.goo.gl/4dRPPo6xvYhC6kjU9",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.058921771649!2d-57.5804495!3d-38.0457134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584df1dc8fe3f71%3A0x72cd6a05f1eb7c25!2sIglesia%20Ministerio%20Prof%C3%A9tico%20Jireh!5e0!3m2!1ses!2sar!4v1796958753646!5m2!1ses!2sar",
  },

  party: {
    date: "Sábado 20 de marzo de 2027",
    time: "21:00 hs",
    location: "Salón Terranova",
    direction: "Av. Colón 4968, Mar del Plata",
    mapsUrl: "https://maps.app.goo.gl/2GLvMLV3jGW4NH8t5",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3144.3799299051775!2d-57.57402699999999!3d-37.9915977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9584d949b3625307%3A0xaec6c3b1ca491c98!2sEventos%20Terranova!5e0!3m2!1ses!2sar!4v1797046673867!5m2!1ses!2sar",
  },

  // Playlist pública real de Spotify usada solo como placeholder de prueba —
  // reemplazar por el link de la playlist colaborativa real del evento.
  spotifyPlaylistUrl: "https://open.spotify.com/playlist/5y8bKz3QNRXAHeybMWHNvz?si=a895dd36808e43d0&pt=3e7c1ccb79b999fc1fe291a0c663b229",

  // --- Datos de prueba (Etapa 5c) — reemplazar por los reales del evento. ---
  dressCode: {
    label: "Elegant Sport",
    colors: [
      { name: "Violeta intenso", hex: "#5B3A9E" },
      //{ name: "Verde salvia", hex: "#8FBC7A" },
      { name: "Lila pastel", hex: "#C9A8E8" },
      //{ name: "Durazno", hex: "#E8A87C" },
      //{ name: "Chocolate", hex: "#5A3825" },
    ],
  },

  cardAmount: 15000,
  cardMessage:
    "Realmente queremos que estés presente en este día tan especial. Si está dentro de tus posibilidades ayudarnos con el valor de tu tarjeta, el mismo es de $15.000 por persona.",
};
