/**
 * VeriHire — Job Details Page Script (Phase 2)
 * Reads ?id= from URLSearchParams, loads the matching job from MOCK_JOBS,
 * handles missing/invalid IDs gracefully, persists Save & Applied state in localStorage,
 * and prepares #matchScoreContainer for Phase 3's XAI Match Score Card.
 */

const SAVED_JOBS_KEY = "verihire_saved_jobs";
const APPLIED_JOBS_KEY = "verihire_applied_jobs";

function getStoredIds(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setStoredIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar("jobs");
  renderFooter();

  const params = new URLSearchParams(window.location.search);
  const rawId = params.get("id");
  const jobId = rawId ? Number(rawId) : NaN;
  const job = Number.isInteger(jobId) ? MOCK_JOBS.find((item) => item.id === jobId) : null;

  const notFoundEl = document.getElementById("job-not-found");
  const contentEl = document.getElementById("job-details-content");
  const breadcrumbTitle = document.getElementById("breadcrumb-job-title");

  if (!job) {
    if (notFoundEl) notFoundEl.classList.remove("d-none");
    if (breadcrumbTitle) breadcrumbTitle.textContent = "Role Not Found";
    document.title = "Job Not Found — VeriHire";
    return;
  }

  // Reveal job details layout
  if (contentEl) contentEl.classList.remove("d-none");
  document.title = `${job.title} at ${job.company} — VeriHire`;
  if (breadcrumbTitle) breadcrumbTitle.textContent = job.title;

  // Populate Header Fields
  const logoEl = document.getElementById("job-company-logo");
  if (logoEl) {
    logoEl.textContent = job.companyInitials;
    logoEl.style.backgroundColor = job.companyColor;
  }

  const titleEl = document.getElementById("job-title");
  if (titleEl) titleEl.textContent = job.title;

  const companyEl = document.getElementById("job-company-name");
  if (companyEl) {
    const verifiedBadge = job.companyVerified
      ? `<i class="bi bi-patch-check-fill text-success ms-1" title="Verified Employer"></i>`
      : "";
    companyEl.innerHTML = `${job.company}${verifiedBadge}`;
  }

  const workModeEl = document.getElementById("job-work-mode");
  if (workModeEl) {
    workModeEl.className = `vh-mode-badge ${getWorkModeBadgeClass(job.workMode)}`;
    workModeEl.innerHTML = `<i class="bi bi-geo-alt" aria-hidden="true"></i> ${job.workMode}`;
  }

  const locationEl = document.getElementById("job-location");
  if (locationEl) locationEl.textContent = job.location;

  const postedEl = document.getElementById("job-posted-date");
  if (postedEl) {
    postedEl.innerHTML = `<i class="bi bi-clock me-1" aria-hidden="true"></i>Posted ${job.postedDate}`;
  }

  const applicantsEl = document.getElementById("job-applicants");
  if (applicantsEl) {
    applicantsEl.innerHTML = `<i class="bi bi-people me-1" aria-hidden="true"></i>${job.applicantsCount} applicants`;
  }

  const salaryEl = document.getElementById("job-salary");
  if (salaryEl) salaryEl.textContent = job.salaryRange;

  const typeLevelEl = document.getElementById("job-type-level");
  if (typeLevelEl) typeLevelEl.textContent = `${job.experienceLevel} · ${job.jobType}`;

  // Populate Description, Responsibilities, Requirements & Skills
  const descEl = document.getElementById("job-description");
  if (descEl) descEl.textContent = job.description;

  const respEl = document.getElementById("job-responsibilities");
  if (respEl) {
    respEl.innerHTML = job.responsibilities
      .map(
        (item) => `
        <li>
          <i class="bi bi-check2-circle text-primary mt-1" aria-hidden="true"></i>
          <span>${item}</span>
        </li>
      `
      )
      .join("");
  }

  const reqEl = document.getElementById("job-requirements");
  if (reqEl) {
    reqEl.innerHTML = job.requirements
      .map(
        (item) => `
        <li>
          <i class="bi bi-check-lg text-success mt-1" aria-hidden="true"></i>
          <span>${item}</span>
        </li>
      `
      )
      .join("");
  }

  const skillsEl = document.getElementById("job-skills");
  if (skillsEl) {
    skillsEl.innerHTML = job.skills
      .map((skill) => `<span class="vh-skill-tag">${skill}</span>`)
      .join("");
  }

  // Save Job Toggle State
  const saveBtn = document.getElementById("save-job-btn");
  function syncSaveButton() {
    if (!saveBtn) return;
    const savedIds = getStoredIds(SAVED_JOBS_KEY);
    const isSaved = savedIds.includes(job.id);
    saveBtn.classList.toggle("is-saved", isSaved);
    saveBtn.setAttribute("aria-pressed", String(isSaved));
    saveBtn.innerHTML = isSaved
      ? `<i class="bi bi-bookmark-check-fill me-1" aria-hidden="true"></i><span>Saved</span>`
      : `<i class="bi bi-bookmark me-1" aria-hidden="true"></i><span>Save Job</span>`;
  }

  if (saveBtn) {
    syncSaveButton();
    saveBtn.addEventListener("click", () => {
      const savedIds = getStoredIds(SAVED_JOBS_KEY);
      const nextIds = savedIds.includes(job.id)
        ? savedIds.filter((id) => id !== job.id)
        : [...savedIds, job.id];
      setStoredIds(SAVED_JOBS_KEY, nextIds);
      syncSaveButton();
    });
  }

  // Apply Now Modal & Persistence
  const applyBtn = document.getElementById("apply-now-btn");
  const applyModalSubtitle = document.getElementById("apply-modal-subtitle");
  const applyForm = document.getElementById("applyJobForm");
  const applySuccessAlert = document.getElementById("apply-success-alert");
  const applySuccessText = document.getElementById("apply-success-text");
  const submitApplicationBtn = document.getElementById("submit-application-btn");

  if (applyModalSubtitle) {
    applyModalSubtitle.textContent = `${job.title} · ${job.company}`;
  }

  function syncApplyButton() {
    if (!applyBtn) return;
    const appliedIds = getStoredIds(APPLIED_JOBS_KEY);
    const hasApplied = appliedIds.includes(job.id);
    if (hasApplied) {
      applyBtn.classList.remove("btn-primary");
      applyBtn.classList.add("btn-success");
      applyBtn.innerHTML = `<i class="bi bi-check-circle-fill me-1" aria-hidden="true"></i> Applied`;
      if (submitApplicationBtn) {
        submitApplicationBtn.disabled = true;
        submitApplicationBtn.textContent = "Already Applied";
      }
    }
  }

  syncApplyButton();

  if (applyForm) {
    applyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = document.getElementById("applicantName").value.trim();
      const appliedIds = getStoredIds(APPLIED_JOBS_KEY);
      if (!appliedIds.includes(job.id)) {
        setStoredIds(APPLIED_JOBS_KEY, [...appliedIds, job.id]);
      }

      if (applySuccessAlert && applySuccessText) {
        applySuccessText.textContent = `Application submitted for ${nameVal} to ${job.company}. Your XAI match summary has been shared with the hiring team.`;
        applySuccessAlert.classList.remove("d-none");
      }

      syncApplyButton();
    });
  }

  // Right Column: Render Phase 3 Explainable AI (XAI) Match Score Card
  const matchContainer = document.getElementById("matchScoreContainer");
  function mountXAIMatchCard() {
    if (!matchContainer) return;
    if (typeof renderMatchScoreCard === "function" && job.xaiBreakdown) {
      matchContainer.innerHTML = renderMatchScoreCard(job);
    }
  }

  mountXAIMatchCard();

  document.addEventListener("verihire:skill-verified", () => {
    mountXAIMatchCard();
  });
});
