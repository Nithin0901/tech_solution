
  // Enhanced animation with staggered delays and intersection observer
  document.addEventListener('DOMContentLoaded', function() {
    const animateOnScroll = () => {
      const elements = document.querySelectorAll('.service-box, .service-img, .section-title, .slide-in');
      const windowHeight = window.innerHeight;
      
      elements.forEach((element, index) => {
        const elementPosition = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementPosition < windowHeight - elementVisible) {
          setTimeout(() => {
            element.classList.add('animate');
          }, index * 200); // Staggered delay
        }
      });
    };
    
    // Run once on load
    animateOnScroll();
    
    // Run on scroll with throttling
    let isScrolling;
    window.addEventListener('scroll', () => {
      window.clearTimeout(isScrolling);
      isScrolling = setTimeout(() => {
        animateOnScroll();
      }, 66);
    }, false);
    
    // Floating tech badges animation
    const techBadges = document.querySelectorAll('.tech-badge');
    techBadges.forEach((badge, index) => {
      badge.style.transition = `all 0.3s ease ${index * 0.1}s`;
    });
    
    // Button hover effects
    const buttons = document.querySelectorAll('.btn-gradient');
    buttons.forEach(button => {
      button.addEventListener('mouseenter', () => {
        button.style.transform = 'translateY(-3px)';
      });
      button.addEventListener('mouseleave', () => {
        button.style.transform = 'translateY(0)';
      });
    });
    
    // Add glow effect on hover
    const glowElements = document.querySelectorAll('.glow-on-hover');
    glowElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        element.style.boxShadow = '0 0 20px rgba(224, 58, 0, 0.4)';
      });
      element.addEventListener('mouseleave', () => {
        element.style.boxShadow = '';
      });
    });
  });


{/* reveal animations */}
document.addEventListener('DOMContentLoaded', function () {
 const elements = document.querySelectorAll('.reveal-left, .reveal-right');

 const animateOnScroll = () => {
   const windowHeight = window.innerHeight;

   elements.forEach((el, index) => {
     const position = el.getBoundingClientRect().top;
     const revealPoint = 100;

     if (position < windowHeight - revealPoint) {
       setTimeout(() => {
         el.classList.add('animate');
       }, index * 100); // Staggered reveal
     }
   });
 };

 // Initial load
 animateOnScroll();

 // On scroll
 window.addEventListener('scroll', () => {
   animateOnScroll();
 });
});
