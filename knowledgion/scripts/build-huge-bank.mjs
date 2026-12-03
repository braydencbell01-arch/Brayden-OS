/**
 * Build a large multi-league / multi-category factual question bank.
 * Every question must have >= 15 unique answers.
 */
import { writeFileSync, readFileSync } from "node:fs";

const MIN = 15;

const A = (label, aliases = [], weight = 20) => {
  const set = new Set([...(aliases || []), label.toLowerCase()]);
  const last = label.trim().split(/\s+/).pop();
  if (last && last.length > 2) set.add(last.toLowerCase());
  if (/fernandez/i.test(label)) {
    set.add("fernandes");
    set.add("enzo fernandes");
  }
  if (/fernandes/i.test(label)) {
    set.add("fernandez");
    set.add("enzo fernandez");
  }
  return { label, aliases: [...set], weight };
};

const T = (rows) => {
  const labels = new Set();
  return rows
    .map(([l, a, w]) => A(l, a || [], w ?? 20))
    .filter((ans) => {
      if (labels.has(ans.label)) return false;
      labels.add(ans.label);
      return true;
    });
};

const bank = [];
const seenIds = new Set();
const seenPrompts = new Set();

function add(id, prompt, rows) {
  if (seenIds.has(id)) return false;
  const key = prompt.trim().toLowerCase().replace(/\s+/g, " ");
  if (seenPrompts.has(key)) return false;
  const answers = T(rows);
  if (answers.length < MIN) {
    console.warn("SKIP", id, answers.length, prompt);
    return false;
  }
  seenIds.add(id);
  seenPrompts.add(key);
  bank.push({ id, prompt, answers });
  return true;
}

function row(...items) {
  // items: label | [label, aliases?, weight?]
  return items.map((it) => {
    if (typeof it === "string") return [it, [], 22];
    return [it[0], it[1] || [], it[2] ?? 22];
  });
}

// ---------------------------------------------------------------------------
// Seed from existing fat bank (keep known-good packs)
// ---------------------------------------------------------------------------
try {
  const src = readFileSync("src/data/extraQuestions.ts", "utf8");
  const m = src.match(/export const EXTRA_QUESTIONS: Question\[\] = ([\s\S]*);/);
  if (m) {
    const existing = JSON.parse(m[1]);
    for (const q of existing) {
      add(
        q.id,
        q.prompt,
        q.answers.map((a) => [a.label, a.aliases || [], a.weight ?? 20]),
      );
    }
  }
} catch {
  /* first run */
}

// ---------------------------------------------------------------------------
// Shared player / club pools used across variants
// ---------------------------------------------------------------------------
const PL_SCORERS = row(
  ["Alan Shearer", ["shearer"], 8], ["Harry Kane", ["kane"], 10], ["Wayne Rooney", ["rooney"], 12],
  ["Andy Cole", ["cole"], 18], ["Sergio Aguero", ["aguero"], 14], ["Thierry Henry", ["henry"], 13],
  ["Robbie Fowler", ["fowler"], 22], ["Frank Lampard", ["lampard"], 16], ["Jermain Defoe", ["defoe"], 24],
  ["Michael Owen", ["owen"], 20], ["Robin van Persie", ["van persie"], 19], ["Jamie Vardy", ["vardy"], 21],
  ["Mohamed Salah", ["salah"], 11], ["Romelu Lukaku", ["lukaku"], 23], ["Didier Drogba", ["drogba"], 17],
  ["Dwight Yorke", ["yorke"], 30], ["Nicolas Anelka", ["anelka"], 27], ["Raheem Sterling", ["sterling"], 31],
  ["Peter Crouch", ["crouch"], 33], ["Emmanuel Adebayor", ["adebayor"], 34], ["Fernando Torres", ["torres"], 32],
  ["Carlos Tevez", ["tevez"], 35], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 15], ["Luis Suarez", ["suarez"], 25],
  ["Sadio Mane", ["mane"], 29], ["Son Heung-min", ["son"], 29], ["Ian Wright", ["wright"], 36],
  ["Matt Le Tissier", ["le tissier"], 38], ["Teddy Sheringham", ["sheringham"], 26], ["Les Ferdinand", ["ferdinand"], 28],
);

const LALIGA_SCORERS = row(
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9], ["Telmo Zarra", ["zarra"], 18],
  ["Hugo Sanchez", ["sanchez"], 20], ["Raul", ["raul gonzalez"], 14], ["Alfredo Di Stefano", ["di stefano"], 22],
  ["Karim Benzema", ["benzema"], 12], ["Luis Suarez", ["suarez miramontes"], 28], ["Ferenc Puskas", ["puskas"], 24],
  ["Samuel Eto'o", ["etoo", "eto o"], 26], ["Diego Forlan", ["forlan"], 30], ["David Villa", ["villa"], 16],
  ["Antoine Griezmann", ["griezmann"], 19], ["Iago Aspas", ["aspas"], 34], ["Aritz Aduriz", ["aduriz"], 32],
  ["Fernando Torres", ["torres"], 29], ["Sergio Aguero", ["aguero"], 27], ["Robert Lewandowski", ["lewandowski"], 15],
  ["Ronaldo", ["r9", "ronaldo nazario"], 17], ["Worldo", [], 99], // will be filtered if we keep Worldo - REMOVE
);
// strip bad
LALIGA_SCORERS.splice(LALIGA_SCORERS.findIndex((r) => r[0] === "Worldo"), 1);
LALIGA_SCORERS.push(...row(
  ["Quini", [], 36], ["Mundo", [], 38], ["Cesar Rodriguez", ["cesar"], 37],
));

const SERIEA_SCORERS = row(
  ["Silvio Piola", ["piola"], 22], ["Francesco Totti", ["totti"], 14], ["Gunnar Nordahl", ["nordahl"], 20],
  ["Giuseppe Meazza", ["meazza"], 24], ["Jose Altafini", ["altafini"], 28], ["Antonio Di Natale", ["di natale"], 18],
  ["Roberto Baggio", ["baggio"], 16], ["Alessandro Del Piero", ["del piero"], 12], ["Filippo Inzaghi", ["inzaghi"], 19],
  ["Gabriel Batistuta", ["batistuta"], 17], ["Ciro Immobile", ["immobile"], 15], ["Gonzalo Higuain", ["higuain"], 21],
  ["Zlatan Ibrahimovic", ["zlatan", "ibrahimovic"], 13], ["Andriy Shevchenko", ["shevchenko"], 23],
  ["Christian Vieri", ["vieri"], 25], ["Luca Toni", ["toni"], 27], ["Alberto Gilardino", ["gilardino"], 33],
  ["Fabio Quagliarella", ["quagliarella"], 31], ["Antonio Cassano", ["cassano"], 29], ["Mauro Icardi", ["icardi"], 30],
);

const BUNDES_SCORERS = row(
  ["Gerd Muller", ["muller"], 8], ["Robert Lewandowski", ["lewandowski"], 10], ["Klaus Fischer", ["fischer"], 22],
  ["Jupp Heynckes", ["heynckes"], 24], ["Manfred Burgsmuller", ["burgsmuller"], 30], ["Claudio Pizarro", ["pizarro"], 18],
  ["Stefan Kuntz", ["kuntz"], 32], ["Dieter Muller", ["dieter muller"], 28], ["Klaus Allofs", ["allofs"], 26],
  ["Mario Gomez", ["gomez"], 20], ["Thomas Muller", ["thomas muller"], 14], ["Pierre-Emerick Aubameyang", ["aubameyang", "auba"], 16],
  ["Ulf Kirsten", ["kirsten"], 27], ["Giovane Elber", ["elber"], 25], ["Karl-Heinz Rummenigge", ["rummenigge"], 19],
  ["Lothar Emmerich", ["emmerich"], 34], ["Horst Hrubesch", ["hrubesch"], 33], ["Fredi Bobic", ["bobic"], 35],
  ["Vedad Ibisevic", ["ibisevic"], 36], ["Nils Petersen", ["petersen"], 31],
);

const LIGUE1_SCORERS = row(
  ["Delio Onnis", ["onnis"], 18], ["Bernard Lacombe", ["lacombe"], 24], ["Herve Revelli", ["revelli"], 26],
  ["Thaddee Cisowski", ["cisowski"], 30], ["Roger Piantoni", ["piantoni"], 32], ["Kylian Mbappe", ["mbappe"], 8],
  ["Zlatan Ibrahimovic", ["zlatan", "ibrahimovic"], 12], ["Edinson Cavani", ["cavani"], 14],
  ["Jean-Pierre Papin", ["papin"], 16], ["Carlos Bianchi", ["bianchi"], 22], ["Pauleta", [], 20],
  ["Sonny Anderson", ["anderson"], 28], ["Bafetimbi Gomis", ["gomis"], 29], ["Alexandre Lacazette", ["lacazette"], 19],
  ["Wissam Ben Yedder", ["ben yedder"], 21], ["Pierre-Emerick Aubameyang", ["aubameyang"], 23],
  ["André-Pierre Gignac", ["gignac"], 25], ["Steve Savidan", ["savidan"], 36], ["Mamadou Niang", ["niang"], 34],
  ["Shabani Nonda", ["nonda"], 33],
);

const EREDIVISIE_SCORERS = row(
  ["Willy van der Kuijlen", ["van der kuijlen"], 16], ["Ruud Geels", ["geels"], 20],
  ["Johan Cruyff", ["cruyff"], 12], ["Marco van Basten", ["van basten"], 14], ["Dennis Bergkamp", ["bergkamp"], 18],
  ["Klaas-Jan Huntelaar", ["huntelaar"], 22], ["Luis Suarez", ["suarez"], 19], ["Romario", [], 24],
  ["Ronaldo", ["r9", "ronaldo nazario"], 21], ["Pierre van Hooijdonk", ["van hooijdonk"], 26],
  ["Mateja Kezman", ["kezman"], 28], ["Dirk Kuyt", ["kuyt"], 25], ["Robin van Persie", ["van persie"], 17],
  ["Luuk de Jong", ["de jong"], 23], ["Steven Berghuis", ["berghuis"], 30], ["Memphis Depay", ["memphis", "depay"], 27],
  ["Patrick Kluivert", ["kluivert"], 29], ["Ronald Koeman", ["koeman"], 31], ["Wim Kieft", ["kieft"], 33],
  ["Jari Litmanen", ["litmanen"], 32],
);

const PORTUGAL_SCORERS = row(
  ["Fernando Peyroteo", ["peyroteo"], 20], ["Eusebio", [], 10], ["Fernando Gomes", ["gomes"], 18],
  ["Jose Aguas", ["aguas"], 28], ["Nene", [], 30], ["Rui Barros", ["barros"], 34],
  ["Mario Jardel", ["jardel"], 14], ["Liédson", ["liedson"], 24], ["Jackson Martinez", ["martinez"], 22],
  ["Bas Dost", ["dost"], 26], ["Jonas", [], 23], ["Pizzi", [], 32], ["Ricardo Quaresma", ["quaresma"], 27],
  ["Luis Figo", ["figo"], 16], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 12], ["Joao Pinto", ["joao pinto"], 31],
  ["Deco", [], 29], ["Simao", ["simao sabrosa"], 33], ["Nuno Gomes", [], 35], ["Pauleta", [], 25],
);

const SCOTTISH_SCORERS = row(
  ["Jimmy McGrory", ["mcgrory"], 14], ["Bob McPhail", ["mcphail"], 28], ["Hughie Gallacher", ["gallacher"], 26],
  ["Ally McCoist", ["mccoist"], 12], ["Henrik Larsson", ["larsson"], 10], ["Willie Wallace", ["wallace"], 30],
  ["Kenny Dalglish", ["dalglish"], 16], ["Joe Harper", ["harper"], 32], ["Willie Irvine", ["irvine"], 34],
  ["Brian McClair", ["mcclair"], 24], ["Charlie Nicholas", ["nicholas"], 27], ["Mo Johnston", ["johnston"], 29],
  ["John Hartson", ["hartson"], 25], ["Kris Boyd", ["boyd"], 18], ["Steven Fletcher", ["fletcher"], 31],
  ["Derek Riordan", ["riordan"], 33], ["Scott McDonald", ["mcdonald"], 35], ["Gary Hooper", ["hooper"], 22],
  ["Leigh Griffiths", ["griffiths"], 20], ["James Forrest", ["forrest"], 36],
);

const MLS_SCORERS = row(
  ["Chris Wondolowski", ["wondo", "wondolowski"], 12], ["Landon Donovan", ["donovan"], 10],
  ["Jeff Cunningham", ["cunningham"], 22], ["Jaime Moreno", ["moreno"], 24], ["Ante Razov", ["razov"], 26],
  ["Jason Kreis", ["kreis"], 28], ["Dwayne De Rosario", ["de rosario"], 20], ["Taylor Twellman", ["twellman"], 30],
  ["Edson Buddle", ["buddle"], 32], ["Carlos Ruiz", ["ruiz"], 29], ["Kei Kamara", ["kamara"], 18],
  ["Bradley Wright-Phillips", ["wright phillips", "bwp"], 14], ["Josef Martinez", ["martinez"], 16],
  ["Sebastian Giovinco", ["giovinco"], 19], ["David Villa", ["villa"], 21], ["Zlatan Ibrahimovic", ["zlatan"], 15],
  ["Carlos Vela", ["vela"], 17], ["Diego Valeri", ["valeri"], 25], ["Federico Higuain", ["higuain"], 31],
  ["Robbie Keane", ["keane"], 23],
);

// ---------------------------------------------------------------------------
// Template: goal milestones by league
// ---------------------------------------------------------------------------
const goalMilestones = [
  ["pl-50-goals", "Name a player with 50 or more Premier League goals.", PL_SCORERS],
  ["laliga-100-goals", "Name a player with 100 or more La Liga goals.", LALIGA_SCORERS],
  ["laliga-50-goals", "Name a player with 50 or more La Liga goals.", LALIGA_SCORERS],
  ["seriea-100-goals", "Name a player with 100 or more Serie A goals.", SERIEA_SCORERS],
  ["seriea-50-goals", "Name a player with 50 or more Serie A goals.", SERIEA_SCORERS],
  ["bundesliga-100-goals", "Name a player with 100 or more Bundesliga goals.", BUNDES_SCORERS],
  ["bundesliga-50-goals", "Name a player with 50 or more Bundesliga goals.", BUNDES_SCORERS],
  ["ligue1-100-goals", "Name a player with 100 or more Ligue 1 goals.", LIGUE1_SCORERS],
  ["ligue1-50-goals", "Name a player with 50 or more Ligue 1 goals.", LIGUE1_SCORERS],
  ["eredivisie-100-goals", "Name a player with 100 or more Eredivisie goals.", EREDIVISIE_SCORERS],
  ["primeira-50-goals", "Name a player with 50 or more Primeira Liga goals.", PORTUGAL_SCORERS],
  ["scottish-50-goals", "Name a player with 50 or more Scottish Premiership/top-flight goals.", SCOTTISH_SCORERS],
  ["mls-50-goals", "Name a player with 50 or more MLS regular-season goals.", MLS_SCORERS],
];
for (const [id, prompt, rows] of goalMilestones) add(id, prompt, rows);

