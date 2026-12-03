import { readFileSync, writeFileSync } from "node:fs";

const MIN = 15;
const A = (label, aliases = [], weight = 20) => {
  const set = new Set([...(aliases || []), label.toLowerCase()]);
  const last = label.trim().split(/\s+/).pop();
  if (last && last.length > 2) set.add(last.toLowerCase());
  return { label, aliases: [...set], weight };
};
const T = (rows) => {
  const labels = new Set();
  return rows
    .map(([l, a, w]) => A(l, a || [], w ?? 22))
    .filter((ans) => {
      if (labels.has(ans.label)) return false;
      labels.add(ans.label);
      return true;
    });
};
const row = (...items) =>
  items.map((it) => (typeof it === "string" ? [it, [], 22] : [it[0], it[1] || [], it[2] ?? 22]));

const src = readFileSync("src/data/extraQuestions.ts", "utf8");
const bank = JSON.parse(src.match(/export const EXTRA_QUESTIONS: Question\[\] = ([\s\S]*);/)[1]);
const seenIds = new Set(bank.map((q) => q.id));
const seenPrompts = new Set(bank.map((q) => q.prompt.trim().toLowerCase().replace(/\s+/g, " ")));

function add(id, prompt, rows) {
  if (seenIds.has(id)) return;
  const key = prompt.trim().toLowerCase().replace(/\s+/g, " ");
  if (seenPrompts.has(key)) return;
  const answers = T(rows);
  if (answers.length < MIN) {
    console.warn("SKIP", id, answers.length);
    return;
  }
  seenIds.add(id);
  seenPrompts.add(key);
  bank.push({ id, prompt, answers });
}

// ---- Club nickname packs by league ----
add("pl-club-nickname", "Name a nickname of a current or former Premier League club.", row(
  ["The Gunners", ["gunners"], 10], ["The Red Devils", ["red devils"], 12],
  ["The Blues", ["blues"], 16], ["The Magpies", ["magpies"], 18], ["The Toon", ["toon"], 28],
  ["The Hammers", ["hammers"], 20], ["The Toffees", ["toffees"], 22], ["The Foxes", ["foxes"], 24],
  ["The Clarets", ["clarets"], 26], ["The Cottagers", ["cottagers"], 30], ["The Bees", ["bees"], 29],
  ["The Seagulls", ["seagulls"], 27], ["The Cherries", ["cherries"], 31], ["The Villans", ["villans"], 19],
  ["The Reds", ["reds"], 14], ["The Citizens", ["citizens"], 15], ["Spurs", [], 17],
  ["The Potters", ["potters"], 33], ["The Baggies", ["baggies"], 32], ["The Canaries", ["canaries"], 34],
));

add("seriea-club-nickname", "Name a nickname of a Serie A club.", row(
  ["I Bianconeri", ["bianconeri"], 10], ["I Nerazzurri", ["nerazzurri"], 12],
  ["I Rossoneri", ["rossoneri"], 14], ["I Giallorossi", ["giallorossi"], 16],
  ["I Biancocelesti", ["biancocelesti"], 18], ["I Partenopei", ["partenopei"], 20],
  ["La Viola", ["viola"], 22], ["I Granata", ["granata"], 26], ["I Blucerchiati", ["blucerchiati"], 24],
  ["La Dea", ["dea"], 28], ["I Ducali", ["ducali"], 32], ["I Liguri", [], 36],
  ["I Felsinei", [], 38], ["I Scaligeri", ["scaligeri"], 34], ["I Gigati", [], 40],
  ["I Diavoli", ["diavolo"], 30], ["I Interisti", [], 33], ["I Romanisti", [], 31],
));

add("bundesliga-club-nickname", "Name a nickname of a Bundesliga club.", row(
  ["Die Roten", ["roten"], 14], ["Die Schwarzgelben", ["schwarzgelben"], 12],
  ["Die Werkself", ["werkself"], 16], ["Die Knappen", ["knappen"], 20],
  ["Die Fohlen", ["fohlen"], 18], ["Die Adler", ["adler"], 24], ["Die Wölfe", ["wolfe", "wölfe"], 22],
  ["Die Rothosen", ["rothosen"], 28], ["Die Bremer", [], 30], ["Die Schwaben", [], 32],
  ["Die Geißböcke", ["geissboecke"], 26], ["Die Bullen", ["bullen"], 19],
  ["Die Berliner", [], 34], ["Die Hoffenheimer", [], 36], ["Die Freiburger", [], 35],
  ["Die Augsburger", [], 37], ["Die Mainzer", [], 33], ["Die Darmstadt", [], 38],
));

add("ligue1-club-nickname", "Name a nickname of a Ligue 1 club.", row(
  ["Les Parisiens", ["parisiens"], 12], ["Les Gones", ["gones"], 16], ["Les Olympiens", ["olympiens"], 14],
  ["Les Rouge et Bleu", [], 28], ["Les Canaris", ["canaris"], 22], ["Les Verts", ["verts"], 18],
  ["Les Dogues", ["dogues"], 20], ["Les Sang et Or", ["sang et or"], 24], ["Les Aiglons", ["aiglons"], 19],
  ["Les Girondins", ["girondins"], 26], ["Les Breton", [], 34], ["Les Alsacien", [], 36],
  ["Les Clermontois", [], 38], ["Les Montpelliérains", [], 32], ["Les Niçois", ["nicois"], 30],
  ["Les Auxerrois", [], 33], ["Les Lorientais", [], 35], ["Les Brestois", [], 31],
));

