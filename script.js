// MOBILE NAVIGATION TOGGLE
document.addEventListener('DOMContentLoaded', function() {
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const body = document.body;

    // Toggle mobile menu
    mobileNavToggle.addEventListener('click', function() {
        mobileNav.classList.toggle('active');
        
        // Animate hamburger to X
        const spans = this.querySelectorAll('span');
        if (mobileNav.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
        } else {
            spans[0].style.transform = 'rotate(0) translate(0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'rotate(0) translate(0)';
            body.style.overflow = 'auto';
        }
    });

    // Close mobile menu when clicking a link
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileNav.classList.remove('active');
            mobileNavToggle.querySelectorAll('span')[0].style.transform = 'rotate(0) translate(0)';
            mobileNavToggle.querySelectorAll('span')[1].style.opacity = '1';
            mobileNavToggle.querySelectorAll('span')[2].style.transform = 'rotate(0) translate(0)';
            body.style.overflow = 'auto';
        });
    });
});

// MENU CATEGORY FILTERING
document.addEventListener('DOMContentLoaded', function() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const menuCategories = document.querySelectorAll('.menu-category');
    
    // Filter menu items when category button is clicked
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show/hide menu categories
            if (category === 'all') {
                menuCategories.forEach(cat => {
                    cat.style.display = 'block';
                });
                // Scroll to menu section
                document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
            } else {
                menuCategories.forEach(cat => {
                    if (cat.id === category) {
                        cat.style.display = 'block';
                        // Scroll to the category
                        cat.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    } else {
                        cat.style.display = 'none';
                    }
                });
            }
        });
    });
});
// GALLERY LIGHTBOX FUNCTIONALITY
document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDescription = document.getElementById('lightbox-description');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const currentIndexSpan = document.getElementById('current-index');
    const totalImagesSpan = document.getElementById('total-images');
    
    let currentImageIndex = 0;
    const totalImages = galleryItems.length;
    
    // Set total images counter
    totalImagesSpan.textContent = totalImages;
    
    // Create image data array from gallery items
    const imageData = Array.from(galleryItems).map(item => {
        const img = item.querySelector('img');
        const overlayContent = item.querySelector('.overlay-content');
        return {
            src: img.src,
            alt: img.alt,
            title: overlayContent.querySelector('h4').textContent,
            description: overlayContent.querySelector('p').textContent
        };
    });
    
    // Function to open lightbox with specific image
    function openLightbox(index) {
        currentImageIndex = index;
        updateLightbox();
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
    
    // Function to update lightbox content
    function updateLightbox() {
        const data = imageData[currentImageIndex];
        lightboxImage.src = data.src;
        lightboxImage.alt = data.alt;
        lightboxTitle.textContent = data.title;
        lightboxDescription.textContent = data.description;
        currentIndexSpan.textContent = currentImageIndex + 1;
    }
    
    // Function to close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    }
    
    // Function to show next image
    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % totalImages;
        updateLightbox();
    }
    
    // Function to show previous image
    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + totalImages) % totalImages;
        updateLightbox();
    }
    
    // Add click event to each gallery item
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });
    
    // Lightbox controls
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);
    
    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
            case 'ArrowLeft':
                showPrevImage();
                break;
        }
    });
    
    // Touch swipe for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next image
                showNextImage();
            } else {
                // Swipe right - previous image
                showPrevImage();
            }
        }
    }
});
// SMOOTH SCROLL FOR INTERNAL LINKS (Optional enhancement)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // Skip if it's the lightbox close button
        if (this.id === 'lightbox-close') return;
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            const headerHeight = document.querySelector('.main-header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});