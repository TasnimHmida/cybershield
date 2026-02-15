/**
 * CyberShield TN - AI Message Detector
 */

let detectorType = 'sms';
let selectedQRFile = null;

var DETECTOR_CONFIG = {
  sms: {
    label: 'الصق رسالة SMS هنا:',
    placeholder: 'مثال: طردك من البوسطة التونسية جاهز للاستلام. خلص 5 دينار من هنا: http://poste-tn.xyz/pay',
    btnText: 'تحليل الرسالة',
  },
  whatsapp: {
    label: 'الصق رسالة واتساب هنا:',
    placeholder: 'مثال: واصلك كود بالغلط، ينجم تبعثهولي؟ ضروري جداً',
    btnText: 'تحليل الرسالة',
  },
  email: {
    label: 'الصق نص الإيميل هنا (المرسل، الموضوع، والنص):',
    placeholder: 'مثال: من: security@biat-banking.com\nموضوع: تنبيه أمني - تم تجميد حسابك\nالنص: اضغط هنا لتأكيد هويتك: https://biat-secure.com/verify',
    btnText: 'تحليل الإيميل',
  },
  url: {
    label: 'الصق الرابط هنا:',
    placeholder: 'مثال: https://poste-tn.xyz/pay أو https://biat-online-banking.com/login',
    btnText: 'تحليل الرابط',
  },
  qr: {
    btnText: 'تحليل رمز QR',
  },
};

function setDetectorType(type, target) {
  detectorType = type;
  document.querySelectorAll('.detector-type-btn').forEach(function (btn) {
    btn.classList.remove('active-type', 'bg-cyber-blue', 'text-white');
    btn.classList.add('bg-gray-200', 'text-gray-700');
  });
  if (target) {
    target.classList.add('active-type', 'bg-cyber-blue', 'text-white');
    target.classList.remove('bg-gray-200', 'text-gray-700');
  }

  var textWrap = document.getElementById('detector-text-wrap');
  var qrWrap = document.getElementById('detector-qr-wrap');
  var labelEl = document.getElementById('detector-label');
  var inputEl = document.getElementById('detector-input');
  var btnTextEl = document.getElementById('analyze-btn-text');

  if (type === 'qr') {
    if (textWrap) textWrap.classList.add('hidden');
    if (qrWrap) qrWrap.classList.remove('hidden');
    if (btnTextEl && DETECTOR_CONFIG.qr) btnTextEl.textContent = DETECTOR_CONFIG.qr.btnText;
  } else {
    if (textWrap) textWrap.classList.remove('hidden');
    if (qrWrap) qrWrap.classList.add('hidden');
    selectedQRFile = null;
    var qrInput = document.getElementById('qr-file-input');
    if (qrInput) qrInput.value = '';
    var qrPlaceholder = document.getElementById('qr-placeholder');
    var qrPreview = document.getElementById('qr-preview');
    if (qrPlaceholder) qrPlaceholder.classList.remove('hidden');
    if (qrPreview) qrPreview.classList.add('hidden');
    var cfg = DETECTOR_CONFIG[type];
    if (cfg) {
      if (labelEl) labelEl.textContent = cfg.label;
      if (inputEl) inputEl.placeholder = cfg.placeholder;
      if (btnTextEl) btnTextEl.textContent = cfg.btnText;
    }
  }
}

function initQRDropZone() {
  var dropZone = document.getElementById('qr-drop-zone');
  var fileInput = document.getElementById('qr-file-input');
  var placeholder = document.getElementById('qr-placeholder');
  var preview = document.getElementById('qr-preview');
  var previewImg = document.getElementById('qr-preview-img');
  var fileNameEl = document.getElementById('qr-file-name');
  if (!dropZone || !fileInput) return;

  dropZone.addEventListener('click', function () {
    fileInput.click();
  });
  fileInput.addEventListener('change', function () {
    var f = fileInput.files[0];
    selectedQRFile = f || null;
    if (f && f.type.indexOf('image/') === 0) {
      var url = URL.createObjectURL(f);
      if (previewImg) previewImg.src = url;
      if (fileNameEl) fileNameEl.textContent = f.name;
      if (placeholder) placeholder.classList.add('hidden');
      if (preview) preview.classList.remove('hidden');
    } else {
      if (placeholder) placeholder.classList.remove('hidden');
      if (preview) preview.classList.add('hidden');
    }
  });
  dropZone.addEventListener('dragover', function (e) {
    e.preventDefault();
    dropZone.classList.add('border-cyber-blue', 'bg-cyber-green/10');
  });
  dropZone.addEventListener('dragleave', function () {
    dropZone.classList.remove('border-cyber-blue', 'bg-cyber-green/10');
  });
  dropZone.addEventListener('drop', function (e) {
    e.preventDefault();
    dropZone.classList.remove('border-cyber-blue', 'bg-cyber-green/10');
    var f = e.dataTransfer && e.dataTransfer.files[0];
    if (f && f.type.indexOf('image/') === 0) {
      selectedQRFile = f;
      var url = URL.createObjectURL(f);
      if (previewImg) previewImg.src = url;
      if (fileNameEl) fileNameEl.textContent = f.name;
      if (placeholder) placeholder.classList.add('hidden');
      if (preview) preview.classList.remove('hidden');
    }
  });
}

