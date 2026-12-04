/* ============================================================
   THERAIDHANS — Luxury Mandala Art by Shreyy
   gallery.js  ·  Collection page gallery interactions
   ============================================================ */

(function () {
  'use strict';

  /* ----------------------------------------------------------
     SELECTORS & STATE
  ---------------------------------------------------------- */
  const FADE_MS        = 340;
  const STAGGER_MS     = 90;
  const SCALE_OPEN     = 'scale(0.92)';
  const SCALE_CLOSED   = 'scale(1)';

  let currentFilter    = 'all';
  let filteredItems    = [];
  let lightboxIndex    = -1;
  let lightboxOpen     = false;

  /* Cache DOM once ready */
  let filterBtns, galleryItems, lightboxEl, lbImage, lbTitle,
      lbDesc, lbClose, lbPrev, lbNext, lbBackdrop;

  /* ----------------------------------------------------------
     INIT
  ---------------------------------------------------------- */
  function init() {
    filterBtns   = document.querySelectorAll('.gallery-filter-btn');
    galleryItems = document.querySelectorAll('.gallery-item');

    if (!galleryItems.length) return;               // not on collection page

    buildLightbox();
    bindFilterButtons();
    bindGalleryClicks();
    bindKeyboard();
    staggerEntrance(Array.from(galleryItems));
  }

  /* ----------------------------------------------------------
     FILTER BUTTONS
  ---------------------------------------------------------- */
  function bindFilterButtons() {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-filter') || 'all';
        if (cat === currentFilter) return;
        currentFilter = cat;

        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        applyFilter(cat);
      });
    });
  }

  function applyFilter(cat) {
    var toShow = [];
    var toHide = [];

    galleryItems.forEach(function (item) {
      var match = cat === 'all' || item.getAttribute('data-category') === cat;
      if (match) { toShow.push(item); } else { toHide.push(item); }
    });

    /* Fade out non-matching */
    toHide.forEach(function (item) {
      item.style.transition = 'opacity ' + FADE_MS + 'ms ease, transform ' + FADE_MS + 'ms ease';
      item.style.opacity    = '0';
      item.style.transform  = 'translateY(12px)';
    });

    setTimeout(function () {
      toHide.forEach(function (item) {
        item.style.display = 'none';
      });

      /* Show & stagger matching */
      toShow.forEach(function (item) {
        item.style.display   = '';
        item.style.opacity   = '0';
        item.style.transform = 'translateY(18px)';
      });

      staggerEntrance(toShow);
    }, FADE_MS);

    /* Rebuild filtered list for lightbox navigation */
    filteredItems = toShow;
  }

  /* ----------------------------------------------------------
     STAGGERED ENTRANCE
  ---------------------------------------------------------- */
  function staggerEntrance(items) {
    items.forEach(function (item, i) {
      setTimeout(function () {
        item.style.transition = 'opacity ' + FADE_MS + 'ms ease, transform ' + FADE_MS + 'ms ease';
        item.style.opacity    = '1';
        item.style.transform  = 'translateY(0)';
      }, i * STAGGER_MS);
    });

    /* Keep filteredItems in sync on first load */
    if (currentFilter === 'all') {
      filteredItems = Array.from(galleryItems);
    }
  }

  /* ----------------------------------------------------------
     HOVER EFFECTS  (applied via CSS classes toggled here
     for browsers that need JS-assisted hover on touch)
  ---------------------------------------------------------- */
  function bindGalleryClicks() {
    galleryItems.forEach(function (item) {
      /* Hover overlay — ensure .gallery-overlay exists */
      item.addEventListener('mouseenter', function () {
        item.classList.add('is-hovered');
      });
      item.addEventListener('mouseleave', function () {
        item.classList.remove('is-hovered');
      });

      /* Click → lightbox */
      item.addEventListener('click', function (e) {
        e.preventDefault();
        var idx = filteredItems.indexOf(item);
        if (idx === -1) idx = Array.from(galleryItems).indexOf(item);
        openLightbox(idx);
      });
    });
  }

  /* ----------------------------------------------------------
     LIGHTBOX — BUILD DOM
  ---------------------------------------------------------- */
  function buildLightbox() {
    lightboxEl = document.createElement('div');
    lightboxEl.className = 'gallery-lightbox';
    lightboxEl.setAttribute('role', 'dialog');
    lightboxEl.setAttribute('aria-modal', 'true');
    lightboxEl.setAttribute('aria-label', 'Artwork viewer');

    lightboxEl.innerHTML =
      '<div class="lb-backdrop"></div>' +
      '<button class="lb-close" aria-label="Close lightbox">&times;</button>' +
      '<button class="lb-arrow lb-prev" aria-label="Previous artwork">&#8249;</button>' +
      '<button class="lb-arrow lb-next" aria-label="Next artwork">&#8250;</button>' +
      '<div class="lb-content">' +
        '<img class="lb-image" src="" alt="" />' +
        '<div class="lb-info">' +
          '<h3 class="lb-title"></h3>' +
          '<p class="lb-desc"></p>' +
        '</div>' +
      '</div>';

    /* Inline styles — self-contained, no external CSS dependency */
    var s = lightboxEl.style;
    s.position   = 'fixed';
    s.inset      = '0';
    s.zIndex     = '9999';
    s.display    = 'none';
    s.opacity    = '0';
    s.transition = 'opacity ' + FADE_MS + 'ms ease';

    var backdrop        = lightboxEl.querySelector('.lb-backdrop');
    backdrop.style.cssText =
      'position:absolute;inset:0;background:rgba(11,9,9,0.92);';

    var content         = lightboxEl.querySelector('.lb-content');
    content.style.cssText =
      'position:relative;z-index:2;display:flex;flex-direction:column;' +
      'align-items:center;justify-content:center;height:100%;padding:2.5rem 1rem 1.5rem;' +
      'box-sizing:border-box;transform:' + SCALE_OPEN + ';transition:transform ' + FADE_MS + 'ms ease;';

    var img             = lightboxEl.querySelector('.lb-image');
    img.style.cssText   =
      'max-width:88vw;max-height:72vh;object-fit:contain;border-radius:4px;' +
      'box-shadow:0 8px 40px rgba(0,0,0,0.65);transition:opacity ' + (FADE_MS - 60) + 'ms ease;';

    var info            = lightboxEl.querySelector('.lb-info');
    info.style.cssText  =
      'text-align:center;margin-top:1.25rem;max-width:600px;';

    var title           = lightboxEl.querySelector('.lb-title');
    title.style.cssText =
      'font-family:"Bodoni Moda",serif;font-size:1.35rem;color:#C6A15B;margin:0 0 0.35rem;';

    var desc            = lightboxEl.querySelector('.lb-desc');
    desc.style.cssText  =
      'font-family:"Cormorant Garamond",serif;font-size:1rem;color:#D8C49A;margin:0;line-height:1.6;';

    var closeBtn        = lightboxEl.querySelector('.lb-close');
    closeBtn.style.cssText =
      'position:absolute;top:1.1rem;right:1.4rem;z-index:3;background:none;border:none;' +
      'color:#C6A15B;font-size:2.4rem;cursor:pointer;line-height:1;transition:color .25s ease;';

    var arrows = lightboxEl.querySelectorAll('.lb-arrow');
    arrows.forEach(function (a) {
      a.style.cssText =
        'position:absolute;top:50%;transform:translateY(-50%);z-index:3;background:none;' +
        'border:1px solid rgba(198,161,91,0.25);border-radius:50%;width:48px;height:48px;' +
        'color:#C6A15B;font-size:1.8rem;cursor:pointer;display:flex;align-items:center;' +
        'justify-content:center;transition:border-color .25s ease,color .25s ease;';
    });
    lightboxEl.querySelector('.lb-prev').style.left  = '1.2rem';
    lightboxEl.querySelector('.lb-next').style.right = '1.2rem';

    document.body.appendChild(lightboxEl);

    /* Cache references */
    lbBackdrop = backdrop;
    lbImage    = img;
    lbTitle    = title;
    lbDesc     = desc;
    lbClose    = closeBtn;
    lbPrev     = lightboxEl.querySelector('.lb-prev');
    lbNext     = lightboxEl.querySelector('.lb-next');

    /* Events */
    lbClose.addEventListener('click', closeLightbox);
    lbBackdrop.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', function () { navigateLightbox(-1); });
    lbNext.addEventListener('click', function () { navigateLightbox(1); });

    /* Hover states for buttons */
    [lbClose, lbPrev, lbNext].forEach(function (el) {
      el.addEventListener('mouseenter', function () { el.style.color = '#F3EBDD'; });
      el.addEventListener('mouseleave', function () { el.style.color = '#C6A15B'; });
    });
    [lbPrev, lbNext].forEach(function (el) {
      el.addEventListener('mouseenter', function () { el.style.borderColor = 'rgba(198,161,91,0.6)'; });
      el.addEventListener('mouseleave', function () { el.style.borderColor = 'rgba(198,161,91,0.25)'; });
    });
  }

  /* ----------------------------------------------------------
     LIGHTBOX — OPEN / CLOSE / NAVIGATE
  ---------------------------------------------------------- */
  function openLightbox(idx) {
    if (idx < 0 || idx >= filteredItems.length) return;
    lightboxIndex = idx;
    lightboxOpen  = true;

    setLightboxContent(filteredItems[idx]);

    lightboxEl.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    /* Trigger reflow then animate in */
    void lightboxEl.offsetWidth;
    lightboxEl.style.opacity = '1';
    lightboxEl.querySelector('.lb-content').style.transform = SCALE_CLOSED;
  }

  function closeLightbox() {
    if (!lightboxOpen) return;
    lightboxOpen = false;

    lightboxEl.style.opacity = '0';
    lightboxEl.querySelector('.lb-content').style.transform = SCALE_OPEN;

    setTimeout(function () {
      lightboxEl.style.display = 'none';
      document.body.style.overflow = '';
    }, FADE_MS);
  }

  function navigateLightbox(dir) {
    if (!lightboxOpen || filteredItems.length === 0) return;

    /* Wrap around */
    var next = lightboxIndex + dir;
    if (next < 0) next = filteredItems.length - 1;
    if (next >= filteredItems.length) next = 0;
    lightboxIndex = next;

    /* Cross-fade image */
    lbImage.style.opacity = '0';
    setTimeout(function () {
      setLightboxContent(filteredItems[lightboxIndex]);
      lbImage.style.opacity = '1';
    }, FADE_MS - 60);
  }

  function setLightboxContent(item) {
    var img = item.querySelector('img');
    var titleEl = item.querySelector('.artwork-title, .gallery-title, h3, h4');
    var descEl  = item.querySelector('.artwork-desc, .gallery-desc, p');

    lbImage.src = img ? img.src : '';
    lbImage.alt = img ? (img.alt || '') : '';
    lbTitle.textContent = titleEl ? titleEl.textContent : '';
    lbDesc.textContent  = descEl  ? descEl.textContent  : '';
  }

  /* ----------------------------------------------------------
     KEYBOARD
  ---------------------------------------------------------- */
  function bindKeyboard() {
    document.addEventListener('keydown', function (e) {
      if (!lightboxOpen) return;

      switch (e.key) {
        case 'Escape':
          closeLightbox();
          break;
        case 'ArrowLeft':
          navigateLightbox(-1);
          break;
        case 'ArrowRight':
          navigateLightbox(1);
          break;
      }
    });
  }

  /* ----------------------------------------------------------
     RESPONSIVE ARROW VISIBILITY
  ---------------------------------------------------------- */
  function handleResize() {
    if (!lbPrev || !lbNext) return;
    var isMobile = window.innerWidth < 640;
    lbPrev.style.width  = isMobile ? '36px' : '48px';
    lbPrev.style.height = isMobile ? '36px' : '48px';
    lbNext.style.width  = isMobile ? '36px' : '48px';
    lbNext.style.height = isMobile ? '36px' : '48px';
    lbPrev.style.fontSize = isMobile ? '1.3rem' : '1.8rem';
    lbNext.style.fontSize = isMobile ? '1.3rem' : '1.8rem';
  }

  window.addEventListener('resize', handleResize);

  /* ----------------------------------------------------------
     BOOT
  ---------------------------------------------------------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      init();
      handleResize();
    });
  } else {
    init();
    handleResize();
  }
})();
