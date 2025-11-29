
if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = 'login.html';
}

// Get current user
const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');

// Add logout button to the page
window.addEventListener('DOMContentLoaded', () => {
    // Create logout button
    const logoutBtn = document.createElement('button');
    logoutBtn.innerHTML = '<i class="fa fa-sign-out"></i> Logout';
    logoutBtn.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 12px 24px;
        background: linear-gradient(135deg, #667eea 0%, #1e0febff 100%);
        color: white;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        z-index: 9999;
        font-size: 0.9rem;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
    `;
    
    logoutBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
    });
    
    logoutBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
    });
    
    logoutBtn.addEventListener('click', handleLogout);
    document.body.appendChild(logoutBtn);

    
    if (currentUser.name) {
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
            const nameSpan = heroTitle.querySelector('.text-color-main');
            if (nameSpan) {
             
            }
        }
    }
});

// Logout function
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        window.location.href = 'login.html';
    }
}

// ===== SCROLL REVEAL ANIMATION =====
const scrollRevealOption = {
    distance: "50px",
    origin: "bottom",
    duration: 1000,
    delay: 200,
    reset: false
};

// Hero Section
ScrollReveal().reveal(".hero-title", {
    ...scrollRevealOption,
    delay: 300
});

ScrollReveal().reveal(".hero-cta", {
    ...scrollRevealOption,
    delay: 500
});

// About Section
ScrollReveal().reveal(".section-title", scrollRevealOption);

ScrollReveal().reveal(".about-wrapper__image", {
    ...scrollRevealOption,
    origin: "left",
    delay: 300
});

ScrollReveal().reveal(".about-wrapper__info", {
    ...scrollRevealOption,
    origin: "right",
    delay: 300
});

ScrollReveal().reveal(".about-box", {
    ...scrollRevealOption,
    interval: 200
});

// Projects Section
ScrollReveal().reveal(".project-wrapper__text", {
    ...scrollRevealOption,
    origin: "left",
    interval: 300
});

ScrollReveal().reveal(".project-wrapper__image", {
    ...scrollRevealOption,
    origin: "right",
    interval: 300
});

// Contact Section
ScrollReveal().reveal(".contact-wrapper__text", scrollRevealOption);
ScrollReveal().reveal(".cta-btn--resume", {
    ...scrollRevealOption,
    delay: 300
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


// <script src="https://cdnjs.cloudflare.com/ajax/libs/vanilla-tilt/1.7.0/vanilla-tilt.min.js"></script>
const tiltElements = document.querySelectorAll('.js-tilt');
if (tiltElements.length > 0 && typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(tiltElements, {
        max: 4,
        speed: 400,
        glare: true,
        'max-glare': 0.5,
    });
}