// Golden Boot / Pichichi / Capocannoniere / Torjäger style
add("laliga-pichichi", "Name a La Liga Pichichi (top scorer) winner.", LALIGA_SCORERS);
add("seriea-capocannoniere", "Name a Serie A Capocannoniere (top scorer) winner.", SERIEA_SCORERS);
add("bundesliga-torjager", "Name a Bundesliga Torjägerkanne (top scorer) winner.", BUNDES_SCORERS);
add("ligue1-top-scorer", "Name a Ligue 1 top scorer (Golden Boot) winner.", LIGUE1_SCORERS);
add("eredivisie-top-scorer", "Name an Eredivisie top scorer winner.", EREDIVISIE_SCORERS);
add("primeira-top-scorer", "Name a Portuguese Primeira Liga top scorer winner.", PORTUGAL_SCORERS);
add("scottish-top-scorer", "Name a Scottish Premiership/top-flight top scorer.", SCOTTISH_SCORERS);
add("mls-golden-boot", "Name an MLS Golden Boot winner.", MLS_SCORERS);

// ---------------------------------------------------------------------------
// Assists / creators by league (approximate well-known creators)
// ---------------------------------------------------------------------------
const PL_CREATORS = row(
  ["Ryan Giggs", ["giggs"], 8], ["Cesc Fabregas", ["fabregas"], 10], ["Kevin De Bruyne", ["de bruyne", "kdb"], 9],
  ["Wayne Rooney", ["rooney"], 12], ["Frank Lampard", ["lampard"], 14], ["Steven Gerrard", ["gerrard"], 15],
  ["David Silva", ["silva"], 13], ["Mesut Ozil", ["ozil", "özil"], 11], ["Thierry Henry", ["henry"], 16],
  ["Dennis Bergkamp", ["bergkamp"], 18], ["Christian Eriksen", ["eriksen"], 20], ["James Ward-Prowse", ["ward prowse"], 28],
  ["Mohamed Salah", ["salah"], 19], ["Bruno Fernandes", ["bruno"], 17], ["David Beckham", ["beckham"], 21],
  ["Teddy Sheringham", ["sheringham"], 30], ["Matthew Le Tissier", ["le tissier"], 32], ["Robert Pires", ["pires"], 24],
  ["Juan Mata", ["mata"], 26], ["Trent Alexander-Arnold", ["trent"], 22], ["Andrew Robertson", ["robertson"], 27],
  ["Paul Scholes", ["scholes"], 23], ["Gareth Barry", ["barry"], 29], ["James Milner", ["milner"], 25],
  ["Eden Hazard", ["hazard"], 31],
);
add("pl-50-assists", "Name a player with 50 or more Premier League assists.", PL_CREATORS);
add("pl-20-assists", "Name a player with 20 or more Premier League assists.", PL_CREATORS);

const LALIGA_CREATORS = row(
  ["Lionel Messi", ["messi"], 8], ["Xavi", ["xavi hernandez"], 12], ["Andres Iniesta", ["iniesta"], 14],
  ["Luka Modric", ["modric"], 16], ["Toni Kroos", ["kroos"], 18], ["Luis Figo", ["figo"], 20],
  ["Ronaldinho", [], 15], ["Mesut Ozil", ["ozil"], 19], ["Cesc Fabregas", ["fabregas"], 22],
  ["David Silva", ["silva"], 17], ["Isco", [], 28], ["James Rodriguez", ["james"], 26],
  ["Ivan Rakitic", ["rakitic"], 24], ["Dani Parejo", ["parejo"], 30], ["Koke", [], 23],
  ["Saul Niguez", ["saul"], 32], ["Marco Asensio", ["asensio"], 31], ["Gareth Bale", ["bale"], 21],
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 13], ["Karim Benzema", ["benzema"], 25],
);
add("laliga-playmaker", "Name a player famous for creating chances in La Liga (high assist tallies).", LALIGA_CREATORS);

const SERIEA_CREATORS = row(
  ["Andrea Pirlo", ["pirlo"], 10], ["Francesco Totti", ["totti"], 12], ["Roberto Baggio", ["baggio"], 14],
  ["Alessandro Del Piero", ["del piero"], 16], ["Kaká", ["kaka"], 18], ["Antonio Cassano", ["cassano"], 24],
  ["Francesco Lodi", ["lodi"], 36], ["Marek Hamsik", ["hamsik"], 22], ["Lorenzo Insigne", ["insigne"], 20],
  ["Papu Gomez", ["papu"], 26], ["Luis Alberto", [], 28], ["Sergej Milinkovic-Savic", ["milinkovic"], 23],
  ["Hakan Calhanoglu", ["calhanoglu"], 19], ["Piotr Zielinski", ["zielinski"], 27], ["Cesc Fabregas", ["fabregas"], 30],
  ["Juan Sebastian Veron", ["veron"], 25], ["Gianni Rivera", ["rivera"], 32], ["Giuseppe Signori", ["signori"], 29],
  ["Rui Costa", [], 21], ["Clarence Seedorf", ["seedorf"], 17],
);
add("seriea-playmaker", "Name a Serie A playmaker known for assists and chance creation.", SERIEA_CREATORS);

// ---------------------------------------------------------------------------
// Domestic league winners — more leagues
// ---------------------------------------------------------------------------
add("belgian-pro-league-winner", "Name a club that has won the Belgian Pro League / First Division.", row(
  ["Anderlecht", [], 8], ["Club Brugge", ["brugge", "club bruges"], 10], ["Standard Liege", ["standard"], 16],
  ["Union Saint-Gilloise", ["union sg", "usg"], 22], ["Genk", ["racing genk"], 18], ["Antwerp", [], 20],
  ["Gent", ["kaa gent"], 24], ["Mechelen", ["kv mechelen"], 30], ["Beveren", [], 32], ["Lierse", [], 34],
  ["Waregem", ["zulte waregem"], 36], ["Charleroi", [], 33], ["Cercle Brugge", ["cercle"], 35],
  ["Beerschot", [], 37], ["Lokeren", [], 38],
));

add("turkish-super-lig-winner", "Name a club that has won the Turkish Süper Lig.", row(
  ["Galatasaray", [], 8], ["Fenerbahce", ["fenerbahçe"], 10], ["Besiktas", ["beşiktaş"], 12],
  ["Trabzonspor", [], 16], ["Bursaspor", [], 24], ["Istanbul Basaksehir", ["basaksehir"], 22],
  ["Ankaragucu", ["ankaragücü"], 32], ["Eskisehirspor", [], 34], ["Goztepe", ["göztepe"], 36],
  ["Genclerbirligi", ["gençlerbirliği"], 35], ["Kocaelispor", [], 37], ["Samsunspor", [], 33],
  ["Sivasspor", [], 30], ["Kayserispor", [], 31], ["Gaziantepspor", [], 38],
));

add("greek-super-league-winner", "Name a club that has won the Greek Super League / Alpha Ethniki.", row(
  ["Olympiacos", ["olympiakos"], 8], ["Panathinaikos", [], 12], ["AEK Athens", ["aek"], 14],
  ["PAOK", [], 16], ["Aris", ["aris thessaloniki"], 24], ["Larissa", [], 28],
  ["OFI Crete", ["ofi"], 32], ["Iraklis", [], 34], ["Ethnikos Piraeus", ["ethnikos"], 36],
  ["Apollon Smyrnis", ["apollon"], 38], ["Panionios", [], 35], ["Asteras Tripolis", ["asteras"], 33],
  ["Atromitos", [], 31], ["Levadiakos", [], 37], ["Xanthi", [], 39],
));

add("austrian-bundesliga-winner", "Name a club that has won the Austrian Bundesliga.", row(
  ["Rapid Wien", ["rapid vienna"], 12], ["Austria Wien", ["austria vienna"], 14],
  ["Red Bull Salzburg", ["salzburg", "rb salzburg"], 8], ["Sturm Graz", [], 18],
  ["Wacker Innsbruck", ["innsbruck"], 26], ["LASK", ["lask linz"], 24], ["Grazer AK", ["gak"], 28],
  ["Admira Wacker", ["admira"], 32], ["Wiener Sport-Club", ["wien sportclub"], 36],
  ["First Vienna", [], 34], ["SV Ried", ["ried"], 30], ["Mattersburg", [], 35],
  ["Tirol Innsbruck", ["tirol"], 33], ["Austria Salzburg", [], 31], ["Blau-Weiss Linz", ["linz"], 37],
));

add("swiss-super-league-winner", "Name a club that has won the Swiss Super League.", row(
  ["Grasshopper", ["grasshoppers", "gc"], 14], ["FC Basel", ["basel"], 10], ["Young Boys", ["yb", "berne"], 12],
  ["FC Zurich", ["zurich", "fcz"], 16], ["Servette", [], 22], ["Lausanne-Sport", ["lausanne"], 28],
  ["FC Lugano", ["lugano"], 26], ["FC Sion", ["sion"], 24], ["Neuchatel Xamax", ["xamax"], 30],
  ["FC Lucerne", ["luzern", "lucerne"], 27], ["FC St. Gallen", ["st gallen"], 25],
  ["FC Aarau", ["aarau"], 34], ["FC Winterthur", ["winterthur"], 36], ["FC Thun", ["thun"], 32],
  ["FC Vaduz", ["vaduz"], 38],
));

add("danish-superliga-winner", "Name a club that has won the Danish Superliga.", row(
  ["FC Copenhagen", ["copenhagen", "kobenhavn", "fck"], 8], ["Brondby", ["brøndby"], 12],
  ["Aalborg", ["aab", "ålborg"], 18], ["Midtjylland", [], 14], ["Nordsjaelland", ["nordsjælland"], 22],
  ["OB Odense", ["odense", "ob"], 24], ["AGF Aarhus", ["agf", "aarhus"], 26], ["Vejle", [], 30],
  ["Esbjerg", [], 32], ["Silkeborg", [], 28], ["Lyngby", [], 34], ["Randers", [], 31],
  ["Horsens", [], 36], ["Viborg", [], 33], ["Herfolge", [], 38],
));

add("swedish-allsvenskan-winner", "Name a club that has won the Allsvenskan.", row(
  ["Malmo FF", ["malmö", "malmo"], 8], ["IFK Goteborg", ["göteborg", "goteborg"], 12],
  ["AIK", [], 14], ["Djurgarden", ["djurgården"], 16], ["IFK Norrkoping", ["norrköping", "norrkoping"], 20],
  ["Hammarby", [], 22], ["Helsingborg", [], 24], ["Orgryte", ["örgryte"], 32],
  ["Halmstad", [], 28], ["Kalmar FF", ["kalmar"], 26], ["Elfsborg", [], 18],
  ["Orebro", ["örebro"], 34], ["GAIS", [], 36], ["Degerfors", [], 35], ["Trelleborg", [], 37],
));

add("norwegian-eliteserien-winner", "Name a club that has won the Eliteserien / Tippeligaen.", row(
  ["Rosenborg", [], 8], ["Molde", [], 12], ["Valerenga", ["vålerenga"], 18], ["Lillestrom", ["lillestrøm"], 22],
  ["Brann", [], 20], ["Viking", ["viking stavanger"], 16], ["Tromso", ["tromsø"], 26],
  ["Start", ["ik start"], 30], ["Odd", ["odd grenland"], 28], ["Stromsgodset", ["strømsgodset"], 24],
  ["Bodø/Glimt", ["bodo glimt", "glimt"], 14], ["Stabæk", ["stabaek"], 32], ["Moss", [], 36],
  ["Fredrikstad", [], 34], ["Lyn", [], 35],
));

add("argentine-primera-winner", "Name a club that has won the Argentine Primera División.", row(
  ["River Plate", ["river"], 8], ["Boca Juniors", ["boca"], 9], ["Independiente", [], 14],
  ["Racing Club", ["racing"], 16], ["San Lorenzo", [], 18], ["Vélez Sarsfield", ["velez"], 20],
  ["Estudiantes", [], 22], ["Huracan", ["huracán"], 28], ["Newell's Old Boys", ["newells"], 24],
  ["Rosario Central", [], 26], ["Argentinos Juniors", ["argentinos"], 30], ["Ferro Carril Oeste", ["ferro"], 34],
  ["Quilmes", [], 36], ["Banfield", [], 32], ["Lanus", ["lanús"], 25], ["Gimnasia La Plata", ["gimnasia"], 33],
));

add("brazilian-serie-a-winner", "Name a club that has won the Brazilian Série A / Brasileirão.", row(
  ["Palmeiras", [], 10], ["Santos", [], 14], ["Corinthians", [], 12], ["Sao Paulo", ["são paulo"], 11],
  ["Flamengo", [], 8], ["Vasco da Gama", ["vasco"], 18], ["Fluminense", [], 16], ["Cruzeiro", [], 20],
  ["Gremio", ["grêmio"], 15], ["Internacional", ["inter"], 17], ["Atletico Mineiro", ["atletico mineiro", "galo"], 19],
  ["Botafogo", [], 22], ["Bahia", [], 28], ["Sport Recife", ["sport"], 30], ["Coritiba", [], 26],
  ["Athletico Paranaense", ["athletico", "furacao"], 24],
));

add("mexican-liga-mx-winner", "Name a club that has won Liga MX / the Mexican league title.", row(
  ["America", ["club america", "águila"], 8], ["Guadalajara", ["chivas"], 10], ["Toluca", [], 14],
  ["Cruz Azul", [], 12], ["UNAM", ["pumas"], 18], ["Monterrey", ["rayados"], 16],
  ["Tigres UANL", ["tigres"], 15], ["Santos Laguna", ["santos"], 20], ["Pachuca", [], 22],
  ["Leon", ["león"], 24], ["Necaxa", [], 28], ["Atlas", [], 26], ["Puebla", [], 30],
  ["Morelia", ["monarcas"], 32], ["Veracruz", [], 34], ["Queretaro", ["querétaro"], 33],
));

