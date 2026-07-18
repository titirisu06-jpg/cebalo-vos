import type { Product } from './types';

export const COMPANY_INFO = {
  name: "Cebalo Vos",
  slogan: "Por un año lleno de mates y atardeceres 🧉🌄",
  whatsapp: "59899000000", // Placeholder for now
  instagram: "@cebalo_vos",
  instagramLink: "https://instagram.com/cebalo_vos",
  tiktok: "@cebalo.vos.uy",
  tiktokLink: "https://tiktok.com/@cebalo.vos.uy",
  location: "Montevideo | Melo",
  shipping: "Envíos a todo el país 🚚",
};

export const MATE_TYPES = [
  {
    title: "De Calabaza",
    description: "El mate de calabaza proviene del fruto de la planta Lagenaria siceraria. Al ser un material poroso y orgánico, requiere un proceso de curado antes de su primer uso.",
    details: "Lo hermoso de la calabaza es que está 'viva': con cada cebada, las paredes absorben los aceites esenciales de la yerba, mejorando y suavizando el sabor del mate con el paso del tiempo. Es el recipiente tradicional por excelencia.",
    image: "/mate-calabaza-real.webp",
  },
  {
    title: "De Algarrobo",
    description: "El algarrobo es una madera dura, densa y resistente, ideal para soportar el calor del agua y el uso continuo sin rajarse fácilmente.",
    details: "A diferencia de la calabaza, el algarrobo aporta un ligerísimo dulzor y aroma amaderado a las primeras cebadas. Conserva muy bien el calor y su textura tallada a mano hace que cada mate tenga vetas únicas e irrepetibles.",
    image: "/mate-algarrobo-real.webp",
  }
];

