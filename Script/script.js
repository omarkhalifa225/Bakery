 // 1. تغيير خلفية الـ Navbar عند السكرول
const navbar = document.querySelector('.navbar');

window.onscroll = () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
};

// Hamburger Menu
const menuBtn = document.getElementById('menu-btn');
const navList = document.getElementById('navbar-nav');

menuBtn.onclick = () => {
  
  const icon = menuBtn.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
  

  navList.classList.toggle('active');
};


document.querySelectorAll('.nav-item').forEach(link => {
  link.onclick = () => {
    navList.classList.remove('active');
    menuBtn.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
  };
});
 
 // ── Intersection Observer for scroll reveal ──
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.style.getPropertyValue('--delay') || '0s';
          el.style.animationDelay = delay;
          el.classList.add('is-visible');
          observer.unobserve(el); // fire once
        }
      });
    }, observerOptions);

    // Observe all reveal elements
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    