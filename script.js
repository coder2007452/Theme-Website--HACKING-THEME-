// script.js

// Define page titles and contents
const pages = {
    '/': { title: 'Home', content: 'This is the home page.' },
    '/about': { title: 'About', content: 'This is the about page.' },
    '/services': { title: 'Services', content: 'This is the services page.' },
    '/contact': { title: 'Contact', content: 'This is the contact page.' }
};

// Function to update page title and content
function updatePage(url) {
    const pageTitle = document.getElementById('page-title');
    const pageContent = document.getElementById('page-content');

    // Get page data based on URL
    const pageData = pages[url] || { title: 'Page Not Found', content: 'Sorry, the page you requested was not found.' };

    // Update page title and content
    pageTitle.textContent = pageData.title;
    pageContent.textContent = pageData.content;
}

// Function to handle navigation
function handleNavigation() {
    const navLinks = document.querySelectorAll('nav ul li a');

    // Attach click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault(); // Prevent default link behavior
            const url = this.getAttribute('href'); // Get link href attribute
            updatePage(url); // Update page based on clicked link
            history.pushState({}, '', url); // Update browser history
        });
    });

    // Handle back/forward navigation
    window.addEventListener('popstate', function(event) {
        const url = location.pathname; // Get current URL
        updatePage(url); // Update page based on URL
    });
}

// Initialize page
updatePage(window.location.pathname); // Update page based on initial URL
handleNavigation(); // Initialize navigation



// Function to start loader and countdown
function startLoaderAndCountdown() {
    var loaderOverlay = document.getElementById('loader-overlay');
    var toggleButton = document.getElementById('toggleLoader');

    if (!loaderOverlay.classList.contains('show')) {
        // Show loader overlay
        loaderOverlay.classList.add('show');

        // Countdown timer
        let countdown = 10;
        const countdownElement = document.getElementById('countdown');
        countdownElement.textContent = countdown;
        const countdownInterval = setInterval(() => {
            countdown--;
            countdownElement.textContent = countdown;
            if (countdown <= 0) {
                clearInterval(countdownInterval);
                window.location.href = "home.html";
            }
        }, 1000); // Update every second

        // Hide button
        toggleButton.style.display = 'none';
    }
}


