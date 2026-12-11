/* ==========================================================================
   main.js - Core Vanilla JavaScript Features
   Handles:
   1. Dynamic footer year
   2. Download Resume / Print Bio-data actions + Toast notification
   3. Contact Form Validation (Name, Email, Message)
   4. Offline fallback if jQuery CDN is unavailable
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  /* 1. Update Footer Year Automatically
     ------------------------------------------------------------------------ */
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* 2. Toast Notification Helper
     ------------------------------------------------------------------------ */
  function showToast(message) {
    const toast = document.getElementById("toastBanner");
    if (!toast) return;

    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(function () {
      toast.style.display = "none";
    }, 3500);
  }

  /* 3. Download Resume & Print Bio-data Buttons
     ------------------------------------------------------------------------
     Note: Uses the browser's built-in Print-to-PDF dialog paired with our
     @media print stylesheet in css/styles.css.
     If you later export a static PDF (e.g., assets/Shivani_Sirsikar_Resume.pdf),
     you can replace window.print() with a direct file download link.
  */
  const downloadResumeBtn = document.getElementById("downloadResumeBtn");
  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener("click", function () {
      showToast("Opening print dialog. Choose 'Save as PDF' to download your resume.");
      setTimeout(function () {
        window.print();
      }, 250);
    });
  }

  const printBiodataBtn = document.getElementById("printBiodataBtn");
  if (printBiodataBtn) {
    printBiodataBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // Trigger print view automatically if navigated from Home -> "Download Resume"
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("print") === "1" && downloadResumeBtn) {
    showToast("Resume ready. Choose 'Save as PDF' in the print dialog.");
    setTimeout(function () {
      window.print();
    }, 450);
  }

  /* 4. Contact Form Validation (contact.html)
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const messageInput = document.getElementById("contactMessage");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const formStatus = document.getElementById("formStatus");
    const resetFormBtn = document.getElementById("resetFormBtn");

    function setFieldError(inputEl, errorEl, message) {
      errorEl.textContent = message;
      if (message) {
        inputEl.classList.add("is-invalid");
      } else {
        inputEl.classList.remove("is-invalid");
      }
    }

    function isValidEmail(email) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      return emailPattern.test(email);
    }

    function validateName() {
      const value = nameInput.value.trim();
      if (value.length === 0) {
        setFieldError(nameInput, nameError, "Please enter your full name.");
        return false;
      }
      if (value.length < 2) {
        setFieldError(
          nameInput,
          nameError,
          "Name must be at least 2 characters long."
        );
        return false;
      }
      setFieldError(nameInput, nameError, "");
      return true;
    }

    function validateEmail() {
      const value = emailInput.value.trim();
      if (value.length === 0) {
        setFieldError(emailInput, emailError, "Please enter your email address.");
        return false;
      }
      if (!isValidEmail(value)) {
        setFieldError(
          emailInput,
          emailError,
          "Please enter a valid email address (e.g., name@example.com)."
        );
        return false;
      }
      setFieldError(emailInput, emailError, "");
      return true;
    }

    function validateMessage() {
      const value = messageInput.value.trim();
      if (value.length === 0) {
        setFieldError(messageInput, messageError, "Please enter a message.");
        return false;
      }
      if (value.length < 10) {
        setFieldError(
          messageInput,
          messageError,
          "Message should be at least 10 characters long."
        );
        return false;
      }
      setFieldError(messageInput, messageError, "");
      return true;
    }

    // Live validation while typing after user interacts with a field
    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    messageInput.addEventListener("input", validateMessage);

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const isNameOk = validateName();
      const isEmailOk = validateEmail();
      const isMessageOk = validateMessage();

      formStatus.className = "form-status";

      if (isNameOk && isEmailOk && isMessageOk) {
        const senderName = nameInput.value.trim();
        formStatus.textContent =
          "Thank you, " +
          senderName +
          "! Your message passed validation. (This static site uses client-side validation; connect a form service like Formspree or mailto to deliver messages.)";
        formStatus.classList.add("success");
        contactForm.reset();
      } else {
        formStatus.textContent =
          "Please fix the highlighted fields above before submitting.";
        formStatus.classList.add("error");
      }
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener("click", function () {
        setFieldError(nameInput, nameError, "");
        setFieldError(emailInput, emailError, "");
        setFieldError(messageInput, messageError, "");
        formStatus.className = "form-status";
        formStatus.textContent = "";
      });
    }
  }

  /* 5. Offline Fallback (runs only if jQuery CDN did not load)
     ------------------------------------------------------------------------ */
  if (typeof window.jQuery === "undefined") {
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.getElementById("navLinks");

    if (navToggle && navLinks) {
      navToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
      window.addEventListener("scroll", function () {
        scrollTopBtn.style.display = window.scrollY > 240 ? "flex" : "none";
      });
      scrollTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }
});
