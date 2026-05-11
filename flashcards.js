const CARDS = [
  {
    "word": "wedding",
    "translation": "casamento",
    "phonetic": "/weding/"
  },
  {
    "word": "couple",
    "translation": "casal",
    "phonetic": "/capel/"
  },
  {
    "word": "bride",
    "translation": "noiva",
    "phonetic": "/braid/"
  },
  {
    "word": "groom",
    "translation": "noivo",
    "phonetic": "/grum/"
  },
  {
    "word": "photographer",
    "translation": "fotografo",
    "phonetic": "/fotografer/"
  },
  {
    "word": "grateful",
    "translation": "grato / agradecido",
    "phonetic": "/greitful/"
  },
  {
    "word": "amazed",
    "translation": "impressionado",
    "phonetic": "/ameizd/"
  },
  {
    "word": "proud",
    "translation": "orgulhoso",
    "phonetic": "/praud/"
  },
  {
    "word": "schedule",
    "translation": "agenda / agendar",
    "phonetic": "/skejul/"
  },
  {
    "word": "honored",
    "translation": "honrado",
    "phonetic": "/onerd/"
  },
  {
    "word": "will",
    "translation": "auxiliar de futuro — certeza/promessa",
    "phonetic": "/wil/"
  },
  {
    "word": "going to",
    "translation": "plano / intencao futura",
    "phonetic": "/going tu/"
  },
  {
    "word": "would",
    "translation": "...ria — sugestao educada",
    "phonetic": "/wud/"
  },
  {
    "word": "could",
    "translation": "poderia — possibilidade educada",
    "phonetic": "/kud/"
  },
  {
    "word": "deposit",
    "translation": "deposito / sinal",
    "phonetic": "/dipozit/"
  },
  {
    "word": "require",
    "translation": "exigir / requerer",
    "phonetic": "/rikuair/"
  },
  {
    "word": "coverage",
    "translation": "cobertura",
    "phonetic": "/caveredj/"
  },
  {
    "word": "schedule",
    "translation": "agenda / agendar",
    "phonetic": "/skejul/"
  },
  {
    "word": "confirm",
    "translation": "confirmar",
    "phonetic": "/konferm/"
  },
  {
    "word": "somewhere",
    "translation": "algum lugar",
    "phonetic": "/samwher/"
  },
  {
    "word": "else",
    "translation": "outro / adicional",
    "phonetic": "/els/"
  },
  {
    "word": "mine",
    "translation": "meu / minha — pronome",
    "phonetic": "/main/"
  },
  {
    "word": "yours",
    "translation": "seu / sua — pronome",
    "phonetic": "/iorz/"
  },
  {
    "word": "hers",
    "translation": "dela — pronome",
    "phonetic": "/herz/"
  },
  {
    "word": "his",
    "translation": "dele — pronome/adjetivo",
    "phonetic": "/hiz/"
  },
  {
    "word": "ours",
    "translation": "nosso/nossa — pronome",
    "phonetic": "/aurz/"
  },
  {
    "word": "theirs",
    "translation": "deles/delas — pronome",
    "phonetic": "/dherz/"
  },
  {
    "word": "wrap",
    "translation": "envolver / abracar",
    "phonetic": "/rap/"
  },
  {
    "word": "hold",
    "translation": "segurar",
    "phonetic": "/hold/"
  },
  {
    "word": "rest",
    "translation": "apoiar / descansar",
    "phonetic": "/rest/"
  },
  {
    "word": "chin",
    "translation": "queixo",
    "phonetic": "/tchin/"
  },
  {
    "word": "shoulder",
    "translation": "ombro",
    "phonetic": "/shoulder/"
  },
  {
    "word": "forehead",
    "translation": "testa",
    "phonetic": "/forhed/"
  },
  {
    "word": "cheek",
    "translation": "bochecha",
    "phonetic": "/tchik/"
  },
  {
    "word": "do / does",
    "translation": "auxiliar de acao — perguntas/negativas",
    "phonetic": "/du / daz/"
  },
  {
    "word": "have / has",
    "translation": "ter — I have / He has",
    "phonetic": "/hav / haz/"
  },
  {
    "word": "since",
    "translation": "desde — momento especifico",
    "phonetic": "/sins/"
  },
  {
    "word": "for",
    "translation": "ha — periodo de tempo",
    "phonetic": "/for/"
  },
  {
    "word": "yet",
    "translation": "ainda — negativas/perguntas",
    "phonetic": "/iet/"
  },
  {
    "word": "already",
    "translation": "ja — afirmativas",
    "phonetic": "/olredi/"
  },
  {
    "word": "how many",
    "translation": "quantos/quantas — contaveis",
    "phonetic": "/hau meni/"
  },
  {
    "word": "how much",
    "translation": "quanto/quanta — incontaveis",
    "phonetic": "/hau match/"
  },
  {
    "word": "how often",
    "translation": "com que frequencia",
    "phonetic": "/hau ofen/"
  },
  {
    "word": "as long as",
    "translation": "desde que / contanto que",
    "phonetic": "/az long az/"
  },
  {
    "word": "overwhelmed",
    "translation": "sobrecarregado / tomado",
    "phonetic": "/overwhelmd/"
  },
  {
    "word": "available",
    "translation": "disponivel",
    "phonetic": "/aveilebl/"
  }
];

