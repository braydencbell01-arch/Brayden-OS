/**
 * Generates deep-pull style prompts: easy to land someone, hard to go deep.
 * Writes src/data/deepPullQuestions.ts
 */
import { writeFileSync } from "node:fs";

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

const bank = [];

function add(id, prompt, rows) {
  const answers = T(rows);
  if (answers.length < 15) {
    throw new Error(`${id} only ${answers.length}: ${prompt}`);
  }
  bank.push({ id, prompt, answers });
}

// ---- Premier League clubs: "played for" deep pulls ----
add("deep-everton", "Name a player who has played for Everton.", [
  ["Wayne Rooney", ["rooney"], 8], ["Dixie Dean", ["dean"], 28], ["Duncan Ferguson", ["ferguson"], 18],
  ["Tim Cahill", ["cahill"], 16], ["Leighton Baines", ["baines"], 14], ["Seamus Coleman", ["coleman"], 15],
  ["Romelu Lukaku", ["lukaku"], 10], ["Ross Barkley", ["barkley"], 20], ["Phil Jagielka", ["jagielka"], 22],
  ["Gareth Barry", ["barry"], 24], ["Kevin Mirallas", ["mirallas"], 30], ["Steven Pienaar", ["pienaar"], 26],
  ["James McFadden", ["mcfadden"], 32], ["Mikel Arteta", ["arteta"], 19], ["Thomas Gravesen", ["gravesen"], 34],
  ["Dominic Calvert-Lewin", ["calvert lewin", "dcl"], 12], ["Jordan Pickford", ["pickford"], 13],
  ["Richarlison", [], 17], ["Andre Gomes", ["gomes"], 33], ["Abdoulaye Doucoure", ["doucoure"], 25],
  ["James Tarkowski", ["tarkowski"], 21], ["Idrissa Gueye", ["gueye"], 29], ["Leon Osman", ["osman"], 31],
  ["Tony Hibbert", ["hibbert"], 38], ["Neville Southall", ["southall"], 27], ["Gary Speed", ["speed"], 23],
  ["Andy Johnson", ["johnson"], 35], ["Yakubu", ["yakubu ayegbeni"], 36], ["Marouane Fellaini", ["fellaini"], 11],
]);

add("deep-arsenal", "Name a player who has played for Arsenal.", [
  ["Thierry Henry", ["henry"], 8], ["Dennis Bergkamp", ["bergkamp"], 10], ["Patrick Vieira", ["vieira"], 12],
  ["Robert Pires", ["pires"], 16], ["Tony Adams", ["adams"], 18], ["Ian Wright", ["wright"], 14],
  ["Cesc Fabregas", ["fabregas"], 11], ["Robin van Persie", ["van persie"], 13], ["Ashley Cole", ["ash cole"], 20],
  ["Sol Campbell", ["campbell"], 22], ["Mesut Ozil", ["ozil", "özil"], 15], ["Alexis Sanchez", ["alexis"], 17],
  ["Pierre-Emerick Aubameyang", ["aubameyang", "auba"], 19], ["Bukayo Saka", ["saka"], 9],
  ["Martin Odegaard", ["odegaard"], 14], ["William Saliba", ["saliba"], 21], ["Gabriel Jesus", ["jesus"], 23],
  ["Aaron Ramsey", ["ramsey"], 24], ["Theo Walcott", ["walcott"], 25], ["Olivier Giroud", ["giroud"], 26],
  ["Santi Cazorla", ["cazorla"], 27], ["Tomas Rosicky", ["rosicky"], 32], ["Andrey Arshavin", ["arshavin"], 30],
  ["Emmanuel Adebayor", ["adebayor"], 28], ["Kolo Toure", ["kolo"], 29], ["Lauren", ["lauren etame"], 36],
  ["Nigel Winterburn", ["winterburn"], 34], ["Lee Dixon", ["dixon"], 31], ["David Seaman", ["seaman"], 18],
]);

add("deep-chelsea", "Name a player who has played for Chelsea.", [
  ["Frank Lampard", ["lampard"], 8], ["John Terry", ["terry"], 10], ["Didier Drogba", ["drogba"], 9],
  ["Eden Hazard", ["hazard"], 11], ["Petr Cech", ["cech"], 14], ["Ashley Cole", ["ash cole"], 16],
  ["N'Golo Kante", ["kante", "ngolo kante"], 12], ["Michael Essien", ["essien"], 20],
  ["Claude Makelele", ["makelele"], 22], ["Joe Cole", ["joe cole"], 24], ["Diego Costa", ["costa"], 18],
  ["Fernando Torres", ["torres"], 26], ["Nicolas Anelka", ["anelka"], 28], ["Juan Mata", ["mata"], 19],
  ["Cesar Azpilicueta", ["azpilicueta"], 15], ["Thiago Silva", ["thiago silva"], 17],
  ["Mason Mount", ["mount"], 21], ["Reece James", ["james"], 23], ["Cole Palmer", ["palmer"], 13],
  ["Kai Havertz", ["havertz"], 25], ["Timo Werner", ["werner"], 30], ["Christian Pulisic", ["pulisic"], 27],
  ["Branislav Ivanovic", ["ivanovic"], 29], ["Gary Cahill", ["cahill"], 31], ["Ramires", [], 32],
  ["Oscar", ["oscar dos santos"], 33], ["Willian", [], 28], ["Ricardo Carvalho", ["carvalho"], 34],
]);

add("deep-liverpool", "Name a player who has played for Liverpool.", [
  ["Steven Gerrard", ["gerrard"], 8], ["Mohamed Salah", ["salah"], 9], ["Kenny Dalglish", ["dalglish"], 14],
  ["Ian Rush", ["rush"], 16], ["Jamie Carragher", ["carragher"], 18], ["Virgil van Dijk", ["van dijk", "vvd"], 10],
  ["Luis Suarez", ["suarez"], 12], ["Fernando Torres", ["torres"], 15], ["Xabi Alonso", ["alonso"], 17],
  ["Sadio Mane", ["mane"], 13], ["Roberto Firmino", ["firmino"], 19], ["Jordan Henderson", ["henderson"], 20],
  ["Trent Alexander-Arnold", ["trent", "taa"], 11], ["Andrew Robertson", ["robertson"], 14],
  ["Alisson", ["alisson becker"], 16], ["Philippe Coutinho", ["coutinho"], 22], ["Raheem Sterling", ["sterling"], 21],
  ["Dirk Kuyt", ["kuyt"], 26], ["Pepe Reina", ["reina"], 28], ["Daniel Agger", ["agger"], 30],
  ["Lucas Leiva", ["lucas"], 32], ["Martin Skrtel", ["skrtel"], 31], ["Sami Hyypia", ["hyypia"], 29],
  ["Robbie Fowler", ["fowler"], 18], ["Michael Owen", ["owen"], 20], ["John Barnes", ["barnes"], 24],
  ["Steve McManaman", ["mcmanaman"], 33], ["Jamie Redknapp", ["redknapp"], 34], ["Divock Origi", ["origi"], 27],
]);

