import type { Question } from "./types";

/** Large multi-league factual bank (15+ answers each). */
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
          "fernandes",
          "fernandez",
          "enzo fernandez"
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
    "id": "pl-50-goals",
    "prompt": "Name a player with 50 or more Premier League goals.",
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
        "label": "Les Ferdinand",
        "aliases": [
          "ferdinand",
          "les ferdinand"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "laliga-100-goals",
    "prompt": "Name a player with 100 or more La Liga goals.",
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
        "label": "Telmo Zarra",
        "aliases": [
          "zarra",
          "telmo zarra"
        ],
        "weight": 18
      },
      {
        "label": "Hugo Sanchez",
        "aliases": [
          "sanchez",
          "hugo sanchez"
        ],
        "weight": 20
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 14
      },
      {
        "label": "Alfredo Di Stefano",
        "aliases": [
          "di stefano",
          "alfredo di stefano",
          "stefano"
        ],
        "weight": 22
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
        "label": "Luis Suarez",
        "aliases": [
          "suarez miramontes",
          "luis suarez",
          "suarez"
        ],
        "weight": 28
      },
      {
        "label": "Ferenc Puskas",
        "aliases": [
          "puskas",
          "ferenc puskas"
        ],
        "weight": 24
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "eto o",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 26
      },
      {
        "label": "Diego Forlan",
        "aliases": [
          "forlan",
          "diego forlan"
        ],
        "weight": 30
      },
      {
        "label": "David Villa",
        "aliases": [
          "villa",
          "david villa"
        ],
        "weight": 16
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann",
          "antoine griezmann"
        ],
        "weight": 19
      },
      {
        "label": "Iago Aspas",
        "aliases": [
          "aspas",
          "iago aspas"
        ],
        "weight": 34
      },
      {
        "label": "Aritz Aduriz",
        "aliases": [
          "aduriz",
          "aritz aduriz"
        ],
        "weight": 32
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 29
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 27
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 15
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario",
          "ronaldo"
        ],
        "weight": 17
      },
      {
        "label": "Quini",
        "aliases": [
          "quini"
        ],
        "weight": 36
      },
      {
        "label": "Mundo",
        "aliases": [
          "mundo"
        ],
        "weight": 38
      },
      {
        "label": "Cesar Rodriguez",
        "aliases": [
          "cesar",
          "cesar rodriguez",
          "rodriguez"
        ],
        "weight": 37
      }
    ]
  },
  {
    "id": "laliga-50-goals",
    "prompt": "Name a player with 50 or more La Liga goals.",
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
        "label": "Telmo Zarra",
        "aliases": [
          "zarra",
          "telmo zarra"
        ],
        "weight": 18
      },
      {
        "label": "Hugo Sanchez",
        "aliases": [
          "sanchez",
          "hugo sanchez"
        ],
        "weight": 20
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 14
      },
      {
        "label": "Alfredo Di Stefano",
        "aliases": [
          "di stefano",
          "alfredo di stefano",
          "stefano"
        ],
        "weight": 22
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
        "label": "Luis Suarez",
        "aliases": [
          "suarez miramontes",
          "luis suarez",
          "suarez"
        ],
        "weight": 28
      },
      {
        "label": "Ferenc Puskas",
        "aliases": [
          "puskas",
          "ferenc puskas"
        ],
        "weight": 24
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "eto o",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 26
      },
      {
        "label": "Diego Forlan",
        "aliases": [
          "forlan",
          "diego forlan"
        ],
        "weight": 30
      },
      {
        "label": "David Villa",
        "aliases": [
          "villa",
          "david villa"
        ],
        "weight": 16
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann",
          "antoine griezmann"
        ],
        "weight": 19
      },
      {
        "label": "Iago Aspas",
        "aliases": [
          "aspas",
          "iago aspas"
        ],
        "weight": 34
      },
      {
        "label": "Aritz Aduriz",
        "aliases": [
          "aduriz",
          "aritz aduriz"
        ],
        "weight": 32
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 29
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 27
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 15
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario",
          "ronaldo"
        ],
        "weight": 17
      },
      {
        "label": "Quini",
        "aliases": [
          "quini"
        ],
        "weight": 36
      },
      {
        "label": "Mundo",
        "aliases": [
          "mundo"
        ],
        "weight": 38
      },
      {
        "label": "Cesar Rodriguez",
        "aliases": [
          "cesar",
          "cesar rodriguez",
          "rodriguez"
        ],
        "weight": 37
      }
    ]
  },
  {
    "id": "seriea-100-goals",
    "prompt": "Name a player with 100 or more Serie A goals.",
    "answers": [
      {
        "label": "Silvio Piola",
        "aliases": [
          "piola",
          "silvio piola"
        ],
        "weight": 22
      },
      {
        "label": "Francesco Totti",
        "aliases": [
          "totti",
          "francesco totti"
        ],
        "weight": 14
      },
      {
        "label": "Gunnar Nordahl",
        "aliases": [
          "nordahl",
          "gunnar nordahl"
        ],
        "weight": 20
      },
      {
        "label": "Giuseppe Meazza",
        "aliases": [
          "meazza",
          "giuseppe meazza"
        ],
        "weight": 24
      },
      {
        "label": "Jose Altafini",
        "aliases": [
          "altafini",
          "jose altafini"
        ],
        "weight": 28
      },
      {
        "label": "Antonio Di Natale",
        "aliases": [
          "di natale",
          "antonio di natale",
          "natale"
        ],
        "weight": 18
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "baggio",
          "roberto baggio"
        ],
        "weight": 16
      },
      {
        "label": "Alessandro Del Piero",
        "aliases": [
          "del piero",
          "alessandro del piero",
          "piero"
        ],
        "weight": 12
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi",
          "filippo inzaghi"
        ],
        "weight": 19
      },
      {
        "label": "Gabriel Batistuta",
        "aliases": [
          "batistuta",
          "gabriel batistuta"
        ],
        "weight": 17
      },
      {
        "label": "Ciro Immobile",
        "aliases": [
          "immobile",
          "ciro immobile"
        ],
        "weight": 15
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain",
          "gonzalo higuain"
        ],
        "weight": 21
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic",
          "zlatan ibrahimovic"
        ],
        "weight": 13
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko",
          "andriy shevchenko"
        ],
        "weight": 23
      },
      {
        "label": "Christian Vieri",
        "aliases": [
          "vieri",
          "christian vieri"
        ],
        "weight": 25
      },
      {
        "label": "Luca Toni",
        "aliases": [
          "toni",
          "luca toni"
        ],
        "weight": 27
      },
      {
        "label": "Alberto Gilardino",
        "aliases": [
          "gilardino",
          "alberto gilardino"
        ],
        "weight": 33
      },
      {
        "label": "Fabio Quagliarella",
        "aliases": [
          "quagliarella",
          "fabio quagliarella"
        ],
        "weight": 31
      },
      {
        "label": "Antonio Cassano",
        "aliases": [
          "cassano",
          "antonio cassano"
        ],
        "weight": 29
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "icardi",
          "mauro icardi"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "seriea-50-goals",
    "prompt": "Name a player with 50 or more Serie A goals.",
    "answers": [
      {
        "label": "Silvio Piola",
        "aliases": [
          "piola",
          "silvio piola"
        ],
        "weight": 22
      },
      {
        "label": "Francesco Totti",
        "aliases": [
          "totti",
          "francesco totti"
        ],
        "weight": 14
      },
      {
        "label": "Gunnar Nordahl",
        "aliases": [
          "nordahl",
          "gunnar nordahl"
        ],
        "weight": 20
      },
      {
        "label": "Giuseppe Meazza",
        "aliases": [
          "meazza",
          "giuseppe meazza"
        ],
        "weight": 24
      },
      {
        "label": "Jose Altafini",
        "aliases": [
          "altafini",
          "jose altafini"
        ],
        "weight": 28
      },
      {
        "label": "Antonio Di Natale",
        "aliases": [
          "di natale",
          "antonio di natale",
          "natale"
        ],
        "weight": 18
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "baggio",
          "roberto baggio"
        ],
        "weight": 16
      },
      {
        "label": "Alessandro Del Piero",
        "aliases": [
          "del piero",
          "alessandro del piero",
          "piero"
        ],
        "weight": 12
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi",
          "filippo inzaghi"
        ],
        "weight": 19
      },
      {
        "label": "Gabriel Batistuta",
        "aliases": [
          "batistuta",
          "gabriel batistuta"
        ],
        "weight": 17
      },
      {
        "label": "Ciro Immobile",
        "aliases": [
          "immobile",
          "ciro immobile"
        ],
        "weight": 15
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain",
          "gonzalo higuain"
        ],
        "weight": 21
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic",
          "zlatan ibrahimovic"
        ],
        "weight": 13
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko",
          "andriy shevchenko"
        ],
        "weight": 23
      },
      {
        "label": "Christian Vieri",
        "aliases": [
          "vieri",
          "christian vieri"
        ],
        "weight": 25
      },
      {
        "label": "Luca Toni",
        "aliases": [
          "toni",
          "luca toni"
        ],
        "weight": 27
      },
      {
        "label": "Alberto Gilardino",
        "aliases": [
          "gilardino",
          "alberto gilardino"
        ],
        "weight": 33
      },
      {
        "label": "Fabio Quagliarella",
        "aliases": [
          "quagliarella",
          "fabio quagliarella"
        ],
        "weight": 31
      },
      {
        "label": "Antonio Cassano",
        "aliases": [
          "cassano",
          "antonio cassano"
        ],
        "weight": 29
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "icardi",
          "mauro icardi"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "bundesliga-100-goals",
    "prompt": "Name a player with 100 or more Bundesliga goals.",
    "answers": [
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller",
          "gerd muller"
        ],
        "weight": 8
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
        "label": "Klaus Fischer",
        "aliases": [
          "fischer",
          "klaus fischer"
        ],
        "weight": 22
      },
      {
        "label": "Jupp Heynckes",
        "aliases": [
          "heynckes",
          "jupp heynckes"
        ],
        "weight": 24
      },
      {
        "label": "Manfred Burgsmuller",
        "aliases": [
          "burgsmuller",
          "manfred burgsmuller"
        ],
        "weight": 30
      },
      {
        "label": "Claudio Pizarro",
        "aliases": [
          "pizarro",
          "claudio pizarro"
        ],
        "weight": 18
      },
      {
        "label": "Stefan Kuntz",
        "aliases": [
          "kuntz",
          "stefan kuntz"
        ],
        "weight": 32
      },
      {
        "label": "Dieter Muller",
        "aliases": [
          "dieter muller",
          "muller"
        ],
        "weight": 28
      },
      {
        "label": "Klaus Allofs",
        "aliases": [
          "allofs",
          "klaus allofs"
        ],
        "weight": 26
      },
      {
        "label": "Mario Gomez",
        "aliases": [
          "gomez",
          "mario gomez"
        ],
        "weight": 20
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "thomas muller",
          "muller"
        ],
        "weight": 14
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "auba",
          "pierre-emerick aubameyang"
        ],
        "weight": 16
      },
      {
        "label": "Ulf Kirsten",
        "aliases": [
          "kirsten",
          "ulf kirsten"
        ],
        "weight": 27
      },
      {
        "label": "Giovane Elber",
        "aliases": [
          "elber",
          "giovane elber"
        ],
        "weight": 25
      },
      {
        "label": "Karl-Heinz Rummenigge",
        "aliases": [
          "rummenigge",
          "karl-heinz rummenigge"
        ],
        "weight": 19
      },
      {
        "label": "Lothar Emmerich",
        "aliases": [
          "emmerich",
          "lothar emmerich"
        ],
        "weight": 34
      },
      {
        "label": "Horst Hrubesch",
        "aliases": [
          "hrubesch",
          "horst hrubesch"
        ],
        "weight": 33
      },
      {
        "label": "Fredi Bobic",
        "aliases": [
          "bobic",
          "fredi bobic"
        ],
        "weight": 35
      },
      {
        "label": "Vedad Ibisevic",
        "aliases": [
          "ibisevic",
          "vedad ibisevic"
        ],
        "weight": 36
      },
      {
        "label": "Nils Petersen",
        "aliases": [
          "petersen",
          "nils petersen"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "bundesliga-50-goals",
    "prompt": "Name a player with 50 or more Bundesliga goals.",
    "answers": [
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller",
          "gerd muller"
        ],
        "weight": 8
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
        "label": "Klaus Fischer",
        "aliases": [
          "fischer",
          "klaus fischer"
        ],
        "weight": 22
      },
      {
        "label": "Jupp Heynckes",
        "aliases": [
          "heynckes",
          "jupp heynckes"
        ],
        "weight": 24
      },
      {
        "label": "Manfred Burgsmuller",
        "aliases": [
          "burgsmuller",
          "manfred burgsmuller"
        ],
        "weight": 30
      },
      {
        "label": "Claudio Pizarro",
        "aliases": [
          "pizarro",
          "claudio pizarro"
        ],
        "weight": 18
      },
      {
        "label": "Stefan Kuntz",
        "aliases": [
          "kuntz",
          "stefan kuntz"
        ],
        "weight": 32
      },
      {
        "label": "Dieter Muller",
        "aliases": [
          "dieter muller",
          "muller"
        ],
        "weight": 28
      },
      {
        "label": "Klaus Allofs",
        "aliases": [
          "allofs",
          "klaus allofs"
        ],
        "weight": 26
      },
      {
        "label": "Mario Gomez",
        "aliases": [
          "gomez",
          "mario gomez"
        ],
        "weight": 20
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "thomas muller",
          "muller"
        ],
        "weight": 14
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "auba",
          "pierre-emerick aubameyang"
        ],
        "weight": 16
      },
      {
        "label": "Ulf Kirsten",
        "aliases": [
          "kirsten",
          "ulf kirsten"
        ],
        "weight": 27
      },
      {
        "label": "Giovane Elber",
        "aliases": [
          "elber",
          "giovane elber"
        ],
        "weight": 25
      },
      {
        "label": "Karl-Heinz Rummenigge",
        "aliases": [
          "rummenigge",
          "karl-heinz rummenigge"
        ],
        "weight": 19
      },
      {
        "label": "Lothar Emmerich",
        "aliases": [
          "emmerich",
          "lothar emmerich"
        ],
        "weight": 34
      },
      {
        "label": "Horst Hrubesch",
        "aliases": [
          "hrubesch",
          "horst hrubesch"
        ],
        "weight": 33
      },
      {
        "label": "Fredi Bobic",
        "aliases": [
          "bobic",
          "fredi bobic"
        ],
        "weight": 35
      },
      {
        "label": "Vedad Ibisevic",
        "aliases": [
          "ibisevic",
          "vedad ibisevic"
        ],
        "weight": 36
      },
      {
        "label": "Nils Petersen",
        "aliases": [
          "petersen",
          "nils petersen"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "ligue1-100-goals",
    "prompt": "Name a player with 100 or more Ligue 1 goals.",
    "answers": [
      {
        "label": "Delio Onnis",
        "aliases": [
          "onnis",
          "delio onnis"
        ],
        "weight": 18
      },
      {
        "label": "Bernard Lacombe",
        "aliases": [
          "lacombe",
          "bernard lacombe"
        ],
        "weight": 24
      },
      {
        "label": "Herve Revelli",
        "aliases": [
          "revelli",
          "herve revelli"
        ],
        "weight": 26
      },
      {
        "label": "Thaddee Cisowski",
        "aliases": [
          "cisowski",
          "thaddee cisowski"
        ],
        "weight": 30
      },
      {
        "label": "Roger Piantoni",
        "aliases": [
          "piantoni",
          "roger piantoni"
        ],
        "weight": 32
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 8
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic",
          "zlatan ibrahimovic"
        ],
        "weight": 12
      },
      {
        "label": "Edinson Cavani",
        "aliases": [
          "cavani",
          "edinson cavani"
        ],
        "weight": 14
      },
      {
        "label": "Jean-Pierre Papin",
        "aliases": [
          "papin",
          "jean-pierre papin"
        ],
        "weight": 16
      },
      {
        "label": "Carlos Bianchi",
        "aliases": [
          "bianchi",
          "carlos bianchi"
        ],
        "weight": 22
      },
      {
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 20
      },
      {
        "label": "Sonny Anderson",
        "aliases": [
          "anderson",
          "sonny anderson"
        ],
        "weight": 28
      },
      {
        "label": "Bafetimbi Gomis",
        "aliases": [
          "gomis",
          "bafetimbi gomis"
        ],
        "weight": 29
      },
      {
        "label": "Alexandre Lacazette",
        "aliases": [
          "lacazette",
          "alexandre lacazette"
        ],
        "weight": 19
      },
      {
        "label": "Wissam Ben Yedder",
        "aliases": [
          "ben yedder",
          "wissam ben yedder",
          "yedder"
        ],
        "weight": 21
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "pierre-emerick aubameyang"
        ],
        "weight": 23
      },
      {
        "label": "André-Pierre Gignac",
        "aliases": [
          "gignac",
          "andré-pierre gignac"
        ],
        "weight": 25
      },
      {
        "label": "Steve Savidan",
        "aliases": [
          "savidan",
          "steve savidan"
        ],
        "weight": 36
      },
      {
        "label": "Mamadou Niang",
        "aliases": [
          "niang",
          "mamadou niang"
        ],
        "weight": 34
      },
      {
        "label": "Shabani Nonda",
        "aliases": [
          "nonda",
          "shabani nonda"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "ligue1-50-goals",
    "prompt": "Name a player with 50 or more Ligue 1 goals.",
    "answers": [
      {
        "label": "Delio Onnis",
        "aliases": [
          "onnis",
          "delio onnis"
        ],
        "weight": 18
      },
      {
        "label": "Bernard Lacombe",
        "aliases": [
          "lacombe",
          "bernard lacombe"
        ],
        "weight": 24
      },
      {
        "label": "Herve Revelli",
        "aliases": [
          "revelli",
          "herve revelli"
        ],
        "weight": 26
      },
      {
        "label": "Thaddee Cisowski",
        "aliases": [
          "cisowski",
          "thaddee cisowski"
        ],
        "weight": 30
      },
      {
        "label": "Roger Piantoni",
        "aliases": [
          "piantoni",
          "roger piantoni"
        ],
        "weight": 32
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 8
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic",
          "zlatan ibrahimovic"
        ],
        "weight": 12
      },
      {
        "label": "Edinson Cavani",
        "aliases": [
          "cavani",
          "edinson cavani"
        ],
        "weight": 14
      },
      {
        "label": "Jean-Pierre Papin",
        "aliases": [
          "papin",
          "jean-pierre papin"
        ],
        "weight": 16
      },
      {
        "label": "Carlos Bianchi",
        "aliases": [
          "bianchi",
          "carlos bianchi"
        ],
        "weight": 22
      },
      {
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 20
      },
      {
        "label": "Sonny Anderson",
        "aliases": [
          "anderson",
          "sonny anderson"
        ],
        "weight": 28
      },
      {
        "label": "Bafetimbi Gomis",
        "aliases": [
          "gomis",
          "bafetimbi gomis"
        ],
        "weight": 29
      },
      {
        "label": "Alexandre Lacazette",
        "aliases": [
          "lacazette",
          "alexandre lacazette"
        ],
        "weight": 19
      },
      {
        "label": "Wissam Ben Yedder",
        "aliases": [
          "ben yedder",
          "wissam ben yedder",
          "yedder"
        ],
        "weight": 21
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "pierre-emerick aubameyang"
        ],
        "weight": 23
      },
      {
        "label": "André-Pierre Gignac",
        "aliases": [
          "gignac",
          "andré-pierre gignac"
        ],
        "weight": 25
      },
      {
        "label": "Steve Savidan",
        "aliases": [
          "savidan",
          "steve savidan"
        ],
        "weight": 36
      },
      {
        "label": "Mamadou Niang",
        "aliases": [
          "niang",
          "mamadou niang"
        ],
        "weight": 34
      },
      {
        "label": "Shabani Nonda",
        "aliases": [
          "nonda",
          "shabani nonda"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "eredivisie-100-goals",
    "prompt": "Name a player with 100 or more Eredivisie goals.",
    "answers": [
      {
        "label": "Willy van der Kuijlen",
        "aliases": [
          "van der kuijlen",
          "willy van der kuijlen",
          "kuijlen"
        ],
        "weight": 16
      },
      {
        "label": "Ruud Geels",
        "aliases": [
          "geels",
          "ruud geels"
        ],
        "weight": 20
      },
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff",
          "johan cruyff"
        ],
        "weight": 12
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten",
          "marco van basten",
          "basten"
        ],
        "weight": 14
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
        "label": "Klaas-Jan Huntelaar",
        "aliases": [
          "huntelaar",
          "klaas-jan huntelaar"
        ],
        "weight": 22
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 19
      },
      {
        "label": "Romario",
        "aliases": [
          "romario"
        ],
        "weight": 24
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario",
          "ronaldo"
        ],
        "weight": 21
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
        "label": "Mateja Kezman",
        "aliases": [
          "kezman",
          "mateja kezman"
        ],
        "weight": 28
      },
      {
        "label": "Dirk Kuyt",
        "aliases": [
          "kuyt",
          "dirk kuyt"
        ],
        "weight": 25
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
        ],
        "weight": 17
      },
      {
        "label": "Luuk de Jong",
        "aliases": [
          "de jong",
          "luuk de jong",
          "jong"
        ],
        "weight": 23
      },
      {
        "label": "Steven Berghuis",
        "aliases": [
          "berghuis",
          "steven berghuis"
        ],
        "weight": 30
      },
      {
        "label": "Memphis Depay",
        "aliases": [
          "memphis",
          "depay",
          "memphis depay"
        ],
        "weight": 27
      },
      {
        "label": "Patrick Kluivert",
        "aliases": [
          "kluivert",
          "patrick kluivert"
        ],
        "weight": 29
      },
      {
        "label": "Ronald Koeman",
        "aliases": [
          "koeman",
          "ronald koeman"
        ],
        "weight": 31
      },
      {
        "label": "Wim Kieft",
        "aliases": [
          "kieft",
          "wim kieft"
        ],
        "weight": 33
      },
      {
        "label": "Jari Litmanen",
        "aliases": [
          "litmanen",
          "jari litmanen"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "primeira-50-goals",
    "prompt": "Name a player with 50 or more Primeira Liga goals.",
    "answers": [
      {
        "label": "Fernando Peyroteo",
        "aliases": [
          "peyroteo",
          "fernando peyroteo"
        ],
        "weight": 20
      },
      {
        "label": "Eusebio",
        "aliases": [
          "eusebio"
        ],
        "weight": 10
      },
      {
        "label": "Fernando Gomes",
        "aliases": [
          "gomes",
          "fernando gomes"
        ],
        "weight": 18
      },
      {
        "label": "Jose Aguas",
        "aliases": [
          "aguas",
          "jose aguas"
        ],
        "weight": 28
      },
      {
        "label": "Nene",
        "aliases": [
          "nene"
        ],
        "weight": 30
      },
      {
        "label": "Rui Barros",
        "aliases": [
          "barros",
          "rui barros"
        ],
        "weight": 34
      },
      {
        "label": "Mario Jardel",
        "aliases": [
          "jardel",
          "mario jardel"
        ],
        "weight": 14
      },
      {
        "label": "Liédson",
        "aliases": [
          "liedson",
          "liédson"
        ],
        "weight": 24
      },
      {
        "label": "Jackson Martinez",
        "aliases": [
          "martinez",
          "jackson martinez"
        ],
        "weight": 22
      },
      {
        "label": "Bas Dost",
        "aliases": [
          "dost",
          "bas dost"
        ],
        "weight": 26
      },
      {
        "label": "Jonas",
        "aliases": [
          "jonas"
        ],
        "weight": 23
      },
      {
        "label": "Pizzi",
        "aliases": [
          "pizzi"
        ],
        "weight": 32
      },
      {
        "label": "Ricardo Quaresma",
        "aliases": [
          "quaresma",
          "ricardo quaresma"
        ],
        "weight": 27
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 16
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
        "label": "Joao Pinto",
        "aliases": [
          "joao pinto",
          "pinto"
        ],
        "weight": 31
      },
      {
        "label": "Deco",
        "aliases": [
          "deco"
        ],
        "weight": 29
      },
      {
        "label": "Simao",
        "aliases": [
          "simao sabrosa",
          "simao"
        ],
        "weight": 33
      },
      {
        "label": "Nuno Gomes",
        "aliases": [
          "nuno gomes",
          "gomes"
        ],
        "weight": 35
      },
      {
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "scottish-50-goals",
    "prompt": "Name a player with 50 or more Scottish Premiership/top-flight goals.",
    "answers": [
      {
        "label": "Jimmy McGrory",
        "aliases": [
          "mcgrory",
          "jimmy mcgrory"
        ],
        "weight": 14
      },
      {
        "label": "Bob McPhail",
        "aliases": [
          "mcphail",
          "bob mcphail"
        ],
        "weight": 28
      },
      {
        "label": "Hughie Gallacher",
        "aliases": [
          "gallacher",
          "hughie gallacher"
        ],
        "weight": 26
      },
      {
        "label": "Ally McCoist",
        "aliases": [
          "mccoist",
          "ally mccoist"
        ],
        "weight": 12
      },
      {
        "label": "Henrik Larsson",
        "aliases": [
          "larsson",
          "henrik larsson"
        ],
        "weight": 10
      },
      {
        "label": "Willie Wallace",
        "aliases": [
          "wallace",
          "willie wallace"
        ],
        "weight": 30
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish",
          "kenny dalglish"
        ],
        "weight": 16
      },
      {
        "label": "Joe Harper",
        "aliases": [
          "harper",
          "joe harper"
        ],
        "weight": 32
      },
      {
        "label": "Willie Irvine",
        "aliases": [
          "irvine",
          "willie irvine"
        ],
        "weight": 34
      },
      {
        "label": "Brian McClair",
        "aliases": [
          "mcclair",
          "brian mcclair"
        ],
        "weight": 24
      },
      {
        "label": "Charlie Nicholas",
        "aliases": [
          "nicholas",
          "charlie nicholas"
        ],
        "weight": 27
      },
      {
        "label": "Mo Johnston",
        "aliases": [
          "johnston",
          "mo johnston"
        ],
        "weight": 29
      },
      {
        "label": "John Hartson",
        "aliases": [
          "hartson",
          "john hartson"
        ],
        "weight": 25
      },
      {
        "label": "Kris Boyd",
        "aliases": [
          "boyd",
          "kris boyd"
        ],
        "weight": 18
      },
      {
        "label": "Steven Fletcher",
        "aliases": [
          "fletcher",
          "steven fletcher"
        ],
        "weight": 31
      },
      {
        "label": "Derek Riordan",
        "aliases": [
          "riordan",
          "derek riordan"
        ],
        "weight": 33
      },
      {
        "label": "Scott McDonald",
        "aliases": [
          "mcdonald",
          "scott mcdonald"
        ],
        "weight": 35
      },
      {
        "label": "Gary Hooper",
        "aliases": [
          "hooper",
          "gary hooper"
        ],
        "weight": 22
      },
      {
        "label": "Leigh Griffiths",
        "aliases": [
          "griffiths",
          "leigh griffiths"
        ],
        "weight": 20
      },
      {
        "label": "James Forrest",
        "aliases": [
          "forrest",
          "james forrest"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "mls-50-goals",
    "prompt": "Name a player with 50 or more MLS regular-season goals.",
    "answers": [
      {
        "label": "Chris Wondolowski",
        "aliases": [
          "wondo",
          "wondolowski",
          "chris wondolowski"
        ],
        "weight": 12
      },
      {
        "label": "Landon Donovan",
        "aliases": [
          "donovan",
          "landon donovan"
        ],
        "weight": 10
      },
      {
        "label": "Jeff Cunningham",
        "aliases": [
          "cunningham",
          "jeff cunningham"
        ],
        "weight": 22
      },
      {
        "label": "Jaime Moreno",
        "aliases": [
          "moreno",
          "jaime moreno"
        ],
        "weight": 24
      },
      {
        "label": "Ante Razov",
        "aliases": [
          "razov",
          "ante razov"
        ],
        "weight": 26
      },
      {
        "label": "Jason Kreis",
        "aliases": [
          "kreis",
          "jason kreis"
        ],
        "weight": 28
      },
      {
        "label": "Dwayne De Rosario",
        "aliases": [
          "de rosario",
          "dwayne de rosario",
          "rosario"
        ],
        "weight": 20
      },
      {
        "label": "Taylor Twellman",
        "aliases": [
          "twellman",
          "taylor twellman"
        ],
        "weight": 30
      },
      {
        "label": "Edson Buddle",
        "aliases": [
          "buddle",
          "edson buddle"
        ],
        "weight": 32
      },
      {
        "label": "Carlos Ruiz",
        "aliases": [
          "ruiz",
          "carlos ruiz"
        ],
        "weight": 29
      },
      {
        "label": "Kei Kamara",
        "aliases": [
          "kamara",
          "kei kamara"
        ],
        "weight": 18
      },
      {
        "label": "Bradley Wright-Phillips",
        "aliases": [
          "wright phillips",
          "bwp",
          "bradley wright-phillips",
          "wright-phillips"
        ],
        "weight": 14
      },
      {
        "label": "Josef Martinez",
        "aliases": [
          "martinez",
          "josef martinez"
        ],
        "weight": 16
      },
      {
        "label": "Sebastian Giovinco",
        "aliases": [
          "giovinco",
          "sebastian giovinco"
        ],
        "weight": 19
      },
      {
        "label": "David Villa",
        "aliases": [
          "villa",
          "david villa"
        ],
        "weight": 21
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "zlatan ibrahimovic",
          "ibrahimovic"
        ],
        "weight": 15
      },
      {
        "label": "Carlos Vela",
        "aliases": [
          "vela",
          "carlos vela"
        ],
        "weight": 17
      },
      {
        "label": "Diego Valeri",
        "aliases": [
          "valeri",
          "diego valeri"
        ],
        "weight": 25
      },
      {
        "label": "Federico Higuain",
        "aliases": [
          "higuain",
          "federico higuain"
        ],
        "weight": 31
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "keane",
          "robbie keane"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "laliga-pichichi",
    "prompt": "Name a La Liga Pichichi (top scorer) winner.",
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
        "label": "Telmo Zarra",
        "aliases": [
          "zarra",
          "telmo zarra"
        ],
        "weight": 18
      },
      {
        "label": "Hugo Sanchez",
        "aliases": [
          "sanchez",
          "hugo sanchez"
        ],
        "weight": 20
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 14
      },
      {
        "label": "Alfredo Di Stefano",
        "aliases": [
          "di stefano",
          "alfredo di stefano",
          "stefano"
        ],
        "weight": 22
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
        "label": "Luis Suarez",
        "aliases": [
          "suarez miramontes",
          "luis suarez",
          "suarez"
        ],
        "weight": 28
      },
      {
        "label": "Ferenc Puskas",
        "aliases": [
          "puskas",
          "ferenc puskas"
        ],
        "weight": 24
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "eto o",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 26
      },
      {
        "label": "Diego Forlan",
        "aliases": [
          "forlan",
          "diego forlan"
        ],
        "weight": 30
      },
      {
        "label": "David Villa",
        "aliases": [
          "villa",
          "david villa"
        ],
        "weight": 16
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann",
          "antoine griezmann"
        ],
        "weight": 19
      },
      {
        "label": "Iago Aspas",
        "aliases": [
          "aspas",
          "iago aspas"
        ],
        "weight": 34
      },
      {
        "label": "Aritz Aduriz",
        "aliases": [
          "aduriz",
          "aritz aduriz"
        ],
        "weight": 32
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 29
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 27
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 15
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario",
          "ronaldo"
        ],
        "weight": 17
      },
      {
        "label": "Quini",
        "aliases": [
          "quini"
        ],
        "weight": 36
      },
      {
        "label": "Mundo",
        "aliases": [
          "mundo"
        ],
        "weight": 38
      },
      {
        "label": "Cesar Rodriguez",
        "aliases": [
          "cesar",
          "cesar rodriguez",
          "rodriguez"
        ],
        "weight": 37
      }
    ]
  },
  {
    "id": "seriea-capocannoniere",
    "prompt": "Name a Serie A Capocannoniere (top scorer) winner.",
    "answers": [
      {
        "label": "Silvio Piola",
        "aliases": [
          "piola",
          "silvio piola"
        ],
        "weight": 22
      },
      {
        "label": "Francesco Totti",
        "aliases": [
          "totti",
          "francesco totti"
        ],
        "weight": 14
      },
      {
        "label": "Gunnar Nordahl",
        "aliases": [
          "nordahl",
          "gunnar nordahl"
        ],
        "weight": 20
      },
      {
        "label": "Giuseppe Meazza",
        "aliases": [
          "meazza",
          "giuseppe meazza"
        ],
        "weight": 24
      },
      {
        "label": "Jose Altafini",
        "aliases": [
          "altafini",
          "jose altafini"
        ],
        "weight": 28
      },
      {
        "label": "Antonio Di Natale",
        "aliases": [
          "di natale",
          "antonio di natale",
          "natale"
        ],
        "weight": 18
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "baggio",
          "roberto baggio"
        ],
        "weight": 16
      },
      {
        "label": "Alessandro Del Piero",
        "aliases": [
          "del piero",
          "alessandro del piero",
          "piero"
        ],
        "weight": 12
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi",
          "filippo inzaghi"
        ],
        "weight": 19
      },
      {
        "label": "Gabriel Batistuta",
        "aliases": [
          "batistuta",
          "gabriel batistuta"
        ],
        "weight": 17
      },
      {
        "label": "Ciro Immobile",
        "aliases": [
          "immobile",
          "ciro immobile"
        ],
        "weight": 15
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain",
          "gonzalo higuain"
        ],
        "weight": 21
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic",
          "zlatan ibrahimovic"
        ],
        "weight": 13
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko",
          "andriy shevchenko"
        ],
        "weight": 23
      },
      {
        "label": "Christian Vieri",
        "aliases": [
          "vieri",
          "christian vieri"
        ],
        "weight": 25
      },
      {
        "label": "Luca Toni",
        "aliases": [
          "toni",
          "luca toni"
        ],
        "weight": 27
      },
      {
        "label": "Alberto Gilardino",
        "aliases": [
          "gilardino",
          "alberto gilardino"
        ],
        "weight": 33
      },
      {
        "label": "Fabio Quagliarella",
        "aliases": [
          "quagliarella",
          "fabio quagliarella"
        ],
        "weight": 31
      },
      {
        "label": "Antonio Cassano",
        "aliases": [
          "cassano",
          "antonio cassano"
        ],
        "weight": 29
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "icardi",
          "mauro icardi"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "bundesliga-torjager",
    "prompt": "Name a Bundesliga Torjägerkanne (top scorer) winner.",
    "answers": [
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller",
          "gerd muller"
        ],
        "weight": 8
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
        "label": "Klaus Fischer",
        "aliases": [
          "fischer",
          "klaus fischer"
        ],
        "weight": 22
      },
      {
        "label": "Jupp Heynckes",
        "aliases": [
          "heynckes",
          "jupp heynckes"
        ],
        "weight": 24
      },
      {
        "label": "Manfred Burgsmuller",
        "aliases": [
          "burgsmuller",
          "manfred burgsmuller"
        ],
        "weight": 30
      },
      {
        "label": "Claudio Pizarro",
        "aliases": [
          "pizarro",
          "claudio pizarro"
        ],
        "weight": 18
      },
      {
        "label": "Stefan Kuntz",
        "aliases": [
          "kuntz",
          "stefan kuntz"
        ],
        "weight": 32
      },
      {
        "label": "Dieter Muller",
        "aliases": [
          "dieter muller",
          "muller"
        ],
        "weight": 28
      },
      {
        "label": "Klaus Allofs",
        "aliases": [
          "allofs",
          "klaus allofs"
        ],
        "weight": 26
      },
      {
        "label": "Mario Gomez",
        "aliases": [
          "gomez",
          "mario gomez"
        ],
        "weight": 20
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "thomas muller",
          "muller"
        ],
        "weight": 14
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "auba",
          "pierre-emerick aubameyang"
        ],
        "weight": 16
      },
      {
        "label": "Ulf Kirsten",
        "aliases": [
          "kirsten",
          "ulf kirsten"
        ],
        "weight": 27
      },
      {
        "label": "Giovane Elber",
        "aliases": [
          "elber",
          "giovane elber"
        ],
        "weight": 25
      },
      {
        "label": "Karl-Heinz Rummenigge",
        "aliases": [
          "rummenigge",
          "karl-heinz rummenigge"
        ],
        "weight": 19
      },
      {
        "label": "Lothar Emmerich",
        "aliases": [
          "emmerich",
          "lothar emmerich"
        ],
        "weight": 34
      },
      {
        "label": "Horst Hrubesch",
        "aliases": [
          "hrubesch",
          "horst hrubesch"
        ],
        "weight": 33
      },
      {
        "label": "Fredi Bobic",
        "aliases": [
          "bobic",
          "fredi bobic"
        ],
        "weight": 35
      },
      {
        "label": "Vedad Ibisevic",
        "aliases": [
          "ibisevic",
          "vedad ibisevic"
        ],
        "weight": 36
      },
      {
        "label": "Nils Petersen",
        "aliases": [
          "petersen",
          "nils petersen"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "ligue1-top-scorer",
    "prompt": "Name a Ligue 1 top scorer (Golden Boot) winner.",
    "answers": [
      {
        "label": "Delio Onnis",
        "aliases": [
          "onnis",
          "delio onnis"
        ],
        "weight": 18
      },
      {
        "label": "Bernard Lacombe",
        "aliases": [
          "lacombe",
          "bernard lacombe"
        ],
        "weight": 24
      },
      {
        "label": "Herve Revelli",
        "aliases": [
          "revelli",
          "herve revelli"
        ],
        "weight": 26
      },
      {
        "label": "Thaddee Cisowski",
        "aliases": [
          "cisowski",
          "thaddee cisowski"
        ],
        "weight": 30
      },
      {
        "label": "Roger Piantoni",
        "aliases": [
          "piantoni",
          "roger piantoni"
        ],
        "weight": 32
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 8
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic",
          "zlatan ibrahimovic"
        ],
        "weight": 12
      },
      {
        "label": "Edinson Cavani",
        "aliases": [
          "cavani",
          "edinson cavani"
        ],
        "weight": 14
      },
      {
        "label": "Jean-Pierre Papin",
        "aliases": [
          "papin",
          "jean-pierre papin"
        ],
        "weight": 16
      },
      {
        "label": "Carlos Bianchi",
        "aliases": [
          "bianchi",
          "carlos bianchi"
        ],
        "weight": 22
      },
      {
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 20
      },
      {
        "label": "Sonny Anderson",
        "aliases": [
          "anderson",
          "sonny anderson"
        ],
        "weight": 28
      },
      {
        "label": "Bafetimbi Gomis",
        "aliases": [
          "gomis",
          "bafetimbi gomis"
        ],
        "weight": 29
      },
      {
        "label": "Alexandre Lacazette",
        "aliases": [
          "lacazette",
          "alexandre lacazette"
        ],
        "weight": 19
      },
      {
        "label": "Wissam Ben Yedder",
        "aliases": [
          "ben yedder",
          "wissam ben yedder",
          "yedder"
        ],
        "weight": 21
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "pierre-emerick aubameyang"
        ],
        "weight": 23
      },
      {
        "label": "André-Pierre Gignac",
        "aliases": [
          "gignac",
          "andré-pierre gignac"
        ],
        "weight": 25
      },
      {
        "label": "Steve Savidan",
        "aliases": [
          "savidan",
          "steve savidan"
        ],
        "weight": 36
      },
      {
        "label": "Mamadou Niang",
        "aliases": [
          "niang",
          "mamadou niang"
        ],
        "weight": 34
      },
      {
        "label": "Shabani Nonda",
        "aliases": [
          "nonda",
          "shabani nonda"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "eredivisie-top-scorer",
    "prompt": "Name an Eredivisie top scorer winner.",
    "answers": [
      {
        "label": "Willy van der Kuijlen",
        "aliases": [
          "van der kuijlen",
          "willy van der kuijlen",
          "kuijlen"
        ],
        "weight": 16
      },
      {
        "label": "Ruud Geels",
        "aliases": [
          "geels",
          "ruud geels"
        ],
        "weight": 20
      },
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff",
          "johan cruyff"
        ],
        "weight": 12
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten",
          "marco van basten",
          "basten"
        ],
        "weight": 14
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
        "label": "Klaas-Jan Huntelaar",
        "aliases": [
          "huntelaar",
          "klaas-jan huntelaar"
        ],
        "weight": 22
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 19
      },
      {
        "label": "Romario",
        "aliases": [
          "romario"
        ],
        "weight": 24
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario",
          "ronaldo"
        ],
        "weight": 21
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
        "label": "Mateja Kezman",
        "aliases": [
          "kezman",
          "mateja kezman"
        ],
        "weight": 28
      },
      {
        "label": "Dirk Kuyt",
        "aliases": [
          "kuyt",
          "dirk kuyt"
        ],
        "weight": 25
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
        ],
        "weight": 17
      },
      {
        "label": "Luuk de Jong",
        "aliases": [
          "de jong",
          "luuk de jong",
          "jong"
        ],
        "weight": 23
      },
      {
        "label": "Steven Berghuis",
        "aliases": [
          "berghuis",
          "steven berghuis"
        ],
        "weight": 30
      },
      {
        "label": "Memphis Depay",
        "aliases": [
          "memphis",
          "depay",
          "memphis depay"
        ],
        "weight": 27
      },
      {
        "label": "Patrick Kluivert",
        "aliases": [
          "kluivert",
          "patrick kluivert"
        ],
        "weight": 29
      },
      {
        "label": "Ronald Koeman",
        "aliases": [
          "koeman",
          "ronald koeman"
        ],
        "weight": 31
      },
      {
        "label": "Wim Kieft",
        "aliases": [
          "kieft",
          "wim kieft"
        ],
        "weight": 33
      },
      {
        "label": "Jari Litmanen",
        "aliases": [
          "litmanen",
          "jari litmanen"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "primeira-top-scorer",
    "prompt": "Name a Portuguese Primeira Liga top scorer winner.",
    "answers": [
      {
        "label": "Fernando Peyroteo",
        "aliases": [
          "peyroteo",
          "fernando peyroteo"
        ],
        "weight": 20
      },
      {
        "label": "Eusebio",
        "aliases": [
          "eusebio"
        ],
        "weight": 10
      },
      {
        "label": "Fernando Gomes",
        "aliases": [
          "gomes",
          "fernando gomes"
        ],
        "weight": 18
      },
      {
        "label": "Jose Aguas",
        "aliases": [
          "aguas",
          "jose aguas"
        ],
        "weight": 28
      },
      {
        "label": "Nene",
        "aliases": [
          "nene"
        ],
        "weight": 30
      },
      {
        "label": "Rui Barros",
        "aliases": [
          "barros",
          "rui barros"
        ],
        "weight": 34
      },
      {
        "label": "Mario Jardel",
        "aliases": [
          "jardel",
          "mario jardel"
        ],
        "weight": 14
      },
      {
        "label": "Liédson",
        "aliases": [
          "liedson",
          "liédson"
        ],
        "weight": 24
      },
      {
        "label": "Jackson Martinez",
        "aliases": [
          "martinez",
          "jackson martinez"
        ],
        "weight": 22
      },
      {
        "label": "Bas Dost",
        "aliases": [
          "dost",
          "bas dost"
        ],
        "weight": 26
      },
      {
        "label": "Jonas",
        "aliases": [
          "jonas"
        ],
        "weight": 23
      },
      {
        "label": "Pizzi",
        "aliases": [
          "pizzi"
        ],
        "weight": 32
      },
      {
        "label": "Ricardo Quaresma",
        "aliases": [
          "quaresma",
          "ricardo quaresma"
        ],
        "weight": 27
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 16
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
        "label": "Joao Pinto",
        "aliases": [
          "joao pinto",
          "pinto"
        ],
        "weight": 31
      },
      {
        "label": "Deco",
        "aliases": [
          "deco"
        ],
        "weight": 29
      },
      {
        "label": "Simao",
        "aliases": [
          "simao sabrosa",
          "simao"
        ],
        "weight": 33
      },
      {
        "label": "Nuno Gomes",
        "aliases": [
          "nuno gomes",
          "gomes"
        ],
        "weight": 35
      },
      {
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "scottish-top-scorer",
    "prompt": "Name a Scottish Premiership/top-flight top scorer.",
    "answers": [
      {
        "label": "Jimmy McGrory",
        "aliases": [
          "mcgrory",
          "jimmy mcgrory"
        ],
        "weight": 14
      },
      {
        "label": "Bob McPhail",
        "aliases": [
          "mcphail",
          "bob mcphail"
        ],
        "weight": 28
      },
      {
        "label": "Hughie Gallacher",
        "aliases": [
          "gallacher",
          "hughie gallacher"
        ],
        "weight": 26
      },
      {
        "label": "Ally McCoist",
        "aliases": [
          "mccoist",
          "ally mccoist"
        ],
        "weight": 12
      },
      {
        "label": "Henrik Larsson",
        "aliases": [
          "larsson",
          "henrik larsson"
        ],
        "weight": 10
      },
      {
        "label": "Willie Wallace",
        "aliases": [
          "wallace",
          "willie wallace"
        ],
        "weight": 30
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish",
          "kenny dalglish"
        ],
        "weight": 16
      },
      {
        "label": "Joe Harper",
        "aliases": [
          "harper",
          "joe harper"
        ],
        "weight": 32
      },
      {
        "label": "Willie Irvine",
        "aliases": [
          "irvine",
          "willie irvine"
        ],
        "weight": 34
      },
      {
        "label": "Brian McClair",
        "aliases": [
          "mcclair",
          "brian mcclair"
        ],
        "weight": 24
      },
      {
        "label": "Charlie Nicholas",
        "aliases": [
          "nicholas",
          "charlie nicholas"
        ],
        "weight": 27
      },
      {
        "label": "Mo Johnston",
        "aliases": [
          "johnston",
          "mo johnston"
        ],
        "weight": 29
      },
      {
        "label": "John Hartson",
        "aliases": [
          "hartson",
          "john hartson"
        ],
        "weight": 25
      },
      {
        "label": "Kris Boyd",
        "aliases": [
          "boyd",
          "kris boyd"
        ],
        "weight": 18
      },
      {
        "label": "Steven Fletcher",
        "aliases": [
          "fletcher",
          "steven fletcher"
        ],
        "weight": 31
      },
      {
        "label": "Derek Riordan",
        "aliases": [
          "riordan",
          "derek riordan"
        ],
        "weight": 33
      },
      {
        "label": "Scott McDonald",
        "aliases": [
          "mcdonald",
          "scott mcdonald"
        ],
        "weight": 35
      },
      {
        "label": "Gary Hooper",
        "aliases": [
          "hooper",
          "gary hooper"
        ],
        "weight": 22
      },
      {
        "label": "Leigh Griffiths",
        "aliases": [
          "griffiths",
          "leigh griffiths"
        ],
        "weight": 20
      },
      {
        "label": "James Forrest",
        "aliases": [
          "forrest",
          "james forrest"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "mls-golden-boot",
    "prompt": "Name an MLS Golden Boot winner.",
    "answers": [
      {
        "label": "Chris Wondolowski",
        "aliases": [
          "wondo",
          "wondolowski",
          "chris wondolowski"
        ],
        "weight": 12
      },
      {
        "label": "Landon Donovan",
        "aliases": [
          "donovan",
          "landon donovan"
        ],
        "weight": 10
      },
      {
        "label": "Jeff Cunningham",
        "aliases": [
          "cunningham",
          "jeff cunningham"
        ],
        "weight": 22
      },
      {
        "label": "Jaime Moreno",
        "aliases": [
          "moreno",
          "jaime moreno"
        ],
        "weight": 24
      },
      {
        "label": "Ante Razov",
        "aliases": [
          "razov",
          "ante razov"
        ],
        "weight": 26
      },
      {
        "label": "Jason Kreis",
        "aliases": [
          "kreis",
          "jason kreis"
        ],
        "weight": 28
      },
      {
        "label": "Dwayne De Rosario",
        "aliases": [
          "de rosario",
          "dwayne de rosario",
          "rosario"
        ],
        "weight": 20
      },
      {
        "label": "Taylor Twellman",
        "aliases": [
          "twellman",
          "taylor twellman"
        ],
        "weight": 30
      },
      {
        "label": "Edson Buddle",
        "aliases": [
          "buddle",
          "edson buddle"
        ],
        "weight": 32
      },
      {
        "label": "Carlos Ruiz",
        "aliases": [
          "ruiz",
          "carlos ruiz"
        ],
        "weight": 29
      },
      {
        "label": "Kei Kamara",
        "aliases": [
          "kamara",
          "kei kamara"
        ],
        "weight": 18
      },
      {
        "label": "Bradley Wright-Phillips",
        "aliases": [
          "wright phillips",
          "bwp",
          "bradley wright-phillips",
          "wright-phillips"
        ],
        "weight": 14
      },
      {
        "label": "Josef Martinez",
        "aliases": [
          "martinez",
          "josef martinez"
        ],
        "weight": 16
      },
      {
        "label": "Sebastian Giovinco",
        "aliases": [
          "giovinco",
          "sebastian giovinco"
        ],
        "weight": 19
      },
      {
        "label": "David Villa",
        "aliases": [
          "villa",
          "david villa"
        ],
        "weight": 21
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "zlatan ibrahimovic",
          "ibrahimovic"
        ],
        "weight": 15
      },
      {
        "label": "Carlos Vela",
        "aliases": [
          "vela",
          "carlos vela"
        ],
        "weight": 17
      },
      {
        "label": "Diego Valeri",
        "aliases": [
          "valeri",
          "diego valeri"
        ],
        "weight": 25
      },
      {
        "label": "Federico Higuain",
        "aliases": [
          "higuain",
          "federico higuain"
        ],
        "weight": 31
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "keane",
          "robbie keane"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "pl-50-assists",
    "prompt": "Name a player with 50 or more Premier League assists.",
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
          "fernandes",
          "fernandez",
          "enzo fernandez"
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
      }
    ]
  },
  {
    "id": "pl-20-assists",
    "prompt": "Name a player with 20 or more Premier League assists.",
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
          "fernandes",
          "fernandez",
          "enzo fernandez"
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
      }
    ]
  },
  {
    "id": "laliga-playmaker",
    "prompt": "Name a player famous for creating chances in La Liga (high assist tallies).",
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
        "weight": 12
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta",
          "andres iniesta"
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
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 20
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 15
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "mesut ozil"
        ],
        "weight": 19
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
        "label": "David Silva",
        "aliases": [
          "silva",
          "david silva"
        ],
        "weight": 17
      },
      {
        "label": "Isco",
        "aliases": [
          "isco"
        ],
        "weight": 28
      },
      {
        "label": "James Rodriguez",
        "aliases": [
          "james",
          "james rodriguez",
          "rodriguez"
        ],
        "weight": 26
      },
      {
        "label": "Ivan Rakitic",
        "aliases": [
          "rakitic",
          "ivan rakitic"
        ],
        "weight": 24
      },
      {
        "label": "Dani Parejo",
        "aliases": [
          "parejo",
          "dani parejo"
        ],
        "weight": 30
      },
      {
        "label": "Koke",
        "aliases": [
          "koke"
        ],
        "weight": 23
      },
      {
        "label": "Saul Niguez",
        "aliases": [
          "saul",
          "saul niguez",
          "niguez"
        ],
        "weight": 32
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
        "weight": 21
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 13
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "seriea-playmaker",
    "prompt": "Name a Serie A playmaker known for assists and chance creation.",
    "answers": [
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "pirlo",
          "andrea pirlo"
        ],
        "weight": 10
      },
      {
        "label": "Francesco Totti",
        "aliases": [
          "totti",
          "francesco totti"
        ],
        "weight": 12
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "baggio",
          "roberto baggio"
        ],
        "weight": 14
      },
      {
        "label": "Alessandro Del Piero",
        "aliases": [
          "del piero",
          "alessandro del piero",
          "piero"
        ],
        "weight": 16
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
        "label": "Antonio Cassano",
        "aliases": [
          "cassano",
          "antonio cassano"
        ],
        "weight": 24
      },
      {
        "label": "Francesco Lodi",
        "aliases": [
          "lodi",
          "francesco lodi"
        ],
        "weight": 36
      },
      {
        "label": "Marek Hamsik",
        "aliases": [
          "hamsik",
          "marek hamsik"
        ],
        "weight": 22
      },
      {
        "label": "Lorenzo Insigne",
        "aliases": [
          "insigne",
          "lorenzo insigne"
        ],
        "weight": 20
      },
      {
        "label": "Papu Gomez",
        "aliases": [
          "papu",
          "papu gomez",
          "gomez"
        ],
        "weight": 26
      },
      {
        "label": "Luis Alberto",
        "aliases": [
          "luis alberto",
          "alberto"
        ],
        "weight": 28
      },
      {
        "label": "Sergej Milinkovic-Savic",
        "aliases": [
          "milinkovic",
          "sergej milinkovic-savic",
          "milinkovic-savic"
        ],
        "weight": 23
      },
      {
        "label": "Hakan Calhanoglu",
        "aliases": [
          "calhanoglu",
          "hakan calhanoglu"
        ],
        "weight": 19
      },
      {
        "label": "Piotr Zielinski",
        "aliases": [
          "zielinski",
          "piotr zielinski"
        ],
        "weight": 27
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 30
      },
      {
        "label": "Juan Sebastian Veron",
        "aliases": [
          "veron",
          "juan sebastian veron"
        ],
        "weight": 25
      },
      {
        "label": "Gianni Rivera",
        "aliases": [
          "rivera",
          "gianni rivera"
        ],
        "weight": 32
      },
      {
        "label": "Giuseppe Signori",
        "aliases": [
          "signori",
          "giuseppe signori"
        ],
        "weight": 29
      },
      {
        "label": "Rui Costa",
        "aliases": [
          "rui costa",
          "costa"
        ],
        "weight": 21
      },
      {
        "label": "Clarence Seedorf",
        "aliases": [
          "seedorf",
          "clarence seedorf"
        ],
        "weight": 17
      }
    ]
  },
  {
    "id": "belgian-pro-league-winner",
    "prompt": "Name a club that has won the Belgian Pro League / First Division.",
    "answers": [
      {
        "label": "Anderlecht",
        "aliases": [
          "anderlecht"
        ],
        "weight": 8
      },
      {
        "label": "Club Brugge",
        "aliases": [
          "brugge",
          "club bruges",
          "club brugge"
        ],
        "weight": 10
      },
      {
        "label": "Standard Liege",
        "aliases": [
          "standard",
          "standard liege",
          "liege"
        ],
        "weight": 16
      },
      {
        "label": "Union Saint-Gilloise",
        "aliases": [
          "union sg",
          "usg",
          "union saint-gilloise",
          "saint-gilloise"
        ],
        "weight": 22
      },
      {
        "label": "Genk",
        "aliases": [
          "racing genk",
          "genk"
        ],
        "weight": 18
      },
      {
        "label": "Antwerp",
        "aliases": [
          "antwerp"
        ],
        "weight": 20
      },
      {
        "label": "Gent",
        "aliases": [
          "kaa gent",
          "gent"
        ],
        "weight": 24
      },
      {
        "label": "Mechelen",
        "aliases": [
          "kv mechelen",
          "mechelen"
        ],
        "weight": 30
      },
      {
        "label": "Beveren",
        "aliases": [
          "beveren"
        ],
        "weight": 32
      },
      {
        "label": "Lierse",
        "aliases": [
          "lierse"
        ],
        "weight": 34
      },
      {
        "label": "Waregem",
        "aliases": [
          "zulte waregem",
          "waregem"
        ],
        "weight": 36
      },
      {
        "label": "Charleroi",
        "aliases": [
          "charleroi"
        ],
        "weight": 33
      },
      {
        "label": "Cercle Brugge",
        "aliases": [
          "cercle",
          "cercle brugge",
          "brugge"
        ],
        "weight": 35
      },
      {
        "label": "Beerschot",
        "aliases": [
          "beerschot"
        ],
        "weight": 37
      },
      {
        "label": "Lokeren",
        "aliases": [
          "lokeren"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "turkish-super-lig-winner",
    "prompt": "Name a club that has won the Turkish Süper Lig.",
    "answers": [
      {
        "label": "Galatasaray",
        "aliases": [
          "galatasaray"
        ],
        "weight": 8
      },
      {
        "label": "Fenerbahce",
        "aliases": [
          "fenerbahçe",
          "fenerbahce"
        ],
        "weight": 10
      },
      {
        "label": "Besiktas",
        "aliases": [
          "beşiktaş",
          "besiktas"
        ],
        "weight": 12
      },
      {
        "label": "Trabzonspor",
        "aliases": [
          "trabzonspor"
        ],
        "weight": 16
      },
      {
        "label": "Bursaspor",
        "aliases": [
          "bursaspor"
        ],
        "weight": 24
      },
      {
        "label": "Istanbul Basaksehir",
        "aliases": [
          "basaksehir",
          "istanbul basaksehir"
        ],
        "weight": 22
      },
      {
        "label": "Ankaragucu",
        "aliases": [
          "ankaragücü",
          "ankaragucu"
        ],
        "weight": 32
      },
      {
        "label": "Eskisehirspor",
        "aliases": [
          "eskisehirspor"
        ],
        "weight": 34
      },
      {
        "label": "Goztepe",
        "aliases": [
          "göztepe",
          "goztepe"
        ],
        "weight": 36
      },
      {
        "label": "Genclerbirligi",
        "aliases": [
          "gençlerbirliği",
          "genclerbirligi"
        ],
        "weight": 35
      },
      {
        "label": "Kocaelispor",
        "aliases": [
          "kocaelispor"
        ],
        "weight": 37
      },
      {
        "label": "Samsunspor",
        "aliases": [
          "samsunspor"
        ],
        "weight": 33
      },
      {
        "label": "Sivasspor",
        "aliases": [
          "sivasspor"
        ],
        "weight": 30
      },
      {
        "label": "Kayserispor",
        "aliases": [
          "kayserispor"
        ],
        "weight": 31
      },
      {
        "label": "Gaziantepspor",
        "aliases": [
          "gaziantepspor"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "greek-super-league-winner",
    "prompt": "Name a club that has won the Greek Super League / Alpha Ethniki.",
    "answers": [
      {
        "label": "Olympiacos",
        "aliases": [
          "olympiakos",
          "olympiacos"
        ],
        "weight": 8
      },
      {
        "label": "Panathinaikos",
        "aliases": [
          "panathinaikos"
        ],
        "weight": 12
      },
      {
        "label": "AEK Athens",
        "aliases": [
          "aek",
          "aek athens",
          "athens"
        ],
        "weight": 14
      },
      {
        "label": "PAOK",
        "aliases": [
          "paok"
        ],
        "weight": 16
      },
      {
        "label": "Aris",
        "aliases": [
          "aris thessaloniki",
          "aris"
        ],
        "weight": 24
      },
      {
        "label": "Larissa",
        "aliases": [
          "larissa"
        ],
        "weight": 28
      },
      {
        "label": "OFI Crete",
        "aliases": [
          "ofi",
          "ofi crete",
          "crete"
        ],
        "weight": 32
      },
      {
        "label": "Iraklis",
        "aliases": [
          "iraklis"
        ],
        "weight": 34
      },
      {
        "label": "Ethnikos Piraeus",
        "aliases": [
          "ethnikos",
          "ethnikos piraeus",
          "piraeus"
        ],
        "weight": 36
      },
      {
        "label": "Apollon Smyrnis",
        "aliases": [
          "apollon",
          "apollon smyrnis",
          "smyrnis"
        ],
        "weight": 38
      },
      {
        "label": "Panionios",
        "aliases": [
          "panionios"
        ],
        "weight": 35
      },
      {
        "label": "Asteras Tripolis",
        "aliases": [
          "asteras",
          "asteras tripolis",
          "tripolis"
        ],
        "weight": 33
      },
      {
        "label": "Atromitos",
        "aliases": [
          "atromitos"
        ],
        "weight": 31
      },
      {
        "label": "Levadiakos",
        "aliases": [
          "levadiakos"
        ],
        "weight": 37
      },
      {
        "label": "Xanthi",
        "aliases": [
          "xanthi"
        ],
        "weight": 39
      }
    ]
  },
  {
    "id": "austrian-bundesliga-winner",
    "prompt": "Name a club that has won the Austrian Bundesliga.",
    "answers": [
      {
        "label": "Rapid Wien",
        "aliases": [
          "rapid vienna",
          "rapid wien",
          "wien"
        ],
        "weight": 12
      },
      {
        "label": "Austria Wien",
        "aliases": [
          "austria vienna",
          "austria wien",
          "wien"
        ],
        "weight": 14
      },
      {
        "label": "Red Bull Salzburg",
        "aliases": [
          "salzburg",
          "rb salzburg",
          "red bull salzburg"
        ],
        "weight": 8
      },
      {
        "label": "Sturm Graz",
        "aliases": [
          "sturm graz",
          "graz"
        ],
        "weight": 18
      },
      {
        "label": "Wacker Innsbruck",
        "aliases": [
          "innsbruck",
          "wacker innsbruck"
        ],
        "weight": 26
      },
      {
        "label": "LASK",
        "aliases": [
          "lask linz",
          "lask"
        ],
        "weight": 24
      },
      {
        "label": "Grazer AK",
        "aliases": [
          "gak",
          "grazer ak"
        ],
        "weight": 28
      },
      {
        "label": "Admira Wacker",
        "aliases": [
          "admira",
          "admira wacker",
          "wacker"
        ],
        "weight": 32
      },
      {
        "label": "Wiener Sport-Club",
        "aliases": [
          "wien sportclub",
          "wiener sport-club",
          "sport-club"
        ],
        "weight": 36
      },
      {
        "label": "First Vienna",
        "aliases": [
          "first vienna",
          "vienna"
        ],
        "weight": 34
      },
      {
        "label": "SV Ried",
        "aliases": [
          "ried",
          "sv ried"
        ],
        "weight": 30
      },
      {
        "label": "Mattersburg",
        "aliases": [
          "mattersburg"
        ],
        "weight": 35
      },
      {
        "label": "Tirol Innsbruck",
        "aliases": [
          "tirol",
          "tirol innsbruck",
          "innsbruck"
        ],
        "weight": 33
      },
      {
        "label": "Austria Salzburg",
        "aliases": [
          "austria salzburg",
          "salzburg"
        ],
        "weight": 31
      },
      {
        "label": "Blau-Weiss Linz",
        "aliases": [
          "linz",
          "blau-weiss linz"
        ],
        "weight": 37
      }
    ]
  },
  {
    "id": "swiss-super-league-winner",
    "prompt": "Name a club that has won the Swiss Super League.",
    "answers": [
      {
        "label": "Grasshopper",
        "aliases": [
          "grasshoppers",
          "gc",
          "grasshopper"
        ],
        "weight": 14
      },
      {
        "label": "FC Basel",
        "aliases": [
          "basel",
          "fc basel"
        ],
        "weight": 10
      },
      {
        "label": "Young Boys",
        "aliases": [
          "yb",
          "berne",
          "young boys",
          "boys"
        ],
        "weight": 12
      },
      {
        "label": "FC Zurich",
        "aliases": [
          "zurich",
          "fcz",
          "fc zurich"
        ],
        "weight": 16
      },
      {
        "label": "Servette",
        "aliases": [
          "servette"
        ],
        "weight": 22
      },
      {
        "label": "Lausanne-Sport",
        "aliases": [
          "lausanne",
          "lausanne-sport"
        ],
        "weight": 28
      },
      {
        "label": "FC Lugano",
        "aliases": [
          "lugano",
          "fc lugano"
        ],
        "weight": 26
      },
      {
        "label": "FC Sion",
        "aliases": [
          "sion",
          "fc sion"
        ],
        "weight": 24
      },
      {
        "label": "Neuchatel Xamax",
        "aliases": [
          "xamax",
          "neuchatel xamax"
        ],
        "weight": 30
      },
      {
        "label": "FC Lucerne",
        "aliases": [
          "luzern",
          "lucerne",
          "fc lucerne"
        ],
        "weight": 27
      },
      {
        "label": "FC St. Gallen",
        "aliases": [
          "st gallen",
          "fc st. gallen",
          "gallen"
        ],
        "weight": 25
      },
      {
        "label": "FC Aarau",
        "aliases": [
          "aarau",
          "fc aarau"
        ],
        "weight": 34
      },
      {
        "label": "FC Winterthur",
        "aliases": [
          "winterthur",
          "fc winterthur"
        ],
        "weight": 36
      },
      {
        "label": "FC Thun",
        "aliases": [
          "thun",
          "fc thun"
        ],
        "weight": 32
      },
      {
        "label": "FC Vaduz",
        "aliases": [
          "vaduz",
          "fc vaduz"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "danish-superliga-winner",
    "prompt": "Name a club that has won the Danish Superliga.",
    "answers": [
      {
        "label": "FC Copenhagen",
        "aliases": [
          "copenhagen",
          "kobenhavn",
          "fck",
          "fc copenhagen"
        ],
        "weight": 8
      },
      {
        "label": "Brondby",
        "aliases": [
          "brøndby",
          "brondby"
        ],
        "weight": 12
      },
      {
        "label": "Aalborg",
        "aliases": [
          "aab",
          "ålborg",
          "aalborg"
        ],
        "weight": 18
      },
      {
        "label": "Midtjylland",
        "aliases": [
          "midtjylland"
        ],
        "weight": 14
      },
      {
        "label": "Nordsjaelland",
        "aliases": [
          "nordsjælland",
          "nordsjaelland"
        ],
        "weight": 22
      },
      {
        "label": "OB Odense",
        "aliases": [
          "odense",
          "ob",
          "ob odense"
        ],
        "weight": 24
      },
      {
        "label": "AGF Aarhus",
        "aliases": [
          "agf",
          "aarhus",
          "agf aarhus"
        ],
        "weight": 26
      },
      {
        "label": "Vejle",
        "aliases": [
          "vejle"
        ],
        "weight": 30
      },
      {
        "label": "Esbjerg",
        "aliases": [
          "esbjerg"
        ],
        "weight": 32
      },
      {
        "label": "Silkeborg",
        "aliases": [
          "silkeborg"
        ],
        "weight": 28
      },
      {
        "label": "Lyngby",
        "aliases": [
          "lyngby"
        ],
        "weight": 34
      },
      {
        "label": "Randers",
        "aliases": [
          "randers"
        ],
        "weight": 31
      },
      {
        "label": "Horsens",
        "aliases": [
          "horsens"
        ],
        "weight": 36
      },
      {
        "label": "Viborg",
        "aliases": [
          "viborg"
        ],
        "weight": 33
      },
      {
        "label": "Herfolge",
        "aliases": [
          "herfolge"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "swedish-allsvenskan-winner",
    "prompt": "Name a club that has won the Allsvenskan.",
    "answers": [
      {
        "label": "Malmo FF",
        "aliases": [
          "malmö",
          "malmo",
          "malmo ff"
        ],
        "weight": 8
      },
      {
        "label": "IFK Goteborg",
        "aliases": [
          "göteborg",
          "goteborg",
          "ifk goteborg"
        ],
        "weight": 12
      },
      {
        "label": "AIK",
        "aliases": [
          "aik"
        ],
        "weight": 14
      },
      {
        "label": "Djurgarden",
        "aliases": [
          "djurgården",
          "djurgarden"
        ],
        "weight": 16
      },
      {
        "label": "IFK Norrkoping",
        "aliases": [
          "norrköping",
          "norrkoping",
          "ifk norrkoping"
        ],
        "weight": 20
      },
      {
        "label": "Hammarby",
        "aliases": [
          "hammarby"
        ],
        "weight": 22
      },
      {
        "label": "Helsingborg",
        "aliases": [
          "helsingborg"
        ],
        "weight": 24
      },
      {
        "label": "Orgryte",
        "aliases": [
          "örgryte",
          "orgryte"
        ],
        "weight": 32
      },
      {
        "label": "Halmstad",
        "aliases": [
          "halmstad"
        ],
        "weight": 28
      },
      {
        "label": "Kalmar FF",
        "aliases": [
          "kalmar",
          "kalmar ff"
        ],
        "weight": 26
      },
      {
        "label": "Elfsborg",
        "aliases": [
          "elfsborg"
        ],
        "weight": 18
      },
      {
        "label": "Orebro",
        "aliases": [
          "örebro",
          "orebro"
        ],
        "weight": 34
      },
      {
        "label": "GAIS",
        "aliases": [
          "gais"
        ],
        "weight": 36
      },
      {
        "label": "Degerfors",
        "aliases": [
          "degerfors"
        ],
        "weight": 35
      },
      {
        "label": "Trelleborg",
        "aliases": [
          "trelleborg"
        ],
        "weight": 37
      }
    ]
  },
  {
    "id": "norwegian-eliteserien-winner",
    "prompt": "Name a club that has won the Eliteserien / Tippeligaen.",
    "answers": [
      {
        "label": "Rosenborg",
        "aliases": [
          "rosenborg"
        ],
        "weight": 8
      },
      {
        "label": "Molde",
        "aliases": [
          "molde"
        ],
        "weight": 12
      },
      {
        "label": "Valerenga",
        "aliases": [
          "vålerenga",
          "valerenga"
        ],
        "weight": 18
      },
      {
        "label": "Lillestrom",
        "aliases": [
          "lillestrøm",
          "lillestrom"
        ],
        "weight": 22
      },
      {
        "label": "Brann",
        "aliases": [
          "brann"
        ],
        "weight": 20
      },
      {
        "label": "Viking",
        "aliases": [
          "viking stavanger",
          "viking"
        ],
        "weight": 16
      },
      {
        "label": "Tromso",
        "aliases": [
          "tromsø",
          "tromso"
        ],
        "weight": 26
      },
      {
        "label": "Start",
        "aliases": [
          "ik start",
          "start"
        ],
        "weight": 30
      },
      {
        "label": "Odd",
        "aliases": [
          "odd grenland",
          "odd"
        ],
        "weight": 28
      },
      {
        "label": "Stromsgodset",
        "aliases": [
          "strømsgodset",
          "stromsgodset"
        ],
        "weight": 24
      },
      {
        "label": "Bodø/Glimt",
        "aliases": [
          "bodo glimt",
          "glimt",
          "bodø/glimt"
        ],
        "weight": 14
      },
      {
        "label": "Stabæk",
        "aliases": [
          "stabaek",
          "stabæk"
        ],
        "weight": 32
      },
      {
        "label": "Moss",
        "aliases": [
          "moss"
        ],
        "weight": 36
      },
      {
        "label": "Fredrikstad",
        "aliases": [
          "fredrikstad"
        ],
        "weight": 34
      },
      {
        "label": "Lyn",
        "aliases": [
          "lyn"
        ],
        "weight": 35
      }
    ]
  },
  {
    "id": "argentine-primera-winner",
    "prompt": "Name a club that has won the Argentine Primera División.",
    "answers": [
      {
        "label": "River Plate",
        "aliases": [
          "river",
          "river plate",
          "plate"
        ],
        "weight": 8
      },
      {
        "label": "Boca Juniors",
        "aliases": [
          "boca",
          "boca juniors",
          "juniors"
        ],
        "weight": 9
      },
      {
        "label": "Independiente",
        "aliases": [
          "independiente"
        ],
        "weight": 14
      },
      {
        "label": "Racing Club",
        "aliases": [
          "racing",
          "racing club",
          "club"
        ],
        "weight": 16
      },
      {
        "label": "San Lorenzo",
        "aliases": [
          "san lorenzo",
          "lorenzo"
        ],
        "weight": 18
      },
      {
        "label": "Vélez Sarsfield",
        "aliases": [
          "velez",
          "vélez sarsfield",
          "sarsfield"
        ],
        "weight": 20
      },
      {
        "label": "Estudiantes",
        "aliases": [
          "estudiantes"
        ],
        "weight": 22
      },
      {
        "label": "Huracan",
        "aliases": [
          "huracán",
          "huracan"
        ],
        "weight": 28
      },
      {
        "label": "Newell's Old Boys",
        "aliases": [
          "newells",
          "newell's old boys",
          "boys"
        ],
        "weight": 24
      },
      {
        "label": "Rosario Central",
        "aliases": [
          "rosario central",
          "central"
        ],
        "weight": 26
      },
      {
        "label": "Argentinos Juniors",
        "aliases": [
          "argentinos",
          "argentinos juniors",
          "juniors"
        ],
        "weight": 30
      },
      {
        "label": "Ferro Carril Oeste",
        "aliases": [
          "ferro",
          "ferro carril oeste",
          "oeste"
        ],
        "weight": 34
      },
      {
        "label": "Quilmes",
        "aliases": [
          "quilmes"
        ],
        "weight": 36
      },
      {
        "label": "Banfield",
        "aliases": [
          "banfield"
        ],
        "weight": 32
      },
      {
        "label": "Lanus",
        "aliases": [
          "lanús",
          "lanus"
        ],
        "weight": 25
      },
      {
        "label": "Gimnasia La Plata",
        "aliases": [
          "gimnasia",
          "gimnasia la plata",
          "plata"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "brazilian-serie-a-winner",
    "prompt": "Name a club that has won the Brazilian Série A / Brasileirão.",
    "answers": [
      {
        "label": "Palmeiras",
        "aliases": [
          "palmeiras"
        ],
        "weight": 10
      },
      {
        "label": "Santos",
        "aliases": [
          "santos"
        ],
        "weight": 14
      },
      {
        "label": "Corinthians",
        "aliases": [
          "corinthians"
        ],
        "weight": 12
      },
      {
        "label": "Sao Paulo",
        "aliases": [
          "são paulo",
          "sao paulo",
          "paulo"
        ],
        "weight": 11
      },
      {
        "label": "Flamengo",
        "aliases": [
          "flamengo"
        ],
        "weight": 8
      },
      {
        "label": "Vasco da Gama",
        "aliases": [
          "vasco",
          "vasco da gama",
          "gama"
        ],
        "weight": 18
      },
      {
        "label": "Fluminense",
        "aliases": [
          "fluminense"
        ],
        "weight": 16
      },
      {
        "label": "Cruzeiro",
        "aliases": [
          "cruzeiro"
        ],
        "weight": 20
      },
      {
        "label": "Gremio",
        "aliases": [
          "grêmio",
          "gremio"
        ],
        "weight": 15
      },
      {
        "label": "Internacional",
        "aliases": [
          "inter",
          "internacional"
        ],
        "weight": 17
      },
      {
        "label": "Atletico Mineiro",
        "aliases": [
          "atletico mineiro",
          "galo",
          "mineiro"
        ],
        "weight": 19
      },
      {
        "label": "Botafogo",
        "aliases": [
          "botafogo"
        ],
        "weight": 22
      },
      {
        "label": "Bahia",
        "aliases": [
          "bahia"
        ],
        "weight": 28
      },
      {
        "label": "Sport Recife",
        "aliases": [
          "sport",
          "sport recife",
          "recife"
        ],
        "weight": 30
      },
      {
        "label": "Coritiba",
        "aliases": [
          "coritiba"
        ],
        "weight": 26
      },
      {
        "label": "Athletico Paranaense",
        "aliases": [
          "athletico",
          "furacao",
          "athletico paranaense",
          "paranaense"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "mexican-liga-mx-winner",
    "prompt": "Name a club that has won Liga MX / the Mexican league title.",
    "answers": [
      {
        "label": "America",
        "aliases": [
          "club america",
          "águila",
          "america"
        ],
        "weight": 8
      },
      {
        "label": "Guadalajara",
        "aliases": [
          "chivas",
          "guadalajara"
        ],
        "weight": 10
      },
      {
        "label": "Toluca",
        "aliases": [
          "toluca"
        ],
        "weight": 14
      },
      {
        "label": "Cruz Azul",
        "aliases": [
          "cruz azul",
          "azul"
        ],
        "weight": 12
      },
      {
        "label": "UNAM",
        "aliases": [
          "pumas",
          "unam"
        ],
        "weight": 18
      },
      {
        "label": "Monterrey",
        "aliases": [
          "rayados",
          "monterrey"
        ],
        "weight": 16
      },
      {
        "label": "Tigres UANL",
        "aliases": [
          "tigres",
          "tigres uanl",
          "uanl"
        ],
        "weight": 15
      },
      {
        "label": "Santos Laguna",
        "aliases": [
          "santos",
          "santos laguna",
          "laguna"
        ],
        "weight": 20
      },
      {
        "label": "Pachuca",
        "aliases": [
          "pachuca"
        ],
        "weight": 22
      },
      {
        "label": "Leon",
        "aliases": [
          "león",
          "leon"
        ],
        "weight": 24
      },
      {
        "label": "Necaxa",
        "aliases": [
          "necaxa"
        ],
        "weight": 28
      },
      {
        "label": "Atlas",
        "aliases": [
          "atlas"
        ],
        "weight": 26
      },
      {
        "label": "Puebla",
        "aliases": [
          "puebla"
        ],
        "weight": 30
      },
      {
        "label": "Morelia",
        "aliases": [
          "monarcas",
          "morelia"
        ],
        "weight": 32
      },
      {
        "label": "Veracruz",
        "aliases": [
          "veracruz"
        ],
        "weight": 34
      },
      {
        "label": "Queretaro",
        "aliases": [
          "querétaro",
          "queretaro"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "j1-league-winner",
    "prompt": "Name a club that has won the J1 League.",
    "answers": [
      {
        "label": "Kashima Antlers",
        "aliases": [
          "kashima",
          "kashima antlers",
          "antlers"
        ],
        "weight": 10
      },
      {
        "label": "Yokohama F. Marinos",
        "aliases": [
          "marinos",
          "yokohama",
          "yokohama f. marinos"
        ],
        "weight": 14
      },
      {
        "label": "Kawasaki Frontale",
        "aliases": [
          "kawasaki",
          "kawasaki frontale",
          "frontale"
        ],
        "weight": 12
      },
      {
        "label": "Urawa Red Diamonds",
        "aliases": [
          "urawa",
          "reds",
          "urawa red diamonds",
          "diamonds"
        ],
        "weight": 16
      },
      {
        "label": "Gamba Osaka",
        "aliases": [
          "gamba",
          "gamba osaka",
          "osaka"
        ],
        "weight": 18
      },
      {
        "label": "Sanfrecce Hiroshima",
        "aliases": [
          "hiroshima",
          "sanfrecce hiroshima"
        ],
        "weight": 20
      },
      {
        "label": "Nagoya Grampus",
        "aliases": [
          "nagoya",
          "grampus",
          "nagoya grampus"
        ],
        "weight": 22
      },
      {
        "label": "Jubilo Iwata",
        "aliases": [
          "jubilo",
          "iwata",
          "jubilo iwata"
        ],
        "weight": 24
      },
      {
        "label": "Tokyo Verdy",
        "aliases": [
          "verdy",
          "tokyo verdy"
        ],
        "weight": 28
      },
      {
        "label": "Kashiwa Reysol",
        "aliases": [
          "reysol",
          "kashiwa",
          "kashiwa reysol"
        ],
        "weight": 26
      },
      {
        "label": "Cerezo Osaka",
        "aliases": [
          "cerezo",
          "cerezo osaka",
          "osaka"
        ],
        "weight": 30
      },
      {
        "label": "FC Tokyo",
        "aliases": [
          "fc tokyo",
          "tokyo"
        ],
        "weight": 29
      },
      {
        "label": "Vissel Kobe",
        "aliases": [
          "kobe",
          "vissel kobe"
        ],
        "weight": 25
      },
      {
        "label": "Shimizu S-Pulse",
        "aliases": [
          "shimizu",
          "shimizu s-pulse",
          "s-pulse"
        ],
        "weight": 32
      },
      {
        "label": "Shonan Bellmare",
        "aliases": [
          "shonan",
          "shonan bellmare",
          "bellmare"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "a-league-winner",
    "prompt": "Name a club that has won the A-League Men championship.",
    "answers": [
      {
        "label": "Sydney FC",
        "aliases": [
          "sydney",
          "sydney fc"
        ],
        "weight": 12
      },
      {
        "label": "Melbourne Victory",
        "aliases": [
          "victory",
          "melbourne victory"
        ],
        "weight": 14
      },
      {
        "label": "Brisbane Roar",
        "aliases": [
          "brisbane",
          "brisbane roar",
          "roar"
        ],
        "weight": 18
      },
      {
        "label": "Central Coast Mariners",
        "aliases": [
          "mariners",
          "ccm",
          "central coast mariners"
        ],
        "weight": 16
      },
      {
        "label": "Western Sydney Wanderers",
        "aliases": [
          "wanderers",
          "wsw",
          "western sydney wanderers"
        ],
        "weight": 22
      },
      {
        "label": "Adelaide United",
        "aliases": [
          "adelaide",
          "adelaide united",
          "united"
        ],
        "weight": 20
      },
      {
        "label": "Melbourne City",
        "aliases": [
          "city",
          "melbourne city"
        ],
        "weight": 15
      },
      {
        "label": "Perth Glory",
        "aliases": [
          "perth",
          "perth glory",
          "glory"
        ],
        "weight": 24
      },
      {
        "label": "Newcastle Jets",
        "aliases": [
          "newcastle",
          "newcastle jets",
          "jets"
        ],
        "weight": 26
      },
      {
        "label": "Western United",
        "aliases": [
          "western united",
          "united"
        ],
        "weight": 28
      },
      {
        "label": "Macarthur FC",
        "aliases": [
          "macarthur",
          "macarthur fc"
        ],
        "weight": 32
      },
      {
        "label": "Wellington Phoenix",
        "aliases": [
          "wellington",
          "wellington phoenix",
          "phoenix"
        ],
        "weight": 30
      },
      {
        "label": "Gold Coast United",
        "aliases": [
          "gold coast",
          "gold coast united",
          "united"
        ],
        "weight": 34
      },
      {
        "label": "North Queensland Fury",
        "aliases": [
          "fury",
          "north queensland fury"
        ],
        "weight": 36
      },
      {
        "label": "New Zealand Knights",
        "aliases": [
          "knights",
          "new zealand knights"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "coupe-de-france-winner",
    "prompt": "Name a club that has won the Coupe de France.",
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
        "label": "Marseille",
        "aliases": [
          "om",
          "marseille"
        ],
        "weight": 12
      },
      {
        "label": "Saint-Etienne",
        "aliases": [
          "st etienne",
          "saint-etienne"
        ],
        "weight": 18
      },
      {
        "label": "Lille",
        "aliases": [
          "lille"
        ],
        "weight": 16
      },
      {
        "label": "Monaco",
        "aliases": [
          "monaco"
        ],
        "weight": 14
      },
      {
        "label": "Lyon",
        "aliases": [
          "ol",
          "lyon"
        ],
        "weight": 15
      },
      {
        "label": "Nantes",
        "aliases": [
          "nantes"
        ],
        "weight": 20
      },
      {
        "label": "Bordeaux",
        "aliases": [
          "bordeaux"
        ],
        "weight": 22
      },
      {
        "label": "Auxerre",
        "aliases": [
          "auxerre"
        ],
        "weight": 26
      },
      {
        "label": "Rennes",
        "aliases": [
          "rennes"
        ],
        "weight": 19
      },
      {
        "label": "Guingamp",
        "aliases": [
          "guingamp"
        ],
        "weight": 28
      },
      {
        "label": "Sochaux",
        "aliases": [
          "sochaux"
        ],
        "weight": 30
      },
      {
        "label": "Reims",
        "aliases": [
          "reims"
        ],
        "weight": 24
      },
      {
        "label": "Nice",
        "aliases": [
          "nice"
        ],
        "weight": 27
      },
      {
        "label": "Strasbourg",
        "aliases": [
          "strasbourg"
        ],
        "weight": 29
      },
      {
        "label": "Red Star",
        "aliases": [
          "red star paris",
          "red star",
          "star"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "coppa-italia-winner",
    "prompt": "Name a club that has won the Coppa Italia.",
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
        "label": "Roma",
        "aliases": [
          "as roma",
          "roma"
        ],
        "weight": 12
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
        "weight": 14
      },
      {
        "label": "Lazio",
        "aliases": [
          "lazio"
        ],
        "weight": 16
      },
      {
        "label": "Fiorentina",
        "aliases": [
          "fiorentina"
        ],
        "weight": 18
      },
      {
        "label": "Napoli",
        "aliases": [
          "napoli"
        ],
        "weight": 15
      },
      {
        "label": "Torino",
        "aliases": [
          "torino"
        ],
        "weight": 22
      },
      {
        "label": "Sampdoria",
        "aliases": [
          "sampdoria"
        ],
        "weight": 24
      },
      {
        "label": "Parma",
        "aliases": [
          "parma"
        ],
        "weight": 20
      },
      {
        "label": "Atalanta",
        "aliases": [
          "atalanta"
        ],
        "weight": 26
      },
      {
        "label": "Bologna",
        "aliases": [
          "bologna"
        ],
        "weight": 28
      },
      {
        "label": "Vado",
        "aliases": [
          "vado"
        ],
        "weight": 40
      },
      {
        "label": "Genova",
        "aliases": [
          "genoa",
          "genova"
        ],
        "weight": 32
      },
      {
        "label": "Venezia",
        "aliases": [
          "venezia"
        ],
        "weight": 36
      },
      {
        "label": "Vicenza",
        "aliases": [
          "vicenza"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "scottish-cup-winner",
    "prompt": "Name a club that has won the Scottish Cup.",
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
        "label": "Queens Park",
        "aliases": [
          "queen's park",
          "queens park",
          "park"
        ],
        "weight": 22
      },
      {
        "label": "Heart of Midlothian",
        "aliases": [
          "hearts",
          "heart of midlothian",
          "midlothian"
        ],
        "weight": 16
      },
      {
        "label": "Aberdeen",
        "aliases": [
          "aberdeen"
        ],
        "weight": 14
      },
      {
        "label": "Hibernian",
        "aliases": [
          "hibs",
          "hibernian"
        ],
        "weight": 18
      },
      {
        "label": "Kilmarnock",
        "aliases": [
          "kilmarnock"
        ],
        "weight": 24
      },
      {
        "label": "St Mirren",
        "aliases": [
          "st mirren",
          "mirren"
        ],
        "weight": 26
      },
      {
        "label": "Dundee United",
        "aliases": [
          "dundee utd",
          "dundee united",
          "united"
        ],
        "weight": 20
      },
      {
        "label": "Motherwell",
        "aliases": [
          "motherwell"
        ],
        "weight": 28
      },
      {
        "label": "Clyde",
        "aliases": [
          "clyde"
        ],
        "weight": 32
      },
      {
        "label": "Dunfermline",
        "aliases": [
          "dunfermline"
        ],
        "weight": 30
      },
      {
        "label": "East Fife",
        "aliases": [
          "east fife",
          "fife"
        ],
        "weight": 36
      },
      {
        "label": "Falkirk",
        "aliases": [
          "falkirk"
        ],
        "weight": 29
      },
      {
        "label": "Third Lanark",
        "aliases": [
          "third lanark",
          "lanark"
        ],
        "weight": 34
      },
      {
        "label": "Dumbarton",
        "aliases": [
          "dumbarton"
        ],
        "weight": 35
      }
    ]
  },
  {
    "id": "fa-trophy-winner",
    "prompt": "Name a club that has won the FA Trophy.",
    "answers": [
      {
        "label": "Scarborough",
        "aliases": [
          "scarborough"
        ],
        "weight": 28
      },
      {
        "label": "Woking",
        "aliases": [
          "woking"
        ],
        "weight": 26
      },
      {
        "label": "Macclesfield Town",
        "aliases": [
          "macclesfield",
          "macclesfield town",
          "town"
        ],
        "weight": 24
      },
      {
        "label": "Kingstonian",
        "aliases": [
          "kingstonian"
        ],
        "weight": 32
      },
      {
        "label": "Canvey Island",
        "aliases": [
          "canvey island",
          "island"
        ],
        "weight": 34
      },
      {
        "label": "Altrincham",
        "aliases": [
          "altrincham"
        ],
        "weight": 22
      },
      {
        "label": "Stevenage",
        "aliases": [
          "stevenage borough",
          "stevenage"
        ],
        "weight": 18
      },
      {
        "label": "Grays Athletic",
        "aliases": [
          "grays",
          "grays athletic",
          "athletic"
        ],
        "weight": 36
      },
      {
        "label": "Ebbsfleet United",
        "aliases": [
          "ebbsfleet",
          "gravesend",
          "ebbsfleet united",
          "united"
        ],
        "weight": 30
      },
      {
        "label": "York City",
        "aliases": [
          "york",
          "york city",
          "city"
        ],
        "weight": 20
      },
      {
        "label": "Wrexham",
        "aliases": [
          "wrexham"
        ],
        "weight": 14
      },
      {
        "label": "Salford City",
        "aliases": [
          "salford",
          "salford city",
          "city"
        ],
        "weight": 25
      },
      {
        "label": "Brackley Town",
        "aliases": [
          "brackley",
          "brackley town",
          "town"
        ],
        "weight": 29
      },
      {
        "label": "Halifax Town",
        "aliases": [
          "halifax",
          "halifax town",
          "town"
        ],
        "weight": 27
      },
      {
        "label": "Kidderminster Harriers",
        "aliases": [
          "kidderminster",
          "kidderminster harriers",
          "harriers"
        ],
        "weight": 23
      },
      {
        "label": "Telford United",
        "aliases": [
          "telford",
          "telford united",
          "united"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "efl-trophy-winner",
    "prompt": "Name a club that has won the EFL Trophy / Football League Trophy.",
    "answers": [
      {
        "label": "Bristol City",
        "aliases": [
          "bristol city",
          "city"
        ],
        "weight": 20
      },
      {
        "label": "Grimsby Town",
        "aliases": [
          "grimsby",
          "grimsby town",
          "town"
        ],
        "weight": 24
      },
      {
        "label": "Blackpool",
        "aliases": [
          "blackpool"
        ],
        "weight": 18
      },
      {
        "label": "Birmingham City",
        "aliases": [
          "birmingham",
          "birmingham city",
          "city"
        ],
        "weight": 16
      },
      {
        "label": "Swansea City",
        "aliases": [
          "swansea",
          "swansea city",
          "city"
        ],
        "weight": 22
      },
      {
        "label": "Wigan Athletic",
        "aliases": [
          "wigan",
          "wigan athletic",
          "athletic"
        ],
        "weight": 14
      },
      {
        "label": "Carlisle United",
        "aliases": [
          "carlisle",
          "carlisle united",
          "united"
        ],
        "weight": 26
      },
      {
        "label": "Rotherham United",
        "aliases": [
          "rotherham",
          "rotherham united",
          "united"
        ],
        "weight": 28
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
        "label": "Peterborough United",
        "aliases": [
          "peterborough",
          "peterborough united",
          "united"
        ],
        "weight": 21
      },
      {
        "label": "Chesterfield",
        "aliases": [
          "chesterfield"
        ],
        "weight": 30
      },
      {
        "label": "Port Vale",
        "aliases": [
          "port vale",
          "vale"
        ],
        "weight": 27
      },
      {
        "label": "Sunderland",
        "aliases": [
          "sunderland"
        ],
        "weight": 12
      },
      {
        "label": "Bolton Wanderers",
        "aliases": [
          "bolton",
          "bolton wanderers",
          "wanderers"
        ],
        "weight": 23
      },
      {
        "label": "Lincoln City",
        "aliases": [
          "lincoln",
          "lincoln city",
          "city"
        ],
        "weight": 25
      },
      {
        "label": "Cambridge United",
        "aliases": [
          "cambridge",
          "cambridge united",
          "united"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "france-80-caps",
    "prompt": "Name a France men's player with 80 or more caps.",
    "answers": [
      {
        "label": "Hugo Lloris",
        "aliases": [
          "lloris",
          "hugo lloris"
        ],
        "weight": 10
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
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 12
      },
      {
        "label": "Marcel Desailly",
        "aliases": [
          "desailly",
          "marcel desailly"
        ],
        "weight": 18
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "giroud",
          "olivier giroud"
        ],
        "weight": 13
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zinedine zidane"
        ],
        "weight": 16
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira",
          "patrick vieira"
        ],
        "weight": 20
      },
      {
        "label": "Didier Deschamps",
        "aliases": [
          "deschamps",
          "didier deschamps"
        ],
        "weight": 22
      },
      {
        "label": "Michel Platini",
        "aliases": [
          "platini",
          "michel platini"
        ],
        "weight": 24
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann",
          "antoine griezmann"
        ],
        "weight": 11
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 19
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
        "label": "Laurent Blanc",
        "aliases": [
          "blanc",
          "laurent blanc"
        ],
        "weight": 28
      },
      {
        "label": "Bixente Lizarazu",
        "aliases": [
          "lizarazu",
          "bixente lizarazu"
        ],
        "weight": 30
      },
      {
        "label": "Fabien Barthez",
        "aliases": [
          "barthez",
          "fabien barthez"
        ],
        "weight": 27
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 15
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "n'golo kante"
        ],
        "weight": 21
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "pogba",
          "paul pogba"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "france-20-goals",
    "prompt": "Name a player who has scored 20 or more goals for France.",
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
        "label": "Olivier Giroud",
        "aliases": [
          "giroud",
          "olivier giroud"
        ],
        "weight": 10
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
        "label": "David Trezeguet",
        "aliases": [
          "trezeguet",
          "david trezeguet"
        ],
        "weight": 18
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
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 12
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann",
          "antoine griezmann"
        ],
        "weight": 11
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 9
      },
      {
        "label": "Just Fontaine",
        "aliases": [
          "fontaine",
          "just fontaine"
        ],
        "weight": 20
      },
      {
        "label": "Jean-Pierre Papin",
        "aliases": [
          "papin",
          "jean-pierre papin"
        ],
        "weight": 22
      },
      {
        "label": "Sylvain Wiltord",
        "aliases": [
          "wiltord",
          "sylvain wiltord"
        ],
        "weight": 28
      },
      {
        "label": "Youri Djorkaeff",
        "aliases": [
          "djorkaeff",
          "youri djorkaeff"
        ],
        "weight": 26
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "anelka",
          "nicolas anelka"
        ],
        "weight": 24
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
        "label": "Jean Vincent",
        "aliases": [
          "jean vincent",
          "vincent"
        ],
        "weight": 36
      },
      {
        "label": "Roger Piantoni",
        "aliases": [
          "piantoni",
          "roger piantoni"
        ],
        "weight": 34
      },
      {
        "label": "Raymond Kopa",
        "aliases": [
          "kopa",
          "raymond kopa"
        ],
        "weight": 32
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "pogba",
          "paul pogba"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "germany-80-caps",
    "prompt": "Name a Germany men's player with 80 or more caps.",
    "answers": [
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus"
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
        "label": "Lukas Podolski",
        "aliases": [
          "podolski",
          "lukas podolski"
        ],
        "weight": 16
      },
      {
        "label": "Bastian Schweinsteiger",
        "aliases": [
          "schweinsteiger",
          "bastian schweinsteiger"
        ],
        "weight": 14
      },
      {
        "label": "Philipp Lahm",
        "aliases": [
          "lahm",
          "philipp lahm"
        ],
        "weight": 15
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer",
          "manuel neuer"
        ],
        "weight": 13
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller",
          "thomas muller"
        ],
        "weight": 11
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "kroos",
          "toni kroos"
        ],
        "weight": 17
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "klinsmann",
          "jurgen klinsmann"
        ],
        "weight": 20
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer",
          "franz beckenbauer"
        ],
        "weight": 18
      },
      {
        "label": "Sepp Maier",
        "aliases": [
          "maier",
          "sepp maier"
        ],
        "weight": 26
      },
      {
        "label": "Karl-Heinz Rummenigge",
        "aliases": [
          "rummenigge",
          "karl-heinz rummenigge"
        ],
        "weight": 22
      },
      {
        "label": "Oliver Kahn",
        "aliases": [
          "kahn",
          "oliver kahn"
        ],
        "weight": 19
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "mesut ozil"
        ],
        "weight": 21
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
        "label": "Mats Hummels",
        "aliases": [
          "hummels",
          "mats hummels"
        ],
        "weight": 24
      },
      {
        "label": "Jerome Boateng",
        "aliases": [
          "boateng",
          "jerome boateng"
        ],
        "weight": 25
      },
      {
        "label": "Sami Khedira",
        "aliases": [
          "khedira",
          "sami khedira"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "germany-20-goals",
    "prompt": "Name a player who has scored 20 or more goals for Germany.",
    "answers": [
      {
        "label": "Miroslav Klose",
        "aliases": [
          "klose",
          "miroslav klose"
        ],
        "weight": 8
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller",
          "gerd muller"
        ],
        "weight": 10
      },
      {
        "label": "Lukas Podolski",
        "aliases": [
          "podolski",
          "lukas podolski"
        ],
        "weight": 14
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "klinsmann",
          "jurgen klinsmann"
        ],
        "weight": 16
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "thomas muller",
          "muller"
        ],
        "weight": 12
      },
      {
        "label": "Rudi Voller",
        "aliases": [
          "voller",
          "rudi voller"
        ],
        "weight": 20
      },
      {
        "label": "Karl-Heinz Rummenigge",
        "aliases": [
          "rummenigge",
          "karl-heinz rummenigge"
        ],
        "weight": 18
      },
      {
        "label": "Uwe Seeler",
        "aliases": [
          "seeler",
          "uwe seeler"
        ],
        "weight": 22
      },
      {
        "label": "Oliver Bierhoff",
        "aliases": [
          "bierhoff",
          "oliver bierhoff"
        ],
        "weight": 24
      },
      {
        "label": "Mario Gomez",
        "aliases": [
          "gomez",
          "mario gomez"
        ],
        "weight": 19
      },
      {
        "label": "Fritz Walter",
        "aliases": [
          "walter",
          "fritz walter"
        ],
        "weight": 28
      },
      {
        "label": "Helmut Rahn",
        "aliases": [
          "rahn",
          "helmut rahn"
        ],
        "weight": 30
      },
      {
        "label": "Pierre Littbarski",
        "aliases": [
          "littbarski",
          "pierre littbarski"
        ],
        "weight": 32
      },
      {
        "label": "Michael Ballack",
        "aliases": [
          "ballack",
          "michael ballack"
        ],
        "weight": 26
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "mesut ozil"
        ],
        "weight": 27
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan",
          "ilkay gundogan"
        ],
        "weight": 33
      },
      {
        "label": "Kai Havertz",
        "aliases": [
          "havertz",
          "kai havertz"
        ],
        "weight": 29
      },
      {
        "label": "Niclas Fullkrug",
        "aliases": [
          "fullkrug",
          "niclas fullkrug"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "spain-80-caps",
    "prompt": "Name a Spain men's player with 80 or more caps.",
    "answers": [
      {
        "label": "Sergio Ramos",
        "aliases": [
          "ramos",
          "sergio ramos"
        ],
        "weight": 8
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas",
          "iker casillas"
        ],
        "weight": 10
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi hernandez",
          "xavi"
        ],
        "weight": 12
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta",
          "andres iniesta"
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
        "label": "Sergio Busquets",
        "aliases": [
          "busquets",
          "sergio busquets"
        ],
        "weight": 16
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
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 20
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
        "label": "Carles Puyol",
        "aliases": [
          "puyol",
          "carles puyol"
        ],
        "weight": 22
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
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 13
      },
      {
        "label": "Gerard Pique",
        "aliases": [
          "pique",
          "gerard pique"
        ],
        "weight": 21
      },
      {
        "label": "Jordi Alba",
        "aliases": [
          "alba",
          "jordi alba"
        ],
        "weight": 24
      },
      {
        "label": "Pedro",
        "aliases": [
          "pedro"
        ],
        "weight": 28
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
        "label": "Santi Cazorla",
        "aliases": [
          "cazorla",
          "santi cazorla"
        ],
        "weight": 25
      },
      {
        "label": "Koke",
        "aliases": [
          "koke"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "spain-15-goals",
    "prompt": "Name a player who has scored 15 or more goals for Spain.",
    "answers": [
      {
        "label": "David Villa",
        "aliases": [
          "villa",
          "david villa"
        ],
        "weight": 8
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 10
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 12
      },
      {
        "label": "Fernando Hierro",
        "aliases": [
          "hierro",
          "fernando hierro"
        ],
        "weight": 20
      },
      {
        "label": "David Silva",
        "aliases": [
          "silva",
          "david silva"
        ],
        "weight": 16
      },
      {
        "label": "Fernando Morientes",
        "aliases": [
          "morientes",
          "fernando morientes"
        ],
        "weight": 22
      },
      {
        "label": "Alvaro Morata",
        "aliases": [
          "morata",
          "alvaro morata"
        ],
        "weight": 14
      },
      {
        "label": "Emilio Butragueno",
        "aliases": [
          "butragueno",
          "emilio butragueno"
        ],
        "weight": 24
      },
      {
        "label": "Isidro Langara",
        "aliases": [
          "langara",
          "isidro langara"
        ],
        "weight": 32
      },
      {
        "label": "Quini",
        "aliases": [
          "quini"
        ],
        "weight": 30
      },
      {
        "label": "Julen Guerrero",
        "aliases": [
          "guerrero",
          "julen guerrero"
        ],
        "weight": 34
      },
      {
        "label": "Raul Tamudo",
        "aliases": [
          "tamudo",
          "raul tamudo"
        ],
        "weight": 33
      },
      {
        "label": "Sergio Ramos",
        "aliases": [
          "ramos",
          "sergio ramos"
        ],
        "weight": 18
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 26
      },
      {
        "label": "Pedro",
        "aliases": [
          "pedro"
        ],
        "weight": 28
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 29
      },
      {
        "label": "Mikel Oyarzabal",
        "aliases": [
          "oyarzabal",
          "mikel oyarzabal"
        ],
        "weight": 27
      },
      {
        "label": "Ferran Torres",
        "aliases": [
          "ferran",
          "ferran torres",
          "torres"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "italy-80-caps",
    "prompt": "Name an Italy men's player with 80 or more caps.",
    "answers": [
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon",
          "gianluigi buffon"
        ],
        "weight": 8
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
        "label": "Paolo Maldini",
        "aliases": [
          "maldini",
          "paolo maldini"
        ],
        "weight": 10
      },
      {
        "label": "Daniele De Rossi",
        "aliases": [
          "de rossi",
          "daniele de rossi",
          "rossi"
        ],
        "weight": 16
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
        "weight": 15
      },
      {
        "label": "Leonardo Bonucci",
        "aliases": [
          "bonucci",
          "leonardo bonucci"
        ],
        "weight": 18
      },
      {
        "label": "Alessandro Del Piero",
        "aliases": [
          "del piero",
          "alessandro del piero",
          "piero"
        ],
        "weight": 13
      },
      {
        "label": "Francesco Totti",
        "aliases": [
          "totti",
          "francesco totti"
        ],
        "weight": 17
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
        "label": "Gennaro Gattuso",
        "aliases": [
          "gattuso",
          "gennaro gattuso"
        ],
        "weight": 26
      },
      {
        "label": "Andrea Barzagli",
        "aliases": [
          "barzagli",
          "andrea barzagli"
        ],
        "weight": 28
      },
      {
        "label": "Gianluca Zambrotta",
        "aliases": [
          "zambrotta",
          "gianluca zambrotta"
        ],
        "weight": 24
      },
      {
        "label": "Christian Vieri",
        "aliases": [
          "vieri",
          "christian vieri"
        ],
        "weight": 27
      },
      {
        "label": "Alessandro Nesta",
        "aliases": [
          "nesta",
          "alessandro nesta"
        ],
        "weight": 20
      },
      {
        "label": "Franco Baresi",
        "aliases": [
          "baresi",
          "franco baresi"
        ],
        "weight": 22
      },
      {
        "label": "Dino Zoff",
        "aliases": [
          "zoff",
          "dino zoff"
        ],
        "weight": 21
      },
      {
        "label": "Marco Materazzi",
        "aliases": [
          "materazzi",
          "marco materazzi"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "brazil-80-caps",
    "prompt": "Name a Brazil men's player with 80 or more caps.",
    "answers": [
      {
        "label": "Cafu",
        "aliases": [
          "cafu"
        ],
        "weight": 12
      },
      {
        "label": "Roberto Carlos",
        "aliases": [
          "roberto carlos",
          "carlos"
        ],
        "weight": 14
      },
      {
        "label": "Nascimento",
        "aliases": [
          "pele",
          "pelé",
          "nascimento"
        ],
        "weight": 8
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
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 13
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 16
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
        "label": "Neymar",
        "aliases": [
          "neymar jr",
          "neymar"
        ],
        "weight": 9
      },
      {
        "label": "Dani Alves",
        "aliases": [
          "alves",
          "dani alves"
        ],
        "weight": 11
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
        "label": "Lucio",
        "aliases": [
          "lucio"
        ],
        "weight": 22
      },
      {
        "label": "Gilberto Silva",
        "aliases": [
          "gilberto",
          "gilberto silva",
          "silva"
        ],
        "weight": 24
      },
      {
        "label": "Robinho",
        "aliases": [
          "robinho"
        ],
        "weight": 26
      },
      {
        "label": "Adriano",
        "aliases": [
          "adriano"
        ],
        "weight": 28
      },
      {
        "label": "Juninho Pernambucano",
        "aliases": [
          "juninho",
          "juninho pernambucano",
          "pernambucano"
        ],
        "weight": 27
      },
      {
        "label": "Emerson",
        "aliases": [
          "emerson"
        ],
        "weight": 30
      },
      {
        "label": "Dida",
        "aliases": [
          "dida"
        ],
        "weight": 29
      },
      {
        "label": "Marcelo",
        "aliases": [
          "marcelo"
        ],
        "weight": 20
      },
      {
        "label": "Philippe Coutinho",
        "aliases": [
          "coutinho",
          "philippe coutinho"
        ],
        "weight": 25
      },
      {
        "label": "Vinicius Junior",
        "aliases": [
          "vinicius",
          "vini jr",
          "vinicius junior",
          "junior"
        ],
        "weight": 19
      }
    ]
  },
  {
    "id": "brazil-20-goals",
    "prompt": "Name a player who has scored 20 or more goals for Brazil.",
    "answers": [
      {
        "label": "Pele",
        "aliases": [
          "pelé",
          "pele"
        ],
        "weight": 8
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
        "label": "Neymar",
        "aliases": [
          "neymar jr",
          "neymar"
        ],
        "weight": 9
      },
      {
        "label": "Romario",
        "aliases": [
          "romario"
        ],
        "weight": 12
      },
      {
        "label": "Zico",
        "aliases": [
          "zico"
        ],
        "weight": 14
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 16
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 15
      },
      {
        "label": "Bebeto",
        "aliases": [
          "bebeto"
        ],
        "weight": 20
      },
      {
        "label": "Tostao",
        "aliases": [
          "tostão",
          "tostao"
        ],
        "weight": 28
      },
      {
        "label": "Jairzinho",
        "aliases": [
          "jairzinho"
        ],
        "weight": 22
      },
      {
        "label": "Adriano",
        "aliases": [
          "adriano"
        ],
        "weight": 24
      },
      {
        "label": "Robinho",
        "aliases": [
          "robinho"
        ],
        "weight": 26
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká",
          "kaka"
        ],
        "weight": 18
      },
      {
        "label": "Vava",
        "aliases": [
          "vava"
        ],
        "weight": 30
      },
      {
        "label": "Careca",
        "aliases": [
          "careca"
        ],
        "weight": 27
      },
      {
        "label": "Socrates",
        "aliases": [
          "sócrates",
          "socrates"
        ],
        "weight": 29
      },
      {
        "label": "Garrincha",
        "aliases": [
          "garrincha"
        ],
        "weight": 25
      },
      {
        "label": "Rivelino",
        "aliases": [
          "rivelino"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "argentina-70-caps",
    "prompt": "Name an Argentina men's player with 70 or more caps.",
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
        "label": "Javier Mascherano",
        "aliases": [
          "mascherano",
          "javier mascherano"
        ],
        "weight": 12
      },
      {
        "label": "Javier Zanetti",
        "aliases": [
          "zanetti",
          "javier zanetti"
        ],
        "weight": 14
      },
      {
        "label": "Diego Maradona",
        "aliases": [
          "maradona",
          "diego maradona"
        ],
        "weight": 10
      },
      {
        "label": "Javier Saviola",
        "aliases": [
          "saviola",
          "javier saviola"
        ],
        "weight": 28
      },
      {
        "label": "Gabriel Batistuta",
        "aliases": [
          "batistuta",
          "gabriel batistuta"
        ],
        "weight": 16
      },
      {
        "label": "Juan Sebastian Veron",
        "aliases": [
          "veron",
          "juan sebastian veron"
        ],
        "weight": 22
      },
      {
        "label": "Roberto Ayala",
        "aliases": [
          "ayala",
          "roberto ayala"
        ],
        "weight": 20
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria",
          "angel di maria",
          "maria"
        ],
        "weight": 11
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 15
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain",
          "gonzalo higuain"
        ],
        "weight": 17
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 19
      },
      {
        "label": "Pablo Zabaleta",
        "aliases": [
          "zabaleta",
          "pablo zabaleta"
        ],
        "weight": 26
      },
      {
        "label": "Nicolas Otamendi",
        "aliases": [
          "otamendi",
          "nicolas otamendi"
        ],
        "weight": 18
      },
      {
        "label": "Javier Pastore",
        "aliases": [
          "pastore",
          "javier pastore"
        ],
        "weight": 30
      },
      {
        "label": "Esteban Cambiasso",
        "aliases": [
          "cambiasso",
          "esteban cambiasso"
        ],
        "weight": 27
      },
      {
        "label": "Diego Simeone",
        "aliases": [
          "simeone",
          "diego simeone"
        ],
        "weight": 24
      },
      {
        "label": "Juan Roman Riquelme",
        "aliases": [
          "riquelme",
          "juan roman riquelme"
        ],
        "weight": 21
      }
    ]
  },
  {
    "id": "argentina-15-goals",
    "prompt": "Name a player who has scored 15 or more goals for Argentina.",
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
        "label": "Gabriel Batistuta",
        "aliases": [
          "batistuta",
          "gabriel batistuta"
        ],
        "weight": 10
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
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain",
          "gonzalo higuain"
        ],
        "weight": 16
      },
      {
        "label": "Diego Maradona",
        "aliases": [
          "maradona",
          "diego maradona"
        ],
        "weight": 12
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
        "label": "Angel Di Maria",
        "aliases": [
          "di maria",
          "angel di maria",
          "maria"
        ],
        "weight": 15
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
        "label": "Mario Kempes",
        "aliases": [
          "kempes",
          "mario kempes"
        ],
        "weight": 22
      },
      {
        "label": "Guillermo Stabile",
        "aliases": [
          "stabile",
          "guillermo stabile"
        ],
        "weight": 30
      },
      {
        "label": "Luis Artime",
        "aliases": [
          "artime",
          "luis artime"
        ],
        "weight": 32
      },
      {
        "label": "Humberto Maschio",
        "aliases": [
          "maschio",
          "humberto maschio"
        ],
        "weight": 34
      },
      {
        "label": "Rene Houseman",
        "aliases": [
          "houseman",
          "rene houseman"
        ],
        "weight": 33
      },
      {
        "label": "Leopoldo Luque",
        "aliases": [
          "luque",
          "leopoldo luque"
        ],
        "weight": 28
      },
      {
        "label": "Claudio Caniggia",
        "aliases": [
          "caniggia",
          "claudio caniggia"
        ],
        "weight": 26
      },
      {
        "label": "Ariel Ortega",
        "aliases": [
          "ortega",
          "ariel ortega"
        ],
        "weight": 27
      },
      {
        "label": "Javier Saviola",
        "aliases": [
          "saviola",
          "javier saviola"
        ],
        "weight": 29
      },
      {
        "label": "Paulo Dybala",
        "aliases": [
          "dybala",
          "paulo dybala"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "netherlands-70-caps",
    "prompt": "Name a Netherlands men's player with 70 or more caps.",
    "answers": [
      {
        "label": "Wesley Sneijder",
        "aliases": [
          "sneijder",
          "wesley sneijder"
        ],
        "weight": 12
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar",
          "edwin van der sar",
          "sar"
        ],
        "weight": 14
      },
      {
        "label": "Frank de Boer",
        "aliases": [
          "de boer",
          "frank de boer",
          "boer"
        ],
        "weight": 16
      },
      {
        "label": "Rafael van der Vaart",
        "aliases": [
          "van der vaart",
          "rafael van der vaart",
          "vaart"
        ],
        "weight": 18
      },
      {
        "label": "Giovanni van Bronckhorst",
        "aliases": [
          "van bronckhorst",
          "giovanni van bronckhorst",
          "bronckhorst"
        ],
        "weight": 20
      },
      {
        "label": "Dirk Kuyt",
        "aliases": [
          "kuyt",
          "dirk kuyt"
        ],
        "weight": 22
      },
      {
        "label": "Arjen Robben",
        "aliases": [
          "robben",
          "arjen robben"
        ],
        "weight": 10
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
        ],
        "weight": 11
      },
      {
        "label": "Clarence Seedorf",
        "aliases": [
          "seedorf",
          "clarence seedorf"
        ],
        "weight": 24
      },
      {
        "label": "Patrick Kluivert",
        "aliases": [
          "kluivert",
          "patrick kluivert"
        ],
        "weight": 19
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy",
          "ruud van nistelrooy",
          "nistelrooy"
        ],
        "weight": 17
      },
      {
        "label": "Marc Overmars",
        "aliases": [
          "overmars",
          "marc overmars"
        ],
        "weight": 26
      },
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff",
          "johan cruyff"
        ],
        "weight": 13
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten",
          "marco van basten",
          "basten"
        ],
        "weight": 15
      },
      {
        "label": "Ruud Gullit",
        "aliases": [
          "gullit",
          "ruud gullit"
        ],
        "weight": 21
      },
      {
        "label": "Frank Rijkaard",
        "aliases": [
          "rijkaard",
          "frank rijkaard"
        ],
        "weight": 23
      },
      {
        "label": "Memphis Depay",
        "aliases": [
          "memphis",
          "depay",
          "memphis depay"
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
        "weight": 14
      }
    ]
  },
  {
    "id": "portugal-70-caps",
    "prompt": "Name a Portugal men's player with 70 or more caps.",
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
        "label": "Joao Moutinho",
        "aliases": [
          "moutinho",
          "joao moutinho"
        ],
        "weight": 14
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 12
      },
      {
        "label": "Pepe",
        "aliases": [
          "pepe"
        ],
        "weight": 13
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
        "label": "Nani",
        "aliases": [
          "nani"
        ],
        "weight": 18
      },
      {
        "label": "Simao",
        "aliases": [
          "simao sabrosa",
          "simao"
        ],
        "weight": 24
      },
      {
        "label": "Ricardo Carvalho",
        "aliases": [
          "carvalho",
          "ricardo carvalho"
        ],
        "weight": 22
      },
      {
        "label": "Bruno Alves",
        "aliases": [
          "bruno alves",
          "alves"
        ],
        "weight": 26
      },
      {
        "label": "Deco",
        "aliases": [
          "deco"
        ],
        "weight": 20
      },
      {
        "label": "Tiny",
        "aliases": [
          "tiago",
          "tiny"
        ],
        "weight": 30
      },
      {
        "label": "Petit",
        "aliases": [
          "petit"
        ],
        "weight": 32
      },
      {
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 19
      },
      {
        "label": "Rui Costa",
        "aliases": [
          "rui costa",
          "costa"
        ],
        "weight": 21
      },
      {
        "label": "Fernando Couto",
        "aliases": [
          "couto",
          "fernando couto"
        ],
        "weight": 28
      },
      {
        "label": "Vitor Baia",
        "aliases": [
          "baia",
          "vitor baia"
        ],
        "weight": 27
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
        "label": "Joao Cancelo",
        "aliases": [
          "cancelo",
          "joao cancelo"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "portugal-10-goals",
    "prompt": "Name a player who has scored 10 or more goals for Portugal.",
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
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 12
      },
      {
        "label": "Eusebio",
        "aliases": [
          "eusebio"
        ],
        "weight": 14
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 16
      },
      {
        "label": "Nuno Gomes",
        "aliases": [
          "nuno gomes",
          "gomes"
        ],
        "weight": 22
      },
      {
        "label": "Helder Postiga",
        "aliases": [
          "postiga",
          "helder postiga"
        ],
        "weight": 26
      },
      {
        "label": "Nani",
        "aliases": [
          "nani"
        ],
        "weight": 18
      },
      {
        "label": "Simao",
        "aliases": [
          "simao"
        ],
        "weight": 24
      },
      {
        "label": "Joao Pinto",
        "aliases": [
          "joao pinto",
          "pinto"
        ],
        "weight": 28
      },
      {
        "label": "Rui Costa",
        "aliases": [
          "rui costa",
          "costa"
        ],
        "weight": 20
      },
      {
        "label": "Deco",
        "aliases": [
          "deco"
        ],
        "weight": 30
      },
      {
        "label": "Liédson",
        "aliases": [
          "liedson",
          "liédson"
        ],
        "weight": 32
      },
      {
        "label": "Hugo Almeida",
        "aliases": [
          "almeida",
          "hugo almeida"
        ],
        "weight": 29
      },
      {
        "label": "Ricardo Quaresma",
        "aliases": [
          "quaresma",
          "ricardo quaresma"
        ],
        "weight": 23
      },
      {
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo",
          "bernardo silva",
          "silva"
        ],
        "weight": 21
      },
      {
        "label": "Diogo Jota",
        "aliases": [
          "jota",
          "diogo jota"
        ],
        "weight": 19
      },
      {
        "label": "Goncalo Ramos",
        "aliases": [
          "ramos",
          "goncalo ramos"
        ],
        "weight": 27
      },
      {
        "label": "Rafael Leao",
        "aliases": [
          "leao",
          "rafael leao"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "usa-80-caps",
    "prompt": "Name a USA men's player with 80 or more caps.",
    "answers": [
      {
        "label": "Cobi Jones",
        "aliases": [
          "jones",
          "cobi jones"
        ],
        "weight": 16
      },
      {
        "label": "Landon Donovan",
        "aliases": [
          "donovan",
          "landon donovan"
        ],
        "weight": 10
      },
      {
        "label": "Clint Dempsey",
        "aliases": [
          "dempsey",
          "clint dempsey"
        ],
        "weight": 12
      },
      {
        "label": "Michael Bradley",
        "aliases": [
          "bradley",
          "michael bradley"
        ],
        "weight": 14
      },
      {
        "label": "Tim Howard",
        "aliases": [
          "howard",
          "tim howard"
        ],
        "weight": 18
      },
      {
        "label": "Jozy Altidore",
        "aliases": [
          "altidore",
          "jozy altidore"
        ],
        "weight": 20
      },
      {
        "label": "Carlos Bocanegra",
        "aliases": [
          "bocanegra",
          "carlos bocanegra"
        ],
        "weight": 24
      },
      {
        "label": "Claudio Reyna",
        "aliases": [
          "reyna",
          "claudio reyna"
        ],
        "weight": 22
      },
      {
        "label": "Earnie Stewart",
        "aliases": [
          "stewart",
          "earnie stewart"
        ],
        "weight": 28
      },
      {
        "label": "Marcelo Balboa",
        "aliases": [
          "balboa",
          "marcelo balboa"
        ],
        "weight": 30
      },
      {
        "label": "Eric Wynalda",
        "aliases": [
          "wynalda",
          "eric wynalda"
        ],
        "weight": 26
      },
      {
        "label": "Brian McBride",
        "aliases": [
          "mcbride",
          "brian mcbride"
        ],
        "weight": 23
      },
      {
        "label": "DaMarcus Beasley",
        "aliases": [
          "beasley",
          "damarcus beasley"
        ],
        "weight": 21
      },
      {
        "label": "Benny Feilhaber",
        "aliases": [
          "feilhaber",
          "benny feilhaber"
        ],
        "weight": 34
      },
      {
        "label": "Graham Zusi",
        "aliases": [
          "zusi",
          "graham zusi"
        ],
        "weight": 32
      },
      {
        "label": "Christian Pulisic",
        "aliases": [
          "pulisic",
          "christian pulisic"
        ],
        "weight": 15
      },
      {
        "label": "Weston McKennie",
        "aliases": [
          "mckennie",
          "weston mckennie"
        ],
        "weight": 25
      },
      {
        "label": "Tyler Adams",
        "aliases": [
          "adams",
          "tyler adams"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "mexico-80-caps",
    "prompt": "Name a Mexico men's player with 80 or more caps.",
    "answers": [
      {
        "label": "Claudio Suarez",
        "aliases": [
          "suarez",
          "claudio suarez"
        ],
        "weight": 14
      },
      {
        "label": "Andres Guardado",
        "aliases": [
          "guardado",
          "andres guardado"
        ],
        "weight": 10
      },
      {
        "label": "Rafael Marquez",
        "aliases": [
          "marquez",
          "rafael marquez"
        ],
        "weight": 12
      },
      {
        "label": "Pavel Pardo",
        "aliases": [
          "pardo",
          "pavel pardo"
        ],
        "weight": 20
      },
      {
        "label": "Jorge Campos",
        "aliases": [
          "campos",
          "jorge campos"
        ],
        "weight": 22
      },
      {
        "label": "Cuauhtemoc Blanco",
        "aliases": [
          "blanco",
          "cuauhtemoc blanco"
        ],
        "weight": 16
      },
      {
        "label": "Jared Borgetti",
        "aliases": [
          "borgetti",
          "jared borgetti"
        ],
        "weight": 18
      },
      {
        "label": "Guillermo Ochoa",
        "aliases": [
          "ochoa",
          "guillermo ochoa"
        ],
        "weight": 13
      },
      {
        "label": "Carlos Vela",
        "aliases": [
          "vela",
          "carlos vela"
        ],
        "weight": 19
      },
      {
        "label": "Javier Hernandez",
        "aliases": [
          "chicharito",
          "javier hernandez",
          "hernandez"
        ],
        "weight": 15
      },
      {
        "label": "Oribe Peralta",
        "aliases": [
          "peralta",
          "oribe peralta"
        ],
        "weight": 24
      },
      {
        "label": "Giovani dos Santos",
        "aliases": [
          "dos santos",
          "giovani dos santos",
          "santos"
        ],
        "weight": 26
      },
      {
        "label": "Hector Moreno",
        "aliases": [
          "moreno",
          "hector moreno"
        ],
        "weight": 21
      },
      {
        "label": "Miguel Layun",
        "aliases": [
          "layun",
          "miguel layun"
        ],
        "weight": 28
      },
      {
        "label": "Jesus Corona",
        "aliases": [
          "tecate",
          "corona",
          "jesus corona"
        ],
        "weight": 27
      },
      {
        "label": "Hirving Lozano",
        "aliases": [
          "lozano",
          "chucky",
          "hirving lozano"
        ],
        "weight": 23
      },
      {
        "label": "Raul Jimenez",
        "aliases": [
          "jimenez",
          "raul jimenez"
        ],
        "weight": 17
      },
      {
        "label": "Luis Chavez",
        "aliases": [
          "chavez",
          "luis chavez"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "japan-70-caps",
    "prompt": "Name a Japan men's player with 70 or more caps.",
    "answers": [
      {
        "label": "Yasuhito Endo",
        "aliases": [
          "endo",
          "yasuhito endo"
        ],
        "weight": 12
      },
      {
        "label": "Yuto Nagatomo",
        "aliases": [
          "nagatomo",
          "yuto nagatomo"
        ],
        "weight": 14
      },
      {
        "label": "Maya Yoshida",
        "aliases": [
          "yoshida",
          "maya yoshida"
        ],
        "weight": 13
      },
      {
        "label": "Shinji Okazaki",
        "aliases": [
          "okazaki",
          "shinji okazaki"
        ],
        "weight": 16
      },
      {
        "label": "Keisuke Honda",
        "aliases": [
          "honda",
          "keisuke honda"
        ],
        "weight": 15
      },
      {
        "label": "Makoto Hasebe",
        "aliases": [
          "hasebe",
          "makoto hasebe"
        ],
        "weight": 18
      },
      {
        "label": "Shinji Kagawa",
        "aliases": [
          "kagawa",
          "shinji kagawa"
        ],
        "weight": 20
      },
      {
        "label": "Shunsuke Nakamura",
        "aliases": [
          "nakamura",
          "shunsuke nakamura"
        ],
        "weight": 22
      },
      {
        "label": "Hidetoshi Nakata",
        "aliases": [
          "nakata",
          "hidetoshi nakata"
        ],
        "weight": 24
      },
      {
        "label": "Kazuyoshi Miura",
        "aliases": [
          "miura",
          "king kazu",
          "kazuyoshi miura"
        ],
        "weight": 26
      },
      {
        "label": "Eiji Kawashima",
        "aliases": [
          "kawashima",
          "eiji kawashima"
        ],
        "weight": 19
      },
      {
        "label": "Yoshikatsu Kawaguchi",
        "aliases": [
          "kawaguchi",
          "yoshikatsu kawaguchi"
        ],
        "weight": 28
      },
      {
        "label": "Junichi Inamoto",
        "aliases": [
          "inamoto",
          "junichi inamoto"
        ],
        "weight": 30
      },
      {
        "label": "Alessandro Santos",
        "aliases": [
          "alex",
          "alessandro santos",
          "santos"
        ],
        "weight": 34
      },
      {
        "label": "Takashi Inui",
        "aliases": [
          "inui",
          "takashi inui"
        ],
        "weight": 29
      },
      {
        "label": "Genki Haraguchi",
        "aliases": [
          "haraguchi",
          "genki haraguchi"
        ],
        "weight": 27
      },
      {
        "label": "Takumi Minamino",
        "aliases": [
          "minamino",
          "takumi minamino"
        ],
        "weight": 23
      },
      {
        "label": "Kaoru Mitoma",
        "aliases": [
          "mitoma",
          "kaoru mitoma"
        ],
        "weight": 21
      }
    ]
  },
  {
    "id": "nigeria-50-caps",
    "prompt": "Name a Nigeria men's player with 50 or more caps.",
    "answers": [
      {
        "label": "Ahmed Musa",
        "aliases": [
          "musa",
          "ahmed musa"
        ],
        "weight": 14
      },
      {
        "label": "Joseph Yobo",
        "aliases": [
          "yobo",
          "joseph yobo"
        ],
        "weight": 16
      },
      {
        "label": "Vincent Enyeama",
        "aliases": [
          "enyeama",
          "vincent enyeama"
        ],
        "weight": 18
      },
      {
        "label": "Nwankwo Kanu",
        "aliases": [
          "kanu",
          "nwankwo kanu"
        ],
        "weight": 12
      },
      {
        "label": "Jay-Jay Okocha",
        "aliases": [
          "okocha",
          "jay-jay okocha"
        ],
        "weight": 10
      },
      {
        "label": "John Obi Mikel",
        "aliases": [
          "mikel",
          "john obi mikel"
        ],
        "weight": 15
      },
      {
        "label": "Sunday Oliseh",
        "aliases": [
          "oliseh",
          "sunday oliseh"
        ],
        "weight": 26
      },
      {
        "label": "Taribo West",
        "aliases": [
          "west",
          "taribo west"
        ],
        "weight": 28
      },
      {
        "label": "Rashidi Yekini",
        "aliases": [
          "yekini",
          "rashidi yekini"
        ],
        "weight": 20
      },
      {
        "label": "Daniel Amokachi",
        "aliases": [
          "amokachi",
          "daniel amokachi"
        ],
        "weight": 24
      },
      {
        "label": "Victor Moses",
        "aliases": [
          "moses",
          "victor moses"
        ],
        "weight": 19
      },
      {
        "label": "Kelechi Iheanacho",
        "aliases": [
          "iheanacho",
          "kelechi iheanacho"
        ],
        "weight": 25
      },
      {
        "label": "Alex Iwobi",
        "aliases": [
          "iwobi",
          "alex iwobi"
        ],
        "weight": 22
      },
      {
        "label": "Wilfred Ndidi",
        "aliases": [
          "ndidi",
          "wilfred ndidi"
        ],
        "weight": 23
      },
      {
        "label": "William Troost-Ekong",
        "aliases": [
          "ekong",
          "william troost-ekong",
          "troost-ekong"
        ],
        "weight": 21
      },
      {
        "label": "Peter Rufai",
        "aliases": [
          "rufai",
          "peter rufai"
        ],
        "weight": 30
      },
      {
        "label": "Finidi George",
        "aliases": [
          "finidi",
          "finidi george",
          "george"
        ],
        "weight": 27
      },
      {
        "label": "Segun Odegbami",
        "aliases": [
          "odegbami",
          "segun odegbami"
        ],
        "weight": 32
      },
      {
        "label": "Mudashiru Lawal",
        "aliases": [
          "lawal",
          "mudashiru lawal"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "barcelona-ucl-winner",
    "prompt": "Name a player who has won the Champions League with Barcelona.",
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
        "weight": 12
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
          "gerard pique"
        ],
        "weight": 16
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "busquets",
          "sergio busquets"
        ],
        "weight": 15
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "valdes",
          "victor valdes"
        ],
        "weight": 20
      },
      {
        "label": "Pedro",
        "aliases": [
          "pedro"
        ],
        "weight": 22
      },
      {
        "label": "David Villa",
        "aliases": [
          "villa",
          "david villa"
        ],
        "weight": 18
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 19
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 17
      },
      {
        "label": "Deco",
        "aliases": [
          "deco"
        ],
        "weight": 26
      },
      {
        "label": "Giovanni van Bronckhorst",
        "aliases": [
          "van bronckhorst",
          "giovanni van bronckhorst",
          "bronckhorst"
        ],
        "weight": 28
      },
      {
        "label": "Rafael Marquez",
        "aliases": [
          "marquez",
          "rafael marquez"
        ],
        "weight": 30
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "toure",
          "yaya toure"
        ],
        "weight": 24
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 21
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "zlatan ibrahimovic",
          "ibrahimovic"
        ],
        "weight": 27
      },
      {
        "label": "Dani Alves",
        "aliases": [
          "alves",
          "dani alves"
        ],
        "weight": 13
      },
      {
        "label": "Jordi Alba",
        "aliases": [
          "alba",
          "jordi alba"
        ],
        "weight": 23
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "bayern-ucl-winner",
    "prompt": "Name a player who has won the Champions League with Bayern Munich.",
    "answers": [
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer",
          "manuel neuer"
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
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 12
      },
      {
        "label": "Joshua Kimmich",
        "aliases": [
          "kimmich",
          "joshua kimmich"
        ],
        "weight": 16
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
        "label": "Philipp Lahm",
        "aliases": [
          "lahm",
          "philipp lahm"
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
        "label": "Arjen Robben",
        "aliases": [
          "robben",
          "arjen robben"
        ],
        "weight": 13
      },
      {
        "label": "Franck Ribery",
        "aliases": [
          "ribery",
          "franck ribery"
        ],
        "weight": 17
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
        "label": "Mario Mandzukic",
        "aliases": [
          "mandzukic",
          "mario mandzukic"
        ],
        "weight": 22
      },
      {
        "label": "Javi Martinez",
        "aliases": [
          "martinez",
          "javi martinez"
        ],
        "weight": 26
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
        "label": "Toni Kroos",
        "aliases": [
          "kroos",
          "toni kroos"
        ],
        "weight": 19
      },
      {
        "label": "Oliver Kahn",
        "aliases": [
          "kahn",
          "oliver kahn"
        ],
        "weight": 21
      },
      {
        "label": "Mehmet Scholl",
        "aliases": [
          "scholl",
          "mehmet scholl"
        ],
        "weight": 30
      },
      {
        "label": "Stefan Effenberg",
        "aliases": [
          "effenberg",
          "stefan effenberg"
        ],
        "weight": 28
      },
      {
        "label": "Giovane Elber",
        "aliases": [
          "elber",
          "giovane elber"
        ],
        "weight": 27
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus"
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
      }
    ]
  },
  {
    "id": "liverpool-ucl-winner",
    "prompt": "Name a player who has won the Champions League / European Cup with Liverpool.",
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
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard",
          "steven gerrard"
        ],
        "weight": 11
      },
      {
        "label": "Jamie Carragher",
        "aliases": [
          "carragher",
          "jamie carragher"
        ],
        "weight": 24
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 19
      },
      {
        "label": "Jerzy Dudek",
        "aliases": [
          "dudek",
          "jerzy dudek"
        ],
        "weight": 28
      },
      {
        "label": "Luis Garcia",
        "aliases": [
          "luis garcia",
          "garcia"
        ],
        "weight": 30
      },
      {
        "label": "Harry Kewell",
        "aliases": [
          "kewell",
          "harry kewell"
        ],
        "weight": 32
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish",
          "kenny dalglish"
        ],
        "weight": 15
      },
      {
        "label": "Ian Rush",
        "aliases": [
          "rush",
          "ian rush"
        ],
        "weight": 17
      },
      {
        "label": "Alan Hansen",
        "aliases": [
          "hansen",
          "alan hansen"
        ],
        "weight": 26
      },
      {
        "label": "Graeme Souness",
        "aliases": [
          "souness",
          "graeme souness"
        ],
        "weight": 25
      },
      {
        "label": "Phil Neal",
        "aliases": [
          "neal",
          "phil neal"
        ],
        "weight": 27
      },
      {
        "label": "Bruce Grobbelaar",
        "aliases": [
          "grobbelaar",
          "bruce grobbelaar"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "manutd-ucl-winner",
    "prompt": "Name a player who has won the Champions League / European Cup with Manchester United.",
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
        "weight": 11
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 17
      },
      {
        "label": "Nemanja Vidic",
        "aliases": [
          "vidic",
          "nemanja vidic"
        ],
        "weight": 20
      },
      {
        "label": "Patrice Evra",
        "aliases": [
          "evra",
          "patrice evra"
        ],
        "weight": 24
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar",
          "edwin van der sar",
          "sar"
        ],
        "weight": 19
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
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 26
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov",
          "dimitar berbatov"
        ],
        "weight": 28
      },
      {
        "label": "George Best",
        "aliases": [
          "best",
          "george best"
        ],
        "weight": 21
      },
      {
        "label": "Bobby Charlton",
        "aliases": [
          "charlton",
          "bobby charlton"
        ],
        "weight": 13
      },
      {
        "label": "Denis Law",
        "aliases": [
          "law",
          "denis law"
        ],
        "weight": 25
      },
      {
        "label": "Nobby Stiles",
        "aliases": [
          "stiles",
          "nobby stiles"
        ],
        "weight": 30
      },
      {
        "label": "Bill Foulkes",
        "aliases": [
          "foulkes",
          "bill foulkes"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "chelsea-ucl-winner",
    "prompt": "Name a player who has won the Champions League with Chelsea.",
    "answers": [
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 8
      },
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
        "weight": 18
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "n'golo kante"
        ],
        "weight": 11
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "hazard",
          "eden hazard"
        ],
        "weight": 13
      },
      {
        "label": "Cesar Azpilicueta",
        "aliases": [
          "azpilicueta",
          "cesar azpilicueta"
        ],
        "weight": 16
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "thiago silva",
          "silva"
        ],
        "weight": 20
      },
      {
        "label": "Kai Havertz",
        "aliases": [
          "havertz",
          "kai havertz"
        ],
        "weight": 15
      },
      {
        "label": "Mason Mount",
        "aliases": [
          "mount",
          "mason mount"
        ],
        "weight": 22
      },
      {
        "label": "Antonio Rudiger",
        "aliases": [
          "rudiger",
          "antonio rudiger"
        ],
        "weight": 19
      },
      {
        "label": "Jorginho",
        "aliases": [
          "jorginho"
        ],
        "weight": 21
      },
      {
        "label": "Timo Werner",
        "aliases": [
          "werner",
          "timo werner"
        ],
        "weight": 28
      },
      {
        "label": "Christian Pulisic",
        "aliases": [
          "pulisic",
          "christian pulisic"
        ],
        "weight": 26
      },
      {
        "label": "Ramires",
        "aliases": [
          "ramires"
        ],
        "weight": 30
      },
      {
        "label": "Branislav Ivanovic",
        "aliases": [
          "ivanovic",
          "branislav ivanovic"
        ],
        "weight": 24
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
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 27
      },
      {
        "label": "Oscar",
        "aliases": [
          "oscar"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "inter-ucl-winner",
    "prompt": "Name a player who has won the Champions League / European Cup with Inter Milan.",
    "answers": [
      {
        "label": "Javier Zanetti",
        "aliases": [
          "zanetti",
          "javier zanetti"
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
        "weight": 14
      },
      {
        "label": "Wesley Sneijder",
        "aliases": [
          "sneijder",
          "wesley sneijder"
        ],
        "weight": 10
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
        "label": "Julio Cesar",
        "aliases": [
          "julio cesar",
          "cesar"
        ],
        "weight": 20
      },
      {
        "label": "Maicon",
        "aliases": [
          "maicon"
        ],
        "weight": 22
      },
      {
        "label": "Lucio",
        "aliases": [
          "lucio"
        ],
        "weight": 18
      },
      {
        "label": "Esteban Cambiasso",
        "aliases": [
          "cambiasso",
          "esteban cambiasso"
        ],
        "weight": 24
      },
      {
        "label": "Walter Samuel",
        "aliases": [
          "samuel",
          "walter samuel"
        ],
        "weight": 26
      },
      {
        "label": "Goran Pandev",
        "aliases": [
          "pandev",
          "goran pandev"
        ],
        "weight": 28
      },
      {
        "label": "Giuseppe Meazza",
        "aliases": [
          "meazza",
          "giuseppe meazza"
        ],
        "weight": 30
      },
      {
        "label": "Sandro Mazzola",
        "aliases": [
          "mazzola",
          "sandro mazzola"
        ],
        "weight": 25
      },
      {
        "label": "Giacinto Facchetti",
        "aliases": [
          "facchetti",
          "giacinto facchetti"
        ],
        "weight": 27
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez miramontes",
          "luis suarez",
          "suarez"
        ],
        "weight": 29
      },
      {
        "label": "Mario Corso",
        "aliases": [
          "corso",
          "mario corso"
        ],
        "weight": 32
      },
      {
        "label": "Tarcisio Burgnich",
        "aliases": [
          "burgnich",
          "tarcisio burgnich"
        ],
        "weight": 34
      },
      {
        "label": "Jair",
        "aliases": [
          "jair"
        ],
        "weight": 36
      },
      {
        "label": "Mario Balotelli",
        "aliases": [
          "balotelli",
          "mario balotelli"
        ],
        "weight": 23
      },
      {
        "label": "Thiago Motta",
        "aliases": [
          "motta",
          "thiago motta"
        ],
        "weight": 21
      },
      {
        "label": "Dejan Stankovic",
        "aliases": [
          "stankovic",
          "dejan stankovic"
        ],
        "weight": 19
      }
    ]
  },
  {
    "id": "ajax-ucl-winner",
    "prompt": "Name a player who has won the Champions League / European Cup with Ajax.",
    "answers": [
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff",
          "johan cruyff"
        ],
        "weight": 8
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
        "label": "Frank Rijkaard",
        "aliases": [
          "rijkaard",
          "frank rijkaard"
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
        "label": "Clarence Seedorf",
        "aliases": [
          "seedorf",
          "clarence seedorf"
        ],
        "weight": 18
      },
      {
        "label": "Edgar Davids",
        "aliases": [
          "davids",
          "edgar davids"
        ],
        "weight": 20
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar",
          "edwin van der sar",
          "sar"
        ],
        "weight": 15
      },
      {
        "label": "Patrick Kluivert",
        "aliases": [
          "kluivert",
          "patrick kluivert"
        ],
        "weight": 17
      },
      {
        "label": "Jari Litmanen",
        "aliases": [
          "litmanen",
          "jari litmanen"
        ],
        "weight": 22
      },
      {
        "label": "Nwankwo Kanu",
        "aliases": [
          "kanu",
          "nwankwo kanu"
        ],
        "weight": 26
      },
      {
        "label": "Marc Overmars",
        "aliases": [
          "overmars",
          "marc overmars"
        ],
        "weight": 19
      },
      {
        "label": "Frank de Boer",
        "aliases": [
          "de boer",
          "frank de boer",
          "boer"
        ],
        "weight": 21
      },
      {
        "label": "Ronald de Boer",
        "aliases": [
          "ronald de boer",
          "boer"
        ],
        "weight": 24
      },
      {
        "label": "Danny Blind",
        "aliases": [
          "blind",
          "danny blind"
        ],
        "weight": 28
      },
      {
        "label": "Ruud Krol",
        "aliases": [
          "krol",
          "ruud krol"
        ],
        "weight": 25
      },
      {
        "label": "Johan Neeskens",
        "aliases": [
          "neeskens",
          "johan neeskens"
        ],
        "weight": 23
      },
      {
        "label": "Piet Keizer",
        "aliases": [
          "keizer",
          "piet keizer"
        ],
        "weight": 30
      },
      {
        "label": "Sjaak Swart",
        "aliases": [
          "swart",
          "sjaak swart"
        ],
        "weight": 32
      },
      {
        "label": "Wim Suurbier",
        "aliases": [
          "suurbier",
          "wim suurbier"
        ],
        "weight": 34
      },
      {
        "label": "Barry Hulshoff",
        "aliases": [
          "hulshoff",
          "barry hulshoff"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "arsenal-pl-winner",
    "prompt": "Name a player who has won the Premier League with Arsenal.",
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
        "weight": 10
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp",
          "dennis bergkamp"
        ],
        "weight": 12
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
        "label": "David Seaman",
        "aliases": [
          "seaman",
          "david seaman"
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
        "weight": 22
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
        "label": "Freddie Ljungberg",
        "aliases": [
          "ljungberg",
          "freddie ljungberg"
        ],
        "weight": 24
      },
      {
        "label": "Ray Parlour",
        "aliases": [
          "parlour",
          "ray parlour"
        ],
        "weight": 26
      },
      {
        "label": "Lee Dixon",
        "aliases": [
          "dixon",
          "lee dixon"
        ],
        "weight": 28
      },
      {
        "label": "Nigel Winterburn",
        "aliases": [
          "winterburn",
          "nigel winterburn"
        ],
        "weight": 30
      },
      {
        "label": "Martin Keown",
        "aliases": [
          "keown",
          "martin keown"
        ],
        "weight": 27
      },
      {
        "label": "Nwankwo Kanu",
        "aliases": [
          "kanu",
          "nwankwo kanu"
        ],
        "weight": 29
      },
      {
        "label": "Sylvain Wiltord",
        "aliases": [
          "wiltord",
          "sylvain wiltord"
        ],
        "weight": 31
      },
      {
        "label": "Gilberto Silva",
        "aliases": [
          "gilberto",
          "gilberto silva",
          "silva"
        ],
        "weight": 23
      },
      {
        "label": "Kolo Toure",
        "aliases": [
          "toure",
          "kolo toure"
        ],
        "weight": 25
      },
      {
        "label": "Jens Lehmann",
        "aliases": [
          "lehmann",
          "jens lehmann"
        ],
        "weight": 21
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
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
        ],
        "weight": 17
      }
    ]
  },
  {
    "id": "manutd-pl-winner",
    "prompt": "Name a player who has won the Premier League with Manchester United.",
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
        "label": "Paul Scholes",
        "aliases": [
          "scholes",
          "paul scholes"
        ],
        "weight": 10
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "neville",
          "gary neville"
        ],
        "weight": 14
      },
      {
        "label": "Roy Keane",
        "aliases": [
          "keane",
          "roy keane"
        ],
        "weight": 12
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 13
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 11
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
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 16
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
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "solskjaer",
          "ole gunnar solskjaer"
        ],
        "weight": 20
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole",
          "andy cole"
        ],
        "weight": 22
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "yorke",
          "dwight yorke"
        ],
        "weight": 24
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
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel",
          "peter schmeichel"
        ],
        "weight": 15
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar",
          "edwin van der sar",
          "sar"
        ],
        "weight": 19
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
        "label": "Patrice Evra",
        "aliases": [
          "evra",
          "patrice evra"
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
        "weight": 17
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
    "id": "liverpool-pl-winner",
    "prompt": "Name a player who has won the Premier League with Liverpool.",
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
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 10
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "henderson",
          "jordan henderson"
        ],
        "weight": 12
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
        "label": "Roberto Firmino",
        "aliases": [
          "firmino",
          "roberto firmino"
        ],
        "weight": 14
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker",
          "alisson"
        ],
        "weight": 13
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent",
          "trent alexander-arnold",
          "alexander-arnold"
        ],
        "weight": 16
      },
      {
        "label": "Andrew Robertson",
        "aliases": [
          "robertson",
          "andrew robertson"
        ],
        "weight": 18
      },
      {
        "label": "Fabinho",
        "aliases": [
          "fabinho"
        ],
        "weight": 22
      },
      {
        "label": "Georginio Wijnaldum",
        "aliases": [
          "wijnaldum",
          "georginio wijnaldum"
        ],
        "weight": 20
      },
      {
        "label": "James Milner",
        "aliases": [
          "milner",
          "james milner"
        ],
        "weight": 19
      },
      {
        "label": "Joe Gomez",
        "aliases": [
          "gomez",
          "joe gomez"
        ],
        "weight": 26
      },
      {
        "label": "Joel Matip",
        "aliases": [
          "matip",
          "joel matip"
        ],
        "weight": 24
      },
      {
        "label": "Diogo Jota",
        "aliases": [
          "jota",
          "diogo jota"
        ],
        "weight": 21
      },
      {
        "label": "Thiago Alcantara",
        "aliases": [
          "thiago",
          "thiago alcantara",
          "alcantara"
        ],
        "weight": 25
      },
      {
        "label": "Naby Keita",
        "aliases": [
          "keita",
          "naby keita"
        ],
        "weight": 30
      },
      {
        "label": "Xherdan Shaqiri",
        "aliases": [
          "shaqiri",
          "xherdan shaqiri"
        ],
        "weight": 28
      },
      {
        "label": "Alex Oxlade-Chamberlain",
        "aliases": [
          "ox",
          "alex oxlade-chamberlain",
          "oxlade-chamberlain"
        ],
        "weight": 29
      },
      {
        "label": "Divock Origi",
        "aliases": [
          "origi",
          "divock origi"
        ],
        "weight": 27
      },
      {
        "label": "Curtis Jones",
        "aliases": [
          "jones",
          "curtis jones"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "spurs-50-pl-goals",
    "prompt": "Name a player who scored 40 or more Premier League goals for Tottenham Hotspur.",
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
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham",
          "teddy sheringham"
        ],
        "weight": 14
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "keane",
          "robbie keane"
        ],
        "weight": 12
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe",
          "jermain defoe"
        ],
        "weight": 10
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov",
          "dimitar berbatov"
        ],
        "weight": 16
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
        "label": "Son Heung-min",
        "aliases": [
          "son",
          "son heung-min",
          "heung-min"
        ],
        "weight": 9
      },
      {
        "label": "Emmanuel Adebayor",
        "aliases": [
          "adebayor",
          "emmanuel adebayor"
        ],
        "weight": 22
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
        "label": "Chris Armstrong",
        "aliases": [
          "armstrong",
          "chris armstrong"
        ],
        "weight": 30
      },
      {
        "label": "Steffen Iversen",
        "aliases": [
          "iversen",
          "steffen iversen"
        ],
        "weight": 32
      },
      {
        "label": "Les Ferdinand",
        "aliases": [
          "ferdinand",
          "les ferdinand"
        ],
        "weight": 18
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "klinsmann",
          "jurgen klinsmann"
        ],
        "weight": 20
      },
      {
        "label": "Rafael van der Vaart",
        "aliases": [
          "van der vaart",
          "rafael van der vaart",
          "vaart"
        ],
        "weight": 24
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 26
      },
      {
        "label": "Christian Eriksen",
        "aliases": [
          "eriksen",
          "christian eriksen"
        ],
        "weight": 19
      },
      {
        "label": "Dele Alli",
        "aliases": [
          "dele",
          "dele alli",
          "alli"
        ],
        "weight": 25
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
        "label": "Mousa Dembele",
        "aliases": [
          "dembele",
          "mousa dembele"
        ],
        "weight": 34
      },
      {
        "label": "Aaron Lennon",
        "aliases": [
          "lennon",
          "aaron lennon"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "italy-2006",
    "prompt": "Name a player from Italy's 2006 World Cup winning squad.",
    "answers": [
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro",
          "fabio cannavaro"
        ],
        "weight": 10
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon",
          "gianluigi buffon"
        ],
        "weight": 8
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
        "label": "Francesco Totti",
        "aliases": [
          "totti",
          "francesco totti"
        ],
        "weight": 14
      },
      {
        "label": "Alessandro Del Piero",
        "aliases": [
          "del piero",
          "alessandro del piero",
          "piero"
        ],
        "weight": 16
      },
      {
        "label": "Luca Toni",
        "aliases": [
          "toni",
          "luca toni"
        ],
        "weight": 18
      },
      {
        "label": "Gennaro Gattuso",
        "aliases": [
          "gattuso",
          "gennaro gattuso"
        ],
        "weight": 20
      },
      {
        "label": "Marco Materazzi",
        "aliases": [
          "materazzi",
          "marco materazzi"
        ],
        "weight": 22
      },
      {
        "label": "Fabio Grosso",
        "aliases": [
          "grosso",
          "fabio grosso"
        ],
        "weight": 24
      },
      {
        "label": "Gianluca Zambrotta",
        "aliases": [
          "zambrotta",
          "gianluca zambrotta"
        ],
        "weight": 26
      },
      {
        "label": "Mauro Camoranesi",
        "aliases": [
          "camoranesi",
          "mauro camoranesi"
        ],
        "weight": 28
      },
      {
        "label": "Simone Perrotta",
        "aliases": [
          "perrotta",
          "simone perrotta"
        ],
        "weight": 30
      },
      {
        "label": "Vincenzo Iaquinta",
        "aliases": [
          "iaquinta",
          "vincenzo iaquinta"
        ],
        "weight": 32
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
        "label": "Andrea Barzagli",
        "aliases": [
          "barzagli",
          "andrea barzagli"
        ],
        "weight": 27
      },
      {
        "label": "Daniele De Rossi",
        "aliases": [
          "de rossi",
          "daniele de rossi",
          "rossi"
        ],
        "weight": 19
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi",
          "filippo inzaghi"
        ],
        "weight": 25
      },
      {
        "label": "Alberto Gilardino",
        "aliases": [
          "gilardino",
          "alberto gilardino"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "spain-euro-2008",
    "prompt": "Name a player from Spain's Euro 2008 winning squad.",
    "answers": [
      {
        "label": "David Villa",
        "aliases": [
          "villa",
          "david villa"
        ],
        "weight": 8
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 10
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi hernandez",
          "xavi"
        ],
        "weight": 12
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta",
          "andres iniesta"
        ],
        "weight": 14
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas",
          "iker casillas"
        ],
        "weight": 11
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 16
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
        "label": "Sergio Ramos",
        "aliases": [
          "ramos",
          "sergio ramos"
        ],
        "weight": 15
      },
      {
        "label": "Carles Puyol",
        "aliases": [
          "puyol",
          "carles puyol"
        ],
        "weight": 17
      },
      {
        "label": "Marcos Senna",
        "aliases": [
          "senna",
          "marcos senna"
        ],
        "weight": 26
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
        "label": "Joan Capdevila",
        "aliases": [
          "capdevila",
          "joan capdevila"
        ],
        "weight": 28
      },
      {
        "label": "Raul Albiol",
        "aliases": [
          "albiol",
          "raul albiol"
        ],
        "weight": 30
      },
      {
        "label": "Santi Cazorla",
        "aliases": [
          "cazorla",
          "santi cazorla"
        ],
        "weight": 22
      },
      {
        "label": "Dani Guiza",
        "aliases": [
          "guiza",
          "dani guiza"
        ],
        "weight": 32
      },
      {
        "label": "Ruben de la Red",
        "aliases": [
          "de la red",
          "ruben de la red",
          "red"
        ],
        "weight": 34
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "busquets",
          "sergio busquets"
        ],
        "weight": 20
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "reina",
          "pepe reina"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "spain-euro-2012",
    "prompt": "Name a player from Spain's Euro 2012 winning squad.",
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
        "label": "David Silva",
        "aliases": [
          "silva",
          "david silva"
        ],
        "weight": 15
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 16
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
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 20
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "busquets",
          "sergio busquets"
        ],
        "weight": 17
      },
      {
        "label": "Jordi Alba",
        "aliases": [
          "alba",
          "jordi alba"
        ],
        "weight": 19
      },
      {
        "label": "Pedro",
        "aliases": [
          "pedro"
        ],
        "weight": 22
      },
      {
        "label": "Alvaro Negredo",
        "aliases": [
          "negredo",
          "alvaro negredo"
        ],
        "weight": 28
      },
      {
        "label": "Jesus Navas",
        "aliases": [
          "navas",
          "jesus navas"
        ],
        "weight": 24
      },
      {
        "label": "Santi Cazorla",
        "aliases": [
          "cazorla",
          "santi cazorla"
        ],
        "weight": 26
      },
      {
        "label": "Gerard Pique",
        "aliases": [
          "pique",
          "gerard pique"
        ],
        "weight": 21
      },
      {
        "label": "Alvaro Arbeloa",
        "aliases": [
          "arbeloa",
          "alvaro arbeloa"
        ],
        "weight": 30
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "valdes",
          "victor valdes"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "portugal-euro-2016",
    "prompt": "Name a player from Portugal's Euro 2016 winning squad.",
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
        "label": "Eder",
        "aliases": [
          "eder"
        ],
        "weight": 14
      },
      {
        "label": "Pepe",
        "aliases": [
          "pepe"
        ],
        "weight": 12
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
        "label": "Nani",
        "aliases": [
          "nani"
        ],
        "weight": 10
      },
      {
        "label": "Joao Moutinho",
        "aliases": [
          "moutinho",
          "joao moutinho"
        ],
        "weight": 18
      },
      {
        "label": "William Carvalho",
        "aliases": [
          "carvalho",
          "william carvalho"
        ],
        "weight": 22
      },
      {
        "label": "Raphael Guerreiro",
        "aliases": [
          "guerreiro",
          "raphael guerreiro"
        ],
        "weight": 24
      },
      {
        "label": "Jose Fonte",
        "aliases": [
          "fonte",
          "jose fonte"
        ],
        "weight": 26
      },
      {
        "label": "Vieirinha",
        "aliases": [
          "vieirinha"
        ],
        "weight": 30
      },
      {
        "label": "Ricardo Quaresma",
        "aliases": [
          "quaresma",
          "ricardo quaresma"
        ],
        "weight": 15
      },
      {
        "label": "Joao Mario",
        "aliases": [
          "joao mario",
          "mario"
        ],
        "weight": 28
      },
      {
        "label": "Andre Gomes",
        "aliases": [
          "gomes",
          "andre gomes"
        ],
        "weight": 29
      },
      {
        "label": "Renato Sanches",
        "aliases": [
          "sanches",
          "renato sanches"
        ],
        "weight": 20
      },
      {
        "label": "Adrien Silva",
        "aliases": [
          "adrien",
          "adrien silva",
          "silva"
        ],
        "weight": 32
      },
      {
        "label": "Cedric Soares",
        "aliases": [
          "cedric",
          "cedric soares",
          "soares"
        ],
        "weight": 27
      },
      {
        "label": "Eliseu",
        "aliases": [
          "eliseu"
        ],
        "weight": 34
      },
      {
        "label": "Bruno Alves",
        "aliases": [
          "bruno alves",
          "alves"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "france-euro-1984",
    "prompt": "Name a player from France's Euro 1984 winning squad.",
    "answers": [
      {
        "label": "Michel Platini",
        "aliases": [
          "platini",
          "michel platini"
        ],
        "weight": 8
      },
      {
        "label": "Jean Tigana",
        "aliases": [
          "tigana",
          "jean tigana"
        ],
        "weight": 14
      },
      {
        "label": "Alain Giresse",
        "aliases": [
          "giresse",
          "alain giresse"
        ],
        "weight": 16
      },
      {
        "label": "Luis Fernandez",
        "aliases": [
          "fernandez",
          "luis fernandez",
          "fernandes",
          "enzo fernandes"
        ],
        "weight": 18
      },
      {
        "label": "Maxime Bossis",
        "aliases": [
          "bossis",
          "maxime bossis"
        ],
        "weight": 22
      },
      {
        "label": "Patrick Battiston",
        "aliases": [
          "battiston",
          "patrick battiston"
        ],
        "weight": 24
      },
      {
        "label": "Manuel Amoros",
        "aliases": [
          "amoros",
          "manuel amoros"
        ],
        "weight": 20
      },
      {
        "label": "Joel Bats",
        "aliases": [
          "bats",
          "joel bats"
        ],
        "weight": 26
      },
      {
        "label": "Dominique Rocheteau",
        "aliases": [
          "rocheteau",
          "dominique rocheteau"
        ],
        "weight": 19
      },
      {
        "label": "Jean-Francois Domergue",
        "aliases": [
          "domergue",
          "jean-francois domergue"
        ],
        "weight": 28
      },
      {
        "label": "Bruno Bellone",
        "aliases": [
          "bellone",
          "bruno bellone"
        ],
        "weight": 30
      },
      {
        "label": "Bernard Genghini",
        "aliases": [
          "genghini",
          "bernard genghini"
        ],
        "weight": 32
      },
      {
        "label": "Yannick Stopyra",
        "aliases": [
          "stopyra",
          "yannick stopyra"
        ],
        "weight": 27
      },
      {
        "label": "Didier Six",
        "aliases": [
          "six",
          "didier six"
        ],
        "weight": 29
      },
      {
        "label": "Jean-Marc Ferreri",
        "aliases": [
          "ferreri",
          "jean-marc ferreri"
        ],
        "weight": 34
      },
      {
        "label": "Philippe Bergeroo",
        "aliases": [
          "bergeroo",
          "philippe bergeroo"
        ],
        "weight": 36
      },
      {
        "label": "William Ayache",
        "aliases": [
          "ayache",
          "william ayache"
        ],
        "weight": 35
      },
      {
        "label": "Thierry Tusseau",
        "aliases": [
          "tusseau",
          "thierry tusseau"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "denmark-euro-1992",
    "prompt": "Name a player from Denmark's Euro 1992 winning squad.",
    "answers": [
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel",
          "peter schmeichel"
        ],
        "weight": 8
      },
      {
        "label": "Brian Laudrup",
        "aliases": [
          "laudrup",
          "brian laudrup"
        ],
        "weight": 10
      },
      {
        "label": "Kim Vilfort",
        "aliases": [
          "vilfort",
          "kim vilfort"
        ],
        "weight": 16
      },
      {
        "label": "John Jensen",
        "aliases": [
          "jensen",
          "john jensen"
        ],
        "weight": 18
      },
      {
        "label": "Henrik Larsen",
        "aliases": [
          "larsen",
          "henrik larsen"
        ],
        "weight": 20
      },
      {
        "label": "Lars Elstrup",
        "aliases": [
          "elstrup",
          "lars elstrup"
        ],
        "weight": 24
      },
      {
        "label": "Flemming Povlsen",
        "aliases": [
          "povlsen",
          "flemming povlsen"
        ],
        "weight": 22
      },
      {
        "label": "Kent Nielsen",
        "aliases": [
          "nielsen",
          "kent nielsen"
        ],
        "weight": 28
      },
      {
        "label": "Claus Christiansen",
        "aliases": [
          "christiansen",
          "claus christiansen"
        ],
        "weight": 32
      },
      {
        "label": "John Sivebaek",
        "aliases": [
          "sivebaek",
          "john sivebaek"
        ],
        "weight": 30
      },
      {
        "label": "Torben Piechnik",
        "aliases": [
          "piechnik",
          "torben piechnik"
        ],
        "weight": 34
      },
      {
        "label": "Kim Christofte",
        "aliases": [
          "christofte",
          "kim christofte"
        ],
        "weight": 29
      },
      {
        "label": "Henrik Andersen",
        "aliases": [
          "andersen",
          "henrik andersen"
        ],
        "weight": 26
      },
      {
        "label": "Lars Olsen",
        "aliases": [
          "olsen",
          "lars olsen"
        ],
        "weight": 14
      },
      {
        "label": "Johnny Hansen",
        "aliases": [
          "johnny hansen",
          "hansen"
        ],
        "weight": 36
      },
      {
        "label": "Jakob Kjeldbjerg",
        "aliases": [
          "kjeldbjerg",
          "jakob kjeldbjerg"
        ],
        "weight": 35
      },
      {
        "label": "Peter Nielsen",
        "aliases": [
          "peter nielsen",
          "nielsen"
        ],
        "weight": 33
      },
      {
        "label": "Torben Frank",
        "aliases": [
          "frank",
          "torben frank"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "senegal-afcon-2021",
    "prompt": "Name a player from Senegal's 2021 AFCON winning squad.",
    "answers": [
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 8
      },
      {
        "label": "Kalidou Koulibaly",
        "aliases": [
          "koulibaly",
          "kalidou koulibaly"
        ],
        "weight": 12
      },
      {
        "label": "Edouard Mendy",
        "aliases": [
          "mendy",
          "edouard mendy"
        ],
        "weight": 14
      },
      {
        "label": "Ismaila Sarr",
        "aliases": [
          "sarr",
          "ismaila sarr"
        ],
        "weight": 16
      },
      {
        "label": "Idrissa Gueye",
        "aliases": [
          "gueye",
          "idrissa gueye"
        ],
        "weight": 18
      },
      {
        "label": "Cheikhou Kouyate",
        "aliases": [
          "kouyate",
          "cheikhou kouyate"
        ],
        "weight": 22
      },
      {
        "label": "Bouna Sarr",
        "aliases": [
          "bouna sarr",
          "sarr"
        ],
        "weight": 28
      },
      {
        "label": "Famara Diedhiou",
        "aliases": [
          "diedhiou",
          "famara diedhiou"
        ],
        "weight": 24
      },
      {
        "label": "Boulaye Dia",
        "aliases": [
          "dia",
          "boulaye dia"
        ],
        "weight": 20
      },
      {
        "label": "Pape Gueye",
        "aliases": [
          "pape gueye",
          "gueye"
        ],
        "weight": 30
      },
      {
        "label": "Nampalys Mendy",
        "aliases": [
          "nampalys mendy",
          "mendy"
        ],
        "weight": 26
      },
      {
        "label": "Abdou Diallo",
        "aliases": [
          "diallo",
          "abdou diallo"
        ],
        "weight": 23
      },
      {
        "label": "Fode Ballo-Toure",
        "aliases": [
          "ballo-toure",
          "fode ballo-toure"
        ],
        "weight": 32
      },
      {
        "label": "Pape Abou Cisse",
        "aliases": [
          "cisse",
          "pape abou cisse"
        ],
        "weight": 29
      },
      {
        "label": "Bamba Dieng",
        "aliases": [
          "dieng",
          "bamba dieng"
        ],
        "weight": 27
      },
      {
        "label": "Iliman Ndiaye",
        "aliases": [
          "ndiaye",
          "iliman ndiaye"
        ],
        "weight": 25
      },
      {
        "label": "Keita Balde",
        "aliases": [
          "balde",
          "keita balde"
        ],
        "weight": 31
      },
      {
        "label": "Habib Diallo",
        "aliases": [
          "habib diallo",
          "diallo"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "ivory-coast-afcon-2015",
    "prompt": "Name a player from Ivory Coast's 2015 AFCON winning squad.",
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
        "label": "Arsene Wenger",
        "aliases": [
          "wenger",
          "arsene wenger"
        ],
        "weight": 14
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp",
          "jurgen klopp"
        ],
        "weight": 16
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti",
          "carlo ancelotti"
        ],
        "weight": 18
      },
      {
        "label": "Antonio Conte",
        "aliases": [
          "conte",
          "antonio conte"
        ],
        "weight": 20
      },
      {
        "label": "Claudio Ranieri",
        "aliases": [
          "ranieri",
          "claudio ranieri"
        ],
        "weight": 19
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish",
          "kenny dalglish"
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
        "label": "Roberto Mancini",
        "aliases": [
          "mancini",
          "roberto mancini"
        ],
        "weight": 21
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
        "label": "Kevin Keegan",
        "aliases": [
          "keegan",
          "kevin keegan"
        ],
        "weight": 30
      },
      {
        "label": "Howard Wilkinson",
        "aliases": [
          "wilkinson",
          "howard wilkinson"
        ],
        "weight": 28
      },
      {
        "label": "George Graham",
        "aliases": [
          "graham",
          "george graham"
        ],
        "weight": 26
      },
      {
        "label": "Joe Royle",
        "aliases": [
          "royle",
          "joe royle"
        ],
        "weight": 34
      },
      {
        "label": "Harry Redknapp",
        "aliases": [
          "redknapp",
          "harry redknapp"
        ],
        "weight": 32
      },
      {
        "label": "Andre Villas-Boas",
        "aliases": [
          "avb",
          "villas boas",
          "andre villas-boas",
          "villas-boas"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "laliga-title-manager",
    "prompt": "Name a manager who has won La Liga.",
    "answers": [
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep",
          "pep guardiola"
        ],
        "weight": 8
      },
      {
        "label": "Diego Simeone",
        "aliases": [
          "simeone",
          "diego simeone"
        ],
        "weight": 14
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zinedine zidane"
        ],
        "weight": 10
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti",
          "carlo ancelotti"
        ],
        "weight": 12
      },
      {
        "label": "Luis Enrique",
        "aliases": [
          "luis enrique",
          "enrique"
        ],
        "weight": 16
      },
      {
        "label": "Miguel Munoz",
        "aliases": [
          "muñoz",
          "munoz",
          "miguel munoz"
        ],
        "weight": 22
      },
      {
        "label": "Helenio Herrera",
        "aliases": [
          "herrera",
          "helenio herrera"
        ],
        "weight": 28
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
        "label": "Louis van Gaal",
        "aliases": [
          "van gaal",
          "louis van gaal",
          "gaal"
        ],
        "weight": 24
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
        "label": "Rafael Benitez",
        "aliases": [
          "benitez",
          "rafael benitez"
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
        "weight": 19
      },
      {
        "label": "Unai Emery",
        "aliases": [
          "emery",
          "unai emery"
        ],
        "weight": 25
      },
      {
        "label": "Ernesto Valverde",
        "aliases": [
          "valverde",
          "ernesto valverde"
        ],
        "weight": 27
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi hernandez",
          "xavi"
        ],
        "weight": 21
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho",
          "jose mourinho"
        ],
        "weight": 15
      },
      {
        "label": "Antonio Conte",
        "aliases": [
          "conte",
          "antonio conte"
        ],
        "weight": 23
      },
      {
        "label": "Luis Aragones",
        "aliases": [
          "aragones",
          "luis aragones"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "seriea-title-manager",
    "prompt": "Name a manager who has won Serie A.",
    "answers": [
      {
        "label": "Antonio Conte",
        "aliases": [
          "conte",
          "antonio conte"
        ],
        "weight": 10
      },
      {
        "label": "Massimiliano Allegri",
        "aliases": [
          "allegri",
          "massimiliano allegri"
        ],
        "weight": 12
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho",
          "jose mourinho"
        ],
        "weight": 14
      },
      {
        "label": "Marcello Lippi",
        "aliases": [
          "lippi",
          "marcello lippi"
        ],
        "weight": 16
      },
      {
        "label": "Fabio Capello",
        "aliases": [
          "capello",
          "fabio capello"
        ],
        "weight": 13
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti",
          "carlo ancelotti"
        ],
        "weight": 15
      },
      {
        "label": "Giovanni Trapattoni",
        "aliases": [
          "trapattoni",
          "giovanni trapattoni"
        ],
        "weight": 18
      },
      {
        "label": "Arrigo Sacchi",
        "aliases": [
          "sacchi",
          "arrigo sacchi"
        ],
        "weight": 20
      },
      {
        "label": "Helenio Herrera",
        "aliases": [
          "herrera",
          "helenio herrera"
        ],
        "weight": 24
      },
      {
        "label": "Nils Liedholm",
        "aliases": [
          "liedholm",
          "nils liedholm"
        ],
        "weight": 28
      },
      {
        "label": "Sven-Goran Eriksson",
        "aliases": [
          "eriksson",
          "sven-goran eriksson"
        ],
        "weight": 26
      },
      {
        "label": "Luciano Spalletti",
        "aliases": [
          "spalletti",
          "luciano spalletti"
        ],
        "weight": 17
      },
      {
        "label": "Roberto Mancini",
        "aliases": [
          "mancini",
          "roberto mancini"
        ],
        "weight": 19
      },
      {
        "label": "Claudio Ranieri",
        "aliases": [
          "ranieri",
          "claudio ranieri"
        ],
        "weight": 22
      },
      {
        "label": "Stefano Pioli",
        "aliases": [
          "pioli",
          "stefano pioli"
        ],
        "weight": 21
      },
      {
        "label": "Simone Inzaghi",
        "aliases": [
          "inzaghi",
          "simone inzaghi"
        ],
        "weight": 23
      },
      {
        "label": "Maurizio Sarri",
        "aliases": [
          "sarri",
          "maurizio sarri"
        ],
        "weight": 25
      },
      {
        "label": "Carlo Carcano",
        "aliases": [
          "carcano",
          "carlo carcano"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "bundesliga-title-manager",
    "prompt": "Name a manager who has won the Bundesliga.",
    "answers": [
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep",
          "pep guardiola"
        ],
        "weight": 12
      },
      {
        "label": "Jupp Heynckes",
        "aliases": [
          "heynckes",
          "jupp heynckes"
        ],
        "weight": 10
      },
      {
        "label": "Ottmar Hitzfeld",
        "aliases": [
          "hitzfeld",
          "ottmar hitzfeld"
        ],
        "weight": 14
      },
      {
        "label": "Udo Lattek",
        "aliases": [
          "lattek",
          "udo lattek"
        ],
        "weight": 18
      },
      {
        "label": "Hennes Weisweiler",
        "aliases": [
          "weisweiler",
          "hennes weisweiler"
        ],
        "weight": 24
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp",
          "jurgen klopp"
        ],
        "weight": 16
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
        "label": "Hans-Dieter Flick",
        "aliases": [
          "flick",
          "hans-dieter flick"
        ],
        "weight": 17
      },
      {
        "label": "Louis van Gaal",
        "aliases": [
          "van gaal",
          "louis van gaal",
          "gaal"
        ],
        "weight": 20
      },
      {
        "label": "Felix Magath",
        "aliases": [
          "magath",
          "felix magath"
        ],
        "weight": 22
      },
      {
        "label": "Matthias Sammer",
        "aliases": [
          "sammer",
          "matthias sammer"
        ],
        "weight": 28
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 19
      },
      {
        "label": "Julian Nagelsmann",
        "aliases": [
          "nagelsmann",
          "julian nagelsmann"
        ],
        "weight": 21
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti",
          "carlo ancelotti"
        ],
        "weight": 23
      },
      {
        "label": "Niko Kovac",
        "aliases": [
          "kovac",
          "niko kovac"
        ],
        "weight": 30
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer",
          "franz beckenbauer"
        ],
        "weight": 26
      },
      {
        "label": "Giovanni Trapattoni",
        "aliases": [
          "trapattoni",
          "giovanni trapattoni"
        ],
        "weight": 27
      },
      {
        "label": "Huub Stevens",
        "aliases": [
          "stevens",
          "huub stevens"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "blue-kit-club",
    "prompt": "Name a top-flight club that traditionally wears a primarily blue home kit.",
    "answers": [
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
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
        "weight": 10
      },
      {
        "label": "Everton",
        "aliases": [
          "everton"
        ],
        "weight": 14
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester",
          "leicester city",
          "city"
        ],
        "weight": 16
      },
      {
        "label": "Birmingham City",
        "aliases": [
          "birmingham",
          "birmingham city",
          "city"
        ],
        "weight": 24
      },
      {
        "label": "Porto",
        "aliases": [
          "porto"
        ],
        "weight": 18
      },
      {
        "label": "Napoli",
        "aliases": [
          "napoli"
        ],
        "weight": 12
      },
      {
        "label": "Schalke 04",
        "aliases": [
          "schalke",
          "schalke 04"
        ],
        "weight": 20
      },
      {
        "label": "Hertha BSC",
        "aliases": [
          "hertha",
          "hertha bsc",
          "bsc"
        ],
        "weight": 28
      },
      {
        "label": "Espanyol",
        "aliases": [
          "espanyol"
        ],
        "weight": 26
      },
      {
        "label": "Getafe",
        "aliases": [
          "getafe"
        ],
        "weight": 32
      },
      {
        "label": "Cardiff City",
        "aliases": [
          "cardiff",
          "cardiff city",
          "city"
        ],
        "weight": 30
      },
      {
        "label": "Gillingham",
        "aliases": [
          "gillingham"
        ],
        "weight": 36
      },
      {
        "label": "Rangers",
        "aliases": [
          "rangers"
        ],
        "weight": 15
      },
      {
        "label": "Marseille",
        "aliases": [
          "om",
          "marseille"
        ],
        "weight": 19
      },
      {
        "label": "Hoffenheim",
        "aliases": [
          "hoffenheim"
        ],
        "weight": 34
      },
      {
        "label": "Brighton",
        "aliases": [
          "brighton and hove",
          "brighton"
        ],
        "weight": 22
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich",
          "ipswich town",
          "town"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "yellow-kit-club",
    "prompt": "Name a club that traditionally wears a primarily yellow home kit.",
    "answers": [
      {
        "label": "Villarreal",
        "aliases": [
          "villarreal"
        ],
        "weight": 10
      },
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb",
          "borussia dortmund"
        ],
        "weight": 8
      },
      {
        "label": "Nantes",
        "aliases": [
          "nantes"
        ],
        "weight": 18
      },
      {
        "label": "Cadiz",
        "aliases": [
          "cádiz",
          "cadiz"
        ],
        "weight": 24
      },
      {
        "label": "AEK Athens",
        "aliases": [
          "aek",
          "aek athens",
          "athens"
        ],
        "weight": 22
      },
      {
        "label": "Barcelona SC",
        "aliases": [
          "barcelona ecuador",
          "barcelona sc"
        ],
        "weight": 32
      },
      {
        "label": "Alcorcon",
        "aliases": [
          "alcorcón",
          "alcorcon"
        ],
        "weight": 36
      },
      {
        "label": "Union Berlin",
        "aliases": [
          "union",
          "union berlin",
          "berlin"
        ],
        "weight": 20
      },
      {
        "label": "Sochaux",
        "aliases": [
          "sochaux"
        ],
        "weight": 28
      },
      {
        "label": "Ankaragucu",
        "aliases": [
          "ankaragucu"
        ],
        "weight": 34
      },
      {
        "label": "Oxford United",
        "aliases": [
          "oxford",
          "oxford united",
          "united"
        ],
        "weight": 26
      },
      {
        "label": "Mansfield Town",
        "aliases": [
          "mansfield",
          "mansfield town",
          "town"
        ],
        "weight": 30
      },
      {
        "label": "Livingston",
        "aliases": [
          "livingston"
        ],
        "weight": 33
      },
      {
        "label": "Westerlo",
        "aliases": [
          "westerlo"
        ],
        "weight": 35
      },
      {
        "label": "Bodo/Glimt",
        "aliases": [
          "glimt",
          "bodo/glimt"
        ],
        "weight": 16
      },
      {
        "label": "Frosinone",
        "aliases": [
          "frosinone"
        ],
        "weight": 29
      },
      {
        "label": "Hellas Verona",
        "aliases": [
          "verona",
          "hellas verona"
        ],
        "weight": 27
      },
      {
        "label": "Modena",
        "aliases": [
          "modena"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "famous-stadium",
    "prompt": "Name a famous football stadium.",
    "answers": [
      {
        "label": "Wembley",
        "aliases": [
          "wembley stadium",
          "wembley"
        ],
        "weight": 8
      },
      {
        "label": "Camp Nou",
        "aliases": [
          "spotify camp nou",
          "camp nou",
          "nou"
        ],
        "weight": 10
      },
      {
        "label": "Santiago Bernabeu",
        "aliases": [
          "bernabeu",
          "santiago bernabeu"
        ],
        "weight": 12
      },
      {
        "label": "Old Trafford",
        "aliases": [
          "old trafford",
          "trafford"
        ],
        "weight": 14
      },
      {
        "label": "Anfield",
        "aliases": [
          "anfield"
        ],
        "weight": 13
      },
      {
        "label": "San Siro",
        "aliases": [
          "giuseppe meazza",
          "san siro",
          "siro"
        ],
        "weight": 16
      },
      {
        "label": "Allianz Arena",
        "aliases": [
          "allianz arena",
          "arena"
        ],
        "weight": 18
      },
      {
        "label": "Signal Iduna Park",
        "aliases": [
          "westfalenstadion",
          "signal iduna park",
          "park"
        ],
        "weight": 20
      },
      {
        "label": "Maracana",
        "aliases": [
          "maracanã",
          "maracana"
        ],
        "weight": 15
      },
      {
        "label": "Azteca",
        "aliases": [
          "estadio azteca",
          "azteca"
        ],
        "weight": 22
      },
      {
        "label": "La Bombonera",
        "aliases": [
          "bombonera",
          "la bombonera"
        ],
        "weight": 24
      },
      {
        "label": "Celtic Park",
        "aliases": [
          "parkhead",
          "celtic park",
          "park"
        ],
        "weight": 26
      },
      {
        "label": "Ibrox",
        "aliases": [
          "ibrox"
        ],
        "weight": 28
      },
      {
        "label": "Emirates Stadium",
        "aliases": [
          "emirates",
          "emirates stadium",
          "stadium"
        ],
        "weight": 19
      },
      {
        "label": "Etihad Stadium",
        "aliases": [
          "etihad",
          "etihad stadium",
          "stadium"
        ],
        "weight": 21
      },
      {
        "label": "Stamford Bridge",
        "aliases": [
          "stamford bridge",
          "bridge"
        ],
        "weight": 23
      },
      {
        "label": "Parc des Princes",
        "aliases": [
          "parc des princes",
          "princes"
        ],
        "weight": 25
      },
      {
        "label": "Tottenham Hotspur Stadium",
        "aliases": [
          "tottenham stadium",
          "tottenham hotspur stadium",
          "stadium"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "100k-stadium",
    "prompt": "Name a football stadium that has held 80,000 or more spectators.",
    "answers": [
      {
        "label": "Camp Nou",
        "aliases": [
          "camp nou",
          "nou"
        ],
        "weight": 10
      },
      {
        "label": "Wembley",
        "aliases": [
          "wembley"
        ],
        "weight": 12
      },
      {
        "label": "Santiago Bernabeu",
        "aliases": [
          "bernabeu",
          "santiago bernabeu"
        ],
        "weight": 14
      },
      {
        "label": "Maracana",
        "aliases": [
          "maracanã",
          "maracana"
        ],
        "weight": 11
      },
      {
        "label": "Azteca",
        "aliases": [
          "estadio azteca",
          "azteca"
        ],
        "weight": 13
      },
      {
        "label": "Melbourne Cricket Ground",
        "aliases": [
          "mcg",
          "melbourne cricket ground",
          "ground"
        ],
        "weight": 22
      },
      {
        "label": "Bukit Jalil",
        "aliases": [
          "bukit jalil",
          "jalil"
        ],
        "weight": 30
      },
      {
        "label": "Salt Lake Stadium",
        "aliases": [
          "yuba bharati",
          "salt lake stadium",
          "stadium"
        ],
        "weight": 32
      },
      {
        "label": "Rungrado 1st of May",
        "aliases": [
          "rungrado",
          "rungrado 1st of may",
          "may"
        ],
        "weight": 28
      },
      {
        "label": "Michigan Stadium",
        "aliases": [
          "the big house",
          "michigan stadium",
          "stadium"
        ],
        "weight": 34
      },
      {
        "label": "Beaver Stadium",
        "aliases": [
          "beaver stadium",
          "stadium"
        ],
        "weight": 36
      },
      {
        "label": "MetLife Stadium",
        "aliases": [
          "metlife",
          "metlife stadium",
          "stadium"
        ],
        "weight": 26
      },
      {
        "label": "AT&T Stadium",
        "aliases": [
          "att stadium",
          "jerry world",
          "at&t stadium",
          "stadium"
        ],
        "weight": 27
      },
      {
        "label": "Croke Park",
        "aliases": [
          "croke park",
          "park"
        ],
        "weight": 24
      },
      {
        "label": "San Siro",
        "aliases": [
          "giuseppe meazza",
          "san siro",
          "siro"
        ],
        "weight": 18
      },
      {
        "label": "Signal Iduna Park",
        "aliases": [
          "westfalenstadion",
          "signal iduna park",
          "park"
        ],
        "weight": 20
      },
      {
        "label": "Allianz Arena",
        "aliases": [
          "allianz arena",
          "arena"
        ],
        "weight": 21
      },
      {
        "label": "Old Trafford",
        "aliases": [
          "old trafford",
          "trafford"
        ],
        "weight": 19
      }
    ]
  },
  {
    "id": "played-for-united-and-city",
    "prompt": "Name a player who has played for both Manchester United and Manchester City.",
    "answers": [
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 10
      },
      {
        "label": "Denis Law",
        "aliases": [
          "law",
          "denis law"
        ],
        "weight": 16
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel",
          "peter schmeichel"
        ],
        "weight": 14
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
        "label": "Owen Hargreaves",
        "aliases": [
          "hargreaves",
          "owen hargreaves"
        ],
        "weight": 24
      },
      {
        "label": "Wilfried Zaha",
        "aliases": [
          "zaha",
          "wilfried zaha"
        ],
        "weight": 22
      },
      {
        "label": "Sammy McIlroy",
        "aliases": [
          "mcilroy",
          "sammy mcilroy"
        ],
        "weight": 28
      },
      {
        "label": "Brian Kidd",
        "aliases": [
          "kidd",
          "brian kidd"
        ],
        "weight": 26
      },
      {
        "label": "Andrei Kanchelskis",
        "aliases": [
          "kanchelskis",
          "andrei kanchelskis"
        ],
        "weight": 30
      },
      {
        "label": "Terry Cooke",
        "aliases": [
          "cooke",
          "terry cooke"
        ],
        "weight": 34
      },
      {
        "label": "Uwe Rosler",
        "aliases": [
          "rosler",
          "uwe rosler"
        ],
        "weight": 32
      },
      {
        "label": "Shaun Goater",
        "aliases": [
          "goater",
          "shaun goater"
        ],
        "weight": 29
      },
      {
        "label": "Niall Quinn",
        "aliases": [
          "quinn",
          "niall quinn"
        ],
        "weight": 27
      },
      {
        "label": "Michael Brown",
        "aliases": [
          "brown",
          "michael brown"
        ],
        "weight": 33
      },
      {
        "label": "Trevor Morley",
        "aliases": [
          "morley",
          "trevor morley"
        ],
        "weight": 35
      },
      {
        "label": "Mark Robins",
        "aliases": [
          "robins",
          "mark robins"
        ],
        "weight": 31
      },
      {
        "label": "David White",
        "aliases": [
          "white",
          "david white"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "played-for-liverpool-and-everton",
    "prompt": "Name a player who has played for both Liverpool and Everton.",
    "answers": [
      {
        "label": "Steve McManaman",
        "aliases": [
          "mcmanaman",
          "steve mcmanaman"
        ],
        "weight": 16
      },
      {
        "label": "Peter Beardsley",
        "aliases": [
          "beardsley",
          "peter beardsley"
        ],
        "weight": 14
      },
      {
        "label": "Nick Barmby",
        "aliases": [
          "barmby",
          "nick barmby"
        ],
        "weight": 18
      },
      {
        "label": "Abel Xavier",
        "aliases": [
          "xavier",
          "abel xavier"
        ],
        "weight": 26
      },
      {
        "label": "Dave Hickson",
        "aliases": [
          "hickson",
          "dave hickson"
        ],
        "weight": 28
      },
      {
        "label": "Johnny Morrissey",
        "aliases": [
          "morrissey",
          "johnny morrissey"
        ],
        "weight": 30
      },
      {
        "label": "Kevin Sheedy",
        "aliases": [
          "sheedy",
          "kevin sheedy"
        ],
        "weight": 24
      },
      {
        "label": "David Johnson",
        "aliases": [
          "johnson",
          "david johnson"
        ],
        "weight": 22
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 12
      },
      {
        "label": "Joe Royle",
        "aliases": [
          "royle",
          "joe royle"
        ],
        "weight": 32
      },
      {
        "label": "Gary Ablett",
        "aliases": [
          "ablett",
          "gary ablett"
        ],
        "weight": 20
      },
      {
        "label": "Don Hutchison",
        "aliases": [
          "hutchison",
          "don hutchison"
        ],
        "weight": 25
      },
      {
        "label": "Conor Coady",
        "aliases": [
          "coady",
          "conor coady"
        ],
        "weight": 23
      },
      {
        "label": "Sander Westerveld",
        "aliases": [
          "westerveld",
          "sander westerveld"
        ],
        "weight": 29
      },
      {
        "label": "Neal Eardley",
        "aliases": [
          "eardley",
          "neal eardley"
        ],
        "weight": 36
      },
      {
        "label": "Danny Cadamarteri",
        "aliases": [
          "cadamarteri",
          "danny cadamarteri"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "played-for-arsenal-and-tottenham",
    "prompt": "Name a player who has played for both Arsenal and Tottenham.",
    "answers": [
      {
        "label": "Sol Campbell",
        "aliases": [
          "campbell",
          "sol campbell"
        ],
        "weight": 10
      },
      {
        "label": "William Gallas",
        "aliases": [
          "gallas",
          "william gallas"
        ],
        "weight": 16
      },
      {
        "label": "Emmanuel Adebayor",
        "aliases": [
          "adebayor",
          "emmanuel adebayor"
        ],
        "weight": 14
      },
      {
        "label": "David Bentley",
        "aliases": [
          "bentley",
          "david bentley"
        ],
        "weight": 24
      },
      {
        "label": "Jerome Thomas",
        "aliases": [
          "thomas",
          "jerome thomas"
        ],
        "weight": 30
      },
      {
        "label": "Rohan Ricketts",
        "aliases": [
          "ricketts",
          "rohan ricketts"
        ],
        "weight": 34
      },
      {
        "label": "Pat Jennings",
        "aliases": [
          "jennings",
          "pat jennings"
        ],
        "weight": 18
      },
      {
        "label": "Laurie Brown",
        "aliases": [
          "brown",
          "laurie brown"
        ],
        "weight": 32
      },
      {
        "label": "Jimmy Brain",
        "aliases": [
          "brain",
          "jimmy brain"
        ],
        "weight": 36
      },
      {
        "label": "Vic Buckingham",
        "aliases": [
          "buckingham",
          "vic buckingham"
        ],
        "weight": 38
      },
      {
        "label": "Willie Young",
        "aliases": [
          "young",
          "willie young"
        ],
        "weight": 28
      },
      {
        "label": "Steve Carr",
        "aliases": [
          "carr",
          "steve carr"
        ],
        "weight": 29
      },
      {
        "label": "Ray Kennedy",
        "aliases": [
          "kennedy",
          "ray kennedy"
        ],
        "weight": 26
      },
      {
        "label": "George Robb",
        "aliases": [
          "robb",
          "george robb"
        ],
        "weight": 35
      },
      {
        "label": "Freddie Kanoute",
        "aliases": [
          "kanoute",
          "freddie kanoute"
        ],
        "weight": 22
      },
      {
        "label": "Clive Allen",
        "aliases": [
          "allen",
          "clive allen"
        ],
        "weight": 27
      },
      {
        "label": "Nayim",
        "aliases": [
          "nayim"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "fifa-best-winner",
    "prompt": "Name a winner of the FIFA Best Men's Player / FIFA World Player award.",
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
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zinedine zidane"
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
        "weight": 12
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
        "weight": 18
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
        "weight": 15
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 13
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 17
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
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
        "label": "Romario",
        "aliases": [
          "romario"
        ],
        "weight": 26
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
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus"
        ],
        "weight": 30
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
        "label": "Roberto Baggio",
        "aliases": [
          "baggio",
          "roberto baggio"
        ],
        "weight": 27
      },
      {
        "label": "Hristo Stoichkov",
        "aliases": [
          "stoichkov",
          "hristo stoichkov"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "uefa-player-year",
    "prompt": "Name a winner of the UEFA Men's Player of the Year / Club Footballer award.",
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
        "label": "Franck Ribery",
        "aliases": [
          "ribery",
          "franck ribery"
        ],
        "weight": 18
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
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 16
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 12
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
        ],
        "weight": 15
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb",
          "kevin de bruyne",
          "bruyne"
        ],
        "weight": 17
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
        "label": "Rodri",
        "aliases": [
          "rodri"
        ],
        "weight": 13
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta",
          "andres iniesta"
        ],
        "weight": 20
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi"
        ],
        "weight": 22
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
        "label": "Kaka",
        "aliases": [
          "kaká",
          "kaka"
        ],
        "weight": 19
      },
      {
        "label": "Paolo Maldini",
        "aliases": [
          "maldini",
          "paolo maldini"
        ],
        "weight": 28
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zinedine zidane"
        ],
        "weight": 21
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 24
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon",
          "gianluigi buffon"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "golden-boy-winner",
    "prompt": "Name a winner of the Golden Boy award.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi",
          "lionel messi"
        ],
        "weight": 10
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 16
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
        "label": "Anderson",
        "aliases": [
          "anderson"
        ],
        "weight": 32
      },
      {
        "label": "Alexandre Pato",
        "aliases": [
          "pato",
          "alexandre pato"
        ],
        "weight": 24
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
        "label": "Isco",
        "aliases": [
          "isco"
        ],
        "weight": 22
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
        "label": "Raheem Sterling",
        "aliases": [
          "sterling",
          "raheem sterling"
        ],
        "weight": 18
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
        "label": "Renato Sanches",
        "aliases": [
          "sanches",
          "renato sanches"
        ],
        "weight": 28
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 8
      },
      {
        "label": "Matthijs de Ligt",
        "aliases": [
          "de ligt",
          "matthijs de ligt",
          "ligt"
        ],
        "weight": 19
      },
      {
        "label": "Joao Felix",
        "aliases": [
          "felix",
          "joao felix"
        ],
        "weight": 23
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
        "label": "Pedri",
        "aliases": [
          "pedri"
        ],
        "weight": 15
      },
      {
        "label": "Gavi",
        "aliases": [
          "gavi"
        ],
        "weight": 21
      },
      {
        "label": "Jude Bellingham",
        "aliases": [
          "bellingham",
          "jude bellingham"
        ],
        "weight": 13
      },
      {
        "label": "Yamal",
        "aliases": [
          "lamine yamal",
          "yamal"
        ],
        "weight": 17
      }
    ]
  },
  {
    "id": "ucl-semifinalist-2010s",
    "prompt": "Name a club that reached a Champions League semi-final in the 2010s.",
    "answers": [
      {
        "label": "Inter Milan",
        "aliases": [
          "inter",
          "inter milan",
          "milan"
        ],
        "weight": 20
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
        "weight": 8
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
        "label": "Schalke 04",
        "aliases": [
          "schalke",
          "schalke 04"
        ],
        "weight": 28
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 14
      },
      {
        "label": "Real Madrid",
        "aliases": [
          "madrid",
          "real madrid"
        ],
        "weight": 9
      },
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb",
          "borussia dortmund"
        ],
        "weight": 16
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atletico madrid",
          "madrid"
        ],
        "weight": 12
      },
      {
        "label": "Juventus",
        "aliases": [
          "juve",
          "juventus"
        ],
        "weight": 15
      },
      {
        "label": "Monaco",
        "aliases": [
          "as monaco",
          "monaco"
        ],
        "weight": 24
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 13
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 19
      },
      {
        "label": "Lyon",
        "aliases": [
          "ol",
          "lyon"
        ],
        "weight": 30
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
        "label": "Ajax",
        "aliases": [
          "ajax"
        ],
        "weight": 22
      },
      {
        "label": "Roma",
        "aliases": [
          "roma"
        ],
        "weight": 26
      },
      {
        "label": "Porto",
        "aliases": [
          "porto"
        ],
        "weight": 27
      },
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 25
      },
      {
        "label": "Milan",
        "aliases": [
          "ac milan",
          "milan"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "europa-finalist-2010s",
    "prompt": "Name a club that reached a Europa League final in the 2010s.",
    "answers": [
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atletico madrid",
          "madrid"
        ],
        "weight": 10
      },
      {
        "label": "Fulham",
        "aliases": [
          "fulham"
        ],
        "weight": 24
      },
      {
        "label": "Porto",
        "aliases": [
          "porto"
        ],
        "weight": 14
      },
      {
        "label": "Braga",
        "aliases": [
          "braga"
        ],
        "weight": 28
      },
      {
        "label": "Athletic Club",
        "aliases": [
          "athletic bilbao",
          "bilbao",
          "athletic club",
          "club"
        ],
        "weight": 20
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 12
      },
      {
        "label": "Benfica",
        "aliases": [
          "benfica"
        ],
        "weight": 16
      },
      {
        "label": "Sevilla",
        "aliases": [
          "sevilla"
        ],
        "weight": 8
      },
      {
        "label": "Dnipro",
        "aliases": [
          "dnipro"
        ],
        "weight": 32
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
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
        "label": "Ajax",
        "aliases": [
          "ajax"
        ],
        "weight": 19
      },
      {
        "label": "Marseille",
        "aliases": [
          "om",
          "marseille"
        ],
        "weight": 26
      },
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 22
      },
      {
        "label": "Villarreal",
        "aliases": [
          "villarreal"
        ],
        "weight": 17
      },
      {
        "label": "Shakhtar Donetsk",
        "aliases": [
          "shakhtar",
          "shakhtar donetsk",
          "donetsk"
        ],
        "weight": 29
      },
      {
        "label": "Zenit",
        "aliases": [
          "zenit"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "asian-cup-finalist",
    "prompt": "Name a nation that has reached an AFC Asian Cup final.",
    "answers": [
      {
        "label": "Japan",
        "aliases": [
          "japan"
        ],
        "weight": 8
      },
      {
        "label": "Saudi Arabia",
        "aliases": [
          "ksa",
          "saudi arabia",
          "arabia"
        ],
        "weight": 12
      },
      {
        "label": "Iran",
        "aliases": [
          "iran"
        ],
        "weight": 14
      },
      {
        "label": "South Korea",
        "aliases": [
          "korea",
          "south korea"
        ],
        "weight": 10
      },
      {
        "label": "Australia",
        "aliases": [
          "australia"
        ],
        "weight": 16
      },
      {
        "label": "Qatar",
        "aliases": [
          "qatar"
        ],
        "weight": 18
      },
      {
        "label": "Iraq",
        "aliases": [
          "iraq"
        ],
        "weight": 20
      },
      {
        "label": "Kuwait",
        "aliases": [
          "kuwait"
        ],
        "weight": 24
      },
      {
        "label": "China",
        "aliases": [
          "china"
        ],
        "weight": 22
      },
      {
        "label": "United Arab Emirates",
        "aliases": [
          "uae",
          "united arab emirates",
          "emirates"
        ],
        "weight": 26
      },
      {
        "label": "Jordan",
        "aliases": [
          "jordan"
        ],
        "weight": 28
      },
      {
        "label": "Syria",
        "aliases": [
          "syria"
        ],
        "weight": 32
      },
      {
        "label": "Thailand",
        "aliases": [
          "thailand"
        ],
        "weight": 30
      },
      {
        "label": "Uzbekistan",
        "aliases": [
          "uzbekistan"
        ],
        "weight": 29
      },
      {
        "label": "Bahrain",
        "aliases": [
          "bahrain"
        ],
        "weight": 33
      },
      {
        "label": "Israel",
        "aliases": [
          "israel"
        ],
        "weight": 34
      },
      {
        "label": "India",
        "aliases": [
          "india"
        ],
        "weight": 36
      },
      {
        "label": "Vietnam",
        "aliases": [
          "vietnam"
        ],
        "weight": 35
      }
    ]
  },
  {
    "id": "gold-cup-finalist",
    "prompt": "Name a nation that has reached a CONCACAF Gold Cup final.",
    "answers": [
      {
        "label": "Mexico",
        "aliases": [
          "mexico"
        ],
        "weight": 8
      },
      {
        "label": "United States",
        "aliases": [
          "usa",
          "us",
          "united states",
          "states"
        ],
        "weight": 10
      },
      {
        "label": "Canada",
        "aliases": [
          "canada"
        ],
        "weight": 16
      },
      {
        "label": "Brazil",
        "aliases": [
          "brazil"
        ],
        "weight": 24
      },
      {
        "label": "Panama",
        "aliases": [
          "panama"
        ],
        "weight": 18
      },
      {
        "label": "Jamaica",
        "aliases": [
          "jamaica"
        ],
        "weight": 20
      },
      {
        "label": "Honduras",
        "aliases": [
          "honduras"
        ],
        "weight": 22
      },
      {
        "label": "Costa Rica",
        "aliases": [
          "costa rica",
          "rica"
        ],
        "weight": 19
      },
      {
        "label": "Colombia",
        "aliases": [
          "colombia"
        ],
        "weight": 28
      },
      {
        "label": "Guatemala",
        "aliases": [
          "guatemala"
        ],
        "weight": 30
      },
      {
        "label": "Haiti",
        "aliases": [
          "haiti"
        ],
        "weight": 32
      },
      {
        "label": "Trinidad and Tobago",
        "aliases": [
          "trinidad",
          "trinidad and tobago",
          "tobago"
        ],
        "weight": 34
      },
      {
        "label": "El Salvador",
        "aliases": [
          "el salvador",
          "salvador"
        ],
        "weight": 33
      },
      {
        "label": "Cuba",
        "aliases": [
          "cuba"
        ],
        "weight": 35
      },
      {
        "label": "Martinique",
        "aliases": [
          "martinique"
        ],
        "weight": 36
      },
      {
        "label": "Qatar",
        "aliases": [
          "qatar"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "nations-league-finalist",
    "prompt": "Name a nation that has reached a UEFA Nations League final.",
    "answers": [
      {
        "label": "Portugal",
        "aliases": [
          "portugal"
        ],
        "weight": 10
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland",
          "netherlands"
        ],
        "weight": 12
      },
      {
        "label": "France",
        "aliases": [
          "france"
        ],
        "weight": 14
      },
      {
        "label": "Spain",
        "aliases": [
          "spain"
        ],
        "weight": 8
      },
      {
        "label": "Italy",
        "aliases": [
          "italy"
        ],
        "weight": 16
      },
      {
        "label": "Belgium",
        "aliases": [
          "belgium"
        ],
        "weight": 20
      },
      {
        "label": "Croatia",
        "aliases": [
          "croatia"
        ],
        "weight": 18
      },
      {
        "label": "Denmark",
        "aliases": [
          "denmark"
        ],
        "weight": 22
      },
      {
        "label": "Switzerland",
        "aliases": [
          "switzerland"
        ],
        "weight": 24
      },
      {
        "label": "England",
        "aliases": [
          "england"
        ],
        "weight": 15
      },
      {
        "label": "Germany",
        "aliases": [
          "germany"
        ],
        "weight": 19
      },
      {
        "label": "Poland",
        "aliases": [
          "poland"
        ],
        "weight": 28
      },
      {
        "label": "Wales",
        "aliases": [
          "wales"
        ],
        "weight": 26
      },
      {
        "label": "Austria",
        "aliases": [
          "austria"
        ],
        "weight": 27
      },
      {
        "label": "Czech Republic",
        "aliases": [
          "czechia",
          "czech republic",
          "republic"
        ],
        "weight": 30
      },
      {
        "label": "Hungary",
        "aliases": [
          "hungary"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "pl-gk-300-apps",
    "prompt": "Name a goalkeeper with 300 or more Premier League appearances.",
    "answers": [
      {
        "label": "David James",
        "aliases": [
          "james",
          "david james"
        ],
        "weight": 14
      },
      {
        "label": "Brad Friedel",
        "aliases": [
          "friedel",
          "brad friedel"
        ],
        "weight": 18
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech"
        ],
        "weight": 10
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
        "label": "Tim Howard",
        "aliases": [
          "howard",
          "tim howard"
        ],
        "weight": 20
      },
      {
        "label": "Mark Schwarzer",
        "aliases": [
          "schwarzer",
          "mark schwarzer"
        ],
        "weight": 15
      },
      {
        "label": "Joe Hart",
        "aliases": [
          "hart",
          "joe hart"
        ],
        "weight": 19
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
        "label": "Nigel Martyn",
        "aliases": [
          "martyn",
          "nigel martyn"
        ],
        "weight": 26
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "reina",
          "pepe reina"
        ],
        "weight": 21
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
        "label": "Jussi Jaaskelainen",
        "aliases": [
          "jaaskelainen",
          "jussi jaaskelainen"
        ],
        "weight": 24
      },
      {
        "label": "Thomas Sorensen",
        "aliases": [
          "sorensen",
          "thomas sorensen"
        ],
        "weight": 28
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
        "label": "Hugo Lloris",
        "aliases": [
          "lloris",
          "hugo lloris"
        ],
        "weight": 13
      },
      {
        "label": "Ben Foster",
        "aliases": [
          "foster",
          "ben foster"
        ],
        "weight": 25
      },
      {
        "label": "Asmir Begovic",
        "aliases": [
          "begovic",
          "asmir begovic"
        ],
        "weight": 29
      },
      {
        "label": "Kasper Schmeichel",
        "aliases": [
          "schmeichel",
          "kasper schmeichel"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "laliga-gk-legend",
    "prompt": "Name a goalkeeper with a long career as a starter in La Liga.",
    "answers": [
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas",
          "iker casillas"
        ],
        "weight": 8
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "valdes",
          "victor valdes"
        ],
        "weight": 12
      },
      {
        "label": "Santiago Canizares",
        "aliases": [
          "canizares",
          "santiago canizares"
        ],
        "weight": 18
      },
      {
        "label": "Andoni Zubizarreta",
        "aliases": [
          "zubizarreta",
          "andoni zubizarreta"
        ],
        "weight": 14
      },
      {
        "label": "Francisco Buyo",
        "aliases": [
          "buyo",
          "francisco buyo"
        ],
        "weight": 24
      },
      {
        "label": "Keylor Navas",
        "aliases": [
          "navas",
          "keylor navas"
        ],
        "weight": 16
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois",
          "thibaut courtois"
        ],
        "weight": 10
      },
      {
        "label": "Jan Oblak",
        "aliases": [
          "oblak",
          "jan oblak"
        ],
        "weight": 11
      },
      {
        "label": "Claudio Bravo",
        "aliases": [
          "bravo",
          "claudio bravo"
        ],
        "weight": 22
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "reina",
          "pepe reina"
        ],
        "weight": 20
      },
      {
        "label": "Gorka Iraizoz",
        "aliases": [
          "iraizoz",
          "gorka iraizoz"
        ],
        "weight": 30
      },
      {
        "label": "Diego Lopez",
        "aliases": [
          "lopez",
          "diego lopez"
        ],
        "weight": 26
      },
      {
        "label": "Miguel Angel Moya",
        "aliases": [
          "moya",
          "miguel angel moya"
        ],
        "weight": 32
      },
      {
        "label": "Roberto",
        "aliases": [
          "roberto"
        ],
        "weight": 34
      },
      {
        "label": "Sergio Asenjo",
        "aliases": [
          "asenjo",
          "sergio asenjo"
        ],
        "weight": 28
      },
      {
        "label": "Marc-Andre ter Stegen",
        "aliases": [
          "ter stegen",
          "marc-andre ter stegen",
          "stegen"
        ],
        "weight": 13
      },
      {
        "label": "Unai Simon",
        "aliases": [
          "simon",
          "unai simon"
        ],
        "weight": 19
      },
      {
        "label": "Alex Remiro",
        "aliases": [
          "remiro",
          "alex remiro"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "pl-club-nickname",
    "prompt": "Name a nickname of a current or former Premier League club.",
    "answers": [
      {
        "label": "The Gunners",
        "aliases": [
          "gunners",
          "the gunners"
        ],
        "weight": 10
      },
      {
        "label": "The Red Devils",
        "aliases": [
          "red devils",
          "the red devils",
          "devils"
        ],
        "weight": 12
      },
      {
        "label": "The Blues",
        "aliases": [
          "blues",
          "the blues"
        ],
        "weight": 16
      },
      {
        "label": "The Magpies",
        "aliases": [
          "magpies",
          "the magpies"
        ],
        "weight": 18
      },
      {
        "label": "The Toon",
        "aliases": [
          "toon",
          "the toon"
        ],
        "weight": 28
      },
      {
        "label": "The Hammers",
        "aliases": [
          "hammers",
          "the hammers"
        ],
        "weight": 20
      },
      {
        "label": "The Toffees",
        "aliases": [
          "toffees",
          "the toffees"
        ],
        "weight": 22
      },
      {
        "label": "The Foxes",
        "aliases": [
          "foxes",
          "the foxes"
        ],
        "weight": 24
      },
      {
        "label": "The Clarets",
        "aliases": [
          "clarets",
          "the clarets"
        ],
        "weight": 26
      },
      {
        "label": "The Cottagers",
        "aliases": [
          "cottagers",
          "the cottagers"
        ],
        "weight": 30
      },
      {
        "label": "The Bees",
        "aliases": [
          "bees",
          "the bees"
        ],
        "weight": 29
      },
      {
        "label": "The Seagulls",
        "aliases": [
          "seagulls",
          "the seagulls"
        ],
        "weight": 27
      },
      {
        "label": "The Cherries",
        "aliases": [
          "cherries",
          "the cherries"
        ],
        "weight": 31
      },
      {
        "label": "The Villans",
        "aliases": [
          "villans",
          "the villans"
        ],
        "weight": 19
      },
      {
        "label": "The Reds",
        "aliases": [
          "reds",
          "the reds"
        ],
        "weight": 14
      },
      {
        "label": "The Citizens",
        "aliases": [
          "citizens",
          "the citizens"
        ],
        "weight": 15
      },
      {
        "label": "Spurs",
        "aliases": [
          "spurs"
        ],
        "weight": 17
      },
      {
        "label": "The Potters",
        "aliases": [
          "potters",
          "the potters"
        ],
        "weight": 33
      },
      {
        "label": "The Baggies",
        "aliases": [
          "baggies",
          "the baggies"
        ],
        "weight": 32
      },
      {
        "label": "The Canaries",
        "aliases": [
          "canaries",
          "the canaries"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "seriea-club-nickname",
    "prompt": "Name a nickname of a Serie A club.",
    "answers": [
      {
        "label": "I Bianconeri",
        "aliases": [
          "bianconeri",
          "i bianconeri"
        ],
        "weight": 10
      },
      {
        "label": "I Nerazzurri",
        "aliases": [
          "nerazzurri",
          "i nerazzurri"
        ],
        "weight": 12
      },
      {
        "label": "I Rossoneri",
        "aliases": [
          "rossoneri",
          "i rossoneri"
        ],
        "weight": 14
      },
      {
        "label": "I Giallorossi",
        "aliases": [
          "giallorossi",
          "i giallorossi"
        ],
        "weight": 16
      },
      {
        "label": "I Biancocelesti",
        "aliases": [
          "biancocelesti",
          "i biancocelesti"
        ],
        "weight": 18
      },
      {
        "label": "I Partenopei",
        "aliases": [
          "partenopei",
          "i partenopei"
        ],
        "weight": 20
      },
      {
        "label": "La Viola",
        "aliases": [
          "viola",
          "la viola"
        ],
        "weight": 22
      },
      {
        "label": "I Granata",
        "aliases": [
          "granata",
          "i granata"
        ],
        "weight": 26
      },
      {
        "label": "I Blucerchiati",
        "aliases": [
          "blucerchiati",
          "i blucerchiati"
        ],
        "weight": 24
      },
      {
        "label": "La Dea",
        "aliases": [
          "dea",
          "la dea"
        ],
        "weight": 28
      },
      {
        "label": "I Ducali",
        "aliases": [
          "ducali",
          "i ducali"
        ],
        "weight": 32
      },
      {
        "label": "I Liguri",
        "aliases": [
          "i liguri",
          "liguri"
        ],
        "weight": 36
      },
      {
        "label": "I Felsinei",
        "aliases": [
          "i felsinei",
          "felsinei"
        ],
        "weight": 38
      },
      {
        "label": "I Scaligeri",
        "aliases": [
          "scaligeri",
          "i scaligeri"
        ],
        "weight": 34
      },
      {
        "label": "I Gigati",
        "aliases": [
          "i gigati",
          "gigati"
        ],
        "weight": 40
      },
      {
        "label": "I Diavoli",
        "aliases": [
          "diavolo",
          "i diavoli",
          "diavoli"
        ],
        "weight": 30
      },
      {
        "label": "I Interisti",
        "aliases": [
          "i interisti",
          "interisti"
        ],
        "weight": 33
      },
      {
        "label": "I Romanisti",
        "aliases": [
          "i romanisti",
          "romanisti"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "bundesliga-club-nickname",
    "prompt": "Name a nickname of a Bundesliga club.",
    "answers": [
      {
        "label": "Die Roten",
        "aliases": [
          "roten",
          "die roten"
        ],
        "weight": 14
      },
      {
        "label": "Die Schwarzgelben",
        "aliases": [
          "schwarzgelben",
          "die schwarzgelben"
        ],
        "weight": 12
      },
      {
        "label": "Die Werkself",
        "aliases": [
          "werkself",
          "die werkself"
        ],
        "weight": 16
      },
      {
        "label": "Die Knappen",
        "aliases": [
          "knappen",
          "die knappen"
        ],
        "weight": 20
      },
      {
        "label": "Die Fohlen",
        "aliases": [
          "fohlen",
          "die fohlen"
        ],
        "weight": 18
      },
      {
        "label": "Die Adler",
        "aliases": [
          "adler",
          "die adler"
        ],
        "weight": 24
      },
      {
        "label": "Die Wölfe",
        "aliases": [
          "wolfe",
          "wölfe",
          "die wölfe"
        ],
        "weight": 22
      },
      {
        "label": "Die Rothosen",
        "aliases": [
          "rothosen",
          "die rothosen"
        ],
        "weight": 28
      },
      {
        "label": "Die Bremer",
        "aliases": [
          "die bremer",
          "bremer"
        ],
        "weight": 30
      },
      {
        "label": "Die Schwaben",
        "aliases": [
          "die schwaben",
          "schwaben"
        ],
        "weight": 32
      },
      {
        "label": "Die Geißböcke",
        "aliases": [
          "geissboecke",
          "die geißböcke",
          "geißböcke"
        ],
        "weight": 26
      },
      {
        "label": "Die Bullen",
        "aliases": [
          "bullen",
          "die bullen"
        ],
        "weight": 19
      },
      {
        "label": "Die Berliner",
        "aliases": [
          "die berliner",
          "berliner"
        ],
        "weight": 34
      },
      {
        "label": "Die Hoffenheimer",
        "aliases": [
          "die hoffenheimer",
          "hoffenheimer"
        ],
        "weight": 36
      },
      {
        "label": "Die Freiburger",
        "aliases": [
          "die freiburger",
          "freiburger"
        ],
        "weight": 35
      },
      {
        "label": "Die Augsburger",
        "aliases": [
          "die augsburger",
          "augsburger"
        ],
        "weight": 37
      },
      {
        "label": "Die Mainzer",
        "aliases": [
          "die mainzer",
          "mainzer"
        ],
        "weight": 33
      },
      {
        "label": "Die Darmstadt",
        "aliases": [
          "die darmstadt",
          "darmstadt"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "ligue1-club-nickname",
    "prompt": "Name a nickname of a Ligue 1 club.",
    "answers": [
      {
        "label": "Les Parisiens",
        "aliases": [
          "parisiens",
          "les parisiens"
        ],
        "weight": 12
      },
      {
        "label": "Les Gones",
        "aliases": [
          "gones",
          "les gones"
        ],
        "weight": 16
      },
      {
        "label": "Les Olympiens",
        "aliases": [
          "olympiens",
          "les olympiens"
        ],
        "weight": 14
      },
      {
        "label": "Les Rouge et Bleu",
        "aliases": [
          "les rouge et bleu",
          "bleu"
        ],
        "weight": 28
      },
      {
        "label": "Les Canaris",
        "aliases": [
          "canaris",
          "les canaris"
        ],
        "weight": 22
      },
      {
        "label": "Les Verts",
        "aliases": [
          "verts",
          "les verts"
        ],
        "weight": 18
      },
      {
        "label": "Les Dogues",
        "aliases": [
          "dogues",
          "les dogues"
        ],
        "weight": 20
      },
      {
        "label": "Les Sang et Or",
        "aliases": [
          "sang et or",
          "les sang et or"
        ],
        "weight": 24
      },
      {
        "label": "Les Aiglons",
        "aliases": [
          "aiglons",
          "les aiglons"
        ],
        "weight": 19
      },
      {
        "label": "Les Girondins",
        "aliases": [
          "girondins",
          "les girondins"
        ],
        "weight": 26
      },
      {
        "label": "Les Breton",
        "aliases": [
          "les breton",
          "breton"
        ],
        "weight": 34
      },
      {
        "label": "Les Alsacien",
        "aliases": [
          "les alsacien",
          "alsacien"
        ],
        "weight": 36
      },
      {
        "label": "Les Clermontois",
        "aliases": [
          "les clermontois",
          "clermontois"
        ],
        "weight": 38
      },
      {
        "label": "Les Montpelliérains",
        "aliases": [
          "les montpelliérains",
          "montpelliérains"
        ],
        "weight": 32
      },
      {
        "label": "Les Niçois",
        "aliases": [
          "nicois",
          "les niçois",
          "niçois"
        ],
        "weight": 30
      },
      {
        "label": "Les Auxerrois",
        "aliases": [
          "les auxerrois",
          "auxerrois"
        ],
        "weight": 33
      },
      {
        "label": "Les Lorientais",
        "aliases": [
          "les lorientais",
          "lorientais"
        ],
        "weight": 35
      },
      {
        "label": "Les Brestois",
        "aliases": [
          "les brestois",
          "brestois"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "pl-left-backs",
    "prompt": "Name a notable Premier League left-back.",
    "answers": [
      {
        "label": "Ashley Cole",
        "aliases": [
          "ash cole",
          "ashley cole",
          "cole"
        ],
        "weight": 10
      },
      {
        "label": "Andrew Robertson",
        "aliases": [
          "robertson",
          "andrew robertson"
        ],
        "weight": 12
      },
      {
        "label": "Patrice Evra",
        "aliases": [
          "evra",
          "patrice evra"
        ],
        "weight": 16
      },
      {
        "label": "Leighton Baines",
        "aliases": [
          "baines",
          "leighton baines"
        ],
        "weight": 18
      },
      {
        "label": "Denis Irwin",
        "aliases": [
          "irwin",
          "denis irwin"
        ],
        "weight": 22
      },
      {
        "label": "Graeme Le Saux",
        "aliases": [
          "le saux",
          "graeme le saux",
          "saux"
        ],
        "weight": 26
      },
      {
        "label": "Wayne Bridge",
        "aliases": [
          "bridge",
          "wayne bridge"
        ],
        "weight": 28
      },
      {
        "label": "Gael Clichy",
        "aliases": [
          "clichy",
          "gael clichy"
        ],
        "weight": 24
      },
      {
        "label": "Kieran Tierney",
        "aliases": [
          "tierney",
          "kieran tierney"
        ],
        "weight": 27
      },
      {
        "label": "Luke Shaw",
        "aliases": [
          "shaw",
          "luke shaw"
        ],
        "weight": 20
      },
      {
        "label": "Oleksandr Zinchenko",
        "aliases": [
          "zinchenko",
          "oleksandr zinchenko"
        ],
        "weight": 23
      },
      {
        "label": "Jose Enrique",
        "aliases": [
          "enrique",
          "jose enrique"
        ],
        "weight": 30
      },
      {
        "label": "Stuart Pearce",
        "aliases": [
          "pearce",
          "stuart pearce"
        ],
        "weight": 21
      },
      {
        "label": "Nigel Winterburn",
        "aliases": [
          "winterburn",
          "nigel winterburn"
        ],
        "weight": 25
      },
      {
        "label": "Sylvinho",
        "aliases": [
          "sylvinho"
        ],
        "weight": 32
      },
      {
        "label": "Miguel",
        "aliases": [
          "miguel"
        ],
        "weight": 34
      },
      {
        "label": "Lucas Digne",
        "aliases": [
          "digne",
          "lucas digne"
        ],
        "weight": 19
      },
      {
        "label": "Ben Chilwell",
        "aliases": [
          "chilwell",
          "ben chilwell"
        ],
        "weight": 29
      },
      {
        "label": "Destiny Udogie",
        "aliases": [
          "udogie",
          "destiny udogie"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "pl-right-backs",
    "prompt": "Name a notable Premier League right-back.",
    "answers": [
      {
        "label": "Gary Neville",
        "aliases": [
          "neville",
          "gary neville"
        ],
        "weight": 10
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent",
          "taa",
          "trent alexander-arnold",
          "alexander-arnold"
        ],
        "weight": 8
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "walker",
          "kyle walker"
        ],
        "weight": 12
      },
      {
        "label": "Lee Dixon",
        "aliases": [
          "dixon",
          "lee dixon"
        ],
        "weight": 18
      },
      {
        "label": "Bacary Sagna",
        "aliases": [
          "sagna",
          "bacary sagna"
        ],
        "weight": 22
      },
      {
        "label": "Pablo Zabaleta",
        "aliases": [
          "zabaleta",
          "pablo zabaleta"
        ],
        "weight": 20
      },
      {
        "label": "Branislav Ivanovic",
        "aliases": [
          "ivanovic",
          "branislav ivanovic"
        ],
        "weight": 16
      },
      {
        "label": "Cesar Azpilicueta",
        "aliases": [
          "azpilicueta",
          "cesar azpilicueta"
        ],
        "weight": 14
      },
      {
        "label": "Reece James",
        "aliases": [
          "james",
          "reece james"
        ],
        "weight": 19
      },
      {
        "label": "Aaron Wan-Bissaka",
        "aliases": [
          "wan bissaka",
          "awb",
          "aaron wan-bissaka",
          "wan-bissaka"
        ],
        "weight": 24
      },
      {
        "label": "Kieran Trippier",
        "aliases": [
          "trippier",
          "kieran trippier"
        ],
        "weight": 17
      },
      {
        "label": "Nathaniel Clyne",
        "aliases": [
          "clyne",
          "nathaniel clyne"
        ],
        "weight": 28
      },
      {
        "label": "Glen Johnson",
        "aliases": [
          "johnson",
          "glen johnson"
        ],
        "weight": 26
      },
      {
        "label": "Micah Richards",
        "aliases": [
          "richards",
          "micah richards"
        ],
        "weight": 27
      },
      {
        "label": "Wes Brown",
        "aliases": [
          "brown",
          "wes brown"
        ],
        "weight": 30
      },
      {
        "label": "Phil Neville",
        "aliases": [
          "phil neville",
          "neville"
        ],
        "weight": 25
      },
      {
        "label": "Denis Irwin",
        "aliases": [
          "irwin",
          "denis irwin"
        ],
        "weight": 21
      },
      {
        "label": "Hector Bellerin",
        "aliases": [
          "bellerin",
          "hector bellerin"
        ],
        "weight": 23
      },
      {
        "label": "Takehiro Tomiyasu",
        "aliases": [
          "tomiyasu",
          "takehiro tomiyasu"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "pl-centre-backs",
    "prompt": "Name a notable Premier League centre-back.",
    "answers": [
      {
        "label": "John Terry",
        "aliases": [
          "terry",
          "john terry"
        ],
        "weight": 10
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
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "vvd",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 8
      },
      {
        "label": "Nemanja Vidic",
        "aliases": [
          "vidic",
          "nemanja vidic"
        ],
        "weight": 14
      },
      {
        "label": "Sol Campbell",
        "aliases": [
          "campbell",
          "sol campbell"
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
        "label": "Jaap Stam",
        "aliases": [
          "stam",
          "jaap stam"
        ],
        "weight": 22
      },
      {
        "label": "Sami Hyypia",
        "aliases": [
          "hyypia",
          "sami hyypia"
        ],
        "weight": 24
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
        "label": "Vincent Kompany",
        "aliases": [
          "kompany",
          "vincent kompany"
        ],
        "weight": 15
      },
      {
        "label": "Ruben Dias",
        "aliases": [
          "dias",
          "ruben dias"
        ],
        "weight": 17
      },
      {
        "label": "William Saliba",
        "aliases": [
          "saliba",
          "william saliba"
        ],
        "weight": 19
      },
      {
        "label": "Gabriel Magalhaes",
        "aliases": [
          "gabriel",
          "gabriel magalhaes",
          "magalhaes"
        ],
        "weight": 26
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
        "label": "Per Mertesacker",
        "aliases": [
          "mertesacker",
          "per mertesacker"
        ],
        "weight": 28
      },
      {
        "label": "Laurent Koscielny",
        "aliases": [
          "koscielny",
          "laurent koscielny"
        ],
        "weight": 27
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
        "label": "Chris Smalling",
        "aliases": [
          "smalling",
          "chris smalling"
        ],
        "weight": 29
      },
      {
        "label": "Jonathan Woodgate",
        "aliases": [
          "woodgate",
          "jonathan woodgate"
        ],
        "weight": 32
      },
      {
        "label": "Ledley King",
        "aliases": [
          "king",
          "ledley king"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "pl-holding-mids",
    "prompt": "Name a notable Premier League defensive midfielder.",
    "answers": [
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 12
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "n'golo kante"
        ],
        "weight": 8
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodri"
        ],
        "weight": 10
      },
      {
        "label": "Fabinho",
        "aliases": [
          "fabinho"
        ],
        "weight": 18
      },
      {
        "label": "Casemiro",
        "aliases": [
          "casemiro"
        ],
        "weight": 14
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
        "label": "Roy Keane",
        "aliases": [
          "keane",
          "roy keane"
        ],
        "weight": 13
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
        "label": "Michael Essien",
        "aliases": [
          "essien",
          "michael essien"
        ],
        "weight": 20
      },
      {
        "label": "Fernandinho",
        "aliases": [
          "fernandinho"
        ],
        "weight": 16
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
        "label": "Moises Caicedo",
        "aliases": [
          "caicedo",
          "moises caicedo"
        ],
        "weight": 24
      },
      {
        "label": "Thomas Partey",
        "aliases": [
          "partey",
          "thomas partey"
        ],
        "weight": 26
      },
      {
        "label": "Wilfred Ndidi",
        "aliases": [
          "ndidi",
          "wilfred ndidi"
        ],
        "weight": 28
      },
      {
        "label": "Oriol Romeu",
        "aliases": [
          "romeu",
          "oriol romeu"
        ],
        "weight": 34
      },
      {
        "label": "Gareth Barry",
        "aliases": [
          "barry",
          "gareth barry"
        ],
        "weight": 19
      },
      {
        "label": "Scott Parker",
        "aliases": [
          "parker",
          "scott parker"
        ],
        "weight": 30
      },
      {
        "label": "Danny Murphy",
        "aliases": [
          "murphy",
          "danny murphy"
        ],
        "weight": 32
      },
      {
        "label": "Dietmar Hamann",
        "aliases": [
          "hamann",
          "dietmar hamann"
        ],
        "weight": 27
      },
      {
        "label": "Javier Mascherano",
        "aliases": [
          "mascherano",
          "javier mascherano"
        ],
        "weight": 17
      }
    ]
  },
  {
    "id": "russian-premier-winner",
    "prompt": "Name a club that has won the Russian Premier League.",
    "answers": [
      {
        "label": "Zenit",
        "aliases": [
          "zenit st petersburg",
          "zenit"
        ],
        "weight": 10
      },
      {
        "label": "CSKA Moscow",
        "aliases": [
          "cska",
          "cska moscow",
          "moscow"
        ],
        "weight": 12
      },
      {
        "label": "Spartak Moscow",
        "aliases": [
          "spartak",
          "spartak moscow",
          "moscow"
        ],
        "weight": 8
      },
      {
        "label": "Lokomotiv Moscow",
        "aliases": [
          "lokomotiv",
          "lokomotiv moscow",
          "moscow"
        ],
        "weight": 16
      },
      {
        "label": "Rubin Kazan",
        "aliases": [
          "rubin",
          "rubin kazan",
          "kazan"
        ],
        "weight": 20
      },
      {
        "label": "Dynamo Moscow",
        "aliases": [
          "dynamo",
          "dynamo moscow",
          "moscow"
        ],
        "weight": 22
      },
      {
        "label": "Alania Vladikavkaz",
        "aliases": [
          "alania",
          "alania vladikavkaz",
          "vladikavkaz"
        ],
        "weight": 28
      },
      {
        "label": "Torpedo Moscow",
        "aliases": [
          "torpedo",
          "torpedo moscow",
          "moscow"
        ],
        "weight": 30
      },
      {
        "label": "Krylia Sovetov",
        "aliases": [
          "krylia",
          "krylia sovetov",
          "sovetov"
        ],
        "weight": 34
      },
      {
        "label": "Rostov",
        "aliases": [
          "rostov"
        ],
        "weight": 26
      },
      {
        "label": "Krasnodar",
        "aliases": [
          "krasnodar"
        ],
        "weight": 24
      },
      {
        "label": "Sochi",
        "aliases": [
          "sochi"
        ],
        "weight": 32
      },
      {
        "label": "Tambov",
        "aliases": [
          "tambov"
        ],
        "weight": 38
      },
      {
        "label": "Ural",
        "aliases": [
          "ural"
        ],
        "weight": 36
      },
      {
        "label": "Akhmat Grozny",
        "aliases": [
          "akhmat",
          "akhmat grozny",
          "grozny"
        ],
        "weight": 33
      },
      {
        "label": "Anzhi",
        "aliases": [
          "anzhi"
        ],
        "weight": 35
      }
    ]
  },
  {
    "id": "ukrainian-premier-winner",
    "prompt": "Name a club that has won the Ukrainian Premier League.",
    "answers": [
      {
        "label": "Dynamo Kyiv",
        "aliases": [
          "dynamo kiev",
          "dynamo kyiv",
          "kyiv"
        ],
        "weight": 8
      },
      {
        "label": "Shakhtar Donetsk",
        "aliases": [
          "shakhtar",
          "shakhtar donetsk",
          "donetsk"
        ],
        "weight": 10
      },
      {
        "label": "Tavriya Simferopol",
        "aliases": [
          "tavriya",
          "tavriya simferopol",
          "simferopol"
        ],
        "weight": 24
      },
      {
        "label": "Dnipro",
        "aliases": [
          "dnipro"
        ],
        "weight": 22
      },
      {
        "label": "Metalurh Donetsk",
        "aliases": [
          "metalurh donetsk",
          "donetsk"
        ],
        "weight": 32
      },
      {
        "label": "Zorya Luhansk",
        "aliases": [
          "zorya",
          "zorya luhansk",
          "luhansk"
        ],
        "weight": 28
      },
      {
        "label": "Vorskla Poltava",
        "aliases": [
          "vorskla",
          "vorskla poltava",
          "poltava"
        ],
        "weight": 30
      },
      {
        "label": "Karpaty Lviv",
        "aliases": [
          "karpaty",
          "karpaty lviv",
          "lviv"
        ],
        "weight": 34
      },
      {
        "label": "Chornomorets Odesa",
        "aliases": [
          "chornomorets",
          "chornomorets odesa",
          "odesa"
        ],
        "weight": 33
      },
      {
        "label": "Metalist Kharkiv",
        "aliases": [
          "metalist",
          "metalist kharkiv",
          "kharkiv"
        ],
        "weight": 26
      },
      {
        "label": "Oleksandriya",
        "aliases": [
          "oleksandriya"
        ],
        "weight": 36
      },
      {
        "label": "Kolos Kovalivka",
        "aliases": [
          "kolos",
          "kolos kovalivka",
          "kovalivka"
        ],
        "weight": 38
      },
      {
        "label": "Desna Chernihiv",
        "aliases": [
          "desna",
          "desna chernihiv",
          "chernihiv"
        ],
        "weight": 37
      },
      {
        "label": "Lviv",
        "aliases": [
          "fc lviv",
          "lviv"
        ],
        "weight": 39
      },
      {
        "label": "Rukh Lviv",
        "aliases": [
          "rukh",
          "rukh lviv",
          "lviv"
        ],
        "weight": 35
      },
      {
        "label": "Veres Rivne",
        "aliases": [
          "veres",
          "veres rivne",
          "rivne"
        ],
        "weight": 40
      }
    ]
  },
  {
    "id": "croatian-league-winner",
    "prompt": "Name a club that has won the Croatian Football League.",
    "answers": [
      {
        "label": "Dinamo Zagreb",
        "aliases": [
          "dinamozagreb",
          "dinam",
          "dinamo zagreb",
          "zagreb"
        ],
        "weight": 8
      },
      {
        "label": "Hajduk Split",
        "aliases": [
          "hajduk",
          "hajduk split",
          "split"
        ],
        "weight": 12
      },
      {
        "label": "Rijeka",
        "aliases": [
          "rijeka"
        ],
        "weight": 16
      },
      {
        "label": "Osijek",
        "aliases": [
          "osijek"
        ],
        "weight": 22
      },
      {
        "label": "Lokomotiva Zagreb",
        "aliases": [
          "lokomotiva",
          "lokomotiva zagreb",
          "zagreb"
        ],
        "weight": 28
      },
      {
        "label": "Slaven Belupo",
        "aliases": [
          "slaven",
          "slaven belupo",
          "belupo"
        ],
        "weight": 30
      },
      {
        "label": "Varazdin",
        "aliases": [
          "varaždin",
          "varazdin"
        ],
        "weight": 32
      },
      {
        "label": "Sibenik",
        "aliases": [
          "šibenik",
          "sibenik"
        ],
        "weight": 34
      },
      {
        "label": "Istra 1961",
        "aliases": [
          "istra",
          "istra 1961",
          "1961"
        ],
        "weight": 33
      },
      {
        "label": "Gorica",
        "aliases": [
          "gorica"
        ],
        "weight": 31
      },
      {
        "label": "Inter Zapresic",
        "aliases": [
          "zapresic",
          "inter zapresic"
        ],
        "weight": 36
      },
      {
        "label": "Cibalia",
        "aliases": [
          "cibalia"
        ],
        "weight": 38
      },
      {
        "label": "Zadar",
        "aliases": [
          "zadar"
        ],
        "weight": 37
      },
      {
        "label": "NK Zagreb",
        "aliases": [
          "nk zagreb",
          "zagreb"
        ],
        "weight": 29
      },
      {
        "label": "Split",
        "aliases": [
          "rnk split",
          "split"
        ],
        "weight": 35
      },
      {
        "label": "Hrvatski Dragovoljac",
        "aliases": [
          "dragovoljac",
          "hrvatski dragovoljac"
        ],
        "weight": 39
      }
    ]
  },
  {
    "id": "serbian-league-winner",
    "prompt": "Name a club that has won the Serbian SuperLiga.",
    "answers": [
      {
        "label": "Red Star Belgrade",
        "aliases": [
          "crvena zvezda",
          "red star",
          "red star belgrade",
          "belgrade"
        ],
        "weight": 8
      },
      {
        "label": "Partizan",
        "aliases": [
          "partizan"
        ],
        "weight": 10
      },
      {
        "label": "Vojvodina",
        "aliases": [
          "vojvodina"
        ],
        "weight": 18
      },
      {
        "label": "OFK Belgrade",
        "aliases": [
          "ofk",
          "ofk belgrade",
          "belgrade"
        ],
        "weight": 28
      },
      {
        "label": "Radnicki Nis",
        "aliases": [
          "radnicki",
          "radnicki nis",
          "nis"
        ],
        "weight": 26
      },
      {
        "label": "Cukaricki",
        "aliases": [
          "čukarički",
          "cukaricki"
        ],
        "weight": 22
      },
      {
        "label": "TSC Backa Topola",
        "aliases": [
          "tsc",
          "tsc backa topola",
          "topola"
        ],
        "weight": 24
      },
      {
        "label": "Napredak",
        "aliases": [
          "napredak"
        ],
        "weight": 32
      },
      {
        "label": "Spartak Subotica",
        "aliases": [
          "spartak",
          "spartak subotica",
          "subotica"
        ],
        "weight": 30
      },
      {
        "label": "Mladost Lucani",
        "aliases": [
          "mladost",
          "mladost lucani",
          "lucani"
        ],
        "weight": 34
      },
      {
        "label": "Javor Ivanjica",
        "aliases": [
          "javor",
          "javor ivanjica",
          "ivanjica"
        ],
        "weight": 36
      },
      {
        "label": "Radnik Surdulica",
        "aliases": [
          "radnik",
          "radnik surdulica",
          "surdulica"
        ],
        "weight": 38
      },
      {
        "label": "Vozdovac",
        "aliases": [
          "voždovac",
          "vozdovac"
        ],
        "weight": 33
      },
      {
        "label": "Novi Pazar",
        "aliases": [
          "novi pazar",
          "pazar"
        ],
        "weight": 35
      },
      {
        "label": "Rad",
        "aliases": [
          "rad"
        ],
        "weight": 37
      },
      {
        "label": "Metalac",
        "aliases": [
          "metalac"
        ],
        "weight": 39
      }
    ]
  },
  {
    "id": "czech-league-winner",
    "prompt": "Name a club that has won the Czech First League.",
    "answers": [
      {
        "label": "Sparta Prague",
        "aliases": [
          "sparta",
          "sparta prague",
          "prague"
        ],
        "weight": 8
      },
      {
        "label": "Slavia Prague",
        "aliases": [
          "slavia",
          "slavia prague",
          "prague"
        ],
        "weight": 10
      },
      {
        "label": "Viktoria Plzen",
        "aliases": [
          "plzen",
          "viktoria",
          "viktoria plzen"
        ],
        "weight": 14
      },
      {
        "label": "Banik Ostrava",
        "aliases": [
          "banik",
          "ostrava",
          "banik ostrava"
        ],
        "weight": 22
      },
      {
        "label": "Slovan Liberec",
        "aliases": [
          "liberec",
          "slovan liberec"
        ],
        "weight": 18
      },
      {
        "label": "Jablonec",
        "aliases": [
          "jablonec"
        ],
        "weight": 24
      },
      {
        "label": "Teplice",
        "aliases": [
          "teplice"
        ],
        "weight": 28
      },
      {
        "label": "Olomouc",
        "aliases": [
          "sigma olomouc",
          "olomouc"
        ],
        "weight": 26
      },
      {
        "label": "Brno",
        "aliases": [
          "zbrojovka",
          "brno"
        ],
        "weight": 30
      },
      {
        "label": "Pardubice",
        "aliases": [
          "pardubice"
        ],
        "weight": 34
      },
      {
        "label": "Mlada Boleslav",
        "aliases": [
          "mladá",
          "mlada boleslav",
          "boleslav"
        ],
        "weight": 27
      },
      {
        "label": "Bohemians 1905",
        "aliases": [
          "bohemians",
          "bohemians 1905",
          "1905"
        ],
        "weight": 29
      },
      {
        "label": "Dukla Prague",
        "aliases": [
          "dukla",
          "dukla prague",
          "prague"
        ],
        "weight": 32
      },
      {
        "label": "Pribram",
        "aliases": [
          "příbram",
          "pribram"
        ],
        "weight": 36
      },
      {
        "label": "Karvina",
        "aliases": [
          "karviná",
          "karvina"
        ],
        "weight": 35
      },
      {
        "label": "Hradec Kralove",
        "aliases": [
          "hradec",
          "hradec kralove",
          "kralove"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "polish-ekstraklasa-winner",
    "prompt": "Name a club that has won the Ekstraklasa.",
    "answers": [
      {
        "label": "Legia Warsaw",
        "aliases": [
          "legia",
          "legia warsaw",
          "warsaw"
        ],
        "weight": 10
      },
      {
        "label": "Lech Poznan",
        "aliases": [
          "lech",
          "lech poznan",
          "poznan"
        ],
        "weight": 14
      },
      {
        "label": "Wisla Krakow",
        "aliases": [
          "wisła",
          "wisla",
          "wisla krakow",
          "krakow"
        ],
        "weight": 16
      },
      {
        "label": "Gornik Zabrze",
        "aliases": [
          "górnik",
          "gornik",
          "gornik zabrze",
          "zabrze"
        ],
        "weight": 18
      },
      {
        "label": "Ruch Chorzow",
        "aliases": [
          "ruch",
          "ruch chorzow",
          "chorzow"
        ],
        "weight": 22
      },
      {
        "label": "Slask Wroclaw",
        "aliases": [
          "śląsk",
          "slask",
          "slask wroclaw",
          "wroclaw"
        ],
        "weight": 24
      },
      {
        "label": "Jagiellonia",
        "aliases": [
          "jagiellonia"
        ],
        "weight": 20
      },
      {
        "label": "Piast Gliwice",
        "aliases": [
          "piast",
          "piast gliwice",
          "gliwice"
        ],
        "weight": 26
      },
      {
        "label": "Zaglebie Lubin",
        "aliases": [
          "zagłębie",
          "zaglebie",
          "zaglebie lubin",
          "lubin"
        ],
        "weight": 28
      },
      {
        "label": "Pogon Szczecin",
        "aliases": [
          "pogon",
          "pogon szczecin",
          "szczecin"
        ],
        "weight": 30
      },
      {
        "label": "Cracovia",
        "aliases": [
          "cracovia"
        ],
        "weight": 32
      },
      {
        "label": "LKS Lodz",
        "aliases": [
          "łks",
          "lks lodz",
          "lodz"
        ],
        "weight": 34
      },
      {
        "label": "Widzew Lodz",
        "aliases": [
          "widzew",
          "widzew lodz",
          "lodz"
        ],
        "weight": 33
      },
      {
        "label": "Lechia Gdansk",
        "aliases": [
          "lechia",
          "lechia gdansk",
          "gdansk"
        ],
        "weight": 29
      },
      {
        "label": "Rakow Czestochowa",
        "aliases": [
          "raków",
          "rakow",
          "rakow czestochowa",
          "czestochowa"
        ],
        "weight": 12
      },
      {
        "label": "Stal Mielec",
        "aliases": [
          "stal",
          "stal mielec",
          "mielec"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "romanian-liga1-winner",
    "prompt": "Name a club that has won Liga I in Romania.",
    "answers": [
      {
        "label": "Steaua Bucharest",
        "aliases": [
          "steaua",
          "fcsb",
          "steaua bucharest",
          "bucharest"
        ],
        "weight": 8
      },
      {
        "label": "Dinamo Bucharest",
        "aliases": [
          "dinamo",
          "dinamo bucharest",
          "bucharest"
        ],
        "weight": 12
      },
      {
        "label": "CFR Cluj",
        "aliases": [
          "cfr",
          "cfr cluj",
          "cluj"
        ],
        "weight": 10
      },
      {
        "label": "Universitatea Craiova",
        "aliases": [
          "craiova",
          "universitatea craiova"
        ],
        "weight": 16
      },
      {
        "label": "Rapid Bucharest",
        "aliases": [
          "rapid",
          "rapid bucharest",
          "bucharest"
        ],
        "weight": 18
      },
      {
        "label": "Petrolul Ploiesti",
        "aliases": [
          "petrolul",
          "petrolul ploiesti",
          "ploiesti"
        ],
        "weight": 26
      },
      {
        "label": "UTA Arad",
        "aliases": [
          "uta",
          "uta arad",
          "arad"
        ],
        "weight": 28
      },
      {
        "label": "Arges Pitesti",
        "aliases": [
          "argeș",
          "arges pitesti",
          "pitesti"
        ],
        "weight": 30
      },
      {
        "label": "Farul Constanta",
        "aliases": [
          "farul",
          "farul constanta",
          "constanta"
        ],
        "weight": 22
      },
      {
        "label": "Astra Giurgiu",
        "aliases": [
          "astra",
          "astra giurgiu",
          "giurgiu"
        ],
        "weight": 24
      },
      {
        "label": "Viitorul",
        "aliases": [
          "viitorul"
        ],
        "weight": 27
      },
      {
        "label": "Otelul Galati",
        "aliases": [
          "otelul",
          "otelul galati",
          "galati"
        ],
        "weight": 32
      },
      {
        "label": "Unirea Urziceni",
        "aliases": [
          "unirea",
          "unirea urziceni",
          "urziceni"
        ],
        "weight": 29
      },
      {
        "label": "Gloria Bistrita",
        "aliases": [
          "gloria",
          "gloria bistrita",
          "bistrita"
        ],
        "weight": 36
      },
      {
        "label": "Politehnica Timisoara",
        "aliases": [
          "poli",
          "timisoara",
          "politehnica timisoara"
        ],
        "weight": 34
      },
      {
        "label": "Sepsi",
        "aliases": [
          "sepsi"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "hungarian-nb1-winner",
    "prompt": "Name a club that has won the Hungarian NB I.",
    "answers": [
      {
        "label": "Ferencvaros",
        "aliases": [
          "fradi",
          "ferencváros",
          "ferencvaros"
        ],
        "weight": 8
      },
      {
        "label": "MTK Budapest",
        "aliases": [
          "mtk",
          "mtk budapest",
          "budapest"
        ],
        "weight": 14
      },
      {
        "label": "Ujpest",
        "aliases": [
          "újpest",
          "ujpest"
        ],
        "weight": 16
      },
      {
        "label": "Budapest Honved",
        "aliases": [
          "honvéd",
          "honved",
          "budapest honved"
        ],
        "weight": 12
      },
      {
        "label": "Vasas",
        "aliases": [
          "vasas"
        ],
        "weight": 22
      },
      {
        "label": "Debrecen",
        "aliases": [
          "debrecen"
        ],
        "weight": 18
      },
      {
        "label": "Videoton",
        "aliases": [
          "fehervar",
          "fehérvár",
          "videoton"
        ],
        "weight": 20
      },
      {
        "label": "Gyor",
        "aliases": [
          "győr",
          "gyor"
        ],
        "weight": 26
      },
      {
        "label": "Puskas Akademia",
        "aliases": [
          "puskás",
          "puskas akademia",
          "akademia"
        ],
        "weight": 28
      },
      {
        "label": "Zalaegerszeg",
        "aliases": [
          "zalaegerszeg"
        ],
        "weight": 30
      },
      {
        "label": "Diosgyor",
        "aliases": [
          "diósgyőr",
          "diosgyor"
        ],
        "weight": 32
      },
      {
        "label": "Kecskemet",
        "aliases": [
          "kecskemét",
          "kecskemet"
        ],
        "weight": 34
      },
      {
        "label": "Paks",
        "aliases": [
          "paks"
        ],
        "weight": 29
      },
      {
        "label": "Kisvarda",
        "aliases": [
          "kisvárda",
          "kisvarda"
        ],
        "weight": 33
      },
      {
        "label": "Haladas",
        "aliases": [
          "haladás",
          "haladas"
        ],
        "weight": 36
      },
      {
        "label": "Csepel",
        "aliases": [
          "csepel"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "euros-host",
    "prompt": "Name a nation that has hosted the UEFA European Championship.",
    "answers": [
      {
        "label": "France",
        "aliases": [
          "france"
        ],
        "weight": 10
      },
      {
        "label": "Spain",
        "aliases": [
          "spain"
        ],
        "weight": 14
      },
      {
        "label": "Italy",
        "aliases": [
          "italy"
        ],
        "weight": 16
      },
      {
        "label": "England",
        "aliases": [
          "england"
        ],
        "weight": 12
      },
      {
        "label": "Germany",
        "aliases": [
          "west germany",
          "germany"
        ],
        "weight": 11
      },
      {
        "label": "Belgium",
        "aliases": [
          "belgium"
        ],
        "weight": 18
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
        "label": "Portugal",
        "aliases": [
          "portugal"
        ],
        "weight": 17
      },
      {
        "label": "Poland",
        "aliases": [
          "poland"
        ],
        "weight": 22
      },
      {
        "label": "Ukraine",
        "aliases": [
          "ukraine"
        ],
        "weight": 24
      },
      {
        "label": "Austria",
        "aliases": [
          "austria"
        ],
        "weight": 26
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
        "weight": 19
      },
      {
        "label": "Yugoslavia",
        "aliases": [
          "yugoslavia"
        ],
        "weight": 32
      },
      {
        "label": "Romania",
        "aliases": [
          "romania"
        ],
        "weight": 34
      },
      {
        "label": "Hungary",
        "aliases": [
          "hungary"
        ],
        "weight": 30
      },
      {
        "label": "Denmark",
        "aliases": [
          "denmark"
        ],
        "weight": 29
      },
      {
        "label": "Scotland",
        "aliases": [
          "scotland"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "copa-america-host",
    "prompt": "Name a nation that has hosted the Copa América.",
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
        "label": "Chile",
        "aliases": [
          "chile"
        ],
        "weight": 14
      },
      {
        "label": "Peru",
        "aliases": [
          "peru"
        ],
        "weight": 18
      },
      {
        "label": "Brazil",
        "aliases": [
          "brazil"
        ],
        "weight": 12
      },
      {
        "label": "Bolivia",
        "aliases": [
          "bolivia"
        ],
        "weight": 22
      },
      {
        "label": "Ecuador",
        "aliases": [
          "ecuador"
        ],
        "weight": 24
      },
      {
        "label": "Paraguay",
        "aliases": [
          "paraguay"
        ],
        "weight": 20
      },
      {
        "label": "Colombia",
        "aliases": [
          "colombia"
        ],
        "weight": 16
      },
      {
        "label": "Venezuela",
        "aliases": [
          "venezuela"
        ],
        "weight": 28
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
        "label": "Mexico",
        "aliases": [
          "mexico"
        ],
        "weight": 19
      },
      {
        "label": "Qatar",
        "aliases": [
          "qatar"
        ],
        "weight": 30
      },
      {
        "label": "Costa Rica",
        "aliases": [
          "costa rica",
          "rica"
        ],
        "weight": 34
      },
      {
        "label": "Honduras",
        "aliases": [
          "honduras"
        ],
        "weight": 36
      },
      {
        "label": "Panama",
        "aliases": [
          "panama"
        ],
        "weight": 35
      },
      {
        "label": "Japan",
        "aliases": [
          "japan"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "afcon-host",
    "prompt": "Name a nation that has hosted the Africa Cup of Nations.",
    "answers": [
      {
        "label": "Egypt",
        "aliases": [
          "egypt"
        ],
        "weight": 10
      },
      {
        "label": "Sudan",
        "aliases": [
          "sudan"
        ],
        "weight": 24
      },
      {
        "label": "Ethiopia",
        "aliases": [
          "ethiopia"
        ],
        "weight": 26
      },
      {
        "label": "Ghana",
        "aliases": [
          "ghana"
        ],
        "weight": 12
      },
      {
        "label": "Tunisia",
        "aliases": [
          "tunisia"
        ],
        "weight": 16
      },
      {
        "label": "Uganda",
        "aliases": [
          "uganda"
        ],
        "weight": 32
      },
      {
        "label": "Nigeria",
        "aliases": [
          "nigeria"
        ],
        "weight": 14
      },
      {
        "label": "Cameroon",
        "aliases": [
          "cameroon"
        ],
        "weight": 13
      },
      {
        "label": "Libya",
        "aliases": [
          "libya"
        ],
        "weight": 30
      },
      {
        "label": "Ivory Coast",
        "aliases": [
          "cote divoire",
          "ivory coast",
          "coast"
        ],
        "weight": 15
      },
      {
        "label": "Algeria",
        "aliases": [
          "algeria"
        ],
        "weight": 18
      },
      {
        "label": "Morocco",
        "aliases": [
          "morocco"
        ],
        "weight": 17
      },
      {
        "label": "South Africa",
        "aliases": [
          "south africa",
          "africa"
        ],
        "weight": 20
      },
      {
        "label": "Mali",
        "aliases": [
          "mali"
        ],
        "weight": 22
      },
      {
        "label": "Angola",
        "aliases": [
          "angola"
        ],
        "weight": 28
      },
      {
        "label": "Gabon",
        "aliases": [
          "gabon"
        ],
        "weight": 29
      },
      {
        "label": "Equatorial Guinea",
        "aliases": [
          "equatorial guinea",
          "guinea"
        ],
        "weight": 31
      },
      {
        "label": "Guinea",
        "aliases": [
          "guinea"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "league-cup-finalist",
    "prompt": "Name a club that has reached an English League Cup final.",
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
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 14
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 16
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
        "label": "Leicester City",
        "aliases": [
          "leicester",
          "leicester city",
          "city"
        ],
        "weight": 20
      },
      {
        "label": "Norwich City",
        "aliases": [
          "norwich",
          "norwich city",
          "city"
        ],
        "weight": 26
      },
      {
        "label": "Birmingham City",
        "aliases": [
          "birmingham",
          "birmingham city",
          "city"
        ],
        "weight": 22
      },
      {
        "label": "Swansea City",
        "aliases": [
          "swansea",
          "swansea city",
          "city"
        ],
        "weight": 24
      },
      {
        "label": "Middlesbrough",
        "aliases": [
          "middlesbrough"
        ],
        "weight": 25
      },
      {
        "label": "Sunderland",
        "aliases": [
          "sunderland"
        ],
        "weight": 28
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham",
          "west ham united",
          "united"
        ],
        "weight": 23
      },
      {
        "label": "Southampton",
        "aliases": [
          "southampton"
        ],
        "weight": 27
      },
      {
        "label": "Bolton Wanderers",
        "aliases": [
          "bolton",
          "bolton wanderers",
          "wanderers"
        ],
        "weight": 30
      },
      {
        "label": "Blackburn Rovers",
        "aliases": [
          "blackburn",
          "blackburn rovers",
          "rovers"
        ],
        "weight": 29
      },
      {
        "label": "QPR",
        "aliases": [
          "qpr"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "fa-cup-finalist-2000s",
    "prompt": "Name a club that reached an FA Cup final in the 2000s or 2010s.",
    "answers": [
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 8
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 10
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
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 14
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
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 18
      },
      {
        "label": "Portsmouth",
        "aliases": [
          "portsmouth"
        ],
        "weight": 22
      },
      {
        "label": "Cardiff City",
        "aliases": [
          "cardiff",
          "cardiff city",
          "city"
        ],
        "weight": 26
      },
      {
        "label": "Stoke City",
        "aliases": [
          "stoke",
          "stoke city",
          "city"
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
        "weight": 20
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
        "label": "Aston Villa",
        "aliases": [
          "villa",
          "aston villa"
        ],
        "weight": 24
      },
      {
        "label": "Everton",
        "aliases": [
          "everton"
        ],
        "weight": 21
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham",
          "west ham united",
          "united"
        ],
        "weight": 25
      },
      {
        "label": "Crystal Palace",
        "aliases": [
          "palace",
          "crystal palace"
        ],
        "weight": 23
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
        "label": "Watford",
        "aliases": [
          "watford"
        ],
        "weight": 27
      },
      {
        "label": "Southampton",
        "aliases": [
          "southampton"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "french-pl-players",
    "prompt": "Name a French player who has played in the Premier League.",
    "answers": [
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 7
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
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "n'golo kante",
          "ngolo kante",
          "n golo kante"
        ],
        "weight": 8
      },
      {
        "label": "Hugo Lloris",
        "aliases": [
          "lloris",
          "hugo lloris"
        ],
        "weight": 9
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "giroud",
          "olivier giroud"
        ],
        "weight": 10
      },
      {
        "label": "Bacary Sagna",
        "aliases": [
          "sagna",
          "bacary sagna"
        ],
        "weight": 24
      },
      {
        "label": "Samir Nasri",
        "aliases": [
          "nasri",
          "samir nasri"
        ],
        "weight": 20
      },
      {
        "label": "Gael Clichy",
        "aliases": [
          "clichy",
          "gael clichy"
        ],
        "weight": 26
      },
      {
        "label": "Abou Diaby",
        "aliases": [
          "diaby",
          "abou diaby"
        ],
        "weight": 32
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "anelka",
          "nicolas anelka"
        ],
        "weight": 18
      },
      {
        "label": "Robert Pires",
        "aliases": [
          "pires",
          "robert pires"
        ],
        "weight": 15
      },
      {
        "label": "William Gallas",
        "aliases": [
          "gallas",
          "william gallas"
        ],
        "weight": 22
      },
      {
        "label": "Lassana Diarra",
        "aliases": [
          "diarra",
          "lassana diarra"
        ],
        "weight": 28
      },
      {
        "label": "Mathieu Flamini",
        "aliases": [
          "flamini",
          "mathieu flamini"
        ],
        "weight": 30
      },
      {
        "label": "Morgan Schneiderlin",
        "aliases": [
          "schneiderlin",
          "morgan schneiderlin"
        ],
        "weight": 27
      },
      {
        "label": "Anthony Martial",
        "aliases": [
          "martial",
          "anthony martial"
        ],
        "weight": 12
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "pogba",
          "paul pogba"
        ],
        "weight": 9
      },
      {
        "label": "Kurt Zouma",
        "aliases": [
          "zouma",
          "kurt zouma"
        ],
        "weight": 12
      },
      {
        "label": "Enzo Le Fée",
        "aliases": [
          "enzo le fee",
          "le fee",
          "enzo le fée",
          "le fée",
          "enzo lefee",
          "lefee",
          "enzo fee"
        ],
        "weight": 10
      },
      {
        "label": "William Saliba",
        "aliases": [
          "saliba",
          "william saliba"
        ],
        "weight": 8
      },
      {
        "label": "Raphael Varane",
        "aliases": [
          "varane",
          "raphaël varane",
          "raphael varane"
        ],
        "weight": 9
      },
      {
        "label": "Christopher Nkunku",
        "aliases": [
          "nkunku",
          "christopher nkunku"
        ],
        "weight": 11
      },
      {
        "label": "Malo Gusto",
        "aliases": [
          "gusto",
          "malo gusto"
        ],
        "weight": 12
      },
      {
        "label": "Wesley Fofana",
        "aliases": [
          "fofana",
          "wesley fofana"
        ],
        "weight": 12
      },
      {
        "label": "Benjamin Mendy",
        "aliases": [
          "mendy",
          "benjamin mendy"
        ],
        "weight": 14
      },
      {
        "label": "Lucas Digne",
        "aliases": [
          "digne",
          "lucas digne"
        ],
        "weight": 12
      },
      {
        "label": "Tanguy Ndombele",
        "aliases": [
          "ndombele",
          "tanguy ndombele"
        ],
        "weight": 14
      },
      {
        "label": "Allan Saint-Maximin",
        "aliases": [
          "saint maximin",
          "asm",
          "saint-maximin",
          "allan saint-maximin",
          "allan saint maximin",
          "allan saintmaximin"
        ],
        "weight": 11
      },
      {
        "label": "Moussa Sissoko",
        "aliases": [
          "sissoko",
          "moussa sissoko"
        ],
        "weight": 19
      },
      {
        "label": "Florian Thauvin",
        "aliases": [
          "thauvin",
          "florian thauvin"
        ],
        "weight": 28
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 13
      },
      {
        "label": "Marcel Desailly",
        "aliases": [
          "desailly",
          "marcel desailly"
        ],
        "weight": 18
      },
      {
        "label": "Emmanuel Petit",
        "aliases": [
          "petit",
          "emmanuel petit"
        ],
        "weight": 20
      },
      {
        "label": "Lilian Thuram",
        "aliases": [
          "thuram",
          "lilian thuram"
        ],
        "weight": 24
      },
      {
        "label": "Sylvain Wiltord",
        "aliases": [
          "wiltord",
          "sylvain wiltord"
        ],
        "weight": 23
      },
      {
        "label": "Louis Saha",
        "aliases": [
          "saha",
          "louis saha"
        ],
        "weight": 21
      },
      {
        "label": "Djibril Cisse",
        "aliases": [
          "cisse",
          "djibril cisse"
        ],
        "weight": 22
      },
      {
        "label": "Yoann Gourcuff",
        "aliases": [
          "gourcuff",
          "yoann gourcuff"
        ],
        "weight": 30
      },
      {
        "label": "Hatem Ben Arfa",
        "aliases": [
          "ben arfa",
          "hatem ben arfa",
          "arfa",
          "benarfa",
          "hatem arfa"
        ],
        "weight": 12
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
        "label": "Mathieu Debuchy",
        "aliases": [
          "debuchy",
          "mathieu debuchy"
        ],
        "weight": 27
      },
      {
        "label": "Laurent Koscielny",
        "aliases": [
          "koscielny",
          "laurent koscielny"
        ],
        "weight": 16
      },
      {
        "label": "Francis Coquelin",
        "aliases": [
          "coquelin",
          "francis coquelin"
        ],
        "weight": 26
      },
      {
        "label": "Alexandre Lacazette",
        "aliases": [
          "lacazette",
          "alexandre lacazette"
        ],
        "weight": 11
      },
      {
        "label": "Michael Olise",
        "aliases": [
          "olise",
          "michael olise"
        ],
        "weight": 11
      },
      {
        "label": "Boubacar Kamara",
        "aliases": [
          "kamara",
          "boubacar kamara"
        ],
        "weight": 12
      },
      {
        "label": "Ibrahima Konate",
        "aliases": [
          "konate",
          "ibrahima konaté",
          "ibrahima konate"
        ],
        "weight": 10
      },
      {
        "label": "Axel Disasi",
        "aliases": [
          "disasi",
          "axel disasi"
        ],
        "weight": 19
      },
      {
        "label": "Lesley Ugochukwu",
        "aliases": [
          "ugochukwu",
          "lesley ugochukwu"
        ],
        "weight": 16
      },
      {
        "label": "Wilson Isidor",
        "aliases": [
          "isidor",
          "wilson isidor"
        ],
        "weight": 30
      },
      {
        "label": "Wilson Odobert",
        "aliases": [
          "odobert",
          "wilson odobert"
        ],
        "weight": 14
      },
      {
        "label": "Rayan Ait-Nouri",
        "aliases": [
          "ait nouri",
          "ait-nouri",
          "rayan ait-nouri",
          "rayan ait nouri",
          "rayan aitnouri",
          "aitnouri"
        ],
        "weight": 12
      },
      {
        "label": "Maxence Lacroix",
        "aliases": [
          "lacroix",
          "maxence lacroix"
        ],
        "weight": 26
      },
      {
        "label": "Jean-Philippe Mateta",
        "aliases": [
          "mateta",
          "jean-philippe mateta",
          "jean philippe mateta",
          "jeanphilippe mateta"
        ],
        "weight": 12
      },
      {
        "label": "Odsonne Edouard",
        "aliases": [
          "edouard",
          "odsonne edouard"
        ],
        "weight": 24
      },
      {
        "label": "Moussa Diaby",
        "aliases": [
          "moussa diaby",
          "diaby"
        ],
        "weight": 14
      },
      {
        "label": "Leny Yoro",
        "aliases": [
          "leny yoro",
          "yoro"
        ],
        "weight": 12
      },
      {
        "label": "Manu Kone",
        "aliases": [
          "manu kone",
          "kone",
          "koné"
        ],
        "weight": 16
      }
    ]
  },
  {
    "id": "brazilian-pl-players",
    "prompt": "Name a Brazilian player who has played in the Premier League.",
    "answers": [
      {
        "label": "David Luiz",
        "aliases": [
          "luiz",
          "david luiz"
        ],
        "weight": 14
      },
      {
        "label": "Fernandinho",
        "aliases": [
          "fernandinho"
        ],
        "weight": 12
      },
      {
        "label": "Roberto Firmino",
        "aliases": [
          "firmino",
          "roberto firmino"
        ],
        "weight": 10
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
        "weight": 12
      },
      {
        "label": "Fabinho",
        "aliases": [
          "fabinho"
        ],
        "weight": 15
      },
      {
        "label": "Philippe Coutinho",
        "aliases": [
          "coutinho",
          "philippe coutinho"
        ],
        "weight": 14
      },
      {
        "label": "Willian",
        "aliases": [
          "willian"
        ],
        "weight": 16
      },
      {
        "label": "Oscar",
        "aliases": [
          "oscar"
        ],
        "weight": 20
      },
      {
        "label": "Ramires",
        "aliases": [
          "ramires"
        ],
        "weight": 21
      },
      {
        "label": "Julio Baptista",
        "aliases": [
          "baptista",
          "julio baptista"
        ],
        "weight": 28
      },
      {
        "label": "Robinho",
        "aliases": [
          "robinho"
        ],
        "weight": 19
      },
      {
        "label": "Anderson",
        "aliases": [
          "anderson"
        ],
        "weight": 24
      },
      {
        "label": "Elano",
        "aliases": [
          "elano"
        ],
        "weight": 26
      },
      {
        "label": "Lucas Leiva",
        "aliases": [
          "lucas",
          "lucas leiva",
          "leiva"
        ],
        "weight": 18
      },
      {
        "label": "Richarlison",
        "aliases": [
          "richarlison"
        ],
        "weight": 13
      },
      {
        "label": "Gabriel Jesus",
        "aliases": [
          "jesus",
          "gabriel jesus"
        ],
        "weight": 9
      },
      {
        "label": "Casemiro",
        "aliases": [
          "casemiro"
        ],
        "weight": 12
      },
      {
        "label": "Antony",
        "aliases": [
          "antony"
        ],
        "weight": 18
      },
      {
        "label": "Bruno Guimaraes",
        "aliases": [
          "guimaraes",
          "bruno guimarães",
          "bruno guimaraes"
        ],
        "weight": 12
      },
      {
        "label": "Joelinton",
        "aliases": [
          "joelinton"
        ],
        "weight": 16
      },
      {
        "label": "Douglas Luiz",
        "aliases": [
          "douglas luiz",
          "luiz"
        ],
        "weight": 15
      },
      {
        "label": "Emerson Royal",
        "aliases": [
          "emerson royal",
          "emerson",
          "royal"
        ],
        "weight": 18
      },
      {
        "label": "Emerson Palmieri",
        "aliases": [
          "emerson palmieri",
          "palmieri"
        ],
        "weight": 22
      },
      {
        "label": "Fred",
        "aliases": [
          "fred"
        ],
        "weight": 17
      },
      {
        "label": "Andreas Pereira",
        "aliases": [
          "andreas pereira",
          "pereira"
        ],
        "weight": 20
      },
      {
        "label": "Lucas Moura",
        "aliases": [
          "lucas moura",
          "moura"
        ],
        "weight": 14
      },
      {
        "label": "Raphinha",
        "aliases": [
          "raphinha"
        ],
        "weight": 13
      },
      {
        "label": "Martinelli",
        "aliases": [
          "gabriel martinelli",
          "martinelli"
        ],
        "weight": 11
      },
      {
        "label": "Gabriel Magalhaes",
        "aliases": [
          "gabriel",
          "gabriel magalhaes",
          "magalhaes"
        ],
        "weight": 14
      },
      {
        "label": "Murillo",
        "aliases": [
          "murillo"
        ],
        "weight": 23
      },
      {
        "label": "Joao Pedro",
        "aliases": [
          "joao pedro",
          "pedro"
        ],
        "weight": 19
      },
      {
        "label": "Savinho",
        "aliases": [
          "savinho"
        ],
        "weight": 21
      },
      {
        "label": "Kenedy",
        "aliases": [
          "kenedy"
        ],
        "weight": 27
      },
      {
        "label": "Danilo",
        "aliases": [
          "danilo"
        ],
        "weight": 20
      },
      {
        "label": "Paulinho",
        "aliases": [
          "paulinho"
        ],
        "weight": 22
      },
      {
        "label": "Sandro",
        "aliases": [
          "sandro"
        ],
        "weight": 29
      },
      {
        "label": "Matheus Cunha",
        "aliases": [
          "cunha",
          "matheus cunha"
        ],
        "weight": 16
      },
      {
        "label": "Igor Thiago",
        "aliases": [
          "thiago",
          "igor thiago"
        ],
        "weight": 25
      },
      {
        "label": "Evanilson",
        "aliases": [
          "evanilson"
        ],
        "weight": 24
      },
      {
        "label": "Carlos Vinicius",
        "aliases": [
          "carlos vinicius",
          "vinicius"
        ],
        "weight": 28
      },
      {
        "label": "Lyanco",
        "aliases": [
          "lyanco"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "spanish-pl-players",
    "prompt": "Name a Spanish player who has played in the Premier League.",
    "answers": [
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas",
          "cèsс",
          "cesc"
        ],
        "weight": 9
      },
      {
        "label": "David Silva",
        "aliases": [
          "silva",
          "david silva"
        ],
        "weight": 8
      },
      {
        "label": "David de Gea",
        "aliases": [
          "de gea",
          "david de gea",
          "gea"
        ],
        "weight": 11
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 12
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 10
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 12
      },
      {
        "label": "Santi Cazorla",
        "aliases": [
          "cazorla",
          "santi cazorla"
        ],
        "weight": 13
      },
      {
        "label": "Pedro",
        "aliases": [
          "pedro"
        ],
        "weight": 20
      },
      {
        "label": "Cesar Azpilicueta",
        "aliases": [
          "azpilicueta",
          "cesar azpilicueta"
        ],
        "weight": 14
      },
      {
        "label": "Diego Costa",
        "aliases": [
          "costa",
          "diego costa"
        ],
        "weight": 15
      },
      {
        "label": "Roberto Soldado",
        "aliases": [
          "soldado",
          "roberto soldado"
        ],
        "weight": 25
      },
      {
        "label": "Jose Antonio Reyes",
        "aliases": [
          "reyes",
          "jose antonio reyes"
        ],
        "weight": 22
      },
      {
        "label": "Mikel Arteta",
        "aliases": [
          "arteta",
          "mikel arteta"
        ],
        "weight": 18
      },
      {
        "label": "Gaizka Mendieta",
        "aliases": [
          "mendieta",
          "gaizka mendieta"
        ],
        "weight": 26
      },
      {
        "label": "Nolito",
        "aliases": [
          "nolito"
        ],
        "weight": 28
      },
      {
        "label": "Kepa Arrizabalaga",
        "aliases": [
          "kepa",
          "kepa arrizabalaga",
          "arrizabalaga"
        ],
        "weight": 18
      },
      {
        "label": "Pablo Fornals",
        "aliases": [
          "fornals",
          "pablo fornals"
        ],
        "weight": 20
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodri",
          "rodrigo hernandez"
        ],
        "weight": 10
      },
      {
        "label": "David Raya",
        "aliases": [
          "raya",
          "david raya"
        ],
        "weight": 14
      },
      {
        "label": "Mikel Merino",
        "aliases": [
          "merino",
          "mikel merino"
        ],
        "weight": 16
      },
      {
        "label": "Martin Zubimendi",
        "aliases": [
          "zubimendi",
          "martin zubimendi"
        ],
        "weight": 18
      },
      {
        "label": "Ayoze Perez",
        "aliases": [
          "ayoze",
          "ayoze perez",
          "perez"
        ],
        "weight": 17
      },
      {
        "label": "Joselu",
        "aliases": [
          "joselu"
        ],
        "weight": 24
      },
      {
        "label": "Pedro Rodriguez",
        "aliases": [
          "pedro",
          "pedro rodriguez",
          "rodriguez"
        ],
        "weight": 19
      },
      {
        "label": "Albert Luque",
        "aliases": [
          "luque",
          "albert luque"
        ],
        "weight": 32
      },
      {
        "label": "Ivan Campo",
        "aliases": [
          "campo",
          "ivan campo"
        ],
        "weight": 30
      },
      {
        "label": "Nayim",
        "aliases": [
          "nayim"
        ],
        "weight": 34
      },
      {
        "label": "Marc Cucurella",
        "aliases": [
          "cucurella",
          "marc cucurella"
        ],
        "weight": 15
      },
      {
        "label": "Robert Sanchez",
        "aliases": [
          "robert sanchez",
          "sanchez"
        ],
        "weight": 17
      },
      {
        "label": "Pau Torres",
        "aliases": [
          "pau torres",
          "torres"
        ],
        "weight": 19
      },
      {
        "label": "Alex Moreno",
        "aliases": [
          "alex moreno",
          "moreno"
        ],
        "weight": 23
      },
      {
        "label": "Javi Manquillo",
        "aliases": [
          "manquillo",
          "javi manquillo"
        ],
        "weight": 27
      },
      {
        "label": "Adama Traore",
        "aliases": [
          "adama",
          "adama traore",
          "traore"
        ],
        "weight": 16
      },
      {
        "label": "Rodrigo",
        "aliases": [
          "rodrigo moreno",
          "rodrigo"
        ],
        "weight": 21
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
        "label": "Kiko Femenia",
        "aliases": [
          "femenia",
          "kiko femenia"
        ],
        "weight": 26
      },
      {
        "label": "Diego Carlos",
        "aliases": [
          "diego carlos",
          "carlos"
        ],
        "weight": 20
      },
      {
        "label": "Pablo Hernandez",
        "aliases": [
          "pablo hernandez",
          "hernandez"
        ],
        "weight": 25
      },
      {
        "label": "Bojan Krkic",
        "aliases": [
          "bojan",
          "bojan krkic",
          "krkic"
        ],
        "weight": 29
      },
      {
        "label": "Gerard Deulofeu",
        "aliases": [
          "deulofeu",
          "gerard deulofeu"
        ],
        "weight": 22
      }
    ]
  },
  {
    "id": "german-pl-players",
    "prompt": "Name a German player who has played in the Premier League.",
    "answers": [
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "özil",
          "mesut ozil"
        ],
        "weight": 10
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan",
          "ilkay gundogan",
          "ilkayı",
          "gündogan"
        ],
        "weight": 11
      },
      {
        "label": "Per Mertesacker",
        "aliases": [
          "mertesacker",
          "per mertesacker"
        ],
        "weight": 15
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "klinsmann",
          "jurgen klinsmann"
        ],
        "weight": 17
      },
      {
        "label": "Dietmar Hamann",
        "aliases": [
          "hamann",
          "dietmar hamann"
        ],
        "weight": 18
      },
      {
        "label": "Jens Lehmann",
        "aliases": [
          "lehmann",
          "jens lehmann"
        ],
        "weight": 19
      },
      {
        "label": "Robert Huth",
        "aliases": [
          "huth",
          "robert huth"
        ],
        "weight": 20
      },
      {
        "label": "Michael Ballack",
        "aliases": [
          "ballack",
          "michael ballack"
        ],
        "weight": 14
      },
      {
        "label": "Andre Schurrle",
        "aliases": [
          "schurrle",
          "andre schurrle",
          "schürrle"
        ],
        "weight": 20
      },
      {
        "label": "Lukas Podolski",
        "aliases": [
          "podolski",
          "lukas podolski"
        ],
        "weight": 18
      },
      {
        "label": "Emre Can",
        "aliases": [
          "emre can"
        ],
        "weight": 19
      },
      {
        "label": "Antonio Rudiger",
        "aliases": [
          "rudiger",
          "antonio rudiger",
          "rüdiger"
        ],
        "weight": 14
      },
      {
        "label": "Kai Havertz",
        "aliases": [
          "havertz",
          "kai havertz"
        ],
        "weight": 12
      },
      {
        "label": "Timo Werner",
        "aliases": [
          "werner",
          "timo werner"
        ],
        "weight": 16
      },
      {
        "label": "Bernd Leno",
        "aliases": [
          "leno",
          "bernd leno"
        ],
        "weight": 17
      },
      {
        "label": "Pascal Gross",
        "aliases": [
          "gross",
          "pascal gross",
          "groß",
          "pascal groß"
        ],
        "weight": 18
      },
      {
        "label": "Thilo Kehrer",
        "aliases": [
          "kehrer",
          "thilo kehrer"
        ],
        "weight": 22
      },
      {
        "label": "Robin Koch",
        "aliases": [
          "koch",
          "robin koch"
        ],
        "weight": 21
      },
      {
        "label": "Leroy Sane",
        "aliases": [
          "sane",
          "leroy sané",
          "leroy sane"
        ],
        "weight": 14
      },
      {
        "label": "Serge Gnabry",
        "aliases": [
          "gnabry",
          "serge gnabry"
        ],
        "weight": 22
      },
      {
        "label": "Markus Babbel",
        "aliases": [
          "babbel",
          "markus babbel"
        ],
        "weight": 28
      },
      {
        "label": "Christian Ziege",
        "aliases": [
          "ziege",
          "christian ziege"
        ],
        "weight": 26
      },
      {
        "label": "Karl-Heinz Riedle",
        "aliases": [
          "riedle",
          "karl-heinz riedle"
        ],
        "weight": 25
      },
      {
        "label": "Uwe Rosler",
        "aliases": [
          "rosler",
          "uwe rösler",
          "uwe rosler"
        ],
        "weight": 27
      },
      {
        "label": "Thomas Hitzlsperger",
        "aliases": [
          "hitzlsperger",
          "thomas hitzlsperger"
        ],
        "weight": 29
      },
      {
        "label": "Armel Bella-Kotchap",
        "aliases": [
          "bella kotchap",
          "bella-kotchap",
          "armel bella-kotchap"
        ],
        "weight": 24
      },
      {
        "label": "Felix Nmecha",
        "aliases": [
          "nmecha",
          "felix nmecha"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "dutch-pl-players",
    "prompt": "Name a Dutch player who has played in the Premier League.",
    "answers": [
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy",
          "ruud van nistelrooy",
          "nistelrooy"
        ],
        "weight": 9
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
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
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "virgil van dijk",
          "dijk",
          "vvd"
        ],
        "weight": 8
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
        "label": "Jaap Stam",
        "aliases": [
          "stam",
          "jaap stam"
        ],
        "weight": 15
      },
      {
        "label": "Arjen Robben",
        "aliases": [
          "robben",
          "arjen robben"
        ],
        "weight": 16
      },
      {
        "label": "Dirk Kuyt",
        "aliases": [
          "kuyt",
          "dirk kuyt"
        ],
        "weight": 14
      },
      {
        "label": "Rafael van der Vaart",
        "aliases": [
          "van der vaart",
          "rafael van der vaart",
          "vaart"
        ],
        "weight": 18
      },
      {
        "label": "Nigel de Jong",
        "aliases": [
          "de jong",
          "nigel de jong",
          "jong"
        ],
        "weight": 21
      },
      {
        "label": "Georginio Wijnaldum",
        "aliases": [
          "wijnaldum",
          "georginio wijnaldum"
        ],
        "weight": 14
      },
      {
        "label": "Memphis Depay",
        "aliases": [
          "memphis",
          "depay",
          "memphis depay"
        ],
        "weight": 18
      },
      {
        "label": "Ryan Babel",
        "aliases": [
          "babel",
          "ryan babel"
        ],
        "weight": 24
      },
      {
        "label": "Jimmy Floyd Hasselbaink",
        "aliases": [
          "hasselbaink",
          "jimmy floyd hasselbaink"
        ],
        "weight": 16
      },
      {
        "label": "Pierre van Hooijdonk",
        "aliases": [
          "van hooijdonk",
          "pierre van hooijdonk",
          "hooijdonk"
        ],
        "weight": 25
      },
      {
        "label": "Tim Krul",
        "aliases": [
          "krul",
          "tim krul"
        ],
        "weight": 22
      },
      {
        "label": "Daley Blind",
        "aliases": [
          "blind",
          "daley blind"
        ],
        "weight": 20
      },
      {
        "label": "Cody Gakpo",
        "aliases": [
          "gakpo",
          "cody gakpo"
        ],
        "weight": 12
      },
      {
        "label": "Nathan Ake",
        "aliases": [
          "ake",
          "nathan aké",
          "nathan ake"
        ],
        "weight": 13
      },
      {
        "label": "Matthijs de Ligt",
        "aliases": [
          "de ligt",
          "matthijs de ligt",
          "ligt"
        ],
        "weight": 15
      },
      {
        "label": "Tyrell Malacia",
        "aliases": [
          "malacia",
          "tyrell malacia"
        ],
        "weight": 23
      },
      {
        "label": "Quilindschy Hartman",
        "aliases": [
          "hartman",
          "quilindschy hartman"
        ],
        "weight": 27
      },
      {
        "label": "Justin Kluivert",
        "aliases": [
          "kluivert",
          "justin kluivert"
        ],
        "weight": 26
      },
      {
        "label": "Wout Weghorst",
        "aliases": [
          "weghorst",
          "wout weghorst"
        ],
        "weight": 17
      },
      {
        "label": "Steven Bergwijn",
        "aliases": [
          "bergwijn",
          "steven bergwijn"
        ],
        "weight": 16
      },
      {
        "label": "Donny van de Beek",
        "aliases": [
          "van de beek",
          "donny van de beek",
          "beek"
        ],
        "weight": 19
      },
      {
        "label": "Edgar Davids",
        "aliases": [
          "davids",
          "edgar davids"
        ],
        "weight": 28
      },
      {
        "label": "Ruud Gullit",
        "aliases": [
          "gullit",
          "ruud gullit"
        ],
        "weight": 20
      },
      {
        "label": "Boudewijn Zenden",
        "aliases": [
          "zenden",
          "boudewijn zenden"
        ],
        "weight": 24
      },
      {
        "label": "Giovanni van Bronckhorst",
        "aliases": [
          "van bronckhorst",
          "giovanni van bronckhorst",
          "bronckhorst"
        ],
        "weight": 22
      },
      {
        "label": "Andre Ooijer",
        "aliases": [
          "ooijer",
          "andre ooijer"
        ],
        "weight": 30
      },
      {
        "label": "Wilfred Bouma",
        "aliases": [
          "bouma",
          "wilfred bouma"
        ],
        "weight": 29
      },
      {
        "label": "Ron Vlaar",
        "aliases": [
          "vlaar",
          "ron vlaar"
        ],
        "weight": 27
      },
      {
        "label": "Jeremain Lens",
        "aliases": [
          "lens",
          "jeremain lens"
        ],
        "weight": 31
      },
      {
        "label": "Vincent Janssen",
        "aliases": [
          "janssen",
          "vincent janssen"
        ],
        "weight": 28
      },
      {
        "label": "Anwar El Ghazi",
        "aliases": [
          "el ghazi",
          "anwar el ghazi",
          "ghazi"
        ],
        "weight": 26
      },
      {
        "label": "Micky van de Ven",
        "aliases": [
          "van de ven",
          "micky van de ven",
          "ven"
        ],
        "weight": 14
      },
      {
        "label": "Jan Paul van Hecke",
        "aliases": [
          "van hecke",
          "jan paul van hecke",
          "hecke"
        ],
        "weight": 25
      },
      {
        "label": "Ryan Gravenberch",
        "aliases": [
          "gravenberch",
          "ryan gravenberch"
        ],
        "weight": 15
      },
      {
        "label": "Crysencio Summerville",
        "aliases": [
          "summerville",
          "crysencio summerville"
        ],
        "weight": 21
      },
      {
        "label": "Joshua Zirkzee",
        "aliases": [
          "zirkzee",
          "joshua zirkzee"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "portuguese-pl-players",
    "prompt": "Name a Portuguese player who has played in the Premier League.",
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
        "label": "Bruno Fernandes",
        "aliases": [
          "bruno",
          "bruno fernandes",
          "fernandes"
        ],
        "weight": 9
      },
      {
        "label": "Nani",
        "aliases": [
          "nani"
        ],
        "weight": 15
      },
      {
        "label": "Jose Fonte",
        "aliases": [
          "fonte",
          "jose fonte"
        ],
        "weight": 22
      },
      {
        "label": "Joao Moutinho",
        "aliases": [
          "moutinho",
          "joao moutinho"
        ],
        "weight": 16
      },
      {
        "label": "Ricardo Carvalho",
        "aliases": [
          "carvalho",
          "ricardo carvalho"
        ],
        "weight": 18
      },
      {
        "label": "Hugo Viana",
        "aliases": [
          "viana",
          "hugo viana"
        ],
        "weight": 28
      },
      {
        "label": "Maniche",
        "aliases": [
          "maniche"
        ],
        "weight": 26
      },
      {
        "label": "Raul Meireles",
        "aliases": [
          "meireles",
          "raul meireles"
        ],
        "weight": 20
      },
      {
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo",
          "bernardo silva",
          "silva"
        ],
        "weight": 11
      },
      {
        "label": "Joao Cancelo",
        "aliases": [
          "cancelo",
          "joao cancelo"
        ],
        "weight": 14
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
        "label": "Rúben Dias",
        "aliases": [
          "ruben dias",
          "dias",
          "rúben dias"
        ],
        "weight": 10
      },
      {
        "label": "Matheus Nunes",
        "aliases": [
          "nunes",
          "matheus nunes"
        ],
        "weight": 18
      },
      {
        "label": "Pedro Neto",
        "aliases": [
          "neto",
          "pedro neto"
        ],
        "weight": 16
      },
      {
        "label": "Goncalo Guedes",
        "aliases": [
          "guedes",
          "goncalo guedes"
        ],
        "weight": 20
      },
      {
        "label": "Rui Patricio",
        "aliases": [
          "patricio",
          "rui patricio"
        ],
        "weight": 17
      },
      {
        "label": "Joao Felix",
        "aliases": [
          "felix",
          "joão felix",
          "joao felix"
        ],
        "weight": 19
      },
      {
        "label": "Ruben Neves",
        "aliases": [
          "neves",
          "rúben neves",
          "ruben neves"
        ],
        "weight": 13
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
        "label": "Nelson Semedo",
        "aliases": [
          "semedo",
          "nelson semedo"
        ],
        "weight": 21
      },
      {
        "label": "Ricardo Pereira",
        "aliases": [
          "ricardo pereira",
          "pereira"
        ],
        "weight": 20
      },
      {
        "label": "Cedric Soares",
        "aliases": [
          "cedric",
          "cedric soares",
          "soares"
        ],
        "weight": 23
      },
      {
        "label": "Diogo Dalot",
        "aliases": [
          "dalot",
          "diogo dalot"
        ],
        "weight": 14
      },
      {
        "label": "Renato Sanches",
        "aliases": [
          "sanches",
          "renato sanches"
        ],
        "weight": 24
      },
      {
        "label": "Helder Postiga",
        "aliases": [
          "postiga",
          "helder postiga"
        ],
        "weight": 27
      },
      {
        "label": "Deco",
        "aliases": [
          "deco"
        ],
        "weight": 22
      },
      {
        "label": "Paulo Ferreira",
        "aliases": [
          "paulo ferreira",
          "ferreira"
        ],
        "weight": 21
      },
      {
        "label": "Tiago",
        "aliases": [
          "tiago mendes",
          "tiago"
        ],
        "weight": 29
      },
      {
        "label": "Miguel",
        "aliases": [
          "miguel monteiro",
          "miguel"
        ],
        "weight": 30
      },
      {
        "label": "Silvestre Varela",
        "aliases": [
          "varela",
          "silvestre varela"
        ],
        "weight": 32
      },
      {
        "label": "Eder",
        "aliases": [
          "éder",
          "eder"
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
        "label": "Toti Gomes",
        "aliases": [
          "toti",
          "toti gomes",
          "gomes"
        ],
        "weight": 26
      },
      {
        "label": "Nuno Tavares",
        "aliases": [
          "nuno tavares",
          "tavares"
        ],
        "weight": 25
      },
      {
        "label": "Fábio Vieira",
        "aliases": [
          "fabio vieira",
          "fábio vieira",
          "vieira"
        ],
        "weight": 23
      },
      {
        "label": "Mateus Fernandes",
        "aliases": [
          "mateus fernandes",
          "fernandes"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "argentinian-pl-players",
    "prompt": "Name an Argentine player who has played in the Premier League.",
    "answers": [
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero",
          "kun",
          "agüero"
        ],
        "weight": 7
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez",
          "carlos tevez"
        ],
        "weight": 8
      },
      {
        "label": "Javier Mascherano",
        "aliases": [
          "mascherano",
          "javier mascherano"
        ],
        "weight": 14
      },
      {
        "label": "Pablo Zabaleta",
        "aliases": [
          "zabaleta",
          "pablo zabaleta"
        ],
        "weight": 12
      },
      {
        "label": "Nicolas Otamendi",
        "aliases": [
          "otamendi",
          "nicolas otamendi"
        ],
        "weight": 12
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria",
          "angel di maria",
          "maria",
          "angel maria"
        ],
        "weight": 9
      },
      {
        "label": "Juan Sebastian Veron",
        "aliases": [
          "veron",
          "juan sebastian veron"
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
        "label": "Gabriel Heinze",
        "aliases": [
          "heinze",
          "gabriel heinze"
        ],
        "weight": 22
      },
      {
        "label": "Fabricio Coloccini",
        "aliases": [
          "coloccini",
          "fabricio coloccini"
        ],
        "weight": 20
      },
      {
        "label": "Erik Lamela",
        "aliases": [
          "lamela",
          "erik lamela"
        ],
        "weight": 14
      },
      {
        "label": "Giovani Lo Celso",
        "aliases": [
          "lo celso",
          "giovani lo celso",
          "celso",
          "giovani celso"
        ],
        "weight": 14
      },
      {
        "label": "Emiliano Martinez",
        "aliases": [
          "martinez",
          "dibu",
          "emiliano martinez",
          "dibu martinez",
          "emi martinez"
        ],
        "weight": 10
      },
      {
        "label": "Cristian Romero",
        "aliases": [
          "romero",
          "cristian romero",
          "cuti"
        ],
        "weight": 11
      },
      {
        "label": "Alexis Mac Allister",
        "aliases": [
          "mac allister",
          "alexis mac allister",
          "allister",
          "macallister",
          "alexis allister"
        ],
        "weight": 9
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
        "weight": 8
      },
      {
        "label": "Lisandro Martinez",
        "aliases": [
          "lisandro",
          "lisandro martinez",
          "martinez",
          "licha"
        ],
        "weight": 10
      },
      {
        "label": "Julian Alvarez",
        "aliases": [
          "alvarez",
          "julian alvarez",
          "julián alvarez"
        ],
        "weight": 9
      },
      {
        "label": "Valentin Barco",
        "aliases": [
          "barco",
          "valentin barco",
          "valentín barco"
        ],
        "weight": 9
      },
      {
        "label": "Alejandro Garnacho",
        "aliases": [
          "garnacho",
          "alejandro garnacho"
        ],
        "weight": 8
      },
      {
        "label": "Facundo Buonanotte",
        "aliases": [
          "buonanotte",
          "facundo buonanotte"
        ],
        "weight": 12
      },
      {
        "label": "Julio Arca",
        "aliases": [
          "arca",
          "julio arca"
        ],
        "weight": 28
      },
      {
        "label": "Maxi Rodriguez",
        "aliases": [
          "maxi",
          "maxi rodriguez",
          "rodriguez"
        ],
        "weight": 20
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
        "label": "Mauro Zarate",
        "aliases": [
          "zarate",
          "mauro zarate"
        ],
        "weight": 26
      },
      {
        "label": "Jonas Gutierrez",
        "aliases": [
          "gutierrez",
          "jonas gutierrez"
        ],
        "weight": 24
      },
      {
        "label": "Franco Di Santo",
        "aliases": [
          "di santo",
          "franco di santo",
          "santo"
        ],
        "weight": 27
      },
      {
        "label": "Ignacio Scocco",
        "aliases": [
          "scocco",
          "ignacio scocco"
        ],
        "weight": 34
      },
      {
        "label": "Juan Pablo Angel",
        "aliases": [
          "angel",
          "juan pablo angel"
        ],
        "weight": 23
      },
      {
        "label": "Guido Carrillo",
        "aliases": [
          "carrillo",
          "guido carrillo"
        ],
        "weight": 30
      },
      {
        "label": "Manuel Lanzini",
        "aliases": [
          "lanzini",
          "manuel lanzini"
        ],
        "weight": 13
      },
      {
        "label": "Marcos Rojo",
        "aliases": [
          "rojo",
          "marcos rojo"
        ],
        "weight": 12
      },
      {
        "label": "Sergio Romero",
        "aliases": [
          "sergio romero",
          "chiquito",
          "romero"
        ],
        "weight": 19
      },
      {
        "label": "Willy Caballero",
        "aliases": [
          "caballero",
          "willy caballero"
        ],
        "weight": 21
      },
      {
        "label": "Martin Demichelis",
        "aliases": [
          "demichelis",
          "martin demichelis"
        ],
        "weight": 22
      },
      {
        "label": "Emiliano Buendia",
        "aliases": [
          "buendia",
          "emi buendia",
          "emiliano buendia",
          "buendía"
        ],
        "weight": 12
      },
      {
        "label": "Carlos Roa",
        "aliases": [
          "roa",
          "carlos roa"
        ],
        "weight": 36
      },
      {
        "label": "Claudio Yacob",
        "aliases": [
          "yacob",
          "claudio yacob"
        ],
        "weight": 31
      },
      {
        "label": "Ramiro Funes Mori",
        "aliases": [
          "funes mori",
          "ramiro funes mori",
          "mori"
        ],
        "weight": 25
      },
      {
        "label": "Nicolas Dominguez",
        "aliases": [
          "nico dominguez",
          "dominguez",
          "nicolas dominguez"
        ],
        "weight": 20
      },
      {
        "label": "Valentin Castellanos",
        "aliases": [
          "valentin castellanos",
          "castellanos"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "african-pl-players",
    "prompt": "Name an African player who has scored 50+ Premier League goals.",
    "answers": [
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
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
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 10
      },
      {
        "label": "Yakubu",
        "aliases": [
          "yakubu"
        ],
        "weight": 18
      },
      {
        "label": "Nwankwo Kanu",
        "aliases": [
          "kanu",
          "nwankwo kanu"
        ],
        "weight": 20
      },
      {
        "label": "Emmanuel Adebayor",
        "aliases": [
          "adebayor",
          "emmanuel adebayor"
        ],
        "weight": 14
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "auba",
          "pierre-emerick aubameyang"
        ],
        "weight": 12
      },
      {
        "label": "Riyad Mahrez",
        "aliases": [
          "mahrez",
          "riyad mahrez"
        ],
        "weight": 13
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "toure",
          "yaya toure"
        ],
        "weight": 22
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 99
      },
      {
        "label": "Peter Ndlovu",
        "aliases": [
          "ndlovu",
          "peter ndlovu"
        ],
        "weight": 28
      },
      {
        "label": "Mame Biram Diouf",
        "aliases": [
          "diouf",
          "mame biram diouf"
        ],
        "weight": 26
      },
      {
        "label": "Odion Ighalo",
        "aliases": [
          "ighalo",
          "odion ighalo"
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
        "label": "Wilfried Zaha",
        "aliases": [
          "zaha",
          "wilfried zaha"
        ],
        "weight": 24
      },
      {
        "label": "Nicolas Pepe",
        "aliases": [
          "pepe",
          "nicolas pepe"
        ],
        "weight": 27
      },
      {
        "label": "Obafemi Martins",
        "aliases": [
          "martins",
          "obafemi martins"
        ],
        "weight": 25
      },
      {
        "label": "Yakubu Aiyegbeni",
        "aliases": [
          "yakubu",
          "yakubu aiyegbeni",
          "aiyegbeni"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "brazil-1970",
    "prompt": "Name a player from Brazil's 1970 World Cup winning squad.",
    "answers": [
      {
        "label": "Pele",
        "aliases": [
          "pelé",
          "pele"
        ],
        "weight": 8
      },
      {
        "label": "Jairzinho",
        "aliases": [
          "jairzinho"
        ],
        "weight": 12
      },
      {
        "label": "Tostao",
        "aliases": [
          "tostão",
          "tostao"
        ],
        "weight": 16
      },
      {
        "label": "Rivelino",
        "aliases": [
          "rivelino"
        ],
        "weight": 14
      },
      {
        "label": "Gerson",
        "aliases": [
          "gerson"
        ],
        "weight": 18
      },
      {
        "label": "Carlos Alberto",
        "aliases": [
          "carlos alberto torres",
          "carlos alberto",
          "alberto"
        ],
        "weight": 10
      },
      {
        "label": "Clodoaldo",
        "aliases": [
          "clodoaldo"
        ],
        "weight": 22
      },
      {
        "label": "Piazza",
        "aliases": [
          "piazza"
        ],
        "weight": 28
      },
      {
        "label": "Britto",
        "aliases": [
          "britto"
        ],
        "weight": 32
      },
      {
        "label": "Felix",
        "aliases": [
          "felix"
        ],
        "weight": 24
      },
      {
        "label": "Everaldo",
        "aliases": [
          "everaldo"
        ],
        "weight": 30
      },
      {
        "label": "Marco Antonio",
        "aliases": [
          "marco antonio",
          "antonio"
        ],
        "weight": 29
      },
      {
        "label": "Paulo Cezar Caju",
        "aliases": [
          "caju",
          "paulo cezar caju"
        ],
        "weight": 26
      },
      {
        "label": "Edu",
        "aliases": [
          "edu"
        ],
        "weight": 27
      },
      {
        "label": "Roberto",
        "aliases": [
          "roberto"
        ],
        "weight": 34
      },
      {
        "label": "Fontana",
        "aliases": [
          "fontana"
        ],
        "weight": 36
      },
      {
        "label": "Zé Maria",
        "aliases": [
          "ze maria",
          "zé maria",
          "maria"
        ],
        "weight": 33
      },
      {
        "label": "Baldocchi",
        "aliases": [
          "baldocchi"
        ],
        "weight": 35
      }
    ]
  },
  {
    "id": "argentina-1986",
    "prompt": "Name a player from Argentina's 1986 World Cup winning squad.",
    "answers": [
      {
        "label": "Diego Maradona",
        "aliases": [
          "maradona",
          "diego maradona"
        ],
        "weight": 8
      },
      {
        "label": "Jorge Burruchaga",
        "aliases": [
          "burruchaga",
          "jorge burruchaga"
        ],
        "weight": 14
      },
      {
        "label": "Jorge Valdano",
        "aliases": [
          "valdano",
          "jorge valdano"
        ],
        "weight": 16
      },
      {
        "label": "Oscar Ruggeri",
        "aliases": [
          "ruggeri",
          "oscar ruggeri"
        ],
        "weight": 18
      },
      {
        "label": "Nery Pumpido",
        "aliases": [
          "pumpido",
          "nery pumpido"
        ],
        "weight": 22
      },
      {
        "label": "Jose Luis Brown",
        "aliases": [
          "brown",
          "jose luis brown"
        ],
        "weight": 24
      },
      {
        "label": "Jose Luis Cuciuffo",
        "aliases": [
          "cuciuffo",
          "jose luis cuciuffo"
        ],
        "weight": 28
      },
      {
        "label": "Julio Olarticoechea",
        "aliases": [
          "olarticoechea",
          "julio olarticoechea"
        ],
        "weight": 26
      },
      {
        "label": "Sergio Batista",
        "aliases": [
          "batista",
          "sergio batista"
        ],
        "weight": 20
      },
      {
        "label": "Ricardo Giusti",
        "aliases": [
          "giusti",
          "ricardo giusti"
        ],
        "weight": 25
      },
      {
        "label": "Hector Enrique",
        "aliases": [
          "enrique",
          "hector enrique"
        ],
        "weight": 30
      },
      {
        "label": "Carlos Tapia",
        "aliases": [
          "tapia",
          "carlos tapia"
        ],
        "weight": 34
      },
      {
        "label": "Pedro Pasculli",
        "aliases": [
          "pasculli",
          "pedro pasculli"
        ],
        "weight": 32
      },
      {
        "label": "Nestor Clausen",
        "aliases": [
          "clausen",
          "nestor clausen"
        ],
        "weight": 29
      },
      {
        "label": "Marcelo Trobbiani",
        "aliases": [
          "trobbiani",
          "marcelo trobbiani"
        ],
        "weight": 33
      },
      {
        "label": "Luis Islas",
        "aliases": [
          "islas",
          "luis islas"
        ],
        "weight": 31
      },
      {
        "label": "Daniel Passarella",
        "aliases": [
          "passarella",
          "daniel passarella"
        ],
        "weight": 19
      }
    ]
  },
  {
    "id": "germany-1990",
    "prompt": "Name a player from West Germany's 1990 World Cup winning squad.",
    "answers": [
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus"
        ],
        "weight": 8
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "klinsmann",
          "jurgen klinsmann"
        ],
        "weight": 10
      },
      {
        "label": "Rudi Voller",
        "aliases": [
          "voller",
          "rudi voller"
        ],
        "weight": 12
      },
      {
        "label": "Andreas Brehme",
        "aliases": [
          "brehme",
          "andreas brehme"
        ],
        "weight": 14
      },
      {
        "label": "Bodo Illgner",
        "aliases": [
          "illgner",
          "bodo illgner"
        ],
        "weight": 18
      },
      {
        "label": "Guido Buchwald",
        "aliases": [
          "buchwald",
          "guido buchwald"
        ],
        "weight": 20
      },
      {
        "label": "Jurgen Kohler",
        "aliases": [
          "kohler",
          "jurgen kohler"
        ],
        "weight": 16
      },
      {
        "label": "Thomas Hassler",
        "aliases": [
          "hassler",
          "thomas hassler"
        ],
        "weight": 22
      },
      {
        "label": "Pierre Littbarski",
        "aliases": [
          "littbarski",
          "pierre littbarski"
        ],
        "weight": 24
      },
      {
        "label": "Andreas Moller",
        "aliases": [
          "moller",
          "andreas moller"
        ],
        "weight": 26
      },
      {
        "label": "Stefan Reuter",
        "aliases": [
          "reuter",
          "stefan reuter"
        ],
        "weight": 28
      },
      {
        "label": "Klaus Augenthaler",
        "aliases": [
          "augenthaler",
          "klaus augenthaler"
        ],
        "weight": 25
      },
      {
        "label": "Thomas Berthold",
        "aliases": [
          "berthold",
          "thomas berthold"
        ],
        "weight": 30
      },
      {
        "label": "Uwe Bein",
        "aliases": [
          "bein",
          "uwe bein"
        ],
        "weight": 32
      },
      {
        "label": "Karl-Heinz Riedle",
        "aliases": [
          "riedle",
          "karl-heinz riedle"
        ],
        "weight": 27
      },
      {
        "label": "Olaf Thon",
        "aliases": [
          "thon",
          "olaf thon"
        ],
        "weight": 29
      },
      {
        "label": "Gunter Hermann",
        "aliases": [
          "hermann",
          "gunter hermann"
        ],
        "weight": 34
      },
      {
        "label": "Paul Steiner",
        "aliases": [
          "steiner",
          "paul steiner"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "italy-1982",
    "prompt": "Name a player from Italy's 1982 World Cup winning squad.",
    "answers": [
      {
        "label": "Paolo Rossi",
        "aliases": [
          "rossi",
          "paolo rossi"
        ],
        "weight": 8
      },
      {
        "label": "Dino Zoff",
        "aliases": [
          "zoff",
          "dino zoff"
        ],
        "weight": 10
      },
      {
        "label": "Marco Tardelli",
        "aliases": [
          "tardelli",
          "marco tardelli"
        ],
        "weight": 14
      },
      {
        "label": "Gaetano Scirea",
        "aliases": [
          "scirea",
          "gaetano scirea"
        ],
        "weight": 16
      },
      {
        "label": "Claudio Gentile",
        "aliases": [
          "gentile",
          "claudio gentile"
        ],
        "weight": 18
      },
      {
        "label": "Antonio Cabrini",
        "aliases": [
          "cabrini",
          "antonio cabrini"
        ],
        "weight": 20
      },
      {
        "label": "Bruno Conti",
        "aliases": [
          "conti",
          "bruno conti"
        ],
        "weight": 22
      },
      {
        "label": "Giancarlo Antognoni",
        "aliases": [
          "antognoni",
          "giancarlo antognoni"
        ],
        "weight": 24
      },
      {
        "label": "Francesco Graziani",
        "aliases": [
          "graziani",
          "francesco graziani"
        ],
        "weight": 26
      },
      {
        "label": "Alessandro Altobelli",
        "aliases": [
          "altobelli",
          "alessandro altobelli"
        ],
        "weight": 19
      },
      {
        "label": "Gabriele Oriali",
        "aliases": [
          "oriali",
          "gabriele oriali"
        ],
        "weight": 28
      },
      {
        "label": "Giuseppe Bergomi",
        "aliases": [
          "bergomi",
          "giuseppe bergomi"
        ],
        "weight": 17
      },
      {
        "label": "Fulvio Collovati",
        "aliases": [
          "collovati",
          "fulvio collovati"
        ],
        "weight": 30
      },
      {
        "label": "Pietro Vierchowod",
        "aliases": [
          "vierchowod",
          "pietro vierchowod"
        ],
        "weight": 29
      },
      {
        "label": "Franco Causio",
        "aliases": [
          "causio",
          "franco causio"
        ],
        "weight": 32
      },
      {
        "label": "Ivano Bordon",
        "aliases": [
          "bordon",
          "ivano bordon"
        ],
        "weight": 31
      },
      {
        "label": "Giuseppe Dossena",
        "aliases": [
          "dossena",
          "giuseppe dossena"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "chelsea-2012-ucl",
    "prompt": "Name a player from Chelsea's 2012 Champions League winning squad.",
    "answers": [
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 8
      },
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
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 18
      },
      {
        "label": "Ramires",
        "aliases": [
          "ramires"
        ],
        "weight": 20
      },
      {
        "label": "Salomon Kalou",
        "aliases": [
          "kalou",
          "salomon kalou"
        ],
        "weight": 24
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 22
      },
      {
        "label": "Branislav Ivanovic",
        "aliases": [
          "ivanovic",
          "branislav ivanovic"
        ],
        "weight": 19
      },
      {
        "label": "David Luiz",
        "aliases": [
          "luiz",
          "david luiz"
        ],
        "weight": 21
      },
      {
        "label": "Gary Cahill",
        "aliases": [
          "cahill",
          "gary cahill"
        ],
        "weight": 23
      },
      {
        "label": "John Obi Mikel",
        "aliases": [
          "mikel",
          "john obi mikel"
        ],
        "weight": 25
      },
      {
        "label": "Florent Malouda",
        "aliases": [
          "malouda",
          "florent malouda"
        ],
        "weight": 27
      },
      {
        "label": "Raul Meireles",
        "aliases": [
          "meireles",
          "raul meireles"
        ],
        "weight": 29
      },
      {
        "label": "Jose Bosingwa",
        "aliases": [
          "bosingwa",
          "jose bosingwa"
        ],
        "weight": 30
      },
      {
        "label": "Paulo Ferreira",
        "aliases": [
          "ferreira",
          "paulo ferreira"
        ],
        "weight": 32
      },
      {
        "label": "Ryan Bertrand",
        "aliases": [
          "bertrand",
          "ryan bertrand"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "bayern-2013-ucl",
    "prompt": "Name a player from Bayern Munich's 2013 Champions League winning squad.",
    "answers": [
      {
        "label": "Arjen Robben",
        "aliases": [
          "robben",
          "arjen robben"
        ],
        "weight": 8
      },
      {
        "label": "Franck Ribery",
        "aliases": [
          "ribery",
          "franck ribery"
        ],
        "weight": 10
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller",
          "thomas muller"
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
        "label": "Mario Mandzukic",
        "aliases": [
          "mandzukic",
          "mario mandzukic"
        ],
        "weight": 18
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
        "label": "Javi Martinez",
        "aliases": [
          "martinez",
          "javi martinez"
        ],
        "weight": 20
      },
      {
        "label": "Dante",
        "aliases": [
          "dante"
        ],
        "weight": 26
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
        "label": "Toni Kroos",
        "aliases": [
          "kroos",
          "toni kroos"
        ],
        "weight": 15
      },
      {
        "label": "Luiz Gustavo",
        "aliases": [
          "gustavo",
          "luiz gustavo"
        ],
        "weight": 28
      },
      {
        "label": "Rafinha",
        "aliases": [
          "rafinha"
        ],
        "weight": 30
      },
      {
        "label": "Holger Badstuber",
        "aliases": [
          "badstuber",
          "holger badstuber"
        ],
        "weight": 32
      },
      {
        "label": "Jerome Boateng",
        "aliases": [
          "boateng",
          "jerome boateng"
        ],
        "weight": 21
      },
      {
        "label": "Xherdan Shaqiri",
        "aliases": [
          "shaqiri",
          "xherdan shaqiri"
        ],
        "weight": 24
      },
      {
        "label": "Claudio Pizarro",
        "aliases": [
          "pizarro",
          "claudio pizarro"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "barca-2009-ucl",
    "prompt": "Name a player from Barcelona's 2009 Champions League winning squad.",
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
        "weight": 12
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 14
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
        "label": "Carles Puyol",
        "aliases": [
          "puyol",
          "carles puyol"
        ],
        "weight": 15
      },
      {
        "label": "Gerard Pique",
        "aliases": [
          "pique",
          "gerard pique"
        ],
        "weight": 18
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "valdes",
          "victor valdes"
        ],
        "weight": 20
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "toure",
          "yaya toure"
        ],
        "weight": 22
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "busquets",
          "sergio busquets"
        ],
        "weight": 17
      },
      {
        "label": "Dani Alves",
        "aliases": [
          "alves",
          "dani alves"
        ],
        "weight": 19
      },
      {
        "label": "Eric Abidal",
        "aliases": [
          "abidal",
          "eric abidal"
        ],
        "weight": 24
      },
      {
        "label": "Seydou Keita",
        "aliases": [
          "keita",
          "seydou keita"
        ],
        "weight": 26
      },
      {
        "label": "Pedro",
        "aliases": [
          "pedro"
        ],
        "weight": 21
      },
      {
        "label": "Rafael Marquez",
        "aliases": [
          "marquez",
          "rafael marquez"
        ],
        "weight": 28
      },
      {
        "label": "Alexander Hleb",
        "aliases": [
          "hleb",
          "alexander hleb"
        ],
        "weight": 32
      },
      {
        "label": "Sylvinho",
        "aliases": [
          "sylvinho"
        ],
        "weight": 30
      },
      {
        "label": "Martin Caceres",
        "aliases": [
          "caceres",
          "martin caceres"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "man-city-2023-ucl",
    "prompt": "Name a player from Manchester City's 2023 Champions League winning squad.",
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
        "weight": 10
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodri"
        ],
        "weight": 12
      },
      {
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo",
          "bernardo silva",
          "silva"
        ],
        "weight": 14
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden",
          "phil foden"
        ],
        "weight": 13
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish",
          "jack grealish"
        ],
        "weight": 18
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
        "label": "Ederson",
        "aliases": [
          "ederson"
        ],
        "weight": 20
      },
      {
        "label": "Ruben Dias",
        "aliases": [
          "dias",
          "ruben dias"
        ],
        "weight": 17
      },
      {
        "label": "John Stones",
        "aliases": [
          "stones",
          "john stones"
        ],
        "weight": 19
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "walker",
          "kyle walker"
        ],
        "weight": 22
      },
      {
        "label": "Manuel Akanji",
        "aliases": [
          "akanji",
          "manuel akanji"
        ],
        "weight": 26
      },
      {
        "label": "Nathan Ake",
        "aliases": [
          "ake",
          "nathan ake"
        ],
        "weight": 24
      },
      {
        "label": "Rico Lewis",
        "aliases": [
          "lewis",
          "rico lewis"
        ],
        "weight": 30
      },
      {
        "label": "Julian Alvarez",
        "aliases": [
          "alvarez",
          "julian alvarez"
        ],
        "weight": 15
      },
      {
        "label": "Riyad Mahrez",
        "aliases": [
          "mahrez",
          "riyad mahrez"
        ],
        "weight": 21
      },
      {
        "label": "Cole Palmer",
        "aliases": [
          "palmer",
          "cole palmer"
        ],
        "weight": 28
      },
      {
        "label": "Kalvin Phillips",
        "aliases": [
          "phillips",
          "kalvin phillips"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "pl-clubs-ever",
    "prompt": "Name a club that has played in the Premier League.",
    "answers": [
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 8
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 10
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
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
        "weight": 11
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
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 14
      },
      {
        "label": "Everton",
        "aliases": [
          "everton"
        ],
        "weight": 16
      },
      {
        "label": "Newcastle United",
        "aliases": [
          "newcastle",
          "newcastle united",
          "united"
        ],
        "weight": 15
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa",
          "aston villa"
        ],
        "weight": 17
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham",
          "west ham united",
          "united"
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
        "label": "Southampton",
        "aliases": [
          "southampton"
        ],
        "weight": 22
      },
      {
        "label": "Leeds United",
        "aliases": [
          "leeds",
          "leeds united",
          "united"
        ],
        "weight": 19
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
        "label": "Norwich City",
        "aliases": [
          "norwich",
          "norwich city",
          "city"
        ],
        "weight": 26
      },
      {
        "label": "Burnley",
        "aliases": [
          "burnley"
        ],
        "weight": 23
      },
      {
        "label": "Watford",
        "aliases": [
          "watford"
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
        "weight": 27
      },
      {
        "label": "Bournemouth",
        "aliases": [
          "bournemouth"
        ],
        "weight": 25
      },
      {
        "label": "Brentford",
        "aliases": [
          "brentford"
        ],
        "weight": 21
      }
    ]
  },
  {
    "id": "laliga-clubs-ever",
    "prompt": "Name a club that has played in La Liga.",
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
        "weight": 9
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atletico madrid",
          "madrid"
        ],
        "weight": 10
      },
      {
        "label": "Sevilla",
        "aliases": [
          "sevilla"
        ],
        "weight": 14
      },
      {
        "label": "Valencia",
        "aliases": [
          "valencia"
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
        "weight": 16
      },
      {
        "label": "Real Sociedad",
        "aliases": [
          "sociedad",
          "real sociedad"
        ],
        "weight": 18
      },
      {
        "label": "Real Betis",
        "aliases": [
          "betis",
          "real betis"
        ],
        "weight": 20
      },
      {
        "label": "Villarreal",
        "aliases": [
          "villarreal"
        ],
        "weight": 17
      },
      {
        "label": "Espanyol",
        "aliases": [
          "espanyol"
        ],
        "weight": 24
      },
      {
        "label": "Osasuna",
        "aliases": [
          "osasuna"
        ],
        "weight": 26
      },
      {
        "label": "Celta Vigo",
        "aliases": [
          "celta",
          "celta vigo",
          "vigo"
        ],
        "weight": 22
      },
      {
        "label": "Getafe",
        "aliases": [
          "getafe"
        ],
        "weight": 28
      },
      {
        "label": "Mallorca",
        "aliases": [
          "mallorca"
        ],
        "weight": 27
      },
      {
        "label": "Levante",
        "aliases": [
          "levante"
        ],
        "weight": 30
      },
      {
        "label": "Rayo Vallecano",
        "aliases": [
          "rayo",
          "rayo vallecano",
          "vallecano"
        ],
        "weight": 25
      },
      {
        "label": "Deportivo La Coruna",
        "aliases": [
          "deportivo",
          "deportivo la coruna",
          "coruna"
        ],
        "weight": 23
      },
      {
        "label": "Sporting Gijon",
        "aliases": [
          "gijon",
          "sporting gijon"
        ],
        "weight": 32
      },
      {
        "label": "Zaragoza",
        "aliases": [
          "zaragoza"
        ],
        "weight": 29
      },
      {
        "label": "Valladolid",
        "aliases": [
          "valladolid"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "seriea-clubs-ever",
    "prompt": "Name a club that has played in Serie A.",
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
        "weight": 9
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan",
          "ac milan"
        ],
        "weight": 10
      },
      {
        "label": "Roma",
        "aliases": [
          "roma"
        ],
        "weight": 14
      },
      {
        "label": "Lazio",
        "aliases": [
          "lazio"
        ],
        "weight": 16
      },
      {
        "label": "Napoli",
        "aliases": [
          "napoli"
        ],
        "weight": 12
      },
      {
        "label": "Fiorentina",
        "aliases": [
          "fiorentina"
        ],
        "weight": 18
      },
      {
        "label": "Atalanta",
        "aliases": [
          "atalanta"
        ],
        "weight": 20
      },
      {
        "label": "Torino",
        "aliases": [
          "torino"
        ],
        "weight": 22
      },
      {
        "label": "Bologna",
        "aliases": [
          "bologna"
        ],
        "weight": 24
      },
      {
        "label": "Sampdoria",
        "aliases": [
          "sampdoria"
        ],
        "weight": 26
      },
      {
        "label": "Genoa",
        "aliases": [
          "genoa"
        ],
        "weight": 28
      },
      {
        "label": "Udinese",
        "aliases": [
          "udinese"
        ],
        "weight": 25
      },
      {
        "label": "Cagliari",
        "aliases": [
          "cagliari"
        ],
        "weight": 27
      },
      {
        "label": "Hellas Verona",
        "aliases": [
          "verona",
          "hellas verona"
        ],
        "weight": 29
      },
      {
        "label": "Parma",
        "aliases": [
          "parma"
        ],
        "weight": 21
      },
      {
        "label": "Palermo",
        "aliases": [
          "palermo"
        ],
        "weight": 30
      },
      {
        "label": "Catania",
        "aliases": [
          "catania"
        ],
        "weight": 34
      },
      {
        "label": "Siena",
        "aliases": [
          "siena"
        ],
        "weight": 36
      },
      {
        "label": "Chievo",
        "aliases": [
          "chievo"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "bundesliga-clubs-ever",
    "prompt": "Name a club that has played in the Bundesliga.",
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
        "weight": 10
      },
      {
        "label": "Bayer Leverkusen",
        "aliases": [
          "leverkusen",
          "bayer leverkusen"
        ],
        "weight": 12
      },
      {
        "label": "RB Leipzig",
        "aliases": [
          "leipzig",
          "rb leipzig"
        ],
        "weight": 16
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
        "label": "Schalke 04",
        "aliases": [
          "schalke",
          "schalke 04"
        ],
        "weight": 14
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
        "label": "Eintracht Frankfurt",
        "aliases": [
          "frankfurt",
          "eintracht frankfurt"
        ],
        "weight": 19
      },
      {
        "label": "Wolfsburg",
        "aliases": [
          "wolfsburg"
        ],
        "weight": 21
      },
      {
        "label": "Hoffenheim",
        "aliases": [
          "hoffenheim"
        ],
        "weight": 28
      },
      {
        "label": "Freiburg",
        "aliases": [
          "freiburg"
        ],
        "weight": 26
      },
      {
        "label": "Mainz",
        "aliases": [
          "mainz"
        ],
        "weight": 30
      },
      {
        "label": "Augsburg",
        "aliases": [
          "augsburg"
        ],
        "weight": 32
      },
      {
        "label": "Hertha BSC",
        "aliases": [
          "hertha",
          "hertha bsc",
          "bsc"
        ],
        "weight": 25
      },
      {
        "label": "FC Koln",
        "aliases": [
          "koln",
          "cologne",
          "fc koln"
        ],
        "weight": 23
      },
      {
        "label": "Union Berlin",
        "aliases": [
          "union",
          "union berlin",
          "berlin"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "super-copa-winner",
    "prompt": "Name a club that has won the Spanish Supercopa.",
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
        "weight": 9
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atletico madrid",
          "madrid"
        ],
        "weight": 14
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
        "label": "Deportivo La Coruna",
        "aliases": [
          "deportivo",
          "deportivo la coruna",
          "coruna"
        ],
        "weight": 24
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
        "label": "Real Sociedad",
        "aliases": [
          "sociedad",
          "real sociedad"
        ],
        "weight": 22
      },
      {
        "label": "Zaragoza",
        "aliases": [
          "zaragoza"
        ],
        "weight": 28
      },
      {
        "label": "Espanyol",
        "aliases": [
          "espanyol"
        ],
        "weight": 30
      },
      {
        "label": "Mallorca",
        "aliases": [
          "mallorca"
        ],
        "weight": 29
      },
      {
        "label": "Real Betis",
        "aliases": [
          "betis",
          "real betis"
        ],
        "weight": 26
      },
      {
        "label": "Villarreal",
        "aliases": [
          "villarreal"
        ],
        "weight": 27
      },
      {
        "label": "Osasuna",
        "aliases": [
          "osasuna"
        ],
        "weight": 32
      },
      {
        "label": "Celta Vigo",
        "aliases": [
          "celta",
          "celta vigo",
          "vigo"
        ],
        "weight": 34
      },
      {
        "label": "Sporting Gijon",
        "aliases": [
          "gijon",
          "sporting gijon"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "trophee-champions-winner",
    "prompt": "Name a club that has won the Trophée des Champions.",
    "answers": [
      {
        "label": "Paris Saint-Germain",
        "aliases": [
          "psg",
          "paris saint-germain",
          "saint-germain"
        ],
        "weight": 8
      },
      {
        "label": "Lyon",
        "aliases": [
          "ol",
          "lyon"
        ],
        "weight": 12
      },
      {
        "label": "Monaco",
        "aliases": [
          "monaco"
        ],
        "weight": 14
      },
      {
        "label": "Marseille",
        "aliases": [
          "om",
          "marseille"
        ],
        "weight": 16
      },
      {
        "label": "Nantes",
        "aliases": [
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
        "weight": 26
      },
      {
        "label": "Lille",
        "aliases": [
          "lille"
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
        "label": "Rennes",
        "aliases": [
          "rennes"
        ],
        "weight": 20
      },
      {
        "label": "Montpellier",
        "aliases": [
          "montpellier"
        ],
        "weight": 30
      },
      {
        "label": "Reims",
        "aliases": [
          "reims"
        ],
        "weight": 32
      },
      {
        "label": "Nice",
        "aliases": [
          "nice"
        ],
        "weight": 27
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
      },
      {
        "label": "Lens",
        "aliases": [
          "lens"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "dfb-ligapokal",
    "prompt": "Name a club that has won the DFL-Supercup / German Supercup.",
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
        "weight": 10
      },
      {
        "label": "Schalke 04",
        "aliases": [
          "schalke",
          "schalke 04"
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
        "label": "VfB Stuttgart",
        "aliases": [
          "stuttgart",
          "vfb stuttgart"
        ],
        "weight": 22
      },
      {
        "label": "Hamburger SV",
        "aliases": [
          "hamburg",
          "hamburger sv"
        ],
        "weight": 24
      },
      {
        "label": "Borussia Monchengladbach",
        "aliases": [
          "gladbach",
          "borussia monchengladbach",
          "monchengladbach"
        ],
        "weight": 26
      },
      {
        "label": "Kaiserslautern",
        "aliases": [
          "kaiserslautern"
        ],
        "weight": 28
      },
      {
        "label": "Eintracht Frankfurt",
        "aliases": [
          "frankfurt",
          "eintracht frankfurt"
        ],
        "weight": 16
      },
      {
        "label": "RB Leipzig",
        "aliases": [
          "leipzig",
          "rb leipzig"
        ],
        "weight": 14
      },
      {
        "label": "Bayer Leverkusen",
        "aliases": [
          "leverkusen",
          "bayer leverkusen"
        ],
        "weight": 12
      },
      {
        "label": "Wolfsburg",
        "aliases": [
          "wolfsburg"
        ],
        "weight": 27
      },
      {
        "label": "FC Koln",
        "aliases": [
          "koln",
          "fc koln"
        ],
        "weight": 30
      },
      {
        "label": "Nurnberg",
        "aliases": [
          "nuremberg",
          "nurnberg"
        ],
        "weight": 32
      },
      {
        "label": "Hannover 96",
        "aliases": [
          "hannover",
          "hannover 96"
        ],
        "weight": 34
      },
      {
        "label": "Mainz",
        "aliases": [
          "mainz"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "community-shield-winner",
    "prompt": "Name a club that has won the FA Community Shield.",
    "answers": [
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "manchester united",
          "united"
        ],
        "weight": 8
      },
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 10
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 12
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 14
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "manchester city",
          "city"
        ],
        "weight": 11
      },
      {
        "label": "Everton",
        "aliases": [
          "everton"
        ],
        "weight": 22
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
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
        "label": "Leeds United",
        "aliases": [
          "leeds",
          "leeds united",
          "united"
        ],
        "weight": 24
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa",
          "aston villa"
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
        "weight": 28
      },
      {
        "label": "Portsmouth",
        "aliases": [
          "portsmouth"
        ],
        "weight": 32
      },
      {
        "label": "Newcastle United",
        "aliases": [
          "newcastle",
          "newcastle united",
          "united"
        ],
        "weight": 25
      },
      {
        "label": "Wolverhampton Wanderers",
        "aliases": [
          "wolves",
          "wolverhampton wanderers",
          "wanderers"
        ],
        "weight": 30
      },
      {
        "label": "West Bromwich Albion",
        "aliases": [
          "west brom",
          "west bromwich albion",
          "albion"
        ],
        "weight": 34
      },
      {
        "label": "Sunderland",
        "aliases": [
          "sunderland"
        ],
        "weight": 33
      },
      {
        "label": "Burnley",
        "aliases": [
          "burnley"
        ],
        "weight": 35
      },
      {
        "label": "Derby County",
        "aliases": [
          "derby",
          "derby county",
          "county"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "italian-supercoppa",
    "prompt": "Name a club that has won the Italian Supercoppa.",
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
        "weight": 12
      },
      {
        "label": "Roma",
        "aliases": [
          "roma"
        ],
        "weight": 16
      },
      {
        "label": "Lazio",
        "aliases": [
          "lazio"
        ],
        "weight": 14
      },
      {
        "label": "Napoli",
        "aliases": [
          "napoli"
        ],
        "weight": 18
      },
      {
        "label": "Fiorentina",
        "aliases": [
          "fiorentina"
        ],
        "weight": 24
      },
      {
        "label": "Sampdoria",
        "aliases": [
          "sampdoria"
        ],
        "weight": 26
      },
      {
        "label": "Parma",
        "aliases": [
          "parma"
        ],
        "weight": 22
      },
      {
        "label": "Torino",
        "aliases": [
          "torino"
        ],
        "weight": 28
      },
      {
        "label": "Bologna",
        "aliases": [
          "bologna"
        ],
        "weight": 30
      },
      {
        "label": "Atalanta",
        "aliases": [
          "atalanta"
        ],
        "weight": 27
      },
      {
        "label": "Genoa",
        "aliases": [
          "genoa"
        ],
        "weight": 34
      },
      {
        "label": "Cagliari",
        "aliases": [
          "cagliari"
        ],
        "weight": 36
      },
      {
        "label": "Hellas Verona",
        "aliases": [
          "verona",
          "hellas verona"
        ],
        "weight": 32
      },
      {
        "label": "Udinese",
        "aliases": [
          "udinese"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "portuguese-cup-winner",
    "prompt": "Name a club that has won the Taca de Portugal.",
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
          "porto"
        ],
        "weight": 10
      },
      {
        "label": "Sporting CP",
        "aliases": [
          "sporting",
          "sporting cp"
        ],
        "weight": 12
      },
      {
        "label": "Boavista",
        "aliases": [
          "boavista"
        ],
        "weight": 22
      },
      {
        "label": "Vitoria de Guimaraes",
        "aliases": [
          "guimaraes",
          "vitoria de guimaraes"
        ],
        "weight": 24
      },
      {
        "label": "Braga",
        "aliases": [
          "braga"
        ],
        "weight": 18
      },
      {
        "label": "Belemenses",
        "aliases": [
          "belenenses",
          "belemenses"
        ],
        "weight": 28
      },
      {
        "label": "Academica",
        "aliases": [
          "academica"
        ],
        "weight": 30
      },
      {
        "label": "Maritimo",
        "aliases": [
          "maritimo"
        ],
        "weight": 32
      },
      {
        "label": "Setubal",
        "aliases": [
          "vitoria setubal",
          "setubal"
        ],
        "weight": 26
      },
      {
        "label": "Rio Ave",
        "aliases": [
          "rio ave",
          "ave"
        ],
        "weight": 34
      },
      {
        "label": "Estoril",
        "aliases": [
          "estoril"
        ],
        "weight": 36
      },
      {
        "label": "Nacional",
        "aliases": [
          "nacional"
        ],
        "weight": 33
      },
      {
        "label": "Arouca",
        "aliases": [
          "arouca"
        ],
        "weight": 38
      },
      {
        "label": "Moreirense",
        "aliases": [
          "moreirense"
        ],
        "weight": 35
      },
      {
        "label": "Famalicao",
        "aliases": [
          "famalicao"
        ],
        "weight": 37
      }
    ]
  },
  {
    "id": "dutch-cup-winner",
    "prompt": "Name a club that has won the KNVB Cup.",
    "answers": [
      {
        "label": "Ajax",
        "aliases": [
          "ajax"
        ],
        "weight": 8
      },
      {
        "label": "Feyenoord",
        "aliases": [
          "feyenoord"
        ],
        "weight": 10
      },
      {
        "label": "PSV Eindhoven",
        "aliases": [
          "psv",
          "psv eindhoven",
          "eindhoven"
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
        "weight": 16
      },
      {
        "label": "FC Utrecht",
        "aliases": [
          "utrecht",
          "fc utrecht"
        ],
        "weight": 20
      },
      {
        "label": "FC Twente",
        "aliases": [
          "twente",
          "fc twente"
        ],
        "weight": 22
      },
      {
        "label": "Roda JC",
        "aliases": [
          "roda",
          "roda jc"
        ],
        "weight": 28
      },
      {
        "label": "Sparta Rotterdam",
        "aliases": [
          "sparta",
          "sparta rotterdam",
          "rotterdam"
        ],
        "weight": 30
      },
      {
        "label": "NEC Nijmegen",
        "aliases": [
          "nec",
          "nec nijmegen",
          "nijmegen"
        ],
        "weight": 26
      },
      {
        "label": "Heerenveen",
        "aliases": [
          "heerenveen"
        ],
        "weight": 24
      },
      {
        "label": "Groningen",
        "aliases": [
          "groningen"
        ],
        "weight": 32
      },
      {
        "label": "Willem II",
        "aliases": [
          "willem ii"
        ],
        "weight": 29
      },
      {
        "label": "Vitesse",
        "aliases": [
          "vitesse"
        ],
        "weight": 27
      },
      {
        "label": "PEC Zwolle",
        "aliases": [
          "zwolle",
          "pec zwolle"
        ],
        "weight": 25
      },
      {
        "label": "Excelsior",
        "aliases": [
          "excelsior"
        ],
        "weight": 36
      },
      {
        "label": "ADO Den Haag",
        "aliases": [
          "den haag",
          "ado den haag",
          "haag"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "scottish-league-cup",
    "prompt": "Name a club that has won the Scottish League Cup.",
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
        "weight": 16
      },
      {
        "label": "Hearts",
        "aliases": [
          "hearts"
        ],
        "weight": 18
      },
      {
        "label": "Hibernian",
        "aliases": [
          "hibs",
          "hibernian"
        ],
        "weight": 20
      },
      {
        "label": "Dundee",
        "aliases": [
          "dundee"
        ],
        "weight": 26
      },
      {
        "label": "Dundee United",
        "aliases": [
          "dundee utd",
          "dundee united",
          "united"
        ],
        "weight": 22
      },
      {
        "label": "Motherwell",
        "aliases": [
          "motherwell"
        ],
        "weight": 28
      },
      {
        "label": "East Fife",
        "aliases": [
          "east fife",
          "fife"
        ],
        "weight": 32
      },
      {
        "label": "Partick Thistle",
        "aliases": [
          "partick",
          "partick thistle",
          "thistle"
        ],
        "weight": 30
      },
      {
        "label": "Livingston",
        "aliases": [
          "livingston"
        ],
        "weight": 29
      },
      {
        "label": "Raith Rovers",
        "aliases": [
          "raith",
          "raith rovers",
          "rovers"
        ],
        "weight": 31
      },
      {
        "label": "St Johnstone",
        "aliases": [
          "st johnstone",
          "johnstone"
        ],
        "weight": 24
      },
      {
        "label": "Kilmarnock",
        "aliases": [
          "kilmarnock"
        ],
        "weight": 27
      },
      {
        "label": "Dunfermline",
        "aliases": [
          "dunfermline"
        ],
        "weight": 33
      },
      {
        "label": "Ross County",
        "aliases": [
          "ross county",
          "county"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "juventus-seriea-winner",
    "prompt": "Name a player who has won Serie A with Juventus.",
    "answers": [
      {
        "label": "Alessandro Del Piero",
        "aliases": [
          "del piero",
          "alessandro del piero",
          "piero"
        ],
        "weight": 8
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon",
          "gianluigi buffon"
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
        "label": "David Trezeguet",
        "aliases": [
          "trezeguet",
          "david trezeguet"
        ],
        "weight": 18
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
        "label": "Ciro Ferrara",
        "aliases": [
          "ferrara",
          "ciro ferrara"
        ],
        "weight": 24
      },
      {
        "label": "Lilian Thuram",
        "aliases": [
          "thuram",
          "lilian thuram"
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
        "label": "Giorgio Chiellini",
        "aliases": [
          "chiellini",
          "giorgio chiellini"
        ],
        "weight": 15
      },
      {
        "label": "Leonardo Bonucci",
        "aliases": [
          "bonucci",
          "leonardo bonucci"
        ],
        "weight": 17
      },
      {
        "label": "Claudio Marchisio",
        "aliases": [
          "marchisio",
          "claudio marchisio"
        ],
        "weight": 26
      },
      {
        "label": "Arturo Vidal",
        "aliases": [
          "vidal",
          "arturo vidal"
        ],
        "weight": 23
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "pogba",
          "paul pogba"
        ],
        "weight": 19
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
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain",
          "gonzalo higuain"
        ],
        "weight": 25
      },
      {
        "label": "Paulo Dybala",
        "aliases": [
          "dybala",
          "paulo dybala"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "inter-seriea-winner",
    "prompt": "Name a player who has won Serie A with Inter Milan.",
    "answers": [
      {
        "label": "Javier Zanetti",
        "aliases": [
          "zanetti",
          "javier zanetti"
        ],
        "weight": 10
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo"
        ],
        "weight": 14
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
        "label": "Adriano",
        "aliases": [
          "adriano"
        ],
        "weight": 20
      },
      {
        "label": "Esteban Cambiasso",
        "aliases": [
          "cambiasso",
          "esteban cambiasso"
        ],
        "weight": 18
      },
      {
        "label": "Wesley Sneijder",
        "aliases": [
          "sneijder",
          "wesley sneijder"
        ],
        "weight": 22
      },
      {
        "label": "Diego Milito",
        "aliases": [
          "milito",
          "diego milito"
        ],
        "weight": 19
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 21
      },
      {
        "label": "Maicon",
        "aliases": [
          "maicon"
        ],
        "weight": 26
      },
      {
        "label": "Lucio",
        "aliases": [
          "lucio"
        ],
        "weight": 24
      },
      {
        "label": "Marco Materazzi",
        "aliases": [
          "materazzi",
          "marco materazzi"
        ],
        "weight": 28
      },
      {
        "label": "Ivan Cordoba",
        "aliases": [
          "cordoba",
          "ivan cordoba"
        ],
        "weight": 30
      },
      {
        "label": "Julio Cesar",
        "aliases": [
          "julio cesar",
          "cesar"
        ],
        "weight": 23
      },
      {
        "label": "Lautaro Martinez",
        "aliases": [
          "lautaro",
          "lautaro martinez",
          "martinez"
        ],
        "weight": 15
      },
      {
        "label": "Nicolo Barella",
        "aliases": [
          "barella",
          "nicolo barella"
        ],
        "weight": 17
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "lukaku",
          "romelu lukaku"
        ],
        "weight": 13
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "icardi",
          "mauro icardi"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "psg-ligue1-winner",
    "prompt": "Name a player who has won Ligue 1 with Paris Saint-Germain.",
    "answers": [
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "zlatan ibrahimovic",
          "ibrahimovic"
        ],
        "weight": 10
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
        "weight": 12
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar"
        ],
        "weight": 11
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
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
        "weight": 15
      },
      {
        "label": "Marquinhos",
        "aliases": [
          "marquinhos"
        ],
        "weight": 13
      },
      {
        "label": "Thiago Motta",
        "aliases": [
          "motta",
          "thiago motta"
        ],
        "weight": 24
      },
      {
        "label": "Blaise Matuidi",
        "aliases": [
          "matuidi",
          "blaise matuidi"
        ],
        "weight": 20
      },
      {
        "label": "Lucas Moura",
        "aliases": [
          "lucas",
          "lucas moura",
          "moura"
        ],
        "weight": 22
      },
      {
        "label": "Javier Pastore",
        "aliases": [
          "pastore",
          "javier pastore"
        ],
        "weight": 26
      },
      {
        "label": "Maxwell",
        "aliases": [
          "maxwell"
        ],
        "weight": 28
      },
      {
        "label": "Gregory van der Wiel",
        "aliases": [
          "van der wiel",
          "gregory van der wiel",
          "wiel"
        ],
        "weight": 32
      },
      {
        "label": "David Luiz",
        "aliases": [
          "luiz",
          "david luiz"
        ],
        "weight": 25
      },
      {
        "label": "Serge Aurier",
        "aliases": [
          "aurier",
          "serge aurier"
        ],
        "weight": 30
      },
      {
        "label": "Layvin Kurzawa",
        "aliases": [
          "kurzawa",
          "layvin kurzawa"
        ],
        "weight": 34
      },
      {
        "label": "Presnel Kimpembe",
        "aliases": [
          "kimpembe",
          "presnel kimpembe"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "porto-liga-winner",
    "prompt": "Name a player who has won the Primeira Liga with Porto.",
    "answers": [
      {
        "label": "Pepe",
        "aliases": [
          "pepe"
        ],
        "weight": 14
      },
      {
        "label": "Ricardo Carvalho",
        "aliases": [
          "carvalho",
          "ricardo carvalho"
        ],
        "weight": 16
      },
      {
        "label": "Deco",
        "aliases": [
          "deco"
        ],
        "weight": 12
      },
      {
        "label": "Ricardo Quaresma",
        "aliases": [
          "quaresma",
          "ricardo quaresma"
        ],
        "weight": 18
      },
      {
        "label": "Hulk",
        "aliases": [
          "hulk"
        ],
        "weight": 20
      },
      {
        "label": "Radamel Falcao",
        "aliases": [
          "falcao",
          "radamel falcao"
        ],
        "weight": 15
      },
      {
        "label": "Jackson Martinez",
        "aliases": [
          "martinez",
          "jackson martinez"
        ],
        "weight": 19
      },
      {
        "label": "James Rodriguez",
        "aliases": [
          "james",
          "james rodriguez",
          "rodriguez"
        ],
        "weight": 22
      },
      {
        "label": "Joao Moutinho",
        "aliases": [
          "moutinho",
          "joao moutinho"
        ],
        "weight": 17
      },
      {
        "label": "Vitor Baia",
        "aliases": [
          "baia",
          "vitor baia"
        ],
        "weight": 24
      },
      {
        "label": "Jorge Costa",
        "aliases": [
          "jorge costa",
          "costa"
        ],
        "weight": 26
      },
      {
        "label": "Paulo Ferreira",
        "aliases": [
          "ferreira",
          "paulo ferreira"
        ],
        "weight": 28
      },
      {
        "label": "Maniche",
        "aliases": [
          "maniche"
        ],
        "weight": 25
      },
      {
        "label": "Costinha",
        "aliases": [
          "costinha"
        ],
        "weight": 27
      },
      {
        "label": "Lucho Gonzalez",
        "aliases": [
          "lucho",
          "lucho gonzalez",
          "gonzalez"
        ],
        "weight": 29
      },
      {
        "label": "Anderson",
        "aliases": [
          "anderson"
        ],
        "weight": 32
      },
      {
        "label": "Lisandro Lopez",
        "aliases": [
          "lisandro",
          "lisandro lopez",
          "lopez"
        ],
        "weight": 30
      },
      {
        "label": "Otavio",
        "aliases": [
          "otavio"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "ajax-eredivisie-winner",
    "prompt": "Name a player who has won the Eredivisie with Ajax.",
    "answers": [
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff",
          "johan cruyff"
        ],
        "weight": 8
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
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp",
          "dennis bergkamp"
        ],
        "weight": 14
      },
      {
        "label": "Frank Rijkaard",
        "aliases": [
          "rijkaard",
          "frank rijkaard"
        ],
        "weight": 18
      },
      {
        "label": "Clarence Seedorf",
        "aliases": [
          "seedorf",
          "clarence seedorf"
        ],
        "weight": 20
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar",
          "edwin van der sar",
          "sar"
        ],
        "weight": 16
      },
      {
        "label": "Wesley Sneijder",
        "aliases": [
          "sneijder",
          "wesley sneijder"
        ],
        "weight": 15
      },
      {
        "label": "Rafael van der Vaart",
        "aliases": [
          "van der vaart",
          "rafael van der vaart",
          "vaart"
        ],
        "weight": 22
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 13
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "zlatan ibrahimovic",
          "ibrahimovic"
        ],
        "weight": 17
      },
      {
        "label": "Christian Eriksen",
        "aliases": [
          "eriksen",
          "christian eriksen"
        ],
        "weight": 19
      },
      {
        "label": "Daley Blind",
        "aliases": [
          "blind",
          "daley blind"
        ],
        "weight": 24
      },
      {
        "label": "Toby Alderweireld",
        "aliases": [
          "alderweireld",
          "toby alderweireld"
        ],
        "weight": 26
      },
      {
        "label": "Jan Vertonghen",
        "aliases": [
          "vertonghen",
          "jan vertonghen"
        ],
        "weight": 25
      },
      {
        "label": "Frenkie de Jong",
        "aliases": [
          "frenkie",
          "frenkie de jong",
          "jong"
        ],
        "weight": 21
      },
      {
        "label": "Matthijs de Ligt",
        "aliases": [
          "de ligt",
          "matthijs de ligt",
          "ligt"
        ],
        "weight": 23
      },
      {
        "label": "Noussair Mazraoui",
        "aliases": [
          "mazraoui",
          "noussair mazraoui"
        ],
        "weight": 30
      },
      {
        "label": "Dušan Tadić",
        "aliases": [
          "tadic",
          "dušan tadić",
          "tadić"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "celtic-league-winner",
    "prompt": "Name a player who has won the Scottish league with Celtic.",
    "answers": [
      {
        "label": "Henrik Larsson",
        "aliases": [
          "larsson",
          "henrik larsson"
        ],
        "weight": 8
      },
      {
        "label": "Scott Brown",
        "aliases": [
          "brown",
          "scott brown"
        ],
        "weight": 12
      },
      {
        "label": "Callum McGregor",
        "aliases": [
          "mcgregor",
          "callum mcgregor"
        ],
        "weight": 14
      },
      {
        "label": "James Forrest",
        "aliases": [
          "forrest",
          "james forrest"
        ],
        "weight": 16
      },
      {
        "label": "Craig Gordon",
        "aliases": [
          "gordon",
          "craig gordon"
        ],
        "weight": 20
      },
      {
        "label": "Kris Commons",
        "aliases": [
          "commons",
          "kris commons"
        ],
        "weight": 22
      },
      {
        "label": "Gary Hooper",
        "aliases": [
          "hooper",
          "gary hooper"
        ],
        "weight": 24
      },
      {
        "label": "Leigh Griffiths",
        "aliases": [
          "griffiths",
          "leigh griffiths"
        ],
        "weight": 18
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 15
      },
      {
        "label": "Victor Wanyama",
        "aliases": [
          "wanyama",
          "victor wanyama"
        ],
        "weight": 26
      },
      {
        "label": "Emilio Izaguirre",
        "aliases": [
          "izaguirre",
          "emilio izaguirre"
        ],
        "weight": 28
      },
      {
        "label": "Mikael Lustig",
        "aliases": [
          "lustig",
          "mikael lustig"
        ],
        "weight": 27
      },
      {
        "label": "Charlie Mulgrew",
        "aliases": [
          "mulgrew",
          "charlie mulgrew"
        ],
        "weight": 30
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
        "label": "Odsonne Edouard",
        "aliases": [
          "edouard",
          "odsonne edouard"
        ],
        "weight": 19
      },
      {
        "label": "Kyogo Furuhashi",
        "aliases": [
          "kyogo",
          "kyogo furuhashi",
          "furuhashi"
        ],
        "weight": 17
      },
      {
        "label": "Jota",
        "aliases": [
          "jota"
        ],
        "weight": 29
      },
      {
        "label": "Reo Hatate",
        "aliases": [
          "hatate",
          "reo hatate"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "rangers-league-winner",
    "prompt": "Name a player who has won the Scottish league with Rangers.",
    "answers": [
      {
        "label": "Ally McCoist",
        "aliases": [
          "mccoist",
          "ally mccoist"
        ],
        "weight": 10
      },
      {
        "label": "Barry Ferguson",
        "aliases": [
          "ferguson",
          "barry ferguson"
        ],
        "weight": 14
      },
      {
        "label": "Brian Laudrup",
        "aliases": [
          "laudrup",
          "brian laudrup"
        ],
        "weight": 12
      },
      {
        "label": "Paul Gascoigne",
        "aliases": [
          "gazza",
          "gascoigne",
          "paul gascoigne"
        ],
        "weight": 16
      },
      {
        "label": "Richard Gough",
        "aliases": [
          "gough",
          "richard gough"
        ],
        "weight": 18
      },
      {
        "label": "Andy Goram",
        "aliases": [
          "goram",
          "andy goram"
        ],
        "weight": 20
      },
      {
        "label": "Mark Hateley",
        "aliases": [
          "hateley",
          "mark hateley"
        ],
        "weight": 22
      },
      {
        "label": "Jorg Albertz",
        "aliases": [
          "albertz",
          "jorg albertz"
        ],
        "weight": 26
      },
      {
        "label": "Ronald de Boer",
        "aliases": [
          "de boer",
          "ronald de boer",
          "boer"
        ],
        "weight": 24
      },
      {
        "label": "Giovanni van Bronckhorst",
        "aliases": [
          "van bronckhorst",
          "giovanni van bronckhorst",
          "bronckhorst"
        ],
        "weight": 19
      },
      {
        "label": "Carlos Cuellar",
        "aliases": [
          "cuellar",
          "carlos cuellar"
        ],
        "weight": 30
      },
      {
        "label": "Nacho Novo",
        "aliases": [
          "novo",
          "nacho novo"
        ],
        "weight": 28
      },
      {
        "label": "Kris Boyd",
        "aliases": [
          "boyd",
          "kris boyd"
        ],
        "weight": 17
      },
      {
        "label": "Allan McGregor",
        "aliases": [
          "mcgregor",
          "allan mcgregor"
        ],
        "weight": 21
      },
      {
        "label": "James Tavernier",
        "aliases": [
          "tavernier",
          "james tavernier"
        ],
        "weight": 15
      },
      {
        "label": "Alfredo Morelos",
        "aliases": [
          "morelos",
          "alfredo morelos"
        ],
        "weight": 23
      },
      {
        "label": "Ryan Kent",
        "aliases": [
          "kent",
          "ryan kent"
        ],
        "weight": 27
      },
      {
        "label": "Connor Goldson",
        "aliases": [
          "goldson",
          "connor goldson"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "wc-appearances-3",
    "prompt": "Name a player who has appeared at three or more World Cups.",
    "answers": [
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus"
        ],
        "weight": 10
      },
      {
        "label": "Antonio Carbajal",
        "aliases": [
          "carbajal",
          "antonio carbajal"
        ],
        "weight": 18
      },
      {
        "label": "Rafael Marquez",
        "aliases": [
          "marquez",
          "rafael marquez"
        ],
        "weight": 14
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon",
          "gianluigi buffon"
        ],
        "weight": 12
      },
      {
        "label": "Javier Zanetti",
        "aliases": [
          "zanetti",
          "javier zanetti"
        ],
        "weight": 20
      },
      {
        "label": "Paolo Maldini",
        "aliases": [
          "maldini",
          "paolo maldini"
        ],
        "weight": 16
      },
      {
        "label": "Cafu",
        "aliases": [
          "cafu"
        ],
        "weight": 15
      },
      {
        "label": "Diego Maradona",
        "aliases": [
          "maradona",
          "diego maradona"
        ],
        "weight": 22
      },
      {
        "label": "Pele",
        "aliases": [
          "pelé",
          "pele"
        ],
        "weight": 24
      },
      {
        "label": "Miroslav Klose",
        "aliases": [
          "klose",
          "miroslav klose"
        ],
        "weight": 13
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
        "label": "Lionel Messi",
        "aliases": [
          "messi",
          "lionel messi"
        ],
        "weight": 9
      },
      {
        "label": "Andres Guardado",
        "aliases": [
          "guardado",
          "andres guardado"
        ],
        "weight": 19
      },
      {
        "label": "Guillermo Ochoa",
        "aliases": [
          "ochoa",
          "guillermo ochoa"
        ],
        "weight": 21
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "samuel eto'o",
          "eto'o"
        ],
        "weight": 26
      },
      {
        "label": "Rigobert Song",
        "aliases": [
          "song",
          "rigobert song"
        ],
        "weight": 28
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro",
          "fabio cannavaro"
        ],
        "weight": 25
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "euros-appearances-3",
    "prompt": "Name a player who has appeared at three or more European Championships.",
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
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon",
          "gianluigi buffon"
        ],
        "weight": 12
      },
      {
        "label": "Lilian Thuram",
        "aliases": [
          "thuram",
          "lilian thuram"
        ],
        "weight": 18
      },
      {
        "label": "Lukas Podolski",
        "aliases": [
          "podolski",
          "lukas podolski"
        ],
        "weight": 16
      },
      {
        "label": "Bastian Schweinsteiger",
        "aliases": [
          "schweinsteiger",
          "bastian schweinsteiger"
        ],
        "weight": 14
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
        "label": "Karel Poborsky",
        "aliases": [
          "poborsky",
          "karel poborsky"
        ],
        "weight": 26
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 15
      },
      {
        "label": "Pepe",
        "aliases": [
          "pepe"
        ],
        "weight": 13
      },
      {
        "label": "Joao Moutinho",
        "aliases": [
          "moutinho",
          "joao moutinho"
        ],
        "weight": 17
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 10
      },
      {
        "label": "Darijo Srna",
        "aliases": [
          "srna",
          "darijo srna"
        ],
        "weight": 24
      },
      {
        "label": "Ivica Olic",
        "aliases": [
          "olic",
          "ivica olic"
        ],
        "weight": 28
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "zlatan ibrahimovic",
          "ibrahimovic"
        ],
        "weight": 11
      },
      {
        "label": "Kim Kallstrom",
        "aliases": [
          "kallstrom",
          "kim kallstrom"
        ],
        "weight": 30
      },
      {
        "label": "Anders Svensson",
        "aliases": [
          "svensson",
          "anders svensson"
        ],
        "weight": 29
      },
      {
        "label": "Robbie Keane",
        "aliases": [
          "keane",
          "robbie keane"
        ],
        "weight": 22
      },
      {
        "label": "Shay Given",
        "aliases": [
          "given",
          "shay given"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "wc-assists-notable",
    "prompt": "Name a player known for recording multiple World Cup assists across tournaments.",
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
        "label": "Pele",
        "aliases": [
          "pelé",
          "pele"
        ],
        "weight": 14
      },
      {
        "label": "Diego Maradona",
        "aliases": [
          "maradona",
          "diego maradona"
        ],
        "weight": 16
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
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
        "label": "Cafu",
        "aliases": [
          "cafu"
        ],
        "weight": 22
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller",
          "thomas muller"
        ],
        "weight": 10
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "mesut ozil"
        ],
        "weight": 15
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi"
        ],
        "weight": 17
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta",
          "andres iniesta"
        ],
        "weight": 19
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 21
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kevin de bruyne",
          "bruyne"
        ],
        "weight": 12
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "hazard",
          "eden hazard"
        ],
        "weight": 24
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria",
          "angel di maria",
          "maria"
        ],
        "weight": 13
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar"
        ],
        "weight": 11
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe",
          "kylian mbappe"
        ],
        "weight": 9
      },
      {
        "label": "Philippe Coutinho",
        "aliases": [
          "coutinho",
          "philippe coutinho"
        ],
        "weight": 28
      },
      {
        "label": "James Rodriguez",
        "aliases": [
          "james",
          "james rodriguez",
          "rodriguez"
        ],
        "weight": 23
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "laliga-strikers",
    "prompt": "Name a notable La Liga striker of the last 25 years.",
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
        "label": "Karim Benzema",
        "aliases": [
          "benzema",
          "karim benzema"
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
        "label": "Diego Forlan",
        "aliases": [
          "forlan",
          "diego forlan"
        ],
        "weight": 18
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
        "label": "David Villa",
        "aliases": [
          "villa",
          "david villa"
        ],
        "weight": 14
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 20
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 15
      },
      {
        "label": "Aritz Aduriz",
        "aliases": [
          "aduriz",
          "aritz aduriz"
        ],
        "weight": 26
      },
      {
        "label": "Iago Aspas",
        "aliases": [
          "aspas",
          "iago aspas"
        ],
        "weight": 22
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann",
          "antoine griezmann"
        ],
        "weight": 13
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
        "label": "Diego Costa",
        "aliases": [
          "costa",
          "diego costa"
        ],
        "weight": 24
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero",
          "sergio aguero"
        ],
        "weight": 19
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain",
          "gonzalo higuain"
        ],
        "weight": 23
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "zlatan ibrahimovic",
          "ibrahimovic"
        ],
        "weight": 21
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo"
        ],
        "weight": 17
      }
    ]
  },
  {
    "id": "seriea-strikers",
    "prompt": "Name a notable Serie A striker of the last 25 years.",
    "answers": [
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "zlatan ibrahimovic",
          "ibrahimovic"
        ],
        "weight": 8
      },
      {
        "label": "Francesco Totti",
        "aliases": [
          "totti",
          "francesco totti"
        ],
        "weight": 12
      },
      {
        "label": "Antonio Di Natale",
        "aliases": [
          "di natale",
          "antonio di natale",
          "natale"
        ],
        "weight": 14
      },
      {
        "label": "Ciro Immobile",
        "aliases": [
          "immobile",
          "ciro immobile"
        ],
        "weight": 10
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain",
          "gonzalo higuain"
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
        "label": "Alessandro Del Piero",
        "aliases": [
          "del piero",
          "alessandro del piero",
          "piero"
        ],
        "weight": 11
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi",
          "filippo inzaghi"
        ],
        "weight": 16
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko",
          "andriy shevchenko"
        ],
        "weight": 15
      },
      {
        "label": "Christian Vieri",
        "aliases": [
          "vieri",
          "christian vieri"
        ],
        "weight": 17
      },
      {
        "label": "Luca Toni",
        "aliases": [
          "toni",
          "luca toni"
        ],
        "weight": 20
      },
      {
        "label": "Gabriel Batistuta",
        "aliases": [
          "batistuta",
          "gabriel batistuta"
        ],
        "weight": 19
      },
      {
        "label": "Edin Dzeko",
        "aliases": [
          "dzeko",
          "edin dzeko"
        ],
        "weight": 21
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "lukaku",
          "romelu lukaku"
        ],
        "weight": 9
      },
      {
        "label": "Lautaro Martinez",
        "aliases": [
          "lautaro",
          "lautaro martinez",
          "martinez"
        ],
        "weight": 14
      },
      {
        "label": "Paulo Dybala",
        "aliases": [
          "dybala",
          "paulo dybala"
        ],
        "weight": 22
      },
      {
        "label": "Fabio Quagliarella",
        "aliases": [
          "quagliarella",
          "fabio quagliarella"
        ],
        "weight": 24
      },
      {
        "label": "Antonio Cassano",
        "aliases": [
          "cassano",
          "antonio cassano"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "bundesliga-strikers",
    "prompt": "Name a notable Bundesliga striker of the last 25 years.",
    "answers": [
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski",
          "robert lewandowski"
        ],
        "weight": 8
      },
      {
        "label": "Claudio Pizarro",
        "aliases": [
          "pizarro",
          "claudio pizarro"
        ],
        "weight": 16
      },
      {
        "label": "Mario Gomez",
        "aliases": [
          "gomez",
          "mario gomez"
        ],
        "weight": 12
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "pierre-emerick aubameyang"
        ],
        "weight": 10
      },
      {
        "label": "Roy Makaay",
        "aliases": [
          "makaay",
          "roy makaay"
        ],
        "weight": 18
      },
      {
        "label": "Giovane Elber",
        "aliases": [
          "elber",
          "giovane elber"
        ],
        "weight": 20
      },
      {
        "label": "Miroslav Klose",
        "aliases": [
          "klose",
          "miroslav klose"
        ],
        "weight": 14
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller",
          "thomas muller"
        ],
        "weight": 11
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
        "label": "Vedad Ibisevic",
        "aliases": [
          "ibisevic",
          "vedad ibisevic"
        ],
        "weight": 26
      },
      {
        "label": "Nils Petersen",
        "aliases": [
          "petersen",
          "nils petersen"
        ],
        "weight": 28
      },
      {
        "label": "Edin Dzeko",
        "aliases": [
          "dzeko",
          "edin dzeko"
        ],
        "weight": 15
      },
      {
        "label": "Klaas-Jan Huntelaar",
        "aliases": [
          "huntelaar",
          "klaas-jan huntelaar"
        ],
        "weight": 17
      },
      {
        "label": "Stefan Kiessling",
        "aliases": [
          "kiessling",
          "stefan kiessling"
        ],
        "weight": 22
      },
      {
        "label": "Lucas Barrios",
        "aliases": [
          "barrios",
          "lucas barrios"
        ],
        "weight": 30
      },
      {
        "label": "Grafite",
        "aliases": [
          "grafite"
        ],
        "weight": 24
      },
      {
        "label": "Ailton",
        "aliases": [
          "ailton"
        ],
        "weight": 29
      },
      {
        "label": "Martin Max",
        "aliases": [
          "max",
          "martin max"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "ligue1-strikers",
    "prompt": "Name a notable Ligue 1 striker of the last 25 years.",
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
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "zlatan ibrahimovic",
          "ibrahimovic"
        ],
        "weight": 10
      },
      {
        "label": "Edinson Cavani",
        "aliases": [
          "cavani",
          "edinson cavani"
        ],
        "weight": 12
      },
      {
        "label": "Jean-Pierre Papin",
        "aliases": [
          "papin",
          "jean-pierre papin"
        ],
        "weight": 18
      },
      {
        "label": "Pauleta",
        "aliases": [
          "pauleta"
        ],
        "weight": 16
      },
      {
        "label": "Alexandre Lacazette",
        "aliases": [
          "lacazette",
          "alexandre lacazette"
        ],
        "weight": 14
      },
      {
        "label": "Wissam Ben Yedder",
        "aliases": [
          "ben yedder",
          "wissam ben yedder",
          "yedder"
        ],
        "weight": 15
      },
      {
        "label": "Bafetimbi Gomis",
        "aliases": [
          "gomis",
          "bafetimbi gomis"
        ],
        "weight": 20
      },
      {
        "label": "Andre-Pierre Gignac",
        "aliases": [
          "gignac",
          "andre-pierre gignac"
        ],
        "weight": 19
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "pierre-emerick aubameyang"
        ],
        "weight": 17
      },
      {
        "label": "Sonny Anderson",
        "aliases": [
          "anderson",
          "sonny anderson"
        ],
        "weight": 24
      },
      {
        "label": "Shabani Nonda",
        "aliases": [
          "nonda",
          "shabani nonda"
        ],
        "weight": 28
      },
      {
        "label": "Mamadou Niang",
        "aliases": [
          "niang",
          "mamadou niang"
        ],
        "weight": 26
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba",
          "didier drogba"
        ],
        "weight": 13
      },
      {
        "label": "Steve Savidan",
        "aliases": [
          "savidan",
          "steve savidan"
        ],
        "weight": 30
      },
      {
        "label": "Mickäel Pagis",
        "aliases": [
          "pagis",
          "mickäel pagis"
        ],
        "weight": 32
      },
      {
        "label": "Lisandro Lopez",
        "aliases": [
          "lisandro",
          "lisandro lopez",
          "lopez"
        ],
        "weight": 22
      },
      {
        "label": "Mevlut Erding",
        "aliases": [
          "erding",
          "mevlut erding"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "pl-stadiums",
    "prompt": "Name a current Premier League stadium.",
    "answers": [
      {
        "label": "Old Trafford",
        "aliases": [
          "old trafford",
          "trafford"
        ],
        "weight": 10
      },
      {
        "label": "Anfield",
        "aliases": [
          "anfield"
        ],
        "weight": 12
      },
      {
        "label": "Emirates Stadium",
        "aliases": [
          "emirates",
          "emirates stadium",
          "stadium"
        ],
        "weight": 14
      },
      {
        "label": "Etihad Stadium",
        "aliases": [
          "etihad",
          "etihad stadium",
          "stadium"
        ],
        "weight": 13
      },
      {
        "label": "Stamford Bridge",
        "aliases": [
          "stamford bridge",
          "bridge"
        ],
        "weight": 16
      },
      {
        "label": "Tottenham Hotspur Stadium",
        "aliases": [
          "tottenham stadium",
          "tottenham hotspur stadium",
          "stadium"
        ],
        "weight": 15
      },
      {
        "label": "Goodison Park",
        "aliases": [
          "goodison",
          "goodison park",
          "park"
        ],
        "weight": 22
      },
      {
        "label": "St James' Park",
        "aliases": [
          "st james park",
          "st james' park",
          "park"
        ],
        "weight": 18
      },
      {
        "label": "Villa Park",
        "aliases": [
          "villa park",
          "park"
        ],
        "weight": 20
      },
      {
        "label": "London Stadium",
        "aliases": [
          "london stadium",
          "stadium"
        ],
        "weight": 24
      },
      {
        "label": "Amex Stadium",
        "aliases": [
          "amex",
          "falmer",
          "amex stadium",
          "stadium"
        ],
        "weight": 26
      },
      {
        "label": "Vitality Stadium",
        "aliases": [
          "vitality stadium",
          "stadium"
        ],
        "weight": 30
      },
      {
        "label": "Brentford Community Stadium",
        "aliases": [
          "gtech",
          "brentford community stadium",
          "stadium"
        ],
        "weight": 28
      },
      {
        "label": "Selhurst Park",
        "aliases": [
          "selhurst park",
          "park"
        ],
        "weight": 27
      },
      {
        "label": "Craven Cottage",
        "aliases": [
          "craven cottage",
          "cottage"
        ],
        "weight": 25
      },
      {
        "label": "City Ground",
        "aliases": [
          "city ground",
          "ground"
        ],
        "weight": 29
      },
      {
        "label": "Kenilworth Road",
        "aliases": [
          "kenilworth road",
          "road"
        ],
        "weight": 32
      },
      {
        "label": "Portman Road",
        "aliases": [
          "portman road",
          "road"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "laliga-stadiums",
    "prompt": "Name a current or recent La Liga stadium.",
    "answers": [
      {
        "label": "Santiago Bernabeu",
        "aliases": [
          "bernabeu",
          "santiago bernabeu"
        ],
        "weight": 8
      },
      {
        "label": "Camp Nou",
        "aliases": [
          "camp nou",
          "nou"
        ],
        "weight": 10
      },
      {
        "label": "Metropolitano",
        "aliases": [
          "wanda metropolitano",
          "metropolitano"
        ],
        "weight": 14
      },
      {
        "label": "Mestalla",
        "aliases": [
          "mestalla"
        ],
        "weight": 18
      },
      {
        "label": "San Mames",
        "aliases": [
          "san mamés",
          "san mames",
          "mames"
        ],
        "weight": 16
      },
      {
        "label": "Ramon Sanchez-Pizjuan",
        "aliases": [
          "pizjuan",
          "ramon sanchez-pizjuan",
          "sanchez-pizjuan"
        ],
        "weight": 20
      },
      {
        "label": "Benito Villamarin",
        "aliases": [
          "villamarin",
          "benito villamarin"
        ],
        "weight": 24
      },
      {
        "label": "Anoeta",
        "aliases": [
          "reale arena",
          "anoeta"
        ],
        "weight": 22
      },
      {
        "label": "Balaidos",
        "aliases": [
          "balaídos",
          "balaidos"
        ],
        "weight": 28
      },
      {
        "label": "RCDE Stadium",
        "aliases": [
          "cornellà",
          "rcde stadium",
          "stadium"
        ],
        "weight": 30
      },
      {
        "label": "El Sadar",
        "aliases": [
          "el sadar",
          "sadar"
        ],
        "weight": 26
      },
      {
        "label": "Ciutat de Valencia",
        "aliases": [
          "ciutat de valencia",
          "valencia"
        ],
        "weight": 32
      },
      {
        "label": "Coliseum",
        "aliases": [
          "coliseum alfonso perez",
          "coliseum"
        ],
        "weight": 34
      },
      {
        "label": "Visit Mallorca Estadi",
        "aliases": [
          "son moix",
          "visit mallorca estadi",
          "estadi"
        ],
        "weight": 33
      },
      {
        "label": "El Alcoraz",
        "aliases": [
          "el alcoraz",
          "alcoraz"
        ],
        "weight": 36
      },
      {
        "label": "Nuevo Los Carmenes",
        "aliases": [
          "nuevo los carmenes",
          "carmenes"
        ],
        "weight": 35
      },
      {
        "label": "Estadio de la Ceramica",
        "aliases": [
          "ceramica",
          "estadio de la ceramica"
        ],
        "weight": 19
      }
    ]
  },
  {
    "id": "wc-qualified-nation",
    "prompt": "Name a nation that has qualified for a FIFA World Cup.",
    "answers": [
      {
        "label": "Brazil",
        "aliases": [
          "brazil"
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
        "label": "Italy",
        "aliases": [
          "italy"
        ],
        "weight": 12
      },
      {
        "label": "Argentina",
        "aliases": [
          "argentina"
        ],
        "weight": 11
      },
      {
        "label": "France",
        "aliases": [
          "france"
        ],
        "weight": 13
      },
      {
        "label": "Spain",
        "aliases": [
          "spain"
        ],
        "weight": 14
      },
      {
        "label": "England",
        "aliases": [
          "england"
        ],
        "weight": 15
      },
      {
        "label": "Uruguay",
        "aliases": [
          "uruguay"
        ],
        "weight": 18
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland",
          "netherlands"
        ],
        "weight": 16
      },
      {
        "label": "Portugal",
        "aliases": [
          "portugal"
        ],
        "weight": 17
      },
      {
        "label": "Belgium",
        "aliases": [
          "belgium"
        ],
        "weight": 19
      },
      {
        "label": "Croatia",
        "aliases": [
          "croatia"
        ],
        "weight": 20
      },
      {
        "label": "Sweden",
        "aliases": [
          "sweden"
        ],
        "weight": 22
      },
      {
        "label": "Denmark",
        "aliases": [
          "denmark"
        ],
        "weight": 24
      },
      {
        "label": "Mexico",
        "aliases": [
          "mexico"
        ],
        "weight": 21
      },
      {
        "label": "USA",
        "aliases": [
          "united states",
          "usa"
        ],
        "weight": 23
      },
      {
        "label": "Japan",
        "aliases": [
          "japan"
        ],
        "weight": 25
      },
      {
        "label": "South Korea",
        "aliases": [
          "korea",
          "south korea"
        ],
        "weight": 26
      },
      {
        "label": "Nigeria",
        "aliases": [
          "nigeria"
        ],
        "weight": 27
      },
      {
        "label": "Cameroon",
        "aliases": [
          "cameroon"
        ],
        "weight": 28
      },
      {
        "label": "Senegal",
        "aliases": [
          "senegal"
        ],
        "weight": 29
      },
      {
        "label": "Morocco",
        "aliases": [
          "morocco"
        ],
        "weight": 30
      },
      {
        "label": "Chile",
        "aliases": [
          "chile"
        ],
        "weight": 31
      },
      {
        "label": "Colombia",
        "aliases": [
          "colombia"
        ],
        "weight": 32
      },
      {
        "label": "Paraguay",
        "aliases": [
          "paraguay"
        ],
        "weight": 33
      },
      {
        "label": "Peru",
        "aliases": [
          "peru"
        ],
        "weight": 34
      },
      {
        "label": "Switzerland",
        "aliases": [
          "switzerland"
        ],
        "weight": 35
      },
      {
        "label": "Poland",
        "aliases": [
          "poland"
        ],
        "weight": 36
      },
      {
        "label": "Austria",
        "aliases": [
          "austria"
        ],
        "weight": 37
      },
      {
        "label": "Hungary",
        "aliases": [
          "hungary"
        ],
        "weight": 38
      },
      {
        "label": "Czech Republic",
        "aliases": [
          "czechia",
          "czech republic",
          "republic"
        ],
        "weight": 39
      },
      {
        "label": "Romania",
        "aliases": [
          "romania"
        ],
        "weight": 40
      },
      {
        "label": "Serbia",
        "aliases": [
          "yugoslavia",
          "serbia"
        ],
        "weight": 41
      },
      {
        "label": "Turkey",
        "aliases": [
          "turkey"
        ],
        "weight": 42
      },
      {
        "label": "Greece",
        "aliases": [
          "greece"
        ],
        "weight": 43
      },
      {
        "label": "Scotland",
        "aliases": [
          "scotland"
        ],
        "weight": 44
      },
      {
        "label": "Wales",
        "aliases": [
          "wales"
        ],
        "weight": 45
      },
      {
        "label": "Ireland",
        "aliases": [
          "republic of ireland",
          "ireland"
        ],
        "weight": 46
      },
      {
        "label": "Australia",
        "aliases": [
          "australia"
        ],
        "weight": 47
      },
      {
        "label": "Canada",
        "aliases": [
          "canada"
        ],
        "weight": 48
      },
      {
        "label": "Ecuador",
        "aliases": [
          "ecuador"
        ],
        "weight": 49
      },
      {
        "label": "Costa Rica",
        "aliases": [
          "costa rica",
          "rica"
        ],
        "weight": 50
      },
      {
        "label": "Ghana",
        "aliases": [
          "ghana"
        ],
        "weight": 51
      },
      {
        "label": "Ivory Coast",
        "aliases": [
          "cote divoire",
          "ivory coast",
          "coast"
        ],
        "weight": 52
      },
      {
        "label": "Egypt",
        "aliases": [
          "egypt"
        ],
        "weight": 53
      },
      {
        "label": "Tunisia",
        "aliases": [
          "tunisia"
        ],
        "weight": 54
      },
      {
        "label": "Algeria",
        "aliases": [
          "algeria"
        ],
        "weight": 55
      },
      {
        "label": "South Africa",
        "aliases": [
          "south africa",
          "africa"
        ],
        "weight": 56
      },
      {
        "label": "Russia",
        "aliases": [
          "soviet union",
          "ussr",
          "russia"
        ],
        "weight": 57
      },
      {
        "label": "Ukraine",
        "aliases": [
          "ukraine"
        ],
        "weight": 58
      },
      {
        "label": "China",
        "aliases": [
          "china"
        ],
        "weight": 59
      },
      {
        "label": "Iran",
        "aliases": [
          "iran"
        ],
        "weight": 60
      },
      {
        "label": "Saudi Arabia",
        "aliases": [
          "saudi arabia",
          "arabia"
        ],
        "weight": 61
      },
      {
        "label": "Qatar",
        "aliases": [
          "qatar"
        ],
        "weight": 62
      }
    ]
  },
  {
    "id": "wc-group-stage-nation",
    "prompt": "Name a nation that has played in a World Cup group stage.",
    "answers": [
      {
        "label": "Brazil",
        "aliases": [
          "brazil"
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
        "label": "Italy",
        "aliases": [
          "italy"
        ],
        "weight": 12
      },
      {
        "label": "Argentina",
        "aliases": [
          "argentina"
        ],
        "weight": 11
      },
      {
        "label": "France",
        "aliases": [
          "france"
        ],
        "weight": 13
      },
      {
        "label": "Spain",
        "aliases": [
          "spain"
        ],
        "weight": 14
      },
      {
        "label": "England",
        "aliases": [
          "england"
        ],
        "weight": 15
      },
      {
        "label": "Uruguay",
        "aliases": [
          "uruguay"
        ],
        "weight": 18
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland",
          "netherlands"
        ],
        "weight": 16
      },
      {
        "label": "Portugal",
        "aliases": [
          "portugal"
        ],
        "weight": 17
      },
      {
        "label": "Belgium",
        "aliases": [
          "belgium"
        ],
        "weight": 19
      },
      {
        "label": "Croatia",
        "aliases": [
          "croatia"
        ],
        "weight": 20
      },
      {
        "label": "Sweden",
        "aliases": [
          "sweden"
        ],
        "weight": 22
      },
      {
        "label": "Denmark",
        "aliases": [
          "denmark"
        ],
        "weight": 24
      },
      {
        "label": "Mexico",
        "aliases": [
          "mexico"
        ],
        "weight": 21
      },
      {
        "label": "USA",
        "aliases": [
          "united states",
          "usa"
        ],
        "weight": 23
      },
      {
        "label": "Japan",
        "aliases": [
          "japan"
        ],
        "weight": 25
      },
      {
        "label": "South Korea",
        "aliases": [
          "korea",
          "south korea"
        ],
        "weight": 26
      },
      {
        "label": "Nigeria",
        "aliases": [
          "nigeria"
        ],
        "weight": 27
      },
      {
        "label": "Cameroon",
        "aliases": [
          "cameroon"
        ],
        "weight": 28
      },
      {
        "label": "Senegal",
        "aliases": [
          "senegal"
        ],
        "weight": 29
      },
      {
        "label": "Morocco",
        "aliases": [
          "morocco"
        ],
        "weight": 30
      },
      {
        "label": "Chile",
        "aliases": [
          "chile"
        ],
        "weight": 31
      },
      {
        "label": "Colombia",
        "aliases": [
          "colombia"
        ],
        "weight": 32
      },
      {
        "label": "Paraguay",
        "aliases": [
          "paraguay"
        ],
        "weight": 33
      },
      {
        "label": "Peru",
        "aliases": [
          "peru"
        ],
        "weight": 34
      },
      {
        "label": "Switzerland",
        "aliases": [
          "switzerland"
        ],
        "weight": 35
      },
      {
        "label": "Poland",
        "aliases": [
          "poland"
        ],
        "weight": 36
      },
      {
        "label": "Austria",
        "aliases": [
          "austria"
        ],
        "weight": 37
      },
      {
        "label": "Hungary",
        "aliases": [
          "hungary"
        ],
        "weight": 38
      },
      {
        "label": "Czech Republic",
        "aliases": [
          "czechia",
          "czech republic",
          "republic"
        ],
        "weight": 39
      },
      {
        "label": "Romania",
        "aliases": [
          "romania"
        ],
        "weight": 40
      },
      {
        "label": "Serbia",
        "aliases": [
          "yugoslavia",
          "serbia"
        ],
        "weight": 41
      },
      {
        "label": "Turkey",
        "aliases": [
          "turkey"
        ],
        "weight": 42
      },
      {
        "label": "Greece",
        "aliases": [
          "greece"
        ],
        "weight": 43
      },
      {
        "label": "Scotland",
        "aliases": [
          "scotland"
        ],
        "weight": 44
      },
      {
        "label": "Wales",
        "aliases": [
          "wales"
        ],
        "weight": 45
      },
      {
        "label": "Ireland",
        "aliases": [
          "republic of ireland",
          "ireland"
        ],
        "weight": 46
      },
      {
        "label": "Australia",
        "aliases": [
          "australia"
        ],
        "weight": 47
      },
      {
        "label": "Canada",
        "aliases": [
          "canada"
        ],
        "weight": 48
      },
      {
        "label": "Ecuador",
        "aliases": [
          "ecuador"
        ],
        "weight": 49
      },
      {
        "label": "Costa Rica",
        "aliases": [
          "costa rica",
          "rica"
        ],
        "weight": 50
      },
      {
        "label": "Ghana",
        "aliases": [
          "ghana"
        ],
        "weight": 51
      },
      {
        "label": "Ivory Coast",
        "aliases": [
          "cote divoire",
          "ivory coast",
          "coast"
        ],
        "weight": 52
      },
      {
        "label": "Egypt",
        "aliases": [
          "egypt"
        ],
        "weight": 53
      },
      {
        "label": "Tunisia",
        "aliases": [
          "tunisia"
        ],
        "weight": 54
      },
      {
        "label": "Algeria",
        "aliases": [
          "algeria"
        ],
        "weight": 55
      },
      {
        "label": "South Africa",
        "aliases": [
          "south africa",
          "africa"
        ],
        "weight": 56
      },
      {
        "label": "Russia",
        "aliases": [
          "soviet union",
          "ussr",
          "russia"
        ],
        "weight": 57
      },
      {
        "label": "Ukraine",
        "aliases": [
          "ukraine"
        ],
        "weight": 58
      },
      {
        "label": "China",
        "aliases": [
          "china"
        ],
        "weight": 59
      },
      {
        "label": "Iran",
        "aliases": [
          "iran"
        ],
        "weight": 60
      },
      {
        "label": "Saudi Arabia",
        "aliases": [
          "saudi arabia",
          "arabia"
        ],
        "weight": 61
      },
      {
        "label": "Qatar",
        "aliases": [
          "qatar"
        ],
        "weight": 62
      }
    ]
  },
  {
    "id": "euros-qualified-nation",
    "prompt": "Name a nation that has qualified for the UEFA European Championship.",
    "answers": [
      {
        "label": "Germany",
        "aliases": [
          "west germany",
          "germany"
        ],
        "weight": 8
      },
      {
        "label": "Spain",
        "aliases": [
          "spain"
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
        "weight": 11
      },
      {
        "label": "Portugal",
        "aliases": [
          "portugal"
        ],
        "weight": 14
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland",
          "netherlands"
        ],
        "weight": 13
      },
      {
        "label": "England",
        "aliases": [
          "england"
        ],
        "weight": 15
      },
      {
        "label": "Belgium",
        "aliases": [
          "belgium"
        ],
        "weight": 16
      },
      {
        "label": "Croatia",
        "aliases": [
          "croatia"
        ],
        "weight": 18
      },
      {
        "label": "Denmark",
        "aliases": [
          "denmark"
        ],
        "weight": 17
      },
      {
        "label": "Sweden",
        "aliases": [
          "sweden"
        ],
        "weight": 20
      },
      {
        "label": "Czech Republic",
        "aliases": [
          "czechia",
          "czechoslovakia",
          "czech republic",
          "republic"
        ],
        "weight": 19
      },
      {
        "label": "Poland",
        "aliases": [
          "poland"
        ],
        "weight": 22
      },
      {
        "label": "Austria",
        "aliases": [
          "austria"
        ],
        "weight": 24
      },
      {
        "label": "Switzerland",
        "aliases": [
          "switzerland"
        ],
        "weight": 23
      },
      {
        "label": "Turkey",
        "aliases": [
          "turkey"
        ],
        "weight": 25
      },
      {
        "label": "Greece",
        "aliases": [
          "greece"
        ],
        "weight": 26
      },
      {
        "label": "Russia",
        "aliases": [
          "ussr",
          "soviet union",
          "russia"
        ],
        "weight": 21
      },
      {
        "label": "Ukraine",
        "aliases": [
          "ukraine"
        ],
        "weight": 27
      },
      {
        "label": "Romania",
        "aliases": [
          "romania"
        ],
        "weight": 28
      },
      {
        "label": "Hungary",
        "aliases": [
          "hungary"
        ],
        "weight": 29
      },
      {
        "label": "Scotland",
        "aliases": [
          "scotland"
        ],
        "weight": 30
      },
      {
        "label": "Wales",
        "aliases": [
          "wales"
        ],
        "weight": 31
      },
      {
        "label": "Ireland",
        "aliases": [
          "republic of ireland",
          "ireland"
        ],
        "weight": 32
      },
      {
        "label": "Northern Ireland",
        "aliases": [
          "northern ireland",
          "ireland"
        ],
        "weight": 34
      },
      {
        "label": "Slovakia",
        "aliases": [
          "slovakia"
        ],
        "weight": 33
      },
      {
        "label": "Slovenia",
        "aliases": [
          "slovenia"
        ],
        "weight": 35
      },
      {
        "label": "Serbia",
        "aliases": [
          "yugoslavia",
          "serbia"
        ],
        "weight": 36
      },
      {
        "label": "Norway",
        "aliases": [
          "norway"
        ],
        "weight": 37
      },
      {
        "label": "Finland",
        "aliases": [
          "finland"
        ],
        "weight": 38
      },
      {
        "label": "Iceland",
        "aliases": [
          "iceland"
        ],
        "weight": 39
      },
      {
        "label": "Albania",
        "aliases": [
          "albania"
        ],
        "weight": 40
      }
    ]
  },
  {
    "id": "afcon-qualified-nation",
    "prompt": "Name a nation that has qualified for the Africa Cup of Nations.",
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
        "label": "Nigeria",
        "aliases": [
          "nigeria"
        ],
        "weight": 9
      },
      {
        "label": "Ghana",
        "aliases": [
          "ghana"
        ],
        "weight": 12
      },
      {
        "label": "Ivory Coast",
        "aliases": [
          "cote divoire",
          "ivory coast",
          "coast"
        ],
        "weight": 11
      },
      {
        "label": "Senegal",
        "aliases": [
          "senegal"
        ],
        "weight": 13
      },
      {
        "label": "Algeria",
        "aliases": [
          "algeria"
        ],
        "weight": 14
      },
      {
        "label": "Morocco",
        "aliases": [
          "morocco"
        ],
        "weight": 15
      },
      {
        "label": "Tunisia",
        "aliases": [
          "tunisia"
        ],
        "weight": 16
      },
      {
        "label": "South Africa",
        "aliases": [
          "south africa",
          "africa"
        ],
        "weight": 18
      },
      {
        "label": "Mali",
        "aliases": [
          "mali"
        ],
        "weight": 20
      },
      {
        "label": "Guinea",
        "aliases": [
          "guinea"
        ],
        "weight": 24
      },
      {
        "label": "Zambia",
        "aliases": [
          "zambia"
        ],
        "weight": 22
      },
      {
        "label": "DR Congo",
        "aliases": [
          "congo",
          "zaire",
          "dr congo"
        ],
        "weight": 19
      },
      {
        "label": "Angola",
        "aliases": [
          "angola"
        ],
        "weight": 26
      },
      {
        "label": "Gabon",
        "aliases": [
          "gabon"
        ],
        "weight": 28
      },
      {
        "label": "Burkina Faso",
        "aliases": [
          "burkina faso",
          "faso"
        ],
        "weight": 21
      },
      {
        "label": "Cape Verde",
        "aliases": [
          "cape verde",
          "verde"
        ],
        "weight": 30
      },
      {
        "label": "Equatorial Guinea",
        "aliases": [
          "equatorial guinea",
          "guinea"
        ],
        "weight": 32
      },
      {
        "label": "Sudan",
        "aliases": [
          "sudan"
        ],
        "weight": 29
      },
      {
        "label": "Ethiopia",
        "aliases": [
          "ethiopia"
        ],
        "weight": 31
      },
      {
        "label": "Uganda",
        "aliases": [
          "uganda"
        ],
        "weight": 33
      },
      {
        "label": "Kenya",
        "aliases": [
          "kenya"
        ],
        "weight": 35
      },
      {
        "label": "Zimbabwe",
        "aliases": [
          "zimbabwe"
        ],
        "weight": 34
      },
      {
        "label": "Togo",
        "aliases": [
          "togo"
        ],
        "weight": 36
      },
      {
        "label": "Benin",
        "aliases": [
          "benin"
        ],
        "weight": 37
      },
      {
        "label": "Namibia",
        "aliases": [
          "namibia"
        ],
        "weight": 38
      },
      {
        "label": "Mozambique",
        "aliases": [
          "mozambique"
        ],
        "weight": 39
      },
      {
        "label": "Guinea-Bissau",
        "aliases": [
          "guinea-bissau"
        ],
        "weight": 40
      }
    ]
  },
  {
    "id": "copa-qualified-nation",
    "prompt": "Name a nation that has played in the Copa América.",
    "answers": [
      {
        "label": "Argentina",
        "aliases": [
          "argentina"
        ],
        "weight": 8
      },
      {
        "label": "Brazil",
        "aliases": [
          "brazil"
        ],
        "weight": 9
      },
      {
        "label": "Uruguay",
        "aliases": [
          "uruguay"
        ],
        "weight": 10
      },
      {
        "label": "Chile",
        "aliases": [
          "chile"
        ],
        "weight": 14
      },
      {
        "label": "Colombia",
        "aliases": [
          "colombia"
        ],
        "weight": 12
      },
      {
        "label": "Paraguay",
        "aliases": [
          "paraguay"
        ],
        "weight": 16
      },
      {
        "label": "Peru",
        "aliases": [
          "peru"
        ],
        "weight": 18
      },
      {
        "label": "Ecuador",
        "aliases": [
          "ecuador"
        ],
        "weight": 20
      },
      {
        "label": "Bolivia",
        "aliases": [
          "bolivia"
        ],
        "weight": 22
      },
      {
        "label": "Venezuela",
        "aliases": [
          "venezuela"
        ],
        "weight": 24
      },
      {
        "label": "Mexico",
        "aliases": [
          "mexico"
        ],
        "weight": 15
      },
      {
        "label": "United States",
        "aliases": [
          "usa",
          "united states",
          "states"
        ],
        "weight": 19
      },
      {
        "label": "Costa Rica",
        "aliases": [
          "costa rica",
          "rica"
        ],
        "weight": 26
      },
      {
        "label": "Honduras",
        "aliases": [
          "honduras"
        ],
        "weight": 28
      },
      {
        "label": "Panama",
        "aliases": [
          "panama"
        ],
        "weight": 30
      },
      {
        "label": "Jamaica",
        "aliases": [
          "jamaica"
        ],
        "weight": 32
      },
      {
        "label": "Qatar",
        "aliases": [
          "qatar"
        ],
        "weight": 27
      },
      {
        "label": "Japan",
        "aliases": [
          "japan"
        ],
        "weight": 29
      },
      {
        "label": "Haiti",
        "aliases": [
          "haiti"
        ],
        "weight": 34
      },
      {
        "label": "Canada",
        "aliases": [
          "canada"
        ],
        "weight": 31
      },
      {
        "label": "Trinidad and Tobago",
        "aliases": [
          "trinidad",
          "trinidad and tobago",
          "tobago"
        ],
        "weight": 36
      },
      {
        "label": "El Salvador",
        "aliases": [
          "el salvador",
          "salvador"
        ],
        "weight": 35
      },
      {
        "label": "Guatemala",
        "aliases": [
          "guatemala"
        ],
        "weight": 37
      },
      {
        "label": "Cuba",
        "aliases": [
          "cuba"
        ],
        "weight": 38
      },
      {
        "label": "Suriname",
        "aliases": [
          "suriname"
        ],
        "weight": 40
      },
      {
        "label": "Guyana",
        "aliases": [
          "guyana"
        ],
        "weight": 41
      },
      {
        "label": "Nicaragua",
        "aliases": [
          "nicaragua"
        ],
        "weight": 42
      },
      {
        "label": "Belize",
        "aliases": [
          "belize"
        ],
        "weight": 43
      }
    ]
  },
  {
    "id": "pfa-young-player",
    "prompt": "Name a winner of the PFA Young Player of the Year.",
    "answers": [
      {
        "label": "Ryan Giggs",
        "aliases": [
          "giggs",
          "ryan giggs"
        ],
        "weight": 14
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
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 16
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen",
          "michael owen"
        ],
        "weight": 12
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
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 10
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 17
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
        "label": "Gareth Bale",
        "aliases": [
          "bale",
          "gareth bale"
        ],
        "weight": 13
      },
      {
        "label": "Jack Wilshere",
        "aliases": [
          "wilshere",
          "jack wilshere"
        ],
        "weight": 24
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
        "label": "Dele Alli",
        "aliases": [
          "dele",
          "dele alli",
          "alli"
        ],
        "weight": 20
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 11
      },
      {
        "label": "Marcus Rashford",
        "aliases": [
          "rashford",
          "marcus rashford"
        ],
        "weight": 16
      },
      {
        "label": "Leroy Sane",
        "aliases": [
          "sane",
          "leroy sane"
        ],
        "weight": 22
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden",
          "phil foden"
        ],
        "weight": 12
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
        "label": "Cole Palmer",
        "aliases": [
          "palmer",
          "cole palmer"
        ],
        "weight": 19
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland",
          "erling haaland"
        ],
        "weight": 9
      }
    ]
  },
  {
    "id": "fwa-footballer-year",
    "prompt": "Name a winner of the FWA Footballer of the Year.",
    "answers": [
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
        "weight": 8
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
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
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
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
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb",
          "kevin de bruyne",
          "bruyne"
        ],
        "weight": 11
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
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 13
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 17
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane",
          "harry kane"
        ],
        "weight": 19
      },
      {
        "label": "Nemanja Vidic",
        "aliases": [
          "vidic",
          "nemanja vidic"
        ],
        "weight": 24
      },
      {
        "label": "Vincent Kompany",
        "aliases": [
          "kompany",
          "vincent kompany"
        ],
        "weight": 26
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer",
          "alan shearer"
        ],
        "weight": 20
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp",
          "dennis bergkamp"
        ],
        "weight": 22
      },
      {
        "label": "Eric Cantona",
        "aliases": [
          "cantona",
          "eric cantona"
        ],
        "weight": 21
      },
      {
        "label": "Gianfranco Zola",
        "aliases": [
          "zola",
          "gianfranco zola"
        ],
        "weight": 28
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden",
          "phil foden"
        ],
        "weight": 23
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland",
          "erling haaland"
        ],
        "weight": 10
      }
    ]
  },
  {
    "id": "championship-winner",
    "prompt": "Name a club that has won the EFL Championship (or old Division One).",
    "answers": [
      {
        "label": "Leicester City",
        "aliases": [
          "leicester",
          "leicester city",
          "city"
        ],
        "weight": 12
      },
      {
        "label": "Newcastle United",
        "aliases": [
          "newcastle",
          "newcastle united",
          "united"
        ],
        "weight": 14
      },
      {
        "label": "Burnley",
        "aliases": [
          "burnley"
        ],
        "weight": 16
      },
      {
        "label": "Norwich City",
        "aliases": [
          "norwich",
          "norwich city",
          "city"
        ],
        "weight": 18
      },
      {
        "label": "Watford",
        "aliases": [
          "watford"
        ],
        "weight": 20
      },
      {
        "label": "Fulham",
        "aliases": [
          "fulham"
        ],
        "weight": 15
      },
      {
        "label": "Bournemouth",
        "aliases": [
          "bournemouth"
        ],
        "weight": 19
      },
      {
        "label": "Wolverhampton Wanderers",
        "aliases": [
          "wolves",
          "wolverhampton wanderers",
          "wanderers"
        ],
        "weight": 13
      },
      {
        "label": "Leeds United",
        "aliases": [
          "leeds",
          "leeds united",
          "united"
        ],
        "weight": 11
      },
      {
        "label": "Reading",
        "aliases": [
          "reading"
        ],
        "weight": 24
      },
      {
        "label": "Sunderland",
        "aliases": [
          "sunderland"
        ],
        "weight": 17
      },
      {
        "label": "West Bromwich Albion",
        "aliases": [
          "west brom",
          "west bromwich albion",
          "albion"
        ],
        "weight": 22
      },
      {
        "label": "Hull City",
        "aliases": [
          "hull",
          "hull city",
          "city"
        ],
        "weight": 26
      },
      {
        "label": "QPR",
        "aliases": [
          "queens park rangers",
          "qpr"
        ],
        "weight": 23
      },
      {
        "label": "Crystal Palace",
        "aliases": [
          "palace",
          "crystal palace"
        ],
        "weight": 21
      },
      {
        "label": "Middlesbrough",
        "aliases": [
          "middlesbrough"
        ],
        "weight": 25
      },
      {
        "label": "Sheffield United",
        "aliases": [
          "blades",
          "sheffield united",
          "united"
        ],
        "weight": 18
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich",
          "ipswich town",
          "town"
        ],
        "weight": 14
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest",
          "nottingham forest"
        ],
        "weight": 16
      },
      {
        "label": "Blackburn Rovers",
        "aliases": [
          "blackburn",
          "blackburn rovers",
          "rovers"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "league-one-winner",
    "prompt": "Name a club that has won EFL League One (or old Division Two).",
    "answers": [
      {
        "label": "Wigan Athletic",
        "aliases": [
          "wigan",
          "wigan athletic",
          "athletic"
        ],
        "weight": 16
      },
      {
        "label": "Brighton",
        "aliases": [
          "brighton and hove",
          "brighton"
        ],
        "weight": 18
      },
      {
        "label": "Bournemouth",
        "aliases": [
          "bournemouth"
        ],
        "weight": 20
      },
      {
        "label": "Charlton Athletic",
        "aliases": [
          "charlton",
          "charlton athletic",
          "athletic"
        ],
        "weight": 22
      },
      {
        "label": "Luton Town",
        "aliases": [
          "luton",
          "luton town",
          "town"
        ],
        "weight": 14
      },
      {
        "label": "Hull City",
        "aliases": [
          "hull",
          "hull city",
          "city"
        ],
        "weight": 24
      },
      {
        "label": "Sheffield United",
        "aliases": [
          "blades",
          "sheffield united",
          "united"
        ],
        "weight": 15
      },
      {
        "label": "Barnsley",
        "aliases": [
          "barnsley"
        ],
        "weight": 26
      },
      {
        "label": "Peterborough United",
        "aliases": [
          "peterborough",
          "peterborough united",
          "united"
        ],
        "weight": 28
      },
      {
        "label": "Doncaster Rovers",
        "aliases": [
          "doncaster",
          "doncaster rovers",
          "rovers"
        ],
        "weight": 30
      },
      {
        "label": "Norwich City",
        "aliases": [
          "norwich",
          "norwich city",
          "city"
        ],
        "weight": 17
      },
      {
        "label": "Leeds United",
        "aliases": [
          "leeds",
          "leeds united",
          "united"
        ],
        "weight": 12
      },
      {
        "label": "Sunderland",
        "aliases": [
          "sunderland"
        ],
        "weight": 13
      },
      {
        "label": "Plymouth Argyle",
        "aliases": [
          "plymouth",
          "plymouth argyle",
          "argyle"
        ],
        "weight": 19
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich",
          "ipswich town",
          "town"
        ],
        "weight": 11
      },
      {
        "label": "Portsmouth",
        "aliases": [
          "portsmouth"
        ],
        "weight": 21
      },
      {
        "label": "MK Dons",
        "aliases": [
          "mk dons",
          "dons"
        ],
        "weight": 32
      },
      {
        "label": "Swindon Town",
        "aliases": [
          "swindon",
          "swindon town",
          "town"
        ],
        "weight": 29
      },
      {
        "label": "Brentford",
        "aliases": [
          "brentford"
        ],
        "weight": 23
      },
      {
        "label": "Rotherham United",
        "aliases": [
          "rotherham",
          "rotherham united",
          "united"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "league-two-winner",
    "prompt": "Name a club that has won EFL League Two (or old Division Three/Four).",
    "answers": [
      {
        "label": "Carlisle United",
        "aliases": [
          "carlisle",
          "carlisle united",
          "united"
        ],
        "weight": 22
      },
      {
        "label": "Cheltenham Town",
        "aliases": [
          "cheltenham",
          "cheltenham town",
          "town"
        ],
        "weight": 24
      },
      {
        "label": "Forest Green Rovers",
        "aliases": [
          "forest green",
          "forest green rovers",
          "rovers"
        ],
        "weight": 26
      },
      {
        "label": "Lincoln City",
        "aliases": [
          "lincoln",
          "lincoln city",
          "city"
        ],
        "weight": 18
      },
      {
        "label": "Swindon Town",
        "aliases": [
          "swindon",
          "swindon town",
          "town"
        ],
        "weight": 20
      },
      {
        "label": "Portsmouth",
        "aliases": [
          "portsmouth"
        ],
        "weight": 14
      },
      {
        "label": "Luton Town",
        "aliases": [
          "luton",
          "luton town",
          "town"
        ],
        "weight": 16
      },
      {
        "label": "Northampton Town",
        "aliases": [
          "northampton",
          "northampton town",
          "town"
        ],
        "weight": 28
      },
      {
        "label": "Accrington Stanley",
        "aliases": [
          "accrington",
          "accrington stanley",
          "stanley"
        ],
        "weight": 30
      },
      {
        "label": "Burton Albion",
        "aliases": [
          "burton",
          "burton albion",
          "albion"
        ],
        "weight": 27
      },
      {
        "label": "Chesterfield",
        "aliases": [
          "chesterfield"
        ],
        "weight": 29
      },
      {
        "label": "Notts County",
        "aliases": [
          "notts",
          "notts county",
          "county"
        ],
        "weight": 25
      },
      {
        "label": "Mansfield Town",
        "aliases": [
          "mansfield",
          "mansfield town",
          "town"
        ],
        "weight": 31
      },
      {
        "label": "Gillingham",
        "aliases": [
          "gillingham"
        ],
        "weight": 23
      },
      {
        "label": "Walsall",
        "aliases": [
          "walsall"
        ],
        "weight": 32
      },
      {
        "label": "Leyton Orient",
        "aliases": [
          "orient",
          "leyton orient"
        ],
        "weight": 21
      },
      {
        "label": "Stockport County",
        "aliases": [
          "stockport",
          "stockport county",
          "county"
        ],
        "weight": 19
      },
      {
        "label": "Wrexham",
        "aliases": [
          "wrexham"
        ],
        "weight": 15
      },
      {
        "label": "Salford City",
        "aliases": [
          "salford",
          "salford city",
          "city"
        ],
        "weight": 33
      },
      {
        "label": "Bradford City",
        "aliases": [
          "bradford",
          "bradford city",
          "city"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "caf-champions-winner",
    "prompt": "Name a club that has won the CAF Champions League.",
    "answers": [
      {
        "label": "Al Ahly",
        "aliases": [
          "ahly",
          "al ahly"
        ],
        "weight": 8
      },
      {
        "label": "Zamalek",
        "aliases": [
          "zamalek"
        ],
        "weight": 14
      },
      {
        "label": "TP Mazembe",
        "aliases": [
          "mazembe",
          "tp mazembe"
        ],
        "weight": 16
      },
      {
        "label": "Esperance",
        "aliases": [
          "esperance tunis",
          "esperance"
        ],
        "weight": 18
      },
      {
        "label": "Raja Casablanca",
        "aliases": [
          "raja",
          "raja casablanca",
          "casablanca"
        ],
        "weight": 20
      },
      {
        "label": "Wydad Casablanca",
        "aliases": [
          "wydad",
          "wydad casablanca",
          "casablanca"
        ],
        "weight": 15
      },
      {
        "label": "Enyimba",
        "aliases": [
          "enyimba"
        ],
        "weight": 24
      },
      {
        "label": "Kaizer Chiefs",
        "aliases": [
          "chiefs",
          "kaizer chiefs"
        ],
        "weight": 28
      },
      {
        "label": "Mamelodi Sundowns",
        "aliases": [
          "sundowns",
          "mamelodi sundowns"
        ],
        "weight": 12
      },
      {
        "label": "JS Kabylie",
        "aliases": [
          "kabylie",
          "js kabylie"
        ],
        "weight": 26
      },
      {
        "label": "Canon Yaounde",
        "aliases": [
          "canon",
          "canon yaounde",
          "yaounde"
        ],
        "weight": 30
      },
      {
        "label": "Hafia FC",
        "aliases": [
          "hafia",
          "hafia fc"
        ],
        "weight": 34
      },
      {
        "label": "Asante Kotoko",
        "aliases": [
          "kotoko",
          "asante kotoko"
        ],
        "weight": 29
      },
      {
        "label": "Hearts of Oak",
        "aliases": [
          "hearts of oak",
          "oak"
        ],
        "weight": 32
      },
      {
        "label": "CS Sfaxien",
        "aliases": [
          "sfaxien",
          "cs sfaxien"
        ],
        "weight": 33
      },
      {
        "label": "Petro de Luanda",
        "aliases": [
          "petro",
          "petro de luanda",
          "luanda"
        ],
        "weight": 31
      },
      {
        "label": "Primeiro de Agosto",
        "aliases": [
          "primeiro de agosto",
          "agosto"
        ],
        "weight": 36
      },
      {
        "label": "Horoya",
        "aliases": [
          "horoya"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "afc-champions-winner",
    "prompt": "Name a club that has won the AFC Champions League.",
    "answers": [
      {
        "label": "Al Hilal",
        "aliases": [
          "hilal",
          "al hilal"
        ],
        "weight": 10
      },
      {
        "label": "Al Sadd",
        "aliases": [
          "sadd",
          "al sadd"
        ],
        "weight": 18
      },
      {
        "label": "Jeonbuk Hyundai",
        "aliases": [
          "jeonbuk",
          "jeonbuk hyundai",
          "hyundai"
        ],
        "weight": 16
      },
      {
        "label": "Urawa Red Diamonds",
        "aliases": [
          "urawa",
          "urawa red diamonds",
          "diamonds"
        ],
        "weight": 14
      },
      {
        "label": "Kashima Antlers",
        "aliases": [
          "kashima",
          "kashima antlers",
          "antlers"
        ],
        "weight": 20
      },
      {
        "label": "Guangzhou Evergrande",
        "aliases": [
          "guangzhou",
          "guangzhou evergrande",
          "evergrande"
        ],
        "weight": 22
      },
      {
        "label": "Pohang Steelers",
        "aliases": [
          "pohang",
          "pohang steelers",
          "steelers"
        ],
        "weight": 24
      },
      {
        "label": "Seongnam FC",
        "aliases": [
          "seongnam",
          "seongnam fc"
        ],
        "weight": 28
      },
      {
        "label": "Suwon Samsung",
        "aliases": [
          "suwon",
          "suwon samsung",
          "samsung"
        ],
        "weight": 26
      },
      {
        "label": "Jeonnam Dragons",
        "aliases": [
          "jeonnam dragons",
          "dragons"
        ],
        "weight": 34
      },
      {
        "label": "Tokyo Verdy",
        "aliases": [
          "verdy",
          "tokyo verdy"
        ],
        "weight": 32
      },
      {
        "label": "Gamba Osaka",
        "aliases": [
          "gamba",
          "gamba osaka",
          "osaka"
        ],
        "weight": 25
      },
      {
        "label": "Al Ittihad",
        "aliases": [
          "ittihad",
          "al ittihad"
        ],
        "weight": 19
      },
      {
        "label": "Al Ain",
        "aliases": [
          "al ain",
          "ain"
        ],
        "weight": 21
      },
      {
        "label": "Esteghlal",
        "aliases": [
          "esteghlal"
        ],
        "weight": 30
      },
      {
        "label": "Persepolis",
        "aliases": [
          "persepolis"
        ],
        "weight": 29
      },
      {
        "label": "Western Sydney Wanderers",
        "aliases": [
          "wanderers",
          "western sydney wanderers"
        ],
        "weight": 27
      },
      {
        "label": "Ulsan HD",
        "aliases": [
          "ulsan",
          "ulsan hd"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "concacaf-champions-winner",
    "prompt": "Name a club that has won the CONCACAF Champions Cup / League.",
    "answers": [
      {
        "label": "Club America",
        "aliases": [
          "america",
          "club america"
        ],
        "weight": 10
      },
      {
        "label": "Monterrey",
        "aliases": [
          "rayados",
          "monterrey"
        ],
        "weight": 12
      },
      {
        "label": "Cruz Azul",
        "aliases": [
          "cruz azul",
          "azul"
        ],
        "weight": 14
      },
      {
        "label": "Pachuca",
        "aliases": [
          "pachuca"
        ],
        "weight": 16
      },
      {
        "label": "Guadalajara",
        "aliases": [
          "chivas",
          "guadalajara"
        ],
        "weight": 18
      },
      {
        "label": "Toluca",
        "aliases": [
          "toluca"
        ],
        "weight": 22
      },
      {
        "label": "UNAM",
        "aliases": [
          "pumas",
          "unam"
        ],
        "weight": 24
      },
      {
        "label": "Tigres UANL",
        "aliases": [
          "tigres",
          "tigres uanl",
          "uanl"
        ],
        "weight": 15
      },
      {
        "label": "Santos Laguna",
        "aliases": [
          "santos",
          "santos laguna",
          "laguna"
        ],
        "weight": 26
      },
      {
        "label": "Necaxa",
        "aliases": [
          "necaxa"
        ],
        "weight": 28
      },
      {
        "label": "Saprissa",
        "aliases": [
          "saprissa"
        ],
        "weight": 20
      },
      {
        "label": "Alajuelense",
        "aliases": [
          "alajuelense"
        ],
        "weight": 30
      },
      {
        "label": "Olimpia",
        "aliases": [
          "olimpia"
        ],
        "weight": 27
      },
      {
        "label": "Municipal",
        "aliases": [
          "municipal"
        ],
        "weight": 34
      },
      {
        "label": "DC United",
        "aliases": [
          "dc united",
          "united"
        ],
        "weight": 29
      },
      {
        "label": "LA Galaxy",
        "aliases": [
          "galaxy",
          "la galaxy"
        ],
        "weight": 21
      },
      {
        "label": "Seattle Sounders",
        "aliases": [
          "sounders",
          "seattle sounders"
        ],
        "weight": 19
      },
      {
        "label": "CF Montreal",
        "aliases": [
          "montreal",
          "impact",
          "cf montreal"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "fa-cup-winning-manager",
    "prompt": "Name a manager who has won the FA Cup.",
    "answers": [
      {
        "label": "Arsene Wenger",
        "aliases": [
          "wenger",
          "arsene wenger"
        ],
        "weight": 8
      },
      {
        "label": "Sir Alex Ferguson",
        "aliases": [
          "ferguson",
          "saf",
          "sir alex ferguson"
        ],
        "weight": 10
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho",
          "jose mourinho"
        ],
        "weight": 14
      },
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep",
          "pep guardiola"
        ],
        "weight": 12
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti",
          "carlo ancelotti"
        ],
        "weight": 16
      },
      {
        "label": "Antonio Conte",
        "aliases": [
          "conte",
          "antonio conte"
        ],
        "weight": 18
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp",
          "jurgen klopp"
        ],
        "weight": 15
      },
      {
        "label": "Roberto Di Matteo",
        "aliases": [
          "di matteo",
          "roberto di matteo",
          "matteo"
        ],
        "weight": 22
      },
      {
        "label": "Roberto Martinez",
        "aliases": [
          "martinez",
          "roberto martinez"
        ],
        "weight": 24
      },
      {
        "label": "Harry Redknapp",
        "aliases": [
          "redknapp",
          "harry redknapp"
        ],
        "weight": 20
      },
      {
        "label": "Steve Bruce",
        "aliases": [
          "bruce",
          "steve bruce"
        ],
        "weight": 28
      },
      {
        "label": "David Moyes",
        "aliases": [
          "moyes",
          "david moyes"
        ],
        "weight": 26
      },
      {
        "label": "Louis van Gaal",
        "aliases": [
          "van gaal",
          "louis van gaal",
          "gaal"
        ],
        "weight": 19
      },
      {
        "label": "Manuel Pellegrini",
        "aliases": [
          "pellegrini",
          "manuel pellegrini"
        ],
        "weight": 27
      },
      {
        "label": "Mikel Arteta",
        "aliases": [
          "arteta",
          "mikel arteta"
        ],
        "weight": 13
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish",
          "kenny dalglish"
        ],
        "weight": 21
      },
      {
        "label": "Joe Royle",
        "aliases": [
          "royle",
          "joe royle"
        ],
        "weight": 32
      },
      {
        "label": "Ron Atkinson",
        "aliases": [
          "atkinson",
          "ron atkinson"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "ucl-winning-captain",
    "prompt": "Name a player who has captained a Champions League / European Cup winning side.",
    "answers": [
      {
        "label": "Paolo Maldini",
        "aliases": [
          "maldini",
          "paolo maldini"
        ],
        "weight": 12
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas",
          "iker casillas"
        ],
        "weight": 14
      },
      {
        "label": "Philipp Lahm",
        "aliases": [
          "lahm",
          "philipp lahm"
        ],
        "weight": 16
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
        "label": "John Terry",
        "aliases": [
          "terry",
          "john terry"
        ],
        "weight": 18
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
        "label": "Carles Puyol",
        "aliases": [
          "puyol",
          "carles puyol"
        ],
        "weight": 17
      },
      {
        "label": "Roy Keane",
        "aliases": [
          "keane",
          "roy keane"
        ],
        "weight": 20
      },
      {
        "label": "Franco Baresi",
        "aliases": [
          "baresi",
          "franco baresi"
        ],
        "weight": 22
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer",
          "franz beckenbauer"
        ],
        "weight": 19
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "henderson",
          "jordan henderson"
        ],
        "weight": 21
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 13
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer",
          "manuel neuer"
        ],
        "weight": 24
      },
      {
        "label": "Marcel Desailly",
        "aliases": [
          "desailly",
          "marcel desailly"
        ],
        "weight": 26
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
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 25
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodri"
        ],
        "weight": 23
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan",
          "ilkay gundogan"
        ],
        "weight": 27
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro",
          "fabio cannavaro"
        ],
        "weight": 29
      },
      {
        "label": "Javier Zanetti",
        "aliases": [
          "zanetti",
          "javier zanetti"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "liverpool-legends",
    "prompt": "Name a Liverpool club legend.",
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
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish",
          "kenny dalglish"
        ],
        "weight": 10
      },
      {
        "label": "Ian Rush",
        "aliases": [
          "rush",
          "ian rush"
        ],
        "weight": 12
      },
      {
        "label": "Jamie Carragher",
        "aliases": [
          "carragher",
          "jamie carragher"
        ],
        "weight": 14
      },
      {
        "label": "John Barnes",
        "aliases": [
          "barnes",
          "john barnes"
        ],
        "weight": 16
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
        "label": "Xabi Alonso",
        "aliases": [
          "alonso",
          "xabi alonso"
        ],
        "weight": 22
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres",
          "fernando torres"
        ],
        "weight": 19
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
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "virgil van dijk",
          "dijk"
        ],
        "weight": 13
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
        "label": "Sadio Mane",
        "aliases": [
          "mane",
          "sadio mane"
        ],
        "weight": 17
      },
      {
        "label": "Bruce Grobbelaar",
        "aliases": [
          "grobbelaar",
          "bruce grobbelaar"
        ],
        "weight": 26
      },
      {
        "label": "Alan Hansen",
        "aliases": [
          "hansen",
          "alan hansen"
        ],
        "weight": 24
      },
      {
        "label": "Graeme Souness",
        "aliases": [
          "souness",
          "graeme souness"
        ],
        "weight": 23
      },
      {
        "label": "Phil Neal",
        "aliases": [
          "neal",
          "phil neal"
        ],
        "weight": 28
      },
      {
        "label": "Emlyn Hughes",
        "aliases": [
          "hughes",
          "emlyn hughes"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "manutd-legends",
    "prompt": "Name a Manchester United club legend.",
    "answers": [
      {
        "label": "Sir Bobby Charlton",
        "aliases": [
          "charlton",
          "bobby charlton",
          "sir bobby charlton"
        ],
        "weight": 10
      },
      {
        "label": "George Best",
        "aliases": [
          "best",
          "george best"
        ],
        "weight": 12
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
        "label": "Ryan Giggs",
        "aliases": [
          "giggs",
          "ryan giggs"
        ],
        "weight": 8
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
        "label": "David Beckham",
        "aliases": [
          "beckham",
          "david beckham"
        ],
        "weight": 15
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
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7",
          "cristiano ronaldo"
        ],
        "weight": 7
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel",
          "peter schmeichel"
        ],
        "weight": 16
      },
      {
        "label": "Bryan Robson",
        "aliases": [
          "robson",
          "bryan robson"
        ],
        "weight": 18
      },
      {
        "label": "Denis Law",
        "aliases": [
          "law",
          "denis law"
        ],
        "weight": 20
      },
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "solskjaer",
          "ole gunnar solskjaer"
        ],
        "weight": 22
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand",
          "rio ferdinand"
        ],
        "weight": 17
      },
      {
        "label": "Nemanja Vidic",
        "aliases": [
          "vidic",
          "nemanja vidic"
        ],
        "weight": 19
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "neville",
          "gary neville"
        ],
        "weight": 21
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
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy",
          "ruud van nistelrooy",
          "nistelrooy"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "arsenal-legends",
    "prompt": "Name an Arsenal club legend.",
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
        "label": "Tony Adams",
        "aliases": [
          "adams",
          "tony adams"
        ],
        "weight": 12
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
        "label": "Ian Wright",
        "aliases": [
          "wright",
          "ian wright"
        ],
        "weight": 14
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
        "label": "David Seaman",
        "aliases": [
          "seaman",
          "david seaman"
        ],
        "weight": 18
      },
      {
        "label": "Liam Brady",
        "aliases": [
          "brady",
          "liam brady"
        ],
        "weight": 24
      },
      {
        "label": "Charlie George",
        "aliases": [
          "george",
          "charlie george"
        ],
        "weight": 28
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
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas",
          "cesc fabregas"
        ],
        "weight": 15
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie",
          "robin van persie",
          "persie"
        ],
        "weight": 17
      },
      {
        "label": "Freddie Ljungberg",
        "aliases": [
          "ljungberg",
          "freddie ljungberg"
        ],
        "weight": 23
      },
      {
        "label": "Ray Parlour",
        "aliases": [
          "parlour",
          "ray parlour"
        ],
        "weight": 26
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
        "label": "Bukayo Saka",
        "aliases": [
          "saka",
          "bukayo saka"
        ],
        "weight": 19
      }
    ]
  },
  {
    "id": "chelsea-legends",
    "prompt": "Name a Chelsea club legend.",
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
        "label": "Petr Cech",
        "aliases": [
          "cech",
          "petr cech"
        ],
        "weight": 12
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
        "label": "Gianfranco Zola",
        "aliases": [
          "zola",
          "gianfranco zola"
        ],
        "weight": 14
      },
      {
        "label": "Dennis Wise",
        "aliases": [
          "wise",
          "dennis wise"
        ],
        "weight": 20
      },
      {
        "label": "Peter Osgood",
        "aliases": [
          "osgood",
          "peter osgood"
        ],
        "weight": 22
      },
      {
        "label": "Bobby Tambling",
        "aliases": [
          "tambling",
          "bobby tambling"
        ],
        "weight": 26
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
          "n'golo kante"
        ],
        "weight": 13
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele",
          "claude makelele"
        ],
        "weight": 18
      },
      {
        "label": "Michael Essien",
        "aliases": [
          "essien",
          "michael essien"
        ],
        "weight": 24
      },
      {
        "label": "Ramires",
        "aliases": [
          "ramires"
        ],
        "weight": 28
      },
      {
        "label": "Cesar Azpilicueta",
        "aliases": [
          "azpilicueta",
          "cesar azpilicueta"
        ],
        "weight": 17
      },
      {
        "label": "Diego Costa",
        "aliases": [
          "costa",
          "diego costa"
        ],
        "weight": 21
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata",
          "juan mata"
        ],
        "weight": 23
      },
      {
        "label": "Oscar",
        "aliases": [
          "oscar"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "real-madrid-legends",
    "prompt": "Name a Real Madrid club legend.",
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
        "label": "Raul",
        "aliases": [
          "raul gonzalez",
          "raul"
        ],
        "weight": 10
      },
      {
        "label": "Alfredo Di Stefano",
        "aliases": [
          "di stefano",
          "alfredo di stefano",
          "stefano"
        ],
        "weight": 12
      },
      {
        "label": "Ferenc Puskas",
        "aliases": [
          "puskas",
          "ferenc puskas"
        ],
        "weight": 14
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zinedine zidane"
        ],
        "weight": 11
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
        "weight": 9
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
        "label": "Luis Figo",
        "aliases": [
          "figo",
          "luis figo"
        ],
        "weight": 18
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo"
        ],
        "weight": 15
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
        "label": "Luka Modric",
        "aliases": [
          "modric",
          "luka modric"
        ],
        "weight": 14
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "kroos",
          "toni kroos"
        ],
        "weight": 17
      },
      {
        "label": "Francisco Gento",
        "aliases": [
          "gento",
          "francisco gento"
        ],
        "weight": 22
      },
      {
        "label": "Hugo Sanchez",
        "aliases": [
          "sanchez",
          "hugo sanchez"
        ],
        "weight": 24
      },
      {
        "label": "Emilio Butragueno",
        "aliases": [
          "butragueno",
          "emilio butragueno"
        ],
        "weight": 26
      },
      {
        "label": "Fernando Hierro",
        "aliases": [
          "hierro",
          "fernando hierro"
        ],
        "weight": 20
      }
    ]
  },
  {
    "id": "barcelona-legends",
    "prompt": "Name a Barcelona club legend.",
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
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff",
          "johan cruyff"
        ],
        "weight": 12
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho"
        ],
        "weight": 14
      },
      {
        "label": "Carles Puyol",
        "aliases": [
          "puyol",
          "carles puyol"
        ],
        "weight": 15
      },
      {
        "label": "Rivaldo",
        "aliases": [
          "rivaldo"
        ],
        "weight": 18
      },
      {
        "label": "Romario",
        "aliases": [
          "romario"
        ],
        "weight": 20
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
        "label": "Thierry Henry",
        "aliases": [
          "henry",
          "thierry henry"
        ],
        "weight": 19
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez",
          "luis suarez"
        ],
        "weight": 13
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar"
        ],
        "weight": 17
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "busquets",
          "sergio busquets"
        ],
        "weight": 18
      },
      {
        "label": "Gerard Pique",
        "aliases": [
          "pique",
          "gerard pique"
        ],
        "weight": 21
      },
      {
        "label": "Dani Alves",
        "aliases": [
          "alves",
          "dani alves"
        ],
        "weight": 22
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
        "label": "Laszlo Kubala",
        "aliases": [
          "kubala",
          "laszlo kubala"
        ],
        "weight": 26
      },
      {
        "label": "Luis Enrique",
        "aliases": [
          "luis enrique",
          "enrique"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "bayern-legends",
    "prompt": "Name a Bayern Munich club legend.",
    "answers": [
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer",
          "franz beckenbauer"
        ],
        "weight": 10
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller",
          "gerd muller"
        ],
        "weight": 8
      },
      {
        "label": "Karl-Heinz Rummenigge",
        "aliases": [
          "rummenigge",
          "karl-heinz rummenigge"
        ],
        "weight": 14
      },
      {
        "label": "Oliver Kahn",
        "aliases": [
          "kahn",
          "oliver kahn"
        ],
        "weight": 12
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus",
          "lothar matthaus"
        ],
        "weight": 13
      },
      {
        "label": "Philipp Lahm",
        "aliases": [
          "lahm",
          "philipp lahm"
        ],
        "weight": 11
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
        "label": "Thomas Muller",
        "aliases": [
          "thomas muller",
          "muller"
        ],
        "weight": 9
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
        "label": "Arjen Robben",
        "aliases": [
          "robben",
          "arjen robben"
        ],
        "weight": 16
      },
      {
        "label": "Franck Ribery",
        "aliases": [
          "ribery",
          "franck ribery"
        ],
        "weight": 17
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
        "label": "Sepp Maier",
        "aliases": [
          "maier",
          "sepp maier"
        ],
        "weight": 20
      },
      {
        "label": "Uli Hoeness",
        "aliases": [
          "hoeness",
          "uli hoeness"
        ],
        "weight": 24
      },
      {
        "label": "Paul Breitner",
        "aliases": [
          "breitner",
          "paul breitner"
        ],
        "weight": 22
      },
      {
        "label": "Mehmet Scholl",
        "aliases": [
          "scholl",
          "mehmet scholl"
        ],
        "weight": 26
      },
      {
        "label": "Stefan Effenberg",
        "aliases": [
          "effenberg",
          "stefan effenberg"
        ],
        "weight": 23
      },
      {
        "label": "David Alaba",
        "aliases": [
          "alaba",
          "david alaba"
        ],
        "weight": 19
      }
    ]
  },
  {
    "id": "english-club",
    "prompt": "Name an English professional football club.",
    "answers": [
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 8
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 10
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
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
        "weight": 11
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
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 14
      },
      {
        "label": "Everton",
        "aliases": [
          "everton"
        ],
        "weight": 16
      },
      {
        "label": "Newcastle United",
        "aliases": [
          "newcastle",
          "newcastle united",
          "united"
        ],
        "weight": 15
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa",
          "aston villa"
        ],
        "weight": 17
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham",
          "west ham united",
          "united"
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
        "label": "Southampton",
        "aliases": [
          "southampton"
        ],
        "weight": 22
      },
      {
        "label": "Leeds United",
        "aliases": [
          "leeds",
          "leeds united",
          "united"
        ],
        "weight": 19
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest",
          "nottingham forest"
        ],
        "weight": 21
      },
      {
        "label": "Wolverhampton Wanderers",
        "aliases": [
          "wolves",
          "wolverhampton wanderers",
          "wanderers"
        ],
        "weight": 23
      },
      {
        "label": "Brighton",
        "aliases": [
          "brighton"
        ],
        "weight": 24
      },
      {
        "label": "Crystal Palace",
        "aliases": [
          "palace",
          "crystal palace"
        ],
        "weight": 25
      },
      {
        "label": "Fulham",
        "aliases": [
          "fulham"
        ],
        "weight": 26
      },
      {
        "label": "Brentford",
        "aliases": [
          "brentford"
        ],
        "weight": 27
      },
      {
        "label": "Bournemouth",
        "aliases": [
          "bournemouth"
        ],
        "weight": 28
      },
      {
        "label": "Burnley",
        "aliases": [
          "burnley"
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
        "weight": 30
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich",
          "ipswich town",
          "town"
        ],
        "weight": 31
      },
      {
        "label": "Sunderland",
        "aliases": [
          "sunderland"
        ],
        "weight": 32
      },
      {
        "label": "Middlesbrough",
        "aliases": [
          "middlesbrough"
        ],
        "weight": 33
      },
      {
        "label": "Norwich City",
        "aliases": [
          "norwich",
          "norwich city",
          "city"
        ],
        "weight": 34
      },
      {
        "label": "Watford",
        "aliases": [
          "watford"
        ],
        "weight": 35
      },
      {
        "label": "West Bromwich Albion",
        "aliases": [
          "west brom",
          "west bromwich albion",
          "albion"
        ],
        "weight": 36
      },
      {
        "label": "Birmingham City",
        "aliases": [
          "birmingham",
          "birmingham city",
          "city"
        ],
        "weight": 37
      },
      {
        "label": "Blackburn Rovers",
        "aliases": [
          "blackburn",
          "blackburn rovers",
          "rovers"
        ],
        "weight": 38
      }
    ]
  },
  {
    "id": "london-club",
    "prompt": "Name a professional football club based in London.",
    "answers": [
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 8
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 10
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 12
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham",
          "west ham united",
          "united"
        ],
        "weight": 14
      },
      {
        "label": "Crystal Palace",
        "aliases": [
          "palace",
          "crystal palace"
        ],
        "weight": 16
      },
      {
        "label": "Fulham",
        "aliases": [
          "fulham"
        ],
        "weight": 18
      },
      {
        "label": "Brentford",
        "aliases": [
          "brentford"
        ],
        "weight": 20
      },
      {
        "label": "Queens Park Rangers",
        "aliases": [
          "qpr",
          "queens park rangers",
          "rangers"
        ],
        "weight": 22
      },
      {
        "label": "Millwall",
        "aliases": [
          "millwall"
        ],
        "weight": 24
      },
      {
        "label": "Charlton Athletic",
        "aliases": [
          "charlton",
          "charlton athletic",
          "athletic"
        ],
        "weight": 26
      },
      {
        "label": "Leyton Orient",
        "aliases": [
          "orient",
          "leyton orient"
        ],
        "weight": 28
      },
      {
        "label": "AFC Wimbledon",
        "aliases": [
          "wimbledon",
          "afc wimbledon"
        ],
        "weight": 30
      },
      {
        "label": "Barnet",
        "aliases": [
          "barnet"
        ],
        "weight": 34
      },
      {
        "label": "Dagenham & Redbridge",
        "aliases": [
          "dagenham",
          "dagenham & redbridge",
          "redbridge"
        ],
        "weight": 36
      },
      {
        "label": "Bromley",
        "aliases": [
          "bromley"
        ],
        "weight": 32
      },
      {
        "label": "Sutton United",
        "aliases": [
          "sutton",
          "sutton united",
          "united"
        ],
        "weight": 33
      },
      {
        "label": "Wealdstone",
        "aliases": [
          "wealdstone"
        ],
        "weight": 38
      },
      {
        "label": "Dulwich Hamlet",
        "aliases": [
          "dulwich hamlet",
          "hamlet"
        ],
        "weight": 40
      }
    ]
  },
  {
    "id": "italian-club",
    "prompt": "Name an Italian professional football club.",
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
        "weight": 9
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan",
          "ac milan"
        ],
        "weight": 10
      },
      {
        "label": "Roma",
        "aliases": [
          "roma"
        ],
        "weight": 12
      },
      {
        "label": "Lazio",
        "aliases": [
          "lazio"
        ],
        "weight": 14
      },
      {
        "label": "Napoli",
        "aliases": [
          "napoli"
        ],
        "weight": 11
      },
      {
        "label": "Fiorentina",
        "aliases": [
          "fiorentina"
        ],
        "weight": 16
      },
      {
        "label": "Atalanta",
        "aliases": [
          "atalanta"
        ],
        "weight": 18
      },
      {
        "label": "Torino",
        "aliases": [
          "torino"
        ],
        "weight": 20
      },
      {
        "label": "Bologna",
        "aliases": [
          "bologna"
        ],
        "weight": 22
      },
      {
        "label": "Sampdoria",
        "aliases": [
          "sampdoria"
        ],
        "weight": 24
      },
      {
        "label": "Genoa",
        "aliases": [
          "genoa"
        ],
        "weight": 26
      },
      {
        "label": "Udinese",
        "aliases": [
          "udinese"
        ],
        "weight": 23
      },
      {
        "label": "Cagliari",
        "aliases": [
          "cagliari"
        ],
        "weight": 28
      },
      {
        "label": "Hellas Verona",
        "aliases": [
          "verona",
          "hellas verona"
        ],
        "weight": 27
      },
      {
        "label": "Parma",
        "aliases": [
          "parma"
        ],
        "weight": 21
      },
      {
        "label": "Sassuolo",
        "aliases": [
          "sassuolo"
        ],
        "weight": 29
      },
      {
        "label": "Empoli",
        "aliases": [
          "empoli"
        ],
        "weight": 31
      },
      {
        "label": "Lecce",
        "aliases": [
          "lecce"
        ],
        "weight": 30
      },
      {
        "label": "Monza",
        "aliases": [
          "monza"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "spanish-club",
    "prompt": "Name a Spanish professional football club.",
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
        "weight": 9
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atletico madrid",
          "madrid"
        ],
        "weight": 10
      },
      {
        "label": "Sevilla",
        "aliases": [
          "sevilla"
        ],
        "weight": 12
      },
      {
        "label": "Valencia",
        "aliases": [
          "valencia"
        ],
        "weight": 14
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
        "label": "Real Sociedad",
        "aliases": [
          "sociedad",
          "real sociedad"
        ],
        "weight": 18
      },
      {
        "label": "Real Betis",
        "aliases": [
          "betis",
          "real betis"
        ],
        "weight": 17
      },
      {
        "label": "Villarreal",
        "aliases": [
          "villarreal"
        ],
        "weight": 15
      },
      {
        "label": "Osasuna",
        "aliases": [
          "osasuna"
        ],
        "weight": 22
      },
      {
        "label": "Celta Vigo",
        "aliases": [
          "celta",
          "celta vigo",
          "vigo"
        ],
        "weight": 20
      },
      {
        "label": "Espanyol",
        "aliases": [
          "espanyol"
        ],
        "weight": 24
      },
      {
        "label": "Getafe",
        "aliases": [
          "getafe"
        ],
        "weight": 26
      },
      {
        "label": "Mallorca",
        "aliases": [
          "mallorca"
        ],
        "weight": 25
      },
      {
        "label": "Girona",
        "aliases": [
          "girona"
        ],
        "weight": 19
      },
      {
        "label": "Rayo Vallecano",
        "aliases": [
          "rayo",
          "rayo vallecano",
          "vallecano"
        ],
        "weight": 23
      },
      {
        "label": "Cadiz",
        "aliases": [
          "cádiz",
          "cadiz"
        ],
        "weight": 28
      },
      {
        "label": "Almeria",
        "aliases": [
          "almería",
          "almeria"
        ],
        "weight": 30
      },
      {
        "label": "Granada",
        "aliases": [
          "granada"
        ],
        "weight": 29
      },
      {
        "label": "Valladolid",
        "aliases": [
          "valladolid"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "german-club",
    "prompt": "Name a German professional football club.",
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
        "weight": 10
      },
      {
        "label": "Bayer Leverkusen",
        "aliases": [
          "leverkusen",
          "bayer leverkusen"
        ],
        "weight": 12
      },
      {
        "label": "RB Leipzig",
        "aliases": [
          "leipzig",
          "rb leipzig"
        ],
        "weight": 14
      },
      {
        "label": "Eintracht Frankfurt",
        "aliases": [
          "frankfurt",
          "eintracht frankfurt"
        ],
        "weight": 16
      },
      {
        "label": "Wolfsburg",
        "aliases": [
          "wolfsburg"
        ],
        "weight": 20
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
        "label": "Schalke 04",
        "aliases": [
          "schalke",
          "schalke 04"
        ],
        "weight": 15
      },
      {
        "label": "Werder Bremen",
        "aliases": [
          "bremen",
          "werder bremen"
        ],
        "weight": 22
      },
      {
        "label": "VfB Stuttgart",
        "aliases": [
          "stuttgart",
          "vfb stuttgart"
        ],
        "weight": 19
      },
      {
        "label": "Freiburg",
        "aliases": [
          "freiburg"
        ],
        "weight": 24
      },
      {
        "label": "Hoffenheim",
        "aliases": [
          "hoffenheim"
        ],
        "weight": 26
      },
      {
        "label": "Mainz",
        "aliases": [
          "mainz"
        ],
        "weight": 28
      },
      {
        "label": "Augsburg",
        "aliases": [
          "augsburg"
        ],
        "weight": 30
      },
      {
        "label": "Union Berlin",
        "aliases": [
          "union",
          "union berlin",
          "berlin"
        ],
        "weight": 17
      },
      {
        "label": "FC Koln",
        "aliases": [
          "koln",
          "cologne",
          "fc koln"
        ],
        "weight": 21
      },
      {
        "label": "Hertha BSC",
        "aliases": [
          "hertha",
          "hertha bsc",
          "bsc"
        ],
        "weight": 25
      },
      {
        "label": "Hamburger SV",
        "aliases": [
          "hamburg",
          "hsv",
          "hamburger sv"
        ],
        "weight": 23
      },
      {
        "label": "Hannover 96",
        "aliases": [
          "hannover",
          "hannover 96"
        ],
        "weight": 32
      },
      {
        "label": "Nurnberg",
        "aliases": [
          "nuremberg",
          "nurnberg"
        ],
        "weight": 33
      }
    ]
  },
  {
    "id": "french-club",
    "prompt": "Name a French professional football club.",
    "answers": [
      {
        "label": "Paris Saint-Germain",
        "aliases": [
          "psg",
          "paris saint-germain",
          "saint-germain"
        ],
        "weight": 8
      },
      {
        "label": "Marseille",
        "aliases": [
          "om",
          "marseille"
        ],
        "weight": 10
      },
      {
        "label": "Lyon",
        "aliases": [
          "ol",
          "lyon"
        ],
        "weight": 12
      },
      {
        "label": "Monaco",
        "aliases": [
          "monaco"
        ],
        "weight": 11
      },
      {
        "label": "Lille",
        "aliases": [
          "lille"
        ],
        "weight": 14
      },
      {
        "label": "Nice",
        "aliases": [
          "nice"
        ],
        "weight": 16
      },
      {
        "label": "Rennes",
        "aliases": [
          "rennes"
        ],
        "weight": 18
      },
      {
        "label": "Lens",
        "aliases": [
          "lens"
        ],
        "weight": 15
      },
      {
        "label": "Nantes",
        "aliases": [
          "nantes"
        ],
        "weight": 20
      },
      {
        "label": "Strasbourg",
        "aliases": [
          "strasbourg"
        ],
        "weight": 22
      },
      {
        "label": "Montpellier",
        "aliases": [
          "montpellier"
        ],
        "weight": 24
      },
      {
        "label": "Reims",
        "aliases": [
          "reims"
        ],
        "weight": 26
      },
      {
        "label": "Toulouse",
        "aliases": [
          "toulouse"
        ],
        "weight": 23
      },
      {
        "label": "Brest",
        "aliases": [
          "brest"
        ],
        "weight": 25
      },
      {
        "label": "Auxerre",
        "aliases": [
          "auxerre"
        ],
        "weight": 28
      },
      {
        "label": "Lorient",
        "aliases": [
          "lorient"
        ],
        "weight": 29
      },
      {
        "label": "Saint-Etienne",
        "aliases": [
          "st etienne",
          "saint-etienne"
        ],
        "weight": 19
      },
      {
        "label": "Bordeaux",
        "aliases": [
          "bordeaux"
        ],
        "weight": 27
      },
      {
        "label": "Metz",
        "aliases": [
          "metz"
        ],
        "weight": 30
      },
      {
        "label": "Angers",
        "aliases": [
          "angers"
        ],
        "weight": 31
      }
    ]
  },
  {
    "id": "brazilian-club",
    "prompt": "Name a Brazilian professional football club.",
    "answers": [
      {
        "label": "Flamengo",
        "aliases": [
          "flamengo"
        ],
        "weight": 8
      },
      {
        "label": "Palmeiras",
        "aliases": [
          "palmeiras"
        ],
        "weight": 10
      },
      {
        "label": "Corinthians",
        "aliases": [
          "corinthians"
        ],
        "weight": 12
      },
      {
        "label": "Sao Paulo",
        "aliases": [
          "são paulo",
          "sao paulo",
          "paulo"
        ],
        "weight": 11
      },
      {
        "label": "Santos",
        "aliases": [
          "santos"
        ],
        "weight": 16
      },
      {
        "label": "Fluminense",
        "aliases": [
          "fluminense"
        ],
        "weight": 14
      },
      {
        "label": "Vasco da Gama",
        "aliases": [
          "vasco",
          "vasco da gama",
          "gama"
        ],
        "weight": 18
      },
      {
        "label": "Botafogo",
        "aliases": [
          "botafogo"
        ],
        "weight": 17
      },
      {
        "label": "Gremio",
        "aliases": [
          "grêmio",
          "gremio"
        ],
        "weight": 15
      },
      {
        "label": "Internacional",
        "aliases": [
          "internacional"
        ],
        "weight": 19
      },
      {
        "label": "Atletico Mineiro",
        "aliases": [
          "atletico mineiro",
          "galo",
          "mineiro"
        ],
        "weight": 13
      },
      {
        "label": "Cruzeiro",
        "aliases": [
          "cruzeiro"
        ],
        "weight": 20
      },
      {
        "label": "Athletico Paranaense",
        "aliases": [
          "athletico",
          "athletico paranaense",
          "paranaense"
        ],
        "weight": 22
      },
      {
        "label": "Bahia",
        "aliases": [
          "bahia"
        ],
        "weight": 24
      },
      {
        "label": "Sport Recife",
        "aliases": [
          "sport",
          "sport recife",
          "recife"
        ],
        "weight": 26
      },
      {
        "label": "Coritiba",
        "aliases": [
          "coritiba"
        ],
        "weight": 28
      },
      {
        "label": "Fortaleza",
        "aliases": [
          "fortaleza"
        ],
        "weight": 23
      },
      {
        "label": "Ceara",
        "aliases": [
          "ceará",
          "ceara"
        ],
        "weight": 30
      },
      {
        "label": "Goias",
        "aliases": [
          "goiás",
          "goias"
        ],
        "weight": 29
      },
      {
        "label": "Chapecoense",
        "aliases": [
          "chapecoense"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "argentine-club",
    "prompt": "Name an Argentine professional football club.",
    "answers": [
      {
        "label": "Boca Juniors",
        "aliases": [
          "boca",
          "boca juniors",
          "juniors"
        ],
        "weight": 8
      },
      {
        "label": "River Plate",
        "aliases": [
          "river",
          "river plate",
          "plate"
        ],
        "weight": 9
      },
      {
        "label": "Independiente",
        "aliases": [
          "independiente"
        ],
        "weight": 14
      },
      {
        "label": "Racing Club",
        "aliases": [
          "racing",
          "racing club",
          "club"
        ],
        "weight": 16
      },
      {
        "label": "San Lorenzo",
        "aliases": [
          "san lorenzo",
          "lorenzo"
        ],
        "weight": 18
      },
      {
        "label": "Huracan",
        "aliases": [
          "huracán",
          "huracan"
        ],
        "weight": 24
      },
      {
        "label": "Velez Sarsfield",
        "aliases": [
          "velez",
          "velez sarsfield",
          "sarsfield"
        ],
        "weight": 20
      },
      {
        "label": "Estudiantes",
        "aliases": [
          "estudiantes"
        ],
        "weight": 22
      },
      {
        "label": "Newell's Old Boys",
        "aliases": [
          "newells",
          "newell's old boys",
          "boys"
        ],
        "weight": 23
      },
      {
        "label": "Rosario Central",
        "aliases": [
          "rosario central",
          "central"
        ],
        "weight": 25
      },
      {
        "label": "Argentinos Juniors",
        "aliases": [
          "argentinos",
          "argentinos juniors",
          "juniors"
        ],
        "weight": 26
      },
      {
        "label": "Lanus",
        "aliases": [
          "lanús",
          "lanus"
        ],
        "weight": 21
      },
      {
        "label": "Banfield",
        "aliases": [
          "banfield"
        ],
        "weight": 28
      },
      {
        "label": "Gimnasia La Plata",
        "aliases": [
          "gimnasia",
          "gimnasia la plata",
          "plata"
        ],
        "weight": 30
      },
      {
        "label": "Colon",
        "aliases": [
          "colón",
          "colon"
        ],
        "weight": 29
      },
      {
        "label": "Talleres",
        "aliases": [
          "talleres"
        ],
        "weight": 27
      },
      {
        "label": "Belgrano",
        "aliases": [
          "belgrano"
        ],
        "weight": 31
      },
      {
        "label": "Godoy Cruz",
        "aliases": [
          "godoy cruz",
          "cruz"
        ],
        "weight": 33
      },
      {
        "label": "Instituto",
        "aliases": [
          "instituto"
        ],
        "weight": 34
      },
      {
        "label": "Union Santa Fe",
        "aliases": [
          "unión",
          "union santa fe"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "pl-managers-since-2010",
    "prompt": "Name a manager who has managed in the Premier League since 2010.",
    "answers": [
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep",
          "pep guardiola"
        ],
        "weight": 8
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp",
          "jurgen klopp"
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
        "label": "Antonio Conte",
        "aliases": [
          "conte",
          "antonio conte"
        ],
        "weight": 14
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti",
          "carlo ancelotti"
        ],
        "weight": 13
      },
      {
        "label": "Mikel Arteta",
        "aliases": [
          "arteta",
          "mikel arteta"
        ],
        "weight": 15
      },
      {
        "label": "Erik ten Hag",
        "aliases": [
          "ten hag",
          "erik ten hag",
          "hag"
        ],
        "weight": 18
      },
      {
        "label": "Unai Emery",
        "aliases": [
          "emery",
          "unai emery"
        ],
        "weight": 16
      },
      {
        "label": "Mauricio Pochettino",
        "aliases": [
          "pochettino",
          "mauricio pochettino"
        ],
        "weight": 17
      },
      {
        "label": "Brendan Rodgers",
        "aliases": [
          "rodgers",
          "brendan rodgers"
        ],
        "weight": 20
      },
      {
        "label": "Sean Dyche",
        "aliases": [
          "dyche",
          "sean dyche"
        ],
        "weight": 22
      },
      {
        "label": "Eddie Howe",
        "aliases": [
          "howe",
          "eddie howe"
        ],
        "weight": 19
      },
      {
        "label": "David Moyes",
        "aliases": [
          "moyes",
          "david moyes"
        ],
        "weight": 21
      },
      {
        "label": "Steve Bruce",
        "aliases": [
          "bruce",
          "steve bruce"
        ],
        "weight": 28
      },
      {
        "label": "Sam Allardyce",
        "aliases": [
          "allardyce",
          "sam allardyce"
        ],
        "weight": 26
      },
      {
        "label": "Roy Hodgson",
        "aliases": [
          "hodgson",
          "roy hodgson"
        ],
        "weight": 24
      },
      {
        "label": "Nuno Espirito Santo",
        "aliases": [
          "nuno",
          "nuno espirito santo",
          "santo"
        ],
        "weight": 25
      },
      {
        "label": "Graham Potter",
        "aliases": [
          "potter",
          "graham potter"
        ],
        "weight": 23
      },
      {
        "label": "Roberto De Zerbi",
        "aliases": [
          "de zerbi",
          "roberto de zerbi",
          "zerbi"
        ],
        "weight": 27
      },
      {
        "label": "Vincent Kompany",
        "aliases": [
          "kompany",
          "vincent kompany"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "english-pl-managers",
    "prompt": "Name an English manager who has managed in the Premier League.",
    "answers": [
      {
        "label": "Eddie Howe",
        "aliases": [
          "howe",
          "eddie howe"
        ],
        "weight": 12
      },
      {
        "label": "Sean Dyche",
        "aliases": [
          "dyche",
          "sean dyche"
        ],
        "weight": 14
      },
      {
        "label": "Steve Bruce",
        "aliases": [
          "bruce",
          "steve bruce"
        ],
        "weight": 18
      },
      {
        "label": "Sam Allardyce",
        "aliases": [
          "allardyce",
          "sam allardyce"
        ],
        "weight": 16
      },
      {
        "label": "Harry Redknapp",
        "aliases": [
          "redknapp",
          "harry redknapp"
        ],
        "weight": 15
      },
      {
        "label": "Roy Hodgson",
        "aliases": [
          "hodgson",
          "roy hodgson"
        ],
        "weight": 17
      },
      {
        "label": "Gareth Southgate",
        "aliases": [
          "southgate",
          "gareth southgate"
        ],
        "weight": 22
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard",
          "steven gerrard"
        ],
        "weight": 20
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard",
          "frank lampard"
        ],
        "weight": 19
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney",
          "wayne rooney"
        ],
        "weight": 24
      },
      {
        "label": "Scott Parker",
        "aliases": [
          "parker",
          "scott parker"
        ],
        "weight": 26
      },
      {
        "label": "Dean Smith",
        "aliases": [
          "smith",
          "dean smith"
        ],
        "weight": 25
      },
      {
        "label": "Chris Wilder",
        "aliases": [
          "wilder",
          "chris wilder"
        ],
        "weight": 27
      },
      {
        "label": "Nigel Pearson",
        "aliases": [
          "pearson",
          "nigel pearson"
        ],
        "weight": 29
      },
      {
        "label": "Tony Pulis",
        "aliases": [
          "pulis",
          "tony pulis"
        ],
        "weight": 23
      },
      {
        "label": "Alan Pardew",
        "aliases": [
          "pardew",
          "alan pardew"
        ],
        "weight": 21
      },
      {
        "label": "Ian Holloway",
        "aliases": [
          "holloway",
          "ian holloway"
        ],
        "weight": 30
      },
      {
        "label": "Neil Warnock",
        "aliases": [
          "warnock",
          "neil warnock"
        ],
        "weight": 31
      },
      {
        "label": "Gary Rowett",
        "aliases": [
          "rowett",
          "gary rowett"
        ],
        "weight": 33
      },
      {
        "label": "Michael Carrick",
        "aliases": [
          "carrick",
          "michael carrick"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "ucl-group-stage-club",
    "prompt": "Name a club that has played in a Champions League group stage.",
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
        "weight": 9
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
        "label": "Manchester United",
        "aliases": [
          "man united",
          "manchester united",
          "united"
        ],
        "weight": 12
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "manchester city",
          "city"
        ],
        "weight": 11
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 13
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 14
      },
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 16
      },
      {
        "label": "Juventus",
        "aliases": [
          "juve",
          "juventus"
        ],
        "weight": 15
      },
      {
        "label": "Inter Milan",
        "aliases": [
          "inter",
          "inter milan",
          "milan"
        ],
        "weight": 17
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan",
          "ac milan"
        ],
        "weight": 18
      },
      {
        "label": "Ajax",
        "aliases": [
          "ajax"
        ],
        "weight": 20
      },
      {
        "label": "Porto",
        "aliases": [
          "porto"
        ],
        "weight": 19
      },
      {
        "label": "Benfica",
        "aliases": [
          "benfica"
        ],
        "weight": 21
      },
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb",
          "borussia dortmund"
        ],
        "weight": 22
      },
      {
        "label": "Paris Saint-Germain",
        "aliases": [
          "psg",
          "paris saint-germain",
          "saint-germain"
        ],
        "weight": 23
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atletico madrid",
          "madrid"
        ],
        "weight": 24
      },
      {
        "label": "Sevilla",
        "aliases": [
          "sevilla"
        ],
        "weight": 26
      },
      {
        "label": "Napoli",
        "aliases": [
          "napoli"
        ],
        "weight": 25
      },
      {
        "label": "Roma",
        "aliases": [
          "roma"
        ],
        "weight": 27
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 28
      },
      {
        "label": "Celtic",
        "aliases": [
          "celtic"
        ],
        "weight": 30
      },
      {
        "label": "Galatasaray",
        "aliases": [
          "galatasaray"
        ],
        "weight": 29
      },
      {
        "label": "Olympiacos",
        "aliases": [
          "olympiacos"
        ],
        "weight": 31
      },
      {
        "label": "Shakhtar Donetsk",
        "aliases": [
          "shakhtar",
          "shakhtar donetsk",
          "donetsk"
        ],
        "weight": 33
      },
      {
        "label": "Dynamo Kyiv",
        "aliases": [
          "dynamo kyiv",
          "kyiv"
        ],
        "weight": 34
      },
      {
        "label": "Red Bull Salzburg",
        "aliases": [
          "salzburg",
          "red bull salzburg"
        ],
        "weight": 35
      },
      {
        "label": "Club Brugge",
        "aliases": [
          "brugge",
          "club brugge"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "europa-group-stage-club",
    "prompt": "Name a club that has played in a Europa League group stage or league phase.",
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
        "weight": 9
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
        "label": "Manchester United",
        "aliases": [
          "man united",
          "manchester united",
          "united"
        ],
        "weight": 12
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "manchester city",
          "city"
        ],
        "weight": 11
      },
      {
        "label": "Liverpool",
        "aliases": [
          "liverpool"
        ],
        "weight": 13
      },
      {
        "label": "Chelsea",
        "aliases": [
          "chelsea"
        ],
        "weight": 14
      },
      {
        "label": "Arsenal",
        "aliases": [
          "arsenal"
        ],
        "weight": 16
      },
      {
        "label": "Juventus",
        "aliases": [
          "juve",
          "juventus"
        ],
        "weight": 15
      },
      {
        "label": "Inter Milan",
        "aliases": [
          "inter",
          "inter milan",
          "milan"
        ],
        "weight": 17
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan",
          "ac milan"
        ],
        "weight": 18
      },
      {
        "label": "Ajax",
        "aliases": [
          "ajax"
        ],
        "weight": 20
      },
      {
        "label": "Porto",
        "aliases": [
          "porto"
        ],
        "weight": 19
      },
      {
        "label": "Benfica",
        "aliases": [
          "benfica"
        ],
        "weight": 21
      },
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb",
          "borussia dortmund"
        ],
        "weight": 22
      },
      {
        "label": "Paris Saint-Germain",
        "aliases": [
          "psg",
          "paris saint-germain",
          "saint-germain"
        ],
        "weight": 23
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atletico madrid",
          "madrid"
        ],
        "weight": 24
      },
      {
        "label": "Sevilla",
        "aliases": [
          "sevilla"
        ],
        "weight": 26
      },
      {
        "label": "Napoli",
        "aliases": [
          "napoli"
        ],
        "weight": 25
      },
      {
        "label": "Roma",
        "aliases": [
          "roma"
        ],
        "weight": 27
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham hotspur",
          "hotspur"
        ],
        "weight": 28
      },
      {
        "label": "Celtic",
        "aliases": [
          "celtic"
        ],
        "weight": 30
      },
      {
        "label": "Galatasaray",
        "aliases": [
          "galatasaray"
        ],
        "weight": 29
      },
      {
        "label": "Olympiacos",
        "aliases": [
          "olympiacos"
        ],
        "weight": 31
      },
      {
        "label": "Shakhtar Donetsk",
        "aliases": [
          "shakhtar",
          "shakhtar donetsk",
          "donetsk"
        ],
        "weight": 33
      },
      {
        "label": "Dynamo Kyiv",
        "aliases": [
          "dynamo kyiv",
          "kyiv"
        ],
        "weight": 34
      },
      {
        "label": "Red Bull Salzburg",
        "aliases": [
          "salzburg",
          "red bull salzburg"
        ],
        "weight": 35
      },
      {
        "label": "Club Brugge",
        "aliases": [
          "brugge",
          "club brugge"
        ],
        "weight": 36
      },
      {
        "label": "Villarreal",
        "aliases": [
          "villarreal"
        ],
        "weight": 20
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester",
          "leicester city",
          "city"
        ],
        "weight": 22
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham",
          "west ham united",
          "united"
        ],
        "weight": 18
      },
      {
        "label": "Eintracht Frankfurt",
        "aliases": [
          "frankfurt",
          "eintracht frankfurt"
        ],
        "weight": 16
      },
      {
        "label": "Feyenoord",
        "aliases": [
          "feyenoord"
        ],
        "weight": 19
      },
      {
        "label": "AZ Alkmaar",
        "aliases": [
          "az",
          "az alkmaar",
          "alkmaar"
        ],
        "weight": 28
      },
      {
        "label": "Anderlecht",
        "aliases": [
          "anderlecht"
        ],
        "weight": 30
      },
      {
        "label": "Gent",
        "aliases": [
          "gent"
        ],
        "weight": 32
      },
      {
        "label": "Basel",
        "aliases": [
          "basel"
        ],
        "weight": 26
      },
      {
        "label": "FC Copenhagen",
        "aliases": [
          "copenhagen",
          "fc copenhagen"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "world-cup-semifinalist",
    "prompt": "Name a nation that has reached a FIFA World Cup semi-final.",
    "answers": [
      {
        "label": "Brazil",
        "aliases": [
          "brazil"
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
        "label": "Italy",
        "aliases": [
          "italy"
        ],
        "weight": 12
      },
      {
        "label": "Argentina",
        "aliases": [
          "argentina"
        ],
        "weight": 11
      },
      {
        "label": "France",
        "aliases": [
          "france"
        ],
        "weight": 14
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland",
          "netherlands"
        ],
        "weight": 16
      },
      {
        "label": "England",
        "aliases": [
          "england"
        ],
        "weight": 15
      },
      {
        "label": "Spain",
        "aliases": [
          "spain"
        ],
        "weight": 17
      },
      {
        "label": "Uruguay",
        "aliases": [
          "uruguay"
        ],
        "weight": 18
      },
      {
        "label": "Sweden",
        "aliases": [
          "sweden"
        ],
        "weight": 20
      },
      {
        "label": "Croatia",
        "aliases": [
          "croatia"
        ],
        "weight": 19
      },
      {
        "label": "Portugal",
        "aliases": [
          "portugal"
        ],
        "weight": 22
      },
      {
        "label": "Belgium",
        "aliases": [
          "belgium"
        ],
        "weight": 21
      },
      {
        "label": "Poland",
        "aliases": [
          "poland"
        ],
        "weight": 24
      },
      {
        "label": "Austria",
        "aliases": [
          "austria"
        ],
        "weight": 26
      },
      {
        "label": "Hungary",
        "aliases": [
          "hungary"
        ],
        "weight": 23
      },
      {
        "label": "Soviet Union",
        "aliases": [
          "ussr",
          "russia",
          "soviet union",
          "union"
        ],
        "weight": 25
      },
      {
        "label": "Yugoslavia",
        "aliases": [
          "serbia",
          "yugoslavia"
        ],
        "weight": 28
      },
      {
        "label": "Czechoslovakia",
        "aliases": [
          "czechia",
          "czechoslovakia"
        ],
        "weight": 27
      },
      {
        "label": "Turkey",
        "aliases": [
          "turkey"
        ],
        "weight": 29
      },
      {
        "label": "South Korea",
        "aliases": [
          "korea",
          "south korea"
        ],
        "weight": 30
      },
      {
        "label": "United States",
        "aliases": [
          "usa",
          "united states",
          "states"
        ],
        "weight": 32
      },
      {
        "label": "Bulgaria",
        "aliases": [
          "bulgaria"
        ],
        "weight": 34
      },
      {
        "label": "Chile",
        "aliases": [
          "chile"
        ],
        "weight": 31
      }
    ]
  }
];
