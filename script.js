// --- Mobile Navigation Menu ---
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

mobileMenuToggle.addEventListener('click', () => {
  mobileMenuToggle.classList.toggle('active');
  mobileNav.classList.toggle('active');
});

mobileNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenuToggle.classList.remove('active');
    mobileNav.classList.remove('active');
  });
});

// --- Header Scroll State Toggler ---
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// --- Typing Animation (hero role line) ---
const typingText = document.querySelector('.typing-text');
const roles = ['Python & Django Developer', 'Data Analyst', 'Full-Stack Web Developer', 'IoT Builder', 'Web Researcher'];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (typingText && !reduceMotion) {
  let roleIndex = 0;
  let charIndex = roles[0].length; // first role is already in the HTML
  let deleting = true;

  const tick = () => {
    const word = roles[roleIndex];
    charIndex += deleting ? -1 : 1;
    typingText.textContent = word.substring(0, charIndex);

    let delay = deleting ? 45 : 90;
    if (!deleting && charIndex === word.length) {
      deleting = true;
      delay = 2200; // hold the full word
    } else if (deleting && charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 400;
    }
    setTimeout(tick, delay);
  };

  setTimeout(tick, 2500); // show the first role in full before changing
}

// --- Contact Form Handler (Formspree + WhatsApp / email fallbacks) ---
const contactForm = document.getElementById('contact-form');
const CONTACT_EMAIL = 'ihriyasat@gmail.com';
const WHATSAPP_NUMBER = '8801791928002';

function readContactForm(form) {
  return {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    subject: form._subject.value.trim(),
    message: form.message.value.trim()
  };
}

function composeText(d) {
  return `Hi Ibrahim, I'm ${d.name || '(name)'}` +
    (d.email ? ` (${d.email})` : '') + '.\n\n' +
    (d.subject ? `Subject: ${d.subject}\n\n` : '') + d.message;
}

if (contactForm) {
  const submitBtn = contactForm.querySelector('.btn-submit-form');
  const submitBtnHTML = submitBtn.innerHTML;
  const successMsg = document.getElementById('form-success');
  const errorMsg = document.getElementById('form-error');
  const mailtoFallback = document.getElementById('form-mailto-fallback');
  const waBtn = document.getElementById('send-whatsapp');

  // Send the typed message straight into a WhatsApp chat (no server needed)
  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const d = readContactForm(contactForm);
      if (!d.message) { contactForm.message.focus(); contactForm.message.reportValidity(); return; }
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(composeText(d))}`, '_blank', 'noopener');
    });
  }

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    successMsg.style.display = 'none';
    errorMsg.style.display = 'none';

    const d = readContactForm(contactForm);
    mailtoFallback.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(d.subject || 'Hello from iriyasat.dev')}&body=${encodeURIComponent(composeText(d))}`;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>Sending...</span> <i class="fa-solid fa-spinner fa-spin"></i>';

    try {
      const res = await fetch(contactForm.action, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(contactForm)
      });
      if (res.ok) {
        successMsg.style.display = 'block';
        contactForm.reset();
      } else {
        errorMsg.style.display = 'block';
      }
    } catch (err) {
      errorMsg.style.display = 'block';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = submitBtnHTML;
    }
  });
}
