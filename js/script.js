document.addEventListener('DOMContentLoaded', () => {
  // Smooth scrolling for in-page anchors (skip bare "#" placeholder links)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length < 2) return;
      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;
      e.preventDefault();
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    });
  });

  // Project filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filter = button.getAttribute('data-filter');
      projectCards.forEach(card => {
        const visible = filter === 'all' || card.getAttribute('data-category') === filter;
        card.style.display = visible ? '' : 'none';
      });
    });
  });

  // Contact form: front-end only, there is no backend to send the message to
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const status = document.getElementById('contact-status');
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      const name = document.getElementById('name').value.trim();
      if (status) {
        status.textContent = `Xabaringiz uchun rahmat, ${name}! Tez orada siz bilan bog'lanamiz.`;
        status.hidden = false;
      }
      contactForm.reset();
    });
  }

  // Mobile menu toggle (CSS shows .nav-links.active below 768px)
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  if (!mobileMenuBtn || !navLinks) return;

  const setMenu = open => {
    navLinks.classList.toggle('active', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  };

  mobileMenuBtn.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('active'));
  });

  // Close the mobile menu when clicking outside it
  document.addEventListener('click', e => {
    if (!navLinks.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      setMenu(false);
    }
  });
});
