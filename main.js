// main.js
document.addEventListener('DOMContentLoaded', () => {
  // Typing animation
  const words = ["Web Developer", "Web Designer", "Data Analyst"];
  let wI = 0, cI = 0, current = '', typingSpeed = 90, erasingSpeed = 50, delay = 1600;
  const el = document.querySelector('.typing-animation');
  function type(){
    if(cI < words[wI].length){
      current += words[wI].charAt(cI++);
      el.textContent = current;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, delay);
    }
  }
  function erase(){
    if(cI > 0){
      current = current.slice(0,-1);
      el.textContent = current;
      cI--;
      setTimeout(erase, erasingSpeed);
    } else {
      wI = (wI + 1) % words.length;
      setTimeout(type, 200);
    }
  }
  if(el) type();

  // Progress fills (CSS already sets inline widths; if we wanted animation, we could animate)
  document.querySelectorAll('.fill').forEach(el => {
    // small fade-in animation
    el.style.opacity = 0;
    setTimeout(()=> el.style.transition = 'opacity .6s ease, width .6s ease', 20);
    setTimeout(()=> el.style.opacity = 1, 100);
  });

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  toggle && toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile nav on select
        if(nav.classList.contains('open')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }
      }
    });
  });

  // Contact form submission (relative path)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if(form){
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = 'Sending...';
      const data = {
        name: form.name.value.trim(),
        email: form.email.value.trim(),
        subject: form.subject.value.trim(),
        message: form.message.value.trim()
      };
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify(data)
        });
        const json = await res.json();
        if(res.ok){
          status.textContent = json.message || 'Message sent — thank you!';
          form.reset();
        } else {
          status.textContent = json.error || 'Failed to send message.';
        }
      } catch (err){
        console.error(err);
        status.textContent = 'Network error. Please try again later.';
      }
    });
  }

  // Update footer year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();
});
