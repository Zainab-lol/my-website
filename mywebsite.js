// Grab the button element from the HTML
const toggleButton = document.getElementById('themeToggle');

// Listen for a mouse click on the button
toggleButton.addEventListener('click', () => {
    // Check what the current theme attribute is on the body element
    const currentTheme = document.body.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        // If it's dark, strip the dark attribute away to return to light mode
        document.body.removeAttribute('data-theme');
    } else {
        // If it's light, inject the dark theme attribute onto the body tag
        document.body.setAttribute('data-theme', 'dark');
    }
});