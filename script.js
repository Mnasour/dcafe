/*
  script.js — مقهى ديسكفري | Motion & Interaction Engine v5
  ═══════════════════════════════════════════════════════════════
  [Refactored] تنظيم الكود وتحسين القراءة دون أي تغيير في السلوك
  [Cleaned]    حذف الكود الميت وتصحيح ترقيم الأقسام
  ═══════════════════════════════════════════════════════════════ */

'use strict';

/* ═══════════════════════════════════════════════════════════════
   § 1 — CONSTANTS & STATE
   ═══════════════════════════════════════════════════════════════ */

const PAGE_SIZE = 4;

/** بيانات الفعاليات مُنظَّمة بسنوات */
const EVENTS = {
  '2024': [
    { title: '[ اسم الفعالية ١ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٢ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٣ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٤ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٥ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٦ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٧ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٨ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٩ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٠ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١١ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٢ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٣ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٤ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٥ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٦ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٧ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٨ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٩ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٢٠ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
  ],
  '2025': [
    { title: '[ اسم الفعالية ١ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٢ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٣ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٤ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٥ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٦ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٧ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٨ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٩ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٠ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١١ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٢ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٣ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٤ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٥ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٦ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٧ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٨ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٩ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٢٠ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
  ],
  '2026': [
    { title: '[ اسم الفعالية ١ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٢ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٣ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٤ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٥ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٦ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٧ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٨ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٩ ]',  desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٠ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١١ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٢ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٣ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٤ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٥ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٦ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٧ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٨ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ١٩ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
    { title: '[ اسم الفعالية ٢٠ ]', desc: 'أضف وصفاً مختصراً للفعالية.', img: '' },
  ],
  '2027': [],
};

/** حالة التطبيق: السنة الحالية وعدد العناصر المعروضة لكل سنة */
const appState = {
  year: '2024',
  shown: Object.fromEntries(Object.keys(EVENTS).map(y => [y, PAGE_SIZE])),
};


/* ═══════════════════════════════════════════════════════════════
   § 2 — HERO VIDEO AUTOPLAY
   ═══════════════════════════════════════════════════════════════ */

const heroVideoEl = document.querySelector('.hero-video');

if (heroVideoEl) {
  heroVideoEl.muted = true;

  /* محاولة التشغيل فور تحميل الصفحة */
  const playVideo = () => {
    heroVideoEl.play().catch(() => {
      /* بعض المتصفحات تحتاج تفاعل المستخدم أولاً */
      document.addEventListener('click', () => heroVideoEl.play(), { once: true });
    });
  };

  if (heroVideoEl.readyState >= 2) {
    playVideo();
  } else {
    heroVideoEl.addEventListener('loadeddata', playVideo, { once: true });
  }
}


/* ═══════════════════════════════════════════════════════════════
   § 3 — SCROLL PROGRESS BAR
   ═══════════════════════════════════════════════════════════════ */

const scrollProgressEl = document.getElementById('sp');

window.addEventListener('scroll', () => {
  if (!scrollProgressEl) return;
  const scrollPct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  scrollProgressEl.style.width = Math.min(scrollPct, 100) + '%';
}, { passive: true });


/* ═══════════════════════════════════════════════════════════════
   § 4 — NAVIGATION
   ═══════════════════════════════════════════════════════════════ */

const navEl = document.getElementById('nav');

/* تغيير حالة شريط التنقل عند التمرير */
window.addEventListener('scroll', () => {
  if (navEl) navEl.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* تمييز رابط القسم النشط أثناء التمرير */
const pageSections = document.querySelectorAll('section[id]');
const navLinks     = document.querySelectorAll('.nl');

window.addEventListener('scroll', () => {
  let activeId = '';
  pageSections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) activeId = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + activeId);
  });
}, { passive: true });

/* ─── القائمة المحمولة — تُدار بالـ checkbox (CSS-only) ─── */

/* إغلاق القائمة بـ Escape */
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const toggle = document.getElementById('navToggle');
  if (toggle) toggle.checked = false;
  document.getElementById('evModal')?.classList.remove('open');
  document.body.style.overflow = '';
});

/* منع التمرير عند فتح القائمة */
document.getElementById('navToggle')?.addEventListener('change', function () {
  document.body.style.overflow = this.checked ? 'hidden' : '';
});


/* ═══════════════════════════════════════════════════════════════
   § 5 — REVEAL ON SCROLL (IntersectionObserver)
   ═══════════════════════════════════════════════════════════════ */

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

/** تسجيل جميع عناصر الـ reveal مع المراقب */
function observeReveals() {
  document.querySelectorAll('.reveal-up, .reveal-fade').forEach(el => {
    el.classList.remove('visible');
    revealObserver.observe(el);
  });
}


/* ═══════════════════════════════════════════════════════════════
   § 6 — ANIMATED COUNTERS
   ═══════════════════════════════════════════════════════════════ */

