// ===============================
// NAVBAR MOBILE TOGGLE
// ===============================
const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');

// Toggle menu
menuIcon.addEventListener('click', (e) => {
    e.stopPropagation(); // ⬅️ penting
    navLinks.classList.toggle('active');
});

// Close menu when click outside
document.addEventListener('click', (e) => {
    if (
        !menuIcon.contains(e.target) &&
        !navLinks.contains(e.target)
    ) {
        navLinks.classList.remove('active');
    }
});