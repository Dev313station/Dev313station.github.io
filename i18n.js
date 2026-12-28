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
