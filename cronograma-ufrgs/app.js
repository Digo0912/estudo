// Lógica da Aplicação: MedUFRGS Cronos

// --- ESTADO INICIAL DA APLICAÇÃO ---
let state = {
  currentWeek: 1,
  completedTopics: {}, // Ex: {"🧬 Introdução à Bioquímica Celular": true}
  reviewedTopics: {},  // Ex: {"🧬 Introdução à Bioquímica Celular": true} (revisão de tópicos)
  bookProgress: {},    // Ex: {1: 50, 2: 120} (páginas lidas por id do livro)
  bookPages: {},       // Ex: {1: 80, 2: 180} (páginas totais customizáveis dos livros)
  bookNotes: {},       // Ex: {1: "Minhas anotações..."}
  customBlocks: [],    // Array de blocos de estudo extras adicionados pelo usuário
  flashcards: [],      // Array de {id, subject, topic, question, answer}
  flashcardReviews: {
    total: 0,
    easy: 0,
    medium: 0,
    hard: 0
  },
  currentFlashcardIndex: 0,
  simuladoHistory: []  // Histórico de simulados do vestibular UFRGS
};

// Carga de Flashcards Padrão (UFRGS Foco)
const DEFAULT_FLASHCARDS = [
  {
    id: 1,
    subject: "História",
    topic: "Farroupilha",
    question: "Qual foi a principal causa econômica da Guerra dos Farrapos (1835-1845)?",
    answer: "A alta taxação alfandegária sobre o charque gaúcho em comparação ao charque importado do Uruguai/Argentina, o que prejudicava severamente os estancieiros do Rio Grande do Sul."
  },
  {
    id: 2,
    subject: "Literatura",
    topic: "A Falência",
    question: "Em 'A Falência', qual é a causa da ruína financeira do comerciante Francisco Teodoro?",
    answer: "O investimento especulativo cego e excessivo em ações de café e a recusa teimosa em aceitar ideias de modernização e diversificação financeira propostas por outros personagens."
  },
  {
    id: 3,
    subject: "Física",
    topic: "Efeito Doppler",
    question: "Como o Efeito Doppler se manifesta na luz de estrelas que se afastam da Terra?",
    answer: "Ocorre o desvio para o vermelho (Redshift): a frequência percebida diminui e o comprimento de onda aumenta."
  },
  {
    id: 4,
    subject: "Química",
    topic: "Geometria Molecular",
    question: "Qual é a geometria molecular da H2O segundo a teoria VSEPR e por quê?",
    answer: "Geometria angular. A presença de dois pares de elétrons não-ligantes no oxigênio repele fortemente as ligações O-H, fechando o ângulo entre os hidrogênios."
  },
  {
    id: 5,
    subject: "Matemática",
    topic: "PG Infinita",
    question: "Qual é a fórmula da soma dos termos de uma Progressão Geométrica (PG) infinita convergente?",
    answer: "S = a1 / (1 - q), válida para razões -1 < q < 1."
  },
  {
    id: 6,
    subject: "Biologia",
    topic: "Angiospermas",
    question: "Qual é a vantagem evolutiva adaptativa do surgimento das Angiospermas?",
    answer: "A presença de flores (que atraem polinizadores e aumentam a taxa de fertilização) e de frutos (que protegem e dispersam as sementes pelo consumo animal)."
  }
];

// Temas oficiais e reflexivos sugeridos no modelo UFRGS para cada uma das 22 semanas de estudo
const UFRGS_REDACAO_THEMES = [
  "O papel das fronteiras invisíveis na exclusão de populações urbanas.",
  "Como a literatura nos ajuda a enfrentar momentos de crise existencial.",
  "A fúria silenciosa: manifestações de revolta individual contra as injustiças sociais.",
  "O valor de estar presente em um mundo hiperconectado e acelerado.",
  "A importância de recordar o passado para entender o desconcerto do presente.",
  "A encenação social: como representamos papéis em nossas relações cotidianas.",
  "A beleza do ordinário: a sensibilidade humana diante do que é simples e vegetal.",
  "A persistência do preconceito racial e sua marca nas relações familiares modernas.",
  "A convivência entre o tradicional e o moderno no Brasil contemporâneo.",
  "A arte como ferramenta para dar voz a vivências marginalizadas.",
  "O sentimento de desajuste social retratado nas crônicas urbanas.",
  "Como as canções expressam as dores da rejeição e o desamor social.",
  "A influência do poder econômico na corrupção das relações humanas.",
  "O direito de adiar o fim do mundo: a preservação da diversidade cultural.",
  "A linha tênue entre a sanidade e a obsessão em ambientes institucionais.",
  "A busca pela identidade nacional em uma sociedade culturalmente híbrida.",
  "A mercantilização da felicidade e seus impactos na saúde mental.",
  "O riso como arma política de denúncia social e reflexão crítica.",
  "As marcas do preconceito de classe no espaço geográfico urbano.",
  "A empatia como ponte para superar o abismo geracional.",
  "O legado de vozes silenciadas na construção da história nacional.",
  "A ética e a responsabilidade social em um cenário de transformações globais."
];

// --- SISTEMA DE AUDIO SINTÉTICO (WEB AUDIO API) ---
let audioCtx = null;
let noiseNode = null;
let filterNode = null;
let gainNode = null;
let audioInterval = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

function startAmbientSound(type) {
  initAudio();
  stopAmbientSound();

  if (type === 'none') return;

  // Criar fonte de ruído branco (buffer)
  const bufferSize = 2 * audioCtx.sampleRate;
  const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = Math.random() * 2 - 1;
  }

  noiseNode = audioCtx.createBufferSource();
  noiseNode.buffer = noiseBuffer;
  noiseNode.loop = true;

  // Filtro passa-baixo
  filterNode = audioCtx.createBiquadFilter();
  filterNode.type = 'lowpass';

  // Ganho regulável
  gainNode = audioCtx.createGain();

  if (type === 'white') {
    filterNode.frequency.value = 800;
    gainNode.gain.value = 0.15;
  } else if (type === 'rain') {
    filterNode.frequency.value = 500;
    gainNode.gain.value = 0.25;
    
    // Simular oscilações da chuva
    audioInterval = setInterval(() => {
      if (gainNode) {
        // Leve flutuação de amplitude
        gainNode.gain.setValueAtTime(0.18 + Math.random() * 0.1, audioCtx.currentTime);
        // Leve flutuação do espectro (filtros de ventania leve)
        filterNode.frequency.setValueAtTime(450 + Math.random() * 100, audioCtx.currentTime);
      }
    }, 150);
  } else if (type === 'lofi') {
    // Lofi synth-hum
    filterNode.frequency.value = 250;
    gainNode.gain.value = 0.2;
    
    // Pequeno oscilador de grave repetitivo
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(82.41, audioCtx.currentTime); // Mi grave (E2)
    
    const oscGain = audioCtx.createGain();
    oscGain.gain.value = 0.05;
    
    osc.connect(oscGain);
    oscGain.connect(audioCtx.destination);
    osc.start();
    
    noiseNode.oscRef = osc;
  }

  noiseNode.connect(filterNode);
  filterNode.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  noiseNode.start();
}

function stopAmbientSound() {
  if (audioInterval) {
    clearInterval(audioInterval);
    audioInterval = null;
  }
  if (noiseNode) {
    try {
      noiseNode.stop();
      if (noiseNode.oscRef) {
        noiseNode.oscRef.stop();
      }
    } catch(e) {}
    noiseNode = null;
  }
}

// --- CONVERSOR DE DATA & DIAS RESTANTES ---
function updateDaysRemaining() {
  const today = new Date();
  const deadline = new Date("2026-10-31T23:59:59");
  const diffTime = deadline - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const displayEl = document.getElementById("days-remaining-value");
  const fillEl = document.getElementById("days-progress-bar-fill");
  
  if (diffDays <= 0) {
    displayEl.innerText = "Finalizado";
    fillEl.style.width = "100%";
  } else {
    displayEl.innerText = `${diffDays} dias`;
    // Estimar progresso do tempo baseado em 6 meses (180 dias)
    const pct = Math.max(0, Math.min(100, (1 - (diffDays / 180)) * 100));
    fillEl.style.width = `${pct}%`;
  }
}

// --- PERSISTÊNCIA (LOCALSTORAGE) ---
function loadState() {
  const localTopics = localStorage.getItem("medufrgs_completed_topics");
  const localReviewed = localStorage.getItem("medufrgs_reviewed_topics");
  const localBooksProgress = localStorage.getItem("medufrgs_books_progress");
  const localBooksPages = localStorage.getItem("medufrgs_books_pages");
  const localBooksNotes = localStorage.getItem("medufrgs_books_notes");
  const localCustomBlocks = localStorage.getItem("medufrgs_custom_blocks");
  const localFlashcards = localStorage.getItem("medufrgs_flashcards");
  const localFCReviews = localStorage.getItem("medufrgs_flashcards_reviews");
  const localWeek = localStorage.getItem("medufrgs_current_week");

  if (localTopics) state.completedTopics = JSON.parse(localTopics);
  if (localReviewed) state.reviewedTopics = JSON.parse(localReviewed);
  if (localBooksNotes) state.bookNotes = JSON.parse(localBooksNotes);
  if (localWeek) state.currentWeek = parseInt(localWeek, 10);
  if (localCustomBlocks) state.customBlocks = JSON.parse(localCustomBlocks);

  if (localBooksPages) {
    state.bookPages = JSON.parse(localBooksPages);
  } else {
    state.bookPages = {};
    UFRGS_BOOKS.forEach(b => {
      state.bookPages[b.id] = b.pages;
    });
    localStorage.setItem("medufrgs_books_pages", JSON.stringify(state.bookPages));
  }

  if (localBooksProgress) {
    state.bookProgress = JSON.parse(localBooksProgress);
  } else {
    // Inicializar progresso: Krenak (id: 1) e José de Alencar (id: 6) já lidos
    state.bookProgress = {};
    UFRGS_BOOKS.forEach(b => {
      const totalPgs = state.bookPages[b.id] || b.pages;
      if (b.read) {
        state.bookProgress[b.id] = totalPgs;
      } else {
        state.bookProgress[b.id] = 0;
      }
    });
    localStorage.setItem("medufrgs_books_progress", JSON.stringify(state.bookProgress));
  }

  if (localFlashcards) {
    state.flashcards = JSON.parse(localFlashcards);
  } else {
    // Carregar flashcards default
    state.flashcards = [...DEFAULT_FLASHCARDS];
    saveState();
  }

  if (localFCReviews) state.flashcardReviews = JSON.parse(localFCReviews);
  
  const localSimHistory = localStorage.getItem("medufrgs_simulado_history");
  if (localSimHistory) state.simuladoHistory = JSON.parse(localSimHistory);
}

