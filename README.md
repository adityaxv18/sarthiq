# SARTHIQ website redesign

This is a separate, static redesign workspace. The supplied HTML references remain untouched in Downloads; the workspace was empty before implementation, so no existing project files or assets were overwritten.

## Run locally

Open `index.html` in a browser, or serve this folder with the VS Code Live Server extension. The page has no build step or package dependencies. Google Fonts and the optional GSAP/Three.js enhancements load from their CDNs; CSS and browser-native interactions provide the base experience.

## What is included

- Responsive, floating glass navigation with desktop services mega-menu and an accessible mobile menu.
- Browser color-scheme detection with a persistent header toggle for manual light/dark mode selection.
- SARTHIQ palette and custom geometric mark, large editorial hero and CSS-drawn product composition.
- Four expandable service divisions with touch/keyboard support and pointer-following illustrations on fine-pointer devices.
- Five project cards and reusable project-details dialog. Status labels distinguish shipped work from concepts; unverified outcomes remain explicit.
- Industries, why SARTHIQ, process, team, insights placeholder, FAQ, enquiry CTA and footer.
- Contact and project dialogs, native validation, reduced-motion support, keyboard focus styling, and progressive scroll reveals.
- Reference-inspired motion port: per-character hero/CTA entrances, typed copy, pointer-reactive hero layers, a pinned desktop project strip with progress, a scroll-linked zoom-out reveal for the Why SARTHIQ copy, velocity-shaped SVG edges, and a reliable visible reveal.
- FAQ answers open and close with a quick, lightweight transition while retaining native disclosure semantics. The service hover artwork is a compact 184 × 146 px desktop preview. Studio profiles use a card-confined spotlight, smoothed tilt capped at ±4°, staggered profession-specific SVG accents, keyboard focus states and reduced-motion fallbacks.
- Optional GSAP/ScrollTrigger motion and lazy-loaded Three.js r128 ambient particles on desktop devices that allow motion and do not request data saving. Mobile uses the same content in a stacked, touch-friendly layout.

## Enquiry delivery

The contact form is intentionally not represented as submitted until a real endpoint exists. In `script.js`, set `CONTACT_ENDPOINT` to a verified HTTPS endpoint that accepts JSON POST data. Until then, a valid submission displays a clear message that no information was sent. No email, phone number, WhatsApp URL or social links have been fabricated.

## Required before final asset handoff

- Replace each `Portrait placeholder` illustration only with an approved team photograph.
- Replace the CSS project mockups only with approved screenshots or production images. No screenshots or team photos were present in the workspace.
- Confirm clinic/manufacturing project facts before publishing case-study claims.
- Confirm maintenance scope and pricing before publishing commercial terms.
- Configure `CONTACT_ENDPOINT` and add only verified phone, email or WhatsApp details.
