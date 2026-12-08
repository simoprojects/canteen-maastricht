// Dati dell'app: studente di esempio, canteen, allergeni, menu della settimana,
// cena del mercoledì e ruoli di lavoro.
// Per cambiare un piatto, un prezzo o un indirizzo basta modificare questo file.
// Ogni testo ha due versioni: en (inglese) e nl (olandese).

// Studente di esempio: non c'è ancora un login vero.
const STUDENT = { name: 'Alex de Vries', id: 'i6123456' };

// Sconti e punti (valori di esempio: lo staff li può cambiare dal pannello staff).
// I punti si azzerano il primo giorno di ogni mese, insieme ai premi non usati.
const REWARDS = {
  dailyDiscount: 0.1,   // sconto studenti: una volta al giorno, con il QR personale
  perEuro: 10,          // punti per ogni euro pagato
  onTime: 25,           // punti in più se lasci il posto entro il tempo prenotato
  graceMinutes: 2,      // minuti di tolleranza dopo la fine del tempo
  coffeeEvery: 200,     // ogni 200 punti: un caffè gratis
  goldAt: 800,          // da 800 punti: sconto su tutti i pasti fino a fine mese
  goldDiscount: 0.2,    // quanto vale quello sconto (al posto dello sconto giornaliero, non in più)
};

// Sfide a tempo per la presentazione: ogni QR apre l'app con "?race", "?race2" oppure "?race3".
// Chi completa le 2 missioni vede la parola segreta e la scrive su Mentimeter (domanda Quiz "Type answer"):
// Mentimeter dà più punti a chi è più veloce e somma i punti delle tre sfide nella classifica.
const CHALLENGES = [
  // 1 · Ready, set, lunch!: posto prenotato in una canteen qualsiasi, QR personale aperto
  { id: 'race', word: 'CAPPUCCINO', missions: ['seat', 'card'] },
  // 2 · Menu detective: piatto con le noci aperto, piatto qualsiasi nell'asporto
  { id: 'race2', word: 'BISCUITS', missions: ['nuts', 'takeaway'] },
  // 3 · Beat the clock: idea per la cena del mercoledì, pagina "Work with us!"
  { id: 'race3', word: 'BANDITO', missions: ['idea', 'jobs'] },
];
// Link di partecipazione della presentazione "Canteen Maastricht" su Mentimeter.
// Attenzione: Mentimeter lo cambia quando scade il codice a 8 cifre (questo vale fino al 9/12/2026).
const MENTI_LINK = 'https://www.menti.com/alkgtj277m88';

const MAX_SEAT_MINUTES = 30;   // tempo massimo al tavolo
const LUNCH = { open: '11:30', close: '14:30' };   // orario pranzo, lunedì-venerdì

const CANTEENS = [
  { id: 'fasos', name: 'FASoS', seats: 2000,
    full: { en: 'Faculty of Arts and Social Sciences', nl: 'Faculteit der Cultuur- en Maatschappijwetenschappen' },
    address: 'Grote Gracht 90-92, 6211 SZ Maastricht' },
  { id: 'law', name: 'Law', seats: 3000,
    full: { en: 'Faculty of Law', nl: 'Faculteit der Rechtsgeleerdheid' },
    address: 'Bouillonstraat 1-3, 6211 LH Maastricht' },
  { id: 'sbe', name: 'SBE', seats: 2500,
    full: { en: 'School of Business and Economics', nl: 'School of Business and Economics' },
    address: 'Tongersestraat 53, 6211 LM Maastricht' },
];

// I 14 allergeni che la legge europea obbliga a dichiarare.
const ALLERGENS = {
  gluten:      { en: 'Gluten', nl: 'Gluten' },
  crustaceans: { en: 'Crustaceans', nl: 'Schaaldieren' },
  egg:         { en: 'Egg', nl: 'Ei' },
  fish:        { en: 'Fish', nl: 'Vis' },
  peanuts:     { en: 'Peanuts', nl: "Pinda's" },
  soy:         { en: 'Soy', nl: 'Soja' },
  milk:        { en: 'Milk', nl: 'Melk' },
  nuts:        { en: 'Tree nuts', nl: 'Noten' },
  celery:      { en: 'Celery', nl: 'Selderij' },
  mustard:     { en: 'Mustard', nl: 'Mosterd' },
  sesame:      { en: 'Sesame', nl: 'Sesam' },
  sulphites:   { en: 'Sulphites', nl: 'Sulfiet' },
  lupin:       { en: 'Lupin', nl: 'Lupine' },
  molluscs:    { en: 'Molluscs', nl: 'Weekdieren' },
};

