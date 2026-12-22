const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('#nav');

const navigationLabels = {
  'clients.html': 'Physio-led Pilates',
  'professional-development.html': 'CPD Courses',
  'corporates.html': 'Corporate Workshops'
};

Object.entries(navigationLabels).forEach(([page, label]) => {
  const link = nav.querySelector(`a[href="${page}"]`);
  if (link) link.textContent = label;
});

document.querySelectorAll('.phone-pill').forEach(phoneLink => {
  phoneLink.href = 'tel:07708846424';
  phoneLink.innerHTML = '<span>☎</span>07708 846 424';
});

document.querySelectorAll('a[href^="mailto:hello@thephysiofocus.co.uk"]').forEach(emailLink => {
  emailLink.href = emailLink.href.replace('hello@thephysiofocus.co.uk', 'hello.thephysiofocus@gmail.com');
  emailLink.innerHTML = emailLink.innerHTML.replaceAll('hello@thephysiofocus.co.uk', 'hello.thephysiofocus@gmail.com');
});

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const firstName = formData.get('firstName').trim();
    const lastName = formData.get('lastName').trim();
    const email = formData.get('email').trim();
    const phone = (formData.get('phone') || '').trim() || 'Not provided';
    const enquiryType = formData.get('enquiryType') || 'Website enquiry';
    const message = formData.get('message').trim();
    const subject = `Website enquiry: ${enquiryType} — ${firstName} ${lastName}`;
    const body = [
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Enquiry type: ${enquiryType}`,
      '',
      'Message:',
      message
    ].join('\n');

    const mailtoUrl = `mailto:hello.thephysiofocus@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.querySelector('#form-status').textContent = 'Your email app is opening with your enquiry ready to send.';
    window.location.href = mailtoUrl;
  });
}

function setupMobileCarousel(selector, label) {
  const row = document.querySelector(selector);
  if (!row || row.children.length < 2) return;
  const cards = Array.from(row.children);
  const slideWidth = () => cards[1].offsetLeft - cards[0].offsetLeft || row.clientWidth;
  const dots = document.createElement('div');
  dots.className = 'fit-dots';
  dots.setAttribute('role', 'group');
  dots.setAttribute('aria-label', label);
  const buttons = cards.map((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', (index + 1) + ' of ' + cards.length + ': ' + (card.querySelector('h3, footer b')?.textContent || label));
    button.addEventListener('click', () => {
      row.scrollTo({
        left: index * slideWidth(),
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    });
    dots.append(button);
    return button;
  });
  row.after(dots);
  function updateDots() {
    const active = Math.round(row.scrollLeft / slideWidth());
    buttons.forEach((button, index) => button.setAttribute('aria-current', String(index === active)));
  }
  row.addEventListener('scroll', updateDots, {passive:true});
  new ResizeObserver(updateDots).observe(row);
  updateDots();
}

setupMobileCarousel('#individual-support .fit-grid', 'Individual support slides');
setupMobileCarousel('.testimonials .quote-grid', 'Client feedback');
