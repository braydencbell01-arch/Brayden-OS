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
        "weight": 26
      },
      {
        "label": "Duncan Ferguson",
        "aliases": [
          "ferguson",
          "duncan ferguson"
        ],
        "weight": 16
      },
      {
        "label": "Tim Cahill",
        "aliases": [
          "cahill",
          "tim cahill"
        ],
        "weight": 14
      },
      {
        "label": "Leighton Baines",
        "aliases": [
          "baines",
          "leighton baines"
        ],
        "weight": 13
      },
      {
        "label": "Seamus Coleman",
        "aliases": [
          "coleman",
          "seamus coleman"
        ],
        "weight": 14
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
        "weight": 18
      },
      {
        "label": "Phil Jagielka",
        "aliases": [
          "jagielka",
          "phil jagielka"
        ],
        "weight": 20
      },
      {
        "label": "Gareth Barry",
        "aliases": [
          "barry",
          "gareth barry"
        ],
        "weight": 22
      },
      {
        "label": "Kevin Mirallas",
        "aliases": [
          "mirallas",
          "kevin mirallas"
        ],
        "weight": 24
      },
      {
        "label": "Steven Pienaar",
        "aliases": [
          "pienaar",
          "steven pienaar"
        ],
        "weight": 23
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
        "weight": 17
      },
      {
        "label": "Thomas Gravesen",
        "aliases": [
          "gravesen",
          "thomas gravesen"
        ],
        "weight": 28
      },
      {
        "label": "Dominic Calvert-Lewin",
        "aliases": [
          "calvert lewin",
          "dcl",
          "dominic calvert-lewin",
          "calvert-lewin",
          "dominic calvert lewin",
          "dominic calvertlewin",
          "calvertlewin",
          "lewin"
        ],
        "weight": 12
      },
      {
        "label": "Jordan Pickford",
        "aliases": [
          "pickford",
          "jordan pickford"
        ],
        "weight": 10
      },
      {
        "label": "Richarlison",
        "aliases": [
          "richarlison"
        ],
        "weight": 15
      },
      {
        "label": "Andre Gomes",
        "aliases": [
          "gomes",
          "andre gomes"
        ],
        "weight": 27
      },
      {
        "label": "Abdoulaye Doucoure",
        "aliases": [
          "doucoure",
          "abdoulaye doucoure",
          "doucouré"
        ],
        "weight": 17
      },
      {
        "label": "James Tarkowski",
        "aliases": [
          "tarkowski",
          "james tarkowski"
        ],
        "weight": 15
      },
      {
        "label": "Idrissa Gueye",
        "aliases": [
          "gueye",
          "idrissa gueye"
        ],
        "weight": 22
      },
      {
        "label": "Leon Osman",
        "aliases": [
          "osman",
          "leon osman"
        ],
        "weight": 26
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
        "weight": 21
      },
      {
        "label": "Gary Speed",
        "aliases": [
          "speed",
          "gary speed"
        ],
        "weight": 20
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
        "weight": 25
      },
      {
        "label": "Marouane Fellaini",
        "aliases": [
          "fellaini",
          "marouane fellaini"
        ],
        "weight": 11
      },
      {
        "label": "Amadou Onana",
        "aliases": [
          "amadou onana",
          "onana"
        ],
        "weight": 18
      },
      {
        "label": "Iliman Ndiaye",
        "aliases": [
          "iliman ndiaye",
          "ndiaye"
        ],
        "weight": 20
      },
      {
        "label": "Jarrad Branthwaite",
        "aliases": [
          "jarrad branthwaite",
          "branthwaite"
        ],
        "weight": 16
      },
      {
        "label": "Dwight McNeil",
        "aliases": [
          "dwight mcneil",
          "mcneil"
        ],
        "weight": 19
      },
      {
        "label": "Vitalii Mykolenko",
        "aliases": [
          "vitalii mykolenko",
          "mykolenko"
        ],
        "weight": 21
      },
      {
        "label": "Michael Keane",
        "aliases": [
          "michael keane",
          "keane"
        ],
        "weight": 20
      },
      {
        "label": "Ashley Young",
        "aliases": [
          "ashley young",
          "young"
        ],
        "weight": 19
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
        "weight": 11
      },
      {
        "label": "Robert Pires",
        "aliases": [
          "pires",
          "robert pires"
        ],
        "weight": 14
      },
      {
        "label": "Tony Adams",
        "aliases": [
          "adams",
          "tony adams"
        ],
        "weight": 16
      },
      {
        "label": "Ian Wright",
        "aliases": [
          "wright",
          "ian wright"
        ],
        "weight": 13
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
        "weight": 18
      },
      {
        "label": "Sol Campbell",
        "aliases": [
          "campbell",
          "sol campbell"
        ],
        "weight": 20
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "özil",
          "mesut ozil"
        ],
        "weight": 14
      },
      {
        "label": "Alexis Sanchez",
        "aliases": [
          "alexis",
          "alexis sanchez",
          "sanchez"
        ],
        "weight": 15
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "auba",
          "pierre-emerick aubameyang",
          "pierre emerick aubameyang",
          "pierreemerick aubameyang"
        ],
        "weight": 16
      },
      {
        "label": "Bukayo Saka",
        "aliases": [
          "saka",
          "bukayo saka"
        ],
        "weight": 8
      },
      {
        "label": "Martin Odegaard",
        "aliases": [
          "odegaard",
          "martin odegaard",
          "ødgaard",
          "ødegaard"
        ],
        "weight": 10
      },
      {
        "label": "William Saliba",
        "aliases": [
          "saliba",
          "william saliba"
        ],
        "weight": 11
      },
      {
        "label": "Gabriel Jesus",
        "aliases": [
          "jesus",
          "gabriel jesus"
        ],
        "weight": 14
      },
      {
        "label": "Aaron Ramsey",
        "aliases": [
          "ramsey",
          "aaron ramsey"
        ],
        "weight": 22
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
        "label": "Olivier Giroud",
        "aliases": [
          "giroud",
          "olivier giroud"
        ],
        "weight": 18
      },
      {
        "label": "Santi Cazorla",
        "aliases": [
          "cazorla",
          "santi cazorla"
        ],
        "weight": 19
      },
      {
        "label": "Tomas Rosicky",
        "aliases": [
          "rosicky",
          "tomas rosicky"
        ],
        "weight": 28
      },
      {
        "label": "Andrey Arshavin",
        "aliases": [
          "arshavin",
          "andrey arshavin"
        ],
        "weight": 26
      },
      {
        "label": "Emmanuel Adebayor",
        "aliases": [
          "adebayor",
          "emmanuel adebayor"
        ],
        "weight": 24
      },
      {
        "label": "Kolo Toure",
        "aliases": [
          "kolo",
          "kolo toure",
          "toure"
        ],
        "weight": 25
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
        "weight": 29
      },
      {
        "label": "Lee Dixon",
        "aliases": [
          "dixon",
          "lee dixon"
        ],
        "weight": 27
      },
      {
        "label": "David Seaman",
        "aliases": [
          "seaman",
          "david seaman"
        ],
        "weight": 17
      },
      {
        "label": "Gabriel Magalhaes",
        "aliases": [
          "gabriel magalhaes",
          "gabriel",
          "magalhaes",
          "gabriel magalhães"
        ],
        "weight": 13
      },
      {
        "label": "Declan Rice",
        "aliases": [
          "declan rice",
          "rice"
        ],
        "weight": 12
      },
      {
        "label": "Kai Havertz",
        "aliases": [
          "kai havertz",
          "havertz"
        ],
        "weight": 15
      },
      {
        "label": "Ben White",
        "aliases": [
          "ben white",
          "white"
        ],
        "weight": 16
      },
      {
        "label": "Jurrien Timber",
        "aliases": [
          "jurrien timber",
          "timber"
        ],
        "weight": 20
      },
      {
        "label": "Thomas Partey",
        "aliases": [
          "thomas partey",
          "partey"
        ],
        "weight": 18
      },
      {
        "label": "Oleksandr Zinchenko",
        "aliases": [
          "oleksandr zinchenko",
          "zinchenko"
        ],
        "weight": 19
      },
      {
        "label": "Leandro Trossard",
        "aliases": [
          "leandro trossard",
          "trossard"
        ],
        "weight": 17
      },
      {
        "label": "Gabriel Martinelli",
        "aliases": [
          "gabriel martinelli",
          "martinelli"
        ],
        "weight": 14
      },
      {
        "label": "David Raya",
        "aliases": [
          "david raya",
          "raya"
        ],
        "weight": 16
      },
      {
        "label": "Riccardo Calafiori",
        "aliases": [
          "riccardo calafiori",
          "calafiori"
        ],
        "weight": 20
      },
      {
        "label": "Mikel Merino",
        "aliases": [
          "mikel merino",
          "merino"
        ],
        "weight": 21
      },
      {
        "label": "Myles Lewis-Skelly",
        "aliases": [
          "myles lewis-skelly",
          "lewis skelly",
          "lewis-skelly",
          "myles lewis skelly",
          "myles lewisskelly",
          "lewisskelly",
          "skelly"
        ],
        "weight": 28
      },
      {
        "label": "Ethan Nwaneri",
        "aliases": [
          "ethan nwaneri",
          "nwaneri"
        ],
        "weight": 27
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
        "weight": 9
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
        "weight": 10
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech",
          "čech"
        ],
        "weight": 12
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ash cole",
          "ashley cole",
          "cole"
        ],
        "weight": 14
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "ngolo kante",
          "n'golo kante"
        ],
        "weight": 11
      },
      {
        "label": "Michael Essien",
        "aliases": [
          "essien",
          "michael essien"
        ],
        "weight": 18
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 20
      },
      {
        "label": "Joe Cole",
        "aliases": [
          "joe cole",
          "cole"
        ],
        "weight": 22
      },
      {
        "label": "Diego Costa",
        "aliases": [
          "costa",
          "diego costa"
        ],
        "weight": 16
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 24
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "anelka",
          "nicolas anelka"
        ],
        "weight": 22
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 18
      },
      {
        "label": "Cesar Azpilicueta",
        "aliases": [
          "azpilicueta",
          "cesar azpilicueta"
        ],
        "weight": 13
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "thiago silva",
          "silva"
        ],
        "weight": 15
      },
      {
        "label": "Mason Mount",
        "aliases": [
          "mount",
          "mason mount"
        ],
        "weight": 17
      },
      {
        "label": "Reece James",
        "aliases": [
          "james",
          "reece james"
        ],
        "weight": 13
      },
      {
        "label": "Cole Palmer",
        "aliases": [
          "palmer",
          "cole palmer"
        ],
        "weight": 10
      },
      {
        "label": "Kai Havertz",
        "aliases": [
          "havertz",
          "kai havertz"
        ],
        "weight": 16
      },
      {
        "label": "Timo Werner",
        "aliases": [
          "werner",
          "timo werner"
        ],
        "weight": 23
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
        "label": "Branislav Ivanovic",
        "aliases": [
          "ivanovic",
          "branislav ivanovic"
        ],
        "weight": 21
      },
      {
        "label": "Gary Cahill",
        "aliases": [
          "cahill",
          "gary cahill"
        ],
        "weight": 25
      },
      {
        "label": "Ramires",
        "aliases": [
          "ramires"
        ],
        "weight": 24
      },
      {
        "label": "Oscar",
        "aliases": [
          "oscar dos santos",
          "oscar"
        ],
        "weight": 26
      },
      {
        "label": "Willian",
        "aliases": [
          "willian"
        ],
        "weight": 20
      },
      {
        "label": "Ricardo Carvalho",
        "aliases": [
          "carvalho",
          "ricardo carvalho"
        ],
        "weight": 27
      },
      {
        "label": "Enzo Fernandez",
        "aliases": [
          "enzo fernandez",
          "enzo",
          "enzo fernandes",
          "fernandez"
        ],
        "weight": 12
      },
      {
        "label": "Moises Caicedo",
        "aliases": [
          "moises caicedo",
          "caicedo"
        ],
        "weight": 14
      },
      {
        "label": "Nicolas Jackson",
        "aliases": [
          "nicolas jackson",
          "jackson"
        ],
        "weight": 16
      },
      {
        "label": "Noni Madueke",
        "aliases": [
          "noni madueke",
          "madueke"
        ],
        "weight": 18
      },
      {
        "label": "Levi Colwill",
        "aliases": [
          "levi colwill",
          "colwill"
        ],
        "weight": 17
      },
      {
        "label": "Malo Gusto",
        "aliases": [
          "malo gusto",
          "gusto"
        ],
        "weight": 19
      },
      {
        "label": "Romeo Lavia",
        "aliases": [
          "romeo lavia",
          "lavia"
        ],
        "weight": 22
      },
      {
        "label": "Christopher Nkunku",
        "aliases": [
          "christopher nkunku",
          "nkunku"
        ],
        "weight": 15
      },
      {
        "label": "Mykhailo Mudryk",
        "aliases": [
          "mykhailo mudryk",
          "mudryk"
        ],
        "weight": 20
      },
      {
        "label": "Pedro Neto",
        "aliases": [
          "pedro neto",
          "neto"
        ],
        "weight": 16
      },
      {
        "label": "Jadon Sancho",
        "aliases": [
          "jadon sancho",
          "sancho"
        ],
        "weight": 18
      },
      {
        "label": "Joao Felix",
        "aliases": [
          "joao felix",
          "felix"
        ],
        "weight": 21
      },
      {
        "label": "Wesley Fofana",
        "aliases": [
          "wesley fofana",
          "fofana"
        ],
        "weight": 20
      },
      {
        "label": "Benoit Badiashile",
        "aliases": [
          "benoit badiashile",
          "badiashile"
        ],
        "weight": 28
      },
      {
        "label": "Axel Disasi",
        "aliases": [
          "axel disasi",
          "disasi"
        ],
        "weight": 24
      },
      {
        "label": "Robert Sanchez",
        "aliases": [
          "robert sanchez",
          "sanchez"
        ],
        "weight": 23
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
        "weight": 8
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
        "weight": 9
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 11
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 14
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 15
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane",
          "mané"
        ],
        "weight": 12
      },
      {
        "label": "Roberto Firmino",
        "aliases": [
          "firmino",
          "roberto firmino"
        ],
        "weight": 13
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "henderson",
          "jordan henderson"
        ],
        "weight": 17
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent",
          "taa",
          "trent alexander-arnold",
          "alexander-arnold",
          "alexander arnold",
          "trent alexander arnold",
          "trent alexanderarnold",
          "arnold"
        ],
        "weight": 10
      },
      {
        "label": "Andrew Robertson",
        "aliases": [
          "robertson",
          "andrew robertson",
          "robbo"
        ],
        "weight": 13
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker",
          "alisson"
        ],
        "weight": 12
      },
      {
        "label": "Philippe Coutinho",
        "aliases": [
          "coutinho",
          "philippe coutinho"
        ],
        "weight": 18
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 16
      },
      {
        "label": "Dirk Kuyt",
        "aliases": [
          "kuyt",
          "dirk kuyt"
        ],
        "weight": 24
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "reina",
          "pepe reina"
        ],
        "weight": 25
      },
      {
        "label": "Daniel Agger",
        "aliases": [
          "agger",
          "daniel agger"
        ],
        "weight": 27
      },
      {
        "label": "Lucas Leiva",
        "aliases": [
          "lucas",
          "lucas leiva",
          "leiva"
        ],
        "weight": 26
      },
      {
        "label": "Martin Skrtel",
        "aliases": [
          "skrtel",
          "martin skrtel"
        ],
        "weight": 28
      },
      {
        "label": "Sami Hyypia",
        "aliases": [
          "hyypia",
          "sami hyypia",
          "hyypiä"
        ],
        "weight": 25
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler",
          "robbie fowler"
        ],
        "weight": 17
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 15
      },
      {
        "label": "John Barnes",
        "aliases": [
          "barnes",
          "john barnes"
        ],
        "weight": 20
      },
      {
        "label": "Steve McManaman",
        "aliases": [
          "mcmanaman",
          "steve mcmanaman"
        ],
        "weight": 29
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
        "weight": 23
      },
      {
        "label": "Luis Diaz",
        "aliases": [
          "luis diaz",
          "diaz",
          "luis díaz"
        ],
        "weight": 14
      },
      {
        "label": "Darwin Nunez",
        "aliases": [
          "darwin nunez",
          "nunez",
          "núñez",
          "darwin"
        ],
        "weight": 15
      },
      {
        "label": "Cody Gakpo",
        "aliases": [
          "cody gakpo",
          "gakpo"
        ],
        "weight": 16
      },
      {
        "label": "Dominik Szoboszlai",
        "aliases": [
          "dominik szoboszlai",
          "szoboszlai"
        ],
        "weight": 17
      },
      {
        "label": "Alexis Mac Allister",
        "aliases": [
          "alexis mac allister",
          "mac allister",
          "macallister",
          "allister"
        ],
        "weight": 15
      },
      {
        "label": "Ryan Gravenberch",
        "aliases": [
          "ryan gravenberch",
          "gravenberch"
        ],
        "weight": 18
      },
      {
        "label": "Ibrahima Konate",
        "aliases": [
          "ibrahima konate",
          "konate",
          "konaté"
        ],
        "weight": 16
      },
      {
        "label": "Diogo Jota",
        "aliases": [
          "diogo jota",
          "jota"
        ],
        "weight": 14
      },
      {
        "label": "Curtis Jones",
        "aliases": [
          "curtis jones",
          "jones"
        ],
        "weight": 22
      },
      {
        "label": "Harvey Elliott",
        "aliases": [
          "harvey elliott",
          "elliott"
        ],
        "weight": 23
      },
      {
        "label": "Wataru Endo",
        "aliases": [
          "wataru endo",
          "endo"
        ],
        "weight": 26
      },
      {
        "label": "Fabinho",
        "aliases": [
          "fabinho"
        ],
        "weight": 19
      },
      {
        "label": "Thiago Alcantara",
        "aliases": [
          "thiago alcantara",
          "thiago",
          "alcantara"
        ],
        "weight": 20
      },
      {
        "label": "Joël Matip",
        "aliases": [
          "joël matip",
          "matip",
          "joel matip"
        ],
        "weight": 21
      },
      {
        "label": "Federico Chiesa",
        "aliases": [
          "federico chiesa",
          "chiesa"
        ],
        "weight": 18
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
        "weight": 11
      },
      {
        "label": "Roy Keane",
        "aliases": [
          "keane",
          "roy keane"
        ],
        "weight": 13
      },
      {
        "label": "Eric Cantona",
        "aliases": [
          "cantona",
          "eric cantona"
        ],
        "weight": 14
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
          "ole gunnar solskjaer",
          "solskjær"
        ],
        "weight": 18
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy",
          "ruud van nistelrooy",
          "nistelrooy"
        ],
        "weight": 14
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
        "label": "Nemanja Vidic",
        "aliases": [
          "vidic",
          "nemanja vidic",
          "vidić"
        ],
        "weight": 15
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "neville",
          "gary neville"
        ],
        "weight": 16
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel",
          "peter schmeichel"
        ],
        "weight": 15
      },
      {
        "label": "Bruno Fernandes",
        "aliases": [
          "bruno",
          "bruno fernandes",
          "fernandes"
        ],
        "weight": 10
      },
      {
        "label": "Marcus Rashford",
        "aliases": [
          "rashford",
          "marcus rashford"
        ],
        "weight": 12
      },
      {
        "label": "Anthony Martial",
        "aliases": [
          "martial",
          "anthony martial"
        ],
        "weight": 22
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 20
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
        ],
        "weight": 14
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov",
          "dimitar berbatov"
        ],
        "weight": 20
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 18
      },
      {
        "label": "Patrice Evra",
        "aliases": [
          "evra",
          "patrice evra"
        ],
        "weight": 19
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar",
          "edwin van der sar",
          "sar"
        ],
        "weight": 17
      },
      {
        "label": "Nani",
        "aliases": [
          "nani"
        ],
        "weight": 23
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
          "ji-sung",
          "park ji sung",
          "park jisung",
          "sung"
        ],
        "weight": 24
      },
      {
        "label": "Michael Carrick",
        "aliases": [
          "carrick",
          "michael carrick"
        ],
        "weight": 21
      },
      {
        "label": "Phil Neville",
        "aliases": [
          "phil neville",
          "neville"
        ],
        "weight": 26
      },
      {
        "label": "Kobbie Mainoo",
        "aliases": [
          "kobbie mainoo",
          "mainoo"
        ],
        "weight": 16
      },
      {
        "label": "Alejandro Garnacho",
        "aliases": [
          "alejandro garnacho",
          "garnacho"
        ],
        "weight": 14
      },
      {
        "label": "Rasmus Hojlund",
        "aliases": [
          "rasmus hojlund",
          "hojlund",
          "højlund"
        ],
        "weight": 15
      },
      {
        "label": "Lisandro Martinez",
        "aliases": [
          "lisandro martinez",
          "lisandro",
          "martinez"
        ],
        "weight": 15
      },
      {
        "label": "Casemiro",
        "aliases": [
          "casemiro"
        ],
        "weight": 14
      },
      {
        "label": "Andre Onana",
        "aliases": [
          "andre onana",
          "onana"
        ],
        "weight": 17
      },
      {
        "label": "Diogo Dalot",
        "aliases": [
          "diogo dalot",
          "dalot"
        ],
        "weight": 18
      },
      {
        "label": "Luke Shaw",
        "aliases": [
          "luke shaw",
          "shaw"
        ],
        "weight": 16
      },
      {
        "label": "Harry Maguire",
        "aliases": [
          "harry maguire",
          "maguire"
        ],
        "weight": 19
      },
      {
        "label": "Scott McTominay",
        "aliases": [
          "scott mctominay",
          "mctominay"
        ],
        "weight": 20
      },
      {
        "label": "Antony",
        "aliases": [
          "antony"
        ],
        "weight": 22
      },
      {
        "label": "Mason Mount",
        "aliases": [
          "mason mount",
          "mount"
        ],
        "weight": 21
      },
      {
        "label": "Joshua Zirkzee",
        "aliases": [
          "joshua zirkzee",
          "zirkzee"
        ],
        "weight": 20
      },
      {
        "label": "Manuel Ugarte",
        "aliases": [
          "manuel ugarte",
          "ugarte"
        ],
        "weight": 19
      },
      {
        "label": "Noussair Mazraoui",
        "aliases": [
          "noussair mazraoui",
          "mazraoui"
        ],
        "weight": 23
      },
      {
        "label": "Leny Yoro",
        "aliases": [
          "leny yoro",
          "yoro"
        ],
        "weight": 22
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
          "sergio aguero",
          "kun"
        ],
        "weight": 9
      },
      {
        "label": "David Silva",
        "aliases": [
          "silva",
          "david silva"
        ],
        "weight": 11
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "yaya",
          "yaya toure",
          "toure"
        ],
        "weight": 13
      },
      {
        "label": "Vincent Kompany",
        "aliases": [
          "kompany",
          "vincent kompany"
        ],
        "weight": 14
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden",
          "phil foden"
        ],
        "weight": 10
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodrigo hernandez",
          "rodri"
        ],
        "weight": 11
      },
      {
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo",
          "bernardo silva",
          "silva"
        ],
        "weight": 12
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 13
      },
      {
        "label": "Fernandinho",
        "aliases": [
          "fernandinho"
        ],
        "weight": 16
      },
      {
        "label": "Ederson",
        "aliases": [
          "ederson"
        ],
        "weight": 14
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "walker",
          "kyle walker"
        ],
        "weight": 15
      },
      {
        "label": "John Stones",
        "aliases": [
          "stones",
          "john stones"
        ],
        "weight": 17
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan",
          "ilkay gundogan",
          "gündogan"
        ],
        "weight": 14
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish",
          "jack grealish"
        ],
        "weight": 16
      },
      {
        "label": "Ruben Dias",
        "aliases": [
          "dias",
          "ruben dias",
          "rúben dias"
        ],
        "weight": 13
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 18
      },
      {
        "label": "Mario Balotelli",
        "aliases": [
          "balotelli",
          "mario balotelli"
        ],
        "weight": 22
      },
      {
        "label": "Samir Nasri",
        "aliases": [
          "nasri",
          "samir nasri"
        ],
        "weight": 24
      },
      {
        "label": "Joe Hart",
        "aliases": [
          "hart",
          "joe hart"
        ],
        "weight": 20
      },
      {
        "label": "Shaun Wright-Phillips",
        "aliases": [
          "wright phillips",
          "shaun wright-phillips",
          "wright-phillips",
          "shaun wright phillips",
          "shaun wrightphillips",
          "phillips"
        ],
        "weight": 28
      },
      {
        "label": "Craig Bellamy",
        "aliases": [
          "bellamy",
          "craig bellamy"
        ],
        "weight": 27
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "anelka",
          "nicolas anelka"
        ],
        "weight": 23
      },
      {
        "label": "Robinho",
        "aliases": [
          "robinho"
        ],
        "weight": 25
      },
      {
        "label": "Pablo Zabaleta",
        "aliases": [
          "zabaleta",
          "pablo zabaleta"
        ],
        "weight": 19
      },
      {
        "label": "Jeremy Doku",
        "aliases": [
          "jeremy doku",
          "doku"
        ],
        "weight": 18
      },
      {
        "label": "Savinho",
        "aliases": [
          "savinho",
          "savio"
        ],
        "weight": 20
      },
      {
        "label": "Josko Gvardiol",
        "aliases": [
          "josko gvardiol",
          "gvardiol"
        ],
        "weight": 17
      },
      {
        "label": "Mateo Kovacic",
        "aliases": [
          "mateo kovacic",
          "kovacic",
          "kovačić"
        ],
        "weight": 19
      },
      {
        "label": "Rico Lewis",
        "aliases": [
          "rico lewis",
          "lewis"
        ],
        "weight": 22
      },
      {
        "label": "Nathan Ake",
        "aliases": [
          "nathan ake",
          "ake",
          "aké"
        ],
        "weight": 18
      },
      {
        "label": "Manuel Akanji",
        "aliases": [
          "manuel akanji",
          "akanji"
        ],
        "weight": 20
      },
      {
        "label": "Omar Marmoush",
        "aliases": [
          "omar marmoush",
          "marmoush"
        ],
        "weight": 19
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
          "heung-min",
          "heung min son",
          "son heung min",
          "son heungmin",
          "min",
          "heung-min son",
          "heungmin son",
          "heung min"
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
        "weight": 11
      },
      {
        "label": "Christian Eriksen",
        "aliases": [
          "eriksen",
          "christian eriksen"
        ],
        "weight": 13
      },
      {
        "label": "Dele Alli",
        "aliases": [
          "dele",
          "dele alli",
          "alli"
        ],
        "weight": 15
      },
      {
        "label": "Hugo Lloris",
        "aliases": [
          "lloris",
          "hugo lloris"
        ],
        "weight": 14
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
        "weight": 17
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "keane",
          "robbie keane"
        ],
        "weight": 18
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe",
          "jermain defoe"
        ],
        "weight": 16
      },
      {
        "label": "Glenn Hoddle",
        "aliases": [
          "hoddle",
          "glenn hoddle"
        ],
        "weight": 24
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham",
          "teddy sheringham"
        ],
        "weight": 20
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "klinsmann",
          "jurgen klinsmann"
        ],
        "weight": 23
      },
      {
        "label": "David Ginola",
        "aliases": [
          "ginola",
          "david ginola"
        ],
        "weight": 26
      },
      {
        "label": "Rafael van der Vaart",
        "aliases": [
          "van der vaart",
          "rafael van der vaart",
          "vaart"
        ],
        "weight": 21
      },
      {
        "label": "Aaron Lennon",
        "aliases": [
          "lennon",
          "aaron lennon"
        ],
        "weight": 25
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
        "weight": 19
      },
      {
        "label": "Toby Alderweireld",
        "aliases": [
          "alderweireld",
          "toby alderweireld"
        ],
        "weight": 20
      },
      {
        "label": "Mousa Dembele",
        "aliases": [
          "dembele",
          "mousa dembele"
        ],
        "weight": 22
      },
      {
        "label": "Richarlison",
        "aliases": [
          "richarlison"
        ],
        "weight": 14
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
        "label": "Yves Bissouma",
        "aliases": [
          "bissouma",
          "yves bissouma"
        ],
        "weight": 16
      },
      {
        "label": "Cristian Romero",
        "aliases": [
          "romero",
          "cristian romero",
          "cuti"
        ],
        "weight": 12
      },
      {
        "label": "Pedro Porro",
        "aliases": [
          "porro",
          "pedro porro"
        ],
        "weight": 14
      },
      {
        "label": "Brennan Johnson",
        "aliases": [
          "johnson",
          "brennan johnson"
        ],
        "weight": 14
      },
      {
        "label": "Destiny Udogie",
        "aliases": [
          "destiny udogie",
          "udogie"
        ],
        "weight": 15
      },
      {
        "label": "Micky van de Ven",
        "aliases": [
          "micky van de ven",
          "van de ven",
          "ven",
          "de ven"
        ],
        "weight": 13
      },
      {
        "label": "Dejan Kulusevski",
        "aliases": [
          "dejan kulusevski",
          "kulusevski"
        ],
        "weight": 13
      },
      {
        "label": "Pape Matar Sarr",
        "aliases": [
          "pape matar sarr",
          "sarr",
          "pape sarr",
          "matar sarr"
        ],
        "weight": 17
      },
      {
        "label": "Guglielmo Vicario",
        "aliases": [
          "guglielmo vicario",
          "vicario"
        ],
        "weight": 15
      },
      {
        "label": "Dominic Solanke",
        "aliases": [
          "dominic solanke",
          "solanke"
        ],
        "weight": 15
      },
      {
        "label": "Archie Gray",
        "aliases": [
          "archie gray",
          "gray"
        ],
        "weight": 20
      },
      {
        "label": "Lucas Bergvall",
        "aliases": [
          "lucas bergvall",
          "bergvall"
        ],
        "weight": 19
      },
      {
        "label": "Luca Williams-Barnett",
        "aliases": [
          "luca williams-barnett",
          "williams-barnett",
          "williams barnett",
          "william barnett",
          "williamsbarnett",
          "barnett",
          "luca williams barnett",
          "luca barnett",
          "lwb",
          "luca williamsbarnett"
        ],
        "weight": 12
      },
      {
        "label": "Antonín Kinský",
        "aliases": [
          "antin kinsky",
          "antonin kinsky",
          "antonin kinský",
          "antonín kinsky",
          "antonín kinský",
          "kinsky",
          "kinský"
        ],
        "weight": 14
      },
      {
        "label": "Rodrigo Bentancur",
        "aliases": [
          "rodrigo bentancur",
          "bentancur",
          "betancur"
        ],
        "weight": 13
      },
      {
        "label": "Radu Dragusin",
        "aliases": [
          "radu dragusin",
          "dragusin",
          "drăgușin",
          "dragushin"
        ],
        "weight": 18
      },
      {
        "label": "Mathys Tel",
        "aliases": [
          "mathys tel",
          "tel"
        ],
        "weight": 16
      },
      {
        "label": "Djed Spence",
        "aliases": [
          "djed spence",
          "spence"
        ],
        "weight": 19
      },
      {
        "label": "Mikey Moore",
        "aliases": [
          "mikey moore",
          "moore"
        ],
        "weight": 21
      },
      {
        "label": "Wilson Odobert",
        "aliases": [
          "wilson odobert",
          "odobert"
        ],
        "weight": 18
      },
      {
        "label": "Xavi Simons",
        "aliases": [
          "xavi simons",
          "simons"
        ],
        "weight": 17
      },
      {
        "label": "Kevin Danso",
        "aliases": [
          "kevin danso",
          "danso"
        ],
        "weight": 20
      },
      {
        "label": "Joao Palhinha",
        "aliases": [
          "joao palhinha",
          "palhinha"
        ],
        "weight": 18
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
        "weight": 15
      },
      {
        "label": "Shay Given",
        "aliases": [
          "given",
          "shay given"
        ],
        "weight": 19
      },
      {
        "label": "Nolberto Solano",
        "aliases": [
          "solano",
          "nolberto solano"
        ],
        "weight": 21
      },
      {
        "label": "Craig Bellamy",
        "aliases": [
          "bellamy",
          "craig bellamy"
        ],
        "weight": 22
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
        "weight": 24
      },
      {
        "label": "Yohan Cabaye",
        "aliases": [
          "cabaye",
          "yohan cabaye"
        ],
        "weight": 23
      },
      {
        "label": "Fabricio Coloccini",
        "aliases": [
          "coloccini",
          "fabricio coloccini"
        ],
        "weight": 25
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
        "weight": 13
      },
      {
        "label": "Allan Saint-Maximin",
        "aliases": [
          "saint maximin",
          "asm",
          "allan saint-maximin",
          "saint-maximin",
          "allan saint maximin",
          "allan saintmaximin",
          "maximin"
        ],
        "weight": 14
      },
      {
        "label": "Bruno Guimaraes",
        "aliases": [
          "guimaraes",
          "bruno guimaraes",
          "guimarães"
        ],
        "weight": 10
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
        "weight": 9
      },
      {
        "label": "Miguel Almiron",
        "aliases": [
          "almiron",
          "miguel almiron",
          "almirón"
        ],
        "weight": 15
      },
      {
        "label": "Joelinton",
        "aliases": [
          "joelinton"
        ],
        "weight": 15
      },
      {
        "label": "Sven Botman",
        "aliases": [
          "botman",
          "sven botman"
        ],
        "weight": 16
      },
      {
        "label": "Nick Pope",
        "aliases": [
          "pope",
          "nick pope"
        ],
        "weight": 14
      },
      {
        "label": "Anthony Gordon",
        "aliases": [
          "gordon",
          "anthony gordon"
        ],
        "weight": 12
      },
      {
        "label": "Hatem Ben Arfa",
        "aliases": [
          "ben arfa",
          "hatem ben arfa",
          "arfa"
        ],
        "weight": 26
      },
      {
        "label": "Obafemi Martins",
        "aliases": [
          "martins",
          "obafemi martins"
        ],
        "weight": 27
      },
      {
        "label": "Demba Ba",
        "aliases": [
          "ba",
          "demba ba"
        ],
        "weight": 18
      },
      {
        "label": "Cheick Tiote",
        "aliases": [
          "tiote",
          "cheick tiote",
          "tioté"
        ],
        "weight": 28
      },
      {
        "label": "Sean Longstaff",
        "aliases": [
          "sean longstaff",
          "longstaff"
        ],
        "weight": 22
      },
      {
        "label": "Jacob Murphy",
        "aliases": [
          "jacob murphy",
          "murphy"
        ],
        "weight": 20
      },
      {
        "label": "Fabian Schar",
        "aliases": [
          "fabian schar",
          "schar",
          "schär"
        ],
        "weight": 18
      },
      {
        "label": "Dan Burn",
        "aliases": [
          "dan burn",
          "burn"
        ],
        "weight": 17
      },
      {
        "label": "Sandro Tonali",
        "aliases": [
          "sandro tonali",
          "tonali"
        ],
        "weight": 14
      },
      {
        "label": "Harvey Barnes",
        "aliases": [
          "harvey barnes",
          "barnes"
        ],
        "weight": 16
      },
      {
        "label": "Tino Livramento",
        "aliases": [
          "tino livramento",
          "livramento"
        ],
        "weight": 17
      },
      {
        "label": "Lewis Hall",
        "aliases": [
          "lewis hall",
          "hall"
        ],
        "weight": 21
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
        "weight": 17
      },
      {
        "label": "Paolo Di Canio",
        "aliases": [
          "di canio",
          "paolo di canio",
          "canio"
        ],
        "weight": 18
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
        "weight": 9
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
        "weight": 10
      },
      {
        "label": "Lucas Paqueta",
        "aliases": [
          "paqueta",
          "lucas paqueta",
          "paquetá"
        ],
        "weight": 12
      },
      {
        "label": "Kurt Zouma",
        "aliases": [
          "zouma",
          "kurt zouma"
        ],
        "weight": 16
      },
      {
        "label": "Tomas Soucek",
        "aliases": [
          "soucek",
          "tomas soucek",
          "souček"
        ],
        "weight": 13
      },
      {
        "label": "Aaron Cresswell",
        "aliases": [
          "cresswell",
          "aaron cresswell"
        ],
        "weight": 20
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
        "weight": 12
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
        "weight": 11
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
        "weight": 23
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
        "weight": 21
      },
      {
        "label": "Emerson Palmieri",
        "aliases": [
          "emerson",
          "emerson palmieri",
          "palmieri"
        ],
        "weight": 33
      },
      {
        "label": "Mohammed Kudus",
        "aliases": [
          "mohammed kudus",
          "kudus"
        ],
        "weight": 14
      },
      {
        "label": "Alphonse Areola",
        "aliases": [
          "alphonse areola",
          "areola"
        ],
        "weight": 18
      },
      {
        "label": "Vladimir Coufal",
        "aliases": [
          "vladimir coufal",
          "coufal"
        ],
        "weight": 22
      },
      {
        "label": "Edson Alvarez",
        "aliases": [
          "edson alvarez",
          "alvarez"
        ],
        "weight": 17
      },
      {
        "label": "Crysencio Summerville",
        "aliases": [
          "crysencio summerville",
          "summerville"
        ],
        "weight": 19
      },
      {
        "label": "Niclas Fullkrug",
        "aliases": [
          "niclas fullkrug",
          "fullkrug",
          "füllkrug"
        ],
        "weight": 18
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
        "weight": 16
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
        "weight": 14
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
        "weight": 25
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
        "weight": 9
      },
      {
        "label": "Emiliano Martinez",
        "aliases": [
          "martinez",
          "dibu",
          "emiliano martinez"
        ],
        "weight": 10
      },
      {
        "label": "John McGinn",
        "aliases": [
          "mcginn",
          "john mcginn"
        ],
        "weight": 12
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
        "weight": 21
      },
      {
        "label": "Ezri Konsa",
        "aliases": [
          "konsa",
          "ezri konsa"
        ],
        "weight": 18
      },
      {
        "label": "Boubacar Kamara",
        "aliases": [
          "kamara",
          "boubacar kamara"
        ],
        "weight": 17
      },
      {
        "label": "Leon Bailey",
        "aliases": [
          "bailey",
          "leon bailey"
        ],
        "weight": 18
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
        "weight": 14
      },
      {
        "label": "Pau Torres",
        "aliases": [
          "pau",
          "pau torres",
          "torres"
        ],
        "weight": 17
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
      },
      {
        "label": "Morgan Rogers",
        "aliases": [
          "morgan rogers",
          "rogers"
        ],
        "weight": 15
      },
      {
        "label": "Amadou Onana",
        "aliases": [
          "amadou onana",
          "onana"
        ],
        "weight": 16
      },
      {
        "label": "Lucas Digne",
        "aliases": [
          "lucas digne",
          "digne"
        ],
        "weight": 19
      },
      {
        "label": "Jacob Ramsey",
        "aliases": [
          "jacob ramsey",
          "ramsey"
        ],
        "weight": 20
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
        "weight": 9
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
        "weight": 15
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
        "weight": 20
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
        "weight": 12
      },
      {
        "label": "Wilfred Ndidi",
        "aliases": [
          "ndidi",
          "wilfred ndidi"
        ],
        "weight": 16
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
        "weight": 15
      },
      {
        "label": "Youri Tielemans",
        "aliases": [
          "tielemans",
          "youri tielemans"
        ],
        "weight": 14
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
        "weight": 17
      },
      {
        "label": "Ricardo Pereira",
        "aliases": [
          "ricardo",
          "ricardo pereira",
          "pereira"
        ],
        "weight": 18
      },
      {
        "label": "Kelechi Iheanacho",
        "aliases": [
          "iheanacho",
          "kelechi iheanacho"
        ],
        "weight": 16
      },
      {
        "label": "Patson Daka",
        "aliases": [
          "daka",
          "patson daka"
        ],
        "weight": 22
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
      },
      {
        "label": "Stephy Mavididi",
        "aliases": [
          "stephy mavididi",
          "mavididi"
        ],
        "weight": 24
      },
      {
        "label": "Abdul Fatawu",
        "aliases": [
          "abdul fatawu",
          "fatawu"
        ],
        "weight": 25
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
        "weight": 9
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 11
      },
      {
        "label": "Theo Walcott",
        "aliases": [
          "walcott",
          "theo walcott"
        ],
        "weight": 14
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale",
          "gareth bale"
        ],
        "weight": 12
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
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 11
      },
      {
        "label": "Adam Lallana",
        "aliases": [
          "lallana",
          "adam lallana"
        ],
        "weight": 12
      },
      {
        "label": "Rickie Lambert",
        "aliases": [
          "lambert",
          "rickie lambert"
        ],
        "weight": 16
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
          "ward-prowse",
          "james ward prowse",
          "james wardprowse"
        ],
        "weight": 10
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
          "pierre-emile hojbjerg",
          "højbjerg",
          "pierre emile hojbjerg",
          "pierreemile hojbjerg"
        ],
        "weight": 17
      },
      {
        "label": "Dusan Tadic",
        "aliases": [
          "tadic",
          "dusan tadic"
        ],
        "weight": 15
      },
      {
        "label": "Maya Yoshida",
        "aliases": [
          "yoshida",
          "maya yoshida"
        ],
        "weight": 22
      },
      {
        "label": "Fraser Forster",
        "aliases": [
          "forster",
          "fraser forster"
        ],
        "weight": 20
      },
      {
        "label": "Jose Fonte",
        "aliases": [
          "fonte",
          "jose fonte"
        ],
        "weight": 18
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
        "weight": 16
      },
      {
        "label": "Che Adams",
        "aliases": [
          "adams",
          "che adams"
        ],
        "weight": 19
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
          "oxlade-chamberlain",
          "alex oxlade chamberlain",
          "alex oxladechamberlain"
        ],
        "weight": 15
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
      },
      {
        "label": "Tyler Dibling",
        "aliases": [
          "tyler dibling",
          "dibling"
        ],
        "weight": 24
      },
      {
        "label": "Flynn Downes",
        "aliases": [
          "flynn downes",
          "downes"
        ],
        "weight": 23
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
        "weight": 15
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
        "weight": 9
      },
      {
        "label": "Michael Olise",
        "aliases": [
          "olise",
          "michael olise"
        ],
        "weight": 12
      },
      {
        "label": "Marc Guehi",
        "aliases": [
          "guehi",
          "marc guehi",
          "guéhi"
        ],
        "weight": 14
      },
      {
        "label": "Joachim Andersen",
        "aliases": [
          "andersen",
          "joachim andersen"
        ],
        "weight": 16
      },
      {
        "label": "Jordan Ayew",
        "aliases": [
          "ayew",
          "jordan ayew"
        ],
        "weight": 15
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
        "weight": 22
      },
      {
        "label": "Clinton Morrison",
        "aliases": [
          "morrison",
          "clinton morrison"
        ],
        "weight": 26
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
        "weight": 24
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
      },
      {
        "label": "Jean-Philippe Mateta",
        "aliases": [
          "jean-philippe mateta",
          "mateta",
          "jean philippe mateta",
          "jeanphilippe mateta"
        ],
        "weight": 13
      },
      {
        "label": "Jefferson Lerma",
        "aliases": [
          "jefferson lerma",
          "lerma"
        ],
        "weight": 18
      },
      {
        "label": "Tyrick Mitchell",
        "aliases": [
          "tyrick mitchell",
          "mitchell"
        ],
        "weight": 20
      },
      {
        "label": "Daniel Munoz",
        "aliases": [
          "daniel munoz",
          "munoz",
          "muñoz"
        ],
        "weight": 19
      },
      {
        "label": "Adam Wharton",
        "aliases": [
          "adam wharton",
          "wharton"
        ],
        "weight": 17
      },
      {
        "label": "Dean Henderson",
        "aliases": [
          "dean henderson",
          "henderson"
        ],
        "weight": 16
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
        "weight": 18
      },
      {
        "label": "Danny Murphy",
        "aliases": [
          "murphy",
          "danny murphy"
        ],
        "weight": 17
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
          "aleksandar mitrovic",
          "mitrović"
        ],
        "weight": 10
      },
      {
        "label": "Tom Cairney",
        "aliases": [
          "cairney",
          "tom cairney"
        ],
        "weight": 16
      },
      {
        "label": "Harry Wilson",
        "aliases": [
          "wilson",
          "harry wilson"
        ],
        "weight": 15
      },
      {
        "label": "Andreas Pereira",
        "aliases": [
          "pereira",
          "andreas pereira"
        ],
        "weight": 14
      },
      {
        "label": "Tim Ream",
        "aliases": [
          "ream",
          "tim ream"
        ],
        "weight": 20
      },
      {
        "label": "Antonee Robinson",
        "aliases": [
          "robinson",
          "antonee robinson"
        ],
        "weight": 13
      },
      {
        "label": "Joao Palhinha",
        "aliases": [
          "palhinha",
          "joao palhinha"
        ],
        "weight": 13
      },
      {
        "label": "Bernd Leno",
        "aliases": [
          "leno",
          "bernd leno"
        ],
        "weight": 12
      },
      {
        "label": "Raul Jimenez",
        "aliases": [
          "jimenez",
          "raul jimenez",
          "jiménez"
        ],
        "weight": 14
      },
      {
        "label": "Willian",
        "aliases": [
          "willian"
        ],
        "weight": 17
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
        "weight": 11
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
      },
      {
        "label": "Alex Iwobi",
        "aliases": [
          "alex iwobi",
          "iwobi"
        ],
        "weight": 12
      },
      {
        "label": "Calvin Bassey",
        "aliases": [
          "calvin bassey",
          "bassey"
        ],
        "weight": 19
      },
      {
        "label": "Kenny Tete",
        "aliases": [
          "kenny tete",
          "tete"
        ],
        "weight": 21
      },
      {
        "label": "Emile Smith Rowe",
        "aliases": [
          "emile smith rowe",
          "smith rowe",
          "esr",
          "rowe"
        ],
        "weight": 15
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
          "pascal gross",
          "groß"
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
        "weight": 19
      },
      {
        "label": "Leandro Trossard",
        "aliases": [
          "trossard",
          "leandro trossard"
        ],
        "weight": 13
      },
      {
        "label": "Yves Bissouma",
        "aliases": [
          "bissouma",
          "yves bissouma"
        ],
        "weight": 14
      },
      {
        "label": "Moises Caicedo",
        "aliases": [
          "caicedo",
          "moises caicedo"
        ],
        "weight": 12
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
        "weight": 10
      },
      {
        "label": "Evan Ferguson",
        "aliases": [
          "ferguson",
          "evan ferguson"
        ],
        "weight": 15
      },
      {
        "label": "Danny Welbeck",
        "aliases": [
          "welbeck",
          "danny welbeck"
        ],
        "weight": 14
      },
      {
        "label": "Adam Webster",
        "aliases": [
          "webster",
          "adam webster"
        ],
        "weight": 20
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
        "weight": 13
      },
      {
        "label": "Pervis Estupinan",
        "aliases": [
          "estupinan",
          "pervis estupinan",
          "estupiñán"
        ],
        "weight": 16
      },
      {
        "label": "Adam Lallana",
        "aliases": [
          "lallana",
          "adam lallana"
        ],
        "weight": 18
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
      },
      {
        "label": "Bart Verbruggen",
        "aliases": [
          "bart verbruggen",
          "verbruggen"
        ],
        "weight": 21
      },
      {
        "label": "Simon Adingra",
        "aliases": [
          "simon adingra",
          "adingra"
        ],
        "weight": 20
      },
      {
        "label": "Carlos Baleba",
        "aliases": [
          "carlos baleba",
          "baleba"
        ],
        "weight": 19
      },
      {
        "label": "Georginio Rutter",
        "aliases": [
          "georginio rutter",
          "rutter"
        ],
        "weight": 18
      },
      {
        "label": "Yankuba Minteh",
        "aliases": [
          "yankuba minteh",
          "minteh"
        ],
        "weight": 22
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
        "weight": 13
      },
      {
        "label": "Rui Patricio",
        "aliases": [
          "patricio",
          "rui patricio"
        ],
        "weight": 15
      },
      {
        "label": "Diogo Jota",
        "aliases": [
          "jota",
          "diogo jota"
        ],
        "weight": 12
      },
      {
        "label": "Pedro Neto",
        "aliases": [
          "neto",
          "pedro neto"
        ],
        "weight": 12
      },
      {
        "label": "Matheus Cunha",
        "aliases": [
          "cunha",
          "matheus cunha"
        ],
        "weight": 10
      },
      {
        "label": "Max Kilman",
        "aliases": [
          "kilman",
          "max kilman"
        ],
        "weight": 16
      },
      {
        "label": "Conor Coady",
        "aliases": [
          "coady",
          "conor coady"
        ],
        "weight": 16
      },
      {
        "label": "Willy Boly",
        "aliases": [
          "boly",
          "willy boly"
        ],
        "weight": 20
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
        "weight": 18
      },
      {
        "label": "Hwang Hee-chan",
        "aliases": [
          "hwang",
          "hwang hee-chan",
          "hee-chan",
          "hee chan",
          "hwang hee chan",
          "hwang heechan"
        ],
        "weight": 13
      },
      {
        "label": "Nelson Semedo",
        "aliases": [
          "semedo",
          "nelson semedo"
        ],
        "weight": 15
      },
      {
        "label": "Jose Sa",
        "aliases": [
          "sa",
          "jose sa",
          "josé sá"
        ],
        "weight": 14
      },
      {
        "label": "Steve Bull",
        "aliases": [
          "bull",
          "steve bull"
        ],
        "weight": 22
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
      },
      {
        "label": "Mario Lemina",
        "aliases": [
          "mario lemina",
          "lemina"
        ],
        "weight": 18
      },
      {
        "label": "Joao Gomes",
        "aliases": [
          "joao gomes",
          "gomes"
        ],
        "weight": 17
      },
      {
        "label": "Rayan Ait-Nouri",
        "aliases": [
          "rayan ait-nouri",
          "ait nouri",
          "rayan ait nouri",
          "rayan aitnouri",
          "ait-nouri"
        ],
        "weight": 14
      },
      {
        "label": "Jorgen Strand Larsen",
        "aliases": [
          "jorgen strand larsen",
          "strand larsen",
          "larsen"
        ],
        "weight": 15
      },
      {
        "label": "Pablo Sarabia",
        "aliases": [
          "pablo sarabia",
          "sarabia"
        ],
        "weight": 19
      },
      {
        "label": "Tommy Doyle",
        "aliases": [
          "tommy doyle",
          "doyle"
        ],
        "weight": 23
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
        "weight": 20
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
        "weight": 18
      },
      {
        "label": "Harry Kewell",
        "aliases": [
          "kewell",
          "harry kewell"
        ],
        "weight": 14
      },
      {
        "label": "Mark Viduka",
        "aliases": [
          "viduka",
          "mark viduka"
        ],
        "weight": 13
      },
      {
        "label": "Alan Smith",
        "aliases": [
          "smith",
          "alan smith"
        ],
        "weight": 16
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
        "weight": 10
      },
      {
        "label": "Jack Harrison",
        "aliases": [
          "harrison",
          "jack harrison"
        ],
        "weight": 14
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
        "weight": 15
      },
      {
        "label": "Crysencio Summerville",
        "aliases": [
          "summerville",
          "crysencio summerville"
        ],
        "weight": 13
      },
      {
        "label": "Georginio Rutter",
        "aliases": [
          "rutter",
          "georginio rutter"
        ],
        "weight": 16
      },
      {
        "label": "Wilfried Gnonto",
        "aliases": [
          "gnonto",
          "wilfried gnonto"
        ],
        "weight": 17
      },
      {
        "label": "Jermaine Beckford",
        "aliases": [
          "beckford",
          "jermaine beckford"
        ],
        "weight": 24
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
        "weight": 22
      },
      {
        "label": "Lee Bowyer",
        "aliases": [
          "bowyer",
          "lee bowyer"
        ],
        "weight": 23
      },
      {
        "label": "Ethan Ampadu",
        "aliases": [
          "ethan ampadu",
          "ampadu"
        ],
        "weight": 18
      },
      {
        "label": "Junior Firpo",
        "aliases": [
          "junior firpo",
          "firpo"
        ],
        "weight": 20
      },
      {
        "label": "Pascal Struijk",
        "aliases": [
          "pascal struijk",
          "struijk"
        ],
        "weight": 19
      },
      {
        "label": "Brenden Aaronson",
        "aliases": [
          "brenden aaronson",
          "aaronson"
        ],
        "weight": 21
      },
      {
        "label": "Joel Piroe",
        "aliases": [
          "joel piroe",
          "piroe",
          "piroé"
        ],
        "weight": 17
      },
      {
        "label": "Manor Solomon",
        "aliases": [
          "manor solomon",
          "solomon"
        ],
        "weight": 19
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
        "weight": 18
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
        "weight": 15
      },
      {
        "label": "Des Walker",
        "aliases": [
          "walker",
          "des walker"
        ],
        "weight": 19
      },
      {
        "label": "Stan Collymore",
        "aliases": [
          "collymore",
          "stan collymore"
        ],
        "weight": 17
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
          "gibbs-white",
          "morgan gibbs white",
          "morgan gibbswhite",
          "gibbswhite"
        ],
        "weight": 10
      },
      {
        "label": "Taiwo Awoniyi",
        "aliases": [
          "awoniyi",
          "taiwo awoniyi"
        ],
        "weight": 14
      },
      {
        "label": "Chris Wood",
        "aliases": [
          "wood",
          "chris wood"
        ],
        "weight": 12
      },
      {
        "label": "Murillo",
        "aliases": [
          "murillo"
        ],
        "weight": 15
      },
      {
        "label": "Neco Williams",
        "aliases": [
          "williams",
          "neco williams"
        ],
        "weight": 16
      },
      {
        "label": "Orel Mangala",
        "aliases": [
          "mangala",
          "orel mangala"
        ],
        "weight": 20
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
        "weight": 20
      },
      {
        "label": "Joe Worrall",
        "aliases": [
          "worrall",
          "joe worrall"
        ],
        "weight": 22
      },
      {
        "label": "Ryan Yates",
        "aliases": [
          "yates",
          "ryan yates"
        ],
        "weight": 18
      },
      {
        "label": "Callum Hudson-Odoi",
        "aliases": [
          "hudson odoi",
          "callum hudson-odoi",
          "hudson-odoi",
          "callum hudson odoi",
          "callum hudsonodoi",
          "hudsonodoi"
        ],
        "weight": 14
      },
      {
        "label": "Ibrahim Sangare",
        "aliases": [
          "sangare",
          "ibrahim sangare",
          "sangaré"
        ],
        "weight": 18
      },
      {
        "label": "Anthony Elanga",
        "aliases": [
          "elanga",
          "anthony elanga"
        ],
        "weight": 13
      },
      {
        "label": "Danilo",
        "aliases": [
          "danilo"
        ],
        "weight": 19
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
      },
      {
        "label": "Matz Sels",
        "aliases": [
          "matz sels",
          "sels"
        ],
        "weight": 17
      },
      {
        "label": "Nikola Milenkovic",
        "aliases": [
          "nikola milenkovic",
          "milenkovic"
        ],
        "weight": 16
      },
      {
        "label": "Elliot Anderson",
        "aliases": [
          "elliot anderson",
          "anderson"
        ],
        "weight": 21
      },
      {
        "label": "Jota Silva",
        "aliases": [
          "jota silva",
          "silva"
        ],
        "weight": 23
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
        "weight": 13
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul",
          "raúl"
        ],
        "weight": 14
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas",
          "iker casillas"
        ],
        "weight": 13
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
          "luka modric",
          "modrić"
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
        "weight": 12
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale",
          "gareth bale"
        ],
        "weight": 15
      },
      {
        "label": "Kaká",
        "aliases": [
          "kaka",
          "kaká"
        ],
        "weight": 18
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 16
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 17
      },
      {
        "label": "Roberto Carlos",
        "aliases": [
          "roberto carlos",
          "carlos"
        ],
        "weight": 15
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
          "junior",
          "vini",
          "vinicius jr"
        ],
        "weight": 9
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
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois",
          "thibaut courtois"
        ],
        "weight": 12
      },
      {
        "label": "Federico Valverde",
        "aliases": [
          "valverde",
          "federico valverde"
        ],
        "weight": 15
      },
      {
        "label": "Rodrygo",
        "aliases": [
          "rodrygo"
        ],
        "weight": 14
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 18
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria",
          "angel di maria",
          "maria"
        ],
        "weight": 17
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "mesut ozil",
          "özil"
        ],
        "weight": 20
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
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
        "weight": 21
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 23
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "kylian mbappe",
          "mbappe",
          "mbappé"
        ],
        "weight": 8
      },
      {
        "label": "Antonio Rudiger",
        "aliases": [
          "antonio rudiger",
          "rudiger",
          "rüdiger"
        ],
        "weight": 16
      },
      {
        "label": "Eduardo Camavinga",
        "aliases": [
          "eduardo camavinga",
          "camavinga"
        ],
        "weight": 17
      },
      {
        "label": "Aurelien Tchouameni",
        "aliases": [
          "aurelien tchouameni",
          "tchouameni",
          "aurélien tchouameni"
        ],
        "weight": 18
      },
      {
        "label": "Dani Carvajal",
        "aliases": [
          "dani carvajal",
          "carvajal"
        ],
        "weight": 19
      },
      {
        "label": "Ferland Mendy",
        "aliases": [
          "ferland mendy",
          "mendy"
        ],
        "weight": 22
      },
      {
        "label": "Brahim Diaz",
        "aliases": [
          "brahim diaz",
          "brahim",
          "diaz"
        ],
        "weight": 23
      },
      {
        "label": "Arda Guler",
        "aliases": [
          "arda guler",
          "guler",
          "arda güler"
        ],
        "weight": 24
      },
      {
        "label": "Endrick",
        "aliases": [
          "endrick"
        ],
        "weight": 25
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "fabio cannavaro",
          "cannavaro"
        ],
        "weight": 24
      },
      {
        "label": "Pepe",
        "aliases": [
          "pepe"
        ],
        "weight": 19
      },
      {
        "label": "Marcelo",
        "aliases": [
          "marcelo"
        ],
        "weight": 16
      },
      {
        "label": "Casemiro",
        "aliases": [
          "casemiro"
        ],
        "weight": 14
      },
      {
        "label": "Isco",
        "aliases": [
          "isco"
        ],
        "weight": 25
      },
      {
        "label": "Asensio",
        "aliases": [
          "asensio",
          "marco asensio"
        ],
        "weight": 26
      },
      {
        "label": "Nacho",
        "aliases": [
          "nacho",
          "nacho fernandez"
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
        "weight": 16
      },
      {
        "label": "Carles Puyol",
        "aliases": [
          "puyol",
          "carles puyol"
        ],
        "weight": 14
      },
      {
        "label": "Gerard Pique",
        "aliases": [
          "pique",
          "gerard pique",
          "piqué"
        ],
        "weight": 13
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "busquets",
          "sergio busquets"
        ],
        "weight": 12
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
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez",
          "suárez"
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
        "weight": 18
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 20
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
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "ibrahimovic",
          "zlatan",
          "zlatan ibrahimovic",
          "ibra"
        ],
        "weight": 17
      },
      {
        "label": "Pedri",
        "aliases": [
          "pedri"
        ],
        "weight": 12
      },
      {
        "label": "Gavi",
        "aliases": [
          "gavi"
        ],
        "weight": 14
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 11
      },
      {
        "label": "Frenkie de Jong",
        "aliases": [
          "de jong",
          "frenkie de jong",
          "jong",
          "frenkie"
        ],
        "weight": 15
      },
      {
        "label": "Jordi Alba",
        "aliases": [
          "alba",
          "jordi alba"
        ],
        "weight": 18
      },
      {
        "label": "Dani Alves",
        "aliases": [
          "alves",
          "dani alves"
        ],
        "weight": 14
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "valdes",
          "victor valdes",
          "valdés"
        ],
        "weight": 20
      },
      {
        "label": "Marc-Andre ter Stegen",
        "aliases": [
          "ter stegen",
          "marc-andre ter stegen",
          "stegen",
          "terstegen",
          "marc andre ter stegen",
          "marcandre ter stegen"
        ],
        "weight": 13
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 19
      },
      {
        "label": "Alexis Sanchez",
        "aliases": [
          "alexis",
          "alexis sanchez",
          "sanchez"
        ],
        "weight": 21
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "yaya",
          "yaya toure",
          "toure"
        ],
        "weight": 22
      },
      {
        "label": "Lamine Yamal",
        "aliases": [
          "lamine yamal",
          "yamal"
        ],
        "weight": 10
      },
      {
        "label": "Raphinha",
        "aliases": [
          "raphinha"
        ],
        "weight": 16
      },
      {
        "label": "Ronald Araujo",
        "aliases": [
          "ronald araujo",
          "araujo",
          "araújo"
        ],
        "weight": 17
      },
      {
        "label": "Jules Kounde",
        "aliases": [
          "jules kounde",
          "kounde",
          "koundé"
        ],
        "weight": 18
      },
      {
        "label": "Pau Cubarsi",
        "aliases": [
          "pau cubarsi",
          "cubarsi",
          "cubarsí"
        ],
        "weight": 22
      },
      {
        "label": "Fermin Lopez",
        "aliases": [
          "fermin lopez",
          "fermin",
          "fermín",
          "lopez"
        ],
        "weight": 24
      },
      {
        "label": "Dani Olmo",
        "aliases": [
          "dani olmo",
          "olmo"
        ],
        "weight": 20
      },
      {
        "label": "Ferran Torres",
        "aliases": [
          "ferran torres",
          "ferran",
          "torres"
        ],
        "weight": 19
      },
      {
        "label": "Ivan Rakitic",
        "aliases": [
          "ivan rakitic",
          "rakitic",
          "rakitić"
        ],
        "weight": 23
      },
      {
        "label": "Arturo Vidal",
        "aliases": [
          "arturo vidal",
          "vidal"
        ],
        "weight": 25
      },
      {
        "label": "Philippe Coutinho",
        "aliases": [
          "philippe coutinho",
          "coutinho"
        ],
        "weight": 24
      },
      {
        "label": "Ousmane Dembele",
        "aliases": [
          "ousmane dembele",
          "dembele",
          "dembélé"
        ],
        "weight": 18
      },
      {
        "label": "Ansu Fati",
        "aliases": [
          "ansu fati",
          "ansu",
          "fati"
        ],
        "weight": 21
      },
      {
        "label": "Sergi Roberto",
        "aliases": [
          "sergi roberto",
          "roberto"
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
        "weight": 9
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
        "weight": 15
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
        "weight": 16
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "gerd muller",
          "muller",
          "gerd müller"
        ],
        "weight": 18
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer",
          "franz beckenbauer",
          "kaiser"
        ],
        "weight": 14
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus"
        ],
        "weight": 17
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
        "weight": 11
      },
      {
        "label": "Jamal Musiala",
        "aliases": [
          "musiala",
          "jamal musiala"
        ],
        "weight": 10
      },
      {
        "label": "Alphonso Davies",
        "aliases": [
          "davies",
          "alphonso davies"
        ],
        "weight": 14
      },
      {
        "label": "Kingsley Coman",
        "aliases": [
          "coman",
          "kingsley coman"
        ],
        "weight": 15
      },
      {
        "label": "Serge Gnabry",
        "aliases": [
          "gnabry",
          "serge gnabry"
        ],
        "weight": 16
      },
      {
        "label": "Leroy Sane",
        "aliases": [
          "sane",
          "leroy sane",
          "sané"
        ],
        "weight": 13
      },
      {
        "label": "David Alaba",
        "aliases": [
          "alaba",
          "david alaba"
        ],
        "weight": 18
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 20
      },
      {
        "label": "Lucio",
        "aliases": [
          "lucio",
          "lúcio"
        ],
        "weight": 26
      },
      {
        "label": "Claudio Pizarro",
        "aliases": [
          "pizarro",
          "claudio pizarro"
        ],
        "weight": 24
      },
      {
        "label": "Mario Gomez",
        "aliases": [
          "gomez",
          "mario gomez"
        ],
        "weight": 22
      },
      {
        "label": "Ivica Olic",
        "aliases": [
          "olic",
          "ivica olic"
        ],
        "weight": 30
      },
      {
        "label": "Hasan Salihamidzic",
        "aliases": [
          "salihamidzic",
          "hasan salihamidzic"
        ],
        "weight": 32
      },
      {
        "label": "Kim Min-jae",
        "aliases": [
          "kim min-jae",
          "kim min jae",
          "kim",
          "kim minjae",
          "min-jae",
          "jae"
        ],
        "weight": 19
      },
      {
        "label": "Dayot Upamecano",
        "aliases": [
          "dayot upamecano",
          "upamecano"
        ],
        "weight": 18
      },
      {
        "label": "Matthijs de Ligt",
        "aliases": [
          "matthijs de ligt",
          "de ligt",
          "ligt"
        ],
        "weight": 17
      },
      {
        "label": "Leon Goretzka",
        "aliases": [
          "leon goretzka",
          "goretzka"
        ],
        "weight": 16
      },
      {
        "label": "Eric Maxim Choupo-Moting",
        "aliases": [
          "eric maxim choupo-moting",
          "choupo moting",
          "choupo-moting",
          "eric maxim choupo moting",
          "eric maxim choupomoting",
          "choupomoting",
          "moting"
        ],
        "weight": 28
      },
      {
        "label": "Noussair Mazraoui",
        "aliases": [
          "noussair mazraoui",
          "mazraoui"
        ],
        "weight": 23
      },
      {
        "label": "Konrad Laimer",
        "aliases": [
          "konrad laimer",
          "laimer"
        ],
        "weight": 22
      },
      {
        "label": "Aleksandar Pavlovic",
        "aliases": [
          "aleksandar pavlovic",
          "pavlovic"
        ],
        "weight": 25
      },
      {
        "label": "Michael Olise",
        "aliases": [
          "michael olise",
          "olise"
        ],
        "weight": 15
      },
      {
        "label": "Joao Palhinha",
        "aliases": [
          "joao palhinha",
          "palhinha"
        ],
        "weight": 20
      },
      {
        "label": "Sacha Boey",
        "aliases": [
          "sacha boey",
          "boey"
        ],
        "weight": 27
      },
      {
        "label": "Sven Ulreich",
        "aliases": [
          "sven ulreich",
          "ulreich"
        ],
        "weight": 29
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
          "piero",
          "pinturicchio"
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
          "pavel nedved",
          "nedvěd"
        ],
        "weight": 15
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
        "label": "Michel Platini",
        "aliases": [
          "platini",
          "michel platini"
        ],
        "weight": 17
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
        "weight": 11
      },
      {
        "label": "Leonardo Bonucci",
        "aliases": [
          "bonucci",
          "leonardo bonucci"
        ],
        "weight": 13
      },
      {
        "label": "Paulo Dybala",
        "aliases": [
          "dybala",
          "paulo dybala",
          "joya"
        ],
        "weight": 12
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
        "weight": 16
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "pogba",
          "paul pogba"
        ],
        "weight": 14
      },
      {
        "label": "Arturo Vidal",
        "aliases": [
          "vidal",
          "arturo vidal"
        ],
        "weight": 18
      },
      {
        "label": "Claudio Marchisio",
        "aliases": [
          "marchisio",
          "claudio marchisio"
        ],
        "weight": 20
      },
      {
        "label": "David Trezeguet",
        "aliases": [
          "trezeguet",
          "david trezeguet"
        ],
        "weight": 16
      },
      {
        "label": "Alessandro Birindelli",
        "aliases": [
          "birindelli",
          "alessandro birindelli"
        ],
        "weight": 32
      },
      {
        "label": "Federico Chiesa",
        "aliases": [
          "chiesa",
          "federico chiesa"
        ],
        "weight": 14
      },
      {
        "label": "Dusan Vlahovic",
        "aliases": [
          "vlahovic",
          "dusan vlahovic",
          "dusan vlahović"
        ],
        "weight": 12
      },
      {
        "label": "Weston McKennie",
        "aliases": [
          "mckennie",
          "weston mckennie"
        ],
        "weight": 20
      },
      {
        "label": "Adrien Rabiot",
        "aliases": [
          "rabiot",
          "adrien rabiot"
        ],
        "weight": 19
      },
      {
        "label": "Juan Cuadrado",
        "aliases": [
          "cuadrado",
          "juan cuadrado"
        ],
        "weight": 18
      },
      {
        "label": "Sami Khedira",
        "aliases": [
          "khedira",
          "sami khedira"
        ],
        "weight": 22
      },
      {
        "label": "Lilian Thuram",
        "aliases": [
          "thuram",
          "lilian thuram"
        ],
        "weight": 21
      },
      {
        "label": "Edgar Davids",
        "aliases": [
          "davids",
          "edgar davids"
        ],
        "weight": 23
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro",
          "fabio cannavaro"
        ],
        "weight": 14
      },
      {
        "label": "Manuel Locatelli",
        "aliases": [
          "manuel locatelli",
          "locatelli"
        ],
        "weight": 18
      },
      {
        "label": "Bremer",
        "aliases": [
          "bremer",
          "gleison bremer"
        ],
        "weight": 16
      },
      {
        "label": "Wojciech Szczesny",
        "aliases": [
          "wojciech szczesny",
          "szczesny",
          "szczęsny"
        ],
        "weight": 15
      },
      {
        "label": "Arkadiusz Milik",
        "aliases": [
          "arkadiusz milik",
          "milik"
        ],
        "weight": 24
      },
      {
        "label": "Moise Kean",
        "aliases": [
          "moise kean",
          "kean"
        ],
        "weight": 22
      },
      {
        "label": "Douglas Luiz",
        "aliases": [
          "douglas luiz",
          "luiz"
        ],
        "weight": 20
      },
      {
        "label": "Timothy Weah",
        "aliases": [
          "timothy weah",
          "weah"
        ],
        "weight": 23
      },
      {
        "label": "Kenan Yildiz",
        "aliases": [
          "kenan yildiz",
          "yildiz",
          "yıldız"
        ],
        "weight": 21
      },
      {
        "label": "Andrea Cambiaso",
        "aliases": [
          "andrea cambiaso",
          "cambiaso"
        ],
        "weight": 25
      },
      {
        "label": "Federico Gatti",
        "aliases": [
          "federico gatti",
          "gatti"
        ],
        "weight": 26
      },
      {
        "label": "Nicolò Fagioli",
        "aliases": [
          "nicolò fagioli",
          "fagioli"
        ],
        "weight": 24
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
          "kylian mbappe",
          "mbappé"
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
        "weight": 9
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "ibrahimovic",
          "zlatan",
          "zlatan ibrahimovic",
          "ibra"
        ],
        "weight": 10
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "thiago silva",
          "silva"
        ],
        "weight": 12
      },
      {
        "label": "Marco Verratti",
        "aliases": [
          "verratti",
          "marco verratti"
        ],
        "weight": 15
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
        "weight": 14
      },
      {
        "label": "Marquinhos",
        "aliases": [
          "marquinhos"
        ],
        "weight": 12
      },
      {
        "label": "Gianluigi Donnarumma",
        "aliases": [
          "donnarumma",
          "gianluigi donnarumma"
        ],
        "weight": 15
      },
      {
        "label": "Achraf Hakimi",
        "aliases": [
          "hakimi",
          "achraf hakimi"
        ],
        "weight": 13
      },
      {
        "label": "Ousmane Dembele",
        "aliases": [
          "dembele",
          "ousmane dembele",
          "dembélé"
        ],
        "weight": 12
      },
      {
        "label": "Vitinha",
        "aliases": [
          "vitinha"
        ],
        "weight": 16
      },
      {
        "label": "Warren Zaire-Emery",
        "aliases": [
          "zaire emery",
          "warren zaire-emery",
          "zaire-emery",
          "warren zaire emery",
          "warren zaireemery",
          "zaireemery",
          "emery"
        ],
        "weight": 20
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 18
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 20
      },
      {
        "label": "George Weah",
        "aliases": [
          "weah",
          "george weah"
        ],
        "weight": 22
      },
      {
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 26
      },
      {
        "label": "Jay-Jay Okocha",
        "aliases": [
          "okocha",
          "jay-jay okocha",
          "jay jay okocha",
          "jayjay okocha"
        ],
        "weight": 24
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
        "weight": 28
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 25
      },
      {
        "label": "Maxwell",
        "aliases": [
          "maxwell"
        ],
        "weight": 30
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
      },
      {
        "label": "Bradley Barcola",
        "aliases": [
          "bradley barcola",
          "barcola"
        ],
        "weight": 17
      },
      {
        "label": "Desire Doue",
        "aliases": [
          "desire doue",
          "doue",
          "désiré doué",
          "doué"
        ],
        "weight": 19
      },
      {
        "label": "Joao Neves",
        "aliases": [
          "joao neves",
          "neves"
        ],
        "weight": 18
      },
      {
        "label": "Nuno Mendes",
        "aliases": [
          "nuno mendes",
          "mendes"
        ],
        "weight": 16
      },
      {
        "label": "Khvicha Kvaratskhelia",
        "aliases": [
          "khvicha kvaratskhelia",
          "kvaratskhelia",
          "kvara"
        ],
        "weight": 15
      },
      {
        "label": "Presnel Kimpembe",
        "aliases": [
          "presnel kimpembe",
          "kimpembe"
        ],
        "weight": 18
      },
      {
        "label": "Layvin Kurzawa",
        "aliases": [
          "layvin kurzawa",
          "kurzawa"
        ],
        "weight": 30
      },
      {
        "label": "Keylor Navas",
        "aliases": [
          "keylor navas",
          "navas"
        ],
        "weight": 19
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "mauro icardi",
          "icardi"
        ],
        "weight": 24
      },
      {
        "label": "Julian Draxler",
        "aliases": [
          "julian draxler",
          "draxler"
        ],
        "weight": 27
      },
      {
        "label": "Lee Kang-in",
        "aliases": [
          "lee kang-in",
          "kang in",
          "lee kang in",
          "lee kangin",
          "kang-in"
        ],
        "weight": 21
      },
      {
        "label": "Fabian Ruiz",
        "aliases": [
          "fabian ruiz",
          "ruiz"
        ],
        "weight": 20
      },
      {
        "label": "Hatem Ben Arfa",
        "aliases": [
          "hatem ben arfa",
          "ben arfa",
          "benarfa",
          "arfa"
        ],
        "weight": 14
      },
      {
        "label": "Lucas Hernandez",
        "aliases": [
          "lucas hernandez",
          "hernandez"
        ],
        "weight": 20
      },
      {
        "label": "Nordi Mukiele",
        "aliases": [
          "nordi mukiele",
          "mukiele"
        ],
        "weight": 26
      },
      {
        "label": "Renato Sanches",
        "aliases": [
          "renato sanches",
          "sanches"
        ],
        "weight": 24
      },
      {
        "label": "Ander Herrera",
        "aliases": [
          "ander herrera",
          "herrera"
        ],
        "weight": 22
      },
      {
        "label": "Thiago Motta",
        "aliases": [
          "thiago motta",
          "motta"
        ],
        "weight": 28
      },
      {
        "label": "Adrien Rabiot",
        "aliases": [
          "adrien rabiot",
          "rabiot"
        ],
        "weight": 20
      },
      {
        "label": "Javier Pastore",
        "aliases": [
          "javier pastore",
          "pastore"
        ],
        "weight": 22
      },
      {
        "label": "Serge Aurier",
        "aliases": [
          "serge aurier",
          "aurier"
        ],
        "weight": 25
      },
      {
        "label": "Goncalo Ramos",
        "aliases": [
          "goncalo ramos",
          "ramos"
        ],
        "weight": 19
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
        "weight": 11
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 15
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
        "weight": 16
      },
      {
        "label": "Javier Zanetti",
        "aliases": [
          "zanetti",
          "javier zanetti"
        ],
        "weight": 10
      },
      {
        "label": "Giuseppe Meazza",
        "aliases": [
          "meazza",
          "giuseppe meazza"
        ],
        "weight": 26
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo nazario",
          "r9",
          "ronaldo"
        ],
        "weight": 12
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "ibrahimovic",
          "zlatan ibrahimovic",
          "zlatan",
          "ibra"
        ],
        "weight": 13
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "icardi",
          "mauro icardi"
        ],
        "weight": 18
      },
      {
        "label": "Ivan Perisic",
        "aliases": [
          "perisic",
          "ivan perisic"
        ],
        "weight": 19
      },
      {
        "label": "Marcelo Brozovic",
        "aliases": [
          "brozovic",
          "marcelo brozovic"
        ],
        "weight": 17
      },
      {
        "label": "Nicolo Barella",
        "aliases": [
          "barella",
          "nicolo barella",
          "nicolò barella"
        ],
        "weight": 12
      },
      {
        "label": "Hakan Calhanoglu",
        "aliases": [
          "calhanoglu",
          "hakan calhanoglu"
        ],
        "weight": 13
      },
      {
        "label": "Marcus Thuram",
        "aliases": [
          "thuram",
          "marcus thuram"
        ],
        "weight": 14
      },
      {
        "label": "Yann Sommer",
        "aliases": [
          "sommer",
          "yann sommer"
        ],
        "weight": 17
      },
      {
        "label": "Francesco Acerbi",
        "aliases": [
          "acerbi",
          "francesco acerbi"
        ],
        "weight": 19
      },
      {
        "label": "Alessandro Bastoni",
        "aliases": [
          "bastoni",
          "alessandro bastoni"
        ],
        "weight": 15
      },
      {
        "label": "Esteban Cambiasso",
        "aliases": [
          "cambiasso",
          "esteban cambiasso"
        ],
        "weight": 22
      },
      {
        "label": "Walter Samuel",
        "aliases": [
          "samuel",
          "walter samuel"
        ],
        "weight": 24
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
        "weight": 20
      },
      {
        "label": "Christian Vieri",
        "aliases": [
          "vieri",
          "christian vieri"
        ],
        "weight": 16
      },
      {
        "label": "Hernan Crespo",
        "aliases": [
          "crespo",
          "hernan crespo"
        ],
        "weight": 18
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus",
          "matthäus"
        ],
        "weight": 17
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "baggio",
          "roberto baggio"
        ],
        "weight": 15
      },
      {
        "label": "Giuseppe Baresi",
        "aliases": [
          "baresi",
          "giuseppe baresi"
        ],
        "weight": 34
      },
      {
        "label": "Federico Dimarco",
        "aliases": [
          "federico dimarco",
          "dimarco"
        ],
        "weight": 16
      },
      {
        "label": "Benjamin Pavard",
        "aliases": [
          "benjamin pavard",
          "pavard"
        ],
        "weight": 18
      },
      {
        "label": "Henrikh Mkhitaryan",
        "aliases": [
          "henrikh mkhitaryan",
          "mkhitaryan"
        ],
        "weight": 20
      },
      {
        "label": "Davide Frattesi",
        "aliases": [
          "davide frattesi",
          "frattesi"
        ],
        "weight": 22
      },
      {
        "label": "Mehdi Taremi",
        "aliases": [
          "mehdi taremi",
          "taremi"
        ],
        "weight": 24
      },
      {
        "label": "Piotr Zielinski",
        "aliases": [
          "piotr zielinski",
          "zielinski"
        ],
        "weight": 21
      },
      {
        "label": "Julio Cesar",
        "aliases": [
          "julio cesar",
          "cesar"
        ],
        "weight": 21
      },
      {
        "label": "Handanovic",
        "aliases": [
          "handanovic",
          "samir handanovic",
          "handanović"
        ],
        "weight": 18
      },
      {
        "label": "Ashley Young",
        "aliases": [
          "ashley young",
          "young"
        ],
        "weight": 22
      },
      {
        "label": "Alexis Sanchez",
        "aliases": [
          "alexis sanchez",
          "alexis",
          "sanchez"
        ],
        "weight": 23
      },
      {
        "label": "Joao Cancelo",
        "aliases": [
          "joao cancelo",
          "cancelo"
        ],
        "weight": 20
      },
      {
        "label": "Carlos Augusto",
        "aliases": [
          "carlos augusto",
          "augusto"
        ],
        "weight": 25
      },
      {
        "label": "Denzel Dumfries",
        "aliases": [
          "denzel dumfries",
          "dumfries"
        ],
        "weight": 19
      },
      {
        "label": "Stefan de Vrij",
        "aliases": [
          "stefan de vrij",
          "de vrij",
          "vrij"
        ],
        "weight": 18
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
        "weight": 12
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko",
          "andriy shevchenko",
          "sheva"
        ],
        "weight": 11
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká",
          "kaka",
          "ricardo kaka"
        ],
        "weight": 10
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
          "gennaro gattuso",
          "ringhio"
        ],
        "weight": 16
      },
      {
        "label": "Alessandro Nesta",
        "aliases": [
          "nesta",
          "alessandro nesta"
        ],
        "weight": 14
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi",
          "filippo inzaghi",
          "pippo"
        ],
        "weight": 15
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
        "weight": 16
      },
      {
        "label": "Frank Rijkaard",
        "aliases": [
          "rijkaard",
          "frank rijkaard"
        ],
        "weight": 20
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "ibrahimovic",
          "zlatan ibrahimovic",
          "zlatan",
          "ibra"
        ],
        "weight": 12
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
        "weight": 13
      },
      {
        "label": "Rafael Leao",
        "aliases": [
          "leao",
          "rafael leao",
          "rafael leão",
          "leão"
        ],
        "weight": 10
      },
      {
        "label": "Theo Hernandez",
        "aliases": [
          "theo",
          "theo hernandez",
          "hernandez"
        ],
        "weight": 11
      },
      {
        "label": "Mike Maignan",
        "aliases": [
          "maignan",
          "mike maignan"
        ],
        "weight": 13
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "giroud",
          "olivier giroud"
        ],
        "weight": 12
      },
      {
        "label": "Christian Pulisic",
        "aliases": [
          "pulisic",
          "christian pulisic",
          "captain america"
        ],
        "weight": 14
      },
      {
        "label": "Sandro Tonali",
        "aliases": [
          "tonali",
          "sandro tonali"
        ],
        "weight": 16
      },
      {
        "label": "Dida",
        "aliases": [
          "dida"
        ],
        "weight": 24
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
      },
      {
        "label": "Ruben Loftus-Cheek",
        "aliases": [
          "ruben loftus-cheek",
          "loftus cheek",
          "loftus-cheek",
          "loftuscheek",
          "rlc",
          "ruben loftus cheek",
          "ruben loftuscheek",
          "cheek"
        ],
        "weight": 12
      },
      {
        "label": "Fikayo Tomori",
        "aliases": [
          "fikayo tomori",
          "tomori"
        ],
        "weight": 15
      },
      {
        "label": "Ismael Bennacer",
        "aliases": [
          "ismael bennacer",
          "bennacer"
        ],
        "weight": 18
      },
      {
        "label": "Brahim Diaz",
        "aliases": [
          "brahim diaz",
          "brahim",
          "diaz"
        ],
        "weight": 17
      },
      {
        "label": "Tijjani Reijnders",
        "aliases": [
          "tijjani reijnders",
          "reijnders"
        ],
        "weight": 16
      },
      {
        "label": "Yunus Musah",
        "aliases": [
          "yunus musah",
          "musah"
        ],
        "weight": 22
      },
      {
        "label": "Samuel Chukwueze",
        "aliases": [
          "samuel chukwueze",
          "chukwueze"
        ],
        "weight": 20
      },
      {
        "label": "Tammy Abraham",
        "aliases": [
          "tammy abraham",
          "abraham",
          "tammy"
        ],
        "weight": 19
      },
      {
        "label": "Divock Origi",
        "aliases": [
          "divock origi",
          "origi"
        ],
        "weight": 24
      },
      {
        "label": "Simon Kjaer",
        "aliases": [
          "simon kjaer",
          "kjaer",
          "kjær"
        ],
        "weight": 21
      },
      {
        "label": "Alessio Romagnoli",
        "aliases": [
          "alessio romagnoli",
          "romagnoli"
        ],
        "weight": 23
      },
      {
        "label": "Gianluigi Donnarumma",
        "aliases": [
          "gianluigi donnarumma",
          "donnarumma"
        ],
        "weight": 14
      },
      {
        "label": "Riccardo Montolivo",
        "aliases": [
          "riccardo montolivo",
          "montolivo"
        ],
        "weight": 28
      },
      {
        "label": "Mario Balotelli",
        "aliases": [
          "mario balotelli",
          "balotelli"
        ],
        "weight": 18
      },
      {
        "label": "Kevin-Prince Boateng",
        "aliases": [
          "kevin-prince boateng",
          "boateng",
          "kevin prince boateng",
          "kevinprince boateng"
        ],
        "weight": 26
      },
      {
        "label": "Robinho",
        "aliases": [
          "robinho"
        ],
        "weight": 25
      },
      {
        "label": "Alexandre Pato",
        "aliases": [
          "alexandre pato",
          "pato"
        ],
        "weight": 24
      },
      {
        "label": "Kakha Kaladze",
        "aliases": [
          "kakha kaladze",
          "kaladze"
        ],
        "weight": 30
      },
      {
        "label": "Cafu",
        "aliases": [
          "cafu"
        ],
        "weight": 20
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo",
          "ronaldo nazario",
          "r9"
        ],
        "weight": 15
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 22
      },
      {
        "label": "Andre Silva",
        "aliases": [
          "andre silva",
          "silva"
        ],
        "weight": 27
      },
      {
        "label": "Hakan Calhanoglu",
        "aliases": [
          "hakan calhanoglu",
          "calhanoglu"
        ],
        "weight": 20
      },
      {
        "label": "Suso",
        "aliases": [
          "suso"
        ],
        "weight": 26
      },
      {
        "label": "Giacomo Bonaventura",
        "aliases": [
          "giacomo bonaventura",
          "bonaventura",
          "jack"
        ],
        "weight": 25
      },
      {
        "label": "Ignazio Abate",
        "aliases": [
          "ignazio abate",
          "abate"
        ],
        "weight": 29
      },
      {
        "label": "Daniele Bonera",
        "aliases": [
          "daniele bonera",
          "bonera"
        ],
        "weight": 32
      },
      {
        "label": "Luca Antonelli",
        "aliases": [
          "luca antonelli",
          "antonelli"
        ],
        "weight": 34
      },
      {
        "label": "Mattia De Sciglio",
        "aliases": [
          "mattia de sciglio",
          "de sciglio",
          "sciglio"
        ],
        "weight": 28
      },
      {
        "label": "Davide Calabria",
        "aliases": [
          "davide calabria",
          "calabria"
        ],
        "weight": 23
      },
      {
        "label": "Pierre Kalulu",
        "aliases": [
          "pierre kalulu",
          "kalulu"
        ],
        "weight": 24
      },
      {
        "label": "Malick Thiaw",
        "aliases": [
          "malick thiaw",
          "thiaw"
        ],
        "weight": 25
      },
      {
        "label": "Strahinja Pavlovic",
        "aliases": [
          "strahinja pavlovic",
          "pavlovic"
        ],
        "weight": 26
      },
      {
        "label": "Youssouf Fofana",
        "aliases": [
          "youssouf fofana",
          "fofana"
        ],
        "weight": 22
      },
      {
        "label": "Joao Felix",
        "aliases": [
          "joao felix",
          "félix",
          "felix"
        ],
        "weight": 19
      },
      {
        "label": "Noah Okafor",
        "aliases": [
          "noah okafor",
          "okafor"
        ],
        "weight": 27
      },
      {
        "label": "Luka Jovic",
        "aliases": [
          "luka jovic",
          "jovic"
        ],
        "weight": 28
      },
      {
        "label": "Ante Rebic",
        "aliases": [
          "ante rebic",
          "rebic",
          "rebić"
        ],
        "weight": 25
      },
      {
        "label": "George Weah",
        "aliases": [
          "george weah",
          "weah"
        ],
        "weight": 18
      },
      {
        "label": "Demetrio Albertini",
        "aliases": [
          "demetrio albertini",
          "albertini"
        ],
        "weight": 27
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "roberto baggio",
          "baggio"
        ],
        "weight": 17
      },
      {
        "label": "Gianni Rivera",
        "aliases": [
          "gianni rivera",
          "rivera"
        ],
        "weight": 28
      },
      {
        "label": "Gunnar Nordahl",
        "aliases": [
          "gunnar nordahl",
          "nordahl"
        ],
        "weight": 30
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
