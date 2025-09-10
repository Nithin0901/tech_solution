
// Initialize AOS animation
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Floating contact button
    const floatingBtn = document.getElementById('floatingContactBtn');
    if (floatingBtn) {
        floatingBtn.addEventListener('click', function() {
            // Scroll to contact form
            const contactForm = document.getElementById('contact-form');
            if (contactForm) {
                contactForm.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Add pulse animation
            this.classList.add('pulse-animation');
            setTimeout(() => {
                this.classList.remove('pulse-animation');
            }, 2000);
        });
    }
    
    // Create bubbles dynamically
    const bubblesContainer = document.querySelector('.bubbles');
    if (bubblesContainer) {
        for (let i = 0; i < 10; i++) {
            const bubble = document.createElement('div');
            bubble.classList.add('bubble');
            
            // Random properties
            const size = Math.random() * 30 + 10;
            const pos = Math.random() * 100;
            const delay = Math.random() * 15;
            const duration = Math.random() * 15 + 10;
            
            bubble.style.width = `${size}px`;
            bubble.style.height = `${size}px`;
            bubble.style.left = `${pos}%`;
            bubble.style.animationDelay = `${delay}s`;
            bubble.style.animationDuration = `${duration}s`;
            
            bubblesContainer.appendChild(bubble);
        }
    }
    
    // Form validation using Practical.js
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        // Initialize Practical.js form validation
        const validator = new Practical.Validator(contactForm, {
            errorClass: 'is-invalid',
            successClass: 'is-valid',
            onValidate: function(field, isValid) {
                // Custom validation feedback
                if (!isValid) {
                    field.classList.add('is-invalid');
                } else {
                    field.classList.remove('is-invalid');
                    field.classList.add('is-valid');
                }
            },
            rules: {
                email: {
                    required: true,
                    email: true
                },
                name: {
                    required: true,
                    minLength: 2
                },
                message: {
                    required: true,
                    minLength: 10
                },
                consent: {
                    required: true
                }
            },
            messages: {
                email: {
                    required: "Please enter your email address",
                    email: "Please enter a valid email address"
                },
                name: {
                    required: "Please enter your name",
                    minLength: "Name must be at least 2 characters"
                },
                message: {
                    required: "Please enter your message",
                    minLength: "Message must be at least 10 characters"
                },
                consent: {
                    required: "You must agree to the privacy policy"
                }
            }
        });
        
     // Form submission
contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate form
    if (!validator.validate()) {
        return;
    }

    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        // Show loading state
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Sending...';
        submitBtn.disabled = true;

        // Gather form data
        const formData = {
            name: contactForm.querySelector('input[placeholder="Your Name"]').value,
            email: contactForm.querySelector('input[placeholder="Your Email"]').value,
            phone: contactForm.querySelector('input[placeholder="Your Mobile Number"]').value,
            subject: contactForm.querySelector('input[placeholder="Subject"]').value,
            message: contactForm.querySelector('textarea').value
        };

        // Submit to Formspree
        fetch("https://formspree.io/f", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        })
        .then(response => {
            if (response.ok) {
                // Reset form
                contactForm.reset();

                // Remove validation styles
                const inputs = contactForm.querySelectorAll('.form-control, .form-check-input');
                inputs.forEach(input => input.classList.remove('is-valid'));

                // Show success notification
                Practical.notify('Your message has been sent successfully! We\'ll get back to you soon.', 'success', {
                    position: 'top-center',
                    duration: 5000
                });
            } else {
                throw new Error("Submission failed");
            }
        })
        .catch(error => {
            // Show error notification
            Practical.notify('There was an error sending your message. Please try again later.', 'error', {
                position: 'top-center',
                duration: 5000
            });
        })
        .finally(() => {
            // Reset button
            submitBtn.innerHTML = 'Send Message <i class="bi bi-send-fill ms-2"></i>';
            submitBtn.disabled = false;
        });
    }
});

    }
    
    // Add hover effect to all cards
    const cards = document.querySelectorAll('.card-3d');
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            this.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
        
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'none';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.5s ease';
            this.style.transform = 'rotateY(0deg) rotateX(0deg)';
        });
    });
    
    // Add scroll reveal effects with Practical.js
    Practical.scrollReveal('.contact-card, .map-container, #contact-form', {
        distance: '50px',
        origin: 'bottom',
        duration: 800,
        delay: 200,
        easing: 'cubic-bezier(0.5, 0, 0, 1)',
        reset: true
    });
    
    // Add smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 100;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
