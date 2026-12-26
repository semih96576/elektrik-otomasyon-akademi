// EEM 30 Günlük Akademi Mantığı

const elements = {
  roadmapContainer: document.getElementById('roadmapScreen'),
  currentProgress: document.getElementById('currentProgress'),
  btnReset: document.getElementById('btnReset'),
  
  // Lesson Modal
  lessonModal: document.getElementById('lessonModal'),
  closeModal: document.getElementById('closeModal'),
  lessonTitle: document.getElementById('lessonTitle'),
  lessonRealLife: document.getElementById('lessonRealLife'),
  lessonContent: document.getElementById('lessonContent'),
  
  // Practice UI
  practiceQuiz: document.getElementById('practiceQuiz'),
  lessonQuizQuestion: document.getElementById('lessonQuizQuestion'),
  lessonQuizOptions: document.getElementById('lessonQuizOptions'),
  
  practiceCode: document.getElementById('practiceCode'),
  codeInstruction: document.getElementById('codeInstruction'),
  codeEditor: document.getElementById('codeEditor'),
  btnRunCode: document.getElementById('btnRunCode'),
  
  lessonFeedback: document.getElementById('lessonFeedback'),
  btnFinishDay: document.getElementById('btnFinishDay'),
  
  // Review System
  reviewScreen: document.getElementById('reviewScreen'),
  reviewQuestionText: document.getElementById('reviewQuestionText'),
  reviewOptions: document.getElementById('reviewOptions'),
  reviewFeedback: document.getElementById('reviewFeedback'),
  btnReviewNext: document.getElementById('btnReviewNext')
};

let state = {
  progress: parseInt(localStorage.getItem('eem_30_progress_v2')) || 1,
  currentDayOpened: 1, // Which day is currently being viewed
  practicePassed: false,
  reviewPassed: false,
  currentPracticeData: null
};

function init() {
  updateUI();
  
  elements.closeModal.addEventListener('click', () => {
    elements.lessonModal.classList.add('hidden');
  });
  
  elements.btnReset.addEventListener('click', () => {
    if(confirm("Tüm ilerlemeniz silinecek. Emin misiniz?")) {
      localStorage.setItem('eem_30_progress_v2', 1);
      state.progress = 1;
      updateUI();
    }
  });

  elements.btnRunCode.addEventListener('click', checkCodeAnswer);
}

function updateUI() {
  elements.currentProgress.textContent = state.progress;
  elements.roadmapContainer.innerHTML = '';
  
  eemCurriculum.forEach(dayData => {
    const isLocked = dayData.day > state.progress;
    const isCompleted = dayData.day < state.progress;
    
    const card = document.createElement('div');
    card.className = `day-card ${isLocked ? 'locked' : 'unlocked'} ${isCompleted ? 'completed' : ''}`;
    
    card.innerHTML = `
      <div class="day-badge">Gün ${dayData.day}</div>
      <div class="module-badge">Modül ${dayData.module}</div>
      <h3>${dayData.title}</h3>
    `;
    
    if (!isLocked) {
      card.addEventListener('click', () => handleDayClick(dayData.day));
    } else {
      card.addEventListener('click', () => alert(`Önce Gün ${dayData.day - 1} eğitimini tamamlamalısınız!`));
    }
    
    elements.roadmapContainer.appendChild(card);
  });
}

function handleDayClick(dayNum) {
  state.currentDayOpened = dayNum;
  state.practicePassed = false;
  state.reviewPassed = false;
  
  // Yeni bir güne ilk defa giriyorsa (ve gün 1 değilse), tekrar (review) yap!
  if (dayNum === state.progress && state.progress > 1) {
    startReview();
  } else {
    openLessonModal(dayNum);
  }
}

// --- REPETITION (TEKRAR) SİSTEMİ ---
function startReview() {
  // Sadece quiz tipi olan eski günlerden rastgele soru seç
  const oldDaysWithQuiz = eemCurriculum.filter(d => d.day < state.progress && d.practice.type === 'quiz');
  
  if (oldDaysWithQuiz.length === 0) {
    // Eğer önceden quiz yoksa (hepsi koddur vs) direkt geç
    openLessonModal(state.currentDayOpened);
    return;
  }
  
  const randomIndex = Math.floor(Math.random() * oldDaysWithQuiz.length);
  const oldDay = oldDaysWithQuiz[randomIndex];
  
  elements.roadmapContainer.classList.add('hidden');
  elements.reviewScreen.classList.remove('hidden');
  
  elements.reviewQuestionText.textContent = `Gün ${oldDay.day} Hatırlatması: ${oldDay.practice.q}`;
  elements.reviewOptions.innerHTML = '';
  elements.reviewFeedback.className = 'feedback';
  elements.reviewFeedback.style.display = ''; // CSS class çalışması için inline stil silindi
  elements.btnReviewNext.classList.add('hidden');
  
  oldDay.practice.options.forEach((opt, idx) => {
    const btn = document.createElement('div');
    btn.className = 'quiz-option';
    btn.textContent = opt;
    btn.onclick = () => checkReviewAnswer(idx, oldDay.practice.a, btn);
    elements.reviewOptions.appendChild(btn);
  });
}

