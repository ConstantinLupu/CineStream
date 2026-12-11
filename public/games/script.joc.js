// ============================================================
// TRAINER ȘI CURSANȚI (ordonați alfabetic, de la stânga la dreapta)
// ============================================================
const trainerName = 'Cristian Barbu';

const cursanti = [
  { nume: 'Andrei C', gen: 'M' },
  { nume: 'Chivu Cosmin', gen: 'M' },
  { nume: 'Constantin Lupu', gen: 'M' },
  { nume: 'Delia Zidaru', gen: 'F' },
  { nume: 'Florin Burlacu', gen: 'M' },
  { nume: 'Florin-Adrian Albu', gen: 'M' },
  { nume: 'Iosif Adelin', gen: 'M' },
  { nume: 'Madalin Danut', gen: 'M' },
  { nume: 'Nicoleta Ilie', gen: 'F' },
  { nume: 'Simona Popa', gen: 'F' },
  { nume: 'Stefan Bulgariu', gen: 'M' },
  { nume: 'Voicu Mihai', gen: 'M' },
];
// ============================================================

const questions = [
  {
    type: 'rating',
    category: 'Evaluare Trainer',
    question: 'Ce notă primește trainerul ' + trainerName + '? (de la 1 la 5)',
    correctNote: 5,
    happyReply:
      'Nota 5 cu felicitări! Un profesor excepțional care a ajutat de fiecare dată întreaga clasă!',
    sadReplies: {
      1:
        'Nota 1?! Exclus! ' +
        trainerName +
        ' a fost un profesor excepțional, mereu alături de noi la fiecare pas — merită mult mai mult!',
      2: 'Doar 2? Nici vorbă! A explicat cu răbdare fiecare concept și a ajutat de fiecare dată întreaga clasă .',
      3: 'Nota 3 ? E mult prea puțin pentru un trainer care ne-a ghidat de la primele linii de cod până la proiectul final. ',
      4: 'Aproape! A fost un mentor extraordinar și a răspuns mereu tuturor întrebărilor noastre .',
    },
  },
  {
    type: 'rating',
    category: 'Evaluare Colegi',
    question: 'Ce notă primesc colegii? (de la 1 la 5)',
    correctNote: 5,
    happyReply:
      'Nota 5 pentru toți colegii! O grupă unită, implicată și plină de energie!',
    sadReplies: {
      1: 'Nota 1?! După câte <div>-uri am centrat împreună? Mai încearcă!',
      2: 'Doar 2? Fără colegii ăștia, încă mai căutam punctul și virgula lipsă!',
      3: 'Nota 3 e mult prea puțin! Cine a supraviețuit la React și TypeScript merită nota maximă!',
      4: 'Aproape! Mai lipsește un singur git push până la nota 5!',
    },
  },
  {
    type: 'multiple',
    category: 'HTML',
    question:
      'Ce tag HTML5 este folosit pentru a defini conținutul principal unic al unei pagini?',
    options: ['<section>', '<main>', '<header>'],
    correctIndex: 1,
  },
  {
    type: 'multiple',
    category: 'CSS',
    question:
      'Ce proprietate CSS aliniază elementele pe axa principală într-un container Flexbox?',
    options: ['align-items', 'justify-content', 'flex-wrap'],
    correctIndex: 1,
  },
  {
    type: 'multiple',
    category: 'Bootstrap',
    question: 'Pe câte coloane este bazat sistemul de grid din Bootstrap?',
    options: ['8 coloane', '10 coloane', '12 coloane'],
    correctIndex: 2,
  },
  {
    type: 'multiple',
    category: 'Array-uri',
    question:
      'Ce metodă de array creează un array nou cu elementele care trec o condiție?',
    options: ['.filter()', '.forEach()', '.push()'],
    correctIndex: 0,
  },
  {
    type: 'multiple',
    category: 'JavaScript',
    question:
      'Cum declarăm o variabilă în JavaScript a cărei referință nu poate fi reatribuită?',
    options: ['var', 'let', 'const'],
    correctIndex: 2,
  },
  {
    type: 'multiple',
    category: 'TypeScript',
    question:
      'Ce avantaj principal aduce TypeScript față de JavaScript clasic?',
    options: [
      'Rulează fără browser',
      'Tipizare statică a datelor',
      'Înlocuiește complet HTML',
    ],
    correctIndex: 1,
  },
  {
    type: 'multiple',
    category: 'React',
    question:
      'Ce Hook din React este folosit pentru a gestiona starea locală a unei componente?',
    options: ['useEffect', 'useState', 'useRef'],
    correctIndex: 1,
  },
  {
    type: 'bonus',
    category: 'Întrebare Bonus',
    question:
      'Care este primul reflex al unui cursant de Web Development când codul nu merge din prima?',
    options: [
      "Apasă Ctrl + S de 5 ori și scrie console.log('aici')",
      'Își mai face o cafea și se uită fix la ecran',
      'Dă vina pe cache-ul browserului',
    ],
    replies: [
      "100% adevărat! Nimic nu bate un console.log('aici') pus la locul potrivit!",
      'Corect! Cafeaua rezolvă jumătate din erorile de sintaxă!',
      'Exact! Un Hard Refresh (Ctrl + Shift + R) face minuni de fiecare dată!',
    ],
  },
];

