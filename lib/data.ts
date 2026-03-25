// Trattoria Cadorna dal 1947 - Data Structures

export const restaurantInfo = {
  name: "Trattoria Cadorna dal 1947",
  shortName: "Trattoria Cadorna",
  tagline: "Dal 1947, la cucina romana fatta come si deve.",
  subtitle: "Nel cuore di Roma, una trattoria storica dove i sapori della tradizione incontrano l'accoglienza di sempre.",
  address: "Via Raffaele Cadorna, 12, 00187 Roma",
  phone: "06 482 7061",
  phoneLink: "tel:+390648270761",
  cuisine: "Cucina italiana e mediterranea con specialità romane e laziali",
  features: ["Tavoli all'aperto", "Prenotazioni", "Cucina tradizionale romana"],
  founded: 1947,
  hours: {
    weekdays: { lunch: "12:30–15:00", dinner: "19:30–23:00" },
    saturday: { dinner: "19:30–23:00" },
    sunday: "Chiuso"
  }
}

export const menuCategories = [
  {
    id: "antipasti",
    name: "Antipasti",
    description: "Per iniziare con i sapori della tradizione",
    items: [
      { name: "Carciofi alla romana", description: "Carciofi teneri cotti con mentuccia e aglio" },
      { name: "Antipasto della casa", description: "Selezione di salumi e formaggi romani" },
      { name: "Prosciutto e mozzarella", description: "Prosciutto crudo con mozzarella di bufala" },
      { name: "Supplì al telefono", description: "Classico supplì romano con cuore filante" },
      { name: "Bruschette miste", description: "Pane croccante con pomodoro, aglio e basilico" }
    ]
  },
  {
    id: "primi",
    name: "Primi Romani",
    description: "I grandi classici della cucina romana",
    items: [
      { name: "Spaghetti alla Carbonara", description: "Guanciale croccante, uovo, pecorino romano e pepe nero" },
      { name: "Cacio e Pepe", description: "Pecorino romano e pepe nero, semplicità perfetta" },
      { name: "Amatriciana", description: "Guanciale, pomodoro San Marzano e pecorino" },
      { name: "Gricia", description: "Guanciale e pecorino, l'antenata della carbonara" },
      { name: "Spaghetti alle vongole", description: "Vongole veraci, aglio, olio e prezzemolo" },
      { name: "Pappardelle al ragù", description: "Pasta fresca con ragù di carne cotto lentamente" },
      { name: "Rigatoni con la pajata", description: "Piatto romano autentico con intestino di vitello" }
    ]
  },
  {
    id: "secondi",
    name: "Secondi",
    description: "Piatti di carne e pesce della tradizione",
    items: [
      { name: "Coda alla vaccinara", description: "Coda di bue brasata con sedano e pomodoro" },
      { name: "Abbacchio a scottadito", description: "Costolette di agnello alla griglia" },
      { name: "Saltimbocca alla romana", description: "Fettine di vitello con prosciutto e salvia" },
      { name: "Grigliata mista", description: "Selezione di carni alla brace" },
      { name: "Trippa alla romana", description: "Trippa in umido con pomodoro e mentuccia" },
      { name: "Pollo con i peperoni", description: "Pollo ruspante con peperoni in padella" }
    ]
  },
  {
    id: "contorni",
    name: "Contorni",
    description: "Verdure di stagione",
    items: [
      { name: "Cicoria ripassata", description: "Cicoria saltata in padella con aglio e peperoncino" },
      { name: "Patate al forno", description: "Patate croccanti con rosmarino" },
      { name: "Puntarelle con le alici", description: "Insalata romana con salsa di acciughe" },
      { name: "Verdure grigliate", description: "Selezione di verdure di stagione alla griglia" }
    ]
  },
  {
    id: "dolci",
    name: "Dolci",
    description: "Per concludere in dolcezza",
    items: [
      { name: "Tiramisù", description: "Il classico dolce al caffè e mascarpone" },
      { name: "Millefoglie", description: "Sfoglia croccante con crema pasticcera" },
      { name: "Crème caramel", description: "Budino con caramello dorato" },
      { name: "Panna cotta", description: "Con frutti di bosco di stagione" },
      { name: "Torta della nonna", description: "Crostata con crema e pinoli" }
    ]
  },
  {
    id: "bevande",
    name: "Vini della casa e Bevande",
    description: "Selezione di vini laziali e italiani",
    items: [
      { name: "Vino bianco della casa", description: "Frascati DOC" },
      { name: "Vino rosso della casa", description: "Cesanese del Piglio" },
      { name: "Acqua minerale", description: "Naturale o frizzante" },
      { name: "Caffè espresso", description: "Miscela tradizionale romana" },
      { name: "Digestivi", description: "Amaro, grappa, limoncello" }
    ]
  }
]

