const SAVE_KEY = "snle-clement-metayer-v5";
const PET_NAME = "Clément Métayer";
const MAX_NEED = 20;
const CLICKS_PER_STAGE = 10;
const SLEEP_CLICKS_REQUIRED = 20;
const DECAY_MS = 5000;
const NEEDS = ["hunger", "fatigue", "happiness", "dirt", "fun"];
const LABELS = {
  hunger: "Faim",
  fatigue: "Fatigue",
  happiness: "Bonheur",
  dirt: "Saleté",
  fun: "Amusement"
};


const RHYME_SETS = [
  {
    son: "-AL / -ALE",
    mots: ["royal", "brutal", "capital", "glacial", "terminal", "amiral", "naval", "animal"],
    exemple: "J'ai le moral en cale, le silence est abyssal"
  },
  {
    son: "-OUR",
    mots: ["toujours", "amour", "contour", "retour", "velours", "secours", "jour", "détour"],
    exemple: "J'attends toujours le retour, mais personne vient à mon secours"
  },
  {
    son: "-ON / -ONS",
    mots: ["raison", "horizon", "maison", "frisson", "saison", "pression", "prison", "perdition"],
    exemple: "J'ai perdu la raison, ma chambre est devenue ma prison"
  },
  {
    son: "-AIRE",
    mots: ["solitaire", "colère", "lumière", "galère", "poussière", "cimetière", "sous-marin nucléaire"],
    exemple: "Je suis seul sous la mer, sans personne à qui plaire"
  },
  {
    son: "-UIT / -UITE",
    mots: ["nuit", "bruit", "fuite", "conduite", "poursuite", "enfoui", "ennui"],
    exemple: "Trois mois que je fais nuit, trois mois que je fuis le bruit"
  },
  {
    son: "-ÈRE / -ÈRES",
    mots: ["misère", "galère", "arrière", "colère", "enfer", "mère", "amer"],
    exemple: "Je souris à ma mère, mais j'ai le cœur en hiver"
  },
  {
    son: "-ANCE / -ENCE",
    mots: ["absence", "silence", "souffrance", "errance", "déchéance", "existence", "impuissance"],
    exemple: "Mon existence est une absence, ma présence une souffrance"
  },
  {
    son: "-EUR",
    mots: ["douleur", "rancœur", "malheur", "peur", "leurre", "pleurs", "erreur"],
    exemple: "Ils appellent ça une erreur, moi j'appelle ça la peur"
  },
  {
    son: "-OMBRE / -OMBRES",
    mots: ["ombre", "décombres", "sombre", "nombre", "encombre", "pénombre"],
    exemple: "Je compte les secondes dans la pénombre, seul avec mes décombres"
  },
  {
    son: "-OCHE / -OCHE",
    mots: ["proche", "reproche", "accroche", "décroche", "cloche", "moche"],
    exemple: "Même les gens proches me reprochent de ne pas décrocher"
  },

  // HARCELEMENT AU TRAVAIL
  {
    son: "-ANCE / -ENCE (BUREAU)",
    mots: ["management", "acharnement", "encadrement", "épuisement", "isolement", "harcèlement"],
    exemple: "Ils appellent ça management, moi j'appelle ça acharnement"
  },
  {
    son: "-SSION",
    mots: ["pression", "dépression", "oppression", "répression", "transgression", "dévalorisation"],
    exemple: "Réunion de pression, compte rendu de dépression"
  },
  {
    son: "-AGE",
    mots: ["collage", "cadrage", "sabotage", "virage", "dérapage", "pointage", "broyage"],
    exemple: "Ils appellent ça du cadrage, moi je vois du sabotage"
  },
  {
    son: "-ABLE",
    mots: ["jetable", "corvéable", "remplaçable", "coupable", "méprisable", "invivable"],
    exemple: "Dans leur organigramme je suis remplaçable, dans leurs histoires toujours coupable"
  },
  {
    son: "-EUR (HIÉRARCHIE)",
    mots: ["supérieur", "collaborateur", "formateur", "harceleur", "évaluateur", "démissionnaire"],
    exemple: "Mon supérieur veut des résultats, pas un collaborateur"
  },
  {
    son: "-TION",
    mots: ["humiliation", "intimidation", "isolation", "soumission", "démission", "évaluation"],
    exemple: "Chaque évaluation ressemble à une nouvelle humiliation"
  },

  // SOUS-MARIN / MARINE NATIONALE
  {
    son: "-OC",
    mots: ["choc", "bloc", "dock", "choc hydrostatique"],
    exemple: "Enfermé dans mon bloc, je rêve encore du dock"
  },
  {
    son: "-ON",
    mots: ["plongeon", "plafond", "pression", "immersion", "décompression", "profondeur"],
    exemple: "Immersion sous pression, même mes rêves sont en décompression"
  },
  {
    son: "-ILLE",
    mots: ["quille", "coquille", "bille", "veille", "flottille", "torpille"],
    exemple: "Je veille sous la quille, invisible dans la flottille"
  },
  {
    son: "-EUR",
    mots: ["sonar", "détecteur", "propulseur", "compresseur", "régulateur", "plongeur"],
    exemple: "Le sonar cherche une présence, moi je cherche un peu de chaleur"
  },
  {
    son: "-AS",
    mots: ["ballast", "mât", "quart", "état-major", "poste de combat"],
    exemple: "Je règle les ballasts, mais pas les dégâts que je me fais"
  },
  {
    son: "-AGE",
    mots: ["sillage", "balisage", "amarrage", "appareillage", "radoubage"],
    exemple: "Pas de sillage à la surface, juste mon âme en appareillage"
  },
  {
    son: "-ÈRE",
    mots: ["périscope", "atmosphère", "profondeurs", "chambre", "coursive"],
    exemple: "Pas de ciel au périscope, juste l'acier et l'atmosphère"
  },
  {
    son: "-ON",
    mots: ["réacteur", "réaction", "radioprotection", "navigation", "propulsion"],
    exemple: "Je connais la propulsion, mais pas la direction de ma vie"
  },

  // PHYSIQUE ATOMIQUE / THÈSE DE CLÉMENT MÉTAYER
  {
    son: "-OME",
    mots: ["atome", "axiome", "diplôme", "fantôme, symptôme"],
    exemple: "Je voulais refroidir les atomes, maintenant je vis comme un fantôme"
  },
  {
    son: "-IQUE",
    mots: ["quantique", "atomique", "scientifique", "chaotique", "cryogénique", "magnétique"],
    exemple: "Mon avenir était quantique, mon présent est cryogénique"
  },
  {
    son: "-ENCE / -ANCE (PHYSIQUE)",
    mots: ["interférence", "cohérence", "résonance", "décohérence", "diffraction", "fréquence"],
    exemple: "Je cherche la cohérence, même dans ma propre interférence"
  },
  {
    son: "-ÉE",
    mots: ["laser", "condensé", "intriqué", "superposé", "quantifié", "refroidi"],
    exemple: "J'aurais voulu voir la matière condensée, pas ma carrière refroidie"
  },
  {
    son: "-GRAVITÉ",
    mots: ["apesanteur", "gravité", "lévité", "orbité", "instabilité"],
    exemple: "Je voulais fuir la gravité, maintenant je coule sans gravité"
  },
  {
    son: "-ATION",
    mots: ["interférométrie", "accélération", "isolation", "oscillation", "simulation", "manipulation"],
    exemple: "Interférométrie atomique, mais ma vie reste une mauvaise manipulation"
  },
  {
    son: "-ON",
    mots: ["condensation", "évaporation", "excitation", "transition", "vibration", "superposition"],
    exemple: "Condensation de Bose-Einstein, mes espoirs s'évaporent au matin"
  },
  {
    son: "-AIR",
    mots: ["microgravité", "orbitaire", "interstellaire", "solitaire", "lumière"],
    exemple: "Des atomes froids en microgravité, un chercheur chaud de solitude sur Terre"
  },
  {
    son: "-ÈRE",
    mots: ["chambre à vide", "laser", "fibre", "interféromètre", "piège dipolaire"],
    exemple: "Dans la chambre à vide, j'avais trouvé ma lumière"
  },
  {
    son: "-ON",
    mots: ["MOT", "MOT", "horloge atomique", "transition hyperfine", "refroidissement Doppler"],
    exemple: "Je voulais mesurer le temps avec une horloge atomique, maintenant chaque quart est interminable"
  },

  // POMPIERS : ADMIRATION / HEROISME
  {
    son: "-EU",
    mots: ["feu", "bleu", "courageux", "valeureux", "cheveux", "aveu"],
    exemple: "Eux courent vers le feu, moi je cours vers les aveux"
  },
  {
    son: "-IER",
    mots: ["pompier", "premier", "dernier", "foyer", "brancardier", "équipier"],
    exemple: "Le pompier sort le premier, même quand tout le monde veut fuir derrière"
  },
  {
    son: "-ANCE",
    mots: ["ambulance", "urgence", "résistance", "assistance", "vaillance", "confiance"],
    exemple: "Gyrophares dans la nuit, symbole de résistance"
  },
  {
    son: "-ON",
    mots: ["intervention", "protection", "prévention", "extinction", "évacuation", "mission"],
    exemple: "Ils entrent en intervention, moi je cherche encore une vocation"
  },
  {
    son: "-AR",
    mots: ["camion", "brouillard", "départ", "regard", "retard", "rempart"],
    exemple: "Le camion part dans le brouillard, eux n'ont jamais peur du départ"
  },
  {
    son: "-EUR",
    mots: ["sapeur", "secourir", "sauveur", "cœur", "chaleur", "honneur"],
    exemple: "J'aurais voulu être sapeur, porter le monde avec honneur"
  },
  {
    son: "-AGE",
    mots: ["sauvetage", "courage", "engagement", "déblayage", "départ en intervention"],
    exemple: "Ils font du sauvetage, moi je cherche encore le courage"
  },
  {
    son: "-UIT",
    mots: ["sirène", "nuit", "bruit", "incendie", "sortie"],
    exemple: "La sirène fend la nuit, je les admire depuis mon réduit"
  },

  // EMO / EXISTENTIEL / AUTO-DERISION
  {
    son: "-OIR",
    mots: ["espoir", "miroir", "couloir", "déboire", "mémoire", "désespoir"],
    exemple: "Je croise mon reflet dans le couloir, j'ai oublié mon propre espoir"
  },
  {
    son: "-AGE",
    mots: ["naufrage", "courage", "visage", "orage", "carnage", "héritage"],
    exemple: "J'ai le cœur en naufrage et personne sur le rivage"
  },
  {
    son: "-ÈVE",
    mots: ["rêve", "trêve", "grève", "achève", "s'élève"],
    exemple: "Je fais la grève de mes rêves, même le sommeil ne m'achève"
  },
  {
    son: "-AN",
    mots: ["néant", "océan", "absent", "présent", "courant", "silencieux"],
    exemple: "Je suis présent dans l'océan, mais absent depuis longtemps"
  },
  {
    son: "-É",
    mots: ["raté", "oublié", "sacrifié", "diplômé", "épuisé", "abandonné"],
    exemple: "Diplômé, embarqué, oublié, puis doucement sacrifié"
  },
  {
    son: "-ETTE",
    mots: ["casquette", "disquette", "silhouette", "cigarette", "défaite"],
    exemple: "J'ai perdu ma silhouette, ma carrière et ma casquette"
  },
  {
    son: "-IN",
    mots: ["matin", "chagrin", "marin", "destin", "lointain", "lendemain"],
    exemple: "Je suis marin sans lendemain, avec le cœur dans le chagrin"
  }
];


