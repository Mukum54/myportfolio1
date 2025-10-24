// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-link');
    
    // Toggle mobile menu
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            this.classList.toggle('active');
            
            // Animate hamburger to X
            const bars = this.querySelectorAll('.bar');
            if (mobileMenu.classList.contains('active')) {
                bars[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
    }
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Active link highlighting
    function setActiveLink() {
        const currentPath = window.location.pathname;
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPath) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    setActiveLink();
    
    // Smooth scrolling for anchor links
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
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.nav-container') && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
            const bars = mobileToggle.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});


// services funtionality

// Services section animations
// Improved Services Page Functionality
function initServicesPage() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    // Enhanced mobile touch support
    serviceCards.forEach(card => {
        // Click functionality for mobile
        card.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.classList.toggle('active');
            }
        });
        
        // Keyboard navigation support
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (window.innerWidth <= 768) {
                    this.classList.toggle('active');
                } else {
                    this.querySelector('.service-card-inner').style.transform = 
                        this.querySelector('.service-card-inner').style.transform === 'rotateY(180deg)' 
                            ? 'rotateY(0deg)' 
                            : 'rotateY(180deg)';
                }
            }
        });
    });
    
    // Improved intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || '0s';
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, parseFloat(delay) * 1000);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Initialize improved services page
document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.services-section')) {
        initServicesPage();
    }
});
/// 


// Social Media Animations
function initSocialAnimations() {
    // Animated number counters
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                // For decimal numbers
                if (target % 1 !== 0) {
                    counter.textContent = current.toFixed(1);
                } else {
                    counter.textContent = Math.floor(current);
                }
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });

    // Platform card hover effects
    const platformCards = document.querySelectorAll('.platform-card');
    
    platformCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Quick link animations
    const quickLinks = document.querySelectorAll('.quick-link');
    
    quickLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateY(-3px) scale(1.1)';
        });
        
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Network visualization animation
    const networkNodes = document.querySelectorAll('.network-node');
    networkNodes.forEach((node, index) => {
        node.style.animation = `float ${3 + index * 0.5}s ease-in-out infinite`;
    });
}

// Initialize social animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Your existing navigation code...
    
    // Initialize social animations
    if (document.querySelector('.social-section')) {
        initSocialAnimations();
    }
});








// About Section Animations
function initAboutAnimations() {
    // Animated number counters for fun facts
    const factNumbers = document.querySelectorAll('.fact-number');
    
    factNumbers.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });

    // Animated skill bars
    const skillBars = document.querySelectorAll('.progress-bar');
    const skillPercentages = document.querySelectorAll('.skill-percentage');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const percentage = entry.target.parentElement.parentElement
                    .querySelector('.skill-percentage').getAttribute('data-percentage');
                
                // Animate percentage number
                let current = 0;
                const duration = 1500;
                const step = percentage / (duration / 16);
                const percentageElement = entry.target.parentElement.parentElement
                    .querySelector('.skill-percentage');
                
                const updatePercentage = () => {
                    current += step;
                    if (current < percentage) {
                        percentageElement.textContent = Math.floor(current) + '%';
                        requestAnimationFrame(updatePercentage);
                    } else {
                        percentageElement.textContent = percentage + '%';
                    }
                };
                
                updatePercentage();
                
                // Animate progress bar
                entry.target.style.width = percentage + '%';
                
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    // Timeline item animations
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'all 0.6s ease';
        timelineObserver.observe(item);
    });
}

// Initialize about animations
document.addEventListener('DOMContentLoaded', function() {
    // Your existing navigation code...
    
    // Initialize about animations
    if (document.querySelector('.about-hero')) {
        initAboutAnimations();
    }
});




// contact form functionality


