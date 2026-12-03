import type { Question } from "./types";

/** Large factual bank — generated; prefer objective multi-answer prompts. */
export const EXTRA_QUESTIONS: Question[] = [
  {
    "id": "pl-golden-boot-winner",
    "prompt": "Name a Premier League Golden Boot winner.",
    "answers": [
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 8
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 10
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 12
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez"
        ],
        "weight": 14
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 11
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 13
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 9
      },
      {
        "label": "Kevin Phillips",
        "aliases": [
          "phillips"
        ],
        "weight": 28
      },
      {
        "label": "Jimmy Floyd Hasselbaink",
        "aliases": [
          "hasselbaink"
        ],
        "weight": 30
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy",
          "rvn"
        ],
        "weight": 18
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba"
        ],
        "weight": 20
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie"
        ],
        "weight": 16
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 22
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "auba"
        ],
        "weight": 26
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane"
        ],
        "weight": 24
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son",
          "heung min son"
        ],
        "weight": 19
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "anelka"
        ],
        "weight": 32
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "yorke"
        ],
        "weight": 34
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 21
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole"
        ],
        "weight": 33
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham"
        ],
        "weight": 35
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez"
        ],
        "weight": 31
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov"
        ],
        "weight": 29
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres"
        ],
        "weight": 27
      },
      {
        "label": "Chris Sutton",
        "aliases": [
          "sutton"
        ],
        "weight": 38
      },
      {
        "label": "Dion Dublin",
        "aliases": [
          "dublin"
        ],
        "weight": 40
      },
      {
        "label": "Andrew Cole",
        "aliases": [
          "andy cole"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "pl-title-winning-manager",
    "prompt": "Name a manager who has won the Premier League.",
    "answers": [
      {
        "label": "Sir Alex Ferguson",
        "aliases": [
          "ferguson",
          "saf",
          "fergie"
        ],
        "weight": 8
      },
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep"
        ],
        "weight": 10
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho"
        ],
        "weight": 12
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp"
        ],
        "weight": 14
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti"
        ],
        "weight": 18
      },
      {
        "label": "Antonio Conte",
        "aliases": [
          "conte"
        ],
        "weight": 20
      },
      {
        "label": "Claudio Ranieri",
        "aliases": [
          "ranieri"
        ],
        "weight": 22
      },
      {
        "label": "Manuel Pellegrini",
        "aliases": [
          "pellegrini"
        ],
        "weight": 26
      },
      {
        "label": "Roberto Mancini",
        "aliases": [
          "mancini"
        ],
        "weight": 24
      },
      {
        "label": "Arsene Wenger",
        "aliases": [
          "wenger"
        ],
        "weight": 16
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish"
        ],
        "weight": 28
      },
      {
        "label": "Mikel Arteta",
        "aliases": [
          "arteta"
        ],
        "weight": 15
      }
    ]
  },
  {
    "id": "pl-champion-club",
    "prompt": "Name a club that has won the Premier League.",
    "answers": [
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "united"
        ],
        "weight": 8
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "city"
        ],
        "weight": 9
      },
      {
        "label": "Chelsea",
        "weight": 12
      },
      {
        "label": "Arsenal",
        "weight": 11
      },
      {
        "label": "Liverpool",
        "weight": 13
      },
      {
        "label": "Blackburn Rovers",
        "aliases": [
          "blackburn"
        ],
        "weight": 20
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester"
        ],
        "weight": 16
      }
    ]
  },
  {
    "id": "pl-100-goals",
    "prompt": "Name a player with 100 or more Premier League goals.",
    "answers": [
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 8
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 10
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 12
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole"
        ],
        "weight": 18
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 14
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 13
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler"
        ],
        "weight": 22
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 16
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe"
        ],
        "weight": 24
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 20
      },
      {
        "label": "Les Ferdinand",
        "aliases": [
          "ferdinand"
        ],
        "weight": 28
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham"
        ],
        "weight": 26
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie"
        ],
        "weight": 19
      },
      {
        "label": "Jamie Vardy",
        "aliases": [
          "vardy"
        ],
        "weight": 21
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 11
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "lukaku"
        ],
        "weight": 23
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba"
        ],
        "weight": 17
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "yorke"
        ],
        "weight": 30
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "anelka"
        ],
        "weight": 27
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling"
        ],
        "weight": 31
      },
      {
        "label": "Peter Crouch",
        "aliases": [
          "crouch"
        ],
        "weight": 33
      },
      {
        "label": "Emmanuel Adebayor",
        "aliases": [
          "adebayor"
        ],
        "weight": 34
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres"
        ],
        "weight": 32
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez"
        ],
        "weight": 35
      },
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "solskjaer"
        ],
        "weight": 36
      },
      {
        "label": "Matt Le Tissier",
        "aliases": [
          "le tissier"
        ],
        "weight": 38
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 15
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez"
        ],
        "weight": 25
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane"
        ],
        "weight": 29
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son"
        ],
        "weight": 29
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 37
      },
      {
        "label": "Ian Wright",
        "aliases": [
          "wright"
        ],
        "weight": 39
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
          "giggs"
        ],
        "weight": 8
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas"
        ],
        "weight": 10
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb"
        ],
        "weight": 9
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 12
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 14
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 15
      },
      {
        "label": "David Silva",
        "aliases": [
          "silva"
        ],
        "weight": 13
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "özil",
          "mesut"
        ],
        "weight": 11
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 16
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp"
        ],
        "weight": 18
      },
      {
        "label": "Christian Eriksen",
        "aliases": [
          "eriksen"
        ],
        "weight": 20
      },
      {
        "label": "James Ward-Prowse",
        "aliases": [
          "ward prowse",
          "jwp"
        ],
        "weight": 28
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 19
      },
      {
        "label": "Bruno Fernandes",
        "aliases": [
          "bruno"
        ],
        "weight": 17
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham"
        ],
        "weight": 21
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham"
        ],
        "weight": 30
      },
      {
        "label": "Matthew Le Tissier",
        "aliases": [
          "le tissier",
          "matt le tissier"
        ],
        "weight": 32
      },
      {
        "label": "Robert Pires",
        "aliases": [
          "pires"
        ],
        "weight": 24
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata"
        ],
        "weight": 26
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent",
          "taa"
        ],
        "weight": 22
      },
      {
        "label": "Andrew Robertson",
        "aliases": [
          "robertson"
        ],
        "weight": 27
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "scholes"
        ],
        "weight": 23
      },
      {
        "label": "Gareth Barry",
        "aliases": [
          "barry"
        ],
        "weight": 29
      },
      {
        "label": "James Milner",
        "aliases": [
          "milner"
        ],
        "weight": 25
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "hazard"
        ],
        "weight": 31
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son"
        ],
        "weight": 33
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling"
        ],
        "weight": 35
      },
      {
        "label": "Aaron Ramsey",
        "aliases": [
          "ramsey"
        ],
        "weight": 34
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov"
        ],
        "weight": 36
      },
      {
        "label": "Ashley Young",
        "aliases": [
          "young"
        ],
        "weight": 37
      },
      {
        "label": "Stewart Downing",
        "aliases": [
          "downing"
        ],
        "weight": 38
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
          "shearer"
        ],
        "weight": 10
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 12
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 14
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez"
        ],
        "weight": 16
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 13
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 15
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 11
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler"
        ],
        "weight": 20
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 18
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov"
        ],
        "weight": 22
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 17
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 19
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane"
        ],
        "weight": 24
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son"
        ],
        "weight": 23
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "yorke"
        ],
        "weight": 28
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole"
        ],
        "weight": 26
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe"
        ],
        "weight": 25
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy"
        ],
        "weight": 21
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba"
        ],
        "weight": 27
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
          "keane"
        ],
        "weight": 10
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry"
        ],
        "weight": 12
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira"
        ],
        "weight": 14
      },
      {
        "label": "Vincent Kompany",
        "aliases": [
          "kompany"
        ],
        "weight": 16
      },
      {
        "label": "Wes Morgan",
        "aliases": [
          "morgan"
        ],
        "weight": 22
      },
      {
        "label": "Tony Adams",
        "aliases": [
          "adams"
        ],
        "weight": 18
      },
      {
        "label": "Steve Bruce",
        "aliases": [
          "bruce"
        ],
        "weight": 26
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand"
        ],
        "weight": 20
      },
      {
        "label": "Nemanja Vidic",
        "aliases": [
          "vidic"
        ],
        "weight": 21
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "vvd"
        ],
        "weight": 19
      },
      {
        "label": "Cesar Azpilicueta",
        "aliases": [
          "azpilicueta"
        ],
        "weight": 29
      },
      {
        "label": "Martin Odegaard",
        "aliases": [
          "odegaard"
        ],
        "weight": 27
      },
      {
        "label": "Fernandinho",
        "weight": 30
      },
      {
        "label": "Gary Pallister",
        "aliases": [
          "pallister"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "pl-relegated-champion",
    "prompt": "Name a club that won the Premier League then was later relegated.",
    "answers": [
      {
        "label": "Blackburn Rovers",
        "aliases": [
          "blackburn"
        ],
        "weight": 12
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester"
        ],
        "weight": 10
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city"
        ],
        "weight": 20
      },
      {
        "label": "Chelsea",
        "weight": 28
      }
    ]
  },
  {
    "id": "fa-cup-winner",
    "prompt": "Name a club that has won the FA Cup.",
    "answers": [
      {
        "label": "Arsenal",
        "weight": 8
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "man utd"
        ],
        "weight": 10
      },
      {
        "label": "Chelsea",
        "weight": 12
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "tottenham",
          "spurs"
        ],
        "weight": 14
      },
      {
        "label": "Liverpool",
        "weight": 11
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city"
        ],
        "weight": 13
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa"
        ],
        "weight": 18
      },
      {
        "label": "Newcastle United",
        "aliases": [
          "newcastle"
        ],
        "weight": 20
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham"
        ],
        "weight": 22
      },
      {
        "label": "Everton",
        "weight": 16
      },
      {
        "label": "Wolverhampton Wanderers",
        "aliases": [
          "wolves"
        ],
        "weight": 26
      },
      {
        "label": "Blackburn Rovers",
        "aliases": [
          "blackburn"
        ],
        "weight": 24
      },
      {
        "label": "Portsmouth",
        "weight": 28
      },
      {
        "label": "Wigan Athletic",
        "aliases": [
          "wigan"
        ],
        "weight": 30
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester"
        ],
        "weight": 19
      },
      {
        "label": "Coventry City",
        "aliases": [
          "coventry"
        ],
        "weight": 34
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich"
        ],
        "weight": 32
      },
      {
        "label": "Sunderland",
        "weight": 33
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest"
        ],
        "weight": 29
      },
      {
        "label": "Sheffield United",
        "aliases": [
          "blades"
        ],
        "weight": 35
      },
      {
        "label": "Sheffield Wednesday",
        "aliases": [
          "wednesday"
        ],
        "weight": 36
      },
      {
        "label": "West Bromwich Albion",
        "aliases": [
          "west brom",
          "wba"
        ],
        "weight": 37
      },
      {
        "label": "Crystal Palace",
        "aliases": [
          "palace"
        ],
        "weight": 38
      },
      {
        "label": "Cardiff City",
        "aliases": [
          "cardiff"
        ],
        "weight": 40
      },
      {
        "label": "Barnsley",
        "weight": 42
      }
    ]
  },
  {
    "id": "efl-cup-winner",
    "prompt": "Name a club that has won the English League Cup.",
    "answers": [
      {
        "label": "Liverpool",
        "weight": 8
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city"
        ],
        "weight": 9
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 12
      },
      {
        "label": "Chelsea",
        "weight": 11
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa"
        ],
        "weight": 16
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham"
        ],
        "weight": 18
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester"
        ],
        "weight": 20
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest"
        ],
        "weight": 22
      },
      {
        "label": "Norwich City",
        "aliases": [
          "norwich"
        ],
        "weight": 28
      },
      {
        "label": "Birmingham City",
        "aliases": [
          "birmingham"
        ],
        "weight": 26
      },
      {
        "label": "Swansea City",
        "aliases": [
          "swansea"
        ],
        "weight": 30
      },
      {
        "label": "Middlesbrough",
        "weight": 32
      },
      {
        "label": "Luton Town",
        "aliases": [
          "luton"
        ],
        "weight": 34
      },
      {
        "label": "Stoke City",
        "aliases": [
          "stoke"
        ],
        "weight": 31
      },
      {
        "label": "Queens Park Rangers",
        "aliases": [
          "qpr"
        ],
        "weight": 33
      },
      {
        "label": "Sheffield Wednesday",
        "aliases": [
          "wednesday"
        ],
        "weight": 35
      },
      {
        "label": "Oxford United",
        "aliases": [
          "oxford"
        ],
        "weight": 38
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
          "shilton"
        ],
        "weight": 12
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 10
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham"
        ],
        "weight": 14
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 16
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 18
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "cole"
        ],
        "weight": 20
      },
      {
        "label": "Bobby Moore",
        "aliases": [
          "moore"
        ],
        "weight": 22
      },
      {
        "label": "Bobby Charlton",
        "aliases": [
          "charlton"
        ],
        "weight": 15
      },
      {
        "label": "Billy Wright",
        "aliases": [
          "wright"
        ],
        "weight": 24
      },
      {
        "label": "Bryan Robson",
        "aliases": [
          "robson"
        ],
        "weight": 26
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 19
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry"
        ],
        "weight": 21
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand"
        ],
        "weight": 23
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "neville"
        ],
        "weight": 28
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 9
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "henderson"
        ],
        "weight": 30
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling"
        ],
        "weight": 27
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "walker"
        ],
        "weight": 29
      },
      {
        "label": "Jordan Pickford",
        "aliases": [
          "pickford"
        ],
        "weight": 31
      },
      {
        "label": "Declan Rice",
        "aliases": [
          "rice"
        ],
        "weight": 33
      },
      {
        "label": "Gareth Southgate",
        "aliases": [
          "southgate"
        ],
        "weight": 34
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
          "kane"
        ],
        "weight": 8
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 10
      },
      {
        "label": "Bobby Charlton",
        "aliases": [
          "charlton"
        ],
        "weight": 18
      },
      {
        "label": "Gary Lineker",
        "aliases": [
          "lineker"
        ],
        "weight": 16
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 20
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 14
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 22
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 24
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham"
        ],
        "weight": 26
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling"
        ],
        "weight": 28
      },
      {
        "label": "Marcus Rashford",
        "aliases": [
          "rashford"
        ],
        "weight": 30
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe"
        ],
        "weight": 40
      },
      {
        "label": "Peter Crouch",
        "aliases": [
          "crouch"
        ],
        "weight": 35
      },
      {
        "label": "Tom Finney",
        "aliases": [
          "finney"
        ],
        "weight": 42
      },
      {
        "label": "Nat Lofthouse",
        "aliases": [
          "lofthouse"
        ],
        "weight": 44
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
          "moore"
        ],
        "weight": 8
      },
      {
        "label": "Bobby Charlton",
        "aliases": [
          "charlton"
        ],
        "weight": 10
      },
      {
        "label": "Geoff Hurst",
        "aliases": [
          "hurst"
        ],
        "weight": 12
      },
      {
        "label": "Gordon Banks",
        "aliases": [
          "banks"
        ],
        "weight": 14
      },
      {
        "label": "Alan Ball",
        "aliases": [
          "ball"
        ],
        "weight": 18
      },
      {
        "label": "Martin Peters",
        "aliases": [
          "peters"
        ],
        "weight": 20
      },
      {
        "label": "Nobby Stiles",
        "aliases": [
          "stiles"
        ],
        "weight": 22
      },
      {
        "label": "Jack Charlton",
        "aliases": [
          "jack charlton"
        ],
        "weight": 16
      },
      {
        "label": "Roger Hunt",
        "aliases": [
          "hunt"
        ],
        "weight": 24
      },
      {
        "label": "Ray Wilson",
        "aliases": [
          "wilson"
        ],
        "weight": 28
      },
      {
        "label": "George Cohen",
        "aliases": [
          "cohen"
        ],
        "weight": 30
      },
      {
        "label": "Jimmy Greaves",
        "aliases": [
          "greaves"
        ],
        "weight": 26
      },
      {
        "label": "Ian Callaghan",
        "aliases": [
          "callaghan"
        ],
        "weight": 32
      },
      {
        "label": "Ron Flowers",
        "aliases": [
          "flowers"
        ],
        "weight": 34
      },
      {
        "label": "John Connelly",
        "aliases": [
          "connelly"
        ],
        "weight": 36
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
          "henry"
        ],
        "weight": 8
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira"
        ],
        "weight": 12
      },
      {
        "label": "Robert Pires",
        "aliases": [
          "pires"
        ],
        "weight": 16
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp"
        ],
        "weight": 14
      },
      {
        "label": "Sol Campbell",
        "aliases": [
          "campbell"
        ],
        "weight": 20
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ash cole"
        ],
        "weight": 22
      },
      {
        "label": "Freddie Ljungberg",
        "aliases": [
          "ljungberg"
        ],
        "weight": 26
      },
      {
        "label": "Jens Lehmann",
        "aliases": [
          "lehmann"
        ],
        "weight": 24
      },
      {
        "label": "Gilberto Silva",
        "aliases": [
          "gilberto"
        ],
        "weight": 30
      },
      {
        "label": "Kolo Toure",
        "aliases": [
          "toure"
        ],
        "weight": 28
      },
      {
        "label": "Lauren",
        "weight": 40
      },
      {
        "label": "Ray Parlour",
        "aliases": [
          "parlour"
        ],
        "weight": 35
      },
      {
        "label": "Edu",
        "weight": 38
      },
      {
        "label": "Nwankwo Kanu",
        "aliases": [
          "kanu"
        ],
        "weight": 36
      },
      {
        "label": "Jose Antonio Reyes",
        "aliases": [
          "reyes"
        ],
        "weight": 34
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
          "lampard"
        ],
        "weight": 10
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry"
        ],
        "weight": 12
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba"
        ],
        "weight": 14
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech"
        ],
        "weight": 18
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "ash cole"
        ],
        "weight": 28
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante",
          "ngolo kante"
        ],
        "weight": 16
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "hazard"
        ],
        "weight": 15
      },
      {
        "label": "Diego Costa",
        "aliases": [
          "costa"
        ],
        "weight": 30
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas"
        ],
        "weight": 32
      },
      {
        "label": "Oscar",
        "weight": 45
      },
      {
        "label": "Willian",
        "weight": 40
      },
      {
        "label": "Gary Cahill",
        "aliases": [
          "cahill"
        ],
        "weight": 35
      },
      {
        "label": "Branislav Ivanovic",
        "aliases": [
          "ivanovic"
        ],
        "weight": 38
      },
      {
        "label": "Michael Essien",
        "aliases": [
          "essien"
        ],
        "weight": 36
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele"
        ],
        "weight": 42
      },
      {
        "label": "Ricardo Carvalho",
        "aliases": [
          "carvalho"
        ],
        "weight": 34
      },
      {
        "label": "Joe Cole",
        "aliases": [
          "joe cole"
        ],
        "weight": 33
      },
      {
        "label": "Florent Malouda",
        "aliases": [
          "malouda"
        ],
        "weight": 37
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
          "kdb"
        ],
        "weight": 8
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 10
      },
      {
        "label": "Vincent Kompany",
        "aliases": [
          "kompany"
        ],
        "weight": 14
      },
      {
        "label": "David Silva",
        "aliases": [
          "silva"
        ],
        "weight": 12
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "toure"
        ],
        "weight": 18
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling"
        ],
        "weight": 16
      },
      {
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo"
        ],
        "weight": 20
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden"
        ],
        "weight": 15
      },
      {
        "label": "Rodri",
        "weight": 13
      },
      {
        "label": "Ederson",
        "weight": 22
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "walker"
        ],
        "weight": 24
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan"
        ],
        "weight": 19
      },
      {
        "label": "Fernandinho",
        "weight": 26
      },
      {
        "label": "Ruben Dias",
        "aliases": [
          "dias"
        ],
        "weight": 21
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 11
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish"
        ],
        "weight": 28
      },
      {
        "label": "John Stones",
        "aliases": [
          "stones"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "liverpool-pl-winner",
    "prompt": "Name a player who won the Premier League with Liverpool in 2019-20.",
    "answers": [
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 8
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane"
        ],
        "weight": 10
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "vvd"
        ],
        "weight": 12
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "henderson"
        ],
        "weight": 14
      },
      {
        "label": "Roberto Firmino",
        "aliases": [
          "firmino"
        ],
        "weight": 16
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker"
        ],
        "weight": 15
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent",
          "taa"
        ],
        "weight": 18
      },
      {
        "label": "Andrew Robertson",
        "aliases": [
          "robertson"
        ],
        "weight": 20
      },
      {
        "label": "Fabinho",
        "weight": 24
      },
      {
        "label": "Georginio Wijnaldum",
        "aliases": [
          "wijnaldum"
        ],
        "weight": 22
      },
      {
        "label": "Joe Gomez",
        "aliases": [
          "gomez"
        ],
        "weight": 28
      },
      {
        "label": "Alex Oxlade-Chamberlain",
        "aliases": [
          "oxlade chamberlain",
          "ox"
        ],
        "weight": 30
      },
      {
        "label": "Divock Origi",
        "aliases": [
          "origi"
        ],
        "weight": 26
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
          "beckham"
        ],
        "weight": 10
      },
      {
        "label": "Ryan Giggs",
        "aliases": [
          "giggs"
        ],
        "weight": 12
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "scholes"
        ],
        "weight": 14
      },
      {
        "label": "Roy Keane",
        "aliases": [
          "keane"
        ],
        "weight": 16
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel"
        ],
        "weight": 18
      },
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "solskjaer"
        ],
        "weight": 15
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham"
        ],
        "weight": 20
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "yorke"
        ],
        "weight": 22
      },
      {
        "label": "Andy Cole",
        "aliases": [
          "cole"
        ],
        "weight": 24
      },
      {
        "label": "Gary Neville",
        "aliases": [
          "neville"
        ],
        "weight": 26
      },
      {
        "label": "Jaap Stam",
        "aliases": [
          "stam"
        ],
        "weight": 28
      },
      {
        "label": "Denis Irwin",
        "aliases": [
          "irwin"
        ],
        "weight": 30
      },
      {
        "label": "Nicky Butt",
        "aliases": [
          "butt"
        ],
        "weight": 32
      },
      {
        "label": "Ronny Johnsen",
        "aliases": [
          "johnsen"
        ],
        "weight": 34
      },
      {
        "label": "Jesper Blomqvist",
        "aliases": [
          "blomqvist"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "leicester-2016",
    "prompt": "Name a player from Leicester City's 2015-16 Premier League winning squad.",
    "answers": [
      {
        "label": "Jamie Vardy",
        "aliases": [
          "vardy"
        ],
        "weight": 8
      },
      {
        "label": "Riyad Mahrez",
        "aliases": [
          "mahrez"
        ],
        "weight": 10
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante"
        ],
        "weight": 12
      },
      {
        "label": "Wes Morgan",
        "aliases": [
          "morgan"
        ],
        "weight": 14
      },
      {
        "label": "Kasper Schmeichel",
        "aliases": [
          "schmeichel"
        ],
        "weight": 16
      },
      {
        "label": "Danny Drinkwater",
        "aliases": [
          "drinkwater"
        ],
        "weight": 20
      },
      {
        "label": "Christian Fuchs",
        "aliases": [
          "fuchs"
        ],
        "weight": 24
      },
      {
        "label": "Robert Huth",
        "aliases": [
          "huth"
        ],
        "weight": 22
      },
      {
        "label": "Shinji Okazaki",
        "aliases": [
          "okazaki"
        ],
        "weight": 26
      },
      {
        "label": "Marc Albrighton",
        "aliases": [
          "albrighton"
        ],
        "weight": 28
      },
      {
        "label": "Danny Simpson",
        "aliases": [
          "simpson"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "ucl-english-club",
    "prompt": "Name an English club that has won the Champions League or European Cup.",
    "answers": [
      {
        "label": "Liverpool",
        "weight": 8
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "man utd",
          "united"
        ],
        "weight": 10
      },
      {
        "label": "Chelsea",
        "weight": 12
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "city"
        ],
        "weight": 14
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest"
        ],
        "weight": 20
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa"
        ],
        "weight": 22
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
          "real"
        ],
        "weight": 8
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan"
        ],
        "weight": 12
      },
      {
        "label": "Bayern Munich",
        "aliases": [
          "bayern"
        ],
        "weight": 10
      },
      {
        "label": "Liverpool",
        "weight": 11
      },
      {
        "label": "Barcelona",
        "aliases": [
          "barca"
        ],
        "weight": 13
      },
      {
        "label": "Ajax",
        "weight": 18
      },
      {
        "label": "Inter Milan",
        "aliases": [
          "inter",
          "internazionale"
        ],
        "weight": 16
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "united"
        ],
        "weight": 14
      },
      {
        "label": "Juventus",
        "aliases": [
          "juve"
        ],
        "weight": 20
      },
      {
        "label": "Benfica",
        "weight": 24
      },
      {
        "label": "Porto",
        "aliases": [
          "fc porto"
        ],
        "weight": 22
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest"
        ],
        "weight": 26
      },
      {
        "label": "Chelsea",
        "weight": 15
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city",
          "city"
        ],
        "weight": 17
      },
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb"
        ],
        "weight": 28
      },
      {
        "label": "Marseille",
        "aliases": [
          "om"
        ],
        "weight": 30
      },
      {
        "label": "Steaua Bucharest",
        "aliases": [
          "steaua",
          "fcsb"
        ],
        "weight": 34
      },
      {
        "label": "Red Star Belgrade",
        "aliases": [
          "crvena zvezda",
          "red star"
        ],
        "weight": 32
      },
      {
        "label": "Hamburg",
        "aliases": [
          "hsv"
        ],
        "weight": 36
      },
      {
        "label": "Celtic",
        "weight": 38
      },
      {
        "label": "Feyenoord",
        "weight": 40
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa"
        ],
        "weight": 29
      },
      {
        "label": "PSV Eindhoven",
        "aliases": [
          "psv"
        ],
        "weight": 35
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
          "ancelotti"
        ],
        "weight": 8
      },
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep"
        ],
        "weight": 10
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane"
        ],
        "weight": 12
      },
      {
        "label": "Sir Alex Ferguson",
        "aliases": [
          "ferguson",
          "saf"
        ],
        "weight": 14
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho"
        ],
        "weight": 16
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp"
        ],
        "weight": 18
      },
      {
        "label": "Bob Paisley",
        "aliases": [
          "paisley"
        ],
        "weight": 20
      },
      {
        "label": "Arrigo Sacchi",
        "aliases": [
          "sacchi"
        ],
        "weight": 24
      },
      {
        "label": "Ottmar Hitzfeld",
        "aliases": [
          "hitzfeld"
        ],
        "weight": 26
      },
      {
        "label": "Vicente del Bosque",
        "aliases": [
          "del bosque"
        ],
        "weight": 28
      },
      {
        "label": "Jupp Heynckes",
        "aliases": [
          "heynckes"
        ],
        "weight": 22
      },
      {
        "label": "Thomas Tuchel",
        "aliases": [
          "tuchel"
        ],
        "weight": 19
      },
      {
        "label": "Rafael Benitez",
        "aliases": [
          "benitez"
        ],
        "weight": 25
      },
      {
        "label": "Louis van Gaal",
        "aliases": [
          "van gaal"
        ],
        "weight": 27
      },
      {
        "label": "Brian Clough",
        "aliases": [
          "clough"
        ],
        "weight": 29
      },
      {
        "label": "Helenio Herrera",
        "aliases": [
          "herrera"
        ],
        "weight": 32
      },
      {
        "label": "Ernst Happel",
        "aliases": [
          "happel"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "europa-league-winner",
    "prompt": "Name a club that has won the Europa League or UEFA Cup.",
    "answers": [
      {
        "label": "Sevilla",
        "weight": 8
      },
      {
        "label": "Liverpool",
        "weight": 10
      },
      {
        "label": "Inter Milan",
        "aliases": [
          "inter"
        ],
        "weight": 14
      },
      {
        "label": "Juventus",
        "aliases": [
          "juve"
        ],
        "weight": 16
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atleti"
        ],
        "weight": 12
      },
      {
        "label": "Chelsea",
        "weight": 15
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 18
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham"
        ],
        "weight": 22
      },
      {
        "label": "Porto",
        "weight": 20
      },
      {
        "label": "Ajax",
        "weight": 24
      },
      {
        "label": "Parma",
        "weight": 28
      },
      {
        "label": "Villarreal",
        "weight": 26
      },
      {
        "label": "Eintracht Frankfurt",
        "aliases": [
          "frankfurt"
        ],
        "weight": 19
      },
      {
        "label": "Valencia",
        "weight": 27
      },
      {
        "label": "Galatasaray",
        "weight": 34
      },
      {
        "label": "Feyenoord",
        "weight": 29
      },
      {
        "label": "Shakhtar Donetsk",
        "aliases": [
          "shakhtar"
        ],
        "weight": 35
      },
      {
        "label": "Anderlecht",
        "weight": 36
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich"
        ],
        "weight": 38
      },
      {
        "label": "Napoli",
        "weight": 30
      }
    ]
  },
  {
    "id": "conference-winner",
    "prompt": "Name a club that has won the UEFA Conference League.",
    "answers": [
      {
        "label": "Roma",
        "aliases": [
          "as roma"
        ],
        "weight": 12
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham"
        ],
        "weight": 14
      },
      {
        "label": "Olympiacos",
        "aliases": [
          "olympiakos"
        ],
        "weight": 18
      },
      {
        "label": "Chelsea",
        "weight": 10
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
          "madrid"
        ],
        "weight": 8
      },
      {
        "label": "Barcelona",
        "aliases": [
          "barca"
        ],
        "weight": 10
      },
      {
        "label": "Bayern Munich",
        "aliases": [
          "bayern"
        ],
        "weight": 14
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united",
          "united"
        ],
        "weight": 16
      },
      {
        "label": "Chelsea",
        "weight": 18
      },
      {
        "label": "Liverpool",
        "weight": 20
      },
      {
        "label": "Corinthians",
        "weight": 24
      },
      {
        "label": "Sao Paulo",
        "aliases": [
          "são paulo"
        ],
        "weight": 26
      },
      {
        "label": "Internacional",
        "weight": 28
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city"
        ],
        "weight": 12
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan"
        ],
        "weight": 22
      },
      {
        "label": "Flamengo",
        "weight": 30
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
          "casillas"
        ],
        "weight": 12
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer"
        ],
        "weight": 14
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois"
        ],
        "weight": 16
      },
      {
        "label": "Keylor Navas",
        "aliases": [
          "navas"
        ],
        "weight": 22
      },
      {
        "label": "Ederson",
        "weight": 20
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker"
        ],
        "weight": 18
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech"
        ],
        "weight": 24
      },
      {
        "label": "Oliver Kahn",
        "aliases": [
          "kahn"
        ],
        "weight": 28
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar"
        ],
        "weight": 26
      },
      {
        "label": "Dida",
        "weight": 35
      },
      {
        "label": "Santiago Canizares",
        "aliases": [
          "canizares"
        ],
        "weight": 45
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "valdes"
        ],
        "weight": 30
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "reina"
        ],
        "weight": 34
      },
      {
        "label": "Jerzy Dudek",
        "aliases": [
          "dudek"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "ac-milan-ucl",
    "prompt": "Name a player who has won the Champions League with AC Milan.",
    "answers": [
      {
        "label": "Paolo Maldini",
        "aliases": [
          "maldini"
        ],
        "weight": 10
      },
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "pirlo"
        ],
        "weight": 14
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká"
        ],
        "weight": 16
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko"
        ],
        "weight": 18
      },
      {
        "label": "Clarence Seedorf",
        "aliases": [
          "seedorf"
        ],
        "weight": 22
      },
      {
        "label": "Alessandro Nesta",
        "aliases": [
          "nesta"
        ],
        "weight": 24
      },
      {
        "label": "Gennaro Gattuso",
        "aliases": [
          "gattuso"
        ],
        "weight": 26
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi",
          "pippo"
        ],
        "weight": 28
      },
      {
        "label": "Franco Baresi",
        "aliases": [
          "baresi"
        ],
        "weight": 20
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten"
        ],
        "weight": 25
      },
      {
        "label": "Ruud Gullit",
        "aliases": [
          "gullit"
        ],
        "weight": 32
      },
      {
        "label": "Dida",
        "weight": 40
      },
      {
        "label": "Cafu",
        "weight": 35
      },
      {
        "label": "Alessandro Costacurta",
        "aliases": [
          "costacurta"
        ],
        "weight": 34
      },
      {
        "label": "Pippo Inzaghi",
        "aliases": [
          "inzaghi"
        ],
        "weight": 29
      }
    ]
  },
  {
    "id": "liverpool-ucl-final-scorer",
    "prompt": "Name a player who has scored for Liverpool in a Champions League or European Cup final.",
    "answers": [
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 12
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 10
      },
      {
        "label": "Divock Origi",
        "aliases": [
          "origi"
        ],
        "weight": 18
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane"
        ],
        "weight": 14
      },
      {
        "label": "Roberto Firmino",
        "aliases": [
          "firmino"
        ],
        "weight": 20
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso"
        ],
        "weight": 24
      },
      {
        "label": "Dirk Kuyt",
        "aliases": [
          "kuyt"
        ],
        "weight": 26
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish"
        ],
        "weight": 16
      },
      {
        "label": "Alan Kennedy",
        "aliases": [
          "kennedy"
        ],
        "weight": 28
      },
      {
        "label": "Steve McManaman",
        "aliases": [
          "mcmanaman"
        ],
        "weight": 29
      },
      {
        "label": "Phil Neal",
        "aliases": [
          "neal"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "chelsea-ucl-final-scorer",
    "prompt": "Name a player who has scored for Chelsea in a Champions League final.",
    "answers": [
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba"
        ],
        "weight": 8
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 14
      },
      {
        "label": "Kai Havertz",
        "aliases": [
          "havertz"
        ],
        "weight": 12
      },
      {
        "label": "Branislav Ivanovic",
        "aliases": [
          "ivanovic"
        ],
        "weight": 24
      },
      {
        "label": "Salomon Kalou",
        "aliases": [
          "kalou"
        ],
        "weight": 28
      },
      {
        "label": "Florent Malouda",
        "aliases": [
          "malouda"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "manutd-euro-final-scorer",
    "prompt": "Name a player who has scored for Manchester United in a Champions League or European Cup final.",
    "answers": [
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "solskjaer"
        ],
        "weight": 10
      },
      {
        "label": "Teddy Sheringham",
        "aliases": [
          "sheringham"
        ],
        "weight": 14
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 12
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 18
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "scholes"
        ],
        "weight": 22
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham"
        ],
        "weight": 24
      },
      {
        "label": "Bobby Charlton",
        "aliases": [
          "charlton"
        ],
        "weight": 20
      }
    ]
  },
  {
    "id": "ucl-final-scorer-since-2015",
    "prompt": "Name a player who has scored in a Champions League final since 2015.",
    "answers": [
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 10
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale"
        ],
        "weight": 16
      },
      {
        "label": "Sergio Ramos",
        "aliases": [
          "ramos"
        ],
        "weight": 18
      },
      {
        "label": "Vinicius Junior",
        "aliases": [
          "vinicius",
          "vini jr",
          "vinicius jr"
        ],
        "weight": 14
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 20
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane"
        ],
        "weight": 22
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "giroud"
        ],
        "weight": 30
      },
      {
        "label": "Kai Havertz",
        "aliases": [
          "havertz"
        ],
        "weight": 24
      },
      {
        "label": "Rodrygo",
        "weight": 32
      },
      {
        "label": "Federico Valverde",
        "aliases": [
          "valverde"
        ],
        "weight": 35
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling"
        ],
        "weight": 38
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 12
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe"
        ],
        "weight": 26
      },
      {
        "label": "Raphael Varane",
        "aliases": [
          "varane"
        ],
        "weight": 34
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
          "vinicius"
        ],
        "weight": 12
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 14
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric"
        ],
        "weight": 16
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "kroos"
        ],
        "weight": 18
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois"
        ],
        "weight": 20
      },
      {
        "label": "Federico Valverde",
        "aliases": [
          "valverde"
        ],
        "weight": 28
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodrigo hernandez"
        ],
        "weight": 15
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden"
        ],
        "weight": 18
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 10
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb"
        ],
        "weight": 16
      },
      {
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo"
        ],
        "weight": 24
      },
      {
        "label": "Jude Bellingham",
        "aliases": [
          "bellingham"
        ],
        "weight": 14
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 22
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk",
          "vvd"
        ],
        "weight": 25
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent",
          "taa"
        ],
        "weight": 30
      },
      {
        "label": "Eduardo Camavinga",
        "aliases": [
          "camavinga"
        ],
        "weight": 40
      },
      {
        "label": "Aurelien Tchouameni",
        "aliases": [
          "tchouameni"
        ],
        "weight": 42
      },
      {
        "label": "Antonio Rudiger",
        "aliases": [
          "rudiger"
        ],
        "weight": 35
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan"
        ],
        "weight": 32
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish"
        ],
        "weight": 38
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante"
        ],
        "weight": 27
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "silva"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "ucl-final-english-manager",
    "prompt": "Name a manager who has taken an English club to a Champions League final.",
    "answers": [
      {
        "label": "Sir Alex Ferguson",
        "aliases": [
          "ferguson",
          "saf"
        ],
        "weight": 10
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp"
        ],
        "weight": 12
      },
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep"
        ],
        "weight": 14
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho"
        ],
        "weight": 16
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti"
        ],
        "weight": 18
      },
      {
        "label": "Rafael Benitez",
        "aliases": [
          "benitez"
        ],
        "weight": 20
      },
      {
        "label": "Thomas Tuchel",
        "aliases": [
          "tuchel"
        ],
        "weight": 19
      },
      {
        "label": "Avram Grant",
        "aliases": [
          "grant"
        ],
        "weight": 28
      },
      {
        "label": "Roberto Di Matteo",
        "aliases": [
          "di matteo"
        ],
        "weight": 24
      },
      {
        "label": "Arsene Wenger",
        "aliases": [
          "wenger"
        ],
        "weight": 26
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
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 9
      },
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff"
        ],
        "weight": 14
      },
      {
        "label": "Michel Platini",
        "aliases": [
          "platini"
        ],
        "weight": 16
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten"
        ],
        "weight": 18
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario"
        ],
        "weight": 12
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane"
        ],
        "weight": 13
      },
      {
        "label": "Ronaldinho",
        "weight": 15
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká"
        ],
        "weight": 17
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro"
        ],
        "weight": 24
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric"
        ],
        "weight": 19
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 20
      },
      {
        "label": "Rodri",
        "weight": 21
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo"
        ],
        "weight": 22
      },
      {
        "label": "Rivaldo",
        "weight": 23
      },
      {
        "label": "George Weah",
        "aliases": [
          "weah"
        ],
        "weight": 26
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer"
        ],
        "weight": 29
      },
      {
        "label": "Ruud Gullit",
        "aliases": [
          "gullit"
        ],
        "weight": 25
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus"
        ],
        "weight": 27
      },
      {
        "label": "Alfredo Di Stefano",
        "aliases": [
          "di stefano"
        ],
        "weight": 30
      },
      {
        "label": "Eusebio",
        "weight": 31
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller"
        ],
        "weight": 32
      },
      {
        "label": "Kevin Keegan",
        "aliases": [
          "keegan"
        ],
        "weight": 33
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 34
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko"
        ],
        "weight": 35
      },
      {
        "label": "Pavel Nedved",
        "aliases": [
          "nedved"
        ],
        "weight": 36
      }
    ]
  },
  {
    "id": "ballon-dor-since-2000",
    "prompt": "Name a Ballon d'Or winner since 2000.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 9
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo"
        ],
        "weight": 20
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 22
      },
      {
        "label": "Pavel Nedved",
        "aliases": [
          "nedved"
        ],
        "weight": 28
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko"
        ],
        "weight": 26
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro"
        ],
        "weight": 24
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká"
        ],
        "weight": 18
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric"
        ],
        "weight": 16
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 15
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodrigo hernandez"
        ],
        "weight": 17
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho gaucho"
        ],
        "weight": 19
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo nazario",
          "r9"
        ],
        "weight": 21
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zizou"
        ],
        "weight": 14
      }
    ]
  },
  {
    "id": "ballon-dor-since-2015",
    "prompt": "Name a Ballon d'Or winner since 2015.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 10
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric"
        ],
        "weight": 16
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 14
      },
      {
        "label": "Rodri",
        "aliases": [
          "rodrigo hernandez"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "ballon-dor-french",
    "prompt": "Name a French Ballon d'Or winner.",
    "answers": [
      {
        "label": "Michel Platini",
        "aliases": [
          "platini"
        ],
        "weight": 10
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane"
        ],
        "weight": 12
      },
      {
        "label": "Raymond Kopa",
        "aliases": [
          "kopa"
        ],
        "weight": 20
      },
      {
        "label": "Jean-Pierre Papin",
        "aliases": [
          "papin"
        ],
        "weight": 18
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 14
      }
    ]
  },
  {
    "id": "ballon-dor-brazilian",
    "prompt": "Name a Brazilian Ballon d'Or winner.",
    "answers": [
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario"
        ],
        "weight": 10
      },
      {
        "label": "Ronaldinho",
        "weight": 12
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká"
        ],
        "weight": 14
      },
      {
        "label": "Rivaldo",
        "weight": 16
      }
    ]
  },
  {
    "id": "ballon-dor-english",
    "prompt": "Name an English Ballon d'Or winner.",
    "answers": [
      {
        "label": "Stanley Matthews",
        "aliases": [
          "matthews"
        ],
        "weight": 14
      },
      {
        "label": "Bobby Charlton",
        "aliases": [
          "charlton"
        ],
        "weight": 12
      },
      {
        "label": "Kevin Keegan",
        "aliases": [
          "keegan"
        ],
        "weight": 16
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 10
      }
    ]
  },
  {
    "id": "ballon-dor-german",
    "prompt": "Name a German Ballon d'Or winner.",
    "answers": [
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer"
        ],
        "weight": 12
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller"
        ],
        "weight": 14
      },
      {
        "label": "Karl-Heinz Rummenigge",
        "aliases": [
          "rummenigge"
        ],
        "weight": 18
      },
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus"
        ],
        "weight": 16
      },
      {
        "label": "Matthias Sammer",
        "aliases": [
          "sammer"
        ],
        "weight": 22
      }
    ]
  },
  {
    "id": "fifa-best-winner",
    "prompt": "Name a player who has won The Best FIFA Men's Player or FIFA World Player of the Year.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 9
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9"
        ],
        "weight": 14
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane"
        ],
        "weight": 16
      },
      {
        "label": "Ronaldinho",
        "weight": 18
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká"
        ],
        "weight": 20
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric"
        ],
        "weight": 22
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski"
        ],
        "weight": 24
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 26
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 28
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
          "salah"
        ],
        "weight": 10
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane"
        ],
        "weight": 14
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "eto o"
        ],
        "weight": 16
      },
      {
        "label": "Yaya Toure",
        "aliases": [
          "toure"
        ],
        "weight": 20
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba"
        ],
        "weight": 18
      },
      {
        "label": "George Weah",
        "aliases": [
          "weah"
        ],
        "weight": 22
      },
      {
        "label": "Jay-Jay Okocha",
        "aliases": [
          "okocha"
        ],
        "weight": 30
      },
      {
        "label": "Nwankwo Kanu",
        "aliases": [
          "kanu"
        ],
        "weight": 35
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang",
          "auba"
        ],
        "weight": 28
      },
      {
        "label": "Riyad Mahrez",
        "aliases": [
          "mahrez"
        ],
        "weight": 26
      },
      {
        "label": "Victor Osimhen",
        "aliases": [
          "osimhen"
        ],
        "weight": 24
      },
      {
        "label": "Abedi Pele",
        "aliases": [
          "abedi"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "world-cup-winning-nation",
    "prompt": "Name a nation that has won the FIFA World Cup.",
    "answers": [
      {
        "label": "Brazil",
        "weight": 8
      },
      {
        "label": "Germany",
        "aliases": [
          "west germany"
        ],
        "weight": 10
      },
      {
        "label": "Italy",
        "weight": 12
      },
      {
        "label": "Argentina",
        "weight": 11
      },
      {
        "label": "France",
        "weight": 13
      },
      {
        "label": "Spain",
        "weight": 16
      },
      {
        "label": "England",
        "weight": 18
      },
      {
        "label": "Uruguay",
        "weight": 20
      }
    ]
  },
  {
    "id": "euros-winning-nation",
    "prompt": "Name a nation that has won the European Championship.",
    "answers": [
      {
        "label": "Spain",
        "weight": 8
      },
      {
        "label": "Germany",
        "aliases": [
          "west germany"
        ],
        "weight": 10
      },
      {
        "label": "France",
        "weight": 12
      },
      {
        "label": "Italy",
        "weight": 14
      },
      {
        "label": "Portugal",
        "weight": 16
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland"
        ],
        "weight": 20
      },
      {
        "label": "Denmark",
        "weight": 24
      },
      {
        "label": "Greece",
        "weight": 26
      },
      {
        "label": "England",
        "weight": 18
      },
      {
        "label": "Czechoslovakia",
        "weight": 32
      },
      {
        "label": "Soviet Union",
        "aliases": [
          "ussr"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "world-cup-host",
    "prompt": "Name a nation that has hosted the FIFA World Cup.",
    "answers": [
      {
        "label": "Uruguay",
        "weight": 20
      },
      {
        "label": "Italy",
        "weight": 14
      },
      {
        "label": "France",
        "weight": 12
      },
      {
        "label": "Brazil",
        "weight": 10
      },
      {
        "label": "Switzerland",
        "weight": 28
      },
      {
        "label": "Sweden",
        "weight": 26
      },
      {
        "label": "Chile",
        "weight": 30
      },
      {
        "label": "England",
        "weight": 16
      },
      {
        "label": "Mexico",
        "weight": 18
      },
      {
        "label": "Germany",
        "aliases": [
          "west germany"
        ],
        "weight": 15
      },
      {
        "label": "Argentina",
        "weight": 17
      },
      {
        "label": "Spain",
        "weight": 19
      },
      {
        "label": "United States",
        "aliases": [
          "usa",
          "us"
        ],
        "weight": 22
      },
      {
        "label": "Japan",
        "weight": 24
      },
      {
        "label": "South Korea",
        "aliases": [
          "korea"
        ],
        "weight": 25
      },
      {
        "label": "South Africa",
        "weight": 27
      },
      {
        "label": "Russia",
        "weight": 23
      },
      {
        "label": "Qatar",
        "weight": 21
      },
      {
        "label": "Canada",
        "weight": 32
      }
    ]
  },
  {
    "id": "afcon-winner",
    "prompt": "Name a nation that has won the Africa Cup of Nations.",
    "answers": [
      {
        "label": "Egypt",
        "weight": 8
      },
      {
        "label": "Cameroon",
        "weight": 10
      },
      {
        "label": "Ghana",
        "weight": 12
      },
      {
        "label": "Nigeria",
        "weight": 11
      },
      {
        "label": "Ivory Coast",
        "aliases": [
          "cote divoire",
          "cote d'ivoire"
        ],
        "weight": 14
      },
      {
        "label": "Algeria",
        "weight": 16
      },
      {
        "label": "Senegal",
        "weight": 15
      },
      {
        "label": "Zambia",
        "weight": 24
      },
      {
        "label": "DR Congo",
        "aliases": [
          "congo",
          "zaire"
        ],
        "weight": 26
      },
      {
        "label": "South Africa",
        "weight": 22
      },
      {
        "label": "Tunisia",
        "weight": 20
      },
      {
        "label": "Morocco",
        "weight": 18
      },
      {
        "label": "Ethiopia",
        "weight": 30
      },
      {
        "label": "Sudan",
        "weight": 32
      }
    ]
  },
  {
    "id": "copa-america-winner",
    "prompt": "Name a nation that has won the Copa America.",
    "answers": [
      {
        "label": "Argentina",
        "weight": 8
      },
      {
        "label": "Uruguay",
        "weight": 10
      },
      {
        "label": "Brazil",
        "weight": 9
      },
      {
        "label": "Chile",
        "weight": 18
      },
      {
        "label": "Paraguay",
        "weight": 22
      },
      {
        "label": "Peru",
        "weight": 24
      },
      {
        "label": "Colombia",
        "weight": 20
      },
      {
        "label": "Bolivia",
        "weight": 28
      }
    ]
  },
  {
    "id": "nations-league-finalist",
    "prompt": "Name a nation that has reached a UEFA Nations League final.",
    "answers": [
      {
        "label": "Portugal",
        "weight": 10
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland"
        ],
        "weight": 14
      },
      {
        "label": "England",
        "weight": 16
      },
      {
        "label": "Spain",
        "weight": 12
      },
      {
        "label": "France",
        "weight": 18
      },
      {
        "label": "Italy",
        "weight": 20
      },
      {
        "label": "Croatia",
        "weight": 24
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
          "fontaine"
        ],
        "weight": 18
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller"
        ],
        "weight": 14
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario"
        ],
        "weight": 10
      },
      {
        "label": "Miroslav Klose",
        "aliases": [
          "klose"
        ],
        "weight": 12
      },
      {
        "label": "James Rodriguez",
        "aliases": [
          "james"
        ],
        "weight": 16
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 15
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe"
        ],
        "weight": 11
      },
      {
        "label": "Paolo Rossi",
        "aliases": [
          "rossi"
        ],
        "weight": 20
      },
      {
        "label": "Gary Lineker",
        "aliases": [
          "lineker"
        ],
        "weight": 22
      },
      {
        "label": "Salvatore Schillaci",
        "aliases": [
          "schillaci"
        ],
        "weight": 26
      },
      {
        "label": "Eusebio",
        "weight": 25
      },
      {
        "label": "Hristo Stoichkov",
        "aliases": [
          "stoichkov"
        ],
        "weight": 24
      },
      {
        "label": "Davor Suker",
        "aliases": [
          "suker"
        ],
        "weight": 28
      },
      {
        "label": "Oleg Salenko",
        "aliases": [
          "salenko"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "world-cup-golden-ball",
    "prompt": "Name a player who has won the World Cup Golden Ball.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 10
      },
      {
        "label": "Diego Maradona",
        "aliases": [
          "maradona"
        ],
        "weight": 12
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane",
          "zizou"
        ],
        "weight": 14
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo nazario",
          "r9"
        ],
        "weight": 16
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric"
        ],
        "weight": 18
      },
      {
        "label": "Oliver Kahn",
        "aliases": [
          "kahn"
        ],
        "weight": 28
      },
      {
        "label": "Romario",
        "aliases": [
          "romário"
        ],
        "weight": 24
      },
      {
        "label": "Paolo Rossi",
        "aliases": [
          "rossi"
        ],
        "weight": 26
      },
      {
        "label": "Mario Kempes",
        "aliases": [
          "kempes"
        ],
        "weight": 30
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
          "pelé"
        ],
        "weight": 10
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane"
        ],
        "weight": 12
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario"
        ],
        "weight": 14
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta"
        ],
        "weight": 16
      },
      {
        "label": "Mario Gotze",
        "aliases": [
          "gotze"
        ],
        "weight": 20
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe"
        ],
        "weight": 11
      },
      {
        "label": "Geoff Hurst",
        "aliases": [
          "hurst"
        ],
        "weight": 22
      },
      {
        "label": "Paolo Rossi",
        "aliases": [
          "rossi"
        ],
        "weight": 24
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller"
        ],
        "weight": 19
      },
      {
        "label": "Mario Kempes",
        "aliases": [
          "kempes"
        ],
        "weight": 26
      },
      {
        "label": "Jorge Burruchaga",
        "aliases": [
          "burruchaga"
        ],
        "weight": 34
      },
      {
        "label": "Andreas Brehme",
        "aliases": [
          "brehme"
        ],
        "weight": 30
      },
      {
        "label": "Emmanuel Petit",
        "aliases": [
          "petit"
        ],
        "weight": 32
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "giroud"
        ],
        "weight": 28
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria"
        ],
        "weight": 25
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 13
      }
    ]
  },
  {
    "id": "world-cup-winning-captain",
    "prompt": "Name a player who captained a World Cup winning side.",
    "answers": [
      {
        "label": "Bobby Moore",
        "aliases": [
          "moore"
        ],
        "weight": 12
      },
      {
        "label": "Diego Maradona",
        "aliases": [
          "maradona"
        ],
        "weight": 14
      },
      {
        "label": "Dino Zoff",
        "aliases": [
          "zoff"
        ],
        "weight": 18
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro"
        ],
        "weight": 16
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas"
        ],
        "weight": 15
      },
      {
        "label": "Philipp Lahm",
        "aliases": [
          "lahm"
        ],
        "weight": 20
      },
      {
        "label": "Hugo Lloris",
        "aliases": [
          "lloris"
        ],
        "weight": 22
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 10
      },
      {
        "label": "Cafu",
        "weight": 24
      },
      {
        "label": "Didier Deschamps",
        "aliases": [
          "deschamps"
        ],
        "weight": 19
      },
      {
        "label": "Daniel Passarella",
        "aliases": [
          "passarella"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "euro-winning-captain",
    "prompt": "Name a player who captained a European Championship winning side.",
    "answers": [
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas"
        ],
        "weight": 12
      },
      {
        "label": "Didier Deschamps",
        "aliases": [
          "deschamps"
        ],
        "weight": 14
      },
      {
        "label": "Giorgio Chiellini",
        "aliases": [
          "chiellini"
        ],
        "weight": 16
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 18
      },
      {
        "label": "Oliver Kahn",
        "aliases": [
          "kahn"
        ],
        "weight": 30
      },
      {
        "label": "Jurgen Klinsmann",
        "aliases": [
          "klinsmann"
        ],
        "weight": 28
      },
      {
        "label": "Michel Platini",
        "aliases": [
          "platini"
        ],
        "weight": 24
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer"
        ],
        "weight": 22
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 20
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
          "cr7"
        ],
        "weight": 8
      },
      {
        "label": "Michel Platini",
        "aliases": [
          "platini"
        ],
        "weight": 18
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 22
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann"
        ],
        "weight": 16
      },
      {
        "label": "Patrick Kluivert",
        "aliases": [
          "kluivert"
        ],
        "weight": 30
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy",
          "rvn"
        ],
        "weight": 28
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 20
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic"
        ],
        "weight": 24
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 26
      },
      {
        "label": "Alvaro Morata",
        "aliases": [
          "morata"
        ],
        "weight": 32
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "lukaku"
        ],
        "weight": 25
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 14
      },
      {
        "label": "Patrik Schick",
        "aliases": [
          "schick"
        ],
        "weight": 34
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
          "ronaldo nazario"
        ],
        "weight": 8
      },
      {
        "label": "Rivaldo",
        "weight": 10
      },
      {
        "label": "Ronaldinho",
        "weight": 12
      },
      {
        "label": "Cafu",
        "weight": 14
      },
      {
        "label": "Roberto Carlos",
        "weight": 16
      },
      {
        "label": "Gilberto Silva",
        "aliases": [
          "gilberto"
        ],
        "weight": 22
      },
      {
        "label": "Lucio",
        "weight": 20
      },
      {
        "label": "Kleberson",
        "weight": 32
      },
      {
        "label": "Edmilson",
        "weight": 33
      },
      {
        "label": "Juninho Paulista",
        "aliases": [
          "juninho"
        ],
        "weight": 26
      },
      {
        "label": "Denilson",
        "weight": 31
      },
      {
        "label": "Marcos",
        "weight": 30
      },
      {
        "label": "Roque Junior",
        "aliases": [
          "roque jr"
        ],
        "weight": 34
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
          "iniesta"
        ],
        "weight": 8
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi hernandez"
        ],
        "weight": 10
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas"
        ],
        "weight": 12
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso"
        ],
        "weight": 14
      },
      {
        "label": "Sergio Ramos",
        "aliases": [
          "ramos"
        ],
        "weight": 13
      },
      {
        "label": "Carles Puyol",
        "aliases": [
          "puyol"
        ],
        "weight": 16
      },
      {
        "label": "David Villa",
        "aliases": [
          "villa"
        ],
        "weight": 15
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres"
        ],
        "weight": 18
      },
      {
        "label": "Gerard Pique",
        "aliases": [
          "pique"
        ],
        "weight": 20
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "busquets"
        ],
        "weight": 19
      },
      {
        "label": "Pedro",
        "aliases": [
          "pedro rodriguez"
        ],
        "weight": 24
      },
      {
        "label": "David Silva",
        "aliases": [
          "silva"
        ],
        "weight": 17
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas"
        ],
        "weight": 22
      },
      {
        "label": "Joan Capdevila",
        "aliases": [
          "capdevila"
        ],
        "weight": 30
      },
      {
        "label": "Jesus Navas",
        "aliases": [
          "navas"
        ],
        "weight": 28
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
          "gotze"
        ],
        "weight": 10
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller"
        ],
        "weight": 8
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer"
        ],
        "weight": 12
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "özil"
        ],
        "weight": 16
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "kroos"
        ],
        "weight": 14
      },
      {
        "label": "Bastian Schweinsteiger",
        "aliases": [
          "schweinsteiger"
        ],
        "weight": 15
      },
      {
        "label": "Philipp Lahm",
        "aliases": [
          "lahm"
        ],
        "weight": 13
      },
      {
        "label": "Mats Hummels",
        "aliases": [
          "hummels"
        ],
        "weight": 18
      },
      {
        "label": "Jerome Boateng",
        "aliases": [
          "boateng"
        ],
        "weight": 20
      },
      {
        "label": "Sami Khedira",
        "aliases": [
          "khedira"
        ],
        "weight": 24
      },
      {
        "label": "Miroslav Klose",
        "aliases": [
          "klose"
        ],
        "weight": 17
      },
      {
        "label": "Andre Schurrle",
        "aliases": [
          "schurrle"
        ],
        "weight": 22
      },
      {
        "label": "Per Mertesacker",
        "aliases": [
          "mertesacker"
        ],
        "weight": 28
      },
      {
        "label": "Julian Draxler",
        "aliases": [
          "draxler"
        ],
        "weight": 29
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
          "zizou"
        ],
        "weight": 8
      },
      {
        "label": "Didier Deschamps",
        "aliases": [
          "deschamps"
        ],
        "weight": 12
      },
      {
        "label": "Lilian Thuram",
        "aliases": [
          "thuram"
        ],
        "weight": 14
      },
      {
        "label": "Marcel Desailly",
        "aliases": [
          "desailly"
        ],
        "weight": 16
      },
      {
        "label": "Fabien Barthez",
        "aliases": [
          "barthez"
        ],
        "weight": 18
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 10
      },
      {
        "label": "David Trezeguet",
        "aliases": [
          "trezeguet"
        ],
        "weight": 20
      },
      {
        "label": "Emmanuel Petit",
        "aliases": [
          "petit"
        ],
        "weight": 22
      },
      {
        "label": "Youri Djorkaeff",
        "aliases": [
          "djorkaeff"
        ],
        "weight": 24
      },
      {
        "label": "Robert Pires",
        "aliases": [
          "pires"
        ],
        "weight": 26
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira"
        ],
        "weight": 19
      },
      {
        "label": "Laurent Blanc",
        "aliases": [
          "blanc"
        ],
        "weight": 21
      },
      {
        "label": "Bixente Lizarazu",
        "aliases": [
          "lizarazu"
        ],
        "weight": 28
      },
      {
        "label": "Frank Leboeuf",
        "aliases": [
          "leboeuf"
        ],
        "weight": 30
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
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria"
        ],
        "weight": 12
      },
      {
        "label": "Julian Alvarez",
        "aliases": [
          "alvarez"
        ],
        "weight": 14
      },
      {
        "label": "Emiliano Martinez",
        "aliases": [
          "martinez",
          "dibu"
        ],
        "weight": 10
      },
      {
        "label": "Enzo Fernandez",
        "aliases": [
          "enzo"
        ],
        "weight": 16
      },
      {
        "label": "Alexis Mac Allister",
        "aliases": [
          "mac allister",
          "macallister"
        ],
        "weight": 18
      },
      {
        "label": "Rodrigo De Paul",
        "aliases": [
          "de paul"
        ],
        "weight": 20
      },
      {
        "label": "Nicolas Otamendi",
        "aliases": [
          "otamendi"
        ],
        "weight": 22
      },
      {
        "label": "Cristian Romero",
        "aliases": [
          "romero",
          "cuti"
        ],
        "weight": 24
      },
      {
        "label": "Lisandro Martinez",
        "aliases": [
          "lisandro"
        ],
        "weight": 26
      },
      {
        "label": "Nahuel Molina",
        "aliases": [
          "molina"
        ],
        "weight": 28
      },
      {
        "label": "Lautaro Martinez",
        "aliases": [
          "lautaro"
        ],
        "weight": 19
      },
      {
        "label": "Paulo Dybala",
        "aliases": [
          "dybala"
        ],
        "weight": 27
      },
      {
        "label": "Gonzalo Montiel",
        "aliases": [
          "montiel"
        ],
        "weight": 29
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
          "chiellini"
        ],
        "weight": 12
      },
      {
        "label": "Leonardo Bonucci",
        "aliases": [
          "bonucci"
        ],
        "weight": 14
      },
      {
        "label": "Gianluigi Donnarumma",
        "aliases": [
          "donnarumma"
        ],
        "weight": 10
      },
      {
        "label": "Federico Chiesa",
        "aliases": [
          "chiesa"
        ],
        "weight": 16
      },
      {
        "label": "Jorginho",
        "weight": 18
      },
      {
        "label": "Marco Verratti",
        "aliases": [
          "verratti"
        ],
        "weight": 20
      },
      {
        "label": "Nicolo Barella",
        "aliases": [
          "barella"
        ],
        "weight": 22
      },
      {
        "label": "Lorenzo Insigne",
        "aliases": [
          "insigne"
        ],
        "weight": 24
      },
      {
        "label": "Ciro Immobile",
        "aliases": [
          "immobile"
        ],
        "weight": 26
      },
      {
        "label": "Manuel Locatelli",
        "aliases": [
          "locatelli"
        ],
        "weight": 28
      },
      {
        "label": "Leonardo Spinazzola",
        "aliases": [
          "spinazzola"
        ],
        "weight": 27
      },
      {
        "label": "Matteo Pessina",
        "aliases": [
          "pessina"
        ],
        "weight": 29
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
          "cr7"
        ],
        "weight": 8
      },
      {
        "label": "Eder",
        "weight": 14
      },
      {
        "label": "Pepe",
        "weight": 16
      },
      {
        "label": "Rui Patricio",
        "aliases": [
          "patricio"
        ],
        "weight": 18
      },
      {
        "label": "Nani",
        "weight": 20
      },
      {
        "label": "Joao Moutinho",
        "aliases": [
          "moutinho"
        ],
        "weight": 22
      },
      {
        "label": "Renato Sanches",
        "aliases": [
          "sanches"
        ],
        "weight": 24
      },
      {
        "label": "Ricardo Quaresma",
        "aliases": [
          "quaresma"
        ],
        "weight": 25
      },
      {
        "label": "William Carvalho",
        "aliases": [
          "carvalho"
        ],
        "weight": 26
      },
      {
        "label": "Jose Fonte",
        "aliases": [
          "fonte"
        ],
        "weight": 30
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
          "mbappe"
        ],
        "weight": 8
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann"
        ],
        "weight": 10
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "pogba"
        ],
        "weight": 12
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante"
        ],
        "weight": 14
      },
      {
        "label": "Hugo Lloris",
        "aliases": [
          "lloris"
        ],
        "weight": 16
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "giroud"
        ],
        "weight": 18
      },
      {
        "label": "Raphael Varane",
        "aliases": [
          "varane"
        ],
        "weight": 20
      },
      {
        "label": "Samuel Umtiti",
        "aliases": [
          "umtiti"
        ],
        "weight": 24
      },
      {
        "label": "Blaise Matuidi",
        "aliases": [
          "matuidi"
        ],
        "weight": 26
      },
      {
        "label": "Lucas Hernandez",
        "aliases": [
          "hernandez"
        ],
        "weight": 28
      },
      {
        "label": "Benjamin Pavard",
        "aliases": [
          "pavard"
        ],
        "weight": 22
      },
      {
        "label": "Ousmane Dembele",
        "aliases": [
          "dembele"
        ],
        "weight": 30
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
          "paris"
        ],
        "weight": 8
      },
      {
        "label": "AS Monaco",
        "aliases": [
          "monaco"
        ],
        "weight": 12
      },
      {
        "label": "Olympique Lyonnais",
        "aliases": [
          "lyon",
          "ol"
        ],
        "weight": 14
      },
      {
        "label": "Olympique de Marseille",
        "aliases": [
          "marseille",
          "om"
        ],
        "weight": 10
      },
      {
        "label": "Nantes",
        "aliases": [
          "fc nantes"
        ],
        "weight": 22
      },
      {
        "label": "Bordeaux",
        "weight": 24
      },
      {
        "label": "Saint-Etienne",
        "aliases": [
          "st etienne"
        ],
        "weight": 20
      },
      {
        "label": "Lille",
        "aliases": [
          "losc"
        ],
        "weight": 16
      },
      {
        "label": "Montpellier",
        "weight": 26
      },
      {
        "label": "Lens",
        "aliases": [
          "rc lens"
        ],
        "weight": 18
      },
      {
        "label": "Auxerre",
        "weight": 28
      },
      {
        "label": "Reims",
        "weight": 30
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
          "juve"
        ],
        "weight": 8
      },
      {
        "label": "Inter Milan",
        "aliases": [
          "inter"
        ],
        "weight": 10
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan"
        ],
        "weight": 11
      },
      {
        "label": "Roma",
        "aliases": [
          "as roma"
        ],
        "weight": 18
      },
      {
        "label": "Lazio",
        "weight": 20
      },
      {
        "label": "Napoli",
        "weight": 14
      },
      {
        "label": "Fiorentina",
        "weight": 24
      },
      {
        "label": "Torino",
        "weight": 26
      },
      {
        "label": "Bologna",
        "weight": 22
      },
      {
        "label": "Genoa",
        "weight": 30
      },
      {
        "label": "Sampdoria",
        "weight": 28
      },
      {
        "label": "Cagliari",
        "weight": 32
      },
      {
        "label": "Hellas Verona",
        "aliases": [
          "verona"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "serie-a-since-2010",
    "prompt": "Name a club that has won Serie A since 2010.",
    "answers": [
      {
        "label": "Juventus",
        "aliases": [
          "juve"
        ],
        "weight": 10
      },
      {
        "label": "Inter",
        "aliases": [
          "internazionale",
          "inter milan"
        ],
        "weight": 12
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan"
        ],
        "weight": 14
      },
      {
        "label": "Napoli",
        "aliases": [
          "ssc napoli"
        ],
        "weight": 16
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
          "bayern"
        ],
        "weight": 8
      },
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb"
        ],
        "weight": 12
      },
      {
        "label": "Borussia Monchengladbach",
        "aliases": [
          "gladbach"
        ],
        "weight": 18
      },
      {
        "label": "Werder Bremen",
        "aliases": [
          "bremen"
        ],
        "weight": 20
      },
      {
        "label": "Hamburger SV",
        "aliases": [
          "hamburg",
          "hsv"
        ],
        "weight": 22
      },
      {
        "label": "VfB Stuttgart",
        "aliases": [
          "stuttgart"
        ],
        "weight": 24
      },
      {
        "label": "FC Kaiserslautern",
        "aliases": [
          "kaiserslautern"
        ],
        "weight": 26
      },
      {
        "label": "FC Koln",
        "aliases": [
          "koln",
          "cologne"
        ],
        "weight": 28
      },
      {
        "label": "Wolfsburg",
        "aliases": [
          "vfl wolfsburg"
        ],
        "weight": 30
      },
      {
        "label": "RB Leipzig",
        "aliases": [
          "leipzig"
        ],
        "weight": 32
      },
      {
        "label": "Bayer Leverkusen",
        "aliases": [
          "leverkusen"
        ],
        "weight": 14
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
          "real"
        ],
        "weight": 8
      },
      {
        "label": "Barcelona",
        "aliases": [
          "barca"
        ],
        "weight": 9
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico",
          "atleti"
        ],
        "weight": 12
      },
      {
        "label": "Athletic Club",
        "aliases": [
          "athletic bilbao",
          "bilbao"
        ],
        "weight": 18
      },
      {
        "label": "Valencia",
        "weight": 16
      },
      {
        "label": "Real Sociedad",
        "aliases": [
          "la real",
          "sociedad"
        ],
        "weight": 20
      },
      {
        "label": "Sevilla",
        "weight": 22
      },
      {
        "label": "Deportivo La Coruna",
        "aliases": [
          "deportivo",
          "depor"
        ],
        "weight": 26
      },
      {
        "label": "Real Betis",
        "aliases": [
          "betis"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "eredivisie-winner",
    "prompt": "Name a club that has won the Eredivisie.",
    "answers": [
      {
        "label": "Ajax",
        "weight": 8
      },
      {
        "label": "PSV Eindhoven",
        "aliases": [
          "psv"
        ],
        "weight": 10
      },
      {
        "label": "Feyenoord",
        "weight": 12
      },
      {
        "label": "AZ Alkmaar",
        "aliases": [
          "az"
        ],
        "weight": 20
      },
      {
        "label": "FC Twente",
        "aliases": [
          "twente"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "primeira-liga-winner",
    "prompt": "Name a club that has won the Portuguese Primeira Liga.",
    "answers": [
      {
        "label": "Benfica",
        "weight": 8
      },
      {
        "label": "Porto",
        "aliases": [
          "fc porto"
        ],
        "weight": 10
      },
      {
        "label": "Sporting CP",
        "aliases": [
          "sporting",
          "sporting lisbon"
        ],
        "weight": 12
      },
      {
        "label": "Boavista",
        "weight": 24
      },
      {
        "label": "Belenenses",
        "weight": 30
      }
    ]
  },
  {
    "id": "scottish-league-winner",
    "prompt": "Name a club that has won the Scottish league title.",
    "answers": [
      {
        "label": "Celtic",
        "weight": 8
      },
      {
        "label": "Rangers",
        "weight": 9
      },
      {
        "label": "Aberdeen",
        "weight": 18
      },
      {
        "label": "Hearts",
        "aliases": [
          "heart of midlothian"
        ],
        "weight": 22
      },
      {
        "label": "Hibernian",
        "aliases": [
          "hibs"
        ],
        "weight": 24
      },
      {
        "label": "Kilmarnock",
        "weight": 28
      },
      {
        "label": "Dundee",
        "weight": 30
      },
      {
        "label": "Motherwell",
        "weight": 32
      }
    ]
  },
  {
    "id": "libertadores-winner",
    "prompt": "Name a club that has won the Copa Libertadores.",
    "answers": [
      {
        "label": "Independiente",
        "weight": 14
      },
      {
        "label": "Boca Juniors",
        "aliases": [
          "boca"
        ],
        "weight": 10
      },
      {
        "label": "River Plate",
        "aliases": [
          "river"
        ],
        "weight": 12
      },
      {
        "label": "Penarol",
        "aliases": [
          "peñarol"
        ],
        "weight": 18
      },
      {
        "label": "Nacional",
        "weight": 20
      },
      {
        "label": "Sao Paulo",
        "aliases": [
          "são paulo"
        ],
        "weight": 16
      },
      {
        "label": "Santos",
        "weight": 22
      },
      {
        "label": "Flamengo",
        "weight": 15
      },
      {
        "label": "Palmeiras",
        "weight": 17
      },
      {
        "label": "Gremio",
        "aliases": [
          "grêmio"
        ],
        "weight": 24
      },
      {
        "label": "Olimpia",
        "weight": 28
      },
      {
        "label": "Estudiantes",
        "weight": 26
      }
    ]
  },
  {
    "id": "el-clasico-10-goals",
    "prompt": "Name a player who has scored 10 or more El Clasico goals.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 12
      },
      {
        "label": "Alfredo Di Stefano",
        "aliases": [
          "di stefano"
        ],
        "weight": 22
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez"
        ],
        "weight": 20
      },
      {
        "label": "Cesar Rodriguez",
        "aliases": [
          "cesar"
        ],
        "weight": 40
      },
      {
        "label": "Francisco Gento",
        "aliases": [
          "gento"
        ],
        "weight": 35
      },
      {
        "label": "Ferenc Puskas",
        "aliases": [
          "puskas"
        ],
        "weight": 24
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 16
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez"
        ],
        "weight": 18
      },
      {
        "label": "Hugo Sanchez",
        "aliases": [
          "sanchez"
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
          "neymar jr"
        ],
        "weight": 10
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe"
        ],
        "weight": 14
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 16
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale"
        ],
        "weight": 18
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo"
        ],
        "weight": 24
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane"
        ],
        "weight": 22
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 28
      },
      {
        "label": "Diego Maradona",
        "aliases": [
          "maradona"
        ],
        "weight": 26
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "ronaldo nazario",
          "r9"
        ],
        "weight": 20
      },
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff"
        ],
        "weight": 34
      },
      {
        "label": "Jean-Pierre Papin",
        "aliases": [
          "papin"
        ],
        "weight": 36
      },
      {
        "label": "Denilson",
        "weight": 38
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
          "atleti"
        ],
        "weight": 10
      },
      {
        "label": "Athletic Club",
        "aliases": [
          "athletic bilbao",
          "bilbao"
        ],
        "weight": 16
      },
      {
        "label": "Southampton",
        "aliases": [
          "saints"
        ],
        "weight": 18
      },
      {
        "label": "Sunderland",
        "aliases": [
          "sunderland afc"
        ],
        "weight": 22
      },
      {
        "label": "Sporting CP",
        "aliases": [
          "sporting lisbon",
          "sporting"
        ],
        "weight": 24
      },
      {
        "label": "Stoke City",
        "aliases": [
          "stoke"
        ],
        "weight": 30
      },
      {
        "label": "Sheffield United",
        "aliases": [
          "sheffield utd",
          "blades"
        ],
        "weight": 28
      },
      {
        "label": "PSV Eindhoven",
        "aliases": [
          "psv"
        ],
        "weight": 26
      },
      {
        "label": "River Plate",
        "aliases": [
          "river"
        ],
        "weight": 20
      },
      {
        "label": "Bologna",
        "aliases": [
          "bologna fc"
        ],
        "weight": 36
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
          "cech"
        ],
        "weight": 10
      },
      {
        "label": "David James",
        "aliases": [
          "james"
        ],
        "weight": 20
      },
      {
        "label": "David Seaman",
        "aliases": [
          "seaman"
        ],
        "weight": 16
      },
      {
        "label": "Nigel Martyn",
        "aliases": [
          "martyn"
        ],
        "weight": 28
      },
      {
        "label": "Pepe Reina",
        "aliases": [
          "reina"
        ],
        "weight": 22
      },
      {
        "label": "Edwin van der Sar",
        "aliases": [
          "van der sar"
        ],
        "weight": 18
      },
      {
        "label": "Joe Hart",
        "aliases": [
          "hart"
        ],
        "weight": 24
      },
      {
        "label": "Tim Howard",
        "aliases": [
          "howard"
        ],
        "weight": 26
      },
      {
        "label": "Brad Friedel",
        "aliases": [
          "friedel"
        ],
        "weight": 30
      },
      {
        "label": "Hugo Lloris",
        "aliases": [
          "lloris"
        ],
        "weight": 25
      },
      {
        "label": "Ederson",
        "weight": 14
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker"
        ],
        "weight": 15
      },
      {
        "label": "David de Gea",
        "aliases": [
          "de gea"
        ],
        "weight": 19
      },
      {
        "label": "Shay Given",
        "aliases": [
          "given"
        ],
        "weight": 32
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
          "barry"
        ],
        "weight": 12
      },
      {
        "label": "Ryan Giggs",
        "aliases": [
          "giggs"
        ],
        "weight": 10
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 14
      },
      {
        "label": "James Milner",
        "aliases": [
          "milner"
        ],
        "weight": 16
      },
      {
        "label": "David James",
        "aliases": [
          "james"
        ],
        "weight": 22
      },
      {
        "label": "Gary Speed",
        "aliases": [
          "speed"
        ],
        "weight": 26
      },
      {
        "label": "Emile Heskey",
        "aliases": [
          "heskey"
        ],
        "weight": 30
      },
      {
        "label": "Mark Schwarzer",
        "aliases": [
          "schwarzer"
        ],
        "weight": 28
      },
      {
        "label": "Jamie Carragher",
        "aliases": [
          "carragher"
        ],
        "weight": 20
      },
      {
        "label": "Phil Neville",
        "aliases": [
          "neville"
        ],
        "weight": 24
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 18
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand"
        ],
        "weight": 25
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry"
        ],
        "weight": 23
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 19
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech"
        ],
        "weight": 27
      }
    ]
  },
  {
    "id": "ucl-top-scorer-season",
    "prompt": "Name a player who has finished as Champions League top scorer in a season.",
    "answers": [
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 8
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 10
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski"
        ],
        "weight": 14
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 16
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 12
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez"
        ],
        "weight": 20
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy"
        ],
        "weight": 22
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 24
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi"
        ],
        "weight": 28
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko"
        ],
        "weight": 26
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 18
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe"
        ],
        "weight": 19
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
          "henry"
        ],
        "weight": 12
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 10
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb"
        ],
        "weight": 14
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 16
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk"
        ],
        "weight": 18
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale"
        ],
        "weight": 22
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez"
        ],
        "weight": 20
      },
      {
        "label": "Robin van Persie",
        "aliases": [
          "van persie"
        ],
        "weight": 24
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 26
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 28
      },
      {
        "label": "Eric Cantona",
        "aliases": [
          "cantona"
        ],
        "weight": 30
      },
      {
        "label": "Dennis Bergkamp",
        "aliases": [
          "bergkamp"
        ],
        "weight": 32
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 15
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "fifa-world-cup-finals-4",
    "prompt": "Name a player who has appeared in four or more World Cup tournaments.",
    "answers": [
      {
        "label": "Lothar Matthaus",
        "aliases": [
          "matthaus"
        ],
        "weight": 12
      },
      {
        "label": "Antonio Carbajal",
        "aliases": [
          "carbajal"
        ],
        "weight": 28
      },
      {
        "label": "Rafael Marquez",
        "aliases": [
          "marquez"
        ],
        "weight": 22
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon"
        ],
        "weight": 16
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 10
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 11
      },
      {
        "label": "Guillermo Ochoa",
        "aliases": [
          "ochoa"
        ],
        "weight": 24
      },
      {
        "label": "Andres Guardado",
        "aliases": [
          "guardado"
        ],
        "weight": 26
      },
      {
        "label": "Paolo Maldini",
        "aliases": [
          "maldini"
        ],
        "weight": 20
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "wc-hattrick",
    "prompt": "Name a player who has scored a hat-trick at a World Cup finals.",
    "answers": [
      {
        "label": "Geoff Hurst",
        "aliases": [
          "hurst"
        ],
        "weight": 14
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller"
        ],
        "weight": 16
      },
      {
        "label": "Pele",
        "aliases": [
          "pelé"
        ],
        "weight": 12
      },
      {
        "label": "Gabriel Batistuta",
        "aliases": [
          "batistuta"
        ],
        "weight": 20
      },
      {
        "label": "Miroslav Klose",
        "aliases": [
          "klose"
        ],
        "weight": 18
      },
      {
        "label": "Oleg Salenko",
        "aliases": [
          "salenko"
        ],
        "weight": 26
      },
      {
        "label": "Tomas Skuhravy",
        "aliases": [
          "skuhravy"
        ],
        "weight": 32
      },
      {
        "label": "Guillermo Stabile",
        "aliases": [
          "stabile"
        ],
        "weight": 34
      },
      {
        "label": "Just Fontaine",
        "aliases": [
          "fontaine"
        ],
        "weight": 22
      },
      {
        "label": "Eusebio",
        "weight": 24
      },
      {
        "label": "Paolo Rossi",
        "aliases": [
          "rossi"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "ballon-dor-defender",
    "prompt": "Name a defender who has won the Ballon d'Or.",
    "answers": [
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer"
        ],
        "weight": 10
      },
      {
        "label": "Matthias Sammer",
        "aliases": [
          "sammer"
        ],
        "weight": 18
      },
      {
        "label": "Fabio Cannavaro",
        "aliases": [
          "cannavaro"
        ],
        "weight": 12
      }
    ]
  },
  {
    "id": "ucl-hattrick",
    "prompt": "Name a player who has scored a Champions League hat-trick.",
    "answers": [
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 8
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 10
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski"
        ],
        "weight": 12
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 16
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 14
      },
      {
        "label": "Luiz Adriano",
        "aliases": [
          "adriano"
        ],
        "weight": 34
      },
      {
        "label": "Filippo Inzaghi",
        "aliases": [
          "inzaghi"
        ],
        "weight": 24
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko"
        ],
        "weight": 26
      },
      {
        "label": "Marco Simone",
        "aliases": [
          "simone"
        ],
        "weight": 36
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "euro-final-scorer",
    "prompt": "Name a player who has scored in a European Championship final.",
    "answers": [
      {
        "label": "Oliver Bierhoff",
        "aliases": [
          "bierhoff"
        ],
        "weight": 18
      },
      {
        "label": "David Trezeguet",
        "aliases": [
          "trezeguet"
        ],
        "weight": 16
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres"
        ],
        "weight": 14
      },
      {
        "label": "Eder",
        "weight": 22
      },
      {
        "label": "Leonardo Bonucci",
        "aliases": [
          "bonucci"
        ],
        "weight": 20
      },
      {
        "label": "Mikel Oyarzabal",
        "aliases": [
          "oyarzabal"
        ],
        "weight": 24
      },
      {
        "label": "Horst Hrubesch",
        "aliases": [
          "hrubesch"
        ],
        "weight": 28
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten"
        ],
        "weight": 12
      },
      {
        "label": "Dani Carvajal",
        "aliases": [
          "carvajal"
        ],
        "weight": 26
      },
      {
        "label": "Nico Williams",
        "aliases": [
          "williams"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "pl-own-goal-season",
    "prompt": "Name a player who scored 5 or more Premier League own goals in their career.",
    "answers": [
      {
        "label": "Richard Dunne",
        "aliases": [
          "dunne"
        ],
        "weight": 14
      },
      {
        "label": "Jamie Carragher",
        "aliases": [
          "carragher"
        ],
        "weight": 18
      },
      {
        "label": "Martin Skrtel",
        "aliases": [
          "skrtel"
        ],
        "weight": 22
      },
      {
        "label": "Frank Sinclair",
        "aliases": [
          "sinclair"
        ],
        "weight": 28
      },
      {
        "label": "Phil Jagielka",
        "aliases": [
          "jagielka"
        ],
        "weight": 26
      },
      {
        "label": "Wes Brown",
        "aliases": [
          "brown"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "world-cup-host-city",
    "prompt": "Name a city that has hosted a FIFA World Cup final.",
    "answers": [
      {
        "label": "Rio de Janeiro",
        "aliases": [
          "rio",
          "maracana"
        ],
        "weight": 12
      },
      {
        "label": "Berlin",
        "weight": 16
      },
      {
        "label": "Rome",
        "aliases": [
          "roma"
        ],
        "weight": 18
      },
      {
        "label": "Paris",
        "weight": 14
      },
      {
        "label": "London",
        "aliases": [
          "wembley"
        ],
        "weight": 10
      },
      {
        "label": "Madrid",
        "weight": 20
      },
      {
        "label": "Munich",
        "weight": 22
      },
      {
        "label": "Johannesburg",
        "aliases": [
          "soccer city"
        ],
        "weight": 24
      },
      {
        "label": "Moscow",
        "aliases": [
          "luzhniki"
        ],
        "weight": 26
      },
      {
        "label": "Lusail",
        "aliases": [
          "qatar"
        ],
        "weight": 28
      },
      {
        "label": "Yokohama",
        "weight": 30
      },
      {
        "label": "Pasadena",
        "aliases": [
          "rose bowl"
        ],
        "weight": 32
      },
      {
        "label": "Buenos Aires",
        "weight": 34
      }
    ]
  },
  {
    "id": "ucl-final-venue",
    "prompt": "Name a stadium that has hosted a Champions League or European Cup final.",
    "answers": [
      {
        "label": "Wembley",
        "aliases": [
          "wembley stadium"
        ],
        "weight": 10
      },
      {
        "label": "San Siro",
        "aliases": [
          "giuseppe meazza"
        ],
        "weight": 14
      },
      {
        "label": "Santiago Bernabeu",
        "aliases": [
          "bernabeu"
        ],
        "weight": 16
      },
      {
        "label": "Olympiastadion Berlin",
        "aliases": [
          "olympiastadion",
          "berlin"
        ],
        "weight": 22
      },
      {
        "label": "Allianz Arena",
        "weight": 20
      },
      {
        "label": "Ataturk Olympic Stadium",
        "aliases": [
          "ataturk"
        ],
        "weight": 24
      },
      {
        "label": "Stade de France",
        "weight": 18
      },
      {
        "label": "Estadio da Luz",
        "aliases": [
          "da luz"
        ],
        "weight": 26
      },
      {
        "label": "Parc des Princes",
        "weight": 28
      },
      {
        "label": "Hampden Park",
        "aliases": [
          "hampden"
        ],
        "weight": 30
      },
      {
        "label": "Heysel",
        "aliases": [
          "king baudouin"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "pl-debut-goal",
    "prompt": "Name a player who scored on their Premier League debut.",
    "answers": [
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 14
      },
      {
        "label": "Dwight Yorke",
        "aliases": [
          "yorke"
        ],
        "weight": 22
      },
      {
        "label": "Nicolas Anelka",
        "aliases": [
          "anelka"
        ],
        "weight": 24
      },
      {
        "label": "Les Ferdinand",
        "aliases": [
          "ferdinand"
        ],
        "weight": 26
      },
      {
        "label": "Jimmy Floyd Hasselbaink",
        "aliases": [
          "hasselbaink"
        ],
        "weight": 20
      },
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy"
        ],
        "weight": 18
      },
      {
        "label": "Diego Costa",
        "aliases": [
          "costa"
        ],
        "weight": 28
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang"
        ],
        "weight": 30
      },
      {
        "label": "Callum Wilson",
        "aliases": [
          "wilson"
        ],
        "weight": 32
      },
      {
        "label": "Gabriel Jesus",
        "aliases": [
          "jesus"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "brazil-number-10",
    "prompt": "Name a Brazil international who has worn the number 10 shirt at a World Cup.",
    "answers": [
      {
        "label": "Pele",
        "aliases": [
          "pelé"
        ],
        "weight": 8
      },
      {
        "label": "Zico",
        "weight": 16
      },
      {
        "label": "Rivaldo",
        "weight": 18
      },
      {
        "label": "Ronaldinho",
        "aliases": [
          "ronaldinho gaucho"
        ],
        "weight": 12
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká"
        ],
        "weight": 14
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar jr"
        ],
        "weight": 10
      },
      {
        "label": "Romario",
        "aliases": [
          "romário"
        ],
        "weight": 20
      },
      {
        "label": "Socrates",
        "aliases": [
          "sócrates"
        ],
        "weight": 28
      },
      {
        "label": "Rivelino",
        "weight": 26
      }
    ]
  },
  {
    "id": "ballon-dor-goalkeeper",
    "prompt": "Name a goalkeeper who has finished in the Ballon d'Or top three.",
    "answers": [
      {
        "label": "Lev Yashin",
        "aliases": [
          "yashin"
        ],
        "weight": 12
      },
      {
        "label": "Oliver Kahn",
        "aliases": [
          "kahn"
        ],
        "weight": 16
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon"
        ],
        "weight": 18
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer"
        ],
        "weight": 14
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas"
        ],
        "weight": 22
      },
      {
        "label": "Dino Zoff",
        "aliases": [
          "zoff"
        ],
        "weight": 24
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "ucl-winning-englishman",
    "prompt": "Name an English player who has won the Champions League or European Cup.",
    "answers": [
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 12
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 14
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry"
        ],
        "weight": 16
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 18
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham"
        ],
        "weight": 20
      },
      {
        "label": "Paul Scholes",
        "aliases": [
          "scholes"
        ],
        "weight": 22
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden"
        ],
        "weight": 15
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "walker"
        ],
        "weight": 24
      },
      {
        "label": "John Stones",
        "aliases": [
          "stones"
        ],
        "weight": 26
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "henderson"
        ],
        "weight": 19
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent"
        ],
        "weight": 21
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "cole"
        ],
        "weight": 23
      },
      {
        "label": "Sol Campbell",
        "aliases": [
          "campbell"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "ucl-winning-frenchman",
    "prompt": "Name a French player who has won the Champions League.",
    "answers": [
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane"
        ],
        "weight": 12
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 20
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira"
        ],
        "weight": 22
      },
      {
        "label": "N'Golo Kante",
        "aliases": [
          "kante"
        ],
        "weight": 14
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 10
      },
      {
        "label": "Eduardo Camavinga",
        "aliases": [
          "camavinga"
        ],
        "weight": 24
      },
      {
        "label": "Aurelien Tchouameni",
        "aliases": [
          "tchouameni"
        ],
        "weight": 26
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe"
        ],
        "weight": 16
      },
      {
        "label": "Olivier Giroud",
        "aliases": [
          "giroud"
        ],
        "weight": 18
      },
      {
        "label": "Blaise Matuidi",
        "aliases": [
          "matuidi"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "intercontinental-cup",
    "prompt": "Name a club that has won the Intercontinental Cup.",
    "answers": [
      {
        "label": "Real Madrid",
        "aliases": [
          "madrid"
        ],
        "weight": 10
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan"
        ],
        "weight": 14
      },
      {
        "label": "Ajax",
        "weight": 18
      },
      {
        "label": "Boca Juniors",
        "aliases": [
          "boca"
        ],
        "weight": 16
      },
      {
        "label": "Independiente",
        "weight": 22
      },
      {
        "label": "Santos",
        "weight": 20
      },
      {
        "label": "Penarol",
        "aliases": [
          "peñarol"
        ],
        "weight": 24
      },
      {
        "label": "Nacional",
        "weight": 26
      },
      {
        "label": "Bayern Munich",
        "aliases": [
          "bayern"
        ],
        "weight": 15
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 17
      },
      {
        "label": "Juventus",
        "aliases": [
          "juve"
        ],
        "weight": 19
      },
      {
        "label": "Porto",
        "weight": 28
      }
    ]
  },
  {
    "id": "fifa-confederations-winner",
    "prompt": "Name a nation that has won the FIFA Confederations Cup.",
    "answers": [
      {
        "label": "Brazil",
        "weight": 8
      },
      {
        "label": "France",
        "weight": 12
      },
      {
        "label": "Mexico",
        "weight": 18
      },
      {
        "label": "Argentina",
        "weight": 16
      },
      {
        "label": "Denmark",
        "weight": 24
      },
      {
        "label": "Germany",
        "weight": 14
      },
      {
        "label": "Spain",
        "weight": 20
      }
    ]
  },
  {
    "id": "olympic-gold-football",
    "prompt": "Name a nation that has won Olympic men's football gold since 1992.",
    "answers": [
      {
        "label": "Spain",
        "weight": 14
      },
      {
        "label": "Nigeria",
        "weight": 18
      },
      {
        "label": "Cameroon",
        "weight": 20
      },
      {
        "label": "Argentina",
        "weight": 10
      },
      {
        "label": "Brazil",
        "weight": 12
      },
      {
        "label": "Mexico",
        "weight": 16
      },
      {
        "label": "France",
        "weight": 22
      }
    ]
  },
  {
    "id": "mls-cup-winner",
    "prompt": "Name a club that has won the MLS Cup.",
    "answers": [
      {
        "label": "LA Galaxy",
        "aliases": [
          "galaxy",
          "los angeles galaxy"
        ],
        "weight": 12
      },
      {
        "label": "DC United",
        "aliases": [
          "d.c. united",
          "dc united"
        ],
        "weight": 16
      },
      {
        "label": "Seattle Sounders",
        "aliases": [
          "sounders"
        ],
        "weight": 14
      },
      {
        "label": "Houston Dynamo",
        "aliases": [
          "dynamo"
        ],
        "weight": 24
      },
      {
        "label": "Sporting Kansas City",
        "aliases": [
          "kansas city",
          "skc"
        ],
        "weight": 22
      },
      {
        "label": "Columbus Crew",
        "aliases": [
          "crew"
        ],
        "weight": 20
      },
      {
        "label": "Toronto FC",
        "aliases": [
          "toronto"
        ],
        "weight": 18
      },
      {
        "label": "Atlanta United",
        "aliases": [
          "atlanta"
        ],
        "weight": 19
      },
      {
        "label": "New York City FC",
        "aliases": [
          "nycfc",
          "new york city"
        ],
        "weight": 26
      },
      {
        "label": "Portland Timbers",
        "aliases": [
          "timbers"
        ],
        "weight": 28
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
          "barca"
        ],
        "weight": 8
      },
      {
        "label": "Athletic Club",
        "aliases": [
          "athletic bilbao",
          "bilbao"
        ],
        "weight": 12
      },
      {
        "label": "Real Madrid",
        "aliases": [
          "madrid"
        ],
        "weight": 10
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico"
        ],
        "weight": 16
      },
      {
        "label": "Valencia",
        "weight": 18
      },
      {
        "label": "Sevilla",
        "weight": 20
      },
      {
        "label": "Real Zaragoza",
        "aliases": [
          "zaragoza"
        ],
        "weight": 26
      },
      {
        "label": "Espanyol",
        "weight": 30
      },
      {
        "label": "Real Betis",
        "aliases": [
          "betis"
        ],
        "weight": 24
      },
      {
        "label": "Deportivo La Coruna",
        "aliases": [
          "deportivo"
        ],
        "weight": 28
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
          "bayern"
        ],
        "weight": 8
      },
      {
        "label": "Werder Bremen",
        "aliases": [
          "bremen"
        ],
        "weight": 18
      },
      {
        "label": "Schalke 04",
        "aliases": [
          "schalke"
        ],
        "weight": 16
      },
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb"
        ],
        "weight": 12
      },
      {
        "label": "Eintracht Frankfurt",
        "aliases": [
          "frankfurt"
        ],
        "weight": 20
      },
      {
        "label": "FC Koln",
        "aliases": [
          "koln",
          "cologne"
        ],
        "weight": 24
      },
      {
        "label": "Hamburger SV",
        "aliases": [
          "hamburg"
        ],
        "weight": 22
      },
      {
        "label": "VfB Stuttgart",
        "aliases": [
          "stuttgart"
        ],
        "weight": 26
      },
      {
        "label": "Bayer Leverkusen",
        "aliases": [
          "leverkusen"
        ],
        "weight": 14
      },
      {
        "label": "RB Leipzig",
        "aliases": [
          "leipzig"
        ],
        "weight": 19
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
          "psg"
        ],
        "weight": 8
      },
      {
        "label": "Olympique de Marseille",
        "aliases": [
          "marseille",
          "om"
        ],
        "weight": 12
      },
      {
        "label": "AS Saint-Etienne",
        "aliases": [
          "saint etienne",
          "st etienne"
        ],
        "weight": 18
      },
      {
        "label": "Lille",
        "aliases": [
          "losc"
        ],
        "weight": 16
      },
      {
        "label": "Olympique Lyonnais",
        "aliases": [
          "lyon"
        ],
        "weight": 14
      },
      {
        "label": "AS Monaco",
        "aliases": [
          "monaco"
        ],
        "weight": 20
      },
      {
        "label": "Nantes",
        "weight": 22
      },
      {
        "label": "Auxerre",
        "weight": 26
      },
      {
        "label": "Bordeaux",
        "weight": 24
      },
      {
        "label": "Rennes",
        "weight": 28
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
          "juve"
        ],
        "weight": 8
      },
      {
        "label": "Roma",
        "aliases": [
          "as roma"
        ],
        "weight": 12
      },
      {
        "label": "Inter Milan",
        "aliases": [
          "inter"
        ],
        "weight": 14
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan"
        ],
        "weight": 16
      },
      {
        "label": "Lazio",
        "weight": 18
      },
      {
        "label": "Fiorentina",
        "weight": 20
      },
      {
        "label": "Napoli",
        "weight": 15
      },
      {
        "label": "Torino",
        "weight": 24
      },
      {
        "label": "Sampdoria",
        "weight": 26
      },
      {
        "label": "Parma",
        "weight": 22
      }
    ]
  },
  {
    "id": "carabao-finalist-2010s",
    "prompt": "Name a club that reached an English League Cup final in the 2010s.",
    "answers": [
      {
        "label": "Manchester City",
        "aliases": [
          "man city"
        ],
        "weight": 10
      },
      {
        "label": "Liverpool",
        "weight": 12
      },
      {
        "label": "Chelsea",
        "weight": 14
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 16
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs"
        ],
        "weight": 18
      },
      {
        "label": "Arsenal",
        "weight": 20
      },
      {
        "label": "Swansea City",
        "aliases": [
          "swansea"
        ],
        "weight": 24
      },
      {
        "label": "Bradford City",
        "aliases": [
          "bradford"
        ],
        "weight": 28
      },
      {
        "label": "Birmingham City",
        "aliases": [
          "birmingham"
        ],
        "weight": 26
      },
      {
        "label": "Cardiff City",
        "aliases": [
          "cardiff"
        ],
        "weight": 30
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa"
        ],
        "weight": 22
      },
      {
        "label": "Southampton",
        "weight": 32
      }
    ]
  },
  {
    "id": "europa-conference-finalist",
    "prompt": "Name a club that has reached a UEFA Conference League final.",
    "answers": [
      {
        "label": "Roma",
        "aliases": [
          "as roma"
        ],
        "weight": 12
      },
      {
        "label": "Feyenoord",
        "weight": 16
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham"
        ],
        "weight": 14
      },
      {
        "label": "Fiorentina",
        "weight": 18
      },
      {
        "label": "Olympiacos",
        "aliases": [
          "olympiakos"
        ],
        "weight": 20
      },
      {
        "label": "Chelsea",
        "weight": 10
      },
      {
        "label": "Real Betis",
        "aliases": [
          "betis"
        ],
        "weight": 28
      },
      {
        "label": "Basel",
        "aliases": [
          "fc basel"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "pl-penalty-taker",
    "prompt": "Name a player who has scored 20 or more Premier League penalties.",
    "answers": [
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 10
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 12
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 16
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 18
      },
      {
        "label": "Matt Le Tissier",
        "aliases": [
          "le tissier"
        ],
        "weight": 22
      },
      {
        "label": "Mark Noble",
        "aliases": [
          "noble"
        ],
        "weight": 26
      },
      {
        "label": "Yakubu",
        "weight": 30
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 20
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 24
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 14
      }
    ]
  },
  {
    "id": "fifa-world-cup-youngest",
    "prompt": "Name a player who scored at a World Cup aged 20 or under.",
    "answers": [
      {
        "label": "Pele",
        "aliases": [
          "pelé"
        ],
        "weight": 10
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe"
        ],
        "weight": 12
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 16
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 14
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 20
      },
      {
        "label": "Manuel Rosas",
        "aliases": [
          "rosas"
        ],
        "weight": 34
      },
      {
        "label": "Salomon Kalou",
        "aliases": [
          "kalou"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "premier-league-foreign-manager",
    "prompt": "Name a non-British manager who has won the Premier League.",
    "answers": [
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho"
        ],
        "weight": 10
      },
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep"
        ],
        "weight": 8
      },
      {
        "label": "Arsene Wenger",
        "aliases": [
          "wenger"
        ],
        "weight": 12
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti"
        ],
        "weight": 16
      },
      {
        "label": "Antonio Conte",
        "aliases": [
          "conte"
        ],
        "weight": 18
      },
      {
        "label": "Claudio Ranieri",
        "aliases": [
          "ranieri"
        ],
        "weight": 20
      },
      {
        "label": "Manuel Pellegrini",
        "aliases": [
          "pellegrini"
        ],
        "weight": 24
      },
      {
        "label": "Roberto Mancini",
        "aliases": [
          "mancini"
        ],
        "weight": 22
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp"
        ],
        "weight": 14
      },
      {
        "label": "Mikel Arteta",
        "aliases": [
          "arteta"
        ],
        "weight": 19
      }
    ]
  },
  {
    "id": "world-cup-host-2026",
    "prompt": "Name a host nation of the 2026 FIFA World Cup.",
    "answers": [
      {
        "label": "United States",
        "aliases": [
          "usa",
          "us"
        ],
        "weight": 10
      },
      {
        "label": "Mexico",
        "weight": 14
      },
      {
        "label": "Canada",
        "weight": 16
      }
    ]
  },
  {
    "id": "uefa-nations-league-winner",
    "prompt": "Name a nation that has won the UEFA Nations League.",
    "answers": [
      {
        "label": "Portugal",
        "weight": 12
      },
      {
        "label": "France",
        "weight": 14
      },
      {
        "label": "Spain",
        "weight": 10
      }
    ]
  },
  {
    "id": "pl-hattrick-vs-same",
    "prompt": "Name a player who has scored a Premier League hat-trick against Arsenal.",
    "answers": [
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 16
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov"
        ],
        "weight": 18
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez"
        ],
        "weight": 14
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 20
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 22
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler"
        ],
        "weight": 24
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 12
      }
    ]
  },
  {
    "id": "fa-cup-final-scorer-2000s",
    "prompt": "Name a player who scored in an FA Cup final in the 2000s.",
    "answers": [
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 16
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira"
        ],
        "weight": 18
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba"
        ],
        "weight": 12
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 20
      },
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 14
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 22
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 24
      },
      {
        "label": "Robert Pires",
        "aliases": [
          "pires"
        ],
        "weight": 26
      },
      {
        "label": "Freddie Ljungberg",
        "aliases": [
          "ljungberg"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "ucl-final-2005",
    "prompt": "Name a player who played in the 2005 Champions League final (Istanbul).",
    "answers": [
      {
        "label": "Steven Gerrard",
        "aliases": [
          "gerrard"
        ],
        "weight": 10
      },
      {
        "label": "Xabi Alonso",
        "aliases": [
          "alonso"
        ],
        "weight": 14
      },
      {
        "label": "Jamie Carragher",
        "aliases": [
          "carragher"
        ],
        "weight": 16
      },
      {
        "label": "Luis Garcia",
        "aliases": [
          "luis garcia"
        ],
        "weight": 22
      },
      {
        "label": "Jerzy Dudek",
        "aliases": [
          "dudek"
        ],
        "weight": 18
      },
      {
        "label": "Paolo Maldini",
        "aliases": [
          "maldini"
        ],
        "weight": 12
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko"
        ],
        "weight": 20
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká"
        ],
        "weight": 15
      },
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "pirlo"
        ],
        "weight": 17
      },
      {
        "label": "Hernan Crespo",
        "aliases": [
          "crespo"
        ],
        "weight": 24
      },
      {
        "label": "John Arne Riise",
        "aliases": [
          "riise"
        ],
        "weight": 28
      },
      {
        "label": "Dietmar Hamann",
        "aliases": [
          "hamann"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "wc-final-2014",
    "prompt": "Name a player who played in the 2014 World Cup final.",
    "answers": [
      {
        "label": "Mario Gotze",
        "aliases": [
          "gotze"
        ],
        "weight": 10
      },
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller"
        ],
        "weight": 12
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer"
        ],
        "weight": 14
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain"
        ],
        "weight": 18
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 20
      },
      {
        "label": "Javier Mascherano",
        "aliases": [
          "mascherano"
        ],
        "weight": 16
      },
      {
        "label": "Bastian Schweinsteiger",
        "aliases": [
          "schweinsteiger"
        ],
        "weight": 15
      },
      {
        "label": "Philipp Lahm",
        "aliases": [
          "lahm"
        ],
        "weight": 17
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria"
        ],
        "weight": 22
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "kroos"
        ],
        "weight": 19
      }
    ]
  },
  {
    "id": "euro-final-2024",
    "prompt": "Name a player who played in the Euro 2024 final.",
    "answers": [
      {
        "label": "Nico Williams",
        "aliases": [
          "williams"
        ],
        "weight": 14
      },
      {
        "label": "Lamine Yamal",
        "aliases": [
          "yamal"
        ],
        "weight": 12
      },
      {
        "label": "Dani Carvajal",
        "aliases": [
          "carvajal"
        ],
        "weight": 16
      },
      {
        "label": "Jude Bellingham",
        "aliases": [
          "bellingham"
        ],
        "weight": 10
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 11
      },
      {
        "label": "Bukayo Saka",
        "aliases": [
          "saka"
        ],
        "weight": 15
      },
      {
        "label": "Rodri",
        "weight": 13
      },
      {
        "label": "Unai Simon",
        "aliases": [
          "simon"
        ],
        "weight": 20
      },
      {
        "label": "Jordan Pickford",
        "aliases": [
          "pickford"
        ],
        "weight": 18
      },
      {
        "label": "Declan Rice",
        "aliases": [
          "rice"
        ],
        "weight": 17
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden"
        ],
        "weight": 19
      },
      {
        "label": "Fabián Ruiz",
        "aliases": [
          "fabian ruiz",
          "fabian"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "ballon-dor-2010s",
    "prompt": "Name a Ballon d'Or winner from the 2010s.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 9
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric"
        ],
        "weight": 14
      }
    ]
  },
  {
    "id": "pl-blackburn-title",
    "prompt": "Name a player from Blackburn Rovers' 1994-95 Premier League winning squad.",
    "answers": [
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 8
      },
      {
        "label": "Chris Sutton",
        "aliases": [
          "sutton"
        ],
        "weight": 12
      },
      {
        "label": "Tim Flowers",
        "aliases": [
          "flowers"
        ],
        "weight": 18
      },
      {
        "label": "Colin Hendry",
        "aliases": [
          "hendry"
        ],
        "weight": 20
      },
      {
        "label": "Tim Sherwood",
        "aliases": [
          "sherwood"
        ],
        "weight": 16
      },
      {
        "label": "Graeme Le Saux",
        "aliases": [
          "le saux"
        ],
        "weight": 22
      },
      {
        "label": "David Batty",
        "aliases": [
          "batty"
        ],
        "weight": 24
      },
      {
        "label": "Henning Berg",
        "aliases": [
          "berg"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "nottingham-euro-cup",
    "prompt": "Name a player from Nottingham Forest's European Cup winning sides.",
    "answers": [
      {
        "label": "Peter Shilton",
        "aliases": [
          "shilton"
        ],
        "weight": 12
      },
      {
        "label": "Trevor Francis",
        "aliases": [
          "francis"
        ],
        "weight": 14
      },
      {
        "label": "John Robertson",
        "aliases": [
          "robertson"
        ],
        "weight": 16
      },
      {
        "label": "Larry Lloyd",
        "aliases": [
          "lloyd"
        ],
        "weight": 24
      },
      {
        "label": "Kenny Burns",
        "aliases": [
          "burns"
        ],
        "weight": 22
      },
      {
        "label": "Martin O'Neill",
        "aliases": [
          "oneill",
          "o'neill"
        ],
        "weight": 20
      },
      {
        "label": "Viv Anderson",
        "aliases": [
          "anderson"
        ],
        "weight": 18
      },
      {
        "label": "Garry Birtles",
        "aliases": [
          "birtles"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "ajax-total-football",
    "prompt": "Name a player from Ajax's 1970s European Cup winning sides.",
    "answers": [
      {
        "label": "Johan Cruyff",
        "aliases": [
          "cruyff"
        ],
        "weight": 8
      },
      {
        "label": "Johan Neeskens",
        "aliases": [
          "neeskens"
        ],
        "weight": 14
      },
      {
        "label": "Ruud Krol",
        "aliases": [
          "krol"
        ],
        "weight": 18
      },
      {
        "label": "Johnny Rep",
        "aliases": [
          "rep"
        ],
        "weight": 20
      },
      {
        "label": "Arie Haan",
        "aliases": [
          "haan"
        ],
        "weight": 24
      },
      {
        "label": "Piet Keizer",
        "aliases": [
          "keizer"
        ],
        "weight": 22
      },
      {
        "label": "Barry Hulshoff",
        "aliases": [
          "hulshoff"
        ],
        "weight": 28
      },
      {
        "label": "Wim Suurbier",
        "aliases": [
          "suurbier"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "real-madrid-galactic",
    "prompt": "Name a player from Real Madrid's Galácticos era (2000-2006).",
    "answers": [
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane"
        ],
        "weight": 10
      },
      {
        "label": "Luis Figo",
        "aliases": [
          "figo"
        ],
        "weight": 12
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario"
        ],
        "weight": 14
      },
      {
        "label": "David Beckham",
        "aliases": [
          "beckham"
        ],
        "weight": 16
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez"
        ],
        "weight": 18
      },
      {
        "label": "Roberto Carlos",
        "weight": 20
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas"
        ],
        "weight": 22
      },
      {
        "label": "Claude Makelele",
        "aliases": [
          "makelele"
        ],
        "weight": 26
      },
      {
        "label": "Steve McManaman",
        "aliases": [
          "mcmanaman"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "barcelona-msnm",
    "prompt": "Name a player from Barcelona's 2008-2012 peak under Pep Guardiola.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi hernandez"
        ],
        "weight": 10
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta"
        ],
        "weight": 12
      },
      {
        "label": "Sergio Busquets",
        "aliases": [
          "busquets"
        ],
        "weight": 14
      },
      {
        "label": "Gerard Pique",
        "aliases": [
          "pique"
        ],
        "weight": 16
      },
      {
        "label": "Carles Puyol",
        "aliases": [
          "puyol"
        ],
        "weight": 15
      },
      {
        "label": "Pedro",
        "aliases": [
          "pedro rodriguez"
        ],
        "weight": 20
      },
      {
        "label": "David Villa",
        "aliases": [
          "villa"
        ],
        "weight": 18
      },
      {
        "label": "Dani Alves",
        "aliases": [
          "alves"
        ],
        "weight": 22
      },
      {
        "label": "Victor Valdes",
        "aliases": [
          "valdes"
        ],
        "weight": 24
      },
      {
        "label": "Eric Abidal",
        "aliases": [
          "abidal"
        ],
        "weight": 26
      },
      {
        "label": "Seydou Keita",
        "aliases": [
          "keita"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "bayern-treble-2013",
    "prompt": "Name a player from Bayern Munich's 2012-13 treble-winning squad.",
    "answers": [
      {
        "label": "Thomas Muller",
        "aliases": [
          "muller"
        ],
        "weight": 10
      },
      {
        "label": "Arjen Robben",
        "aliases": [
          "robben"
        ],
        "weight": 12
      },
      {
        "label": "Franck Ribery",
        "aliases": [
          "ribery"
        ],
        "weight": 14
      },
      {
        "label": "Bastian Schweinsteiger",
        "aliases": [
          "schweinsteiger"
        ],
        "weight": 16
      },
      {
        "label": "Philipp Lahm",
        "aliases": [
          "lahm"
        ],
        "weight": 15
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer"
        ],
        "weight": 13
      },
      {
        "label": "Mario Mandzukic",
        "aliases": [
          "mandzukic"
        ],
        "weight": 20
      },
      {
        "label": "Javi Martinez",
        "aliases": [
          "martinez"
        ],
        "weight": 24
      },
      {
        "label": "Dante",
        "weight": 28
      },
      {
        "label": "Mario Gotze",
        "aliases": [
          "gotze"
        ],
        "weight": 22
      },
      {
        "label": "David Alaba",
        "aliases": [
          "alaba"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "inter-treble-2010",
    "prompt": "Name a player from Inter Milan's 2009-10 treble-winning squad.",
    "answers": [
      {
        "label": "Diego Milito",
        "aliases": [
          "milito"
        ],
        "weight": 12
      },
      {
        "label": "Wesley Sneijder",
        "aliases": [
          "sneijder"
        ],
        "weight": 10
      },
      {
        "label": "Samuel Eto'o",
        "aliases": [
          "etoo",
          "eto o"
        ],
        "weight": 14
      },
      {
        "label": "Javier Zanetti",
        "aliases": [
          "zanetti"
        ],
        "weight": 16
      },
      {
        "label": "Julio Cesar",
        "aliases": [
          "julio cesar"
        ],
        "weight": 18
      },
      {
        "label": "Maicon",
        "weight": 20
      },
      {
        "label": "Lucio",
        "weight": 22
      },
      {
        "label": "Esteban Cambiasso",
        "aliases": [
          "cambiasso"
        ],
        "weight": 24
      },
      {
        "label": "Gorán Pandev",
        "aliases": [
          "pandev"
        ],
        "weight": 28
      },
      {
        "label": "Walter Samuel",
        "aliases": [
          "samuel"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "porto-2004-ucl",
    "prompt": "Name a player from Porto's 2004 Champions League winning squad.",
    "answers": [
      {
        "label": "Deco",
        "weight": 12
      },
      {
        "label": "Ricardo Carvalho",
        "aliases": [
          "carvalho"
        ],
        "weight": 14
      },
      {
        "label": "Paulo Ferreira",
        "aliases": [
          "ferreira"
        ],
        "weight": 20
      },
      {
        "label": "Costinha",
        "weight": 18
      },
      {
        "label": "Maniche",
        "weight": 16
      },
      {
        "label": "Vitor Baia",
        "aliases": [
          "baia"
        ],
        "weight": 22
      },
      {
        "label": "Derlei",
        "weight": 24
      },
      {
        "label": "Carlos Alberto",
        "weight": 26
      },
      {
        "label": "Nuno Valente",
        "aliases": [
          "valente"
        ],
        "weight": 28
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
          "drogba"
        ],
        "weight": 8
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 12
      },
      {
        "label": "John Terry",
        "aliases": [
          "terry"
        ],
        "weight": 14
      },
      {
        "label": "Petr Cech",
        "aliases": [
          "cech"
        ],
        "weight": 16
      },
      {
        "label": "Ashley Cole",
        "aliases": [
          "cole"
        ],
        "weight": 18
      },
      {
        "label": "Juan Mata",
        "aliases": [
          "mata"
        ],
        "weight": 20
      },
      {
        "label": "Ramires",
        "weight": 22
      },
      {
        "label": "Branislav Ivanovic",
        "aliases": [
          "ivanovic"
        ],
        "weight": 24
      },
      {
        "label": "Salomon Kalou",
        "aliases": [
          "kalou"
        ],
        "weight": 26
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres"
        ],
        "weight": 28
      },
      {
        "label": "David Luiz",
        "aliases": [
          "luiz"
        ],
        "weight": 25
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
          "haaland"
        ],
        "weight": 8
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb"
        ],
        "weight": 10
      },
      {
        "label": "Rodri",
        "weight": 12
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden"
        ],
        "weight": 14
      },
      {
        "label": "Bernardo Silva",
        "aliases": [
          "bernardo"
        ],
        "weight": 16
      },
      {
        "label": "Ederson",
        "weight": 18
      },
      {
        "label": "Kyle Walker",
        "aliases": [
          "walker"
        ],
        "weight": 20
      },
      {
        "label": "John Stones",
        "aliases": [
          "stones"
        ],
        "weight": 22
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish"
        ],
        "weight": 24
      },
      {
        "label": "Ilkay Gundogan",
        "aliases": [
          "gundogan"
        ],
        "weight": 15
      },
      {
        "label": "Ruben Dias",
        "aliases": [
          "dias"
        ],
        "weight": 21
      },
      {
        "label": "Julian Alvarez",
        "aliases": [
          "alvarez"
        ],
        "weight": 26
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
          "salah"
        ],
        "weight": 8
      },
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane"
        ],
        "weight": 10
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk"
        ],
        "weight": 12
      },
      {
        "label": "Jordan Henderson",
        "aliases": [
          "henderson"
        ],
        "weight": 14
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker"
        ],
        "weight": 16
      },
      {
        "label": "Roberto Firmino",
        "aliases": [
          "firmino"
        ],
        "weight": 18
      },
      {
        "label": "Trent Alexander-Arnold",
        "aliases": [
          "trent"
        ],
        "weight": 20
      },
      {
        "label": "Andrew Robertson",
        "aliases": [
          "robertson"
        ],
        "weight": 22
      },
      {
        "label": "Divock Origi",
        "aliases": [
          "origi"
        ],
        "weight": 24
      },
      {
        "label": "Georginio Wijnaldum",
        "aliases": [
          "wijnaldum"
        ],
        "weight": 26
      },
      {
        "label": "Fabinho",
        "weight": 28
      },
      {
        "label": "Xherdan Shaqiri",
        "aliases": [
          "shaqiri"
        ],
        "weight": 30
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
          "benzema"
        ],
        "weight": 8
      },
      {
        "label": "Vinicius Junior",
        "aliases": [
          "vinicius",
          "vini jr"
        ],
        "weight": 10
      },
      {
        "label": "Luka Modric",
        "aliases": [
          "modric"
        ],
        "weight": 12
      },
      {
        "label": "Toni Kroos",
        "aliases": [
          "kroos"
        ],
        "weight": 14
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois"
        ],
        "weight": 16
      },
      {
        "label": "Federico Valverde",
        "aliases": [
          "valverde"
        ],
        "weight": 20
      },
      {
        "label": "Rodrygo",
        "weight": 18
      },
      {
        "label": "Casemiro",
        "weight": 22
      },
      {
        "label": "David Alaba",
        "aliases": [
          "alaba"
        ],
        "weight": 24
      },
      {
        "label": "Eder Militao",
        "aliases": [
          "militao"
        ],
        "weight": 26
      },
      {
        "label": "Dani Carvajal",
        "aliases": [
          "carvajal"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "pl-managers-100-wins",
    "prompt": "Name a manager with 100 or more Premier League wins.",
    "answers": [
      {
        "label": "Sir Alex Ferguson",
        "aliases": [
          "ferguson",
          "saf"
        ],
        "weight": 8
      },
      {
        "label": "Arsene Wenger",
        "aliases": [
          "wenger"
        ],
        "weight": 10
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho"
        ],
        "weight": 14
      },
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep"
        ],
        "weight": 12
      },
      {
        "label": "Harry Redknapp",
        "aliases": [
          "redknapp"
        ],
        "weight": 22
      },
      {
        "label": "David Moyes",
        "aliases": [
          "moyes"
        ],
        "weight": 20
      },
      {
        "label": "Sam Allardyce",
        "aliases": [
          "allardyce"
        ],
        "weight": 24
      },
      {
        "label": "Jurgen Klopp",
        "aliases": [
          "klopp"
        ],
        "weight": 16
      },
      {
        "label": "Rafael Benitez",
        "aliases": [
          "benitez"
        ],
        "weight": 26
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti"
        ],
        "weight": 18
      },
      {
        "label": "Tony Pulis",
        "aliases": [
          "pulis"
        ],
        "weight": 30
      },
      {
        "label": "Martin O'Neill",
        "aliases": [
          "oneill"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "world-cup-hattrick-scorer-nation",
    "prompt": "Name a nation that has had a player score a World Cup hat-trick.",
    "answers": [
      {
        "label": "Brazil",
        "weight": 10
      },
      {
        "label": "Germany",
        "aliases": [
          "west germany"
        ],
        "weight": 12
      },
      {
        "label": "England",
        "weight": 14
      },
      {
        "label": "Argentina",
        "weight": 16
      },
      {
        "label": "Hungary",
        "weight": 22
      },
      {
        "label": "Portugal",
        "weight": 18
      },
      {
        "label": "Spain",
        "weight": 24
      },
      {
        "label": "Poland",
        "weight": 26
      },
      {
        "label": "Russia",
        "aliases": [
          "soviet union",
          "ussr"
        ],
        "weight": 28
      },
      {
        "label": "France",
        "weight": 20
      }
    ]
  },
  {
    "id": "fifa-best-young",
    "prompt": "Name a winner of the Kopa Trophy (best under-21).",
    "answers": [
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe"
        ],
        "weight": 12
      },
      {
        "label": "Matthijs de Ligt",
        "aliases": [
          "de ligt"
        ],
        "weight": 18
      },
      {
        "label": "Pedri",
        "weight": 16
      },
      {
        "label": "Gavi",
        "weight": 20
      },
      {
        "label": "Jude Bellingham",
        "aliases": [
          "bellingham"
        ],
        "weight": 14
      },
      {
        "label": "Lamine Yamal",
        "aliases": [
          "yamal"
        ],
        "weight": 10
      }
    ]
  },
  {
    "id": "yashin-trophy",
    "prompt": "Name a winner of the Yashin Trophy (best goalkeeper).",
    "answers": [
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker"
        ],
        "weight": 14
      },
      {
        "label": "Gianluigi Donnarumma",
        "aliases": [
          "donnarumma"
        ],
        "weight": 16
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois"
        ],
        "weight": 12
      },
      {
        "label": "Emiliano Martinez",
        "aliases": [
          "martinez",
          "dibu"
        ],
        "weight": 10
      },
      {
        "label": "Ederson",
        "weight": 20
      }
    ]
  },
  {
    "id": "pl-promoted-stay",
    "prompt": "Name a club that won promotion to the Premier League then finished in the top half in their first season back.",
    "answers": [
      {
        "label": "Newcastle United",
        "aliases": [
          "newcastle"
        ],
        "weight": 14
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich"
        ],
        "weight": 40
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest"
        ],
        "weight": 22
      },
      {
        "label": "Fulham",
        "weight": 24
      },
      {
        "label": "Wolverhampton Wanderers",
        "aliases": [
          "wolves"
        ],
        "weight": 18
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester"
        ],
        "weight": 20
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "europa-league-english",
    "prompt": "Name an English club that has won the Europa League or UEFA Cup.",
    "answers": [
      {
        "label": "Liverpool",
        "weight": 10
      },
      {
        "label": "Chelsea",
        "weight": 12
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 14
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs",
          "tottenham"
        ],
        "weight": 18
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich"
        ],
        "weight": 24
      },
      {
        "label": "Newcastle United",
        "aliases": [
          "newcastle"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "fa-cup-non-league",
    "prompt": "Name a non-league club that has reached the FA Cup third round or further since 2000.",
    "answers": [
      {
        "label": "Lincoln City",
        "aliases": [
          "lincoln"
        ],
        "weight": 18
      },
      {
        "label": "Luton Town",
        "aliases": [
          "luton"
        ],
        "weight": 22
      },
      {
        "label": "Kidderminster Harriers",
        "aliases": [
          "kidderminster"
        ],
        "weight": 26
      },
      {
        "label": "Wrexham",
        "weight": 16
      },
      {
        "label": "Maidstone United",
        "aliases": [
          "maidstone"
        ],
        "weight": 30
      },
      {
        "label": "Hereford United",
        "aliases": [
          "hereford"
        ],
        "weight": 28
      },
      {
        "label": "Fleetwood Town",
        "aliases": [
          "fleetwood"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "world-cup-own-goal",
    "prompt": "Name a player who scored an own goal in a World Cup final.",
    "answers": [
      {
        "label": "Mario Mandzukic",
        "aliases": [
          "mandzukic"
        ],
        "weight": 12
      }
    ]
  },
  {
    "id": "pl-100-assists",
    "prompt": "Name a player with 100 or more Premier League assists.",
    "answers": [
      {
        "label": "Ryan Giggs",
        "aliases": [
          "giggs"
        ],
        "weight": 10
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas"
        ],
        "weight": 14
      },
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb"
        ],
        "weight": 12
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
          "barca"
        ],
        "weight": 12
      },
      {
        "label": "Real Madrid",
        "aliases": [
          "madrid"
        ],
        "weight": 10
      },
      {
        "label": "AC Milan",
        "aliases": [
          "milan"
        ],
        "weight": 16
      },
      {
        "label": "Liverpool",
        "weight": 14
      },
      {
        "label": "Chelsea",
        "weight": 18
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico"
        ],
        "weight": 20
      },
      {
        "label": "Bayern Munich",
        "aliases": [
          "bayern"
        ],
        "weight": 15
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 22
      },
      {
        "label": "Ajax",
        "weight": 24
      },
      {
        "label": "Porto",
        "weight": 26
      },
      {
        "label": "Sevilla",
        "weight": 19
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city"
        ],
        "weight": 17
      }
    ]
  },
  {
    "id": "fifa-club-wc-finalist-sa",
    "prompt": "Name a South American club that has reached a FIFA Club World Cup final.",
    "answers": [
      {
        "label": "Corinthians",
        "weight": 14
      },
      {
        "label": "Sao Paulo",
        "aliases": [
          "são paulo"
        ],
        "weight": 16
      },
      {
        "label": "Santos",
        "weight": 20
      },
      {
        "label": "Independiente",
        "weight": 28
      },
      {
        "label": "Boca Juniors",
        "aliases": [
          "boca"
        ],
        "weight": 18
      },
      {
        "label": "River Plate",
        "aliases": [
          "river"
        ],
        "weight": 22
      },
      {
        "label": "Flamengo",
        "weight": 15
      },
      {
        "label": "Palmeiras",
        "weight": 17
      },
      {
        "label": "Gremio",
        "aliases": [
          "grêmio"
        ],
        "weight": 24
      },
      {
        "label": "Atletico Mineiro",
        "aliases": [
          "atletico mineiro"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "pl-hattrick-goalkeeper",
    "prompt": "Name a Premier League goalkeeper who has scored a goal.",
    "answers": [
      {
        "label": "Paul Robinson",
        "aliases": [
          "robinson"
        ],
        "weight": 18
      },
      {
        "label": "Brad Friedel",
        "aliases": [
          "friedel"
        ],
        "weight": 22
      },
      {
        "label": "Asmir Begovic",
        "aliases": [
          "begovic"
        ],
        "weight": 16
      },
      {
        "label": "Tim Howard",
        "aliases": [
          "howard"
        ],
        "weight": 28
      },
      {
        "label": "Peter Schmeichel",
        "aliases": [
          "schmeichel"
        ],
        "weight": 20
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker"
        ],
        "weight": 14
      },
      {
        "label": "Ederson",
        "weight": 24
      }
    ]
  },
  {
    "id": "world-cup-final-red-card",
    "prompt": "Name a player who was sent off in a World Cup final.",
    "answers": [
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane"
        ],
        "weight": 10
      },
      {
        "label": "Pedro Monzon",
        "aliases": [
          "monzon"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "euro-host",
    "prompt": "Name a nation that has hosted the European Championship finals.",
    "answers": [
      {
        "label": "France",
        "weight": 10
      },
      {
        "label": "Spain",
        "weight": 14
      },
      {
        "label": "Italy",
        "weight": 16
      },
      {
        "label": "Germany",
        "aliases": [
          "west germany"
        ],
        "weight": 12
      },
      {
        "label": "England",
        "weight": 15
      },
      {
        "label": "Portugal",
        "weight": 18
      },
      {
        "label": "Belgium",
        "weight": 22
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland"
        ],
        "weight": 20
      },
      {
        "label": "Poland",
        "weight": 24
      },
      {
        "label": "Ukraine",
        "weight": 26
      },
      {
        "label": "Austria",
        "weight": 28
      },
      {
        "label": "Switzerland",
        "weight": 30
      },
      {
        "label": "Sweden",
        "weight": 32
      },
      {
        "label": "Hungary",
        "weight": 34
      },
      {
        "label": "Yugoslavia",
        "weight": 36
      }
    ]
  },
  {
    "id": "africa-ucl-style",
    "prompt": "Name a club that has won the CAF Champions League.",
    "answers": [
      {
        "label": "Al Ahly",
        "aliases": [
          "ahly"
        ],
        "weight": 8
      },
      {
        "label": "Zamalek",
        "weight": 14
      },
      {
        "label": "TP Mazembe",
        "aliases": [
          "mazembe"
        ],
        "weight": 18
      },
      {
        "label": "Esperance",
        "aliases": [
          "esperance de tunis"
        ],
        "weight": 16
      },
      {
        "label": "Raja Casablanca",
        "aliases": [
          "raja"
        ],
        "weight": 20
      },
      {
        "label": "Wydad Casablanca",
        "aliases": [
          "wydad"
        ],
        "weight": 22
      },
      {
        "label": "Enyimba",
        "weight": 28
      },
      {
        "label": "Mamelodi Sundowns",
        "aliases": [
          "sundowns"
        ],
        "weight": 24
      },
      {
        "label": "JS Kabylie",
        "aliases": [
          "kabylie"
        ],
        "weight": 30
      },
      {
        "label": "Canon Yaounde",
        "aliases": [
          "canon"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "asian-champions-league",
    "prompt": "Name a club that has won the AFC Champions League.",
    "answers": [
      {
        "label": "Al Hilal",
        "aliases": [
          "hilal"
        ],
        "weight": 12
      },
      {
        "label": "Urawa Red Diamonds",
        "aliases": [
          "urawa"
        ],
        "weight": 16
      },
      {
        "label": "Jeonbuk Hyundai Motors",
        "aliases": [
          "jeonbuk"
        ],
        "weight": 20
      },
      {
        "label": "Guangzhou Evergrande",
        "aliases": [
          "guangzhou"
        ],
        "weight": 24
      },
      {
        "label": "Kashima Antlers",
        "aliases": [
          "kashima"
        ],
        "weight": 22
      },
      {
        "label": "Al Ain",
        "aliases": [
          "al ain"
        ],
        "weight": 18
      },
      {
        "label": "Pohang Steelers",
        "aliases": [
          "pohang"
        ],
        "weight": 26
      },
      {
        "label": "Ulsan Hyundai",
        "aliases": [
          "ulsan"
        ],
        "weight": 28
      },
      {
        "label": "Al Ittihad",
        "aliases": [
          "ittihad"
        ],
        "weight": 14
      }
    ]
  },
  {
    "id": "conmebol-recopa",
    "prompt": "Name a club that has won the Recopa Sudamericana.",
    "answers": [
      {
        "label": "Boca Juniors",
        "aliases": [
          "boca"
        ],
        "weight": 12
      },
      {
        "label": "River Plate",
        "aliases": [
          "river"
        ],
        "weight": 14
      },
      {
        "label": "Sao Paulo",
        "aliases": [
          "são paulo"
        ],
        "weight": 18
      },
      {
        "label": "Independiente",
        "weight": 20
      },
      {
        "label": "Flamengo",
        "weight": 16
      },
      {
        "label": "LDU Quito",
        "aliases": [
          "ldu"
        ],
        "weight": 24
      },
      {
        "label": "Atletico Nacional",
        "aliases": [
          "nacional medellin"
        ],
        "weight": 26
      },
      {
        "label": "Gremio",
        "aliases": [
          "grêmio"
        ],
        "weight": 22
      }
    ]
  },
  {
    "id": "pl-hattrick-substitute",
    "prompt": "Name a player who scored a Premier League hat-trick as a substitute.",
    "answers": [
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe"
        ],
        "weight": 14
      },
      {
        "label": "Saido Berahino",
        "aliases": [
          "berahino"
        ],
        "weight": 28
      },
      {
        "label": "Adam Le Fondre",
        "aliases": [
          "le fondre"
        ],
        "weight": 30
      },
      {
        "label": "Leonardo Ulloa",
        "aliases": [
          "ulloa"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "world-cup-penalty-miss",
    "prompt": "Name a player who missed a penalty in a World Cup final penalty shootout.",
    "answers": [
      {
        "label": "Franco Baresi",
        "aliases": [
          "baresi"
        ],
        "weight": 16
      },
      {
        "label": "Daniele Massaro",
        "aliases": [
          "massaro"
        ],
        "weight": 24
      },
      {
        "label": "Roberto Baggio",
        "aliases": [
          "baggio"
        ],
        "weight": 12
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "euro-penalty-miss-final",
    "prompt": "Name a player who missed in a European Championship final penalty shootout.",
    "answers": [
      {
        "label": "Marcus Rashford",
        "aliases": [
          "rashford"
        ],
        "weight": 14
      },
      {
        "label": "Jadon Sancho",
        "aliases": [
          "sancho"
        ],
        "weight": 16
      },
      {
        "label": "Bukayo Saka",
        "aliases": [
          "saka"
        ],
        "weight": 12
      },
      {
        "label": "Andrea Pirlo",
        "aliases": [
          "pirlo"
        ],
        "weight": 22
      },
      {
        "label": "Andrea Belotti",
        "aliases": [
          "belotti"
        ],
        "weight": 24
      },
      {
        "label": "Jorginho",
        "weight": 20
      },
      {
        "label": "David Trezeguet",
        "aliases": [
          "trezeguet"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "ballon-dor-second",
    "prompt": "Name a player who has finished second in a Ballon d'Or vote.",
    "answers": [
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 10
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 12
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski"
        ],
        "weight": 16
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk"
        ],
        "weight": 20
      },
      {
        "label": "Frank Ribery",
        "aliases": [
          "ribery",
          "franck ribery"
        ],
        "weight": 24
      },
      {
        "label": "Xavi",
        "aliases": [
          "xavi hernandez"
        ],
        "weight": 26
      },
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta"
        ],
        "weight": 28
      },
      {
        "label": "Zinedine Zidane",
        "aliases": [
          "zidane"
        ],
        "weight": 22
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 30
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "fifa-puskas",
    "prompt": "Name a winner of the FIFA Puskas Award.",
    "answers": [
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 12
      },
      {
        "label": "Neymar",
        "aliases": [
          "neymar jr"
        ],
        "weight": 16
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic"
        ],
        "weight": 18
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 14
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son"
        ],
        "weight": 20
      },
      {
        "label": "James Rodriguez",
        "aliases": [
          "james"
        ],
        "weight": 24
      },
      {
        "label": "Wendell Lira",
        "aliases": [
          "lira"
        ],
        "weight": 34
      },
      {
        "label": "Mohd Faiz Subri",
        "aliases": [
          "faiz subri"
        ],
        "weight": 36
      },
      {
        "label": "Danielle van de Donk",
        "aliases": [
          "van de donk"
        ],
        "weight": 32
      }
    ]
  },
  {
    "id": "pl-young-player",
    "prompt": "Name a winner of the PFA Young Player of the Year.",
    "answers": [
      {
        "label": "Ryan Giggs",
        "aliases": [
          "giggs"
        ],
        "weight": 18
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler"
        ],
        "weight": 22
      },
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 16
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 14
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 12
      },
      {
        "label": "Gareth Bale",
        "aliases": [
          "bale"
        ],
        "weight": 20
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "hazard"
        ],
        "weight": 24
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling"
        ],
        "weight": 26
      },
      {
        "label": "Dele Alli",
        "aliases": [
          "alli"
        ],
        "weight": 28
      },
      {
        "label": "Phil Foden",
        "aliases": [
          "foden"
        ],
        "weight": 15
      },
      {
        "label": "Bukayo Saka",
        "aliases": [
          "saka"
        ],
        "weight": 17
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 19
      },
      {
        "label": "Cole Palmer",
        "aliases": [
          "palmer"
        ],
        "weight": 21
      }
    ]
  },
  {
    "id": "world-cup-coach-winner",
    "prompt": "Name a manager who has won the FIFA World Cup.",
    "answers": [
      {
        "label": "Sir Alf Ramsey",
        "aliases": [
          "ramsey",
          "alf ramsey"
        ],
        "weight": 16
      },
      {
        "label": "Mario Zagallo",
        "aliases": [
          "zagallo"
        ],
        "weight": 20
      },
      {
        "label": "Enzo Bearzot",
        "aliases": [
          "bearzot"
        ],
        "weight": 22
      },
      {
        "label": "Franz Beckenbauer",
        "aliases": [
          "beckenbauer"
        ],
        "weight": 14
      },
      {
        "label": "Carlos Bilardo",
        "aliases": [
          "bilardo"
        ],
        "weight": 24
      },
      {
        "label": "Aimé Jacquet",
        "aliases": [
          "jacquet",
          "aime jacquet"
        ],
        "weight": 18
      },
      {
        "label": "Luiz Felipe Scolari",
        "aliases": [
          "scolari",
          "big phil"
        ],
        "weight": 19
      },
      {
        "label": "Vicente del Bosque",
        "aliases": [
          "del bosque"
        ],
        "weight": 17
      },
      {
        "label": "Joachim Low",
        "aliases": [
          "low",
          "löw"
        ],
        "weight": 21
      },
      {
        "label": "Didier Deschamps",
        "aliases": [
          "deschamps"
        ],
        "weight": 12
      },
      {
        "label": "Lionel Scaloni",
        "aliases": [
          "scaloni"
        ],
        "weight": 10
      },
      {
        "label": "Marcello Lippi",
        "aliases": [
          "lippi"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "euro-coach-winner",
    "prompt": "Name a manager who has won the European Championship.",
    "answers": [
      {
        "label": "Otto Rehhagel",
        "aliases": [
          "rehhagel"
        ],
        "weight": 20
      },
      {
        "label": "Luis Aragones",
        "aliases": [
          "aragones"
        ],
        "weight": 18
      },
      {
        "label": "Vicente del Bosque",
        "aliases": [
          "del bosque"
        ],
        "weight": 16
      },
      {
        "label": "Fernando Santos",
        "aliases": [
          "santos"
        ],
        "weight": 22
      },
      {
        "label": "Roberto Mancini",
        "aliases": [
          "mancini"
        ],
        "weight": 14
      },
      {
        "label": "Luis de la Fuente",
        "aliases": [
          "de la fuente"
        ],
        "weight": 12
      },
      {
        "label": "Berti Vogts",
        "aliases": [
          "vogts"
        ],
        "weight": 24
      },
      {
        "label": "Roger Lemerre",
        "aliases": [
          "lemerre"
        ],
        "weight": 26
      },
      {
        "label": "Rinus Michels",
        "aliases": [
          "michels"
        ],
        "weight": 19
      }
    ]
  },
  {
    "id": "pl-record-signing",
    "prompt": "Name a player who was a British transfer record signing at the time of their move.",
    "answers": [
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 14
      },
      {
        "label": "Rio Ferdinand",
        "aliases": [
          "ferdinand"
        ],
        "weight": 18
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko"
        ],
        "weight": 22
      },
      {
        "label": "Fernando Torres",
        "aliases": [
          "torres"
        ],
        "weight": 16
      },
      {
        "label": "Robinho",
        "weight": 28
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria"
        ],
        "weight": 24
      },
      {
        "label": "Paul Pogba",
        "aliases": [
          "pogba"
        ],
        "weight": 12
      },
      {
        "label": "Jack Grealish",
        "aliases": [
          "grealish"
        ],
        "weight": 15
      },
      {
        "label": "Enzo Fernandez",
        "aliases": [
          "enzo"
        ],
        "weight": 17
      },
      {
        "label": "Moises Caicedo",
        "aliases": [
          "caicedo"
        ],
        "weight": 19
      },
      {
        "label": "Declan Rice",
        "aliases": [
          "rice"
        ],
        "weight": 20
      },
      {
        "label": "Harry Maguire",
        "aliases": [
          "maguire"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "laliga-top-scorer",
    "prompt": "Name a player who has won the Pichichi Trophy (La Liga top scorer).",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 8
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 10
      },
      {
        "label": "Hugo Sanchez",
        "aliases": [
          "sanchez"
        ],
        "weight": 18
      },
      {
        "label": "Raul",
        "aliases": [
          "raul gonzalez"
        ],
        "weight": 20
      },
      {
        "label": "Diego Forlan",
        "aliases": [
          "forlan"
        ],
        "weight": 24
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez"
        ],
        "weight": 16
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 14
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski"
        ],
        "weight": 15
      },
      {
        "label": "Telmo Zarra",
        "aliases": [
          "zarra"
        ],
        "weight": 28
      },
      {
        "label": "Alfredo Di Stefano",
        "aliases": [
          "di stefano"
        ],
        "weight": 22
      }
    ]
  },
  {
    "id": "serie-a-capocannoniere",
    "prompt": "Name a player who has won the Capocannoniere (Serie A top scorer).",
    "answers": [
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain"
        ],
        "weight": 16
      },
      {
        "label": "Francesco Totti",
        "aliases": [
          "totti"
        ],
        "weight": 18
      },
      {
        "label": "Antonio Di Natale",
        "aliases": [
          "di natale"
        ],
        "weight": 20
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic"
        ],
        "weight": 14
      },
      {
        "label": "Ciro Immobile",
        "aliases": [
          "immobile"
        ],
        "weight": 12
      },
      {
        "label": "Luca Toni",
        "aliases": [
          "toni"
        ],
        "weight": 22
      },
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko"
        ],
        "weight": 24
      },
      {
        "label": "Gabriel Batistuta",
        "aliases": [
          "batistuta"
        ],
        "weight": 19
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "icardi"
        ],
        "weight": 26
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "lukaku"
        ],
        "weight": 17
      }
    ]
  },
  {
    "id": "bundesliga-torjager",
    "prompt": "Name a player who has won the Bundesliga Torjägerkanone (top scorer).",
    "answers": [
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski"
        ],
        "weight": 8
      },
      {
        "label": "Gerd Muller",
        "aliases": [
          "muller"
        ],
        "weight": 12
      },
      {
        "label": "Klaus Fischer",
        "aliases": [
          "fischer"
        ],
        "weight": 28
      },
      {
        "label": "Mario Gomez",
        "aliases": [
          "gomez"
        ],
        "weight": 20
      },
      {
        "label": "Claudio Pizarro",
        "aliases": [
          "pizarro"
        ],
        "weight": 24
      },
      {
        "label": "Pierre-Emerick Aubameyang",
        "aliases": [
          "aubameyang"
        ],
        "weight": 16
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 14
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 10
      },
      {
        "label": "Vedad Ibisevic",
        "aliases": [
          "ibisevic"
        ],
        "weight": 30
      },
      {
        "label": "Grafite",
        "weight": 32
      }
    ]
  },
  {
    "id": "ligue1-top-scorer",
    "prompt": "Name a player who has been Ligue 1 top scorer.",
    "answers": [
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic"
        ],
        "weight": 12
      },
      {
        "label": "Jean-Pierre Papin",
        "aliases": [
          "papin"
        ],
        "weight": 18
      },
      {
        "label": "Pauleta",
        "weight": 20
      },
      {
        "label": "Alexandre Lacazette",
        "aliases": [
          "lacazette"
        ],
        "weight": 22
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe"
        ],
        "weight": 8
      },
      {
        "label": "Edinson Cavani",
        "aliases": [
          "cavani"
        ],
        "weight": 14
      },
      {
        "label": "Carlos Bianchi",
        "aliases": [
          "bianchi"
        ],
        "weight": 30
      },
      {
        "label": "Sonny Anderson",
        "aliases": [
          "anderson"
        ],
        "weight": 26
      },
      {
        "label": "Bafetimbi Gomis",
        "aliases": [
          "gomis"
        ],
        "weight": 28
      },
      {
        "label": "Wisam Ben Yedder",
        "aliases": [
          "ben yedder"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "eredivisie-top-scorer",
    "prompt": "Name a player who has been Eredivisie top scorer.",
    "answers": [
      {
        "label": "Ruud van Nistelrooy",
        "aliases": [
          "van nistelrooy"
        ],
        "weight": 14
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez"
        ],
        "weight": 16
      },
      {
        "label": "Klaas-Jan Huntelaar",
        "aliases": [
          "huntelaar"
        ],
        "weight": 20
      },
      {
        "label": "Mateja Kezman",
        "aliases": [
          "kezman"
        ],
        "weight": 26
      },
      {
        "label": "Romario",
        "aliases": [
          "romário"
        ],
        "weight": 18
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9"
        ],
        "weight": 22
      },
      {
        "label": "Willy van der Kuijlen",
        "aliases": [
          "van der kuijlen"
        ],
        "weight": 32
      },
      {
        "label": "Luuk de Jong",
        "aliases": [
          "de jong"
        ],
        "weight": 24
      },
      {
        "label": "Sebastian Haller",
        "aliases": [
          "haller"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "pl-assist-king-season",
    "prompt": "Name a player who has finished a Premier League season as assist leader.",
    "answers": [
      {
        "label": "Kevin De Bruyne",
        "aliases": [
          "de bruyne",
          "kdb"
        ],
        "weight": 8
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 14
      },
      {
        "label": "Mesut Ozil",
        "aliases": [
          "ozil",
          "özil"
        ],
        "weight": 12
      },
      {
        "label": "Cesc Fabregas",
        "aliases": [
          "fabregas"
        ],
        "weight": 16
      },
      {
        "label": "Ryan Giggs",
        "aliases": [
          "giggs"
        ],
        "weight": 18
      },
      {
        "label": "Eden Hazard",
        "aliases": [
          "hazard"
        ],
        "weight": 22
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 20
      },
      {
        "label": "Bruno Fernandes",
        "aliases": [
          "bruno"
        ],
        "weight": 19
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 24
      },
      {
        "label": "Leighton Baines",
        "aliases": [
          "baines"
        ],
        "weight": 30
      }
    ]
  },
  {
    "id": "champions-league-debutant-scorer",
    "prompt": "Name a player who scored in their Champions League debut for a new club.",
    "answers": [
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 16
      },
      {
        "label": "Karim Benzema",
        "aliases": [
          "benzema"
        ],
        "weight": 20
      },
      {
        "label": "Robert Lewandowski",
        "aliases": [
          "lewandowski"
        ],
        "weight": 18
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 12
      },
      {
        "label": "Kylian Mbappe",
        "aliases": [
          "mbappe"
        ],
        "weight": 14
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 22
      }
    ]
  },
  {
    "id": "world-cup-group-exit-holder",
    "prompt": "Name a previous World Cup winner that has exited at the group stage since 2002.",
    "answers": [
      {
        "label": "France",
        "weight": 14
      },
      {
        "label": "Italy",
        "weight": 12
      },
      {
        "label": "Spain",
        "weight": 16
      },
      {
        "label": "Germany",
        "weight": 18
      },
      {
        "label": "Argentina",
        "weight": 22
      }
    ]
  },
  {
    "id": "ucl-comeback-finalist",
    "prompt": "Name a club that overturned a 3+ goal first-leg deficit in a Champions League knockout tie.",
    "answers": [
      {
        "label": "Barcelona",
        "aliases": [
          "barca"
        ],
        "weight": 12
      },
      {
        "label": "Liverpool",
        "weight": 14
      },
      {
        "label": "Roma",
        "aliases": [
          "as roma"
        ],
        "weight": 16
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs"
        ],
        "weight": 20
      },
      {
        "label": "Paris Saint-Germain",
        "aliases": [
          "psg"
        ],
        "weight": 22
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city"
        ],
        "weight": 24
      },
      {
        "label": "Monaco",
        "aliases": [
          "as monaco"
        ],
        "weight": 28
      }
    ]
  },
  {
    "id": "pl--unbeaten-season",
    "prompt": "Name a club that went a full Premier League season unbeaten.",
    "answers": [
      {
        "label": "Arsenal",
        "weight": 10
      }
    ]
  },
  {
    "id": "world-cup-host-africa",
    "prompt": "Name an African nation that has hosted the FIFA World Cup.",
    "answers": [
      {
        "label": "South Africa",
        "weight": 10
      }
    ]
  },
  {
    "id": "world-cup-host-asia",
    "prompt": "Name an Asian nation that has hosted the FIFA World Cup.",
    "answers": [
      {
        "label": "Japan",
        "weight": 12
      },
      {
        "label": "South Korea",
        "aliases": [
          "korea"
        ],
        "weight": 14
      },
      {
        "label": "Qatar",
        "weight": 10
      }
    ]
  },
  {
    "id": "pl-sunday-league-style",
    "prompt": "Name a club that has played in all four top English divisions since 1992.",
    "answers": [
      {
        "label": "Leicester City",
        "aliases": [
          "leicester"
        ],
        "weight": 16
      },
      {
        "label": "Wolverhampton Wanderers",
        "aliases": [
          "wolves"
        ],
        "weight": 18
      },
      {
        "label": "Norwich City",
        "aliases": [
          "norwich"
        ],
        "weight": 20
      },
      {
        "label": "Southampton",
        "weight": 22
      },
      {
        "label": "Burnley",
        "weight": 24
      },
      {
        "label": "Nottingham Forest",
        "aliases": [
          "forest"
        ],
        "weight": 14
      },
      {
        "label": "Swansea City",
        "aliases": [
          "swansea"
        ],
        "weight": 28
      },
      {
        "label": "Cardiff City",
        "aliases": [
          "cardiff"
        ],
        "weight": 30
      },
      {
        "label": "Portsmouth",
        "weight": 26
      }
    ]
  },
  {
    "id": "fifa-ranking-number-one",
    "prompt": "Name a nation that has been ranked number one in the FIFA men's world rankings.",
    "answers": [
      {
        "label": "Brazil",
        "weight": 8
      },
      {
        "label": "Spain",
        "weight": 12
      },
      {
        "label": "Germany",
        "weight": 14
      },
      {
        "label": "Argentina",
        "weight": 10
      },
      {
        "label": "France",
        "weight": 16
      },
      {
        "label": "Belgium",
        "weight": 18
      },
      {
        "label": "Italy",
        "weight": 20
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "ballon-dor-african",
    "prompt": "Name an African-born Ballon d'Or winner.",
    "answers": [
      {
        "label": "George Weah",
        "aliases": [
          "weah"
        ],
        "weight": 10
      }
    ]
  },
  {
    "id": "ucl-final-hattrick",
    "prompt": "Name a player who scored a hat-trick in a European Cup or Champions League final.",
    "answers": [
      {
        "label": "Ferenc Puskas",
        "aliases": [
          "puskas"
        ],
        "weight": 14
      }
    ]
  },
  {
    "id": "world-cup-final-hattrick",
    "prompt": "Name a player who scored a hat-trick in a World Cup final.",
    "answers": [
      {
        "label": "Geoff Hurst",
        "aliases": [
          "hurst"
        ],
        "weight": 10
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
          "cole"
        ],
        "weight": 16
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 14
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 18
      },
      {
        "label": "Dimitar Berbatov",
        "aliases": [
          "berbatov"
        ],
        "weight": 12
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 20
      },
      {
        "label": "Luis Suarez",
        "aliases": [
          "suarez"
        ],
        "weight": 15
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe"
        ],
        "weight": 22
      },
      {
        "label": "Ole Gunnar Solskjaer",
        "aliases": [
          "solskjaer"
        ],
        "weight": 26
      },
      {
        "label": "Erling Haaland",
        "aliases": [
          "haaland"
        ],
        "weight": 10
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 17
      }
    ]
  },
  {
    "id": "fa-cup-replay-era",
    "prompt": "Name a club that has won the FA Cup at the Millennium Stadium (Cardiff).",
    "answers": [
      {
        "label": "Arsenal",
        "weight": 12
      },
      {
        "label": "Liverpool",
        "weight": 14
      },
      {
        "label": "Chelsea",
        "weight": 16
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 18
      },
      {
        "label": "Portsmouth",
        "weight": 22
      },
      {
        "label": "Wigan Athletic",
        "aliases": [
          "wigan"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "champions-league-group-only",
    "prompt": "Name a club that has reached a Champions League final without winning their group that season.",
    "answers": [
      {
        "label": "Chelsea",
        "weight": 14
      },
      {
        "label": "Liverpool",
        "weight": 16
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs"
        ],
        "weight": 18
      },
      {
        "label": "Atletico Madrid",
        "aliases": [
          "atletico"
        ],
        "weight": 22
      },
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "wc-golden-glove",
    "prompt": "Name a player who has won the World Cup Golden Glove.",
    "answers": [
      {
        "label": "Oliver Kahn",
        "aliases": [
          "kahn"
        ],
        "weight": 14
      },
      {
        "label": "Gianluigi Buffon",
        "aliases": [
          "buffon"
        ],
        "weight": 16
      },
      {
        "label": "Iker Casillas",
        "aliases": [
          "casillas"
        ],
        "weight": 12
      },
      {
        "label": "Manuel Neuer",
        "aliases": [
          "neuer"
        ],
        "weight": 10
      },
      {
        "label": "Thibaut Courtois",
        "aliases": [
          "courtois"
        ],
        "weight": 18
      },
      {
        "label": "Emiliano Martinez",
        "aliases": [
          "martinez",
          "dibu"
        ],
        "weight": 15
      },
      {
        "label": "Fabien Barthez",
        "aliases": [
          "barthez"
        ],
        "weight": 22
      },
      {
        "label": "Claudio Taffarel",
        "aliases": [
          "taffarel"
        ],
        "weight": 26
      }
    ]
  },
  {
    "id": "euro-golden-boot",
    "prompt": "Name a player who has won the European Championship top scorer award.",
    "answers": [
      {
        "label": "Michel Platini",
        "aliases": [
          "platini"
        ],
        "weight": 12
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 18
      },
      {
        "label": "Patrick Kluivert",
        "aliases": [
          "kluivert"
        ],
        "weight": 22
      },
      {
        "label": "Cristiano Ronaldo",
        "aliases": [
          "ronaldo",
          "cr7"
        ],
        "weight": 10
      },
      {
        "label": "Antoine Griezmann",
        "aliases": [
          "griezmann"
        ],
        "weight": 14
      },
      {
        "label": "Patrik Schick",
        "aliases": [
          "schick"
        ],
        "weight": 20
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 16
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "ucl-final-english-club-2000s",
    "prompt": "Name an English club that reached a Champions League final in the 2000s.",
    "answers": [
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 12
      },
      {
        "label": "Liverpool",
        "weight": 10
      },
      {
        "label": "Arsenal",
        "weight": 16
      },
      {
        "label": "Chelsea",
        "weight": 14
      }
    ]
  },
  {
    "id": "serie-a-foreign-top-scorer",
    "prompt": "Name a non-Italian player who has been Serie A Capocannoniere.",
    "answers": [
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko"
        ],
        "weight": 14
      },
      {
        "label": "Zlatan Ibrahimovic",
        "aliases": [
          "zlatan",
          "ibrahimovic"
        ],
        "weight": 12
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain"
        ],
        "weight": 16
      },
      {
        "label": "Mauro Icardi",
        "aliases": [
          "icardi"
        ],
        "weight": 20
      },
      {
        "label": "Romelu Lukaku",
        "aliases": [
          "lukaku"
        ],
        "weight": 18
      },
      {
        "label": "Edin Dzeko",
        "aliases": [
          "dzeko"
        ],
        "weight": 22
      },
      {
        "label": "Carlos Tevez",
        "aliases": [
          "tevez"
        ],
        "weight": 24
      },
      {
        "label": "Gabriel Batistuta",
        "aliases": [
          "batistuta"
        ],
        "weight": 15
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9"
        ],
        "weight": 19
      },
      {
        "label": "Hernan Crespo",
        "aliases": [
          "crespo"
        ],
        "weight": 21
      }
    ]
  },
  {
    "id": "la-liga-foreign-manager-title",
    "prompt": "Name a non-Spanish manager who has won La Liga.",
    "answers": [
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep"
        ],
        "weight": 12
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti"
        ],
        "weight": 14
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho"
        ],
        "weight": 16
      },
      {
        "label": "Diego Simeone",
        "aliases": [
          "simeone"
        ],
        "weight": 18
      },
      {
        "label": "Louis van Gaal",
        "aliases": [
          "van gaal"
        ],
        "weight": 22
      },
      {
        "label": "Fabio Capello",
        "aliases": [
          "capello"
        ],
        "weight": 20
      },
      {
        "label": "Helenio Herrera",
        "aliases": [
          "herrera"
        ],
        "weight": 28
      },
      {
        "label": "Leo Beenhakker",
        "aliases": [
          "beenhakker"
        ],
        "weight": 30
      },
      {
        "label": "John Toshack",
        "aliases": [
          "toshack"
        ],
        "weight": 32
      },
      {
        "label": "Radomir Antic",
        "aliases": [
          "antic"
        ],
        "weight": 34
      }
    ]
  },
  {
    "id": "bundesliga-non-bayern-title-2000s",
    "prompt": "Name a club other than Bayern Munich that won the Bundesliga in the 2000s or 2010s.",
    "answers": [
      {
        "label": "Borussia Dortmund",
        "aliases": [
          "dortmund",
          "bvb"
        ],
        "weight": 10
      },
      {
        "label": "Werder Bremen",
        "aliases": [
          "bremen"
        ],
        "weight": 16
      },
      {
        "label": "VfB Stuttgart",
        "aliases": [
          "stuttgart"
        ],
        "weight": 18
      },
      {
        "label": "Wolfsburg",
        "aliases": [
          "vfl wolfsburg"
        ],
        "weight": 20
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
          "wenger"
        ],
        "weight": 10
      },
      {
        "label": "Sir Alex Ferguson",
        "aliases": [
          "ferguson",
          "saf"
        ],
        "weight": 12
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho"
        ],
        "weight": 16
      },
      {
        "label": "Pep Guardiola",
        "aliases": [
          "guardiola",
          "pep"
        ],
        "weight": 14
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti"
        ],
        "weight": 18
      },
      {
        "label": "Roberto Di Matteo",
        "aliases": [
          "di matteo"
        ],
        "weight": 22
      },
      {
        "label": "Harry Redknapp",
        "aliases": [
          "redknapp"
        ],
        "weight": 24
      },
      {
        "label": "Kenny Dalglish",
        "aliases": [
          "dalglish"
        ],
        "weight": 20
      },
      {
        "label": "Rafael Benitez",
        "aliases": [
          "benitez"
        ],
        "weight": 26
      },
      {
        "label": "Antonio Conte",
        "aliases": [
          "conte"
        ],
        "weight": 19
      },
      {
        "label": "Unai Emery",
        "aliases": [
          "emery"
        ],
        "weight": 21
      },
      {
        "label": "Mikel Arteta",
        "aliases": [
          "arteta"
        ],
        "weight": 17
      }
    ]
  },
  {
    "id": "world-cup-third-place",
    "prompt": "Name a nation that has finished third at a FIFA World Cup.",
    "answers": [
      {
        "label": "France",
        "weight": 12
      },
      {
        "label": "Germany",
        "aliases": [
          "west germany"
        ],
        "weight": 10
      },
      {
        "label": "Croatia",
        "weight": 14
      },
      {
        "label": "Netherlands",
        "aliases": [
          "holland"
        ],
        "weight": 16
      },
      {
        "label": "Italy",
        "weight": 18
      },
      {
        "label": "Sweden",
        "weight": 20
      },
      {
        "label": "Poland",
        "weight": 24
      },
      {
        "label": "Portugal",
        "weight": 22
      },
      {
        "label": "Turkey",
        "weight": 26
      },
      {
        "label": "Belgium",
        "weight": 28
      },
      {
        "label": "Austria",
        "weight": 30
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
          "palace"
        ],
        "weight": 16
      },
      {
        "label": "Watford",
        "weight": 18
      },
      {
        "label": "Fulham",
        "weight": 14
      },
      {
        "label": "Aston Villa",
        "aliases": [
          "villa"
        ],
        "weight": 20
      },
      {
        "label": "Newcastle United",
        "aliases": [
          "newcastle"
        ],
        "weight": 24
      },
      {
        "label": "West Ham United",
        "aliases": [
          "west ham"
        ],
        "weight": 22
      },
      {
        "label": "Burnley",
        "weight": 26
      },
      {
        "label": "Luton Town",
        "aliases": [
          "luton"
        ],
        "weight": 19
      },
      {
        "label": "Sheffield United",
        "aliases": [
          "blades"
        ],
        "weight": 28
      },
      {
        "label": "Swansea City",
        "aliases": [
          "swansea"
        ],
        "weight": 23
      },
      {
        "label": "Norwich City",
        "aliases": [
          "norwich"
        ],
        "weight": 25
      },
      {
        "label": "Hull City",
        "aliases": [
          "hull"
        ],
        "weight": 30
      },
      {
        "label": "Blackpool",
        "weight": 32
      }
    ]
  },
  {
    "id": "scottish-cup-winner",
    "prompt": "Name a club that has won the Scottish Cup.",
    "answers": [
      {
        "label": "Celtic",
        "weight": 8
      },
      {
        "label": "Rangers",
        "weight": 10
      },
      {
        "label": "Hearts",
        "aliases": [
          "heart of midlothian"
        ],
        "weight": 16
      },
      {
        "label": "Aberdeen",
        "weight": 14
      },
      {
        "label": "Hibernian",
        "aliases": [
          "hibs"
        ],
        "weight": 18
      },
      {
        "label": "St Mirren",
        "aliases": [
          "saint mirren"
        ],
        "weight": 24
      },
      {
        "label": "Kilmarnock",
        "weight": 26
      },
      {
        "label": "Dundee United",
        "aliases": [
          "dundee utd"
        ],
        "weight": 22
      },
      {
        "label": "Motherwell",
        "weight": 28
      }
    ]
  },
  {
    "id": "ucl-winning-brazilian",
    "prompt": "Name a Brazilian player who has won the Champions League.",
    "answers": [
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario"
        ],
        "weight": 16
      },
      {
        "label": "Ronaldinho",
        "weight": 18
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká"
        ],
        "weight": 12
      },
      {
        "label": "Rivaldo",
        "weight": 22
      },
      {
        "label": "Cafu",
        "weight": 20
      },
      {
        "label": "Roberto Carlos",
        "weight": 19
      },
      {
        "label": "Dida",
        "weight": 26
      },
      {
        "label": "Thiago Silva",
        "aliases": [
          "thiago silva"
        ],
        "weight": 24
      },
      {
        "label": "Marcelo",
        "weight": 15
      },
      {
        "label": "Casemiro",
        "weight": 14
      },
      {
        "label": "Vinicius Junior",
        "aliases": [
          "vinicius",
          "vini jr"
        ],
        "weight": 13
      },
      {
        "label": "Rodrygo",
        "weight": 17
      },
      {
        "label": "Alisson",
        "aliases": [
          "alisson becker"
        ],
        "weight": 21
      }
    ]
  },
  {
    "id": "ucl-winning-argentine",
    "prompt": "Name an Argentine player who has won the Champions League.",
    "answers": [
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 10
      },
      {
        "label": "Hernan Crespo",
        "aliases": [
          "crespo"
        ],
        "weight": 20
      },
      {
        "label": "Esteban Cambiasso",
        "aliases": [
          "cambiasso"
        ],
        "weight": 24
      },
      {
        "label": "Javier Zanetti",
        "aliases": [
          "zanetti"
        ],
        "weight": 22
      },
      {
        "label": "Diego Milito",
        "aliases": [
          "milito"
        ],
        "weight": 18
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria"
        ],
        "weight": 14
      },
      {
        "label": "Gonzalo Higuain",
        "aliases": [
          "higuain"
        ],
        "weight": 26
      },
      {
        "label": "Juan Sebastian Veron",
        "aliases": [
          "veron"
        ],
        "weight": 28
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 16
      },
      {
        "label": "Julian Alvarez",
        "aliases": [
          "alvarez"
        ],
        "weight": 15
      }
    ]
  },
  {
    "id": "pl-50-goals-club",
    "prompt": "Name a player who scored 50 or more Premier League goals for a single club.",
    "answers": [
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 10
      },
      {
        "label": "Alan Shearer",
        "aliases": [
          "shearer"
        ],
        "weight": 12
      },
      {
        "label": "Wayne Rooney",
        "aliases": [
          "rooney"
        ],
        "weight": 14
      },
      {
        "label": "Harry Kane",
        "aliases": [
          "kane"
        ],
        "weight": 11
      },
      {
        "label": "Mohamed Salah",
        "aliases": [
          "salah"
        ],
        "weight": 13
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 15
      },
      {
        "label": "Frank Lampard",
        "aliases": [
          "lampard"
        ],
        "weight": 18
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba"
        ],
        "weight": 20
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler"
        ],
        "weight": 22
      },
      {
        "label": "Jamie Vardy",
        "aliases": [
          "vardy"
        ],
        "weight": 19
      },
      {
        "label": "Raheem Sterling",
        "aliases": [
          "sterling"
        ],
        "weight": 24
      },
      {
        "label": "Son Heung-min",
        "aliases": [
          "son"
        ],
        "weight": 23
      }
    ]
  },
  {
    "id": "wc-final-extra-time-winner",
    "prompt": "Name a player who scored a World Cup final winning goal in extra time.",
    "answers": [
      {
        "label": "Andres Iniesta",
        "aliases": [
          "iniesta"
        ],
        "weight": 10
      },
      {
        "label": "Geoff Hurst",
        "aliases": [
          "hurst"
        ],
        "weight": 14
      },
      {
        "label": "Mario Gotze",
        "aliases": [
          "gotze"
        ],
        "weight": 12
      },
      {
        "label": "Angel Di Maria",
        "aliases": [
          "di maria"
        ],
        "weight": 16
      }
    ]
  },
  {
    "id": "world-cup-africa-quarter",
    "prompt": "Name an African nation that has reached a World Cup quarter-final.",
    "answers": [
      {
        "label": "Cameroon",
        "weight": 16
      },
      {
        "label": "Senegal",
        "weight": 14
      },
      {
        "label": "Ghana",
        "weight": 12
      },
      {
        "label": "Morocco",
        "weight": 10
      }
    ]
  },
  {
    "id": "asian-world-cup-round16",
    "prompt": "Name an Asian nation that has reached a World Cup round of 16 since 2002.",
    "answers": [
      {
        "label": "South Korea",
        "aliases": [
          "korea"
        ],
        "weight": 12
      },
      {
        "label": "Japan",
        "weight": 14
      },
      {
        "label": "Australia",
        "weight": 18
      },
      {
        "label": "Saudi Arabia",
        "weight": 22
      }
    ]
  },
  {
    "id": "world-cup-host-south-america",
    "prompt": "Name a South American nation that has hosted the FIFA World Cup.",
    "answers": [
      {
        "label": "Uruguay",
        "weight": 14
      },
      {
        "label": "Brazil",
        "weight": 10
      },
      {
        "label": "Chile",
        "weight": 18
      },
      {
        "label": "Argentina",
        "weight": 12
      }
    ]
  },
  {
    "id": "europa-league-winning-manager",
    "prompt": "Name a manager who has won the Europa League or UEFA Cup.",
    "answers": [
      {
        "label": "Unai Emery",
        "aliases": [
          "emery"
        ],
        "weight": 10
      },
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho"
        ],
        "weight": 12
      },
      {
        "label": "Rafael Benitez",
        "aliases": [
          "benitez"
        ],
        "weight": 16
      },
      {
        "label": "Diego Simeone",
        "aliases": [
          "simeone"
        ],
        "weight": 18
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti"
        ],
        "weight": 20
      },
      {
        "label": "Louis van Gaal",
        "aliases": [
          "van gaal"
        ],
        "weight": 22
      },
      {
        "label": "Juande Ramos",
        "aliases": [
          "ramos"
        ],
        "weight": 24
      }
    ]
  },
  {
    "id": "fa-community-shield",
    "prompt": "Name a club that has won the FA Community Shield since 2000.",
    "answers": [
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 12
      },
      {
        "label": "Arsenal",
        "weight": 14
      },
      {
        "label": "Chelsea",
        "weight": 16
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city"
        ],
        "weight": 10
      },
      {
        "label": "Liverpool",
        "weight": 15
      },
      {
        "label": "Leicester City",
        "aliases": [
          "leicester"
        ],
        "weight": 22
      }
    ]
  },
  {
    "id": "ucl-semi-english-4",
    "prompt": "Name a club involved when all four Champions League semi-finalists were English.",
    "answers": [
      {
        "label": "Manchester United",
        "aliases": [
          "man united"
        ],
        "weight": 12
      },
      {
        "label": "Chelsea",
        "weight": 14
      },
      {
        "label": "Liverpool",
        "weight": 10
      },
      {
        "label": "Arsenal",
        "weight": 18
      },
      {
        "label": "Tottenham Hotspur",
        "aliases": [
          "spurs"
        ],
        "weight": 16
      },
      {
        "label": "Manchester City",
        "aliases": [
          "man city"
        ],
        "weight": 15
      }
    ]
  },
  {
    "id": "world-cup-hosts-co",
    "prompt": "Name a nation that has co-hosted a FIFA World Cup.",
    "answers": [
      {
        "label": "Japan",
        "weight": 12
      },
      {
        "label": "South Korea",
        "aliases": [
          "korea"
        ],
        "weight": 14
      },
      {
        "label": "United States",
        "aliases": [
          "usa"
        ],
        "weight": 16
      },
      {
        "label": "Mexico",
        "weight": 18
      },
      {
        "label": "Canada",
        "weight": 20
      }
    ]
  },
  {
    "id": "pl-relegation-immediate",
    "prompt": "Name a club that was relegated from the Premier League in the season after winning promotion.",
    "answers": [
      {
        "label": "Burnley",
        "weight": 20
      },
      {
        "label": "Norwich City",
        "aliases": [
          "norwich"
        ],
        "weight": 14
      },
      {
        "label": "Watford",
        "weight": 16
      },
      {
        "label": "Fulham",
        "weight": 18
      },
      {
        "label": "Sheffield United",
        "aliases": [
          "blades"
        ],
        "weight": 22
      },
      {
        "label": "West Bromwich Albion",
        "aliases": [
          "west brom"
        ],
        "weight": 24
      },
      {
        "label": "Cardiff City",
        "aliases": [
          "cardiff"
        ],
        "weight": 26
      },
      {
        "label": "Huddersfield Town",
        "aliases": [
          "huddersfield"
        ],
        "weight": 28
      },
      {
        "label": "Reading",
        "weight": 30
      },
      {
        "label": "Queens Park Rangers",
        "aliases": [
          "qpr"
        ],
        "weight": 25
      }
    ]
  },
  {
    "id": "premier-league-hattrick-fastest",
    "prompt": "Name a player credited with one of the fastest Premier League hat-tricks.",
    "answers": [
      {
        "label": "Sadio Mane",
        "aliases": [
          "mane"
        ],
        "weight": 12
      },
      {
        "label": "Robbie Fowler",
        "aliases": [
          "fowler"
        ],
        "weight": 14
      },
      {
        "label": "Jermain Defoe",
        "aliases": [
          "defoe"
        ],
        "weight": 18
      },
      {
        "label": "Sergio Aguero",
        "aliases": [
          "aguero"
        ],
        "weight": 20
      }
    ]
  },
  {
    "id": "ucl-final-penalty-winner",
    "prompt": "Name a player who scored the winning penalty in a Champions League final shootout.",
    "answers": [
      {
        "label": "Andriy Shevchenko",
        "aliases": [
          "shevchenko"
        ],
        "weight": 14
      },
      {
        "label": "Didier Drogba",
        "aliases": [
          "drogba"
        ],
        "weight": 10
      }
    ]
  },
  {
    "id": "pl-foreign-captain-title",
    "prompt": "Name a non-British player who captained a Premier League title-winning team.",
    "answers": [
      {
        "label": "Vincent Kompany",
        "aliases": [
          "kompany"
        ],
        "weight": 12
      },
      {
        "label": "Patrick Vieira",
        "aliases": [
          "vieira"
        ],
        "weight": 14
      },
      {
        "label": "Nemanja Vidic",
        "aliases": [
          "vidic"
        ],
        "weight": 16
      },
      {
        "label": "Virgil van Dijk",
        "aliases": [
          "van dijk"
        ],
        "weight": 15
      },
      {
        "label": "Cesar Azpilicueta",
        "aliases": [
          "azpilicueta"
        ],
        "weight": 22
      },
      {
        "label": "Fernandinho",
        "weight": 24
      }
    ]
  },
  {
    "id": "copa-libertadores-finalist-br",
    "prompt": "Name a Brazilian club that has reached a Copa Libertadores final.",
    "answers": [
      {
        "label": "Santos",
        "weight": 14
      },
      {
        "label": "Sao Paulo",
        "aliases": [
          "são paulo"
        ],
        "weight": 12
      },
      {
        "label": "Flamengo",
        "weight": 10
      },
      {
        "label": "Palmeiras",
        "weight": 13
      },
      {
        "label": "Gremio",
        "aliases": [
          "grêmio"
        ],
        "weight": 16
      },
      {
        "label": "Corinthians",
        "weight": 18
      },
      {
        "label": "Atletico Mineiro",
        "aliases": [
          "atletico mineiro"
        ],
        "weight": 20
      },
      {
        "label": "Cruzeiro",
        "weight": 22
      },
      {
        "label": "Vasco da Gama",
        "aliases": [
          "vasco"
        ],
        "weight": 26
      },
      {
        "label": "Internacional",
        "weight": 24
      },
      {
        "label": "Fluminense",
        "weight": 15
      }
    ]
  },
  {
    "id": "mls-mvp",
    "prompt": "Name a winner of the MLS MVP award.",
    "answers": [
      {
        "label": "Carlos Vela",
        "aliases": [
          "vela"
        ],
        "weight": 16
      },
      {
        "label": "Josef Martinez",
        "aliases": [
          "martinez"
        ],
        "weight": 18
      },
      {
        "label": "Sebastian Giovinco",
        "aliases": [
          "giovinco"
        ],
        "weight": 20
      },
      {
        "label": "David Villa",
        "aliases": [
          "villa"
        ],
        "weight": 22
      },
      {
        "label": "Landon Donovan",
        "aliases": [
          "donovan"
        ],
        "weight": 14
      },
      {
        "label": "Thierry Henry",
        "aliases": [
          "henry"
        ],
        "weight": 26
      },
      {
        "label": "Kaka",
        "aliases": [
          "kaká"
        ],
        "weight": 28
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 10
      }
    ]
  },
  {
    "id": "ballon-dor-under-23",
    "prompt": "Name a player who won the Ballon d'Or aged 23 or under.",
    "answers": [
      {
        "label": "Michael Owen",
        "aliases": [
          "owen"
        ],
        "weight": 14
      },
      {
        "label": "Ronaldo",
        "aliases": [
          "r9",
          "ronaldo nazario"
        ],
        "weight": 12
      },
      {
        "label": "Lionel Messi",
        "aliases": [
          "messi"
        ],
        "weight": 16
      },
      {
        "label": "George Best",
        "aliases": [
          "best"
        ],
        "weight": 20
      },
      {
        "label": "Marco van Basten",
        "aliases": [
          "van basten"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "world-cup-final-host-nation",
    "prompt": "Name a host nation that has reached the World Cup final.",
    "answers": [
      {
        "label": "Uruguay",
        "weight": 14
      },
      {
        "label": "Italy",
        "weight": 12
      },
      {
        "label": "Brazil",
        "weight": 10
      },
      {
        "label": "England",
        "weight": 16
      },
      {
        "label": "Argentina",
        "weight": 15
      },
      {
        "label": "France",
        "weight": 13
      },
      {
        "label": "Germany",
        "aliases": [
          "west germany"
        ],
        "weight": 11
      },
      {
        "label": "Sweden",
        "weight": 22
      }
    ]
  },
  {
    "id": "league-one-promoted",
    "prompt": "Name a club that has been promoted from League One to the Championship since 2010.",
    "answers": [
      {
        "label": "Southampton",
        "weight": 18
      },
      {
        "label": "Brighton",
        "aliases": [
          "brighton and hove albion"
        ],
        "weight": 20
      },
      {
        "label": "Bournemouth",
        "aliases": [
          "afc bournemouth"
        ],
        "weight": 16
      },
      {
        "label": "Huddersfield Town",
        "aliases": [
          "huddersfield"
        ],
        "weight": 24
      },
      {
        "label": "Sheffield United",
        "aliases": [
          "blades"
        ],
        "weight": 14
      },
      {
        "label": "Luton Town",
        "aliases": [
          "luton"
        ],
        "weight": 15
      },
      {
        "label": "Wigan Athletic",
        "aliases": [
          "wigan"
        ],
        "weight": 22
      },
      {
        "label": "Rotherham United",
        "aliases": [
          "rotherham"
        ],
        "weight": 28
      },
      {
        "label": "Barnsley",
        "weight": 26
      },
      {
        "label": "Charlton Athletic",
        "aliases": [
          "charlton"
        ],
        "weight": 30
      },
      {
        "label": "Ipswich Town",
        "aliases": [
          "ipswich"
        ],
        "weight": 12
      }
    ]
  },
  {
    "id": "pl-debut-manager-win",
    "prompt": "Name a manager who won the Premier League in their first season at that club.",
    "answers": [
      {
        "label": "Jose Mourinho",
        "aliases": [
          "mourinho"
        ],
        "weight": 12
      },
      {
        "label": "Claudio Ranieri",
        "aliases": [
          "ranieri"
        ],
        "weight": 16
      },
      {
        "label": "Manuel Pellegrini",
        "aliases": [
          "pellegrini"
        ],
        "weight": 20
      },
      {
        "label": "Carlo Ancelotti",
        "aliases": [
          "ancelotti"
        ],
        "weight": 18
      }
    ]
  },
  {
    "id": "ucl-final-own-goal",
    "prompt": "Name a player who scored an own goal in a Champions League final.",
    "answers": [
      {
        "label": "Mario Mandzukic",
        "aliases": [
          "mandzukic"
        ],
        "weight": 14
      }
    ]
  },
  {
    "id": "euro-final-extra-time",
    "prompt": "Name a player who scored in extra time of a European Championship final.",
    "answers": [
      {
        "label": "Oliver Bierhoff",
        "aliases": [
          "bierhoff"
        ],
        "weight": 12
      },
      {
        "label": "David Trezeguet",
        "aliases": [
          "trezeguet"
        ],
        "weight": 14
      },
      {
        "label": "Eder",
        "weight": 16
      }
    ]
  },
  {
    "id": "fifa-club-wc-host",
    "prompt": "Name a nation that has hosted the FIFA Club World Cup.",
    "answers": [
      {
        "label": "Japan",
        "weight": 12
      },
      {
        "label": "Morocco",
        "weight": 16
      },
      {
        "label": "UAE",
        "aliases": [
          "united arab emirates"
        ],
        "weight": 18
      },
      {
        "label": "Qatar",
        "weight": 20
      },
      {
        "label": "Saudi Arabia",
        "aliases": [
          "ksa"
        ],
        "weight": 22
      },
      {
        "label": "Brazil",
        "weight": 24
      },
      {
        "label": "United States",
        "aliases": [
          "usa"
        ],
        "weight": 14
      }
    ]
  }
];