const RECEIVED_LETTERS = [
  {
    from: "Maman (message SNLE)",
    text: "Coucou mon cœur. TVB ici. Hugo a eu son permis, on est tellement fiers ! Il a encore pris du muscle apparemment. Sa femme est adorable. J'espère que toi aussi tu vas bien. Tu manges correctement ?"
  },
  {
    from: "Maman (message SNLE)",
    text: "MON GRAND - ICI TVB - J AI REFAIT DES PATES AU GRATIN - LE CHAUFFAGE MARCHE ENFIN - PRENDS SOIN DE TOI - J'AI RETROUVE UNE CHAUSETTE UNIQUE DANS TA CHAMBRE JE ME DEMANDE SI TU AS UN PIED FROID - JE T AIME - MAMAN"
  },
  {
    from: "Issam (message SNLE)",
    text: "t pas claustrophobe ? perso j'arrive déjà pas à rester 2h dans ma salle de bain pas que je prenne des douches en ce moment lol"
  },
  {
    from: "Maman (message SNLE)",
    text: "CLEMENT REPONDS MOI QUAND TU PEUX STP. Je sais que tu es occupé mais Je m'inquiète. Tu es sûr que tes collègues sont gentils avec toi ?"
  },
  {
    from: "Issam (message SNLE)",
    text: "salut frérot moi tjr au chômage j'ai dormi jusqu'à 14h et j'ai fini le paquet de chips devant la télé. Tu vois des poissons bizarres ?"
  },
  {
    from: "Maman (message SNLE)",
    text: "J'ai vu aux infos qu'il y avait des problèmes dans les sous-marins.  C'est plus drôle je n'aime pas ça."
  },
  {
    from: "Issam (message SNLE)",
    text: "au fait c'est quoi exactement ton sous marin ? genre vous êtes sous l'eau H24 ? vous avez le droit de sortir prendre l'air ou c'est comme le confinement ?"
  },
  {
    from: "Maman (message SNLE)",
    text: "Hugo passe dimanche avec sa femme. Ils pensent acheter une maison. Ça me fait plaisir de les voir construire quelque chose. Enfin toi aussi tu construis quelque chose j'imagine... même si je ne comprends pas très bien ce que tu fais exactement."
  },
  {
    from: "Maman (message SNLE)",
    text: "COUCOU CLEMENT - ICI TVB - LA VOISINE A DEMANDE DE TES NOUVELLES - TOUT VA BIEN A LA MAISON - REVIENS EN FORME - GROS BISOUS - MAMAN"
  },
  {
    from: "Issam (message SNLE)",
    text: "j'ai regardé un documentaire sur les sous marins hier. apparemment vous mangez des trucs lyophilisés."
  },
  {
    from: "Maman (message SNLE)",
    text: "Je ne dors pas quand je sais que tu es là-dessous."
  },
  {
    from: "Issam (message SNLE)",
    text: "frérot hier entretient d'embauche j'ai déjà reçu le refus automatique je relance TFT"
  },
  {
    from: "Maman (message SNLE)",
    text: "J'espère que tu ne te laisses pas marcher sur les pieds par les autres militaires. Tu as toujours été trop gentil. Il faut savoir te défendre. Mais ne te dispute pas non plus, tu sais que les problèmes viennent parfois de la façon dont on réagit. Je dis ça pour ton bien."
  },
  {
    from: "Issam (message SNLE)",
    text: "question sérieuse : si le sous marin coule vous remontez comment ? y a une échelle ?"
  },
  {
    from: "Maman (message SNLE)",
    text: "Hugo m'a aidée à déplacer l'armoire ce matin. Sa femme dit qu'il fait beaucoup de sport. Tu devrais reprendre un peu aussi quand tu rentreras, ça te ferait du bien. Tu es tout maigre sur les dernières photos."
  },
  {
    from: "Maman (message SNLE)",
    text: "JE T AIME MON CLEMENT. Tu sais que tu peux rentrer si tu ne te sens pas bien là-bas. "
  },
  {
    from: "Issam (message SNLE)",
    text: "j'ai une question mais réponds honnêtement : tu peux te branler dans le sous marin ? parce que sinon c'est vraiment une arnaque comme métier"
  },
  {
    from: "Maman (message SNLE)",
    text: "Coucou mon cœur. J'ai pensé à toi en faisant les courses. J'ai acheté tes biscuits préférés. Ils seront là quand tu rentreras. Enfin si tu rentres à Noël...  BXS MAMAN"
  },
  {
    from: "Issam (message SNLE)",
    text: "frérot j'ai toujours pas trouvé de travail mais j'ai commencé la muscu. enfin j'ai acheté un abonnement. "
  }
];

