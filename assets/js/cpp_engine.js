// cpp_engine.js — C++ 60-Gun Muzfredati UI Motoru
// Veri: cpp_data_1.js (gun 1-20) + cpp_data_2.js (21-40) + cpp_data_3.js (41-60)

'use strict';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TUM DERSLERI BIRLESTIR
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
const cppAllLessons = [
  ...(typeof cppLessons1 !== 'undefined' ? cppLessons1 : []),
  ...(typeof cppLessons2 !== 'undefined' ? cppLessons2 : []),
  ...(typeof cppLessons3 !== 'undefined' ? cppLessons3 : []),
];

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DURUM
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
let cppState = {
  currentLesson: null,
  activeTab: 'theory',
  completedDays: JSON.parse(localStorage.getItem('cpp_completed') || '[]'),
  searchTerm: '',
  filterModule: 0,
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// KART GRID OLUSTURUCU
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function buildCppGrid(container, lessons) {
  if (!container) return;
  container.innerHTML = '';

  const filtered = lessons.filter(d => {
    const search = cppState.searchTerm.toLowerCase();
    const matchSearch = !search ||
      d.title.toLowerCase().includes(search) ||
      d.tags.join(' ').toLowerCase().includes(search) ||
      d.purpose.toLowerCase().includes(search);
    const matchModule = !cppState.filterModule || d.module === cppState.filterModule;
    return matchSearch && matchModule;
  });

  const modules = [...new Set(filtered.map(d => d.module))];
  const moduleColors = {
    1:'#3b82f6', 2:'#8b5cf6', 3:'#10b981',
    4:'#f59e0b', 5:'#ef4444', 6:'#06b6d4'
  };

  modules.forEach(mod => {
    const modLessons = filtered.filter(d => d.module === mod);
    if (!modLessons.length) return;
    const modName = modLessons[0].moduleName;
    const color = moduleColors[mod] || '#6b7280';

    const section = document.createElement('div');
    section.style.cssText = 'margin-bottom:32px';

    const header = document.createElement('div');
    header.style.cssText = `display:flex;align-items:center;gap:12px;margin-bottom:16px;
      border-bottom:2px solid ${color}44;padding-bottom:10px`;
    header.innerHTML = `
      <div style="background:${color};color:#fff;padding:4px 14px;border-radius:20px;
        font-size:.78rem;font-weight:700">MOD ${mod}</div>
      <h3 style="color:${color};font-size:1rem;margin:0">${modName}</h3>
      <span style="color:#4b5563;font-size:.8rem;margin-left:auto">${modLessons.length} ders</span>`;
    section.appendChild(header);

    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px';

    modLessons.forEach(d => {
      const done = cppState.completedDays.includes(d.day);
      const card = document.createElement('div');
      card.className = 'cpp-day-card';
      card.style.cssText = `
        background:${done ? color+'15' : 'rgba(255,255,255,.03)'};
        border:1.5px solid ${done ? color+'66' : 'rgba(255,255,255,.08)'};
        border-radius:14px;padding:18px;cursor:pointer;
        transition:all .25s;position:relative;`;
      card.innerHTML = `
        ${done ? `<div style="position:absolute;top:10px;right:10px;color:${color};font-size:1rem">&#10003;</div>` : ''}
        <div style="background:${color};color:#000;font-weight:800;font-size:.72rem;
          padding:3px 10px;border-radius:20px;display:inline-block;margin-bottom:10px">
          GUN ${d.day}
        </div>
        <div style="font-size:.82rem;font-weight:700;color:#f1f5f9;line-height:1.4;margin-bottom:10px">
          ${d.title.replace(/^Gun \d+: /, '')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:4px">
          ${d.tags.slice(0,3).map(t =>
            `<span style="background:rgba(255,255,255,.06);color:#94a3b8;
              padding:1px 7px;border-radius:8px;font-size:.68rem">${t}</span>`
          ).join('')}
        </div>`;
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-4px)';
        card.style.boxShadow = `0 8px 24px ${color}33`;
        card.style.borderColor = color + '99';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.boxShadow = '';
        card.style.borderColor = done ? color+'66' : 'rgba(255,255,255,.08)';
      });
      card.onclick = () => openCppModal(d);
      grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });

  if (!filtered.length) {
    container.innerHTML = `<div style="text-align:center;padding:60px;color:#4b5563">
      Arama sonucu bulunamadi: "<em>${cppState.searchTerm}</em>"</div>`;
  }
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// MODAL ACMA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function openCppModal(lesson) {
  cppState.currentLesson = lesson;
  cppState.activeTab = 'theory';

  const modal = document.getElementById('cppModal');
  if (!modal) return;

  const mod = lesson.module;
  const colors = ['','#3b82f6','#8b5cf6','#10b981','#f59e0b','#ef4444','#06b6d4'];
  const color = colors[mod] || '#3b82f6';

  // Baslik
  document.getElementById('cppModalTitle').textContent = lesson.title;
  document.getElementById('cppModalMod').textContent = `Modul ${mod}: ${lesson.moduleName}`;
  document.getElementById('cppModalMod').style.color = color;
  document.getElementById('cppModalPos').textContent = lesson.dailyPosition;

  // Etiketler
  document.getElementById('cppModalTags').innerHTML = lesson.tagsHtml;

  // Amac
  document.getElementById('cppModalPurpose').textContent = lesson.purpose;

  // Formul
  document.getElementById('cppModalFormula').innerHTML =
    `<pre style="margin:0;white-space:pre-wrap;word-break:break-all;color:#c4b5fd;font-family:'JetBrains Mono',monospace;font-size:.85rem">${escHtml(lesson.formula).replace(/\\n/g,'\n')}</pre>`;

  // Sema
  document.getElementById('cppModalSchema').innerHTML = lesson.schema || '<p style="color:#4b5563">Sema mevcut degil</p>';

  // Kullanim alanlari
  document.getElementById('cppModalUses').innerHTML = lesson.usesHtml;

  // Teori
  document.getElementById('cppModalTheory').innerHTML = lesson.theory;

  // Pratik
  document.getElementById('cppCodeInst').textContent = lesson.practice.instruction;
  document.getElementById('cppCodeEditor').value = lesson.practice.initialCode;
  document.getElementById('cppCodeFeedback').className = 'cpp-feedback';
  document.getElementById('cppCodeFeedback').textContent = '';

  // Quiz
  buildCppQuiz(lesson.quiz);

  // Renk sekmeleri
  document.querySelectorAll('#cppModal .cpp-tab').forEach(t => {
    t.style.setProperty('--tab-color', color);
  });

  modal.style.borderTopColor = color;
  cppShowTab('theory');
  document.getElementById('cppModalOverlay').classList.remove('hidden');

  // Tamamlanma durumu
  const done = cppState.completedDays.includes(lesson.day);
  const doneBtn = document.getElementById('cppMarkDone');
  if (doneBtn) {
    doneBtn.textContent = done ? 'Tamamlandi ✓' : 'Tamam olarak isaretle';
    doneBtn.style.background = done ? '#10b981' : color;
  }
}

function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// SEKME YONETIMI
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function cppShowTab(tab) {
  cppState.activeTab = tab;
  const tabs = ['theory','schema','uses','code','quiz'];
  tabs.forEach(t => {
    const el = document.getElementById('cppTab_' + t);
    const btn = document.querySelector(`.cpp-tab[data-tab="${t}"]`);
    if (el) el.style.display = t === tab ? 'block' : 'none';
    if (btn) {
      btn.classList.toggle('active', t === tab);
    }
  });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// QUIZ
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function buildCppQuiz(quiz) {
  document.getElementById('cppQuizQ').textContent = quiz.question;
  const opts = document.getElementById('cppQuizOpts');
  opts.innerHTML = '';
  const fb = document.getElementById('cppQuizFeedback');
  fb.className = 'cpp-feedback';
  fb.textContent = '';

  quiz.options.forEach((opt, i) => {
    const btn = document.createElement('div');
    btn.className = 'cpp-quiz-opt';
    btn.innerHTML = `<span style="background:rgba(255,255,255,.1);padding:2px 8px;border-radius:6px;margin-right:8px;font-size:.8rem">${String.fromCharCode(65+i)}</span>${opt}`;
    btn.onclick = () => {
      Array.from(opts.children).forEach(c => c.onclick = null);
      if (i === quiz.correctAnswer) {
        btn.classList.add('correct');
        fb.className = 'cpp-feedback cpp-feedback-ok';
        fb.innerHTML = '<strong>Dogru!</strong> ' + (quiz.explanation || '');
      } else {
        btn.classList.add('wrong');
        opts.children[quiz.correctAnswer].classList.add('correct');
        fb.className = 'cpp-feedback cpp-feedback-err';
        fb.innerHTML = '<strong>Yanlis.</strong> ' + (quiz.explanation || '');
      }
    };
    opts.appendChild(btn);
  });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// KOD KONTROLU
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function cppCheckCode() {
  const lesson = cppState.currentLesson;
  if (!lesson) return;
  const code = document.getElementById('cppCodeEditor').value;
  const norm = code.replace(/\s+/g, '').toLowerCase();
  const ok = lesson.practice.correctAnswers.some(a =>
    norm.includes(a.replace(/\s+/g, '').toLowerCase())
  );
  const fb = document.getElementById('cppCodeFeedback');
  if (ok) {
    fb.className = 'cpp-feedback cpp-feedback-ok';
    fb.textContent = 'Dogru! Kodunuz gecerli bir cevap iceriyor.';
  } else {
    fb.className = 'cpp-feedback cpp-feedback-err';
    fb.textContent = 'Henuz dogru degil. Ipucu: ' + lesson.practice.hint;
  }
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// TAMAMLANMA ISARETLEME
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function cppMarkDone() {
  const d = cppState.currentLesson;
  if (!d) return;
  if (!cppState.completedDays.includes(d.day)) {
    cppState.completedDays.push(d.day);
    localStorage.setItem('cpp_completed', JSON.stringify(cppState.completedDays));
  }
  const doneBtn = document.getElementById('cppMarkDone');
  if (doneBtn) { doneBtn.textContent = 'Tamamlandi ✓'; doneBtn.style.background = '#10b981'; }
  updateCppProgress();
  const grid = document.getElementById('cppDayGrid');
  if (grid) buildCppGrid(grid, cppAllLessons);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ILERLEME GOSTERGESI
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function updateCppProgress() {
  const n = cppState.completedDays.length;
  const total = cppAllLessons.length;
  const el = document.getElementById('cppProgressText');
  const bar = document.getElementById('cppProgressBar');
  if (el) el.textContent = `${n} / ${total} gun tamamlandi`;
  if (bar) bar.style.width = `${(n / Math.max(total, 1)) * 100}%`;
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// ARAMA
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function cppSearch(term) {
  cppState.searchTerm = term;
  const grid = document.getElementById('cppDayGrid');
  if (grid) buildCppGrid(grid, cppAllLessons);
}

function cppFilterModule(mod) {
  cppState.filterModule = parseInt(mod) || 0;
  const grid = document.getElementById('cppDayGrid');
  if (grid) buildCppGrid(grid, cppAllLessons);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// KLAVYE
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const ov = document.getElementById('cppModalOverlay');
    if (ov) ov.classList.add('hidden');
  }
});

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// BASLAT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
function initCppEngine() {
  const grid = document.getElementById('cppDayGrid');
  if (grid && cppAllLessons.length) {
    buildCppGrid(grid, cppAllLessons);
    updateCppProgress();
  }

  const closeBtn = document.getElementById('cppModalClose');
  if (closeBtn) closeBtn.onclick = () =>
    document.getElementById('cppModalOverlay').classList.add('hidden');

  const overlay = document.getElementById('cppModalOverlay');
  if (overlay) overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.add('hidden');
  });
}

// DOMContentLoaded sonrasi calistir
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCppEngine);
} else {
  initCppEngine();
}
