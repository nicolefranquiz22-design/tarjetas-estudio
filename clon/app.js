(() => {
  'use strict';

  const STORAGE_KEY = 'flashmente_decks_v1';

  const DEFAULT_DECKS = [
    {
      id: 'estructuras-datos',
      title: 'Estructuras de Datos',
      subject: 'Algoritmos',
      description: 'Pilas, colas, listas enlazadas, tablas hash y complejidad algorítmica para el parcial.',
      cards: [
        {
          id: 'ed-1',
          term: 'Pila (Stack)',
          definition: 'Estructura lineal LIFO (Last In, First Out) donde la inserción y extracción ocurren en el tope en O(1).',
          hint: 'Piensa en una torre de platos o en Ctrl+Z.',
          status: 'mastered',
        },
        {
          id: 'ed-2',
          term: 'Cola (Queue)',
          definition: 'Estructura lineal FIFO (First In, First Out): el primer elemento en entrar es el primero en salir.',
          hint: 'Modela turnos, tareas o tarjetas pendientes de repaso.',
          status: 'mastered',
        },
        {
          id: 'ed-3',
          term: 'Lista doblemente enlazada',
          definition: 'Secuencia de nodos donde cada nodo enlaza al anterior y al siguiente, permitiendo recorrer en ambos sentidos.',
          hint: 'Usa dos punteros: prev y next.',
          status: 'pending',
        },
        {
          id: 'ed-4',
          term: 'Tabla Hash',
          definition: 'Estructura clave-valor que calcula un índice con una función hash para buscar en O(1) promedio.',
          hint: 'Requiere estrategia de colisiones como encadenamiento.',
          status: 'review',
        },
        {
          id: 'ed-5',
          term: 'Complejidad O(n log n)',
          definition: 'Crecimiento cuasilineal típico de algoritmos divide y vencerás como Mergesort y Quicksort promedio.',
          hint: 'Divide el problema a la mitad en cada nivel.',
          status: 'pending',
        },
        {
          id: 'ed-6',
          term: 'Búsqueda binaria',
          definition: 'Algoritmo O(log n) que descarta la mitad del rango en cada comparación sobre un arreglo ordenado.',
          hint: 'Exige que los datos estén previamente ordenados.',
          status: 'mastered',
        },
      ],
    },
    {
      id: 'sql-postgresql',
      title: 'SQL y PostgreSQL',
      subject: 'Bases de Datos',
      description: 'Claves, consultas parametrizadas, índices B-Tree y transacciones en bases relacionales.',
      cards: [
        {
          id: 'sql-1',
          term: 'Consulta parametrizada',
          definition: 'Sentencia SQL que separa la plantilla de los valores ($1, $2) para impedir inyección SQL.',
          hint: 'Nunca concatenes texto del usuario en el SQL.',
          status: 'mastered',
        },
        {
          id: 'sql-2',
          term: 'Índice B-Tree',
          definition: 'Árbol balanceado que acelera búsquedas por igualdad y rango evitando escaneos secuenciales completos.',
          hint: 'Es el índice por defecto en PostgreSQL.',
          status: 'pending',
        },
        {
          id: 'sql-3',
          term: 'Relación muchos a muchos',
          definition: 'Vínculo entre dos entidades resuelto con una tabla intermedia cuya clave primaria compuesta une ambas FK.',
          hint: 'Ejemplo en FlashMente: decks y tags vía deck_tags.',
          status: 'mastered',
        },
        {
          id: 'sql-4',
          term: 'Transacción ACID',
          definition: 'Unidad lógica de trabajo atómica, consistente, aislada y durable; si falla un paso, hace ROLLBACK.',
          hint: 'BEGIN, operaciones y COMMIT o ROLLBACK.',
          status: 'review',
        },
        {
          id: 'sql-5',
          term: 'EXPLAIN ANALYZE',
          definition: 'Comando de PostgreSQL que ejecuta la consulta y muestra el plan real junto con tiempos y filas leídas.',
          hint: 'Sirve para verificar si se usa Index Scan o Seq Scan.',
          status: 'pending',
        },
      ],
    },
    {
      id: 'redes-web',
      title: 'Fundamentos Web y HTTP',
      subject: 'Redes',
      description: 'Ciclo petición-respuesta, códigos de estado, DNS y seguridad de transporte.',
      cards: [
        {
          id: 'red-1',
          term: 'Idempotencia en HTTP',
          definition: 'Propiedad de métodos como GET, PUT y DELETE donde repetir la petición produce el mismo efecto final.',
          hint: 'POST normalmente no es idempotente.',
          status: 'mastered',
        },
        {
          id: 'red-2',
          term: 'Códigos 4xx vs 5xx',
          definition: '4xx indica un error en la petición del cliente (validación, permisos); 5xx indica un fallo interno del servidor.',
          hint: '400 Bad Request, 404 Not Found, 500 Internal Server Error.',
          status: 'pending',
        },
        {
          id: 'red-3',
          term: 'DNS',
          definition: 'Sistema jerárquico que traduce nombres de dominio legibles a direcciones IP enrutables.',
          hint: 'Actúa como la guía telefónica de Internet.',
          status: 'pending',
        },
        {
          id: 'red-4',
          term: 'HTTPS con TLS',
          definition: 'HTTP cifrado sobre TLS que garantiza confidencialidad, integridad y autenticidad del servidor.',
          hint: 'Obligatorio para APIs web modernas y periféricos.',
          status: 'mastered',
        },
      ],
    },
    {
      id: 'sistemas-operativos',
      title: 'Sistemas Operativos',
      subject: 'Sistemas',
      description: 'Procesos, hilos, descriptores de archivo y manejo ordenado de señales.',
      cards: [
        {
          id: 'so-1',
          term: 'Descriptor de archivo',
          definition: 'Identificador entero que el kernel asigna a un archivo o recurso abierto y que debe cerrarse al terminar.',
          hint: 'En Node.js se gestiona con fs.open y fileHandle.close.',
          status: 'review',
        },
        {
          id: 'so-2',
          term: 'Señales SIGINT y SIGTERM',
          definition: 'Notificaciones del sistema operativo que solicitan detener un proceso de forma ordenada sin perder datos.',
          hint: 'Ctrl+C envía SIGINT; Docker envía SIGTERM.',
          status: 'pending',
        },
        {
          id: 'so-3',
          term: 'Proceso vs Hilo',
          definition: 'Un proceso posee su propio espacio de memoria aislado; los hilos comparten memoria dentro del mismo proceso.',
          hint: 'Cambiar de hilo cuesta menos que cambiar de proceso.',
          status: 'pending',
        },
        {
          id: 'so-4',
          term: 'Memoria virtual',
          definition: 'Abstracción que ofrece a cada proceso un espacio de direcciones continuo respaldado por RAM y paginación.',
          hint: 'Aísla procesos y simplifica la gestión de memoria.',
          status: 'pending',
        },
      ],
    },
  ];

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_DECKS));
  }

  function loadDecks() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seeded = cloneDefaults();
        saveDecks(seeded);
        return seeded;
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        const seeded = cloneDefaults();
        saveDecks(seeded);
        return seeded;
      }
      return parsed;
    } catch {
      return cloneDefaults();
    }
  }

  function saveDecks(decks) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
    } catch {
      return;
    }
  }

  function slugify(value) {
    return value
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'mazo';
  }

  function countMastered(cards) {
    return cards.filter((card) => card.status === 'mastered').length;
  }

  function countReview(cards) {
    return cards.filter((card) => card.status === 'review').length;
  }

  function percent(part, total) {
    if (!total) return 0;
    return Math.round((part / total) * 100);
  }

  let toastTimer = null;

  function showToast(message, options) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    const tone = options && options.tone ? options.tone : '';
    const actionHref = options && options.actionHref ? options.actionHref : '';
    const actionLabel = options && options.actionLabel ? options.actionLabel : '';

    toast.textContent = '';
    const textSpan = document.createElement('span');
    textSpan.textContent = message;
    toast.appendChild(textSpan);

    if (actionHref && actionLabel) {
      const link = document.createElement('a');
      link.className = 'toast__action';
      link.href = actionHref;
      link.textContent = actionLabel;
      toast.appendChild(link);
    }

    toast.className = 'toast is-visible';
    if (tone === 'sage') toast.classList.add('toast--sage');
    if (tone === 'terracotta') toast.classList.add('toast--terracotta');

    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3400);
  }

  function initDecksPage() {
    const grid = document.getElementById('decks-grid');
    if (!grid) return;

    const searchInput = document.getElementById('search-input');
    const clearSearchBtn = document.getElementById('clear-search');
    const filterRow = document.getElementById('subject-filters');
    const summaryEl = document.getElementById('results-summary');
    const emptyState = document.getElementById('empty-state');
    const resetFiltersBtn = document.getElementById('reset-filters');
    const globalPercentEl = document.getElementById('global-percent');
    const globalFillEl = document.getElementById('global-progress-fill');
    const globalBarEl = document.getElementById('global-progress-bar');
    const globalCardsEl = document.getElementById('global-cards-count');
    const globalDecksEl = document.getElementById('global-decks-count');

    const decks = loadDecks();
    let activeSubject = 'Todas';
    let query = '';

    function renderGlobalProgress() {
      const totalCards = decks.reduce((sum, deck) => sum + deck.cards.length, 0);
      const totalMastered = decks.reduce((sum, deck) => sum + countMastered(deck.cards), 0);
      const pct = percent(totalMastered, totalCards);

      globalPercentEl.textContent = `${pct}% dominado`;
      globalFillEl.style.width = `${pct}%`;
      globalBarEl.setAttribute('aria-valuenow', String(pct));
      globalCardsEl.textContent = `${totalMastered} de ${totalCards} tarjetas dominadas`;
      globalDecksEl.textContent = `${decks.length} ${decks.length === 1 ? 'mazo' : 'mazos'}`;
    }

    function renderFilters() {
      const subjects = ['Todas', ...new Set(decks.map((deck) => deck.subject))];
      filterRow.textContent = '';

      subjects.forEach((subject) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chip';
        btn.textContent = subject;
        btn.setAttribute('aria-pressed', String(subject === activeSubject));
        btn.addEventListener('click', () => {
          activeSubject = subject;
          renderFilters();
          renderGrid();
        });
        filterRow.appendChild(btn);
      });
    }

    function matchesDeck(deck) {
      const subjectOk = activeSubject === 'Todas' || deck.subject === activeSubject;
      if (!subjectOk) return false;
      if (!query) return true;
      const needle = query.toLowerCase();
      if (deck.title.toLowerCase().includes(needle)) return true;
      if (deck.description.toLowerCase().includes(needle)) return true;
      if (deck.subject.toLowerCase().includes(needle)) return true;
      return deck.cards.some(
        (card) => card.term.toLowerCase().includes(needle) || card.definition.toLowerCase().includes(needle),
      );
    }

    function createDeckCard(deck) {
      const mastered = countMastered(deck.cards);
      const total = deck.cards.length;
      const pct = percent(mastered, total);

      const article = document.createElement('article');
      article.className = 'deck-card';

      const top = document.createElement('div');
      top.className = 'deck-card__top';

      const subjectBadge = document.createElement('span');
      subjectBadge.className = 'badge badge--subject';
      subjectBadge.textContent = deck.subject;

      const countSpan = document.createElement('span');
      countSpan.className = 'deck-card__count';
      countSpan.textContent = `${total} ${total === 1 ? 'tarjeta' : 'tarjetas'}`;

      top.append(subjectBadge, countSpan);

      const title = document.createElement('h2');
      title.className = 'deck-card__title';
      title.textContent = deck.title;

      const desc = document.createElement('p');
      desc.className = 'deck-card__desc';
      desc.textContent = deck.description;

      const progressWrap = document.createElement('div');
      progressWrap.className = 'deck-card__progress';

      const progressRow = document.createElement('div');
      progressRow.className = 'deck-card__progress-row';

      const progressText = document.createElement('span');
      progressText.textContent = `${mastered}/${total} dominadas`;

      const progressPct = document.createElement('span');
      progressPct.textContent = `${pct}%`;

      progressRow.append(progressText, progressPct);

      const track = document.createElement('div');
      track.className = 'progress-track';
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-label', `Dominio de ${deck.title}`);
      track.setAttribute('aria-valuemin', '0');
      track.setAttribute('aria-valuemax', '100');
      track.setAttribute('aria-valuenow', String(pct));

      const fill = document.createElement('div');
      fill.className = 'progress-fill';
      fill.style.width = `${pct}%`;
      track.appendChild(fill);

      progressWrap.append(progressRow, track);

      const actions = document.createElement('div');
      actions.className = 'deck-card__actions';

      const statusBadge = document.createElement('span');
      if (pct === 100 && total > 0) {
        statusBadge.className = 'badge badge--mastered';
        statusBadge.textContent = 'Dominado';
      } else {
        statusBadge.className = 'badge badge--review';
        statusBadge.textContent = `${total - mastered} pendientes`;
      }

      const studyLink = document.createElement('a');
      studyLink.className = 'btn btn--primary btn--sm';
      studyLink.href = `./estudio.html?deck=${encodeURIComponent(deck.id)}`;
      studyLink.textContent = 'Estudiar';

      actions.append(statusBadge, studyLink);
      article.append(top, title, desc, progressWrap, actions);
      return article;
    }

    function renderGrid() {
      const visible = decks.filter(matchesDeck);
      grid.textContent = '';

      if (visible.length === 0) {
        emptyState.hidden = false;
        summaryEl.textContent = 'Sin coincidencias para los filtros actuales.';
        return;
      }

      emptyState.hidden = true;
      summaryEl.textContent = `Mostrando ${visible.length} de ${decks.length} ${decks.length === 1 ? 'mazo' : 'mazos'}`;
      visible.forEach((deck) => {
        grid.appendChild(createDeckCard(deck));
      });
    }

    searchInput.addEventListener('input', () => {
      query = searchInput.value.trim();
      clearSearchBtn.hidden = query.length === 0;
      renderGrid();
    });

    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      query = '';
      clearSearchBtn.hidden = true;
      searchInput.focus();
      renderGrid();
    });

    resetFiltersBtn.addEventListener('click', () => {
      searchInput.value = '';
      query = '';
      clearSearchBtn.hidden = true;
      activeSubject = 'Todas';
      renderFilters();
      renderGrid();
    });

    renderGlobalProgress();
    renderFilters();
    renderGrid();
  }

  function initStudyPage() {
    const flashcardBtn = document.getElementById('flashcard');
    if (!flashcardBtn) return;

    const deckSelect = document.getElementById('deck-select');
    const deckTitleEl = document.getElementById('study-deck-title');
    const deckSubjectEl = document.getElementById('study-deck-subject');
    const shuffleBtn = document.getElementById('shuffle-btn');
    const resetBtn = document.getElementById('reset-deck-btn');
    const masteredCountEl = document.getElementById('study-mastered-count');
    const reviewCountEl = document.getElementById('study-review-count');
    const percentEl = document.getElementById('study-percent');
    const progressBarEl = document.getElementById('study-progress-bar');
    const progressFillEl = document.getElementById('study-progress-fill');
    const termEl = document.getElementById('card-term');
    const defEl = document.getElementById('card-definition');
    const statusFrontEl = document.getElementById('card-status-front');
    const statusBackEl = document.getElementById('card-status-back');
    const hintBtn = document.getElementById('hint-toggle');
    const hintBox = document.getElementById('card-hint');
    const needReviewBtn = document.getElementById('mark-review-btn');
    const masteredBtn = document.getElementById('mark-mastered-btn');
    const prevBtn = document.getElementById('prev-card-btn');
    const nextBtn = document.getElementById('next-card-btn');
    const counterEl = document.getElementById('card-counter');
    const completeBanner = document.getElementById('complete-banner');
    const restartCompleteBtn = document.getElementById('restart-complete-btn');

    const decks = loadDecks();
    const params = new URLSearchParams(window.location.search);
    const requestedId = params.get('deck');
    let activeDeck = decks.find((deck) => deck.id === requestedId) || decks[0];
    let order = activeDeck.cards.map((_, idx) => idx);
    let currentIndex = 0;
    let isFlipped = false;

    function populateDeckSelect() {
      deckSelect.textContent = '';
      decks.forEach((deck) => {
        const option = document.createElement('option');
        option.value = deck.id;
        option.textContent = `${deck.title} (${deck.cards.length})`;
        if (deck.id === activeDeck.id) option.selected = true;
        deckSelect.appendChild(option);
      });
    }

    function applyStatusBadge(el, status) {
      el.className = 'badge';
      if (status === 'mastered') {
        el.classList.add('badge--mastered');
        el.textContent = 'Dominada';
      } else if (status === 'review') {
        el.classList.add('badge--review');
        el.textContent = 'Por repasar';
      } else {
        el.classList.add('badge--subject');
        el.textContent = 'Pendiente';
      }
    }

    function setFlipped(nextState) {
      isFlipped = nextState;
      flashcardBtn.classList.toggle('is-flipped', isFlipped);
      flashcardBtn.setAttribute('aria-pressed', String(isFlipped));
    }

    function renderCard() {
      const total = activeDeck.cards.length;
      const card = activeDeck.cards[order[currentIndex]];
      const mastered = countMastered(activeDeck.cards);
      const review = countReview(activeDeck.cards);
      const pct = percent(mastered, total);

      deckTitleEl.textContent = activeDeck.title;
      deckSubjectEl.textContent = activeDeck.subject;
      masteredCountEl.textContent = `${mastered} dominadas`;
      reviewCountEl.textContent = `${review} por repasar`;
      percentEl.textContent = `${pct}%`;
      progressBarEl.setAttribute('aria-valuenow', String(pct));
      progressFillEl.style.width = `${pct}%`;

      termEl.textContent = card.term;
      defEl.textContent = card.definition;
      applyStatusBadge(statusFrontEl, card.status);
      applyStatusBadge(statusBackEl, card.status);

      if (card.hint) {
        hintBtn.hidden = false;
        hintBox.textContent = card.hint;
        hintBox.hidden = true;
        hintBtn.setAttribute('aria-expanded', 'false');
        hintBtn.textContent = 'Ver pista';
      } else {
        hintBtn.hidden = true;
        hintBox.hidden = true;
      }

      counterEl.textContent = `${currentIndex + 1} / ${total}`;
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === total - 1;
      completeBanner.hidden = mastered < total;
      setFlipped(false);
    }

    function selectDeckById(deckId) {
      const found = decks.find((deck) => deck.id === deckId);
      if (!found) return;
      activeDeck = found;
      order = activeDeck.cards.map((_, idx) => idx);
      currentIndex = 0;
      const url = new URL(window.location.href);
      url.searchParams.set('deck', activeDeck.id);
      window.history.replaceState({}, '', url);
      renderCard();
    }

    function moveCard(delta) {
      const next = currentIndex + delta;
      if (next < 0 || next >= order.length) return;
      currentIndex = next;
      renderCard();
    }

    function markCurrent(status) {
      const card = activeDeck.cards[order[currentIndex]];
      card.status = status;
      saveDecks(decks);

      if (status === 'mastered') {
        showToast(`"${card.term}" marcada como dominada.`, { tone: 'sage' });
      } else {
        showToast(`"${card.term}" guardada para repasar de nuevo.`, { tone: 'terracotta' });
      }

      if (currentIndex < order.length - 1) {
        currentIndex += 1;
      }
      renderCard();
    }

    function resetProgress() {
      activeDeck.cards.forEach((card) => {
        card.status = 'pending';
      });
      saveDecks(decks);
      currentIndex = 0;
      renderCard();
      showToast('Progreso del mazo reiniciado.');
    }

    flashcardBtn.addEventListener('click', () => {
      setFlipped(!isFlipped);
    });

    hintBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const willShow = hintBox.hidden;
      hintBox.hidden = !willShow;
      hintBtn.setAttribute('aria-expanded', String(willShow));
      hintBtn.textContent = willShow ? 'Ocultar pista' : 'Ver pista';
    });

    needReviewBtn.addEventListener('click', () => markCurrent('review'));
    masteredBtn.addEventListener('click', () => markCurrent('mastered'));
    prevBtn.addEventListener('click', () => moveCard(-1));
    nextBtn.addEventListener('click', () => moveCard(1));

    shuffleBtn.addEventListener('click', () => {
      for (let i = order.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = order[i];
        order[i] = order[j];
        order[j] = temp;
      }
      currentIndex = 0;
      renderCard();
      showToast('Orden de tarjetas barajado.');
    });

    resetBtn.addEventListener('click', resetProgress);
    restartCompleteBtn.addEventListener('click', resetProgress);

    deckSelect.addEventListener('change', () => {
      selectDeckById(deckSelect.value);
    });

    document.addEventListener('keydown', (event) => {
      const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'a') return;
      if (tag === 'button' && event.target !== flashcardBtn) return;

      if (event.code === 'Space') {
        event.preventDefault();
        setFlipped(!isFlipped);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        moveCard(1);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        moveCard(-1);
      } else if (event.key === '1') {
        event.preventDefault();
        markCurrent('review');
      } else if (event.key === '2') {
        event.preventDefault();
        markCurrent('mastered');
      }
    });

    populateDeckSelect();
    renderCard();
  }

  function initCreatePage() {
    const form = document.getElementById('create-deck-form');
    if (!form) return;

    const titleInput = document.getElementById('deck-title');
    const subjectSelect = document.getElementById('deck-subject');
    const descInput = document.getElementById('deck-description');
    const cardRowsEl = document.getElementById('card-rows');
    const addCardBtn = document.getElementById('add-card-btn');
    const clearFormBtn = document.getElementById('clear-form-btn');
    const errorBox = document.getElementById('form-error');

    const previewSubjectEl = document.getElementById('preview-subject');
    const previewCountEl = document.getElementById('preview-count');
    const previewTitleEl = document.getElementById('preview-title');
    const previewDescEl = document.getElementById('preview-desc');
    const previewCardBtn = document.getElementById('preview-flashcard');
    const previewTermEl = document.getElementById('preview-term');
    const previewDefEl = document.getElementById('preview-definition');
    const previewHintEl = document.getElementById('preview-hint');
    const previewTabsEl = document.getElementById('preview-tabs');

    let draftCards = [
      { term: '', definition: '', hint: '' },
      { term: '', definition: '', hint: '' },
    ];
    let activeCardIndex = 0;
    let previewFlipped = false;

    function updatePreview() {
      const safeIndex = Math.min(activeCardIndex, draftCards.length - 1);
      activeCardIndex = Math.max(0, safeIndex);
      const current = draftCards[activeCardIndex];

      previewSubjectEl.textContent = subjectSelect.value || 'Algoritmos';
      previewCountEl.textContent = `${draftCards.length} ${draftCards.length === 1 ? 'tarjeta' : 'tarjetas'}`;
      previewTitleEl.textContent = titleInput.value.trim() || 'Título de tu mazo';
      previewDescEl.textContent =
        descInput.value.trim() || 'Escribe una descripción breve para ubicar este mazo en tu cuaderno.';

      previewTermEl.textContent = current.term.trim() || `Término de la tarjeta ${activeCardIndex + 1}`;
      previewDefEl.textContent =
        current.definition.trim() || 'La definición aparecerá aquí al voltear la tarjeta.';

      if (current.hint.trim()) {
        previewHintEl.hidden = false;
        previewHintEl.textContent = `Pista: ${current.hint.trim()}`;
      } else {
        previewHintEl.hidden = true;
      }

      previewTabsEl.textContent = '';
      draftCards.forEach((_, idx) => {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.className = 'chip';
        tab.textContent = `Tarjeta ${idx + 1}`;
        tab.setAttribute('aria-pressed', String(idx === activeCardIndex));
        tab.addEventListener('click', () => {
          activeCardIndex = idx;
          previewFlipped = false;
          previewCardBtn.classList.remove('is-flipped');
          previewCardBtn.setAttribute('aria-pressed', 'false');
          highlightActiveRow();
          updatePreview();
        });
        previewTabsEl.appendChild(tab);
      });
    }

    function highlightActiveRow() {
      const rows = cardRowsEl.querySelectorAll('.card-row');
      rows.forEach((row, idx) => {
        row.classList.toggle('is-active', idx === activeCardIndex);
      });
    }

    function renderCardRows() {
      cardRowsEl.textContent = '';

      draftCards.forEach((card, index) => {
        const row = document.createElement('div');
        row.className = `card-row${index === activeCardIndex ? ' is-active' : ''}`;

        const top = document.createElement('div');
        top.className = 'card-row__top';

        const idxLabel = document.createElement('span');
        idxLabel.className = 'card-row__index';
        idxLabel.textContent = `Tarjeta ${index + 1}`;

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.className = 'btn btn--ghost btn--sm';
        removeBtn.textContent = 'Eliminar';
        removeBtn.disabled = draftCards.length <= 1;
        removeBtn.setAttribute('aria-label', `Eliminar tarjeta ${index + 1}`);
        removeBtn.addEventListener('click', () => {
          if (draftCards.length <= 1) return;
          draftCards.splice(index, 1);
          if (activeCardIndex >= draftCards.length) {
            activeCardIndex = draftCards.length - 1;
          }
          renderCardRows();
          updatePreview();
        });

        top.append(idxLabel, removeBtn);

        const pairGrid = document.createElement('div');
        pairGrid.className = 'field-grid field-grid--two';

        const termGroup = document.createElement('div');
        termGroup.className = 'field-group';
        const termId = `card-term-${index}`;
        const termLabel = document.createElement('label');
        termLabel.className = 'field-label';
        termLabel.htmlFor = termId;
        termLabel.textContent = 'Término (frente)';
        const termInput = document.createElement('input');
        termInput.id = termId;
        termInput.type = 'text';
        termInput.className = 'text-input';
        termInput.placeholder = 'Ej. Complejidad espacial';
        termInput.value = card.term;
        termInput.required = true;
        termInput.addEventListener('focus', () => {
          activeCardIndex = index;
          highlightActiveRow();
          updatePreview();
        });
        termInput.addEventListener('input', () => {
          draftCards[index].term = termInput.value;
          activeCardIndex = index;
          updatePreview();
        });
        termGroup.append(termLabel, termInput);

        const defGroup = document.createElement('div');
        defGroup.className = 'field-group';
        const defId = `card-def-${index}`;
        const defLabel = document.createElement('label');
        defLabel.className = 'field-label';
        defLabel.htmlFor = defId;
        defLabel.textContent = 'Definición (reverso)';
        const defInput = document.createElement('input');
        defInput.id = defId;
        defInput.type = 'text';
        defInput.className = 'text-input';
        defInput.placeholder = 'Ej. Memoria adicional usada por un algoritmo.';
        defInput.value = card.definition;
        defInput.required = true;
        defInput.addEventListener('focus', () => {
          activeCardIndex = index;
          highlightActiveRow();
          updatePreview();
        });
        defInput.addEventListener('input', () => {
          draftCards[index].definition = defInput.value;
          activeCardIndex = index;
          updatePreview();
        });
        defGroup.append(defLabel, defInput);

        pairGrid.append(termGroup, defGroup);

        const hintGroup = document.createElement('div');
        hintGroup.className = 'field-group';
        const hintId = `card-hint-${index}`;
        const hintLabel = document.createElement('label');
        hintLabel.className = 'field-label';
        hintLabel.htmlFor = hintId;
        hintLabel.textContent = 'Pista (opcional)';
        const hintInput = document.createElement('input');
        hintInput.id = hintId;
        hintInput.type = 'text';
        hintInput.className = 'text-input';
        hintInput.placeholder = 'Ej. Se expresa en notación Big-O.';
        hintInput.value = card.hint;
        hintInput.addEventListener('focus', () => {
          activeCardIndex = index;
          highlightActiveRow();
          updatePreview();
        });
        hintInput.addEventListener('input', () => {
          draftCards[index].hint = hintInput.value;
          activeCardIndex = index;
          updatePreview();
        });
        hintGroup.append(hintLabel, hintInput);

        row.append(top, pairGrid, hintGroup);
        cardRowsEl.appendChild(row);
      });
    }

    addCardBtn.addEventListener('click', () => {
      draftCards.push({ term: '', definition: '', hint: '' });
      activeCardIndex = draftCards.length - 1;
      renderCardRows();
      updatePreview();
      const newInput = document.getElementById(`card-term-${activeCardIndex}`);
      if (newInput) newInput.focus();
    });

    previewCardBtn.addEventListener('click', () => {
      previewFlipped = !previewFlipped;
      previewCardBtn.classList.toggle('is-flipped', previewFlipped);
      previewCardBtn.setAttribute('aria-pressed', String(previewFlipped));
    });

    titleInput.addEventListener('input', updatePreview);
    subjectSelect.addEventListener('change', updatePreview);
    descInput.addEventListener('input', updatePreview);

    clearFormBtn.addEventListener('click', () => {
      form.reset();
      errorBox.hidden = true;
      draftCards = [
        { term: '', definition: '', hint: '' },
        { term: '', definition: '', hint: '' },
      ];
      activeCardIndex = 0;
      previewFlipped = false;
      previewCardBtn.classList.remove('is-flipped');
      previewCardBtn.setAttribute('aria-pressed', 'false');
      renderCardRows();
      updatePreview();
      showToast('Formulario limpiado.');
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      errorBox.hidden = true;

      const title = titleInput.value.trim();
      const subject = subjectSelect.value;
      const description = descInput.value.trim() || `Mazo de repaso sobre ${title}.`;
      const validCards = draftCards
        .map((card, idx) => ({
          id: `c-${Date.now()}-${idx}`,
          term: card.term.trim(),
          definition: card.definition.trim(),
          hint: card.hint.trim(),
          status: 'pending',
        }))
        .filter((card) => card.term.length > 0 && card.definition.length > 0);

      if (!title) {
        errorBox.textContent = 'Escribe un título para tu mazo antes de guardar.';
        errorBox.hidden = false;
        titleInput.focus();
        return;
      }

      if (validCards.length === 0) {
        errorBox.textContent = 'Completa al menos una tarjeta con término y definición.';
        errorBox.hidden = false;
        return;
      }

      const decks = loadDecks();
      const newDeck = {
        id: `${slugify(title)}-${Date.now().toString(36)}`,
        title,
        subject,
        description,
        cards: validCards,
      };

      decks.unshift(newDeck);
      saveDecks(decks);

      form.reset();
      draftCards = [
        { term: '', definition: '', hint: '' },
        { term: '', definition: '', hint: '' },
      ];
      activeCardIndex = 0;
      previewFlipped = false;
      previewCardBtn.classList.remove('is-flipped');
      previewCardBtn.setAttribute('aria-pressed', 'false');
      renderCardRows();
      updatePreview();

      showToast(`Mazo "${newDeck.title}" guardado con ${validCards.length} tarjetas.`, {
        tone: 'sage',
        actionHref: `./estudio.html?deck=${encodeURIComponent(newDeck.id)}`,
        actionLabel: 'Estudiar ahora',
      });
    });

    renderCardRows();
    updatePreview();
  }

  initDecksPage();
  initStudyPage();
  initCreatePage();
})();
