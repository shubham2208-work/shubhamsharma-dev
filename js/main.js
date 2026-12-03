import {
  profile,
  services,
  education,
  experience,
  projects,
  portfolioFilters,
  showResume,
} from './content.js';
import '../css/bazaar-radar-anim.css';
import '../css/voi-anim.css';
import '../css/dates-anim.css';
import '../css/pulsegym-anim.css';
import '../css/visitor-graph.css';
import { initVisitorGraph } from './visitor-graph.js';
import '../css/ig-dashboard.css';
import { initInstagramDashboard } from './ig-dashboard.js';

const C = {
  ink: '#051F20',
  mid: '#235347',
  sage: '#8EB69B',
  mint: '#DAF1DE',
};

const serviceIcons = {
  web: `<svg viewBox="0 0 64 64" class="service-card__icon" aria-hidden="true">
    <rect x="8" y="12" width="48" height="36" rx="2" fill="none" stroke="${C.ink}" stroke-width="2"/>
    <line x1="8" y1="20" x2="56" y2="20" stroke="${C.sage}" stroke-width="2"/>
    <circle cx="14" cy="16" r="2" fill="${C.sage}"/>
    <path d="M20 32h24M20 40h16" stroke="${C.mid}" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  mobile: `<svg viewBox="0 0 64 64" class="service-card__icon" aria-hidden="true">
    <rect x="22" y="8" width="20" height="48" rx="3" fill="none" stroke="${C.ink}" stroke-width="2"/>
    <rect x="26" y="14" width="12" height="32" fill="${C.mint}" stroke="${C.sage}"/>
    <circle cx="32" cy="50" r="2" fill="${C.sage}"/>
  </svg>`,
  tools: `<svg viewBox="0 0 64 64" class="service-card__icon" aria-hidden="true">
    <path d="M36 12l16 16-8 8-16-16 8-8z" fill="none" stroke="${C.ink}" stroke-width="2"/>
    <path d="M20 44l-4 12 12-4 20-20-8-8-20 20z" fill="none" stroke="${C.ink}" stroke-width="2"/>
    <circle cx="44" cy="20" r="6" fill="none" stroke="${C.sage}" stroke-width="2"/>
  </svg>`,
};

function rcmCalculatorThumb() {
  return `
    <div class="calc-anim">
      <div class="calc-anim__device">
        <div class="calc-anim__screen">
          <span class="calc-anim__label">Patient portion</span>
          <div class="calc-anim__readout" aria-hidden="true">
            <span class="calc-anim__value calc-anim__value--a">$86.40</span>
            <span class="calc-anim__value calc-anim__value--b">$124.50</span>
            <span class="calc-anim__value calc-anim__value--c">$52.00</span>
          </div>
          <div class="calc-anim__meta">
            <span><em>Ins</em> 80%</span>
            <span class="calc-anim__code">D0120</span>
          </div>
        </div>
        <div class="calc-anim__keypad">
          <span class="calc-anim__key"></span><span class="calc-anim__key"></span><span class="calc-anim__key calc-anim__key--active"></span>
          <span class="calc-anim__key"></span><span class="calc-anim__key calc-anim__key--pulse"></span><span class="calc-anim__key"></span>
          <span class="calc-anim__key"></span><span class="calc-anim__key"></span><span class="calc-anim__key calc-anim__key--equals">=</span>
        </div>
        <div class="calc-anim__scan"></div>
      </div>
    </div>`;
}

function dentalVoiThumb() {
  return `
    <div class="voi-anim" aria-hidden="true">
      <div class="voi-anim__layout">
        <div class="voi-anim__form">
          <div class="voi-anim__form-head">
            <svg class="voi-anim__tooth" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C9 2 7 4 6.5 7 6 10 7 13 7.5 16 8 19 9 22 10.5 22 11 19 11.5 16 12 13 12.5 10 12 7 11 4 12 2z"/></svg>
            <span class="voi-anim__form-title">VOI</span>
          </div>
          <div class="voi-anim__field"><span class="voi-anim__field-label">Plan</span><span class="voi-anim__field-bar voi-anim__field-bar--1"></span><span class="voi-anim__field-check voi-anim__field-check--1">✓</span></div>
          <div class="voi-anim__field"><span class="voi-anim__field-label">Benefits</span><span class="voi-anim__field-bar voi-anim__field-bar--2"></span><span class="voi-anim__field-check voi-anim__field-check--2">✓</span></div>
        </div>
        <div class="voi-anim__bridge"><span class="voi-anim__beam"></span><span class="voi-anim__extract-icon">→</span></div>
        <div class="voi-anim__output">
          <span class="voi-anim__output-label">Extract</span>
          <div class="voi-anim__output-lines">
            <span class="voi-anim__line voi-anim__line--1"></span>
            <span class="voi-anim__line voi-anim__line--2"></span>
          </div>
        </div>
      </div>
      <div class="voi-anim__scan"></div>
    </div>`;
}

function badWithDatesThumb() {
  return `
    <div class="dates-anim" aria-hidden="true">
      <div class="dates-anim__calendar">
        <div class="dates-anim__head">
          <span class="dates-anim__month">Oct</span>
          <span class="dates-anim__year">2026</span>
        </div>
        <div class="dates-anim__week"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
        <div class="dates-anim__grid">
          <span></span><span></span><span></span><span>1</span><span>2</span><span>3</span><span>4</span>
          <span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span class="dates-anim__day--marked">11</span>
        </div>
        <div class="dates-anim__wish"><span class="dates-anim__wish-dot"></span><span class="dates-anim__wish-text">Send wish</span></div>
      </div>
    </div>`;
}

function bazaarRadarThumb() {
  return `
    <div class="bazaar-anim" aria-hidden="true">
      <div class="bazaar-anim__panel">
        <div class="bazaar-anim__head">
          <span class="bazaar-anim__title">Bazaar Radar</span>
          <span class="bazaar-anim__live">LIVE</span>
        </div>
        <div class="bazaar-anim__bars">
          <span class="bazaar-anim__bar bazaar-anim__bar--1"></span>
          <span class="bazaar-anim__bar bazaar-anim__bar--2"></span>
          <span class="bazaar-anim__bar bazaar-anim__bar--3"></span>
          <span class="bazaar-anim__bar bazaar-anim__bar--4"></span>
        </div>
        <div class="bazaar-anim__row"><span>Interest</span><span>78</span></div>
        <div class="bazaar-anim__row"><span>Opportunity</span><span>84</span></div>
      </div>
      <div class="bazaar-anim__scan"></div>
    </div>`;
}

function pulseGymThumb() {
  return `
    <div class="pulse-anim" aria-hidden="true">
      <div class="pulse-anim__panel">
        <div class="pulse-anim__head">
          <div class="pulse-anim__brand">
            <svg class="pulse-anim__heart" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            <span class="pulse-anim__title">PULSEGYM</span>
          </div>
          <span class="pulse-anim__status"><span class="pulse-anim__dot"></span>WORKOUT</span>
        </div>
        <div class="pulse-anim__ecg">
          <svg class="pulse-anim__ecg-svg" viewBox="0 0 200 30">
            <path class="pulse-anim__ecg-path" d="M0,15 L35,15 L45,15 L52,5 L60,25 L68,8 L75,20 L82,15 L120,15 L128,15 L135,4 L143,26 L151,9 L158,19 L165,15 L200,15"/>
          </svg>
        </div>
        <div class="pulse-anim__metrics">
          <div class="pulse-anim__row">
            <span>Muscle Target</span>
            <span class="pulse-anim__highlight">Chest & Delts</span>
          </div>
          <div class="pulse-anim__bar-bg">
            <div class="pulse-anim__bar-fill"></div>
          </div>
        </div>
        <div class="pulse-anim__footer">
          <span>Set 3 of 4</span>
          <span class="pulse-anim__check">Heatmap Active ✓</span>
        </div>
      </div>
      <div class="pulse-anim__scan"></div>
    </div>`;
}

function projectThumb(project) {
  if (project.id === 'pulse-gym') {
    return pulseGymThumb();
  }
  if (project.id === 'rcm-calculator') {
    return rcmCalculatorThumb();
  }
  if (project.id === 'dental-voi') {
    return dentalVoiThumb();
  }
  if (project.id === 'bad-with-dates') {
    return badWithDatesThumb();
  }
  if (project.id === 'bazaar-radar') {
    return bazaarRadarThumb();
  }
  const accent = project.accent || C.ink;
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="300" fill="${accent}"/>
    <rect x="40" y="50" width="320" height="180" fill="#fff" opacity="0.95"/>
    <rect x="56" y="70" width="120" height="8" fill="${C.sage}"/>
    <rect x="56" y="88" width="200" height="6" fill="${C.mint}"/>
    <rect x="56" y="102" width="160" height="6" fill="${C.mint}"/>
    <circle cx="320" cy="140" r="40" fill="none" stroke="${C.sage}" stroke-width="3"/>
    <path d="M300 140h40M320 120v40" stroke="${C.mint}" stroke-width="2"/>
  </svg>`;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderHero() {
  document.getElementById('hero-greeting').textContent = profile.greeting;
  document.getElementById('hero-title-line').textContent = profile.titleLine;
  document.getElementById('hero-name').textContent = profile.firstName;
  document.getElementById('hero-role').textContent = profile.role;

  const social = document.getElementById('hero-social');
  const links = [{ label: 'GitHub', url: profile.github }];

  social.innerHTML = links
    .map(
      (l) =>
        `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
    )
    .join('');
}

function renderAbout() {
  document.getElementById('about-bio').textContent = profile.tagline;

  document.getElementById('services-grid').innerHTML = services
    .map(
      (s) => `
    <article class="service-card">
      ${serviceIcons[s.id] || serviceIcons.web}
      <h4 class="service-card__title">${escapeHtml(s.title.toUpperCase())}</h4>
      <p class="service-card__text">${escapeHtml(s.description)}</p>
    </article>`
    )
    .join('');
}

function renderTimeline(items) {
  return items
    .map(
      (item) => `
    <article class="timeline-item">
      <p class="timeline-item__period">${escapeHtml(item.period)}</p>
      <h4 class="timeline-item__title">${escapeHtml(item.title)}</h4>
      <p class="timeline-item__place">${escapeHtml(item.place)}</p>
      <p class="timeline-item__detail">${escapeHtml(item.detail)}</p>
    </article>`
    )
    .join('');
}

function renderResume() {
  if (!showResume) return;
  document.getElementById('education-list').innerHTML = renderTimeline(education);
  document.getElementById('experience-list').innerHTML = renderTimeline(experience);
  const gh = document.getElementById('resume-github-link');
  gh.href = profile.github;
  gh.textContent = profile.githubHandle || 'GitHub';
}

let activeFilter = 'all';

function renderPortfolioGrid() {
  const grid = document.getElementById('portfolio-grid');
  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.categories?.includes(activeFilter) || p.category === activeFilter);

  grid.innerHTML = filtered
    .map((p) => {
      const overlayLinks = p.links
        .map(
          (l) =>
            `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label.toUpperCase())}</a>`
        )
        .join('');

      const inlineLinks = p.links
        .map(
          (l) =>
            `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
        )
        .join('');

      return `
    <article class="project-card" data-category="${escapeHtml(p.category)}">
      <div class="project-card__thumb">
        ${projectThumb(p)}
        <div class="project-card__overlay">${overlayLinks}</div>
      </div>
      <div class="project-card__body">
        <h3 class="project-card__title">${escapeHtml(p.title)}</h3>
        <p class="project-card__desc">${escapeHtml(p.description)}</p>
        <div class="project-card__links">${inlineLinks}</div>
      </div>
    </article>`;
    })
    .join('');
}

