document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // THEME TOGGLE
    // ==========================================================================
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;

    // Check for saved theme preference or use system preference
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const activeTheme = savedTheme || systemTheme;

    // Set initial theme
    htmlElement.setAttribute('data-theme', activeTheme);

    // Toggle theme event
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // Quick visual feedback bounce
        themeToggle.style.transform = 'scale(0.8)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    });

    // ==========================================================================
    // MOBILE NAVIGATION
    // ==========================================================================
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Animate hamburger bars
        const bars = hamburger.querySelectorAll('.bar');
        if (hamburger.classList.contains('active')) {
            bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
            bars[1].style.opacity = '0';
            bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
        } else {
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                hamburger.click();
            }
        });
    });

    // ==========================================================================
    // ACTIVE NAVIGATION LINKS ON SCROLL
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // SCROLL REVEAL ANIMATION (INTERSECTION OBSERVER)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it is a skills section card, trigger skill bar animations
                if (entry.target.classList.contains('skills-card')) {
                    animateSkillBars(entry.target);
                }
                
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        root: null, // viewport
        threshold: 0.15, // trigger when 15% of the element is visible
        rootMargin: '0px 0px -50px 0px' // offset bottom trigger point slightly
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Animate individual skill progress bars when container is revealed
    function animateSkillBars(cardElement) {
        const progressBars = cardElement.querySelectorAll('.skill-progress');
        progressBars.forEach(bar => {
            const targetWidth = bar.style.width;
            bar.style.width = '0%';
            // Use setTimeout to trigger transition after layout computation
            setTimeout(() => {
                bar.style.width = targetWidth;
            }, 100);
        });
    }

    // ==========================================================================
    // CONTACT FORM SUBMISSION & SUCCESS MODAL
    // ==========================================================================
    const contactForm = document.getElementById('contactForm');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const closeModalBtn = document.getElementById('closeModal');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;

            // Log details (since this is a front-end only site, we show the message sending was successful)
            console.log('Form Submitted successfully:', { name, email, subject, message });

            // Show success modal
            modalBackdrop.classList.add('active');
            
            // Reset form
            contactForm.reset();
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            modalBackdrop.classList.remove('active');
        });
    }

    // Close modal when clicking backdrop
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
            modalBackdrop.classList.remove('active');
        }
    });

    // ==========================================================================
    // RESUME DOWNLOAD TRIGGER
    // ==========================================================================
    const downloadBtn = document.getElementById('downloadCv');
    const footerCvLink = document.getElementById('footerCvLink');

    const handleCvDownload = (e) => {
        e.preventDefault();
        
        // Generate a clean text-based CV layout on the fly and open/save it as a mock resume
        // In a real project, this would link to a physical pdf file in the assets folder.
        const cvText = `YOGARAJAH ANUPRADEEP
Operations Support Executive
Email: yogarajahanupradeep@gmail.com | Phone: +94 77 881 9329
Address: No.18, Diyagala Watawala, Sri Lanka

PROFILE
Results-driven Operations Support Executive with proven expertise in banking operations, including account handling, transaction verification, and back-office support. Adept at ensuring accuracy, minimizing risks, and improving operational workflows. Demonstrates strong attention to detail and the ability to manage high-volume tasks while maintaining service excellence.

EDUCATION
- Bachelor of Information Technology (BIT)
  University of Moratuwa (04/2025 - Present, Currently Following)
- Diploma in English
  Tea Leaf Trust (02/2023 - 12/2023, Completed)
- GCE (A/L) Examination
  Kathiresan National College, Nawalapitiya (2022, Successfully Completed)
- GCE (O/L) Examination
  Kathiresan National College, Nawalapitiya (2019, Successfully Completed)

PROFESSIONAL EXPERIENCE
- Operations Supportive Executive | Port City BPO (09/2025 - Present)
  * Handle day-to-day banking transactions (account updates, transfers, payments).
  * Ensure accuracy and timely processing of customer requests.
  * Provided customer support and resolved service-related issues.
  * Managed daily banking operations including transaction processing and account maintenance.

- Warehouse Assistant | Flexicare Lanka (PVT) LTD (04/2024 - 08/2025)
  * Received, checked, and stored incoming goods accurately.
  * Picked, packed, and prepared orders for dispatch.
  * Maintained proper inventory records and updated stock levels.
  * Assisted in loading/unloading shipments while following safety standards.
  * Collaborated with team members to achieve daily operational targets.

LANGUAGES
- Tamil (Native)
- English (Professional)
- Sinhala (Professional)

SKILLS
- Transaction Processing & Account Handling
- Multi-Tasking & Organization
- Attention to Details & Problem Solving
- Excellent Interpersonal & Communication Skills
- Database Systems & MS Office Suite

REFERENCES
Vijerthanam Uthesh (Team Lead Payment Gateway | Port City)
Email: mathiya.manju@gmail.com | Phone: 076-895 1957`;

        const blob = new Blob([cvText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Yogarajah_Anupradeep_CV.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    if (downloadBtn) {
        downloadBtn.addEventListener('click', handleCvDownload);
    }
    if (footerCvLink) {
        footerCvLink.addEventListener('click', handleCvDownload);
    }
});
