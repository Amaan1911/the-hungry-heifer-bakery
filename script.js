// Mobile navigation, cake gallery filters, scroll reveal, and inquiry form

const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Filterable Cake Gallery (cakes.html)
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterButtons.length > 0 && galleryItems.length > 0) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter');

      filterButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      galleryItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');
        if (category === 'all' || itemCategory === category) {
          item.classList.remove('is-hidden');
        } else {
          item.classList.add('is-hidden');
        }
      });
    });
  });
}

// Scroll Reveal
const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px -10px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add('is-visible'));
}

// Cake & Bakery Inquiry Form (contact.html)
const orderForm = document.getElementById('orderForm');
const formStatus = document.getElementById('formStatus');

if (orderForm && formStatus) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('customerName')?.value?.trim() || '';
    const occasion = document.getElementById('occasionType')?.value || 'Custom Cake';
    const eventDate = document.getElementById('eventDate')?.value?.trim() || 'Flexible';
    const notes = document.getElementById('orderNotes')?.value?.trim() || '';

    const subject = encodeURIComponent(`${occasion} Inquiry (${eventDate}) - ${name}`);
    const body = encodeURIComponent(
      `Hello The Hungry Heifer Bakery,\n\nName: ${name}\nOccasion: ${occasion}\nEvent / Pickup Date: ${eventDate}\n\nDetails:\n${notes}\n`
    );

    formStatus.textContent = 'Opening email draft to thehungryheiferbakery@gmail.com...';
    window.location.href = `mailto:thehungryheiferbakery@gmail.com?subject=${subject}&body=${body}`;
  });
}
