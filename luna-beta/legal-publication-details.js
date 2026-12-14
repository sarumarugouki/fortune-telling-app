(() => {
  "use strict";

  // Replace pending values here after the operator approves the publication details.
  const pending = "●●●●";
  const publicationDetails = Object.freeze({
    operatorName: pending,
    contact: pending,
    email: pending,
    address: pending,
    effectiveDate: pending,
    privacyRequests: pending,
    authRetention: pending,
    consentRetention: pending,
    usageRetention: pending,
    surveyRetention: pending,
    processingRegions: pending,
    changeNotice: pending,
  });

  for (const field of document.querySelectorAll("[data-legal-field]")) {
    const key = field.dataset.legalField;
    if (Object.hasOwn(publicationDetails, key)) {
      field.textContent = publicationDetails[key]?.trim() || pending;
    }
  }
})();

