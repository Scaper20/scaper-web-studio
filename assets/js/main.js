// Replace this with your own Formspree (or similar) endpoint to receive contact form submissions.
// Sign up at https://formspree.io, create a form, and paste its endpoint URL here.
const FORM_ENDPOINT = "https://formspree.io/f/xljeekbq";

(function initIntroLoader(){
  const loader = document.getElementById('intro-loader');
  if(!loader) return;
  const minDelay = new Promise(resolve => setTimeout(resolve, 700));
  const pageLoad = new Promise(resolve => {
    if(document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  });
  Promise.all([minDelay, pageLoad]).then(() => {
    loader.classList.add('hide');
    setTimeout(() => loader.remove(), 700);
  });
})();

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  setupMobileMenu();
  setupFaq();
  setupScrollReveal();
  setupActiveNav();
  setupContactForm();
  setupPortfolio();
  renderTestimonials();
  setupHoverEffects(document);
});

function setupMobileMenu(){
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.mobile-menu');
  if(!toggle || !menu) return;
  const close = () => { toggle.classList.remove('open'); menu.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); document.body.style.overflow=''; };
  const open = () => { toggle.classList.add('open'); menu.classList.add('open'); toggle.setAttribute('aria-expanded','true'); document.body.style.overflow='hidden'; };
  toggle.addEventListener('click', () => { toggle.classList.contains('open') ? close() : open(); });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  window.addEventListener('keydown', e => { if(e.key === 'Escape') close(); });
}

function setupFaq(){
  document.querySelectorAll('.faq-q').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i=>i.classList.remove('open'));
      if(!wasOpen) item.classList.add('open');
    });
  });
}

function setupScrollReveal(){
  const targets = document.querySelectorAll('.reveal, .reveal-stagger, .timeline');
  if(!targets.length) return;
  if(!('IntersectionObserver' in window)){
    targets.forEach(t => t.classList.add('in-view'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  targets.forEach(t => observer.observe(t));
}

function setupActiveNav(){
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"], .mobile-menu a[href^="#"]');
  if(!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => observer.observe(s));
}

function setupContactForm(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  const status = form.querySelector('.form-status');
  const submitBtn = form.querySelector('.form-submit');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      const wrap = field.closest('.field');
      const isEmpty = !field.value.trim();
      const isBadEmail = field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value);
      if(isEmpty || isBadEmail){ wrap.classList.add('has-error'); valid = false; }
      else{ wrap.classList.remove('has-error'); }
    });
    if(!valid) return;

    submitBtn.dataset.loading = "true";
    const originalHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span class="loader" data-text="Sending"></span>';
    status.classList.remove('show','success','error');

    try{
      if(FORM_ENDPOINT.includes('yourFormID')){
        throw new Error('placeholder-endpoint');
      }
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      if(res.ok){
        status.textContent = "Message sent. We will get back to you soon.";
        status.classList.add('show','success');
        form.reset();
      } else {
        throw new Error('bad-response');
      }
    } catch(err){
      if(err.message === 'placeholder-endpoint'){
        status.textContent = "Form is not connected yet. Email us directly at scaperwebstudio@gmail.com.";
      } else {
        status.textContent = "Something went wrong. Please email us at scaperwebstudio@gmail.com.";
      }
      status.classList.add('show','error');
    } finally{
      submitBtn.dataset.loading = "false";
      submitBtn.innerHTML = originalHTML;
    }
  });
}

