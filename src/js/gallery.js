// Sample gallery data
const galleryData = [
    {
        id: 1,
        src: "https://picsum.photos/800/600?random=1",
        thumb: "https://picsum.photos/300/200?random=1",
        caption: "Beautiful landscape 1"
    },
    {
        id: 2,
        src: "https://picsum.photos/800/600?random=2",
        thumb: "https://picsum.photos/300/200?random=2",
        caption: "Beautiful landscape 2"
    },
    {
        id: 3,
        src: "https://picsum.photos/800/600?random=3",
        thumb: "https://picsum.photos/300/200?random=3",
        caption: "Beautiful landscape 3"
    },
    {
        id: 4,
        src: "https://picsum.photos/800/600?random=4",
        thumb: "https://picsum.photos/300/200?random=4",
        caption: "Beautiful landscape 4"
    },
    {
        id: 5,
        src: "https://picsum.photos/800/600?random=5",
        thumb: "https://picsum.photos/300/200?random=5",
        caption: "Beautiful landscape 5"
    },
    {
        id: 6,
        src: "https://picsum.photos/800/600?random=6",
        thumb: "https://picsum.photos/300/200?random=6",
        caption: "Beautiful landscape 6"
    }
];

// DOM elements
const gallery = document.querySelector('.gallery');
const lightboxModal = document.getElementById('lightboxModal');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const closeLightbox = document.getElementById('closeLightbox');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');

// Current image index
let currentIndex = 0;

// Initialize the gallery
function initGallery() {
    // Create thumbnail elements
    galleryData.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${item.thumb}" alt="${item.caption}" data-index="${index}">
        `;
        gallery.appendChild(galleryItem);
    });

    // Add event listeners
    gallery.addEventListener('click', handleGalleryClick);
    closeLightbox.addEventListener('click', closeLightboxModal);
    prevButton.addEventListener('click', showPrevImage);
    nextButton.addEventListener('click', showNextImage);
    document.addEventListener('keydown', handleKeyDown);
}

// Handle gallery item click
function handleGalleryClick(event) {
    const target = event.target;
    if (target.tagName === 'IMG') {
        const index = parseInt(target.getAttribute('data-index'));
        openLightbox(index);
    }
}

// Open lightbox with specific image
function openLightbox(index) {
    currentIndex = index;
    const item = galleryData[index];
    lightboxImage.src = item.src;
    lightboxCaption.textContent = item.caption;
    lightboxModal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling
}

// Close lightbox
function closeLightboxModal() {
    lightboxModal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Re-enable scrolling
}

// Show previous image
function showPrevImage() {
    currentIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
    updateLightboxContent();
}

// Show next image
function showNextImage() {
    currentIndex = (currentIndex + 1) % galleryData.length;
    updateLightboxContent();
}

// Update lightbox content
function updateLightboxContent() {
    const item = galleryData[currentIndex];
    lightboxImage.src = item.src;
    lightboxCaption.textContent = item.caption;
}

// Handle keyboard events
function handleKeyDown(event) {
    if (lightboxModal.style.display === 'block') {
        switch (event.key) {
            case 'Escape':
                closeLightboxModal();
                break;
            case 'ArrowLeft':
                showPrevImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    }
}

// Initialize the gallery when the page loads
document.addEventListener('DOMContentLoaded', initGallery);