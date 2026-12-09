/**
 * VeriHire — Job Search & Interactive Filtering (Phase 2)
 * Handles URL query parameter pre-filling (?q=...&mode=... / ?workMode=...),
 * real-time keyword search, Work Mode, Experience Level, Job Type,
 * Minimum AI Match Score range slider, active filter chips, sorting, and empty state.
 */

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar("jobs");
  renderFooter();

  // DOM References
  const searchInput = document.getElementById("filter-search-input");
  const minMatchRange = document.getElementById("min-match-range");
  const minMatchValue = document.getElementById("min-match-value");
  const workModeCheckboxes = Array.from(document.querySelectorAll(".filter-work-mode"));
  const experienceCheckboxes = Array.from(document.querySelectorAll(".filter-experience"));
  const jobTypeCheckboxes = Array.from(document.querySelectorAll(".filter-job-type"));
  const clearFiltersBtn = document.getElementById("clear-filters-btn");
  const activeFilterCount = document.getElementById("active-filter-count");
  const mobileFilterBadge = document.getElementById("mobile-filter-badge");
  const activeFilterChips = document.getElementById("active-filter-chips");
  const jobsCountEl = document.getElementById("jobs-count");
  const jobsGrid = document.getElementById("jobs-grid");
  const sortDesktop = document.getElementById("jobs-sort-desktop");
  const sortMobile = document.getElementById("jobs-sort-mobile");

  // Application Filter State
  const state = {
    query: "",
    minMatch: 0,
    workModes: [],
    experiences: [],
    jobTypes: [],
    sortBy: "match-desc"
  };

  // Pre-fill state from URL query parameters (?q=...&mode=... or ?workMode=...)
  function initFromURLParams() {
    const params = new URLSearchParams(window.location.search);
    const qParam = (params.get("q") || "").trim();
    const modeParam = (params.get("workMode") || params.get("mode") || "").trim();
    const expParam = (params.get("experience") || "").trim();
    const minParam = Number(params.get("minMatch") || 0);

    if (qParam) {
      state.query = qParam;
      if (searchInput) searchInput.value = qParam;
    }

    if (modeParam) {
      const targetCheckbox = workModeCheckboxes.find(
        (cb) => cb.value.toLowerCase() === modeParam.toLowerCase()
      );
      if (targetCheckbox) {
        targetCheckbox.checked = true;
        state.workModes = [targetCheckbox.value];
      }
    }

    if (expParam) {
      const targetExp = experienceCheckboxes.find(
        (cb) => cb.value.toLowerCase() === expParam.toLowerCase()
      );
      if (targetExp) {
        targetExp.checked = true;
        state.experiences = [targetExp.value];
      }
    }

    if (!Number.isNaN(minParam) && minParam > 0) {
      state.minMatch = Math.min(95, Math.max(0, minParam));
      if (minMatchRange) minMatchRange.value = String(state.minMatch);
    }

    updateMinMatchLabel();
  }

  function updateMinMatchLabel() {
    if (!minMatchValue) return;
    minMatchValue.textContent = `${state.minMatch}%+`;
    minMatchValue.className = "vh-match-badge py-1 px-2 vh-tabular";
    if (state.minMatch >= 85) {
      minMatchValue.classList.add("vh-match-high");
    } else if (state.minMatch >= 70) {
      minMatchValue.classList.add("vh-match-mid");
    } else {
      minMatchValue.classList.add("vh-match-low");
    }
  }

  function syncURLParams() {
    const params = new URLSearchParams();
    if (state.query) params.set("q", state.query);
    if (state.workModes.length === 1) params.set("workMode", state.workModes[0]);
    if (state.minMatch > 0) params.set("minMatch", String(state.minMatch));
    const qs = params.toString();
    window.history.replaceState({}, "", qs ? `jobs.html?${qs}` : "jobs.html");
  }

  function getActiveFilterCount() {
    let count = 0;
    if (state.query) count += 1;
    if (state.minMatch > 0) count += 1;
    count += state.workModes.length;
    count += state.experiences.length;
    count += state.jobTypes.length;
    return count;
  }

  function renderActiveFilterUI() {
    const count = getActiveFilterCount();

    if (activeFilterCount) {
      activeFilterCount.textContent = String(count);
      activeFilterCount.classList.toggle("d-none", count === 0);
    }

    if (mobileFilterBadge) {
      mobileFilterBadge.textContent = String(count);
      mobileFilterBadge.classList.toggle("d-none", count === 0);
    }

    if (clearFiltersBtn) {
      clearFiltersBtn.disabled = count === 0;
      clearFiltersBtn.classList.toggle("text-muted", count === 0);
    }

    if (!activeFilterChips) return;

    const chips = [];
    if (state.query) {
      chips.push({ type: "query", value: state.query, label: `Search: "${state.query}"` });
    }
    if (state.minMatch > 0) {
      chips.push({ type: "minMatch", value: state.minMatch, label: `AI Match ≥ ${state.minMatch}%` });
    }
    state.workModes.forEach((mode) => {
      chips.push({ type: "workMode", value: mode, label: mode });
    });
    state.experiences.forEach((exp) => {
      chips.push({ type: "experience", value: exp, label: exp });
    });
    state.jobTypes.forEach((type) => {
      chips.push({ type: "jobType", value: type, label: type });
    });

    if (chips.length === 0) {
      activeFilterChips.innerHTML = "";
      activeFilterChips.classList.add("d-none");
      return;
    }

    activeFilterChips.classList.remove("d-none");
    activeFilterChips.innerHTML = chips
      .map(
        (chip) => `
        <button
          type="button"
          class="vh-filter-chip"
          data-chip-type="${chip.type}"
          data-chip-value="${chip.value}"
          aria-label="Remove filter ${chip.label}"
        >
          <span>${chip.label}</span>
          <i class="bi bi-x" aria-hidden="true"></i>
        </button>
      `
      )
      .join("");
  }

  function applyFiltersAndRender() {
    const queryLower = state.query.toLowerCase();

    let results = MOCK_JOBS.filter((job) => {
      // Only show active/published jobs in public listing (or all if status matches)
      const matchesQuery =
        !queryLower ||
        job.title.toLowerCase().includes(queryLower) ||
        job.company.toLowerCase().includes(queryLower) ||
        job.location.toLowerCase().includes(queryLower) ||
        job.skills.some((skill) => skill.toLowerCase().includes(queryLower));

      const matchesMinScore = job.matchScore >= state.minMatch;

      const matchesWorkMode =
        state.workModes.length === 0 || state.workModes.includes(job.workMode);

      const matchesExperience =
        state.experiences.length === 0 || state.experiences.includes(job.experienceLevel);

      const matchesJobType =
        state.jobTypes.length === 0 || state.jobTypes.includes(job.jobType);

      return (
        matchesQuery &&
        matchesMinScore &&
        matchesWorkMode &&
        matchesExperience &&
        matchesJobType
      );
    });

    // Sort results
    results = [...results].sort((a, b) => {
      if (state.sortBy === "match-asc") return a.matchScore - b.matchScore;
      if (state.sortBy === "title-asc") return a.title.localeCompare(b.title);
      return b.matchScore - a.matchScore;
    });

    if (jobsCountEl) {
      jobsCountEl.textContent = `Showing ${results.length} of ${MOCK_JOBS.length} open ${results.length === 1 ? "role" : "roles"}`;
    }

    renderActiveFilterUI();

    if (!jobsGrid) return;

    if (results.length === 0) {
      jobsGrid.innerHTML = `
        <div class="col-12">
          <div class="bg-white border rounded-3 p-5 text-center">
            <div class="vh-step-icon mx-auto mb-3">
              <i class="bi bi-funnel" aria-hidden="true"></i>
            </div>
            <h3 class="h5 fw-bold mb-2">No jobs match your selected filters</h3>
            <p class="text-muted mb-4 mx-auto" style="max-width: 44ch;">
              Try lowering the minimum AI match threshold or clearing one of your work mode, seniority, or job type filters.
            </p>
            <button type="button" id="empty-clear-filters-btn" class="btn btn-primary">
              Clear All Filters
            </button>
          </div>
        </div>
      `;

      const emptyClearBtn = document.getElementById("empty-clear-filters-btn");
      if (emptyClearBtn) {
        emptyClearBtn.addEventListener("click", clearAllFilters);
      }
      return;
    }

    jobsGrid.innerHTML = results
      .map((job) => `<div class="col-12 col-xl-6">${createJobCardHTML(job)}</div>`)
      .join("");
  }

  function clearAllFilters() {
    state.query = "";
    state.minMatch = 0;
    state.workModes = [];
    state.experiences = [];
    state.jobTypes = [];

    if (searchInput) searchInput.value = "";
    if (minMatchRange) minMatchRange.value = "0";
    workModeCheckboxes.forEach((cb) => (cb.checked = false));
    experienceCheckboxes.forEach((cb) => (cb.checked = false));
    jobTypeCheckboxes.forEach((cb) => (cb.checked = false));

    updateMinMatchLabel();
    syncURLParams();
    applyFiltersAndRender();
  }

  // Event Listeners
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.query = e.target.value.trim();
      syncURLParams();
      applyFiltersAndRender();
    });
  }

  if (minMatchRange) {
    minMatchRange.addEventListener("input", (e) => {
      state.minMatch = Number(e.target.value);
      updateMinMatchLabel();
      syncURLParams();
      applyFiltersAndRender();
    });
  }

  workModeCheckboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      state.workModes = workModeCheckboxes.filter((item) => item.checked).map((item) => item.value);
      syncURLParams();
      applyFiltersAndRender();
    });
  });

  experienceCheckboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      state.experiences = experienceCheckboxes.filter((item) => item.checked).map((item) => item.value);
      applyFiltersAndRender();
    });
  });

  jobTypeCheckboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      state.jobTypes = jobTypeCheckboxes.filter((item) => item.checked).map((item) => item.value);
      applyFiltersAndRender();
    });
  });

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", clearAllFilters);
  }

  if (activeFilterChips) {
    activeFilterChips.addEventListener("click", (e) => {
      const chipBtn = e.target.closest(".vh-filter-chip");
      if (!chipBtn) return;

      const { chipType, chipValue } = chipBtn.dataset;
      if (chipType === "query") {
        state.query = "";
        if (searchInput) searchInput.value = "";
      } else if (chipType === "minMatch") {
        state.minMatch = 0;
        if (minMatchRange) minMatchRange.value = "0";
        updateMinMatchLabel();
      } else if (chipType === "workMode") {
        state.workModes = state.workModes.filter((m) => m !== chipValue);
        const cb = workModeCheckboxes.find((item) => item.value === chipValue);
        if (cb) cb.checked = false;
      } else if (chipType === "experience") {
        state.experiences = state.experiences.filter((x) => x !== chipValue);
        const cb = experienceCheckboxes.find((item) => item.value === chipValue);
        if (cb) cb.checked = false;
      } else if (chipType === "jobType") {
        state.jobTypes = state.jobTypes.filter((t) => t !== chipValue);
        const cb = jobTypeCheckboxes.find((item) => item.value === chipValue);
        if (cb) cb.checked = false;
      }

      syncURLParams();
      applyFiltersAndRender();
    });
  }

  function handleSortChange(value) {
    state.sortBy = value;
    if (sortDesktop && sortDesktop.value !== value) sortDesktop.value = value;
    if (sortMobile && sortMobile.value !== value) sortMobile.value = value;
    applyFiltersAndRender();
  }

  if (sortDesktop) {
    sortDesktop.addEventListener("change", (e) => handleSortChange(e.target.value));
  }
  if (sortMobile) {
    sortMobile.addEventListener("change", (e) => handleSortChange(e.target.value));
  }

  // Initialize
  initFromURLParams();
  applyFiltersAndRender();
});