add("deep-man-utd", "Name a player who has played for Manchester United.", [
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Wayne Rooney", ["rooney"], 9], ["Ryan Giggs", ["giggs"], 10],
  ["Paul Scholes", ["scholes"], 12], ["Roy Keane", ["keane"], 14], ["Eric Cantona", ["cantona"], 16],
  ["David Beckham", ["beckham"], 11], ["Ole Gunnar Solskjaer", ["solskjaer"], 20], ["Ruud van Nistelrooy", ["van nistelrooy"], 15],
  ["Rio Ferdinand", ["ferdinand"], 13], ["Nemanja Vidic", ["vidic"], 18], ["Gary Neville", ["neville"], 19],
  ["Peter Schmeichel", ["schmeichel"], 17], ["Bruno Fernandes", ["bruno"], 12], ["Marcus Rashford", ["rashford"], 14],
  ["Anthony Martial", ["martial"], 26], ["Juan Mata", ["mata"], 24], ["Robin van Persie", ["van persie"], 16],
  ["Dimitar Berbatov", ["berbatov"], 22], ["Carlos Tevez", ["tevez"], 21], ["Patrice Evra", ["evra"], 23],
  ["Edwin van der Sar", ["van der sar"], 20], ["Nani", [], 28], ["Anderson", [], 34],
  ["Park Ji-sung", ["park", "ji sung"], 27], ["Michael Carrick", ["carrick"], 25], ["Phil Neville", ["phil neville"], 30],
]);

add("deep-man-city", "Name a player who has played for Manchester City.", [
  ["Erling Haaland", ["haaland"], 8], ["Kevin De Bruyne", ["de bruyne", "kdb"], 9], ["Sergio Aguero", ["aguero"], 10],
  ["David Silva", ["silva"], 12], ["Yaya Toure", ["yaya"], 14], ["Vincent Kompany", ["kompany"], 16],
  ["Phil Foden", ["foden"], 11], ["Rodri", ["rodrigo hernandez"], 13], ["Bernardo Silva", ["bernardo"], 15],
  ["Raheem Sterling", ["sterling"], 14], ["Fernandinho", [], 20], ["Ederson", [], 18],
  ["Kyle Walker", ["walker"], 17], ["John Stones", ["stones"], 22], ["Ilkay Gundogan", ["gundogan"], 16],
  ["Jack Grealish", ["grealish"], 19], ["Ruben Dias", ["dias"], 21], ["Carlos Tevez", ["tevez"], 24],
  ["Mario Balotelli", ["balotelli"], 26], ["Samir Nasri", ["nasri"], 28], ["Joe Hart", ["hart"], 25],
  ["Shaun Wright-Phillips", ["wright phillips"], 32], ["Craig Bellamy", ["bellamy"], 30],
  ["Nicolas Anelka", ["anelka"], 27], ["Robinho", [], 29], ["Pablo Zabaleta", ["zabaleta"], 23],
]);

add("deep-spurs", "Name a player who has played for Tottenham Hotspur.", [
  ["Harry Kane", ["kane"], 8], ["Son Heung-min", ["son"], 9], ["Gareth Bale", ["bale"], 10],
  ["Luka Modric", ["modric"], 12], ["Christian Eriksen", ["eriksen"], 14], ["Dele Alli", ["dele"], 16],
  ["Hugo Lloris", ["lloris"], 15], ["Ledley King", ["king"], 22], ["Dimitar Berbatov", ["berbatov"], 18],
  ["Robbie Keane", ["keane"], 20], ["Jermain Defoe", ["defoe"], 17], ["Glenn Hoddle", ["hoddle"], 26],
  ["Teddy Sheringham", ["sheringham"], 24], ["Jurgen Klinsmann", ["klinsmann"], 28], ["David Ginola", ["ginola"], 30],
  ["Rafael van der Vaart", ["van der vaart"], 27], ["Aaron Lennon", ["lennon"], 29], ["Michael Dawson", ["dawson"], 31],
  ["Jan Vertonghen", ["vertonghen"], 21], ["Toby Alderweireld", ["alderweireld"], 23], ["Mousa Dembele", ["dembele"], 25],
  ["Richarlison", [], 19], ["James Maddison", ["maddison"], 13], ["Yves Bissouma", ["bissouma"], 32],
  ["Cristian Romero", ["romero"], 18], ["Pedro Porro", ["porro"], 33], ["Brennan Johnson", ["johnson"], 28],
]);

add("deep-newcastle", "Name a player who has played for Newcastle United.", [
  ["Alan Shearer", ["shearer"], 8], ["Peter Beardsley", ["beardsley"], 18], ["Kevin Keegan", ["keegan"], 20],
  ["Andy Cole", ["cole"], 16], ["Shay Given", ["given"], 22], ["Nolberto Solano", ["solano"], 24],
  ["Craig Bellamy", ["bellamy"], 26], ["Michael Owen", ["owen"], 14], ["Papiss Cisse", ["cisse"], 28],
  ["Yohan Cabaye", ["cabaye"], 27], ["Fabricio Coloccini", ["coloccini"], 30], ["Jonas Gutierrez", ["gutierrez"], 32],
  ["Callum Wilson", ["wilson"], 15], ["Allan Saint-Maximin", ["saint maximin", "asm"], 17],
  ["Bruno Guimaraes", ["guimaraes"], 12], ["Kieran Trippier", ["trippier"], 13], ["Alexander Isak", ["isak"], 10],
  ["Miguel Almiron", ["almiron"], 19], ["Joelinton", [], 21], ["Sven Botman", ["botman"], 25],
  ["Nick Pope", ["pope"], 23], ["Anthony Gordon", ["gordon"], 16], ["Hatem Ben Arfa", ["ben arfa"], 29],
  ["Obafemi Martins", ["martins"], 31], ["Demba Ba", ["ba"], 20], ["Cheick Tiote", ["tiote"], 33],
]);

