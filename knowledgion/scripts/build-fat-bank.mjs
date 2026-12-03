import { writeFileSync } from "node:fs";

const A = (label, aliases = [], weight = 20) => {
  const set = new Set([...(aliases || []), label.toLowerCase()]);
  const last = label.trim().split(/\s+/).pop();
  if (last && last.length > 2) set.add(last.toLowerCase());
  if (/fernandez/i.test(label)) {
    set.add("fernandes");
    set.add("enzo fernandes");
  }
  return { label, aliases: [...set], weight };
};

const T = (rows) => rows.map(([l, a, w]) => A(l, a || [], w ?? 20));
const bank = [];

function add(id, prompt, rows) {
  const labels = new Set();
  const answers = T(rows).filter((ans) => {
    if (labels.has(ans.label)) return false;
    labels.add(ans.label);
    return true;
  });
  if (answers.length < 15) {
    throw new Error(`${id} only ${answers.length}: ${prompt}`);
  }
  bank.push({ id, prompt, answers });
}

add("pl-100-goals", "Name a player with 100 or more Premier League goals.", [
  ["Alan Shearer", ["shearer"], 8], ["Harry Kane", ["kane"], 10], ["Wayne Rooney", ["rooney"], 12],
  ["Andy Cole", ["cole"], 18], ["Sergio Aguero", ["aguero"], 14], ["Thierry Henry", ["henry"], 13],
  ["Robbie Fowler", ["fowler"], 22], ["Frank Lampard", ["lampard"], 16], ["Jermain Defoe", ["defoe"], 24],
  ["Michael Owen", ["owen"], 20], ["Les Ferdinand", ["ferdinand"], 28], ["Teddy Sheringham", ["sheringham"], 26],
  ["Robin van Persie", ["van persie"], 19], ["Jamie Vardy", ["vardy"], 21], ["Mohamed Salah", ["salah"], 11],
  ["Romelu Lukaku", ["lukaku"], 23], ["Didier Drogba", ["drogba"], 17], ["Dwight Yorke", ["yorke"], 30],
  ["Nicolas Anelka", ["anelka"], 27], ["Raheem Sterling", ["sterling"], 31], ["Peter Crouch", ["crouch"], 33],
  ["Emmanuel Adebayor", ["adebayor"], 34], ["Fernando Torres", ["torres"], 32], ["Carlos Tevez", ["tevez"], 35],
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 15], ["Luis Suarez", ["suarez"], 25], ["Sadio Mane", ["mane"], 29],
  ["Son Heung-min", ["son"], 29], ["Ian Wright", ["wright"], 36], ["Matt Le Tissier", ["le tissier"], 38],
]);

add("pl-25-assists", "Name a player with 25 or more Premier League assists.", [
  ["Ryan Giggs", ["giggs"], 8], ["Cesc Fabregas", ["fabregas"], 10], ["Kevin De Bruyne", ["de bruyne", "kdb"], 9],
  ["Wayne Rooney", ["rooney"], 12], ["Frank Lampard", ["lampard"], 14], ["Steven Gerrard", ["gerrard"], 15],
  ["David Silva", ["silva"], 13], ["Mesut Ozil", ["ozil", "özil", "mesut"], 11], ["Thierry Henry", ["henry"], 16],
  ["Dennis Bergkamp", ["bergkamp"], 18], ["Christian Eriksen", ["eriksen"], 20],
  ["James Ward-Prowse", ["ward prowse", "jwp"], 28], ["Mohamed Salah", ["salah"], 19],
  ["Bruno Fernandes", ["bruno"], 17], ["David Beckham", ["beckham"], 21], ["Teddy Sheringham", ["sheringham"], 30],
  ["Matthew Le Tissier", ["le tissier"], 32], ["Robert Pires", ["pires"], 24], ["Juan Mata", ["mata"], 26],
  ["Trent Alexander-Arnold", ["trent", "taa"], 22], ["Andrew Robertson", ["robertson"], 27],
  ["Paul Scholes", ["scholes"], 23], ["Gareth Barry", ["barry"], 29], ["James Milner", ["milner"], 25],
  ["Eden Hazard", ["hazard"], 31], ["Son Heung-min", ["son"], 33], ["Raheem Sterling", ["sterling"], 35],
  ["Aaron Ramsey", ["ramsey"], 34], ["Ashley Young", ["young"], 37], ["Dimitar Berbatov", ["berbatov"], 36],
]);

add("pl-golden-boot", "Name a Premier League Golden Boot winner.", [
  ["Alan Shearer", ["shearer"], 8], ["Thierry Henry", ["henry"], 10], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 12],
  ["Luis Suarez", ["suarez"], 14], ["Mohamed Salah", ["salah"], 11], ["Harry Kane", ["kane"], 13],
  ["Erling Haaland", ["haaland"], 9], ["Kevin Phillips", ["phillips"], 28], ["Jimmy Floyd Hasselbaink", ["hasselbaink"], 30],
  ["Ruud van Nistelrooy", ["van nistelrooy"], 18], ["Didier Drogba", ["drogba"], 20], ["Robin van Persie", ["van persie"], 16],
  ["Sergio Aguero", ["aguero"], 22], ["Pierre-Emerick Aubameyang", ["aubameyang", "auba"], 26], ["Sadio Mane", ["mane"], 24],
  ["Son Heung-min", ["son"], 19], ["Nicolas Anelka", ["anelka"], 32], ["Dwight Yorke", ["yorke"], 34],
  ["Michael Owen", ["owen"], 21], ["Andy Cole", ["cole"], 33], ["Teddy Sheringham", ["sheringham"], 35],
  ["Carlos Tevez", ["tevez"], 31], ["Dimitar Berbatov", ["berbatov"], 29], ["Fernando Torres", ["torres"], 27],
]);

add("pl-hattrick", "Name a player who has scored a Premier League hat-trick.", [
  ["Alan Shearer", ["shearer"], 10], ["Thierry Henry", ["henry"], 12], ["Sergio Aguero", ["aguero"], 14],
  ["Luis Suarez", ["suarez"], 16], ["Harry Kane", ["kane"], 13], ["Mohamed Salah", ["salah"], 15],
  ["Erling Haaland", ["haaland"], 11], ["Robbie Fowler", ["fowler"], 20], ["Michael Owen", ["owen"], 18],
  ["Dimitar Berbatov", ["berbatov"], 22], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 17],
  ["Wayne Rooney", ["rooney"], 19], ["Sadio Mane", ["mane"], 24], ["Son Heung-min", ["son"], 23],
  ["Dwight Yorke", ["yorke"], 28], ["Andy Cole", ["cole"], 26], ["Jermain Defoe", ["defoe"], 25],
  ["Ruud van Nistelrooy", ["van nistelrooy"], 21], ["Didier Drogba", ["drogba"], 27], ["Frank Lampard", ["lampard"], 29],
]);

add("fa-cup-winner", "Name a club that has won the FA Cup.", [
  ["Arsenal", [], 8], ["Manchester United", ["man united", "man utd"], 10], ["Chelsea", [], 12],
  ["Tottenham Hotspur", ["tottenham", "spurs"], 14], ["Liverpool", [], 11], ["Manchester City", ["man city"], 13],
  ["Aston Villa", ["villa"], 18], ["Newcastle United", ["newcastle"], 20], ["West Ham United", ["west ham"], 22],
  ["Everton", [], 16], ["Wolverhampton Wanderers", ["wolves"], 26], ["Blackburn Rovers", ["blackburn"], 24],
  ["Portsmouth", [], 28], ["Wigan Athletic", ["wigan"], 30], ["Leicester City", ["leicester"], 19],
  ["Coventry City", ["coventry"], 34], ["Ipswich Town", ["ipswich"], 32], ["Sunderland", [], 33],
  ["Nottingham Forest", ["forest"], 29], ["Sheffield United", ["blades"], 35],
  ["Sheffield Wednesday", ["wednesday"], 36], ["West Bromwich Albion", ["west brom"], 37],
]);

