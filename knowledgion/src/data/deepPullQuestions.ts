import type { Question } from "./types";

/** Deep-pull prompts: easy to answer, scored by how rare the pick is. */
export const DEEP_PULL_QUESTIONS: Question[] = [
  {
    "id": "deep-everton",
    "prompt": "Name a player who has played for Everton.",
    "answers": [
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 8
      },
      {
        "label": "Dixie Dean",
        "aliases": [
          "dean",
          "dixie dean"
        ],
        "weight": 28
      },
      {
        "label": "Duncan Ferguson",
        "aliases": [
          "ferguson",
          "duncan ferguson"
        ],
        "weight": 18
      },
      {
        "label": "Tim Cahill",
        "aliases": [
          "cahill",
          "tim cahill"
        ],
        "weight": 16
      },
      {
        "label": "Leighton Baines",
        "aliases": [
          "baines",
          "leighton baines"
        ],
        "weight": 14
      },
      {
        "label": "Seamus Coleman",
        "aliases": [
          "coleman",
          "seamus coleman"
        ],
        "weight": 15
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "lukaku",
          "romelu lukaku"
        ],
        "weight": 10
      },
      {
        "label": "Ross Barkley",
        "aliases": [
          "barkley",
          "ross barkley"
        ],
        "weight": 20
      },
      {
        "label": "Phil Jagielka",
        "aliases": [
          "jagielka",
          "phil jagielka"
        ],
        "weight": 22
      },
      {
        "label": "Gareth Barry",
        "aliases": [
          "barry",
          "gareth barry"
        ],
        "weight": 24
      },
      {
        "label": "Kevin Mirallas",
        "aliases": [
          "mirallas",
          "kevin mirallas"
        ],
        "weight": 30
      },
      {
        "label": "Steven Pienaar",
        "aliases": [
          "pienaar",
          "steven pienaar"
        ],
        "weight": 26
      },
      {
        "label": "James McFadden",
        "aliases": [
          "mcfadden",
          "james mcfadden"
        ],
        "weight": 32
      },
      {
        "label": "Mikel Arteta",
        "aliases": [
          "arteta",
          "mikel arteta"
        ],
        "weight": 19
      },
      {
        "label": "Thomas Gravesen",
        "aliases": [
          "gravesen",
          "thomas gravesen"
        ],
        "weight": 34
      },
      {
        "label": "Dominic Calvert-Lewin",
        "aliases": [
          "calvert lewin",
          "dcl",
          "dominic calvert-lewin",
          "calvert-lewin"
        ],
        "weight": 12
      },
      {
        "label": "Jordan Pickford",
        "aliases": [
          "pickford",
          "jordan pickford"
        ],
        "weight": 13
      },
      {
        "label": "Richarlison",
        "aliases": [
          "richarlison"
        ],
        "weight": 17
      },
      {
        "label": "Andre Gomes",
        "aliases": [
          "gomes",
          "andre gomes"
        ],
        "weight": 33
      },
      {
        "label": "Abdoulaye Doucoure",
        "aliases": [
          "doucoure",
          "abdoulaye doucoure"
        ],
        "weight": 25
      },
      {
        "label": "James Tarkowski",
        "aliases": [
          "tarkowski",
          "james tarkowski"
        ],
        "weight": 21
      },
      {
        "label": "Idrissa Gueye",
        "aliases": [
          "gueye",
          "idrissa gueye"
        ],
        "weight": 29
      },
      {
        "label": "Leon Osman",
        "aliases": [
          "osman",
          "leon osman"
        ],
        "weight": 31
      },
      {
        "label": "Tony Hibbert",
        "aliases": [
          "hibbert",
          "tony hibbert"
        ],
        "weight": 38
      },
      {
        "label": "Neville Southall",
        "aliases": [
          "southall",
          "neville southall"
        ],
        "weight": 27
      },
      {
        "label": "Gary Speed",
        "aliases": [
          "speed",
          "gary speed"
        ],
        "weight": 23
      },
      {
        "label": "Andy Johnson",
        "aliases": [
          "johnson",
          "andy johnson"
        ],
        "weight": 35
      },
      {
        "label": "Yakubu",
        "aliases": [
          "yakubu ayegbeni",
          "yakubu"
        ],
        "weight": 36
      },
      {
        "label": "Marouane Fellaini",
        "aliases": [
          "fellaini",
          "marouane fellaini"
        ],
        "weight": 11
      }
    ]
  },
  {
    "id": "deep-arsenal",
    "prompt": "Name a player who has played for Arsenal.",
    "answers": [
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 8
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp",
          "dennis bergkamp"
        ],
        "weight": 10
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira",
          "patrick vieira"
        ],
        "weight": 12
      },
      {
        "label": "Robert Pires",
        "aliases": [
          "pires",
          "robert pires"
        ],
        "weight": 16
      },
      {
        "label": "Tony Adams",
        "aliases": [
          "adams",
          "tony adams"
        ],
        "weight": 18
      },
      {
        "label": "Ian Wright",
        "aliases": [
          "wright",
          "ian wright"
        ],
        "weight": 14
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 11
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
        ],
        "weight": 13
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ash cole",
          "ashley cole",
          "cole"
        ],
        "weight": 20
      },
      {
        "label": "Sol Campbell",
        "aliases": [
          "campbell",
          "sol campbell"
        ],
        "weight": 22
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "özil",
          "mesut ozil"
        ],
        "weight": 15
      },
      {
        "label": "Alexis Sanchez",
        "aliases": [
          "alexis",
          "alexis sanchez",
          "sanchez"
        ],
        "weight": 17
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "auba",
          "pierre-emerick aubameyang"
        ],
        "weight": 19
      },
      {
        "label": "Bukayo Saka",
        "aliases": [
          "saka",
          "bukayo saka"
        ],
        "weight": 9
      },
      {
        "label": "Martin Odegaard",
        "aliases": [
          "odegaard",
          "martin odegaard"
        ],
        "weight": 14
      },
      {
        "label": "William Saliba",
        "aliases": [
          "saliba",
          "william saliba"
        ],
        "weight": 21
      },
      {
        "label": "Gabriel Jesus",
        "aliases": [
          "jesus",
          "gabriel jesus"
        ],
        "weight": 23
      },
      {
        "label": "Aaron Ramsey",
        "aliases": [
          "ramsey",
          "aaron ramsey"
        ],
        "weight": 24
      },
      {
        "label": "Theo Walcott",
        "aliases": [
          "walcott",
          "theo walcott"
        ],
        "weight": 25
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "giroud",
          "olivier giroud"
        ],
        "weight": 26
      },
      {
        "label": "Santi Cazorla",
        "aliases": [
          "cazorla",
          "santi cazorla"
        ],
        "weight": 27
      },
      {
        "label": "Tomas Rosicky",
        "aliases": [
          "rosicky",
          "tomas rosicky"
        ],
        "weight": 32
      },
      {
        "label": "Andrey Arshavin",
        "aliases": [
          "arshavin",
          "andrey arshavin"
        ],
        "weight": 30
      },
      {
        "label": "Emmanuel Adebayor",
        "aliases": [
          "adebayor",
          "emmanuel adebayor"
        ],
        "weight": 28
      },
      {
        "label": "Kolo Toure",
        "aliases": [
          "kolo",
          "kolo toure",
          "toure"
        ],
        "weight": 29
      },
      {
        "label": "Lauren",
        "aliases": [
          "lauren etame",
          "lauren"
        ],
        "weight": 36
      },
      {
        "label": "Nigel Winterburn",
        "aliases": [
          "winterburn",
          "nigel winterburn"
        ],
        "weight": 34
      },
      {
        "label": "Lee Dixon",
        "aliases": [
          "dixon",
          "lee dixon"
        ],
        "weight": 31
      },
      {
        "label": "David Seaman",
        "aliases": [
          "seaman",
          "david seaman"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "deep-chelsea",
    "prompt": "Name a player who has played for Chelsea.",
    "answers": [
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 8
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry",
          "john terry"
        ],
        "weight": 10
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 9
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "hazard",
          "eden hazard"
        ],
        "weight": 11
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech"
        ],
        "weight": 14
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ash cole",
          "ashley cole",
          "cole"
        ],
        "weight": 16
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "ngolo kante",
          "n'golo kante"
        ],
        "weight": 12
      },
      {
        "label": "Michael Essien",
        "aliases": [
          "essien",
          "michael essien"
        ],
        "weight": 20
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 22
      },
      {
        "label": "Joe Cole",
        "aliases": [
          "joe cole",
          "cole"
        ],
        "weight": 24
      },
      {
        "label": "Diego Costa",
        "aliases": [
          "costa",
          "diego costa"
        ],
        "weight": 18
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 26
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "anelka",
          "nicolas anelka"
        ],
        "weight": 28
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 19
      },
      {
        "label": "Cesar Azpilicueta",
        "aliases": [
          "azpilicueta",
          "cesar azpilicueta"
        ],
        "weight": 15
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "thiago silva",
          "silva"
        ],
        "weight": 17
      },
      {
        "label": "Mason Mount",
        "aliases": [
          "mount",
          "mason mount"
        ],
        "weight": 21
      },
      {
        "label": "Reece James",
        "aliases": [
          "james",
          "reece james"
        ],
        "weight": 23
      },
      {
        "label": "Cole Palmer",
        "aliases": [
          "palmer",
          "cole palmer"
        ],
        "weight": 13
      },
      {
        "label": "Kai Havertz",
        "aliases": [
          "havertz",
          "kai havertz"
        ],
        "weight": 25
      },
      {
        "label": "Timo Werner",
        "aliases": [
          "werner",
          "timo werner"
        ],
        "weight": 30
      },
      {
        "label": "Christian Pulisic",
        "aliases": [
          "pulisic",
          "christian pulisic"
        ],
        "weight": 27
      },
      {
        "label": "Branislav Ivanovic",
        "aliases": [
          "ivanovic",
          "branislav ivanovic"
        ],
        "weight": 29
      },
      {
        "label": "Gary Cahill",
        "aliases": [
          "cahill",
          "gary cahill"
        ],
        "weight": 31
      },
      {
        "label": "Ramires",
        "aliases": [
          "ramires"
        ],
        "weight": 32
      },
      {
        "label": "Oscar",
        "aliases": [
          "oscar dos santos",
          "oscar"
        ],
        "weight": 33
      },
      {
        "label": "Willian",
        "aliases": [
          "willian"
        ],
        "weight": 28
      },
      {
        "label": "Ricardo Carvalho",
        "aliases": [
          "carvalho",
          "ricardo carvalho"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "deep-liverpool",
    "prompt": "Name a player who has played for Liverpool.",
    "answers": [
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard",
          "steven gerrard"
        ],
        "weight": 8
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 9
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish",
          "kenny dalglish"
        ],
        "weight": 14
      },
      {
        "label": "Ian Rush",
        "aliases": [
          "rush",
          "ian rush"
        ],
        "weight": 16
      },
      {
        "label": "Jamie Carragher",
        "aliases": [
          "carragher",
          "jamie carragher"
        ],
        "weight": 18
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "vvd",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 10
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 12
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 15
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 17
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 13
      },
      {
        "label": "Roberto Firmino",
        "aliases": [
          "firmino",
          "roberto firmino"
        ],
        "weight": 19
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "henderson",
          "jordan henderson"
        ],
        "weight": 20
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent",
          "taa",
          "trent alexander-arnold",
          "alexander-arnold"
        ],
        "weight": 11
      },
      {
        "label": "Andrew Robertson",
        "aliases": [
          "robertson",
          "andrew robertson"
        ],
        "weight": 14
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker",
          "alisson"
        ],
        "weight": 16
      },
      {
        "label": "Philippe Coutinho",
        "aliases": [
          "coutinho",
          "philippe coutinho"
        ],
        "weight": 22
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 21
      },
      {
        "label": "Dirk Kuyt",
        "aliases": [
          "kuyt",
          "dirk kuyt"
        ],
        "weight": 26
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "reina",
          "pepe reina"
        ],
        "weight": 28
      },
      {
        "label": "Daniel Agger",
        "aliases": [
          "agger",
          "daniel agger"
        ],
        "weight": 30
      },
      {
        "label": "Lucas Leiva",
        "aliases": [
          "lucas",
          "lucas leiva",
          "leiva"
        ],
        "weight": 32
      },
      {
        "label": "Martin Skrtel",
        "aliases": [
          "skrtel",
          "martin skrtel"
        ],
        "weight": 31
      },
      {
        "label": "Sami Hyypia",
        "aliases": [
          "hyypia",
          "sami hyypia"
        ],
        "weight": 29
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler",
          "robbie fowler"
        ],
        "weight": 18
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 20
      },
      {
        "label": "John Barnes",
        "aliases": [
          "barnes",
          "john barnes"
        ],
        "weight": 24
      },
      {
        "label": "Steve McManaman",
        "aliases": [
          "mcmanaman",
          "steve mcmanaman"
        ],
        "weight": 33
      },
      {
        "label": "Jamie Redknapp",
        "aliases": [
          "redknapp",
          "jamie redknapp"
        ],
        "weight": 34
      },
      {
        "label": "Divock Origi",
        "aliases": [
          "origi",
          "divock origi"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "deep-man-utd",
    "prompt": "Name a player who has played for Manchester United.",
    "answers": [
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 8
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 9
      },
      {
        "label": "Ryan Giggs",
        "aliases": [
          "giggs",
          "ryan giggs"
        ],
        "weight": 10
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "scholes",
          "paul scholes"
        ],
        "weight": 12
      },
      {
        "label": "Roy Keane",
        "aliases": [
          "keane",
          "roy keane"
        ],
        "weight": 14
      },
      {
        "label": "Eric Cantona",
        "aliases": [
          "cantona",
          "eric cantona"
        ],
        "weight": 16
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 11
      },
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "solskjaer",
          "ole gunnar solskjaer"
        ],
        "weight": 20
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy",
          "ruud van nistelrooy",
          "nistelrooy"
        ],
        "weight": 15
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 13
      },
      {
        "label": "Nemanja Vidic",
        "aliases": [
          "vidic",
          "nemanja vidic"
        ],
        "weight": 18
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "neville",
          "gary neville"
        ],
        "weight": 19
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel",
          "peter schmeichel"
        ],
        "weight": 17
      },
      {
        "label": "Bruno Fernandes",
        "aliases": [
          "bruno",
          "bruno fernandes",
          "fernandes"
        ],
        "weight": 12
      },
      {
        "label": "Marcus Rashford",
        "aliases": [
          "rashford",
          "marcus rashford"
        ],
        "weight": 14
      },
      {
        "label": "Anthony Martial",
        "aliases": [
          "martial",
          "anthony martial"
        ],
        "weight": 26
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 24
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
        ],
        "weight": 16
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov",
          "dimitar berbatov"
        ],
        "weight": 22
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 21
      },
      {
        "label": "Patrice Evra",
        "aliases": [
          "evra",
          "patrice evra"
        ],
        "weight": 23
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar",
          "edwin van der sar",
          "sar"
        ],
        "weight": 20
      },
      {
        "label": "Nani",
        "aliases": [
          "nani"
        ],
        "weight": 28
      },
      {
        "label": "Anderson",
        "aliases": [
          "anderson"
        ],
        "weight": 34
      },
      {
        "label": "Park Ji-sung",
        "aliases": [
          "park",
          "ji sung",
          "park ji-sung",
          "ji-sung"
        ],
        "weight": 27
      },
      {
        "label": "Michael Carrick",
        "aliases": [
          "carrick",
          "michael carrick"
        ],
        "weight": 25
      },
      {
        "label": "Phil Neville",
        "aliases": [
          "phil neville",
          "neville"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "deep-man-city",
    "prompt": "Name a player who has played for Manchester City.",
    "answers": [
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland",
          "erling haaland"
        ],
        "weight": 8
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb",
          "kevin de bruyne",
          "bruyne"
        ],
        "weight": 9
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 10
      },
      {
        "label": "David Silva",
        "aliases": [
          "silva",
          "david silva"
        ],
        "weight": 12
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "yaya",
          "yaya toure",
          "toure"
        ],
        "weight": 14
      },
      {
        "label": "Vincent Kompany",
        "aliases": [
          "kompany",
          "vincent kompany"
        ],
        "weight": 16
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden",
          "phil foden"
        ],
        "weight": 11
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodrigo hernandez",
          "rodri"
        ],
        "weight": 13
      },
      {
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo",
          "bernardo silva",
          "silva"
        ],
        "weight": 15
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 14
      },
      {
        "label": "Fernandinho",
        "aliases": [
          "fernandinho"
        ],
        "weight": 20
      },
      {
        "label": "Ederson",
        "aliases": [
          "ederson"
        ],
        "weight": 18
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "walker",
          "kyle walker"
        ],
        "weight": 17
      },
      {
        "label": "John Stones",
        "aliases": [
          "stones",
          "john stones"
        ],
        "weight": 22
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan",
          "ilkay gundogan"
        ],
        "weight": 16
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish",
          "jack grealish"
        ],
        "weight": 19
      },
      {
        "label": "Ruben Dias",
        "aliases": [
          "dias",
          "ruben dias"
        ],
        "weight": 21
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 24
      },
      {
        "label": "Mario Balotelli",
        "aliases": [
          "balotelli",
          "mario balotelli"
        ],
        "weight": 26
      },
      {
        "label": "Samir Nasri",
        "aliases": [
          "nasri",
          "samir nasri"
        ],
        "weight": 28
      },
      {
        "label": "Joe Hart",
        "aliases": [
          "hart",
          "joe hart"
        ],
        "weight": 25
      },
      {
        "label": "Shaun Wright-Phillips",
        "aliases": [
          "wright phillips",
          "shaun wright-phillips",
          "wright-phillips"
        ],
        "weight": 32
      },
      {
        "label": "Craig Bellamy",
        "aliases": [
          "bellamy",
          "craig bellamy"
        ],
        "weight": 30
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "anelka",
          "nicolas anelka"
        ],
        "weight": 27
      },
      {
        "label": "Robinho",
        "aliases": [
          "robinho"
        ],
        "weight": 29
      },
      {
        "label": "Pablo Zabaleta",
        "aliases": [
          "zabaleta",
          "pablo zabaleta"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "deep-spurs",
    "prompt": "Name a player who has played for Tottenham Hotspur.",
    "answers": [
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 8
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son",
          "son heung-min",
          "heung-min"
        ],
        "weight": 9
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale",
          "gareth bale"
        ],
        "weight": 10
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 12
      },
      {
        "label": "Christian Eriksen",
        "aliases": [
          "eriksen",
          "christian eriksen"
        ],
        "weight": 14
      },
      {
        "label": "Dele Alli",
        "aliases": [
          "dele",
          "dele alli",
          "alli"
        ],
        "weight": 16
      },
      {
        "label": "Hugo Lloris",
        "aliases": [
          "lloris",
          "hugo lloris"
        ],
        "weight": 15
      },
      {
        "label": "Ledley King",
        "aliases": [
          "king",
          "ledley king"
        ],
        "weight": 22
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov",
          "dimitar berbatov"
        ],
        "weight": 18
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "keane",
          "robbie keane"
        ],
        "weight": 20
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe",
          "jermain defoe"
        ],
        "weight": 17
      },
      {
        "label": "Glenn Hoddle",
        "aliases": [
          "hoddle",
          "glenn hoddle"
        ],
        "weight": 26
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham",
          "teddy sheringham"
        ],
        "weight": 24
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "klinsmann",
          "jurgen klinsmann"
        ],
        "weight": 28
      },
      {
        "label": "David Ginola",
        "aliases": [
          "ginola",
          "david ginola"
        ],
        "weight": 30
      },
      {
        "label": "Rafael van der Vaart",
        "aliases": [
          "van der vaart",
          "rafael van der vaart",
          "vaart"
        ],
        "weight": 27
      },
      {
        "label": "Aaron Lennon",
        "aliases": [
          "lennon",
          "aaron lennon"
        ],
        "weight": 29
      },
      {
        "label": "Michael Dawson",
        "aliases": [
          "dawson",
          "michael dawson"
        ],
        "weight": 31
      },
      {
        "label": "Jan Vertonghen",
        "aliases": [
          "vertonghen",
          "jan vertonghen"
        ],
        "weight": 21
      },
      {
        "label": "Toby Alderweireld",
        "aliases": [
          "alderweireld",
          "toby alderweireld"
        ],
        "weight": 23
      },
      {
        "label": "Mousa Dembele",
        "aliases": [
          "dembele",
          "mousa dembele"
        ],
        "weight": 25
      },
      {
        "label": "Richarlison",
        "aliases": [
          "richarlison"
        ],
        "weight": 19
      },
      {
        "label": "James Maddison",
        "aliases": [
          "maddison",
          "james maddison"
        ],
        "weight": 13
      },
      {
        "label": "Yves Bissouma",
        "aliases": [
          "bissouma",
          "yves bissouma"
        ],
        "weight": 32
      },
      {
        "label": "Cristian Romero",
        "aliases": [
          "romero",
          "cristian romero"
        ],
        "weight": 18
      },
      {
        "label": "Pedro Porro",
        "aliases": [
          "porro",
          "pedro porro"
        ],
        "weight": 33
      },
      {
        "label": "Brennan Johnson",
        "aliases": [
          "johnson",
          "brennan johnson"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "deep-newcastle",
    "prompt": "Name a player who has played for Newcastle United.",
    "answers": [
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 8
      },
      {
        "label": "Peter Beardsley",
        "aliases": [
          "beardsley",
          "peter beardsley"
        ],
        "weight": 18
      },
      {
        "label": "Kevin Keegan",
        "aliases": [
          "keegan",
          "kevin keegan"
        ],
        "weight": 20
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole",
          "andy cole"
        ],
        "weight": 16
      },
      {
        "label": "Shay Given",
        "aliases": [
          "given",
          "shay given"
        ],
        "weight": 22
      },
      {
        "label": "Nolberto Solano",
        "aliases": [
          "solano",
          "nolberto solano"
        ],
        "weight": 24
      },
      {
        "label": "Craig Bellamy",
        "aliases": [
          "bellamy",
          "craig bellamy"
        ],
        "weight": 26
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 14
      },
      {
        "label": "Papiss Cisse",
        "aliases": [
          "cisse",
          "papiss cisse"
        ],
        "weight": 28
      },
      {
        "label": "Yohan Cabaye",
        "aliases": [
          "cabaye",
          "yohan cabaye"
        ],
        "weight": 27
      },
      {
        "label": "Fabricio Coloccini",
        "aliases": [
          "coloccini",
          "fabricio coloccini"
        ],
        "weight": 30
      },
      {
        "label": "Jonas Gutierrez",
        "aliases": [
          "gutierrez",
          "jonas gutierrez"
        ],
        "weight": 32
      },
      {
        "label": "Callum Wilson",
        "aliases": [
          "wilson",
          "callum wilson"
        ],
        "weight": 15
      },
      {
        "label": "Allan Saint-Maximin",
        "aliases": [
          "saint maximin",
          "asm",
          "allan saint-maximin",
          "saint-maximin"
        ],
        "weight": 17
      },
      {
        "label": "Bruno Guimaraes",
        "aliases": [
          "guimaraes",
          "bruno guimaraes"
        ],
        "weight": 12
      },
      {
        "label": "Kieran Trippier",
        "aliases": [
          "trippier",
          "kieran trippier"
        ],
        "weight": 13
      },
      {
        "label": "Alexander Isak",
        "aliases": [
          "isak",
          "alexander isak"
        ],
        "weight": 10
      },
      {
        "label": "Miguel Almiron",
        "aliases": [
          "almiron",
          "miguel almiron"
        ],
        "weight": 19
      },
      {
        "label": "Joelinton",
        "aliases": [
          "joelinton"
        ],
        "weight": 21
      },
      {
        "label": "Sven Botman",
        "aliases": [
          "botman",
          "sven botman"
        ],
        "weight": 25
      },
      {
        "label": "Nick Pope",
        "aliases": [
          "pope",
          "nick pope"
        ],
        "weight": 23
      },
      {
        "label": "Anthony Gordon",
        "aliases": [
          "gordon",
          "anthony gordon"
        ],
        "weight": 16
      },
      {
        "label": "Hatem Ben Arfa",
        "aliases": [
          "ben arfa",
          "hatem ben arfa",
          "arfa"
        ],
        "weight": 29
      },
      {
        "label": "Obafemi Martins",
        "aliases": [
          "martins",
          "obafemi martins"
        ],
        "weight": 31
      },
      {
        "label": "Demba Ba",
        "aliases": [
          "ba",
          "demba ba"
        ],
        "weight": 20
      },
      {
        "label": "Cheick Tiote",
        "aliases": [
          "tiote",
          "cheick tiote"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "deep-west-ham",
    "prompt": "Name a player who has played for West Ham United.",
    "answers": [
      {
        "label": "Bobby Moore",
        "aliases": [
          "moore",
          "bobby moore"
        ],
        "weight": 18
      },
      {
        "label": "Paolo Di Canio",
        "aliases": [
          "di canio",
          "paolo di canio",
          "canio"
        ],
        "weight": 20
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 14
      },
      {
        "label": "Joe Cole",
        "aliases": [
          "joe cole",
          "cole"
        ],
        "weight": 16
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 15
      },
      {
        "label": "Michael Carrick",
        "aliases": [
          "carrick",
          "michael carrick"
        ],
        "weight": 22
      },
      {
        "label": "Mark Noble",
        "aliases": [
          "noble",
          "mark noble"
        ],
        "weight": 12
      },
      {
        "label": "Declan Rice",
        "aliases": [
          "rice",
          "declan rice"
        ],
        "weight": 10
      },
      {
        "label": "Michail Antonio",
        "aliases": [
          "antonio",
          "michail antonio"
        ],
        "weight": 14
      },
      {
        "label": "Jarrod Bowen",
        "aliases": [
          "bowen",
          "jarrod bowen"
        ],
        "weight": 11
      },
      {
        "label": "Lucas Paqueta",
        "aliases": [
          "paqueta",
          "lucas paqueta"
        ],
        "weight": 17
      },
      {
        "label": "Kurt Zouma",
        "aliases": [
          "zouma",
          "kurt zouma"
        ],
        "weight": 24
      },
      {
        "label": "Tomas Soucek",
        "aliases": [
          "soucek",
          "tomas soucek"
        ],
        "weight": 19
      },
      {
        "label": "Aaron Cresswell",
        "aliases": [
          "cresswell",
          "aaron cresswell"
        ],
        "weight": 26
      },
      {
        "label": "Winston Reid",
        "aliases": [
          "reid",
          "winston reid"
        ],
        "weight": 32
      },
      {
        "label": "Andy Carroll",
        "aliases": [
          "carroll",
          "andy carroll"
        ],
        "weight": 23
      },
      {
        "label": "Dimitri Payet",
        "aliases": [
          "payet",
          "dimitri payet"
        ],
        "weight": 13
      },
      {
        "label": "Manuel Lanzini",
        "aliases": [
          "lanzini",
          "manuel lanzini"
        ],
        "weight": 25
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 12
      },
      {
        "label": "Javier Hernandez",
        "aliases": [
          "chicharito",
          "javier hernandez",
          "hernandez"
        ],
        "weight": 28
      },
      {
        "label": "Scott Parker",
        "aliases": [
          "parker",
          "scott parker"
        ],
        "weight": 27
      },
      {
        "label": "Trevor Brooking",
        "aliases": [
          "brooking",
          "trevor brooking"
        ],
        "weight": 30
      },
      {
        "label": "Paulo Futre",
        "aliases": [
          "futre",
          "paulo futre"
        ],
        "weight": 36
      },
      {
        "label": "Freddie Sears",
        "aliases": [
          "sears",
          "freddie sears"
        ],
        "weight": 38
      },
      {
        "label": "Craig Dawson",
        "aliases": [
          "dawson",
          "craig dawson"
        ],
        "weight": 29
      },
      {
        "label": "Nayef Aguerd",
        "aliases": [
          "aguerd",
          "nayef aguerd"
        ],
        "weight": 31
      },
      {
        "label": "Emerson Palmieri",
        "aliases": [
          "emerson",
          "emerson palmieri",
          "palmieri"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "deep-villa",
    "prompt": "Name a player who has played for Aston Villa.",
    "answers": [
      {
        "label": "Paul McGrath",
        "aliases": [
          "mcgrath",
          "paul mcgrath"
        ],
        "weight": 22
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "yorke",
          "dwight yorke"
        ],
        "weight": 16
      },
      {
        "label": "Gareth Barry",
        "aliases": [
          "barry",
          "gareth barry"
        ],
        "weight": 14
      },
      {
        "label": "James Milner",
        "aliases": [
          "milner",
          "james milner"
        ],
        "weight": 18
      },
      {
        "label": "Gabriel Agbonlahor",
        "aliases": [
          "agbonlahor",
          "gabriel agbonlahor"
        ],
        "weight": 20
      },
      {
        "label": "Stiliyan Petrov",
        "aliases": [
          "petrov",
          "stiliyan petrov"
        ],
        "weight": 26
      },
      {
        "label": "Ashley Young",
        "aliases": [
          "young",
          "ashley young"
        ],
        "weight": 15
      },
      {
        "label": "John Carew",
        "aliases": [
          "carew",
          "john carew"
        ],
        "weight": 28
      },
      {
        "label": "Juan Pablo Angel",
        "aliases": [
          "angel",
          "juan pablo angel"
        ],
        "weight": 30
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish",
          "jack grealish"
        ],
        "weight": 8
      },
      {
        "label": "Ollie Watkins",
        "aliases": [
          "watkins",
          "ollie watkins"
        ],
        "weight": 10
      },
      {
        "label": "Emiliano Martinez",
        "aliases": [
          "martinez",
          "dibu",
          "emiliano martinez"
        ],
        "weight": 12
      },
      {
        "label": "John McGinn",
        "aliases": [
          "mcginn",
          "john mcginn"
        ],
        "weight": 14
      },
      {
        "label": "Douglas Luiz",
        "aliases": [
          "douglas luiz",
          "luiz"
        ],
        "weight": 22
      },
      {
        "label": "Tyrone Mings",
        "aliases": [
          "mings",
          "tyrone mings"
        ],
        "weight": 24
      },
      {
        "label": "Ezri Konsa",
        "aliases": [
          "konsa",
          "ezri konsa"
        ],
        "weight": 25
      },
      {
        "label": "Boubacar Kamara",
        "aliases": [
          "kamara",
          "boubacar kamara"
        ],
        "weight": 23
      },
      {
        "label": "Leon Bailey",
        "aliases": [
          "bailey",
          "leon bailey"
        ],
        "weight": 21
      },
      {
        "label": "Moussa Diaby",
        "aliases": [
          "diaby",
          "moussa diaby"
        ],
        "weight": 27
      },
      {
        "label": "Youri Tielemans",
        "aliases": [
          "tielemans",
          "youri tielemans"
        ],
        "weight": 19
      },
      {
        "label": "Pau Torres",
        "aliases": [
          "pau",
          "pau torres",
          "torres"
        ],
        "weight": 26
      },
      {
        "label": "Christian Dailly",
        "aliases": [
          "dailly",
          "christian dailly"
        ],
        "weight": 36
      },
      {
        "label": "Darius Vassell",
        "aliases": [
          "vassell",
          "darius vassell"
        ],
        "weight": 32
      },
      {
        "label": "Lee Hendrie",
        "aliases": [
          "hendrie",
          "lee hendrie"
        ],
        "weight": 34
      },
      {
        "label": "Mark Draper",
        "aliases": [
          "draper",
          "mark draper"
        ],
        "weight": 38
      },
      {
        "label": "Nigel Spink",
        "aliases": [
          "spink",
          "nigel spink"
        ],
        "weight": 35
      },
      {
        "label": "Dean Smith",
        "aliases": [
          "smith",
          "dean smith"
        ],
        "weight": 40
      }
    ]
  },
  {
    "id": "deep-leicester",
    "prompt": "Name a player who has played for Leicester City.",
    "answers": [
      {
        "label": "Jamie Vardy",
        "aliases": [
          "vardy",
          "jamie vardy"
        ],
        "weight": 8
      },
      {
        "label": "Riyad Mahrez",
        "aliases": [
          "mahrez",
          "riyad mahrez"
        ],
        "weight": 10
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "n'golo kante"
        ],
        "weight": 9
      },
      {
        "label": "Wes Morgan",
        "aliases": [
          "morgan",
          "wes morgan"
        ],
        "weight": 16
      },
      {
        "label": "Kasper Schmeichel",
        "aliases": [
          "schmeichel",
          "kasper schmeichel"
        ],
        "weight": 12
      },
      {
        "label": "Shinji Okazaki",
        "aliases": [
          "okazaki",
          "shinji okazaki"
        ],
        "weight": 22
      },
      {
        "label": "Christian Fuchs",
        "aliases": [
          "fuchs",
          "christian fuchs"
        ],
        "weight": 26
      },
      {
        "label": "Danny Drinkwater",
        "aliases": [
          "drinkwater",
          "danny drinkwater"
        ],
        "weight": 20
      },
      {
        "label": "Marc Albrighton",
        "aliases": [
          "albrighton",
          "marc albrighton"
        ],
        "weight": 18
      },
      {
        "label": "Harry Maguire",
        "aliases": [
          "maguire",
          "harry maguire"
        ],
        "weight": 14
      },
      {
        "label": "Wilfred Ndidi",
        "aliases": [
          "ndidi",
          "wilfred ndidi"
        ],
        "weight": 19
      },
      {
        "label": "James Maddison",
        "aliases": [
          "maddison",
          "james maddison"
        ],
        "weight": 11
      },
      {
        "label": "Harvey Barnes",
        "aliases": [
          "barnes",
          "harvey barnes"
        ],
        "weight": 17
      },
      {
        "label": "Youri Tielemans",
        "aliases": [
          "tielemans",
          "youri tielemans"
        ],
        "weight": 15
      },
      {
        "label": "Andy King",
        "aliases": [
          "king",
          "andy king"
        ],
        "weight": 28
      },
      {
        "label": "Robert Huth",
        "aliases": [
          "huth",
          "robert huth"
        ],
        "weight": 24
      },
      {
        "label": "Leonardo Ulloa",
        "aliases": [
          "ulloa",
          "leonardo ulloa"
        ],
        "weight": 30
      },
      {
        "label": "Islam Slimani",
        "aliases": [
          "slimani",
          "islam slimani"
        ],
        "weight": 32
      },
      {
        "label": "Demarai Gray",
        "aliases": [
          "gray",
          "demarai gray"
        ],
        "weight": 27
      },
      {
        "label": "Ben Chilwell",
        "aliases": [
          "chilwell",
          "ben chilwell"
        ],
        "weight": 21
      },
      {
        "label": "Ricardo Pereira",
        "aliases": [
          "ricardo",
          "ricardo pereira",
          "pereira"
        ],
        "weight": 23
      },
      {
        "label": "Kelechi Iheanacho",
        "aliases": [
          "iheanacho",
          "kelechi iheanacho"
        ],
        "weight": 20
      },
      {
        "label": "Patson Daka",
        "aliases": [
          "daka",
          "patson daka"
        ],
        "weight": 29
      },
      {
        "label": "Timothy Castagne",
        "aliases": [
          "castagne",
          "timothy castagne"
        ],
        "weight": 31
      },
      {
        "label": "Caglar Soyuncu",
        "aliases": [
          "soyuncu",
          "caglar soyuncu"
        ],
        "weight": 33
      },
      {
        "label": "Jonny Evans",
        "aliases": [
          "evans",
          "jonny evans"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "deep-southampton",
    "prompt": "Name a player who has played for Southampton.",
    "answers": [
      {
        "label": "Matt Le Tissier",
        "aliases": [
          "le tissier",
          "matt le tissier",
          "tissier"
        ],
        "weight": 10
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 12
      },
      {
        "label": "Theo Walcott",
        "aliases": [
          "walcott",
          "theo walcott"
        ],
        "weight": 16
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale",
          "gareth bale"
        ],
        "weight": 14
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "vvd",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 11
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 13
      },
      {
        "label": "Adam Lallana",
        "aliases": [
          "lallana",
          "adam lallana"
        ],
        "weight": 15
      },
      {
        "label": "Rickie Lambert",
        "aliases": [
          "lambert",
          "rickie lambert"
        ],
        "weight": 18
      },
      {
        "label": "Jay Rodriguez",
        "aliases": [
          "rodriguez",
          "jay rodriguez"
        ],
        "weight": 24
      },
      {
        "label": "James Ward-Prowse",
        "aliases": [
          "ward prowse",
          "jwp",
          "james ward-prowse",
          "ward-prowse"
        ],
        "weight": 12
      },
      {
        "label": "Nathan Redmond",
        "aliases": [
          "redmond",
          "nathan redmond"
        ],
        "weight": 22
      },
      {
        "label": "Pierre-Emile Hojbjerg",
        "aliases": [
          "hojbjerg",
          "pierre-emile hojbjerg"
        ],
        "weight": 20
      },
      {
        "label": "Dusan Tadic",
        "aliases": [
          "tadic",
          "dusan tadic"
        ],
        "weight": 19
      },
      {
        "label": "Maya Yoshida",
        "aliases": [
          "yoshida",
          "maya yoshida"
        ],
        "weight": 28
      },
      {
        "label": "Fraser Forster",
        "aliases": [
          "forster",
          "fraser forster"
        ],
        "weight": 26
      },
      {
        "label": "Jose Fonte",
        "aliases": [
          "fonte",
          "jose fonte"
        ],
        "weight": 25
      },
      {
        "label": "Oriol Romeu",
        "aliases": [
          "romeu",
          "oriol romeu"
        ],
        "weight": 27
      },
      {
        "label": "Danny Ings",
        "aliases": [
          "ings",
          "danny ings"
        ],
        "weight": 17
      },
      {
        "label": "Che Adams",
        "aliases": [
          "adams",
          "che adams"
        ],
        "weight": 21
      },
      {
        "label": "Kyle Walker-Peters",
        "aliases": [
          "walker peters",
          "kyle walker-peters",
          "walker-peters"
        ],
        "weight": 23
      },
      {
        "label": "Ryan Bertrand",
        "aliases": [
          "bertrand",
          "ryan bertrand"
        ],
        "weight": 24
      },
      {
        "label": "Morgan Schneiderlin",
        "aliases": [
          "schneiderlin",
          "morgan schneiderlin"
        ],
        "weight": 22
      },
      {
        "label": "Calum Chambers",
        "aliases": [
          "chambers",
          "calum chambers"
        ],
        "weight": 30
      },
      {
        "label": "Alex Oxlade-Chamberlain",
        "aliases": [
          "oxlade chamberlain",
          "ox",
          "alex oxlade-chamberlain",
          "oxlade-chamberlain"
        ],
        "weight": 18
      },
      {
        "label": "Wayne Bridge",
        "aliases": [
          "bridge",
          "wayne bridge"
        ],
        "weight": 29
      },
      {
        "label": "Marian Pahars",
        "aliases": [
          "pahars",
          "marian pahars"
        ],
        "weight": 36
      },
      {
        "label": "Kevin Davies",
        "aliases": [
          "davies",
          "kevin davies"
        ],
        "weight": 34
      },
      {
        "label": "James Beattie",
        "aliases": [
          "beattie",
          "james beattie"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "deep-crystal-palace",
    "prompt": "Name a player who has played for Crystal Palace.",
    "answers": [
      {
        "label": "Wilfried Zaha",
        "aliases": [
          "zaha",
          "wilfried zaha"
        ],
        "weight": 8
      },
      {
        "label": "Christian Benteke",
        "aliases": [
          "benteke",
          "christian benteke"
        ],
        "weight": 16
      },
      {
        "label": "Yannick Bolasie",
        "aliases": [
          "bolasie",
          "yannick bolasie"
        ],
        "weight": 22
      },
      {
        "label": "Mile Jedinak",
        "aliases": [
          "jedinak",
          "mile jedinak"
        ],
        "weight": 24
      },
      {
        "label": "Scott Dann",
        "aliases": [
          "dann",
          "scott dann"
        ],
        "weight": 26
      },
      {
        "label": "Connor Wickham",
        "aliases": [
          "wickham",
          "connor wickham"
        ],
        "weight": 30
      },
      {
        "label": "Eberechi Eze",
        "aliases": [
          "eze",
          "eberechi eze"
        ],
        "weight": 10
      },
      {
        "label": "Michael Olise",
        "aliases": [
          "olise",
          "michael olise"
        ],
        "weight": 14
      },
      {
        "label": "Marc Guehi",
        "aliases": [
          "guehi",
          "marc guehi"
        ],
        "weight": 18
      },
      {
        "label": "Joachim Andersen",
        "aliases": [
          "andersen",
          "joachim andersen"
        ],
        "weight": 20
      },
      {
        "label": "Jordan Ayew",
        "aliases": [
          "ayew",
          "jordan ayew"
        ],
        "weight": 19
      },
      {
        "label": "Jeffrey Schlupp",
        "aliases": [
          "schlupp",
          "jeffrey schlupp"
        ],
        "weight": 25
      },
      {
        "label": "Luka Milivojevic",
        "aliases": [
          "milivojevic",
          "luka milivojevic"
        ],
        "weight": 23
      },
      {
        "label": "Andros Townsend",
        "aliases": [
          "townsend",
          "andros townsend"
        ],
        "weight": 21
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira",
          "patrick vieira"
        ],
        "weight": 28
      },
      {
        "label": "Clinton Morrison",
        "aliases": [
          "morrison",
          "clinton morrison"
        ],
        "weight": 32
      },
      {
        "label": "Andrew Johnson",
        "aliases": [
          "johnson",
          "andrew johnson"
        ],
        "weight": 27
      },
      {
        "label": "Mark Bright",
        "aliases": [
          "bright",
          "mark bright"
        ],
        "weight": 34
      },
      {
        "label": "Ian Wright",
        "aliases": [
          "wright",
          "ian wright"
        ],
        "weight": 12
      },
      {
        "label": "Chris Armstrong",
        "aliases": [
          "armstrong",
          "chris armstrong"
        ],
        "weight": 36
      },
      {
        "label": "John Salako",
        "aliases": [
          "salako",
          "john salako"
        ],
        "weight": 33
      },
      {
        "label": "Dougie Freedman",
        "aliases": [
          "freedman",
          "dougie freedman"
        ],
        "weight": 35
      },
      {
        "label": "Nathaniel Clyne",
        "aliases": [
          "clyne",
          "nathaniel clyne"
        ],
        "weight": 29
      },
      {
        "label": "Joel Ward",
        "aliases": [
          "ward",
          "joel ward"
        ],
        "weight": 26
      },
      {
        "label": "Vicente Guaita",
        "aliases": [
          "guaita",
          "vicente guaita"
        ],
        "weight": 24
      },
      {
        "label": "Wayne Hennessey",
        "aliases": [
          "hennessey",
          "wayne hennessey"
        ],
        "weight": 31
      },
      {
        "label": "Cheick Doucoure",
        "aliases": [
          "doucoure",
          "cheick doucoure"
        ],
        "weight": 22
      }
    ]
  },
  {
    "id": "deep-fulham",
    "prompt": "Name a player who has played for Fulham.",
    "answers": [
      {
        "label": "Clint Dempsey",
        "aliases": [
          "dempsey",
          "clint dempsey"
        ],
        "weight": 14
      },
      {
        "label": "Bobby Zamora",
        "aliases": [
          "zamora",
          "bobby zamora"
        ],
        "weight": 20
      },
      {
        "label": "Danny Murphy",
        "aliases": [
          "murphy",
          "danny murphy"
        ],
        "weight": 18
      },
      {
        "label": "Brede Hangeland",
        "aliases": [
          "hangeland",
          "brede hangeland"
        ],
        "weight": 22
      },
      {
        "label": "Mark Schwarzer",
        "aliases": [
          "schwarzer",
          "mark schwarzer"
        ],
        "weight": 24
      },
      {
        "label": "Louis Saha",
        "aliases": [
          "saha",
          "louis saha"
        ],
        "weight": 16
      },
      {
        "label": "Aleksandar Mitrovic",
        "aliases": [
          "mitrovic",
          "aleksandar mitrovic"
        ],
        "weight": 10
      },
      {
        "label": "Tom Cairney",
        "aliases": [
          "cairney",
          "tom cairney"
        ],
        "weight": 19
      },
      {
        "label": "Harry Wilson",
        "aliases": [
          "wilson",
          "harry wilson"
        ],
        "weight": 21
      },
      {
        "label": "Andreas Pereira",
        "aliases": [
          "pereira",
          "andreas pereira"
        ],
        "weight": 23
      },
      {
        "label": "Tim Ream",
        "aliases": [
          "ream",
          "tim ream"
        ],
        "weight": 26
      },
      {
        "label": "Antonee Robinson",
        "aliases": [
          "robinson",
          "antonee robinson"
        ],
        "weight": 17
      },
      {
        "label": "Joao Palhinha",
        "aliases": [
          "palhinha",
          "joao palhinha"
        ],
        "weight": 15
      },
      {
        "label": "Bernd Leno",
        "aliases": [
          "leno",
          "bernd leno"
        ],
        "weight": 18
      },
      {
        "label": "Raul Jimenez",
        "aliases": [
          "jimenez",
          "raul jimenez"
        ],
        "weight": 20
      },
      {
        "label": "Willian",
        "aliases": [
          "willian"
        ],
        "weight": 22
      },
      {
        "label": "Steve Finnan",
        "aliases": [
          "finnan",
          "steve finnan"
        ],
        "weight": 28
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar",
          "edwin van der sar",
          "sar"
        ],
        "weight": 12
      },
      {
        "label": "Luis Boa Morte",
        "aliases": [
          "boa morte",
          "luis boa morte",
          "morte"
        ],
        "weight": 27
      },
      {
        "label": "Brian McBride",
        "aliases": [
          "mcbride",
          "brian mcbride"
        ],
        "weight": 25
      },
      {
        "label": "Papa Bouba Diop",
        "aliases": [
          "diop",
          "papa bouba diop"
        ],
        "weight": 29
      },
      {
        "label": "Steed Malbranque",
        "aliases": [
          "malbranque",
          "steed malbranque"
        ],
        "weight": 30
      },
      {
        "label": "Chris Baird",
        "aliases": [
          "baird",
          "chris baird"
        ],
        "weight": 34
      },
      {
        "label": "Zoltan Gera",
        "aliases": [
          "gera",
          "zoltan gera"
        ],
        "weight": 31
      },
      {
        "label": "Scott Parker",
        "aliases": [
          "parker",
          "scott parker"
        ],
        "weight": 23
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov",
          "dimitar berbatov"
        ],
        "weight": 13
      },
      {
        "label": "Bryan Ruiz",
        "aliases": [
          "ruiz",
          "bryan ruiz"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "deep-brighton",
    "prompt": "Name a player who has played for Brighton & Hove Albion.",
    "answers": [
      {
        "label": "Lewis Dunk",
        "aliases": [
          "dunk",
          "lewis dunk"
        ],
        "weight": 10
      },
      {
        "label": "Pascal Gross",
        "aliases": [
          "gross",
          "pascal gross"
        ],
        "weight": 12
      },
      {
        "label": "Solly March",
        "aliases": [
          "march",
          "solly march"
        ],
        "weight": 16
      },
      {
        "label": "Neal Maupay",
        "aliases": [
          "maupay",
          "neal maupay"
        ],
        "weight": 20
      },
      {
        "label": "Leandro Trossard",
        "aliases": [
          "trossard",
          "leandro trossard"
        ],
        "weight": 14
      },
      {
        "label": "Yves Bissouma",
        "aliases": [
          "bissouma",
          "yves bissouma"
        ],
        "weight": 15
      },
      {
        "label": "Moises Caicedo",
        "aliases": [
          "caicedo",
          "moises caicedo"
        ],
        "weight": 13
      },
      {
        "label": "Alexis Mac Allister",
        "aliases": [
          "mac allister",
          "alexis mac allister",
          "allister"
        ],
        "weight": 11
      },
      {
        "label": "Kaoru Mitoma",
        "aliases": [
          "mitoma",
          "kaoru mitoma"
        ],
        "weight": 12
      },
      {
        "label": "Evan Ferguson",
        "aliases": [
          "ferguson",
          "evan ferguson"
        ],
        "weight": 18
      },
      {
        "label": "Danny Welbeck",
        "aliases": [
          "welbeck",
          "danny welbeck"
        ],
        "weight": 17
      },
      {
        "label": "Adam Webster",
        "aliases": [
          "webster",
          "adam webster"
        ],
        "weight": 24
      },
      {
        "label": "Robert Sanchez",
        "aliases": [
          "sanchez",
          "robert sanchez"
        ],
        "weight": 22
      },
      {
        "label": "Joao Pedro",
        "aliases": [
          "joao pedro",
          "pedro"
        ],
        "weight": 16
      },
      {
        "label": "Pervis Estupinan",
        "aliases": [
          "estupinan",
          "pervis estupinan"
        ],
        "weight": 19
      },
      {
        "label": "Adam Lallana",
        "aliases": [
          "lallana",
          "adam lallana"
        ],
        "weight": 21
      },
      {
        "label": "Glenn Murray",
        "aliases": [
          "murray",
          "glenn murray"
        ],
        "weight": 18
      },
      {
        "label": "Shane Duffy",
        "aliases": [
          "duffy",
          "shane duffy"
        ],
        "weight": 26
      },
      {
        "label": "Dale Stephens",
        "aliases": [
          "stephens",
          "dale stephens"
        ],
        "weight": 28
      },
      {
        "label": "Bruno Saltor",
        "aliases": [
          "bruno",
          "bruno saltor",
          "saltor"
        ],
        "weight": 30
      },
      {
        "label": "Jose Izquierdo",
        "aliases": [
          "izquierdo",
          "jose izquierdo"
        ],
        "weight": 32
      },
      {
        "label": "Alireza Jahanbakhsh",
        "aliases": [
          "jahanbakhsh",
          "alireza jahanbakhsh"
        ],
        "weight": 34
      },
      {
        "label": "Florin Andone",
        "aliases": [
          "andone",
          "florin andone"
        ],
        "weight": 36
      },
      {
        "label": "Anthony Knockaert",
        "aliases": [
          "knockaert",
          "anthony knockaert"
        ],
        "weight": 27
      },
      {
        "label": "Mathew Ryan",
        "aliases": [
          "ryan",
          "mathew ryan"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "deep-wolves",
    "prompt": "Name a player who has played for Wolverhampton Wanderers.",
    "answers": [
      {
        "label": "Raul Jimenez",
        "aliases": [
          "jimenez",
          "raul jimenez"
        ],
        "weight": 10
      },
      {
        "label": "Adama Traore",
        "aliases": [
          "adama",
          "adama traore",
          "traore"
        ],
        "weight": 12
      },
      {
        "label": "Ruben Neves",
        "aliases": [
          "neves",
          "ruben neves"
        ],
        "weight": 11
      },
      {
        "label": "Joao Moutinho",
        "aliases": [
          "moutinho",
          "joao moutinho"
        ],
        "weight": 14
      },
      {
        "label": "Rui Patricio",
        "aliases": [
          "patricio",
          "rui patricio"
        ],
        "weight": 16
      },
      {
        "label": "Diogo Jota",
        "aliases": [
          "jota",
          "diogo jota"
        ],
        "weight": 13
      },
      {
        "label": "Pedro Neto",
        "aliases": [
          "neto",
          "pedro neto"
        ],
        "weight": 15
      },
      {
        "label": "Matheus Cunha",
        "aliases": [
          "cunha",
          "matheus cunha"
        ],
        "weight": 17
      },
      {
        "label": "Max Kilman",
        "aliases": [
          "kilman",
          "max kilman"
        ],
        "weight": 20
      },
      {
        "label": "Conor Coady",
        "aliases": [
          "coady",
          "conor coady"
        ],
        "weight": 18
      },
      {
        "label": "Willy Boly",
        "aliases": [
          "boly",
          "willy boly"
        ],
        "weight": 24
      },
      {
        "label": "Romain Saiss",
        "aliases": [
          "saiss",
          "romain saiss"
        ],
        "weight": 26
      },
      {
        "label": "Leander Dendoncker",
        "aliases": [
          "dendoncker",
          "leander dendoncker"
        ],
        "weight": 28
      },
      {
        "label": "Daniel Podence",
        "aliases": [
          "podence",
          "daniel podence"
        ],
        "weight": 22
      },
      {
        "label": "Hwang Hee-chan",
        "aliases": [
          "hwang",
          "hwang hee-chan",
          "hee-chan"
        ],
        "weight": 19
      },
      {
        "label": "Nelson Semedo",
        "aliases": [
          "semedo",
          "nelson semedo"
        ],
        "weight": 21
      },
      {
        "label": "Jose Sa",
        "aliases": [
          "sa",
          "jose sa"
        ],
        "weight": 23
      },
      {
        "label": "Steve Bull",
        "aliases": [
          "bull",
          "steve bull"
        ],
        "weight": 25
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "keane",
          "robbie keane"
        ],
        "weight": 27
      },
      {
        "label": "Jermaine Pennant",
        "aliases": [
          "pennant",
          "jermaine pennant"
        ],
        "weight": 32
      },
      {
        "label": "Sylvan Ebanks-Blake",
        "aliases": [
          "ebanks blake",
          "sylvan ebanks-blake",
          "ebanks-blake"
        ],
        "weight": 30
      },
      {
        "label": "Kevin Doyle",
        "aliases": [
          "doyle",
          "kevin doyle"
        ],
        "weight": 29
      },
      {
        "label": "Matt Jarvis",
        "aliases": [
          "jarvis",
          "matt jarvis"
        ],
        "weight": 33
      },
      {
        "label": "Karl Henry",
        "aliases": [
          "henry",
          "karl henry"
        ],
        "weight": 34
      },
      {
        "label": "Nuno Espirito Santo",
        "aliases": [
          "nuno",
          "nuno espirito santo",
          "santo"
        ],
        "weight": 36
      },
      {
        "label": "Paul Ince",
        "aliases": [
          "ince",
          "paul ince"
        ],
        "weight": 31
      },
      {
        "label": "Denis Irwin",
        "aliases": [
          "irwin",
          "denis irwin"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "deep-leeds",
    "prompt": "Name a player who has played for Leeds United.",
    "answers": [
      {
        "label": "Billy Bremner",
        "aliases": [
          "bremner",
          "billy bremner"
        ],
        "weight": 22
      },
      {
        "label": "Johnny Giles",
        "aliases": [
          "giles",
          "johnny giles"
        ],
        "weight": 26
      },
      {
        "label": "Peter Lorimer",
        "aliases": [
          "lorimer",
          "peter lorimer"
        ],
        "weight": 24
      },
      {
        "label": "Lucas Radebe",
        "aliases": [
          "radebe",
          "lucas radebe"
        ],
        "weight": 20
      },
      {
        "label": "Harry Kewell",
        "aliases": [
          "kewell",
          "harry kewell"
        ],
        "weight": 16
      },
      {
        "label": "Mark Viduka",
        "aliases": [
          "viduka",
          "mark viduka"
        ],
        "weight": 14
      },
      {
        "label": "Alan Smith",
        "aliases": [
          "smith",
          "alan smith"
        ],
        "weight": 18
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 12
      },
      {
        "label": "Jonathan Woodgate",
        "aliases": [
          "woodgate",
          "jonathan woodgate"
        ],
        "weight": 25
      },
      {
        "label": "Patrick Bamford",
        "aliases": [
          "bamford",
          "patrick bamford"
        ],
        "weight": 10
      },
      {
        "label": "Kalvin Phillips",
        "aliases": [
          "phillips",
          "kalvin phillips"
        ],
        "weight": 11
      },
      {
        "label": "Raphinha",
        "aliases": [
          "raphinha"
        ],
        "weight": 13
      },
      {
        "label": "Jack Harrison",
        "aliases": [
          "harrison",
          "jack harrison"
        ],
        "weight": 17
      },
      {
        "label": "Luke Ayling",
        "aliases": [
          "ayling",
          "luke ayling"
        ],
        "weight": 19
      },
      {
        "label": "Liam Cooper",
        "aliases": [
          "cooper",
          "liam cooper"
        ],
        "weight": 21
      },
      {
        "label": "Illan Meslier",
        "aliases": [
          "meslier",
          "illan meslier"
        ],
        "weight": 23
      },
      {
        "label": "Crysencio Summerville",
        "aliases": [
          "summerville",
          "crysencio summerville"
        ],
        "weight": 27
      },
      {
        "label": "Georginio Rutter",
        "aliases": [
          "rutter",
          "georginio rutter"
        ],
        "weight": 28
      },
      {
        "label": "Wilfried Gnonto",
        "aliases": [
          "gnonto",
          "wilfried gnonto"
        ],
        "weight": 29
      },
      {
        "label": "Jermaine Beckford",
        "aliases": [
          "beckford",
          "jermaine beckford"
        ],
        "weight": 30
      },
      {
        "label": "Luciano Becchio",
        "aliases": [
          "becchio",
          "luciano becchio"
        ],
        "weight": 32
      },
      {
        "label": "Robert Snodgrass",
        "aliases": [
          "snodgrass",
          "robert snodgrass"
        ],
        "weight": 31
      },
      {
        "label": "Jonny Howson",
        "aliases": [
          "howson",
          "jonny howson"
        ],
        "weight": 33
      },
      {
        "label": "Max Gradel",
        "aliases": [
          "gradel",
          "max gradel"
        ],
        "weight": 34
      },
      {
        "label": "Gary McAllister",
        "aliases": [
          "mcallister",
          "gary mcallister"
        ],
        "weight": 18
      },
      {
        "label": "Tony Yeboah",
        "aliases": [
          "yeboah",
          "tony yeboah"
        ],
        "weight": 27
      },
      {
        "label": "Lee Bowyer",
        "aliases": [
          "bowyer",
          "lee bowyer"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "deep-nottingham-forest",
    "prompt": "Name a player who has played for Nottingham Forest.",
    "answers": [
      {
        "label": "Stuart Pearce",
        "aliases": [
          "pearce",
          "stuart pearce"
        ],
        "weight": 14
      },
      {
        "label": "Trevor Francis",
        "aliases": [
          "francis",
          "trevor francis"
        ],
        "weight": 20
      },
      {
        "label": "John Robertson",
        "aliases": [
          "robertson",
          "john robertson"
        ],
        "weight": 24
      },
      {
        "label": "Peter Shilton",
        "aliases": [
          "shilton",
          "peter shilton"
        ],
        "weight": 16
      },
      {
        "label": "Des Walker",
        "aliases": [
          "walker",
          "des walker"
        ],
        "weight": 22
      },
      {
        "label": "Stan Collymore",
        "aliases": [
          "collymore",
          "stan collymore"
        ],
        "weight": 18
      },
      {
        "label": "Steve Stone",
        "aliases": [
          "stone",
          "steve stone"
        ],
        "weight": 30
      },
      {
        "label": "Pierre van Hooijdonk",
        "aliases": [
          "van hooijdonk",
          "pierre van hooijdonk",
          "hooijdonk"
        ],
        "weight": 26
      },
      {
        "label": "Andy Reid",
        "aliases": [
          "reid",
          "andy reid"
        ],
        "weight": 32
      },
      {
        "label": "Brennan Johnson",
        "aliases": [
          "johnson",
          "brennan johnson"
        ],
        "weight": 12
      },
      {
        "label": "Morgan Gibbs-White",
        "aliases": [
          "gibbs white",
          "morgan gibbs-white",
          "gibbs-white"
        ],
        "weight": 10
      },
      {
        "label": "Taiwo Awoniyi",
        "aliases": [
          "awoniyi",
          "taiwo awoniyi"
        ],
        "weight": 16
      },
      {
        "label": "Chris Wood",
        "aliases": [
          "wood",
          "chris wood"
        ],
        "weight": 18
      },
      {
        "label": "Murillo",
        "aliases": [
          "murillo"
        ],
        "weight": 22
      },
      {
        "label": "Neco Williams",
        "aliases": [
          "williams",
          "neco williams"
        ],
        "weight": 20
      },
      {
        "label": "Orel Mangala",
        "aliases": [
          "mangala",
          "orel mangala"
        ],
        "weight": 28
      },
      {
        "label": "Renan Lodi",
        "aliases": [
          "lodi",
          "renan lodi"
        ],
        "weight": 29
      },
      {
        "label": "Willy Boly",
        "aliases": [
          "boly",
          "willy boly"
        ],
        "weight": 25
      },
      {
        "label": "Joe Worrall",
        "aliases": [
          "worrall",
          "joe worrall"
        ],
        "weight": 27
      },
      {
        "label": "Ryan Yates",
        "aliases": [
          "yates",
          "ryan yates"
        ],
        "weight": 24
      },
      {
        "label": "Callum Hudson-Odoi",
        "aliases": [
          "hudson odoi",
          "callum hudson-odoi",
          "hudson-odoi"
        ],
        "weight": 19
      },
      {
        "label": "Ibrahim Sangare",
        "aliases": [
          "sangare",
          "ibrahim sangare"
        ],
        "weight": 26
      },
      {
        "label": "Anthony Elanga",
        "aliases": [
          "elanga",
          "anthony elanga"
        ],
        "weight": 17
      },
      {
        "label": "Danilo",
        "aliases": [
          "danilo"
        ],
        "weight": 30
      },
      {
        "label": "Nigel Clough",
        "aliases": [
          "clough",
          "nigel clough"
        ],
        "weight": 28
      },
      {
        "label": "Bryan Roy",
        "aliases": [
          "roy",
          "bryan roy"
        ],
        "weight": 34
      },
      {
        "label": "Lars Bohinen",
        "aliases": [
          "bohinen",
          "lars bohinen"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "deep-real-madrid",
    "prompt": "Name a player who has played for Real Madrid.",
    "answers": [
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 8
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zinedine zidane"
        ],
        "weight": 12
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo nazario",
          "r9",
          "ronaldo"
        ],
        "weight": 14
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 16
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas",
          "iker casillas"
        ],
        "weight": 15
      },
      {
        "label": "Sergio Ramos",
        "aliases": [
          "ramos",
          "sergio ramos"
        ],
        "weight": 10
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 11
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 9
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "kroos",
          "toni kroos"
        ],
        "weight": 13
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale",
          "gareth bale"
        ],
        "weight": 17
      },
      {
        "label": "Kaká",
        "aliases": [
          "kaka",
          "kaká"
        ],
        "weight": 20
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 18
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 19
      },
      {
        "label": "Roberto Carlos",
        "aliases": [
          "roberto carlos",
          "carlos"
        ],
        "weight": 16
      },
      {
        "label": "Fernando Hierro",
        "aliases": [
          "hierro",
          "fernando hierro"
        ],
        "weight": 28
      },
      {
        "label": "Vinicius Junior",
        "aliases": [
          "vinicius",
          "vini jr",
          "vinicius junior",
          "junior"
        ],
        "weight": 10
      },
      {
        "label": "Jude Bellingham",
        "aliases": [
          "bellingham",
          "jude bellingham"
        ],
        "weight": 12
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois",
          "thibaut courtois"
        ],
        "weight": 14
      },
      {
        "label": "Federico Valverde",
        "aliases": [
          "valverde",
          "federico valverde"
        ],
        "weight": 18
      },
      {
        "label": "Rodrygo",
        "aliases": [
          "rodrygo"
        ],
        "weight": 20
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 22
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria",
          "angel di maria",
          "maria"
        ],
        "weight": 21
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "mesut ozil"
        ],
        "weight": 24
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 26
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy",
          "ruud van nistelrooy",
          "nistelrooy"
        ],
        "weight": 25
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "deep-barcelona",
    "prompt": "Name a player who has played for Barcelona.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi",
          "lionel messi"
        ],
        "weight": 8
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi hernandez",
          "xavi"
        ],
        "weight": 10
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta",
          "andres iniesta"
        ],
        "weight": 11
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 12
      },
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff",
          "johan cruyff"
        ],
        "weight": 18
      },
      {
        "label": "Carles Puyol",
        "aliases": [
          "puyol",
          "carles puyol"
        ],
        "weight": 16
      },
      {
        "label": "Gerard Pique",
        "aliases": [
          "pique",
          "gerard pique"
        ],
        "weight": 14
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "busquets",
          "sergio busquets"
        ],
        "weight": 13
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar jr",
          "neymar"
        ],
        "weight": 15
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 12
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 20
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 22
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 17
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "ibrahimovic",
          "zlatan",
          "zlatan ibrahimovic"
        ],
        "weight": 19
      },
      {
        "label": "Pedri",
        "aliases": [
          "pedri"
        ],
        "weight": 16
      },
      {
        "label": "Gavi",
        "aliases": [
          "gavi"
        ],
        "weight": 18
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 14
      },
      {
        "label": "Frenkie de Jong",
        "aliases": [
          "de jong",
          "frenkie de jong",
          "jong"
        ],
        "weight": 20
      },
      {
        "label": "Jordi Alba",
        "aliases": [
          "alba",
          "jordi alba"
        ],
        "weight": 21
      },
      {
        "label": "Dani Alves",
        "aliases": [
          "alves",
          "dani alves"
        ],
        "weight": 15
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "valdes",
          "victor valdes"
        ],
        "weight": 24
      },
      {
        "label": "Marc-Andre ter Stegen",
        "aliases": [
          "ter stegen",
          "marc-andre ter stegen",
          "stegen"
        ],
        "weight": 17
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 23
      },
      {
        "label": "Alexis Sanchez",
        "aliases": [
          "alexis",
          "alexis sanchez",
          "sanchez"
        ],
        "weight": 25
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "yaya",
          "yaya toure",
          "toure"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "deep-bayern",
    "prompt": "Name a player who has played for Bayern Munich.",
    "answers": [
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller",
          "müller",
          "thomas muller"
        ],
        "weight": 10
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 9
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer",
          "manuel neuer"
        ],
        "weight": 11
      },
      {
        "label": "Arjen Robben",
        "aliases": [
          "robben",
          "arjen robben"
        ],
        "weight": 12
      },
      {
        "label": "Franck Ribery",
        "aliases": [
          "ribery",
          "franck ribery"
        ],
        "weight": 14
      },
      {
        "label": "Bastian Schweinsteiger",
        "aliases": [
          "schweinsteiger",
          "bastian schweinsteiger"
        ],
        "weight": 16
      },
      {
        "label": "Philipp Lahm",
        "aliases": [
          "lahm",
          "philipp lahm"
        ],
        "weight": 13
      },
      {
        "label": "Oliver Kahn",
        "aliases": [
          "kahn",
          "oliver kahn"
        ],
        "weight": 18
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "gerd muller",
          "muller"
        ],
        "weight": 20
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer",
          "franz beckenbauer"
        ],
        "weight": 15
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus"
        ],
        "weight": 22
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 8
      },
      {
        "label": "Joshua Kimmich",
        "aliases": [
          "kimmich",
          "joshua kimmich"
        ],
        "weight": 12
      },
      {
        "label": "Jamal Musiala",
        "aliases": [
          "musiala",
          "jamal musiala"
        ],
        "weight": 14
      },
      {
        "label": "Alphonso Davies",
        "aliases": [
          "davies",
          "alphonso davies"
        ],
        "weight": 16
      },
      {
        "label": "Kingsley Coman",
        "aliases": [
          "coman",
          "kingsley coman"
        ],
        "weight": 18
      },
      {
        "label": "Serge Gnabry",
        "aliases": [
          "gnabry",
          "serge gnabry"
        ],
        "weight": 17
      },
      {
        "label": "Leroy Sane",
        "aliases": [
          "sane",
          "leroy sane"
        ],
        "weight": 15
      },
      {
        "label": "David Alaba",
        "aliases": [
          "alaba",
          "david alaba"
        ],
        "weight": 19
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 21
      },
      {
        "label": "Lucio",
        "aliases": [
          "lucio"
        ],
        "weight": 28
      },
      {
        "label": "Claudio Pizarro",
        "aliases": [
          "pizarro",
          "claudio pizarro"
        ],
        "weight": 26
      },
      {
        "label": "Mario Gomez",
        "aliases": [
          "gomez",
          "mario gomez"
        ],
        "weight": 24
      },
      {
        "label": "Ivica Olic",
        "aliases": [
          "olic",
          "ivica olic"
        ],
        "weight": 32
      },
      {
        "label": "Hasan Salihamidzic",
        "aliases": [
          "salihamidzic",
          "hasan salihamidzic"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "deep-juventus",
    "prompt": "Name a player who has played for Juventus.",
    "answers": [
      {
        "label": "Alessandro Del Piero",
        "aliases": [
          "del piero",
          "alessandro del piero",
          "piero"
        ],
        "weight": 10
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon",
          "gianluigi buffon"
        ],
        "weight": 9
      },
      {
        "label": "Pavel Nedved",
        "aliases": [
          "nedved",
          "pavel nedved"
        ],
        "weight": 16
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zinedine zidane"
        ],
        "weight": 14
      },
      {
        "label": "Michel Platini",
        "aliases": [
          "platini",
          "michel platini"
        ],
        "weight": 18
      },
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "pirlo",
          "andrea pirlo"
        ],
        "weight": 12
      },
      {
        "label": "Giorgio Chiellini",
        "aliases": [
          "chiellini",
          "giorgio chiellini"
        ],
        "weight": 13
      },
      {
        "label": "Leonardo Bonucci",
        "aliases": [
          "bonucci",
          "leonardo bonucci"
        ],
        "weight": 15
      },
      {
        "label": "Paulo Dybala",
        "aliases": [
          "dybala",
          "paulo dybala"
        ],
        "weight": 14
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 8
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 20
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "pogba",
          "paul pogba"
        ],
        "weight": 17
      },
      {
        "label": "Arturo Vidal",
        "aliases": [
          "vidal",
          "arturo vidal"
        ],
        "weight": 22
      },
      {
        "label": "Claudio Marchisio",
        "aliases": [
          "marchisio",
          "claudio marchisio"
        ],
        "weight": 24
      },
      {
        "label": "David Trezeguet",
        "aliases": [
          "trezeguet",
          "david trezeguet"
        ],
        "weight": 19
      },
      {
        "label": "Alessandro Birindelli",
        "aliases": [
          "birindelli",
          "alessandro birindelli"
        ],
        "weight": 36
      },
      {
        "label": "Federico Chiesa",
        "aliases": [
          "chiesa",
          "federico chiesa"
        ],
        "weight": 18
      },
      {
        "label": "Dusan Vlahovic",
        "aliases": [
          "vlahovic",
          "dusan vlahovic"
        ],
        "weight": 16
      },
      {
        "label": "Weston McKennie",
        "aliases": [
          "mckennie",
          "weston mckennie"
        ],
        "weight": 28
      },
      {
        "label": "Adrien Rabiot",
        "aliases": [
          "rabiot",
          "adrien rabiot"
        ],
        "weight": 23
      },
      {
        "label": "Juan Cuadrado",
        "aliases": [
          "cuadrado",
          "juan cuadrado"
        ],
        "weight": 21
      },
      {
        "label": "Sami Khedira",
        "aliases": [
          "khedira",
          "sami khedira"
        ],
        "weight": 25
      },
      {
        "label": "Lilian Thuram",
        "aliases": [
          "thuram",
          "lilian thuram"
        ],
        "weight": 26
      },
      {
        "label": "Edgar Davids",
        "aliases": [
          "davids",
          "edgar davids"
        ],
        "weight": 27
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro",
          "fabio cannavaro"
        ],
        "weight": 20
      }
    ]
  },
  {
    "id": "deep-psg",
    "prompt": "Name a player who has played for Paris Saint-Germain.",
    "answers": [
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 8
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar jr",
          "neymar"
        ],
        "weight": 9
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi",
          "lionel messi"
        ],
        "weight": 10
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "ibrahimovic",
          "zlatan",
          "zlatan ibrahimovic"
        ],
        "weight": 12
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "thiago silva",
          "silva"
        ],
        "weight": 14
      },
      {
        "label": "Marco Verratti",
        "aliases": [
          "verratti",
          "marco verratti"
        ],
        "weight": 16
      },
      {
        "label": "Edinson Cavani",
        "aliases": [
          "cavani",
          "edinson cavani"
        ],
        "weight": 13
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria",
          "angel di maria",
          "maria"
        ],
        "weight": 15
      },
      {
        "label": "Marquinhos",
        "aliases": [
          "marquinhos"
        ],
        "weight": 14
      },
      {
        "label": "Gianluigi Donnarumma",
        "aliases": [
          "donnarumma",
          "gianluigi donnarumma"
        ],
        "weight": 18
      },
      {
        "label": "Achraf Hakimi",
        "aliases": [
          "hakimi",
          "achraf hakimi"
        ],
        "weight": 17
      },
      {
        "label": "Ousmane Dembele",
        "aliases": [
          "dembele",
          "ousmane dembele"
        ],
        "weight": 19
      },
      {
        "label": "Vitinha",
        "aliases": [
          "vitinha"
        ],
        "weight": 24
      },
      {
        "label": "Warren Zaire-Emery",
        "aliases": [
          "zaire emery",
          "warren zaire-emery",
          "zaire-emery"
        ],
        "weight": 26
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 20
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 22
      },
      {
        "label": "George Weah",
        "aliases": [
          "weah",
          "george weah"
        ],
        "weight": 25
      },
      {
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 28
      },
      {
        "label": "Jay-Jay Okocha",
        "aliases": [
          "okocha",
          "jay-jay okocha"
        ],
        "weight": 27
      },
      {
        "label": "Rai",
        "aliases": [
          "rai"
        ],
        "weight": 34
      },
      {
        "label": "Leonardo",
        "aliases": [
          "leonardo"
        ],
        "weight": 36
      },
      {
        "label": "Laurent Blanc",
        "aliases": [
          "blanc",
          "laurent blanc"
        ],
        "weight": 30
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 29
      },
      {
        "label": "Maxwell",
        "aliases": [
          "maxwell"
        ],
        "weight": 32
      },
      {
        "label": "Blaise Matuidi",
        "aliases": [
          "matuidi",
          "blaise matuidi"
        ],
        "weight": 23
      },
      {
        "label": "Lucas Moura",
        "aliases": [
          "lucas",
          "lucas moura",
          "moura"
        ],
        "weight": 21
      }
    ]
  },
  {
    "id": "deep-inter",
    "prompt": "Name a player who has played for Inter Milan.",
    "answers": [
      {
        "label": "Lautaro Martinez",
        "aliases": [
          "lautaro",
          "lautaro martinez",
          "martinez"
        ],
        "weight": 10
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "lukaku",
          "romelu lukaku"
        ],
        "weight": 12
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 16
      },
      {
        "label": "Wesley Sneijder",
        "aliases": [
          "sneijder",
          "wesley sneijder"
        ],
        "weight": 14
      },
      {
        "label": "Diego Milito",
        "aliases": [
          "milito",
          "diego milito"
        ],
        "weight": 18
      },
      {
        "label": "Javier Zanetti",
        "aliases": [
          "zanetti",
          "javier zanetti"
        ],
        "weight": 11
      },
      {
        "label": "Giuseppe Meazza",
        "aliases": [
          "meazza",
          "giuseppe meazza"
        ],
        "weight": 28
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo nazario",
          "r9",
          "ronaldo"
        ],
        "weight": 13
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "ibrahimovic",
          "zlatan ibrahimovic"
        ],
        "weight": 15
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "icardi",
          "mauro icardi"
        ],
        "weight": 20
      },
      {
        "label": "Ivan Perisic",
        "aliases": [
          "perisic",
          "ivan perisic"
        ],
        "weight": 22
      },
      {
        "label": "Marcelo Brozovic",
        "aliases": [
          "brozovic",
          "marcelo brozovic"
        ],
        "weight": 19
      },
      {
        "label": "Nicolo Barella",
        "aliases": [
          "barella",
          "nicolo barella"
        ],
        "weight": 12
      },
      {
        "label": "Hakan Calhanoglu",
        "aliases": [
          "calhanoglu",
          "hakan calhanoglu"
        ],
        "weight": 14
      },
      {
        "label": "Marcus Thuram",
        "aliases": [
          "thuram",
          "marcus thuram"
        ],
        "weight": 17
      },
      {
        "label": "Yann Sommer",
        "aliases": [
          "sommer",
          "yann sommer"
        ],
        "weight": 24
      },
      {
        "label": "Francesco Acerbi",
        "aliases": [
          "acerbi",
          "francesco acerbi"
        ],
        "weight": 26
      },
      {
        "label": "Alessandro Bastoni",
        "aliases": [
          "bastoni",
          "alessandro bastoni"
        ],
        "weight": 16
      },
      {
        "label": "Esteban Cambiasso",
        "aliases": [
          "cambiasso",
          "esteban cambiasso"
        ],
        "weight": 25
      },
      {
        "label": "Walter Samuel",
        "aliases": [
          "samuel",
          "walter samuel"
        ],
        "weight": 27
      },
      {
        "label": "Marco Materazzi",
        "aliases": [
          "materazzi",
          "marco materazzi"
        ],
        "weight": 23
      },
      {
        "label": "Adriano",
        "aliases": [
          "adriano"
        ],
        "weight": 21
      },
      {
        "label": "Christian Vieri",
        "aliases": [
          "vieri",
          "christian vieri"
        ],
        "weight": 18
      },
      {
        "label": "Hernan Crespo",
        "aliases": [
          "crespo",
          "hernan crespo"
        ],
        "weight": 22
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus"
        ],
        "weight": 20
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "baggio",
          "roberto baggio"
        ],
        "weight": 19
      },
      {
        "label": "Giuseppe Baresi",
        "aliases": [
          "baresi",
          "giuseppe baresi"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "deep-ac-milan",
    "prompt": "Name a player who has played for AC Milan.",
    "answers": [
      {
        "label": "Paolo Maldini",
        "aliases": [
          "maldini",
          "paolo maldini"
        ],
        "weight": 8
      },
      {
        "label": "Franco Baresi",
        "aliases": [
          "baresi",
          "franco baresi"
        ],
        "weight": 14
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko",
          "andriy shevchenko"
        ],
        "weight": 12
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká",
          "kaka"
        ],
        "weight": 10
      },
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "pirlo",
          "andrea pirlo"
        ],
        "weight": 13
      },
      {
        "label": "Clarence Seedorf",
        "aliases": [
          "seedorf",
          "clarence seedorf"
        ],
        "weight": 16
      },
      {
        "label": "Gennaro Gattuso",
        "aliases": [
          "gattuso",
          "gennaro gattuso"
        ],
        "weight": 18
      },
      {
        "label": "Alessandro Nesta",
        "aliases": [
          "nesta",
          "alessandro nesta"
        ],
        "weight": 15
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi",
          "filippo inzaghi"
        ],
        "weight": 17
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten",
          "marco van basten",
          "basten"
        ],
        "weight": 11
      },
      {
        "label": "Ruud Gullit",
        "aliases": [
          "gullit",
          "ruud gullit"
        ],
        "weight": 19
      },
      {
        "label": "Frank Rijkaard",
        "aliases": [
          "rijkaard",
          "frank rijkaard"
        ],
        "weight": 22
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "ibrahimovic",
          "zlatan ibrahimovic"
        ],
        "weight": 14
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 20
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "thiago silva",
          "silva"
        ],
        "weight": 21
      },
      {
        "label": "Rafael Leao",
        "aliases": [
          "leao",
          "rafael leao"
        ],
        "weight": 12
      },
      {
        "label": "Theo Hernandez",
        "aliases": [
          "theo",
          "theo hernandez",
          "hernandez"
        ],
        "weight": 16
      },
      {
        "label": "Mike Maignan",
        "aliases": [
          "maignan",
          "mike maignan"
        ],
        "weight": 18
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "giroud",
          "olivier giroud"
        ],
        "weight": 17
      },
      {
        "label": "Christian Pulisic",
        "aliases": [
          "pulisic",
          "christian pulisic"
        ],
        "weight": 19
      },
      {
        "label": "Sandro Tonali",
        "aliases": [
          "tonali",
          "sandro tonali"
        ],
        "weight": 24
      },
      {
        "label": "Dida",
        "aliases": [
          "dida"
        ],
        "weight": 28
      },
      {
        "label": "Massimo Ambrosini",
        "aliases": [
          "ambrosini",
          "massimo ambrosini"
        ],
        "weight": 26
      },
      {
        "label": "Gianluca Pagliuca",
        "aliases": [
          "pagliuca",
          "gianluca pagliuca"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "deep-pl-goalscorer",
    "prompt": "Name a player who has scored in the Premier League.",
    "answers": [
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 8
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 9
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 10
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 11
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 10
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 12
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 14
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard",
          "steven gerrard"
        ],
        "weight": 16
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 15
      },
      {
        "label": "Jamie Vardy",
        "aliases": [
          "vardy",
          "jamie vardy"
        ],
        "weight": 13
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland",
          "erling haaland"
        ],
        "weight": 8
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son",
          "son heung-min",
          "heung-min"
        ],
        "weight": 14
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 17
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 18
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 12
      },
      {
        "label": "Peter Crouch",
        "aliases": [
          "crouch",
          "peter crouch"
        ],
        "weight": 22
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe",
          "jermain defoe"
        ],
        "weight": 20
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler",
          "robbie fowler"
        ],
        "weight": 21
      },
      {
        "label": "Gareth Barry",
        "aliases": [
          "barry",
          "gareth barry"
        ],
        "weight": 28
      },
      {
        "label": "James Milner",
        "aliases": [
          "milner",
          "james milner"
        ],
        "weight": 26
      },
      {
        "label": "Matt Le Tissier",
        "aliases": [
          "le tissier",
          "matt le tissier",
          "tissier"
        ],
        "weight": 24
      },
      {
        "label": "Kevin Phillips",
        "aliases": [
          "phillips",
          "kevin phillips"
        ],
        "weight": 27
      },
      {
        "label": "Dion Dublin",
        "aliases": [
          "dublin",
          "dion dublin"
        ],
        "weight": 30
      },
      {
        "label": "Paulo Wanchope",
        "aliases": [
          "wanchope",
          "paulo wanchope"
        ],
        "weight": 32
      },
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "solskjaer",
          "ole gunnar solskjaer"
        ],
        "weight": 23
      },
      {
        "label": "Tugay",
        "aliases": [
          "tugay kerimoglu",
          "tugay"
        ],
        "weight": 36
      },
      {
        "label": "Juninho Paulista",
        "aliases": [
          "juninho",
          "juninho paulista",
          "paulista"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "deep-pl-goalkeeper",
    "prompt": "Name a goalkeeper who has played in the Premier League.",
    "answers": [
      {
        "label": "David Seaman",
        "aliases": [
          "seaman",
          "david seaman"
        ],
        "weight": 14
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel",
          "peter schmeichel"
        ],
        "weight": 10
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech"
        ],
        "weight": 9
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar",
          "edwin van der sar",
          "sar"
        ],
        "weight": 12
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker",
          "alisson"
        ],
        "weight": 11
      },
      {
        "label": "Ederson",
        "aliases": [
          "ederson"
        ],
        "weight": 13
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois",
          "thibaut courtois"
        ],
        "weight": 15
      },
      {
        "label": "Hugo Lloris",
        "aliases": [
          "lloris",
          "hugo lloris"
        ],
        "weight": 16
      },
      {
        "label": "Joe Hart",
        "aliases": [
          "hart",
          "joe hart"
        ],
        "weight": 17
      },
      {
        "label": "Jordan Pickford",
        "aliases": [
          "pickford",
          "jordan pickford"
        ],
        "weight": 14
      },
      {
        "label": "David de Gea",
        "aliases": [
          "de gea",
          "david de gea",
          "gea"
        ],
        "weight": 12
      },
      {
        "label": "Tim Howard",
        "aliases": [
          "howard",
          "tim howard"
        ],
        "weight": 20
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "reina",
          "pepe reina"
        ],
        "weight": 22
      },
      {
        "label": "Shay Given",
        "aliases": [
          "given",
          "shay given"
        ],
        "weight": 24
      },
      {
        "label": "Brad Friedel",
        "aliases": [
          "friedel",
          "brad friedel"
        ],
        "weight": 26
      },
      {
        "label": "Mark Schwarzer",
        "aliases": [
          "schwarzer",
          "mark schwarzer"
        ],
        "weight": 25
      },
      {
        "label": "Kasper Schmeichel",
        "aliases": [
          "schmeichel",
          "kasper schmeichel"
        ],
        "weight": 18
      },
      {
        "label": "Nick Pope",
        "aliases": [
          "pope",
          "nick pope"
        ],
        "weight": 21
      },
      {
        "label": "Aaron Ramsdale",
        "aliases": [
          "ramsdale",
          "aaron ramsdale"
        ],
        "weight": 23
      },
      {
        "label": "Emiliano Martinez",
        "aliases": [
          "martinez",
          "dibu",
          "emiliano martinez"
        ],
        "weight": 15
      },
      {
        "label": "Neville Southall",
        "aliases": [
          "southall",
          "neville southall"
        ],
        "weight": 28
      },
      {
        "label": "Nigel Martyn",
        "aliases": [
          "martyn",
          "nigel martyn"
        ],
        "weight": 30
      },
      {
        "label": "Dave Beasant",
        "aliases": [
          "beasant",
          "dave beasant"
        ],
        "weight": 34
      },
      {
        "label": "Carlo Cudicini",
        "aliases": [
          "cudicini",
          "carlo cudicini"
        ],
        "weight": 29
      },
      {
        "label": "Manuel Almunia",
        "aliases": [
          "almunia",
          "manuel almunia"
        ],
        "weight": 32
      },
      {
        "label": "Asmir Begovic",
        "aliases": [
          "begovic",
          "asmir begovic"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "deep-england-cap",
    "prompt": "Name a player who has earned a senior England cap.",
    "answers": [
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 8
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 9
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard",
          "steven gerrard"
        ],
        "weight": 12
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 13
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 10
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry",
          "john terry"
        ],
        "weight": 16
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 15
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ash cole",
          "ashley cole",
          "cole"
        ],
        "weight": 17
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "scholes",
          "paul scholes"
        ],
        "weight": 18
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 14
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 11
      },
      {
        "label": "Jude Bellingham",
        "aliases": [
          "bellingham",
          "jude bellingham"
        ],
        "weight": 10
      },
      {
        "label": "Bukayo Saka",
        "aliases": [
          "saka",
          "bukayo saka"
        ],
        "weight": 12
      },
      {
        "label": "Harry Maguire",
        "aliases": [
          "maguire",
          "harry maguire"
        ],
        "weight": 19
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "henderson",
          "jordan henderson"
        ],
        "weight": 20
      },
      {
        "label": "Marcus Rashford",
        "aliases": [
          "rashford",
          "marcus rashford"
        ],
        "weight": 13
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden",
          "phil foden"
        ],
        "weight": 14
      },
      {
        "label": "Declan Rice",
        "aliases": [
          "rice",
          "declan rice"
        ],
        "weight": 15
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "neville",
          "gary neville"
        ],
        "weight": 22
      },
      {
        "label": "Sol Campbell",
        "aliases": [
          "campbell",
          "sol campbell"
        ],
        "weight": 24
      },
      {
        "label": "Emile Heskey",
        "aliases": [
          "heskey",
          "emile heskey"
        ],
        "weight": 26
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe",
          "jermain defoe"
        ],
        "weight": 23
      },
      {
        "label": "Theo Walcott",
        "aliases": [
          "walcott",
          "theo walcott"
        ],
        "weight": 21
      },
      {
        "label": "Stewart Downing",
        "aliases": [
          "downing",
          "stewart downing"
        ],
        "weight": 30
      },
      {
        "label": "Kieron Dyer",
        "aliases": [
          "dyer",
          "kieron dyer"
        ],
        "weight": 32
      },
      {
        "label": "Darren Anderton",
        "aliases": [
          "anderton",
          "darren anderton"
        ],
        "weight": 28
      },
      {
        "label": "Carlton Cole",
        "aliases": [
          "carlton cole",
          "cole"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "deep-world-cup-player",
    "prompt": "Name a player who has played at a FIFA World Cup.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi",
          "lionel messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 9
      },
      {
        "label": "Pele",
        "aliases": [
          "pelé",
          "pele"
        ],
        "weight": 16
      },
      {
        "label": "Diego Maradona",
        "aliases": [
          "maradona",
          "diego maradona"
        ],
        "weight": 14
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zinedine zidane"
        ],
        "weight": 12
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo nazario",
          "r9",
          "ronaldo"
        ],
        "weight": 13
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 10
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar jr",
          "neymar"
        ],
        "weight": 15
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 14
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller",
          "thomas muller"
        ],
        "weight": 16
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta",
          "andres iniesta"
        ],
        "weight": 17
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi"
        ],
        "weight": 18
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 12
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 19
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 18
      },
      {
        "label": "Paolo Maldini",
        "aliases": [
          "maldini",
          "paolo maldini"
        ],
        "weight": 20
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro",
          "fabio cannavaro"
        ],
        "weight": 22
      },
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "pirlo",
          "andrea pirlo"
        ],
        "weight": 21
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon",
          "gianluigi buffon"
        ],
        "weight": 15
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer",
          "manuel neuer"
        ],
        "weight": 17
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas",
          "iker casillas"
        ],
        "weight": 16
      },
      {
        "label": "Tim Cahill",
        "aliases": [
          "cahill",
          "tim cahill"
        ],
        "weight": 28
      },
      {
        "label": "Asamoah Gyan",
        "aliases": [
          "gyan",
          "asamoah gyan"
        ],
        "weight": 30
      },
      {
        "label": "Park Ji-sung",
        "aliases": [
          "park",
          "park ji-sung",
          "ji-sung"
        ],
        "weight": 26
      },
      {
        "label": "Clint Dempsey",
        "aliases": [
          "dempsey",
          "clint dempsey"
        ],
        "weight": 27
      },
      {
        "label": "Landon Donovan",
        "aliases": [
          "donovan",
          "landon donovan"
        ],
        "weight": 25
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "keane",
          "robbie keane"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "deep-ucl-scorer",
    "prompt": "Name a player who has scored in the Champions League.",
    "answers": [
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 8
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi",
          "lionel messi"
        ],
        "weight": 9
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 10
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 12
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 16
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 14
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 13
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland",
          "erling haaland"
        ],
        "weight": 11
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 12
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller",
          "thomas muller"
        ],
        "weight": 15
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko",
          "andriy shevchenko"
        ],
        "weight": 20
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi",
          "filippo inzaghi"
        ],
        "weight": 22
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy",
          "ruud van nistelrooy",
          "nistelrooy"
        ],
        "weight": 18
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 17
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard",
          "steven gerrard"
        ],
        "weight": 19
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 21
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale",
          "gareth bale"
        ],
        "weight": 16
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 15
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 23
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "ibrahimovic",
          "zlatan ibrahimovic"
        ],
        "weight": 14
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar jr",
          "neymar"
        ],
        "weight": 13
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 14
      },
      {
        "label": "Vinicius Junior",
        "aliases": [
          "vinicius",
          "vinicius junior",
          "junior"
        ],
        "weight": 17
      },
      {
        "label": "Rodrygo",
        "aliases": [
          "rodrygo"
        ],
        "weight": 24
      },
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "solskjaer",
          "ole gunnar solskjaer"
        ],
        "weight": 26
      },
      {
        "label": "Hernan Crespo",
        "aliases": [
          "crespo",
          "hernan crespo"
        ],
        "weight": 28
      },
      {
        "label": "Roy Makaay",
        "aliases": [
          "makaay",
          "roy makaay"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "deep-ballon-dor",
    "prompt": "Name a Ballon d'Or winner.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi",
          "lionel messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 9
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 12
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 11
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodrigo hernandez",
          "rodri"
        ],
        "weight": 14
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zinedine zidane"
        ],
        "weight": 13
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo nazario",
          "r9",
          "ronaldo"
        ],
        "weight": 15
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 16
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká",
          "kaka"
        ],
        "weight": 17
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro",
          "fabio cannavaro"
        ],
        "weight": 22
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko",
          "andriy shevchenko"
        ],
        "weight": 24
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 18
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 26
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 20
      },
      {
        "label": "George Weah",
        "aliases": [
          "weah",
          "george weah"
        ],
        "weight": 28
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten",
          "marco van basten",
          "basten"
        ],
        "weight": 19
      },
      {
        "label": "Michel Platini",
        "aliases": [
          "platini",
          "michel platini"
        ],
        "weight": 21
      },
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff",
          "johan cruyff"
        ],
        "weight": 23
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer",
          "franz beckenbauer"
        ],
        "weight": 25
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "gerd muller",
          "muller"
        ],
        "weight": 30
      },
      {
        "label": "Kevin Keegan",
        "aliases": [
          "keegan",
          "kevin keegan"
        ],
        "weight": 27
      },
      {
        "label": "Stanley Matthews",
        "aliases": [
          "matthews",
          "stanley matthews"
        ],
        "weight": 34
      },
      {
        "label": "Alfredo Di Stefano",
        "aliases": [
          "di stefano",
          "alfredo di stefano",
          "stefano"
        ],
        "weight": 29
      },
      {
        "label": "Pavel Nedved",
        "aliases": [
          "nedved",
          "pavel nedved"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "deep-fa-cup-finalist-player",
    "prompt": "Name a player who has played in an FA Cup final.",
    "answers": [
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 12
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 10
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 14
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard",
          "steven gerrard"
        ],
        "weight": 13
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 15
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ash cole",
          "ashley cole",
          "cole"
        ],
        "weight": 16
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry",
          "john terry"
        ],
        "weight": 18
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech"
        ],
        "weight": 20
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 17
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son",
          "son heung-min",
          "heung-min"
        ],
        "weight": 19
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 14
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 16
      },
      {
        "label": "Bukayo Saka",
        "aliases": [
          "saka",
          "bukayo saka"
        ],
        "weight": 15
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "mesut ozil"
        ],
        "weight": 22
      },
      {
        "label": "Aaron Ramsey",
        "aliases": [
          "ramsey",
          "aaron ramsey"
        ],
        "weight": 21
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 24
      },
      {
        "label": "Ryan Giggs",
        "aliases": [
          "giggs",
          "ryan giggs"
        ],
        "weight": 18
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "scholes",
          "paul scholes"
        ],
        "weight": 20
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham",
          "teddy sheringham"
        ],
        "weight": 26
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 23
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler",
          "robbie fowler"
        ],
        "weight": 28
      },
      {
        "label": "Ian Wright",
        "aliases": [
          "wright",
          "ian wright"
        ],
        "weight": 22
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp",
          "dennis bergkamp"
        ],
        "weight": 21
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira",
          "patrick vieira"
        ],
        "weight": 19
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish",
          "jack grealish"
        ],
        "weight": 25
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan",
          "ilkay gundogan"
        ],
        "weight": 18
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 20
      }
    ]
  }
];
