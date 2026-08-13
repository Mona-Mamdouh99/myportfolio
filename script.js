// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close the menu after clicking a link (mobile UX)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// Typing animation for the hero "Web Developer" text
const typedTextEl = document.getElementById('typedText');
if (typedTextEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const phrase = 'Web Developer';
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    if (!isDeleting) {
      charIndex++;
      typedTextEl.textContent = phrase.slice(0, charIndex);
      if (charIndex === phrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1600); // pause before deleting
        return;
      }
      setTimeout(typeLoop, 100);
    } else {
      charIndex--;
      typedTextEl.textContent = phrase.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        setTimeout(typeLoop, 500); // pause before retyping
        return;
      }
      setTimeout(typeLoop, 50);
    }
  }
  typeLoop();
} else if (typedTextEl) {
  typedTextEl.textContent = 'Web Developer';
}

// Reveal Work Experience items one by one on scroll
const timelineItems = document.querySelectorAll('.timeline-item');
if (timelineItems.length) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: '0px 0px -60px 0px' }
  );

  timelineItems.forEach((item, index) => {
    item.style.transitionDelay = `${index * 150}ms`;
    revealObserver.observe(item);
  });
}
