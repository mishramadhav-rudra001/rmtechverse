/**
 * ==============================================================================
 * RM TECHVERSE - Contact Form & EmailJS Integration
 * ==============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  initServicePreselection();
  initContactForm();
  checkEmailJsConfigStatus();
});

/**
 * 1. Automatic Service Preselection via URL Query Parameter
 * Example: contact.html?service=cybersecurity or contact.html?service=Website+Development
 */
function initServicePreselection() {
  const serviceSelect = document.getElementById("serviceSelect");
  if (!serviceSelect) return;

  const urlParams = new URLSearchParams(window.location.search);
  const paramService = urlParams.get("service");

  if (!paramService) return;

  const cleanParam = paramService.toLowerCase().replace(/[-_]/g, " ").trim();

  for (let i = 0; i < serviceSelect.options.length; i++) {
    const optValue = serviceSelect.options[i].value.toLowerCase();
    if (optValue.includes(cleanParam) || cleanParam.includes(optValue)) {
      serviceSelect.selectedIndex = i;
      serviceSelect.style.borderColor = "var(--color-gold)";
      break;
    }
  }
}

/**
 * 2. Developer / Setup Notice Banner
 * Warns developer if EmailJS credentials are still the default placeholders.
 */
function checkEmailJsConfigStatus() {
  const statusAlert = document.getElementById("emailjs-status-alert");
  if (!statusAlert) return;

  const isConfigured = typeof window.isEmailJSConfigured === "function" && window.isEmailJSConfigured();

  if (!isConfigured) {
    statusAlert.style.display = "block";
  } else {
    statusAlert.style.display = "none";
  }
}

/**
 * 3. Form Validation, Anti-Spam & EmailJS Submission Handler
 */
