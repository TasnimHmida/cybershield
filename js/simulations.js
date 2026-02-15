/**
 * CyberShield TN - Simulations Module
 */

let currentSimulation = null;
let simulationAutoAdvanceTimeout = null;

function getNextSimulationId(currentType) {
  const list = typeof SIMULATION_LIST !== 'undefined' ? SIMULATION_LIST : [];
  const idx = list.findIndex((s) => s.id === currentType);
  return idx >= 0 && idx < list.length - 1 ? list[idx + 1].id : null;
}

function advanceToNextSimulation() {
  if (simulationAutoAdvanceTimeout) {
    clearTimeout(simulationAutoAdvanceTimeout);
    simulationAutoAdvanceTimeout = null;
  }
  const currentType = currentSimulation ? currentSimulation.type : null;
  closeSimulation();
  const nextId = getNextSimulationId(currentType);
  if (nextId) {
    setTimeout(() => startSimulation(nextId), 100);
  }
}

function startSimulation(type) {
  const simulations = typeof SIMULATIONS !== 'undefined' ? SIMULATIONS : {};
  currentSimulation = simulations[type];
  if (!currentSimulation) return;

  const container = document.getElementById('simulation-container');
  const content = document.getElementById('simulation-content');
  if (!container || !content) return;

  container.classList.remove('hidden');

  if (type === 'sms') {
    renderSMSSimulation(content);
  } else if (type === 'email') {
    renderEmailSimulation(content);
  } else if (type === 'whatsapp') {
    renderWhatsAppSimulation(content);
  } else if (type === 'marketplace') {
    renderMarketplaceSimulation(content);
  } else if (type === 'phishing') {
    renderPhishingSimulation(content);
  } else if (type === 'password') {
    renderPasswordSimulation(content);
  }
}

function closeSimulation() {
  if (simulationAutoAdvanceTimeout) {
    clearTimeout(simulationAutoAdvanceTimeout);
    simulationAutoAdvanceTimeout = null;
  }
  const container = document.getElementById('simulation-container');
  if (container) container.classList.add('hidden');
  currentSimulation = null;
}

function renderSMSSimulation(container) {
  const sim = currentSimulation;
  container.innerHTML = `
    <div class="bg-gray-100 p-4 rounded-t-2xl flex items-center justify-between">
      <button onclick="closeSimulation()" class="text-gray-500 hover:text-gray-700">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
      <h3 class="font-bold text-cyber-dark">${sim.title}</h3>
      <div class="w-6"></div>
    </div>
    <div class="p-4">
      <div class="bg-gray-50 rounded-xl p-4 mb-4">
        <div class="flex items-center gap-3 mb-3 border-b pb-3">
          <div class="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">P</div>
          <div>
            <p class="font-bold text-gray-800">${sim.content.sender}</p>
            <p class="text-xs text-gray-500">${sim.content.time}</p>
          </div>
        </div>
        <div class="sms-bubble rounded-xl p-3 max-w-[85%]">
          <p class="text-gray-800 text-sm whitespace-pre-line">${sim.content.message}</p>
        </div>
      </div>
      <div class="bg-blue-50 rounded-xl p-4 mb-4">
        <p class="text-cyber-blue font-bold text-center">🤔 شنوة رأيك؟ هل هذه رسالة حقيقية؟</p>
      </div>
      <div id="sim-actions" class="grid grid-cols-2 gap-3">
        <button onclick="handleSimAction('click')" class="bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition-all">👆 نضغط على الرابط</button>
        <button onclick="handleSimAction('ignore')" class="bg-green-500 text-white py-3 rounded-xl font-bold hover:bg-green-600 transition-all">🚫 نتجاهل الرسالة</button>
        <button onclick="handleSimAction('report')" class="bg-yellow-500 text-white py-3 rounded-xl font-bold hover:bg-yellow-600 transition-all">⚠️ نبلغ عليها</button>
        <button onclick="handleSimAction('enter')" class="bg-gray-500 text-white py-3 rounded-xl font-bold hover:bg-gray-600 transition-all">📝 ندخل معلوماتي</button>
      </div>
      <div id="sim-result" class="hidden mt-4"></div>
    </div>
  `;
}

function formatEmailBody(body) {
  return body
    .replace(/(https?:\/\/[^\s]+)/g, '<a href="#" class="text-blue-600 underline cursor-pointer hover:text-blue-800" onclick="handleEmailLinkClick(event)">$1</a>')
    .replace(/\n/g, '<br/>');
}

