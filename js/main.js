/* main.js — المنيو + الوضع الليلي + حركة الظهور + تابات صفحة المشروع */

(function () {
  "use strict";

  /* ---------- المنيو في الموبايل ---------- */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // قفل المنيو لما تدوس على أي لينك
    siteNav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- الوضع الليلي / النهاري ---------- */
  var themeToggle = document.getElementById("themeToggle");
  var themeLabel = themeToggle ? themeToggle.querySelector(".theme-label") : null;

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeLabel) {
      themeLabel.textContent = theme === "light" ? "Dark" : "Light";
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
    }
  }

  var savedTheme = null;
  try {
    savedTheme = localStorage.getItem("mm-theme");
  } catch (error) {
    savedTheme = null;
  }
  applyTheme(savedTheme === "light" ? "light" : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-theme");
      var next = current === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem("mm-theme", next);
      } catch (error) {
        // لو التخزين مقفول في المتصفح بنكمل عادي
      }
    });
  }

  /* ---------- السنة في الفوتر ---------- */
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  /* ---------- تابات صفحة المشروع ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  if (tabs.length) {
    function selectTab(tab) {
      tabs.forEach(function (item) {
        var panel = document.getElementById(item.getAttribute("aria-controls"));
        var isSelected = item === tab;
        item.setAttribute("aria-selected", isSelected ? "true" : "false");
        item.setAttribute("tabindex", isSelected ? "0" : "-1");
        if (panel) {
          panel.hidden = !isSelected;
        }
      });
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        selectTab(tab);
      });

      tab.addEventListener("keydown", function (event) {
        var nextIndex = null;
        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        }
        if (nextIndex !== null) {
          event.preventDefault();
          tabs[nextIndex].focus();
          selectTab(tabs[nextIndex]);
        }
      });
    });
  }
})();
