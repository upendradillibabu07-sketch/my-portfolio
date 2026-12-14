/**
 * Centralized portfolio data.
 * Update the values below to customize your name, photo, projects, skills, and education.
 */
const PORTFOLIO_DATA = {
  profile: {
    initials: "D",
    name: "UPENDRA",
    role: "Full-Stack Web Developer & UI Designer",
    availability: "Available for opportunities",
    bio: "I build clean, accessible, and responsive web applications with a focus on thoughtful interfaces and reliable architecture. Passionate about turning complex ideas into simple, intuitive user experiences.",
    location: "Guduvancherry, Chennai",
    experience: "Fresher",
    email: "upendraupesh7@gmail.com",
    github: "https://github.com/upendradillibabu07-sketch?tab=repositories",
    linkedin:"https://www.linkedin.com/in/upendra-d-4447083ba/",
    // Set photoUrl to a relative path (e.g. "./assets/photo.jpg") when ready to add a photo.
    photoUrl: "images/IMG_20261214_110657.jpg",
  },
  projects: [
    {
      category: "Web App",
      title: "TaskFlow Workspace",
      description:
        "A collaborative Kanban and sprint planner with keyboard shortcuts, offline sync, and real-time filters.",
      stack: ["HTML5", "CSS Grid", "JavaScript", "IndexedDB"],
      liveUrl: "#",
      repoUrl: "#",
    },
  ],
  skills: [
    {
      group: "Frontend Engineering",
      items: [
        { name: "HTML5", level: "95%", percent: 95 },
        { name: "CSS3 / Flexbox / Grid", level: "92%", percent: 92 },
        { name: "JavaScript(Es6)", level: "90%", percent: 90 },
         { name: "Reactjs", level: "84%", percent: 84 },
      ],
    },
    {
      group: "Backend & Databases",
      items: [
        { name: "Python", level: "70%", percent: 70 },
        { name: "MySQL", level: "80%", percent: 80 },
      ],
    },
    {
      group: "Tools & Practices",
      items: [
        { name: "Git & GitHub Actions", level: "88%", percent: 88 },
        { name: "Responsive Design", level: "82%", percent: 82 },
      ],
    },
  ],
  education: [
    {
      period: "2024 – 2027",
      degree: "Bachlors degree of Computer Applications",
      institution: "Prince Shri Venkateswara Arts & Science College",
      details:
   "Currently pursuing a Bachelor's degree in Computer Applications. Focused on Web applications, Web Technologies, Database Management Systems, MySQL, and React.js.",    },
    {
      period: "2023 - 2024",
      degree: " HSC - Commerce with Business Maths"  ,
      institution: "Bharathiyar Matricultion Higher Secondary School",
      details:"Completed higher secondary education with a focus on Commerce and Business Mathematics. Developed analytical, problem-solving, and logical thinking skills."    },
  ],
};

function createElement(tag, className, textContent) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (textContent !== undefined) el.textContent = textContent;
  return el;
}

function hydrateProfile(profile) {
  document.title = `Portfolio — ${profile.name}`;

  const mark = document.querySelector(".brand-mark");
  if (mark) mark.textContent = profile.initials;

  document.getElementById("header-name").textContent = profile.name;
  document.getElementById("profile-availability").textContent = profile.availability;
  document.getElementById("profile-name").textContent = profile.name;
  document.getElementById("profile-role").textContent = profile.role;
  document.getElementById("profile-bio").textContent = profile.bio;

  const emailHref = `mailto:${profile.email}`;
  document.getElementById("header-email").href = emailHref;
  document.getElementById("btn-contact").href = emailHref;
  document.getElementById("btn-github").href = profile.github;
  document.getElementById("btn-linkedin").href = profile.linkedin;

  const metaContainer = document.getElementById("profile-meta");
  metaContainer.replaceChildren(
    createElement("span", "meta-pill", `📍 ${profile.location}`),
    createElement("span", "meta-pill", `💼 ${profile.experience}`)
  );

  // Display photo only when photoUrl is provided and loads cleanly
  const img = document.getElementById("profile-photo-img");
  const placeholder = document.getElementById("photo-placeholder");
  if (profile.photoUrl && img) {
    img.alt = `Profile photo of ${profile.name}`;
    img.addEventListener("load", () => {
      img.hidden = false;
      if (placeholder) placeholder.style.display = "none";
    });
    img.addEventListener("error", () => {
      img.hidden = true;
      if (placeholder) placeholder.style.display = "block";
    });
    img.src = profile.photoUrl;
  }
}