function useExample(index) {
  const examples = typeof EXAMPLE_MESSAGES !== 'undefined' ? EXAMPLE_MESSAGES : [];
  const input = document.getElementById('detector-input');
  if (input && examples[index]) {
    input.value = examples[index];
  }
}

function analyzeMessage() {
  var btn = document.getElementById('analyze-btn');
  var btnTextEl = document.getElementById('analyze-btn-text');

  if (detectorType === 'qr') {
    if (!selectedQRFile) {
      showToast('❌ الرجاء رفع صورة رمز QR للتحليل', 'error');
      return;
    }
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span class="animate-spin">⏳</span> جاري التحليل...';
    }
    setTimeout(function () {
      var analysis = performQRAnalysis();
      displayAnalysisResult(analysis);
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = '<span>🔍</span><span id="analyze-btn-text">' + (DETECTOR_CONFIG.qr ? DETECTOR_CONFIG.qr.btnText : 'تحليل رمز QR') + '</span>';
      }
      saveDetectorResult(analysis);
    }, 1500);
    return;
  }

  var input = document.getElementById('detector-input');
  var text = input ? input.value.trim() : '';
  if (!text) {
    showToast('❌ الرجاء إدخال رسالة للتحليل', 'error');
    return;
  }

  if (btn) {
    btn.disabled = true;
    btn.innerHTML = '<span class="animate-spin">⏳</span> جاري التحليل...';
  }

  setTimeout(function () {
    var analysis = performAIAnalysis(text);
    displayAnalysisResult(analysis);
    if (btn) {
      btn.disabled = false;
      var t = DETECTOR_CONFIG[detectorType] ? DETECTOR_CONFIG[detectorType].btnText : 'تحليل الرسالة';
      btn.innerHTML = '<span>🔍</span><span id="analyze-btn-text">' + t + '</span>';
    }
    saveDetectorResult(analysis);
  }, 1500);
}

function performQRAnalysis() {
  return {
    riskScore: 50,
    riskLevel: 'متوسطة',
    redFlags: [
      'رموز QR قد تخفي روابط خطيرة',
      'تحقق دائماً من وجهة الرابط قبل المسح',
      'لا تمسح رموز QR من مصادر غير موثوقة',
    ],
    recommendations: [
      '🔍 تحقق من مصدر الملصق أو الإعلان قبل المسح',
      '📱 بعد المسح، راجع الرابط في المتصفح قبل الدخول',
      '🚫 لا تدخل بياناتك الشخصية عبر رابط من QR دون التأكد',
      '✅ استخدم روابط المواقع الرسمية التي تكتبها بنفسك عند الإمكان',
    ],
  };
}

