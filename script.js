document.addEventListener('DOMContentLoaded', () => {
    
    // -------------------------------
    // 1. Smooth Scrolling for Navigation & Hero Buttons
    // -------------------------------
    const navLinks = document.querySelectorAll('.nav-links a, .hero-btns a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70, // Adjust for fixed nav height
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // -------------------------------
    // 2. Scroll Reveal Animation
    // -------------------------------
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Trigger animation once
            }
        });
    }, observerOptions);

    // Apply observer to sections and cards
    document.querySelectorAll('.section, .service-card, .portfolio-item').forEach(el => {
        el.classList.add('reveal');
        observer.observe(el);
    });

    // -------------------------------
    // 3. Design Request Form Handling
    // -------------------------------
    const requestForm = document.getElementById('designRequestForm');
    const feedback = document.getElementById('formFeedback');

    if (requestForm) {
        requestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            const formData = new FormData(this);
            const clientName = formData.get('name');
            const requestedService = formData.get('service');

            // Disable button and show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = "Processing Request...";
            submitBtn.style.opacity = "0.7";

            // Simulate sending data (replace with actual API call if needed)
            setTimeout(() => {
                submitBtn.textContent = "Request Sent!";
                submitBtn.style.backgroundColor = "#4CAF50"; // Success Green
                submitBtn.style.opacity = "1";

                feedback.innerHTML = `<p style="color: #2e7d32; font-weight: 600; margin-top: 15px;">
                    Thank you, ${clientName}! Chantené will reach out to discuss your ${requestedService} soon.
                </p>`;
                feedback.classList.remove('hidden');

                // Reset form after short delay
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Send Design Request";
                    submitBtn.style.backgroundColor = ""; // Reset to CSS
                    requestForm.reset();
                }, 2500);
            }, 1800);
        });
    }

    // -------------------------------
    // 4. Navbar Background Change on Scroll
    // -------------------------------
    const nav = document.querySelector('nav');

    const updateNavbar = () => {
        if (window.scrollY > 50) {
            nav.style.background = "rgba(250, 249, 246, 0.95)";
            nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.05)";
        } else {
            nav.style.background = "transparent";
            nav.style.boxShadow = "none";
        }
    };

    window.addEventListener('scroll', updateNavbar);
    updateNavbar(); // Run on load in case page is not at top

    // -------------------------------
    // 5. Optional: Portfolio Hover Titles (Animated Overlay)
    // -------------------------------
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const overlay = item.querySelector('.overlay');
            if (overlay) overlay.style.opacity = 1;
        });
        item.addEventListener('mouseleave', () => {
            const overlay = item.querySelector('.overlay');
            if (overlay) overlay.style.opacity = 0;
        });
    });

});