function saveState() {
  localStorage.setItem("medufrgs_completed_topics", JSON.stringify(state.completedTopics));
  localStorage.setItem("medufrgs_reviewed_topics", JSON.stringify(state.reviewedTopics || {}));
  localStorage.setItem("medufrgs_books_progress", JSON.stringify(state.bookProgress));
  localStorage.setItem("medufrgs_books_pages", JSON.stringify(state.bookPages || {}));
  localStorage.setItem("medufrgs_books_notes", JSON.stringify(state.bookNotes));
  localStorage.setItem("medufrgs_custom_blocks", JSON.stringify(state.customBlocks || []));
  localStorage.setItem("medufrgs_flashcards", JSON.stringify(state.flashcards));
  localStorage.setItem("medufrgs_flashcards_reviews", JSON.stringify(state.flashcardReviews));
  localStorage.setItem("medufrgs_current_week", state.currentWeek.toString());
  localStorage.setItem("medufrgs_simulado_history", JSON.stringify(state.simuladoHistory || []));
  
  updateDashboard();
}

// --- CÁLCULO DE ESTATÍSTICAS ---
function updateDashboard() {
  // 1. Tópicos Concluídos
  let totalTopics = 0;
  let completedCount = 0;
  
  UFRGS_WEEKS.forEach(w => {
    Object.keys(w.days).forEach(dayKey => {
      const day = w.days[dayKey];
      // Contar blocos
      Object.keys(day).forEach(slotKey => {
        const slot = day[slotKey];
        if (slot && slot.topics) {
          slot.topics.forEach(t => {
            totalTopics++;
            if (state.completedTopics[t]) {
              completedCount++;
            }
          });
        }
      });
    });
  });

  const progressPct = totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;
  document.getElementById("general-progress-value").innerText = `${progressPct}%`;
  document.getElementById("general-progress-sub").innerText = `${completedCount} de ${totalTopics} tópicos concluídos`;
  document.getElementById("general-progress-bar-fill").style.width = `${progressPct}%`;

  // 2. Livros Obrigatórios
  let totalPages = 0;
  let pagesRead = 0;
  let booksFinished = 0;

  UFRGS_BOOKS.forEach(b => {
    const totalPgs = state.bookPages[b.id] || b.pages;
    totalPages += totalPgs;
    const progress = state.bookProgress[b.id] || 0;
    pagesRead += progress;
    if (progress >= totalPgs) {
      booksFinished++;
    }
  });

  const booksReadPct = totalPages > 0 ? Math.round((pagesRead / totalPages) * 100) : 0;
  document.getElementById("books-read-value").innerText = `${booksReadPct}%`;
  document.getElementById("books-read-sub").innerText = `${booksFinished} de 12 livros lidos por completo`;
  document.getElementById("books-progress-bar-fill").style.width = `${booksReadPct}%`;

  // 3. Flashcards Stats
  const fcCountVal = document.getElementById("flashcards-count-value");
  const fcSuccessSub = document.getElementById("flashcards-success-sub");
  const fcProgressFill = document.getElementById("flashcards-progress-bar-fill");
  
  const reviews = state.flashcardReviews;
  fcCountVal.innerText = `${reviews.total} rev.`;
  
  const easyPct = reviews.total > 0 ? Math.round((reviews.easy / reviews.total) * 100) : 0;
  fcSuccessSub.innerText = `${easyPct}% de acerto fácil`;
  fcProgressFill.style.width = `${easyPct}%`;
}

