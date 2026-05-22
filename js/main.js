// Main JavaScript file for CV website

document.addEventListener('DOMContentLoaded', function() {
    
    // Dark Mode Toggle
    const themeBtn = document.getElementById('theme-toggle');

    const applyTheme = (dark) => {
        document.body.classList.toggle('dark-mode', dark);
        if (themeBtn) {
            themeBtn.textContent = dark ? '☀️ Light Mode' : '🌙 Dark Mode';
            themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
            themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
        }
    };

    // Initialize theme on load (saved preference > system preference)
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    applyTheme(isDark);

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const nextDark = !document.body.classList.contains('dark-mode');
            applyTheme(nextDark);
            localStorage.setItem('theme', nextDark ? 'dark' : 'light');
        });
    }
    
    // Smooth scrolling for internal anchors
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', (e) => {
            const href = a.getAttribute('href');
            if (!href || href === '#') return;
            const id = href.slice(1);
            const target = document.getElementById(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                history.pushState(null, '', href);
            }
        });
    });

    // Section reveal animations using IntersectionObserver
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            entry.target.classList.toggle('visible', entry.isIntersecting);
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.section').forEach(s => observer.observe(s)); 
    
    // Click-to-copy email + notification utility
    function showNotification(message, { type = 'default', timeout = 2500 } = {}) {
        // remove existing notifications to avoid stacking
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const n = document.createElement('div');
        n.className = `notification ${type || 'default'}`;
        n.setAttribute('role', 'status');
        n.setAttribute('aria-live', 'polite');
        n.textContent = message;
        document.body.appendChild(n);

        // trigger show
        requestAnimationFrame(() => n.classList.add('show'));

        // hide and remove after timeout
        setTimeout(() => {
            n.classList.remove('show');
            setTimeout(() => n.remove(), 300);
        }, timeout);
    }

    const emailButtons = document.querySelectorAll('.email-copy');
    if (emailButtons && emailButtons.length) {
        emailButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const email = btn.textContent.trim();
                // try navigator.clipboard if available
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(email)
                        .then(() => showNotification('Email copied to clipboard', { type: 'success' }))
                        .catch(() => showNotification('Copy failed — select and copy manually', { type: 'error' }));
                } else {
                    // fallback to execCommand copy
                    const ta = document.createElement('textarea');
                    ta.value = email;
                    ta.style.position = 'fixed';
                    ta.style.left = '-9999px';
                    document.body.appendChild(ta);
                    ta.select();
                    try {
                        const ok = document.execCommand('copy');
                        document.body.removeChild(ta);
                        if (ok) showNotification('Email copied to clipboard', { type: 'success' });
                        else showNotification('Copy failed — select and copy manually', { type: 'error' });
                    } catch (e) {
                        document.body.removeChild(ta);
                        showNotification('Copy failed — select and copy manually', { type: 'error' });
                    }
                }
            });
        });
    }

    // Skill tags: keyboard accessibility and click selection
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.setAttribute('tabindex', '0');
        tag.setAttribute('role', 'button');
        tag.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                tag.classList.toggle('selected');
            }
        });
        tag.addEventListener('click', () => tag.classList.toggle('selected'));
        tag.addEventListener('focus', () => tag.classList.add('focused'));
        tag.addEventListener('blur', () => tag.classList.remove('focused'));
    });
    
    console.log('CV website loaded successfully!');
});
