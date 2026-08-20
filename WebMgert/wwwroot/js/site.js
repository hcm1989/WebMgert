// wwwroot/js/site.js
document.addEventListener('DOMContentLoaded', function () {
    const sections = document.querySelectorAll('.scroll-section');
    const navbar = document.querySelector('.navbar');
    const progressBar = document.querySelector('.scroll-progress-bar');
    let lastScrollTop = 0;

    function checkScroll() {
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (sectionTop < windowHeight * 0.82) {
                section.classList.add('visible');
            }
        });

        document.querySelectorAll('.product-modern-item').forEach((item, index) => {
            const itemTop = item.getBoundingClientRect().top;
            if (itemTop < window.innerHeight * 0.9) {
                item.style.transitionDelay = `${(index % 4) * 0.08}s`;
                item.classList.add('is-revealed');
            }
        });
    }

    function updateScrollProgress() {
        if (!progressBar) {
            return;
        }

        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = `${progress}%`;
    }

    function handleScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (navbar) {
            navbar.classList.toggle('navbar-scrolled', scrollTop > 40);

            if (scrollTop > lastScrollTop && scrollTop > 120) {
                navbar.classList.add('navbar-hidden');
            } else {
                navbar.classList.remove('navbar-hidden');
            }
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
        checkScroll();
        updateScrollProgress();
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (event) {
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') {
                return;
            }

            const target = document.querySelector(targetId);
            if (!target) {
                return;
            }

            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const homeSection = document.getElementById('home');
    if (homeSection) {
        homeSection.classList.add('visible');
    }

    const isLightboxOpen = () => {
        const lightbox = document.getElementById('serviceLightbox');
        return Boolean(lightbox && !lightbox.hasAttribute('hidden'));
    };

    const framesCarousel = document.getElementById('framesCarousel');
    if (framesCarousel) {
        const track = framesCarousel.querySelector('.frames-track');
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
            track.style.transform = `translateX(${-offset}px)`;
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

        items.forEach((item, index) => {
            item.addEventListener('click', () => {
                if (index !== activeIndex) {
                    goTo(index);
                }
            });
            item.style.cursor = 'pointer';
        });

        framesCarousel.addEventListener('keydown', (event) => {
            if (isLightboxOpen()) {
                return;
            }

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

    const lightbox = document.getElementById('serviceLightbox');
    if (lightbox) {
        const dialog = lightbox.querySelector('.service-lightbox-dialog');
        const imageEl = document.getElementById('serviceLightboxImage');
        const titleEl = document.getElementById('serviceLightboxTitle');
        const counterEl = document.getElementById('serviceLightboxCounter');
        const closeBtn = lightbox.querySelector('.service-lightbox-close');
        const prevBtn = lightbox.querySelector('.service-lightbox-prev');
        const nextBtn = lightbox.querySelector('.service-lightbox-next');
        const backdrop = lightbox.querySelector('.service-lightbox-backdrop');
        let slides = [];
        let currentIndex = 0;
        let lastTrigger = null;
        let failedIndexes = new Set();
        let touchStartX = 0;

        const collectSlides = (card) => {
            const items = [];
            const seen = new Set();
            const addSlide = (src, alt) => {
                if (!src || seen.has(src)) {
                    return;
                }
                seen.add(src);
                items.push({ src, alt: alt || '' });
            };

            const cover = card.querySelector('.frame-image');
            if (cover) {
                addSlide(cover.getAttribute('src'), cover.getAttribute('alt'));
            }

            const template = card.querySelector('template.service-gallery');
            if (template) {
                template.content.querySelectorAll('img').forEach((img) => {
                    addSlide(img.getAttribute('src'), img.getAttribute('alt'));
                });
            }

            return items;
        };

        const show = (index) => {
            if (slides.length === 0) {
                return;
            }

            currentIndex = (index + slides.length) % slides.length;
            const slide = slides[currentIndex];
            imageEl.classList.add('is-loading');
            imageEl.onload = () => imageEl.classList.remove('is-loading');
            imageEl.src = slide.src;
            imageEl.alt = slide.alt;
            if (imageEl.complete && imageEl.naturalWidth > 0) {
                imageEl.classList.remove('is-loading');
            }
            if (counterEl) {
                counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;
            }
        };

        const closeLightbox = () => {
            if (!isLightboxOpen()) {
                return;
            }

            lightbox.setAttribute('hidden', '');
            lightbox.setAttribute('aria-hidden', 'true');
            lightbox.classList.remove('is-open');
            document.body.classList.remove('service-lightbox-open');
            imageEl.removeAttribute('src');
            imageEl.classList.remove('is-loading');
            slides = [];
            failedIndexes = new Set();

            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
        };

        const openLightbox = (card, trigger) => {
            slides = collectSlides(card);
            if (slides.length === 0) {
                return;
            }

            failedIndexes = new Set();
            lastTrigger = trigger;
            if (titleEl) {
                titleEl.textContent = card.querySelector('.frame-content h1')?.textContent?.trim() || '';
            }
            lightbox.classList.toggle('is-single', slides.length < 2);
            lightbox.removeAttribute('hidden');
            lightbox.setAttribute('aria-hidden', 'false');
            lightbox.classList.add('is-open');
            document.body.classList.add('service-lightbox-open');
            show(0);
            closeBtn?.focus();
        };

        const goNext = () => {
            if (slides.length < 2) {
                return;
            }
            show(currentIndex + 1);
        };

        const goPrev = () => {
            if (slides.length < 2) {
                return;
            }
            show(currentIndex - 1);
        };

        imageEl?.addEventListener('error', () => {
            if (!isLightboxOpen() || slides.length === 0) {
                return;
            }

            failedIndexes.add(currentIndex);
            if (failedIndexes.size >= slides.length) {
                return;
            }

            goNext();
        });

        document.querySelectorAll('.frame-image-trigger').forEach((trigger) => {
            trigger.addEventListener('click', (event) => {
                event.stopPropagation();
                const card = trigger.closest('.frame-card');
                if (card) {
                    openLightbox(card, trigger);
                }
            });
        });

        closeBtn?.addEventListener('click', closeLightbox);
        backdrop?.addEventListener('click', closeLightbox);
        imageEl?.addEventListener('click', (event) => {
            event.stopPropagation();
            goNext();
        });
        prevBtn?.addEventListener('click', (event) => {
            event.stopPropagation();
            goPrev();
        });
        nextBtn?.addEventListener('click', (event) => {
            event.stopPropagation();
            goNext();
        });

        document.addEventListener('keydown', (event) => {
            if (!isLightboxOpen()) {
                return;
            }

            if (event.key === 'Escape') {
                event.preventDefault();
                closeLightbox();
                return;
            }

            if (event.key === 'ArrowRight') {
                event.preventDefault();
                goNext();
                return;
            }

            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goPrev();
                return;
            }

            if (event.key === 'Tab' && dialog) {
                const focusable = [closeBtn, prevBtn, nextBtn].filter((el) => {
                    if (!el) {
                        return false;
                    }
                    return el.offsetParent !== null;
                });

                if (focusable.length === 0) {
                    return;
                }

                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        });

        imageEl?.addEventListener('touchstart', (event) => {
            touchStartX = event.changedTouches[0]?.clientX || 0;
        }, { passive: true });

        imageEl?.addEventListener('touchend', (event) => {
            if (!isLightboxOpen()) {
                return;
            }

            const delta = (event.changedTouches[0]?.clientX || 0) - touchStartX;
            if (Math.abs(delta) < 50) {
                return;
            }

            if (delta < 0) {
                goNext();
            } else {
                goPrev();
            }
        }, { passive: true });
    }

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

        setInterval(changeBackground, 5000);
    }
});