add("deep-west-ham", "Name a player who has played for West Ham United.", [
  ["Bobby Moore", ["moore"], 18], ["Paolo Di Canio", ["di canio"], 20], ["Frank Lampard", ["lampard"], 14],
  ["Joe Cole", ["joe cole"], 16], ["Rio Ferdinand", ["ferdinand"], 15], ["Michael Carrick", ["carrick"], 22],
  ["Mark Noble", ["noble"], 12], ["Declan Rice", ["rice"], 10], ["Michail Antonio", ["antonio"], 14],
  ["Jarrod Bowen", ["bowen"], 11], ["Lucas Paqueta", ["paqueta"], 17], ["Kurt Zouma", ["zouma"], 24],
  ["Tomas Soucek", ["soucek"], 19], ["Aaron Cresswell", ["cresswell"], 26], ["Winston Reid", ["reid"], 32],
  ["Andy Carroll", ["carroll"], 23], ["Dimitri Payet", ["payet"], 13], ["Manuel Lanzini", ["lanzini"], 25],
  ["Carlos Tevez", ["tevez"], 12], ["Javier Hernandez", ["chicharito"], 28], ["Scott Parker", ["parker"], 27],
  ["Trevor Brooking", ["brooking"], 30], ["Paulo Futre", ["futre"], 36], ["Freddie Sears", ["sears"], 38],
  ["Craig Dawson", ["dawson"], 29], ["Nayef Aguerd", ["aguerd"], 31], ["Emerson Palmieri", ["emerson"], 33],
]);

add("deep-villa", "Name a player who has played for Aston Villa.", [
  ["Paul McGrath", ["mcgrath"], 22], ["Dwight Yorke", ["yorke"], 16], ["Gareth Barry", ["barry"], 14],
  ["James Milner", ["milner"], 18], ["Gabriel Agbonlahor", ["agbonlahor"], 20], ["Stiliyan Petrov", ["petrov"], 26],
  ["Ashley Young", ["young"], 15], ["John Carew", ["carew"], 28], ["Juan Pablo Angel", ["angel"], 30],
  ["Jack Grealish", ["grealish"], 8], ["Ollie Watkins", ["watkins"], 10], ["Emiliano Martinez", ["martinez", "dibu"], 12],
  ["John McGinn", ["mcginn"], 14], ["Douglas Luiz", ["douglas luiz"], 22], ["Tyrone Mings", ["mings"], 24],
  ["Ezri Konsa", ["konsa"], 25], ["Boubacar Kamara", ["kamara"], 23], ["Leon Bailey", ["bailey"], 21],
  ["Moussa Diaby", ["diaby"], 27], ["Youri Tielemans", ["tielemans"], 19], ["Pau Torres", ["pau"], 26],
  ["Christian Dailly", ["dailly"], 36], ["Darius Vassell", ["vassell"], 32], ["Lee Hendrie", ["hendrie"], 34],
  ["Mark Draper", ["draper"], 38], ["Nigel Spink", ["spink"], 35], ["Dean Smith", ["smith"], 40],
]);

add("deep-leicester", "Name a player who has played for Leicester City.", [
  ["Jamie Vardy", ["vardy"], 8], ["Riyad Mahrez", ["mahrez"], 10], ["N'Golo Kante", ["kante"], 9],
  ["Wes Morgan", ["morgan"], 16], ["Kasper Schmeichel", ["schmeichel"], 12], ["Shinji Okazaki", ["okazaki"], 22],
  ["Christian Fuchs", ["fuchs"], 26], ["Danny Drinkwater", ["drinkwater"], 20], ["Marc Albrighton", ["albrighton"], 18],
  ["Harry Maguire", ["maguire"], 14], ["Wilfred Ndidi", ["ndidi"], 19], ["James Maddison", ["maddison"], 11],
  ["Harvey Barnes", ["barnes"], 17], ["Youri Tielemans", ["tielemans"], 15], ["James Vardy", [], 99],
  ["Andy King", ["king"], 28], ["Robert Huth", ["huth"], 24], ["Leonardo Ulloa", ["ulloa"], 30],
  ["Islam Slimani", ["slimani"], 32], ["Demarai Gray", ["gray"], 27], ["Ben Chilwell", ["chilwell"], 21],
  ["Ricardo Pereira", ["ricardo"], 23], ["Kelechi Iheanacho", ["iheanacho"], 20], ["Patson Daka", ["daka"], 29],
  ["Timothy Castagne", ["castagne"], 31], ["Caglar Soyuncu", ["soyuncu"], 33], ["Jonny Evans", ["evans"], 18],
]);
{
  const q = bank.find((x) => x.id === "deep-leicester");
  if (q) q.answers = q.answers.filter((a) => a.label !== "James Vardy");
}

add("deep-southampton", "Name a player who has played for Southampton.", [
  ["Matt Le Tissier", ["le tissier"], 10], ["Alan Shearer", ["shearer"], 12], ["Theo Walcott", ["walcott"], 16],
  ["Gareth Bale", ["bale"], 14], ["Virgil van Dijk", ["van dijk", "vvd"], 11], ["Sadio Mane", ["mane"], 13],
  ["Adam Lallana", ["lallana"], 15], ["Rickie Lambert", ["lambert"], 18], ["Jay Rodriguez", ["rodriguez"], 24],
  ["James Ward-Prowse", ["ward prowse", "jwp"], 12], ["Nathan Redmond", ["redmond"], 22],
  ["Pierre-Emile Hojbjerg", ["hojbjerg"], 20], ["Dusan Tadic", ["tadic"], 19], ["Maya Yoshida", ["yoshida"], 28],
  ["Fraser Forster", ["forster"], 26], ["Jose Fonte", ["fonte"], 25], ["Oriol Romeu", ["romeu"], 27],
  ["Danny Ings", ["ings"], 17], ["Che Adams", ["adams"], 21], ["Kyle Walker-Peters", ["walker peters"], 23],
  ["Ryan Bertrand", ["bertrand"], 24], ["Morgan Schneiderlin", ["schneiderlin"], 22], ["Calum Chambers", ["chambers"], 30],
  ["Alex Oxlade-Chamberlain", ["oxlade chamberlain", "ox"], 18], ["Wayne Bridge", ["bridge"], 29],
  ["Marian Pahars", ["pahars"], 36], ["Kevin Davies", ["davies"], 34], ["James Beattie", ["beattie"], 32],
]);

