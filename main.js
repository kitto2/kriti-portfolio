// =====================================
// CONTENT: PROJECTS
// Every detail below comes from the resume. To add more to a project,
// fill in the optional fields:  purpose, process, outcome, learnings, images
// (images: ["assets/project/my-shot-1.jpg", ...]) and they appear automatically.
// =====================================

// Screenshots are loaded from your live portfolio. If you copy the images into
// this project, change IMG to "assets/images/portfolio/web-design/".
const IMG = "https://kitto2.github.io/portfolio.github.io/assets/images/portfolio/web-design/";
const shot = (file, kind) => ({ src: IMG + file, kind: kind || "desktop" });

const CASE_STUDIES = [
  {
    id: "ampm", number: "01", category: "uiux",
    liveUrl: "https://ampmohio.com/",
    kicker: "WEBSITE DESIGN · PROJECT 01", stamp: "WEBSITE DESIGN",
    cardTitle: "AM PM Ohio Website", title: ["AM PM Ohio", "website design."],
    summary: "Designing the AM PM Ohio website from the ground up, establishing its visual direction and four key pages within a tight timeline.",
    tags: ["UI/UX Design", "Visual Direction", "Figma"],
    intro: "Designing the AM PM Ohio website from the ground up, establishing its visual direction and designing four key pages within a tight timeline.",
    chips: ["UI/UX Design", "Website Design", "Visual Direction", "Team Collaboration", "Figma"],
    meta: [["Role", "UI/UX Designer"], ["Project", "Website Design"], ["Platform", "Website"], ["Tool", "Figma"], ["Timeline", "Design in under a week · project ≈ 3 weeks"]],
    cover: IMG + "ampmohio%20cover.png", accent: "#a9ad92", glyph: "✿",
    overview: [
      "AM PM Ohio was a website design project where I designed four key pages: the homepage, service page, About Us page and Contact page. The visual direction, including the colour palette, was developed from scratch in collaboration with the team.",
      "The design work was completed in less than a week so the development team could begin the following week, while SEO work continued in parallel."
    ],
    purpose: "Establish a clear visual identity quickly and deliver the essential website pages within a tight timeline.",
    stats: [{ value: 4, label: "Key pages designed" }, { text: "<1", label: "Week for the design sprint" }, { value: 3, prefix: "≈", label: "Weeks from design to development" }],
    role: [
      { title: "Homepage", text: "Designed the main page and established the visual direction and structure for the website." },
      { title: "Service page", text: "Presented the company's services in a clear and organized way." },
      { title: "About Us page", text: "Communicated the company background and built trust with visitors." },
      { title: "Contact page", text: "Made it easy for visitors to reach the business and request service." }
    ],
    deliverables: ["Homepage", "Service Page", "About Us", "Contact Page"],
    objectives: [
      { title: "Visual identity", text: "Explore colour directions from scratch and align on a palette with the team." },
      { title: "Tight timeline", text: "Complete four key pages in under a week so development could begin." },
      { title: "Connected pages", text: "A consistent visual language across all four pages." },
      { title: "Ready for development", text: "Finalize designs on schedule so development could move forward." }
    ],
    design: {
      title: "A visual identity shaped by the team.",
      text: "Since the visual direction was being created from scratch, I explored a few colour palette options and shared them with the team. After discussion, we selected a direction and applied it across all four pages.",
      quote: "A clear visual direction makes every page feel part of the same brand.",
      images: [shot("ampm%20style.jpg")]
    },
    screens: [
      { label: "Homepage", title: "The main experience starts here.", text: "The homepage sets the first impression and guides visitors toward the services.", images: [shot("ampmohio/homepage%20design.jpg")] },
      { label: "Service & About", title: "One structure, multiple services.", text: "A clear way to explore the offerings, plus a page that builds trust.", images: [shot("ampmohio/service%20page.jfif"), shot("ampmohio/About%20Us.jfif")] },
      { label: "Contact", title: "Making it easy to get in touch.", text: "The next step is clear on desktop and on mobile.", images: [shot("ampmohio/Contact%20us.jpg"), shot("ampmohio/mobile%20contact%20us.jpg", "mobile")] }
    ],
    outcome: { text: "The client liked the finalized design direction. All four page designs were completed in less than a week and passed into development the following week.", chips: ["Homepage", "Service Page", "About Us", "Contact Page"] },
    learned: "Moving from an open visual brief to a defined website direction in a short time, and seeing the value of collaborating on colour options before committing to a design system."
  },
  {
    id: "lucen", number: "02", category: "uiux",
    liveUrl: "https://lucen.app/",
    kicker: "WEBSITE DESIGN · PROJECT 02", stamp: "DESKTOP & MOBILE",
    cardTitle: "Lucen Website", title: ["Lucen", "website design."],
    summary: "A complete website experience for Lucen, turning SEO-focused content into clear desktop and mobile interfaces.",
    tags: ["UI/UX Design", "Responsive Design", "Figma"],
    intro: "Designing a complete website experience for Lucen, translating SEO-focused content and page requirements into clear, structured desktop and mobile interfaces.",
    chips: ["UI/UX Design", "Website Design", "SEO-focused Design", "Responsive Design", "Figma"],
    meta: [["Role", "UI/UX Designer"], ["Project", "Website Design"], ["Platform", "Desktop & Mobile"], ["Tool", "Figma"]],
    cover: IMG + "lucen%20cover%20-internal.png", accent: "#d0b7a6", glyph: "✧",
    overview: [
      "Lucen was a website design project where I worked from SEO-focused content and page requirements. My responsibility was to translate that material into layouts that communicate clearly and stay visually consistent.",
      "I designed the homepage, service pages and blog pages, along with their mobile layouts. The service pages share one structure that adapts across different services."
    ],
    purpose: "Make content easier to navigate while keeping the design consistent across the complete website.",
    stats: [{ value: 3, label: "Page types: home, service, blog" }, { value: 2, label: "Versions: desktop & mobile" }, { value: 1, label: "Shared layout for service pages" }],
    role: [
      { title: "Homepage", text: "Arranged the supplied content into sections and set the visual direction." },
      { title: "Service pages", text: "Designed one layout and adapted it across the other service pages." },
      { title: "Blog pages", text: "Presented written content in a structured, readable format." },
      { title: "Responsive design", text: "Created mobile versions of the pages for smaller screens." }
    ],
    deliverables: ["Homepage", "Service Pages", "Blog Pages", "Mobile Designs"],
    objectives: [
      { title: "SEO content", text: "Organize supplied content into readable sections and headings." },
      { title: "Different page needs", text: "Support homepage, service and blog content within one website." },
      { title: "Consistent layouts", text: "A reusable service page layout for other services." },
      { title: "Desktop & mobile", text: "Keep hierarchy and consistency on smaller screens." }
    ],
    design: {
      title: "A consistent system for different page types.",
      text: "I used the supplied page requirements and SEO content as the starting point for each layout, arranging information into clear sections and keeping the homepage, service pages and blog pages consistent.",
      quote: "The layout should support the content, not make the content harder to read.",
      images: [shot("design%20direction.jpg")]
    },
    screens: [
      { label: "Homepage", title: "The main experience starts here.", text: "Sections built around the supplied content, forming the foundation for the other pages.", images: [shot("Lucen%20Homepage%20full%20design.jpg")] },
      { label: "Service pages", title: "One structure, multiple services.", text: "The page structure was designed once and adapted for each service.", images: [shot("Whatsapp%20Chat%20analyzer.jpg"), shot("Discord%20Chat.jpg")] },
      { label: "Blog pages", title: "A clear format for written content.", text: "Blog layouts that stay aligned with the website's visual direction.", images: [shot("Blog%20Listing%20page.jpg"), shot("Blog%20Detail.jpg")] },
      { label: "Mobile", title: "Designed for smaller screens too.", text: "Mobile homepage and inner pages keep the content organized and readable.", images: [shot("Homepage%20mobile%20Lucen.jpg", "mobile"), shot("Service%20page%20mobile%20Lucen.jpg", "mobile")] }
    ],
    outcome: { text: "A set of desktop and mobile designs covering the homepage, service pages and blog pages, bringing the supplied SEO content into one consistent visual experience.", chips: ["Homepage", "Service Pages", "Blog Pages", "Mobile Designs"] },
    learned: "Working with content that was already defined and turning it into complete layouts across different page types, with mobile designed alongside desktop."
  }
  ,
  {
    id: "airdoneright", number: "03", category: "uiux",
    liveUrl: "https://airdonerighthvac.com/",
    kicker: "WEBSITE DESIGN · PROJECT 03", stamp: "HOMEPAGE & SERVICES",
    cardTitle: "AirDoneRight HVAC", title: ["AirDoneRight HVAC", "website design."],
    summary: "Transforming an inconsistent HVAC website into a clean, structured and user-friendly digital experience. Designed the homepage and services page with a cohesive visual direction, clearer content hierarchy and intuitive navigation.",
    tags: ["UI/UX Design", "Website Design", "Figma", "Visual Design"],
    intro: "Transforming an inconsistent HVAC website into a clean, structured and user-friendly digital experience. Designed the homepage and services page with a cohesive visual direction, clearer content hierarchy and intuitive navigation.",
    chips: ["UI/UX Design", "Website Design", "Homepage", "Services Page", "Figma"],
    meta: [["Role", "UI/UX Designer"], ["Tool", "Figma"], ["Deliverables", "Homepage & Services Page"], ["Collaboration", "Developer"]],
    cover: "assets/images/airdoneright/air done cover.jpg", preserveCover: true, accent: "#c3dced", glyph: "✧",
    overview: [
      "AirDoneRight is an HVAC service business offering heating and cooling solutions. This project focused on redesigning its homepage and services page to create a more professional, organised and user-friendly experience.",
      "The starting website had minimal information, inconsistent typography, multiple colours and no clearly defined visual direction. My goal was to bring everything together through a consistent visual language, clearer content hierarchy and an intuitive layout."
    ],
    role: [
      { title: "Visual Direction", text: "Established a consistent visual identity by refining typography, colours and overall layout." },
      { title: "UI/UX Design", text: "Designed the homepage and services page in Figma, focusing on clear content hierarchy and intuitive navigation." },
      { title: "Developer Collaboration", text: "Collaborated with the developer to communicate design decisions and ensure a clear, practical handoff." }
    ],
    deliverables: ["Homepage", "Services Page"],
    objectives: [
      { title: "Create Visual Consistency", text: "Replace inconsistent fonts and colours with a cohesive and professional design language." },
      { title: "Simplify Content Structure", text: "Organise limited and SEO-focused content into clear, meaningful sections without overwhelming visitors." },
      { title: "Improve User Experience", text: "Make HVAC services easier to explore through intuitive navigation and clear contact opportunities." },
      { title: "Deliver Within Timeline", text: "Establish a clear design direction and collaborate efficiently to achieve client approval within a limited timeframe." }
    ],
    challenge: {
      intro: "The existing website lacked a clear visual direction and structured content. Multiple fonts and colours were being used without consistency, and the limited information had no meaningful layout or hierarchy.",
      points: [
        "Establishing a consistent design direction from an unstructured starting point.",
        "Organising SEO-focused content without making the pages feel crowded.",
        "Working within a limited timeframe.",
        "Collaborating with the developer to ensure clear design handoff and implementation."
      ]
    },
    screens: [
      { label: "Homepage Design · Page 01", title: "Homepage Design", text: "The homepage establishes the website's visual direction, introduces the business and organises its primary information and service entry points.", images: [{ src: "assets/images/airdoneright/homepage design airdone.jpg", kind: "desktop" }] },
      { label: "Service Page Design · Page 02", title: "Service Page Design", text: "The services page presents HVAC offerings in a more organised and understandable structure, helping visitors explore the available services.", images: [{ src: "assets/images/airdoneright/service page airdone.jpg", kind: "desktop" }] }
    ],
    outcome: {
      text: "The final designs brought consistency and structure to the website. Both pages followed a unified visual direction, with clearer typography, organised content and a more intentional layout. The client approved the designs, and the structured layout helped the team move forward with implementation within the limited timeframe.",
      chips: ["Design Approved", "Homepage", "Services Page", "Developer Handoff"]
    }
  }

];

