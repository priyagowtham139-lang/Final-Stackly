const navLinks = document.querySelectorAll(".nav-link");
const homepage = document.getElementById("homepage");
const errorPage = document.getElementById("error-page");
const backHome = document.getElementById("back-home");
const homeLinks = document.querySelectorAll(".home-link");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

// Helper to close mobile menu
function closeMobileMenu() {
    if (navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
    }
}

// Show 404 for all navigation links except Home
navLinks.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        closeMobileMenu();

        homepage.style.display = "none";
        errorPage.style.display = "flex";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});

// Home buttons (Header and Footer)
homeLinks.forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        closeMobileMenu();

        homepage.style.display = "block";
        errorPage.style.display = "none";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});

// Back Home button
backHome.addEventListener("click", function() {
    homepage.style.display = "block";
    errorPage.style.display = "none";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});