// Valori nutrizionali per porzione, nello stesso ordine dei numeri in `n` di ogni piatto.
const NUTRIENTS = [
  { en: 'Energy', nl: 'Energie', unit: 'kcal' },
  { en: 'Fat', nl: 'Vet', unit: 'g' },
  { en: 'of which saturates', nl: 'waarvan verzadigd', unit: 'g', sub: true },
  { en: 'Carbohydrates', nl: 'Koolhydraten', unit: 'g' },
  { en: 'of which sugars', nl: 'waarvan suikers', unit: 'g', sub: true },
  { en: 'Protein', nl: 'Eiwitten', unit: 'g' },
  { en: 'Salt', nl: 'Zout', unit: 'g' },
];

const CATEGORIES = {
  soup:   { en: 'Soup of the day', nl: 'Soep van de dag' },
  main:   { en: 'Lunch special', nl: 'Lunchspecial' },
  coffee: { en: 'Coffee', nl: 'Koffie' },
  tea:    { en: 'Tea', nl: 'Thee' },
  cold:   { en: 'Cold drinks', nl: 'Koude dranken' },
  bread:  { en: 'Baguettes and focaccia', nl: 'Baguettes en focaccia' },
  warm:   { en: 'Warm from the oven', nl: 'Warm uit de oven' },
  sweet:  { en: 'Sweet', nl: 'Zoet' },
  snack:  { en: 'Snacks', nl: 'Snacks' },
};

// Ogni piatto:
//   diet: 'vegan', 'veg' (vegetariano) oppure '' (con carne o pesce)
//   gf:   true solo per i piatti senza glutine preparati a parte
//   al:   allergeni (chiavi di ALLERGENS)
//   n:    [kcal, grassi, di cui saturi, carboidrati, di cui zuccheri, proteine, sale] per porzione
// Menu di Bandito Espresso (Maastricht), tutto vegetariano: solo i piatti e i prezzi del loro listino
// (bandito-espresso.com, catering menu 2023). Zuppa del giorno e lunch special cambiano ogni giorno, ma il
// listino non dice quali sono: per questo ogni giorno compaiono con lo stesso nome. Allergeni e valori nutrizionali sono stime.
const dishesOfDay = (d, soup, main) => [{ ...soup, id: 'soep-' + d }, { ...main, id: 'special-' + d }];
const SOUP_OF_THE_DAY = { cat: 'soup', price: 4.00, diet: 'veg', al: ['celery'], n: [150, 7, 3, 16, 6, 4, 1.5],
  name: { en: 'Soup of the day', nl: 'Soep van de dag' },
  desc: { en: 'Freshly made vegetarian soup, a different one every day.', nl: 'Vers gemaakte vegetarische soep, elke dag een andere.' } };
const LUNCH_SPECIAL = { cat: 'main', price: 7.00, diet: 'veg', al: ['gluten', 'milk'], n: [540, 20, 8, 70, 8, 18, 1.8],
  name: { en: 'Lunch special', nl: 'Lunchspecial' },
  desc: { en: 'The vegetarian dish of the day, 300 g.', nl: 'Het vegetarische gerecht van de dag, 300 gram.' } };