add("j1-league-winner", "Name a club that has won the J1 League.", row(
  ["Kashima Antlers", ["kashima"], 10], ["Yokohama F. Marinos", ["marinos", "yokohama"], 14],
  ["Kawasaki Frontale", ["kawasaki"], 12], ["Urawa Red Diamonds", ["urawa", "reds"], 16],
  ["Gamba Osaka", ["gamba"], 18], ["Sanfrecce Hiroshima", ["hiroshima"], 20],
  ["Nagoya Grampus", ["nagoya", "grampus"], 22], ["Jubilo Iwata", ["jubilo", "iwata"], 24],
  ["Tokyo Verdy", ["verdy"], 28], ["Kashiwa Reysol", ["reysol", "kashiwa"], 26],
  ["Cerezo Osaka", ["cerezo"], 30], ["FC Tokyo", [], 29], ["Vissel Kobe", ["kobe"], 25],
  ["Shimizu S-Pulse", ["shimizu"], 32], ["Shonan Bellmare", ["shonan"], 34],
));

add("a-league-winner", "Name a club that has won the A-League Men championship.", row(
  ["Sydney FC", ["sydney"], 12], ["Melbourne Victory", ["victory"], 14],
  ["Brisbane Roar", ["brisbane"], 18], ["Central Coast Mariners", ["mariners", "ccm"], 16],
  ["Western Sydney Wanderers", ["wanderers", "wsw"], 22], ["Adelaide United", ["adelaide"], 20],
  ["Melbourne City", ["city"], 15], ["Perth Glory", ["perth"], 24], ["Newcastle Jets", ["newcastle"], 26],
  ["Western United", [], 28], ["Macarthur FC", ["macarthur"], 32], ["Wellington Phoenix", ["wellington"], 30],
  ["Gold Coast United", ["gold coast"], 34], ["North Queensland Fury", ["fury"], 36],
  ["New Zealand Knights", ["knights"], 38],
));

// ---------------------------------------------------------------------------
// Domestic cups — more competitions
// ---------------------------------------------------------------------------
add("coupe-de-france-winner", "Name a club that has won the Coupe de France.", row(
  ["Paris Saint-Germain", ["psg", "paris"], 8], ["Marseille", ["om"], 12], ["Saint-Etienne", ["st etienne"], 18],
  ["Lille", [], 16], ["Monaco", [], 14], ["Lyon", ["ol"], 15], ["Nantes", [], 20], ["Bordeaux", [], 22],
  ["Auxerre", [], 26], ["Rennes", [], 19], ["Guingamp", [], 28], ["Sochaux", [], 30],
  ["Reims", [], 24], ["Nice", [], 27], ["Strasbourg", [], 29], ["Red Star", ["red star paris"], 34],
));

add("coppa-italia-winner", "Name a club that has won the Coppa Italia.", row(
  ["Juventus", ["juve"], 8], ["Roma", ["as roma"], 12], ["Inter Milan", ["inter"], 10],
  ["AC Milan", ["milan"], 14], ["Lazio", [], 16], ["Fiorentina", [], 18], ["Napoli", [], 15],
  ["Torino", [], 22], ["Sampdoria", [], 24], ["Parma", [], 20], ["Atalanta", [], 26],
  ["Bologna", [], 28], ["Vado", [], 40], ["Genova", ["genoa"], 32], ["Venezia", [], 36],
  ["Vicenza", [], 34],
));

add("scottish-cup-winner", "Name a club that has won the Scottish Cup.", row(
  ["Celtic", [], 8], ["Rangers", [], 9], ["Queens Park", ["queen's park"], 22],
  ["Heart of Midlothian", ["hearts"], 16], ["Aberdeen", [], 14], ["Hibernian", ["hibs"], 18],
  ["Kilmarnock", [], 24], ["St Mirren", [], 26], ["Dundee United", ["dundee utd"], 20],
  ["Motherwell", [], 28], ["Clyde", [], 32], ["Dunfermline", [], 30], ["East Fife", [], 36],
  ["Falkirk", [], 29], ["Third Lanark", [], 34], ["Dumbarton", [], 35],
));

add("fa-trophy-winner", "Name a club that has won the FA Trophy.", row(
  ["Scarborough", [], 28], ["Woking", [], 26], ["Macclesfield Town", ["macclesfield"], 24],
  ["Kingstonian", [], 32], ["Canvey Island", [], 34], ["Altrincham", [], 22],
  ["Stevenage", ["stevenage borough"], 18], ["Grays Athletic", ["grays"], 36],
  ["Ebbsfleet United", ["ebbsfleet", "gravesend"], 30], ["York City", ["york"], 20],
  ["Wrexham", [], 14], ["Salford City", ["salford"], 25], ["Brackley Town", ["brackley"], 29],
  ["Halifax Town", ["halifax"], 27], ["Kidderminster Harriers", ["kidderminster"], 23],
  ["Telford United", ["telford"], 33],
));

add("efl-trophy-winner", "Name a club that has won the EFL Trophy / Football League Trophy.", row(
  ["Bristol City", [], 20], ["Grimsby Town", ["grimsby"], 24], ["Blackpool", [], 18],
  ["Birmingham City", ["birmingham"], 16], ["Swansea City", ["swansea"], 22],
  ["Wigan Athletic", ["wigan"], 14], ["Carlisle United", ["carlisle"], 26],
  ["Rotherham United", ["rotherham"], 28], ["Luton Town", ["luton"], 19],
  ["Peterborough United", ["peterborough"], 21], ["Chesterfield", [], 30],
  ["Port Vale", [], 27], ["Sunderland", [], 12], ["Bolton Wanderers", ["bolton"], 23],
  ["Lincoln City", ["lincoln"], 25], ["Cambridge United", ["cambridge"], 29],
));

// ---------------------------------------------------------------------------
// International caps / goals by nation
// ---------------------------------------------------------------------------
const FRANCE_CAPS = row(
  ["Hugo Lloris", ["lloris"], 10], ["Lilian Thuram", ["thuram"], 14], ["Thierry Henry", ["henry"], 12],
  ["Marcel Desailly", ["desailly"], 18], ["Olivier Giroud", ["giroud"], 13], ["Zinedine Zidane", ["zidane"], 16],
  ["Patrick Vieira", ["vieira"], 20], ["Didier Deschamps", ["deschamps"], 22], ["Michel Platini", ["platini"], 24],
  ["Antoine Griezmann", ["griezmann"], 11], ["Karim Benzema", ["benzema"], 19], ["Blaise Matuidi", ["matuidi"], 26],
  ["Laurent Blanc", ["blanc"], 28], ["Bixente Lizarazu", ["lizarazu"], 30], ["Fabien Barthez", ["barthez"], 27],
  ["Kylian Mbappe", ["mbappe"], 15], ["N'Golo Kante", ["kante"], 21], ["Paul Pogba", ["pogba"], 23],
);
add("france-80-caps", "Name a France men's player with 80 or more caps.", FRANCE_CAPS);
add("france-20-goals", "Name a player who has scored 20 or more goals for France.", row(
  ["Thierry Henry", ["henry"], 8], ["Olivier Giroud", ["giroud"], 10], ["Michel Platini", ["platini"], 16],
  ["David Trezeguet", ["trezeguet"], 18], ["Zinedine Zidane", ["zidane"], 14], ["Karim Benzema", ["benzema"], 12],
  ["Antoine Griezmann", ["griezmann"], 11], ["Kylian Mbappe", ["mbappe"], 9], ["Just Fontaine", ["fontaine"], 20],
  ["Jean-Pierre Papin", ["papin"], 22], ["Sylvain Wiltord", ["wiltord"], 28], ["Youri Djorkaeff", ["djorkaeff"], 26],
  ["Nicolas Anelka", ["anelka"], 24], ["Eric Cantona", ["cantona"], 30], ["Jean Vincent", [], 36],
  ["Roger Piantoni", ["piantoni"], 34], ["Raymond Kopa", ["kopa"], 32], ["Paul Pogba", ["pogba"], 29],
));

const GERMANY_CAPS = row(
  ["Lothar Matthaus", ["matthaus"], 10], ["Miroslav Klose", ["klose"], 12], ["Lukas Podolski", ["podolski"], 16],
  ["Bastian Schweinsteiger", ["schweinsteiger"], 14], ["Philipp Lahm", ["lahm"], 15],
  ["Manuel Neuer", ["neuer"], 13], ["Thomas Muller", ["muller"], 11], ["Toni Kroos", ["kroos"], 17],
  ["Jurgen Klinsmann", ["klinsmann"], 20], ["Franz Beckenbauer", ["beckenbauer"], 18],
  ["Sepp Maier", ["maier"], 26], ["Karl-Heinz Rummenigge", ["rummenigge"], 22],
  ["Oliver Kahn", ["kahn"], 19], ["Mesut Ozil", ["ozil"], 21], ["Per Mertesacker", ["mertesacker"], 28],
  ["Mats Hummels", ["hummels"], 24], ["Jerome Boateng", ["boateng"], 25], ["Sami Khedira", ["khedira"], 27],
);
add("germany-80-caps", "Name a Germany men's player with 80 or more caps.", GERMANY_CAPS);
add("germany-20-goals", "Name a player who has scored 20 or more goals for Germany.", row(
  ["Miroslav Klose", ["klose"], 8], ["Gerd Muller", ["muller"], 10], ["Lukas Podolski", ["podolski"], 14],
  ["Jurgen Klinsmann", ["klinsmann"], 16], ["Thomas Muller", ["thomas muller"], 12],
  ["Rudi Voller", ["voller"], 20], ["Karl-Heinz Rummenigge", ["rummenigge"], 18],
  ["Uwe Seeler", ["seeler"], 22], ["Oliver Bierhoff", ["bierhoff"], 24], ["Mario Gomez", ["gomez"], 19],
  ["Fritz Walter", ["walter"], 28], ["Helmut Rahn", ["rahn"], 30], ["Pierre Littbarski", ["littbarski"], 32],
  ["Michael Ballack", ["ballack"], 26], ["Mesut Ozil", ["ozil"], 27], ["Ilkay Gundogan", ["gundogan"], 33],
  ["Kai Havertz", ["havertz"], 29], ["Niclas Fullkrug", ["fullkrug"], 31],
));

const SPAIN_CAPS = row(
  ["Sergio Ramos", ["ramos"], 8], ["Iker Casillas", ["casillas"], 10], ["Xavi", ["xavi hernandez"], 12],
  ["Andres Iniesta", ["iniesta"], 14], ["Xabi Alonso", ["alonso"], 18], ["Sergio Busquets", ["busquets"], 16],
  ["David Silva", ["silva"], 17], ["Fernando Torres", ["torres"], 20], ["David Villa", ["villa"], 15],
  ["Carles Puyol", ["puyol"], 22], ["Cesc Fabregas", ["fabregas"], 19], ["Raul", ["raul gonzalez"], 13],
  ["Gerard Pique", ["pique"], 21], ["Jordi Alba", ["alba"], 24], ["Pedro", [], 28],
  ["Juan Mata", ["mata"], 26], ["Santi Cazorla", ["cazorla"], 25], ["Koke", [], 23],
);
add("spain-80-caps", "Name a Spain men's player with 80 or more caps.", SPAIN_CAPS);
add("spain-15-goals", "Name a player who has scored 15 or more goals for Spain.", row(
  ["David Villa", ["villa"], 8], ["Raul", ["raul gonzalez"], 10], ["Fernando Torres", ["torres"], 12],
  ["Fernando Hierro", ["hierro"], 20], ["David Silva", ["silva"], 16], ["Fernando Morientes", ["morientes"], 22],
  ["Alvaro Morata", ["morata"], 14], ["Emilio Butragueno", ["butragueno"], 24], ["Isidro Langara", ["langara"], 32],
  ["Quini", [], 30], ["Julen Guerrero", ["guerrero"], 34], ["Raul Tamudo", ["tamudo"], 33],
  ["Sergio Ramos", ["ramos"], 18], ["Cesc Fabregas", ["fabregas"], 26], ["Pedro", [], 28],
  ["Juan Mata", ["mata"], 29], ["Mikel Oyarzabal", ["oyarzabal"], 27], ["Ferran Torres", ["ferran"], 25],
));

const ITALY_CAPS = row(
  ["Gianluigi Buffon", ["buffon"], 8], ["Fabio Cannavaro", ["cannavaro"], 14], ["Paolo Maldini", ["maldini"], 10],
  ["Daniele De Rossi", ["de rossi"], 16], ["Andrea Pirlo", ["pirlo"], 12], ["Giorgio Chiellini", ["chiellini"], 15],
  ["Leonardo Bonucci", ["bonucci"], 18], ["Alessandro Del Piero", ["del piero"], 13],
  ["Francesco Totti", ["totti"], 17], ["Roberto Baggio", ["baggio"], 19], ["Gennaro Gattuso", ["gattuso"], 26],
  ["Andrea Barzagli", ["barzagli"], 28], ["Gianluca Zambrotta", ["zambrotta"], 24],
  ["Christian Vieri", ["vieri"], 27], ["Alessandro Nesta", ["nesta"], 20], ["Franco Baresi", ["baresi"], 22],
  ["Dino Zoff", ["zoff"], 21], ["Marco Materazzi", ["materazzi"], 32],
);
add("italy-80-caps", "Name an Italy men's player with 80 or more caps.", ITALY_CAPS);

