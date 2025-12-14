// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Navbar Scroll Effect
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.9)';
        navbar.style.boxShadow = 'none';
    }
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        if (navLinks.style.display === 'flex') {
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '70px';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#fff';
            navLinks.style.padding = '20px';
            navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        }
    });
}


// Tab Switching Functionality Removed - Layout is now open sequential


// Number Counter Animation
const counters = document.querySelectorAll('.counter');
const speed = 200; // The lower the slower

const animateCounters = () => {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // 2 seconds for all counters
        const frameDuration = 1000 / 60; // 60fps
        const totalFrames = Math.round(duration / frameDuration);

        let frame = 0;

        const timer = setInterval(() => {
            frame++;
            // Ease-out effect: 1 - pow(1 - progress, 3)
            const progress = frame / totalFrames;
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            const current = Math.round(easeProgress * target);

            if (frame < totalFrames) {
                counter.innerText = current;
            } else {
                counter.innerText = target;
                if (target > 200) counter.innerText += "+";
                clearInterval(timer);
            }
        }, frameDuration);
    });
}

// Trigger counter animation when stats section is in view
let statsSection = document.querySelector('.stats');
let started = false; // Function Started ? No

if (statsSection) {
    window.onscroll = function () {
        // Navbar check inside scroll as well
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.9)';
            navbar.style.boxShadow = 'none';
        }

        if (window.scrollY >= statsSection.offsetTop - 500) {
            if (!started) {
                animateCounters();
            }
            started = true;
        }
    };
}

// Dynamic Gallery Loading
document.addEventListener('DOMContentLoaded', () => {
    const galleryGrid = document.getElementById('galleryGrid');
    const imageCount = 76; // Total images copied by script

    if (galleryGrid) {
        galleryGrid.innerHTML = ''; // Clear initial content

        for (let i = 1; i <= imageCount; i++) {
            const item = document.createElement('div');
            item.className = 'gallery-item';
            // Use AOS only for first few to avoid performance hit on many items
            if (i <= 12) {
                item.setAttribute('data-aos', 'zoom-in');
                item.setAttribute('data-aos-delay', (i % 3) * 100);
            } else {
                item.setAttribute('data-aos', 'fade-up');
            }

            const img = document.createElement('img');
            img.src = `assets/img/gallery-item-${i}.jpg`;
            img.alt = `صورة ${i}`;
            img.loading = "lazy"; // Lazy load for performance

            item.appendChild(img);
            galleryGrid.appendChild(item);
        }

        // Refresh AOS after adding dynamic content
        setTimeout(() => {
            AOS.refresh();
        }, 500);
    }
});
