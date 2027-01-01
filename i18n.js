/* Dev313station i18n — English (default) and Arabic dictionaries. */
(function () {
  'use strict';

  var STORAGE_KEY = 'dev313station.lang';
  var DEFAULT_LANG = 'en';

  var D313_I18N = {
    en: {
      'a11y.skip': 'Skip to content',
      'a11y.backToTop': 'Back to top',
      'nav.home': 'Dev313station home',
      'nav.menu': 'Open menu',
      'nav.projects': 'Projects',
      'nav.books': 'Books',
      'nav.gallery': 'Gallery',
      'nav.links': 'Links',
      'nav.awesome': 'Awesome',
      'nav.localhosting': 'Localhosting',
      'nav.contact': 'Contact',
      'nav.langToggle': 'Switch language',
      'nav.langTarget': 'العربية',
      'nav.theme': 'Toggle light / dark theme',
      'nav.template': 'Switch template',
      'nav.templateClassic': 'Classic',
      'nav.templateModern': 'Modern',

      'hero.badge': 'LOCAL-FIRST · OPEN SOURCE',
      'hero.headline': 'Security tooling that',
      'hero.headlineAccent': 'stays on your machine.',
      'hero.sub':
        'Open-source, local-first projects for Linux and cybersecurity — English and Arabic interfaces, with nothing sent to any server.',
      'hero.ctaProjects': 'Explore projects',
      'hero.ctaGithub': 'View on GitHub',
      'hero.ctaShare': 'Share',
      'hero.stat1Label': 'Projects',
      'hero.stat1Value': '3',
      'hero.stat2Label': 'Interfaces',
      'hero.stat2Value': 'AR / EN',
      'hero.stat3Label': 'Local-first',
      'hero.stat3Value': '100%',
      'hero.stat4Label': 'Curated links',
      'hero.stat4Value': '55',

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

      'links.filterLabel': 'Filter links',
      'links.filterPlaceholder': 'Filter by name, domain or topic…',
      'links.filterEmpty': 'No links match your filter.',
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

      'awesome.eyebrow': 'Awesome',
      'awesome.title': 'Awesome lists worth following',
      'awesome.intro':
        'Community-maintained "awesome" lists that map the best of open source by language, field and goal — start from the master list, then drill down.',
      'awesome.group': 'Curated awesome lists',
      'awesome.groupDesc': 'Hand-picked indexes of tools, guides and resources.',
      'awesome.note': 'Star counts rounded from GitHub (December 2026).',
      'awesome.master.desc': 'The master index of awesome lists on every topic.',
      'awesome.python.desc': 'The definitive list for "I want to do X in Python".',
      'awesome.secret.desc': 'Inspiring lists, manuals, cheatsheets and hacks for engineers.',
      'awesome.go.desc': 'Curated Go frameworks, libraries and software.',
      'awesome.hacking.desc': 'Awesome lists for hackers, pentesters and security researchers.',
      'awesome.mac.desc': 'High-quality macOS software, tools and utilities.',
      'awesome.beginners.desc': 'Open-source projects that welcome first-time contributors.',
      'awesome.interviews.desc': 'Curated interview questions for every tech role.',
      'awesome.scalability.desc': 'Patterns for scalable, reliable and performant systems.',
      'awesome.react.desc': 'Everything around the React ecosystem.',
      'awesome.cpp.desc': 'C++ frameworks, libraries and learning resources.',
      'awesome.rust.desc': 'Rust code, libraries and learning resources.',

      'localhosting.eyebrow': 'Localhosting',
      'localhosting.title': 'Free services you can host yourself',
      'localhosting.intro':
        'Self-hosted apps that run fully on your own machine or LAN — no subscription, no cloud dependency and no tracking.',
      'localhosting.group': 'Self-hosted apps',
      'localhosting.groupDesc':
        'Free software you can run locally, from one container to a full private cloud.',
      'localhosting.note': 'Star counts rounded from GitHub (December 2026).',
      'localhosting.selfhosted.desc': 'The directory of free network services you can host yourself.',
      'localhosting.n8n.desc': 'Workflow automation with native AI, run on your own server.',
      'localhosting.openwebui.desc':
        'Local AI chat interface for Ollama and OpenAI-compatible APIs.',
      'localhosting.immich.desc': 'Self-hosted photo and video backup for your phone and library.',
      'localhosting.stirling.desc': 'Local PDF editing, conversion and signing suite.',
      'localhosting.uptime.desc': 'Self-hosted uptime monitor with alerts and status pages.',
      'localhosting.hass.desc': 'Home automation that runs locally without cloud dependency.',
      'localhosting.vaultwarden.desc': 'Lightweight Bitwarden-compatible password server.',
      'localhosting.coolify.desc': 'Self-hosted PaaS alternative to Vercel and Heroku.',
      'localhosting.nocodb.desc': 'Self-hostable Airtable alternative built on SQL.',
      'localhosting.pihole.desc': 'Network-wide ad and tracker blocking for your LAN.',
      'localhosting.jellyfin.desc': 'Free media server for your own films, music and shows.',
      'localhosting.gitea.desc': 'Self-hosted Git service with issues, wiki and CI.',
      'localhosting.paperless.desc': 'Document management with OCR, tags and full-text search.',
      'localhosting.portainer.desc': 'Container management UI for local Docker and Kubernetes.',
      'localhosting.nextcloud.desc': 'Private cloud for files, calendars and contacts.',

      'contact.eyebrow': 'Contact',
      'contact.title': 'Get in touch',
      'contact.intro': 'Find my code and projects on GitHub, or email me directly.',
      'contact.emailTitle': 'Email',
      'contact.emailDesc': 'For collaboration, questions and security reports',
      'contact.copyEmail': 'Copy email',
      'contact.emailCopied': 'Email copied to clipboard',
      'contact.githubDesc': 'Repositories, releases and issues',
      'contact.reposTitle': 'All repositories',
      'contact.reposDesc': 'Everything public under Dev313station',

      'footer.tagline': 'Local-first security tools and open-source experiments.',
      'footer.arabic': 'Arabic UI is supported inside every project.',
      'footer.theme': 'Theme inspired by Web Check by Alicia Sykes (MIT).',
      'footer.updated': 'Last updated: 28 December 2026',
      'footer.rights': '© 2026 Dev313station',

      'palette.open': 'Open command palette',
      'palette.trigger': 'Search links…',
      'palette.placeholder': 'Jump to a section or search links…',
      'palette.empty': 'No results',
      'palette.hint': '↑↓ to move · Enter to open · Esc to close',
      'palette.recent': 'Recent',
      'palette.share': 'Share this page',
      'palette.qr': 'Show QR code',
      'palette.print': 'Print / save as PDF',
      'palette.density': 'Toggle compact view',

      'fav.add': 'Add to favorites',
      'fav.remove': 'Remove from favorites',
      'fav.filter': 'Favorites only',

      'share.copied': 'Link copied to clipboard',
      'share.qrTitle': 'Scan to open this page',
      'share.copyLink': 'Copy link',
      'share.close': 'Close',

      'notfound.eyebrow': 'Error 404',
      'notfound.title': 'This page does not exist',
      'notfound.desc':
        'The link may be broken or the page may have moved. Search the curated links or jump to a section below.',
      'notfound.search': 'Search',
      'notfound.searchPlaceholder': 'Search links by name or topic…',
      'notfound.home': 'Back to home',
      'notfound.links': 'Browse curated links',
      'notfound.awesome': 'Awesome lists',
      'notfound.localhosting': 'Self-hosted apps',
      'notfound.contact': 'Contact',
    },
    ar: {
      'a11y.skip': 'تجاوز إلى المحتوى',
      'a11y.backToTop': 'العودة إلى الأعلى',
      'nav.home': 'الصفحة الرئيسية Dev313station',
      'nav.menu': 'فتح القائمة',
      'nav.projects': 'المشاريع',
      'nav.books': 'الكتب',
      'nav.gallery': 'المعرض',
      'nav.links': 'روابط',
      'nav.awesome': 'قوائم Awesome',
      'nav.localhosting': 'استضافة محلية',
      'nav.contact': 'التواصل',
      'nav.langToggle': 'تبديل اللغة',
      'nav.langTarget': 'English',
      'nav.theme': 'تبديل الوضع الفاتح/الداكن',
      'nav.template': 'تبديل القالب',
      'nav.templateClassic': 'Classic',
      'nav.templateModern': 'Modern',

      'hero.badge': 'محلي أولاً · مفتوح المصدر',
      'hero.headline': 'أدوات أمنية',
      'hero.headlineAccent': 'تبقى على جهازك.',
      'hero.sub':
        'مشاريع مفتوحة المصدر تعمل محلياً في Linux والأمن السيبراني — بواجهات إنجليزية وعربية، وبلا إرسال أي شيء إلى أي خادم.',
      'hero.ctaProjects': 'استعرض المشاريع',
      'hero.ctaGithub': 'عرض على GitHub',
      'hero.ctaShare': 'مشاركة',
      'hero.stat1Label': 'مشاريع',
      'hero.stat1Value': '3',
      'hero.stat2Label': 'الواجهات',
      'hero.stat2Value': 'AR / EN',
      'hero.stat3Label': 'محلي أولاً',
      'hero.stat3Value': '100%',
      'hero.stat4Label': 'روابط مختارة',
      'hero.stat4Value': '55',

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

      'links.filterLabel': 'فلترة الروابط',
      'links.filterPlaceholder': 'فلترة بالاسم أو النطاق أو الموضوع…',
      'links.filterEmpty': 'لا توجد روابط تطابق الفلترة.',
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

      'awesome.eyebrow': 'Awesome',
      'awesome.title': 'قوائم Awesome التي تستحق المتابعة',
      'awesome.intro':
        'قوائم "awesome" التي يصونها المجتمع وترسم أفضل ما في المصادر المفتوحة حسب اللغة والمجال والهدف — ابدأ من القائمة الرئيسية ثم تعمّق منها.',
      'awesome.group': 'قوائم Awesome المنسّقة',
      'awesome.groupDesc': 'فهارس مختارة بعناية للأدوات والأدلة والموارد.',
      'awesome.note': 'أعداد النجوم مقرَّبة من GitHub (ديسمبر 2026).',
      'awesome.master.desc': 'الفهرس الرئيسي لقوائم awesome في كل موضوع.',
      'awesome.python.desc': 'القائمة المرجعية لسؤال "أريد أن أفعل كذا في Python".',
      'awesome.secret.desc': 'قوائم ومراجع وأوراق غش وأفكار ملهمة للمهندسين.',
      'awesome.go.desc': 'أطر ومكتبات وبرمجيات Go منسّقة.',
      'awesome.hacking.desc': 'قوائم awesome للهاكرز ومختبري الاختراق وباحثي الأمن.',
      'awesome.mac.desc': 'برمجيات وأدوات macOS عالية الجودة.',
      'awesome.beginners.desc': 'مشاريع مفتوحة المصدر ترحّب بالمساهمين الجدد.',
      'awesome.interviews.desc': 'أسئلة مقابلات منسّقة لكل مسار تقني.',
      'awesome.scalability.desc': 'أنماط لبناء أنظمة قابلة للتوسّع وموثوقة وعالية الأداء.',
      'awesome.react.desc': 'كل ما يتعلق بمنظومة React.',
      'awesome.cpp.desc': 'أطر ومكتبات وموارد تعليمية لـ C++.',
      'awesome.rust.desc': 'أكواد ومكتبات وموارد تعليمية لـ Rust.',

      'localhosting.eyebrow': 'استضافة محلية',
      'localhosting.title': 'خدمات مجانية تستضيفها بنفسك',
      'localhosting.intro':
        'تطبيقات تستضيفها بالكامل على جهازك أو شبكتك المحلية — بلا اشتراك ولا اعتماد على السحابة ولا تتبّع.',
      'localhosting.group': 'تطبيقات الاستضافة الذاتية',
      'localhosting.groupDesc':
        'برمجيات مجانية تشغّلها محلياً، من حاوية واحدة إلى سحابة خاصة كاملة.',
      'localhosting.note': 'أعداد النجوم مقرَّبة من GitHub (ديسمبر 2026).',
      'localhosting.selfhosted.desc': 'دليل الخدمات الشبكية المجانية التي تستضيفها بنفسك.',
      'localhosting.n8n.desc': 'أتمتة سير العمل بذكاء اصطناعي مدمج على خادمك.',
      'localhosting.openwebui.desc': 'واجهة دردشة ذكاء اصطناعي محلية لـ Ollama وواجهات OpenAI.',
      'localhosting.immich.desc': 'نسخ احتياطي للصور والفيديو على جهازك.',
      'localhosting.stirling.desc': 'تحرير وتحويل وتوقيع ملفات PDF محلياً.',
      'localhosting.uptime.desc': 'مراقبة توفّر الخدمات مع تنبيهات وصفحات حالة.',
      'localhosting.hass.desc': 'أتمتة المنزل تعمل محلياً بلا اعتماد على السحابة.',
      'localhosting.vaultwarden.desc': 'خادم كلمات مرور خفيف متوافق مع Bitwarden.',
      'localhosting.coolify.desc': 'بديل PaaS تستضيفه بنفسك عن Vercel وHeroku.',
      'localhosting.nocodb.desc': 'بديل Airtable قابل للاستضافة الذاتية فوق SQL.',
      'localhosting.pihole.desc': 'حجب الإعلانات والمتتبعات على مستوى الشبكة المحلية.',
      'localhosting.jellyfin.desc': 'خادم وسائط مجاني لأفلامك وموسيقاك ومسلسلاتك.',
      'localhosting.gitea.desc': 'خدمة Git تستضيفها بنفسك مع القضايا والويكي وCI.',
      'localhosting.paperless.desc': 'إدارة مستندات مع OCR ووسوم وبحث نصي كامل.',
      'localhosting.portainer.desc': 'واجهة إدارة حاويات Docker وKubernetes محلياً.',
      'localhosting.nextcloud.desc': 'سحابة خاصة للملفات والتقويم وجهات الاتصال.',

      'contact.eyebrow': 'التواصل',
      'contact.title': 'تواصل معي',
      'contact.intro': 'تجد أكوادي ومشاريعي على GitHub، أو راسلني مباشرة عبر البريد الإلكتروني.',
      'contact.emailTitle': 'البريد الإلكتروني',
      'contact.emailDesc': 'للتعاون والأسئلة والتبليغات الأمنية',
      'contact.copyEmail': 'نسخ البريد',
      'contact.emailCopied': 'تم نسخ البريد إلى الحافظة',
      'contact.githubDesc': 'المستودعات والإصدارات والقضايا',
      'contact.reposTitle': 'كل المستودعات',
      'contact.reposDesc': 'كل ما هو عام تحت حساب Dev313station',

      'footer.tagline': 'أدوات أمنية محلية وتجارب مفتوحة المصدر.',
      'footer.arabic': 'واجهة اللغة العربية مدعومة داخل كل مشروع.',
      'footer.theme': 'الثيم مستوحى من Web Check للمطوّرة Alicia Sykes (رخصة MIT).',
      'footer.updated': 'آخر تحديث: 28 ديسمبر 2026',
      'footer.rights': '© 2026 Dev313station',

      'palette.open': 'فتح لوحة الأوامر',
      'palette.trigger': 'ابحث في الروابط…',
      'palette.placeholder': 'انتقل إلى قسم أو ابحث في الروابط…',
      'palette.empty': 'لا نتائج',
      'palette.hint': '↑↓ للتنقل · Enter للفتح · Esc للإغلاق',
      'palette.recent': 'الأخيرة',
      'palette.share': 'مشاركة هذه الصفحة',
      'palette.qr': 'عرض رمز QR',
      'palette.print': 'طباعة / حفظ PDF',
      'palette.density': 'تبديل العرض المضغوط',

      'fav.add': 'أضف إلى المفضلة',
      'fav.remove': 'إزالة من المفضلة',
      'fav.filter': 'المفضلة فقط',

      'share.copied': 'تم نسخ الرابط إلى الحافظة',
      'share.qrTitle': 'امسح الرمز لفتح الصفحة',
      'share.copyLink': 'نسخ الرابط',
      'share.close': 'إغلاق',

      'notfound.eyebrow': 'خطأ 404',
      'notfound.title': 'هذه الصفحة غير موجودة',
      'notfound.desc':
        'قد يكون الرابط معطوباً أو نُقلت الصفحة. ابحث في الروابط المختارة أو انتقل إلى أحد الأقسام أدناه.',
      'notfound.search': 'بحث',
      'notfound.searchPlaceholder': 'ابحث في الروابط بالاسم أو الموضوع…',
      'notfound.home': 'العودة إلى الرئيسية',
      'notfound.links': 'استعرض الروابط المختارة',
      'notfound.awesome': 'قوائم Awesome',
      'notfound.localhosting': 'تطبيقات الاستضافة الذاتية',
      'notfound.contact': 'التواصل',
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
    var placeholderNodes = root.querySelectorAll('[data-i18n-placeholder]');
    for (var m = 0; m < placeholderNodes.length; m++) {
      placeholderNodes[m].setAttribute(
        'placeholder',
        t(lang, placeholderNodes[m].getAttribute('data-i18n-placeholder')),
      );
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
    try {
      if (typeof window !== 'undefined' && window.history && window.history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set('lang', next);
        window.history.replaceState(null, '', url.toString());
      }
    } catch (e) {}
    return next;
  }

  function getLang() {
    if (typeof document === 'undefined') return DEFAULT_LANG;
    try {
      var fromUrl = new URLSearchParams(window.location.search).get('lang');
      if (fromUrl === 'ar' || fromUrl === 'en') return fromUrl;
    } catch (e) {}
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'ar' || stored === 'en') return stored;
    } catch (e) {}
    var browser = typeof navigator !== 'undefined' && navigator.language ? navigator.language : '';
    if (/^ar/i.test(browser)) return 'ar';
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