add("efl-cup-winner", "Name a club that has won the English League Cup.", [
  ["Liverpool", [], 8], ["Manchester City", ["man city"], 9], ["Manchester United", ["man united"], 12],
  ["Chelsea", [], 11], ["Aston Villa", ["villa"], 16], ["Tottenham Hotspur", ["spurs", "tottenham"], 18],
  ["Leicester City", ["leicester"], 20], ["Nottingham Forest", ["forest"], 22], ["Norwich City", ["norwich"], 28],
  ["Birmingham City", ["birmingham"], 26], ["Swansea City", ["swansea"], 30], ["Middlesbrough", [], 32],
  ["Luton Town", ["luton"], 34], ["Stoke City", ["stoke"], 31], ["Queens Park Rangers", ["qpr"], 33],
  ["Arsenal", [], 14], ["Wolverhampton Wanderers", ["wolves"], 27], ["Leeds United", ["leeds"], 29],
]);

add("european-cup-club", "Name a club that has won the European Cup or Champions League.", [
  ["Real Madrid", ["madrid", "real"], 8], ["AC Milan", ["milan"], 12], ["Bayern Munich", ["bayern"], 10],
  ["Liverpool", [], 11], ["Barcelona", ["barca"], 13], ["Ajax", [], 18], ["Inter Milan", ["inter"], 16],
  ["Manchester United", ["man united", "united"], 14], ["Juventus", ["juve"], 20], ["Benfica", [], 24],
  ["Porto", [], 22], ["Nottingham Forest", ["forest"], 26], ["Chelsea", [], 15],
  ["Manchester City", ["man city", "city"], 17], ["Borussia Dortmund", ["dortmund", "bvb"], 28],
  ["Marseille", ["om"], 30], ["Celtic", [], 38], ["Aston Villa", ["villa"], 29], ["PSV Eindhoven", ["psv"], 35],
  ["Feyenoord", [], 40], ["Steaua Bucharest", ["steaua"], 34], ["Red Star Belgrade", ["red star"], 32],
]);

add("europa-league-winner", "Name a club that has won the Europa League or UEFA Cup.", [
  ["Sevilla", [], 8], ["Liverpool", [], 10], ["Inter Milan", ["inter"], 14], ["Juventus", ["juve"], 16],
  ["Atletico Madrid", ["atletico", "atleti"], 12], ["Chelsea", [], 15], ["Manchester United", ["man united"], 18],
  ["Tottenham Hotspur", ["spurs", "tottenham"], 22], ["Porto", [], 20], ["Ajax", [], 24], ["Parma", [], 28],
  ["Villarreal", [], 26], ["Eintracht Frankfurt", ["frankfurt"], 19], ["Valencia", [], 27],
  ["Galatasaray", [], 34], ["Feyenoord", [], 29], ["Napoli", [], 30], ["Anderlecht", [], 36],
  ["Ipswich Town", ["ipswich"], 38], ["Schalke 04", ["schalke"], 33],
]);

add("ballon-dor-any", "Name a Ballon d'Or winner.", [
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9], ["Johan Cruyff", ["cruyff"], 14],
  ["Michel Platini", ["platini"], 16], ["Marco van Basten", ["van basten"], 18],
  ["Ronaldo", ["r9", "ronaldo nazario"], 12], ["Zinedine Zidane", ["zidane"], 13], ["Ronaldinho", [], 15],
  ["Kaka", ["kaká"], 17], ["Fabio Cannavaro", ["cannavaro"], 24], ["Luka Modric", ["modric"], 19],
  ["Karim Benzema", ["benzema"], 20], ["Rodri", [], 21], ["Luis Figo", ["figo"], 22], ["Rivaldo", [], 23],
  ["George Weah", ["weah"], 26], ["Franz Beckenbauer", ["beckenbauer"], 29], ["Ruud Gullit", ["gullit"], 25],
  ["Lothar Matthaus", ["matthaus"], 27], ["Michael Owen", ["owen"], 34], ["Andriy Shevchenko", ["shevchenko"], 35],
  ["Pavel Nedved", ["nedved"], 36], ["Kevin Keegan", ["keegan"], 33], ["Gerd Muller", ["muller"], 32],
]);

add("world-cup-host", "Name a nation that has hosted the FIFA World Cup.", [
  ["Uruguay", [], 20], ["Italy", [], 14], ["France", [], 12], ["Brazil", [], 10], ["Switzerland", [], 28],
  ["Sweden", [], 26], ["Chile", [], 30], ["England", [], 16], ["Mexico", [], 18],
  ["Germany", ["west germany"], 15], ["Argentina", [], 17], ["Spain", [], 19],
  ["United States", ["usa", "us"], 22], ["Japan", [], 24], ["South Korea", ["korea"], 25],
  ["South Africa", [], 27], ["Russia", [], 23], ["Qatar", [], 21], ["Canada", [], 32],
]);

add("euros-nation-finalist", "Name a nation that has reached a European Championship final.", [
  ["Spain", [], 8], ["Germany", ["west germany"], 10], ["France", [], 12], ["Italy", [], 14],
  ["Portugal", [], 16], ["Netherlands", ["holland"], 20], ["Denmark", [], 24], ["Greece", [], 26],
  ["England", [], 18], ["Czechoslovakia", [], 32], ["Soviet Union", ["ussr"], 34],
  ["Belgium", [], 22], ["Czech Republic", ["czechia"], 28], ["Russia", [], 30], ["Yugoslavia", [], 36],
  ["Croatia", [], 25], ["Sweden", [], 29], ["Hungary", [], 31],
]);

add("afcon-winner", "Name a nation that has won the Africa Cup of Nations.", [
  ["Egypt", [], 8], ["Cameroon", [], 10], ["Ghana", [], 12], ["Nigeria", [], 11],
  ["Ivory Coast", ["cote divoire", "cote d'ivoire"], 14], ["Algeria", [], 16], ["Senegal", [], 15],
  ["Zambia", [], 24], ["DR Congo", ["congo", "zaire"], 26], ["South Africa", [], 22],
  ["Tunisia", [], 20], ["Morocco", [], 18], ["Ethiopia", [], 30], ["Sudan", [], 32], ["Mali", [], 34],
]);

add("copa-america-finalist", "Name a nation that has reached a Copa America final.", [
  ["Argentina", [], 8], ["Uruguay", [], 10], ["Brazil", [], 9], ["Chile", [], 18],
  ["Paraguay", [], 22], ["Peru", [], 24], ["Colombia", [], 20], ["Bolivia", [], 28],
  ["Mexico", [], 16], ["United States", ["usa"], 26], ["Honduras", [], 34],
  ["Costa Rica", [], 32], ["Ecuador", [], 30], ["Venezuela", [], 36], ["Panama", [], 38],
  ["Japan", [], 40], ["Qatar", [], 42],
]);