add("deep-crystal-palace", "Name a player who has played for Crystal Palace.", [
  ["Wilfried Zaha", ["zaha"], 8], ["Christian Benteke", ["benteke"], 16], ["Yannick Bolasie", ["bolasie"], 22],
  ["Mile Jedinak", ["jedinak"], 24], ["Scott Dann", ["dann"], 26], ["Connor Wickham", ["wickham"], 30],
  ["Eberechi Eze", ["eze"], 10], ["Michael Olise", ["olise"], 14], ["Marc Guehi", ["guehi"], 18],
  ["Joachim Andersen", ["andersen"], 20], ["Jordan Ayew", ["ayew"], 19], ["Jeffrey Schlupp", ["schlupp"], 25],
  ["Luka Milivojevic", ["milivojevic"], 23], ["Andros Townsend", ["townsend"], 21], ["Patrick Vieira", ["vieira"], 28],
  ["Clinton Morrison", ["morrison"], 32], ["Andrew Johnson", ["johnson"], 27], ["Mark Bright", ["bright"], 34],
  ["Ian Wright", ["wright"], 12], ["Chris Armstrong", ["armstrong"], 36], ["John Salako", ["salako"], 33],
  ["Dougie Freedman", ["freedman"], 35], ["Nathaniel Clyne", ["clyne"], 29], ["Joel Ward", ["ward"], 26],
  ["Vicente Guaita", ["guaita"], 24], ["Wayne Hennessey", ["hennessey"], 31], ["Cheick Doucoure", ["doucoure"], 22],
]);

add("deep-fulham", "Name a player who has played for Fulham.", [
  ["Clint Dempsey", ["dempsey"], 14], ["Bobby Zamora", ["zamora"], 20], ["Danny Murphy", ["murphy"], 18],
  ["Brede Hangeland", ["hangeland"], 22], ["Mark Schwarzer", ["schwarzer"], 24], ["Louis Saha", ["saha"], 16],
  ["Aleksandar Mitrovic", ["mitrovic"], 10], ["Tom Cairney", ["cairney"], 19], ["Harry Wilson", ["wilson"], 21],
  ["Andreas Pereira", ["pereira"], 23], ["Tim Ream", ["ream"], 26], ["Antonee Robinson", ["robinson"], 17],
  ["Joao Palhinha", ["palhinha"], 15], ["Bernd Leno", ["leno"], 18], ["Raul Jimenez", ["jimenez"], 20],
  ["Willian", [], 22], ["Steve Finnan", ["finnan"], 28], ["Edwin van der Sar", ["van der sar"], 12],
  ["Luis Boa Morte", ["boa morte"], 27], ["Brian McBride", ["mcbride"], 25], ["Papa Bouba Diop", ["diop"], 29],
  ["Steed Malbranque", ["malbranque"], 30], ["Chris Baird", ["baird"], 34], ["Zoltan Gera", ["gera"], 31],
  ["Scott Parker", ["parker"], 23], ["Dimitar Berbatov", ["berbatov"], 13], ["Bryan Ruiz", ["ruiz"], 32],
]);

add("deep-brighton", "Name a player who has played for Brighton & Hove Albion.", [
  ["Lewis Dunk", ["dunk"], 10], ["Pascal Gross", ["gross"], 12], ["Solly March", ["march"], 16],
  ["Neal Maupay", ["maupay"], 20], ["Leandro Trossard", ["trossard"], 14], ["Yves Bissouma", ["bissouma"], 15],
  ["Moises Caicedo", ["caicedo"], 13], ["Alexis Mac Allister", ["mac allister"], 11],
  ["Kaoru Mitoma", ["mitoma"], 12], ["Evan Ferguson", ["ferguson"], 18], ["Danny Welbeck", ["welbeck"], 17],
  ["Adam Webster", ["webster"], 24], ["Robert Sanchez", ["sanchez"], 22], ["Joao Pedro", ["joao pedro"], 16],
  ["Pervis Estupinan", ["estupinan"], 19], ["Adam Lallana", ["lallana"], 21], ["Pascal Groß", ["gross"], 99],
  ["Glenn Murray", ["murray"], 18], ["Shane Duffy", ["duffy"], 26], ["Dale Stephens", ["stephens"], 28],
  ["Bruno Saltor", ["bruno"], 30], ["Jose Izquierdo", ["izquierdo"], 32], ["Alireza Jahanbakhsh", ["jahanbakhsh"], 34],
  ["Florin Andone", ["andone"], 36], ["Anthony Knockaert", ["knockaert"], 27], ["Mathew Ryan", ["ryan"], 25],
]);
{
  const q = bank.find((x) => x.id === "deep-brighton");
  if (q) q.answers = q.answers.filter((a) => a.label !== "Pascal Groß");
}

add("deep-wolves", "Name a player who has played for Wolverhampton Wanderers.", [
  ["Raul Jimenez", ["jimenez"], 10], ["Adama Traore", ["adama"], 12], ["Ruben Neves", ["neves"], 11],
  ["Joao Moutinho", ["moutinho"], 14], ["Rui Patricio", ["patricio"], 16], ["Diogo Jota", ["jota"], 13],
  ["Pedro Neto", ["neto"], 15], ["Matheus Cunha", ["cunha"], 17], ["Max Kilman", ["kilman"], 20],
  ["Conor Coady", ["coady"], 18], ["Willy Boly", ["boly"], 24], ["Romain Saiss", ["saiss"], 26],
  ["Leander Dendoncker", ["dendoncker"], 28], ["Daniel Podence", ["podence"], 22], ["Hwang Hee-chan", ["hwang"], 19],
  ["Nelson Semedo", ["semedo"], 21], ["Jose Sa", ["sa"], 23], ["Steve Bull", ["bull"], 25],
  ["Robbie Keane", ["keane"], 27], ["Jermaine Pennant", ["pennant"], 32], ["Sylvan Ebanks-Blake", ["ebanks blake"], 30],
  ["Kevin Doyle", ["doyle"], 29], ["Matt Jarvis", ["jarvis"], 33], ["Karl Henry", ["henry"], 34],
  ["Nuno Espirito Santo", ["nuno"], 36], ["Paul Ince", ["ince"], 31], ["Denis Irwin", ["irwin"], 28],
]);

