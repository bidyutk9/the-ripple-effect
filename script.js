
/* =========================================================
   THE RIPPLE EFFECT
   Created by Bidyut Kalita
   bidyutscreations
   ========================================================= */

"use strict";

/* -------------------- DOM ELEMENTS -------------------- */

const $ = (id) => document.getElementById(id);

const ui = {
  language: $("languageSelect"),
  start: $("startBtn"),
  decisionGrid: $("decisionGrid"),
  customDecision: $("customDecision"),
  customAmount: $("customAmount"),
  customUnit: $("customUnit"),
  customBtn: $("customDecisionBtn"),
  dailyValue: $("dailyValue"),
  dailyValueLabel: $("dailyValueLabel"),
  duration: $("durationSelect"),
  consistency: $("consistencySlider"),
  consistencyLabel: $("consistencyLabel"),
  simulate: $("simulateBtn"),
  results: $("resultsSection"),
  mainResult: $("mainResult"),
  resultDescription: $("resultDescription"),
  resultTimeframe: $("resultTimeframe"),
  resultConsistency: $("resultConsistency"),
  resultDays: $("resultDays"),
  timeline: $("timelineGrid"),
  shareResult: $("shareResultBtn"),
  downloadResult: $("downloadResultBtn"),
  reset: $("resetBtn"),
  choiceOne: $("choiceOne"),
  choiceOneAmount: $("choiceOneAmount"),
  choiceTwo: $("choiceTwo"),
  choiceTwoAmount: $("choiceTwoAmount"),
  comparisonDuration: $("comparisonDuration"),
  compare: $("compareBtn"),
  comparisonResults: $("comparisonResults"),
  challengeCards: document.querySelectorAll(".challenge-card"),
  challengeResult: $("challengeResult"),
  backToTop: $("backToTopBtn"),
  shareModal: $("shareModal"),
  closeShare: $("closeShareModal"),
  shareAmount: $("shareAmount"),
  shareDecision: $("shareDecision"),
  sharePreview: $("sharePreview"),
  downloadCard: $("downloadCardBtn"),
  nativeShare: $("nativeShareBtn"),
  toast: $("toast")
};

/* -------------------- APP STATE -------------------- */

const state = {
  selected: null,
  amount: 50,
  unit: "rupees",
  consistency: 100,
  duration: 365,
  result: null,
  language: "en"
};

const decisions = {
  saving: {
    name: "Save money",
    icon: "💰",
    unit: "rupees",
    amount: 50,
    description: "Build a consistent saving habit."
  },
  learning: {
    name: "Learn daily",
    icon: "📚",
    unit: "minutes",
    amount: 30,
    description: "Invest time in learning something new."
  },
  walking: {
    name: "Walk daily",
    icon: "🚶",
    unit: "minutes",
    amount: 20,
    description: "Make movement part of your daily routine."
  },
  reading: {
    name: "Read more",
    icon: "📖",
    unit: "pages",
    amount: 10,
    description: "Build a consistent reading habit."
  },
  screen: {
    name: "Reduce screen time",
    icon: "📱",
    unit: "minutes",
    amount: 60,
    description: "Reclaim time from unnecessary screen use."
  },
  skill: {
    name: "Build a skill",
    icon: "🎯",
    unit: "minutes",
    amount: 30,
    description: "Practice and improve a useful skill."
  }
};

