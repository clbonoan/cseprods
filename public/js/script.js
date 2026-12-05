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

    initReveal();

    initEventDots();

    if (location.hash) {
        document.querySelector(location.hash)?.scrollIntoView();
        history.replaceState(null, '', location.pathname);   // remove # from url
    }
}

loadAllSections();

// fade event cards in when scroll into view
function initReveal() {
    const items = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);   // only animate once
            } 
        });
    }, { threshold: 0.4 });     // trigger when 40% of the card is visible

    items.forEach((item, index) => {
        // takes each card 200ms longer than the last to fade in
        item.style.transitionDelay = `${(index % 4) * 200}ms`;
        observer.observe(item);
    });
}

// dot indicators for the mobile view event swipe row
function initEventDots() {
    const list = document.getElementById('event-list');
    const dotsContainer = document.getElementById('event-dots');
    if (!list || !dotsContainer) return;

    const cards = list.querySelectorAll('article');

    // one dot per flyer
    const dots = [];

    cards.forEach((card, index) => {
        // make a dot for each flyer in the row
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'event-dot';
        dot.setAttribute('aria-label', `go to event ${index + 1}`);

        dotsContainer.appendChild(dot);
        dots.push(dot);
    });

    // first flyer showing when the page loads
    dots[0]?.classList.add('active');

    // highlight the dot of the flyer in view
    const dotObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const index = Array.from(cards).indexOf(entry.target);

                dots.forEach((dot) => dot.classList.remove('active'));
                dots[index].classList.add('active');
            }
        });
    }, {
        root: list,
        threshold: 0.7      // flyer counts as "current" card when 70% is visible
    });

    cards.forEach((card) => dotObserver.observe(card));
}

// automatically update the year for the footer
document.getElementById('year').textContent = new Date().getFullYear();

// scroll to sections without adding # to the url
document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    console.log('link:', link, 'href:', link?.getAttribute('href'));
    
    if (!link) return;

    const href = link.getAttribute('href');

    event.preventDefault();     // stop browser from jumping and the hash in url
    closeMenu();    // close mobile menu if open

    if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }

    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
});