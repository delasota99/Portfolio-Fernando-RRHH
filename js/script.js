// ============================================================
// LÓGICA DEL PORTFOLIO
// ============================================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. Render trayectoria ---------- */
function renderTimeline(filter = 'all') {
  const root = document.getElementById('timeline');
  root.innerHTML = '';

  TIMELINE.forEach((item, i) => {
    if (filter !== 'all' && !item.categories.includes(filter)) return;

    const entry = document.createElement('article');
    entry.className = 'entry';
    entry.style.setProperty('--delay', `${i * 60}ms`);

    entry.innerHTML = `
      <div class="entry-marker">
        <span class="entry-dot"></span>
      </div>
      <div class="entry-card">
        <div class="entry-head">
          <div>
            <p class="entry-dates">${item.dates}</p>
            <h3 class="entry-role">${item.role}</h3>
            <p class="entry-company">${item.company}</p>
          </div>
          ${item.current ? `
            <div class="mini-stamp" data-stamp>
              <div class="mini-stamp-ring">VIGENTE</div>
            </div>` : ''}
        </div>
        <ul class="entry-bullets">
          ${item.bullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
      </div>
    `;
    root.appendChild(entry);
  });

  observeStamps();
}

/* ---------- 2. Render proyectos ---------- */
function renderProjects(filter = 'all') {
  const root = document.getElementById('projectsGrid');
  root.innerHTML = '';

  PROJECTS.forEach((p) => {
    if (filter !== 'all' && !p.tags.includes(filter)) return;

    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = `
      <p class="project-company">${p.company}</p>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-summary">${p.summary}</p>
      <div class="project-tags">
        ${p.tagLabels.map(t => `<span>${t}</span>`).join('')}
      </div>
      <button class="project-toggle" type="button" aria-expanded="false">
        Ver el planteamiento <span>+</span>
      </button>
      <p class="project-detail">${p.detail}</p>
    `;
    root.appendChild(card);
  });

  // expand/collapse detail
  root.querySelectorAll('.project-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      const open = card.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open);
      btn.innerHTML = open
        ? 'Ocultar el planteamiento <span>−</span>'
        : 'Ver el planteamiento <span>+</span>';
    });
  });
}

/* ---------- 2B. Render trayectoria en Igualdad (arco narrativo de 3 pasos) ---------- */
function renderIgualdadJourney() {
  const root = document.getElementById('igualdadJourney');
  root.innerHTML = '';

  IGUALDAD_JOURNEY.forEach((step, i) => {
    const card = document.createElement('article');
    card.className = 'igualdad-step';
    card.style.setProperty('--delay', `${i * 90}ms`);
    card.innerHTML = `
      <div class="igualdad-step-num">${step.step}</div>
      <p class="igualdad-side">${step.side}</p>
      <h3 class="igualdad-role">${step.role}</h3>
      <p class="igualdad-company">${step.company}</p>
      <p class="igualdad-dates">${step.dates}</p>
      <p class="igualdad-detail">${step.detail}</p>
    `;
    root.appendChild(card);
  });
}

/* ---------- 3. Nube de especialización (basada en frecuencia real) ---------- */
function renderTagCloud() {
  const counts = {};
  SKILL_TAGS_BY_ROLE.forEach(roleTags => {
    roleTags.forEach(tag => {
      counts[tag] = (counts[tag] || 0) + 1;
    });
  });

  const max = Math.max(...Object.values(counts));
  const root = document.getElementById('tagCloud');
  root.innerHTML = '';

  Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([tag, count]) => {
      const scale = 0.85 + (count / max) * 0.9; // 0.85 → 1.75
      const span = document.createElement('span');
      span.className = 'tag-item';
      span.style.setProperty('--scale', scale.toFixed(2));
      span.innerHTML = `${tag}<em>${count} rol${count > 1 ? 'es' : ''}</em>`;
      root.appendChild(span);
    });
}

/* ---------- 4. Filtros (delegación de eventos) ---------- */
function wireFilters(containerId, onChange) {
  const container = document.getElementById(containerId);
  container.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    container.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
    chip.classList.add('is-active');
    onChange(chip.dataset.filter);
  });
}

/* ---------- 5. Contadores animados ---------- */
function animateCounters() {
  const counters = document.querySelectorAll('.counter-num');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix || '';
      if (prefersReducedMotion) {
        el.textContent = target + suffix;
        io.unobserve(el);
        return;
      }
      let start = 0;
      const duration = 900;
      const startTime = performance.now();
      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.6 });

  counters.forEach(c => io.observe(c));
}

/* ---------- 6. Sellos: animación al entrar en viewport ---------- */
function observeStamps() {
  const stamps = document.querySelectorAll('[data-stamp]:not(.is-observed)');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-stamped');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  stamps.forEach(s => {
    s.classList.add('is-observed');
    io.observe(s);
  });
}

/* ---------- 7. Nav: menú móvil + tab activo al hacer scroll ---------- */
function wireNav() {
  const toggle = document.getElementById('tabToggle');
  const tabbar = document.getElementById('tabbar');
  toggle.addEventListener('click', () => tabbar.classList.toggle('is-open'));

  document.querySelectorAll('.tab').forEach(link => {
    link.addEventListener('click', () => tabbar.classList.remove('is-open'));
  });

  const sections = document.querySelectorAll('main > section[id]');
  const tabs = document.querySelectorAll('.tab[data-tab]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      tabs.forEach(t => t.classList.toggle('is-current', t.getAttribute('href') === `#${id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(s => io.observe(s));
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  renderTimeline();
  renderIgualdadJourney();
  renderProjects();
  renderTagCloud();
  wireFilters('timelineFilters', renderTimeline);
  wireFilters('projectFilters', renderProjects);
  animateCounters();
  observeStamps();
  wireNav();
});