const ACTION_IMAGES = {
  feed: "images/pomme.png",
  clean: "images/savon.png",
  play: "images/balle.png",
  hand: "images/main.png",
  heal: "images/thermometre.png",
  sleep: "images/lit.png",
  sport: "images/note.png",
  sonar: "images/micro.png",
  letter: "images/lettre.png",
  alcohol: "images/alcool.png"
};

const $ = id => document.getElementById(id);
let state = loadState();
let pendingNickname = false;
let lastDecayAt = Date.now();
let fxTimer = null;
let wiggleTimer = null;

function freshState() {
  return {
    stage: "egg",
    subNickname: null,
    stageClicks: 0,
    canEvolveToOfficer: false,
    nextLetterIndex: 0,
    currentLetter: null,
    sleeping: false,
    sleepClicks: 0,
    needs: { hunger: 20, fatigue: 20, happiness: 20, dirt: 20, fun: 20 },
    sportPoints: 0,
    illness: null,
    zeroNotified: {},
    lastMissingAt: Date.now(),
    history: []
  };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(SAVE_KEY));
    return saved && saved.needs ? saved : freshState();
  } catch {
    return freshState();
  }
}

function save() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function clampNeed(value) {
  return Math.max(0, Math.min(MAX_NEED, Math.round(value)));
}

