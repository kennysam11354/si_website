document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // STICKY HEADER ON SCROLL
    // ==========================================================================
    const header = document.querySelector('.header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger immediately in case page is refreshed while scrolled down
    
    // ==========================================================================
    // MOBILE BURGER MENU
    // ==========================================================================
    const hamburgerBtn = document.querySelector('.hamburger-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('mobile-open');
            
            // Hamburger animation
            const lines = hamburgerBtn.querySelectorAll('.hamburger-line');
            if (navMenu.classList.contains('mobile-open')) {
                lines[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                lines[1].style.opacity = '0';
                lines[2].style.transform = 'rotate(-45deg) translate(6px, -7px)';
            } else {
                lines[0].style.transform = 'none';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'none';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('mobile-open') && !navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
                navMenu.classList.remove('mobile-open');
                const lines = hamburgerBtn.querySelectorAll('.hamburger-line');
                lines[0].style.transform = 'none';
                lines[1].style.opacity = '1';
                lines[2].style.transform = 'none';
            }
        });
    }
    
    // ==========================================================================
    // ACCORDION (FAQ MODULE)
    // ==========================================================================
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            const accordionContent = accordionItem.querySelector('.accordion-content');
            const isActive = accordionItem.classList.contains('active');
            
            // Close all other active items
            document.querySelectorAll('.accordion-item.active').forEach(activeItem => {
                if (activeItem !== accordionItem) {
                    activeItem.classList.remove('active');
                    activeItem.querySelector('.accordion-content').style.maxHeight = '0';
                }
            });
            
            // Toggle current item
            if (isActive) {
                accordionItem.classList.remove('active');
                accordionContent.style.maxHeight = '0';
            } else {
                accordionItem.classList.add('active');
                accordionContent.style.maxHeight = accordionContent.scrollHeight + 'px';
            }
        });
    });
    
    // ==========================================================================
    // CONTACT FORM CLIENT-SIDE VALIDATION & SUCCESS HANDLER
    // ==========================================================================
    const contactForm = document.getElementById('consultation-form');
    const successMessage = document.querySelector('.form-success-msg');
    
    if (contactForm && successMessage) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Grab inputs
            const nameInput = document.getElementById('form-name');
            const phoneInput = document.getElementById('form-phone');
            const emailInput = document.getElementById('form-email');
            const messageInput = document.getElementById('form-message');
            
            let isValid = true;
            
            // Simple validation helper
            const setInvalid = (input) => {
                input.style.borderColor = 'red';
                isValid = false;
            };
            
            const resetStyle = (input) => {
                input.style.borderColor = '';
            };
            
            [nameInput, phoneInput, emailInput, messageInput].forEach(resetStyle);
            
            if (!nameInput.value.trim()) setInvalid(nameInput);
            if (!phoneInput.value.trim()) setInvalid(phoneInput);
            if (!emailInput.value.trim() || !emailInput.value.includes('@')) setInvalid(emailInput);
            if (!messageInput.value.trim()) setInvalid(messageInput);
            
            if (isValid) {
                // Form is valid! In real life, form would submit via AJAX.
                // We show custom premium success feedback.
                contactForm.style.display = 'none';
                successMessage.style.display = 'block';
                
                // Optional: Scroll to top of the form panel to focus message
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
});
