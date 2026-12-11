/*CASE STUDY*/

(function () {
  "use strict";

  const root = document.getElementById("case-study-root");

  if (!root) return;

  const LANGS = ["fr", "en", "kr"];

  const savedLang = localStorage.getItem("lang");

  const currentLang =
    LANGS.includes(savedLang)
      ? savedLang
      : "fr";
  const UI = {
    fr: {
      back: "← Retour à tous les projets",
      context: "Contexte",
      missions: "Missions",
      result: "Résultat",
      tools: "Outils",
      role: "Rôle",
      period: "Période",
      challenge: "Défi",
      solution: "Solution"
    },

    en: {
      back: "← Back to all projects",
      context: "Context",
      missions: "Responsibilities",
      result: "Outcome",
      tools: "Tools",
      role: "Role",
      period: "Period",
      challenge: "Challenge",
      solution: "Solution"
    },

    kr: {
      back: "← 전체 프로젝트로 돌아가기",
      context: "배경",
      missions: "주요 업무",
      result: "결과",
      tools: "사용 도구",
      role: "담당 역할",
      period: "기간",
      challenge: "과제",
      solution: "해결 방법"
    }
  };

const ui = UI[currentLang] || UI.fr;
  const params =
    new URLSearchParams(window.location.search);

  const projectId =
    params.get("id");

  const technicalData =
    PROJECTS?.[projectId];

  const textData =
    CONTENT?.[currentLang]?.projectDetails?.[projectId] ||
    CONTENT?.fr?.projectDetails?.[projectId];


  /*Projet introuvable*/

  if (
    !projectId ||
    !technicalData ||
    !textData
  ) {
    root.innerHTML = `
      <section class="case-hero">
        <div class="container">

          <p class="section-label">
            Projet introuvable
          </p>

          <h1 class="case-title">
            Ce projet n'existe pas encore.
          </h1>

          <p class="case-intro">
            Retourne à la page projets pour choisir une étude de cas disponible.
          </p>

          <a
            class="btn btn-primary"
            href="projects.html">
            Voir les projets
          </a>

        </div>
      </section>
    `;

    return;
  }


  /*Configuration projet*/

  document.documentElement.style.setProperty(
    "--case-accent",
    technicalData.accent || "#c1272d"
  );

  document.title =
    `${textData.hero.title} — Schmide Dorante`;


  /*Rendu de la page*/
  
  root.innerHTML = `
    ${renderHero(technicalData, textData)}
    ${renderCompactProjectInfo(textData)}
    ${renderListSection(textData.objectives)}
    ${renderStepsSection(textData.process)}
    ${renderListSection(textData.deliverables)}
    ${renderGallery(technicalData.gallery, textData.hero.title)}
    ${renderKpis(textData.kpis)}
    ${renderChallenges(textData.challenges)}
    ${renderEditions(textData.editions, technicalData.editions)}
    ${renderReflection(textData.reflection)}
    ${renderRelatedProjects(projectId)}
  `;


  /*HERO*/

  function renderHero(project, content) {
    return `
      <section class="case-hero">
        <div class="container case-hero-inner">
          <div class="case-hero-content">
              <a
                class="case-back-link"
                href="projects.html">
                ${escapeHtml(ui.back)}
              </a>

            <span class="section-label">
              ${escapeHtml(
                content.hero.eyebrow ||
                "Case Study"
              )}
            </span>

            <h1 class="case-title">
              ${escapeHtml(
                content.hero.title
              )}
            </h1>

            <p class="case-subtitle">
              ${escapeHtml(
                content.hero.subtitle
              )}
            </p>

            <p class="case-intro">
              ${escapeHtml(
                content.hero.intro
              )}
            </p>

          </div>

          <div class="case-hero-visual">

            <img
              src="${escapeAttr(project.heroImage)}"
              alt="${escapeAttr(content.hero.title)}">

          </div>

        </div>

      </section>
    `;
  }


  /* OVERVIEW */

  function renderOverview(content) {
    const overview =
      content?.overview;

    if (!overview) return "";

    return `
      <section class="case-section">

        <div class="container">

          <div class="case-meta-grid">

            ${renderMetaItem(
              "Client",
              overview.client
            )}

            ${renderMetaItem(
              "Rôle",
              overview.role
            )}

            ${renderMetaItem(
              "Durée",
              overview.duration
            )}

            ${renderMetaItem(
              "Région",
              overview.region
            )}

            ${renderMetaItem(
              "Langues",
              Array.isArray(overview.languages)
                ? overview.languages.join(", ")
                : overview.languages || ""
            )}

            ${renderMetaItem(
              "Outils",
              Array.isArray(overview.tools)
                ? overview.tools.join(", ")
                : overview.tools || ""
            )}

          </div>

        </div>

      </section>
    `;
  }


  function renderMetaItem(label, value) {
    return `
      <div>

        <span>
          ${escapeHtml(label)}
        </span>

        <p>
          ${escapeHtml(value)}
        </p>

      </div>
    `;
  }

  function renderCompactProjectInfo(content) {
    const overview = content?.overview || {};

    const tools = Array.isArray(overview.tools)
      ? overview.tools
      : [];

    const missions = Array.isArray(content?.role?.cards)
      ? content.role.cards
      : [];

    const resultText =
      content?.result?.text ||
      content?.reflection?.text ||
      "";

    return `
      <section class="case-section case-summary">
        <div class="container case-summary-grid">

          <div class="case-summary-main">

            ${
              content?.context?.text
                ? `
                  <div class="case-summary-block">
                    <span class="case-summary-label">
                      ${escapeHtml(ui.context)}
                    </span>

                    <p>
                      ${escapeHtml(content.context.text)}
                    </p>
                  </div>
                `
                : ""
            }

            ${
              missions.length
                ? `
                  <div class="case-summary-block">
                    <span class="case-summary-label">
                      ${escapeHtml(ui.missions)}
                    </span>

                    <ul class="case-summary-missions">
                      ${missions
                        .map(
                          (mission) => `
                            <li>
                              <strong>${escapeHtml(mission.title)}</strong>
                              <span>${escapeHtml(mission.description)}</span>
                            </li>
                          `
                        )
                        .join("")}
                    </ul>
                  </div>
                `
                : ""
            }

            ${
              resultText
                ? `
                  <div class="case-summary-block">
                    <span class="case-summary-label">
                      ${escapeHtml(ui.result)}
                    </span>

                    <p>
                      ${escapeHtml(resultText)}
                    </p>
                  </div>
                `
                : ""
            }

          </div>

          <aside class="case-summary-sidebar">

            ${
              tools.length
                ? `
                  <div class="case-sidebar-section">
                    <span class="case-sidebar-label">
                      ${escapeHtml(ui.tools)}
                    </span>

                    <div class="case-sidebar-tags">
                      ${tools
                        .map(
                          (tool) => `
                            <span>${escapeHtml(tool)}</span>
                          `
                        )
                        .join("")}
                    </div>
                  </div>
                `
                : ""
            }

            ${
              overview.role
                ? `
                  <div class="case-sidebar-section">
                    <span class="case-sidebar-label">
                      ${escapeHtml(ui.role)}
                    </span>

                    <strong>
                      ${escapeHtml(overview.role)}
                    </strong>
                  </div>
                `
                : ""
            }

            ${
              overview.duration
                ? `
                  <div class="case-sidebar-section">
                    <span class="case-sidebar-label">
                      ${escapeHtml(ui.period)}
                    </span>

                    <strong>
                      ${escapeHtml(overview.duration)}
                    </strong>
                  </div>
                `
                : ""
            }

          </aside>

        </div>
      </section>
    `;
  }
  
  /*GALERIE*/

  function renderGallery(images, title) {
    if (
      !Array.isArray(images) ||
      images.length === 0
    ) {
      return "";
    }

    return `
      <section class="case-section case-gallery-section">

        <div class="container">

          <div class="case-gallery">

            ${images
              .map(
                (image, index) => `
                  <figure class="case-gallery-item">

                    <img
                      src="${escapeAttr(image)}"
                      alt="${escapeAttr(title)} — visuel ${index + 1}"
                      loading="lazy">

                  </figure>
                `
              )
              .join("")}

          </div>

        </div>

      </section>
    `;
  }


  /*SECTION TEXTE*/

  function renderTextSection(section) {
    if (
      !section ||
      !section.title ||
      !section.text
    ) {
      return "";
    }

    return `
      <section class="case-section">

        <div class="container case-grid">

          <h2>
            ${escapeHtml(section.title)}
          </h2>

          <p>
            ${escapeHtml(section.text)}
          </p>

        </div>

      </section>
    `;
  }


  /*SECTION LISTE*/

  function renderListSection(section) {
    if (
      !section ||
      !Array.isArray(section.items)
    ) {
      return "";
    }

    return `
      <section class="case-section">

        <div class="container case-grid">

          <h2>
            ${escapeHtml(section.title)}
          </h2>

          <div class="case-list">

            ${section.items
              .map(
                (item) =>
                  `<p>${escapeHtml(item)}</p>`
              )
              .join("")}

          </div>

        </div>

      </section>
    `;
  }


  /*CARTES*/

  function renderCardsSection(section) {
    if (
      !section ||
      !Array.isArray(section.cards)
    ) {
      return "";
    }

    return `
      <section class="case-section case-section-alt">

        <div class="container case-grid">

          <h2>
            ${escapeHtml(section.title)}
          </h2>

          <div class="case-cards">

            ${section.cards
              .map(
                (card) => `
                  <article>

                    <h3>
                      ${escapeHtml(card.title)}
                    </h3>

                    <p>
                      ${escapeHtml(card.description)}
                    </p>

                  </article>
                `
              )
              .join("")}

          </div>

        </div>

      </section>
    `;
  }


  /*PROCESS*/

  function renderStepsSection(section) {
    if (
      !section ||
      !Array.isArray(section.steps)
    ) {
      return "";
    }

    return `
      <section class="case-section">

        <div class="container case-grid">

          <h2>
            ${escapeHtml(section.title)}
          </h2>

          <div class="case-steps">

            ${section.steps
              .map(
                (step, index) => `
                  <article class="case-step">

                    <span>
                      ${String(index + 1).padStart(2, "0")}
                    </span>

                    <div>

                      <h3>
                        ${escapeHtml(step.title)}
                      </h3>

                      <p>
                        ${escapeHtml(step.description)}
                      </p>

                    </div>

                  </article>
                `
              )
              .join("")}

          </div>

        </div>

      </section>
    `;
  }


  /*KPI*/

  function renderKpis(section) {
    if (
      !section ||
      !Array.isArray(section.items)
    ) {
      return "";
    }

    return `
      <section class="case-section case-section-alt">

        <div class="container">

          <h2 class="case-section-title">
            ${escapeHtml(section.title)}
          </h2>

          <div class="case-kpis">

            ${section.items
              .map(
                (kpi) => `
                  <div class="case-kpi">

                    <span>
                      ${escapeHtml(kpi.value)}
                    </span>

                    <p>
                      ${escapeHtml(kpi.label)}
                    </p>

                  </div>
                `
              )
              .join("")}

          </div>

        </div>

      </section>
    `;
  }


  /*CHALLENGES */

  function renderChallenges(section) {
    if (
      !section ||
      !Array.isArray(section.items)
    ) {
      return "";
    }

    return `
      <section class="case-section">

        <div class="container case-grid">

          <h2>
            ${escapeHtml(section.title)}
          </h2>

          <div class="case-challenges">

            ${section.items
              .map(
                (item) => `
                  <article>
                    <span>
                      ${escapeHtml(ui.challenge)}
                    </span>

                    <p>
                      ${escapeHtml(item.problem)}
                    </p>

                    <span>
                      ${escapeHtml(ui.solution)}
                    </span>

                    <p>
                      ${escapeHtml(item.solution)}
                    </p>

                  </article>
                `
              )
              .join("")}

          </div>

        </div>

      </section>
    `;
  }


  /*RÉFLEXION*/

  function renderReflection(section) {
    if (
      !section ||
      !section.title ||
      !section.text
    ) {
      return "";
    }

    return `
      <section class="case-section case-reflection">

        <div class="container case-grid">

          <h2>
            ${escapeHtml(section.title)}
          </h2>

          <p>
            ${escapeHtml(section.text)}
          </p>

        </div>

      </section>
    `;
  }

/*ÉDITIONS DU PROJET*/

function renderEditions(section, media = {}) {

  if (!Array.isArray(section?.items) || !section.items.length) {
    return "";
  }

  const labels = {
    fr: {
      title: "Les différentes éditions",
      objectives: "Objectifs",
      contributions: "Mes contributions",
      kpis: "Chiffres clés",
      posters: "Affiches",
      visuals: "Visuels digitaux",
      video: "Vidéo récapitulative"
    },

    en: {
      title: "Challenge editions",
      objectives: "Objectives",
      contributions: "My contributions",
      kpis: "Key figures",
      posters: "Posters",
      visuals: "Digital visuals",
      video: "Recap video"
    },

    kr: {
      title: "챌린지 에디션",
      objectives: "목표",
      contributions: "주요 기여",
      kpis: "주요 성과",
      posters: "포스터",
      visuals: "디지털 콘텐츠",
      video: "하이라이트 영상"
    }
  };

  const label = labels[currentLang] || labels.fr;

  return `
    <section class="case-section case-editions">

      <div class="container">

        <h2 class="case-section-title">
          ${escapeHtml(section.title || label.title)}
        </h2>

        ${section.items.map((edition) => {

          const assets = media?.[edition.id] || {};

          return `
            <article class="case-edition" id="${escapeAttr(edition.id)}">

              <div class="case-edition-header">

                <div>

                  <span class="case-edition-number">
                    ${escapeHtml(edition.number)}
                  </span>

                  <h3 class="case-edition-title">
                    ${escapeHtml(edition.title)}
                  </h3>

                  <p class="case-edition-subtitle">
                    ${escapeHtml(edition.subtitle)}
                  </p>

                  <div class="case-edition-meta">

                    ${edition.date ? `
                      <span>${escapeHtml(edition.date)}</span>
                    ` : ""}

                    ${edition.platform ? `
                      <span>${escapeHtml(edition.platform)}</span>
                    ` : ""}

                  </div>

                </div>

                ${assets.logo ? `
                  <div class="case-edition-logo">
                    <img
                      src="${escapeAttr(assets.logo)}"
                      alt="${escapeAttr(edition.title)}"
                      loading="lazy">
                  </div>
                ` : ""}

              </div>

              ${edition.description ? `
                <p class="case-edition-description">
                  ${escapeHtml(edition.description)}
                </p>
              ` : ""}

              ${renderEditionList(
                label.objectives,
                edition.objectives
              )}

              ${renderEditionList(
                label.contributions,
                edition.contributions
              )}

              ${Array.isArray(edition.kpis) && edition.kpis.length ? `
                <div class="case-edition-block">

                  <h4>${escapeHtml(label.kpis)}</h4>

                  <div class="case-edition-kpis">

                    ${edition.kpis.map((kpi) => `
                      <div class="case-edition-kpi">

                        <strong>
                          ${escapeHtml(kpi.value)}
                        </strong>

                        <span>
                          ${escapeHtml(kpi.label)}
                        </span>

                      </div>
                    `).join("")}

                  </div>

                </div>
              ` : ""}

              ${renderEditionImages(
                label.posters,
                assets.posters
              )}

              ${renderEditionImages(
                label.visuals,
                assets.digitalVisuals
              )}

              ${renderEditionVideo(
                assets.video,
                label.video
              )}

              ${edition.reflection ? `
                <p class="case-edition-reflection">
                  ${escapeHtml(edition.reflection)}
                </p>
              ` : ""}

            </article>
          `;

        }).join("")}

      </div>

    </section>
  `;
}

function renderEditionList(title, items) {

  if (!Array.isArray(items) || !items.length) {
    return "";
  }

  return `
    <div class="case-edition-block">

      <h4>${escapeHtml(title)}</h4>

      <ul class="case-edition-list">

        ${items.map((item) => `
          <li>${escapeHtml(item)}</li>
        `).join("")}

      </ul>

    </div>
  `;
}

function renderEditionImages(title, images) {

  if (!Array.isArray(images) || !images.length) {
    return "";
  }

  return `
    <div class="case-edition-block">

      <h4>${escapeHtml(title)}</h4>

      <div class="case-edition-media-grid">

        ${images.map((image, index) => `
          <figure class="case-edition-media">

            <img
              src="${escapeAttr(image)}"
              alt="${escapeAttr(title)} ${index + 1}"
              loading="lazy">

          </figure>
        `).join("")}

      </div>

    </div>
  `;
}

function renderEditionVideo(video, title) {

  if (typeof video !== "string" || !video.trim()) {
    return "";
  }

  let videoId = "";

  try {

    const url = new URL(video);

    if (url.hostname === "youtu.be") {

      videoId = url.pathname.split("/")[1];

    } else if (
      ["youtube.com", "www.youtube.com", "m.youtube.com"]
        .includes(url.hostname)
    ) {

      videoId =
        url.searchParams.get("v") ||
        url.pathname.split("/")[2];

    }

  } catch {
    return "";
  }

  if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId || "")) {
    return "";
  }

  return `
    <div class="case-edition-block">

      <h4>${escapeHtml(title)}</h4>

      <div class="case-edition-video">

        <iframe
          src="https://www.youtube-nocookie.com/embed/${videoId}"
          title="${escapeAttr(title)}"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen>
        </iframe>

      </div>

    </div>
  `;
}


  /*PROJETS ASSOCIÉS*/