export const featuredDishes = [
  {
    id: 1,
    name: "Carbonara",
    description: "La nostra carbonara, fedele alla ricetta romana con guanciale croccante e pecorino DOP.",
    category: "Primi romani",
    imagePlaceholder: "carbonara-pasta"
  },
  {
    id: 2,
    name: "Cacio e Pepe",
    description: "Due ingredienti, infinita bontà. Il pecorino romano incontra il pepe nero.",
    category: "Primi romani",
    imagePlaceholder: "cacio-e-pepe"
  },
  {
    id: 3,
    name: "Carciofi alla romana",
    description: "Carciofi teneri cotti alla perfezione con mentuccia e aglio.",
    category: "Antipasti",
    imagePlaceholder: "carciofi-romani"
  },
  {
    id: 4,
    name: "Abbacchio",
    description: "Agnello romano a scottadito, tenero e saporito.",
    category: "Secondi",
    imagePlaceholder: "abbacchio"
  }
]

export const testimonials = [
  {
    id: 1,
    text: "Porzioni generose e sapori autentici della tradizione romana. Un indirizzo da non perdere.",
    author: "Ospite"
  },
  {
    id: 2,
    text: "Un indirizzo accogliente, con piatti classici eseguiti con cura. La carbonara è eccezionale.",
    author: "Ospite"
  },
  {
    id: 3,
    text: "Atmosfera familiare e cucina romana come la si cerca davvero a Roma. Torneremo sicuramente.",
    author: "Ospite"
  },
  {
    id: 4,
    text: "Dal 1947 mantengono viva la tradizione. Saltimbocca perfetti e servizio impeccabile.",
    author: "Ospite"
  }
]

export const galleryImages = [
  { id: 1, category: "primi", alt: "Spaghetti alla carbonara", placeholder: "carbonara-hero" },
  { id: 2, category: "sala", alt: "Sala interna della trattoria", placeholder: "sala-interna" },
  { id: 3, category: "primi", alt: "Cacio e pepe tradizionale", placeholder: "cacio-pepe" },
  { id: 4, category: "esterno", alt: "Tavoli all'aperto", placeholder: "tavoli-esterno" },
  { id: 5, category: "antipasti", alt: "Carciofi alla romana", placeholder: "carciofi" },
  { id: 6, category: "dolci", alt: "Tiramisù della casa", placeholder: "tiramisu" },
  { id: 7, category: "dettagli", alt: "Dettaglio tavola apparecchiata", placeholder: "tavola-dettaglio" },
  { id: 8, category: "secondi", alt: "Abbacchio a scottadito", placeholder: "abbacchio-grill" }
]

export const atmosphereFeatures = [
  {
    id: 1,
    title: "Sala interna",
    description: "Un ambiente raccolto e curato, dove il tempo sembra fermarsi tra arredi d'epoca e luce soffusa.",
    placeholder: "sala-interna"
  },
  {
    id: 2,
    title: "Tavoli all'aperto",
    description: "Nelle giornate miti, il piacere di pranzare all'aria aperta nel cuore del quartiere.",
    placeholder: "tavoli-esterni"
  },
  {
    id: 3,
    title: "Cucina della tradizione",
    description: "Ricette tramandate di generazione in generazione, con ingredienti freschi e di qualità.",
    placeholder: "cucina-tradizione"
  },
  {
    id: 4,
    title: "Accoglienza romana",
    description: "Il calore di una trattoria di famiglia, dove ogni ospite si sente a casa.",
    placeholder: "accoglienza"
  }
]

export const navigation = [
  { name: "Home", href: "/" },
  { name: "Menu", href: "/menu" },
  { name: "La Nostra Storia", href: "/#storia" },
  { name: "Atmosfera", href: "/#atmosfera" },
  { name: "Contatti", href: "/#contatti" }
]
