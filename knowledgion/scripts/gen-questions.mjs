import { writeFileSync } from "node:fs";

const A = (label, aliases = [], weight = 20) => ({
  label,
  ...(aliases.length ? { aliases } : {}),
  weight,
});

/** @type {Array<{id:string,prompt:string,answers:ReturnType<typeof A>[]}>} */
const bank = [];
const seen = new Set();

function add(id, prompt, answers) {
  if (seen.has(id)) throw new Error(`duplicate id ${id}`);
  seen.add(id);
  bank.push({ id, prompt, answers });
}

function fromTuples(rows) {
  return rows.map(([label, aliases, weight]) => A(label, aliases || [], weight ?? 20));
}

// ——— Premier League ———
add("pl-golden-boot-winner", "Name a Premier League Golden Boot winner.", fromTuples([
  ["Alan Shearer", ["shearer"], 8], ["Thierry Henry", ["henry"], 10], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 12],
  ["Luis Suarez", ["suarez"], 14], ["Mohamed Salah", ["salah"], 11], ["Harry Kane", ["kane"], 13],
  ["Erling Haaland", ["haaland"], 9], ["Kevin Phillips", ["phillips"], 28], ["Jimmy Floyd Hasselbaink", ["hasselbaink"], 30],
  ["Ruud van Nistelrooy", ["van nistelrooy", "rvn"], 18], ["Didier Drogba", ["drogba"], 20], ["Robin van Persie", ["van persie"], 16],
  ["Sergio Aguero", ["aguero"], 22], ["Pierre-Emerick Aubameyang", ["aubameyang", "auba"], 26], ["Sadio Mane", ["mane"], 24],
  ["Son Heung-min", ["son", "heung min son"], 19], ["Nicolas Anelka", ["anelka"], 32], ["Dwight Yorke", ["yorke"], 34],
  ["Michael Owen", ["owen"], 21], ["Andy Cole", ["cole"], 33], ["Teddy Sheringham", ["sheringham"], 35],
  ["Carlos Tevez", ["tevez"], 31], ["Dimitar Berbatov", ["berbatov"], 29], ["Fernando Torres", ["torres"], 27],
  ["Chris Sutton", ["sutton"], 38], ["Dion Dublin", ["dublin"], 40], ["Andrew Cole", ["andy cole"], 36],
]));

add("pl-title-winning-manager", "Name a manager who has won the Premier League.", fromTuples([
  ["Sir Alex Ferguson", ["ferguson", "saf", "fergie"], 8], ["Pep Guardiola", ["guardiola", "pep"], 10],
  ["Jose Mourinho", ["mourinho"], 12], ["Jurgen Klopp", ["klopp"], 14], ["Carlo Ancelotti", ["ancelotti"], 18],
  ["Antonio Conte", ["conte"], 20], ["Claudio Ranieri", ["ranieri"], 22], ["Manuel Pellegrini", ["pellegrini"], 26],
  ["Roberto Mancini", ["mancini"], 24], ["Arsene Wenger", ["wenger"], 16], ["Kenny Dalglish", ["dalglish"], 28],
  ["Mikel Arteta", ["arteta"], 15],
]));

add("pl-champion-club", "Name a club that has won the Premier League.", fromTuples([
  ["Manchester United", ["man united", "united"], 8], ["Manchester City", ["man city", "city"], 9],
  ["Chelsea", [], 12], ["Arsenal", [], 11], ["Liverpool", [], 13], ["Blackburn Rovers", ["blackburn"], 20],
  ["Leicester City", ["leicester"], 16],
]));

add("pl-100-goals", "Name a player with 100 or more Premier League goals.", fromTuples([
  ["Alan Shearer", ["shearer"], 8], ["Harry Kane", ["kane"], 10], ["Wayne Rooney", ["rooney"], 12],
  ["Andy Cole", ["cole"], 18], ["Sergio Aguero", ["aguero"], 14], ["Thierry Henry", ["henry"], 13],
  ["Robbie Fowler", ["fowler"], 22], ["Frank Lampard", ["lampard"], 16], ["Jermain Defoe", ["defoe"], 24],
  ["Michael Owen", ["owen"], 20], ["Les Ferdinand", ["ferdinand"], 28], ["Teddy Sheringham", ["sheringham"], 26],
  ["Robin van Persie", ["van persie"], 19], ["Jamie Vardy", ["vardy"], 21], ["Mohamed Salah", ["salah"], 11],
  ["Romelu Lukaku", ["lukaku"], 23], ["Didier Drogba", ["drogba"], 17], ["Dwight Yorke", ["yorke"], 30],
  ["Nicolas Anelka", ["anelka"], 27], ["Raheem Sterling", ["sterling"], 31], ["Peter Crouch", ["crouch"], 33],
  ["Emmanuel Adebayor", ["adebayor"], 34], ["Fernando Torres", ["torres"], 32], ["Carlos Tevez", ["tevez"], 35],
  ["Ole Gunnar Solskjaer", ["solskjaer"], 36], ["Matt Le Tissier", ["le tissier"], 38],
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 15], ["Luis Suarez", ["suarez"], 25], ["Sadio Mane", ["mane"], 29],
  ["Son Heung-min", ["son"], 29], ["Steven Gerrard", ["gerrard"], 37], ["Ian Wright", ["wright"], 39],
]));

add("pl-25-assists", "Name a player with 25 or more Premier League assists.", fromTuples([
  ["Ryan Giggs", ["giggs"], 8], ["Cesc Fabregas", ["fabregas"], 10], ["Kevin De Bruyne", ["de bruyne", "kdb"], 9],
  ["Wayne Rooney", ["rooney"], 12], ["Frank Lampard", ["lampard"], 14], ["Steven Gerrard", ["gerrard"], 15],
  ["David Silva", ["silva"], 13], ["Mesut Ozil", ["ozil", "özil", "mesut"], 11], ["Thierry Henry", ["henry"], 16],
  ["Dennis Bergkamp", ["bergkamp"], 18], ["Christian Eriksen", ["eriksen"], 20],
  ["James Ward-Prowse", ["ward prowse", "jwp"], 28], ["Mohamed Salah", ["salah"], 19],
  ["Bruno Fernandes", ["bruno"], 17], ["David Beckham", ["beckham"], 21], ["Teddy Sheringham", ["sheringham"], 30],
  ["Matthew Le Tissier", ["le tissier", "matt le tissier"], 32], ["Robert Pires", ["pires"], 24],
  ["Juan Mata", ["mata"], 26], ["Trent Alexander-Arnold", ["trent", "taa"], 22],
  ["Andrew Robertson", ["robertson"], 27], ["Paul Scholes", ["scholes"], 23], ["Gareth Barry", ["barry"], 29],
  ["James Milner", ["milner"], 25], ["Eden Hazard", ["hazard"], 31], ["Son Heung-min", ["son"], 33],
  ["Raheem Sterling", ["sterling"], 35], ["Aaron Ramsey", ["ramsey"], 34], ["Dimitar Berbatov", ["berbatov"], 36],
  ["Ashley Young", ["young"], 37], ["Stewart Downing", ["downing"], 38],
]));

add("pl-hattrick", "Name a player who has scored a Premier League hat-trick.", fromTuples([
  ["Alan Shearer", ["shearer"], 10], ["Thierry Henry", ["henry"], 12], ["Sergio Aguero", ["aguero"], 14],
  ["Luis Suarez", ["suarez"], 16], ["Harry Kane", ["kane"], 13], ["Mohamed Salah", ["salah"], 15],
  ["Erling Haaland", ["haaland"], 11], ["Robbie Fowler", ["fowler"], 20], ["Michael Owen", ["owen"], 18],
  ["Dimitar Berbatov", ["berbatov"], 22], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 17],
  ["Wayne Rooney", ["rooney"], 19], ["Sadio Mane", ["mane"], 24], ["Son Heung-min", ["son"], 23],
  ["Dwight Yorke", ["yorke"], 28], ["Andy Cole", ["cole"], 26], ["Jermain Defoe", ["defoe"], 25],
  ["Ruud van Nistelrooy", ["van nistelrooy"], 21], ["Didier Drogba", ["drogba"], 27],
]));

add("pl-title-captain", "Name a player who captained a Premier League title-winning side.", fromTuples([
  ["Roy Keane", ["keane"], 10], ["John Terry", ["terry"], 12], ["Patrick Vieira", ["vieira"], 14],
  ["Vincent Kompany", ["kompany"], 16], ["Wes Morgan", ["morgan"], 22], ["Tony Adams", ["adams"], 18],
  ["Steve Bruce", ["bruce"], 26], ["Rio Ferdinand", ["ferdinand"], 20], ["Nemanja Vidic", ["vidic"], 21],
  ["Virgil van Dijk", ["van dijk", "vvd"], 19], ["Cesar Azpilicueta", ["azpilicueta"], 29],
  ["Martin Odegaard", ["odegaard"], 27], ["Fernandinho", [], 30], ["Gary Pallister", ["pallister"], 34],
]));

add("pl-relegated-champion", "Name a club that won the Premier League then was later relegated.", fromTuples([
  ["Blackburn Rovers", ["blackburn"], 12], ["Leicester City", ["leicester"], 10],
  ["Manchester City", ["man city"], 20], ["Chelsea", [], 28],
]));

add("fa-cup-winner", "Name a club that has won the FA Cup.", fromTuples([
  ["Arsenal", [], 8], ["Manchester United", ["man united", "man utd"], 10], ["Chelsea", [], 12],
  ["Tottenham Hotspur", ["tottenham", "spurs"], 14], ["Liverpool", [], 11], ["Manchester City", ["man city"], 13],
  ["Aston Villa", ["villa"], 18], ["Newcastle United", ["newcastle"], 20], ["West Ham United", ["west ham"], 22],
  ["Everton", [], 16], ["Wolverhampton Wanderers", ["wolves"], 26], ["Blackburn Rovers", ["blackburn"], 24],
  ["Portsmouth", [], 28], ["Wigan Athletic", ["wigan"], 30], ["Leicester City", ["leicester"], 19],
  ["Coventry City", ["coventry"], 34], ["Ipswich Town", ["ipswich"], 32], ["Sunderland", [], 33],
  ["Nottingham Forest", ["forest"], 29], ["Sheffield United", ["blades"], 35],
  ["Sheffield Wednesday", ["wednesday"], 36], ["West Bromwich Albion", ["west brom", "wba"], 37],
  ["Crystal Palace", ["palace"], 38], ["Cardiff City", ["cardiff"], 40], ["Barnsley", [], 42],
]));

add("efl-cup-winner", "Name a club that has won the English League Cup.", fromTuples([
  ["Liverpool", [], 8], ["Manchester City", ["man city"], 9], ["Manchester United", ["man united"], 12],
  ["Chelsea", [], 11], ["Aston Villa", ["villa"], 16], ["Tottenham Hotspur", ["spurs", "tottenham"], 18],
  ["Leicester City", ["leicester"], 20], ["Nottingham Forest", ["forest"], 22], ["Norwich City", ["norwich"], 28],
  ["Birmingham City", ["birmingham"], 26], ["Swansea City", ["swansea"], 30], ["Middlesbrough", [], 32],
  ["Luton Town", ["luton"], 34], ["Stoke City", ["stoke"], 31], ["Queens Park Rangers", ["qpr"], 33],
  ["Sheffield Wednesday", ["wednesday"], 35], ["Oxford United", ["oxford"], 38],
]));

add("england-100-caps", "Name an England men's player with 100 or more caps.", fromTuples([
  ["Peter Shilton", ["shilton"], 12], ["Wayne Rooney", ["rooney"], 10], ["David Beckham", ["beckham"], 14],
  ["Steven Gerrard", ["gerrard"], 16], ["Frank Lampard", ["lampard"], 18], ["Ashley Cole", ["cole"], 20],
  ["Bobby Moore", ["moore"], 22], ["Bobby Charlton", ["charlton"], 15], ["Billy Wright", ["wright"], 24],
  ["Bryan Robson", ["robson"], 26], ["Michael Owen", ["owen"], 19], ["John Terry", ["terry"], 21],
  ["Rio Ferdinand", ["ferdinand"], 23], ["Gary Neville", ["neville"], 28], ["Harry Kane", ["kane"], 9],
  ["Jordan Henderson", ["henderson"], 30], ["Raheem Sterling", ["sterling"], 27], ["Kyle Walker", ["walker"], 29],
  ["Jordan Pickford", ["pickford"], 31], ["Declan Rice", ["rice"], 33], ["Gareth Southgate", ["southgate"], 34],
]));

add("england-10-goals", "Name a player who has scored 10 or more goals for England.", fromTuples([
  ["Harry Kane", ["kane"], 8], ["Wayne Rooney", ["rooney"], 10], ["Bobby Charlton", ["charlton"], 18],
  ["Gary Lineker", ["lineker"], 16], ["Michael Owen", ["owen"], 20], ["Alan Shearer", ["shearer"], 14],
  ["Frank Lampard", ["lampard"], 22], ["Steven Gerrard", ["gerrard"], 24], ["David Beckham", ["beckham"], 26],
  ["Raheem Sterling", ["sterling"], 28], ["Marcus Rashford", ["rashford"], 30], ["Jermain Defoe", ["defoe"], 40],
  ["Peter Crouch", ["crouch"], 35], ["Tom Finney", ["finney"], 42], ["Nat Lofthouse", ["lofthouse"], 44],
]));

add("england-1966", "Name a player from England's 1966 World Cup winning squad.", fromTuples([
  ["Bobby Moore", ["moore"], 8], ["Bobby Charlton", ["charlton"], 10], ["Geoff Hurst", ["hurst"], 12],
  ["Gordon Banks", ["banks"], 14], ["Alan Ball", ["ball"], 18], ["Martin Peters", ["peters"], 20],
  ["Nobby Stiles", ["stiles"], 22], ["Jack Charlton", ["jack charlton"], 16], ["Roger Hunt", ["hunt"], 24],
  ["Ray Wilson", ["wilson"], 28], ["George Cohen", ["cohen"], 30], ["Jimmy Greaves", ["greaves"], 26],
  ["Ian Callaghan", ["callaghan"], 32], ["Ron Flowers", ["flowers"], 34], ["John Connelly", ["connelly"], 36],
]));