/** دالة Easing لإعطاء حركة سلسة للعداد */
function easeOutExpo(t) {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

/** تشغيل حركة عداد رقمي لعنصر واحد */
function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const suffix   = el.dataset.suffix || '';
  const DURATION = 1800;
  const startTime = performance.now();

  function frame(now) {
    const progress = Math.min((now - startTime) / DURATION, 1);
    const value    = Math.round(easeOutExpo(progress) * target);
    el.textContent = value.toLocaleString('ar-SA') + suffix;
    if (progress < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    animateCounter(entry.target);
    counterObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });


/* ═══════════════════════════════════════════════════════════════
   § 7 — EVENTS (Year Tabs + Cards + Load More)
   ═══════════════════════════════════════════════════════════════ */

/**
 * ترميز بيانات الفعالية بشكل آمن لوضعها في خاصية data-ev.
 * @param {Object} ev - كائن بيانات الفعالية
 * @returns {string}
 */
function encodeEventData(ev) {
  return JSON.stringify(ev)
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * بناء HTML لبطاقة فعالية واحدة.
 * @param {Object} ev  - بيانات الفعالية
 * @param {number} idx - رقم البطاقة (لتأخير الظهور)
 * @returns {string}
 */
function buildEventCardHTML(ev, idx) {
  const imageHTML = ev.img
    ? `<img src="${ev.img}" alt="${ev.title}" loading="lazy" />`
    : `<div style="width:100%;height:100%;background:linear-gradient(135deg,#e8e8ed,#d1d1d6);display:flex;align-items:center;justify-content:center">
         <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
           <rect x="4" y="8" width="24" height="18" rx="3" stroke="#8e8e93" stroke-width="1.5"/>
           <path d="M4 20l7-6 5 4 4-3 8 7" stroke="#8e8e93" stroke-width="1.5" stroke-linejoin="round"/>
           <circle cx="11" cy="14" r="2" stroke="#8e8e93" stroke-width="1.5"/>
         </svg>
       </div>`;

  return `
    <div class="c-card reveal-up" style="--d:${idx * 0.06}s"
         role="button" tabindex="0"
         data-ev="${encodeEventData(ev)}"
         onkeydown="if(event.key==='Enter')openModalFromEl(this)">
      <div class="c-img">${imageHTML}</div>
      <div class="c-body">
        <p class="c-title">${ev.title}</p>
      </div>
    </div>`;
}

/** إعادة بناء لوحات الفعاليات بناءً على حالة التطبيق الحالية */
function buildPanels() {
  const container = document.getElementById('yearPanels');
  if (!container) return;

  container.innerHTML = Object.keys(EVENTS).map(year => {
    const events      = EVENTS[year];
    const shownCount  = Math.min(appState.shown[year], events.length);
    const cardsHTML   = events.slice(0, shownCount).map(buildEventCardHTML).join('');
    const hasMore     = shownCount < events.length;
    const isActive    = year === appState.year ? 'on' : '';

    const emptyHTML = events.length === 0
      ? `<div class="events-coming-soon">
           <p class="events-coming-soon-text">قـــريباً..</p>
         </div>`
      : '';

    return `
      <div class="yp ${isActive}" id="yp-${year}">
        ${emptyHTML}
        <div class="c-grid">${cardsHTML}</div>
        <div class="show-more-wrap">
          <button class="show-more ${hasMore ? '' : 'hidden'}" onclick="loadMore('${year}')">عرض المزيد</button>
        </div>
      </div>`;
  }).join('');

  /* تفويض أحداث النقر على البطاقات */
  container.querySelectorAll('.c-card[data-ev]').forEach(card => {
    card.addEventListener('click', () => openModalFromEl(card));
  });

  observeReveals();
}

/**
 * تبديل السنة النشطة في تبويبات الفعاليات.
 * يُستدعى من onclick في HTML.
 * @param {string} year - السنة المختارة
 * @param {HTMLElement} activeBtn - الزر الذي نُقر عليه
 */
function showYear(year, activeBtn) {
  appState.year = year;
  document.querySelectorAll('.ytab').forEach(btn => {
    const isSelected = btn === activeBtn;
    btn.classList.toggle('on', isSelected);
    btn.setAttribute('aria-selected', String(isSelected));
  });
  buildPanels();
}

/**
 * تحميل المزيد من الفعاليات لسنة معينة.
 * يُستدعى من onclick في HTML.
 * @param {string} year - السنة المطلوبة
 */
function loadMore(year) {
  appState.shown[year] += PAGE_SIZE;
  buildPanels();
}


/* ═══════════════════════════════════════════════════════════════
   § 8 — EVENT MODAL
   ═══════════════════════════════════════════════════════════════ */

/**
 * قراءة بيانات الفعالية من خاصية data-ev وفتح المودال.
 * @param {HTMLElement} el - عنصر البطاقة
 */
function openModalFromEl(el) {
  try {
    const ev = JSON.parse(
      el.dataset.ev.replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    );
    openModal(ev);
  } catch (err) {
    console.warn('Modal parse error', err);
  }
}

/**
 * فتح مودال تفاصيل الفعالية.
 * @param {Object} ev - بيانات الفعالية
 */
function openModal(ev) {
  const modal = document.getElementById('evModal');
  if (!modal) return;

  document.getElementById('modalTitle').textContent = ev.title || '';
  document.getElementById('modalDesc').textContent  = ev.desc  || '';

  const imgEl = document.getElementById('modalImg');
  if (imgEl) {
    imgEl.src          = ev.img || '';
    imgEl.style.display = ev.img ? 'block' : 'none';
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/**
 * إغلاق مودال الفعالية.
 * يقبل النقر على الخلفية أو زر الإغلاق فقط.
 * @param {Event} e
 */
function closeModal(e) {
  const isBackdropClick  = e && e.target === document.getElementById('evModal');
  const isCloseBtnClick  = e && e.target.closest('.ev-modal-close');
  if (!isBackdropClick && !isCloseBtnClick) return;

  document.getElementById('evModal')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* إغلاق المودال عند النقر على الخلفية */
document.getElementById('evModal')?.addEventListener('click', closeModal);


/* ═══════════════════════════════════════════════════════════════
   § 9 — PARTNERS MARQUEE (rAF drag approach)
   ═══════════════════════════════════════════════════════════════ */

function buildMarquee() {
  const PARTNER_COUNT = 18; /* ← غيّر هذا الرقم حسب عدد شعاراتك */
  const SLOT_GAP      = 20;

  const outerEl = document.getElementById('marqueeWrap');
  const innerEl = document.getElementById('marqueeInner');
  if (!outerEl || !innerEl) return;

  /** بناء مجموعة من شعارات الشركاء */
  function buildPartnerSet() {
    const fragment = document.createDocumentFragment();
    for (let i = 1; i <= PARTNER_COUNT; i++) {
      const slot = document.createElement('div');
      slot.className = 'p-slot';
      slot.setAttribute('aria-hidden', 'true');

      const img     = document.createElement('img');
      img.src       = 'img/partner' + i + '.png';
      img.alt       = 'شريك ' + i;
      img.loading   = 'lazy';
      img.onerror   = function () { this.style.display = 'none'; };

      slot.appendChild(img);
      fragment.appendChild(slot);
    }
    return fragment;
  }

  /* ثلاث نسخ لضمان اللانهائية */
  innerEl.appendChild(buildPartnerSet());
  innerEl.appendChild(buildPartnerSet());
  innerEl.appendChild(buildPartnerSet());

  /** حساب عرض مجموعة واحدة من الشعارات */
  function getSetWidth() {
    const firstSlot = innerEl.querySelector('.p-slot');
    return ((firstSlot ? firstSlot.offsetWidth : 200) + SLOT_GAP) * PARTNER_COUNT;
  }

  /* متغيرات حالة التمرير والسحب */
  let position  = 0;
  let isDragging = false;
  let dragStartX = 0;
  let posAtDragStart = 0;

  /** حلقة تحريك Marquee عبر requestAnimationFrame */
  function animationLoop() {
    if (!isDragging) position += 0.5;

    const setWidth = getSetWidth();
    if (position >= setWidth) position -= setWidth;
    if (position < 0)         position += setWidth;

    innerEl.style.transform = 'translateX(' + position + 'px)';
    requestAnimationFrame(animationLoop);
  }
  requestAnimationFrame(animationLoop);

  /* أحداث السحب بالماوس */
  outerEl.addEventListener('mousedown', e => {
    isDragging      = true;
    dragStartX      = e.clientX;
    posAtDragStart  = position;
    e.preventDefault();
  });
  window.addEventListener('mouseup',   () => { isDragging = false; });
  window.addEventListener('mousemove', e => { if (isDragging) position = posAtDragStart + (e.clientX - dragStartX); });

  /* أحداث السحب باللمس */
  let touchStartX = 0;
  let posAtTouchStart = 0;

  outerEl.addEventListener('touchstart', e => {
    isDragging       = true;
    touchStartX      = e.touches[0].clientX;
    posAtTouchStart  = position;
  }, { passive: true });
  outerEl.addEventListener('touchend',  () => { isDragging = false; });
  outerEl.addEventListener('touchmove', e => {
    if (isDragging) {
      e.stopPropagation();
      position = posAtTouchStart + (e.touches[0].clientX - touchStartX);
    }
  }, { passive: true });
}


/* ═══════════════════════════════════════════════════════════════
   § 10 — FOOTER YEAR
   ═══════════════════════════════════════════════════════════════ */

const footerYearEl = document.getElementById('yr');
if (footerYearEl) footerYearEl.textContent = new Date().getFullYear();


/* ═══════════════════════════════════════════════════════════════
   § 11 — INIT
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  observeReveals();
  document.querySelectorAll('.astat-num').forEach(el => counterObserver.observe(el));
  buildPanels();
  buildMarquee();
  document.body.classList.add('loaded');
});