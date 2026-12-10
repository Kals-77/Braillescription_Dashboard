# Braillescription — premium redesign

Run `python -m http.server 8000` from this directory and open http://localhost:8000/index.html. No build or package installation is needed. Use the same browser and origin for all pages.

Main pages: index.html, discover.html, order.html, impact.html, admin.html. The original standalone index_Dashboard.html is retained unchanged as a legacy prototype; it is not part of the main navigation and uses its own workflow.

The redesign adds premium.css and enhancements.js. All original assets are retained. The seven tactile symbols and original documentation are used directly. Achievement wording follows the supplied brief. Gallery categories are editorial groupings based on original filenames and ordering; verify them before publication.

Orders, custom products, gallery items and website edits use browser localStorage, as in the original. This is a demonstration, not a production commerce service: no server, payment, shared order database or authenticated admin. Do not collect real customer information. Original checkout only persists customer name and order summary, not delivery details. Uploaded images are limited to 1.5 MB each and browser quota applies.

Validation: all inline and external JavaScript passed Node syntax checks. Browser automation was attempted but Chromium blocked navigation in the execution environment; interactive and responsive behavior still needs manual verification. Suggested checks: add 5 Set twice (₹80 including ₹20 delivery), submit a test order, view/delete it in Admin, add a product, upload a gallery image, edit site title, check Impact filters and image enlargement, test at mobile width.

## Event photographs
Open Admin → Gallery Management, select a photo or enter its project-relative filename, select the event in Photo destination, then Add Gallery Item. Open Impact to see it. Multiple photos per event are supported. Uploads use browser localStorage and are not shared between devices. For public deployment, add actual image files and corresponding markup to the event-photos containers in impact.html. Empty event spaces are intentional.