add("deep-leeds", "Name a player who has played for Leeds United.", [
  ["Billy Bremner", ["bremner"], 22], ["Johnny Giles", ["giles"], 26], ["Peter Lorimer", ["lorimer"], 24],
  ["Lucas Radebe", ["radebe"], 20], ["Harry Kewell", ["kewell"], 16], ["Mark Viduka", ["viduka"], 14],
  ["Alan Smith", ["smith"], 18], ["Rio Ferdinand", ["ferdinand"], 12], ["Jonathan Woodgate", ["woodgate"], 25],
  ["Patrick Bamford", ["bamford"], 10], ["Kalvin Phillips", ["phillips"], 11], ["Raphinha", [], 13],
  ["Jack Harrison", ["harrison"], 17], ["Luke Ayling", ["ayling"], 19], ["Liam Cooper", ["cooper"], 21],
  ["Illan Meslier", ["meslier"], 23], ["Crysencio Summerville", ["summerville"], 27], ["Georginio Rutter", ["rutter"], 28],
  ["Wilfried Gnonto", ["gnonto"], 29], ["Jermaine Beckford", ["beckford"], 30], ["Luciano Becchio", ["becchio"], 32],
  ["Robert Snodgrass", ["snodgrass"], 31], ["Jonny Howson", ["howson"], 33], ["Max Gradel", ["gradel"], 34],
  ["Gary McAllister", ["mcallister"], 18], ["Tony Yeboah", ["yeboah"], 27], ["Lee Bowyer", ["bowyer"], 28],
]);

add("deep-nottingham-forest", "Name a player who has played for Nottingham Forest.", [
  ["Stuart Pearce", ["pearce"], 14], ["Trevor Francis", ["francis"], 20], ["John Robertson", ["robertson"], 24],
  ["Peter Shilton", ["shilton"], 16], ["Des Walker", ["walker"], 22], ["Stan Collymore", ["collymore"], 18],
  ["Steve Stone", ["stone"], 30], ["Pierre van Hooijdonk", ["van hooijdonk"], 26], ["Andy Reid", ["reid"], 32],
  ["Brennan Johnson", ["johnson"], 12], ["Morgan Gibbs-White", ["gibbs white"], 10], ["Taiwo Awoniyi", ["awoniyi"], 16],
  ["Chris Wood", ["wood"], 18], ["Murillo", [], 22], ["Neco Williams", ["williams"], 20],
  ["Orel Mangala", ["mangala"], 28], ["Renan Lodi", ["lodi"], 29], ["Willy Boly", ["boly"], 25],
  ["Joe Worrall", ["worrall"], 27], ["Ryan Yates", ["yates"], 24], ["Callum Hudson-Odoi", ["hudson odoi"], 19],
  ["Ibrahim Sangare", ["sangare"], 26], ["Anthony Elanga", ["elanga"], 17], ["Danilo", [], 30],
  ["Nigel Clough", ["clough"], 28], ["Bryan Roy", ["roy"], 34], ["Lars Bohinen", ["bohinen"], 36],
]);

// ---- Big European clubs ----
add("deep-real-madrid", "Name a player who has played for Real Madrid.", [
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Zinedine Zidane", ["zidane"], 12], ["Ronaldo", ["ronaldo nazario", "r9"], 14],
  ["Raul", ["raul gonzalez"], 16], ["Iker Casillas", ["casillas"], 15], ["Sergio Ramos", ["ramos"], 10],
  ["Luka Modric", ["modric"], 11], ["Karim Benzema", ["benzema"], 9], ["Toni Kroos", ["kroos"], 13],
  ["Gareth Bale", ["bale"], 17], ["Kaká", ["kaka"], 20], ["David Beckham", ["beckham"], 18],
  ["Luis Figo", ["figo"], 19], ["Roberto Carlos", ["roberto carlos"], 16], ["Fernando Hierro", ["hierro"], 28],
  ["Vinicius Junior", ["vinicius", "vini jr"], 10], ["Jude Bellingham", ["bellingham"], 12],
  ["Thibaut Courtois", ["courtois"], 14], ["Federico Valverde", ["valverde"], 18], ["Rodrygo", [], 20],
  ["Xabi Alonso", ["alonso"], 22], ["Angel Di Maria", ["di maria"], 21], ["Mesut Ozil", ["ozil"], 24],
  ["Michael Owen", ["owen"], 26], ["Ruud van Nistelrooy", ["van nistelrooy"], 25], ["Claude Makelele", ["makelele"], 27],
]);

add("deep-barcelona", "Name a player who has played for Barcelona.", [
  ["Lionel Messi", ["messi"], 8], ["Xavi", ["xavi hernandez"], 10], ["Andres Iniesta", ["iniesta"], 11],
  ["Ronaldinho", [], 12], ["Johan Cruyff", ["cruyff"], 18], ["Carles Puyol", ["puyol"], 16],
  ["Gerard Pique", ["pique"], 14], ["Sergio Busquets", ["busquets"], 13], ["Neymar", ["neymar jr"], 15],
  ["Luis Suarez", ["suarez"], 12], ["Samuel Eto'o", ["etoo"], 20], ["Rivaldo", [], 22],
  ["Thierry Henry", ["henry"], 17], ["Zlatan Ibrahimovic", ["ibrahimovic", "zlatan"], 19],
  ["Pedri", [], 16], ["Gavi", [], 18], ["Robert Lewandowski", ["lewandowski"], 14],
  ["Frenkie de Jong", ["de jong"], 20], ["Jordi Alba", ["alba"], 21], ["Dani Alves", ["alves"], 15],
  ["Victor Valdes", ["valdes"], 24], ["Marc-Andre ter Stegen", ["ter stegen"], 17],
  ["Cesc Fabregas", ["fabregas"], 23], ["Alexis Sanchez", ["alexis"], 25], ["Yaya Toure", ["yaya"], 26],
]);

