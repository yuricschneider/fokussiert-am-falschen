// Menü: <dialog> bringt Fokusfalle, Esc-Taste und Fokus-Rückgabe selbst mit
const drawer = document.querySelector('.drawer');
const opener = document.querySelector('[data-menu-open]');

if (drawer && opener) {
  drawer.tabIndex = -1;
  opener.addEventListener('click', (event) => {
    drawer.showModal();
    if (event.detail > 0) drawer.focus(); // Maus und Finger: kein Fokusrahmen um das X
    drawer.offsetWidth; // Startposition festhalten, damit die Bewegung sichtbar abläuft
    drawer.classList.add('is-open');
  });

  // Erst hinausgleiten, dann schliessen (gleich flüssig in allen Browsern)
  const closeMenu = async () => {
    drawer.classList.remove('is-open');
    await Promise.allSettled(drawer.getAnimations({ subtree: true }).map((animation) => animation.finished));
    drawer.close();
  };

  drawer.addEventListener('click', (event) => {
    const outside = event.target === drawer && event.offsetX < 0;
    if (outside || event.target.closest('[data-menu-close]')) closeMenu();
  });
  drawer.addEventListener('cancel', (event) => { // Esc-Taste
    event.preventDefault();
    closeMenu();
  });
  drawer.addEventListener('close', () => drawer.classList.remove('is-open'));

  // Nach «Zurück» im Browser nicht mit offenem Menü landen
  window.addEventListener('pageshow', () => drawer.close());
}

// Verdeckter Reveal-Footer: bei Tastaturfokus ganz aufdecken
const footer = document.querySelector('.site-footer');
footer?.addEventListener('focusin', (event) => {
  if (event.target.matches(':focus-visible')) {
    window.scrollTo(0, document.documentElement.scrollHeight);
  }
});

// Parallax: wie weit ist der Footer schon aufgedeckt?
const main = document.querySelector('main');

if (footer && main) {
  const update = () => {
    const visible = window.innerHeight - main.getBoundingClientRect().bottom;
    const progress = Math.min(Math.max(visible / footer.offsetHeight, 0), 1);
    footer.style.setProperty('--p', progress.toFixed(3));
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

// Zeichen-Intro: nur beim ersten Besuch, ca. 1 Sekunde
const title = document.querySelector('.home .hero-title');
if (title && !calm.matches && !location.hash && window.scrollY < 10) {
  let seen;
  try {
    seen = sessionStorage.getItem('intro');
    sessionStorage.setItem('intro', '1');
  } catch { seen = true; }

  if (!seen) {
    const original = title.innerHTML;
    const glyphs = 'ABCDEFHKLNPRSTUVXZ234579?+=/';
    const cells = [];
    title.setAttribute('aria-label', title.textContent);

    title.querySelectorAll('span').forEach((line) => {
      const text = line.textContent;
      line.textContent = '';
      line.ariaHidden = 'true';
      for (const char of text) {
        if (char === ' ') { line.append(char); continue; }
        const cell = document.createElement('i'); // der echte Buchstabe hält die Breite
        cell.className = 'cell';
        cell.textContent = char;
        line.append(cell);
        cells.push(cell);
      }
    });

    const start = performance.now();
    const tick = () => {
      const time = performance.now() - start;
      cells.forEach((cell, i) => {
        // Von links nach rechts rasten die Buchstaben zwischen 0,35 und 1 s ein
        if (time >= 350 + (650 * i) / (cells.length - 1)) delete cell.dataset.r;
        else cell.dataset.r = glyphs[Math.floor(Math.random() * glyphs.length)];
      });
      if (time < 1000) return;
      clearInterval(timer);
      title.innerHTML = original;
      title.removeAttribute('aria-label');
    };
    const timer = setInterval(tick, 70);
    tick();
  }
}

// Startseite: Titel bleibt beim Scrollen leicht zurück, Header deckt erst ab Seite 2
const hero = document.querySelector('.hero');
if (hero) {
  const siteHeader = document.querySelector('.site-header');
  const heroTitle = hero.querySelector('.hero-title');
  const move = () => {
    hero.style.setProperty('--y', `${Math.min(window.scrollY, hero.offsetHeight)}px`);
    // Durchsichtig nur, solange der rote Titel nicht unter die Navigation läuft
    siteHeader.classList.toggle('on-cover', window.scrollY < 10 || heroTitle.getBoundingClientRect().top > siteHeader.offsetHeight);
  };
  window.addEventListener('scroll', move, { passive: true });
  move();
}

// Vollbild-Ansicht für das Plakat
const stage = document.querySelector('.poster-stage');

if (stage) {
  const poster = stage.querySelector('img');
  const openButton = stage.querySelector('.poster-open');
  const lightbox = document.createElement('dialog');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('aria-label', 'Plakat in Vollbild');
  lightbox.innerHTML = '<button type="button" aria-label="Schliessen">×</button><img alt="">';
  document.body.append(lightbox);
  const large = lightbox.querySelector('img');
  large.alt = poster.alt;

  const open = () => {
    large.src = stage.dataset.full;
    lightbox.showModal();
  };

  openButton.hidden = false;
  openButton.addEventListener('click', open);
  // Klick neben das Plakat oder auf × schliesst; Esc kann <dialog> selbst
  lightbox.addEventListener('click', (event) => { if (event.target !== large) lightbox.close(); });
}
