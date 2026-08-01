/* =========================================================
   Mi Vida, un Arrullo de Estrellas para Dani
   JavaScript compartido por todas las páginas
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initNavToggle();
  initActiveNavLink();
  initScrollReveal();
  initGramophonePlayer();
  initGallery();
  initFaq();
  initContactForm();
});

/* ---------------------------------------------------------
   1. Campo de estrellas de fondo (decorativo)
   --------------------------------------------------------- */
function initStarfield () {
  const field = document.querySelector('.starfield');
  if (!field) return;

  const STAR_COUNT = 36;
  for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement('span');
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.opacity = (0.2 + Math.random() * 0.5).toFixed(2);
    field.appendChild(star);
  }
}

/* ---------------------------------------------------------
   2. Menú móvil
   --------------------------------------------------------- */
function initNavToggle () {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => links.classList.remove('open'));
  });
}

/* ---------------------------------------------------------
   3. Resalta el enlace de la página actual
   --------------------------------------------------------- */
function initActiveNavLink () {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === current) link.classList.add('active');
  });
}

/* ---------------------------------------------------------
   4. Revelado de secciones al hacer scroll
   --------------------------------------------------------- */
function initScrollReveal () {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(el => observer.observe(el));
}

/* ---------------------------------------------------------
   5. Reproductor de música (tocadiscos vintage)
   --------------------------------------------------------- */
function initGramophonePlayer () {
  const audio = document.getElementById('song-audio');
  if (!audio) return;

  const playToggle   = document.querySelector('.play-toggle');
  const vinyl        = document.querySelector('.vinyl');
  const tonearm       = document.querySelector('.tonearm');
  const seek         = document.querySelector('.seek');
  const volume       = document.querySelector('.volume');
  const timeLabel    = document.querySelector('.time');
  const iconPlay     = document.querySelector('.icon-play');
  const iconPause    = document.querySelector('.icon-pause');

  const formatTime = (secs) => {
    if (!isFinite(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const setPlayingState = (playing) => {
    vinyl && vinyl.classList.toggle('is-playing', playing);
    tonearm && tonearm.classList.toggle('is-playing', playing);
    if (iconPlay && iconPause) {
      iconPlay.style.display = playing ? 'none' : 'block';
      iconPause.style.display = playing ? 'block' : 'none';
    }
  };

  playToggle && playToggle.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch(() => {
        /* Si el navegador bloquea la reproducción automática, no hacemos nada más */
      });
    } else {
      audio.pause();
    }
  });

  audio.addEventListener('play', () => setPlayingState(true));
  audio.addEventListener('pause', () => setPlayingState(false));

  audio.addEventListener('timeupdate', () => {
    if (seek && !seek.matches(':active')) {
      seek.value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    }
    if (timeLabel) {
      timeLabel.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    }
  });

  seek && seek.addEventListener('input', () => {
    if (audio.duration) {
      audio.currentTime = (seek.value / 100) * audio.duration;
    }
  });

  volume && volume.addEventListener('input', () => {
    audio.volume = volume.value / 100;
  });

  audio.addEventListener('ended', () => setPlayingState(false));
}

/* ---------------------------------------------------------
   6. Galería con lightbox
   --------------------------------------------------------- */
function initGallery () {
  const items = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  if (!items.length || !lightbox) return;

  const lightboxImg = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');

  const openLightbox = (item) => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-caption');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = caption ? caption.textContent : '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  items.forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
    item.setAttribute('tabindex', '0');
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(item);
      }
    });
  });

  closeBtn && closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

/* ---------------------------------------------------------
   7. Acordeón de preguntas y respuestas
   --------------------------------------------------------- */
function initFaq () {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      faqItems.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = null;
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ---------------------------------------------------------
   8. Formulario de contacto
   --------------------------------------------------------- */
function initContactForm () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = document.querySelector('.form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('#name').value.trim();
    const message = form.querySelector('#message').value.trim();

    if (!name || !message) {
      status.textContent = 'Por favor completa tu nombre y tu mensaje antes de enviarlo.';
      status.classList.remove('success');
      return;
    }

    /* NOTA PARA QUIEN PUBLIQUE ESTA WEB:
       Este formulario funciona en el navegador (valida y muestra confirmación),
       pero para que los mensajes lleguen realmente a un correo electrónico
       necesita conectarse a un servicio de envío como Formspree, EmailJS o un
       backend propio. Revisa el archivo README.md, sección "Formulario de
       contacto", para instrucciones paso a paso. */
    form.reset();
    status.textContent = `Gracias, ${name} 💌 tu mensaje quedó escrito bajo las estrellas. En cuanto conectes el envío por correo (ver README), llegará directo a tu bandeja de entrada.`;
    status.classList.add('success');
  });
}
