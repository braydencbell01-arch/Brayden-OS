import type { Question } from "./types";

/** Large-answer factual bank (15+ answers each). */
export const EXTRA_QUESTIONS: Question[] = [
  {
    "id": "pl-100-goals",
    "prompt": "Name a player with 100 or more Premier League goals.",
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
        "weight": 10
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 12
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole",
          "andy cole"
        ],
        "weight": 18
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 14
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 13
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler",
          "robbie fowler"
        ],
        "weight": 22
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 16
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe",
          "jermain defoe"
        ],
        "weight": 24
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
        "label": "Les Ferdinand",
        "aliases": [
          "ferdinand",
          "les ferdinand"
        ],
        "weight": 28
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
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
        ],
        "weight": 19
      },
      {
        "label": "Jamie Vardy",
        "aliases": [
          "vardy",
          "jamie vardy"
        ],
        "weight": 21
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 11
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "lukaku",
          "romelu lukaku"
        ],
        "weight": 23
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
        "label": "Dwight Yorke",
        "aliases": [
          "yorke",
          "dwight yorke"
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
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 31
      },
      {
        "label": "Peter Crouch",
        "aliases": [
          "crouch",
          "peter crouch"
        ],
        "weight": 33
      },
      {
        "label": "Emmanuel Adebayor",
        "aliases": [
          "adebayor",
          "emmanuel adebayor"
        ],
        "weight": 34
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 32
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 35
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 15
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 25
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 29
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son",
          "son heung-min",
          "heung-min"
        ],
        "weight": 29
      },
      {
        "label": "Ian Wright",
        "aliases": [
          "wright",
          "ian wright"
        ],
        "weight": 36
      },
      {
        "label": "Matt Le Tissier",
        "aliases": [
          "le tissier",
          "matt le tissier",
          "tissier"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "pl-25-assists",
    "prompt": "Name a player with 25 or more Premier League assists.",
    "answers": [
      {
        "label": "Ryan Giggs",
        "aliases": [
          "giggs",
          "ryan giggs"
        ],
        "weight": 8
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 10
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
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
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
        "weight": 15
      },
      {
        "label": "David Silva",
        "aliases": [
          "silva",
          "david silva"
        ],
        "weight": 13
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "özil",
          "mesut",
          "mesut ozil"
        ],
        "weight": 11
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 16
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp",
          "dennis bergkamp"
        ],
        "weight": 18
      },
      {
        "label": "Christian Eriksen",
        "aliases": [
          "eriksen",
          "christian eriksen"
        ],
        "weight": 20
      },
      {
        "label": "James Ward-Prowse",
        "aliases": [
          "ward prowse",
          "jwp",
          "james ward-prowse",
          "ward-prowse"
        ],
        "weight": 28
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 19
      },
      {
        "label": "Bruno Fernandes",
        "aliases": [
          "bruno",
          "bruno fernandes",
          "fernandes"
        ],
        "weight": 17
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 21
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham",
          "teddy sheringham"
        ],
        "weight": 30
      },
      {
        "label": "Matthew Le Tissier",
        "aliases": [
          "le tissier",
          "matthew le tissier",
          "tissier"
        ],
        "weight": 32
      },
      {
        "label": "Robert Pires",
        "aliases": [
          "pires",
          "robert pires"
        ],
        "weight": 24
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 26
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent",
          "taa",
          "trent alexander-arnold",
          "alexander-arnold"
        ],
        "weight": 22
      },
      {
        "label": "Andrew Robertson",
        "aliases": [
          "robertson",
          "andrew robertson"
        ],
        "weight": 27
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "scholes",
          "paul scholes"
        ],
        "weight": 23
      },
      {
        "label": "Gareth Barry",
        "aliases": [
          "barry",
          "gareth barry"
        ],
        "weight": 29
      },
      {
        "label": "James Milner",
        "aliases": [
          "milner",
          "james milner"
        ],
        "weight": 25
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "hazard",
          "eden hazard"
        ],
        "weight": 31
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son",
          "son heung-min",
          "heung-min"
        ],
        "weight": 33
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 35
      },
      {
        "label": "Aaron Ramsey",
        "aliases": [
          "ramsey",
          "aaron ramsey"
        ],
        "weight": 34
      },
      {
        "label": "Ashley Young",
        "aliases": [
          "young",
          "ashley young"
        ],
        "weight": 37
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov",
          "dimitar berbatov"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "pl-golden-boot",
    "prompt": "Name a Premier League Golden Boot winner.",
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
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 10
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
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 14
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 11
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 13
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland",
          "erling haaland"
        ],
        "weight": 9
      },
      {
        "label": "Kevin Phillips",
        "aliases": [
          "phillips",
          "kevin phillips"
        ],
        "weight": 28
      },
      {
        "label": "Jimmy Floyd Hasselbaink",
        "aliases": [
          "hasselbaink",
          "jimmy floyd hasselbaink"
        ],
        "weight": 30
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
        "weight": 20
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
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 22
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "auba",
          "pierre-emerick aubameyang"
        ],
        "weight": 26
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 24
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
        "label": "Nicolas Anelka",
        "aliases": [
          "anelka",
          "nicolas anelka"
        ],
        "weight": 32
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "yorke",
          "dwight yorke"
        ],
        "weight": 34
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 21
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole",
          "andy cole"
        ],
        "weight": 33
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham",
          "teddy sheringham"
        ],
        "weight": 35
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 31
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov",
          "dimitar berbatov"
        ],
        "weight": 29
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "pl-hattrick",
    "prompt": "Name a player who has scored a Premier League hat-trick.",
    "answers": [
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 10
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 12
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 14
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 16
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 13
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 15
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
        "label": "Robbie Fowler",
        "aliases": [
          "fowler",
          "robbie fowler"
        ],
        "weight": 20
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 18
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
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 17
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
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 24
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son",
          "son heung-min",
          "heung-min"
        ],
        "weight": 23
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "yorke",
          "dwight yorke"
        ],
        "weight": 28
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole",
          "andy cole"
        ],
        "weight": 26
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe",
          "jermain defoe"
        ],
        "weight": 25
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
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 27
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "fa-cup-winner",
    "prompt": "Name a club that has won the FA Cup.",
    "answers": [
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 8
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "man utd",
          "manchester united",
          "united"
        ],
        "weight": 10
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 12
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "tottenham",
          "spurs",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 14
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 11
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "manchester city",
          "city"
        ],
        "weight": 13
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa",
          "aston villa"
        ],
        "weight": 18
      },
      {
        "label": "Newcastle United",
        "aliases": [
          "newcastle",
          "newcastle united",
          "united"
        ],
        "weight": 20
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham",
          "west ham united",
          "united"
        ],
        "weight": 22
      },
      {
        "label": "Everton",
        "aliases": [
          "everton"
        ],
        "weight": 16
      },
      {
        "label": "Wolverhampton Wanderers",
        "aliases": [
          "wolves",
          "wolverhampton wanderers",
          "wanderers"
        ],
        "weight": 26
      },
      {
        "label": "Blackburn Rovers",
        "aliases": [
          "blackburn",
          "blackburn rovers",
          "rovers"
        ],
        "weight": 24
      },
      {
        "label": "Portsmouth",
        "aliases": [
          "portsmouth"
        ],
        "weight": 28
      },
      {
        "label": "Wigan Athletic",
        "aliases": [
          "wigan",
          "wigan athletic",
          "athletic"
        ],
        "weight": 30
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester",
          "leicester city",
          "city"
        ],
        "weight": 19
      },
      {
        "label": "Coventry City",
        "aliases": [
          "coventry",
          "coventry city",
          "city"
        ],
        "weight": 34
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich",
          "ipswich town",
          "town"
        ],
        "weight": 32
      },
      {
        "label": "Sunderland",
        "aliases": [
          "sunderland"
        ],
        "weight": 33
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest",
          "nottingham forest"
        ],
        "weight": 29
      },
      {
        "label": "Sheffield United",
        "aliases": [
          "blades",
          "sheffield united",
          "united"
        ],
        "weight": 35
      },
      {
        "label": "Sheffield Wednesday",
        "aliases": [
          "wednesday",
          "sheffield wednesday"
        ],
        "weight": 36
      },
      {
        "label": "West Bromwich Albion",
        "aliases": [
          "west brom",
          "west bromwich albion",
          "albion"
        ],
        "weight": 37
      }
    ]
  },
  {
    "id": "efl-cup-winner",
    "prompt": "Name a club that has won the English League Cup.",
    "answers": [
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 8
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "manchester city",
          "city"
        ],
        "weight": 9
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "manchester united",
          "united"
        ],
        "weight": 12
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 11
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa",
          "aston villa"
        ],
        "weight": 16
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 18
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester",
          "leicester city",
          "city"
        ],
        "weight": 20
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest",
          "nottingham forest"
        ],
        "weight": 22
      },
      {
        "label": "Norwich City",
        "aliases": [
          "norwich",
          "norwich city",
          "city"
        ],
        "weight": 28
      },
      {
        "label": "Birmingham City",
        "aliases": [
          "birmingham",
          "birmingham city",
          "city"
        ],
        "weight": 26
      },
      {
        "label": "Swansea City",
        "aliases": [
          "swansea",
          "swansea city",
          "city"
        ],
        "weight": 30
      },
      {
        "label": "Middlesbrough",
        "aliases": [
          "middlesbrough"
        ],
        "weight": 32
      },
      {
        "label": "Luton Town",
        "aliases": [
          "luton",
          "luton town",
          "town"
        ],
        "weight": 34
      },
      {
        "label": "Stoke City",
        "aliases": [
          "stoke",
          "stoke city",
          "city"
        ],
        "weight": 31
      },
      {
        "label": "Queens Park Rangers",
        "aliases": [
          "qpr",
          "queens park rangers",
          "rangers"
        ],
        "weight": 33
      },
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 14
      },
      {
        "label": "Wolverhampton Wanderers",
        "aliases": [
          "wolves",
          "wolverhampton wanderers",
          "wanderers"
        ],
        "weight": 27
      },
      {
        "label": "Leeds United",
        "aliases": [
          "leeds",
          "leeds united",
          "united"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "european-cup-club",
    "prompt": "Name a club that has won the European Cup or Champions League.",
    "answers": [
      {
        "label": "Real Madrid",
        "aliases": [
          "madrid",
          "real",
          "real madrid"
        ],
        "weight": 8
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan",
          "ac milan"
        ],
        "weight": 12
      },
      {
        "label": "Bayern Munich",
        "aliases": [
          "bayern",
          "bayern munich",
          "munich"
        ],
        "weight": 10
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 11
      },
      {
        "label": "Barcelona",
        "aliases": [
          "barca",
          "barcelona"
        ],
        "weight": 13
      },
      {
        "label": "Ajax",
        "aliases": [
          "ajax"
        ],
        "weight": 18
      },
      {
        "label": "Inter Milan",
        "aliases": [
          "inter",
          "inter milan",
          "milan"
        ],
        "weight": 16
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "united",
          "manchester united"
        ],
        "weight": 14
      },
      {
        "label": "Juventus",
        "aliases": [
          "juve",
          "juventus"
        ],
        "weight": 20
      },
      {
        "label": "Benfica",
        "aliases": [
          "benfica"
        ],
        "weight": 24
      },
      {
        "label": "Porto",
        "aliases": [
          "porto"
        ],
        "weight": 22
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest",
          "nottingham forest"
        ],
        "weight": 26
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 15
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "city",
          "manchester city"
        ],
        "weight": 17
      },
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb",
          "borussia dortmund"
        ],
        "weight": 28
      },
      {
        "label": "Marseille",
        "aliases": [
          "om",
          "marseille"
        ],
        "weight": 30
      },
      {
        "label": "Celtic",
        "aliases": [
          "celtic"
        ],
        "weight": 38
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa",
          "aston villa"
        ],
        "weight": 29
      },
      {
        "label": "PSV Eindhoven",
        "aliases": [
          "psv",
          "psv eindhoven",
          "eindhoven"
        ],
        "weight": 35
      },
      {
        "label": "Feyenoord",
        "aliases": [
          "feyenoord"
        ],
        "weight": 40
      },
      {
        "label": "Steaua Bucharest",
        "aliases": [
          "steaua",
          "steaua bucharest",
          "bucharest"
        ],
        "weight": 34
      },
      {
        "label": "Red Star Belgrade",
        "aliases": [
          "red star",
          "red star belgrade",
          "belgrade"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "europa-league-winner",
    "prompt": "Name a club that has won the Europa League or UEFA Cup.",
    "answers": [
      {
        "label": "Sevilla",
        "aliases": [
          "sevilla"
        ],
        "weight": 8
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 10
      },
      {
        "label": "Inter Milan",
        "aliases": [
          "inter",
          "inter milan",
          "milan"
        ],
        "weight": 14
      },
      {
        "label": "Juventus",
        "aliases": [
          "juve",
          "juventus"
        ],
        "weight": 16
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atleti",
          "atletico madrid",
          "madrid"
        ],
        "weight": 12
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 15
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "manchester united",
          "united"
        ],
        "weight": 18
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 22
      },
      {
        "label": "Porto",
        "aliases": [
          "porto"
        ],
        "weight": 20
      },
      {
        "label": "Ajax",
        "aliases": [
          "ajax"
        ],
        "weight": 24
      },
      {
        "label": "Parma",
        "aliases": [
          "parma"
        ],
        "weight": 28
      },
      {
        "label": "Villarreal",
        "aliases": [
          "villarreal"
        ],
        "weight": 26
      },
      {
        "label": "Eintracht Frankfurt",
        "aliases": [
          "frankfurt",
          "eintracht frankfurt"
        ],
        "weight": 19
      },
      {
        "label": "Valencia",
        "aliases": [
          "valencia"
        ],
        "weight": 27
      },
      {
        "label": "Galatasaray",
        "aliases": [
          "galatasaray"
        ],
        "weight": 34
      },
      {
        "label": "Feyenoord",
        "aliases": [
          "feyenoord"
        ],
        "weight": 29
      },
      {
        "label": "Napoli",
        "aliases": [
          "napoli"
        ],
        "weight": 30
      },
      {
        "label": "Anderlecht",
        "aliases": [
          "anderlecht"
        ],
        "weight": 36
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich",
          "ipswich town",
          "town"
        ],
        "weight": 38
      },
      {
        "label": "Schalke 04",
        "aliases": [
          "schalke",
          "schalke 04"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "ballon-dor-any",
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
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff",
          "johan cruyff"
        ],
        "weight": 14
      },
      {
        "label": "Michel Platini",
        "aliases": [
          "platini",
          "michel platini"
        ],
        "weight": 16
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten",
          "marco van basten",
          "basten"
        ],
        "weight": 18
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario",
          "ronaldo"
        ],
        "weight": 12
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
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 15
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
        "weight": 24
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 19
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 20
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodri"
        ],
        "weight": 21
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 22
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 23
      },
      {
        "label": "George Weah",
        "aliases": [
          "weah",
          "george weah"
        ],
        "weight": 26
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer",
          "franz beckenbauer"
        ],
        "weight": 29
      },
      {
        "label": "Ruud Gullit",
        "aliases": [
          "gullit",
          "ruud gullit"
        ],
        "weight": 25
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus"
        ],
        "weight": 27
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 34
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko",
          "andriy shevchenko"
        ],
        "weight": 35
      },
      {
        "label": "Pavel Nedved",
        "aliases": [
          "nedved",
          "pavel nedved"
        ],
        "weight": 36
      },
      {
        "label": "Kevin Keegan",
        "aliases": [
          "keegan",
          "kevin keegan"
        ],
        "weight": 33
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller",
          "gerd muller"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "world-cup-host",
    "prompt": "Name a nation that has hosted the FIFA World Cup.",
    "answers": [
      {
        "label": "Uruguay",
        "aliases": [
          "uruguay"
        ],
        "weight": 20
      },
      {
        "label": "Italy",
        "aliases": [
          "italy"
        ],
        "weight": 14
      },
      {
        "label": "France",
        "aliases": [
          "france"
        ],
        "weight": 12
      },
      {
        "label": "Brazil",
        "aliases": [
          "brazil"
        ],
        "weight": 10
      },
      {
        "label": "Switzerland",
        "aliases": [
          "switzerland"
        ],
        "weight": 28
      },
      {
        "label": "Sweden",
        "aliases": [
          "sweden"
        ],
        "weight": 26
      },
      {
        "label": "Chile",
        "aliases": [
          "chile"
        ],
        "weight": 30
      },
      {
        "label": "England",
        "aliases": [
          "england"
        ],
        "weight": 16
      },
      {
        "label": "Mexico",
        "aliases": [
          "mexico"
        ],
        "weight": 18
      },
      {
        "label": "Germany",
        "aliases": [
          "west germany",
          "germany"
        ],
        "weight": 15
      },
      {
        "label": "Argentina",
        "aliases": [
          "argentina"
        ],
        "weight": 17
      },
      {
        "label": "Spain",
        "aliases": [
          "spain"
        ],
        "weight": 19
      },
      {
        "label": "United States",
        "aliases": [
          "usa",
          "us",
          "united states",
          "states"
        ],
        "weight": 22
      },
      {
        "label": "Japan",
        "aliases": [
          "japan"
        ],
        "weight": 24
      },
      {
        "label": "South Korea",
        "aliases": [
          "korea",
          "south korea"
        ],
        "weight": 25
      },
      {
        "label": "South Africa",
        "aliases": [
          "south africa",
          "africa"
        ],
        "weight": 27
      },
      {
        "label": "Russia",
        "aliases": [
          "russia"
        ],
        "weight": 23
      },
      {
        "label": "Qatar",
        "aliases": [
          "qatar"
        ],
        "weight": 21
      },
      {
        "label": "Canada",
        "aliases": [
          "canada"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "euros-nation-finalist",
    "prompt": "Name a nation that has reached a European Championship final.",
    "answers": [
      {
        "label": "Spain",
        "aliases": [
          "spain"
        ],
        "weight": 8
      },
      {
        "label": "Germany",
        "aliases": [
          "west germany",
          "germany"
        ],
        "weight": 10
      },
      {
        "label": "France",
        "aliases": [
          "france"
        ],
        "weight": 12
      },
      {
        "label": "Italy",
        "aliases": [
          "italy"
        ],
        "weight": 14
      },
      {
        "label": "Portugal",
        "aliases": [
          "portugal"
        ],
        "weight": 16
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland",
          "netherlands"
        ],
        "weight": 20
      },
      {
        "label": "Denmark",
        "aliases": [
          "denmark"
        ],
        "weight": 24
      },
      {
        "label": "Greece",
        "aliases": [
          "greece"
        ],
        "weight": 26
      },
      {
        "label": "England",
        "aliases": [
          "england"
        ],
        "weight": 18
      },
      {
        "label": "Czechoslovakia",
        "aliases": [
          "czechoslovakia"
        ],
        "weight": 32
      },
      {
        "label": "Soviet Union",
        "aliases": [
          "ussr",
          "soviet union",
          "union"
        ],
        "weight": 34
      },
      {
        "label": "Belgium",
        "aliases": [
          "belgium"
        ],
        "weight": 22
      },
      {
        "label": "Czech Republic",
        "aliases": [
          "czechia",
          "czech republic",
          "republic"
        ],
        "weight": 28
      },
      {
        "label": "Russia",
        "aliases": [
          "russia"
        ],
        "weight": 30
      },
      {
        "label": "Yugoslavia",
        "aliases": [
          "yugoslavia"
        ],
        "weight": 36
      },
      {
        "label": "Croatia",
        "aliases": [
          "croatia"
        ],
        "weight": 25
      },
      {
        "label": "Sweden",
        "aliases": [
          "sweden"
        ],
        "weight": 29
      },
      {
        "label": "Hungary",
        "aliases": [
          "hungary"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "afcon-winner",
    "prompt": "Name a nation that has won the Africa Cup of Nations.",
    "answers": [
      {
        "label": "Egypt",
        "aliases": [
          "egypt"
        ],
        "weight": 8
      },
      {
        "label": "Cameroon",
        "aliases": [
          "cameroon"
        ],
        "weight": 10
      },
      {
        "label": "Ghana",
        "aliases": [
          "ghana"
        ],
        "weight": 12
      },
      {
        "label": "Nigeria",
        "aliases": [
          "nigeria"
        ],
        "weight": 11
      },
      {
        "label": "Ivory Coast",
        "aliases": [
          "cote divoire",
          "cote d'ivoire",
          "ivory coast",
          "coast"
        ],
        "weight": 14
      },
      {
        "label": "Algeria",
        "aliases": [
          "algeria"
        ],
        "weight": 16
      },
      {
        "label": "Senegal",
        "aliases": [
          "senegal"
        ],
        "weight": 15
      },
      {
        "label": "Zambia",
        "aliases": [
          "zambia"
        ],
        "weight": 24
      },
      {
        "label": "DR Congo",
        "aliases": [
          "congo",
          "zaire",
          "dr congo"
        ],
        "weight": 26
      },
      {
        "label": "South Africa",
        "aliases": [
          "south africa",
          "africa"
        ],
        "weight": 22
      },
      {
        "label": "Tunisia",
        "aliases": [
          "tunisia"
        ],
        "weight": 20
      },
      {
        "label": "Morocco",
        "aliases": [
          "morocco"
        ],
        "weight": 18
      },
      {
        "label": "Ethiopia",
        "aliases": [
          "ethiopia"
        ],
        "weight": 30
      },
      {
        "label": "Sudan",
        "aliases": [
          "sudan"
        ],
        "weight": 32
      },
      {
        "label": "Mali",
        "aliases": [
          "mali"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "copa-america-finalist",
    "prompt": "Name a nation that has reached a Copa America final.",
    "answers": [
      {
        "label": "Argentina",
        "aliases": [
          "argentina"
        ],
        "weight": 8
      },
      {
        "label": "Uruguay",
        "aliases": [
          "uruguay"
        ],
        "weight": 10
      },
      {
        "label": "Brazil",
        "aliases": [
          "brazil"
        ],
        "weight": 9
      },
      {
        "label": "Chile",
        "aliases": [
          "chile"
        ],
        "weight": 18
      },
      {
        "label": "Paraguay",
        "aliases": [
          "paraguay"
        ],
        "weight": 22
      },
      {
        "label": "Peru",
        "aliases": [
          "peru"
        ],
        "weight": 24
      },
      {
        "label": "Colombia",
        "aliases": [
          "colombia"
        ],
        "weight": 20
      },
      {
        "label": "Bolivia",
        "aliases": [
          "bolivia"
        ],
        "weight": 28
      },
      {
        "label": "Mexico",
        "aliases": [
          "mexico"
        ],
        "weight": 16
      },
      {
        "label": "United States",
        "aliases": [
          "usa",
          "united states",
          "states"
        ],
        "weight": 26
      },
      {
        "label": "Honduras",
        "aliases": [
          "honduras"
        ],
        "weight": 34
      },
      {
        "label": "Costa Rica",
        "aliases": [
          "costa rica",
          "rica"
        ],
        "weight": 32
      },
      {
        "label": "Ecuador",
        "aliases": [
          "ecuador"
        ],
        "weight": 30
      },
      {
        "label": "Venezuela",
        "aliases": [
          "venezuela"
        ],
        "weight": 36
      },
      {
        "label": "Panama",
        "aliases": [
          "panama"
        ],
        "weight": 38
      },
      {
        "label": "Japan",
        "aliases": [
          "japan"
        ],
        "weight": 40
      },
      {
        "label": "Qatar",
        "aliases": [
          "qatar"
        ],
        "weight": 42
      }
    ]
  },
  {
    "id": "laliga-winner",
    "prompt": "Name a club that has won La Liga.",
    "answers": [
      {
        "label": "Real Madrid",
        "aliases": [
          "madrid",
          "real",
          "real madrid"
        ],
        "weight": 8
      },
      {
        "label": "Barcelona",
        "aliases": [
          "barca",
          "barcelona"
        ],
        "weight": 9
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atleti",
          "atletico madrid",
          "madrid"
        ],
        "weight": 12
      },
      {
        "label": "Athletic Club",
        "aliases": [
          "athletic bilbao",
          "bilbao",
          "athletic club",
          "club"
        ],
        "weight": 18
      },
      {
        "label": "Valencia",
        "aliases": [
          "valencia"
        ],
        "weight": 16
      },
      {
        "label": "Real Sociedad",
        "aliases": [
          "la real",
          "sociedad",
          "real sociedad"
        ],
        "weight": 20
      },
      {
        "label": "Sevilla",
        "aliases": [
          "sevilla"
        ],
        "weight": 22
      },
      {
        "label": "Deportivo La Coruna",
        "aliases": [
          "deportivo",
          "depor",
          "deportivo la coruna",
          "coruna"
        ],
        "weight": 26
      },
      {
        "label": "Real Betis",
        "aliases": [
          "betis",
          "real betis"
        ],
        "weight": 28
      },
      {
        "label": "Real Oviedo",
        "aliases": [
          "oviedo",
          "real oviedo"
        ],
        "weight": 40
      },
      {
        "label": "Racing Santander",
        "aliases": [
          "racing",
          "racing santander",
          "santander"
        ],
        "weight": 38
      },
      {
        "label": "Sporting Gijon",
        "aliases": [
          "gijon",
          "sporting gijon"
        ],
        "weight": 36
      },
      {
        "label": "Mallorca",
        "aliases": [
          "mallorca"
        ],
        "weight": 34
      },
      {
        "label": "Villarreal",
        "aliases": [
          "villarreal"
        ],
        "weight": 32
      },
      {
        "label": "Osasuna",
        "aliases": [
          "osasuna"
        ],
        "weight": 35
      }
    ]
  },
  {
    "id": "serie-a-winner",
    "prompt": "Name a club that has won Serie A.",
    "answers": [
      {
        "label": "Juventus",
        "aliases": [
          "juve",
          "juventus"
        ],
        "weight": 8
      },
      {
        "label": "Inter Milan",
        "aliases": [
          "inter",
          "inter milan",
          "milan"
        ],
        "weight": 10
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan",
          "ac milan"
        ],
        "weight": 11
      },
      {
        "label": "Roma",
        "aliases": [
          "as roma",
          "roma"
        ],
        "weight": 18
      },
      {
        "label": "Lazio",
        "aliases": [
          "lazio"
        ],
        "weight": 20
      },
      {
        "label": "Napoli",
        "aliases": [
          "napoli"
        ],
        "weight": 14
      },
      {
        "label": "Fiorentina",
        "aliases": [
          "fiorentina"
        ],
        "weight": 24
      },
      {
        "label": "Torino",
        "aliases": [
          "torino"
        ],
        "weight": 26
      },
      {
        "label": "Bologna",
        "aliases": [
          "bologna"
        ],
        "weight": 22
      },
      {
        "label": "Genoa",
        "aliases": [
          "genoa"
        ],
        "weight": 30
      },
      {
        "label": "Sampdoria",
        "aliases": [
          "sampdoria"
        ],
        "weight": 28
      },
      {
        "label": "Cagliari",
        "aliases": [
          "cagliari"
        ],
        "weight": 32
      },
      {
        "label": "Hellas Verona",
        "aliases": [
          "verona",
          "hellas verona"
        ],
        "weight": 34
      },
      {
        "label": "Pro Vercelli",
        "aliases": [
          "pro vercelli",
          "vercelli"
        ],
        "weight": 40
      },
      {
        "label": "Casale",
        "aliases": [
          "casale"
        ],
        "weight": 42
      },
      {
        "label": "Novese",
        "aliases": [
          "novese"
        ],
        "weight": 44
      }
    ]
  },
  {
    "id": "bundesliga-winner",
    "prompt": "Name a club that has won the Bundesliga.",
    "answers": [
      {
        "label": "Bayern Munich",
        "aliases": [
          "bayern",
          "bayern munich",
          "munich"
        ],
        "weight": 8
      },
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb",
          "borussia dortmund"
        ],
        "weight": 12
      },
      {
        "label": "Borussia Monchengladbach",
        "aliases": [
          "gladbach",
          "borussia monchengladbach",
          "monchengladbach"
        ],
        "weight": 18
      },
      {
        "label": "Werder Bremen",
        "aliases": [
          "bremen",
          "werder bremen"
        ],
        "weight": 20
      },
      {
        "label": "Hamburger SV",
        "aliases": [
          "hamburg",
          "hsv",
          "hamburger sv"
        ],
        "weight": 22
      },
      {
        "label": "VfB Stuttgart",
        "aliases": [
          "stuttgart",
          "vfb stuttgart"
        ],
        "weight": 24
      },
      {
        "label": "FC Kaiserslautern",
        "aliases": [
          "kaiserslautern",
          "fc kaiserslautern"
        ],
        "weight": 26
      },
      {
        "label": "FC Koln",
        "aliases": [
          "koln",
          "cologne",
          "fc koln"
        ],
        "weight": 28
      },
      {
        "label": "Wolfsburg",
        "aliases": [
          "vfl wolfsburg",
          "wolfsburg"
        ],
        "weight": 30
      },
      {
        "label": "RB Leipzig",
        "aliases": [
          "leipzig",
          "rb leipzig"
        ],
        "weight": 32
      },
      {
        "label": "Bayer Leverkusen",
        "aliases": [
          "leverkusen",
          "bayer leverkusen"
        ],
        "weight": 14
      },
      {
        "label": "Eintracht Braunschweig",
        "aliases": [
          "braunschweig",
          "eintracht braunschweig"
        ],
        "weight": 36
      },
      {
        "label": "TSV 1860 Munich",
        "aliases": [
          "1860",
          "tsv 1860 munich",
          "munich"
        ],
        "weight": 38
      },
      {
        "label": "Nurnberg",
        "aliases": [
          "nuremberg",
          "nurnberg"
        ],
        "weight": 34
      },
      {
        "label": "Schalke 04",
        "aliases": [
          "schalke",
          "schalke 04"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "ligue1-winner",
    "prompt": "Name a club that has won Ligue 1.",
    "answers": [
      {
        "label": "Paris Saint-Germain",
        "aliases": [
          "psg",
          "paris",
          "paris saint-germain",
          "saint-germain"
        ],
        "weight": 8
      },
      {
        "label": "AS Monaco",
        "aliases": [
          "monaco",
          "as monaco"
        ],
        "weight": 12
      },
      {
        "label": "Olympique Lyonnais",
        "aliases": [
          "lyon",
          "ol",
          "olympique lyonnais",
          "lyonnais"
        ],
        "weight": 14
      },
      {
        "label": "Olympique de Marseille",
        "aliases": [
          "marseille",
          "om",
          "olympique de marseille"
        ],
        "weight": 10
      },
      {
        "label": "Nantes",
        "aliases": [
          "fc nantes",
          "nantes"
        ],
        "weight": 22
      },
      {
        "label": "Bordeaux",
        "aliases": [
          "bordeaux"
        ],
        "weight": 24
      },
      {
        "label": "Saint-Etienne",
        "aliases": [
          "st etienne",
          "saint-etienne"
        ],
        "weight": 20
      },
      {
        "label": "Lille",
        "aliases": [
          "losc",
          "lille"
        ],
        "weight": 16
      },
      {
        "label": "Montpellier",
        "aliases": [
          "montpellier"
        ],
        "weight": 26
      },
      {
        "label": "Lens",
        "aliases": [
          "rc lens",
          "lens"
        ],
        "weight": 18
      },
      {
        "label": "Auxerre",
        "aliases": [
          "auxerre"
        ],
        "weight": 28
      },
      {
        "label": "Reims",
        "aliases": [
          "reims"
        ],
        "weight": 30
      },
      {
        "label": "Nice",
        "aliases": [
          "ogc nice",
          "nice"
        ],
        "weight": 32
      },
      {
        "label": "Strasbourg",
        "aliases": [
          "strasbourg"
        ],
        "weight": 34
      },
      {
        "label": "Sochaux",
        "aliases": [
          "sochaux"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "eredivisie-winner",
    "prompt": "Name a club that has won the Eredivisie.",
    "answers": [
      {
        "label": "Ajax",
        "aliases": [
          "ajax"
        ],
        "weight": 8
      },
      {
        "label": "PSV Eindhoven",
        "aliases": [
          "psv",
          "psv eindhoven",
          "eindhoven"
        ],
        "weight": 10
      },
      {
        "label": "Feyenoord",
        "aliases": [
          "feyenoord"
        ],
        "weight": 12
      },
      {
        "label": "AZ Alkmaar",
        "aliases": [
          "az",
          "az alkmaar",
          "alkmaar"
        ],
        "weight": 20
      },
      {
        "label": "FC Twente",
        "aliases": [
          "twente",
          "fc twente"
        ],
        "weight": 24
      },
      {
        "label": "Sparta Rotterdam",
        "aliases": [
          "sparta",
          "sparta rotterdam",
          "rotterdam"
        ],
        "weight": 36
      },
      {
        "label": "Go Ahead Eagles",
        "aliases": [
          "go ahead",
          "go ahead eagles",
          "eagles"
        ],
        "weight": 38
      },
      {
        "label": "Willem II",
        "aliases": [
          "willem ii"
        ],
        "weight": 34
      },
      {
        "label": "Roda JC",
        "aliases": [
          "roda",
          "roda jc"
        ],
        "weight": 32
      },
      {
        "label": "FC Utrecht",
        "aliases": [
          "utrecht",
          "fc utrecht"
        ],
        "weight": 30
      },
      {
        "label": "Vitesse",
        "aliases": [
          "vitesse"
        ],
        "weight": 33
      },
      {
        "label": "PEC Zwolle",
        "aliases": [
          "zwolle",
          "pec zwolle"
        ],
        "weight": 35
      },
      {
        "label": "Heracles Almelo",
        "aliases": [
          "heracles",
          "heracles almelo",
          "almelo"
        ],
        "weight": 37
      },
      {
        "label": "De Graafschap",
        "aliases": [
          "de graafschap",
          "graafschap"
        ],
        "weight": 39
      },
      {
        "label": "ADO Den Haag",
        "aliases": [
          "den haag",
          "ado den haag",
          "haag"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "scottish-league-winner",
    "prompt": "Name a club that has won the Scottish league title.",
    "answers": [
      {
        "label": "Celtic",
        "aliases": [
          "celtic"
        ],
        "weight": 8
      },
      {
        "label": "Rangers",
        "aliases": [
          "rangers"
        ],
        "weight": 9
      },
      {
        "label": "Aberdeen",
        "aliases": [
          "aberdeen"
        ],
        "weight": 18
      },
      {
        "label": "Hearts",
        "aliases": [
          "heart of midlothian",
          "hearts"
        ],
        "weight": 22
      },
      {
        "label": "Hibernian",
        "aliases": [
          "hibs",
          "hibernian"
        ],
        "weight": 24
      },
      {
        "label": "Kilmarnock",
        "aliases": [
          "kilmarnock"
        ],
        "weight": 28
      },
      {
        "label": "Dundee",
        "aliases": [
          "dundee"
        ],
        "weight": 30
      },
      {
        "label": "Motherwell",
        "aliases": [
          "motherwell"
        ],
        "weight": 32
      },
      {
        "label": "Dumbarton",
        "aliases": [
          "dumbarton"
        ],
        "weight": 36
      },
      {
        "label": "Third Lanark",
        "aliases": [
          "third lanark",
          "lanark"
        ],
        "weight": 38
      },
      {
        "label": "Dundee United",
        "aliases": [
          "dundee utd",
          "dundee united",
          "united"
        ],
        "weight": 26
      },
      {
        "label": "Greenock Morton",
        "aliases": [
          "morton",
          "greenock morton"
        ],
        "weight": 34
      },
      {
        "label": "St Mirren",
        "aliases": [
          "saint mirren",
          "st mirren",
          "mirren"
        ],
        "weight": 33
      },
      {
        "label": "Partick Thistle",
        "aliases": [
          "partick",
          "partick thistle",
          "thistle"
        ],
        "weight": 35
      },
      {
        "label": "Falkirk",
        "aliases": [
          "falkirk"
        ],
        "weight": 37
      }
    ]
  },
  {
    "id": "england-100-caps",
    "prompt": "Name an England men's player with 100 or more caps.",
    "answers": [
      {
        "label": "Peter Shilton",
        "aliases": [
          "shilton",
          "peter shilton"
        ],
        "weight": 12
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
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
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
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 18
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "cole",
          "ashley cole"
        ],
        "weight": 20
      },
      {
        "label": "Bobby Moore",
        "aliases": [
          "moore",
          "bobby moore"
        ],
        "weight": 22
      },
      {
        "label": "Bobby Charlton",
        "aliases": [
          "charlton",
          "bobby charlton"
        ],
        "weight": 15
      },
      {
        "label": "Billy Wright",
        "aliases": [
          "wright",
          "billy wright"
        ],
        "weight": 24
      },
      {
        "label": "Bryan Robson",
        "aliases": [
          "robson",
          "bryan robson"
        ],
        "weight": 26
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 19
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry",
          "john terry"
        ],
        "weight": 21
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 23
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "neville",
          "gary neville"
        ],
        "weight": 28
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
        "label": "Jordan Henderson",
        "aliases": [
          "henderson",
          "jordan henderson"
        ],
        "weight": 30
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 27
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "walker",
          "kyle walker"
        ],
        "weight": 29
      },
      {
        "label": "Jordan Pickford",
        "aliases": [
          "pickford",
          "jordan pickford"
        ],
        "weight": 31
      },
      {
        "label": "Declan Rice",
        "aliases": [
          "rice",
          "declan rice"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "england-10-goals",
    "prompt": "Name a player who has scored 10 or more goals for England.",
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
        "weight": 10
      },
      {
        "label": "Bobby Charlton",
        "aliases": [
          "charlton",
          "bobby charlton"
        ],
        "weight": 18
      },
      {
        "label": "Gary Lineker",
        "aliases": [
          "lineker",
          "gary lineker"
        ],
        "weight": 16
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
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 14
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 22
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard",
          "steven gerrard"
        ],
        "weight": 24
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 26
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 28
      },
      {
        "label": "Marcus Rashford",
        "aliases": [
          "rashford",
          "marcus rashford"
        ],
        "weight": 30
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe",
          "jermain defoe"
        ],
        "weight": 40
      },
      {
        "label": "Peter Crouch",
        "aliases": [
          "crouch",
          "peter crouch"
        ],
        "weight": 35
      },
      {
        "label": "Tom Finney",
        "aliases": [
          "finney",
          "tom finney"
        ],
        "weight": 42
      },
      {
        "label": "Nat Lofthouse",
        "aliases": [
          "lofthouse",
          "nat lofthouse"
        ],
        "weight": 44
      },
      {
        "label": "Jimmy Greaves",
        "aliases": [
          "greaves",
          "jimmy greaves"
        ],
        "weight": 19
      },
      {
        "label": "Geoff Hurst",
        "aliases": [
          "hurst",
          "geoff hurst"
        ],
        "weight": 25
      },
      {
        "label": "Kevin Keegan",
        "aliases": [
          "keegan",
          "kevin keegan"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "arsenal-invincibles",
    "prompt": "Name a player from Arsenal's Invincibles squad.",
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
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp",
          "dennis bergkamp"
        ],
        "weight": 14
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
        "label": "Ashley Cole",
        "aliases": [
          "ash cole",
          "ashley cole",
          "cole"
        ],
        "weight": 22
      },
      {
        "label": "Freddie Ljungberg",
        "aliases": [
          "ljungberg",
          "freddie ljungberg"
        ],
        "weight": 26
      },
      {
        "label": "Jens Lehmann",
        "aliases": [
          "lehmann",
          "jens lehmann"
        ],
        "weight": 24
      },
      {
        "label": "Gilberto Silva",
        "aliases": [
          "gilberto",
          "gilberto silva",
          "silva"
        ],
        "weight": 30
      },
      {
        "label": "Kolo Toure",
        "aliases": [
          "toure",
          "kolo toure"
        ],
        "weight": 28
      },
      {
        "label": "Lauren",
        "aliases": [
          "lauren"
        ],
        "weight": 40
      },
      {
        "label": "Ray Parlour",
        "aliases": [
          "parlour",
          "ray parlour"
        ],
        "weight": 35
      },
      {
        "label": "Edu",
        "aliases": [
          "edu"
        ],
        "weight": 38
      },
      {
        "label": "Nwankwo Kanu",
        "aliases": [
          "kanu",
          "nwankwo kanu"
        ],
        "weight": 36
      },
      {
        "label": "Jose Antonio Reyes",
        "aliases": [
          "reyes",
          "jose antonio reyes"
        ],
        "weight": 34
      },
      {
        "label": "Gael Clichy",
        "aliases": [
          "clichy",
          "gael clichy"
        ],
        "weight": 32
      },
      {
        "label": "Pascal Cygan",
        "aliases": [
          "cygan",
          "pascal cygan"
        ],
        "weight": 42
      },
      {
        "label": "David Seaman",
        "aliases": [
          "seaman",
          "david seaman"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "ucl-winner-since-2020",
    "prompt": "Name a player who has won the Champions League since 2020.",
    "answers": [
      {
        "label": "Vinicius Junior",
        "aliases": [
          "vinicius jr",
          "vini jr",
          "vinicius",
          "vinicius junior",
          "junior"
        ],
        "weight": 12
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 14
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 16
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "kroos",
          "toni kroos"
        ],
        "weight": 18
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois",
          "thibaut courtois"
        ],
        "weight": 20
      },
      {
        "label": "Federico Valverde",
        "aliases": [
          "valverde",
          "federico valverde"
        ],
        "weight": 28
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodrigo hernandez",
          "rodri"
        ],
        "weight": 15
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden",
          "phil foden"
        ],
        "weight": 18
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland",
          "erling haaland"
        ],
        "weight": 10
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb",
          "kevin de bruyne",
          "bruyne"
        ],
        "weight": 16
      },
      {
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo",
          "bernardo silva",
          "silva"
        ],
        "weight": 24
      },
      {
        "label": "Jude Bellingham",
        "aliases": [
          "bellingham",
          "jude bellingham"
        ],
        "weight": 14
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 22
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "vvd",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 25
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent",
          "taa",
          "trent alexander-arnold",
          "alexander-arnold"
        ],
        "weight": 30
      },
      {
        "label": "Eduardo Camavinga",
        "aliases": [
          "camavinga",
          "eduardo camavinga"
        ],
        "weight": 40
      },
      {
        "label": "Aurelien Tchouameni",
        "aliases": [
          "tchouameni",
          "aurelien tchouameni"
        ],
        "weight": 42
      },
      {
        "label": "Antonio Rudiger",
        "aliases": [
          "rudiger",
          "antonio rudiger"
        ],
        "weight": 35
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan",
          "ilkay gundogan"
        ],
        "weight": 32
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish",
          "jack grealish"
        ],
        "weight": 38
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "n'golo kante"
        ],
        "weight": 27
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "thiago silva",
          "silva"
        ],
        "weight": 36
      },
      {
        "label": "Ederson",
        "aliases": [
          "ederson"
        ],
        "weight": 33
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker",
          "alisson"
        ],
        "weight": 29
      },
      {
        "label": "Rodrygo",
        "aliases": [
          "rodrygo"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "chelsea-pl-winner",
    "prompt": "Name a player who has won the Premier League with Chelsea.",
    "answers": [
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 10
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry",
          "john terry"
        ],
        "weight": 12
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 14
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech"
        ],
        "weight": 18
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ash cole",
          "ashley cole",
          "cole"
        ],
        "weight": 28
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "n'golo kante"
        ],
        "weight": 16
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "hazard",
          "eden hazard"
        ],
        "weight": 15
      },
      {
        "label": "Diego Costa",
        "aliases": [
          "costa",
          "diego costa"
        ],
        "weight": 30
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 32
      },
      {
        "label": "Oscar",
        "aliases": [
          "oscar"
        ],
        "weight": 45
      },
      {
        "label": "Willian",
        "aliases": [
          "willian"
        ],
        "weight": 40
      },
      {
        "label": "Gary Cahill",
        "aliases": [
          "cahill",
          "gary cahill"
        ],
        "weight": 35
      },
      {
        "label": "Branislav Ivanovic",
        "aliases": [
          "ivanovic",
          "branislav ivanovic"
        ],
        "weight": 38
      },
      {
        "label": "Michael Essien",
        "aliases": [
          "essien",
          "michael essien"
        ],
        "weight": 36
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 42
      },
      {
        "label": "Ricardo Carvalho",
        "aliases": [
          "carvalho",
          "ricardo carvalho"
        ],
        "weight": 34
      },
      {
        "label": "Joe Cole",
        "aliases": [
          "joe cole",
          "cole"
        ],
        "weight": 33
      },
      {
        "label": "Florent Malouda",
        "aliases": [
          "malouda",
          "florent malouda"
        ],
        "weight": 37
      },
      {
        "label": "David Luiz",
        "aliases": [
          "luiz",
          "david luiz"
        ],
        "weight": 39
      }
    ]
  },
  {
    "id": "man-city-pl-winner",
    "prompt": "Name a player who has won the Premier League with Manchester City.",
    "answers": [
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb",
          "kevin de bruyne",
          "bruyne"
        ],
        "weight": 8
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
        "label": "Vincent Kompany",
        "aliases": [
          "kompany",
          "vincent kompany"
        ],
        "weight": 14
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
          "toure",
          "yaya toure"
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
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo",
          "bernardo silva",
          "silva"
        ],
        "weight": 20
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden",
          "phil foden"
        ],
        "weight": 15
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodri"
        ],
        "weight": 13
      },
      {
        "label": "Ederson",
        "aliases": [
          "ederson"
        ],
        "weight": 22
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "walker",
          "kyle walker"
        ],
        "weight": 24
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan",
          "ilkay gundogan"
        ],
        "weight": 19
      },
      {
        "label": "Fernandinho",
        "aliases": [
          "fernandinho"
        ],
        "weight": 26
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
        "label": "Erling Haaland",
        "aliases": [
          "haaland",
          "erling haaland"
        ],
        "weight": 11
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish",
          "jack grealish"
        ],
        "weight": 28
      },
      {
        "label": "John Stones",
        "aliases": [
          "stones",
          "john stones"
        ],
        "weight": 25
      },
      {
        "label": "Riyad Mahrez",
        "aliases": [
          "mahrez",
          "riyad mahrez"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "goalkeeper-ucl",
    "prompt": "Name a goalkeeper who has won the Champions League.",
    "answers": [
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas",
          "iker casillas"
        ],
        "weight": 12
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer",
          "manuel neuer"
        ],
        "weight": 14
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois",
          "thibaut courtois"
        ],
        "weight": 16
      },
      {
        "label": "Keylor Navas",
        "aliases": [
          "navas",
          "keylor navas"
        ],
        "weight": 22
      },
      {
        "label": "Ederson",
        "aliases": [
          "ederson"
        ],
        "weight": 20
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker",
          "alisson"
        ],
        "weight": 18
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech"
        ],
        "weight": 24
      },
      {
        "label": "Oliver Kahn",
        "aliases": [
          "kahn",
          "oliver kahn"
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
        "weight": 26
      },
      {
        "label": "Dida",
        "aliases": [
          "dida"
        ],
        "weight": 35
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "valdes",
          "victor valdes"
        ],
        "weight": 30
      },
      {
        "label": "Jerzy Dudek",
        "aliases": [
          "dudek",
          "jerzy dudek"
        ],
        "weight": 32
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "reina",
          "pepe reina"
        ],
        "weight": 34
      },
      {
        "label": "Santiago Canizares",
        "aliases": [
          "canizares",
          "santiago canizares"
        ],
        "weight": 45
      },
      {
        "label": "Vitor Baia",
        "aliases": [
          "baia",
          "vitor baia"
        ],
        "weight": 36
      },
      {
        "label": "Fabien Barthez",
        "aliases": [
          "barthez",
          "fabien barthez"
        ],
        "weight": 38
      },
      {
        "label": "Hans-Jorg Butt",
        "aliases": [
          "butt",
          "hans-jorg butt"
        ],
        "weight": 40
      }
    ]
  },
  {
    "id": "world-cup-golden-boot",
    "prompt": "Name a player who has won the World Cup Golden Boot.",
    "answers": [
      {
        "label": "Just Fontaine",
        "aliases": [
          "fontaine",
          "just fontaine"
        ],
        "weight": 18
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller",
          "gerd muller"
        ],
        "weight": 14
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario",
          "ronaldo"
        ],
        "weight": 10
      },
      {
        "label": "Miroslav Klose",
        "aliases": [
          "klose",
          "miroslav klose"
        ],
        "weight": 12
      },
      {
        "label": "James Rodriguez",
        "aliases": [
          "james",
          "james rodriguez",
          "rodriguez"
        ],
        "weight": 16
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 15
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 11
      },
      {
        "label": "Paolo Rossi",
        "aliases": [
          "rossi",
          "paolo rossi"
        ],
        "weight": 20
      },
      {
        "label": "Gary Lineker",
        "aliases": [
          "lineker",
          "gary lineker"
        ],
        "weight": 22
      },
      {
        "label": "Salvatore Schillaci",
        "aliases": [
          "schillaci",
          "salvatore schillaci"
        ],
        "weight": 26
      },
      {
        "label": "Eusebio",
        "aliases": [
          "eusebio"
        ],
        "weight": 25
      },
      {
        "label": "Hristo Stoichkov",
        "aliases": [
          "stoichkov",
          "hristo stoichkov"
        ],
        "weight": 24
      },
      {
        "label": "Davor Suker",
        "aliases": [
          "suker",
          "davor suker"
        ],
        "weight": 28
      },
      {
        "label": "Oleg Salenko",
        "aliases": [
          "salenko",
          "oleg salenko"
        ],
        "weight": 32
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "thomas muller",
          "muller"
        ],
        "weight": 19
      },
      {
        "label": "Guillermo Stabile",
        "aliases": [
          "stabile",
          "guillermo stabile"
        ],
        "weight": 34
      },
      {
        "label": "Sandor Kocsis",
        "aliases": [
          "kocsis",
          "sandor kocsis"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "transfer-record-breaker",
    "prompt": "Name a player who broke the world transfer record.",
    "answers": [
      {
        "label": "Neymar",
        "aliases": [
          "neymar jr",
          "neymar"
        ],
        "weight": 10
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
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
        "weight": 16
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale",
          "gareth bale"
        ],
        "weight": 18
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 24
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zinedine zidane"
        ],
        "weight": 22
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 28
      },
      {
        "label": "Diego Maradona",
        "aliases": [
          "maradona",
          "diego maradona"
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
        "weight": 20
      },
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff",
          "johan cruyff"
        ],
        "weight": 34
      },
      {
        "label": "Jean-Pierre Papin",
        "aliases": [
          "papin",
          "jean-pierre papin"
        ],
        "weight": 36
      },
      {
        "label": "Denilson",
        "aliases": [
          "denilson"
        ],
        "weight": 38
      },
      {
        "label": "Hernan Crespo",
        "aliases": [
          "crespo",
          "hernan crespo"
        ],
        "weight": 30
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon",
          "gianluigi buffon"
        ],
        "weight": 40
      },
      {
        "label": "Pavel Nedved",
        "aliases": [
          "nedved",
          "pavel nedved"
        ],
        "weight": 32
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "club-world-cup",
    "prompt": "Name a club that has won the FIFA Club World Cup.",
    "answers": [
      {
        "label": "Real Madrid",
        "aliases": [
          "madrid",
          "real madrid"
        ],
        "weight": 8
      },
      {
        "label": "Barcelona",
        "aliases": [
          "barca",
          "barcelona"
        ],
        "weight": 10
      },
      {
        "label": "Bayern Munich",
        "aliases": [
          "bayern",
          "bayern munich",
          "munich"
        ],
        "weight": 14
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "united",
          "manchester united"
        ],
        "weight": 16
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 18
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 20
      },
      {
        "label": "Corinthians",
        "aliases": [
          "corinthians"
        ],
        "weight": 24
      },
      {
        "label": "Sao Paulo",
        "aliases": [
          "são paulo",
          "sao paulo",
          "paulo"
        ],
        "weight": 26
      },
      {
        "label": "Internacional",
        "aliases": [
          "internacional"
        ],
        "weight": 28
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "manchester city",
          "city"
        ],
        "weight": 12
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan",
          "ac milan"
        ],
        "weight": 22
      },
      {
        "label": "Flamengo",
        "aliases": [
          "flamengo"
        ],
        "weight": 30
      },
      {
        "label": "Gremio",
        "aliases": [
          "grêmio",
          "gremio"
        ],
        "weight": 32
      },
      {
        "label": "TP Mazembe",
        "aliases": [
          "mazembe",
          "tp mazembe"
        ],
        "weight": 34
      },
      {
        "label": "Auckland City",
        "aliases": [
          "auckland city",
          "city"
        ],
        "weight": 36
      },
      {
        "label": "Sanfrecce Hiroshima",
        "aliases": [
          "hiroshima",
          "sanfrecce hiroshima"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "libertadores-winner",
    "prompt": "Name a club that has won the Copa Libertadores.",
    "answers": [
      {
        "label": "Independiente",
        "aliases": [
          "independiente"
        ],
        "weight": 14
      },
      {
        "label": "Boca Juniors",
        "aliases": [
          "boca",
          "boca juniors",
          "juniors"
        ],
        "weight": 10
      },
      {
        "label": "River Plate",
        "aliases": [
          "river",
          "river plate",
          "plate"
        ],
        "weight": 12
      },
      {
        "label": "Penarol",
        "aliases": [
          "peñarol",
          "penarol"
        ],
        "weight": 18
      },
      {
        "label": "Nacional",
        "aliases": [
          "nacional"
        ],
        "weight": 20
      },
      {
        "label": "Sao Paulo",
        "aliases": [
          "são paulo",
          "sao paulo",
          "paulo"
        ],
        "weight": 16
      },
      {
        "label": "Santos",
        "aliases": [
          "santos"
        ],
        "weight": 22
      },
      {
        "label": "Flamengo",
        "aliases": [
          "flamengo"
        ],
        "weight": 15
      },
      {
        "label": "Palmeiras",
        "aliases": [
          "palmeiras"
        ],
        "weight": 17
      },
      {
        "label": "Gremio",
        "aliases": [
          "grêmio",
          "gremio"
        ],
        "weight": 24
      },
      {
        "label": "Olimpia",
        "aliases": [
          "olimpia"
        ],
        "weight": 28
      },
      {
        "label": "Estudiantes",
        "aliases": [
          "estudiantes"
        ],
        "weight": 26
      },
      {
        "label": "Cruzeiro",
        "aliases": [
          "cruzeiro"
        ],
        "weight": 30
      },
      {
        "label": "Atletico Mineiro",
        "aliases": [
          "atletico mineiro",
          "mineiro"
        ],
        "weight": 25
      },
      {
        "label": "Vasco da Gama",
        "aliases": [
          "vasco",
          "vasco da gama",
          "gama"
        ],
        "weight": 32
      },
      {
        "label": "Fluminense",
        "aliases": [
          "fluminense"
        ],
        "weight": 19
      },
      {
        "label": "Corinthians",
        "aliases": [
          "corinthians"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "ucl-winning-manager",
    "prompt": "Name a manager who has won the Champions League or European Cup.",
    "answers": [
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti",
          "carlo ancelotti"
        ],
        "weight": 8
      },
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep",
          "pep guardiola"
        ],
        "weight": 10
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
        "label": "Sir Alex Ferguson",
        "aliases": [
          "ferguson",
          "saf",
          "sir alex ferguson"
        ],
        "weight": 14
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho",
          "jose mourinho"
        ],
        "weight": 16
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp",
          "jurgen klopp"
        ],
        "weight": 18
      },
      {
        "label": "Bob Paisley",
        "aliases": [
          "paisley",
          "bob paisley"
        ],
        "weight": 20
      },
      {
        "label": "Arrigo Sacchi",
        "aliases": [
          "sacchi",
          "arrigo sacchi"
        ],
        "weight": 24
      },
      {
        "label": "Ottmar Hitzfeld",
        "aliases": [
          "hitzfeld",
          "ottmar hitzfeld"
        ],
        "weight": 26
      },
      {
        "label": "Vicente del Bosque",
        "aliases": [
          "del bosque",
          "vicente del bosque",
          "bosque"
        ],
        "weight": 28
      },
      {
        "label": "Jupp Heynckes",
        "aliases": [
          "heynckes",
          "jupp heynckes"
        ],
        "weight": 22
      },
      {
        "label": "Thomas Tuchel",
        "aliases": [
          "tuchel",
          "thomas tuchel"
        ],
        "weight": 19
      },
      {
        "label": "Rafael Benitez",
        "aliases": [
          "benitez",
          "rafael benitez"
        ],
        "weight": 25
      },
      {
        "label": "Louis van Gaal",
        "aliases": [
          "van gaal",
          "louis van gaal",
          "gaal"
        ],
        "weight": 27
      },
      {
        "label": "Brian Clough",
        "aliases": [
          "clough",
          "brian clough"
        ],
        "weight": 29
      },
      {
        "label": "Helenio Herrera",
        "aliases": [
          "herrera",
          "helenio herrera"
        ],
        "weight": 32
      },
      {
        "label": "Ernst Happel",
        "aliases": [
          "happel",
          "ernst happel"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "pl-manager-of-season",
    "prompt": "Name a winner of the Premier League Manager of the Season award.",
    "answers": [
      {
        "label": "Sir Alex Ferguson",
        "aliases": [
          "ferguson",
          "saf",
          "sir alex ferguson"
        ],
        "weight": 8
      },
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep",
          "pep guardiola"
        ],
        "weight": 10
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho",
          "jose mourinho"
        ],
        "weight": 12
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp",
          "jurgen klopp"
        ],
        "weight": 14
      },
      {
        "label": "Arsene Wenger",
        "aliases": [
          "wenger",
          "arsene wenger"
        ],
        "weight": 16
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish",
          "kenny dalglish"
        ],
        "weight": 20
      },
      {
        "label": "Claudio Ranieri",
        "aliases": [
          "ranieri",
          "claudio ranieri"
        ],
        "weight": 18
      },
      {
        "label": "Antonio Conte",
        "aliases": [
          "conte",
          "antonio conte"
        ],
        "weight": 22
      },
      {
        "label": "Manuel Pellegrini",
        "aliases": [
          "pellegrini",
          "manuel pellegrini"
        ],
        "weight": 24
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti",
          "carlo ancelotti"
        ],
        "weight": 19
      },
      {
        "label": "Mikel Arteta",
        "aliases": [
          "arteta",
          "mikel arteta"
        ],
        "weight": 21
      },
      {
        "label": "Harry Redknapp",
        "aliases": [
          "redknapp",
          "harry redknapp"
        ],
        "weight": 28
      },
      {
        "label": "David Moyes",
        "aliases": [
          "moyes",
          "david moyes"
        ],
        "weight": 30
      },
      {
        "label": "George Burley",
        "aliases": [
          "burley",
          "george burley"
        ],
        "weight": 36
      },
      {
        "label": "Tony Pulis",
        "aliases": [
          "pulis",
          "tony pulis"
        ],
        "weight": 32
      },
      {
        "label": "Alan Pardew",
        "aliases": [
          "pardew",
          "alan pardew"
        ],
        "weight": 34
      },
      {
        "label": "Sam Allardyce",
        "aliases": [
          "allardyce",
          "sam allardyce"
        ],
        "weight": 33
      },
      {
        "label": "Steve McClaren",
        "aliases": [
          "mcclaren",
          "steve mcclaren"
        ],
        "weight": 35
      }
    ]
  },
  {
    "id": "spain-2010",
    "prompt": "Name a player from Spain's 2010 World Cup winning squad.",
    "answers": [
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta",
          "andres iniesta"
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
        "label": "Iker Casillas",
        "aliases": [
          "casillas",
          "iker casillas"
        ],
        "weight": 12
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 14
      },
      {
        "label": "Sergio Ramos",
        "aliases": [
          "ramos",
          "sergio ramos"
        ],
        "weight": 13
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
        "label": "David Villa",
        "aliases": [
          "villa",
          "david villa"
        ],
        "weight": 15
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 18
      },
      {
        "label": "Gerard Pique",
        "aliases": [
          "pique",
          "gerard pique"
        ],
        "weight": 20
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "busquets",
          "sergio busquets"
        ],
        "weight": 19
      },
      {
        "label": "Pedro",
        "aliases": [
          "pedro rodriguez",
          "pedro"
        ],
        "weight": 24
      },
      {
        "label": "David Silva",
        "aliases": [
          "silva",
          "david silva"
        ],
        "weight": 17
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 22
      },
      {
        "label": "Joan Capdevila",
        "aliases": [
          "capdevila",
          "joan capdevila"
        ],
        "weight": 30
      },
      {
        "label": "Jesus Navas",
        "aliases": [
          "navas",
          "jesus navas"
        ],
        "weight": 28
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "valdes",
          "victor valdes"
        ],
        "weight": 32
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "reina",
          "pepe reina"
        ],
        "weight": 34
      },
      {
        "label": "Raul Albiol",
        "aliases": [
          "albiol",
          "raul albiol"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "germany-2014",
    "prompt": "Name a player from Germany's 2014 World Cup winning squad.",
    "answers": [
      {
        "label": "Mario Gotze",
        "aliases": [
          "gotze",
          "mario gotze"
        ],
        "weight": 10
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller",
          "thomas muller"
        ],
        "weight": 8
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer",
          "manuel neuer"
        ],
        "weight": 12
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "özil",
          "mesut ozil"
        ],
        "weight": 16
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "kroos",
          "toni kroos"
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
        "label": "Mats Hummels",
        "aliases": [
          "hummels",
          "mats hummels"
        ],
        "weight": 18
      },
      {
        "label": "Jerome Boateng",
        "aliases": [
          "boateng",
          "jerome boateng"
        ],
        "weight": 20
      },
      {
        "label": "Sami Khedira",
        "aliases": [
          "khedira",
          "sami khedira"
        ],
        "weight": 24
      },
      {
        "label": "Miroslav Klose",
        "aliases": [
          "klose",
          "miroslav klose"
        ],
        "weight": 17
      },
      {
        "label": "Andre Schurrle",
        "aliases": [
          "schurrle",
          "andre schurrle"
        ],
        "weight": 22
      },
      {
        "label": "Per Mertesacker",
        "aliases": [
          "mertesacker",
          "per mertesacker"
        ],
        "weight": 28
      },
      {
        "label": "Julian Draxler",
        "aliases": [
          "draxler",
          "julian draxler"
        ],
        "weight": 29
      },
      {
        "label": "Benedikt Howedes",
        "aliases": [
          "howedes",
          "benedikt howedes"
        ],
        "weight": 32
      },
      {
        "label": "Lukas Podolski",
        "aliases": [
          "podolski",
          "lukas podolski"
        ],
        "weight": 26
      },
      {
        "label": "Mario Gomez",
        "aliases": [
          "gomez",
          "mario gomez"
        ],
        "weight": 30
      },
      {
        "label": "Roman Weidenfeller",
        "aliases": [
          "weidenfeller",
          "roman weidenfeller"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "argentina-2022",
    "prompt": "Name a player from Argentina's 2022 World Cup winning squad.",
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
        "label": "Angel Di Maria",
        "aliases": [
          "di maria",
          "angel di maria",
          "maria"
        ],
        "weight": 12
      },
      {
        "label": "Julian Alvarez",
        "aliases": [
          "alvarez",
          "julian alvarez"
        ],
        "weight": 14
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
        "label": "Enzo Fernandez",
        "aliases": [
          "enzo",
          "enzo fernandes",
          "fernandes",
          "enzo fernandez",
          "fernandez"
        ],
        "weight": 16
      },
      {
        "label": "Alexis Mac Allister",
        "aliases": [
          "mac allister",
          "macallister",
          "alexis mac allister",
          "allister"
        ],
        "weight": 18
      },
      {
        "label": "Rodrigo De Paul",
        "aliases": [
          "de paul",
          "rodrigo de paul",
          "paul"
        ],
        "weight": 20
      },
      {
        "label": "Nicolas Otamendi",
        "aliases": [
          "otamendi",
          "nicolas otamendi"
        ],
        "weight": 22
      },
      {
        "label": "Cristian Romero",
        "aliases": [
          "romero",
          "cuti",
          "cristian romero"
        ],
        "weight": 24
      },
      {
        "label": "Lisandro Martinez",
        "aliases": [
          "lisandro",
          "lisandro martinez",
          "martinez"
        ],
        "weight": 26
      },
      {
        "label": "Nahuel Molina",
        "aliases": [
          "molina",
          "nahuel molina"
        ],
        "weight": 28
      },
      {
        "label": "Lautaro Martinez",
        "aliases": [
          "lautaro",
          "lautaro martinez",
          "martinez"
        ],
        "weight": 19
      },
      {
        "label": "Paulo Dybala",
        "aliases": [
          "dybala",
          "paulo dybala"
        ],
        "weight": 27
      },
      {
        "label": "Gonzalo Montiel",
        "aliases": [
          "montiel",
          "gonzalo montiel"
        ],
        "weight": 29
      },
      {
        "label": "Leandro Paredes",
        "aliases": [
          "paredes",
          "leandro paredes"
        ],
        "weight": 31
      },
      {
        "label": "Marcos Acuna",
        "aliases": [
          "acuna",
          "marcos acuna"
        ],
        "weight": 33
      },
      {
        "label": "Nicolas Tagliafico",
        "aliases": [
          "tagliafico",
          "nicolas tagliafico"
        ],
        "weight": 35
      },
      {
        "label": "German Pezzella",
        "aliases": [
          "pezzella",
          "german pezzella"
        ],
        "weight": 37
      }
    ]
  },
  {
    "id": "france-2018",
    "prompt": "Name a player from France's 2018 World Cup winning squad.",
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
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann",
          "antoine griezmann"
        ],
        "weight": 10
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "pogba",
          "paul pogba"
        ],
        "weight": 12
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "n'golo kante"
        ],
        "weight": 14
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
        "label": "Olivier Giroud",
        "aliases": [
          "giroud",
          "olivier giroud"
        ],
        "weight": 18
      },
      {
        "label": "Raphael Varane",
        "aliases": [
          "varane",
          "raphael varane"
        ],
        "weight": 20
      },
      {
        "label": "Samuel Umtiti",
        "aliases": [
          "umtiti",
          "samuel umtiti"
        ],
        "weight": 24
      },
      {
        "label": "Blaise Matuidi",
        "aliases": [
          "matuidi",
          "blaise matuidi"
        ],
        "weight": 26
      },
      {
        "label": "Lucas Hernandez",
        "aliases": [
          "hernandez",
          "lucas hernandez"
        ],
        "weight": 28
      },
      {
        "label": "Benjamin Pavard",
        "aliases": [
          "pavard",
          "benjamin pavard"
        ],
        "weight": 22
      },
      {
        "label": "Ousmane Dembele",
        "aliases": [
          "dembele",
          "ousmane dembele"
        ],
        "weight": 30
      },
      {
        "label": "Corentin Tolisso",
        "aliases": [
          "tolisso",
          "corentin tolisso"
        ],
        "weight": 32
      },
      {
        "label": "Steven Nzonzi",
        "aliases": [
          "nzonzi",
          "steven nzonzi"
        ],
        "weight": 34
      },
      {
        "label": "Presnel Kimpembe",
        "aliases": [
          "kimpembe",
          "presnel kimpembe"
        ],
        "weight": 36
      },
      {
        "label": "Djibril Sidibe",
        "aliases": [
          "sidibe",
          "djibril sidibe"
        ],
        "weight": 38
      },
      {
        "label": "Thomas Lemar",
        "aliases": [
          "lemar",
          "thomas lemar"
        ],
        "weight": 35
      },
      {
        "label": "Florian Thauvin",
        "aliases": [
          "thauvin",
          "florian thauvin"
        ],
        "weight": 37
      }
    ]
  },
  {
    "id": "france-1998",
    "prompt": "Name a player from France's 1998 World Cup winning squad.",
    "answers": [
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zizou",
          "zinedine zidane"
        ],
        "weight": 8
      },
      {
        "label": "Didier Deschamps",
        "aliases": [
          "deschamps",
          "didier deschamps"
        ],
        "weight": 12
      },
      {
        "label": "Lilian Thuram",
        "aliases": [
          "thuram",
          "lilian thuram"
        ],
        "weight": 14
      },
      {
        "label": "Marcel Desailly",
        "aliases": [
          "desailly",
          "marcel desailly"
        ],
        "weight": 16
      },
      {
        "label": "Fabien Barthez",
        "aliases": [
          "barthez",
          "fabien barthez"
        ],
        "weight": 18
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 10
      },
      {
        "label": "David Trezeguet",
        "aliases": [
          "trezeguet",
          "david trezeguet"
        ],
        "weight": 20
      },
      {
        "label": "Emmanuel Petit",
        "aliases": [
          "petit",
          "emmanuel petit"
        ],
        "weight": 22
      },
      {
        "label": "Youri Djorkaeff",
        "aliases": [
          "djorkaeff",
          "youri djorkaeff"
        ],
        "weight": 24
      },
      {
        "label": "Robert Pires",
        "aliases": [
          "pires",
          "robert pires"
        ],
        "weight": 26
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
        "label": "Laurent Blanc",
        "aliases": [
          "blanc",
          "laurent blanc"
        ],
        "weight": 21
      },
      {
        "label": "Bixente Lizarazu",
        "aliases": [
          "lizarazu",
          "bixente lizarazu"
        ],
        "weight": 28
      },
      {
        "label": "Frank Leboeuf",
        "aliases": [
          "leboeuf",
          "frank leboeuf"
        ],
        "weight": 30
      },
      {
        "label": "Christian Karembeu",
        "aliases": [
          "karembeu",
          "christian karembeu"
        ],
        "weight": 32
      },
      {
        "label": "Alain Boghossian",
        "aliases": [
          "boghossian",
          "alain boghossian"
        ],
        "weight": 34
      },
      {
        "label": "Bernard Lama",
        "aliases": [
          "lama",
          "bernard lama"
        ],
        "weight": 38
      },
      {
        "label": "Vincent Candela",
        "aliases": [
          "candela",
          "vincent candela"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "brazil-2002",
    "prompt": "Name a player from Brazil's 2002 World Cup winning squad.",
    "answers": [
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario",
          "ronaldo"
        ],
        "weight": 8
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 10
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 12
      },
      {
        "label": "Cafu",
        "aliases": [
          "cafu"
        ],
        "weight": 14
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
        "label": "Gilberto Silva",
        "aliases": [
          "gilberto",
          "gilberto silva",
          "silva"
        ],
        "weight": 22
      },
      {
        "label": "Lucio",
        "aliases": [
          "lucio"
        ],
        "weight": 20
      },
      {
        "label": "Kleberson",
        "aliases": [
          "kleberson"
        ],
        "weight": 32
      },
      {
        "label": "Edmilson",
        "aliases": [
          "edmilson"
        ],
        "weight": 33
      },
      {
        "label": "Juninho Paulista",
        "aliases": [
          "juninho",
          "juninho paulista",
          "paulista"
        ],
        "weight": 26
      },
      {
        "label": "Denilson",
        "aliases": [
          "denilson"
        ],
        "weight": 31
      },
      {
        "label": "Marcos",
        "aliases": [
          "marcos"
        ],
        "weight": 30
      },
      {
        "label": "Roque Junior",
        "aliases": [
          "roque jr",
          "roque junior",
          "junior"
        ],
        "weight": 34
      },
      {
        "label": "Anderson Polga",
        "aliases": [
          "polga",
          "anderson polga"
        ],
        "weight": 36
      },
      {
        "label": "Belletti",
        "aliases": [
          "belletti"
        ],
        "weight": 35
      },
      {
        "label": "Ricardinho",
        "aliases": [
          "ricardinho"
        ],
        "weight": 37
      },
      {
        "label": "Dida",
        "aliases": [
          "dida"
        ],
        "weight": 29
      },
      {
        "label": "Vampeta",
        "aliases": [
          "vampeta"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "england-1966",
    "prompt": "Name a player from England's 1966 World Cup winning squad.",
    "answers": [
      {
        "label": "Bobby Moore",
        "aliases": [
          "moore",
          "bobby moore"
        ],
        "weight": 8
      },
      {
        "label": "Bobby Charlton",
        "aliases": [
          "charlton",
          "bobby charlton"
        ],
        "weight": 10
      },
      {
        "label": "Geoff Hurst",
        "aliases": [
          "hurst",
          "geoff hurst"
        ],
        "weight": 12
      },
      {
        "label": "Gordon Banks",
        "aliases": [
          "banks",
          "gordon banks"
        ],
        "weight": 14
      },
      {
        "label": "Alan Ball",
        "aliases": [
          "ball",
          "alan ball"
        ],
        "weight": 18
      },
      {
        "label": "Martin Peters",
        "aliases": [
          "peters",
          "martin peters"
        ],
        "weight": 20
      },
      {
        "label": "Nobby Stiles",
        "aliases": [
          "stiles",
          "nobby stiles"
        ],
        "weight": 22
      },
      {
        "label": "Jack Charlton",
        "aliases": [
          "jack charlton",
          "charlton"
        ],
        "weight": 16
      },
      {
        "label": "Roger Hunt",
        "aliases": [
          "hunt",
          "roger hunt"
        ],
        "weight": 24
      },
      {
        "label": "Ray Wilson",
        "aliases": [
          "wilson",
          "ray wilson"
        ],
        "weight": 28
      },
      {
        "label": "George Cohen",
        "aliases": [
          "cohen",
          "george cohen"
        ],
        "weight": 30
      },
      {
        "label": "Jimmy Greaves",
        "aliases": [
          "greaves",
          "jimmy greaves"
        ],
        "weight": 26
      },
      {
        "label": "Ian Callaghan",
        "aliases": [
          "callaghan",
          "ian callaghan"
        ],
        "weight": 32
      },
      {
        "label": "Ron Flowers",
        "aliases": [
          "flowers",
          "ron flowers"
        ],
        "weight": 34
      },
      {
        "label": "John Connelly",
        "aliases": [
          "connelly",
          "john connelly"
        ],
        "weight": 36
      },
      {
        "label": "Terry Paine",
        "aliases": [
          "paine",
          "terry paine"
        ],
        "weight": 38
      },
      {
        "label": "George Eastham",
        "aliases": [
          "eastham",
          "george eastham"
        ],
        "weight": 40
      }
    ]
  },
  {
    "id": "italy-euro-2020",
    "prompt": "Name a player from Italy's Euro 2020 winning squad.",
    "answers": [
      {
        "label": "Giorgio Chiellini",
        "aliases": [
          "chiellini",
          "giorgio chiellini"
        ],
        "weight": 12
      },
      {
        "label": "Leonardo Bonucci",
        "aliases": [
          "bonucci",
          "leonardo bonucci"
        ],
        "weight": 14
      },
      {
        "label": "Gianluigi Donnarumma",
        "aliases": [
          "donnarumma",
          "gianluigi donnarumma"
        ],
        "weight": 10
      },
      {
        "label": "Federico Chiesa",
        "aliases": [
          "chiesa",
          "federico chiesa"
        ],
        "weight": 16
      },
      {
        "label": "Jorginho",
        "aliases": [
          "jorginho"
        ],
        "weight": 18
      },
      {
        "label": "Marco Verratti",
        "aliases": [
          "verratti",
          "marco verratti"
        ],
        "weight": 20
      },
      {
        "label": "Nicolo Barella",
        "aliases": [
          "barella",
          "nicolo barella"
        ],
        "weight": 22
      },
      {
        "label": "Lorenzo Insigne",
        "aliases": [
          "insigne",
          "lorenzo insigne"
        ],
        "weight": 24
      },
      {
        "label": "Ciro Immobile",
        "aliases": [
          "immobile",
          "ciro immobile"
        ],
        "weight": 26
      },
      {
        "label": "Manuel Locatelli",
        "aliases": [
          "locatelli",
          "manuel locatelli"
        ],
        "weight": 28
      },
      {
        "label": "Leonardo Spinazzola",
        "aliases": [
          "spinazzola",
          "leonardo spinazzola"
        ],
        "weight": 27
      },
      {
        "label": "Matteo Pessina",
        "aliases": [
          "pessina",
          "matteo pessina"
        ],
        "weight": 29
      },
      {
        "label": "Andrea Belotti",
        "aliases": [
          "belotti",
          "andrea belotti"
        ],
        "weight": 31
      },
      {
        "label": "Domenico Berardi",
        "aliases": [
          "berardi",
          "domenico berardi"
        ],
        "weight": 33
      },
      {
        "label": "Emerson Palmieri",
        "aliases": [
          "emerson",
          "emerson palmieri",
          "palmieri"
        ],
        "weight": 35
      },
      {
        "label": "Giovanni Di Lorenzo",
        "aliases": [
          "di lorenzo",
          "giovanni di lorenzo",
          "lorenzo"
        ],
        "weight": 32
      },
      {
        "label": "Alessandro Florenzi",
        "aliases": [
          "florenzi",
          "alessandro florenzi"
        ],
        "weight": 34
      },
      {
        "label": "Rafael Toloi",
        "aliases": [
          "toloi",
          "rafael toloi"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "manutd-treble-1999",
    "prompt": "Name a player from Manchester United's 1999 treble-winning squad.",
    "answers": [
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 10
      },
      {
        "label": "Ryan Giggs",
        "aliases": [
          "giggs",
          "ryan giggs"
        ],
        "weight": 12
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "scholes",
          "paul scholes"
        ],
        "weight": 14
      },
      {
        "label": "Roy Keane",
        "aliases": [
          "keane",
          "roy keane"
        ],
        "weight": 16
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel",
          "peter schmeichel"
        ],
        "weight": 18
      },
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "solskjaer",
          "ole gunnar solskjaer"
        ],
        "weight": 15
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
        "label": "Dwight Yorke",
        "aliases": [
          "yorke",
          "dwight yorke"
        ],
        "weight": 22
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole",
          "andy cole"
        ],
        "weight": 24
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "neville",
          "gary neville"
        ],
        "weight": 26
      },
      {
        "label": "Jaap Stam",
        "aliases": [
          "stam",
          "jaap stam"
        ],
        "weight": 28
      },
      {
        "label": "Denis Irwin",
        "aliases": [
          "irwin",
          "denis irwin"
        ],
        "weight": 30
      },
      {
        "label": "Nicky Butt",
        "aliases": [
          "butt",
          "nicky butt"
        ],
        "weight": 32
      },
      {
        "label": "Ronny Johnsen",
        "aliases": [
          "johnsen",
          "ronny johnsen"
        ],
        "weight": 34
      },
      {
        "label": "Jesper Blomqvist",
        "aliases": [
          "blomqvist",
          "jesper blomqvist"
        ],
        "weight": 36
      },
      {
        "label": "Phil Neville",
        "aliases": [
          "phil neville",
          "neville"
        ],
        "weight": 27
      },
      {
        "label": "Wes Brown",
        "aliases": [
          "brown",
          "wes brown"
        ],
        "weight": 35
      },
      {
        "label": "Quinton Fortune",
        "aliases": [
          "fortune",
          "quinton fortune"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "liverpool-2019-ucl",
    "prompt": "Name a player from Liverpool's 2019 Champions League winning squad.",
    "answers": [
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 8
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 10
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 12
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "henderson",
          "jordan henderson"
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
        "label": "Roberto Firmino",
        "aliases": [
          "firmino",
          "roberto firmino"
        ],
        "weight": 18
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent",
          "trent alexander-arnold",
          "alexander-arnold"
        ],
        "weight": 20
      },
      {
        "label": "Andrew Robertson",
        "aliases": [
          "robertson",
          "andrew robertson"
        ],
        "weight": 22
      },
      {
        "label": "Divock Origi",
        "aliases": [
          "origi",
          "divock origi"
        ],
        "weight": 24
      },
      {
        "label": "Georginio Wijnaldum",
        "aliases": [
          "wijnaldum",
          "georginio wijnaldum"
        ],
        "weight": 26
      },
      {
        "label": "Fabinho",
        "aliases": [
          "fabinho"
        ],
        "weight": 28
      },
      {
        "label": "Xherdan Shaqiri",
        "aliases": [
          "shaqiri",
          "xherdan shaqiri"
        ],
        "weight": 30
      },
      {
        "label": "James Milner",
        "aliases": [
          "milner",
          "james milner"
        ],
        "weight": 25
      },
      {
        "label": "Joe Gomez",
        "aliases": [
          "gomez",
          "joe gomez"
        ],
        "weight": 32
      },
      {
        "label": "Joel Matip",
        "aliases": [
          "matip",
          "joel matip"
        ],
        "weight": 31
      },
      {
        "label": "Alex Oxlade-Chamberlain",
        "aliases": [
          "ox",
          "alex oxlade-chamberlain",
          "oxlade-chamberlain"
        ],
        "weight": 33
      },
      {
        "label": "Naby Keita",
        "aliases": [
          "keita",
          "naby keita"
        ],
        "weight": 35
      },
      {
        "label": "Adam Lallana",
        "aliases": [
          "lallana",
          "adam lallana"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "real-madrid-2022-ucl",
    "prompt": "Name a player from Real Madrid's 2022 Champions League winning squad.",
    "answers": [
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 8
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
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 12
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "kroos",
          "toni kroos"
        ],
        "weight": 14
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois",
          "thibaut courtois"
        ],
        "weight": 16
      },
      {
        "label": "Federico Valverde",
        "aliases": [
          "valverde",
          "federico valverde"
        ],
        "weight": 20
      },
      {
        "label": "Rodrygo",
        "aliases": [
          "rodrygo"
        ],
        "weight": 18
      },
      {
        "label": "Casemiro",
        "aliases": [
          "casemiro"
        ],
        "weight": 22
      },
      {
        "label": "David Alaba",
        "aliases": [
          "alaba",
          "david alaba"
        ],
        "weight": 24
      },
      {
        "label": "Eder Militao",
        "aliases": [
          "militao",
          "eder militao"
        ],
        "weight": 26
      },
      {
        "label": "Dani Carvajal",
        "aliases": [
          "carvajal",
          "dani carvajal"
        ],
        "weight": 28
      },
      {
        "label": "Nacho",
        "aliases": [
          "nacho fernandez",
          "nacho"
        ],
        "weight": 30
      },
      {
        "label": "Eduardo Camavinga",
        "aliases": [
          "camavinga",
          "eduardo camavinga"
        ],
        "weight": 25
      },
      {
        "label": "Ferland Mendy",
        "aliases": [
          "mendy",
          "ferland mendy"
        ],
        "weight": 32
      },
      {
        "label": "Lucas Vazquez",
        "aliases": [
          "vazquez",
          "lucas vazquez"
        ],
        "weight": 34
      },
      {
        "label": "Marco Asensio",
        "aliases": [
          "asensio",
          "marco asensio"
        ],
        "weight": 31
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale",
          "gareth bale"
        ],
        "weight": 29
      },
      {
        "label": "Isco",
        "aliases": [
          "isco"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "pl-appearances-400",
    "prompt": "Name a player with 400 or more Premier League appearances.",
    "answers": [
      {
        "label": "Gareth Barry",
        "aliases": [
          "barry",
          "gareth barry"
        ],
        "weight": 12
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
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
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
        "label": "David James",
        "aliases": [
          "james",
          "david james"
        ],
        "weight": 22
      },
      {
        "label": "Gary Speed",
        "aliases": [
          "speed",
          "gary speed"
        ],
        "weight": 26
      },
      {
        "label": "Emile Heskey",
        "aliases": [
          "heskey",
          "emile heskey"
        ],
        "weight": 30
      },
      {
        "label": "Mark Schwarzer",
        "aliases": [
          "schwarzer",
          "mark schwarzer"
        ],
        "weight": 28
      },
      {
        "label": "Jamie Carragher",
        "aliases": [
          "carragher",
          "jamie carragher"
        ],
        "weight": 20
      },
      {
        "label": "Phil Neville",
        "aliases": [
          "neville",
          "phil neville"
        ],
        "weight": 24
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard",
          "steven gerrard"
        ],
        "weight": 18
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 25
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry",
          "john terry"
        ],
        "weight": 23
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
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech"
        ],
        "weight": 27
      },
      {
        "label": "Sol Campbell",
        "aliases": [
          "campbell",
          "sol campbell"
        ],
        "weight": 29
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "scholes",
          "paul scholes"
        ],
        "weight": 21
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "gary neville",
          "neville"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "pl-clean-sheet-gk",
    "prompt": "Name a goalkeeper with 100 or more Premier League clean sheets.",
    "answers": [
      {
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech"
        ],
        "weight": 10
      },
      {
        "label": "David James",
        "aliases": [
          "james",
          "david james"
        ],
        "weight": 20
      },
      {
        "label": "David Seaman",
        "aliases": [
          "seaman",
          "david seaman"
        ],
        "weight": 16
      },
      {
        "label": "Nigel Martyn",
        "aliases": [
          "martyn",
          "nigel martyn"
        ],
        "weight": 28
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
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar",
          "edwin van der sar",
          "sar"
        ],
        "weight": 18
      },
      {
        "label": "Joe Hart",
        "aliases": [
          "hart",
          "joe hart"
        ],
        "weight": 24
      },
      {
        "label": "Tim Howard",
        "aliases": [
          "howard",
          "tim howard"
        ],
        "weight": 26
      },
      {
        "label": "Brad Friedel",
        "aliases": [
          "friedel",
          "brad friedel"
        ],
        "weight": 30
      },
      {
        "label": "Hugo Lloris",
        "aliases": [
          "lloris",
          "hugo lloris"
        ],
        "weight": 25
      },
      {
        "label": "Ederson",
        "aliases": [
          "ederson"
        ],
        "weight": 14
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker",
          "alisson"
        ],
        "weight": 15
      },
      {
        "label": "David de Gea",
        "aliases": [
          "de gea",
          "david de gea",
          "gea"
        ],
        "weight": 19
      },
      {
        "label": "Shay Given",
        "aliases": [
          "given",
          "shay given"
        ],
        "weight": 32
      },
      {
        "label": "Thomas Sorensen",
        "aliases": [
          "sorensen",
          "thomas sorensen"
        ],
        "weight": 34
      },
      {
        "label": "Jussi Jaaskelainen",
        "aliases": [
          "jaaskelainen",
          "jussi jaaskelainen"
        ],
        "weight": 33
      },
      {
        "label": "Kasper Schmeichel",
        "aliases": [
          "schmeichel",
          "kasper schmeichel"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "pfa-player-year",
    "prompt": "Name a winner of the PFA Players' Player of the Year.",
    "answers": [
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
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
        "weight": 10
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb",
          "kevin de bruyne",
          "bruyne"
        ],
        "weight": 14
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 16
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 18
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale",
          "gareth bale"
        ],
        "weight": 22
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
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
        "weight": 24
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard",
          "steven gerrard"
        ],
        "weight": 26
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 28
      },
      {
        "label": "Eric Cantona",
        "aliases": [
          "cantona",
          "eric cantona"
        ],
        "weight": 30
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp",
          "dennis bergkamp"
        ],
        "weight": 32
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland",
          "erling haaland"
        ],
        "weight": 15
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden",
          "phil foden"
        ],
        "weight": 25
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole",
          "andy cole"
        ],
        "weight": 34
      },
      {
        "label": "Les Ferdinand",
        "aliases": [
          "ferdinand",
          "les ferdinand"
        ],
        "weight": 36
      },
      {
        "label": "David Ginola",
        "aliases": [
          "ginola",
          "david ginola"
        ],
        "weight": 38
      },
      {
        "label": "Roy Keane",
        "aliases": [
          "keane",
          "roy keane"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "red-white-stripes",
    "prompt": "Name a club that traditionally wears a red and white striped kit.",
    "answers": [
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atleti",
          "atletico madrid",
          "madrid"
        ],
        "weight": 10
      },
      {
        "label": "Athletic Club",
        "aliases": [
          "athletic bilbao",
          "bilbao",
          "athletic club",
          "club"
        ],
        "weight": 16
      },
      {
        "label": "Southampton",
        "aliases": [
          "saints",
          "southampton"
        ],
        "weight": 18
      },
      {
        "label": "Sunderland",
        "aliases": [
          "sunderland"
        ],
        "weight": 22
      },
      {
        "label": "Sporting CP",
        "aliases": [
          "sporting",
          "sporting cp"
        ],
        "weight": 24
      },
      {
        "label": "Stoke City",
        "aliases": [
          "stoke",
          "stoke city",
          "city"
        ],
        "weight": 30
      },
      {
        "label": "Sheffield United",
        "aliases": [
          "blades",
          "sheffield united",
          "united"
        ],
        "weight": 28
      },
      {
        "label": "PSV Eindhoven",
        "aliases": [
          "psv",
          "psv eindhoven",
          "eindhoven"
        ],
        "weight": 26
      },
      {
        "label": "River Plate",
        "aliases": [
          "river",
          "river plate",
          "plate"
        ],
        "weight": 20
      },
      {
        "label": "Bologna",
        "aliases": [
          "bologna"
        ],
        "weight": 36
      },
      {
        "label": "Granada",
        "aliases": [
          "granada"
        ],
        "weight": 34
      },
      {
        "label": "Girona",
        "aliases": [
          "girona"
        ],
        "weight": 32
      },
      {
        "label": "Brentford",
        "aliases": [
          "brentford"
        ],
        "weight": 31
      },
      {
        "label": "Lincoln City",
        "aliases": [
          "lincoln",
          "lincoln city",
          "city"
        ],
        "weight": 38
      },
      {
        "label": "Exeter City",
        "aliases": [
          "exeter",
          "exeter city",
          "city"
        ],
        "weight": 40
      }
    ]
  },
  {
    "id": "uefa-super-cup-club",
    "prompt": "Name a club that has won the UEFA Super Cup.",
    "answers": [
      {
        "label": "Barcelona",
        "aliases": [
          "barca",
          "barcelona"
        ],
        "weight": 12
      },
      {
        "label": "Real Madrid",
        "aliases": [
          "madrid",
          "real madrid"
        ],
        "weight": 10
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan",
          "ac milan"
        ],
        "weight": 16
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 14
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 18
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atletico madrid",
          "madrid"
        ],
        "weight": 20
      },
      {
        "label": "Bayern Munich",
        "aliases": [
          "bayern",
          "bayern munich",
          "munich"
        ],
        "weight": 15
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "manchester united",
          "united"
        ],
        "weight": 22
      },
      {
        "label": "Ajax",
        "aliases": [
          "ajax"
        ],
        "weight": 24
      },
      {
        "label": "Porto",
        "aliases": [
          "porto"
        ],
        "weight": 26
      },
      {
        "label": "Sevilla",
        "aliases": [
          "sevilla"
        ],
        "weight": 19
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "manchester city",
          "city"
        ],
        "weight": 17
      },
      {
        "label": "Juventus",
        "aliases": [
          "juve",
          "juventus"
        ],
        "weight": 21
      },
      {
        "label": "Valencia",
        "aliases": [
          "valencia"
        ],
        "weight": 28
      },
      {
        "label": "Galatasaray",
        "aliases": [
          "galatasaray"
        ],
        "weight": 30
      },
      {
        "label": "Zenit",
        "aliases": [
          "zenit st petersburg",
          "zenit"
        ],
        "weight": 32
      },
      {
        "label": "Shakhtar Donetsk",
        "aliases": [
          "shakhtar",
          "shakhtar donetsk",
          "donetsk"
        ],
        "weight": 34
      },
      {
        "label": "Anderlecht",
        "aliases": [
          "anderlecht"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "championship-playoff-winner",
    "prompt": "Name a club that has won the Championship play-off final.",
    "answers": [
      {
        "label": "Crystal Palace",
        "aliases": [
          "palace",
          "crystal palace"
        ],
        "weight": 16
      },
      {
        "label": "Watford",
        "aliases": [
          "watford"
        ],
        "weight": 18
      },
      {
        "label": "Fulham",
        "aliases": [
          "fulham"
        ],
        "weight": 14
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa",
          "aston villa"
        ],
        "weight": 20
      },
      {
        "label": "Newcastle United",
        "aliases": [
          "newcastle",
          "newcastle united",
          "united"
        ],
        "weight": 24
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham",
          "west ham united",
          "united"
        ],
        "weight": 22
      },
      {
        "label": "Burnley",
        "aliases": [
          "burnley"
        ],
        "weight": 26
      },
      {
        "label": "Luton Town",
        "aliases": [
          "luton",
          "luton town",
          "town"
        ],
        "weight": 19
      },
      {
        "label": "Sheffield United",
        "aliases": [
          "blades",
          "sheffield united",
          "united"
        ],
        "weight": 28
      },
      {
        "label": "Swansea City",
        "aliases": [
          "swansea",
          "swansea city",
          "city"
        ],
        "weight": 23
      },
      {
        "label": "Norwich City",
        "aliases": [
          "norwich",
          "norwich city",
          "city"
        ],
        "weight": 25
      },
      {
        "label": "Hull City",
        "aliases": [
          "hull",
          "hull city",
          "city"
        ],
        "weight": 30
      },
      {
        "label": "Blackpool",
        "aliases": [
          "blackpool"
        ],
        "weight": 32
      },
      {
        "label": "Reading",
        "aliases": [
          "reading"
        ],
        "weight": 31
      },
      {
        "label": "QPR",
        "aliases": [
          "queens park rangers",
          "qpr"
        ],
        "weight": 29
      },
      {
        "label": "Bolton Wanderers",
        "aliases": [
          "bolton",
          "bolton wanderers",
          "wanderers"
        ],
        "weight": 34
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester",
          "leicester city",
          "city"
        ],
        "weight": 21
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich",
          "ipswich town",
          "town"
        ],
        "weight": 17
      }
    ]
  },
  {
    "id": "fifa-ranking-number-one",
    "prompt": "Name a nation that has been ranked number one in the FIFA men's world rankings.",
    "answers": [
      {
        "label": "Brazil",
        "aliases": [
          "brazil"
        ],
        "weight": 8
      },
      {
        "label": "Spain",
        "aliases": [
          "spain"
        ],
        "weight": 12
      },
      {
        "label": "Germany",
        "aliases": [
          "germany"
        ],
        "weight": 14
      },
      {
        "label": "Argentina",
        "aliases": [
          "argentina"
        ],
        "weight": 10
      },
      {
        "label": "France",
        "aliases": [
          "france"
        ],
        "weight": 16
      },
      {
        "label": "Belgium",
        "aliases": [
          "belgium"
        ],
        "weight": 18
      },
      {
        "label": "Italy",
        "aliases": [
          "italy"
        ],
        "weight": 20
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland",
          "netherlands"
        ],
        "weight": 24
      },
      {
        "label": "England",
        "aliases": [
          "england"
        ],
        "weight": 22
      },
      {
        "label": "Portugal",
        "aliases": [
          "portugal"
        ],
        "weight": 26
      },
      {
        "label": "Croatia",
        "aliases": [
          "croatia"
        ],
        "weight": 30
      },
      {
        "label": "Colombia",
        "aliases": [
          "colombia"
        ],
        "weight": 32
      },
      {
        "label": "Romania",
        "aliases": [
          "romania"
        ],
        "weight": 36
      },
      {
        "label": "Czech Republic",
        "aliases": [
          "czechia",
          "czech republic",
          "republic"
        ],
        "weight": 34
      },
      {
        "label": "Denmark",
        "aliases": [
          "denmark"
        ],
        "weight": 28
      },
      {
        "label": "Mexico",
        "aliases": [
          "mexico"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "euros-5plus-goals",
    "prompt": "Name a player who has scored 5 or more goals at the European Championship finals.",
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
        "label": "Michel Platini",
        "aliases": [
          "platini",
          "michel platini"
        ],
        "weight": 18
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 22
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann",
          "antoine griezmann"
        ],
        "weight": 16
      },
      {
        "label": "Patrick Kluivert",
        "aliases": [
          "kluivert",
          "patrick kluivert"
        ],
        "weight": 30
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy",
          "ruud van nistelrooy",
          "nistelrooy"
        ],
        "weight": 28
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 20
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic",
          "zlatan ibrahimovic"
        ],
        "weight": 24
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 26
      },
      {
        "label": "Alvaro Morata",
        "aliases": [
          "morata",
          "alvaro morata"
        ],
        "weight": 32
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "lukaku",
          "romelu lukaku"
        ],
        "weight": 25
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
        "label": "Patrik Schick",
        "aliases": [
          "schick",
          "patrik schick"
        ],
        "weight": 34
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
        "label": "Nuno Gomes",
        "aliases": [
          "nuno gomes",
          "gomes"
        ],
        "weight": 36
      },
      {
        "label": "Savo Milosevic",
        "aliases": [
          "milosevic",
          "savo milosevic"
        ],
        "weight": 38
      },
      {
        "label": "Milan Baros",
        "aliases": [
          "baros",
          "milan baros"
        ],
        "weight": 35
      }
    ]
  },
  {
    "id": "african-player-year",
    "prompt": "Name a player who has won the African Player of the Year award.",
    "answers": [
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 10
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 14
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "eto o",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 16
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "toure",
          "yaya toure"
        ],
        "weight": 20
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 18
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
        "label": "Jay-Jay Okocha",
        "aliases": [
          "okocha",
          "jay-jay okocha"
        ],
        "weight": 30
      },
      {
        "label": "Nwankwo Kanu",
        "aliases": [
          "kanu",
          "nwankwo kanu"
        ],
        "weight": 35
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "auba",
          "pierre-emerick aubameyang"
        ],
        "weight": 28
      },
      {
        "label": "Riyad Mahrez",
        "aliases": [
          "mahrez",
          "riyad mahrez"
        ],
        "weight": 26
      },
      {
        "label": "Victor Osimhen",
        "aliases": [
          "osimhen",
          "victor osimhen"
        ],
        "weight": 24
      },
      {
        "label": "Abedi Pele",
        "aliases": [
          "abedi",
          "abedi pele",
          "pele"
        ],
        "weight": 32
      },
      {
        "label": "El Hadji Diouf",
        "aliases": [
          "diouf",
          "el hadji diouf"
        ],
        "weight": 34
      },
      {
        "label": "Frederic Kanoute",
        "aliases": [
          "kanoute",
          "frederic kanoute"
        ],
        "weight": 36
      },
      {
        "label": "Michael Essien",
        "aliases": [
          "essien",
          "michael essien"
        ],
        "weight": 33
      },
      {
        "label": "Emmanuel Adebayor",
        "aliases": [
          "adebayor",
          "emmanuel adebayor"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "pl-4-goals-game",
    "prompt": "Name a player who has scored four or more goals in a single Premier League match.",
    "answers": [
      {
        "label": "Andy Cole",
        "aliases": [
          "cole",
          "andy cole"
        ],
        "weight": 16
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 14
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 18
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov",
          "dimitar berbatov"
        ],
        "weight": 12
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 20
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
        "label": "Jermain Defoe",
        "aliases": [
          "defoe",
          "jermain defoe"
        ],
        "weight": 22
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
        "label": "Erling Haaland",
        "aliases": [
          "haaland",
          "erling haaland"
        ],
        "weight": 10
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah",
          "mohamed salah"
        ],
        "weight": 17
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler",
          "robbie fowler"
        ],
        "weight": 19
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 24
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "yorke",
          "dwight yorke"
        ],
        "weight": 28
      },
      {
        "label": "Yakubu",
        "aliases": [
          "yakubu"
        ],
        "weight": 30
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 32
      },
      {
        "label": "Craig Bellamy",
        "aliases": [
          "bellamy",
          "craig bellamy"
        ],
        "weight": 34
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "klinsmann",
          "jurgen klinsmann"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "wc-final-scorer",
    "prompt": "Name a player who has scored in a World Cup final.",
    "answers": [
      {
        "label": "Pele",
        "aliases": [
          "pelé",
          "pele"
        ],
        "weight": 10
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
          "r9",
          "ronaldo nazario",
          "ronaldo"
        ],
        "weight": 14
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta",
          "andres iniesta"
        ],
        "weight": 16
      },
      {
        "label": "Mario Gotze",
        "aliases": [
          "gotze",
          "mario gotze"
        ],
        "weight": 20
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 11
      },
      {
        "label": "Geoff Hurst",
        "aliases": [
          "hurst",
          "geoff hurst"
        ],
        "weight": 22
      },
      {
        "label": "Paolo Rossi",
        "aliases": [
          "rossi",
          "paolo rossi"
        ],
        "weight": 24
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller",
          "gerd muller"
        ],
        "weight": 19
      },
      {
        "label": "Mario Kempes",
        "aliases": [
          "kempes",
          "mario kempes"
        ],
        "weight": 26
      },
      {
        "label": "Jorge Burruchaga",
        "aliases": [
          "burruchaga",
          "jorge burruchaga"
        ],
        "weight": 34
      },
      {
        "label": "Andreas Brehme",
        "aliases": [
          "brehme",
          "andreas brehme"
        ],
        "weight": 30
      },
      {
        "label": "Emmanuel Petit",
        "aliases": [
          "petit",
          "emmanuel petit"
        ],
        "weight": 32
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "giroud",
          "olivier giroud"
        ],
        "weight": 28
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria",
          "angel di maria",
          "maria"
        ],
        "weight": 25
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi",
          "lionel messi"
        ],
        "weight": 13
      },
      {
        "label": "Paul Breitner",
        "aliases": [
          "breitner",
          "paul breitner"
        ],
        "weight": 31
      },
      {
        "label": "Vava",
        "aliases": [
          "vava"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "pl-title-captain",
    "prompt": "Name a player who captained a Premier League title-winning side.",
    "answers": [
      {
        "label": "Roy Keane",
        "aliases": [
          "keane",
          "roy keane"
        ],
        "weight": 10
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry",
          "john terry"
        ],
        "weight": 12
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira",
          "patrick vieira"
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
        "label": "Wes Morgan",
        "aliases": [
          "morgan",
          "wes morgan"
        ],
        "weight": 22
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
        "label": "Steve Bruce",
        "aliases": [
          "bruce",
          "steve bruce"
        ],
        "weight": 26
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 20
      },
      {
        "label": "Nemanja Vidic",
        "aliases": [
          "vidic",
          "nemanja vidic"
        ],
        "weight": 21
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "vvd",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 19
      },
      {
        "label": "Cesar Azpilicueta",
        "aliases": [
          "azpilicueta",
          "cesar azpilicueta"
        ],
        "weight": 29
      },
      {
        "label": "Martin Odegaard",
        "aliases": [
          "odegaard",
          "martin odegaard"
        ],
        "weight": 27
      },
      {
        "label": "Fernandinho",
        "aliases": [
          "fernandinho"
        ],
        "weight": 30
      },
      {
        "label": "Gary Pallister",
        "aliases": [
          "pallister",
          "gary pallister"
        ],
        "weight": 34
      },
      {
        "label": "Bryan Robson",
        "aliases": [
          "robson",
          "bryan robson"
        ],
        "weight": 32
      },
      {
        "label": "Mark Hughes",
        "aliases": [
          "hughes",
          "mark hughes"
        ],
        "weight": 36
      },
      {
        "label": "Terry Butcher",
        "aliases": [
          "butcher",
          "terry butcher"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "copa-del-rey-winner",
    "prompt": "Name a club that has won the Copa del Rey.",
    "answers": [
      {
        "label": "Barcelona",
        "aliases": [
          "barca",
          "barcelona"
        ],
        "weight": 8
      },
      {
        "label": "Athletic Club",
        "aliases": [
          "athletic bilbao",
          "bilbao",
          "athletic club",
          "club"
        ],
        "weight": 12
      },
      {
        "label": "Real Madrid",
        "aliases": [
          "madrid",
          "real madrid"
        ],
        "weight": 10
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atletico madrid",
          "madrid"
        ],
        "weight": 16
      },
      {
        "label": "Valencia",
        "aliases": [
          "valencia"
        ],
        "weight": 18
      },
      {
        "label": "Sevilla",
        "aliases": [
          "sevilla"
        ],
        "weight": 20
      },
      {
        "label": "Real Zaragoza",
        "aliases": [
          "zaragoza",
          "real zaragoza"
        ],
        "weight": 26
      },
      {
        "label": "Espanyol",
        "aliases": [
          "espanyol"
        ],
        "weight": 30
      },
      {
        "label": "Real Betis",
        "aliases": [
          "betis",
          "real betis"
        ],
        "weight": 24
      },
      {
        "label": "Deportivo La Coruna",
        "aliases": [
          "deportivo",
          "deportivo la coruna",
          "coruna"
        ],
        "weight": 28
      },
      {
        "label": "Real Sociedad",
        "aliases": [
          "sociedad",
          "real sociedad"
        ],
        "weight": 22
      },
      {
        "label": "Mallorca",
        "aliases": [
          "mallorca"
        ],
        "weight": 32
      },
      {
        "label": "Real Oviedo",
        "aliases": [
          "oviedo",
          "real oviedo"
        ],
        "weight": 36
      },
      {
        "label": "Villarreal",
        "aliases": [
          "villarreal"
        ],
        "weight": 34
      },
      {
        "label": "Osasuna",
        "aliases": [
          "osasuna"
        ],
        "weight": 33
      },
      {
        "label": "Celta Vigo",
        "aliases": [
          "celta",
          "celta vigo",
          "vigo"
        ],
        "weight": 35
      }
    ]
  },
  {
    "id": "dfb-pokal-winner",
    "prompt": "Name a club that has won the DFB-Pokal.",
    "answers": [
      {
        "label": "Bayern Munich",
        "aliases": [
          "bayern",
          "bayern munich",
          "munich"
        ],
        "weight": 8
      },
      {
        "label": "Werder Bremen",
        "aliases": [
          "bremen",
          "werder bremen"
        ],
        "weight": 18
      },
      {
        "label": "Schalke 04",
        "aliases": [
          "schalke",
          "schalke 04"
        ],
        "weight": 16
      },
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb",
          "borussia dortmund"
        ],
        "weight": 12
      },
      {
        "label": "Eintracht Frankfurt",
        "aliases": [
          "frankfurt",
          "eintracht frankfurt"
        ],
        "weight": 20
      },
      {
        "label": "FC Koln",
        "aliases": [
          "koln",
          "cologne",
          "fc koln"
        ],
        "weight": 24
      },
      {
        "label": "Hamburger SV",
        "aliases": [
          "hamburg",
          "hamburger sv"
        ],
        "weight": 22
      },
      {
        "label": "VfB Stuttgart",
        "aliases": [
          "stuttgart",
          "vfb stuttgart"
        ],
        "weight": 26
      },
      {
        "label": "Bayer Leverkusen",
        "aliases": [
          "leverkusen",
          "bayer leverkusen"
        ],
        "weight": 14
      },
      {
        "label": "RB Leipzig",
        "aliases": [
          "leipzig",
          "rb leipzig"
        ],
        "weight": 19
      },
      {
        "label": "Nurnberg",
        "aliases": [
          "nuremberg",
          "nurnberg"
        ],
        "weight": 28
      },
      {
        "label": "Fortuna Dusseldorf",
        "aliases": [
          "dusseldorf",
          "fortuna dusseldorf"
        ],
        "weight": 32
      },
      {
        "label": "Kickers Offenbach",
        "aliases": [
          "offenbach",
          "kickers offenbach"
        ],
        "weight": 36
      },
      {
        "label": "Borussia Monchengladbach",
        "aliases": [
          "gladbach",
          "borussia monchengladbach",
          "monchengladbach"
        ],
        "weight": 25
      },
      {
        "label": "Wolfsburg",
        "aliases": [
          "wolfsburg"
        ],
        "weight": 30
      },
      {
        "label": "Hannover 96",
        "aliases": [
          "hannover",
          "hannover 96"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "primeira-liga-winner",
    "prompt": "Name a club that has won the Portuguese Primeira Liga.",
    "answers": [
      {
        "label": "Benfica",
        "aliases": [
          "benfica"
        ],
        "weight": 8
      },
      {
        "label": "Porto",
        "aliases": [
          "fc porto",
          "porto"
        ],
        "weight": 10
      },
      {
        "label": "Sporting CP",
        "aliases": [
          "sporting",
          "sporting lisbon",
          "sporting cp"
        ],
        "weight": 12
      },
      {
        "label": "Boavista",
        "aliases": [
          "boavista"
        ],
        "weight": 24
      },
      {
        "label": "Belenenses",
        "aliases": [
          "belenenses"
        ],
        "weight": 30
      },
      {
        "label": "Academica",
        "aliases": [
          "academica"
        ],
        "weight": 34
      },
      {
        "label": "Vitoria de Guimaraes",
        "aliases": [
          "guimaraes",
          "vitoria de guimaraes"
        ],
        "weight": 28
      },
      {
        "label": "Braga",
        "aliases": [
          "sc braga",
          "braga"
        ],
        "weight": 22
      },
      {
        "label": "Maritimo",
        "aliases": [
          "maritimo"
        ],
        "weight": 32
      },
      {
        "label": "Rio Ave",
        "aliases": [
          "rio ave",
          "ave"
        ],
        "weight": 35
      },
      {
        "label": "Estoril",
        "aliases": [
          "estoril"
        ],
        "weight": 37
      },
      {
        "label": "Famalicao",
        "aliases": [
          "famalicao"
        ],
        "weight": 39
      },
      {
        "label": "Nacional Madeira",
        "aliases": [
          "nacional",
          "nacional madeira",
          "madeira"
        ],
        "weight": 36
      },
      {
        "label": "Pacos de Ferreira",
        "aliases": [
          "pacos",
          "pacos de ferreira",
          "ferreira"
        ],
        "weight": 38
      },
      {
        "label": "Moreirense",
        "aliases": [
          "moreirense"
        ],
        "weight": 40
      }
    ]
  },
  {
    "id": "world-cup-coach-winner",
    "prompt": "Name a manager who has won the FIFA World Cup.",
    "answers": [
      {
        "label": "Alberto Suppici",
        "aliases": [
          "suppici",
          "alberto suppici"
        ],
        "weight": 40
      },
      {
        "label": "Vittorio Pozzo",
        "aliases": [
          "pozzo",
          "vittorio pozzo"
        ],
        "weight": 28
      },
      {
        "label": "Juan Lopez",
        "aliases": [
          "lopez",
          "juan lopez"
        ],
        "weight": 42
      },
      {
        "label": "Sepp Herberger",
        "aliases": [
          "herberger",
          "sepp herberger"
        ],
        "weight": 30
      },
      {
        "label": "Vicente Feola",
        "aliases": [
          "feola",
          "vicente feola"
        ],
        "weight": 32
      },
      {
        "label": "Aymore Moreira",
        "aliases": [
          "moreira",
          "aymore moreira"
        ],
        "weight": 34
      },
      {
        "label": "Sir Alf Ramsey",
        "aliases": [
          "ramsey",
          "alf ramsey",
          "sir alf ramsey"
        ],
        "weight": 16
      },
      {
        "label": "Mario Zagallo",
        "aliases": [
          "zagallo",
          "zagalo",
          "mario zagallo"
        ],
        "weight": 18
      },
      {
        "label": "Helmut Schon",
        "aliases": [
          "schon",
          "schoen",
          "helmut schon"
        ],
        "weight": 26
      },
      {
        "label": "Cesar Luis Menotti",
        "aliases": [
          "menotti",
          "cesar luis menotti"
        ],
        "weight": 22
      },
      {
        "label": "Enzo Bearzot",
        "aliases": [
          "bearzot",
          "enzo bearzot"
        ],
        "weight": 24
      },
      {
        "label": "Carlos Bilardo",
        "aliases": [
          "bilardo",
          "carlos bilardo"
        ],
        "weight": 20
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer",
          "franz beckenbauer"
        ],
        "weight": 14
      },
      {
        "label": "Carlos Alberto Parreira",
        "aliases": [
          "parreira",
          "carlos alberto parreira"
        ],
        "weight": 19
      },
      {
        "label": "Aime Jacquet",
        "aliases": [
          "jacquet",
          "aime jacquet"
        ],
        "weight": 17
      },
      {
        "label": "Luiz Felipe Scolari",
        "aliases": [
          "scolari",
          "big phil",
          "luiz felipe scolari"
        ],
        "weight": 15
      },
      {
        "label": "Marcello Lippi",
        "aliases": [
          "lippi",
          "marcello lippi"
        ],
        "weight": 21
      },
      {
        "label": "Vicente del Bosque",
        "aliases": [
          "del bosque",
          "vicente del bosque",
          "bosque"
        ],
        "weight": 13
      },
      {
        "label": "Joachim Low",
        "aliases": [
          "low",
          "löw",
          "joachim low"
        ],
        "weight": 12
      },
      {
        "label": "Didier Deschamps",
        "aliases": [
          "deschamps",
          "didier deschamps"
        ],
        "weight": 10
      },
      {
        "label": "Lionel Scaloni",
        "aliases": [
          "scaloni",
          "lionel scaloni"
        ],
        "weight": 8
      }
    ]
  },
  {
    "id": "wc-2026-manager",
    "prompt": "Name a manager of a national team at the 2026 World Cup.",
    "answers": [
      {
        "label": "Lionel Scaloni",
        "aliases": [
          "scaloni",
          "lionel scaloni"
        ],
        "weight": 10
      },
      {
        "label": "Didier Deschamps",
        "aliases": [
          "deschamps",
          "didier deschamps"
        ],
        "weight": 12
      },
      {
        "label": "Julian Nagelsmann",
        "aliases": [
          "nagelsmann",
          "julian nagelsmann"
        ],
        "weight": 14
      },
      {
        "label": "Luis de la Fuente",
        "aliases": [
          "de la fuente",
          "luis de la fuente",
          "fuente"
        ],
        "weight": 16
      },
      {
        "label": "Roberto Martinez",
        "aliases": [
          "martinez",
          "roberto martinez"
        ],
        "weight": 18
      },
      {
        "label": "Thomas Tuchel",
        "aliases": [
          "tuchel",
          "thomas tuchel"
        ],
        "weight": 15
      },
      {
        "label": "Mauricio Pochettino",
        "aliases": [
          "pochettino",
          "mauricio pochettino"
        ],
        "weight": 20
      },
      {
        "label": "Herve Renard",
        "aliases": [
          "renard",
          "herve renard"
        ],
        "weight": 24
      },
      {
        "label": "Hajime Moriyasu",
        "aliases": [
          "moriyasu",
          "hajime moriyasu"
        ],
        "weight": 28
      },
      {
        "label": "Domenico Tedesco",
        "aliases": [
          "tedesco",
          "domenico tedesco"
        ],
        "weight": 26
      },
      {
        "label": "Fernando Santos",
        "aliases": [
          "santos",
          "fernando santos"
        ],
        "weight": 30
      },
      {
        "label": "Gustavo Alfaro",
        "aliases": [
          "alfaro",
          "gustavo alfaro"
        ],
        "weight": 32
      },
      {
        "label": "Jesse Marsch",
        "aliases": [
          "marsch",
          "jesse marsch"
        ],
        "weight": 34
      },
      {
        "label": "Gregg Berhalter",
        "aliases": [
          "berhalter",
          "gregg berhalter"
        ],
        "weight": 22
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "klinsmann",
          "jurgen klinsmann"
        ],
        "weight": 36
      },
      {
        "label": "Philippe Clement",
        "aliases": [
          "clement",
          "philippe clement"
        ],
        "weight": 38
      },
      {
        "label": "Steve McClaren",
        "aliases": [
          "mcclaren",
          "steve mcclaren"
        ],
        "weight": 40
      },
      {
        "label": "Walid Regragui",
        "aliases": [
          "regragui",
          "walid regragui"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "ac-milan-ucl-winner",
    "prompt": "Name a player who has won the Champions League with AC Milan.",
    "answers": [
      {
        "label": "Paolo Maldini",
        "aliases": [
          "maldini",
          "paolo maldini"
        ],
        "weight": 10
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
        "label": "Marco van Basten",
        "aliases": [
          "van basten",
          "marco van basten",
          "basten"
        ],
        "weight": 12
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
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko",
          "andriy shevchenko"
        ],
        "weight": 18
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká",
          "kaka"
        ],
        "weight": 15
      },
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "pirlo",
          "andrea pirlo"
        ],
        "weight": 17
      },
      {
        "label": "Clarence Seedorf",
        "aliases": [
          "seedorf",
          "clarence seedorf"
        ],
        "weight": 19
      },
      {
        "label": "Gennaro Gattuso",
        "aliases": [
          "gattuso",
          "gennaro gattuso"
        ],
        "weight": 22
      },
      {
        "label": "Alessandro Nesta",
        "aliases": [
          "nesta",
          "alessandro nesta"
        ],
        "weight": 24
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi",
          "pippo",
          "filippo inzaghi"
        ],
        "weight": 21
      },
      {
        "label": "Dida",
        "aliases": [
          "dida"
        ],
        "weight": 28
      },
      {
        "label": "Cafu",
        "aliases": [
          "cafu"
        ],
        "weight": 26
      },
      {
        "label": "Serginho",
        "aliases": [
          "serginho"
        ],
        "weight": 34
      },
      {
        "label": "Massimo Ambrosini",
        "aliases": [
          "ambrosini",
          "massimo ambrosini"
        ],
        "weight": 30
      },
      {
        "label": "Alessandro Costacurta",
        "aliases": [
          "costacurta",
          "alessandro costacurta"
        ],
        "weight": 32
      },
      {
        "label": "Roberto Donadoni",
        "aliases": [
          "donadoni",
          "roberto donadoni"
        ],
        "weight": 36
      },
      {
        "label": "Mauro Tassotti",
        "aliases": [
          "tassotti",
          "mauro tassotti"
        ],
        "weight": 38
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti",
          "carlo ancelotti"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "laliga-club-nickname",
    "prompt": "Name a nickname of a current or former La Liga club.",
    "answers": [
      {
        "label": "Los Blancos",
        "aliases": [
          "blancos",
          "los blancos"
        ],
        "weight": 12
      },
      {
        "label": "Blaugrana",
        "aliases": [
          "culers",
          "culés",
          "blaugrana"
        ],
        "weight": 14
      },
      {
        "label": "Colchoneros",
        "aliases": [
          "atleti",
          "colchoneros"
        ],
        "weight": 16
      },
      {
        "label": "Los Leones",
        "aliases": [
          "leones",
          "los leones"
        ],
        "weight": 22
      },
      {
        "label": "Los Che",
        "aliases": [
          "che",
          "los che"
        ],
        "weight": 24
      },
      {
        "label": "Los Verdiblancos",
        "aliases": [
          "verdiblancos",
          "los verdiblancos"
        ],
        "weight": 28
      },
      {
        "label": "Los Rojiblancos",
        "aliases": [
          "rojiblancos",
          "los rojiblancos"
        ],
        "weight": 20
      },
      {
        "label": "Txuri-urdin",
        "aliases": [
          "txuri urdin",
          "txuri-urdin"
        ],
        "weight": 30
      },
      {
        "label": "Los Groguets",
        "aliases": [
          "groguets",
          "yellow submarine",
          "los groguets"
        ],
        "weight": 26
      },
      {
        "label": "Los Periquitos",
        "aliases": [
          "periquitos",
          "los periquitos"
        ],
        "weight": 32
      },
      {
        "label": "Los Merengues",
        "aliases": [
          "merengues",
          "los merengues"
        ],
        "weight": 18
      },
      {
        "label": "Los Boquerones",
        "aliases": [
          "boquerones",
          "los boquerones"
        ],
        "weight": 34
      },
      {
        "label": "Los Pucelanos",
        "aliases": [
          "pucelanos",
          "los pucelanos"
        ],
        "weight": 36
      },
      {
        "label": "Los Charros",
        "aliases": [
          "charros",
          "los charros"
        ],
        "weight": 38
      },
      {
        "label": "Los Franjiverdes",
        "aliases": [
          "franjiverdes",
          "los franjiverdes"
        ],
        "weight": 40
      },
      {
        "label": "Los Vikingos",
        "aliases": [
          "vikingos",
          "los vikingos"
        ],
        "weight": 35
      }
    ]
  },
  {
    "id": "chelsea-pl-winner-extra",
    "prompt": "Name a player who has won the Premier League with Chelsea.",
    "answers": [
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 10
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry",
          "john terry"
        ],
        "weight": 12
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 14
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech"
        ],
        "weight": 18
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ash cole",
          "ashley cole",
          "cole"
        ],
        "weight": 28
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "n'golo kante"
        ],
        "weight": 16
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "hazard",
          "eden hazard"
        ],
        "weight": 15
      },
      {
        "label": "Diego Costa",
        "aliases": [
          "costa",
          "diego costa"
        ],
        "weight": 30
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 32
      },
      {
        "label": "Oscar",
        "aliases": [
          "oscar"
        ],
        "weight": 45
      },
      {
        "label": "Willian",
        "aliases": [
          "willian"
        ],
        "weight": 40
      },
      {
        "label": "Gary Cahill",
        "aliases": [
          "cahill",
          "gary cahill"
        ],
        "weight": 35
      },
      {
        "label": "Branislav Ivanovic",
        "aliases": [
          "ivanovic",
          "branislav ivanovic"
        ],
        "weight": 38
      },
      {
        "label": "Michael Essien",
        "aliases": [
          "essien",
          "michael essien"
        ],
        "weight": 36
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 42
      },
      {
        "label": "Ricardo Carvalho",
        "aliases": [
          "carvalho",
          "ricardo carvalho"
        ],
        "weight": 34
      },
      {
        "label": "Joe Cole",
        "aliases": [
          "joe cole",
          "cole"
        ],
        "weight": 33
      },
      {
        "label": "Florent Malouda",
        "aliases": [
          "malouda",
          "florent malouda"
        ],
        "weight": 37
      },
      {
        "label": "David Luiz",
        "aliases": [
          "luiz",
          "david luiz"
        ],
        "weight": 39
      },
      {
        "label": "Ramires",
        "aliases": [
          "ramires"
        ],
        "weight": 41
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 31
      }
    ]
  }
];
