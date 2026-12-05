import { icons } from "../icons.js";

const repo = "https://github.com/tinhnguyen20/skills/blob/main/docs";
const reports = `${repo}/hand-drawn-report/examples`;
const worksheets = `${repo}/homework/examples`;
const local = "examples/skills";

const groups = [
    {
        label: "On my own time",
        projects: [
            {
                name: "Frontier",
                dates: "2026 — Present",
                url: "https://weinvest.live",
                status: "Alpha",
                body: [
                    "Long-term investing visualization tool with a screener, heatmap, and efficient frontier plot for market and peer analysis. 40–60 monthly visitors. Not financial advice.",
                ],
                tags: ["Market Visualizations", "JavaScript"],
            },
            {
                name: "Rootedbranches",
                dates: "2026 — Present",
                url: "https://rootedbranches.app",
                status: "Beta",
                body: [
                    "Collaborative family tree with real-time multi-user editing over WebSockets. Changes are persisted to a write-ahead event log before further processing. Hosts 4 family trees, 2 with more than 100 members.",
                ],
                tags: ["Yjs", "React Flow", "WebSockets"],
                devices: {
                    laptop: {
                        src: "examples/rootedbranches/rooted-branches-family-view.gif",
                        width: 1497,
                        height: 830,
                        caption: "Family tree on a laptop",
                        alt: "Animation of Rootedbranches on a laptop, moving through the Kardashian-Jenner example family tree",
                    },
                    phone: {
                        src: "examples/rootedbranches/tree-phone.png",
                        width: 680,
                        height: 1468,
                        caption: "Family tree on a phone",
                        alt: "Rootedbranches on a phone, showing Kim Kardashian, Kanye West and their four children in the family tree",
                    },
                },
            },
            {
                name: "Hand Drawn Report Skill",
                dates: "2026",
                url: "https://github.com/tinhnguyen20/skills/tree/main/skills/hand-drawn-report",
                // status: "Beta",
                body: [
                    "A Claude skill that explains any topic with a pretty \"hand drawn\" report.",
                ],
                tags: ["Claude Skill", "D3.js"],
                usage: {
                    prompt: "/hand-drawn-report compare LeBron's years on the Cavaliers, Heat and Lakers.",
                },
                examples: [
                    {
                        image: "lebron",
                        caption: "LeBron: three jerseys",
                        alt: "One-page comparison of LeBron's years with three teams",
                        pdf: `${reports}/lebron-three-teams-v2.pdf`,
                        html: `${local}/lebron-three-teams-v2.html`,
                    },
                    {
                        image: "planes",
                        caption: "How do planes fly?",
                        alt: "One-page explainer on how planes fly",
                        pdf: `${reports}/how-planes-fly.pdf`,
                        html: `${local}/how-planes-fly.html`,
                    },
                    {
                        image: "survivor",
                        caption: "Survivor: who gets to win?",
                        alt: "One-page analysis of race and gender in Survivor challenges and votes",
                        pdf: `${reports}/survivor-race-gender.pdf`,
                        html: `${local}/survivor-race-gender.html`,
                    },
                ],
            },
            {
                name: "Homework / Worksheet Generator Skill",
                dates: "2026",
                url: "https://github.com/tinhnguyen20/skills/tree/main/skills/homework",
                // status: "Beta",
                body: [
                    "A Claude skill that creates 2-4 pages of homework for any topic. Use virtually or physically. Grayscale optimized for BW printing.",
                ],
                tags: ["Claude Skill", "D3.js"],
                usage: {
                    prompt: "/homework create fractions on a number line for a 3rd grader, on an iPad",
                    note: `Then <code class="inline-cmd">/homework check</code> grades the finished copy, returning hints for the student and a report for the adult.`,
                },
                examples: [
                    {
                        image: "worksheet",
                        caption: "Grade 5 worksheet",
                        alt: "First page of a grade 5 worksheet on division, decimals and fractions",
                        pdf: `${worksheets}/division-decimals-fractions-g5.pdf`,
                        html: `${local}/division-decimals-fractions-g5.html`,
                        htmlLabel: "Try the worksheet",
                    },
                    {
                        image: "answer-key",
                        caption: "Its answer key",
                        alt: "First page of the answer key for the grade 5 worksheet",
                        pdf: `${worksheets}/division-decimals-fractions-g5-answer-key.pdf`,
                    },
                ],
            },
        ],
    },
    {
        label: "At Cisco",
        intro: "In an incubation team, I went from developing networking management and automation platforms to the infrastructure and tools for running LLMs.",
        projects: [
            {
                name: "Colligo",
                dates: "2020 — 2023",
                status: "Prototype, archived",
                body: [
                    "Developer platform for onboarding network services (VPN, firewall rules, ACLs) and chaining them to automate day 0/1/N configuration. Built the API, extension framework, SDK/CLI onboarding, and Ansible-based network configuration.",
                ],
                tags: ["Django", "Celery", "Event-driven", "Ansible", "Kubernetes"],
            },
            {
                name: "LLM hosting platform",
                dates: "2022 — 2025",
                body: [
                    "Highly available Ollama on Kubernetes on a UCS cluster with 10 A100/H200 GPUs, serving 10–12 concurrent LLMs, mostly Qwen models. Included routing, load balancing, access control, regional time slots, and MLflow registry and tracing.",
                ],
                tags: ["Ollama", "Kubernetes", "MLflow", "Cisco UCS", "Qwen"],
            },
            {
                name: "AgentOS",
                dates: "2022 — 2025",
                body: [
                    "No-code agent platform on self-hosted models; primary developer, including frontend. Extended a CrewAI fork with a React Flow editor, RAG pipelines, temporal knowledge graphs, tracing, retries, and execution guards.",
                ],
                tags: ["CrewAI", "React Flow", "RAG", "Knowledge graphs", "LLM agents"],
            },
        ],
    },
];

