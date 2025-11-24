//Toggle navigation menu
const navbarLinks = document.querySelector('.nav-links');

document.querySelector('#menu-icon').addEventListener('click', () => {
    navbarLinks.classList.toggle('active');
});

//Close navigation menu
const menuicon = document.querySelector('#menu-icon');
document.addEventListener('click', function(event) {
    if (!menuicon.contains(event.target) && !navbarLinks.contains(event.target)) {
        navbarLinks.classList.remove('active');
    }
});
