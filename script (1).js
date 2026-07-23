(function(){
  "use strict";

  /* ---------------------------------------------------------
     Sticky nav shrink + mobile menu
  --------------------------------------------------------- */
  const navWrap = document.getElementById('navWrap');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  window.addEventListener('scroll', function(){
    navWrap.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive:true });

  navToggle.addEventListener('click', function(){
    const open = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', open);
  });

  navMenu.querySelectorAll('a').forEach(function(link){
    link.addEventListener('click', function(){
      navMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------
     Scroll reveal
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold:0.15 });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('in-view'); });
  }

  /* ---------------------------------------------------------
     Animated counters (hero dashboard)
  --------------------------------------------------------- */
  const counters = document.querySelectorAll('[data-counter]');
  function animateCounter(el){
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();

    function tick(now){
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      const display = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString('en-US');
      el.textContent = prefix + display + suffix;
      if(progress < 1){ requestAnimationFrame(tick); }
    }
    requestAnimationFrame(tick);
  }

  if(counters.length){
    if('IntersectionObserver' in window){
      const counterIo = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){
            animateCounter(entry.target);
            counterIo.unobserve(entry.target);
          }
        });
      }, { threshold:0.4 });
      counters.forEach(function(el){ counterIo.observe(el); });
    } else {
      counters.forEach(animateCounter);
    }
  }

  /* ---------------------------------------------------------
     Services data + render
  --------------------------------------------------------- */
  const services = [
    { icon:'⌂', title:'Shopify Store Development', desc:'Custom-built Shopify stores designed to convert from day one.' },
    { icon:'⟲', title:'Shopify Store Redesign', desc:'Modernize an existing store without losing your SEO or reviews.' },
    { icon:'▲', title:'Shopify Store Optimization', desc:'Speed, UX, and checkout improvements that lift conversion rate.' },
    { icon:'▣', title:'Product Page Optimization', desc:'Layouts, imagery, and copy engineered to turn browsers into buyers.' },
    { icon:'◱', title:'Landing Page Design', desc:'High-converting landing pages built for specific campaigns and offers.' },
    { icon:'⇧', title:'Conversion Rate Optimization', desc:'Continuous testing and refinement across your entire funnel.' },
    { icon:'f', title:'Meta Ads', desc:'Facebook & Instagram campaigns built around real purchase intent.' },
    { icon:'G', title:'Google Ads', desc:'Search and Shopping campaigns that capture high-intent buyers.' },
    { icon:'♪', title:'TikTok Ads', desc:'Native, scroll-stopping creative for TikTok\'s commerce audience.' },
    { icon:'✉', title:'Email Marketing', desc:'Flows and campaigns that turn one-time buyers into repeat customers.' },
    { icon:'◔', title:'SEO', desc:'Technical and content SEO to grow organic, no-cost traffic.' },
    { icon:'⚙', title:'Technical Shopify Support', desc:'Theme fixes, app conflicts, and ongoing technical maintenance.' },
    { icon:'⌗', title:'Payment Gateway Setup', desc:'Frictionless, secure checkout configured for your market.' },
    { icon:'◈', title:'Marketing Strategy', desc:'A clear, prioritized growth roadmap tailored to your store.' },
    { icon:'▤', title:'Performance Analytics', desc:'Dashboards and reporting that show exactly what\'s driving revenue.' }
  ];

  const servicesGrid = document.querySelector('.services-grid');
  if(servicesGrid){
    servicesGrid.innerHTML = services.map(function(s){
      return '<div class="service-card">' +
        '<span class="service-icon">' + s.icon + '</span>' +
        '<h3>' + s.title + '</h3>' +
        '<p>' + s.desc + '</p>' +
        '</div>';
    }).join('');
  }

  /* ---------------------------------------------------------
     Portfolio mockup SVG generator (abstract browser windows)
  --------------------------------------------------------- */
  function mockupSVG(seed, hue){
    const bars = [40, 65, 50, 80, 35];
    const barsMarkup = bars.map(function(w, i){
      return '<rect x="24" y="' + (58 + i*22) + '" width="' + (w*2.2) + '" height="10" rx="5" fill="rgba(255,255,255,0.08)"/>';
    }).join('');
    return '<svg class="mockup-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Store preview mockup ' + seed + '">' +
      '<defs><linearGradient id="g' + seed + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="hsl(' + hue + ',85%,58%)" stop-opacity="0.35"/>' +
      '<stop offset="100%" stop-color="#05070D" stop-opacity="1"/>' +
      '</linearGradient></defs>' +
      '<rect width="400" height="300" fill="#0B0F1A"/>' +
      '<rect width="400" height="300" fill="url(#g' + seed + ')"/>' +
      '<rect x="0" y="0" width="400" height="30" fill="rgba(255,255,255,0.04)"/>' +
      '<circle cx="16" cy="15" r="4" fill="rgba(255,255,255,0.25)"/>' +
      '<circle cx="30" cy="15" r="4" fill="rgba(255,255,255,0.18)"/>' +
      '<circle cx="44" cy="15" r="4" fill="rgba(255,255,255,0.12)"/>' +
      barsMarkup +
      '<rect x="230" y="58" width="146" height="180" rx="12" fill="rgba(255,255,255,0.05)" stroke="hsl(' + hue + ',85%,58%)" stroke-opacity="0.4"/>' +
      '<rect x="248" y="76" width="110" height="70" rx="8" fill="hsl(' + hue + ',85%,58%)" fill-opacity="0.25"/>' +
      '<rect x="248" y="156" width="90" height="10" rx="5" fill="rgba(255,255,255,0.15)"/>' +
      '<rect x="248" y="174" width="60" height="10" rx="5" fill="rgba(255,255,255,0.1)"/>' +
      '<rect x="248" y="200" width="110" height="26" rx="13" fill="hsl(' + hue + ',85%,58%)" fill-opacity="0.5"/>' +
      '</svg>';
  }

  /* ---------------------------------------------------------
     Portfolio data + render + filter + lightbox
  --------------------------------------------------------- */
  const portfolioItems = [
    { title:'Nordvale Outdoor', tag:'Shopify Stores', cat:'stores', hue:214 },
    { title:'Fernwell Skincare', tag:'Product Pages', cat:'product', hue:200 },
    { title:'Lumen Home Goods', tag:'Store Redesigns', cat:'redesign', hue:226 },
    { title:'Aurelio Coffee Co.', tag:'Landing Pages', cat:'landing', hue:210 },
    { title:'Crest & Co Apparel', tag:'Shopify Stores', cat:'stores', hue:218 },
    { title:'Basin Supply', tag:'Store Redesigns', cat:'redesign', hue:222 },
    { title:'Wildroot Botanics', tag:'Product Pages', cat:'product', hue:206 },
    { title:'Pulse Fitness Gear', tag:'Landing Pages', cat:'landing', hue:230 }
  ];

  const portfolioGrid = document.getElementById('portfolioGrid');
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = '<button class="lightbox-close" aria-label="Close preview">×</button><div class="lightbox-inner"></div>';
  document.body.appendChild(lightbox);

  function openLightbox(html){
    lightbox.querySelector('.lightbox-inner').innerHTML = html;
    lightbox.classList.add('open');
  }
  lightbox.querySelector('.lightbox-close').addEventListener('click', function(){
    lightbox.classList.remove('open');
  });
  lightbox.addEventListener('click', function(e){
    if(e.target === lightbox){ lightbox.classList.remove('open'); }
  });

  if(portfolioGrid){
    portfolioGrid.innerHTML = portfolioItems.map(function(item, i){
      return '<div class="portfolio-card" data-cat="' + item.cat + '" tabindex="0" role="button" aria-label="View ' + item.title + ' preview">' +
        '<div class="portfolio-thumb">' + mockupSVG('p' + i, item.hue) + '</div>' +
        '<div class="portfolio-meta"><h4>' + item.title + '</h4><span class="portfolio-tag">' + item.tag + '</span></div>' +
        '</div>';
    }).join('');

    portfolioGrid.querySelectorAll('.portfolio-card').forEach(function(card, i){
      const item = portfolioItems[i];
      function open(){ openLightbox(mockupSVG('lb' + i, item.hue)); }
      card.addEventListener('click', open);
      card.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); } });
    });
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      filterBtns.forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      portfolioGrid.querySelectorAll('.portfolio-card').forEach(function(card){
        const show = filter === 'all' || card.dataset.cat === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  /* ---------------------------------------------------------
     Case studies data + render
  --------------------------------------------------------- */
  const caseStudies = [
    {
      industry:'Skincare & Beauty', title:'Fernwell Skincare',
      challenge:'High traffic, low conversion on mobile checkout.',
      solution:'Rebuilt product pages, streamlined checkout, launched retargeting flows.',
      metrics:['+42% Conversion Rate','+68% Revenue','3.9x ROAS'], hue:200
    },
    {
      industry:'Home Goods', title:'Lumen Home Goods',
      challenge:'Outdated theme causing slow load times and cart abandonment.',
      solution:'Full theme redesign, image optimization, and abandoned-cart email flow.',
      metrics:['+35% Conversion Rate','+51% Revenue','3.2x ROAS'], hue:226
    },
    {
      industry:'Apparel', title:'Crest & Co Apparel',
      challenge:'Ad spend scaling faster than profitable order volume.',
      solution:'Restructured Meta and TikTok campaigns around top LTV segments.',
      metrics:['+29% Conversion Rate','+74% Revenue','4.4x ROAS'], hue:218
    }
  ];

  const caseGrid = document.getElementById('caseGrid');
  if(caseGrid){
    caseGrid.innerHTML = caseStudies.map(function(cs, i){
      return '<div class="case-card">' +
        '<div class="case-thumb">' + mockupSVG('cs' + i, cs.hue) + '</div>' +
        '<div class="case-body">' +
        '<p class="case-industry">' + cs.industry + '</p>' +
        '<h3>' + cs.title + '</h3>' +
        '<p class="case-row"><b>Challenge:</b> ' + cs.challenge + '</p>' +
        '<p class="case-row"><b>Solution:</b> ' + cs.solution + '</p>' +
        '<div class="case-metrics">' + cs.metrics.map(function(m){ return '<span class="case-metric">' + m + '</span>'; }).join('') + '</div>' +
        '<a href="#contact" class="case-link">View Case Study →</a>' +
        '</div></div>';
    }).join('');
  }

  /* ---------------------------------------------------------
     FAQ accordion
  --------------------------------------------------------- */
  document.querySelectorAll('.faq-item').forEach(function(item){
    const q = item.querySelector('.faq-q');
    q.addEventListener('click', function(){
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(openItem){
        openItem.classList.remove('open');
        openItem.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if(!isOpen){
        item.classList.add('open');
        q.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------------------------------------------------------
     Contact form validation
  --------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  function validateField(field, errorEl, message){
    if(!field.value.trim() || (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value))){
      field.classList.add('invalid');
      if(errorEl) errorEl.textContent = message;
      return false;
    }
    field.classList.remove('invalid');
    if(errorEl) errorEl.textContent = '';
    return true;
  }

  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const nameField = document.getElementById('name');
      const emailField = document.getElementById('email');

      const nameValid = validateField(nameField, document.getElementById('err-name'), 'Please enter your name.');
      const emailValid = validateField(emailField, document.getElementById('err-email'), 'Please enter a valid email.');

      if(nameValid && emailValid){
        const submitter = e.submitter;
        const intent = submitter ? submitter.value : 'consultation';
        formStatus.textContent = intent === 'trial'
          ? 'Thanks! Your 7-Day Trial request has been received — we\'ll be in touch shortly.'
          : 'Thanks! Your consultation request has been received — we\'ll be in touch shortly.';
        form.reset();
      } else {
        formStatus.textContent = '';
      }
    });

    ['name','email'].forEach(function(id){
      document.getElementById(id).addEventListener('input', function(){
        this.classList.remove('invalid');
      });
    });
  }

  /* ---------------------------------------------------------
     Newsletter form (footer)
  --------------------------------------------------------- */
  const newsletterForm = document.getElementById('newsletterForm');
  if(newsletterForm){
    newsletterForm.addEventListener('submit', function(e){
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if(input.value.trim()){
        input.value = '';
        input.placeholder = 'Subscribed! ✓';
      }
    });
  }

  /* ---------------------------------------------------------
     Footer year
  --------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if(yearEl){ yearEl.textContent = new Date().getFullYear(); }

})();
