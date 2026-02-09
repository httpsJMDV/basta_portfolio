// Custom Cursor
const cursor = document.createElement('div');
const cursorFollower = document.createElement('div');
cursor.className = 'cursor';
cursorFollower.className = 'cursor-follower';
cursor.style.cssText = 'position: fixed; pointer-events: none; z-index: 99999;';
cursorFollower.style.cssText = 'position: fixed; pointer-events: none; z-index: 99999;';
document.body.appendChild(cursor);
document.body.appendChild(cursorFollower);

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.3;
    cursorY += (mouseY - cursorY) * 0.3;
    followerX += (mouseX - followerX) * 0.1;
    followerY += (mouseY - followerY) * 0.1;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    cursorFollower.style.left = followerX + 'px';
    cursorFollower.style.top = followerY + 'px';
    
    requestAnimationFrame(animateCursor);
}

animateCursor();

// Typing Animation
const titles = ['Web Developer', 'UI/UX Designer', 'IT Student'];
let titleIndex = 0;
let charIndex = 0;
const typingText = document.getElementById('typingText');
const typingSpeed = 150;
const pauseBetween = 2000;

function typeTitle() {
    const currentTitle = titles[titleIndex];
    
    if (charIndex < currentTitle.length) {
        typingText.textContent += currentTitle.charAt(charIndex);
        charIndex++;
        setTimeout(typeTitle, typingSpeed);
    } else {
        setTimeout(() => {
            typingText.textContent = '';
            charIndex = 0;
            titleIndex = (titleIndex + 1) % titles.length;
            typeTitle();
        }, pauseBetween);
    }
}

typeTitle();

// Image Slider for Projects
function changeSlide(button, direction) {
    const slider = button.parentElement;
    const images = slider.querySelectorAll('.slider-image');
    let currentIndex = 0;
    
    images.forEach((img, index) => {
        if (img.classList.contains('active')) {
            currentIndex = index;
        }
    });
    
    images[currentIndex].classList.remove('active');
    
    let newIndex = currentIndex + direction;
    if (newIndex >= images.length) newIndex = 0;
    if (newIndex < 0) newIndex = images.length - 1;
    
    images[newIndex].classList.add('active');
}

// Mobile Menu Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Reveal on Scroll
const revealElements = document.querySelectorAll('.project-card, .skill-item, .timeline-item');
const sections = document.querySelectorAll('section');

function reveal() {
    const windowHeight = window.innerHeight;
    
    // Reveal sections
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < windowHeight - 100) {
            section.classList.add('reveal');
        }
    });
    
    // Reveal elements
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - 100) {
            element.classList.add('reveal');
            
            // Animate skill bars
            if (element.classList.contains('skill-item')) {
                const fill = element.querySelector('.skill-fill');
                const width = fill.getAttribute('data-width');
                fill.style.setProperty('--width', width + '%');
            }
        }
    });
}

window.addEventListener('scroll', reveal);
reveal();

// Navbar Background on Scroll
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});


// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function changeModalSlide(modalId, direction) {
    const modal = document.getElementById(modalId);
    const images = modal.querySelectorAll('.modal-image');
    let currentIndex = 0;
    
    images.forEach((img, index) => {
        if (img.classList.contains('active')) {
            currentIndex = index;
        }
    });
    
    images[currentIndex].classList.remove('active');
    
    let newIndex = currentIndex + direction;
    if (newIndex >= images.length) newIndex = 0;
    if (newIndex < 0) newIndex = images.length - 1;
    
    images[newIndex].classList.add('active');
}

// Close modal on outside click
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('image-modal')) {
        e.target.classList.remove('active');
    }
});

// Special styling for Resume section number (05)
document.addEventListener('DOMContentLoaded', () => {
    const resumeSection = document.querySelector('.resume .section-number span');
    if (resumeSection && resumeSection.textContent === '05') {
        resumeSection.style.background = 'rgba(16, 185, 129, 0.1)';
        resumeSection.style.border = '2px solid #10b981';
        resumeSection.style.padding = '8px 16px';
        resumeSection.style.borderRadius = '8px';
        resumeSection.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.3)';
    }
});