// --- RENDERIZADORES DE INTERFACE (CRONOGRAMA) ---
function renderWeekPills() {
  const container = document.getElementById("week-pills-container");
  container.innerHTML = "";

  UFRGS_WEEKS.forEach(w => {
    const pill = document.createElement("button");
    pill.className = `week-pill ${w.week === state.currentWeek ? 'active' : ''}`;
    
    // Verificar se semana está concluída
    let weekTotal = 0;
    let weekDone = 0;
    Object.keys(w.days).forEach(dayKey => {
      const day = w.days[dayKey];
      Object.keys(day).forEach(slotKey => {
        const slot = day[slotKey];
        if (slot && slot.topics) {
          slot.topics.forEach(t => {
            weekTotal++;
            if (state.completedTopics[t]) weekDone++;
          });
        }
      });
    });

    if (weekTotal > 0 && weekDone === weekTotal) {
      pill.classList.add("completed");
    }

    pill.innerText = `Sem ${w.week}`;
    pill.addEventListener("click", () => {
      state.currentWeek = w.week;
      saveState();
      
      // Update pills active states
      document.querySelectorAll(".week-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      
      renderWeekCalendar();
    });

    container.appendChild(pill);
  });
}

function renderWeekCalendar() {
  const activeWeek = UFRGS_WEEKS.find(w => w.week === state.currentWeek);
  if (!activeWeek) return;

  document.getElementById("selected-week-title").innerText = `Semana ${activeWeek.week} (${activeWeek.dates})`;

  const gridContainer = document.getElementById("calendar-grid-container");
  const weekendContainer = document.getElementById("weekend-panel-container");
  gridContainer.innerHTML = "";
  weekendContainer.innerHTML = "";

  // Renderizar de Segunda a Sexta
  const workDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const dayNamesPt = {
    Monday: "Segunda-feira",
    Tuesday: "Terça-feira",
    Wednesday: "Quarta-feira",
    Thursday: "Quinta-feira",
    Friday: "Sexta-feira"
  };

  workDays.forEach(dayKey => {
    const dayData = activeWeek.days[dayKey];
    const column = document.createElement("div");
    column.className = "day-column";

    // Cabeçalho do Dia
    const header = document.createElement("div");
    header.className = "day-header";
    header.innerHTML = `
      <div class="day-title">${dayNamesPt[dayKey]}</div>
      <div class="day-date">${activeWeek.dates.split(" - ")[0]}</div>
    `;
    column.appendChild(header);

    // Bloco 1: Manhã (07:00 - 11:00)
    let morningData = dayData.morning;
    let morning2Data = null;
    
    // Terça e Sexta tem subdivisão na manhã
    if (dayKey === "Tuesday") {
      morningData = dayData.morning1;
      morning2Data = dayData.morning2;
    } else if (dayKey === "Friday") {
      morningData = dayData.morning1;
      morning2Data = dayData.morning2;
    }

    if (dayKey === "Tuesday" || dayKey === "Friday") {
      if (morningData) {
        column.appendChild(createSubjectCard(morningData, "07:00 - 09:00", morningData.subject, dayKey));
      }
      if (morning2Data) {
        column.appendChild(createSubjectCard(morning2Data, "09:00 - 11:00", morning2Data.subject, dayKey));
      }
    } else {
      if (morningData) {
        column.appendChild(createSubjectCard(morningData, "07:00 - 11:00", morningData.subject, dayKey));
      }
    }

    // Bloco 2: Leitura das Leituras Obrigatórias (14:00 - 15:15)
    const readingCard = document.createElement("div");
    readingCard.className = "subject-card glass-panel leitura";
    const readingKey = `Leitura_Semana_${activeWeek.week}_${dayKey}`;
    const readingDone = state.completedTopics[readingKey] || false;
    
    // Escolher um livro sugerido para a semana
    const bookIndex = (activeWeek.week - 1) % UFRGS_BOOKS.length;
    const suggestedBook = UFRGS_BOOKS[bookIndex];

    readingCard.innerHTML = `
      <div class="card-time">14:00 - 15:15</div>
      <div class="card-subject leitura">📖 Leitura Obrigatória</div>
      <div class="topics-list">
        <label class="topic-item ${readingDone ? 'completed' : ''}">
          <input type="checkbox" ${readingDone ? 'checked' : ''} data-key="${readingKey}">
          <span>Foco de hoje: <strong>"${suggestedBook.title}"</strong> (${suggestedBook.author})</span>
        </label>
      </div>
    `;
    bindCheckboxEvent(readingCard);
    column.appendChild(readingCard);

    // Bloco 4: Tarde (15:30 - 17:30)
    if (dayData.afternoon) {
      column.appendChild(createSubjectCard(dayData.afternoon, "15:30 - 17:30", dayData.afternoon.subject, dayKey));
    }

    // --- BLOCOS PERSONALIZADOS (ESTUDO EXTRA) ---
    const customBlocks = (state.customBlocks || []).filter(cb => cb.week === activeWeek.week && cb.day === dayKey);
    customBlocks.forEach(cb => {
      column.appendChild(createSubjectCard({ topics: cb.topics }, cb.time, cb.subject, dayKey, cb.id));
    });

    // Botão Adicionar Bloco Extra
    const addBlockBtn = document.createElement("button");
    addBlockBtn.className = "primary-btn";
    addBlockBtn.style.padding = "0.4rem 0.8rem";
    addBlockBtn.style.fontSize = "0.75rem";
    addBlockBtn.style.marginTop = "auto";
    addBlockBtn.style.width = "100%";
    addBlockBtn.style.background = "rgba(255, 255, 255, 0.02)";
    addBlockBtn.style.border = "1px dashed var(--glass-border)";
    addBlockBtn.style.color = "var(--text-secondary)";
    addBlockBtn.style.cursor = "pointer";
    addBlockBtn.style.transition = "all 0.2s";
    addBlockBtn.innerText = "➕ Bloco Extra";
    addBlockBtn.addEventListener("mouseover", () => addBlockBtn.style.background = "rgba(59, 130, 246, 0.08)");
    addBlockBtn.addEventListener("mouseout", () => addBlockBtn.style.background = "rgba(255, 255, 255, 0.02)");
    addBlockBtn.addEventListener("click", () => {
      openAddCustomBlockModal(activeWeek.week, dayKey);
    });
    column.appendChild(addBlockBtn);

    gridContainer.appendChild(column);
  });

  // Renderizar Sábado e Domingo (Weekend Panel)
  const satData = activeWeek.days.Saturday;
  
  // Coluna Sábado
  const satColumn = document.createElement("div");
  satColumn.className = "day-column";
  satColumn.innerHTML = `
    <div class="day-header">
      <div class="day-title">Sábado (Simulado & Revisão)</div>
      <div class="day-date">${activeWeek.dates.split(" - ")[1]}</div>
    </div>
  `;
  if (satData && satData.custom) {
    const isOdd = activeWeek.week % 2 !== 0;
    const simDayLabel = isOdd ? "Dia 1" : "Dia 2";
    const simSubjects = isOdd ? "Português, Literatura, Geografia, História e Matemática" : "Química, Física, Biologia, Espanhol e Redação";
    
    const overriddenCustom = {
      subject: "simulado",
      topics: [
        `📝 Simulado UFRGS ${simDayLabel}: ${simSubjects} (5h30min)`,
        `🔄 Corrigir erros e revisar tópicos fracos da Semana ${activeWeek.week}`
      ]
    };
    
    // UFRGS tem tempo regulamentar de 5h30min, ajustando de 08:00 às 13:30
    satColumn.appendChild(createSubjectCard(overriddenCustom, "08:00 - 13:30", "simulado", "Saturday"));
  }

  // Blocos Extras de Sábado
  const satCustoms = (state.customBlocks || []).filter(cb => cb.week === activeWeek.week && cb.day === "Saturday");
  satCustoms.forEach(cb => {
    satColumn.appendChild(createSubjectCard({ topics: cb.topics }, cb.time, cb.subject, "Saturday", cb.id));
  });

  // Botão Adicionar Bloco Extra (Sábado)
  const addBlockBtnSat = document.createElement("button");
  addBlockBtnSat.className = "primary-btn";
  addBlockBtnSat.style.padding = "0.4rem 0.8rem";
  addBlockBtnSat.style.fontSize = "0.75rem";
  addBlockBtnSat.style.marginTop = "auto";
  addBlockBtnSat.style.width = "100%";
  addBlockBtnSat.style.background = "rgba(255, 255, 255, 0.02)";
  addBlockBtnSat.style.border = "1px dashed var(--glass-border)";
  addBlockBtnSat.style.color = "var(--text-secondary)";
  addBlockBtnSat.style.cursor = "pointer";
  addBlockBtnSat.innerText = "➕ Bloco Extra";
  addBlockBtnSat.addEventListener("click", () => {
    openAddCustomBlockModal(activeWeek.week, "Saturday");
  });
  satColumn.appendChild(addBlockBtnSat);

  weekendContainer.appendChild(satColumn);

  // Coluna Domingo
  const sunColumn = document.createElement("div");
  sunColumn.className = "day-column";
  sunColumn.style.minHeight = "auto";
  sunColumn.innerHTML = `
    <div class="day-header">
      <div class="day-title">Domingo (Descanso Total)</div>
      <div class="day-date">Lazer ☕</div>
    </div>
    <div class="subject-card glass-panel" style="border-left-color: #6b7280; background: rgba(255, 255, 255, 0.01); padding: 1.5rem; text-align: center;">
      <h3 style="color: white; margin-bottom: 0.5rem;">💆 Descansar e Recarregar</h3>
      <p style="color: var(--text-secondary); font-size: 0.85rem;">O descanso é parte ativa da preparação de alta performance. Aproveite para passar tempo com a família, amigos ou ter momentos de lazer.</p>
    </div>
  `;
  weekendContainer.appendChild(sunColumn);
}

// --- POPUP OVERLAY DE ADICIONAR BLOCO EXTRA ---
function openAddCustomBlockModal(weekNum, dayKey) {
  const modal = document.createElement("div");
  modal.style.position = "fixed";
  modal.style.top = "0";
  modal.style.left = "0";
  modal.style.width = "100%";
  modal.style.height = "100%";
  modal.style.background = "rgba(8, 9, 13, 0.85)";
  modal.style.backdropFilter = "blur(12px)";
  modal.style.display = "flex";
  modal.style.alignItems = "center";
  modal.style.justifyContent = "center";
  modal.style.zIndex = "10000";

  const panel = document.createElement("div");
  panel.className = "glass-panel";
  panel.style.width = "400px";
  panel.style.padding = "2rem";
  panel.style.display = "flex";
  panel.style.flexDirection = "column";
  panel.style.gap = "1.2rem";

  const dayNamesPt = {
    Monday: "Segunda-feira",
    Tuesday: "Terça-feira",
    Wednesday: "Quarta-feira",
    Thursday: "Quinta-feira",
    Friday: "Sexta-feira",
    Saturday: "Sábado"
  };

  panel.innerHTML = `
    <h3 style="color: white; border-bottom: 1px solid var(--glass-border); padding-bottom: 0.5rem;">➕ Bloco de Estudos Extra</h3>
    <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: -0.5rem;">Agendando para: <strong>${dayNamesPt[dayKey]} (Semana ${weekNum})</strong></p>
    
    <div class="form-group">
      <label style="font-size:0.8rem; font-weight:bold; color:var(--text-secondary)">Matéria:</label>
      <select id="custom-block-subject" style="background: var(--bg-tertiary); color: white; border: 1px solid var(--glass-border); padding: 0.6rem; border-radius: 4px; font-family: inherit;">
        <option value="Biologia">Biologia</option>
        <option value="Matemática">Matemática</option>
        <option value="Português">Português</option>
        <option value="Literatura">Literatura</option>
        <option value="Redação">Redação</option>
        <option value="Física">Física</option>
        <option value="Química">Química</option>
        <option value="Geografia">Geografia</option>
        <option value="História">História</option>
        <option value="Espanhol">Espanhol</option>
        <option value="Outro">Outro (Revisão / Provas)</option>
      </select>
    </div>

    <div class="form-group">
      <label style="font-size:0.8rem; font-weight:bold; color:var(--text-secondary)">Horário (Ex: 19:00 - 21:00):</label>
      <input type="text" id="custom-block-time" value="19:00 - 21:00" style="background: var(--bg-tertiary); color: white; border: 1px solid var(--glass-border); padding: 0.6rem; border-radius: 4px; font-family: inherit;">
    </div>

    <div class="form-group">
      <label style="font-size:0.8rem; font-weight:bold; color:var(--text-secondary)">Conteúdo do Estudo:</label>
      <input type="text" id="custom-block-topic" placeholder="Ex: Resolver 25 questões de Dinâmica" style="background: var(--bg-tertiary); color: white; border: 1px solid var(--glass-border); padding: 0.6rem; border-radius: 4px; font-family: inherit;" required>
    </div>

    <div style="display: flex; gap: 0.75rem; margin-top: 0.5rem;">
      <button class="primary-btn" id="custom-block-save" style="flex: 1;">💾 Salvar Bloco</button>
      <button class="primary-btn" id="custom-block-cancel" style="flex: 1; background: var(--bg-tertiary); border: 1px solid var(--glass-border);">Cancelar</button>
    </div>
  `;

  modal.appendChild(panel);
  document.body.appendChild(modal);

  document.getElementById("custom-block-topic").focus();

  document.getElementById("custom-block-cancel").addEventListener("click", () => {
    document.body.removeChild(modal);
  });

  document.getElementById("custom-block-save").addEventListener("click", () => {
    const subject = document.getElementById("custom-block-subject").value;
    const time = document.getElementById("custom-block-time").value;
    const topic = document.getElementById("custom-block-topic").value;

    if (!topic.trim()) {
      alert("Por favor, digite o conteúdo do bloco.");
      return;
    }

    state.customBlocks = state.customBlocks || [];
    state.customBlocks.push({
      id: Date.now(),
      week: weekNum,
      day: dayKey,
      subject: subject,
      time: time,
      topics: [topic.trim()]
    });

    saveState();
    document.body.removeChild(modal);
    renderWeekCalendar();
  });
}

function createSubjectCard(slotData, time, subjectName, dayKey, customBlockId) {
  if (subjectName.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === "redacao" && dayKey === "Friday") {
    const themeIndex = (state.currentWeek - 1) % UFRGS_REDACAO_THEMES.length;
    const suggestedTheme = UFRGS_REDACAO_THEMES[themeIndex];
    slotData = {
      topics: [
        `📝 Produção Prática: Escrita Ativa UFRGS`,
        `💡 Tema: "${suggestedTheme}"`,
        `⏱️ Etapa 1: Análise de Apoio & Tese (15 min)`,
        `⏱️ Etapa 2: Escrita Ativa do Rascunho (50 min)`,
        `⏱️ Etapa 3: Revisão de Coesão & Folha Oficial (30 min)`
      ]
    };
  }

  const card = document.createElement("div");
  const subClass = subjectName.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // remove acentos
    .replace(" ", "_");

  card.className = `subject-card glass-panel ${subClass}`;
  
  let deleteBtnHtml = "";
  if (customBlockId) {
    deleteBtnHtml = `<span class="delete-custom-block" data-id="${customBlockId}" style="cursor:pointer; font-size:0.75rem; color:var(--text-muted); float:right; transition:color 0.2s;" onmouseover="this.style.color='var(--color-redacao)'" onmouseout="this.style.color='var(--text-muted)'">❌</span>`;
  }

  let headerHtml = `
    <div class="card-time">
      <span>${time}</span>
      ${deleteBtnHtml}
    </div>
    <div class="card-subject ${subClass}">${subjectName}</div>
  `;
  card.innerHTML = headerHtml;

  // Handler de Deletar Bloco Customizado
  if (customBlockId) {
    setTimeout(() => {
      const delBtn = card.querySelector(`.delete-custom-block[data-id="${customBlockId}"]`);
      if (delBtn) {
        delBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          if (confirm("Deseja remover este bloco de estudos extra?")) {
            state.customBlocks = (state.customBlocks || []).filter(cb => cb.id !== customBlockId);
            saveState();
            renderWeekCalendar();
          }
        });
      }
    }, 0);
  }

  const topicsContainer = document.createElement("div");
  topicsContainer.className = "topics-list";

  slotData.topics.forEach(topic => {
    const isDone = state.completedTopics[topic] || false;
    const isReviewed = state.reviewedTopics[topic] || false;
    
    // Verificar se tem foco RS ou UFRGS
    let badge = "";
    if (topic.includes("⭐") || topic.toLowerCase().includes("rio grande do sul") || topic.toLowerCase().includes("platina") || topic.toLowerCase().includes("farrapos") || topic.toLowerCase().includes("rs")) {
      badge = `<span class="badge-rs">Foco RS</span>`;
    }

    const label = document.createElement("label");
    label.className = `topic-item ${isDone ? 'completed' : ''}`;
    label.style.display = "flex";
    label.style.alignItems = "center";
    label.style.justifyContent = "space-between";
    label.style.width = "100%";
    label.style.gap = "0.5rem";
    
    label.innerHTML = `
      <div style="display: flex; align-items: flex-start; gap: 0.5rem; flex-grow: 1;">
        <input type="checkbox" ${isDone ? 'checked' : ''} data-key="${topic}">
        <span>${topic} ${badge}</span>
      </div>
      <span class="review-toggle-icon" data-key="${topic}" style="cursor: pointer; font-size: 0.8rem; color: ${isReviewed ? 'var(--color-matematica)' : 'var(--text-muted)'}; opacity: ${isReviewed ? '1' : '0.45'}; transition: all 0.2s;" title="Marcar como Revisado (Ativo/Simulados)">🔄</span>
    `;

    // Bind clique de revisão
    const revIcon = label.querySelector(".review-toggle-icon");
    revIcon.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const tKey = e.target.dataset.key;
      const wasReviewed = state.reviewedTopics[tKey] || false;
      state.reviewedTopics[tKey] = !wasReviewed;
      
      e.target.style.color = !wasReviewed ? 'var(--color-matematica)' : 'var(--text-muted)';
      e.target.style.opacity = !wasReviewed ? '1' : '0.45';
      
      saveState();
    });

    topicsContainer.appendChild(label);
  });

  card.appendChild(topicsContainer);

  // --- INTEGRAR MÉTODO DE ESTUDO ATIVO EM CADA CARD ---
  const excludedSubjects = ["simulado", "treino", "leitura"];
  if (!excludedSubjects.includes(subClass) && dayKey) {
    const activeKeyPrefix = `Active_Sem_${state.currentWeek}_${dayKey}_${subClass}`;
    
    const toggle = document.createElement("div");
    toggle.className = "active-study-toggle";
    toggle.style.fontSize = "0.75rem";
    toggle.style.color = "var(--text-secondary)";
    toggle.style.cursor = "pointer";
    toggle.style.display = "flex";
    toggle.style.alignItems = "center";
    toggle.style.justifyContent = "space-between";
    toggle.style.marginTop = "0.5rem";
    toggle.style.fontWeight = "bold";
    toggle.style.borderTop = "1px solid rgba(255,255,255,0.06)";
    toggle.style.paddingTop = "0.4rem";
    toggle.style.userSelect = "none";
    toggle.innerHTML = `<span>⚡ Método Ativo UFRGS</span> <span class="study-arrow">▶</span>`;

    const activeFlow = document.createElement("div");
    activeFlow.className = "active-study-flow";
    activeFlow.style.display = "none";
    activeFlow.style.flexDirection = "column";
    activeFlow.style.gap = "0.3rem";
    activeFlow.style.marginTop = "0.4rem";
    activeFlow.style.padding = "0.5rem";
    activeFlow.style.background = "rgba(0, 0, 0, 0.25)";
    activeFlow.style.borderRadius = "6px";

    const steps = [
      { key: "passo1", text: "1. Diagnóstico Reverso (5 Q)" },
      { key: "passo2", text: "2. Teoria Direcionada (30m)" },
      { key: "passo3", text: "3. Prática Massiva UFRGS (15 Q)" },
      { key: "passo4", text: "4. Registrar Erros/Flashcards" }
    ];

    steps.forEach(step => {
      const stepKey = `${activeKeyPrefix}_${step.key}`;
      const isStepDone = state.completedTopics[stepKey] || false;
      const stepLabel = document.createElement("label");
      stepLabel.className = `topic-item ${isStepDone ? 'completed' : ''}`;
      stepLabel.style.fontSize = "0.72rem";
      stepLabel.style.color = isStepDone ? "var(--text-muted)" : "var(--text-secondary)";
      stepLabel.innerHTML = `
        <input type="checkbox" ${isStepDone ? 'checked' : ''} data-key="${stepKey}">
        <span>${step.text}</span>
      `;
      activeFlow.appendChild(stepLabel);
    });

    toggle.addEventListener("click", () => {
      const isOpen = activeFlow.style.display === "flex";
      activeFlow.style.display = isOpen ? "none" : "flex";
      toggle.querySelector(".study-arrow").innerText = isOpen ? "▶" : "▼";
    });

    card.appendChild(toggle);
    card.appendChild(activeFlow);
  }

  bindCheckboxEvent(card);

  return card;
}

