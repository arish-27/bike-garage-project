/**
 * Senthil Auto Works — Main Application Script
 * Handles UI rendering from config.js, GSAP ScrollTrigger + Lenis,
 * 4-scene scroll-scrubbed video hero, bilingual EN/TA toggle,
 * Open/Closed IST status badge, Problem Checker, Lightbox, FAQ, and WhatsApp Booking.
 */

(function () {
  "use strict";

  const CFG = window.SAW_CONFIG;
  if (!CFG) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentLang = "en";
  let activeServiceTab = CFG.services[0].id;
  let activeSymptomId = CFG.problemChecker[0].id;
  let currentHeroIndex = 0;
  let lenisInstance = null;
  let heroFallbackTimer = null;
  let bikeSlideIndex = 0;
  let bikeAutoTimer = null;
  let processAnimId = null;
  let processPaused = false;
  let processOffset = 0;

  // Bilingual UI dictionary for static labels
  const I18N = {
    en: {
      brandName: CFG.shop.name,
      brandSub: CFG.shop.tagline,
      navHome: "Home",
      navAbout: "About",
      navServices: "Services",
      navPackages: "Packages",
      navBikes: "Bikes",
      navProcess: "Process",
      navGallery: "Gallery",
      navFaq: "FAQ",
      navContact: "Contact",
      navBook: "Book Service",
      heroEyebrow: "SENTHIL AUTO WORKS",
      heroTagline: "Two-Stroke Specialist",
      heroBookBtn: "Book Service",
      heroServicesBtn: "View Services",
      aboutTag: "01 // THE GARAGE",
      aboutTitle: "Built on Honest Spanner Work",
      aboutLead: "Senthil Auto Works is a Two-Stroke Specialist and independent multi-brand two-wheeler workshop built for riders who care about how their machine runs.",
      aboutBody: "Senthil specialises in two-stroke bikes like the Yamaha RX100, while also servicing all four-stroke bikes including daily Splendor commuters, Royal Enfield, Yamaha R15, and KTM. Every bike gets the same patient inspection, right-sized tools, and straightforward advice.",
      aboutPillar1Title: "Proper Tools & Torque",
      aboutPillar1Desc: "Clean teardown, measured clearances, and no rounded bolts.",
      aboutPillar2Title: "No Hidden Surprises",
      aboutPillar2Desc: "Clear job card, upfront estimate, and old parts handed back.",
      promise1: "Honest diagnosis before quoting",
      promise2: "Customer approval before extra work",
      promise3: "Genuine / OEM-grade spares only",
      promise4: "Replaced parts returned on delivery",
      promise5: "Mandatory road test ride",
      aboutTimingsLabel: "TIMINGS:",
      servicesTag: "02 // WORKSHOP SERVICES",
      servicesTitle: "Complete Two-Wheeler Care",
      servicesDesc: "Select a bay category to view our repair and maintenance jobs.",
      sideTagLeft: "ENGINE & 2T TUNING",
      sideTagRight: "FORK, BRAKES & WIRING",
      backHome: "Back to Workshop",
      mapPrompt: "Find our service bay on Google Maps",
      mapBtn: "Open in Google Maps",
      footerRights: "All rights reserved.",
      tsTag: "TWO-STROKE SPECIALIST",
      tsTitle: "Two-Stroke Corner",
      tsDesc: "Dedicated mechanical care for Yamaha RX100 and classic two-stroke machines.",
      pkgBadge: "STANDARD WORKSHOP PACKAGE",
      pkgTitle: "Full Service Package",
      pkgBookBtn: "Book Full Service",
      pkgChecklistTitle: "11-Point Service Checklist",
      bikesTag: "03 // MACHINES WE WORK ON",
      bikesTitle: "Bikes We Service",
      bikesDesc: "From thumping classics and 2-strokes to liquid-cooled sport bikes and daily commuters.",
      orbitHub: "ALL BRANDS",
      processTag: "04 // HOW WE WORK",
      processTitle: "7-Step Workshop Process",
      processDesc: "Every bike follows a transparent workflow from drop-off to test ride.",
      checkerTag: "05 // DIAGNOSTIC HELPER",
      checkerTitle: "Bike Problem Checker",
      checkerDesc: "Pick a symptom your bike is showing to see common causes and the recommended service.",
      tipsTag: "06 // RIDER CARE",
      tipsTitle: "Maintenance Tips",
      whyTag: "07 // OUR STANDARD",
      whyTitle: "Why Choose Us",
      galleryTag: "08 // GARAGE GALLERY",
      galleryTitle: "Bikes & Workshop Bay",
      galleryDesc: "Click any card to inspect full size.",
      emergencyBadge: "ROADSIDE & PUNCTURE HELP",
      emergencyTitle: "Stuck With a Breakdown or Flat Tyre?",
      emergencyDesc: "Call us directly during workshop hours for nearby breakdown recovery or puncture assistance.",
      emergencyBtn: "Call Emergency Help",
      faqTag: "09 // QUESTIONS",
      faqTitle: "Frequently Asked Questions",
      bookTag: "10 // BOOK A BAY",
      bookTitle: "Book Your Bike Service",
      bookDesc: "Fill in your bike details below. Submitting validates your entry and opens WhatsApp with a pre-filled job card message for quick confirmation.",
      bh1Title: "Full Service Package",
      bh2Title: "Pickup Available",
      bh2Sub: "Select pickup in the form if needed",
      lblName: "Your Name *",
      lblPhone: "Phone / WhatsApp Number *",
      lblBike: "Bike Model *",
      lblReg: "Registration Number *",
      lblService: "Service Needed *",
      lblPickup: "Pickup Needed?",
      lblDate: "Preferred Date *",
      lblTime: "Preferred Time *",
      lblProblem: "Problem Description",
      btnSubmitBooking: "Send Booking via WhatsApp",
      footerTagline: "Two-Stroke Specialist — Multi-brand two-wheeler repair, periodic service, and classic RX100 restoration workshop.",
      footerContactTitle: "Contact & Timings",
      lblAddress: "Address:",
      lblPhoneLabel: "Phone:",
      lblTimings: "Timings:",
      footerMapTitle: "Workshop Location"
    },
    ta: {
      brandName: CFG.shop.nameTa,
      brandSub: CFG.shop.taglineTa,
      navHome: "முகப்பு",
      navAbout: "எங்களைப் பற்றி",
      navServices: "சேவைகள்",
      navPackages: "பேக்கேஜ்",
      navBikes: "பைக்குகள்",
      navProcess: "செயல்முறை",
      navGallery: "கேலரி",
      navFaq: "கேள்விகள்",
      navContact: "தொடர்பு",
      navBook: "முன்பதிவு",
      heroEyebrow: "செந்தில் ஆட்டோ ஒர்க்ஸ்",
      heroTagline: "2-ஸ்ட்ரோக் சிறப்பு நிபுணர்",
      heroBookBtn: "சர்வீஸ் முன்பதிவு",
      heroServicesBtn: "சேவைகளைப் பார்க்க",
      aboutTag: "01 // எங்கள் பணிமனை",
      aboutTitle: "நேர்மையான மெக்கானிக் பணி",
      aboutLead: "செந்தில் ஆட்டோ ஒர்க்ஸ் என்பது 2-ஸ்ட்ரோக் சிறப்பு நிபுணர் மற்றும் அனைத்து இருசக்கர வாகனங்களுக்கும் தரமான பழுதுபார்ப்பு வழங்கும் பணிமனை.",
      aboutBody: "Yamaha RX100 போன்ற 2-ஸ்ட்ரோக் பைக்குகளில் சிறப்பு நிபுணத்துவம் பெற்றதுடன், ஸ்பிளெண்டர், ராயல் என்ஃபீல்டு, R15 மற்றும் KTM போன்ற அனைத்து 4-ஸ்ட்ரோக் பைக்குகளுக்கும் ஒரே மாதிரியான கவனத்துடன் சோதனை செய்து சரிசெய்கிறோம்.",
      aboutPillar1Title: "சரியான கருவிகள்",
      aboutPillar1Desc: "சுத்தமான பிரிப்பு மற்றும் துல்லியமான அளவீடுகள்.",
      aboutPillar2Title: "மறைமுக கட்டணம் இல்லை",
      aboutPillar2Desc: "தெளிவான மதிப்பீடு மற்றும் பழைய பாகங்கள் ஒப்படைப்பு.",
      promise1: "மதிப்பீட்டிற்கு முன் நேர்மையான சோதனை",
      promise2: "கூடுதல் பணிக்கு வாடிக்கையாளர் அனுமதி",
      promise3: "தரமான / அசல் உதிரி பாகங்கள் மட்டும்",
      promise4: "மாற்றப்பட்ட பழைய பாகங்கள் திருப்பி அளிக்கப்படும்",
      promise5: "டெலிவரிக்கு முன் கட்டாய டெஸ்ட் ரைடு",
      aboutTimingsLabel: "நேரம்:",
      servicesTag: "02 // பணிமனை சேவைகள்",
      servicesTitle: "முழுமையான பைக் பராமரிப்பு",
      servicesDesc: "சேவைப் பிரிவைத் தேர்ந்தெடுத்து விவரங்களைப் பார்க்கவும்.",
      sideTagLeft: "இன்ஜின் & 2T டியூனிங்",
      sideTagRight: "ஃபோர்க், பிரேக் & வயரிங்",
      backHome: "பணிமனைக்குத் திரும்புக",
      mapPrompt: "எங்கள் பணிமனையை Google Maps-இல் காண்க",
      mapBtn: "Google Maps-இல் திறக்க",
      footerRights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
      tsTag: "2-ஸ்ட்ரோக் சிறப்பு நிபுணர்",
      tsTitle: "2-ஸ்ட்ரோக் கார்னர்",
      tsDesc: "Yamaha RX100 மற்றும் கிளாசிக் 2-ஸ்ட்ரோக் பைக்குகளுக்கான சிறப்பு மெக்கானிக்கல் பணிகள்.",
      pkgBadge: "சிறப்பு சர்வீஸ் பேக்கேஜ்",
      pkgTitle: "முழு சர்வீஸ் பேக்கேஜ்",
      pkgBookBtn: "முழு சர்வீஸ் முன்பதிவு",
      pkgChecklistTitle: "11-அம்ச சர்வீஸ் பட்டியல்",
      bikesTag: "03 // நாங்கள் பார்க்கும் பைக்குகள்",
      bikesTitle: "சர்வீஸ் செய்யப்படும் பைக்குகள்",
      bikesDesc: "கிளாசிக், 2-ஸ்ட்ரோக், ஸ்போர்ட்ஸ் மற்றும் தினசரி பைக்குகள் அனைத்தும்.",
      orbitHub: "அனைத்து பிராண்ட்",
      processTag: "04 // எங்கள் செயல்முறை",
      processTitle: "7-படி பணிமனை செயல்முறை",
      processDesc: "முன்பதிவு முதல் டெஸ்ட் ரைடு வரை தெளிவான நடைமுறை.",
      checkerTag: "05 // பழுது கண்டறிதல்",
      checkerTitle: "பைக் பிரச்சனை சோதனை",
      checkerDesc: "உங்கள் பைக்கின் அறிகுறியைத் தேர்ந்தெடுத்து காரணத்தையும் தீர்வையும் காணுங்கள்.",
      tipsTag: "06 // பராமரிப்பு குறிப்புகள்",
      tipsTitle: "பைக் பராமரிப்பு ஆலோசனைகள்",
      whyTag: "07 // எங்கள் தரம்",
      whyTitle: "ஏன் எங்களைத் தேர்ந்தெடுக்க வேண்டும்",
      galleryTag: "08 // புகைப்படங்கள்",
      galleryTitle: "பைக்குகள் & பணிமனை",
      galleryDesc: "பெரிதாகப் பார்க்க படத்தின் மீது கிளிக் செய்யவும்.",
      emergencyBadge: "அவசர சாலை & பஞ்சர் உதவி",
      emergencyTitle: "வழியில் பைக் நின்றுவிட்டதா அல்லது பஞ்சரா?",
      emergencyDesc: "வேலை நேரங்களில் அருகிலுள்ள அவசர உதவி மற்றும் பஞ்சர் பணிக்கு உடனே அழைக்கவும்.",
      emergencyBtn: "அவசர உதவிக்கு அழைக்க",
      faqTag: "09 // சந்தேகங்கள்",
      faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
      bookTag: "10 // முன்பதிவு",
      bookTitle: "உங்கள் பைக் சர்வீஸை முன்பதிவு செய்யுங்கள்",
      bookDesc: "கீழே உள்ள விவரங்களை நிரப்பவும். வாட்ஸ்அப் மூலம் உடனடி முன்பதிவு செய்தி அனுப்பப்படும்.",
      bh1Title: "முழு சர்வீஸ் பேக்கேஜ்",
      bh2Title: "பிக்-அப் வசதி உள்ளது",
      bh2Sub: "தேவைப்பட்டால் படிவத்தில் தேர்வு செய்யவும்",
      lblName: "உங்கள் பெயர் *",
      lblPhone: "தொலைபேசி / வாட்ஸ்அப் எண் *",
      lblBike: "பைக் மாடல் *",
      lblReg: "பதிவு எண் *",
      lblService: "தேவையான சேவை *",
      lblPickup: "பைக் பிக்-அப் தேவையா?",
      lblDate: "விரும்பும் தேதி *",
      lblTime: "விரும்பும் நேரம் *",
      lblProblem: "பிரச்சனை விவரம்",
      btnSubmitBooking: "வாட்ஸ்அப்பில் முன்பதிவு அனுப்பவும்",
      footerTagline: "2-ஸ்ட்ரோக் சிறப்பு நிபுணர் — அனைத்து இருசக்கர வாகன பழுதுபார்ப்பு, சர்வீஸ் மற்றும் கிளாசிக் RX100 மறுசீரமைப்பு மையம்.",
      footerContactTitle: "தொடர்பு & நேரம்",
      lblAddress: "முகவரி:",
      lblPhoneLabel: "தொலைபேசி:",
      lblTimings: "நேரம்:",
      footerMapTitle: "பணிமனை இருப்பிடம்"
    }
  };

  /* ========================================================================
     LOADER
     ======================================================================== */
  function hideLoader() {
    const loader = document.getElementById("saw-loader");
    if (!loader) return;
    const delay = prefersReducedMotion ? 100 : 700;
    setTimeout(() => {
      loader.classList.add("is-hidden");
    }, delay);
  }

  /* ========================================================================
     OPEN / CLOSED BADGE (IST)
     ======================================================================== */
  function updateOpenClosedBadge() {
    const badge = document.getElementById("shop-status-badge");
    if (!badge) return;
    const textEl = badge.querySelector(".status-text");

    // Compute current IST time regardless of user browser timezone
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const istDate = new Date(utcMs + 5.5 * 3600000);

    const day = istDate.getDay();
    const minutesNow = istDate.getHours() * 60 + istDate.getMinutes();
    const t = CFG.shop.timings;
    const openMins = t.openHour * 60 + t.openMinute;
    const closeMins = t.closeHour * 60 + t.closeMinute;

    const isClosedDay = t.closedDays.includes(day);
    const isOpen = !isClosedDay && minutesNow >= openMins && minutesNow < closeMins;

    badge.classList.toggle("is-open", isOpen);
    badge.classList.toggle("is-closed", !isOpen);

    if (currentLang === "ta") {
      textEl.textContent = isOpen ? "திறந்துள்ளது" : "மூடப்பட்டுள்ளது";
    } else {
      textEl.textContent = isOpen ? "OPEN NOW" : "CLOSED";
    }
  }

  /* ========================================================================
     HERO SCENES + SCROLLTRIGGER + LENIS
     ======================================================================== */
  function renderHeroScenes() {
    const container = document.getElementById("hero-scenes");
    if (!container) return;

    container.innerHTML = CFG.heroScenes
      .map((scene, idx) => {
        const caption = currentLang === "ta" ? scene.captionTa : scene.captionEn;
        return `
          <div class="hero-scene ${idx === 0 ? "is-active" : ""}" data-scene-idx="${idx}">
            <video src="${scene.videoSrc}" muted playsinline preload="auto" aria-hidden="true"></video>
            <div class="hero-scene-fallback">
              <div class="fallback-grid"></div>
              <div class="fallback-emblem">
                <span>${scene.code}</span>
                <small>Add ${scene.videoSrc} for background video</small>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // Detect missing videos, auto-advance on video end, and play active scene
    container.querySelectorAll(".hero-scene").forEach((el, idx) => {
      const video = el.querySelector("video");
      if (!video) return;
      const markFallback = () => {
        el.classList.add("is-fallback");
        if (idx === currentHeroIndex) scheduleFallbackAdvance();
      };
      const clearFallback = () => {
        el.classList.remove("is-fallback");
        if (idx === currentHeroIndex && !prefersReducedMotion) {
          video.play().catch(() => {});
        }
      };
      video.addEventListener("loadeddata", clearFallback);
      video.addEventListener("error", markFallback, true);
      video.addEventListener("ended", () => {
        if (idx === currentHeroIndex) {
          updateHeroCaption((currentHeroIndex + 1) % CFG.heroScenes.length);
        }
      });
      setTimeout(() => {
        if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE && video.readyState === 0) {
          markFallback();
        }
      }, 2500);
    });

    const prevBtn = document.getElementById("hero-prev");
    const nextBtn = document.getElementById("hero-next");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const prevIdx = (currentHeroIndex - 1 + CFG.heroScenes.length) % CFG.heroScenes.length;
        updateHeroCaption(prevIdx);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const nextIdx = (currentHeroIndex + 1) % CFG.heroScenes.length;
        updateHeroCaption(nextIdx);
      });
    }

    updateHeroCaption(0);
  }

  function scheduleFallbackAdvance() {
    clearTimeout(heroFallbackTimer);
    if (prefersReducedMotion) return;
    heroFallbackTimer = setTimeout(() => {
      updateHeroCaption((currentHeroIndex + 1) % CFG.heroScenes.length);
    }, 5000);
  }

  function updateHeroCaption(idx) {
    clearTimeout(heroFallbackTimer);
    currentHeroIndex = idx;
    const total = CFG.heroScenes.length;
    const scene = CFG.heroScenes[idx] || CFG.heroScenes[0];
    const titleEl = document.getElementById("hero-title");
    const subEl = document.getElementById("hero-subtitle");
    const codeEl = document.getElementById("hero-scene-code");
    const indexEl = document.getElementById("hero-scene-index");
    const totalEl = document.getElementById("hero-scene-total");
    const progressBar = document.getElementById("hero-progress-bar");

    if (titleEl) titleEl.textContent = currentLang === "ta" ? scene.captionTa : scene.captionEn;
    if (subEl) subEl.textContent = currentLang === "ta" ? scene.subTa : scene.subEn;
    if (codeEl) codeEl.textContent = scene.code;
    if (indexEl) indexEl.textContent = String(idx + 1).padStart(2, "0");
    if (totalEl) totalEl.textContent = String(total).padStart(2, "0");
    if (progressBar) progressBar.style.width = `${((idx + 1) / total) * 100}%`;

    document.querySelectorAll(".hero-scene").forEach((el, i) => {
      const active = i === idx;
      el.classList.toggle("is-active", active);
      const vid = el.querySelector("video");
      if (vid && !el.classList.contains("is-fallback")) {
        if (active && !prefersReducedMotion) {
          vid.currentTime = 0;
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      } else if (active && el.classList.contains("is-fallback")) {
        scheduleFallbackAdvance();
      }
    });
  }

  function initScrollAndAnimations() {
    if (typeof Lenis !== "undefined" && !prefersReducedMotion) {
      lenisInstance = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5
      });
      if (typeof ScrollTrigger !== "undefined") {
        lenisInstance.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => {
          lenisInstance.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      } else {
        function raf(time) {
          lenisInstance.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      }
    }

    // Smooth anchor navigation via Lenis
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        if (lenisInstance) {
          lenisInstance.scrollTo(target, { offset: -72 });
        } else {
          target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
      });
    });

    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    if (prefersReducedMotion) return;

    // Subtle section entrance reveals (guard missing .container)
    gsap.utils.toArray(".section").forEach((sec) => {
      const target = sec.querySelector(".container");
      if (!target) return;
      gsap.from(target, {
        y: 20,
        opacity: 0,
        duration: 0.55,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sec,
          start: "top 86%",
          once: true
        }
      });
    });
  }

  /* ========================================================================
     RENDER SECTIONS FROM CONFIG.JS
     ======================================================================== */
  function renderServices() {
    const tabsEl = document.getElementById("service-tabs");
    const panelEl = document.getElementById("service-panel-wrap");
    if (!tabsEl || !panelEl) return;

    const totalTabs = Math.max(1, CFG.services.length - 1);
    const getAngle = (i) => -78 + (i / totalTabs) * 156;
    const pillOffsets7 = [
      { tx: -295, ty: -52 },
      { tx: -268, ty: -155 },
      { tx: -175, ty: -226 },
      { tx: 0, ty: -268 },
      { tx: 175, ty: -226 },
      { tx: 268, ty: -155 },
      { tx: 295, ty: -52 }
    ];

    tabsEl.innerHTML = CFG.services
      .map((cat, idx) => {
        const label = currentLang === "ta" ? cat.labelTa : cat.labelEn;
        const active = cat.id === activeServiceTab;
        const angle = getAngle(idx);
        const rad = (angle - 90) * (Math.PI / 180);
        const preset = CFG.services.length === 7 ? pillOffsets7[idx] : null;
        const tx = preset ? preset.tx : Math.round(Math.cos(rad) * 305);
        const ty = preset ? preset.ty : Math.round(Math.sin(rad) * 260);
        const posStyle = window.innerWidth >= 820
          ? `style="transform: translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px));"`
          : "";
        return `
          <button type="button"
            class="service-tab-btn ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-tab-id="${cat.id}"
            ${posStyle}>
            ${label}
          </button>
        `;
      })
      .join("");

    const activeIndex = Math.max(0, CFG.services.findIndex((c) => c.id === activeServiceTab));
    const activeCat = CFG.services[activeIndex] || CFG.services[0];
    const gaugeStage = document.getElementById("speedo-gauge-stage");
    const needleEl = document.getElementById("service-speedo-needle");
    const arcEl = document.getElementById("svc-arc-active");
    const odoLabel = document.getElementById("speedo-odo-label");

    if (gaugeStage) {
      if (activeCat.id === "suspension") {
        gaugeStage.setAttribute("data-zone", "warning");
      } else if (activeCat.id === "electrical" || activeCat.id === "body") {
        gaugeStage.setAttribute("data-zone", "redline");
      } else {
        gaugeStage.removeAttribute("data-zone");
      }
    }

    if (needleEl) {
      needleEl.style.transform = `rotate(${getAngle(activeIndex)}deg)`;
    }
    if (arcEl) {
      const ratio = (activeIndex + 0.5) / CFG.services.length;
      arcEl.style.strokeDashoffset = String(Math.round(629 * (1 - ratio)));
    }
    if (odoLabel) {
      odoLabel.textContent = currentLang === "ta" ? activeCat.labelTa : activeCat.labelEn;
    }
    panelEl.innerHTML = `
      <ul class="service-points-list" role="tabpanel">
        ${activeCat.items
          .map((item) => {
            const name = currentLang === "ta" ? item.nameTa : item.nameEn;
            const bookLabel = currentLang === "ta" ? "முன்பதிவு" : "Book";
            return `
              <li class="service-point-item">
                <span class="service-point-name">${name}</span>
                <a href="booking.html?service=${encodeURIComponent(item.nameEn)}" class="job-book-link" data-book-service="${item.nameEn}">${bookLabel} &rarr;</a>
              </li>
            `;
          })
          .join("")}
      </ul>
    `;

    tabsEl.querySelectorAll(".service-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeServiceTab = btn.dataset.tabId;
        renderServices();
      });
    });
  }

  function renderTwoStrokeCorner() {
    const grid = document.getElementById("two-stroke-grid");
    if (!grid || !Array.isArray(CFG.twoStrokeCorner)) return;

    const bookLabel = currentLang === "ta" ? "முன்பதிவு" : "Book";
    grid.innerHTML = CFG.twoStrokeCorner
      .map((item, idx) => {
        const name = currentLang === "ta" ? item.nameTa : item.nameEn;
        const note = currentLang === "ta" ? item.noteTa : item.noteEn;
        return `
          <article class="ts-card">
            <div>
              <span class="ts-card-code">2T-${String(idx + 1).padStart(2, "0")}</span>
              <h3>${name}</h3>
              <p>${note}</p>
            </div>
            <div class="ts-card-foot">
              <a href="booking.html?service=${encodeURIComponent(item.serviceOption)}" class="job-book-link" data-book-service="${item.serviceOption}">${bookLabel} &rarr;</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderPackage() {
    const pkg = CFG.fullServicePackage;
    const titleEl = document.getElementById("pkg-title");
    const noteEl = document.getElementById("pkg-note");
    const listEl = document.getElementById("pkg-checklist");

    if (titleEl) {
      titleEl.textContent = currentLang === "ta"
        ? `${pkg.titleTa} - ${pkg.priceDisplay}`
        : `${pkg.titleEn} - ${pkg.priceDisplay}`;
    }
    if (noteEl) {
      noteEl.textContent = currentLang === "ta"
        ? "உதிரி பாகங்கள் மற்றும் ஆயில் கட்டணம் தனி"
        : "Spare parts and consumables extra";
    }

    const animTypes = ["slide-left", "fade-up", "scale-in", "slide-right", "skew-in", "drop-in"];
    const jawLeftSvg = `<svg class="spanner-jaw spanner-jaw-left" viewBox="0 0 28 46" aria-hidden="true"><path d="M 28 8 L 20 8 C 12 1 2 6 2 16 L 13 18 L 13 28 L 2 30 C 2 40 12 45 20 38 L 28 38 Z" fill="rgba(43, 18, 76, 0.9)" stroke="#DFB6B2" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
    const jawRightSvg = `<svg class="spanner-jaw spanner-jaw-right" viewBox="0 0 28 46" aria-hidden="true"><path d="M 0 8 L 8 8 C 16 1 26 6 26 16 L 15 18 L 15 28 L 26 30 C 26 40 16 45 8 38 L 0 38 Z" fill="rgba(43, 18, 76, 0.9)" stroke="#DFB6B2" stroke-width="1.8" stroke-linejoin="round"/></svg>`;

    if (listEl) {
      listEl.innerHTML = pkg.checklist
        .map((item, idx) => {
          const text = currentLang === "ta" ? item.ta : item.en;
          const anim = animTypes[idx % animTypes.length];
          const revealedClass = prefersReducedMotion ? "is-revealed" : "";
          return `
            <li class="pkg-sync-item ${revealedClass}" data-anim="${anim}" data-idx="${idx}">
              ${jawLeftSvg}
              <span class="spanner-shaft">
                <svg class="spanner-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                <span>${text}</span>
              </span>
              ${jawRightSvg}
            </li>
          `;
        })
        .join("");
    }
  }

  function initServiceVideoSync() {
    const video = document.getElementById("service-video");
    if (!video || prefersReducedMotion) return;

    let lastTime = 0;
    const revealAllFallback = () => {
      document.querySelectorAll("#pkg-checklist .pkg-sync-item").forEach((el) => {
        el.classList.add("is-revealed");
      });
    };

    video.addEventListener("error", revealAllFallback);

    video.addEventListener("timeupdate", () => {
      const items = document.querySelectorAll("#pkg-checklist .pkg-sync-item");
      const total = items.length;
      if (!total || !video.duration || isNaN(video.duration)) return;

      // Reset all items when video loops back to start
      if (video.currentTime < lastTime - 0.5) {
        items.forEach((el) => el.classList.remove("is-revealed"));
      }
      lastTime = video.currentTime;

      // Reveal items one by one across 90% of video duration
      const progress = Math.min(1, video.currentTime / (video.duration * 0.9));
      const revealCount = Math.floor(progress * (total + 0.5));
      items.forEach((el, idx) => {
        if (idx < revealCount) {
          el.classList.add("is-revealed");
        }
      });
    });

    video.play().catch(() => {});
  }

  function renderBrandOrbit() {
    const track = document.getElementById("brand-marquee-track");
    if (!track || !Array.isArray(CFG.brandLogos)) return;

    const items = [...CFG.brandLogos, ...CFG.brandLogos];
    track.innerHTML = items
      .map((brand) => `
        <a href="booking.html?bike=${encodeURIComponent(brand.name)}" class="brand-marquee-pill" data-book-bike="${brand.name}" title="${brand.name}">
          <img src="${brand.logo}" alt="${brand.name} logo" loading="lazy">
        </a>
      `)
      .join("");
  }

  function updateBikeSlider(idx) {
    const track = document.getElementById("bikes-track");
    const dotsWrap = document.getElementById("bikes-dots");
    const indexEl = document.getElementById("bike-slide-index");
    const progressBar = document.getElementById("bikes-progress-bar");
    if (!track) return;

    const total = CFG.bikes.length;
    if (idx >= total) idx = 0;
    if (idx < 0) idx = total - 1;
    bikeSlideIndex = idx;

    track.style.transform = `translateX(-${bikeSlideIndex * 100}%)`;

    if (indexEl) indexEl.textContent = String(bikeSlideIndex + 1).padStart(2, "0");
    if (progressBar) progressBar.style.width = `${((bikeSlideIndex + 1) / total) * 100}%`;

    if (dotsWrap) {
      dotsWrap.querySelectorAll(".slider-dot").forEach((d, i) => {
        d.classList.toggle("is-active", i === bikeSlideIndex);
      });
    }
  }

  function startBikeAutoSlide() {
    clearInterval(bikeAutoTimer);
    bikeAutoTimer = setInterval(() => {
      updateBikeSlider(bikeSlideIndex + 1);
    }, 3500);
  }

  function renderBikes() {
    const track = document.getElementById("bikes-track");
    const dotsWrap = document.getElementById("bikes-dots");
    if (!track) return;

    track.innerHTML = CFG.bikes
      .map((bike) => {
        const sub = currentLang === "ta" ? bike.subtitleTa : bike.subtitleEn;
        const jobs = currentLang === "ta" ? bike.jobsTa : bike.jobsEn;
        const bookText = currentLang === "ta" ? "சர்வீஸ் முன்பதிவு" : "Book for this bike";
        const specsHtml = Array.isArray(bike.specs)
          ? `<div class="bike-specs-row">${bike.specs.map((s) => `<span class="bike-spec-pill">${s}</span>`).join("")}</div>`
          : "";

        return `
          <div class="bike-full-slide">
            <img src="${bike.image}" alt="${bike.alt}" loading="lazy">
            <div class="bike-full-overlay">
              <h3>${bike.name}</h3>
              <p class="bike-sub">${sub}</p>
              ${specsHtml}
              <ul class="bike-full-jobs">
                ${jobs.map((j) => `<li>${j}</li>`).join("")}
              </ul>
              <a href="booking.html?bike=${encodeURIComponent(bike.name)}" class="btn btn-primary" data-book-bike="${bike.name}">${bookText}</a>
            </div>
          </div>
        `;
      })
      .join("");

    if (dotsWrap) {
      dotsWrap.innerHTML = CFG.bikes
        .map((bike, i) => `<button type="button" class="slider-dot ${i === 0 ? "is-active" : ""}" data-slide-idx="${i}" aria-label="Show ${bike.name}"></button>`)
        .join("");
      dotsWrap.querySelectorAll(".slider-dot").forEach((dot) => {
        dot.addEventListener("click", () => {
          updateBikeSlider(Number(dot.dataset.slideIdx));
          startBikeAutoSlide();
        });
      });
    }

    updateBikeSlider(bikeSlideIndex);
    startBikeAutoSlide();
  }

  function initBikeSliderControls() {
    const prev = document.getElementById("bikes-prev");
    const next = document.getElementById("bikes-next");

    if (prev) {
      prev.addEventListener("click", () => {
        updateBikeSlider(bikeSlideIndex - 1);
        startBikeAutoSlide();
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        updateBikeSlider(bikeSlideIndex + 1);
        startBikeAutoSlide();
      });
    }
  }

  function renderProcess() {
    const track = document.getElementById("process-track");
    if (!track) return;

    // Static wrapped layout when reduced motion is enabled; duplicated sets for seamless loop otherwise
    const sets = prefersReducedMotion
      ? CFG.processSteps
      : [...CFG.processSteps, ...CFG.processSteps, ...CFG.processSteps];

    track.innerHTML = sets
      .map((s) => {
        const title = currentLang === "ta" ? s.titleTa : s.titleEn;
        const desc = currentLang === "ta" ? s.descTa : s.descEn;
        return `
          <li class="process-step">
            <div class="process-tyre-wrap">
              <img class="process-tyre-img" src="assets/tyre.png?v=3" alt="" aria-hidden="true">
              <div class="process-info">
                <span class="process-num">${s.step}</span>
                <h3>${title}</h3>
                <p>${desc}</p>
              </div>
            </div>
          </li>
        `;
      })
      .join("");
  }

  function initProcessMarquee() {
    if (prefersReducedMotion) return;
    const viewport = document.getElementById("process-marquee-viewport");
    const track = document.getElementById("process-track");
    if (!viewport || !track) return;

    const pause = () => { processPaused = true; };
    const resume = () => { processPaused = false; };

    viewport.addEventListener("mouseenter", pause);
    viewport.addEventListener("mouseleave", resume);
    viewport.addEventListener("touchstart", pause, { passive: true });
    viewport.addEventListener("touchend", resume, { passive: true });
    viewport.addEventListener("touchcancel", resume, { passive: true });

    let lastTs = null;
    const speedPxPerSec = 60;

    function tick(ts) {
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      const setWidth = track.scrollWidth / 3;
      if (setWidth > 0 && !processPaused) {
        processOffset = (processOffset + speedPxPerSec * dt) % setWidth;
        // Move left-to-right seamlessly
        const x = processOffset - setWidth;
        track.style.transform = `translate3d(${x}px, 0, 0)`;

        // Match clockwise tyre rotation to exact linear distance: 1 turn = pi * diameter
        const sampleTyre = track.querySelector(".process-tyre-img");
        const diameter = sampleTyre ? sampleTyre.offsetWidth : 120;
        if (diameter > 0) {
          const circumference = Math.PI * diameter;
          const angleDeg = (processOffset / circumference) * 360;
          track.querySelectorAll(".process-tyre-img").forEach((img) => {
            img.style.transform = `rotate(${angleDeg}deg)`;
          });
        }
      }
      processAnimId = requestAnimationFrame(tick);
    }

    if (processAnimId) cancelAnimationFrame(processAnimId);
    processAnimId = requestAnimationFrame(tick);
  }

  function renderProblemChecker() {
    const btnsEl = document.getElementById("symptom-buttons");
    const cardEl = document.getElementById("diagnosis-card");
    if (!btnsEl || !cardEl) return;

    btnsEl.innerHTML = CFG.problemChecker
      .map((item) => {
        const label = currentLang === "ta" ? item.symptomTa : item.symptomEn;
        const active = item.id === activeSymptomId;
        return `
          <button type="button"
            class="symptom-btn ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-symptom-id="${item.id}">
            ${label}
          </button>
        `;
      })
      .join("");

    const active = CFG.problemChecker.find((p) => p.id === activeSymptomId) || CFG.problemChecker[0];
    const title = currentLang === "ta" ? active.symptomTa : active.symptomEn;
    const causes = currentLang === "ta" ? active.causesTa : active.causesEn;
    const recService = currentLang === "ta" ? active.serviceTa : active.serviceEn;
    const diagLabel = currentLang === "ta" ? "சாத்தியமான காரணங்கள்" : "POSSIBLE CAUSES";
    const recLabel = currentLang === "ta" ? "பரிந்துரைக்கப்படும் சேவை:" : "Recommended Service:";
    const btnLabel = currentLang === "ta" ? "முன்பதிவு செய்க" : "Book Checkup";

    cardEl.innerHTML = `
      <span class="diag-label">${diagLabel}</span>
      <h3>${title}</h3>
      <ul class="diag-causes">
        ${causes.map((c) => `<li>${c}</li>`).join("")}
      </ul>
      <div class="diag-action">
        <div>
          <span>${recLabel}</span>
          <strong>${recService}</strong>
        </div>
        <a href="booking.html?problem=${encodeURIComponent(title)}" class="btn btn-primary btn-sm" data-book-problem="${title}">${btnLabel}</a>
      </div>
    `;

    btnsEl.querySelectorAll(".symptom-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSymptomId = btn.dataset.symptomId;
        renderProblemChecker();
      });
    });
  }

  function renderTipsAndWhy() {
    const tipsEl = document.getElementById("tips-list");
    const whyEl = document.getElementById("why-grid");

    if (tipsEl) {
      tipsEl.innerHTML = CFG.maintenanceTips
        .map((t, idx) => {
          const title = currentLang === "ta" ? t.titleTa : t.titleEn;
          const tip = currentLang === "ta" ? t.tipTa : t.tipEn;
          return `
            <article class="tip-card ${prefersReducedMotion ? "is-inview" : ""}" style="transition-delay: ${idx * 70}ms;">
              <div class="tip-thumb">
                <img src="${t.image}" alt="${title}" loading="lazy">
              </div>
              <div class="tip-body">
                <div class="tip-head">
                  <h3>${title}</h3>
                  <span class="tip-interval">${t.interval}</span>
                </div>
                <p>${tip}</p>
              </div>
            </article>
          `;
        })
        .join("");
    }

    if (whyEl) {
      whyEl.innerHTML = CFG.whyChooseUs
        .map((w, idx) => {
          const title = currentLang === "ta" ? w.titleTa : w.titleEn;
          const desc = currentLang === "ta" ? w.descTa : w.descEn;
          return `
            <article class="why-card ${prefersReducedMotion ? "is-inview" : ""}" style="transition-delay: ${idx * 70}ms;">
              <div class="why-thumb">
                <img src="${w.image}" alt="${title}" loading="lazy">
                <span class="why-code">${w.code}</span>
              </div>
              <div class="why-body">
                <h3>${title}</h3>
                <p>${desc}</p>
              </div>
            </article>
          `;
        })
        .join("");
    }

    if (!prefersReducedMotion && "IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll("#tips .tip-card, #tips .why-card").forEach((el) => obs.observe(el));
    } else {
      document.querySelectorAll("#tips .tip-card, #tips .why-card").forEach((el) => el.classList.add("is-inview"));
    }
  }

  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    grid.innerHTML = CFG.gallery
      .map((item, idx) => {
        const inner = item.src && !item.isPlaceholder
          ? `<img src="${item.src}" alt="${item.caption}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=\\'bike-placeholder\\'><span>${item.title}</span><small>Workshop Photo Placeholder</small></div>'">`
          : `<div class="bike-placeholder"><span>${item.title}</span><small>Workshop Photo Placeholder</small></div>`;

        return `
          <button type="button" class="gallery-item" data-gallery-idx="${idx}" aria-label="View ${item.title}">
            ${inner}
            <span class="gallery-caption">${item.title}</span>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll(".gallery-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.galleryIdx);
        openLightbox(CFG.gallery[idx]);
      });
    });
  }

  function openLightbox(item) {
    const lb = document.getElementById("lightbox");
    const media = document.getElementById("lightbox-media");
    const cap = document.getElementById("lightbox-caption");
    if (!lb || !media || !cap || !item) return;

    if (item.src && !item.isPlaceholder) {
      media.innerHTML = `<img src="${item.src}" alt="${item.caption}">`;
    } else {
      media.innerHTML = `<div class="bike-placeholder" style="min-height:280px;border-radius:4px;"><span>${item.title}</span><small>Replace with workshop photo in config.js</small></div>`;
    }
    cap.textContent = item.caption;
    lb.hidden = false;
  }

  function initLightbox() {
    const lb = document.getElementById("lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    if (!lb || !closeBtn) return;

    const close = () => { lb.hidden = true; };
    closeBtn.addEventListener("click", close);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lb.hidden) close();
    });
  }

  function renderFaqs() {
    const list = document.getElementById("faq-list");
    if (!list) return;

    list.innerHTML = CFG.faqs
      .map((f, idx) => {
        const q = currentLang === "ta" ? f.qTa : f.qEn;
        const a = currentLang === "ta" ? f.aTa : f.aEn;
        return `
          <div class="faq-item">
            <button type="button" class="faq-btn" aria-expanded="false" aria-controls="faq-panel-${idx}">
              <span>${q}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div id="faq-panel-${idx}" class="faq-panel" hidden>
              <p>${a}</p>
            </div>
          </div>
        `;
      })
      .join("");

    list.querySelectorAll(".faq-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        const panel = document.getElementById(btn.getAttribute("aria-controls"));
        if (panel) panel.hidden = expanded;
      });
    });
  }

  function renderContactAndFooter() {
    const s = CFG.shop;
    const addr = currentLang === "ta"
      ? `${s.address.line1Ta}, ${s.address.line2Ta}`
      : `${s.address.line1}, ${s.address.line2}, ${s.address.state}`;
    const timings = currentLang === "ta" ? s.timings.displayTa : s.timings.displayEn;

    const aboutTimings = document.getElementById("about-timings-text");
    if (aboutTimings) aboutTimings.textContent = timings;

    const addrEl = document.getElementById("footer-address");
    if (addrEl) addrEl.textContent = addr;

    const phoneEl = document.getElementById("footer-phone");
    if (phoneEl) {
      phoneEl.textContent = s.phoneDisplay;
      phoneEl.href = `tel:+${s.phoneRaw}`;
    }

    const timingsEl = document.getElementById("footer-timings");
    if (timingsEl) timingsEl.textContent = timings;

    const emgBtn = document.getElementById("emergency-call-btn");
    const emgNum = document.getElementById("emergency-phone-display");
    if (emgBtn) emgBtn.href = `tel:+${s.emergencyPhoneRaw}`;
    if (emgNum) emgNum.textContent = s.emergencyPhoneDisplay;

    const floatCall = document.getElementById("float-call");
    const floatWa = document.getElementById("float-wa");
    if (floatCall) floatCall.href = `tel:+${s.phoneRaw}`;
    if (floatWa) floatWa.href = `https://wa.me/${s.whatsappNumber}`;

    const socialsEl = document.getElementById("footer-socials");
    if (socialsEl) {
      socialsEl.innerHTML = Object.entries(s.social)
        .filter(([, url]) => Boolean(url))
        .map(([name, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer" class="social-link">${name.toUpperCase()}</a>`)
        .join("");
    }

    const mapBox = document.getElementById("footer-map-box");
    if (mapBox) {
      if (s.address.mapEmbedUrl) {
        mapBox.innerHTML = `<iframe title="Senthil Auto Works Map" src="${s.address.mapEmbedUrl}" width="100%" height="180" style="border:0;" loading="lazy"></iframe>`;
      } else {
        const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.address.mapQuery)}`;
        const dict = I18N[currentLang] || I18N.en;
        mapBox.innerHTML = `
          <div class="map-placeholder">
            <p>${dict.mapPrompt}</p>
            <a href="${mapsLink}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${dict.mapBtn}</a>
          </div>
        `;
      }
    }

    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const creditsEl = document.getElementById("credits-summary");
    if (creditsEl && Array.isArray(CFG.imageCredits)) {
      creditsEl.innerHTML = CFG.imageCredits
        .map((c) => `${c.bike}: <a href="${c.url}" target="_blank" rel="noopener noreferrer">${c.author}</a> (${c.licence})`)
        .join(" &bull; ") + " &mdash; See <code>credits.txt</code> for full details.";
    }
  }

  /* ========================================================================
     BOOKING FORM VALIDATION & WHATSAPP REDIRECT
     ======================================================================== */
  function initBookingForm() {
    const form = document.getElementById("booking-form");
    if (!form) return;

    // Set min date to today
    const dateInput = document.getElementById("bf-date");
    if (dateInput) {
      dateInput.min = new Date().toISOString().split("T")[0];
    }

    // Pre-fill from URL query parameters (?service=...&bike=...)
    const params = new URLSearchParams(window.location.search);
    const qService = params.get("service");
    const qBike = params.get("bike");
    if (qService) {
      const svcSelect = document.getElementById("bf-service");
      if (svcSelect) {
        const match = Array.from(svcSelect.options).find((o) => o.value.toLowerCase().includes(qService.toLowerCase()));
        if (match) svcSelect.value = match.value;
        else {
          const opt = new Option(qService, qService, true, true);
          svcSelect.add(opt);
        }
      }
    }
    if (qBike) {
      const bikeInput = document.getElementById("bf-bike");
      if (bikeInput) bikeInput.value = qBike;
    }

    // Delegate quick pre-fill links
    document.addEventListener("click", (e) => {
      const svcTrigger = e.target.closest("[data-book-service]");
      if (svcTrigger) {
        const svcSelect = document.getElementById("bf-service");
        if (svcSelect) {
          const val = svcTrigger.getAttribute("data-book-service");
          const match = Array.from(svcSelect.options).find((o) => o.value.toLowerCase().includes(val.toLowerCase()));
          if (match) svcSelect.value = match.value;
          else {
            const opt = new Option(val, val, true, true);
            svcSelect.add(opt);
          }
        }
      }

      const bikeTrigger = e.target.closest("[data-book-bike]");
      if (bikeTrigger) {
        const bikeInput = document.getElementById("bf-bike");
        if (bikeInput) bikeInput.value = bikeTrigger.getAttribute("data-book-bike");
      }

      const probTrigger = e.target.closest("[data-book-problem]");
      if (probTrigger) {
        const probInput = document.getElementById("bf-problem");
        if (probInput) probInput.value = `Symptom: ${probTrigger.getAttribute("data-book-problem")}`;
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;

      const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
        if (msg) valid = false;
      };

      const name = form.name.value.trim();
      const phone = form.phone.value.trim().replace(/\s+/g, "");
      const bike = form.bike.value.trim();
      const reg = form.reg.value.trim().toUpperCase();
      const service = form.service.value;
      const date = form.date.value;
      const time = form.time.value;
      const pickup = form.pickup.value;
      const problem = form.problem.value.trim();

      setErr("err-name", name.length < 2 ? "Please enter your name." : "");
      setErr("err-phone", !/^\+?\d{10,13}$/.test(phone) ? "Enter a valid 10-digit phone number." : "");
      setErr("err-bike", bike.length < 2 ? "Enter your bike model." : "");
      setErr("err-reg", reg.length < 4 ? "Enter registration number (e.g. TN 01 AB 1234)." : "");
      setErr("err-service", !service ? "Please select a service." : "");
      setErr("err-date", !date ? "Select preferred date." : "");
      setErr("err-time", !time ? "Select a time slot." : "");

      if (!valid) return;

      const lines = [
        `*Service Booking — ${CFG.shop.name}*`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Bike: ${bike}`,
        `Reg No: ${reg}`,
        `Service: ${service}`,
        `Date: ${date}`,
        `Time Slot: ${time}`,
        `Pickup: ${pickup}`,
        problem ? `Problem: ${problem}` : ""
      ].filter(Boolean);

      const waUrl = `https://wa.me/${CFG.shop.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }

  /* ========================================================================
     LANGUAGE TOGGLE & NAVIGATION
     ======================================================================== */
  function applyLanguage(lang) {
    currentLang = lang;
    try {
      localStorage.setItem("saw_lang", lang);
    } catch (_) {}
    document.documentElement.lang = lang === "ta" ? "ta" : "en";

    const dict = I18N[lang] || I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll(".lang-opt").forEach((opt) => {
      opt.classList.toggle("active", opt.dataset.lang === lang);
    });

    updateOpenClosedBadge();
    updateHeroCaption(currentHeroIndex);
    renderServices();
    renderPackage();
    renderBikes();
    renderProcess();
    renderTipsAndWhy();
    renderContactAndFooter();
  }

  function initNavAndExtras() {
    // Wrap each navbar topic link in the double-ended open-jaw spanner frame
    const navJawL = `<svg class="nav-spanner-jaw" viewBox="0 0 28 46" aria-hidden="true"><path d="M 28 8 L 20 8 C 12 1 2 6 2 16 L 13 18 L 13 28 L 2 30 C 2 40 12 45 20 38 L 28 38 Z" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
    const navJawR = `<svg class="nav-spanner-jaw" viewBox="0 0 28 46" aria-hidden="true"><path d="M 0 8 L 8 8 C 16 1 26 6 26 16 L 15 18 L 15 28 L 26 30 C 26 40 16 45 8 38 L 0 38 Z" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
    document.querySelectorAll(".nav-links a").forEach((link) => {
      const i18nKey = link.getAttribute("data-i18n");
      const text = link.textContent;
      if (i18nKey) link.removeAttribute("data-i18n");
      link.innerHTML = `${navJawL}<span class="nav-spanner-shaft"${i18nKey ? ` data-i18n="${i18nKey}"` : ""}>${text}</span>${navJawR}`;
    });

    const toggle = document.getElementById("nav-toggle");
    const nav = document.getElementById("primary-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLanguage(currentLang === "en" ? "ta" : "en");
      });
    }

    const topBtn = document.getElementById("back-to-top");
    if (topBtn) {
      window.addEventListener("scroll", () => {
        topBtn.hidden = window.scrollY < 450;
      }, { passive: true });
      topBtn.addEventListener("click", () => {
        if (lenisInstance) {
          lenisInstance.scrollTo(0);
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
      });
    }
  }

  /* ========================================================================
     INIT
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeroScenes();
    renderBrandOrbit();
    initBikeSliderControls();
    initServiceVideoSync();
    initBookingForm();
    initNavAndExtras();
    let savedLang = "en";
    try {
      const stored = localStorage.getItem("saw_lang");
      if (stored === "ta" || stored === "en") savedLang = stored;
    } catch (_) {}
    applyLanguage(savedLang);
    initProcessMarquee();
    initScrollAndAnimations();
    hideLoader();
    setInterval(updateOpenClosedBadge, 60000);
  });
})();
