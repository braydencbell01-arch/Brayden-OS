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
          "wayne rooney",
          "rooney"
        ],
        "weight": 8
      },
      {
        "label": "Dixie Dean",
        "aliases": [
          "dixie dean",
          "dean"
        ],
        "weight": 12
      },
      {
        "label": "Duncan Ferguson",
        "aliases": [
          "duncan ferguson",
          "ferguson"
        ],
        "weight": 12
      },
      {
        "label": "Tim Cahill",
        "aliases": [
          "tim cahill",
          "cahill"
        ],
        "weight": 12
      },
      {
        "label": "Leighton Baines",
        "aliases": [
          "leighton baines",
          "baines"
        ],
        "weight": 11
      },
      {
        "label": "Seamus Coleman",
        "aliases": [
          "seamus coleman",
          "coleman"
        ],
        "weight": 12
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "romelu lukaku",
          "lukaku"
        ],
        "weight": 9
      },
      {
        "label": "Ross Barkley",
        "aliases": [
          "ross barkley",
          "barkley"
        ],
        "weight": 14
      },
      {
        "label": "Phil Jagielka",
        "aliases": [
          "phil jagielka",
          "jagielka"
        ],
        "weight": 14
      },
      {
        "label": "Gareth Barry",
        "aliases": [
          "gareth barry",
          "barry"
        ],
        "weight": 16
      },
      {
        "label": "Kevin Mirallas",
        "aliases": [
          "kevin mirallas",
          "mirallas"
        ],
        "weight": 18
      },
      {
        "label": "Steven Pienaar",
        "aliases": [
          "steven pienaar",
          "pienaar"
        ],
        "weight": 16
      },
      {
        "label": "James McFadden",
        "aliases": [
          "james mcfadden",
          "mcfadden"
        ],
        "weight": 32
      },
      {
        "label": "Mikel Arteta",
        "aliases": [
          "mikel arteta",
          "arteta"
        ],
        "weight": 14
      },
      {
        "label": "Thomas Gravesen",
        "aliases": [
          "thomas gravesen",
          "gravesen"
        ],
        "weight": 18
      },
      {
        "label": "Dominic Calvert-Lewin",
        "aliases": [
          "dominic calvert-lewin",
          "calvert lewin",
          "dcl",
          "calvert-lewin",
          "dominic calvert lewin",
          "dominic calvertlewin",
          "calvertlewin",
          "lewin",
          "dominic lewin"
        ],
        "weight": 9
      },
      {
        "label": "Jordan Pickford",
        "aliases": [
          "jordan pickford",
          "pickford"
        ],
        "weight": 9
      },
      {
        "label": "Richarlison",
        "aliases": [
          "richarlison"
        ],
        "weight": 10
      },
      {
        "label": "Andre Gomes",
        "aliases": [
          "andre gomes",
          "gomes"
        ],
        "weight": 20
      },
      {
        "label": "Abdoulaye Doucoure",
        "aliases": [
          "abdoulaye doucoure",
          "doucoure",
          "doucouré"
        ],
        "weight": 12
      },
      {
        "label": "James Tarkowski",
        "aliases": [
          "james tarkowski",
          "tarkowski"
        ],
        "weight": 12
      },
      {
        "label": "Idrissa Gueye",
        "aliases": [
          "idrissa gueye",
          "gueye"
        ],
        "weight": 14
      },
      {
        "label": "Leon Osman",
        "aliases": [
          "leon osman",
          "osman"
        ],
        "weight": 16
      },
      {
        "label": "Tony Hibbert",
        "aliases": [
          "tony hibbert",
          "hibbert"
        ],
        "weight": 38
      },
      {
        "label": "Neville Southall",
        "aliases": [
          "neville southall",
          "southall"
        ],
        "weight": 14
      },
      {
        "label": "Gary Speed",
        "aliases": [
          "gary speed",
          "speed"
        ],
        "weight": 14
      },
      {
        "label": "Andy Johnson",
        "aliases": [
          "andy johnson",
          "johnson"
        ],
        "weight": 35
      },
      {
        "label": "Yakubu",
        "aliases": [
          "yakubu",
          "yakubu ayegbeni",
          "ayegbeni"
        ],
        "weight": 18
      },
      {
        "label": "Marouane Fellaini",
        "aliases": [
          "marouane fellaini",
          "fellaini"
        ],
        "weight": 11
      },
      {
        "label": "Amadou Onana",
        "aliases": [
          "amadou onana",
          "onana"
        ],
        "weight": 12
      },
      {
        "label": "Iliman Ndiaye",
        "aliases": [
          "iliman ndiaye",
          "ndiaye"
        ],
        "weight": 12
      },
      {
        "label": "Jarrad Branthwaite",
        "aliases": [
          "jarrad branthwaite",
          "branthwaite"
        ],
        "weight": 11
      },
      {
        "label": "Dwight McNeil",
        "aliases": [
          "dwight mcneil",
          "mcneil"
        ],
        "weight": 13
      },
      {
        "label": "Vitalii Mykolenko",
        "aliases": [
          "vitalii mykolenko",
          "mykolenko"
        ],
        "weight": 14
      },
      {
        "label": "Michael Keane",
        "aliases": [
          "michael keane",
          "keane"
        ],
        "weight": 14
      },
      {
        "label": "Ashley Young",
        "aliases": [
          "ashley young",
          "young"
        ],
        "weight": 15
      },
      {
        "label": "James Garner",
        "aliases": [
          "james garner",
          "garner"
        ],
        "weight": 14
      },
      {
        "label": "Anthony Gordon",
        "aliases": [
          "anthony gordon",
          "gordon"
        ],
        "weight": 12
      },
      {
        "label": "Lucas Digne",
        "aliases": [
          "lucas digne",
          "digne"
        ],
        "weight": 13
      },
      {
        "label": "Gylfi Sigurdsson",
        "aliases": [
          "gylfi sigurdsson",
          "sigurdsson"
        ],
        "weight": 14
      },
      {
        "label": "Kevin Campbell",
        "aliases": [
          "kevin campbell",
          "campbell"
        ],
        "weight": 16
      },
      {
        "label": "Andrei Kanchelskis",
        "aliases": [
          "andrei kanchelskis",
          "kanchelskis"
        ],
        "weight": 16
      },
      {
        "label": "Peter Reid",
        "aliases": [
          "peter reid",
          "reid"
        ],
        "weight": 16
      },
      {
        "label": "Graeme Sharp",
        "aliases": [
          "graeme sharp",
          "sharp"
        ],
        "weight": 16
      },
      {
        "label": "Kevin Sheedy",
        "aliases": [
          "kevin sheedy",
          "sheedy"
        ],
        "weight": 18
      },
      {
        "label": "Tony Cottee",
        "aliases": [
          "tony cottee",
          "cottee"
        ],
        "weight": 18
      },
      {
        "label": "Joe Royle",
        "aliases": [
          "joe royle",
          "royle"
        ],
        "weight": 18
      },
      {
        "label": "Steven Naismith",
        "aliases": [
          "steven naismith",
          "naismith"
        ],
        "weight": 18
      },
      {
        "label": "John Stones",
        "aliases": [
          "john stones",
          "stones"
        ],
        "weight": 12
      },
      {
        "label": "Gerard Deulofeu",
        "aliases": [
          "gerard deulofeu",
          "deulofeu"
        ],
        "weight": 16
      },
      {
        "label": "Yannick Bolasie",
        "aliases": [
          "yannick bolasie",
          "bolasie"
        ],
        "weight": 18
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
        "label": "Demarai Gray",
        "aliases": [
          "demarai gray",
          "gray"
        ],
        "weight": 16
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
          "thierry henry",
          "henry"
        ],
        "weight": 7
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "dennis bergkamp",
          "bergkamp"
        ],
        "weight": 8
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "patrick vieira",
          "vieira"
        ],
        "weight": 9
      },
      {
        "label": "Robert Pires",
        "aliases": [
          "robert pires",
          "pires"
        ],
        "weight": 11
      },
      {
        "label": "Tony Adams",
        "aliases": [
          "tony adams",
          "adams"
        ],
        "weight": 12
      },
      {
        "label": "Ian Wright",
        "aliases": [
          "ian wright",
          "wright"
        ],
        "weight": 10
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "cesc fabregas",
          "fabregas"
        ],
        "weight": 9
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "robin van persie",
          "van persie",
          "persie",
          "robin persie"
        ],
        "weight": 10
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ashley cole",
          "ash cole",
          "cole"
        ],
        "weight": 12
      },
      {
        "label": "Sol Campbell",
        "aliases": [
          "sol campbell",
          "campbell"
        ],
        "weight": 14
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "mesut ozil",
          "ozil",
          "özil"
        ],
        "weight": 11
      },
      {
        "label": "Alexis Sanchez",
        "aliases": [
          "alexis sanchez",
          "alexis",
          "sanchez"
        ],
        "weight": 12
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "pierre-emerick aubameyang",
          "aubameyang",
          "auba",
          "pierre emerick aubameyang",
          "pierreemerick aubameyang",
          "emerick aubameyang",
          "pierre aubameyang"
        ],
        "weight": 12
      },
      {
        "label": "Bukayo Saka",
        "aliases": [
          "bukayo saka",
          "saka"
        ],
        "weight": 7
      },
      {
        "label": "Martin Odegaard",
        "aliases": [
          "martin odegaard",
          "odegaard",
          "ødgaard",
          "ødegaard",
          "dgaard",
          "degaard"
        ],
        "weight": 8
      },
      {
        "label": "William Saliba",
        "aliases": [
          "william saliba",
          "saliba"
        ],
        "weight": 9
      },
      {
        "label": "Gabriel Jesus",
        "aliases": [
          "gabriel jesus",
          "jesus"
        ],
        "weight": 11
      },
      {
        "label": "Aaron Ramsey",
        "aliases": [
          "aaron ramsey",
          "ramsey"
        ],
        "weight": 14
      },
      {
        "label": "Theo Walcott",
        "aliases": [
          "theo walcott",
          "walcott"
        ],
        "weight": 14
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "olivier giroud",
          "giroud"
        ],
        "weight": 12
      },
      {
        "label": "Santi Cazorla",
        "aliases": [
          "santi cazorla",
          "cazorla"
        ],
        "weight": 12
      },
      {
        "label": "Tomas Rosicky",
        "aliases": [
          "tomas rosicky",
          "rosicky"
        ],
        "weight": 16
      },
      {
        "label": "Andrey Arshavin",
        "aliases": [
          "andrey arshavin",
          "arshavin"
        ],
        "weight": 16
      },
      {
        "label": "Emmanuel Adebayor",
        "aliases": [
          "emmanuel adebayor",
          "adebayor"
        ],
        "weight": 14
      },
      {
        "label": "Kolo Toure",
        "aliases": [
          "kolo toure",
          "kolo",
          "toure"
        ],
        "weight": 14
      },
      {
        "label": "Lauren",
        "aliases": [
          "lauren",
          "lauren etame",
          "etame"
        ],
        "weight": 36
      },
      {
        "label": "Nigel Winterburn",
        "aliases": [
          "nigel winterburn",
          "winterburn"
        ],
        "weight": 22
      },
      {
        "label": "Lee Dixon",
        "aliases": [
          "lee dixon",
          "dixon"
        ],
        "weight": 20
      },
      {
        "label": "David Seaman",
        "aliases": [
          "david seaman",
          "seaman"
        ],
        "weight": 12
      },
      {
        "label": "Gabriel Magalhaes",
        "aliases": [
          "gabriel magalhaes",
          "gabriel",
          "magalhaes",
          "gabriel magalhães",
          "gabi"
        ],
        "weight": 10
      },
      {
        "label": "Declan Rice",
        "aliases": [
          "declan rice",
          "rice"
        ],
        "weight": 9
      },
      {
        "label": "Kai Havertz",
        "aliases": [
          "kai havertz",
          "havertz"
        ],
        "weight": 12
      },
      {
        "label": "Ben White",
        "aliases": [
          "ben white",
          "white"
        ],
        "weight": 13
      },
      {
        "label": "Jurrien Timber",
        "aliases": [
          "jurrien timber",
          "timber"
        ],
        "weight": 15
      },
      {
        "label": "Thomas Partey",
        "aliases": [
          "thomas partey",
          "partey"
        ],
        "weight": 15
      },
      {
        "label": "Oleksandr Zinchenko",
        "aliases": [
          "oleksandr zinchenko",
          "zinchenko"
        ],
        "weight": 15
      },
      {
        "label": "Leandro Trossard",
        "aliases": [
          "leandro trossard",
          "trossard"
        ],
        "weight": 13
      },
      {
        "label": "Gabriel Martinelli",
        "aliases": [
          "gabriel martinelli",
          "martinelli"
        ],
        "weight": 11
      },
      {
        "label": "David Raya",
        "aliases": [
          "david raya",
          "raya"
        ],
        "weight": 13
      },
      {
        "label": "Riccardo Calafiori",
        "aliases": [
          "riccardo calafiori",
          "calafiori"
        ],
        "weight": 14
      },
      {
        "label": "Mikel Merino",
        "aliases": [
          "mikel merino",
          "merino"
        ],
        "weight": 14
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
          "skelly",
          "myles skelly"
        ],
        "weight": 16
      },
      {
        "label": "Ethan Nwaneri",
        "aliases": [
          "ethan nwaneri",
          "nwaneri"
        ],
        "weight": 16
      },
      {
        "label": "Granit Xhaka",
        "aliases": [
          "granit xhaka",
          "xhaka"
        ],
        "weight": 14
      },
      {
        "label": "Alexandre Lacazette",
        "aliases": [
          "alexandre lacazette",
          "lacazette"
        ],
        "weight": 12
      },
      {
        "label": "Hector Bellerin",
        "aliases": [
          "hector bellerin",
          "bellerin"
        ],
        "weight": 16
      },
      {
        "label": "Laurent Koscielny",
        "aliases": [
          "laurent koscielny",
          "koscielny"
        ],
        "weight": 14
      },
      {
        "label": "Per Mertesacker",
        "aliases": [
          "per mertesacker",
          "mertesacker"
        ],
        "weight": 14
      },
      {
        "label": "Viktor Gyokeres",
        "aliases": [
          "viktor gyokeres",
          "gyokeres",
          "gyökeres"
        ],
        "weight": 12
      },
      {
        "label": "Noni Madueke",
        "aliases": [
          "noni madueke",
          "madueke"
        ],
        "weight": 14
      },
      {
        "label": "Cristhian Mosquera",
        "aliases": [
          "cristhian mosquera",
          "mosquera"
        ],
        "weight": 18
      },
      {
        "label": "Christian Norgaard",
        "aliases": [
          "christian norgaard",
          "norgaard",
          "nørgaard",
          "n rgaard",
          "rgaard"
        ],
        "weight": 16
      },
      {
        "label": "Kepa Arrizabalaga",
        "aliases": [
          "kepa arrizabalaga",
          "kepa",
          "arrizabalaga"
        ],
        "weight": 16
      },
      {
        "label": "Neto",
        "aliases": [
          "neto",
          "norberto neto"
        ],
        "weight": 18
      },
      {
        "label": "Jack Wilshere",
        "aliases": [
          "jack wilshere",
          "wilshere"
        ],
        "weight": 14
      },
      {
        "label": "Freddie Ljungberg",
        "aliases": [
          "freddie ljungberg",
          "ljungberg"
        ],
        "weight": 14
      },
      {
        "label": "Nwankwo Kanu",
        "aliases": [
          "nwankwo kanu",
          "kanu"
        ],
        "weight": 14
      },
      {
        "label": "Marc Overmars",
        "aliases": [
          "marc overmars",
          "overmars"
        ],
        "weight": 14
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
          "frank lampard",
          "lampard"
        ],
        "weight": 7
      },
      {
        "label": "John Terry",
        "aliases": [
          "john terry",
          "terry"
        ],
        "weight": 7
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "didier drogba",
          "drogba"
        ],
        "weight": 7
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "eden hazard",
          "hazard"
        ],
        "weight": 8
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "petr cech",
          "cech",
          "čech"
        ],
        "weight": 9
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ashley cole",
          "ash cole",
          "cole"
        ],
        "weight": 10
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "n'golo kante",
          "kante",
          "ngolo kante",
          "n golo kante",
          "golo kante",
          "n kante"
        ],
        "weight": 9
      },
      {
        "label": "Michael Essien",
        "aliases": [
          "michael essien",
          "essien"
        ],
        "weight": 14
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "claude makelele",
          "makelele"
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
        "label": "Diego Costa",
        "aliases": [
          "diego costa",
          "costa"
        ],
        "weight": 12
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "fernando torres",
          "torres"
        ],
        "weight": 14
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "nicolas anelka",
          "anelka"
        ],
        "weight": 14
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "juan mata",
          "mata"
        ],
        "weight": 12
      },
      {
        "label": "Cesar Azpilicueta",
        "aliases": [
          "cesar azpilicueta",
          "azpilicueta",
          "dave"
        ],
        "weight": 11
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "thiago silva",
          "silva"
        ],
        "weight": 10
      },
      {
        "label": "Mason Mount",
        "aliases": [
          "mason mount",
          "mount"
        ],
        "weight": 12
      },
      {
        "label": "Reece James",
        "aliases": [
          "reece james",
          "james"
        ],
        "weight": 10
      },
      {
        "label": "Cole Palmer",
        "aliases": [
          "cole palmer",
          "palmer"
        ],
        "weight": 8
      },
      {
        "label": "Kai Havertz",
        "aliases": [
          "kai havertz",
          "havertz"
        ],
        "weight": 11
      },
      {
        "label": "Timo Werner",
        "aliases": [
          "timo werner",
          "werner"
        ],
        "weight": 16
      },
      {
        "label": "Christian Pulisic",
        "aliases": [
          "christian pulisic",
          "pulisic"
        ],
        "weight": 13
      },
      {
        "label": "Branislav Ivanovic",
        "aliases": [
          "branislav ivanovic",
          "ivanovic"
        ],
        "weight": 14
      },
      {
        "label": "Gary Cahill",
        "aliases": [
          "gary cahill",
          "cahill"
        ],
        "weight": 16
      },
      {
        "label": "Ramires",
        "aliases": [
          "ramires"
        ],
        "weight": 16
      },
      {
        "label": "Oscar",
        "aliases": [
          "oscar",
          "oscar dos santos",
          "santos",
          "dos santos",
          "oscar santos"
        ],
        "weight": 18
      },
      {
        "label": "Willian",
        "aliases": [
          "willian"
        ],
        "weight": 14
      },
      {
        "label": "Ricardo Carvalho",
        "aliases": [
          "ricardo carvalho",
          "carvalho"
        ],
        "weight": 16
      },
      {
        "label": "Enzo Fernandez",
        "aliases": [
          "enzo fernandez",
          "enzo",
          "enzo fernandes",
          "fernandez",
          "fernandes"
        ],
        "weight": 9
      },
      {
        "label": "Moises Caicedo",
        "aliases": [
          "moises caicedo",
          "caicedo"
        ],
        "weight": 10
      },
      {
        "label": "Nicolas Jackson",
        "aliases": [
          "nicolas jackson",
          "jackson"
        ],
        "weight": 12
      },
      {
        "label": "Noni Madueke",
        "aliases": [
          "noni madueke",
          "madueke"
        ],
        "weight": 14
      },
      {
        "label": "Levi Colwill",
        "aliases": [
          "levi colwill",
          "colwill"
        ],
        "weight": 12
      },
      {
        "label": "Malo Gusto",
        "aliases": [
          "malo gusto",
          "gusto"
        ],
        "weight": 14
      },
      {
        "label": "Romeo Lavia",
        "aliases": [
          "romeo lavia",
          "lavia"
        ],
        "weight": 18
      },
      {
        "label": "Christopher Nkunku",
        "aliases": [
          "christopher nkunku",
          "nkunku"
        ],
        "weight": 12
      },
      {
        "label": "Mykhailo Mudryk",
        "aliases": [
          "mykhailo mudryk",
          "mudryk"
        ],
        "weight": 15
      },
      {
        "label": "Pedro Neto",
        "aliases": [
          "pedro neto",
          "neto"
        ],
        "weight": 11
      },
      {
        "label": "Jadon Sancho",
        "aliases": [
          "jadon sancho",
          "sancho"
        ],
        "weight": 13
      },
      {
        "label": "Joao Felix",
        "aliases": [
          "joao felix",
          "felix",
          "joão félix"
        ],
        "weight": 14
      },
      {
        "label": "Wesley Fofana",
        "aliases": [
          "wesley fofana",
          "fofana"
        ],
        "weight": 14
      },
      {
        "label": "Benoit Badiashile",
        "aliases": [
          "benoit badiashile",
          "badiashile"
        ],
        "weight": 18
      },
      {
        "label": "Axel Disasi",
        "aliases": [
          "axel disasi",
          "disasi"
        ],
        "weight": 18
      },
      {
        "label": "Robert Sanchez",
        "aliases": [
          "robert sanchez",
          "sanchez"
        ],
        "weight": 16
      },
      {
        "label": "Marc Cucurella",
        "aliases": [
          "marc cucurella",
          "cucurella"
        ],
        "weight": 13
      },
      {
        "label": "Conor Gallagher",
        "aliases": [
          "conor gallagher",
          "gallagher"
        ],
        "weight": 14
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "raheem sterling",
          "sterling"
        ],
        "weight": 12
      },
      {
        "label": "Kiernan Dewsbury-Hall",
        "aliases": [
          "kiernan dewsbury-hall",
          "dewsbury hall",
          "dewsbury-hall",
          "kdh",
          "kiernan dewsbury hall",
          "kiernan dewsburyhall",
          "dewsburyhall",
          "hall",
          "kiernan hall"
        ],
        "weight": 18
      },
      {
        "label": "Josh Acheampong",
        "aliases": [
          "josh acheampong",
          "acheampong"
        ],
        "weight": 22
      },
      {
        "label": "Tyrique George",
        "aliases": [
          "tyrique george",
          "george"
        ],
        "weight": 22
      },
      {
        "label": "Tosin Adarabioyo",
        "aliases": [
          "tosin adarabioyo",
          "tosin",
          "adarabioyo"
        ],
        "weight": 16
      },
      {
        "label": "Carney Chukwuemeka",
        "aliases": [
          "carney chukwuemeka",
          "chukwuemeka"
        ],
        "weight": 20
      },
      {
        "label": "Diego Moreira",
        "aliases": [
          "diego moreira",
          "moreira"
        ],
        "weight": 22
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "romelu lukaku",
          "lukaku"
        ],
        "weight": 12
      },
      {
        "label": "Hakim Ziyech",
        "aliases": [
          "hakim ziyech",
          "ziyech"
        ],
        "weight": 16
      },
      {
        "label": "Mateo Kovacic",
        "aliases": [
          "mateo kovacic",
          "kovacic",
          "kovačić"
        ],
        "weight": 12
      },
      {
        "label": "Nemanja Matic",
        "aliases": [
          "nemanja matic",
          "matic"
        ],
        "weight": 14
      },
      {
        "label": "David Luiz",
        "aliases": [
          "david luiz",
          "luiz"
        ],
        "weight": 12
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "cesc fabregas",
          "fabregas",
          "fàbregas"
        ],
        "weight": 10
      },
      {
        "label": "Arjen Robben",
        "aliases": [
          "arjen robben",
          "robben"
        ],
        "weight": 12
      },
      {
        "label": "Michael Ballack",
        "aliases": [
          "michael ballack",
          "ballack"
        ],
        "weight": 14
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "andriy shevchenko",
          "shevchenko"
        ],
        "weight": 14
      },
      {
        "label": "Gianfranco Zola",
        "aliases": [
          "gianfranco zola",
          "zola"
        ],
        "weight": 12
      },
      {
        "label": "Dennis Wise",
        "aliases": [
          "dennis wise",
          "wise"
        ],
        "weight": 18
      },
      {
        "label": "Frank Leboeuf",
        "aliases": [
          "frank leboeuf",
          "leboeuf"
        ],
        "weight": 18
      },
      {
        "label": "Marcel Desailly",
        "aliases": [
          "marcel desailly",
          "desailly"
        ],
        "weight": 14
      },
      {
        "label": "Ruud Gullit",
        "aliases": [
          "ruud gullit",
          "gullit"
        ],
        "weight": 12
      },
      {
        "label": "Gianluca Vialli",
        "aliases": [
          "gianluca vialli",
          "vialli"
        ],
        "weight": 14
      },
      {
        "label": "Jimmy Floyd Hasselbaink",
        "aliases": [
          "jimmy floyd hasselbaink",
          "hasselbaink",
          "floyd hasselbaink",
          "jimmy hasselbaink"
        ],
        "weight": 14
      },
      {
        "label": "Eidur Gudjohnsen",
        "aliases": [
          "eidur gudjohnsen",
          "gudjohnsen"
        ],
        "weight": 16
      },
      {
        "label": "Deco",
        "aliases": [
          "deco"
        ],
        "weight": 18
      },
      {
        "label": "Salomon Kalou",
        "aliases": [
          "salomon kalou",
          "kalou"
        ],
        "weight": 16
      },
      {
        "label": "Florent Malouda",
        "aliases": [
          "florent malouda",
          "malouda"
        ],
        "weight": 16
      },
      {
        "label": "John Obi Mikel",
        "aliases": [
          "john obi mikel",
          "mikel",
          "obi mikel",
          "john mikel"
        ],
        "weight": 14
      },
      {
        "label": "Jose Bosingwa",
        "aliases": [
          "jose bosingwa",
          "bosingwa"
        ],
        "weight": 20
      },
      {
        "label": "Paulo Ferreira",
        "aliases": [
          "paulo ferreira",
          "ferreira"
        ],
        "weight": 20
      },
      {
        "label": "Carlo Cudicini",
        "aliases": [
          "carlo cudicini",
          "cudicini"
        ],
        "weight": 20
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
          "steven gerrard",
          "gerrard",
          "stevie g"
        ],
        "weight": 7
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "mohamed salah",
          "salah",
          "mo salah"
        ],
        "weight": 7
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "kenny dalglish",
          "dalglish",
          "king kenny",
          "kenny"
        ],
        "weight": 9
      },
      {
        "label": "Ian Rush",
        "aliases": [
          "ian rush",
          "rush"
        ],
        "weight": 10
      },
      {
        "label": "Jamie Carragher",
        "aliases": [
          "jamie carragher",
          "carragher"
        ],
        "weight": 10
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "virgil van dijk",
          "van dijk",
          "vvd",
          "dijk",
          "virgil dijk"
        ],
        "weight": 7
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "luis suarez",
          "suarez",
          "suárez"
        ],
        "weight": 9
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "fernando torres",
          "torres"
        ],
        "weight": 10
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "xabi alonso",
          "alonso"
        ],
        "weight": 10
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "sadio mane",
          "mane",
          "mané"
        ],
        "weight": 9
      },
      {
        "label": "Roberto Firmino",
        "aliases": [
          "roberto firmino",
          "firmino",
          "bobby"
        ],
        "weight": 10
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "jordan henderson",
          "henderson"
        ],
        "weight": 11
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent alexander-arnold",
          "trent",
          "taa",
          "alexander-arnold",
          "alexander arnold",
          "trent alexander arnold",
          "trent alexanderarnold",
          "arnold",
          "alexanderarnold",
          "trent arnold"
        ],
        "weight": 8
      },
      {
        "label": "Andrew Robertson",
        "aliases": [
          "andrew robertson",
          "robertson",
          "robbo"
        ],
        "weight": 11
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson",
          "alisson becker",
          "becker"
        ],
        "weight": 9
      },
      {
        "label": "Philippe Coutinho",
        "aliases": [
          "philippe coutinho",
          "coutinho"
        ],
        "weight": 12
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "raheem sterling",
          "sterling"
        ],
        "weight": 12
      },
      {
        "label": "Dirk Kuyt",
        "aliases": [
          "dirk kuyt",
          "kuyt"
        ],
        "weight": 14
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "pepe reina",
          "reina"
        ],
        "weight": 12
      },
      {
        "label": "Daniel Agger",
        "aliases": [
          "daniel agger",
          "agger"
        ],
        "weight": 20
      },
      {
        "label": "Lucas Leiva",
        "aliases": [
          "lucas leiva",
          "lucas",
          "leiva"
        ],
        "weight": 18
      },
      {
        "label": "Martin Skrtel",
        "aliases": [
          "martin skrtel",
          "skrtel"
        ],
        "weight": 22
      },
      {
        "label": "Sami Hyypia",
        "aliases": [
          "sami hyypia",
          "hyypia",
          "hyypiä"
        ],
        "weight": 14
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "robbie fowler",
          "fowler"
        ],
        "weight": 12
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "michael owen",
          "owen"
        ],
        "weight": 10
      },
      {
        "label": "John Barnes",
        "aliases": [
          "john barnes",
          "barnes"
        ],
        "weight": 12
      },
      {
        "label": "Steve McManaman",
        "aliases": [
          "steve mcmanaman",
          "mcmanaman"
        ],
        "weight": 22
      },
      {
        "label": "Jamie Redknapp",
        "aliases": [
          "jamie redknapp",
          "redknapp"
        ],
        "weight": 16
      },
      {
        "label": "Divock Origi",
        "aliases": [
          "divock origi",
          "origi"
        ],
        "weight": 16
      },
      {
        "label": "Luis Diaz",
        "aliases": [
          "luis diaz",
          "diaz",
          "luis díaz"
        ],
        "weight": 10
      },
      {
        "label": "Darwin Nunez",
        "aliases": [
          "darwin nunez",
          "nunez",
          "núñez",
          "darwin"
        ],
        "weight": 11
      },
      {
        "label": "Cody Gakpo",
        "aliases": [
          "cody gakpo",
          "gakpo"
        ],
        "weight": 11
      },
      {
        "label": "Dominik Szoboszlai",
        "aliases": [
          "dominik szoboszlai",
          "szoboszlai"
        ],
        "weight": 11
      },
      {
        "label": "Alexis Mac Allister",
        "aliases": [
          "alexis mac allister",
          "mac allister",
          "macallister",
          "allister",
          "alexis allister"
        ],
        "weight": 10
      },
      {
        "label": "Ryan Gravenberch",
        "aliases": [
          "ryan gravenberch",
          "gravenberch"
        ],
        "weight": 12
      },
      {
        "label": "Ibrahima Konate",
        "aliases": [
          "ibrahima konate",
          "konate",
          "konaté"
        ],
        "weight": 11
      },
      {
        "label": "Diogo Jota",
        "aliases": [
          "diogo jota",
          "jota"
        ],
        "weight": 10
      },
      {
        "label": "Curtis Jones",
        "aliases": [
          "curtis jones",
          "jones"
        ],
        "weight": 13
      },
      {
        "label": "Harvey Elliott",
        "aliases": [
          "harvey elliott",
          "elliott"
        ],
        "weight": 14
      },
      {
        "label": "Wataru Endo",
        "aliases": [
          "wataru endo",
          "endo"
        ],
        "weight": 14
      },
      {
        "label": "Fabinho",
        "aliases": [
          "fabinho"
        ],
        "weight": 12
      },
      {
        "label": "Thiago Alcantara",
        "aliases": [
          "thiago alcantara",
          "thiago",
          "alcantara"
        ],
        "weight": 12
      },
      {
        "label": "Joël Matip",
        "aliases": [
          "joël matip",
          "matip",
          "joel matip"
        ],
        "weight": 14
      },
      {
        "label": "Federico Chiesa",
        "aliases": [
          "federico chiesa",
          "chiesa"
        ],
        "weight": 14
      },
      {
        "label": "Andy Robertson",
        "aliases": [
          "andy robertson",
          "robertson",
          "robbo"
        ],
        "weight": 10
      },
      {
        "label": "Jarell Quansah",
        "aliases": [
          "jarell quansah",
          "quansah"
        ],
        "weight": 16
      },
      {
        "label": "Conor Bradley",
        "aliases": [
          "conor bradley",
          "bradley"
        ],
        "weight": 16
      },
      {
        "label": "Caoimhin Kelleher",
        "aliases": [
          "caoimhin kelleher",
          "kelleher"
        ],
        "weight": 14
      },
      {
        "label": "Florian Wirtz",
        "aliases": [
          "florian wirtz",
          "wirtz"
        ],
        "weight": 12
      },
      {
        "label": "Hugo Ekitike",
        "aliases": [
          "hugo ekitike",
          "ekitike",
          "ekitiké"
        ],
        "weight": 14
      },
      {
        "label": "Jeremie Frimpong",
        "aliases": [
          "jeremie frimpong",
          "frimpong"
        ],
        "weight": 14
      },
      {
        "label": "Milos Kerkez",
        "aliases": [
          "milos kerkez",
          "kerkez"
        ],
        "weight": 14
      },
      {
        "label": "Daniel Sturridge",
        "aliases": [
          "daniel sturridge",
          "sturridge"
        ],
        "weight": 14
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
          "cristiano ronaldo",
          "ronaldo",
          "cr7"
        ],
        "weight": 7
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "wayne rooney",
          "rooney"
        ],
        "weight": 7
      },
      {
        "label": "Ryan Giggs",
        "aliases": [
          "ryan giggs",
          "giggs"
        ],
        "weight": 8
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "paul scholes",
          "scholes"
        ],
        "weight": 8
      },
      {
        "label": "Roy Keane",
        "aliases": [
          "roy keane",
          "keane"
        ],
        "weight": 9
      },
      {
        "label": "Eric Cantona",
        "aliases": [
          "eric cantona",
          "cantona"
        ],
        "weight": 8
      },
      {
        "label": "David Beckham",
        "aliases": [
          "david beckham",
          "beckham"
        ],
        "weight": 8
      },
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "ole gunnar solskjaer",
          "solskjaer",
          "solskjær",
          "gunnar solskjaer",
          "baby-faced assassin",
          "baby faced assassin",
          "babyfaced assassin",
          "ole solskjaer",
          "solskj r",
          "assassin",
          "faced assassin",
          "baby assassin"
        ],
        "weight": 10
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "ruud van nistelrooy",
          "van nistelrooy",
          "nistelrooy",
          "ruud nistelrooy"
        ],
        "weight": 10
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "rio ferdinand",
          "ferdinand"
        ],
        "weight": 10
      },
      {
        "label": "Nemanja Vidic",
        "aliases": [
          "nemanja vidic",
          "vidic",
          "vidić"
        ],
        "weight": 11
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "gary neville",
          "neville"
        ],
        "weight": 12
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "peter schmeichel",
          "schmeichel"
        ],
        "weight": 10
      },
      {
        "label": "Bruno Fernandes",
        "aliases": [
          "bruno fernandes",
          "bruno",
          "fernandes"
        ],
        "weight": 7
      },
      {
        "label": "Marcus Rashford",
        "aliases": [
          "marcus rashford",
          "rashford"
        ],
        "weight": 8
      },
      {
        "label": "Anthony Martial",
        "aliases": [
          "anthony martial",
          "martial"
        ],
        "weight": 14
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "juan mata",
          "mata"
        ],
        "weight": 12
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "robin van persie",
          "van persie",
          "persie",
          "robin persie"
        ],
        "weight": 10
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "dimitar berbatov",
          "berbatov"
        ],
        "weight": 16
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "carlos tevez",
          "tevez"
        ],
        "weight": 14
      },
      {
        "label": "Patrice Evra",
        "aliases": [
          "patrice evra",
          "evra"
        ],
        "weight": 14
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "edwin van der sar",
          "van der sar",
          "sar",
          "der sar",
          "edwin sar",
          "van sar"
        ],
        "weight": 10
      },
      {
        "label": "Nani",
        "aliases": [
          "nani"
        ],
        "weight": 18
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
          "park ji-sung",
          "park",
          "ji sung",
          "ji-sung",
          "park ji sung",
          "park jisung",
          "sung",
          "jisung",
          "park sung"
        ],
        "weight": 14
      },
      {
        "label": "Michael Carrick",
        "aliases": [
          "michael carrick",
          "carrick"
        ],
        "weight": 12
      },
      {
        "label": "Phil Neville",
        "aliases": [
          "phil neville",
          "neville"
        ],
        "weight": 20
      },
      {
        "label": "Kobbie Mainoo",
        "aliases": [
          "kobbie mainoo",
          "mainoo"
        ],
        "weight": 10
      },
      {
        "label": "Alejandro Garnacho",
        "aliases": [
          "alejandro garnacho",
          "garnacho"
        ],
        "weight": 10
      },
      {
        "label": "Rasmus Hojlund",
        "aliases": [
          "rasmus hojlund",
          "hojlund",
          "højlund",
          "h jlund",
          "jlund"
        ],
        "weight": 12
      },
      {
        "label": "Lisandro Martinez",
        "aliases": [
          "lisandro martinez",
          "lisandro",
          "martinez",
          "licha"
        ],
        "weight": 11
      },
      {
        "label": "Casemiro",
        "aliases": [
          "casemiro"
        ],
        "weight": 10
      },
      {
        "label": "Andre Onana",
        "aliases": [
          "andre onana",
          "onana"
        ],
        "weight": 11
      },
      {
        "label": "Diogo Dalot",
        "aliases": [
          "diogo dalot",
          "dalot"
        ],
        "weight": 12
      },
      {
        "label": "Luke Shaw",
        "aliases": [
          "luke shaw",
          "shaw"
        ],
        "weight": 12
      },
      {
        "label": "Harry Maguire",
        "aliases": [
          "harry maguire",
          "maguire"
        ],
        "weight": 12
      },
      {
        "label": "Scott McTominay",
        "aliases": [
          "scott mctominay",
          "mctominay"
        ],
        "weight": 14
      },
      {
        "label": "Antony",
        "aliases": [
          "antony"
        ],
        "weight": 18
      },
      {
        "label": "Mason Mount",
        "aliases": [
          "mason mount",
          "mount"
        ],
        "weight": 13
      },
      {
        "label": "Joshua Zirkzee",
        "aliases": [
          "joshua zirkzee",
          "zirkzee"
        ],
        "weight": 14
      },
      {
        "label": "Manuel Ugarte",
        "aliases": [
          "manuel ugarte",
          "ugarte"
        ],
        "weight": 14
      },
      {
        "label": "Noussair Mazraoui",
        "aliases": [
          "noussair mazraoui",
          "mazraoui"
        ],
        "weight": 14
      },
      {
        "label": "Leny Yoro",
        "aliases": [
          "leny yoro",
          "yoro"
        ],
        "weight": 13
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "paul pogba",
          "pogba"
        ],
        "weight": 10
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan ibrahimovic",
          "zlatan",
          "ibra",
          "ibrahimovic"
        ],
        "weight": 10
      },
      {
        "label": "David de Gea",
        "aliases": [
          "david de gea",
          "de gea",
          "gea",
          "david gea"
        ],
        "weight": 11
      },
      {
        "label": "Amad Diallo",
        "aliases": [
          "amad diallo",
          "amad",
          "diallo"
        ],
        "weight": 12
      },
      {
        "label": "Matthijs de Ligt",
        "aliases": [
          "matthijs de ligt",
          "de ligt",
          "ligt",
          "matthijs ligt"
        ],
        "weight": 12
      },
      {
        "label": "Christian Eriksen",
        "aliases": [
          "christian eriksen",
          "eriksen"
        ],
        "weight": 13
      },
      {
        "label": "Patrick Dorgu",
        "aliases": [
          "patrick dorgu",
          "dorgu"
        ],
        "weight": 16
      },
      {
        "label": "Ayden Heaven",
        "aliases": [
          "ayden heaven",
          "heaven"
        ],
        "weight": 20
      },
      {
        "label": "Toby Collyer",
        "aliases": [
          "toby collyer",
          "collyer"
        ],
        "weight": 20
      },
      {
        "label": "Denis Irwin",
        "aliases": [
          "denis irwin",
          "irwin"
        ],
        "weight": 14
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "andy cole",
          "cole"
        ],
        "weight": 12
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "dwight yorke",
          "yorke"
        ],
        "weight": 14
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "teddy sheringham",
          "sheringham"
        ],
        "weight": 14
      },
      {
        "label": "Jaap Stam",
        "aliases": [
          "jaap stam",
          "stam"
        ],
        "weight": 14
      },
      {
        "label": "Antonio Valencia",
        "aliases": [
          "antonio valencia",
          "valencia"
        ],
        "weight": 14
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "romelu lukaku",
          "lukaku"
        ],
        "weight": 12
      },
      {
        "label": "Jadon Sancho",
        "aliases": [
          "jadon sancho",
          "sanchez",
          "sancho"
        ],
        "weight": 14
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
          "erling haaland",
          "haaland",
          "halland"
        ],
        "weight": 7
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "kevin de bruyne",
          "de bruyne",
          "kdb",
          "bruyne",
          "kevin bruyne"
        ],
        "weight": 7
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "sergio aguero",
          "aguero",
          "kun",
          "agüero"
        ],
        "weight": 7
      },
      {
        "label": "David Silva",
        "aliases": [
          "david silva",
          "silva"
        ],
        "weight": 8
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "yaya toure",
          "yaya",
          "toure"
        ],
        "weight": 10
      },
      {
        "label": "Vincent Kompany",
        "aliases": [
          "vincent kompany",
          "kompany"
        ],
        "weight": 10
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "phil foden",
          "foden"
        ],
        "weight": 8
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodri",
          "rodrigo hernandez",
          "rodrigo",
          "rodri hernandez",
          "hernandez"
        ],
        "weight": 8
      },
      {
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo silva",
          "bernardo",
          "silva"
        ],
        "weight": 9
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "raheem sterling",
          "sterling"
        ],
        "weight": 10
      },
      {
        "label": "Fernandinho",
        "aliases": [
          "fernandinho"
        ],
        "weight": 12
      },
      {
        "label": "Ederson",
        "aliases": [
          "ederson"
        ],
        "weight": 10
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "kyle walker",
          "walker"
        ],
        "weight": 11
      },
      {
        "label": "John Stones",
        "aliases": [
          "john stones",
          "stones"
        ],
        "weight": 11
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "ilkay gundogan",
          "gundogan",
          "gündogan"
        ],
        "weight": 10
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "jack grealish",
          "grealish"
        ],
        "weight": 10
      },
      {
        "label": "Ruben Dias",
        "aliases": [
          "ruben dias",
          "dias",
          "rúben dias"
        ],
        "weight": 10
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "carlos tevez",
          "tevez"
        ],
        "weight": 10
      },
      {
        "label": "Mario Balotelli",
        "aliases": [
          "mario balotelli",
          "balotelli"
        ],
        "weight": 14
      },
      {
        "label": "Samir Nasri",
        "aliases": [
          "samir nasri",
          "nasri"
        ],
        "weight": 14
      },
      {
        "label": "Joe Hart",
        "aliases": [
          "joe hart",
          "hart"
        ],
        "weight": 12
      },
      {
        "label": "Shaun Wright-Phillips",
        "aliases": [
          "shaun wright-phillips",
          "wright phillips",
          "wright-phillips",
          "shaun wright phillips",
          "shaun wrightphillips",
          "phillips",
          "wrightphillips",
          "shaun phillips"
        ],
        "weight": 18
      },
      {
        "label": "Craig Bellamy",
        "aliases": [
          "craig bellamy",
          "bellamy"
        ],
        "weight": 27
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "nicolas anelka",
          "anelka"
        ],
        "weight": 18
      },
      {
        "label": "Robinho",
        "aliases": [
          "robinho"
        ],
        "weight": 20
      },
      {
        "label": "Pablo Zabaleta",
        "aliases": [
          "pablo zabaleta",
          "zabaleta"
        ],
        "weight": 14
      },
      {
        "label": "Jeremy Doku",
        "aliases": [
          "jeremy doku",
          "doku"
        ],
        "weight": 12
      },
      {
        "label": "Savinho",
        "aliases": [
          "savinho",
          "savio"
        ],
        "weight": 14
      },
      {
        "label": "Josko Gvardiol",
        "aliases": [
          "josko gvardiol",
          "gvardiol"
        ],
        "weight": 12
      },
      {
        "label": "Mateo Kovacic",
        "aliases": [
          "mateo kovacic",
          "kovacic",
          "kovačić"
        ],
        "weight": 13
      },
      {
        "label": "Rico Lewis",
        "aliases": [
          "rico lewis",
          "lewis"
        ],
        "weight": 14
      },
      {
        "label": "Nathan Ake",
        "aliases": [
          "nathan ake",
          "ake",
          "aké"
        ],
        "weight": 13
      },
      {
        "label": "Manuel Akanji",
        "aliases": [
          "manuel akanji",
          "akanji"
        ],
        "weight": 13
      },
      {
        "label": "Omar Marmoush",
        "aliases": [
          "omar marmoush",
          "marmoush"
        ],
        "weight": 14
      },
      {
        "label": "Julian Alvarez",
        "aliases": [
          "julian alvarez",
          "alvarez",
          "julián alvarez",
          "julian álvarez"
        ],
        "weight": 9
      },
      {
        "label": "Matheus Nunes",
        "aliases": [
          "matheus nunes",
          "nunes"
        ],
        "weight": 15
      },
      {
        "label": "Rayan Cherki",
        "aliases": [
          "rayan cherki",
          "cherki"
        ],
        "weight": 16
      },
      {
        "label": "Tijjani Reijnders",
        "aliases": [
          "tijjani reijnders",
          "reijnders"
        ],
        "weight": 15
      },
      {
        "label": "James McAtee",
        "aliases": [
          "james mcatee",
          "mcatee"
        ],
        "weight": 18
      },
      {
        "label": "Riyad Mahrez",
        "aliases": [
          "riyad mahrez",
          "mahrez"
        ],
        "weight": 10
      },
      {
        "label": "Gabriel Jesus",
        "aliases": [
          "gabriel jesus",
          "jesus"
        ],
        "weight": 11
      },
      {
        "label": "Leroy Sane",
        "aliases": [
          "leroy sane",
          "sane",
          "sané"
        ],
        "weight": 12
      },
      {
        "label": "Oleksandr Zinchenko",
        "aliases": [
          "oleksandr zinchenko",
          "zinchenko"
        ],
        "weight": 14
      },
      {
        "label": "Joao Cancelo",
        "aliases": [
          "joao cancelo",
          "cancelo"
        ],
        "weight": 12
      },
      {
        "label": "Aymeric Laporte",
        "aliases": [
          "aymeric laporte",
          "laporte"
        ],
        "weight": 13
      },
      {
        "label": "Nicolas Otamendi",
        "aliases": [
          "nicolas otamendi",
          "otamendi"
        ],
        "weight": 14
      },
      {
        "label": "Edin Dzeko",
        "aliases": [
          "edin dzeko",
          "dzeko"
        ],
        "weight": 12
      },
      {
        "label": "James Milner",
        "aliases": [
          "james milner",
          "milner"
        ],
        "weight": 12
      },
      {
        "label": "Micah Richards",
        "aliases": [
          "micah richards",
          "richards"
        ],
        "weight": 16
      },
      {
        "label": "Richard Dunne",
        "aliases": [
          "richard dunne",
          "dunne"
        ],
        "weight": 18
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
          "harry kane",
          "kane"
        ],
        "weight": 7
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son heung-min",
          "son",
          "heung-min",
          "heung min son",
          "son heung min",
          "son heungmin",
          "min",
          "heung-min son",
          "heungmin son",
          "heung min",
          "heungmin",
          "son min",
          "min son",
          "heung son"
        ],
        "weight": 7
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "gareth bale",
          "bale"
        ],
        "weight": 8
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "luka modric",
          "modric",
          "modrić"
        ],
        "weight": 8
      },
      {
        "label": "Christian Eriksen",
        "aliases": [
          "christian eriksen",
          "eriksen"
        ],
        "weight": 10
      },
      {
        "label": "Dele Alli",
        "aliases": [
          "dele alli",
          "dele",
          "alli"
        ],
        "weight": 12
      },
      {
        "label": "Hugo Lloris",
        "aliases": [
          "hugo lloris",
          "lloris"
        ],
        "weight": 9
      },
      {
        "label": "Ledley King",
        "aliases": [
          "ledley king",
          "king"
        ],
        "weight": 12
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "dimitar berbatov",
          "berbatov"
        ],
        "weight": 10
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "robbie keane",
          "keane"
        ],
        "weight": 12
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "jermain defoe",
          "defoe"
        ],
        "weight": 12
      },
      {
        "label": "Glenn Hoddle",
        "aliases": [
          "glenn hoddle",
          "hoddle"
        ],
        "weight": 14
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "teddy sheringham",
          "sheringham"
        ],
        "weight": 12
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "jurgen klinsmann",
          "klinsmann"
        ],
        "weight": 14
      },
      {
        "label": "David Ginola",
        "aliases": [
          "david ginola",
          "ginola"
        ],
        "weight": 16
      },
      {
        "label": "Rafael van der Vaart",
        "aliases": [
          "rafael van der vaart",
          "van der vaart",
          "vaart",
          "der vaart",
          "rafael vaart",
          "van vaart"
        ],
        "weight": 12
      },
      {
        "label": "Aaron Lennon",
        "aliases": [
          "aaron lennon",
          "lennon"
        ],
        "weight": 20
      },
      {
        "label": "Michael Dawson",
        "aliases": [
          "michael dawson",
          "dawson"
        ],
        "weight": 22
      },
      {
        "label": "Jan Vertonghen",
        "aliases": [
          "jan vertonghen",
          "vertonghen"
        ],
        "weight": 14
      },
      {
        "label": "Toby Alderweireld",
        "aliases": [
          "toby alderweireld",
          "alderweireld"
        ],
        "weight": 14
      },
      {
        "label": "Mousa Dembele",
        "aliases": [
          "mousa dembele",
          "dembele"
        ],
        "weight": 18
      },
      {
        "label": "Richarlison",
        "aliases": [
          "richarlison"
        ],
        "weight": 12
      },
      {
        "label": "James Maddison",
        "aliases": [
          "james maddison",
          "maddison"
        ],
        "weight": 9
      },
      {
        "label": "Yves Bissouma",
        "aliases": [
          "yves bissouma",
          "bissouma"
        ],
        "weight": 13
      },
      {
        "label": "Cristian Romero",
        "aliases": [
          "cristian romero",
          "romero",
          "cuti"
        ],
        "weight": 10
      },
      {
        "label": "Pedro Porro",
        "aliases": [
          "pedro porro",
          "porro"
        ],
        "weight": 12
      },
      {
        "label": "Brennan Johnson",
        "aliases": [
          "brennan johnson",
          "johnson"
        ],
        "weight": 11
      },
      {
        "label": "Destiny Udogie",
        "aliases": [
          "destiny udogie",
          "udogie"
        ],
        "weight": 13
      },
      {
        "label": "Micky van de Ven",
        "aliases": [
          "micky van de ven",
          "van de ven",
          "ven",
          "de ven",
          "vdv",
          "micky ven",
          "van ven"
        ],
        "weight": 10
      },
      {
        "label": "Dejan Kulusevski",
        "aliases": [
          "dejan kulusevski",
          "kulusevski"
        ],
        "weight": 10
      },
      {
        "label": "Pape Matar Sarr",
        "aliases": [
          "pape matar sarr",
          "sarr",
          "pape sarr",
          "matar sarr"
        ],
        "weight": 13
      },
      {
        "label": "Guglielmo Vicario",
        "aliases": [
          "guglielmo vicario",
          "vicario"
        ],
        "weight": 11
      },
      {
        "label": "Dominic Solanke",
        "aliases": [
          "dominic solanke",
          "solanke"
        ],
        "weight": 11
      },
      {
        "label": "Archie Gray",
        "aliases": [
          "archie gray",
          "gray"
        ],
        "weight": 14
      },
      {
        "label": "Lucas Bergvall",
        "aliases": [
          "lucas bergvall",
          "bergvall"
        ],
        "weight": 12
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
        "weight": 9
      },
      {
        "label": "Antonín Kinský",
        "aliases": [
          "antonín kinský",
          "antin kinsky",
          "antonin kinsky",
          "antonin kinský",
          "antonín kinsky",
          "kinsky",
          "kinský"
        ],
        "weight": 10
      },
      {
        "label": "Rodrigo Bentancur",
        "aliases": [
          "rodrigo bentancur",
          "bentancur",
          "betancur"
        ],
        "weight": 11
      },
      {
        "label": "Radu Dragusin",
        "aliases": [
          "radu dragusin",
          "dragusin",
          "drăgușin",
          "dragushin"
        ],
        "weight": 16
      },
      {
        "label": "Mathys Tel",
        "aliases": [
          "mathys tel",
          "tel"
        ],
        "weight": 15
      },
      {
        "label": "Djed Spence",
        "aliases": [
          "djed spence",
          "spence"
        ],
        "weight": 16
      },
      {
        "label": "Mikey Moore",
        "aliases": [
          "mikey moore",
          "moore"
        ],
        "weight": 19
      },
      {
        "label": "Wilson Odobert",
        "aliases": [
          "wilson odobert",
          "odobert"
        ],
        "weight": 15
      },
      {
        "label": "Xavi Simons",
        "aliases": [
          "xavi simons",
          "simons"
        ],
        "weight": 15
      },
      {
        "label": "Kevin Danso",
        "aliases": [
          "kevin danso",
          "danso"
        ],
        "weight": 18
      },
      {
        "label": "Joao Palhinha",
        "aliases": [
          "joao palhinha",
          "palhinha"
        ],
        "weight": 16
      },
      {
        "label": "Steven Bergwijn",
        "aliases": [
          "steven bergwijn",
          "bergwijn"
        ],
        "weight": 18
      },
      {
        "label": "Giovani Lo Celso",
        "aliases": [
          "giovani lo celso",
          "lo celso",
          "celso",
          "giovani celso"
        ],
        "weight": 17
      },
      {
        "label": "Tanguy Ndombele",
        "aliases": [
          "tanguy ndombele",
          "ndombele"
        ],
        "weight": 19
      },
      {
        "label": "Serge Aurier",
        "aliases": [
          "serge aurier",
          "aurier"
        ],
        "weight": 20
      },
      {
        "label": "Davinson Sanchez",
        "aliases": [
          "davinson sanchez",
          "davinson",
          "sanchez"
        ],
        "weight": 18
      },
      {
        "label": "Eric Dier",
        "aliases": [
          "eric dier",
          "dier"
        ],
        "weight": 14
      },
      {
        "label": "Harry Winks",
        "aliases": [
          "harry winks",
          "winks"
        ],
        "weight": 16
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "kyle walker",
          "walker"
        ],
        "weight": 12
      },
      {
        "label": "Paul Gascoigne",
        "aliases": [
          "paul gascoigne",
          "gazza",
          "gascoigne"
        ],
        "weight": 12
      },
      {
        "label": "Clint Dempsey",
        "aliases": [
          "clint dempsey",
          "dempsey"
        ],
        "weight": 19
      },
      {
        "label": "Emmanuel Adebayor",
        "aliases": [
          "emmanuel adebayor",
          "adebayor"
        ],
        "weight": 18
      },
      {
        "label": "Gaston Ramirez",
        "aliases": [
          "gaston ramirez",
          "ramirez"
        ],
        "weight": 28
      },
      {
        "label": "Nacer Chadli",
        "aliases": [
          "nacer chadli",
          "chadli"
        ],
        "weight": 24
      },
      {
        "label": "Erik Lamela",
        "aliases": [
          "erik lamela",
          "lamela"
        ],
        "weight": 16
      },
      {
        "label": "Timo Werner",
        "aliases": [
          "timo werner",
          "werner"
        ],
        "weight": 16
      },
      {
        "label": "Danny Rose",
        "aliases": [
          "danny rose",
          "rose"
        ],
        "weight": 16
      },
      {
        "label": "Kieran Trippier",
        "aliases": [
          "kieran trippier",
          "trippier"
        ],
        "weight": 12
      },
      {
        "label": "Moussa Dembele",
        "aliases": [
          "moussa dembele",
          "dembele"
        ],
        "weight": 14
      },
      {
        "label": "Jimmy Greaves",
        "aliases": [
          "jimmy greaves",
          "greaves"
        ],
        "weight": 14
      },
      {
        "label": "Steve Perryman",
        "aliases": [
          "steve perryman",
          "perryman"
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
          "alan shearer",
          "shearer"
        ],
        "weight": 7
      },
      {
        "label": "Peter Beardsley",
        "aliases": [
          "peter beardsley",
          "beardsley"
        ],
        "weight": 12
      },
      {
        "label": "Kevin Keegan",
        "aliases": [
          "kevin keegan",
          "keegan"
        ],
        "weight": 16
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "andy cole",
          "cole"
        ],
        "weight": 14
      },
      {
        "label": "Shay Given",
        "aliases": [
          "shay given",
          "given"
        ],
        "weight": 14
      },
      {
        "label": "Nolberto Solano",
        "aliases": [
          "nolberto solano",
          "solano"
        ],
        "weight": 14
      },
      {
        "label": "Craig Bellamy",
        "aliases": [
          "craig bellamy",
          "bellamy"
        ],
        "weight": 14
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "michael owen",
          "owen"
        ],
        "weight": 12
      },
      {
        "label": "Papiss Cisse",
        "aliases": [
          "papiss cisse",
          "cisse"
        ],
        "weight": 16
      },
      {
        "label": "Yohan Cabaye",
        "aliases": [
          "yohan cabaye",
          "cabaye"
        ],
        "weight": 14
      },
      {
        "label": "Fabricio Coloccini",
        "aliases": [
          "fabricio coloccini",
          "coloccini"
        ],
        "weight": 16
      },
      {
        "label": "Jonas Gutierrez",
        "aliases": [
          "jonas gutierrez",
          "gutierrez"
        ],
        "weight": 18
      },
      {
        "label": "Callum Wilson",
        "aliases": [
          "callum wilson",
          "wilson"
        ],
        "weight": 12
      },
      {
        "label": "Allan Saint-Maximin",
        "aliases": [
          "allan saint-maximin",
          "saint maximin",
          "asm",
          "saint-maximin",
          "allan saint maximin",
          "allan saintmaximin",
          "maximin",
          "saintmaximin",
          "allan maximin"
        ],
        "weight": 12
      },
      {
        "label": "Bruno Guimaraes",
        "aliases": [
          "bruno guimaraes",
          "guimaraes",
          "guimarães"
        ],
        "weight": 9
      },
      {
        "label": "Kieran Trippier",
        "aliases": [
          "kieran trippier",
          "trippier"
        ],
        "weight": 11
      },
      {
        "label": "Alexander Isak",
        "aliases": [
          "alexander isak",
          "isak"
        ],
        "weight": 8
      },
      {
        "label": "Miguel Almiron",
        "aliases": [
          "miguel almiron",
          "almiron",
          "almirón"
        ],
        "weight": 12
      },
      {
        "label": "Joelinton",
        "aliases": [
          "joelinton"
        ],
        "weight": 12
      },
      {
        "label": "Sven Botman",
        "aliases": [
          "sven botman",
          "botman"
        ],
        "weight": 12
      },
      {
        "label": "Nick Pope",
        "aliases": [
          "nick pope",
          "pope"
        ],
        "weight": 11
      },
      {
        "label": "Anthony Gordon",
        "aliases": [
          "anthony gordon",
          "gordon"
        ],
        "weight": 9
      },
      {
        "label": "Hatem Ben Arfa",
        "aliases": [
          "hatem ben arfa",
          "ben arfa",
          "arfa",
          "benarfa",
          "hatem arfa"
        ],
        "weight": 12
      },
      {
        "label": "Obafemi Martins",
        "aliases": [
          "obafemi martins",
          "martins"
        ],
        "weight": 20
      },
      {
        "label": "Demba Ba",
        "aliases": [
          "demba ba"
        ],
        "weight": 14
      },
      {
        "label": "Cheick Tiote",
        "aliases": [
          "cheick tiote",
          "tiote",
          "tioté"
        ],
        "weight": 16
      },
      {
        "label": "Sean Longstaff",
        "aliases": [
          "sean longstaff",
          "longstaff"
        ],
        "weight": 16
      },
      {
        "label": "Jacob Murphy",
        "aliases": [
          "jacob murphy",
          "murphy"
        ],
        "weight": 14
      },
      {
        "label": "Fabian Schar",
        "aliases": [
          "fabian schar",
          "schar",
          "schär"
        ],
        "weight": 14
      },
      {
        "label": "Dan Burn",
        "aliases": [
          "dan burn",
          "burn"
        ],
        "weight": 14
      },
      {
        "label": "Sandro Tonali",
        "aliases": [
          "sandro tonali",
          "tonali"
        ],
        "weight": 10
      },
      {
        "label": "Harvey Barnes",
        "aliases": [
          "harvey barnes",
          "barnes"
        ],
        "weight": 12
      },
      {
        "label": "Tino Livramento",
        "aliases": [
          "tino livramento",
          "livramento"
        ],
        "weight": 13
      },
      {
        "label": "Lewis Hall",
        "aliases": [
          "lewis hall",
          "hall"
        ],
        "weight": 14
      },
      {
        "label": "Lewis Miley",
        "aliases": [
          "lewis miley",
          "miley"
        ],
        "weight": 16
      },
      {
        "label": "Joe Willock",
        "aliases": [
          "joe willock",
          "willock"
        ],
        "weight": 14
      },
      {
        "label": "Les Ferdinand",
        "aliases": [
          "les ferdinand",
          "ferdinand"
        ],
        "weight": 14
      },
      {
        "label": "David Ginola",
        "aliases": [
          "david ginola",
          "ginola"
        ],
        "weight": 14
      },
      {
        "label": "Rob Lee",
        "aliases": [
          "rob lee",
          "lee"
        ],
        "weight": 18
      },
      {
        "label": "Andy Carroll",
        "aliases": [
          "andy carroll",
          "carroll"
        ],
        "weight": 14
      },
      {
        "label": "Kevin Nolan",
        "aliases": [
          "kevin nolan",
          "nolan"
        ],
        "weight": 18
      },
      {
        "label": "Yoan Gouffran",
        "aliases": [
          "yoan gouffran",
          "gouffran"
        ],
        "weight": 20
      },
      {
        "label": "Georginio Wijnaldum",
        "aliases": [
          "georginio wijnaldum",
          "wijnaldum"
        ],
        "weight": 12
      },
      {
        "label": "Jonjo Shelvey",
        "aliases": [
          "jonjo shelvey",
          "shelvey"
        ],
        "weight": 16
      },
      {
        "label": "Matt Ritchie",
        "aliases": [
          "matt ritchie",
          "ritchie"
        ],
        "weight": 16
      },
      {
        "label": "Jamaal Lascelles",
        "aliases": [
          "jamaal lascelles",
          "lascelles"
        ],
        "weight": 16
      },
      {
        "label": "Dwight Gayle",
        "aliases": [
          "dwight gayle",
          "gayle"
        ],
        "weight": 18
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
          "bobby moore",
          "moore"
        ],
        "weight": 10
      },
      {
        "label": "Paolo Di Canio",
        "aliases": [
          "paolo di canio",
          "di canio",
          "canio",
          "paolo canio"
        ],
        "weight": 12
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "frank lampard",
          "lampard"
        ],
        "weight": 10
      },
      {
        "label": "Joe Cole",
        "aliases": [
          "joe cole",
          "cole"
        ],
        "weight": 12
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "rio ferdinand",
          "ferdinand"
        ],
        "weight": 10
      },
      {
        "label": "Michael Carrick",
        "aliases": [
          "michael carrick",
          "carrick"
        ],
        "weight": 22
      },
      {
        "label": "Mark Noble",
        "aliases": [
          "mark noble",
          "noble"
        ],
        "weight": 11
      },
      {
        "label": "Declan Rice",
        "aliases": [
          "declan rice",
          "rice"
        ],
        "weight": 8
      },
      {
        "label": "Michail Antonio",
        "aliases": [
          "michail antonio",
          "antonio"
        ],
        "weight": 11
      },
      {
        "label": "Jarrod Bowen",
        "aliases": [
          "jarrod bowen",
          "bowen"
        ],
        "weight": 8
      },
      {
        "label": "Lucas Paqueta",
        "aliases": [
          "lucas paqueta",
          "paqueta",
          "paquetá"
        ],
        "weight": 10
      },
      {
        "label": "Kurt Zouma",
        "aliases": [
          "kurt zouma",
          "zouma"
        ],
        "weight": 12
      },
      {
        "label": "Tomas Soucek",
        "aliases": [
          "tomas soucek",
          "soucek",
          "souček"
        ],
        "weight": 11
      },
      {
        "label": "Aaron Cresswell",
        "aliases": [
          "aaron cresswell",
          "cresswell"
        ],
        "weight": 14
      },
      {
        "label": "Winston Reid",
        "aliases": [
          "winston reid",
          "reid"
        ],
        "weight": 16
      },
      {
        "label": "Andy Carroll",
        "aliases": [
          "andy carroll",
          "carroll"
        ],
        "weight": 14
      },
      {
        "label": "Dimitri Payet",
        "aliases": [
          "dimitri payet",
          "payet"
        ],
        "weight": 10
      },
      {
        "label": "Manuel Lanzini",
        "aliases": [
          "manuel lanzini",
          "lanzini"
        ],
        "weight": 12
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "carlos tevez",
          "tevez"
        ],
        "weight": 9
      },
      {
        "label": "Javier Hernandez",
        "aliases": [
          "javier hernandez",
          "chicharito",
          "hernandez"
        ],
        "weight": 28
      },
      {
        "label": "Scott Parker",
        "aliases": [
          "scott parker",
          "parker"
        ],
        "weight": 14
      },
      {
        "label": "Trevor Brooking",
        "aliases": [
          "trevor brooking",
          "brooking"
        ],
        "weight": 14
      },
      {
        "label": "Paulo Futre",
        "aliases": [
          "paulo futre",
          "futre"
        ],
        "weight": 36
      },
      {
        "label": "Freddie Sears",
        "aliases": [
          "freddie sears",
          "sears"
        ],
        "weight": 38
      },
      {
        "label": "Craig Dawson",
        "aliases": [
          "craig dawson",
          "dawson"
        ],
        "weight": 29
      },
      {
        "label": "Nayef Aguerd",
        "aliases": [
          "nayef aguerd",
          "aguerd"
        ],
        "weight": 14
      },
      {
        "label": "Emerson Palmieri",
        "aliases": [
          "emerson palmieri",
          "emerson",
          "palmieri"
        ],
        "weight": 14
      },
      {
        "label": "Mohammed Kudus",
        "aliases": [
          "mohammed kudus",
          "kudus"
        ],
        "weight": 10
      },
      {
        "label": "Alphonse Areola",
        "aliases": [
          "alphonse areola",
          "areola"
        ],
        "weight": 14
      },
      {
        "label": "Vladimir Coufal",
        "aliases": [
          "vladimir coufal",
          "coufal"
        ],
        "weight": 14
      },
      {
        "label": "Edson Alvarez",
        "aliases": [
          "edson alvarez",
          "alvarez",
          "edson álvarez"
        ],
        "weight": 13
      },
      {
        "label": "Crysencio Summerville",
        "aliases": [
          "crysencio summerville",
          "summerville"
        ],
        "weight": 13
      },
      {
        "label": "Niclas Fullkrug",
        "aliases": [
          "niclas fullkrug",
          "fullkrug",
          "füllkrug"
        ],
        "weight": 14
      },
      {
        "label": "Gianluca Scamacca",
        "aliases": [
          "gianluca scamacca",
          "scamacca"
        ],
        "weight": 14
      },
      {
        "label": "Lucas Perez",
        "aliases": [
          "lucas perez",
          "perez"
        ],
        "weight": 16
      },
      {
        "label": "Sebastian Haller",
        "aliases": [
          "sebastian haller",
          "haller"
        ],
        "weight": 14
      },
      {
        "label": "Felipe Anderson",
        "aliases": [
          "felipe anderson",
          "anderson"
        ],
        "weight": 14
      },
      {
        "label": "Kevin Nolan",
        "aliases": [
          "kevin nolan",
          "nolan"
        ],
        "weight": 16
      },
      {
        "label": "Billy Bonds",
        "aliases": [
          "billy bonds",
          "bonds"
        ],
        "weight": 16
      },
      {
        "label": "Maxwel Cornet",
        "aliases": [
          "maxwel cornet",
          "cornet"
        ],
        "weight": 16
      },
      {
        "label": "Pablo Fornals",
        "aliases": [
          "pablo fornals",
          "fornals"
        ],
        "weight": 14
      },
      {
        "label": "Said Benrahma",
        "aliases": [
          "said benrahma",
          "benrahma"
        ],
        "weight": 14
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
          "paul mcgrath",
          "mcgrath"
        ],
        "weight": 14
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "dwight yorke",
          "yorke"
        ],
        "weight": 12
      },
      {
        "label": "Gareth Barry",
        "aliases": [
          "gareth barry",
          "barry"
        ],
        "weight": 12
      },
      {
        "label": "James Milner",
        "aliases": [
          "james milner",
          "milner"
        ],
        "weight": 12
      },
      {
        "label": "Gabriel Agbonlahor",
        "aliases": [
          "gabriel agbonlahor",
          "agbonlahor"
        ],
        "weight": 14
      },
      {
        "label": "Stiliyan Petrov",
        "aliases": [
          "stiliyan petrov",
          "petrov"
        ],
        "weight": 16
      },
      {
        "label": "Ashley Young",
        "aliases": [
          "ashley young",
          "young"
        ],
        "weight": 11
      },
      {
        "label": "John Carew",
        "aliases": [
          "john carew",
          "carew"
        ],
        "weight": 28
      },
      {
        "label": "Juan Pablo Angel",
        "aliases": [
          "juan pablo angel",
          "angel",
          "pablo angel",
          "juan angel"
        ],
        "weight": 25
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "jack grealish",
          "grealish"
        ],
        "weight": 7
      },
      {
        "label": "Ollie Watkins",
        "aliases": [
          "ollie watkins",
          "watkins"
        ],
        "weight": 7
      },
      {
        "label": "Emiliano Martinez",
        "aliases": [
          "emiliano martinez",
          "martinez",
          "dibu"
        ],
        "weight": 8
      },
      {
        "label": "John McGinn",
        "aliases": [
          "john mcginn",
          "mcginn"
        ],
        "weight": 9
      },
      {
        "label": "Douglas Luiz",
        "aliases": [
          "douglas luiz",
          "luiz"
        ],
        "weight": 12
      },
      {
        "label": "Tyrone Mings",
        "aliases": [
          "tyrone mings",
          "mings"
        ],
        "weight": 14
      },
      {
        "label": "Ezri Konsa",
        "aliases": [
          "ezri konsa",
          "konsa"
        ],
        "weight": 12
      },
      {
        "label": "Boubacar Kamara",
        "aliases": [
          "boubacar kamara",
          "kamara"
        ],
        "weight": 12
      },
      {
        "label": "Leon Bailey",
        "aliases": [
          "leon bailey",
          "bailey"
        ],
        "weight": 11
      },
      {
        "label": "Moussa Diaby",
        "aliases": [
          "moussa diaby",
          "diaby"
        ],
        "weight": 12
      },
      {
        "label": "Youri Tielemans",
        "aliases": [
          "youri tielemans",
          "tielemans"
        ],
        "weight": 11
      },
      {
        "label": "Pau Torres",
        "aliases": [
          "pau torres",
          "pau",
          "torres"
        ],
        "weight": 12
      },
      {
        "label": "Christian Dailly",
        "aliases": [
          "christian dailly",
          "dailly"
        ],
        "weight": 36
      },
      {
        "label": "Darius Vassell",
        "aliases": [
          "darius vassell",
          "vassell"
        ],
        "weight": 32
      },
      {
        "label": "Lee Hendrie",
        "aliases": [
          "lee hendrie",
          "hendrie"
        ],
        "weight": 34
      },
      {
        "label": "Mark Draper",
        "aliases": [
          "mark draper",
          "draper"
        ],
        "weight": 38
      },
      {
        "label": "Nigel Spink",
        "aliases": [
          "nigel spink",
          "spink"
        ],
        "weight": 20
      },
      {
        "label": "Dean Smith",
        "aliases": [
          "dean smith",
          "smith"
        ],
        "weight": 40
      },
      {
        "label": "Morgan Rogers",
        "aliases": [
          "morgan rogers",
          "rogers"
        ],
        "weight": 10
      },
      {
        "label": "Amadou Onana",
        "aliases": [
          "amadou onana",
          "onana"
        ],
        "weight": 12
      },
      {
        "label": "Lucas Digne",
        "aliases": [
          "lucas digne",
          "digne"
        ],
        "weight": 13
      },
      {
        "label": "Jacob Ramsey",
        "aliases": [
          "jacob ramsey",
          "ramsey"
        ],
        "weight": 14
      },
      {
        "label": "Jhon Duran",
        "aliases": [
          "jhon duran",
          "duran",
          "durán"
        ],
        "weight": 12
      },
      {
        "label": "Emiliano Buendia",
        "aliases": [
          "emiliano buendia",
          "buendia"
        ],
        "weight": 12
      },
      {
        "label": "Philippe Coutinho",
        "aliases": [
          "philippe coutinho",
          "coutinho"
        ],
        "weight": 12
      },
      {
        "label": "Danny Ings",
        "aliases": [
          "danny ings",
          "ings"
        ],
        "weight": 14
      },
      {
        "label": "Bertrand Traore",
        "aliases": [
          "bertrand traore",
          "traore"
        ],
        "weight": 16
      },
      {
        "label": "Anwar El Ghazi",
        "aliases": [
          "anwar el ghazi",
          "el ghazi",
          "ghazi",
          "anwar ghazi"
        ],
        "weight": 18
      },
      {
        "label": "Wesley",
        "aliases": [
          "wesley"
        ],
        "weight": 18
      },
      {
        "label": "Trezeguet",
        "aliases": [
          "trezeguet"
        ],
        "weight": 16
      },
      {
        "label": "Gareth Southgate",
        "aliases": [
          "gareth southgate",
          "southgate"
        ],
        "weight": 16
      },
      {
        "label": "Dion Dublin",
        "aliases": [
          "dion dublin",
          "dublin"
        ],
        "weight": 16
      },
      {
        "label": "Ian Taylor",
        "aliases": [
          "ian taylor",
          "taylor"
        ],
        "weight": 18
      },
      {
        "label": "Matty Cash",
        "aliases": [
          "matty cash",
          "cash"
        ],
        "weight": 12
      },
      {
        "label": "Diego Carlos",
        "aliases": [
          "diego carlos",
          "carlos"
        ],
        "weight": 14
      },
      {
        "label": "Robin Olsen",
        "aliases": [
          "robin olsen",
          "olsen"
        ],
        "weight": 16
      },
      {
        "label": "Ian Maatsen",
        "aliases": [
          "ian maatsen",
          "maatsen"
        ],
        "weight": 14
      },
      {
        "label": "Ross Barkley",
        "aliases": [
          "ross barkley",
          "barkley"
        ],
        "weight": 14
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
          "jamie vardy",
          "vardy"
        ],
        "weight": 7
      },
      {
        "label": "Riyad Mahrez",
        "aliases": [
          "riyad mahrez",
          "mahrez"
        ],
        "weight": 7
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "n'golo kante",
          "kante",
          "n golo kante",
          "golo kante",
          "n kante",
          "ngolo kante"
        ],
        "weight": 7
      },
      {
        "label": "Wes Morgan",
        "aliases": [
          "wes morgan",
          "morgan"
        ],
        "weight": 11
      },
      {
        "label": "Kasper Schmeichel",
        "aliases": [
          "kasper schmeichel",
          "schmeichel"
        ],
        "weight": 9
      },
      {
        "label": "Shinji Okazaki",
        "aliases": [
          "shinji okazaki",
          "okazaki"
        ],
        "weight": 14
      },
      {
        "label": "Christian Fuchs",
        "aliases": [
          "christian fuchs",
          "fuchs"
        ],
        "weight": 14
      },
      {
        "label": "Danny Drinkwater",
        "aliases": [
          "danny drinkwater",
          "drinkwater"
        ],
        "weight": 14
      },
      {
        "label": "Marc Albrighton",
        "aliases": [
          "marc albrighton",
          "albrighton"
        ],
        "weight": 12
      },
      {
        "label": "Harry Maguire",
        "aliases": [
          "harry maguire",
          "maguire"
        ],
        "weight": 9
      },
      {
        "label": "Wilfred Ndidi",
        "aliases": [
          "wilfred ndidi",
          "ndidi"
        ],
        "weight": 11
      },
      {
        "label": "James Maddison",
        "aliases": [
          "james maddison",
          "maddison"
        ],
        "weight": 8
      },
      {
        "label": "Harvey Barnes",
        "aliases": [
          "harvey barnes",
          "barnes"
        ],
        "weight": 10
      },
      {
        "label": "Youri Tielemans",
        "aliases": [
          "youri tielemans",
          "tielemans"
        ],
        "weight": 10
      },
      {
        "label": "Andy King",
        "aliases": [
          "andy king",
          "king"
        ],
        "weight": 16
      },
      {
        "label": "Robert Huth",
        "aliases": [
          "robert huth",
          "huth"
        ],
        "weight": 14
      },
      {
        "label": "Leonardo Ulloa",
        "aliases": [
          "leonardo ulloa",
          "ulloa"
        ],
        "weight": 16
      },
      {
        "label": "Islam Slimani",
        "aliases": [
          "islam slimani",
          "slimani"
        ],
        "weight": 16
      },
      {
        "label": "Demarai Gray",
        "aliases": [
          "demarai gray",
          "gray"
        ],
        "weight": 14
      },
      {
        "label": "Ben Chilwell",
        "aliases": [
          "ben chilwell",
          "chilwell"
        ],
        "weight": 12
      },
      {
        "label": "Ricardo Pereira",
        "aliases": [
          "ricardo pereira",
          "ricardo",
          "pereira"
        ],
        "weight": 12
      },
      {
        "label": "Kelechi Iheanacho",
        "aliases": [
          "kelechi iheanacho",
          "iheanacho"
        ],
        "weight": 11
      },
      {
        "label": "Patson Daka",
        "aliases": [
          "patson daka",
          "daka"
        ],
        "weight": 14
      },
      {
        "label": "Timothy Castagne",
        "aliases": [
          "timothy castagne",
          "castagne"
        ],
        "weight": 14
      },
      {
        "label": "Caglar Soyuncu",
        "aliases": [
          "caglar soyuncu",
          "soyuncu"
        ],
        "weight": 33
      },
      {
        "label": "Jonny Evans",
        "aliases": [
          "jonny evans",
          "evans"
        ],
        "weight": 12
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
      },
      {
        "label": "Ahmed Musa",
        "aliases": [
          "ahmed musa",
          "musa"
        ],
        "weight": 18
      },
      {
        "label": "Gary Lineker",
        "aliases": [
          "gary lineker",
          "lineker"
        ],
        "weight": 9
      },
      {
        "label": "Peter Shilton",
        "aliases": [
          "peter shilton",
          "shilton"
        ],
        "weight": 12
      },
      {
        "label": "Emile Heskey",
        "aliases": [
          "emile heskey",
          "heskey"
        ],
        "weight": 12
      },
      {
        "label": "Stan Collymore",
        "aliases": [
          "stan collymore",
          "collymore"
        ],
        "weight": 14
      },
      {
        "label": "Muzzy Izzet",
        "aliases": [
          "muzzy izzet",
          "izzet"
        ],
        "weight": 16
      },
      {
        "label": "Steve Walsh",
        "aliases": [
          "steve walsh",
          "walsh"
        ],
        "weight": 18
      },
      {
        "label": "James Justin",
        "aliases": [
          "james justin",
          "justin"
        ],
        "weight": 14
      },
      {
        "label": "Boubakary Soumare",
        "aliases": [
          "boubakary soumare",
          "soumare"
        ],
        "weight": 16
      },
      {
        "label": "Wout Faes",
        "aliases": [
          "wout faes",
          "faes"
        ],
        "weight": 14
      },
      {
        "label": "Jannik Vestergaard",
        "aliases": [
          "jannik vestergaard",
          "vestergaard"
        ],
        "weight": 16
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
          "matt le tissier",
          "le tissier",
          "tissier",
          "matt tissier",
          "lettissier"
        ],
        "weight": 7
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "alan shearer",
          "shearer"
        ],
        "weight": 9
      },
      {
        "label": "Theo Walcott",
        "aliases": [
          "theo walcott",
          "walcott"
        ],
        "weight": 11
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "gareth bale",
          "bale"
        ],
        "weight": 9
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "virgil van dijk",
          "van dijk",
          "vvd",
          "dijk",
          "virgil dijk"
        ],
        "weight": 8
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "sadio mane",
          "mane"
        ],
        "weight": 8
      },
      {
        "label": "Adam Lallana",
        "aliases": [
          "adam lallana",
          "lallana"
        ],
        "weight": 10
      },
      {
        "label": "Rickie Lambert",
        "aliases": [
          "rickie lambert",
          "lambert"
        ],
        "weight": 11
      },
      {
        "label": "Jay Rodriguez",
        "aliases": [
          "jay rodriguez",
          "rodriguez"
        ],
        "weight": 14
      },
      {
        "label": "James Ward-Prowse",
        "aliases": [
          "james ward-prowse",
          "ward prowse",
          "jwp",
          "ward-prowse",
          "james ward prowse",
          "james wardprowse",
          "wardprowse",
          "prowse",
          "james prowse"
        ],
        "weight": 8
      },
      {
        "label": "Nathan Redmond",
        "aliases": [
          "nathan redmond",
          "redmond"
        ],
        "weight": 22
      },
      {
        "label": "Pierre-Emile Hojbjerg",
        "aliases": [
          "pierre-emile hojbjerg",
          "hojbjerg",
          "højbjerg",
          "pierre emile hojbjerg",
          "pierreemile hojbjerg",
          "emile hojbjerg",
          "pierre hojbjerg",
          "h jbjerg",
          "jbjerg"
        ],
        "weight": 12
      },
      {
        "label": "Dusan Tadic",
        "aliases": [
          "dusan tadic",
          "tadic",
          "tadić"
        ],
        "weight": 11
      },
      {
        "label": "Maya Yoshida",
        "aliases": [
          "maya yoshida",
          "yoshida"
        ],
        "weight": 14
      },
      {
        "label": "Fraser Forster",
        "aliases": [
          "fraser forster",
          "forster"
        ],
        "weight": 12
      },
      {
        "label": "Jose Fonte",
        "aliases": [
          "jose fonte",
          "fonte"
        ],
        "weight": 12
      },
      {
        "label": "Oriol Romeu",
        "aliases": [
          "oriol romeu",
          "romeu"
        ],
        "weight": 14
      },
      {
        "label": "Danny Ings",
        "aliases": [
          "danny ings",
          "ings"
        ],
        "weight": 11
      },
      {
        "label": "Che Adams",
        "aliases": [
          "che adams",
          "adams"
        ],
        "weight": 13
      },
      {
        "label": "Kyle Walker-Peters",
        "aliases": [
          "kyle walker-peters",
          "walker peters",
          "walker-peters",
          "kyle walker peters",
          "kyle walkerpeters",
          "walkerpeters",
          "peters",
          "kyle peters"
        ],
        "weight": 14
      },
      {
        "label": "Ryan Bertrand",
        "aliases": [
          "ryan bertrand",
          "bertrand"
        ],
        "weight": 14
      },
      {
        "label": "Morgan Schneiderlin",
        "aliases": [
          "morgan schneiderlin",
          "schneiderlin"
        ],
        "weight": 14
      },
      {
        "label": "Calum Chambers",
        "aliases": [
          "calum chambers",
          "chambers"
        ],
        "weight": 16
      },
      {
        "label": "Alex Oxlade-Chamberlain",
        "aliases": [
          "alex oxlade-chamberlain",
          "oxlade chamberlain",
          "oxlade-chamberlain",
          "alex oxlade chamberlain",
          "alex oxladechamberlain",
          "oxladechamberlain",
          "chamberlain",
          "alex chamberlain",
          "oxlade"
        ],
        "weight": 11
      },
      {
        "label": "Wayne Bridge",
        "aliases": [
          "wayne bridge",
          "bridge"
        ],
        "weight": 16
      },
      {
        "label": "Marian Pahars",
        "aliases": [
          "marian pahars",
          "pahars"
        ],
        "weight": 18
      },
      {
        "label": "Kevin Davies",
        "aliases": [
          "kevin davies",
          "davies"
        ],
        "weight": 34
      },
      {
        "label": "James Beattie",
        "aliases": [
          "james beattie",
          "beattie"
        ],
        "weight": 16
      },
      {
        "label": "Tyler Dibling",
        "aliases": [
          "tyler dibling",
          "dibling"
        ],
        "weight": 14
      },
      {
        "label": "Flynn Downes",
        "aliases": [
          "flynn downes",
          "downes"
        ],
        "weight": 23
      },
      {
        "label": "Nathaniel Clyne",
        "aliases": [
          "nathaniel clyne",
          "clyne"
        ],
        "weight": 14
      },
      {
        "label": "Charlie Austin",
        "aliases": [
          "charlie austin",
          "austin"
        ],
        "weight": 14
      },
      {
        "label": "Shane Long",
        "aliases": [
          "shane long",
          "long"
        ],
        "weight": 14
      },
      {
        "label": "Steven Davis",
        "aliases": [
          "steven davis",
          "davis"
        ],
        "weight": 14
      },
      {
        "label": "Victor Wanyama",
        "aliases": [
          "victor wanyama",
          "wanyama"
        ],
        "weight": 14
      },
      {
        "label": "Francis Benali",
        "aliases": [
          "francis benali",
          "benali"
        ],
        "weight": 18
      },
      {
        "label": "Kevin Keegan",
        "aliases": [
          "kevin keegan",
          "keegan"
        ],
        "weight": 12
      },
      {
        "label": "Mick Channon",
        "aliases": [
          "mick channon",
          "channon"
        ],
        "weight": 14
      },
      {
        "label": "Peter Shilton",
        "aliases": [
          "peter shilton",
          "shilton"
        ],
        "weight": 12
      },
      {
        "label": "Adam Armstrong",
        "aliases": [
          "adam armstrong",
          "armstrong"
        ],
        "weight": 14
      },
      {
        "label": "Jan Bednarek",
        "aliases": [
          "jan bednarek",
          "bednarek"
        ],
        "weight": 14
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
          "wilfried zaha",
          "zaha"
        ],
        "weight": 8
      },
      {
        "label": "Christian Benteke",
        "aliases": [
          "christian benteke",
          "benteke"
        ],
        "weight": 11
      },
      {
        "label": "Yannick Bolasie",
        "aliases": [
          "yannick bolasie",
          "bolasie"
        ],
        "weight": 16
      },
      {
        "label": "Mile Jedinak",
        "aliases": [
          "mile jedinak",
          "jedinak"
        ],
        "weight": 16
      },
      {
        "label": "Scott Dann",
        "aliases": [
          "scott dann",
          "dann"
        ],
        "weight": 16
      },
      {
        "label": "Connor Wickham",
        "aliases": [
          "connor wickham",
          "wickham"
        ],
        "weight": 18
      },
      {
        "label": "Eberechi Eze",
        "aliases": [
          "eberechi eze",
          "eze"
        ],
        "weight": 7
      },
      {
        "label": "Michael Olise",
        "aliases": [
          "michael olise",
          "olise"
        ],
        "weight": 9
      },
      {
        "label": "Marc Guehi",
        "aliases": [
          "marc guehi",
          "guehi",
          "guéhi"
        ],
        "weight": 10
      },
      {
        "label": "Joachim Andersen",
        "aliases": [
          "joachim andersen",
          "andersen"
        ],
        "weight": 12
      },
      {
        "label": "Jordan Ayew",
        "aliases": [
          "jordan ayew",
          "ayew"
        ],
        "weight": 12
      },
      {
        "label": "Jeffrey Schlupp",
        "aliases": [
          "jeffrey schlupp",
          "schlupp"
        ],
        "weight": 14
      },
      {
        "label": "Luka Milivojevic",
        "aliases": [
          "luka milivojevic",
          "milivojevic"
        ],
        "weight": 14
      },
      {
        "label": "Andros Townsend",
        "aliases": [
          "andros townsend",
          "townsend"
        ],
        "weight": 14
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "patrick vieira",
          "vieira"
        ],
        "weight": 14
      },
      {
        "label": "Clinton Morrison",
        "aliases": [
          "clinton morrison",
          "morrison"
        ],
        "weight": 26
      },
      {
        "label": "Andrew Johnson",
        "aliases": [
          "andrew johnson",
          "johnson"
        ],
        "weight": 27
      },
      {
        "label": "Mark Bright",
        "aliases": [
          "mark bright",
          "bright"
        ],
        "weight": 34
      },
      {
        "label": "Ian Wright",
        "aliases": [
          "ian wright",
          "wright"
        ],
        "weight": 9
      },
      {
        "label": "Chris Armstrong",
        "aliases": [
          "chris armstrong",
          "armstrong"
        ],
        "weight": 36
      },
      {
        "label": "John Salako",
        "aliases": [
          "john salako",
          "salako"
        ],
        "weight": 33
      },
      {
        "label": "Dougie Freedman",
        "aliases": [
          "dougie freedman",
          "freedman"
        ],
        "weight": 35
      },
      {
        "label": "Nathaniel Clyne",
        "aliases": [
          "nathaniel clyne",
          "clyne"
        ],
        "weight": 14
      },
      {
        "label": "Joel Ward",
        "aliases": [
          "joel ward",
          "ward"
        ],
        "weight": 14
      },
      {
        "label": "Vicente Guaita",
        "aliases": [
          "vicente guaita",
          "guaita"
        ],
        "weight": 14
      },
      {
        "label": "Wayne Hennessey",
        "aliases": [
          "wayne hennessey",
          "hennessey"
        ],
        "weight": 31
      },
      {
        "label": "Cheick Doucoure",
        "aliases": [
          "cheick doucoure",
          "doucoure"
        ],
        "weight": 12
      },
      {
        "label": "Jean-Philippe Mateta",
        "aliases": [
          "jean-philippe mateta",
          "mateta",
          "jean philippe mateta",
          "jeanphilippe mateta",
          "philippe mateta",
          "jean mateta"
        ],
        "weight": 9
      },
      {
        "label": "Jefferson Lerma",
        "aliases": [
          "jefferson lerma",
          "lerma"
        ],
        "weight": 12
      },
      {
        "label": "Tyrick Mitchell",
        "aliases": [
          "tyrick mitchell",
          "mitchell"
        ],
        "weight": 12
      },
      {
        "label": "Daniel Munoz",
        "aliases": [
          "daniel munoz",
          "munoz",
          "muñoz"
        ],
        "weight": 11
      },
      {
        "label": "Adam Wharton",
        "aliases": [
          "adam wharton",
          "wharton"
        ],
        "weight": 11
      },
      {
        "label": "Dean Henderson",
        "aliases": [
          "dean henderson",
          "henderson"
        ],
        "weight": 11
      },
      {
        "label": "Odsonne Edouard",
        "aliases": [
          "odsonne edouard",
          "edouard"
        ],
        "weight": 12
      },
      {
        "label": "Gary Cahill",
        "aliases": [
          "gary cahill",
          "cahill"
        ],
        "weight": 14
      },
      {
        "label": "Dwight Gayle",
        "aliases": [
          "dwight gayle",
          "gayle"
        ],
        "weight": 14
      },
      {
        "label": "Glenn Murray",
        "aliases": [
          "glenn murray",
          "murray"
        ],
        "weight": 14
      },
      {
        "label": "James Tomkins",
        "aliases": [
          "james tomkins",
          "tomkins"
        ],
        "weight": 16
      },
      {
        "label": "Aaron Wan-Bissaka",
        "aliases": [
          "aaron wan-bissaka",
          "wan bissaka",
          "awb",
          "aaron wan bissaka",
          "aaron wanbissaka",
          "bissaka",
          "aaron bissaka",
          "wanbissaka"
        ],
        "weight": 12
      },
      {
        "label": "Maxence Lacroix",
        "aliases": [
          "maxence lacroix",
          "lacroix"
        ],
        "weight": 14
      },
      {
        "label": "Ismaila Sarr",
        "aliases": [
          "ismaila sarr",
          "sarr"
        ],
        "weight": 12
      },
      {
        "label": "Eddie Nketiah",
        "aliases": [
          "eddie nketiah",
          "nketiah"
        ],
        "weight": 12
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
          "clint dempsey",
          "dempsey"
        ],
        "weight": 11
      },
      {
        "label": "Bobby Zamora",
        "aliases": [
          "bobby zamora",
          "zamora"
        ],
        "weight": 12
      },
      {
        "label": "Danny Murphy",
        "aliases": [
          "danny murphy",
          "murphy"
        ],
        "weight": 12
      },
      {
        "label": "Brede Hangeland",
        "aliases": [
          "brede hangeland",
          "hangeland"
        ],
        "weight": 14
      },
      {
        "label": "Mark Schwarzer",
        "aliases": [
          "mark schwarzer",
          "schwarzer"
        ],
        "weight": 14
      },
      {
        "label": "Louis Saha",
        "aliases": [
          "louis saha",
          "saha"
        ],
        "weight": 11
      },
      {
        "label": "Aleksandar Mitrovic",
        "aliases": [
          "aleksandar mitrovic",
          "mitrovic",
          "mitrović"
        ],
        "weight": 8
      },
      {
        "label": "Tom Cairney",
        "aliases": [
          "tom cairney",
          "cairney"
        ],
        "weight": 12
      },
      {
        "label": "Harry Wilson",
        "aliases": [
          "harry wilson",
          "wilson"
        ],
        "weight": 11
      },
      {
        "label": "Andreas Pereira",
        "aliases": [
          "andreas pereira",
          "pereira"
        ],
        "weight": 11
      },
      {
        "label": "Tim Ream",
        "aliases": [
          "tim ream",
          "ream"
        ],
        "weight": 20
      },
      {
        "label": "Antonee Robinson",
        "aliases": [
          "antonee robinson",
          "robinson"
        ],
        "weight": 10
      },
      {
        "label": "Joao Palhinha",
        "aliases": [
          "joao palhinha",
          "palhinha"
        ],
        "weight": 9
      },
      {
        "label": "Bernd Leno",
        "aliases": [
          "bernd leno",
          "leno"
        ],
        "weight": 9
      },
      {
        "label": "Raul Jimenez",
        "aliases": [
          "raul jimenez",
          "jimenez",
          "jiménez"
        ],
        "weight": 10
      },
      {
        "label": "Willian",
        "aliases": [
          "willian"
        ],
        "weight": 12
      },
      {
        "label": "Steve Finnan",
        "aliases": [
          "steve finnan",
          "finnan"
        ],
        "weight": 28
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "edwin van der sar",
          "van der sar",
          "sar",
          "der sar",
          "edwin sar",
          "van sar"
        ],
        "weight": 9
      },
      {
        "label": "Luis Boa Morte",
        "aliases": [
          "luis boa morte",
          "boa morte",
          "morte",
          "luis morte"
        ],
        "weight": 14
      },
      {
        "label": "Brian McBride",
        "aliases": [
          "brian mcbride",
          "mcbride"
        ],
        "weight": 14
      },
      {
        "label": "Papa Bouba Diop",
        "aliases": [
          "papa bouba diop",
          "diop",
          "bouba diop",
          "papa diop"
        ],
        "weight": 14
      },
      {
        "label": "Steed Malbranque",
        "aliases": [
          "steed malbranque",
          "malbranque"
        ],
        "weight": 14
      },
      {
        "label": "Chris Baird",
        "aliases": [
          "chris baird",
          "baird"
        ],
        "weight": 34
      },
      {
        "label": "Zoltan Gera",
        "aliases": [
          "zoltan gera",
          "gera"
        ],
        "weight": 31
      },
      {
        "label": "Scott Parker",
        "aliases": [
          "scott parker",
          "parker"
        ],
        "weight": 14
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "dimitar berbatov",
          "berbatov"
        ],
        "weight": 10
      },
      {
        "label": "Bryan Ruiz",
        "aliases": [
          "bryan ruiz",
          "ruiz"
        ],
        "weight": 32
      },
      {
        "label": "Alex Iwobi",
        "aliases": [
          "alex iwobi",
          "iwobi"
        ],
        "weight": 10
      },
      {
        "label": "Calvin Bassey",
        "aliases": [
          "calvin bassey",
          "bassey"
        ],
        "weight": 13
      },
      {
        "label": "Kenny Tete",
        "aliases": [
          "kenny tete",
          "tete"
        ],
        "weight": 14
      },
      {
        "label": "Emile Smith Rowe",
        "aliases": [
          "emile smith rowe",
          "smith rowe",
          "esr",
          "rowe",
          "emile rowe"
        ],
        "weight": 10
      },
      {
        "label": "Steve Marlet",
        "aliases": [
          "steve marlet",
          "marlet"
        ],
        "weight": 18
      },
      {
        "label": "Andrew Johnson",
        "aliases": [
          "andrew johnson",
          "johnson"
        ],
        "weight": 16
      },
      {
        "label": "Chris Smalling",
        "aliases": [
          "chris smalling",
          "smalling"
        ],
        "weight": 14
      },
      {
        "label": "Timothy Castagne",
        "aliases": [
          "timothy castagne",
          "castagne"
        ],
        "weight": 14
      },
      {
        "label": "Sasa Lukic",
        "aliases": [
          "sasa lukic",
          "lukic"
        ],
        "weight": 14
      },
      {
        "label": "Rodrigo Muniz",
        "aliases": [
          "rodrigo muniz",
          "muniz"
        ],
        "weight": 12
      },
      {
        "label": "Adama Traore",
        "aliases": [
          "adama traore",
          "adama",
          "traore"
        ],
        "weight": 12
      },
      {
        "label": "Issa Diop",
        "aliases": [
          "issa diop",
          "diop"
        ],
        "weight": 14
      },
      {
        "label": "Harrison Reed",
        "aliases": [
          "harrison reed",
          "reed"
        ],
        "weight": 14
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
          "lewis dunk",
          "dunk"
        ],
        "weight": 9
      },
      {
        "label": "Pascal Gross",
        "aliases": [
          "pascal gross",
          "gross",
          "groß",
          "pascal groß",
          "gro",
          "pascal gro"
        ],
        "weight": 10
      },
      {
        "label": "Solly March",
        "aliases": [
          "solly march",
          "march"
        ],
        "weight": 13
      },
      {
        "label": "Neal Maupay",
        "aliases": [
          "neal maupay",
          "maupay"
        ],
        "weight": 14
      },
      {
        "label": "Leandro Trossard",
        "aliases": [
          "leandro trossard",
          "trossard"
        ],
        "weight": 10
      },
      {
        "label": "Yves Bissouma",
        "aliases": [
          "yves bissouma",
          "bissouma"
        ],
        "weight": 11
      },
      {
        "label": "Moises Caicedo",
        "aliases": [
          "moises caicedo",
          "caicedo",
          "moisés caicedo"
        ],
        "weight": 9
      },
      {
        "label": "Alexis Mac Allister",
        "aliases": [
          "alexis mac allister",
          "mac allister",
          "allister",
          "macallister",
          "alexis allister"
        ],
        "weight": 8
      },
      {
        "label": "Kaoru Mitoma",
        "aliases": [
          "kaoru mitoma",
          "mitoma"
        ],
        "weight": 8
      },
      {
        "label": "Evan Ferguson",
        "aliases": [
          "evan ferguson",
          "ferguson"
        ],
        "weight": 11
      },
      {
        "label": "Danny Welbeck",
        "aliases": [
          "danny welbeck",
          "welbeck"
        ],
        "weight": 11
      },
      {
        "label": "Adam Webster",
        "aliases": [
          "adam webster",
          "webster"
        ],
        "weight": 14
      },
      {
        "label": "Robert Sanchez",
        "aliases": [
          "robert sanchez",
          "sanchez",
          "robert sánchez"
        ],
        "weight": 13
      },
      {
        "label": "Joao Pedro",
        "aliases": [
          "joao pedro",
          "pedro",
          "joão pedro"
        ],
        "weight": 9
      },
      {
        "label": "Pervis Estupinan",
        "aliases": [
          "pervis estupinan",
          "estupinan",
          "estupiñán"
        ],
        "weight": 12
      },
      {
        "label": "Adam Lallana",
        "aliases": [
          "adam lallana",
          "lallana"
        ],
        "weight": 13
      },
      {
        "label": "Glenn Murray",
        "aliases": [
          "glenn murray",
          "murray"
        ],
        "weight": 14
      },
      {
        "label": "Shane Duffy",
        "aliases": [
          "shane duffy",
          "duffy"
        ],
        "weight": 16
      },
      {
        "label": "Dale Stephens",
        "aliases": [
          "dale stephens",
          "stephens"
        ],
        "weight": 20
      },
      {
        "label": "Bruno Saltor",
        "aliases": [
          "bruno saltor",
          "bruno",
          "saltor"
        ],
        "weight": 18
      },
      {
        "label": "Jose Izquierdo",
        "aliases": [
          "jose izquierdo",
          "izquierdo"
        ],
        "weight": 20
      },
      {
        "label": "Alireza Jahanbakhsh",
        "aliases": [
          "alireza jahanbakhsh",
          "jahanbakhsh"
        ],
        "weight": 34
      },
      {
        "label": "Florin Andone",
        "aliases": [
          "florin andone",
          "andone"
        ],
        "weight": 36
      },
      {
        "label": "Anthony Knockaert",
        "aliases": [
          "anthony knockaert",
          "knockaert"
        ],
        "weight": 18
      },
      {
        "label": "Mathew Ryan",
        "aliases": [
          "mathew ryan",
          "ryan"
        ],
        "weight": 16
      },
      {
        "label": "Bart Verbruggen",
        "aliases": [
          "bart verbruggen",
          "verbruggen"
        ],
        "weight": 12
      },
      {
        "label": "Simon Adingra",
        "aliases": [
          "simon adingra",
          "adingra"
        ],
        "weight": 14
      },
      {
        "label": "Carlos Baleba",
        "aliases": [
          "carlos baleba",
          "baleba"
        ],
        "weight": 12
      },
      {
        "label": "Georginio Rutter",
        "aliases": [
          "georginio rutter",
          "rutter"
        ],
        "weight": 12
      },
      {
        "label": "Yankuba Minteh",
        "aliases": [
          "yankuba minteh",
          "minteh"
        ],
        "weight": 13
      },
      {
        "label": "Valentin Barco",
        "aliases": [
          "valentin barco",
          "barco",
          "valentín barco"
        ],
        "weight": 9
      },
      {
        "label": "Facundo Buonanotte",
        "aliases": [
          "facundo buonanotte",
          "buonanotte"
        ],
        "weight": 14
      },
      {
        "label": "Tariq Lamptey",
        "aliases": [
          "tariq lamptey",
          "lamptey"
        ],
        "weight": 14
      },
      {
        "label": "Jakub Moder",
        "aliases": [
          "jakub moder",
          "moder"
        ],
        "weight": 16
      },
      {
        "label": "Billy Gilmour",
        "aliases": [
          "billy gilmour",
          "gilmour"
        ],
        "weight": 14
      },
      {
        "label": "Jason Steele",
        "aliases": [
          "jason steele",
          "steele"
        ],
        "weight": 18
      },
      {
        "label": "Joel Veltman",
        "aliases": [
          "joel veltman",
          "veltman"
        ],
        "weight": 16
      },
      {
        "label": "Jan Paul van Hecke",
        "aliases": [
          "jan paul van hecke",
          "van hecke",
          "hecke",
          "jan hecke"
        ],
        "weight": 16
      },
      {
        "label": "Igor Julio",
        "aliases": [
          "igor julio",
          "igor",
          "julio"
        ],
        "weight": 18
      },
      {
        "label": "Mahmoud Dahoud",
        "aliases": [
          "mahmoud dahoud",
          "dahoud"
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
        "weight": 14
      },
      {
        "label": "Mats Wieffer",
        "aliases": [
          "mats wieffer",
          "wieffer"
        ],
        "weight": 16
      },
      {
        "label": "Brajan Gruda",
        "aliases": [
          "brajan gruda",
          "gruda"
        ],
        "weight": 18
      },
      {
        "label": "Diego Gomez",
        "aliases": [
          "diego gomez",
          "gomez"
        ],
        "weight": 18
      },
      {
        "label": "Ferdi Kadioglu",
        "aliases": [
          "ferdi kadioglu",
          "kadioglu",
          "kadıoğlu",
          "kad oglu",
          "oglu"
        ],
        "weight": 16
      },
      {
        "label": "Matt O'Riley",
        "aliases": [
          "matt o'riley",
          "o'riley",
          "oriley",
          "o riley",
          "matt oriley",
          "matt o riley",
          "riley",
          "matt riley"
        ],
        "weight": 15
      },
      {
        "label": "Stefanos Tzimas",
        "aliases": [
          "stefanos tzimas",
          "tzimas"
        ],
        "weight": 18
      },
      {
        "label": "Charalampos Kostoulas",
        "aliases": [
          "charalampos kostoulas",
          "kostoulas"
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
          "raul jimenez",
          "jimenez",
          "jiménez"
        ],
        "weight": 9
      },
      {
        "label": "Adama Traore",
        "aliases": [
          "adama traore",
          "adama",
          "traore"
        ],
        "weight": 9
      },
      {
        "label": "Ruben Neves",
        "aliases": [
          "ruben neves",
          "neves"
        ],
        "weight": 9
      },
      {
        "label": "Joao Moutinho",
        "aliases": [
          "joao moutinho",
          "moutinho"
        ],
        "weight": 11
      },
      {
        "label": "Rui Patricio",
        "aliases": [
          "rui patricio",
          "patricio"
        ],
        "weight": 12
      },
      {
        "label": "Diogo Jota",
        "aliases": [
          "diogo jota",
          "jota"
        ],
        "weight": 9
      },
      {
        "label": "Pedro Neto",
        "aliases": [
          "pedro neto",
          "neto"
        ],
        "weight": 9
      },
      {
        "label": "Matheus Cunha",
        "aliases": [
          "matheus cunha",
          "cunha"
        ],
        "weight": 8
      },
      {
        "label": "Max Kilman",
        "aliases": [
          "max kilman",
          "kilman"
        ],
        "weight": 14
      },
      {
        "label": "Conor Coady",
        "aliases": [
          "conor coady",
          "coady"
        ],
        "weight": 12
      },
      {
        "label": "Willy Boly",
        "aliases": [
          "willy boly",
          "boly"
        ],
        "weight": 14
      },
      {
        "label": "Romain Saiss",
        "aliases": [
          "romain saiss",
          "saiss"
        ],
        "weight": 14
      },
      {
        "label": "Leander Dendoncker",
        "aliases": [
          "leander dendoncker",
          "dendoncker"
        ],
        "weight": 14
      },
      {
        "label": "Daniel Podence",
        "aliases": [
          "daniel podence",
          "podence"
        ],
        "weight": 13
      },
      {
        "label": "Hwang Hee-chan",
        "aliases": [
          "hwang hee-chan",
          "hwang",
          "hee-chan",
          "hee chan",
          "hwang hee chan",
          "hwang heechan",
          "heechan",
          "chan",
          "hwang chan"
        ],
        "weight": 10
      },
      {
        "label": "Nelson Semedo",
        "aliases": [
          "nelson semedo",
          "semedo"
        ],
        "weight": 12
      },
      {
        "label": "Jose Sa",
        "aliases": [
          "jose sa",
          "josé sá"
        ],
        "weight": 11
      },
      {
        "label": "Steve Bull",
        "aliases": [
          "steve bull",
          "bull"
        ],
        "weight": 12
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "robbie keane",
          "keane"
        ],
        "weight": 27
      },
      {
        "label": "Jermaine Pennant",
        "aliases": [
          "jermaine pennant",
          "pennant"
        ],
        "weight": 18
      },
      {
        "label": "Sylvan Ebanks-Blake",
        "aliases": [
          "sylvan ebanks-blake",
          "ebanks blake",
          "ebanks-blake",
          "sylvan ebanks blake",
          "sylvan ebanksblake",
          "ebanksblake",
          "blake",
          "sylvan blake"
        ],
        "weight": 18
      },
      {
        "label": "Kevin Doyle",
        "aliases": [
          "kevin doyle",
          "doyle"
        ],
        "weight": 16
      },
      {
        "label": "Matt Jarvis",
        "aliases": [
          "matt jarvis",
          "jarvis"
        ],
        "weight": 33
      },
      {
        "label": "Karl Henry",
        "aliases": [
          "karl henry",
          "henry"
        ],
        "weight": 34
      },
      {
        "label": "Nuno Espirito Santo",
        "aliases": [
          "nuno espirito santo",
          "nuno",
          "santo",
          "espirito santo",
          "nuno santo"
        ],
        "weight": 36
      },
      {
        "label": "Paul Ince",
        "aliases": [
          "paul ince",
          "ince"
        ],
        "weight": 31
      },
      {
        "label": "Denis Irwin",
        "aliases": [
          "denis irwin",
          "irwin"
        ],
        "weight": 28
      },
      {
        "label": "Mario Lemina",
        "aliases": [
          "mario lemina",
          "lemina"
        ],
        "weight": 13
      },
      {
        "label": "Joao Gomes",
        "aliases": [
          "joao gomes",
          "gomes"
        ],
        "weight": 12
      },
      {
        "label": "Rayan Ait-Nouri",
        "aliases": [
          "rayan ait-nouri",
          "ait nouri",
          "rayan ait nouri",
          "rayan aitnouri",
          "ait-nouri",
          "aitnouri",
          "nouri",
          "rayan nouri"
        ],
        "weight": 10
      },
      {
        "label": "Jorgen Strand Larsen",
        "aliases": [
          "jorgen strand larsen",
          "strand larsen",
          "larsen",
          "jorgen larsen"
        ],
        "weight": 10
      },
      {
        "label": "Pablo Sarabia",
        "aliases": [
          "pablo sarabia",
          "sarabia"
        ],
        "weight": 14
      },
      {
        "label": "Tommy Doyle",
        "aliases": [
          "tommy doyle",
          "doyle"
        ],
        "weight": 16
      },
      {
        "label": "Goncalo Guedes",
        "aliases": [
          "goncalo guedes",
          "guedes"
        ],
        "weight": 14
      },
      {
        "label": "Matheus Nunes",
        "aliases": [
          "matheus nunes",
          "nunes"
        ],
        "weight": 12
      },
      {
        "label": "Matt Doherty",
        "aliases": [
          "matt doherty",
          "doherty"
        ],
        "weight": 14
      },
      {
        "label": "Jean-Ricner Bellegarde",
        "aliases": [
          "jean-ricner bellegarde",
          "bellegarde",
          "jean ricner bellegarde",
          "jeanricner bellegarde",
          "ricner bellegarde",
          "jean bellegarde"
        ],
        "weight": 14
      },
      {
        "label": "Sasa Kalajdzic",
        "aliases": [
          "sasa kalajdzic",
          "kalajdzic"
        ],
        "weight": 16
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
          "billy bremner",
          "bremner"
        ],
        "weight": 12
      },
      {
        "label": "Johnny Giles",
        "aliases": [
          "johnny giles",
          "giles"
        ],
        "weight": 26
      },
      {
        "label": "Peter Lorimer",
        "aliases": [
          "peter lorimer",
          "lorimer"
        ],
        "weight": 24
      },
      {
        "label": "Lucas Radebe",
        "aliases": [
          "lucas radebe",
          "radebe"
        ],
        "weight": 14
      },
      {
        "label": "Harry Kewell",
        "aliases": [
          "harry kewell",
          "kewell"
        ],
        "weight": 11
      },
      {
        "label": "Mark Viduka",
        "aliases": [
          "mark viduka",
          "viduka"
        ],
        "weight": 10
      },
      {
        "label": "Alan Smith",
        "aliases": [
          "alan smith",
          "smith"
        ],
        "weight": 12
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "rio ferdinand",
          "ferdinand"
        ],
        "weight": 9
      },
      {
        "label": "Jonathan Woodgate",
        "aliases": [
          "jonathan woodgate",
          "woodgate"
        ],
        "weight": 25
      },
      {
        "label": "Patrick Bamford",
        "aliases": [
          "patrick bamford",
          "bamford"
        ],
        "weight": 10
      },
      {
        "label": "Kalvin Phillips",
        "aliases": [
          "kalvin phillips",
          "phillips"
        ],
        "weight": 9
      },
      {
        "label": "Raphinha",
        "aliases": [
          "raphinha"
        ],
        "weight": 8
      },
      {
        "label": "Jack Harrison",
        "aliases": [
          "jack harrison",
          "harrison"
        ],
        "weight": 11
      },
      {
        "label": "Luke Ayling",
        "aliases": [
          "luke ayling",
          "ayling"
        ],
        "weight": 16
      },
      {
        "label": "Liam Cooper",
        "aliases": [
          "liam cooper",
          "cooper"
        ],
        "weight": 14
      },
      {
        "label": "Illan Meslier",
        "aliases": [
          "illan meslier",
          "meslier"
        ],
        "weight": 12
      },
      {
        "label": "Crysencio Summerville",
        "aliases": [
          "crysencio summerville",
          "summerville"
        ],
        "weight": 10
      },
      {
        "label": "Georginio Rutter",
        "aliases": [
          "georginio rutter",
          "rutter"
        ],
        "weight": 11
      },
      {
        "label": "Wilfried Gnonto",
        "aliases": [
          "wilfried gnonto",
          "gnonto"
        ],
        "weight": 11
      },
      {
        "label": "Jermaine Beckford",
        "aliases": [
          "jermaine beckford",
          "beckford"
        ],
        "weight": 16
      },
      {
        "label": "Luciano Becchio",
        "aliases": [
          "luciano becchio",
          "becchio"
        ],
        "weight": 16
      },
      {
        "label": "Robert Snodgrass",
        "aliases": [
          "robert snodgrass",
          "snodgrass"
        ],
        "weight": 16
      },
      {
        "label": "Jonny Howson",
        "aliases": [
          "jonny howson",
          "howson"
        ],
        "weight": 33
      },
      {
        "label": "Max Gradel",
        "aliases": [
          "max gradel",
          "gradel"
        ],
        "weight": 34
      },
      {
        "label": "Gary McAllister",
        "aliases": [
          "gary mcallister",
          "mcallister"
        ],
        "weight": 18
      },
      {
        "label": "Tony Yeboah",
        "aliases": [
          "tony yeboah",
          "yeboah"
        ],
        "weight": 14
      },
      {
        "label": "Lee Bowyer",
        "aliases": [
          "lee bowyer",
          "bowyer"
        ],
        "weight": 14
      },
      {
        "label": "Ethan Ampadu",
        "aliases": [
          "ethan ampadu",
          "ampadu"
        ],
        "weight": 12
      },
      {
        "label": "Junior Firpo",
        "aliases": [
          "junior firpo",
          "firpo"
        ],
        "weight": 16
      },
      {
        "label": "Pascal Struijk",
        "aliases": [
          "pascal struijk",
          "struijk"
        ],
        "weight": 14
      },
      {
        "label": "Brenden Aaronson",
        "aliases": [
          "brenden aaronson",
          "aaronson"
        ],
        "weight": 14
      },
      {
        "label": "Joel Piroe",
        "aliases": [
          "joel piroe",
          "piroe",
          "piroé",
          "piroе",
          "piro"
        ],
        "weight": 11
      },
      {
        "label": "Manor Solomon",
        "aliases": [
          "manor solomon",
          "solomon"
        ],
        "weight": 13
      },
      {
        "label": "Nigel Martyn",
        "aliases": [
          "nigel martyn",
          "martyn"
        ],
        "weight": 14
      },
      {
        "label": "Olivier Dacourt",
        "aliases": [
          "olivier dacourt",
          "dacourt"
        ],
        "weight": 16
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "robbie fowler",
          "fowler"
        ],
        "weight": 14
      },
      {
        "label": "Pablo Hernandez",
        "aliases": [
          "pablo hernandez",
          "hernandez"
        ],
        "weight": 14
      },
      {
        "label": "Mateusz Klich",
        "aliases": [
          "mateusz klich",
          "klich"
        ],
        "weight": 14
      },
      {
        "label": "Stuart Dallas",
        "aliases": [
          "stuart dallas",
          "dallas"
        ],
        "weight": 14
      },
      {
        "label": "Tyler Adams",
        "aliases": [
          "tyler adams",
          "adams"
        ],
        "weight": 14
      },
      {
        "label": "Luis Sinisterra",
        "aliases": [
          "luis sinisterra",
          "sinisterra"
        ],
        "weight": 14
      },
      {
        "label": "Rodrigo",
        "aliases": [
          "rodrigo",
          "rodrigo moreno",
          "moreno"
        ],
        "weight": 12
      },
      {
        "label": "Diego Llorente",
        "aliases": [
          "diego llorente",
          "llorente"
        ],
        "weight": 16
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
          "stuart pearce",
          "pearce",
          "psycho"
        ],
        "weight": 11
      },
      {
        "label": "Trevor Francis",
        "aliases": [
          "trevor francis",
          "francis"
        ],
        "weight": 12
      },
      {
        "label": "John Robertson",
        "aliases": [
          "john robertson",
          "robertson"
        ],
        "weight": 14
      },
      {
        "label": "Peter Shilton",
        "aliases": [
          "peter shilton",
          "shilton"
        ],
        "weight": 11
      },
      {
        "label": "Des Walker",
        "aliases": [
          "des walker",
          "walker"
        ],
        "weight": 14
      },
      {
        "label": "Stan Collymore",
        "aliases": [
          "stan collymore",
          "collymore"
        ],
        "weight": 12
      },
      {
        "label": "Steve Stone",
        "aliases": [
          "steve stone",
          "stone"
        ],
        "weight": 30
      },
      {
        "label": "Pierre van Hooijdonk",
        "aliases": [
          "pierre van hooijdonk",
          "van hooijdonk",
          "hooijdonk",
          "pierre hooijdonk"
        ],
        "weight": 26
      },
      {
        "label": "Andy Reid",
        "aliases": [
          "andy reid",
          "reid"
        ],
        "weight": 18
      },
      {
        "label": "Brennan Johnson",
        "aliases": [
          "brennan johnson",
          "johnson"
        ],
        "weight": 10
      },
      {
        "label": "Morgan Gibbs-White",
        "aliases": [
          "morgan gibbs-white",
          "gibbs white",
          "gibbs-white",
          "morgan gibbs white",
          "morgan gibbswhite",
          "gibbswhite",
          "white",
          "morgan white",
          "mgw"
        ],
        "weight": 8
      },
      {
        "label": "Taiwo Awoniyi",
        "aliases": [
          "taiwo awoniyi",
          "awoniyi"
        ],
        "weight": 11
      },
      {
        "label": "Chris Wood",
        "aliases": [
          "chris wood",
          "wood"
        ],
        "weight": 9
      },
      {
        "label": "Murillo",
        "aliases": [
          "murillo"
        ],
        "weight": 11
      },
      {
        "label": "Neco Williams",
        "aliases": [
          "neco williams",
          "williams"
        ],
        "weight": 12
      },
      {
        "label": "Orel Mangala",
        "aliases": [
          "orel mangala",
          "mangala"
        ],
        "weight": 14
      },
      {
        "label": "Renan Lodi",
        "aliases": [
          "renan lodi",
          "lodi"
        ],
        "weight": 29
      },
      {
        "label": "Willy Boly",
        "aliases": [
          "willy boly",
          "boly"
        ],
        "weight": 14
      },
      {
        "label": "Joe Worrall",
        "aliases": [
          "joe worrall",
          "worrall"
        ],
        "weight": 16
      },
      {
        "label": "Ryan Yates",
        "aliases": [
          "ryan yates",
          "yates"
        ],
        "weight": 14
      },
      {
        "label": "Callum Hudson-Odoi",
        "aliases": [
          "callum hudson-odoi",
          "hudson odoi",
          "hudson-odoi",
          "callum hudson odoi",
          "callum hudsonodoi",
          "hudsonodoi",
          "odoi",
          "callum odoi"
        ],
        "weight": 11
      },
      {
        "label": "Ibrahim Sangare",
        "aliases": [
          "ibrahim sangare",
          "sangare",
          "sangaré"
        ],
        "weight": 13
      },
      {
        "label": "Anthony Elanga",
        "aliases": [
          "anthony elanga",
          "elanga"
        ],
        "weight": 10
      },
      {
        "label": "Danilo",
        "aliases": [
          "danilo"
        ],
        "weight": 14
      },
      {
        "label": "Nigel Clough",
        "aliases": [
          "nigel clough",
          "clough"
        ],
        "weight": 16
      },
      {
        "label": "Bryan Roy",
        "aliases": [
          "bryan roy",
          "roy"
        ],
        "weight": 34
      },
      {
        "label": "Lars Bohinen",
        "aliases": [
          "lars bohinen",
          "bohinen"
        ],
        "weight": 36
      },
      {
        "label": "Matz Sels",
        "aliases": [
          "matz sels",
          "sels"
        ],
        "weight": 12
      },
      {
        "label": "Nikola Milenkovic",
        "aliases": [
          "nikola milenkovic",
          "milenkovic"
        ],
        "weight": 12
      },
      {
        "label": "Elliot Anderson",
        "aliases": [
          "elliot anderson",
          "anderson"
        ],
        "weight": 13
      },
      {
        "label": "Jota Silva",
        "aliases": [
          "jota silva",
          "silva"
        ],
        "weight": 16
      },
      {
        "label": "Serge Aurier",
        "aliases": [
          "serge aurier",
          "aurier"
        ],
        "weight": 14
      },
      {
        "label": "Giovanni Reyna",
        "aliases": [
          "giovanni reyna",
          "reyna"
        ],
        "weight": 16
      },
      {
        "label": "Steve Hodge",
        "aliases": [
          "steve hodge",
          "hodge"
        ],
        "weight": 18
      },
      {
        "label": "Kris Commons",
        "aliases": [
          "kris commons",
          "commons"
        ],
        "weight": 18
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "robbie fowler",
          "fowler"
        ],
        "weight": 14
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "pierre-emerick aubameyang",
          "aubameyang",
          "pierre emerick aubameyang",
          "pierreemerick aubameyang",
          "emerick aubameyang",
          "pierre aubameyang"
        ],
        "weight": 14
      },
      {
        "label": "James Ward-Prowse",
        "aliases": [
          "james ward-prowse",
          "ward prowse",
          "jwp",
          "james ward prowse",
          "james wardprowse",
          "prowse",
          "james prowse",
          "wardprowse"
        ],
        "weight": 14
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
          "cristiano ronaldo",
          "ronaldo",
          "cr7"
        ],
        "weight": 7
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zinedine zidane",
          "zidane"
        ],
        "weight": 8
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo",
          "ronaldo nazario",
          "nazario"
        ],
        "weight": 9
      },
      {
        "label": "Raul",
        "aliases": [
          "raul",
          "raul gonzalez",
          "raúl",
          "gonzalez"
        ],
        "weight": 9
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "iker casillas",
          "casillas"
        ],
        "weight": 8
      },
      {
        "label": "Sergio Ramos",
        "aliases": [
          "sergio ramos",
          "ramos"
        ],
        "weight": 8
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "luka modric",
          "modric",
          "modrić"
        ],
        "weight": 8
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "karim benzema",
          "benzema"
        ],
        "weight": 8
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "toni kroos",
          "kroos"
        ],
        "weight": 9
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "gareth bale",
          "bale"
        ],
        "weight": 10
      },
      {
        "label": "Kaká",
        "aliases": [
          "kaká",
          "kaka"
        ],
        "weight": 10
      },
      {
        "label": "David Beckham",
        "aliases": [
          "david beckham",
          "beckham"
        ],
        "weight": 10
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "luis figo",
          "figo"
        ],
        "weight": 10
      },
      {
        "label": "Roberto Carlos",
        "aliases": [
          "roberto carlos",
          "carlos"
        ],
        "weight": 10
      },
      {
        "label": "Fernando Hierro",
        "aliases": [
          "fernando hierro",
          "hierro"
        ],
        "weight": 28
      },
      {
        "label": "Vinicius Junior",
        "aliases": [
          "vinicius junior",
          "vinicius",
          "vini jr",
          "junior",
          "vini",
          "vinicius jr",
          "vinícius"
        ],
        "weight": 7
      },
      {
        "label": "Jude Bellingham",
        "aliases": [
          "jude bellingham",
          "bellingham"
        ],
        "weight": 7
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "thibaut courtois",
          "courtois"
        ],
        "weight": 9
      },
      {
        "label": "Federico Valverde",
        "aliases": [
          "federico valverde",
          "valverde"
        ],
        "weight": 10
      },
      {
        "label": "Rodrygo",
        "aliases": [
          "rodrygo"
        ],
        "weight": 10
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "xabi alonso",
          "alonso"
        ],
        "weight": 10
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "angel di maria",
          "di maria",
          "maria",
          "angel maria"
        ],
        "weight": 11
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "mesut ozil",
          "ozil",
          "özil"
        ],
        "weight": 12
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "michael owen",
          "owen"
        ],
        "weight": 18
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "ruud van nistelrooy",
          "van nistelrooy",
          "nistelrooy",
          "ruud nistelrooy"
        ],
        "weight": 12
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "claude makelele",
          "makelele"
        ],
        "weight": 18
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "kylian mbappe",
          "mbappe",
          "mbappé"
        ],
        "weight": 7
      },
      {
        "label": "Antonio Rudiger",
        "aliases": [
          "antonio rudiger",
          "rudiger",
          "rüdiger"
        ],
        "weight": 11
      },
      {
        "label": "Eduardo Camavinga",
        "aliases": [
          "eduardo camavinga",
          "camavinga"
        ],
        "weight": 11
      },
      {
        "label": "Aurelien Tchouameni",
        "aliases": [
          "aurelien tchouameni",
          "tchouameni",
          "aurélien tchouameni",
          "tchouaméni"
        ],
        "weight": 11
      },
      {
        "label": "Dani Carvajal",
        "aliases": [
          "dani carvajal",
          "carvajal"
        ],
        "weight": 12
      },
      {
        "label": "Ferland Mendy",
        "aliases": [
          "ferland mendy",
          "mendy"
        ],
        "weight": 14
      },
      {
        "label": "Brahim Diaz",
        "aliases": [
          "brahim diaz",
          "brahim",
          "diaz"
        ],
        "weight": 14
      },
      {
        "label": "Arda Guler",
        "aliases": [
          "arda guler",
          "guler",
          "arda güler",
          "güler"
        ],
        "weight": 14
      },
      {
        "label": "Endrick",
        "aliases": [
          "endrick"
        ],
        "weight": 14
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "fabio cannavaro",
          "cannavaro"
        ],
        "weight": 12
      },
      {
        "label": "Pepe",
        "aliases": [
          "pepe"
        ],
        "weight": 12
      },
      {
        "label": "Marcelo",
        "aliases": [
          "marcelo"
        ],
        "weight": 12
      },
      {
        "label": "Casemiro",
        "aliases": [
          "casemiro"
        ],
        "weight": 12
      },
      {
        "label": "Isco",
        "aliases": [
          "isco"
        ],
        "weight": 18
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
          "nacho fernandez",
          "fernandez"
        ],
        "weight": 22
      },
      {
        "label": "David Alaba",
        "aliases": [
          "david alaba",
          "alaba"
        ],
        "weight": 12
      },
      {
        "label": "Raul Asencio",
        "aliases": [
          "raul asencio",
          "asencio"
        ],
        "weight": 18
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "gonzalo higuain",
          "higuain",
          "higuaín"
        ],
        "weight": 12
      },
      {
        "label": "Fernando Redondo",
        "aliases": [
          "fernando redondo",
          "redondo"
        ],
        "weight": 14
      },
      {
        "label": "Hugo Sanchez",
        "aliases": [
          "hugo sanchez",
          "sanchez"
        ],
        "weight": 14
      },
      {
        "label": "Emilio Butragueno",
        "aliases": [
          "emilio butragueno",
          "butragueno",
          "buitre"
        ],
        "weight": 16
      },
      {
        "label": "Alfredo Di Stefano",
        "aliases": [
          "alfredo di stefano",
          "di stefano",
          "stefano",
          "alfredo stefano"
        ],
        "weight": 12
      },
      {
        "label": "Ferenc Puskas",
        "aliases": [
          "ferenc puskas",
          "puskas"
        ],
        "weight": 14
      },
      {
        "label": "Francisco Gento",
        "aliases": [
          "francisco gento",
          "gento"
        ],
        "weight": 16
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
          "lionel messi",
          "messi"
        ],
        "weight": 7
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi",
          "xavi hernandez",
          "hernandez"
        ],
        "weight": 8
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "andres iniesta",
          "iniesta"
        ],
        "weight": 8
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 8
      },
      {
        "label": "Johan Cruyff",
        "aliases": [
          "johan cruyff",
          "cruyff"
        ],
        "weight": 9
      },
      {
        "label": "Carles Puyol",
        "aliases": [
          "carles puyol",
          "puyol"
        ],
        "weight": 10
      },
      {
        "label": "Gerard Pique",
        "aliases": [
          "gerard pique",
          "pique",
          "piqué"
        ],
        "weight": 10
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "sergio busquets",
          "busquets"
        ],
        "weight": 10
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar",
          "neymar jr"
        ],
        "weight": 8
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "luis suarez",
          "suarez",
          "suárez"
        ],
        "weight": 9
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "samuel eto'o",
          "etoo",
          "eto'o",
          "samuel etoo",
          "samuel eto o",
          "eto o",
          "samuel o"
        ],
        "weight": 10
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 12
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "thierry henry",
          "henry"
        ],
        "weight": 10
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan ibrahimovic",
          "ibrahimovic",
          "zlatan",
          "ibra"
        ],
        "weight": 12
      },
      {
        "label": "Pedri",
        "aliases": [
          "pedri"
        ],
        "weight": 8
      },
      {
        "label": "Gavi",
        "aliases": [
          "gavi"
        ],
        "weight": 10
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "robert lewandowski",
          "lewandowski",
          "lewy"
        ],
        "weight": 8
      },
      {
        "label": "Frenkie de Jong",
        "aliases": [
          "frenkie de jong",
          "de jong",
          "jong",
          "frenkie",
          "frenkie jong"
        ],
        "weight": 10
      },
      {
        "label": "Jordi Alba",
        "aliases": [
          "jordi alba",
          "alba"
        ],
        "weight": 12
      },
      {
        "label": "Dani Alves",
        "aliases": [
          "dani alves",
          "alves"
        ],
        "weight": 11
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "victor valdes",
          "valdes",
          "valdés"
        ],
        "weight": 16
      },
      {
        "label": "Marc-Andre ter Stegen",
        "aliases": [
          "marc-andre ter stegen",
          "ter stegen",
          "stegen",
          "terstegen",
          "marc andre ter stegen",
          "marcandre ter stegen",
          "marc-andre stegen",
          "marc andre stegen",
          "marcandre stegen",
          "marc stegen",
          "andre stegen"
        ],
        "weight": 10
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "cesc fabregas",
          "fabregas"
        ],
        "weight": 12
      },
      {
        "label": "Alexis Sanchez",
        "aliases": [
          "alexis sanchez",
          "alexis",
          "sanchez"
        ],
        "weight": 12
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "yaya toure",
          "yaya",
          "toure"
        ],
        "weight": 14
      },
      {
        "label": "Lamine Yamal",
        "aliases": [
          "lamine yamal",
          "yamal"
        ],
        "weight": 7
      },
      {
        "label": "Raphinha",
        "aliases": [
          "raphinha"
        ],
        "weight": 9
      },
      {
        "label": "Ronald Araujo",
        "aliases": [
          "ronald araujo",
          "araujo",
          "araújo"
        ],
        "weight": 11
      },
      {
        "label": "Jules Kounde",
        "aliases": [
          "jules kounde",
          "kounde",
          "koundé"
        ],
        "weight": 11
      },
      {
        "label": "Pau Cubarsi",
        "aliases": [
          "pau cubarsi",
          "cubarsi",
          "cubarsí"
        ],
        "weight": 12
      },
      {
        "label": "Fermin Lopez",
        "aliases": [
          "fermin lopez",
          "fermin",
          "fermín",
          "lopez"
        ],
        "weight": 14
      },
      {
        "label": "Dani Olmo",
        "aliases": [
          "dani olmo",
          "olmo"
        ],
        "weight": 12
      },
      {
        "label": "Ferran Torres",
        "aliases": [
          "ferran torres",
          "ferran",
          "torres"
        ],
        "weight": 12
      },
      {
        "label": "Ivan Rakitic",
        "aliases": [
          "ivan rakitic",
          "rakitic",
          "rakitić"
        ],
        "weight": 16
      },
      {
        "label": "Arturo Vidal",
        "aliases": [
          "arturo vidal",
          "vidal"
        ],
        "weight": 18
      },
      {
        "label": "Philippe Coutinho",
        "aliases": [
          "philippe coutinho",
          "coutinho"
        ],
        "weight": 14
      },
      {
        "label": "Ousmane Dembele",
        "aliases": [
          "ousmane dembele",
          "dembele",
          "dembélé"
        ],
        "weight": 12
      },
      {
        "label": "Ansu Fati",
        "aliases": [
          "ansu fati",
          "ansu",
          "fati"
        ],
        "weight": 14
      },
      {
        "label": "Sergi Roberto",
        "aliases": [
          "sergi roberto",
          "roberto"
        ],
        "weight": 20
      },
      {
        "label": "Romario",
        "aliases": [
          "romario"
        ],
        "weight": 12
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo"
        ],
        "weight": 10
      },
      {
        "label": "Patrick Kluivert",
        "aliases": [
          "patrick kluivert",
          "kluivert"
        ],
        "weight": 14
      },
      {
        "label": "Deco",
        "aliases": [
          "deco"
        ],
        "weight": 14
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "antoine griezmann",
          "griezmann"
        ],
        "weight": 12
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "ilkay gundogan",
          "gundogan"
        ],
        "weight": 14
      },
      {
        "label": "Joao Cancelo",
        "aliases": [
          "joao cancelo",
          "cancelo"
        ],
        "weight": 14
      },
      {
        "label": "Andreas Christensen",
        "aliases": [
          "andreas christensen",
          "christensen"
        ],
        "weight": 14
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
          "thomas muller",
          "muller",
          "müller"
        ],
        "weight": 8
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "robert lewandowski",
          "lewandowski",
          "lewy"
        ],
        "weight": 8
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "manuel neuer",
          "neuer"
        ],
        "weight": 8
      },
      {
        "label": "Arjen Robben",
        "aliases": [
          "arjen robben",
          "robben"
        ],
        "weight": 9
      },
      {
        "label": "Franck Ribery",
        "aliases": [
          "franck ribery",
          "ribery",
          "ribéry"
        ],
        "weight": 9
      },
      {
        "label": "Bastian Schweinsteiger",
        "aliases": [
          "bastian schweinsteiger",
          "schweinsteiger"
        ],
        "weight": 10
      },
      {
        "label": "Philipp Lahm",
        "aliases": [
          "philipp lahm",
          "lahm"
        ],
        "weight": 10
      },
      {
        "label": "Oliver Kahn",
        "aliases": [
          "oliver kahn",
          "kahn"
        ],
        "weight": 10
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "gerd muller",
          "muller",
          "gerd müller"
        ],
        "weight": 10
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "franz beckenbauer",
          "beckenbauer",
          "kaiser"
        ],
        "weight": 10
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "lothar matthaus",
          "matthaus",
          "matthäus"
        ],
        "weight": 12
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "harry kane",
          "kane"
        ],
        "weight": 7
      },
      {
        "label": "Joshua Kimmich",
        "aliases": [
          "joshua kimmich",
          "kimmich"
        ],
        "weight": 9
      },
      {
        "label": "Jamal Musiala",
        "aliases": [
          "jamal musiala",
          "musiala"
        ],
        "weight": 8
      },
      {
        "label": "Alphonso Davies",
        "aliases": [
          "alphonso davies",
          "davies"
        ],
        "weight": 10
      },
      {
        "label": "Kingsley Coman",
        "aliases": [
          "kingsley coman",
          "coman"
        ],
        "weight": 11
      },
      {
        "label": "Serge Gnabry",
        "aliases": [
          "serge gnabry",
          "gnabry"
        ],
        "weight": 11
      },
      {
        "label": "Leroy Sane",
        "aliases": [
          "leroy sane",
          "sane",
          "sané"
        ],
        "weight": 10
      },
      {
        "label": "David Alaba",
        "aliases": [
          "david alaba",
          "alaba"
        ],
        "weight": 12
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "xabi alonso",
          "alonso"
        ],
        "weight": 12
      },
      {
        "label": "Lucio",
        "aliases": [
          "lucio",
          "lúcio"
        ],
        "weight": 22
      },
      {
        "label": "Claudio Pizarro",
        "aliases": [
          "claudio pizarro",
          "pizarro"
        ],
        "weight": 16
      },
      {
        "label": "Mario Gomez",
        "aliases": [
          "mario gomez",
          "gomez"
        ],
        "weight": 14
      },
      {
        "label": "Ivica Olic",
        "aliases": [
          "ivica olic",
          "olic"
        ],
        "weight": 30
      },
      {
        "label": "Hasan Salihamidzic",
        "aliases": [
          "hasan salihamidzic",
          "salihamidzic"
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
          "jae",
          "min jae",
          "minjae",
          "kim jae"
        ],
        "weight": 12
      },
      {
        "label": "Dayot Upamecano",
        "aliases": [
          "dayot upamecano",
          "upamecano"
        ],
        "weight": 12
      },
      {
        "label": "Matthijs de Ligt",
        "aliases": [
          "matthijs de ligt",
          "de ligt",
          "ligt",
          "matthijs ligt"
        ],
        "weight": 13
      },
      {
        "label": "Leon Goretzka",
        "aliases": [
          "leon goretzka",
          "goretzka"
        ],
        "weight": 11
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
          "moting",
          "choupo",
          "maxim choupo-moting",
          "eric choupo-moting",
          "maxim choupo moting",
          "maxim choupomoting",
          "eric choupo moting",
          "eric choupomoting",
          "eric moting",
          "maxim moting"
        ],
        "weight": 16
      },
      {
        "label": "Noussair Mazraoui",
        "aliases": [
          "noussair mazraoui",
          "mazraoui"
        ],
        "weight": 14
      },
      {
        "label": "Konrad Laimer",
        "aliases": [
          "konrad laimer",
          "laimer"
        ],
        "weight": 14
      },
      {
        "label": "Aleksandar Pavlovic",
        "aliases": [
          "aleksandar pavlovic",
          "pavlovic"
        ],
        "weight": 16
      },
      {
        "label": "Michael Olise",
        "aliases": [
          "michael olise",
          "olise"
        ],
        "weight": 10
      },
      {
        "label": "Joao Palhinha",
        "aliases": [
          "joao palhinha",
          "palhinha"
        ],
        "weight": 14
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
        "weight": 18
      },
      {
        "label": "Karl-Heinz Rummenigge",
        "aliases": [
          "karl-heinz rummenigge",
          "rummenigge",
          "karl heinz rummenigge",
          "karlheinz rummenigge",
          "heinz rummenigge",
          "karl rummenigge"
        ],
        "weight": 14
      },
      {
        "label": "Mario Mandzukic",
        "aliases": [
          "mario mandzukic",
          "mandzukic"
        ],
        "weight": 14
      },
      {
        "label": "Luca Toni",
        "aliases": [
          "luca toni",
          "toni"
        ],
        "weight": 16
      },
      {
        "label": "Thiago Alcantara",
        "aliases": [
          "thiago alcantara",
          "thiago",
          "alcantara"
        ],
        "weight": 12
      },
      {
        "label": "Javi Martinez",
        "aliases": [
          "javi martinez",
          "martinez"
        ],
        "weight": 14
      },
      {
        "label": "Mats Hummels",
        "aliases": [
          "mats hummels",
          "hummels"
        ],
        "weight": 12
      },
      {
        "label": "Jerome Boateng",
        "aliases": [
          "jerome boateng",
          "boateng"
        ],
        "weight": 12
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "toni kroos",
          "kroos"
        ],
        "weight": 12
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "sadio mane",
          "mane"
        ],
        "weight": 12
      },
      {
        "label": "Mathys Tel",
        "aliases": [
          "mathys tel",
          "tel"
        ],
        "weight": 16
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
          "alessandro del piero",
          "del piero",
          "piero",
          "pinturicchio",
          "alessandro piero"
        ],
        "weight": 8
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "gianluigi buffon",
          "buffon"
        ],
        "weight": 8
      },
      {
        "label": "Pavel Nedved",
        "aliases": [
          "pavel nedved",
          "nedved",
          "nedvěd"
        ],
        "weight": 11
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zinedine zidane",
          "zidane"
        ],
        "weight": 9
      },
      {
        "label": "Michel Platini",
        "aliases": [
          "michel platini",
          "platini"
        ],
        "weight": 12
      },
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "andrea pirlo",
          "pirlo"
        ],
        "weight": 9
      },
      {
        "label": "Giorgio Chiellini",
        "aliases": [
          "giorgio chiellini",
          "chiellini"
        ],
        "weight": 9
      },
      {
        "label": "Leonardo Bonucci",
        "aliases": [
          "leonardo bonucci",
          "bonucci"
        ],
        "weight": 10
      },
      {
        "label": "Paulo Dybala",
        "aliases": [
          "paulo dybala",
          "dybala",
          "joya"
        ],
        "weight": 9
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "cristiano ronaldo",
          "ronaldo",
          "cr7"
        ],
        "weight": 8
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "carlos tevez",
          "tevez"
        ],
        "weight": 11
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "paul pogba",
          "pogba"
        ],
        "weight": 10
      },
      {
        "label": "Arturo Vidal",
        "aliases": [
          "arturo vidal",
          "vidal"
        ],
        "weight": 12
      },
      {
        "label": "Claudio Marchisio",
        "aliases": [
          "claudio marchisio",
          "marchisio"
        ],
        "weight": 14
      },
      {
        "label": "David Trezeguet",
        "aliases": [
          "david trezeguet",
          "trezeguet"
        ],
        "weight": 11
      },
      {
        "label": "Alessandro Birindelli",
        "aliases": [
          "alessandro birindelli",
          "birindelli"
        ],
        "weight": 22
      },
      {
        "label": "Federico Chiesa",
        "aliases": [
          "federico chiesa",
          "chiesa"
        ],
        "weight": 11
      },
      {
        "label": "Dusan Vlahovic",
        "aliases": [
          "dusan vlahovic",
          "vlahovic",
          "dusan vlahović",
          "vlahović"
        ],
        "weight": 10
      },
      {
        "label": "Weston McKennie",
        "aliases": [
          "weston mckennie",
          "mckennie"
        ],
        "weight": 14
      },
      {
        "label": "Adrien Rabiot",
        "aliases": [
          "adrien rabiot",
          "rabiot"
        ],
        "weight": 12
      },
      {
        "label": "Juan Cuadrado",
        "aliases": [
          "juan cuadrado",
          "cuadrado"
        ],
        "weight": 12
      },
      {
        "label": "Sami Khedira",
        "aliases": [
          "sami khedira",
          "khedira"
        ],
        "weight": 14
      },
      {
        "label": "Lilian Thuram",
        "aliases": [
          "lilian thuram",
          "thuram"
        ],
        "weight": 14
      },
      {
        "label": "Edgar Davids",
        "aliases": [
          "edgar davids",
          "davids"
        ],
        "weight": 14
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "fabio cannavaro",
          "cannavaro"
        ],
        "weight": 10
      },
      {
        "label": "Manuel Locatelli",
        "aliases": [
          "manuel locatelli",
          "locatelli"
        ],
        "weight": 12
      },
      {
        "label": "Bremer",
        "aliases": [
          "bremer",
          "gleison bremer"
        ],
        "weight": 11
      },
      {
        "label": "Wojciech Szczesny",
        "aliases": [
          "wojciech szczesny",
          "szczesny",
          "szczęsny"
        ],
        "weight": 11
      },
      {
        "label": "Arkadiusz Milik",
        "aliases": [
          "arkadiusz milik",
          "milik"
        ],
        "weight": 18
      },
      {
        "label": "Moise Kean",
        "aliases": [
          "moise kean",
          "kean"
        ],
        "weight": 14
      },
      {
        "label": "Douglas Luiz",
        "aliases": [
          "douglas luiz",
          "luiz"
        ],
        "weight": 14
      },
      {
        "label": "Timothy Weah",
        "aliases": [
          "timothy weah",
          "weah"
        ],
        "weight": 16
      },
      {
        "label": "Kenan Yildiz",
        "aliases": [
          "kenan yildiz",
          "yildiz",
          "yıldız",
          "y ld z",
          "ld z",
          "y z"
        ],
        "weight": 13
      },
      {
        "label": "Andrea Cambiaso",
        "aliases": [
          "andrea cambiaso",
          "cambiaso"
        ],
        "weight": 15
      },
      {
        "label": "Federico Gatti",
        "aliases": [
          "federico gatti",
          "gatti"
        ],
        "weight": 16
      },
      {
        "label": "Nicolo Fagioli",
        "aliases": [
          "nicolo fagioli",
          "nicolò fagioli",
          "fagioli"
        ],
        "weight": 16
      },
      {
        "label": "Alessandro Nesta",
        "aliases": [
          "alessandro nesta",
          "nesta"
        ],
        "weight": 12
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "roberto baggio",
          "baggio"
        ],
        "weight": 10
      },
      {
        "label": "Antonio Conte",
        "aliases": [
          "antonio conte",
          "conte"
        ],
        "weight": 14
      },
      {
        "label": "Andrea Barzagli",
        "aliases": [
          "andrea barzagli",
          "barzagli"
        ],
        "weight": 14
      },
      {
        "label": "Gianluca Vialli",
        "aliases": [
          "gianluca vialli",
          "vialli"
        ],
        "weight": 12
      },
      {
        "label": "Roberto Bettega",
        "aliases": [
          "roberto bettega",
          "bettega"
        ],
        "weight": 16
      },
      {
        "label": "Omar Sivori",
        "aliases": [
          "omar sivori",
          "sivori"
        ],
        "weight": 16
      },
      {
        "label": "John Charles",
        "aliases": [
          "john charles",
          "charles"
        ],
        "weight": 16
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "angel di maria",
          "di maria",
          "maria",
          "angel maria"
        ],
        "weight": 12
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "gonzalo higuain",
          "higuain"
        ],
        "weight": 12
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
          "kylian mbappe",
          "mbappe",
          "mbappé"
        ],
        "weight": 7
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar",
          "neymar jr"
        ],
        "weight": 8
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "lionel messi",
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan ibrahimovic",
          "ibrahimovic",
          "zlatan",
          "ibra"
        ],
        "weight": 9
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "thiago silva",
          "silva"
        ],
        "weight": 10
      },
      {
        "label": "Marco Verratti",
        "aliases": [
          "marco verratti",
          "verratti"
        ],
        "weight": 12
      },
      {
        "label": "Edinson Cavani",
        "aliases": [
          "edinson cavani",
          "cavani"
        ],
        "weight": 11
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "angel di maria",
          "di maria",
          "maria",
          "angel maria"
        ],
        "weight": 11
      },
      {
        "label": "Marquinhos",
        "aliases": [
          "marquinhos"
        ],
        "weight": 10
      },
      {
        "label": "Gianluigi Donnarumma",
        "aliases": [
          "gianluigi donnarumma",
          "donnarumma"
        ],
        "weight": 12
      },
      {
        "label": "Achraf Hakimi",
        "aliases": [
          "achraf hakimi",
          "hakimi"
        ],
        "weight": 11
      },
      {
        "label": "Ousmane Dembele",
        "aliases": [
          "ousmane dembele",
          "dembele",
          "dembélé"
        ],
        "weight": 10
      },
      {
        "label": "Vitinha",
        "aliases": [
          "vitinha"
        ],
        "weight": 14
      },
      {
        "label": "Warren Zaire-Emery",
        "aliases": [
          "warren zaire-emery",
          "zaire emery",
          "zaire-emery",
          "warren zaire emery",
          "warren zaireemery",
          "zaireemery",
          "emery",
          "warren emery"
        ],
        "weight": 15
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 12
      },
      {
        "label": "David Beckham",
        "aliases": [
          "david beckham",
          "beckham"
        ],
        "weight": 14
      },
      {
        "label": "George Weah",
        "aliases": [
          "george weah",
          "weah"
        ],
        "weight": 14
      },
      {
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 16
      },
      {
        "label": "Jay-Jay Okocha",
        "aliases": [
          "jay-jay okocha",
          "okocha",
          "jay jay okocha",
          "jayjay okocha",
          "jay okocha"
        ],
        "weight": 16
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
          "laurent blanc",
          "blanc"
        ],
        "weight": 16
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "claude makelele",
          "makelele"
        ],
        "weight": 14
      },
      {
        "label": "Maxwell",
        "aliases": [
          "maxwell"
        ],
        "weight": 18
      },
      {
        "label": "Blaise Matuidi",
        "aliases": [
          "blaise matuidi",
          "matuidi"
        ],
        "weight": 14
      },
      {
        "label": "Lucas Moura",
        "aliases": [
          "lucas moura",
          "lucas",
          "moura"
        ],
        "weight": 14
      },
      {
        "label": "Bradley Barcola",
        "aliases": [
          "bradley barcola",
          "barcola"
        ],
        "weight": 14
      },
      {
        "label": "Desire Doue",
        "aliases": [
          "desire doue",
          "doue",
          "désiré doué",
          "doué"
        ],
        "weight": 15
      },
      {
        "label": "Joao Neves",
        "aliases": [
          "joao neves",
          "neves"
        ],
        "weight": 14
      },
      {
        "label": "Nuno Mendes",
        "aliases": [
          "nuno mendes",
          "mendes"
        ],
        "weight": 13
      },
      {
        "label": "Khvicha Kvaratskhelia",
        "aliases": [
          "khvicha kvaratskhelia",
          "kvaratskhelia",
          "kvara"
        ],
        "weight": 12
      },
      {
        "label": "Presnel Kimpembe",
        "aliases": [
          "presnel kimpembe",
          "kimpembe"
        ],
        "weight": 15
      },
      {
        "label": "Layvin Kurzawa",
        "aliases": [
          "layvin kurzawa",
          "kurzawa"
        ],
        "weight": 20
      },
      {
        "label": "Keylor Navas",
        "aliases": [
          "keylor navas",
          "navas"
        ],
        "weight": 14
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "mauro icardi",
          "icardi"
        ],
        "weight": 16
      },
      {
        "label": "Julian Draxler",
        "aliases": [
          "julian draxler",
          "draxler"
        ],
        "weight": 18
      },
      {
        "label": "Lee Kang-in",
        "aliases": [
          "lee kang-in",
          "kang in",
          "lee kang in",
          "lee kangin",
          "kang-in",
          "kangin",
          "lee in"
        ],
        "weight": 16
      },
      {
        "label": "Fabian Ruiz",
        "aliases": [
          "fabian ruiz",
          "ruiz"
        ],
        "weight": 15
      },
      {
        "label": "Hatem Ben Arfa",
        "aliases": [
          "hatem ben arfa",
          "ben arfa",
          "benarfa",
          "arfa",
          "hatem arfa"
        ],
        "weight": 10
      },
      {
        "label": "Lucas Hernandez",
        "aliases": [
          "lucas hernandez",
          "hernandez"
        ],
        "weight": 15
      },
      {
        "label": "Nordi Mukiele",
        "aliases": [
          "nordi mukiele",
          "mukiele"
        ],
        "weight": 20
      },
      {
        "label": "Renato Sanches",
        "aliases": [
          "renato sanches",
          "sanches"
        ],
        "weight": 18
      },
      {
        "label": "Ander Herrera",
        "aliases": [
          "ander herrera",
          "herrera"
        ],
        "weight": 16
      },
      {
        "label": "Thiago Motta",
        "aliases": [
          "thiago motta",
          "motta"
        ],
        "weight": 16
      },
      {
        "label": "Adrien Rabiot",
        "aliases": [
          "adrien rabiot",
          "rabiot"
        ],
        "weight": 15
      },
      {
        "label": "Javier Pastore",
        "aliases": [
          "javier pastore",
          "pastore"
        ],
        "weight": 14
      },
      {
        "label": "Serge Aurier",
        "aliases": [
          "serge aurier",
          "aurier"
        ],
        "weight": 18
      },
      {
        "label": "Goncalo Ramos",
        "aliases": [
          "goncalo ramos",
          "ramos"
        ],
        "weight": 14
      },
      {
        "label": "Randal Kolo Muani",
        "aliases": [
          "randal kolo muani",
          "kolo muani",
          "muani",
          "randal muani"
        ],
        "weight": 15
      },
      {
        "label": "Manuel Ugarte",
        "aliases": [
          "manuel ugarte",
          "ugarte"
        ],
        "weight": 16
      },
      {
        "label": "Carlos Soler",
        "aliases": [
          "carlos soler",
          "soler"
        ],
        "weight": 18
      },
      {
        "label": "Danilo Pereira",
        "aliases": [
          "danilo pereira",
          "danilo",
          "pereira"
        ],
        "weight": 18
      },
      {
        "label": "Abdou Diallo",
        "aliases": [
          "abdou diallo",
          "diallo"
        ],
        "weight": 20
      },
      {
        "label": "Thilo Kehrer",
        "aliases": [
          "thilo kehrer",
          "kehrer"
        ],
        "weight": 20
      },
      {
        "label": "Idrissa Gueye",
        "aliases": [
          "idrissa gueye",
          "gueye"
        ],
        "weight": 16
      },
      {
        "label": "Leandro Paredes",
        "aliases": [
          "leandro paredes",
          "paredes"
        ],
        "weight": 16
      },
      {
        "label": "Juan Bernat",
        "aliases": [
          "juan bernat",
          "bernat"
        ],
        "weight": 20
      },
      {
        "label": "Thomas Meunier",
        "aliases": [
          "thomas meunier",
          "meunier"
        ],
        "weight": 18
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
          "maxim choupo-moting",
          "eric choupo-moting",
          "maxim choupo moting",
          "maxim choupomoting",
          "eric choupo moting",
          "eric choupomoting",
          "moting",
          "eric moting",
          "maxim moting"
        ],
        "weight": 18
      },
      {
        "label": "Marco Asensio",
        "aliases": [
          "marco asensio",
          "asensio"
        ],
        "weight": 14
      },
      {
        "label": "Pablo Sarabia",
        "aliases": [
          "pablo sarabia",
          "sarabia"
        ],
        "weight": 18
      },
      {
        "label": "Julian Alvarez",
        "aliases": [
          "julian alvarez",
          "alvarez",
          "julián",
          "julian"
        ],
        "weight": 14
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
          "lautaro martinez",
          "lautaro",
          "martinez",
          "el toro",
          "toro"
        ],
        "weight": 8
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "romelu lukaku",
          "lukaku"
        ],
        "weight": 10
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "samuel eto'o",
          "etoo",
          "eto'o",
          "samuel etoo",
          "samuel eto o",
          "eto o",
          "samuel o"
        ],
        "weight": 10
      },
      {
        "label": "Wesley Sneijder",
        "aliases": [
          "wesley sneijder",
          "sneijder"
        ],
        "weight": 10
      },
      {
        "label": "Diego Milito",
        "aliases": [
          "diego milito",
          "milito"
        ],
        "weight": 12
      },
      {
        "label": "Javier Zanetti",
        "aliases": [
          "javier zanetti",
          "zanetti"
        ],
        "weight": 8
      },
      {
        "label": "Giuseppe Meazza",
        "aliases": [
          "giuseppe meazza",
          "meazza"
        ],
        "weight": 14
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo",
          "ronaldo nazario",
          "nazario"
        ],
        "weight": 9
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan ibrahimovic",
          "ibrahimovic",
          "zlatan",
          "ibra"
        ],
        "weight": 9
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "mauro icardi",
          "icardi"
        ],
        "weight": 12
      },
      {
        "label": "Ivan Perisic",
        "aliases": [
          "ivan perisic",
          "perisic"
        ],
        "weight": 15
      },
      {
        "label": "Marcelo Brozovic",
        "aliases": [
          "marcelo brozovic",
          "brozovic"
        ],
        "weight": 14
      },
      {
        "label": "Nicolo Barella",
        "aliases": [
          "nicolo barella",
          "barella",
          "nicolò barella"
        ],
        "weight": 9
      },
      {
        "label": "Hakan Calhanoglu",
        "aliases": [
          "hakan calhanoglu",
          "calhanoglu",
          "çalışhanoglu",
          "cal shanoglu",
          "shanoglu"
        ],
        "weight": 10
      },
      {
        "label": "Marcus Thuram",
        "aliases": [
          "marcus thuram",
          "thuram"
        ],
        "weight": 10
      },
      {
        "label": "Yann Sommer",
        "aliases": [
          "yann sommer",
          "sommer"
        ],
        "weight": 12
      },
      {
        "label": "Francesco Acerbi",
        "aliases": [
          "francesco acerbi",
          "acerbi"
        ],
        "weight": 15
      },
      {
        "label": "Alessandro Bastoni",
        "aliases": [
          "alessandro bastoni",
          "bastoni"
        ],
        "weight": 11
      },
      {
        "label": "Esteban Cambiasso",
        "aliases": [
          "esteban cambiasso",
          "cambiasso"
        ],
        "weight": 14
      },
      {
        "label": "Walter Samuel",
        "aliases": [
          "walter samuel",
          "samuel"
        ],
        "weight": 20
      },
      {
        "label": "Marco Materazzi",
        "aliases": [
          "marco materazzi",
          "materazzi"
        ],
        "weight": 14
      },
      {
        "label": "Adriano",
        "aliases": [
          "adriano"
        ],
        "weight": 16
      },
      {
        "label": "Christian Vieri",
        "aliases": [
          "christian vieri",
          "vieri"
        ],
        "weight": 10
      },
      {
        "label": "Hernan Crespo",
        "aliases": [
          "hernan crespo",
          "crespo"
        ],
        "weight": 14
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "lothar matthaus",
          "matthaus",
          "matthäus"
        ],
        "weight": 12
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "roberto baggio",
          "baggio"
        ],
        "weight": 12
      },
      {
        "label": "Giuseppe Baresi",
        "aliases": [
          "giuseppe baresi",
          "baresi"
        ],
        "weight": 18
      },
      {
        "label": "Federico Dimarco",
        "aliases": [
          "federico dimarco",
          "dimarco"
        ],
        "weight": 12
      },
      {
        "label": "Benjamin Pavard",
        "aliases": [
          "benjamin pavard",
          "pavard"
        ],
        "weight": 13
      },
      {
        "label": "Henrikh Mkhitaryan",
        "aliases": [
          "henrikh mkhitaryan",
          "mkhitaryan"
        ],
        "weight": 13
      },
      {
        "label": "Davide Frattesi",
        "aliases": [
          "davide frattesi",
          "frattesi"
        ],
        "weight": 14
      },
      {
        "label": "Mehdi Taremi",
        "aliases": [
          "mehdi taremi",
          "taremi"
        ],
        "weight": 16
      },
      {
        "label": "Piotr Zielinski",
        "aliases": [
          "piotr zielinski",
          "zielinski"
        ],
        "weight": 14
      },
      {
        "label": "Julio Cesar",
        "aliases": [
          "julio cesar",
          "cesar"
        ],
        "weight": 14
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
        "weight": 18
      },
      {
        "label": "Alexis Sanchez",
        "aliases": [
          "alexis sanchez",
          "alexis",
          "sanchez"
        ],
        "weight": 14
      },
      {
        "label": "Joao Cancelo",
        "aliases": [
          "joao cancelo",
          "cancelo"
        ],
        "weight": 15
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
        "weight": 14
      },
      {
        "label": "Stefan de Vrij",
        "aliases": [
          "stefan de vrij",
          "de vrij",
          "vrij",
          "stefan vrij"
        ],
        "weight": 14
      },
      {
        "label": "Samir Handanovic",
        "aliases": [
          "samir handanovic",
          "handanovic"
        ],
        "weight": 14
      },
      {
        "label": "Milan Skriniar",
        "aliases": [
          "milan skriniar",
          "skriniar"
        ],
        "weight": 14
      },
      {
        "label": "Adrian Mutu",
        "aliases": [
          "adrian mutu",
          "mutu"
        ],
        "weight": 16
      },
      {
        "label": "Ivan Zamorano",
        "aliases": [
          "ivan zamorano",
          "zamorano"
        ],
        "weight": 14
      },
      {
        "label": "Alvaro Recoba",
        "aliases": [
          "alvaro recoba",
          "recoba"
        ],
        "weight": 14
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "jurgen klinsmann",
          "klinsmann"
        ],
        "weight": 14
      },
      {
        "label": "Francesco Toldo",
        "aliases": [
          "francesco toldo",
          "toldo"
        ],
        "weight": 14
      },
      {
        "label": "Maicon",
        "aliases": [
          "maicon"
        ],
        "weight": 14
      },
      {
        "label": "Lucio",
        "aliases": [
          "lucio"
        ],
        "weight": 14
      },
      {
        "label": "Thiago Motta",
        "aliases": [
          "thiago motta",
          "motta"
        ],
        "weight": 14
      },
      {
        "label": "Joao Mario",
        "aliases": [
          "joao mario",
          "mario"
        ],
        "weight": 16
      },
      {
        "label": "Matteo Darmian",
        "aliases": [
          "matteo darmian",
          "darmian"
        ],
        "weight": 16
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
          "paolo maldini",
          "maldini"
        ],
        "weight": 7
      },
      {
        "label": "Franco Baresi",
        "aliases": [
          "franco baresi",
          "baresi"
        ],
        "weight": 8
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "andriy shevchenko",
          "shevchenko",
          "sheva"
        ],
        "weight": 9
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaka",
          "kaká",
          "ricardo kaka"
        ],
        "weight": 8
      },
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "andrea pirlo",
          "pirlo"
        ],
        "weight": 9
      },
      {
        "label": "Clarence Seedorf",
        "aliases": [
          "clarence seedorf",
          "seedorf"
        ],
        "weight": 10
      },
      {
        "label": "Gennaro Gattuso",
        "aliases": [
          "gennaro gattuso",
          "gattuso",
          "ringhio"
        ],
        "weight": 14
      },
      {
        "label": "Alessandro Nesta",
        "aliases": [
          "alessandro nesta",
          "nesta"
        ],
        "weight": 10
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "filippo inzaghi",
          "inzaghi",
          "pippo"
        ],
        "weight": 11
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "marco van basten",
          "van basten",
          "basten",
          "marco basten"
        ],
        "weight": 8
      },
      {
        "label": "Ruud Gullit",
        "aliases": [
          "ruud gullit",
          "gullit"
        ],
        "weight": 10
      },
      {
        "label": "Frank Rijkaard",
        "aliases": [
          "frank rijkaard",
          "rijkaard"
        ],
        "weight": 12
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan ibrahimovic",
          "ibrahimovic",
          "zlatan",
          "ibra"
        ],
        "weight": 8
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
        "weight": 10
      },
      {
        "label": "Rafael Leao",
        "aliases": [
          "rafael leao",
          "leao",
          "rafael leão",
          "leão"
        ],
        "weight": 8
      },
      {
        "label": "Theo Hernandez",
        "aliases": [
          "theo hernandez",
          "theo",
          "hernandez"
        ],
        "weight": 9
      },
      {
        "label": "Mike Maignan",
        "aliases": [
          "mike maignan",
          "maignan"
        ],
        "weight": 10
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "olivier giroud",
          "giroud"
        ],
        "weight": 10
      },
      {
        "label": "Christian Pulisic",
        "aliases": [
          "christian pulisic",
          "pulisic",
          "captain america",
          "america"
        ],
        "weight": 10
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
        "label": "Dida",
        "aliases": [
          "dida"
        ],
        "weight": 20
      },
      {
        "label": "Massimo Ambrosini",
        "aliases": [
          "massimo ambrosini",
          "ambrosini"
        ],
        "weight": 24
      },
      {
        "label": "Gianluca Pagliuca",
        "aliases": [
          "gianluca pagliuca",
          "pagliuca"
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
          "cheek",
          "ruben cheek"
        ],
        "weight": 9
      },
      {
        "label": "Fikayo Tomori",
        "aliases": [
          "fikayo tomori",
          "tomori"
        ],
        "weight": 12
      },
      {
        "label": "Ismael Bennacer",
        "aliases": [
          "ismael bennacer",
          "bennacer"
        ],
        "weight": 14
      },
      {
        "label": "Brahim Diaz",
        "aliases": [
          "brahim diaz",
          "brahim",
          "diaz"
        ],
        "weight": 12
      },
      {
        "label": "Tijjani Reijnders",
        "aliases": [
          "tijjani reijnders",
          "reijnders"
        ],
        "weight": 11
      },
      {
        "label": "Yunus Musah",
        "aliases": [
          "yunus musah",
          "musah"
        ],
        "weight": 16
      },
      {
        "label": "Samuel Chukwueze",
        "aliases": [
          "samuel chukwueze",
          "chukwueze"
        ],
        "weight": 16
      },
      {
        "label": "Tammy Abraham",
        "aliases": [
          "tammy abraham",
          "abraham",
          "tammy"
        ],
        "weight": 14
      },
      {
        "label": "Divock Origi",
        "aliases": [
          "divock origi",
          "origi"
        ],
        "weight": 22
      },
      {
        "label": "Simon Kjaer",
        "aliases": [
          "simon kjaer",
          "kjaer",
          "kjær",
          "kj r"
        ],
        "weight": 19
      },
      {
        "label": "Alessio Romagnoli",
        "aliases": [
          "alessio romagnoli",
          "romagnoli"
        ],
        "weight": 18
      },
      {
        "label": "Gianluigi Donnarumma",
        "aliases": [
          "gianluigi donnarumma",
          "donnarumma"
        ],
        "weight": 11
      },
      {
        "label": "Riccardo Montolivo",
        "aliases": [
          "riccardo montolivo",
          "montolivo"
        ],
        "weight": 24
      },
      {
        "label": "Mario Balotelli",
        "aliases": [
          "mario balotelli",
          "balotelli"
        ],
        "weight": 12
      },
      {
        "label": "Kevin-Prince Boateng",
        "aliases": [
          "kevin-prince boateng",
          "boateng",
          "kevin prince boateng",
          "kevinprince boateng",
          "prince boateng",
          "kevin boateng"
        ],
        "weight": 22
      },
      {
        "label": "Robinho",
        "aliases": [
          "robinho"
        ],
        "weight": 14
      },
      {
        "label": "Alexandre Pato",
        "aliases": [
          "alexandre pato",
          "pato"
        ],
        "weight": 14
      },
      {
        "label": "Kakha Kaladze",
        "aliases": [
          "kakha kaladze",
          "kaladze"
        ],
        "weight": 26
      },
      {
        "label": "Cafu",
        "aliases": [
          "cafu"
        ],
        "weight": 12
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo",
          "ronaldo nazario",
          "nazario"
        ],
        "weight": 10
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 14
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
        "weight": 15
      },
      {
        "label": "Suso",
        "aliases": [
          "suso"
        ],
        "weight": 22
      },
      {
        "label": "Giacomo Bonaventura",
        "aliases": [
          "giacomo bonaventura",
          "bonaventura",
          "jack"
        ],
        "weight": 20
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
          "sciglio",
          "mattia sciglio"
        ],
        "weight": 28
      },
      {
        "label": "Davide Calabria",
        "aliases": [
          "davide calabria",
          "calabria"
        ],
        "weight": 18
      },
      {
        "label": "Pierre Kalulu",
        "aliases": [
          "pierre kalulu",
          "kalulu"
        ],
        "weight": 20
      },
      {
        "label": "Malick Thiaw",
        "aliases": [
          "malick thiaw",
          "thiaw"
        ],
        "weight": 22
      },
      {
        "label": "Strahinja Pavlovic",
        "aliases": [
          "strahinja pavlovic",
          "pavlovic"
        ],
        "weight": 16
      },
      {
        "label": "Youssouf Fofana",
        "aliases": [
          "youssouf fofana",
          "fofana"
        ],
        "weight": 14
      },
      {
        "label": "Joao Felix",
        "aliases": [
          "joao felix",
          "félix",
          "felix"
        ],
        "weight": 14
      },
      {
        "label": "Noah Okafor",
        "aliases": [
          "noah okafor",
          "okafor"
        ],
        "weight": 24
      },
      {
        "label": "Luka Jovic",
        "aliases": [
          "luka jovic",
          "jovic"
        ],
        "weight": 22
      },
      {
        "label": "Ante Rebic",
        "aliases": [
          "ante rebic",
          "rebic",
          "rebić"
        ],
        "weight": 20
      },
      {
        "label": "George Weah",
        "aliases": [
          "george weah",
          "weah"
        ],
        "weight": 12
      },
      {
        "label": "Demetrio Albertini",
        "aliases": [
          "demetrio albertini",
          "albertini"
        ],
        "weight": 24
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "roberto baggio",
          "baggio"
        ],
        "weight": 12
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
      },
      {
        "label": "Santiago Gimenez",
        "aliases": [
          "santiago gimenez",
          "gimenez",
          "giménez"
        ],
        "weight": 14
      },
      {
        "label": "Alvaro Morata",
        "aliases": [
          "alvaro morata",
          "morata"
        ],
        "weight": 12
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "luka modric",
          "modric"
        ],
        "weight": 14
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
          "alan shearer",
          "shearer"
        ],
        "weight": 8
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "harry kane",
          "kane"
        ],
        "weight": 9
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "wayne rooney",
          "rooney"
        ],
        "weight": 10
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "thierry henry",
          "henry"
        ],
        "weight": 11
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "mohamed salah",
          "salah"
        ],
        "weight": 10
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "sergio aguero",
          "aguero"
        ],
        "weight": 12
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "frank lampard",
          "lampard"
        ],
        "weight": 14
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "steven gerrard",
          "gerrard"
        ],
        "weight": 16
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "didier drogba",
          "drogba"
        ],
        "weight": 15
      },
      {
        "label": "Jamie Vardy",
        "aliases": [
          "jamie vardy",
          "vardy"
        ],
        "weight": 13
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "erling haaland",
          "haaland"
        ],
        "weight": 8
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son heung-min",
          "son",
          "heung-min",
          "son heung min",
          "son heungmin",
          "heung min",
          "heungmin",
          "min",
          "son min"
        ],
        "weight": 14
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "raheem sterling",
          "sterling"
        ],
        "weight": 17
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "sadio mane",
          "mane"
        ],
        "weight": 18
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "cristiano ronaldo",
          "ronaldo",
          "cr7"
        ],
        "weight": 12
      },
      {
        "label": "Peter Crouch",
        "aliases": [
          "peter crouch",
          "crouch"
        ],
        "weight": 22
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "jermain defoe",
          "defoe"
        ],
        "weight": 20
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "robbie fowler",
          "fowler"
        ],
        "weight": 21
      },
      {
        "label": "Gareth Barry",
        "aliases": [
          "gareth barry",
          "barry"
        ],
        "weight": 28
      },
      {
        "label": "James Milner",
        "aliases": [
          "james milner",
          "milner"
        ],
        "weight": 26
      },
      {
        "label": "Matt Le Tissier",
        "aliases": [
          "matt le tissier",
          "le tissier",
          "tissier",
          "matt tissier"
        ],
        "weight": 24
      },
      {
        "label": "Kevin Phillips",
        "aliases": [
          "kevin phillips",
          "phillips"
        ],
        "weight": 27
      },
      {
        "label": "Dion Dublin",
        "aliases": [
          "dion dublin",
          "dublin"
        ],
        "weight": 30
      },
      {
        "label": "Paulo Wanchope",
        "aliases": [
          "paulo wanchope",
          "wanchope"
        ],
        "weight": 32
      },
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "ole gunnar solskjaer",
          "solskjaer",
          "gunnar solskjaer",
          "ole solskjaer"
        ],
        "weight": 23
      },
      {
        "label": "Tugay",
        "aliases": [
          "tugay",
          "tugay kerimoglu",
          "kerimoglu"
        ],
        "weight": 36
      },
      {
        "label": "Juninho Paulista",
        "aliases": [
          "juninho paulista",
          "juninho",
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
          "david seaman",
          "seaman"
        ],
        "weight": 14
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "peter schmeichel",
          "schmeichel"
        ],
        "weight": 10
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "petr cech",
          "cech"
        ],
        "weight": 9
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "edwin van der sar",
          "van der sar",
          "sar",
          "der sar",
          "edwin sar",
          "van sar"
        ],
        "weight": 12
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson",
          "alisson becker",
          "becker"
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
          "thibaut courtois",
          "courtois"
        ],
        "weight": 15
      },
      {
        "label": "Hugo Lloris",
        "aliases": [
          "hugo lloris",
          "lloris"
        ],
        "weight": 16
      },
      {
        "label": "Joe Hart",
        "aliases": [
          "joe hart",
          "hart"
        ],
        "weight": 17
      },
      {
        "label": "Jordan Pickford",
        "aliases": [
          "jordan pickford",
          "pickford"
        ],
        "weight": 14
      },
      {
        "label": "David de Gea",
        "aliases": [
          "david de gea",
          "de gea",
          "gea",
          "david gea"
        ],
        "weight": 12
      },
      {
        "label": "Tim Howard",
        "aliases": [
          "tim howard",
          "howard"
        ],
        "weight": 20
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "pepe reina",
          "reina"
        ],
        "weight": 22
      },
      {
        "label": "Shay Given",
        "aliases": [
          "shay given",
          "given"
        ],
        "weight": 24
      },
      {
        "label": "Brad Friedel",
        "aliases": [
          "brad friedel",
          "friedel"
        ],
        "weight": 26
      },
      {
        "label": "Mark Schwarzer",
        "aliases": [
          "mark schwarzer",
          "schwarzer"
        ],
        "weight": 25
      },
      {
        "label": "Kasper Schmeichel",
        "aliases": [
          "kasper schmeichel",
          "schmeichel"
        ],
        "weight": 18
      },
      {
        "label": "Nick Pope",
        "aliases": [
          "nick pope",
          "pope"
        ],
        "weight": 21
      },
      {
        "label": "Aaron Ramsdale",
        "aliases": [
          "aaron ramsdale",
          "ramsdale"
        ],
        "weight": 23
      },
      {
        "label": "Emiliano Martinez",
        "aliases": [
          "emiliano martinez",
          "martinez",
          "dibu"
        ],
        "weight": 15
      },
      {
        "label": "Neville Southall",
        "aliases": [
          "neville southall",
          "southall"
        ],
        "weight": 28
      },
      {
        "label": "Nigel Martyn",
        "aliases": [
          "nigel martyn",
          "martyn"
        ],
        "weight": 30
      },
      {
        "label": "Dave Beasant",
        "aliases": [
          "dave beasant",
          "beasant"
        ],
        "weight": 34
      },
      {
        "label": "Carlo Cudicini",
        "aliases": [
          "carlo cudicini",
          "cudicini"
        ],
        "weight": 29
      },
      {
        "label": "Manuel Almunia",
        "aliases": [
          "manuel almunia",
          "almunia"
        ],
        "weight": 32
      },
      {
        "label": "Asmir Begovic",
        "aliases": [
          "asmir begovic",
          "begovic"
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
          "harry kane",
          "kane"
        ],
        "weight": 8
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "wayne rooney",
          "rooney"
        ],
        "weight": 9
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "steven gerrard",
          "gerrard"
        ],
        "weight": 12
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "frank lampard",
          "lampard"
        ],
        "weight": 13
      },
      {
        "label": "David Beckham",
        "aliases": [
          "david beckham",
          "beckham"
        ],
        "weight": 10
      },
      {
        "label": "John Terry",
        "aliases": [
          "john terry",
          "terry"
        ],
        "weight": 16
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "rio ferdinand",
          "ferdinand"
        ],
        "weight": 15
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ashley cole",
          "ash cole",
          "cole"
        ],
        "weight": 17
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "paul scholes",
          "scholes"
        ],
        "weight": 18
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "michael owen",
          "owen"
        ],
        "weight": 14
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "raheem sterling",
          "sterling"
        ],
        "weight": 11
      },
      {
        "label": "Jude Bellingham",
        "aliases": [
          "jude bellingham",
          "bellingham"
        ],
        "weight": 10
      },
      {
        "label": "Bukayo Saka",
        "aliases": [
          "bukayo saka",
          "saka"
        ],
        "weight": 12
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
        "label": "Jordan Henderson",
        "aliases": [
          "jordan henderson",
          "henderson"
        ],
        "weight": 20
      },
      {
        "label": "Marcus Rashford",
        "aliases": [
          "marcus rashford",
          "rashford"
        ],
        "weight": 13
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "phil foden",
          "foden"
        ],
        "weight": 14
      },
      {
        "label": "Declan Rice",
        "aliases": [
          "declan rice",
          "rice"
        ],
        "weight": 15
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "gary neville",
          "neville"
        ],
        "weight": 22
      },
      {
        "label": "Sol Campbell",
        "aliases": [
          "sol campbell",
          "campbell"
        ],
        "weight": 24
      },
      {
        "label": "Emile Heskey",
        "aliases": [
          "emile heskey",
          "heskey"
        ],
        "weight": 26
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "jermain defoe",
          "defoe"
        ],
        "weight": 23
      },
      {
        "label": "Theo Walcott",
        "aliases": [
          "theo walcott",
          "walcott"
        ],
        "weight": 21
      },
      {
        "label": "Stewart Downing",
        "aliases": [
          "stewart downing",
          "downing"
        ],
        "weight": 30
      },
      {
        "label": "Kieron Dyer",
        "aliases": [
          "kieron dyer",
          "dyer"
        ],
        "weight": 32
      },
      {
        "label": "Darren Anderton",
        "aliases": [
          "darren anderton",
          "anderton"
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
          "lionel messi",
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "cristiano ronaldo",
          "ronaldo",
          "cr7"
        ],
        "weight": 9
      },
      {
        "label": "Pele",
        "aliases": [
          "pele",
          "pelé"
        ],
        "weight": 16
      },
      {
        "label": "Diego Maradona",
        "aliases": [
          "diego maradona",
          "maradona"
        ],
        "weight": 14
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zinedine zidane",
          "zidane"
        ],
        "weight": 12
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo",
          "ronaldo nazario",
          "nazario"
        ],
        "weight": 13
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "kylian mbappe",
          "mbappe"
        ],
        "weight": 10
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar",
          "neymar jr"
        ],
        "weight": 15
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "luka modric",
          "modric"
        ],
        "weight": 14
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "thomas muller",
          "muller"
        ],
        "weight": 16
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "andres iniesta",
          "iniesta"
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
          "harry kane",
          "kane"
        ],
        "weight": 12
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "wayne rooney",
          "rooney"
        ],
        "weight": 19
      },
      {
        "label": "David Beckham",
        "aliases": [
          "david beckham",
          "beckham"
        ],
        "weight": 18
      },
      {
        "label": "Paolo Maldini",
        "aliases": [
          "paolo maldini",
          "maldini"
        ],
        "weight": 20
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "fabio cannavaro",
          "cannavaro"
        ],
        "weight": 22
      },
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "andrea pirlo",
          "pirlo"
        ],
        "weight": 21
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "gianluigi buffon",
          "buffon"
        ],
        "weight": 15
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "manuel neuer",
          "neuer"
        ],
        "weight": 17
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "iker casillas",
          "casillas"
        ],
        "weight": 16
      },
      {
        "label": "Tim Cahill",
        "aliases": [
          "tim cahill",
          "cahill"
        ],
        "weight": 28
      },
      {
        "label": "Asamoah Gyan",
        "aliases": [
          "asamoah gyan",
          "gyan"
        ],
        "weight": 30
      },
      {
        "label": "Park Ji-sung",
        "aliases": [
          "park ji-sung",
          "park",
          "ji-sung",
          "park ji sung",
          "park jisung",
          "ji sung",
          "jisung",
          "sung",
          "park sung"
        ],
        "weight": 26
      },
      {
        "label": "Clint Dempsey",
        "aliases": [
          "clint dempsey",
          "dempsey"
        ],
        "weight": 27
      },
      {
        "label": "Landon Donovan",
        "aliases": [
          "landon donovan",
          "donovan"
        ],
        "weight": 25
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "robbie keane",
          "keane"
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
          "cristiano ronaldo",
          "ronaldo",
          "cr7"
        ],
        "weight": 8
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "lionel messi",
          "messi"
        ],
        "weight": 9
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "robert lewandowski",
          "lewandowski"
        ],
        "weight": 10
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "karim benzema",
          "benzema"
        ],
        "weight": 12
      },
      {
        "label": "Raul",
        "aliases": [
          "raul",
          "raul gonzalez",
          "gonzalez"
        ],
        "weight": 16
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "thierry henry",
          "henry"
        ],
        "weight": 14
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "mohamed salah",
          "salah"
        ],
        "weight": 13
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "erling haaland",
          "haaland"
        ],
        "weight": 11
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "kylian mbappe",
          "mbappe"
        ],
        "weight": 12
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "thomas muller",
          "muller"
        ],
        "weight": 15
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "andriy shevchenko",
          "shevchenko"
        ],
        "weight": 20
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "filippo inzaghi",
          "inzaghi"
        ],
        "weight": 22
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "ruud van nistelrooy",
          "van nistelrooy",
          "nistelrooy",
          "ruud nistelrooy"
        ],
        "weight": 18
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "didier drogba",
          "drogba"
        ],
        "weight": 17
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "steven gerrard",
          "gerrard"
        ],
        "weight": 19
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "wayne rooney",
          "rooney"
        ],
        "weight": 21
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "gareth bale",
          "bale"
        ],
        "weight": 16
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "luis suarez",
          "suarez"
        ],
        "weight": 15
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "sergio aguero",
          "aguero"
        ],
        "weight": 23
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan ibrahimovic",
          "ibrahimovic"
        ],
        "weight": 14
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar",
          "neymar jr"
        ],
        "weight": 13
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "harry kane",
          "kane"
        ],
        "weight": 14
      },
      {
        "label": "Vinicius Junior",
        "aliases": [
          "vinicius junior",
          "vinicius",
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
          "ole gunnar solskjaer",
          "solskjaer",
          "gunnar solskjaer",
          "ole solskjaer"
        ],
        "weight": 26
      },
      {
        "label": "Hernan Crespo",
        "aliases": [
          "hernan crespo",
          "crespo"
        ],
        "weight": 28
      },
      {
        "label": "Roy Makaay",
        "aliases": [
          "roy makaay",
          "makaay"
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
          "lionel messi",
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "cristiano ronaldo",
          "ronaldo",
          "cr7"
        ],
        "weight": 9
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "luka modric",
          "modric"
        ],
        "weight": 12
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "karim benzema",
          "benzema"
        ],
        "weight": 11
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodri",
          "rodrigo hernandez",
          "hernandez"
        ],
        "weight": 14
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zinedine zidane",
          "zidane"
        ],
        "weight": 13
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo",
          "ronaldo nazario",
          "nazario"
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
          "kaka",
          "kaká"
        ],
        "weight": 17
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "fabio cannavaro",
          "cannavaro"
        ],
        "weight": 22
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "andriy shevchenko",
          "shevchenko"
        ],
        "weight": 24
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "luis figo",
          "figo"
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
          "michael owen",
          "owen"
        ],
        "weight": 20
      },
      {
        "label": "George Weah",
        "aliases": [
          "george weah",
          "weah"
        ],
        "weight": 28
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "marco van basten",
          "van basten",
          "basten",
          "marco basten"
        ],
        "weight": 19
      },
      {
        "label": "Michel Platini",
        "aliases": [
          "michel platini",
          "platini"
        ],
        "weight": 21
      },
      {
        "label": "Johan Cruyff",
        "aliases": [
          "johan cruyff",
          "cruyff"
        ],
        "weight": 23
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "franz beckenbauer",
          "beckenbauer"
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
          "kevin keegan",
          "keegan"
        ],
        "weight": 27
      },
      {
        "label": "Stanley Matthews",
        "aliases": [
          "stanley matthews",
          "matthews"
        ],
        "weight": 34
      },
      {
        "label": "Alfredo Di Stefano",
        "aliases": [
          "alfredo di stefano",
          "di stefano",
          "stefano",
          "alfredo stefano"
        ],
        "weight": 29
      },
      {
        "label": "Pavel Nedved",
        "aliases": [
          "pavel nedved",
          "nedved"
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
          "wayne rooney",
          "rooney"
        ],
        "weight": 12
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "didier drogba",
          "drogba"
        ],
        "weight": 10
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "frank lampard",
          "lampard"
        ],
        "weight": 14
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "steven gerrard",
          "gerrard"
        ],
        "weight": 13
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "thierry henry",
          "henry"
        ],
        "weight": 15
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ashley cole",
          "ash cole",
          "cole"
        ],
        "weight": 16
      },
      {
        "label": "John Terry",
        "aliases": [
          "john terry",
          "terry"
        ],
        "weight": 18
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "petr cech",
          "cech"
        ],
        "weight": 20
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "harry kane",
          "kane"
        ],
        "weight": 17
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son heung-min",
          "son",
          "heung-min",
          "son heung min",
          "son heungmin",
          "heung min",
          "heungmin",
          "min",
          "son min"
        ],
        "weight": 19
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "mohamed salah",
          "salah"
        ],
        "weight": 14
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "virgil van dijk",
          "van dijk",
          "dijk",
          "virgil dijk"
        ],
        "weight": 16
      },
      {
        "label": "Bukayo Saka",
        "aliases": [
          "bukayo saka",
          "saka"
        ],
        "weight": 15
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "mesut ozil",
          "ozil"
        ],
        "weight": 22
      },
      {
        "label": "Aaron Ramsey",
        "aliases": [
          "aaron ramsey",
          "ramsey"
        ],
        "weight": 21
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "alan shearer",
          "shearer"
        ],
        "weight": 24
      },
      {
        "label": "Ryan Giggs",
        "aliases": [
          "ryan giggs",
          "giggs"
        ],
        "weight": 18
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "paul scholes",
          "scholes"
        ],
        "weight": 20
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "teddy sheringham",
          "sheringham"
        ],
        "weight": 26
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "michael owen",
          "owen"
        ],
        "weight": 23
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "robbie fowler",
          "fowler"
        ],
        "weight": 28
      },
      {
        "label": "Ian Wright",
        "aliases": [
          "ian wright",
          "wright"
        ],
        "weight": 22
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "dennis bergkamp",
          "bergkamp"
        ],
        "weight": 21
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "patrick vieira",
          "vieira"
        ],
        "weight": 19
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "jack grealish",
          "grealish"
        ],
        "weight": 25
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "ilkay gundogan",
          "gundogan"
        ],
        "weight": 18
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "raheem sterling",
          "sterling"
        ],
        "weight": 20
      }
    ]
  }
];