function bindCheckboxEvent(cardElement) {
  cardElement.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener("change", (e) => {
      const topicKey = e.target.dataset.key;
      const isChecked = e.target.checked;
      
      state.completedTopics[topicKey] = isChecked;
      
      const parentLabel = e.target.closest(".topic-item");
      if (isChecked) {
        parentLabel.classList.add("completed");
      } else {
        parentLabel.classList.remove("completed");
      }

      saveState();
      renderWeekPills(); // Atualizar status visual das pílulas semanais
    });
  });
}

// --- TAB 2: LEITURAS OBRIGATÓRIAS ---
function renderBooksList() {
  const container = document.getElementById("books-grid-container");
  container.innerHTML = "";

  UFRGS_BOOKS.forEach(b => {
    const totalPages = state.bookPages[b.id] || b.pages;
    const progress = state.bookProgress[b.id] || 0;
    const notes = state.bookNotes[b.id] || "";
    const pct = Math.min(100, Math.round((progress / totalPages) * 100));

    const card = document.createElement("div");
    card.className = "book-card glass-panel";
    card.style.position = "relative";
    
    // Status Badge
    let badgeHtml = "";
    if (b.missing) {
      badgeHtml = `<span style="position: absolute; top: 1rem; right: 1rem; font-size: 0.65rem; background: #eab308; color: #000; padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: 800; text-transform: uppercase;">⚠️ Adquirir Livro</span>`;
    } else if (progress >= totalPages) {
      badgeHtml = `<span style="position: absolute; top: 1rem; right: 1rem; font-size: 0.65rem; background: #10b981; color: white; padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: 800; text-transform: uppercase;">✅ Lido</span>`;
    }

    let progressSection = "";
    if (b.isSongs) {
      // Loop over Lupicínio Rodrigues songs
      let songsList = `<div style="display: flex; flex-direction: column; gap: 0.35rem; max-height: 150px; overflow-y: auto; padding: 0.5rem; background: rgba(0, 0, 0, 0.25); border-radius: 6px; margin-top: 0.5rem; border: 1px solid var(--glass-border);">`;
      b.songs.forEach((song, idx) => {
        const songKey = `Song_${b.id}_${idx}`;
        const isSongChecked = state.completedTopics[songKey] || false;
        songsList += `
          <label class="topic-item ${isSongChecked ? 'completed' : ''}" style="font-size: 0.75rem; margin: 0; display: flex; align-items: center; gap: 0.4rem;">
            <input type="checkbox" ${isSongChecked ? 'checked' : ''} data-song-key="${songKey}" data-book-id="${b.id}" class="song-checkbox" style="margin: 0; width: 13px; height: 13px;">
            <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${song}">${song}</span>
          </label>
        `;
      });
      songsList += `</div>`;
      
      progressSection = `
        <div style="margin-top: 0.75rem;">
          <span style="font-size: 0.75rem; font-weight: 700; color: var(--text-secondary);">Músicas Estudadas (${progress} de 16):</span>
          ${songsList}
        </div>
      `;
    } else {
      progressSection = `
        <div class="book-progress" style="margin-top: 0.75rem; display: flex; align-items: center; justify-content: space-between; font-size: 0.8rem; color: var(--text-secondary);">
          <span>Progresso de leitura:</span>
          <div style="display: flex; align-items: center; gap: 0.25rem;">
            <input type="number" value="${progress}" min="0" max="${totalPages}" data-book-id="${b.id}" class="book-progress-input" style="width: 55px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white; border-radius: 4px; padding: 0.15rem 0.3rem; text-align: center;" title="Páginas já lidas">
            <span>/</span>
            <input type="number" value="${totalPages}" min="1" data-book-id="${b.id}" class="book-total-pages-input" style="width: 55px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white; border-radius: 4px; padding: 0.15rem 0.3rem; text-align: center;" title="Total de páginas da sua edição (Editável)">
            <span>pág. (${pct}%)</span>
          </div>
        </div>
      `;
    }

    card.innerHTML = `
      ${badgeHtml}
      <div class="book-cover" style="background: ${pct === 100 ? 'var(--color-biologia)' : 'var(--color-literatura)'}; width: ${pct}%;"></div>
      <div class="book-title" style="padding-right: 85px; font-size: 1.15rem;">${b.title}</div>
      <div class="book-author" style="font-size: 0.85rem; color: var(--text-secondary); margin-top: -0.2rem;">${b.author}</div>
      <span class="book-tag" style="margin-top: 0.25rem;">${b.category}</span>
      
      <div class="form-group" style="margin-top: 0.75rem;">
        <label style="font-size: 0.75rem; font-weight: bold; color: var(--text-secondary);">Anotações de Análise / Personagens / Temas:</label>
        <textarea class="book-notes" data-book-id="${b.id}" placeholder="Escreva aqui suas análises das leituras obrigatórias da UFRGS..." style="font-size: 0.8rem; min-height: 80px;">${notes}</textarea>
      </div>

      ${progressSection}
    `;

    // Bind events
    if (!b.isSongs) {
      card.querySelector(".book-progress-input").addEventListener("change", (e) => {
        const val = Math.max(0, Math.min(totalPages, parseInt(e.target.value, 10) || 0));
        state.bookProgress[b.id] = val;
        saveState();
        renderBooksList();
      });

      card.querySelector(".book-total-pages-input").addEventListener("change", (e) => {
        const val = Math.max(1, parseInt(e.target.value, 10) || b.pages);
        state.bookPages[b.id] = val;
        if ((state.bookProgress[b.id] || 0) > val) {
          state.bookProgress[b.id] = val;
        }
        saveState();
        renderBooksList();
      });
    } else {
      card.querySelectorAll(".song-checkbox").forEach(chk => {
        chk.addEventListener("change", (e) => {
          const sKey = e.target.dataset.songKey;
          const isChecked = e.target.checked;
          
          state.completedTopics[sKey] = isChecked;
          
          // Re-estimate Lupicínio songs read
          let checkedCount = 0;
          b.songs.forEach((_, idx) => {
            if (state.completedTopics[`Song_${b.id}_${idx}`]) {
              checkedCount++;
            }
          });
          
          state.bookProgress[b.id] = checkedCount;
          saveState();
          renderBooksList();
        });
      });
    }

    card.querySelector(".book-notes").addEventListener("input", (e) => {
      state.bookNotes[b.id] = e.target.value;
      saveState();
    });

    container.appendChild(card);
  });
}

