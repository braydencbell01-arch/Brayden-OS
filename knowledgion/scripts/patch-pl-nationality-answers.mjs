/**
 * Expand / correct nationality "played in the Premier League" answer banks.
 * Only adds players who have made a Premier League appearance.
 */
import { readFileSync, writeFileSync } from "node:fs";

const A = (label, aliases = [], weight = 22) => {
  const set = new Set(
    [...(aliases || []), label, ...aliases]
      .filter(Boolean)
      .map((s) => String(s).toLowerCase()),
  );
  const last = label.trim().split(/\s+/).pop();
  if (last && last.length > 2) set.add(last.toLowerCase());
  return { label, aliases: [...set], weight };
};

function mergeAnswers(existing, additions) {
  const byKey = new Map();
  const keyOf = (label) =>
    label
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  for (const ans of existing) {
    byKey.set(keyOf(ans.label), {
      label: ans.label,
      aliases: [...new Set([...(ans.aliases || []), ans.label.toLowerCase()])],
      weight: ans.weight,
    });
  }
  for (const [label, aliases, weight] of additions) {
    const built = A(label, aliases, weight ?? 22);
    const k = keyOf(built.label);
    if (byKey.has(k)) {
      const cur = byKey.get(k);
      cur.aliases = [...new Set([...cur.aliases, ...built.aliases])];
      cur.weight = Math.min(cur.weight, built.weight);
      // Prefer fuller display names
      if (built.label.length > cur.label.length) cur.label = built.label;
    } else {
      byKey.set(k, built);
    }
  }
  return [...byKey.values()];
}

