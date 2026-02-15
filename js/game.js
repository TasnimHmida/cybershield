/**
 * CyberShield TN - Scam Hunter Game
 */

let gameState = {
  currentQuestion: 0,
  score: 0,
  timer: null,
  timeLeft: 30,
  questions: [],
};

const GAME_CONFIG = {
  questionsPerGame: 10,
  timePerQuestion: 30,
};

function getQuestionEmoji(type) {
  const emojis = {
    domain: '🌐',
    password: '🔐',
    phishing: '🎣',
    scam: '💰',
    otp: '📱',
    marketplace: '🛒',
    email: '📧',
    security: '🛡️',
    url: '🔗',
  };
  return emojis[type] || '❓';
}

function startGame() {
  const questions = typeof GAME_QUESTIONS !== 'undefined' ? GAME_QUESTIONS : [];
  gameState = {
    currentQuestion: 0,
    score: 0,
    timer: null,
    timeLeft: GAME_CONFIG.timePerQuestion,
    questions: shuffleArray([...questions]).slice(0, GAME_CONFIG.questionsPerGame),
  };

  document.getElementById('game-start-screen').classList.add('hidden');
  document.getElementById('game-result-screen').classList.add('hidden');
  document.getElementById('game-question-screen').classList.remove('hidden');

  showGameQuestion();
  startGameTimer();
}

function showGameQuestion() {
  const q = gameState.questions[gameState.currentQuestion];
  document.getElementById('game-question-num').textContent = `${gameState.currentQuestion + 1}/${gameState.questions.length}`;
  document.getElementById('game-score').textContent = gameState.score;

  const optionsHTML = q.options
    .map(
      (opt, i) => `
    <button onclick="answerQuestion(${i})" class="game-option w-full p-4 bg-white border-2 border-gray-200 rounded-xl text-right hover:border-cyber-blue hover:bg-blue-50 transition-all">
      ${opt}
    </button>
  `
    )
    .join('');

  document.getElementById('game-question-content').innerHTML = `
    <div class="text-center mb-6">
      <span class="text-4xl">${getQuestionEmoji(q.type)}</span>
    </div>
    <h3 class="text-xl font-bold text-cyber-dark text-center mb-6">${q.question}</h3>
    <div class="space-y-3" id="game-options">
      ${optionsHTML}
    </div>
  `;
}

function answerQuestion(index) {
  clearInterval(gameState.timer);

  const q = gameState.questions[gameState.currentQuestion];
  const isCorrect = index === q.correct;

  const options = document.querySelectorAll('.game-option');
  options.forEach((opt, i) => {
    opt.disabled = true;
    if (i === q.correct) {
      opt.classList.add('border-green-500', 'bg-green-50');
    } else if (i === index && !isCorrect) {
      opt.classList.add('border-red-500', 'bg-red-50', 'shake');
    }
  });

  if (isCorrect) {
    gameState.score += 10;
    document.getElementById('game-score').textContent = gameState.score;
  }

  setTimeout(() => {
    const explanationDiv = document.createElement('div');
    explanationDiv.className = `mt-4 p-4 rounded-xl ${isCorrect ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'} slide-in`;
    explanationDiv.innerHTML = `
      <p class="font-bold mb-1">${isCorrect ? '✅ صحيح!' : '❌ خطأ!'}</p>
      <p class="text-sm">${q.explanation}</p>
    `;
    const optionsContainer = document.getElementById('game-options');
    if (optionsContainer) optionsContainer.appendChild(explanationDiv);
  }, 300);

  setTimeout(() => {
    gameState.currentQuestion++;
    if (gameState.currentQuestion < gameState.questions.length) {
      gameState.timeLeft = GAME_CONFIG.timePerQuestion;
      showGameQuestion();
      startGameTimer();
    } else {
      endGame();
    }
  }, 2500);
}

function startGameTimer() {
  gameState.timeLeft = GAME_CONFIG.timePerQuestion;
  document.getElementById('game-timer').textContent = gameState.timeLeft;

  gameState.timer = setInterval(() => {
    gameState.timeLeft--;
    const timerEl = document.getElementById('game-timer');
    timerEl.textContent = gameState.timeLeft;

    if (gameState.timeLeft <= 5) {
      timerEl.classList.add('text-red-500');
    } else {
      timerEl.classList.remove('text-red-500');
    }

    if (gameState.timeLeft <= 0) {
      clearInterval(gameState.timer);
      answerQuestion(-1);
    }
  }, 1000);
}

function endGame() {
  document.getElementById('game-question-screen').classList.add('hidden');
  document.getElementById('game-result-screen').classList.remove('hidden');

  const score = gameState.score;
  let icon, title, message;

  if (score >= 90) {
    icon = '🏆';
    title = 'مذهل! أنت خبير أمان!';
    message = 'لا أحد يقدر يخدعك!';
  } else if (score >= 70) {
    icon = '🌟';
    title = 'ممتاز!';
    message = 'أنت صائد نصب محترف!';
  } else if (score >= 50) {
    icon = '👍';
    title = 'جيد!';
    message = 'تحتاج تدريب أكثر لتصبح محترف';
  } else {
    icon = '📚';
    title = 'تحتاج تدريب أكثر';
    message = 'تابع التعلم وحاول مرة أخرى!';
  }

  document.getElementById('game-result-icon').textContent = icon;
  document.getElementById('game-result-title').textContent = title;
  document.getElementById('game-result-score').textContent = `${score}/100`;
  document.getElementById('game-result-message').textContent = message;

  saveGameResult(score);
}

async function saveGameResult(score) {
  const item = {
    id: `game_${Date.now()}`,
    type: 'game',
    simulation_type: 'scam_hunter',
    score: score,
    passed: score >= 50,
    timestamp: new Date().toISOString(),
    user_level: calculateUserLevel(
      userProgress.reduce((s, p) => s + (p.score || 0), 0) + score
    ).name,
    total_score: userProgress.reduce((s, p) => s + (p.score || 0), 0) + score,
  };

  if (window.dataSdk && userProgress.length < 999) {
    const result = await window.dataSdk.create(item);
    if (!result.isOk && typeof saveLocalProgress === 'function') {
      userProgress = [...userProgress, item];
      saveLocalProgress();
    }
  } else {
    userProgress = [...userProgress, item];
    if (typeof saveLocalProgress === 'function') saveLocalProgress();
  }

  if (typeof updateUserLevel === 'function') updateUserLevel();
  showToast(`🎮 انتهت اللعبة! +${score} نقطة`, score >= 70 ? 'success' : 'info');
}
