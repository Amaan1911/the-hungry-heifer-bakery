// Mobile nav, interactive menu tabs, scroll reveal, and custom cake inquiry helper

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

// Menu Category Tabs
const menuTabs = document.querySelectorAll('.menu-tab');
const menuPanels = document.querySelectorAll('.menu-panel');

menuTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.getAttribute('data-tab');

    menuTabs.forEach((btn) => {
      btn.classList.remove('is-active');
      btn.setAttribute('aria-selected', 'false');
    });
    menuPanels.forEach((panel) => panel.classList.remove('is-active'));

    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    const activePanel = document.getElementById(`tab-${target}`);
    if (activePanel) activePanel.classList.add('is-active');
  });
});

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

// Cake & Bakery Inquiry Form
const orderForm = document.getElementById('orderForm');
const formStatus = document.getElementById('formStatus');

if (orderForm && formStatus) {
  orderForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('customerName')?.value?.trim() || '';
    const occasion = document.getElementById('occasionType')?.value || 'Custom Cake';
    const notes = document.getElementById('orderNotes')?.value?.trim() || '';

    const subject = encodeURIComponent(`${occasion} Inquiry - ${name}`);
    const body = encodeURIComponent(
      `Hello The Hungry Heifer Bakery,\n\nName: ${name}\nOccasion / Request Type: ${occasion}\n\nDetails:\n${notes}\n`
    );

    formStatus.textContent = 'Opening email draft to thehungryheiferbakery@gmail.com...';
    window.location.href = `mailto:thehungryheiferbakery@gmail.com?subject=${subject}&body=${body}`;
  });
}
