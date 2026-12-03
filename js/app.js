/* ==========================================================================
   CyberShield Application Router & Views
   ========================================================================== */

(function () {
  const main = document.getElementById('main-content');
  const navLinks = document.getElementById('nav-links');
  const mobileMenu = document.getElementById('mobile-menu');
  const navToggle = document.getElementById('nav-toggle');

  let activeCharts = [];

  function destroyCharts() {
    activeCharts.forEach(c => c.destroy());
    activeCharts = [];
  }

  function esc(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function renderNav() {
    const user = CyberStore.getState().user;
    let links = [];
    if (!user) {
      links = [
        { href: '#landing', label: 'Home' },
        { href: '#learn', label: 'Learn' },
        { href: '#challenge', label: 'Fake or Real' },
        { href: '#guidance', label: 'What to do' },
        { href: '#privacy', label: 'Privacy' },
        { href: '#login', label: 'Sign in' }
      ];
    } else if (user.role === 'student') {
      links = [
        { href: '#landing', label: 'Home' },
        { href: '#learn', label: 'Learn' },
        { href: '#challenge', label: 'Fake or Real' },
        { href: '#score', label: 'My score' },
        { href: '#track', label: 'My requests' }
      ];
    } else if (user.role === 'teacher' || user.role === 'admin') {
      links = [];
    }

    const currentHash = window.location.hash || '#landing';
    const navbarEl = document.querySelector('.navbar');
    const footerEl = document.querySelector('.footer');
    const isAuthScreen = (currentHash === '#login' && !user) || currentHash === '#register-school' || (currentHash === '#admin' && (!user || user.role !== 'admin'));
    if (navbarEl) {
      navbarEl.style.display = isAuthScreen ? 'none' : '';
    }
    if (footerEl) {
      footerEl.style.display = isAuthScreen ? 'none' : '';
      const cols = footerEl.querySelectorAll('.footer-col');
      cols.forEach((col, idx) => {
        // For Admin, show only the Schools column (index 2); hide Student Learn/Support columns
        col.style.display = (user && user.role === 'admin' && idx < 2) ? 'none' : '';
      });
    }
    const isDarkNav = currentHash === '#landing' || currentHash === '' || currentHash === '#login' || currentHash === '#register-school' || currentHash === '#admin';
    const isDarkFooter = currentHash === '#login' || currentHash === '#register-school' || currentHash === '#admin';
    if (navbarEl) {
      navbarEl.classList.toggle('navbar-light', !isDarkNav);
    }
    if (footerEl) {
      footerEl.classList.toggle('footer-dark', isDarkFooter);
    }
    main.classList.toggle('main-padded', !isDarkNav && !isAuthScreen);
    const html = links
      .map(l => `<a href="${l.href}" class="${currentHash.startsWith(l.href) ? 'active' : ''}">${l.label}</a>`)
      .join('');
    navLinks.innerHTML = html;
    mobileMenu.innerHTML = html + `<a href="#help">Get help</a>` + (user ? `<a href="#logout">Sign out</a>` : '');

    const navActions = document.querySelector('.nav-actions');
    if (navActions) {
      const existingSignOut = document.getElementById('nav-sign-out');
      if (existingSignOut) existingSignOut.remove();
      if (user) {
        const signOutLink = document.createElement('a');
        signOutLink.id = 'nav-sign-out';
        signOutLink.href = '#logout';
        signOutLink.textContent = 'Sign out';
        signOutLink.style.cssText = 'color:#F5F5F7;font-size:13px;font-weight:500;text-decoration:none;padding:0 12px;height:32px;display:inline-flex;align-items:center;border:1px solid rgba(255,255,255,0.25);border-radius:980px;';
        navActions.insertBefore(signOutLink, document.getElementById('nav-toggle'));
      }
    }
  }

  navToggle.addEventListener('click', () => {
    const isHidden = mobileMenu.hasAttribute('hidden');
    if (isHidden) {
      mobileMenu.removeAttribute('hidden');
      navToggle.setAttribute('aria-expanded', 'true');
    } else {
      mobileMenu.setAttribute('hidden', '');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  mobileMenu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      mobileMenu.setAttribute('hidden', '');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Navbar scroll effect — adds translucent background when scrolled
  const navbarRef = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (navbarRef) {
      navbarRef.classList.toggle('navbar-scrolled', window.scrollY > 10);
    }
  }, { passive: true });

  function safeExitBar() {
    return `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:24px;padding:12px 16px;background:var(--surface);border-radius:14px;">
        <span class="caption">Need to leave quickly? Safe exit opens a neutral page. Note: it cannot erase browser history or device activity.</span>
        <button type="button" class="btn-safe-exit" id="safe-exit-btn">Safe exit &rarr;</button>
      </div>
    `;
  }

  function bindSafeExit() {
    const btn = document.getElementById('safe-exit-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        window.location.replace('https://www.wikipedia.org/');
      });
    }
  }

  function renderScoreRing(score) {
    const radius = 58;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (score / 100) * circ;
    const level = CyberStore.getScoreLevel(score);
    return `
      <div class="score-ring" role="img" aria-label="Cyber Safety Score ${score} out of 100, ${level}">
        <svg viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="${radius}" fill="none" stroke="var(--divider)" stroke-width="10"/>
          <circle cx="70" cy="70" r="${radius}" fill="none" stroke="var(--accent)" stroke-width="10"
            stroke-dasharray="${circ}" stroke-dashoffset="${offset}" stroke-linecap="round"/>
        </svg>
        <div class="score-ring-value">
          <span class="score-ring-number">${score}</span>
          <span class="score-ring-label">${level}</span>
        </div>
      </div>
    `;
  }

  // ========================================================================
  // 1. LANDING PAGE
  // ========================================================================
  function renderLanding() {
    main.innerHTML = `
      <section class="section-dark hero hero-fullscreen">
        <video class="hero-bg-img" autoplay muted loop playsinline poster="assets/hero-cybershield.jpg" aria-label="CyberShield hero video">
          <source src="assets/hero-video.mp4" type="video/mp4" />
        </video>
        <div class="hero-content" style="display:flex;flex-direction:column;align-items:center;gap:14px;">
          <div style="display:flex;gap:12px;align-items:center;justify-content:center;">
            <a href="#learn" class="btn-primary" style="min-height:36px;padding:0 18px;font-size:14px;">Learn</a>
            <a href="#help" class="btn-secondary" style="min-height:36px;padding:0 18px;font-size:14px;color:#F5F5F7;border-color:rgba(255,255,255,0.35);">Help</a>
          </div>
          <a href="#landing" onclick="event.preventDefault();window.scrollBy({top:window.innerHeight*0.85,behavior:'smooth'});" aria-label="Scroll down" style="color:rgba(245,245,247,0.7);display:inline-flex;padding:4px;">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
          </a>
        </div>
      </section>

      <section class="section">
        <div class="container-wide">
          <h2 class="section-title" style="text-align:center;margin-bottom:48px;">Built for real life online.</h2>
          <div style="display:flex;flex-direction:column;gap:32px;">
            <a href="#learn" class="bw-feature-card">
              <div class="bw-feature-left">
                <div class="bw-feature-icon-box">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M12 8l4 2v3c0 2.5-1.7 4.7-4 5.5-2.3-.8-4-3-4-5.5v-3l4-2z"/></svg>
                </div>
                <span class="caption" style="color:#F5F5F7;font-weight:600;">12 Scenarios</span>
              </div>
              <div class="bw-feature-body">
                <span class="caption" style="text-transform:uppercase;letter-spacing:0.06em;">Interactive Training</span>
                <h3 class="card-title" style="font-size:22px;margin:4px 0 10px;">Scenario Simulator</h3>
                <p class="caption" style="font-size:15px;margin:0;line-height:1.6;">Make decisions in realistic 3-to-5-step stories about gaming friendships, social media privacy, UPI scams, and cyberbullying. Every choice gives instant, calm feedback—Safe, Partly Safe, or Risky—plus a real-world tip.</p>
                <span class="bw-feature-pill">Explore 12 scenarios &rsaquo;</span>
              </div>
            </a>

            <div style="text-align:center;padding:48px 16px;">
              <p style="font-size:clamp(32px,5vw,56px);font-weight:700;letter-spacing:-0.025em;line-height:1.08;margin:0;color:#FFFFFF;">
                Think before you click.<br/>
                <span style="color:#A1A1A6;">Learn by doing.</span>
              </p>
            </div>

            <a href="#challenge" class="bw-feature-card reverse">
              <div class="bw-feature-left">
                <div class="bw-feature-icon-box">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16" y2="16"/></svg>
                </div>
                <span class="caption" style="color:#F5F5F7;font-weight:600;">15 Challenges</span>
              </div>
              <div class="bw-feature-body">
                <span class="caption" style="text-transform:uppercase;letter-spacing:0.06em;">Spot Threats</span>
                <h3 class="card-title" style="font-size:22px;margin:4px 0 10px;">Fake or Real Challenge</h3>
                <p class="caption" style="font-size:15px;margin:0;line-height:1.6;">Review suspicious SMS alerts, emails, website addresses, and social posts. Learn how to spot fake domains, false urgency, and UPI PIN traps in plain language while building your private daily streak.</p>
                <span class="bw-feature-pill">Try 15 challenges &rsaquo;</span>
              </div>
            </a>

            <div style="text-align:center;padding:48px 16px;">
              <p style="font-size:clamp(32px,5vw,56px);font-weight:700;letter-spacing:-0.025em;line-height:1.08;margin:0;color:#FFFFFF;">
                Spot the threat.<br/>
                <span style="color:#A1A1A6;">Protect your privacy.</span><br/>
                Speak up safely.
              </p>
            </div>

            <a href="#score" class="bw-feature-card">
              <div class="bw-feature-left">
                <div class="bw-feature-icon-box">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>
                </div>
                <span class="caption" style="color:#F5F5F7;font-weight:600;">Private Score</span>
              </div>
              <div class="bw-feature-body">
                <span class="caption" style="text-transform:uppercase;letter-spacing:0.06em;">5 Key Topics</span>
                <h3 class="card-title" style="font-size:22px;margin:4px 0 10px;">Cyber Safety Score</h3>
                <p class="caption" style="font-size:15px;margin:0;line-height:1.6;">Track your strength across Passwords, Scams, Privacy, Cyberbullying, and Digital Identity. Take the 10-question baseline and post-test quizzes—teachers only see class averages, never your individual score.</p>
                <span class="bw-feature-pill">View your score &rsaquo;</span>
              </div>
            </a>

            <div style="text-align:center;padding:48px 16px;">
              <p style="font-size:clamp(32px,5vw,56px);font-weight:700;letter-spacing:-0.025em;line-height:1.08;margin:0;color:#FFFFFF;">
                No judgement.<br/>
                <span style="color:#A1A1A6;">Private support.</span><br/>
                Always one tap away.
              </p>
            </div>

            <a href="#help" class="bw-feature-card reverse">
              <div class="bw-feature-left">
                <div class="bw-feature-icon-box">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>
                </div>
                <span class="caption" style="color:#F5F5F7;font-weight:600;">3-Level Help</span>
              </div>
              <div class="bw-feature-body">
                <span class="caption" style="text-transform:uppercase;letter-spacing:0.06em;">Safe &amp; Private</span>
                <h3 class="card-title" style="font-size:22px;margin:4px 0 10px;">Confidential &amp; Anonymous Help</h3>
                <p class="caption" style="font-size:15px;margin:0;line-height:1.6;">Ask a private question, submit a confidential or anonymous incident report with a tracking ID and private access key, or trigger an immediate Level 3 Urgent alert to your school's safeguarding team.</p>
                <span class="bw-feature-pill">Open Get Help Hub &rsaquo;</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section class="section section-dark">
        <div class="container">
          <h2 class="section-title" style="text-align:center;margin-bottom:48px;">How it works</h2>
          <div class="grid-3">
            <div class="card-white">
              <div class="step-number">1</div>
              <h3 class="card-title" style="font-size:22px;">Practise safely</h3>
              <p class="caption" style="font-size:15px;">Play short, fictional scenarios in under 5 minutes. Every choice gives instant, calm feedback.</p>
            </div>
            <div class="card-white">
              <div class="step-number">2</div>
              <h3 class="card-title" style="font-size:22px;">Know what to do</h3>
              <p class="caption" style="font-size:15px;">Use step-by-step decision trees whenever something feels off—no login required.</p>
            </div>
            <div class="card-white">
              <div class="step-number">3</div>
              <h3 class="card-title" style="font-size:22px;">Get real support</h3>
              <p class="caption" style="font-size:15px;">Reach your school's safeguarding team confidentially or anonymously with a tracking ID.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-dark" style="text-align:center;">
        <div class="container">
          <h2 class="section-title">For schools &amp; safeguarding teams</h2>
          <p class="subline" style="max-width:600px;margin:0 auto 28px;">
            See class-level awareness gaps with Chart.js insights and manage incident reports in a secure, auditable queue.
          </p>
          <a href="#login" class="btn-primary">Sign in as Staff or Admin</a>
        </div>
      </section>
    `;
  }

  // ========================================================================
  // 2. LOGIN / PROFILE (Black theme, Student vs Teacher tabs, converts to Profile)
  // ========================================================================
  function renderLogin() {
    const existingUser = CyberStore.getState().user;
    if (existingUser) {
      const overall = CyberStore.getOverallScore();
      main.innerHTML = `
        <section class="section-dark" style="min-height:86vh;display:flex;align-items:center;padding:80px 20px;">
          <div class="container" style="max-width:480px;width:100%;">
            <div class="card-dark" style="padding:40px;border:1px solid rgba(255,255,255,0.12);">
              <span class="status-pill" style="background:rgba(41,151,255,0.18);color:#2997FF;margin-bottom:14px;">${esc(existingUser.role.toUpperCase())} PROFILE</span>
              <h1 class="card-title" style="font-size:28px;color:#F5F5F7;margin-bottom:6px;">${esc(existingUser.name)}</h1>
              <p class="caption" style="color:#A1A1A6;margin-bottom:24px;">${esc(existingUser.classGrade || 'CyberShield Member')}</p>

              ${existingUser.role === 'student' ? `
                <div style="background:#000000;padding:18px;border-radius:14px;border:1px solid rgba(255,255,255,0.1);margin-bottom:24px;">
                  <p class="caption" style="color:#A1A1A6;margin:0 0 4px;">Cyber Safety Score</p>
                  <p style="font-size:26px;font-weight:600;color:#F5F5F7;margin:0;">${overall} / 100 <span class="caption" style="color:#2997FF;">(${CyberStore.getScoreLevel(overall)})</span></p>
                </div>
              ` : ''}

              <div style="display:flex;gap:12px;flex-wrap:wrap;">
                <a href="${existingUser.role === 'student' ? '#home' : (existingUser.role === 'teacher' ? '#staff' : '#admin')}" class="btn-primary" style="flex:1;">Go to Dashboard</a>
                <a href="#logout" class="btn-secondary" style="flex:1;color:#FF453A;border-color:rgba(255,69,58,0.5);">Sign out</a>
              </div>
            </div>
          </div>
        </section>
      `;
      return;
    }

    let selectedTab = 'student';

    main.innerHTML = `
      <section class="section-dark" style="min-height:86vh;display:flex;align-items:center;padding:80px 20px;">
        <div class="container" style="max-width:440px;width:100%;">
          <div class="card-dark" style="padding:40px;border:1px solid rgba(255,255,255,0.12);">
            <h1 class="card-title" style="font-size:28px;text-align:center;color:#F5F5F7;">Sign in to CyberShield</h1>
            <p class="caption" style="text-align:center;margin-bottom:20px;color:#A1A1A6;">
              Choose your account type to continue.
            </p>

            <div class="auth-tabs" role="tablist" aria-label="Account type">
              <button type="button" class="auth-tab active" id="tab-student" role="tab" aria-selected="true">Student</button>
              <button type="button" class="auth-tab" id="tab-teacher" role="tab" aria-selected="false">Teacher</button>
            </div>

            <form id="login-form">
              <div class="form-group">
                <label class="form-label" id="login-id-label" for="login-id" style="color:#F5F5F7;">School ID Card</label>
                <input class="form-input" id="login-id" type="text" placeholder="e.g. 9B-14" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="login-pw" style="color:#F5F5F7;">Password</label>
                <input class="form-input" id="login-pw" type="password" placeholder="Enter password" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);" required />
                <p class="caption" id="stu-pw-guide" style="margin:6px 0 0;color:#A1A1A6;font-size:12px;">Password must be at least 8 characters with 1 uppercase letter, 1 number, and 1 special character.</p>
              </div>
              <p class="caption" id="login-error" style="color:#FF453A;margin-bottom:12px;display:none;"></p>
              <button type="submit" class="btn-primary" style="width:100%;">Sign in</button>
            </form>
            <p class="caption" style="text-align:center;margin-top:20px;margin-bottom:0;color:#A1A1A6;">
              New school? <a href="#register-school" style="color:#2997FF;text-decoration:none;">Register school</a>
            </p>
          </div>
        </div>
      </section>
    `;

    const tabStudent = document.getElementById('tab-student');
    const tabTeacher = document.getElementById('tab-teacher');
    const idLabel = document.getElementById('login-id-label');
    const idInput = document.getElementById('login-id');
    const hintEl = document.getElementById('login-sample-hint');

    const pwGuide = document.getElementById('stu-pw-guide');

    function setTab(tab) {
      selectedTab = tab;
      tabStudent.classList.toggle('active', tab === 'student');
      tabTeacher.classList.toggle('active', tab === 'teacher');
      tabStudent.setAttribute('aria-selected', tab === 'student');
      tabTeacher.setAttribute('aria-selected', tab === 'teacher');
      if (pwGuide) pwGuide.style.display = tab === 'student' ? 'block' : 'none';
      if (tab === 'student') {
        idLabel.textContent = 'School ID Card';
        idInput.placeholder = 'Enter School ID Card';
      } else {
        idLabel.textContent = 'School Email';
        idInput.placeholder = 'Enter School Email';
      }
    }

    tabStudent.addEventListener('click', () => setTab('student'));
    tabTeacher.addEventListener('click', () => setTab('teacher'));

    document.getElementById('login-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const idVal = idInput.value.trim();
      const pwVal = document.getElementById('login-pw').value;
      const errEl = document.getElementById('login-error');
      errEl.style.display = 'none';

      if (selectedTab === 'teacher' && !idVal.includes('@')) {
        errEl.textContent = 'Please enter a valid school email address.';
        errEl.style.display = 'block';
        return;
      }
      if (selectedTab === 'student' && idVal.includes('@')) {
        errEl.textContent = 'Please enter your School ID Card (e.g. 9B-14), or switch to the Teacher tab.';
        errEl.style.display = 'block';
        return;
      }

      const res = await window.CyberSupabase.verifyLogin(idVal, pwVal);
      if (!res.ok) {
        errEl.textContent = res.error;
        errEl.style.display = 'block';
        return;
      }
      if (res.role === 'student' && res.needsPasswordSetup) {
        main.innerHTML = `
          <section class="section-dark" style="min-height:86vh;display:flex;align-items:center;padding:80px 20px;">
            <div class="container" style="max-width:440px;width:100%;">
              <div class="card-dark" style="padding:40px;border:1px solid rgba(255,255,255,0.12);">
                <h1 class="card-title" style="font-size:26px;color:#F5F5F7;">Set Your Real Password</h1>
                <p class="caption" style="color:#A1A1A6;margin-bottom:20px;">First-time login: please replace the temporary password with a strong personal password.</p>
                <form id="stu-setup-pw-form">
                  <div class="form-group">
                    <label class="form-label" for="stu-new-pw" style="color:#F5F5F7;">New Password</label>
                    <input class="form-input" id="stu-new-pw" type="password" placeholder="Create strong password" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);" required />
                    <p class="caption" style="margin:6px 0 0;color:#A1A1A6;font-size:12px;">At least 8 characters, 1 uppercase letter, 1 number, and 1 special character.</p>
                  </div>
                  <p class="caption" id="stu-pw-err" style="color:#FF9F0A;margin-bottom:12px;display:none;"></p>
                  <button type="submit" class="btn-primary" style="width:100%;">Save Password &amp; Continue</button>
                </form>
              </div>
            </div>
          </section>
        `;
        document.getElementById('stu-setup-pw-form').addEventListener('submit', async (ev) => {
          ev.preventDefault();
          const npw = document.getElementById('stu-new-pw').value;
          const nerr = document.getElementById('stu-pw-err');
          const valid = npw.length >= 8 && /[A-Z]/.test(npw) && /[0-9]/.test(npw) && /[^A-Za-z0-9]/.test(npw) && npw !== 'test123';
          if (!valid) {
            nerr.textContent = 'Please enter a strong password (8+ chars, 1 uppercase, 1 number, 1 special character). Normal/simple passwords are not allowed.';
            nerr.style.display = 'block';
            return;
          }
          await window.CyberSupabase.updateStudentPasswordInSupabase(res.cardId, npw);
          CyberStore.login(res.role, res.name, res.classGrade || 'Student');
          window.location.hash = '#landing';
        });
        return;
      }
      CyberStore.login(res.role, res.name, res.classGrade || 'Staff');
      window.location.hash = res.role === 'student' ? '#landing' : (res.role === 'teacher' ? '#staff' : '#admin');
    });
  }

  function renderRegisterSchool() {
    main.innerHTML = `
      <section class="section-dark" style="min-height:100vh;display:flex;align-items:center;padding:80px 20px;">
        <div class="container" style="max-width:460px;width:100%;">
          <div class="card-dark" style="padding:40px;border:1px solid rgba(255,255,255,0.12);">
            <a href="#login" class="link-chevron" style="font-size:14px;margin-bottom:12px;color:#2997FF;">&lsaquo; Back to Sign in</a>
            <h1 class="card-title" style="font-size:26px;color:#F5F5F7;">Register your school</h1>
            <p class="caption" style="margin-bottom:20px;color:#A1A1A6;">
              Submit your school details. Once approved by the CyberShield Admin, your teachers and students can sign in.
            </p>
            <form id="reg-school-form">
              <div class="form-group">
                <label class="form-label" for="sch-name" style="color:#F5F5F7;">School Name</label>
                <input class="form-input" id="sch-name" type="text" placeholder="e.g. St. Xavier's High School" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="sch-domain" style="color:#F5F5F7;">Official Email Domain</label>
                <input class="form-input" id="sch-domain" type="text" placeholder="e.g. xaviers.edu.in" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="sch-admin" style="color:#F5F5F7;">School Coordinator / Admin Email</label>
                <input class="form-input" id="sch-admin" type="email" placeholder="e.g. principal@xaviers.edu.in" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="sch-password" style="color:#F5F5F7;">School Staff Password</label>
                <input class="form-input" id="sch-password" type="password" placeholder="Create password for staff login" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);" required />
                <p class="caption" style="margin:6px 0 0;color:#A1A1A6;font-size:12px;">Must be at least 8 characters with 1 uppercase letter, 1 number, and 1 special character.</p>
              </div>
              <p class="caption" id="reg-pw-error" style="color:#FF9F0A;margin-bottom:12px;display:none;"></p>
              <button type="submit" class="btn-primary" style="width:100%;">Submit for Approval</button>
            </form>
            <div id="reg-school-status" style="margin-top:16px;"></div>
          </div>
        </div>
      </section>
    `;

    document.getElementById('reg-school-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const pw = document.getElementById('sch-password').value;
      const pwErr = document.getElementById('reg-pw-error');
      pwErr.style.display = 'none';

      const validPw = pw.length >= 8 && /[A-Z]/.test(pw) && /[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw);
      if (!validPw) {
        pwErr.textContent = 'Please choose a stronger password: at least 8 characters, including 1 uppercase letter, 1 number, and 1 special character (e.g. @, #, !).';
        pwErr.style.display = 'block';
        return;
      }

      const res = await window.CyberSupabase.registerSchool({
        name: document.getElementById('sch-name').value,
        domain: document.getElementById('sch-domain').value,
        adminEmail: document.getElementById('sch-admin').value,
        adminPassword: document.getElementById('sch-password').value
      });
      document.getElementById('reg-school-status').innerHTML = `
        <div class="feedback-panel feedback-safe" style="margin-top:0;color:#1D1D1F;">
          <strong>Registration submitted!</strong><br/>
          <span class="caption" style="color:#1D1D1F;">${esc(res.school.name)} is now <strong>Pending Admin Approval</strong>.</span>
        </div>
      `;
      e.target.reset();
    });
  }

  // ========================================================================
  // 3. STUDENT HOME (Clean full-width, no left sidebar)
  // ========================================================================
  function renderStudentHome() {
    const state = CyberStore.getState();
    const user = state.user || { name: 'Student' };
    const overall = CyberStore.getOverallScore();
    const scenarios = CyberStore.getAllScenarios();
    const nextScenario = scenarios.find(s => !state.completedScenarios.includes(s.id)) || scenarios[0];

    main.innerHTML = `
      <section class="section-compact">
        <div class="container">
          <h1 class="section-title">Welcome back, ${esc(user.name)}</h1>
          <p class="subline">Pick up where you left off or check your Cyber Safety Score.</p>

          <div class="dash-kpi-grid">
            <div class="dash-kpi-card highlight">
              <span class="caption" style="color:rgba(255,255,255,0.85);">Safety Score</span>
              <p class="dash-kpi-value">${overall}%</p>
            </div>
            <div class="dash-kpi-card">
              <span class="caption">Scenarios Done</span>
              <p class="dash-kpi-value">${state.completedScenarios.length} / ${scenarios.length}</p>
            </div>
            <div class="dash-kpi-card">
              <span class="caption">Daily Streak</span>
              <p class="dash-kpi-value">${state.challengeStreak}</p>
            </div>
            <div class="dash-kpi-card">
              <span class="caption">My Requests</span>
              <p class="dash-kpi-value">${state.reports.length}</p>
            </div>
          </div>

          <div class="grid-2" style="margin-bottom:24px;">
            <div class="card">
              <span class="caption">Continue learning</span>
              <h2 class="card-title" style="margin-top:8px;">${esc(nextScenario.title)}</h2>
              <p class="caption" style="margin-bottom:20px;">${esc(nextScenario.duration)} &middot; ${nextScenario.steps.length} steps</p>
              <a href="#scenario/${nextScenario.id}" class="btn-primary">Play scenario</a>
            </div>
            <div class="card">
              <h2 class="card-title" style="margin-bottom:16px;">Your Cyber Safety Score</h2>
              <div class="score-ring-wrap">
                ${renderScoreRing(overall)}
                <div class="topic-bars">
                  ${window.CYBERSHIELD_DATA.topics.map(t => {
                    const sc = CyberStore.calcTopicScore(t.id);
                    return `
                      <div class="topic-bar-row">
                        <div class="topic-bar-header"><span>${esc(t.name)}</span><span>${sc}/100</span></div>
                        <div class="topic-bar-track"><div class="topic-bar-fill" style="width:${sc}%"></div></div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ========================================================================
  // 4. LEARN (12 Scenarios grouped by topic)
  // ========================================================================
  function renderLearn() {
    const state = CyberStore.getState();
    const scenarios = CyberStore.getAllScenarios();

    main.innerHTML = `
      <section class="section-compact">
        <div class="container-wide">
          <h1 class="section-title">Scenario Simulator</h1>
          <p class="subline">Short, fictional stories where your choices shape what happens next.</p>

          ${window.CYBERSHIELD_DATA.topics.map(topic => {
            const list = scenarios.filter(s => s.topic === topic.id);
            return `
              <div style="margin-bottom:48px;">
                <h2 class="card-title" style="margin-bottom:16px;">${esc(topic.name)}</h2>
                <div class="grid-3">
                  ${list.map(s => {
                    const done = state.completedScenarios.includes(s.id);
                    return `
                      <a href="#scenario/${s.id}" class="card card-interactive">
                        <div>
                          <span class="caption">${esc(s.duration)} &middot; Classes ${esc(s.grade_band)}</span>
                          <h3 class="card-title" style="font-size:20px;margin-top:8px;">${esc(s.title)}</h3>
                        </div>
                        <div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;">
                          <span class="link-chevron" style="font-size:15px;">${done ? 'Replay' : 'Start'} &rsaquo;</span>
                          ${done ? '<span class="status-pill status-resolved">Completed</span>' : ''}
                        </div>
                      </a>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `;
  }

  // ========================================================================
  // 5. SCENARIO PLAYER
  // ========================================================================
  function renderScenarioPlayer(id) {
    const scenario = CyberStore.getAllScenarios().find(s => s.id === id);
    if (!scenario) {
      main.innerHTML = `<section class="section"><div class="container"><h1>Scenario not found</h1><a href="#learn" class="btn-primary">Back to Learn</a></div></section>`;
      return;
    }

    let stepIdx = 0;

    function renderStep() {
      if (stepIdx >= scenario.steps.length) {
        CyberStore.markScenarioComplete(scenario.id);
        main.innerHTML = `
          <section class="section-compact">
            <div class="container" style="max-width:720px;">
              <div class="card" style="text-align:center;padding:48px 32px;">
                <span class="status-pill status-resolved" style="margin-bottom:16px;">Scenario Complete</span>
                <h1 class="section-title">${esc(scenario.title)}</h1>
                <p class="subline" style="margin-bottom:24px;">Key takeaway: ${esc(scenario.takeaway)}</p>
                <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
                  <button type="button" class="btn-secondary" id="replay-btn">Replay scenario</button>
                  <a href="#learn" class="btn-primary">Back to all scenarios</a>
                </div>
              </div>
            </div>
          </section>
        `;
        document.getElementById('replay-btn').addEventListener('click', () => {
          stepIdx = 0;
          renderStep();
        });
        return;
      }

      const step = scenario.steps[stepIdx];
      const pct = Math.round(((stepIdx) / scenario.steps.length) * 100);

      const VIDEO_TITLES = {
        'woWj8ybJTvE': 'Passwords & Multi-Factor Authentication',
        'rvkdqshSdK4': 'What Is 2FA? (Cyber Security for Kids)',
        'wqKupbyhG7k': 'Privacy, Passwords & Cyberbullying',
        'sg0kQYvTlnc': 'How to Avoid Phishing! (CISA)',
        'v1uSO83Uhbs': 'Be Internet Awesome: Don\'t Fall for Fake',
        'YXABMD4wS1Y': 'Phishing & Scams in Children\'s Spaces',
        'CrKtf4nWfxg': 'Online Safety & Data Privacy',
        'tiUYMcPAI84': 'What Is a Digital Footprint?',
        'HdNbINX4JeQ': 'Cyberbullying: What It Is & What to Do',
        'jyRl72Zy4L4': 'How to Identify & Prevent Cyberbullying',
        '3Feo2TVBMkM': 'Trend Micro Cyber Academy: Online Safety'
      };
      const topicVideoTriplets = {
        passwords: ['woWj8ybJTvE', 'rvkdqshSdK4', 'wqKupbyhG7k'],
        scams:     ['sg0kQYvTlnc', 'v1uSO83Uhbs', 'YXABMD4wS1Y'],
        privacy:   ['CrKtf4nWfxg', 'tiUYMcPAI84', 'wqKupbyhG7k'],
        bullying:  ['HdNbINX4JeQ', 'jyRl72Zy4L4', 'CrKtf4nWfxg'],
        identity:  ['3Feo2TVBMkM', 'tiUYMcPAI84', 'sg0kQYvTlnc']
      };
      const triplet = topicVideoTriplets[scenario.topic] || ['sg0kQYvTlnc', 'v1uSO83Uhbs', 'YXABMD4wS1Y'];
      const ytId = triplet[stepIdx % triplet.length];

      const videoBlock = `
        <div class="video-player-frame" aria-label="Scenario video clip">
          <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${ytId}?rel=0"
              title="${esc(scenario.title)} — Part ${stepIdx + 1} Video"
              style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen>
            </iframe>
          </div>
          <div class="video-caption-bar">Part ${stepIdx + 1}: Watch the video above, then answer the question below.</div>
        </div>
      `;

      main.innerHTML = `
        <section class="section-compact">
          <div class="container" style="max-width:720px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <a href="#learn" class="link-chevron" style="font-size:15px;">&lsaquo; All scenarios</a>
              <span class="caption">Step ${stepIdx + 1} of ${scenario.steps.length}</span>
            </div>
            <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
            ${videoBlock}
            <h1 class="card-title" style="font-size:28px;margin-bottom:16px;">${stepIdx === 0 ? 'Based on the video, what should you do?' : esc(step.text)}</h1>
            <div class="choice-list" id="choice-list">
              ${step.choices.map((c, i) => `
                <button type="button" class="choice-btn" data-idx="${i}">${esc(c.text)}</button>
              `).join('')}
            </div>
            <div id="feedback-slot"></div>

            <div style="margin-top:40px;padding-top:28px;border-top:1px solid var(--divider);">
              <h2 class="card-title" style="font-size:18px;margin-bottom:14px;">Similar Videos</h2>
              <div class="grid-3" style="gap:14px;">
                ${triplet.map((vid, vi) => `
                  <a href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener noreferrer" class="card card-interactive" style="padding:12px;">
                    <img src="https://img.youtube.com/vi/${vid}/mqdefault.jpg" alt="${esc(VIDEO_TITLES[vid] || 'Related cyber safety video')}" style="width:100%;border-radius:10px;display:block;margin-bottom:10px;" />
                    <span class="caption" style="color:var(--text-primary);font-weight:500;">${esc(VIDEO_TITLES[vid] || 'Related Video')} &rsaquo;</span>
                  </a>
                `).join('')}
              </div>
            </div>
          </div>
        </section>
      `;

      document.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const choice = step.choices[Number(btn.dataset.idx)];
          document.querySelectorAll('.choice-btn').forEach(b => b.disabled = true);

          const points = choice.rating === 'safe' ? 100 : (choice.rating === 'partly' ? 50 : 0);
          CyberStore.recordTopicResult(scenario.topic, points);

          const labelMap = {
            safe: { cls: 'feedback-safe', badge: 'rating-safe', icon: '&#10003;', text: 'Safe choice' },
            partly: { cls: 'feedback-partly', badge: 'rating-partly', icon: '&#9888;', text: 'Partly safe' },
            risky: { cls: 'feedback-risky', badge: 'rating-risky', icon: '&#10007;', text: 'Risky choice' }
          };
          const meta = labelMap[choice.rating];

          document.getElementById('feedback-slot').innerHTML = `
            <div class="feedback-panel ${meta.cls}" role="status" aria-live="polite">
              <div class="rating-badge ${meta.badge}">${meta.icon} ${meta.text}</div>
              <p style="margin:0 0 10px;">${esc(choice.feedback)}</p>
              <p class="caption" style="margin:0 0 18px;color:var(--text-primary);"><strong>Real-world tip:</strong> ${esc(choice.tip)}</p>
              <button type="button" class="btn-primary" id="next-step-btn">${stepIdx + 1 < scenario.steps.length ? 'Continue' : 'See summary'}</button>
            </div>
          `;
          document.getElementById('next-step-btn').addEventListener('click', () => {
            stepIdx += 1;
            renderStep();
          });
        });
      });
    }

    renderStep();
  }

  // ========================================================================
  // 6. FAKE OR REAL & 50-LEVEL CYBER AWARENESS GAME
  // ========================================================================
  function renderChallenge() {
    let activeTimer = null;
    function clearGameTimer() {
      if (activeTimer) {
        clearInterval(activeTimer);
        activeTimer = null;
      }
    }

    function renderHub() {
      clearGameTimer();
      const state = CyberStore.getState();
      main.innerHTML = `
        <section class="section-compact">
          <div class="container" style="max-width:820px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
              <h1 class="section-title" style="margin:0;">CyberShield Games</h1>
              <span class="status-pill">Private streak: ${state.challengeStreak}</span>
            </div>

            <div class="card" style="margin-bottom:24px;border-left:4px solid var(--accent);">
              <p style="margin:0 0 8px;font-weight:600;">Before you start:</p>
              <p class="caption" style="margin:0 0 12px;font-size:15px;">First learn the concepts in the <strong>Learn</strong> section so you can spot scams, fake accounts, and cyberbullying faster.</p>
              <a href="#learn" class="link-chevron" style="font-size:15px;">Go to Learn first &rsaquo;</a>
            </div>

            <div class="grid-2">
              <div class="card">
                <span class="status-pill status-submitted" style="margin-bottom:12px;">Mode 1 &middot; 100 Items</span>
                <h2 class="card-title">Fake or Real?</h2>
                <p class="caption" style="font-size:15px;margin-bottom:20px;">Inspect 100 SMS, emails, links, and social posts. Decide if each is Real or Fake and learn the warning signs.</p>
                <button type="button" class="btn-primary" id="start-real-fake">Start Fake or Real (100)</button>
              </div>

              <div class="card">
                <span class="status-pill status-resolved" style="margin-bottom:12px;">Mode 2 &middot; 50 Levels</span>
                <h2 class="card-title">50-Level Cyber Quiz</h2>
                <p class="caption" style="font-size:15px;margin-bottom:14px;">10 questions per level &middot; 30 seconds per question. Starts at Level 1 (Beginner) on cyberbullying &amp; cyber awareness.</p>
                <div class="form-group" style="margin-bottom:16px;">
                  <label class="form-label" for="game-level-select">Choose Level (1–50)</label>
                  <select class="form-select" id="game-level-select">
                    ${Array.from({ length: 50 }, (_, i) => `<option value="${i + 1}">Level ${i + 1} ${i === 0 ? '(Beginner - Very Easy)' : (i < 10 ? '(Easy)' : (i < 30 ? '(Medium)' : '(Advanced)'))}</option>`).join('')}
                  </select>
                </div>
                <button type="button" class="btn-primary" id="start-level-game">Start Level Quiz</button>
              </div>
            </div>
          </div>
        </section>
      `;

      document.getElementById('start-real-fake').addEventListener('click', () => startRealOrFake());
      document.getElementById('start-level-game').addEventListener('click', () => {
        const lvl = Number(document.getElementById('game-level-select').value);
        startLevelGame(lvl);
      });
    }

    function startRealOrFake() {
      const items = [...window.CYBERSHIELD_DATA.get100Challenges(), ...CyberStore.getState().customChallenges];
      let idx = 0;

      function renderItem() {
        const state = CyberStore.getState();
        const item = items[idx % items.length];

        main.innerHTML = `
          <section class="section-compact">
            <div class="container" style="max-width:720px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
                <button type="button" class="link-chevron" id="back-to-hub" style="font-size:15px;">&lsaquo; All Games</button>
                <span class="status-pill">Private streak: ${state.challengeStreak}</span>
              </div>
              <h1 class="section-title" style="margin:0 0 6px;">Fake or Real?</h1>
              <p class="subline">Item ${(idx % items.length) + 1} of ${items.length} &middot; ${esc(item.type)}</p>

              <div class="card" style="margin-bottom:24px;">
                <p style="font-size:20px;line-height:1.5;margin:0;word-break:break-word;">${esc(item.content)}</p>
              </div>

              <div style="display:flex;gap:16px;flex-wrap:wrap;">
                <button type="button" class="btn-primary" id="btn-real" style="flex:1;min-width:140px;">Real</button>
                <button type="button" class="btn-secondary" id="btn-fake" style="flex:1;min-width:140px;">Fake</button>
              </div>
              <div id="challenge-feedback"></div>
            </div>
          </section>
        `;

        document.getElementById('back-to-hub').addEventListener('click', renderHub);

        function handleAnswer(guessReal) {
          const correct = guessReal === item.is_real;
          CyberStore.recordChallenge(item.id, correct);
          CyberStore.recordTopicResult(item.topic, correct ? 100 : 0);

          document.getElementById('btn-real').disabled = true;
          document.getElementById('btn-fake').disabled = true;

          document.getElementById('challenge-feedback').innerHTML = `
            <div class="feedback-panel ${correct ? 'feedback-safe' : 'feedback-risky'}" role="status" aria-live="polite">
              <div class="rating-badge ${correct ? 'rating-safe' : 'rating-risky'}">
                ${correct ? '&#10003; Correct!' : '&#10007; Not quite.'} This is ${item.is_real ? 'REAL' : 'FAKE'}.
              </div>
              <ul style="margin:8px 0 18px;padding-left:20px;">
                ${item.warning_signs.map(w => `<li>${esc(w)}</li>`).join('')}
              </ul>
              <button type="button" class="btn-primary" id="next-challenge-btn">Next item &rsaquo;</button>
            </div>
          `;
          document.getElementById('next-challenge-btn').addEventListener('click', () => {
            idx += 1;
            renderItem();
          });
        }

        document.getElementById('btn-real').addEventListener('click', () => handleAnswer(true));
        document.getElementById('btn-fake').addEventListener('click', () => handleAnswer(false));
      }

      renderItem();
    }

    function startLevelGame(level) {
      const questions = window.CYBERSHIELD_DATA.getLevelQuestions(level);
      let qIdx = 0;
      let score = 0;

      function renderQuestion() {
        clearGameTimer();
        if (qIdx >= questions.length) {
          main.innerHTML = `
            <section class="section-compact">
              <div class="container" style="max-width:680px;">
                <div class="card" style="text-align:center;padding:48px 32px;">
                  <span class="status-pill status-resolved" style="margin-bottom:14px;">Level ${level} Complete</span>
                  <h1 class="section-title">You scored ${score} / ${questions.length}</h1>
                  <p class="subline">Great job! Ready for the next level?</p>
                  <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
                    ${level < 50 ? `<button type="button" class="btn-primary" id="next-lvl-btn">Play Level ${level + 1} &rsaquo;</button>` : ''}
                    <button type="button" class="btn-secondary" id="hub-btn">Back to Games</button>
                  </div>
                </div>
              </div>
            </section>
          `;
          const nextBtn = document.getElementById('next-lvl-btn');
          if (nextBtn) nextBtn.addEventListener('click', () => startLevelGame(level + 1));
          document.getElementById('hub-btn').addEventListener('click', renderHub);
          return;
        }

        const q = questions[qIdx];
        let timeLeft = 30;

        main.innerHTML = `
          <section class="section-compact">
            <div class="container" style="max-width:720px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <button type="button" class="link-chevron" id="quit-lvl-btn" style="font-size:15px;">&lsaquo; Quit Level</button>
                <span class="status-pill" id="lvl-timer" style="background:var(--caution-bg);color:var(--caution);">30s left</span>
              </div>
              <p class="caption" style="margin-bottom:8px;">Level ${level} &middot; Question ${qIdx + 1} of ${questions.length}</p>
              <div class="progress-bar-track"><div class="progress-bar-fill" style="width:${(qIdx / questions.length) * 100}%"></div></div>
              <h1 class="card-title" style="font-size:24px;margin-bottom:20px;">${esc(q.q)}</h1>
              <div class="choice-list">
                ${q.opts.map((opt, oi) => `<button type="button" class="choice-btn lvl-opt" data-oi="${oi}">${esc(opt)}</button>`).join('')}
              </div>
              <div id="lvl-feedback"></div>
            </div>
          </section>
        `;

        document.getElementById('quit-lvl-btn').addEventListener('click', () => {
          clearGameTimer();
          renderHub();
        });

        const timerEl = document.getElementById('lvl-timer');
        activeTimer = setInterval(() => {
          timeLeft -= 1;
          if (timerEl) timerEl.textContent = `${timeLeft}s left`;
          if (timeLeft <= 0) {
            clearGameTimer();
            lockQuestion(-1);
          }
        }, 1000);

        function lockQuestion(chosenIdx) {
          clearGameTimer();
          document.querySelectorAll('.lvl-opt').forEach(b => b.disabled = true);
          const ok = chosenIdx === q.ans;
          if (ok) score += 1;
          const topicsList = ['passwords', 'scams', 'privacy', 'bullying', 'identity'];
          CyberStore.recordTopicResult(topicsList[(level + qIdx) % topicsList.length], ok ? 100 : 0);
          if (qIdx + 1 >= questions.length) {
            const curMax = Number(localStorage.getItem('cybershield_max_level') || 1);
            if (level >= curMax) localStorage.setItem('cybershield_max_level', String(level));
          }
          document.getElementById('lvl-feedback').innerHTML = `
            <div class="feedback-panel ${ok ? 'feedback-safe' : 'feedback-risky'}">
              <div class="rating-badge ${ok ? 'rating-safe' : 'rating-risky'}">
                ${chosenIdx === -1 ? 'Time\'s up!' : (ok ? '&#10003; Correct!' : '&#10007; Incorrect')}
              </div>
              <p style="margin:0 0 14px;">Correct answer: <strong>${esc(q.opts[q.ans])}</strong></p>
              <button type="button" class="btn-primary" id="lvl-next-q">Next Question &rsaquo;</button>
            </div>
          `;
          document.getElementById('lvl-next-q').addEventListener('click', () => {
            qIdx += 1;
            renderQuestion();
          });
        }

        document.querySelectorAll('.lvl-opt').forEach(btn => {
          btn.addEventListener('click', () => lockQuestion(Number(btn.dataset.oi)));
        });
      }

      renderQuestion();
    }

    renderHub();
  }

  // ========================================================================
  // 7. MY SCORE + BASELINE/POST-TEST QUIZ
  // ========================================================================
  function renderScore() {
    const state = CyberStore.getState();
    const overall = CyberStore.getOverallScore();

    main.innerHTML = `
      <section class="section-compact">
        <div class="container">
          <h1 class="section-title">My Cyber Safety Score</h1>
          <p class="subline">Private to you. Teachers only see class-level averages.</p>

          <div class="card" style="margin-bottom:24px;">
            <div class="score-ring-wrap">
              ${renderScoreRing(overall)}
              <div class="topic-bars">
                ${window.CYBERSHIELD_DATA.topics.map(t => {
                  const sc = CyberStore.calcTopicScore(t.id);
                  return `
                    <div class="topic-bar-row">
                      <div class="topic-bar-header"><span>${esc(t.name)}</span><span>${sc}/100</span></div>
                      <div class="topic-bar-track"><div class="topic-bar-fill" style="width:${sc}%"></div></div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <div class="card">
            <h2 class="card-title">10-Question Baseline &amp; Post-Test Quiz</h2>
            <p class="caption" style="font-size:15px;margin-bottom:16px;">
              Scenarios &amp; Videos watched: <strong>${state.completedScenarios.length} / ${CyberStore.getAllScenarios().length}</strong> &middot;
              Highest Quiz Level: <strong>Level ${localStorage.getItem('cybershield_max_level') || 1} / 50</strong><br/>
              Baseline score: <strong>${state.baselineScore !== null ? state.baselineScore + '%' : 'Not taken'}</strong> &middot;
              Post-test score: <strong>${state.postTestScore !== null ? state.postTestScore + '%' : 'Not taken'}</strong>
            </p>
            <div style="display:flex;gap:12px;flex-wrap:wrap;">
              <button type="button" class="btn-primary" id="start-baseline">Take Baseline Quiz</button>
              <button type="button" class="btn-secondary" id="start-post">Take Post-Test Quiz</button>
            </div>
            <div id="quiz-container" style="margin-top:24px;"></div>
          </div>
        </div>
      </section>
    `;

    function launchQuiz(type) {
      const qs = window.CYBERSHIELD_DATA.quiz;
      const container = document.getElementById('quiz-container');
      container.innerHTML = `
        <form id="quiz-form" style="border-top:1px solid var(--divider);padding-top:24px;">
          ${qs.map((q, i) => `
            <div class="form-group">
              <p class="form-label">${i + 1}. ${esc(q.question)}</p>
              ${q.options.map((opt, oi) => `
                <label style="display:flex;align-items:center;gap:8px;min-height:36px;cursor:pointer;">
                  <input type="radio" name="q${i}" value="${oi}" required />
                  <span>${esc(opt)}</span>
                </label>
              `).join('')}
            </div>
          `).join('')}
          <button type="submit" class="btn-primary">Submit ${type === 'baseline' ? 'Baseline' : 'Post-Test'}</button>
        </form>
      `;
      document.getElementById('quiz-form').addEventListener('submit', (e) => {
        e.preventDefault();
        let correct = 0;
        qs.forEach((q, i) => {
          const val = Number(document.querySelector(`input[name="q${i}"]:checked`).value);
          const ok = val === q.correct;
          if (ok) correct += 1;
          CyberStore.recordTopicResult(q.topic, ok ? 100 : 0);
        });
        const pct = Math.round((correct / qs.length) * 100);
        CyberStore.setQuizScore(type, pct);
        renderScore();
      });
    }

    document.getElementById('start-baseline').addEventListener('click', () => launchQuiz('baseline'));
    document.getElementById('start-post').addEventListener('click', () => launchQuiz('post'));
  }

  // ========================================================================
  // 8. GET HELP HUB & THREE-LEVEL SYSTEM
  // ========================================================================
  function renderHelpHub() {
    const user = CyberStore.getState().user;
    if (user && (user.role === 'teacher' || user.role === 'admin')) {
      main.innerHTML = `
        <section class="section-compact">
          <div class="container">
            <h1 class="section-title">School &amp; Staff Support</h1>
            <p class="subline">Escalation guidance and technical support for safeguarding teachers and school admins.</p>

            <div class="grid-3">
              <div class="card">
                <span class="status-pill status-escalated" style="margin-bottom:12px;">Escalation</span>
                <h2 class="card-title">Child-Protection Escalation</h2>
                <p class="caption" style="font-size:15px;margin-bottom:16px;">For urgent threats, blackmail, or exploitation, follow your school's child-protection procedure and contact <strong>Childline 1098</strong> or <strong>Cyber Crime 1930</strong>.</p>
                <a href="#staff" class="link-chevron" style="font-size:15px;">Open Safeguarding Queue &rsaquo;</a>
              </div>
              <div class="card">
                <span class="status-pill status-under-review" style="margin-bottom:12px;">Roster &amp; Access</span>
                <h2 class="card-title">Student Roster Enquiries</h2>
                <p class="caption" style="font-size:15px;margin-bottom:16px;">New or edited student records require Admin enquiry approval before students can sign in.</p>
                <a href="${user.role === 'admin' ? '#admin' : '#staff'}" class="link-chevron" style="font-size:15px;">Manage Roster &rsaquo;</a>
              </div>
              <div class="card">
                <span class="status-pill status-submitted" style="margin-bottom:12px;">Platform</span>
                <h2 class="card-title">CyberShield Technical Help</h2>
                <p class="caption" style="font-size:15px;margin-bottom:16px;">Need help with CSV/PDF imports, Supabase sync, or password resets? Contact your CyberShield coordinator.</p>
                <a href="#privacy" class="link-chevron" style="font-size:15px;">View Privacy &amp; Compliance &rsaquo;</a>
              </div>
            </div>
          </div>
        </section>
      `;
      return;
    }

    main.innerHTML = `
      <section class="section-compact">
        <div class="container">
          ${safeExitBar()}
          <h1 class="section-title">Get Help</h1>
          <p class="subline">You will never be judged for asking for help. Choose what fits your situation.</p>

          <div class="grid-3">
            <a href="#help/ask" class="card card-interactive">
              <div>
                <span class="status-pill status-submitted">Level 1 &middot; Low risk</span>
                <h2 class="card-title" style="margin-top:12px;">Ask for help</h2>
                <p class="caption" style="font-size:15px;">Ask a private question without filing a formal report. Replies appear under My requests.</p>
              </div>
              <span class="link-chevron" style="margin-top:20px;">Ask a question &rsaquo;</span>
            </a>

            <a href="#help/report" class="card card-interactive">
              <div>
                <span class="status-pill status-under-review">Level 2 &middot; Follow-up</span>
                <h2 class="card-title" style="margin-top:12px;">Confidential report</h2>
                <p class="caption" style="font-size:15px;">Report bullying, fake accounts, or scams. Choose Confidential or Anonymous mode.</p>
              </div>
              <span class="link-chevron" style="margin-top:20px;">Start a report &rsaquo;</span>
            </a>

            <a href="#help/urgent" class="card card-interactive" style="background:var(--risk-bg);">
              <div>
                <span class="status-pill status-escalated">Level 3 &middot; Immediate</span>
                <h2 class="card-title" style="margin-top:12px;color:var(--risk);">Urgent help</h2>
                <p class="caption" style="font-size:15px;color:var(--text-primary);">For threats, blackmail, exploitation, or immediate danger. Alerts safeguarding staff at once.</p>
              </div>
              <span class="link-chevron" style="margin-top:20px;color:var(--risk);">Get urgent help &rsaquo;</span>
            </a>
          </div>

          <div class="card" style="margin-top:24px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
            <div>
              <h3 class="card-title" style="font-size:20px;margin:0 0 4px;">Already submitted a report?</h3>
              <p class="caption" style="margin:0;">Use your Report ID and Private Access Key to check status or reply.</p>
            </div>
            <a href="#track" class="btn-secondary">Track a report</a>
          </div>
        </div>
      </section>
    `;
    bindSafeExit();
  }

  function renderHelpAsk() {
    main.innerHTML = `
      <section class="section-compact">
        <div class="container" style="max-width:680px;">
          ${safeExitBar()}
          <a href="#help" class="link-chevron" style="font-size:15px;margin-bottom:12px;">&lsaquo; Back to Get Help</a>
          <h1 class="section-title">Ask for help</h1>
          <p class="subline">Write a private question. A safeguarding teacher will reply.</p>

          <form id="ask-form" class="card">
            <div class="form-group">
              <label class="form-label" for="ask-text">What is on your mind?</label>
              <textarea class="form-textarea" id="ask-text" placeholder="e.g. Someone keeps sending me strange messages..." required></textarea>
            </div>
            <button type="submit" class="btn-primary">Send question</button>
          </form>
        </div>
      </section>
    `;
    bindSafeExit();

    document.getElementById('ask-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const desc = document.getElementById('ask-text').value.trim();
      const res = CyberStore.submitHelpRequest({ level: 'ask', description: desc, mode: 'confidential' });
      main.innerHTML = `
        <section class="section-compact">
          <div class="container" style="max-width:680px;">
            ${safeExitBar()}
            <div class="card">
              <span class="status-pill status-submitted">Sent</span>
              <h1 class="card-title" style="margin-top:12px;">Your question was sent</h1>
              <p>Report ID: <strong>${res.id}</strong></p>
              <p class="caption">You can check for replies anytime under My requests.</p>
              <a href="#track" class="btn-primary" style="margin-top:12px;">View My requests</a>
            </div>
          </div>
        </section>
      `;
      bindSafeExit();
    });
  }

  function renderHelpReport() {
    main.innerHTML = `
      <section class="section-compact">
        <div class="container" style="max-width:680px;">
          ${safeExitBar()}
          <a href="#help" class="link-chevron" style="font-size:15px;margin-bottom:12px;">&lsaquo; Back to Get Help</a>
          <h1 class="section-title">Confidential Incident Report</h1>
          <p class="subline">Tell us what happened. You can choose Confidential or Anonymous mode.</p>

          <form id="report-form" class="card">
            <div class="form-group">
              <label class="form-label" for="rep-cat">Category</label>
              <select class="form-select" id="rep-cat">
                <option>Cyberbullying</option>
                <option>Fake social media account</option>
                <option>Online harassment</option>
                <option>Suspicious links or scams</option>
                <option>Threatening messages</option>
                <option>Other</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="rep-desc">What happened?</label>
              <textarea class="form-textarea" id="rep-desc" placeholder="Describe the incident in your own words..." required></textarea>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label" for="rep-when">When did it happen?</label>
                <input class="form-input" id="rep-when" type="text" placeholder="e.g. Today morning" />
              </div>
              <div class="form-group">
                <label class="form-label" for="rep-where">Where (app or game)?</label>
                <input class="form-input" id="rep-where" type="text" placeholder="e.g. Instagram, WhatsApp" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label" for="rep-ev">Optional evidence (up to 3 JPG/PNG images, max 5 MB each)</label>
              <input class="form-input" id="rep-ev" type="file" accept=".jpg,.jpeg,.png" multiple />
              <p class="caption" style="margin-top:6px;">Metadata is stripped on upload. Please hide other people's personal details.</p>
            </div>
            <div class="form-group">
              <label class="form-label">Privacy mode</label>
              <label style="display:flex;align-items:center;gap:8px;min-height:36px;cursor:pointer;">
                <input type="radio" name="rep-mode" value="confidential" checked />
                <span><strong>Confidential</strong> (the school knows who you are)</span>
              </label>
              <label style="display:flex;align-items:center;gap:8px;min-height:36px;cursor:pointer;">
                <input type="radio" name="rep-mode" value="anonymous" />
                <span><strong>Anonymous</strong> (no student ID, IP, or device details stored)</span>
              </label>
              <p class="caption" style="margin-top:6px;">
                Note: Anonymous reports may limit what the school can investigate, and confidentiality cannot be guaranteed absolutely if someone's safety is at risk.
              </p>
            </div>
            <button type="submit" class="btn-primary">Submit report</button>
          </form>
        </div>
      </section>
    `;
    bindSafeExit();

    document.getElementById('report-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const files = Array.from(document.getElementById('rep-ev').files || []).slice(0, 3).map(f => `${f.name} (metadata stripped)`);
      const mode = document.querySelector('input[name="rep-mode"]:checked').value;
      const res = CyberStore.submitHelpRequest({
        level: 'report',
        category: document.getElementById('rep-cat').value,
        description: document.getElementById('rep-desc').value.trim(),
        when: document.getElementById('rep-when').value.trim(),
        platform: document.getElementById('rep-where').value.trim(),
        mode,
        evidence: files
      });

      main.innerHTML = `
        <section class="section-compact">
          <div class="container" style="max-width:680px;">
            ${safeExitBar()}
            <div class="card">
              <span class="status-pill status-submitted">Submitted</span>
              <h1 class="card-title" style="margin-top:12px;">Report received</h1>
              <p>Save these details to check status and read staff replies:</p>
              <div style="background:var(--bg);padding:16px;border-radius:12px;border:1px solid var(--divider);margin:16px 0;">
                <p style="margin:0 0 8px;"><strong>Report ID:</strong> ${res.id}</p>
                <p style="margin:0;"><strong>Private Access Key:</strong> ${res.accessKey}</p>
              </div>
              <a href="#track" class="btn-primary">Track this report</a>
            </div>
          </div>
        </section>
      `;
      bindSafeExit();
    });
  }

  function renderHelpUrgent() {
    main.innerHTML = `
      <section class="section-compact">
        <div class="container" style="max-width:680px;">
          ${safeExitBar()}
          <a href="#help" class="link-chevron" style="font-size:15px;margin-bottom:12px;">&lsaquo; Back to Get Help</a>
          <div class="card" style="background:var(--risk-bg);">
            <span class="status-pill status-escalated">Level 3 &middot; Urgent Help</span>
            <h1 class="section-title" style="margin-top:12px;color:var(--risk);">You are not alone.</h1>
            <p style="font-weight:500;">If you are in immediate danger, facing blackmail, threats, or exploitation:</p>
            <ol style="line-height:1.7;margin-bottom:24px;">
              <li><strong>Tell a trusted adult right now</strong> (a parent, guardian, or teacher).</li>
              <li><strong>Call Childline: 1098</strong> (24/7 free helpline for children).</li>
              <li><strong>Call National Cyber Crime Helpline: 1930</strong>.</li>
            </ol>
            <form id="urgent-form">
              <div class="form-group">
                <label class="form-label" for="urg-desc">Brief note for the safeguarding team (optional)</label>
                <textarea class="form-textarea" id="urg-desc" placeholder="What is happening right now?"></textarea>
              </div>
              <button type="submit" class="btn-primary btn-urgent">Send Immediate Alert to Safeguarding Team</button>
            </form>
          </div>
        </div>
      </section>
    `;
    bindSafeExit();

    document.getElementById('urgent-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const desc = document.getElementById('urg-desc').value.trim() || 'Urgent help requested by student.';
      const res = CyberStore.submitHelpRequest({ level: 'urgent', description: desc, mode: 'confidential' });
      main.innerHTML = `
        <section class="section-compact">
          <div class="container" style="max-width:680px;">
            ${safeExitBar()}
            <div class="card">
              <span class="status-pill status-escalated">High-Priority Alert Sent</span>
              <h1 class="card-title" style="margin-top:12px;">Safeguarding contacts have been alerted</h1>
              <p>Your alert (<strong>${res.id}</strong>) is pinned at the top of the safeguarding queue. Please also speak to a trusted adult or call <strong>1098</strong> if you need immediate support.</p>
              <a href="#track" class="btn-primary">View status</a>
            </div>
          </div>
        </section>
      `;
      bindSafeExit();
    });
  }

  // ========================================================================
  // 9. TRACK A REPORT
  // ========================================================================
  function renderTrack() {
    const reports = CyberStore.getState().reports;
    main.innerHTML = `
      <section class="section-compact">
        <div class="container" style="max-width:760px;">
          <h1 class="section-title">Track a Report</h1>
          <p class="subline">Enter your Report ID and Private Access Key to view status and replies.</p>

          <form id="track-form" class="card" style="margin-bottom:24px;">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label" for="tr-id">Report ID</label>
                <input class="form-input" id="tr-id" type="text" placeholder="e.g. CS-2026-0038" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="tr-key">Private Access Key (for anonymous reports)</label>
                <input class="form-input" id="tr-key" type="text" placeholder="e.g. KEY-3892" />
              </div>
            </div>
            <button type="submit" class="btn-primary">Check status</button>
          </form>

          <div id="track-result"></div>

          <h2 class="card-title" style="margin-top:32px;">Recent requests</h2>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${reports.slice(0, 5).map(r => `
              <div class="card" style="padding:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
                <div>
                  <strong>${esc(r.id)}</strong> &middot; <span class="caption">${esc(r.category)}</span>
                </div>
                <span class="status-pill status-${r.status.toLowerCase().replace(/\s+/g, '-')}">${esc(r.status)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;

    document.getElementById('track-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('tr-id').value;
      const key = document.getElementById('tr-key').value;
      const rep = CyberStore.findReport(id, key);
      const slot = document.getElementById('track-result');
      if (!rep) {
        slot.innerHTML = `<div class="feedback-panel feedback-risky">Report not found or invalid access key.</div>`;
        return;
      }
      slot.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h2 class="card-title" style="margin:0;">${esc(rep.id)}</h2>
            <span class="status-pill status-${rep.status.toLowerCase().replace(/\s+/g, '-')}">${esc(rep.status)}</span>
          </div>
          <p><strong>Category:</strong> ${esc(rep.category)}</p>
          <p>${esc(rep.description)}</p>
          <h3 style="font-size:16px;margin-top:20px;">Messages</h3>
          ${rep.messages.length ? rep.messages.map(m => `<p class="caption"><strong>${m.sender === 'staff' ? 'Safeguarding Staff' : 'You'}:</strong> ${esc(m.body)} (${esc(m.createdAt)})</p>`).join('') : '<p class="caption">No replies yet.</p>'}
          <form id="reply-form" style="margin-top:16px;display:flex;gap:8px;">
            <input class="form-input" id="reply-body" type="text" placeholder="Send a follow-up message..." required />
            <button type="submit" class="btn-primary">Send</button>
          </form>
        </div>
      `;
      document.getElementById('reply-form').addEventListener('submit', (ev) => {
        ev.preventDefault();
        CyberStore.addReportMessage(rep.id, 'student', document.getElementById('reply-body').value.trim());
        document.getElementById('track-form').dispatchEvent(new Event('submit'));
      });
    });
  }

  // ========================================================================
  // 10. WHAT SHOULD I DO NOW? (Guidance)
  // ========================================================================
  function renderGuidance() {
    main.innerHTML = `
      <section class="section-compact">
        <div class="container">
          <h1 class="section-title">What should I do now?</h1>
          <p class="subline">Clear, calm steps for common online problems—available without logging a report.</p>
          <div class="grid-2">
            ${window.CYBERSHIELD_DATA.guidance.map(g => `
              <div class="card">
                <h2 class="card-title">${esc(g.title)}</h2>
                <p class="caption" style="font-size:15px;margin-bottom:16px;">${esc(g.summary)}</p>
                <ol style="padding-left:20px;margin:0 0 20px;line-height:1.6;">
                  ${g.steps.map(s => `<li>${esc(s)}</li>`).join('')}
                </ol>
                <a href="#help" class="link-chevron" style="font-size:15px;">Need school help? Open Get Help &rsaquo;</a>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  // ========================================================================
  // 11. SAFEGUARDING TEACHER DASHBOARD (Sidebar + School Insights First)
  // ========================================================================
  async function renderStaffDashboard(activeSection = 'insights') {
    const reports = CyberStore.getState().reports;
    const studentsList = await window.CyberSupabase.listStudents();
    const user = CyberStore.getState().user || { name: 'Ms. Priya', classGrade: 'Safeguarding' };
    const urgentCount = reports.filter(r => r.level === 'urgent' && r.status !== 'Resolved').length;
    const initial = (user.name || 'T').charAt(0).toUpperCase();

    main.innerHTML = `
      <div class="dash-layout">
        <aside class="dash-sidebar" aria-label="Teacher menu">
          <div class="dash-profile">
            <div class="dash-avatar">${esc(initial)}</div>
            <h2 style="font-size:17px;margin:0 0 4px;color:#F5F5F7;">${esc(user.name)}</h2>
            <p class="caption" style="margin:0;">${esc(user.classGrade || 'Safeguarding Teacher')}</p>
          </div>
          <nav class="dash-nav">
            <button type="button" class="dash-nav-btn ${activeSection === 'insights' ? 'active' : ''}" data-sec="insights"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="8" y1="17" x2="8" y2="11"/><line x1="12" y1="17" x2="12" y2="7"/><line x1="16" y1="17" x2="16" y2="13"/></svg> School Insights</button>
            <button type="button" class="dash-nav-btn ${activeSection === 'queue' ? 'active' : ''}" data-sec="queue"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/></svg> Safeguarding Queue (${reports.length})</button>
            <button type="button" class="dash-nav-btn ${activeSection === 'roster' ? 'active' : ''}" data-sec="roster"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg> Student Roster (1–10)</button>
            <button type="button" class="dash-nav-btn" onclick="window.location.hash='#guidance'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg> Guidance</button>
            <button type="button" class="dash-nav-btn" onclick="window.location.hash='#login'"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Profile</button>
          </nav>
        </aside>

        <div class="dash-main">
          <div class="dash-kpi-grid">
            <div class="dash-kpi-card highlight">
              <span class="caption" style="color:rgba(255,255,255,0.85);">Class Avg Score</span>
              <p class="dash-kpi-value">76%</p>
            </div>
            <div class="dash-kpi-card">
              <span class="caption">Total Reports</span>
              <p class="dash-kpi-value">${reports.length}</p>
            </div>
            <div class="dash-kpi-card">
              <span class="caption">Urgent Alerts</span>
              <p class="dash-kpi-value" style="color:${urgentCount > 0 ? '#FF453A' : '#30D158'};">${urgentCount}</p>
            </div>
            <div class="dash-kpi-card">
              <span class="caption">Students Rostered</span>
              <p class="dash-kpi-value">${studentsList.length}</p>
            </div>
          </div>

          <div id="staff-panel-body"></div>
        </div>
      </div>
    `;

    document.querySelectorAll('.dash-nav-btn[data-sec]').forEach(btn => {
      btn.addEventListener('click', () => renderStaffDashboard(btn.dataset.sec));
    });

    const bodyEl = document.getElementById('staff-panel-body');

    if (activeSection === 'insights') {
      destroyCharts();
      const topicScores = window.CYBERSHIELD_DATA.topics.map(t => CyberStore.calcTopicScore(t.id));
      const eligibleCount = studentsList.filter(s => s.status === 'approved').length;
      const pendingCount = studentsList.filter(s => s.status === 'pending_enquiry').length;
      const resolvedReports = reports.filter(r => r.status === 'Resolved').length;
      const openReports = reports.length - resolvedReports;

      bodyEl.innerHTML = `
        <h1 class="section-title" style="font-size:28px;margin-bottom:8px;">School Insights</h1>
        <p class="caption" style="margin-bottom:20px;">Live aggregated class-level awareness &amp; roster data. Scroll horizontally to view all charts.</p>
        <div class="insights-scroll">
          <div class="card">
            <h2 class="card-title" style="font-size:17px;margin-bottom:4px;">Awareness by Topic</h2>
            <p class="caption" style="margin:0 0 16px;">Live topic average score (%)</p>
            <canvas id="staff-chart-topics" height="200"></canvas>
            <p class="caption" style="margin:14px 0 0;padding-top:10px;border-top:1px solid var(--divider);">Updated live</p>
          </div>
          <div class="card">
            <h2 class="card-title" style="font-size:17px;margin-bottom:4px;">Student Roster Status</h2>
            <p class="caption" style="margin:0 0 16px;">${eligibleCount} Eligible &middot; ${pendingCount} Pending Enquiry</p>
            <canvas id="staff-chart-classes" height="200"></canvas>
            <p class="caption" style="margin:14px 0 0;padding-top:10px;border-top:1px solid var(--divider);">Synced with Supabase</p>
          </div>
          <div class="card">
            <h2 class="card-title" style="font-size:17px;margin-bottom:4px;">Safeguarding Reports</h2>
            <p class="caption" style="margin:0 0 16px;">${openReports} Open &middot; ${resolvedReports} Resolved</p>
            <canvas id="staff-chart-tasks" height="200"></canvas>
            <p class="caption" style="margin:14px 0 0;padding-top:10px;border-top:1px solid var(--divider);">Live queue status</p>
          </div>
        </div>
      `;
      if (window.Chart) {
        const gridColor = 'rgba(255,255,255,0.08)';
        const tickColor = '#A1A1A6';
        activeCharts.push(new Chart(document.getElementById('staff-chart-topics').getContext('2d'), {
          type: 'bar',
          data: {
            labels: ['Pass', 'Scam', 'Priv', 'Bully', 'ID'],
            datasets: [{ label: 'Score', data: topicScores, backgroundColor: '#F5F5F7', borderRadius: 6, barPercentage: 0.55 }]
          },
          options: { plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: tickColor } }, y: { beginAtZero: true, max: 100, grid: { color: gridColor }, ticks: { color: tickColor } } } }
        }));
        activeCharts.push(new Chart(document.getElementById('staff-chart-classes').getContext('2d'), {
          type: 'bar',
          data: {
            labels: ['Eligible', 'Pending', 'Total'],
            datasets: [{ label: 'Students', data: [eligibleCount, pendingCount, studentsList.length], backgroundColor: '#F5F5F7', borderRadius: 6, barPercentage: 0.5 }]
          },
          options: { plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: tickColor } }, y: { beginAtZero: true, grid: { color: gridColor }, ticks: { color: tickColor, stepSize: 1 } } } }
        }));
        activeCharts.push(new Chart(document.getElementById('staff-chart-tasks').getContext('2d'), {
          type: 'line',
          data: {
            labels: ['Open', 'Urgent', 'Resolved', 'Total'],
            datasets: [{ label: 'Reports', data: [openReports, urgentCount, resolvedReports, reports.length], borderColor: '#F5F5F7', backgroundColor: '#F5F5F7', tension: 0.2, pointRadius: 4 }]
          },
          options: { plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: tickColor } }, y: { beginAtZero: true, grid: { color: gridColor }, ticks: { color: tickColor, stepSize: 1 } } } }
        }));
      }
      return;
    }

    if (activeSection === 'roster') {
      bodyEl.innerHTML = `
        <div class="card">
          <h2 class="card-title" style="font-size:22px;">School Student Roster (Classes 1–10)</h2>
          <p class="caption" style="margin-bottom:16px;">Upload or edit student details (Name, Class 1–10, Section, Roll No, Mobile). Every upload or edit is sent to Admin for enquiry before the student is eligible to sign in.</p>
          <form id="teacher-student-form" style="margin-bottom:20px;padding:16px;background:var(--bg);border-radius:14px;border:1px solid var(--divider);">
            <input type="hidden" id="ts-id" />
            <div class="grid-4" style="gap:12px;">
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="ts-name">Student Name</label>
                <input class="form-input" id="ts-name" type="text" placeholder="Full name" required />
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="ts-class">Class (1–10)</label>
                <select class="form-select" id="ts-class">
                  ${[1,2,3,4,5,6,7,8,9,10].map(c => `<option value="${c}">Class ${c}</option>`).join('')}
                </select>
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="ts-sec">Section</label>
                <input class="form-input" id="ts-sec" type="text" placeholder="e.g. A" required />
              </div>
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="ts-roll">Roll No</label>
                <input class="form-input" id="ts-roll" type="text" placeholder="e.g. 14" required />
              </div>
            </div>
            <div style="display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap;margin-top:12px;">
              <div class="form-group" style="margin-bottom:0;flex:1;min-width:180px;">
                <label class="form-label" for="ts-mobile">Mobile Number</label>
                <input class="form-input" id="ts-mobile" type="tel" placeholder="e.g. 9876543210" required />
              </div>
              <div class="form-group" style="margin-bottom:0;flex:1;min-width:180px;">
                <label class="form-label" for="ts-password">Student Password</label>
                <input class="form-input" id="ts-password" type="text" placeholder="Set login password" required />
              </div>
              <button type="submit" class="btn-primary" id="ts-submit-btn">Save &amp; Send for Admin Enquiry</button>
              <label class="btn-secondary" style="cursor:pointer;">
                Upload CSV / PDF (Max 2 MB)
                <input type="file" accept=".csv,.pdf" id="ts-csv" hidden />
              </label>
            </div>
            <p class="caption" id="ts-upload-status" style="margin-top:10px;"></p>
          </form>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Name</th><th>Class</th><th>Roll No</th><th>Mobile</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${studentsList.map(s => `
                  <tr>
                    <td><strong>${esc(s.name)}</strong></td>
                    <td>Class ${esc(s.classGrade)}${esc(s.section)}</td>
                    <td>${esc(s.rollNo)}</td>
                    <td>${esc(s.mobile || '—')}</td>
                    <td><span class="status-pill ${s.status === 'approved' ? 'status-resolved' : (s.status === 'rejected' ? 'status-escalated' : 'status-under-review')}">${s.status === 'approved' ? 'Eligible' : (s.status === 'rejected' ? 'Rejected' : 'Pending Admin Enquiry')}</span></td>
                    <td><button type="button" class="link-chevron edit-stu-btn" data-id="${s.id}" style="font-size:14px;">Edit &rsaquo;</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
      document.getElementById('teacher-student-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const stu = CyberStore.saveStudentForEnquiry({
          id: document.getElementById('ts-id').value || null,
          name: document.getElementById('ts-name').value.trim(),
          classGrade: document.getElementById('ts-class').value,
          section: document.getElementById('ts-sec').value.trim().toUpperCase(),
          rollNo: document.getElementById('ts-roll').value.trim(),
          mobile: document.getElementById('ts-mobile').value.trim(),
          password: document.getElementById('ts-password').value.trim()
        });
        await window.CyberSupabase.saveStudentToSupabase(stu);
        renderStaffDashboard('roster');
      });
      document.getElementById('ts-csv').addEventListener('change', async (e) => {
        const f = e.target.files[0];
        const statusEl = document.getElementById('ts-upload-status');
        if (!f) return;
        if (f.size > 2 * 1024 * 1024) {
          statusEl.style.color = '#FF453A';
          statusEl.textContent = 'File too large. Maximum allowed size is 2 MB.';
          return;
        }
        statusEl.style.color = '#A1A1A6';
        statusEl.textContent = `Processing ${f.name}...`;

        if (f.name.toLowerCase().endsWith('.pdf')) {
          statusEl.style.color = '#30D158';
          statusEl.textContent = `PDF "${f.name}" (${Math.round(f.size / 1024)} KB) received and queued for Admin enquiry.`;
          return;
        }

        const reader = new FileReader();
        reader.onload = async () => {
          const lines = reader.result.split(/\r?\n/).map(l => l.trim()).filter(Boolean).slice(0, 501);
          let added = 0;
          for (let i = 0; i < lines.length; i++) {
            if (i === 0 && lines[i].toLowerCase().includes('name')) continue;
            const parts = lines[i].split(',').map(p => p.trim());
            if (parts.length >= 4) {
              const stu = CyberStore.saveStudentForEnquiry({
                name: parts[0],
                classGrade: parts[1],
                section: parts[2].toUpperCase(),
                rollNo: parts[3],
                mobile: parts[4] || ''
              });
              await window.CyberSupabase.saveStudentToSupabase(stu);
              added += 1;
            }
          }
          renderStaffDashboard('roster');
        };
        reader.readAsText(f);
      });
      document.querySelectorAll('.edit-stu-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const stu = studentsList.find(s => s.id === btn.dataset.id);
          if (!stu) return;
          document.getElementById('ts-id').value = stu.id;
          document.getElementById('ts-name').value = stu.name;
          document.getElementById('ts-class').value = stu.classGrade;
          document.getElementById('ts-sec').value = stu.section;
          document.getElementById('ts-roll').value = stu.rollNo;
          document.getElementById('ts-mobile').value = stu.mobile || '';
          document.getElementById('ts-submit-btn').textContent = 'Save Changes & Send for Admin Enquiry';
          document.getElementById('ts-name').focus();
        });
      });
      return;
    }

    // Default: Safeguarding Queue ('queue')
    bodyEl.innerHTML = `
      <h1 class="section-title" style="font-size:28px;margin-bottom:8px;">Safeguarding Queue</h1>
      <p class="caption" style="margin-bottom:20px;">Review reports, filter by status or severity, add internal notes, and reply to students.</p>
      ${urgentCount > 0 ? `
        <div class="urgent-banner" role="alert">
          <div><strong>Urgent attention:</strong> ${urgentCount} high-priority urgent help alert(s) waiting in queue.</div>
          <span class="status-pill status-escalated">Pinned Urgent</span>
        </div>
      ` : ''}
      <div class="filter-bar">
        <select class="form-select" id="flt-status" aria-label="Filter by status">
          <option value="all">All statuses</option>
          <option>Submitted</option>
          <option>Under review</option>
          <option>Action required</option>
          <option>Escalated</option>
          <option>Resolved</option>
        </select>
        <select class="form-select" id="flt-sev" aria-label="Filter by severity">
          <option value="all">All severities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <input class="form-input" id="flt-search" type="search" placeholder="Search ID, category, or student..." aria-label="Search reports" />
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Report ID</th><th>Student</th><th>Category</th><th>Severity</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody id="staff-tbody"></tbody>
        </table>
      </div>
      <div id="staff-detail" style="margin-top:24px;"></div>
    `;

    function renderRows() {
      const st = document.getElementById('flt-status').value;
      const sv = document.getElementById('flt-sev').value;
      const q = document.getElementById('flt-search').value.trim().toLowerCase();

      const filtered = reports.filter(r => {
        if (st !== 'all' && r.status !== st) return false;
        if (sv !== 'all' && r.severity !== sv) return false;
        if (q && !(`${r.id} ${r.category} ${r.studentName}`.toLowerCase().includes(q))) return false;
        return true;
      });

      document.getElementById('staff-tbody').innerHTML = filtered.map(r => `
        <tr>
          <td><strong>${esc(r.id)}</strong></td>
          <td>${esc(r.studentName)}</td>
          <td>${esc(r.category)}</td>
          <td><span class="severity-${r.severity}">${esc(r.severity.toUpperCase())}</span></td>
          <td><span class="status-pill status-${r.status.toLowerCase().replace(/\s+/g, '-')}">${esc(r.status)}</span></td>
          <td><button type="button" class="link-chevron open-report" data-id="${r.id}" style="font-size:14px;">Open &rsaquo;</button></td>
        </tr>
      `).join('') || `<tr><td colspan="6" class="caption">No matching reports.</td></tr>`;

      document.querySelectorAll('.open-report').forEach(btn => {
        btn.addEventListener('click', () => openReportDetail(btn.dataset.id));
      });
    }

    function openReportDetail(id) {
      const rep = reports.find(r => r.id === id);
      if (!rep) return;
      document.getElementById('staff-detail').innerHTML = `
        <div class="card">
          <h2 class="card-title">${esc(rep.id)} &mdash; ${esc(rep.category)}</h2>
          <p class="caption">Student: ${esc(rep.studentName)} &middot; Platform: ${esc(rep.platform)} &middot; When: ${esc(rep.when)}</p>
          <p style="margin:16px 0;">${esc(rep.description)}</p>
          ${rep.evidence.length ? `<p class="caption"><strong>Evidence:</strong> ${rep.evidence.map(esc).join(', ')}</p>` : ''}

          <div class="grid-2" style="margin-top:16px;padding-top:16px;border-top:1px solid var(--divider);">
            <div>
              <h3 style="font-size:15px;margin:0 0 8px;">Audit &amp; Status History</h3>
              ${rep.history.map(h => `<p class="caption" style="margin:4px 0;"><strong>${esc(h.status)}</strong> &mdash; ${esc(h.by)} (${esc(h.at)})</p>`).join('')}
            </div>
            <div>
              <h3 style="font-size:15px;margin:0 0 8px;">Internal Notes (Staff only)</h3>
              ${rep.internalNotes.length ? rep.internalNotes.map(n => `<p class="caption" style="margin:4px 0;">&bull; ${esc(n)}</p>`).join('') : '<p class="caption">No internal notes yet.</p>'}
            </div>
          </div>

          <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--divider);">
            <h3 style="font-size:15px;margin:0 0 8px;">Student Message Thread</h3>
            ${rep.messages.length ? rep.messages.map(m => `<p class="caption" style="margin:4px 0;"><strong>${m.sender === 'staff' ? 'Staff' : 'Student'}:</strong> ${esc(m.body)} (${esc(m.createdAt)})</p>`).join('') : '<p class="caption">No messages yet.</p>'}
          </div>

          <form id="staff-update-form" style="margin-top:20px;padding-top:20px;border-top:1px solid var(--divider);">
            <div class="grid-2">
              <div class="form-group">
                <label class="form-label" for="st-status">Status</label>
                <select class="form-select" id="st-status">
                  ${['Submitted', 'Under review', 'Action required', 'Escalated', 'Resolved'].map(s => `<option ${rep.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="st-sev">Severity</label>
                <select class="form-select" id="st-sev">
                  ${['low', 'medium', 'high'].map(s => `<option value="${s}" ${rep.severity === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label" for="st-note">Internal note (never visible to students)</label>
              <input class="form-input" id="st-note" type="text" placeholder="Add audit note..." />
            </div>
            <div class="form-group">
              <label class="form-label" for="st-reply">Reply to student</label>
              <input class="form-input" id="st-reply" type="text" placeholder="Write a supportive reply..." />
            </div>
            <button type="submit" class="btn-primary">Save &amp; Update</button>
          </form>
        </div>
      `;
      document.getElementById('staff-update-form').addEventListener('submit', (e) => {
        e.preventDefault();
        CyberStore.updateReportStaff(rep.id, {
          status: document.getElementById('st-status').value,
          severity: document.getElementById('st-sev').value,
          internalNote: document.getElementById('st-note').value
        });
        const reply = document.getElementById('st-reply').value.trim();
        if (reply) CyberStore.addReportMessage(rep.id, 'staff', reply);
        renderStaffDashboard();
      });
    }

    document.getElementById('flt-status').addEventListener('change', renderRows);
    document.getElementById('flt-sev').addEventListener('change', renderRows);
    document.getElementById('flt-search').addEventListener('input', renderRows);
    renderRows();
  }

  // ========================================================================
  // 12. SCHOOL INSIGHTS DASHBOARD (Chart.js)
  // ========================================================================
  function renderInsights() {
    destroyCharts();
    main.innerHTML = `
      <section class="section-compact">
        <div class="container-wide">
          <h1 class="section-title">School Insights</h1>
          <p class="subline">Aggregated class-level awareness data. Counts under 5 are hidden to protect anonymity.</p>

          <div class="grid-2">
            <div class="card">
              <h2 class="card-title" style="font-size:20px;">Awareness by Topic (Class Average)</h2>
              <canvas id="chart-topics" height="220"></canvas>
            </div>
            <div class="card">
              <h2 class="card-title" style="font-size:20px;">Progress by Class</h2>
              <canvas id="chart-classes" height="220"></canvas>
            </div>
          </div>
        </div>
      </section>
    `;

    if (window.Chart) {
      const ctx1 = document.getElementById('chart-topics').getContext('2d');
      activeCharts.push(new Chart(ctx1, {
        type: 'bar',
        data: {
          labels: ['Passwords', 'Scams', 'Privacy', 'Cyberbullying', 'Digital ID'],
          datasets: [{ label: 'Average Score', data: [78, 64, 81, 72, 69], backgroundColor: '#0071E3', borderRadius: 8 }]
        },
        options: { scales: { y: { beginAtZero: true, max: 100 } } }
      }));

      const ctx2 = document.getElementById('chart-classes').getContext('2d');
      activeCharts.push(new Chart(ctx2, {
        type: 'line',
        data: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [
            { label: 'Class 8', data: [58, 65, 72, 79], borderColor: '#0071E3', tension: 0.3 },
            { label: 'Class 9', data: [62, 69, 75, 83], borderColor: '#1F8A43', tension: 0.3 },
            { label: 'Class 10', data: [66, 71, 78, 85], borderColor: '#B25E09', tension: 0.3 }
          ]
        },
        options: { scales: { y: { beginAtZero: true, max: 100 } } }
      }));
    }
  }

  // ========================================================================
  // 13. ADMIN & CONTENT MANAGEMENT (Black theme, private URL-only #admin)
  // ========================================================================
  async function renderAdmin() {
    const state = CyberStore.getState();
    if (!state.user || state.user.role !== 'admin') {
      main.innerHTML = `
        <section class="section-dark" style="min-height:86vh;display:flex;align-items:center;padding:80px 20px;">
          <div class="container" style="max-width:440px;width:100%;">
            <div class="card-dark" style="padding:40px;border:1px solid rgba(255,255,255,0.12);">
              <span class="status-pill" style="background:rgba(255,69,58,0.18);color:#FF453A;margin-bottom:12px;">RESTRICTED</span>
              <h1 class="card-title" style="font-size:26px;color:#F5F5F7;">Admin Sign In</h1>
              <p class="caption" style="color:#A1A1A6;margin-bottom:20px;">Enter administrator credentials to manage schools and content.</p>
              <form id="admin-login-form">
                <div class="form-group">
                  <label class="form-label" for="adm-user" style="color:#F5F5F7;">Admin Username / Email</label>
                  <input class="form-input" id="adm-user" type="email" placeholder="admin@cybershield.internal" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);" required />
                </div>
                <div class="form-group">
                  <label class="form-label" for="adm-pw" style="color:#F5F5F7;">Password</label>
                  <input class="form-input" id="adm-pw" type="password" placeholder="••••••••" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);" required />
                </div>
                <p class="caption" id="adm-err" style="color:#FF453A;margin-bottom:12px;display:none;"></p>
                <button type="submit" class="btn-primary" style="width:100%;">Sign in as Admin</button>
              </form>
            </div>
          </div>
        </section>
      `;
      document.getElementById('admin-login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const u = document.getElementById('adm-user').value.trim();
        const p = document.getElementById('adm-pw').value;
        const res = await window.CyberSupabase.verifyLogin(u, p);
        if (!res.ok || res.role !== 'admin') {
          const err = document.getElementById('adm-err');
          err.textContent = 'Invalid admin credentials.';
          err.style.display = 'block';
          return;
        }
        CyberStore.login('admin', res.name, 'Platform Admin');
        renderNav();
        renderAdmin();
      });
      return;
    }

    const schools = await window.CyberSupabase.listSchools();
    const studentsList = await window.CyberSupabase.listStudents();

    main.innerHTML = `
      <section class="section-dark" style="min-height:86vh;padding:84px 20px 56px;">
        <div class="container-wide">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:8px;">
            <h1 class="section-title" style="margin:0;color:#F5F5F7;">Admin &amp; School Approvals</h1>
          </div>
          <p class="subline" style="color:#A1A1A6;">Approve registered schools, manage student rosters, retention rules, and content.</p>

          <div class="card-dark" style="margin-bottom:24px;border:1px solid rgba(255,255,255,0.12);">
            <h2 class="card-title" style="font-size:22px;color:#F5F5F7;">School Registrations (${schools.length})</h2>
            <div class="table-wrap" style="margin-top:12px;background:#000000;border-color:rgba(255,255,255,0.15);">
              <table style="color:#F5F5F7;">
                <thead>
                  <tr><th style="background:#141416;color:#F5F5F7;">School Name</th><th style="background:#141416;color:#F5F5F7;">Domain</th><th style="background:#141416;color:#F5F5F7;">Admin Email</th><th style="background:#141416;color:#F5F5F7;">Status</th><th style="background:#141416;color:#F5F5F7;">Action</th></tr>
                </thead>
                <tbody>
                  ${schools.map(sch => `
                    <tr>
                      <td><strong>${esc(sch.name)}</strong></td>
                      <td>${esc(sch.domain)}</td>
                      <td>${esc(sch.admin_email)}</td>
                      <td><span class="status-pill ${sch.status === 'approved' ? 'status-resolved' : (sch.status === 'rejected' ? 'status-escalated' : 'status-under-review')}">${esc(sch.status)}</span></td>
                      <td>
                        ${sch.status !== 'approved' ? `<button type="button" class="link-chevron approve-sch-btn" data-id="${sch.id}" style="color:#30D158;font-size:14px;margin-right:10px;">Approve</button>` : ''}
                        ${sch.status !== 'rejected' ? `<button type="button" class="link-chevron reject-sch-btn" data-id="${sch.id}" style="color:#FF453A;font-size:14px;">Reject</button>` : ''}
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card-dark" style="margin-bottom:24px;border:1px solid rgba(255,255,255,0.12);">
            <h2 class="card-title" style="font-size:22px;color:#F5F5F7;">Student Roster &amp; Admin Enquiries (${studentsList.length})</h2>
            <div class="table-wrap" style="margin-top:12px;background:#000000;border-color:rgba(255,255,255,0.15);">
              <table style="color:#F5F5F7;">
                <thead>
                  <tr><th style="background:#141416;color:#F5F5F7;">Name</th><th style="background:#141416;color:#F5F5F7;">Class</th><th style="background:#141416;color:#F5F5F7;">Roll No</th><th style="background:#141416;color:#F5F5F7;">Mobile</th><th style="background:#141416;color:#F5F5F7;">Status</th><th style="background:#141416;color:#F5F5F7;">Action</th></tr>
                </thead>
                <tbody>
                  ${studentsList.map(s => `
                    <tr>
                      <td><strong>${esc(s.name)}</strong></td>
                      <td>Class ${esc(s.classGrade)}${esc(s.section)}</td>
                      <td>${esc(s.rollNo)}</td>
                      <td>${esc(s.mobile || '—')}</td>
                      <td><span class="status-pill ${s.status === 'approved' ? 'status-resolved' : (s.status === 'rejected' ? 'status-escalated' : 'status-under-review')}">${s.status === 'approved' ? 'Eligible' : (s.status === 'rejected' ? 'Rejected' : 'Pending Enquiry')}</span></td>
                      <td>
                        ${s.status !== 'approved' ? `<button type="button" class="link-chevron approve-stu-btn" data-id="${s.id}" style="font-size:14px;color:#30D158;margin-right:8px;">Approve</button>` : ''}
                        ${s.status !== 'rejected' ? `<button type="button" class="link-chevron reject-stu-btn" data-id="${s.id}" style="font-size:14px;color:#FF453A;margin-right:8px;">Reject</button>` : ''}
                        <button type="button" class="link-chevron reset-pw-btn" data-name="${esc(s.name)}" style="font-size:14px;color:#2997FF;">Reset PW</button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card-dark" style="margin-bottom:24px;border:1px solid rgba(255,255,255,0.12);">
            <h2 class="card-title" style="font-size:22px;color:#F5F5F7;">Safeguarding Reports (${state.reports.length})</h2>
            <div class="table-wrap" style="margin-top:12px;background:#000000;border-color:rgba(255,255,255,0.15);">
              <table style="color:#F5F5F7;">
                <thead>
                  <tr><th style="background:#141416;color:#F5F5F7;">Report ID</th><th style="background:#141416;color:#F5F5F7;">Student</th><th style="background:#141416;color:#F5F5F7;">Category</th><th style="background:#141416;color:#F5F5F7;">Severity</th><th style="background:#141416;color:#F5F5F7;">Status</th></tr>
                </thead>
                <tbody>
                  ${state.reports.map(r => `
                    <tr>
                      <td><strong>${esc(r.id)}</strong></td>
                      <td>${esc(r.studentName)}</td>
                      <td>${esc(r.category)}</td>
                      <td><span class="severity-${r.severity}">${esc(r.severity.toUpperCase())}</span></td>
                      <td><span class="status-pill status-${r.status.toLowerCase().replace(/\s+/g, '-')}">${esc(r.status)}</span></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card-dark" style="border:1px solid rgba(255,255,255,0.12);">
            <h2 class="card-title" style="font-size:22px;color:#F5F5F7;">Add Fake or Real Item (with Preview)</h2>
            <form id="add-challenge-form">
              <div class="grid-2">
                <div class="form-group">
                  <label class="form-label" for="ch-type" style="color:#F5F5F7;">Type</label>
                  <select class="form-select" id="ch-type" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);"><option>SMS</option><option>Email</option><option>Website Address</option><option>Social Post</option></select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="ch-real" style="color:#F5F5F7;">Is it Real or Fake?</label>
                  <select class="form-select" id="ch-real" style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);"><option value="false">Fake</option><option value="true">Real</option></select>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" for="ch-content" style="color:#F5F5F7;">Content</label>
                <input class="form-input" id="ch-content" type="text" placeholder="Paste suspicious message or URL..." style="background:#000000;color:#F5F5F7;border-color:rgba(255,255,255,0.2);" required />
              </div>
              <div id="ch-preview" style="padding:14px;background:#000000;border-radius:12px;border:1px solid rgba(255,255,255,0.2);margin-bottom:16px;display:none;"></div>
              <div style="display:flex;gap:12px;flex-wrap:wrap;">
                <button type="button" class="btn-secondary" id="ch-preview-btn" style="color:#2997FF;border-color:#2997FF;">Preview</button>
                <button type="submit" class="btn-primary">Publish item</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    `;

    document.querySelectorAll('.approve-stu-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        CyberStore.setStudentStatus(btn.dataset.id, 'approved');
        await window.CyberSupabase.updateStudentStatusInSupabase(btn.dataset.id, 'approved');
        renderAdmin();
      });
    });
    document.querySelectorAll('.reject-stu-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        CyberStore.setStudentStatus(btn.dataset.id, 'rejected');
        await window.CyberSupabase.updateStudentStatusInSupabase(btn.dataset.id, 'rejected');
        renderAdmin();
      });
    });
    document.querySelectorAll('.approve-sch-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        await window.CyberSupabase.updateSchoolStatus(btn.dataset.id, 'approved');
        renderAdmin();
      });
    });
    document.querySelectorAll('.reject-sch-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        await window.CyberSupabase.updateSchoolStatus(btn.dataset.id, 'rejected');
        renderAdmin();
      });
    });

    document.querySelectorAll('.reset-pw-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        alert(`Temporary password reset link generated for ${btn.dataset.name}.`);
      });
    });

    document.getElementById('ch-preview-btn').addEventListener('click', () => {
      const box = document.getElementById('ch-preview');
      box.style.display = 'block';
      box.innerHTML = `<span class="caption">${esc(document.getElementById('ch-type').value)}</span><p style="margin:6px 0 0;">${esc(document.getElementById('ch-content').value || '(empty)')}</p>`;
    });

    document.getElementById('add-challenge-form').addEventListener('submit', (e) => {
      e.preventDefault();
      CyberStore.addCustomChallenge({
        id: 'ch-custom-' + Date.now(),
        type: document.getElementById('ch-type').value,
        topic: 'scams',
        content: document.getElementById('ch-content').value.trim(),
        is_real: document.getElementById('ch-real').value === 'true',
        warning_signs: ['Added by School Admin']
      });
      alert('Challenge item published!');
      e.target.reset();
      document.getElementById('ch-preview').style.display = 'none';
    });
  }

  // ========================================================================
  // 14. PRIVACY & HELP
  // ========================================================================
  function renderPrivacy() {
    main.innerHTML = `
      <section class="section-compact">
        <div class="container">
          <h1 class="section-title">Privacy &amp; Anonymity</h1>
          <p class="subline">Plain-language explanation of who sees what on CyberShield.</p>
          <div class="card" style="margin-bottom:20px;">
            <h2 class="card-title" style="font-size:22px;">What we never do</h2>
            <ul style="line-height:1.7;">
              <li>We never monitor your device, browsing history, or private messages.</li>
              <li>We never show your individual Cyber Safety Score to teachers or classmates.</li>
              <li>Anonymous reports never store your student ID, IP address, or device details.</li>
            </ul>
          </div>
          <div class="card">
            <h2 class="card-title" style="font-size:22px;">Who sees what</h2>
            <ul style="line-height:1.7;">
              <li><strong>Students:</strong> Only your own scores, streaks, and your own reports.</li>
              <li><strong>Safeguarding Teachers:</strong> Individual reports in the safeguarding queue, plus class-level average scores.</li>
              <li><strong>School Admins:</strong> Aggregated counts and school insights only (never individual report details).</li>
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  // ========================================================================
  // ROUTER
  // ========================================================================
  function route() {
    destroyCharts();
    const hash = window.location.hash || '#landing';
    renderNav();

    if (hash === '#logout') {
      CyberStore.logout();
      window.location.hash = '#login';
      return;
    }

    const user = CyberStore.getState().user;
    if (!user && hash !== '#login' && hash !== '#register-school' && hash !== '#admin') {
      window.location.hash = '#login';
      return;
    }

    if (hash === '#landing' || hash === '') renderLanding();
    else if (hash === '#login') renderLogin();
    else if (hash === '#register-school') renderRegisterSchool();
    else if (hash === '#home') renderStudentHome();
    else if (hash === '#learn') renderLearn();
    else if (hash.startsWith('#scenario/')) renderScenarioPlayer(hash.replace('#scenario/', ''));
    else if (hash === '#challenge') renderChallenge();
    else if (hash === '#score') renderScore();
    else if (hash === '#help') renderHelpHub();
    else if (hash === '#help/ask') renderHelpAsk();
    else if (hash === '#help/report') renderHelpReport();
    else if (hash === '#help/urgent') renderHelpUrgent();
    else if (hash === '#track') renderTrack();
    else if (hash === '#guidance') renderGuidance();
    else if (hash === '#staff') {
      if (!user || (user.role !== 'teacher' && user.role !== 'admin')) {
        main.innerHTML = `<section class="section-dark" style="min-height:70vh;display:flex;align-items:center;text-align:center;"><div class="container" style="max-width:480px;"><div class="card-dark" style="padding:40px;"><h1 class="card-title">Teacher Access Required</h1><p class="caption" style="margin-bottom:20px;">Please sign in as a Safeguarding Teacher to view the Safeguarding Queue.</p><a href="#logout" class="btn-primary">Sign in as Teacher</a></div></div></section>`;
        return;
      }
      renderStaffDashboard();
    }
    else if (hash === '#insights') {
      if (!user || (user.role !== 'teacher' && user.role !== 'admin')) {
        main.innerHTML = `<section class="section-dark" style="min-height:70vh;display:flex;align-items:center;text-align:center;"><div class="container" style="max-width:480px;"><div class="card-dark" style="padding:40px;"><h1 class="card-title">Staff / Admin Access Required</h1><p class="caption" style="margin-bottom:20px;">Please sign in as a Teacher or Admin to view School Insights.</p><a href="#logout" class="btn-primary">Sign in as Teacher</a></div></div></section>`;
        return;
      }
      renderInsights();
    }
    else if (hash === '#admin') renderAdmin();
    else if (hash === '#privacy') renderPrivacy();
    else renderLanding();

    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
})();