function renderTestimonials(){
  const grid = document.getElementById('testimonials-grid');
  if(!grid || typeof TESTIMONIALS === 'undefined') return;
  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="testimonial-card">
      <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
      <p class="quote">&ldquo;${t.quote}&rdquo;</p>
      <div class="testimonial-who">
        <div class="testimonial-avatar">${t.initials}</div>
        <div>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function setupPortfolio(){
  const grid = document.getElementById('portfolio-grid');
  if(!grid || typeof PROJECTS === 'undefined') return;
  const sections = (typeof SECTIONS !== 'undefined' && SECTIONS.length)
    ? SECTIONS
    : [{ id: '_all', label: 'All', title: '', intro: '' }];
  const inSection = (s) => s.id === '_all' ? PROJECTS : PROJECTS.filter(p => p.section === s.id);

  // Build the filter buttons from the sections.
  const filters = document.querySelector('.portfolio-filters');
  if(filters && sections[0].id !== '_all'){
    filters.innerHTML = `<button class="filter-btn active" data-filter="All">All</button>` +
      sections.filter(s => inSection(s).length).map(s => `<button class="filter-btn" data-filter="${s.id}">${s.label}</button>`).join('');
  }

  const card = (project) => {
    const concept = !!project.concept;
    const href = concept ? project.liveUrl : project.caseStudy;
    const linkAttrs = concept ? ' target="_blank" rel="noopener"' : '';
    const linkLabel = concept ? `${project.title} concept site (opens in a new tab)` : `${project.title} case study`;
    return `
      <article class="portfolio-card reveal${concept ? ' is-concept' : ''}" data-tilt>
        <a class="portfolio-card-link" href="${href}"${linkAttrs} aria-label="${linkLabel}"></a>
        <div class="portfolio-media">
          ${project.image
            ? `<img src="${project.image}" alt="${project.title}${concept ? ' concept homepage' : ''}" loading="lazy">`
            : `<div class="portfolio-placeholder"><div class="ph-icon"></div>Add a project image here</div>`
          }
          ${concept ? '<span class="concept-badge">Concept</span>' : ''}
          <div class="portfolio-overlay"><span>${concept ? 'Open the concept &#8599;' : 'View case study &rarr;'}</span></div>
        </div>
        <div class="portfolio-body">
          <div class="portfolio-tag">${concept ? 'Concept &middot; not a client project' : (project.category === 'Software' ? 'Our product' : 'Client project')}</div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          ${project.liveUrl ? `<a class="portfolio-live" href="${project.liveUrl}" target="_blank" rel="noopener">${concept ? 'View concept' : 'Live site'} <span aria-hidden="true">&#8599;</span></a>` : ''}
        </div>
      </article>
    `;
  };

  const block = (s, showHead) => {
    const items = inSection(s);
    if(!items.length) return '';
    const hasConcept = items.some(p => p.concept);
    return `
      <div class="portfolio-section" id="work-${s.id}">
        ${showHead && s.title ? `
          <div class="portfolio-section-head">
            <h2>${s.title}</h2>
            ${s.intro ? `<p>${s.intro}</p>` : ''}
          </div>` : ''}
        <div class="portfolio-grid">${items.map(card).join('')}</div>
        ${hasConcept ? '<p class="concept-note">Cards marked Concept are design ideas we made to show a business what its site could be. They are not client projects, and the photos are stock stand-ins.</p>' : ''}
      </div>
    `;
  };

  const render = (filter) => {
    const chosen = filter === 'All' ? sections : sections.filter(s => s.id === filter);
    const html = chosen.map(s => block(s, true)).join('');
    grid.innerHTML = html || `<div class="portfolio-empty">No projects in this section yet. Check back soon.</div>`;
    setupScrollReveal();
    setupHoverEffects(grid);
  };

  render('All');

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if(btn.classList.contains('active')) return;
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      grid.innerHTML = '<div class="portfolio-loading"><span class="loader" data-text="Loading projects"></span></div>';
      setTimeout(() => render(btn.dataset.filter), 350);
    });
  });
}


// HOVER EFFECTS
// Only on devices with a real mouse; skipped when the user prefers reduced motion.
const CAN_HOVER = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupHoverEffects(root){
  if(!CAN_HOVER || !root) return;

  // 1. Spotlight: a soft glow that follows the cursor across cards.
  root.querySelectorAll('.service-card, .value-card, .testimonial-card, .founder-card, .portfolio-card, .cs-fact, .faq-item, .contact-detail')
    .forEach(el => {
      if(el.dataset.spot) return;
      el.dataset.spot = '1';
      el.classList.add('spotlight');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

  // 2. 3D tilt on portfolio cards, plus the screenshot scrolls through the whole site.
  root.querySelectorAll('[data-tilt]').forEach(card => {
    if(card.dataset.tiltReady) return;
    card.dataset.tiltReady = '1';
    const img = card.querySelector('.portfolio-media img');
    const setScrollTime = () => {
      if(!img || !img.naturalWidth) return;
      // Taller screenshots scroll for longer so the speed feels the same on every card.
      const ratio = img.naturalHeight / img.naturalWidth;
      card.style.setProperty('--scroll-time', `${Math.min(9, Math.max(2.5, ratio * 1.6)).toFixed(2)}s`);
    };
    if(img){ img.complete ? setScrollTime() : img.addEventListener('load', setScrollTime, { once:true }); }
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  // 3. Magnetic buttons: they lean toward the cursor.
  root.querySelectorAll('.btn, .nav-cta, .filter-btn').forEach(btn => {
    if(btn.dataset.magnet) return;
    btn.dataset.magnet = '1';
    btn.classList.add('magnetic');
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      btn.style.setProperty('--tx', `${(x * 0.25).toFixed(1)}px`);
      btn.style.setProperty('--ty', `${(y * 0.35).toFixed(1)}px`);
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.setProperty('--tx', '0px');
      btn.style.setProperty('--ty', '0px');
    });
  });
}