function namedLabel() {
  return state.subNickname ? `${PET_NAME} (« ${state.subNickname} »)` : PET_NAME;
}

function getSportLevel(points) {
  if (points >= 20) return "Avancé";
  if (points >= 8) return "Intermédiaire";
  return "Éveil";
}

function log(message) {
  const time = new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  state.history.unshift(`${time} — ${message}`);
  state.history = state.history.slice(0, 40);
  renderLog();
  save();
}

function renderLog() {
  const ul = $("event-log");
  ul.innerHTML = "";
  state.history.forEach(entry => {
    const li = document.createElement("li");
    li.textContent = entry;
    ul.appendChild(li);
  });
}

function setNeed(key, delta) {
  state.needs[key] = clampNeed(state.needs[key] + delta);
}

function playActionVisual(action) {
  const petImg = $("pet-image");
  petImg.classList.remove("wiggle");
  void petImg.offsetWidth;
  petImg.classList.add("wiggle");
  clearTimeout(wiggleTimer);
  wiggleTimer = setTimeout(() => petImg.classList.remove("wiggle"), 950);

  const fxImg = $("action-fx");
  const src = ACTION_IMAGES[action];
  if (!src) return;
  fxImg.classList.remove("hidden", "throw", "scrub");
  void fxImg.offsetWidth;
  fxImg.src = src;
  fxImg.classList.add(action === "clean" ? "scrub" : "throw");
  clearTimeout(fxTimer);
  fxTimer = setTimeout(() => {
    fxImg.classList.add("hidden");
    fxImg.classList.remove("throw", "scrub");
  }, action === "clean" ? 1150 : 800);
}

