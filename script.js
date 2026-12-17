/* =====================================
   GOMIRI® — DEFINITIVE EDITION
   MAIN JAVASCRIPT
===================================== */


/* CONFIGURATION */

const WHATSAPP_NUMBER = "5491128986580";

const WHATSAPP_MESSAGE =
    "Hola, GO-MI-RI! Me gustaría conocer más sobre sus productos y personalizaciones.";


/* PRELOADER */

const preloader = document.getElementById("preloader");

window.addEventListener("load", () => {

    setTimeout(() => {

        preloader.classList.add("loaded");

    }, 1500);

});


/* NAVBAR SCROLL */

const header = document.getElementById("header");

function updateHeader() {

    header.classList.toggle("scrolled", window.scrollY > 40);

}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();


/* MOBILE MENU */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

function closeMenu() {

    menuToggle.classList.remove("active");
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

navItems.forEach(link => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.12

});

revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* ACTIVE NAVIGATION */

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const currentId = entry.target.id;

        navItems.forEach(link => {

            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + currentId
            );

        });

    });

}, {

    rootMargin: "-35% 0px -55% 0px"

});

sections.forEach(section => {

    sectionObserver.observe(section);

});


/* WHATSAPP */

const whatsappButtons = document.querySelectorAll("[data-wa]");

whatsappButtons.forEach(button => {

    button.addEventListener("click", event => {

        event.preventDefault();

        if (
            !WHATSAPP_NUMBER ||
            WHATSAPP_NUMBER === "5490000000000"
        ) {

            alert(
                "Configurá el número de WhatsApp de GOMIRI en script.js."
            );

            return;

        }

        const message = encodeURIComponent(WHATSAPP_MESSAGE);

        const url =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

        window.open(url, "_blank", "noopener,noreferrer");

    });

});


/* SMOOTH SCROLL */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        closeMenu();

        target.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    });

});


/* SERVICE CARDS */

const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.zIndex = "2";

    });

    card.addEventListener("mouseleave", () => {

        card.style.zIndex = "1";

    });

});


/* PAGE VISIBILITY */

document.addEventListener("visibilitychange", () => {

    document.title = document.hidden
        ? "GOMIRI® — Come back soon."
        : "GOMIRI® — Your Idea. Your Identity.";

});


/* INITIALIZATION */

console.log(
    "%cGOMIRI®",
    "font-size:30px;font-weight:bold;color:#4059A5;"
);

console.log(
    "%cYOUR IDEA. YOUR IDENTITY.",
    "font-size:12px;color:#A1A4AD;"
);

console.log(
    "GOMIRI Definitive Edition initialized successfully."
);