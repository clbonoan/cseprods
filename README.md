# CSE Productions Website

This is the offical website for **CSE Productions**, a Bakersfield-based event and concert production company bringing live entertainment across California and beyond.

**Live site:** [csepresents.com]
(https://csepresents.com)

## Overview
A single-page website where visitors can learn about CSE Productions, browse upcoming
events, explore sponsorship opportunities and get in touch. Each section is kept in its own HTML partial and loaded into the main page with JavaScript, which keeps the 
codebase organized without needing a front-end framework.

## Tech Stack
- **Node.js + Express**: serves the site and handles SEO redirects and headers
- **Tailwind CSS v4 + custom CSS**: utility-first styling for layout and spacing, with custom CSS classes for typography, buttons, cards, and animations, all compiled to a single `output.css`
- **HTML + vanilla JavaScript**: section partials loaded with `fetch()`, plus custom
interactions
- **Nginx**: reverse proxy with HTTPS
- **DigitalOcean**: hosting on an Ubuntu droplet

## Features
- **Single-page layout** with smooth-scroll navigation and a fixed nav bar
- **Responsive design** built mobile-first, with a full-screen photo hero
- **Mobile menu** with an animated hamburger/close toggle
- **Upcoming events** shown as flyer cards: a swipeable row with doth indicators on
mobile, a 2x2 grid on tablets and a single row on desktop
- **Scroll reveal animations** that respect the user's reduced-motion setting
- **Sponsorship tiers** with baseline pricing and in-kind sponsorship info
- **Contact links** using pre-filled `mailto:` subjects so inquiries are easy to sort

### SEO
- Canonical URL, meta description, Open Graph and Twitter card tags
- JSON-LD structured data for the organization and each upcoming event
- 301 redirects from `/index.html` and old multi-page URLs to the root
- `X-Robots-Tag: noindex` on section partials so only the main page is indexed
- HTTP → HTTPS and `www` → non-`www` redirects handled by Nginx

## Project Structure
```
cseprods/
├── server.js            # Express server, redirects and SEO headers
├── package.json
└── public/
    ├── index.html       # main page shell: nav, hero, section placeholders, footer
    ├── partials/        # section content loaded with fetch()
    │   ├── about.html
    │   ├── events.html
    │   ├── sponsorships.html
    │   └── contact.html
    ├── css/
    │   ├── style.css    # Tailwind import + custom CSS classes and utilities
    │   └── output.css   # compiled Tailwind build
    ├── js/
    │   └── script.js    # partial loading, mobile menu, reveal animations, event dots
    └── images/          # not tracked in Git (see below)
```

### Assets not tracked in Git
Images and downloadable documents (such as event flyers and sponsorship packages) are listed in `.gitignore` and copied to the server separately.

## Credits
Designed and developed by [Christine Bonoan](https://clbonoan.dev).
 
© CSE Productions LLC