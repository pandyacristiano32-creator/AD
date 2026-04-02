/* =====================================================
   NEXUS OS — app.js
   Cyber-Neon Futuristic Dashboard
   ===================================================== */

/* ---- Mobile Bottom Nav ---- */
function setMobileNav(el) {
  document.querySelectorAll('.mobile-nav-item').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');
  // Close sidebar if open
  closeSidebar();
}

/* ---- Page Navigation ---- */
function goTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById(pageId);
  if (target) {
    target.classList.add('active');
    if (pageId === 'page-dashboard') {
      setTimeout(initCharts, 100);
      setTimeout(triggerStatAnimations, 200);
    }
  }
}

/* ---- Dashboard Section Switching ---- */
function showSection(sectionId, navEl) {
  document.querySelectorAll('.dash-section').forEach(s => s.classList.remove('active'));
  const sec = document.getElementById(sectionId);
  if (sec) sec.classList.add('active');

  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (navEl) navEl.classList.add('active');

  if (sectionId === 'sec-analytics') setTimeout(initAnalyticsCharts, 100);
}

/* ---- Password Toggle ---- */
function togglePw(icon) {
  const input = icon.closest('.input-wrap').querySelector('input');
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
  }
}

/* ---- Dark Mode Toggle (toggles to "light" variant) ---- */
let lightMode = false;
function toggleDark() {
  lightMode = !lightMode;
  document.documentElement.setAttribute('data-theme', lightMode ? 'light' : '');
  document.getElementById('theme-icon').className = lightMode ? 'fa fa-moon' : 'fa fa-sun';
}

/* ---- Sidebar Toggle (Mobile) ---- */
function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const ov = document.getElementById('overlay');
  sb.classList.toggle('open');
  ov.classList.toggle('active');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('active', 'sidebar-overlay');
}

/* ---- Notification Panel ---- */
function toggleNotif() {
  document.getElementById('notif-panel').classList.toggle('open');
}

function closeNotif() {
  document.getElementById('notif-panel')?.classList.remove('open');
  closeSidebar();
}

/* ---- Settings Tabs ---- */
function switchTab(tabId, btn) {
  document.querySelectorAll('.stab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.stab').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  if (btn) btn.classList.add('active');
}

/* ---- Messages ---- */
function openMsg(el, name, msg) {
  document.querySelectorAll('.msg-item').forEach(m => m.classList.remove('active'));
  el.classList.add('active');
  el.querySelector('.msg-dot')?.remove();

  const initials = name.split(' ').map(n => n[0]).join('');
  document.getElementById('chat-av').textContent = initials;
  document.getElementById('chat-name').innerHTML = `<strong>${name}</strong><span>⬡ ONLINE</span>`;
  document.getElementById('chat-body').innerHTML = `
    <div class="bubble them">${msg}</div>
    <div class="bubble me">Got it, thanks for reaching out!</div>
  `;
}

function sendMsg(e) {
  if (e.key !== 'Enter' && e.type !== 'click') return;
  const input = document.getElementById('chat-input');
  const val = input.value.trim();
  if (!val) return;
  const body = document.getElementById('chat-body');

  const bub = document.createElement('div');
  bub.className = 'bubble me';
  bub.style.animation = 'fadeUp .3s ease';
  bub.textContent = val;
  body.appendChild(bub);
  body.scrollTop = body.scrollHeight;
  input.value = '';

  setTimeout(() => {
    const reply = document.createElement('div');
    reply.className = 'bubble them';
    reply.style.animation = 'fadeUp .3s ease';
    reply.textContent = 'Acknowledged. Will process your request immediately.';
    body.appendChild(reply);
    body.scrollTop = body.scrollHeight;
  }, 900);
}

/* =====================================================
   CHART HELPERS
   ===================================================== */
let chartsInitialized = false;
let analyticsInitialized = false;

function chartDefaults() {
  Chart.defaults.font.family = "'Rajdhani', sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.color = '#6b5f9e';
}

