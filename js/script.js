/* =========================================================
   IronPulse Fitness — Interactions
   Vanilla JS · no dependencies · English + German
   ========================================================= */
(function () {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (e) { /* storage blocked */ } }
  };

  document.documentElement.classList.add("js");

  /* ---------- Language + text ---------- */
  const LANG = (document.documentElement.lang || "en").toLowerCase().startsWith("de") ? "de" : "en";

  const TEXT = {
    en: {
      themeTo: (mode) => `Switch to ${mode} mode`,
      themeNames: { light: "light", dark: "dark" },
      menuOpen: "Open menu",
      menuClose: "Close menu",
      trialMessage: "Hi! I'd like to claim my free 1-day pass and fitness assessment.",
      programMessage: (p) => `Hi! I'd like to know more about the ${p} program: schedule, pricing and how to get started.`,
      billedMonthly: "Billed monthly",
      billedYearly: (total, saved) => `Billed yearly · ${total} (save ${saved})`,
      billingNames: { monthly: "monthly", yearly: "yearly" },
      taxNote: {
        USD: "Prices in US dollars, plus applicable sales tax.",
        GBP: "Prices in pounds sterling, including VAT.",
        EUR: "Prices in euros, including VAT."
      },
      planOption: (plan) => `${plan} Plan`,
      planSelectedBtn: "✓ Selected · Continue",
      planMessage: (plan, billing) => `Hi! I'd like to join the ${plan} plan (${billing} billing). Please share the next steps.`,
      planToast: (plan) => `${plan} plan selected. Complete the form to join.`,
      bmi: {
        categories: {
          underweight: ["Underweight", "You're below the healthy range. A strength program with a calorie-surplus nutrition plan can help you build healthy mass."],
          normal: ["Normal Weight", "Great work, you're in the healthy range. Keep it up with consistent strength and cardio training."],
          overweight: ["Overweight", "You're slightly above the healthy range. Our Weight Loss and Cardio programs are a great place to start."],
          obese: ["Obese", "Talk to one of our coaches about a safe, personalized plan combining training and nutrition guidance."]
        },
        required: (label) => `Please enter your ${label}.`,
        positive: (label) => `${label[0].toUpperCase() + label.slice(1)} must be a positive number.`,
        range: (min, max, unit) => `Enter a value between ${min} and ${max} ${unit}.`,
        height: "height",
        weight: "weight",
        weightLabel: { metric: "Weight (kg)", imperial: "Weight (lb)" },
        weightPlaceholder: { metric: "e.g. 65", imperial: "e.g. 145" },
        inches: "Enter inches between 0 and 11.9."
      },
      contact: {
        nameRequired: "Please enter your name.",
        nameShort: "Name must be at least 2 characters.",
        nameChars: "Name can only contain letters, spaces, . ' and -",
        emailRequired: "Please enter your email address.",
        emailInvalid: "Please enter a valid email (e.g. you@example.com).",
        phoneRequired: "Please enter your phone number.",
        phoneChars: "Phone can only contain digits, spaces, +, -, /, . and ().",
        phoneLength: "Please enter a valid phone number. Include your country code if you're outside the US.",
        messageRequired: "Please enter a message.",
        messageShort: "Message should be at least 10 characters.",
        consentRequired: "Please tick the box so we're allowed to reply to you.",
        fixFields: "Please fix the highlighted fields.",
        sending: "Sending…",
        send: "Send Message",
        sent: "Message sent successfully!",
        failed: "Sorry, your message couldn't be sent. Please try again or email us.",
        thanks: (name, email) => `Thanks, ${name}! A member of our team will get back to you at ${email} within 24 hours.`
      }
    },
    de: {
      themeTo: (mode) => `Zum ${mode} Modus wechseln`,
      themeNames: { light: "hellen", dark: "dunklen" },
      menuOpen: "Menü öffnen",
      menuClose: "Menü schließen",
      trialMessage: "Hallo! Ich möchte meinen kostenlosen Tagespass mit Fitness-Check einlösen.",
      programMessage: (p) => `Hallo! Ich möchte mehr über das Programm „${p}“ erfahren: Zeiten, Preise und wie ich starten kann.`,
      billedMonthly: "Monatliche Abrechnung",
      billedYearly: (total, saved) => `Jährliche Abrechnung · ${total} (Sie sparen ${saved})`,
      billingNames: { monthly: "monatlich", yearly: "jährlich" },
      taxNote: {
        USD: "Preise in US-Dollar, zzgl. ggf. anfallender Umsatzsteuer.",
        GBP: "Preise in britischen Pfund, inkl. MwSt.",
        EUR: "Preise in Euro, inkl. MwSt."
      },
      planOption: (plan) => `Tarif ${plan}`,
      planSelectedBtn: "✓ Ausgewählt · Weiter",
      planMessage: (plan, billing) => `Hallo! Ich möchte den Tarif ${plan} buchen (Abrechnung ${billing}). Bitte senden Sie mir die nächsten Schritte.`,
      planToast: (plan) => `Tarif ${plan} gewählt. Füllen Sie das Formular aus.`,
      bmi: {
        categories: {
          underweight: ["Untergewicht", "Sie liegen unter dem gesunden Bereich. Krafttraining mit einem Ernährungsplan mit Kalorienüberschuss hilft beim gesunden Masseaufbau."],
          normal: ["Normalgewicht", "Sehr gut, Sie liegen im gesunden Bereich. Bleiben Sie mit regelmäßigem Kraft- und Ausdauertraining dran."],
          overweight: ["Übergewicht", "Sie liegen leicht über dem gesunden Bereich. Unsere Programme zum Abnehmen und für Ausdauer sind ein guter Start."],
          obese: ["Adipositas", "Sprechen Sie mit einem unserer Coaches über einen sicheren, persönlichen Plan aus Training und Ernährungsberatung."]
        },
        required: (label) => `Bitte geben Sie ${label === "Größe" ? "Ihre Größe" : "Ihr Gewicht"} ein.`,
        positive: (label) => `${label === "Größe" ? "Die Größe" : "Das Gewicht"} muss eine positive Zahl sein.`,
        range: (min, max, unit) => `Bitte einen Wert zwischen ${min} und ${max} ${unit} eingeben.`,
        height: "Größe",
        weight: "Gewicht",
        weightLabel: { metric: "Gewicht (kg)", imperial: "Gewicht (lb)" },
        weightPlaceholder: { metric: "z. B. 65", imperial: "z. B. 145" },
        inches: "Bitte Zoll zwischen 0 und 11,9 eingeben."
      },
      contact: {
        nameRequired: "Bitte geben Sie Ihren Namen ein.",
        nameShort: "Der Name muss mindestens 2 Zeichen lang sein.",
        nameChars: "Der Name darf nur Buchstaben, Leerzeichen, . ' und - enthalten.",
        emailRequired: "Bitte geben Sie Ihre E-Mail-Adresse ein.",
        emailInvalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein (z. B. sie@beispiel.de).",
        phoneRequired: "Bitte geben Sie Ihre Telefonnummer ein.",
        phoneChars: "Die Telefonnummer darf nur Ziffern, Leerzeichen, +, -, /, . und () enthalten.",
        phoneLength: "Bitte geben Sie eine gültige Telefonnummer mit Ländervorwahl ein.",
        messageRequired: "Bitte geben Sie eine Nachricht ein.",
        messageShort: "Die Nachricht sollte mindestens 10 Zeichen lang sein.",
        consentRequired: "Bitte stimmen Sie zu, damit wir Ihnen antworten dürfen.",
        fixFields: "Bitte korrigieren Sie die markierten Felder.",
        sending: "Wird gesendet…",
        send: "Nachricht senden",
        sent: "Nachricht erfolgreich gesendet!",
        failed: "Ihre Nachricht konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie uns eine E-Mail.",
        thanks: (name, email) => `Danke, ${name}! Wir melden uns innerhalb von 24 Stunden unter ${email} bei Ihnen.`
      }
    }
  };
  const T = TEXT[LANG];

  // Visitor's region/language from the browser, e.g. "en-GB", "de-AT"
  const browserLocales = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en-US"]).map((l) => l.toLowerCase());
  const primaryLocale = browserLocales[0];

  /* ---------- Theme toggle (light / dark) ---------- */
  const root = document.documentElement;
  const themeToggle = $("#theme-toggle");
  const themeMeta = $('meta[name="theme-color"]');
  const THEME_KEY = "ironpulse-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeMeta) themeMeta.setAttribute("content", theme === "light" ? "#f6f7f4" : "#0a0a0a");
    if (themeToggle) {
      const next = theme === "light" ? "dark" : "light";
      const label = T.themeTo(T.themeNames[next]);
      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
    }
  }
  // Light is the default; dark only when the visitor chose it with the toggle
  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      if (!prefersReducedMotion) {
        root.classList.add("theme-switching");
        setTimeout(() => root.classList.remove("theme-switching"), 400);
      }
      applyTheme(next);
      store.set(THEME_KEY, next);
    });
  }

  /* ---------- Footer year ---------- */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Image fallback (offline / blocked images) ---------- */
  document.addEventListener(
    "error",
    (e) => {
      const el = e.target;
      if (el.tagName !== "IMG") return;
      const media = el.closest(".media");
      if (media) media.classList.add("is-broken");
      else el.style.visibility = "hidden";
    },
    true
  );

  /* ---------- Toast ---------- */
  const toast = $("#toast");
  const toastText = $("#toast-text");
  let toastTimer;
  function showToast(message) {
    if (!toast) return;
    toastText.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
  }

  /* ---------- Navbar: scroll effect + back-to-top ---------- */
  const navbar = $("#navbar");
  const toTop = $("#to-top");

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("is-scrolled", y > 20);
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Mobile navigation ---------- */
  const hamburger = $("#hamburger");
  const nav = $("#primary-nav");
  const desktopMQ = window.matchMedia("(min-width: 1000px)");

  function setMenu(open) {
    if (!hamburger || !nav) return;
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? T.menuClose : T.menuOpen);
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("no-scroll", open);
    if (open) navbar.classList.add("is-scrolled");
    else onScroll();
  }

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      setMenu(hamburger.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        hamburger.focus();
      }
    });

    desktopMQ.addEventListener("change", (e) => {
      if (e.matches) setMenu(false);
    });
  }

  /* ---------- Smooth scrolling for in-page links ---------- */
  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      if (id === "#" || id.length < 2) return;
      const target = document.getElementById(id.slice(1));
      if (!target) return;

      e.preventDefault();
      if (nav && nav.classList.contains("is-open")) setMenu(false);

      const top = target.getBoundingClientRect().top + window.scrollY - (navbar.offsetHeight - 1);
      window.scrollTo({ top: id === "#home" ? 0 : top, behavior: prefersReducedMotion ? "auto" : "smooth" });

      history.replaceState(null, "", id);
      // Move focus for keyboard / screen-reader users without jumping the page
      if (id !== "#home") {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  });

  /* ---------- Active link on scroll (scroll spy) ---------- */
  const navLinks = $$(".nav__link").filter((l) => l.getAttribute("href").startsWith("#"));
  const spySections = navLinks
    .map((l) => document.getElementById(l.getAttribute("href").slice(1)))
    .filter(Boolean);

  function setActive(id) {
    navLinks.forEach((l) => {
      const active = l.getAttribute("href") === "#" + id;
      l.classList.toggle("is-active", active);
      if (active) l.setAttribute("aria-current", "true");
      else l.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && spySections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    spySections.forEach((s) => spy.observe(s));
  }

  /* ---------- Scroll reveal (with stagger inside grids) ---------- */
  const revealEls = $$(".reveal");

  // Stagger siblings that share a parent
  const groups = new Map();
  revealEls.forEach((el) => {
    const parent = el.parentElement;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent).push(el);
  });
  groups.forEach((items) => {
    items.forEach((el, i) => el.style.setProperty("--delay", `${Math.min(i * 0.08, 0.4)}s`));
  });

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Hero counters ---------- */
  function animateCounter(el) {
    const target = Number(el.dataset.target) || 0;
    if (prefersReducedMotion) { el.textContent = target; return; }
    const duration = 1600;
    const start = performance.now();
    function frame(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(frame);
    }
    el.textContent = "0";
    requestAnimationFrame(frame);
  }
  setTimeout(() => $$(".counter").forEach(animateCounter), 400);

  // Everything below belongs to the home page only
  if (!$("#contact-form")) return;

  /* ---------- Contact form helpers (used by pricing + programs) ---------- */
  const interestSelect = $("#c-interest");
  const messageInput = $("#c-message");

  function setInterest(value) {
    if (!interestSelect) return;
    const exists = Array.from(interestSelect.options).some((o) => o.value === value);
    interestSelect.value = exists ? value : "";
  }

  /* ---------- Program "Explore" links ---------- */
  $$("[data-program]").forEach((link) => {
    link.addEventListener("click", () => {
      const program = link.dataset.program;
      setInterest(program);
      if (messageInput && !messageInput.value.trim()) {
        messageInput.value = program === "Free Trial Pass" ? T.trialMessage : T.programMessage(program);
      }
    });
  });

  /* ---------- Pricing: currency + billing period ---------- */
  const CURRENCY_KEY = "ironpulse-currency";
  const CURRENCIES = ["USD", "GBP", "EUR"];
  // Number style per currency on the English page; the German page formats everything the German way
  const CURRENCY_LOCALE = LANG === "de" ? { USD: "de-DE", GBP: "de-DE", EUR: "de-DE" } : { USD: "en-US", GBP: "en-GB", EUR: "en-IE" };
  const EURO_LANGS = ["de", "fr", "es", "it", "nl", "pt", "fi", "el", "sk", "sl", "et", "lv", "lt", "mt", "ga", "hr", "lb"];

  function defaultCurrency() {
    const saved = store.get(CURRENCY_KEY);
    if (CURRENCIES.includes(saved)) return saved;
    if (LANG === "de") return "EUR";
    const [lang, region] = primaryLocale.split("-");
    if (region === "gb" || region === "uk") return "GBP";
    if (EURO_LANGS.includes(lang) && region !== "ch") return "EUR";
    return "USD";
  }

  const currencySelect = $("#currency");
  const taxNote = $("#pricing-tax");
  const billingBtns = $$(".billing-toggle__btn[data-billing]");
  const priceCards = $$(".price-card");
  let currency = defaultCurrency();
  let billing = "monthly";

  const formatPrice = (n) =>
    new Intl.NumberFormat(CURRENCY_LOCALE[currency], { style: "currency", currency, maximumFractionDigits: 0, minimumFractionDigits: 0 }).format(n);

  function renderPrices(animate) {
    billingBtns.forEach((b) => {
      const active = b.dataset.billing === billing;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    if (currencySelect) currencySelect.value = currency;
    if (taxNote) taxNote.textContent = T.taxNote[currency];

    priceCards.forEach((card) => {
      const amountEl = $(".price-card__amount", card);
      const noteEl = $(".price-card__note", card);
      const monthly = Number(amountEl.dataset[currency.toLowerCase()]);
      const perMonth = billing === "yearly" ? Math.round(monthly * 0.8) : monthly;
      const update = () => {
        amountEl.textContent = formatPrice(perMonth);
        noteEl.textContent =
          billing === "yearly" ? T.billedYearly(formatPrice(perMonth * 12), formatPrice((monthly - perMonth) * 12)) : T.billedMonthly;
        amountEl.classList.remove("is-changing");
      };
      if (!animate) return update();
      amountEl.classList.add("is-changing");
      setTimeout(update, 180);
    });
  }

  billingBtns.forEach((b) =>
    b.addEventListener("click", () => {
      billing = b.dataset.billing;
      renderPrices(true);
    })
  );
  if (currencySelect) {
    currencySelect.addEventListener("change", () => {
      currency = CURRENCIES.includes(currencySelect.value) ? currencySelect.value : "USD";
      store.set(CURRENCY_KEY, currency);
      renderPrices(true);
    });
  }
  renderPrices(false);

  /* ---------- Pricing: plan selection ---------- */
  $$(".plan-btn").forEach((btn) => {
    const card = btn.closest(".price-card");
    const plan = card.dataset.plan;
    btn.dataset.label = btn.textContent;

    btn.addEventListener("click", () => {
      priceCards.forEach((c) => {
        c.classList.remove("is-selected");
        const b = $(".plan-btn", c);
        b.textContent = b.dataset.label;
        b.setAttribute("aria-pressed", "false");
      });

      card.classList.add("is-selected");
      btn.textContent = T.planSelectedBtn;
      btn.setAttribute("aria-pressed", "true");

      setInterest(T.planOption(plan));
      messageInput.value = T.planMessage(plan, T.billingNames[billing]);

      showToast(T.planToast(plan));

      setTimeout(() => {
        const contact = $("#contact");
        const top = contact.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
        window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
        setTimeout(() => $("#c-name").focus({ preventScroll: true }), prefersReducedMotion ? 0 : 700);
      }, 600);
    });
  });

  /* ---------- Generic field error helpers ---------- */
  function setFieldState(input, message) {
    const field = input.closest(".field");
    const errorEl = $(".field__error", field);
    if (message) {
      field.classList.add("has-error");
      field.classList.remove("is-valid");
      input.setAttribute("aria-invalid", "true");
      errorEl.textContent = message;
    } else {
      field.classList.remove("has-error");
      field.classList.add("is-valid");
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";
    }
    return !message;
  }
  function clearFieldState(input) {
    const field = input.closest(".field");
    field.classList.remove("has-error", "is-valid");
    $$("input", field).forEach((i) => i.removeAttribute("aria-invalid"));
    const errorEl = $(".field__error", field);
    if (errorEl) errorEl.textContent = "";
  }

  /* ---------- BMI calculator (metric or US units) ---------- */
  const UNITS_KEY = "ironpulse-units";
  const bmiForm = $("#bmi-form");
  const heightInput = $("#bmi-height");
  const feetInput = $("#bmi-feet");
  const inchesInput = $("#bmi-inches");
  const weightInput = $("#bmi-weight");
  const weightLabel = $("#bmi-weight-label");
  const unitBtns = $$(".billing-toggle__btn[data-units]");
  const bmiResult = $("#bmi-result");
  const bmiValueBox = $(".bmi-result__value", bmiResult);
  const bmiNumber = $("#bmi-number");
  const bmiCategory = $("#bmi-category");
  const bmiMarker = $("#bmi-marker");
  const bmiTip = $("#bmi-tip");
  const bmiRows = $$(".bmi-table tbody tr");

  const BMI_CATEGORIES = [
    { key: "underweight", max: 18.5, color: "var(--info)" },
    { key: "normal", max: 25, color: "var(--accent)" },
    { key: "overweight", max: 30, color: "var(--warning)" },
    { key: "obese", max: Infinity, color: "var(--danger)" }
  ];

  const RULES = {
    metric: {
      height: { min: 50, max: 272, label: T.bmi.height, unit: "cm" },
      weight: { min: 10, max: 350, label: T.bmi.weight, unit: "kg" }
    },
    imperial: {
      feet: { min: 1, max: 8, label: T.bmi.height, unit: "ft" },
      weight: { min: 22, max: 770, label: T.bmi.weight, unit: "lb" }
    }
  };

  // US visitors get feet/pounds first; everyone else metric. The visitor's choice is remembered.
  const savedUnits = store.get(UNITS_KEY);
  let units = savedUnits === "metric" || savedUnits === "imperial" ? savedUnits : LANG === "en" && /-us$/.test(primaryLocale) ? "imperial" : "metric";

  const fmtNum = (n) => n.toLocaleString(LANG === "de" ? "de-DE" : "en-US");

  function validateNumber(input, { min, max, label, unit }) {
    const raw = input.value.trim();
    if (raw === "") return setFieldState(input, T.bmi.required(label));
    const n = Number(raw);
    if (!Number.isFinite(n) || n <= 0) return setFieldState(input, T.bmi.positive(label));
    if (n < min || n > max) return setFieldState(input, T.bmi.range(fmtNum(min), fmtNum(max), unit));
    return setFieldState(input, "");
  }

  function validateHeight() {
    if (units === "metric") return validateNumber(heightInput, RULES.metric.height);
    if (!validateNumber(feetInput, RULES.imperial.feet)) return false;
    const inches = inchesInput.value.trim();
    if (inches !== "" && !(Number(inches) >= 0 && Number(inches) < 12)) {
      return setFieldState(inchesInput, T.bmi.inches);
    }
    inchesInput.removeAttribute("aria-invalid");
    return true;
  }
  const validateWeight = () => validateNumber(weightInput, RULES[units].weight);

  function setUnits(next) {
    units = next;
    unitBtns.forEach((b) => {
      const active = b.dataset.units === units;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    $$("[data-unit]", bmiForm).forEach((f) => (f.hidden = f.dataset.unit !== units));
    weightLabel.textContent = T.bmi.weightLabel[units];
    weightInput.placeholder = T.bmi.weightPlaceholder[units];
    weightInput.min = RULES[units].weight.min;
    weightInput.max = RULES[units].weight.max;
    [heightInput, feetInput, weightInput].forEach(clearFieldState);
  }

  unitBtns.forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.units === units) return;
      // Carry entered values across so switching doesn't wipe them
      const toImperial = b.dataset.units === "imperial";
      const w = Number(weightInput.value);
      if (w > 0) weightInput.value = toImperial ? Math.round(w * 2.20462) : Math.round(w / 2.20462 * 10) / 10;
      if (toImperial && Number(heightInput.value) > 0) {
        const totalIn = Number(heightInput.value) / 2.54;
        let ft = Math.floor(totalIn / 12);
        let inch = Math.round(totalIn - ft * 12);
        if (inch === 12) { ft += 1; inch = 0; }
        feetInput.value = ft;
        inchesInput.value = inch;
      } else if (!toImperial && Number(feetInput.value) > 0) {
        heightInput.value = Math.round((Number(feetInput.value) * 12 + (Number(inchesInput.value) || 0)) * 2.54);
      }
      setUnits(b.dataset.units);
      store.set(UNITS_KEY, units);
    })
  );
  setUnits(units);

  function heightInMetres() {
    if (units === "metric") return Number(heightInput.value) / 100;
    return (Number(feetInput.value) * 12 + (Number(inchesInput.value) || 0)) * 0.0254;
  }
  const weightInKg = () => (units === "metric" ? Number(weightInput.value) : Number(weightInput.value) * 0.45359237);

  bmiForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const hOk = validateHeight();
    const wOk = validateWeight();
    if (!hOk || !wOk) {
      (hOk ? weightInput : units === "metric" ? heightInput : feetInput).focus();
      return;
    }

    const h = heightInMetres();
    const bmi = weightInKg() / (h * h);
    const cat = BMI_CATEGORIES.find((c) => bmi < c.max);
    const [label, tip] = T.bmi.categories[cat.key];

    bmiResult.classList.add("has-value");
    bmiResult.style.setProperty("--cat-color", cat.color);
    // restart pop animation
    bmiValueBox.hidden = true;
    void bmiValueBox.offsetWidth;
    bmiValueBox.hidden = false;

    bmiNumber.textContent = bmi.toLocaleString(LANG === "de" ? "de-DE" : "en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    bmiCategory.textContent = label;
    bmiTip.textContent = tip;

    const pct = Math.max(0, Math.min(100, ((bmi - 15) / (40 - 15)) * 100));
    bmiMarker.style.left = "0%";
    requestAnimationFrame(() => requestAnimationFrame(() => (bmiMarker.style.left = pct + "%")));

    bmiRows.forEach((r) => r.classList.toggle("is-active", r.dataset.cat === cat.key));
  });

  [heightInput, feetInput, inchesInput, weightInput].forEach((input) => {
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("has-error")) {
        if (input === weightInput) validateWeight();
        else validateHeight();
      }
    });
  });

  bmiForm.addEventListener("reset", () => {
    [heightInput, feetInput, weightInput].forEach(clearFieldState);
    bmiResult.classList.remove("has-value");
    bmiValueBox.hidden = true;
    bmiRows.forEach((r) => r.classList.remove("is-active"));
  });

  /* ---------- Contact form validation + submit ---------- */
  const contactForm = $("#contact-form");
  const endpoint = (contactForm.dataset.endpoint || "").trim();
  const submitBtn = $("#contact-submit");
  const successBox = $("#form-success");
  const successText = $("#form-success-text");
  const formTitle = $(".contact__form-title");
  const formNote = $("#form-note");
  const C = T.contact;

  // A real endpoint is set: the "demo form" note no longer applies
  if (endpoint && formNote) formNote.hidden = true;

  const validators = {
    name(v) {
      if (!v) return C.nameRequired;
      if (v.length < 2) return C.nameShort;
      if (!/^[\p{L}\p{M} .'-]+$/u.test(v)) return C.nameChars;
      return "";
    },
    email(v) {
      if (!v) return C.emailRequired;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return C.emailInvalid;
      return "";
    },
    phone(v) {
      if (!v) return C.phoneRequired;
      // Accepts US "(512) 555-0147", UK "07700 900123", DE "030/12345678", FR "01.23.45.67.89"
      if (!/^[+\d(][\d\s().\/-]*$/.test(v)) return C.phoneChars;
      // International range: US 10 digits (+1 → 11), UK/EU up to 15 (E.164 max)
      const digits = v.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) return C.phoneLength;
      return "";
    },
    message(v) {
      if (!v) return C.messageRequired;
      if (v.length < 10) return C.messageShort;
      return "";
    },
    consent(_, input) {
      return input.checked ? "" : C.consentRequired;
    }
  };

  const contactFields = {
    name: $("#c-name"),
    email: $("#c-email"),
    phone: $("#c-phone"),
    message: $("#c-message"),
    consent: $("#c-consent")
  };

  function validateContactField(key) {
    const input = contactFields[key];
    return setFieldState(input, validators[key](input.value.trim(), input));
  }

  Object.keys(contactFields).forEach((key) => {
    const input = contactFields[key];
    if (key === "consent") {
      input.addEventListener("change", () => validateContactField(key));
      return;
    }
    input.addEventListener("blur", () => {
      if (input.value.trim() !== "") validateContactField(key);
    });
    input.addEventListener("input", () => {
      if (input.closest(".field").classList.contains("has-error")) validateContactField(key);
    });
  });

  function setSending(on) {
    submitBtn.disabled = on;
    submitBtn.classList.toggle("is-loading", on);
    if (on) submitBtn.setAttribute("aria-busy", "true");
    else submitBtn.removeAttribute("aria-busy");
    $(".btn__label", submitBtn).textContent = on ? C.sending : C.send;
  }

  function showSuccess() {
    const firstName = contactFields.name.value.trim().split(/\s+/)[0];
    successText.textContent = C.thanks(firstName, contactFields.email.value.trim());
    contactForm.hidden = true;
    formTitle.hidden = true;
    successBox.hidden = false;
    successBox.setAttribute("tabindex", "-1");
    successBox.focus({ preventScroll: true });
    showToast(C.sent);
  }

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (submitBtn.disabled) return;

    const results = Object.keys(contactFields).map((k) => [k, validateContactField(k)]);
    const firstInvalid = results.find(([, ok]) => !ok);
    if (firstInvalid) {
      contactFields[firstInvalid[0]].focus();
      showToast(C.fixFields);
      return;
    }

    setSending(true);

    if (!endpoint) {
      // Demo mode: pretend to send
      setTimeout(() => {
        showSuccess();
        setSending(false);
      }, 1400);
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" }
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      showSuccess();
    } catch (err) {
      showToast(C.failed);
    } finally {
      setSending(false);
    }
  });

  $("#form-reset").addEventListener("click", () => {
    contactForm.reset();
    Object.values(contactFields).forEach(clearFieldState);
    priceCards.forEach((c) => {
      c.classList.remove("is-selected");
      const b = $(".plan-btn", c);
      b.textContent = b.dataset.label;
      b.setAttribute("aria-pressed", "false");
    });
    successBox.hidden = true;
    contactForm.hidden = false;
    formTitle.hidden = false;
    contactFields.name.focus();
  });
})();
