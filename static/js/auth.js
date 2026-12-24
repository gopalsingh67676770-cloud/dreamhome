/**
 * DREAM HOME - AUTHENTICATION & USER PROFILE ENGINE
 * Pure Vanilla JavaScript (ES6+)
 * Client-Side Demo Authentication with Strict Validation & SQL Injection Defense
 */

(function () {
  'use strict';

  /* ==========================================================================
     1. DEMO CREDENTIAL STORE & REPOSITORY
     ========================================================================== */
  const DEFAULT_DEMO_USERS = [
    {
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      password: 'Password@123',
      phone: '+91 98450 12345',
      role: 'Homebuyer / Looking to Purchase',
      joined: 'January 2026'
    },
    {
      name: 'Siddharth Mehta',
      email: 'siddharth.m@example.com',
      password: 'Password@123',
      phone: '+91 98201 54321',
      role: 'Executive Tenant / Leasing',
      joined: 'March 2026'
    }
  ];

  const STORAGE_KEYS = {
    CURRENT_USER: 'dreamHomeCurrentUser',
    REGISTERED_USERS: 'dreamHomeRegisteredUsers',
    REMEMBER_EMAIL: 'dreamHomeRememberEmail'
  };

  function getRegisteredUsers() {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEYS.REGISTERED_USERS);
      return stored ? JSON.parse(stored) : DEFAULT_DEMO_USERS;
    } catch (e) {
      return DEFAULT_DEMO_USERS;
    }
  }

  function saveRegisteredUser(newUser) {
    try {
      const users = getRegisteredUsers();
      users.push(newUser);
      sessionStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(users));
    } catch (e) {
      console.warn('Could not save user to session storage', e);
    }
  }

  function getCurrentUser() {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEYS.CURRENT_USER);
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  }

  function setCurrentUser(user) {
    try {
      sessionStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } catch (e) {
      console.warn('Could not set current user in session storage', e);
    }
  }

  function clearCurrentUser() {
    try {
      sessionStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    } catch (e) {
      console.warn('Could not clear user session', e);
    }
  }

  // Security helper
  function checkSqlInjection(val) {
    if (window.DreamHomeSecurity && typeof window.DreamHomeSecurity.isSqlInjection === 'function') {
      return window.DreamHomeSecurity.isSqlInjection(val);
    }
    const sig = /(\b(SELECT|UNION|INSERT|UPDATE|DELETE|DROP|ALTER|TRUNCATE|EXEC)\b)|(;|\/\*|\*\/|--|#|@@)/i;
    return sig.test(String(val || ''));
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /* ==========================================================================
     2. GLOBAL NAVIGATION BAR STATE SYNCHRONIZATION
     ========================================================================== */
  function updateNavAuthState() {
    const authContainers = document.querySelectorAll('.nav-auth-container, #navAuthContainer');
    const user = getCurrentUser();

    // 1. Update Desktop Header Auth Containers
    authContainers.forEach(container => {
      if (user) {
        const initials = user.name
          .split(' ')
          .map(n => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2);

        container.innerHTML = `
          <div class="nav-auth-wrap">
            <a href="profile.html" class="nav-user-pill" title="View Profile">
              <span class="nav-user-avatar-sm">${escapeHtml(initials)}</span>
              <span>${escapeHtml(user.name.split(' ')[0])}</span>
            </a>
            <button type="button" class="nav-logout-btn" id="globalNavLogoutBtn" title="Log Out">Log Out</button>
          </div>
        `;
      } else {
        container.innerHTML = `
          <a href="login.html" class="btn btn-primary btn-sm">Login / Sign Up</a>
        `;
      }
    });

    // 2. Update or Inject Mobile Drawer Auth Item
    const navMenu = document.getElementById('navLinks') || document.getElementById('navMenu');
    if (navMenu) {
      let mobileAuthItem = document.getElementById('mobileNavAuthItem');
      if (!mobileAuthItem) {
        mobileAuthItem = document.createElement('li');
        mobileAuthItem.id = 'mobileNavAuthItem';
        mobileAuthItem.className = 'mobile-nav-auth-item';
        navMenu.appendChild(mobileAuthItem);
      }

      if (user) {
        const initials = user.name
          .split(' ')
          .map(n => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2);

        mobileAuthItem.innerHTML = `
          <div class="mobile-auth-user-card">
            <div class="mobile-auth-user-header">
              <div class="mobile-auth-avatar">${escapeHtml(initials)}</div>
              <div class="mobile-auth-user-info">
                <span class="mobile-auth-name">${escapeHtml(user.name)}</span>
                <span class="mobile-auth-email">${escapeHtml(user.email)}</span>
              </div>
            </div>
            <div class="mobile-auth-actions">
              <a href="profile.html" class="btn btn-secondary btn-sm">My Profile</a>
              <button type="button" class="btn btn-outline btn-sm mobile-nav-logout-btn">Log Out</button>
            </div>
          </div>
        `;
      } else {
        mobileAuthItem.innerHTML = `
          <a href="login.html" class="btn btn-primary btn-block">Login / Sign Up</a>
        `;
      }
    }

    // 3. Attach logout click listeners (desktop & mobile)
    document.querySelectorAll('#globalNavLogoutBtn, .mobile-nav-logout-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        clearCurrentUser();
        window.location.href = 'login.html?logged_out=1';
      });
    });
  }

  /* ==========================================================================
     3. PASSWORD VISIBILITY TOGGLE HELPER
     ========================================================================== */
  function initPasswordToggles() {
    const toggles = document.querySelectorAll('.password-toggle-btn');
    toggles.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const input = document.getElementById(targetId);
        if (!input) return;

        const isPassword = input.getAttribute('type') === 'password';
        input.setAttribute('type', isPassword ? 'text' : 'password');
        btn.setAttribute('aria-pressed', isPassword ? 'true' : 'false');

        // Toggle icon SVG
        if (isPassword) {
          // Eye Off
          btn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
              <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
              <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
              <line x1="2" y1="2" x2="22" y2="22"/>
            </svg>
          `;
        } else {
          // Eye Open
          btn.innerHTML = `
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          `;
        }
      });
    });
  }

  /* ==========================================================================
     4. LOGIN PAGE CONTROLLER (`login.html`)
     ========================================================================== */
  function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const rememberCheckbox = document.getElementById('loginRemember');
    const feedbackBox = document.getElementById('loginFeedback');
    const submitBtn = document.getElementById('loginSubmitBtn');

    // Pre-fill remembered email
    const remembered = localStorage.getItem(STORAGE_KEYS.REMEMBER_EMAIL);
    if (remembered && emailInput) {
      emailInput.value = remembered;
      if (rememberCheckbox) rememberCheckbox.checked = true;
    }

    // Check for query parameters (?logged_out=1 or ?signup=success)
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('logged_out') === '1' && feedbackBox) {
      feedbackBox.textContent = '✓ You have been logged out successfully.';
      feedbackBox.className = 'auth-feedback success active';
    } else if (urlParams.get('signup') === 'success' && feedbackBox) {
      feedbackBox.textContent = '✓ Account registered successfully! Please log in below.';
      feedbackBox.className = 'auth-feedback success active';
    }

    // Demo chip quick-fill listeners
    document.querySelectorAll('.demo-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const email = chip.getAttribute('data-email');
        const pass = chip.getAttribute('data-password');
        if (emailInput && email) emailInput.value = email;
        if (passwordInput && pass) passwordInput.value = pass;
        if (feedbackBox) {
          feedbackBox.textContent = `Demo credentials populated for ${email}`;
          feedbackBox.className = 'auth-feedback success active';
        }
      });
    });

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const email = emailInput ? emailInput.value.trim() : '';
      const password = passwordInput ? passwordInput.value : '';

      // Reset feedback
      feedbackBox.className = 'auth-feedback';
      feedbackBox.textContent = '';

      // Required validation
      if (!email || !password) {
        feedbackBox.textContent = 'Please provide both your email address and password.';
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Security check
      if (checkSqlInjection(email) || checkSqlInjection(password)) {
        feedbackBox.textContent = '⚠️ Security Warning: Unauthorized SQL injection syntax detected. Login attempt blocked.';
        feedbackBox.className = 'auth-feedback security-alert active';
        return;
      }

      // Email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        feedbackBox.textContent = 'Please enter a valid email address (e.g., name@example.com).';
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Find user in registered list
      const allUsers = getRegisteredUsers();
      const matched = allUsers.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      if (!matched) {
        feedbackBox.innerHTML = `
          <strong>Invalid email or password.</strong><br>
          For testing, click one of the quick demo accounts below or create a new account via the Sign-Up link.
        `;
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Success flow
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing in...';
      }

      // Handle remember me
      if (rememberCheckbox && rememberCheckbox.checked) {
        localStorage.setItem(STORAGE_KEYS.REMEMBER_EMAIL, email);
      } else {
        localStorage.removeItem(STORAGE_KEYS.REMEMBER_EMAIL);
      }

      setCurrentUser(matched);

      feedbackBox.innerHTML = `
        <strong>✓ Welcome back, ${escapeHtml(matched.name)}!</strong><br>
        Redirecting to your dashboard...
      `;
      feedbackBox.className = 'auth-feedback success active';

      setTimeout(() => {
        window.location.href = 'profile.html';
      }, 700);
    });

    // Forgot password demo notice
    const forgotLink = document.getElementById('forgotPasswordLink');
    if (forgotLink) {
      forgotLink.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Demo Notice: Password reset verification emails require backend mail server integration. You can use any demo account with password "Password@123".');
      });
    }
  }

  /* ==========================================================================
     5. SIGN-UP PAGE CONTROLLER (`signup.html`)
     ========================================================================== */
  function initSignupPage() {
    const signupForm = document.getElementById('signupForm');
    if (!signupForm) return;

    const nameInput = document.getElementById('signupName');
    const emailInput = document.getElementById('signupEmail');
    const phoneInput = document.getElementById('signupPhone');
    const roleSelect = document.getElementById('signupRole');
    const passInput = document.getElementById('signupPassword');
    const confirmInput = document.getElementById('signupConfirm');
    const termsCheckbox = document.getElementById('signupTerms');
    const feedbackBox = document.getElementById('signupFeedback');
    const submitBtn = document.getElementById('signupSubmitBtn');

    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const role = roleSelect ? roleSelect.value : 'Homebuyer';
      const password = passInput ? passInput.value : '';
      const confirmPassword = confirmInput ? confirmInput.value : '';
      const termsAccepted = termsCheckbox ? termsCheckbox.checked : false;

      // Reset feedback
      feedbackBox.className = 'auth-feedback';
      feedbackBox.textContent = '';

      // Required fields
      if (!name || !email || !phone || !password || !confirmPassword) {
        feedbackBox.textContent = 'Please complete all required registration fields.';
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Security check
      if (checkSqlInjection(name) || checkSqlInjection(email) || checkSqlInjection(phone) || checkSqlInjection(password)) {
        feedbackBox.textContent = '⚠️ Security Warning: Unauthorized SQL injection syntax detected. Registration rejected.';
        feedbackBox.className = 'auth-feedback security-alert active';
        return;
      }

      // Name length
      if (name.length < 2) {
        feedbackBox.textContent = 'Full name must contain at least 2 characters.';
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        feedbackBox.textContent = 'Please provide a valid email address (e.g., name@example.com).';
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Duplicate email check against demo dataset
      const allUsers = getRegisteredUsers();
      const existing = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (existing) {
        feedbackBox.innerHTML = `
          <strong>An account with this email already exists.</strong><br>
          Please use the <a href="login.html" class="auth-switch-link">Login Page</a> or register with another email.
        `;
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Phone validation (10-digit Indian number, with optional +91 prefix)
      const cleanPhone = phone.replace(/[^0-9]/g, '');
      if (cleanPhone.length < 10) {
        feedbackBox.textContent = 'Please provide a valid 10-digit mobile number.';
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Password requirements (min 8 characters)
      if (password.length < 8) {
        feedbackBox.textContent = 'Password must be at least 8 characters in length.';
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Confirm match
      if (password !== confirmPassword) {
        feedbackBox.textContent = 'Passwords do not match. Please re-enter your password.';
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Terms acceptance
      if (!termsAccepted) {
        feedbackBox.textContent = 'You must accept the Terms of Advisory and Privacy Policy to proceed.';
        feedbackBox.className = 'auth-feedback error active';
        return;
      }

      // Form is valid! Register new user in session store
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating Account...';
      }

      const newUser = {
        name: name,
        email: email,
        password: password,
        phone: phone.startsWith('+91') ? phone : `+91 ${phone}`,
        role: role,
        joined: 'Just now'
      };

      saveRegisteredUser(newUser);
      setCurrentUser(newUser);

      feedbackBox.innerHTML = `
        <strong>✓ Account Created Successfully!</strong><br>
        Welcome, ${escapeHtml(name)}. Redirecting to your Dream Home profile...
      `;
      feedbackBox.className = 'auth-feedback success active';

      setTimeout(() => {
        window.location.href = 'profile.html';
      }, 800);
    });
  }

  /* ==========================================================================
     6. PROFILE PAGE CONTROLLER (`profile.html`)
     ========================================================================== */
  function initProfilePage() {
    const profileContainer = document.getElementById('profileContainer');
    if (!profileContainer) return;

    const user = getCurrentUser();

    // Guard: If not logged in, show unauthenticated state
    if (!user) {
      profileContainer.innerHTML = `
        <div class="container not-found-wrap">
          <div class="empty-state-card">
            <div class="empty-state-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="8" r="5"/>
                <path d="M20 21a8 8 0 1 0-16 0"/>
              </svg>
            </div>
            <h2>Member Login Required</h2>
            <p>You need to log in to access your Dream Home profile, view saved properties, and manage consultation requests.</p>
            <div class="not-found-actions">
              <a href="login.html" class="btn btn-primary">Log In to Your Account</a>
              <a href="signup.html" class="btn btn-secondary">Create a New Account</a>
            </div>
          </div>
        </div>
      `;
      return;
    }

    // Populate user profile details
    const nameEl = document.getElementById('profileName');
    if (nameEl) nameEl.textContent = user.name;

    const initialsEl = document.getElementById('profileInitials');
    if (initialsEl) {
      initialsEl.textContent = user.name
        .split(' ')
        .map(n => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
    }

    const emailEl = document.getElementById('profileEmail');
    if (emailEl) emailEl.textContent = user.email;

    const phoneEl = document.getElementById('profilePhone');
    if (phoneEl) phoneEl.textContent = user.phone;

    const roleEl = document.getElementById('profileRole');
    if (roleEl) roleEl.textContent = user.role;

    const joinedEl = document.getElementById('profileJoined');
    if (joinedEl) joinedEl.textContent = user.joined || 'Member';

    // Populate sample shortlisted properties
    const savedGrid = document.getElementById('profileSavedGrid');
    if (savedGrid && typeof PROPERTIES_DATA !== 'undefined') {
      const sampleSaved = PROPERTIES_DATA.slice(0, 3);
      savedGrid.innerHTML = sampleSaved.map(p => `
        <article class="saved-property-mini">
          <img src="${p.image}" alt="${p.title}" class="saved-property-img" loading="lazy">
          <div class="saved-property-body">
            <h4 class="saved-property-title">${p.title}</h4>
            <div class="saved-property-price">${p.priceFormatted}</div>
            <div class="saved-property-loc">${p.location}</div>
            <a href="property-details.html?id=${p.id}" class="btn btn-secondary btn-sm btn-block">View Details</a>
          </div>
        </article>
      `).join('');
    }

    // Working Logout button on profile
    const profileLogoutBtn = document.getElementById('profileLogoutBtn');
    if (profileLogoutBtn) {
      profileLogoutBtn.addEventListener('click', () => {
        clearCurrentUser();
        window.location.href = 'login.html?logged_out=1';
      });
    }
  }

  /* ==========================================================================
     7. INITIALIZATION ON DOM READY
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    updateNavAuthState();
    initPasswordToggles();
    initLoginPage();
    initSignupPage();
    initProfilePage();
  });

  // Expose API on window for external checks
  window.DreamHomeAuth = {
    getCurrentUser,
    setCurrentUser,
    clearCurrentUser,
    getRegisteredUsers
  };

})();
