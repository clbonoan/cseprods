function setMenu(isOpen) {
    const menu = document.getElementById('mobile-menu');
    const button = document.getElementById('menu-button');
    const nav = document.querySelector('nav');

    // menu visibility and state class
    menu.classList.toggle('hidden', !isOpen);
    menu.classList.toggle('flex', isOpen);
    menu.classList.toggle('open', isOpen);

    // interchange between hamburger and X icon depending on state
    document.getElementById('icon-open').classList.toggle('hidden', isOpen);
    document.getElementById('icon-close').classList.toggle('hidden', !isOpen);

    // nav background is transparent if the menu overlay is showing
    nav.classList.toggle('bg-[#181715]/40', !isOpen);
    nav.classList.toggle('bg-transparent', isOpen);
}

function toggleMenu() {
    const isOpen = document.getElementById('mobile-menu').classList.contains('open');
    setMenu(!isOpen);
}

function closeMenu() {
    setMenu(false);
}