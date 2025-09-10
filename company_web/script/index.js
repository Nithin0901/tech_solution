
// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled');
    } else {
        navbar.classList.remove('navbar-scrolled');
    }
});

// Set active nav item
document.addEventListener('DOMContentLoaded', function() {
    const currentLocation = location.href;
    const navItems = document.querySelectorAll('.nav-link');
    
    navItems.forEach(item => {
        if(item.href === currentLocation) {
            item.parentElement.classList.add('active');
        } else {
            item.parentElement.classList.remove('active');
        }
    });
    
    // Enhanced dropdown behavior
    const dropdowns = document.querySelectorAll('.dropdown');
    
    // For desktop: hover activation
    if (window.innerWidth > 991) {
        dropdowns.forEach(dropdown => {
            dropdown.addEventListener('mouseover', function() {
                if (window.innerWidth > 991) {
                    const dropdownMenu = this.querySelector('.dropdown-menu');
                    const dropdownToggle = this.querySelector('.dropdown-toggle');
                    const dropdownIcon = this.querySelector('.dropdown-icon');
                    
                    dropdownMenu.classList.add('show');
                    dropdownToggle.setAttribute('aria-expanded', 'true');
                    dropdownIcon.style.transform = 'rotate(180deg)';
                }
            });
            
            dropdown.addEventListener('mouseleave', function() {
                if (window.innerWidth > 991) {
                    const dropdownMenu = this.querySelector('.dropdown-menu');
                    const dropdownToggle = this.querySelector('.dropdown-toggle');
                    const dropdownIcon = this.querySelector('.dropdown-icon');
                    
                    dropdownMenu.classList.remove('show');
                    dropdownToggle.setAttribute('aria-expanded', 'false');
                    dropdownIcon.style.transform = 'rotate(0deg)';
                }
            });
        });
    }
});


// header section
// Initialize Particles.js
particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 80,
            "density": {
                "enable": true,
                "value_area": 800
            }
        },
        "color": {
            "value": "#FF6B35"
        },
        "shape": {
            "type": "circle",
            "stroke": {
                "width": 0,
                "color": "#000000"
            },
            "polygon": {
                "nb_sides": 5
            }
        },
        "opacity": {
            "value": 0.3,
            "random": true,
            "anim": {
                "enable": false,
                "speed": 1,
                "opacity_min": 0.1,
                "sync": false
            }
        },
        "size": {
            "value": 3,
            "random": true,
            "anim": {
                "enable": false,
                "speed": 40,
                "size_min": 0.1,
                "sync": false
            }
        },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#FF6B35",
            "opacity": 0.2,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out",
            "bounce": false,
            "attract": {
                "enable": false,
                "rotateX": 600,
                "rotateY": 1200
            }
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": {
                "enable": true,
                "mode": "grab"
            },
            "onclick": {
                "enable": true,
                "mode": "push"
            },
            "resize": true
        },
        "modes": {
            "grab": {
                "distance": 140,
                "line_linked": {
                    "opacity": 0.5
                }
            },
            "bubble": {
                "distance": 400,
                "size": 40,
                "duration": 2,
                "opacity": 8,
                "speed": 3
            },
            "repulse": {
                "distance": 200,
                "duration": 0.4
            },
            "push": {
                "particles_nb": 4
            },
            "remove": {
                "particles_nb": 2
            }
        }
    },
    "retina_detect": true
});

// Initialize Typed.js
const typed = new Typed('#typed-effect', {
    strings: ['IT Solutions.', 'Web Development.', 'Digital Marketing.', 'App Development.', 'HR Consultancy.', 'Logo Design.'],
    typeSpeed: 60,
    backSpeed: 40,
    backDelay: 1500,
    loop: true,
    showCursor: true
});