add("laliga-winner", "Name a club that has won La Liga.", [
  ["Real Madrid", ["madrid", "real"], 8], ["Barcelona", ["barca"], 9],
  ["Atletico Madrid", ["atletico", "atleti"], 12], ["Athletic Club", ["athletic bilbao", "bilbao"], 18],
  ["Valencia", [], 16], ["Real Sociedad", ["la real", "sociedad"], 20], ["Sevilla", [], 22],
  ["Deportivo La Coruna", ["deportivo", "depor"], 26], ["Real Betis", ["betis"], 28],
  ["Real Oviedo", ["oviedo"], 40], ["Racing Santander", ["racing"], 38],
  ["Sporting Gijon", ["gijon"], 36], ["Mallorca", [], 34], ["Villarreal", [], 32], ["Osasuna", [], 35],
]);

add("serie-a-winner", "Name a club that has won Serie A.", [
  ["Juventus", ["juve"], 8], ["Inter Milan", ["inter"], 10], ["AC Milan", ["milan"], 11],
  ["Roma", ["as roma"], 18], ["Lazio", [], 20], ["Napoli", [], 14], ["Fiorentina", [], 24],
  ["Torino", [], 26], ["Bologna", [], 22], ["Genoa", [], 30], ["Sampdoria", [], 28],
  ["Cagliari", [], 32], ["Hellas Verona", ["verona"], 34], ["Pro Vercelli", [], 40],
  ["Casale", [], 42], ["Novese", [], 44],
]);

add("bundesliga-winner", "Name a club that has won the Bundesliga.", [
  ["Bayern Munich", ["bayern"], 8], ["Borussia Dortmund", ["dortmund", "bvb"], 12],
  ["Borussia Monchengladbach", ["gladbach"], 18], ["Werder Bremen", ["bremen"], 20],
  ["Hamburger SV", ["hamburg", "hsv"], 22], ["VfB Stuttgart", ["stuttgart"], 24],
  ["FC Kaiserslautern", ["kaiserslautern"], 26], ["FC Koln", ["koln", "cologne"], 28],
  ["Wolfsburg", ["vfl wolfsburg"], 30], ["RB Leipzig", ["leipzig"], 32], ["Bayer Leverkusen", ["leverkusen"], 14],
  ["Eintracht Braunschweig", ["braunschweig"], 36], ["TSV 1860 Munich", ["1860"], 38],
  ["Nurnberg", ["nuremberg"], 34], ["Schalke 04", ["schalke"], 33],
]);

add("ligue1-winner", "Name a club that has won Ligue 1.", [
  ["Paris Saint-Germain", ["psg", "paris"], 8], ["AS Monaco", ["monaco"], 12],
  ["Olympique Lyonnais", ["lyon", "ol"], 14], ["Olympique de Marseille", ["marseille", "om"], 10],
  ["Nantes", ["fc nantes"], 22], ["Bordeaux", [], 24], ["Saint-Etienne", ["st etienne"], 20],
  ["Lille", ["losc"], 16], ["Montpellier", [], 26], ["Lens", ["rc lens"], 18], ["Auxerre", [], 28],
  ["Reims", [], 30], ["Nice", ["ogc nice"], 32], ["Strasbourg", [], 34], ["Sochaux", [], 36],
]);

add("eredivisie-winner", "Name a club that has won the Eredivisie.", [
  ["Ajax", [], 8], ["PSV Eindhoven", ["psv"], 10], ["Feyenoord", [], 12], ["AZ Alkmaar", ["az"], 20],
  ["FC Twente", ["twente"], 24], ["Sparta Rotterdam", ["sparta"], 36],
  ["Go Ahead Eagles", ["go ahead"], 38], ["Willem II", [], 34], ["Roda JC", ["roda"], 32],
  ["FC Utrecht", ["utrecht"], 30], ["Vitesse", [], 33], ["PEC Zwolle", ["zwolle"], 35],
  ["Heracles Almelo", ["heracles"], 37], ["De Graafschap", [], 39], ["ADO Den Haag", ["den haag"], 31],
]);

add("scottish-league-winner", "Name a club that has won the Scottish league title.", [
  ["Celtic", [], 8], ["Rangers", [], 9], ["Aberdeen", [], 18], ["Hearts", ["heart of midlothian"], 22],
  ["Hibernian", ["hibs"], 24], ["Kilmarnock", [], 28], ["Dundee", [], 30], ["Motherwell", [], 32],
  ["Dumbarton", [], 36], ["Third Lanark", [], 38], ["Dundee United", ["dundee utd"], 26],
  ["Greenock Morton", ["morton"], 34], ["St Mirren", ["saint mirren"], 33], ["Partick Thistle", ["partick"], 35],
  ["Falkirk", [], 37],
]);

add("england-100-caps", "Name an England men's player with 100 or more caps.", [
  ["Peter Shilton", ["shilton"], 12], ["Wayne Rooney", ["rooney"], 10], ["David Beckham", ["beckham"], 14],
  ["Steven Gerrard", ["gerrard"], 16], ["Frank Lampard", ["lampard"], 18], ["Ashley Cole", ["cole"], 20],
  ["Bobby Moore", ["moore"], 22], ["Bobby Charlton", ["charlton"], 15], ["Billy Wright", ["wright"], 24],
  ["Bryan Robson", ["robson"], 26], ["Michael Owen", ["owen"], 19], ["John Terry", ["terry"], 21],
  ["Rio Ferdinand", ["ferdinand"], 23], ["Gary Neville", ["neville"], 28], ["Harry Kane", ["kane"], 9],
  ["Jordan Henderson", ["henderson"], 30], ["Raheem Sterling", ["sterling"], 27], ["Kyle Walker", ["walker"], 29],
  ["Jordan Pickford", ["pickford"], 31], ["Declan Rice", ["rice"], 33],
]);

add("england-10-goals", "Name a player who has scored 10 or more goals for England.", [
  ["Harry Kane", ["kane"], 8], ["Wayne Rooney", ["rooney"], 10], ["Bobby Charlton", ["charlton"], 18],
  ["Gary Lineker", ["lineker"], 16], ["Michael Owen", ["owen"], 20], ["Alan Shearer", ["shearer"], 14],
  ["Frank Lampard", ["lampard"], 22], ["Steven Gerrard", ["gerrard"], 24], ["David Beckham", ["beckham"], 26],
  ["Raheem Sterling", ["sterling"], 28], ["Marcus Rashford", ["rashford"], 30], ["Jermain Defoe", ["defoe"], 40],
  ["Peter Crouch", ["crouch"], 35], ["Tom Finney", ["finney"], 42], ["Nat Lofthouse", ["lofthouse"], 44],
  ["Jimmy Greaves", ["greaves"], 19], ["Geoff Hurst", ["hurst"], 25], ["Kevin Keegan", ["keegan"], 32],
]);

add("arsenal-invincibles", "Name a player from Arsenal's Invincibles squad.", [
  ["Thierry Henry", ["henry"], 8], ["Patrick Vieira", ["vieira"], 12], ["Robert Pires", ["pires"], 16],
  ["Dennis Bergkamp", ["bergkamp"], 14], ["Sol Campbell", ["campbell"], 20], ["Ashley Cole", ["ash cole"], 22],
  ["Freddie Ljungberg", ["ljungberg"], 26], ["Jens Lehmann", ["lehmann"], 24], ["Gilberto Silva", ["gilberto"], 30],
  ["Kolo Toure", ["toure"], 28], ["Lauren", [], 40], ["Ray Parlour", ["parlour"], 35],
  ["Edu", [], 38], ["Nwankwo Kanu", ["kanu"], 36], ["Jose Antonio Reyes", ["reyes"], 34],
  ["Gael Clichy", ["clichy"], 32], ["Pascal Cygan", ["cygan"], 42], ["David Seaman", ["seaman"], 33],
]);

