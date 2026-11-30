// SPLASH
const splashEl = document.getElementById('splash');
if (splashEl) {
  setTimeout(() => {
    splashEl.classList.add('hide');
    setTimeout(() => {
      splashEl.style.display = 'none';
    }, 800);
  }, 3500);
}

/* ── COUNTDOWN ── */
function updateCountdown() {
  const target = new Date('2027-08-13T00:00:00');
  const now = new Date();
  const diff = target - now;
  if (diff <= 0) {
    ['days','hours','mins','secs'].forEach(k => document.getElementById('cd-'+k).textContent = '00');
    return;
  }
  document.getElementById('cd-days').textContent  = String(Math.floor(diff / 86400000)).padStart(2,'0');
  document.getElementById('cd-hours').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2,'0');
  document.getElementById('cd-mins').textContent  = String(Math.floor((diff % 3600000) / 60000)).padStart(2,'0');
  document.getElementById('cd-secs').textContent  = String(Math.floor((diff % 60000) / 1000)).padStart(2,'0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

/* ── NAVBAR SCROLL ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  
});

/* ── HAMBURGER ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ── ACTIVE NAV ── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });
sections.forEach(s => sectionObserver.observe(s));

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - navbar.offsetHeight - 10, behavior: 'smooth' });
  });
});

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = (i * 0.07) + 's';
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── TOAST ── */
function showToast(msg, color = '#3d8b2a') {
  const toast = document.createElement('div');
  toast.textContent = msg;
  Object.assign(toast.style, {
    position:'fixed', top:'28px', right:'28px', background: color, color:'white',
    padding:'14px 24px', borderRadius:'10px', maxWidth:'calc(100vw - 56px)', fontSize:'14px', fontWeight:'700',
    zIndex:'999999', boxShadow:'0 8px 30px rgba(0,0,0,0.3)',
    opacity:'0', transform:'translateY(-16px)', transition:'all 0.35s ease',
    fontFamily:"'DM Sans', sans-serif"
  });
  document.body.appendChild(toast);
  setTimeout(() => { toast.style.opacity='1'; toast.style.transform='translateY(0)'; }, 10);
  setTimeout(() => { toast.style.opacity='0'; toast.style.transform='translateY(-16px)'; setTimeout(() => toast.remove(), 350); }, msg.length > 60 ? 7000 : 2800);
}

/* ── INSCRIPTION ── */
document.getElementById('inscBtn')?.addEventListener('click', function() {
  this.textContent = '✅ Inscription confirmée !';
  this.style.background = '#3d8b2a';
  showToast('Inscription enregistrée. À bientôt au FEMAN !');
  setTimeout(() => { this.textContent = "S'inscrire gratuitement"; this.style.background = ''; }, 3000);
});

/* ── CONTACT FORM ── */
const ERREUR_ENVOI = 'Envoi impossible pour le moment. Écrivez-nous sur WhatsApp au +33 6 95 15 53 19 ou à contact@feman-nantes.com.';
document.getElementById('contactBtn')?.addEventListener('click', function() {
  const form = document.querySelector('.contact-form');
  // Champ piège anti-robots : rempli = robot, on ignore
  const honey = form.querySelector('.hp-field');
  if (honey && honey.value) return;
  const nom = form.querySelector('input[placeholder="Votre nom"]').value.trim();
  const prenom = form.querySelector('input[placeholder="Votre prénom"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const objet = document.getElementById('selectObjet').value.trim();
  const message = form.querySelector('textarea').value.trim();

  const inputs = form.querySelectorAll('input:not(.hp-field), textarea');
  let valid = true;
  inputs.forEach(input => {
    input.style.borderColor = input.value.trim() ? '#3d8b2a' : '#e55a00';
    if (!input.value.trim()) valid = false;
  });
  if (!objet) valid = false;

  if (!valid) {
    showToast('Veuillez remplir tous les champs.', '#e55a00');
    return;
  }

  const btn = this;
  if (!window.emailjs) {
    showToast(ERREUR_ENVOI, '#e55a00');
    return;
  }
  btn.textContent = 'Envoi en cours...';

  emailjs.send('service_q6x3eva', 'template_4y90rzp', {
    nom: nom,
    prenom: prenom,
    email: email,
    objet: objet,
    message: message
  }).then(() => {
    btn.textContent = '✅ Message envoyé !';
    btn.style.background = '#3d8b2a';
    inputs.forEach(input => { input.value = ''; input.style.borderColor = ''; });
    document.getElementById('selectObjet').value = '';
    document.querySelector('.custom-select-selected').textContent = 'Sélectionnez un objet';
    showToast('Message envoyé. Merci pour votre message !');
    setTimeout(() => { btn.textContent = 'Envoyer'; btn.style.background = ''; }, 3000);
  }).catch(() => {
    btn.textContent = 'Envoyer';
    showToast(ERREUR_ENVOI, '#e55a00');
  });
});

/* GALERIE */
document.getElementById('block-photos')?.addEventListener('click', () => {
  document.getElementById('page-photos').classList.add('open');
  document.body.style.overflow = 'hidden';
});

document.getElementById('block-videos')?.addEventListener('click', () => {
  document.getElementById('page-videos').classList.add('open');
  document.body.style.overflow = 'hidden';
});


document.querySelectorAll('.galerie-back').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.galerie-page').forEach(p => p.classList.remove('open'));
    document.body.style.overflow = '';
  });
});
/* Ouvrir une page plein écran depuis un bouton (équipe) */
document.querySelectorAll('[data-open-page]').forEach(btn => {
  btn.addEventListener('click', () => {
    const page = document.getElementById(btn.dataset.openPage);
    if (!page) return;
    page.classList.add('open');
    page.scrollTop = 0;
    document.body.style.overflow = 'hidden';
  });
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  const open = document.querySelector('.galerie-page.open');
  if (open) { open.classList.remove('open'); document.body.style.overflow = ''; }
});
/* PHOTO FULLSCREEN LIGHTBOX */
function openLightbox(photos, index) {
  const fs = document.createElement('div');
  fs.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99999;display:flex;flex-direction:column;';

  const track = document.createElement('div');
  track.style.cssText = `
    display:flex;
    height:100%;
    overflow-x:scroll;
    scroll-snap-type:x mandatory;
    -webkit-overflow-scrolling:touch;
    scrollbar-width:none;
  `;
  track.style.setProperty('-ms-overflow-style', 'none');

  photos.forEach(url => {
    const slide = document.createElement('div');
    slide.style.cssText = `
      min-width:100vw;
      height:100%;
      scroll-snap-align:center;
      display:flex;
      align-items:center;
      justify-content:center;
      flex-shrink:0;
    `;
    const img = document.createElement('img');
    img.src = url;
    img.style.cssText = 'max-width:95vw;max-height:90vh;object-fit:contain;border-radius:8px;';
    slide.appendChild(img);
    track.appendChild(slide);
  });

  const closeBtn = document.createElement('button');
  closeBtn.textContent = '✕';
  closeBtn.style.cssText = 'position:absolute;top:20px;right:24px;background:transparent;border:none;color:white;font-size:28px;cursor:pointer;z-index:2;';
  closeBtn.addEventListener('click', () => fs.remove());

 fs.appendChild(track);
  fs.appendChild(closeBtn);

  /* BOUTONS ORDI UNIQUEMENT */
  if (window.innerWidth > 768) {
    const prev = document.createElement('button');
    prev.textContent = '\u2039';
    prev.style.cssText = 'position:absolute;left:24px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,0.15);border:none;color:white;font-size:48px;padding:12px 20px;border-radius:4px;cursor:pointer;z-index:2;';
    prev.addEventListener('click', () => {
      const currentIndex = Math.round(track.scrollLeft / window.innerWidth);
      track.scrollTo({ left: (currentIndex - 1) * window.innerWidth, behavior: 'smooth' });
    });

    const next = document.createElement('button');
    next.textContent = '\u203A';
    next.style.cssText = 'position:absolute;right:24px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,0.15);border:none;color:white;font-size:48px;padding:12px 20px;border-radius:4px;cursor:pointer;z-index:2;';
    next.addEventListener('click', () => {
      const currentIndex = Math.round(track.scrollLeft / window.innerWidth);
      track.scrollTo({ left: (currentIndex + 1) * window.innerWidth, behavior: 'smooth' });
    });

    fs.appendChild(prev);
    fs.appendChild(next);
  }

  document.body.appendChild(fs);
  track.scrollLeft = index * window.innerWidth;
}

