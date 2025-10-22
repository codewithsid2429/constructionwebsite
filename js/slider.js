// Dynamic Construction - Slider/Carousel JavaScript
// ===================================================

// Testimonials Slider
class TestimonialsSlider {
    constructor(containerSelector) {
        this.container = document.querySelector(containerSelector);
        if (!this.container) return;

        this.testimonials = this.container.querySelectorAll('.testimonial');
        this.dots = this.container.querySelectorAll('.dot');
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 5000;

        this.init();
    }

    init() {
        // Show first slide
        this.showSlide(0);

        // Add click events to dots
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                this.goToSlide(index);
            });
        });

        // Start autoplay
        this.startAutoPlay();

        // Pause on hover
        this.container.addEventListener('mouseenter', () => {
            this.stopAutoPlay();
        });

        this.container.addEventListener('mouseleave', () => {
            this.startAutoPlay();
        });

        // Touch/Swipe support
        this.addTouchSupport();
    }

    showSlide(index) {
        // Hide all testimonials
        this.testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });

        // Remove active from all dots
        this.dots.forEach(dot => {
            dot.classList.remove('active');
        });

        // Ensure index is within bounds
        if (index >= this.testimonials.length) {
            index = 0;
        }
        if (index < 0) {
            index = this.testimonials.length - 1;
        }

        this.currentSlide = index;

        // Show current slide
        this.testimonials[this.currentSlide].classList.add('active');
        this.dots[this.currentSlide].classList.add('active');
    }

    goToSlide(index) {
        this.showSlide(index);
        this.stopAutoPlay();
        this.startAutoPlay();
    }

    nextSlide() {
        this.showSlide(this.currentSlide + 1);
    }

    prevSlide() {
        this.showSlide(this.currentSlide - 1);
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }

    addTouchSupport() {
        let touchStartX = 0;
        let touchEndX = 0;

        this.container.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });

        this.container.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe();
        });

        const handleSwipe = () => {
            if (touchEndX < touchStartX - 50) {
                this.nextSlide();
            }
            if (touchEndX > touchStartX + 50) {
                this.prevSlide();
            }
        };

        this.handleSwipe = handleSwipe;
    }
}

// Initialize testimonials slider
document.addEventListener('DOMContentLoaded', function() {
    const testimonialsSlider = new TestimonialsSlider('.testimonials-slider');
});

