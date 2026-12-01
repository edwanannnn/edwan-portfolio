export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
}

export interface CertificationItem {
  name: string;
  shortName: string;
  issuer: string;
  issued: string;
  description: string;
  verifyUrl: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TechGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  name: "Edwan Zainur Amin",
  role: "DevOps & Cloud Engineer",
  tagline: "DevOps engineer building reliable infrastructure for production systems.",
  location: "Indonesia (Remote · UTC+7)",
  email: "edwanzainur1@gmail.com",
  github: "https://github.com/edwanannnn",
  githubHandle: "github.com/edwanannnn",
  linkedin: "https://linkedin.com/in/edwan-z-834b97397",
  linkedinHandle: "linkedin.com/in/edwan-z-834b97397",
  resumePath: "/Edwan_Zainur_Amin_DevOps_Resume.pdf",
  summary:
    "DevOps & Cloud Engineer with hands-on production experience automating CI/CD pipelines, hardening Linux/AWS infrastructure, and managing 30+ server fleets across AWS and Hetzner. Proven track record reducing build times by 65%, eliminating deployment downtime, and cutting waste through fleet-wide cost audits and Prometheus/Grafana observability.",
  education: {
    institution: "Universitas Bahaudin Mudhary",
    degree: "B.Sc. in Informatics Engineering",
    meta: "GPA 4.00 / 4.00 · Expected 2028",
  },
} as const;

export const STATS: StatItem[] = [
  { value: "2+ yrs", label: "Hands-on cloud & Linux ops" },
  { value: "30+", label: "Production & bare-metal servers audited" },
  { value: "99.9%", label: "Target uptime & telemetry coverage" },
  { value: "5", label: "Verified security & AI certifications" },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    company: "Shoppias",
    role: "DevOps Engineer",
    period: "Jun 2026 – Present",
    location: "Full-time · Remote",
    bullets: [
      "Eliminated deployment downtime across 6+ production microservices by redesigning GitHub Actions CI/CD pipelines with automated health checks and rolling deploys, cutting release time from ~15 mins to ~5 mins.",
      "Standardized staging and production parity across 10+ Ubuntu hosts using Docker and Docker Compose, reducing environment-related deployment failures by ~40%.",
      "Reduced mean time to detect (MTTD) infrastructure incidents to under 5 minutes by implementing real-time Prometheus and Grafana observability with automated Slack/Telegram alerting.",
      "Cut monthly infrastructure spend by ~20% by auditing 30+ bare-metal and cloud servers (Hetzner, AWS), rightsizing over-provisioned instances, and decommissioning idle resources.",
    ],
  },
  {
    company: "PT Busanid Techno Asia",
    role: "DevOps Engineer",
    period: "Aug 2026 – Present",
    location: "Part-time · Remote",
    bullets: [
      "Maintained 99.9% service availability across 3 production cloud/VPS environments through proactive capacity planning, Linux performance tuning, and automated recovery scripts.",
      "Decreased manual incident triage time by ~40% by deploying automated Linux health checks and centralized alerting for CPU, memory, disk, and service uptime anomalies.",
      "Accelerated release cadence by ~35% in collaboration with backend developers by containerizing legacy services with Docker and streamlining deployment workflows.",
    ],
  },
  {
    company: "Mercor",
    role: "DevOps & Infrastructure AI Trainer",
    period: "Oct 2026 – Nov 2026",
    location: "Contract (Async) · Remote",
    bullets: [
      "Improved frontier AI model accuracy on real-world production troubleshooting by authoring and evaluating 50+ complex DevOps, cloud infrastructure, and incident debugging tasks.",
      "Built reproducible Linux, Docker, and CI/CD architecture benchmarks to expose reasoning gaps and validate production-grade remediation steps.",
    ],
  },
  {
    company: "Outlier AI",
    role: "AI Model Trainer & Technical Evaluator (Contract)",
    period: "Apr 2026 – May 2026",
    location: "Remote",
    bullets: [
      "Evaluated and ranked 100+ LLM code-generation and architecture outputs across Python, Bash, and JavaScript, enforcing strict factual accuracy and execution reliability.",
      "Authored bilingual (English/Indonesian) multi-turn engineering test prompts to strengthen model performance on practical software workflows.",
    ],
  },
  {
    company: "Freelance Consulting",
    role: "Full-Stack & Cloud Infrastructure Developer",
    period: "Feb 2025 – Feb 2026",
    location: "Remote",
    bullets: [
      "Delivered production-ready deployments for 5+ international clients by containerizing web applications on Linux VPS instances behind Nginx reverse proxies with automated Let's Encrypt SSL renewal.",
      "Saved clients 5+ hours/week in manual operations by building custom Python/Bash automation scripts and integrating LLM reasoning APIs into existing workflows.",
    ],
  },
];

