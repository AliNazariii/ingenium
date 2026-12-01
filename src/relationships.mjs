export const knowledgeNodes = [
  {
    id: "electromagnetic-force",
    name: "جریان و نیروی مغناطیسی",
    kind: "کشف علمی",
    year: 1820,
    period: "۱۸۲۰ میلادی · آزمایش اورستد با جریان برق و قطب‌نما",
  },
  {
    id: "induction",
    name: "القای الکترومغناطیسی",
    kind: "کشف علمی",
    year: 1831,
    period: "۱۸۳۱ میلادی · حلقهٔ القای فارادی",
  },
  {
    id: "ray-optics",
    name: "نورشناسی هندسی",
    kind: "مفهوم علمی",
    year: 1020,
    period: "سدهٔ یازدهم میلادی · پژوهش‌های ابن هیثم دربارهٔ نور",
  },
  {
    id: "boolean-algebra",
    name: "جبر بولی",
    kind: "مفهوم علمی",
    year: 1847,
    period: "۱۸۴۷ میلادی · انتشار «تحلیل ریاضی منطق» اثر بول",
  },
  {
    id: "analytical-engine",
    name: "ماشین تحلیلی",
    kind: "طرح تاریخی",
    year: 1837,
    period: "دههٔ ۱۸۳۰ میلادی · طرح‌های چارلز ببیج",
  },
  {
    id: "computer",
    name: "رایانهٔ دیجیتال",
    kind: "فناوری",
    year: 1940,
    period: "دههٔ ۱۹۴۰ میلادی · رایانه‌های دیجیتال اولیه",
  },
  {
    id: "feedback",
    name: "بازخورد منفی",
    kind: "مفهوم علمی",
    year: 1788,
    period: "۱۷۸۸ میلادی · نمونه‌ای از بازخورد مکانیکی",
  },
];

