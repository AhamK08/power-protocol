/* ==========================================================================
   POWER PROTOCOL — script.js  (vanilla JavaScript, no libraries)

   What this file does
   1. Data            arrays of objects for programs and athletes
   2. Programs        renders cards from the data and filters them by category
   3. Athletes        renders photo cards, then testimonial cards for athletes and clients
   4. Mobile menu     hamburger open / close
   5. Navigation      header state on scroll, current-section highlight
   6. FAQ             accessible accordion
   7. Lightbox        accessible photo viewer for the gallery and athlete photos
   8. Footer year
   ========================================================================== */

"use strict";

/* ---------- 1. DATA ---------- */

// The one verified contact destination. Every enquiry link uses this constant.
const INSTAGRAM_URL = "https://www.instagram.com/power_protocol/";

// Labels shown for each filter category.
const CATEGORY_LABELS = {
  all: "All",
  strength: "Strength",
  physique: "Physique",
  return: "Return to training"
};

// Each program is an object. `categories` is an array because one program
// (Powerbuilding) belongs to two filters. `image` is optional: when it is
// null the card draws weight-plate rings instead of a photo.
const programs = [
  {
    id: "powerlifting",
    number: "01",
    title: "Powerlifting",
    categories: ["strength"],
    accent: "gold",
    description:
      "Coaching built around the three competition lifts. The focus is strength development in the squat, bench press and deadlift.",
    focus: [
      "Squat, bench press and deadlift",
      "Structured strength progression",
      "Technique on the main lifts"
    ],
    suitedTo: [
      "Lifters who want to get measurably stronger",
      "Athletes training towards powerlifting competition"
    ],
    note: "",
    image: {
      src: "assets/images/coach-sagnik-squat.jpg",
      alt: "Sagnik Das at the bottom of a heavily loaded barbell squat.",
      width: 864,
      height: 1006,
      position: "50% 38%"
    }
  },
  {
    id: "powerbuilding",
    number: "02",
    title: "Powerbuilding",
    categories: ["strength", "physique"],
    accent: "flame",
    description:
      "Strength-oriented programming combined with hypertrophy training, so the main lifts move up while you build muscle.",
    focus: [
      "Heavy compound lifts as the base",
      "Hypertrophy work alongside them",
      "Strength and size in one plan"
    ],
    suitedTo: [
      "Gym-goers pursuing both strength and muscle",
      "Lifters who do not want to choose between the two"
    ],
    note: "",
    image: {
      src: "assets/images/training-barbell.jpg",
      alt: "A lifter in an orange sleeveless shirt holding a barbell loaded with green 10 kilogram plates.",
      width: 1140,
      height: 1394,
      position: "50% 80%"
    }
  },
  {
    id: "bodybuilding",
    number: "03",
    title: "Bodybuilding",
    categories: ["physique"],
    accent: "rose",
    description:
      "Organized resistance training aimed at muscular development and physique goals.",
    focus: [
      "Muscular development",
      "Organized resistance-training programs",
      "Purposeful exercise selection"
    ],
    suitedTo: [
      "Trainees with physique goals",
      "Gym-goers who want a plan in place of guesswork"
    ],
    note: "",
    image: {
      src: "assets/images/physique-stage.jpg",
      alt: "A physique competitor in glasses, wearing competitor number 47, posing on stage with other competitors behind him.",
      width: 1194,
      height: 1500,
      position: "50% 14%"
    }
  },
  {
    id: "return-to-training",
    number: "04",
    title: "Return to Training",
    categories: ["return"],
    accent: "serpent",
    description:
      "Injury-aware coaching for people coming back to the gym, with adapted exercise selection and gradual, progressive training.",
    focus: [
      "Exercise selection adapted to you",
      "Gradual, progressive training",
      "Rebuilding consistency"
    ],
    suitedTo: [
      "People returning to training after time away",
      "Trainees cleared to exercise by a qualified healthcare professional"
    ],
    note:
      "This is coaching, not medical care. Power Protocol does not diagnose or treat injuries and does not provide physiotherapy or medical rehabilitation.",
    image: null
  }
];

