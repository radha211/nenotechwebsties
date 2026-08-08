javascript
// =========================================
// NENOTECH COMPUTER INSTITUTE
// WEBSITE JAVASCRIPT
// =========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("NenoTech Website Loaded ✅");

    setupScrollAnimation();
    setupNavbar();
    setupCurrentYear();
    setupWhatsAppButtons();

});


// =========================================
// SCROLL REVEAL ANIMATION
// =========================================

function setupScrollAnimation() {

    const elements = document.querySelectorAll(
        ".course-card, .service-box, .contact-item, .hero-card, .demo-section"
    );

    if (!elements.length) {
        return;
    }

    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );


    elements.forEach(function (element) {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(25px)";

        element.style.transition =
            "opacity 0.7s ease, transform 0.7s ease";

        observer.observe(element);

    });

}


// =========================================
// NAVBAR SCROLL EFFECT
// =========================================

function setupNavbar() {

    const navbar =
        document.querySelector(".navbar");

    if (!navbar) {
        return;
    }


    window.addEventListener("scroll", function () {

        if (window.scrollY > 50) {

            navbar.style.background =
                "rgba(5, 9, 18, 0.95)";

            navbar.style.boxShadow =
                "0 10px 35px rgba(0, 0, 0, 0.25)";

        } else {

            navbar.style.background =
                "rgba(7, 11, 22, 0.82)";

            navbar.style.boxShadow = "none";

        }

    });

}


// =========================================
// CURRENT YEAR
// =========================================

function setupCurrentYear() {

    const footerText =
        document.querySelector("footer span");

    if (!footerText) {
        return;
    }

    const year =
        new Date().getFullYear();

    footerText.textContent =
        "© " +
        year +
        " NenoTech Computer Institute. All Rights Reserved.";

}


// =========================================
// WHATSAPP BUTTONS
// =========================================

function setupWhatsAppButtons() {

    const whatsappButtons =
        document.querySelectorAll(
            'a[href*="wa.me"]'
        );


    whatsappButtons.forEach(function (button) {

        button.addEventListener(
            "click",
            function () {

                console.log(
                    "WhatsApp button clicked 📱"
                );

            }
        );

    });

}


// =========================================
// ACTIVE NAVIGATION
// =========================================

const sections =
    document.querySelectorAll("section[id]");

const navLinks =
    document.querySelectorAll(
        ".navbar nav a"
    );


window.addEventListener("scroll", function () {

    let currentSection = "";


    sections.forEach(function (section) {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(function (link) {

        link.style.color = "";


        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.style.color =
                "#42c8ff";

        }

    });

});


// =========================================
// PREVENT EMPTY LINKS
// =========================================

document
    .querySelectorAll('a[href="#"]')
    .forEach(function (link) {

        link.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

            }
        );

    });

