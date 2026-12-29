// Portfolio Data
const portfolioProjects = [
  {
    id: 1,
    category: 'living',
    title: 'The Alabaster Lounge',
    location: 'Jubilee Hills, Hyderabad',
    description: 'Double-height living room featuring bespoke boucle seating, fluted walnut wall paneling, and layered warm cove lighting.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 2,
    category: 'kitchen',
    title: 'Monolith Marble Kitchen',
    location: 'Manikonda, Hyderabad',
    description: 'Seamless island kitchen pairing matte charcoal cabinetry with book-matched quartz countertops and brushed brass fixtures.',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 3,
    category: 'bedroom',
    title: 'Serene Teak Master Suite',
    location: 'Gachibowli, Hyderabad',
    description: 'Calm primary bedroom with floor-to-ceiling tinted glass wardrobes, upholstered headboard wall, and concealed ambient strips.',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 4,
    category: 'commercial',
    title: 'Executive Atelier Office',
    location: 'Financial District, Hyderabad',
    description: 'Refined workspace blending acoustic slat ceilings, minimalist oak desks, and a gallery-inspired reception lounge.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 5,
    category: 'living',
    title: 'Warm Minimalist Residence',
    location: 'Puppalguda, Hyderabad',
    description: 'Open-plan living and dining flow crafted around natural travertine textures, custom brass pendant lighting, and airy linen drapes.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 6,
    category: 'kitchen',
    title: 'Champagne Fluted Kitchen',
    location: 'Kokapet, Hyderabad',
    description: 'Ergonomic L-shaped modular kitchen with soft-close pantry units, fluted glass display cabinets, and under-cabinet task LEDs.',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80'
  }
];

// Testimonials Data
const testimonials = [
  {
    quote: 'BSK Creative Interiors transformed our 3BHK in Manikonda into a calm, hotel-grade home. Their attention to lighting and wardrobe finish is unmatched.',
    author: 'Priya & Karthik Reddy',
    role: 'Residential Villa Owners, Puppalguda'
  },
  {
    quote: 'From the first 3D walkthrough to final handover, every timeline and material promise was honored. Our studio now leaves a lasting impression on every client.',
    author: 'Sandeep Varma',
    role: 'Founder, Financial District'
  },
  {
    quote: 'What stood out most was how thoughtfully they maximized storage without ever making the rooms feel crowded. Truly detail-oriented execution.',
    author: 'Ananya Rao',
    role: 'Homeowner, Jubilee Hills'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // Mobile menu toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Expandable service cards
  document.querySelectorAll('.service-card').forEach(card => {
    const toggleCard = () => {
      const isActive = card.classList.toggle('active');
      const label = card.querySelector('.service-toggle');
      if (label) label.textContent = isActive ? 'Hide Scope −' : 'View Scope +';
    };
    card.addEventListener('click', toggleCard);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCard();
      }
    });
  });

  // Portfolio rendering & filtering
  const portfolioGrid = document.getElementById('portfolioGrid');
  const renderPortfolio = (filter = 'all') => {
    const items = filter === 'all'
      ? portfolioProjects
      : portfolioProjects.filter(p => p.category === filter);

    portfolioGrid.innerHTML = items.map(project => `
      <div class="portfolio-item" data-id="${project.id}">
        <img src="${project.image}" alt="${project.title}" loading="lazy" />
        <div class="portfolio-overlay">
          <span class="portfolio-cat">${project.category}</span>
          <h3>${project.title}</h3>
        </div>
      </div>
    `).join('');

    portfolioGrid.querySelectorAll('.portfolio-item').forEach(el => {
      el.addEventListener('click', () => openLightbox(Number(el.dataset.id)));
    });
  };
  renderPortfolio();

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderPortfolio(btn.dataset.filter);
    });
  });

  // Lightbox Modal
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxLocation = document.getElementById('lightboxLocation');

  const openLightbox = (id) => {
    const project = portfolioProjects.find(p => p.id === id);
    if (!project) return;
    lightboxImg.src = project.image;
    lightboxImg.alt = project.title;
    lightboxCategory.textContent = project.category;
    lightboxTitle.textContent = project.title;
    lightboxDesc.textContent = project.description;
    lightboxLocation.textContent = project.location;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightboxBackdrop').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
  });

  // Testimonials Carousel
  let activeSlide = 0;
  const testimonialCard = document.getElementById('testimonialCard');
  const dotsContainer = document.getElementById('carouselDots');

  const renderTestimonial = (index) => {
    const t = testimonials[index];
    testimonialCard.innerHTML = `
      <p class="testimonial-quote">“${t.quote}”</p>
      <div class="testimonial-author">${t.author}</div>
      <span class="testimonial-role">${t.role}</span>
    `;
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  };

  dotsContainer.innerHTML = testimonials.map((_, i) =>
    `<button class="dot ${i === 0 ? 'active' : ''}" aria-label="Show testimonial ${i + 1}"></button>`
  ).join('');

  dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
    dot.addEventListener('click', () => {
      activeSlide = i;
      renderTestimonial(activeSlide);
    });
  });

  document.getElementById('prevTestimonial').addEventListener('click', () => {
    activeSlide = (activeSlide - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(activeSlide);
  });

  document.getElementById('nextTestimonial').addEventListener('click', () => {
    activeSlide = (activeSlide + 1) % testimonials.length;
    renderTestimonial(activeSlide);
  });

  renderTestimonial(activeSlide);

  // Toast helper
  const toast = document.getElementById('toast');
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
  };

  // Copy Studio Address
  document.getElementById('copyAddressBtn').addEventListener('click', () => {
    const address = 'YASHICA ARCADE, Plot No 76, 1st Floor, Secretariat Colony, Sri Ram Nagar Colony, Puppalguda, Manikonda, Hyderabad, Telangana 500089';
    navigator.clipboard.writeText(address)
      .then(() => showToast('Studio address copied to clipboard'))
      .catch(() => showToast('Could not copy address'));
  });

  // Consultation Form Validation
  const form = document.getElementById('consultationForm');
  const formStatus = document.getElementById('formStatus');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();

    if (!name || !email || !phone || !email.includes('@')) {
      formStatus.textContent = 'Please enter your name, a valid email, and phone number.';
      formStatus.className = 'form-status error';
      return;
    }

    formStatus.textContent = `Thank you, ${name}. Your consultation request has been received. Our studio will contact you shortly.`;
    formStatus.className = 'form-status success';
    showToast('Consultation request submitted');
    form.reset();
  });

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
});