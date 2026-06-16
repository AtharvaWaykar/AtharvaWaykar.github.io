import { certifications, experiences, projects, skills } from "./content.js";

const bodyPage = document.body.dataset.page;
const projectGrid = document.querySelector("#project-grid");
const experienceCard = document.querySelector("#experience-card");
const certificationsGrid = document.querySelector("#certifications");
const skillsGrid = document.querySelector("#skills-grid");
const modal = document.querySelector("#project-modal");
const modalTitle = document.querySelector("#modal-title");
const modalSubtitle = document.querySelector("#modal-subtitle");
const modalTags = document.querySelector("#modal-tags");
const modalMedia = document.querySelector("#modal-media");
const modalBullets = document.querySelector("#modal-bullets");
const modalLinks = document.querySelector("#modal-links");
const closeModalButton = document.querySelector("[data-close-modal]");

function setActiveNav() {
  const activeLink = document.querySelector(`[data-nav="${bodyPage}"]`);
  if (activeLink) {
    activeLink.setAttribute("aria-current", "page");
  }
}

function getYoutubeId(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace("/", "");
    }

    return parsed.searchParams.get("v") || "";
  } catch {
    return "";
  }
}

function mediaImageStyle(media) {
  if (media.fit === "contain") {
    return 'style="object-fit: contain; background: #fff;"';
  }

  return "";
}

function formatExperienceMeta(item) {
  return item.location ? `${item.location} - ${item.timeframe}` : item.timeframe;
}

function renderProjects() {
  if (!projectGrid) return;

  projectGrid.innerHTML = projects
    .map((project, index) => {
      const shortBullets = project.bullets.slice(0, 2);
      const tags = project.tags.slice(0, 4);

      return `
        <article class="project-card" style="--accent: ${project.accent};">
          <div class="project-header">
            <div>
              <p class="eyebrow">Project ${String(index + 1).padStart(2, "0")}</p>
              <h2 class="project-title">${project.title}</h2>
              <div class="project-meta">${project.date}</div>
            </div>
          </div>
          <p class="project-summary">${project.summary}</p>
          <ul class="project-list">
            ${shortBullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
          <div class="tag-row">
            ${tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
          ${project.media.length ? projectCompactMedia(project) : ""}
          <div class="project-card-actions">
            <button class="project-link" type="button" data-open-project="${project.title}">
              Open details
            </button>
            ${project.links
              .map(
                (link) =>
                  `<a class="project-link" href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`,
              )
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function projectCompactMedia(project) {
  const media = project.media[0];
  if (media.type === "video") {
    return `
      <div class="project-media">
        <figure class="project-preview">
          <video controls preload="metadata" poster="${media.poster ?? ""}">
            <source src="${media.src}" type="video/mp4" />
          </video>
        </figure>
      </div>
    `;
  }

  if (media.type === "youtube") {
    const youtubeId = getYoutubeId(media.src);
    const thumbnail = youtubeId
      ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
      : "";

    return `
      <div class="project-media">
        <a class="project-preview project-preview-link" href="${media.src}" target="_blank" rel="noreferrer">
          <img src="${thumbnail}" alt="${media.alt}" loading="lazy" />
          <span class="project-preview-badge">Watch demo</span>
        </a>
      </div>
    `;
  }

  return `
    <div class="project-media">
      <figure class="project-preview">
        <img src="${media.src}" alt="${media.alt}" loading="lazy" ${mediaImageStyle(media)} />
      </figure>
    </div>
  `;
}

function renderExperience() {
  if (!experienceCard) return;

  experienceCard.innerHTML = experiences
    .map(
      (item) => `
        <article class="experience-entry">
          <div class="experience-top">
            <div>
              <p class="eyebrow">${item.organization}</p>
              <h2 class="experience-role">${item.role}</h2>
              <p class="experience-company">${formatExperienceMeta(item)}</p>
            </div>
          </div>
          <div class="timeline">
            ${item.bullets
              .map(
                (bullet) => `
                  <article class="timeline-item">
                    <p>${bullet}</p>
                  </article>
                `,
              )
              .join("")}
          </div>
        </article>
      `,
    )
    .join("");
}

function renderCertifications() {
  if (!certificationsGrid) return;

  certificationsGrid.innerHTML = certifications
    .map(
      (cert) => `
        <article class="cert-card">
          <p class="cert-label">${cert.issuer}</p>
          <h2>${cert.name}</h2>
          <p>${cert.date}</p>
          ${cert.href ? `<a class="project-link" href="${cert.href}" target="_blank" rel="noreferrer">Credly</a>` : ""}
        </article>
      `,
    )
    .join("");
}

function renderSkills() {
  if (!skillsGrid) return;

  skillsGrid.innerHTML = skills
    .map(
      (group) => `
        <article class="skill-card">
          <h2>${group.category}</h2>
          <div class="skill-chips">
            ${group.items.map((item) => `<span class="skill-chip">${item}</span>`).join("")}
          </div>
        </article>
      `,
    )
    .join("");
}

function projectMediaMarkup(project) {
  if (!project.media.length) {
    return "";
  }

  return `
    <div class="media-stack">
      ${project.media
        .map((media) => {
          if (media.type === "video") {
            return `
              <figure class="media-frame">
                <video controls preload="metadata" poster="${media.poster ?? ""}">
                  <source src="${media.src}" type="video/mp4" />
                </video>
              </figure>
            `;
          }

          if (media.type === "youtube") {
            const youtubeId = getYoutubeId(media.src);
            return `
              <figure class="media-frame media-frame-video">
                <iframe
                  src="https://www.youtube.com/embed/${youtubeId}"
                  title="${media.alt}"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowfullscreen
                ></iframe>
              </figure>
            `;
          }

          return `
            <figure class="media-frame">
              <img src="${media.src}" alt="${media.alt}" loading="lazy" ${mediaImageStyle(media)} />
            </figure>
          `;
        })
        .join("")}
    </div>
  `;
}

function openProject(title) {
  if (!modal) return;
  const project = projects.find((item) => item.title === title);
  if (!project) return;

  modalTitle.textContent = project.title;
  modalSubtitle.textContent = `${project.date} - ${project.summary}`;
  modalTags.innerHTML = project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
  const hasMedia = project.media.length > 0;
  modalMedia.hidden = !hasMedia;
  modalMedia.innerHTML = projectMediaMarkup(project);
  modal.querySelector(".modal-body")?.classList.toggle("no-media", !hasMedia);
  modalBullets.innerHTML = project.bullets.map((bullet) => `<li>${bullet}</li>`).join("");

  const links = project.links.length ? project.links : [{ label: "No link yet", href: "#" }];
  modalLinks.innerHTML = links
    .map((link) =>
      link.href === "#"
        ? `<span class="modal-link">${link.label}</span>`
        : `<a class="modal-link" href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`,
    )
    .join("");

  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  if (!modal) return;
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function wireModal() {
  if (!modal || !closeModalButton) return;

  document.addEventListener("click", (event) => {
    const openButton = event.target.closest("[data-open-project]");
    if (openButton) {
      openProject(openButton.dataset.openProject);
    }
  });

  closeModalButton.addEventListener("click", closeProject);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeProject();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeProject();
    }
  });
}

setActiveNav();
renderProjects();
renderExperience();
renderCertifications();
renderSkills();
wireModal();