const tagList = (tags) =>
    tags.length ? `<ul class="tags" aria-label="Technologies">${tags.map((t) => `<li>${t}</li>`).join("")}</ul>` : "";

// Shown as the shell line that starts Claude Code with the prompt.
const usage = (u) =>
    u
        ? `<pre class="shell-block" tabindex="0" aria-label="Terminal command"><code><span class="shell-ps" aria-hidden="true">$ </span><span class="shell-cmd">claude</span> <span class="shell-arg">"${u.prompt}"</span></code></pre>
           ${u.note ? `<p>${u.note}</p>` : ""}`
        : "";

// Each thumbnail is a plain link to the full image; app.js upgrades it to the viewer.
const examples = (p) =>
    p.examples
        ? `<ul class="pages" aria-label="Example output from ${p.name}">
               ${p.examples
                   .map(
                       (e) => `
                   <li>
                       <a class="page" href="${local}/${e.image}.jpg" data-caption="${e.caption}" data-alt="${e.alt}"
                          data-pdf="${e.pdf}" data-html="${e.html ?? ""}" data-html-label="${e.htmlLabel ?? "Open the live page"}">
                           <img src="${local}/${e.image}-thumb.jpg" alt="${e.alt}" width="440" height="570" loading="lazy" decoding="async">
                           <span>${e.caption}</span>
                       </a>
                   </li>`
                   )
                   .join("")}
           </ul>`
        : "";

// A screenshot inside a drawn device; app.js opens it in the viewer.
const shot = (s, url) =>
    `<a class="shot" href="${s.src}" data-caption="${s.caption}" data-alt="${s.alt}" data-width="${s.width}" data-height="${s.height}"
        data-html="${url}" data-html-label="Open the app" aria-label="Enlarge: ${s.caption}">
         <img src="${s.src}" alt="${s.alt}" width="${s.width}" height="${s.height}" loading="lazy" decoding="async">
     </a>`;

const devices = (p) =>
    p.devices
        ? `<figure class="devices">
               <div class="laptop">
                   <div class="laptop-lid">
                       <div class="laptop-screen">
                           <div class="laptop-bar" aria-hidden="true"><i></i><i></i><i></i><span>${new URL(p.url).host}</span></div>
                           ${shot(p.devices.laptop, p.url)}
                       </div>
                   </div>
                   <div class="laptop-base" aria-hidden="true"></div>
               </div>
               <div class="phone">
                   <div class="phone-screen">
                       <div class="phone-status" aria-hidden="true"><i></i></div>
                       ${shot(p.devices.phone, p.url)}
                   </div>
               </div>
               <figcaption>Example tree of the Kardashian-Jenner family. Select a screen to enlarge it.</figcaption>
           </figure>`
        : "";

const title = (p) =>
    p.url
        ? `<a href="${p.url}" target="_blank" rel="noopener">${p.name}${icons.arrowUpRight("arrow")}<span class="visually-hidden"> (opens in a new tab)</span></a>`
        : p.name;

export default {
    id: "projects",
    label: "Projects",
    render() {
        return groups
            .map(
                (group) => `
                <h3 class="group-label">${group.label}</h3>
                ${group.intro ? `<p class="group-intro">${group.intro}</p>` : ""}
                <ul class="rows">
                    ${group.projects
                        .map(
                            (p) => `
                        <li class="row row--flush">
                            <div class="row-body">
                                <div class="row-head">
                                    <h4 class="row-title">${title(p)}${p.status ? ` <span class="status">· ${p.status}</span>` : ""}</h4>
                                    <p class="row-meta"><time>${p.dates}</time></p>
                                </div>
                                ${p.body.map((para) => `<p>${para}</p>`).join("")}
                                ${devices(p)}
                                ${usage(p.usage)}
                                ${examples(p)}
                                ${tagList(p.tags)}
                            </div>
                        </li>`
                        )
                        .join("")}
                </ul>`
            )
            .join("");
    },
};