add("arsenal-invincibles", "Name a player from Arsenal's Invincibles squad.", fromTuples([
  ["Thierry Henry", ["henry"], 8], ["Patrick Vieira", ["vieira"], 12], ["Robert Pires", ["pires"], 16],
  ["Dennis Bergkamp", ["bergkamp"], 14], ["Sol Campbell", ["campbell"], 20], ["Ashley Cole", ["ash cole"], 22],
  ["Freddie Ljungberg", ["ljungberg"], 26], ["Jens Lehmann", ["lehmann"], 24], ["Gilberto Silva", ["gilberto"], 30],
  ["Kolo Toure", ["toure"], 28], ["Lauren", [], 40], ["Ray Parlour", ["parlour"], 35],
  ["Edu", [], 38], ["Nwankwo Kanu", ["kanu"], 36], ["Jose Antonio Reyes", ["reyes"], 34],
]));

add("chelsea-pl-winner", "Name a player who has won the Premier League with Chelsea.", fromTuples([
  ["Frank Lampard", ["lampard"], 10], ["John Terry", ["terry"], 12], ["Didier Drogba", ["drogba"], 14],
  ["Petr Cech", ["cech"], 18], ["Ashley Cole", ["ash cole"], 28], ["N'Golo Kante", ["kante", "ngolo kante"], 16],
  ["Eden Hazard", ["hazard"], 15], ["Diego Costa", ["costa"], 30], ["Cesc Fabregas", ["fabregas"], 32],
  ["Oscar", [], 45], ["Willian", [], 40], ["Gary Cahill", ["cahill"], 35],
  ["Branislav Ivanovic", ["ivanovic"], 38], ["Michael Essien", ["essien"], 36],
  ["Claude Makelele", ["makelele"], 42], ["Ricardo Carvalho", ["carvalho"], 34],
  ["Joe Cole", ["joe cole"], 33], ["Florent Malouda", ["malouda"], 37],
]));

add("man-city-pl-winner", "Name a player who has won the Premier League with Manchester City.", fromTuples([
  ["Kevin De Bruyne", ["de bruyne", "kdb"], 8], ["Sergio Aguero", ["aguero"], 10], ["Vincent Kompany", ["kompany"], 14],
  ["David Silva", ["silva"], 12], ["Yaya Toure", ["toure"], 18], ["Raheem Sterling", ["sterling"], 16],
  ["Bernardo Silva", ["bernardo"], 20], ["Phil Foden", ["foden"], 15], ["Rodri", [], 13],
  ["Ederson", [], 22], ["Kyle Walker", ["walker"], 24], ["Ilkay Gundogan", ["gundogan"], 19],
  ["Fernandinho", [], 26], ["Ruben Dias", ["dias"], 21], ["Erling Haaland", ["haaland"], 11],
  ["Jack Grealish", ["grealish"], 28], ["John Stones", ["stones"], 25],
]));

add("liverpool-pl-winner", "Name a player who won the Premier League with Liverpool in 2019-20.", fromTuples([
  ["Mohamed Salah", ["salah"], 8], ["Sadio Mane", ["mane"], 10], ["Virgil van Dijk", ["van dijk", "vvd"], 12],
  ["Jordan Henderson", ["henderson"], 14], ["Roberto Firmino", ["firmino"], 16], ["Alisson", ["alisson becker"], 15],
  ["Trent Alexander-Arnold", ["trent", "taa"], 18], ["Andrew Robertson", ["robertson"], 20],
  ["Fabinho", [], 24], ["Georginio Wijnaldum", ["wijnaldum"], 22], ["Joe Gomez", ["gomez"], 28],
  ["Alex Oxlade-Chamberlain", ["oxlade chamberlain", "ox"], 30], ["Divock Origi", ["origi"], 26],
]));

add("manutd-treble-1999", "Name a player from Manchester United's 1999 treble-winning squad.", fromTuples([
  ["David Beckham", ["beckham"], 10], ["Ryan Giggs", ["giggs"], 12], ["Paul Scholes", ["scholes"], 14],
  ["Roy Keane", ["keane"], 16], ["Peter Schmeichel", ["schmeichel"], 18], ["Ole Gunnar Solskjaer", ["solskjaer"], 15],
  ["Teddy Sheringham", ["sheringham"], 20], ["Dwight Yorke", ["yorke"], 22], ["Andy Cole", ["cole"], 24],
  ["Gary Neville", ["neville"], 26], ["Jaap Stam", ["stam"], 28], ["Denis Irwin", ["irwin"], 30],
  ["Nicky Butt", ["butt"], 32], ["Ronny Johnsen", ["johnsen"], 34], ["Jesper Blomqvist", ["blomqvist"], 36],
]));

add("leicester-2016", "Name a player from Leicester City's 2015-16 Premier League winning squad.", fromTuples([
  ["Jamie Vardy", ["vardy"], 8], ["Riyad Mahrez", ["mahrez"], 10], ["N'Golo Kante", ["kante"], 12],
  ["Wes Morgan", ["morgan"], 14], ["Kasper Schmeichel", ["schmeichel"], 16], ["Danny Drinkwater", ["drinkwater"], 20],
  ["Christian Fuchs", ["fuchs"], 24], ["Robert Huth", ["huth"], 22], ["Shinji Okazaki", ["okazaki"], 26],
  ["Marc Albrighton", ["albrighton"], 28], ["Danny Simpson", ["simpson"], 30],
]));

// ——— Europe / UCL ———
add("ucl-english-club", "Name an English club that has won the Champions League or European Cup.", fromTuples([
  ["Liverpool", [], 8], ["Manchester United", ["man united", "man utd", "united"], 10], ["Chelsea", [], 12],
  ["Manchester City", ["man city", "city"], 14], ["Nottingham Forest", ["forest"], 20], ["Aston Villa", ["villa"], 22],
]));

add("european-cup-club", "Name a club that has won the European Cup or Champions League.", fromTuples([
  ["Real Madrid", ["madrid", "real"], 8], ["AC Milan", ["milan"], 12], ["Bayern Munich", ["bayern"], 10],
  ["Liverpool", [], 11], ["Barcelona", ["barca"], 13], ["Ajax", [], 18], ["Inter Milan", ["inter", "internazionale"], 16],
  ["Manchester United", ["man united", "united"], 14], ["Juventus", ["juve"], 20], ["Benfica", [], 24],
  ["Porto", ["fc porto"], 22], ["Nottingham Forest", ["forest"], 26], ["Chelsea", [], 15],
  ["Manchester City", ["man city", "city"], 17], ["Borussia Dortmund", ["dortmund", "bvb"], 28],
  ["Marseille", ["om"], 30], ["Steaua Bucharest", ["steaua", "fcsb"], 34],
  ["Red Star Belgrade", ["crvena zvezda", "red star"], 32], ["Hamburg", ["hsv"], 36], ["Celtic", [], 38],
  ["Feyenoord", [], 40], ["Aston Villa", ["villa"], 29], ["PSV Eindhoven", ["psv"], 35],
]));

add("ucl-winning-manager", "Name a manager who has won the Champions League or European Cup.", fromTuples([
  ["Carlo Ancelotti", ["ancelotti"], 8], ["Pep Guardiola", ["guardiola", "pep"], 10],
  ["Zinedine Zidane", ["zidane"], 12], ["Sir Alex Ferguson", ["ferguson", "saf"], 14],
  ["Jose Mourinho", ["mourinho"], 16], ["Jurgen Klopp", ["klopp"], 18], ["Bob Paisley", ["paisley"], 20],
  ["Arrigo Sacchi", ["sacchi"], 24], ["Ottmar Hitzfeld", ["hitzfeld"], 26],
  ["Vicente del Bosque", ["del bosque"], 28], ["Jupp Heynckes", ["heynckes"], 22],
  ["Thomas Tuchel", ["tuchel"], 19], ["Rafael Benitez", ["benitez"], 25], ["Louis van Gaal", ["van gaal"], 27],
  ["Brian Clough", ["clough"], 29], ["Helenio Herrera", ["herrera"], 32], ["Ernst Happel", ["happel"], 34],
]));

add("europa-league-winner", "Name a club that has won the Europa League or UEFA Cup.", fromTuples([
  ["Sevilla", [], 8], ["Liverpool", [], 10], ["Inter Milan", ["inter"], 14], ["Juventus", ["juve"], 16],
  ["Atletico Madrid", ["atletico", "atleti"], 12], ["Chelsea", [], 15], ["Manchester United", ["man united"], 18],
  ["Tottenham Hotspur", ["spurs", "tottenham"], 22], ["Porto", [], 20], ["Ajax", [], 24], ["Parma", [], 28],
  ["Villarreal", [], 26], ["Eintracht Frankfurt", ["frankfurt"], 19], ["Valencia", [], 27],
  ["Galatasaray", [], 34], ["Feyenoord", [], 29], ["Shakhtar Donetsk", ["shakhtar"], 35],
  ["Anderlecht", [], 36], ["Ipswich Town", ["ipswich"], 38], ["Napoli", [], 30],
]));

add("conference-winner", "Name a club that has won the UEFA Conference League.", fromTuples([
  ["Roma", ["as roma"], 12], ["West Ham United", ["west ham"], 14], ["Olympiacos", ["olympiakos"], 18],
  ["Chelsea", [], 10],
]));

add("club-world-cup", "Name a club that has won the FIFA Club World Cup.", fromTuples([
  ["Real Madrid", ["madrid"], 8], ["Barcelona", ["barca"], 10], ["Bayern Munich", ["bayern"], 14],
  ["Manchester United", ["man united", "united"], 16], ["Chelsea", [], 18], ["Liverpool", [], 20],
  ["Corinthians", [], 24], ["Sao Paulo", ["são paulo"], 26], ["Internacional", [], 28],
  ["Manchester City", ["man city"], 12], ["AC Milan", ["milan"], 22], ["Flamengo", [], 30],
]));

add("goalkeeper-ucl", "Name a goalkeeper who has won the Champions League.", fromTuples([
  ["Iker Casillas", ["casillas"], 12], ["Manuel Neuer", ["neuer"], 14], ["Thibaut Courtois", ["courtois"], 16],
  ["Keylor Navas", ["navas"], 22], ["Ederson", [], 20], ["Alisson", ["alisson becker"], 18],
  ["Petr Cech", ["cech"], 24], ["Oliver Kahn", ["kahn"], 28], ["Edwin van der Sar", ["van der sar"], 26],
  ["Dida", [], 35], ["Santiago Canizares", ["canizares"], 45], ["Victor Valdes", ["valdes"], 30],
  ["Pepe Reina", ["reina"], 34], ["Jerzy Dudek", ["dudek"], 32],
]));

add("ac-milan-ucl", "Name a player who has won the Champions League with AC Milan.", fromTuples([
  ["Paolo Maldini", ["maldini"], 10], ["Andrea Pirlo", ["pirlo"], 14], ["Kaka", ["kaká"], 16],
  ["Andriy Shevchenko", ["shevchenko"], 18], ["Clarence Seedorf", ["seedorf"], 22],
  ["Alessandro Nesta", ["nesta"], 24], ["Gennaro Gattuso", ["gattuso"], 26],
  ["Filippo Inzaghi", ["inzaghi", "pippo"], 28], ["Franco Baresi", ["baresi"], 20],
  ["Marco van Basten", ["van basten"], 25], ["Ruud Gullit", ["gullit"], 32], ["Dida", [], 40],
  ["Cafu", [], 35], ["Alessandro Costacurta", ["costacurta"], 34], ["Pippo Inzaghi", ["inzaghi"], 29],
]));

add("liverpool-ucl-final-scorer", "Name a player who has scored for Liverpool in a Champions League or European Cup final.", fromTuples([
  ["Steven Gerrard", ["gerrard"], 12], ["Mohamed Salah", ["salah"], 10], ["Divock Origi", ["origi"], 18],
  ["Sadio Mane", ["mane"], 14], ["Roberto Firmino", ["firmino"], 20], ["Xabi Alonso", ["alonso"], 24],
  ["Dirk Kuyt", ["kuyt"], 26], ["Kenny Dalglish", ["dalglish"], 16], ["Alan Kennedy", ["kennedy"], 28],
  ["Steve McManaman", ["mcmanaman"], 29], ["Phil Neal", ["neal"], 32],
]));

add("chelsea-ucl-final-scorer", "Name a player who has scored for Chelsea in a Champions League final.", fromTuples([
  ["Didier Drogba", ["drogba"], 8], ["Frank Lampard", ["lampard"], 14], ["Kai Havertz", ["havertz"], 12],
  ["Branislav Ivanovic", ["ivanovic"], 24], ["Salomon Kalou", ["kalou"], 28], ["Florent Malouda", ["malouda"], 30],
]));

add("manutd-euro-final-scorer", "Name a player who has scored for Manchester United in a Champions League or European Cup final.", fromTuples([
  ["Ole Gunnar Solskjaer", ["solskjaer"], 10], ["Teddy Sheringham", ["sheringham"], 14],
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 12], ["Wayne Rooney", ["rooney"], 18],
  ["Paul Scholes", ["scholes"], 22], ["David Beckham", ["beckham"], 24], ["Bobby Charlton", ["charlton"], 20],
]));

add("ucl-final-scorer-since-2015", "Name a player who has scored in a Champions League final since 2015.", fromTuples([
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 10], ["Gareth Bale", ["bale"], 16], ["Sergio Ramos", ["ramos"], 18],
  ["Vinicius Junior", ["vinicius", "vini jr", "vinicius jr"], 14], ["Mohamed Salah", ["salah"], 20],
  ["Sadio Mane", ["mane"], 22], ["Olivier Giroud", ["giroud"], 30], ["Kai Havertz", ["havertz"], 24],
  ["Rodrygo", [], 32], ["Federico Valverde", ["valverde"], 35], ["Raheem Sterling", ["sterling"], 38],
  ["Karim Benzema", ["benzema"], 12], ["Samuel Eto'o", ["etoo", "eto o"], 28], // wait Eto'o was 2009 - remove
]));