// ---- Shirt numbers / positions style factual expansions ----
add("pl-left-backs", "Name a notable Premier League left-back.", row(
  ["Ashley Cole", ["ash cole"], 10], ["Andrew Robertson", ["robertson"], 12],
  ["Patrice Evra", ["evra"], 16], ["Leighton Baines", ["baines"], 18],
  ["Denis Irwin", ["irwin"], 22], ["Graeme Le Saux", ["le saux"], 26],
  ["Wayne Bridge", ["bridge"], 28], ["Gael Clichy", ["clichy"], 24],
  ["Kieran Tierney", ["tierney"], 27], ["Luke Shaw", ["shaw"], 20],
  ["Oleksandr Zinchenko", ["zinchenko"], 23], ["Theo Hernandez", [], 99],
  ["Jose Enrique", ["enrique"], 30], ["Alejandro Garnacho", [], 99],
  ["Natalio", [], 99], ["Gareth Barry", [], 99],
  ["Stuart Pearce", ["pearce"], 21], ["Nigel Winterburn", ["winterburn"], 25],
  ["Sylvinho", [], 32], ["Miguel", [], 34], ["Lucas Digne", ["digne"], 19],
  ["Ben Chilwell", ["chilwell"], 29], ["Destiny Udogie", ["udogie"], 33],
  ["Ferland Mendy", [], 99], ["David Alaba", [], 99],
));
{
  const q = bank.find((x) => x.id === "pl-left-backs");
  if (q) {
    q.answers = q.answers.filter(
      (a) => !/theo hernandez|garnacho|natalio|gareth barry|ferland|alaba/i.test(a.label),
    );
  }
}

add("pl-right-backs", "Name a notable Premier League right-back.", row(
  ["Gary Neville", ["neville"], 10], ["Trent Alexander-Arnold", ["trent", "taa"], 8],
  ["Kyle Walker", ["walker"], 12], ["Lee Dixon", ["dixon"], 18],
  ["Bacary Sagna", ["sagna"], 22], ["Pablo Zabaleta", ["zabaleta"], 20],
  ["Dani Alves", [], 99], ["Branislav Ivanovic", ["ivanovic"], 16],
  ["Cesar Azpilicueta", ["azpilicueta"], 14], ["Reece James", ["james"], 19],
  ["Aaron Wan-Bissaka", ["wan bissaka", "awb"], 24], ["Kieran Trippier", ["trippier"], 17],
  ["Nathaniel Clyne", ["clyne"], 28], ["Glen Johnson", ["johnson"], 26],
  ["Micah Richards", ["richards"], 27], ["Wes Brown", ["brown"], 30],
  ["Phil Neville", ["phil neville"], 25], ["Denis Irwin", ["irwin"], 21],
  ["Hector Bellerin", ["bellerin"], 23], ["Takehiro Tomiyasu", ["tomiyasu"], 29],
));
{
  const q = bank.find((x) => x.id === "pl-right-backs");
  if (q) q.answers = q.answers.filter((a) => a.label !== "Dani Alves");
}

add("pl-centre-backs", "Name a notable Premier League centre-back.", row(
  ["John Terry", ["terry"], 10], ["Rio Ferdinand", ["ferdinand"], 12],
  ["Virgil van Dijk", ["van dijk", "vvd"], 8], ["Nemanja Vidic", ["vidic"], 14],
  ["Sol Campbell", ["campbell"], 16], ["Tony Adams", ["adams"], 18],
  ["Jaap Stam", ["stam"], 22], ["Sami Hyypia", ["hyypia"], 24],
  ["Jamie Carragher", ["carragher"], 20], ["Vincent Kompany", ["kompany"], 15],
  ["Ruben Dias", ["dias"], 17], ["William Saliba", ["saliba"], 19],
  ["Gabriel Magalhaes", ["gabriel"], 26], ["Thiago Silva", ["thiago silva"], 21],
  ["Per Mertesacker", ["mertesacker"], 28], ["Laurent Koscielny", ["koscielny"], 27],
  ["Gary Cahill", ["cahill"], 25], ["Chris Smalling", ["smalling"], 29],
  ["Jonathan Woodgate", ["woodgate"], 32], ["Ledley King", ["king"], 23],
));

add("pl-holding-mids", "Name a notable Premier League defensive midfielder.", row(
  ["Claude Makelele", ["makelele"], 12], ["N'Golo Kante", ["kante"], 8],
  ["Rodri", [], 10], ["Fabinho", [], 18], ["Casemiro", [], 14],
  ["Patrick Vieira", ["vieira"], 11], ["Roy Keane", ["keane"], 13],
  ["Gilberto Silva", ["gilberto"], 22], ["Michael Essien", ["essien"], 20],
  ["Fernandinho", [], 16], ["Declan Rice", ["rice"], 15], ["Moises Caicedo", ["caicedo"], 24],
  ["Thomas Partey", ["partey"], 26], ["Wilfred Ndidi", ["ndidi"], 28],
  ["Oriol Romeu", ["romeu"], 34], ["Gareth Barry", ["barry"], 19],
  ["Scott Parker", ["parker"], 30], ["Danny Murphy", ["murphy"], 32],
  ["Dietmar Hamann", ["hamann"], 27], ["Javier Mascherano", ["mascherano"], 17],
));

// ---- More league winners ----
add("russian-premier-winner", "Name a club that has won the Russian Premier League.", row(
  ["Zenit", ["zenit st petersburg"], 10], ["CSKA Moscow", ["cska"], 12],
  ["Spartak Moscow", ["spartak"], 8], ["Lokomotiv Moscow", ["lokomotiv"], 16],
  ["Rubin Kazan", ["rubin"], 20], ["Dynamo Moscow", ["dynamo"], 22],
  ["Alania Vladikavkaz", ["alania"], 28], ["Torpedo Moscow", ["torpedo"], 30],
  ["Krylia Sovetov", ["krylia"], 34], ["Rostov", [], 26], ["Krasnodar", [], 24],
  ["Sochi", [], 32], ["Tambov", [], 38], ["Ural", [], 36], ["Akhmat Grozny", ["akhmat"], 33],
  ["Anzhi", [], 35],
));