const PROGRESS_KEY = "yv_paulo_flashcard_progress";
let progress = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
let deck = [];
let history = [];
let currentIndex = 0;

function getScore(card) {
  const p = progress[card.word] || { easy:0, medium:0, hard:0 };
  return (p.hard * 4) + (p.medium * 2) - (p.easy * 2);
}

function buildDeck() {
  deck = [];
  CARDS.forEach(card => {
    const p = progress[card.word] || { easy:0, medium:0, hard:0 };
    let repeats = 2;
    if (p.hard > p.easy) repeats = 5;
    else if (p.medium > p.easy) repeats = 3;
    else if (p.easy >= 3 && p.hard === 0) repeats = 1;
    for (let i = 0; i < repeats; i++) deck.push(card);
  });
  deck.sort((a,b) => getScore(b) - getScore(a) || Math.random() - .5);
  currentIndex = 0;
  renderCard();
}

function currentCard() { return deck[currentIndex] || CARDS[0]; }

function renderCard() {
  const card = currentCard();
  document.getElementById("cardWord").textContent = card.word;
  document.getElementById("cardTranslation").textContent = card.translation;
  document.getElementById("cardPhonetic").textContent = card.phonetic || "";
  document.getElementById("flashcard").classList.remove("flipped","slide-left","slide-right");
  updateStats();
}

function updateStats() {
  const known = Object.values(progress).filter(p => (p.easy || 0) >= 3 && (p.hard || 0) === 0).length;
  const hard = Object.values(progress).filter(p => (p.hard || 0) > (p.easy || 0)).length;
  document.getElementById("cardsLeft").textContent = deck.length;
  document.getElementById("knownCount").textContent = known;
  document.getElementById("hardCount").textContent = hard;
}

function flipCard() { document.getElementById("flashcard").classList.toggle("flipped"); }

function speakCurrent(event) {
  if (event) event.stopPropagation();
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(currentCard().word);
  u.lang = "en-US";
  u.rate = .82;
  window.speechSynthesis.speak(u);
}

function rateCard(level) {
  const card = currentCard();
  progress[card.word] = progress[card.word] || { easy:0, medium:0, hard:0 };
  progress[card.word][level]++;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  nextCard();
}

function nextCard() {
  const el = document.getElementById("flashcard");
  history.push(currentIndex);
  el.classList.add("slide-left");
  setTimeout(() => {
    currentIndex = (currentIndex + 1) % deck.length;
    if (currentIndex === 0) buildDeck();
    else renderCard();
  }, 220);
}

function previousCard() {
  const el = document.getElementById("flashcard");
  el.classList.add("slide-right");
  setTimeout(() => {
    currentIndex = history.pop() ?? Math.max(0, currentIndex - 1);
    renderCard();
  }, 220);
}

function resetProgress() {
  if (!confirm("Reset flashcard progress?")) return;
  progress = {};
  localStorage.removeItem(PROGRESS_KEY);
  buildDeck();
}

let touchStartX = 0;
document.getElementById("flashcard").addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; });
document.getElementById("flashcard").addEventListener("touchend", e => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 70) diff < 0 ? nextCard() : previousCard();
});

buildDeck();