// Fix ucl-final - remove eto'o (pre-2015). Rebuild that one cleanly below by editing after - actually I'll filter later.
// Better: replace that last entry
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Samuel Eto'o");
bank[bank.length - 1].answers.push(
  A("Kylian Mbappe", ["mbappe"], 26),
  A("Raphael Varane", ["varane"], 34),
  A("Bale", ["gareth bale"], 17),
);

add("ucl-winner-since-2020", "Name a player who has won the Champions League since 2020.", fromTuples([
  ["Vinicius Junior", ["vinicius jr", "vini jr", "vinicius"], 12], ["Karim Benzema", ["benzema"], 14],
  ["Luka Modric", ["modric"], 16], ["Toni Kroos", ["kroos"], 18], ["Thibaut Courtois", ["courtois"], 20],
  ["Federico Valverde", ["valverde"], 28], ["Rodri", ["rodrigo hernandez"], 15], ["Phil Foden", ["foden"], 18],
  ["Erling Haaland", ["haaland"], 10], ["Kevin De Bruyne", ["de bruyne", "kdb"], 16],
  ["Bernardo Silva", ["bernardo"], 24], ["Jude Bellingham", ["bellingham"], 14],
  ["Mohamed Salah", ["salah"], 22], ["Virgil van Dijk", ["van dijk", "vvd"], 25],
  ["Trent Alexander-Arnold", ["trent", "taa"], 30], ["Eduardo Camavinga", ["camavinga"], 40],
  ["Aurelien Tchouameni", ["tchouameni"], 42], ["Antonio Rudiger", ["rudiger"], 35],
  ["Ilkay Gundogan", ["gundogan"], 32], ["Jack Grealish", ["grealish"], 38],
  ["N'Golo Kante", ["kante"], 27], ["Thiago Silva", ["silva"], 36],
]));

add("ucl-final-english-manager", "Name a manager who has taken an English club to a Champions League final.", fromTuples([
  ["Sir Alex Ferguson", ["ferguson", "saf"], 10], ["Jurgen Klopp", ["klopp"], 12],
  ["Pep Guardiola", ["guardiola", "pep"], 14], ["Jose Mourinho", ["mourinho"], 16],
  ["Carlo Ancelotti", ["ancelotti"], 18], ["Rafael Benitez", ["benitez"], 20],
  ["Thomas Tuchel", ["tuchel"], 19], ["Avram Grant", ["grant"], 28], ["Roberto Di Matteo", ["di matteo"], 24],
  ["Arsene Wenger", ["wenger"], 26],
]));

// ——— Ballon d'Or / awards ———
add("ballon-dor-any", "Name a Ballon d'Or winner.", fromTuples([
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9], ["Johan Cruyff", ["cruyff"], 14],
  ["Michel Platini", ["platini"], 16], ["Marco van Basten", ["van basten"], 18],
  ["Ronaldo", ["r9", "ronaldo nazario"], 12], ["Zinedine Zidane", ["zidane"], 13], ["Ronaldinho", [], 15],
  ["Kaka", ["kaká"], 17], ["Fabio Cannavaro", ["cannavaro"], 24], ["Luka Modric", ["modric"], 19],
  ["Karim Benzema", ["benzema"], 20], ["Rodri", [], 21], ["Luis Figo", ["figo"], 22], ["Rivaldo", [], 23],
  ["George Weah", ["weah"], 26], ["Franz Beckenbauer", ["beckenbauer"], 29], ["Ruud Gullit", ["gullit"], 25],
  ["Lothar Matthaus", ["matthaus"], 27], ["Alfredo Di Stefano", ["di stefano"], 30], ["Eusebio", [], 31],
  ["Gerd Muller", ["muller"], 32], ["Kevin Keegan", ["keegan"], 33], ["Michael Owen", ["owen"], 34],
  ["Andriy Shevchenko", ["shevchenko"], 35], ["Pavel Nedved", ["nedved"], 36],
]));

add("ballon-dor-since-2000", "Name a Ballon d'Or winner since 2000.", fromTuples([
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9], ["Luis Figo", ["figo"], 20],
  ["Michael Owen", ["owen"], 22], ["Pavel Nedved", ["nedved"], 28], ["Andriy Shevchenko", ["shevchenko"], 26],
  ["Fabio Cannavaro", ["cannavaro"], 24], ["Kaka", ["kaká"], 18], ["Luka Modric", ["modric"], 16],
  ["Karim Benzema", ["benzema"], 15], ["Rodri", ["rodrigo hernandez"], 17], ["Ronaldinho", ["ronaldinho gaucho"], 19],
  ["Ronaldo", ["ronaldo nazario", "r9"], 21], ["Zinedine Zidane", ["zidane", "zizou"], 14],
]));

add("ballon-dor-since-2015", "Name a Ballon d'Or winner since 2015.", fromTuples([
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 10], ["Luka Modric", ["modric"], 16],
  ["Karim Benzema", ["benzema"], 14], ["Rodri", ["rodrigo hernandez"], 18],
]));

add("ballon-dor-french", "Name a French Ballon d'Or winner.", fromTuples([
  ["Michel Platini", ["platini"], 10], ["Zinedine Zidane", ["zidane"], 12], ["Raymond Kopa", ["kopa"], 20],
  ["Jean-Pierre Papin", ["papin"], 18], ["Karim Benzema", ["benzema"], 14],
]));

add("ballon-dor-brazilian", "Name a Brazilian Ballon d'Or winner.", fromTuples([
  ["Ronaldo", ["r9", "ronaldo nazario"], 10], ["Ronaldinho", [], 12], ["Kaka", ["kaká"], 14], ["Rivaldo", [], 16],
]));

add("ballon-dor-english", "Name an English Ballon d'Or winner.", fromTuples([
  ["Stanley Matthews", ["matthews"], 14], ["Bobby Charlton", ["charlton"], 12], ["Kevin Keegan", ["keegan"], 16],
  ["Michael Owen", ["owen"], 10],
]));

add("ballon-dor-german", "Name a German Ballon d'Or winner.", fromTuples([
  ["Franz Beckenbauer", ["beckenbauer"], 12], ["Gerd Muller", ["muller"], 14],
  ["Karl-Heinz Rummenigge", ["rummenigge"], 18], ["Lothar Matthaus", ["matthaus"], 16],
  ["Matthias Sammer", ["sammer"], 22],
]));

add("fifa-best-winner", "Name a player who has won The Best FIFA Men's Player or FIFA World Player of the Year.", fromTuples([
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9], ["Ronaldo", ["r9"], 14],
  ["Zinedine Zidane", ["zidane"], 16], ["Ronaldinho", [], 18], ["Kaka", ["kaká"], 20],
  ["Luka Modric", ["modric"], 22], ["Robert Lewandowski", ["lewandowski"], 24],
  ["Karim Benzema", ["benzema"], 26], ["Erling Haaland", ["haaland"], 28],
]));

add("african-player-year", "Name a player who has won the African Player of the Year award.", fromTuples([
  ["Mohamed Salah", ["salah"], 10], ["Sadio Mane", ["mane"], 14], ["Samuel Eto'o", ["etoo", "eto o"], 16],
  ["Yaya Toure", ["toure"], 20], ["Didier Drogba", ["drogba"], 18], ["George Weah", ["weah"], 22],
  ["Jay-Jay Okocha", ["okocha"], 30], ["Nwankwo Kanu", ["kanu"], 35],
  ["Pierre-Emerick Aubameyang", ["aubameyang", "auba"], 28], ["Riyad Mahrez", ["mahrez"], 26],
  ["Victor Osimhen", ["osimhen"], 24], ["Abedi Pele", ["abedi"], 32],
]));

// ——— World Cup / Euros ———
add("world-cup-winning-nation", "Name a nation that has won the FIFA World Cup.", fromTuples([
  ["Brazil", [], 8], ["Germany", ["west germany"], 10], ["Italy", [], 12], ["Argentina", [], 11],
  ["France", [], 13], ["Spain", [], 16], ["England", [], 18], ["Uruguay", [], 20],
]));

add("euros-winning-nation", "Name a nation that has won the European Championship.", fromTuples([
  ["Spain", [], 8], ["Germany", ["west germany"], 10], ["France", [], 12], ["Italy", [], 14],
  ["Portugal", [], 16], ["Netherlands", ["holland"], 20], ["Denmark", [], 24], ["Greece", [], 26],
  ["England", [], 18], ["Czechoslovakia", [], 32], ["Soviet Union", ["ussr"], 34],
]));

add("world-cup-host", "Name a nation that has hosted the FIFA World Cup.", fromTuples([
  ["Uruguay", [], 20], ["Italy", [], 14], ["France", [], 12], ["Brazil", [], 10], ["Switzerland", [], 28],
  ["Sweden", [], 26], ["Chile", [], 30], ["England", [], 16], ["Mexico", [], 18],
  ["Germany", ["west germany"], 15], ["Argentina", [], 17], ["Spain", [], 19],
  ["United States", ["usa", "us"], 22], ["Japan", [], 24], ["South Korea", ["korea"], 25],
  ["South Africa", [], 27], ["Russia", [], 23], ["Qatar", [], 21], ["Canada", [], 32],
]));

add("afcon-winner", "Name a nation that has won the Africa Cup of Nations.", fromTuples([
  ["Egypt", [], 8], ["Cameroon", [], 10], ["Ghana", [], 12], ["Nigeria", [], 11],
  ["Ivory Coast", ["cote divoire", "cote d'ivoire"], 14], ["Algeria", [], 16], ["Senegal", [], 15],
  ["Zambia", [], 24], ["DR Congo", ["congo", "zaire"], 26], ["South Africa", [], 22],
  ["Tunisia", [], 20], ["Morocco", [], 18], ["Ethiopia", [], 30], ["Sudan", [], 32],
]));

add("copa-america-winner", "Name a nation that has won the Copa America.", fromTuples([
  ["Argentina", [], 8], ["Uruguay", [], 10], ["Brazil", [], 9], ["Chile", [], 18],
  ["Paraguay", [], 22], ["Peru", [], 24], ["Colombia", [], 20], ["Bolivia", [], 28],
]));

add("nations-league-finalist", "Name a nation that has reached a UEFA Nations League final.", fromTuples([
  ["Portugal", [], 10], ["Netherlands", ["holland"], 14], ["England", [], 16], ["Spain", [], 12],
  ["France", [], 18], ["Italy", [], 20], ["Croatia", [], 24],
]));

add("world-cup-golden-boot", "Name a player who has won the World Cup Golden Boot.", fromTuples([
  ["Just Fontaine", ["fontaine"], 18], ["Gerd Muller", ["muller"], 14], ["Ronaldo", ["r9", "ronaldo nazario"], 10],
  ["Miroslav Klose", ["klose"], 12], ["James Rodriguez", ["james"], 16], ["Harry Kane", ["kane"], 15],
  ["Kylian Mbappe", ["mbappe"], 11], ["Paolo Rossi", ["rossi"], 20], ["Gary Lineker", ["lineker"], 22],
  ["Salvatore Schillaci", ["schillaci"], 26], ["Eusebio", [], 25], ["Hristo Stoichkov", ["stoichkov"], 24],
  ["Davor Suker", ["suker"], 28], ["Oleg Salenko", ["salenko"], 32],
]));

add("world-cup-golden-ball", "Name a player who has won the World Cup Golden Ball.", fromTuples([
  ["Lionel Messi", ["messi"], 10], ["Diego Maradona", ["maradona"], 12], ["Zinedine Zidane", ["zidane", "zizou"], 14],
  ["Ronaldo", ["ronaldo nazario", "r9"], 16], ["Luka Modric", ["modric"], 18], ["Oliver Kahn", ["kahn"], 28],
  ["Romario", ["romário"], 24], ["Paolo Rossi", ["rossi"], 26], ["Mario Kempes", ["kempes"], 30],
]));

add("wc-final-scorer", "Name a player who has scored in a World Cup final.", fromTuples([
  ["Pele", ["pelé"], 10], ["Zinedine Zidane", ["zidane"], 12], ["Ronaldo", ["r9", "ronaldo nazario"], 14],
  ["Andres Iniesta", ["iniesta"], 16], ["Mario Gotze", ["gotze"], 20], ["Kylian Mbappe", ["mbappe"], 11],
  ["Geoff Hurst", ["hurst"], 22], ["Paolo Rossi", ["rossi"], 24], ["Gerd Muller", ["muller"], 19],
  ["Mario Kempes", ["kempes"], 26], ["Jorge Burruchaga", ["burruchaga"], 34], ["Andreas Brehme", ["brehme"], 30],
  ["Emmanuel Petit", ["petit"], 32], ["Olivier Giroud", ["giroud"], 28], ["Angel Di Maria", ["di maria"], 25],
  ["Lionel Messi", ["messi"], 13],
]));

add("world-cup-winning-captain", "Name a player who captained a World Cup winning side.", fromTuples([
  ["Bobby Moore", ["moore"], 12], ["Diego Maradona", ["maradona"], 14], ["Dino Zoff", ["zoff"], 18],
  ["Fabio Cannavaro", ["cannavaro"], 16], ["Iker Casillas", ["casillas"], 15], ["Philipp Lahm", ["lahm"], 20],
  ["Hugo Lloris", ["lloris"], 22], ["Lionel Messi", ["messi"], 10], ["Cafu", [], 24],
  ["Didier Deschamps", ["deschamps"], 19], ["Daniel Passarella", ["passarella"], 28],
]));

