# Privacy Policy — MSP Org ID Linker

_Last updated: July 6, 2026_

MSP Org ID Linker ("the extension") does not collect, store,
transmit, or sell any personal data.

## What the extension does

The extension runs a content script on Salesforce Lightning Account pages
(atakama.lightning.force.com) to detect the "MSP Org ID" field and convert
its value into a clickable link. When you follow that link, it opens the
corresponding MSP record on the Atakama Browser Security Platform
(browser.atakama.com) and a second content script automatically switches
the view to the Tenants tab.

## Data we access

The content scripts read the Salesforce and Atakama Browser Security
Platform pages' own DOM — for example, the text of the "MSP Org ID"
field, or which tab is currently selected — entirely within your browser,
in order to build the link and click the "Tenants" tab. This information
is never transmitted anywhere: not to us, not to any third party, not to
any analytics service.

## Data we store

The extension does not store any data. It has no settings, no
`chrome.storage` usage, and no persisted state.

## Data we do not collect

We do not collect names, emails, account records, customer or tenant
information, analytics, usage statistics, or any other personal or
sensitive information. The extension has no backend server and makes no
network requests.

## Third parties

The extension does not integrate with, or share data with, any
third-party service.

## Changes to this policy

If this policy changes, the updated version will be posted at this same
URL with a new "Last updated" date.

## Contact

Questions about this extension or this policy: jack@atakama.com
