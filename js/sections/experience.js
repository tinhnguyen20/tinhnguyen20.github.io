// TODO(marketability): things worth adding later to strengthen this section —
// - Quantify more of these bullets (e.g., latency/cost reduction %, user counts over time)
// - Link project names to write-ups, demos, or repos where possible
// - Consider a condensed one-line "impact" summary at the top of each role

const jobs = [
    {
        role: "Technical Leader",
        company: "Cisco Systems",
        location: "San Jose, CA",
        dates: "2023 — 2025",
        highlights: [
            "Led architecture of AgentOS, a no-code LLM platform adopted by 87 developers across 4 teams, with 30–40 workflows for RCA, log analysis, provisioning, and docs.",
            "Designed multi-agent orchestration with RAG and temporal knowledge graphs, plus tracing, retries, and execution guards.",
            "Deployed GPU infrastructure (10 A100/H200 GPUs) on a Cisco UCS Kubernetes cluster, serving 10–12 concurrent LLMs.",
            "Co-developed automated incident root-cause analysis using eBPF telemetry.",
            "Mentored engineers; one mentee went on to lead a network digital twin.",
        ],
        tags: ["LLM agents", "RAG", "React Flow", "Knowledge graphs", "eBPF / Tetragon", "Ollama", "Milvus", "Neo4j"],
    },
    {
        role: "Senior Software Engineer",
        company: "Cisco Systems",
        location: "San Jose, CA",
        dates: "2021 — 2023",
        highlights: [
            "Built Colligo, an event-driven plugin platform prototype integrating 4 services and 10+ network functions.",
            "Created a function-chaining framework to compose and deploy networking services on Kubernetes.",
            "Added OAuth2/OIDC authentication and role-based access control with Auth0.",
        ],
        tags: ["Django", "Celery", "Kubernetes", "Auth0", "OAuth2/OIDC"],
    },
    {
        role: "Software Engineer",
        company: "Cisco Systems",
        location: "San Jose, CA",
        dates: "2020 — 2021",
        highlights: [
            "Built Colligo's React network health dashboard and extension marketplace.",
            "Developed REST APIs for networking services and a CLI to scaffold and ship extensions.",
            "Migrated deployments from Docker Swarm to Kubernetes, reducing downtime when loading extensions.",
        ],
        tags: ["React", "REST APIs", "Kubernetes", "Helm", "CI/CD"],
    },
    {
        role: "Test Automation Engineer",
        company: "Accenture",
        location: "San Jose, CA",
        dates: "2019 — 2020",
        highlights: [
            "Automated 85% of regression tests for mobile and speech workflows, cutting manual QA effort by 70%.",
        ],
        tags: ["Google Speech APIs", "Google Translation APIs", "Selenium", "Physical device testing"],
    },
    {
        role: "Software Engineer",
        company: "Unity",
        location: "San Francisco, CA",
        dates: "2018 — 2019",
        highlights: [
            "Built an internal enterprise licensing tool that streamlined deal setup and provisioning via Zuora.",
        ],
        tags: ["Zuora", "Java", "Python"],
    },
];

const tagList = (tags) =>
    tags.length ? `<ul class="tags" aria-label="Technologies">${tags.map((t) => `<li>${t}</li>`).join("")}</ul>` : "";

export default {
    id: "experience",
    label: "Experience",
    render() {
        const rows = jobs
            .map(
                (job) => `
                <li class="row">
                    <p class="row-meta"><time>${job.dates}</time></p>
                    <div class="row-body">
                        <h3 class="row-title">${job.role} <span class="org">· ${job.company}</span></h3>
                        <p class="row-sub">${job.location}</p>
                        <ul>${job.highlights.map((point) => `<li>${point}</li>`).join("")}</ul>
                        ${tagList(job.tags)}
                    </div>
                </li>`
            )
            .join("");

        return `<ol class="rows">${rows}</ol>`;
    },
};