// --- TAB 3: FLASHCARDS SYSTEM ---
function initFlashcardReviews() {
  const scene = document.getElementById("flashcard-click-scene");
  const card3D = document.getElementById("flashcard-3d-element");
  
  scene.addEventListener("click", () => {
    card3D.classList.toggle("is-flipped");
  });

  const form = document.getElementById("flashcard-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const subject = document.getElementById("fc-subject").value;
    const topic = document.getElementById("fc-topic").value;
    const question = document.getElementById("fc-question").value;
    const answer = document.getElementById("fc-answer").value;

    const newCard = {
      id: Date.now(),
      subject,
      topic: topic.trim(),
      question: question.trim(),
      answer: answer.trim()
    };

    state.flashcards.push(newCard);
    
    // Reset form
    document.getElementById("fc-topic").value = "";
    document.getElementById("fc-question").value = "";
    document.getElementById("fc-answer").value = "";
    
    saveState();
    showCurrentFlashcard();
  });

  // Eventos de filtro
  document.getElementById("fc-filter-subject").addEventListener("change", () => {
    state.currentFlashcardIndex = 0;
    showCurrentFlashcard();
  });

  document.getElementById("fc-filter-topic").addEventListener("input", () => {
    state.currentFlashcardIndex = 0;
    showCurrentFlashcard();
  });

  // Botões de Dificuldade
  document.querySelectorAll(".review-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // Evitar refinar flip
      const score = e.target.dataset.score;
      
      state.flashcardReviews.total++;
      if (score === "easy") state.flashcardReviews.easy++;
      if (score === "medium") state.flashcardReviews.medium++;
      if (score === "hard") state.flashcardReviews.hard++;

      // Retornar cartão ao estado normal
      card3D.classList.remove("is-flipped");

      // Transição leve de animação de saída/slide
      card3D.style.transform = "translateX(50px) rotateY(0)";
      card3D.style.opacity = "0";

      setTimeout(() => {
        const filteredCards = getFilteredFlashcards();
        if (filteredCards.length > 0) {
          state.currentFlashcardIndex = (state.currentFlashcardIndex + 1) % filteredCards.length;
        }
        showCurrentFlashcard();
        card3D.style.transform = "translateX(0) rotateY(0)";
        card3D.style.opacity = "1";
      }, 300);

      saveState();
    });
  });

  showCurrentFlashcard();
}

function getFilteredFlashcards() {
  const filterSubject = document.getElementById("fc-filter-subject").value;
  const filterTopic = document.getElementById("fc-filter-topic").value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  return state.flashcards.filter(card => {
    const matchSubject = filterSubject === "all" || card.subject === filterSubject;
    const cardTopic = (card.topic || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const matchTopic = filterTopic === "" || cardTopic.includes(filterTopic);
    return matchSubject && matchTopic;
  });
}

function showCurrentFlashcard() {
  const cards = getFilteredFlashcards();
  const scene = document.getElementById("flashcard-click-scene");
  const actions = document.getElementById("fc-actions-container");
  const noCards = document.getElementById("no-cards-message");
  const counter = document.getElementById("fc-counter");

  if (cards.length === 0) {
    scene.style.display = "none";
    actions.style.display = "none";
    noCards.style.display = "block";
    noCards.innerHTML = `⚠️ Nenhum flashcard correspondente aos filtros atuais ou nenhum cartão cadastrado!`;
    counter.innerText = "Nenhum flashcard";
    return;
  }

  scene.style.display = "block";
  actions.style.display = "flex";
  noCards.style.display = "none";

  if (state.currentFlashcardIndex >= cards.length) {
    state.currentFlashcardIndex = 0;
  }

  const activeCard = cards[state.currentFlashcardIndex];
  counter.innerText = `Card ${state.currentFlashcardIndex + 1} de ${cards.length}`;

  const topicDisplay = activeCard.topic ? ` - ${activeCard.topic}` : "";
  document.getElementById("fc-view-subject").innerText = `${activeCard.subject.toUpperCase()}${topicDisplay.toUpperCase()}`;
  document.getElementById("fc-view-question").innerText = activeCard.question;
  document.getElementById("fc-view-answer").innerText = activeCard.answer;
}

// --- TAB 4: BANCO DE TOPICOS ---
let activeSubjectFilter = "Biologia";

function renderSyllabusBrowser() {
  const subjects = [
    "Biologia", "Matemática", "Português", "Literatura", 
    "Redação", "Física", "Química", "Geografia", "História", "Espanhol"
  ];

  const sidebar = document.getElementById("subjects-sidebar-container");
  sidebar.innerHTML = "";

  subjects.forEach(sub => {
    // Calcular progresso do assunto
    const stats = getSubjectProgressStats(sub);

    const btn = document.createElement("button");
    btn.className = `subject-item-btn ${sub === activeSubjectFilter ? 'active' : ''}`;
    btn.innerHTML = `
      <span>${sub}</span>
      <span class="subject-progress-badge">${stats.pct}%</span>
    `;

    btn.addEventListener("click", () => {
      activeSubjectFilter = sub;
      // Update sidebar visual active state
      document.querySelectorAll(".subject-item-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderSelectedSyllabusTopics();
    });

    sidebar.appendChild(btn);
  });

  renderSelectedSyllabusTopics();
}

function getSubjectProgressStats(subject) {
  let total = 0;
  let done = 0;

  UFRGS_WEEKS.forEach(w => {
    Object.keys(w.days).forEach(dayKey => {
      const day = w.days[dayKey];
      Object.keys(day).forEach(slotKey => {
        const slot = day[slotKey];
        if (slot && slot.subject === subject) {
          slot.topics.forEach(t => {
            total++;
            if (state.completedTopics[t]) done++;
          });
        }
      });
    });
  });

  return {
    total,
    done,
    pct: total > 0 ? Math.round((done / total) * 100) : 0
  };
}

function renderSelectedSyllabusTopics() {
  const detailsTitle = document.getElementById("selected-subject-title");
  const detailsPct = document.getElementById("selected-subject-progress-pct");
  const topicsContainer = document.getElementById("selected-subject-topics-container");

  const stats = getSubjectProgressStats(activeSubjectFilter);
  detailsTitle.innerText = activeSubjectFilter;
  detailsPct.innerText = `${stats.pct}%`;
  detailsPct.style.background = `var(--color-${activeSubjectFilter.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(" ", "_")})`;

  topicsContainer.innerHTML = "";

  // Agrupar por semanas
  UFRGS_WEEKS.forEach(w => {
    const weekTopics = [];
    Object.keys(w.days).forEach(dayKey => {
      const day = w.days[dayKey];
      Object.keys(day).forEach(slotKey => {
        const slot = day[slotKey];
        if (slot && slot.subject === activeSubjectFilter) {
          slot.topics.forEach(t => {
            weekTopics.push(t);
          });
        }
      });
    });

    if (weekTopics.length > 0) {
      const group = document.createElement("div");
      group.className = "master-topic-group";
      group.innerHTML = `<h4>Semana ${w.week} (${w.dates})</h4>`;

      const list = document.createElement("div");
      list.className = "topics-list";

      weekTopics.forEach(t => {
        const isDone = state.completedTopics[t] || false;
        const isReviewed = state.reviewedTopics[t] || false;
        let badge = "";
        if (t.includes("⭐") || t.toLowerCase().includes("rio grande do sul") || t.toLowerCase().includes("platina") || t.toLowerCase().includes("rs")) {
          badge = `<span class="badge-rs">Foco RS</span>`;
        }

        const label = document.createElement("label");
        label.className = `topic-item ${isDone ? 'completed' : ''}`;
        label.style.display = "flex";
        label.style.alignItems = "center";
        label.style.justifyContent = "space-between";
        label.style.width = "100%";
        label.style.gap = "0.5rem";
        
        label.innerHTML = `
          <div style="display: flex; align-items: flex-start; gap: 0.5rem; flex-grow: 1;">
            <input type="checkbox" ${isDone ? 'checked' : ''} data-key="${t}">
            <span>${t} ${badge}</span>
          </div>
          <span class="review-toggle-icon" data-key="${t}" style="cursor: pointer; font-size: 0.8rem; color: ${isReviewed ? 'var(--color-matematica)' : 'var(--text-muted)'}; opacity: ${isReviewed ? '1' : '0.45'}; transition: all 0.2s;" title="Marcar como Revisado (Ativo/Simulados)">🔄</span>
        `;

        // Bind clique de revisão
        const revIcon = label.querySelector(".review-toggle-icon");
        revIcon.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const tKey = e.target.dataset.key;
          const wasReviewed = state.reviewedTopics[tKey] || false;
          state.reviewedTopics[tKey] = !wasReviewed;
          
          e.target.style.color = !wasReviewed ? 'var(--color-matematica)' : 'var(--text-muted)';
          e.target.style.opacity = !wasReviewed ? '1' : '0.45';
          
          saveState();
        });

        list.appendChild(label);
      });

      group.appendChild(list);
      bindCheckboxEvent(group);
      topicsContainer.appendChild(group);
    }
  });
}

