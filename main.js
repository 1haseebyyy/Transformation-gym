/* ============================================
   TRANSFORMATION GYM — Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // --- Scroll Progress Bar ---
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', function () {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = progress + '%';
  });

  // --- Custom Cursor ---
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);

  const cursorDot = document.createElement('div');
  cursorDot.className = 'custom-cursor-dot';
  document.body.appendChild(cursorDot);

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';

    // Hover effect on interactive elements
    const target = e.target;
    if (target.closest('a') || target.closest('button') || target.closest('.btn') ||
        target.closest('.gallery-item') || target.closest('.service-card') ||
        target.closest('.service-detailed-card') || target.closest('.trainer-card') ||
        target.closest('.pricing-card')) {
      cursor.classList.add('hover');
      cursorDot.classList.add('hover');
    } else {
      cursor.classList.remove('hover');
      cursorDot.classList.remove('hover');
    }
  });

  // Smooth cursor follower
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', function () {
    cursor.style.opacity = '0';
    cursorDot.style.opacity = '0';
  });

  document.addEventListener('mouseenter', function () {
    cursor.style.opacity = '1';
    cursorDot.style.opacity = '1';
  });

  // Disable cursor on touch devices
  if ('ontouchstart' in window) {
    cursor.style.display = 'none';
    cursorDot.style.display = 'none';
  }

  // --- Navbar scroll effect ---
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', function () {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // --- Mobile menu toggle ---
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      this.classList.toggle('active');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    document.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Active nav link based on current page ---
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // --- Hero Text Word Reveal ---
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    const lines = heroTitle.querySelectorAll('.hero-title-line');
    lines.forEach(function (line, lineIdx) {
      const text = line.textContent;
      const words = text.split(' ');
      line.innerHTML = '';
      words.forEach(function (word, wordIdx) {
        const wrapper = document.createElement('span');
        wrapper.className = 'reveal-wrapper';
        wrapper.style.display = 'inline-block';

        const span = document.createElement('span');
        span.className = 'reveal-word';
        span.textContent = word + (wordIdx < words.length - 1 ? '\u00A0' : '');
        span.style.animationDelay = (0.3 + lineIdx * 0.15 + wordIdx * 0.08) + 's';

        wrapper.appendChild(span);
        line.appendChild(wrapper);
      });
    });
  }

  // --- Magnetic Buttons ---
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const strength = 8;
      this.style.transform = 'translate(' + (x / rect.width) * strength + 'px, ' + (y / rect.height) * strength + 'px)';
    });

    btn.addEventListener('mouseleave', function () {
      this.style.transform = 'translate(0, 0)';
    });
  });

  // --- Vanilla Tilt Effect ---
  document.querySelectorAll('.service-card, .service-detailed-card, .trainer-card, .pricing-card').forEach(function (card) {
    card.classList.add('tilt-card');

    // Add glow element
    const glow = document.createElement('div');
    glow.className = 'tilt-glow';
    card.appendChild(glow);

    card.addEventListener('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      this.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale3d(1.02, 1.02, 1.02)';

      glow.style.setProperty('--mouse-x', x + 'px');
      glow.style.setProperty('--mouse-y', y + 'px');
    });

    card.addEventListener('mouseleave', function () {
      this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });

  // --- Image Reveal on Scroll ---
  const revealImages = document.querySelectorAll('.img-reveal');
  if (revealImages.length) {
    const imgObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          imgObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    revealImages.forEach(function (img) {
      imgObserver.observe(img);
    });
  }

  // --- Counter animation ---
  const counters = document.querySelectorAll('.stat-number');

  function animateCounters() {
    counters.forEach(function (counter) {
      const target = parseInt(counter.getAttribute('data-count'));
      const duration = 2500;
      const startTime = performance.now();

      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        counter.textContent = current + '+';

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          counter.textContent = target + '+';
          // Add pop animation
          counter.style.animation = 'none';
          counter.offsetHeight;
          counter.style.animation = 'digitPop 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) both';
        }
      }
      requestAnimationFrame(update);
    });
  }

  const statsSection = document.querySelector('.stats');
  if (statsSection && counters.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    observer.observe(statsSection);
  }

  // --- Parallax Effects ---
  // Hero parallax
  const hero = document.querySelector('.hero');
  const heroBg = document.querySelector('.hero-bg');
  if (hero && heroBg) {
    window.addEventListener('scroll', function () {
      const scrollPos = window.pageYOffset;
      if (scrollPos <= hero.offsetHeight) {
        heroBg.style.transform = 'translateY(' + (scrollPos * 0.3) + 'px) scale(1.1)';
      }
    });
  }

  // CTA parallax
  const ctaBg = document.querySelector('.cta-bg');
  if (ctaBg) {
    window.addEventListener('scroll', function () {
      const rect = ctaBg.parentElement.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const offset = (window.innerHeight - rect.top) * 0.15;
        ctaBg.style.transform = 'translateY(' + (-offset) + 'px) scale(1.05)';
      }
    });
  }

  // Page hero parallax
  const pageHero = document.querySelector('.page-hero');
  const pageHeroBg = pageHero ? pageHero.querySelector('.hero-bg') : null;
  if (pageHero && pageHeroBg) {
    window.addEventListener('scroll', function () {
      const scrollPos = window.pageYOffset;
      if (scrollPos <= pageHero.offsetHeight) {
        pageHeroBg.style.transform = 'translateY(' + (scrollPos * 0.25) + 'px)';
      }
    });
  }

  // --- Staggered Card Entrance ---
  const staggerCards = document.querySelectorAll('.service-card, .service-detailed-card, .trainer-card, .pricing-card, .gallery-item, .testimonial-card, .mv-card');
  staggerCards.forEach(function (card, index) {
    card.classList.add('stagger-enter');
    card.style.transitionDelay = (index * 0.08) + 's';
  });

  if (staggerCards.length) {
    const staggerObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('stagger-visible');
          staggerObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    staggerCards.forEach(function (card) {
      staggerObserver.observe(card);
    });
  }

  // --- Testimonial auto-rotation ---
  const testimonialCards = document.querySelectorAll('.testimonial-card');
  if (testimonialCards.length > 3) {
    let currentTestimonial = 0;

    function showTestimonial(index) {
      testimonialCards.forEach(function (card, i) {
        if (i >= index && i < index + 3) {
          card.style.display = 'block';
          card.style.animation = 'none';
          card.offsetHeight;
          card.style.animation = 'fadeInUp 0.6s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    }

    showTestimonial(0);
    setInterval(function () {
      currentTestimonial = (currentTestimonial + 3) % testimonialCards.length;
      showTestimonial(currentTestimonial);
    }, 5000);
  }

  // --- FAQ Accordion ---
  document.querySelectorAll('.faq-question').forEach(function (question) {
    question.addEventListener('click', function () {
      const item = this.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(function (faq) {
        faq.classList.remove('active');
      });

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

  // --- Gallery Filter ---
  const filterButtons = document.querySelectorAll('.gallery-filter');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterButtons.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');

        const filter = this.getAttribute('data-filter');
        galleryItems.forEach(function (item) {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = 'block';
            item.style.animation = 'none';
            item.offsetHeight;
            item.style.animation = 'fadeInUp 0.5s ease forwards';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // --- Gallery Lightbox ---
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
  const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  if (lightbox && galleryItems.length) {
    galleryItems.forEach(function (item) {
      item.addEventListener('click', function () {
        const img = this.querySelector('img');
        if (img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt;
          lightbox.classList.add('active');
          document.body.style.overflow = 'hidden';
          cursor.style.display = 'none';
          cursorDot.style.display = 'none';
        }
      });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === this) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    if (!('ontouchstart' in window)) {
      cursor.style.display = 'block';
      cursorDot.style.display = 'block';
    }
  }

  // --- Contact Form ---
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      const btn = this.querySelector('.form-submit');
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = 'Sending <i class="fas fa-spinner fa-spin"></i>';
      }
    });
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Pulse glow on primary CTA buttons ---
  document.querySelectorAll('.hero-buttons .btn-gold, .cta-content .btn-gold').forEach(function (btn) {
    btn.classList.add('btn-pulse-glow');
  });

  // --- Add shimmer to images on load ---
  document.querySelectorAll('img').forEach(function (img) {
    if (!img.closest('.testimonial-avatar')) {
      const parent = img.parentElement;
      if (parent && getComputedStyle(parent).overflow !== 'hidden') {
        img.classList.add('img-shimmer');
        img.addEventListener('load', function () {
          this.classList.remove('img-shimmer');
        });
        if (img.complete) {
          img.classList.remove('img-shimmer');
        }
      }
    }
  });

});
