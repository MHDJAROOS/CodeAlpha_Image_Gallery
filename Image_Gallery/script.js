// Image Gallery Data
const images = [
    {
        id: 1,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
        title: 'Mountain Peak',
        description: 'Majestic mountain landscape',
        category: 'nature'
    },
    {
        id: 2,
        src: 'https://images.unsplash.com/photo-1470114716159-e389f8712fda?w=500&h=500&fit=crop',
        title: 'Forest Path',
        description: 'Serene forest walkway',
        category: 'nature'
    },
    {
        id: 3,
        src: 'https://images.unsplash.com/photo-1497752531616-c3afd9760a11?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFuaW1hbHxlbnwwfHwwfHx8MA%3D%3D',
        title: 'Wildlife Wonder',
        description: 'Majestic lion in nature',
        category: 'animals'
    },
    {
        id: 4,
        src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Ocean Serenity',
        description: 'Calm ocean waves at sunset',
        category: 'nature'
    },
    {
        id: 5,
        src: 'https://images.unsplash.com/photo-1707776099515-ec92a35c808f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fHVyYmVufGVufDB8fDB8fHww',
        title: 'Urban Architecture',
        description: 'Modern city skyline',
        category: 'urban'
    },
    {
        id: 6,
        src: 'https://images.unsplash.com/photo-1589656966895-2f33e7653819?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFuaW1hbHxlbnwwfHwwfHx8MA%3D%3D',
        title: 'Wildlife Portrait',
        description: 'Close-up of exotic bird',
        category: 'animals'
    },
    {
        id: 7,
        src: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=500&h=500&fit=crop',
        title: 'Urban Lights',
        description: 'City lights at night',
        category: 'urban'
    },
    {
        id: 8,
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop',
        title: 'Sunset Meadow',
        description: 'Golden hour in the field',
        category: 'nature'
    },
    {
        id: 9,
        src: 'https://media.istockphoto.com/id/1459774764/photo/braies-lake-pragser-wildsee-in-italy.webp?a=1&b=1&s=612x612&w=0&k=20&c=upI5LTuKh66yJin6nqVF9R5qhewor7bQoEYLsI1KqUQ=',
        title: 'Urban Transport',
        description: 'Modern city infrastructure',
        category: 'urban'
    },
    {
        id: 10,
        src: 'https://images.unsplash.com/photo-1682337913785-c81be90f01d7?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI3fHx8ZW58MHx8fHx8',
        title: 'Desert Dunes',
        description: 'Golden sand patterns',
        category: 'nature'
    },
    {
        id: 11,
        src: 'https://images.unsplash.com/photo-1754907149975-dbb06d257e4e?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM0fHx8ZW58MHx8fHx8',
        title: 'Mountain Stream',
        description: 'Crystal clear mountain water',
        category: 'nature'
    },
    {
        id: 12,
        src: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG5hdHVyZSUyMHdhbGxwYXBlcnxlbnwwfHwwfHx8MA%3D%3D',
        title: 'Coffee Culture',
        description: 'Urban coffee shop vibes',
        category: 'urban'
    },
    {
        id: 13,
        src: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?w=500&h=500&fit=crop',
        title: 'Wolf in Snow',
        description: 'Wild wolf portrait',
        category: 'animals'
    },
    {
        id: 14,
        src: 'https://images.unsplash.com/photo-1631361773699-9379410d5cea?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG5hdHVyZSUyMHdhbGxwYXBlcnxlbnwwfHwwfHx8MA%3D%3D',
        title: 'Tropical Beach',
        description: 'Paradise beach getaway',
        category: 'nature'
    },
    {
        id: 15,
        src: 'https://media.istockphoto.com/id/675459140/photo/singapore-central-business-district-skyline-at-blue-hour.webp?a=1&b=1&s=612x612&w=0&k=20&c=4etaAjf-a1dEMw2XNrKbN5KkpoaxmR8CUXwJRa-E-QM=',
        title: 'Street Photography',
        description: 'Urban street moments',
        category: 'urban'
    },
    {
        id: 16,
        src: 'https://images.unsplash.com/photo-1591824438708-ce405f36ba3d?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YW5pbWFsc3xlbnwwfHwwfHx8MA%3D%3D',
        title: 'Tiger Stripes',
        description: 'Majestic tiger close-up',
        category: 'animals'
    },
    {
        id: 17,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
        title: 'Alpine Heights',
        description: 'Snow-capped mountains',
        category: 'nature'
    },
    {
        id: 18,
        src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=500&fit=crop',
        title: 'Night City Life',
        description: 'Bustling urban evenings',
        category: 'urban'
    },
    {
        id: 19,
        src: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YW5pbWFsc3xlbnwwfHwwfHx8MA%3D%3D',
        title: 'Flamingo Dreams',
        description: 'Pink flamingos in flight',
        category: 'animals'
    },
    {
        id: 20,
        src: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=500&fit=crop',
        title: 'Wave Rider',
        description: 'Ocean waves at sunrise',
        category: 'nature'
    },
    {
        id: 21,
        src: 'https://images.unsplash.com/photo-1582076197789-5c2af0bb51fd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9kZXJuJTIwc3RyZWV0JTIwd2FsbHBhcGVyfGVufDB8fDB8fHww',
        title: 'Modern Streets',
        description: 'Contemporary urban design',
        category: 'urban'
    },
    {
        id: 22,
        src: 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZWFnbGV8ZW58MHx8MHx8fDA%3D',
        title: 'Eagle Eyes',
        description: 'Powerful eagle in flight',
        category: 'animals'
    },
    {
        id: 23,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
        title: 'Peaks and Valleys',
        description: 'Mountain landscape views',
        category: 'nature'
    },
    {
        id: 24,
        src: 'https://plus.unsplash.com/premium_photo-1681400605560-4995588d7894?q=80&w=726&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Neon Dreams',
        description: 'Bright neon city lights',
        category: 'urban'
    },
    {
        id: 25,
        src: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=500&h=500&fit=crop',
        title: 'Dolphin Dance',
        description: 'Playful dolphins at sea',
        category: 'animals'
    },
    {
        id: 26,
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop',
        title: 'Golden Fields',
        description: 'Wheat fields at harvest',
        category: 'nature'
    },
    {
        id: 27,
        src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=500&fit=crop',
        title: 'City Lights',
        description: 'Urban nighttime scenery',
        category: 'urban'
    },
    {
        id: 28,
        src: 'https://images.unsplash.com/photo-1599631438215-75bc2640feb8?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnV0dGVyZmx5fGVufDB8fDB8fHww',
        title: 'Butterfly Beauty',
        description: 'Colorful butterfly close-up',
        category: 'animals'
    },
    {
        id: 29,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
        title: 'Summit View',
        description: 'High altitude mountain views',
        category: 'nature'
    },
    {
        id: 30,
        src: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=500&h=500&fit=crop',
        title: 'Urban Jungle',
        description: 'City buildings and streets',
        category: 'urban'
    },
    {
        id: 31,
        src: 'https://images.unsplash.com/photo-1543946207-39bd91e70ca7?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZGVlciUyMHdhbGxwYXBlcnxlbnwwfHwwfHx8MA%3D%3D',
        title: 'Deer in Forest',
        description: 'Graceful deer in woodland',
        category: 'animals'
    },
    {
        id: 32,
        src: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=500&h=500&fit=crop',
        title: 'Coastal Beauty',
        description: 'Scenic coastal landscape',
        category: 'nature'
    },
    {
        id: 33,
        src: 'https://images.unsplash.com/photo-1671630372378-b8c1997304ae?q=80&w=798&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Tokyo Streets',
        description: 'Vibrant urban environment',
        category: 'urban'
    },
    {
        id: 34,
        src: 'https://images.unsplash.com/photo-1606567595334-d39972c85dbe?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmlyZHMlMjB3YWxscGFwZXJ8ZW58MHx8MHx8fDA%3D',
        title: 'Tropical Birds',
        description: 'Exotic colorful birds',
        category: 'animals'
    },
    {
        id: 35,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
        title: 'Forest Canopy',
        description: 'Dense forest trees',
        category: 'nature'
    },
    {
        id: 36,
        src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=500&fit=crop',
        title: 'Downtown Vibes',
        description: 'Busy downtown area',
        category: 'urban'
    },
    {
        id: 37,
        src: 'https://images.unsplash.com/photo-1484406566174-9da000fda645?w=500&h=500&fit=crop',
        title: 'Snow Leopard',
        description: 'Rare snow leopard portrait',
        category: 'animals'
    },
    {
        id: 38,
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop',
        title: 'Wildflower Field',
        description: 'Blooming flower meadow',
        category: 'nature'
    },
    {
        id: 39,
        src: 'https://images.unsplash.com/photo-1685877596988-18f654f1138f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D',
        title: 'Skyscraper Heights',
        description: 'Tall urban buildings',
        category: 'urban'
    },
    {
        id: 40,
        src: 'https://images.unsplash.com/photo-1553264701-d138db4fd5d4?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8b3dsJTIwd2FsbHBhcGVyfGVufDB8fDB8fHww',
        title: 'Owl Watch',
        description: 'Wise owl in nature',
        category: 'animals'
    },
    {
        id: 41,
        src: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=500&fit=crop',
        title: 'Sunset Beach',
        description: 'Beautiful beach sunset',
        category: 'nature'
    },
    {
        id: 42,
        src: 'https://images.unsplash.com/photo-1645344118297-de55369b0084?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEzfHx8ZW58MHx8fHx8',
        title: 'Urban Lights Night',
        description: 'City lights at dusk',
        category: 'urban'
    },
    {
        id: 43,
        src: 'https://images.unsplash.com/photo-1517327832109-76f52a6c5eab?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cGVucXVpbiUyMHdhbGxwYXBlcnxlbnwwfHwwfHx8MA%3D%3D',
        title: 'Penguin Family',
        description: 'Adorable penguins together',
        category: 'animals'
    },
    {
        id: 44,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
        title: 'Alpine Meadow',
        description: 'High altitude grassland',
        category: 'nature'
    },
    {
        id: 45,
        src: 'https://images.unsplash.com/photo-1700836510651-f67808b42391?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDM5fHx8ZW58MHx8fHx8',
        title: 'Urban Commute',
        description: 'City transportation hub',
        category: 'urban'
    },
    {
        id: 46,
        src: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=500&h=500&fit=crop',
        title: 'Whale Watching',
        description: 'Majestic whale in ocean',
        category: 'animals'
    },
    {
        id: 47,
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop',
        title: 'Rolling Hills',
        description: 'Scenic hillside landscape',
        category: 'nature'
    },
    {
        id: 48,
        src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=500&h=500&fit=crop',
        title: 'Metropolitan Life',
        description: 'Modern city hustle',
        category: 'urban'
    },
    {
        id: 49,
        src: 'https://plus.unsplash.com/premium_photo-1675715924047-a9cf6c539d9b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fGFuaW1hbHxlbnwwfHwwfHx8MA%3D%3D',
        title: 'Snake',
        description: 'Natural pollination in action',
        category: 'animals'
    },
    {
        id: 50,
        src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop',
        title: 'Mountain Sunset',
        description: 'Golden hour mountain view',
        category: 'nature'
    }
];

