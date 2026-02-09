// Modal System
const projectImages = {
    medimoms: [
        'images/medimoms-1.jpg.png',
        'images/medimoms-2.jpg.png',
        'images/medimoms-3.png',
        'images/medimoms-4.jpg.png'
    ],
    fitness: [
        'images/fitness-1.jpg.png',
        'images/fitness-2.jpg.png',
        'images/fitness-3.jpg.png',
        'images/fitness-4.jpg.png'
    ]
};

let currentProject = '';
let currentImageIndex = 0;

// Open Image Modal
function openImageModal(project) {
    currentProject = project;
    currentImageIndex = 0;
    const modal = document.getElementById('image-modal');
    const img = document.getElementById('modal-image');
    img.src = projectImages[project][0];
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Open Info Modal
function openInfoModal(project) {
    const modal = document.getElementById('info-modal-' + project);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close All Modals
function closeModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = 'auto';
}

// Change Image in Modal
function changeImage(direction) {
    const images = projectImages[currentProject];
    currentImageIndex += direction;
    
    if (currentImageIndex >= images.length) {
        currentImageIndex = 0;
    }
    if (currentImageIndex < 0) {
        currentImageIndex = images.length - 1;
    }
    
    const img = document.getElementById('modal-image');
    img.style.opacity = '0';
    
    setTimeout(() => {
        img.src = images[currentImageIndex];
        img.style.opacity = '1';
    }, 200);
}

// Close modal on outside click
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        closeModals();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModals();
    }
});
