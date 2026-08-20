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

    const framesCarousel = document.getElementById('framesCarousel');
    if (framesCarousel) {
        const track = framesCarousel.querySelector('.frames-track');
        const viewport = framesCarousel.querySelector('.frames-viewport');
        const items = Array.from(framesCarousel.querySelectorAll('.frame-card'));
        const prevButton = framesCarousel.querySelector('.frames-prev');
        const nextButton = framesCarousel.querySelector('.frames-next');
        const dots = Array.from(framesCarousel.querySelectorAll('.frames-dot'));
        let activeIndex = 0;

        const clampIndex = (index) => {
            if (items.length === 0) {
                return 0;
            }
            if (index < 0) {
                return items.length - 1;
            }
            if (index >= items.length) {
                return 0;
            }
            return index;
        };

        const updateCarousel = () => {
            items.forEach((item, index) => {
                const isActive = index === activeIndex;
                const isSecondary = index === activeIndex + 1;
                item.classList.toggle('is-active', isActive);
                item.classList.toggle('is-secondary', isSecondary);
                item.setAttribute('aria-hidden', index === activeIndex ? 'false' : 'true');
            });

            dots.forEach((dot, index) => {
                const isActive = index === activeIndex;
                dot.classList.toggle('is-active', isActive);
                dot.setAttribute('aria-current', isActive ? 'true' : 'false');
            });

            const activeItem = items[activeIndex];
            if (!activeItem) {
                return;
            }

            const cardWidth = activeItem.getBoundingClientRect().width;
            const trackStyles = getComputedStyle(track);
            const gapValue = parseFloat(trackStyles.gap || trackStyles.columnGap || 0);
            const offset = (cardWidth + gapValue) * activeIndex;
            const translateX = -offset;

            track.style.transform = `translateX(${translateX}px)`;
        };

        const goTo = (index) => {
            activeIndex = clampIndex(index);
            updateCarousel();
        };

        prevButton?.addEventListener('click', () => goTo(activeIndex - 1));
        nextButton?.addEventListener('click', () => goTo(activeIndex + 1));

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => goTo(index));
        });

        // Make frame cards clickable - navigate to clicked card
        items.forEach((item, index) => {
            item.addEventListener('click', () => {
                if (index !== activeIndex) {
                    goTo(index);
                }
            });
            // Add cursor pointer style for non-active cards
            item.style.cursor = 'pointer';
        });

        framesCarousel.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowLeft') {
                goTo(activeIndex - 1);
                event.preventDefault();
            }
            if (event.key === 'ArrowRight') {
                goTo(activeIndex + 1);
                event.preventDefault();
            }
        });

        window.addEventListener('resize', () => {
            window.requestAnimationFrame(updateCarousel);
        });

        updateCarousel();
    }

    // Background carousel for marcas section
    const marcasSection = document.getElementById('marcas');
    if (marcasSection) {
        const images = [
            '/images/background/office.jpg',
            '/images/background/testing_zone_1.jpg',
            '/images/background/testing_zone_2.jpg',
            '/images/background/production_1.jpg',
            '/images/background/production_2.jpg'
        ];
        let currentImageIndex = 0;

        function changeBackground() {
            currentImageIndex = (currentImageIndex + 1) % images.length;
            marcasSection.style.backgroundImage = `url('${images[currentImageIndex]}')`;
        }

        // Change background every 5 seconds
        setInterval(changeBackground, 5000);
    }
});