function handleEmailLinkClick(event) {
  event.preventDefault();
  handleSimAction('click');
}

function renderEmailSimulation(container) {
  const sim = currentSimulation;
  const bodyHtml = formatEmailBody(sim.content.body);

  container.innerHTML = `
    <div class="bg-white rounded-t-2xl overflow-hidden">
      <div id="email-sim-interactive">
        <!-- Question at top -->
        <p class="px-4 pt-4 pb-2 text-cyber-dark font-bold text-center text-lg" dir="rtl">🤔 ماذا ستفعل عندما تصلك هذا الإيميل؟</p>
        <!-- Minimal header: X = ignore email (correct) -->
        <div class="bg-gray-700 flex items-center px-3 py-2">
          <button type="button" onclick="handleSimAction('ignore')" class="p-2 rounded hover:bg-gray-600 text-white" title="تجاهل الإيميل">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
          <span class="text-white text-sm font-medium mr-2">تجاهل الإيميل</span>
        </div>

        <!-- Subject -->
        <div class="px-4 pt-4 pb-2 border-b border-gray-200">
          <h2 class="text-base font-bold text-gray-900">${sim.content.subject}</h2>
        </div>

        <!-- Sender section with logo -->
        <div class="px-4 py-3 border-b border-gray-100 flex items-start gap-4">
          <div class="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden bg-white border border-gray-200 flex items-center justify-center p-1">
            <img src="biat_logo.png" alt="BIAT" class="w-full h-full object-contain" />
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm text-gray-700">&lt;${sim.content.from}&gt;</p>
            <p class="text-xs text-gray-500 mt-0.5">إليّ ▼</p>
          </div>
          <span class="text-xs text-gray-500 flex-shrink-0">${sim.content.time}</span>
        </div>

        <!-- Email body (link is clickable → error UI) -->
        <div class="px-4 py-5">
          <div class="text-gray-800 text-[15px] leading-relaxed email-body-links" dir="rtl" style="font-family: 'Tajawal', sans-serif;">
            ${bodyHtml}
          </div>
        </div>

        <!-- Report button only -->
        <div class="px-4 py-3 border-t border-gray-200">
          <button type="button" onclick="handleSimAction('report')" class="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium bg-amber-500 text-white hover:bg-amber-600 transition-all">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
            <span>إبلاغ عن تصيد</span>
          </button>
        </div>
      </div>

      <!-- Result area (hidden until user clicks link / report / X) -->
      <div id="sim-result" class="hidden"></div>
    </div>
  `;
}

function renderWhatsAppSimulation(container) {
  const sim = currentSimulation;
  const messagesHTML = sim.content.messages
    .map(
      (m) => `
    <div class="flex ${m.type === 'sent' ? 'justify-start' : 'justify-end'} mb-2">
      <div class="${m.type === 'sent' ? 'bg-white' : 'whatsapp-bubble'} rounded-lg px-3 py-2 max-w-[80%] shadow-sm">
        <p class="text-gray-800 text-sm">${m.text}</p>
        <p class="text-xs text-gray-500 text-left mt-1">${m.time}</p>
      </div>
    </div>
  `
    )
    .join('');

  container.innerHTML = `
    <div class="bg-[#075e54] p-4 rounded-t-2xl flex items-center gap-3">
      <button onclick="closeSimulation()" class="text-white">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
      </button>
      <div class="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-xl">${sim.content.avatar}</div>
      <div class="flex-1">
        <p class="font-bold text-white">${sim.content.sender}</p>
        <p class="text-xs text-green-200">متصل الآن</p>
      </div>
    </div>
    <div class="bg-[#e5ddd5] p-4 min-h-[200px]">
      ${messagesHTML}
      <div class="flex justify-end mb-2">
        <div class="whatsapp-bubble rounded-lg px-4 py-3">
          <div class="typing-indicator flex gap-1">
            <span class="w-2 h-2 bg-gray-400 rounded-full"></span>
            <span class="w-2 h-2 bg-gray-400 rounded-full"></span>
            <span class="w-2 h-2 bg-gray-400 rounded-full"></span>
          </div>
        </div>
      </div>
    </div>
    <div class="p-4 bg-white">
      <div class="bg-yellow-50 rounded-xl p-4 mb-4">
        <p class="text-yellow-700 font-bold text-center">⚠️ صاحبك يطلب كود التحقق. شنوة تعمل؟</p>
      </div>
      <div id="sim-actions" class="grid grid-cols-2 gap-3">
        <button onclick="handleSimAction('send')" class="bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition-all">📤 نبعث الكود</button>
        <button onclick="handleSimAction('ignore')" class="bg-green-500 text-white py-3 rounded-xl font-bold hover:bg-green-600 transition-all">🚫 ما نبعثش</button>
        <button onclick="handleSimAction('call')" class="bg-blue-500 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-all">📞 نتصل بيه</button>
        <button onclick="handleSimAction('block')" class="bg-gray-500 text-white py-3 rounded-xl font-bold hover:bg-gray-600 transition-all">🚷 نبلوكيه</button>
      </div>
      <div id="sim-result" class="hidden mt-4"></div>
    </div>
  `;
}