add("deep-bayern", "Name a player who has played for Bayern Munich.", [
  ["Thomas Muller", ["muller", "müller"], 10], ["Robert Lewandowski", ["lewandowski"], 9],
  ["Manuel Neuer", ["neuer"], 11], ["Arjen Robben", ["robben"], 12], ["Franck Ribery", ["ribery"], 14],
  ["Bastian Schweinsteiger", ["schweinsteiger"], 16], ["Philipp Lahm", ["lahm"], 13],
  ["Oliver Kahn", ["kahn"], 18], ["Gerd Muller", ["gerd muller"], 20], ["Franz Beckenbauer", ["beckenbauer"], 15],
  ["Lothar Matthaus", ["matthaus"], 22], ["Harry Kane", ["kane"], 8], ["Joshua Kimmich", ["kimmich"], 12],
  ["Jamal Musiala", ["musiala"], 14], ["Alphonso Davies", ["davies"], 16], ["Kingsley Coman", ["coman"], 18],
  ["Serge Gnabry", ["gnabry"], 17], ["Leroy Sane", ["sane"], 15], ["David Alaba", ["alaba"], 19],
  ["Xabi Alonso", ["alonso"], 21], ["Lucio", [], 28], ["Claudio Pizarro", ["pizarro"], 26],
  ["Mario Gomez", ["gomez"], 24], ["Ivica Olic", ["olic"], 32], ["Hasan Salihamidzic", ["salihamidzic"], 34],
]);

add("deep-juventus", "Name a player who has played for Juventus.", [
  ["Alessandro Del Piero", ["del piero"], 10], ["Gianluigi Buffon", ["buffon"], 9],
  ["Pavel Nedved", ["nedved"], 16], ["Zinedine Zidane", ["zidane"], 14], ["Michel Platini", ["platini"], 18],
  ["Andrea Pirlo", ["pirlo"], 12], ["Giorgio Chiellini", ["chiellini"], 13], ["Leonardo Bonucci", ["bonucci"], 15],
  ["Paulo Dybala", ["dybala"], 14], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Carlos Tevez", ["tevez"], 20],
  ["Paul Pogba", ["pogba"], 17], ["Arturo Vidal", ["vidal"], 22], ["Claudio Marchisio", ["marchisio"], 24],
  ["David Trezeguet", ["trezeguet"], 19], ["Alessandro Birindelli", ["birindelli"], 36],
  ["Federico Chiesa", ["chiesa"], 18], ["Dusan Vlahovic", ["vlahovic"], 16], ["Weston McKennie", ["mckennie"], 28],
  ["Adrien Rabiot", ["rabiot"], 23], ["Juan Cuadrado", ["cuadrado"], 21], ["Sami Khedira", ["khedira"], 25],
  ["Lilian Thuram", ["thuram"], 26], ["Edgar Davids", ["davids"], 27], ["Fabio Cannavaro", ["cannavaro"], 20],
]);

add("deep-psg", "Name a player who has played for Paris Saint-Germain.", [
  ["Kylian Mbappe", ["mbappe"], 8], ["Neymar", ["neymar jr"], 9], ["Lionel Messi", ["messi"], 10],
  ["Zlatan Ibrahimovic", ["ibrahimovic", "zlatan"], 12], ["Thiago Silva", ["thiago silva"], 14],
  ["Marco Verratti", ["verratti"], 16], ["Edinson Cavani", ["cavani"], 13], ["Angel Di Maria", ["di maria"], 15],
  ["Marquinhos", [], 14], ["Gianluigi Donnarumma", ["donnarumma"], 18], ["Achraf Hakimi", ["hakimi"], 17],
  ["Ousmane Dembele", ["dembele"], 19], ["Vitinha", [], 24], ["Warren Zaire-Emery", ["zaire emery"], 26],
  ["Ronaldinho", [], 20], ["David Beckham", ["beckham"], 22], ["George Weah", ["weah"], 25],
  ["Pauleta", [], 28], ["Jay-Jay Okocha", ["okocha"], 27], ["Rai", [], 34],
  ["Leonardo", [], 36], ["Laurent Blanc", ["blanc"], 30], ["Claude Makelele", ["makelele"], 29],
  ["Maxwell", [], 32], ["Blaise Matuidi", ["matuidi"], 23], ["Lucas Moura", ["lucas"], 21],
]);

add("deep-inter", "Name a player who has played for Inter Milan.", [
  ["Lautaro Martinez", ["lautaro"], 10], ["Romelu Lukaku", ["lukaku"], 12], ["Samuel Eto'o", ["etoo"], 16],
  ["Wesley Sneijder", ["sneijder"], 14], ["Diego Milito", ["milito"], 18], ["Javier Zanetti", ["zanetti"], 11],
  ["Giuseppe Meazza", ["meazza"], 28], ["Ronaldo", ["ronaldo nazario", "r9"], 13], ["Zlatan Ibrahimovic", ["ibrahimovic"], 15],
  ["Mauro Icardi", ["icardi"], 20], ["Ivan Perisic", ["perisic"], 22], ["Marcelo Brozovic", ["brozovic"], 19],
  ["Nicolo Barella", ["barella"], 12], ["Hakan Calhanoglu", ["calhanoglu"], 14], ["Marcus Thuram", ["thuram"], 17],
  ["Yann Sommer", ["sommer"], 24], ["Francesco Acerbi", ["acerbi"], 26], ["Alessandro Bastoni", ["bastoni"], 16],
  ["Esteban Cambiasso", ["cambiasso"], 25], ["Walter Samuel", ["samuel"], 27], ["Marco Materazzi", ["materazzi"], 23],
  ["Adriano", [], 21], ["Christian Vieri", ["vieri"], 18], ["Hernan Crespo", ["crespo"], 22],
  ["Lothar Matthaus", ["matthaus"], 20], ["Roberto Baggio", ["baggio"], 19], ["Giuseppe Baresi", ["baresi"], 34],
]);

