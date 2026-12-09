/**
 * VeriHire — Centralized Mock Data (ES6+)
 * Holds realistic dummy datasets for Jobs, XAI Match Breakdowns,
 * Companies, and Platform Users across all pages.
 */

const MOCK_JOBS = [
  {
    id: 1,
    title: "Senior Machine Learning Engineer",
    company: "NexaMind AI",
    companyInitials: "NM",
    companyColor: "#4F46E5",
    companyVerified: true,
    location: "Cairo, Egypt",
    workMode: "Hybrid",
    experienceLevel: "Senior",
    jobType: "Full-time",
    salaryRange: "$4,200 - $5,600 / mo",
    postedDate: "2 days ago",
    applicantsCount: 47,
    status: "Published",
    matchScore: 94,
    skills: ["Python", "PyTorch", "NLP", "SQL", "Docker", "MLOps"],
    description:
      "Design and productionize semantic ranking and explainable matching pipelines that connect technical talent with engineering roles across MENA and Europe.",
    responsibilities: [
      "Architect transformer-based embedding models for bilingual CV-to-JD semantic retrieval.",
      "Build feature attribution layers to surface human-readable match explanations.",
      "Collaborate with backend engineers to deploy low-latency inference services."
    ],
    requirements: [
      "4+ years of production machine learning or NLP engineering experience.",
      "Strong fluency in Python, PyTorch, and vector similarity search.",
      "Familiarity with containerized model serving using Docker."
    ],
    xaiBreakdown: {
      overallScore: 94,
      statusLabel: "Exceptional Semantic Fit",
      semanticExperience: 96,
      technicalSkills: 92,
      roleSeniorityFit: 94,
      matchedSkills: ["Python", "PyTorch", "NLP", "SQL"],
      missingSkills: ["Docker", "MLOps"],
      explanation:
        "Your portfolio projects in transformer-based text similarity and verified Python & SQL credentials closely match NexaMind's semantic retrieval stack. Completing a containerization verification quiz can raise your readiness score further."
    }
  },
  {
    id: 2,
    title: "Frontend Software Engineer",
    company: "PayFlow Fintech",
    companyInitials: "PF",
    companyColor: "#0EA5E9",
    companyVerified: true,
    location: "Remote (EMEA)",
    workMode: "Remote",
    experienceLevel: "Mid",
    jobType: "Full-time",
    salaryRange: "$3,000 - $4,100 / mo",
    postedDate: "1 day ago",
    applicantsCount: 63,
    status: "Published",
    matchScore: 91,
    skills: ["JavaScript", "HTML5", "CSS3", "Bootstrap 5", "REST APIs", "Accessibility"],
    description:
      "Build responsive merchant settlement dashboards, onboarding workflows, and accessible financial analytics interfaces for high-growth fintech teams.",
    responsibilities: [
      "Develop modular, responsive UI components with clean semantic HTML5 and modern ES6+ JavaScript.",
      "Optimize frontend rendering performance across desktop and mobile viewports.",
      "Partner with product designers to maintain WCAG AA accessibility standards."
    ],
    requirements: [
      "2+ years building production web applications or SaaS dashboards.",
      "Deep understanding of DOM APIs, CSS layout systems, and RESTful integration.",
      "Experience shipping accessible, cross-browser user interfaces."
    ],
    xaiBreakdown: {
      overallScore: 91,
      statusLabel: "Strong Semantic Fit",
      semanticExperience: 90,
      technicalSkills: 93,
      roleSeniorityFit: 89,
      matchedSkills: ["JavaScript", "HTML5", "CSS3", "Bootstrap 5", "REST APIs"],
      missingSkills: ["Accessibility"],
      explanation:
        "Your frontend SaaS dashboard experience aligns directly with PayFlow's merchant portal requirements. Verifying WCAG accessibility testing is the only minor gap detected."
    }
  },
  {
    id: 3,
    title: "Data Analyst — People & Talent Insights",
    company: "CloudScale Labs",
    companyInitials: "CS",
    companyColor: "#059669",
    companyVerified: true,
    location: "Dubai, UAE",
    workMode: "Hybrid",
    experienceLevel: "Mid",
    jobType: "Full-time",
    salaryRange: "$3,400 - $4,300 / mo",
    postedDate: "3 days ago",
    applicantsCount: 38,
    status: "Published",
    matchScore: 88,
    skills: ["Python", "SQL", "Data Analysis", "Power BI", "Statistics", "Docker"],
    description:
      "Turn hiring funnel metrics, skill assessment outcomes, and workforce retention telemetry into actionable executive dashboards and fairness audits.",
    responsibilities: [
      "Query multi-million row recruitment datasets using optimized SQL pipelines.",
      "Conduct statistical bias and calibration audits on automated candidate scoring.",
      "Present weekly talent pipeline insights to engineering and HR leadership."
    ],
    requirements: [
      "2+ years in data analytics, business intelligence, or people analytics.",
      "Strong command of SQL, Python data libraries, and BI dashboard design.",
      "Clear written communication for explaining quantitative findings."
    ],
    xaiBreakdown: {
      overallScore: 88,
      statusLabel: "Strong Semantic Fit",
      semanticExperience: 90,
      technicalSkills: 85,
      roleSeniorityFit: 88,
      matchedSkills: ["Python", "SQL", "Data Analysis", "Statistics"],
      missingSkills: ["Power BI", "Docker"],
      explanation:
        "Strong alignment across analytical SQL querying and Python data workflows. Your experience interpreting quantitative metrics matches CloudScale's fairness auditing mandate."
    }
  },
  {
    id: 4,
    title: "Product Designer (Design Systems)",
    company: "Verve Studio",
    companyInitials: "VS",
    companyColor: "#7C3AED",
    companyVerified: true,
    location: "Remote",
    workMode: "Remote",
    experienceLevel: "Mid",
    jobType: "Full-time",
    salaryRange: "$2,800 - $3,800 / mo",
    postedDate: "4 days ago",
    applicantsCount: 52,
    status: "Published",
    matchScore: 84,
    skills: ["Figma", "Design Systems", "UX Research", "Prototyping", "HTML/CSS"],
    description:
      "Shape cohesive design tokens, component guidelines, and candidate evaluation flows for enterprise HR and recruitment SaaS products.",
    responsibilities: [
      "Maintain a scalable multi-brand Figma component library and documentation.",
      "Run moderated usability testing sessions with recruiters and job applicants.",
      "Collaborate closely with frontend developers during design handoff."
    ],
    requirements: [
      "3+ years designing B2B SaaS workflows or design systems.",
      "Strong portfolio demonstrating information architecture and interaction craft.",
      "Working knowledge of responsive CSS grid and layout constraints."
    ],
    xaiBreakdown: {
      overallScore: 84,
      statusLabel: "Strong Semantic Fit",
      semanticExperience: 86,
      technicalSkills: 82,
      roleSeniorityFit: 85,
      matchedSkills: ["Figma", "UX Research", "Prototyping", "HTML/CSS"],
      missingSkills: ["Design Systems"],
      explanation:
        "Your end-to-end UX prototyping and CSS fluency align well with Verve Studio's handoff workflow. Formal design-token governance is highlighted as an area to verify."
    }
  },
  {
    id: 5,
    title: "Backend Node.js & API Engineer",
    company: "LogiTrack Express",
    companyInitials: "LT",
    companyColor: "#EA580C",
    companyVerified: true,
    location: "Alexandria, Egypt",
    workMode: "On-site",
    experienceLevel: "Senior",
    jobType: "Full-time",
    salaryRange: "$3,500 - $4,700 / mo",
    postedDate: "5 days ago",
    applicantsCount: 29,
    status: "Published",
    matchScore: 79,
    skills: ["Node.js", "PostgreSQL", "REST APIs", "Redis", "Docker", "System Design"],
    description:
      "Architect high-throughput shipment tracking APIs, webhook event buses, and real-time fleet telemetry services across regional fulfillment hubs.",
    responsibilities: [
      "Design resilient microservices and relational database schemas in PostgreSQL.",
      "Implement rate-limiting, caching strategies, and secure authentication middleware.",
      "Mentor junior backend engineers through structured code reviews."
    ],
    requirements: [
      "4+ years with Node.js/TypeScript backend services in production.",
      "Hands-on experience with SQL query optimization and caching layers.",
      "Solid understanding of distributed system reliability patterns."
    ],
    xaiBreakdown: {
      overallScore: 79,
      statusLabel: "Good Semantic Fit",
      semanticExperience: 81,
      technicalSkills: 76,
      roleSeniorityFit: 80,
      matchedSkills: ["Node.js", "PostgreSQL", "REST APIs"],
      missingSkills: ["Redis", "Docker", "System Design"],
      explanation:
        "Solid core overlap in Node.js API design and relational databases. Adding verified experience in Redis caching and distributed system design will push your score above 90%."
    }
  },
  {
    id: 6,
    title: "Junior Cybersecurity Analyst",
    company: "ShieldCore Security",
    companyInitials: "SC",
    companyColor: "#DC2626",
    companyVerified: true,
    location: "Riyadh, KSA",
    workMode: "On-site",
    experienceLevel: "Junior",
    jobType: "Full-time",
    salaryRange: "$2,200 - $2,900 / mo",
    postedDate: "6 days ago",
    applicantsCount: 41,
    status: "Published",
    matchScore: 73,
    skills: ["Network Security", "SIEM", "Linux", "Python", "OWASP Top 10"],
    description:
      "Monitor enterprise security telemetry, triage vulnerability alerts, and assist in quarterly penetration testing readiness across cloud workloads.",
    responsibilities: [
      "Analyze SIEM logs to detect anomalous login patterns and potential threats.",
      "Document security incidents and coordinate remediation with DevOps teams.",
      "Perform routine web application vulnerability scans."
    ],
    requirements: [
      "0-2 years of SOC or IT security internship experience.",
      "Foundational knowledge of TCP/IP networking, Linux CLI, and OWASP risks.",
      "Basic scripting skills in Python or Bash."
    ],
    xaiBreakdown: {
      overallScore: 73,
      statusLabel: "Good Semantic Fit",
      semanticExperience: 75,
      technicalSkills: 70,
      roleSeniorityFit: 78,
      matchedSkills: ["Linux", "Python", "OWASP Top 10"],
      missingSkills: ["Network Security", "SIEM"],
      explanation:
        "Your Linux scripting background and web security fundamentals fit the junior tier well, while hands-on SIEM tooling remains unverified on your profile."
    }
  },
  {
    id: 7,
    title: "Technical Product Manager",
    company: "Talentsphere Global",
    companyInitials: "TG",
    companyColor: "#2563EB",
    companyVerified: false,
    location: "Remote (Global)",
    workMode: "Remote",
    experienceLevel: "Senior",
    jobType: "Full-time",
    salaryRange: "$4,500 - $6,000 / mo",
    postedDate: "1 week ago",
    applicantsCount: 58,
    status: "Published",
    matchScore: 86,
    skills: ["Product Strategy", "Agile", "SQL", "AI/ML Workflows", "Stakeholder Alignment"],
    description:
      "Own the roadmap for candidate skill assessments and AI transparency features used by over 400 enterprise recruiting teams.",
    responsibilities: [
      "Define quarterly product specs balancing candidate trust and recruiter velocity.",
      "Partner with data scientists to ship explainable scoring improvements.",
      "Track feature adoption metrics via SQL cohorts and customer interviews."
    ],
    requirements: [
      "3+ years in technical product management for B2B SaaS platforms.",
      "Comfortable reading API specs and querying product analytics.",
      "Demonstrated record of shipping data-driven user experiences."
    ],
    xaiBreakdown: {
      overallScore: 86,
      statusLabel: "Strong Semantic Fit",
      semanticExperience: 88,
      technicalSkills: 84,
      roleSeniorityFit: 86,
      matchedSkills: ["Product Strategy", "Agile", "SQL", "AI/ML Workflows"],
      missingSkills: ["Stakeholder Alignment"],
      explanation:
        "Strong intersection between your technical SQL literacy and AI workflow familiarity. Prior B2B HR-tech product context places you in the top candidate tier."
    }
  },
  {
    id: 8,
    title: "DevOps & Cloud Infrastructure Intern",
    company: "Aether Cloud",
    companyInitials: "AC",
    companyColor: "#0891B2",
    companyVerified: true,
    location: "Cairo, Egypt",
    workMode: "Hybrid",
    experienceLevel: "Junior",
    jobType: "Internship",
    salaryRange: "$600 - $900 / mo",
    postedDate: "1 week ago",
    applicantsCount: 74,
    status: "Published",
    matchScore: 68,
    skills: ["Linux", "Git", "Docker", "CI/CD", "AWS Basics"],
    description:
      "Join our platform reliability team for a 6-month paid internship automating CI/CD pipelines, container builds, and staging deployments.",
    responsibilities: [
      "Assist engineers in maintaining GitHub Actions build and test workflows.",
      "Write Dockerfile optimizations for microservice staging environments.",
      "Shadow senior SREs during incident postmortems and observability setup."
    ],
    requirements: [
      "Final-year CS/Engineering student or recent graduate.",
      "Comfortable using Git branching and basic Linux shell commands.",
      "Eagerness to learn cloud infrastructure and container orchestration."
    ],
    xaiBreakdown: {
      overallScore: 68,
      statusLabel: "Moderate Semantic Fit",
      semanticExperience: 70,
      technicalSkills: 64,
      roleSeniorityFit: 74,
      matchedSkills: ["Linux", "Git"],
      missingSkills: ["Docker", "CI/CD", "AWS Basics"],
      explanation:
        "Your academic software engineering foundation fits the internship level. Completing the Docker & CI/CD skill check will significantly strengthen your application."
    }
  },
  {
    id: 9,
    title: "Digital Growth & Performance Strategist",
    company: "BloomCommerce",
    companyInitials: "BC",
    companyColor: "#DB2777",
    companyVerified: true,
    location: "Remote",
    workMode: "Remote",
    experienceLevel: "Mid",
    jobType: "Part-time",
    salaryRange: "$1,600 - $2,200 / mo",
    postedDate: "2 weeks ago",
    applicantsCount: 33,
    status: "Published",
    matchScore: 61,
    skills: ["SEO", "Google Analytics", "Paid Acquisition", "Copywriting", "A/B Testing"],
    description:
      "Lead part-time acquisition experiments, landing page conversion optimization, and organic search growth for D2C commerce brands.",
    responsibilities: [
      "Design weekly A/B landing page tests to improve signup conversion rates.",
      "Audit technical SEO health and keyword opportunity gaps.",
      "Report campaign CAC and ROAS trends to leadership."
    ],
    requirements: [
      "2+ years managing performance marketing or SEO growth programs.",
      "Fluency in Google Analytics 4 and conversion funnel analysis.",
      "Strong analytical writing and experiment documentation skills."
    ],
    xaiBreakdown: {
      overallScore: 61,
      statusLabel: "Partial Semantic Fit",
      semanticExperience: 58,
      technicalSkills: 60,
      roleSeniorityFit: 66,
      matchedSkills: ["A/B Testing", "Google Analytics"],
      missingSkills: ["SEO", "Paid Acquisition", "Copywriting"],
      explanation:
        "Your quantitative experimentation skills transfer well, though core growth marketing channels like Paid Acquisition and SEO are outside your primary technical profile."
    }
  },
  {
    id: 10,
    title: "Financial Operations & FP&A Specialist",
    company: "Meridian Capital Tech",
    companyInitials: "MC",
    companyColor: "#1E293B",
    companyVerified: true,
    location: "Dubai, UAE",
    workMode: "On-site",
    experienceLevel: "Mid",
    jobType: "Full-time",
    salaryRange: "$3,600 - $4,500 / mo",
    postedDate: "2 weeks ago",
    applicantsCount: 22,
    status: "Flagged",
    matchScore: 76,
    skills: ["Financial Modeling", "Excel", "SQL", "Variance Analysis", "ERP Systems"],
    description:
      "Support SaaS revenue forecasting, unit economics modeling, and monthly close variance reporting for a Series B technology portfolio.",
    responsibilities: [
      "Build dynamic ARR, churn, and cohort retention models for quarterly board decks.",
      "Automate ERP data extraction into structured SQL reporting tables.",
      "Partner with department heads to track operational budget adherence."
    ],
    requirements: [
      "3+ years in FP&A, corporate finance, or SaaS financial operations.",
      "Advanced Excel modeling plus working knowledge of SQL.",
      "High attention to numeric accuracy and audit trails."
    ],
    xaiBreakdown: {
      overallScore: 76,
      statusLabel: "Good Semantic Fit",
      semanticExperience: 74,
      technicalSkills: 78,
      roleSeniorityFit: 76,
      matchedSkills: ["SQL", "Variance Analysis"],
      missingSkills: ["Financial Modeling", "Excel", "ERP Systems"],
      explanation:
        "Your analytical SQL and variance reporting capabilities align well, while SaaS-specific ERP and financial modeling credentials are not yet verified."
    }
  }
];

