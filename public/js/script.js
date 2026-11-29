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
    nav.classList.toggle('bg-[#0a0a0a]/40', !isOpen);
    nav.classList.toggle('bg-transparent', isOpen);
}

function toggleMenu() {
    const isOpen = document.getElementById('mobile-menu').classList.contains('open');
    setMenu(!isOpen);
}

function closeMenu() {
    setMenu(false);
}

// load section's html fragment into its placeholder in index.html
// fetches [section].html into #[section]-content
async function loadSection(name) {
    const target = document.getElementById(`${name}-content`);

    try {
        const response = await fetch(`partials/${name}.html`);

        if (!response.ok) {
            throw new Error(`${name}.html returned ${response.status}`);
        }

        target.innerHTML = await response.text();
    } catch (error) {
        console.error(error);
        target.innerHTML = `<p class="desc">Section couldn't be loaded.</p>`;
    }
}

// load all sections then go to the #hash if the URL has one
async function loadAllSections() {
    const sections = ['events', 'about', 'sponsorships', 'contact'];

    await Promise.all(sections.map(loadSection));

    if (location.hash) {
        document.querySelector(location.hash)?.scrollIntoView();
    }
}

loadAllSections();