add("deep-ac-milan", "Name a player who has played for AC Milan.", [
  ["Paolo Maldini", ["maldini"], 8], ["Franco Baresi", ["baresi"], 14], ["Andriy Shevchenko", ["shevchenko"], 12],
  ["Kaka", ["kaká"], 10], ["Andrea Pirlo", ["pirlo"], 13], ["Clarence Seedorf", ["seedorf"], 16],
  ["Gennaro Gattuso", ["gattuso"], 18], ["Alessandro Nesta", ["nesta"], 15], ["Filippo Inzaghi", ["inzaghi"], 17],
  ["Marco van Basten", ["van basten"], 11], ["Ruud Gullit", ["gullit"], 19], ["Frank Rijkaard", ["rijkaard"], 22],
  ["Zlatan Ibrahimovic", ["ibrahimovic"], 14], ["Ronaldinho", [], 20], ["Thiago Silva", ["thiago silva"], 21],
  ["Rafael Leao", ["leao"], 12], ["Theo Hernandez", ["theo"], 16], ["Mike Maignan", ["maignan"], 18],
  ["Olivier Giroud", ["giroud"], 17], ["Christian Pulisic", ["pulisic"], 19], ["Sandro Tonali", ["tonali"], 24],
  ["Ricardo Kaka", ["kaka"], 99], ["Dida", [], 28], ["Gennaro Gattusso", [], 99],
  ["Pippo Inzaghi", ["inzaghi"], 99], ["Massimo Ambrosini", ["ambrosini"], 26], ["Gianluca Pagliuca", ["pagliuca"], 32],
]);
{
  const q = bank.find((x) => x.id === "deep-ac-milan");
  if (q) {
    q.answers = q.answers.filter(
      (a) => !/ricardo kaka|gennaro gattusso|pippo inzaghi/i.test(a.label),
    );
  }
}

// ---- Easy deep-pull category prompts ----
add("deep-pl-goalscorer", "Name a player who has scored in the Premier League.", [
  ["Alan Shearer", ["shearer"], 8], ["Harry Kane", ["kane"], 9], ["Wayne Rooney", ["rooney"], 10],
  ["Thierry Henry", ["henry"], 11], ["Mohamed Salah", ["salah"], 10], ["Sergio Aguero", ["aguero"], 12],
  ["Frank Lampard", ["lampard"], 14], ["Steven Gerrard", ["gerrard"], 16], ["Didier Drogba", ["drogba"], 15],
  ["Jamie Vardy", ["vardy"], 13], ["Erling Haaland", ["haaland"], 8], ["Son Heung-min", ["son"], 14],
  ["Raheem Sterling", ["sterling"], 17], ["Sadio Mane", ["mane"], 18], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 12],
  ["Peter Crouch", ["crouch"], 22], ["Jermain Defoe", ["defoe"], 20], ["Robbie Fowler", ["fowler"], 21],
  ["Gareth Barry", ["barry"], 28], ["James Milner", ["milner"], 26], ["Matt Le Tissier", ["le tissier"], 24],
  ["Kevin Phillips", ["phillips"], 27], ["Dion Dublin", ["dublin"], 30], ["Paulo Wanchope", ["wanchope"], 32],
  ["Ole Gunnar Solskjaer", ["solskjaer"], 23], ["Tugay", ["tugay kerimoglu"], 36], ["Juninho Paulista", ["juninho"], 34],
]);

add("deep-pl-goalkeeper", "Name a goalkeeper who has played in the Premier League.", [
  ["David Seaman", ["seaman"], 14], ["Peter Schmeichel", ["schmeichel"], 10], ["Petr Cech", ["cech"], 9],
  ["Edwin van der Sar", ["van der sar"], 12], ["Alisson", ["alisson becker"], 11], ["Ederson", [], 13],
  ["Thibaut Courtois", ["courtois"], 15], ["Hugo Lloris", ["lloris"], 16], ["Joe Hart", ["hart"], 17],
  ["Jordan Pickford", ["pickford"], 14], ["David de Gea", ["de gea"], 12], ["Tim Howard", ["howard"], 20],
  ["Pepe Reina", ["reina"], 22], ["Shay Given", ["given"], 24], ["Brad Friedel", ["friedel"], 26],
  ["Mark Schwarzer", ["schwarzer"], 25], ["Kasper Schmeichel", ["schmeichel"], 18], ["Nick Pope", ["pope"], 21],
  ["Aaron Ramsdale", ["ramsdale"], 23], ["Emiliano Martinez", ["martinez", "dibu"], 15],
  ["Neville Southall", ["southall"], 28], ["Nigel Martyn", ["martyn"], 30], ["Dave Beasant", ["beasant"], 34],
  ["Carlo Cudicini", ["cudicini"], 29], ["Manuel Almunia", ["almunia"], 32], ["Asmir Begovic", ["begovic"], 27],
]);

add("deep-england-cap", "Name a player who has earned a senior England cap.", [
  ["Harry Kane", ["kane"], 8], ["Wayne Rooney", ["rooney"], 9], ["Steven Gerrard", ["gerrard"], 12],
  ["Frank Lampard", ["lampard"], 13], ["David Beckham", ["beckham"], 10], ["John Terry", ["terry"], 16],
  ["Rio Ferdinand", ["ferdinand"], 15], ["Ashley Cole", ["ash cole"], 17], ["Paul Scholes", ["scholes"], 18],
  ["Michael Owen", ["owen"], 14], ["Raheem Sterling", ["sterling"], 11], ["Jude Bellingham", ["bellingham"], 10],
  ["Bukayo Saka", ["saka"], 12], ["Harry Maguire", ["maguire"], 19], ["Jordan Henderson", ["henderson"], 20],
  ["Marcus Rashford", ["rashford"], 13], ["Phil Foden", ["foden"], 14], ["Declan Rice", ["rice"], 15],
  ["Gary Neville", ["neville"], 22], ["Sol Campbell", ["campbell"], 24], ["Emile Heskey", ["heskey"], 26],
  ["Jermain Defoe", ["defoe"], 23], ["Theo Walcott", ["walcott"], 21], ["Stewart Downing", ["downing"], 30],
  ["Kieron Dyer", ["dyer"], 32], ["Darren Anderton", ["anderton"], 28], ["Carlton Cole", ["carlton cole"], 34],
]);

