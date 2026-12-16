(function () {
  const TERMS = window.EXAM_TERMS || [];
  const TICKETS = [
    ...(window.TICKETS_HEAT || []),
    ...(window.TICKETS_ELECTROSTATICS || []),
    ...(window.TICKETS_CURRENT || [])
  ].sort((a, b) => a.id - b.id);
  const DIAGRAMS = window.PHYSICS_DIAGRAMS || {};
  const Search = window.PhysicsSearch;

  const ICONS = {
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    left: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    right: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    list: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/></svg>',
    sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
  };

  const THEME_KEY = "physics8_winter2026_theme_v1";
  let currentTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";

  function applyTheme(next) {
    currentTheme = next === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = currentTheme;
    try { localStorage.setItem(THEME_KEY, currentTheme); } catch (e) {}
  }

  const searchIndex = Search ? Search.buildIndex(TERMS, TICKETS) : [];

  const state = {
    view: "tickets", // 'tickets' | 'dopusk'
    ticketId: 1,
    mobileSidebarOpen: false,
    query: "",
    modalTermId: null,
    modalDiagramKey: null
  };

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sourceText(source) {
    if (source === "manual") return "Методичка";
    if (source === "reference") return "Справка";
    return "Конспект";
  }

  function renderSearchActionHtml(q) {
    return q
      ? `<button class="clear-inline-btn" id="clear-search-top" type="button" title="Очистить" aria-label="Очистить поиск">${ICONS.close}</button>`
      : `<span class="kbd-hint">/</span>`;
  }

  function renderSearchResultsHtml(q) {
    if (!q.trim()) return "";
    const hits = Search ? Search.searchIndex(searchIndex, q) : [];

    return `
      <div class="search-results-panel">
        <div class="search-results-head">
          <span>Найдено: ${hits.length}</span>
          <button class="chip-btn" id="clear-search-btn" type="button">Сбросить</button>
        </div>
        ${hits.length ? hits.slice(0, 24).map(h => {
          const isTicket = h.type === "ticket";
          const label = isTicket ? `Билет ${pad2(h.id)}` : `Допуск ${pad2(h.id)}`;
          const rawTitle = isTicket ? h.item.shortTitle : h.item.title;
          const highlightedTitle = Search.highlightText(rawTitle, q);
          const snippet = isTicket
            ? Search.highlightText(h.item.officialPrompt, q)
            : Search.highlightText(h.item.definition, q);
          return `
            <button class="search-hit" data-hit-type="${h.type}" data-hit-id="${h.id}">
              <div style="min-width:0">
                <div style="margin-bottom:4px">
                  <span class="search-hit-kind ${isTicket ? "ticket" : ""}">${label}</span>
                  <span style="font-weight:600;font-size:14px">${highlightedTitle}</span>
                </div>
                <div class="search-hit-snippet">${snippet}</div>
              </div>
              <span class="mono search-hit-arrow">Открыть →</span>
            </button>
          `;
        }).join("") : `<div class="search-empty">По запросу «${esc(q)}» совпадений нет. Попробуйте другое слово или сокращение (ВЭ, УТБ, КПД).</div>`}
      </div>
    `;
  }

  function renderTopBar() {
    const q = state.query;

    return `
      <header class="topbar-wrap">
        <div class="topbar">
          <div class="brand-mark">ФИЗИКА · 8 КЛАСС</div>
          <nav class="nav-tabs" aria-label="Разделы">
            <button class="tab-btn ${state.view === "tickets" ? "active" : ""}" data-view="tickets">
              <span>Билеты</span>
              <span class="tab-count tabular">${TICKETS.length}</span>
            </button>
            <button class="tab-btn ${state.view === "dopusk" ? "active" : ""}" data-view="dopusk">
              <span>Допуск</span>
              <span class="tab-count tabular">${TERMS.length}</span>
            </button>
          </nav>

          <div class="search-input-box">
            ${ICONS.search}
            <input id="global-search" type="search" enterkeyhint="search" autocomplete="off" spellcheck="false" value="${esc(q)}" placeholder="Поиск по билетам и терминам..." aria-label="Поиск по билетам и терминам" />
            <span id="search-action-slot">${renderSearchActionHtml(q)}</span>
          </div>

          <button class="btn" id="theme-toggle-btn" title="Переключить светлую и тёмную тему" aria-label="${currentTheme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"}">
            ${currentTheme === "dark" ? ICONS.sun : ICONS.moon}
            <span class="theme-label">${currentTheme === "dark" ? "Светлая" : "Тёмная"}</span>
          </button>
        </div>
        <div id="search-results-slot">${renderSearchResultsHtml(q)}</div>
      </header>
    `;
  }

  function renderTicketsView() {
    const activeTicket = TICKETS.find(t => t.id === state.ticketId) || TICKETS[0];
    const idx = TICKETS.findIndex(t => t.id === activeTicket.id);
    const prevId = TICKETS[(idx - 1 + TICKETS.length) % TICKETS.length].id;
    const nextId = TICKETS[(idx + 1) % TICKETS.length].id;

    const sidebarHtml = TICKETS.map(t => {
      const act = t.id === activeTicket.id;
      return `
        <button class="ticket-nav-item ${act ? "active" : ""}" data-select-ticket="${t.id}">
          <span class="ticket-nav-num tabular">${pad2(t.id)}</span>
          <span class="ticket-nav-title">${esc(t.shortTitle)}</span>
        </button>
      `;
    }).join("");

    const blocksHtml = activeTicket.blocks.map(b => {
      const formulasHtml = (b.formulas || []).length ? `
        <div class="formula-list">
          ${b.formulas.map(f => `
            <div class="formula-box">
              <div class="formula-expr tabular">${f.expr}</div>
              <div class="formula-right">
                <span>${f.legend || ""}</span>
                ${f.units ? `<span class="unit-tag">${f.units}</span>` : ""}
              </div>
            </div>
          `).join("")}
        </div>
      ` : "";

      const noteHtml = b.note ? `<div class="note-box"><strong>Примечание:</strong> ${b.note}</div>` : "";

      return `
        <article class="content-card">
          <div class="card-header-bar">
            <h3 class="card-title">${esc(b.heading)}</h3>
          </div>
          <div class="card-body">${b.contentHtml}</div>
          ${formulasHtml}
          ${noteHtml}
        </article>
      `;
    }).join("");

    const diagramsHtml = (activeTicket.diagrams || []).map(dKey => {
      const d = DIAGRAMS[dKey];
      if (!d) return "";
      return `
        <section class="diagram-card">
          <div class="card-header-bar">
            <h3 class="card-title">${esc(d.title)}</h3>
          </div>
          <div class="diagram-frame" data-open-diagram="${dKey}" role="button" tabindex="0" aria-label="Увеличить схему: ${esc(d.title)}">${d.svg}</div>
          <div class="diagram-zoom-hint">Нажмите на схему, чтобы увеличить</div>
          <p class="diagram-caption">${esc(d.caption)}</p>
        </section>
      `;
    }).join("");

    const relatedChips = (activeTicket.relatedTerms || []).map(tid => {
      const term = TERMS.find(t => t.id === tid);
      if (!term) return "";
      return `
        <button class="term-chip" data-open-term="${term.id}">
          <span class="mono tabular" style="font-weight:700">${pad2(term.id)}</span>
          <span>${esc(term.title)}</span>
        </button>
      `;
    }).join("");

    const tasksHtml = (activeTicket.tasks || []).length ? `
      <section class="content-card">
        <div class="card-header-bar">
          <h3 class="card-title">Задачи к билету</h3>
        </div>
        <div class="tasks-list">
          ${activeTicket.tasks.map((task, idx) => `
            <article class="task-item">
              <div class="task-head">
                <span class="task-num mono tabular">${pad2(idx + 1)}</span>
                <h4 class="task-title">${esc(task.title)}</h4>
              </div>
              <div class="task-prompt">${task.promptHtml}</div>
              <details class="task-solution">
                <summary class="task-solution-toggle">
                  <span>Решение и ответ</span>
                  <span class="task-chevron mono" aria-hidden="true"></span>
                </summary>
                <div class="task-solution-body">
                  ${task.solutionHtml}
                  <div class="task-answer"><strong>Ответ:</strong> ${esc(task.answer)}</div>
                </div>
              </details>
            </article>
          `).join("")}
        </div>
      </section>
    ` : "";

    return `
      <button class="btn mobile-ticket-toggle" id="toggle-mobile-sidebar">
        ${ICONS.list}
        <span>${state.mobileSidebarOpen ? "Скрыть список билетов" : `Билеты (сейчас: ${pad2(activeTicket.id)})`}</span>
      </button>

      <div class="tickets-layout">
        <aside class="sidebar-box ${state.mobileSidebarOpen ? "open" : ""}" aria-label="Список билетов">
          <div class="sidebar-head">Билеты (${TICKETS.length})</div>
          ${sidebarHtml}
        </aside>

        <div class="ticket-main">
          <section class="poster-hero">
            <div class="poster-num-card">
              <span class="display-font" style="font-size:13px;font-weight:700">БИЛЕТ</span>
              <div class="poster-num-big tabular">${pad2(activeTicket.id)}</div>
              <span class="mono" style="font-size:12px;font-weight:600">${esc(activeTicket.sectionTitle)}</span>
            </div>

            <div class="poster-title-card">
              <div>
                <h1 class="poster-heading">${esc(activeTicket.shortTitle)}</h1>
                <p class="official-prompt">${esc(activeTicket.officialPrompt)}</p>
              </div>

              <div class="nav-actions">
                <button class="btn" data-select-ticket="${prevId}">${ICONS.left} <span>Билет ${pad2(prevId)}</span></button>
                <button class="btn" data-select-ticket="${nextId}"><span>Билет ${pad2(nextId)}</span> ${ICONS.right}</button>
              </div>
            </div>
          </section>

          ${blocksHtml}
          ${diagramsHtml}
          ${tasksHtml}

          <section class="content-card">
            <div class="card-header-bar">
              <h3 class="card-title">Связанные термины допуска</h3>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px">${relatedChips}</div>
          </section>

          <div class="nav-actions ticket-bottom-nav">
            <button class="btn" data-select-ticket="${prevId}">${ICONS.left} <span>Билет ${pad2(prevId)}</span></button>
            <button class="btn" data-select-ticket="${nextId}"><span>Билет ${pad2(nextId)}</span> ${ICONS.right}</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderDopuskView() {
    const cards = TERMS.map(t => {
      const formulasHtml = (t.formulas || []).length ? `
        <div class="formula-list">
          ${t.formulas.map(f => `
            <div class="formula-box" style="padding:8px 10px">
              <div class="formula-expr tabular" style="font-size:15px">${f.expr}</div>
              ${f.units ? `<span class="unit-tag">${f.units}</span>` : ""}
            </div>
          `).join("")}
        </div>
      ` : "";
      const detailsHtml = (t.details || []).length ? `
        <ul class="term-details-list">
          ${t.details.map(d => `<li>${d}</li>`).join("")}
        </ul>
      ` : "";

      return `
        <article class="term-card">
          <div>
            <div class="term-card-top">
              <span class="term-num tabular">${pad2(t.id)}</span>
              <span class="term-source mono">${sourceText(t.source)}</span>
            </div>
            <h3 class="display-font" style="margin:0 0 10px 0;font-size:17px;font-weight:600">${esc(t.title)}</h3>
            <p style="margin:0;font-size:14px;line-height:1.5">${t.definition}</p>
            ${t.physicalMeaning ? `<p class="term-meaning"><strong>Физ. смысл:</strong> ${t.physicalMeaning}</p>` : ""}
            ${formulasHtml}
            ${detailsHtml}
          </div>

          <div class="term-card-links">
            ${(t.relatedTickets || []).map(k => `<button class="chip-btn mono tabular" data-goto-ticket="${k}">Билет ${pad2(k)}</button>`).join("")}
          </div>
        </article>
      `;
    }).join("");

    return `<div class="terms-grid">${cards}</div>`;
  }

  function renderModal() {
    if (state.modalDiagramKey) {
      const d = DIAGRAMS[state.modalDiagramKey];
      if (!d) return "";
      return `
        <div class="modal-backdrop" id="modal-backdrop" role="dialog" aria-modal="true">
          <div class="modal-window">
            <div class="modal-header">
              <div style="min-width:0">
                <h3 class="display-font" style="margin:0;font-size:17px;line-height:1.25">${esc(d.title)}</h3>
              </div>
              <button class="btn" id="modal-close-btn" aria-label="Закрыть">${ICONS.close} <span class="desktop-only">Esc</span></button>
            </div>
            <div class="modal-body">
              <div class="diagram-modal-frame">${d.svg}</div>
              <p class="diagram-caption">${esc(d.caption)}</p>
            </div>
          </div>
        </div>
      `;
    }

    if (!state.modalTermId) return "";
    const term = TERMS.find(t => t.id === state.modalTermId);
    if (!term) return "";

    const formulasHtml = (term.formulas || []).map(f => `
      <div class="formula-box">
        <div class="formula-expr tabular">${f.expr}</div>
        <div class="formula-right"><span>${f.legend || f.desc || ""}</span>${f.units ? `<span class="unit-tag">${f.units}</span>` : ""}</div>
      </div>
    `).join("");

    return `
      <div class="modal-backdrop" id="modal-backdrop" role="dialog" aria-modal="true">
        <div class="modal-window">
          <div class="modal-header">
            <div style="display:flex;align-items:center;gap:10px">
              <span class="term-num tabular">Допуск ${pad2(term.id)}</span>
              <span class="term-source mono">${sourceText(term.source)}</span>
            </div>
            <button class="btn" id="modal-close-btn" aria-label="Закрыть">${ICONS.close} <span class="desktop-only">Esc</span></button>
          </div>
          <div class="modal-body">
            <h3 class="display-font" style="margin:0 0 10px 0;font-size:20px">${esc(term.title)}</h3>
            <p style="margin:0 0 10px 0">${term.definition}</p>
            ${term.physicalMeaning ? `<p class="term-meaning" style="margin:0 0 10px 0"><strong>Физический смысл:</strong> ${term.physicalMeaning}</p>` : ""}
            ${formulasHtml ? `<div class="formula-list">${formulasHtml}</div>` : ""}
            ${(term.details || []).length ? `<ul style="margin:12px 0 0 0;padding-left:20px">${term.details.map(d => `<li>${d}</li>`).join("")}</ul>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  function render() {
    const root = document.getElementById("app");
    const activeEl = document.activeElement;
    const isSearchFocused = activeEl && activeEl.id === "global-search";
    const selStart = isSearchFocused ? activeEl.selectionStart : null;

    const mainHtml = state.view === "tickets" ? renderTicketsView() : renderDopuskView();

    root.innerHTML = `
      <div class="app-shell">
        ${renderTopBar()}
        <main>${mainHtml}</main>
      </div>
      ${renderModal()}
    `;

    document.body.style.overflow = (state.modalTermId || state.modalDiagramKey) ? "hidden" : "";

    bindEvents();

    if (isSearchFocused) {
      const inp = document.getElementById("global-search");
      if (inp) {
        inp.focus();
        if (selStart !== null) inp.setSelectionRange(selStart, selStart);
      }
    }
  }

  function clearSearchQuery() {
    state.query = "";
    const inp = document.getElementById("global-search");
    if (inp) inp.value = "";
    updateSearchUI();
  }

  function bindSearchResultEvents() {
    const clearTop = document.getElementById("clear-search-top");
    if (clearTop) clearTop.addEventListener("click", clearSearchQuery);
    const clearBtn = document.getElementById("clear-search-btn");
    if (clearBtn) clearBtn.addEventListener("click", clearSearchQuery);

    document.querySelectorAll("[data-hit-type]").forEach(btn => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-hit-type");
        const id = Number(btn.getAttribute("data-hit-id"));
        if (type === "ticket") {
          state.view = "tickets";
          state.ticketId = id;
          state.query = "";
          state.modalTermId = null;
          state.modalDiagramKey = null;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          state.modalDiagramKey = null;
          state.modalTermId = id;
          render();
        }
      });
    });
  }

  function updateSearchUI() {
    const actionSlot = document.getElementById("search-action-slot");
    if (actionSlot) actionSlot.innerHTML = renderSearchActionHtml(state.query);
    const resultsSlot = document.getElementById("search-results-slot");
    if (resultsSlot) resultsSlot.innerHTML = renderSearchResultsHtml(state.query);
    bindSearchResultEvents();
  }

  function bindEvents() {
    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
        render();
      });
    }

    document.querySelectorAll("[data-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.view = btn.getAttribute("data-view");
        render();
      });
    });

    const searchInp = document.getElementById("global-search");
    if (searchInp) {
      searchInp.addEventListener("input", e => {
        state.query = e.target.value;
        updateSearchUI();
      });
    }

    bindSearchResultEvents();

    document.querySelectorAll("[data-select-ticket]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.ticketId = Number(btn.getAttribute("data-select-ticket"));
        state.mobileSidebarOpen = false;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const toggleSidebar = document.getElementById("toggle-mobile-sidebar");
    if (toggleSidebar) {
      toggleSidebar.addEventListener("click", () => {
        state.mobileSidebarOpen = !state.mobileSidebarOpen;
        render();
      });
    }

    document.querySelectorAll("[data-open-term]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.modalDiagramKey = null;
        state.modalTermId = Number(btn.getAttribute("data-open-term"));
        render();
      });
    });

    document.querySelectorAll("[data-open-diagram]").forEach(el => {
      const openDiagram = () => {
        state.modalTermId = null;
        state.modalDiagramKey = el.getAttribute("data-open-diagram");
        render();
      };
      el.addEventListener("click", openDiagram);
      el.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDiagram();
        }
      });
    });

    document.querySelectorAll("[data-goto-ticket]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.view = "tickets";
        state.ticketId = Number(btn.getAttribute("data-goto-ticket"));
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    const closeModal = () => {
      state.modalTermId = null;
      state.modalDiagramKey = null;
      render();
    };
    const closeModalBtn = document.getElementById("modal-close-btn");
    if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
    const backdrop = document.getElementById("modal-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", e => {
        if (e.target.id === "modal-backdrop") closeModal();
      });
    }
  }

  document.addEventListener("keydown", e => {
    const inInput = document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA");
    if (e.key === "Escape") {
      if (state.modalTermId || state.modalDiagramKey) {
        state.modalTermId = null;
        state.modalDiagramKey = null;
        render();
        return;
      }
      if (state.query) {
        clearSearchQuery();
        return;
      }
    }
    if (e.key === "/" && !inInput && !state.modalTermId && !state.modalDiagramKey) {
      e.preventDefault();
      const inp = document.getElementById("global-search");
      if (inp) inp.focus();
    }
  });

  render();
})();
