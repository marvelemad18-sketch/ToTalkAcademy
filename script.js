/* ==========================================================================
   ToTalk Academy — script.js (vanilla JavaScript)
   1. Language switcher (English <-> Egyptian Arabic, with RTL)
   2. Mobile navigation toggle
   3. Smooth scrolling (offset for the sticky header)
   4. FAQ accordion (one answer open at a time)
   5. Enrollment form handling
   6. Scroll reveal
   7. Image fallbacks
   ========================================================================== */

(function () {
  "use strict";

  var header = document.querySelector("header");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var currentLang = "en";

  /* ==========================================================================
     1. Egyptian Arabic dictionary
     Key = the exact English text on the page (whitespace-normalised).
     To change a translation, edit the Arabic value. To translate new text you
     add to index.html, add a new "English text": "Arabic text" line.
     ========================================================================== */
  var AR = {
    /* ----- Page meta ----- */
    "ToTalk Academy | Learn English Online in Egypt | From Zero to Hero": "أكاديمية ToTalk | اتعلّم إنجليزي أونلاين في مصر | من زيرو لهيرو",
    "Master spoken English with 1-to-1 and group live sessions. Egypt's premier structured CEFR English academy from beginner to mastery.": "اتقن الإنجليزي المنطوق بسيشنز لايف فردية وجماعية. أكاديمية الإنجليزي المنظّمة حسب CEFR في مصر، من المبتدئ لحد الإتقان.",
    "ToTalk Academy | Learn English Online in Egypt": "أكاديمية ToTalk | اتعلّم إنجليزي أونلاين في مصر",
    "Structured live English sessions from Zero to Hero. Personalized 1-to-1 coaching and interactive cohorts.": "سيشنز إنجليزي لايف منظّمة من زيرو لهيرو. تدريب شخصي واحد لواحد ومجموعات تفاعلية.",

    /* ----- Navigation ----- */
    "Main navigation": "التنقّل الرئيسي",
    "Home": "الرئيسية",
    "About Us": "مين إحنا",
    "Courses": "الكورسات",
    "Learning Journey": "رحلة التعلّم",
    "Contact": "اتواصل معانا",
    "Language": "اللغة",
    "Login": "تسجيل الدخول",
    "Enroll": "سجّل دلوقتي",
    "Register": "سجّل حسابك",
    "Open navigation menu": "افتح القايمة",
    "Close navigation menu": "اقفل القايمة",
    "ToTalk Academy Logo": "شعار أكاديمية ToTalk",

    /* ----- Hero ----- */
    "From Zero to Hero": "من زيرو لهيرو",
    "Your English Journey Starts Here.": "رحلتك مع الإنجليزي بتبدأ من هنا.",
    "Build your confidence, improve your communication skills, and unlock opportunities through structured English programs designed around your goals.": "ابنِ ثقتك بنفسك، وطوّر مهارات التواصل عندك، وافتح لنفسك فرص أحسن من خلال برامج إنجليزي منظّمة متصمّمة على قد أهدافك.",
    "Know Your Level": "اكتشف مستوى إنجليزيك",
    "Start Your Journey": "ابدأ رحلتك",
    "Students learning English at ToTalk Academy": "طلبة بيتعلّموا إنجليزي في أكاديمية ToTalk",
    "ToTalk Academy owl mascot": "بومة أكاديمية ToTalk",

    /* ----- Why ToTalk ----- */
    "Why choose us": "ليه تختارنا",
    "A clearer path to confident English": "طريق أوضح لإنجليزي بثقة",
    "Qualified Instructors": "مدرّسين مؤهّلين",
    "Learn with experienced educators dedicated to practical fluency.": "اتعلّم مع مدرّسين أصحاب خبرة هدفهم توصل لطلاقة حقيقية.",
    "Structured Learning Paths": "مسارات تعلّم منظّمة",
    "Step-by-step CEFR progression from beginner foundations to mastery.": "تقدّم خطوة بخطوة حسب CEFR من أساسيات المبتدئين لحد الإتقان.",
    "Individual & Group Options": "فردي أو جماعي",
    "Choose private one-to-one coaching or dynamic cohort discussions.": "اختار بين تدريب خاص واحد لواحد أو مجموعات نقاش حيوية.",
    "Real-Life Communication": "تواصل من واقع الحياة",
    "Focus on real-world conversations, interviews, and workplace communication.": "تركيز على المحادثات الحقيقية، والإنترفيوهات، والتواصل في الشغل.",

    /* ----- Problem ----- */
    "The problem": "المشكلة",
    "Traditional methods keep you stuck": "الطرق التقليدية بتسيبك مكانك",
    "Endless Grammar Rules": "قواعد جرامر مالهاش آخر",
    "You memorize formulas for years, but freeze when it's time to speak in meetings or casual settings.": "بتحفظ قواعد سنين، وأول ما يجي وقت الكلام في اجتماع أو في موقف عادي بتتسمّر.",
    "No Real Practice": "مفيش تطبيق حقيقي",
    "Passive video courses and crowded classrooms leave you with zero personalized speaking time.": "كورسات الفيديو السلبية والفصول الزحمة مبتديكش أي وقت كلام مخصوص ليك.",
    "No Clear Path": "مفيش طريق واضح",
    "Without structured milestones, you restart from the beginning repeatedly without tangible results.": "من غير مراحل واضحة، بتلاقي نفسك بتبدأ من الأول كل مرة من غير نتيجة ملموسة.",

    /* ----- Solution ----- */
    "Our solution": "الحل عندنا",
    "How ToTalk transforms your spoken English": "إزاي ToTalk بتغيّر كلامك بالإنجليزي",
    "Interactive live sessions": "سيشنز لايف تفاعلية",
    "Active Speaking First": "الكلام الأول",
    "Every live session gives you the floor to converse, debate, and receive live pronunciation and syntax coaching.": "كل سيشن لايف بتديك الفرصة تتكلم وتتناقش وتاخد تصحيح مباشر للنطق والجُمل.",
    "Guided mentor feedback": "ملاحظات مباشرة من المدرّس",
    "Structured CEFR Levels": "مستويات CEFR منظّمة",
    "Follow a tested staircase from Zero to Hero with clear benchmarks and regular progress assessments.": "امشي على سلّم مجرَّب من زيرو لهيرو بمعايير واضحة وتقييمات تقدّم منتظمة.",
    "Accredited certificate": "شهادة معتمدة",
    "Real-World Confidence": "ثقة في الواقع",
    "Prepare for interviews, workplace presentations, and overseas travel with practical dialogue simulations.": "استعد للإنترفيوهات وعروض الشغل والسفر برّه من خلال محاكاة حوارات عملية.",

    /* ----- Courses & pricing ----- */
    "Structured learning": "تعلّم منظّم",
    "Programs built for your ambition": "برامج متصمّمة على قد طموحك",
    "Every tier includes live instruction, personalized teacher feedback, and our proven Zero-to-Hero roadmap.": "كل باقة فيها تدريس لايف، وملاحظات شخصية من المدرّس، وخريطة الطريق المجرّبة بتاعتنا من زيرو لهيرو.",
    "Foundations": "الأساسيات",
    "Build rock-solid grammar, everyday vocabulary, and conversational confidence from your very first session.": "ابنِ جرامر قوي ومفردات يومية وثقة في الكلام من أول سيشن.",
    "Starting from": "ابتداءً من",
    "EGP": "جنيه",
    "4,000 EGP": "4,000 جنيه",
    "6,000 EGP": "6,000 جنيه",
    "Core grammar & active vocabulary": "جرامر أساسي ومفردات بتستخدمها فعلاً",
    "Pronunciation & accent reduction": "النطق وتخفيف اللكنة",
    "Weekly progress evaluations": "تقييم تقدّم أسبوعي",
    "Fluency": "الطلاقة",
    "Conversational": "المحادثة",
    "Break through speaking barriers with guided debates, idiomatic fluency, and real-life situational dialogue.": "اكسر حاجز الكلام بنقاشات موجّهة، وتعبيرات اصطلاحية، وحوارات من مواقف حقيقية.",
    "Real-world conversational scenarios": "مواقف محادثة من الواقع",
    "Natural idioms & native phrasing": "تعبيرات طبيعية وصياغة زي أهل اللغة",
    "Live fluency coaching & feedback": "تدريب لايف على الطلاقة مع ملاحظات",
    "Career": "الشغل",
    "Business English": "إنجليزي البزنس",
    "Executive communication for meetings, presentations, interviews, negotiations, and high-impact writing.": "تواصل احترافي للاجتماعات والعروض والإنترفيوهات والتفاوض والكتابة المؤثّرة.",
    "Meeting moderation & pitching": "إدارة الاجتماعات وتقديم العروض",
    "Professional email & proposal writing": "كتابة الإيميلات والمقترحات باحترافية",
    "Job interview preparation": "التحضير لمقابلات الشغل",
    "Supreme Plan": "الباقة المميّزة",
    "1-to-1 Private": "خاص واحد لواحد",
    "Tailored for you": "متفصّلة عليك",
    "A 100% custom curriculum built around your exact profession, target timeline, and specific goals with priority instructor scheduling.": "منهج مخصّص 100% على قد شغلك والمدة اللي عايز توصل فيها وأهدافك، مع أولوية في مواعيد المدرّس.",
    "Dedicated private instructor": "مدرّس خاص ليك لوحدك",
    "Custom curriculum tailored to your role": "منهج مخصّص لوظيفتك",
    "Flexible reschedule options": "مرونة في تغيير المواعيد",
    "Direct tutor WhatsApp support": "تواصل مباشر مع المدرّس على واتساب",
    "Enroll in Tailored": "سجّل في الباقة المتفصّلة",

    /* ----- Mastery journey ----- */
    "The roadmap": "خريطة الطريق",
    "Our six-tier CEFR pathway takes you methodically from basic sentences to complete native-like fluency.": "مسار CEFR بتاعنا من ست مراحل بياخدك بشكل منظّم من الجُمل البسيطة لحد طلاقة زي أهل اللغة.",
    "ToTalk learning levels from Zero to Hero": "مستويات ToTalk من زيرو لهيرو",
    "Your starting line. Learn first words and sentences.": "نقطة البداية. بتتعلّم أول كلمات وجُمل.",
    "New foundations in everyday vocabulary and basic conversation.": "أساس جديد في المفردات اليومية والمحادثة البسيطة.",
    "Direct, focused speaking on familiar topics.": "كلام مباشر ومركّز في مواضيع مألوفة.",
    "Momentum builds. Hold longer, livelier conversations.": "الحماس بيزيد. بتتكلم في محادثات أطول وأحلى.",
    "Polished, confident communication at work and in life.": "تواصل متقن وواثق في الشغل وفي الحياة.",
    "Complete, native-like fluency. You've arrived.": "طلاقة كاملة زي أهل اللغة. وصلت!",

    /* ----- How it works ----- */
    "How it works": "بتشتغل إزاي",
    "Your journey in four steps": "رحلتك في أربع خطوات",
    "Choose your program": "اختار برنامجك",
    "Explore our General, Conversational, Business, or Tailored 1-to-1 tracks.": "اكتشف المسارات: العام، أو المحادثة، أو البزنس، أو الخاص واحد لواحد.",
    "Register your interest": "سجّل اهتمامك",
    "Complete the brief intake form with your learning goals and contact information.": "املا الفورم القصير بأهدافك وبيانات التواصل.",
    "Get your learning plan": "خد خطتك التعليمية",
    "Our academic team contacts you to evaluate your level and recommend your exact starting stage.": "فريقنا الأكاديمي هيتواصل معاك يحدد مستواك ويرشّحلك المرحلة اللي هتبدأ منها بالظبط.",
    "Start learning": "ابدأ التعلّم",
    "Meet your assigned instructor, access your student portal materials, and start speaking.": "هتقابل مدرّسك، وتدخل على مواد بوابة الطالب، وتبدأ تتكلم.",

    /* ----- About ----- */
    "Our story": "حكايتنا",
    "More than an academy — a community of learners": "أكتر من أكاديمية — مجتمع من المتعلّمين",
    "ToTalk Academy was founded on a simple observation: most English learners in Egypt spend years memorizing grammar rules yet struggle to speak in real-world professional and personal situations.": "أكاديمية ToTalk اتأسّست من ملاحظة بسيطة: أغلب اللي بيتعلّموا إنجليزي في مصر بيقضّوا سنين يحفظوا قواعد، ومع ذلك بيلاقوا صعوبة يتكلموا في المواقف الحقيقية، في الشغل وفي حياتهم الشخصية.",
    "We created an encouraging, structured environment where every student has a voice. Our Zero-to-Hero methodology combines CEFR standards with practical, speech-driven sessions guided by passionate educators.": "عملنا بيئة مشجّعة ومنظّمة، كل طالب فيها له صوت. منهجنا «من زيرو لهيرو» بيجمع بين معايير CEFR وسيشنز عملية قايمة على الكلام، بيقودها مدرّسين بيحبّوا شغلهم.",
    "Whether preparing for corporate presentations, IELTS examinations, or everyday conversation, we help you speak naturally and with genuine confidence.": "سواء بتجهّز لعروض الشركة، أو امتحانات الـ IELTS، أو للكلام اليومي، إحنا بنساعدك تتكلم بطبيعية وبثقة حقيقية.",
    "ToTalk Academy Classroom": "فصل في أكاديمية ToTalk",

    /* ----- Recognition ----- */
    "Recognition": "التقدير",
    "A credential that speaks for you": "شهادة بتتكلم عنك",
    "Complete your CEFR track and earn an accredited certificate that validates your spoken and written fluency for employers worldwide.": "خلّص مسار CEFR واحصل على شهادة معتمدة بتثبت طلاقتك في الكلام والكتابة لأصحاب الشغل في العالم كله.",
    "ToTalk Academy Certificate": "شهادة أكاديمية ToTalk",

    /* ----- Audience ----- */
    "Who we teach": "بندرّس لمين",
    "Built for adults and ambitious young learners": "متصمّم للكبار وللصغيرين الطموحين",
    "Adults & Professionals": "الكبار والمحترفين",
    "Accelerate your career, excel in interviews, and communicate effortlessly in global business environments.": "طوّر شغلك، وتفوّق في الإنترفيوهات، وتواصل بسهولة في بيئات البزنس العالمية.",
    "Kids & Teens": "الأطفال والمراهقين",
    "Interactive, gamified sessions that build native pronunciation, curiosity, and natural language reflexes early.": "سيشنز تفاعلية على شكل ألعاب بتبني نطق سليم وفضول وردود فعل لغوية طبيعية من بدري.",

    /* ----- FAQ ----- */
    "Questions": "أسئلة",
    "Everything you need to know": "كل اللي محتاج تعرفه",
    "What level should I start from?": "أبدأ من أنهي مستوى؟",
    "We conduct a comprehensive diagnostic assessment before your first session to place you at your exact CEFR level.": "بنعمل تقييم تشخيصي شامل قبل أول سيشن عشان نحطّك في مستوى CEFR المناسب بالظبط.",
    "How do I know my English level?": "أعرف مستوايا في الإنجليزي إزاي؟",
    "You can take our free online placement assessment or speak with an academic advisor who evaluates your speaking, vocabulary, and grammar.": "تقدر تعمل اختبار تحديد المستوى المجاني أونلاين، أو تتكلم مع مستشار أكاديمي بيقيّم كلامك ومفرداتك وجرامرك.",
    "Are classes online or offline?": "الحصص أونلاين ولا أوفلاين؟",
    "All sessions are conducted live online via interactive video classrooms with screen-sharing and instant teacher feedback.": "كل السيشنز لايف أونلاين على فصول فيديو تفاعلية فيها مشاركة شاشة وتصحيح فوري من المدرّس.",
    "How long is each level?": "كل مستوى بياخد قد إيه؟",
    "Levels are structured into intensive progressive blocks designed for tangible fluency gains without wasted time.": "المستويات مقسّمة لمراحل مكثّفة ومتدرّجة عشان تحقق تقدّم حقيقي في الطلاقة من غير وقت ضايع.",
    "How many classes per week?": "كام حصة في الأسبوع؟",
    "We offer flexible schedules ranging from 2 to 4 sessions per week depending on your target timeline and package.": "بنوفّر جداول مرنة من حصتين لـ 4 حصص في الأسبوع حسب المدة اللي عايز توصل فيها والباقة.",
    "Do I receive a certificate?": "هاخد شهادة؟",
    "Yes, every student who completes a level and passes the exit evaluation receives an official ToTalk Academy certificate.": "أيوه، أي طالب بيخلّص مستوى وينجح في التقييم النهائي بياخد شهادة رسمية من أكاديمية ToTalk.",
    "What age groups do you accept?": "بتقبلوا أعمار كام؟",
    "We welcome young learners from age 8 upward as well as university students and working professionals of all ages.": "بنرحّب بالصغيرين من سن 8 سنين فما فوق، وطلبة الجامعة، والمحترفين من كل الأعمار.",
    "Can I join if I'm starting from zero?": "ينفع أشترك وأنا بادئ من الصفر؟",
    "Absolutely. Our \"Fresh\" foundational track is engineered specifically for complete beginners with patient, step-by-step guidance.": "طبعاً. مسار \"Fresh\" الأساسي متصمّم مخصوص للمبتدئين خالص، مع إرشاد صبور خطوة بخطوة.",
    "Still have questions?": "لسه عندك أسئلة؟",
    "Our academic team is ready to assist you on WhatsApp.": "فريقنا الأكاديمي جاهز يساعدك على واتساب.",
    "Chat with an advisor on WhatsApp →": "كلّم مستشار على واتساب ←",

    /* ----- Contact form ----- */
    "Start today": "ابدأ النهارده",
    "Begin your journey": "ابدأ رحلتك",
    "Leave your details and our team will get in touch to schedule your free diagnostic assessment.": "سيب بياناتك وفريقنا هيتواصل معاك يحدد ميعاد التقييم التشخيصي المجاني.",
    "Full Name": "الاسم بالكامل",
    "Email Address": "البريد الإلكتروني",
    "WhatsApp or Phone Number": "رقم الواتساب أو التليفون",
    "Phone Number": "رقم التليفون",
    "Program of Interest (e.g. Conversational, Business)": "البرنامج اللي مهتم بيه (مثلاً المحادثة، البزنس)",
    "Program of Interest": "البرنامج اللي مهتم بيه",
    "Tell us about your learning goals...": "احكيلنا عن أهدافك في التعلّم...",
    "Message": "الرسالة",
    "Submit & Get Free Assessment": "ابعت واحجز تقييمك المجاني",
    "Please complete your name, email, and phone number.": "من فضلك اكتب اسمك وإيميلك ورقم تليفونك.",
    "Thank you! Our academic team will contact you soon to schedule your free assessment.": "شكراً ليك! فريقنا الأكاديمي هيتواصل معاك قريب عشان نحدد ميعاد تقييمك المجاني.",

    /* ----- Footer ----- */
    "© 2026 ToTalk Academy. All rights reserved.": "© 2026 أكاديمية ToTalk. جميع الحقوق محفوظة.",
    "Privacy Policy": "سياسة الخصوصية",
    "Terms of Service": "شروط الخدمة"
  };

  var TRANSLATABLE_ATTRS = ["placeholder", "aria-label", "alt"];
  var META_SELECTORS = [
    'meta[name="description"]',
    'meta[property="og:title"]',
    'meta[property="og:description"]'
  ];

  var originalText = new WeakMap();   // text node -> original string
  var originalAttrs = new WeakMap();  // element -> { attr: original }
  var originalTitle = document.title;

  function norm(s) { return s.replace(/\s+/g, " ").trim(); }

  /* t(): translate a string for the current language (used by dynamic messages) */
  function t(english) {
    return currentLang === "ar" && AR[english] ? AR[english] : english;
  }

  function textNodes() {
    var nodes = [];
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode && n.parentNode.nodeName;
        if (p === "SCRIPT" || p === "STYLE" || p === "NOSCRIPT") return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    while (walker.nextNode()) nodes.push(walker.currentNode);
    return nodes;
  }

  function translateTextNodes(toArabic) {
    textNodes().forEach(function (node) {
      if (toArabic) {
        var original = originalText.has(node) ? originalText.get(node) : node.nodeValue;
        var ar = AR[norm(original)];
        if (ar) {
          originalText.set(node, original);
          var lead = original.match(/^\s*/)[0];
          var trail = original.match(/\s*$/)[0];
          node.nodeValue = lead + ar + trail;
        }
      } else if (originalText.has(node)) {
        node.nodeValue = originalText.get(node);
      }
    });
  }

  function translateAttributes(toArabic) {
    var selector = TRANSLATABLE_ATTRS.map(function (a) { return "[" + a + "]"; }).join(",");
    document.querySelectorAll(selector).forEach(function (el) {
      var store = originalAttrs.get(el) || {};
      TRANSLATABLE_ATTRS.forEach(function (attr) {
        if (!el.hasAttribute(attr)) return;
        if (toArabic) {
          var original = attr in store ? store[attr] : el.getAttribute(attr);
          var ar = AR[norm(original)];
          if (ar) {
            store[attr] = original;
            el.setAttribute(attr, ar);
          }
        } else if (attr in store) {
          el.setAttribute(attr, store[attr]);
        }
      });
      originalAttrs.set(el, store);
    });
  }

  function translateMeta(toArabic) {
    document.title = toArabic ? (AR[norm(originalTitle)] || originalTitle) : originalTitle;
    META_SELECTORS.forEach(function (sel) {
      var el = document.querySelector(sel);
      if (!el) return;
      var store = originalAttrs.get(el) || {};
      if (toArabic) {
        var original = "content" in store ? store.content : el.getAttribute("content");
        var ar = AR[norm(original)];
        if (ar) { store.content = original; el.setAttribute("content", ar); }
      } else if ("content" in store) {
        el.setAttribute("content", store.content);
      }
      originalAttrs.set(el, store);
    });
  }

  /* ---------- Language switcher UI ---------- */
  var langButtons = document.querySelectorAll("#lang-switch [data-lang]");
  var activeClasses = ["bg-primary", "text-primary-foreground"];
  var idleClasses = ["text-muted-foreground", "hover:text-foreground"];

  function setLang(lang) {
    var toArabic = lang === "ar";
    currentLang = toArabic ? "ar" : "en";

    var root = document.documentElement;
    root.lang = toArabic ? "ar-EG" : "en";
    root.dir = toArabic ? "rtl" : "ltr";

    translateTextNodes(toArabic);
    translateAttributes(toArabic);
    translateMeta(toArabic);

    langButtons.forEach(function (btn) {
      var isActive = btn.dataset.lang === currentLang;
      btn.setAttribute("aria-pressed", String(isActive));
      activeClasses.forEach(function (c) { btn.classList.toggle(c, isActive); });
      idleClasses.forEach(function (c) { btn.classList.toggle(c, !isActive); });
    });

    /* Re-sync dynamic labels and clear any old form message */
    if (typeof refreshMenuLabel === "function") refreshMenuLabel();
    if (statusEl) { statusEl.classList.add("hidden"); statusEl.textContent = ""; }

    try { localStorage.setItem("totalk-lang", currentLang); } catch (err) { /* storage unavailable */ }
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.dataset.lang !== currentLang) setLang(btn.dataset.lang);
    });
  });

  /* ==========================================================================
     2. Mobile navigation
     ========================================================================== */
  var menuToggle = document.getElementById("menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");

  function refreshMenuLabel() {
    if (!menuToggle || !mobileMenu) return;
    var open = !mobileMenu.classList.contains("hidden");
    menuToggle.setAttribute("aria-label", t(open ? "Close navigation menu" : "Open navigation menu"));
  }

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.toggle("hidden", !open);
    menuToggle.setAttribute("aria-expanded", String(open));
    refreshMenuLabel();
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      setMenu(mobileMenu.classList.contains("hidden"));
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });

    window.matchMedia("(min-width: 768px)").addEventListener("change", function (e) {
      if (e.matches) setMenu(false);
    });
  }

  /* ==========================================================================
     3. Smooth scrolling
     ========================================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      var target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      var offset = header ? header.offsetHeight + 12 : 0;
      var top = hash === "#top" ? 0 : target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      history.pushState(null, "", hash);
    });
  });

  /* ==========================================================================
     4. FAQ accordion
     ========================================================================== */
  var faqItems = document.querySelectorAll("#faq-list details");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item) other.removeAttribute("open");
      });
    });
  });

  /* ==========================================================================
     5. Enrollment form
     Front-end only: validates and shows a confirmation.
     Connect to your backend, Formspree, Google Sheets, etc. at the marked line.
     ========================================================================== */
  var form = document.getElementById("enroll-form");
  var statusEl = document.getElementById("form-status");

  function showStatus(englishMessage, isError) {
    if (!statusEl) return;
    statusEl.textContent = t(englishMessage);
    statusEl.classList.remove("hidden");
    statusEl.classList.toggle("is-error", !!isError);
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        showStatus("Please complete your name, email, and phone number.", true);
        return;
      }

      var data = Object.fromEntries(new FormData(form).entries());
      // TODO: send `data` to your backend / form service here.
      console.info("ToTalk enrollment request:", data);

      form.reset();
      showStatus("Thank you! Our academic team will contact you soon to schedule your free assessment.", false);
    });
  }

  /* ==========================================================================
     6. Scroll reveal
     ========================================================================== */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var targets = document.querySelectorAll("main section > div > div:not(:first-child) > article, .journey-step");
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    targets.forEach(function (el) {
      el.classList.add("reveal");
      observer.observe(el);
    });
  }

  /* ==========================================================================
     7. Image fallbacks
     ========================================================================== */
  document.querySelectorAll("img").forEach(function (img) {
    img.addEventListener("error", function () { img.style.visibility = "hidden"; });
  });

  /* ==========================================================================
     Restore the visitor's saved language
     ========================================================================== */
  try {
    if (localStorage.getItem("totalk-lang") === "ar") setLang("ar");
  } catch (err) { /* storage unavailable */ }
})();