add("deep-world-cup-player", "Name a player who has played at a FIFA World Cup.", [
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9], ["Pele", ["pelé"], 16],
  ["Diego Maradona", ["maradona"], 14], ["Zinedine Zidane", ["zidane"], 12], ["Ronaldo", ["ronaldo nazario", "r9"], 13],
  ["Kylian Mbappe", ["mbappe"], 10], ["Neymar", ["neymar jr"], 15], ["Luka Modric", ["modric"], 14],
  ["Thomas Muller", ["muller"], 16], ["Andres Iniesta", ["iniesta"], 17], ["Xavi", [], 18],
  ["Harry Kane", ["kane"], 12], ["Wayne Rooney", ["rooney"], 19], ["David Beckham", ["beckham"], 18],
  ["Paolo Maldini", ["maldini"], 20], ["Fabio Cannavaro", ["cannavaro"], 22], ["Andrea Pirlo", ["pirlo"], 21],
  ["Gianluigi Buffon", ["buffon"], 15], ["Manuel Neuer", ["neuer"], 17], ["Iker Casillas", ["casillas"], 16],
  ["Tim Cahill", ["cahill"], 28], ["Asamoah Gyan", ["gyan"], 30], ["Park Ji-sung", ["park"], 26],
  ["Clint Dempsey", ["dempsey"], 27], ["Landon Donovan", ["donovan"], 25], ["Robbie Keane", ["keane"], 24],
]);

add("deep-ucl-scorer", "Name a player who has scored in the Champions League.", [
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Lionel Messi", ["messi"], 9], ["Robert Lewandowski", ["lewandowski"], 10],
  ["Karim Benzema", ["benzema"], 12], ["Raul", ["raul gonzalez"], 16], ["Thierry Henry", ["henry"], 14],
  ["Mohamed Salah", ["salah"], 13], ["Erling Haaland", ["haaland"], 11], ["Kylian Mbappe", ["mbappe"], 12],
  ["Thomas Muller", ["muller"], 15], ["Andriy Shevchenko", ["shevchenko"], 20], ["Filippo Inzaghi", ["inzaghi"], 22],
  ["Ruud van Nistelrooy", ["van nistelrooy"], 18], ["Didier Drogba", ["drogba"], 17], ["Steven Gerrard", ["gerrard"], 19],
  ["Wayne Rooney", ["rooney"], 21], ["Gareth Bale", ["bale"], 16], ["Luis Suarez", ["suarez"], 15],
  ["Sergio Aguero", ["aguero"], 23], ["Zlatan Ibrahimovic", ["ibrahimovic"], 14], ["Neymar", ["neymar jr"], 13],
  ["Harry Kane", ["kane"], 14], ["Vinicius Junior", ["vinicius"], 17], ["Rodrygo", [], 24],
  ["Ole Gunnar Solskjaer", ["solskjaer"], 26], ["Hernan Crespo", ["crespo"], 28], ["Roy Makaay", ["makaay"], 30],
]);

add("deep-ballon-nominee-style", "Name a Ballon d'Or winner.", [
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9], ["Luka Modric", ["modric"], 12],
  ["Karim Benzema", ["benzema"], 11], ["Rodri", ["rodrigo hernandez"], 14], ["Zinedine Zidane", ["zidane"], 13],
  ["Ronaldo", ["ronaldo nazario", "r9"], 15], ["Ronaldinho", [], 16], ["Kaka", ["kaká"], 17],
  ["Fabio Cannavaro", ["cannavaro"], 22], ["Andriy Shevchenko", ["shevchenko"], 24], ["Luis Figo", ["figo"], 18],
  ["Rivaldo", [], 26], ["Michael Owen", ["owen"], 20], ["George Weah", ["weah"], 28],
  ["Marco van Basten", ["van basten"], 19], ["Michel Platini", ["platini"], 21], ["Johan Cruyff", ["cruyff"], 23],
  ["Franz Beckenbauer", ["beckenbauer"], 25], ["Gerd Muller", ["gerd muller"], 30], ["Kevin Keegan", ["keegan"], 27],
  ["Stanley Matthews", ["matthews"], 34], ["Alfredo Di Stefano", ["di stefano"], 29], ["Pavel Nedved", ["nedved"], 26],
  ["Andres Iniesta", [], 99], ["Xavi", [], 99],
]);
{
  const q = bank.find((x) => x.id === "deep-ballon-nominee-style");
  if (q) {
    q.id = "deep-ballon-dor";
    q.prompt = "Name a Ballon d'Or winner.";
    q.answers = q.answers.filter((a) => !/iniesta|^xavi$/i.test(a.label));
  }
}

add("deep-fa-cup-finalist-player", "Name a player who has played in an FA Cup final.", [
  ["Wayne Rooney", ["rooney"], 12], ["Didier Drogba", ["drogba"], 10], ["Frank Lampard", ["lampard"], 14],
  ["Steven Gerrard", ["gerrard"], 13], ["Thierry Henry", ["henry"], 15], ["Ashley Cole", ["ash cole"], 16],
  ["John Terry", ["terry"], 18], ["Petr Cech", ["cech"], 20], ["Harry Kane", ["kane"], 17],
  ["Son Heung-min", ["son"], 19], ["Mohamed Salah", ["salah"], 14], ["Virgil van Dijk", ["van dijk"], 16],
  ["Bukayo Saka", ["saka"], 15], ["Mesut Ozil", ["ozil"], 22], ["Aaron Ramsey", ["ramsey"], 21],
  ["Alan Shearer", ["shearer"], 24], ["Ryan Giggs", ["giggs"], 18], ["Paul Scholes", ["scholes"], 20],
  ["Teddy Sheringham", ["sheringham"], 26], ["Michael Owen", ["owen"], 23], ["Robbie Fowler", ["fowler"], 28],
  ["Ian Wright", ["wright"], 22], ["Dennis Bergkamp", ["bergkamp"], 21], ["Patrick Vieira", ["vieira"], 19],
  ["Jack Grealish", ["grealish"], 25], ["Ilkay Gundogan", ["gundogan"], 18], ["Raheem Sterling", ["sterling"], 20],
]);

const out = `import type { Question } from "./types";

/** Deep-pull prompts: easy to answer, scored by how rare the pick is. */
export const DEEP_PULL_QUESTIONS: Question[] = ${JSON.stringify(bank, null, 2)};
`;

writeFileSync("src/data/deepPullQuestions.ts", out);
console.log("Wrote", bank.length, "deep-pull questions,", bank.reduce((n, q) => n + q.answers.length, 0), "answers");