// --- BUSCADOR GERAL DE TÓPICOS ---
function handleSyllabusSearch() {
  const searchInput = document.getElementById("topics-search-input");
  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const topicsContainer = document.getElementById("selected-subject-topics-container");
    
    if (query === "") {
      renderSelectedSyllabusTopics();
      return;
    }

    topicsContainer.innerHTML = "";
    
    const results = [];
    UFRGS_WEEKS.forEach(w => {
      Object.keys(w.days).forEach(dayKey => {
        const day = w.days[dayKey];
        Object.keys(day).forEach(slotKey => {
          const slot = day[slotKey];
          if (slot && slot.topics) {
            slot.topics.forEach(t => {
              const normalT = t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
              if (normalT.includes(query)) {
                results.push({ topic: t, week: w.week, dates: w.dates, subject: slot.subject });
              }
            });
          }
        });
      });
    });

    if (results.length === 0) {
      topicsContainer.innerHTML = `<div style="color: var(--text-muted); text-align: center; padding: 2rem;">Nenhum conteúdo correspondente encontrado.</div>`;
      return;
    }

    const group = document.createElement("div");
    group.className = "master-topic-group";
    group.innerHTML = `<h4>Resultados da Pesquisa</h4>`;

    const list = document.createElement("div");
    list.className = "topics-list";

    results.forEach(res => {
      const isDone = state.completedTopics[res.topic] || false;
      const isReviewed = state.reviewedTopics[res.topic] || false;
      const label = document.createElement("label");
      label.className = `topic-item ${isDone ? 'completed' : ''}`;
      label.style.display = "flex";
      label.style.alignItems = "center";
      label.style.justifyContent = "space-between";
      label.style.width = "100%";
      label.style.gap = "0.5rem";
      
      label.innerHTML = `
        <div style="display: flex; align-items: flex-start; gap: 0.5rem; flex-grow: 1;">
          <input type="checkbox" ${isDone ? 'checked' : ''} data-key="${res.topic}">
          <span>[${res.subject}] Sem ${res.week}: <strong>${res.topic}</strong></span>
        </div>
        <span class="review-toggle-icon" data-key="${res.topic}" style="cursor: pointer; font-size: 0.8rem; color: ${isReviewed ? 'var(--color-matematica)' : 'var(--text-muted)'}; opacity: ${isReviewed ? '1' : '0.45'}; transition: all 0.2s;" title="Marcar como Revisado (Ativo/Simulados)">🔄</span>
      `;

      // Bind clique de revisão
      const revIcon = label.querySelector(".review-toggle-icon");
      revIcon.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const tKey = e.target.dataset.key;
        const wasReviewed = state.reviewedTopics[tKey] || false;
        state.reviewedTopics[tKey] = !wasReviewed;
        
        e.target.style.color = !wasReviewed ? 'var(--color-matematica)' : 'var(--text-muted)';
        e.target.style.opacity = !wasReviewed ? '1' : '0.45';
        
        saveState();
      });

      list.appendChild(label);
    });

    group.appendChild(list);
    bindCheckboxEvent(group);
    topicsContainer.appendChild(group);
  });
}

// --- WIDGET FLOATING POMODORO ---
let pomoInterval = null;
let pomoSeconds = 25 * 60;
let pomoMode = 'work'; // 'work' ou 'break'

function initPomodoro() {
  const display = document.getElementById("pomo-timer-display");
  const playBtn = document.getElementById("pomo-play-btn");
  const resetBtn = document.getElementById("pomo-reset-btn");
  const modeBtn = document.getElementById("pomo-mode-btn");
  const soundSelect = document.getElementById("pomo-ambient-sound");

  // Toggle Collapse
  const header = document.getElementById("pomodoro-toggle-collapse");
  const widget = document.getElementById("pomodoro-widget");
  const collapseIcon = document.getElementById("pomo-collapse-icon");

  header.addEventListener("click", () => {
    widget.classList.toggle("pomodoro-collapsed");
    collapseIcon.innerText = widget.classList.contains("pomodoro-collapsed") ? "▲" : "▼";
  });

  function updateDisplay() {
    const mins = Math.floor(pomoSeconds / 60).toString().padStart(2, '0');
    const secs = (pomoSeconds % 60).toString().padStart(2, '0');
    display.innerText = `${mins}:${secs}`;
  }

  playBtn.addEventListener("click", () => {
    if (pomoInterval) {
      // Pause
      clearInterval(pomoInterval);
      pomoInterval = null;
      playBtn.innerText = "▶️";
      stopAmbientSound();
    } else {
      // Play
      pomoInterval = setInterval(() => {
        pomoSeconds--;
        updateDisplay();
        if (pomoSeconds <= 0) {
          clearInterval(pomoInterval);
          pomoInterval = null;
          playBtn.innerText = "▶️";
          
          // Alerta sonoro básico do navegador (beep)
          const synth = window.speechSynthesis;
          if (synth) {
            const utterance = new SpeechSynthesisUtterance("Tempo esgotado! Excelente trabalho focado.");
            utterance.lang = "pt-BR";
            synth.speak(utterance);
          } else {
            alert("Sessão finalizada!");
          }

          // Alternar Modo
          toggleMode();
        }
      }, 1000);
      playBtn.innerText = "⏸️";
      
      // Iniciar som ambiente selecionado se não for silencioso
      startAmbientSound(soundSelect.value);
    }
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(pomoInterval);
    pomoInterval = null;
    playBtn.innerText = "▶️";
    pomoSeconds = pomoMode === 'work' ? 25 * 60 : 5 * 60;
    updateDisplay();
    stopAmbientSound();
  });

  function toggleMode() {
    pomoMode = pomoMode === 'work' ? 'break' : 'work';
    pomoSeconds = pomoMode === 'work' ? 25 * 60 : 5 * 60;
    modeBtn.title = pomoMode === 'work' ? "Foco (25m)" : "Pausa Curta (5m)";
    updateDisplay();
  }

  modeBtn.addEventListener("click", () => {
    toggleMode();
    resetBtn.click();
  });

  soundSelect.addEventListener("change", (e) => {
    if (pomoInterval) {
      startAmbientSound(e.target.value);
    }
  });
}

// --- ABA DE CONFIGURAÇÕES & RESET ---
function initBackupSystem() {
  document.getElementById("export-btn").addEventListener("click", () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `MedUFRGS_Cronograma_Backup.json`);
    dlAnchorElem.click();
  });

  const fileInput = document.getElementById("import-file-input");
  document.getElementById("import-btn-trigger").addEventListener("click", () => {
    fileInput.click();
  });

  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
      try {
        const importedState = JSON.parse(e.target.result);
        if (importedState.completedTopics) {
          state = { ...state, ...importedState };
          saveState();
          alert("Progresso importado com sucesso!");
          window.location.reload();
        } else {
          alert("Arquivo inválido!");
        }
      } catch (err) {
        alert("Erro ao decodificar o arquivo de backup.");
      }
    };
    reader.readAsText(file);
  });

  document.getElementById("reset-system-btn").addEventListener("click", () => {
    if (confirm("🚨 Você tem certeza ABSOLUTA de que quer zerar o sistema? Isso apagará seu cronograma e notas!")) {
      localStorage.clear();
      alert("Sistema restaurado para o padrão.");
      window.location.reload();
    }
  });
}

// --- TAB CONTROLLER ---
function initTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const tabId = e.target.dataset.tab;
      
      // Update buttons
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");

      // Update contents
      document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
      document.getElementById(`tab-${tabId}`).classList.add("active");

      // Renderizações específicas de aba ao abrir
      if (tabId === "literatura") renderBooksList();
      if (tabId === "cronograma") renderWeekCalendar();
      if (tabId === "topicos") renderSyllabusBrowser();
      if (tabId === "simulados") renderSimHistory();
    });
  });
}

// --- INICIALIZAÇÃO GERAL ---
window.addEventListener("DOMContentLoaded", () => {
  loadState();
  updateDaysRemaining();
  renderWeekPills();
  renderWeekCalendar();
  initFlashcardReviews();
  initPomodoro();
  handleSyllabusSearch();
  initBackupSystem();
  initSimuladoSystem();
  initTabs();
  
  // Atualizar contagem de dias periodicamente
  setInterval(updateDaysRemaining, 60000);
});

// --- SISTEMA DE SIMULADOS UFRGS E CONTROLADOR DE TEMPO ---
let simTimerInterval = null;
let simTimerSeconds = 5 * 3600 + 30 * 60; // 5h30min (19800 segundos)

