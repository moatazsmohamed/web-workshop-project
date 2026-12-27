/* contact.js — تحقق حقيقي من الفورم برسالة تحت كل خانة + مسودة محفوظة */

(function () {
  "use strict";

  var form = document.getElementById("contactForm");
  if (!form) {
    return;
  }

  var status = document.getElementById("formStatus");
  var draftKey = "mm-contact-draft";
  var emailPattern = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

  var fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError"),
      validate: function (value) {
        if (value.trim() === "") return "من فضلك اكتب اسمك.";
        if (value.trim().length < 3) return "الاسم قصير، 3 حروف على الأقل.";
        return "";
      }
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      validate: function (value) {
        if (value.trim() === "") return "الإيميل مطلوب.";
        if (!emailPattern.test(value.trim())) return "الإيميل مش صحيح، مثال: name@site.com";
        return "";
      }
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subjectError"),
      validate: function (value) {
        if (value === "") return "اختار موضوع الرسالة.";
        return "";
      }
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      validate: function (value) {
        if (value.trim() === "") return "اكتب رسالتك الأول.";
        if (value.trim().length < 15) return "الرسالة قصيرة، اكتب 15 حرف على الأقل.";
        return "";
      }
    }
  };

  var fieldList = Object.keys(fields).map(function (key) {
    return fields[key];
  });

  /* ---------- عرض الخطأ تحت الخانة ---------- */
  function showError(field, message) {
    if (!field.input || !field.error) return;
    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", message ? "true" : "false");
    var wrapper = field.input.closest(".field");
    if (wrapper) {
      wrapper.classList.toggle("has-error", Boolean(message));
    }
  }

  function validateField(field) {
    var message = field.validate(field.input.value);
    showError(field, message);
    return message === "";
  }

  /* ---------- تحقق وقت الخروج من الخانة ---------- */
  fieldList.forEach(function (field) {
    if (!field.input) return;
    field.input.addEventListener("blur", function () {
      validateField(field);
    });
    field.input.addEventListener("input", function () {
      if (field.error && field.error.textContent) {
        validateField(field);
      }
    });
  });

  /* ---------- حفظ مسودة في localStorage ---------- */
  function saveDraft() {
    var draft = {};
    fieldList.forEach(function (field) {
      if (field.input) {
        draft[field.input.id] = field.input.value;
      }
    });
    try {
      localStorage.setItem(draftKey, JSON.stringify(draft));
    } catch (error) {
      // التخزين مش متاح، مفيش مشكلة
    }
  }

  function loadDraft() {
    var raw = null;
    try {
      raw = localStorage.getItem(draftKey);
    } catch (error) {
      return;
    }
    if (!raw) return;

    try {
      var draft = JSON.parse(raw);
      fieldList.forEach(function (field) {
        if (field.input && draft[field.input.id]) {
          field.input.value = draft[field.input.id];
        }
      });
    } catch (error) {
      // مسودة قديمة بايظة، نتجاهلها
    }
  }

  loadDraft();
  form.addEventListener("input", saveDraft);

  /* ---------- الإرسال ---------- */
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var firstInvalid = null;
    var allValid = true;

    fieldList.forEach(function (field) {
      var valid = validateField(field);
      if (!valid) {
        allValid = false;
        if (!firstInvalid) {
          firstInvalid = field.input;
        }
      }
    });

    if (status) {
      status.className = "form-status";
      status.textContent = "";
    }

    if (!allValid) {
      if (status) {
        status.classList.add("is-error");
        status.textContent = "فيه خانة أو أكتر محتاجة تصليح، شوف الرسالة الحمرا تحتها.";
      }
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    // مفيش سيرفر في الأسايمنت، فالرسالة بتظهر هنا وبنسيف المسودة
    var name = fields.name.input.value.trim();
    if (status) {
      status.classList.add("is-success");
      status.textContent =
        "شكرًا يا " + name + "، رسالتك وصلت. هرد عليك على " +
        fields.email.input.value.trim() + " في أقرب وقت.";
      status.focus();
    }

    form.reset();
    try {
      localStorage.removeItem(draftKey);
    } catch (error) {
      // مفيش حاجة
    }
  });
})();
