// Portfolio Case Study Data
const portfolioProjects = [
  {
    id: 1,
    category: 'living',
    title: 'The Alabaster Lounge',
    location: 'Jubilee Hills, Hyderabad',
    area: '2,800 sq. ft.',
    timeline: '14 Weeks',
    materials: ['Fluted Walnut', 'Warm Travertine', 'Brushed Brass'],
    quote: '“Every corner feels calm, intentional, and crafted specifically for our family.”',
    description: 'Double-height living room featuring bespoke boucle seating, fluted walnut wall paneling, and layered warm cove lighting.',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 2,
    category: 'kitchen',
    title: 'Monolith Marble Kitchen',
    location: 'Manikonda, Hyderabad',
    area: '340 sq. ft.',
    timeline: '6 Weeks',
    materials: ['Matte Charcoal PU', 'Veined Quartz', 'Häfele Soft-Close'],
    quote: '“Cooking feels effortless now, and the storage hides everything cleanly.”',
    description: 'Seamless island kitchen pairing matte charcoal cabinetry with book-matched quartz countertops and brushed brass fixtures.',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 3,
    category: 'bedroom',
    title: 'Serene Teak Master Suite',
    location: 'Gachibowli, Hyderabad',
    area: '460 sq. ft.',
    timeline: '8 Weeks',
    materials: ['Smoked Teak', 'Fluted Bronze Glass', 'Sensor LEDs'],
    quote: '“Walks in like a boutique hotel suite every single evening.”',
    description: 'Calm primary bedroom with floor-to-ceiling tinted glass wardrobes, upholstered headboard wall, and concealed ambient strips.',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 4,
    category: 'commercial',
    title: 'Executive Atelier Office',
    location: 'Financial District, Hyderabad',
    area: '2,200 sq. ft.',
    timeline: '10 Weeks',
    materials: ['Acoustic Oak Slats', 'Micro-Cement', 'Track Lighting'],
    quote: '“Clients immediately notice the precision and warmth when they step into our reception.”',
    description: 'Refined workspace blending acoustic slat ceilings, minimalist oak desks, and a gallery-inspired reception lounge.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 5,
    category: 'living',
    title: 'Warm Minimalist Residence',
    location: 'Puppalguda, Hyderabad',
    area: '1,950 sq. ft.',
    timeline: '11 Weeks',
    materials: ['Natural Oak', 'Linen Drapery', 'Brass Pendants'],
    quote: '“Zero clutter, bright natural light, and rock-solid execution right on schedule.”',
    description: 'Open-plan living and dining flow crafted around natural travertine textures, custom brass pendant lighting, and airy linen drapes.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80'
  },
  {
    id: 6,
    category: 'kitchen',
    title: 'Champagne Fluted Kitchen',
    location: 'Kokapet, Hyderabad',
    area: '290 sq. ft.',
    timeline: '5 Weeks',
    materials: ['Champagne Acrylic', 'Fluted Glass', 'Profile LEDs'],
    quote: '“Smart pantry pull-outs and under-cabinet lighting made a huge daily difference.”',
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

// Helper: Format Indian Rupees in Lakhs in Words
function formatLakhsWords(amountInRupees) {
  const lakhs = Math.floor(amountInRupees / 100000);
  const thousands = Math.round((amountInRupees % 100000) / 1000);
  const parts = [];
  if (lakhs > 0) parts.push(`${lakhs} Lakh`);
  if (thousands > 0) parts.push(`${thousands} Thousand`);
  return parts.join(' ') || '0';
}

document.addEventListener('DOMContentLoaded', () => {
  // Branded Preloader dismiss
  const preloader = document.getElementById('preloader');
  setTimeout(() => preloader.classList.add('hidden'), 1100);

  // Set current year in footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  const handleScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 50);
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

  // Before & After Comparison Slider
  const baWrapper = document.getElementById('baWrapper');
  const baBeforeWrap = document.getElementById('baBeforeWrap');
  const baBeforeImg = baBeforeWrap.querySelector('img');
  const baHandle = document.getElementById('baHandle');
  const baRange = document.getElementById('baRange');

  const syncBAWidth = () => {
    baBeforeImg.style.width = `${baWrapper.offsetWidth}px`;
  };
  const updateBA = (val) => {
    baBeforeWrap.style.width = `${val}%`;
    baHandle.style.left = `${val}%`;
  };
  window.addEventListener('resize', syncBAWidth);
  syncBAWidth();
  baRange.addEventListener('input', (e) => updateBA(e.target.value));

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

  // Case Study Lightbox Modal
  const lightbox = document.getElementById('lightbox');
  const openLightbox = (id) => {
    const project = portfolioProjects.find(p => p.id === id);
    if (!project) return;
    document.getElementById('lightboxImg').src = project.image;
    document.getElementById('lightboxImg').alt = project.title;
    document.getElementById('lightboxCategory').textContent = project.category;
    document.getElementById('lightboxTitle').textContent = project.title;
    document.getElementById('lightboxDesc').textContent = project.description;
    document.getElementById('lightboxSpecs').innerHTML = `
      <div><span>Area</span><strong>${project.area}</strong></div>
      <div><span>Timeline</span><strong>${project.timeline}</strong></div>
    `;
    document.getElementById('lightboxTags').innerHTML = project.materials
      .map(m => `<span class="lightbox-tag">${m}</span>`).join('');
    document.getElementById('lightboxQuote').textContent = project.quote;
    document.getElementById('lightboxLocation').textContent = project.location;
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

  // Interactive Interior Cost Estimator
  let estState = { type: '3BHK', sqft: 1850, tier: 'Premium', lowRate: 1600, highRate: 2200 };
  const estSqft = document.getElementById('estSqft');
  const estSqftVal = document.getElementById('estSqftVal');
  const estPriceRange = document.getElementById('estPriceRange');
  const estPriceWords = document.getElementById('estPriceWords');

  const updateEstimator = () => {
    const low = estState.sqft * estState.lowRate;
    const high = estState.sqft * estState.highRate;
    estSqftVal.textContent = estState.sqft.toLocaleString('en-IN');
    estPriceRange.textContent = `₹${(low / 100000).toFixed(1)}L – ₹${(high / 100000).toFixed(1)}L`;
    estPriceWords.textContent = `Approx. ${formatLakhsWords(low)} to ${formatLakhsWords(high)} Rupees`;
  };

  document.querySelectorAll('#estPropertyPills .est-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#estPropertyPills .est-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      estState.type = btn.dataset.type;
      estState.sqft = Number(btn.dataset.defaultSqft);
      estSqft.value = estState.sqft;
      updateEstimator();
    });
  });

  estSqft.addEventListener('input', () => {
    estState.sqft = Number(estSqft.value);
    updateEstimator();
  });

  document.querySelectorAll('#estTierPills .est-tier').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#estTierPills .est-tier').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      estState.tier = btn.dataset.tier;
      estState.lowRate = Number(btn.dataset.low);
      estState.highRate = Number(btn.dataset.high);
      updateEstimator();
    });
  });

  document.getElementById('estApplyBtn').addEventListener('click', () => {
    const detailsEl = document.getElementById('projectDetails');
    detailsEl.value = `Interested in ${estState.type} (${estState.sqft.toLocaleString('en-IN')} sq. ft.) — ${estState.tier} tier. Estimated range: ${estPriceRange.textContent}.`;
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    showToast('Estimate added to your consultation form');
  });

  updateEstimator();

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
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === index));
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

