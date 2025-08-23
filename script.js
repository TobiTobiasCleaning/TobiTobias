/**
 * TobiTobias Cleaning Services - Unified Interactive JavaScript
 *
 * This script handles all interactive functionality for the website:
 * - Consistent Mobile menu toggle across all pages
 * - Smoothly expanding accordions for Services and FAQs
 * - Before/After image sliders
 * - Detailed Form validation and submission
 * - Smooth scroll navigation for anchor links
 * - Scroll reveal animations
 * - Sticky header effects
 */

document.addEventListener('DOMContentLoaded', function () {

    // Initialize all site-wide functionality
    initMobileMenu();
    initSmoothScrolling();
    initStickyHeader();
    initScrollReveal();
    initScrollToTop();

    // Page-specific initializations
    if (document.getElementById('contactForm')) {
        initContactForm();
    }
    if (document.querySelector('.faq-container')) {
        initAccordion('.faq-item', '.faq-header'); // Updated selector
    }
    if (document.querySelector('.services-accordion')) {
        initAccordion('.service-item', '.service-header');
    }
    if (document.querySelector('.before-after-slider')) {
        initBeforeAfterSliders();
    }

    console.log('TobiTobias website initialized successfully');
});

function initMobileMenu() {
    const menuToggle = document.querySelector('.nav__toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    if (!menuToggle || !mobileMenu) return;

    const toggleMenu = (open) => {
        if (open) {
            mobileMenu.classList.add('active');
            menuToggle.classList.add('active');
            menuToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden';
        } else {
            mobileMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    };

    menuToggle.addEventListener('click', () => toggleMenu(!mobileMenu.classList.contains('active')));
    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', () => toggleMenu(false));
    }
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
            toggleMenu(false);
        }
    });
}

function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initStickyHeader() {
    const header = document.querySelector('.header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.classList.toggle('header--scrolled', window.scrollY > 100);
    });
}

function initScrollReveal() {
    const animatedElements = document.querySelectorAll('.animate-fade-in-up');
    if (!animatedElements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    animatedElements.forEach(el => observer.observe(el));
}

function initAccordion(itemSelector, triggerSelector) {
    const items = document.querySelectorAll(itemSelector);
    if (!items.length) return;

    items.forEach(item => {
        const trigger = item.querySelector(triggerSelector);
        if (trigger) {
            trigger.addEventListener('click', () => {
                const isExpanded = item.classList.contains('active');
                items.forEach(i => i.classList.remove('active'));
                if (!isExpanded) {
                    item.classList.add('active');
                }
            });
        }
    });
}

function initBeforeAfterSliders() {
    document.querySelectorAll('.before-after-slider').forEach(slider => {
        let isDragging = false;
        const handle = slider.querySelector('.slider-handle');
        const afterImage = slider.querySelector('.after-image');

        const updateSliderPosition = (clientX) => {
            const rect = slider.getBoundingClientRect();
            const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
            const percent = (x / rect.width) * 100;
            handle.style.left = `${percent}%`;
            afterImage.style.clipPath = `polygon(${percent}% 0, 100% 0, 100% 100%, ${percent}% 100%)`;
        };

        slider.addEventListener('mousedown', (e) => { isDragging = true; e.preventDefault(); });
        document.addEventListener('mouseup', () => { isDragging = false; });
        document.addEventListener('mousemove', (e) => { if (isDragging) updateSliderPosition(e.clientX); });
        slider.addEventListener('touchstart', (e) => { isDragging = true; e.preventDefault(); }, { passive: false });
        document.addEventListener('touchend', () => { isDragging = false; });
        slider.addEventListener('touchmove', (e) => { if (isDragging) updateSliderPosition(e.touches[0].clientX); });
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const validateField = (field) => {
        let isValid = true;
        const errorElement = document.getElementById(field.id + 'Error');
        errorElement.style.display = 'none';

        if (field.hasAttribute('required') && (field.type === 'checkbox' ? !field.checked : field.value.trim() === '')) {
            isValid = false;
        }

        if (isValid && field.type === 'tel' && !/^[\+]?[0-9\s\-()]{8,}$/.test(field.value)) {
            isValid = false;
        }

        if (!isValid) {
            errorElement.style.display = 'block';
        }
        return isValid;
    };

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        let isFormValid = true;
        const requiredFields = form.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            if (!validateField(field)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            return;
        }

        const submitButton = form.querySelector('#submitButton');
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Изпращане...';
        submitButton.disabled = true;

        setTimeout(() => {
            document.getElementById('successMessage').style.display = 'block';
            submitButton.innerHTML = 'Изпратете запитване';
            submitButton.disabled = false;
            form.reset();
            setTimeout(() => {
                document.getElementById('successMessage').style.display = 'none';
            }, 8000);
        }, 1500);
    });
}

function initScrollToTop() {
    const button = document.querySelector('.scroll-top');
    if (!button) return;
    window.addEventListener('scroll', () => {
        button.classList.toggle('show', window.scrollY > 300);
    });
    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}