function getMoodMessage() {
  if (state.stage === "egg") return "Élève maistrancier — 10 clics pour Second maître";
  if (state.illness) return `Malade : ${state.illness.name}`;
  if (state.needs.happiness === 0) return `${namedLabel()} te déteste`;
  if (state.needs.happiness === MAX_NEED) return `${namedLabel()} t'aime tellement !`;
  if (state.stage === "baby" && state.canEvolveToOfficer) return "Prêt pour Officier sous-marinier !";
  return `${namedLabel()} (27 ans) en patrouille`;
}

function render() {
  const stages = {
    egg: ["Élève maistrancier", "images/oeuf.png"],
    baby: ["Second maître", "images/boule.png"],
    adult: ["Officier sous-marinier", "images/adulte.png"]
  };
  const [gradeLabel, img] = stages[state.stage];
  $("pet-name-badge").textContent = `${namedLabel()} • ${gradeLabel}`;

  $("pet-image").src = img;
  $("pet-image").alt = namedLabel();

  NEEDS.forEach(key => {
    const value = state.needs[key];
    $(`value-${key}`).textContent = `${value}/${MAX_NEED}`;
    const bar = $(`bar-${key}`);
    bar.style.width = `${(value / MAX_NEED) * 100}%`;
    bar.classList.toggle("low", value <= 5);
  });

  $("sport-level").textContent = getSportLevel(state.sportPoints);
  $("sport-points").textContent = state.sportPoints;

  if (state.stage === "adult") {
    $("pet-status").textContent = `${namedLabel()} — Officier sous-marinier`;
  } else {
    $("pet-status").textContent = `Clics : ${Math.min(state.stageClicks, CLICKS_PER_STAGE)} / ${CLICKS_PER_STAGE}`;
  }

  $("evolve-button").classList.toggle(
    "hidden",
    !(state.stage === "baby" && state.canEvolveToOfficer && !pendingNickname)
  );
  $("nickname-box").classList.toggle("hidden", !pendingNickname);
  $("mood-bubble").textContent = getMoodMessage();

  const illnessBox = $("illness-box");
  illnessBox.classList.toggle("hidden", !state.illness);
  if (state.illness) {
    illnessBox.textContent = `${state.illness.name} — ${state.illness.description}`;
  }

  $("sleep-overlay").classList.toggle("hidden", !state.sleeping);
  $("sleep-clicks").textContent = `${state.sleepClicks} / ${SLEEP_CLICKS_REQUIRED} clics`;

  document.querySelectorAll(".action").forEach(btn => {
    const action = btn.dataset.action;
    btn.disabled =
      state.sleeping ||
      pendingNickname ||
      state.stage === "egg" ||
      (action === "heal" && !state.illness);
  });
}

function maybeRandomIllness() {
  if (state.stage === "egg" || state.illness || Math.random() > 0.002) return;
  const illnesses = [
    { name: "Covid", description: "Repos et thermomètre recommandés." },
    { name: "La goutte", description: "Crise douloureuse, utilise le thermomètre." },
    { name: "Amputation", description: "Événement rare et grave à bord." }
  ];
  state.illness = illnesses[Math.floor(Math.random() * illnesses.length)];
  log(`${namedLabel()} a attrapé : ${state.illness.name}.`);
}

