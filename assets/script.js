document.addEventListener("DOMContentLoaded", function() {
    var getHubergerIcon = document.getElementById("hamburger-menu");
    var getHubergerCrossIcon = document.getElementById("hamburger-cross");
    var getMobileMenu = document.getElementById("mobile-menu");

    if (!getHubergerIcon || !getHubergerCrossIcon || !getMobileMenu) {
        console.error("Mobile menu elements not found");
        return;
    }

    getHubergerIcon.addEventListener("click", function () {
        getMobileMenu.style.display = "flex";
        setTimeout(function () {
            getMobileMenu.style.transform = "translateX(0%)"; // Slide in the menu
        }, 50); // Add a small delay for better transition effect
    });

    getHubergerCrossIcon.addEventListener("click", function () {
        getMobileMenu.style.transform = "translateX(-100%)"; // Slide out the menu
        setTimeout(function () {
            getMobileMenu.style.display = "none";
        }, 300); // Wait for the transition to end before hiding
    });

    // Close mobile menu when clicking on navigation links
    var mobileNavLinks = document.querySelectorAll("#mobile-menu .mobile-nav-items a, #mobile-menu .mobile-nav-button a");
    mobileNavLinks.forEach(function(link) {
        link.addEventListener("click", function () {
            getMobileMenu.style.transform = "translateX(-100%)"; // Slide out the menu
            setTimeout(function () {
                getMobileMenu.style.display = "none";
            }, 300); // Wait for the transition to end before hiding
        });
    });

    // Check if screen size changes to desktop view and hide mobile menu
    window.addEventListener("resize", function () {
        if (window.innerWidth > 770) {
            getMobileMenu.style.display = "none";
        }
    });

    // Navbar text color change based on section background
    var navbar = document.querySelector(".navbar-quantech");
    var heroSection = document.querySelector(".hero-section-figma");

    function updateNavbarColor() {
        var navbarRect = navbar.getBoundingClientRect();
        var navbarCenter = navbarRect.top + navbarRect.height / 2;

        var isOverHeroSection = false;

        if (heroSection) {
            var heroRect = heroSection.getBoundingClientRect();

            // Check if navbar center is within the hero section
            if (navbarCenter >= heroRect.top && navbarCenter <= heroRect.bottom) {
                isOverHeroSection = true;
            }
        }

        if (isOverHeroSection) {
            navbar.classList.add("light-text");
        } else {
            navbar.classList.remove("light-text");
        }
    }

    // Update on scroll
    window.addEventListener("scroll", updateNavbarColor);

    // Update on load
    updateNavbarColor();

    // Scroll animations
    var animatedElements = document.querySelectorAll('.scroll-animate');

    function checkScroll() {
        animatedElements.forEach(function(element) {
            var elementTop = element.getBoundingClientRect().top;
            var elementBottom = element.getBoundingClientRect().bottom;
            var windowHeight = window.innerHeight;

            // Trigger animation before section enters viewport (150px buffer)
            // This ensures the edge is never visible before animation starts
            if (elementTop < windowHeight + 150 && elementBottom > 0) {
                element.classList.add('visible');
            }
        });
    }

    // Run on scroll
    window.addEventListener('scroll', checkScroll);

    // Run on load
    checkScroll();
});