// ============ WhatsApp helper ============
const PHONE = '5433911010';

function openWhatsApp(message) {
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
}

// ============ Header scroll + mobile menu ============
(function initHeader() {
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const panel = document.querySelector('.mobile-panel');
  const overlay = document.querySelector('.mobile-overlay');
  const closeBtn = document.querySelector('.mobile-panel-header button');

  function onScroll() {
    if (!header) return;
    if (window.scrollY > 10) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  function openMenu() {
    panel && panel.classList.add('is-open');
    overlay && overlay.classList.add('is-open');
    menuBtn && menuBtn.classList.add('is-open');
    menuBtn && menuBtn.setAttribute('aria-label', 'Fechar menu');
  }
  function closeMenu() {
    panel && panel.classList.remove('is-open');
    overlay && overlay.classList.remove('is-open');
    menuBtn && menuBtn.classList.remove('is-open');
    menuBtn && menuBtn.setAttribute('aria-label', 'Abrir menu');
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      if (panel && panel.classList.contains('is-open')) closeMenu();
      else openMenu();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);

  document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
})();

// ============ Smooth anchor scroll with header offset (same page only) ============
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href').substring(1);
      if (!targetId) return;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      e.preventDefault();
      const headerOffset = window.innerWidth >= 768 ? 64 : 56;
      window.scrollTo({
        top: targetEl.offsetTop - headerOffset,
        behavior: 'smooth'
      });
    });
  });

  // If arriving from another page with a hash (#sobre etc.), correct for fixed header
  if (window.location.hash) {
    const id = window.location.hash.substring(1);
    const el = document.getElementById(id);
    if (el) {
      window.addEventListener('load', () => {
        const headerOffset = window.innerWidth >= 768 ? 64 : 56;
        window.scrollTo({ top: el.offsetTop - headerOffset, behavior: 'auto' });
      });
    }
  }
})();

// ============ Reveal on scroll (IntersectionObserver) ============
(function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || '0', 10);
        setTimeout(() => entry.target.classList.add('is-visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach(item => observer.observe(item));
})();

// ============ Testimonials carousel ============
(function initTestimonialsCarousel() {
  const wrap = document.querySelector('.testimonial-track-wrap');
  const track = document.querySelector('.testimonial-track');
  if (!wrap || !track) return;

  const slides = Array.from(track.children);
  let index = 0;
  let perView = getPerView();
  let autoplayId = null;

  function getPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function maxIndex() {
    return Math.max(0, slides.length - perView);
  }

  function update() {
    const slideWidth = 100 / perView;
    track.style.transform = `translateX(-${index * slideWidth}%)`;
  }

  function next() {
    index = index >= maxIndex() ? 0 : index + 1;
    update();
  }

  function prev() {
    index = index <= 0 ? maxIndex() : index - 1;
    update();
  }

  function applyBasis() {
    perView = getPerView();
    const basis = 100 / perView;
    slides.forEach(slide => { slide.style.flex = `0 0 ${basis}%`; });
    index = Math.min(index, maxIndex());
    update();
  }

  applyBasis();
  window.addEventListener('resize', applyBasis);

  function startAutoplay() {
    autoplayId = setInterval(next, 4000);
  }
  function stopAutoplay() {
    if (autoplayId) clearInterval(autoplayId);
  }

  startAutoplay();
  wrap.addEventListener('mouseenter', stopAutoplay);
  wrap.addEventListener('mouseleave', startAutoplay);

  const prevBtn = document.querySelector('.carousel-nav.prev');
  const nextBtn = document.querySelector('.carousel-nav.next');
  if (prevBtn) prevBtn.addEventListener('click', () => { prev(); stopAutoplay(); startAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { next(); stopAutoplay(); startAutoplay(); });
})();

// ============ FAQ Accordion ============
(function initAccordion() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      if (isOpen) {
        item.classList.remove('is-open');
        answer.style.maxHeight = null;
      } else {
        item.classList.add('is-open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
})();

// ============ WhatsApp float button ============
(function initWhatsAppFloat() {
  const btn = document.querySelector('.whatsapp-float');
  if (!btn) return;
  btn.addEventListener('click', () => {
    openWhatsApp('Olá! Gostaria de saber mais sobre os serviços contábeis do Escritório De Grandi.');
  });
})();

// ============ Plan cards ============
(function initPlanButtons() {
  document.querySelectorAll('[data-plan]').forEach(btn => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan');
      openWhatsApp(`Olá! Gostaria de solicitar um orçamento para o plano ${plan}.`);
    });
  });
})();

// ============ Service cards (servicos.html) ============
(function initServiceButtons() {
  document.querySelectorAll('[data-service]').forEach(btn => {
    btn.addEventListener('click', () => {
      const service = btn.getAttribute('data-service');
      openWhatsApp(`Olá! Gostaria de solicitar um orçamento para o serviço de ${service}.`);
    });
  });
})();

// ============ Contact section form (home) ============
(function initContactSectionForm() {
  const form = document.getElementById('contact-section-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const message = `Olá! Gostaria de entrar em contato sobre os serviços contábeis.

*Dados de contato:*
Nome: ${data.get('name')}
Email: ${data.get('email')}
Empresa: ${data.get('company')}
Telefone: ${data.get('phone')}

*Mensagem:*
${data.get('message')}`;
    openWhatsApp(message);
  });
})();

// ============ Generic contact forms (abertura / trazer) ============
(function initGenericContactForms() {
  document.querySelectorAll('.js-lead-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const intro = form.dataset.intro || 'Olá! Gostaria de mais informações.';
      const message = `${intro}

*Dados de contato:*
Nome: ${data.get('nome')}
Email: ${data.get('email')}
Celular: ${data.get('celular')}
Cidade: ${data.get('cidade')}
Estado: ${data.get('estado')}

*Sobre o que gostaria de falar:*
${data.get('assunto')}

*Mensagem:*
${data.get('mensagem')}`;
      openWhatsApp(message);
    });
  });
})();