let currentFilter = 'all';
let currentImageIndex = 0;
let filteredImages = [...images];
let nextImageId = images.length + 1;
const STORAGE_KEY = 'gallery_uploaded_images';

// DOM Elements
const galleryGrid = document.getElementById('galleryGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const imageTitle = document.getElementById('imageTitle');
const imageDescription = document.getElementById('imageDescription');
const imageCounter = document.getElementById('imageCounter');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const uploadBtn = document.getElementById('uploadBtn');
const fileInput = document.getElementById('fileInput');

// Initialize Gallery
function initGallery() {
    loadUploadedPhotos();
    renderGallery(filteredImages);
    setupEventListeners();
}

// Render Gallery Items
function renderGallery(imagesToRender) {
    galleryGrid.innerHTML = '';
    imagesToRender.forEach((image, index) => {
        const item = createGalleryItem(image, index);
        galleryGrid.appendChild(item);
    });
}

// Create Gallery Item Element
function createGalleryItem(image, index) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.dataset.index = index;
    item.innerHTML = `
        <img src="${image.src}" alt="${image.title}" loading="lazy">
        <div class="gallery-item-overlay">
            <div class="gallery-item-title">${image.title}</div>
            <div class="gallery-item-category">${image.category}</div>
        </div>
    `;

    item.addEventListener('click', () => openLightbox(index));
    return item;
}

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            applyFilter(e.target.dataset.filter);
        });
    });

    // Upload button
    uploadBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileUpload);

    // Lightbox controls
    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', showPrevImage);
    nextBtn.addEventListener('click', showNextImage);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'ArrowLeft') showPrevImage();
        if (e.key === 'ArrowRight') showNextImage();
        if (e.key === 'Escape') closeLightbox();
    });
}

