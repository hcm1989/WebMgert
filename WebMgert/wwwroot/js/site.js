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