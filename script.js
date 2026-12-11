const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


const reservationForm = document.getElementById("reservation-form");
const reservationMessage = document.getElementById("reservation-message");

reservationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    reservationMessage.textContent =
        "Thank you! Your reservation request has been received.";

    reservationForm.reset();
});