function renderRelatedProjects(projectId) {

  const currentProject = PROJECT_META.find(
    (item) => item.id === projectId
  );

  if (!currentProject?.group) return "";

  const related = PROJECT_META.filter(
    (item) =>
      item.id !== projectId &&
      item.group === currentProject.group
  );

  if (!related.length) return "";

  const labels = {
    fr: {
      eyebrow: "Projets associés",
      title: "Découvrir les projets menés chez Stellantis",
      link: "Découvrir le projet →"
    },

    en: {
      eyebrow: "Related projects",
      title: "Explore projects delivered at Stellantis",
      link: "Explore project →"
    },

    kr: {
      eyebrow: "관련 프로젝트",
      title: "Stellantis에서 진행한 프로젝트",
      link: "프로젝트 보기 →"
    }
  };

  const label = labels[currentLang] || labels.fr;

  const cards = related.map((item) => {

    const index = PROJECT_META.findIndex(
      (meta) => meta.id === item.id
    );

    const cardText =
      CONTENT?.[currentLang]?.projectsPage?.list?.[index] ||
      CONTENT?.fr?.projectsPage?.list?.[index];

    const details =
      CONTENT?.[currentLang]?.projectDetails?.[item.id] ||
      CONTENT?.fr?.projectDetails?.[item.id];

    if (!cardText) return "";

    const title =
      details?.hero?.title || cardText.title;

    const description =
      details?.hero?.subtitle || cardText.desc;

    return `
      <a
        href="case-study.html?id=${encodeURIComponent(item.id)}"
        class="case-related-card">

        <div class="case-related-media">

          <img
            src="${escapeAttr(item.thumbnail)}"
            alt="${escapeAttr(title)}"
            loading="lazy">

        </div>

        <div class="case-related-content">

          <span class="case-related-eyebrow">
            ${escapeHtml(cardText.company)}
          </span>

          <h3>
            ${escapeHtml(title)}
          </h3>

          <p>
            ${escapeHtml(description)}
          </p>

          <span class="case-related-link">
            ${escapeHtml(label.link)}
          </span>

        </div>

      </a>
    `;

  }).join("");

  if (!cards) return "";

  return `
    <section class="case-section case-related-section">

      <div class="container">

        <div class="case-related-header">

          <span class="section-label">
            ${escapeHtml(label.eyebrow)}
          </span>

          <h2 class="case-section-title">
            ${escapeHtml(label.title)}
          </h2>

        </div>

        <div class="case-related-grid">

          ${cards}

        </div>

      </div>

    </section>
  `;
}

  /*UTILITAIRES*/

  function escapeHtml(value) {
    const div =
      document.createElement("div");

    div.textContent =
      value ?? "";

    return div.innerHTML;
  }


  function escapeAttr(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

})();