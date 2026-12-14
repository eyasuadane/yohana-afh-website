const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

contactForm.addEventListener("submit", function(e){

    e.preventDefault();

    successMessage.innerHTML =
    "Thank you for contacting Yohana Adult Family Home Care. We will get back to you soon.";

    contactForm.reset();
});
