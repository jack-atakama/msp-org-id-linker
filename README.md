# MSP Org ID Linker

Turns Salesforce MSP Org IDs into direct links to the Atakama Browser
Security Platform and automatically opens the MSP Tenants view.

## Overview

MSP Org ID Linker streamlines navigation between Salesforce and the
Atakama Browser Security Platform.

When viewing an Account record in Salesforce Lightning, the extension
automatically detects the MSP Org ID field and converts it into a
clickable link. Selecting the link opens the corresponding MSP record in
the Atakama Browser Security Platform and automatically switches to the
Tenants tab.

This eliminates manual searching and reduces context switching for
support, operations, customer success, and engineering teams.

## Features

- Detects MSP Org ID fields on Salesforce Lightning Account pages
- Converts MSP Org IDs into clickable links
- Opens the correct MSP in the Atakama Browser Security Platform
- Automatically navigates to the MSP's Tenants view
- Works automatically with dynamically loaded Salesforce Lightning pages
- No configuration required

## Use Cases

- Support engineers investigating tenant issues
- Customer success teams reviewing tenant deployments
- Operations teams validating MSP configurations
- Engineering teams troubleshooting customer environments

## Privacy

This extension:

- Does not collect user data
- Does not transmit data to third-party services
- Does not store customer information
- Only modifies page content locally within Salesforce and Atakama pages
  to improve navigation

See [PRIVACY.md](PRIVACY.md) for the full privacy policy.

## Permissions

The extension requires access to:

- Salesforce Lightning pages, to detect MSP Org IDs
- Atakama Browser Security Platform pages, to automatically open the
  Tenants view

These permissions are used solely to provide the navigation
functionality described above.

## Installation (developer mode)

1. Clone this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable "Developer mode".
4. Click "Load unpacked" and select this repository's folder.

## Contact

Questions or feedback: jack@atakama.com