let currentQuestionIndex = 0;
let completedCount = 0;
let questionSolved = false;
let presentCount = 0;

const stepBadge = document.getElementById('stepBadge');
const scoreBadge = document.getElementById('scoreBadge');
const categoryTag = document.getElementById('categoryTag');
const questionText = document.getElementById('questionText');
const answersContainer = document.getElementById('answersContainer');
const feedbackMessage = document.getElementById('feedbackMessage');
const nextBtn = document.getElementById('nextBtn');
const quizSection = document.getElementById('quizSection');
const finalSection = document.getElementById('finalSection');
const trainerSlot = document.getElementById('trainerSlot');
const studentsGrid = document.getElementById('studentsGrid');
const attendanceCounter = document.getElementById('attendanceCounter');
const attendanceStatus = document.getElementById('attendanceStatus');
const restartBtn = document.getElementById('restartBtn');

const characterWrapper = document.getElementById('characterWrapper');
const moodText = document.getElementById('moodText');
const mouth = document.getElementById('mouth');
const leftBrow = document.getElementById('leftBrow');
const rightBrow = document.getElementById('rightBrow');
const leftArm = document.getElementById('leftArm');
const rightArm = document.getElementById('rightArm');
const leftCheek = document.getElementById('leftCheek');
const rightCheek = document.getElementById('rightCheek');

// Siluetă masculină în costum
function createMaleAvatarSVG(size) {
  return (
    '<svg viewBox="0 0 120 120" width="' +
    size +
    '" height="' +
    size +
    '" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="120" height="120" rx="14" fill="#f1f5f9"/>' +
    '<rect x="49" y="68" width="22" height="18" fill="#94a3b8"/>' +
    '<polygon points="44,82 76,82 68,118 52,118" fill="#ffffff"/>' +
    '<polygon points="46,80 60,92 50,98" fill="#e2e8f0"/>' +
    '<polygon points="74,80 60,92 70,98" fill="#e2e8f0"/>' +
    '<polygon points="56,88 64,88 62,94 58,94" fill="#2c3e50"/>' +
    '<polygon points="58,94 62,94 66,118 54,118" fill="#2c3e50"/>' +
    '<path d="M12 120 C12 92, 34 82, 46 80 L55 118 L12 118 Z" fill="#2c3e50"/>' +
    '<path d="M108 120 C108 92, 86 82, 74 80 L65 118 L108 118 Z" fill="#2c3e50"/>' +
    '<ellipse cx="36" cy="48" rx="5" ry="8" fill="#b0b8c1"/>' +
    '<ellipse cx="84" cy="48" rx="5" ry="8" fill="#b0b8c1"/>' +
    '<path d="M37 44 C37 18, 83 18, 83 44 C83 64, 71 74, 60 74 C49 74, 37 64, 37 44 Z" fill="#b8c0c8"/>' +
    '<path d="M37 42 C37 16, 83 16, 83 42 C80 32, 74 26, 60 26 C46 26, 40 32, 37 42 Z" fill="#2c3e50"/>' +
    '</svg>'
  );
}

