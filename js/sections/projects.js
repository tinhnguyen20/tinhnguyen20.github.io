import { icons } from "../icons.js";

const groups = [
    {
        label: "At Cisco",
        intro: "In an incubation team, I went from networking platforms to the infrastructure and tools for running LLMs.",
        projects: [
            {
                name: "Colligo",
                status: "Prototype, archived",
                body: [
                    "Many of Cisco's internal services were tied to different management platforms, which made it extremely hard to package just what a customer wanted, say a Catalyst feature for someone already on Meraki. Colligo was a developer platform where teams onboarded services such as VPN, firewall rules, and ACLs, then chained them to automate day 0, day 1, and day N network configuration.",
                    "I built the platform side: the API, the extension framework, onboarding for SDKs and CLIs like AnyConnect, and network configuration through Ansible. In one demo flow, a function pack connected two sites site-to-site using PacketFabric's APIs and our colo infrastructure, handling segmentation and routing on our spine-leaf network.",
                ],
                tags: ["Django", "Celery", "Event-driven", "Ansible", "Kubernetes"],
            },
            {
                name: "LLM hosting platform",
                body: [
                    "A shared model backend for teams across Cisco: highly available Ollama on Kubernetes, running mostly Qwen models on a 4-node UCS cluster with 4 H200s and 2 A100s. We handled routing, load balancing, access control, and time slots for teams in different regions, with MLflow for model registry and tracing.",
                    "What surprised me was how many requests even small teams sent. It was clear early on that model and infrastructure costs would run high, and we routinely archived models to make room for new releases.",
                ],
                tags: ["Ollama", "Kubernetes", "MLflow", "Cisco UCS", "Qwen"],
            },
            {
                name: "AgentOS",
                body: [
                    "A no-code agent platform on top of those self-hosted models, which I was the main developer on, frontend included. We forked CrewAI and added a React Flow workflow editor because its abstractions ran out of room quickly. With the small context windows of the time, a manager LLM often lost the plot before its crew finished the job.",
                    "We built our own RAG pipelines and temporal knowledge graphs, plus tracing, retries, and execution guards. Teams used it for RCA, log analysis, provisioning, and documentation.",
                ],
                tags: ["CrewAI", "React Flow", "RAG", "Knowledge graphs", "LLM agents"],
            },
        ],
    },
    {
        label: "On my own time",
        projects: [
            {
<<<<<<< HEAD
=======
                name: "rootedbranches.app",
                url: "https://rootedbranches.app",
                status: "Live",
                body: [
                    "A family tree that relatives edit together on one canvas, live over WebSockets. Every change goes into a write-ahead event log before anything else touches it.",
                    "That log paid for itself the day one of my own test loops deleted 21 relatives from our real family tree while I watched. All 21 are back.",
                ],
                tags: ["Yjs", "React Flow", "WebSockets"],
            },
            {
>>>>>>> master
                name: "Frontier",
                status: "In progress",
                body: [
                    "A frontend for my monthly financial analysis workflow. You can screen tickers, look at the efficient frontier, and compare any month with any other.",
                ],
                tags: [],
            },
<<<<<<< HEAD
            {
                name: "rootedbranches.app",
                url: "https://rootedbranches.app",
                status: "Live",
                body: [
                    "A family tree that relatives edit together on one canvas, live over WebSockets. Every change goes into a write-ahead event log before anything else touches it.",
                ],
                tags: ["Yjs", "React Flow", "WebSockets"],
            },
=======
>>>>>>> master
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
<<<<<<< HEAD
                ${group.intro ? `<p class="group-intro">${group.intro}</p>` : ""}
=======
>>>>>>> master
                <ul class="rows">
                    ${group.projects
                        .map(
                            (p) => `
                        <li class="row row--flush">
                            <div class="row-body">
                                <h4 class="row-title">${title(p)}${p.status ? ` <span class="status">· ${p.status}</span>` : ""}</h4>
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
