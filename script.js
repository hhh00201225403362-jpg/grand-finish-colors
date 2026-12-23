/* ==========================================================================
   Grand Finish Colors — Interactive Landing Page Logic
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Utilities ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 3200);
  }

  /* ---------- Sticky Header & Mobile Nav ---------- */
  const header = $('#site-header');
  const menuToggle = $('#menu-toggle');
  const mobileNav = $('#mobile-nav');
  const navLinks = $$('#nav-links a');
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function updateHeader() {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    const scrollPos = window.scrollY + 140;
    let currentId = '';
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((a) => {
      const target = a.getAttribute('href').slice(1);
      a.classList.toggle('active', target === currentId);
    });
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    $$('a', mobileNav).forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Scroll Reveal Animations ---------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
    setTimeout(() => revealEls.forEach((el) => el.classList.add('is-visible')), 700);
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Interactive Color Atelier ---------- */
  const COLORS = [
    {
      id: 'petrol',
      name: 'بترولي ملكي عميق',
      short: 'بترولي ملكي',
      code: 'GFC-402',
      hex: '#1F4F56',
      pairings: ['#EAE3D5', '#B9925B', '#3E332B'],
      note: 'يتناغم مع الأبيض الكريمي الدافئ، الخشب الجوزي، ولمسات النحاس المطفي.'
    },
    {
      id: 'obsidian',
      name: 'فحمي أوبسيديان',
      short: 'فحمي داكن',
      code: 'GFC-101',
      hex: '#222428',
      pairings: ['#D4AF72', '#EDE8DF', '#6B5642'],
      note: 'خيار مثالي لجدار التلفاز أو الريسبشن مع إضاءة مخفية دافئة وعروق ذهبية ناعمة.'
    },
    {
      id: 'terracotta',
      name: 'تيراكوتا صحراوي',
      short: 'تيراكوتا دافئ',
      code: 'GFC-508',
      hex: '#9E533E',
      pairings: ['#EFE7DA', '#706357', '#C9A46A'],
      note: 'يمنح غرف الطعام والمداخل طابعاً معمارياً دافئاً يتكامل مع الكتان والحجر الفاتح.'
    },
    {
      id: 'emerald',
      name: 'زمردي ليلي هادئ',
      short: 'زمردي ليلي',
      code: 'GFC-308',
      hex: '#1F3C35',
      pairings: ['#F2ECE1', '#D4AF72', '#8B7B68'],
      note: 'درجة راقية تبرز جمال المكاتب الخاصة والمجالس بلمسة فخامة متزنة.'
    },
    {
      id: 'sage',
      name: 'أخضر سيج معماري',
      short: 'أخضر سيج',
      code: 'GFC-312',
      hex: '#5D6E5C',
      pairings: ['#F4F0E8', '#C6B49D', '#3F3B36'],
      note: 'مثالي لغرف النوم والمعيشة لأنه يهدّئ المساحة ويستجيب بروعة للإضاءة النهارية.'
    },
    {
      id: 'travertine',
      name: 'ترافرتين رملي دافئ',
      short: 'ترافرتين رملي',
      code: 'GFC-209',
      hex: '#9B8972',
      pairings: ['#F5F1EA', '#2C2A27', '#C8A56E'],
      note: 'قاعدة محايدة فاخرة تناسب الشقق المودرن والنيوكلاسيك مع جميع درجات الخشب.'
    }
  ];

  const FINISHES = {
    matte: {
      label: 'مطفي ناعم',
      desc: 'تشطيب مطفي يخفي عيوب السطح الدقيقة ويمنح ملمساً مخملياً هادئاً بدون انعكاس.',
      sheen: 'linear-gradient(125deg, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.18) 100%)'
    },
    satin: {
      label: 'حريري',
      desc: 'تشطيب حريري ناعم يوازن بين العمق والضوء وسهل التنظيف والغسيل.',
      sheen: 'linear-gradient(118deg, rgba(255,248,232,0.16) 0%, rgba(255,248,232,0.02) 48%, rgba(0,0,0,0.22) 100%)'
    },
    velvet: {
      label: 'قطيفة مخملية',
      desc: 'ملمس قطيفة غني يتغير ظله مع زاوية الإضاءة لإبراز الجدار كعنصر فني.',
      sheen: 'radial-gradient(ellipse at 72% 28%, rgba(255,242,216,0.24) 0%, rgba(255,255,255,0.04) 40%, rgba(0,0,0,0.28) 100%)'
    },
    metallic: {
      label: 'معدني ذهبي',
      desc: 'بريق معدني دافئ مستوحى من الدهانات الإيطالية الفاخرة وعروق الذهب المطفي.',
      sheen: 'linear-gradient(132deg, rgba(229,200,148,0.34) 0%, rgba(212,175,114,0.1) 36%, rgba(12,13,15,0.25) 68%, rgba(229,200,148,0.22) 100%)'
    }
  };

  let selectedColor = COLORS[0];
  let selectedFinish = 'satin';

  const swatchGrid = $('#swatch-grid');
  const wallStage = $('#wall-stage');
  const wallSheen = $('#wall-sheen');
  const previewName = $('#preview-color-name');
  const previewFinishDesc = $('#preview-finish-desc');
  const previewCode = $('#preview-color-code');
  const pairingSwatches = $('#pairing-swatches');
  const pairingNote = $('#pairing-note');

  function renderSwatches() {
    if (!swatchGrid) return;
    swatchGrid.innerHTML = COLORS.map(
      (c) => `
      <button type="button" class="swatch-btn ${c.id === selectedColor.id ? 'active' : ''}" data-color-id="${c.id}" aria-pressed="${c.id === selectedColor.id}">
        <span class="swatch-dot" style="background-color: ${c.hex};"></span>
        <span class="swatch-name">${c.short}</span>
      </button>
    `
    ).join('');

    $$('.swatch-btn', swatchGrid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const match = COLORS.find((c) => c.id === btn.dataset.colorId);
        if (!match) return;
        selectedColor = match;
        updateAtelier();
      });
    });
  }

  function updateAtelier() {
    const finish = FINISHES[selectedFinish];
    if (wallStage) wallStage.style.backgroundColor = selectedColor.hex;
    if (wallSheen) wallSheen.style.background = finish.sheen;
    if (previewName) previewName.textContent = selectedColor.name;
    if (previewFinishDesc) previewFinishDesc.textContent = finish.desc;
    if (previewCode) previewCode.textContent = `${selectedColor.code} · ${selectedColor.hex}`;
    if (pairingNote) pairingNote.textContent = selectedColor.note;
    if (pairingSwatches) {
      pairingSwatches.innerHTML = selectedColor.pairings
        .map((hex) => `<span class="pairing-chip" style="background-color: ${hex};" title="${hex}"></span>`)
        .join('');
    }
    $$('.swatch-btn', swatchGrid).forEach((btn) => {
      const active = btn.dataset.colorId === selectedColor.id;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    $$('.finish-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.finish === selectedFinish);
    });
  }

  $$('.finish-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedFinish = btn.dataset.finish;
      updateAtelier();
    });
  });

  const applyColorBtn = $('#apply-color-btn');
  if (applyColorBtn) {
    applyColorBtn.addEventListener('click', () => {
      const notes = $('#project-notes');
      const serviceSelect = $('#service-type');
      const finishLabel = FINISHES[selectedFinish].label;
      const line = `اللون المفضل من مختبر الألوان: ${selectedColor.name} (${selectedColor.code}) — تشطيب ${finishLabel}.`;
      if (notes) {
        notes.value = notes.value.trim() ? `${notes.value.trim()}\n${line}` : line;
      }
      if (serviceSelect && (selectedFinish === 'velvet' || selectedFinish === 'metallic')) {
        serviceSelect.value = 'دهانات ديكورية (قطيفة / ستوكو / ترافرتين / مارمورينو)';
      }
      $('#contact').scrollIntoView({ behavior: 'smooth' });
      showToast('تمت إضافة اللون المختار إلى نموذج طلب المعاينة');
    });
  }

  renderSwatches();
  updateAtelier();

  /* ---------- Portfolio Filtering & Lightbox ---------- */
  const filterBtns = $$('#portfolio-filters .filter-btn');
  const projectCards = $$('#portfolio-grid .project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      projectCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('hidden', !show);
      });
    });
  });

  const lightbox = $('#lightbox');
  const lbImg = $('#lightbox-img');
  const lbTitle = $('#lightbox-title');
  const lbCat = $('#lightbox-cat');
  const lbSpecs = $('#lightbox-specs');
  const lbClose = $('#lightbox-close');

  function openLightbox(card) {
    const img = $('img', card);
    lbImg.src = img ? img.src : '';
    lbImg.alt = img ? img.alt : card.dataset.title;
    lbTitle.textContent = card.dataset.title || '';
    lbCat.textContent = card.dataset.cat || '';
    lbSpecs.innerHTML = `
      <div><strong>المساحة</strong>${card.dataset.area || '-'}</div>
      <div><strong>التشطيب</strong>${card.dataset.finish || '-'}</div>
      <div><strong>الدرجة</strong>${card.dataset.color || '-'}</div>
      <div><strong>المدة</strong>${card.dataset.duration || '-'}</div>
    `;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  projectCards.forEach((card) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  /* ---------- Smart Cost Estimator ---------- */
  const areaSlider = $('#area-slider');
  const areaDisplay = $('#area-display');
  const estimateRange = $('#estimate-range');
  const estimateDuration = $('#estimate-duration');

  let estTier = 'premium';
  let estScope = 'interior';

  const TIER_RATES = {
    classic: { label: 'كلاسيك أنيق', min: 175, max: 225, daysPer100: 6 },
    premium: { label: 'بريميوم مودرن', min: 250, max: 320, daysPer100: 8 },
    luxury: { label: 'ألترا لوكس ديكوري', min: 360, max: 465, daysPer100: 11 }
  };

  function formatEGP(num) {
    return Math.round(num / 100) * 100;
  }

  function updateEstimator() {
    if (!areaSlider) return;
    const area = Number(areaSlider.value);
    const rate = TIER_RATES[estTier];
    const scopeMultiplier = estScope === 'both' ? 1.42 : 1;

    const low = formatEGP(area * rate.min * scopeMultiplier);
    const high = formatEGP(area * rate.max * scopeMultiplier);
    const minDays = Math.max(4, Math.round((area / 100) * rate.daysPer100 * (estScope === 'both' ? 1.35 : 1)));
    const maxDays = minDays + 3;

    if (areaDisplay) areaDisplay.textContent = `${area} م²`;
    if (estimateRange) {
      estimateRange.textContent = `${low.toLocaleString('en-US')} – ${high.toLocaleString('en-US')} ج.م`;
    }
    if (estimateDuration) {
      estimateDuration.textContent = `المدة التقريبية للتنفيذ: ${minDays} – ${maxDays} يوم عمل`;
    }
  }

  if (areaSlider) areaSlider.addEventListener('input', updateEstimator);

  $$('#tier-options .option-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      estTier = btn.dataset.tier;
      $$('#tier-options .option-pill').forEach((b) => b.classList.toggle('active', b === btn));
      updateEstimator();
    });
  });

  $$('#scope-options .option-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      estScope = btn.dataset.scope;
      $$('#scope-options .option-pill').forEach((b) => b.classList.toggle('active', b === btn));
      updateEstimator();
    });
  });

  const applyEstimateBtn = $('#apply-estimate-btn');
  if (applyEstimateBtn) {
    applyEstimateBtn.addEventListener('click', () => {
      const area = Number(areaSlider.value);
      const scopeText = estScope === 'both' ? 'داخلي + واجهة خارجية' : 'داخلي فقط';
      const summary = `تقدير مبدئي: مساحة ${area} م² — مستوى ${TIER_RATES[estTier].label} (${scopeText}) — النطاق ${estimateRange.textContent}.`;
      const notes = $('#project-notes');
      if (notes) {
        notes.value = notes.value.trim() ? `${notes.value.trim()}\n${summary}` : summary;
      }
      $('#contact').scrollIntoView({ behavior: 'smooth' });
      showToast('تم إرفاق التقدير المبدئي في نموذج المعاينة');
    });
  }

  updateEstimator();

  /* ---------- Social Links Placeholder Notice ---------- */
  $$('[data-copy-notice]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (link.getAttribute('href') === '#contact') {
        e.preventDefault();
        showToast(link.dataset.copyNotice);
      }
    });
  });

  /* ---------- Booking Form ---------- */
  const form = $('#booking-form');
  const formSuccess = $('#form-success');
  const formSuccessText = $('#form-success-text');
  const copyRequestBtn = $('#copy-request-btn');
  const resetFormBtn = $('#reset-form-btn');
  let lastSummary = '';

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#client-name').value.trim();
      const phone = $('#client-phone').value.trim();
      const city = $('#client-city').value.trim() || 'غير محدد';
      const service = $('#service-type').value;
      const notes = $('#project-notes').value.trim() || 'لا توجد ملاحظات إضافية';

      if (!name || !phone) {
        showToast('من فضلك أدخل الاسم ورقم الموبايل أولاً');
        if (!name) $('#client-name').focus();
        else $('#client-phone').focus();
        return;
      }

      lastSummary =
        `طلب معاينة — Grand Finish Colors (أيمن العجمي للدهانات والديكورات)\n` +
        `الاسم: ${name}\n` +
        `الهاتف: ${phone}\n` +
        `المنطقة: ${city}\n` +
        `الخدمة: ${service}\n` +
        `التفاصيل: ${notes}`;

      const waBtn = $('#open-wa-btn');
      if (waBtn) {
        waBtn.href = `https://wa.me/201225403362?text=${encodeURIComponent(lastSummary)}`;
      }

      formSuccessText.textContent = `شكراً يا ${name}! تم تجهيز طلب المعاينة (${service}). اضغط «أرسل عبر واتساب» لإرسال التفاصيل مباشرة إلى 01225403362، أو عبر صفحتنا على فيسبوك.`;
      formSuccess.classList.add('visible');
      showToast('تم تجهيز طلب المعاينة بنجاح');
    });
  }

  async function copySummary(msg) {
    if (!lastSummary) return;
    try {
      await navigator.clipboard.writeText(lastSummary);
      showToast(msg || 'تم نسخ تفاصيل الطلب إلى الحافظة');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = lastSummary;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(msg || 'تم نسخ تفاصيل الطلب');
    }
  }

  if (copyRequestBtn) {
    copyRequestBtn.addEventListener('click', () => copySummary('تم نسخ تفاصيل الطلب إلى الحافظة'));
  }

  const openFbBtn = $('#open-fb-btn');
  if (openFbBtn) {
    openFbBtn.addEventListener('click', () => {
      copySummary('تم نسخ الطلب! الصقه الآن في رسالة صفحتنا على فيسبوك');
    });
  }

  if (resetFormBtn && form) {
    resetFormBtn.addEventListener('click', () => {
      form.reset();
      formSuccess.classList.remove('visible');
      lastSummary = '';
    });
  }
})();
