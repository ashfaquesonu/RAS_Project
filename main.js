// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

// Close mobile menu when a link is clicked
document.querySelectorAll(".nav-links li a").forEach(n => 
    n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    })
);

// Form Submission Handler
const inquiryForm = document.getElementById("inquiry-form");

inquiryForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page reload

    // Get values
    const name = document.getElementById("name").value;
    const business = document.getElementById("business").value;

    // In a real application, you would send this data to a server using fetch() or an API here.
    
    // Show success message
    alert(`Thank you, ${name} from ${business}! Your wholesale inquiry has been received. Our sales team at RAS Groups will contact you shortly.`);
    
    // Clear form
    inquiryForm.reset();
});