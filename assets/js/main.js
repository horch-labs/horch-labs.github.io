(function () {
  var toggle = document.querySelector("[data-nav-toggle]");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  document.querySelectorAll("[data-filter-scope]").forEach(function (scope) {
    var chips = scope.querySelectorAll("[data-filter]");
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var value = chip.getAttribute("data-filter");
        chips.forEach(function (c) { c.classList.toggle("active", c === chip); });
        var visible = 0;
        scope.querySelectorAll("[data-filter-item]").forEach(function (item) {
          var tags = (item.getAttribute("data-tags") || "").split(/\s+/);
          var show = value === "all" || tags.indexOf(value) !== -1 || tags.indexOf("all") !== -1;
          item.hidden = !show;
          if (show && tags.indexOf("all") === -1) visible++;
        });
        scope.querySelectorAll("[data-filter-section]").forEach(function (sec) {
          sec.hidden = !sec.querySelector("[data-filter-item]:not([hidden])");
        });
        var empty = scope.querySelector("[data-filter-empty]");
        if (empty) empty.hidden = visible > 0;
      });
    });
  });

  var params = new URLSearchParams(location.search);
  var wanted = params.get("dataset");
  if (wanted) {
    var opt = document.querySelector('.js-request-form option[data-slug="' + CSS.escape(wanted) + '"]');
    if (opt) opt.selected = true;
  }

  document.querySelectorAll(".js-request-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      if (form.getAttribute("action")) return; // real backend configured
      e.preventDefault();
      var d = new FormData(form);
      var dataset = d.get("dataset") || "Custom dataset";
      var body = [
        "Dataset: " + dataset,
        "Name: " + d.get("name"),
        "Email: " + d.get("email"),
        "Company: " + (d.get("company") || "-"),
        "",
        d.get("message") || ""
      ].join("\n");
      location.href = "mailto:" + form.getAttribute("data-email") +
        "?subject=" + encodeURIComponent("Sample request: " + dataset) +
        "&body=" + encodeURIComponent(body);
    });
  });
})();