/* ---- Main Dashboard Charts ---- */
function initCharts() {
  if (chartsInitialized) return;
  chartsInitialized = true;
  chartDefaults();

  // Revenue Chart
  const rCtx = document.getElementById('revenueChart');
  if (rCtx) {
    new Chart(rCtx, {
      type: 'bar',
      data: {
        labels: ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'],
        datasets: [
          {
            label: 'Revenue',
            data: [42000,58000,51000,72000,63000,81000,75000,90000,68000,84250,78000,95000],
            backgroundColor: 'rgba(0,245,255,.7)',
            borderColor: 'rgba(0,245,255,1)',
            borderWidth: 1,
            borderRadius: 4,
            borderSkipped: false,
            order: 2,
          },
          {
            label: 'Expenses',
            data: [28000,35000,31000,42000,38000,47000,44000,52000,41000,48000,46000,55000],
            backgroundColor: 'rgba(191,90,242,.55)',
            borderColor: 'rgba(191,90,242,.8)',
            borderWidth: 1,
            borderRadius: 4,
            borderSkipped: false,
            order: 1,
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
          tooltip: {
            mode: 'index', intersect: false,
            backgroundColor: '#0a0720',
            borderColor: 'rgba(0,245,255,.2)',
            borderWidth: 1,
            titleColor: '#00f5ff',
            bodyColor: '#6b5f9e',
            titleFont: { family: "'JetBrains Mono', monospace", size: 11 },
            bodyFont: { family: "'JetBrains Mono', monospace", size: 11 },
            padding: 12,
            callbacks: { label: ctx => ` ${ctx.dataset.label}: $${(ctx.parsed.y/1000).toFixed(1)}k` }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            border: { display: false },
            ticks: { font: { family: "'JetBrains Mono', monospace", size: 10 }, letterSpacing: 1 }
          },
          y: {
            grid: { color: 'rgba(0,245,255,.04)', borderDash: [4,4] },
            border: { display: false },
            ticks: {
              font: { family: "'JetBrains Mono', monospace", size: 10 },
              callback: v => '$' + (v/1000).toFixed(0) + 'k'
            }
          }
        }
      }
    });
  }

  // Donut Chart
  const dCtx = document.getElementById('donutChart');
  if (dCtx) {
    new Chart(dCtx, {
      type: 'doughnut',
      data: {
        labels: ['Organic','Paid','Social','Direct'],
        datasets: [{
          data: [42, 28, 18, 12],
          backgroundColor: [
            'rgba(0,245,255,.8)',
            'rgba(191,90,242,.75)',
            'rgba(255,45,120,.7)',
            'rgba(48,209,88,.7)'
          ],
          borderColor: ['#00f5ff','#bf5af2','#ff2d78','#30d158'],
          borderWidth: 1,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        cutout: '70%',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed}%` },
            backgroundColor: '#0a0720',
            borderColor: 'rgba(0,245,255,.2)',
            borderWidth: 1,
            titleColor: '#00f5ff',
            bodyColor: '#6b5f9e',
            titleFont: { family: "'JetBrains Mono', monospace", size: 11 },
            bodyFont: { family: "'JetBrains Mono', monospace", size: 11 },
          }
        }
      }
    });
  }
}

/* ---- Analytics Charts ---- */
function initAnalyticsCharts() {
  if (analyticsInitialized) return;
  analyticsInitialized = true;
  chartDefaults();

  const aCtx = document.getElementById('analyticsBarChart');
  if (aCtx) {
    new Chart(aCtx, {
      type: 'bar',
      data: {
        labels: ['MON','TUE','WED','THU','FRI','SAT','SUN'],
        datasets: [
          {
            label: 'This Week',
            data: [4200, 5800, 5100, 7200, 6300, 8100, 5400],
            backgroundColor: 'rgba(0,245,255,.7)',
            borderColor: '#00f5ff',
            borderWidth: 1,
            borderRadius: 6,
            borderSkipped: false,
          },
          {
            label: 'Last Week',
            data: [3800, 4600, 4400, 6100, 5200, 6800, 4700],
            backgroundColor: 'rgba(191,90,242,.35)',
            borderColor: 'rgba(191,90,242,.6)',
            borderWidth: 1,
            borderRadius: 6,
            borderSkipped: false,
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 10,
              borderRadius: 3,
              color: '#6b5f9e',
              font: { family: "'JetBrains Mono', monospace", size: 10 }
            }
          },
          tooltip: {
            mode: 'index', intersect: false,
            backgroundColor: '#0a0720',
            borderColor: 'rgba(0,245,255,.2)',
            borderWidth: 1,
            titleColor: '#00f5ff',
            bodyColor: '#6b5f9e',
            titleFont: { family: "'JetBrains Mono', monospace", size: 11 },
            bodyFont: { family: "'JetBrains Mono', monospace", size: 11 },
          }
        },
        scales: {
          x: { grid: { display: false }, border: { display: false }, ticks: { font: { family: "'JetBrains Mono', monospace", size: 10 } } },
          y: {
            grid: { color: 'rgba(0,245,255,.04)', borderDash: [4,4] },
            border: { display: false },
            ticks: { font: { family: "'JetBrains Mono', monospace", size: 10 } }
          }
        }
      }
    });
  }

  const devCtx = document.getElementById('deviceChart');
  if (devCtx) {
    new Chart(devCtx, {
      type: 'doughnut',
      data: {
        labels: ['Mobile','Desktop','Tablet'],
        datasets: [{
          data: [54, 38, 8],
          backgroundColor: ['rgba(0,245,255,.8)','rgba(191,90,242,.7)','rgba(48,209,88,.7)'],
          borderColor: ['#00f5ff','#bf5af2','#30d158'],
          borderWidth: 1,
          hoverOffset: 6
        }]
      },
      options: {
        responsive: true,
        cutout: '70%',
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed}%` },
            backgroundColor: '#0a0720',
            borderColor: 'rgba(0,245,255,.2)',
            borderWidth: 1,
            titleColor: '#00f5ff',
            bodyColor: '#6b5f9e',
          }
        }
      }
    });
  }
}