// Supabase Client Setup
  const SUPABASE_URL = 'https://zgkqexzaplzdyuilmhoj.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_M_0gphmqtXHzfMCvPQplrg_G9x74TC7';
  const supabaseClient = window.supabase
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

  // Consultation Form (Saves to Supabase + Netlify Forms backup)
  const form = document.getElementById('consultationForm');
  const formStatus = document.getElementById('formStatus');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const projectType = form.projectType.value;
    const details = form.details.value.trim();

    if (!name || !email || !phone || !email.includes('@')) {
      formStatus.textContent = 'Please enter your name, a valid email, and phone number.';
      formStatus.className = 'form-status error';
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';

    try {
      // 1. Save to Supabase 'leads' table
      if (supabaseClient) {
        const { error: dbError } = await supabaseClient.from('leads').insert({
          name,
          email,
          phone,
          project_type: projectType,
          details,
          status: 'New'
        });
        if (dbError) throw dbError;
      }

      // 2. Also send to Netlify Forms as backup (optional)
      const formData = new FormData(form);
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData).toString()
      }).catch(() => {});

      formStatus.textContent = `Thank you, ${name}. Your consultation request has been received. Our studio will contact you shortly.`;
      formStatus.className = 'form-status success';
      showToast('Consultation request submitted');
      form.reset();
    } catch (err) {
      formStatus.textContent = `Could not save your request: ${err.message}`;
      formStatus.className = 'form-status error';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Request Consultation';
    }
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

  // 6-Stage Interactive Design Process
  const processStages = [
    {
      badge: 'Stage 01 of 06',
      duration: 'Week 1',
      title: 'Discovery & Site Study',
      desc: 'We visit your site to take laser-accurate measurements, understand how your family or team uses every room, map lighting conditions, and align on aesthetics and budget.',
      deliverables: ['Laser Site Measurements', 'Lifestyle & Brief Doc', 'Initial Moodboard', 'Budget Alignment'],
      note: 'Foundation laid for a zero-surprise turnkey build.'
    },
    {
      badge: 'Stage 02 of 06',
      duration: 'Weeks 2 – 3',
      title: 'Space Planning & 3D Renders',
      desc: 'Our designers draft ergonomic 2D furniture layouts followed by photorealistic 3D views of every room so you can visualize textures, lighting, and proportions before work begins.',
      deliverables: ['2D Furniture Layouts', 'Photorealistic 3D Views', 'Electrical & Ceiling Plans', 'Design Revisions'],
      note: 'See your finished space clearly before fabrication starts.'
    },
    {
      badge: 'Stage 03 of 06',
      duration: 'Week 4',
      title: 'Material Curation & Sign-Off',
      desc: 'Walk through our tactile library of veneers, fluted glass, veined quartz, PVD brass profiles, and branded hardware to lock in every finish with a transparent itemized BOQ.',
      deliverables: ['Material Sample Board', 'Hardware Specification', 'Itemized BOQ Quote', 'Final Sign-Off'],
      note: 'Every shade, handle, and profile documented cleanly.'
    },
    {
      badge: 'Stage 04 of 06',
      duration: 'Weeks 5 – 8',
      title: 'Factory Production & Prep',
      desc: 'Custom modular kitchens, wardrobes, and millwork are precision-cut and edge-banded at factory scale while on-site civil, electrical, and false-ceiling preparations progress in parallel.',
      deliverables: ['CNC Modular Fabrication', 'Edge-Banding & PU Finish', 'Site Civil & MEP Works', 'Quality Checkpoints'],
      note: 'Parallel execution keeps timelines tight and predictable.'
    },
    {
      badge: 'Stage 05 of 06',
      duration: 'Weeks 9 – 11',
      title: 'Installation & Craft Execution',
      desc: 'Our dedicated supervisors oversee installation of carpentry, stone countertops, architectural lighting, painting, and custom brass detailing with strict millimeter tolerances.',
      deliverables: ['Supervised Installation', 'Lighting Choreography', 'Hardware Tuning', 'Weekly Photo Updates'],
      note: 'Daily quality audits from ceiling cove to plinth level.'
    },
    {
      badge: 'Stage 06 of 06',
      duration: 'Week 12',
      title: 'Styling, Audit & Handover',
      desc: 'We complete a thorough snag-list inspection, soft-furnishing styling, and deep professional cleaning before handing over the keys to your move-in-ready sanctuary.',
      deliverables: ['Multi-Point Snag Audit', 'Deep Cleaning', 'Warranty Documentation', 'White-Glove Handover'],
      note: 'Welcome home to a space crafted to inspire every day.'
    }
  ];

  const nodes = document.querySelectorAll('.tracker-node');
  const progressFill = document.getElementById('processProgressFill');
  const ringFill = document.getElementById('stageRingFill');
  const prevStageBtn = document.getElementById('prevStageBtn');
  const nextStageBtn = document.getElementById('nextStageBtn');
  let activeStage = 0;