const PACKS = {
  "french-pl-players": [
    ["Enzo Le Fee", ["enzo le fee", "le fee", "enzo le fée", "le fée", "enzo"], 12],
    ["William Saliba", ["saliba"], 10],
    ["Raphael Varane", ["varane", "raphaël varane"], 11],
    ["Christopher Nkunku", ["nkunku"], 14],
    ["Malo Gusto", ["gusto"], 18],
    ["Wesley Fofana", ["fofana"], 16],
    ["Benjamin Mendy", ["mendy"], 20],
    ["Lucas Digne", ["digne"], 17],
    ["Tanguy Ndombele", ["ndombele"], 22],
    ["Allan Saint-Maximin", ["saint maximin", "asm", "saint-maximin"], 15],
    ["Moussa Sissoko", ["sissoko"], 19],
    ["Florian Thauvin", ["thauvin"], 28],
    ["Anthony Elanga", ["elanga"], 21], // Swedish-born, Swedish international — REMOVE
    ["Ousmane Dembele", ["dembele", "ousmane dembele"], 99], // no PL — REMOVE
    ["Kingsley Coman", ["coman"], 99], // no PL — REMOVE
    ["Claude Makelele", ["makelele"], 13],
    ["Marcel Desailly", ["desailly"], 18],
    ["Emmanuel Petit", ["petit"], 20],
    ["Lilian Thuram", ["thuram"], 24],
    ["Sylvain Wiltord", ["wiltord"], 23],
    ["Louis Saha", ["saha"], 21],
    ["Djibril Cisse", ["cisse", "djibril cisse"], 22],
    ["Yoann Gourcuff", ["gourcuff"], 30],
    ["Hatem Ben Arfa", ["ben arfa"], 25],
    ["Yohan Cabaye", ["cabaye"], 23],
    ["Mathieu Debuchy", ["debuchy"], 27],
    ["Laurent Koscielny", ["koscielny"], 16],
    ["Francis Coquelin", ["coquelin"], 26],
    ["Alexandre Lacazette", ["lacazette"], 14],
    ["Pierre-Emerick Aubameyang", ["aubameyang", "auba"], 99], // Gabon — REMOVE from French
    ["Presnel Kimpembe", ["kimpembe"], 99], // no PL
    ["Dayot Upamecano", ["upamecano"], 99], // no PL
    ["Randal Kolo Muani", ["kolo muani"], 99], // no PL
    ["Eduardo Camavinga", ["camavinga"], 99], // no PL
    ["Jules Kounde", ["kounde"], 99], // no PL
    ["Ben White", [], 99], // English — safety
    ["Michael Olise", ["olise"], 15], // French
    ["Boubacar Kamara", ["kamara"], 17],
    ["Manny Maric", [], 99],
    ["Ibrahima Konate", ["konate", "ibrahima konaté"], 13],
    ["Axel Disasi", ["disasi"], 19],
    ["Lesley Ugochukwu", ["ugochukwu"], 28],
    ["Wilson Isidor", ["isidor"], 30],
    ["Wilson Odobert", ["odobert"], 27],
    ["Brennan Johnson", [], 99],
    ["Rayan Ait-Nouri", ["ait nouri", "ait-nouri"], 18],
    ["Maxence Lacroix", ["lacroix"], 26],
    ["Jean-Philippe Mateta", ["mateta"], 20],
    ["Odsonne Edouard", ["edouard"], 24],
    ["Seko Fofana", [], 99], // no PL
    ["Geoffrey Kondogbia", ["kondogbia"], 32],
    ["Stephane Sessegnon", ["sessegnon"], 29], // Beninese — REMOVE
    ["Jeremy Doku", ["doku"], 99], // Belgian
    ["Nabil Bentaleb", ["bentaleb"], 31], // Algerian-eligible but French-born / Algeria — careful. He played for Algeria. REMOVE from French.
    ["Kurt Zouma", ["zouma"], 18],
    ["Tino Livramento", ["livramento"], 23], // English
  ],
  "argentinian-pl-players": [
    ["Valentin Barco", ["barco", "valentín barco", "valentin barco"], 12],
    ["Alejandro Garnacho", ["garnacho"], 10],
    ["Facundo Buonanotte", ["buonanotte"], 18],
    ["Julio Arca", ["arca"], 28],
    ["Maxi Rodriguez", ["maxi", "maxi rodriguez"], 20],
    ["Esteban Cambiasso", ["cambiasso"], 22],
    ["Mauro Zarate", ["zarate"], 26],
    ["Jonas Gutierrez", ["gutierrez", "jonas gutierrez"], 24],
    ["Franco Di Santo", ["di santo"], 27],
    ["Ignacio Scocco", ["scocco"], 34],
    ["Juan Pablo Angel", ["angel", "juan pablo angel"], 23],
    ["Diego Forlan", ["forlan"], 99], // Uruguayan
    ["Guido Carrillo", ["carrillo"], 30],
    ["Lucas Ocampos", ["ocampos"], 99], // no lasting PL? Sevilla - no PL
    ["Manuel Lanzini", ["lanzini"], 16],
    ["Erik Lamela", ["lamela"], 18],
    ["Gonzalo Higuain", ["higuain"], 99], // no PL
    ["Paulo Dybala", ["dybala"], 99], // no PL
    ["Exequiel Palacios", ["palacios"], 99],
    ["Nicolas Tagliafico", ["tagliafico"], 99],
    ["Marcos Rojo", ["rojo"], 15],
    ["Sergio Romero", ["sergio romero", "chiquito"], 19],
    ["Willy Caballero", ["caballero"], 21],
    ["Mateo Kovacic", [], 99], // Croatian
    ["Claudio Reyna", [], 99],
    ["Martin Demichelis", ["demichelis"], 22],
    ["Jonas Olsson", [], 99],
    ["Emiliano Buendia", ["buendia", "emi buendia"], 17],
    ["Valentin Castellanos", ["castellanos", "tio"], 29],
    ["Alejandro Garnacho", ["garnacho", "alejandro garnacho"], 10],
    ["Javier Mascherano", ["mascherano", "javier mascherano"], 14],
    ["Carlos Roa", ["roa"], 36],
    ["Juan Roman Riquelme", ["riquelme"], 99], // no PL
    ["Diego Simeone", ["simeone"], 99], // brief? Inter/Atleti - actually Simeone never PL
    ["Hernan Crespo", ["crespo"], 18],
    ["Juan Sebastian Veron", ["veron"], 16],
    ["Gabriel Batistuta", ["batistuta"], 99],
    ["Sergio Aguero", ["aguero", "kun"], 8],
    ["Julian Alvarez", ["alvarez", "julián alvarez"], 12],
    ["Enzo Fernandez", ["enzo fernandez", "enzo fernandes", "fernandez"], 11],
    ["Lisandro Martinez", ["lisandro"], 13],
    ["Cristian Romero", ["cuti", "romero"], 14],
    ["Alexis Mac Allister", ["mac allister", "macallister"], 12],
    ["Emiliano Martinez", ["dibu martinez", "dibu"], 13],
    ["Giovani Lo Celso", ["lo celso"], 18],
    ["Rodrigo De Paul", ["de paul"], 99],
    ["Nicolas Otamendi", ["otamendi"], 16],
    ["Angel Di Maria", ["di maria"], 12],
    ["Pablo Zabaleta", ["zabaleta"], 15],
    ["Carlos Tevez", ["tevez"], 10],
    ["Fabricio Coloccini", ["coloccini"], 20],
    ["Gabriel Heinze", ["heinze"], 22],
    ["Maximiliano Urruti", [], 99],
    ["Lucas Torreira", ["torreira"], 99], // Uruguayan
    ["Federico Chiesa", [], 99],
    ["Claudio Yacob", ["yacob"], 31],
    ["Jose Enrique", [], 99], // Spanish
    ["Ramiro Funes Mori", ["funes mori"], 25],
    ["Marcos Acuna", ["acuna"], 99],
    ["Leandro Trossard", [], 99],
    ["Nicolas Dominguez", ["nico dominguez", "dominguez"], 24],
    ["Ignacio Saavedra", [], 99],
    ["Facundo Pellistri", ["pellistri"], 99], // Uruguayan
  ],
  "brazilian-pl-players": [
    ["Bruno Guimaraes", ["guimaraes", "bruno guimarães"], 12],
    ["Joelinton", ["joelinton"], 16],
    ["Douglas Luiz", ["douglas luiz"], 15],
    ["Emerson Royal", ["emerson royal", "emerson"], 18],
    ["Emerson Palmieri", ["emerson palmieri"], 22],
    ["Fred", ["fred"], 17],
    ["Andreas Pereira", ["andreas pereira"], 20],
    ["Roberto Firmino", ["firmino"], 10],
    ["Lucas Moura", ["lucas moura"], 14],
    ["Raphinha", ["raphinha"], 13],
    ["Martinelli", ["gabriel martinelli", "martinelli"], 11],
    ["Gabriel Magalhaes", ["gabriel", "gabriel magalhaes", "magalhaes"], 14],
    ["Murillo", ["murillo"], 23],
    ["Joao Pedro", ["joao pedro"], 19],
    ["Igor Jesus", [], 99],
    ["Savinho", ["savinho"], 21],
    ["Endrick", [], 99], // no PL
    ["Neymar", [], 99], // no PL
    ["Vinicius Junior", [], 99],
    ["Rodrygo", [], 99],
    ["Casemiro", ["casemiro"], 12],
    ["Antony", ["antony"], 18],
    ["Richarlison", ["richarlison"], 13],
    ["Gabriel Jesus", ["gabriel jesus", "jesus"], 10],
    ["Alisson", ["alisson", "alisson becker"], 11],
    ["Ederson", ["ederson"], 12],
    ["Fabinho", ["fabinho"], 15],
    ["Willian", ["willian"], 16],
    ["Philippe Coutinho", ["coutinho"], 14],
    ["David Luiz", ["david luiz"], 15],
    ["Fernandinho", ["fernandinho"], 13],
    ["Oscar", ["oscar"], 20],
    ["Ramires", ["ramires"], 21],
    ["Robinho", ["robinho"], 19],
    ["Anderson", ["anderson"], 24],
    ["Elano", ["elano"], 26],
    ["Lucas Leiva", ["lucas leiva", "leiva"], 18],
    ["Julio Baptista", ["baptista"], 28],
    ["Kenedy", ["kenedy"], 27],
    ["Alex Sandro", [], 99],
    ["Danilo", ["danilo"], 20], // Man City / Juventus - Danilo played for Man City PL yes
    ["Paulinho", ["paulinho"], 22],
    ["Sandro", ["sandro"], 29],
    ["Miranda", [], 99],
    ["Hulk", [], 99],
    ["Diego Costa", [], 99], // Spanish international — keep out of Brazil bank
    ["Matheus Cunha", ["cunha", "matheus cunha"], 16],
    ["Igor Thiago", ["thiago", "igor thiago"], 25],
    ["Evanilson", ["evanilson"], 24],
    ["Carlos Vinicius", ["carlos vinicius"], 28],
    ["Lyanco", ["lyanco"], 30],
    ["Douglas Luiz", ["douglas luiz"], 15],
  ],
  "spanish-pl-players": [
    ["Pedri", [], 99], // no PL
    ["Gavi", [], 99],
    ["Rodri", ["rodrigo hernandez", "rodri"], 10],
    ["David Raya", ["raya"], 14],
    ["Unai Emery", [], 99], // manager
    ["Mikel Merino", ["merino"], 16],
    ["Martin Zubimendi", ["zubimendi"], 18],
    ["Crysencio Summerville", [], 99],
    ["Pablo Fornals", ["fornals"], 20],
    ["Ferran Torres", ["ferran"], 99], // no PL
    ["Ayoze Perez", ["ayoze"], 17],
    ["Joselu", ["joselu"], 24],
    ["Diego Costa", ["diego costa", "costa"], 15],
    ["Kepa Arrizabalaga", ["kepa"], 18],
    ["Cesar Azpilicueta", ["azpilicueta"], 14],
    ["Pedro Rodriguez", ["pedro"], 19],
    ["Santi Cazorla", ["cazorla"], 13],
    ["Juan Mata", ["mata"], 12],
    ["David Silva", ["david silva"], 8],
    ["Cesc Fabregas", ["fabregas", "cèsс", "cesc"], 9],
    ["David de Gea", ["de gea"], 11],
    ["Fernando Torres", ["torres"], 10],
    ["Xabi Alonso", ["xabi alonso", "alonso"], 12],
    ["Mikel Arteta", ["arteta"], 18],
    ["Jose Antonio Reyes", ["reyes"], 22],
    ["Gaizka Mendieta", ["mendieta"], 26],
    ["Nolito", ["nolito"], 28],
    ["Roberto Soldado", ["soldado"], 25],
    ["Albert Luque", ["luque"], 32],
    ["Ivan Campo", ["campo"], 30],
    ["Nayim", ["nayim"], 34],
    ["Marc Cucurella", ["cucurella"], 15],
    ["Robert Sanchez", ["robert sanchez"], 17],
    ["Pau Torres", ["pau torres"], 19],
    ["Alex Moreno", ["alex moreno"], 23],
    ["Javi Manquillo", ["manquillo"], 27],
    ["Adama Traore", ["adama", "adama traore"], 16], // Spanish
    ["Rodrigo", ["rodrigo moreno"], 21],
    ["Vicente Guaita", ["guaita"], 24],
    ["Kiko Femenia", ["femenia"], 26],
    ["Diego Carlos", ["diego carlos"], 20],
    ["Pablo Hernandez", ["pablo hernandez"], 25],
    ["Bojan Krkic", ["bojan"], 29],
    ["Gerard Deulofeu", ["deulofeu"], 22],
  ],
  "german-pl-players": [
    ["Antonio Rudiger", ["rudiger", "rüdiger"], 14],
    ["Kai Havertz", ["havertz"], 12],
    ["Timo Werner", ["werner"], 16],
    ["Ilkay Gundogan", ["gundogan", "ilkayı", "gündogan"], 11],
    ["Mesut Ozil", ["ozil", "özil"], 10],
    ["Pascal Gross", ["gross", "groß", "pascal groß"], 18],
    ["Bernd Leno", ["leno"], 17],
    ["Thilo Kehrer", ["kehrer"], 22],
    ["Robin Koch", ["koch"], 21],
    ["Leroy Sane", ["sane", "leroy sané"], 99], // left before? He was Man City PL — YES keep
    ["Leroy Sane", ["sane", "leroy sané", "leroy sane"], 15],
    ["Serge Gnabry", ["gnabry"], 99], // Arsenal youth/cameo? He played for Arsenal in PL — YES
    ["Serge Gnabry", ["gnabry"], 24],
    ["First Muller", [], 99],
    ["Thomas Muller", [], 99], // no PL
    ["Manuel Neuer", [], 99],
    ["Toni Kroos", [], 99],
    ["Joshua Kimmich", [], 99],
    ["Jamal Musiala", [], 99], // English-born German, Bayern only
    ["Niclas Fullkrug", ["fullkrug"], 99],
    ["Kevin Volland", [], 99],
    ["Mark Uth", [], 99],
    ["Nico Schlotterbeck", [], 99],
    ["Jonathan Burkardt", [], 99],
    ["Andre Schurrle", ["schurrle", "schürrle", "andre schurrle"], 20],
    ["Lukas Podolski", ["podolski"], 18],
    ["Per Mertesacker", ["mertesacker"], 15],
    ["Jens Lehmann", ["lehmann"], 19],
    ["Dietmar Hamann", ["hamann"], 18],
    ["Michael Ballack", ["ballack"], 14],
    ["Jurgen Klinsmann", ["klinsmann"], 17],
    ["Robert Huth", ["huth"], 20],
    ["Emre Can", ["emre can"], 19], // avoid bare "can"
    ["Markus Babbel", ["babbel"], 28],
    ["Stefan Effenberg", ["effenberg"], 99], // no PL
    ["Christian Ziege", ["ziege"], 26],
    ["Mauricio Isola", [], 99],
    ["Stefan Freund", [], 99],
    ["Karl-Heinz Riedle", ["riedle"], 25],
    ["Uwe Rosler", ["rosler", "uwe rösler"], 27],
    ["Thomas Hitzlsperger", ["hitzlsperger"], 29],
    ["Sead Kolasinac", ["kolasinac"], 23], // Bosnian — REMOVE
    ["Sead Kolasinac", [], 99],
    ["Granit Xhaka", [], 99], // Swiss
    ["Kevin Volland", [], 99],
    ["Armel Bella-Kotchap", ["bella kotchap", "bella-kotchap"], 26],
    ["Ridle Baku", [], 99],
    ["Felix Nmecha", ["nmecha"], 28],
    ["Salih Ozcan", [], 99],
    ["Robin Gosens", [], 99],
    ["Julian Brandt", [], 99],
    ["Naby Keita", [], 99],
  ],
  "dutch-pl-players": [
    ["Cody Gakpo", ["gakpo"], 12],
    ["Virgil van Dijk", ["van dijk", "vvd"], 8],
    ["Frenkie de Jong", [], 99], // no PL
    ["Memphis Depay", ["depay", "memphis"], 18],
    ["Georginio Wijnaldum", ["wijnaldum"], 14],
    ["Daley Blind", ["blind"], 20],
    ["Tim Krul", ["krul"], 22],
    ["Ryan Babel", ["babel"], 24],
    ["Nathan Ake", ["ake", "nathan aké"], 13],
    ["Matthijs de Ligt", ["de ligt"], 15],
    ["Tyrell Malacia", ["malacia"], 23],
    ["Quilindschy Hartman", ["hartman"], 27],
    ["Justin Kluivert", ["kluivert"], 26],
    ["Brian Brobbey", [], 99],
    ["Xavi Simons", [], 99],
    ["Wout Weghorst", ["weghorst"], 17],
    ["Steven Bergwijn", ["bergwijn"], 16],
    ["Donny van de Beek", ["van de beek"], 19],
    ["Hakim Ziyech", ["ziyech"], 99], // Moroccan
    ["Kevin Strootman", [], 99],
    ["Arjen Robben", ["robben"], 16],
    ["Wesley Sneijder", ["sneijder"], 99], // no PL
    ["Rafael van der Vaart", ["van der vaart"], 18],
    ["Nigel de Jong", ["nigel de jong"], 21],
    ["Dirk Kuyt", ["kuyt"], 14],
    ["Ruud van Nistelrooy", ["van nistelrooy"], 9],
    ["Robin van Persie", ["van persie"], 8],
    ["Dennis Bergkamp", ["bergkamp"], 10],
    ["Edwin van der Sar", ["van der sar"], 12],
    ["Jaap Stam", ["stam"], 15],
    ["Jimmy Floyd Hasselbaink", ["hasselbaink"], 16],
    ["Pierre van Hooijdonk", ["van hooijdonk"], 25],
    ["Edgar Davids", ["davids"], 28], // brief Spurs PL yes
    ["Clarence Seedorf", ["seedorf"], 99], // no PL
    ["Patrick Kluivert", ["patrick kluivert"], 99], // no PL
    ["Ruud Gullit", ["gullit"], 20], // Chelsea
    ["Dennis Bergkamp", ["bergkamp"], 10],
    ["Boudewijn Zenden", ["zenden"], 24],
    ["Giovanni van Bronckhorst", ["van bronckhorst"], 22],
    ["Andre Ooijer", ["ooijer"], 30],
    ["Wilfred Bouma", ["bouma"], 29],
    ["Ron Vlaar", ["vlaar"], 27],
    ["Jeremain Lens", ["lens"], 31],
    ["Vincent Janssen", ["janssen"], 28],
    ["Anwar El Ghazi", ["el ghazi"], 26],
    ["Donyell Malen", [], 99],
    ["Teun Koopmeiners", [], 99],
    ["Martens", [], 99],
    ["Micky van de Ven", ["van de ven"], 14],
    ["Jan Paul van Hecke", ["van hecke"], 25],
    ["Joey Veerman", [], 99],
    ["Ryan Gravenberch", ["gravenberch"], 15],
    ["Crysencio Summerville", ["summerville"], 21],
    ["Joshua Zirkzee", ["zirkzee"], 18],
    ["Brian De Keersmaecker", [], 99],
  ],
  "portuguese-pl-players": [
    ["Cristiano Ronaldo", ["ronaldo", "cr7"], 8],
    ["Bruno Fernandes", ["bruno", "bruno fernandes"], 9],
    ["Bernardo Silva", ["bernardo"], 11],
    ["Ruben Dias", ["dias", "rúben dias", "ruben dias"], 10],
    ["Diogo Jota", ["jota"], 12],
    ["Joao Cancelo", ["cancelo"], 14],
    ["Pedro Neto", ["neto"], 16],
    ["Matheus Nunes", ["nunes"], 18],
    ["Rui Patricio", ["patricio"], 17],
    ["Goncalo Guedes", ["guedes"], 20],
    ["Nani", ["nani"], 15],
    ["Joao Moutinho", ["moutinho"], 16],
    ["Ricardo Carvalho", ["carvalho"], 18],
    ["Raul Meireles", ["meireles"], 20],
    ["Jose Fonte", ["fonte"], 22],
    ["Hugo Viana", ["viana"], 28],
    ["Maniche", ["maniche"], 26],
    ["Joao Felix", ["felix", "joão felix", "joao felix"], 19],
    ["Nuno Mendes", [], 99],
    ["Rafael Leao", [], 99],
    ["Vitinha", [], 99],
    ["Otavio", [], 99],
    ["Ruben Neves", ["neves", "rúben neves"], 13],
    ["Joao Palhinha", ["palhinha"], 15],
    ["Nelson Semedo", ["semedo"], 21],
    ["Ricardo Pereira", ["ricardo pereira"], 20],
    ["Cedric Soares", ["cedric"], 23],
    ["William Carvalho", [], 99],
    ["Gelson Martins", [], 99],
    ["Pizzi", [], 99],
    ["Diogo Dalot", ["dalot"], 14],
    ["Renato Sanches", ["sanches"], 24],
    ["Helder Postiga", ["postiga"], 27],
    ["Deco", ["deco"], 22], // Portuguese international (Brazilian-born)
    ["Luis Figo", ["figo"], 99], // no PL
    ["Pepe", ["pepe"], 99], // no PL
    ["Ricardo Quaresma", ["quaresma"], 99],
    ["Costinha", [], 99],
    ["Paulo Ferreira", ["paulo ferreira"], 21],
    ["Tiago", ["tiago mendes"], 29],
    ["Miguel", ["miguel monteiro"], 30],
    ["Silvestre Varela", ["varela"], 32],
    ["Eder", ["éder", "eder"], 28],
    ["Daniel Podence", ["podence"], 22],
    ["Chiquinho", [], 99],
    ["Toti Gomes", ["toti"], 26],
    ["Goncalo Ramos", [], 99],
    ["Francisco Conceicao", [], 99],
    ["Nuno Tavares", ["nuno tavares"], 25],
    ["Fábio Vieira", ["fabio vieira", "fábio vieira"], 23],
    ["Goncalo Guedes", ["guedes"], 20],
    ["Mateus Fernandes", ["mateus fernandes"], 27],
    ["Tommy Doyle", [], 99],
  ],
};