add("ukrainian-premier-winner", "Name a club that has won the Ukrainian Premier League.", row(
  ["Dynamo Kyiv", ["dynamo kiev"], 8], ["Shakhtar Donetsk", ["shakhtar"], 10],
  ["Tavriya Simferopol", ["tavriya"], 24], ["Dnipro", [], 22], ["Metalurh Donetsk", [], 32],
  ["Zorya Luhansk", ["zorya"], 28], ["Vorskla Poltava", ["vorskla"], 30],
  ["Karpaty Lviv", ["karpaty"], 34], ["Chornomorets Odesa", ["chornomorets"], 33],
  ["Metalist Kharkiv", ["metalist"], 26], ["Oleksandriya", [], 36], ["Kolos Kovalivka", ["kolos"], 38],
  ["Desna Chernihiv", ["desna"], 37], ["Lviv", ["fc lviv"], 39], ["Rukh Lviv", ["rukh"], 35],
  ["Veres Rivne", ["veres"], 40],
));

add("croatian-league-winner", "Name a club that has won the Croatian Football League.", row(
  ["Dinamo Zagreb", ["dinamozagreb", "dinam"], 8], ["Hajduk Split", ["hajduk"], 12],
  ["Rijeka", [], 16], ["Osijek", [], 22], ["Lokomotiva Zagreb", ["lokomotiva"], 28],
  ["Slaven Belupo", ["slaven"], 30], ["Varazdin", ["varaždin"], 32], ["Sibenik", ["šibenik"], 34],
  ["Istra 1961", ["istra"], 33], ["Gorica", [], 31], ["Inter Zapresic", ["zapresic"], 36],
  ["Cibalia", [], 38], ["Zadar", [], 37], ["NK Zagreb", [], 29], ["Split", ["rnk split"], 35],
  ["Hrvatski Dragovoljac", ["dragovoljac"], 39],
));

add("serbian-league-winner", "Name a club that has won the Serbian SuperLiga.", row(
  ["Red Star Belgrade", ["crvena zvezda", "red star"], 8], ["Partizan", [], 10],
  ["Vojvodina", [], 18], ["OFK Belgrade", ["ofk"], 28], ["Radnicki Nis", ["radnicki"], 26],
  ["Cukaricki", ["čukarički"], 22], ["TSC Backa Topola", ["tsc"], 24], ["Napredak", [], 32],
  ["Spartak Subotica", ["spartak"], 30], ["Mladost Lucani", ["mladost"], 34],
  ["Javor Ivanjica", ["javor"], 36], ["Radnik Surdulica", ["radnik"], 38],
  ["Vozdovac", ["voždovac"], 33], ["Novi Pazar", [], 35], ["Rad", [], 37], ["Metalac", [], 39],
));

add("czech-league-winner", "Name a club that has won the Czech First League.", row(
  ["Sparta Prague", ["sparta"], 8], ["Slavia Prague", ["slavia"], 10],
  ["Viktoria Plzen", ["plzen", "viktoria"], 14], ["Banik Ostrava", ["banik", "ostrava"], 22],
  ["Slovan Liberec", ["liberec"], 18], ["Jablonec", [], 24], ["Teplice", [], 28],
  ["Olomouc", ["sigma olomouc"], 26], ["Brno", ["zbrojovka"], 30], ["Pardubice", [], 34],
  ["Mlada Boleslav", ["mladá"], 27], ["Bohemians 1905", ["bohemians"], 29],
  ["Dukla Prague", ["dukla"], 32], ["Pribram", ["příbram"], 36], ["Karvina", ["karviná"], 35],
  ["Hradec Kralove", ["hradec"], 33],
));

add("polish-ekstraklasa-winner", "Name a club that has won the Ekstraklasa.", row(
  ["Legia Warsaw", ["legia"], 10], ["Lech Poznan", ["lech"], 14], ["Wisla Krakow", ["wisła", "wisla"], 16],
  ["Gornik Zabrze", ["górnik", "gornik"], 18], ["Ruch Chorzow", ["ruch"], 22],
  ["Slask Wroclaw", ["śląsk", "slask"], 24], ["Jagiellonia", [], 20], ["Piast Gliwice", ["piast"], 26],
  ["Zaglebie Lubin", ["zagłębie", "zaglebie"], 28], ["Pogon Szczecin", ["pogon"], 30],
  ["Cracovia", [], 32], ["LKS Lodz", ["łks"], 34], ["Widzew Lodz", ["widzew"], 33],
  ["Lechia Gdansk", ["lechia"], 29], ["Rakow Czestochowa", ["raków", "rakow"], 12],
  ["Stal Mielec", ["stal"], 36],
));

add("romanian-liga1-winner", "Name a club that has won Liga I in Romania.", row(
  ["Steaua Bucharest", ["steaua", "fcsb"], 8], ["Dinamo Bucharest", ["dinamo"], 12],
  ["CFR Cluj", ["cfr"], 10], ["Universitatea Craiova", ["craiova"], 16],
  ["Rapid Bucharest", ["rapid"], 18], ["Petrolul Ploiesti", ["petrolul"], 26],
  ["UTA Arad", ["uta"], 28], ["Arges Pitesti", ["argeș"], 30], ["Farul Constanta", ["farul"], 22],
  ["Astra Giurgiu", ["astra"], 24], ["Viitorul", [], 27], ["Otelul Galati", ["otelul"], 32],
  ["Unirea Urziceni", ["unirea"], 29], ["Gloria Bistrita", ["gloria"], 36],
  ["Politehnica Timisoara", ["poli", "timisoara"], 34], ["Sepsi", [], 33],
));

