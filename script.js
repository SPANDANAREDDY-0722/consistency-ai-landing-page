/**
 * Consistency.AI — Interactive Landing Page & Learning Dashboard
 * Pure Vanilla JavaScript (ES module, zero dependencies).
 */

const WEEKLY_DATA = [
  {
    id: "monday",
    num: "01",
    name: "Monday",
    short: "Mon",
    type: "weekday",
    badge: "Day 01 · Weekday Routine",
    activity: "Learning and Practice",
    description:
      "Weekday session focused on consistent learning and hands-on practice.",
  },
  {
    id: "tuesday",
    num: "02",
    name: "Tuesday",
    short: "Tue",
    type: "weekday",
    badge: "Day 02 · Weekday Routine",
    activity: "Learning and Practice",
    description:
      "Weekday session focused on consistent learning and hands-on practice.",
  },
  {
    id: "wednesday",
    num: "03",
    name: "Wednesday",
    short: "Wed",
    type: "weekday",
    badge: "Day 03 · Weekday Routine",
    activity: "Learning and Practice",
    description:
      "Weekday session focused on consistent learning and hands-on practice.",
  },
  {
    id: "thursday",
    num: "04",
    name: "Thursday",
    short: "Thu",
    type: "weekday",
    badge: "Day 04 · Weekday Routine",
    activity: "Learning and Practice",
    description:
      "Weekday session focused on consistent learning and hands-on practice.",
  },
  {
    id: "friday",
    num: "05",
    name: "Friday",
    short: "Fri",
    type: "weekday",
    badge: "Day 05 · Weekday Routine",
    activity: "Learning and Practice",
    description:
      "Weekday session focused on consistent learning and hands-on practice.",
  },
  {
    id: "saturday",
    num: "06",
    name: "Saturday",
    short: "Sat",
    type: "saturday",
    badge: "Day 06 · Weekend Preparation",
    activity: "Interview Day",
    description:
      "Dedicated weekly day focused on interview preparation.",
  },
  {
    id: "sunday",
    num: "07",
    name: "Sunday",
    short: "Sun",
    type: "sunday",
    badge: "Day 07 · Weekend Preparation",
    activity: "Aptitude",
    description:
      "Dedicated weekly day focused on aptitude practice.",
  },
];

const CURRICULUM_STAGES = {
  python: {
    kicker: "Stage 01 · Foundation",
    title: "Python Programming",
    description:
      "The journey begins with 12 structured weeks of Python Programming, spanning Days 1–84 to build reliable programming foundations before transitioning to Data Structures and Algorithms.",
    primaryLabel: "Duration",
    primaryValue: "12 weeks",
    secondaryLabel: "Schedule Span",
    secondaryValue: "Days 1–84",
    nextLabel: "Next Step",
    nextValue: "DSA begins Week 13",
  },
  dsa: {
    kicker: "Stage 02 · Problem-Solving",
    title: "Data Structures and Algorithms (DSA)",
    description:
      "Following the 12-week Python Programming phase, Data Structures and Algorithms begins from Week 13. Detailed topic outlines and session schedules are shared by the course team.",
    primaryLabel: "Begins",
    primaryValue: "Week 13",
    secondaryLabel: "Prerequisite Stage",
    secondaryValue: "Python (Days 1–84)",
    nextLabel: "Focus",
    nextValue: "DSA Learning & Practice",
  },
};

const VALIDATION_RULES = {
  fullNamePattern: /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ\s'.-]{1,79}$/,
  emailPattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  phoneAllowedPattern: /^\+?[\d\s-]+$/,
  indianMobilePattern: /^[6-9]\d{9}$/,
};

/**
 * Returns a clean minimal SVG string for each day type.
 * @param {"weekday" | "saturday" | "sunday"} type
 * @returns {string}
 */
