// Casa Marigold — minimal brochure-site interactivity
document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const burger = document.querySelector('.burger');
  const navlinks = document.querySelector('.navlinks');
  if (burger && navlinks){
    burger.addEventListener('click', () => {
      navlinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', navlinks.classList.contains('open'));
    });
  }

  // Highlight current page in nav
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navlinks a').forEach(a=>{
    if(a.getAttribute('href') === here) a.classList.add('active');
  });

  // Contact form validation (About page)
  const form = document.getElementById('contact-form');
  if (form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const name = form.querySelector('#name');
      const email = form.querySelector('#email');
      const message = form.querySelector('#message');

      [name, email, message].forEach(f => f.closest('.field').classList.remove('error'));

      if (!name.value.trim()){
        name.closest('.field').classList.add('error'); valid = false;
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      if (!emailOk){
        email.closest('.field').classList.add('error'); valid = false;
      }
      if (!message.value.trim()){
        message.closest('.field').classList.add('error'); valid = false;
      }

      const note = document.getElementById('submit-note');
      if (valid){
        note.textContent = "Thanks — we'll get back to you within a day.";
        note.classList.add('show');
        form.reset();
      } else {
        note.textContent = "Please fill in the highlighted fields.";
        note.classList.add('show');
      }
    });
  }
});
