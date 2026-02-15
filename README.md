# CyberShield TN

منصة تونسية للتوعية والحماية من الاحتيال الإلكتروني – مشروع لـ [Shields Up Hackathon](https://shields-up.vercel.app/challenge).

## هيكل المشروع

```
cybershield/
├── index.html          # الصفحة الرئيسية
├── css/
│   └── styles.css      # الأنماط
├── js/
│   ├── app.js          # تهيئة التطبيق
│   ├── navigation.js   # التنقل بين الصفحات
│   ├── user-level.js   # نظام المستويات
│   ├── simulations.js  # المحاكاة التفاعلية
│   ├── detector.js     # كاشف التحيل
│   ├── game.js         # لعبة اختبار التحيل
│   ├── dashboard.js    # لوحة التحكم
│   ├── render.js       # عرض المحتوى الديناميكي
│   └── utils.js        # أدوات مساعدة
└── data/               # الملفات القابلة للتعديل
    ├── config.js       # إعدادات التطبيق
    ├── levels.js       # مستويات المستخدم
    ├── statistics.js   # إحصائيات الصفحة الرئيسية
    ├── threats.js      # التهديدات الشائعة
    ├── features.js     # بطاقات الخدمات
    ├── badges.js       # الشارات
    ├── example-messages.js  # أمثلة للكاشف
    ├── simulations.js  # بيانات المحاكاة
    └── game-questions.js    # أسئلة اللعبة
```

## تعديل البيانات والتدفق

### 1. إعدادات التطبيق (`data/config.js`)
- `app_title`: اسم التطبيق
- `welcome_message`: رسالة الترحيب
- `primary_color`, `secondary_color`, ...: ألوان الواجهة

### 2. الإحصائيات (`data/statistics.js`)
تعديل أرقام إحصائيات الأمان السيبراني في الصفحة الرئيسية.

### 3. التهديدات الشائعة (`data/threats.js`)
إضافة أو تعديل البطاقات في قسم "أكثر التهديدات شيوعاً".

### 4. الخدمات (`data/features.js`)
تعديل بطاقات الخدمات وروابطها (page: 'home' | 'simulations' | 'detector' | 'game' | 'dashboard').

### 5. المحاكاة (`data/simulations.js`)
- **SIMULATIONS**: تفاصيل كل محاكاة (SMS، إيميل، واتساب، إلخ)
- **SIMULATION_LIST**: القائمة المعروضة في صفحة المحاكاة (عنوان، وصف، مدة، خطورة)

### 6. أسئلة اللعبة (`data/game-questions.js`)
إضافة أو تعديل أسئلة لعبة "اختبار التحيل". الحقل `correct` هو فهرس الإجابة الصحيحة (يبدأ من 0).

### 7. أمثلة الكاشف (`data/example-messages.js`)
الرسائل النموذجية التي يضغط عليها المستخدم لاختبار كاشف التحيل.

### 8. الشارات (`data/badges.js`)
معايير فتح الشارات: `minScore`, `minGames`, `minScans`.

## تشغيل المشروع

افتح `index.html` في المتصفح أو استخدم خادم محلي:

```bash
npx serve .
# أو
python -m http.server 8000
```

## النشر على Vercel

المشروع جاهز للنشر كموقع ثابت على Vercel.

### الطريقة 1: من الطرفية (Vercel CLI)

1. ثبّت Vercel CLI إن لم يكن موجوداً:
   ```bash
   npm i -g vercel
   ```
2. من مجلد المشروع:
   ```bash
   vercel
   ```
3. سجّل الدخول أو أنشئ حساباً على Vercel عند الطلب.
4. اختر الإعدادات الافتراضية (المشروع الحالي، لا بناء إضافي).
5. ستظهر لك رابط الموقع بعد النشر (مثل `cybershield-xxx.vercel.app`).

لنشر مباشر على الإنتاج:
```bash
vercel --prod
```

### الطريقة 2: ربط مستودع GitHub

1. ارفع المشروع إلى GitHub.
2. ادخل إلى [vercel.com](https://vercel.com) وسجّل الدخول.
3. **Add New… → Project** واختر المستودع.
4. لا تغيّر **Build Command** أو **Output Directory** (اتركها فارغة أو كما هي).
5. اضغط **Deploy**. كل دفع (push) لاحق سيُحدّث الموقع تلقائياً.

## Canva SDK

للتكامل مع Canva، أزل التعليق عن سطور الـ SDK في `index.html`:

```html
<script src="/_sdk/element_sdk.js"></script>
<script src="/_sdk/data_sdk.js"></script>
```

## الترخيص

صنع بكل ❤️ لـ Hackathon 2024
