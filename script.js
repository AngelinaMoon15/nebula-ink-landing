document.addEventListener("DOMContentLoaded", () => {
  
  // Canvas звездное небо
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");
  let width, height, stars = [];

  function initStars() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    stars = [];
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.5,
        speed: Math.random() * 0.5 + 0.1,
        alpha: Math.random()
      });
    }
  }

  function drawStars() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach(star => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${star.alpha})`;
      ctx.fill();
      star.y -= star.speed;
      if (star.y < 0) { star.y = height; star.x = Math.random() * width; }
    });
    requestAnimationFrame(drawStars);
  }
  
  window.addEventListener("resize", initStars);
  initStars();
  drawStars();

  // Бургер-меню
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navItems = document.querySelectorAll('#nav-links a');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      navLinks.classList.remove('active');
      hamburger.classList.remove('active');
    });
  });

  // Калькулятор стоимости
  const radioInputs = document.querySelectorAll('.calc-options input[type="radio"]');
  const totalPriceElement = document.getElementById('total-price');

  function calculatePrice() {
    let total = 0;
    document.querySelectorAll('.calc-options input[type="radio"]:checked').forEach(input => {
      total += parseInt(input.value);
    });
    totalPriceElement.textContent = total.toLocaleString('ru-RU') + ' ₽';
  }
  radioInputs.forEach(input => input.addEventListener('change', calculatePrice));

  // Валидация форм
  function showError(input, message) {
    const existingError = input.parentNode.querySelector('.error-message');
    if (existingError) existingError.remove();
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    input.parentNode.insertBefore(errorDiv, input.nextSibling);
    input.style.borderColor = '#ff6b6b';
  }

  function clearError(input) {
    const error = input.parentNode.querySelector('.error-message');
    if (error) error.remove();
    input.style.borderColor = '';
  }

  function validateName(name) {
    return name.trim().length >= 2;
  }

  function validatePhone(phone) {
    const phoneRegex = /^[0-9+\-\s()]{10,20}$/;
    return phone.trim().length >= 5 && phoneRegex.test(phone.trim());
  }

  // Форма в калькуляторе
  const btnDiscussOpen = document.getElementById('btn-discuss-open');
  const discussForm = document.getElementById('discuss-form');
  const btnDiscussSubmit = document.getElementById('btn-discuss-submit');
  const discussSuccess = document.getElementById('discuss-success');
  const discussName = document.getElementById('discuss-name');
  const discussPhone = document.getElementById('discuss-phone');

  btnDiscussOpen.addEventListener('click', () => {
    btnDiscussOpen.style.display = 'none';
    discussForm.style.display = 'flex';
  });

  btnDiscussSubmit.addEventListener('click', () => {
    clearError(discussName);
    clearError(discussPhone);
    
    let isValid = true;
    
    if (!validateName(discussName.value)) {
      showError(discussName, 'Введите имя (минимум 2 символа)');
      isValid = false;
    }
    
    if (!validatePhone(discussPhone.value)) {
      showError(discussPhone, 'Введите корректный номер телефона');
      isValid = false;
    }
    
    if (isValid) {
      discussForm.style.display = 'none';
      discussSuccess.style.display = 'block';
      discussName.value = '';
      discussPhone.value = '';
    }
  });

  discussName.addEventListener('input', () => clearError(discussName));
  discussPhone.addEventListener('input', () => clearError(discussPhone));

  // Форма в контактах
  const contactInputsGroup = document.getElementById('contact-inputs-group');
  const btnContactSubmit = document.getElementById('btn-contact-submit');
  const contactSuccess = document.getElementById('contact-success');
  const contactName = document.getElementById('contact-name');
  const contactPhone = document.getElementById('contact-phone');

  btnContactSubmit.addEventListener('click', () => {
    clearError(contactName);
    clearError(contactPhone);
    
    let isValid = true;
    
    if (!validateName(contactName.value)) {
      showError(contactName, 'Введите имя (минимум 2 символа)');
      isValid = false;
    }
    
    if (!validatePhone(contactPhone.value)) {
      showError(contactPhone, 'Введите корректный номер телефона');
      isValid = false;
    }
    
    if (isValid) {
      contactInputsGroup.style.display = 'none';
      contactSuccess.style.display = 'block';
      contactName.value = '';
      contactPhone.value = '';
    }
  });

  contactName.addEventListener('input', () => clearError(contactName));
  contactPhone.addEventListener('input', () => clearError(contactPhone));

  // Фильтр портфолио
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      const filterValue = button.getAttribute('data-filter');
      portfolioItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Аккордеон FAQ
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      question.classList.toggle('active');
      const answer = question.nextElementSibling;
      answer.style.maxHeight = question.classList.contains('active') 
        ? answer.scrollHeight + "px" 
        : 0;
    });
  });

  // Анимация при скролле
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(element => observer.observe(element));
});