add("hungarian-nb1-winner", "Name a club that has won the Hungarian NB I.", row(
  ["Ferencvaros", ["fradi", "ferencváros"], 8], ["MTK Budapest", ["mtk"], 14],
  ["Ujpest", ["újpest"], 16], ["Budapest Honved", ["honvéd", "honved"], 12],
  ["Vasas", [], 22], ["Debrecen", [], 18], ["Videoton", ["fehervar", "fehérvár"], 20],
  ["Gyor", ["győr"], 26], ["Puskas Akademia", ["puskás"], 28], ["Zalaegerszeg", [], 30],
  ["Diosgyor", ["diósgyőr"], 32], ["Kecskemet", ["kecskemét"], 34], ["Paks", [], 29],
  ["Kisvarda", ["kisvárda"], 33], ["Haladas", ["haladás"], 36], ["Csepel", [], 38],
));

// ---- More international tournaments / hosts ----
add("euros-host", "Name a nation that has hosted the UEFA European Championship.", row(
  ["France", [], 10], ["Spain", [], 14], ["Italy", [], 16], ["England", [], 12],
  ["Germany", ["west germany"], 11], ["Belgium", [], 18], ["Netherlands", ["holland"], 20],
  ["Portugal", [], 17], ["Poland", [], 22], ["Ukraine", [], 24], ["Austria", [], 26],
  ["Switzerland", [], 28], ["Sweden", [], 19], ["Yugoslavia", [], 32],
  ["Romania", [], 34], ["Hungary", [], 30], ["Denmark", [], 29], ["Scotland", [], 27],
));

add("copa-america-host", "Name a nation that has hosted the Copa América.", row(
  ["Argentina", [], 8], ["Uruguay", [], 10], ["Chile", [], 14], ["Peru", [], 18],
  ["Brazil", [], 12], ["Bolivia", [], 22], ["Ecuador", [], 24], ["Paraguay", [], 20],
  ["Colombia", [], 16], ["Venezuela", [], 28], ["United States", ["usa"], 26],
  ["Mexico", [], 19], ["Qatar", [], 30], ["Australia", [], 99],
  ["Costa Rica", [], 34], ["Honduras", [], 36], ["Panama", [], 35], ["Japan", [], 33],
));
{
  const q = bank.find((x) => x.id === "copa-america-host");
  if (q) q.answers = q.answers.filter((a) => a.label !== "Australia");
}

add("afcon-host", "Name a nation that has hosted the Africa Cup of Nations.", row(
  ["Egypt", [], 10], ["Sudan", [], 24], ["Ethiopia", [], 26], ["Ghana", [], 12],
  ["Tunisia", [], 16], ["Uganda", [], 32], ["Nigeria", [], 14], ["Cameroon", [], 13],
  ["Libya", [], 30], ["Ivory Coast", ["cote divoire"], 15], ["Algeria", [], 18],
  ["Morocco", [], 17], ["South Africa", [], 20], ["Mali", [], 22], ["Angola", [], 28],
  ["Gabon", [], 29], ["Equatorial Guinea", [], 31], ["Gabon", [], 29], ["Guinea", [], 33],
));

// ---- More club cup winners ----
add("league-cup-finalist", "Name a club that has reached an English League Cup final.", row(
  ["Liverpool", [], 8], ["Manchester City", ["man city"], 9], ["Manchester United", ["man united"], 12],
  ["Chelsea", [], 11], ["Arsenal", [], 14], ["Tottenham Hotspur", ["spurs"], 16],
  ["Aston Villa", ["villa"], 18], ["Leicester City", ["leicester"], 20], ["Norwich City", ["norwich"], 26],
  ["Birmingham City", ["birmingham"], 22], ["Swansea City", ["swansea"], 24], ["Middlesbrough", [], 25],
  ["Sunderland", [], 28], ["West Ham United", ["west ham"], 23], ["Southampton", [], 27],
  ["Bolton Wanderers", ["bolton"], 30], ["Blackburn Rovers", ["blackburn"], 29], ["QPR", [], 32],
));

add("fa-cup-finalist-2000s", "Name a club that reached an FA Cup final in the 2000s or 2010s.", row(
  ["Arsenal", [], 8], ["Chelsea", [], 10], ["Manchester United", ["man united"], 12],
  ["Liverpool", [], 14], ["Manchester City", ["man city"], 13], ["Tottenham Hotspur", ["spurs"], 18],
  ["Portsmouth", [], 22], ["Cardiff City", ["cardiff"], 26], ["Stoke City", ["stoke"], 28],
  ["Wigan Athletic", ["wigan"], 20], ["Hull City", ["hull"], 30], ["Aston Villa", ["villa"], 24],
  ["Everton", [], 21], ["West Ham United", ["west ham"], 25], ["Crystal Palace", ["palace"], 23],
  ["Leicester City", ["leicester"], 19], ["Watford", [], 27], ["Southampton", [], 29],
));

