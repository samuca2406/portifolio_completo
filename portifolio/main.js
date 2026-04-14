document.addEventListener('DOMContentLoaded', function () {
 
  // ── 1. Envio do Formulário via AJAX (Fetch API) ──
  const contactForm = document.getElementById('contactForm');
 
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault(); // Impede o recarregamento da página
 
      const formData = new FormData(this);
 
      fetch('cadastro.php', {
        method: 'POST',
        body: formData
      })
      .then(response => response.text())
      .then(data => {
        // Exibe a mensagem de sucesso ou erro que vem do seu PHP
        alert(data); 
        if (data.includes("sucesso")) {
          contactForm.reset(); // Limpa o formulário apenas se deu certo
        }
      })
      .catch(error => {
        console.error('Erro:', error);
        alert('Ocorreu um erro técnico ao enviar a mensagem.');
      });
    });
  }
 
  // ── 2. Hamburger menu ──
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
 
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
 
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
  }
 
  // ── 3. Scroll suave para âncoras ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
      }
    });
  });
 
  // ── 4. Reveal on scroll (Intersection Observer) ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); 
      }
    });
  }, { threshold: 0.1 });
 
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
 
  // ── 5. Navbar compacta ao rolar ──
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (nav) {
      if (window.scrollY > 40) {
        nav.style.padding = '0.8rem 3rem';
      } else {
        nav.style.padding = '1.2rem 3rem';
      }
    }
  });
 
});