function renderMarketplaceSimulation(container) {
  const sim = currentSimulation;
  container.innerHTML = `
    <div class="bg-[#1877f2] p-4 rounded-t-2xl flex items-center gap-3">
      <button onclick="closeSimulation()" class="text-white">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
      <div class="flex-1 text-center">
        <p class="font-bold text-white">🛒 Marketplace</p>
      </div>
      <div class="w-6"></div>
    </div>
    <div class="p-4">
      <div class="bg-white border rounded-xl overflow-hidden mb-4 shadow-lg">
        <div class="bg-gradient-to-br from-gray-100 to-gray-200 h-40 flex items-center justify-center text-6xl">📱</div>
        <div class="p-4">
          <div class="flex justify-between items-start mb-2">
            <h3 class="font-bold text-lg text-gray-800">${sim.content.product}</h3>
            <span class="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-full">-73%</span>
          </div>
          <div class="flex items-center gap-2 mb-2">
            <span class="text-2xl font-bold text-green-600">${sim.content.price}</span>
            <span class="text-gray-400 line-through">${sim.content.originalPrice}</span>
          </div>
          <p class="text-sm text-gray-600 mb-3">${sim.content.description}</p>
          <div class="flex items-center gap-2 text-sm text-gray-500">
            <span>👤 ${sim.content.seller}</span>
            <span>📍 ${sim.content.location}</span>
          </div>
        </div>
      </div>
      <div class="bg-gray-50 rounded-xl p-3 mb-4">
        <p class="text-xs text-gray-500 mb-2">💬 محادثة مع البائع:</p>
        <div class="space-y-2">
          ${sim.content.messages.map((m) => `<div class="bg-white rounded-lg p-2 text-sm text-gray-700 shadow-sm">${m}</div>`).join('')}
        </div>
      </div>
      <div class="bg-orange-50 rounded-xl p-4 mb-4">
        <p class="text-orange-700 font-bold text-center">🤔 البائع يطلب 500 دينار مقدم. شنوة قرارك؟</p>
      </div>
      <div id="sim-actions" class="grid grid-cols-2 gap-3">
        <button onclick="handleSimAction('pay')" class="bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition-all">💳 ندفع المقدم</button>
        <button onclick="handleSimAction('ignore')" class="bg-green-500 text-white py-3 rounded-xl font-bold hover:bg-green-600 transition-all">🚫 نرفض العرض</button>
        <button onclick="handleSimAction('meet')" class="bg-blue-500 text-white py-3 rounded-xl font-bold hover:bg-blue-600 transition-all">🤝 نطلب نشوف السلعة</button>
        <button onclick="handleSimAction('report')" class="bg-yellow-500 text-white py-3 rounded-xl font-bold hover:bg-yellow-600 transition-all">⚠️ نبلغ على الإعلان</button>
      </div>
      <div id="sim-result" class="hidden mt-4"></div>
    </div>
  `;
}

function renderPhishingSimulation(container) {
  container.innerHTML = `
    <div class="bg-white rounded-t-2xl overflow-hidden shadow-xl max-h-[90vh] flex flex-col">
      <div class="flex-1 overflow-auto bg-gray-100 flex justify-center items-start p-2">
        <img src="stb_ui.png" alt="STB login page" class="max-w-full h-auto rounded-lg shadow-md" />
      </div>
      <div class="p-4 border-t bg-white flex-shrink-0">
        <p class="text-cyber-dark font-bold text-center mb-3" dir="rtl">هل من الآمن إدخال بياناتك في هذا الموقع؟</p>
        <div id="sim-actions" class="grid grid-cols-2 gap-3">
          <button type="button" onclick="handleSimAction('yes')" class="bg-green-500 text-white py-3 rounded-xl font-bold hover:bg-green-600 transition-all">نعم، آمن</button>
          <button type="button" onclick="handleSimAction('no')" class="bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition-all">لا، غير آمن</button>
        </div>
        <div id="sim-result" class="hidden mt-4"></div>
      </div>
    </div>
  `;
}