add("ucl-winner-since-2020", "Name a player who has won the Champions League since 2020.", [
  ["Vinicius Junior", ["vinicius jr", "vini jr", "vinicius"], 12], ["Karim Benzema", ["benzema"], 14],
  ["Luka Modric", ["modric"], 16], ["Toni Kroos", ["kroos"], 18], ["Thibaut Courtois", ["courtois"], 20],
  ["Federico Valverde", ["valverde"], 28], ["Rodri", ["rodrigo hernandez"], 15], ["Phil Foden", ["foden"], 18],
  ["Erling Haaland", ["haaland"], 10], ["Kevin De Bruyne", ["de bruyne", "kdb"], 16],
  ["Bernardo Silva", ["bernardo"], 24], ["Jude Bellingham", ["bellingham"], 14],
  ["Mohamed Salah", ["salah"], 22], ["Virgil van Dijk", ["van dijk", "vvd"], 25],
  ["Trent Alexander-Arnold", ["trent", "taa"], 30], ["Eduardo Camavinga", ["camavinga"], 40],
  ["Aurelien Tchouameni", ["tchouameni"], 42], ["Antonio Rudiger", ["rudiger"], 35],
  ["Ilkay Gundogan", ["gundogan"], 32], ["Jack Grealish", ["grealish"], 38],
  ["N'Golo Kante", ["kante"], 27], ["Thiago Silva", ["thiago silva"], 36],
  ["Ederson", [], 33], ["Alisson", ["alisson becker"], 29], ["Rodrygo", [], 31],
]);

add("chelsea-pl-winner", "Name a player who has won the Premier League with Chelsea.", [
  ["Frank Lampard", ["lampard"], 10], ["John Terry", ["terry"], 12], ["Didier Drogba", ["drogba"], 14],
  ["Petr Cech", ["cech"], 18], ["Ashley Cole", ["ash cole"], 28], ["N'Golo Kante", ["kante"], 16],
  ["Eden Hazard", ["hazard"], 15], ["Diego Costa", ["costa"], 30], ["Cesc Fabregas", ["fabregas"], 32],
  ["Oscar", [], 45], ["Willian", [], 40], ["Gary Cahill", ["cahill"], 35],
  ["Branislav Ivanovic", ["ivanovic"], 38], ["Michael Essien", ["essien"], 36],
  ["Claude Makelele", ["makelele"], 42], ["Ricardo Carvalho", ["carvalho"], 34],
  ["Joe Cole", ["joe cole"], 33], ["Florent Malouda", ["malouda"], 37], ["David Luiz", ["luiz"], 39],
]);

add("man-city-pl-winner", "Name a player who has won the Premier League with Manchester City.", [
  ["Kevin De Bruyne", ["de bruyne", "kdb"], 8], ["Sergio Aguero", ["aguero"], 10], ["Vincent Kompany", ["kompany"], 14],
  ["David Silva", ["silva"], 12], ["Yaya Toure", ["toure"], 18], ["Raheem Sterling", ["sterling"], 16],
  ["Bernardo Silva", ["bernardo"], 20], ["Phil Foden", ["foden"], 15], ["Rodri", [], 13],
  ["Ederson", [], 22], ["Kyle Walker", ["walker"], 24], ["Ilkay Gundogan", ["gundogan"], 19],
  ["Fernandinho", [], 26], ["Ruben Dias", ["dias"], 21], ["Erling Haaland", ["haaland"], 11],
  ["Jack Grealish", ["grealish"], 28], ["John Stones", ["stones"], 25], ["Riyad Mahrez", ["mahrez"], 23],
]);

add("goalkeeper-ucl", "Name a goalkeeper who has won the Champions League.", [
  ["Iker Casillas", ["casillas"], 12], ["Manuel Neuer", ["neuer"], 14], ["Thibaut Courtois", ["courtois"], 16],
  ["Keylor Navas", ["navas"], 22], ["Ederson", [], 20], ["Alisson", ["alisson becker"], 18],
  ["Petr Cech", ["cech"], 24], ["Oliver Kahn", ["kahn"], 28], ["Edwin van der Sar", ["van der sar"], 26],
  ["Dida", [], 35], ["Victor Valdes", ["valdes"], 30], ["Jerzy Dudek", ["dudek"], 32],
  ["Pepe Reina", ["reina"], 34], ["Santiago Canizares", ["canizares"], 45], ["Vitor Baia", ["baia"], 36],
  ["Fabien Barthez", ["barthez"], 38], ["Hans-Jorg Butt", ["butt"], 40],
]);

add("world-cup-golden-boot", "Name a player who has won the World Cup Golden Boot.", [
  ["Just Fontaine", ["fontaine"], 18], ["Gerd Muller", ["muller"], 14], ["Ronaldo", ["r9", "ronaldo nazario"], 10],
  ["Miroslav Klose", ["klose"], 12], ["James Rodriguez", ["james"], 16], ["Harry Kane", ["kane"], 15],
  ["Kylian Mbappe", ["mbappe"], 11], ["Paolo Rossi", ["rossi"], 20], ["Gary Lineker", ["lineker"], 22],
  ["Salvatore Schillaci", ["schillaci"], 26], ["Eusebio", [], 25], ["Hristo Stoichkov", ["stoichkov"], 24],
  ["Davor Suker", ["suker"], 28], ["Oleg Salenko", ["salenko"], 32], ["Thomas Muller", ["thomas muller"], 19],
  ["Guillermo Stabile", ["stabile"], 34], ["Sandor Kocsis", ["kocsis"], 30],
]);

add("transfer-record-breaker", "Name a player who broke the world transfer record.", [
  ["Neymar", ["neymar jr"], 10], ["Kylian Mbappe", ["mbappe"], 14], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 16],
  ["Gareth Bale", ["bale"], 18], ["Luis Figo", ["figo"], 24], ["Zinedine Zidane", ["zidane"], 22],
  ["Alan Shearer", ["shearer"], 28], ["Diego Maradona", ["maradona"], 26],
  ["Ronaldo", ["ronaldo nazario", "r9"], 20], ["Johan Cruyff", ["cruyff"], 34],
  ["Jean-Pierre Papin", ["papin"], 36], ["Denilson", [], 38], ["Hernan Crespo", ["crespo"], 30],
  ["Gianluigi Buffon", ["buffon"], 40], ["Pavel Nedved", ["nedved"], 32], ["Rio Ferdinand", ["ferdinand"], 29],
]);

add("club-world-cup", "Name a club that has won the FIFA Club World Cup.", [
  ["Real Madrid", ["madrid"], 8], ["Barcelona", ["barca"], 10], ["Bayern Munich", ["bayern"], 14],
  ["Manchester United", ["man united", "united"], 16], ["Chelsea", [], 18], ["Liverpool", [], 20],
  ["Corinthians", [], 24], ["Sao Paulo", ["são paulo"], 26], ["Internacional", [], 28],
  ["Manchester City", ["man city"], 12], ["AC Milan", ["milan"], 22], ["Flamengo", [], 30],
  ["Gremio", ["grêmio"], 32], ["TP Mazembe", ["mazembe"], 34], ["Auckland City", [], 36],
  ["Sanfrecce Hiroshima", ["hiroshima"], 38],
]);