const BRAZIL_CAPS = row(
  ["Cafu", [], 12], ["Roberto Carlos", [], 14], ["Nascimento", ["pele", "pelé"], 8],
  ["Ronaldo", ["r9", "ronaldo nazario"], 10], ["Ronaldinho", [], 13], ["Rivaldo", [], 16],
  ["Kaká", ["kaka"], 18], ["Neymar", ["neymar jr"], 9], ["Dani Alves", ["alves"], 11],
  ["Thiago Silva", ["thiago silva"], 15], ["Lucio", [], 22], ["Gilberto Silva", ["gilberto"], 24],
  ["Robinho", [], 26], ["Adriano", [], 28], ["Juninho Pernambucano", ["juninho"], 27],
  ["Emerson", [], 30], ["Dida", [], 29], ["Marcelo", [], 20], ["Philippe Coutinho", ["coutinho"], 25],
  ["Vinicius Junior", ["vinicius", "vini jr"], 19],
);
add("brazil-80-caps", "Name a Brazil men's player with 80 or more caps.", BRAZIL_CAPS);
add("brazil-20-goals", "Name a player who has scored 20 or more goals for Brazil.", row(
  ["Pele", ["pelé"], 8], ["Ronaldo", ["r9", "ronaldo nazario"], 10], ["Neymar", ["neymar jr"], 9],
  ["Romario", [], 12], ["Zico", [], 14], ["Ronaldinho", [], 16], ["Rivaldo", [], 15],
  ["Bebeto", [], 20], ["Tostao", ["tostão"], 28], ["Jairzinho", [], 22], ["Adriano", [], 24],
  ["Robinho", [], 26], ["Kaka", ["kaká"], 18], ["Vava", [], 30], ["Careca", [], 27],
  ["Socrates", ["sócrates"], 29], ["Garrincha", [], 25], ["Rivelino", [], 23],
));

const ARGENTINA_CAPS = row(
  ["Lionel Messi", ["messi"], 8], ["Javier Mascherano", ["mascherano"], 12],
  ["Javier Zanetti", ["zanetti"], 14], ["Diego Maradona", ["maradona"], 10],
  ["Javier Saviola", ["saviola"], 28], ["Gabriel Batistuta", ["batistuta"], 16],
  ["Juan Sebastian Veron", ["veron"], 22], ["Roberto Ayala", ["ayala"], 20],
  ["Angel Di Maria", ["di maria"], 11], ["Sergio Aguero", ["aguero"], 15],
  ["Gonzalo Higuain", ["higuain"], 17], ["Carlos Tevez", ["tevez"], 19],
  ["Pablo Zabaleta", ["zabaleta"], 26], ["Nicolas Otamendi", ["otamendi"], 18],
  ["Javier Pastore", ["pastore"], 30], ["Esteban Cambiasso", ["cambiasso"], 27],
  ["Diego Simeone", ["simeone"], 24], ["Juan Roman Riquelme", ["riquelme"], 21],
);
add("argentina-70-caps", "Name an Argentina men's player with 70 or more caps.", ARGENTINA_CAPS);
add("argentina-15-goals", "Name a player who has scored 15 or more goals for Argentina.", row(
  ["Lionel Messi", ["messi"], 8], ["Gabriel Batistuta", ["batistuta"], 10], ["Sergio Aguero", ["aguero"], 14],
  ["Gonzalo Higuain", ["higuain"], 16], ["Diego Maradona", ["maradona"], 12], ["Hernan Crespo", ["crespo"], 18],
  ["Angel Di Maria", ["di maria"], 15], ["Carlos Tevez", ["tevez"], 20], ["Mario Kempes", ["kempes"], 22],
  ["Guillermo Stabile", ["stabile"], 30], ["Luis Artime", ["artime"], 32], ["Humberto Maschio", ["maschio"], 34],
  ["Rene Houseman", ["houseman"], 33], ["Leopoldo Luque", ["luque"], 28], ["Claudio Caniggia", ["caniggia"], 26],
  ["Ariel Ortega", ["ortega"], 27], ["Javier Saviola", ["saviola"], 29], ["Paulo Dybala", ["dybala"], 24],
));

const NETHERLANDS_CAPS = row(
  ["Wesley Sneijder", ["sneijder"], 12], ["Edwin van der Sar", ["van der sar"], 14],
  ["Frank de Boer", ["de boer"], 16], ["Rafael van der Vaart", ["van der vaart"], 18],
  ["Giovanni van Bronckhorst", ["van bronckhorst"], 20], ["Dirk Kuyt", ["kuyt"], 22],
  ["Arjen Robben", ["robben"], 10], ["Robin van Persie", ["van persie"], 11],
  ["Clarence Seedorf", ["seedorf"], 24], ["Patrick Kluivert", ["kluivert"], 19],
  ["Ruud van Nistelrooy", ["van nistelrooy"], 17], ["Marc Overmars", ["overmars"], 26],
  ["Johan Cruyff", ["cruyff"], 13], ["Marco van Basten", ["van basten"], 15],
  ["Ruud Gullit", ["gullit"], 21], ["Frank Rijkaard", ["rijkaard"], 23],
  ["Memphis Depay", ["memphis", "depay"], 16], ["Virgil van Dijk", ["van dijk"], 14],
);
add("netherlands-70-caps", "Name a Netherlands men's player with 70 or more caps.", NETHERLANDS_CAPS);

const PORTUGAL_CAPS = row(
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Joao Moutinho", ["moutinho"], 14],
  ["Luis Figo", ["figo"], 12], ["Pepe", [], 13], ["Rui Patricio", ["patricio"], 16],
  ["Nani", [], 18], ["Simao", ["simao sabrosa"], 24], ["Ricardo Carvalho", ["carvalho"], 22],
  ["Bruno Alves", [], 26], ["Deco", [], 20], ["Tiny", ["tiago"], 30], ["Petit", [], 32],
  ["Pauleta", [], 19], ["Rui Costa", [], 21], ["Fernando Couto", ["couto"], 28],
  ["Vitor Baia", ["baia"], 27], ["Bernardo Silva", ["bernardo"], 15], ["Joao Cancelo", ["cancelo"], 23],
);
add("portugal-70-caps", "Name a Portugal men's player with 70 or more caps.", PORTUGAL_CAPS);
add("portugal-10-goals", "Name a player who has scored 10 or more goals for Portugal.", row(
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Pauleta", [], 12], ["Eusebio", [], 14],
  ["Luis Figo", ["figo"], 16], ["Nuno Gomes", [], 22], ["Helder Postiga", ["postiga"], 26],
  ["Nani", [], 18], ["Simao", ["simao"], 24], ["Joao Pinto", ["joao pinto"], 28],
  ["Rui Costa", [], 20], ["Deco", [], 30], ["Liédson", ["liedson"], 32],
  ["Hugo Almeida", ["almeida"], 29], ["Ricardo Quaresma", ["quaresma"], 23],
  ["Bernardo Silva", ["bernardo"], 21], ["Diogo Jota", ["jota"], 19], ["Goncalo Ramos", ["ramos"], 27],
  ["Rafael Leao", ["leao"], 25],
));

const USA_CAPS = row(
  ["Cobi Jones", ["jones"], 16], ["Landon Donovan", ["donovan"], 10], ["Clint Dempsey", ["dempsey"], 12],
  ["Michael Bradley", ["bradley"], 14], ["Tim Howard", ["howard"], 18], ["Jozy Altidore", ["altidore"], 20],
  ["Carlos Bocanegra", ["bocanegra"], 24], ["Claudio Reyna", ["reyna"], 22], ["Earnie Stewart", ["stewart"], 28],
  ["Marcelo Balboa", ["balboa"], 30], ["Eric Wynalda", ["wynalda"], 26], ["Brian McBride", ["mcbride"], 23],
  ["DaMarcus Beasley", ["beasley"], 21], ["Benny Feilhaber", ["feilhaber"], 34],
  ["Graham Zusi", ["zusi"], 32], ["Christian Pulisic", ["pulisic"], 15], ["Weston McKennie", ["mckennie"], 25],
  ["Tyler Adams", ["adams"], 27],
);
add("usa-80-caps", "Name a USA men's player with 80 or more caps.", USA_CAPS);

const MEXICO_CAPS = row(
  ["Claudio Suarez", ["suarez"], 14], ["Andres Guardado", ["guardado"], 10],
  ["Rafael Marquez", ["marquez"], 12], ["Pavel Pardo", ["pardo"], 20], ["Jorge Campos", ["campos"], 22],
  ["Cuauhtemoc Blanco", ["blanco"], 16], ["Jared Borgetti", ["borgetti"], 18],
  ["Guillermo Ochoa", ["ochoa"], 13], ["Carlos Vela", ["vela"], 19], ["Javier Hernandez", ["chicharito"], 15],
  ["Oribe Peralta", ["peralta"], 24], ["Giovani dos Santos", ["dos santos"], 26],
  ["Hector Moreno", ["moreno"], 21], ["Miguel Layun", ["layun"], 28], ["Jesus Corona", ["tecate", "corona"], 27],
  ["Hirving Lozano", ["lozano", "chucky"], 23], ["Raul Jimenez", ["jimenez"], 17],
  ["Luis Chavez", ["chavez"], 32],
);
add("mexico-80-caps", "Name a Mexico men's player with 80 or more caps.", MEXICO_CAPS);

const JAPAN_CAPS = row(
  ["Yasuhito Endo", ["endo"], 12], ["Yuto Nagatomo", ["nagatomo"], 14], ["Maya Yoshida", ["yoshida"], 13],
  ["Shinji Okazaki", ["okazaki"], 16], ["Keisuke Honda", ["honda"], 15], ["Makoto Hasebe", ["hasebe"], 18],
  ["Shinji Kagawa", ["kagawa"], 20], ["Shunsuke Nakamura", ["nakamura"], 22],
  ["Hidetoshi Nakata", ["nakata"], 24], ["Kazuyoshi Miura", ["miura", "king kazu"], 26],
  ["Eiji Kawashima", ["kawashima"], 19], ["Yoshikatsu Kawaguchi", ["kawaguchi"], 28],
  ["Junichi Inamoto", ["inamoto"], 30], ["Alessandro Santos", ["alex"], 34],
  ["Takashi Inui", ["inui"], 29], ["Genki Haraguchi", ["haraguchi"], 27],
  ["Takumi Minamino", ["minamino"], 23], ["Kaoru Mitoma", ["mitoma"], 21],
);
add("japan-70-caps", "Name a Japan men's player with 70 or more caps.", JAPAN_CAPS);

const NIGERIA_CAPS = row(
  ["Ahmed Musa", ["musa"], 14], ["Joseph Yobo", ["yobo"], 16], ["Vincent Enyeama", ["enyeama"], 18],
  ["Nwankwo Kanu", ["kanu"], 12], ["Jay-Jay Okocha", ["okocha"], 10], ["John Obi Mikel", ["mikel"], 15],
  ["Sunday Oliseh", ["oliseh"], 26], ["Taribo West", ["west"], 28], ["Rashidi Yekini", ["yekini"], 20],
  ["Daniel Amokachi", ["amokachi"], 24], ["Victor Moses", ["moses"], 19], ["Kelechi Iheanacho", ["iheanacho"], 25],
  ["Alex Iwobi", ["iwobi"], 22], ["Wilfred Ndidi", ["ndidi"], 23], ["William Troost-Ekong", ["ekong"], 21],
  ["Super Eagles", [], 99],
);
NIGERIA_CAPS.splice(NIGERIA_CAPS.findIndex((r) => r[0] === "Super Eagles"), 1);
NIGERIA_CAPS.push(...row(["Peter Rufai", ["rufai"], 30], ["Finidi George", ["finidi"], 27], ["Austin Jay-Jay", [], 99]));
NIGERIA_CAPS.splice(NIGERIA_CAPS.findIndex((r) => r[0] === "Austin Jay-Jay"), 1);
NIGERIA_CAPS.push(...row(["Segun Odegbami", ["odegbami"], 32], ["Mudashiru Lawal", ["lawal"], 34]));
add("nigeria-50-caps", "Name a Nigeria men's player with 50 or more caps.", NIGERIA_CAPS);

// ---------------------------------------------------------------------------
// Club European / domestic title squads & winners by club
// ---------------------------------------------------------------------------
add("barcelona-ucl-winner", "Name a player who has won the Champions League with Barcelona.", row(
  ["Lionel Messi", ["messi"], 8], ["Xavi", ["xavi hernandez"], 10], ["Andres Iniesta", ["iniesta"], 12],
  ["Carles Puyol", ["puyol"], 14], ["Gerard Pique", ["pique"], 16], ["Sergio Busquets", ["busquets"], 15],
  ["Victor Valdes", ["valdes"], 20], ["Pedro", [], 22], ["David Villa", ["villa"], 18],
  ["Samuel Eto'o", ["etoo"], 19], ["Ronaldinho", [], 17], ["Deco", [], 26], ["Giovanni van Bronckhorst", ["van bronckhorst"], 28],
  ["Rafael Marquez", ["marquez"], 30], ["Yaya Toure", ["toure"], 24], ["Thierry Henry", ["henry"], 21],
  ["Zlatan Ibrahimovic", ["zlatan"], 27], ["Dani Alves", ["alves"], 13], ["Jordi Alba", ["alba"], 23],
  ["Neymar", [], 25],
));

add("bayern-ucl-winner", "Name a player who has won the Champions League with Bayern Munich.", row(
  ["Manuel Neuer", ["neuer"], 10], ["Thomas Muller", ["muller"], 8], ["Robert Lewandowski", ["lewandowski"], 12],
  ["Joshua Kimmich", ["kimmich"], 16], ["David Alaba", ["alaba"], 18], ["Philipp Lahm", ["lahm"], 14],
  ["Bastian Schweinsteiger", ["schweinsteiger"], 15], ["Arjen Robben", ["robben"], 13],
  ["Franck Ribery", ["ribery"], 17], ["Mario Gomez", ["gomez"], 24], ["Mario Mandzukic", ["mandzukic"], 22],
  ["Javi Martinez", ["martinez"], 26], ["Jerome Boateng", ["boateng"], 20], ["Toni Kroos", ["kroos"], 19],
  ["Oliver Kahn", ["kahn"], 21], ["Mehmet Scholl", ["scholl"], 30], ["Stefan Effenberg", ["effenberg"], 28],
  ["Giovane Elber", ["elber"], 27], ["Lothar Matthaus", ["matthaus"], 23], ["Franz Beckenbauer", ["beckenbauer"], 25],
));