// Two athletes share the first name Ayushman. Their `id` and image file names
// (ayushman-01, ayushman-02) keep each name tied to the correct photograph.
// The same object also holds that athlete's thumbnail and approved statement,
// so a testimonial can never be attached to the wrong person.
// Captions are neutral descriptions and state no competition results.
const athletes = [
  {
    id: "ayushman-01",
    name: "Ayushman",
    image: "assets/images/athlete-ayushman-01.jpg",
    width: 1068,
    height: 1440,
    position: "50% 20%",
    alt: "Ayushman biting his medal and making peace signs with both hands, beside coach Sagnik Das, who holds up a certificate.",
    caption: "With coach Sagnik Das on competition day.",
    thumb: "assets/images/athlete-ayushman-01-thumb.jpg",
    accent: "gold",
    testimonial:
      "Training under Sagnik has completely changed the way I approach powerlifting. Every session has a purpose, every lift has a reason, and progress is never left to guesswork. What makes Power Protocol different is the attention to technique, programming, and preparation. Sagnik knows how to push you while keeping the bigger picture in mind. The confidence you take onto the competition platform starts with the work you put in during training."
  },
  {
    id: "sresth",
    name: "Sresth",
    image: "assets/images/athlete-sresth.jpg",
    width: 984,
    height: 1424,
    position: "50% 15%",
    alt: "Sresth, in a white T-shirt, smiling and pointing at the medal and certificate held by coach Sagnik Das as they sit together in the stands.",
    caption: "With coach Sagnik Das on competition day.",
    thumb: "assets/images/athlete-sresth-thumb.jpg",
    accent: "flame",
    testimonial:
      "What I value most about Sagnik's coaching is how personal the entire process feels. He doesn't believe in giving everyone the same routine and expecting the same results. The focus is on understanding your strengths, identifying what needs improvement, and building steadily from there. Power Protocol has taught me that getting stronger isn't just about lifting more weight — it's about training smarter and staying consistent."
  },
  {
    id: "indra",
    name: "Indra",
    image: "assets/images/athlete-indra.jpg",
    width: 1046,
    height: 1430,
    position: "50% 22%",
    alt: "Indra biting his medal and holding a certificate together with coach Sagnik Das.",
    caption: "With coach Sagnik Das on competition day.",
    thumb: "assets/images/athlete-indra-thumb.jpg",
    accent: "rose",
    testimonial:
      "Competition day is only the final chapter of all the work that happens beforehand. Sagnik's approach puts real emphasis on preparation, discipline, and trusting the process even when progress feels slow. Having a coach who cares about the details of your training makes a huge difference. Power Protocol represents the kind of commitment and structure that serious strength training demands."
  },
  {
    id: "ayushman-02",
    name: "Ayushman",
    image: "assets/images/athlete-ayushman-02.jpg",
    width: 988,
    height: 1420,
    position: "50% 22%",
    alt: "Ayushman holding up his medal, standing with coach Sagnik Das, who holds a certificate.",
    caption: "With coach Sagnik Das on competition day.",
    thumb: "assets/images/athlete-ayushman-02-thumb.jpg",
    accent: "serpent",
    testimonial:
      "The biggest thing Power Protocol emphasizes is consistency. There are no promises of overnight results or shortcuts to becoming stronger. Sagnik's approach is about understanding the fundamentals, following a structured plan, and improving one session at a time. Being part of that training environment has shown me how important patience, discipline, and proper guidance are to long-term progress."
  }
];

// Clients who have shared their progress. They appear as testimonial cards
// (same design as the athlete cards) but not in the competition photo grid.
// `detail` is an optional second line under the role.
const clients = [
  {
    id: "aham-kundu",
    name: "Aham Kundu",
    role: "Client progress",
    detail: "8-month transformation",
    thumb: "assets/images/client-aham-kundu-thumb.jpg",
    accent: "gold",
    testimonial:
      "Over 8 months, I was able to reduce body fat, build muscle, gain strength, and become more disciplined under Sagnik's guidance. The process was structured, sustainable, and focused on long-term progress rather than shortcuts."
  }
];

/* ---------- Small helpers ---------- */

// Creates an element, optionally with a class name and text content.
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

// Builds a <ul> from an array of strings.
function createList(items) {
  const list = document.createElement("ul");
  for (const item of items) {
    list.appendChild(createElement("li", "", item));
  }
  return list;
}

/* ---------- 2. PROGRAMS: render and filter ---------- */