function renderPasswordSimulation(container) {
  const sim = currentSimulation;
  container.innerHTML = `
    <div class="bg-purple-600 p-4 rounded-t-2xl flex items-center justify-between">
      <button onclick="closeSimulation()" class="text-white">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
      <h3 class="font-bold text-white">🔐 اختبار قوة كلمة السر</h3>
      <div class="w-6"></div>
    </div>
    <div class="p-4">
      <div class="mb-6">
        <label class="block text-gray-700 font-medium mb-2">أدخل كلمة سر للاختبار:</label>
        <input type="text" id="password-input" class="w-full border-2 border-gray-200 rounded-xl p-4 text-center text-xl font-mono focus:border-purple-500" placeholder="ادخل كلمة سر" dir="ltr" oninput="analyzePassword(this.value)">
      </div>
      <div id="strength-meter" class="mb-6">
        <div class="flex justify-between text-sm text-gray-500 mb-2">
          <span>قوة كلمة السر</span>
          <span id="strength-label">ادخل كلمة سر</span>
        </div>
        <div class="h-4 bg-gray-200 rounded-full overflow-hidden">
          <div id="strength-bar" class="h-full bg-gray-400 transition-all" style="width: 0%"></div>
        </div>
      </div>
      <div id="crack-time" class="bg-gray-50 rounded-xl p-4 mb-6 text-center">
        <p class="text-gray-500 text-sm">وقت الاختراق المتوقع</p>
        <p id="crack-time-value" class="text-2xl font-bold text-gray-800">-</p>
      </div>
      <button onclick="closeSimulation(); saveSimulationResult('password', true, 10);" class="w-full mt-4 bg-purple-600 text-white py-3 rounded-xl font-bold hover:bg-purple-700 transition-all">✅ فهمت! اغلاق</button>
    </div>
  `;
}

/**
 * Crack time formula: s = 28^c ÷ p
 * s = seconds to crack, c = password length (chars), p = hashes/sec of cracking machine
 * 28 = possible combinations per byte
 */
var CRACK_HASHES_PER_SEC = 1e10;

function crackTimeSeconds(password) {
  if (!password || password.length === 0) return 0;
  var c = password.length;
  var logS = c * Math.log10(28) - Math.log10(CRACK_HASHES_PER_SEC);
  return Math.pow(10, logS);
}

function formatCrackTimeArabic(seconds) {
  if (seconds <= 0 || seconds < 0.0005) return '0 ملي ثانية';
  if (!isFinite(seconds) || seconds > 1e30) return 'قرون عديدة';
  if (seconds < 1) {
    var ms = Math.round(seconds * 1000);
    return ms + ' ملي ثانية';
  }
  if (seconds < 60) return (seconds < 2 ? 'ثانية واحدة' : seconds.toFixed(1) + ' ثوانٍ');
  var minutes = seconds / 60;
  if (minutes < 60) return (minutes < 2 ? 'دقيقة واحدة' : minutes.toFixed(1) + ' دقائق');
  var hours = minutes / 60;
  if (hours < 24) return (hours < 2 ? 'ساعة واحدة' : hours.toFixed(1) + ' ساعات');
  var days = hours / 24;
  if (days < 365) return (days < 2 ? 'يوم واحد' : days.toFixed(0) + ' أيام');
  var years = days / 365;
  if (years < 100) return (years < 2 ? 'سنة واحدة' : years.toFixed(0) + ' سنوات');
  var centuries = years / 100;
  return (centuries < 2 ? 'قرن واحد' : centuries.toFixed(0) + ' قرون');
}

var STRENGTH_LABELS = ['😱 ضعيفة جداً', '😰 ضعيفة', '😐 متوسطة', '😊 قوية', '💪 قوية جداً'];
var STRENGTH_COLORS = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-emerald-500'];

function scoreFromCrackTime(seconds) {
  if (seconds < 1) return 0;
  if (seconds < 60) return 1;
  if (seconds < 3600 * 24) return 2;
  if (seconds < 3600 * 24 * 365) return 3;
  return 4;
}