const translations = {
  en: {
    hero: "One small decision.<br><span class='gradient-text'>A thousand possibilities.</span>",
    heroDesc: "What if the smallest choice you make today could change the direction of tomorrow? Explore different possibilities and discover where your decisions might lead.",
    explore: "Explore Your Future",
    first: "01 / YOUR FIRST MOVE",
    choose: "Choose a decision",
    chooseDesc: "Start with one small change you'd like to explore.",
    everyday: "Everyday decisions",
    custom: "Your personal decision",
    use: "Use My Decision",
    settings: "Customize your experiment",
    daily: "Daily commitment",
    timeline: "Explore your timeline",
    consistency: "Consistency level",
    simulate: "Simulate My Future",
    ripple: "02 / THE RIPPLE BEGINS",
    future: "Your possible future",
    futureDesc: "See how your chosen action accumulates over time.",
    projection: "YOUR PROJECTED RESULT",
    timeframe: "TIMEFRAME",
    days: "TOTAL DAYS",
    rippleTimeline: "The ripple timeline",
    compareTitle: "Decision battle",
    compareDesc: "Compare two choices and explore their different outcomes.",
    compare: "Compare Paths",
    challengeTitle: "Challenge mode",
    challengeDesc: "A small commitment can be the beginning of something bigger.",
    closing: "Your future isn't one fixed path.",
    closingDesc: "Explore possibilities. Compare choices. Start with one small decision.",
    exploreAgain: "Explore Another Possibility",
    save: "Save money",
    learn: "Learn daily",
    walk: "Walk daily",
    read: "Read more",
    screen: "Reduce screen time",
    skill: "Build a skill",
    firstMilestone: "First milestone",
    oneYear: "One year later",
    longTerm: "Long-term impact",
    extended: "Extended projection",
    daysUnit: "Days",
    yearUnit: "Year",
    yearsUnit: "Years",
    minutes: "Minutes",
    hours: "Hours",
    rupees: "Rupees (₹)",
    pages: "Pages",
    steps: "Steps",
    noDecision: "Please select a decision first.",
    noCustom: "Please enter your personal decision.",
    invalid: "Please enter a valid amount greater than zero.",
    completed: "Your simulation is ready!",
    reset: "Ready for a new experiment.",
    compareError: "Please enter both choices and valid amounts.",
    challenge: "Your challenge is ready!",
    copied: "Result copied to clipboard!",
    shareError: "Sharing is not available in this browser.",
    resultText: "Your decision, repeated consistently, adds up.",
    customName: "Your custom decision"
  },
  as: {
    hero: "এটা সৰু সিদ্ধান্ত।<br><span class='gradient-text'>হাজাৰ সম্ভাৱনা।</span>",
    heroDesc: "আজিৰ এটা সৰু সিদ্ধান্তই যদি কাইলৈৰ দিশ সলনি কৰিব পাৰে? বিভিন্ন সম্ভাৱনা অন্বেষণ কৰক আৰু আপোনাৰ সিদ্ধান্তই ক'লৈ লৈ যাব পাৰে চাওক।",
    explore: "ভৱিষ্যৎ অন্বেষণ কৰক",
    first: "০১ / আপোনাৰ প্ৰথম পদক্ষেপ",
    choose: "এটা সিদ্ধান্ত বাছনি কৰক",
    chooseDesc: "এটা সৰু পৰিৱৰ্তনৰ পৰা আৰম্ভ কৰক।",
    everyday: "দৈনন্দিন সিদ্ধান্ত",
    custom: "আপোনাৰ নিজৰ সিদ্ধান্ত",
    use: "মোৰ সিদ্ধান্ত ব্যৱহাৰ কৰক",
    settings: "আপোনাৰ পৰীক্ষা সজাওক",
    daily: "দৈনিক প্ৰতিশ্ৰুতি",
    timeline: "সময়সীমা বাছনি কৰক",
    consistency: "নিয়মিততাৰ স্তৰ",
    simulate: "মোৰ ভৱিষ্যৎ পৰীক্ষা কৰক",
    ripple: "০২ / পৰিৱৰ্তনৰ আৰম্ভণি",
    future: "আপোনাৰ সম্ভাৱ্য ভৱিষ্যৎ",
    futureDesc: "সময়ৰ লগে লগে আপোনাৰ সিদ্ধান্তৰ ফল কেনেকুৱা হ'ব পাৰে চাওক।",
    projection: "সম্ভাৱ্য ফলাফল",
    timeframe: "সময়সীমা",
    days: "মুঠ দিন",
    rippleTimeline: "সময়ৰ সৈতে পৰিৱৰ্তন",
    compareTitle: "দুটা সিদ্ধান্তৰ তুলনা",
    compareDesc: "দুটা বেলেগ সিদ্ধান্তৰ সম্ভাৱ্য ফলাফল তুলনা কৰক।",
    compare: "তুলনা কৰক",
    challengeTitle: "চেলেঞ্জ মোড",
    challengeDesc: "এটা সৰু প্ৰতিশ্ৰুতিয়েই ডাঙৰ পৰিৱৰ্তনৰ আৰম্ভণি হ'ব পাৰে।",
    closing: "আপোনাৰ ভৱিষ্যৎ এটা নিৰ্দিষ্ট পথ নহয়।",
    closingDesc: "সম্ভাৱনা অন্বেষণ কৰক। সিদ্ধান্ত তুলনা কৰক।",
    exploreAgain: "আন এটা সম্ভাৱনা পৰীক্ষা কৰক",
    save: "টকা সঞ্চয়",
    learn: "প্ৰতিদিনে শিকক",
    walk: "প্ৰতিদিনে খোজ কাঢ়ক",
    read: "কিতাপ পঢ়ক",
    screen: "স্ক্ৰীন টাইম কমাওক",
    skill: "নতুন দক্ষতা গঢ়ক",
    firstMilestone: "প্ৰথম লক্ষ্য",
    oneYear: "এবছৰৰ পিছত",
    longTerm: "দীৰ্ঘম্যাদী প্ৰভাৱ",
    extended: "দীৰ্ঘম্যাদী অনুমান",
    daysUnit: "দিন",
    yearUnit: "বছৰ",
    yearsUnit: "বছৰ",
    minutes: "মিনিট",
    hours: "ঘণ্টা",
    rupees: "টকা (₹)",
    pages: "পৃষ্ঠা",
    steps: "খোজ",
    noDecision: "অনুগ্ৰহ কৰি প্ৰথমে এটা সিদ্ধান্ত বাছনি কৰক।",
    noCustom: "অনুগ্ৰহ কৰি নিজৰ সিদ্ধান্ত লিখক।",
    invalid: "শূন্যতকৈ ডাঙৰ এটা সঠিক পৰিমাণ দিয়ক।",
    completed: "আপোনাৰ Simulation সম্পূৰ্ণ হৈছে!",
    reset: "নতুন পৰীক্ষাৰ বাবে সাজু।",
    compareError: "দুয়োটা সিদ্ধান্ত আৰু সঠিক পৰিমাণ দিয়ক।",
    challenge: "আপোনাৰ চেলেঞ্জ সাজু হৈছে!",
    copied: "ফলাফল কপি কৰা হৈছে!",
    shareError: "এই ব্ৰাউজাৰত শ্বেয়াৰ সুবিধা উপলব্ধ নহয়।",
    resultText: "নিয়মিতভাৱে কৰা সৰু কামৰ ফল সময়ৰ লগে লগে বৃদ্ধি পায়।",
    customName: "আপোনাৰ নিজৰ সিদ্ধান্ত"
  },
  hi: {
    hero: "एक छोटा निर्णय।<br><span class='gradient-text'>हजारों संभावनाएँ।</span>",
    heroDesc: "क्या आज आपका एक छोटा फैसला कल की दिशा बदल सकता है? अलग-अलग संभावनाएँ देखें और जानें कि आपके फैसले आपको कहाँ ले जा सकते हैं।",
    explore: "अपना भविष्य देखें",
    first: "01 / आपका पहला कदम",
    choose: "एक निर्णय चुनें",
    chooseDesc: "एक छोटे बदलाव से शुरुआत करें।",
    everyday: "रोज़मर्रा के निर्णय",
    custom: "आपका अपना निर्णय",
    use: "मेरा निर्णय इस्तेमाल करें",
    settings: "अपना प्रयोग अनुकूलित करें",
    daily: "दैनिक प्रतिबद्धता",
    timeline: "समय सीमा चुनें",
    consistency: "नियमितता का स्तर",
    simulate: "मेरा भविष्य देखें",
    ripple: "02 / बदलाव की शुरुआत",
    future: "आपका संभावित भविष्य",
    futureDesc: "देखें कि समय के साथ आपका निर्णय कैसे परिणाम दे सकता है।",
    projection: "अनुमानित परिणाम",
    timeframe: "समय सीमा",
    days: "कुल दिन",
    rippleTimeline: "समय के साथ बदलाव",
    compareTitle: "दो निर्णयों की तुलना",
    compareDesc: "दो अलग-अलग विकल्पों के संभावित परिणामों की तुलना करें।",
    compare: "तुलना करें",
    challengeTitle: "चैलेंज मोड",
    challengeDesc: "एक छोटा संकल्प बड़े बदलाव की शुरुआत हो सकता है।",
    closing: "आपका भविष्य एक ही रास्ता नहीं है।",
    closingDesc: "संभावनाएँ खोजें। विकल्पों की तुलना करें।",
    exploreAgain: "एक और संभावना देखें",
    save: "पैसे बचाएँ",
    learn: "रोज़ सीखें",
    walk: "रोज़ चलें",
    read: "ज़्यादा पढ़ें",
    screen: "स्क्रीन टाइम घटाएँ",
    skill: "नई स्किल सीखें",
    firstMilestone: "पहला पड़ाव",
    oneYear: "एक साल बाद",
    longTerm: "लंबे समय का प्रभाव",
    extended: "दीर्घकालिक अनुमान",
    daysUnit: "दिन",
    yearUnit: "साल",
    yearsUnit: "साल",
    minutes: "मिनट",
    hours: "घंटे",
    rupees: "रुपये (₹)",
    pages: "पृष्ठ",
    steps: "कदम",
    noDecision: "कृपया पहले एक निर्णय चुनें।",
    noCustom: "कृपया अपना निर्णय लिखें।",
    invalid: "शून्य से अधिक सही मात्रा दर्ज करें।",
    completed: "आपका सिमुलेशन तैयार है!",
    reset: "नए प्रयोग के लिए तैयार।",
    compareError: "दोनों विकल्प और सही मात्रा दर्ज करें।",
    challenge: "आपका चैलेंज तैयार है!",
    copied: "परिणाम कॉपी हो गया!",
    shareError: "इस ब्राउज़र में शेयर उपलब्ध नहीं है।",
    resultText: "नियमित रूप से किए गए छोटे काम समय के साथ जुड़ते जाते हैं।",
    customName: "आपका अपना निर्णय"
  }
};

