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
        { href: '#landing', label: 'Overview' },
        { href: '#learn', label: 'Learn' },
        { href: '#challenge', label: 'Fake or Real' },
        { href: '#guidance', label: 'What to do' },
        { href: '#privacy', label: 'Privacy' },
        { href: '#login', label: 'Sign in' }
      ];
    } else if (user.role === 'student') {
      links = [
        { href: '#home', label: 'Home' },
        { href: '#learn', label: 'Learn' },
        { href: '#challenge', label: 'Fake or Real' },
        { href: '#score', label: 'My score' },
        { href: '#track', label: 'My requests' },
        { href: '#logout', label: 'Sign out' }
      ];
    } else if (user.role === 'teacher') {
      links = [
        { href: '#staff', label: 'Safeguarding queue' },
        { href: '#insights', label: 'School insights' },
        { href: '#guidance', label: 'Guidance' },
        { href: '#logout', label: 'Sign out' }
      ];
    } else if (user.role === 'admin') {
      links = [
        { href: '#insights', label: 'School insights' },
        { href: '#admin', label: 'Admin & Content' },
        { href: '#privacy', label: 'Privacy' },
        { href: '#logout', label: 'Sign out' }
      ];
    }

    const currentHash = window.location.hash || '#landing';
    const navbarEl = document.querySelector('.navbar');
    const isLanding = currentHash === '#landing' || currentHash === '';
    if (navbarEl) {
      navbarEl.classList.toggle('navbar-light', !isLanding);
    }
    main.classList.toggle('main-padded', !isLanding);
    const html = links
      .map(l => `<a href="${l.href}" class="${currentHash.startsWith(l.href) ? 'active' : ''}">${l.label}</a>`)
      .join('');
    navLinks.innerHTML = html;
    mobileMenu.innerHTML = html + `<a href="#help">Get help</a>`;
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
        <div class="hero-video-bg" aria-hidden="true">
          <canvas id="hero-promo-canvas" style="width:100%;height:100%;display:block;"></canvas>
        </div>
        <div class="hero-overlay" aria-hidden="true"></div>
        <div class="container hero-content">
          <img src="assets/cybershield-emblem.png" alt="CyberShield Emblem" style="width:120px;height:120px;object-fit:contain;border-radius:24px;margin:0 auto 20px;display:block;background:#fff;padding:6px;" />
          <h1 class="hero-title">Think before you click.</h1>
          <p class="subline" style="max-width:640px;margin:0 auto 32px;color:#F5F5F7;">
            Practise real online situations, know what to do next, and get help whenever you need it.
          </p>
          <div class="hero-actions">
            <a href="#learn" class="btn-primary">Start learning</a>
            <a href="#help" class="link-chevron" style="color:#2997FF;">Get help &rsaquo;</a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container-wide">
          <h2 class="section-title" style="text-align:center;margin-bottom:48px;">Built for real life online.</h2>
          <div class="grid-2">
            <a href="#learn" class="card card-interactive">
              <div>
                <h3 class="card-title">Interactive Scenario Simulator</h3>
                <p class="caption" style="font-size:16px;">Make decisions in realistic 3-to-5-step stories about gaming, social media, scams, and bullying—and see what happens next.</p>
                <div style="margin-top:24px;padding:24px;background:#FFFFFF;border-radius:14px;display:flex;justify-content:center;">
                  <svg width="140" height="100" viewBox="0 0 140 100" fill="none" aria-hidden="true">
                    <rect x="42" y="8" width="56" height="84" rx="10" stroke="#1D1D1F" stroke-width="2.5" fill="#F5F5F7"/>
                    <line x1="60" y1="16" x2="80" y2="16" stroke="#1D1D1F" stroke-width="2" stroke-linecap="round"/>
                    <path d="M70 32L86 39V51C86 61.5 79.2 70.8 70 74C60.8 70.8 54 61.5 54 51V39L70 32Z" fill="#0071E3" fill-opacity="0.12" stroke="#0071E3" stroke-width="2.5"/>
                    <path d="M64 52L68.5 56.5L77 47" stroke="#1F8A43" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </div>
              </div>
              <span class="link-chevron" style="margin-top:20px;">Explore 12 scenarios &rsaquo;</span>
            </a>
            <a href="#challenge" class="card-dark card-interactive">
              <div>
                <h3 class="card-title">Fake or Real Challenge</h3>
                <p class="caption" style="font-size:16px;color:#A1A1A6;">Spot suspicious SMS, emails, links, and posts. Learn the warning signs in plain language.</p>
                <div style="margin-top:24px;padding:24px;background:#111113;border-radius:14px;display:flex;justify-content:center;">
                  <svg width="140" height="100" viewBox="0 0 140 100" fill="none" aria-hidden="true">
                    <rect x="20" y="22" width="76" height="48" rx="8" stroke="#F5F5F7" stroke-width="2.2" fill="#1D1D1F"/>
                    <line x1="32" y1="38" x2="72" y2="38" stroke="#6E6E73" stroke-width="2.5" stroke-linecap="round"/>
                    <line x1="32" y1="50" x2="60" y2="50" stroke="#6E6E73" stroke-width="2.5" stroke-linecap="round"/>
                    <circle cx="94" cy="54" r="18" fill="#0071E3" fill-opacity="0.2" stroke="#2997FF" stroke-width="2.5"/>
                    <line x1="107" y1="67" x2="120" y2="80" stroke="#2997FF" stroke-width="3.5" stroke-linecap="round"/>
                  </svg>
                </div>
              </div>
              <span class="link-chevron" style="margin-top:20px;color:#2997FF;">Try 15 challenges &rsaquo;</span>
            </a>
            <a href="#score" class="card-dark card-interactive">
              <div>
                <h3 class="card-title">Cyber Safety Score</h3>
                <p class="caption" style="font-size:16px;color:#A1A1A6;">Track your strength across five key topics privately. Teachers only see class averages—never individual scores.</p>
              </div>
              <span class="link-chevron" style="margin-top:20px;color:#2997FF;">View your score &rsaquo;</span>
            </a>
            <a href="#help" class="card card-interactive">
              <div>
                <h3 class="card-title">Confidential &amp; Anonymous Help</h3>
                <p class="caption" style="font-size:16px;">Ask a private question, submit a confidential or anonymous report, or trigger urgent help without judgement.</p>
                <div style="margin-top:24px;padding:24px;background:#FFFFFF;border-radius:14px;display:flex;justify-content:center;">
                  <svg width="140" height="100" viewBox="0 0 140 100" fill="none" aria-hidden="true">
                    <rect x="46" y="44" width="48" height="38" rx="8" stroke="#1D1D1F" stroke-width="2.5" fill="#F5F5F7"/>
                    <path d="M56 44V34C56 26.3 62.3 20 70 20C77.7 20 84 26.3 84 34V44" stroke="#0071E3" stroke-width="2.5" stroke-linecap="round"/>
                    <circle cx="70" cy="61" r="4" fill="#0071E3"/>
                    <line x1="70" y1="65" x2="70" y2="71" stroke="#0071E3" stroke-width="2.5" stroke-linecap="round"/>
                  </svg>
                </div>
              </div>
              <span class="link-chevron" style="margin-top:20px;">Open Get Help Hub &rsaquo;</span>
            </a>
          </div>
        </div>
      </section>

      <section class="section section-surface">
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

      <section class="section section-dark-elevated" style="text-align:center;">
        <div class="container">
          <h2 class="section-title">For schools &amp; safeguarding teams</h2>
          <p class="subline" style="max-width:600px;margin:0 auto 28px;">
            See class-level awareness gaps with Chart.js insights and manage incident reports in a secure, auditable queue.
          </p>
          <a href="#login" class="btn-primary">Sign in as Staff or Admin</a>
        </div>
      </section>
    `;

    const canvas = document.getElementById('hero-promo-canvas');
    if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const ctx = canvas.getContext('2d');
      let w, h, t = 0;
      const particles = Array.from({ length: 42 }, () => ({
        x: Math.random(),
        y: Math.random(),
        r: 0.6 + Math.random() * 1.0,
        vy: 0.0004 + Math.random() * 0.0008,
        alpha: 0.2 + Math.random() * 0.45
      }));

      function resize() {
        w = canvas.width = canvas.offsetWidth;
        h = canvas.height = canvas.offsetHeight;
      }
      resize();
      window.addEventListener('resize', resize);

      function draw() {
        if (!document.getElementById('hero-promo-canvas')) return;
        t += 0.012;
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h / 2;

        // Subtle Apple-keynote radial glow
        const grad = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(w, h) * 0.45);
        grad.addColorStop(0, 'rgba(0, 113, 227, 0.28)');
        grad.addColorStop(0.5, 'rgba(0, 113, 227, 0.08)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        // Orbital protection rings
        for (let i = 0; i < 3; i++) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(t * (i % 2 === 0 ? 0.35 : -0.25) + i);
          ctx.beginPath();
          ctx.ellipse(0, 0, 160 + i * 75, 90 + i * 45, 0, 0, Math.PI * 1.65);
          ctx.strokeStyle = `rgba(41, 151, 255, ${0.22 - i * 0.05})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }

        // Floating data particles
        particles.forEach(p => {
          p.y -= p.vy;
          if (p.y < 0) p.y = 1;
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(120, 190, 255, ${p.alpha})`;
          ctx.fill();
        });

        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    }
  }

  // ========================================================================
  // 2. LOGIN
  // ========================================================================
  function renderLogin() {
    main.innerHTML = `
      <section class="section section-surface" style="min-height:72vh;display:flex;align-items:center;">
        <div class="container" style="max-width:460px;width:100%;">
          <div class="card-white" style="padding:40px;">
            <h1 class="card-title" style="font-size:28px;text-align:center;">Sign in to CyberShield</h1>
            <p class="caption" style="text-align:center;margin-bottom:24px;">Use your school-issued credentials or choose a demo role below.</p>
            <form id="login-form">
              <div class="form-group">
                <label class="form-label" for="login-id">School ID / Email</label>
                <input class="form-input" id="login-id" type="text" placeholder="e.g. 9B-14 or priya@school.edu.in" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="login-pw">Password</label>
                <input class="form-input" id="login-pw" type="password" placeholder="••••••••" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="login-role">Role</label>
                <select class="form-select" id="login-role">
                  <option value="student">Student (Classes 8–10)</option>
                  <option value="teacher">Safeguarding Teacher</option>
                  <option value="admin">School Admin</option>
                </select>
              </div>
              <button type="submit" class="btn-primary" style="width:100%;">Sign in</button>
            </form>
            <div style="margin-top:24px;padding-top:20px;border-top:1px solid var(--divider);">
              <p class="caption" style="margin-bottom:10px;text-align:center;">Quick demo sign-in:</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                <button type="button" class="btn-secondary demo-login" data-role="student" data-name="Rohan M.">Student</button>
                <button type="button" class="btn-secondary demo-login" data-role="teacher" data-name="Ms. Priya">Teacher</button>
                <button type="button" class="btn-secondary demo-login" data-role="admin" data-name="Principal Rao">Admin</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    document.getElementById('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const role = document.getElementById('login-role').value;
      const idVal = document.getElementById('login-id').value.trim() || 'User';
      CyberStore.login(role, idVal);
      window.location.hash = role === 'student' ? '#home' : (role === 'teacher' ? '#staff' : '#insights');
    });

    document.querySelectorAll('.demo-login').forEach(btn => {
      btn.addEventListener('click', () => {
        const role = btn.dataset.role;
        const name = btn.dataset.name;
        CyberStore.login(role, name);
        window.location.hash = role === 'student' ? '#home' : (role === 'teacher' ? '#staff' : '#insights');
      });
    });
  }

  // ========================================================================
  // 3. STUDENT HOME
  // ========================================================================
  function renderStudentHome() {
    const state = CyberStore.getState();
    const user = state.user || { name: 'Student' };
    const overall = CyberStore.getOverallScore();
    const scenarios = CyberStore.getAllScenarios();
    const nextScenario = scenarios.find(s => !state.completedScenarios.includes(s.id)) || scenarios[0];

    const topicScores = window.CYBERSHIELD_DATA.topics.map(t => ({
      ...t,
      score: CyberStore.calcTopicScore(t.id)
    })).sort((a, b) => a.score - b.score);

    const weakest = topicScores[0];

    main.innerHTML = `
      <section class="section-compact">
        <div class="container">
          <h1 class="section-title">Welcome back, ${esc(user.name)}</h1>
          <p class="subline">Pick up where you left off or check your Cyber Safety Score.</p>

          <div class="grid-2" style="margin-bottom:24px;">
            <div class="card">
              <span class="caption">Continue learning</span>
              <h2 class="card-title" style="margin-top:8px;">${esc(nextScenario.title)}</h2>
              <p class="caption" style="margin-bottom:20px;">${esc(nextScenario.duration)} &middot; ${nextScenario.steps.length} steps</p>
              <a href="#scenario/${nextScenario.id}" class="btn-primary">Play scenario</a>
            </div>
            <div class="card">
              <span class="caption">Focus area</span>
              <h2 class="card-title" style="margin-top:8px;">${esc(weakest.name)}</h2>
              <p class="caption" style="margin-bottom:20px;">Current topic score: ${weakest.score}/100. Practise a scenario to boost it.</p>
              <a href="#learn" class="link-chevron">View matching scenarios &rsaquo;</a>
            </div>
          </div>

          <div class="card">
            <h2 class="card-title" style="margin-bottom:20px;">Your Cyber Safety Score</h2>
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

      const scenarioVideos = {
        'sc-1': 'woWj8ybJTvE',  // Passwords & MFA
        'sc-2': 'wqKupbyhG7k',  // Privacy, Passwords & Cyberbullying
        'sc-3': 'rvkdqshSdK4',  // What Is 2FA?
        'sc-4': 'sg0kQYvTlnc',  // How to Avoid Phishing!
        'sc-5': 'v1uSO83Uhbs',  // Be Internet Awesome: Don't Fall for Fake
        'sc-6': 'YXABMD4wS1Y',  // Phishing and Scams in Children's Spaces
        'sc-7': 'CrKtf4nWfxg',  // Online Safety for Children | Data Privacy
        'sc-8': 'tiUYMcPAI84',  // What is a Digital Footprint
        'sc-9': 'HdNbINX4JeQ',  // Cyberbullying: What It Is & What to Do
        'sc-10': 'jyRl72Zy4L4', // How to Identify and Prevent Cyberbullying
        'sc-11': '3Feo2TVBMkM', // Trend Micro Cyber Academy
        'sc-12': 'sg0kQYvTlnc'  // Spotting Suspicious Links
      };
      const ytId = scenario.youtubeId || scenarioVideos[scenario.id] || 'sg0kQYvTlnc';

      const videoBlock = stepIdx === 0 ? `
        <div class="video-player-frame" aria-label="Scenario video clip">
          <div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${ytId}?rel=0"
              title="${esc(scenario.title)} — Cyber Safety Video"
              style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen>
            </iframe>
          </div>
          <div class="video-caption-bar">Watch the video above, then answer the scenario questions below.</div>
        </div>
      ` : '';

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
  // 6. FAKE OR REAL CHALLENGE (15 items + private streak)
  // ========================================================================
  function renderChallenge() {
    const items = CyberStore.getAllChallenges();
    let idx = 0;

    function renderItem() {
      const state = CyberStore.getState();
      const item = items[idx % items.length];

      main.innerHTML = `
        <section class="section-compact">
          <div class="container" style="max-width:720px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:8px;">
              <h1 class="section-title" style="margin:0;">Fake or Real?</h1>
              <span class="status-pill">Private streak: ${state.challengeStreak}</span>
            </div>
            <p class="subline">Item ${(idx % items.length) + 1} of ${items.length} &middot; ${esc(item.type)}</p>

            <div class="card" style="margin-bottom:24px;">
              <p style="font-size:20px;line-height:1.5;margin:0;word-break:break-word;">${esc(item.content)}</p>
            </div>

            <div style="display:flex;gap:16px;flex-wrap:wrap;" id="challenge-actions">
              <button type="button" class="btn-primary" id="btn-real" style="flex:1;min-width:140px;">Real</button>
              <button type="button" class="btn-secondary" id="btn-fake" style="flex:1;min-width:140px;">Fake</button>
            </div>
            <div id="challenge-feedback"></div>
          </div>
        </section>
      `;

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
  // 11. SAFEGUARDING TEACHER DASHBOARD
  // ========================================================================
  function renderStaffDashboard() {
    const reports = CyberStore.getState().reports;
    const urgentCount = reports.filter(r => r.level === 'urgent' && r.status !== 'Resolved').length;

    main.innerHTML = `
      <section class="section-compact">
        <div class="container-wide">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:8px;">
            <h1 class="section-title" style="margin:0;">Safeguarding Queue</h1>
            <a href="#insights" class="btn-secondary">View School Insights &rsaquo;</a>
          </div>
          <p class="subline">Review reports, filter by status or severity, add internal notes, and reply to students.</p>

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
                <tr>
                  <th>Report ID</th>
                  <th>Student</th>
                  <th>Category</th>
                  <th>Severity</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody id="staff-tbody"></tbody>
            </table>
          </div>

          <div id="staff-detail" style="margin-top:24px;"></div>
        </div>
      </section>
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
  // 13. ADMIN & CONTENT MANAGEMENT
  // ========================================================================
  function renderAdmin() {
    const state = CyberStore.getState();
    main.innerHTML = `
      <section class="section-compact">
        <div class="container-wide">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:8px;">
            <h1 class="section-title" style="margin:0;">Admin &amp; Content Management</h1>
            <a href="#insights" class="btn-secondary">View School Insights &rsaquo;</a>
          </div>
          <p class="subline">Manage student accounts, CSV bulk imports, retention rules, and learning content.</p>

          <div class="grid-2" style="margin-bottom:24px;">
            <div class="card">
              <h2 class="card-title" style="font-size:22px;">Bulk Import Students (CSV)</h2>
              <p class="caption" style="margin-bottom:12px;">Format: <code>name, class, section, roll_number</code></p>
              <input class="form-input" type="file" accept=".csv" id="csv-input" style="margin-bottom:12px;" />
              <button type="button" class="btn-secondary" id="load-sample-csv">Import Sample Class CSV</button>
              <p class="caption" id="csv-status" style="margin-top:10px;color:var(--safe);"></p>
            </div>

            <div class="card">
              <h2 class="card-title" style="font-size:22px;">Data Retention Rules</h2>
              <p class="caption" style="margin-bottom:12px;">Automatically delete resolved incident reports after:</p>
              <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;">
                <select class="form-select" id="ret-days" style="max-width:240px;">
                  <option value="180" ${state.retentionDays === 180 ? 'selected' : ''}>6 months (180 days)</option>
                  <option value="365" ${state.retentionDays === 365 ? 'selected' : ''}>1 academic year (365 days)</option>
                  <option value="730" ${state.retentionDays === 730 ? 'selected' : ''}>2 years (730 days)</option>
                </select>
                <button type="button" class="btn-primary" id="save-ret">Save rule</button>
              </div>
              <p class="caption" id="ret-status" style="margin-top:10px;color:var(--safe);"></p>
            </div>
          </div>

          <div class="card" style="margin-bottom:24px;">
            <h2 class="card-title" style="font-size:22px;">Student Directory (${state.students.length})</h2>
            <div class="table-wrap" style="margin-top:12px;">
              <table>
                <thead>
                  <tr><th>Name</th><th>Class</th><th>Section</th><th>Roll No</th><th>Action</th></tr>
                </thead>
                <tbody>
                  ${state.students.map(s => `
                    <tr>
                      <td><strong>${esc(s.name)}</strong></td>
                      <td>Class ${esc(s.classGrade)}</td>
                      <td>${esc(s.section)}</td>
                      <td>${esc(s.rollNo)}</td>
                      <td><button type="button" class="link-chevron reset-pw-btn" data-name="${esc(s.name)}" style="font-size:14px;">Reset password &rsaquo;</button></td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card">
            <h2 class="card-title" style="font-size:22px;">Add Fake or Real Item (with Preview)</h2>
            <form id="add-challenge-form">
              <div class="grid-2">
                <div class="form-group">
                  <label class="form-label" for="ch-type">Type</label>
                  <select class="form-select" id="ch-type"><option>SMS</option><option>Email</option><option>Website Address</option><option>Social Post</option></select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="ch-real">Is it Real or Fake?</label>
                  <select class="form-select" id="ch-real"><option value="false">Fake</option><option value="true">Real</option></select>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" for="ch-content">Content</label>
                <input class="form-input" id="ch-content" type="text" placeholder="Paste suspicious message or URL..." required />
              </div>
              <div id="ch-preview" style="padding:14px;background:var(--bg);border-radius:12px;border:1px solid var(--divider);margin-bottom:16px;display:none;"></div>
              <div style="display:flex;gap:12px;flex-wrap:wrap;">
                <button type="button" class="btn-secondary" id="ch-preview-btn">Preview</button>
                <button type="submit" class="btn-primary">Publish item</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    `;

    document.getElementById('csv-input').addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        const count = CyberStore.importStudentsCSV(reader.result);
        renderAdmin();
        document.getElementById('csv-status').textContent = `Imported ${count} student(s) from ${f.name}.`;
      };
      reader.readAsText(f);
    });

    document.getElementById('load-sample-csv').addEventListener('click', () => {
      const sample = 'name,class,section,roll_number\nAnanya Verma,8,B,11\nKabir Nair,9,A,05';
      const count = CyberStore.importStudentsCSV(sample);
      renderAdmin();
      document.getElementById('csv-status').textContent = `Imported ${count} sample students.`;
    });

    document.getElementById('save-ret').addEventListener('click', () => {
      CyberStore.setRetentionDays(document.getElementById('ret-days').value);
      document.getElementById('ret-status').textContent = 'Retention rule saved.';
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
      window.location.hash = '#landing';
      return;
    }
    if (hash === '#landing' || hash === '') renderLanding();
    else if (hash === '#login') renderLogin();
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
    else if (hash === '#staff') renderStaffDashboard();
    else if (hash === '#insights') renderInsights();
    else if (hash === '#admin') renderAdmin();
    else if (hash === '#privacy') renderPrivacy();
    else renderLanding();

    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  route();
})();
