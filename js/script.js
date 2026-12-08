document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const navigation = navLinks?.closest('nav');
  const services = navLinks?.querySelector('.services-dropdown');
  const summary = services?.querySelector('summary');
  
  if (mobileMenuBtn && navigation) {
    const closeServices = () => {
      if (services) services.open = false;
    };
    const closeMenu = () => {
      navLinks.classList.remove('active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      closeServices();
    };

    mobileMenuBtn.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        closeMenu();
      } else {
        navLinks.classList.add('active');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      }
    });
    
    navLinks.addEventListener('click', event => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('click', event => {
      if (!navigation.contains(event.target)) closeMenu();
      else if (services && !services.contains(event.target)) closeServices();
    });

    services?.addEventListener('focusout', event => {
      if (event.relatedTarget && !services.contains(event.relatedTarget)) closeServices();
    });

    navigation.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (services?.open) {
        closeServices();
        summary.focus();
      } else if (navLinks.classList.contains('active')) {
        closeMenu();
        mobileMenuBtn.focus();
      } else {
        return;
      }
      event.preventDefault();
    });

    navigation.addEventListener('focusout', event => {
      if (event.relatedTarget && !navigation.contains(event.relatedTarget)) closeMenu();
    });

    window.matchMedia('(max-width: 900px)').addEventListener('change', closeMenu);
  }
  
  // Smooth scroll to section on CTA click
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.getElementById(this.getAttribute('href').slice(1));
      if (target) {
        e.preventDefault();
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });
  
  // Header scroll effect (add background on scroll)
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }
});