// ---- Players by birth nation in PL ----
add("french-pl-players", "Name a French player who has played in the Premier League.", row(
  ["Thierry Henry", ["henry"], 8], ["Patrick Vieira", ["vieira"], 12], ["N'Golo Kante", ["kante"], 10],
  ["Hugo Lloris", ["lloris"], 14], ["Olivier Giroud", ["giroud"], 16], ["Bacary Sagna", ["sagna"], 24],
  ["Samir Nasri", ["nasri"], 20], ["Gael Clichy", ["clichy"], 26], ["Abou Diaby", ["diaby"], 32],
  ["Nicolas Anelka", ["anelka"], 18], ["Robert Pires", ["pires"], 15], ["William Gallas", ["gallas"], 22],
  ["Lassana Diarra", ["diarra"], 28], ["Mathieu Flamini", ["flamini"], 30], ["Morgan Schneiderlin", ["schneiderlin"], 27],
  ["Anthony Martial", ["martial"], 19], ["Paul Pogba", ["pogba"], 13], ["Kurt Zouma", ["zouma"], 25],
));

add("brazilian-pl-players", "Name a Brazilian player who has played in the Premier League.", row(
  ["David Luiz", ["luiz"], 14], ["Fernandinho", [], 12], ["Roberto Firmino", ["firmino"], 10],
  ["Alisson", ["alisson becker"], 11], ["Ederson", [], 13], ["Fabinho", [], 16],
  ["Philippe Coutinho", ["coutinho"], 15], ["Willian", [], 18], ["Oscar", [], 22],
  ["Ramires", [], 24], ["Julio Baptista", ["baptista"], 30], ["Robinho", [], 20],
  ["Anderson", [], 26], ["Elano", [], 28], ["Lucas Leiva", ["lucas"], 19],
  ["Richarlison", [], 17], ["Roberto Carlos", [], 99], ["Gabriel Jesus", ["jesus"], 9],
  ["Casemiro", [], 21], ["Antony", [], 25],
));
{
  const q = bank.find((x) => x.id === "brazilian-pl-players");
  if (q) q.answers = q.answers.filter((a) => a.label !== "Roberto Carlos");
}

add("spanish-pl-players", "Name a Spanish player who has played in the Premier League.", row(
  ["Cesc Fabregas", ["fabregas"], 10], ["David Silva", ["silva"], 8], ["David de Gea", ["de gea"], 12],
  ["Juan Mata", ["mata"], 14], ["Fernando Torres", ["torres"], 11], ["Xabi Alonso", ["alonso"], 13],
  ["Santi Cazorla", ["cazorla"], 16], ["Pedro", [], 20], ["Cesar Azpilicueta", ["azpilicueta"], 15],
  ["Diego Costa", ["costa"], 18], ["Roberto Soldado", ["soldado"], 28], ["Jose Antonio Reyes", ["reyes"], 24],
  ["Mikel Arteta", ["arteta"], 22], ["Gaizka Mendieta", ["mendieta"], 30], ["Nolito", [], 32],
  ["Kepa Arrizabalaga", ["kepa"], 26], ["Pablo Fornals", ["fornals"], 27], ["Rodri", [], 17],
));

add("german-pl-players", "Name a German player who has played in the Premier League.", row(
  ["Mesut Ozil", ["ozil", "özil"], 10], ["Ilkay Gundogan", ["gundogan"], 12],
  ["Toni Kroos", [], 99], ["Per Mertesacker", ["mertesacker"], 16], ["Lars Bender", [], 99],
  ["First", [], 99], ["Jurgen Klinsmann", ["klinsmann"], 18], ["Dietmar Hamann", ["hamann"], 20],
  ["Jens Lehmann", ["lehmann"], 22], ["Robert Huth", ["huth"], 24], ["Michael Ballack", ["ballack"], 14],
  ["Andre Schurrle", ["schurrle"], 26], ["Lukas Podolski", ["podolski"], 19],
  ["Emre Can", ["can"], 23], ["Antonio Rudiger", ["rudiger"], 15], ["Kai Havertz", ["havertz"], 13],
  ["Timo Werner", ["werner"], 21], ["Bernd Leno", ["leno"], 25], ["Pascal Gross", ["gross"], 28],
  ["Thilo Kehrer", ["kehrer"], 30], ["Robin Koch", ["koch"], 29],
));
{
  const q = bank.find((x) => x.id === "german-pl-players");
  if (q) {
    q.answers = q.answers.filter((a) => !/toni kroos|lars bender|^First$/i.test(a.label));
  }
}

add("dutch-pl-players", "Name a Dutch player who has played in the Premier League.", row(
  ["Ruud van Nistelrooy", ["van nistelrooy"], 10], ["Robin van Persie", ["van persie"], 8],
  ["Dennis Bergkamp", ["bergkamp"], 12], ["Virgil van Dijk", ["van dijk"], 9],
  ["Edwin van der Sar", ["van der sar"], 14], ["Jaap Stam", ["stam"], 16],
  ["Arjen Robben", ["robben"], 18], ["Wesley Sneijder", [], 99], ["Dirk Kuyt", ["kuyt"], 15],
  ["Rafael van der Vaart", ["van der vaart"], 20], ["Nigel de Jong", ["de jong"], 24],
  ["Georginio Wijnaldum", ["wijnaldum"], 17], ["Memphis Depay", ["memphis", "depay"], 22],
  ["Ryan Babel", ["babel"], 28], ["Jimmy Floyd Hasselbaink", ["hasselbaink"], 19],
  ["Pierre van Hooijdonk", ["van hooijdonk"], 30], ["Clarence Seedorf", [], 99],
  ["Patrick Kluivert", [], 99], ["Tim Krul", ["krul"], 26], ["Martens", [], 99],
  ["Daley Blind", ["blind"], 25], ["Frenkie de Jong", [], 99], ["Cody Gakpo", ["gakpo"], 21],
));
{
  const q = bank.find((x) => x.id === "dutch-pl-players");
  if (q) {
    q.answers = q.answers.filter(
      (a) => !/sneijder|seedorf|kluivert|^Martens$|frenkie/i.test(a.label),
    );
  }
}

