// Disable browser default scroll restoration on reload
if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
}

// Detect if page is being reloaded
const navigationEntry = performance.getEntriesByType('navigation')[0];
const isReload = navigationEntry && navigationEntry.type === 'reload';

// Reset form elements on reload
if (isReload) {
    document.addEventListener('DOMContentLoaded', () => {
        const forms = document.querySelectorAll('form');
        forms.forEach(form => form.reset());
    });
}

// Handle Navbar Scrolled State evaluation function
const evaluateNavbarScroll = () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
};

window.addEventListener('scroll', evaluateNavbarScroll);

// Force scroll to top on page reload once load is complete
window.addEventListener('load', () => {
    if (isReload) {
        const path = window.location.pathname;
        if (window.location.hash) {
            history.replaceState(null, null, path);
        }
        window.scrollTo(0, 0);
        evaluateNavbarScroll();
    }
});

// Setup intersection observer for reveal animations later
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    evaluateNavbarScroll();
    const animElements = document.querySelectorAll('.animate-on-scroll');
    animElements.forEach(el => observer.observe(el));

    // Mobile Menu functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        const menuIcon = menuToggle.querySelector('i');
        if (menuIcon) {
            // Toggle menu on hamburger click
            menuToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                navMenu.classList.toggle('active');
                
                // Toggle icon between bars and times (x)
                if (navMenu.classList.contains('active')) {
                    menuIcon.classList.remove('fa-bars');
                    menuIcon.classList.add('fa-xmark');
                } else {
                    menuIcon.classList.remove('fa-xmark');
                    menuIcon.classList.add('fa-bars');
                }
            });

            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                    navMenu.classList.remove('active');
                    menuIcon.classList.remove('fa-xmark');
                    menuIcon.classList.add('fa-bars');
                }
            });

            // Close menu when clicking on any link
            const navLinks = navMenu.querySelectorAll('a');
            navLinks.forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    menuIcon.classList.remove('fa-xmark');
                    menuIcon.classList.add('fa-bars');
                });
            });
        }
    }
});