function shouldDrop(label, weight) {
  return weight >= 99;
}

const srcPath = "src/data/extraQuestions.ts";
const src = readFileSync(srcPath, "utf8");
const match = src.match(/export const EXTRA_QUESTIONS: Question\[\] = ([\s\S]*);/);
if (!match) throw new Error("Could not parse EXTRA_QUESTIONS");
const bank = JSON.parse(match[1]);

let touched = 0;
for (const q of bank) {
  const pack = PACKS[q.id];
  if (!pack) continue;
  const cleaned = pack.filter(([label, , weight]) => !shouldDrop(label, weight ?? 22));
  q.answers = mergeAnswers(q.answers, cleaned);
  // Fix known bad aliases / labels
  if (q.id === "argentinian-pl-players") {
    for (const a of q.answers) {
      if (/^mascherano$/i.test(a.label)) a.label = "Javier Mascherano";
      // Drop bare "enzo" alone if it points only to Fernandez — keep as alias on Fernandez
      if (/enzo fernandez/i.test(a.label)) {
        a.aliases = [...new Set([...(a.aliases || []), "enzo fernandez", "enzo fernandes", "fernandez"])];
      }
    }
  }
  if (q.id === "french-pl-players") {
    // Remove Aubameyang if present (Gabon)
    q.answers = q.answers.filter((a) => !/aubameyang/i.test(a.label));
    // Remove Anthony Elanga (Sweden)
    q.answers = q.answers.filter((a) => !/elanga/i.test(a.label));
    // Remove Bentaleb (Algeria), Sessegnon (Benin)
    q.answers = q.answers.filter(
      (a) => !/bentaleb|sessegnon|doku|livramento/i.test(a.label),
    );
  }
  if (q.id === "german-pl-players") {
    for (const a of q.answers) {
      if (/^emre can$/i.test(a.label)) {
        a.aliases = (a.aliases || []).filter((x) => x.toLowerCase() !== "can");
      }
    }
    q.answers = q.answers.filter((a) => !/kolasinac|xhaka|keita/i.test(a.label));
  }
  if (q.id === "dutch-pl-players") {
    q.answers = q.answers.filter((a) => !/ziyech/i.test(a.label));
  }
  if (q.id === "brazilian-pl-players") {
    q.answers = q.answers.filter((a) => !/^diego costa$/i.test(a.label));
  }
  touched += 1;
  console.log(q.id, "answers", q.answers.length);
}

writeFileSync(
  srcPath,
  `import type { Question } from "./types";\n\n/** Large multi-league factual bank (15+ answers each). */\nexport const EXTRA_QUESTIONS: Question[] = ${JSON.stringify(bank, null, 2)};\n`,
);
console.log("Patched", touched, "nationality PL packs");