add("portuguese-pl-players", "Name a Portuguese player who has played in the Premier League.", row(
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Bruno Fernandes", ["bruno"], 10],
  ["Nani", [], 16], ["Luis Figo", [], 99], ["Deco", [], 99], ["Jose Fonte", ["fonte"], 24],
  ["Joao Moutinho", ["moutinho"], 18], ["Ricardo Carvalho", ["carvalho"], 20],
  ["Pepe Reina", [], 99], ["Hugo Viana", ["viana"], 30], ["Maniche", [], 28],
  ["Raul Meireles", ["meireles"], 22], ["Bernardo Silva", ["bernardo"], 12],
  ["Joao Cancelo", ["cancelo"], 19], ["Diogo Jota", ["jota"], 14], ["Rúben Dias", ["ruben dias", "dias"], 13],
  ["Matheus Nunes", ["nunes"], 26], ["Pedro Neto", ["neto"], 25], ["Goncalo Guedes", ["guedes"], 27],
  ["Rui Patricio", ["patricio"], 21],
));
{
  const q = bank.find((x) => x.id === "portuguese-pl-players");
  if (q) {
    q.answers = q.answers.filter((a) => !/figo|^Deco$|pepe reina/i.test(a.label));
  }
}

add("argentinian-pl-players", "Name an Argentine player who has played in the Premier League.", row(
  ["Sergio Aguero", ["aguero"], 8], ["Carlos Tevez", ["tevez"], 10], ["Mascherano", ["javier mascherano"], 14],
  ["Pablo Zabaleta", ["zabaleta"], 16], ["Nicolas Otamendi", ["otamendi"], 18],
  ["Angel Di Maria", ["di maria"], 12], ["Juan Sebastian Veron", ["veron"], 20],
  ["Hernan Crespo", ["crespo"], 22], ["Gabriel Heinze", ["heinze"], 26],
  ["Fabricio Coloccini", ["coloccini"], 24], ["Erik Lamela", ["lamela"], 23],
  ["Giovani Lo Celso", ["lo celso"], 25], ["Emiliano Martinez", ["martinez", "dibu"], 15],
  ["Cristian Romero", ["romero"], 19], ["Alexis Mac Allister", ["mac allister"], 13],
  ["Enzo Fernandez", ["enzo", "enzo fernandes", "fernandes"], 11], ["Lisandro Martinez", ["lisandro"], 17],
  ["Julian Alvarez", ["alvarez"], 21],
));

add("african-pl-players", "Name an African player who has scored 50+ Premier League goals.", row(
  ["Didier Drogba", ["drogba"], 8], ["Mohamed Salah", ["salah"], 9], ["Sadio Mane", ["mane"], 10],
  ["Yakubu", [], 18], ["Nwankwo Kanu", ["kanu"], 20], ["Emmanuel Adebayor", ["adebayor"], 14],
  ["Pierre-Emerick Aubameyang", ["aubameyang", "auba"], 12], ["Riyad Mahrez", ["mahrez"], 13],
  ["Yaya Toure", ["toure"], 22], ["Samuel Eto'o", [], 99], ["Jay-Jay Okocha", [], 99],
  ["Peter Ndlovu", ["ndlovu"], 28], ["Christopher Samba", [], 99], ["Mame Biram Diouf", ["diouf"], 26],
  ["Odion Ighalo", ["ighalo"], 30], ["Islam Slimani", ["slimani"], 32],
  ["Callum Wilson", [], 99], ["Wilfried Zaha", ["zaha"], 24], // ivorian
  ["Nicolas Pepe", ["pepe"], 27], ["Bafetimbi Gomis", [], 99],
  ["Obafemi Martins", ["martins"], 25], ["Yakubu Aiyegbeni", ["yakubu"], 18],
));
{
  const q = bank.find((x) => x.id === "african-pl-players");
  if (q) {
    q.answers = q.answers.filter(
      (a) => !/etoo|okocha|samba|callum wilson|gomis/i.test(a.label),
    );
  }
}

// ---- More squad years ----
add("brazil-1970", "Name a player from Brazil's 1970 World Cup winning squad.", row(
  ["Pele", ["pelé"], 8], ["Jairzinho", [], 12], ["Tostao", ["tostão"], 16], ["Rivelino", [], 14],
  ["Gerson", [], 18], ["Carlos Alberto", ["carlos alberto torres"], 10], ["Clodoaldo", [], 22],
  ["Piazza", [], 28], ["Britto", [], 32], ["Felix", [], 24], ["Everaldo", [], 30],
  ["Marco Antonio", [], 29], ["Paulo Cezar Caju", ["caju"], 26], ["Edu", [], 27],
  ["Roberto", [], 34], ["Fontana", [], 36], ["Zé Maria", ["ze maria"], 33], ["Baldocchi", [], 35],
));

add("argentina-1986", "Name a player from Argentina's 1986 World Cup winning squad.", row(
  ["Diego Maradona", ["maradona"], 8], ["Jorge Burruchaga", ["burruchaga"], 14],
  ["Jorge Valdano", ["valdano"], 16], ["Oscar Ruggeri", ["ruggeri"], 18],
  ["Nery Pumpido", ["pumpido"], 22], ["Jose Luis Brown", ["brown"], 24],
  ["Jose Luis Cuciuffo", ["cuciuffo"], 28], ["Julio Olarticoechea", ["olarticoechea"], 26],
  ["Sergio Batista", ["batista"], 20], ["Ricardo Giusti", ["giusti"], 25],
  ["Hector Enrique", ["enrique"], 30], ["Carlos Tapia", ["tapia"], 34],
  ["Pedro Pasculli", ["pasculli"], 32], ["Claudio Caniggia", [], 99], // 1990
  ["Nestor Clausen", ["clausen"], 29], ["Marcelo Trobbiani", ["trobbiani"], 33],
  ["Luis Islas", ["islas"], 31], ["Daniel Passarella", ["passarella"], 19],
));
{
  const q = bank.find((x) => x.id === "argentina-1986");
  if (q) q.answers = q.answers.filter((a) => a.label !== "Claudio Caniggia");
}

