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

        const ids = ['home', 'servicos', 'marcas', 'sinaletica', 'certificados', 'contacts'];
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

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            items.forEach((card, cardIndex) => {
                const trigger = card.querySelector('.frame-image-trigger');
                const front = trigger?.querySelector('.frame-image');
                const template = card.querySelector('template.service-gallery');
                if (!trigger || !front || !template) {
                    return;
                }

                const sources = [];
                const seen = new Set();
                template.content.querySelectorAll('img').forEach((img) => {
                    const src = img.getAttribute('src');
                    if (!src || seen.has(src)) {
                        return;
                    }
                    seen.add(src);
                    sources.push({ src, alt: img.getAttribute('alt') || front.alt });
                });
                if (sources.length < 2) {
                    return;
                }

                const back = document.createElement('img');
                back.className = 'frame-image is-back';
                back.alt = '';
                back.decoding = 'async';
                trigger.appendChild(back);
                front.classList.add('is-front');

                let index = Math.max(0, sources.findIndex((slide) => slide.src === front.getAttribute('src')));
                let showingFront = true;
                let paused = false;
                let visible = false;
                let timer = null;

                const schedule = (delay) => {
                    window.clearTimeout(timer);
                    if (!visible || paused) {
                        return;
                    }
                    timer = window.setTimeout(advance, delay);
                };

                const advance = () => {
                    if (!visible || paused) {
                        return;
                    }
                    if (isLightboxOpen()) {
                        schedule(1200);
                        return;
                    }

                    const nextIndex = (index + 1) % sources.length;
                    const incoming = showingFront ? back : front;
                    const outgoing = showingFront ? front : back;
                    const slide = sources[nextIndex];

                    const reveal = () => {
                        incoming.alt = slide.alt;
                        outgoing.alt = '';
                        incoming.classList.add('is-front');
                        incoming.classList.remove('is-back');
                        outgoing.classList.remove('is-front');
                        outgoing.classList.add('is-back');
                        showingFront = !showingFront;
                        index = nextIndex;
                        schedule(4800);
                    };

                    if (incoming.getAttribute('src') === slide.src && incoming.complete && incoming.naturalWidth > 0) {
                        reveal();
                        return;
                    }

                    incoming.onload = () => {
                        incoming.onload = null;
                        reveal();
                    };
                    incoming.onerror = () => {
                        incoming.onerror = null;
                        index = nextIndex;
                        schedule(4800);
                    };
                    incoming.src = slide.src;
                };

                card.addEventListener('pointerenter', () => {
                    paused = true;
                    window.clearTimeout(timer);
                });
                card.addEventListener('pointerleave', () => {
                    paused = false;
                    schedule(1600);
                });

                const observer = new IntersectionObserver((entries) => {
                    visible = entries.some((entry) => entry.isIntersecting);
                    if (visible) {
                        schedule(2600 + cardIndex * 450);
                    } else {
                        window.clearTimeout(timer);
                    }
                }, { threshold: 0.55 });
                observer.observe(card);
            });
        }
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
        const gridEl = document.getElementById('serviceLightboxGrid');
        const backBtn = lightbox.querySelector('.service-lightbox-back');
        const servicePrevBtn = lightbox.querySelector('.service-lightbox-service-prev');
        const serviceNextBtn = lightbox.querySelector('.service-lightbox-service-next');
        let slides = [];
        let currentIndex = 0;
        let serviceIndex = -1;
        let lastTrigger = null;
        let failedIndexes = new Set();
        let touchStartX = 0;
        let hideTimer = null;
        let thumbObserver = null;

        const thumbSrcFor = (src) => {
            const marker = '/images/service/';
            const index = src.indexOf(marker);
            if (index < 0 || src.includes(`${marker}thumbs/`)) {
                return src;
            }

            const relative = src.slice(index + marker.length);
            const dot = relative.lastIndexOf('.');
            const stem = dot > 0 ? relative.slice(0, dot) : relative;
            return `${src.slice(0, index)}${marker}thumbs/${stem}.webp`;
        };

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
            const template = card.querySelector?.('template.service-gallery');
            if (template) {
                template.content.querySelectorAll('img').forEach((img) => {
                    addSlide(img.getAttribute('src'), img.getAttribute('alt'));
                });
            } else {
                const cover = card.querySelector?.('.frame-image.is-front') || card.querySelector?.('.frame-image');
                if (cover) {
                    addSlide(cover.getAttribute('src'), cover.getAttribute('alt'));
                }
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
            markGridThumb();
        };

        const markGridThumb = () => {
            if (!gridEl) {
                return;
            }

            gridEl.querySelectorAll('.service-lightbox-thumb').forEach((thumb, index) => {
                thumb.classList.toggle('is-active', index === currentIndex);
            });
        };

        const renderGrid = () => {
            if (!gridEl) {
                return;
            }

            thumbObserver?.disconnect();
            gridEl.replaceChildren();
            thumbObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    const img = entry.target;
                    if (!img.getAttribute('src')) {
                        img.src = img.dataset.thumb;
                    }
                    thumbObserver.unobserve(img);
                });
            }, { root: gridEl, rootMargin: '240px' });

            slides.forEach((slide, index) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'service-lightbox-thumb';
                button.setAttribute('aria-label', slide.alt || `Imagem ${index + 1}`);
                const img = document.createElement('img');
                img.dataset.thumb = thumbSrcFor(slide.src);
                img.dataset.full = slide.src;
                img.alt = '';
                img.decoding = 'async';
                img.addEventListener('error', () => {
                    if (img.getAttribute('src') !== slide.src) {
                        img.src = slide.src;
                    }
                });
                button.appendChild(img);
                button.addEventListener('click', (event) => {
                    event.stopPropagation();
                    openSlide(index);
                });
                gridEl.appendChild(button);
                thumbObserver.observe(img);
            });
        };

        const setMode = (mode) => {
            lightbox.classList.toggle('is-grid', mode === 'grid');
        };

        const openSlide = (index) => {
            setMode('viewer');
            show(index);
        };

        const openGrid = () => {
            if (slides.length < 2) {
                return;
            }

            setMode('grid');
            markGridThumb();
            const active = gridEl?.querySelector('.service-lightbox-thumb.is-active');
            active?.focus();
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
            lightbox.classList.remove('is-grid');
            thumbObserver?.disconnect();
            dotsEl?.replaceChildren();
            gridEl?.replaceChildren();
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

        const serviceCards = () => Array.from(document.querySelectorAll('#servicos .frame-card'));

        const serviceName = (card) => card?.querySelector('.frame-content h2')?.textContent?.trim() || 'serviço';

        const updateServiceNav = () => {
            const cards = serviceCards();
            if (!servicePrevBtn || !serviceNextBtn || cards.length < 2 || serviceIndex < 0) {
                return;
            }

            const previous = cards[(serviceIndex - 1 + cards.length) % cards.length];
            const next = cards[(serviceIndex + 1) % cards.length];
            servicePrevBtn.setAttribute('aria-label', `Serviço anterior: ${serviceName(previous)}`);
            serviceNextBtn.setAttribute('aria-label', `Serviço seguinte: ${serviceName(next)}`);
        };

        const openLightbox = (source, trigger, options = {}) => {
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
            renderGrid();
            if (gridEl) {
                gridEl.scrollTop = 0;
            }
            updateServiceNav();
            lightbox.removeAttribute('hidden');
            lightbox.setAttribute('aria-hidden', 'false');
            document.body.classList.add('service-lightbox-open');
            if (slides.length < 2) {
                openSlide(0);
            } else {
                setMode('grid');
            }
            window.requestAnimationFrame(() => {
                window.requestAnimationFrame(() => {
                    lightbox.classList.add('is-open');
                });
            });
            if (options.focus !== false) {
                closeBtn?.focus();
            }
        };

        const openServiceAt = (index) => {
            const cards = serviceCards();
            if (cards.length < 2 || serviceIndex < 0) {
                return;
            }

            serviceIndex = (index + cards.length) % cards.length;
            const card = cards[serviceIndex];
            openLightbox(card, card.querySelector('.frame-image-trigger'), { focus: false });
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
                    serviceIndex = serviceCards().indexOf(card);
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
                    serviceIndex = -1;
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

        backBtn?.addEventListener('click', (event) => {
            event.stopPropagation();
            openGrid();
        });
        closeBtn?.addEventListener('click', closeLightbox);
        backdrop?.addEventListener('click', closeLightbox);
        imageEl?.addEventListener('click', (event) => {
            event.stopPropagation();
            goNext();
        });
        servicePrevBtn?.addEventListener('click', (event) => {
            event.stopPropagation();
            openServiceAt(serviceIndex - 1);
        });
        serviceNextBtn?.addEventListener('click', (event) => {
            event.stopPropagation();
            openServiceAt(serviceIndex + 1);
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
                if (lightbox.classList.contains('is-grid') || slides.length < 2) {
                    closeLightbox();
                } else {
                    openGrid();
                }
                return;
            }

            if (event.key === 'ArrowRight') {
                event.preventDefault();
                if (lightbox.classList.contains('is-grid')) {
                    openServiceAt(serviceIndex + 1);
                } else {
                    goNext();
                }
                return;
            }

            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                if (lightbox.classList.contains('is-grid')) {
                    openServiceAt(serviceIndex - 1);
                } else {
                    goPrev();
                }
                return;
            }

            if (event.key === 'Tab' && dialog) {
                const dots = dotsEl ? Array.from(dotsEl.querySelectorAll('.service-lightbox-dot')) : [];
                const thumbs = gridEl ? Array.from(gridEl.querySelectorAll('.service-lightbox-thumb')) : [];
                const focusable = (lightbox.classList.contains('is-grid')
                    ? [servicePrevBtn, serviceNextBtn, closeBtn, ...thumbs]
                    : [closeBtn, backBtn, prevBtn, nextBtn, ...dots]).filter((el) => {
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

    const homeVideos = Array.from(document.querySelectorAll('#home .home-video'));
    let activeHomeVideo = Math.max(0, homeVideos.findIndex((video) => video.classList.contains('is-active')));

    const showHomeVideo = (index) => {
        if (homeVideos.length === 0) {
            return;
        }

        activeHomeVideo = (index + homeVideos.length) % homeVideos.length;
        homeVideos.forEach((video, videoIndex) => {
            const isActive = videoIndex === activeHomeVideo;
            video.classList.toggle('is-active', isActive);
            if (!isActive) {
                video.pause();
                video.currentTime = 0;
            }
        });
    };

    homeVideos.forEach((video, index) => {
        video.loop = false;
        video.addEventListener('ended', () => {
            if (index !== activeHomeVideo || reduceMotion) {
                return;
            }

            showHomeVideo(index + 1);
            homeVideos[activeHomeVideo].play().catch(() => {});
        });
    });

    document.querySelectorAll('#home .home-video, #contacts .contacts-video').forEach((video) => {
        if (reduceMotion) {
            video.pause();
            video.removeAttribute('autoplay');
            return;
        }

        if (!('IntersectionObserver' in window)) {
            if (!video.classList.contains('home-video') || video.classList.contains('is-active')) {
                video.play().catch(() => {});
            }
            return;
        }

        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    if (video.classList.contains('home-video') && !video.classList.contains('is-active')) {
                        return;
                    }
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        }, { rootMargin: '240px' });
        videoObserver.observe(video);
    });

    const certificateViewer = document.getElementById('certificateViewer');
    if (certificateViewer) {
        document.body.appendChild(certificateViewer);
        const viewerImage = document.getElementById('certificateViewerImage');
        const viewerBrand = document.getElementById('certificateViewerBrand');
        const viewerTitle = document.getElementById('certificateViewerTitle');
        const viewerDetail = document.getElementById('certificateViewerDetail');
        const viewerOpen = document.getElementById('certificateViewerOpen');
        const viewerDownload = document.getElementById('certificateViewerDownload');
        let lastTrigger = null;

        const safeCertificatePdf = (value) => {
            if (typeof value !== 'string' || value === '') {
                return '#';
            }

            try {
                const url = new URL(value, window.location.origin);
                if (url.origin !== window.location.origin) {
                    return '#';
                }
                if (!url.pathname.startsWith('/images/certificados_2025/') || !url.pathname.toLowerCase().endsWith('.pdf')) {
                    return '#';
                }
                return url.pathname;
            } catch {
                return '#';
            }
        };

        const closeCertificate = () => {
            certificateViewer.hidden = true;
            document.body.classList.remove('certificate-open');
            lastTrigger?.focus();
        };

        document.querySelectorAll('[data-cert-open]').forEach((button) => {
            button.addEventListener('click', () => {
                lastTrigger = button;
                viewerImage.src = button.dataset.certImage || '';
                viewerImage.alt = button.dataset.certTitle || 'Certificado';
                viewerBrand.textContent = button.dataset.certBrand || '';
                viewerTitle.textContent = button.dataset.certTitle || '';
                viewerDetail.textContent = button.dataset.certDetail || '';
                const pdf = safeCertificatePdf(button.dataset.certPdf);
                viewerOpen.href = pdf;
                viewerDownload.href = pdf;
                certificateViewer.hidden = false;
                document.body.classList.add('certificate-open');
                certificateViewer.querySelector('.certificate-viewer-close')?.focus();
            });
        });

        certificateViewer.querySelectorAll('[data-cert-close]').forEach((control) => {
            control.addEventListener('click', closeCertificate);
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && !certificateViewer.hidden) {
                closeCertificate();
            }
        });
    }
});