const programGrid = document.getElementById("program-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const filterStatus = document.getElementById("filter-status");

// Builds one program card as DOM nodes and returns the <li>.
function createProgramCard(program) {
  const card = createElement("li", "program-card");
  card.dataset.accent = program.accent;
  card.dataset.categories = program.categories.join(" ");

  // Media area: a photo if the program has one, plate rings if not.
  const media = createElement("div", "program-media");
  if (program.image) {
    const img = document.createElement("img");
    img.src = program.image.src;
    img.alt = program.image.alt;
    img.width = program.image.width;
    img.height = program.image.height;
    img.loading = "lazy";
    img.style.objectPosition = program.image.position;
    media.appendChild(img);
  } else {
    media.classList.add("is-plate");
  }
  const number = createElement("span", "program-num", program.number);
  number.setAttribute("aria-hidden", "true");
  media.appendChild(number);

  // Text area
  const body = createElement("div", "program-body");

  const tags = createElement("p", "program-tags");
  for (const category of program.categories) {
    tags.appendChild(createElement("span", "program-tag", CATEGORY_LABELS[category]));
  }

  const title = createElement("h3", "program-title", program.title);
  const description = createElement("p", "program-desc", program.description);

  const lists = createElement("div", "program-lists");
  const focusColumn = document.createElement("div");
  focusColumn.appendChild(createElement("h4", "", "Focus areas"));
  focusColumn.appendChild(createList(program.focus));
  const suitedColumn = document.createElement("div");
  suitedColumn.appendChild(createElement("h4", "", "Suited to"));
  suitedColumn.appendChild(createList(program.suitedTo));
  lists.appendChild(focusColumn);
  lists.appendChild(suitedColumn);

  body.appendChild(tags);
  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(lists);

  if (program.note) {
    body.appendChild(createElement("p", "program-note", program.note));
  }

  // Call to action: opens the verified Instagram profile.
  const ctaWrap = createElement("p", "program-cta-wrap");
  const cta = createElement("a", "btn btn-ghost", "Enquire about " + program.title);
  cta.href = INSTAGRAM_URL;
  cta.target = "_blank";
  cta.rel = "noopener";
  cta.appendChild(createElement("span", "sr-only", " on Instagram (opens in a new tab)"));
  ctaWrap.appendChild(cta);
  body.appendChild(ctaWrap);

  card.appendChild(media);
  card.appendChild(body);
  return card;
}

// Clears the grid and renders only the programs that match the filter.
function renderPrograms(filter) {
  if (!programGrid) {
    return;
  }

  programGrid.innerHTML = "";
  let shown = 0;

  for (const program of programs) {
    const matches = filter === "all" || program.categories.includes(filter);
    if (matches) {
      programGrid.appendChild(createProgramCard(program));
      shown += 1;
    }
  }

  if (shown === 0) {
    programGrid.appendChild(
      createElement("li", "program-empty", "No programs in this category yet. Choose All to see every program.")
    );
  }

  // Tell screen-reader users (and everyone else) what the filter did.
  if (filterStatus) {
    const noun = shown === 1 ? "program" : "programs";
    filterStatus.textContent =
      filter === "all"
        ? "Showing all " + programs.length + " programs."
        : "Showing " + shown + " " + noun + " for " + CATEGORY_LABELS[filter] + ".";
  }
}

// Marks one filter button as active and re-renders the grid.
function setFilter(filter) {
  filterButtons.forEach(function (button) {
    const isActive = button.dataset.filter === filter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  renderPrograms(filter);
}

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    setFilter(button.dataset.filter);
  });
});

renderPrograms("all");

/* ---------- 3. ATHLETES: render ---------- */

const athleteGrid = document.getElementById("athlete-grid");

function renderAthletes() {
  if (!athleteGrid) {
    return;
  }

  for (const athlete of athletes) {
    const item = document.createElement("li");

    // Each card is a real <button>, so it works with keyboard and touch.
    const card = createElement("button", "athlete-card");
    card.type = "button";
    card.dataset.lightbox = "";
    card.dataset.full = athlete.image;
    card.dataset.caption = athlete.name + ". " + athlete.caption;
    card.dataset.athleteId = athlete.id;

    const img = document.createElement("img");
    img.src = athlete.image;
    img.alt = athlete.alt;
    img.width = athlete.width;
    img.height = athlete.height;
    img.loading = "lazy";
    img.style.objectPosition = athlete.position;

    const info = createElement("span", "athlete-info");
    info.appendChild(createElement("span", "athlete-name", athlete.name));
    info.appendChild(createElement("span", "athlete-caption", athlete.caption));

    card.appendChild(img);
    card.appendChild(info);
    item.appendChild(card);
    athleteGrid.appendChild(item);
  }
}

