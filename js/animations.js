document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  // Preloader
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('loaded');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 600);
      }, 2000);
    });
    setTimeout(() => {
      preloader.classList.add('loaded');
      setTimeout(() => {
        preloader.style.display = 'none';
      }, 600);
    }, 4000);
  }

  // Header scroll
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 60);
    });
  }

  // Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.querySelector('.nav-overlay');
  if (toggle) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      overlay.classList.toggle('open');
    });
    if (overlay) {
      overlay.addEventListener('click', () => {
        navLinks.classList.remove('open');
        overlay.classList.remove('open');
      });
    }
  }

  // Hero animations
  const heroTl = gsap.timeline({ delay: 0.3 });

  if (document.querySelector('.hero-eyebrow')) {
    heroTl
      .from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' })
      .from('.hero h1', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.3')
      .from('.hero-sub', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .from('.reg-lookup', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
      .from('.hero-meta-item', { y: 15, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, '-=0.2')
      .from('.hero-showcase-img', { x: 60, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.8')
      .from('.hero-info-card', { y: 30, opacity: 0, duration: 0.6, stagger: 0.2, ease: 'power3.out' }, '-=0.4');
  }

  // Page hero
  if (document.querySelector('.page-hero-content')) {
    gsap.timeline({ delay: 0.2 })
      .from('.page-breadcrumb', { y: 10, opacity: 0, duration: 0.5, ease: 'power3.out' })
      .from('.page-hero h1', { y: 20, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.3')
      .from('.page-hero p', { y: 15, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3');
  }

  // Scroll reveals
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach(el => {
    gsap.to(el, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  const revealsLeft = document.querySelectorAll('.reveal-left');
  revealsLeft.forEach(el => {
    gsap.to(el, {
      x: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  const revealsRight = document.querySelectorAll('.reveal-right');
  revealsRight.forEach(el => {
    gsap.to(el, {
      x: 0,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  const revealsScale = document.querySelectorAll('.reveal-scale');
  revealsScale.forEach(el => {
    gsap.to(el, {
      scale: 1,
      opacity: 1,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });
  });

  // Coverage cards stagger
  const coverageCards = document.querySelectorAll('.coverage-card');
  if (coverageCards.length) {
    gsap.from(coverageCards, {
      y: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.coverage-grid',
        start: 'top 80%'
      }
    });
  }

  // Steps stagger
  const stepCards = document.querySelectorAll('.step-card');
  if (stepCards.length) {
    gsap.from(stepCards, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.steps-row',
        start: 'top 80%'
      }
    });
  }

  // Why Choose section
  const whyChoosePoints = document.querySelectorAll('.why-choose-point');
  if (whyChoosePoints.length) {
    gsap.from(whyChoosePoints, {
      x: -30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.why-choose-points',
        start: 'top 80%'
      }
    });
  }

  const whyChooseStats = document.querySelectorAll('.why-choose-stat');
  if (whyChooseStats.length) {
    gsap.from(whyChooseStats, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.why-choose-stats',
        start: 'top 85%'
      }
    });
  }

  // Document list items stagger
  const docItems = document.querySelectorAll('.document-list-item');
  if (docItems.length) {
    gsap.from(docItems, {
      x: -20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.document-list',
        start: 'top 80%'
      }
    });
  }

  // Brand items
  const brandItems = document.querySelectorAll('.brand-item');
  if (brandItems.length) {
    gsap.from('.brands-header', {
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.brands',
        start: 'top 80%'
      }
    });
  }

  // Pricing section
  const pricingBox = document.querySelector('.pricing-box');
  if (pricingBox) {
    gsap.from(pricingBox, {
      y: 40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.pricing',
        start: 'top 75%'
      }
    });
  }

  // Use steps
  const useSteps = document.querySelectorAll('.use-step');
  if (useSteps.length) {
    gsap.from(useSteps, {
      x: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.use-steps',
        start: 'top 80%'
      }
    });
  }

  // FAQ items
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').style.maxHeight = '0';
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Stats counter
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach(el => {
    const target = parseInt(el.dataset.count || el.textContent.replace(/\D/g, ''));
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    if (!isNaN(target)) {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => {
          gsap.from(el, {
            textContent: 0,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            onUpdate: function() {
              el.textContent = prefix + Math.round(parseFloat(el.textContent)) + suffix;
            }
          });
          el.textContent = prefix + target + suffix;
        },
        once: true
      });
    }
  });

  // Process steps
  const processSteps = document.querySelectorAll('.process-step');
  if (processSteps.length) {
    gsap.from(processSteps, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.process-steps',
        start: 'top 80%'
      }
    });
  }

  // Values grid
  const valueCards = document.querySelectorAll('.value-card');
  if (valueCards.length) {
    gsap.from(valueCards, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.values-grid',
        start: 'top 80%'
      }
    });
  }

  // Scroll to top
  const scrollBtn = document.querySelector('.scroll-top');
  if (scrollBtn) {
    window.addEventListener('scroll', () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 500);
    });
    scrollBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Smooth parallax on hero showcase
  const heroShowcase = document.querySelector('.hero-car-showcase');
  if (heroShowcase) {
    gsap.to(heroShowcase, {
      y: -30,
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5
      }
    });
  }

  // Financing calculator
  const calcFields = document.querySelectorAll('#calc-price, #calc-deposit, #calc-term, #calc-rate');
  if (calcFields.length) {
    const calculate = () => {
      const price = parseFloat(document.getElementById('calc-price').value) || 0;
      const deposit = parseFloat(document.getElementById('calc-deposit').value) || 0;
      const term = parseInt(document.getElementById('calc-term').value) || 36;
      const rate = parseFloat(document.getElementById('calc-rate').value) || 4.9;

      const principal = price - deposit;
      const monthlyRate = rate / 100 / 12;
      let monthly = 0;

      if (monthlyRate > 0 && principal > 0) {
        monthly = principal * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      } else if (principal > 0) {
        monthly = principal / term;
      }

      const total = monthly * term;
      const interest = total - principal;

      const monthlyEl = document.getElementById('calc-monthly');
      const totalEl = document.getElementById('calc-total');
      const interestEl = document.getElementById('calc-interest');

      if (monthlyEl) monthlyEl.textContent = '£' + monthly.toFixed(2);
      if (totalEl) totalEl.textContent = 'Total payable £' + total.toFixed(2);
      if (interestEl) interestEl.textContent = 'Interest £' + interest.toFixed(2);
    };

    calcFields.forEach(f => f.addEventListener('input', calculate));
    calculate();
  }
});
