/**
 * VeriHire — Reusable UI Components (ES6+)
 * Dynamically injects shared Navbar, Auth Modals, Footer, and Job Cards
 * across all static HTML pages to eliminate markup duplication.
 */

/**
 * Renders the sticky Bootstrap 5 Navbar into #navbar-container
 * @param {string} activePage - 'home' | 'jobs' | 'companies' | 'admin'
 */
function renderNavbar(activePage = "home") {
  const container = document.getElementById("navbar-container");
  if (!container) return;

  container.innerHTML = `
    <nav class="navbar navbar-expand-lg vh-navbar sticky-top">
      <div class="container">
        <a class="vh-brand-mark" href="index.html" aria-label="VeriHire Home">
          <span class="vh-brand-icon" aria-hidden="true">
            <i class="bi bi-layers-half"></i>
          </span>
          <span>VeriHire</span>
        </a>

        <button
          class="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#vhMainNav"
          aria-controls="vhMainNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="vhMainNav">
          <ul class="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-1">
            <li class="nav-item">
              <a class="nav-link vh-nav-link ${activePage === "home" ? "active" : ""}" href="index.html">
                Home
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link vh-nav-link ${activePage === "jobs" ? "active" : ""}" href="jobs.html">
                Find Jobs
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link vh-nav-link ${activePage === "companies" ? "active" : ""}" href="index.html#trusted-companies">
                Companies
              </a>
            </li>
            <li class="nav-item">
              <a class="nav-link vh-nav-link ${activePage === "admin" ? "active" : ""}" href="admin.html">
                Admin Dashboard
              </a>
            </li>
          </ul>

          <div class="d-flex align-items-center gap-2 pt-2 pt-lg-0">
            <button
              type="button"
              class="btn btn-outline-primary btn-sm px-3 py-2"
              data-bs-toggle="modal"
              data-bs-target="#vhLoginModal"
            >
              Login
            </button>
            <button
              type="button"
              class="btn btn-primary btn-sm px-3 py-2"
              data-bs-toggle="modal"
              data-bs-target="#vhRegisterModal"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </nav>
  `;

  injectAuthModals();
}

/**
 * Injects clean Login & Register Bootstrap Modals once per page
 */
