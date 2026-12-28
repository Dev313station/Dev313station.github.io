/* Dev313station i18n — English (default) and Arabic dictionaries. */
(function () {
  'use strict';

  var STORAGE_KEY = 'dev313station.lang';
  var DEFAULT_LANG = 'en';

  var D313_I18N = {
    en: {
      'a11y.skip': 'Skip to content',
      'nav.home': 'Dev313station home',
      'nav.menu': 'Open menu',
      'nav.projects': 'Projects',
      'nav.books': 'Books',
      'nav.gallery': 'Gallery',
      'nav.links': 'Links',
      'nav.contact': 'Contact',
      'nav.langToggle': 'Switch language',
      'nav.langTarget': 'العربية',

      'hero.badge': 'LOCAL-FIRST · OPEN SOURCE',
      'hero.headline': 'Security tooling that',
      'hero.headlineAccent': 'stays on your machine.',
      'hero.sub':
        'Open-source, local-first projects for Linux and cybersecurity — English and Arabic interfaces, with nothing sent to any server.',
      'hero.ctaProjects': 'Explore projects',
      'hero.ctaGithub': 'View on GitHub',
      'hero.stat1Label': 'Projects',
      'hero.stat1Value': '3',
      'hero.stat2Label': 'Interfaces',
      'hero.stat2Value': 'AR / EN',
      'hero.stat3Label': 'Local-first',
      'hero.stat3Value': '100%',

      'projects.eyebrow': 'Projects',
      'projects.title': 'Things I build',
      'projects.intro':
        'Local-first tools for security, privacy and analysis — every project ships with Arabic and English inside the app.',
      'projects.arabicNote': 'Arabic UI is supported inside each project.',
      'projects.badgeLive': 'Published',
      'projects.soon': 'Not published yet',
      'projects.repo': 'View repository',
      'projects.defense.desc':
        'Local-first security monitoring and defense dashboard for Parrot OS and Debian: Falco, Suricata, CrowdSec, osquery, YARA-X and AIDE in a single interface.',
      'projects.cloak.desc':
        'Local-first concealment and trace-erasure dashboard for Parrot OS, built with FastAPI and React.',
      'projects.analysis.desc':
        'Local-first website analysis tool forked from Web Check: bilingual AR/EN interface, saved scan history, smart advisor and a local AI summary.',

      'books.eyebrow': 'Books',
      'books.title': 'Reading & writing',
      'books.intro':
        'Books I study and notes I write. The cards below are placeholders until the list is ready.',
      'books.soon': 'Coming soon',
      'books.placeholderTitle': 'Book title',
      'books.placeholderDesc': 'Replace this card with a book you have read or written.',

      'gallery.eyebrow': 'Gallery',
      'gallery.title': 'Screenshots & diagrams',
      'gallery.intro':
        'Labs, architecture diagrams and screenshots from my projects. Placeholders for now.',
      'gallery.placeholder': 'Image placeholder',
      'gallery.note': 'Replace these tiles with real images in assets/.',

      'links.eyebrow': 'Links',
      'links.title': 'Worth bookmarking',
      'links.intro':
        'A short curated list of the best sites and repositories for open source, AI and cybersecurity — every link checked live before it was added.',
      'links.openSource': 'Open source',
      'links.openSourceDesc': 'Code platforms, distributions, documentation and licensing.',
      'links.ai': 'Artificial intelligence',
      'links.aiDesc': 'Models, research and tools that run locally or through APIs.',
      'links.security': 'Cybersecurity',
      'links.securityDesc': 'News, standards, vulnerability databases and learning paths.',
      'links.github': 'Most starred on GitHub',
      'links.githubDesc': 'The highest-starred repositories worldwide (counts rounded).',
      'links.note': 'Curated by hand — links checked live, GitHub stars rounded (December 2026).',

      'links.githubcom.desc': 'Home of open-source code, issues and releases.',
      'links.gitlab.desc': 'Open-core Git platform with built-in CI/CD and DevOps.',
      'links.distrowatch.desc':
        'News, reviews and release tracking for every Linux and BSD distribution.',
      'links.hiwiki.desc': 'HiWiki Git Store — a curated open-source software store and aggregator.',
      'links.itsfoss.desc': 'Friendly tutorials and news about Linux and free software.',
      'links.osi.desc':
        'Open Source Initiative — steward of the Open Source Definition and license list.',
      'links.archwiki.desc': 'ArchWiki — the deepest practical Linux documentation on the web.',

      'links.huggingface.desc': 'Models, datasets and demos for open machine learning.',
      'links.openrouter.desc':
        'One API for many hosted models, with routing and price comparison.',
      'links.ollama.desc': 'Run open LLMs locally on your own machine.',
      'links.arxiv.desc': 'Latest AI research preprints, updated daily.',
      'links.hfpapers.desc':
        'Daily trending AI papers, the successor to Papers with Code.',

      'links.thehackernews.desc':
        'Fast daily coverage of breaches, vulnerabilities and malware.',
      'links.krebs.desc': 'Investigative reporting on cybercrime and security failures.',
      'links.owasp.desc': 'The Top 10 and the community standards for application security.',
      'links.mitre.desc':
        'MITRE ATT&CK — the knowledge base of real adversary tactics and techniques.',
      'links.nvd.desc':
        'NIST National Vulnerability Database with CVSS scores and CVE details.',
      'links.cisa.desc': "CISA's catalog of vulnerabilities exploited in the wild.",
      'links.portswigger.desc': 'Free, hands-on web security labs and learning paths.',

      'links.byox.desc': 'Learn programming by rebuilding databases, shells, Git and more.',
      'links.awesome.desc': 'The master index of curated awesome lists on every topic.',
      'links.publicapis.desc': 'A collective list of free APIs for side projects.',
      'links.freecodecamp.desc':
        'Open-source curriculum and codebase for learning to code.',
      'links.freebooks.desc':
        'Free programming books in many languages, maintained by the community.',
      'links.sysdesign.desc': 'Learn how to design large-scale systems step by step.',
      'links.roadmap.desc': 'Interactive roadmaps for every developer role.',
      'links.selfhosted.desc':
        'Self-hosted alternatives to cloud services, with setup notes.',
      'links.linux.desc': 'The Linux kernel source.',
      'links.react.desc': 'React — the library for component-based user interfaces.',

      'contact.eyebrow': 'Contact',
      'contact.title': 'Get in touch',
      'contact.intro': 'Find my code and projects on GitHub, or email me directly.',
      'contact.emailTitle': 'Email',
      'contact.emailDesc': 'For collaboration, questions and security reports',
      'contact.githubDesc': 'Repositories, releases and issues',
      'contact.reposTitle': 'All repositories',
      'contact.reposDesc': 'Everything public under Dev313station',

      'footer.tagline': 'Local-first security tools and open-source experiments.',
      'footer.arabic': 'Arabic UI is supported inside every project.',
      'footer.theme': 'Theme inspired by Web Check by Alicia Sykes (MIT).',
      'footer.rights': '© 2026 Dev313station',
    },
    ar: {
      'a11y.skip': 'تجاوز إلى المحتوى',
      'nav.home': 'الصفحة الرئيسية Dev313station',
      'nav.menu': 'فتح القائمة',
      'nav.projects': 'المشاريع',
      'nav.books': 'الكتب',
      'nav.gallery': 'المعرض',
      'nav.links': 'روابط',
      'nav.contact': 'التواصل',
      'nav.langToggle': 'تبديل اللغة',
      'nav.langTarget': 'English',

      'hero.badge': 'محلي أولاً · مفتوح المصدر',
      'hero.headline': 'أدوات أمنية',
      'hero.headlineAccent': 'تبقى على جهازك.',
      'hero.sub':
        'مشاريع مفتوحة المصدر تعمل محلياً في Linux والأمن السيبراني — بواجهات إنجليزية وعربية، وبلا إرسال أي شيء إلى أي خادم.',
      'hero.ctaProjects': 'استعرض المشاريع',
      'hero.ctaGithub': 'عرض على GitHub',
      'hero.stat1Label': 'مشاريع',
      'hero.stat1Value': '3',
      'hero.stat2Label': 'الواجهات',
      'hero.stat2Value': 'AR / EN',
      'hero.stat3Label': 'محلي أولاً',
      'hero.stat3Value': '100%',

      'projects.eyebrow': 'المشاريع',
      'projects.title': 'ما أبنيه',
      'projects.intro':
        'أدوات محلية أولاً للأمن والخصوصية والتحليل — كل مشروع يدعم العربية والإنجليزية داخل التطبيق نفسه.',
      'projects.arabicNote': 'واجهة اللغة العربية مدعومة داخل كل مشروع.',
      'projects.badgeLive': 'منشور',
      'projects.soon': 'لم يُنشر بعد',
      'projects.repo': 'عرض المستودع',
      'projects.defense.desc':
        'لوحة رصد ودفاع أمني محلية لـ Parrot OS وDebian: تجمع Falco وSuricata وCrowdSec وosquery وYARA-X وAIDE في واجهة واحدة.',
      'projects.cloak.desc':
        'لوحة إخفاء وإزالة آثار محلية لـ Parrot OS، مبنية بـ FastAPI وReact.',
      'projects.analysis.desc':
        'أداة تحليل مواقع محلية مشتقة من Web Check: واجهة عربية/إنجليزية، سجل فحوصات محفوظ، مستشار ذكي وملخص بالذكاء الاصطناعي المحلي.',

      'books.eyebrow': 'الكتب',
      'books.title': 'قراءة وكتابة',
      'books.intro':
        'كتب أدرسها وملاحظات أكتبها. البطاقات أدناه مؤقتة حتى تجهيز القائمة.',
      'books.soon': 'قريباً',
      'books.placeholderTitle': 'عنوان الكتاب',
      'books.placeholderDesc': 'استبدل هذه البطاقة بكتاب قرأته أو ألّفته.',

      'gallery.eyebrow': 'المعرض',
      'gallery.title': 'لقطات ومخططات',
      'gallery.intro': 'مختبرات ومخططات معمارية ولقطات من مشاريعي. مؤقتة حالياً.',
      'gallery.placeholder': 'صورة مؤقتة',
      'gallery.note': 'استبدل هذه المربعات بصور حقيقية في المجلد assets/.',

      'links.eyebrow': 'روابط',
      'links.title': 'روابط تستحق الحفظ',
      'links.intro':
        'قائمة قصيرة منسّقة بأفضل المواقع والمستودعات في المصادر المفتوحة والذكاء الاصطناعي والأمن السيبراني — كل رابط مفحوص حيّاً قبل إضافته.',
      'links.openSource': 'المصادر المفتوحة',
      'links.openSourceDesc': 'منصات الكود والتوزيعات والتوثيق والتراخيص.',
      'links.ai': 'الذكاء الاصطناعي',
      'links.aiDesc': 'نماذج وأبحاث وأدوات تعمل محلياً أو عبر واجهات API.',
      'links.security': 'الأمن السيبراني',
      'links.securityDesc': 'أخبار ومعايير وقواعد بيانات ثغرات ومسارات تعلّم.',
      'links.github': 'الأكثر نجوماً على GitHub',
      'links.githubDesc': 'المستودعات الأعلى نجوماً عالمياً (الأعداد مقرَّبة).',
      'links.note': 'مختارة يدوياً — الروابط مفحوصة حيّة، ونجوم GitHub مقرَّبة (ديسمبر 2026).',

      'links.githubcom.desc': 'موطن الأكواد مفتوحة المصدر والقضايا والإصدارات.',
      'links.gitlab.desc': 'منصة Git مفتوحة النواة مع CI/CD وDevOps مدمجين.',
      'links.distrowatch.desc': 'أخبار ومراجعات ومتابعة إصدارات كل توزيعات Linux وBSD.',
      'links.hiwiki.desc': 'HiWiki Git Store — متجر ومجمّع منسّق للبرمجيات مفتوحة المصدر.',
      'links.itsfoss.desc': 'شروحات وأخبار ودّية عن Linux والبرمجيات الحرة.',
      'links.osi.desc':
        'مبادرة المصادر المفتوحة — القيّمة على تعريف المصادر المفتوحة وقائمة الرخص.',
      'links.archwiki.desc': 'ArchWiki — أعمق توثيق عملي لـ Linux على الويب.',

      'links.huggingface.desc': 'نماذج ومجموعات بيانات وعروض تعلّم آلي مفتوحة.',
      'links.openrouter.desc':
        'واجهة API واحدة لنماذج عديدة مستضافة، مع توجيه ومقارنة أسعار.',
      'links.ollama.desc': 'تشغيل نماذج LLM المفتوحة محلياً على جهازك.',
      'links.arxiv.desc': 'أحدث أبحاث الذكاء الاصطناعي الأولية، تُحدَّث يومياً.',
      'links.hfpapers.desc':
        'الأوراق البحثية الأكثر رواجاً يومياً، خليفة Papers with Code.',

      'links.thehackernews.desc':
        'تغطية يومية سريعة للاختراقات والثغرات والبرمجيات الخبيثة.',
      'links.krebs.desc': 'تقارير استقصائية عن الجرائم الإلكترونية وإخفاقات الأمن.',
      'links.owasp.desc': 'أبرز عشرة مخاطر ومعايير المجتمع لأمن التطبيقات.',
      'links.mitre.desc':
        'MITRE ATT&CK — قاعدة معرفة تكتيكات وتقنيات الخصوم الحقيقية.',
      'links.nvd.desc':
        'قاعدة بيانات NIST للثغرات مع درجات CVSS وتفاصيل CVE.',
      'links.cisa.desc': 'فهرس CISA للثغرات المستغلّة فعلياً في الواقع.',
      'links.portswigger.desc': 'مختبرات ومسارات تعلّم مجانية عملية لأمن الويب.',

      'links.byox.desc': 'تعلّم البرمجة بإعادة بناء قواعد البيانات والأصداف وGit وغيرها.',
      'links.awesome.desc': 'الفهرس الرئيسي لقوائم awesome المنسّقة في كل موضوع.',
      'links.publicapis.desc': 'قائمة جماعية بواجهات API مجانية للمشاريع الجانبية.',
      'links.freecodecamp.desc': 'منهج ومستودع مفتوحا المصدر لتعلّم البرمجة.',
      'links.freebooks.desc': 'كتب برمجة مجانية بلغات كثيرة، يصونها المجتمع.',
      'links.sysdesign.desc': 'تعلّم تصميم الأنظمة الضخمة خطوة بخطوة.',
      'links.roadmap.desc': 'خرائط طريق تفاعلية لكل مسار مطوّر.',
      'links.selfhosted.desc': 'بدائل محلية الاستضافة للخدمات السحابية مع ملاحظات الإعداد.',
      'links.linux.desc': 'كود نواة Linux.',
      'links.react.desc': 'React — مكتبة واجهات المستخدم المبنية على المكوّنات.',

      'contact.eyebrow': 'التواصل',
      'contact.title': 'تواصل معي',
      'contact.intro': 'تجد أكوادي ومشاريعي على GitHub، أو راسلني مباشرة عبر البريد الإلكتروني.',
      'contact.emailTitle': 'البريد الإلكتروني',
      'contact.emailDesc': 'للتعاون والأسئلة والتبليغات الأمنية',
      'contact.githubDesc': 'المستودعات والإصدارات والقضايا',
      'contact.reposTitle': 'كل المستودعات',
      'contact.reposDesc': 'كل ما هو عام تحت حساب Dev313station',

      'footer.tagline': 'أدوات أمنية محلية وتجارب مفتوحة المصدر.',
      'footer.arabic': 'واجهة اللغة العربية مدعومة داخل كل مشروع.',
      'footer.theme': 'الثيم مستوحى من Web Check للمطوّرة Alicia Sykes (رخصة MIT).',
      'footer.rights': '© 2026 Dev313station',
    },
  };

  function normalize(lang) {
    return lang === 'ar' ? 'ar' : 'en';
  }

  function t(lang, key) {
    var dict = D313_I18N[normalize(lang)];
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) return dict[key];
    if (Object.prototype.hasOwnProperty.call(D313_I18N.en, key)) return D313_I18N.en[key];
    return key;
  }

  function translate(root, lang) {
    if (!root || !root.querySelectorAll) return;
    var nodes = root.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = t(lang, nodes[i].getAttribute('data-i18n'));
    }
    var ariaNodes = root.querySelectorAll('[data-i18n-aria-label]');
    for (var j = 0; j < ariaNodes.length; j++) {
      ariaNodes[j].setAttribute(
        'aria-label',
        t(lang, ariaNodes[j].getAttribute('data-i18n-aria-label')),
      );
    }
    var titleNodes = root.querySelectorAll('[data-i18n-title]');
    for (var k = 0; k < titleNodes.length; k++) {
      titleNodes[k].setAttribute('title', t(lang, titleNodes[k].getAttribute('data-i18n-title')));
    }
  }

  function apply(lang) {
    var next = normalize(lang);
    if (typeof document === 'undefined') return next;
    var html = document.documentElement;
    html.lang = next;
    html.dir = next === 'ar' ? 'rtl' : 'ltr';
    translate(document, next);
    var toggle = document.getElementById('langToggle');
    if (toggle) {
      toggle.setAttribute('lang', next === 'ar' ? 'en' : 'ar');
    }
    if (typeof CustomEvent === 'function' && typeof document.dispatchEvent === 'function') {
      document.dispatchEvent(new CustomEvent('d313:langchange', { detail: { lang: next } }));
    }
    return next;
  }

  function setLang(lang) {
    var next = apply(lang);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {}
    return next;
  }

  function getLang() {
    if (typeof document === 'undefined') return DEFAULT_LANG;
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'ar' || stored === 'en') return stored;
    } catch (e) {}
    return normalize(document.documentElement.lang);
  }

  function toggle() {
    return setLang(getLang() === 'en' ? 'ar' : 'en');
  }

  if (typeof window !== 'undefined') {
    window.D313_I18N = D313_I18N;
    window.D313i18n = {
      STORAGE_KEY: STORAGE_KEY,
      DEFAULT_LANG: DEFAULT_LANG,
      normalize: normalize,
      t: t,
      translate: translate,
      apply: apply,
      setLang: setLang,
      getLang: getLang,
      toggle: toggle,
    };
  }

  if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
      apply(getLang());
    });
  }
})();