renderAthletes();

// Builds one testimonial card per athlete or client who has an approved statement.
const athleteWords = document.getElementById("athlete-words");
const testimonialGrid = document.getElementById("testimonial-grid");

function renderTestimonials() {
  if (!athleteWords || !testimonialGrid) {
    return;
  }

  let count = 0;

  // Athletes first, then clients, in one list.
  const people = athletes.concat(clients);

  for (const person of people) {
    // Skip anyone without a statement, so nothing is ever shown that was not supplied.
    if (!person.testimonial) {
      continue;
    }

    const item = createElement("li", "quote-card");
    item.dataset.accent = person.accent;
    item.dataset.personId = person.id;

    const figure = document.createElement("figure");

    const quote = createElement("blockquote", "quote-text");
    quote.appendChild(createElement("p", "", person.testimonial));

    const author = createElement("figcaption", "quote-author");

    // Decorative thumbnail: the name is written next to it, so the alt text is empty.
    const thumb = document.createElement("img");
    thumb.src = person.thumb;
    thumb.alt = "";
    thumb.width = 240;
    thumb.height = 240;
    thumb.loading = "lazy";

    // Athletes have no `role` of their own, so they get the default label.
    const who = createElement("span", "quote-who");
    who.appendChild(createElement("span", "quote-name", person.name));
    who.appendChild(createElement("span", "quote-role", person.role || "Power Protocol athlete"));
    if (person.detail) {
      who.appendChild(createElement("span", "quote-detail", person.detail));
    }

    author.appendChild(thumb);
    author.appendChild(who);
    figure.appendChild(quote);
    figure.appendChild(author);
    item.appendChild(figure);
    testimonialGrid.appendChild(item);
    count += 1;
  }

  // The whole block stays hidden unless at least one statement exists.
  athleteWords.hidden = count === 0;
}

renderTestimonials();

/* ---------- 4. MOBILE MENU ---------- */

const header = document.getElementById("site-header");
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");
const navLinks = document.querySelectorAll(".nav-link");
const desktopQuery = window.matchMedia("(min-width: 1281px)");

function setMenu(open) {
  if (!navToggle || !siteNav) {
    return;
  }
  siteNav.classList.toggle("is-open", open);
  header.classList.toggle("is-menu-open", open);
  document.body.classList.toggle("is-locked", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.querySelector(".nav-toggle-label").textContent = open ? "Close" : "Menu";
}

function isMenuOpen() {
  return siteNav.classList.contains("is-open");
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", function () {
    setMenu(!isMenuOpen());
  });

  // Close the menu after choosing a destination (links and the CTA button).
  siteNav.addEventListener("click", function (event) {
    if (event.target.closest("a") && isMenuOpen()) {
      setMenu(false);
    }
  });

  // Escape closes the menu and returns focus to the toggle.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenu(false);
      navToggle.focus();
    }
  });

  // If the window grows to desktop width, reset the menu state.
  desktopQuery.addEventListener("change", function (event) {
    if (event.matches) {
      setMenu(false);
    }
  });
}

/* ---------- 5. NAVIGATION BEHAVIOUR ---------- */

// Solid header once the page has scrolled.
function updateHeader() {
  if (header) {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

// Highlight the nav link for the section currently on screen.
function setCurrentLink(id) {
  navLinks.forEach(function (link) {
    if (link.getAttribute("href") === "#" + id) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setCurrentLink(entry.target.id);
        }
      });
    },
    // A thin band across the middle of the screen decides which section is "current".
    { rootMargin: "-45% 0px -50% 0px" }
  );

  navLinks.forEach(function (link) {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) {
      sectionObserver.observe(section);
    }
  });
}

/* ---------- 6. FAQ ACCORDION ---------- */

const accordionTriggers = Array.from(document.querySelectorAll(".accordion-trigger"));