/* =====================================================
   NUMBER COUNTER ANIMATION
   ===================================================== */
function animateNumber(el, target, prefix = '', suffix = '') {
  let start = 0;
  const duration = 1600;
  const startTime = performance.now();

  const step = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Expo ease-out
    const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    el.textContent = prefix + Math.floor(eased * target).toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function triggerStatAnimations() {
  document.querySelectorAll('.stat-info strong').forEach(el => {
    const text = el.textContent;
    const num = parseFloat(text.replace(/[^0-9.]/g, ''));
    if (!isNaN(num) && num > 10) {
      const prefix = text.startsWith('$') ? '$' : '';
      const suffix = text.endsWith('%') ? '%' : '';
      animateNumber(el, num, prefix, suffix);
    }
  });
}

/* =====================================================
   GLITCH TEXT EFFECT (hero logo)
   ===================================================== */
function initGlitchEffect() {
  const logos = document.querySelectorAll('.brand-logo, .logo-text, .card-logo');
  logos.forEach(el => {
    setInterval(() => {
      if (Math.random() > 0.92) {
        el.style.textShadow = `2px 0 #ff2d78, -2px 0 #00f5ff, 0 0 20px rgba(0,245,255,.5)`;
        setTimeout(() => {
          el.style.textShadow = '';
        }, 80);
      }
    }, 3000);
  });
}

/* =====================================================
   CURSOR GLOW TRAIL
   ===================================================== */
function initCursorTrail() {
  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed; pointer-events: none; z-index: 99998;
    width: 200px; height: 200px; border-radius: 50%;
    background: radial-gradient(circle, rgba(0,245,255,.04) 0%, transparent 70%);
    transform: translate(-50%,-50%);
    transition: left .12s ease, top .12s ease;
  `;
  document.body.appendChild(trail);

  document.addEventListener('mousemove', e => {
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
  });
}

/* =====================================================
   INTERSECTION OBSERVER — stat animations on scroll
   ===================================================== */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeUp .5s cubic-bezier(.16,1,.3,1) both';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.stat-card, .chart-card, .table-card, .report-card, .project-card').forEach(el => {
    observer.observe(el);
  });
}

/* =====================================================
   DASHBOARD OBSERVER (for stat count animation on login)
   ===================================================== */
function initDashboardObserver() {
  const dashboard = document.getElementById('page-dashboard');
  if (!dashboard) return;

  const observer = new MutationObserver(() => {
    if (dashboard.classList.contains('active')) {
      setTimeout(triggerStatAnimations, 300);
    }
  });

  observer.observe(dashboard, { attributes: true, attributeFilter: ['class'] });
}

/* =====================================================
   INIT
   ===================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // ESC closes panels
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeNotif();
  });

  // Click outside notif panel closes it
  document.addEventListener('click', e => {
    const panel = document.getElementById('notif-panel');
    const btn = document.querySelector('.notif-btn');
    if (panel && !panel.contains(e.target) && !btn?.contains(e.target)) {
      panel.classList.remove('open');
    }
  });

  initGlitchEffect();
  initCursorTrail();
  initDashboardObserver();

  // Staggered card animations via JS (supplements CSS)
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .stat-card { animation: fadeUp .4s cubic-bezier(.16,1,.3,1) both; }
    .stat-card:nth-child(1) { animation-delay: .05s; }
    .stat-card:nth-child(2) { animation-delay: .1s; }
    .stat-card:nth-child(3) { animation-delay: .15s; }
    .stat-card:nth-child(4) { animation-delay: .2s; }
    .chart-card { animation: fadeUp .5s cubic-bezier(.16,1,.3,1) .18s both; }
    .table-card, .task-card, .progress-card { animation: fadeUp .5s cubic-bezier(.16,1,.3,1) .28s both; }
  `;
  document.head.appendChild(style);
});
