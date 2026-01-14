// wwwroot/js/site.js
document.addEventListener('DOMContentLoaded', function () {
    const sections = document.querySelectorAll('.scroll-section');

    function checkScroll() {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (sectionTop < windowHeight * 0.8) { // Trigger when section is 80% in view
                section.classList.add('visible');
            } else {
                section.classList.remove('visible');
            }
        });
    }

    // Check scroll on load and on scroll
    window.addEventListener('scroll', checkScroll);
    checkScroll();
});


// Check scroll on load and on scroll
window.addEventListener('scroll', checkScroll);
checkScroll();

// Navbar hide/show on scroll
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        navbar.classList.add('navbar-hidden');
    } else {
        navbar.classList.remove('navbar-hidden');
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});
