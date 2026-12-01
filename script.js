'use strict';

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function closeMenu() {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
}

const themeToggle = document.getElementById('themeToggle');
function applyTheme(dayMode) {
  document.documentElement.classList.toggle('day', dayMode);
  themeToggle.textContent = dayMode ? '☾' : '☀';
  themeToggle.setAttribute('aria-pressed', String(dayMode));
}
try {
  applyTheme(localStorage.getItem('hemal-portfolio-theme') === 'day');
} catch (error) {
  applyTheme(false);
}

themeToggle?.addEventListener('click', () => {
  const next = !document.documentElement.classList.contains('day');
  applyTheme(next);
  try {
    localStorage.setItem('hemal-portfolio-theme', next ? 'day' : 'dark');
  } catch (error) {
    // ignore storage failures
  }
});

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(imageSrc, caption) {
  lightboxImage.src = imageSrc;
  lightboxCaption.textContent = caption || '';
  lightbox.showModal();
}

function closeLightbox() {
  lightbox.close();
  lightboxImage.src = '';
  lightboxCaption.textContent = '';
}

document.querySelectorAll('.shot[data-full]').forEach((button) => {
  button.addEventListener('click', () => {
    openLightbox(button.dataset.full, button.dataset.caption);
  });
});

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  const rect = lightbox.getBoundingClientRect();
  const clickedOutside = (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  );
  if (clickedOutside) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox?.open) closeLightbox();
});

// Personal photograph slideshow, manual by default.
document.querySelectorAll('.journey-slider').forEach(slider=>{
 const slides=[...slider.querySelectorAll('.journey-slide')], thumbs=[...slider.querySelectorAll('[data-slide]')], count=slider.querySelector('.slide-count'), play=slider.querySelector('.slide-play');
 let current=0,timer=null;
 function show(i){current=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.hidden=n!==current);thumbs.forEach((b,n)=>b.setAttribute('aria-current',String(n===current)));count.textContent=`${current+1} / ${slides.length}`;}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='Play slideshow';play.setAttribute('aria-label','Start slideshow');}
 slider.querySelectorAll('[data-step]').forEach(b=>b.addEventListener('click',()=>{stop();show(current+Number(b.dataset.step));}));
 thumbs.forEach(b=>b.addEventListener('click',()=>{stop();show(Number(b.dataset.slide));}));
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}timer=setInterval(()=>show(current+1),5000);play.textContent='Pause slideshow';play.setAttribute('aria-label','Pause slideshow');});
 slider.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();stop();show(current+(e.key==='ArrowRight'?1:-1));}});
 slides.forEach(s=>s.querySelector('button').addEventListener('click',stop));document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});show(0);
});
