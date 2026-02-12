// ===== Smooth scroll for navigation =====
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href'))
      .scrollIntoView({ behavior: 'smooth' });
  });
});

// ===== Contact form validation =====
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = this.querySelector('input[type="text"]').value.trim();
  const phone = this.querySelector('input[type="number"]').value.trim();
  const email = this.querySelector('input[type="email"]').value.trim();
  const message = this.querySelector('textarea').value.trim();

  if (name === "" || phone === "" || email === "" || message === "") {
    alert("Please fill in all fields.");
    return;
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  alert("Thank you for your message, " + name + "! I'll get back to you soon.");
  this.reset();
});

// ===== Skills scroll animation =====
document.addEventListener('DOMContentLoaded', () => {
  const skills = document.querySelectorAll('.skill-progress');
  const skillsSection = document.getElementById('skills');

  function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return rect.top <= window.innerHeight && rect.bottom >= 0;
  }

  function fillSkills() {
    if (isInViewport(skillsSection)) {
      skills.forEach(skill => {
        const width = skill.getAttribute('data-percent'); // use data attribute
        skill.style.width = width + '%';
      });
      window.removeEventListener('scroll', fillSkills); // animate only once
    }
  }

  // Set initial width to 0 for animation
  skills.forEach(skill => skill.style.width = '0%');

  // Trigger on scroll
  window.addEventListener('scroll', fillSkills);

  // Trigger in case section already visible
  fillSkills();
});

// ===== Skills dynamic hover effect per skill =====
document.querySelectorAll('.skill').forEach(skill => {
  const bar = skill.querySelector('.skill-progress');
  const maxPercent = bar.getAttribute('data-percent');

  // mousemove adjusts bar width based on mouse position
  skill.addEventListener('mousemove', e => {
    const rect = skill.getBoundingClientRect();
    const mouseX = e.clientX - rect.left; // mouse X relative to the skill
    let newWidth = (mouseX / rect.width) * maxPercent;
    if (newWidth > maxPercent) newWidth = maxPercent;
    bar.style.width = newWidth + '%';
  });

  // reset bar to original width on mouse leave
  skill.addEventListener('mouseleave', () => {
    bar.style.width = maxPercent + '%';
  });
});
