// ================================
// DOM Elements
// ================================
const navbar = document.querySelector('.navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

// ================================
// Navbar Scroll Effect
// ================================
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add/remove scrolled class
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// ================================
// Mobile Menu Toggle
// ================================
hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger?.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ================================
// Smooth Scroll for Anchor Links
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// Intersection Observer for Animations
// ================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            animateOnScroll.unobserve(entry.target);
        }
    });
}, observerOptions);

// Add animation class to elements
document.querySelectorAll('.section-header, .philosophy-content, .work-category, .skill-card, .process-step, .contact-info, .contact-image').forEach(el => {
    el.classList.add('animate-element');
    animateOnScroll.observe(el);
});

// ================================
// Work Item Hover Effects & Video Playback
// ================================
document.querySelectorAll('.work-item').forEach(item => {
    const video = item.querySelector('video');

    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-8px)';
        if (video) {
            video.play().catch(() => { });
            item.classList.add('playing');
        }
    });

    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0)';
        if (video) {
            video.pause();
            video.currentTime = 0;
            item.classList.remove('playing');
        }
    });
});

// ================================
// Auto-play Videos on Scroll
// ================================
const videoObserverOptions = {
    threshold: 0.5, // Play when 50% visible
    rootMargin: '0px'
};

const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target;

        if (entry.isIntersecting) {
            // Video is visible - play it
            video.play().catch(() => { });
            video.closest('.work-item')?.classList.add('playing');
        } else {
            // Video is not visible - pause it
            video.pause();
            video.closest('.work-item')?.classList.remove('playing');
        }
    });
}, videoObserverOptions);

// Observe all videos in work items
document.querySelectorAll('.work-item video').forEach(video => {
    videoObserver.observe(video);
});

// ================================
// Auto-play Showreel on Scroll
// ================================
const showreelObserverOptions = {
    threshold: 0.5, // Play when 50% of the showreel section is visible
    rootMargin: '0px'
};

const showreelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        const video = entry.target.querySelector('video');
        if (!video) return;

        if (entry.isIntersecting) {
            // Showreel section is visible - play the video
            video.play().catch(() => { });
        } else {
            // Showreel section is not visible - pause the video
            video.pause();
        }
    });
}, showreelObserverOptions);

// Observe the showreel player section
const showreelPlayer = document.querySelector('.showreel-player');
if (showreelPlayer) {
    showreelObserver.observe(showreelPlayer);
}

// ================================
// Parallax Effect for Quote Section
// ================================
const quoteSection = document.querySelector('.quote-section');

window.addEventListener('scroll', () => {
    if (quoteSection) {
        const rect = quoteSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight && rect.bottom > 0) {
            const scrolled = (windowHeight - rect.top) / (windowHeight + rect.height);
            const translateY = (scrolled - 0.5) * 30;

            const quoteContent = quoteSection.querySelector('.quote-content');
            if (quoteContent) {
                quoteContent.style.transform = `translateY(${translateY}px)`;
            }
        }
    }
});

// ================================
// Add CSS for animations
// ================================
const style = document.createElement('style');
style.textContent = `
    .animate-element {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .animate-element.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    .nav-links.active {
        display: flex;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        flex-direction: column;
        padding: 20px 30px;
        background: rgba(10, 10, 10, 0.98);
        backdrop-filter: blur(20px);
        border-bottom: 1px solid var(--border-color);
        gap: 20px;
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(5px, -5px);
    }
    
    /* Stagger animation for work items */
    .work-category:nth-child(1) { transition-delay: 0.1s; }
    .work-category:nth-child(2) { transition-delay: 0.2s; }
    .work-category:nth-child(3) { transition-delay: 0.3s; }
    
    .skill-card:nth-child(1) { transition-delay: 0.1s; }
    .skill-card:nth-child(2) { transition-delay: 0.2s; }
    .skill-card:nth-child(3) { transition-delay: 0.3s; }
    
    .process-step:nth-child(1) { transition-delay: 0.1s; }
    .process-step:nth-child(3) { transition-delay: 0.2s; }
    .process-step:nth-child(5) { transition-delay: 0.3s; }
    .process-step:nth-child(7) { transition-delay: 0.4s; }
`;
document.head.appendChild(style);

// ================================
// Typing Effect for Hero (Optional Enhancement)
// ================================
const heroSubtitle = document.querySelector('.hero-subtitle');
if (heroSubtitle) {
    const text = heroSubtitle.textContent;
    heroSubtitle.textContent = '';
    heroSubtitle.style.opacity = '1';

    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroSubtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };

    // Start typing after a short delay
    setTimeout(typeWriter, 500);
}

// ================================
// Console Welcome Message
// ================================
console.log('%c✨ YASH AMAR - Motion Graphics Portfolio',
    'color: #00d4ff; font-size: 20px; font-weight: bold;');
console.log('%cCrafted with passion for visual storytelling',
    'color: #a0a0a0; font-size: 12px;');

// ================================
// Work Modal / Lightbox Functionality
// ================================
const workModal = document.getElementById('workModal');
const modalMedia = document.getElementById('modalMedia');
const modalTitle = document.getElementById('modalTitle');
const modalClose = document.getElementById('modalClose');
const modalOverlay = document.querySelector('.modal-overlay');

// Open modal when clicking on work items
document.querySelectorAll('.work-item').forEach(item => {
    item.addEventListener('click', () => {
        const video = item.querySelector('video');
        const img = item.querySelector('img');
        const label = item.querySelector('.work-label')?.textContent || '';

        // Clear previous media
        modalMedia.innerHTML = '';

        if (video) {
            // Clone video for modal
            const modalVideo = document.createElement('video');
            modalVideo.src = video.src;
            modalVideo.controls = true;
            modalVideo.autoplay = true;
            modalVideo.loop = true;
            modalMedia.appendChild(modalVideo);
        } else if (img) {
            // Clone image for modal
            const modalImg = document.createElement('img');
            modalImg.src = img.src;
            modalImg.alt = img.alt;
            modalMedia.appendChild(modalImg);
        }

        // Set title
        modalTitle.textContent = label;

        // Show modal
        workModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close modal function
function closeModal() {
    workModal.classList.remove('active');
    document.body.style.overflow = '';

    // Pause any playing video
    const modalVideo = modalMedia.querySelector('video');
    if (modalVideo) {
        modalVideo.pause();
    }
}

// Close on X button click
modalClose?.addEventListener('click', closeModal);

// Close on overlay click
modalOverlay?.addEventListener('click', closeModal);

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && workModal.classList.contains('active')) {
        closeModal();
    }
});
