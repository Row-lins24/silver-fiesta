/* ================================================
   EMAILJS SETUP  (free — emailjs.com)
   ─────────────────────────────────────────────
   1. Sign up at https://www.emailjs.com
   2. Add an Email Service (Gmail works great)
   3. Create an Email Template with variables:
        {{from_name}}, {{from_email}}, {{message}}
   4. Copy your Public Key, Service ID & Template ID
      into the three constants below.
   ================================================ */
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';    // Account → API Keys
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';    // Email Services → Service ID
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';   // Email Templates → Template ID

const emailjsReady = EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY';
if (emailjsReady) emailjs.init(EMAILJS_PUBLIC_KEY);

/* ================================================
   NAVIGATION
   ================================================ */
const navbar    = document.getElementById('navbar');
const navMenu   = document.getElementById('navmenu');
const hamburger = document.getElementById('hamburger');
const closeNav  = document.getElementById('closeNav');

// Scroll → add background to nav
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

function openMenu() {
  navMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  navMenu.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMenu);
closeNav.addEventListener('click',  closeMenu);

// Close on any nav link click
navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

// Close when clicking outside the drawer
document.addEventListener('click', e => {
  if (navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !hamburger.contains(e.target)) closeMenu();
});

/* ================================================
   ABOUT TABS
   ================================================ */
const tabBtns   = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    tabBtns.forEach(b   => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));

    btn.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

/* ================================================
   CONTACT FORM
   ================================================ */
const contactForm = document.getElementById('contactForm');
const submitBtn   = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');
const formError   = document.getElementById('formError');

contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  formSuccess.hidden = true;
  formError.hidden   = true;

  // If EmailJS not yet configured, fall back to mailto
  if (!emailjsReady) {
    const name    = contactForm.from_name.value;
    const email   = contactForm.from_email.value;
    const message = contactForm.message.value;
    const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    window.location.href = `mailto:jerryrowlins24@gmail.com?subject=${subject}&body=${body}`;
    return;
  }

  // EmailJS send
  submitBtn.disabled     = true;
  submitBtn.textContent  = 'Sending…';

  try {
    await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm);
    formSuccess.hidden = false;
    contactForm.reset();
  } catch (err) {
    console.error('EmailJS error:', err);
    formError.hidden = false;
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
  }
});