function applyHandAction(mode) {
  $("hand-choice").classList.add("hidden");
  playActionVisual("hand");

  if (mode === "caress") {
    setNeed("happiness", 3);
    log(`Tu as caressé ${namedLabel()}.`);
  } else if (mode === "hit") {
    setNeed("happiness", -10);
    $("mood-bubble").textContent = "il pleure !";
    log(`Tu as frappé ${namedLabel()} : il pleure !`);
  }
  render();
}

function renderLatestLetter() {
  const inbox = $("letters-inbox");
  inbox.innerHTML = "";
  if (!state.currentLetter) {
    $("btn-delete-letter").classList.add("hidden");
    const empty = document.createElement("div");
    empty.className = "snle-letter";
    empty.textContent = "Aucune nouvelle lettre affichée.";
    inbox.appendChild(empty);
    return;
  }
  $("btn-delete-letter").classList.remove("hidden");
  const card = document.createElement("div");
  card.className = "snle-letter";
  const title = document.createElement("strong");
  title.textContent = state.currentLetter.from;
  const body = document.createElement("span");
  body.textContent = `« ${state.currentLetter.text} »`;
  card.appendChild(title);
  card.appendChild(body);
  inbox.appendChild(card);
}

function openOneLetter() {
  $("letter-choice").classList.add("hidden");
  playActionVisual("letter");
  if (state.nextLetterIndex < RECEIVED_LETTERS.length) {
    const letter = RECEIVED_LETTERS[state.nextLetterIndex];
    state.nextLetterIndex += 1;
    state.currentLetter = letter;
    log(`Nouvelle lettre (${letter.from}) : « ${letter.text} »`);
  } else {
    state.currentLetter = null;
    log("Plus de nouvelle lettre pour le moment.");
  }
  renderLatestLetter();
  $("letter-modal-title").textContent = "Dernière lettre reçue";
  $("letters-inbox").classList.remove("hidden");
  $("poem-form").classList.add("hidden");
  $("letter-modal").classList.remove("hidden");
  save();
}

function deleteCurrentLetter() {
  if (!state.currentLetter) return;
  const sender = state.currentLetter.from;
  state.currentLetter = null;
  log(`Lettre de ${sender} supprimée.`);
  renderLatestLetter();
  save();
}

function renderPoemInputs() {
  const index = Number($("rhyme-select").value) || 0;
  const rhymeSet = RHYME_SETS[index];
  $("rhyme-example").textContent = `Exemple (${rhymeSet.son}) : ${rhymeSet.exemple}`;
  const container = $("poem-lines");
  container.innerHTML = "";
  rhymeSet.mots.forEach(word => {
    const row = document.createElement("div");
    row.className = "poem-line-row";
    const input = document.createElement("input");
    input.type = "text";
    input.required = true;
    input.placeholder = "Début du vers…";
    input.dataset.rhymeWord = word;
    const tag = document.createElement("span");
    tag.className = "rhyme-tag";
    tag.textContent = word;
    row.appendChild(input);
    row.appendChild(tag);
    container.appendChild(row);
  });
}

function openPoemComposer() {
  $("letter-choice").classList.add("hidden");
  $("btn-delete-letter").classList.add("hidden");
  renderPoemInputs();
  $("letter-modal-title").textContent = "Écrire une lettre en poème";
  $("letters-inbox").classList.add("hidden");
  $("poem-form").classList.remove("hidden");
  $("letter-modal").classList.remove("hidden");
}

function submitPoem(event) {
  event.preventDefault();
  const inputs = Array.from($("poem-lines").querySelectorAll("input"));
  const lines = inputs.map(inp => `${inp.value.trim()} ${inp.dataset.rhymeWord}`.trim());
  const poemText = lines.join("\n");
  $("letter-modal").classList.add("hidden");
  playActionVisual("letter");
  setNeed("happiness", 3);
  setNeed("fun", 2);
  log(`Lettre envoyée par ${namedLabel()} :\n${poemText}`);
  render();
}


