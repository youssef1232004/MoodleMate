(function () {
  const RELEASE_API = "https://api.github.com/repos/youssef1232004/MoodleMate/releases/latest";

  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Hero Interactive App Showcase Slider (5 real app screenshots)
  const slides = [
    {
      src: "assets/screenshots/01_main_dashboard.png",
      title: "الشاشة الرئيسية والبحث في المقررات",
    },
    {
      src: "assets/screenshots/02_exam_form.png",
      title: "إعداد ورفع الامتحان",
    },
    {
      src: "assets/screenshots/03_question_bank.png",
      title: "إدارة بنك الأسئلة",
    },
    {
      src: "assets/screenshots/04_aiken_preview.png",
      title: "فحص وتصحيح الأسئلة بالذكاء الاصطناعي",
    },
    {
      src: "assets/screenshots/05_user_guide.png",
      title: "دليل الاستخدام المدمج",
    },
  ];

  const heroSlideImg = document.getElementById("hero-slide-img");
  const heroSlideTitle = document.getElementById("hero-slide-title");
  const heroSlideCounter = document.getElementById("hero-slide-counter");
  const heroPrevBtn = document.getElementById("hero-prev-btn");
  const heroNextBtn = document.getElementById("hero-next-btn");
  const heroZoomBtn = document.getElementById("hero-zoom-btn");
  const sliderDots = document.querySelectorAll(".slider-dot");
  let activeSlideIdx = 0;

  function renderSlide(idx) {
    const total = slides.length;
    activeSlideIdx = ((idx % total) + total) % total;
    const slide = slides[activeSlideIdx];
    if (heroSlideImg) {
      heroSlideImg.src = slide.src;
      heroSlideImg.alt = slide.title;
      heroSlideImg.setAttribute("data-title", slide.title);
    }
    if (heroSlideTitle) heroSlideTitle.textContent = slide.title;
    if (heroSlideCounter) heroSlideCounter.textContent = `${activeSlideIdx + 1} / ${total}`;
    sliderDots.forEach((dot, i) => {
      const isAct = i === activeSlideIdx;
      dot.classList.toggle("active", isAct);
      dot.setAttribute("aria-selected", String(isAct));
    });
  }

  sliderDots.forEach((dot) => {
    dot.addEventListener("click", () => renderSlide(Number(dot.dataset.index || 0)));
  });
  if (heroPrevBtn) heroPrevBtn.addEventListener("click", () => renderSlide(activeSlideIdx - 1));
  if (heroNextBtn) heroNextBtn.addEventListener("click", () => renderSlide(activeSlideIdx + 1));

  // 3. Stitch-Style Lightbox Zoom Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, title) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    if (lightboxTitle) {
      lightboxTitle.textContent = title || "معاينة شاشة البرنامج";
    }
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (heroSlideImg) {
    heroSlideImg.addEventListener("click", () => {
      const slide = slides[activeSlideIdx] || slides[0];
      openLightbox(slide.src, slide.title);
    });
  }

  if (heroZoomBtn) {
    heroZoomBtn.addEventListener("click", () => {
      const slide = slides[activeSlideIdx] || slides[0];
      openLightbox(slide.src, slide.title);
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 4. FAQ Accordion
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("open");
        const qBtn = el.querySelector(".faq-q");
        if (qBtn) qBtn.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 5. Share / Copy Link + Toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  document.querySelectorAll(".share-trigger").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const shareUrl = window.location.href;
      const shareData = {
        title: "MoodleMate — ارفع امتحاناتك على Moodle في دقائق",
        text: "جرّب MoodleMate لرفع امتحانات منصة جامعة أسوان وإدارة بنك الأسئلة بضغطة زر — امتحانين مجاناً:",
        url: shareUrl,
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (_) {
          // User canceled native share
        }
      }
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("تم نسخ رابط الموقع — يمكنك مشاركته الآن!");
      } catch (_) {
        showToast("انسخ الرابط من شريط العنوان لمشاركته.");
      }
    });
  });

  // 6. Auto-sync Latest Release Version & Direct Installer Link silently
  fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || !data.tag_name) return;
      const ver = data.tag_name.startsWith("v") ? data.tag_name : "v" + data.tag_name;
      const navVer = document.getElementById("nav-version");
      if (navVer) navVer.textContent = ver;

      const exeAsset = (data.assets || []).find(
        (a) => a.name && a.name.toLowerCase().endsWith(".exe") && a.browser_download_url
      );
      if (exeAsset) {
        document.querySelectorAll(".download-link").forEach((link) => {
          link.setAttribute("href", exeAsset.browser_download_url);
        });
        const sizeMB = Math.round(exeAsset.size / (1024 * 1024));
        const meta = document.getElementById("hero-file-meta");
        if (meta && sizeMB > 0) {
          meta.textContent = `يعمل على Windows 10 و 11 • حجم خفيف ${sizeMB} MB`;
        }
      }
    })
    .catch(() => {
      // Keep default installer link silently
    });
})();
