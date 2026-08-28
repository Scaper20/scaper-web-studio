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

  const render = (filter) => {
    const items = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
    if(!items.length){
      grid.innerHTML = `<div class="portfolio-empty">No projects in this category yet. Check back soon.</div>`;
      return;
    }
    grid.innerHTML = items.map(project => `
      <a class="portfolio-card reveal" href="${project.caseStudy}">
        <div class="portfolio-media">
          ${project.image
            ? `<img src="${project.image}" alt="${project.title}" loading="lazy">`
            : `<div class="portfolio-placeholder"><div class="ph-icon"></div>Add a project image here</div>`
          }
          <div class="portfolio-overlay"><span>View case study &rarr;</span></div>
        </div>
        <div class="portfolio-body">
          <div class="portfolio-tag">${project.category}</div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
      </a>
    `).join('');
    setupScrollReveal();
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