// Contact Form Functionality
function initContactForm() {
    const form = document.getElementById('contactForm');
    const steps = document.querySelectorAll('.form-step');
    const progressFill = document.querySelector('.progress-fill');
    const charCount = document.querySelector('.char-count');
    const messageInput = document.getElementById('id_message');
    const typeOptions = document.querySelectorAll('.type-option');
    const projectTypeInput = document.getElementById('projectType');
    
    let currentStep = 1;
    
    // Initialize form
    function initForm() {
        updateProgress();
        setupEventListeners();
        setupValidation();
    }
    
    // Setup event listeners
    function setupEventListeners() {
        // Next button clicks
        document.querySelectorAll('.btn-next').forEach(btn => {
            btn.addEventListener('click', function() {
                const nextStep = parseInt(this.getAttribute('data-next'));
                if (validateStep(currentStep)) {
                    goToStep(nextStep);
                }
            });
        });
        
        // Previous button clicks
        document.querySelectorAll('.btn-prev').forEach(btn => {
            btn.addEventListener('click', function() {
                const prevStep = parseInt(this.getAttribute('data-prev'));
                goToStep(prevStep);
            });
        });
        
        // Message character count
        if (messageInput) {
            messageInput.addEventListener('input', function() {
                const count = this.value.length;
                charCount.textContent = count;
                
                if (count > 450) {
                    charCount.classList.add('low');
                } else {
                    charCount.classList.remove('low');
                }
            });
        }
        
        // Project type selection
        typeOptions.forEach(option => {
            option.addEventListener('click', function() {
                typeOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                projectTypeInput.value = this.getAttribute('data-type');
                updateReview();
            });
        });
        
        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
                if (currentStep === 3) {
                    updateReview();
                }
            });
        });
        
        // Form submission
        form.addEventListener('submit', function(e) {
            if (!validateStep(3)) {
                e.preventDefault();
                showStepErrors(3);
            } else {
                // Show success animation
                e.preventDefault();
                showSuccessAnimation();
                
                // In a real application, you would submit the form here
                // For now, we'll simulate success
                setTimeout(() => {
                    form.submit();
                }, 3000);
            }
        });
    }
    
    // Setup validation rules
    function setupValidation() {
        window.validationRules = {
            'id_name': {
                required: true,
                minLength: 2,
                maxLength: 100
            },
            'id_email': {
                required: true,
                email: true
            },
            'id_subject': {
                required: true,
                minLength: 5,
                maxLength: 200
            },
            'id_message': {
                required: true,
                minLength: 10,
                maxLength: 500
            }
        };
    }
    
    // Navigate to step
    function goToStep(step) {
        // Hide current step
        document.querySelector(`.form-step[data-step="${currentStep}"]`).classList.remove('active');
        document.querySelector(`.step[data-step="${currentStep}"]`).classList.remove('active');
        
        // Show new step
        document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');
        document.querySelector(`.step[data-step="${step}"]`).classList.add('active');
        
        currentStep = step;
        updateProgress();
        
        if (step === 3) {
            updateReview();
        }
    }
    
    // Update progress bar
    function updateProgress() {
        const progress = (currentStep / 3) * 100;
        progressFill.style.width = `${progress}%`;
    }
    
    // Validate individual field
    function validateField(field) {
        const rules = window.validationRules[field.id];
        if (!rules) return true;
        
        const value = field.value.trim();
        const feedback = field.parentElement.querySelector('.input-feedback');
        
        // Required validation
        if (rules.required && !value) {
            showFieldError(field, 'This field is required');
            return false;
        }
        
        // Min length validation
        if (rules.minLength && value.length < rules.minLength) {
            showFieldError(field, `Minimum ${rules.minLength} characters required`);
            return false;
        }
        
        // Max length validation
        if (rules.maxLength && value.length > rules.maxLength) {
            showFieldError(field, `Maximum ${rules.maxLength} characters allowed`);
            return false;
        }
        
        // Email validation
        if (rules.email && !isValidEmail(value)) {
            showFieldError(field, 'Please enter a valid email address');
            return false;
        }
        
        // Clear any existing errors
        clearFieldError(field);
        return true;
    }
    
    // Validate entire step
    function validateStep(step) {
        let isValid = true;
        const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        const inputs = stepElement.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            if (!validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    // Show errors for a step
    function showStepErrors(step) {
        const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
        const inputs = stepElement.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            validateField(input);
        });
    }
    
    // Show field error
    function showFieldError(field, message) {
        field.style.borderColor = '#e74c3c';
        const feedback = field.parentElement.querySelector('.input-feedback');
        feedback.textContent = message;
        feedback.className = 'input-feedback error';
    }
    
    // Clear field error
    function clearFieldError(field) {
        field.style.borderColor = '#e2e8f0';
        const feedback = field.parentElement.querySelector('.input-feedback');
        feedback.textContent = '';
        feedback.className = 'input-feedback';
    }
    
    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Update review section
    function updateReview() {
        document.getElementById('review-name').textContent = document.getElementById('id_name').value || '-';
        document.getElementById('review-email').textContent = document.getElementById('id_email').value || '-';
        document.getElementById('review-subject').textContent = document.getElementById('id_subject').value || '-';
        document.getElementById('review-message').textContent = document.getElementById('id_message').value || '-';
        
        const selectedType = projectTypeInput.value;
        if (selectedType) {
            const typeText = document.querySelector(`.type-option[data-type="${selectedType}"] span`).textContent;
            document.getElementById('review-type').textContent = typeText;
        } else {
            document.getElementById('review-type').textContent = 'Not specified';
        }
    }
    
    // Show success animation
    function showSuccessAnimation() {
        document.getElementById('successAnimation').classList.add('active');
    }
    
    // Initialize the form
    initForm();
}

// Map modal functions
function showMap() {
    document.getElementById('mapModal').classList.add('active');
}

function hideMap() {
    document.getElementById('mapModal').classList.remove('active');
}

function hideSuccess() {
    document.getElementById('successAnimation').classList.remove('active');
}

// Contact page animations
function initContactAnimations() {
    // Animated number counters
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
    
    // Contact method hover effects
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach(method => {
        method.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
        });
        
        method.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
}

// Initialize contact page
document.addEventListener('DOMContentLoaded', function() {
    // Your existing navigation code...
    
    // Initialize contact functionality
    if (document.getElementById('contactForm')) {
        initContactForm();
        initContactAnimations();
    }
    
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('map-modal')) {
            hideMap();
        }
        if (e.target.classList.contains('success-animation')) {
            hideSuccess();
        }
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            hideMap();
            hideSuccess();
        }
    });
});