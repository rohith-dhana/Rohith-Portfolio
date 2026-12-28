
// ===================================
// ROHITH - DEVELOPER PORTFOLIO
// JavaScript Functionality
// ===================================

// 1. Reveal elements when scrolling

const revealElements = document.querySelectorAll(
    '.section, .hero-content, .hero-visual'
);

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {
    element.classList.add('reveal');
    revealObserver.observe(element);
});


// 2. Highlight active navigation link

const sections = document.querySelectorAll('main section');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.remove('active');

                    if (
                        link.getAttribute('href') ===
                        `#${entry.target.id}`
                    ) {
                        link.classList.add('active');
                    }
                });
            }
        });
    },
    {
        threshold: 0.35
    }
);

sections.forEach(section => {
    sectionObserver.observe(section);
});


// 3. Navigation scroll effect

const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});


// 4. Dynamic footer year

const footerText = document.querySelector('footer p');

if (footerText) {
    footerText.innerHTML =
        `© ${new Date().getFullYear()} Rohith. Built with HTML, CSS & JavaScript.`;
}


// 5. Console message

console.log('Rohith Portfolio loaded successfully!');
