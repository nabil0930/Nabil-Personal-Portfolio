const typingText = document.querySelector('.typing-text');
const texts = [
    'Full-Stack Developer',
    'Software Developer',
    'Front-End Developer'
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeText() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        
        if (charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
        }
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        
        if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(() => typeText(), 2000);
            return;
        }
    }
    
    const speed = isDeleting ? 50 : 100;
    setTimeout(() => typeText(), speed);
}

// Start typing animation when page loads
window.addEventListener('DOMContentLoaded', () => {
    if (typingText) {
        typeText();
    }
});

// Simple Navbar Scroll Behavior
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Active nav link highlight (lightweight ScrollSpy)
const sectionIds = ['home', 'about', 'skills', 'projects', 'internships', 'education', 'contact'];
const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
const navLinks = Array.from(document.querySelectorAll('.navbar-nav .nav-link'))
    .filter((a) => (a.getAttribute('href') || '').startsWith('#'));

function setActiveNavLink(activeId) {
    navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        const isActive = href === `#${activeId}`;
        link.classList.toggle('active', isActive);
        link.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
}

function getCurrentSectionId() {
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    const scrollPos = window.scrollY + navbarHeight + 120;

    for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.offsetTop <= scrollPos) return section.id;
    }
    return sections[0]?.id || 'home';
}

let navTicking = false;
window.addEventListener('scroll', () => {
    if (navTicking) return;
    navTicking = true;
    window.requestAnimationFrame(() => {
        setActiveNavLink(getCurrentSectionId());
        navTicking = false;
    });
}, { passive: true });

window.addEventListener('DOMContentLoaded', () => {
    setActiveNavLink(getCurrentSectionId());
});

// Reveal animations (IntersectionObserver)
window.addEventListener('DOMContentLoaded', () => {
    const revealTargets = document.querySelectorAll(
        '.hero-badge, .hero-content h1, .hero-content .lead, .hero-metrics, .social-links, .profile-image-wrapper,' +
        '.section-title, .title-underline, .skill-card, .project-card, .certificate-card, .contact-info-wrapper, .about-image'
    );

    revealTargets.forEach((el) => el.classList.add('reveal-on-scroll'));

    if (!('IntersectionObserver' in window)) {
        revealTargets.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealTargets.forEach((el) => observer.observe(el));
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        if (href === '#' || href === '#!') {
            e.preventDefault();
            return;
        }
        
        const target = document.querySelector(href);
        
        if (target) {
            e.preventDefault();
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        }
    });
});

// Current Year in Footer
const currentYearElement = document.getElementById('currentYear');
if (currentYearElement) {
    currentYearElement.textContent = new Date().getFullYear();
}
