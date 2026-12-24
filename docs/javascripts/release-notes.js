/* Release notes page: filter chips (All, New, Improved, Fixed).
   The script adds the chips, so the page's Markdown holds only the
   entries. It does nothing on other pages, and without JavaScript the
   page still shows every entry. A chip appears only if the page has a
   group with that name. */
(function () {
  var title = document.querySelector("article h1#release-notes");
  if (!title) return;
  var article = title.closest("article");

  // Read the page into weeks. Each week has groups, and each group is a
  // bold label ("**New**") plus everything up to the next label.
  var weeks = [];
  var names = [];
  article.querySelectorAll("h2").forEach(function (heading) {
    var week = { heading: heading, groups: [] };
    var group = null;
    for (var el = heading.nextElementSibling; el && el.tagName !== "H2"; el = el.nextElementSibling) {
      var strong = el.tagName === "P" && el.firstElementChild;
      if (strong && strong.tagName === "STRONG" && strong.textContent === el.textContent.trim()) {
        group = { name: strong.textContent, elements: [] };
        week.groups.push(group);
        if (names.indexOf(group.name) === -1) names.push(group.name);
      }
      if (group) group.elements.push(el);
    }
    if (week.groups.length) weeks.push(week);
  });
  if (!weeks.length) return;

  var order = ["Breaking changes", "New", "Improved", "Fixed", "Deprecated"];
  names = order.filter(function (name) { return names.indexOf(name) !== -1; });

  var chips = document.createElement("div");
  chips.className = "rn-chips";
  chips.setAttribute("role", "group");
  chips.setAttribute("aria-label", "Filter the release notes");

  function show(name) {
    chips.querySelectorAll("button").forEach(function (chip) {
      chip.setAttribute("aria-pressed", String(chip.textContent === name));
    });
    weeks.forEach(function (week) {
      var any = false;
      week.groups.forEach(function (group) {
        var visible = name === "All" || group.name === name;
        any = any || visible;
        group.elements.forEach(function (el) { el.hidden = !visible; });
      });
      week.heading.hidden = !any;
    });
  }

  ["All"].concat(names).forEach(function (name) {
    var chip = document.createElement("button");
    chip.type = "button";
    chip.className = "rn-chip";
    chip.textContent = name;
    chip.addEventListener("click", function () { show(name); });
    chips.appendChild(chip);
  });
  weeks[0].heading.before(chips);
  show("All");

  // A link to a week must work even when a filter hides that week.
  window.addEventListener("hashchange", function () {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.hidden) {
      show("All");
      target.scrollIntoView();
    }
  });
})();
