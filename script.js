
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.getElementById("navLinks");

// Open and close mobile navigation
menuIcon.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuIcon.textContent = "✕";
    } else {
        menuIcon.textContent = "☰";
    }
});

// Close menu after clicking a navigation link
const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuIcon.textContent = "☰";
    });
});
