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

    // Navbar scroll behavior with delay
    var navbar = document.querySelector(".navbar-quantech");
    var lastScrollY = 0;
    var scrollTimeout;

    window.addEventListener("scroll", function() {
        var currentScrollY = window.scrollY;

        // Clear existing timeout
        clearTimeout(scrollTimeout);

        // Add delay before executing scroll behavior
        scrollTimeout = setTimeout(function() {
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scrolling down - hide navbar
                navbar.classList.add("hidden");
            } else if (currentScrollY < lastScrollY) {
                // Scrolling up - show navbar with dark background
                navbar.classList.remove("hidden");
                navbar.classList.add("scrolled");
            }

            // Remove scrolled class when at top
            if (currentScrollY <= 50) {
                navbar.classList.remove("scrolled");
            }

            lastScrollY = currentScrollY;
        }, 150); // 150ms delay
    });
});