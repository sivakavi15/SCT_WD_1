// Select navbar
const navbar = document.querySelector(".navbar");

// Select all navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// Change navbar style when scrolling
window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});

// Smooth scrolling for navigation links
navLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = link.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// Highlight active navigation link while scrolling
window.addEventListener("scroll", function () {

    let currentSection = "";

    document.querySelectorAll("section").forEach(function (section) {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});

// Display welcome message
console.log("Welcome to NOVA Creative Digital Studio!");