add("euro-winning-captain", "Name a player who captained a European Championship winning side.", fromTuples([
  ["Iker Casillas", ["casillas"], 12], ["Didier Deschamps", ["deschamps"], 14],
  ["Giorgio Chiellini", ["chiellini"], 16], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 18],
  ["Oliver Kahn", ["kahn"], 30], ["Jurgen Klinsmann", ["klinsmann"], 28], ["Michel Platini", ["platini"], 24],
  ["Franz Beckenbauer", ["beckenbauer"], 22], ["Harry Kane", ["kane"], 20],
]));

add("euros-5plus-goals", "Name a player who has scored 5 or more goals at the European Championship finals.", fromTuples([
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Michel Platini", ["platini"], 18],
  ["Alan Shearer", ["shearer"], 22], ["Antoine Griezmann", ["griezmann"], 16],
  ["Patrick Kluivert", ["kluivert"], 30], ["Ruud van Nistelrooy", ["van nistelrooy", "rvn"], 28],
  ["Thierry Henry", ["henry"], 20], ["Zlatan Ibrahimovic", ["zlatan", "ibrahimovic"], 24],
  ["Wayne Rooney", ["rooney"], 26], ["Alvaro Morata", ["morata"], 32], ["Romelu Lukaku", ["lukaku"], 25],
  ["Harry Kane", ["kane"], 14], ["Patrik Schick", ["schick"], 34],
]));

add("brazil-2002", "Name a player from Brazil's 2002 World Cup winning squad.", fromTuples([
  ["Ronaldo", ["r9", "ronaldo nazario"], 8], ["Rivaldo", [], 10], ["Ronaldinho", [], 12], ["Cafu", [], 14],
  ["Roberto Carlos", [], 16], ["Gilberto Silva", ["gilberto"], 22], ["Lucio", [], 20], ["Kleberson", [], 32],
  ["Edmilson", [], 33], ["Juninho Paulista", ["juninho"], 26], ["Denilson", [], 31], ["Marcos", [], 30],
  ["Roque Junior", ["roque jr"], 34],
]));

add("spain-2010", "Name a player from Spain's 2010 World Cup winning squad.", fromTuples([
  ["Andres Iniesta", ["iniesta"], 8], ["Xavi", ["xavi hernandez"], 10], ["Iker Casillas", ["casillas"], 12],
  ["Xabi Alonso", ["alonso"], 14], ["Sergio Ramos", ["ramos"], 13], ["Carles Puyol", ["puyol"], 16],
  ["David Villa", ["villa"], 15], ["Fernando Torres", ["torres"], 18], ["Gerard Pique", ["pique"], 20],
  ["Sergio Busquets", ["busquets"], 19], ["Pedro", ["pedro rodriguez"], 24], ["David Silva", ["silva"], 17],
  ["Cesc Fabregas", ["fabregas"], 22], ["Joan Capdevila", ["capdevila"], 30], ["Jesus Navas", ["navas"], 28],
]));

add("germany-2014", "Name a player from Germany's 2014 World Cup winning squad.", fromTuples([
  ["Mario Gotze", ["gotze"], 10], ["Thomas Muller", ["muller"], 8], ["Manuel Neuer", ["neuer"], 12],
  ["Mesut Ozil", ["ozil", "özil"], 16], ["Toni Kroos", ["kroos"], 14],
  ["Bastian Schweinsteiger", ["schweinsteiger"], 15], ["Philipp Lahm", ["lahm"], 13],
  ["Mats Hummels", ["hummels"], 18], ["Jerome Boateng", ["boateng"], 20], ["Sami Khedira", ["khedira"], 24],
  ["Miroslav Klose", ["klose"], 17], ["Andre Schurrle", ["schurrle"], 22],
  ["Per Mertesacker", ["mertesacker"], 28], ["Julian Draxler", ["draxler"], 29],
]));

add("france-1998", "Name a player from France's 1998 World Cup winning squad.", fromTuples([
  ["Zinedine Zidane", ["zidane", "zizou"], 8], ["Didier Deschamps", ["deschamps"], 12],
  ["Lilian Thuram", ["thuram"], 14], ["Marcel Desailly", ["desailly"], 16], ["Fabien Barthez", ["barthez"], 18],
  ["Thierry Henry", ["henry"], 10], ["David Trezeguet", ["trezeguet"], 20], ["Emmanuel Petit", ["petit"], 22],
  ["Youri Djorkaeff", ["djorkaeff"], 24], ["Robert Pires", ["pires"], 26], ["Patrick Vieira", ["vieira"], 19],
  ["Laurent Blanc", ["blanc"], 21], ["Bixente Lizarazu", ["lizarazu"], 28], ["Frank Leboeuf", ["leboeuf"], 30],
]));

add("argentina-2022", "Name a player from Argentina's 2022 World Cup winning squad.", fromTuples([
  ["Lionel Messi", ["messi"], 8], ["Angel Di Maria", ["di maria"], 12], ["Julian Alvarez", ["alvarez"], 14],
  ["Emiliano Martinez", ["martinez", "dibu"], 10], ["Enzo Fernandez", ["enzo"], 16],
  ["Alexis Mac Allister", ["mac allister", "macallister"], 18], ["Rodrigo De Paul", ["de paul"], 20],
  ["Nicolas Otamendi", ["otamendi"], 22], ["Cristian Romero", ["romero", "cuti"], 24],
  ["Lisandro Martinez", ["lisandro"], 26], ["Nahuel Molina", ["molina"], 28],
  ["Lautaro Martinez", ["lautaro"], 19], ["Paulo Dybala", ["dybala"], 27], ["Gonzalo Montiel", ["montiel"], 29],
]));

add("italy-euro-2020", "Name a player from Italy's Euro 2020 winning squad.", fromTuples([
  ["Giorgio Chiellini", ["chiellini"], 12], ["Leonardo Bonucci", ["bonucci"], 14],
  ["Gianluigi Donnarumma", ["donnarumma"], 10], ["Federico Chiesa", ["chiesa"], 16], ["Jorginho", [], 18],
  ["Marco Verratti", ["verratti"], 20], ["Nicolo Barella", ["barella"], 22], ["Lorenzo Insigne", ["insigne"], 24],
  ["Ciro Immobile", ["immobile"], 26], ["Manuel Locatelli", ["locatelli"], 28],
  ["Leonardo Spinazzola", ["spinazzola"], 27], ["Matteo Pessina", ["pessina"], 29],
]));

add("portugal-euro-2016", "Name a player from Portugal's Euro 2016 winning squad.", fromTuples([
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Eder", [], 14], ["Pepe", [], 16],
  ["Rui Patricio", ["patricio"], 18], ["Nani", [], 20], ["Joao Moutinho", ["moutinho"], 22],
  ["Renato Sanches", ["sanches"], 24], ["Ricardo Quaresma", ["quaresma"], 25],
  ["William Carvalho", ["carvalho"], 26], ["Jose Fonte", ["fonte"], 30],
]));

add("france-2018", "Name a player from France's 2018 World Cup winning squad.", fromTuples([
  ["Kylian Mbappe", ["mbappe"], 8], ["Antoine Griezmann", ["griezmann"], 10], ["Paul Pogba", ["pogba"], 12],
  ["N'Golo Kante", ["kante"], 14], ["Hugo Lloris", ["lloris"], 16], ["Olivier Giroud", ["giroud"], 18],
  ["Raphael Varane", ["varane"], 20], ["Samuel Umtiti", ["umtiti"], 24], ["Blaise Matuidi", ["matuidi"], 26],
  ["Lucas Hernandez", ["hernandez"], 28], ["Benjamin Pavard", ["pavard"], 22], ["Ousmane Dembele", ["dembele"], 30],
]));

// ——— Domestic leagues ———
add("ligue1-winner", "Name a club that has won Ligue 1.", fromTuples([
  ["Paris Saint-Germain", ["psg", "paris"], 8], ["AS Monaco", ["monaco"], 12],
  ["Olympique Lyonnais", ["lyon", "ol"], 14], ["Olympique de Marseille", ["marseille", "om"], 10],
  ["Nantes", ["fc nantes"], 22], ["Bordeaux", [], 24], ["Saint-Etienne", ["st etienne"], 20],
  ["Lille", ["losc"], 16], ["Montpellier", [], 26], ["Lens", ["rc lens"], 18], ["Auxerre", [], 28], ["Reims", [], 30],
]));

add("serie-a-winner", "Name a club that has won Serie A.", fromTuples([
  ["Juventus", ["juve"], 8], ["Inter Milan", ["inter"], 10], ["AC Milan", ["milan"], 11],
  ["Roma", ["as roma"], 18], ["Lazio", [], 20], ["Napoli", [], 14], ["Fiorentina", [], 24],
  ["Torino", [], 26], ["Bologna", [], 22], ["Genoa", [], 30], ["Sampdoria", [], 28],
  ["Cagliari", [], 32], ["Hellas Verona", ["verona"], 34],
]));

add("serie-a-since-2010", "Name a club that has won Serie A since 2010.", fromTuples([
  ["Juventus", ["juve"], 10], ["Inter", ["internazionale", "inter milan"], 12],
  ["AC Milan", ["milan"], 14], ["Napoli", ["ssc napoli"], 16],
]));

add("bundesliga-winner", "Name a club that has won the Bundesliga.", fromTuples([
  ["Bayern Munich", ["bayern"], 8], ["Borussia Dortmund", ["dortmund", "bvb"], 12],
  ["Borussia Monchengladbach", ["gladbach"], 18], ["Werder Bremen", ["bremen"], 20],
  ["Hamburger SV", ["hamburg", "hsv"], 22], ["VfB Stuttgart", ["stuttgart"], 24],
  ["FC Kaiserslautern", ["kaiserslautern"], 26], ["FC Koln", ["koln", "cologne"], 28],
  ["Wolfsburg", ["vfl wolfsburg"], 30], ["RB Leipzig", ["leipzig"], 32], ["Bayer Leverkusen", ["leverkusen"], 14],
]));

add("laliga-winner", "Name a club that has won La Liga.", fromTuples([
  ["Real Madrid", ["madrid", "real"], 8], ["Barcelona", ["barca"], 9],
  ["Atletico Madrid", ["atletico", "atleti"], 12], ["Athletic Club", ["athletic bilbao", "bilbao"], 18],
  ["Valencia", [], 16], ["Real Sociedad", ["la real", "sociedad"], 20], ["Sevilla", [], 22],
  ["Deportivo La Coruna", ["deportivo", "depor"], 26], ["Real Betis", ["betis"], 28],
]));

add("eredivisie-winner", "Name a club that has won the Eredivisie.", fromTuples([
  ["Ajax", [], 8], ["PSV Eindhoven", ["psv"], 10], ["Feyenoord", [], 12], ["AZ Alkmaar", ["az"], 20],
  ["FC Twente", ["twente"], 24],
]));

add("primeira-liga-winner", "Name a club that has won the Portuguese Primeira Liga.", fromTuples([
  ["Benfica", [], 8], ["Porto", ["fc porto"], 10], ["Sporting CP", ["sporting", "sporting lisbon"], 12],
  ["Boavista", [], 24], ["Belenenses", [], 30],
]));

add("scottish-league-winner", "Name a club that has won the Scottish league title.", fromTuples([
  ["Celtic", [], 8], ["Rangers", [], 9], ["Aberdeen", [], 18], ["Hearts", ["heart of midlothian"], 22],
  ["Hibernian", ["hibs"], 24], ["Kilmarnock", [], 28], ["Dundee", [], 30], ["Motherwell", [], 32],
]));

add("libertadores-winner", "Name a club that has won the Copa Libertadores.", fromTuples([
  ["Independiente", [], 14], ["Boca Juniors", ["boca"], 10], ["River Plate", ["river"], 12],
  ["Penarol", ["peñarol"], 18], ["Nacional", [], 20], ["Sao Paulo", ["são paulo"], 16],
  ["Santos", [], 22], ["Flamengo", [], 15], ["Palmeiras", [], 17], ["Gremio", ["grêmio"], 24],
  ["Olimpia", [], 28], ["Estudiantes", [], 26],
]));

add("el-clasico-10-goals", "Name a player who has scored 10 or more El Clasico goals.", fromTuples([
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 12],
  ["Alfredo Di Stefano", ["di stefano"], 22], ["Raul", ["raul gonzalez"], 20],
  ["Cesar Rodriguez", ["cesar"], 40], ["Francisco Gento", ["gento"], 35],
  ["Ferenc Puskas", ["puskas"], 24], ["Karim Benzema", ["benzema"], 16], ["Luis Suarez", ["suarez"], 18],
  ["Hugo Sanchez", ["sanchez"], 30],
]));

add("transfer-record-breaker", "Name a player who broke the world transfer record.", fromTuples([
  ["Neymar", ["neymar jr"], 10], ["Kylian Mbappe", ["mbappe"], 14], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 16],
  ["Gareth Bale", ["bale"], 18], ["Luis Figo", ["figo"], 24], ["Zinedine Zidane", ["zidane"], 22],
  ["Alan Shearer", ["shearer"], 28], ["Diego Maradona", ["maradona"], 26],
  ["Ronaldo", ["ronaldo nazario", "r9"], 20], ["Johan Cruyff", ["cruyff"], 34],
  ["Jean-Pierre Papin", ["papin"], 36], ["Denilson", [], 38],
]));

add("red-white-stripes", "Name a club that traditionally wears a red and white striped kit.", fromTuples([
  ["Atletico Madrid", ["atletico", "atleti"], 10], ["Athletic Club", ["athletic bilbao", "bilbao"], 16],
  ["Southampton", ["saints"], 18], ["Sunderland", ["sunderland afc"], 22],
  ["Sporting CP", ["sporting lisbon", "sporting"], 24], ["Stoke City", ["stoke"], 30],
  ["Sheffield United", ["sheffield utd", "blades"], 28], ["PSV Eindhoven", ["psv"], 26],
  ["River Plate", ["river"], 20], ["Bologna", ["bologna fc"], 36],
]));

