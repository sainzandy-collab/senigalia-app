export const categories = [
  "Todas", "Mujer", "Hombre", "Unisex", "Eau de Parfum",
  "Eau de Toilette", "Extreme", "Privé"
];

export const fragrances = [
  {
    id: 1, name: "Santal Obscur", line: "Privé Nº 08", gender: "Unisex",
    category: ["Unisex", "Eau de Parfum", "Privé"], family: "Amaderada",
    intensity: "Alta", duration: "10–12 h", durationValue: "Larga",
    occasion: "Noche", price: 68900, volume: "100 ml",
    inspiration: "La calma magnética de un salón en penumbra, donde la madera tibia conserva historias.",
    notes: { salida: "Bergamota, cardamomo", corazon: "Sándalo, iris", fondo: "Ámbar, haba tonka" },
    use: "Ideal para noches frescas, cenas íntimas y momentos que piden presencia sin estridencias.",
    palette: ["#d7c3a6", "#72533d"], accent: "#594230", badge: "Más elegido"
  },
  {
    id: 2, name: "Neroli Alba", line: "Collection Nº 14", gender: "Mujer",
    category: ["Mujer", "Eau de Parfum"], family: "Cítrica",
    intensity: "Media", duration: "7–9 h", durationValue: "Media",
    occasion: "Día", price: 56900, volume: "100 ml",
    inspiration: "Una mañana blanca frente al Mediterráneo, luminosa, limpia y naturalmente elegante.",
    notes: { salida: "Neroli, mandarina", corazon: "Azahar, té blanco", fondo: "Almizcle, cedro" },
    use: "Perfecta para el día, jornadas de trabajo y encuentros donde querés transmitir frescura.",
    palette: ["#e5d8b0", "#b79556"], accent: "#a07d3d", badge: "Nuevo"
  },
  {
    id: 3, name: "Cuir Velours", line: "Extreme Nº 03", gender: "Hombre",
    category: ["Hombre", "Extreme"], family: "Cuero",
    intensity: "Intensa", duration: "12+ h", durationValue: "Muy larga",
    occasion: "Noche", price: 73900, volume: "100 ml",
    inspiration: "El contraste entre una chaqueta de cuero y la suavidad de un interior en terciopelo.",
    notes: { salida: "Pimienta negra, azafrán", corazon: "Cuero, violeta", fondo: "Oud, pachuli" },
    use: "Para la noche, eventos especiales y personalidades de estilo decidido.",
    palette: ["#afa79c", "#463d35"], accent: "#342d28"
  },
  {
    id: 4, name: "Fleur de Thé", line: "Collection Nº 21", gender: "Mujer",
    category: ["Mujer", "Eau de Toilette"], family: "Floral",
    intensity: "Suave", duration: "5–7 h", durationValue: "Media",
    occasion: "Diario", price: 48900, volume: "100 ml",
    inspiration: "La ligereza de un jardín después de la lluvia y una taza de té recién servido.",
    notes: { salida: "Pera, bergamota", corazon: "Peonía, té verde", fondo: "Cedro, almizcle" },
    use: "Una firma versátil para todos los días, especialmente primavera y verano.",
    palette: ["#e0c8bd", "#aa7165"], accent: "#8f5e55"
  },
  {
    id: 5, name: "Bois Minéral", line: "Privé Nº 11", gender: "Unisex",
    category: ["Unisex", "Eau de Parfum", "Privé"], family: "Aromática",
    intensity: "Media", duration: "8–10 h", durationValue: "Larga",
    occasion: "Día", price: 65900, volume: "100 ml",
    inspiration: "Piedra húmeda, bosque costero y el aire salino de una caminata sin destino.",
    notes: { salida: "Enebro, sal marina", corazon: "Salvia, ciprés", fondo: "Vetiver, musgo" },
    use: "Ideal para climas templados, espacios creativos y un estilo sereno pero singular.",
    palette: ["#bec4b9", "#687166"], accent: "#50594e"
  },
  {
    id: 6, name: "Ambre Rouge", line: "Extreme Nº 07", gender: "Unisex",
    category: ["Unisex", "Extreme"], family: "Oriental",
    intensity: "Intensa", duration: "12+ h", durationValue: "Muy larga",
    occasion: "Especial", price: 77900, volume: "100 ml",
    inspiration: "El último reflejo rojo del sol sobre una ciudad antigua y especiada.",
    notes: { salida: "Canela, ciruela", corazon: "Rosa oscura, incienso", fondo: "Ámbar, vainilla" },
    use: "Reservala para ocasiones especiales, noches frías y cuando quieras dejar una impresión profunda.",
    palette: ["#c7a18b", "#7a332c"], accent: "#682821", badge: "Edición limitada"
  },
  {
    id: 7, name: "Cèdre Clair", line: "Collection Nº 05", gender: "Hombre",
    category: ["Hombre", "Eau de Toilette"], family: "Amaderada",
    intensity: "Media", duration: "6–8 h", durationValue: "Media",
    occasion: "Diario", price: 51900, volume: "100 ml",
    inspiration: "Camisas blancas, arquitectura precisa y la textura seca del cedro al sol.",
    notes: { salida: "Pomelo, jengibre", corazon: "Cedro, lavanda", fondo: "Vetiver, almizcle" },
    use: "Una elección impecable para oficina, reuniones y uso cotidiano durante todo el año.",
    palette: ["#c9c6bb", "#797467"], accent: "#5e5a50"
  },
  {
    id: 8, name: "Vanille Fumée", line: "Privé Nº 16", gender: "Mujer",
    category: ["Mujer", "Eau de Parfum", "Privé"], family: "Gourmand",
    intensity: "Alta", duration: "10–12 h", durationValue: "Larga",
    occasion: "Noche", price: 69900, volume: "100 ml",
    inspiration: "Vainilla negra, humo tenue y el recuerdo de una sobremesa que se extiende.",
    notes: { salida: "Ron, pimienta rosa", corazon: "Vainilla, cacao", fondo: "Tabaco, benjuí" },
    use: "Envolvente para tardes frías, salidas nocturnas y estilos sensuales sin exceso.",
    palette: ["#d0b491", "#6c4835"], accent: "#503426"
  }
];

export const styleProfiles = [
  { title: "Minimalista", text: "Preferís lo esencial, los tonos neutros y una presencia silenciosa.", families: ["Amaderada", "Aromática"], match: 5 },
  { title: "Magnético", text: "Te atraen las piezas intensas, la noche y todo lo que deja huella.", families: ["Oriental", "Cuero"], match: 6 },
  { title: "Luminoso", text: "Tu estilo es fresco, espontáneo y naturalmente optimista.", families: ["Cítrica", "Floral"], match: 2 },
  { title: "Sensorial", text: "Elegís por textura, calidez y pequeños placeres que se recuerdan.", families: ["Gourmand", "Oriental"], match: 8 }
];