add("germany-1990", "Name a player from West Germany's 1990 World Cup winning squad.", row(
  ["Lothar Matthaus", ["matthaus"], 8], ["Jurgen Klinsmann", ["klinsmann"], 10],
  ["Rudi Voller", ["voller"], 12], ["Andreas Brehme", ["brehme"], 14],
  ["Bodo Illgner", ["illgner"], 18], ["Guido Buchwald", ["buchwald"], 20],
  ["Jurgen Kohler", ["kohler"], 16], ["Thomas Hassler", ["hassler"], 22],
  ["Pierre Littbarski", ["littbarski"], 24], ["Andreas Moller", ["moller"], 26],
  ["Stefan Reuter", ["reuter"], 28], ["Klaus Augenthaler", ["augenthaler"], 25],
  ["Thomas Berthold", ["berthold"], 30], ["Uwe Bein", ["bein"], 32],
  ["Karl-Heinz Riedle", ["riedle"], 27], ["Olaf Thon", ["thon"], 29],
  ["Ralf Rangnick", [], 99], ["Franz Beckenbauer", [], 99], // coach
  ["Gunter Hermann", ["hermann"], 34], ["Paul Steiner", ["steiner"], 33],
));
{
  const q = bank.find((x) => x.id === "germany-1990");
  if (q) {
    q.answers = q.answers.filter((a) => !/rangnick|beckenbauer/i.test(a.label));
  }
}

add("italy-1982", "Name a player from Italy's 1982 World Cup winning squad.", row(
  ["Paolo Rossi", ["rossi"], 8], ["Dino Zoff", ["zoff"], 10], ["Marco Tardelli", ["tardelli"], 14],
  ["Gaetano Scirea", ["scirea"], 16], ["Claudio Gentile", ["gentile"], 18],
  ["Antonio Cabrini", ["cabrini"], 20], ["Bruno Conti", ["conti"], 22],
  ["Giancarlo Antognoni", ["antognoni"], 24], ["Francesco Graziani", ["graziani"], 26],
  ["Alessandro Altobelli", ["altobelli"], 19], ["Gabriele Oriali", ["oriali"], 28],
  ["Giuseppe Bergomi", ["bergomi"], 17], ["Fulvio Collovati", ["collovati"], 30],
  ["Pietro Vierchowod", ["vierchowod"], 29], ["Franco Causio", ["causio"], 32],
  ["Gianluca Vialli", [], 99], ["Paolo Maldini", [], 99],
  ["Ivano Bordon", ["bordon"], 31], ["Giuseppe Dossena", ["dossena"], 33],
));
{
  const q = bank.find((x) => x.id === "italy-1982");
  if (q) q.answers = q.answers.filter((a) => !/vialli|maldini/i.test(a.label));
}

add("chelsea-2012-ucl", "Name a player from Chelsea's 2012 Champions League winning squad.", row(
  ["Didier Drogba", ["drogba"], 8], ["Frank Lampard", ["lampard"], 10], ["John Terry", ["terry"], 12],
  ["Petr Cech", ["cech"], 14], ["Ashley Cole", ["ash cole"], 16], ["Juan Mata", ["mata"], 18],
  ["Ramires", [], 20], ["Salomon Kalou", ["kalou"], 24], ["Fernando Torres", ["torres"], 22],
  ["Branislav Ivanovic", ["ivanovic"], 19], ["David Luiz", ["luiz"], 21], ["Gary Cahill", ["cahill"], 23],
  ["John Obi Mikel", ["mikel"], 25], ["Florent Malouda", ["malouda"], 27],
  ["Raul Meireles", ["meireles"], 29], ["Jose Bosingwa", ["bosingwa"], 30],
  ["Paulo Ferreira", ["ferreira"], 32], ["Ryan Bertrand", ["bertrand"], 26],
));

add("bayern-2013-ucl", "Name a player from Bayern Munich's 2013 Champions League winning squad.", row(
  ["Arjen Robben", ["robben"], 8], ["Franck Ribery", ["ribery"], 10], ["Thomas Muller", ["muller"], 12],
  ["Manuel Neuer", ["neuer"], 14], ["Bastian Schweinsteiger", ["schweinsteiger"], 16],
  ["Philipp Lahm", ["lahm"], 13], ["Mario Mandzukic", ["mandzukic"], 18], ["Mario Gomez", ["gomez"], 22],
  ["Javi Martinez", ["martinez"], 20], ["Dante", [], 26], ["David Alaba", ["alaba"], 19],
  ["Toni Kroos", ["kroos"], 15], ["Luiz Gustavo", ["gustavo"], 28], ["Rafinha", [], 30],
  ["Holger Badstuber", ["badstuber"], 32], ["Jerome Boateng", ["boateng"], 21],
  ["Xherdan Shaqiri", ["shaqiri"], 24], ["Claudio Pizarro", ["pizarro"], 29],
));