export const PRODUCTS: Product[] = [
  // Mates
  { id: "m-1", name: "Torpedo sin virola", description: "Mate artesanal de calabaza seleccionada, corte torpedo tradicional.", price: 0, category: "mates", image: "" },
  { id: "m-2", name: "Torpedo con virola (boca chata)", description: "Terminación premium con virola de aluminio pulido boca chata.", price: 0, category: "mates", image: "", isPopular: true },
  { id: "m-3", name: "Torpedo cincelado", description: "Trabajo artesanal de cincelado a mano en la virola.", price: 0, category: "mates", image: "" },
  { id: "m-4", name: "Torpedo pulido virola mix", description: "Combinación de metales en virola con pulido espejo.", price: 0, category: "mates", image: "" },
  { id: "m-5", name: "Torpedo forrado cuero crudo", description: "Forrado 100% en cuero crudo natural.", price: 0, category: "mates", image: "" },
  { id: "m-6", name: "Torpedo forrado virola mix", description: "Base de cuero y virola combinada de metales.", price: 0, category: "mates", image: "" },
  { id: "m-7", name: "Torpedo joyero", description: "Elaborado por orfebres con acabados de alta joyería.", price: 0, category: "mates", image: "", isPopular: true },
  { id: "m-8", name: "Torpedo en algarrobo", description: "Cuerpo de madera noble de algarrobo torneado.", price: 0, category: "mates", image: "" },
  { id: "m-9", name: "Camionero criollo", description: "Corte boca ancha ideal para yerbas de molienda fina.", price: 0, category: "mates", image: "" },
  { id: "m-10", name: "Camionero con virola", description: "Boca ancha reforzada con virola brillante.", price: 0, category: "mates", image: "", isPopular: true },
  { id: "m-11", name: "Camionero pulido virola cincelada", description: "Diseño clásico con grabado artesanal en el borde.", price: 0, category: "mates", image: "" },
  { id: "m-12", name: "Camionero virola invertida", description: "Diseño moderno y disruptivo para mayor agarre.", price: 0, category: "mates", image: "" },
  { id: "m-13", name: "Camionero forrado cuero crudo", description: "La clásica forma camionero envuelta en cuero auténtico.", price: 0, category: "mates", image: "" },
  { id: "m-14", name: "Camioneros forrados (multicolor)", description: "Diferentes teñidos artesanales de cuero a elección.", price: 0, category: "mates", image: "" },
  { id: "m-15", name: "Camioneros en algarrobo", description: "Formato boca ancha en cálida madera de algarrobo.", price: 0, category: "mates", image: "" },
  { id: "m-16", name: "Imperiales forrados", description: "Mate de gran porte, base de alpaca y forrado a mano.", price: 0, category: "mates", image: "", isPopular: true },
  { id: "m-17", name: "Imperiales en cuero crudo", description: "El rey de los mates con textura rústica.", price: 0, category: "mates", image: "" },
  { id: "m-18", name: "Imperiales pulidos", description: "Cuero y metal llevados a su máximo brillo.", price: 0, category: "mates", image: "" },
  { id: "m-19", name: "Imperiales en algarrobo", description: "Tamaño imperial labrado en madera nativa.", price: 0, category: "mates", image: "" },
  { id: "m-20", name: "Rancheros en algarrobos", description: "Corte campestre, robusto y muy duradero.", price: 0, category: "mates", image: "" },
  { id: "m-21", name: "Mate galleta", description: "Formato plano tradicional ideal para viajes.", price: 0, category: "mates", image: "" },
  { id: "m-22", name: "Mates de acero inoxidable Terranos", description: "Térmico, irrompible y de fácil limpieza.", price: 0, category: "mates", image: "" },
  { id: "m-23", name: "Mates torpedo virola plata y oro", description: "Nuestra pieza más exclusiva de orfebrería.", price: 0, category: "mates", image: "", isPopular: true },

  // Termos
  { id: "t-1", name: "Termos Termolar", description: "Excelente retención térmica, marca líder del mercado.", price: 0, category: "termos", image: "", isPopular: true },
  { id: "t-2", name: "Termos Terranos", description: "Diseño robusto ideal para expediciones y aire libre.", price: 0, category: "termos", image: "" },
  { id: "t-3", name: "Termos media manija Berlina", description: "Clásico formato media manija de cebado cómodo.", price: 0, category: "termos", image: "" },

  // Bombillas
  { id: "b-1", name: "Bombillas alpaca fina", description: "Resistentes a la oxidación y de excelente caudal.", price: 0, category: "bombillas", image: "" },
  { id: "b-2", name: "Bombilla fina pico loro y rey", description: "Diseño curvo que facilita tomar sin inclinar el mate.", price: 0, category: "bombillas", image: "", isPopular: true },
  { id: "b-3", name: "Bombillones alpaca", description: "Caudal generoso para yerbas de molienda gruesa.", price: 0, category: "bombillas", image: "" },
  { id: "b-4", name: "Bombillones pico rey", description: "Terminación corona ancha de gran prestancia.", price: 0, category: "bombillas", image: "" },
  { id: "b-5", name: "Bombillones pico loro", description: "Curva pronunciada, caño grueso de altísima calidad.", price: 0, category: "bombillas", image: "" },
  { id: "b-6", name: "Bombillones exclusivos", description: "Piezas únicas con detalles trabajados a mano.", price: 0, category: "bombillas", image: "" },
  { id: "b-7", name: "Bombillon caño tatuado", description: "Grabados artesanales a lo largo de toda la bombilla.", price: 0, category: "bombillas", image: "" },
  { id: "b-8", name: "Bombillon doble virola", description: "Detalles en bronce y alpaca combinados.", price: 0, category: "bombillas", image: "" },
  { id: "b-9", name: "Bombilla en plata y oro", description: "Joyería pura aplicada a tu ritual diario.", price: 0, category: "bombillas", image: "", isPopular: true },

  // Materas
  { id: "ma-1", name: "Materas en cuero liso", description: "Diseño sobrio y elegante para transportar tu set.", price: 0, category: "accesorios", image: "" },
  { id: "ma-2", name: "Materas en cuero costura simple", description: "Reforzada en los bordes para uso diario.", price: 0, category: "accesorios", image: "" },
  { id: "ma-3", name: "Matera en cuero costura doble", description: "Máxima durabilidad garantizada por talabarteros.", price: 0, category: "accesorios", image: "", isPopular: true },
  { id: "ma-4", name: "Matera en eco cuero", description: "Ligera, fácil de limpiar y sustentable.", price: 0, category: "accesorios", image: "" },
  { id: "ma-5", name: "Matera de asa", description: "Formato canasta muy práctico y espacioso.", price: 0, category: "accesorios", image: "" },
  { id: "ma-6", name: "Matera palanca auto", description: "Diseñada específicamente para calzar en el vehículo.", price: 0, category: "accesorios", image: "" },

  // Accesorios
  { id: "a-1", name: "Posa mate liso", description: "Protege tus superficies con estilo.", price: 0, category: "accesorios", image: "" },
  { id: "a-2", name: "Posa mate costura media", description: "Detalle rústico para acompañar mates de cuero.", price: 0, category: "accesorios", image: "" },
  { id: "a-3", name: "Posa mate costura doble", description: "Extra grosor y resistencia.", price: 0, category: "accesorios", image: "" },
  { id: "a-4", name: "Posa mate costura borde", description: "Terminación premium en los laterales.", price: 0, category: "accesorios", image: "" },
  { id: "a-5", name: "Posa mate estampados", description: "Diseños exclusivos grabados a fuego.", price: 0, category: "accesorios", image: "" },
  { id: "a-6", name: "Billeteras en cuero", description: "Artesanía en marroquinería fina.", price: 0, category: "accesorios", image: "" },
  { id: "a-7", name: "Cintos en cuero", description: "Complementos de talabartería tradicional.", price: 0, category: "accesorios", image: "" },
  { id: "a-8", name: "Llaveros en cuero", description: "Para llevar el espíritu matero a todas partes.", price: 0, category: "accesorios", image: "" },
  { id: "a-9", name: "Monederos en cuero", description: "Prácticos y muy duraderos.", price: 0, category: "accesorios", image: "" },
  { id: "a-10", name: "Porta monedas y tarjeteros Terranos", description: "Calidad premium asegurada por la marca.", price: 0, category: "accesorios", image: "" },
  { id: "a-11", name: "Cuchillos", description: "Acero al carbono y cabos de madera tratada.", price: 0, category: "accesorios", image: "", isPopular: true },
  { id: "a-12", name: "Tablas", description: "El complemento ideal para tus picadas y asados.", price: 0, category: "accesorios", image: "" },
  { id: "a-13", name: "Dispensador de yerba", description: "Carga tu mate sin ensuciar la mesa.", price: 0, category: "accesorios", image: "" },
  { id: "a-14", name: "Cuchara guampa para yerba", description: "Dosificador tradicional de cuerno natural.", price: 0, category: "accesorios", image: "" },
  { id: "a-15", name: "Tapa yerba", description: "Mantén la yerba fresca durante tus viajes.", price: 0, category: "accesorios", image: "" },
  { id: "a-16", name: "Limpia bombillas", description: "Cepillo esencial para destapar el filtro.", price: 0, category: "accesorios", image: "" },
  { id: "a-17", name: "Luz para bombillas", description: "No te pierdas cebando en la oscuridad de la ruta.", price: 0, category: "accesorios", image: "" },
];

export const STORE_POLICIES = {
  wholesale: {
    minimum: "$3500",
    description: "Venta mayorista disponible con compra mínima.",
    items: ["Torpedos en general", "Camioneros en general", "Imperiales", "Algarrobos", "Bombillas fina y bombillones", "Termos de acero inoxidable y Terranos", "Materas", "Accesorios para mates", "Accesorios en cuero"]
  },
  payments: ["Efectivo", "Transferencia bancaria", "Mercado Pago (hasta 12 cuotas)"],
  customization: {
    details: "Todos nuestros productos se pueden personalizar con apliques en oro, bronce o grabados a láser.",
    reservation: "La reserva es por 24h.",
    returns: "Los cambios son únicamente por fallas de fábrica."
  }
};