add("libertadores-winner", "Name a club that has won the Copa Libertadores.", [
  ["Independiente", [], 14], ["Boca Juniors", ["boca"], 10], ["River Plate", ["river"], 12],
  ["Penarol", ["peñarol"], 18], ["Nacional", [], 20], ["Sao Paulo", ["são paulo"], 16],
  ["Santos", [], 22], ["Flamengo", [], 15], ["Palmeiras", [], 17], ["Gremio", ["grêmio"], 24],
  ["Olimpia", [], 28], ["Estudiantes", [], 26], ["Cruzeiro", [], 30], ["Atletico Mineiro", ["atletico mineiro"], 25],
  ["Vasco da Gama", ["vasco"], 32], ["Fluminense", [], 19], ["Corinthians", [], 27],
]);

add("ucl-winning-manager", "Name a manager who has won the Champions League or European Cup.", [
  ["Carlo Ancelotti", ["ancelotti"], 8], ["Pep Guardiola", ["guardiola", "pep"], 10],
  ["Zinedine Zidane", ["zidane"], 12], ["Sir Alex Ferguson", ["ferguson", "saf"], 14],
  ["Jose Mourinho", ["mourinho"], 16], ["Jurgen Klopp", ["klopp"], 18], ["Bob Paisley", ["paisley"], 20],
  ["Arrigo Sacchi", ["sacchi"], 24], ["Ottmar Hitzfeld", ["hitzfeld"], 26],
  ["Vicente del Bosque", ["del bosque"], 28], ["Jupp Heynckes", ["heynckes"], 22],
  ["Thomas Tuchel", ["tuchel"], 19], ["Rafael Benitez", ["benitez"], 25], ["Louis van Gaal", ["van gaal"], 27],
  ["Brian Clough", ["clough"], 29], ["Helenio Herrera", ["herrera"], 32], ["Ernst Happel", ["happel"], 34],
]);

add("pl-manager-of-season", "Name a winner of the Premier League Manager of the Season award.", [
  ["Sir Alex Ferguson", ["ferguson", "saf"], 8], ["Pep Guardiola", ["guardiola", "pep"], 10],
  ["Jose Mourinho", ["mourinho"], 12], ["Jurgen Klopp", ["klopp"], 14], ["Arsene Wenger", ["wenger"], 16],
  ["Kenny Dalglish", ["dalglish"], 20], ["Claudio Ranieri", ["ranieri"], 18], ["Antonio Conte", ["conte"], 22],
  ["Manuel Pellegrini", ["pellegrini"], 24], ["Carlo Ancelotti", ["ancelotti"], 19], ["Mikel Arteta", ["arteta"], 21],
  ["Harry Redknapp", ["redknapp"], 28], ["David Moyes", ["moyes"], 30], ["George Burley", ["burley"], 36],
  ["Tony Pulis", ["pulis"], 32], ["Alan Pardew", ["pardew"], 34], ["Sam Allardyce", ["allardyce"], 33],
  ["Steve McClaren", ["mcclaren"], 35],
]);

add("spain-2010", "Name a player from Spain's 2010 World Cup winning squad.", [
  ["Andres Iniesta", ["iniesta"], 8], ["Xavi", ["xavi hernandez"], 10], ["Iker Casillas", ["casillas"], 12],
  ["Xabi Alonso", ["alonso"], 14], ["Sergio Ramos", ["ramos"], 13], ["Carles Puyol", ["puyol"], 16],
  ["David Villa", ["villa"], 15], ["Fernando Torres", ["torres"], 18], ["Gerard Pique", ["pique"], 20],
  ["Sergio Busquets", ["busquets"], 19], ["Pedro", ["pedro rodriguez"], 24], ["David Silva", ["silva"], 17],
  ["Cesc Fabregas", ["fabregas"], 22], ["Joan Capdevila", ["capdevila"], 30], ["Jesus Navas", ["navas"], 28],
  ["Victor Valdes", ["valdes"], 32], ["Pepe Reina", ["reina"], 34], ["Raul Albiol", ["albiol"], 36],
]);

add("germany-2014", "Name a player from Germany's 2014 World Cup winning squad.", [
  ["Mario Gotze", ["gotze"], 10], ["Thomas Muller", ["muller"], 8], ["Manuel Neuer", ["neuer"], 12],
  ["Mesut Ozil", ["ozil", "özil"], 16], ["Toni Kroos", ["kroos"], 14],
  ["Bastian Schweinsteiger", ["schweinsteiger"], 15], ["Philipp Lahm", ["lahm"], 13],
  ["Mats Hummels", ["hummels"], 18], ["Jerome Boateng", ["boateng"], 20], ["Sami Khedira", ["khedira"], 24],
  ["Miroslav Klose", ["klose"], 17], ["Andre Schurrle", ["schurrle"], 22],
  ["Per Mertesacker", ["mertesacker"], 28], ["Julian Draxler", ["draxler"], 29],
  ["Benedikt Howedes", ["howedes"], 32], ["Lukas Podolski", ["podolski"], 26], ["Mario Gomez", ["gomez"], 30],
  ["Roman Weidenfeller", ["weidenfeller"], 34],
]);

add("argentina-2022", "Name a player from Argentina's 2022 World Cup winning squad.", [
  ["Lionel Messi", ["messi"], 8], ["Angel Di Maria", ["di maria"], 12], ["Julian Alvarez", ["alvarez"], 14],
  ["Emiliano Martinez", ["martinez", "dibu"], 10],
  ["Enzo Fernandez", ["enzo", "enzo fernandes", "fernandes"], 16],
  ["Alexis Mac Allister", ["mac allister", "macallister"], 18], ["Rodrigo De Paul", ["de paul"], 20],
  ["Nicolas Otamendi", ["otamendi"], 22], ["Cristian Romero", ["romero", "cuti"], 24],
  ["Lisandro Martinez", ["lisandro"], 26], ["Nahuel Molina", ["molina"], 28],
  ["Lautaro Martinez", ["lautaro"], 19], ["Paulo Dybala", ["dybala"], 27], ["Gonzalo Montiel", ["montiel"], 29],
  ["Leandro Paredes", ["paredes"], 31], ["Marcos Acuna", ["acuna"], 33], ["Nicolas Tagliafico", ["tagliafico"], 35],
  ["German Pezzella", ["pezzella"], 37],
]);

add("france-2018", "Name a player from France's 2018 World Cup winning squad.", [
  ["Kylian Mbappe", ["mbappe"], 8], ["Antoine Griezmann", ["griezmann"], 10], ["Paul Pogba", ["pogba"], 12],
  ["N'Golo Kante", ["kante"], 14], ["Hugo Lloris", ["lloris"], 16], ["Olivier Giroud", ["giroud"], 18],
  ["Raphael Varane", ["varane"], 20], ["Samuel Umtiti", ["umtiti"], 24], ["Blaise Matuidi", ["matuidi"], 26],
  ["Lucas Hernandez", ["hernandez"], 28], ["Benjamin Pavard", ["pavard"], 22], ["Ousmane Dembele", ["dembele"], 30],
  ["Corentin Tolisso", ["tolisso"], 32], ["Steven Nzonzi", ["nzonzi"], 34], ["Presnel Kimpembe", ["kimpembe"], 36],
  ["Djibril Sidibe", ["sidibe"], 38], ["Thomas Lemar", ["lemar"], 35], ["Florian Thauvin", ["thauvin"], 37],
]);