// Estatísticas oficiais do Vestibular UFRGS 2026 (Médias e Desvios Padrão oficiais)
const UFRGS_2026_STATS = {
  "Português": { media: 8.9877, desvio: 2.3580, peso: 3 },
  "Literatura": { media: 8.1423, desvio: 3.2892, peso: 1 },
  "Geografia": { media: 6.1019, desvio: 2.4887, peso: 1 },
  "História": { media: 7.9697, desvio: 3.0375, peso: 1 },
  "Matemática": { media: 5.3712, desvio: 3.2690, peso: 1 },
  "Espanhol": { media: 5.7125, desvio: 2.2755, peso: 1 },
  "Biologia": { media: 6.9882, desvio: 2.5545, peso: 3 },
  "Física": { media: 5.6696, desvio: 2.7158, peso: 2 },
  "Química": { media: 5.2824, desvio: 2.4953, peso: 2 },
  "Redação": { media: 14.2300, desvio: 3.8500, peso: 3 }
};

// Escores padronizados oficiais mapeados diretamente a partir dos histogramas do Vestibular UFRGS 2026
// Fonte oficial: https://vestibular.ufrgs.br/cv2026/histogramas/
const UFRGS_2026_HISTOGRAM_ESCORES = {
  "Português": [
    118.84, 161.25, 203.66, 246.07, 288.48, 330.89, 373.30, 415.70,
    458.11, 500.52, 542.93, 585.34, 627.75, 670.16, 712.57, 754.97
  ],
  "Literatura": [
    252.45, 282.86, 313.26, 343.66, 374.06, 404.47, 434.87, 465.27,
    495.67, 526.08, 556.48, 586.88, 617.28, 647.69, 678.09, 708.49
  ],
  "História": [
    237.62, 270.54, 303.47, 336.39, 369.31, 402.23, 435.15, 468.08,
    501.00, 533.92, 566.84, 599.76, 632.68, 665.61, 698.53, 731.45
  ],
  "Geografia": [
    254.82, 295.00, 335.18, 375.36, 415.54, 455.72, 495.91, 536.09,
    576.27, 616.45, 656.63, 696.81, 737.00, 777.18, 817.36, 857.54
  ],
  "Matemática": [
    335.69, 366.28, 396.87, 427.46, 458.05, 488.64, 519.24, 549.83,
    580.42, 611.01, 641.60, 672.19, 702.78, 733.37, 763.96, 794.55
  ],
  "Espanhol": [
    248.96, 292.90, 336.85, 380.80, 424.74, 468.69, 512.63, 556.58,
    600.53, 644.47, 688.42, 732.37, 776.31, 820.26, 864.21, 908.15
  ],
  "Física": [
    291.24, 328.06, 364.88, 401.70, 438.52, 475.34, 512.17, 548.99,
    585.81, 622.63, 659.45, 696.27, 733.10, 769.92, 806.74, 843.56
  ],
  "Química": [
    288.31, 328.38, 368.46, 408.53, 448.61, 488.68, 528.76, 568.83,
    608.91, 648.98, 689.06, 729.13, 769.21, 809.29, 849.36, 889.44
  ],
  "Biologia": [
    226.44, 265.58, 304.73, 343.88, 383.02, 422.17, 461.32, 500.46,
    539.61, 578.76, 617.90, 657.05, 696.19, 735.34, 774.49, 813.63
  ]
};

function calculateEscorePadronizado(subject, rawScore) {
  // Se for uma matéria de múltipla escolha com lookup oficial disponível
  if (UFRGS_2026_HISTOGRAM_ESCORES[subject]) {
    const idx = Math.max(0, Math.min(15, Math.round(rawScore)));
    return UFRGS_2026_HISTOGRAM_ESCORES[subject][idx];
  }

  // Fallback (ex: Redação) utilizando a fórmula teórica oficial do desvio padrão
  const stats = UFRGS_2026_STATS[subject];
  if (!stats) return 500.0;
  const escore = 500.0 + 100.0 * (rawScore - stats.media) / stats.desvio;
  // Capping padrão da UFRGS
  return Math.max(250.0, Math.min(850.0, escore));
}

function getLatestSubjectScores() {
  const latest = {};
  const history = state.simuladoHistory || [];
  
  // Percorrer histórico (mais recente prevalece)
  history.forEach(sim => {
    Object.keys(sim.scores).forEach(sub => {
      latest[sub] = sim.escores ? sim.escores[sub] : calculateEscorePadronizado(sub, sim.scores[sub]);
    });
  });
  
  return latest;
}

function calculateHarmonicMean() {
  const latestEscores = getLatestSubjectScores();
  const subjects = Object.keys(UFRGS_2026_STATS);
  
  let missing = [];
  subjects.forEach(sub => {
    if (latestEscores[sub] === undefined) {
      missing.push(sub);
    }
  });

  if (missing.length > 0) {
    return { error: true, missing: missing };
  }

  let sumWeight = 0;
  let sumInverted = 0;

  subjects.forEach(sub => {
    const weight = UFRGS_2026_STATS[sub].peso;
    const escore = latestEscores[sub];
    sumWeight += weight;
    sumInverted += weight / escore;
  });

  const finalHarmonic = sumWeight / sumInverted;
  return { error: false, score: finalHarmonic };
}