// ——— Harder / specific ———
add("pl-clean-sheet-gk", "Name a goalkeeper with 100 or more Premier League clean sheets.", fromTuples([
  ["Petr Cech", ["cech"], 10], ["David James", ["james"], 20], ["David Seaman", ["seaman"], 16],
  ["Nigel Martyn", ["martyn"], 28], ["Pepe Reina", ["reina"], 22], ["Edwin van der Sar", ["van der sar"], 18],
  ["Joe Hart", ["hart"], 24], ["Tim Howard", ["howard"], 26], ["Brad Friedel", ["friedel"], 30],
  ["Hugo Lloris", ["lloris"], 25], ["Ederson", [], 14], ["Alisson", ["alisson becker"], 15],
  ["David de Gea", ["de gea"], 19], ["Shay Given", ["given"], 32],
]));

add("pl-appearances-400", "Name a player with 400 or more Premier League appearances.", fromTuples([
  ["Gareth Barry", ["barry"], 12], ["Ryan Giggs", ["giggs"], 10], ["Frank Lampard", ["lampard"], 14],
  ["James Milner", ["milner"], 16], ["David James", ["james"], 22], ["Gary Speed", ["speed"], 26],
  ["Emile Heskey", ["heskey"], 30], ["Mark Schwarzer", ["schwarzer"], 28], ["Jamie Carragher", ["carragher"], 20],
  ["Phil Neville", ["neville"], 24], ["Steven Gerrard", ["gerrard"], 18], ["Rio Ferdinand", ["ferdinand"], 25],
  ["John Terry", ["terry"], 23], ["Wayne Rooney", ["rooney"], 19], ["Petr Cech", ["cech"], 27],
]));

add("ucl-top-scorer-season", "Name a player who has finished as Champions League top scorer in a season.", fromTuples([
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Lionel Messi", ["messi"], 10], ["Robert Lewandowski", ["lewandowski"], 14],
  ["Karim Benzema", ["benzema"], 16], ["Erling Haaland", ["haaland"], 12], ["Raul", ["raul gonzalez"], 20],
  ["Ruud van Nistelrooy", ["van nistelrooy"], 22], ["Thierry Henry", ["henry"], 24],
  ["Filippo Inzaghi", ["inzaghi"], 28], ["Andriy Shevchenko", ["shevchenko"], 26],
  ["Mohamed Salah", ["salah"], 18], ["Kylian Mbappe", ["mbappe"], 19],
]));

add("pfa-player-year", "Name a winner of the PFA Players' Player of the Year.", fromTuples([
  ["Thierry Henry", ["henry"], 12], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 10],
  ["Kevin De Bruyne", ["de bruyne", "kdb"], 14], ["Mohamed Salah", ["salah"], 16],
  ["Virgil van Dijk", ["van dijk"], 18], ["Gareth Bale", ["bale"], 22], ["Luis Suarez", ["suarez"], 20],
  ["Robin van Persie", ["van persie"], 24], ["Steven Gerrard", ["gerrard"], 26],
  ["Alan Shearer", ["shearer"], 28], ["Eric Cantona", ["cantona"], 30], ["Dennis Bergkamp", ["bergkamp"], 32],
  ["Erling Haaland", ["haaland"], 15], ["Phil Foden", ["foden"], 25],
]));

add("fifa-world-cup-finals-4", "Name a player who has appeared in four or more World Cup tournaments.", fromTuples([
  ["Lothar Matthaus", ["matthaus"], 12], ["Antonio Carbajal", ["carbajal"], 28],
  ["Rafael Marquez", ["marquez"], 22], ["Gianluigi Buffon", ["buffon"], 16],
  ["Lionel Messi", ["messi"], 10], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 11],
  ["Guillermo Ochoa", ["ochoa"], 24], ["Andres Guardado", ["guardado"], 26],
  ["Paolo Maldini", ["maldini"], 20], ["Thierry Henry", ["henry"], 30],
]));

add("wc-hattrick", "Name a player who has scored a hat-trick at a World Cup finals.", fromTuples([
  ["Geoff Hurst", ["hurst"], 14], ["Gerd Muller", ["muller"], 16], ["Pele", ["pelé"], 12],
  ["Gabriel Batistuta", ["batistuta"], 20], ["Miroslav Klose", ["klose"], 18],
  ["Oleg Salenko", ["salenko"], 26], ["Tomas Skuhravy", ["skuhravy"], 32],
  ["Guillermo Stabile", ["stabile"], 34], ["Just Fontaine", ["fontaine"], 22],
  ["Eusebio", [], 24], ["Paolo Rossi", ["rossi"], 28],
]));

