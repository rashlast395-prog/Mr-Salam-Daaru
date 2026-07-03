/* =========================================================
   Consultant Daaru — Portfolio Redesigned Core JS
   ========================================================= */

(function () {
  'use strict';

  // ==========================================
  // 1. THEME MANAGEMENT (Light / Dark Mode)
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  
  function applyTheme(theme) {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
      if (themeToggle) themeToggle.innerHTML = "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z\"></path></svg>";
    } else {
      document.body.classList.remove('light-theme');
      if (themeToggle) themeToggle.innerHTML = "<svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"5\"></circle><line x1=\"12\" y1=\"1\" x2=\"12\" y2=\"3\"></line><line x1=\"12\" y1=\"21\" x2=\"12\" y2=\"23\"></line><line x1=\"4.22\" y1=\"4.22\" x2=\"5.64\" y2=\"5.64\"></line><line x1=\"18.36\" y1=\"18.36\" x2=\"19.78\" y2=\"19.78\"></line><line x1=\"1\" y1=\"12\" x2=\"3\" y2=\"12\"></line><line x1=\"21\" y1=\"12\" x2=\"23\" y2=\"12\"></line><line x1=\"4.22\" y1=\"19.78\" x2=\"5.64\" y2=\"18.36\"></line><line x1=\"18.36\" y1=\"5.64\" x2=\"19.78\" y2=\"4.22\"></line></svg>";
    }
    localStorage.setItem('cd_theme', theme);
  }

  // Detect initial theme
  const savedTheme = localStorage.getItem('cd_theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(prefersLight ? 'light' : 'dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = document.body.classList.contains('light-theme');
      applyTheme(isLight ? 'dark' : 'light');
    });
  }


  // ==========================================
  // 2. NAV SCROLL EFFECT
  // ==========================================
  const nav = document.querySelector('.nav');
  const updateNav = () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();


  // ==========================================
  // 3. BURGER / MOBILE MENU
  // ==========================================
  const burger = document.querySelector('.burger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (burger && mobileMenu) {
    const toggleMenu = () => {
      const open = burger.classList.toggle('open');
      mobileMenu.classList.toggle('open', open);
      mobileMenu.setAttribute('aria-hidden', !open);
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', toggleMenu);
    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', toggleMenu);
    });
  }


  // ==========================================
  // 4. EXPERTISE TABS (index.html)
  // ==========================================
  const expTabs = document.querySelectorAll('.exp-tab');
  const expPanels = document.querySelectorAll('.exp-panel');
  if (expTabs.length > 0) {
    expTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        expTabs.forEach(t => t.classList.remove('active'));
        expPanels.forEach(p => p.classList.remove('active'));

        tab.classList.add('active');
        const targetPanel = document.getElementById(tab.dataset.panel);
        if (targetPanel) {
          targetPanel.classList.add('active');
          // Trigger animations on elements inside panel
          const revealRight = targetPanel.querySelector('.reveal-right');
          if (revealRight) revealRight.classList.add('in');
        }
      });
    });
  }


  // ==========================================
  // 5. STATS COUNT-UP ANIMATION
  // ==========================================
  function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      let currentVal = Math.floor(progress * (end - start) + start);
      if (end === Infinity || isNaN(end)) {
        obj.innerHTML = '∞';
        return;
      }
      
      const suffix = obj.dataset.suffix || '';
      obj.innerHTML = currentVal + suffix;
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }

  const statNumbers = document.querySelectorAll('.stat-num');
  if (statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const targetVal = el.dataset.target;
          const suffix = el.dataset.suffix || '';
          
          if (el.innerText.trim() === '∞') {
            statsObserver.unobserve(el);
            return;
          }

          if (targetVal) {
            const end = parseInt(targetVal);
            el.dataset.suffix = suffix;
            animateValue(el, 0, end, 1600);
          } else {
            const text = el.innerText.trim();
            const value = parseInt(text.replace('+', '').replace('∞', ''));
            if (!isNaN(value)) {
              el.dataset.suffix = text.includes('+') ? '+' : '';
              animateValue(el, 0, value, 1600);
            }
          }
          statsObserver.unobserve(el);
        }
      });
    }, { threshold: 0.1 });
    statNumbers.forEach(num => statsObserver.observe(num));
  }


  // ==========================================
  // 6. SCROLL REVEALS
  // ==========================================
  const revealObserver = new IntersectionObserver(
    entries => entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        revealObserver.unobserve(en.target);
      }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    revealObserver.observe(el);
  });

  // Immediately animate hero
  const heroRevealEls = document.querySelectorAll('.hero .reveal');
  heroRevealEls.forEach((el, i) => {
    setTimeout(() => el.classList.add('in'), 150 + i * 100);
  });


  // ==========================================
  // 7. TESTIMONIAL CAROUSEL
  // ==========================================
  const cards = document.querySelectorAll('.test-card');
  const dots = document.querySelectorAll('.test-dot');
  let currentSlide = 0;
  let carouselTimer;

  function goTo(idx) {
    if (!cards.length) return;
    cards[currentSlide].classList.remove('active');
    if (dots.length) dots[currentSlide].classList.remove('active');
    currentSlide = idx;
    cards[currentSlide].classList.add('active');
    if (dots.length) dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    if (cards.length) {
      goTo((currentSlide + 1) % cards.length);
    }
  }

  if (cards.length > 0) {
    carouselTimer = setInterval(nextSlide, 5000);
    if (dots.length > 0) {
      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
          clearInterval(carouselTimer);
          goTo(i);
          carouselTimer = setInterval(nextSlide, 5000);
        });
      });
    }
  }


  // ==========================================
  // 8. DYNAMIC ARTICLES LOAD & SEARCH (writing.html)
  // ==========================================
  const pressList = document.getElementById('press-list');
  if (pressList) {
    let articles = [];
    const saved = localStorage.getItem('cd_articles');
    if (saved) {
      articles = JSON.parse(saved);
    } else if (window.portfolioArticlesInitial) {
      articles = [...window.portfolioArticlesInitial];
    }

    // Modal creation on-the-fly
    const modalEl = document.createElement('div');
    modalEl.className = 'article-modal';
    modalEl.id = 'article-detail-modal';
    modalEl.innerHTML = `
      <div class="article-modal-card">
        <div class="am-head">
          <h3 class="am-title" id="md-title">Title</h3>
          <button id="md-close" style="font-size:2rem;line-height:1;color:var(--muted)">&times;</button>
        </div>
        <div class="am-meta" id="md-meta">Publisher · Date</div>
        <div class="am-body" id="md-body">Content</div>
      </div>
    `;
    document.body.appendChild(modalEl);

    const mdClose = document.getElementById('md-close');
    mdClose.addEventListener('click', () => modalEl.classList.remove('open'));
    modalEl.addEventListener('click', (e) => {
      if (e.target === modalEl) modalEl.classList.remove('open');
    });

    const openArticleModal = (art) => {
      document.getElementById('md-title').innerText = art.title;
      document.getElementById('md-meta').innerText = `${art.publisher}  ·  ${art.date}`;
      let contentHTML = art.content || art.excerpt;
      contentHTML = contentHTML.split('\n\n').map(p => `<p style="margin-bottom:1.2rem">${p}</p>`).join('');
      if (art.url && art.url !== '#') {
        contentHTML += `<p style="margin-top:2rem"><a href="${art.url}" target="_blank" rel="noopener" class="link-arrow">Read original publication <span>→</span></a></p>`;
      }
      document.getElementById('md-body').innerHTML = contentHTML;
      modalEl.classList.add('open');
    };

    // Render Articles function
    const renderArticles = (filterCat = 'all', searchQuery = '') => {
      pressList.innerHTML = '';
      let filtered = articles;

      if (filterCat !== 'all') {
        filtered = filtered.filter(a => a.category === filterCat);
      }
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(a => 
          a.title.toLowerCase().includes(query) || 
          a.excerpt.toLowerCase().includes(query) ||
          a.publisher.toLowerCase().includes(query)
        );
      }

      if (filtered.length === 0) {
        pressList.innerHTML = `<p style="padding:3rem 0;color:var(--muted);text-align:center">No articles found matching the criteria.</p>`;
        return;
      }

      filtered.forEach((art, index) => {
        const item = document.createElement('div');
        item.className = 'press-item';
        item.dataset.id = art.id;
        
        const numStr = String(index + 1).padStart(2, '0');
        item.innerHTML = `
          <div class="pi-num">${numStr}</div>
          <div class="pi-title">${art.title}</div>
          <div class="pi-pub">${art.publisher}</div>
          <div class="pi-cat">${art.category}</div>
        `;
        pressList.appendChild(item);
      });

      // Bind click on items to open modal
      pressList.querySelectorAll('.press-item').forEach(el => {
        el.addEventListener('click', () => {
          const id = parseInt(el.dataset.id);
          const art = articles.find(a => a.id === id);
          if (art) openArticleModal(art);
        });
      });
    };

    // Filter triggers
    const filterBtns = document.querySelectorAll('.filter-btn');
    let activeFilter = 'all';
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter;
        renderArticles(activeFilter, searchInput ? searchInput.value : '');
      });
    });

    // Add search bar dynamically in writing.html
    const pageHeadReveal = document.querySelector('.page-hero-content');
    let searchInput = null;
    if (pageHeadReveal) {
      const searchBox = document.createElement('div');
      searchBox.className = 'field';
      searchBox.style.maxWidth = '400px';
      searchBox.style.marginTop = '2rem';
      searchBox.innerHTML = `
        <label for="search-articles">Search Articles &amp; Columns</label>
        <input id="search-articles" type="text" placeholder="Type keyword or publisher..." style="border-bottom:1.5px solid var(--border-strong)" />
      `;
      pageHeadReveal.appendChild(searchBox);
      
      searchInput = document.getElementById('search-articles');
      searchInput.addEventListener('input', () => {
        renderArticles(activeFilter, searchInput.value);
      });
    }

    // Featured Article Click
    const featArticle = document.querySelector('.featured-article');
    if (featArticle) {
      featArticle.addEventListener('click', () => {
        const id = parseInt(featArticle.dataset.id);
        const art = articles.find(a => a.id === id);
        if (art) openArticleModal(art);
      });
    }

    renderArticles('all');
  }


  // ==========================================
  // 9. CALENDAR SCHEDULER (contact.html & speaking.html)
  // ==========================================
  const calendarContainer = document.getElementById('calendar-container');
  if (calendarContainer) {
    let selectedDateStr = '';
    let selectedTimeStr = '';
    
    // Set up calendar frame
    calendarContainer.innerHTML = `
      <div class="calendar-wrapper">
        <div class="calendar-header">
          <button type="button" class="calendar-nav-btn" id="cal-prev">◀</button>
          <div class="calendar-title" id="cal-month-title">Month Year</div>
          <button type="button" class="calendar-nav-btn" id="cal-next">▶</button>
        </div>
        <div class="calendar-grid" id="cal-grid">
          <!-- Calendar Days generated dynamically -->
        </div>
      </div>
      <div class="slots-wrapper" style="display:none" id="slots-wrapper">
        <div class="slots-title">Available Slots for <span id="slots-date-label">Date</span></div>
        <div class="slots-grid" id="slots-grid">
          <!-- Generated slots -->
        </div>
      </div>
      <input type="hidden" id="booking-date" name="booking_date" />
      <input type="hidden" id="booking-time" name="booking_time" />
    `;

    const calMonthTitle = document.getElementById('cal-month-title');
    const calGrid = document.getElementById('cal-grid');
    const slotsWrapper = document.getElementById('slots-wrapper');
    const slotsDateLabel = document.getElementById('slots-date-label');
    const slotsGrid = document.getElementById('slots-grid');
    const bookingDateInput = document.getElementById('booking-date');
    const bookingTimeInput = document.getElementById('booking-time');
    
    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();
    
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    
    const renderCalendar = (month, year) => {
      calMonthTitle.innerText = `${monthNames[month]} ${year}`;
      calGrid.innerHTML = '';
      
      // Add weekdays headers
      weekdays.forEach(day => {
        const d = document.createElement('div');
        d.className = 'calendar-weekday';
        d.innerText = day;
        calGrid.appendChild(d);
      });
      
      // Calculate day offsets
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      
      // Fill empty spaces
      for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        calGrid.appendChild(emptyCell);
      }
      
      const today = new Date();
      // Render days
      for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'calendar-day';
        dayCell.innerText = day;
        
        const thisDate = new Date(year, month, day);
        const dayOfWeek = thisDate.getDay();
        
        // Disable weekends and past dates
        const isPast = thisDate < new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const isWeekend = (dayOfWeek === 0 || dayOfWeek === 6);
        
        if (isPast || isWeekend) {
          dayCell.classList.add('disabled');
        } else {
          if (thisDate.toDateString() === today.toDateString()) {
            dayCell.classList.add('today');
          }
          
          const dateStr = `${year}-${String(month+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
          if (selectedDateStr === dateStr) {
            dayCell.classList.add('selected');
          }
          
          dayCell.addEventListener('click', () => {
            document.querySelectorAll('.calendar-day').forEach(c => c.classList.remove('selected'));
            dayCell.classList.add('selected');
            selectedDateStr = dateStr;
            bookingDateInput.value = dateStr;
            
            showTimeSlots(thisDate);
          });
        }
        calGrid.appendChild(dayCell);
      }
    };

    const showTimeSlots = (dateObj) => {
      slotsDateLabel.innerText = dateObj.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
      slotsGrid.innerHTML = '';
      
      const timeSlots = ["09:00 AM", "11:00 AM", "02:00 PM", "04:00 PM"];
      const seed = dateObj.getDate() % 4; // Simulate booked slot
      
      timeSlots.forEach((time, index) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'slot-chip';
        chip.innerText = time;
        
        if (index === seed) {
          chip.classList.add('disabled');
          chip.disabled = true;
        } else {
          if (selectedTimeStr === time) {
            chip.classList.add('selected');
          }
          
          chip.addEventListener('click', () => {
            document.querySelectorAll('.slot-chip').forEach(c => c.classList.remove('selected'));
            chip.classList.add('selected');
            selectedTimeStr = time;
            bookingTimeInput.value = time;
          });
        }
        slotsGrid.appendChild(chip);
      });
      
      slotsWrapper.style.display = 'block';
    };

    document.getElementById('cal-prev').addEventListener('click', () => {
      currentMonth--;
      if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
      }
      renderCalendar(currentMonth, currentYear);
    });

    document.getElementById('cal-next').addEventListener('click', () => {
      currentMonth++;
      if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      }
      renderCalendar(currentMonth, currentYear);
    });

    renderCalendar(currentMonth, currentYear);
  }


  // ==========================================
  // 10. CONTACT FORM SUBMISSION
  // ==========================================
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      
      const name = contactForm.querySelector('#name').value.trim();
      const email = contactForm.querySelector('#email').value.trim();
      const org = contactForm.querySelector('#org') ? contactForm.querySelector('#org').value.trim() : '';
      const purpose = contactForm.querySelector('#purpose').value;
      const message = contactForm.querySelector('#message').value.trim();
      
      const bookingDate = document.getElementById('booking-date') ? document.getElementById('booking-date').value : '';
      const bookingTime = document.getElementById('booking-time') ? document.getElementById('booking-time').value : '';
      
      const formMsg = document.getElementById('form-msg');
      
      if (!name || !email || !message) {
        if (formMsg) {
          formMsg.textContent = 'Please fill out all required fields.';
          formMsg.className = 'form-msg err';
          formMsg.style.display = 'block';
        }
        return;
      }
      
      // Save local booking
      const newBooking = {
        name,
        email,
        org,
        message,
        service: purpose,
        date: bookingDate || 'Not Scheduled',
        time: bookingTime || 'Not Scheduled',
        createdAt: new Date().toISOString()
      };
      
      let currentBookings = JSON.parse(localStorage.getItem('cd_bookings')) || [];
      currentBookings.push(newBooking);
      localStorage.setItem('cd_bookings', JSON.stringify(currentBookings));
      
      // Mailto formatting
      let emailSubject = `Inquiry: ${purpose}`;
      if (bookingDate) {
        emailSubject = `Scheduled Inquiry: ${purpose} [${bookingDate} ${bookingTime}]`;
      }
      
      let emailBody = `Full Name: ${name}\n`;
      emailBody += `Email Address: ${email}\n`;
      emailBody += `Organisation: ${org || 'N/A'}\n`;
      if (bookingDate) {
        emailBody += `Requested Slot: ${bookingDate} at ${bookingTime}\n`;
      }
      emailBody += `\nMessage Details:\n${message}\n`;
      
      const mailtoUrl = `mailto:consultantdaaru@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      window.location.href = mailtoUrl;
      
      if (formMsg) {
        formMsg.innerHTML = `<strong>Inquiry Initiated!</strong><br/>Opening your email client... If it doesn't launch, please email consultantdaaru@gmail.com directly.`;
        formMsg.className = 'form-msg ok';
        formMsg.style.display = 'block';
      }
      
      contactForm.reset();
      
      // Reset calendar view
      const selectedDay = document.querySelector('.calendar-day.selected');
      if (selectedDay) selectedDay.classList.remove('selected');
      const selectedSlot = document.querySelector('.slot-chip.selected');
      if (selectedSlot) selectedSlot.classList.remove('selected');
      const slotsWrap = document.getElementById('slots-wrapper');
      if (slotsWrap) slotsWrap.style.display = 'none';
      if (document.getElementById('booking-date')) document.getElementById('booking-date').value = '';
      if (document.getElementById('booking-time')) document.getElementById('booking-time').value = '';
    });
  }


  // ==========================================
  // 11. YEAR SETTER
  // ==========================================
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();


  // ==========================================
  // 12. LIGHTBOX for Timeline Card Images
  // ==========================================
  const timelineImages = document.querySelectorAll('.timeline-card-img[data-lightbox]');
  if (timelineImages.length > 0) {
    // Build lightbox element
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.id = 'timeline-lightbox';
    lb.innerHTML = `
      <div class="lightbox-inner">
        <button class="lightbox-close" id="lb-close" aria-label="Close">✕</button>
        <button class="lightbox-nav lightbox-prev" id="lb-prev" aria-label="Previous">‹</button>
        <button class="lightbox-nav lightbox-next" id="lb-next" aria-label="Next">›</button>
        <div class="lightbox-img-wrap">
          <img id="lb-img" src="" alt="" />
        </div>
        <div class="lightbox-meta">
          <div class="lightbox-title" id="lb-title"></div>
          <div class="lightbox-desc" id="lb-desc"></div>
          <a href="#" id="lb-link" target="_blank" rel="noopener" class="lightbox-link" style="display:none">
            View related site <span>→</span>
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(lb);

    let lbImages = Array.from(timelineImages);
    let lbCurrentIdx = 0;

    const openLightbox = (idx) => {
      lbCurrentIdx = idx;
      const el = lbImages[idx];
      const img = el.querySelector('img');
      document.getElementById('lb-img').src = img.src;
      document.getElementById('lb-img').alt = img.alt;
      document.getElementById('lb-title').textContent = el.dataset.title || img.alt;
      document.getElementById('lb-desc').textContent = el.dataset.desc || '';
      const link = document.getElementById('lb-link');
      if (el.dataset.link) {
        link.href = el.dataset.link;
        link.style.display = 'inline-flex';
      } else {
        link.style.display = 'none';
      }
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    };

    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
    document.getElementById('lb-prev').addEventListener('click', (e) => {
      e.stopPropagation();
      lbCurrentIdx = (lbCurrentIdx - 1 + lbImages.length) % lbImages.length;
      openLightbox(lbCurrentIdx);
    });
    document.getElementById('lb-next').addEventListener('click', (e) => {
      e.stopPropagation();
      lbCurrentIdx = (lbCurrentIdx + 1) % lbImages.length;
      openLightbox(lbCurrentIdx);
    });

    // keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') { lbCurrentIdx = (lbCurrentIdx - 1 + lbImages.length) % lbImages.length; openLightbox(lbCurrentIdx); }
      if (e.key === 'ArrowRight') { lbCurrentIdx = (lbCurrentIdx + 1) % lbImages.length; openLightbox(lbCurrentIdx); }
    });

    timelineImages.forEach((el, idx) => {
      el.addEventListener('click', () => openLightbox(idx));
    });
  }


  // ==========================================
  // 13. ENGAGEMENT AREAS — ACCORDION EXPAND (HOVER TRIGGER)
  // ==========================================
  const engageRows = document.querySelectorAll('.engage-row[data-expandable]');
  if (engageRows.length > 0) {
    engageRows.forEach(row => {
      row.addEventListener('mouseenter', () => {
        row.classList.add('expanded');
      });
      row.addEventListener('mouseleave', () => {
        row.classList.remove('expanded');
      });
    });
  }


  // ==========================================
  // 14. PAST EVENTS — HOVER TRIGGER EXPAND
  // ==========================================
  const eventRows = document.querySelectorAll('.event-row[data-expandable]');
  if (eventRows.length > 0) {
    eventRows.forEach(row => {
      row.addEventListener('mouseenter', () => {
        row.classList.add('expanded');
      });
      row.addEventListener('mouseleave', () => {
        row.classList.remove('expanded');
      });
    });
  }


  // ==========================================
  // 15. DARK THEME — always default if no saved preference
  // ==========================================
  // Already handled in section 1 — dark is default when no saved theme
  // Force dark if no saved theme (override system pref to always default to dark)
  if (!localStorage.getItem('cd_theme')) {
    applyTheme('dark');
  }


  // ==========================================
  // 16. IMPACT GALLERY LIGHTBOX
  // ==========================================
  const impactImages = document.querySelectorAll('.impact-img[data-lightbox]');
  if (impactImages.length > 0) {
    // Reuse or create a second lightbox
    let impactLb = document.getElementById('impact-lightbox');
    if (!impactLb) {
      impactLb = document.createElement('div');
      impactLb.className = 'lightbox';
      impactLb.id = 'impact-lightbox';
      impactLb.innerHTML = `
        <div class="lightbox-inner">
          <button class="lightbox-close" id="ilb-close" aria-label="Close">✕</button>
          <button class="lightbox-nav lightbox-prev" id="ilb-prev" aria-label="Previous">‹</button>
          <button class="lightbox-nav lightbox-next" id="ilb-next" aria-label="Next">›</button>
          <div class="lightbox-img-wrap">
            <img id="ilb-img" src="" alt="" />
          </div>
          <div class="lightbox-meta">
            <div class="lightbox-title" id="ilb-title"></div>
            <div class="lightbox-desc" id="ilb-desc"></div>
          </div>
        </div>
      `;
      document.body.appendChild(impactLb);
    }

    let ilbImages = Array.from(impactImages);
    let ilbCurrentIdx = 0;

    const openImpactLb = (idx) => {
      ilbCurrentIdx = idx;
      const el = ilbImages[idx];
      const img = el.querySelector('img');
      document.getElementById('ilb-img').src = img.src;
      document.getElementById('ilb-img').alt = img.alt;
      document.getElementById('ilb-title').textContent = el.dataset.title || img.alt;
      document.getElementById('ilb-desc').textContent = el.dataset.desc || '';
      impactLb.classList.add('open');
      document.body.style.overflow = 'hidden';
    };

    const closeImpactLb = () => {
      impactLb.classList.remove('open');
      document.body.style.overflow = '';
    };

    document.getElementById('ilb-close').addEventListener('click', closeImpactLb);
    impactLb.addEventListener('click', (e) => { if (e.target === impactLb) closeImpactLb(); });
    document.getElementById('ilb-prev').addEventListener('click', (e) => {
      e.stopPropagation();
      ilbCurrentIdx = (ilbCurrentIdx - 1 + ilbImages.length) % ilbImages.length;
      openImpactLb(ilbCurrentIdx);
    });
    document.getElementById('ilb-next').addEventListener('click', (e) => {
      e.stopPropagation();
      ilbCurrentIdx = (ilbCurrentIdx + 1) % ilbImages.length;
      openImpactLb(ilbCurrentIdx);
    });
    document.addEventListener('keydown', (e) => {
      if (!impactLb.classList.contains('open')) return;
      if (e.key === 'Escape') closeImpactLb();
      if (e.key === 'ArrowLeft') { ilbCurrentIdx = (ilbCurrentIdx - 1 + ilbImages.length) % ilbImages.length; openImpactLb(ilbCurrentIdx); }
      if (e.key === 'ArrowRight') { ilbCurrentIdx = (ilbCurrentIdx + 1) % ilbImages.length; openImpactLb(ilbCurrentIdx); }
    });

    impactImages.forEach((el, idx) => {
      el.addEventListener('click', () => openImpactLb(idx));
    });
  }


  // ==========================================
  // 17. HOME HERO IMAGE SLIDER
  // ==========================================
  const heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length > 0) {
    let currentHeroSlide = 0;
    setInterval(() => {
      heroSlides[currentHeroSlide].classList.remove('active');
      heroSlides[currentHeroSlide].style.opacity = '0';
      currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
      heroSlides[currentHeroSlide].classList.add('active');
      heroSlides[currentHeroSlide].style.opacity = '1';
    }, 4000);
  }

})();