const MENU = {
  season: { en: 'Winter', nl: 'Winter' },

  // Parte fissa: uguale tutti i giorni, in tutte le canteen.
  daily: [
    { id: 'koffie', cat: 'coffee', price: 3.00, diet: 'vegan', al: [], n: [2, 0, 0, 0.3, 0, 0.1, 0],
      name: { en: 'Coffee', nl: 'Koffie' },
      desc: { en: 'Organic and fair-trade coffee.', nl: 'Biologische en fairtrade koffie.' } },
    { id: 'thee', cat: 'tea', price: 3.00, diet: 'vegan', al: [], n: [2, 0, 0, 0.3, 0, 0.1, 0],
      name: { en: 'Tea', nl: 'Thee' },
      desc: { en: 'A cup of tea.', nl: 'Een kop thee.' } },
    { id: 'smoothie', cat: 'cold', price: 4.80, diet: 'vegan', al: [], n: [190, 1, 0.2, 42, 34, 3, 0],
      name: { en: 'Fresh smoothie', nl: 'Verse smoothie' },
      desc: { en: 'Mango, raspberry and/or blueberry, 0.33 l.', nl: 'Mango, framboos en/of bosbes, 0,33 liter.' } },
    { id: 'bruiswater', cat: 'cold', price: 2.00, diet: 'vegan', al: [], n: [0, 0, 0, 0, 0, 0, 0],
      name: { en: 'Sparkling water', nl: 'Bruisend water' },
      desc: { en: 'Bottle of sparkling water, 0.5 l.', nl: 'Fles bruisend water, 0,5 liter.' } },
    { id: 'broodje-hummus', cat: 'bread', price: 5.80, diet: 'vegan', al: ['gluten', 'sesame'], n: [420, 14, 2, 56, 6, 14, 1.6],
      name: { en: 'Hummus baguette', nl: 'Baguette hummus' },
      desc: { en: 'Baguette with hummus.', nl: 'Baguette met hummus.' } },
    { id: 'baguette-ei', cat: 'bread', price: 5.80, diet: 'veg', al: ['gluten', 'egg', 'mustard'], n: [450, 20, 3.5, 48, 4, 17, 1.8],
      name: { en: 'Egg salad baguette', nl: 'Baguette eiersalade' },
      desc: { en: 'Baguette with egg salad.', nl: 'Baguette met eiersalade.' } },
    { id: 'focaccia', cat: 'bread', price: 5.80, diet: 'veg', al: ['gluten', 'milk'], n: [480, 20, 8, 54, 5, 20, 2.0],
      name: { en: 'Focaccia gezond', nl: 'Focaccia gezond' },
      desc: { en: 'Focaccia with cheese and fresh vegetables.', nl: 'Focaccia met kaas en verse groenten.' } },
    { id: 'strudel-spinazie', cat: 'warm', price: 3.50, diet: 'veg', al: ['gluten', 'milk', 'egg'], n: [330, 20, 11, 28, 2, 10, 1.1],
      name: { en: 'Spinach and ricotta strudel', nl: 'Spinazie-ricotta strudel' },
      desc: { en: 'Savoury puff pastry with spinach and ricotta.', nl: 'Hartig bladerdeeg met spinazie en ricotta.' } },
    { id: 'strudel-feta', cat: 'warm', price: 3.50, diet: 'veg', al: ['gluten', 'milk', 'egg'], n: [340, 21, 11, 28, 4, 10, 1.4],
      name: { en: 'Pepper and feta strudel', nl: 'Paprika-feta strudel' },
      desc: { en: 'Savoury puff pastry with pepper and feta.', nl: 'Hartig bladerdeeg met paprika en feta.' } },
    { id: 'croissant', cat: 'sweet', price: 1.80, diet: 'veg', al: ['gluten', 'milk', 'egg'], n: [230, 12, 7, 26, 5, 5, 0.5],
      name: { en: 'Croissant or pain au chocolat', nl: 'Croissant of pain au chocolat' },
      desc: { en: 'A whole croissant or pain au chocolat.', nl: 'Een hele croissant of pain au chocolat.' } },
    { id: 'kaneelbol', cat: 'sweet', price: 2.25, diet: 'veg', al: ['gluten', 'milk', 'egg'], n: [320, 12, 6, 47, 20, 6, 0.5],
      name: { en: 'Sweet bun', nl: 'Zoet broodje' },
      desc: { en: 'Cinnamon or choco-vanilla bun.', nl: 'Kaneel- of choco-vanillebroodje.' } },
    { id: 'cookie', cat: 'sweet', price: 2.20, diet: 'veg', al: ['gluten', 'milk', 'egg', 'soy'], n: [230, 11, 5, 30, 17, 2.5, 0.3],
      name: { en: 'American cookie', nl: 'American cookie' },
      desc: { en: 'Assorted American cookies, vegan ones too.', nl: 'Assortiment American cookies, ook vegan.' } },
    { id: 'bananenbrood', cat: 'sweet', price: 2.50, diet: 'vegan', al: ['gluten'], n: [270, 9, 1.2, 43, 20, 4, 0.4],
      name: { en: 'Vegan banana and ginger bread', nl: 'Vegan bananen-gemberbrood' },
      desc: { en: 'A slice of vegan banana bread with ginger.', nl: 'Een plak vegan bananenbrood met gember.' } },
    { id: 'worteltaart', cat: 'sweet', price: 3.20, diet: 'veg', al: ['gluten', 'egg', 'milk'], n: [360, 19, 6, 43, 30, 4.5, 0.4],
      name: { en: 'Carrot cake', nl: 'Carrot cake' },
      desc: { en: 'Carrot cake with lemon cream cheese icing.', nl: 'Carrot cake met citroen-roomkaas icing.' } },
    { id: 'yoghurt', cat: 'sweet', price: 1.50, diet: 'veg', al: ['milk'], n: [150, 5, 3.2, 18, 14, 8, 0.2],
      name: { en: 'Yoghurt', nl: 'Yoghurtje' },
      desc: { en: 'Blackberry-elderberry, raspberry, cherry or vanilla-lemon.', nl: 'Bramen-vlierbes, framboos, kers of vanille-citroen.' } },
    { id: 'noten', cat: 'snack', price: 2.50, diet: 'vegan', al: ['nuts'], n: [250, 22, 3, 7, 2, 8, 0.3],
      name: { en: 'House-roasted mixed nuts', nl: 'Huisgebrande notenmelange' },
      desc: { en: 'Mixed nuts roasted in house, 40 g.', nl: 'Zelf gebrande notenmelange, 40 gram.' } },
    { id: 'fruit', cat: 'sweet', price: 1.00, diet: 'vegan', al: [], n: [80, 0.2, 0, 17, 15, 0.5, 0],
      name: { en: 'Piece of fruit', nl: 'Handfruit' },
      desc: { en: 'Banana, pear or apple.', nl: 'Banaan, peer of appel.' } },
  ],

  // Parte del giorno (1 = lunedì ... 5 = venerdì): zuppa del giorno (4,00) e lunch special (7,00).
  seasonal: { 1: dishesOfDay(1, SOUP_OF_THE_DAY, LUNCH_SPECIAL), 2: dishesOfDay(2, SOUP_OF_THE_DAY, LUNCH_SPECIAL), 3: dishesOfDay(3, SOUP_OF_THE_DAY, LUNCH_SPECIAL), 4: dishesOfDay(4, SOUP_OF_THE_DAY, LUNCH_SPECIAL), 5: dishesOfDay(5, SOUP_OF_THE_DAY, LUNCH_SPECIAL) },

  // Angolo senza glutine: per celiaci, confezionato a parte.
  glutenFree: [
    { id: 'gf-cookie', cat: 'sweet', price: 1.80, diet: 'vegan', gf: true, al: ['nuts'], n: [190, 9, 4, 25, 12, 2.5, 0.2],
      name: { en: 'Gluten-free vegan cookie', nl: 'Glutenvrij vegan koekje' },
      desc: { en: 'Individually wrapped.', nl: 'Per stuk verpakt.' } },
  ],
};

