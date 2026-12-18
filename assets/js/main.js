/* Texas Sod & Drainage Pros — site scripts (no dependencies) */
(function () {
  "use strict";

  // ---- Mobile navigation ----
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ---- Dropdowns (click/tap support + keyboard) ----
  document.querySelectorAll(".nav .has-sub > .nav-drop").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var li = btn.parentElement;
      var open = li.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  document.addEventListener("click", function (e) {
    document.querySelectorAll(".nav .has-sub.open").forEach(function (li) {
      if (!li.contains(e.target)) {
        li.classList.remove("open");
        var b = li.querySelector(".nav-drop");
        if (b) b.setAttribute("aria-expanded", "false");
      }
    });
  });

  // ---- Footer year ----
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ---- Reveal on scroll ----
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // ---- Sod estimator ----
  var est = document.getElementById("sod-estimator");
  if (est) {
    var len = est.querySelector("#est-length");
    var wid = est.querySelector("#est-width");
    var out = {
      area: est.querySelector("[data-out='area']"),
      order: est.querySelector("[data-out='order']"),
      pallets: est.querySelector("[data-out='pallets']")
    };
    var calc = function () {
      var l = parseFloat(len.value) || 0;
      var w = parseFloat(wid.value) || 0;
      var area = Math.round(l * w);
      var order = Math.ceil(area * 1.05); // ~5% for cuts and edges
      var pallets = order > 0 ? Math.ceil((order / 450) * 10) / 10 : 0; // ~450 sq ft per pallet
      out.area.textContent = area.toLocaleString();
      out.order.textContent = order.toLocaleString();
      out.pallets.textContent = pallets.toLocaleString();
    };
    len.addEventListener("input", calc);
    wid.addEventListener("input", calc);
    calc();
  }

  // ---- Contact form ----
  // If the <form> has a data-endpoint (e.g. a Formspree URL), the form posts there.
  // Otherwise it opens the visitor's email app with the message pre-filled.
  var form = document.getElementById("quote-form");
  if (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.querySelector(".hp input").value) return; // honeypot

      var data = new FormData(form);
      var required = ["name", "phone", "message"];
      for (var i = 0; i < required.length; i++) {
        if (!String(data.get(required[i]) || "").trim()) {
          status.className = "form-status err";
          status.textContent = "Please fill in your name, phone number, and a short description of the project.";
          return;
        }
      }

      var endpoint = form.getAttribute("data-endpoint");
      if (endpoint) {
        status.className = "form-status";
        status.textContent = "Sending…";
        fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error("bad status");
            form.reset();
            status.className = "form-status ok";
            status.textContent = "Thanks! Your request is in. We usually reply within one business day.";
          })
          .catch(function () {
            status.className = "form-status err";
            status.textContent = "Something went wrong. Please call (214) 545-2293 instead.";
          });
        return;
      }

      var to = form.getAttribute("data-mailto") || "info@texassodanddrainage.com";
      var subject = "Free estimate request – " + (data.get("service") || "Lawn project");
      var body =
        "Name: " + data.get("name") + "\n" +
        "Phone: " + data.get("phone") + "\n" +
        "Email: " + (data.get("email") || "") + "\n" +
        "City: " + (data.get("city") || "") + "\n" +
        "Service: " + (data.get("service") || "") + "\n\n" +
        data.get("message");
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      status.className = "form-status ok";
      status.textContent = "Your email app should open with your request filled in. Prefer to talk? Call (214) 545-2293.";
    });
  }
})();