function setPanel(trigger, open) {
  const panel = document.getElementById(trigger.getAttribute("aria-controls"));
  trigger.setAttribute("aria-expanded", String(open));
  panel.hidden = !open;
}

accordionTriggers.forEach(function (trigger, index) {
  // Panels are visible in the HTML (so they work without JavaScript) and are collapsed here.
  setPanel(trigger, false);

  trigger.addEventListener("click", function () {
    const willOpen = trigger.getAttribute("aria-expanded") !== "true";

    // Only one answer open at a time.
    accordionTriggers.forEach(function (other) {
      if (other !== trigger) {
        setPanel(other, false);
      }
    });
    setPanel(trigger, willOpen);
  });

  // Arrow keys, Home and End move between questions. Enter and Space work natively on <button>.
  trigger.addEventListener("keydown", function (event) {
    let target = null;

    if (event.key === "ArrowDown") {
      target = accordionTriggers[(index + 1) % accordionTriggers.length];
    } else if (event.key === "ArrowUp") {
      target = accordionTriggers[(index - 1 + accordionTriggers.length) % accordionTriggers.length];
    } else if (event.key === "Home") {
      target = accordionTriggers[0];
    } else if (event.key === "End") {
      target = accordionTriggers[accordionTriggers.length - 1];
    }

    if (target) {
      event.preventDefault();
      target.focus();
    }
  });
});

/* ---------- 7. LIGHTBOX ---------- */

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCount = document.getElementById("lightbox-count");
const lightboxPrev = document.getElementById("lightbox-prev");
const lightboxNext = document.getElementById("lightbox-next");
const lightboxClose = document.getElementById("lightbox-close");

let lightboxItems = [];   // every [data-lightbox] button on the page, in order
let lightboxIndex = 0;    // which one is showing
let lightboxOpener = null; // the button that opened the viewer, to return focus to

function showLightboxItem(index) {
  // Wrap around at both ends.
  lightboxIndex = (index + lightboxItems.length) % lightboxItems.length;
  const item = lightboxItems[lightboxIndex];
  const thumbnail = item.querySelector("img");

  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = thumbnail ? thumbnail.alt : "";
  lightboxCaption.textContent = item.dataset.caption || "";
  lightboxCount.textContent = (lightboxIndex + 1) + " / " + lightboxItems.length;
}

function openLightbox(trigger) {
  // Collected at open time so the JavaScript-rendered athlete cards are included.
  lightboxItems = Array.from(document.querySelectorAll("[data-lightbox]"));
  lightboxOpener = trigger;
  showLightboxItem(lightboxItems.indexOf(trigger));

  if (typeof lightbox.showModal === "function") {
    lightbox.showModal();   // native modal: traps focus and closes on Escape
  } else {
    lightbox.setAttribute("open", "");
  }
  document.body.classList.add("is-locked");
  lightboxClose.focus();
}

function closeLightbox() {
  if (typeof lightbox.close === "function") {
    lightbox.close();
  } else {
    lightbox.removeAttribute("open");
    onLightboxClosed();
  }
}

function onLightboxClosed() {
  document.body.classList.remove("is-locked");
  lightboxImage.removeAttribute("src");
  if (lightboxOpener) {
    lightboxOpener.focus();
  }
}

if (lightbox) {
  // Event delegation: one listener handles every photo button, including ones added later.
  document.addEventListener("click", function (event) {
    const trigger = event.target.closest("[data-lightbox]");
    if (trigger) {
      openLightbox(trigger);
    }
  });

  lightboxPrev.addEventListener("click", function () {
    showLightboxItem(lightboxIndex - 1);
  });

  lightboxNext.addEventListener("click", function () {
    showLightboxItem(lightboxIndex + 1);
  });

  lightboxClose.addEventListener("click", closeLightbox);

  // Clicking the dark area around the photo closes the viewer.
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox || event.target.classList.contains("lightbox-frame")) {
      closeLightbox();
    }
  });

  lightbox.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      showLightboxItem(lightboxIndex - 1);
    } else if (event.key === "ArrowRight") {
      showLightboxItem(lightboxIndex + 1);
    }
  });

  // Fires for the close button, Escape and backdrop clicks alike.
  lightbox.addEventListener("close", onLightboxClosed);
}

/* ---------- 8. FOOTER YEAR ---------- */

const footerYear = document.getElementById("footer-year");
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}
