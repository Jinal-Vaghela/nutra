// Countdown Timer Logic
function updateCountdown() {
    const countdownEl = document.getElementById("countdown");
    if (!countdownEl) return;

    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 10); // 10 days from now
    targetDate.setHours(8, 32, 13);

    function tick() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const daysEl = document.getElementById("days");
        const hoursEl = document.getElementById("hours");
        const minsEl = document.getElementById("mins");
        const secsEl = document.getElementById("secs");

        if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');
        if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');
        if (minsEl) minsEl.innerText = minutes.toString().padStart(2, '0');
        if (secsEl) secsEl.innerText = seconds.toString().padStart(2, '0');

        if (distance < 0) {
            clearInterval(timer);
            const countdownEl = document.getElementById("countdown");
            if (countdownEl) countdownEl.innerHTML = "EXPIRED";
        }
    }

    tick();
    const timer = setInterval(tick, 1000);
}

// Scroll Reveal Animation
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal-text');
    
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveal.classList.add('active');
        }
    });
}

// Cart Management
let cartCount = 0;
function initCart() {
    const addBtns = document.querySelectorAll('.quick-add');
    const cartBadge = document.querySelector('.cart-count');

    if (addBtns.length === 0) return;

    addBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            cartCount++;
            if (cartBadge) cartBadge.innerText = cartCount;
            
            // Subtle animation on cart badge
            if (cartBadge) {
                cartBadge.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    cartBadge.style.transform = 'scale(1)';
                }, 200);
            }

            // Notify user
            const productName = btn.closest('.product-card').querySelector('h3').innerText;
            showNotification(`${productName} added to cart!`);
        });
    });
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerText = message;
    
    document.body.appendChild(notification);
    
    // Add styles dynamically for notification if not in CSS
    Object.assign(notification.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: '#5a7d4a',
        color: '#fff',
        padding: '1rem 2rem',
        borderRadius: '50px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        zIndex: '2000',
        transition: 'all 0.5s ease',
        transform: 'translateY(100px)',
        opacity: '0'
    });

    setTimeout(() => {
        notification.style.transform = 'translateY(0)';
        notification.style.opacity = '1';
    }, 100);

    setTimeout(() => {
        notification.style.transform = 'translateY(100px)';
        notification.style.opacity = '0';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Contact Form Handling
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;
        
        // Disable button and show loading
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Thank you! Your message has been sent successfully.');
            form.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalContent;
        }, 1500);
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    updateCountdown();
    initCart();
    initContactForm();
    initMobileMenu();
    
    // Initial check for scroll reveals
    revealOnScroll();
    window.addEventListener('scroll', revealOnScroll);

    // Smooth hover effect for product images
    const productImages = document.querySelectorAll('.product-image-container img');
    productImages.forEach(img => {
        img.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = img.getBoundingClientRect();
            const x = (e.clientX - left) / width - 0.5;
            const y = (e.clientY - top) / height - 0.5;
            
            img.style.transform = `scale(1.1) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
        });

        img.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1) rotateY(0) rotateX(0)';
        });
    });
});

// Mobile Menu Toggle
function initMobileMenu() {
    const toggle = document.querySelector('.mobile-nav-toggle');
    const nav = document.getElementById('main-nav');
    
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        
        // Toggle icon between bars and times
        const icon = toggle.querySelector('i');
        if (nav.classList.contains('nav-active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
            document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = 'auto';
        }
    });

    // Close menu when clicking on a link
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('nav-active');
            const icon = toggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
            document.body.style.overflow = 'auto';
        });
    });
}