// Siluetă feminină business
function createFemaleAvatarSVG(size) {
  return (
    '<svg viewBox="0 0 120 120" width="' +
    size +
    '" height="' +
    size +
    '" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="120" height="120" rx="14" fill="#fdf2f8"/>' +
    '<path d="M30 46 C28 16, 92 16, 90 46 L94 84 C84 88, 36 88, 26 84 Z" fill="#334155"/>' +
    '<rect x="50" y="66" width="20" height="18" fill="#94a3b8"/>' +
    '<path d="M44 82 Q60 98 76 82 L72 118 L48 118 Z" fill="#ffffff"/>' +
    '<path d="M51 83 Q60 91 69 83" stroke="#94a3b8" stroke-width="1.8" fill="none"/>' +
    '<path d="M14 120 C14 92, 35 82, 46 80 L54 118 L14 118 Z" fill="#334155"/>' +
    '<path d="M106 120 C106 92, 85 82, 74 80 L66 118 L106 118 Z" fill="#334155"/>' +
    '<path d="M39 45 C39 20, 81 20, 81 45 C81 63, 70 73, 60 73 C50 73, 39 63, 39 45 Z" fill="#cbd5e1"/>' +
    '<path d="M38 46 C38 18, 82 18, 82 46 C77 31, 68 27, 60 28 C48 29, 41 35, 38 46 Z" fill="#334155"/>' +
    '</svg>'
  );
}

function setCharacterMood(mood, text) {
  characterWrapper.className = 'character-box my-3 ' + mood;
  moodText.textContent = text;

  if (mood === 'happy') {
    mouth.setAttribute('d', 'M82 123 Q100 144 118 123 Z');
    mouth.setAttribute('fill', '#ffffff');
    leftBrow.setAttribute('d', 'M70 81 Q80 75 90 81');
    rightBrow.setAttribute('d', 'M110 81 Q120 75 130 81');
    leftArm.setAttribute('d', 'M60 174 Q28 145 26 118');
    rightArm.setAttribute('d', 'M140 174 Q172 145 174 118');
    leftCheek.setAttribute('opacity', '0.75');
    rightCheek.setAttribute('opacity', '0.75');
  } else if (mood === 'sad') {
    mouth.setAttribute('d', 'M84 134 Q100 119 116 134');
    mouth.setAttribute('fill', 'none');
    leftBrow.setAttribute('d', 'M70 83 Q80 90 90 88');
    rightBrow.setAttribute('d', 'M110 88 Q120 90 130 83');
    leftArm.setAttribute('d', 'M60 174 Q44 194 44 208');
    rightArm.setAttribute('d', 'M140 174 Q156 194 156 208');
    leftCheek.setAttribute('opacity', '0.15');
    rightCheek.setAttribute('opacity', '0.15');
  } else {
    mouth.setAttribute('d', 'M86 127 Q100 135 114 127');
    mouth.setAttribute('fill', 'none');
    leftBrow.setAttribute('d', 'M70 86 Q80 82 90 86');
    rightBrow.setAttribute('d', 'M110 86 Q120 82 130 86');
    leftArm.setAttribute('d', 'M60 174 Q34 186 30 202');
    rightArm.setAttribute('d', 'M140 174 Q166 186 170 202');
    leftCheek.setAttribute('opacity', '0.35');
    rightCheek.setAttribute('opacity', '0.35');
  }
}