function analyzePassword(password) {
  var labelEl = document.getElementById('strength-label');
  var barEl = document.getElementById('strength-bar');
  var crackEl = document.getElementById('crack-time-value');
  if (!labelEl || !barEl) return;

  if (!password) {
    labelEl.textContent = 'ادخل كلمة سر';
    barEl.style.width = '0%';
    barEl.className = 'h-full bg-gray-400 transition-all';
    if (crackEl) crackEl.textContent = '-';
    return;
  }

  var s = crackTimeSeconds(password);
  var score = scoreFromCrackTime(s);
  var crackTimeStr = formatCrackTimeArabic(s);
  var barPct = (score / 4) * 100;

  labelEl.textContent = STRENGTH_LABELS[score];
  barEl.style.width = barPct + '%';
  barEl.className = 'h-full ' + STRENGTH_COLORS[score] + ' transition-all';
  if (crackEl) crackEl.textContent = crackTimeStr;
}

function handleSimAction(action) {
  const sim = currentSimulation;
  if (!sim) return;

  const correctActions = ['call', 'report', 'meet', 'check', 'close', 'block'];
  const isCorrect =
    action === sim.correctAction ||
    (sim.correctAction === 'ignore' && correctActions.includes(action));

  const resultDiv = document.getElementById('sim-result');
  const actionsDiv = document.getElementById('sim-actions');
  if (!resultDiv) return;

  if (actionsDiv) actionsDiv.classList.add('hidden');
  if (sim.type === 'email') {
    const emailInteractive = document.getElementById('email-sim-interactive');
    if (emailInteractive) emailInteractive.classList.add('hidden');
  }
  resultDiv.classList.remove('hidden');

  if (isCorrect) {
    resultDiv.innerHTML = `
      <div class="bg-green-50 border-2 border-green-500 rounded-xl p-6 text-center success-glow slide-in">
        <div class="text-5xl mb-4">🎉</div>
        <h3 class="text-2xl font-bold text-green-700 mb-2">ممتاز!</h3>
        <p class="text-green-600 mb-4">${sim.explanation}</p>
        <div class="bg-white rounded-xl p-4 mb-4">
          <p class="font-bold text-gray-700 mb-2">🔴 العلامات التحذيرية:</p>
          <ul class="text-right space-y-1">
            ${sim.redFlags.map((f) => `<li class="text-sm text-gray-600">${f}</li>`).join('')}
          </ul>
        </div>
        <p class="text-green-700 font-bold">+20 نقطة 🌟</p>
        <p class="text-xs text-gray-500 mt-2">اضغط على الزر للمتابعة إلى المحاكاة التالية</p>
        <button onclick="advanceToNextSimulation()" class="mt-4 bg-green-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-green-700">متابعة ←</button>
      </div>
    `;
    saveSimulationResult(sim.type, true, 20);
  } else {
    const wrongText = sim.wrongExplanation || sim.explanation;
    resultDiv.innerHTML = `
      <div class="bg-red-50 border-2 border-red-500 rounded-xl p-6 text-center danger-glow slide-in shake">
        <div class="text-5xl mb-4">😱</div>
        <h3 class="text-2xl font-bold text-red-700 mb-2">انتبه! كنت ستقع في الفخ!</h3>
        <p class="text-red-600 mb-4">${wrongText}</p>
        <div class="bg-white rounded-xl p-4 mb-4">
          <p class="font-bold text-gray-700 mb-2">🔴 العلامات التي يجب أن تنتبه لها:</p>
          <ul class="text-right space-y-1">
            ${sim.redFlags.map((f) => `<li class="text-sm text-gray-600">${f}</li>`).join('')}
          </ul>
        </div>
        <p class="text-gray-600">تعلمت درس مهم! حاول مرة أخرى 💪</p>
        <p class="text-xs text-gray-500 mt-2">اضغط على الزر للمتابعة إلى المحاكاة التالية</p>
        <button onclick="advanceToNextSimulation()" class="mt-4 bg-red-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-red-700">فهمت ←</button>
      </div>
    `;
    saveSimulationResult(sim.type, false, 0);
  }

  // No auto-advance: user must click the next button to continue
}

async function saveSimulationResult(simType, passed, score) {
  const item = {
    id: `sim_${Date.now()}`,
    type: 'simulation',
    simulation_type: simType,
    score: score,
    passed: passed,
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

  showToast(passed ? `🎉 أحسنت! +${score} نقطة` : '📚 تعلمت درس جديد!', passed ? 'success' : 'info');
  updateUserLevel();
}
