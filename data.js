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
// Chi completa le 3 missioni vede la parola segreta e la scrive su Mentimeter (domanda Quiz "Type answer"):
// Mentimeter dà più punti a chi è più veloce e somma i punti delle tre sfide nella classifica.
const CHALLENGES = [
  // 1 · First lunch: posto alla FASoS, piatto vegano nell'asporto, app in olandese
  { id: 'race', word: 'VLAAI', missions: ['seat', 'vegan', 'dutch'] },
  // 2 · Menu detective: menu solo senza glutine, piatto con le noci, mappa della canteen di Law
  { id: 'race2', word: 'KROKET', missions: ['glutenFree', 'nuts', 'lawMap'] },
  // 3 · Lunch break: check-in al tavolo, ordine da asporto pagato, posto lasciato in tempo
  { id: 'race3', word: 'STAMPPOT', missions: ['checkIn', 'paid', 'onTime'] },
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
  milk:   { en: 'Lattes and chocolate', nl: 'Lattes en chocolade' },
  tea:    { en: 'Tea', nl: 'Thee' },
  cold:   { en: 'Cold drinks', nl: 'Koude dranken' },
  bread:  { en: 'Baguettes and focaccia', nl: 'Baguettes en focaccia' },
  warm:   { en: 'Warm from the oven', nl: 'Warm uit de oven' },
  sweet:  { en: 'Sweet', nl: 'Zoet' },
};