/* -------------------- HELPERS -------------------- */

let toastTimer;

function t(key) {
  return translations[state.language]?.[key] ||
    translations.en[key] ||
    key;
}

function showToast(message) {
  if (!ui.toast) return;

  ui.toast.textContent = message;
  ui.toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    ui.toast.classList.remove("show");
  }, 2800);
}

function formatNumber(number) {
  return new Intl.NumberFormat(
    state.language === "as" ? "as-IN" :
    state.language === "hi" ? "hi-IN" : "en-IN",
    { maximumFractionDigits: 2 }
  ).format(number);
}

function formatMoney(number) {
  return "₹" + formatNumber(number);
}

function getDurationLabel(days) {
  if (days === 30) return "30 " + t("daysUnit");
  if (days === 365) return "1 " + t("yearUnit");
  if (days === 1825) return "5 " + t("yearsUnit");
  if (days === 3650) return "10 " + t("yearsUnit");
  return formatNumber(days) + " " + t("daysUnit");
}

function getUnitLabel(unit) {
  return t(unit) || unit;
}

function safeText(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

/* -------------------- LANGUAGE -------------------- */

function setLanguage(language) {
  if (!translations[language]) language = "en";

  state.language = language;
  document.documentElement.lang = language;

  if (ui.language) ui.language.value = language;

  const map = {
    ".hero-content h1": "hero",
    ".hero-description": "heroDesc",
    "#startBtn": "explore",
    ".simulator-section .section-label": "first",
    ".simulator-section h2": "choose",
    ".simulator-section .section-heading p": "chooseDesc",
    ".decision-panel .panel-top h3": "everyday",
    ".settings-panel .panel-top h3": "settings",
    ".settings-panel .setting-group:nth-of-type(2) > label": "timeline",
    ".settings-panel .setting-group:nth-of-type(3) > label": "consistency",
    "#simulateBtn": "simulate",
    ".results-section .section-label": "ripple",
    ".results-section h2": "future",
    ".results-section .section-heading p": "futureDesc",
    ".result-caption": "projection",
    ".timeline-panel h3": "rippleTimeline",
    ".comparison-section h2": "compareTitle",
    ".comparison-section .section-heading p": "compareDesc",
    "#compareBtn": "compare",
    ".challenge-section h2": "challengeTitle",
    ".challenge-section .section-heading p": "challengeDesc",
    ".closing-section h2": "closing",
    ".closing-section p": "closingDesc",
    "#backToTopBtn": "exploreAgain"
  };

  for (const [selector, key] of Object.entries(map)) {
    const element = document.querySelector(selector);
    if (element) {
      if (key === "hero") {
        element.innerHTML = t(key);
      } else if (selector === "#startBtn" ||
                 selector === "#simulateBtn" ||
                 selector === "#compareBtn" ||
                 selector === "#backToTopBtn") {
        const arrow = element.querySelector("span");
        element.textContent = t(key) + " ";
        if (arrow) element.appendChild(arrow);
      } else {
        element.textContent = t(key);
      }
    }
  }

  const decisionKeys = {
    saving: "save",
    learning: "learn",
    walking: "walk",
    reading: "read",
    screen: "screen",
    skill: "skill"
  };

  document.querySelectorAll(".decision-card").forEach(card => {
    const key = decisionKeys[card.dataset.decision];
    const name = card.querySelector(".decision-name");
    if (name && key) name.textContent = t(key);
  });

  document.querySelectorAll(".challenge-card").forEach(card => {
    const title = card.querySelector(".challenge-title");
    const detail = card.querySelector(".challenge-detail");

    if (title) {
      title.textContent = card.dataset.challenge === "7"
        ? "7-Day Challenge"
        : language === "as" ? "৩০ দিনীয়া চেলেঞ্জ" :
          language === "hi" ? "30-दिन की चुनौती" :
          "30-Day Challenge";
    }

    if (detail) {
      detail.textContent = language === "as"
        ? "সৰু পদক্ষেপেৰে আৰম্ভ কৰক।"
        : language === "hi"
          ? "छोटे कदम से शुरुआत करें।"
          : card.dataset.challenge === "7"
            ? "Start small. Build momentum."
            : "Give your decision a real chance.";
    }
  });

  if (state.result) renderResults(state.result);
}

/* -------------------- DECISION SELECTION -------------------- */

function selectDecision(key) {
  const decision = decisions[key];
  if (!decision) return;

  state.selected = key;
  state.amount = decision.amount;
  state.unit = decision.unit;

  document.querySelectorAll(".decision-card").forEach(card => {
    card.classList.toggle(
      "active",
      card.dataset.decision === key
    );
  });

  if (ui.customDecision) ui.customDecision.value = "";

  updateControls();
}

function updateControls() {
  if (!ui.dailyValue || !ui.dailyValueLabel) return;

  const isMoney = state.unit === "rupees";

  ui.dailyValue.max = isMoney ? "500" : "600";
  ui.dailyValue.min = "1";
  ui.dailyValue.value = Math.min(
    Math.max(state.amount, 1),
    Number(ui.dailyValue.max)
  );

  state.amount = Number(ui.dailyValue.value);

  ui.dailyValueLabel.textContent = isMoney
    ? formatMoney(state.amount)
    : formatNumber(state.amount) + " " + getUnitLabel(state.unit);

  if (ui.dailyValue.parentElement) {
    const labels = ui.dailyValue.parentElement.querySelector(".range-labels");

    if (labels) {
      labels.innerHTML = isMoney
        ? "<span>₹1</span><span>₹500</span>"
        : "<span>1</span><span>600</span>";
    }
  }
}

function selectCustomDecision() {
  const name = ui.customDecision.value.trim();
  const amount = Number(ui.customAmount.value);
  const unit = ui.customUnit.value;

  if (!name) {
    showToast(t("noCustom"));
    ui.customDecision.focus();
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    showToast(t("invalid"));
    return;
  }

  state.selected = "custom";
  state.customName = name;
  state.amount = amount;
  state.unit = unit;

  document.querySelectorAll(".decision-card").forEach(card => {
    card.classList.remove("active");
  });

  updateControls();
  showToast("Custom decision selected!");
}

/* -------------------- CALCULATION ENGINE -------------------- */

function calculateProjection(amount, unit, days, consistency) {
  const effectiveDays = days * (consistency / 100);
  const total = amount * effectiveDays;

  return {
    amount: amount,
    unit: unit,
    days: days,
    effectiveDays: effectiveDays,
    total: total,
    consistency: consistency
  };
}

function calculateAllTimelines(amount, unit, consistency) {
  const periods = [30, 365, 1825, 3650];

  return periods.map(days => ({
    days,
    ...calculateProjection(amount, unit, days, consistency)
  }));
}

function getResultLabel(total, unit) {
  if (unit === "rupees") return formatMoney(total);
  return formatNumber(total) + " " + getUnitLabel(unit);
}

/* -------------------- MAIN SIMULATION -------------------- */

function runSimulation() {
  if (!state.selected) {
    showToast(t("noDecision"));
    return;
  }

  const amount = Number(ui.dailyValue.value);
  const consistency = Number(ui.consistency.value);
  const duration = Number(ui.duration.value);

  if (!Number.isFinite(amount) || amount <= 0) {
    showToast(t("invalid"));
    return;
  }

  state.amount = amount;
  state.consistency = consistency;
  state.duration = duration;

  const projection = calculateProjection(
    amount,
    state.unit,
    duration,
    consistency
  );

  const timelines = calculateAllTimelines(
    amount,
    state.unit,
    consistency
  );

  state.result = {
    name: state.selected === "custom"
      ? state.customName
      : t({
          saving: "save",
          learning: "learn",
          walking: "walk",
          reading: "read",
          screen: "screen",
          skill: "skill"
        }[state.selected]),
    amount,
    unit: state.unit,
    duration,
    consistency,
    projection,
    timelines
  };

  renderResults(state.result);

  ui.results.classList.add("visible");

  setTimeout(() => {
    ui.results.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }, 100);

  showToast(t("completed"));
}

/* -------------------- RENDER RESULTS -------------------- */

function renderResults(result) {
  if (!result) return;

  const projection = calculateProjection(
    result.amount,
    result.unit,
    result.duration,
    result.consistency
  );

  result.projection = projection;
  result.timelines = calculateAllTimelines(
    result.amount,
    result.unit,
    result.consistency
  );

  ui.mainResult.textContent = getResultLabel(
    projection.total,
    result.unit
  );

  ui.resultDescription.textContent =
    result.name + " — " + t("resultText");

  ui.resultTimeframe.textContent =
    getDurationLabel(result.duration);

  ui.resultConsistency.textContent =
    formatNumber(result.consistency) + "%";

  ui.resultDays.textContent =
    formatNumber(projection.effectiveDays);

  const labels = [
    t("firstMilestone"),
    t("oneYear"),
    t("longTerm"),
    t("extended")
  ];

  ui.timeline.innerHTML = result.timelines.map((item, index) => `
    <div class="timeline-item">
      <span class="timeline-dot"></span>
      <span class="timeline-period">${[
        "30 DAYS", "1 YEAR", "5 YEARS", "10 YEARS"
      ][index]}</span>
      <strong>${safeText(getResultLabel(item.total, result.unit))}</strong>
      <span>${labels[index]}</span>
    </div>
  `).join("");
}

/* -------------------- DECISION BATTLE -------------------- */

function comparePaths() {
  const nameA = ui.choiceOne.value.trim() || "Path A";
  const nameB = ui.choiceTwo.value.trim() || "Path B";

  const amountA = Number(ui.choiceOneAmount.value);
  const amountB = Number(ui.choiceTwoAmount.value);
  const days = Number(ui.comparisonDuration.value);

  if (
    !Number.isFinite(amountA) || amountA < 0 ||
    !Number.isFinite(amountB) || amountB < 0 ||
    (amountA === 0 && amountB === 0)
  ) {
    showToast(t("compareError"));
    return;
  }

  const resultA = amountA * days;
  const resultB = amountB * days;
  const difference = Math.abs(resultA - resultB);

  const format = value => formatMoney(value);

  ui.comparisonResults.innerHTML = `
    <div class="comparison-output">
      <div>
        <span>PATH A</span>
        <strong>${safeText(format(resultA))}</strong>
        <p>${safeText(nameA)}</p>
      </div>
      <div>
        <span>PATH B</span>
        <strong>${safeText(format(resultB))}</strong>
        <p>${safeText(nameB)}</p>
      </div>
    </div>
    <div class="settings-note" style="margin-top:14px">
      <span>↗</span>
      <p>
        Difference between the two paths:
        <strong>${safeText(format(difference))}</strong>
        over ${safeText(getDurationLabel(days))}.
        This assumes the same daily amount throughout.
      </p>
    </div>
  `;
}

/* -------------------- CHALLENGE MODE -------------------- */

function startChallenge(days) {
  const name = state.selected
    ? state.selected === "custom"
      ? state.customName
      : decisions[state.selected].name
    : "A new daily habit";

  const amount = state.amount || 1;
  const unit = state.unit || "minutes";
  const consistency = state.consistency;

  const outcome = calculateProjection(
    amount,
    unit,
    days,
    consistency
  );

  const label = getResultLabel(outcome.total, unit);

  ui.challengeResult.innerHTML = `
    <div class="settings-note">
      <span>✦</span>
      <p>
        <strong>${days}-Day Challenge Created!</strong><br>
        Your goal: ${safeText(name)}.<br>
        Daily commitment: ${safeText(String(amount))} ${safeText(getUnitLabel(unit))}.<br>
        Potential cumulative total: <strong>${safeText(label)}</strong>.<br>
        This is a planning target, not a guaranteed outcome.
      </p>
    </div>
  `;

  showToast(t("challenge"));
}

/* -------------------- SHARE MODAL -------------------- */

function openShareModal() {
  if (!state.result) {
    showToast(t("noDecision"));
    return;
  }

  ui.shareAmount.textContent = getResultLabel(
    state.result.projection.total,
    state.result.unit
  );

  ui.shareDecision.textContent =
    state.result.name + " · " + getDurationLabel(state.result.duration);

  ui.shareModal.classList.add("show");
}

function closeShareModal() {
  ui.shareModal.classList.remove("show");
}

/* -------------------- SHARE CARD IMAGE -------------------- */

function createShareCard() {
  if (!state.result) return null;

  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 630;

  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, 1200, 630);
  gradient.addColorStop(0, "#101c35");
  gradient.addColorStop(0.55, "#12162f");
  gradient.addColorStop(1, "#201640");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1200, 630);

  // Ripple rings
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(950, 310, 70 + i * 65, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(85,229,237,${0.22 - i * 0.025})`;
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  ctx.fillStyle = "#55e5ed";
  ctx.font = "bold 35px Arial";
  ctx.fillText("◉ THE RIPPLE EFFECT", 75, 100);

  ctx.fillStyle = "#aab8d0";
  ctx.font = "bold 22px Arial";
  ctx.fillText("MY POSSIBLE FUTURE", 80, 190);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 72px Arial";

  let amountText = getResultLabel(
    state.result.projection.total,
    state.result.unit
  );

  while (ctx.measureText(amountText).width > 800) {
    ctx.font = "bold 55px Arial";
    break;
  }

  ctx.fillText(amountText, 80, 300);

  ctx.fillStyle = "#b9c7df";
  ctx.font = "30px Arial";
  ctx.fillText(state.result.name.slice(0, 45), 80, 380);

  ctx.fillStyle = "#55e5ed";
  ctx.font = "bold 24px Arial";
  ctx.fillText(
    getDurationLabel(state.result.duration) +
    " · " + state.result.consistency + "% CONSISTENCY",
    80,
    455
  );

  ctx.fillStyle = "#8997b2";
  ctx.font = "20px Arial";
  ctx.fillText(
    "One Small Decision. A Thousand Possibilities.",
    80,
    550
  );

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 19px Arial";
  ctx.fillText("Created by Bidyut Kalita · bidyutscreations", 80, 595);

  return canvas;
}

function downloadCanvas(canvas) {
  if (!canvas) return;

  canvas.toBlob(blob => {
    if (!blob) {
      showToast("Unable to create image. Please try again.");
      return;
    }

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "the-ripple-effect-result.png";
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Your result card is ready!");
  }, "image/png");
}

function downloadResultCard() {
  downloadCanvas(createShareCard());
}

async function shareResult() {
  if (!state.result) {
    showToast(t("noDecision"));
    return;
  }

  const canvas = createShareCard();
  if (!canvas) return;

  canvas.toBlob(async blob => {
    if (!blob) return;

    const file = new File(
      [blob],
      "the-ripple-effect-result.png",
      { type: "image/png" }
    );

    const shareData = {
      title: "THE RIPPLE EFFECT",
      text: "One Small Decision. A Thousand Possibilities.",
      files: [file]
    };

    try {
      if (
        navigator.canShare &&
        navigator.canShare({ files: [file] }) &&
        navigator.share
      ) {
        await navigator.share(shareData);
      } else if (navigator.share) {
        await navigator.share({
          title: shareData.title,
          text: shareData.text
        });
      } else {
        showToast(t("shareError"));
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        showToast("Sharing could not be completed.");
      }
    }
  }, "image/png");
}

/* -------------------- RESET -------------------- */

function resetApp() {
  state.selected = null;
  state.amount = 50;
  state.unit = "rupees";
  state.consistency = 100;
  state.duration = 365;
  state.result = null;

  document.querySelectorAll(".decision-card").forEach(card => {
    card.classList.remove("active");
  });

  ui.customDecision.value = "";
  ui.customAmount.value = 30;
  ui.customUnit.value = "minutes";
  ui.duration.value = "365";
  ui.consistency.value = "100";
  ui.consistencyLabel.textContent = "100%";
  ui.results.classList.remove("visible");

  ui.comparisonResults.innerHTML = `
    <div class="comparison-placeholder">
      Your comparison will appear here.
      <span>Choose two paths to begin.</span>
    </div>
  `;

  ui.challengeResult.innerHTML = "";

  updateControls();
  showToast(t("reset"));

  $("simulator").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

/* -------------------- EVENT LISTENERS -------------------- */

function initialize() {

  // Select ready-made decisions
  document.querySelectorAll(".decision-card").forEach(card => {
    card.addEventListener("click", () => {
      selectDecision(card.dataset.decision);
    });
  });

  // Custom decision
  ui.customBtn.addEventListener("click", selectCustomDecision);

  // Daily amount
  ui.dailyValue.addEventListener("input", () => {
    state.amount = Number(ui.dailyValue.value);
    updateControls();
  });

  // Consistency
  ui.consistency.addEventListener("input", () => {
    state.consistency = Number(ui.consistency.value);
    ui.consistencyLabel.textContent = state.consistency + "%";
  });

  // Simulate
  ui.simulate.addEventListener("click", runSimulation);

  // Start button
  ui.start.addEventListener("click", () => {
    $("simulator").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  // Comparison
  ui.compare.addEventListener("click", comparePaths);

  // Challenges
  ui.challengeCards.forEach(card => {
    card.addEventListener("click", () => {
      startChallenge(Number(card.dataset.challenge));
    });
  });

  // Share
  ui.shareResult.addEventListener("click", openShareModal);
  ui.downloadResult.addEventListener("click", downloadResultCard);
  ui.closeShare.addEventListener("click", closeShareModal);
  ui.downloadCard.addEventListener("click", downloadResultCard);
  ui.nativeShare.addEventListener("click", shareResult);

  ui.shareModal.addEventListener("click", event => {
    if (event.target === ui.shareModal) closeShareModal();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeShareModal();
  });

  // Reset
  ui.reset.addEventListener("click", resetApp);

  // Back to top / simulator
  ui.backToTop.addEventListener("click", () => {
    $("simulator").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  // Language
  ui.language.addEventListener("change", event => {
    setLanguage(event.target.value);
  });

  // Keep settings in sync
  ui.duration.addEventListener("change", () => {
    state.duration = Number(ui.duration.value);
  });

  updateControls();
  setLanguage("en");
}

/* -------------------- START APPLICATION -------------------- */

document.addEventListener("DOMContentLoaded", initialize);

/* =========================================================
   END OF THE RIPPLE EFFECT
   Created by Bidyut Kalita
   © bidyutscreations
   ========================================================= */
