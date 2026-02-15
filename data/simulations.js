/**
 * Simulation scenarios - edit to add/modify phishing simulations
 * Each simulation has: title, type, content, redFlags, correctAction, explanation
 */

const SIMULATIONS = {
  sms: {
    title: 'رسالة SMS مشبوهة',
    type: 'sms',
    content: {
      sender: 'LaPoste-TN',
      message:
        'طردك من La Poste Tunisienne جاهز للاستلام. المبلغ المتبقي: 4.990 DT\n\nللدفع والاستلام: http://laposte-tn.online/pay\n\nصالح لمدة 24 ساعة فقط!',
      time: '10:23',
    },
    redFlags: [
      '🔴 الرابط مزيف: laposte-tn.online بدل poste.tn الرسمي',
      '🔴 ضغط الوقت: "صالح لمدة 24 ساعة"',
      '🔴 طلب دفع غير متوقع',
      '🔴 اسم المرسل مشبوه: LaPoste-TN',
    ],
    correctAction: 'ignore',
    explanation:
      'هذه رسالة تصيد احتيالي! البوسطة التونسية لا ترسل روابط دفع عبر SMS. الموقع الرسمي هو poste.tn فقط.',
  },
  email: {
    title: 'إيميل من البنك',
    type: 'email',
    content: {
      from: 'security@biat-banking.com',
      subject: '⚠️ تنبيه أمني: تم تجميد حسابك',
      body:
        'عزيزي العميل،\n\nتم تجميد حسابك البنكي مؤقتاً بسبب نشاط مشبوه.\n\nلإعادة تفعيل حسابك، يرجى تأكيد هويتك فوراً:\n\n👉 اضغط هنا: https://biat-secure-login.com/verify\n\nإذا لم تقم بذلك خلال 24 ساعة، سيتم إغلاق حسابك نهائياً.\n\nشكراً لتعاونكم،\nفريق الأمان - BIAT',
      time: 'اليوم 09:45',
    },
    redFlags: [
      '🔴 العنوان مزيف: biat-banking.com بدل biat.com.tn',
      '🔴 رابط مشبوه: biat-secure-login.com',
      '🔴 تهديد وضغط: "سيتم إغلاق حسابك"',
      '🔴 البنوك لا تطلب تأكيد الهوية عبر الإيميل',
    ],
    correctAction: 'ignore',
    explanation:
      'هذا إيميل تصيد! BIAT لن يطلب منك تأكيد هويتك عبر رابط. إذا شككت، اتصل بالبنك مباشرة على الرقم الرسمي.',
  },
  whatsapp: {
    title: 'رسالة واتساب مشبوهة',
    type: 'whatsapp',
    content: {
      sender: 'صاحبك أحمد',
      avatar: '👤',
      messages: [
        { type: 'received', text: 'السلام عليكم خويا', time: '14:30' },
        { type: 'received', text: 'راني محتاج مساعدتك ضروري', time: '14:30' },
        { type: 'received', text: 'وصلني كود على تليفونك بالغلط', time: '14:31' },
        { type: 'received', text: 'ينجم تبعثهولي؟ ضروري جداً', time: '14:31' },
      ],
    },
    redFlags: [
      '🔴 طلب كود التحقق (OTP) = سرقة حساب',
      '🔴 الإلحاح: "ضروري جداً"',
      '🔴 حتى لو كان صاحبك، حسابه مخترق',
      '🔴 لا تشارك أي كود أبداً!',
    ],
    correctAction: 'ignore',
    explanation:
      'هذه محاولة لسرقة حسابك! الكود اللي وصلك هو لحسابك أنت. إذا أعطيته، يسرقوا واتسابك. اتصل بصاحبك بالتليفون للتأكد.',
  },
  marketplace: {
    title: 'نصب فايسبوك ماركت',
    type: 'marketplace',
    content: {
      product: 'iPhone 15 Pro Max 256GB',
      price: '1200 DT',
      originalPrice: '4500 DT',
      seller: 'Mohamed Tech',
      location: 'تونس العاصمة',
      description:
        'جديد في العلبة، ضمان سنة كاملة\n\n⚡ فرصة لا تتكرر!\n💰 الدفع مقدم عبر d17 أو تحويل بنكي\n🚚 التوصيل مجاني لكل الولايات',
      messages: [
        'مرحبا، الهاتف متوفر',
        'أي، جديد ومضمون 100%',
        'لازم تدفع مقدم 500 دينار باش نحجزهولك',
        'أرسل على d17: 55 XXX XXX',
      ],
    },
    redFlags: [
      '🔴 سعر غير منطقي: 1200 بدل 4500 دينار',
      '🔴 طلب دفع مقدم قبل الرؤية',
      '🔴 ضغط للدفع السريع',
      '🔴 حساب جديد بدون تقييمات',
    ],
    correctAction: 'ignore',
    explanation:
      'هذا نصب كلاسيكي! لا تدفع أبداً قبل ما تشوف المنتج وتتأكد. السعر الخيالي هو أول علامة نصب.',
  },
  phishing: {
    title: 'الموقع الرسمي للبنك',
    type: 'phishing',
    content: {
      url: 'https://stbnet.stb.com.tn',
      form: {
        username: 'Identifiant',
        password: 'Mot de passe',
        button: 'Valider >',
      },
    },
    redFlags: [
      '✅ الرابط الرسمي: stbnet.stb.com.tn',
      '✅ تأكد دائماً من قفل الأمان (HTTPS) في شريط العنوان',
      '✅ الموقع الرسمي لـ STB آمن لإدخال بياناتك',
    ],
    correctAction: 'yes',
    explanation:
      'نعم، هذا الموقع الرسمي لـ STB (stbnet.stb.com.tn). من الآمن إدخال بياناتك هنا بعد التأكد من الرابط.',
    wrongExplanation:
      'في الواقع هذا هو الموقع الرسمي لـ STB. الرابط stbnet.stb.com.tn صحيح وآمن. عندما تتأكد من الرابط يمكنك إدخال بياناتك بأمان.',
  },
  password: {
    title: 'اختبار قوة كلمة السر',
    type: 'password',
    content: {
      weakPasswords: ['123456', 'password', 'tunisia', 'ahmed123', 'qwerty'],
      crackTimes: {
        '123456': 'أقل من ثانية',
        password: '0.29 مللي ثانية',
        tunisia: '0.15 ثانية',
        ahmed123: '1.2 ثانية',
        qwerty: '0.01 ثانية',
      },
    },
    tips: [
      '✅ استخدم 12 حرف على الأقل',
      '✅ امزج حروف كبيرة وصغيرة وأرقام ورموز',
      '✅ لا تستخدم معلومات شخصية',
      '✅ استخدم عبارة طويلة يسهل تذكرها',
      '✅ لا تستخدم نفس كلمة السر لكل المواقع',
    ],
    correctAction: 'learn',
    explanation: 'كلمة سر قوية = حماية قوية! اختر كلمة سر طويلة ومعقدة وفريدة لكل حساب.',
  },
};

