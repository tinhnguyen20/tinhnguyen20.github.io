import { sections } from "./sections/index.js";
import { site } from "./site.js";
import { icons } from "./icons.js";

const tocEl = document.getElementById("toc");
const contentEl = document.getElementById("content");
const actionsEl = document.getElementById("intro-actions");
const socialsEl = document.getElementById("socials");

// ---- Contact links, shared by the intro column and the closing section ----

function contactActions() {
    const actions = [];
    if (site.email) {
        actions.push(
            `<a class="btn btn-primary" href="mailto:${site.email}">${icons.mail()}Email me</a>`
        );
    }
    if (site.resumeUrl) {
        actions.push(
            `<a class="btn ${site.email ? "btn-quiet" : "btn-primary"}" href="${site.resumeUrl}" download="Truong-Tinh-Nguyen-Resume-2026.pdf">${icons.download()}Resume</a>`
        );
    }
    return actions.join("");
}

function socialLinks() {
    const links = [
        `<li><a href="${site.github}" target="_blank" rel="noopener">${icons.github()}github.com/tinhnguyen20</a></li>`,
    ];
    if (site.email) {
        links.push(`<li><a href="mailto:${site.email}">${icons.mail()}${site.email}</a></li>`);
    }
    return links.join("");
}

// ---- Page ----

const navItems = [...sections, { id: "contact", label: "Contact" }];

tocEl.innerHTML = navItems
    .map(
        (item) => `
        <li>
            <a href="#${item.id}" data-target="${item.id}">
                <span class="toc-line" aria-hidden="true"></span>${item.label}
            </a>
        </li>`
    )
    .join("");

contentEl.innerHTML = `
    ${sections
        .map(
            (section) => `
        <section class="section" id="${section.id}" aria-labelledby="${section.id}-title">
            <h2 class="section-title" id="${section.id}-title">${section.title ?? section.label}</h2>
            ${section.render()}
        </section>`
        )
        .join("")}

    <section class="section contact" id="contact" aria-labelledby="contact-title">
        <h2 class="contact-title" id="contact-title">I'm looking for my next team.</h2>
        <p>
            Applied LLM, agent infrastructure, or platform engineering. Bay Area or remote.
            If that's what you're hiring for, I'd like to hear about it.
        </p>
        <div class="actions${site.email ? "" : " actions--mobile-only"}">${contactActions()}</div>

        <footer class="site-footer">
            <p>${site.location} · ${site.education}</p>
            <p>&copy; ${new Date().getFullYear()} ${site.name}</p>
        </footer>
    </section>
`;

actionsEl.innerHTML = contactActions();
socialsEl.innerHTML = socialLinks();

// ---- Viewer for example pages and app screenshots ----

function setUpViewer() {
    const viewer = document.createElement("dialog");
    if (typeof viewer.showModal !== "function") return;
    viewer.className = "viewer";
    viewer.setAttribute("aria-labelledby", "viewer-title");
    viewer.innerHTML = `
        <div class="viewer-bar">
            <h2 class="viewer-title" id="viewer-title"></h2>
            <div class="viewer-links">
                <a class="btn btn-primary" data-link="html" target="_blank" rel="noopener"></a>
                <a class="btn btn-quiet" data-link="pdf" target="_blank" rel="noopener">PDF</a>
                <button class="btn btn-quiet" type="button" data-close>Close</button>
            </div>
        </div>
        <div class="viewer-sheet" tabindex="0"><img alt=""></div>
    `;
    document.body.append(viewer);

    const image = viewer.querySelector("img");
    const html = viewer.querySelector('[data-link="html"]');

    contentEl.addEventListener("click", (event) => {
        const page = event.target.closest("a.page, a.shot");
        // Leave modified clicks alone so "open in new tab" still works.
        if (!page || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const { caption, alt, pdf, html: htmlUrl, htmlLabel } = page.dataset;
        viewer.querySelector(".viewer-title").textContent = caption;
        // Example pages are Letter renders; screenshots carry their own size.
        const { width = 857, height = 1110 } = page.dataset;
        image.width = width;
        image.height = height;
        // Retina screenshots display at half their pixels.
        image.style.maxWidth = `${page.matches(".shot") ? Math.round(width / (Number(height) > Number(width) ? 1.7 : 1)) : width}px`;
        image.src = page.getAttribute("href");
        image.alt = alt;
        const pdfLink = viewer.querySelector('[data-link="pdf"]');
        pdfLink.hidden = !pdf;
        if (pdf) pdfLink.href = pdf;
        html.hidden = !htmlUrl;
        if (htmlUrl) html.href = htmlUrl;
        html.textContent = htmlLabel;
        viewer.showModal();
        viewer.querySelector(".viewer-sheet").scrollTop = 0;
    });

    viewer.addEventListener("click", (event) => {
        // A click on the dialog element itself is a click on the backdrop.
        if (event.target === viewer || event.target.closest("[data-close]")) viewer.close();
    });
}

setUpViewer();

// ---- Scroll-spy: highlight the nav item for the section in view ----

const navLinks = new Map(
    [...tocEl.querySelectorAll("a")].map((a) => [a.dataset.target, a])
);

function setActive(id) {
    navLinks.forEach((link, target) => {
        if (target === id) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
    });
}

const sectionEls = navItems.map((item) => document.getElementById(item.id));

function updateActive() {
    const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) {
        setActive(sectionEls[sectionEls.length - 1].id);
        return;
    }
    // The active section is the last one whose top has passed 35% of the viewport.
    const line = window.innerHeight * 0.35;
    let active = sectionEls[0].id;
    for (const el of sectionEls) {
        if (el.getBoundingClientRect().top <= line) active = el.id;
    }
    setActive(active);
}

let ticking = false;
window.addEventListener(
    "scroll",
    () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            updateActive();
            ticking = false;
        });
    },
    { passive: true }
);
window.addEventListener("resize", updateActive);

// Honor deep links (#experience etc.) now that the sections exist.
if (window.location.hash) {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
}
updateActive();
