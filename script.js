document.addEventListener("DOMContentLoaded", () => {
    // Navigation toggle
    const navToggle = document.querySelector(".nav-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (navToggle && navLinks) {
        navToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
            navToggle.classList.toggle("active");
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");
                navToggle.classList.remove("active");
            });
        });
    }

    // Dynamic year
    const yearSpan = document.getElementById("current-year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Page loader
    const pageLoader = document.querySelector(".page-loader");
    if (pageLoader) {
        window.addEventListener("load", () => {
            setTimeout(() => {
                pageLoader.classList.add("hidden");
            }, 500);
        });
    }

    // Scroll reveal animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
            }
        });
    }, observerOptions);

    // Observe scroll-reveal elements
    document.querySelectorAll(".scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale").forEach(el => {
        observer.observe(el);
    });

    // Parallax scrolling
    let ticking = false;
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll(".parallax-bg");
        
        parallaxElements.forEach(el => {
            const speed = el.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });

        // Update CSS variable for parallax effects
        document.documentElement.style.setProperty("--scroll-y", scrolled);
        
        ticking = false;
    }

    function requestTick() {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }

    window.addEventListener("scroll", requestTick);

    // Add entrance animations to elements
    const animateElements = () => {
        const fadeElements = document.querySelectorAll(".fade-in, .fade-in-left, .fade-in-right, .fade-in-up, .scale-in");
        fadeElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.animationDelay = `${index * 0.1}s`;
            }, 100);
        });
    };

    animateElements();

    // Add hover effects to cards
    const cards = document.querySelectorAll(".life-card, .glance-card, .gallery-item");
    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "translateY(-8px) scale(1.02)";
        });
        
        card.addEventListener("mouseleave", () => {
            card.style.transform = "translateY(0) scale(1)";
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // Add particle effects to hero sections
    const heroSections = document.querySelectorAll(".hero, .page-hero");
    heroSections.forEach(hero => {
        const particlesContainer = document.createElement("div");
        particlesContainer.className = "particles-bg";
        
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement("div");
            particle.className = "particle";
            particlesContainer.appendChild(particle);
        }
        
        hero.appendChild(particlesContainer);
    });

    // Contact form submission
    const contactForm = document.querySelector(".contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Add loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;
            
            // Simulate form submission
            setTimeout(() => {
                submitBtn.textContent = "Message Sent!";
                submitBtn.style.background = "linear-gradient(135deg, #059669, #047857)";
                
                setTimeout(() => {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = "";
                    contactForm.reset();
                }, 2000);
            }, 1500);
        });
    }

    // Add ripple effect to buttons
    document.querySelectorAll(".btn").forEach(button => {
        button.addEventListener("click", function(e) {
            const ripple = document.createElement("span");
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + "px";
            ripple.style.left = x + "px";
            ripple.style.top = y + "px";
            ripple.classList.add("ripple");
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Reveal elements
    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window && revealElements.length) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.18 }
        );

        revealElements.forEach((el) => revealObserver.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add("in-view"));
    }

    // Contact form submission with ID
    const contactForm2 = document.getElementById("contact-form");
    const successBox = document.getElementById("form-success");

    if (contactForm2 && successBox) {
        contactForm2.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = contactForm2.name.value.trim();
            const phone = contactForm2.phone.value.trim();

            if (!name || !phone) {
                successBox.style.color = "#b91c1c";
                successBox.textContent = "Please fill in your name and mobile number.";
                return;
            }

            successBox.style.color = "#15803d";
            successBox.textContent = "Thank you for contacting Awasiya Public School. The school will reach out to you on the provided contact details.";

            contactForm2.reset();
        });
    }
});
