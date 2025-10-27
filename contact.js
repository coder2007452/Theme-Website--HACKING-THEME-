const contactForm = document.getElementById('contactForm');
const popup = document.getElementById('popup');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission

    // Show popup
    popup.style.display = 'block';
});

function closePopup() {
    // Close popup
    popup.style.display = 'none';
}