// Ogni piatto:
//   diet: 'vegan', 'veg' (vegetariano) oppure '' (con carne o pesce)
//   gf:   true solo per i piatti senza glutine preparati a parte
//   al:   allergeni (chiavi di ALLERGENS)
//   n:    [kcal, grassi, di cui saturi, carboidrati, di cui zuccheri, proteine, sale] per porzione
// Menu ispirato a Bandito Espresso (Maastricht), tutto vegetariano. I prezzi di zuppa, lunch special,
// dolci, strudel, smoothie e acqua vengono dal loro listino catering; gli altri e i valori nutrizionali sono stime.
// Le bevande con latte si possono avere con latte d'avena (vegan): lo dice la descrizione.
const MENU = {
  season: { en: 'Winter', nl: 'Winter' },

  // Parte fissa: uguale tutti i giorni, in tutte le canteen.
  daily: [
    { id: 'koffie', cat: 'coffee', price: 2.40, diet: 'vegan', al: [], n: [2, 0, 0, 0.3, 0, 0.1, 0],
      name: { en: 'Espresso', nl: 'Espresso' },
      desc: { en: 'Specialty coffee, single or double shot.', nl: 'Specialty koffie, enkel of dubbel.' } },
    { id: 'cortado', cat: 'coffee', price: 2.90, diet: 'veg', al: ['milk'], n: [45, 2.3, 1.4, 3.5, 3.5, 2.4, 0.1],
      name: { en: 'Cortado', nl: 'Cortado' },
      desc: { en: 'Espresso with a splash of warm milk. Oat milk on request.', nl: 'Espresso met een scheutje warme melk. Havermelk op verzoek.' } },
    { id: 'cappuccino', cat: 'coffee', price: 3.30, diet: 'veg', al: ['milk'], n: [110, 5.5, 3.5, 8.5, 8.5, 6, 0.2],
      name: { en: 'Cappuccino', nl: 'Cappuccino' },
      desc: { en: 'Espresso with steamed milk and foam. Oat milk on request.', nl: 'Espresso met warme melk en melkschuim. Havermelk op verzoek.' } },
    { id: 'flatwhite', cat: 'coffee', price: 3.50, diet: 'veg', al: ['milk'], n: [120, 6, 3.8, 9, 9, 6.5, 0.2],
      name: { en: 'Flat white', nl: 'Flat white' },
      desc: { en: 'Double espresso with velvety milk. Oat milk on request.', nl: 'Dubbele espresso met fluweelzachte melk. Havermelk op verzoek.' } },
    { id: 'latte', cat: 'coffee', price: 3.60, diet: 'veg', al: ['milk'], n: [150, 7.5, 4.8, 11.5, 11.5, 8, 0.25],
      name: { en: 'Caffè latte', nl: 'Caffè latte' },
      desc: { en: 'Espresso with plenty of steamed milk. Oat milk on request.', nl: 'Espresso met veel warme melk. Havermelk op verzoek.' } },
    { id: 'saffron-latte', cat: 'coffee', price: 4.50, diet: 'veg', al: ['milk'], n: [190, 7.5, 4.8, 22, 21, 8, 0.25],
      name: { en: 'Saffron latte', nl: 'Saffraanlatte' },
      desc: { en: 'The house special: latte with saffron. Oat milk on request.', nl: 'De specialiteit van het huis: latte met saffraan. Havermelk op verzoek.' } },
    { id: 'chocolade', cat: 'milk', price: 3.60, diet: 'veg', al: ['milk'], n: [220, 9, 5.8, 26, 24, 9, 0.3],
      name: { en: 'Hot chocolate', nl: 'Warme chocolademelk' },
      desc: { en: 'Real chocolate melted in steamed milk.', nl: 'Echte chocolade gesmolten in warme melk.' } },
    { id: 'chai', cat: 'milk', price: 3.90, diet: 'veg', al: ['milk'], n: [180, 6.5, 4.2, 24, 23, 6.5, 0.2],
      name: { en: 'Chai latte', nl: 'Chai latte' },
      desc: { en: 'Spiced black tea with steamed milk.', nl: 'Gekruide zwarte thee met warme melk.' } },
    { id: 'kurkuma', cat: 'milk', price: 3.90, diet: 'vegan', al: ['gluten'], n: [140, 4.5, 0.5, 21, 12, 2.5, 0.25],
      name: { en: 'Turmeric latte', nl: 'Kurkuma latte' },
      desc: { en: 'Golden milk with turmeric, ginger and cinnamon, made with oat drink.', nl: 'Gouden melk met kurkuma, gember en kaneel, met haverdrank.' } },
    { id: 'muntthee', cat: 'tea', price: 2.90, diet: 'vegan', al: [], n: [5, 0, 0, 1, 0, 0.2, 0],
      name: { en: 'Fresh mint tea', nl: 'Verse muntthee' },
      desc: { en: 'A glass of hot water with fresh mint leaves.', nl: 'Glas heet water met verse muntblaadjes.' } },
    { id: 'gemberthee', cat: 'tea', price: 3.10, diet: 'vegan', al: [], n: [20, 0, 0, 5, 4, 0.1, 0],
      name: { en: 'Fresh ginger tea', nl: 'Verse gemberthee' },
      desc: { en: 'Fresh ginger with a slice of lemon.', nl: 'Verse gember met een schijfje citroen.' } },
    { id: 'thee', cat: 'tea', price: 2.60, diet: 'vegan', al: [], n: [2, 0, 0, 0.3, 0, 0.1, 0],
      name: { en: 'Organic tea', nl: 'Biologische thee' },
      desc: { en: 'Black, green or herbal tea, all organic.', nl: 'Zwarte, groene of kruidenthee, allemaal biologisch.' } },
    { id: 'smoothie', cat: 'cold', price: 4.80, diet: 'vegan', al: [], n: [190, 1, 0.2, 42, 34, 3, 0],
      name: { en: 'Fruit smoothie', nl: 'Fruitsmoothie' },
      desc: { en: 'Smoothie of the day, blended with fresh fruit.', nl: 'Smoothie van de dag, van vers fruit.' } },
    { id: 'limonade', cat: 'cold', price: 3.20, diet: 'vegan', al: [], n: [100, 0, 0, 25, 24, 0, 0],
      name: { en: 'Organic lemonade', nl: 'Biologische limonade' },
      desc: { en: 'Sparkling organic lemonade in different flavours.', nl: 'Bruisende biologische limonade in verschillende smaken.' } },
    { id: 'bruiswater', cat: 'cold', price: 2.00, diet: 'vegan', al: [], n: [0, 0, 0, 0, 0, 0, 0],
      name: { en: 'Sparkling water', nl: 'Bruiswater' },
      desc: { en: 'Bottle of sparkling mineral water.', nl: 'Flesje bruisend mineraalwater.' } },
    { id: 'baguette-kaas', cat: 'bread', price: 5.50, diet: 'veg', al: ['gluten', 'milk'], n: [470, 18, 10, 52, 4, 23, 2.1],
      name: { en: 'Cheese baguette', nl: 'Baguette kaas' },
      desc: { en: 'Baguette with aged cheese, tomato and rocket.', nl: 'Baguette met belegen kaas, tomaat en rucola.' } },
    { id: 'baguette-ei', cat: 'bread', price: 5.50, diet: 'veg', al: ['gluten', 'egg', 'mustard'], n: [450, 20, 3.5, 48, 4, 17, 1.8],
      name: { en: 'Egg salad baguette', nl: 'Baguette eiersalade' },
      desc: { en: 'Homemade egg salad with chives and cress.', nl: 'Huisgemaakte eiersalade met bieslook en tuinkers.' } },
    { id: 'broodje-hummus', cat: 'bread', price: 5.50, diet: 'vegan', al: ['gluten', 'sesame'], n: [420, 14, 2, 56, 6, 14, 1.6],
      name: { en: 'Hummus baguette', nl: 'Baguette hummus' },
      desc: { en: 'Hummus with grilled vegetables and fresh herbs.', nl: 'Hummus met gegrilde groenten en verse kruiden.' } },
    { id: 'focaccia', cat: 'bread', price: 6.20, diet: 'veg', al: ['gluten', 'milk', 'egg'], n: [520, 22, 8, 56, 5, 23, 2.2],
      name: { en: 'Focaccia gezond', nl: 'Focaccia gezond' },
      desc: { en: 'Focaccia with cheese, boiled egg, tomato, cucumber and lettuce.', nl: 'Focaccia met kaas, gekookt ei, tomaat, komkommer en sla.' } },
    { id: 'strudel-spinazie', cat: 'warm', price: 3.50, diet: 'veg', al: ['gluten', 'milk', 'egg'], n: [330, 20, 11, 28, 2, 10, 1.1],
      name: { en: 'Spinach and ricotta strudel', nl: 'Strudel spinazie-ricotta' },
      desc: { en: 'Puff pastry with spinach and ricotta, served warm.', nl: 'Bladerdeeg met spinazie en ricotta, warm geserveerd.' } },
    { id: 'strudel-feta', cat: 'warm', price: 3.50, diet: 'veg', al: ['gluten', 'milk', 'egg'], n: [340, 21, 11, 28, 4, 10, 1.4],
      name: { en: 'Pepper and feta strudel', nl: 'Strudel paprika-feta' },
      desc: { en: 'Puff pastry with roasted pepper and feta, served warm.', nl: 'Bladerdeeg met geroosterde paprika en feta, warm geserveerd.' } },
    { id: 'croissant', cat: 'sweet', price: 1.80, diet: 'veg', al: ['gluten', 'milk', 'egg'], n: [230, 12, 7, 26, 5, 5, 0.5],
      name: { en: 'Butter croissant', nl: 'Roomboter croissant' },
      desc: { en: 'Flaky all-butter croissant.', nl: 'Krokante croissant van roomboter.' } },
    { id: 'kaneelbol', cat: 'sweet', price: 2.25, diet: 'veg', al: ['gluten', 'milk', 'egg'], n: [320, 12, 6, 47, 20, 6, 0.5],
      name: { en: 'Cinnamon bun', nl: 'Kaneelbroodje' },
      desc: { en: 'Soft bun with cinnamon and brown sugar.', nl: 'Zacht broodje met kaneel en bruine suiker.' } },
    { id: 'cookie', cat: 'sweet', price: 2.20, diet: 'vegan', al: ['gluten', 'soy'], n: [230, 11, 5, 30, 17, 2.5, 0.3],
      name: { en: 'Vegan chocolate cookie', nl: 'Vegan chocoladekoek' },
      desc: { en: 'Big chocolate chip cookie without dairy or egg.', nl: 'Grote koek met chocoladestukjes, zonder zuivel of ei.' } },
    { id: 'bananenbrood', cat: 'sweet', price: 2.50, diet: 'vegan', al: ['gluten', 'nuts'], n: [280, 11, 1.5, 41, 20, 4.5, 0.4],
      name: { en: 'Vegan banana bread', nl: 'Vegan bananenbrood' },
      desc: { en: 'Slice of banana bread with walnuts.', nl: 'Plak bananenbrood met walnoten.' } },
    { id: 'worteltaart', cat: 'sweet', price: 3.20, diet: 'veg', al: ['gluten', 'egg', 'milk', 'nuts'], n: [380, 21, 6, 43, 30, 5, 0.4],
      name: { en: 'Carrot cake', nl: 'Worteltaart' },
      desc: { en: 'Spiced carrot cake with walnuts and cream cheese frosting.', nl: 'Gekruide worteltaart met walnoten en roomkaasglazuur.' } },
    { id: 'fruit', cat: 'sweet', price: 1.00, diet: 'vegan', al: [], n: [80, 0.2, 0, 17, 15, 0.5, 0],
      name: { en: 'Piece of fruit', nl: 'Stuk fruit' },
      desc: { en: 'Apple, pear or banana.', nl: 'Appel, peer of banaan.' } },
  ],

  // Parte stagionale: cambia ogni giorno (1 = lunedì ... 5 = venerdì).
  // Ogni giorno: una zuppa vegana (4,00) e un lunch special (7,00).
  seasonal: {
    1: [
      { id: 'pompoensoep', cat: 'soup', price: 4.00, diet: 'vegan', al: ['celery'], n: [150, 8, 5, 16, 8, 3, 1.6],
        name: { en: 'Pumpkin soup', nl: 'Pompoensoep' },
        desc: { en: 'Roasted pumpkin with ginger and coconut milk.', nl: 'Geroosterde pompoen met gember en kokosmelk.' } },
      { id: 'pompoencurry', cat: 'main', price: 7.00, diet: 'vegan', al: ['celery'], n: [540, 16, 9, 80, 10, 16, 1.6],
        name: { en: 'Pumpkin and chickpea curry', nl: 'Pompoen-kikkererwtencurry' },
        desc: { en: 'Mild curry with pumpkin, chickpeas and spinach, served with rice.', nl: 'Milde curry met pompoen, kikkererwten en spinazie, geserveerd met rijst.' } },
    ],
    2: [
      { id: 'tomatensoep', cat: 'soup', price: 4.00, diet: 'vegan', al: ['celery'], n: [190, 4, 0.6, 28, 9, 9, 1.7],
        name: { en: 'Tomato and lentil soup', nl: 'Tomaat-linzensoep' },
        desc: { en: 'Tomato soup with red lentils and basil.', nl: 'Tomatensoep met rode linzen en basilicum.' } },
      { id: 'lasagne', cat: 'main', price: 7.00, diet: 'veg', al: ['gluten', 'milk', 'egg'], n: [560, 24, 12, 58, 10, 24, 2.0],
        name: { en: 'Vegetable lasagne', nl: 'Groentelasagne' },
        desc: { en: 'Oven-baked lasagne with grilled vegetables, tomato sauce and cheese.', nl: 'Lasagne uit de oven met gegrilde groenten, tomatensaus en kaas.' } },
    ],
    3: [
      { id: 'wortelsoep', cat: 'soup', price: 4.00, diet: 'vegan', al: ['celery'], n: [140, 6, 3, 18, 10, 2.5, 1.5],
        name: { en: 'Carrot and coriander soup', nl: 'Wortel-koriandersoep' },
        desc: { en: 'Smooth carrot soup with coriander and a touch of coconut.', nl: 'Gladde wortelsoep met koriander en een vleugje kokos.' } },
      { id: 'risotto', cat: 'main', price: 7.00, diet: 'veg', al: ['milk', 'celery'], n: [560, 20, 11, 76, 3, 16, 1.9],
        name: { en: 'Mushroom risotto', nl: 'Paddenstoelenrisotto' },
        desc: { en: 'Creamy risotto with mushrooms, cheese and thyme.', nl: 'Romige risotto met paddenstoelen, kaas en tijm.' } },
    ],
    4: [
      { id: 'paddenstoelensoep', cat: 'soup', price: 4.00, diet: 'vegan', al: ['celery'], n: [150, 9, 4, 13, 3, 4, 1.6],
        name: { en: 'Mushroom soup', nl: 'Paddenstoelensoep' },
        desc: { en: 'Creamy mushroom soup with thyme, made without dairy.', nl: 'Romige paddenstoelensoep met tijm, zonder zuivel.' } },
      { id: 'falafel', cat: 'main', price: 7.00, diet: 'vegan', al: ['gluten', 'sesame'], n: [620, 28, 3.5, 70, 8, 20, 2.2],
        name: { en: 'Falafel bowl', nl: 'Falafelbowl' },
        desc: { en: 'Falafel, bulgur, hummus, pickled red onion and tahini dressing.', nl: 'Falafel, bulgur, hummus, ingelegde rode ui en tahinidressing.' } },
    ],
    5: [
      { id: 'preisoep', cat: 'soup', price: 4.00, diet: 'vegan', al: ['celery'], n: [140, 5, 0.8, 20, 4, 3, 1.6],
        name: { en: 'Leek and potato soup', nl: 'Prei-aardappelsoep' },
        desc: { en: 'Smooth soup of leek and potato with chives.', nl: 'Gladde soep van prei en aardappel met bieslook.' } },
      { id: 'pesto', cat: 'main', price: 7.00, diet: 'veg', al: ['gluten', 'milk', 'nuts'], n: [640, 30, 7, 72, 4, 20, 1.5],
        name: { en: 'Pasta pesto', nl: 'Pasta pesto' },
        desc: { en: 'Pasta with basil pesto, cherry tomatoes and rocket.', nl: 'Pasta met basilicumpesto, cherrytomaatjes en rucola.' } },
    ],
  },

  // Angolo senza glutine: per celiaci, preparato in una zona separata e confezionato a parte.
  glutenFree: [
    { id: 'gf-cookie', cat: 'sweet', price: 1.80, diet: 'vegan', gf: true, al: ['nuts'], n: [190, 9, 4, 25, 12, 2.5, 0.2],
      name: { en: 'Gluten-free vegan cookie', nl: 'Glutenvrije vegan koek' },
      desc: { en: 'Made with almond and rice flour, individually wrapped.', nl: 'Van amandel- en rijstmeel, per stuk verpakt.' } },
    { id: 'gf-soep', cat: 'soup', price: 4.00, diet: 'vegan', gf: true, al: ['celery'], n: [110, 3.5, 0.5, 15, 9, 3, 1.8],
      name: { en: 'Gluten-free tomato soup', nl: 'Glutenvrije tomatensoep' },
      desc: { en: 'Made with gluten-free stock, served in a sealed cup.', nl: 'Bereid met glutenvrije bouillon, geserveerd in een afgesloten beker.' } },
    { id: 'yoghurt', cat: 'sweet', price: 1.50, diet: 'veg', gf: true, al: ['milk'], n: [150, 5, 3.2, 18, 14, 8, 0.2],
      name: { en: 'Yoghurt with fruit', nl: 'Yoghurt met fruit' },
      desc: { en: 'Greek-style yoghurt with fresh fruit, in a sealed cup.', nl: 'Griekse yoghurt met vers fruit, in een afgesloten beker.' } },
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
// Lo staff può sostituirle dal pannello staff; la zuppa senza glutine usa la stessa foto della tomatensoep.
// Alcune foto di piatti olandesi restano perché le usa presentation.html come sfondo delle slide.
const PHOTOS = {
  tomatensoep: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Tomato_soup%2C_Turkish_style.jpg/500px-Tomato_soup%2C_Turkish_style.jpg',
    by: 'E4024', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Tomato_soup,_Turkish_style.jpg' },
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
  paddenstoelensoep: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Mushroom_soup_with_Madeira_cream.jpg/500px-Mushroom_soup_with_Madeira_cream.jpg',
    by: 'Siobhan Leachman', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Mushroom_soup_with_Madeira_cream.jpg' },
  pompoencurry: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Chana_Masala_in_Paul%C3%ADnia%2C_2023-10-16.jpg/500px-Chana_Masala_in_Paul%C3%ADnia%2C_2023-10-16.jpg',
    by: 'Parzeus', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Chana_Masala_in_Paul%C3%ADnia,_2023-10-16.jpg' },
  preisoep: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Potato_Leek_Soup_%284258747258%29.jpg/500px-Potato_Leek_Soup_%284258747258%29.jpg',
    by: 'Vegan Feast Catering', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Potato_Leek_Soup_(4258747258).jpg' },
  kibbeling: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Kibbeling_mit_Kartoffelsalat%2C_Vareler_Hafen.jpg/500px-Kibbeling_mit_Kartoffelsalat%2C_Vareler_Hafen.jpg',
    by: 'Nemracc', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Kibbeling_mit_Kartoffelsalat,_Vareler_Hafen.jpg' },
  cortado: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Desayuno_con_tortitas_en_Becerril_de_la_Sierra.jpg/500px-Desayuno_con_tortitas_en_Becerril_de_la_Sierra.jpg',
    by: 'Verónica Ortega', license: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Desayuno_con_tortitas_en_Becerril_de_la_Sierra.jpg' },
  cappuccino: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/A_cup_of_cappuccino_at_Indooroopilly_Shopping_Centre.JPG/500px-A_cup_of_cappuccino_at_Indooroopilly_Shopping_Centre.JPG',
    by: 'Kgbo', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:A_cup_of_cappuccino_at_Indooroopilly_Shopping_Centre.JPG' },
  flatwhite: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Flat_White_1.jpg/500px-Flat_White_1.jpg',
    by: '책읽는달팽', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Flat_White_1.jpg' },
  latte: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Caffe_Latte_at_Pulse_Cafe.jpg/500px-Caffe_Latte_at_Pulse_Cafe.jpg',
    by: 'B adger1', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Caffe_Latte_at_Pulse_Cafe.jpg' },
  'saffron-latte': { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Zafrani_dum_chai.jpg/500px-Zafrani_dum_chai.jpg',
    by: 'Shaharbano', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Zafrani_dum_chai.jpg' },
  chocolade: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Studying_with_hot_chocolate.jpg/500px-Studying_with_hot_chocolate.jpg',
    by: 'Punker1999', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Studying_with_hot_chocolate.jpg' },
  chai: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Chai_latte_-_Cafe_Coho%2C_Queens_Road%2C_Brighton_2024-03-06.jpg/500px-Chai_latte_-_Cafe_Coho%2C_Queens_Road%2C_Brighton_2024-03-06.jpg',
    by: 'Andy Li', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Chai_latte_-_Cafe_Coho,_Queens_Road,_Brighton_2024-03-06.jpg' },
  kurkuma: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Turmeric_Latte_%2843134398655%29.jpg/500px-Turmeric_Latte_%2843134398655%29.jpg',
    by: 'Ella Olsson from Stockholm, Sweden', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Turmeric_Latte_(43134398655).jpg' },
  muntthee: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Fresh_mint_tea_in_a_glass.jpg/500px-Fresh_mint_tea_in_a_glass.jpg',
    by: 'Mark Jason Dominus', license: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Fresh_mint_tea_in_a_glass.jpg' },
  gemberthee: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Kullad_chai.jpg/500px-Kullad_chai.jpg',
    by: 'Thecuriouseye', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Kullad_chai.jpg' },
  thee: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Corn_tea_cup_teapot.jpg/500px-Corn_tea_cup_teapot.jpg',
    by: 'KQuhen', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Corn_tea_cup_teapot.jpg' },
  smoothie: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Fresh_fruit_smoothie_preparation_with_assorted_fruits_on_a_table.jpg/500px-Fresh_fruit_smoothie_preparation_with_assorted_fruits_on_a_table.jpg',
    by: 'Shixart1985', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Fresh_fruit_smoothie_preparation_with_assorted_fruits_on_a_table.jpg' },
  limonade: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Lemonade_2.jpg/500px-Lemonade_2.jpg',
    by: 'Shisma', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Lemonade_2.jpg' },
  bruiswater: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Sparkling_Water_with_Mint_in_Glass_Cup.jpg/500px-Sparkling_Water_with_Mint_in_Glass_Cup.jpg',
    by: 'Tony Webster', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Sparkling_Water_with_Mint_in_Glass_Cup.jpg' },
  'baguette-kaas': { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Pork_and_duck_pate_with_orange%2C_olives%2C_and_Jarlsberg_cheese_on_a_baguette_-_Massachusetts.jpg/500px-Pork_and_duck_pate_with_orange%2C_olives%2C_and_Jarlsberg_cheese_on_a_baguette_-_Massachusetts.jpg',
    by: 'Daderot', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Pork_and_duck_pate_with_orange,_olives,_and_Jarlsberg_cheese_on_a_baguette_-_Massachusetts.jpg' },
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
  wortelsoep: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Soup_of_the_day_%28carrot_and_potato%29_-_Vios_2024-01-09.jpg/500px-Soup_of_the_day_%28carrot_and_potato%29_-_Vios_2024-01-09.jpg',
    by: 'Andy Li', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Soup_of_the_day_(carrot_and_potato)_-_Vios_2024-01-09.jpg' },
  lasagne: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Meaty_Lasagna_8of8_%288736299782%29.jpg/500px-Meaty_Lasagna_8of8_%288736299782%29.jpg',
    by: 'Breville USA', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Meaty_Lasagna_8of8_(8736299782).jpg' },
  risotto: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Mushroom_and_Leek_Risotto_%2849535206656%29.jpg/500px-Mushroom_and_Leek_Risotto_%2849535206656%29.jpg',
    by: 'spurekar', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Mushroom_and_Leek_Risotto_(49535206656).jpg' },
  falafel: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Falafel_Super_Bowl_Salad_-_Leon_2025-10-27.jpg/500px-Falafel_Super_Bowl_Salad_-_Leon_2025-10-27.jpg',
    by: 'Andy Li', license: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Falafel_Super_Bowl_Salad_-_Leon_2025-10-27.jpg' },
  pesto: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Pasta_al_pesto_fatto_in_casa.jpg/500px-Pasta_al_pesto_fatto_in_casa.jpg',
    by: 'Marco Del Torchio 95', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Pasta_al_pesto_fatto_in_casa.jpg' },
  'gf-cookie': { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Oat_pulp_cookies_3.jpg/500px-Oat_pulp_cookies_3.jpg',
    by: 'Shisma', license: 'CC BY 4.0', page: 'https://commons.wikimedia.org/wiki/File:Oat_pulp_cookies_3.jpg' },
  yoghurt: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Yogurt_parfait_cups_with_fruit_in_an_IGA_store%2C_Limoilou%2C_Quebec_City.jpg/500px-Yogurt_parfait_cups_with_fruit_in_an_IGA_store%2C_Limoilou%2C_Quebec_City.jpg',
    by: 'Wilfredo Rodríguez (Wilfredor)', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Yogurt_parfait_cups_with_fruit_in_an_IGA_store,_Limoilou,_Quebec_City.jpg' },
};
PHOTOS['gf-soep'] = PHOTOS.tomatensoep;