function renderProjects(projects) {
  const container = document.getElementById("projects-container");
  const countBadge = document.getElementById("count-project");
  countBadge.textContent = String(projects.length);

  const fragment = document.createDocumentFragment();
  projects.forEach((project) => {
    const card = createElement("article", "project-card");

    const top = createElement("div");
    top.appendChild(createElement("span", "project-tag", project.category));
    top.appendChild(createElement("h3", "", project.title));
    top.appendChild(createElement("p", "", project.description));

    const tags = createElement("div", "tag-list");
    project.stack.forEach((tech) => {
      tags.appendChild(createElement("span", "tech-pill", tech));
    });
    top.appendChild(tags);

    const links = createElement("div", "project-links");
    const liveLink = createElement("a", "", "Live Demo ↗");
    liveLink.href = project.liveUrl;
    const repoLink = createElement("a", "", "Source Code");
    repoLink.href = project.repoUrl;
    links.append(liveLink, repoLink);

    card.append(top, links);
    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

function renderSkills(skillGroups) {
  const container = document.getElementById("skills-container");
  const countBadge = document.getElementById("count-skills");
  countBadge.textContent = String(skillGroups.length);

  const fragment = document.createDocumentFragment();
  skillGroups.forEach((group) => {
    const card = createElement("section", "skill-group");
    card.appendChild(createElement("h3", "", group.group));

    group.items.forEach((skill) => {
      const item = createElement("div", "skill-item");

      const row = createElement("div", "skill-row");
      row.append(
        createElement("span", "", skill.name),
        createElement("span", "skill-level", skill.level)
      );

      const bar = createElement("div", "skill-bar");
      const fill = createElement("div", "skill-fill");
      fill.style.width = `${Math.max(0, Math.min(100, skill.percent))}%`;
      bar.appendChild(fill);

      item.append(row, bar);
      card.appendChild(item);
    });

    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

function renderEducation(educationList) {
  const container = document.getElementById("education-container");
  const countBadge = document.getElementById("count-education");
  countBadge.textContent = String(educationList.length);

  const fragment = document.createDocumentFragment();
  educationList.forEach((edu) => {
    const card = createElement("article", "edu-card");
    card.appendChild(createElement("div", "edu-period", edu.period));

    const body = createElement("div", "edu-body");
    body.appendChild(createElement("h3", "", edu.degree));
    body.appendChild(createElement("p", "edu-school", edu.institution));
    body.appendChild(createElement("p", "edu-details", edu.details));

    card.appendChild(body);
    fragment.appendChild(card);
  });

  container.replaceChildren(fragment);
}

function initTabs() {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(tabName, shouldFocus = false) {
    tabs.forEach((tab) => {
      const isMatch = tab.dataset.tab === tabName;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
      tab.tabIndex = isMatch ? 0 : -1;
      if (isMatch && shouldFocus) {
        tab.focus();
      }
    });

    panels.forEach((panel) => {
      const isMatch = panel.id === `panel-${tabName}`;
      panel.hidden = !isMatch;
      panel.classList.toggle("is-active", isMatch);
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      const name = tab.dataset.tab;
      activateTab(name);
      history.replaceState(null, "", `#${name}`);
    });

    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        const nextName = tabs[nextIndex].dataset.tab;
        activateTab(nextName, true);
        history.replaceState(null, "", `#${nextName}`);
      }
    });
  });

  // Allow header links to jump directly to and activate the corresponding tab
  document.querySelectorAll("[data-tab-jump]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const targetTab = link.dataset.tabJump;
      activateTab(targetTab);
      history.replaceState(null, "", `#${targetTab}`);
      document.querySelector(".tabs-section")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  const initialHash = window.location.hash.replace("#", "");
  const validTabs = new Set(tabs.map((t) => t.dataset.tab));
  activateTab(validTabs.has(initialHash) ? initialHash : "project");
}

function initThemeToggle() {
  const toggleBtn = document.getElementById("theme-toggle");
  const icon = toggleBtn.querySelector(".theme-icon");
  const storageKey = "portfolio-theme";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    icon.textContent = isDark ? "☾" : "☀";
  }

  const savedTheme = localStorage.getItem(storageKey);
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  }

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(storageKey, next);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  hydrateProfile(PORTFOLIO_DATA.profile);
  renderProjects(PORTFOLIO_DATA.projects);
  renderSkills(PORTFOLIO_DATA.skills);
  renderEducation(PORTFOLIO_DATA.education);
  initTabs();
  initThemeToggle();
});
