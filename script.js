/* Vista Oceans — interactions */
(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  var navToggle = document.getElementById("navToggle");
  var mainNav = document.getElementById("mainNav");
  var stickyCta = document.getElementById("stickyCta");

  /* Header state + sticky CTA visibility on scroll */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    header.classList.toggle("scrolled", y > 40);

    var contact = document.getElementById("contact");
    var past = y > window.innerHeight * 0.9;
    var nearContact = false;
    if (contact) {
      var r = contact.getBoundingClientRect();
      nearContact = r.top < window.innerHeight * 0.7;
    }
    stickyCta.classList.toggle("visible", past && !nearContact);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile nav */
  navToggle.addEventListener("click", function () {
    var open = mainNav.classList.toggle("open");
    navToggle.classList.toggle("active", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  });
  mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mainNav.classList.remove("open");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  /* Reveal-on-scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* Footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Consultation form — GitHub Pages has no form backend (Netlify Forms only
     process on Netlify infrastructure). Opens a pre-addressed email to the
     owner and shows Download/Copy options. Set window.VO_CONSULT_MAIL_TO
     before script.js to override the recipient address. */
  var consultForm = document.getElementById("consultationForm");
  var consultReceipt = document.getElementById("consultationReceipt");
  if (consultForm && consultReceipt) {
    var mailTo = window.VO_CONSULT_MAIL_TO || "bennett@genovesi.us";
    var currentSummary = "";
    var currentMailto = "";

    var buildMailto = function (body) {
      var subject = "Consultation request — Vista Oceans";
      return "mailto:" + mailTo + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    };

    var downloadText = function (text) {
      var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "vista-oceans-consultation-request.txt";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    };

    consultForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var botField = consultForm.querySelector('input[name="bot-field"]');
      if (botField && botField.value) return;
      if (!consultForm.checkValidity()) {
        consultForm.reportValidity();
        return;
      }
      var v = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      };
      var lines = [
        "VISTA OCEANS — CONSULTATION REQUEST",
        "Prepared: " + new Date().toLocaleString(),
        "",
        "Name: " + v("fName"),
        "Email: " + v("fEmail"),
        "Phone: " + (v("fPhone") || "Not provided"),
        "Business type: " + v("fType"),
        "",
        "Message:",
        v("fMsg"),
        "",
        "Sent via pre-addressed email from vista.genovesi.us"
      ];
      currentSummary = lines.join("\n");
      var shortBody = currentSummary.length > 2500 ? currentSummary.slice(0, 2500) : currentSummary;
      currentMailto = buildMailto(shortBody);

      var mailBtn = document.getElementById("consultMailtoBtn");
      if (mailBtn) mailBtn.setAttribute("href", currentMailto);

      consultForm.hidden = true;
      consultReceipt.hidden = false;
      consultReceipt.scrollIntoView({ behavior: "smooth", block: "center" });
      window.location.href = currentMailto;
    });

    var dlBtn = document.getElementById("consultDownloadBtn");
    if (dlBtn) dlBtn.addEventListener("click", function () {
      if (currentSummary) downloadText(currentSummary);
    });

    var copyBtn = document.getElementById("consultCopyBtn");
    if (copyBtn) copyBtn.addEventListener("click", function () {
      if (!currentSummary) return;
      var done = function () {
        copyBtn.textContent = "Copied to Clipboard";
        setTimeout(function () { copyBtn.textContent = "Copy Request Text"; }, 2500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(currentSummary).then(done, function () { downloadText(currentSummary); });
      } else {
        downloadText(currentSummary);
      }
    });

    var editBtn = document.getElementById("consultEditBtn");
    if (editBtn) editBtn.addEventListener("click", function () {
      consultReceipt.hidden = true;
      consultForm.hidden = false;
      consultForm.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
})();
