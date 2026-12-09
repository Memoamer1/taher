/**
 * VeriHire — Admin Dashboard Script (Phase 4)
 * Manages tab switching, dynamic KPI summary cards, live search/status filters,
 * moderation actions (Users, Companies, Jobs), delete confirmation modal,
 * and Bootstrap Toast notifications.
 */

document.addEventListener("DOMContentLoaded", () => {
  renderNavbar("admin");
  renderFooter();

  // Working in-memory state cloned from mockData.js
  let usersData = [];
  let companiesData = [];
  let jobsData = [];

  function cloneInitialData() {
    usersData = MOCK_USERS.map((u) => ({ ...u }));
    companiesData = MOCK_COMPANIES.map((c) => ({ ...c }));
    jobsData = MOCK_JOBS.map((j) => ({ ...j }));
  }

  cloneInitialData();

  // DOM References
  const tabButtons = Array.from(document.querySelectorAll("[data-admin-tab]"));
  const views = {
    users: document.getElementById("admin-view-users"),
    companies: document.getElementById("admin-view-companies"),
    jobs: document.getElementById("admin-view-jobs")
  };

  // KPI Elements
  const kpiTotalUsers = document.getElementById("kpi-total-users");
  const kpiUsersSub = document.getElementById("kpi-users-sub");
  const kpiVerifiedCompanies = document.getElementById("kpi-verified-companies");
  const kpiCompaniesSub = document.getElementById("kpi-companies-sub");
  const kpiActiveJobs = document.getElementById("kpi-active-jobs");
  const kpiJobsSub = document.getElementById("kpi-jobs-sub");
  const kpiFlaggedItems = document.getElementById("kpi-flagged-items");
  const kpiFlaggedSub = document.getElementById("kpi-flagged-sub");

  const navCountUsers = document.getElementById("nav-count-users");
  const navCountCompanies = document.getElementById("nav-count-companies");
  const navCountJobs = document.getElementById("nav-count-jobs");

  // Search & Filter Inputs
  const usersSearchInput = document.getElementById("users-search-input");
  const usersStatusFilter = document.getElementById("users-status-filter");
  const companiesSearchInput = document.getElementById("companies-search-input");
  const companiesStatusFilter = document.getElementById("companies-status-filter");
  const jobsSearchInput = document.getElementById("admin-jobs-search-input");
  const jobsStatusFilter = document.getElementById("admin-jobs-status-filter");

  // Table Bodies
  const usersTableBody = document.getElementById("users-table-body");
  const companiesTableBody = document.getElementById("companies-table-body");
  const jobsTableBody = document.getElementById("jobs-table-body");

  // Delete Confirmation Modal
  const deleteModalEl = document.getElementById("vhDeleteConfirmModal");
  const deleteConfirmText = document.getElementById("vhDeleteConfirmText");
  const deleteConfirmBtn = document.getElementById("vhDeleteConfirmBtn");
  let pendingDeleteAction = null;

  // Toast Notification Helper
  function showToast(message, variant = "primary") {
    const container = document.getElementById("vhToastContainer");
    if (!container) return;

    const iconMap = {
      success: "bi-check-circle-fill text-success",
      warning: "bi-exclamation-triangle-fill text-warning",
      danger: "bi-trash-fill text-danger",
      primary: "bi-info-circle-fill text-primary"
    };

    const toastEl = document.createElement("div");
    toastEl.className = "toast align-items-center bg-white border shadow-sm";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    toastEl.setAttribute("aria-atomic", "true");

    toastEl.innerHTML = `
      <div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2 small fw-medium text-dark">
          <i class="bi ${iconMap[variant] || iconMap.primary}" aria-hidden="true"></i>
          <span>${message}</span>
        </div>
        <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>
    `;

    container.appendChild(toastEl);

    if (typeof bootstrap !== "undefined") {
      const toastInstance = new bootstrap.Toast(toastEl, { delay: 3200 });
      toastInstance.show();
      toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove());
    }
  }

  function openDeleteConfirmation(description, onConfirm) {
    pendingDeleteAction = onConfirm;
    if (deleteConfirmText) deleteConfirmText.textContent = description;
    if (deleteModalEl && typeof bootstrap !== "undefined") {
      bootstrap.Modal.getOrCreateInstance(deleteModalEl).show();
    }
  }

  if (deleteConfirmBtn) {
    deleteConfirmBtn.addEventListener("click", () => {
      if (typeof pendingDeleteAction === "function") {
        pendingDeleteAction();
      }
      pendingDeleteAction = null;
      if (deleteModalEl && typeof bootstrap !== "undefined") {
        bootstrap.Modal.getOrCreateInstance(deleteModalEl).hide();
      }
    });
  }

  // Update KPIs & Sidebar Counters
  function updateKPIs() {
    const activeUsersCount = usersData.filter((u) => u.status === "Active").length;
    const verifiedCompaniesCount = companiesData.filter((c) => c.status === "Verified").length;
    const pendingCompaniesCount = companiesData.filter((c) => c.status === "Pending").length;
    const publishedJobsCount = jobsData.filter((j) => j.status === "Published").length;
    const flaggedJobsCount = jobsData.filter((j) => j.status === "Flagged").length;
    const suspendedUsersCount = usersData.filter((u) => u.status === "Suspended").length;

    if (kpiTotalUsers) kpiTotalUsers.textContent = String(usersData.length);
    if (kpiUsersSub) kpiUsersSub.textContent = `${activeUsersCount} active · ${suspendedUsersCount} suspended`;

    if (kpiVerifiedCompanies) kpiVerifiedCompanies.textContent = String(verifiedCompaniesCount);
    if (kpiCompaniesSub) kpiCompaniesSub.textContent = `${pendingCompaniesCount} pending review`;

    if (kpiActiveJobs) kpiActiveJobs.textContent = String(publishedJobsCount);
    if (kpiJobsSub) kpiJobsSub.textContent = `${jobsData.length} total listings`;

    const totalFlagged = flaggedJobsCount + pendingCompaniesCount;
    if (kpiFlaggedItems) kpiFlaggedItems.textContent = String(totalFlagged);
    if (kpiFlaggedSub) {
      kpiFlaggedSub.textContent = `${flaggedJobsCount} flagged jobs · ${pendingCompaniesCount} pending`;
    }

    if (navCountUsers) navCountUsers.textContent = String(usersData.length);
    if (navCountCompanies) navCountCompanies.textContent = String(companiesData.length);
    if (navCountJobs) navCountJobs.textContent = String(jobsData.length);
  }

  // Render Users Table
  function renderUsersTable() {
    if (!usersTableBody) return;
    const query = (usersSearchInput ? usersSearchInput.value : "").trim().toLowerCase();
    const statusFilter = usersStatusFilter ? usersStatusFilter.value : "";

    const filtered = usersData.filter((user) => {
      const matchesQuery =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.role.toLowerCase().includes(query);
      const matchesStatus = !statusFilter || user.status === statusFilter;
      return matchesQuery && matchesStatus;
    });

    if (filtered.length === 0) {
      usersTableBody.innerHTML = `
        <tr>
          <td colspan="5" class="text-center py-5 text-muted">
            No users match your current search or status filter.
          </td>
        </tr>
      `;
      return;
    }

    usersTableBody.innerHTML = filtered
      .map((user) => {
        const isActive = user.status === "Active";
        const statusBadge = isActive
          ? `<span class="vh-status-pill vh-skill-verified"><i class="bi bi-check-circle-fill" aria-hidden="true"></i> Active</span>`
          : `<span class="vh-status-pill vh-skill-gap"><i class="bi bi-slash-circle-fill" aria-hidden="true"></i> Suspended</span>`;

        const toggleBtnLabel = isActive ? "Suspend" : "Activate";
        const toggleBtnClass = isActive ? "btn-outline-warning" : "btn-outline-success";

        return `
          <tr>
            <td>
              <div class="fw-semibold text-dark">${user.name}</div>
              <div class="small text-muted">${user.email}</div>
            </td>
            <td>
              <span class="small fw-medium text-secondary">${user.role}</span>
            </td>
            <td class="text-end vh-tabular fw-semibold">${user.verifiedSkills}</td>
            <td>${statusBadge}</td>
            <td class="text-end">
              <div class="d-inline-flex gap-1">
                <button
                  type="button"
                  class="btn btn-sm ${toggleBtnClass} js-user-toggle"
                  data-user-id="${user.id}"
                >
                  ${toggleBtnLabel}
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-danger js-user-delete"
                  data-user-id="${user.id}"
                  aria-label="Delete ${user.name}"
                >
                  <i class="bi bi-trash" aria-hidden="true"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  // Render Companies Table
  function renderCompaniesTable() {
    if (!companiesTableBody) return;
    const query = (companiesSearchInput ? companiesSearchInput.value : "").trim().toLowerCase();
    const statusFilter = companiesStatusFilter ? companiesStatusFilter.value : "";

    const filtered = companiesData.filter((company) => {
      const matchesQuery =
        !query ||
        company.name.toLowerCase().includes(query) ||
        company.industry.toLowerCase().includes(query) ||
        company.location.toLowerCase().includes(query);
      const matchesStatus = !statusFilter || company.status === statusFilter;
      return matchesQuery && matchesStatus;
    });

    if (filtered.length === 0) {
      companiesTableBody.innerHTML = `
        <tr>
          <td colspan="5" class="text-center py-5 text-muted">
            No companies match your current search or verification filter.
          </td>
        </tr>
      `;
      return;
    }

    companiesTableBody.innerHTML = filtered
      .map((company) => {
        let statusBadge = `<span class="vh-status-pill vh-skill-missing"><i class="bi bi-hourglass-split" aria-hidden="true"></i> Pending</span>`;
        if (company.status === "Verified") {
          statusBadge = `<span class="vh-status-pill vh-skill-verified"><i class="bi bi-patch-check-fill" aria-hidden="true"></i> Verified</span>`;
        } else if (company.status === "Rejected") {
          statusBadge = `<span class="vh-status-pill vh-skill-gap"><i class="bi bi-x-circle-fill" aria-hidden="true"></i> Rejected</span>`;
        }

        return `
          <tr>
            <td>
              <div class="fw-semibold text-dark">${company.name}</div>
              <div class="small text-muted">${company.location}</div>
            </td>
            <td class="small text-secondary">${company.industry}</td>
            <td>${statusBadge}</td>
            <td class="text-end vh-tabular fw-semibold">${company.activeJobs}</td>
            <td class="text-end">
              <div class="d-inline-flex gap-1">
                <button
                  type="button"
                  class="btn btn-sm btn-outline-success js-company-approve"
                  data-company-id="${company.id}"
                  ${company.status === "Verified" ? "disabled" : ""}
                >
                  Approve
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-danger js-company-reject"
                  data-company-id="${company.id}"
                  ${company.status === "Rejected" ? "disabled" : ""}
                >
                  Reject
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  // Render Jobs Moderation Table
  function renderJobsTable() {
    if (!jobsTableBody) return;
    const query = (jobsSearchInput ? jobsSearchInput.value : "").trim().toLowerCase();
    const statusFilter = jobsStatusFilter ? jobsStatusFilter.value : "";

    const filtered = jobsData.filter((job) => {
      const matchesQuery =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.company.toLowerCase().includes(query);
      const matchesStatus = !statusFilter || job.status === statusFilter;
      return matchesQuery && matchesStatus;
    });

    if (filtered.length === 0) {
      jobsTableBody.innerHTML = `
        <tr>
          <td colspan="6" class="text-center py-5 text-muted">
            No job postings match your current search or moderation filter.
          </td>
        </tr>
      `;
      return;
    }

    jobsTableBody.innerHTML = filtered
      .map((job) => {
        let statusBadge = `<span class="vh-status-pill vh-skill-verified"><i class="bi bi-check-circle-fill" aria-hidden="true"></i> Published</span>`;
        if (job.status === "Flagged") {
          statusBadge = `<span class="vh-status-pill vh-skill-missing"><i class="bi bi-flag-fill" aria-hidden="true"></i> Flagged</span>`;
        } else if (job.status === "Closed") {
          statusBadge = `<span class="vh-status-pill vh-status-neutral"><i class="bi bi-archive-fill" aria-hidden="true"></i> Closed</span>`;
        }

        return `
          <tr>
            <td>
              <a href="job-details.html?id=${job.id}" class="fw-semibold text-dark text-decoration-none">
                ${job.title}
              </a>
              <div class="small text-muted">${job.workMode} &middot; ${job.location}</div>
            </td>
            <td class="small fw-medium text-secondary">${job.company}</td>
            <td class="small text-muted">${job.postedDate}</td>
            <td class="text-end vh-tabular fw-semibold">${job.applicantsCount}</td>
            <td>${statusBadge}</td>
            <td class="text-end">
              <div class="d-inline-flex gap-1">
                <button
                  type="button"
                  class="btn btn-sm btn-outline-success js-job-publish"
                  data-job-id="${job.id}"
                  ${job.status === "Published" ? "disabled" : ""}
                >
                  Publish
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-warning js-job-flag"
                  data-job-id="${job.id}"
                  ${job.status === "Flagged" ? "disabled" : ""}
                >
                  Flag
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-secondary js-job-close"
                  data-job-id="${job.id}"
                  ${job.status === "Closed" ? "disabled" : ""}
                >
                  Close
                </button>
                <button
                  type="button"
                  class="btn btn-sm btn-outline-danger js-job-delete"
                  data-job-id="${job.id}"
                  aria-label="Delete ${job.title}"
                >
                  <i class="bi bi-trash" aria-hidden="true"></i>
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderAll() {
    updateKPIs();
    renderUsersTable();
    renderCompaniesTable();
    renderJobsTable();
  }

  // Sidebar Tab Switching
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.dataset.adminTab;
      tabButtons.forEach((b) => {
        const isTarget = b.dataset.adminTab === targetTab;
        b.classList.toggle("active", isTarget);
        b.setAttribute("aria-selected", String(isTarget));
      });

      Object.entries(views).forEach(([key, sectionEl]) => {
        if (sectionEl) {
          sectionEl.classList.toggle("d-none", key !== targetTab);
        }
      });
    });
  });

  // Search & Status Filter Events
  if (usersSearchInput) usersSearchInput.addEventListener("input", renderUsersTable);
  if (usersStatusFilter) usersStatusFilter.addEventListener("change", renderUsersTable);
  if (companiesSearchInput) companiesSearchInput.addEventListener("input", renderCompaniesTable);
  if (companiesStatusFilter) companiesStatusFilter.addEventListener("change", renderCompaniesTable);
  if (jobsSearchInput) jobsSearchInput.addEventListener("input", renderJobsTable);
  if (jobsStatusFilter) jobsStatusFilter.addEventListener("change", renderJobsTable);

  // Delegated Actions: Users Table
  if (usersTableBody) {
    usersTableBody.addEventListener("click", (e) => {
      const toggleBtn = e.target.closest(".js-user-toggle");
      if (toggleBtn) {
        const userId = Number(toggleBtn.dataset.userId);
        const user = usersData.find((u) => u.id === userId);
        if (!user) return;
        user.status = user.status === "Active" ? "Suspended" : "Active";
        renderAll();
        showToast(
          `User status updated: ${user.name} is now ${user.status}.`,
          user.status === "Active" ? "success" : "warning"
        );
        return;
      }

      const deleteBtn = e.target.closest(".js-user-delete");
      if (deleteBtn) {
        const userId = Number(deleteBtn.dataset.userId);
        const user = usersData.find((u) => u.id === userId);
        if (!user) return;
        openDeleteConfirmation(
          `Remove user "${user.name}" (${user.email}) from the platform?`,
          () => {
            usersData = usersData.filter((u) => u.id !== userId);
            renderAll();
            showToast(`Removed user "${user.name}".`, "danger");
          }
        );
      }
    });
  }

  // Delegated Actions: Companies Table
  if (companiesTableBody) {
    companiesTableBody.addEventListener("click", (e) => {
      const approveBtn = e.target.closest(".js-company-approve");
      if (approveBtn) {
        const companyId = Number(approveBtn.dataset.companyId);
        const company = companiesData.find((c) => c.id === companyId);
        if (!company) return;
        company.status = "Verified";
        renderAll();
        showToast(`Company "${company.name}" verified successfully.`, "success");
        return;
      }

      const rejectBtn = e.target.closest(".js-company-reject");
      if (rejectBtn) {
        const companyId = Number(rejectBtn.dataset.companyId);
        const company = companiesData.find((c) => c.id === companyId);
        if (!company) return;
        company.status = "Rejected";
        renderAll();
        showToast(`Company "${company.name}" marked as Rejected.`, "warning");
      }
    });
  }

  // Delegated Actions: Jobs Moderation Table
  if (jobsTableBody) {
    jobsTableBody.addEventListener("click", (e) => {
      const publishBtn = e.target.closest(".js-job-publish");
      if (publishBtn) {
        const jobId = Number(publishBtn.dataset.jobId);
        const job = jobsData.find((j) => j.id === jobId);
        if (!job) return;
        job.status = "Published";
        renderAll();
        showToast(`"${job.title}" is now Published.`, "success");
        return;
      }

      const flagBtn = e.target.closest(".js-job-flag");
      if (flagBtn) {
        const jobId = Number(flagBtn.dataset.jobId);
        const job = jobsData.find((j) => j.id === jobId);
        if (!job) return;
        job.status = "Flagged";
        renderAll();
        showToast(`"${job.title}" flagged for moderation review.`, "warning");
        return;
      }

      const closeBtn = e.target.closest(".js-job-close");
      if (closeBtn) {
        const jobId = Number(closeBtn.dataset.jobId);
        const job = jobsData.find((j) => j.id === jobId);
        if (!job) return;
        job.status = "Closed";
        renderAll();
        showToast(`"${job.title}" has been Closed.`, "primary");
        return;
      }

      const deleteBtn = e.target.closest(".js-job-delete");
      if (deleteBtn) {
        const jobId = Number(deleteBtn.dataset.jobId);
        const job = jobsData.find((j) => j.id === jobId);
        if (!job) return;
        openDeleteConfirmation(
          `Permanently remove "${job.title}" by ${job.company}?`,
          () => {
            jobsData = jobsData.filter((j) => j.id !== jobId);
            renderAll();
            showToast(`Deleted job posting "${job.title}".`, "danger");
          }
        );
      }
    });
  }

  // Reset Demo Data Button
  const resetDemoBtn = document.getElementById("admin-reset-demo-btn");
  if (resetDemoBtn) {
    resetDemoBtn.addEventListener("click", () => {
      cloneInitialData();
      if (usersSearchInput) usersSearchInput.value = "";
      if (usersStatusFilter) usersStatusFilter.value = "";
      if (companiesSearchInput) companiesSearchInput.value = "";
      if (companiesStatusFilter) companiesStatusFilter.value = "";
      if (jobsSearchInput) jobsSearchInput.value = "";
      if (jobsStatusFilter) jobsStatusFilter.value = "";
      renderAll();
      showToast("Demo moderation datasets restored.", "primary");
    });
  }

  // Initial Render
  renderAll();
});