const PROJECTS = CASE_STUDIES;
// UX STORY: project-specific user and business context, design approach, and rationale.
const UX_STORY = {
  ampm: {
    userNeed: "People looking for heating and cooling services need to quickly understand what is offered and where to go next.",
    businessNeed: "The business needed a distinctive website that could attract visitors and encourage service enquiries.",
    approach: "With a short delivery timeline and no formal wireframes, I moved directly into visual design, shaping the information hierarchy around the essential pages and keeping SEO-conscious content readable.",
    decisions: [
      { title: "Service discoverability", text: "Gave the service information a clear place in the page structure so visitors can find relevant offerings." },
      { title: "Page hierarchy", text: "Organised the four key pages around their different purposes while carrying one visual direction across the site." },
      { title: "Distinctive visual direction", text: "Explored colour options with the team, then applied the agreed direction consistently across the pages." },
      { title: "Development handoff", text: "Completed the page designs in under a week so the developer could begin the following week." }
    ]
  },
  lucen: {
    userNeed: "Visitors need the site's information and the application's purpose to be presented in a clear, connected interface.",
    businessNeed: "SEO and lead-generation considerations informed how the website content and entry points were organised.",
    approach: "I first explored the existing application to understand its functionality and working mechanism. That understanding informed the new design, alongside the website's content and SEO considerations.",
    decisions: [
      { title: "Start from the existing app", text: "Used exploration of the application's current functionality as the basis for the new interface." },
      { title: "Relate screens to the experience", text: "Designed the supplied page types as parts of one website, keeping their presentation consistent." },
      { title: "Support discoverability", text: "Considered SEO and lead generation while organising website information." },
      { title: "Design across screen sizes", text: "Created desktop and mobile layouts for the pages shown in the existing project designs." }
    ]
  },
  airdoneright: {
    userNeed: "People seeking HVAC help need to understand the available services, find relevant information and see how to contact the business.",
    businessNeed: "The business needed a more professional, coherent website with clear opportunities for customers to get in touch.",
    approach: "I reviewed other HVAC websites for design references, then established a consistent visual direction and organised the available, SEO-focused content for desktop and mobile.",
    decisions: [
      { title: "Homepage organisation", text: "Structured the homepage to introduce the business and make its primary information and service entry points easier to scan." },
      { title: "Service presentation", text: "Grouped HVAC offerings into a clearer page structure to help visitors explore the services." },
      { title: "Consistent visual language", text: "Unified typography, colour and layout to address the original site's inconsistent styling." },
      { title: "Responsive and actionable", text: "Designed desktop and mobile interfaces with straightforward navigation and visible contact opportunities." }
    ]
  }
};


// =====================================
// CONTENT: WORK EXPERIENCE (from the resume)
// =====================================
const EXPERIENCE = {
  "col": {
    "index": "01 / COL THINKSPACE",
    "role": "UI/UX Designer",
    "company": "COL ThinkSpace",
    "meta": "Internship · Pepsicola, Kathmandu, Nepal · November 6, 2024 – June 10, 2025",
    "points": [
      "Designed and developed intuitive website interfaces, enhancing user experience and engagement.",
      "Created wireframes, prototypes and UI components, ensuring visually appealing and functional designs.",
      "Collaborated with developers and stakeholders to implement seamless, user-centric web solutions."
    ],
    "tags": [
      "Wireframes",
      "Prototypes",
      "UI Components"
    ]
  },
  "inv": {
    "index": "02 / INVENTECH",
    "role": "UI/UX Designer & QA Engineer",
    "company": "InvenTech Group LLC",
    "meta": "West Hills, Los Angeles · July 2025 – January 2026 & March 2026 – April 2026 (project based)",
    "points": [
      "Designed user-friendly interfaces and improved usability across multiple digital platforms.",
      "Conducted quality audits on live applications, identifying UX inconsistencies and functional bugs.",
      "Worked on Buzzend, StudioCDN and Bijoux App, focusing on both UI design and QA testing for enhanced product quality.",
      "Designed social media graphics and promotional posters to support product campaigns and app launches."
    ],
    "tags": [
      "UI Design",
      "QA Testing",
      "Buzzend",
      "StudioCDN",
      "Bijoux App"
    ]
  },
  "rmt": {
    "index": "03 / RANKMETOP",
    "role": "UI/UX & Graphics Designer",
    "company": "RankMeTop",
    "meta": "Tinkune, Kathmandu, Nepal · February 1, 2026 – Present",
    "points": [
      "Designed responsive UI/UX for multiple client websites in Figma, creating wireframes, high-fidelity designs and user-friendly interfaces across various industries.",
      "Created blog banners, promotional graphics and marketing visuals in Canva, and designed certificates and other branding materials as required.",
      "Collaborated with clients and developers to refine designs based on feedback and ensure a seamless implementation."
    ],
    "tags": [
      "Figma",
      "Canva",
      "Responsive UI"
    ]
  }
};

