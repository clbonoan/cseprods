const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// SEO: send /index.html to clean root url so Google sees one version of homepage
app.get("/index.html", (req, res) => {
    res.redirect(301, "/");
});

// SEO: multi-page urls from before the single-page switch
const oldPages = ["/events.html", "/about.html", "/sponsorships.html", "/contact.html"];
app.get(oldPages, (req, res) => {
    res.redirect(301, "/");
});

// SEO: partials loaded by fetch()
// noindex to keep them out of search results but lets Googlebot fetch them to render homepage
app.use("/partials", (req, res, next) => {
    res.set("X-Robots-Tag", "noindex");
    next();
});

// static frontend files
app.use(express.static(path.join(__dirname, "public")));

// testing route
app.get("/api", (req, res) => {
    res.json({
        message: "CSE Productions API running"
    });
});

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});    