function listenSonar() {
  playActionVisual("sonar");

  // Chaque événement possède un poids de probabilité
  const outcomes = [
    {
      weight: 8,
      fun: -2,
      happiness: -2,
      text: "ALERTE ! Signature acoustique inconnue."
    },
    {
      weight: 9,
      fun: 2,
      text: "Des crevettes mangent près de la coque. Bruit de papier bulle déchiré."
    },
    {
      weight: 7,
      fun: -1,
      text: "Après analyse : c'était des accouphènes"
    },
    {
      weight: 7,
      fun: 1,
      text: "Chant de cétacé détecté. Impossible de répondre."
    },
    {
      weight: 7,
      fun: -1,
      text: "Écho sonar : rien à signaler dans le secteur."
    },
    {
      weight: 6,
      fun: 2,
      text: "Navire marchant, j'aurais besoin de nouvelles chausettes"
    },
    {
      weight: 6,
      fun: 2,
      text: "Écho sonar : vaisseau ennemi détecté au loin !"
    },
    {
      weight: 6,
      fun: -1,
      fatigue: +5,

      text: "ASMR mer : Clément s'endort"
    },

    {
      weight: 5,
      fun: 2,
      text: "Le chef de bord ronfle."
    },
    {
      weight: 5,
      fun: -1,
      text: "aujourd'hui l'océan fait des bruits de plomberie."
    },
  ];

  // Tirage pondéré
  const totalWeight = outcomes.reduce(
    (sum, outcome) => sum + outcome.weight,
    0
  );

  let roll = Math.random() * totalWeight;
  let selected = outcomes[0];

  for (const outcome of outcomes) {
    roll -= outcome.weight;

    if (roll < 0) {
      selected = outcome;
      break;
    }
  }

  // Application des effets sur les besoins
  if (selected.fun) {
    setNeed("fun", selected.fun);
  }

  if (selected.happiness) {
    setNeed("happiness", selected.happiness);
  }

  $("mood-bubble").textContent = selected.text;
  log(`${namedLabel()} — ${selected.text}`);

  render();
}


function performAction(action) {
  if (state.sleeping || pendingNickname || state.stage === "egg") return;

  if (action === "hand") {
    $("hand-choice").classList.remove("hidden");
    return;
  }

  if (action === "letter") {
    $("letter-choice").classList.remove("hidden");
    return;
  }

  if (action === "sonar") {
    listenSonar();
    return;
  }

  playActionVisual(action);

  if (action === "feed") {
    if (state.needs.hunger >= MAX_NEED) {
      $("mood-bubble").textContent = `${namedLabel()} n'a pas faim`;
      log(`${namedLabel()} n'a pas faim`);
      render();
      return;
    }
    setNeed("hunger", 5);
    setNeed("happiness", 1);
    log(`${namedLabel()} a mangé une pomme.`);
    maybeRandomIllness();
    render();
    return;
  }

  if (action === "clean") {
    setNeed("dirt", 6);
    setNeed("happiness", 1);
    log(`${namedLabel()} est tout propre.`);
    maybeRandomIllness();
    render();
    return;
  }

  if (action === "play") {
    setNeed("fun", 5);
    setNeed("happiness", 2);
    setNeed("fatigue", -1);
    setNeed("hunger", -1);
    log(`${namedLabel()} a joué à la balle.`);
    maybeRandomIllness();
    render();
    return;
  }

  if (action === "sport") {
    const prevLevel = getSportLevel(state.sportPoints);
    state.sportPoints += 4;
    const nextLevel = getSportLevel(state.sportPoints);
    setNeed("dirt", -4);
    setNeed("fatigue", -4);
    setNeed("fun", 1);
    if (nextLevel !== prevLevel) {
      log(`${namedLabel()} atteint le niveau ${nextLevel} en sport !`);
    } else {
      log(`${namedLabel()} a fait du sport (ça salit et ça fatigue).`);
    }
    maybeRandomIllness();
    render();
    return;
  }

  if (action === "alcohol") {
    if (state.stage !== "adult") {
      state.illness = {
        name: "Intoxication à l'alcool",
        description: "Il n'est pas encore Officier sous-marinier !"
      };
      log(`${namedLabel()} a bu avant d'être Officier sous-marinier et est tombé malade !`);
    } else {
      setNeed("happiness", 2);
      setNeed("fatigue", -2);
      log(`${namedLabel()} a pris un verre.`);
    }
    render();
    return;
  }

  if (action === "sleep") {
    state.sleeping = true;
    state.sleepClicks = 0;
    log(`${namedLabel()} 3h de sommeil: clique 20 fois pour le réveiller.`);
    render();
    return;
  }

  if (action === "heal") {
    if (!state.illness) return;
    const cured = state.illness.name === "Amputation" ? false : Math.random() < 0.85;
    if (cured) {
      const old = state.illness.name;
      state.illness = null;
      setNeed("happiness", 2);
      log(`${namedLabel()} est guéri de : ${old}.`);
    } else {
      log(`${namedLabel()} a encore besoin de soins.`);
    }
    render();
  }
}

