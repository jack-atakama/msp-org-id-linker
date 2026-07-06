/**
 * MSP Org ID Linker
 * Finds the "MSP Org ID" field on Salesforce Lightning pages and turns
 * the value into a clickable link to the Atakama MSP dashboard.
 */

const BASE_URL = "https://browser.atakama.com/internal/msps/detailed/?mspId=";
const FIELD_LABEL = "MSP Org ID";
const CHECK_INTERVAL_MS = 2000;
const LINKED_ATTR = "data-msp-linked";

function linkifyMspOrgId() {
  // Salesforce Lightning renders field labels inside <span> elements
  // within record detail components. We search for the label text
  // and then find the adjacent value element.
  const spans = document.querySelectorAll("span");

  for (const span of spans) {
    if (span.textContent.trim() !== FIELD_LABEL) continue;

    // Walk up to the field container (records-record-layout-item or
    // the nearest record field wrapper).
    const fieldContainer =
      span.closest("records-record-layout-item") ||
      span.closest('[class*="slds-form-element"]') ||
      span.closest("force-record-layout-item");

    if (!fieldContainer) continue;
    if (fieldContainer.hasAttribute(LINKED_ATTR)) continue;

    // The value is typically in a lightning-formatted-text, or a
    // lightning-output-field, or a plain span/div with the value.
    const valueEl =
      fieldContainer.querySelector("lightning-formatted-text") ||
      fieldContainer.querySelector("force-output-field lightning-formatted-text") ||
      fieldContainer.querySelector('[class*="slds-form-element__static"]') ||
      fieldContainer.querySelector("lightning-output-field");

    if (!valueEl) continue;

    const mspId = valueEl.textContent.trim();
    if (!mspId) continue;

    // Build the link
    const link = document.createElement("a");
    link.href = BASE_URL + encodeURIComponent(mspId) + "&openTab=tenants";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = mspId;
    link.style.color = "#0070d2"; // Salesforce-style blue
    link.style.textDecoration = "underline";
    link.style.cursor = "pointer";

    // Replace the text content with the link
    valueEl.textContent = "";
    valueEl.appendChild(link);

    // Mark as processed so we don't re-process
    fieldContainer.setAttribute(LINKED_ATTR, "true");
  }
}

// Salesforce Lightning is a SPA — content loads dynamically.
// We use a MutationObserver + periodic check to catch field rendering.
const observer = new MutationObserver(() => {
  linkifyMspOrgId();
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});

// Also run periodically as a fallback for edge cases
setInterval(linkifyMspOrgId, CHECK_INTERVAL_MS);

// Initial run
linkifyMspOrgId();
