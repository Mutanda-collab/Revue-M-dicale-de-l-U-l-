// Slider functionality for Revue Médicale de l'Uélé

document.addEventListener('DOMContentLoaded', function() {
    // Main Header Slider
    initMainSlider();
    
    // Content Slider
    initContentSlider();
    
    // Clinical Images Slider
    initClinicalSlider();
});

// Main Slider in Header
function initMainSlider() {
    const slides = document.querySelectorAll('.main-slider .slide');
    if (!slides.length) return;
    
    const dots = document.querySelectorAll('.main-slider .dot');
    const prevBtn = document.querySelector('.prev-slide');
    const nextBtn = document.querySelector('.next-slide');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // Auto slide interval (7 seconds)
    let slideInterval = setInterval(nextSlide, 7000);
    
    // Next slide function
    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        currentSlide = (currentSlide + 1) % slideCount;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        
        resetInterval();
    }
    
    // Previous slide function
    function prevSlide() {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        
        resetInterval();
    }
    
    // Go to specific slide function
    function goToSlide(index) {
        if (index === currentSlide) return;
        
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        currentSlide = index;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        
        resetInterval();
    }
    
    // Reset interval function
    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 7000);
    }
    
    // Event listeners for controls
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });
    
    // Pause on hover
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
        sliderContainer.addEventListener('mouseleave', () => slideInterval = setInterval(nextSlide, 7000));
    }
    
    // Touch swipe functionality
    let startX, endX;
    const minSwipeDistance = 50;
    
    if (sliderContainer) {
        sliderContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, false);
        
        sliderContainer.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            
            const swipeDistance = endX - startX;
            
            if (Math.abs(swipeDistance) >= minSwipeDistance) {
                if (swipeDistance < 0) {
                    // Swipe left
                    nextSlide();
                } else {
                    // Swipe right
                    prevSlide();
                }
            }
        }, false);
    }
}

// Content Slider
function initContentSlider() {
    const slides = document.querySelectorAll('.content-slide');
    if (!slides.length) return;
    
    const prevBtn = document.querySelector('.prev-content-slide');
    const nextBtn = document.querySelector('.next-content-slide');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // Auto slide interval (10 seconds)
    let slideInterval = setInterval(nextContentSlide, 10000);
    
    // Next slide function
    function nextContentSlide() {
        slides[currentSlide].classList.remove('active');
        
        currentSlide = (currentSlide + 1) % slideCount;
        
        slides[currentSlide].classList.add('active');
        
        resetInterval();
    }
    
    // Previous slide function
    function prevContentSlide() {
        slides[currentSlide].classList.remove('active');
        
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        
        slides[currentSlide].classList.add('active');
        
        resetInterval();
    }
    
    // Reset interval function
    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextContentSlide, 10000);
    }
    
    // Event listeners for controls
    if (prevBtn) prevBtn.addEventListener('click', prevContentSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextContentSlide);
    
    // Pause on hover
    const sliderContainer = document.querySelector('.content-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
        sliderContainer.addEventListener('mouseleave', () => slideInterval = setInterval(nextContentSlide, 10000));
    }
    
    // Touch swipe functionality
    let startX, endX;
    const minSwipeDistance = 50;
    
    if (sliderContainer) {
        sliderContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        }, false);
        
        sliderContainer.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            
            const swipeDistance = endX - startX;
            
            if (Math.abs(swipeDistance) >= minSwipeDistance) {
                if (swipeDistance < 0) {
                    // Swipe left
                    nextContentSlide();
                } else {
                    // Swipe right
                    prevContentSlide();
                }
            }
        }, false);
    }
}

// Clinical Images Slider
function initClinicalSlider() {
    const slides = document.querySelectorAll('.clinical-slide');
    if (!slides.length) return;
    
    const prevBtn = document.querySelector('.prev-clinical');
    const nextBtn = document.querySelector('.next-clinical');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    // Auto slide interval (5 seconds)
    let slideInterval = setInterval(nextClinicalSlide, 5000);
    
    // Next slide function
    function nextClinicalSlide() {
        slides[currentSlide].classList.remove('active');
        
        currentSlide = (currentSlide + 1) % slideCount;
        
        slides[currentSlide].classList.add('active');
        
        resetInterval();
    }
    
    // Previous slide function
    function prevClinicalSlide() {
        slides[currentSlide].classList.remove('active');
        
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        
        slides[currentSlide].classList.add('active');
        
        resetInterval();
    }
    
    // Reset interval function
    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextClinicalSlide, 5000);
    }
    
    // Event listeners for controls
    if (prevBtn) prevBtn.addEventListener('click', prevClinicalSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextClinicalSlide);
    
    // Pause on hover
    const sliderContainer = document.querySelector('.clinical-slider');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
        sliderContainer.addEventListener('mouseleave', () => slideInterval = setInterval(nextClinicalSlide, 5000));
    }
}