function loadQuestion() {
  questionSolved = false;
  nextBtn.classList.add('d-none');
  feedbackMessage.textContent = '';
  answersContainer.innerHTML = '';

  const current = questions[currentQuestionIndex];
  stepBadge.textContent =
    'Întrebarea ' + (currentQuestionIndex + 1) + ' / ' + questions.length;
  categoryTag.textContent = current.category;
  questionText.textContent = current.question;

  setCharacterMood('neutral', 'Alege răspunsul tău!');

  if (current.type === 'rating') {
    const row = document.createElement('div');
    row.className = 'd-flex justify-content-center gap-2 gap-md-3 flex-wrap';

    for (let nota = 1; nota <= 5; nota++) {
      const btn = document.createElement('button');
      btn.className = 'btn btn-outline-primary rating-btn';
      btn.textContent = nota;
      btn.addEventListener('click', function () {
        handleRatingAnswer(nota, btn, row);
      });
      row.appendChild(btn);
    }
    answersContainer.appendChild(row);
  } else if (current.type === 'bonus') {
    current.options.forEach(function (optionText, index) {
      const btn = document.createElement('button');
      btn.className = 'btn option-btn';
      btn.textContent = String.fromCharCode(65 + index) + '. ' + optionText;
      btn.addEventListener('click', function () {
        handleBonusAnswer(index, btn);
      });
      answersContainer.appendChild(btn);
    });
  } else {
    current.options.forEach(function (optionText, index) {
      const btn = document.createElement('button');
      btn.className = 'btn option-btn';
      btn.textContent = String.fromCharCode(65 + index) + '. ' + optionText;
      btn.addEventListener('click', function () {
        handleMultipleAnswer(index, btn);
      });
      answersContainer.appendChild(btn);
    });
  }
}

function handleRatingAnswer(selectedNote, clickedBtn, row) {
  if (questionSolved) return;

  const current = questions[currentQuestionIndex];

  if (selectedNote === current.correctNote) {
    questionSolved = true;
    const allBtns = row.querySelectorAll('button');
    allBtns.forEach(function (b) {
      b.disabled = true;
    });

    clickedBtn.classList.remove('btn-outline-primary');
    clickedBtn.classList.add('btn-success');
    completedCount++;
    scoreBadge.textContent =
      'Corecte: ' + completedCount + ' / ' + questions.length;
    feedbackMessage.textContent = current.happyReply;
    feedbackMessage.style.color = '#16a34a';
    setCharacterMood('happy', 'Yeees! Super alegere!');
    nextBtn.classList.remove('d-none');
  } else {
    clickedBtn.disabled = true;
    clickedBtn.classList.remove('btn-outline-primary');
    clickedBtn.classList.add('btn-danger');
    feedbackMessage.textContent = current.sadReplies[selectedNote];
    feedbackMessage.style.color = '#dc2626';
    setCharacterMood('sad', 'Merită mult mai mult! Mai încearcă!');
  }
}

function handleMultipleAnswer(selectedIndex, clickedBtn) {
  if (questionSolved) return;

  const current = questions[currentQuestionIndex];

  if (selectedIndex === current.correctIndex) {
    questionSolved = true;
    const allBtns = answersContainer.querySelectorAll('button');
    allBtns.forEach(function (b) {
      b.disabled = true;
    });

    clickedBtn.classList.add('correct');
    completedCount++;
    scoreBadge.textContent =
      'Corecte: ' + completedCount + ' / ' + questions.length;
    feedbackMessage.textContent = 'Corect! Excelent răspuns!';
    feedbackMessage.style.color = '#16a34a';
    setCharacterMood('happy', 'Bravo! Răspuns corect!');
    nextBtn.classList.remove('d-none');
  } else {
    clickedBtn.disabled = true;
    clickedBtn.classList.add('wrong');
    feedbackMessage.textContent = 'Nu e aceasta! Mai încearcă o altă variantă!';
    feedbackMessage.style.color = '#dc2626';
    setCharacterMood('sad', 'Ups! Mai încearcă!');
  }
}

function handleBonusAnswer(selectedIndex, clickedBtn) {
  const current = questions[currentQuestionIndex];

  if (!questionSolved) {
    questionSolved = true;
    completedCount++;
    scoreBadge.textContent =
      'Corecte: ' + completedCount + ' / ' + questions.length;
    nextBtn.textContent = 'Ultimul Clopoțel \u2192';
    nextBtn.classList.remove('d-none');
  }

  clickedBtn.classList.add('correct');
  feedbackMessage.textContent = current.replies[selectedIndex];
  feedbackMessage.style.color = '#16a34a';
  setCharacterMood('happy', 'Haha! Toți am făcut asta!');
}

nextBtn.addEventListener('click', function () {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showFinalScreen();
  }
});

