/* ============================================
   Corporate Actions Interactive Guide
   JavaScript Interactivity
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initNavHighlight();
  initTabs();
  initScrollTopButton();
});

/* --- Scroll-triggered Fade-in Animations --- */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.fade-in, .stagger-children').forEach(el => {
    observer.observe(el);
  });
}

/* --- Active Nav Link Highlighting --- */
function initNavHighlight() {
  const sections = document.querySelectorAll('.section, .hero');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });

  sections.forEach(section => observer.observe(section));

  // Close mobile nav on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      document.getElementById('navLinks').classList.remove('open');
    });
  });
}

/* --- Tab Switching --- */
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab;
      const parent = btn.closest('.section') || document;

      // Update button states
      parent.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Update panels
      parent.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
      const target = document.getElementById('tab-' + tabId);
      if (target) {
        target.classList.add('active');
        // Trigger stagger animations for the new panel
        const stagger = target.querySelector('.stagger-children');
        if (stagger) {
          stagger.classList.remove('visible');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              stagger.classList.add('visible');
            });
          });
        }
      }
    });
  });
}

/* --- Collapsible Sections --- */
function toggleCollapsible(header) {
  const collapsible = header.parentElement;
  const body = collapsible.querySelector('.collapsible-body');
  const content = body.querySelector('.collapsible-content');

  if (collapsible.classList.contains('open')) {
    collapsible.classList.remove('open');
    body.style.maxHeight = '0';
  } else {
    collapsible.classList.add('open');
    body.style.maxHeight = content.scrollHeight + 40 + 'px';
  }
}

// Set initial max-height for open collapsibles
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.collapsible.open').forEach(c => {
    const body = c.querySelector('.collapsible-body');
    const content = body.querySelector('.collapsible-content');
    body.style.maxHeight = content.scrollHeight + 40 + 'px';
  });
});

/* --- Flow Step Interactive Detail --- */
function toggleFlowDetail(step) {
  const wasActive = step.classList.contains('active');

  // Close all others
  document.querySelectorAll('.flow-step').forEach(s => {
    s.classList.remove('active');
  });

  // Toggle the clicked one
  if (!wasActive) {
    step.classList.add('active');
    // Smooth scroll into view
    setTimeout(() => {
      step.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  }
}

/* --- Mobile Navigation --- */
function toggleMobileNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* --- Scroll to Top --- */
function initScrollTopButton() {
  const btn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* --- Navbar scroll effect --- */
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(11, 17, 32, 0.95)';
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
  } else {
    navbar.style.background = 'rgba(11, 17, 32, 0.85)';
    navbar.style.boxShadow = 'none';
  }
});
