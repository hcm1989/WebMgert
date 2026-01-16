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

    // Navbar hide/show on scroll
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    function handleScroll() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        console.log('Scroll detected:', scrollTop, lastScrollTop); // Debug log
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.classList.add('navbar-hidden');
            console.log('Hiding navbar');
        } else {
            navbar.classList.remove('navbar-hidden');
            console.log('Showing navbar');
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

        checkScroll(); // Call checkScroll on scroll
    }

    // Check scroll on load and on scroll
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
});