// Cena speciale del mercoledì sera.
// Le idee si inviano da giovedì a sabato; domenica si sceglie il tema.
const DINNER = {
  time: '18:30',
  canteen: 'fasos',
  // Tema di esempio, scelto domenica scorsa.
  theme: { en: 'Indonesian rijsttafel night', nl: 'Indonesische rijsttafelavond' },
  themeDesc: {
    en: 'Many small dishes to share: nasi, satay, gado-gado and more. Vegan and gluten-free options included.',
    nl: 'Veel kleine gerechten om te delen: nasi, saté, gado-gado en meer. Ook vegan en glutenvrij.',
  },
  // Idee di esempio inviate da altri studenti.
  ideas: [
    { text: 'Italian trattoria night with fresh pasta', by: 'Giulia · SBE' },
    { text: 'Surinaamse avond: roti, bara en pom', by: 'Jayden · Law' },
    { text: 'Korean street food: bibimbap and tteokbokki', by: 'Min-ji · FASoS' },
    { text: 'Limburgse avond met zoervleis en vlaai', by: 'Sanne · FASoS' },
  ],
};

// Ruoli per la sezione "Work with us!".
const JOBS = [
  { id: 'kitchen', name: { en: 'Kitchen assistant', nl: 'Keukenhulp' },
    desc: { en: 'Help the cooks prepare the daily menu.', nl: 'Help de koks met het dagmenu.' } },
  { id: 'counter', name: { en: 'Counter and till', nl: 'Counter en kassa' },
    desc: { en: 'Serve students and scan their QR codes.', nl: 'Bedien studenten en scan hun QR-codes.' } },
  { id: 'takeaway', name: { en: 'Takeaway packing', nl: 'Afhaalbalie' },
    desc: { en: 'Pack app orders into canteen boxes.', nl: 'Pak app-bestellingen in kantineboxen.' } },
  { id: 'dishes', name: { en: 'Dishwashing', nl: 'Spoelkeuken' },
    desc: { en: 'Keep trays, plates and boxes clean.', nl: 'Houd dienbladen, borden en boxen schoon.' } },
];

