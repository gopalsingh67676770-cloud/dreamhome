/**
 * DREAM HOME - MAIN WEBSITE INTERACTIVE LOGIC
 * Pure Vanilla JavaScript (ES6+)
 * Fully working client-side search, filtering, sorting, gallery, and validation
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     0. SECURITY & SQL INJECTION DEFENSE ENGINE
     ========================================================================== */
  const DreamHomeSecurity = {
    // Signatures for detecting unauthorized SQL injection patterns
    sqlSignatures: [
      /(\b(SELECT|UNION|INSERT|UPDATE|DELETE|DROP|ALTER|TRUNCATE|EXEC|EXECUTE|CREATE|GRANT|REVOKE)\b)/i,
      /(\b(INFORMATION_SCHEMA|SYS\.|PG_CATALOG|ALL_TABLES|ALL_TAB_COLUMNS)\b)/i,
      /(--|\bOR\b|\bAND\b).*?(=|<|>|LIKE)/i,
      /(\bOR\b\s+['"\d\w]+\s*=\s*['"\d\w]+)/i,
      /(\bAND\b\s+['"\d\w]+\s*=\s*['"\d\w]+)/i,
      /('|\b)(OR|AND)\b.+?--/i,
      /(;|\/\*|\*\/|--|#|@@|CHAR\(|CHR\(|CONCAT\(|LOAD_FILE\(|OUTFILE)/i,
      /(\bSLEEP\s*\(|\bBENCHMARK\s*\(|\bWAITFOR\s+DELAY\b)/i
    ],

    // Check if a value contains malicious SQL injection syntax
    isSqlInjection(val) {
      if (val === null || val === undefined) return false;
      const str = String(val).trim();
      if (!str) return false;
      return this.sqlSignatures.some(sig => sig.test(str));
    },

    // Sanitize string by removing SQL injection delimiters & dangerous characters
    sanitize(val) {
      if (val === null || val === undefined) return '';
      return String(val)
        .replace(/[\0\x08\x09\x1a\n\r"'\\\%]/g, '')
        .replace(/(--|;|\/\*|\*\/)/g, '')
        .trim();
    },

    // HTML entity escaping for DOM injection prevention
    escapeHtml(str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    },

    // Log security alert
    logSecurityEvent(vector, value) {
      console.warn(`[Dream Home Security Alert] Unauthorized SQL injection attempt blocked in [${vector}]:`, value);
    }
  };

  // Expose for inspection and testing
  window.DreamHomeSecurity = DreamHomeSecurity;

  // Global image error fallback for graceful asset rendering
  document.addEventListener('error', (e) => {
    if (e.target && e.target.tagName === 'IMG' && !e.target.dataset.fallbackTried) {
      e.target.dataset.fallbackTried = 'true';
      e.target.src = '/static/images/hero.jpg';
    }
  }, true);

  /* ==========================================================================
     1. NAVIGATION & MOBILE MENU
     ========================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks') || document.getElementById('navMenu');

  function closeMenu() {
    if (navLinks) navLinks.classList.remove('active');
    if (menuToggle) {
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  }

  function openMenu() {
    if (navLinks) navLinks.classList.add('active');
    if (menuToggle) {
      menuToggle.classList.add('active');
      menuToggle.setAttribute('aria-expanded', 'true');
    }
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navLinks.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close mobile nav when clicking any link inside
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('active')) {
        if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
          closeMenu();
        }
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('active')) {
        closeMenu();
      }
    });

    // Reset when resizing to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
        closeMenu();
      }
    });
  }

  // Sticky header shadow on scroll
  const siteHeader = document.querySelector('.site-header') || document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', window.scrollY > 30);
    }
  });

  /* ==========================================================================
     2. REUSABLE CARD HTML BUILDER
     ========================================================================== */
  function createPropertyCardHtml(prop) {
    const isRent = prop.category === 'rent';
    const badgeClass = isRent ? 'badge-rent' : 'badge-sale';
    const badgeText = isRent ? 'For Rent' : 'For Sale';

    return `
      <article class="property-card" data-id="${prop.id}">
        <div class="property-card-image">
          <img src="${prop.image}" alt="${prop.title}" class="property-img" loading="lazy">
          <div class="property-card-badges">
            <span class="badge ${badgeClass}">${badgeText}</span>
            <span class="badge badge-green">${prop.type}</span>
          </div>
          <div class="property-price-tag">${prop.priceFormatted}</div>
        </div>
        <div class="property-card-body">
          <h3 class="property-card-title">
            <a href="property-details.html?id=${prop.id}">${prop.title}</a>
          </h3>
          <div class="property-location">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            <span>${prop.location}</span>
          </div>
          <div class="property-specs">
            <div class="spec-item">
              <svg class="spec-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M2 4v16"/>
                <path d="M2 8h18a2 2 0 0 1 2 2v10"/>
                <path d="M2 17h20"/>
              </svg>
              <span>${prop.beds} Beds</span>
            </div>
            <div class="spec-item">
              <svg class="spec-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-1-1C4.7 2.5 4 3.2 4 4v3"/>
                <path d="M4 19h16"/>
                <path d="M4 11h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1Z"/>
              </svg>
              <span>${prop.baths} Baths</span>
            </div>
            <div class="spec-item">
              <svg class="spec-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 3h18v18H3z"/>
                <path d="M9 3v18"/>
                <path d="M15 3v18"/>
              </svg>
              <span>${prop.area.toLocaleString()} sqft</span>
            </div>
          </div>
          <div class="property-card-footer">
            <a href="property-details.html?id=${prop.id}" class="btn btn-secondary btn-sm btn-block">
              View Details
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M5 12h14"/>
                <path d="m12 5 7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  /* ==========================================================================
     3. HOME PAGE: HERO SEARCH & FEATURED PROPERTIES
     ========================================================================== */
  const homeFeaturedGrid = document.getElementById('homeFeaturedGrid');
  if (homeFeaturedGrid && typeof PROPERTIES_DATA !== 'undefined') {
    // Show mix of featured properties (3 buy + 3 rent)
    const featuredItems = PROPERTIES_DATA.filter(p => p.featured).slice(0, 6);
    homeFeaturedGrid.innerHTML = featuredItems.map(p => createPropertyCardHtml(p)).join('');
  }

  // Live humanized time-of-day greeting on Hero
  const heroLiveGreeting = document.getElementById('heroLiveGreeting');
  if (heroLiveGreeting) {
    const hour = new Date().getHours();
    let timeGreeting = 'Hello!';
    if (hour < 12) {
      timeGreeting = 'Good morning!';
    } else if (hour < 17) {
      timeGreeting = 'Good afternoon!';
    } else {
      timeGreeting = 'Good evening!';
    }
    heroLiveGreeting.textContent = `${timeGreeting} Ready to find a home you truly love?`;
  }

  const heroSearchForm = document.getElementById('heroSearchForm');
  if (heroSearchForm) {
    let activeMode = 'buy'; // default

    const tabBuyBtn = document.getElementById('tabBuy');
    const tabRentBtn = document.getElementById('tabRent');

    if (tabBuyBtn && tabRentBtn) {
      tabBuyBtn.addEventListener('click', () => {
        activeMode = 'buy';
        tabBuyBtn.classList.add('active');
        tabRentBtn.classList.remove('active');
        const minP = document.getElementById('searchMinPrice');
        const maxP = document.getElementById('searchMaxPrice');
        if (minP) minP.placeholder = 'Min ₹ (e.g. 5000000)';
        if (maxP) maxP.placeholder = 'Max ₹ (e.g. 35000000)';
      });

      tabRentBtn.addEventListener('click', () => {
        activeMode = 'rent';
        tabRentBtn.classList.add('active');
        tabBuyBtn.classList.remove('active');
        const minP = document.getElementById('searchMinPrice');
        const maxP = document.getElementById('searchMaxPrice');
        if (minP) minP.placeholder = 'Min ₹ (e.g. 15000)';
        if (maxP) maxP.placeholder = 'Max ₹ (e.g. 80000)';
      });
    }

    heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const location = document.getElementById('searchLocation') ? document.getElementById('searchLocation').value : '';
      const type = document.getElementById('searchType') ? document.getElementById('searchType').value : '';
      const minPrice = document.getElementById('searchMinPrice') ? document.getElementById('searchMinPrice').value : '';
      const maxPrice = document.getElementById('searchMaxPrice') ? document.getElementById('searchMaxPrice').value : '';

      if (DreamHomeSecurity.isSqlInjection(location) || DreamHomeSecurity.isSqlInjection(type) ||
          DreamHomeSecurity.isSqlInjection(minPrice) || DreamHomeSecurity.isSqlInjection(maxPrice)) {
        DreamHomeSecurity.logSecurityEvent('Hero Search Form', { location, type, minPrice, maxPrice });
        alert('Security Warning: Unauthorized SQL injection syntax detected in search filters. Query blocked.');
        return;
      }

      const params = new URLSearchParams();
      if (location && location !== 'all') params.append('location', location);
      if (type && type !== 'all') params.append('type', type);
      if (minPrice) params.append('minPrice', minPrice);
      if (maxPrice) params.append('maxPrice', maxPrice);

      const targetPage = activeMode === 'rent' ? 'rent.html' : 'buy.html';
      window.location.href = `${targetPage}?${params.toString()}`;
    });
  }

  /* ==========================================================================
     4. BUY PROPERTIES PAGE FILTERING & SORTING (`buy.html`)
     ========================================================================== */
  const buyListingGrid = document.getElementById('buyListingGrid');
  const buyFilterForm = document.getElementById('buyFilterForm');

  if (buyListingGrid && buyFilterForm && typeof PROPERTIES_DATA !== 'undefined') {
    const buyProperties = PROPERTIES_DATA.filter(p => p.category === 'buy');

    const keywordInput = document.getElementById('buyKeyword');
    const locationSelect = document.getElementById('buyLocation');
    const typeSelect = document.getElementById('buyType');
    const minPriceInput = document.getElementById('buyMinPrice');
    const maxPriceInput = document.getElementById('buyMaxPrice');
    const bedsSelect = document.getElementById('buyBeds');
    const sortSelect = document.getElementById('buySort');
    const resultsCountEl = document.getElementById('buyResultsCount');
    const noResultsBox = document.getElementById('buyNoResults');
    const resetFiltersBtn = document.getElementById('resetBuyFilters');
    const resetEmptyBtn = document.getElementById('resetEmptyBuyBtn');

    // Parse URL query params and filter out SQL injection attempts
    const urlParams = new URLSearchParams(window.location.search);
    ['location', 'type', 'minPrice', 'maxPrice', 'keyword'].forEach(key => {
      if (urlParams.has(key)) {
        const rawVal = urlParams.get(key);
        if (DreamHomeSecurity.isSqlInjection(rawVal)) {
          DreamHomeSecurity.logSecurityEvent(`URL Parameter [${key}]`, rawVal);
          urlParams.delete(key);
        }
      }
    });

    if (urlParams.has('location') && locationSelect) locationSelect.value = urlParams.get('location');
    if (urlParams.has('type') && typeSelect) typeSelect.value = urlParams.get('type');
    if (urlParams.has('minPrice') && minPriceInput) minPriceInput.value = urlParams.get('minPrice');
    if (urlParams.has('maxPrice') && maxPriceInput) maxPriceInput.value = urlParams.get('maxPrice');
    if (urlParams.has('keyword') && keywordInput) keywordInput.value = urlParams.get('keyword');

    function applyBuyFilters() {
      const rawKw = keywordInput ? keywordInput.value.trim() : '';
      if (DreamHomeSecurity.isSqlInjection(rawKw)) {
        DreamHomeSecurity.logSecurityEvent('Buy Keyword Search', rawKw);
        if (resultsCountEl) {
          resultsCountEl.innerHTML = `<span class="text-error">⚠️ Security Alert: Unauthorized SQL injection syntax detected in keyword. Query blocked.</span>`;
        }
        buyListingGrid.innerHTML = '';
        if (noResultsBox) noResultsBox.style.display = 'block';
        return;
      }
      const kw = rawKw.toLowerCase();
      const loc = locationSelect ? locationSelect.value : 'all';
      const type = typeSelect ? typeSelect.value : 'all';
      const minP = minPriceInput && minPriceInput.value ? parseFloat(minPriceInput.value) : 0;
      const maxP = maxPriceInput && maxPriceInput.value ? parseFloat(maxPriceInput.value) : Infinity;
      const beds = bedsSelect ? bedsSelect.value : 'all';
      const sort = sortSelect ? sortSelect.value : 'default';

      let results = buyProperties.filter(prop => {
        // Keyword
        if (kw) {
          const matchTitle = prop.title.toLowerCase().includes(kw);
          const matchLoc = prop.location.toLowerCase().includes(kw);
          const matchType = prop.type.toLowerCase().includes(kw);
          if (!matchTitle && !matchLoc && !matchType) return false;
        }

        // Location
        if (loc !== 'all' && !prop.location.toLowerCase().includes(loc.toLowerCase()) && !prop.city.toLowerCase().includes(loc.toLowerCase())) {
          return false;
        }

        // Type
        if (type !== 'all' && prop.type.toLowerCase() !== type.toLowerCase()) {
          return false;
        }

        // Price
        if (prop.price < minP || prop.price > maxP) {
          return false;
        }

        // Bedrooms
        if (beds !== 'all') {
          const minB = parseInt(beds, 10);
          if (prop.beds < minB) return false;
        }

        return true;
      });

      // Sorting
      if (sort === 'price-asc') {
        results.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc') {
        results.sort((a, b) => b.price - a.price);
      } else if (sort === 'area-desc') {
        results.sort((a, b) => b.area - a.area);
      }

      // Render cards
      if (results.length > 0) {
        buyListingGrid.innerHTML = results.map(p => createPropertyCardHtml(p)).join('');
        if (noResultsBox) noResultsBox.classList.remove('visible');
      } else {
        buyListingGrid.innerHTML = '';
        if (noResultsBox) noResultsBox.classList.add('visible');
      }

      if (resultsCountEl) {
        resultsCountEl.innerHTML = `Showing <strong>${results.length}</strong> of <strong>${buyProperties.length}</strong> properties for sale`;
      }
    }

    function resetBuy() {
      if (buyFilterForm) buyFilterForm.reset();
      if (sortSelect) sortSelect.value = 'default';
      applyBuyFilters();
    }

    buyFilterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      applyBuyFilters();
    });

    if (keywordInput) keywordInput.addEventListener('input', applyBuyFilters);
    if (locationSelect) locationSelect.addEventListener('change', applyBuyFilters);
    if (typeSelect) typeSelect.addEventListener('change', applyBuyFilters);
    if (minPriceInput) minPriceInput.addEventListener('input', applyBuyFilters);
    if (maxPriceInput) maxPriceInput.addEventListener('input', applyBuyFilters);
    if (bedsSelect) bedsSelect.addEventListener('change', applyBuyFilters);
    if (sortSelect) sortSelect.addEventListener('change', applyBuyFilters);
    if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetBuy);
    if (resetEmptyBtn) resetEmptyBtn.addEventListener('click', resetBuy);

    applyBuyFilters();
  }

  /* ==========================================================================
     5. RENT PROPERTIES PAGE FILTERING & SORTING (`rent.html`)
     ========================================================================== */
  const rentListingGrid = document.getElementById('rentListingGrid');
  const rentFilterForm = document.getElementById('rentFilterForm');

  if (rentListingGrid && rentFilterForm && typeof PROPERTIES_DATA !== 'undefined') {
    const rentProperties = PROPERTIES_DATA.filter(p => p.category === 'rent');

    const keywordInput = document.getElementById('rentKeyword');
    const locationSelect = document.getElementById('rentLocation');
    const typeSelect = document.getElementById('rentType');
    const maxRentInput = document.getElementById('rentMaxPrice');
    const bedsSelect = document.getElementById('rentBeds');
    const sortSelect = document.getElementById('rentSort');
    const resultsCountEl = document.getElementById('rentResultsCount');
    const noResultsBox = document.getElementById('rentNoResults');
    const resetFiltersBtn = document.getElementById('resetRentFilters');
    const resetEmptyBtn = document.getElementById('resetEmptyRentBtn');

    // Parse URL query params and filter out SQL injection attempts
    const urlParams = new URLSearchParams(window.location.search);
    ['location', 'type', 'maxPrice', 'keyword'].forEach(key => {
      if (urlParams.has(key)) {
        const rawVal = urlParams.get(key);
        if (DreamHomeSecurity.isSqlInjection(rawVal)) {
          DreamHomeSecurity.logSecurityEvent(`URL Parameter [${key}]`, rawVal);
          urlParams.delete(key);
        }
      }
    });

    if (urlParams.has('location') && locationSelect) locationSelect.value = urlParams.get('location');
    if (urlParams.has('type') && typeSelect) typeSelect.value = urlParams.get('type');
    if (urlParams.has('maxPrice') && maxRentInput) maxRentInput.value = urlParams.get('maxPrice');
    if (urlParams.has('keyword') && keywordInput) keywordInput.value = urlParams.get('keyword');

    function applyRentFilters() {
      const rawKw = keywordInput ? keywordInput.value.trim() : '';
      if (DreamHomeSecurity.isSqlInjection(rawKw)) {
        DreamHomeSecurity.logSecurityEvent('Rent Keyword Search', rawKw);
        if (resultsCountEl) {
          resultsCountEl.innerHTML = `<span class="text-error">⚠️ Security Alert: Unauthorized SQL injection syntax detected in keyword. Query blocked.</span>`;
        }
        rentListingGrid.innerHTML = '';
        if (noResultsBox) noResultsBox.classList.add('visible');
        return;
      }
      const kw = rawKw.toLowerCase();
      const loc = locationSelect ? locationSelect.value : 'all';
      const type = typeSelect ? typeSelect.value : 'all';
      const maxR = maxRentInput && maxRentInput.value ? parseFloat(maxRentInput.value) : Infinity;
      const beds = bedsSelect ? bedsSelect.value : 'all';
      const sort = sortSelect ? sortSelect.value : 'default';

      let results = rentProperties.filter(prop => {
        // Keyword
        if (kw) {
          const matchTitle = prop.title.toLowerCase().includes(kw);
          const matchLoc = prop.location.toLowerCase().includes(kw);
          const matchType = prop.type.toLowerCase().includes(kw);
          if (!matchTitle && !matchLoc && !matchType) return false;
        }

        // Location
        if (loc !== 'all' && !prop.location.toLowerCase().includes(loc.toLowerCase()) && !prop.city.toLowerCase().includes(loc.toLowerCase())) {
          return false;
        }

        // Type
        if (type !== 'all' && prop.type.toLowerCase() !== type.toLowerCase()) {
          return false;
        }

        // Monthly rent price
        if (prop.price > maxR) {
          return false;
        }

        // Bedrooms
        if (beds !== 'all') {
          const minB = parseInt(beds, 10);
          if (prop.beds < minB) return false;
        }

        return true;
      });

      // Sorting
      if (sort === 'price-asc') {
        results.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc') {
        results.sort((a, b) => b.price - a.price);
      } else if (sort === 'area-desc') {
        results.sort((a, b) => b.area - a.area);
      }

      // Render cards
      if (results.length > 0) {
        rentListingGrid.innerHTML = results.map(p => createPropertyCardHtml(p)).join('');
        if (noResultsBox) noResultsBox.classList.remove('visible');
      } else {
        rentListingGrid.innerHTML = '';
        if (noResultsBox) noResultsBox.classList.add('visible');
      }

      if (resultsCountEl) {
        resultsCountEl.innerHTML = `Showing <strong>${results.length}</strong> of <strong>${rentProperties.length}</strong> rental homes`;
      }
    }

    function resetRent() {
      if (rentFilterForm) rentFilterForm.reset();
      if (sortSelect) sortSelect.value = 'default';
      applyRentFilters();
    }

    rentFilterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      applyRentFilters();
    });

    if (keywordInput) keywordInput.addEventListener('input', applyRentFilters);
    if (locationSelect) locationSelect.addEventListener('change', applyRentFilters);
    if (typeSelect) typeSelect.addEventListener('change', applyRentFilters);
    if (maxRentInput) maxRentInput.addEventListener('input', applyRentFilters);
    if (bedsSelect) bedsSelect.addEventListener('change', applyRentFilters);
    if (sortSelect) sortSelect.addEventListener('change', applyRentFilters);
    if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetRent);
    if (resetEmptyBtn) resetEmptyBtn.addEventListener('click', resetRent);

    applyRentFilters();
  }

  /* ==========================================================================
     6. PROPERTY DETAILS PAGE DYNAMIC POPULATION (`property-details.html`)
     ========================================================================== */
  const detailsContainer = document.getElementById('propertyDetailsContainer');
  if (detailsContainer && typeof PROPERTIES_DATA !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search);
    const hasExplicitId = urlParams.has('id');
    let propId = urlParams.get('id') || 'buy-1';

    if (DreamHomeSecurity.isSqlInjection(propId)) {
      DreamHomeSecurity.logSecurityEvent('Property Details ID', propId);
      propId = 'buy-1';
    }

    const matchedProperty = PROPERTIES_DATA.find(p => String(p.id).toLowerCase() === String(propId).toLowerCase());

    if (hasExplicitId && !matchedProperty) {
      document.title = 'Property Not Found | Dream Home';
      const breadcrumbTitle = document.getElementById('breadcrumbTitle');
      if (breadcrumbTitle) breadcrumbTitle.textContent = 'Property Not Found';

      detailsContainer.innerHTML = `
        <div class="container not-found-wrap">
          <div class="empty-state-card">
            <div class="empty-state-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            <h2>Property Listing Not Found</h2>
            <p>We could not locate the listing matching reference "<strong>${DreamHomeSecurity.escapeHtml(propId)}</strong>". It may have been sold, leased, or archived.</p>
            <div class="not-found-actions">
              <a href="properties.html" class="btn btn-primary">Browse All Properties</a>
              <a href="buy.html" class="btn btn-secondary">Explore Buy Listings</a>
              <a href="rent.html" class="btn btn-outline">Explore Rental Homes</a>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const property = matchedProperty || PROPERTIES_DATA[0];

    // Meta & Title
    document.title = `${property.title} | Dream Home`;
    const breadcrumbTitle = document.getElementById('breadcrumbTitle');
    if (breadcrumbTitle) breadcrumbTitle.textContent = property.title;

    const titleEl = document.getElementById('detailTitle');
    if (titleEl) titleEl.textContent = property.title;

    const priceEl = document.getElementById('detailPrice');
    if (priceEl) priceEl.textContent = property.priceFormatted;

    const locationEl = document.getElementById('detailLocation');
    if (locationEl) locationEl.textContent = property.location;

    const badgeCategory = document.getElementById('detailBadgeCategory');
    if (badgeCategory) {
      badgeCategory.textContent = property.category === 'rent' ? 'For Rent' : 'For Sale';
      badgeCategory.className = `badge ${property.category === 'rent' ? 'badge-rent' : 'badge-sale'}`;
    }

    const badgeType = document.getElementById('detailBadgeType');
    if (badgeType) badgeType.textContent = property.type;

    const descEl = document.getElementById('detailDescription');
    if (descEl) descEl.textContent = property.description;

    // Specs
    const specBeds = document.getElementById('specBeds');
    if (specBeds) specBeds.textContent = property.beds;

    const specBaths = document.getElementById('specBaths');
    if (specBaths) specBaths.textContent = property.baths;

    const specArea = document.getElementById('specArea');
    if (specArea) specArea.textContent = `${property.area.toLocaleString()} sqft`;

    const specParking = document.getElementById('specParking');
    if (specParking) specParking.textContent = `${property.parking} Slots`;

    const specFurnishing = document.getElementById('specFurnishing');
    if (specFurnishing) specFurnishing.textContent = property.furnishing;

    const specYear = document.getElementById('specYear');
    if (specYear) specYear.textContent = property.year;

    // Main Image & Interactive Thumbnails
    const mainImg = document.getElementById('mainGalleryImg');
    if (mainImg) {
      mainImg.src = property.image;
      mainImg.alt = property.title;
    }

    const thumbsContainer = document.getElementById('galleryThumbs');
    if (thumbsContainer && property.gallery) {
      thumbsContainer.innerHTML = property.gallery.map((src, idx) => `
        <div class="thumb-item ${idx === 0 ? 'active' : ''}" data-src="${src}">
          <img src="${src}" alt="${property.title} preview ${idx + 1}" loading="lazy">
        </div>
      `).join('');

      thumbsContainer.querySelectorAll('.thumb-item').forEach(thumb => {
        thumb.addEventListener('click', function() {
          thumbsContainer.querySelectorAll('.thumb-item').forEach(t => t.classList.remove('active'));
          this.classList.add('active');
          const newSrc = this.getAttribute('data-src');
          if (mainImg) {
            mainImg.classList.add('img-fading');
            setTimeout(() => {
              mainImg.src = newSrc;
              mainImg.classList.remove('img-fading');
            }, 150);
          }
        });
      });
    }

    // Amenities
    const amenitiesContainer = document.getElementById('amenitiesList');
    if (amenitiesContainer && property.amenities) {
      amenitiesContainer.innerHTML = property.amenities.map(item => `
        <div class="amenity-item">
          <svg class="amenity-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          <span>${item}</span>
        </div>
      `).join('');
    }

    // Agent Details
    const agentName = document.getElementById('agentName');
    if (agentName) agentName.textContent = property.agent.name;

    const agentRole = document.getElementById('agentRole');
    if (agentRole) agentRole.textContent = property.agent.role;

    const agentImg = document.getElementById('agentImg');
    if (agentImg) agentImg.src = property.agent.image;

    const agentPhoneLink = document.getElementById('agentPhoneLink');
    if (agentPhoneLink) agentPhoneLink.href = `tel:${property.agent.phone.replace(/[^0-9+]/g, '')}`;

    const agentWhatsappLink = document.getElementById('agentWhatsappLink');
    if (agentWhatsappLink) agentWhatsappLink.href = `https://wa.me/${property.agent.phone.replace(/[^0-9]/g, '')}?text=Hello, I am interested in ${encodeURIComponent(property.title)}`;

    const agentQuote = document.getElementById('agentQuote');
    if (agentQuote && property.agent && property.agent.note) {
      agentQuote.textContent = `“${property.agent.note}”`;
    }

    // Related Properties
    const relatedGrid = document.getElementById('relatedPropertiesGrid');
    if (relatedGrid) {
      const related = PROPERTIES_DATA
        .filter(p => p.id !== property.id && p.category === property.category)
        .slice(0, 3);
      relatedGrid.innerHTML = related.map(p => createPropertyCardHtml(p)).join('');
    }

    // Agent Enquiry Form Client-Side Validation
    const detailEnquiryForm = document.getElementById('detailEnquiryForm');
    const enquiryFeedback = document.getElementById('enquiryFeedback');

    if (detailEnquiryForm && enquiryFeedback) {
      detailEnquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('enqName').value.trim();
        const email = document.getElementById('enqEmail').value.trim();
        const phone = document.getElementById('enqPhone').value.trim();

        if (!name || !email || !phone) {
          enquiryFeedback.textContent = 'Please provide your name, valid email, and phone number.';
          enquiryFeedback.className = 'form-feedback error';
          return;
        }

        if (DreamHomeSecurity.isSqlInjection(name) || DreamHomeSecurity.isSqlInjection(email) || DreamHomeSecurity.isSqlInjection(phone)) {
          DreamHomeSecurity.logSecurityEvent('Agent Enquiry Form', { name, email, phone });
          enquiryFeedback.textContent = '⚠️ Security Warning: Unauthorized SQL injection syntax detected. Transmission blocked.';
          enquiryFeedback.className = 'form-feedback security-alert';
          return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          enquiryFeedback.textContent = 'Please enter a valid email address.';
          enquiryFeedback.className = 'form-feedback error';
          return;
        }

        enquiryFeedback.innerHTML = `
          <strong>✓ Enquiry Sent Successfully!</strong><br>
          Thank you, ${DreamHomeSecurity.escapeHtml(name)}. Our assigned property consultant, ${DreamHomeSecurity.escapeHtml(property.agent.name)}, will call you at ${DreamHomeSecurity.escapeHtml(phone)} regarding <em>${DreamHomeSecurity.escapeHtml(property.title)}</em>.<br>
          <small class="demo-notice">(Demo Notice: All form confirmations run client-side. Real enquiries require server-side integration.)</small>
        `;
        enquiryFeedback.className = 'form-feedback success';
        detailEnquiryForm.reset();
      });
    }
  }

  /* ==========================================================================
     7. CONTACT FORM VALIDATION (`contact.html`)
     ========================================================================== */
  const contactForm = document.getElementById('contactForm');
  const contactFeedback = document.getElementById('contactFeedback');

  if (contactForm && contactFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const message = document.getElementById('contactMessage').value.trim();

      if (!name || !email || !phone || !subject || !message) {
        contactFeedback.textContent = 'Please complete all required fields.';
        contactFeedback.className = 'form-feedback error';
        return;
      }

      if (DreamHomeSecurity.isSqlInjection(name) || DreamHomeSecurity.isSqlInjection(email) ||
          DreamHomeSecurity.isSqlInjection(phone) || DreamHomeSecurity.isSqlInjection(subject) ||
          DreamHomeSecurity.isSqlInjection(message)) {
        DreamHomeSecurity.logSecurityEvent('Contact Form', { name, email, phone, subject });
        contactFeedback.textContent = '⚠️ Security Warning: Unauthorized SQL injection syntax detected in inquiry. Request blocked by Dream Home Security.';
        contactFeedback.className = 'form-feedback security-alert';
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        contactFeedback.textContent = 'Please enter a valid email address.';
        contactFeedback.className = 'form-feedback error';
        return;
      }

      contactFeedback.innerHTML = `
        <strong>✓ Message Delivered Successfully!</strong><br>
        Thank you, ${DreamHomeSecurity.escapeHtml(name)}. Your inquiry regarding "${DreamHomeSecurity.escapeHtml(subject)}" has been received. Our Bengaluru team will contact you within 24 hours at ${DreamHomeSecurity.escapeHtml(email)}.<br>
        <small class="demo-notice">(Demo Notice: This is a front-end client demonstration. Live email dispatch requires backend integration.)</small>
      `;
      contactFeedback.className = 'form-feedback success';
      contactForm.reset();
    });
  }

  /* ==========================================================================
     8. FOOTER NEWSLETTER SUBSCRIPTION
     ========================================================================== */
  const footerNewsletterForm = document.getElementById('footerNewsletterForm');
  if (footerNewsletterForm) {
    footerNewsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmailInput');
      const feedbackEl = document.getElementById('newsletterFeedback');
      const submitBtn = document.getElementById('newsletterSubmitBtn');

      if (!emailInput || !feedbackEl) return;
      const email = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (DreamHomeSecurity.isSqlInjection(email)) {
        DreamHomeSecurity.logSecurityEvent('Footer Newsletter', email);
        feedbackEl.textContent = '⚠️ Security Alert: Unauthorized syntax detected.';
        feedbackEl.className = 'newsletter-msg active text-error';
        return;
      }

      if (!emailRegex.test(email)) {
        feedbackEl.textContent = 'Please enter a valid email address.';
        feedbackEl.className = 'newsletter-msg active text-error';
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Subscribing...';
      }

      setTimeout(() => {
        feedbackEl.textContent = '✓ Subscribed to Dream Home Luxury Digest!';
        feedbackEl.className = 'newsletter-msg active text-success';
        emailInput.value = '';

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Subscribed!';
          setTimeout(() => {
            submitBtn.textContent = 'Subscribe';
          }, 3000);
        }

        setTimeout(() => {
          feedbackEl.classList.remove('active');
        }, 5000);
      }, 500);
    });
  }

  /* ==========================================================================
     9. BACK TO TOP BUTTON
     ========================================================================== */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 350) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     10. PROPERTIES PORTFOLIO PAGE (`properties.html`)
     ========================================================================== */
  const propertiesListingGrid = document.getElementById('propertiesListingGrid');
  const propertyFilterForm = document.getElementById('propertyFilterForm');

  if (propertiesListingGrid && typeof PROPERTIES_DATA !== 'undefined') {
    const keywordInput = document.getElementById('filterKeyword');
    const locationSelect = document.getElementById('filterLocation');
    const typeSelect = document.getElementById('filterType');
    const minPriceInput = document.getElementById('filterMinPrice');
    const maxPriceInput = document.getElementById('filterMaxPrice');
    const bedsSelect = document.getElementById('filterBeds');
    const sortSelect = document.getElementById('filterSort');
    const resultsCountEl = document.getElementById('resultsCount');
    const noResultsBox = document.getElementById('noResultsBox');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    const resetEmptyBtn = document.getElementById('resetEmptyBtn');

    // Parse URL query params and filter out SQL injection attempts
    const urlParams = new URLSearchParams(window.location.search);
    ['location', 'type', 'minPrice', 'maxPrice', 'keyword'].forEach(key => {
      if (urlParams.has(key)) {
        const rawVal = urlParams.get(key);
        if (DreamHomeSecurity.isSqlInjection(rawVal)) {
          DreamHomeSecurity.logSecurityEvent(`URL Parameter [${key}]`, rawVal);
          urlParams.delete(key);
        }
      }
    });

    if (urlParams.has('location') && locationSelect) locationSelect.value = urlParams.get('location');
    if (urlParams.has('type') && typeSelect) typeSelect.value = urlParams.get('type');
    if (urlParams.has('minPrice') && minPriceInput) minPriceInput.value = urlParams.get('minPrice');
    if (urlParams.has('maxPrice') && maxPriceInput) maxPriceInput.value = urlParams.get('maxPrice');
    if (urlParams.has('keyword') && keywordInput) keywordInput.value = urlParams.get('keyword');

    function applyPropertiesFilters() {
      const rawKw = keywordInput ? keywordInput.value.trim() : '';
      if (DreamHomeSecurity.isSqlInjection(rawKw)) {
        DreamHomeSecurity.logSecurityEvent('Properties Portfolio Keyword', rawKw);
        if (resultsCountEl) {
          resultsCountEl.innerHTML = `<span class="text-error">⚠️ Security Alert: Unauthorized SQL injection syntax detected in keyword. Query blocked.</span>`;
        }
        propertiesListingGrid.innerHTML = '';
        if (noResultsBox) noResultsBox.style.display = 'block';
        return;
      }
      const kw = rawKw.toLowerCase();
      const loc = locationSelect ? locationSelect.value : 'all';
      const type = typeSelect ? typeSelect.value : 'all';
      const minP = minPriceInput && minPriceInput.value ? parseFloat(minPriceInput.value) : 0;
      const maxP = maxPriceInput && maxPriceInput.value ? parseFloat(maxPriceInput.value) : Infinity;
      const beds = bedsSelect ? bedsSelect.value : 'all';
      const sort = sortSelect ? sortSelect.value : 'default';

      let results = PROPERTIES_DATA.filter(prop => {
        if (kw) {
          const matchTitle = prop.title.toLowerCase().includes(kw);
          const matchLoc = prop.location.toLowerCase().includes(kw);
          const matchType = prop.type.toLowerCase().includes(kw);
          if (!matchTitle && !matchLoc && !matchType) return false;
        }

        if (loc !== 'all' && !prop.location.toLowerCase().includes(loc.toLowerCase()) && !prop.city.toLowerCase().includes(loc.toLowerCase())) {
          return false;
        }

        if (type !== 'all' && prop.type.toLowerCase() !== type.toLowerCase()) {
          return false;
        }

        if (prop.price < minP || prop.price > maxP) {
          return false;
        }

        if (beds !== 'all') {
          const minB = parseInt(beds, 10);
          if (prop.beds < minB) return false;
        }

        return true;
      });

      if (sort === 'price-asc') {
        results.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-desc') {
        results.sort((a, b) => b.price - a.price);
      } else if (sort === 'area-desc') {
        results.sort((a, b) => b.area - a.area);
      } else if (sort === 'newest') {
        results.sort((a, b) => (b.year || 0) - (a.year || 0));
      }

      if (results.length > 0) {
        propertiesListingGrid.innerHTML = results.map(p => createPropertyCardHtml(p)).join('');
        if (noResultsBox) noResultsBox.style.display = 'none';
      } else {
        propertiesListingGrid.innerHTML = '';
        if (noResultsBox) noResultsBox.style.display = 'block';
      }

      if (resultsCountEl) {
        resultsCountEl.innerHTML = `Showing <strong>${results.length}</strong> of <strong>${PROPERTIES_DATA.length}</strong> properties`;
      }
    }

    function resetPropertiesFilters() {
      if (propertyFilterForm) propertyFilterForm.reset();
      if (sortSelect) sortSelect.value = 'default';
      applyPropertiesFilters();
    }

    if (propertyFilterForm) {
      propertyFilterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        applyPropertiesFilters();
      });
    }

    if (keywordInput) keywordInput.addEventListener('input', applyPropertiesFilters);
    if (locationSelect) locationSelect.addEventListener('change', applyPropertiesFilters);
    if (typeSelect) typeSelect.addEventListener('change', applyPropertiesFilters);
    if (minPriceInput) minPriceInput.addEventListener('input', applyPropertiesFilters);
    if (maxPriceInput) maxPriceInput.addEventListener('input', applyPropertiesFilters);
    if (bedsSelect) bedsSelect.addEventListener('change', applyPropertiesFilters);
    if (sortSelect) sortSelect.addEventListener('change', applyPropertiesFilters);
    if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetPropertiesFilters);
    if (resetEmptyBtn) resetEmptyBtn.addEventListener('click', resetPropertiesFilters);

    applyPropertiesFilters();
  }


});
