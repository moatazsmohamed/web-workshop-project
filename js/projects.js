/* projects.js — بحث لايف وفلتر للمشاريع */

(function () {
  "use strict";

  var searchInput = document.getElementById("projectSearch");
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".project-card"));
  var countSpan = document.getElementById("resultCount");
  var emptyState = document.getElementById("emptyState");
  var resetBtn = document.getElementById("resetFilters");

  if (!cards.length) {
    return;
  }

  var activeFilter = "all";

  /* ---------- الفلترة والبحث مع بعض ---------- */
  function applyFilters() {
    var term = searchInput ? searchInput.value.trim().toLowerCase() : "";
    var visible = 0;

    cards.forEach(function (card) {
      var category = card.getAttribute("data-category") || "";
      var haystack = (card.getAttribute("data-search") || card.textContent).toLowerCase();
      var matchesFilter = activeFilter === "all" || category === activeFilter;
      var matchesTerm = term === "" || haystack.indexOf(term) !== -1;
      var show = matchesFilter && matchesTerm;

      card.classList.toggle("is-hidden", !show);
      if (show) {
        visible += 1;
      }
    });

    if (countSpan) {
      countSpan.textContent = String(visible);
    }
    if (emptyState) {
      emptyState.classList.toggle("is-hidden", visible !== 0);
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeFilter = button.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (item) {
        var isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", isActive ? "true" : "false");
      });
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      if (searchInput) {
        searchInput.value = "";
      }
      activeFilter = "all";
      filterButtons.forEach(function (item) {
        var isAll = item.getAttribute("data-filter") === "all";
        item.classList.toggle("is-active", isAll);
        item.setAttribute("aria-pressed", isAll ? "true" : "false");
      });
      applyFilters();
      if (searchInput) {
        searchInput.focus();
      }
    });
  }

  applyFilters();
})();