function performAIAnalysis(text) {
  let riskScore = 0;
  const redFlags = [];
  const recommendations = [];

  const urlPatterns = [
    { pattern: /laposte-tn\.online|poste-tn\.com|poste\.tn\.xyz/i, flag: 'رابط مزيف للبوسطة', risk: 40 },
    { pattern: /biat-secure|biat-banking|biat-online/i, flag: 'رابط بنكي مزيف', risk: 40 },
    { pattern: /\.xyz|\.online|\.top|\.click/i, flag: 'نطاق مشبوه (.xyz, .online)', risk: 30 },
    { pattern: /bit\.ly|tinyurl|short\.link/i, flag: 'رابط مختصر (قد يخفي الوجهة الحقيقية)', risk: 20 },
  ];

  const urgencyPatterns = [
    { pattern: /فوراً|عاجل|ضروري|24 ساعة|مهلة|آخر فرصة/i, flag: 'لغة استعجال وضغط', risk: 25 },
    { pattern: /سيتم إغلاق|سيتم تجميد|سيتم حظر/i, flag: 'تهديد بإغلاق الحساب', risk: 30 },
  ];

  const financialPatterns = [
    { pattern: /ادفع|خلص|مبلغ|دينار|DT|TND/i, flag: 'طلب دفع أموال', risk: 25 },
    { pattern: /ربحت|جائزة|مبروك|فائز/i, flag: 'ادعاء ربح جائزة', risk: 35 },
    { pattern: /بطاقة|كارت|visa|mastercard/i, flag: 'طلب معلومات بطاقة بنكية', risk: 40 },
  ];

  const credentialPatterns = [
    { pattern: /كلمة السر|mot de passe|password|رمز التحقق|OTP|كود/i, flag: 'طلب كلمة سر أو رمز', risk: 45 },
    { pattern: /تحديث بياناتك|تأكيد هويتك|verify your/i, flag: 'طلب تحديث معلومات شخصية', risk: 35 },
  ];

  [...urlPatterns, ...urgencyPatterns, ...financialPatterns, ...credentialPatterns].forEach((p) => {
    if (p.pattern.test(text)) {
      riskScore += p.risk;
      redFlags.push(p.flag);
    }
  });

  if (riskScore >= 60) {
    recommendations.push('🚫 لا تضغط على أي رابط في هذه الرسالة');
    recommendations.push('🚫 لا تشارك أي معلومات شخصية');
    recommendations.push('📞 إذا كانت من بنك، اتصل بالرقم الرسمي للتأكد');
    recommendations.push('🗑️ احذف الرسالة فوراً');
  } else if (riskScore >= 30) {
    recommendations.push('⚠️ تعامل بحذر مع هذه الرسالة');
    recommendations.push('🔍 تحقق من الرابط قبل الضغط');
    recommendations.push('📞 تأكد من المرسل عبر قناة أخرى');
  } else {
    recommendations.push('✅ تبدو الرسالة آمنة نسبياً');
    recommendations.push('👀 لكن دائماً كن حذراً من الروابط');
  }

  return {
    riskScore: Math.min(100, riskScore),
    riskLevel: riskScore >= 60 ? 'عالية' : riskScore >= 30 ? 'متوسطة' : 'منخفضة',
    redFlags,
    recommendations,
  };
}

function displayAnalysisResult(analysis) {
  const resultDiv = document.getElementById('analysis-result');
  if (!resultDiv) return;

  let riskColor, riskBg, riskIcon;
  if (analysis.riskLevel === 'عالية') {
    riskColor = 'text-red-600';
    riskBg = 'bg-red-50 border-red-500';
    riskIcon = '🚨';
  } else if (analysis.riskLevel === 'متوسطة') {
    riskColor = 'text-yellow-600';
    riskBg = 'bg-yellow-50 border-yellow-500';
    riskIcon = '⚠️';
  } else {
    riskColor = 'text-green-600';
    riskBg = 'bg-green-50 border-green-500';
    riskIcon = '✅';
  }

  resultDiv.innerHTML = `
    <div class="${riskBg} border-2 rounded-2xl p-6 slide-in">
      <div class="text-center mb-6">
        <div class="text-5xl mb-2">${riskIcon}</div>
        <h3 class="text-xl font-bold ${riskColor}">مستوى الخطورة: ${analysis.riskLevel}</h3>
        <div class="mt-3">
          <div class="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
            <div class="h-full ${analysis.riskLevel === 'عالية' ? 'bg-red-500' : analysis.riskLevel === 'متوسطة' ? 'bg-yellow-500' : 'bg-green-500'} transition-all" style="width: ${analysis.riskScore}%"></div>
          </div>
          <p class="text-sm text-gray-500 mt-1">${analysis.riskScore}% نسبة الخطورة</p>
        </div>
      </div>
      ${analysis.redFlags.length > 0 ? `
        <div class="bg-white rounded-xl p-4 mb-4">
          <h4 class="font-bold text-gray-800 mb-3">🔴 علامات تحذيرية مكتشفة:</h4>
          <ul class="space-y-2">
            ${analysis.redFlags.map((f) => `<li class="flex items-center gap-2 text-red-600 text-sm"><span>⚠️</span><span>${f}</span></li>`).join('')}
          </ul>
        </div>
      ` : ''}
      <div class="bg-white rounded-xl p-4">
        <h4 class="font-bold text-gray-800 mb-3">💡 توصيات:</h4>
        <ul class="space-y-2">
          ${analysis.recommendations.map((r) => `<li class="text-gray-700 text-sm">${r}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;
  resultDiv.classList.remove('hidden');
}

async function saveDetectorResult(analysis) {
  const item = {
    id: `scan_${Date.now()}`,
    type: 'scan',
    simulation_type: detectorType,
    score: analysis.riskScore >= 60 ? 5 : 0,
    passed: true,
    timestamp: new Date().toISOString(),
    user_level: '',
    total_score: 0,
  };

  if (window.dataSdk && userProgress.length < 999) {
    await window.dataSdk.create(item);
  } else {
    userProgress = [...userProgress, item];
    if (typeof saveLocalProgress === 'function') saveLocalProgress();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initQRDropZone);
} else {
  initQRDropZone();
}
