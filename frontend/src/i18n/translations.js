// All UI text in English + Urdu. Clinic-specific facts live in data/clinic.js.
// Access with the useT() hook: const t = useT();  t("nav.book")

const translations = {
  en: {
    dir: "ltr",
    langName: "اردو", // label shown on the toggle to switch TO Urdu

    // Shown in the full-screen loader while a form is submitting. The backend
    // can take up to ~50s to wake up on a cold start, so these rotate to
    // reassure the patient that nothing is stuck.
    loader: {
      messages: [
        "Connecting to the clinic…",
        "Almost there…",
        "Just a little longer, thank you for your patience…",
      ],
    },

    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      gallery: "Gallery",
      appointment: "Appointment",
      contact: "Contact",
      book: "Book Consultation",
    },

    hero: {
      eyebrow: "Trusted Homeopathic Care",
      headline: "Gentle healing that treats the cause, not just the symptoms.",
      sub: "Personalised, natural treatment for chronic and everyday health concerns — safe and effective for the whole family.",
      ctaBook: "Book Consultation",
      ctaWhatsapp: "Chat with Us",
    },

    about: {
      eyebrow: "About the Doctor",
      title: "Care rooted in classical homeopathy",
      p1: "At Zaidi Homoeo Clinic, every patient is treated as an individual. Rather than suppressing symptoms, we look for the underlying cause and select the remedy that fits your unique case.",
      p2: "With years of clinical experience, Dr. Syed Faraz Ahmed Zaidi combines careful listening with time-tested homeopathic principles to support lasting recovery — gently and naturally.",
      points: [
        "Detailed, unhurried case-taking",
        "Individually selected remedies",
        "Follow-up at every step of treatment",
        "Natural medicines with no harsh side effects",
      ],
      cta: "Book a consultation",
      showMore: "See more",
      showLess: "See less",
      regLabel: "Reg. #",
      shccLabel: "SHCC No.",
    },

    services: {
      eyebrow: "What We Treat",
      title: "Treatments & Services",
      sub: "Homeopathy can help with a wide range of acute and chronic conditions. A few of the areas we treat:",
      cta: "Discuss your case",
    },

    why: {
      eyebrow: "Why Choose Us",
      title: "Homeopathy done with care and patience",
      items: [
        { t: "Personalised treatment", d: "Your remedy is chosen for you — not a one-size-fits-all prescription." },
        { t: "Safe & natural", d: "Gentle medicines suitable for children, adults and the elderly alike." },
        { t: "Root-cause approach", d: "We aim for lasting relief, not just short-term symptom cover." },
        { t: "Easy follow-up", d: "Reach us by phone or WhatsApp between visits whenever you need." },
      ],
    },

    products: {
      eyebrow: "Our Products",
      title: "DXN & Clinic Medicines",
      sub: "Authentic DXN Ganoderma products and clinic range medicines — available for delivery across Pakistan.",
      dxnTitle: "DXN Range",
      clinicTitle: "Clinic Range",
    },

    gallery: {
      eyebrow: "Take a Look",
      title: "Our clinic & credentials",
      sub: "A look inside the clinic, along with the doctor's degrees and registration certificates.",
      clinicPhotoAlt: "Zaidi Homoeo Clinic",
      certsTitle: "Certificates & Registrations",
      certAlt: "Certificate",
      zoomHint: "Tap to enlarge",
      close: "Close",
    },

    faq: {
      eyebrow: "Common Questions",
      title: "Frequently asked questions",
      sub: "A few things patients often ask before their first visit.",
      items: [
        {
          q: "What is homoeopathy?",
          a: "Homoeopathy is a natural system of medicine based on the principle of \"like cures like.\" It uses highly diluted natural substances to stimulate the body's own healing response, treating the person as a whole rather than just a single symptom.",
        },
        {
          q: "Why use homoeopathy?",
          a: "Homoeopathic remedies are gentle, safe for all ages, and aim to treat the root cause rather than just suppress symptoms. It's a good option for chronic conditions, allergies, and cases where conventional medicine has produced only temporary relief.",
        },
        {
          q: "Is homoeopathy safe for children and the elderly?",
          a: "Yes. Homoeopathic medicines are prepared from natural substances in very small doses and are generally well tolerated, making them suitable for infants, children, pregnant women and the elderly under proper guidance.",
        },
        {
          q: "How long does treatment take to show results?",
          a: "It varies by case. Acute problems may improve within days, while chronic, long-standing conditions can take weeks to months of consistent treatment for lasting results. The doctor will give you a realistic timeline after your first consultation.",
        },
      ],
    },

    appt: {
      eyebrow: "Appointment",
      title: "Book your visit",
      sub: "Fill in the form and we'll confirm your appointment time. Fields marked * are required.",
      name: "Full name",
      phone: "Phone number",
      email: "Email (optional)",
      service: "Concern / service",
      servicePlaceholder: "Select a concern",
      serviceGeneral: "General consultation",
      date: "Preferred date",
      time: "Preferred time",
      message: "Message (optional)",
      messagePlaceholder: "Briefly describe your problem…",
      submit: "Request Appointment",
      submitting: "Sending…",
      successTitle: "Request received",
      successMsg: "Thank you. We've received your request and will contact you shortly to confirm the timing.",
      another: "Book another",
      errorRequired: "Please enter your name and phone number.",
      errorGeneric: "Something went wrong. Please try again or contact us on WhatsApp.",
      orWhatsapp: "Prefer to chat? Message us on WhatsApp",
    },

    reviews: {
      eyebrow: "Patient Feedback",
      title: "Rate your experience",
      sub: "Already visited the clinic? Let us know how it went — the doctor reads every rating.",
      ratingLabel: "Your rating",
      name: "Your name",
      comment: "Comment (optional)",
      commentPlaceholder: "Tell us about your visit…",
      submit: "Submit Rating",
      submitting: "Sending…",
      successTitle: "Thank you!",
      successMsg: "Your rating has been sent to the doctor. We appreciate your feedback.",
      another: "Rate again",
      errorName: "Please enter your name.",
      errorRating: "Please select a star rating.",
      errorGeneric: "Something went wrong. Please try again.",
    },

    contact: {
      eyebrow: "Visit Us",
      title: "Contact & location",
      addressLabel: "Address",
      phoneLabel: "Phone",
      emailLabel: "Email",
      hoursLabel: "Opening hours",
      directions: "Get directions",
      whatsappBtn: "Chat on WhatsApp",
      callBtn: "Call now",
    },

    footer: {
      tagline: "Gentle, natural homeopathic care.",
      quickLinks: "Quick links",
      contact: "Contact",
      rights: "All rights reserved.",
      admin: "Staff login",
      disclaimer:
        "This website is for information and appointment booking. It is not a substitute for emergency medical care.",
    },

    admin: {
      title: "Appointments",
      subtitle: "Zaidi Homoeo Clinic — staff panel",
      passwordLabel: "Admin password",
      login: "Log in",
      loginError: "Wrong password. Please try again.",
      logout: "Log out",
      filterLabel: "Filter",
      all: "All",
      pending: "Pending",
      confirmed: "Confirmed",
      completed: "Completed",
      cancelled: "Cancelled",
      empty: "No appointments to show.",
      loading: "Loading…",
      total: "total",
      colName: "Patient",
      colContact: "Contact",
      colService: "Concern",
      colWhen: "Preferred",
      colStatus: "Status",
      colSubmitted: "Submitted",
      colActions: "Actions",
      delete: "Delete",
      confirmDelete: "Delete this appointment permanently?",
      backToSite: "← Back to website",
      tabAppointments: "Appointments",
      tabReviews: "Ratings",
      avgRating: "Average rating",
      reviewsEmpty: "No ratings yet.",
      reviewsTotal: "ratings",
      confirmDeleteReview: "Delete this rating permanently?",
    },
  },

  ur: {
    dir: "rtl",
    langName: "English", // label shown on the toggle to switch TO English

    loader: {
      messages: [
        "کلینک سے رابطہ کیا جا رہا ہے…",
        "بس تھوڑی دیر مزید…",
        "انتظار کا شکریہ، تقریباً مکمل ہو گیا…",
      ],
    },

    nav: {
      home: "ہوم",
      about: "تعارف",
      services: "خدمات",
      gallery: "گیلری",
      appointment: "اپائنٹمنٹ",
      contact: "رابطہ",
      book: "مشاورت کا وقت لیں",
    },

    hero: {
      eyebrow: "قابلِ اعتماد ہومیوپیتھک علاج",
      headline: "نرم علاج جو علامت نہیں، بیماری کی جڑ کا خیال رکھے۔",
      sub: "دائمی اور روزمرہ کی بیماریوں کے لیے انفرادی، قدرتی علاج — پورے خاندان کے لیے محفوظ اور مؤثر۔",
      ctaBook: "مشاورت کا وقت لیں",
      ctaWhatsapp: "ہم سے بات کریں",
    },

    about: {
      eyebrow: "ڈاکٹر کا تعارف",
      title: "کلاسیکی ہومیوپیتھی پر مبنی علاج",
      p1: "زیدی ہومیو کلینک میں ہر مریض کا علاج انفرادی طور پر کیا جاتا ہے۔ علامات کو دبانے کے بجائے ہم اصل وجہ تک پہنچتے ہیں اور آپ کے لیے موزوں ترین دوا منتخب کرتے ہیں۔",
      p2: "برسوں کے طبی تجربے کے ساتھ، ڈاکٹر سید فراز احمد زیدی مریض کی بات غور سے سن کر آزمودہ ہومیوپیتھک اصولوں کی روشنی میں پائیدار صحت یابی میں مدد دیتے ہیں — نرمی اور قدرتی انداز میں۔",
      points: [
        "تفصیلی اور اطمینان سے مرض کی جانچ",
        "ہر مریض کے لیے الگ منتخب کردہ دوا",
        "علاج کے ہر مرحلے پر فالو اپ",
        "بغیر سخت مضر اثرات کی قدرتی ادویات",
      ],
      cta: "مشورے کے لیے وقت لیں",
      showMore: "مزید دیکھیں",
      showLess: "کم dikhayein",
      regLabel: "رجسٹریشن نمبر:",
      shccLabel: "ایس ایچ سی سی نمبر:",
    },

    services: {
      eyebrow: "ہم کن امراض کا علاج کرتے ہیں",
      title: "علاج و خدمات",
      sub: "ہومیوپیتھی کئی طرح کے عارضی اور دائمی امراض میں مددگار ہے۔ چند شعبے جن کا ہم علاج کرتے ہیں:",
      cta: "اپنا مرض بتائیں",
    },

    why: {
      eyebrow: "ہمیں کیوں منتخب کریں",
      title: "توجہ اور صبر کے ساتھ ہومیوپیتھک علاج",
      items: [
        { t: "انفرادی علاج", d: "دوا خاص آپ کے لیے منتخب کی جاتی ہے، ہر ایک کے لیے ایک جیسی نہیں۔" },
        { t: "محفوظ و قدرتی", d: "بچوں، بڑوں اور بزرگوں سب کے لیے موزوں نرم ادویات۔" },
        { t: "جڑ سے علاج", d: "ہمارا مقصد وقتی نہیں بلکہ پائیدار افاقہ ہے۔" },
        { t: "آسان فالو اپ", d: "ملاقاتوں کے درمیان فون یا واٹس ایپ پر ہم سے رابطہ کریں۔" },
      ],
    },

    products: {
      eyebrow: "ہمارے مصنوعات",
      title: "ڈی ایکس این اور کلینک ادویات",
      sub: "اصل ڈی ایکس این گینوڈرما مصنوعات اور کلینک رینج ادویات — پورے پاکستان میں ڈیلیonski دستیاب۔",
      dxnTitle: "ڈی ایکس این رینج",
      clinicTitle: "کلینک رینج",
    },

    gallery: {
      eyebrow: "ایک نظر",
      title: "ہمارا کلینک اور اسناد",
      sub: "کلینک کی جھلک، ساتھ ہی ڈاکٹر کی ڈگریاں اور رجسٹریشن سرٹیفیکیٹس۔",
      clinicPhotoAlt: "زیدی ہومیو کلینک",
      certsTitle: "سرٹیفیکیٹس و رجسٹریشن",
      certAlt: "سرٹیفیکیٹ",
      zoomHint: "بڑا دیکھنے کے لیے تھپتھپائیں",
      close: "بند کریں",
    },

    faq: {
      eyebrow: "عمومی سوالات",
      title: "اکثر پوچھے جانے والے سوالات",
      sub: "چند سوالات جو مریض اکثر پہلی وزٹ سے پہلے پوچھتے ہیں۔",
      items: [
        {
          q: "ہومیوپیتھی کیا ہے؟",
          a: "ہومیوپیتھی علاج کا ایک قدرتی نظام ہے جو اس اصول پر مبنی ہے کہ \"جیسی بیماری، ویسا علاج\"۔ اس میں انتہائی باریک مقدار میں قدرتی اجزاء استعمال کیے جاتے ہیں جو جسم کی اپنی شفا یابی کی صلاحیت کو متحرک کرتے ہیں، اور صرف ایک علامت کے بجائے پورے مریض کا علاج کیا جاتا ہے۔",
        },
        {
          q: "ہومیوپیتھی کیوں اختیار کریں؟",
          a: "ہومیوپیتھک ادویات نرم، ہر عمر کے لیے محفوظ اور بیماری کی جڑ تک پہنچ کر علاج کرتی ہیں، نہ کہ صرف علامات کو دباتی ہیں۔ دائمی امراض، الرجی اور ایسے کیسز جن میں روایتی علاج سے صرف عارضی افاقہ ہوا ہو، ان کے لیے یہ ایک بہترین انتخاب ہے۔",
        },
        {
          q: "کیا یہ بچوں اور بزرگوں کے لیے محفوظ ہے؟",
          a: "جی ہاں۔ ہومیوپیتھک ادویات قدرتی اجزاء سے بہت کم مقدار میں تیار کی جاتی ہیں اور عموماً آسانی سے قبول کی جاتی ہیں، اس لیے مناسب رہنمائی کے ساتھ یہ شیرخوار بچوں، بچوں، حاملہ خواتین اور بزرگوں کے لیے موزوں ہیں۔",
        },
        {
          q: "علاج سے نتائج آنے میں کتنا وقت لگتا ہے؟",
          a: "یہ ہر کیس پر منحصر ہے۔ عارضی مسائل چند دنوں میں بہتر ہو سکتے ہیں، جبکہ پرانے اور دائمی امراض میں مستقل نتائج کے لیے مسلسل علاج کے ساتھ ہفتوں سے مہینوں تک کا وقت لگ سکتا ہے۔ پہلی مشاورت کے بعد ڈاکٹر آپ کو حقیقت پسندانہ وقت بتائیں گے۔",
        },
      ],
    },

    appt: {
      eyebrow: "اپائنٹمنٹ",
      title: "اپنی ملاقات بک کریں",
      sub: "فارم پُر کریں، ہم آپ کی اپائنٹمنٹ کا وقت کنفرم کر دیں گے۔ * والے خانے ضروری ہیں۔",
      name: "پورا نام",
      phone: "فون نمبر",
      email: "ای میل (اختیاری)",
      service: "مرض / خدمت",
      servicePlaceholder: "مرض منتخب کریں",
      serviceGeneral: "عمومی مشورہ",
      date: "پسندیدہ تاریخ",
      time: "پسندیدہ وقت",
      message: "پیغام (اختیاری)",
      messagePlaceholder: "مختصراً اپنا مسئلہ بتائیں…",
      submit: "اپائنٹمنٹ کی درخواست",
      submitting: "بھیجا جا رہا ہے…",
      successTitle: "درخواست موصول ہو گئی",
      successMsg: "شکریہ۔ آپ کی درخواست موصول ہو گئی ہے، ہم جلد وقت کنفرم کرنے کے لیے رابطہ کریں گے۔",
      another: "ایک اور بک کریں",
      errorRequired: "براہِ کرم اپنا نام اور فون نمبر درج کریں۔",
      errorGeneric: "کچھ مسئلہ ہو گیا۔ دوبارہ کوشش کریں یا واٹس ایپ پر رابطہ کریں۔",
      orWhatsapp: "بات کرنا چاہتے ہیں؟ ہمیں واٹس ایپ پر پیغام بھیجیں",
    },

    reviews: {
      eyebrow: "مریضوں کی رائے",
      title: "اپنا تجربہ بتائیں",
      sub: "کلینک آ چکے ہیں؟ ہمیں بتائیں کیسا رہا — ڈاکٹر ہر ریٹنگ خود پڑھتے ہیں۔",
      ratingLabel: "آپ کی ریٹنگ",
      name: "آپ کا نام",
      comment: "تبصرہ (اختیاری)",
      commentPlaceholder: "اپنی وزٹ کے بارے میں بتائیں…",
      submit: "ریٹنگ بھیجیں",
      submitting: "بھیجا جا رہا ہے…",
      successTitle: "شکریہ!",
      successMsg: "آپ کی ریٹنگ ڈاکٹر کو بھیج دی گئی ہے۔ آپ کی رائے کا شکریہ۔",
      another: "دوبارہ ریٹ کریں",
      errorName: "براہِ کرم اپنا نام درج کریں۔",
      errorRating: "براہِ کرم ستارے منتخب کریں۔",
      errorGeneric: "کچھ مسئلہ ہو گیا۔ دوبارہ کوشش کریں۔",
    },

    contact: {
      eyebrow: "ہم سے ملیں",
      title: "رابطہ و مقام",
      addressLabel: "پتہ",
      phoneLabel: "فون",
      emailLabel: "ای میل",
      hoursLabel: "اوقاتِ کار",
      directions: "راستہ حاصل کریں",
      whatsappBtn: "واٹس ایپ پر بات کریں",
      callBtn: "ابھی کال کریں",
    },

    footer: {
      tagline: "نرم اور قدرتی ہومیوپیتھک علاج۔",
      quickLinks: "فوری روابط",
      contact: "رابطہ",
      rights: "جملہ حقوق محفوظ ہیں۔",
      admin: "عملہ لاگ اِن",
      disclaimer:
        "یہ ویب سائٹ معلومات اور اپائنٹمنٹ بکنگ کے لیے ہے۔ یہ ہنگامی طبی امداد کا متبادل نہیں۔",
    },

    admin: {
      title: "اپائنٹمنٹس",
      subtitle: "زیدی ہومیو کلینک — عملہ پینل",
      passwordLabel: "ایڈمن پاس ورڈ",
      login: "لاگ اِن",
      loginError: "غلط پاس ورڈ۔ دوبارہ کوشش کریں۔",
      logout: "لاگ آؤٹ",
      filterLabel: "فلٹر",
      all: "سب",
      pending: "زیرِ التوا",
      confirmed: "کنفرم",
      completed: "مکمل",
      cancelled: "منسوخ",
      empty: "دکھانے کے لیے کوئی اپائنٹمنٹ نہیں۔",
      loading: "لوڈ ہو رہا ہے…",
      total: "کل",
      colName: "مریض",
      colContact: "رابطہ",
      colService: "مرض",
      colWhen: "پسندیدہ وقت",
      colStatus: "حالت",
      colSubmitted: "جمع کرایا",
      colActions: "کارروائی",
      delete: "حذف",
      confirmDelete: "کیا یہ اپائنٹمنٹ مستقل حذف کر دیں؟",
      backToSite: "← ویب سائٹ پر واپس",
      tabAppointments: "اپائنٹمنٹس",
      tabReviews: "ریٹنگز",
      avgRating: "اوسط ریٹنگ",
      reviewsEmpty: "ابھی تک کوئی ریٹنگ نہیں۔",
      reviewsTotal: "ریٹنگز",
      confirmDeleteReview: "کیا یہ ریٹنگ مستقل حذف کر دیں؟",
    },
  },
};

export default translations;