document.querySelectorAll('.galerie-placeholder').forEach((el, i, all) => {
  el.addEventListener('click', () => {
    const photos = [...all]
      .map(p => p.style.backgroundImage.replace(/url\(['"]?/, '').replace(/['"]?\)/, ''))
      .filter(url => url && url !== '');
    const index = photos.indexOf(
      el.style.backgroundImage.replace(/url\(['"]?/, '').replace(/['"]?\)/, '')
    );
    if (photos.length === 0) return;
    openLightbox(photos, index >= 0 ? index : 0);
  });
});
/* VIDEO FULLSCREEN LIGHTBOX */
const videos = [
  { id: 'O7gmpGDD_Rg', title: 'Lancement FEMAN 2026' },
  { id: 'TQszswcED1k', title: 'FEMAN 2026' },
  { id: '5in2akN_QeU', title: 'FEMAN 2026' },
  { id: 'NBz1qrXEQqo', title: 'FEMAN 2026' }
];
function openVideoLightbox(index) {
  const fs = document.createElement('div');
  fs.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99999;display:flex;align-items:center;justify-content:center;overflow:hidden;';

  let current = index;
  let touchStartX = 0;

  function renderVideo(idx, direction) {
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${videos[idx].id}?autoplay=1&mute=0&controls=1&modestbranding=1&rel=0`;
    iframe.style.cssText = `
      width:90vw;height:80vh;border:none;border-radius:8px;
      position:absolute;
      transition:transform 0.35s cubic-bezier(0.25,0.46,0.45,0.94);
    `;
    iframe.allow = 'autoplay;fullscreen';

    const oldIframe = fs.querySelector('iframe');
    if (oldIframe && direction) {
      const enterFrom = direction === 'left' ? '100%' : '-100%';
      const exitTo = direction === 'left' ? '-100%' : '100%';
      iframe.style.transform = `translateX(${enterFrom})`;
      fs.appendChild(iframe);
      requestAnimationFrame(() => {
        iframe.style.transform = 'translateX(0)';
        oldIframe.style.transform = `translateX(${exitTo})`;
        setTimeout(() => oldIframe.remove(), 350);
      });
    } else {
      if (oldIframe) oldIframe.remove();
      fs.appendChild(iframe);
    }
  }

  const closeBtn = document.createElement('button');
  closeBtn.textContent = '✕';
  closeBtn.style.cssText = 'position:absolute;top:20px;right:24px;background:transparent;border:none;color:white;font-size:28px;cursor:pointer;z-index:2;';
  closeBtn.addEventListener('click', () => fs.remove());
  fs.appendChild(closeBtn);

  renderVideo(current, null);

  /* SWIPE */
  fs.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  fs.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 40) {
      if (diff > 0 && current < videos.length - 1) {
        current++;
        renderVideo(current, 'left');
      } else if (diff < 0 && current > 0) {
        current--;
        renderVideo(current, 'right');
      }
    }
  }, { passive: true });

  /* BOUTONS SUR ORDI */
  if (window.innerWidth > 768) {
    const prev = document.createElement('button');
    prev.textContent = '\u2039';
    prev.style.cssText = 'position:absolute;left:24px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,0.15);border:none;color:white;font-size:48px;padding:12px 20px;border-radius:4px;cursor:pointer;z-index:2;';
    prev.addEventListener('click', () => {
      if (current > 0) { current--; renderVideo(current, 'right'); }
    });

    const next = document.createElement('button');
    next.textContent = '\u203A';
    next.style.cssText = 'position:absolute;right:24px;top:50%;transform:translateY(-50%);background:rgba(255,255,255,0.15);border:none;color:white;font-size:48px;padding:12px 20px;border-radius:4px;cursor:pointer;z-index:2;';
    next.addEventListener('click', () => {
      if (current < videos.length - 1) { current++; renderVideo(current, 'left'); }
    });

    fs.appendChild(prev);
    fs.appendChild(next);
  }

  fs.addEventListener('click', (e) => { if (e.target === fs) fs.remove(); });
  document.body.appendChild(fs);
}

document.getElementById('video-1').addEventListener('click', () => openVideoLightbox(0));
document.getElementById('video-2').addEventListener('click', () => openVideoLightbox(1));
document.getElementById('video-3').addEventListener('click', () => openVideoLightbox(2));
document.getElementById('video-4').addEventListener('click', () => openVideoLightbox(3));

/* RESERVATION */
if (window.emailjs) emailjs.init('Zc1UFU3ByImPSPq_3');

/* Fermeture des modales (remplace les onclick du HTML) */
document.querySelectorAll('.modale-close').forEach(btn => {
  btn.addEventListener('click', () => {
    const m = document.getElementById(btn.dataset.close);
    if (!m) return;
    m.style.opacity = '0';
    setTimeout(() => { m.style.display = 'none'; }, 400);
  });
});

document.getElementById('btnReservation')?.addEventListener('click', () => {
  const modale = document.getElementById('modaleReservation');
  modale.style.display = 'flex';
  modale.style.opacity = '0';
  modale.style.transition = 'opacity 0.4s ease';
  setTimeout(() => { modale.style.opacity = '1'; }, 10);
});

document.getElementById('btnEnvoyerReservation')?.addEventListener('click', () => {
  const nom = document.getElementById('res-nom').value.trim();
  const prenom = document.getElementById('res-prenom').value.trim();
  const email = document.getElementById('res-email').value.trim();
  const places = document.getElementById('res-places').value.trim();

  if (!nom || !prenom || !email || !places) {
    showToast('Veuillez remplir tous les champs.', '#e55a00');
    return;
  }
  if (!window.emailjs) { showToast(ERREUR_ENVOI, '#e55a00'); return; }

  // Email vers l'association
  emailjs.send('service_q6x3eva', 'template_6vf1yrb', {
    nom: nom, prenom: prenom, email: email, places: places,
    type: 'Place gratuite au festival',
    to_email: 'nantesafriqueculture@gmail.com'
  });

  // Email de confirmation vers la personne
  emailjs.send('service_q6x3eva', 'template_6vf1yrb', {
    nom: nom, prenom: prenom, email: email, places: places,
    type: 'Place gratuite au festival',
    to_email: email
  }).then(() => {
    document.getElementById('modaleReservation').style.display = 'none';
    showToast('Réservation confirmée. À bientôt au FEMAN !', '#3d8b2a');
    document.getElementById('res-nom').value = '';
    document.getElementById('res-prenom').value = '';
    document.getElementById('res-email').value = '';
    document.getElementById('res-places').value = '';
  }).catch(() => {
    showToast(ERREUR_ENVOI, '#e55a00');
  });
});

/* RESERVATION CONFERENCE */
document.getElementById('btnReservationConf')?.addEventListener('click', () => {
  const modale = document.getElementById('modaleConference');
  modale.style.display = 'flex';
  modale.style.opacity = '0';
  modale.style.transition = 'opacity 0.4s ease';
  setTimeout(() => { modale.style.opacity = '1'; }, 10);
});

document.getElementById('btnEnvoyerConference')?.addEventListener('click', () => {
  const nom = document.getElementById('conf-nom').value.trim();
  const prenom = document.getElementById('conf-prenom').value.trim();
  const email = document.getElementById('conf-email').value.trim();
  const places = document.getElementById('conf-places').value.trim();

  if (!nom || !prenom || !email || !places) {
    showToast('Veuillez remplir tous les champs.', '#e55a00');
    return;
  }
  if (!window.emailjs) { showToast(ERREUR_ENVOI, '#e55a00'); return; }

  // Email vers l'association
  emailjs.send('service_q6x3eva', 'template_6vf1yrb', {
    nom: nom, prenom: prenom, email: email, places: places,
    type: 'Conférence Immobilier & Foncier',
    to_email: 'nantesafriqueculture@gmail.com'
  });

  // Email de confirmation vers la personne
  emailjs.send('service_q6x3eva', 'template_6vf1yrb', {
    nom: nom, prenom: prenom, email: email, places: places,
    type: 'Conférence Immobilier & Foncier',
    to_email: email
  }).then(() => {
    document.getElementById('modaleConference').style.display = 'none';
    showToast('Réservation confirmée. À bientôt à la conférence FEMAN !', '#3d8b2a');
    document.getElementById('conf-nom').value = '';
    document.getElementById('conf-prenom').value = '';
    document.getElementById('conf-email').value = '';
    document.getElementById('conf-places').value = '';
  }).catch(() => {
    showToast(ERREUR_ENVOI, '#e55a00');
  });
});


/* CUSTOM SELECT */
const customSelect = document.getElementById('customSelect');
const selected = customSelect.querySelector('.custom-select-selected');
const options = customSelect.querySelector('.custom-select-options');
const hiddenInput = document.getElementById('selectObjet');

selected.addEventListener('click', () => {
  options.classList.toggle('open');
});

customSelect.querySelectorAll('.custom-option').forEach(option => {
  option.addEventListener('click', () => {
    selected.textContent = option.textContent;
    selected.classList.add('filled');
    hiddenInput.value = option.dataset.value;
    options.classList.remove('open');
  });
});

document.addEventListener('click', (e) => {
  if (!customSelect.contains(e.target)) {
    options.classList.remove('open');
  }
});

/* ── CARROUSEL VISUELS (push droite → gauche, boucle infinie, pause au survol/toucher) ── */
(function() {
  const frame = document.querySelector('.visuels-frame');
  const track = document.getElementById('visuelsTrack');
  if (!track || !frame) return;
  const slides = Array.from(track.children);
  const total = slides.length;

  const firstClone = slides[0].cloneNode(true);
  track.appendChild(firstClone);

  let index = 0;
  let timer = null;
  const DELAY = 5000;

  function goNext() {
    index++;
    track.style.transition = 'transform 0.8s cubic-bezier(0.65, 0, 0.35, 1)';
    track.style.transform = `translateX(-${index * 100}%)`;

    if (index === total) {
      track.addEventListener('transitionend', resetToStart, { once: true });
    }
  }

  function resetToStart() {
    track.style.transition = 'none';
    index = 0;
    track.style.transform = 'translateX(0%)';
  }

  function startTimer() {
    stopTimer();
    timer = setInterval(goNext, DELAY);
  }

  function stopTimer() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  startTimer();

  /* PAUSE AU SURVOL (desktop) */
  frame.addEventListener('mouseenter', stopTimer);
  frame.addEventListener('mouseleave', startTimer);

  /* PAUSE AU TOUCHER (mobile) */
  frame.addEventListener('touchstart', stopTimer, { passive: true });
  frame.addEventListener('touchend', startTimer, { passive: true });
})();

/* ── COVER FLOW (ordinateur) : image principale au centre, précédente à gauche, suivante à droite ── */
(function() {
  const track = document.getElementById('visuelsTrack');
  const frame = document.querySelector('.visuels-frame');
  if (!track || !frame) return;
  const imgs = Array.from(track.querySelectorAll('.visuels-slide img'))
    .filter((img, i, arr) => arr.findIndex(o => o.getAttribute('src') === img.getAttribute('src')) === i);
  const n = imgs.length;
  if (n < 3) return;

  const cf = document.createElement('div');
  cf.className = 'coverflow';
  cf.setAttribute('aria-roledescription', 'carrousel');
  const stage = document.createElement('div');
  stage.className = 'cf-stage';
  const slides = imgs.map((img, i) => {
    const s = document.createElement('div');
    s.className = 'cf-slide';
    const c = document.createElement('img');
    c.src = img.getAttribute('src');
    c.alt = img.alt || '';
    c.loading = 'lazy';
    c.decoding = 'async';
    s.appendChild(c);
    s.addEventListener('click', () => {
      const off = offset(i);
      if (off === -1) go(current - 1);
      else if (off === 1) go(current + 1);
    });
    stage.appendChild(s);
    return s;
  });
  const prev = document.createElement('button');
  prev.type = 'button'; prev.className = 'cf-nav cf-prev'; prev.setAttribute('aria-label', 'Image précédente'); prev.textContent = '‹';
  const next = document.createElement('button');
  next.type = 'button'; next.className = 'cf-nav cf-next'; next.setAttribute('aria-label', 'Image suivante'); next.textContent = '›';
  prev.addEventListener('click', () => go(current - 1));
  next.addEventListener('click', () => go(current + 1));
  cf.appendChild(stage); cf.appendChild(prev); cf.appendChild(next);
  frame.parentNode.insertBefore(cf, frame.nextSibling);

  let current = 0;
  function offset(i) {
    let d = (i - current) % n;
    if (d < -n / 2) d += n;
    if (d > n / 2) d -= n;
    return d;
  }
  function render() {
    slides.forEach((s, i) => {
      const d = offset(i);
      s.className = 'cf-slide ' + (d === 0 ? 'is-center' : d === -1 ? 'is-prev' : d === 1 ? 'is-next' : d < 0 ? 'is-far-prev' : 'is-far-next');
      s.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
    });
  }
  function go(i) { current = (i + n) % n; render(); restart(); }

  let timer = null;
  const desktop = window.matchMedia('(min-width: 900px)');
  function restart() {
    if (timer) clearInterval(timer);
    timer = desktop.matches ? setInterval(() => { current = (current + 1) % n; render(); }, 4500) : null;
  }
  cf.addEventListener('mouseenter', () => { if (timer) clearInterval(timer); timer = null; });
  cf.addEventListener('mouseleave', restart);
  cf.tabIndex = 0;
  cf.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') go(current - 1);
    if (e.key === 'ArrowRight') go(current + 1);
  });
  if (desktop.addEventListener) desktop.addEventListener('change', restart);
  render(); restart();
})();