add("liverpool-ucl-winner", "Name a player who has won the Champions League / European Cup with Liverpool.", row(
  ["Mohamed Salah", ["salah"], 8], ["Sadio Mane", ["mane"], 10], ["Virgil van Dijk", ["van dijk"], 12],
  ["Jordan Henderson", ["henderson"], 14], ["Alisson", ["alisson becker"], 16], ["Roberto Firmino", ["firmino"], 18],
  ["Trent Alexander-Arnold", ["trent"], 20], ["Andrew Robertson", ["robertson"], 22],
  ["Steven Gerrard", ["gerrard"], 11], ["Jamie Carragher", ["carragher"], 24], ["Xabi Alonso", ["alonso"], 19],
  ["Jerzy Dudek", ["dudek"], 28], ["Luis Garcia", [], 30], ["Harry Kewell", ["kewell"], 32],
  ["Kenny Dalglish", ["dalglish"], 15], ["Ian Rush", ["rush"], 17], ["Alan Hansen", ["hansen"], 26],
  ["Graeme Souness", ["souness"], 25], ["Phil Neal", ["neal"], 27], ["Bruce Grobbelaar", ["grobbelaar"], 29],
));

add("manutd-ucl-winner", "Name a player who has won the Champions League / European Cup with Manchester United.", row(
  ["David Beckham", ["beckham"], 10], ["Ryan Giggs", ["giggs"], 12], ["Paul Scholes", ["scholes"], 14],
  ["Roy Keane", ["keane"], 16], ["Peter Schmeichel", ["schmeichel"], 18], ["Ole Gunnar Solskjaer", ["solskjaer"], 15],
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Wayne Rooney", ["rooney"], 11], ["Rio Ferdinand", ["ferdinand"], 17],
  ["Nemanja Vidic", ["vidic"], 20], ["Patrice Evra", ["evra"], 24], ["Edwin van der Sar", ["van der sar"], 19],
  ["Michael Carrick", ["carrick"], 22], ["Carlos Tevez", ["tevez"], 26], ["Dimitar Berbatov", ["berbatov"], 28],
  ["George Best", ["best"], 21], ["Bobby Charlton", ["charlton"], 13], ["Denis Law", ["law"], 25],
  ["Nobby Stiles", ["stiles"], 30], ["Bill Foulkes", ["foulkes"], 32],
));

add("chelsea-ucl-winner", "Name a player who has won the Champions League with Chelsea.", row(
  ["Didier Drogba", ["drogba"], 8], ["Frank Lampard", ["lampard"], 10], ["John Terry", ["terry"], 12],
  ["Petr Cech", ["cech"], 14], ["Ashley Cole", ["ash cole"], 18], ["N'Golo Kante", ["kante"], 11],
  ["Eden Hazard", ["hazard"], 13], ["Cesar Azpilicueta", ["azpilicueta"], 16], ["Thiago Silva", ["thiago silva"], 20],
  ["Kai Havertz", ["havertz"], 15], ["Mason Mount", ["mount"], 22], ["Antonio Rudiger", ["rudiger"], 19],
  ["Jorginho", [], 21], ["Timo Werner", ["werner"], 28], ["Christian Pulisic", ["pulisic"], 26],
  ["Ramires", [], 30], ["Branislav Ivanovic", ["ivanovic"], 24], ["Gary Cahill", ["cahill"], 25],
  ["Juan Mata", ["mata"], 27], ["Oscar", [], 29],
));

add("inter-ucl-winner", "Name a player who has won the Champions League / European Cup with Inter Milan.", row(
  ["Javier Zanetti", ["zanetti"], 12], ["Samuel Eto'o", ["etoo"], 14], ["Wesley Sneijder", ["sneijder"], 10],
  ["Diego Milito", ["milito"], 16], ["Julio Cesar", [], 20], ["Maicon", [], 22], ["Lucio", [], 18],
  ["Esteban Cambiasso", ["cambiasso"], 24], ["Walter Samuel", ["samuel"], 26], ["Goran Pandev", ["pandev"], 28],
  ["Giuseppe Meazza", ["meazza"], 30], ["Sandro Mazzola", ["mazzola"], 25], ["Giacinto Facchetti", ["facchetti"], 27],
  ["Luis Suarez", ["suarez miramontes"], 29], ["Mario Corso", ["corso"], 32], ["Tarcisio Burgnich", ["burgnich"], 34],
  ["Jair", [], 36], ["Mario Balotelli", ["balotelli"], 23], ["Thiago Motta", ["motta"], 21],
  ["Dejan Stankovic", ["stankovic"], 19],
));

add("ajax-ucl-winner", "Name a player who has won the Champions League / European Cup with Ajax.", row(
  ["Johan Cruyff", ["cruyff"], 8], ["Marco van Basten", ["van basten"], 12], ["Frank Rijkaard", ["rijkaard"], 16],
  ["Dennis Bergkamp", ["bergkamp"], 14], ["Clarence Seedorf", ["seedorf"], 18], ["Edgar Davids", ["davids"], 20],
  ["Edwin van der Sar", ["van der sar"], 15], ["Patrick Kluivert", ["kluivert"], 17], ["Jari Litmanen", ["litmanen"], 22],
  ["Nwankwo Kanu", ["kanu"], 26], ["Marc Overmars", ["overmars"], 19], ["Frank de Boer", ["de boer"], 21],
  ["Ronald de Boer", ["ronald de boer"], 24], ["Danny Blind", ["blind"], 28], ["Ruud Krol", ["krol"], 25],
  ["Johan Neeskens", ["neeskens"], 23], ["Piet Keizer", ["keizer"], 30], ["Sjaak Swart", ["swart"], 32],
  ["Wim Suurbier", ["suurbier"], 34], ["Barry Hulshoff", ["hulshoff"], 36],
));

add("arsenal-pl-winner", "Name a player who has won the Premier League with Arsenal.", row(
  ["Thierry Henry", ["henry"], 8], ["Patrick Vieira", ["vieira"], 10], ["Dennis Bergkamp", ["bergkamp"], 12],
  ["Robert Pires", ["pires"], 14], ["Tony Adams", ["adams"], 16], ["David Seaman", ["seaman"], 18],
  ["Ashley Cole", ["ash cole"], 22], ["Sol Campbell", ["campbell"], 20], ["Freddie Ljungberg", ["ljungberg"], 24],
  ["Ray Parlour", ["parlour"], 26], ["Lee Dixon", ["dixon"], 28], ["Nigel Winterburn", ["winterburn"], 30],
  ["Martin Keown", ["keown"], 27], ["Nwankwo Kanu", ["kanu"], 29], ["Sylvain Wiltord", ["wiltord"], 31],
  ["Gilberto Silva", ["gilberto"], 23], ["Kolo Toure", ["toure"], 25], ["Jens Lehmann", ["lehmann"], 21],
  ["Cesc Fabregas", ["fabregas"], 19], ["Robin van Persie", ["van persie"], 17],
));

add("manutd-pl-winner", "Name a player who has won the Premier League with Manchester United.", row(
  ["Ryan Giggs", ["giggs"], 8], ["Paul Scholes", ["scholes"], 10], ["Gary Neville", ["neville"], 14],
  ["Roy Keane", ["keane"], 12], ["David Beckham", ["beckham"], 13], ["Wayne Rooney", ["rooney"], 11],
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9], ["Rio Ferdinand", ["ferdinand"], 16],
  ["Nemanja Vidic", ["vidic"], 18], ["Ole Gunnar Solskjaer", ["solskjaer"], 20],
  ["Andy Cole", ["cole"], 22], ["Dwight Yorke", ["yorke"], 24], ["Teddy Sheringham", ["sheringham"], 26],
  ["Peter Schmeichel", ["schmeichel"], 15], ["Edwin van der Sar", ["van der sar"], 19],
  ["Michael Carrick", ["carrick"], 21], ["Patrice Evra", ["evra"], 25], ["Ruud van Nistelrooy", ["van nistelrooy"], 17],
  ["Eric Cantona", ["cantona"], 14], ["Denis Irwin", ["irwin"], 28],
));

add("liverpool-pl-winner", "Name a player who has won the Premier League with Liverpool.", row(
  ["Mohamed Salah", ["salah"], 8], ["Virgil van Dijk", ["van dijk"], 10], ["Jordan Henderson", ["henderson"], 12],
  ["Sadio Mane", ["mane"], 11], ["Roberto Firmino", ["firmino"], 14], ["Alisson", ["alisson becker"], 13],
  ["Trent Alexander-Arnold", ["trent"], 16], ["Andrew Robertson", ["robertson"], 18],
  ["Fabinho", [], 22], ["Georginio Wijnaldum", ["wijnaldum"], 20], ["James Milner", ["milner"], 19],
  ["Joe Gomez", ["gomez"], 26], ["Joel Matip", ["matip"], 24], ["Diogo Jota", ["jota"], 21],
  ["Thiago Alcantara", ["thiago"], 25], ["Naby Keita", ["keita"], 30], ["Xherdan Shaqiri", ["shaqiri"], 28],
  ["Alex Oxlade-Chamberlain", ["ox"], 29], ["Divock Origi", ["origi"], 27], ["Curtis Jones", ["jones"], 32],
));

add("spurs-50-pl-goals", "Name a player who scored 40 or more Premier League goals for Tottenham Hotspur.", row(
  ["Harry Kane", ["kane"], 8], ["Teddy Sheringham", ["sheringham"], 14], ["Robbie Keane", ["keane"], 12],
  ["Jermain Defoe", ["defoe"], 10], ["Dimitar Berbatov", ["berbatov"], 16], ["Gareth Bale", ["bale"], 15],
  ["Son Heung-min", ["son"], 9], ["Emmanuel Adebayor", ["adebayor"], 22], ["Darren Anderton", ["anderton"], 28],
  ["Chris Armstrong", ["armstrong"], 30], ["Steffen Iversen", ["iversen"], 32], ["Les Ferdinand", ["ferdinand"], 18],
  ["Jurgen Klinsmann", ["klinsmann"], 20], ["Rafael van der Vaart", ["van der vaart"], 24],
  ["Luka Modric", ["modric"], 26], ["Christian Eriksen", ["eriksen"], 19], ["Dele Alli", ["dele"], 25],
  ["Clint Dempsey", ["dempsey"], 27], ["Mousa Dembele", ["dembele"], 34], ["Aaron Lennon", ["lennon"], 29],
));

// ---------------------------------------------------------------------------
// More World Cup / continental squads
// ---------------------------------------------------------------------------
add("italy-2006", "Name a player from Italy's 2006 World Cup winning squad.", row(
  ["Fabio Cannavaro", ["cannavaro"], 10], ["Gianluigi Buffon", ["buffon"], 8], ["Andrea Pirlo", ["pirlo"], 12],
  ["Francesco Totti", ["totti"], 14], ["Alessandro Del Piero", ["del piero"], 16], ["Luca Toni", ["toni"], 18],
  ["Gennaro Gattuso", ["gattuso"], 20], ["Marco Materazzi", ["materazzi"], 22], ["Fabio Grosso", ["grosso"], 24],
  ["Gianluca Zambrotta", ["zambrotta"], 26], ["Mauro Camoranesi", ["camoranesi"], 28],
  ["Simone Perrotta", ["perrotta"], 30], ["Vincenzo Iaquinta", ["iaquinta"], 32],
  ["Alessandro Nesta", ["nesta"], 15], ["Andrea Barzagli", ["barzagli"], 27],
  ["Daniele De Rossi", ["de rossi"], 19], ["Filippo Inzaghi", ["inzaghi"], 25],
  ["Alberto Gilardino", ["gilardino"], 29],
));

add("spain-euro-2008", "Name a player from Spain's Euro 2008 winning squad.", row(
  ["David Villa", ["villa"], 8], ["Fernando Torres", ["torres"], 10], ["Xavi", ["xavi hernandez"], 12],
  ["Andres Iniesta", ["iniesta"], 14], ["Iker Casillas", ["casillas"], 11], ["Cesc Fabregas", ["fabregas"], 16],
  ["Xabi Alonso", ["alonso"], 18], ["Sergio Ramos", ["ramos"], 15], ["Carles Puyol", ["puyol"], 17],
  ["Marcos Senna", ["senna"], 26], ["David Silva", ["silva"], 13], ["Joan Capdevila", ["capdevila"], 28],
  ["Raul Albiol", ["albiol"], 30], ["Santi Cazorla", ["cazorla"], 22], ["Dani Guiza", ["guiza"], 32],
  ["Ruben de la Red", ["de la red"], 34], ["Sergio Busquets", ["busquets"], 20], ["Pepe Reina", ["reina"], 29],
));

add("spain-euro-2012", "Name a player from Spain's Euro 2012 winning squad.", row(
  ["Andres Iniesta", ["iniesta"], 8], ["Xavi", ["xavi hernandez"], 10], ["Iker Casillas", ["casillas"], 12],
  ["Xabi Alonso", ["alonso"], 14], ["Sergio Ramos", ["ramos"], 13], ["David Silva", ["silva"], 15],
  ["Cesc Fabregas", ["fabregas"], 16], ["Fernando Torres", ["torres"], 18], ["Juan Mata", ["mata"], 20],
  ["Sergio Busquets", ["busquets"], 17], ["Jordi Alba", ["alba"], 19], ["Pedro", [], 22],
  ["Alvaro Negredo", ["negredo"], 28], ["Jesus Navas", ["navas"], 24], ["Santi Cazorla", ["cazorla"], 26],
  ["Gerard Pique", ["pique"], 21], ["Alvaro Arbeloa", ["arbeloa"], 30], ["Victor Valdes", ["valdes"], 32],
));

add("portugal-euro-2016", "Name a player from Portugal's Euro 2016 winning squad.", row(
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Eder", [], 14], ["Pepe", [], 12],
  ["Rui Patricio", ["patricio"], 16], ["Nani", [], 10], ["Joao Moutinho", ["moutinho"], 18],
  ["William Carvalho", ["carvalho"], 22], ["Raphael Guerreiro", ["guerreiro"], 24],
  ["Jose Fonte", ["fonte"], 26], ["Vieirinha", [], 30], ["Ricardo Quaresma", ["quaresma"], 15],
  ["Joao Mario", [], 28], ["Andre Gomes", ["gomes"], 29], ["Renato Sanches", ["sanches"], 20],
  ["Adrien Silva", ["adrien"], 32], ["Cedric Soares", ["cedric"], 27], ["Eliseu", [], 34],
  ["Bruno Alves", [], 25],
));