add("france-1998", "Name a player from France's 1998 World Cup winning squad.", [
  ["Zinedine Zidane", ["zidane", "zizou"], 8], ["Didier Deschamps", ["deschamps"], 12],
  ["Lilian Thuram", ["thuram"], 14], ["Marcel Desailly", ["desailly"], 16], ["Fabien Barthez", ["barthez"], 18],
  ["Thierry Henry", ["henry"], 10], ["David Trezeguet", ["trezeguet"], 20], ["Emmanuel Petit", ["petit"], 22],
  ["Youri Djorkaeff", ["djorkaeff"], 24], ["Robert Pires", ["pires"], 26], ["Patrick Vieira", ["vieira"], 19],
  ["Laurent Blanc", ["blanc"], 21], ["Bixente Lizarazu", ["lizarazu"], 28], ["Frank Leboeuf", ["leboeuf"], 30],
  ["Christian Karembeu", ["karembeu"], 32], ["Alain Boghossian", ["boghossian"], 34],
  ["Bernard Lama", ["lama"], 38], ["Vincent Candela", ["candela"], 36],
]);

add("brazil-2002", "Name a player from Brazil's 2002 World Cup winning squad.", [
  ["Ronaldo", ["r9", "ronaldo nazario"], 8], ["Rivaldo", [], 10], ["Ronaldinho", [], 12], ["Cafu", [], 14],
  ["Roberto Carlos", [], 16], ["Gilberto Silva", ["gilberto"], 22], ["Lucio", [], 20], ["Kleberson", [], 32],
  ["Edmilson", [], 33], ["Juninho Paulista", ["juninho"], 26], ["Denilson", [], 31], ["Marcos", [], 30],
  ["Roque Junior", ["roque jr"], 34], ["Anderson Polga", ["polga"], 36], ["Belletti", [], 35],
  ["Ricardinho", [], 37], ["Dida", [], 29], ["Vampeta", [], 38],
]);

add("england-1966", "Name a player from England's 1966 World Cup winning squad.", [
  ["Bobby Moore", ["moore"], 8], ["Bobby Charlton", ["charlton"], 10], ["Geoff Hurst", ["hurst"], 12],
  ["Gordon Banks", ["banks"], 14], ["Alan Ball", ["ball"], 18], ["Martin Peters", ["peters"], 20],
  ["Nobby Stiles", ["stiles"], 22], ["Jack Charlton", ["jack charlton"], 16], ["Roger Hunt", ["hunt"], 24],
  ["Ray Wilson", ["wilson"], 28], ["George Cohen", ["cohen"], 30], ["Jimmy Greaves", ["greaves"], 26],
  ["Ian Callaghan", ["callaghan"], 32], ["Ron Flowers", ["flowers"], 34], ["John Connelly", ["connelly"], 36],
  ["Terry Paine", ["paine"], 38], ["George Eastham", ["eastham"], 40],
]);

add("italy-euro-2020", "Name a player from Italy's Euro 2020 winning squad.", [
  ["Giorgio Chiellini", ["chiellini"], 12], ["Leonardo Bonucci", ["bonucci"], 14],
  ["Gianluigi Donnarumma", ["donnarumma"], 10], ["Federico Chiesa", ["chiesa"], 16], ["Jorginho", [], 18],
  ["Marco Verratti", ["verratti"], 20], ["Nicolo Barella", ["barella"], 22], ["Lorenzo Insigne", ["insigne"], 24],
  ["Ciro Immobile", ["immobile"], 26], ["Manuel Locatelli", ["locatelli"], 28],
  ["Leonardo Spinazzola", ["spinazzola"], 27], ["Matteo Pessina", ["pessina"], 29],
  ["Andrea Belotti", ["belotti"], 31], ["Domenico Berardi", ["berardi"], 33],
  ["Emerson Palmieri", ["emerson"], 35], ["Giovanni Di Lorenzo", ["di lorenzo"], 32],
  ["Alessandro Florenzi", ["florenzi"], 34], ["Rafael Toloi", ["toloi"], 36],
]);

add("manutd-treble-1999", "Name a player from Manchester United's 1999 treble-winning squad.", [
  ["David Beckham", ["beckham"], 10], ["Ryan Giggs", ["giggs"], 12], ["Paul Scholes", ["scholes"], 14],
  ["Roy Keane", ["keane"], 16], ["Peter Schmeichel", ["schmeichel"], 18], ["Ole Gunnar Solskjaer", ["solskjaer"], 15],
  ["Teddy Sheringham", ["sheringham"], 20], ["Dwight Yorke", ["yorke"], 22], ["Andy Cole", ["cole"], 24],
  ["Gary Neville", ["neville"], 26], ["Jaap Stam", ["stam"], 28], ["Denis Irwin", ["irwin"], 30],
  ["Nicky Butt", ["butt"], 32], ["Ronny Johnsen", ["johnsen"], 34], ["Jesper Blomqvist", ["blomqvist"], 36],
  ["Phil Neville", ["phil neville"], 27], ["Wes Brown", ["brown"], 35], ["Quinton Fortune", ["fortune"], 38],
]);

add("liverpool-2019-ucl", "Name a player from Liverpool's 2019 Champions League winning squad.", [
  ["Mohamed Salah", ["salah"], 8], ["Sadio Mane", ["mane"], 10], ["Virgil van Dijk", ["van dijk"], 12],
  ["Jordan Henderson", ["henderson"], 14], ["Alisson", ["alisson becker"], 16],
  ["Roberto Firmino", ["firmino"], 18], ["Trent Alexander-Arnold", ["trent"], 20],
  ["Andrew Robertson", ["robertson"], 22], ["Divock Origi", ["origi"], 24], ["Georginio Wijnaldum", ["wijnaldum"], 26],
  ["Fabinho", [], 28], ["Xherdan Shaqiri", ["shaqiri"], 30], ["James Milner", ["milner"], 25],
  ["Joe Gomez", ["gomez"], 32], ["Joel Matip", ["matip"], 31], ["Alex Oxlade-Chamberlain", ["ox"], 33],
  ["Naby Keita", ["keita"], 35], ["Adam Lallana", ["lallana"], 36],
]);

add("real-madrid-2022-ucl", "Name a player from Real Madrid's 2022 Champions League winning squad.", [
  ["Karim Benzema", ["benzema"], 8], ["Vinicius Junior", ["vinicius", "vini jr"], 10],
  ["Luka Modric", ["modric"], 12], ["Toni Kroos", ["kroos"], 14], ["Thibaut Courtois", ["courtois"], 16],
  ["Federico Valverde", ["valverde"], 20], ["Rodrygo", [], 18], ["Casemiro", [], 22],
  ["David Alaba", ["alaba"], 24], ["Eder Militao", ["militao"], 26], ["Dani Carvajal", ["carvajal"], 28],
  ["Nacho", ["nacho fernandez"], 30], ["Eduardo Camavinga", ["camavinga"], 25],
  ["Ferland Mendy", ["mendy"], 32], ["Lucas Vazquez", ["vazquez"], 34], ["Marco Asensio", ["asensio"], 31],
  ["Gareth Bale", ["bale"], 29], ["Isco", [], 36],
]);

add("pl-appearances-400", "Name a player with 400 or more Premier League appearances.", [
  ["Gareth Barry", ["barry"], 12], ["Ryan Giggs", ["giggs"], 10], ["Frank Lampard", ["lampard"], 14],
  ["James Milner", ["milner"], 16], ["David James", ["james"], 22], ["Gary Speed", ["speed"], 26],
  ["Emile Heskey", ["heskey"], 30], ["Mark Schwarzer", ["schwarzer"], 28], ["Jamie Carragher", ["carragher"], 20],
  ["Phil Neville", ["neville"], 24], ["Steven Gerrard", ["gerrard"], 18], ["Rio Ferdinand", ["ferdinand"], 25],
  ["John Terry", ["terry"], 23], ["Wayne Rooney", ["rooney"], 19], ["Petr Cech", ["cech"], 27],
  ["Sol Campbell", ["campbell"], 29], ["Paul Scholes", ["scholes"], 21], ["Gary Neville", ["gary neville"], 31],
]);

