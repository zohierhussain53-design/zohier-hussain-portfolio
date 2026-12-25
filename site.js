(() => {
  const data = window.PORTFOLIO || {};
  const get = (id) => document.getElementById(id);
  const setText = (id, value) => { const node = get(id); if (node && value) node.textContent = value; };

  const name = data.name || "YOUR NAME";
  setText("hero-name", name.toUpperCase());
  setText("hero-role", data.role || "Mechanical Design Engineer");
  setText("hero-location", data.location || "YOUR CITY, COUNTRY");
  setText("hero-focus", data.focus || "MECHANICAL DESIGN / CAD");
  setText("hero-open", data.openTo || "Add target role or project type");
  setText("hero-intro", data.heroIntro || "Add a short, factual introduction about your engineering work.");
  setText("about-bio", data.about || "Add your engineering background, project experience and design interests.");
  setText("contact-location", (data.location || "YOUR CITY / YOUR COUNTRY").toUpperCase());
  setText("footer-name", name.toUpperCase());
  setText("current-year", new Date().getFullYear());
  setText("portfolio-year", new Date().getFullYear());
  document.title = `${data.role || "Mechanical Design Engineer"} | ${name}`;
  const description = document.querySelector('meta[name="description"]');
  if (description && data.role) description.content = `${name} — ${data.role} portfolio featuring AutoCAD, SolidWorks, Creo, CATIA, ANSYS, HVAC, robotics, aerospace and AI-assisted drawing review.`;
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = `${data.role || "Mechanical Design Engineer"} | ${name}`;

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const projectGrid = get("project-grid");
  (data.projects || []).forEach((project) => {
    const card = make("article", "project-card reveal");
    const visual = make("div", "project-visual");
    const mainLink = make("a", "project-main-link");
    mainLink.href = project.image || "assets/project-duct.svg";
    mainLink.target = "_blank";
    mainLink.rel = "noreferrer";
    mainLink.setAttribute("aria-label", `Open project image: ${project.imageAlt || project.title || "Engineering project"}`);
    const image = make("img");
    image.src = project.image || "assets/project-duct.svg";
    image.alt = project.imageAlt || `${project.title || "Engineering project"} visual`;
    image.loading = "lazy";
    const number = make("span", "project-number", project.number || "01");
    mainLink.append(image);
    visual.append(mainLink, number);
    const type = make("p", "project-type", project.type || "ENGINEERING PROJECT");
    const title = make("h3", "", project.title || "Add project title");
    const description = make("p", "", project.description || "Add a concise explanation of the design challenge and your contribution.");
    const tags = make("div", "project-tags");
    (project.tags || []).forEach((tag) => tags.append(make("span", "project-tag", tag)));
    card.append(visual);
    if (project.gallery?.length) {
      const gallery = make("div", "project-gallery");
      gallery.setAttribute("aria-label", "Additional project views");
      project.gallery.forEach((item) => {
        const thumbLink = make("a", "project-thumb-link");
        thumbLink.href = item.src;
        thumbLink.target = "_blank";
        thumbLink.rel = "noreferrer";
        thumbLink.setAttribute("aria-label", `Open full image: ${item.alt || "Additional project view"}`);
        const thumb = make("img");
        thumb.src = item.src;
        thumb.alt = item.alt || "Additional project view";
        thumb.loading = "lazy";
        thumbLink.append(thumb);
        gallery.append(thumbLink);
      });
      card.append(gallery);
    }
    const link = make("a", "project-link");
    link.href = project.image || "assets/project-duct.svg";
    link.target = "_blank";
    link.rel = "noreferrer";
    link.innerHTML = `View project image <span aria-hidden="true">↗</span>`;
    card.append(type, title, description, tags, link);
    projectGrid?.append(card);
  });

  const expertise = get("expertise-list");
  (data.expertise || []).forEach((item) => {
    const row = make("article", "expertise-item reveal");
    row.append(make("span", "expertise-num", item.number || "01"));
    row.append(make("h3", "", item.title || "Add an expertise area"));
    row.append(make("p", "", item.description || "Describe your experience and responsibilities here."));
    row.append(make("span", "expertise-arrow", "↗"));
    expertise?.append(row);
  });

  const toolList = get("tool-list");
  (data.tools || []).forEach((tool) => toolList?.append(make("span", "tool-chip", tool)));

  const processList = get("process-list");
  (data.process || []).forEach((step) => {
    const item = make("li", "process-item reveal");
    item.append(make("span", "process-num", step.number || "01"));
    const copy = make("div");
    copy.append(make("h3", "", step.title || "Design step"));
    copy.append(make("p", "", step.text || "Explain how you work."));
    item.append(copy);
    processList?.append(item);
  });

  const credentials = get("credential-grid");
  [
    ["EXPERIENCE", data.experience || "Add years / level"],
    ["EDUCATION", data.education || "Add degree / institution"],
    ["INTERNSHIPS", data.internships || "Add relevant internship"],
    ["OFFERS RECEIVED", data.offers || "Add verified offers"]
  ].forEach(([label, value]) => {
    const card = make("div", "credential reveal");
    card.append(make("span", "", label), make("strong", "", value));
    credentials?.append(card);
  });

  const email = (data.email || "").trim();
  const emailLink = get("contact-email");
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailLink.href = `mailto:${email}`;
    emailLink.innerHTML = `Email me <span aria-hidden="true">↗</span>`;
  } else {
    emailLink.href = "#contact";
    emailLink.setAttribute("aria-label", "Add your public email address in portfolio-data.js before publishing");
  }
  const phone = (data.phone || "").trim();
  const phoneLink = get("contact-phone");
  if (phone && /^\+?[\d\s().-]{7,}$/.test(phone)) {
    phoneLink.href = `tel:${phone.replace(/[^\d+]/g, "")}`;
    phoneLink.hidden = false;
  }
  const linkedin = (data.linkedin || "").trim();
  const linkedInLink = get("contact-linkedin");
  try {
    const url = new URL(linkedin);
    if (url.protocol === "https:" && (url.hostname === "linkedin.com" || url.hostname.endsWith(".linkedin.com"))) {
      linkedInLink.href = url.href;
      linkedInLink.hidden = false;
    }
    else linkedInLink.hidden = true;
  } catch {
    linkedInLink.hidden = true;
  }
  const resume = (data.resume || "").trim();
  const resumeLink = get("contact-resume");
  const localResume = /^(?!\/|.*\.\.\/)[\w./ -]+\.pdf$/i.test(resume);
  let safeResume = "";
  try {
    const url = new URL(resume);
    if (url.protocol === "https:" && url.pathname.toLowerCase().endsWith(".pdf")) safeResume = url.href;
  } catch {
    if (localResume) safeResume = resume;
  }
  if (safeResume) {
    resumeLink.href = safeResume;
    if (localResume) resumeLink.setAttribute("download", "");
    resumeLink.hidden = false;
  }

  const menuButton = document.querySelector(".menu-toggle");
  const mobileMenu = get("mobile-menu");
  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    mobileMenu.hidden = open;
  });
  mobileMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    mobileMenu.hidden = true;
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  }));

  document.querySelectorAll('.section-heading, .experience-heading, .expertise-top, .approach-heading, .about-copy, .contact-section h2, .contact-copy, .contact-actions, .proof-strip > div, .signal-track').forEach(el=>el.classList.add('reveal'));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  } else {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
  }
})();
