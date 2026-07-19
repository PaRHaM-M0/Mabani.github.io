(function () {
  "use strict";
  var root = document.documentElement;
  var ua = navigator.userAgent || "";
  var isMobileUA = /Android|iPhone|iPad|iPod|Mobile|IEMobile|Opera Mini/i.test(ua);
  root.classList.toggle("ua-mobile", isMobileUA);

  var savedTheme = localStorage.getItem("mabani-theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  else root.dataset.theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

  function $(sel, parent) { return (parent || document).querySelector(sel); }
  function $all(sel, parent) { return Array.prototype.slice.call((parent || document).querySelectorAll(sel)); }

  var content = window.MABANI_CONTENT || {};
  $all("[data-content]").forEach(function (el) {
    var key = el.getAttribute("data-content");
    if (content[key]) el.textContent = content[key];
  });
  $all("[data-href='phone']").forEach(function (el) { el.href = "tel:" + (content.phone || "").replace(/\s/g, ""); });
  $all("[data-href='email']").forEach(function (el) { el.href = "mailto:" + (content.email || ""); });

  var themeBtn = $("#themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      localStorage.setItem("mabani-theme", next);
    });
  }

  var menuBtn = $("#menuToggle"), mobileMenu = $("#mobileMenu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      var open = mobileMenu.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $all("a", mobileMenu).forEach(function (a) { a.addEventListener("click", function () { mobileMenu.classList.remove("is-open"); menuBtn.setAttribute("aria-expanded", "false"); }); });
  }

  var clientGrid = $("#clientGrid");
  if (clientGrid && Array.isArray(content.clients)) {
    clientGrid.innerHTML = content.clients.map(function (c) {
      if (c.logo) {
        return '<div class="client-card has-logo"><img src="' + c.logo + '" loading="lazy" alt="لوگوی ' + c.name + '"><span>' + c.name + '</span></div>';
      }
      return '<div class="client-card"><span>' + c.name + '</span></div>';
    }).join("");
  }

  var articles = $("#articleCards");
  if (articles && Array.isArray(content.articles)) {
    articles.innerHTML = content.articles.map(function (a) {
      return '<a class="article-card" href="' + a.url + '"><span class="article-category">' + a.category + '</span><strong>' + a.title + '</strong><p>' + a.excerpt + '</p><em>مطالعه مقاله ←</em></a>';
    }).join("");
  }

  // برای اسکرول سریع و دستگاه‌های ضعیف، نمایش سکشن‌ها lazy نیست؛ همه عناصر از ابتدا قابل رندر هستند.

  // حرکت بسیار نرم گرافیک Hero فقط روی دسکتاپ و بدون فشار روی سیستم
  var visual = $(".hero-visual");
  if (visual && window.matchMedia && matchMedia("(pointer:fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var raf = 0, px = 0, py = 0;
    visual.addEventListener("mousemove", function (e) {
      var r = visual.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * 14;
      py = ((e.clientY - r.top) / r.height - 0.5) * 14;
      if (!raf) {
        raf = requestAnimationFrame(function () {
          visual.style.setProperty("--mx", px.toFixed(2) + "px");
          visual.style.setProperty("--my", py.toFixed(2) + "px");
          raf = 0;
        });
      }
    }, { passive: true });
    visual.addEventListener("mouseleave", function () {
      visual.style.setProperty("--mx", "0px");
      visual.style.setProperty("--my", "0px");
    });
  }
})();