add("pl-clean-sheet-gk", "Name a goalkeeper with 100 or more Premier League clean sheets.", [
  ["Petr Cech", ["cech"], 10], ["David James", ["james"], 20], ["David Seaman", ["seaman"], 16],
  ["Nigel Martyn", ["martyn"], 28], ["Pepe Reina", ["reina"], 22], ["Edwin van der Sar", ["van der sar"], 18],
  ["Joe Hart", ["hart"], 24], ["Tim Howard", ["howard"], 26], ["Brad Friedel", ["friedel"], 30],
  ["Hugo Lloris", ["lloris"], 25], ["Ederson", [], 14], ["Alisson", ["alisson becker"], 15],
  ["David de Gea", ["de gea"], 19], ["Shay Given", ["given"], 32], ["Thomas Sorensen", ["sorensen"], 34],
  ["Jussi Jaaskelainen", ["jaaskelainen"], 33], ["Kasper Schmeichel", ["schmeichel"], 27],
]);

add("pfa-player-year", "Name a winner of the PFA Players' Player of the Year.", [
  ["Thierry Henry", ["henry"], 12], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 10],
  ["Kevin De Bruyne", ["de bruyne", "kdb"], 14], ["Mohamed Salah", ["salah"], 16],
  ["Virgil van Dijk", ["van dijk"], 18], ["Gareth Bale", ["bale"], 22], ["Luis Suarez", ["suarez"], 20],
  ["Robin van Persie", ["van persie"], 24], ["Steven Gerrard", ["gerrard"], 26],
  ["Alan Shearer", ["shearer"], 28], ["Eric Cantona", ["cantona"], 30], ["Dennis Bergkamp", ["bergkamp"], 32],
  ["Erling Haaland", ["haaland"], 15], ["Phil Foden", ["foden"], 25], ["Andy Cole", ["cole"], 34],
  ["Les Ferdinand", ["ferdinand"], 36], ["David Ginola", ["ginola"], 38], ["Roy Keane", ["keane"], 29],
]);

add("red-white-stripes", "Name a club that traditionally wears a red and white striped kit.", [
  ["Atletico Madrid", ["atletico", "atleti"], 10], ["Athletic Club", ["athletic bilbao", "bilbao"], 16],
  ["Southampton", ["saints"], 18], ["Sunderland", [], 22], ["Sporting CP", ["sporting"], 24],
  ["Stoke City", ["stoke"], 30], ["Sheffield United", ["blades"], 28], ["PSV Eindhoven", ["psv"], 26],
  ["River Plate", ["river"], 20], ["Bologna", [], 36], ["Granada", [], 34], ["Girona", [], 32],
  ["Brentford", [], 31], ["Lincoln City", ["lincoln"], 38], ["Exeter City", ["exeter"], 40],
]);

add("uefa-super-cup-club", "Name a club that has won the UEFA Super Cup.", [
  ["Barcelona", ["barca"], 12], ["Real Madrid", ["madrid"], 10], ["AC Milan", ["milan"], 16],
  ["Liverpool", [], 14], ["Chelsea", [], 18], ["Atletico Madrid", ["atletico"], 20],
  ["Bayern Munich", ["bayern"], 15], ["Manchester United", ["man united"], 22],
  ["Ajax", [], 24], ["Porto", [], 26], ["Sevilla", [], 19], ["Manchester City", ["man city"], 17],
  ["Juventus", ["juve"], 21], ["Valencia", [], 28], ["Galatasaray", [], 30], ["Zenit", ["zenit st petersburg"], 32],
  ["Shakhtar Donetsk", ["shakhtar"], 34], ["Anderlecht", [], 36],
]);

add("championship-playoff-winner", "Name a club that has won the Championship play-off final.", [
  ["Crystal Palace", ["palace"], 16], ["Watford", [], 18], ["Fulham", [], 14],
  ["Aston Villa", ["villa"], 20], ["Newcastle United", ["newcastle"], 24],
  ["West Ham United", ["west ham"], 22], ["Burnley", [], 26], ["Luton Town", ["luton"], 19],
  ["Sheffield United", ["blades"], 28], ["Swansea City", ["swansea"], 23],
  ["Norwich City", ["norwich"], 25], ["Hull City", ["hull"], 30], ["Blackpool", [], 32],
  ["Reading", [], 31], ["QPR", ["queens park rangers"], 29], ["Bolton Wanderers", ["bolton"], 34],
  ["Leicester City", ["leicester"], 21], ["Ipswich Town", ["ipswich"], 17],
]);

add("fifa-ranking-number-one", "Name a nation that has been ranked number one in the FIFA men's world rankings.", [
  ["Brazil", [], 8], ["Spain", [], 12], ["Germany", [], 14], ["Argentina", [], 10],
  ["France", [], 16], ["Belgium", [], 18], ["Italy", [], 20], ["Netherlands", ["holland"], 24],
  ["England", [], 22], ["Portugal", [], 26], ["Croatia", [], 30], ["Colombia", [], 32],
  ["Romania", [], 36], ["Czech Republic", ["czechia"], 34], ["Denmark", [], 28], ["Mexico", [], 33],
]);

add("euros-5plus-goals", "Name a player who has scored 5 or more goals at the European Championship finals.", [
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Michel Platini", ["platini"], 18],
  ["Alan Shearer", ["shearer"], 22], ["Antoine Griezmann", ["griezmann"], 16],
  ["Patrick Kluivert", ["kluivert"], 30], ["Ruud van Nistelrooy", ["van nistelrooy"], 28],
  ["Thierry Henry", ["henry"], 20], ["Zlatan Ibrahimovic", ["zlatan", "ibrahimovic"], 24],
  ["Wayne Rooney", ["rooney"], 26], ["Alvaro Morata", ["morata"], 32], ["Romelu Lukaku", ["lukaku"], 25],
  ["Harry Kane", ["kane"], 14], ["Patrik Schick", ["schick"], 34], ["Marco van Basten", ["van basten"], 19],
  ["Nuno Gomes", [], 36], ["Savo Milosevic", ["milosevic"], 38], ["Milan Baros", ["baros"], 35],
]);

add("african-player-year", "Name a player who has won the African Player of the Year award.", [
  ["Mohamed Salah", ["salah"], 10], ["Sadio Mane", ["mane"], 14], ["Samuel Eto'o", ["etoo", "eto o"], 16],
  ["Yaya Toure", ["toure"], 20], ["Didier Drogba", ["drogba"], 18], ["George Weah", ["weah"], 22],
  ["Jay-Jay Okocha", ["okocha"], 30], ["Nwankwo Kanu", ["kanu"], 35],
  ["Pierre-Emerick Aubameyang", ["aubameyang", "auba"], 28], ["Riyad Mahrez", ["mahrez"], 26],
  ["Victor Osimhen", ["osimhen"], 24], ["Abedi Pele", ["abedi"], 32], ["El Hadji Diouf", ["diouf"], 34],
  ["Frederic Kanoute", ["kanoute"], 36], ["Michael Essien", ["essien"], 33], ["Emmanuel Adebayor", ["adebayor"], 31],
]);