function initSimuladoSystem() {
  // Configurar Cronômetro de 5h30
  const displayEl = document.getElementById("sim-timer-display");
  const startBtn = document.getElementById("sim-timer-start-btn");
  const pauseBtn = document.getElementById("sim-timer-pause-btn");
  const resetBtn = document.getElementById("sim-timer-reset-btn");

  if (!displayEl || !startBtn) return;

  function updateTimerDisplay() {
    const hours = Math.floor(simTimerSeconds / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((simTimerSeconds % 3600) / 60).toString().padStart(2, '0');
    const secs = (simTimerSeconds % 60).toString().padStart(2, '0');
    displayEl.innerText = `${hours}:${minutes}:${secs}`;
  }

  startBtn.addEventListener("click", () => {
    if (simTimerInterval) return;

    simTimerInterval = setInterval(() => {
      simTimerSeconds--;
      updateTimerDisplay();

      if (simTimerSeconds <= 0) {
        clearInterval(simTimerInterval);
        simTimerInterval = null;
        startBtn.style.display = "block";
        pauseBtn.style.display = "none";
        
        // Alerta por Voz
        const synth = window.speechSynthesis;
        if (synth) {
          const utterance = new SpeechSynthesisUtterance("O tempo regulamentar do seu simulado UFRGS encerrou. Excelente treino focado!");
          utterance.lang = "pt-BR";
          synth.speak(utterance);
        } else {
          alert("Tempo regulamentar do simulado UFRGS finalizado!");
        }
      }
    }, 1000);

    startBtn.style.display = "none";
    pauseBtn.style.display = "block";
  });

  pauseBtn.addEventListener("click", () => {
    if (simTimerInterval) {
      clearInterval(simTimerInterval);
      simTimerInterval = null;
      startBtn.style.display = "block";
      pauseBtn.style.display = "none";
    }
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(simTimerInterval);
    simTimerInterval = null;
    simTimerSeconds = 5 * 3600 + 30 * 60; // 5h 30m
    updateTimerDisplay();
    startBtn.style.display = "block";
    pauseBtn.style.display = "none";
  });

  // Configurar Calculadora de Notas
  document.getElementById("sim-save-score-btn").addEventListener("click", () => {
    saveSimulatedScore();
  });

  // Inicializações
  renderSimInputs();
  renderSimHistory();
}

function renderSimInputs() {
  const container = document.getElementById("sim-inputs-container");
  if (!container) return;
  container.innerHTML = "";

  const subjectsConfig = {
    dia1: [
      { name: "Português", max: 15, weight: 3 },
      { name: "Literatura", max: 15, weight: 1 },
      { name: "Geografia", max: 15, weight: 1 },
      { name: "História", max: 15, weight: 1 },
      { name: "Matemática", max: 15, weight: 1 }
    ],
    dia2: [
      { name: "Biologia", max: 15, weight: 3 },
      { name: "Física", max: 15, weight: 2 },
      { name: "Química", max: 15, weight: 2 },
      { name: "Espanhol", max: 15, weight: 1 },
      { name: "Redação", max: 25, weight: 3 }
    ]
  };

  // Buscar notas do último simulado no histórico para preencher
  const history = state.simuladoHistory || [];
  const latestSim = history.length > 0 ? history[history.length - 1] : null;

  const grid = document.createElement("div");
  grid.style.display = "grid";
  grid.style.gridTemplateColumns = "repeat(auto-fit, minmax(260px, 1fr))";
  grid.style.gap = "1.5rem";
  grid.style.width = "100%";

  // Coluna Dia 1
  const col1 = document.createElement("div");
  col1.style.display = "flex";
  col1.style.flexDirection = "column";
  col1.style.gap = "0.75rem";
  col1.innerHTML = `<h4 style="color: white; border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 0.35rem; font-size: 0.95rem; font-family:'Outfit';">☀️ DIA 1 (Port, Lit, Geo, Hist, Mat)</h4>`;

  subjectsConfig.dia1.forEach(subj => {
    const val = latestSim && latestSim.scores[subj.name] !== undefined ? latestSim.scores[subj.name] : 0;
    const row = document.createElement("div");
    row.className = "sim-input-row";
    row.style.display = "flex";
    row.style.alignItems = "center";
    row.style.justifyContent = "space-between";
    row.style.gap = "0.5rem";
    row.innerHTML = `
      <label style="font-size: 0.85rem; color: var(--text-secondary);">${subj.name} (Peso ${subj.weight}):</label>
      <input type="number" min="0" max="${subj.max}" value="${val}" data-subject="${subj.name}" data-weight="${subj.weight}" data-max="${subj.max}" class="sim-score-input" style="width: 60px; text-align: center; padding: 0.3rem 0.5rem; background: var(--bg-tertiary); border: 1px solid var(--glass-border); color: white; border-radius: 4px; font-family: inherit; font-size: 0.9rem;">
    `;
    bindInputEvent(row.querySelector("input"));
    col1.appendChild(row);
  });

  // Coluna Dia 2
  const col2 = document.createElement("div");
  col2.style.display = "flex";
  col2.style.flexDirection = "column";
  col2.style.gap = "0.75rem";
  col2.innerHTML = `<h4 style="color: white; border-bottom: 1px solid rgba(255,255,255,0.06); padding-bottom: 0.35rem; font-size: 0.95rem; font-family:'Outfit';">🧬 DIA 2 (Bio, Fís, Quí, Esp, Red)</h4>`;

  subjectsConfig.dia2.forEach(subj => {
    const val = latestSim && latestSim.scores[subj.name] !== undefined ? latestSim.scores[subj.name] : 0;
    const row = document.createElement("div");
    row.className = "sim-input-row";
    row.style.display = "flex";
    row.style.alignItems = "center";
    row.style.justifyContent = "space-between";
    row.style.gap = "0.5rem";
    row.innerHTML = `
      <label style="font-size: 0.85rem; color: var(--text-secondary);">${subj.name} (Peso ${subj.weight}):</label>
      <input type="number" min="0" max="${subj.max}" value="${val}" data-subject="${subj.name}" data-weight="${subj.weight}" data-max="${subj.max}" class="sim-score-input" style="width: 60px; text-align: center; padding: 0.3rem 0.5rem; background: var(--bg-tertiary); border: 1px solid var(--glass-border); color: white; border-radius: 4px; font-family: inherit; font-size: 0.9rem;">
    `;
    bindInputEvent(row.querySelector("input"));
    col2.appendChild(row);
  });

  grid.appendChild(col1);
  grid.appendChild(col2);
  container.appendChild(grid);

  updateSimCalculatedScore();
}

function bindInputEvent(input) {
  input.addEventListener("input", (e) => {
    const maxVal = parseInt(e.target.dataset.max, 10);
    let val = parseInt(e.target.value, 10) || 0;
    if (val < 0) val = 0;
    if (val > maxVal) val = maxVal;
    e.target.value = val;
    updateSimCalculatedScore();
  });
}

function updateSimCalculatedScore() {
  const inputs = document.querySelectorAll(".sim-score-input");
  if (inputs.length === 0) return;

  let sumWeight = 0;
  let sumInverted = 0;
  let totalCorrect = 0;
  let maxCorrect = 0;

  inputs.forEach(input => {
    const subjName = input.dataset.subject;
    const weight = parseInt(input.dataset.weight, 10);
    const maxVal = parseInt(input.dataset.max, 10);
    const scoreVal = parseFloat(input.value) || 0.0;

    const escore = calculateEscorePadronizado(subjName, scoreVal);
    sumWeight += weight;
    sumInverted += weight / escore;

    totalCorrect += scoreVal;
    maxCorrect += maxVal;
  });

  const finalHarmonic = sumWeight > 0 ? sumWeight / sumInverted : 500.0;
  const pct = maxCorrect > 0 ? Math.round((totalCorrect / maxCorrect) * 100) : 0;

  document.getElementById("sim-calculated-score").innerHTML = `${finalHarmonic.toFixed(2)} pts <span style="font-size:0.8rem; color:var(--text-muted); font-weight:normal;">(${totalCorrect}/${maxCorrect} acertos)</span>`;
  document.getElementById("sim-calculated-pct").innerText = `${pct}% de aproveitamento geral`;
}

function saveSimulatedScore() {
  const inputs = document.querySelectorAll(".sim-score-input");
  if (inputs.length === 0) return;

  const scores = {};
  const escores = {};
  let sumWeight = 0;
  let sumInverted = 0;
  let totalCorrect = 0;
  let maxCorrect = 0;

  inputs.forEach(input => {
    const subjName = input.dataset.subject;
    const weight = parseInt(input.dataset.weight, 10);
    const maxVal = parseInt(input.dataset.max, 10);
    const val = parseFloat(input.value) || 0.0;

    scores[subjName] = val;
    const escore = calculateEscorePadronizado(subjName, val);
    escores[subjName] = parseFloat(escore.toFixed(2));

    sumWeight += weight;
    sumInverted += weight / escore;

    totalCorrect += val;
    maxCorrect += maxVal;
  });

  const finalHarmonic = sumWeight > 0 ? sumWeight / sumInverted : 500.0;
  const pct = maxCorrect > 0 ? Math.round((totalCorrect / maxCorrect) * 100) : 0;

  state.simuladoHistory = state.simuladoHistory || [];
  state.simuladoHistory.push({
    id: Date.now(),
    date: new Date().toLocaleDateString("pt-BR"),
    week: state.currentWeek,
    type: "Completo",
    scores: scores,
    escores: escores,
    weightedEscore: parseFloat(finalHarmonic.toFixed(2)),
    totalCorrect: totalCorrect,
    maxCorrect: maxCorrect,
    pct: pct
  });

  saveState();
  renderSimHistory();
  
  // Recarregar os campos para preencher com o último (que agora é o recém-criado)
  renderSimInputs();
  
  alert("Simulado Completo registrado com sucesso!");
}

function renderSimHistory() {
  const container = document.getElementById("sim-history-list");
  const noSimsMsg = document.getElementById("no-sims-message");
  const table = document.getElementById("sim-history-table");
  const avgEl = document.getElementById("sim-history-avg");

  if (!container || !noSimsMsg || !table || !avgEl) return;

  container.innerHTML = "";
  const history = state.simuladoHistory || [];

  if (history.length === 0) {
    noSimsMsg.style.display = "block";
    table.style.display = "none";
    avgEl.innerText = "Média Geral: --";
    return;
  }

  noSimsMsg.style.display = "none";
  table.style.display = "table";

  let sumHarmonics = 0;
  history.forEach(sim => {
    sumHarmonics += sim.weightedEscore;

    const row = document.createElement("tr");
    row.style.borderBottom = "1px solid var(--glass-border)";
    row.style.background = "rgba(255,255,255,0.01)";

    // Detalhar notas por matéria (Dia 1 e Dia 2 separadas visualmente)
    let detailsHtml = "";
    
    // Dia 1
    detailsHtml += `<div style="margin-bottom: 0.4rem;"><strong style="font-size:0.75rem; color:var(--color-matematica); display:block; margin-bottom: 0.15rem;">☀️ Dia 1 (Hum/Ling/Mat):</strong>`;
    ["Português", "Literatura", "Geografia", "História", "Matemática"].forEach(sub => {
      const escoreVal = sim.escores ? sim.escores[sub] : calculateEscorePadronizado(sub, sim.scores[sub]).toFixed(1);
      detailsHtml += `
        <span style="font-size:0.72rem; margin-right: 0.4rem; background: rgba(0,0,0,0.2); padding: 0.15rem 0.35rem; border-radius: 4px; display:inline-block; border:1px solid var(--glass-border);" title="Escore UFRGS 2026">
          ${sub.slice(0,3)}: <strong>${sim.scores[sub]}/15</strong> 
          <span style="color:var(--color-matematica); font-size:0.68rem; font-weight:bold;">(${Math.round(escoreVal)})</span>
        </span>`;
    });
    detailsHtml += `</div>`;

    // Dia 2
    detailsHtml += `<div><strong style="font-size:0.75rem; color:var(--color-biologia); display:block; margin-bottom: 0.15rem;">🧬 Dia 2 (Nat/Esp/Red):</strong>`;
    ["Biologia", "Física", "Química", "Espanhol", "Redação"].forEach(sub => {
      const isRed = sub === "Redação";
      const unit = isRed ? "pts" : "/15";
      const escoreVal = sim.escores ? sim.escores[sub] : calculateEscorePadronizado(sub, sim.scores[sub]).toFixed(1);
      detailsHtml += `
        <span style="font-size:0.72rem; margin-right: 0.4rem; background: rgba(0,0,0,0.2); padding: 0.15rem 0.35rem; border-radius: 4px; display:inline-block; border:1px solid var(--glass-border);" title="Escore UFRGS 2026">
          ${sub.slice(0,3)}: <strong>${sim.scores[sub]}${unit}</strong> 
          <span style="color:var(--color-biologia); font-size:0.68rem; font-weight:bold;">(${Math.round(escoreVal)})</span>
        </span>`;
    });
    detailsHtml += `</div>`;

    row.innerHTML = `
      <td style="padding: 0.75rem; color: white;">Semana ${sim.week} (${sim.date})</td>
      <td style="padding: 0.75rem;"><span class="sim-badge dia1">Completo</span></td>
      <td style="padding: 0.75rem; color: white; font-weight: bold;">${sim.weightedEscore.toFixed(2)} pts <span style="font-size:0.75rem; font-weight:normal; color:var(--text-muted);">(${sim.totalCorrect}/${sim.maxCorrect})</span></td>
      <td style="padding: 0.75rem; color: ${sim.pct >= 70 ? 'var(--color-biologia)' : 'var(--color-quimica)'}; font-weight: bold;">${sim.pct}%</td>
      <td style="padding: 0.75rem; max-width: 450px; overflow-x: auto; white-space: normal;">${detailsHtml}</td>
      <td style="padding: 0.75rem; text-align: right;">
        <span class="delete-sim" data-id="${sim.id}" style="cursor: pointer; color: var(--text-muted); font-size: 0.8rem; display:block;" onmouseover="this.style.color='var(--color-redacao)'" onmouseout="this.style.color='var(--text-muted)'">❌ Excluir</span>
      </td>
    `;

    // Bind delete event listener
    row.querySelector(".delete-sim").addEventListener("click", (e) => {
      if (confirm("Tem certeza de que quer excluir este simulado do histórico?")) {
        const id = parseInt(e.target.dataset.id, 10);
        state.simuladoHistory = state.simuladoHistory.filter(s => s.id !== id);
        saveState();
        renderSimHistory();
        renderSimInputs(); // Atualizar inputs preenchidos
      }
    });

    container.appendChild(row);
  });

  const avgHarmonic = sumHarmonics / history.length;
  avgEl.innerHTML = `🏆 Média Harmônica UFRGS Medicina: <span style="font-size: 1.15rem; font-weight: 800; text-shadow: 0 0 10px rgba(16, 185, 129, 0.3); color: var(--color-biologia);">${avgHarmonic.toFixed(2)} pts</span>`;
}

