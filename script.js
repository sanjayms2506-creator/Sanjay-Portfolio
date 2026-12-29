// Mobile Navigation

const menuToggle = document.getElementById("menu-toggle");

const navMenu = document.querySelector("nav ul");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("show-menu");

});

// Close menu after clicking a link

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("show-menu");

    });

});


// Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// Dynamic Copyright Year

const footer = document.querySelector("footer p");

footer.innerHTML =
    `© ${new Date().getFullYear()} Sanjay M. All Rights Reserved.`;


// Console Message

console.log("Sanjay's Portfolio Loaded Successfully!");