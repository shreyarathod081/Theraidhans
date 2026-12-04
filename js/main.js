/* ============================================================
   THERAIDHANS — Luxury Mandala Art by Shreyy
   Main JavaScript — General Interactivity
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ----------------------------------------------------------
     SELECTORS
  ---------------------------------------------------------- */
  const navbar      = document.querySelector('.navbar');
  const hamburger   = document.querySelector('.nav-hamburger');
  const mobileMenu  = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu a');
  const discoverBtn = document.querySelector('.nav-dropdown-toggle');
  const discoverWrap = document.querySelector('.nav-dropdown');
  const discoverMenu = document.querySelector('.nav-dropdown-menu');
  const navLinks    = document.querySelectorAll('.nav-links a');
  const revealEls   = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const faqItems    = document.querySelectorAll('.faq-item');
  const enquiryForm = document.getElementById('enquiryForm');

  /* ----------------------------------------------------------
     1. MOBILE NAVIGATION
  ---------------------------------------------------------- */
  const openMenu = () => {
    mobileMenu?.classList.add('open');
    hamburger?.classList.add('active');
    hamburger?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    mobileMenu?.classList.remove('open');
    hamburger?.classList.remove('active');
    hamburger?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburger?.addEventListener('click', () => {
    const isOpen = mobileMenu?.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenu();
      closeDiscover();
    }
  });

  /* ----------------------------------------------------------
     2. DISCOVER DROPDOWN
  ---------------------------------------------------------- */
  let discoverTimeout = null;

  const openDiscover = () => {
    clearTimeout(discoverTimeout);
    discoverWrap?.classList.add('open');
    discoverBtn?.setAttribute('aria-expanded', 'true');
  };

  const closeDiscover = () => {
    discoverWrap?.classList.remove('open');
    discoverBtn?.setAttribute('aria-expanded', 'false');
  };

  const isMobile = () => window.innerWidth <= 992;

  discoverWrap?.addEventListener('mouseenter', () => {
    if (!isMobile()) openDiscover();
  });

  discoverWrap?.addEventListener('mouseleave', () => {
    if (!isMobile()) {
      discoverTimeout = setTimeout(closeDiscover, 120);
    }
  });

  discoverMenu?.addEventListener('mouseenter', () => {
    if (!isMobile()) clearTimeout(discoverTimeout);
  });

  discoverMenu?.addEventListener('mouseleave', () => {
    if (!isMobile()) {
      discoverTimeout = setTimeout(closeDiscover, 120);
    }
  });

  discoverBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const isActive = discoverWrap?.classList.contains('open');
    isActive ? closeDiscover() : openDiscover();
  });

  document.addEventListener('click', (e) => {
    if (discoverWrap && !discoverWrap.contains(e.target)) {
      closeDiscover();
    }
  });

  /* ----------------------------------------------------------
     3. SMOOTH SCROLLING
  ---------------------------------------------------------- */
  const SCROLL_OFFSET = 80;

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#' || targetId.length <= 1) return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;
      window.scrollTo({ top, behavior: 'smooth' });
      closeMenu();
    });
  });

  /* ----------------------------------------------------------
     4. SCROLL REVEAL ANIMATION
  ---------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = parseInt(el.dataset.delay, 10) || 0;
        setTimeout(() => {
          el.classList.add('visible', 'revealed');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -30px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ----------------------------------------------------------
     5. FAQ ACCORDION
  ---------------------------------------------------------- */
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer   = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      faqItems.forEach(other => {
        if (other !== item) {
          other.classList.remove('active');
          const otherBtn = other.querySelector('.faq-question');
          const otherAns = other.querySelector('.faq-answer');
          otherBtn?.setAttribute('aria-expanded', 'false');
          if (otherAns) otherAns.style.maxHeight = null;
        }
      });

      if (isOpen) {
        item.classList.remove('active');
        question.setAttribute('aria-expanded', 'false');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  window.addEventListener('resize', () => {
    faqItems.forEach(item => {
      if (item.classList.contains('active')) {
        const answer = item.querySelector('.faq-answer');
        if (answer) answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ----------------------------------------------------------
     6. NAVIGATION ACTIVE STATE
  ---------------------------------------------------------- */
  const setActiveNav = () => {
    const currentPath = window.location.pathname;
    const currentPage = currentPath.replace(/\/$/, '').split('/').pop() || 'index.html';

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const linkPage = href.replace(/^\.\.\//, '').replace(/^\.\//, '').split('/').pop() || 'index.html';
      if (linkPage === currentPage) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    mobileLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const linkPage = href.replace(/^\.\.\//, '').replace(/^\.\//, '').split('/').pop() || 'index.html';
      if (linkPage === currentPage) {
        link.classList.add('active');
      }
    });
  };

  setActiveNav();

  /* ----------------------------------------------------------
     7. NAVBAR SCROLL EFFECT
  ---------------------------------------------------------- */
  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        handleNavbarScroll();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  handleNavbarScroll();

  /* ----------------------------------------------------------
     8. PAGE LOAD ANIMATIONS
  ---------------------------------------------------------- */
  const triggerLoadAnimations = () => {
    document.body.classList.add('loaded');

    document.querySelectorAll('.hero .reveal, .page-hero .reveal').forEach(el => {
      const delay = parseInt(el.dataset.delay, 10) || 0;
      setTimeout(() => el.classList.add('visible', 'revealed'), delay);
    });

    revealEls.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const delay = parseInt(el.dataset.delay, 10) || 0;
        setTimeout(() => el.classList.add('visible', 'revealed'), delay);
      }
    });
  };

  requestAnimationFrame(() => {
    requestAnimationFrame(triggerLoadAnimations);
  });

  /* ----------------------------------------------------------
     9. ENQUIRY FORM HANDLING (ORDER / ENQUIRE PAGE)
  ---------------------------------------------------------- */
  if (enquiryForm) {
    const feedback = document.getElementById('formFeedback');
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const artwork = document.getElementById('artwork')?.value.trim();
      const enquiryType = document.getElementById('enquiryType')?.value || 'General Enquiry';
      const message = document.getElementById('message')?.value.trim();

      if (!name || !email || !message) {
        if (feedback) {
          feedback.textContent = 'Please complete all required fields before submitting your enquiry.';
          feedback.classList.add('visible');
        }
        return;
      }

      const subject = encodeURIComponent(`THERAIDHANS Enquiry (${enquiryType}) — ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nArtwork: ${artwork || 'Not specified'}\nEnquiry Type: ${enquiryType}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:work.shreyarathod@gmail.com?subject=${subject}&body=${body}`;

      if (feedback) {
        feedback.textContent = 'Thank you for your enquiry. Your email client has been opened to send your message to work.shreyarathod@gmail.com.';
        feedback.classList.add('visible');
      }
      enquiryForm.reset();
    });
  }

  /* ----------------------------------------------------------
     UTILITIES
  ---------------------------------------------------------- */
  window.addEventListener('resize', () => {
    if (!isMobile()) {
      closeMenu();
      closeDiscover();
    }
  });

  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.documentElement.classList.remove('no-js');
  document.documentElement.classList.add('js');
});