const renderStage = (index) => {
    activeStage = index;
    const stage = processStages[index];
    const percent = Math.round(((index + 1) / processStages.length) * 100);
    const barPercent = (index / (processStages.length - 1)) * 100;
    const circumference = 326.72;

    nodes.forEach((node, i) => {
      node.classList.toggle('active', i === index);
      node.classList.toggle('completed', i < index);
      node.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });

    if (progressFill) progressFill.style.width = `${barPercent}%`;
    if (ringFill) ringFill.style.strokeDashoffset = `${circumference - (percent / 100) * circumference}`;

    const ringEl = document.querySelector('.stage-progress-ring');
    if (ringEl) ringEl.style.setProperty('--pct', `${percent}%`);

    document.getElementById('stageNumBadge').textContent = stage.badge;
    document.getElementById('stageDuration').textContent = stage.duration;
    document.getElementById('stageTitle').textContent = stage.title;
    document.getElementById('stageDesc').textContent = stage.desc;
    document.getElementById('stageNote').textContent = stage.note;
    document.getElementById('stagePercent').textContent = `${percent}%`;
    document.getElementById('stageDeliverables').innerHTML = stage.deliverables
      .map(item => `<span class="deliverable-chip">${item}</span>`).join('');

    if (prevStageBtn) prevStageBtn.disabled = index === 0;
    if (nextStageBtn) nextStageBtn.disabled = index === processStages.length - 1;
  };

  nodes.forEach((node, i) => {
    node.addEventListener('click', () => renderStage(i));
  });

  if (prevStageBtn) {
    prevStageBtn.addEventListener('click', () => {
      if (activeStage > 0) renderStage(activeStage - 1);
    });
  }

  if (nextStageBtn) {
    nextStageBtn.addEventListener('click', () => {
      if (activeStage < processStages.length - 1) renderStage(activeStage + 1);
    });
  }

  if (nodes.length) renderStage(0);
});