// Apply Filter
function applyFilter(filter) {
    currentFilter = filter;
    filterImages();
    renderGallery(filteredImages);
}

// Lightbox Functions
function openLightbox(index) {
    currentImageIndex = index;
    const image = filteredImages[index];
    lightboxImg.src = image.src;
    imageTitle.textContent = image.title;
    imageDescription.textContent = image.description;
    updateImageCounter();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
    const image = filteredImages[currentImageIndex];
    lightboxImg.src = image.src;
    imageTitle.textContent = image.title;
    imageDescription.textContent = image.description;
    updateImageCounter();
}

function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
    const image = filteredImages[currentImageIndex];
    lightboxImg.src = image.src;
    imageTitle.textContent = image.title;
    imageDescription.textContent = image.description;
    updateImageCounter();
}

function updateImageCounter() {
    imageCounter.textContent = `${currentImageIndex + 1} / ${filteredImages.length}`;
}

// Handle File Upload
function handleFileUpload(e) {
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const newImage = {
                    id: nextImageId++,
                    src: event.target.result,
                    title: file.name.split('.')[0],
                    description: 'Uploaded photo',
                    category: 'uploaded'
                };
                images.push(newImage);
                saveUploadedPhotos();
                filterImages();
                renderGallery(filteredImages);
            };
            reader.readAsDataURL(file);
        }
    });
    
    // Reset file input
    fileInput.value = '';
}

// Filter images
function filterImages() {
    if (currentFilter === 'all') {
        filteredImages = [...images];
    } else {
        filteredImages = images.filter(img => img.category === currentFilter);
    }
}

// Save uploaded photos to localStorage
function saveUploadedPhotos() {
    const uploadedPhotos = images.filter(img => img.category === 'uploaded');
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(uploadedPhotos));
        console.log('✓ Photos saved to storage');
    } catch (error) {
        console.warn('Storage limit exceeded or localStorage unavailable', error);
        alert('Storage limit exceeded! Consider deleting some photos.');
    }
}

// Load uploaded photos from localStorage
function loadUploadedPhotos() {
    try {
        const savedPhotos = localStorage.getItem(STORAGE_KEY);
        if (savedPhotos) {
            const uploadedPhotos = JSON.parse(savedPhotos);
            images.push(...uploadedPhotos);
            if (uploadedPhotos.length > 0) {
                nextImageId = Math.max(...images.map(img => img.id)) + 1;
            }
            console.log(`✓ Loaded ${uploadedPhotos.length} photos from storage`);
        }
    } catch (error) {
        console.warn('Error loading photos from storage', error);
    }
    filteredImages = [...images];
}

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', initGallery);