function checkReviewAnswer(selected, correct, btn) {
  if (state.reviewPassed) return;
  
  Array.from(elements.reviewOptions.children).forEach(c => c.classList.remove('correct', 'wrong'));
  
  if (selected === correct) {
    btn.classList.add('correct');
    elements.reviewFeedback.textContent = "Harika! Bilgiler taze. Yeni derse geçebilirsin.";
    elements.reviewFeedback.className = 'feedback success';
    state.reviewPassed = true;
    elements.btnReviewNext.classList.remove('hidden');
    elements.btnReviewNext.onclick = () => {
      elements.reviewScreen.classList.add('hidden');
      elements.roadmapContainer.classList.remove('hidden');
      openLessonModal(state.currentDayOpened);
    };
  } else {
    btn.classList.add('wrong');
    elements.reviewFeedback.textContent = "Yanlış hatırladın, tekrar düşün.";
    elements.reviewFeedback.className = 'feedback error';
  }
}

// --- DERS MODALI ---
function openLessonModal(dayNum) {
  const dayData = eemCurriculum[dayNum - 1]; // 0 indexli
  state.currentPracticeData = dayData.practice;
  
  elements.lessonTitle.textContent = `Gün ${dayData.day}: ${dayData.title}`;
  elements.lessonRealLife.textContent = dayData.realLife;
  elements.lessonContent.innerHTML = dayData.content;
  
  // Reset UI
  elements.lessonFeedback.className = 'feedback';
  elements.lessonFeedback.style.display = ''; // Inline stili temizle ki CSS classları (block) çalışabilsin
  elements.btnFinishDay.classList.add('hidden');
  elements.practiceQuiz.classList.add('hidden');
  elements.practiceCode.classList.add('hidden');
  
  if (dayData.practice.type === 'quiz') {
    elements.practiceQuiz.classList.remove('hidden');
    elements.lessonQuizQuestion.textContent = dayData.practice.q;
    elements.lessonQuizOptions.innerHTML = '';
    
    dayData.practice.options.forEach((opt, idx) => {
      const btn = document.createElement('div');
      btn.className = 'quiz-option';
      btn.textContent = opt;
      btn.onclick = () => checkQuizAnswer(idx, dayData.practice.a, btn, dayData.day);
      elements.lessonQuizOptions.appendChild(btn);
    });
  } else if (dayData.practice.type === 'code') {
    elements.practiceCode.classList.remove('hidden');
    elements.codeInstruction.textContent = dayData.practice.instruction;
    elements.codeEditor.value = dayData.practice.initialCode;
  }
  
  elements.lessonModal.classList.remove('hidden');
}

function checkQuizAnswer(selected, correct, btn, dayNum) {
  if (state.practicePassed && dayNum === state.progress) return; 
  
  Array.from(elements.lessonQuizOptions.children).forEach(c => c.classList.remove('correct', 'wrong'));
  
  if (selected === correct) {
    btn.classList.add('correct');
    successFeedback(dayNum);
  } else {
    btn.classList.add('wrong');
    errorFeedback("Yanlış cevap, tekrar dene.");
  }
}

function checkCodeAnswer() {
  if (!state.currentPracticeData || state.currentPracticeData.type !== 'code') return;
  
  const userCode = elements.codeEditor.value;
  // Basit bir kod doğrulama (boşlukları silip karşılaştırma)
  const normalizedUser = userCode.replace(/\s+/g, '').toLowerCase();
  
  let isCorrect = false;
  state.currentPracticeData.correctAnswers.forEach(ans => {
    const normalizedAns = ans.replace(/\s+/g, '').toLowerCase();
    if (normalizedUser.includes(normalizedAns)) {
      isCorrect = true;
    }
  });

  if (isCorrect) {
    successFeedback(state.currentDayOpened);
  } else {
    errorFeedback("Hatalı kod. İpucu: " + state.currentPracticeData.hint);
  }
}

function successFeedback(dayNum) {
  elements.lessonFeedback.textContent = "Tebrikler! Pratiği başarıyla tamamladınız.";
  elements.lessonFeedback.className = 'feedback success';
  
  if (dayNum === state.progress) {
    state.practicePassed = true;
    elements.btnFinishDay.classList.remove('hidden');
    elements.btnFinishDay.onclick = completeDay;
  }
}

function errorFeedback(msg) {
  elements.lessonFeedback.textContent = msg;
  elements.lessonFeedback.className = 'feedback error';
}

function completeDay() {
  if (state.progress < eemCurriculum.length) {
    state.progress++;
    localStorage.setItem('eem_30_progress_v2', state.progress);
    updateUI();
  } else {
    alert("TEBRİKLER! Tüm akademiyi tamamladınız!");
  }
  elements.lessonModal.classList.add('hidden');
}

init();
