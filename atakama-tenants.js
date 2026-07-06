/**
 * Opens the Tenants tab automatically on MSP detail pages
 * when openTab=tenants is present in the URL.
 */

function clickTenantsTab() {
  const tabs = document.querySelectorAll('[role="tab"]');

  for (const tab of tabs) {
    if (tab.textContent.trim() !== "Tenants") {
      continue;
    }

    if (tab.getAttribute("aria-selected") === "true") {
      return true;
    }

    tab.click();
    return true;
  }

  return false;
}

function run() {
  const params = new URLSearchParams(window.location.search);

  if (params.get("openTab") !== "tenants") {
    return;
  }

  const interval = setInterval(() => {
    const success = clickTenantsTab();

    if (success) {
      clearInterval(interval);
    }
  }, 500);

  setTimeout(() => clearInterval(interval), 15000);
}

run();