export const TECH_GROUPS: TechGroup[] = [
  {
    category: "Cloud & Infrastructure",
    items: [
      "AWS (EC2, S3, VPC, IAM)",
      "DigitalOcean",
      "Hetzner",
      "GCP (Familiar)",
      "Azure (Familiar)",
      "Tencent Cloud (Familiar)",
      "Linux (Ubuntu, Debian)",
      "Terraform (IaC)",
      "Ansible",
    ],
  },
  {
    category: "Containers & CI/CD",
    items: ["Docker", "Docker Compose", "Kubernetes", "GitHub Actions", "Trivy", "GHCR", "Git"],
  },
  {
    category: "Observability & Networking",
    items: ["Prometheus", "Grafana", "Node Exporter", "CloudWatch", "Nginx", "Let's Encrypt SSL"],
  },
  {
    category: "Databases & Messaging",
    items: ["PostgreSQL", "MySQL", "Percona Server 8", "MariaDB", "Redis", "SQLite", "Apache Kafka"],
  },
  {
    category: "Security",
    items: ["Network Security", "SSH Hardening", "UFW & Fail2ban", "OWASP LLM Top 10", "Secure Code Review"],
  },
  {
    category: "Programming Languages",
    items: ["Python", "Bash Scripting", "JavaScript", "C / C++"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "AWS Production Infra (Terraform + Ansible)",
    description:
      "Provisions AWS VPC, EC2 (IMDSv2), encrypted S3, and least-privilege IAM via Terraform; automates SSH/UFW/Fail2ban hardening, Nginx Let's Encrypt SSL, and verified PostgreSQL backups via Ansible.",
    tags: ["Terraform", "Ansible", "AWS", "Nginx", "PostgreSQL"],
    githubUrl: "https://github.com/edwanannnn/terraform-ansible-prod-infra",
  },
  {
    title: "Automated CI/CD Pipeline & DevSecOps",
    description:
      "4-stage GitHub Actions pipeline with Flake8 linting, Pytest, Trivy container vulnerability scanning, and zero-downtime SSH rolling deploys (-65% build time via GHCR caching).",
    tags: ["GitHub Actions", "Docker", "Trivy", "Linux"],
    githubUrl: "https://github.com/edwanannnn/automated-cicd-pipeline",
  },
  {
    title: "Production Monitoring & Telemetry Stack",
    description:
      "Automated Prometheus, Grafana, and Node Exporter observability stack sustaining 99.9% verifiable uptime across 8+ months with custom alerting thresholds before outages.",
    tags: ["Prometheus", "Grafana", "Node Exporter", "Docker"],
    githubUrl: "https://github.com/edwanannnn/grafana-monitoring",
  },
  {
    title: "Linux Health & GPU Telemetry Bot",
    description:
      "Asynchronous Python daemon tracking CPU, RAM, disk, and NVIDIA RTX A6000 GPU metrics with instant Slack and Telegram webhook alerts for production nodes.",
    tags: ["Python", "Docker", "Webhooks", "Telemetry"],
    githubUrl: "https://github.com/edwanannnn/health-bot",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Certified Network Security Fundamentals",
    shortName: "CNSF",
    issuer: "Red Team Leaders",
    issued: "Nov 2026",
    description:
      "Covers TCP/IP fundamentals, firewall hardening, traffic analysis, and core network defense practices.",
    verifyUrl: "https://courses.redteamleaders.com/exam-completion/9078b6aade8d614c",
  },
  {
    name: "Certified Security Code Review Beginners",
    shortName: "CSCRB",
    issuer: "Red Team Leaders",
    issued: "Nov 2026",
    description:
      "Focuses on spotting insecure code patterns, injection flaws, and actionable security remediations.",
    verifyUrl: "https://courses.redteamleaders.com/exam-completion/0e6e6d5fcf07350d",
  },
  {
    name: "Certified LLM Security Professional",
    shortName: "CLLMSP",
    issuer: "Red Team Leaders",
    issued: "Nov 2026",
    description:
      "Addresses OWASP LLM Top 10 risks, prompt injection mitigation, and securing production AI pipelines.",
    verifyUrl: "https://courses.redteamleaders.com/exam-completion/91a2aac9aacdd48f",
  },
  {
    name: "Claude Code 101",
    shortName: "CC101",
    issuer: "Anthropic Academy",
    issued: "Sep 2026",
    description:
      "Demonstrates agentic CLI engineering workflows, automated debugging, and repository automation.",
    verifyUrl: "https://academy.claude.com/verify/6dff46d3a36c1f0f6f7b4102d80c0441",
  },
  {
    name: "AI Fluency Certified",
    shortName: "AIFC",
    issuer: "Anthropic Academy",
    issued: "Sep 2026",
    description:
      "Validates practical fluency in applying frontier AI systems reliably across technical workflows.",
    verifyUrl: "https://academy.claude.com/verify/8fb82b79a6bf01f4968be7b7da364faa",
  },
];
