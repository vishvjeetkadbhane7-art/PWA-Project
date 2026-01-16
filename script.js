// Scroll fade-in animation
const elements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

elements.forEach(el => observer.observe(el));

// Skills section: Fade-Up on Scroll with staggered reveal
(() => {
    const skillsGrid = document.querySelector('.skills-grid');
    if (!skillsGrid) return;

    const skillItems = Array.from(skillsGrid.querySelectorAll('.skill'));
    // mark items to use slide-in animation
    skillItems.forEach(item => item.classList.add('slide-in'));

    const skillsObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            // Stagger reveal of children (slide-in)
            skillItems.forEach((item, i) => {
                const delay = Math.min(120 * i, 520); // stagger step, capped
                setTimeout(() => item.classList.add('visible'), delay);
            });
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.18 });

    skillsObserver.observe(skillsGrid);
})();

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker
            .register("service-worker.js")
            .then(() => console.log("Service Worker Registered"))
            .catch(err => console.log("SW registration failed", err));
    });
}

// Hide header on scroll down, show on scroll up
(() => {
    const header = document.querySelector('header');
    if (!header) return;
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const current = window.pageYOffset || document.documentElement.scrollTop;
        if (current > lastScroll && current > 80) {
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }
        lastScroll = current <= 0 ? 0 : current;
    }, { passive: true });
})();

// Mobile menu toggle
(() => {
    const menu = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (!menu || !navLinks) return;

    menu.addEventListener('click', () => {
        const opened = navLinks.classList.toggle('open');
        menu.setAttribute('aria-expanded', opened);
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
    }));
})();