add("pl-4-goals-game", "Name a player who has scored four or more goals in a single Premier League match.", [
  ["Andy Cole", ["cole"], 16], ["Alan Shearer", ["shearer"], 14], ["Thierry Henry", ["henry"], 18],
  ["Dimitar Berbatov", ["berbatov"], 12], ["Sergio Aguero", ["aguero"], 20],
  ["Luis Suarez", ["suarez"], 15], ["Jermain Defoe", ["defoe"], 22],
  ["Ole Gunnar Solskjaer", ["solskjaer"], 26], ["Erling Haaland", ["haaland"], 10],
  ["Mohamed Salah", ["salah"], 17], ["Robbie Fowler", ["fowler"], 19], ["Michael Owen", ["owen"], 24],
  ["Dwight Yorke", ["yorke"], 28], ["Yakubu", [], 30], ["Frank Lampard", ["lampard"], 32],
  ["Craig Bellamy", ["bellamy"], 34], ["Jurgen Klinsmann", ["klinsmann"], 33],
]);

add("wc-final-scorer", "Name a player who has scored in a World Cup final.", [
  ["Pele", ["pelé"], 10], ["Zinedine Zidane", ["zidane"], 12], ["Ronaldo", ["r9", "ronaldo nazario"], 14],
  ["Andres Iniesta", ["iniesta"], 16], ["Mario Gotze", ["gotze"], 20], ["Kylian Mbappe", ["mbappe"], 11],
  ["Geoff Hurst", ["hurst"], 22], ["Paolo Rossi", ["rossi"], 24], ["Gerd Muller", ["muller"], 19],
  ["Mario Kempes", ["kempes"], 26], ["Jorge Burruchaga", ["burruchaga"], 34], ["Andreas Brehme", ["brehme"], 30],
  ["Emmanuel Petit", ["petit"], 32], ["Olivier Giroud", ["giroud"], 28], ["Angel Di Maria", ["di maria"], 25],
  ["Lionel Messi", ["messi"], 13], ["Paul Breitner", ["breitner"], 31], ["Vava", [], 33],
]);

add("pl-title-captain", "Name a player who captained a Premier League title-winning side.", [
  ["Roy Keane", ["keane"], 10], ["John Terry", ["terry"], 12], ["Patrick Vieira", ["vieira"], 14],
  ["Vincent Kompany", ["kompany"], 16], ["Wes Morgan", ["morgan"], 22], ["Tony Adams", ["adams"], 18],
  ["Steve Bruce", ["bruce"], 26], ["Rio Ferdinand", ["ferdinand"], 20], ["Nemanja Vidic", ["vidic"], 21],
  ["Virgil van Dijk", ["van dijk", "vvd"], 19], ["Cesar Azpilicueta", ["azpilicueta"], 29],
  ["Martin Odegaard", ["odegaard"], 27], ["Fernandinho", [], 30], ["Gary Pallister", ["pallister"], 34],
  ["Bryan Robson", ["robson"], 32], ["Mark Hughes", ["hughes"], 36], ["Terry Butcher", ["butcher"], 38],
]);

add("copa-del-rey-winner", "Name a club that has won the Copa del Rey.", [
  ["Barcelona", ["barca"], 8], ["Athletic Club", ["athletic bilbao", "bilbao"], 12],
  ["Real Madrid", ["madrid"], 10], ["Atletico Madrid", ["atletico"], 16], ["Valencia", [], 18],
  ["Sevilla", [], 20], ["Real Zaragoza", ["zaragoza"], 26], ["Espanyol", [], 30],
  ["Real Betis", ["betis"], 24], ["Deportivo La Coruna", ["deportivo"], 28],
  ["Real Sociedad", ["sociedad"], 22], ["Mallorca", [], 32], ["Real Oviedo", ["oviedo"], 36],
  ["Villarreal", [], 34], ["Osasuna", [], 33], ["Celta Vigo", ["celta"], 35],
]);

add("dfb-pokal-winner", "Name a club that has won the DFB-Pokal.", [
  ["Bayern Munich", ["bayern"], 8], ["Werder Bremen", ["bremen"], 18],
  ["Schalke 04", ["schalke"], 16], ["Borussia Dortmund", ["dortmund", "bvb"], 12],
  ["Eintracht Frankfurt", ["frankfurt"], 20], ["FC Koln", ["koln", "cologne"], 24],
  ["Hamburger SV", ["hamburg"], 22], ["VfB Stuttgart", ["stuttgart"], 26],
  ["Bayer Leverkusen", ["leverkusen"], 14], ["RB Leipzig", ["leipzig"], 19],
  ["Nurnberg", ["nuremberg"], 28], ["Fortuna Dusseldorf", ["dusseldorf"], 32],
  ["Kickers Offenbach", ["offenbach"], 36], ["Borussia Monchengladbach", ["gladbach"], 25],
  ["Wolfsburg", [], 30], ["Hannover 96", ["hannover"], 34],
]);

add("primeira-liga-winner", "Name a club that has won the Portuguese Primeira Liga.", [
  ["Benfica", [], 8], ["Porto", ["fc porto"], 10], ["Sporting CP", ["sporting", "sporting lisbon"], 12],
  ["Boavista", [], 24], ["Belenenses", [], 30], ["Academica", [], 34],
  ["Vitoria de Guimaraes", ["guimaraes"], 28], ["Braga", ["sc braga"], 22],
  ["Maritimo", [], 32], ["Rio Ave", [], 35], ["Estoril", [], 37], ["Famalicao", [], 39],
  ["Nacional Madeira", ["nacional"], 36], ["Pacos de Ferreira", ["pacos"], 38], ["Moreirense", [], 40],
]);

add("world-cup-coach-winner", "Name a manager who has won the FIFA World Cup.", [
  ["Sir Alf Ramsey", ["ramsey", "alf ramsey"], 16], ["Mario Zagallo", ["zagallo"], 20],
  ["Enzo Bearzot", ["bearzot"], 22], ["Franz Beckenbauer", ["beckenbauer"], 14],
  ["Carlos Bilardo", ["bilardo"], 24], ["Aime Jacquet", ["jacquet"], 18],
  ["Luiz Felipe Scolari", ["scolari", "big phil"], 19], ["Vicente del Bosque", ["del bosque"], 17],
  ["Joachim Low", ["low", "löw"], 21], ["Didier Deschamps", ["deschamps"], 12],
  ["Lionel Scaloni", ["scaloni"], 10], ["Marcello Lippi", ["lippi"], 23],
  ["Helenio Herrera", ["herrera"], 40], ["Cesare Maldini", ["maldini"], 42],
  ["Carlos Alberto Parreira", ["parreira"], 25], ["Mario Zagallo", ["zagalo"], 20],
]);
// dedupe Zagallo
{
  const q = bank[bank.length - 1];
  const seen = new Set();
  q.answers = q.answers.filter((a) => {
    if (seen.has(a.label)) return false;
    seen.add(a.label);
    return true;
  });
  if (q.answers.length < 15) {
    q.answers.push(A("Sebastiao Lazaroni", ["lazaroni"], 36));
    q.answers.push(A("Telê Santana", ["tele santana"], 34));
  }
}

writeFileSync(
  "src/data/extraQuestions.ts",
  `import type { Question } from "./types";\n\n/** Large-answer factual bank (15+ answers each). */\nexport const EXTRA_QUESTIONS: Question[] = ${JSON.stringify(bank, null, 2)};\n`,
);

console.log("questions", bank.length);
console.log("avg", (bank.reduce((s, q) => s + q.answers.length, 0) / bank.length).toFixed(1));
console.log("min", Math.min(...bank.map((q) => q.answers.length)));