add("ballon-dor-defender", "Name a defender who has won the Ballon d'Or.", fromTuples([
  ["Franz Beckenbauer", ["beckenbauer"], 10], ["Matthias Sammer", ["sammer"], 18],
  ["Fabio Cannavaro", ["cannavaro"], 12], ["Paolo Maldini", ["maldini"], 40], // Maldini never won - REMOVE
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Paolo Maldini");

add("ucl-hattrick", "Name a player who has scored a Champions League hat-trick.", fromTuples([
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8], ["Lionel Messi", ["messi"], 10],
  ["Robert Lewandowski", ["lewandowski"], 12], ["Karim Benzema", ["benzema"], 16],
  ["Erling Haaland", ["haaland"], 14], ["Luiz Adriano", ["adriano"], 34],
  ["Filippo Inzaghi", ["inzaghi"], 24], ["Andriy Shevchenko", ["shevchenko"], 26],
  ["Marco Simone", ["simone"], 36], ["Sergio Aguero", ["aguero"], 28],
]));

add("euro-final-scorer", "Name a player who has scored in a European Championship final.", fromTuples([
  ["Oliver Bierhoff", ["bierhoff"], 18], ["David Trezeguet", ["trezeguet"], 16],
  ["Fernando Torres", ["torres"], 14], ["Eder", [], 22], ["Leonardo Bonucci", ["bonucci"], 20],
  ["Mikel Oyarzabal", ["oyarzabal"], 24], ["Gareth Southgate", ["southgate"], 40], // missed pen 96 - not scorer
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Gareth Southgate");
bank[bank.length - 1].answers.push(
  A("Horst Hrubesch", ["hrubesch"], 28),
  A("Marco van Basten", ["van basten"], 12),
  A("Dani Carvajal", ["carvajal"], 26),
  A("Nico Williams", ["williams"], 25),
);

add("pl-own-goal-season", "Name a player who scored 5 or more Premier League own goals in their career.", fromTuples([
  ["Richard Dunne", ["dunne"], 14], ["Jamie Carragher", ["carragher"], 18],
  ["Martin Skrtel", ["skrtel"], 22], ["Frank Sinclair", ["sinclair"], 28],
  ["Phil Jagielka", ["jagielka"], 26], ["Wes Brown", ["brown"], 30],
]));

add("world-cup-host-city", "Name a city that has hosted a FIFA World Cup final.", fromTuples([
  ["Rio de Janeiro", ["rio", "maracana"], 12], ["Berlin", [], 16], ["Rome", ["roma"], 18],
  ["Paris", [], 14], ["London", ["wembley"], 10], ["Madrid", [], 20], ["Munich", [], 22],
  ["Johannesburg", ["soccer city"], 24], ["Moscow", ["luzhniki"], 26], ["Lusail", ["qatar"], 28],
  ["Yokohama", [], 30], ["Pasadena", ["rose bowl"], 32], ["Buenos Aires", [], 34],
]));

add("ucl-final-venue", "Name a stadium that has hosted a Champions League or European Cup final.", fromTuples([
  ["Wembley", ["wembley stadium"], 10], ["San Siro", ["giuseppe meazza"], 14],
  ["Santiago Bernabeu", ["bernabeu"], 16], ["Olympiastadion Berlin", ["olympiastadion", "berlin"], 22],
  ["Allianz Arena", [], 20], ["Ataturk Olympic Stadium", ["ataturk"], 24],
  ["Stade de France", [], 18], ["Estadio da Luz", ["da luz"], 26], ["Parc des Princes", [], 28],
  ["Hampden Park", ["hampden"], 30], ["Heysel", ["king baudouin"], 34],
]));

add("pl-debut-goal", "Name a player who scored on their Premier League debut.", fromTuples([
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 40], // he didn't on debut - remove
  ["Sergio Aguero", ["aguero"], 16], ["Wayne Rooney", ["rooney"], 18], ["Fernando Torres", ["torres"], 20],
  ["Didier Drogba", ["drogba"], 22], ["Robin van Persie", ["van persie"], 24],
  ["Luis Suarez", ["suarez"], 26], ["Harry Kane", ["kane"], 28],
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Cristiano Ronaldo");
// Actually many of these may be wrong. Safer to replace with well-known debut scorers:
bank[bank.length - 1] = {
  id: "pl-debut-goal",
  prompt: "Name a player who scored on their Premier League debut.",
  answers: fromTuples([
    ["Alan Shearer", ["shearer"], 14], // Blackburn debut? Actually Shearer scored vs Palace for Blackburn
    ["Dwight Yorke", ["yorke"], 22],
    ["Nicolas Anelka", ["anelka"], 24],
    ["Les Ferdinand", ["ferdinand"], 26],
    ["Jimmy Floyd Hasselbaink", ["hasselbaink"], 20],
    ["Ruud van Nistelrooy", ["van nistelrooy"], 18],
    ["Diego Costa", ["costa"], 28],
    ["Pierre-Emerick Aubameyang", ["aubameyang"], 30],
    ["Callum Wilson", ["wilson"], 32],
    ["Gabriel Jesus", ["jesus"], 25],
  ]),
};

add("brazil-number-10", "Name a Brazil international who has worn the number 10 shirt at a World Cup.", fromTuples([
  ["Pele", ["pelé"], 8], ["Zico", [], 16], ["Rivaldo", [], 18], ["Ronaldinho", ["ronaldinho gaucho"], 12],
  ["Kaka", ["kaká"], 14], ["Neymar", ["neymar jr"], 10], ["Romario", ["romário"], 20],
  ["Socrates", ["sócrates"], 28], ["Rivelino", [], 26],
]));

add("ballon-dor-goalkeeper", "Name a goalkeeper who has finished in the Ballon d'Or top three.", fromTuples([
  ["Lev Yashin", ["yashin"], 12], ["Oliver Kahn", ["kahn"], 16], ["Gianluigi Buffon", ["buffon"], 18],
  ["Manuel Neuer", ["neuer"], 14], ["Iker Casillas", ["casillas"], 22], ["Dino Zoff", ["zoff"], 24],
  ["Peter Schmeichel", ["schmeichel"], 26],
]));

add("ucl-winning-englishman", "Name an English player who has won the Champions League or European Cup.", fromTuples([
  ["Steven Gerrard", ["gerrard"], 12], ["Frank Lampard", ["lampard"], 14], ["John Terry", ["terry"], 16],
  ["Wayne Rooney", ["rooney"], 18], ["David Beckham", ["beckham"], 20], ["Paul Scholes", ["scholes"], 22],
  ["Ryan Giggs", ["giggs"], 40], // Welsh - remove
  ["Phil Foden", ["foden"], 15], ["Kyle Walker", ["walker"], 24], ["John Stones", ["stones"], 26],
  ["Jordan Henderson", ["henderson"], 19], ["Trent Alexander-Arnold", ["trent"], 21],
  ["Ashley Cole", ["cole"], 23], ["Sol Campbell", ["campbell"], 30],
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Ryan Giggs");

add("ucl-winning-frenchman", "Name a French player who has won the Champions League.", fromTuples([
  ["Zinedine Zidane", ["zidane"], 12], ["Thierry Henry", ["henry"], 20], ["Patrick Vieira", ["vieira"], 22],
  ["N'Golo Kante", ["kante"], 14], ["Karim Benzema", ["benzema"], 10], ["Hugo Lloris", ["lloris"], 40], // never
  ["Eduardo Camavinga", ["camavinga"], 24], ["Aurelien Tchouameni", ["tchouameni"], 26],
  ["Kylian Mbappe", ["mbappe"], 16], ["Olivier Giroud", ["giroud"], 18], ["Blaise Matuidi", ["matuidi"], 28],
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Hugo Lloris");

add("intercontinental-cup", "Name a club that has won the Intercontinental Cup.", fromTuples([
  ["Real Madrid", ["madrid"], 10], ["AC Milan", ["milan"], 14], ["Ajax", [], 18],
  ["Boca Juniors", ["boca"], 16], ["Independiente", [], 22], ["Santos", [], 20],
  ["Penarol", ["peñarol"], 24], ["Nacional", [], 26], ["Bayern Munich", ["bayern"], 15],
  ["Manchester United", ["man united"], 17], ["Juventus", ["juve"], 19], ["Porto", [], 28],
]));

add("fifa-confederations-winner", "Name a nation that has won the FIFA Confederations Cup.", fromTuples([
  ["Brazil", [], 8], ["France", [], 12], ["Mexico", [], 18], ["Argentina", [], 16],
  ["Denmark", [], 24], ["Germany", [], 14], ["Spain", [], 20],
]));

add("olympic-gold-football", "Name a nation that has won Olympic men's football gold since 1992.", fromTuples([
  ["Spain", [], 14], ["Nigeria", [], 18], ["Cameroon", [], 20], ["Argentina", [], 10],
  ["Brazil", [], 12], ["Mexico", [], 16], ["Hungary", [], 40], // pre-1992 - remove if since 1992
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Hungary");
bank[bank.length - 1].answers.push(A("France", [], 22));

add("mls-cup-winner", "Name a club that has won the MLS Cup.", fromTuples([
  ["LA Galaxy", ["galaxy", "los angeles galaxy"], 12], ["DC United", ["d.c. united", "dc united"], 16],
  ["Seattle Sounders", ["sounders"], 14], ["Houston Dynamo", ["dynamo"], 24],
  ["Sporting Kansas City", ["kansas city", "skc"], 22], ["Columbus Crew", ["crew"], 20],
  ["Toronto FC", ["toronto"], 18], ["Atlanta United", ["atlanta"], 19],
  ["New York City FC", ["nycfc", "new york city"], 26], ["Portland Timbers", ["timbers"], 28],
]));

add("copa-del-rey-winner", "Name a club that has won the Copa del Rey.", fromTuples([
  ["Barcelona", ["barca"], 8], ["Athletic Club", ["athletic bilbao", "bilbao"], 12],
  ["Real Madrid", ["madrid"], 10], ["Atletico Madrid", ["atletico"], 16], ["Valencia", [], 18],
  ["Sevilla", [], 20], ["Real Zaragoza", ["zaragoza"], 26], ["Espanyol", [], 30],
  ["Real Betis", ["betis"], 24], ["Deportivo La Coruna", ["deportivo"], 28],
]));

add("dfb-pokal-winner", "Name a club that has won the DFB-Pokal.", fromTuples([
  ["Bayern Munich", ["bayern"], 8], ["Werder Bremen", ["bremen"], 18],
  ["Schalke 04", ["schalke"], 16], ["Borussia Dortmund", ["dortmund", "bvb"], 12],
  ["Eintracht Frankfurt", ["frankfurt"], 20], ["FC Koln", ["koln", "cologne"], 24],
  ["Hamburger SV", ["hamburg"], 22], ["VfB Stuttgart", ["stuttgart"], 26],
  ["Bayer Leverkusen", ["leverkusen"], 14], ["RB Leipzig", ["leipzig"], 19],
]));

add("coupe-de-france-winner", "Name a club that has won the Coupe de France.", fromTuples([
  ["Paris Saint-Germain", ["psg"], 8], ["Olympique de Marseille", ["marseille", "om"], 12],
  ["AS Saint-Etienne", ["saint etienne", "st etienne"], 18], ["Lille", ["losc"], 16],
  ["Olympique Lyonnais", ["lyon"], 14], ["AS Monaco", ["monaco"], 20], ["Nantes", [], 22],
  ["Auxerre", [], 26], ["Bordeaux", [], 24], ["Rennes", [], 28],
]));

add("coppa-italia-winner", "Name a club that has won the Coppa Italia.", fromTuples([
  ["Juventus", ["juve"], 8], ["Roma", ["as roma"], 12], ["Inter Milan", ["inter"], 14],
  ["AC Milan", ["milan"], 16], ["Lazio", [], 18], ["Fiorentina", [], 20], ["Napoli", [], 15],
  ["Torino", [], 24], ["Sampdoria", [], 26], ["Parma", [], 22],
]));

add("carabao-finalist-2010s", "Name a club that reached an English League Cup final in the 2010s.", fromTuples([
  ["Manchester City", ["man city"], 10], ["Liverpool", [], 12], ["Chelsea", [], 14],
  ["Manchester United", ["man united"], 16], ["Tottenham Hotspur", ["spurs"], 18],
  ["Arsenal", [], 20], ["Swansea City", ["swansea"], 24], ["Bradford City", ["bradford"], 28],
  ["Birmingham City", ["birmingham"], 26], ["Cardiff City", ["cardiff"], 30],
  ["Aston Villa", ["villa"], 22], ["Southampton", [], 32],
]));

add("europa-conference-finalist", "Name a club that has reached a UEFA Conference League final.", fromTuples([
  ["Roma", ["as roma"], 12], ["Feyenoord", [], 16], ["West Ham United", ["west ham"], 14],
  ["Fiorentina", [], 18], ["Olympiacos", ["olympiakos"], 20], ["Fiorentina", [], 18],
  ["Chelsea", [], 10], ["Real Betis", ["betis"], 28], ["Basel", ["fc basel"], 24],
]));
// dedupe fiorentina
{
  const q = bank[bank.length - 1];
  const labels = new Set();
  q.answers = q.answers.filter((a) => {
    if (labels.has(a.label)) return false;
    labels.add(a.label);
    return true;
  });
}

add("pl-penalty-taker", "Name a player who has scored 20 or more Premier League penalties.", fromTuples([
  ["Alan Shearer", ["shearer"], 10], ["Harry Kane", ["kane"], 12], ["Frank Lampard", ["lampard"], 16],
  ["Steven Gerrard", ["gerrard"], 18], ["Matt Le Tissier", ["le tissier"], 22],
  ["Mark Noble", ["noble"], 26], ["Yakubu", [], 30], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 20],
  ["Sergio Aguero", ["aguero"], 24], ["Mohamed Salah", ["salah"], 14],
]));

add("fifa-world-cup-youngest", "Name a player who scored at a World Cup aged 20 or under.", fromTuples([
  ["Pele", ["pelé"], 10], ["Kylian Mbappe", ["mbappe"], 12], ["Michael Owen", ["owen"], 16],
  ["Lionel Messi", ["messi"], 14], ["Wayne Rooney", ["rooney"], 20], ["Landona", [], 50],
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Landona");
bank[bank.length - 1].answers.push(
  A("Manuel Rosas", ["rosas"], 34),
  A("Salomon Kalou", ["kalou"], 28),
  A("Gabriel Batistuta", ["batistuta"], 40), // was older - remove
);
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Gabriel Batistuta");

add("premier-league-foreign-manager", "Name a non-British manager who has won the Premier League.", fromTuples([
  ["Jose Mourinho", ["mourinho"], 10], ["Pep Guardiola", ["guardiola", "pep"], 8],
  ["Arsene Wenger", ["wenger"], 12], ["Carlo Ancelotti", ["ancelotti"], 16],
  ["Antonio Conte", ["conte"], 18], ["Claudio Ranieri", ["ranieri"], 20],
  ["Manuel Pellegrini", ["pellegrini"], 24], ["Roberto Mancini", ["mancini"], 22],
  ["Jurgen Klopp", ["klopp"], 14], ["Mikel Arteta", ["arteta"], 19],
]));

add("world-cup-host-2026", "Name a host nation of the 2026 FIFA World Cup.", fromTuples([
  ["United States", ["usa", "us"], 10], ["Mexico", [], 14], ["Canada", [], 16],
]));

add("uefa-nations-league-winner", "Name a nation that has won the UEFA Nations League.", fromTuples([
  ["Portugal", [], 12], ["France", [], 14], ["Spain", [], 10],
]));

add("pl-hattrick-vs-same", "Name a player who has scored a Premier League hat-trick against Arsenal.", fromTuples([
  ["Alan Shearer", ["shearer"], 16], ["Dimitar Berbatov", ["berbatov"], 18],
  ["Luis Suarez", ["suarez"], 14], ["Sergio Aguero", ["aguero"], 20],
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 22], ["Robbie Fowler", ["fowler"], 24],
  ["Erling Haaland", ["haaland"], 12],
]));

add("fa-cup-final-scorer-2000s", "Name a player who scored in an FA Cup final in the 2000s.", fromTuples([
  ["Thierry Henry", ["henry"], 16], ["Patrick Vieira", ["vieira"], 18],
  ["Didier Drogba", ["drogba"], 12], ["Frank Lampard", ["lampard"], 20],
  ["Steven Gerrard", ["gerrard"], 14], ["John Terry", ["terry"], 28], // own goal 2008 - tricky
  ["Wayne Rooney", ["rooney"], 22], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 24],
  ["Robert Pires", ["pires"], 26], ["Freddie Ljungberg", ["ljungberg"], 30],
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "John Terry");

add("ucl-final-2005", "Name a player who played in the 2005 Champions League final (Istanbul).", fromTuples([
  ["Steven Gerrard", ["gerrard"], 10], ["Xabi Alonso", ["alonso"], 14], ["Jamie Carragher", ["carragher"], 16],
  ["Luis Garcia", ["luis garcia"], 22], ["Jerzy Dudek", ["dudek"], 18], ["Paolo Maldini", ["maldini"], 12],
  ["Andriy Shevchenko", ["shevchenko"], 20], ["Kaka", ["kaká"], 15], ["Andrea Pirlo", ["pirlo"], 17],
  ["Hernan Crespo", ["crespo"], 24], ["John Arne Riise", ["riise"], 28], ["Dietmar Hamann", ["hamann"], 26],
]));

add("wc-final-2014", "Name a player who played in the 2014 World Cup final.", fromTuples([
  ["Mario Gotze", ["gotze"], 10], ["Thomas Muller", ["muller"], 12], ["Manuel Neuer", ["neuer"], 14],
  ["Lionel Messi", ["messi"], 8], ["Gonzalo Higuain", ["higuain"], 18], ["Sergio Aguero", ["aguero"], 20],
  ["Javier Mascherano", ["mascherano"], 16], ["Bastian Schweinsteiger", ["schweinsteiger"], 15],
  ["Philipp Lahm", ["lahm"], 17], ["Angel Di Maria", ["di maria"], 22], ["Toni Kroos", ["kroos"], 19],
]));

add("euro-final-2024", "Name a player who played in the Euro 2024 final.", fromTuples([
  ["Nico Williams", ["williams"], 14], ["Lamine Yamal", ["yamal"], 12], ["Dani Carvajal", ["carvajal"], 16],
  ["Jude Bellingham", ["bellingham"], 10], ["Harry Kane", ["kane"], 11], ["Bukayo Saka", ["saka"], 15],
  ["Rodri", [], 13], ["Unai Simon", ["simon"], 20], ["Jordan Pickford", ["pickford"], 18],
  ["Declan Rice", ["rice"], 17], ["Phil Foden", ["foden"], 19], ["Fabián Ruiz", ["fabian ruiz", "fabian"], 24],
]));

add("ballon-dor-2010s", "Name a Ballon d'Or winner from the 2010s.", fromTuples([
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 9], ["Luka Modric", ["modric"], 14],
]));

add("pl-blackburn-title", "Name a player from Blackburn Rovers' 1994-95 Premier League winning squad.", fromTuples([
  ["Alan Shearer", ["shearer"], 8], ["Chris Sutton", ["sutton"], 12], ["Tim Flowers", ["flowers"], 18],
  ["Colin Hendry", ["hendry"], 20], ["Tim Sherwood", ["sherwood"], 16], ["Graeme Le Saux", ["le saux"], 22],
  ["David Batty", ["batty"], 24], ["Henning Berg", ["berg"], 26],
]));

add("nottingham-euro-cup", "Name a player from Nottingham Forest's European Cup winning sides.", fromTuples([
  ["Peter Shilton", ["shilton"], 12], ["Trevor Francis", ["francis"], 14], ["John Robertson", ["robertson"], 16],
  ["Larry Lloyd", ["lloyd"], 24], ["Kenny Burns", ["burns"], 22], ["Martin O'Neill", ["oneill", "o'neill"], 20],
  ["Viv Anderson", ["anderson"], 18], ["Garry Birtles", ["birtles"], 26],
]));

add("ajax-total-football", "Name a player from Ajax's 1970s European Cup winning sides.", fromTuples([
  ["Johan Cruyff", ["cruyff"], 8], ["Johan Neeskens", ["neeskens"], 14], ["Ruud Krol", ["krol"], 18],
  ["Johnny Rep", ["rep"], 20], ["Arie Haan", ["haan"], 24], ["Piet Keizer", ["keizer"], 22],
  ["Barry Hulshoff", ["hulshoff"], 28], ["Wim Suurbier", ["suurbier"], 26],
]));

add("real-madrid-galactic", "Name a player from Real Madrid's Galácticos era (2000-2006).", fromTuples([
  ["Zinedine Zidane", ["zidane"], 10], ["Luis Figo", ["figo"], 12], ["Ronaldo", ["r9", "ronaldo nazario"], 14],
  ["David Beckham", ["beckham"], 16], ["Raul", ["raul gonzalez"], 18], ["Roberto Carlos", [], 20],
  ["Iker Casillas", ["casillas"], 22], ["Claude Makelele", ["makelele"], 26], ["Steve McManaman", ["mcmanaman"], 28],
]));

add("barcelona-msnm", "Name a player from Barcelona's 2008-2012 peak under Pep Guardiola.", fromTuples([
  ["Lionel Messi", ["messi"], 8], ["Xavi", ["xavi hernandez"], 10], ["Andres Iniesta", ["iniesta"], 12],
  ["Sergio Busquets", ["busquets"], 14], ["Gerard Pique", ["pique"], 16], ["Carles Puyol", ["puyol"], 15],
  ["Pedro", ["pedro rodriguez"], 20], ["David Villa", ["villa"], 18], ["Dani Alves", ["alves"], 22],
  ["Victor Valdes", ["valdes"], 24], ["Eric Abidal", ["abidal"], 26], ["Seydou Keita", ["keita"], 30],
]));

add("bayern-treble-2013", "Name a player from Bayern Munich's 2012-13 treble-winning squad.", fromTuples([
  ["Thomas Muller", ["muller"], 10], ["Arjen Robben", ["robben"], 12], ["Franck Ribery", ["ribery"], 14],
  ["Bastian Schweinsteiger", ["schweinsteiger"], 16], ["Philipp Lahm", ["lahm"], 15],
  ["Manuel Neuer", ["neuer"], 13], ["Mario Mandzukic", ["mandzukic"], 20], ["Javi Martinez", ["martinez"], 24],
  ["Dante", [], 28], ["Mario Gotze", ["gotze"], 22], ["David Alaba", ["alaba"], 18],
]));

add("inter-treble-2010", "Name a player from Inter Milan's 2009-10 treble-winning squad.", fromTuples([
  ["Diego Milito", ["milito"], 12], ["Wesley Sneijder", ["sneijder"], 10], ["Samuel Eto'o", ["etoo", "eto o"], 14],
  ["Javier Zanetti", ["zanetti"], 16], ["Julio Cesar", ["julio cesar"], 18], ["Maicon", [], 20],
  ["Lucio", [], 22], ["Esteban Cambiasso", ["cambiasso"], 24], ["Gorán Pandev", ["pandev"], 28],
  ["Walter Samuel", ["samuel"], 26],
]));

add("porto-2004-ucl", "Name a player from Porto's 2004 Champions League winning squad.", fromTuples([
  ["Deco", [], 12], ["Ricardo Carvalho", ["carvalho"], 14], ["Paulo Ferreira", ["ferreira"], 20],
  ["Costinha", [], 18], ["Maniche", [], 16], ["Vitor Baia", ["baia"], 22],
  ["Derlei", [], 24], ["Carlos Alberto", [], 26], ["Nuno Valente", ["valente"], 28],
]));

add("chelsea-2012-ucl", "Name a player from Chelsea's 2012 Champions League winning squad.", fromTuples([
  ["Didier Drogba", ["drogba"], 8], ["Frank Lampard", ["lampard"], 12], ["John Terry", ["terry"], 14],
  ["Petr Cech", ["cech"], 16], ["Ashley Cole", ["cole"], 18], ["Juan Mata", ["mata"], 20],
  ["Ramires", [], 22], ["Branislav Ivanovic", ["ivanovic"], 24], ["Salomon Kalou", ["kalou"], 26],
  ["Fernando Torres", ["torres"], 28], ["David Luiz", ["luiz"], 25],
]));

add("man-city-2023-ucl", "Name a player from Manchester City's 2023 Champions League winning squad.", fromTuples([
  ["Erling Haaland", ["haaland"], 8], ["Kevin De Bruyne", ["de bruyne", "kdb"], 10],
  ["Rodri", [], 12], ["Phil Foden", ["foden"], 14], ["Bernardo Silva", ["bernardo"], 16],
  ["Ederson", [], 18], ["Kyle Walker", ["walker"], 20], ["John Stones", ["stones"], 22],
  ["Jack Grealish", ["grealish"], 24], ["Ilkay Gundogan", ["gundogan"], 15],
  ["Ruben Dias", ["dias"], 21], ["Julian Alvarez", ["alvarez"], 26],
]));

add("liverpool-2019-ucl", "Name a player from Liverpool's 2019 Champions League winning squad.", fromTuples([
  ["Mohamed Salah", ["salah"], 8], ["Sadio Mane", ["mane"], 10], ["Virgil van Dijk", ["van dijk"], 12],
  ["Jordan Henderson", ["henderson"], 14], ["Alisson", ["alisson becker"], 16],
  ["Roberto Firmino", ["firmino"], 18], ["Trent Alexander-Arnold", ["trent"], 20],
  ["Andrew Robertson", ["robertson"], 22], ["Divock Origi", ["origi"], 24], ["Georginio Wijnaldum", ["wijnaldum"], 26],
  ["Fabinho", [], 28], ["Xherdan Shaqiri", ["shaqiri"], 30],
]));

add("real-madrid-2022-ucl", "Name a player from Real Madrid's 2022 Champions League winning squad.", fromTuples([
  ["Karim Benzema", ["benzema"], 8], ["Vinicius Junior", ["vinicius", "vini jr"], 10],
  ["Luka Modric", ["modric"], 12], ["Toni Kroos", ["kroos"], 14], ["Thibaut Courtois", ["courtois"], 16],
  ["Federico Valverde", ["valverde"], 20], ["Rodrygo", [], 18], ["Casemiro", [], 22],
  ["David Alaba", ["alaba"], 24], ["Eder Militao", ["militao"], 26], ["Dani Carvajal", ["carvajal"], 28],
]));

add("pl-managers-100-wins", "Name a manager with 100 or more Premier League wins.", fromTuples([
  ["Sir Alex Ferguson", ["ferguson", "saf"], 8], ["Arsene Wenger", ["wenger"], 10],
  ["Jose Mourinho", ["mourinho"], 14], ["Pep Guardiola", ["guardiola", "pep"], 12],
  ["Harry Redknapp", ["redknapp"], 22], ["David Moyes", ["moyes"], 20],
  ["Sam Allardyce", ["allardyce"], 24], ["Jurgen Klopp", ["klopp"], 16],
  ["Rafael Benitez", ["benitez"], 26], ["Carlo Ancelotti", ["ancelotti"], 18],
  ["Tony Pulis", ["pulis"], 30], ["Martin O'Neill", ["oneill"], 32],
]));

add("world-cup-hattrick-scorer-nation", "Name a nation that has had a player score a World Cup hat-trick.", fromTuples([
  ["Brazil", [], 10], ["Germany", ["west germany"], 12], ["England", [], 14], ["Argentina", [], 16],
  ["Hungary", [], 22], ["Portugal", [], 18], ["Spain", [], 24], ["Poland", [], 26],
  ["Russia", ["soviet union", "ussr"], 28], ["France", [], 20],
]));

add("fifa-best-young", "Name a winner of the Kopa Trophy (best under-21).", fromTuples([
  ["Kylian Mbappe", ["mbappe"], 12], ["Matthijs de Ligt", ["de ligt"], 18],
  ["Pedri", [], 16], ["Gavi", [], 20], ["Jude Bellingham", ["bellingham"], 14],
  ["Lamine Yamal", ["yamal"], 10],
]));

add("yashin-trophy", "Name a winner of the Yashin Trophy (best goalkeeper).", fromTuples([
  ["Alisson", ["alisson becker"], 14], ["Gianluigi Donnarumma", ["donnarumma"], 16],
  ["Thibaut Courtois", ["courtois"], 12], ["Emiliano Martinez", ["martinez", "dibu"], 10],
  ["Ederson", [], 20],
]));

add("pl-promoted-stay", "Name a club that won promotion to the Premier League then finished in the top half in their first season back.", fromTuples([
  ["Newcastle United", ["newcastle"], 14], ["Ipswich Town", ["ipswich"], 40],
  ["Nottingham Forest", ["forest"], 22], ["Fulham", [], 24], ["Wolverhampton Wanderers", ["wolves"], 18],
  ["Leicester City", ["leicester"], 20], ["Manchester City", ["man city"], 28],
]));

add("europa-league-english", "Name an English club that has won the Europa League or UEFA Cup.", fromTuples([
  ["Liverpool", [], 10], ["Chelsea", [], 12], ["Manchester United", ["man united"], 14],
  ["Tottenham Hotspur", ["spurs", "tottenham"], 18], ["Ipswich Town", ["ipswich"], 24],
  ["Newcastle United", ["newcastle"], 28],
]));

add("fa-cup-non-league", "Name a non-league club that has reached the FA Cup third round or further since 2000.", fromTuples([
  ["Lincoln City", ["lincoln"], 18], ["Luton Town", ["luton"], 22], // luton was league at times
  ["Kidderminster Harriers", ["kidderminster"], 26], ["Wrexham", [], 16],
  ["Maidstone United", ["maidstone"], 30], ["Hereford United", ["hereford"], 28],
  ["Fleetwood Town", ["fleetwood"], 32],
]));

add("world-cup-own-goal", "Name a player who scored an own goal in a World Cup final.", fromTuples([
  ["Mario Mandzukic", ["mandzukic"], 12],
]));

add("pl-100-assists", "Name a player with 100 or more Premier League assists.", fromTuples([
  ["Ryan Giggs", ["giggs"], 10], ["Cesc Fabregas", ["fabregas"], 14],
  ["Kevin De Bruyne", ["de bruyne", "kdb"], 12],
]));

add("uefa-super-cup-club", "Name a club that has won the UEFA Super Cup.", fromTuples([
  ["Barcelona", ["barca"], 12], ["Real Madrid", ["madrid"], 10], ["AC Milan", ["milan"], 16],
  ["Liverpool", [], 14], ["Chelsea", [], 18], ["Atletico Madrid", ["atletico"], 20],
  ["Bayern Munich", ["bayern"], 15], ["Manchester United", ["man united"], 22],
  ["Ajax", [], 24], ["Porto", [], 26], ["Sevilla", [], 19], ["Manchester City", ["man city"], 17],
]));

add("fifa-club-wc-finalist-sa", "Name a South American club that has reached a FIFA Club World Cup final.", fromTuples([
  ["Corinthians", [], 14], ["Sao Paulo", ["são paulo"], 16], ["Santos", [], 20],
  ["Independiente", [], 28], ["Boca Juniors", ["boca"], 18], ["River Plate", ["river"], 22],
  ["Flamengo", [], 15], ["Palmeiras", [], 17], ["Gremio", ["grêmio"], 24], ["Atletico Mineiro", ["atletico mineiro"], 26],
]));

add("pl-hattrick-goalkeeper", "Name a Premier League goalkeeper who has scored a goal.", fromTuples([
  ["Paul Robinson", ["robinson"], 18], ["Brad Friedel", ["friedel"], 22],
  ["Asmir Begovic", ["begovic"], 16], ["Tim Howard", ["howard"], 28],
  ["Peter Schmeichel", ["schmeichel"], 20], ["Jimmy Glass", ["glass"], 34], // league not PL?
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Jimmy Glass");
bank[bank.length - 1].answers.push(A("Alisson", ["alisson becker"], 14), A("Ederson", [], 24));

add("world-cup-final-red-card", "Name a player who was sent off in a World Cup final.", fromTuples([
  ["Zinedine Zidane", ["zidane"], 10], ["Pedro Monzon", ["monzon"], 24],
  ["Marcelo", [], 28], // 2014? no
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Marcelo");
bank[bank.length - 1].answers.push(
  A("John Stones", ["stones"], 40), // no
);
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "John Stones");
bank[bank.length - 1].answers.push(A("Cuadrado", ["juan cuadrado"], 30)); // 2014 semi not final
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Cuadrado");

add("euro-host", "Name a nation that has hosted the European Championship finals.", fromTuples([
  ["France", [], 10], ["Spain", [], 14], ["Italy", [], 16], ["Germany", ["west germany"], 12],
  ["England", [], 15], ["Portugal", [], 18], ["Belgium", [], 22], ["Netherlands", ["holland"], 20],
  ["Poland", [], 24], ["Ukraine", [], 26], ["Austria", [], 28], ["Switzerland", [], 30],
  ["Sweden", [], 32], ["Portugal", [], 18], ["Hungary", [], 34], ["Yugoslavia", [], 36],
]));
{
  const q = bank[bank.length - 1];
  const labels = new Set();
  q.answers = q.answers.filter((a) => {
    if (labels.has(a.label)) return false;
    labels.add(a.label);
    return true;
  });
}

add("africa-ucl-style", "Name a club that has won the CAF Champions League.", fromTuples([
  ["Al Ahly", ["ahly"], 8], ["Zamalek", [], 14], ["TP Mazembe", ["mazembe"], 18],
  ["Esperance", ["esperance de tunis"], 16], ["Raja Casablanca", ["raja"], 20],
  ["Wydad Casablanca", ["wydad"], 22], ["Enyimba", [], 28], ["Mamelodi Sundowns", ["sundowns"], 24],
  ["JS Kabylie", ["kabylie"], 30], ["Canon Yaounde", ["canon"], 34],
]));

add("asian-champions-league", "Name a club that has won the AFC Champions League.", fromTuples([
  ["Al Hilal", ["hilal"], 12], ["Urawa Red Diamonds", ["urawa"], 16],
  ["Jeonbuk Hyundai Motors", ["jeonbuk"], 20], ["Guangzhou Evergrande", ["guangzhou"], 24],
  ["Kashima Antlers", ["kashima"], 22], ["Al Ain", ["al ain"], 18], ["Pohang Steelers", ["pohang"], 26],
  ["Ulsan Hyundai", ["ulsan"], 28], ["Al Ittihad", ["ittihad"], 14],
]));

add("conmebol-recopa", "Name a club that has won the Recopa Sudamericana.", fromTuples([
  ["Boca Juniors", ["boca"], 12], ["River Plate", ["river"], 14], ["Sao Paulo", ["são paulo"], 18],
  ["Independiente", [], 20], ["Flamengo", [], 16], ["LDU Quito", ["ldu"], 24],
  ["Atletico Nacional", ["nacional medellin"], 26], ["Gremio", ["grêmio"], 22],
]));

add("pl-hattrick-substitute", "Name a player who scored a Premier League hat-trick as a substitute.", fromTuples([
  ["Jermain Defoe", ["defoe"], 14], ["Saido Berahino", ["berahino"], 28],
  ["Adam Le Fondre", ["le fondre"], 30], ["Leonardo Ulloa", ["ulloa"], 32],
]));

add("world-cup-penalty-miss", "Name a player who missed a penalty in a World Cup final shootout.", fromTuples([
  ["Gonzalo Higuain", ["higuain"], 18], ["Paulo Dybala", ["dybala"], 22], // 2022? Dybala scored
  ["David Trezeguet", ["trezeguet"], 16], // euro 2000 not WC
]));
bank[bank.length - 1] = {
  id: "world-cup-penalty-miss",
  prompt: "Name a player who missed a penalty in a World Cup final penalty shootout.",
  answers: fromTuples([
    ["Franco Baresi", ["baresi"], 16],
    ["Daniele Massaro", ["massaro"], 24],
    ["Roberto Baggio", ["baggio"], 12],
    ["Gonzalo Higuain", ["higuain"], 18],
    ["Paulo Dybala", ["dybala"], 40], // scored in 2022
  ]),
};
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Paulo Dybala");
bank[bank.length - 1].answers.push(
  A("Alexis Mac Allister", ["mac allister"], 40), // scored
);
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Alexis Mac Allister");

add("euro-penalty-miss-final", "Name a player who missed in a European Championship final penalty shootout.", fromTuples([
  ["Marcus Rashford", ["rashford"], 14], ["Jadon Sancho", ["sancho"], 16], ["Bukayo Saka", ["saka"], 12],
  ["Andrea Pirlo", ["pirlo"], 22], ["Andrea Belotti", ["belotti"], 24], ["Jorginho", [], 20],
  ["David Trezeguet", ["trezeguet"], 18],
]));

add("ballon-dor-second", "Name a player who has finished second in a Ballon d'Or vote.", fromTuples([
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 10], ["Lionel Messi", ["messi"], 12],
  ["Robert Lewandowski", ["lewandowski"], 16], ["Virgil van Dijk", ["van dijk"], 20],
  ["Frank Ribery", ["ribery", "franck ribery"], 24], ["Xavi", ["xavi hernandez"], 26],
  ["Andres Iniesta", ["iniesta"], 28], ["Zinedine Zidane", ["zidane"], 22],
  ["Thierry Henry", ["henry"], 30], ["Erling Haaland", ["haaland"], 18],
]));

add("fifa-puskas", "Name a winner of the FIFA Puskas Award.", fromTuples([
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 12], ["Neymar", ["neymar jr"], 16],
  ["Zlatan Ibrahimovic", ["zlatan", "ibrahimovic"], 18], ["Mohamed Salah", ["salah"], 14],
  ["Son Heung-min", ["son"], 20], ["James Rodriguez", ["james"], 24],
  ["Wendell Lira", ["lira"], 34], ["Mohd Faiz Subri", ["faiz subri"], 36],
  ["Danielle van de Donk", ["van de donk"], 32],
]));

add("pl-young-player", "Name a winner of the PFA Young Player of the Year.", fromTuples([
  ["Ryan Giggs", ["giggs"], 18], ["Robbie Fowler", ["fowler"], 22], ["Michael Owen", ["owen"], 16],
  ["Wayne Rooney", ["rooney"], 14], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 12],
  ["Gareth Bale", ["bale"], 20], ["Eden Hazard", ["hazard"], 24], ["Raheem Sterling", ["sterling"], 26],
  ["Dele Alli", ["alli"], 28], ["Phil Foden", ["foden"], 15], ["Bukayo Saka", ["saka"], 17],
  ["Erling Haaland", ["haaland"], 19], ["Cole Palmer", ["palmer"], 21],
]));

add("world-cup-coach-winner", "Name a manager who has won the FIFA World Cup.", fromTuples([
  ["Sir Alf Ramsey", ["ramsey", "alf ramsey"], 16], ["Mario Zagallo", ["zagallo"], 20],
  ["Enzo Bearzot", ["bearzot"], 22], ["Franz Beckenbauer", ["beckenbauer"], 14],
  ["Carlos Bilardo", ["bilardo"], 24], ["Aimé Jacquet", ["jacquet", "aime jacquet"], 18],
  ["Luiz Felipe Scolari", ["scolari", "big phil"], 19], ["Vicente del Bosque", ["del bosque"], 17],
  ["Joachim Low", ["low", "löw"], 21], ["Didier Deschamps", ["deschamps"], 12],
  ["Lionel Scaloni", ["scaloni"], 10], ["Marcello Lippi", ["lippi"], 23],
]));

add("euro-coach-winner", "Name a manager who has won the European Championship.", fromTuples([
  ["Otto Rehhagel", ["rehhagel"], 20], ["Luis Aragones", ["aragones"], 18],
  ["Vicente del Bosque", ["del bosque"], 16], ["Fernando Santos", ["santos"], 22],
  ["Roberto Mancini", ["mancini"], 14], ["Luis de la Fuente", ["de la fuente"], 12],
  ["Jacques Santini", ["santini"], 40], // no
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Jacques Santini");
bank[bank.length - 1].answers.push(
  A("Berti Vogts", ["vogts"], 24),
  A("Roger Lemerre", ["lemerre"], 26),
  A("Rinus Michels", ["michels"], 19),
);

add("pl-record-signing", "Name a player who was a British transfer record signing at the time of their move.", fromTuples([
  ["Alan Shearer", ["shearer"], 14], ["Rio Ferdinand", ["ferdinand"], 18],
  ["Andriy Shevchenko", ["shevchenko"], 22], ["Fernando Torres", ["torres"], 16],
  ["Robinho", [], 28], ["Angel Di Maria", ["di maria"], 24], ["Paul Pogba", ["pogba"], 12],
  ["Jack Grealish", ["grealish"], 15], ["Enzo Fernandez", ["enzo"], 17], ["Moises Caicedo", ["caicedo"], 19],
  ["Declan Rice", ["rice"], 20], ["Harry Maguire", ["maguire"], 26],
]));

add("laliga-top-scorer", "Name a player who has won the Pichichi Trophy (La Liga top scorer).", fromTuples([
  ["Lionel Messi", ["messi"], 8], ["Cristiano Ronaldo", ["ronaldo", "cr7"], 10],
  ["Hugo Sanchez", ["sanchez"], 18], ["Raul", ["raul gonzalez"], 20],
  ["Diego Forlan", ["forlan"], 24], ["Luis Suarez", ["suarez"], 16],
  ["Karim Benzema", ["benzema"], 14], ["Robert Lewandowski", ["lewandowski"], 15],
  ["Telmo Zarra", ["zarra"], 28], ["Alfredo Di Stefano", ["di stefano"], 22],
]));

add("serie-a-capocannoniere", "Name a player who has won the Capocannoniere (Serie A top scorer).", fromTuples([
  ["Gonzalo Higuain", ["higuain"], 16], ["Francesco Totti", ["totti"], 18],
  ["Antonio Di Natale", ["di natale"], 20], ["Zlatan Ibrahimovic", ["zlatan", "ibrahimovic"], 14],
  ["Ciro Immobile", ["immobile"], 12], ["Luca Toni", ["toni"], 22],
  ["Andriy Shevchenko", ["shevchenko"], 24], ["Gabriel Batistuta", ["batistuta"], 19],
  ["Mauro Icardi", ["icardi"], 26], ["Romelu Lukaku", ["lukaku"], 17],
]));

add("bundesliga-torjager", "Name a player who has won the Bundesliga Torjägerkanone (top scorer).", fromTuples([
  ["Robert Lewandowski", ["lewandowski"], 8], ["Gerd Muller", ["muller"], 12],
  ["Klaus Fischer", ["fischer"], 28], ["Mario Gomez", ["gomez"], 20],
  ["Claudio Pizarro", ["pizarro"], 24], ["Pierre-Emerick Aubameyang", ["aubameyang"], 16],
  ["Erling Haaland", ["haaland"], 14], ["Harry Kane", ["kane"], 10],
  ["Vedad Ibisevic", ["ibisevic"], 30], ["Grafite", [], 32],
]));

add("ligue1-top-scorer", "Name a player who has been Ligue 1 top scorer.", fromTuples([
  ["Zlatan Ibrahimovic", ["zlatan", "ibrahimovic"], 12], ["Jean-Pierre Papin", ["papin"], 18],
  ["Pauleta", [], 20], ["Alexandre Lacazette", ["lacazette"], 22],
  ["Kylian Mbappe", ["mbappe"], 8], ["Edinson Cavani", ["cavani"], 14],
  ["Carlos Bianchi", ["bianchi"], 30], ["Sonny Anderson", ["anderson"], 26],
  ["Bafetimbi Gomis", ["gomis"], 28], ["Wisam Ben Yedder", ["ben yedder"], 24],
]));

add("eredivisie-top-scorer", "Name a player who has been Eredivisie top scorer.", fromTuples([
  ["Ruud van Nistelrooy", ["van nistelrooy"], 14], ["Luis Suarez", ["suarez"], 16],
  ["Klaas-Jan Huntelaar", ["huntelaar"], 20], ["Mateja Kezman", ["kezman"], 26],
  ["Romario", ["romário"], 18], ["Ronaldo", ["r9"], 22], ["Willy van der Kuijlen", ["van der kuijlen"], 32],
  ["Luuk de Jong", ["de jong"], 24], ["Sebastian Haller", ["haller"], 28],
]));

add("pl-assist-king-season", "Name a player who has finished a Premier League season as assist leader.", fromTuples([
  ["Kevin De Bruyne", ["de bruyne", "kdb"], 8], ["Thierry Henry", ["henry"], 14],
  ["Mesut Ozil", ["ozil", "özil"], 12], ["Cesc Fabregas", ["fabregas"], 16],
  ["Ryan Giggs", ["giggs"], 18], ["Eden Hazard", ["hazard"], 22],
  ["Mohamed Salah", ["salah"], 20], ["Bruno Fernandes", ["bruno"], 19],
  ["Harry Kane", ["kane"], 24], ["Leighton Baines", ["baines"], 30],
]));

add("champions-league-debutant-scorer", "Name a player who scored in their Champions League debut for a new club.", fromTuples([
  ["Cristiano Ronaldo", ["ronaldo", "cr7"], 16], ["Karim Benzema", ["benzema"], 20],
  ["Robert Lewandowski", ["lewandowski"], 18], ["Erling Haaland", ["haaland"], 12],
  ["Kylian Mbappe", ["mbappe"], 14], ["Harry Kane", ["kane"], 22],
]));

add("world-cup-group-exit-holder", "Name a previous World Cup winner that has exited at the group stage since 2002.", fromTuples([
  ["France", [], 14], ["Italy", [], 12], ["Spain", [], 16], ["Germany", [], 18],
  ["Argentina", [], 22], ["England", [], 28], // England not since 2002 as winner exit - they didn't win after 66
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "England");

add("ucl-comeback-finalist", "Name a club that overturned a 3+ goal first-leg deficit in a Champions League knockout tie.", fromTuples([
  ["Barcelona", ["barca"], 12], ["Liverpool", [], 14], ["Roma", ["as roma"], 16],
  ["Tottenham Hotspur", ["spurs"], 20], ["Paris Saint-Germain", ["psg"], 22],
  ["Manchester City", ["man city"], 24], ["Monaco", ["as monaco"], 28],
]));

add("pl- unbeaten-season", "Name a club that went a full Premier League season unbeaten.", fromTuples([
  ["Arsenal", [], 10],
]));

add("world-cup-host-africa", "Name an African nation that has hosted the FIFA World Cup.", fromTuples([
  ["South Africa", [], 10],
]));

add("world-cup-host-asia", "Name an Asian nation that has hosted the FIFA World Cup.", fromTuples([
  ["Japan", [], 12], ["South Korea", ["korea"], 14], ["Qatar", [], 10],
]));

add("pl-sunday-league-style", "Name a club that has played in all four top English divisions since 1992.", fromTuples([
  ["Leicester City", ["leicester"], 16], ["Wolverhampton Wanderers", ["wolves"], 18],
  ["Norwich City", ["norwich"], 20], ["Southampton", [], 22], ["Burnley", [], 24],
  ["Nottingham Forest", ["forest"], 14], ["Swansea City", ["swansea"], 28],
  ["Cardiff City", ["cardiff"], 30], ["Portsmouth", [], 26],
]));

add("fifa-ranking-number-one", "Name a nation that has been ranked number one in the FIFA men's world rankings.", fromTuples([
  ["Brazil", [], 8], ["Spain", [], 12], ["Germany", [], 14], ["Argentina", [], 10],
  ["France", [], 16], ["Belgium", [], 18], ["Italy", [], 20], ["Netherlands", ["holland"], 24],
]));

add("ballon-dor-african", "Name an African-born Ballon d'Or winner.", fromTuples([
  ["George Weah", ["weah"], 10],
]));

add("ucl-final-hattrick", "Name a player who scored a hat-trick in a European Cup or Champions League final.", fromTuples([
  ["Ferenc Puskas", ["puskas"], 14],
]));

add("world-cup-final-hattrick", "Name a player who scored a hat-trick in a World Cup final.", fromTuples([
  ["Geoff Hurst", ["hurst"], 10],
]));

add("pl-4-goals-game", "Name a player who has scored four or more goals in a single Premier League match.", fromTuples([
  ["Andy Cole", ["cole"], 16], ["Alan Shearer", ["shearer"], 14], ["Thierry Henry", ["henry"], 18],
  ["Dimitar Berbatov", ["berbatov"], 12], ["Sergio Aguero", ["aguero"], 20],
  ["Luis Suarez", ["suarez"], 15], ["Jermain Defoe", ["defoe"], 22],
  ["Ole Gunnar Solskjaer", ["solskjaer"], 26], ["Erling Haaland", ["haaland"], 10],
  ["Mohamed Salah", ["salah"], 17], ["Sonny Anderson", [], 40],
]));
bank[bank.length - 1].answers = bank[bank.length - 1].answers.filter((a) => a.label !== "Sonny Anderson");

add("fa-cup-replay-era", "Name a club that has won the FA Cup at the Millennium Stadium (Cardiff).", fromTuples([
  ["Arsenal", [], 12], ["Liverpool", [], 14], ["Chelsea", [], 16], ["Manchester United", ["man united"], 18],
  ["Portsmouth", [], 22], ["Wigan Athletic", ["wigan"], 24],
]));

add("champions-league-group-only", "Name a club that has reached a Champions League final without winning their group that season.", fromTuples([
  ["Chelsea", [], 14], ["Liverpool", [], 16], ["Tottenham Hotspur", ["spurs"], 18],
  ["Atletico Madrid", ["atletico"], 22], ["Manchester United", ["man united"], 24],
]));

// Clean duplicate Bale alias entry in ucl-final-scorer-since-2015
{
  const q = bank.find((x) => x.id === "ucl-final-scorer-since-2015");
  if (q) {
    const labels = new Set();
    q.answers = q.answers.filter((a) => {
      const key = a.label.toLowerCase();
      if (key === "bale") return false;
      if (labels.has(a.label)) return false;
      labels.add(a.label);
      return true;
    });
  }
}

// Fix id with space
const bad = bank.findIndex((q) => q.id.includes(" "));
if (bad >= 0) {
  bank[bad].id = bank[bad].id.replace(/\s+/g, "-");
}

writeFileSync(
  new URL("../src/data/extraQuestions.ts", import.meta.url),
  `import type { Question } from "./types";\n\n/** Large factual bank — generated; prefer objective multi-answer prompts. */\nexport const EXTRA_QUESTIONS: Question[] = ${JSON.stringify(bank, null, 2)};\n`,
);

console.log("questions:", bank.length);
console.log(
  "avg answers:",
  (bank.reduce((s, q) => s + q.answers.length, 0) / bank.length).toFixed(1),
);
console.log(
  "min answers:",
  Math.min(...bank.map((q) => q.answers.length)),
);