export const relationships = [
  {
    from: "electromagnetic-force",
    to: "motor",
    type: "documented",
    detail:
      "آزمایش چرخش فارادی از پژوهش دربارهٔ اثر جریان برق بر عقربهٔ مغناطیسی سرچشمه گرفت.",
    source: {
      title: "مؤسسهٔ سلطنتی بریتانیا، چرخش الکترومغناطیسی",
      url: "https://www.rigb.org/explore-science/explore/collection/michael-faradays-electric-magnetic-rotation-apparatus-motor",
    },
  },
  {
    from: "battery",
    to: "motor",
    type: "documented",
    detail:
      "در دستگاه اولیهٔ فارادی، باتری جریان لازم برای چرخش پیوسته را فراهم می‌کرد.",
    source: {
      title: "مؤسسهٔ سلطنتی بریتانیا، چرخش الکترومغناطیسی",
      url: "https://www.rigb.org/explore-science/explore/collection/michael-faradays-electric-magnetic-rotation-apparatus-motor",
    },
  },
  {
    from: "electromagnetic-force",
    to: "electromagnet",
    type: "conceptual",
    detail:
      "سیم‌پیچ حامل جریان میدان مغناطیسی پدید می‌آورد. یک هستهٔ مغناطیس‌پذیر می‌تواند این میدان را متمرکز کند.",
    source: {
      title: "مؤسسهٔ سلطنتی بریتانیا، چرخش الکترومغناطیسی",
      url: "https://www.rigb.org/explore-science/explore/collection/michael-faradays-electric-magnetic-rotation-apparatus-motor",
    },
  },
  {
    from: "induction",
    to: "generator",
    type: "documented",
    detail:
      "فارادی پس از آنکه نشان داد تغییر شار مغناطیسی می‌تواند جریان القا کند، یک مولد ساخت.",
    source: {
      title: "مؤسسهٔ سلطنتی بریتانیا، مولد فارادی",
      url: "https://www.rigb.org/explore-science/explore/collection/michael-faradays-generator",
    },
  },
  {
    from: "induction",
    to: "transformer",
    type: "documented",
    detail:
      "حلقهٔ فارادی دو سیم‌پیچ داشت و القای متقابل را نشان می‌داد؛ همان پدیده‌ای که ترانسفورماتور بر آن استوار است.",
    source: {
      title: "مؤسسهٔ سلطنتی بریتانیا، حلقهٔ القای فارادی",
      url: "https://www.rigb.org/index.php/explore-science/explore/collection/michael-faradays-ring-coil-apparatus",
    },
  },
  {
    from: "motor",
    to: "generator",
    type: "conceptual",
    detail:
      "موتور کار الکتریکی را به کار محور تبدیل می‌کند. در مولد جهت این تبدیل برعکس است.",
    source: {
      title: "مؤسسهٔ سلطنتی بریتانیا، مولد فارادی",
      url: "https://www.rigb.org/explore-science/explore/collection/michael-faradays-generator",
    },
  },
  {
    from: "gears",
    to: "clock",
    type: "technological",
    detail:
      "مجموعهٔ چرخ‌دنده‌های ساعت گشتاور را به چرخ‌دنگ می‌رساند و سرعت عقربه‌ها را تعیین می‌کند.",
    source: {
      title: "گروه موزه‌های علوم بریتانیا، سازوکار ساعت وزنه‌ای",
      url: "https://collection.sciencemuseumgroup.org.uk/objects/co8557995/gothic-style-german-chamber-clock-lantern-clock-foliot",
    },
  },
  {
    from: "gears",
    to: "calculator",
    type: "technological",
    detail:
      "چرخ‌های ارقام و سازوکار انتقال رقم، گام‌های شمارش را از یک مرتبهٔ عدد به مرتبهٔ بعد می‌برند.",
    source: {
      title: "موزهٔ تاریخ رایانه، ماشین‌حساب شیکارد و پاسکالین",
      url: "https://www.computerhistory.org/revolution/calculators/1/47",
    },
  },
  {
    from: "gears",
    to: "milling",
    type: "technological",
    detail:
      "در ماشین فرز، چرخ‌دنده‌ها نسبت سرعت محور محرک به محور ابزار یا پیشروی میز را تعیین می‌کنند.",
    source: {
      title: "موزهٔ صنایع دقیق آمریکا، ماشین فرز همه‌کارهٔ براون و شارپ",
      url: "https://americanprecision.org/learning-resources/machine-of-the-month-brown-sharpe-universal-mill/",
    },
  },
  {
    from: "pendulum",
    to: "pendulum-clock",
    type: "documented",
    detail:
      "ساعت‌سازان سدهٔ هفدهم از نوسان آونگ برای تنظیم رها شدن دندانه‌های چرخ فرار استفاده کردند.",
    source: {
      title: "موزهٔ گالیله، کاربرد آونگ در ساعت",
      url: "https://catalogue.museogalileo.it/object/ApplicationPendulumToClock.html",
    },
  },
  {
    from: "steam",
    to: "pump",
    type: "documented",
    detail:
      "ماشین بخار جَوّی نیوکامن پمپ‌های تخلیهٔ آب معدن را به حرکت درمی‌آورد.",
    source: {
      title: "انجمن مهندسان مکانیک آمریکا، موتور نیوکامن",
      url: "https://www.asme.org/about-asme/engineering-history/landmarks/70-newcomen-engine",
    },
  },
  {
    from: "governor",
    to: "steam",
    type: "documented",
    detail:
      "موتور دورانی بولتون و وات، ساختهٔ ۱۷۸۸، یک تنظیم‌کنندهٔ گریز از مرکز داشت که هنوز در نمونهٔ موزه‌ای دیده می‌شود.",
    source: {
      title: "گروه موزه‌های علوم بریتانیا، موتور بولتون و وات، ساختهٔ ۱۷۸۸",
      url: "https://collection.sciencemuseumgroup.org.uk/objects/co50948/rotative-steam-engine-by-boulton-and-watt-1788-beam-engine-steam-engine",
    },
  },
  {
    from: "feedback",
    to: "governor",
    type: "conceptual",
    detail:
      "با بالا رفتن سرعت محور، وزنه‌ها جابه‌جا می‌شوند و توان ورودی را کاهش می‌دهند.",
    source: {
      title: "گروه موزه‌های علوم بریتانیا، موتور بولتون و وات، ساختهٔ ۱۷۸۸",
      url: "https://collection.sciencemuseumgroup.org.uk/objects/co50948/rotative-steam-engine-by-boulton-and-watt-1788-beam-engine-steam-engine",
    },
  },
  {
    from: "ray-optics",
    to: "telescope",
    type: "conceptual",
    detail:
      "با رسم مسیر پرتوها می‌توان دید تصویر عدسی شیئی از درون عدسی چشمی چه زاویه‌ای در چشم می‌سازد.",
    source: {
      title: "اوپن‌استکس، میکروسکوپ‌ها و تلسکوپ‌ها",
      url: "https://openstax.org/books/university-physics-volume-3/pages/2-8-microscopes-and-telescopes",
    },
  },
  {
    from: "ray-optics",
    to: "microscope",
    type: "conceptual",
    detail:
      "شیئیِ کوتاه‌کانون و عدسی چشمی در دو مرحله تصویر نمونهٔ نزدیک را بزرگ می‌کنند.",
    source: {
      title: "اوپن‌استکس، میکروسکوپ‌ها و تلسکوپ‌ها",
      url: "https://openstax.org/books/university-physics-volume-3/pages/2-8-microscopes-and-telescopes",
    },
  },
  {
    from: "ray-optics",
    to: "camera",
    type: "conceptual",
    detail:
      "پرتوهای هر نقطهٔ صحنه در صفحهٔ حساس به نور تصویری از همان نقطه پدید می‌آورند.",
    source: {
      title: "مرکز هری رنسوم، تصویر ثبت‌شده به روش آفتاب‌نگاری نیپس",
      url: "https://www.hrc.utexas.edu/niepce-heliograph/",
    },
  },
  {
    from: "camera-obscura",
    to: "camera",
    type: "documented",
    detail:
      "نیپس هنگام جست‌وجوی راهی برای ماندگار کردن تصویرِ تشکیل‌شده در اتاق تاریک، با خود این ابزار آزمایش می‌کرد.",
    source: {
      title: "مرکز هری رنسوم، تصویر ثبت‌شده به روش آفتاب‌نگاری نیپس",
      url: "https://www.hrc.utexas.edu/niepce-heliograph/",
    },
  },
  {
    from: "boolean-algebra",
    to: "logic-gates",
    type: "documented",
    detail: "شانون جبر بول را برای طراحی مدارهای کلیدزنی به کار گرفت.",
    source: {
      title: "موزهٔ تاریخ رایانه، رایانه‌های دیجیتال چگونه «فکر» می‌کنند؟",
      url: "https://www.computerhistory.org/revolution/digital-logic/12/269",
    },
  },
  {
    from: "relay",
    to: "logic-gates",
    type: "documented",
    detail:
      "شانون نشان داد آرایش اتصال‌های رله می‌تواند شرط‌های مشخص منطق بولی را پیاده کند.",
    source: {
      title: "موزهٔ تاریخ رایانه، رایانه‌های دیجیتال چگونه «فکر» می‌کنند؟",
      url: "https://www.computerhistory.org/revolution/digital-logic/12/269",
    },
  },
  {
    from: "transistor",
    to: "logic-gates",
    type: "technological",
    detail:
      "کلیدهای نیمه‌رسانا مسیرهایی را برقرار یا قطع می‌کنند که تابع منطقی دروازه تعیین کرده است.",
    source: {
      title: "موزهٔ تاریخ رایانه، ترانزیستور تماس‌نقطه‌ای",
      url: "https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/",
    },
  },
  {
    from: "logic-gates",
    to: "computer",
    type: "technological",
    detail:
      "از ترکیب دروازه‌ها می‌توان مدارهایی برای محاسبه، تصمیم‌گیری و نگهداری اطلاعات ساخت.",
    source: {
      title: "موزهٔ تاریخ رایانه، رایانه‌های دیجیتال چگونه «فکر» می‌کنند؟",
      url: "https://www.computerhistory.org/revolution/digital-logic/12/269",
    },
  },
  {
    from: "loom",
    to: "analytical-engine",
    type: "documented",
    detail:
      "ببیج در طرح کنترل ماشین با کارت منگنه، از انتخاب نقش در دستگاه بافندگی ژاکار الهام گرفت.",
    source: {
      title: "موزهٔ تاریخ رایانه، کارت منگنه و دستگاه بافندگی ژاکار",
      url: "https://www.computerhistory.org/storageengine/punched-cards-control-jacquard-loom/",
    },
  },
  {
    from: "refrigerator",
    to: "heat-pump",
    type: "documented",
    detail:
      "چرخهٔ تراکم بخاری که برای تبرید توسعه یافت، به یکی از پایه‌های پمپ حرارتی تبدیل شد.",
    source: {
      title: "انجمن مهندسان مکانیک آمریکا، چرخهٔ تبرید تراکمی پرکینز",
      url: "https://www.asme.org/about-asme/engineering-history/landmarks/274-perkins-vapor-compression-cycle-for-refrigeration",
    },
  },
];