// about


    // Add subtle animation to the image on scroll
    document.addEventListener('DOMContentLoaded', function() {
        const image = document.querySelector('.moving-image');
        
        window.addEventListener('scroll', function() {
            const scrollPosition = window.scrollY;
            image.style.transform = `translateY(${scrollPosition * 0.1}px)`;
        });
        
        // Add intersection observer for smooth animations
        const aboutSection = document.querySelector('.about-section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    aboutSection.querySelector('.image-container').style.opacity = '1';
                    aboutSection.querySelector('.image-container').style.transform = 'translateY(0)';
                    aboutSection.querySelector('.about_box').style.opacity = '1';
                    aboutSection.querySelector('.about_box').style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(aboutSection);
        
        // Set initial styles for animation
        aboutSection.querySelector('.image-container').style.opacity = '0';
        aboutSection.querySelector('.image-container').style.transform = 'translateY(50px)';
        aboutSection.querySelector('.image-container').style.transition = 'all 0.8s ease';
        
        aboutSection.querySelector('.about_box').style.opacity = '0';
        aboutSection.querySelector('.about_box').style.transform = 'translateY(50px)';
        aboutSection.querySelector('.about_box').style.transition = 'all 0.8s ease 0.3s';
    });
   

    
  
// testimonial

 

$(document).ready(function(){
    $('.testimonial-slider').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        centerMode: true,
        centerPadding: '0px',
        dots: true,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 3000,
        pauseOnHover: true,
        responsive: [
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 2,
                    centerMode: false
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    centerMode: true,
                    centerPadding: '40px'
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 1,
                    centerMode: false
                }
            }
        ]
    });
    
    // Add animation when slide changes
    $('.testimonial-slider').on('beforeChange', function(event, slick, currentSlide, nextSlide){
        $('.testimonial-card').css('opacity', '0.7');
        setTimeout(function() {
            $('.testimonial-card').css('opacity', '1');
        }, 300);
    });
});




// Function to create cards from template
function createCard(item) {
    const template = document.getElementById('card-template');
    const card = template.content.cloneNode(true);
    
    // Set content
    const img = card.querySelector('.card-img-top');
    img.src = item.image;
    img.alt = item.title;
    
    const category = card.querySelector('.category');
    category.textContent = item.category;
    
    card.querySelector('.card-title').textContent = item.title;
    card.querySelector('.card-text').textContent = item.description;
    
    const link = card.querySelector('.view-details');
    link.href = item.link;
    link.setAttribute('data-id', item.id);
    
    return card;
}

// Function to populate content for a category with a limit
function populateCategory(category, data, limit = 3) {
    const container = document.getElementById(`${category}-content`);
    container.innerHTML = ''; // Clear existing content
    
    // Apply the limit - only use data up to the limit
    const limitedData = data.slice(0, limit);
    
    limitedData.forEach(item => {
        const card = createCard(item);
        container.appendChild(card);
    });
    
    // Add "Show More" button if there are more items than the limit
    // if (data.length > limit) {
    //     const showMoreBtn = document.createElement('div');
    //     showMoreBtn.className = 'col-12 text-center mt-4';
    //     showMoreBtn.innerHTML = `<button class="btn btn-outline-primary show-more" data-category="${category}">
    //                             Show More (${data.length - limit} more)</button>`;
    //     container.appendChild(showMoreBtn);
    // }
}

// Function to show all items in a category
function showAllItems(category) {
    populateCategory(category, portfolioData[category], portfolioData[category].length);
    
    // Find and remove the "Show More" button
    const showMoreBtn = document.querySelector(`button.show-more[data-category="${category}"]`);
    if (showMoreBtn) {
        showMoreBtn.parentElement.remove();
    }
}

// Initialize all categories on page load
document.addEventListener('DOMContentLoaded', function() {
    // Populate all categories with limit of 3
    Object.keys(portfolioData).forEach(category => {
        populateCategory(category, portfolioData[category], 3);
    });
    
    // Add click event for View Details buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('view-details')) {
            e.preventDefault();
            const projectId = e.target.getAttribute('data-id');
            alert(`Viewing project details for ID: ${projectId}`);
            // Here you could implement a modal or redirect to a detail page
        }
        
        // Handle "Show More" button clicks
        if (e.target.classList.contains('show-more')) {
            e.preventDefault();
            const category = e.target.getAttribute('data-category');
            showAllItems(category);
        }
    });
});

// Function to add new items dynamically
function addItem(category, item) {
    // Add to data array
    portfolioData[category].push(item);
    
    // Refresh the display with limit
    populateCategory(category, portfolioData[category], 3);
}

// Function to reset all categories to show only limited items
function resetLimits() {
    Object.keys(portfolioData).forEach(category => {
        populateCategory(category, portfolioData[category], 3);
    });
}

// Function to change the limit for all categories
function changeLimit(newLimit) {
    Object.keys(portfolioData).forEach(category => {
        populateCategory(category, portfolioData[category], newLimit);
    });
}