// =====================================
// CUSTOM CURSOR (used on every page)
// =====================================
function initCursor(finePointer) {
  const cursor = document.querySelector(".cursor");
  const follower = document.querySelector(".cursor-follower");
  if (!finePointer || !cursor || !follower) return;
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let followX = mouseX;
  let followY = mouseY;
  document.addEventListener("pointermove", event => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;
  });
  function animateCursor() {
    followX += (mouseX - followX) * 0.13;
    followY += (mouseY - followY) * 0.13;
    follower.style.left = `${followX}px`;
    follower.style.top = `${followY}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  document.querySelectorAll("a, button, .interest-orb, .diary-photo, .tool-tile, .toolbox-tab, .pc-frame").forEach(element => {
    element.addEventListener("mouseenter", () => {
      follower.classList.add("hover");
    });
    element.addEventListener("mouseleave", () => {
      follower.classList.remove("hover");
    });
  });
}

// =====================================
// SHARED POLISH (both pages): progress line, smart nav, magnetic buttons
// =====================================
function initChrome(finePointer, introEl) {
  const nav = document.querySelector(".navigation");
  const bar = document.getElementById("scrollProgress");
  const menuPanel = document.getElementById("menuPanel");
  let lastY = window.scrollY, ticking = false;
  function onScroll() {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    if (nav) {
      const intro = introEl && document.body.contains(introEl) ? introEl.offsetHeight : 0;
      nav.classList.toggle("scrolled", y > 40);
      const menuOpen = menuPanel && menuPanel.classList.contains("open");
      const hide = y > lastY + 2 && y > intro + 300 && !menuOpen;
      if (hide) nav.classList.add("nav-hidden");
      else if (y < lastY - 2 || y < 80) nav.classList.remove("nav-hidden");
    }
    lastY = y;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  // Logo: smooth scroll to the very top
  const logo = document.getElementById("navLogo");
  if (logo && document.body.id !== "project") {
    logo.addEventListener("click", event => {
      if (document.body.classList.contains("project-page")) return;
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  // Magnetic buttons (soft pull towards the cursor)
  if (finePointer) {
    document.querySelectorAll(".resume-btn, .contact-link, .contact-fab").forEach(el => {
      el.addEventListener("pointermove", event => {
        const r = el.getBoundingClientRect();
        const x = event.clientX - (r.left + r.width / 2);
        const y = event.clientY - (r.top + r.height / 2);
        el.style.transition = "";
        el.style.translate = `${x * .18}px ${y * .28}px`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transition = "translate .5s cubic-bezier(.2,.7,.2,1)";
        el.style.translate = "0 0";
        window.setTimeout(() => { el.style.transition = ""; }, 520);
      });
    });
  }
}

const clamp01 = v => Math.min(1, Math.max(0, v));
const easeInOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// =====================================
// PAGE FOLD: shows while scrolling the hero; hover (or tap) opens About
// =====================================
function initFold() {
  const fold = document.getElementById("pageFold");
  const hero = document.getElementById("home");
  const about = document.getElementById("about");
  if (!fold || !hero || !about) return;
  let timer = 0;
  function openAbout() {
    window.clearTimeout(timer);
    about.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function check() {
    const r = hero.getBoundingClientRect();
    const vh = window.innerHeight;
    fold.classList.toggle("show", r.top < vh * .35 && r.bottom > vh * .55);
  }
  window.addEventListener("scroll", check, { passive: true });
  window.addEventListener("resize", check);
  check();
  fold.addEventListener("pointerenter", event => {
    if (event.pointerType === "touch") return;
    timer = window.setTimeout(openAbout, 750); // let the page peel open first
  });
  fold.addEventListener("pointerleave", () => window.clearTimeout(timer));
  fold.addEventListener("click", event => { event.preventDefault(); openAbout(); });
}

// =====================================
// TOOLBOX: always-visible groups + tilt tiles
// =====================================
function initTools() {
  const box = document.getElementById("toolbox");
  if (!box) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // tilt + glare on tiles
  if (!reduce && window.matchMedia("(hover: hover)").matches) {
    box.querySelectorAll(".tool-tile").forEach(tile => {
      tile.addEventListener("pointermove", ev => {
        const r = tile.getBoundingClientRect();
        const px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
        tile.style.setProperty("--rx", `${((.5 - py) * 10).toFixed(2)}deg`);
        tile.style.setProperty("--ry", `${((px - .5) * 12).toFixed(2)}deg`);
        tile.style.setProperty("--gx", `${(px * 100).toFixed(0)}%`);
        tile.style.setProperty("--gy", `${(py * 100).toFixed(0)}%`);
      });
      tile.addEventListener("pointerleave", () => { tile.style.setProperty("--rx", "0deg"); tile.style.setProperty("--ry", "0deg"); });
    });
  }
  // tiles rise in when the box scrolls into view
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { box.classList.add("in"); o.disconnect(); } }, { threshold: .2 }).observe(box);
  } else box.classList.add("in");
}

// =====================================
// IMAGE VIEWER: click any design to open it full size, zoom and pan
// =====================================
function initLightbox(scope) {
  const imgs = [...scope.querySelectorAll("img[data-zoom]")];
  if (!imgs.length) return;
  const lb = document.createElement("div");
  lb.className = "lb";
  lb.hidden = true;
  lb.innerHTML = `
    <div class="lb-bar">
      <span class="lb-title"></span>
      <div class="lb-tools">
        <button type="button" data-a="out" aria-label="Zoom out">−</button>
        <span class="lb-zoom">100%</span>
        <button type="button" data-a="in" aria-label="Zoom in">+</button>
        <button type="button" data-a="width">Fit width</button>
        <button type="button" data-a="screen">Fit screen</button>
        <button type="button" data-a="close" aria-label="Close">✕</button>
      </div>
    </div>
    <div class="lb-stage"><img alt=""></div>
    <button type="button" class="lb-nav prev" data-a="prev" aria-label="Previous design">←</button>
    <button type="button" class="lb-nav next" data-a="next" aria-label="Next design">→</button>
    <p class="lb-hint">drag to pan · double-click to zoom · ctrl + scroll to zoom · esc to close</p>`;
  document.body.appendChild(lb);
  const stage = lb.querySelector(".lb-stage");
  const img = stage.querySelector("img");
  const zoomLabel = lb.querySelector(".lb-zoom");
  const title = lb.querySelector(".lb-title");
  let index = 0, z = 1;
  const base = () => stage.clientWidth * (window.innerWidth < 700 ? 1 : .9);
  function apply(nz, fx, fy) {
    const old = img.getBoundingClientRect();
    const px = fx == null ? .5 : fx, py = fy == null ? .5 : fy;
    const relX = (stage.scrollLeft + stage.clientWidth * px) / Math.max(1, old.width);
    const relY = (stage.scrollTop + stage.clientHeight * py) / Math.max(1, old.height);
    z = Math.min(5, Math.max(.2, nz));
    img.style.width = `${base() * z}px`;
    const nw = img.getBoundingClientRect();
    stage.scrollLeft = relX * nw.width - stage.clientWidth * px;
    stage.scrollTop = relY * nw.height - stage.clientHeight * py;
    zoomLabel.textContent = `${Math.round(z * 100)}%`;
  }
  function fitScreen() {
    const ratio = img.naturalHeight / Math.max(1, img.naturalWidth);
    const w = Math.min(base(), (stage.clientHeight * .94) / ratio);
    apply(w / base());
    stage.scrollTop = 0;
  }
  function show(i) {
    index = (i + imgs.length) % imgs.length;
    const src = imgs[index];
    img.onload = () => { apply(1); stage.scrollTop = 0; stage.scrollLeft = 0; };
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    title.textContent = `${src.alt}  ·  ${index + 1} / ${imgs.length}`;
    if (img.complete && img.naturalWidth) img.onload();
  }
  function open(i) {
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => lb.classList.add("open"));
    show(i);
  }
  function close() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
    window.setTimeout(() => { lb.hidden = true; }, 350);
  }
  imgs.forEach((el, i) => {
    el.addEventListener("click", () => open(i));
  });
  lb.addEventListener("click", ev => {
    const a = ev.target.closest("[data-a]");
    if (a) {
      const k = a.dataset.a;
      if (k === "close") close();
      else if (k === "in") apply(z * 1.25);
      else if (k === "out") apply(z / 1.25);
      else if (k === "width") { apply(1); stage.scrollTop = 0; }
      else if (k === "screen") fitScreen();
      else if (k === "prev") show(index - 1);
      else if (k === "next") show(index + 1);
    } else if (ev.target === stage) close();
  });
  stage.addEventListener("dblclick", ev => {
    const r = stage.getBoundingClientRect();
    apply(z > 1.2 ? 1 : 2.2, (ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height);
  });
  stage.addEventListener("wheel", ev => {
    if (!ev.ctrlKey) return;
    ev.preventDefault();
    const r = stage.getBoundingClientRect();
    apply(z * (ev.deltaY < 0 ? 1.12 : 1 / 1.12), (ev.clientX - r.left) / r.width, (ev.clientY - r.top) / r.height);
  }, { passive: false });
  let panning = false, px = 0, py = 0, sl = 0, st = 0;
  stage.addEventListener("pointerdown", ev => {
    if (ev.pointerType === "touch" || ev.target !== img) return;
    panning = true; px = ev.clientX; py = ev.clientY; sl = stage.scrollLeft; st = stage.scrollTop;
    stage.setPointerCapture(ev.pointerId); stage.classList.add("panning");
  });
  stage.addEventListener("pointermove", ev => {
    if (!panning) return;
    stage.scrollLeft = sl - (ev.clientX - px);
    stage.scrollTop = st - (ev.clientY - py);
  });
  const endPan = () => { panning = false; stage.classList.remove("panning"); };
  stage.addEventListener("pointerup", endPan);
  stage.addEventListener("pointercancel", endPan);
  document.addEventListener("keydown", ev => {
    if (lb.hidden) return;
    if (ev.key === "Escape") close();
    else if (ev.key === "+" || ev.key === "=") apply(z * 1.25);
    else if (ev.key === "-") apply(z / 1.25);
    else if (ev.key === "0") { apply(1); stage.scrollTop = 0; }
    else if (ev.key === "ArrowRight") show(index + 1);
    else if (ev.key === "ArrowLeft") show(index - 1);
  });
  window.addEventListener("resize", () => { if (!lb.hidden) apply(z); });
}

// =====================================
// PROJECT DETAILS PAGE
// =====================================
function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function initProjectPage() {
  try { sessionStorage.setItem("kk-entered", "1"); } catch (error) {}
  const main = document.getElementById("projectMain");
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const id = new URLSearchParams(window.location.search).get("id");
  const index = PROJECTS.findIndex(project => project.id === id);
  if (index === -1) {
    document.title = "Project not found — Kriti Karki";
    main.innerHTML = `
      <section class="pd-missing">
        <span class="eyebrow">404 — LOST IN THE LITTLE THINGS</span>
        <h1>That project <em>doesn't exist.</em></h1>
        <p>Let's get you back to the work that does.</p>
        <a href="index.html#work" class="resume-btn"><span>BACK TO PROJECTS</span><span>←</span></a>
      </section>`;
    return;
  }
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const e = escapeHTML;
  let wn = 0;
  const words = t => t.split(" ").map(w => `<span class="w"><span style="--d:${wn++}">${e(w)}</span></span>`).join(" ");
  document.title = `${project.cardTitle} | Kriti Karki portfolio`;
  const tagline = project.tagline || project.intro || "";
  const overview = Array.isArray(project.overview) ? project.overview : (project.overview ? [project.overview] : []);
  const shotsFlat = project.images || [];
  const sections = [];
  const preScreenSections = [];
  const frame = (img, i) => {
    const mobile = img.kind === "mobile";
    return `<figure class="pc-frame ${mobile ? "mobile" : ""} pc-reveal">
      ${mobile ? "" : `<div class="pc-frame-bar"><i></i><i></i><i></i></div>`}
      <div class="pc-frame-body"><img src="${e(img.src)}" alt="${e(project.cardTitle)} design" loading="lazy" data-zoom></div>
      <span class="pc-zoom-badge">⤢ View full size</span>
    </figure>`;
  };
  // 02 Project overview + my role, kept together in one readable column.
  if (overview.length || (project.role && project.role.length) || (project.objectives && project.objectives.length)) {
    const roleRows = (project.role || []).map((item, i) => {
      const obj = typeof item === "object";
      return `<li class="pc-role-row" tabindex="0"><span class="pc-role-num">${String(i + 1).padStart(2, "0")}</span>${obj ? `<div class="pc-role-copy"><h4>${e(item.title)}</h4><p>${e(item.text)}</p></div>` : `<div class="pc-role-copy"><p>${e(item)}</p></div>`}</li>`;
    }).join("");
    const objectiveRows = project.objectives && project.objectives.length
      ? project.objectives.slice(0, 4).map((item, i) => `<article class="pc-objective-card"><span>${String(i + 1).padStart(2, "0")}</span><h4>${e(item.title)}</h4><p>${e(item.text)}</p></article>`).join("") : "";
    const deliverables = project.deliverables && project.deliverables.length
      ? `<div class="work-tags pc-deliver">${project.deliverables.map(d => `<span>${e(d)}</span>`).join("")}</div>` : "";
    sections.push(["Project overview", `<div class="pc-overview-layout">
      <div class="pc-overview-copy">${overview.map((t, i) => `<p class="${i ? "pc-text" : "pc-lead"}">${e(t)}</p>`).join("")}</div>
      ${roleRows ? `<div class="pc-role-panel"><div class="pc-role-heading"><h3>My role</h3><span class="eyebrow">WHAT I DID</span></div><ol class="pc-role-list">${roleRows}</ol>${deliverables}</div>` : deliverables}
      ${objectiveRows ? `<div class="pc-objectives-block"><div class="pc-objectives-heading"><h3>Objectives &amp; goals</h3><span class="eyebrow">PROJECT FOCUS</span></div><div class="pc-objective-row">${objectiveRows}</div></div>` : ""}
    </div>`]);
  }
  if (project.challenge) {
    const challengePoints = (project.challenge.points || []).map(point => `<li>${e(point)}</li>`).join("");
    preScreenSections.push(["The Challenge", `<div class="pc-challenge"><p class="pc-lead">${e(project.challenge.intro || "")}</p>${challengePoints ? `<ul class="pd-list">${challengePoints}</ul>` : ""}</div>`]);
  }
  const story = UX_STORY[project.id];
  if (story) {
    const needs = `<div class="pc-ux-needs">
      <article><span class="eyebrow">USER NEED</span><p>${e(story.userNeed)}</p></article>
      <article><span class="eyebrow">BUSINESS NEED</span><p>${e(story.businessNeed)}</p></article>
    </div>`;
    preScreenSections.push(["User & business needs", needs]);
    const decisions = (story.decisions || []).map((item, i) => `<article class="pc-ux-decision"><span>${String(i + 1).padStart(2, "0")}</span><h3>${e(item.title)}</h3><p>${e(item.text)}</p></article>`).join("");
    preScreenSections.push(["Design approach & decisions", `<div class="pc-ux-approach"><p class="pc-lead">${e(story.approach)}</p><div class="pc-ux-decisions">${decisions}</div></div>`]);
  }  // Objectives and goals are presented with the overview above, before the design screens.
  // 05 Design system / direction (only what the project has)
  const d = project.design;
  if (d) {
    let ds = "";
    if (d.text || d.quote) ds += `<div class="pc-split pc-ds-intro"><div>${d.title ? `<h3 class="pc-sub">${e(d.title)}</h3>` : ""}${d.text ? `<p class="pc-text">${e(d.text)}</p>` : ""}</div>${d.quote ? `<blockquote class="pc-quote">“${e(d.quote)}”</blockquote>` : ""}</div>`;
    if (d.images && d.images.length) ds += `<div class="pc-shots">${d.images.map(frame).join("")}</div>`;
    if (d.colors && d.colors.length) ds += `<div class="ds-block"><span class="ds-label">COLOUR PALETTE</span><div class="ds-swatches">${d.colors.map(c => `<div class="ds-swatch" style="--c:${e(c.hex)}"><b>${e(c.name || "")}</b><code>${e(c.hex)}</code></div>`).join("")}</div></div>`;
    if (d.fonts && d.fonts.length) ds += `<div class="ds-block"><span class="ds-label">TYPOGRAPHY</span><div class="ds-fonts">${d.fonts.map(f => `<div class="ds-font"><span class="ds-aa" style="font-family:'${e(f.name)}',serif">Aa</span><b>${e(f.name)}</b><small>${e(f.role || "")}</small></div>`).join("")}</div></div>`;
    sections.push([d.colors || d.fonts ? "Design system" : "Design direction", ds]);
  }
  const renderSection = (s, number, position) => `
    <section class="pc-sec ${position % 2 ? "alt" : ""} ${s[0] === "Project overview" ? "pc-overview-sec" : ""}">
      <div class="pc-inner">
        <div class="pc-head pc-reveal"><span class="eyebrow">${String(number).padStart(2, "0")}</span><h2>${s[0]}</h2></div>
        <div class="pc-reveal">${s[1]}</div>
      </div>
    </section>`;
  const preScreenSectionsHTML = preScreenSections.map((s, i) => renderSection(s, i + 3, i + 1)).join("");
  const overviewSection = sections.find(s => s[0] === "Project overview");
  const extraSections = sections.filter(s => s[0] !== "Project overview");
  // Page-by-page screens
  let screensHTML = "";
  if (project.screens && project.screens.length) {
    screensHTML = project.screens.map((sc, i) => {
      const imgs = sc.images || [];
      const allMobile = imgs.length && imgs.every(m => m.kind === "mobile");
      const layout = allMobile ? "phones" : (imgs.length > 1 ? "two" : "one");
      const hasTall = imgs.some(m => m.kind !== "mobile");
      return `<section class="pc-sec pc-screen ${(i + 1) % 2 ? "alt" : ""}">
        <div class="pc-inner">
          <div class="pc-head pc-reveal"><span class="eyebrow">${String(i + preScreenSections.length + 3).padStart(2, "0")} · ${e(sc.label)}</span><h2>${e(sc.title)}</h2></div>
          ${sc.text ? `<p class="pc-text pc-screen-text pc-reveal">${e(sc.text)}</p>` : ""}
          <div class="pc-shots ${layout}">${imgs.map(frame).join("")}</div>
          ${imgs.length ? `<p class="pc-hint">click a design to view it full size and zoom in</p>` : ""}
        </div>
      </section>`;
    }).join("");
  }
  const overviewHTML = overviewSection ? renderSection(overviewSection, 2, 0) : "";
  const sectionsHTML = extraSections.map((s, i) => renderSection(s, i + (project.screens ? project.screens.length : 0) + 3, i + (project.screens ? project.screens.length : 0) + 1)).join("");
  const total = sections.length + preScreenSections.length + (project.screens ? project.screens.length : 0);
  const galleryItems = project.cover ? shotsFlat : shotsFlat.slice(1);
  const galleryHTML = galleryItems.length ? `<section class="pc-sec ${total % 2 ? "alt" : ""}"><div class="pc-inner">
      <div class="pc-head pc-reveal"><span class="eyebrow">${String(total + 2).padStart(2, "0")}</span><h2>Selected screens</h2></div>
      <div class="pc-gallery">${galleryItems.map((src, i) => `<figure class="pc-shot pc-reveal ${i % 3 === 0 ? "wide" : ""}"><img src="${e(src)}" alt="${e(project.cardTitle)} design ${i + 1}" loading="lazy" data-zoom></figure>`).join("")}</div>
    </div></section>` : "";
  const outcomeHTML = project.outcome ? `<section class="pc-sec ${total % 2 ? "alt" : ""} pc-outcome"><div class="pc-inner">
      <div class="pc-split">
        <div class="pc-reveal"><span class="eyebrow">THE OUTCOME</span><p class="pc-lead">${e(project.outcome.text)}</p>
          <div class="work-tags pc-deliver">${(project.outcome.chips || []).map(c => `<span>${e(c)}</span>`).join("")}</div></div>
        ${project.learned ? `<div class="pc-aside pc-reveal"><span class="eyebrow">WHAT I LEARNED</span><p>${e(project.learned)}</p></div>` : ""}
      </div></div></section>` : "";
  const cover = project.cover || shotsFlat[0] || "";
  const details = [...(project.meta || [])];
  main.innerHTML = `
    <section class="pd-hero pc-top">
      <span class="eyebrow">${e(project.kicker)}</span>
      <h1 class="pd-title">${words(project.title[0])}<br><em>${words(project.title[1])}</em></h1>
      <p class="pd-intro">${e(tagline)}</p>
      ${project.chips ? `<div class="work-tags pc-chips">${project.chips.map(c => `<span>${e(c)}</span>`).join("")}</div>` : ""}
    </section>
    <section class="pd-visual pc-cover">
      <div class="pd-visual-frame" style="--accent:${project.accent}">
        ${cover ? `<img src="${e(cover)}" alt="${e(project.cardTitle)} cover" data-zoom ${project.preserveCover ? 'style="height:auto;max-height:100%;object-fit:contain;transform:none"' : ""}>` : `<span class="pd-visual-number">${project.number}</span>`}
        <span class="pd-visual-glyph">${project.glyph}</span>
        <span class="pd-visual-stamp">${e(project.stamp)}</span>
      </div>
      <div class="pd-details-row">
        <dl class="pd-meta pc-details">${details.map(pair => `<div><dt>${e(pair[0])}</dt><dd>${e(pair[1])}</dd></div>`).join("")}</dl>
        ${project.liveUrl ? `<a class="pd-live-link" href="${e(project.liveUrl)}" target="_blank" rel="noopener noreferrer"><span>LIVE WEBSITE</span><strong>OPEN LIVE SITE <span class="live-arrow" aria-hidden="true">↗</span></strong><small>${e(project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</small></a>` : ""}
      </div>
    </section>
    ${overviewHTML}
    ${preScreenSectionsHTML}
    ${screensHTML}
    ${sectionsHTML}
    ${galleryHTML}
    ${outcomeHTML}
    <section class="pd-nav">
      <a href="project.html?id=${next.id}" class="pd-nav-next">
        <small>NEXT PROJECT ${next.number} ↗</small>
        <strong>${e(next.cardTitle)}</strong>
      </a>
      <a href="index.html#work" class="contact-link"><span>BACK TO PROJECTS</span><span>←</span></a>
    </section>`;
  main.querySelectorAll(".pc-frame img").forEach(img => {
    img.addEventListener("error", () => { const f = img.closest(".pc-frame"); if (f) f.style.display = "none"; });
  });
  const heroImg = main.querySelector(".pd-visual-frame img");
  if (heroImg) {
    heroImg.addEventListener("error", () => { heroImg.outerHTML = `<span class="pd-visual-number">${project.number}</span>`; });
    if (!project.preserveCover) {
      let t = false;
      window.addEventListener("scroll", () => {
        if (t) return; t = true;
        requestAnimationFrame(() => { t = false; heroImg.style.transform = `translateY(${Math.min(window.scrollY, 900) * .07}px) scale(1.08)`; });
      }, { passive: true });
    }
  }
  const items = main.querySelectorAll(".pc-reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach(el => el.classList.add("js-reveal"));
    const io = new IntersectionObserver((entries, o) => entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("in-view"); o.unobserve(en.target); }
    }), { threshold: .05, rootMargin: "0px 0px -30px 0px" });
    items.forEach(el => io.observe(el));
  }
  // cover: gentle 3D tilt that follows the cursor
  const coverFrame = main.querySelector(".pc-cover .pd-visual-frame");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (coverFrame && !reduceMotion && window.matchMedia("(hover: hover)").matches) {
    coverFrame.addEventListener("pointermove", ev => {
      const r = coverFrame.getBoundingClientRect();
      const px = (ev.clientX - r.left) / r.width - .5, py = (ev.clientY - r.top) / r.height - .5;
      coverFrame.style.transform = `perspective(1400px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg)`;
      coverFrame.style.setProperty("--gx", `${((px + .5) * 100).toFixed(0)}%`);
      coverFrame.style.setProperty("--gy", `${((py + .5) * 100).toFixed(0)}%`);
    });
    coverFrame.addEventListener("pointerleave", () => { coverFrame.style.transform = ""; });
  }
  // count-up numbers
  main.querySelectorAll("[data-count]").forEach(el => {
    const target = parseFloat(el.dataset.count);
    const run = () => {
      if (reduceMotion) { el.textContent = target; return; }
      const t0 = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - t0) / 1300);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      const io2 = new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: .6 });
      io2.observe(el);
    } else run();
  });
  // chapter rail
  const chapters = [...main.querySelectorAll(".pc-sec")];
  if (chapters.length) {
    const rail = document.createElement("nav");
    rail.className = "pc-rail";
    rail.setAttribute("aria-label", "Case study chapters");
    chapters.forEach((sec, i) => {
      sec.id = `chapter-${i + 1}`;
      const h2 = sec.querySelector(".pc-head h2");
      const a = document.createElement("a");
      a.href = `#chapter-${i + 1}`;
      a.innerHTML = `<span>${h2 ? h2.textContent : "Chapter"}</span>`;
      rail.appendChild(a);
    });
    document.body.appendChild(rail);
    const links = [...rail.querySelectorAll("a")];
    let rt = false;
    const upd = () => {
      rt = false;
      rail.classList.toggle("show", window.scrollY > 500);
      const mid = window.innerHeight * .4;
      let cur = 0;
      chapters.forEach((sec, i) => { if (sec.getBoundingClientRect().top < mid) cur = i; });
      links.forEach((l, i) => l.classList.toggle("active", i === cur));
    };
    window.addEventListener("scroll", () => { if (!rt) { rt = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }
  initLightbox(main);
}

document.addEventListener("DOMContentLoaded", () => {
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;
  // Project details page: build it and stop (the rest is for the home page)
  if (document.body.classList.contains("project-page")) {
    initProjectPage();
    initCursor(finePointer);
    initChrome(finePointer, null);
    return;
  }

  // =====================================
  // 01. SCROLL TO ENTER THE WEBSITE (creative transition)
  // The planets dive into the centre, the olive circle swells to fill the
  // screen, then the site opens up from that same point like an iris.
  // =====================================
  const loader = document.getElementById("loader");
  const site = document.getElementById("site");
  let entered = false;
  function enterWorld() {
    if (entered) return;
    entered = true;
    try { sessionStorage.setItem("kk-entered", "1"); } catch (error) {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      site.classList.add("entered");
      document.body.classList.remove("loading");
      loader.remove();
      return;
    }
    const core = loader.querySelector(".loader-center").getBoundingClientRect();
    const cx = core.left + core.width / 2;
    const cy = core.top + core.height / 2;
    loader.querySelectorAll(".loader-portrait, .loader-name").forEach(el => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--dx", `${cx - (r.left + r.width / 2)}px`);
      el.style.setProperty("--dy", `${cy - (r.top + r.height / 2)}px`);
    });
    const far = Math.max(
      Math.hypot(cx, cy), Math.hypot(window.innerWidth - cx, cy),
      Math.hypot(cx, window.innerHeight - cy), Math.hypot(window.innerWidth - cx, window.innerHeight - cy)
    );
    loader.style.setProperty("--fill", ((far * 2) / core.width * 1.08).toFixed(2));
    site.style.setProperty("--ix", `${cx}px`);
    site.style.setProperty("--iy", `${cy}px`);
    window.scrollTo(0, 0);
    loader.classList.add("entering");
    // iris opens while the olive circle is still settling
    window.setTimeout(() => {
      site.classList.add("entered", "iris");
      void site.offsetWidth;
      site.classList.add("iris-open");
    }, 1250);
    window.setTimeout(() => {
      site.classList.remove("iris", "iris-open");
      document.body.classList.remove("loading");
      loader.remove();
    }, 2800);
  }
  // MOUSE / TRACKPAD SCROLL
  loader.addEventListener("wheel", (event) => {
    if (entered) return;
    if (event.deltaY > 0) {
      // Prevent the browser from scrolling behind the intro
      event.preventDefault();
      enterWorld();
    }
  }, { passive: false });
  // MOBILE TOUCH SWIPE
  let touchStartY = 0;
  loader.addEventListener("touchstart", (event) => {
    touchStartY = event.touches[0].clientY;
  }, { passive: true });
  loader.addEventListener("touchend", (event) => {
    if (entered) return;
    const touchEndY = event.changedTouches[0].clientY;
    const swipeDistance = touchStartY - touchEndY;
    // Swipe upward to enter
    if (swipeDistance > 35) {
      enterWorld();
    }
  }, { passive: true });
  // KEYBOARD SCROLL
  document.addEventListener("keydown", (event) => {
    if (entered) return;
    const scrollKeys = [
      "ArrowDown",
      "PageDown",
      " "
    ];
    if (scrollKeys.includes(event.key)) {
      event.preventDefault();
      enterWorld();
    }
  });

  // =====================================
  // 02. INTERACTIVE FLOATING OBJECTS
  // =====================================
  const loaderStage = document.querySelector(".loader-stage");
  const floatingObjects = document.querySelectorAll("[data-float]");
  loaderStage.addEventListener("pointermove", (event) => {
    const rect = loaderStage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    floatingObjects.forEach((object, index) => {
      const strength = (index + 1) * 8;
      object.style.marginLeft = `${x * strength}px`;
      object.style.marginTop = `${y * strength}px`;
    });
  });
  loaderStage.addEventListener("pointerleave", () => {
    floatingObjects.forEach(object => {
      object.style.marginLeft = "0px";
      object.style.marginTop = "0px";
    });
  });

  // =====================================
  // 03. CUSTOM CURSOR
  // =====================================
  initCursor(finePointer);

  // =====================================
  // 04. NAVIGATION MENU
  // =====================================
  const menuButton = document.getElementById("menuButton");
  const menuPanel = document.getElementById("menuPanel");
  const menuLinks = menuPanel.querySelectorAll("a");
  function closeMenu() {
    menuButton.classList.remove("active");
    menuPanel.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
  menuButton.addEventListener("click", () => {
    const isOpen = menuPanel.classList.toggle("open");
    menuButton.classList.toggle("active", isOpen);
    menuButton.setAttribute("aria-expanded", isOpen);
  });
  menuLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // =====================================
  // 05. WORK EXPERIENCE (CIRCLES)
  // =====================================
  const experienceStage = document.getElementById("experienceStage");
  const experienceOrbs = document.querySelectorAll("#experienceStage .interest-orb");
  const expPanel = document.getElementById("expPanel");
  function selectExperience(button) {
    const content = EXPERIENCE[button.dataset.experience];
    if (!content) return;
    experienceOrbs.forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    expPanel.classList.remove("detail-changing");
    void expPanel.offsetWidth;
    expPanel.classList.add("detail-changing");
    document.getElementById("expIndex").textContent = content.index;
    document.getElementById("expRole").textContent = content.role;
    document.getElementById("expCompany").textContent = content.company;
    document.getElementById("expMeta").textContent = content.meta;
    const list = document.getElementById("expList");
    list.textContent = "";
    content.points.forEach(point => {
      const item = document.createElement("li");
      item.textContent = point;
      list.appendChild(item);
    });
    const tags = document.getElementById("expTags");
    tags.textContent = "";
    content.tags.forEach(tag => {
      const chip = document.createElement("span");
      chip.textContent = tag;
      tags.appendChild(chip);
    });
    expPanel.scrollTop = 0;
  }
  // Convert each orb's CSS position into left/top percentages
  // so it can be dragged and still stay responsive.
  function initOrbPositions() {
    const stageRect = experienceStage.getBoundingClientRect();
    experienceOrbs.forEach(orb => {
      if (orb.dataset.dragReady) return;
      const radiusX = orb.offsetWidth / 2;
      const radiusY = orb.offsetHeight / 2;
      const cx = stageRect.width / 2;
      const cy = stageRect.height / 2;
      // Place the company circle's center on the outer border ring.
      const orbitX = cx - 1;
      const orbitY = cy - 1;
      const angle = (Number(orb.dataset.orbitAngle) || 0) * Math.PI / 180;
      const x = cx + Math.cos(angle) * orbitX;
      const y = cy + Math.sin(angle) * orbitY;
      orb.style.left = `${((x - radiusX) / stageRect.width) * 100}%`;
      orb.style.top = `${((y - radiusY) / stageRect.height) * 100}%`;
      orb.style.right = "auto";
      orb.style.bottom = "auto";
      orb.dataset.dragReady = "true";
    });
  }
  initOrbPositions();
  // ease each circle towards the pointer so movement feels fluid
  function glide(orb) {
    if (orb._raf) return;
    const tick = () => {
      const dx = orb._tx - orb._cx, dy = orb._ty - orb._cy;
      orb._cx += dx * .16; orb._cy += dy * .16;
      orb.style.left = `${orb._cx}%`;
      orb.style.top = `${orb._cy}%`;
      orb._raf = (Math.abs(dx) > .008 || Math.abs(dy) > .008) ? requestAnimationFrame(tick) : 0;
    };
    orb._raf = requestAnimationFrame(tick);
  }
  // Drag circles inside the orbit. A tap without movement = select.
  experienceOrbs.forEach(orb => {
    let startX = 0, startY = 0;
    let offsetX = 0, offsetY = 0;
    let moved = false;
    let active = false;
    orb.addEventListener("pointerdown", event => {
      active = true;
      moved = false;
      const orbRect = orb.getBoundingClientRect();
      startX = event.clientX;
      startY = event.clientY;
      offsetX = event.clientX - (orbRect.left + orbRect.width / 2);
      offsetY = event.clientY - (orbRect.top + orbRect.height / 2);
      orb._cx = orb._tx = parseFloat(orb.style.left) || 0;
      orb._cy = orb._ty = parseFloat(orb.style.top) || 0;
      orb.setPointerCapture(event.pointerId);
    });
    orb.addEventListener("pointermove", event => {
      if (!active) return;
      if (!moved && Math.hypot(event.clientX - startX, event.clientY - startY) < 6) return;
      moved = true;
      orb.classList.add("dragging");
      const stageRect = experienceStage.getBoundingClientRect();
      const radiusX = orb.offsetWidth / 2;
      const radiusY = orb.offsetHeight / 2;
      const cx = stageRect.width / 2;
      const cy = stageRect.height / 2;
      // The pink-marked path is the middle of the outer ellipse border.
      const orbitX = cx - 1;
      const orbitY = cy - 1;
      const pointerX = event.clientX - offsetX - stageRect.left;
      const pointerY = event.clientY - offsetY - stageRect.top;
      const wantedAngle = Math.atan2((pointerY - cy) / orbitY, (pointerX - cx) / orbitX);
      const otherCenters = [...experienceOrbs]
        .filter(other => other !== orb)
        .map(other => ({
          x: other.offsetLeft + other.offsetWidth / 2,
          y: other.offsetTop + other.offsetHeight / 2
        }));
      const pointAt = angle => ({ x: cx + Math.cos(angle) * orbitX, y: cy + Math.sin(angle) * orbitY });
      const tooClose = point => otherCenters.some(other => Math.hypot(point.x - other.x, point.y - other.y) < radiusX * 2 + 14);
      let angle = wantedAngle;
      if (tooClose(pointAt(angle))) {
        for (let step = 1; step <= 72; step++) {
          const offset = step * Math.PI / 72;
          const options = [wantedAngle + offset, wantedAngle - offset];
          const available = options.find(candidate => !tooClose(pointAt(candidate)));
          if (available !== undefined) { angle = available; break; }
        }
      }
      const point = pointAt(angle);
      orb._tx = ((point.x - radiusX) / stageRect.width) * 100;
      orb._ty = ((point.y - radiusY) / stageRect.height) * 100;
      glide(orb);
    });
    function endDrag(event) {
      if (!active) return;
      active = false;
      orb.classList.remove("dragging");
      if (orb.hasPointerCapture(event.pointerId)) {
        orb.releasePointerCapture(event.pointerId);
      }
      if (!moved) selectExperience(orb);
    }
    orb.addEventListener("pointerup", endDrag);
    orb.addEventListener("pointercancel", endDrag);
    // keyboard users: Enter / Space selects
    orb.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectExperience(orb);
      }
    });
  });
  // Start with the most recent role
  selectExperience(document.querySelector('#experienceStage [data-experience="rmt"]'));

  // =====================================
  // 06. PROJECT FILTERS
  // =====================================
  const filters = document.querySelectorAll(".work-filter");
  const projects = document.querySelectorAll(".work-card");
  const projectCounts = {
    all: projects.length,
    uiux: [...projects].filter(
      p => p.dataset.category === "uiux"
    ).length,
    web: [...projects].filter(
      p => p.dataset.category === "web"
    ).length,
    creative: [...projects].filter(
      p => p.dataset.category === "creative"
    ).length
  };
  filters.forEach(button => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;
      filters.forEach(filter => {
        filter.classList.remove("active");
      });
      button.classList.add("active");
      projects.forEach(project => {
        const matches =
          selected === "all" ||
          project.dataset.category === selected;
        project.classList.toggle("hide", !matches);
      });
      const countLabel = document.querySelector(".work-count");
      countLabel.textContent =
        `A CURATED COLLECTION / ${String(projectCounts[selected]).padStart(2, "0")} PROJECTS`;
    });
  });
  // Project cards: if a preview image is missing, keep the coloured block clean
  document.querySelectorAll(".work-visual img").forEach(img => {
    const hide = () => { img.style.visibility = "hidden"; };
    img.addEventListener("error", hide);
    if (img.complete && img.naturalWidth === 0) hide();
  });

  // =====================================
  // 07. SCROLL REVEAL ANIMATIONS
  // =====================================
  const revealSelectors = [
    ".identity-index",
    ".identity-pre",
    ".identity-name",
    ".portrait-wrap",
    ".identity-story",
    ".section-heading",
    ".experience-orbit",
    ".exp-panel",
    ".interest-board",
    ".work-intro",
    ".work-toolbar",
    ".work-card",
    ".diary-header",
    ".diary-photo",
    ".diary-note",
    ".contact > *"
  ];
  const revealElements = document.querySelectorAll(
    revealSelectors.join(",")
  );
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if ("IntersectionObserver" in window && !reducedMotion) {
    revealElements.forEach(element => {
      element.classList.add("js-reveal");
    });
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
      }
    );
    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  }

  // =====================================
  // 08. OPENING IMAGE PARALLAX
  // =====================================
  const opening = document.querySelector(".opening");
  const openingVisual = document.querySelector(".opening-visual");
  if (finePointer) {
    opening.addEventListener("pointermove", event => {
      const rect = opening.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      openingVisual.style.marginLeft = `${x * 18}px`;
      openingVisual.style.marginTop = `${y * 18}px`;
    });
    opening.addEventListener("pointerleave", () => {
      openingVisual.style.marginLeft = "0px";
      openingVisual.style.marginTop = "0px";
    });
  }

  // =====================================
  // 10. CONTACT SIDE FORM (WEB3FORMS)
  // =====================================
  const openContact = document.getElementById("openContact");
  const contactFab = document.getElementById("contactFab");
  const closeContact = document.getElementById("closeContact");
  const contactDrawer = document.getElementById("contactDrawer");
  const drawerOverlay = document.getElementById("drawerOverlay");
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const drawerSubmit = document.getElementById("drawerSubmit");
  let lastFocused = null;
  function openDrawer() {
    lastFocused = document.activeElement;
    closeMenu();
    contactDrawer.classList.add("open");
    drawerOverlay.classList.add("open");
    site.classList.add("drawer-open");
    document.body.classList.add("no-scroll");
    contactDrawer.setAttribute("aria-hidden", "false");
    window.setTimeout(() => {
      const firstField = contactForm.querySelector("input[name='name']");
      if (firstField) firstField.focus();
    }, 450);
  }
  function closeDrawer() {
    contactDrawer.classList.remove("open");
    drawerOverlay.classList.remove("open");
    site.classList.remove("drawer-open");
    document.body.classList.remove("no-scroll");
    contactDrawer.setAttribute("aria-hidden", "true");
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }
  [openContact, contactFab].forEach(button => {
    if (button) button.addEventListener("click", openDrawer);
  });
  closeContact.addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && contactDrawer.classList.contains("open")) {
      closeDrawer();
    }
  });
  // The "Say hello" link in the menu also opens the form
  menuLinks.forEach(link => {
    if (link.getAttribute("href") === "#contact") {
      link.addEventListener("click", () => {
        window.setTimeout(openDrawer, 450);
      });
    }
  });
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    formStatus.className = "form-status";
    formStatus.textContent = "";
    // simple validation
    let valid = true;
    contactForm.querySelectorAll(".field").forEach(field => {
      const input = field.querySelector("input, textarea");
      const ok = input.value.trim() !== "" && input.checkValidity();
      field.classList.toggle("invalid", !ok);
      if (!ok) valid = false;
    });
    if (!valid) {
      formStatus.classList.add("error");
      formStatus.textContent = "Please fill in all the fields ♡";
      return;
    }
    drawerSubmit.disabled = true;
    drawerSubmit.querySelector("span").textContent = "SENDING...";
    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(Object.fromEntries(new FormData(contactForm)))
      });
      const result = await response.json();
      if (response.ok && result.success) {
        formStatus.classList.add("success");
        formStatus.textContent = "Message sent! I'll get back to you soon ♡";
        contactForm.reset();
      } else {
        throw new Error(result.message || "Something went wrong");
      }
    } catch (error) {
      formStatus.classList.add("error");
      formStatus.textContent = "Oops, that didn't go through. Please try again.";
    } finally {
      drawerSubmit.disabled = false;
      drawerSubmit.querySelector("span").textContent = "SEND MESSAGE";
    }
  });

  // =====================================
    // 11. DIARY PICTURE POP-UP
    // =====================================
    const diaryPhotos = [...document.querySelectorAll(".diary-photo")];
    const lightbox = document.getElementById("lightbox");
    const lbTrack = document.getElementById("lbTrack");
    const lbViewport = document.getElementById("lbViewport");
    const lbInfo = document.getElementById("lbInfo");
    const lbThumbs = document.getElementById("lbThumbs");
    const lbClose = document.getElementById("lbClose");
    const lbPrev = document.getElementById("lbPrev");
    const lbNext = document.getElementById("lbNext");
    const lbBackdrop = document.getElementById("lightboxBackdrop");
    // Build the slides from the pictures already in the diary
    const diarySlides = diaryPhotos.map(figure => {
      const image = figure.querySelector("img");
      return {
        src: image.getAttribute("src"),
        alt: image.getAttribute("alt") || "",
        kicker: figure.querySelector("figcaption span").textContent.replace(/^\d+\s*\/\s*/, ""),
        title: figure.querySelector("figcaption strong").textContent,
        story: figure.dataset.story || "",
        note: figure.dataset.note || ""
      };
    });
    diarySlides.forEach((slide, index) => {
      const item = document.createElement("div");
      item.className = "lb-slide";
      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = slide.alt;
      img.draggable = false;
      img.addEventListener("error", () => { img.style.visibility = "hidden"; });
      item.appendChild(img);
      lbTrack.appendChild(item);
      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "lb-thumb";
      thumb.setAttribute("aria-label", `Go to picture ${index + 1}`);
      const thumbImg = document.createElement("img");
      thumbImg.src = slide.src;
      thumbImg.alt = "";
      thumbImg.addEventListener("error", () => { thumbImg.style.visibility = "hidden"; });
      thumb.appendChild(thumbImg);
      thumb.addEventListener("click", () => goToSlide(index));
      lbThumbs.appendChild(thumb);
    });
    let lbIndex = 0;
    let lbLastFocused = null;
    function goToSlide(index) {
      const total = diarySlides.length;
      if (!total) return;
      lbIndex = (index + total) % total;
      const slide = diarySlides[lbIndex];
      lbTrack.style.transform = `translateX(-${lbIndex * 100}%)`;
      document.getElementById("lbCount").textContent =
        `${String(lbIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      document.getElementById("lbKicker").textContent = slide.kicker;
      document.getElementById("lbTitle").textContent = slide.title;
      document.getElementById("lbStory").textContent = slide.story;
      document.getElementById("lbNote").textContent = slide.note;
      lbThumbs.querySelectorAll(".lb-thumb").forEach((thumb, i) => {
        thumb.classList.toggle("active", i === lbIndex);
      });
      lbInfo.classList.remove("changing");
      void lbInfo.offsetWidth;
      lbInfo.classList.add("changing");
    }
    function openLightbox(index) {
      lbLastFocused = document.activeElement;
      goToSlide(index);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      site.classList.add("drawer-open");
      document.body.classList.add("no-scroll");
      lbClose.focus({ preventScroll: true });
    }
    function closeLightbox() {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      site.classList.remove("drawer-open");
      document.body.classList.remove("no-scroll");
      if (lbLastFocused && lbLastFocused.focus) {
        lbLastFocused.focus({ preventScroll: true });
      }
    }
    diaryPhotos.forEach((figure, index) => {
      figure.addEventListener("click", () => openLightbox(index));
      figure.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(index);
        }
      });
    });
    lbPrev.addEventListener("click", () => goToSlide(lbIndex - 1));
    lbNext.addEventListener("click", () => goToSlide(lbIndex + 1));
    lbClose.addEventListener("click", closeLightbox);
    lbBackdrop.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", event => {
      if (!lightbox.classList.contains("open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") goToSlide(lbIndex - 1);
      if (event.key === "ArrowRight") goToSlide(lbIndex + 1);
    });
    // swipe / drag to change picture
    let lbStartX = null;
    lbViewport.addEventListener("pointerdown", event => {
      lbStartX = event.clientX;
    });
    lbViewport.addEventListener("pointerup", event => {
      if (lbStartX === null) return;
      const distance = event.clientX - lbStartX;
      lbStartX = null;
      if (Math.abs(distance) > 50) {
        goToSlide(distance < 0 ? lbIndex + 1 : lbIndex - 1);
      }
    });
    lbViewport.addEventListener("pointercancel", () => { lbStartX = null; });

  // =====================================
  // 12. RETURNING FROM A PROJECT PAGE: SKIP THE INTRO
  // =====================================
  if (document.documentElement.classList.contains("skip-intro")) {
    entered = true;
    site.classList.add("entered");
    document.body.classList.remove("loading");
    loader.remove();
    if (location.hash.length > 1) {
      const target = document.querySelector(location.hash);
      if (target) {
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: "instant", block: "start" });
        });
      }
    }
  }

  // =====================================
  // 13. SMOOTH EXTRAS
  // =====================================
  initChrome(finePointer, null);
  initTools();

  // =====================================
  // 09. CURRENT YEAR
  // =====================================
  document.getElementById("year").textContent =
    new Date().getFullYear();
});