// Image Slider/Gallery (for project pages)
class ImageGallery {
    constructor(gallerySelector) {
        this.gallery = document.querySelector(gallerySelector);
        if (!this.gallery) return;

// Image Slider/Gallery (for project pages)
class ImageGallery {
    constructor(gallerySelector) {
        this.gallery = document.querySelector(gallerySelector);
        if (!this.gallery) return;

        this.images = this.gallery.querySelectorAll('.gallery-image');
        this.currentIndex = 0;
        this.lightbox = null;

        this.init();
    }

    init() {
        this.createLightbox();
        
        this.images.forEach((img, index) => {
            img.addEventListener('click', () => {
                this.openLightbox(index);
            });
        });
    }

    createLightbox() {
        this.lightbox = document.createElement('div');
        this.lightbox.className = 'lightbox';
        this.lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.9);
            display: none;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        `;

        this.lightbox.innerHTML = `
            <button class="lightbox-close" style="position: absolute; top: 20px; right: 20px; background: none; border: none; color: white; font-size: 2rem; cursor: pointer; z-index: 10001;">
                <i class="fas fa-times"></i>
            </button>
            <button class="lightbox-prev" style="position: absolute; left: 20px; top: 50%; transform: translateY(-50%); background: rgba(255,255,255,0.2); border: none; color: white; font-size: 2rem; width: 50px; height: 50px; border-radius: 50%; cursor: pointer;">
                <i class="fas fa-chevron-left"></i>
            </button>
            <img class="lightbox-image" style="max-width: 90%; max-height: 90%; object-fit: contain;">
            <button class="lightbox-next" style="position: absolute; right: 20px; top: 50%; transform: translateY(-50%); background: rgba(255,255,255,0.2); border: none; color: white; font-size: 2rem; width: 50px; height: 50px; border-radius: 50%; cursor: pointer;">
                <i class="fas fa-chevron-right"></i>
            </button>
        `;

        document.body.appendChild(this.lightbox);

        // Event listeners
        this.lightbox.querySelector('.lightbox-close').addEventListener('click', () => {
            this.closeLightbox();
        });

        this.lightbox.querySelector('.lightbox-prev').addEventListener('click', () => {
            this.showPrevImage();
        });

        this.lightbox.querySelector('.lightbox-next').addEventListener('click', () => {
            this.showNextImage();
        });

        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) {
                this.closeLightbox();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (this.lightbox.style.display === 'flex') {
                if (e.key === 'Escape') this.closeLightbox();
                if (e.key === 'ArrowLeft') this.showPrevImage();
                if (e.key === 'ArrowRight') this.showNextImage();
            }
        });
    }

    openLightbox(index) {
        this.currentIndex = index;
        this.updateLightboxImage();
        this.lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    closeLightbox() {
        this.lightbox.style.display = 'none';
        document.body.style.overflow = '';
    }

    updateLightboxImage() {
        const img = this.lightbox.querySelector('.lightbox-image');
        img.src = this.images[this.currentIndex].src;
    }

    showNextImage() {
        this.currentIndex = (this.currentIndex + 1) % this.images.length;
        this.updateLightboxImage();
    }

    showPrevImage() {
        this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
        this.updateLightboxImage();
    }
}

// Hero Banner Slider (if multiple hero images)
class HeroSlider {
    constructor(sliderSelector) {
        this.slider = document.querySelector(sliderSelector);
        if (!this.slider) return;

        this.slides = this.slider.querySelectorAll('.hero-slide');
        if (this.slides.length <= 1) return;

        this.currentSlide = 0;
        this.autoPlayInterval = null;
        this.autoPlayDelay = 7000;

        this.init();
    }

    init() {
        // Create navigation dots
        this.createDots();
        
        // Show first slide
        this.showSlide(0);

        // Start autoplay
        this.startAutoPlay();

        // Pause on hover
        this.slider.addEventListener('mouseenter', () => {
            this.stopAutoPlay();
        });

        this.slider.addEventListener('mouseleave', () => {
            this.startAutoPlay();
        });
    }

    createDots() {
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'hero-dots';
        dotsContainer.style.cssText = `
            position: absolute;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 10px;
            z-index: 10;
        `;

        this.slides.forEach((_, index) => {
            const dot = document.createElement('span');
            dot.className = 'hero-dot';
            dot.style.cssText = `
                width: 12px;
                height: 12px;
                background: rgba(255,255,255,0.5);
                border-radius: 50%;
                cursor: pointer;
                transition: all 0.3s ease;
            `;
            
            dot.addEventListener('click', () => {
                this.goToSlide(index);
            });

            dotsContainer.appendChild(dot);
        });

        this.slider.appendChild(dotsContainer);
        this.dots = dotsContainer.querySelectorAll('.hero-dot');
    }

    showSlide(index) {
        if (index >= this.slides.length) index = 0;
        if (index < 0) index = this.slides.length - 1;

        this.currentSlide = index;

        // Hide all slides
        this.slides.forEach(slide => {
            slide.style.opacity = '0';
            slide.style.pointerEvents = 'none';
        });

        // Show current slide
        this.slides[this.currentSlide].style.opacity = '1';
        this.slides[this.currentSlide].style.pointerEvents = 'all';

        // Update dots
        if (this.dots) {
            this.dots.forEach((dot, i) => {
                if (i === this.currentSlide) {
                    dot.style.background = 'rgba(255,255,255,1)';
                    dot.style.width = '30px';
                    dot.style.borderRadius = '10px';
                } else {
                    dot.style.background = 'rgba(255,255,255,0.5)';
                    dot.style.width = '12px';
                    dot.style.borderRadius = '50%';
                }
            });
        }
    }

    goToSlide(index) {
        this.showSlide(index);
        this.stopAutoPlay();
        this.startAutoPlay();
    }

    nextSlide() {
        this.showSlide(this.currentSlide + 1);
    }

    prevSlide() {
        this.showSlide(this.currentSlide - 1);
    }

    startAutoPlay() {
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, this.autoPlayDelay);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }
}

// Logo/Partner Carousel
class LogoCarousel {
    constructor(carouselSelector) {
        this.carousel = document.querySelector(carouselSelector);
        if (!this.carousel) return;

        this.track = this.carousel.querySelector('.carousel-track');
        this.items = this.carousel.querySelectorAll('.carousel-item');
        
        if (this.items.length === 0) return;

        this.init();
    }

    init() {
        // Clone items for infinite scroll
        this.items.forEach(item => {
            const clone = item.cloneNode(true);
            this.track.appendChild(clone);
        });

        // Start animation
        this.startAnimation();

        // Pause on hover
        this.carousel.addEventListener('mouseenter', () => {
            this.track.style.animationPlayState = 'paused';
        });

        this.carousel.addEventListener('mouseleave', () => {
            this.track.style.animationPlayState = 'running';
        });
    }

    startAnimation() {
        const trackWidth = this.track.scrollWidth / 2;
        const duration = trackWidth / 50; // Adjust speed here

        this.track.style.animation = `scroll ${duration}s linear infinite`;
    }
}

// Project Gallery Filter with Animation
class ProjectFilter {
    constructor(filterSelector, gridSelector) {
        this.filterButtons = document.querySelectorAll(filterSelector);
        this.grid = document.querySelector(gridSelector);
        
        if (!this.grid) return;

        this.items = this.grid.querySelectorAll('.project-card');
        this.init();
    }

    init() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const filter = e.target.getAttribute('data-filter');
                this.filterItems(filter);
                this.updateActiveButton(e.target);
            });
        });
    }

    filterItems(filter) {
        this.items.forEach(item => {
            const category = item.getAttribute('data-status');
            
            if (filter === 'all' || category === filter) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    }

    updateActiveButton(activeButton) {
        this.filterButtons.forEach(button => {
            button.classList.remove('active');
        });
        activeButton.classList.add('active');
    }
}

// Initialize sliders on page load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize hero slider if exists
    const heroSlider = new HeroSlider('.hero-slider');
    
    // Initialize image gallery if exists
    const imageGallery = new ImageGallery('.image-gallery');
    
    // Initialize logo carousel if exists
    const logoCarousel = new LogoCarousel('.logo-carousel');
    
    // Initialize project filter with animation
    const projectFilter = new ProjectFilter('.filter-btn', '.projects-grid');
});

// Export classes for use in other files
window.Sliders = {
    TestimonialsSlider,
    ImageGallery,
    HeroSlider,
    LogoCarousel,
    ProjectFilter
};
}}