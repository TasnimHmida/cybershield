/**
 * Scam Hunter Game - questions and answers
 * Add/remove/edit questions to customize the quiz
 * correct: 0-based index of the correct option
 */

const GAME_QUESTIONS = [
  {
    type: 'domain',
    question: 'أي رابط هو الرسمي للبوسطة التونسية؟',
    options: ['poste-tunisie.online', 'laposte-tn.com', 'poste.tn', 'poste-tn.net'],
    correct: 2,
    explanation: 'الموقع الرسمي الوحيد هو poste.tn',
  },
  {
    type: 'password',
    question: 'أي كلمة سر هي الأقوى؟',
    options: ['ahmed1990', 'P@ssw0rd!', 'Kh@l!dT0un!s2024#', '12345678'],
    correct: 2,
    explanation: 'كلمة السر القوية تحتوي حروف كبيرة وصغيرة وأرقام ورموز وطويلة',
  },
  {
    type: 'phishing',
    question: 'وصلتك رسالة "حسابك البنكي مجمد، اضغط هنا فوراً". شنوة تعمل؟',
    options: ['تضغط على الرابط فوراً', 'تتصل بالبنك على رقمه الرسمي', 'ترد على الرسالة', 'تعطيهم معلوماتك'],
    correct: 1,
    explanation: 'دائماً اتصل بالبنك مباشرة على الرقم الرسمي، لا تثق بالروابط',
  },
  {
    type: 'domain',
    question: 'أي رابط مشبوه؟',
    options: ['facebook.com', 'faceb00k.com', 'fb.com', 'messenger.com'],
    correct: 1,
    explanation: 'faceb00k.com فيه صفرين بدل حرف o - علامة تصيد واضحة',
  },
  {
    type: 'scam',
    question: '"ربحت 10000 دينار! أرسل معلوماتك الآن". هل هذا حقيقي؟',
    options: ['أي، أرسل المعلومات', 'لا، هذا نصب أكيد', 'ممكن، نجرب', 'نسأل صحابي'],
    correct: 1,
    explanation: 'لا أحد يربح جوائز بدون مشاركة. كل رسائل "ربحت" هي نصب',
  },
  {
    type: 'otp',
    question: 'صاحبك يطلب منك كود وصلك على تليفونك. شنوة تعمل؟',
    options: ['تعطيه الكود، هو صاحبك', 'ما تعطيه الكود أبداً', 'تسأله علاش يحتاجه', 'تبعثه لو كان ضروري'],
    correct: 1,
    explanation: 'لا تشارك أي كود OTP مع أي شخص حتى لو صاحبك. حسابه ممكن مخترق',
  },
  {
    type: 'marketplace',
    question: 'بائع في فايسبوك يطلب دفع مقدم قبل ما تشوف السلعة. شنوة تعمل؟',
    options: ['تدفع، الصور واضحة', 'ترفض وتطلب رؤية السلعة', 'تدفع نص المبلغ', 'تثق فيه'],
    correct: 1,
    explanation: 'لا تدفع أبداً قبل رؤية السلعة وفحصها بنفسك',
  },
  {
    type: 'email',
    question: 'إيميل من "support@biat-secure.com" يطلب تحديث بياناتك. هل هو رسمي؟',
    options: ['أي، المرسل واضح', 'لا، العنوان مزيف', 'نحدث البيانات', 'نرد عليه ونسأل'],
    correct: 1,
    explanation: 'الإيميل الرسمي لـ BIAT ينتهي بـ @biat.com.tn وليس biat-secure.com',
  },
  {
    type: 'security',
    question: 'أي ممارسة أمنية صحيحة؟',
    options: ['نفس كلمة السر لكل شيء', 'كلمة سر مختلفة لكل حساب', 'كتابة كلمات السر على ورقة', 'مشاركتها مع العائلة'],
    correct: 1,
    explanation: 'استخدم كلمة سر مختلفة وقوية لكل حساب',
  },
  {
    type: 'url',
    question: 'قبل ما تدخل بياناتك في موقع، شنوة تتحقق منه؟',
    options: ['التصميم جميل', 'القفل الأخضر والرابط HTTPS', 'فيه صور كثيرة', 'كتبوا "آمن 100%"'],
    correct: 1,
    explanation: 'تأكد دائماً من وجود HTTPS والقفل الأخضر وأن الرابط صحيح',
  },
];
