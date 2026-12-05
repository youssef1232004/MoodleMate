(function () {
  const RELEASE_API = "https://api.github.com/repos/youssef1232004/MoodleMate/releases/latest";

  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // 2. Interactive Screenshot Gallery
  const slides = [
    {
      src: "assets/screenshots/01_main_dashboard.png",
      title: "الشاشة الرئيسية — تسجيل الدخول والبحث في المقررات",
      caption: "تسجيل دخول ناجح، بحث سريع في المقررات بالاسم الكامل، وأزرار وصول فوري إلى «امتحانات هذه المادة» و«بنك أسئلة هذه المادة».",
    },
    {
      src: "assets/screenshots/02_exam_form.png",
      title: "إعداد ورفع الامتحان — المواعيد والدرجات والترتيب العشوائي",
      caption: "ضبط المواعيد والمدة والدرجات والترتيب العشوائي من شاشة واحدة، مع شريط متابعة واضح لخطوات الرفع.",
    },
    {
      src: "assets/screenshots/03_question_bank.png",
      title: "إدارة بنك الأسئلة — التصفية، المكرر، المعاينة والتصدير",
      caption: "تصفية الأسئلة حسب النوع (اختيار من متعدد أو صح وخطأ)، كشف وحذف المكرر بضغطة زر، وسحب عشوائي أو تصدير مرن.",
    },
    {
      src: "assets/screenshots/04_aiken_preview.png",
      title: "فحص وتصحيح الأسئلة بالذكاء الاصطناعي — مراجعة قبل الرفع",
      caption: "فحص فوري لملف الأسئلة بعد التحويل من Word أو PDF مع تصحيح تلقائي للتنسيق ورسالة تأكيد واضحة قبل الرفع.",
    },
    {
      src: "assets/screenshots/05_user_guide.png",
      title: "دليل الاستخدام المدمج — بداية سريعة ومباشرة",
      caption: "شرح تفاعلي منظم داخل البرنامج يوضح جميع الخطوات والمميزات بوضوح للبدء الفوري في أقل من دقيقة.",
    },
  ];

  const galleryImg = document.getElementById("gallery-img");
  const galleryTitle = document.getElementById("gallery-title");
  const galleryCaption = document.getElementById("gallery-caption");
  const galleryTabs = document.querySelectorAll(".gallery-tab");

  galleryTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.index || 0);
      const slide = slides[idx];
      if (!slide) return;
      galleryTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      galleryImg.src = slide.src;
      galleryTitle.textContent = slide.title;
      galleryCaption.textContent = slide.caption;
    });
  });

  // 3. Lightbox Zoom
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll(".zoomable").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.getAttribute("src");
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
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
      document.querySelectorAll(".faq-item").forEach((el) => el.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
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
        showToast("✅ تم نسخ رابط الموقع — يمكنك مشاركته الآن!");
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
          meta.textContent = `يعمل على Windows 10 و 11 • حجم خفيف ${sizeMB} MB • بدون بيانات دفع`;
        }
      }
    })
    .catch(() => {
      // Keep default installer link silently
    });
})();