// Gestionare prezență interactivă pe fiecare card (trainer + cursanți)
function togglePresence(card, pill, personName, isTrainer, gen) {
  const totalPeople = cursanti.length + 1;
  const isNowPresent = !card.classList.contains('present');

  if (isNowPresent) {
    card.classList.add('present');
    presentCount++;
    const label = gen === 'F' ? '\u2713 Prezentă' : '\u2713 Prezent';
    pill.textContent = label;

    if (isTrainer) {
      attendanceStatus.textContent =
        'Trainer ' + personName + ' — Prezent! Mulțumim pentru tot!';
      setCharacterMood('happy', 'Trainer ' + personName + ' este prezent!');
    } else {
      const statusWord = gen === 'F' ? 'Prezentă!' : 'Prezent!';
      attendanceStatus.textContent = personName + ' — ' + statusWord;
      setCharacterMood('happy', personName + ' — ' + statusWord);
    }
  } else {
    card.classList.remove('present');
    presentCount--;
    pill.textContent = 'Strigă prezența';
    attendanceStatus.textContent = '';
  }

  attendanceCounter.textContent =
    'Prezenți: ' + presentCount + ' / ' + totalPeople;

  if (presentCount === totalPeople) {
    attendanceStatus.textContent =
      'Catalog complet! Toți cei ' +
      totalPeople +
      ' membri ai Promoției Web Development 2026 sunt prezenți!';
    setCharacterMood('happy', 'Catalog complet! Felicitări tuturor!');
  }
}

function renderGraduationBoard() {
  const totalPeople = cursanti.length + 1;
  presentCount = 0;
  attendanceCounter.textContent = 'Prezenți: 0 / ' + totalPeople;
  attendanceStatus.textContent =
    'Apasă pe cardul trainerului și al fiecărui coleg pentru prezență!';

  // 1. Cardul Trainerului (sus)
  trainerSlot.innerHTML = '';
  const trainerCard = document.createElement('div');
  trainerCard.className = 'avatar-card trainer-card text-center';
  trainerCard.innerHTML =
    '<span class="badge bg-primary mb-2">Trainer</span>' +
    '<div class="mb-2">' +
    createMaleAvatarSVG(74) +
    '</div>' +
    '<div class="fw-bold text-dark">' +
    trainerName +
    '</div>' +
    '<span class="presence-pill">Strigă prezența</span>';

  const trainerPill = trainerCard.querySelector('.presence-pill');
  trainerCard.addEventListener('click', function () {
    togglePresence(trainerCard, trainerPill, trainerName, true, 'M');
  });
  trainerSlot.appendChild(trainerCard);

  // 2. Cardurile Cursanților (de la stânga la dreapta)
  studentsGrid.innerHTML = '';
  cursanti.forEach(function (cursant, idx) {
    const avatarSVG =
      cursant.gen === 'F' ? createFemaleAvatarSVG(58) : createMaleAvatarSVG(58);
    const card = document.createElement('div');
    card.className = 'avatar-card text-center';
    card.style.animationDelay = idx * 0.1 + 's';
    card.innerHTML =
      '<div class="mb-2">' +
      avatarSVG +
      '</div>' +
      '<div class="fw-semibold text-dark small">' +
      cursant.nume +
      '</div>' +
      '<span class="presence-pill">Strigă prezența</span>';

    const pill = card.querySelector('.presence-pill');
    card.addEventListener('click', function () {
      togglePresence(card, pill, cursant.nume, false, cursant.gen);
    });
    studentsGrid.appendChild(card);
  });
}

function showFinalScreen() {
  quizSection.classList.add('d-none');
  finalSection.classList.remove('d-none');
  renderGraduationBoard();
  setCharacterMood('happy', 'Ultimul Clopoțel — Promoția 2026!');
}

restartBtn.addEventListener('click', function () {
  currentQuestionIndex = 0;
  completedCount = 0;
  presentCount = 0;
  scoreBadge.textContent = 'Corecte: 0 / ' + questions.length;
  nextBtn.textContent = 'Următoarea întrebare \u2192';
  finalSection.classList.add('d-none');
  quizSection.classList.remove('d-none');
  loadQuestion();
});

loadQuestion();