const MOCK_COMPANIES = [
  { id: 1, name: "NexaMind AI", industry: "Artificial Intelligence", status: "Verified", activeJobs: 4, location: "Cairo, Egypt" },
  { id: 2, name: "PayFlow Fintech", industry: "Financial Technology", status: "Verified", activeJobs: 3, location: "Remote (EMEA)" },
  { id: 3, name: "CloudScale Labs", industry: "Cloud & Analytics", status: "Verified", activeJobs: 2, location: "Dubai, UAE" },
  { id: 4, name: "Talentsphere Global", industry: "HR Software", status: "Pending", activeJobs: 1, location: "Remote (Global)" },
  { id: 5, name: "LogiTrack Express", industry: "Logistics Tech", status: "Verified", activeJobs: 2, location: "Alexandria, Egypt" },
  { id: 6, name: "ApexCrypto Ventures", industry: "Digital Assets", status: "Rejected", activeJobs: 0, location: "Unknown" },
  { id: 7, name: "MedBridge Health", industry: "HealthTech", status: "Pending", activeJobs: 2, location: "Amman, Jordan" }
];

const MOCK_USERS = [
  { id: 101, name: "Omar Hassan", email: "omar.hassan@example.com", role: "Job Seeker", verifiedSkills: 6, status: "Active" },
  { id: 102, name: "Salma Abdelrahman", email: "salma.abdel@nexamind.ai", role: "Recruiter", verifiedSkills: 4, status: "Active" },
  { id: 103, name: "Youssef Mansour", email: "y.mansour@example.com", role: "Job Seeker", verifiedSkills: 5, status: "Active" },
  { id: 104, name: "Nour El-Din", email: "nour.eldin@payflow.io", role: "Recruiter", verifiedSkills: 3, status: "Active" },
  { id: 105, name: "Karim Tarek", email: "karim.t@example.com", role: "Job Seeker", verifiedSkills: 1, status: "Suspended" },
  { id: 106, name: "Mariam Fathy", email: "mariam.f@cloudscale.io", role: "Recruiter", verifiedSkills: 5, status: "Active" },
  { id: 107, name: "Ziad El-Masry", email: "ziad.masry@example.com", role: "Job Seeker", verifiedSkills: 3, status: "Active" }
];