/**
 * Simulation list metadata - shown in the simulations page
 * Edit to add/remove simulations or change labels
 */
const SIMULATION_LIST = [
  {
    id: 'sms',
    icon: '📱',
    iconBg: 'from-green-400 to-green-600',
    title: 'رسالة SMS مشبوهة',
    description: 'رسالة من "البوسطة التونسية" تطلب دفع مبلغ',
    dangerLabel: 'خطورة عالية',
    dangerColor: 'red',
    duration: '2 دقائق',
  },
  {
    id: 'email',
    icon: '📧',
    iconBg: 'from-blue-400 to-blue-600',
    title: 'إيميل من البنك',
    description: 'رسالة من "BIAT" تطلب تحديث معلوماتك',
    dangerLabel: 'خطورة عالية',
    dangerColor: 'red',
    duration: '3 دقائق',
  },
  {
    id: 'whatsapp',
    icon: '💬',
    iconBg: 'from-emerald-400 to-emerald-600',
    title: 'واتساب مشبوه',
    description: 'صديقك يطلب منك كود التحقق',
    dangerLabel: 'خطورة متوسطة',
    dangerColor: 'orange',
    duration: '2 دقائق',
  },
  {
    id: 'marketplace',
    icon: '🛒',
    iconBg: 'from-blue-500 to-indigo-600',
    title: 'نصب فايسبوك ماركت',
    description: 'عرض مغري لهاتف بسعر خيالي',
    dangerLabel: 'خطورة عالية',
    dangerColor: 'red',
    duration: '3 دقائق',
  },
  {
    id: 'phishing',
    icon: '🌐',
    iconBg: 'from-blue-400 to-blue-600',
    title: 'الموقع الرسمي للبنك',
    description: 'الموقع الرسمي لـ STB - تعرّف على الرابط الصحيح',
    dangerLabel: 'تعليمي',
    dangerColor: 'blue',
    duration: '2 دقائق',
  },
  {
    id: 'password',
    icon: '🔐',
    iconBg: 'from-purple-400 to-purple-600',
    title: 'اختبار قوة كلمة السر',
    description: 'شوف قداش كلمة سرك سهلة للاختراق',
    dangerLabel: 'تعليمي',
    dangerColor: 'purple',
    duration: '2 دقائق',
  },
];