function getDayIconMarkup(type) {
  if (type === "saturday") {
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
  }
  if (type === "sunday") {
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
  }
  return `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
}

/**
 * Sticky header elevation, subtle scroll progress bar, and mobile menu toggle.
 */
function initNavigation() {
  const header = document.getElementById("site-header");
  const progressBar = document.getElementById("scroll-progress");
  const toggleBtn = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  const updateOnScroll = () => {
    const scrollTop = window.scrollY;
    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 12);
    }
    if (progressBar) {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const ratio = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
      progressBar.style.transform = `scaleX(${ratio})`;
    }
  };

  updateOnScroll();
  window.addEventListener("scroll", updateOnScroll, { passive: true });
  window.addEventListener("resize", updateOnScroll, { passive: true });

  if (!toggleBtn || !mobileMenu) return;

  const setMenuOpen = (isOpen) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    mobileMenu.hidden = !isOpen;
  };

  toggleBtn.addEventListener("click", () => {
    const open = toggleBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!open);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      toggleBtn.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (
      window.innerWidth > 820 &&
      toggleBtn.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
    }
  });
}

/**
 * Tracks active section in both desktop and mobile navigation links.
 */
function initActiveNavTracking() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(
    document.querySelectorAll(".desktop-nav .nav-link, .mobile-nav-link")
  );
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
    return;
  }

  const activate = (id) => {
    navLinks.forEach((link) => {
      const match = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", match);
      if (match) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target.id) {
        activate(visible[0].target.id);
      }
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/**
 * Re-triggers a subtle CSS entrance pulse when dynamic panel content updates.
 * @param {HTMLElement | null} el
 */
function pulseElement(el) {
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  el.classList.remove("is-updated");
  void el.offsetWidth;
  el.classList.add("is-updated");
}

const daySyncSubscribers = [];

function notifyDaySelected(index) {
  daySyncSubscribers.forEach((fn) => fn(index));
}

/**
 * Builds the 84-day matrix inside the hero visual and wires its Phase 01/02 mini switch.
 */
function initHeroVisual() {
  const matrix = document.getElementById("hero-matrix");
  const caption = document.getElementById("matrix-caption");
  const defaultCaption = "12 weeks × 7 days";

  if (matrix) {
    const fragment = document.createDocumentFragment();
    for (let week = 0; week < 12; week += 1) {
      for (let day = 0; day < 7; day += 1) {
        const cell = document.createElement("span");
        const dayMeta = WEEKLY_DATA[day];
        const absoluteDay = week * 7 + day + 1;
        cell.className = "m-cell";
        if (day === 5) {
          cell.classList.add("is-sat");
        } else if (day === 6) {
          cell.classList.add("is-sun");
        } else if ((week + day) % 4 === 0) {
          cell.classList.add("is-deep");
        } else if ((week + day) % 3 === 0) {
          cell.classList.add("is-mid");
        }

        const label = `Wk ${week + 1} · Day ${absoluteDay} · ${dayMeta.activity}`;
        cell.setAttribute("title", label);

        if (caption) {
          cell.addEventListener("mouseenter", () => {
            caption.textContent = label;
          });
        }

        fragment.appendChild(cell);
      }
    }
    matrix.appendChild(fragment);

    if (caption) {
      matrix.addEventListener("mouseleave", () => {
        caption.textContent = defaultCaption;
      });
    }
  }

  const miniTabs = Array.from(document.querySelectorAll("[data-hero-stage]"));
  const heading = document.getElementById("hero-preview-heading");
  const pythonView = document.getElementById("hero-view-python");
  const dsaView = document.getElementById("hero-view-dsa");

  miniTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const stage = tab.getAttribute("data-hero-stage");
      const showPython = stage === "python";

      miniTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      if (heading) {
        heading.textContent = showPython
          ? "Python Programming"
          : "Data Structures & Algorithms";
      }
      if (pythonView) pythonView.hidden = !showPython;
      if (dsaView) dsaView.hidden = showPython;
    });
  });

  // Gentle desktop pointer parallax on the floating glass hero stage
  const heroStage = document.getElementById("hero-stage");
  const canTilt =
    heroStage &&
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canTilt && heroStage) {
    let rafId = null;
    heroStage.addEventListener("pointermove", (event) => {
      if (window.innerWidth <= 680) return;
      const rect = heroStage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      const tiltX = Math.max(-5, Math.min(5, nx * 8));
      const tiltY = Math.max(-5, Math.min(5, -ny * 7));

      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        heroStage.style.setProperty("--tilt-x", `${tiltX.toFixed(2)}deg`);
        heroStage.style.setProperty("--tilt-y", `${tiltY.toFixed(2)}deg`);
      });
    });

    heroStage.addEventListener("pointerleave", () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      heroStage.style.setProperty("--tilt-x", "0deg");
      heroStage.style.setProperty("--tilt-y", "0deg");
    });
  }
}

/**
 * Interactive Learning Journey Dashboard:
 * - Animated sliding tab indicator
 * - Overview / Python / DSA / Weekly Schedule tabs
 * - Interactive 12-week Python day-range explorer
 * - Synced Weekly Schedule tab selector
 */
function initLearningDashboard() {
  const tabList = document.getElementById("dashboard-tabs");
  const indicator = document.getElementById("tab-indicator");
  if (!tabList) return;

  const tabs = Array.from(tabList.querySelectorAll(".dashboard-tab"));
  const panels = new Map(
    tabs.map((tab) => [
      tab.getAttribute("data-tab"),
      document.getElementById(tab.getAttribute("aria-controls") || ""),
    ])
  );

  const moveIndicator = (activeTab) => {
    if (!indicator || !activeTab) return;
    indicator.style.width = `${activeTab.offsetWidth}px`;
    indicator.style.transform = `translateX(${activeTab.offsetLeft - 4}px)`;
  };

  const selectTab = (tabName, shouldFocus = false) => {
    const activeTab = tabs.find((t) => t.getAttribute("data-tab") === tabName);
    if (!activeTab) return;

    tabs.forEach((tab) => {
      const isCurrent = tab === activeTab;
      tab.classList.toggle("is-active", isCurrent);
      tab.setAttribute("aria-selected", String(isCurrent));
      tab.setAttribute("tabindex", isCurrent ? "0" : "-1");

      const panel = panels.get(tab.getAttribute("data-tab"));
      if (panel) {
        panel.hidden = !isCurrent;
        panel.classList.toggle("is-active", isCurrent);
      }
    });

    moveIndicator(activeTab);
    if (shouldFocus) {
      activeTab.focus();
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      selectTab(tab.getAttribute("data-tab"));
    });

    tab.addEventListener("keydown", (event) => {
      let nextIdx = -1;
      if (event.key === "ArrowRight") nextIdx = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") nextIdx = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") nextIdx = 0;
      if (event.key === "End") nextIdx = tabs.length - 1;

      if (nextIdx !== -1) {
        event.preventDefault();
        selectTab(tabs[nextIdx].getAttribute("data-tab"), true);
      }
    });
  });

  // In-panel jump buttons (e.g., Overview -> Python / DSA / Weekly)
  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-jump-tab");
      if (target) {
        selectTab(target, true);
      }
    });
  });

  // Position sliding indicator accurately once fonts/layout settle
  selectTab("overview");
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const current = tabs.find((t) => t.classList.contains("is-active"));
      moveIndicator(current);
    });
  }
  window.addEventListener("resize", () => {
    const current = tabs.find((t) => t.classList.contains("is-active"));
    moveIndicator(current);
  });

  // Build 12-week Python day-range selector
  const weekGrid = document.getElementById("week-grid");
  const weekTitle = document.getElementById("week-detail-title");
  const weekRange = document.getElementById("week-detail-range");

  if (weekGrid && weekTitle && weekRange) {
    const weekButtons = [];
    for (let week = 1; week <= 12; week += 1) {
      const startDay = (week - 1) * 7 + 1;
      const endDay = week * 7;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "week-btn";
      btn.textContent = `Week ${week}`;
      btn.setAttribute("aria-pressed", String(week === 1));
      if (week === 1) btn.classList.add("is-selected");

      btn.addEventListener("click", () => {
        weekButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-selected", active);
          b.setAttribute("aria-pressed", String(active));
        });
        weekTitle.textContent = `Week ${week}`;
        weekRange.textContent = `Days ${startDay}–${endDay}`;
        pulseElement(document.getElementById("week-detail"));
      });

      weekButtons.push(btn);
      weekGrid.appendChild(btn);
    }
  }

  // Build Weekly Schedule tab day buttons inside dashboard (synced with full planner)
  const dashButtonsWrap = document.getElementById("dash-day-buttons");
  const dashDetail = document.getElementById("dash-day-detail");
  const dashTag = document.getElementById("dash-day-tag");
  const dashTitle = document.getElementById("dash-day-title");
  const dashActivity = document.getElementById("dash-day-activity");
  const dashDesc = document.getElementById("dash-day-desc");

  if (dashButtonsWrap && dashTag && dashTitle && dashActivity && dashDesc) {
    const dayBtns = WEEKLY_DATA.map((day, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dash-day-btn";
      btn.innerHTML = `<strong>${day.name}</strong><span>${day.activity}</span>`;
      btn.setAttribute("aria-pressed", String(idx === 0));
      if (idx === 0) btn.classList.add("is-selected");

      btn.addEventListener("click", () => {
        notifyDaySelected(idx);
      });

      dashButtonsWrap.appendChild(btn);
      return btn;
    });

    const syncDashDay = (activeIdx) => {
      const day = WEEKLY_DATA[activeIdx];
      if (!day) return;
      dayBtns.forEach((b, i) => {
        const active = i === activeIdx;
        b.classList.toggle("is-selected", active);
        b.setAttribute("aria-pressed", String(active));
      });
      dashTag.textContent = day.badge;
      dashTitle.textContent = day.name;
      dashActivity.textContent = day.activity;
      dashDesc.textContent = day.description;
      pulseElement(dashDetail);
    };

    daySyncSubscribers.push(syncDashDay);
  }
}

/**
 * Interactive 7-day Weekly Schedule Planner with Prev/Next navigation.
 */
function initWeeklyPlanner() {
  const grid = document.getElementById("planner-grid");
  const detail = document.getElementById("planner-detail");
  const badge = document.getElementById("planner-badge");
  const dayHeading = document.getElementById("planner-detail-day");
  const activity = document.getElementById("planner-detail-activity");
  const desc = document.getElementById("planner-detail-desc");
  const counter = document.getElementById("planner-counter");
  const prevBtn = document.getElementById("planner-prev");
  const nextBtn = document.getElementById("planner-next");

  if (!grid || !detail || !badge || !dayHeading || !activity || !desc || !counter) {
    return;
  }

  let activeIndex = 0;

  const cards = WEEKLY_DATA.map((day, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "planner-day-card";
    if (day.type === "saturday") btn.classList.add("is-saturday");
    if (day.type === "sunday") btn.classList.add("is-sunday");

    btn.innerHTML = `
      <span class="planner-card-head">
        <span class="planner-day-num">Day ${day.num}</span>
        <span class="planner-card-icon" aria-hidden="true">${getDayIconMarkup(day.type)}</span>
      </span>
      <span>
        <span class="planner-card-name">${day.name}</span>
        <span class="planner-card-activity">${day.activity}</span>
      </span>
    `;

    btn.addEventListener("click", () => notifyDaySelected(index));
    btn.addEventListener("keydown", (event) => {
      let target = -1;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        target = (index + 1) % WEEKLY_DATA.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        target = (index - 1 + WEEKLY_DATA.length) % WEEKLY_DATA.length;
      } else if (event.key === "Home") {
        target = 0;
      } else if (event.key === "End") {
        target = WEEKLY_DATA.length - 1;
      }

      if (target !== -1) {
        event.preventDefault();
        notifyDaySelected(target);
        cards[target].focus();
      }
    });
    grid.appendChild(btn);
    return btn;
  });

  function selectDay(index, animate = true) {
    activeIndex = (index + WEEKLY_DATA.length) % WEEKLY_DATA.length;
    const day = WEEKLY_DATA[activeIndex];

    cards.forEach((card, i) => {
      const selected = i === activeIndex;
      card.classList.toggle("is-selected", selected);
      card.setAttribute("aria-pressed", String(selected));
    });

    detail.classList.toggle("is-saturday", day.type === "saturday");
    detail.classList.toggle("is-sunday", day.type === "sunday");
    badge.textContent = day.badge;
    dayHeading.textContent = day.name;
    activity.textContent = day.activity;
    desc.textContent = day.description;
    counter.textContent = `${activeIndex + 1} / ${WEEKLY_DATA.length}`;
    if (animate) pulseElement(detail);
  }

  daySyncSubscribers.push((idx) => selectDay(idx, true));

  if (prevBtn) {
    prevBtn.addEventListener("click", () => notifyDaySelected(activeIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => notifyDaySelected(activeIndex + 1));
  }

  selectDay(0, false);
}

/**
 * Interactive Curriculum Roadmap (Stage 1: Python, Stage 2: DSA).
 */
function initCurriculumRoadmap() {
  const buttons = Array.from(document.querySelectorAll("[data-curriculum-stage]"));
  const trackDsa = document.getElementById("track-fill-dsa");
  const kicker = document.getElementById("stage-detail-kicker");
  const title = document.getElementById("stage-detail-title");
  const desc = document.getElementById("stage-detail-desc");
  const metaPrimary = document.getElementById("stage-meta-primary");
  const metaSecondary = document.getElementById("stage-meta-secondary");
  const metaNext = document.getElementById("stage-meta-next");
  const metaContainer = document.getElementById("stage-detail-meta");

  if (!buttons.length || !kicker || !title || !desc || !metaContainer) return;

  const metaTerms = Array.from(metaContainer.querySelectorAll("dt"));

  const detailPanel = document.getElementById("stage-detail-panel");

  const renderStage = (stageKey, animate = true) => {
    const data = CURRICULUM_STAGES[stageKey];
    if (!data) return;

    buttons.forEach((btn) => {
      const active = btn.getAttribute("data-curriculum-stage") === stageKey;
      btn.classList.toggle("is-selected", active);
      btn.setAttribute("aria-pressed", String(active));
      const statusText = btn.querySelector(".stage-status-text");
      if (statusText) {
        statusText.textContent = active
          ? "Selected stage"
          : "Click to view stage details";
      }
    });

    if (trackDsa) {
      trackDsa.classList.toggle("is-lit", stageKey === "dsa");
    }

    kicker.textContent = data.kicker;
    title.textContent = data.title;
    desc.textContent = data.description;

    if (metaTerms[0]) metaTerms[0].textContent = data.primaryLabel;
    if (metaTerms[1]) metaTerms[1].textContent = data.secondaryLabel;
    if (metaTerms[2]) metaTerms[2].textContent = data.nextLabel;

    if (metaPrimary) metaPrimary.textContent = data.primaryValue;
    if (metaSecondary) metaSecondary.textContent = data.secondaryValue;
    if (metaNext) metaNext.textContent = data.nextValue;

    if (animate) pulseElement(detailPanel);
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const stage = btn.getAttribute("data-curriculum-stage");
      if (stage) renderStage(stage, true);
    });
  });

  renderStage("python", false);
}

/**
 * Accessible FAQ Accordion with smooth CSS grid animation and keyboard navigation.
 */
function initFaqAccordion() {
  const accordion = document.getElementById("faq-accordion");
  if (!accordion) return;

  const triggers = Array.from(accordion.querySelectorAll(".accordion-trigger"));

  const setExpanded = (trigger, expanded) => {
    const panelId = trigger.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    const item = trigger.closest(".accordion-item");
    trigger.setAttribute("aria-expanded", String(expanded));
    if (panel) {
      panel.classList.toggle("is-open", expanded);
    }
    if (item) {
      item.classList.toggle("is-open", expanded);
    }
  };

  triggers.forEach((trigger, index) => {
    trigger.addEventListener("click", () => {
      const open = trigger.getAttribute("aria-expanded") === "true";
      triggers.forEach((other) => {
        if (other !== trigger) setExpanded(other, false);
      });
      setExpanded(trigger, !open);
    });

    trigger.addEventListener("keydown", (event) => {
      let target = -1;
      if (event.key === "ArrowDown") target = (index + 1) % triggers.length;
      if (event.key === "ArrowUp") target = (index - 1 + triggers.length) % triggers.length;
      if (event.key === "Home") target = 0;
      if (event.key === "End") target = triggers.length - 1;

      if (target !== -1) {
        event.preventDefault();
        triggers[target].focus();
      }
    });
  });
}

/**
 * Validates a single signup form field.
 * @param {string} fieldName
 * @param {string} rawValue
 * @returns {string}
 */
function validateField(fieldName, rawValue) {
  const value = rawValue.trim();

  if (fieldName === "fullName") {
    if (!value) return "Please enter your full name.";
    if (value.length < 2) return "Full name must be at least 2 characters.";
    if (!VALIDATION_RULES.fullNamePattern.test(value)) {
      return "Please enter a valid name using letters, spaces, hyphens, or apostrophes.";
    }
    return "";
  }

  if (fieldName === "email") {
    if (!value) return "Please enter your email address.";
    if (
      !VALIDATION_RULES.emailPattern.test(value) ||
      value.includes("..") ||
      value.startsWith(".") ||
      value.endsWith(".")
    ) {
      return "Please enter a valid email address (for example, name@example.com).";
    }
    return "";
  }

  if (fieldName === "phone") {
    if (!value) return "Please enter your 10-digit Indian mobile number.";
    if (!VALIDATION_RULES.phoneAllowedPattern.test(value)) {
      return "Phone number can only include digits, spaces, hyphens, or a leading +91.";
    }
    const digitsOnly = value.replace(/\D/g, "");
    let national = digitsOnly;
    if (value.startsWith("+")) {
      if (!digitsOnly.startsWith("91") || digitsOnly.length !== 12) {
        return "For Indian mobile numbers, use +91 followed by 10 digits.";
      }
      national = digitsOnly.slice(2);
    } else if (digitsOnly.length === 12 && digitsOnly.startsWith("91")) {
      national = digitsOnly.slice(2);
    } else if (digitsOnly.length === 11 && digitsOnly.startsWith("0")) {
      national = digitsOnly.slice(1);
    }

    if (national.length !== 10) {
      return "Please enter a complete 10-digit Indian mobile number.";
    }
    if (!VALIDATION_RULES.indianMobilePattern.test(national)) {
      return "Indian mobile numbers must start with 6, 7, 8, or 9.";
    }
    if (/^(\d)\1{9}$/.test(national)) {
      return "Please enter a valid mobile number rather than repeated digits.";
    }
    return "";
  }

  return "";
}

/**
 * Client-side signup validation with honest local-only confirmation state.
 */
function initRegistrationForm() {
  const form = document.getElementById("registration-form");
  const successPanel = document.getElementById("form-success");
  const editBtn = document.getElementById("edit-form-btn");
  const resetBtn = document.getElementById("reset-form-btn");

  if (
    !(form instanceof HTMLFormElement) ||
    !successPanel ||
    !(resetBtn instanceof HTMLButtonElement)
  ) {
    return;
  }

  let isSubmitted = false;

  const fields = [
    {
      name: "fullName",
      input: document.getElementById("full-name"),
      error: document.getElementById("full-name-error"),
    },
    {
      name: "email",
      input: document.getElementById("email"),
      error: document.getElementById("email-error"),
    },
    {
      name: "phone",
      input: document.getElementById("phone"),
      error: document.getElementById("phone-error"),
    },
  ];

  const touched = new Set();

  const applyFeedback = (field) => {
    if (!(field.input instanceof HTMLInputElement) || !field.error) return true;
    const message = validateField(field.name, field.input.value);
    const hasError = Boolean(message);
    field.input.classList.toggle("is-invalid", hasError);
    field.input.classList.toggle("is-valid", !hasError && Boolean(field.input.value.trim()));
    field.input.setAttribute("aria-invalid", String(hasError));
    field.error.textContent = message;
    field.error.hidden = !hasError;
    return !hasError;
  };

  fields.forEach((field) => {
    if (!(field.input instanceof HTMLInputElement)) return;
    field.input.addEventListener("blur", () => {
      touched.add(field.name);
      applyFeedback(field);
    });
    field.input.addEventListener("input", () => {
      if (touched.has(field.name)) applyFeedback(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (isSubmitted) return;
    let firstInvalid = null;
    let valid = true;

    fields.forEach((field) => {
      touched.add(field.name);
      if (!applyFeedback(field)) {
        valid = false;
        if (!firstInvalid && field.input instanceof HTMLInputElement) {
          firstInvalid = field.input;
        }
      }
    });

    if (!valid) {
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const nameVal = document.getElementById("full-name");
    const emailVal = document.getElementById("email");
    const phoneVal = document.getElementById("phone");
    const nameOut = document.getElementById("summary-name");
    const emailOut = document.getElementById("summary-email");
    const phoneOut = document.getElementById("summary-phone");

    if (nameOut && nameVal instanceof HTMLInputElement) {
      nameOut.textContent = nameVal.value.trim();
    }
    if (emailOut && emailVal instanceof HTMLInputElement) {
      emailOut.textContent = emailVal.value.trim();
    }
    if (phoneOut && phoneVal instanceof HTMLInputElement) {
      phoneOut.textContent = phoneVal.value.trim();
    }

    isSubmitted = true;
    form.hidden = true;
    successPanel.hidden = false;
    successPanel.focus();
  });

  if (editBtn instanceof HTMLButtonElement) {
    editBtn.addEventListener("click", () => {
      isSubmitted = false;
      successPanel.hidden = true;
      form.hidden = false;
      const first = document.getElementById("full-name");
      if (first instanceof HTMLInputElement) first.focus();
    });
  }

  resetBtn.addEventListener("click", () => {
    isSubmitted = false;
    form.reset();
    touched.clear();

    fields.forEach((field) => {
      if (field.input instanceof HTMLInputElement) {
        field.input.classList.remove("is-invalid", "is-valid");
        field.input.removeAttribute("aria-invalid");
      }
      if (field.error) {
        field.error.textContent = "";
        field.error.hidden = true;
      }
    });

    successPanel.hidden = true;
    form.hidden = false;
    const first = document.getElementById("full-name");
    if (first instanceof HTMLInputElement) first.focus();
  });
}

/**
 * Progressive scroll-reveal animations respecting prefers-reduced-motion.
 */
function initScrollReveal() {
  const nodes = Array.from(document.querySelectorAll(".reveal"));
  if (!nodes.length) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  nodes.forEach((el) => el.classList.add("reveal-ready"));

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
  );

  nodes.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Consistency.AI Assistant — Structured Knowledge Base & Intent Engine
   (Frontend-only predefined guide; not a live AI model.)
   -------------------------------------------------------------------------- */

const CHAT_COMPANY_UNAVAILABLE =
  "That information has not been provided in the current course details. Please contact the Consistency.AI course team for confirmation.";

const CHAT_WELCOME_MESSAGE = {
  heading: "Welcome to Consistency.AI Assistant",
  paragraphs: [
    "I can explain general concepts like Python, DSA, programming, aptitude, and logical reasoning—as well as confirmed details about Consistency.AI's course structure, weekly schedule, and signup form.",
  ],
  note: "Note: I use a structured local knowledge base with predefined answers, not a live AI model.",
};

/**
 * Normalizes punctuation and common spelling variations before intent matching.
 * @param {string} raw
 * @returns {string}
 */
function normalizeChatQuery(raw) {
  const replacements = [
    [/[’‘]/g, "'"],
    [/[–—]/g, "-"],
    [/\bpyhton\b|\bpyton\b|\bpithon\b/g, "python"],
    [/\balgorithums?\b|\balgoritms?\b|\balgorthims?\b/g, "algorithms"],
    [/\baptitide\b|\baptitue\b|\bapptitude\b/g, "aptitude"],
    [/\bresoning\b|\breasioning\b|\breasning\b/g, "reasoning"],
    [/\bquantative\b|\bquantitiative\b/g, "quantitative"],
    [/\bstructre\b|\bstrcture\b/g, "structure"],
    [/\bconsistancy\b|\bconsitency\b/g, "consistency"],
    [/\bintreview\b|\binterveiw\b/g, "interview"],
    [/\bskedule\b|\bshedule\b|\bscheduel\b/g, "schedule"],
    [/\bdiffrence\b|\bdiference\b/g, "difference"],
    [/\bbeginer\b|\bbeginers\b/g, "beginner"],
    [/\bprograming\b/g, "programming"],
    [/\bcurriculam\b|\bcuriculum\b/g, "curriculum"],
  ];

  let text = raw.trim().toLowerCase();
  replacements.forEach(([pattern, replacement]) => {
    text = text.replace(pattern, replacement);
  });
  return text.replace(/[^\w\s.'-]/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * Knowledge base grouped cleanly by intent key.
 * General educational explanations are clearly distinguished from confirmed
 * Consistency.AI program facts.
 */
const CHAT_KNOWLEDGE = {
  company_unavailable: {
    topic: null,
    paragraphs: [CHAT_COMPANY_UNAVAILABLE],
    followUps: ["Explain the course structure.", "What is Consistency.AI?"],
  },

  greeting: {
    topic: null,
    paragraphs: [
      "Hello! I'm happy to help you explore programming concepts or confirmed details about Consistency.AI.",
      "You can ask about Python, DSA, aptitude, logical reasoning, the weekly schedule, or how to join.",
    ],
    followUps: [
      "What is Consistency.AI?",
      "What is Python?",
      "What is DSA?",
    ],
  },

  thanks: {
    topic: null,
    paragraphs: [
      "You're welcome! Let me know if you'd like to explore another concept or any detail about the program.",
    ],
    followUps: ["Explain the course structure.", "How can I join?"],
  },

  goodbye: {
    topic: null,
    paragraphs: [
      "Glad I could help! Feel free to come back anytime while exploring Consistency.AI.",
    ],
  },

  capabilities: {
    topic: null,
    heading: "Here is what I can help with",
    bullets: [
      { label: "General concepts:", text: "Programming, coding, Python, DSA, data structures, algorithms, aptitude, logical reasoning, quantitative aptitude, verbal ability, problem-solving, and interview prep." },
      { label: "Confirmed course details:", text: "About Consistency.AI, the 12-week Python phase (Days 1–84), DSA starting Week 13, the weekly schedule, and how to find the signup form." },
    ],
    note: "I use predefined answers—for unavailable official policies like fees or certificates, I'll refer you to the course team.",
    followUps: ["What is aptitude?", "Explain the course structure."],
  },

  // --- General Education ---
  what_is_programming: {
    topic: "programming",
    heading: "What is programming?",
    paragraphs: [
      "Programming is the process of designing step-by-step instructions that tell a computer how to solve a problem or complete a task.",
      "For example, when you build a calculator or automate a report, you first break the problem into clear rules, then write those rules in a language like Python.",
    ],
    note: "General educational explanation.",
    followUps: ["What is coding?", "What is Python?", "Why is problem-solving important?"],
  },

  what_is_coding: {
    topic: "programming",
    heading: "What is coding?",
    paragraphs: [
      "Coding is translating logic and ideas into actual code using a programming language such as Python.",
      "Think of programming as planning the full recipe and logic, while coding is writing the exact instructions in syntax the computer can execute.",
    ],
    note: "General educational explanation.",
    followUps: ["What is Python?", "What is programming?"],
  },

  what_is_python: {
    topic: "python",
    heading: "What is Python?",
    paragraphs: [
      "Python is a widely used, beginner-friendly programming language known for its clean, readable syntax that reads close to plain English.",
      "Because you spend less time fighting complex syntax, it is great for learning core programming logic, automating tasks, working with data, and practising problem-solving.",
    ],
    bullets: [
      { label: "Simple example:", text: 'print("Hello, world!") displays text on screen in a single line.' },
      { label: "Practical relevance:", text: "Useful for building strong foundations before tackling Data Structures and Algorithms." },
    ],
    note: "General explanation—specific official Python lesson topics are not published here.",
    followUps: [
      "Can I learn Python as a beginner?",
      "Difference between Python and DSA",
      "How long is the Python phase?",
    ],
  },

  beginner_python: {
    topic: "python",
    heading: "Learning Python as a beginner",
    paragraphs: [
      "Yes—in general, Python is one of the most approachable first programming languages because its syntax is straightforward and easy to read.",
      "Beginners usually do best by learning steadily, typing out small examples by hand, and practising regularly instead of trying to memorize everything at once.",
    ],
    note: "General learning guidance—this does not confirm official course eligibility, prerequisites, or teaching arrangements. Please contact the course team for those details.",
    followUps: ["What is Python?", "How long is the Python phase?"],
  },

  what_is_dsa: {
    topic: "dsa",
    heading: "What is DSA (Data Structures & Algorithms)?",
    paragraphs: [
      "DSA stands for Data Structures and Algorithms—the core foundation of efficient problem-solving in computer science.",
    ],
    bullets: [
      { label: "Data structures:", text: "Ways to organize and store data so it can be accessed and updated efficiently (like a bookshelf sorted by category)." },
      { label: "Algorithms:", text: "Clear step-by-step procedures used to solve a task or process that data (like searching an alphabetical list by jumping to the middle)." },
    ],
    note: "General explanation—specific official DSA lesson topics are not listed in the current course details.",
    followUps: [
      "Why is DSA important?",
      "Difference between Python and DSA",
      "When does DSA begin?",
    ],
  },

  why_dsa_important: {
    topic: "dsa",
    heading: "Why is DSA important?",
    paragraphs: [
      "Writing code that works is only the first step. DSA helps you write solutions that stay fast and reliable even when data grows very large.",
    ],
    bullets: [
      { label: "Structured thinking:", text: "Trains you to break unfamiliar problems into smaller logical pieces." },
      { label: "Efficiency:", text: "Helps you compare solutions by how much time and memory they use." },
      { label: "Technical interviews:", text: "Many engineering interviews test how clearly you apply data structures and algorithms." },
    ],
    note: "General educational explanation.",
    followUps: ["What is DSA?", "Difference between Python and DSA", "When does DSA begin?"],
  },

  what_are_data_structures: {
    topic: "data_structures",
    heading: "What are data structures?",
    paragraphs: [
      "Data structures are organized containers for storing data in memory so a program can find, add, or modify information quickly.",
      "Everyday analogy: a queue at a ticket counter serves people first-come, first-served, while a stack of plates removes the top plate first—each structure fits a different job.",
    ],
    note: "General explanation—not an official list of course topics.",
    followUps: ["What are algorithms?", "What is DSA?"],
  },

  what_are_algorithms: {
    topic: "algorithms",
    heading: "What are algorithms?",
    paragraphs: [
      "An algorithm is a finite, ordered set of steps that turns an input into the desired output.",
      "Simple example: to find the highest score in a list, you look at the first score as your current best, then compare every remaining score and replace the best whenever you find a higher one.",
    ],
    note: "General explanation—not an official list of course topics.",
    followUps: ["What are data structures?", "Why is DSA important?"],
  },

  ds_vs_algo: {
    topic: "dsa",
    heading: "Data structures vs. algorithms",
    paragraphs: [
      "Data structures are about how data is arranged, while algorithms are the step-by-step instructions that act on that data.",
      "Together, a good data structure makes the right algorithm simpler and faster—just like an indexed dictionary lets you look up a word in seconds instead of reading every page.",
    ],
    note: "General educational explanation.",
    followUps: ["Why is DSA important?", "When does DSA begin?"],
  },

  python_vs_dsa: {
    topic: "dsa",
    heading: "Python vs. DSA — how they differ",
    paragraphs: [
      "Python is a programming language (the tool you write instructions in). DSA is a problem-solving subject about organizing data and designing efficient steps.",
    ],
    bullets: [
      { label: "Python:", text: "Teaches you how to express logic clearly in code." },
      { label: "DSA:", text: "Teaches you how to choose smart data structures and efficient solutions—which you then implement using a language like Python." },
    ],
    note: "In Consistency.AI's confirmed structure, Python runs for 12 weeks (Days 1–84) before DSA begins from Week 13.",
    followUps: ["Explain the course structure.", "Why is DSA important?"],
  },

  what_is_aptitude: {
    topic: "aptitude",
    heading: "What is aptitude?",
    paragraphs: [
      "Aptitude refers to your natural and practiced ability to reason through numerical, logical, and language-based problems under time constraints.",
    ],
    bullets: [
      { label: "Quantitative aptitude:", text: "Working with numbers, ratios, percentages, and basic math logic." },
      { label: "Logical reasoning:", text: "Spotting patterns, sequences, and valid conclusions." },
      { label: "Verbal ability:", text: "Reading comprehension, clarity, and language accuracy." },
      { label: "Quick example:", text: "Finding the next number in 2, 6, 12, 20, ? (each gap increases by 2, so the answer is 30)." },
    ],
    note: "Practising aptitude builds speed and calm decision-making for assessments and interviews. On Consistency.AI's confirmed weekly schedule, Sunday is dedicated to Aptitude.",
    followUps: [
      "What is logical reasoning?",
      "What is quantitative aptitude?",
      "What is the weekly schedule?",
    ],
  },

  what_is_logical_reasoning: {
    topic: "logical_reasoning",
    heading: "What is logical reasoning?",
    paragraphs: [
      "Logical reasoning is the ability to analyze clues, recognize patterns, and arrive at a sound conclusion without guessing.",
      "Example: if all rectangles have four right angles and a square is a rectangle, you can logically conclude every square has four right angles.",
    ],
    note: "It is commonly tested in aptitude assessments and helps sharpen structured thinking for programming.",
    followUps: ["What is aptitude?", "What is quantitative aptitude?"],
  },

  what_is_quantitative_aptitude: {
    topic: "quantitative_aptitude",
    heading: "What is quantitative aptitude?",
    paragraphs: [
      "Quantitative aptitude measures how comfortably and accurately you solve number-based problems—such as percentages, averages, ratios, and rates.",
      "Example: if a book priced at 500 gets a 20% discount, 20% of 500 is 100, so the final price is 400.",
    ],
    note: "General educational explanation.",
    followUps: ["What is aptitude?", "What is logical reasoning?"],
  },

  what_is_verbal_ability: {
    topic: "verbal_ability",
    heading: "What is verbal ability?",
    paragraphs: [
      "Verbal ability covers reading comprehension, vocabulary, grammar, and clear written or spoken communication.",
      "It matters both in screening assessments and in explaining your thought process clearly during interviews.",
    ],
    note: "General educational explanation.",
    followUps: ["What is aptitude?", "What is interview preparation?"],
  },

  why_problem_solving: {
    topic: "problem_solving",
    heading: "Why is problem-solving important?",
    paragraphs: [
      "Tools and frameworks change frequently, but the ability to break down an unclear challenge, test assumptions, and build a clear solution stays valuable everywhere.",
      "Regular coding, DSA, and aptitude practice all reinforce this same skill from different angles.",
    ],
    note: "General educational explanation.",
    followUps: ["What is DSA?", "What is interview preparation?"],
  },

  what_is_interview_prep: {
    topic: "interview_prep",
    heading: "What is interview preparation?",
    paragraphs: [
      "Interview preparation means practising how to solve problems under realistic conditions and explain your reasoning clearly out loud.",
      "It combines technical thinking, clear communication, and calm pacing—which is why regular practice makes a big difference.",
    ],
    note: "In Consistency.AI's confirmed weekly schedule, Saturday is dedicated to Interview Day.",
    followUps: ["What happens on Saturday?", "What is aptitude?"],
  },

  // --- Confirmed Consistency.AI Information ---
  consistency_about: {
    topic: "consistency",
    heading: "About Consistency.AI",
    paragraphs: [
      "Consistency.AI is an education platform built around a structured, habit-driven journey into Python and Data Structures & Algorithms.",
      "Rather than jumping around randomly, it separates foundation building (Python first) from problem-solving (DSA next) and pairs daily weekday practice with weekend interview and aptitude preparation.",
    ],
    actionLabel: "View Learning Journey",
    actionTarget: "#journey",
    followUps: [
      "Explain the course structure.",
      "What is the weekly schedule?",
      "How can I join?",
    ],
  },

  course_detail: {
    topic: "course_structure",
    heading: "Course Structure in Detail",
    bullets: [
      { label: "Stage 1 — Python Programming:", text: "Lasts 12 weeks and covers Days 1–84, focused on learning and practising Python programming foundations." },
      { label: "Stage 2 — Data Structures & Algorithms:", text: "Begins from Week 13, continuing the journey into problem-solving after the Python phase." },
      { label: "Weekly Routine:", text: "Monday–Friday are Learning and Practice, Saturday is Interview Day, and Sunday is Aptitude." },
    ],
    note: "Confirmed program details only. Fees, session timings, and specific lesson lists have not been published here.",
    actionLabel: "Explore Curriculum Roadmap",
    actionTarget: "#curriculum",
    followUps: ["How long is the Python phase?", "When does DSA begin?", "How can I join?"],
  },

  python_duration: {
    topic: "python",
    heading: "Python Phase Duration",
    paragraphs: [
      "The Python Programming phase runs for 12 weeks, spanning Days 1–84.",
      "It is the first stage of Consistency.AI before transitioning to Data Structures and Algorithms from Week 13.",
    ],
    actionLabel: "View 12-Week Timeline",
    actionTarget: "#journey",
    followUps: ["When does DSA begin?", "What is Python?"],
  },

  dsa_when: {
    topic: "dsa",
    heading: "When does DSA begin?",
    paragraphs: [
      "Data Structures and Algorithms (DSA) begins from Week 13, directly following the 12-week (Days 1–84) Python Programming phase.",
    ],
    actionLabel: "View Curriculum Roadmap",
    actionTarget: "#curriculum",
    followUps: ["What is DSA?", "Explain the course structure."],
  },

  saturday_schedule: {
    topic: "interview_prep",
    heading: "Saturday Schedule",
    paragraphs: [
      "Saturday is dedicated to Interview Day, giving learners a weekly focus on interview preparation.",
    ],
    actionLabel: "Open Weekly Planner",
    actionTarget: "#schedule",
    followUps: ["What happens on Sunday?", "What is interview preparation?"],
  },

  sunday_schedule: {
    topic: "aptitude",
    heading: "Sunday Schedule",
    paragraphs: [
      "Sunday is dedicated to Aptitude practice.",
    ],
    actionLabel: "Open Weekly Planner",
    actionTarget: "#schedule",
    followUps: ["What is aptitude?", "What happens on Saturday?"],
  },

  weekday_schedule: {
    topic: "weekly_schedule",
    heading: "Monday–Friday Schedule",
    paragraphs: [
      "Monday through Friday are focused on Learning and Practice—five consistent days each week to build foundations steadily.",
    ],
    actionLabel: "Open Weekly Planner",
    actionTarget: "#schedule",
    followUps: ["What happens on Saturday?", "What happens on Sunday?"],
  },

  weekly_schedule: {
    topic: "weekly_schedule",
    heading: "Weekly Schedule",
    bullets: [
      { label: "Monday–Friday:", text: "Learning and Practice." },
      { label: "Saturday:", text: "Interview Day." },
      { label: "Sunday:", text: "Aptitude." },
    ],
    actionLabel: "Open Weekly Planner",
    actionTarget: "#schedule",
    followUps: ["What is aptitude?", "Explain the course structure."],
  },

  join_course: {
    topic: "join",
    heading: "How to join the course",
    paragraphs: [
      "Scroll down to the Start Your Learning Journey section on this page and enter your Full Name, Email Address, and Phone Number in the signup form.",
      "Please note that the form currently validates your entries locally in your browser for demonstration—official enrollment details are shared by the Consistency.AI course team.",
    ],
    actionLabel: "Go to Signup Form",
    actionTarget: "#register",
    followUps: ["Explain the course structure.", "What is Consistency.AI?"],
  },
};

/**
 * Context-aware follow-up replies resolving pronouns like "it" or "this".
 */
const FOLLOWUP_IMPORTANCE = {
  dsa: CHAT_KNOWLEDGE.why_dsa_important,
  python: {
    topic: "python",
    heading: "Why Python is useful",
    paragraphs: [
      "Python's readable syntax helps you focus on logic instead of punctuation, making it easier to pick up fundamentals, write clear code quickly, and move confidently into problem-solving and DSA.",
    ],
    note: "General educational explanation.",
    followUps: ["Difference between Python and DSA", "How long is the Python phase?"],
  },
  aptitude: {
    topic: "aptitude",
    heading: "Why aptitude matters",
    paragraphs: [
      "Aptitude practice improves numerical fluency, logical sharpness, and speed—skills frequently tested in campus drives, screening assessments, and technical interviews.",
    ],
    note: "General educational explanation.",
    followUps: ["What is logical reasoning?", "What happens on Sunday?"],
  },
  logical_reasoning: {
    topic: "logical_reasoning",
    heading: "Why logical reasoning matters",
    paragraphs: [
      "It teaches you to spot hidden patterns and evaluate evidence systematically—directly helping with aptitude tests, debugging code, and solving unfamiliar algorithmic problems.",
    ],
    note: "General educational explanation.",
    followUps: ["What is quantitative aptitude?", "What is aptitude?"],
  },
  quantitative_aptitude: {
    topic: "quantitative_aptitude",
    heading: "Why quantitative aptitude matters",
    paragraphs: [
      "Strong numerical comfort helps you estimate quickly, verify calculations under time pressure, and handle data-heavy assessment questions with confidence.",
    ],
    note: "General educational explanation.",
    followUps: ["What is logical reasoning?", "What is aptitude?"],
  },
  data_structures: CHAT_KNOWLEDGE.why_dsa_important,
  algorithms: CHAT_KNOWLEDGE.why_dsa_important,
  programming: CHAT_KNOWLEDGE.why_problem_solving,
  interview_prep: CHAT_KNOWLEDGE.what_is_interview_prep,
  consistency: CHAT_KNOWLEDGE.course_detail,
};

const FOLLOWUP_EXAMPLES = {
  dsa: {
    topic: "dsa",
    heading: "Simple DSA example",
    paragraphs: [
      "Finding a contact in a phone book: if names are unsorted (poor organization), you check entries one by one. Because they are sorted alphabetically (good data structure), binary search lets you jump to the middle and cut the remaining pages in half each step (efficient algorithm).",
    ],
    note: "General real-world example.",
    followUps: ["Why is DSA important?", "Difference between Python and DSA"],
  },
  python: {
    topic: "python",
    heading: "Simple Python example",
    paragraphs: [
      'A tiny Python check looks almost like English: if score >= 50: print("Pass") else: print("Keep practising").',
    ],
    note: "General illustrative example—not an official lesson topic.",
    followUps: ["Can I learn Python as a beginner?", "What is DSA?"],
  },
  aptitude: {
    topic: "aptitude",
    heading: "Simple aptitude example",
    paragraphs: [
      "Pattern sequence: 3, 6, 12, 24, ? — each term doubles, so the next number is 48.",
    ],
    note: "General illustrative example.",
    followUps: ["What is quantitative aptitude?", "What happens on Sunday?"],
  },
  logical_reasoning: {
    topic: "logical_reasoning",
    heading: "Logical reasoning example",
    paragraphs: [
      "All apples in the basket are red. This fruit came from the basket. Therefore, this fruit is red.",
    ],
    note: "General illustrative example.",
    followUps: ["What is aptitude?", "What is quantitative aptitude?"],
  },
  quantitative_aptitude: {
    topic: "quantitative_aptitude",
    heading: "Quantitative aptitude example",
    paragraphs: [
      "If you travel 120 km in 3 hours, your average speed is 120 ÷ 3 = 40 km/h.",
    ],
    note: "General illustrative example.",
    followUps: ["What is logical reasoning?", "What is aptitude?"],
  },
  algorithms: CHAT_KNOWLEDGE.what_are_algorithms,
  data_structures: CHAT_KNOWLEDGE.what_are_data_structures,
};

/**
 * Classifies a normalized user query into a specific intent key and returns
 * its tailored response object using conversation context for follow-ups.
 * @param {string} rawQuery
 * @param {{ lastTopic: string | null }} state
 */
function resolveChatbotResponse(rawQuery, state) {
  const q = normalizeChatQuery(rawQuery);
  if (!q) {
    return CHAT_KNOWLEDGE.capabilities;
  }

  // 1. Unavailable company-specific facts (never invent policies!)
  const companyUnavailableRegex =
    /\b(fee|fees|price|pricing|cost|tuition|pay|payment|refund|discount|scholarship|certificates?|certifications?|placement|placements|job guarantee|guaranteed job|salary|salaries|package|lpa|trainer|trainers|mentor|mentors|instructor|instructors|teacher|teachers|faculty|batch time|class time|timing|timings|start time|how many hours|session time|live class|recorded|student count|how many students|reviews|testimonials|admission|admissions|admission conditions?|eligibility|eligible|who can join|prerequisite|prerequisites|prior experience|need experience|require experience|experience required|experience needed|qualifications?|requirements? to join|official syllabus|lesson list|topics list|contact details|company email|company phone|office address|social media|whatsapp|instagram|linkedin|twitter|discord)\b/;
  if (companyUnavailableRegex.test(q)) {
    return CHAT_KNOWLEDGE.company_unavailable;
  }

  // 2. Conversational intents (short / exact social cues)
  if (/^(hi|hello|hey|good morning|good afternoon|good evening|hii|helo)\b/.test(q) && q.split(" ").length <= 4) {
    return CHAT_KNOWLEDGE.greeting;
  }
  if (/\b(thank you|thanks|thank u|thx|appreciate it)\b/.test(q)) {
    return CHAT_KNOWLEDGE.thanks;
  }
  if (/^(bye|goodbye|see you|exit|quit)\b/.test(q)) {
    return CHAT_KNOWLEDGE.goodbye;
  }
  if (/\b(what can you do|what can i ask|help me|how do you work)\b/.test(q)) {
    return CHAT_KNOWLEDGE.capabilities;
  }

  // 3. Explicit comparisons (before single-keyword checks)
  if (
    (/\bpython\b/.test(q) && /\b(dsa|data structures?|algorithms?)\b/.test(q)) &&
    /\b(difference|diff|compare|vs|versus|between|relate|relation|connection|before|after)\b/.test(q)
  ) {
    return CHAT_KNOWLEDGE.python_vs_dsa;
  }
  if (
    /\bdata structures?\b/.test(q) &&
    /\balgorithms?\b/.test(q) &&
    /\b(difference|diff|compare|vs|versus|between)\b/.test(q)
  ) {
    return CHAT_KNOWLEDGE.ds_vs_algo;
  }

  // 4. Context-aware follow-up questions
  if (
    /\b(why is it|why does it|why learn it|why is this|why does this|why matter|why important)\b/.test(q) &&
    !/\b(dsa|python|aptitude|problem solving|logical|quantitative)\b/.test(q) &&
    state.lastTopic &&
    FOLLOWUP_IMPORTANCE[state.lastTopic]
  ) {
    return FOLLOWUP_IMPORTANCE[state.lastTopic];
  }
  if (
    /\b(give (me )?an? example|show (me )?an? example|example please|like what|^example$)\b/.test(q) &&
    state.lastTopic &&
    FOLLOWUP_EXAMPLES[state.lastTopic]
  ) {
    return FOLLOWUP_EXAMPLES[state.lastTopic];
  }
  if (
    /^(tell me more|more details?|explain more|elaborate|go deeper|can you elaborate)\b/.test(q)
  ) {
    if (state.lastTopic === "dsa") return CHAT_KNOWLEDGE.why_dsa_important;
    if (state.lastTopic === "aptitude") return CHAT_KNOWLEDGE.what_is_aptitude;
    if (state.lastTopic === "python") return CHAT_KNOWLEDGE.python_duration;
    return CHAT_KNOWLEDGE.course_detail;
  }

  // 5. Course detail / structure requests
  if (
    /\b(explain the course|course in detail|course in more detail|more detail|course structure|curriculum structure|full structure|program structure|outline of the course|course details|about the curriculum|learning path|learning journey)\b/.test(q)
  ) {
    return CHAT_KNOWLEDGE.course_detail;
  }

  // 6. Specific weekday / weekend queries (never dump the whole course)
  if (/\b(saturday|sat)\b/.test(q) && !/\bsunday\b/.test(q)) {
    return CHAT_KNOWLEDGE.saturday_schedule;
  }
  if (/\b(sunday|sun)\b/.test(q) && !/\bsaturday\b/.test(q)) {
    return CHAT_KNOWLEDGE.sunday_schedule;
  }
  if (
    /\b(monday|tuesday|wednesday|thursday|friday|weekdays?|mon\s*(?:-|to)\s*fri)\b/.test(q)
  ) {
    return CHAT_KNOWLEDGE.weekday_schedule;
  }
  if (/\b(weekly schedule|weekly routine|week schedule|weekly rhythm|schedule|timetable|routine)\b/.test(q)) {
    return CHAT_KNOWLEDGE.weekly_schedule;
  }

  // 7. Specific registration / join intent
  if (/\b(how (can|do) i join|join( the course)?|sign ?up|register|registration|enroll|enrollment|signup form|apply)\b/.test(q)) {
    return CHAT_KNOWLEDGE.join_course;
  }

  // 8. Transition after 12 weeks / Python phase (answer clearly with DSA Week 13)
  if (
    /\b(after (12|twelve) weeks?|after python|next after python|what happens next|after (day )?84|after 84 days?)\b/.test(q)
  ) {
    return CHAT_KNOWLEDGE.dsa_when;
  }

  // 9. Beginner Python / Python course duration / Python concept
  if (
    /\bpython\b/.test(q) &&
    /\b(beginner|beginners|suitable|good for|right for|okay for|ok for|no experience|zero experience|first language|never coded|fresh|new to coding|start learning|can i learn)\b/.test(q)
  ) {
    return CHAT_KNOWLEDGE.beginner_python;
  }
  if (
    (/\bpython\b/.test(q) && /\b(how long|duration|weeks?|12|days?|84|1-84|long is|phase|stage)\b/.test(q)) ||
    /(days?\s*1\s*(?:-|to)\s*84|\b12 weeks?\b|\b84 days?\b)/.test(q)
  ) {
    return CHAT_KNOWLEDGE.python_duration;
  }
  if (/\bpython\b/.test(q)) {
    return CHAT_KNOWLEDGE.what_is_python;
  }

  // 10. DSA timing / importance / definition / sub-concepts
  if (/\b(dsa|data structures?|algorithms?|week ?13)\b/.test(q) && /\b(when|begin|begins|start|starts|which week|week ?13)\b/.test(q)) {
    return CHAT_KNOWLEDGE.dsa_when;
  }
  if (/\bdsa\b/.test(q) && /\b(why|important|matter|benefit|useful|need)\b/.test(q)) {
    return CHAT_KNOWLEDGE.why_dsa_important;
  }
  if (/\bwhat (are|is) (a )?data structures?\b/.test(q) || /^data structures?$/.test(q)) {
    return CHAT_KNOWLEDGE.what_are_data_structures;
  }
  if (/\bwhat (are|is) (an? )?algorithms?\b/.test(q) || /^algorithms?$/.test(q)) {
    return CHAT_KNOWLEDGE.what_are_algorithms;
  }
  if (/\b(dsa|data structures?|algorithms?)\b/.test(q)) {
    return CHAT_KNOWLEDGE.what_is_dsa;
  }

  // 10. Aptitude & reasoning categories
  if (/\blogical reasoning\b/.test(q) || /\blogical\b/.test(q) || /\breasoning\b/.test(q)) {
    return CHAT_KNOWLEDGE.what_is_logical_reasoning;
  }
  if (/\bquantitative\b|\bquant\b/.test(q)) {
    return CHAT_KNOWLEDGE.what_is_quantitative_aptitude;
  }
  if (/\bverbal\b/.test(q)) {
    return CHAT_KNOWLEDGE.what_is_verbal_ability;
  }
  if (/\baptitude\b/.test(q)) {
    return CHAT_KNOWLEDGE.what_is_aptitude;
  }

  // 11. Other general educational topics
  if (/\bproblem[- ]solving\b/.test(q)) {
    return CHAT_KNOWLEDGE.why_problem_solving;
  }
  if (/\binterview(s| prep| preparation| day)?\b/.test(q)) {
    return CHAT_KNOWLEDGE.what_is_interview_prep;
  }
  if (/\bcoding\b/.test(q)) {
    return CHAT_KNOWLEDGE.what_is_coding;
  }
  if (/\bprogramming\b/.test(q)) {
    return CHAT_KNOWLEDGE.what_is_programming;
  }

  // 12. Consistency.AI platform overview
  if (/\b(consistency\.ai|consistency|about this (site|platform|course)|what is this)\b/.test(q)) {
    return CHAT_KNOWLEDGE.consistency_about;
  }

  // 13. Honest out-of-scope fallback
  return {
    topic: state.lastTopic,
    heading: "I don't have a specific answer for that yet",
    paragraphs: [
      "I'm a predefined course assistant, so I work best with questions about Consistency.AI's structure, weekly schedule, signup form, or general concepts like Python, DSA, programming, aptitude, and logical reasoning.",
      "For additional course-specific details, please contact the Consistency.AI course team.",
    ],
    followUps: [
      "What is Consistency.AI?",
      "Explain the course structure.",
      "What is aptitude?",
    ],
  };
}

/**
 * Safely renders a structured message bubble using DOM nodes (no innerHTML).
 * @param {"user" | "bot"} sender
 * @param {object | string} content
 * @param {(target: string) => void} onAction
 * @returns {HTMLElement}
 */
function buildChatBubble(sender, content, onAction) {
  const bubble = document.createElement("div");
  bubble.className = `chat-msg ${
    sender === "user" ? "chat-msg-user" : "chat-msg-bot"
  }`;

  if (typeof content === "string") {
    const p = document.createElement("p");
    p.textContent = content;
    bubble.appendChild(p);
    return bubble;
  }

  if (content.heading) {
    const h = document.createElement("strong");
    h.className = "chat-msg-heading";
    h.textContent = content.heading;
    bubble.appendChild(h);
  }

  if (Array.isArray(content.paragraphs)) {
    content.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      bubble.appendChild(p);
    });
  }

  if (Array.isArray(content.bullets) && content.bullets.length > 0) {
    const list = document.createElement("ul");
    list.className = "chat-msg-list";
    content.bullets.forEach((item) => {
      const li = document.createElement("li");
      const label = document.createElement("strong");
      label.textContent = `${item.label} `;
      li.appendChild(label);
      li.appendChild(document.createTextNode(item.text));
      list.appendChild(li);
    });
    bubble.appendChild(list);
  }

  if (content.note) {
    const note = document.createElement("p");
    note.className = "chat-msg-note";
    note.textContent = content.note;
    bubble.appendChild(note);
  }

  if (content.actionLabel && content.actionTarget) {
    const actionBtn = document.createElement("button");
    actionBtn.type = "button";
    actionBtn.className = "chat-msg-action";
    actionBtn.textContent = `${content.actionLabel} →`;
    actionBtn.addEventListener("click", () => onAction(content.actionTarget));
    bubble.appendChild(actionBtn);
  }

  return bubble;
}

/**
 * Wires the floating Consistency.AI Assistant chatbot widget.
 */
function initChatbot() {
  const toggleBtn = document.getElementById("chat-toggle");
  const closeBtn = document.getElementById("chat-close");
  const clearBtn = document.getElementById("chat-clear");
  const chatWindow = document.getElementById("chat-window");
  const messagesEl = document.getElementById("chat-messages");
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const quickReplies = document.getElementById("chat-quick-replies");

  if (
    !toggleBtn ||
    !closeBtn ||
    !chatWindow ||
    !messagesEl ||
    !(form instanceof HTMLFormElement) ||
    !(input instanceof HTMLInputElement)
  ) {
    return;
  }

  const state = { lastTopic: null };
  let activeTypingTimer = null;

  const prefersReduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollToBottom = () => {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const setOpen = (isOpen, moveFocus = true) => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close Consistency.AI Assistant" : "Open Consistency.AI Assistant"
    );
    chatWindow.classList.toggle("is-open", isOpen);
    chatWindow.setAttribute("aria-hidden", String(!isOpen));

    if (moveFocus) {
      if (isOpen) {
        input.focus();
      } else {
        toggleBtn.focus();
      }
    }
  };

  const navigateToSection = (selector) => {
    const target = document.querySelector(selector);
    if (window.innerWidth <= 520) {
      setOpen(false, false);
    }
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const removeOldFollowUps = () => {
    messagesEl.querySelectorAll(".chat-followups").forEach((el) => el.remove());
  };

  const appendFollowUps = (items) => {
    if (!Array.isArray(items) || items.length === 0) return;
    const row = document.createElement("div");
    row.className = "chat-followups";
    row.setAttribute("aria-label", "Follow-up suggestions");

    items.forEach((question) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "followup-chip";
      chip.textContent = question;
      chip.addEventListener("click", () => {
        sendMessage(question);
        input.focus();
      });
      row.appendChild(chip);
    });

    messagesEl.appendChild(row);
    scrollToBottom();
  };

  const renderWelcome = () => {
    messagesEl.innerHTML = "";
    state.lastTopic = null;
    if (activeTypingTimer) {
      window.clearTimeout(activeTypingTimer);
      activeTypingTimer = null;
    }
    const welcome = buildChatBubble("bot", CHAT_WELCOME_MESSAGE, navigateToSection);
    messagesEl.appendChild(welcome);
    scrollToBottom();
  };

  const sendMessage = (rawText) => {
    const cleaned = rawText.trim();
    if (!cleaned) return;

    removeOldFollowUps();
    if (activeTypingTimer) {
      window.clearTimeout(activeTypingTimer);
      messagesEl.querySelectorAll(".chat-typing").forEach((el) => el.remove());
      activeTypingTimer = null;
    }

    messagesEl.appendChild(buildChatBubble("user", cleaned, navigateToSection));
    scrollToBottom();

    const reply = resolveChatbotResponse(cleaned, state);
    if (reply.topic !== undefined && reply.topic !== null) {
      state.lastTopic = reply.topic;
    }

    const deliverReply = () => {
      messagesEl.querySelectorAll(".chat-typing").forEach((el) => el.remove());
      messagesEl.appendChild(buildChatBubble("bot", reply, navigateToSection));
      appendFollowUps(reply.followUps);
      scrollToBottom();
    };

    if (prefersReduced()) {
      deliverReply();
      return;
    }

    const typing = document.createElement("div");
    typing.className = "chat-typing";
    typing.setAttribute("aria-label", "Preparing response");
    for (let i = 0; i < 3; i += 1) {
      const dot = document.createElement("span");
      dot.className = "typing-dot";
      typing.appendChild(dot);
    }
    messagesEl.appendChild(typing);
    scrollToBottom();

    activeTypingTimer = window.setTimeout(() => {
      activeTypingTimer = null;
      deliverReply();
    }, 320);
  };

  renderWelcome();

  toggleBtn.addEventListener("click", () => {
    const open = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!open, true);
  });

  closeBtn.addEventListener("click", () => setOpen(false, true));

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      renderWelcome();
      input.focus();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && chatWindow.classList.contains("is-open")) {
      setOpen(false, true);
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = input.value;
    input.value = "";
    sendMessage(message);
    input.focus();
  });

  if (quickReplies) {
    quickReplies.querySelectorAll("[data-quick-reply]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prompt = btn.getAttribute("data-quick-reply");
        if (prompt) {
          sendMessage(prompt);
          input.focus();
        }
      });
    });
  }
}

initNavigation();
initActiveNavTracking();
initHeroVisual();
initLearningDashboard();
initWeeklyPlanner();
initCurriculumRoadmap();
initFaqAccordion();
initRegistrationForm();
initScrollReveal();
initChatbot();
