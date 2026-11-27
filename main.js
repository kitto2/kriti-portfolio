
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // 01. SCROLL TO ENTER THE WEBSITE
  // =====================================

  const loader = document.getElementById("loader");
  const site = document.getElementById("site");

  let entered = false;

  function enterWorld() {

    if (entered) return;

    entered = true;

    // Reveal main website
    site.classList.add("entered");

    // Animate intro away
    loader.classList.add("exit");

    // Unlock normal scrolling
    document.body.classList.remove("loading");

    // Remove intro after animation
    window.setTimeout(() => {
      loader.remove();
    }, 1100);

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

  const cursor = document.querySelector(".cursor");

  const follower = document.querySelector(".cursor-follower");

  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;


  if (finePointer) {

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


    document.querySelectorAll("a, button, .interest-orb").forEach(element => {

      element.addEventListener("mouseenter", () => {

        follower.classList.add("hover");

      });

      element.addEventListener("mouseleave", () => {

        follower.classList.remove("hover");

      });

    });

  }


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
  // 05. PERSONALITY ORBIT
  // =====================================

   const interestContent = {

    design: {

      number: "01 / THE DESIGN CORNER",

      title: "Colours, creativity and everything in between.",

      description:
        "I love playing with colours, exploring layouts, experimenting with fonts and bringing visual ideas to life. Give me a blank canvas and a little inspiration, and I can happily spend hours creating something beautiful."

    },


    food: {

      number: "02 / THE FOOD DIARIES",

      title: "Food is my ultimate happy place.",

      description:
        "Keema noodles, momo, Korean, Chinese, dal bhat... my love for food has no limits. Good food makes an ordinary day special, lifts my mood and is honestly one of life's greatest little pleasures."

    },


    art: {

      number: "03 / THE ART CORNER",

      title: "A little colour makes everything better.",

      description:
        "I enjoy getting creative, playing with different colours, exploring textures and trying new things. Sometimes I have a plan, sometimes I just let my imagination take over. Either way, creating makes me happy."

    },


    wellness: {

      number: "04 / THE LITTLE WELLNESS SPACE",

      title: "Fresh air, little walks and feeling good.",

      description:
        "I love morning walks, peaceful moments and getting a little workout in. Nothing too complicated, just small efforts to stay active, clear my head and feel good throughout the day."

    },


    dreams: {

      number: "05 / THE DAYDREAMING DEPARTMENT",

      title: "My mind is always somewhere else.",

      description:
        "I'm a professional daydreamer with a head full of random thoughts, endless possibilities and future plans. One little thought leads to another, and before I know it, I've imagined an entire new world. And yes, big dreams and a healthy bank balance keep me motivated!"

    }

  };

  const interestButtons = document.querySelectorAll(".interest-orb");

  const interestDetail = document.getElementById("interestDetail");

  const interestStage = document.getElementById("interestStage");

  const interestCenter = document.querySelector(".interest-center");


  function selectInterest(button) {

    const content = interestContent[button.dataset.interest];

    if (!content) return;

    interestButtons.forEach(item => item.classList.remove("selected"));

    button.classList.add("selected");

    interestDetail.classList.remove("detail-changing");

    void interestDetail.offsetWidth;

    interestDetail.classList.add("detail-changing");

    interestDetail.querySelector(".detail-number").textContent = content.number;

    interestDetail.querySelector("h3").textContent = content.title;

    interestDetail.querySelector("p").textContent = content.description;

  }


  // Convert each orb's CSS position into left/top percentages
  // so it can be dragged and still stay responsive.

  function initOrbPositions() {

    const stageRect = interestStage.getBoundingClientRect();

    interestButtons.forEach(orb => {

      if (orb.dataset.dragReady) return;

      const x = orb.offsetLeft;
      const y = orb.offsetTop;

      orb.style.left = `${(x / stageRect.width) * 100}%`;
      orb.style.top = `${(y / stageRect.height) * 100}%`;
      orb.style.right = "auto";
      orb.style.bottom = "auto";

      orb.dataset.dragReady = "true";

    });

  }

  initOrbPositions();


  // Drag orbs inside the orbit. A tap without movement = select.

  interestButtons.forEach(orb => {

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

      orb.setPointerCapture(event.pointerId);

    });

    orb.addEventListener("pointermove", event => {

      if (!active) return;

      if (!moved && Math.hypot(event.clientX - startX, event.clientY - startY) < 6) return;

      moved = true;
      orb.classList.add("dragging");

      const stageRect = interestStage.getBoundingClientRect();

      const radius = orb.offsetWidth / 2;

      const cx = stageRect.width / 2;
      const cy = stageRect.height / 2;

      // desired orb centre in stage coordinates
      let px = event.clientX - offsetX - stageRect.left;
      let py = event.clientY - offsetY - stageRect.top;

      // keep inside the orbit (ellipse)
      const rx = cx - radius - 4;
      const ry = cy - radius - 4;

      let dx = (px - cx) / rx;
      let dy = (py - cy) / ry;
      const d = Math.hypot(dx, dy);

      if (d > 1) {
        px = cx + (dx / d) * rx;
        py = cy + (dy / d) * ry;
      }

      // keep away from the centre circle and the other orbs
      const blockers = [{
        x: cx,
        y: cy,
        r: interestCenter.offsetWidth / 2 + radius + 8
      }];

      interestButtons.forEach(other => {

        if (other === orb) return;

        blockers.push({
          x: other.offsetLeft + other.offsetWidth / 2,
          y: other.offsetTop + other.offsetHeight / 2,
          r: other.offsetWidth / 2 + radius + 6
        });

      });

      blockers.forEach(b => {

        let vx = px - b.x;
        let vy = py - b.y;
        const dist = Math.hypot(vx, vy) || 0.001;

        if (dist < b.r) {
          px = b.x + (vx / dist) * b.r;
          py = b.y + (vy / dist) * b.r;
        }

      });

      orb.style.left = `${((px - radius) / stageRect.width) * 100}%`;
      orb.style.top = `${((py - radius) / stageRect.height) * 100}%`;

    });

    function endDrag(event) {

      if (!active) return;

      active = false;

      orb.classList.remove("dragging");

      if (orb.hasPointerCapture(event.pointerId)) {
        orb.releasePointerCapture(event.pointerId);
      }

      if (!moved) selectInterest(orb);

    }

    orb.addEventListener("pointerup", endDrag);
    orb.addEventListener("pointercancel", endDrag);

    // keyboard users: Enter / Space selects
    orb.addEventListener("keydown", event => {

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectInterest(orb);
      }

    });

  });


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
    ".interest-stage",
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
  // 09. CURRENT YEAR
  // =====================================

  document.getElementById("year").textContent =
    new Date().getFullYear();


});
