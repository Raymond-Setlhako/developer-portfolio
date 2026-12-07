
/* =================================
   1. MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


/* =================================
   2. CLOSE MENU AFTER CLICKING LINK
================================= */

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


/* =================================
   3. NAVIGATION SCROLL EFFECT
================================= */

const header = document.querySelector("header");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});


/* =================================
   4. DYNAMIC COPYRIGHT YEAR
================================= */

const copyright = document.querySelector(".copyright");

copyright.textContent =
    `© ${new Date().getFullYear()} Thabang Setlhako. All rights reserved.`;