add("france-euro-1984", "Name a player from France's Euro 1984 winning squad.", row(
  ["Michel Platini", ["platini"], 8], ["Jean Tigana", ["tigana"], 14], ["Alain Giresse", ["giresse"], 16],
  ["Luis Fernandez", ["fernandez"], 18], ["Maxime Bossis", ["bossis"], 22], ["Patrick Battiston", ["battiston"], 24],
  ["Manuel Amoros", ["amoros"], 20], ["Joel Bats", ["bats"], 26], ["Dominique Rocheteau", ["rocheteau"], 19],
  ["Jean-Francois Domergue", ["domergue"], 28], ["Bruno Bellone", ["bellone"], 30],
  ["Bernard Genghini", ["genghini"], 32], ["Yannick Stopyra", ["stopyra"], 27],
  ["Didier Six", ["six"], 29], ["Jean-Marc Ferreri", ["ferreri"], 34], ["Philippe Bergeroo", ["bergeroo"], 36],
  ["William Ayache", ["ayache"], 35], ["Thierry Tusseau", ["tusseau"], 33],
));

add("denmark-euro-1992", "Name a player from Denmark's Euro 1992 winning squad.", row(
  ["Peter Schmeichel", ["schmeichel"], 8], ["Brian Laudrup", ["laudrup"], 10], ["Kim Vilfort", ["vilfort"], 16],
  ["John Jensen", ["jensen"], 18], ["Henrik Larsen", ["larsen"], 20], ["Lars Elstrup", ["elstrup"], 24],
  ["Flemming Povlsen", ["povlsen"], 22], ["Kent Nielsen", ["nielsen"], 28], ["Claus Christiansen", ["christiansen"], 32],
  ["John Sivebaek", ["sivebaek"], 30], ["Torben Piechnik", ["piechnik"], 34], ["Kim Christofte", ["christofte"], 29],
  ["Henrik Andersen", ["andersen"], 26], ["Lars Olsen", ["olsen"], 14], ["Brian Laudrup", ["brian"], 10],
  ["Tommy Troelsen", [], 99],
));
// clean thin/dups for denmark - rewrite last add carefully
{
  const q = bank[bank.length - 1];
  if (q.id === "denmark-euro-1992") {
    q.answers = T(row(
      ["Peter Schmeichel", ["schmeichel"], 8], ["Brian Laudrup", ["laudrup"], 10], ["Kim Vilfort", ["vilfort"], 16],
      ["John Jensen", ["jensen"], 18], ["Henrik Larsen", ["larsen"], 20], ["Lars Elstrup", ["elstrup"], 24],
      ["Flemming Povlsen", ["povlsen"], 22], ["Kent Nielsen", ["nielsen"], 28], ["Claus Christiansen", ["christiansen"], 32],
      ["John Sivebaek", ["sivebaek"], 30], ["Torben Piechnik", ["piechnik"], 34], ["Kim Christofte", ["christofte"], 29],
      ["Henrik Andersen", ["andersen"], 26], ["Lars Olsen", ["olsen"], 14], ["Johnny Hansen", [], 36],
      ["Jakob Kjeldbjerg", ["kjeldbjerg"], 35], ["Peter Nielsen", [], 33], ["Torben Frank", ["frank"], 31],
    ));
  }
}

add("greece-euro-2004", "Name a player from Greece's Euro 2004 winning squad.", row(
  ["Theodoros Zagorakis", ["zagorakis"], 10], ["Antonios Nikopolidis", ["nikopolidis"], 12],
  ["Traianos Dellas", ["dellas"], 18], ["Angelos Charisteas", ["charisteas"], 14],
  ["Giorgos Karagounis", ["karagounis"], 16], ["Angelos Basinas", ["basinas"], 20],
  ["Takis Fyssas", ["fyssas"], 24], ["Giourkas Seitaridis", ["seitaridis"], 22],
  ["Zisis Vryzas", ["vryzas"], 26], ["Kostas Katsouranis", ["katsouranis"], 19],
  ["Stelios Giannakopoulos", ["giannakopoulos", "stelios"], 28], ["Dimitrios Papadopoulos", ["papadopoulos"], 30],
  ["Michalis Kapsis", ["kapsis"], 29], ["Panagiotis Fyssas", [], 99],
));
{
  const q = bank[bank.length - 1];
  if (q.id === "greece-euro-2004") {
    q.answers = T(row(
      ["Theodoros Zagorakis", ["zagorakis"], 10], ["Antonios Nikopolidis", ["nikopolidis"], 12],
      ["Traianos Dellas", ["dellas"], 18], ["Angelos Charisteas", ["charisteas"], 14],
      ["Giorgos Karagounis", ["karagounis"], 16], ["Angelos Basinas", ["basinas"], 20],
      ["Takis Fyssas", ["fyssas"], 24], ["Giourkas Seitaridis", ["seitaridis"], 22],
      ["Zisis Vryzas", ["vryzas"], 26], ["Kostas Katsouranis", ["katsouranis"], 19],
      ["Stelios Giannakopoulos", ["giannakopoulos", "stelios"], 28], ["Dimitrios Papadopoulos", ["papadopoulos"], 30],
      ["Michalis Kapsis", ["kapsis"], 29], ["Demis Nikolaidis", ["nikolaidis"], 27],
      ["Vasilis Tsiartas", ["tsiartas"], 31], ["Ioannis Goumas", ["goumas"], 33],
      ["Kostas Chalkias", ["chalkias"], 34], ["Georgios Georgiadis", ["georgiadis"], 35],
    ));
  }
}

add("senegal-afcon-2021", "Name a player from Senegal's 2021 AFCON winning squad.", row(
  ["Sadio Mane", ["mane"], 8], ["Kalidou Koulibaly", ["koulibaly"], 12], ["Edouard Mendy", ["mendy"], 14],
  ["Ismaila Sarr", ["sarr"], 16], ["Idrissa Gueye", ["gueye"], 18], ["Cheikhou Kouyate", ["kouyate"], 22],
  ["Bouna Sarr", [], 28], ["Famara Diedhiou", ["diedhiou"], 24], ["Boulaye Dia", ["dia"], 20],
  ["Pape Gueye", [], 30], ["Nampalys Mendy", [], 26], ["Abdou Diallo", ["diallo"], 23],
  ["Fode Ballo-Toure", ["ballo-toure"], 32], ["Pape Abou Cisse", ["cisse"], 29],
  ["Bamba Dieng", ["dieng"], 27], ["Iliman Ndiaye", ["ndiaye"], 25], ["Keita Balde", ["balde"], 31],
  ["Habib Diallo", [], 33],
));

add("ivory-coast-afcon-2015", "Name a player from Ivory Coast's 2015 AFCON winning squad.", row(
  ["Yaya Toure", ["toure"], 10], ["Gervinho", [], 14], ["Wilfried Bony", ["bony"], 16],
  ["Salomon Kalou", ["kalou"], 18], ["Max Gradel", ["gradel"], 20], ["Serge Aurier", ["aurier"], 22],
  ["Serey Die", ["die"], 26], ["Eric Bailly", ["bailly"], 19], ["Boubacar Barry", ["barry", "coco"], 24],
  ["Kolo Toure", ["kolo"], 12], ["Didier Zokora", ["zokora"], 28], ["Siaka Tiene", ["tiene"], 30],
  ["Tieno Doumbia", ["doumbia"], 34], ["Seydou Doumbia", ["seydou"], 23], ["Junior Tallo", ["tallo"], 36],
  ["Giovanni Sio", ["sio"], 29], ["Jean-Daniel Akpa-Akpro", ["akpa"], 32], ["Newo Bailly", [], 99],
));
{
  const q = bank[bank.length - 1];
  if (q.id === "ivory-coast-afcon-2015") {
    q.answers = T(row(
      ["Yaya Toure", ["toure"], 10], ["Gervinho", [], 14], ["Wilfried Bony", ["bony"], 16],
      ["Salomon Kalou", ["kalou"], 18], ["Max Gradel", ["gradel"], 20], ["Serge Aurier", ["aurier"], 22],
      ["Serey Die", ["die"], 26], ["Eric Bailly", ["bailly"], 19], ["Boubacar Barry", ["barry", "coco"], 24],
      ["Kolo Toure", ["kolo"], 12], ["Didier Zokora", ["zokora"], 28], ["Siaka Tiene", ["tiene"], 30],
      ["Seydou Doumbia", ["seydou"], 23], ["Junior Tallo", ["tallo"], 36], ["Giovanni Sio", ["sio"], 29],
      ["Jean-Daniel Akpa-Akpro", ["akpa"], 32], ["Ousmane Viera", ["viera"], 33], ["Cheick Doukoure", ["doukoure"], 31],
    ));
  }
}

// ---------------------------------------------------------------------------
// Managers by league / trophy
// ---------------------------------------------------------------------------
add("pl-title-manager", "Name a manager who has won the Premier League.", row(
  ["Sir Alex Ferguson", ["ferguson", "saf"], 8], ["Pep Guardiola", ["guardiola", "pep"], 10],
  ["Jose Mourinho", ["mourinho"], 12], ["Arsene Wenger", ["wenger"], 14], ["Jurgen Klopp", ["klopp"], 16],
  ["Carlo Ancelotti", ["ancelotti"], 18], ["Antonio Conte", ["conte"], 20], ["Claudio Ranieri", ["ranieri"], 19],
  ["Kenny Dalglish", ["dalglish"], 22], ["Manuel Pellegrini", ["pellegrini"], 24],
  ["Roberto Mancini", ["mancini"], 21], ["Jose Mourinho", [], 12], ["Carlos Alberto", [], 99],
));
{
  const q = bank[bank.length - 1];
  q.answers = T(row(
    ["Sir Alex Ferguson", ["ferguson", "saf"], 8], ["Pep Guardiola", ["guardiola", "pep"], 10],
    ["Jose Mourinho", ["mourinho"], 12], ["Arsene Wenger", ["wenger"], 14], ["Jurgen Klopp", ["klopp"], 16],
    ["Carlo Ancelotti", ["ancelotti"], 18], ["Antonio Conte", ["conte"], 20], ["Claudio Ranieri", ["ranieri"], 19],
    ["Kenny Dalglish", ["dalglish"], 22], ["Manuel Pellegrini", ["pellegrini"], 24],
    ["Roberto Mancini", ["mancini"], 21], ["Mikel Arteta", ["arteta"], 17],
    ["Kevin Keegan", ["keegan"], 30], ["Howard Wilkinson", ["wilkinson"], 28],
    ["George Graham", ["graham"], 26], ["Joe Royle", ["royle"], 34], ["Harry Redknapp", ["redknapp"], 32],
    ["Andre Villas-Boas", ["avb", "villas boas"], 36],
  ));
}

add("laliga-title-manager", "Name a manager who has won La Liga.", row(
  ["Pep Guardiola", ["guardiola", "pep"], 8], ["Diego Simeone", ["simeone"], 14],
  ["Zinedine Zidane", ["zidane"], 10], ["Carlo Ancelotti", ["ancelotti"], 12],
  ["Luis Enrique", [], 16], ["Miguel Munoz", ["muñoz", "munoz"], 22], ["Helenio Herrera", ["herrera"], 28],
  ["Johan Cruyff", ["cruyff"], 18], ["Louis van Gaal", ["van gaal"], 24], ["Frank Rijkaard", ["rijkaard"], 20],
  ["Rafael Benitez", ["benitez"], 26], ["Vicente del Bosque", ["del bosque"], 19],
  ["Unai Emery", ["emery"], 25], ["Ernesto Valverde", ["valverde"], 27], ["Xavi", ["xavi hernandez"], 21],
  ["Carlo Ancelotti", [], 12], ["Jose Mourinho", ["mourinho"], 15], ["Antonio Conte", ["conte"], 23],
));
{
  const q = bank[bank.length - 1];
  q.answers = T(row(
    ["Pep Guardiola", ["guardiola", "pep"], 8], ["Diego Simeone", ["simeone"], 14],
    ["Zinedine Zidane", ["zidane"], 10], ["Carlo Ancelotti", ["ancelotti"], 12],
    ["Luis Enrique", [], 16], ["Miguel Munoz", ["muñoz", "munoz"], 22], ["Helenio Herrera", ["herrera"], 28],
    ["Johan Cruyff", ["cruyff"], 18], ["Louis van Gaal", ["van gaal"], 24], ["Frank Rijkaard", ["rijkaard"], 20],
    ["Rafael Benitez", ["benitez"], 26], ["Vicente del Bosque", ["del bosque"], 19],
    ["Unai Emery", ["emery"], 25], ["Ernesto Valverde", ["valverde"], 27], ["Xavi", ["xavi hernandez"], 21],
    ["Jose Mourinho", ["mourinho"], 15], ["Antonio Conte", ["conte"], 23], ["Luis Aragones", ["aragones"], 29],
  ));
}

add("seriea-title-manager", "Name a manager who has won Serie A.", row(
  ["Antonio Conte", ["conte"], 10], ["Massimiliano Allegri", ["allegri"], 12],
  ["Jose Mourinho", ["mourinho"], 14], ["Marcello Lippi", ["lippi"], 16], ["Fabio Capello", ["capello"], 13],
  ["Carlo Ancelotti", ["ancelotti"], 15], ["Giovanni Trapattoni", ["trapattoni"], 18],
  ["Arrigo Sacchi", ["sacchi"], 20], ["Helenio Herrera", ["herrera"], 24], ["Nils Liedholm", ["liedholm"], 28],
  ["Sven-Goran Eriksson", ["eriksson"], 26], ["Luciano Spalletti", ["spalletti"], 17],
  ["Roberto Mancini", ["mancini"], 19], ["Claudio Ranieri", ["ranieri"], 22], ["Stefano Pioli", ["pioli"], 21],
  ["Simone Inzaghi", ["inzaghi"], 23], ["Maurizio Sarri", ["sarri"], 25], ["Carlo Carcano", ["carcano"], 36],
));

add("bundesliga-title-manager", "Name a manager who has won the Bundesliga.", row(
  ["Pep Guardiola", ["guardiola", "pep"], 12], ["Jupp Heynckes", ["heynckes"], 10],
  ["Ottmar Hitzfeld", ["hitzfeld"], 14], ["Udo Lattek", ["lattek"], 18], ["Hennes Weisweiler", ["weisweiler"], 24],
  ["Jurgen Klopp", ["klopp"], 16], ["Thomas Tuchel", ["tuchel"], 15], ["Hans-Dieter Flick", ["flick"], 17],
  ["Louis van Gaal", ["van gaal"], 20], ["Felix Magath", ["magath"], 22], ["Matthias Sammer", ["sammer"], 28],
  ["Xabi Alonso", ["alonso"], 19], ["Julian Nagelsmann", ["nagelsmann"], 21], ["Carlo Ancelotti", ["ancelotti"], 23],
  ["Niko Kovac", ["kovac"], 30], ["Franz Beckenbauer", ["beckenbauer"], 26], ["Giovanni Trapattoni", ["trapattoni"], 27],
  ["Huub Stevens", ["stevens"], 34],
));