function handleSleepClick() {
  if (!state.sleeping) return;
  state.sleepClicks += 1;
  if (state.sleepClicks >= SLEEP_CLICKS_REQUIRED) {
    state.sleeping = false;
    state.sleepClicks = 0;
    state.needs.fatigue = MAX_NEED;
    log(`${namedLabel()} est réveillé après 20 clics !`);
  }
  render();
}

function handlePetClick() {
  if (state.sleeping || pendingNickname) return;
  playActionVisual("hand");
  state.stageClicks += 1;

  if (state.stage === "egg") {
    if (state.stageClicks >= CLICKS_PER_STAGE) {
      state.stageClicks = CLICKS_PER_STAGE;
      pendingNickname = true;
      $("nickname-input").value = "";
      render();
      $("nickname-input").focus();
      return;
    }
    render();
    return;
  }

  if (state.stage === "baby" && state.stageClicks >= CLICKS_PER_STAGE && !state.canEvolveToOfficer) {
    state.stageClicks = CLICKS_PER_STAGE;
    state.canEvolveToOfficer = true;
    log(`10 clics de plus atteints : ${namedLabel()} peut passer Officier sous-marinier !`);
    render();
    return;
  }

  applyHandAction("caress");
}

function submitNickname(event) {
  event.preventDefault();
  const nick = $("nickname-input").value.trim();
  if (!nick) return;
  state.subNickname = nick;
  state.stage = "baby";
  state.stageClicks = 0;
  state.canEvolveToOfficer = false;
  pendingNickname = false;
  log(`${PET_NAME} devient Second maître avec le surnom de sous-marin « ${nick} » !`);
  render();
}

function evolveToOfficer() {
  if (!(state.stage === "baby" && state.canEvolveToOfficer)) return;
  state.stage = "adult";
  state.canEvolveToOfficer = false;
  state.stageClicks = 0;
  log(`${namedLabel()} est maintenant Officier sous-marinier !`);
  render();
}

function tick() {
  const now = Date.now();
  if (!state.sleeping && !pendingNickname && state.stage !== "egg") {
    const steps = Math.floor((now - lastDecayAt) / DECAY_MS);
    if (steps > 0) {
      lastDecayAt += steps * DECAY_MS;
      NEEDS.forEach(key => {
        setNeed(key, -steps);
        if (state.needs[key] === 0 && !state.zeroNotified[key]) {
          state.zeroNotified[key] = true;
          log(`La barre ${LABELS[key]} de ${namedLabel()} est tombée à 0 !`);
        } else if (state.needs[key] > 0) {
          state.zeroNotified[key] = false;
        }
      });
      maybeRandomIllness();
    }
  } else {
    lastDecayAt = now;
  }

  if (now - state.lastMissingAt >= 30 * 60 * 1000 && Math.random() < 0.05) {
    state.lastMissingAt = now;
    log(`${namedLabel()} pense à la terre ferme et aimerait de tes nouvelles !`);
  }

  render();
  save();
}

RHYME_SETS.forEach((item, idx) => {
  const opt = document.createElement("option");
  opt.value = String(idx);
  opt.textContent = `${item.son} (${item.mots.join(", ")})`;
  $("rhyme-select").appendChild(opt);
});
renderPoemInputs();

document.querySelectorAll(".action").forEach(btn => {
  btn.addEventListener("click", () => performAction(btn.dataset.action));
});
$("pet-button").addEventListener("click", handlePetClick);
$("nickname-form").addEventListener("submit", submitNickname);
$("evolve-button").addEventListener("click", evolveToOfficer);
$("sleep-overlay").addEventListener("click", handleSleepClick);
$("btn-caress").addEventListener("click", () => applyHandAction("caress"));
$("btn-hit").addEventListener("click", () => applyHandAction("hit"));
$("btn-cancel-hand").addEventListener("click", () => $("hand-choice").classList.add("hidden"));
$("btn-open-letter").addEventListener("click", openOneLetter);
$("btn-write-poem-choice").addEventListener("click", openPoemComposer);
$("btn-delete-letter").addEventListener("click", deleteCurrentLetter);
$("btn-cancel-letter").addEventListener("click", () => $("letter-choice").classList.add("hidden"));
$("btn-close-letter").addEventListener("click", () => $("letter-modal").classList.add("hidden"));
$("rhyme-select").addEventListener("change", renderPoemInputs);
$("poem-form").addEventListener("submit", submitPoem);

renderLog();
render();
setInterval(tick, 1000);