function initContactForm() {
  const form = document.getElementById("enquiryForm");
  if (!form) return;

  const fullNameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const companyInput = document.getElementById("company");
  const serviceSelect = document.getElementById("serviceSelect");
  const budgetSelect = document.getElementById("budgetSelect");
  const contactMethodSelect = document.getElementById("contactMethod");
  const projectDescInput = document.getElementById("projectDesc");
  const honeypotInput = document.getElementById("website_hp");

  const submitBtn = document.getElementById("submitBtn");
  const submitBtnText = document.getElementById("submitBtnText");
  const submitSpinner = document.getElementById("submitSpinner");

  const feedbackBanner = document.getElementById("formFeedback");
  const feedbackText = document.getElementById("feedbackText");
  const feedbackIcon = document.getElementById("feedbackIcon");

  // Error Message Element References
  const errors = {
    fullName: document.getElementById("fullNameError"),
    email: document.getElementById("emailError"),
    phone: document.getElementById("phoneError"),
    company: document.getElementById("companyError"),
    service: document.getElementById("serviceError"),
    contactMethod: document.getElementById("contactMethodError"),
    desc: document.getElementById("descError")
  };

  // Clear single field error on user input
  const clearError = (inputEl, errorEl) => {
    inputEl?.classList.remove("is-invalid");
    if (errorEl) errorEl.textContent = "";
  };

  fullNameInput?.addEventListener("input", () => clearError(fullNameInput, errors.fullName));
  emailInput?.addEventListener("input", () => clearError(emailInput, errors.email));
  phoneInput?.addEventListener("input", () => clearError(phoneInput, errors.phone));
  serviceSelect?.addEventListener("change", () => clearError(serviceSelect, errors.service));
  projectDescInput?.addEventListener("input", () => clearError(projectDescInput, errors.desc));

  // Handle Form Submission
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // 1. Anti-Spam Check: Honeypot validation
    if (honeypotInput && honeypotInput.value.trim() !== "") {
      console.warn("Spam bot detected via honeypot field.");
      showFeedback("warning", "Submission error. Please reload the page and try again.");
      return;
    }

    // 2. Anti-Spam Check: Submission Throttling (30-second cooldown)
    const THROTTLE_KEY = "rm_enquiry_last_submitted";
    const lastSubTime = localStorage.getItem(THROTTLE_KEY);
    const now = Date.now();
    if (lastSubTime && now - parseInt(lastSubTime, 10) < 30000) {
      const waitSeconds = Math.ceil((30000 - (now - parseInt(lastSubTime, 10))) / 1000);
      showFeedback("warning", `Please wait ${waitSeconds} seconds before submitting another enquiry.`);
      return;
    }

    // 3. Client-Side Field Validations
    let isValid = true;

    // Full Name Validation
    const nameVal = fullNameInput.value.trim();
    if (nameVal.length < 2) {
      showFieldError(fullNameInput, errors.fullName, "Please enter your full name (minimum 2 characters).");
      isValid = false;
    } else {
      clearError(fullNameInput, errors.fullName);
    }

    // Email Address Validation
    const emailVal = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      showFieldError(emailInput, errors.email, "Please enter a valid email address.");
      isValid = false;
    } else {
      clearError(emailInput, errors.email);
    }

    // Phone Number Validation (Optional, but if provided, validate format)
    const phoneVal = phoneInput ? phoneInput.value.trim() : "";
    if (phoneVal !== "" && !/^[\d\s+\-().]{7,20}$/.test(phoneVal)) {
      showFieldError(phoneInput, errors.phone, "Please provide a valid phone number or leave it blank.");
      isValid = false;
    } else {
      clearError(phoneInput, errors.phone);
    }

    // Required Service Validation
    const serviceVal = serviceSelect.value;
    if (!serviceVal || serviceVal === "") {
      showFieldError(serviceSelect, errors.service, "Please select the service required for your project.");
      isValid = false;
    } else {
      clearError(serviceSelect, errors.service);
    }

    // Project Description Validation
    const descVal = projectDescInput.value.trim();
    if (descVal.length < 15) {
      showFieldError(projectDescInput, errors.desc, "Please provide more details about your project (at least 15 characters).");
      isValid = false;
    } else {
      clearError(projectDescInput, errors.desc);
    }

    if (!isValid) {
      showFeedback("error", "Please correct the highlighted fields before submitting.");
      return;
    }

    // 4. Prepare Submission Payload
    const templateParams = {
      customer_name: nameVal,
      customer_email: emailVal,
      customer_phone: phoneVal || "Not provided",
      company_name: companyInput ? companyInput.value.trim() || "Not provided" : "Not provided",
      requested_service: serviceVal,
      project_budget: budgetSelect ? budgetSelect.value : "Flexible / To be discussed",
      preferred_contact_method: contactMethodSelect ? contactMethodSelect.value : "Email",
      project_description: descVal,
      to_email: "rmtechverse@gmail.com",
      submission_time: new Date().toLocaleString()
    };

    // 5. Check EmailJS Integration Configuration
    const isConfigured = typeof window.isEmailJSConfigured === "function" && window.isEmailJSConfigured();

    if (!isConfigured) {
      // Graceful Developer Preview Mode: DO NOT pretend an email was sent.
      showFeedback(
        "warning",
        `Enquiry form validation successful! EmailJS credentials are currently set to placeholders in 'js/config.js'. To send real enquiries directly to rmtechverse@gmail.com, please follow the setup instructions in README.md.`
      );
      // Log for developer inspection
      console.log("RM TECHVERSE Enquiry Payload (Ready for EmailJS dispatch):", templateParams);
      return;
    }

    // 6. Execute Live EmailJS Transmission
    setSubmitting(true);

    try {
      if (typeof emailjs === "undefined") {
        throw new Error("EmailJS SDK failed to load from CDN. Please check your network connection.");
      }

      // Initialize EmailJS with configured Public Key
      emailjs.init({
        publicKey: RM_CONFIG.emailjs.publicKey
      });

      // Send the email via configured Service and Template
      const response = await emailjs.send(
        RM_CONFIG.emailjs.serviceId,
        RM_CONFIG.emailjs.templateId,
        templateParams
      );

      if (response && (response.status === 200 || response.text === "OK")) {
        // Enforce submission throttling
        localStorage.setItem(THROTTLE_KEY, String(Date.now()));

        showFeedback(
          "success",
          `Thank you, ${nameVal}! Your project enquiry has been successfully delivered to rmtechverse@gmail.com. We will contact you via ${templateParams.preferred_contact_method} within 24 hours.`
        );

        // Reset the form
        form.reset();
      } else {
        throw new Error(`EmailJS responded with status: ${response.status}`);
      }
    } catch (err) {
      console.error("EmailJS Transmission Error:", err);
      const errMsg = err.text || err.message || "An unexpected error occurred.";
      showFeedback(
        "error",
        `We could not submit your enquiry (${errMsg}). Please check your connection or email us directly at rmtechverse@gmail.com.`
      );
    } finally {
      setSubmitting(false);
    }
  });

  function showFieldError(inputEl, errorEl, message) {
    inputEl?.classList.add("is-invalid");
    if (errorEl) errorEl.textContent = message;
  }

  function setSubmitting(isSubmitting) {
    if (isSubmitting) {
      submitBtn.disabled = true;
      submitBtn.classList.add("loading");
      submitBtnText.textContent = "Transmitting Enquiry...";
      if (submitSpinner) submitSpinner.style.display = "inline-block";
    } else {
      submitBtn.disabled = false;
      submitBtn.classList.remove("loading");
      submitBtnText.textContent = "Submit Project Enquiry";
      if (submitSpinner) submitSpinner.style.display = "none";
    }
  }

  function showFeedback(type, message) {
    if (!feedbackBanner || !feedbackText || !feedbackIcon) return;

    feedbackBanner.className = `form-feedback ${type}`;
    feedbackText.textContent = message;

    if (type === "success") {
      feedbackIcon.innerHTML = `<polyline points="20 6 9 17 4 12"></polyline>`;
    } else if (type === "warning") {
      feedbackIcon.innerHTML = `<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>`;
    } else {
      feedbackIcon.innerHTML = `<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>`;
    }

    feedbackBanner.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}
