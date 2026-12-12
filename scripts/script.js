/* Brenda Ferrufino Perez
   script.js
   December 11, 2026 */

// Hamburger menu function
function hamburger() {
    const menu = document.getElementById("nav-links");
    const button = document.querySelector(".menu-icon");

    const isOpen = menu.classList.toggle("open");

    button.setAttribute("aria-expanded", isOpen);

}