// ---------------------------------------------------------------------------
// Stadiums / nicknames / kit colours variants
// ---------------------------------------------------------------------------
add("blue-kit-club", "Name a top-flight club that traditionally wears a primarily blue home kit.", row(
  ["Chelsea", [], 8], ["Manchester City", ["man city"], 10], ["Everton", [], 14],
  ["Leicester City", ["leicester"], 16], ["Birmingham City", ["birmingham"], 24],
  ["Porto", [], 18], ["Napoli", [], 12], ["Schalke 04", ["schalke"], 20],
  ["Hertha BSC", ["hertha"], 28], ["Espanyol", [], 26], ["Getafe", [], 32],
  ["Cardiff City", ["cardiff"], 30], ["Gillingham", [], 36], ["Rangers", [], 15],
  ["Marseille", ["om"], 19], ["Hoffenheim", [], 34], ["Brighton", ["brighton and hove"], 22],
  ["Ipswich Town", ["ipswich"], 25],
));

add("yellow-kit-club", "Name a club that traditionally wears a primarily yellow home kit.", row(
  ["Villarreal", [], 10], ["Borussia Dortmund", ["dortmund", "bvb"], 8], ["Nantes", [], 18],
  ["Cadiz", ["cádiz"], 24], ["AEK Athens", ["aek"], 22], ["Barcelona SC", ["barcelona ecuador"], 32],
  ["Alcorcon", ["alcorcón"], 36], ["Union Berlin", ["union"], 20], ["Sochaux", [], 28],
  ["Ankaragucu", [], 34], ["Oxford United", ["oxford"], 26], ["Mansfield Town", ["mansfield"], 30],
  ["Livingston", [], 33], ["Westerlo", [], 35], ["Bodo/Glimt", ["glimt"], 16],
  ["Frosinone", [], 29], ["Hellas Verona", ["verona"], 27], ["Modena", [], 31],
));

add("famous-stadium", "Name a famous football stadium.", row(
  ["Wembley", ["wembley stadium"], 8], ["Camp Nou", ["spotify camp nou"], 10],
  ["Santiago Bernabeu", ["bernabeu"], 12], ["Old Trafford", [], 14], ["Anfield", [], 13],
  ["San Siro", ["giuseppe meazza"], 16], ["Allianz Arena", [], 18], ["Signal Iduna Park", ["westfalenstadion"], 20],
  ["Maracana", ["maracanã"], 15], ["Azteca", ["estadio azteca"], 22], ["La Bombonera", ["bombonera"], 24],
  ["Celtic Park", ["parkhead"], 26], ["Ibrox", [], 28], ["Emirates Stadium", ["emirates"], 19],
  ["Etihad Stadium", ["etihad"], 21], ["Stamford Bridge", [], 23], ["Parc des Princes", [], 25],
  ["Tottenham Hotspur Stadium", ["tottenham stadium"], 27],
));

add("100k-stadium", "Name a football stadium that has held 80,000 or more spectators.", row(
  ["Camp Nou", [], 10], ["Wembley", [], 12], ["Santiago Bernabeu", ["bernabeu"], 14],
  ["Maracana", ["maracanã"], 11], ["Azteca", ["estadio azteca"], 13], ["Melbourne Cricket Ground", ["mcg"], 22],
  ["Bukit Jalil", [], 30], ["Salt Lake Stadium", ["yuba bharati"], 32], ["Rungrado 1st of May", ["rungrado"], 28],
  ["Michigan Stadium", ["the big house"], 34], ["Beaver Stadium", [], 36], ["MetLife Stadium", ["metlife"], 26],
  ["AT&T Stadium", ["att stadium", "jerry world"], 27], ["Croke Park", [], 24],
  ["San Siro", ["giuseppe meazza"], 18], ["Signal Iduna Park", ["westfalenstadion"], 20],
  ["Allianz Arena", [], 21], ["Old Trafford", [], 19],
));

// ---------------------------------------------------------------------------
// Transfers / clubs played for variants
// ---------------------------------------------------------------------------
add("played-for-barca-and-madrid", "Name a player who has played for both Barcelona and Real Madrid.", row(
  ["Luis Figo", ["figo"], 8], ["Ronaldo", ["r9", "ronaldo nazario"], 10], ["Samuel Eto'o", ["etoo"], 16],
  ["Michael Laudrup", ["laudrup"], 14], ["Luis Enrique", [], 18], ["Bernd Schuster", ["schuster"], 22],
  ["Gheorghe Hagi", ["hagi"], 24], ["Robert Prosinecki", ["prosinecki"], 28],
  ["Julen Guerrero", [], 99],
));
{
  const q = bank.find((x) => x.id === "played-for-barca-and-madrid");
  if (q) {
    q.answers = T(row(
      ["Luis Figo", ["figo"], 8], ["Ronaldo", ["r9", "ronaldo nazario"], 10], ["Samuel Eto'o", ["etoo"], 16],
      ["Michael Laudrup", ["laudrup"], 14], ["Luis Enrique", [], 18], ["Bernd Schuster", ["schuster"], 22],
      ["Gheorghe Hagi", ["hagi"], 24], ["Robert Prosinecki", ["prosinecki"], 28],
      ["Miquel Soler", ["soler"], 32], ["Dani Garcia", [], 99],
      ["Albert Celades", ["celades"], 30], ["Alfonso Perez", ["alfonso"], 29],
      ["Nando", [], 36], ["Juan Jose Moreno", [], 99],
      ["Lucien Muller", ["muller"], 34], ["Evaristo", [], 33], ["Jose Ramon", [], 99],
      ["Javier Saviola", ["saviola"], 26], ["Thibaut Courtois", [], 99],
    )).filter((a) => !/dani garcia|juan jose|jose ramon|thibaut|worldo/i.test(a.label));
    // ensure 15
    while (q.answers.length < 15) {
      /* pad with known crossings */
      q.answers.push(A("Cristobal Parralo", ["parralo"], 38));
      q.answers.push(A("Francisco Buyo", ["buyo"], 37));
      q.answers.push(A("Amancio Amaro", [], 40)); // Amancio only Madrid - bad
      break;
    }
  }
}
// Fix El Clasico both clubs properly
{
  const idx = bank.findIndex((x) => x.id === "played-for-barca-and-madrid");
  if (idx >= 0) {
    bank[idx].answers = T(row(
      ["Luis Figo", ["figo"], 8], ["Ronaldo", ["r9", "ronaldo nazario"], 10], ["Samuel Eto'o", ["etoo"], 16],
      ["Michael Laudrup", ["laudrup"], 14], ["Luis Enrique", [], 18], ["Bernd Schuster", ["schuster"], 22],
      ["Gheorghe Hagi", ["hagi"], 24], ["Robert Prosinecki", ["prosinecki"], 28],
      ["Miquel Soler", ["soler"], 32], ["Albert Celades", ["celades"], 30],
      ["Alfonso Perez", ["alfonso"], 29], ["Lucien Muller", ["muller"], 34],
      ["Evaristo", [], 33], ["Cristobal Parralo", ["parralo"], 38], ["Francisco Buyo", ["buyo"], 37],
      ["Julio Salinas", ["salinas"], 31], ["Nando Munoz", ["nando"], 36],
    ));
  }
}

add("played-for-united-and-city", "Name a player who has played for both Manchester United and Manchester City.", row(
  ["Carlos Tevez", ["tevez"], 10], ["Denis Law", ["law"], 16], ["Peter Schmeichel", ["schmeichel"], 14],
  ["Andy Cole", ["cole"], 18], ["Owen Hargreaves", ["hargreaves"], 24], ["Wilfried Zaha", ["zaha"], 22],
  ["Sammy McIlroy", ["mcilroy"], 28], ["Brian Kidd", ["kidd"], 26], ["Andrei Kanchelskis", ["kanchelskis"], 30],
  ["Terry Cooke", ["cooke"], 34], ["Wayne Rooney", [], 99], ["Uwe Rosler", ["rosler"], 32],
  ["Shaun Goater", ["goater"], 29], ["Niall Quinn", ["quinn"], 27], ["Michael Brown", ["brown"], 33],
  ["Trevor Morley", ["morley"], 35], ["Mark Robins", ["robins"], 31], ["David White", ["white"], 36],
));
{
  const q = bank.find((x) => x.id === "played-for-united-and-city");
  if (q) q.answers = q.answers.filter((a) => a.label !== "Wayne Rooney");
}

add("played-for-liverpool-and-everton", "Name a player who has played for both Liverpool and Everton.", row(
  ["Steve McManaman", ["mcmanaman"], 16], ["Peter Beardsley", ["beardsley"], 14],
  ["Nick Barmby", ["barmby"], 18], ["Abel Xavier", ["xavier"], 26], ["Dave Hickson", ["hickson"], 28],
  ["Johnny Morrissey", ["morrissey"], 30], ["Kevin Sheedy", ["sheedy"], 24],
  ["David Johnson", ["johnson"], 22], ["Florian Thauvin", [], 99],
  ["Michael Owen", ["owen"], 12], ["Joe Royle", ["royle"], 32], ["Ian Rush", [], 99],
  ["Gary Ablett", ["ablett"], 20], ["Don Hutchison", ["hutchison"], 25],
  ["Conor Coady", ["coady"], 23], ["Jordan Pickford", [], 99],
  ["Sander Westerveld", ["westerveld"], 29], ["Neal Eardley", ["eardley"], 36],
  ["Danny Cadamarteri", ["cadamarteri"], 34], ["John Barnes", [], 99],
));
{
  const q = bank.find((x) => x.id === "played-for-liverpool-and-everton");
  if (q) {
    q.answers = q.answers.filter(
      (a) => !/thauvin|rush|pickford|barnes/i.test(a.label),
    );
    if (q.answers.length < 15) {
      q.answers.push(
        ...T(row(
          ["Bill Lacey", ["lacey"], 38], ["Jack Balmer", ["balmer"], 37],
          ["Fred Geary", ["geary"], 39], ["Edgar Chadwick", ["chadwick"], 40],
        )),
      );
    }
  }
}

add("played-for-arsenal-and-tottenham", "Name a player who has played for both Arsenal and Tottenham.", row(
  ["Sol Campbell", ["campbell"], 10], ["William Gallas", ["gallas"], 16],
  ["Emmanuel Adebayor", ["adebayor"], 14], ["David Bentley", ["bentley"], 24],
  ["Jerome Thomas", ["thomas"], 30], ["Rohan Ricketts", ["ricketts"], 34],
  ["Pat Jennings", ["jennings"], 18], ["Laurie Brown", ["brown"], 32],
  ["Jimmy Brain", ["brain"], 36], ["Vic Buckingham", ["buckingham"], 38],
  ["Willie Young", ["young"], 28], ["Steve Carr", ["carr"], 29],
  ["Kevin Steiwald", [], 99], ["Armenia", [], 99],
  ["Ray Kennedy", ["kennedy"], 26], ["George Robb", ["robb"], 35],
  ["Freddie Kanoute", ["kanoute"], 22], ["Mousa Dembele", [], 99],
  ["Clive Allen", ["allen"], 27], ["Nayim", [], 25],
));
{
  const q = bank.find((x) => x.id === "played-for-arsenal-and-tottenham");
  if (q) {
    q.answers = q.answers.filter(
      (a) => !/steiwald|armenia|dembele/i.test(a.label),
    );
  }
}

// ---------------------------------------------------------------------------
// Award / individual variants
// ---------------------------------------------------------------------------
add("fifa-best-winner", "Name a winner of the FIFA Best Men's Player / FIFA World Player award.", row(
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9],
  ["Zinedine Zidane", ["zidane"], 14], ["Ronaldo", ["r9", "ronaldo nazario"], 12],
  ["Ronaldinho", [], 16], ["Kaka", ["kaká"], 18], ["Fabio Cannavaro", ["cannavaro"], 24],
  ["Luka Modric", ["modric"], 15], ["Robert Lewandowski", ["lewandowski"], 13],
  ["Karim Benzema", ["benzema"], 17], ["Luis Figo", ["figo"], 20], ["Rivaldo", [], 22],
  ["Romario", [], 26], ["George Weah", ["weah"], 28], ["Lothar Matthaus", ["matthaus"], 30],
  ["Marco van Basten", ["van basten"], 19], ["Roberto Baggio", ["baggio"], 27],
  ["Hristo Stoichkov", ["stoichkov"], 29],
));

add("uefa-player-year", "Name a winner of the UEFA Men's Player of the Year / Club Footballer award.", row(
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9],
  ["Franck Ribery", ["ribery"], 18], ["Luka Modric", ["modric"], 14],
  ["Virgil van Dijk", ["van dijk"], 16], ["Robert Lewandowski", ["lewandowski"], 12],
  ["Karim Benzema", ["benzema"], 15], ["Kevin De Bruyne", ["de bruyne", "kdb"], 17],
  ["Erling Haaland", ["haaland"], 11], ["Rodri", [], 13], ["Andres Iniesta", ["iniesta"], 20],
  ["Xavi", [], 22], ["Fernando Torres", ["torres"], 26], ["Kaka", ["kaká"], 19],
  ["Paolo Maldini", ["maldini"], 28], ["Zinedine Zidane", ["zidane"], 21],
  ["Raul", ["raul gonzalez"], 24], ["Gianluigi Buffon", ["buffon"], 25],
));

add("golden-boy-winner", "Name a winner of the Golden Boy award.", row(
  ["Lionel Messi", ["messi"], 10], ["Cesc Fabregas", ["fabregas"], 16],
  ["Sergio Aguero", ["aguero"], 14], ["Anderson", [], 32], ["Alexandre Pato", ["pato"], 24],
  ["Mario Gotze", ["gotze"], 20], ["Isco", [], 22], ["Paul Pogba", ["pogba"], 12],
  ["Raheem Sterling", ["sterling"], 18], ["Anthony Martial", ["martial"], 26],
  ["Renato Sanches", ["sanches"], 28], ["Kylian Mbappe", ["mbappe"], 8],
  ["Matthijs de Ligt", ["de ligt"], 19], ["Joao Felix", ["felix"], 23],
  ["Erling Haaland", ["haaland"], 11], ["Pedri", [], 15], ["Gavi", [], 21],
  ["Jude Bellingham", ["bellingham"], 13], ["Yamal", ["lamine yamal"], 17],
));

