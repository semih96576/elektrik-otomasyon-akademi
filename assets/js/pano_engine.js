/* ═══════════════════════════════════════════════════════
   PANO PRO ENGINE v3
   - Supports both mod.days and mod.pages arrays
   - Tag chips, simulation sections, quiz blocks
   - Progress tracking via localStorage
   - Loader hide, progress bar update
═══════════════════════════════════════════════════════ */

const PanoApp = {
  modules: [],          // pushed by data files
  currentId: null,
  completed: new Set(JSON.parse(localStorage.getItem('pano_done') || '[]')),

  // ── INIT ──────────────────────────────────────────────
  init() {
    this.renderSidebar();
    this.updateProgress();
    // Open first item
    const first = this._firstItem();
    if (first) this.loadItem(first.id);
    // Hide loader
    const loader = document.getElementById('loader');
    if (loader) { loader.classList.add('hidden'); setTimeout(() => loader.remove(), 500); }
  },

  _firstItem() {
    for (const mod of this.modules) {
      const arr = mod.days || mod.pages || [];
      if (arr.length > 0) return arr[0];
    }
    return null;
  },

  _findItem(id) {
    for (const mod of this.modules) {
      const arr = mod.days || mod.pages || [];
      const found = arr.find(d => d.id === id);
      if (found) return found;
    }
    return null;
  },

  _totalItems() {
    return this.modules.reduce((s, m) => s + ((m.days || m.pages || []).length), 0);
  },

  // ── SIDEBAR ──────────────────────────────────────────
  renderSidebar() {
    const nav = document.getElementById('module-nav');
    if (!nav) return;
    nav.innerHTML = '';

    this.modules.forEach(mod => {
      const catEl = document.createElement('div');
      catEl.className = 'nav-category';
      catEl.textContent = mod.category || 'Modül';
      nav.appendChild(catEl);

      const arr = mod.days || mod.pages || [];
      arr.forEach(item => {
        const btn = document.createElement('button');
        btn.className = 'nav-btn' + (this.completed.has(item.id) ? ' done' : '');
        btn.id = 'nav-' + item.id;
        btn.innerHTML = `<span style="font-size:1.1rem">${item.icon || '📄'}</span><span>${item.title}</span>`;
        btn.onclick = () => this.loadItem(item.id);
        nav.appendChild(btn);
      });
    });
  },

  // ── PROGRESS ─────────────────────────────────────────
  updateProgress() {
    const total = this._totalItems();
    const done  = this.completed.size;
    const pct   = total > 0 ? Math.round((done / total) * 100) : 0;
    const label = document.getElementById('progLabel');
    const bar   = document.getElementById('progBar');
    if (label) label.textContent = `İlerleme: ${done} / ${total} ders (${pct}%)`;
    if (bar)   bar.style.width = pct + '%';
  },

  markDone(id) {
    this.completed.add(id);
    localStorage.setItem('pano_done', JSON.stringify([...this.completed]));
    const btn = document.getElementById('nav-' + id);
    if (btn) btn.classList.add('done');
    const markBtn = document.getElementById('markDoneBtn');
    if (markBtn) { markBtn.textContent = '✓ Tamamlandı'; markBtn.classList.add('done-state'); }
    this.updateProgress();
  },

  // ── LOAD ITEM ────────────────────────────────────────
  loadItem(id) {
    // set nav active
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const activeBtn = document.getElementById('nav-' + id);
    if (activeBtn) activeBtn.classList.add('active');

    const item = this._findItem(id);
    if (!item) return;
    this.currentId = id;

    const area = document.getElementById('content-area');
    if (!area) return;
    area.style.opacity = '0';

    setTimeout(() => {
      area.innerHTML = this._renderItem(item);
      // Run onLoad hook if present
      if (typeof item.onLoad === 'function') setTimeout(() => item.onLoad(), 100);
      area.style.opacity = '1';
      area.style.transition = 'opacity 0.35s';
      // scroll to top
      const mainEl = document.querySelector('.main-content');
      if (mainEl) mainEl.scrollTop = 0;
    }, 180);
  },

  // ── RENDER ITEM ──────────────────────────────────────
  _renderItem(item) {
    const isDone = this.completed.has(item.id);

    // Tags row
    const tagsHtml = this._renderTags(item.tags);

    // Simulation section
    const simHtml = item.simulation ? `
      <div class="sim-section">
        <div class="sim-section-head">
          <span style="font-size:1.3rem">🔬</span>
          <h3>${item.simulation.title || 'İnteraktif Simülasyon'}</h3>
        </div>
        <div class="sim-section-body">${item.simulation.html}</div>
      </div>` : '';

    // Quiz block
    const quizHtml = item.quiz ? this._renderQuiz(item.quiz, item.id) : '';

    // Mark done button
    const btnHtml = isDone
      ? `<button class="mark-done-btn done-state" id="markDoneBtn">✓ Tamamlandı</button>`
      : `<button class="mark-done-btn" id="markDoneBtn" onclick="PanoApp.markDone('${item.id}')">✅ Dersi Tamamla</button>`;

    return `
      <div class="content-header">
        <div class="badge">${item.badge || ''}</div>
        <h1 class="page-title">${item.title}</h1>
        <p class="page-desc">${item.description || ''}</p>
        ${tagsHtml}
      </div>
      <div class="content-body">
        ${item.content || ''}
        ${simHtml}
        ${quizHtml}
        ${btnHtml}
      </div>`;
  },

  // ── TAGS ─────────────────────────────────────────────
  _renderTags(tags) {
    if (!tags || tags.length === 0) return '';
    const colors = ['blue','green','amber','purple','red'];
    const chips = tags.map((t, i) =>
      `<span class="tag-chip ${colors[i % colors.length]}">${t}</span>`
    ).join('');
    return `<div class="tags-row">${chips}</div>`;
  },

  // ── QUIZ ─────────────────────────────────────────────
  _renderQuiz(quiz, itemId) {
    const opts = quiz.options.map((o, i) =>
      `<div class="quiz-opt" onclick="PanoApp.answerQuiz(this,${i},${quiz.correct},'q_${itemId}')">${o}</div>`
    ).join('');
    return `
      <div class="quiz-block">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:16px">
          <span style="font-size:1.4rem">🧠</span>
          <strong style="color:#a78bfa;font-size:0.95rem">Bilgi Kontrolü</strong>
        </div>
        <div class="quiz-question">${quiz.question}</div>
        <div class="quiz-options" id="q_${itemId}">${opts}</div>
        <div class="quiz-exp" id="qexp_${itemId}">${quiz.explanation || ''}</div>
      </div>`;
  },

  answerQuiz(el, chosen, correct, containerId) {
    const container = document.getElementById(containerId);
    if (!container || container.dataset.answered) return;
    container.dataset.answered = '1';
    Array.from(container.children).forEach((c, i) => {
      c.onclick = null;
      if (i === correct) c.classList.add('correct');
      else if (i === chosen) c.classList.add('wrong');
    });
    const expEl = document.getElementById('qexp_' + containerId.slice(2));
    if (expEl) expEl.classList.add('show');
  },

  // ── TAB SWITCH (used in content HTML) ───────────────
  switchTab(groupId, tabId) {
    const group = document.getElementById(groupId);
    if (!group) return;
    const tabsEl = group.previousElementSibling;
    if (tabsEl) tabsEl.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    if (event && event.target) event.target.classList.add('active');
    group.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    const target = document.getElementById(tabId);
    if (target) target.classList.add('active');
  }
};

// ── BOOT ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => PanoApp.init(), 400);
});
