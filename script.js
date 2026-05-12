const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}


document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});


const darkToggle = document.getElementById('darkToggle');


if (localStorage.getItem('darkMode') === 'true') {
  document.body.classList.add('dark');
  if (darkToggle) darkToggle.textContent = 'Light mode';
}

if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    darkToggle.textContent = isDark ? ' Light mode' : ' Dark mode';
    localStorage.setItem('darkMode', isDark);
  });
}


const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); 

    let valid = true;

    
    const nameInput = document.getElementById('name');
    const nameError = document.getElementById('nameError');

    if (nameInput.value.trim() === '') {
      nameInput.classList.add('invalid');
      nameError.classList.add('visible');
      valid = false;
    } else {
      nameInput.classList.remove('invalid');
      nameError.classList.remove('visible');
    }

    
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailInput.value.trim())) {
      emailInput.classList.add('invalid');
      emailError.classList.add('visible');
      valid = false;
    } else {
      emailInput.classList.remove('invalid');
      emailError.classList.remove('visible');
    }

    
    const messageInput = document.getElementById('message');
    const messageError = document.getElementById('messageError');

    if (messageInput.value.trim() === '') {
      messageInput.classList.add('invalid');
      messageError.classList.add('visible');
      valid = false;
    } else {
      messageInput.classList.remove('invalid');
      messageError.classList.remove('visible');
    }

    
    if (valid) {
      const successMsg = document.getElementById('successMsg');
      successMsg.classList.add('visible');
      contactForm.reset();

      
      setTimeout(() => {
        successMsg.classList.remove('visible');
      }, 5000);
    }
  });

  
  ['name', 'email', 'message'].forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.addEventListener('input', () => {
        input.classList.remove('invalid');
        document.getElementById(id + 'Error').classList.remove('visible');
      });
    }
  });
}


const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .skill-item, .info-card, .contact-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