add("barca-2009-ucl", "Name a player from Barcelona's 2009 Champions League winning squad.", row(
  ["Lionel Messi", ["messi"], 8], ["Xavi", ["xavi hernandez"], 10], ["Andres Iniesta", ["iniesta"], 12],
  ["Samuel Eto'o", ["etoo"], 14], ["Thierry Henry", ["henry"], 16], ["Carles Puyol", ["puyol"], 15],
  ["Gerard Pique", ["pique"], 18], ["Victor Valdes", ["valdes"], 20], ["Yaya Toure", ["toure"], 22],
  ["Sergio Busquets", ["busquets"], 17], ["Dani Alves", ["alves"], 19], ["Eric Abidal", ["abidal"], 24],
  ["Seydou Keita", ["keita"], 26], ["Pedro", [], 21], ["Rafael Marquez", ["marquez"], 28],
  ["Alexander Hleb", ["hleb"], 32], ["Sylvinho", [], 30], ["Martin Caceres", ["caceres"], 34],
));

add("man-city-2023-ucl", "Name a player from Manchester City's 2023 Champions League winning squad.", row(
  ["Erling Haaland", ["haaland"], 8], ["Kevin De Bruyne", ["de bruyne", "kdb"], 10],
  ["Rodri", [], 12], ["Bernardo Silva", ["bernardo"], 14], ["Phil Foden", ["foden"], 13],
  ["Jack Grealish", ["grealish"], 18], ["Ilkay Gundogan", ["gundogan"], 16],
  ["Ederson", [], 20], ["Ruben Dias", ["dias"], 17], ["John Stones", ["stones"], 19],
  ["Kyle Walker", ["walker"], 22], ["Manuel Akanji", ["akanji"], 26],
  ["Nathan Ake", ["ake"], 24], ["Rico Lewis", ["lewis"], 30], ["Julian Alvarez", ["alvarez"], 15],
  ["Riyad Mahrez", ["mahrez"], 21], ["Cole Palmer", ["palmer"], 28], ["Kalvin Phillips", ["phillips"], 32],
));

// ---- Referee / misc high-answer ----
add("pl-clubs-ever", "Name a club that has played in the Premier League.", row(
  ["Arsenal", [], 8], ["Chelsea", [], 10], ["Liverpool", [], 9], ["Manchester United", ["man united"], 11],
  ["Manchester City", ["man city"], 12], ["Tottenham Hotspur", ["spurs"], 14], ["Everton", [], 16],
  ["Newcastle United", ["newcastle"], 15], ["Aston Villa", ["villa"], 17], ["West Ham United", ["west ham"], 18],
  ["Leicester City", ["leicester"], 20], ["Southampton", [], 22], ["Leeds United", ["leeds"], 19],
  ["Blackburn Rovers", ["blackburn"], 24], ["Norwich City", ["norwich"], 26], ["Burnley", [], 23],
  ["Watford", [], 28], ["Swansea City", ["swansea"], 27], ["Bournemouth", [], 25], ["Brentford", [], 21],
));

add("laliga-clubs-ever", "Name a club that has played in La Liga.", row(
  ["Real Madrid", ["madrid"], 8], ["Barcelona", ["barca"], 9], ["Atletico Madrid", ["atletico"], 10],
  ["Sevilla", [], 14], ["Valencia", [], 12], ["Athletic Club", ["athletic bilbao", "bilbao"], 16],
  ["Real Sociedad", ["sociedad"], 18], ["Real Betis", ["betis"], 20], ["Villarreal", [], 17],
  ["Espanyol", [], 24], ["Osasuna", [], 26], ["Celta Vigo", ["celta"], 22], ["Getafe", [], 28],
  ["Mallorca", [], 27], ["Levante", [], 30], ["Rayo Vallecano", ["rayo"], 25],
  ["Deportivo La Coruna", ["deportivo"], 23], ["Sporting Gijon", ["gijon"], 32], ["Zaragoza", [], 29],
  ["Valladolid", [], 31],
));

add("seriea-clubs-ever", "Name a club that has played in Serie A.", row(
  ["Juventus", ["juve"], 8], ["Inter Milan", ["inter"], 9], ["AC Milan", ["milan"], 10],
  ["Roma", [], 14], ["Lazio", [], 16], ["Napoli", [], 12], ["Fiorentina", [], 18],
  ["Atalanta", [], 20], ["Torino", [], 22], ["Bologna", [], 24], ["Sampdoria", [], 26],
  ["Genoa", [], 28], ["Udinese", [], 25], ["Cagliari", [], 27], ["Hellas Verona", ["verona"], 29],
  ["Parma", [], 21], ["Palermo", [], 30], ["Catania", [], 34], ["Siena", [], 36], ["Chievo", [], 32],
));

add("bundesliga-clubs-ever", "Name a club that has played in the Bundesliga.", row(
  ["Bayern Munich", ["bayern"], 8], ["Borussia Dortmund", ["dortmund", "bvb"], 10],
  ["Bayer Leverkusen", ["leverkusen"], 12], ["RB Leipzig", ["leipzig"], 16],
  ["Borussia Monchengladbach", ["gladbach"], 18], ["Schalke 04", ["schalke"], 14],
  ["Werder Bremen", ["bremen"], 20], ["Hamburger SV", ["hamburg", "hsv"], 22],
  ["VfB Stuttgart", ["stuttgart"], 24], ["Eintracht Frankfurt", ["frankfurt"], 19],
  ["Wolfsburg", [], 21], ["Hoffenheim", [], 28], ["Freiburg", [], 26], ["Mainz", [], 30],
  ["Augsburg", [], 32], ["Hertha BSC", ["hertha"], 25], ["FC Koln", ["koln", "cologne"], 23],
  ["Union Berlin", ["union"], 27],
));

// Final filter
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
console.log({
  questions: bank.length,
  avg: (bank.reduce((s, q) => s + q.answers.length, 0) / bank.length).toFixed(1),
  min: Math.min(...bank.map((q) => q.answers.length)),
});
