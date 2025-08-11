// Form functionality
const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        document.getElementById("formMessage").textContent = "✅ Your message has been sent!";
    });
}
function showCallButton() {
  const phoneNumber = "+213555123456"; // your number without spaces
  const phoneDiv = document.getElementById("phone-container");

  phoneDiv.innerHTML = `
    <a href="tel:${phoneNumber}" class="call-button" role="button" aria-label="Call me">
      📞 Call Me
    </a>
  `;
}

showCallButton();





// Dark Mode toggle
const darkModeBtn = document.getElementById("darkModeBtn");
if (darkModeBtn) {
    darkModeBtn.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");
        darkModeBtn.textContent = 
            document.body.classList.contains("dark-mode") ? "☀️ Light Mode" : "🌙 Dark Mode";
    });
}
