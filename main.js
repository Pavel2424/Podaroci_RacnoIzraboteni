  document.getElementById('year').textContent = new Date().getFullYear();

  // nav scroll state
  const nav = document.getElementById('siteNav');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 40){ nav.classList.add('scrolled'); }
    else{ nav.classList.remove('scrolled'); }
  });

  // mobile menu
  const burger = document.getElementById('burgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // hero stamp animation on load
  window.addEventListener('DOMContentLoaded', () => {
    const badge = document.getElementById('heroBadge');
    const burst = document.getElementById('inkBurst');
    requestAnimationFrame(() => {
      badge.classList.add('stamp-in');
      burst.classList.add('burst-in');
    });
  });

  // scroll reveal
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
  const twineEls = document.querySelectorAll('.twine-divider');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, {threshold:0.15, rootMargin:'0px 0px -60px 0px'});

  revealEls.forEach(el => io.observe(el));

  const twineIo = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        twineIo.unobserve(entry.target);
      }
    });
  }, {threshold:0.4});
  twineEls.forEach(el => twineIo.observe(el));