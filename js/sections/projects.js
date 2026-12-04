import { icons } from "../icons.js";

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
            },
        ],
    },
    {
        label: "At Cisco",
        intro: "In an incubation team, I went from networking platforms to the infrastructure and tools for running LLMs.",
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
