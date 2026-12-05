/* -------------------- */
/* navigation on mobile */
/* -------------------- */
const menu = document.querySelector(".nav-menu");
const close = document.querySelector(".nav-close");
const nav = document.querySelector("nav");
const overlay = document.querySelector(".nav-overlay");

function closeNav() {
    nav.classList.remove("open");
    overlay.classList.remove("open");
}

/* when menu button is clicked */
menu.addEventListener("click", () => {
    nav.classList.toggle("open");
    overlay.classList.toggle("open");
});

/* when close button is clicked */
close.addEventListener("click", closeNav);

/* reset when link is clicked */
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", closeNav);
});

/* reset when overlay is clicked */
overlay.addEventListener("click", closeNav);


/* ---------------------------- */
/* Make current nav link active */
/* ---------------------------- */
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("nav a");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const id = entry.target.id;

            navLinks.forEach(link => {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${id}`
                );
            });
        });
    },
    {
        rootMargin: "-20% 0px -60% 0px"
    }
);

sections.forEach(section => observer.observe(section));