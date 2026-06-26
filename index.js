/* ==========================================================================
   STRIVORA - MINIMALIST SCROLL CANVAS ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // Configuration & State
    // ---------------------------------------------------------
    const totalFrames = 211;
    const images = [];
    let loadedCount = 0;
    
    // Animation rendering state (LERP interpolation variables)
    let targetFrame = 1;
    let currentFrame = 1;
    const lerpFactor = 0.085; // Butter-smooth scroll lag
    
    // Canvas context and elements
    const preloader = document.getElementById('preloader');
    const canvas = document.getElementById('animation-canvas');
    const ctx = canvas.getContext('2d');
    
    const storyPanels = document.querySelectorAll('.story-panel');
    const specsContainer = document.getElementById('specs-container');

    // ---------------------------------------------------------
    // 1. Silent Preloader
    // ---------------------------------------------------------
    function preloadImages() {
        for (let i = 1; i <= totalFrames; i++) {
            const img = new Image();
            const paddedIndex = String(i).padStart(3, '0');
            img.src = `frames/ezgif-frame-${paddedIndex}.jpg`;
            
            img.onload = () => {
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setTimeout(initExperience, 300); // Brief hold for transition elegance
                }
            };

            img.onerror = () => {
                console.warn(`Frame index ${i} could not load at: ${img.src}`);
                loadedCount++;
                if (loadedCount === totalFrames) {
                    setTimeout(initExperience, 300);
                }
            };

            images[i] = img;
        }
    }

    // Initialize layout and register events
    function initExperience() {
        // Option A: Smooth fade-out of the preloader blank screen
        preloader.classList.add('fade-out');
        
        // Setup canvas size
        resizeCanvas();
        
        // Listeners for window resize and scroll actions
        window.addEventListener('resize', resizeCanvas);
        window.addEventListener('scroll', handleScroll);
        
        // Initialize state positions
        handleScroll();
        currentFrame = targetFrame;
        
        // Kickoff the drawing loop
        renderLoop();
    }

    // ---------------------------------------------------------
    // 2. Fullscreen Responsive Canvas Drawing
    // ---------------------------------------------------------
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        // Redraw immediately
        drawFrame(Math.round(currentFrame));
    }

    function drawFrame(frameIndex) {
        const img = images[frameIndex];
        if (!img || !img.complete) return;

        // Clear previous frame
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const imageWidth = img.naturalWidth || img.width;
        const imageHeight = img.naturalHeight || img.height;
        
        const imageAspect = imageWidth / imageHeight;
        const canvasAspect = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, x, y;

        // Force a robust 'cover' fit (no margins or strips around the screen)
        if (canvasAspect > imageAspect) {
            drawWidth = canvasWidth;
            drawHeight = canvasWidth / imageAspect;
            x = 0;
            y = (canvasHeight - drawHeight) / 2;
        } else {
            drawWidth = canvasHeight * imageAspect;
            drawHeight = canvasHeight;
            x = (canvasWidth - drawWidth) / 2;
            y = 0;
        }

        ctx.drawImage(img, x, y, drawWidth, drawHeight);
    }

    // ---------------------------------------------------------
    // 3. Scroll Coordinates to Frames Mapper
    // ---------------------------------------------------------
    function handleScroll() {
        const scrollY = window.scrollY;
        const specsOffset = specsContainer.offsetTop;
        
        // The scroll animates only until the specs section enters the screen
        const activeScrollRange = specsOffset;
        if (activeScrollRange <= 0) return;

        const scrollPercent = Math.min(1, Math.max(0, scrollY / activeScrollRange));
        targetFrame = 1 + scrollPercent * (totalFrames - 1);
        
        updateTextPanels(targetFrame);
    }

    function updateTextPanels(frameIdx) {
        const panel1 = document.getElementById('panel-1');
        if (!panel1) return;
        
        // Hero card fades out after scrolling past frame 12 to reveal splash animation cleanly
        if (frameIdx <= 12) {
            panel1.classList.add('active');
        } else {
            panel1.classList.remove('active');
        }
    }

    // high-performance render loop using LERP
    function renderLoop() {
        const diff = targetFrame - currentFrame;
        
        if (Math.abs(diff) > 0.01) {
            currentFrame += diff * lerpFactor;
        } else {
            currentFrame = targetFrame;
        }

        drawFrame(Math.round(currentFrame));
        requestAnimationFrame(renderLoop);
    }



    // ---------------------------------------------------------
    // 4. Interactive Page Enhancements (Sections 1-8)
    // ---------------------------------------------------------

    // A. Section 1 (The Formula) Line Highlighting
    const ingredientNodes = document.querySelectorAll('.ingredient-node');
    ingredientNodes.forEach(node => {
        const lineId = node.getAttribute('data-target');
        const lineElement = document.getElementById(lineId);
        
        node.addEventListener('mouseenter', () => {
            if (lineElement) {
                lineElement.classList.add('highlighted');
            }
        });
        
        node.addEventListener('mouseleave', () => {
            if (lineElement) {
                lineElement.classList.remove('highlighted');
            }
        });
    });

    // B. Section 3 (Product Showcase) Dynamic Particles
    const particlesContainer = document.getElementById('showcase-particles');
    if (particlesContainer) {
        const particleCount = 18;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('showcase-particle');
            
            // Random sizes, positions, durations, delays and blurs
            const size = Math.random() * 8 + 4; // 4px to 12px
            const left = Math.random() * 100; // 0% to 100%
            const duration = Math.random() * 10 + 8; // 8s to 18s
            const delay = Math.random() * -15; // Negative delay to start immediately at random offset
            const blur = Math.random() * 2;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${left}%`;
            particle.style.animationDuration = `${duration}s`;
            particle.style.animationDelay = `${delay}s`;
            particle.style.filter = `blur(${blur}px)`;
            
            // Random background gradient colors representing chocolate particles
            const colorType = Math.floor(Math.random() * 3);
            if (colorType === 0) {
                particle.style.background = 'radial-gradient(circle, #5c3d24 0%, transparent 80%)'; // Dark cocoa
            } else if (colorType === 1) {
                particle.style.background = 'radial-gradient(circle, #d97706 0%, transparent 80%)'; // Gold glow
            } else {
                particle.style.background = 'radial-gradient(circle, #8c6239 0%, transparent 80%)'; // Milk chocolate
            }
            
            particlesContainer.appendChild(particle);
        }
    }


    // C. Section 6 (Early Access Form) Validation & Submission
    const eaForm = document.getElementById('early-access-form');
    const emailInput = document.getElementById('email-address');
    const successBox = document.getElementById('reservation-success-box');
    const assignedSerial = document.getElementById('assigned-serial-number');

    if (eaForm && emailInput && successBox) {
        emailInput.addEventListener('input', () => {
            eaForm.classList.remove('has-error');
        });

        eaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailValue = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailValue || !emailRegex.test(emailValue)) {
                emailInput.parentElement.classList.add('has-error');
                return;
            }
            
            emailInput.parentElement.classList.remove('has-error');
            
            const btnSubmit = document.getElementById('btn-submit-form');
            btnSubmit.classList.add('submitting');
            btnSubmit.disabled = true;
            
            setTimeout(() => {
                btnSubmit.classList.remove('submitting');
                eaForm.classList.add('hidden');
                
                const randomNum = Math.floor(Math.random() * 215) + 120; // Member #120 - #334
                if (assignedSerial) {
                    assignedSerial.textContent = `MEMBER #${randomNum} / 500`;
                }
                
                successBox.classList.add('active');
            }, 1200);
        });
    }

    // D. Section 7 (FAQ Accordion Panel toggles)
    const faqItems = document.querySelectorAll('.faq-accordion-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-accordion-header');
        const body = item.querySelector('.faq-accordion-body');
        
        if (!header || !body) return;
        
        header.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(innerItem => {
                innerItem.classList.remove('active');
                const innerBody = innerItem.querySelector('.faq-accordion-body');
                if (innerBody) innerBody.style.maxHeight = null;
            });
            
            // Open current item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                body.style.maxHeight = body.scrollHeight + 'px';
            }
        });
    });

    // E. Section 8 (Final Section Back-scroll) & Join CTAs
    const btnJoinAccess = document.getElementById('btn-final-join-access');
    const targetSection = document.getElementById('early-access-section');
    if (btnJoinAccess && targetSection) {
        btnJoinAccess.addEventListener('click', () => {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // F. Header sticky scrolled class toggling
    const header = document.querySelector('.site-header');
    function checkHeaderScroll() {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    window.addEventListener('scroll', checkHeaderScroll);
    checkHeaderScroll(); // Init status

    // G. Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const headerNav = document.querySelector('.header-nav');
    if (mobileToggle && headerNav) {
        mobileToggle.addEventListener('click', () => {
            headerNav.classList.toggle('mobile-active');
            mobileToggle.classList.toggle('open');
        });

        // Close mobile nav when clicking a link
        const navLinks = headerNav.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                headerNav.classList.remove('mobile-active');
                mobileToggle.classList.remove('open');
            });
        });
    }

    // H. Premium Smooth Scroll for Header & Footer Navigation Links
    const allNavLinks = document.querySelectorAll('.nav-link, .footer-link');
    allNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId.startsWith('#') && targetId.length > 1) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const headerHeight = header.offsetHeight || 80;
                    const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
                    const offsetPosition = elementPosition - headerHeight;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // I. Active Link Highlighter on Scroll using IntersectionObserver
    const sectionsToObserve = [
        document.getElementById('performance-refined-section'),
        document.getElementById('formula-section'),
        document.getElementById('faq-section'),
        document.getElementById('early-access-section')
    ];
    const observerOptions = {
        root: null,
        rootMargin: '-10% 0px -80% 0px', // Trigger when section occupies the top portion of the screen
        threshold: 0
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                const matchingLink = document.querySelector(`.header-nav a[href="#${id}"]`);
                
                // Remove active class from all links
                document.querySelectorAll('.header-nav .nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                
                if (matchingLink) {
                    matchingLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sectionsToObserve.forEach(section => {
        if (section) sectionObserver.observe(section);
    });

    // J. Footer Newsletter Form Validation & Interactivity
    const footerForm = document.getElementById('footer-newsletter-form');
    const footerEmailInput = document.getElementById('footer-newsletter-email');
    const footerSuccessBox = document.getElementById('footer-newsletter-success');

    if (footerForm && footerEmailInput && footerSuccessBox) {
        footerEmailInput.addEventListener('input', () => {
            footerForm.classList.remove('has-error');
        });

        footerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailVal = footerEmailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailVal || !emailRegex.test(emailVal)) {
                footerForm.classList.add('has-error');
                return;
            }
            
            footerForm.classList.remove('has-error');
            const btnSubmit = document.getElementById('btn-footer-submit');
            btnSubmit.classList.add('submitting');
            btnSubmit.disabled = true;
            
            // Simulation check
            setTimeout(() => {
                btnSubmit.classList.remove('submitting');
                footerForm.style.display = 'none';
                footerSuccessBox.classList.add('active');
            }, 1200);
        });
    }

    // K. Cinematic scroll reveals
    const revealElements = document.querySelectorAll('.benefit-highlight-card, .premium-card, .stat-deck-card, .section-title, .specs-main-title, .showcase-title, .final-closing-headline, .formula-display, .showcase-render-container');
    
    revealElements.forEach(el => {
        el.classList.add('reveal-on-scroll');
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                revealObserver.unobserve(entry.target); // Reveal once
            }
        });
    }, {
        root: null,
        rootMargin: '0px 0px -12% 0px', // Trigger when elements are slightly above the fold
        threshold: 0.02
    });

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // Run the preload sequence
    preloadImages();
});