function injectAuthModals() {
  if (document.getElementById("vhLoginModal")) return;

  const modalWrapper = document.createElement("div");
  modalWrapper.innerHTML = `
    <!-- Login Modal -->
    <div class="modal fade" id="vhLoginModal" tabindex="-1" aria-labelledby="vhLoginModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg rounded-4">
          <div class="modal-header border-bottom px-4 py-3">
            <h5 class="modal-title fw-bold" id="vhLoginModalLabel">Sign in to VeriHire</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <form id="vhLoginForm">
            <div class="modal-body p-4">
              <div id="vhLoginAlert" class="alert alert-success d-none small mb-3" role="alert"></div>
              <div class="mb-3">
                <label for="vhLoginEmail" class="form-label fw-semibold small">Email address</label>
                <input type="email" class="form-control" id="vhLoginEmail" placeholder="name@company.com" required />
              </div>
              <div class="mb-3">
                <label for="vhLoginPassword" class="form-label fw-semibold small">Password</label>
                <input type="password" class="form-control" id="vhLoginPassword" placeholder="Enter your password" required />
              </div>
              <div class="d-flex justify-content-between align-items-center small">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="vhRememberMe" checked />
                  <label class="form-check-label text-secondary" for="vhRememberMe">Keep me signed in</label>
                </div>
                <span class="text-muted">Demo Account Ready</span>
              </div>
            </div>
            <div class="modal-footer border-top px-4 py-3">
              <button type="button" class="btn btn-light border" data-bs-dismiss="modal">Cancel</button>
              <button type="submit" class="btn btn-primary">Sign In</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Register Modal -->
    <div class="modal fade" id="vhRegisterModal" tabindex="-1" aria-labelledby="vhRegisterModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content border-0 shadow-lg rounded-4">
          <div class="modal-header border-bottom px-4 py-3">
            <h5 class="modal-title fw-bold" id="vhRegisterModalLabel">Create your VeriHire account</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <form id="vhRegisterForm">
            <div class="modal-body p-4">
              <div id="vhRegisterAlert" class="alert alert-success d-none small mb-3" role="alert"></div>
              <div class="mb-3">
                <label for="vhRegName" class="form-label fw-semibold small">Full Name</label>
                <input type="text" class="form-control" id="vhRegName" placeholder="e.g. Omar Hassan" required />
              </div>
              <div class="mb-3">
                <label for="vhRegEmail" class="form-label fw-semibold small">Email address</label>
                <input type="email" class="form-control" id="vhRegEmail" placeholder="omar@example.com" required />
              </div>
              <div class="mb-3">
                <label for="vhRegRole" class="form-label fw-semibold small">Account Type</label>
                <select class="form-select" id="vhRegRole">
                  <option value="Job Seeker">Job Seeker (Match & Verify Skills)</option>
                  <option value="Recruiter">Recruiter (Post Jobs & View XAI Scores)</option>
                </select>
              </div>
              <div class="mb-2">
                <label for="vhRegPassword" class="form-label fw-semibold small">Password</label>
                <input type="password" class="form-control" id="vhRegPassword" placeholder="Minimum 8 characters" minlength="6" required />
              </div>
            </div>
            <div class="modal-footer border-top px-4 py-3">
              <button type="button" class="btn btn-light border" data-bs-dismiss="modal">Cancel</button>
              <button type="submit" class="btn btn-primary">Create Account</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modalWrapper);

  const loginForm = document.getElementById("vhLoginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("vhLoginEmail").value.trim();
      const alertBox = document.getElementById("vhLoginAlert");
      alertBox.textContent = `Signed in as ${email}. Your semantic match profile is active.`;
      alertBox.classList.remove("d-none");
    });
  }

  const registerForm = document.getElementById("vhRegisterForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("vhRegName").value.trim();
      const role = document.getElementById("vhRegRole").value;
      const alertBox = document.getElementById("vhRegisterAlert");
      alertBox.textContent = `Welcome, ${name}! Registered as ${role}.`;
      alertBox.classList.remove("d-none");
    });
  }
}

/**
 * Renders the shared Footer into #footer-container
 */
function renderFooter() {
  const container = document.getElementById("footer-container");
  if (!container) return;

  const year = new Date().getFullYear();

  container.innerHTML = `
    <footer class="vh-footer">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4 col-md-6">
            <a class="d-inline-flex align-items-center gap-2 text-white text-decoration-none fw-bold fs-5 mb-3" href="index.html">
              <span class="vh-brand-icon" aria-hidden="true">
                <i class="bi bi-layers-half"></i>
              </span>
              <span>VeriHire</span>
            </a>
            <p class="text-secondary small mb-0" style="max-width: 34ch; color: #94A3B8 !important;">
              AI-powered e-recruitment platform built for transparent semantic job matching, explainable match scoring, and verified skill credentials.
            </p>
          </div>

          <div class="col-lg-2 col-md-6 col-6">
            <h6>Candidates</h6>
            <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><a class="vh-footer-link" href="jobs.html">Browse Jobs</a></li>
              <li><a class="vh-footer-link" href="index.html#how-it-works">How AI Works</a></li>
              <li><a class="vh-footer-link" href="jobs.html?mode=Remote">Remote Roles</a></li>
            </ul>
          </div>

          <div class="col-lg-3 col-md-6 col-6">
            <h6>Platform</h6>
            <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><a class="vh-footer-link" href="index.html#trusted-companies">Partner Companies</a></li>
              <li><a class="vh-footer-link" href="admin.html">Admin Console</a></li>
              <li><a class="vh-footer-link" href="job-details.html?id=1">Sample XAI Report</a></li>
            </ul>
          </div>

          <div class="col-lg-3 col-md-6">
            <h6>Transparency Promise</h6>
            <p class="small mb-0" style="color: #94A3B8;">
              Every candidate match score includes human-readable skill attributions and verification pathways to prevent algorithmic bias.
            </p>
          </div>
        </div>

        <div class="vh-footer-bottom d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <span>&copy; ${year} VeriHire Graduation Project. All rights reserved.</span>
          <span>Semantic Matching &middot; Explainable AI &middot; Verified Skills</span>
        </div>
      </div>
    </footer>
  `;
}

/**
 * Helper to return CSS classes for AI Match Score tier
 * @param {number} score
 * @returns {string}
 */
function getMatchScoreBadgeClass(score) {
  if (score >= 85) return "vh-match-high";
  if (score >= 70) return "vh-match-mid";
  return "vh-match-low";
}

/**
 * Helper to return CSS classes for Work Mode badge
 * @param {string} mode
 * @returns {string}
 */
function getWorkModeBadgeClass(mode) {
  if (mode === "Remote") return "vh-mode-remote";
  if (mode === "Hybrid") return "vh-mode-hybrid";
  return "vh-mode-onsite";
}

/**
 * Shared reusable Job Card HTML builder used in index.html & jobs.html
 * @param {Object} job
 * @returns {string}
 */
function createJobCardHTML(job) {
  const matchClass = getMatchScoreBadgeClass(job.matchScore);
  const modeClass = getWorkModeBadgeClass(job.workMode);
  const visibleSkills = job.skills.slice(0, 4);
  const extraCount = job.skills.length - visibleSkills.length;

  const verifiedIcon = job.companyVerified
    ? `<i class="bi bi-patch-check-fill text-success ms-1" title="Verified Employer" aria-label="Verified Employer"></i>`
    : "";

  const skillsHTML = visibleSkills
    .map((skill) => `<span class="vh-skill-tag">${skill}</span>`)
    .join("");

  const extraSkillHTML =
    extraCount > 0 ? `<span class="vh-skill-tag text-muted">+${extraCount} more</span>` : "";

  return `
    <article class="vh-job-card">
      <div class="d-flex justify-content-between align-items-start gap-3 mb-3">
        <div class="d-flex align-items-start gap-3">
          <div class="vh-company-logo" style="background-color: ${job.companyColor};" aria-hidden="true">
            ${job.companyInitials}
          </div>
          <div>
            <a href="job-details.html?id=${job.id}" class="vh-job-title">
              ${job.title}
            </a>
            <div class="text-secondary small fw-medium">
              ${job.company}${verifiedIcon}
            </div>
          </div>
        </div>
        <span class="vh-match-badge ${matchClass} vh-tabular" title="Semantic AI Match Score">
          <i class="bi bi-stars" aria-hidden="true"></i>
          ${job.matchScore}% AI Match
        </span>
      </div>

      <div class="vh-job-meta mb-3">
        <span class="vh-mode-badge ${modeClass}">
          <i class="bi bi-geo-alt" aria-hidden="true"></i>
          ${job.workMode}
        </span>
        <span>${job.location}</span>
        <span class="vh-tabular fw-semibold text-dark">${job.salaryRange}</span>
        <span><i class="bi bi-clock me-1" aria-hidden="true"></i>${job.postedDate}</span>
      </div>

      <p class="text-muted small mb-3" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">
        ${job.description}
      </p>

      <div class="d-flex flex-wrap gap-2 mb-4">
        ${skillsHTML}
        ${extraSkillHTML}
      </div>

      <div class="mt-auto pt-3 border-top d-flex justify-content-between align-items-center">
        <span class="small text-muted">${job.experienceLevel} &middot; ${job.jobType}</span>
        <a href="job-details.html?id=${job.id}" class="btn btn-soft-indigo btn-sm px-3">
          View Details <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>
        </a>
      </div>
    </article>
  `;
}

/* ==========================================================================
   Phase 3: Explainable AI (XAI) Match Score Card & Skill Verification Quiz
   ========================================================================== */

const VERIFIED_SKILLS_KEY = "verihire_verified_skills";

function getVerifiedQuizSkills() {
  try {
    const raw = localStorage.getItem(VERIFIED_SKILLS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveVerifiedQuizSkill(skillName) {
  const existing = getVerifiedQuizSkills();
  if (!existing.includes(skillName)) {
    try {
      localStorage.setItem(VERIFIED_SKILLS_KEY, JSON.stringify([...existing, skillName]));
    } catch {
      // Ignore storage quota errors
    }
  }
}

const SKILL_QUIZ_BANK = {
  Docker: [
    {
      question: "Which Dockerfile instruction defines the base image layer for a container build?",
      options: ["RUN", "FROM", "COPY", "ENTRYPOINT"],
      correctIndex: 1
    },
    {
      question: "Why are multi-stage Docker builds commonly used in production?",
      options: [
        "To keep build tools out of the final runtime image and reduce image size",
        "To disable container networking automatically",
        "To replace Kubernetes orchestration",
        "To run containers without a Linux kernel"
      ],
      correctIndex: 0
    },
    {
      question: "Which command runs a detached container while mapping host port 8080 to container port 3000?",
      options: [
        "docker build -p 8080:3000",
        "docker run -d -p 8080:3000 my-image",
        "docker exec -it 8080:3000",
        "docker compose logs 8080"
      ],
      correctIndex: 1
    }
  ],
  MLOps: [
    {
      question: "What is the primary purpose of model drift monitoring in production ML pipelines?",
      options: [
        "Detecting when live input distributions or prediction accuracy degrade over time",
        "Compressing training CSV files",
        "Replacing unit tests in frontend code",
        "Increasing GPU clock speed"
      ],
      correctIndex: 0
    },
    {
      question: "Which practice ensures an ML experiment can be reproduced identically later?",
      options: [
        "Deleting training logs after deployment",
        "Versioning datasets, model weights, hyperparameters, and code together",
        "Storing credentials inside Jupyter notebooks",
        "Skipping validation splits"
      ],
      correctIndex: 1
    },
    {
      question: "Why use a model registry in an MLOps workflow?",
      options: [
        "To manage model versions, stage transitions (Staging/Production), and lineage",
        "To host static CSS stylesheets",
        "To compile TypeScript bundles",
        "To replace relational databases"
      ],
      correctIndex: 0
    }
  ],
  Accessibility: [
    {
      question: "What is the minimum WCAG AA contrast ratio required for normal body text?",
      options: ["2.0:1", "3.0:1", "4.5:1", "7.5:1"],
      correctIndex: 2
    },
    {
      question: "Which HTML attribute communicates the current expanded/collapsed state of a disclosure button to screen readers?",
      options: ["aria-hidden", "aria-expanded", "tabindex", "data-toggle"],
      correctIndex: 1
    },
    {
      question: "Why must interactive controls retain a visible :focus-visible outline?",
      options: [
        "So keyboard-only users can track where focus is on the page",
        "To make images load faster",
        "To prevent CSS media queries from running",
        "To hide buttons on mobile viewports"
      ],
      correctIndex: 0
    }
  ],
  "Power BI": [
    {
      question: "Which formula language is used to create calculated measures and columns in Power BI?",
      options: ["SQLite", "DAX (Data Analysis Expressions)", "GraphQL", "YAML"],
      correctIndex: 1
    },
    {
      question: "Why is a Star Schema recommended for Power BI data modeling?",
      options: [
        "It improves query performance and keeps filter propagation unambiguous",
        "It disables relationships between tables",
        "It forces all charts into pie graphs",
        "It removes the need for primary keys"
      ],
      correctIndex: 0
    },
    {
      question: "What does Power Query (M language) primarily handle before data reaches the report canvas?",
      options: [
        "Extracting, cleaning, and transforming source data (ETL)",
        "Sending browser push notifications",
        "Encrypting TLS certificates",
        "Rendering SVG animations"
      ],
      correctIndex: 0
    }
  ],
  "Design Systems": [
    {
      question: "What is the main advantage of semantic design tokens (e.g., --color-surface-primary) over raw hex values?",
      options: [
        "They decouple visual intent from specific palette values for consistent theming",
        "They disable browser caching",
        "They eliminate the need for responsive layouts",
        "They bypass HTML semantics"
      ],
      correctIndex: 0
    },
    {
      question: "What should every reusable component specification in a design system document?",
      options: [
        "States (default, hover, focus, disabled), spacing rules, and accessibility behavior",
        "Only the desktop screenshot",
        "Database table schemas",
        "Server IP addresses"
      ],
      correctIndex: 0
    },
    {
      question: "How do design systems improve engineering-to-design handoff?",
      options: [
        "By aligning Figma component variants 1:1 with coded UI component props",
        "By removing code reviews",
        "By forcing inline styles everywhere",
        "By duplicating CSS per page"
      ],
      correctIndex: 0
    }
  ],
  Redis: [
    {
      question: "Why is Redis widely used as an application caching layer?",
      options: [
        "It stores key-value data in memory for sub-millisecond read/write latency",
        "It compiles frontend JavaScript",
        "It replaces HTTPS encryption",
        "It only runs on client browsers"
      ],
      correctIndex: 0
    },
    {
      question: "What does setting a TTL (Time To Live) on a Redis cache key accomplish?",
      options: [
        "Automatically expires stale cached entries after a defined duration",
        "Locks the database permanently",
        "Converts JSON into XML",
        "Increases network latency intentionally"
      ],
      correctIndex: 0
    },
    {
      question: "Which Redis pattern prevents multiple concurrent requests from hitting the database when a popular cache key expires?",
      options: [
        "Cache-aside with locking / single-flight refresh",
        "Dropping all incoming HTTP traffic",
        "Disabling connection pooling",
        "Storing passwords in plain text"
      ],
      correctIndex: 0
    }
  ],
  "System Design": [
    {
      question: "What is the primary role of a Load Balancer in a horizontally scaled web architecture?",
      options: [
        "Distributing incoming traffic across healthy backend instances",
        "Minifying CSS files at runtime",
        "Replacing relational primary keys",
        "Formatting local browser cookies"
      ],
      correctIndex: 0
    },
    {
      question: "When should an API offload work to an asynchronous message queue?",
      options: [
        "For slow or retryable tasks like email delivery, CV parsing, or webhook dispatch",
        "For returning a simple health-check response",
        "For rendering static HTML titles",
        "Whenever a user hovers over a button"
      ],
      correctIndex: 0
    },
    {
      question: "What does database read-replication help solve?",
      options: [
        "Scaling read-heavy query workloads without overloading the primary write node",
        "Eliminating CSS specificity conflicts",
        "Reducing client screen resolution",
        "Replacing authentication tokens"
      ],
      correctIndex: 0
    }
  ]
};

function getSkillQuizQuestions(skillName) {
  if (SKILL_QUIZ_BANK[skillName]) {
    return SKILL_QUIZ_BANK[skillName];
  }

  return [
    {
      question: `In a production workflow involving ${skillName}, what is the strongest indicator of job readiness?`,
      options: [
        `Applying ${skillName} with measurable outcomes, documented standards, and peer-reviewed quality`,
        "Memorizing terminology without practical implementation",
        "Avoiding collaboration with cross-functional teams",
        "Skipping validation and edge-case checks"
      ],
      correctIndex: 0
    },
    {
      question: `When troubleshooting an issue related to ${skillName}, which step should come first?`,
      options: [
        "Reproduce the issue systematically and inspect concrete metrics or logs",
        "Rewrite the entire system immediately",
        "Ignore stakeholder requirements",
        "Disable automated monitoring"
      ],
      correctIndex: 0
    },
    {
      question: `How does verifying ${skillName} improve candidate evaluation on VeriHire?`,
      options: [
        "It replaces unverified resume claims with objective competency evidence",
        "It hides matched skills from recruiters",
        "It removes role seniority criteria",
        "It disables semantic ranking"
      ],
      correctIndex: 0
    }
  ];
}

function getDynamicFitLabel(score) {
  if (score >= 85) return { label: "Strong Semantic Fit", badgeClass: "vh-match-high", ringColor: "var(--vh-emerald)", barClass: "bg-success" };
  if (score >= 70) return { label: "Good Fit", badgeClass: "vh-match-mid", ringColor: "var(--vh-primary)", barClass: "bg-primary" };
  return { label: "Moderate Fit", badgeClass: "vh-match-low", ringColor: "var(--vh-amber)", barClass: "bg-warning" };
}

/**
 * Reusable Phase 3 XAI Match Score Card Renderer
 * Accepts either a full job object (with job.xaiBreakdown) or an xaiBreakdown object directly.
 * @param {Object} jobOrData
 * @returns {string}
 */
function renderMatchScoreCard(jobOrData) {
  if (!jobOrData) return "";

  const isJobObject = Boolean(jobOrData.xaiBreakdown);
  const xai = isJobObject ? jobOrData.xaiBreakdown : jobOrData;
  const jobId = isJobObject ? jobOrData.id : 1;

  const quizVerifiedSkills = getVerifiedQuizSkills();
  const baseMatched = Array.isArray(xai.matchedSkills) ? xai.matchedSkills : [];
  const baseMissing = Array.isArray(xai.missingSkills) ? xai.missingSkills : [];

  const newlyVerified = baseMissing.filter((skill) => quizVerifiedSkills.includes(skill));
  const remainingMissing = baseMissing.filter((skill) => !quizVerifiedSkills.includes(skill));
  const combinedMatched = [...baseMatched, ...newlyVerified];

  // Dynamic score adjustment when gap skills are verified via quiz
  const bonusPerSkill = 4;
  const scoreBonus = newlyVerified.length * bonusPerSkill;
  const overallScore = Math.min(99, (xai.overallScore || 0) + scoreBonus);
  const semanticExp = xai.semanticExperience || overallScore;
  const technicalSkills = Math.min(99, (xai.technicalSkills || overallScore) + scoreBonus * 1.5);
  const roleSeniorityFit = xai.roleSeniorityFit || overallScore;

  const fitMeta = getDynamicFitLabel(overallScore);

  const matchedHTML = combinedMatched
    .map((skill) => {
      const isQuizBadge = newlyVerified.includes(skill);
      return `
        <span class="vh-skill-tag vh-skill-verified">
          <i class="bi bi-check-circle-fill" aria-hidden="true"></i>
          ${skill}${isQuizBadge ? " (Verified)" : ""}
        </span>
      `;
    })
    .join("");

  const missingHTML = remainingMissing
    .map(
      (skill) => `
      <span class="vh-skill-tag vh-skill-missing">
        <i class="bi bi-exclamation-triangle-fill" aria-hidden="true"></i>
        ${skill}
      </span>
    `
    )
    .join("");

  const firstMissingSkill = remainingMissing[0] || "";
  const quizTriggerHTML =
    remainingMissing.length > 0
      ? `
        <button
          type="button"
          class="btn btn-soft-indigo btn-sm w-100 mt-3 js-open-skill-quiz"
          data-skill="${firstMissingSkill}"
          data-missing-skills="${encodeURIComponent(JSON.stringify(remainingMissing))}"
          data-job-id="${jobId}"
        >
          <i class="bi bi-patch-check me-1" aria-hidden="true"></i>
          Take Skill Quiz to Verify
        </button>
      `
      : `
        <div class="alert alert-success small py-2 px-3 mt-3 mb-0 d-flex align-items-center gap-2">
          <i class="bi bi-patch-check-fill" aria-hidden="true"></i>
          <span>All required role skills are verified on your profile.</span>
        </div>
      `;

  return `
    <section class="vh-xai-card" aria-label="Explainable AI Match Score">
      <div class="d-flex justify-content-between align-items-center pb-3 mb-3 border-bottom">
        <div>
          <div class="small text-muted fw-semibold">Explainable AI (XAI)</div>
          <h2 class="h5 fw-bold mb-0">Semantic Match Report</h2>
        </div>
        <span class="vh-match-badge ${fitMeta.badgeClass}">
          ${fitMeta.label}
        </span>
      </div>

      <!-- Overall Match Score Circular Ring -->
      <div class="d-flex align-items-center gap-3 pb-4 mb-4 border-bottom">
        <div
          class="vh-score-ring"
          style="--score: ${overallScore}; --ring-color: ${fitMeta.ringColor};"
          role="img"
          aria-label="Overall AI Match Score ${overallScore} percent"
        >
          <div class="vh-score-ring-inner">
            <span class="vh-score-ring-value">${overallScore}%</span>
            <span class="vh-score-ring-label">Match</span>
          </div>
        </div>
        <div>
          <div class="fw-bold text-dark mb-1">${fitMeta.label}</div>
          <p class="small text-muted mb-0">
            Computed from semantic CV context, verified skills, and seniority alignment.
          </p>
        </div>
      </div>

      <!-- Score Breakdown Progress Bars -->
      <div class="d-flex flex-column gap-3 pb-4 mb-4 border-bottom">
        <div class="vh-metric-row">
          <div class="d-flex justify-content-between small">
            <span class="fw-medium text-secondary">Semantic Experience Match</span>
            <span class="vh-tabular fw-bold text-dark">${Math.round(semanticExp)}%</span>
          </div>
          <div class="progress vh-progress-thin">
            <div
              class="progress-bar bg-success"
              role="progressbar"
              style="width: ${Math.round(semanticExp)}%"
              aria-valuenow="${Math.round(semanticExp)}"
              aria-valuemin="0"
              aria-valuemax="100"
            ></div>
          </div>
        </div>

        <div class="vh-metric-row">
          <div class="d-flex justify-content-between small">
            <span class="fw-medium text-secondary">Technical Skills Alignment</span>
            <span class="vh-tabular fw-bold text-dark">${Math.round(technicalSkills)}%</span>
          </div>
          <div class="progress vh-progress-thin">
            <div
              class="progress-bar bg-primary"
              role="progressbar"
              style="width: ${Math.round(technicalSkills)}%"
              aria-valuenow="${Math.round(technicalSkills)}"
              aria-valuemin="0"
              aria-valuemax="100"
            ></div>
          </div>
        </div>

        <div class="vh-metric-row">
          <div class="d-flex justify-content-between small">
            <span class="fw-medium text-secondary">Role &amp; Seniority Fit</span>
            <span class="vh-tabular fw-bold text-dark">${Math.round(roleSeniorityFit)}%</span>
          </div>
          <div class="progress vh-progress-thin">
            <div
              class="progress-bar ${fitMeta.barClass}"
              role="progressbar"
              style="width: ${Math.round(roleSeniorityFit)}%"
              aria-valuenow="${Math.round(roleSeniorityFit)}"
              aria-valuemin="0"
              aria-valuemax="100"
            ></div>
          </div>
        </div>
      </div>

      <!-- Skills Gap Analysis -->
      <div class="pb-4 mb-4 border-bottom">
        <div class="small fw-bold text-dark mb-2">Matched Skills (${combinedMatched.length})</div>
        <div class="d-flex flex-wrap gap-2 mb-3">
          ${matchedHTML || `<span class="small text-muted">No matched skills recorded.</span>`}
        </div>

        <div class="small fw-bold text-dark mb-2">Missing / Gap Skills (${remainingMissing.length})</div>
        <div class="d-flex flex-wrap gap-2">
          ${
            missingHTML ||
            `<span class="small text-success fw-medium">Zero skill gaps remaining.</span>`
          }
        </div>

        ${quizTriggerHTML}
      </div>

      <!-- AI Explanation Summary Callout -->
      <div class="vh-xai-callout">
        <div class="d-flex align-items-center gap-2 fw-bold small text-primary mb-1">
          <i class="bi bi-lightbulb-fill" aria-hidden="true"></i>
          <span>Why AI Gave This Score</span>
        </div>
        <p class="small text-secondary mb-0">
          ${xai.explanation || "Score derived from semantic similarity across role history and verified competencies."}
        </p>
      </div>
    </section>
  `;
}

/**
 * Injects and binds the 3-question Skill Verification Quiz Bootstrap Modal
 */
function ensureSkillQuizModal() {
  if (document.getElementById("vhSkillQuizModal")) return;

  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <div class="modal fade" id="vhSkillQuizModal" tabindex="-1" aria-labelledby="vhSkillQuizModalLabel" aria-hidden="true">
      <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content border-0 shadow-lg rounded-4">
          <div class="modal-header border-bottom px-4 py-3">
            <div>
              <h5 class="modal-title fw-bold mb-0" id="vhSkillQuizModalLabel">AI Skill Verification Quiz</h5>
              <div id="vhQuizSubtitle" class="small text-muted">Pass 2 of 3 questions to unlock your verified skill badge</div>
            </div>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <form id="vhSkillQuizForm">
            <div class="modal-body p-4">
              <div id="vhQuizSkillSelectorWrap" class="mb-3 d-none">
                <label for="vhQuizSkillSelect" class="form-label fw-semibold small">Select gap skill to verify</label>
                <select id="vhQuizSkillSelect" class="form-select form-select-sm"></select>
              </div>

              <div id="vhQuizResultBanner" class="alert d-none small mb-3" role="alert"></div>
              <div id="vhQuizQuestionsContainer" class="d-flex flex-column gap-3"></div>
            </div>
            <div class="modal-footer border-top px-4 py-3">
              <button type="button" class="btn btn-light border" data-bs-dismiss="modal">Close</button>
              <button id="vhQuizRetryBtn" type="button" class="btn btn-outline-primary d-none">Retry Quiz</button>
              <button id="vhQuizSubmitBtn" type="submit" class="btn btn-primary">Submit Answers</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(wrapper);
}

/**
 * Opens the 3-question AI Skill Verification Quiz Modal for a target missing skill
 * @param {string} initialSkill
 * @param {string[]} missingSkillsList
 * @param {number} jobId
 */
function openSkillQuizModal(initialSkill, missingSkillsList = [], jobId = 1) {
  ensureSkillQuizModal();

  const modalEl = document.getElementById("vhSkillQuizModal");
  const titleEl = document.getElementById("vhSkillQuizModalLabel");
  const selectorWrap = document.getElementById("vhQuizSkillSelectorWrap");
  const skillSelect = document.getElementById("vhQuizSkillSelect");
  const questionsContainer = document.getElementById("vhQuizQuestionsContainer");
  const resultBanner = document.getElementById("vhQuizResultBanner");
  const submitBtn = document.getElementById("vhQuizSubmitBtn");
  const retryBtn = document.getElementById("vhQuizRetryBtn");
  const quizForm = document.getElementById("vhSkillQuizForm");

  let activeSkill = initialSkill || missingSkillsList[0] || "Docker";
  let activeQuestions = [];

  if (selectorWrap && skillSelect) {
    if (missingSkillsList.length > 1) {
      selectorWrap.classList.remove("d-none");
      skillSelect.innerHTML = missingSkillsList
        .map((s) => `<option value="${s}" ${s === activeSkill ? "selected" : ""}>${s}</option>`)
        .join("");
      skillSelect.onchange = () => {
        activeSkill = skillSelect.value;
        renderQuizQuestions();
      };
    } else {
      selectorWrap.classList.add("d-none");
    }
  }

  function renderQuizQuestions() {
    activeQuestions = getSkillQuizQuestions(activeSkill);
    if (titleEl) {
      titleEl.textContent = `Verify Skill: ${activeSkill}`;
    }
    if (resultBanner) {
      resultBanner.className = "alert d-none small mb-3";
      resultBanner.innerHTML = "";
    }
    if (submitBtn) submitBtn.classList.remove("d-none");
    if (retryBtn) retryBtn.classList.add("d-none");

    if (!questionsContainer) return;
    questionsContainer.innerHTML = activeQuestions
      .map((q, qIdx) => {
        const optionsHTML = q.options
          .map(
            (opt, oIdx) => `
            <label class="vh-quiz-option" data-q="${qIdx}" data-o="${oIdx}">
              <input
                class="form-check-input mt-1 flex-shrink-0"
                type="radio"
                name="vh_quiz_q_${qIdx}"
                value="${oIdx}"
                required
              />
              <span class="small">${opt}</span>
            </label>
          `
          )
          .join("");

        return `
          <div class="vh-quiz-question">
            <div class="fw-semibold small mb-2">${qIdx + 1}. ${q.question}</div>
            <div class="d-flex flex-column gap-2">${optionsHTML}</div>
          </div>
        `;
      })
      .join("");
  }

  renderQuizQuestions();

  if (retryBtn) {
    retryBtn.onclick = () => renderQuizQuestions();
  }

  if (quizForm) {
    quizForm.onsubmit = (e) => {
      e.preventDefault();
      let correctCount = 0;

      activeQuestions.forEach((q, qIdx) => {
        const selectedInput = quizForm.querySelector(`input[name="vh_quiz_q_${qIdx}"]:checked`);
        const selectedIdx = selectedInput ? Number(selectedInput.value) : -1;
        const optionLabels = questionsContainer.querySelectorAll(`.vh-quiz-option[data-q="${qIdx}"]`);

        optionLabels.forEach((label) => {
          const optIdx = Number(label.dataset.o);
          label.classList.remove("is-correct", "is-wrong");
          if (optIdx === q.correctIndex) {
            label.classList.add("is-correct");
          } else if (optIdx === selectedIdx && selectedIdx !== q.correctIndex) {
            label.classList.add("is-wrong");
          }
        });

        if (selectedIdx === q.correctIndex) {
          correctCount += 1;
        }
      });

      const passed = correctCount >= 2;
      if (resultBanner) {
        resultBanner.classList.remove("d-none", "alert-success", "alert-warning");
        if (passed) {
          saveVerifiedQuizSkill(activeSkill);
          resultBanner.classList.add("alert-success");
          resultBanner.innerHTML = `
            <i class="bi bi-patch-check-fill me-1" aria-hidden="true"></i>
            <strong>Passed (${correctCount}/3)!</strong> Your <strong>${activeSkill}</strong> skill badge is now verified and your AI Match Score has updated.
          `;
          if (submitBtn) submitBtn.classList.add("d-none");
          if (retryBtn) retryBtn.classList.add("d-none");

          document.dispatchEvent(
            new CustomEvent("verihire:skill-verified", {
              detail: { skill: activeSkill, jobId }
            })
          );
        } else {
          resultBanner.classList.add("alert-warning");
          resultBanner.innerHTML = `
            <i class="bi bi-exclamation-circle-fill me-1" aria-hidden="true"></i>
            <strong>Scored ${correctCount}/3.</strong> You need at least 2 correct answers to unlock the <strong>${activeSkill}</strong> badge. Review the highlighted answers and try again.
          `;
          if (submitBtn) submitBtn.classList.add("d-none");
          if (retryBtn) retryBtn.classList.remove("d-none");
        }
      }
    };
  }

  if (modalEl && typeof bootstrap !== "undefined") {
    const instance = bootstrap.Modal.getOrCreateInstance(modalEl);
    instance.show();
  }
}

// Global delegated handler for "Take Skill Quiz to Verify" buttons
document.addEventListener("click", (e) => {
  const trigger = e.target.closest(".js-open-skill-quiz");
  if (!trigger) return;

  const skill = trigger.dataset.skill || "";
  const jobId = Number(trigger.dataset.jobId || 1);
  let missingSkills = [];
  try {
    missingSkills = JSON.parse(decodeURIComponent(trigger.dataset.missingSkills || "%5B%5D"));
  } catch {
    missingSkills = skill ? [skill] : [];
  }

  openSkillQuizModal(skill, missingSkills, jobId);
});