function renderFilters() {
  const nav = document.getElementById('portfolio-filters');
  nav.innerHTML = portfolioFilters
    .map(
      (f) =>
        `<button type="button" class="filter-btn${f.id === activeFilter ? ' is-active' : ''}" data-filter="${escapeHtml(f.id)}">${escapeHtml(f.label)}</button>`
    )
    .join('');

  nav.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      nav.querySelectorAll('.filter-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderPortfolioGrid();
    });
  });
}

function renderContact() {
  const emailEl = document.getElementById('contact-email');
  emailEl.href = `mailto:${profile.email}`;
  emailEl.textContent = profile.email;
  document.getElementById('contact-location').textContent = profile.location;

  const links = document.getElementById('contact-links');
  links.innerHTML = [{ label: `GitHub @${profile.githubHandle}`, url: profile.github }]
    .map(
      (l) =>
        `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`
    )
    .join('');
}

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target || target.hasAttribute('hidden')) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function setupSectionReveal() {
  const sections = document.querySelectorAll('.section:not(.section--hero)');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );
  sections.forEach((s) => {
    if (!s.classList.contains('section--hidden')) observer.observe(s);
  });
}

function setupNavHighlight() {
  const sections = document.querySelectorAll('[data-section]:not([hidden])');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.dataset.section;
          document.querySelectorAll('[data-nav]').forEach((link) => {
            link.classList.toggle('is-active', link.dataset.nav === id);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
}

function setupMobileNav() {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;

  const backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  backdrop.hidden = true;
  document.body.insertBefore(backdrop, sidebar);

  const header = document.createElement('header');
  header.className = 'mobile-header';
  header.setAttribute('aria-label', 'Mobile navigation');
  header.innerHTML = `
    <button type="button" class="mobile-header__toggle" aria-expanded="false" aria-controls="mobile-sidebar" aria-label="Open navigation menu">
      <span></span><span></span><span></span>
    </button>
    <a href="#home" class="mobile-header__brand">SHUBHAM</a>
    <nav class="mobile-header__tabs" aria-label="Sections"></nav>
  `;
  sidebar.id = 'mobile-sidebar';
  document.body.insertBefore(header, sidebar);

  const tabs = header.querySelector('.mobile-header__tabs');
  document.querySelectorAll('.sidebar__link').forEach((link) => {
    const tab = link.cloneNode(true);
    tab.classList.add('mobile-header__tab');
    tabs.appendChild(tab);
  });

  const toggle = header.querySelector('.mobile-header__toggle');

  const setOpen = (open) => {
    document.body.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    backdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => {
    setOpen(!document.body.classList.contains('nav-open'));
  });

  backdrop.addEventListener('click', () => setOpen(false));

  document.querySelectorAll('.sidebar__link, .mobile-header__tab').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
}

function init() {
  document.getElementById('year').textContent = String(new Date().getFullYear());
  document.getElementById('footer-name').textContent = profile.firstName;

  renderHero();
  renderAbout();
  renderResume();
  renderFilters();
  renderPortfolioGrid();
  renderContact();
  initVisitorGraph();
  initInstagramDashboard();
  setupMobileNav();
  setupSmoothScroll();
  setupSectionReveal();
  setupNavHighlight();

  document.title = `${profile.firstName} — Portfolio`;
}

init();
