// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards
document.querySelectorAll('.feature-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Observe about section
const aboutSection = document.querySelector('.about-content');
if (aboutSection) {
    aboutSection.style.opacity = '0';
    aboutSection.style.transform = 'translateY(30px)';
    aboutSection.style.transition = 'all 0.8s ease';
    observer.observe(aboutSection);
}

// Navbar Background on Scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px var(--shadow-lg)';
    } else {
        navbar.style.boxShadow = '0 2px 10px var(--shadow)';
    }

    lastScroll = currentScroll;
});

// Color Palette Demo Animation Enhancement
const colorCircles = document.querySelectorAll('.color-circle');

colorCircles.forEach((circle, index) => {
    circle.addEventListener('mouseenter', () => {
        circle.style.transform = 'scale(1.2) rotate(5deg)';
    });

    circle.addEventListener('mouseleave', () => {
        circle.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Calendar Day Hover Effect
const calendarDays = document.querySelectorAll('.calendar-day');

calendarDays.forEach((day) => {
    day.addEventListener('mouseenter', () => {
        day.style.transform = 'scale(1.1) rotate(3deg)';
        day.style.boxShadow = '0 8px 25px var(--shadow-lg)';
    });

    day.addEventListener('mouseleave', () => {
        day.style.transform = 'scale(1) rotate(0deg)';
        day.style.boxShadow = '0 2px 10px var(--shadow)';
    });
});

// Download Button Click Analytics (Placeholder)
document.querySelectorAll('.download-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Prevent default for demo purposes
        // e.preventDefault();

        // Track download button clicks
        const platform = btn.querySelector('.large').textContent;
        console.log(`Download button clicked: ${platform}`);

        // You can add analytics tracking here
        // Example: gtag('event', 'download_click', { platform: platform });
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');

    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / window.innerHeight);
    }
});

// Easter egg: Click logo 5 times for special animation
let logoClickCount = 0;
const logo = document.querySelector('.logo');

logo.addEventListener('click', () => {
    logoClickCount++;

    if (logoClickCount === 5) {
        document.querySelectorAll('.color-circle').forEach((circle, index) => {
            setTimeout(() => {
                circle.style.animation = 'none';
                setTimeout(() => {
                    circle.style.animation = '';
                }, 10);
            }, index * 100);
        });
        logoClickCount = 0;
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Mood Palette website loaded! 🎨');

    // Add loaded class for any initial animations
    document.body.classList.add('loaded');
});