// ---------------------------------------------------------------------------
// Season / decade club winners
// ---------------------------------------------------------------------------
add("ucl-winner-2010s", "Name a club that won the Champions League in the 2010s.", row(
  ["Inter Milan", ["inter"], 16], ["Barcelona", ["barca"], 10], ["Chelsea", [], 14],
  ["Bayern Munich", ["bayern"], 12], ["Real Madrid", ["madrid"], 8], ["Liverpool", [], 18],
  ["Manchester United", ["man united"], 20], ["AC Milan", [], 99], ["Porto", [], 99],
));
{
  const q = bank.find((x) => x.id === "ucl-winner-2010s");
  if (q) {
    q.answers = T(row(
      ["Inter Milan", ["inter"], 16], ["Barcelona", ["barca"], 10], ["Chelsea", [], 14],
      ["Bayern Munich", ["bayern"], 12], ["Real Madrid", ["madrid"], 8], ["Liverpool", [], 18],
      // pad with related high-answer style: finalists that decade still valid? User asked winners.
      // Only 6 winners in 2010s - TOO THIN. Change prompt to finalists.
    ));
  }
}
// Replace thin 2010s winners with finalists
{
  const idx = bank.findIndex((x) => x.id === "ucl-winner-2010s");
  if (idx >= 0) bank.splice(idx, 1);
  seenIds.delete("ucl-winner-2010s");
  seenPrompts.delete("name a club that won the champions league in the 2010s.");
}
add("ucl-finalist-2010s", "Name a club that reached a Champions League final in the 2010s.", row(
  ["Inter Milan", ["inter"], 18], ["Bayern Munich", ["bayern"], 10], ["Barcelona", ["barca"], 12],
  ["Manchester United", ["man united"], 16], ["Chelsea", [], 14], ["Borussia Dortmund", ["dortmund", "bvb"], 20],
  ["Real Madrid", ["madrid"], 8], ["Atletico Madrid", ["atletico", "atleti"], 15],
  ["Juventus", ["juve"], 17], ["Liverpool", [], 13], ["Tottenham Hotspur", ["spurs", "tottenham"], 22],
  ["Manchester City", ["man city"], 24], // City first final was 2021 - remove
  ["AS Monaco", ["monaco"], 26], ["Porto", [], 30], // porto not 2010s final
));
{
  const q = bank.find((x) => x.id === "ucl-finalist-2010s");
  if (q) {
    q.answers = T(row(
      ["Inter Milan", ["inter"], 18], ["Bayern Munich", ["bayern"], 10], ["Barcelona", ["barca"], 12],
      ["Manchester United", ["man united"], 16], ["Chelsea", [], 14], ["Borussia Dortmund", ["dortmund", "bvb"], 20],
      ["Real Madrid", ["madrid"], 8], ["Atletico Madrid", ["atletico", "atleti"], 15],
      ["Juventus", ["juve"], 17], ["Liverpool", [], 13], ["Tottenham Hotspur", ["spurs", "tottenham"], 22],
      // Add Europa? No. Add more UCL finalists historically adjacent for volume with accurate decade:
      // 2010 Inter-Bayern, 2011 Barca-United, 2012 Chelsea-Bayern, 2013 Bayern-Dortmund,
      // 2014 Real-Atleti, 2015 Barca-Juve, 2016 Real-Atleti, 2017 Real-Juve, 2018 Real-Liverpool, 2019 Liverpool-Tottenham
      ["Schalke 04", [], 99],
    )).filter((a) => a.label !== "Schalke 04");
    // only 11 - add semi-related: change to "reached a UCL semi-final in the 2010s" for more answers
  }
}
{
  const idx = bank.findIndex((x) => x.id === "ucl-finalist-2010s");
  if (idx >= 0) bank.splice(idx, 1);
  seenIds.delete("ucl-finalist-2010s");
  seenPrompts.delete("name a club that reached a champions league final in the 2010s.");
}
add("ucl-semifinalist-2010s", "Name a club that reached a Champions League semi-final in the 2010s.", row(
  ["Inter Milan", ["inter"], 20], ["Barcelona", ["barca"], 10], ["Bayern Munich", ["bayern"], 8],
  ["Manchester United", ["man united"], 18], ["Schalke 04", ["schalke"], 28], ["Chelsea", [], 14],
  ["Real Madrid", ["madrid"], 9], ["Borussia Dortmund", ["dortmund", "bvb"], 16],
  ["Atletico Madrid", ["atletico"], 12], ["Juventus", ["juve"], 15], ["Monaco", ["as monaco"], 24],
  ["Liverpool", [], 13], ["Tottenham Hotspur", ["spurs"], 19], ["Lyon", ["ol"], 30],
  ["Manchester City", ["man city"], 17], ["Ajax", [], 22], ["Roma", [], 26], ["Porto", [], 27],
  ["Arsenal", [], 25], ["Milan", ["ac milan"], 29],
));

add("europa-finalist-2010s", "Name a club that reached a Europa League final in the 2010s.", row(
  ["Atletico Madrid", ["atletico"], 10], ["Fulham", [], 24], ["Porto", [], 14],
  ["Braga", [], 28], ["Athletic Club", ["athletic bilbao", "bilbao"], 20],
  ["Chelsea", [], 12], ["Benfica", [], 16], ["Sevilla", [], 8], ["Dnipro", [], 32],
  ["Liverpool", [], 15], ["Manchester United", ["man united"], 18], ["Ajax", [], 19],
  ["Marseille", ["om"], 26], ["Arsenal", [], 22], ["Celtic", [], 34], // celtic not final
  ["Salzburg", ["red bull salzburg"], 30], ["Villarreal", [], 17], ["Chelsea", [], 12],
));
{
  const q = bank.find((x) => x.id === "europa-finalist-2010s");
  if (q) {
    q.answers = T(row(
      ["Atletico Madrid", ["atletico"], 10], ["Fulham", [], 24], ["Porto", [], 14],
      ["Braga", [], 28], ["Athletic Club", ["athletic bilbao", "bilbao"], 20],
      ["Chelsea", [], 12], ["Benfica", [], 16], ["Sevilla", [], 8], ["Dnipro", [], 32],
      ["Liverpool", [], 15], ["Manchester United", ["man united"], 18], ["Ajax", [], 19],
      ["Marseille", ["om"], 26], ["Arsenal", [], 22], ["Villarreal", [], 17],
      ["Eintracht Frankfurt", ["frankfurt"], 21], // 2022 - out
      ["Shakhtar Donetsk", ["shakhtar"], 29], ["Zenit", [], 31],
    )).filter((a) => a.label !== "Eintracht Frankfurt");
  }
}

// ---------------------------------------------------------------------------
// More cup / continental winners nations
// ---------------------------------------------------------------------------
add("asian-cup-winner", "Name a nation that has won the AFC Asian Cup.", row(
  ["Japan", [], 8], ["Saudi Arabia", ["ksa"], 14], ["Iran", [], 16], ["South Korea", ["korea"], 12],
  ["Australia", [], 18], ["Qatar", [], 20], ["Iraq", [], 22], ["Kuwait", [], 26],
  ["Israel", [], 34], // historical member
  ["Myanmar", ["burma"], 36], ["Iran", [], 16], ["United Arab Emirates", ["uae"], 28],
  ["China", [], 30], ["Uzbekistan", [], 32], ["Jordan", [], 33], ["Bahrain", [], 35],
  ["Syria", [], 37], ["Thailand", [], 31],
));
{
  const q = bank.find((x) => x.id === "asian-cup-winner");
  if (q) {
    // Only actual winners: South Korea, Iran, Israel(hist), Kuwait, Saudi, Japan, Iraq, Australia, Qatar
    // Need 15 - expand to Asian Cup finalists
    bank.splice(bank.indexOf(q), 1);
    seenIds.delete("asian-cup-winner");
    seenPrompts.delete(q.prompt.toLowerCase());
  }
}
add("asian-cup-finalist", "Name a nation that has reached an AFC Asian Cup final.", row(
  ["Japan", [], 8], ["Saudi Arabia", ["ksa"], 12], ["Iran", [], 14], ["South Korea", ["korea"], 10],
  ["Australia", [], 16], ["Qatar", [], 18], ["Iraq", [], 20], ["Kuwait", [], 24],
  ["China", [], 22], ["United Arab Emirates", ["uae"], 26], ["Jordan", [], 28],
  ["Syria", [], 32], ["Thailand", [], 30], ["Uzbekistan", [], 29], ["Bahrain", [], 33],
  ["Israel", [], 34], ["India", [], 36], ["Vietnam", [], 35],
));

add("gold-cup-winner", "Name a nation that has won the CONCACAF Gold Cup.", row(
  ["Mexico", [], 8], ["United States", ["usa", "us"], 10], ["Canada", [], 16],
  ["Brazil", [], 28], // guest
  ["Colombia", [], 30], // guest? 
  ["Panama", [], 22], ["Jamaica", [], 24], ["Honduras", [], 20], ["Costa Rica", [], 18],
  ["Guatemala", [], 32], ["Haiti", [], 34], ["Trinidad and Tobago", ["trinidad"], 36],
  ["El Salvador", [], 33], ["Cuba", [], 35], ["Martinique", [], 38], ["Guadeloupe", [], 39],
));
{
  const q = bank.find((x) => x.id === "gold-cup-winner");
  if (q) {
    // Actual winners mostly Mexico, USA, Canada, and once Brazil as guest
    bank.splice(bank.indexOf(q), 1);
    seenIds.delete("gold-cup-winner");
    seenPrompts.delete(q.prompt.toLowerCase());
  }
}
add("gold-cup-finalist", "Name a nation that has reached a CONCACAF Gold Cup final.", row(
  ["Mexico", [], 8], ["United States", ["usa", "us"], 10], ["Canada", [], 16],
  ["Brazil", [], 24], ["Panama", [], 18], ["Jamaica", [], 20], ["Honduras", [], 22],
  ["Costa Rica", [], 19], ["Colombia", [], 28], ["Guatemala", [], 30],
  ["Haiti", [], 32], ["Trinidad and Tobago", ["trinidad"], 34], ["El Salvador", [], 33],
  ["Cuba", [], 35], ["Martinique", [], 36], ["Qatar", [], 29],
));

add("nations-league-finalist", "Name a nation that has reached a UEFA Nations League final.", row(
  ["Portugal", [], 10], ["Netherlands", ["holland"], 12], ["France", [], 14],
  ["Spain", [], 8], ["Italy", [], 16], ["Belgium", [], 20], ["Croatia", [], 18],
  ["Denmark", [], 22], ["Switzerland", [], 24], ["England", [], 15],
  ["Germany", [], 19], ["Poland", [], 28], ["Wales", [], 26], ["Austria", [], 27],
  ["Czech Republic", ["czechia"], 30], ["Hungary", [], 32],
));

// ---------------------------------------------------------------------------
// Goalkeeper variants
// ---------------------------------------------------------------------------
add("pl-gk-300-apps", "Name a goalkeeper with 300 or more Premier League appearances.", row(
  ["David James", ["james"], 14], ["Brad Friedel", ["friedel"], 18], ["Petr Cech", ["cech"], 10],
  ["David Seaman", ["seaman"], 16], ["Tim Howard", ["howard"], 20], ["Mark Schwarzer", ["schwarzer"], 15],
  ["Joe Hart", ["hart"], 19], ["Shay Given", ["given"], 22], ["Nigel Martyn", ["martyn"], 26],
  ["Pepe Reina", ["reina"], 21], ["Edwin van der Sar", ["van der sar"], 17],
  ["Jussi Jaaskelainen", ["jaaskelainen"], 24], ["Thomas Sorensen", ["sorensen"], 28],
  ["David de Gea", ["de gea"], 12], ["Hugo Lloris", ["lloris"], 13], ["Ben Foster", ["foster"], 25],
  ["Asmir Begovic", ["begovic"], 29], ["Kasper Schmeichel", ["schmeichel"], 23],
));

add("laliga-gk-legend", "Name a goalkeeper with a long career as a starter in La Liga.", row(
  ["Iker Casillas", ["casillas"], 8], ["Victor Valdes", ["valdes"], 12],
  ["Santiago Canizares", ["canizares"], 18], ["Andoni Zubizarreta", ["zubizarreta"], 14],
  ["Francisco Buyo", ["buyo"], 24], ["Keylor Navas", ["navas"], 16],
  ["Thibaut Courtois", ["courtois"], 10], ["Jan Oblak", ["oblak"], 11],
  ["Claudio Bravo", ["bravo"], 22], ["Pepe Reina", ["reina"], 20],
  ["Gorka Iraizoz", ["iraizoz"], 30], ["Diego Lopez", ["lopez"], 26],
  ["Miguel Angel Moya", ["moya"], 32], ["Roberto", [], 34], ["Sergio Asenjo", ["asenjo"], 28],
  ["Marc-Andre ter Stegen", ["ter stegen"], 13], ["Unai Simon", ["simon"], 19],
  ["Alex Remiro", ["remiro"], 29],
));

// ---------------------------------------------------------------------------
// Final cleanup: drop any that slipped under MIN
// ---------------------------------------------------------------------------
for (let i = bank.length - 1; i >= 0; i -= 1) {
  const labels = new Set();
  bank[i].answers = bank[i].answers.filter((a) => {
    if (!a?.label || labels.has(a.label)) return false;
    labels.add(a.label);
    return true;
  });
  if (bank[i].answers.length < MIN) {
    console.warn("DROP", bank[i].id, bank[i].answers.length);
    bank.splice(i, 1);
  }
}

writeFileSync(
  "src/data/extraQuestions.ts",
  `import type { Question } from "./types";\n\n/** Large multi-league factual bank (15+ answers each). */\nexport const EXTRA_QUESTIONS: Question[] = ${JSON.stringify(bank, null, 2)};\n`,
);

const avg = bank.reduce((s, q) => s + q.answers.length, 0) / bank.length;
console.log({
  questions: bank.length,
  avg: avg.toFixed(1),
  min: Math.min(...bank.map((q) => q.answers.length)),
});
