// wwwroot/js/site.js
document.addEventListener('DOMContentLoaded', function () {
    const sections = document.querySelectorAll('.scroll-section');
    const progressBar = document.querySelector('.scroll-progress-bar');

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

    function updateSiteLogo() {
        const logoLink = document.querySelector('.site-logo-link');
        if (!logoLink) {
            return;
        }

        const home = document.getElementById('home');
        if (!home) {
            logoLink.classList.add('is-alt');
            return;
        }

        const homeBox = home.getBoundingClientRect();
        const onHome = homeBox.top <= 80 && homeBox.bottom > window.innerHeight * 0.55;
        logoLink.classList.toggle('is-alt', !onHome);
    }

    const siteNav = document.getElementById('siteNav');
    const navToggle = siteNav?.querySelector('.site-nav-toggle');
    if (siteNav && navToggle) {
        navToggle.addEventListener('click', () => {
            const open = siteNav.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            navToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
        });

        siteNav.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                siteNav.classList.remove('is-open');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.setAttribute('aria-label', 'Abrir menu');
            });
        });
    }

    function updateCurrentNav() {
        if (!siteNav) {
            return;
        }

        siteNav.classList.toggle('is-scrolled', window.scrollY > 40);

        const ids = ['home', 'servicos', 'marcas', 'sinaletica', 'contacts'];
        let current = '';
        ids.forEach((id) => {
            const section = document.getElementById(id);
            if (!section) {
                return;
            }
            if (section.getBoundingClientRect().top < window.innerHeight * 0.45) {
                current = id;
            }
        });

        siteNav.querySelectorAll('a').forEach((link) => {
            const href = link.getAttribute('href') || '';
            const id = href.includes('#') ? href.slice(href.indexOf('#') + 1) : '';
            link.classList.toggle('is-current', id !== '' && id === current);
        });
    }

    function handleScroll() {
        checkScroll();
        updateScrollProgress();
        updateSiteLogo();
        updateCurrentNav();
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
    updateSiteLogo();

    const homeSection = document.getElementById('home');
    if (homeSection) {
        homeSection.classList.add('visible');
    }

    if (window.location.hash) {
        const hashed = document.querySelector(window.location.hash);
        hashed?.classList.add('visible');
    }

    window.addEventListener('load', () => {
        handleScroll();
        updateSiteLogo();
    });

    const isLightboxOpen = () => {
        const lightbox = document.getElementById('serviceLightbox');
        return Boolean(lightbox && lightbox.classList.contains('is-open'));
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
                if (isActive) {
                    dot.setAttribute('aria-current', 'true');
                } else {
                    dot.removeAttribute('aria-current');
                }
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
            item.addEventListener('click', (event) => {
                if (event.target.closest('a, button')) {
                    return;
                }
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

        window.addEventListener('load', () => {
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
        const dotsEl = document.getElementById('serviceLightboxDots');
        let slides = [];
        let currentIndex = 0;
        let lastTrigger = null;
        let failedIndexes = new Set();
        let touchStartX = 0;
        let hideTimer = null;

        const collectFromSource = (source) => {
            const items = [];
            const seen = new Set();
            const addSlide = (src, alt) => {
                if (!src || seen.has(src)) {
                    return;
                }
                seen.add(src);
                items.push({ src, alt: alt || '' });
            };

            const productItem = source.closest?.('.product-modern-item');
            if (productItem) {
                const img = productItem.querySelector('.product-modern-image img');
                if (img) {
                    addSlide(img.getAttribute('src'), img.getAttribute('alt'));
                }
                return {
                    title: productItem.querySelector('.product-modern-caption')?.textContent?.trim() || '',
                    items
                };
            }

            const card = source.closest?.('.frame-card') || source;
            const cover = card.querySelector?.('.frame-image');
            if (cover) {
                addSlide(cover.getAttribute('src'), cover.getAttribute('alt'));
            }

            const template = card.querySelector?.('template.service-gallery');
            if (template) {
                template.content.querySelectorAll('img').forEach((img) => {
                    addSlide(img.getAttribute('src'), img.getAttribute('alt'));
                });
            }

            return {
                title: card.querySelector?.('.frame-content h2')?.textContent?.trim() || '',
                items
            };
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
            updateDots();
        };

        const updateDots = () => {
            if (!dotsEl) {
                return;
            }

            dotsEl.querySelectorAll('.service-lightbox-dot').forEach((dot, index) => {
                const isActive = index === currentIndex;
                dot.classList.toggle('is-active', isActive);
                if (isActive) {
                    dot.setAttribute('aria-current', 'true');
                } else {
                    dot.removeAttribute('aria-current');
                }
            });
        };

        const rebuildDots = () => {
            if (!dotsEl) {
                return;
            }

            dotsEl.replaceChildren();
            slides.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = 'service-lightbox-dot';
                dot.dataset.index = String(index);
                dot.setAttribute('role', 'tab');
                dot.setAttribute('aria-label', `Imagem ${index + 1} de ${slides.length}`);
                dotsEl.appendChild(dot);
            });
            updateDots();
        };

        const finishHide = () => {
            if (lightbox.classList.contains('is-open')) {
                return;
            }

            lightbox.setAttribute('hidden', '');
            lightbox.setAttribute('aria-hidden', 'true');
            imageEl.removeAttribute('src');
            imageEl.classList.remove('is-loading');
            slides = [];
            failedIndexes = new Set();
            dotsEl?.replaceChildren();
        };

        const closeLightbox = () => {
            if (!lightbox.classList.contains('is-open') && lightbox.hasAttribute('hidden')) {
                return;
            }

            lightbox.classList.remove('is-open');
            document.body.classList.remove('service-lightbox-open');
            window.clearTimeout(hideTimer);
            hideTimer = window.setTimeout(finishHide, 300);

            if (lastTrigger && typeof lastTrigger.focus === 'function') {
                lastTrigger.focus();
            }
        };

        const openLightbox = (source, trigger) => {
            const collected = collectFromSource(source);
            if (collected.items.length === 0) {
                return;
            }

            window.clearTimeout(hideTimer);
            hideTimer = null;
            slides = collected.items;
            failedIndexes = new Set();
            lastTrigger = trigger;
            if (titleEl) {
                titleEl.textContent = collected.title;
            }
            lightbox.classList.toggle('is-single', slides.length < 2);
            rebuildDots();
            lightbox.removeAttribute('hidden');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('service-lightbox-open');
            show(0);
            window.requestAnimationFrame(() => {
                window.requestAnimationFrame(() => {
                    lightbox.classList.add('is-open');
                });
            });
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

        document.querySelectorAll('#servicos .frame-image-trigger').forEach((trigger) => {
            trigger.addEventListener('click', (event) => {
                event.stopPropagation();
                const card = trigger.closest('.frame-card');
                if (card) {
                    openLightbox(card, trigger);
                }
            });
        });

        document.querySelectorAll('#marcas .product-modern-image').forEach((trigger) => {
            trigger.setAttribute('role', 'button');
            trigger.setAttribute('tabindex', '0');
            trigger.setAttribute('aria-haspopup', 'dialog');
            trigger.setAttribute('aria-label', 'Ver imagem');

            const openFromMarcas = (event) => {
                event.preventDefault();
                event.stopPropagation();
                const item = trigger.closest('.product-modern-item');
                if (item) {
                    openLightbox(item, trigger);
                }
            };

            trigger.addEventListener('click', openFromMarcas);
            trigger.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    openFromMarcas(event);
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
        dotsEl?.addEventListener('click', (event) => {
            const dot = event.target.closest('.service-lightbox-dot');
            if (!dot) {
                return;
            }

            event.stopPropagation();
            const index = Number(dot.dataset.index);
            if (!Number.isNaN(index)) {
                show(index);
            }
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
                const dots = dotsEl ? Array.from(dotsEl.querySelectorAll('.service-lightbox-dot')) : [];
                const focusable = [closeBtn, prevBtn, nextBtn, ...dots].filter((el) => {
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
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (marcasSection && !reduceMotion) {
        const images = [
            '/images/background/office.jpg',
            '/images/background/testing_zone_1.jpg',
            '/images/background/testing_zone_2.jpg',
            '/images/background/production_1.jpg',
            '/images/background/production_2.jpg'
        ];
        let currentImageIndex = 0;
        let timer = 0;

        function changeBackground() {
            currentImageIndex = (currentImageIndex + 1) % images.length;
            marcasSection.style.backgroundImage = `url('${images[currentImageIndex]}')`;
        }

        const startSlideshow = () => {
            if (timer) {
                return;
            }
            timer = window.setInterval(changeBackground, 8000);
        };

        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    startSlideshow();
                    observer.disconnect();
                }
            }, { rootMargin: '240px' });
            observer.observe(marcasSection);
        }
    }

    document.querySelectorAll('#home .home-video, #contacts .contacts-video').forEach((video) => {
        if (reduceMotion) {
            video.pause();
            video.removeAttribute('autoplay');
            return;
        }

        if (!('IntersectionObserver' in window)) {
            video.play().catch(() => {});
            return;
        }

        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        }, { rootMargin: '240px' });
        videoObserver.observe(video);
    });
});
