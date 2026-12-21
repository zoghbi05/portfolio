(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio_lang';
  var EMAIL_ADDRESS = 'alzoghbi36@gmail.com';

  var I18N = {
    ar: {
      pageTitle: 'مصطفى الزغبي | مونتير وملون فيديوهات',
      metaDescription: 'مصطفى أحمد محمد الزغبي — مونتير وملون فيديوهات أحوّل اللقطات الخام لقصص بصرية مشدودة وجاهزة للنشر.',
      brandName: 'مصطفى الزغبي',
      navWork: 'الأعمال',
      navContact: 'تواصل',
      toggleLabel: 'EN',
      toggleAria: 'Switch to English',
      heroBadge: 'مصطفى أحمد محمد الزغبي · مونتير وملون فيديوهات',
      heroHeadline: 'مونتير وملون فيديوهات أحوّل اللقطات الخام لقصص بصرية مشدودة وجاهزة للنشر.',
      heroSub: 'مونتاج إبداعي، تلوين سينمائي (Color Grading)، ريلز وإعلانات مصممة لجذب الانتباه من الثانية الأولى.',
      ctaBook: 'اطلب شغل الآن',
      ctaContact: 'تواصل معي',
      ctaWork: 'شاهد الأعمال',
      workHeading: 'الأعمال المختارة',
      workCaption: 'اختر الفئة أو اضغط على أي مشروع للمشاهدة وقراءة التفاصيل',
      contactKicker: 'جاهز لمشروعك القادم',
      contactTitle: 'لنصنع قصتك البصرية القادمة',
      contactDesc: 'متاح لمشاريع المونتاج، التلوين السينمائي، الإعلانات التجارية، والريلز. أرسل تفاصيل مشروعك أو رابط اللقطات الخام وسأرد عليك سريعاً.',
      fullName: 'مصطفى أحمد محمد الزغبي',
      roleTitle: 'مونتير وملون فيديوهات',
      whatsappLabel: 'واتساب مباشر',
      emailLabel: 'البريد الإلكتروني',
      linkedinLabel: 'لينكدإن',
      facebookLabel: 'فيسبوك',
      instagramLabel: 'إنستجرام',
      copyBtn: 'نسخ',
      copiedBtn: 'تم النسخ ✓',
      footerCopy: '© 2026 مصطفى أحمد محمد الزغبي. جميع الحقوق محفوظة.',
      backToTop: 'العودة للأعلى ↑',
      openOnYoutube: 'فتح على يوتيوب',
      roleHeading: 'دوري في العمل',
      overviewHeading: 'وصف العمل',
      resultHeading: 'النتيجة',
      closeAria: 'إغلاق نافذة الفيديو',
      emptyFilter: 'قريباً سيتم إضافة أعمال في هذه الفئة',
      loadError: 'تعذر تحميل قائمة المشاريع. عند التشغيل محلياً، افتح الموقع عبر خادم محلي (مثل npx serve) أو Live Server.',
      videoFallback: 'معاينة الفيديو غير متاحة حالياً.'
    },
    en: {
      pageTitle: 'Mostafa Elzoghbi | Video Editor & Colorist',
      metaDescription: 'Mostafa Ahmed Mohamed Elzoghbi — Video Editor & Colorist turning raw footage into sharp, retention-ready stories.',
      brandName: 'Mostafa Elzoghbi',
      navWork: 'Work',
      navContact: 'Contact',
      toggleLabel: 'عربي',
      toggleAria: 'التبديل إلى العربية',
      heroBadge: 'Mostafa Elzoghbi · Video Editor & Colorist',
      heroHeadline: 'Video Editor & Colorist turning raw footage into sharp, retention-ready stories.',
      heroSub: 'Narrative editing, cinematic color grading, high-retention reels, and commercials crafted to hook viewers from frame one.',
      ctaBook: 'Book a Project',
      ctaContact: 'Contact Me',
      ctaWork: 'View Work',
      workHeading: 'Selected Work',
      workCaption: 'Filter by specialty or click any card to watch and read project notes',
      contactKicker: 'Available for new projects',
      contactTitle: 'Let’s craft your next visual story',
      contactDesc: 'Available for editing, DaVinci Resolve color grading, commercials, and short-form reels. Send your brief or raw footage link for a quick reply.',
      fullName: 'Mostafa Ahmed Mohamed Elzoghbi',
      roleTitle: 'Video Editor & Colorist',
      whatsappLabel: 'Direct WhatsApp',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      facebookLabel: 'Facebook',
      instagramLabel: 'Instagram',
      copyBtn: 'Copy',
      copiedBtn: 'Copied ✓',
      footerCopy: '© 2026 Mostafa Elzoghbi. All rights reserved.',
      backToTop: 'Back to top ↑',
      openOnYoutube: 'Open on YouTube',
      roleHeading: 'My Role',
      overviewHeading: 'Project Overview',
      resultHeading: 'Result',
      closeAria: 'Close video modal',
      emptyFilter: 'Projects in this category coming soon',
      loadError: 'Unable to load projects.json. When running locally, serve the folder over HTTP (e.g. npx serve or Live Server).',
      videoFallback: 'Video preview unavailable.'
    }
  };

  var CATEGORY_I18N = {
    'all': { ar: 'الكل', en: 'All' },
    'editing': { ar: 'مونتاج', en: 'Editing' },
    'color-grading': { ar: 'تلوين', en: 'Color Grading' },
    'reels-ads': { ar: 'ريلز وإعلانات', en: 'Reels & Ads' },
    'commercial': { ar: 'تجاري', en: 'Commercial' },
    'real-estate': { ar: 'عقاري', en: 'Real Estate' },
    'construction': { ar: 'بناء', en: 'Construction' },
    'medical': { ar: 'طبي', en: 'Medical' },
    'motion-graphics': { ar: 'موشن جرافيك', en: 'Motion Graphics' },
    'logo-animation': { ar: 'لوجو أنيميشن', en: 'Logo Animation' },
    'short-films': { ar: 'أفلام قصيرة', en: 'Short Films' },
    'podcast': { ar: 'بودكاست', en: 'Podcast' }
  };

  var state = {
    lang: getInitialLanguage(),
    activeCategory: 'all',
    categories: [],
    projects: [],
    lastFocusedTrigger: null
  };

  var dom = {
    filterBar: document.getElementById('filter-bar'),
    grid: document.getElementById('projects-grid'),
    gridStatus: document.getElementById('grid-status'),
    langToggle: document.getElementById('lang-toggle'),
    langLabel: document.getElementById('lang-label'),
    copyEmailBtn: document.getElementById('copy-email-btn'),
    modal: document.getElementById('video-modal'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalPlayerWrap: document.getElementById('modal-player-wrap'),
    modalTitle: document.getElementById('modal-title'),
    modalCategory: document.getElementById('modal-category'),
    modalAspect: document.getElementById('modal-aspect'),
    modalDuration: document.getElementById('modal-duration'),
    modalRole: document.getElementById('modal-role'),
    modalResult: document.getElementById('modal-result'),
    modalYtFallback: document.getElementById('modal-yt-fallback')
  };

  function getInitialLanguage() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'ar' || saved === 'en') {
        return saved;
      }
    } catch (e) { }
    return 'ar';
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ar[key] || '';
  }

  function localizeValue(value) {
    if (!value) return '';
    if (typeof value === 'string') return value;
    return value[state.lang] || value.en || value.ar || '';
  }

  function extractYouTubeId(input) {
    if (!input || typeof input !== 'string') return null;
    var trimmed = input.trim();

    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
      return trimmed;
    }

    try {
      var parsed = new URL(trimmed);
      var host = parsed.hostname.replace(/^www\./, '').toLowerCase();

      if (host === 'youtu.be') {
        var shortId = parsed.pathname.split('/').filter(Boolean)[0];
        return shortId && /^[a-zA-Z0-9_-]{11}$/.test(shortId) ? shortId : null;
      }

      if (host.endsWith('youtube.com') || host === 'youtube-nocookie.com') {
        var vParam = parsed.searchParams.get('v');
        if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) {
          return vParam;
        }

        var parts = parsed.pathname.split('/').filter(Boolean);
        if (parts.length >= 2 && (parts[0] === 'shorts' || parts[0] === 'embed' || parts[0] === 'live')) {
          return /^[a-zA-Z0-9_-]{11}$/.test(parts[1]) ? parts[1] : null;
        }
      }
    } catch (e) {
      return null;
    }

    return null;
  }

  function buildEmbedUrl(videoId) {
    return 'https://www.youtube.com/embed/' + encodeURIComponent(videoId) + '?rel=0&modestbranding=1&autoplay=1';
  }

  function buildThumbnailUrl(project, videoId) {
    if (project.thumbnail) return project.thumbnail;
    if (!videoId) return '';
    return 'https://img.youtube.com/vi/' + encodeURIComponent(videoId) + '/hqdefault.jpg';
  }

  function getProjectCategories(project) {
    var raw = Array.isArray(project.categories)
      ? project.categories
      : (project.category ? [project.category] : []);
    var seen = {};
    var unique = [];
    for (var i = 0; i < raw.length; i++) {
      var id = typeof raw[i] === 'string' ? raw[i].trim() : '';
      if (id && !seen[id]) {
        seen[id] = true;
        unique.push(id);
      }
    }
    return unique;
  }

  function resolveCategoryLabel(category) {
    if (!category) return '';
    var id = typeof category === 'string' ? category : category.id;
    if (typeof category === 'object' && category.label) {
      var localized = localizeValue(category.label);
      if (localized) return localized;
    }
    if (id && CATEGORY_I18N[id]) {
      return CATEGORY_I18N[id][state.lang] || CATEGORY_I18N[id].en || id;
    }
    return id || '';
  }

  function resolveTypeLabel(project) {
    if (project.typeLabel) return localizeValue(project.typeLabel);
    var catIds = getProjectCategories(project);
    if (catIds.length === 0) return '';
    var labels = catIds.map(function (catId) {
      var match = state.categories.find(function (c) {
        return c.id === catId;
      });
      return resolveCategoryLabel(match || catId);
    }).filter(Boolean);
    return labels.join(' · ');
  }

  function applyTranslations() {
    var lang = state.lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');

    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t('metaDescription'));
    }

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (key) {
        nodes[i].textContent = t(key);
      }
    }

    dom.langLabel.textContent = t('toggleLabel');
    dom.langToggle.setAttribute('aria-label', t('toggleAria'));
    dom.modalCloseBtn.setAttribute('aria-label', t('closeAria'));
  }

  function getCategoryCount(categoryId) {
    if (categoryId === 'all') return state.projects.length;
    return state.projects.filter(function (project) {
      return getProjectCategories(project).indexOf(categoryId) !== -1;
    }).length;
  }

  function renderFilters() {
    dom.filterBar.innerHTML = '';

    state.categories.forEach(function (category) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-pill' + (state.activeCategory === category.id ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', state.activeCategory === category.id ? 'true' : 'false');

      var labelSpan = document.createElement('span');
      labelSpan.textContent = resolveCategoryLabel(category);

      var countSpan = document.createElement('span');
      countSpan.className = 'filter-count';
      countSpan.textContent = String(getCategoryCount(category.id));

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener('click', function () {
        if (state.activeCategory === category.id) return;
        state.activeCategory = category.id;
        renderFilters();
        renderProjects();
      });

      dom.filterBar.appendChild(btn);
    });
  }

  function createPlayIcon() {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '20');
    svg.setAttribute('height', '20');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'currentColor');
    svg.setAttribute('aria-hidden', 'true');

    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z');
    svg.appendChild(path);
    return svg;
  }

  function createProjectCard(project) {
    var videoId = project.videoId || extractYouTubeId(project.youtubeUrl);
    var thumbUrl = buildThumbnailUrl(project, videoId);
    var titleText = localizeValue(project.title);
    var typeText = resolveTypeLabel(project);

    var card = document.createElement('button');
    card.type = 'button';
    card.className = 'project-card';
    card.setAttribute('aria-label', titleText);

    var thumbWrap = document.createElement('div');
    thumbWrap.className = 'card-thumb-wrap';

    if (thumbUrl) {
      var img = document.createElement('img');
      img.className = 'card-thumb';
      img.src = thumbUrl;
      img.alt = titleText;
      img.loading = 'lazy';
      img.decoding = 'async';

      img.addEventListener('error', function () {
        if (videoId && !img.dataset.fallbackTried) {
          img.dataset.fallbackTried = '1';
          img.src = 'https://img.youtube.com/vi/' + encodeURIComponent(videoId) + '/mqdefault.jpg';
          return;
        }
        img.remove();
        var fallback = document.createElement('div');
        fallback.className = 'card-thumb-fallback';
        fallback.textContent = typeText || 'Video';
        thumbWrap.insertBefore(fallback, thumbWrap.firstChild);
      });

      thumbWrap.appendChild(img);
    } else {
      var emptyThumb = document.createElement('div');
      emptyThumb.className = 'card-thumb-fallback';
      emptyThumb.textContent = typeText || 'Video';
      thumbWrap.appendChild(emptyThumb);
    }

    var overlay = document.createElement('div');
    overlay.className = 'card-play-overlay';
    var playCircle = document.createElement('span');
    playCircle.className = 'play-circle';
    playCircle.appendChild(createPlayIcon());
    overlay.appendChild(playCircle);
    thumbWrap.appendChild(overlay);

    if (project.aspectRatio) {
      var aspectBadge = document.createElement('span');
      aspectBadge.className = 'card-aspect';
      aspectBadge.dir = 'ltr';
      aspectBadge.textContent = project.aspectRatio;
      thumbWrap.appendChild(aspectBadge);
    }

    if (project.duration) {
      var durationBadge = document.createElement('span');
      durationBadge.className = 'card-duration';
      durationBadge.dir = 'ltr';
      durationBadge.textContent = project.duration;
      thumbWrap.appendChild(durationBadge);
    }

    var body = document.createElement('div');
    body.className = 'card-body';

    var metaRow = document.createElement('div');
    metaRow.className = 'card-meta-row';

    var typeBadge = document.createElement('span');
    typeBadge.className = 'card-type';
    typeBadge.textContent = typeText;
    metaRow.appendChild(typeBadge);

    var titleEl = document.createElement('h3');
    titleEl.className = 'card-title';
    titleEl.textContent = titleText;

    body.appendChild(metaRow);
    body.appendChild(titleEl);

    card.appendChild(thumbWrap);
    card.appendChild(body);

    card.addEventListener('click', function () {
      openModal(project, card);
    });

    return card;
  }

  function renderProjects() {
    dom.grid.innerHTML = '';
    dom.gridStatus.hidden = true;

    var filtered = state.activeCategory === 'all'
      ? state.projects
      : state.projects.filter(function (project) {
        return getProjectCategories(project).indexOf(state.activeCategory) !== -1;
      });

    if (filtered.length === 0) {
      dom.gridStatus.textContent = t('emptyFilter');
      dom.gridStatus.hidden = false;
      return;
    }

    var fragment = document.createDocumentFragment();
    filtered.forEach(function (project) {
      fragment.appendChild(createProjectCard(project));
    });
    dom.grid.appendChild(fragment);
  }

  function openModal(project, triggerEl) {
    state.lastFocusedTrigger = triggerEl || document.activeElement;

    var videoId = project.videoId || extractYouTubeId(project.youtubeUrl);
    var titleText = localizeValue(project.title);
    var typeText = resolveTypeLabel(project);
    var directYoutubeUrl = project.watchUrl || (videoId ? 'https://www.youtube.com/watch?v=' + encodeURIComponent(videoId) : (project.youtubeUrl || '#'));

    dom.modalTitle.textContent = titleText;
    dom.modalCategory.textContent = typeText;
    if (dom.modalAspect) {
      dom.modalAspect.textContent = project.aspectRatio || '';
      dom.modalAspect.hidden = !project.aspectRatio;
    }
    dom.modalDuration.textContent = project.duration || '';
    dom.modalDuration.hidden = !project.duration;
    var primaryText = localizeValue(project.role || project.description);
    var resultText = localizeValue(project.result);
    var roleBlock = dom.modalRole.closest('.detail-block');
    var resultBlock = dom.modalResult.closest('.detail-block');
    var detailsGrid = dom.modalRole.closest('.modal-details');
    var roleLabelEl = roleBlock ? roleBlock.querySelector('.detail-label') : null;

    if (roleLabelEl) {
      roleLabelEl.textContent = project.role ? t('roleHeading') : t('overviewHeading');
    }

    dom.modalRole.textContent = primaryText;
    if (roleBlock) {
      roleBlock.hidden = !primaryText;
    }

    dom.modalResult.textContent = resultText;
    if (resultBlock) {
      resultBlock.hidden = !resultText;
    }

    if (detailsGrid) {
      var visibleCount = (primaryText ? 1 : 0) + (resultText ? 1 : 0);
      detailsGrid.classList.toggle('is-single', visibleCount <= 1);
      detailsGrid.hidden = visibleCount === 0;
    }

    dom.modalYtFallback.href = directYoutubeUrl;

    dom.modalPlayerWrap.innerHTML = '';
    if (videoId) {
      var iframe = document.createElement('iframe');
      iframe.src = buildEmbedUrl(videoId);
      iframe.title = titleText;
      iframe.loading = 'lazy';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      dom.modalPlayerWrap.appendChild(iframe);
    } else {
      var fallbackBox = document.createElement('div');
      fallbackBox.className = 'card-thumb-fallback';
      fallbackBox.textContent = t('videoFallback');
      dom.modalPlayerWrap.appendChild(fallbackBox);
    }

    dom.modal.hidden = false;
    document.body.style.overflow = 'hidden';
    dom.modalCloseBtn.focus();
  }

  function closeModal() {
    if (dom.modal.hidden) return;
    dom.modal.hidden = true;
    dom.modalPlayerWrap.innerHTML = '';
    document.body.style.overflow = '';

    if (state.lastFocusedTrigger && typeof state.lastFocusedTrigger.focus === 'function') {
      state.lastFocusedTrigger.focus();
      state.lastFocusedTrigger = null;
    }
  }

  function bindEvents() {
    dom.langToggle.addEventListener('click', function () {
      state.lang = state.lang === 'ar' ? 'en' : 'ar';
      try {
        localStorage.setItem(STORAGE_KEY, state.lang);
      } catch (e) { }
      applyTranslations();
      renderFilters();
      renderProjects();
    });

    var closeTriggers = dom.modal.querySelectorAll('[data-modal-close]');
    for (var i = 0; i < closeTriggers.length; i++) {
      closeTriggers[i].addEventListener('click', closeModal);
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !dom.modal.hidden) {
        closeModal();
      }
    });

    if (dom.copyEmailBtn) {
      var copyTimer = null;
      dom.copyEmailBtn.addEventListener('click', function () {
        var onSuccess = function () {
          dom.copyEmailBtn.textContent = t('copiedBtn');
          dom.copyEmailBtn.classList.add('is-copied');
          clearTimeout(copyTimer);
          copyTimer = setTimeout(function () {
            dom.copyEmailBtn.textContent = t('copyBtn');
            dom.copyEmailBtn.classList.remove('is-copied');
          }, 2000);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(EMAIL_ADDRESS).then(onSuccess).catch(function () { });
        } else {
          var tempInput = document.createElement('input');
          tempInput.value = EMAIL_ADDRESS;
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            document.execCommand('copy');
            onSuccess();
          } catch (e) { }
          document.body.removeChild(tempInput);
        }
      });
    }
  }

  function loadPortfolioData() {
    fetch('./projects.json')
      .then(function (response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        var rawCategories = Array.isArray(data.categories) ? data.categories : [];
        var seenIds = {};
        state.categories = [];
        for (var i = 0; i < rawCategories.length; i++) {
          var cat = rawCategories[i];
          if (cat && cat.id && !seenIds[cat.id]) {
            seenIds[cat.id] = true;
            state.categories.push(cat);
          }
        }
        if (!seenIds.all) {
          state.categories.unshift({ id: 'all', label: CATEGORY_I18N.all });
        }

        state.projects = Array.isArray(data.projects) ? data.projects : [];

        var hasActiveCategory = state.categories.some(function (cat) {
          return cat.id === state.activeCategory;
        });
        if (!hasActiveCategory && state.categories.length > 0) {
          state.activeCategory = state.categories[0].id;
        }

        renderFilters();
        renderProjects();
      })
      .catch(function () {
        dom.gridStatus.textContent = t('loadError');
        dom.gridStatus.hidden = false;
      });
  }

  applyTranslations();
  bindEvents();
  loadPortfolioData();
})();