// Foto dei piatti: Wikimedia Commons, con licenze libere (autore e licenza si vedono nella scheda del piatto).
// Le foto dei siti di ricette sono protette da copyright, queste invece si possono usare citando l'autore.
// Lo staff può sostituirle dal pannello staff.
// Alcune foto di piatti olandesi restano perché le usa presentation.html come sfondo delle slide.
const PHOTOS = {
  'broodje-hummus': { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Toasted_tomato%2C_avocado%2C_cucumber_and_hummus_sandwich_%284815088397%29.jpg/500px-Toasted_tomato%2C_avocado%2C_cucumber_and_hummus_sandwich_%284815088397%29.jpg',
    by: 'Jennifer from Vancouver, Canada', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Toasted_tomato,_avocado,_cucumber_and_hummus_sandwich_(4815088397).jpg' },
  friet: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Patat_met_mayonaise_%2835006883325%29.jpg/500px-Patat_met_mayonaise_%2835006883325%29.jpg',
    by: 'www.snack-nieuws.nl', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Patat_met_mayonaise_(35006883325).jpg' },
  salade: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Plant-fruit-bowl-dish-food-salad-1200225-pxhere.jpg/500px-Plant-fruit-bowl-dish-food-salad-1200225-pxhere.jpg',
    by: 'Unknown author', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Plant-fruit-bowl-dish-food-salad-1200225-pxhere.jpg' },
  vlaai: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Kirsch-Vlario.jpg/500px-Kirsch-Vlario.jpg',
    by: 'Unknown author', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Kirsch-Vlario.jpg' },
  fruit: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Pears_and_apples_in_the_plate.jpg/500px-Pears_and_apples_in_the_plate.jpg',
    by: 'Beko', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Pears_and_apples_in_the_plate.jpg' },
  koffie: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/A_small_cup_of_coffee.JPG/500px-A_small_cup_of_coffee.JPG',
    by: 'Julius Schorzman', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:A_small_cup_of_coffee.JPG' },
  pompoensoep: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Pumpkin_soup_preparation.jpg/500px-Pumpkin_soup_preparation.jpg',
    by: 'MOs810', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Pumpkin_soup_preparation.jpg' },
  boerenkool: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Boerenkool_met_worst.jpg/500px-Boerenkool_met_worst.jpg',
    by: 'Amin', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Boerenkool_met_worst.jpg' },
  erwtensoep: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Erwtensoep_roggebrood_katenspek.jpg/500px-Erwtensoep_roggebrood_katenspek.jpg',
    by: 'Takeaway', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Erwtensoep_roggebrood_katenspek.jpg' },
  hutspot: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/2015_0330_Hutspot_karbonade.jpg/500px-2015_0330_Hutspot_karbonade.jpg',
    by: 'Takeaway', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:2015_0330_Hutspot_karbonade.jpg' },
  mosterdsoep: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Mustard_soup_%288479467759%29.jpg/500px-Mustard_soup_%288479467759%29.jpg',
    by: 'Cristian Bortes from Cluj-Napoca, Romania', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Mustard_soup_(8479467759).jpg' },
  zuurvlees: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Zuurvlees_met_frietjes.jpg/500px-Zuurvlees_met_frietjes.jpg',
    by: 'Hay Kranen', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Zuurvlees_met_frietjes.jpg' },
  pompoencurry: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Chana_Masala_in_Paul%C3%ADnia%2C_2023-10-16.jpg/500px-Chana_Masala_in_Paul%C3%ADnia%2C_2023-10-16.jpg',
    by: 'Parzeus', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Chana_Masala_in_Paul%C3%ADnia,_2023-10-16.jpg' },
  kibbeling: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Kibbeling_mit_Kartoffelsalat%2C_Vareler_Hafen.jpg/500px-Kibbeling_mit_Kartoffelsalat%2C_Vareler_Hafen.jpg',
    by: 'Nemracc', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Kibbeling_mit_Kartoffelsalat,_Vareler_Hafen.jpg' },
  thee: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Corn_tea_cup_teapot.jpg/500px-Corn_tea_cup_teapot.jpg',
    by: 'KQuhen', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Corn_tea_cup_teapot.jpg' },
  smoothie: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Fresh_fruit_smoothie_preparation_with_assorted_fruits_on_a_table.jpg/500px-Fresh_fruit_smoothie_preparation_with_assorted_fruits_on_a_table.jpg',
    by: 'Shixart1985', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Fresh_fruit_smoothie_preparation_with_assorted_fruits_on_a_table.jpg' },
  bruiswater: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Sparkling_Water_with_Mint_in_Glass_Cup.jpg/500px-Sparkling_Water_with_Mint_in_Glass_Cup.jpg',
    by: 'Tony Webster', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Sparkling_Water_with_Mint_in_Glass_Cup.jpg' },
  'baguette-ei': { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Egg_salad_sandwich_-_cropped.jpg/500px-Egg_salad_sandwich_-_cropped.jpg',
    by: 'jill, jellidonut... whatever from Raleigh, NC, USA', license: 'CC BY 2.5', page: 'https://commons.wikimedia.org/wiki/File:Egg_salad_sandwich_-_cropped.jpg' },
  focaccia: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/Black_truffle_flavor_chicken_focaccia_sandwich_%281%29.jpg/500px-Black_truffle_flavor_chicken_focaccia_sandwich_%281%29.jpg',
    by: 'François Nguyen', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Black_truffle_flavor_chicken_focaccia_sandwich_(1).jpg' },
  'strudel-spinazie': { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Spanakopita.jpg/500px-Spanakopita.jpg',
    by: 'Alpha', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Spanakopita.jpg' },
  'strudel-feta': { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Spanikopita_Greek_dish.jpg/500px-Spanikopita_Greek_dish.jpg',
    by: 'Tanya Bakogiannis', license: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Spanikopita_Greek_dish.jpg' },
  croissant: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Croissant_et_Pain_au_chocolat_in_Paris.jpg/500px-Croissant_et_Pain_au_chocolat_in_Paris.jpg',
    by: 'Wyslijp16', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Croissant_et_Pain_au_chocolat_in_Paris.jpg' },
  kaneelbol: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Cinnamon_danish_in_Copenhagen.jpg/500px-Cinnamon_danish_in_Copenhagen.jpg',
    by: 'Leon Brocard', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Cinnamon_danish_in_Copenhagen.jpg' },
  cookie: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Choc-Chip-Cookie.jpg/500px-Choc-Chip-Cookie.jpg',
    by: 'Evan-Amos', license: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Choc-Chip-Cookie.jpg' },
  bananenbrood: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Banana_bread_slices.jpg/500px-Banana_bread_slices.jpg',
    by: 'Shisma', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Banana_bread_slices.jpg' },
  worteltaart: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Carrot_cake_-_Milfey_Patisserie_2026-09-07.jpg/500px-Carrot_cake_-_Milfey_Patisserie_2026-09-07.jpg',
    by: 'Andy Li', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Carrot_cake_-_Milfey_Patisserie_2026-09-07.jpg' },
  'gf-cookie': { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Oat_pulp_cookies_3.jpg/500px-Oat_pulp_cookies_3.jpg',
    by: 'Shisma', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Oat_pulp_cookies_3.jpg' },
  yoghurt: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Yogurt_parfait_cups_with_fruit_in_an_IGA_store%2C_Limoilou%2C_Quebec_City.jpg/500px-Yogurt_parfait_cups_with_fruit_in_an_IGA_store%2C_Limoilou%2C_Quebec_City.jpg',
    by: 'Wilfredo Rodríguez (Wilfredor)', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Yogurt_parfait_cups_with_fruit_in_an_IGA_store,_Limoilou,_Quebec_City.jpg' },
};
PHOTOS.noten = { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Mixed_nuts_bowl.jpg/500px-Mixed_nuts_bowl.jpg',
  by: 'Melchoir', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Mixed_nuts_bowl.jpg' };
// Zuppa del giorno e lunch special usano la stessa foto tutti i giorni.
for (const d of [1, 2, 3, 4, 5]) { PHOTOS['soep-' + d] = PHOTOS.pompoensoep; PHOTOS['special-' + d] = PHOTOS.pompoencurry; }
