# Application developer portfolio

Build the user's requested local Next.js, React, TypeScript, and Tailwind single-page portfolio. The audience is recruiters evaluating an application developer. The supplied brief authorizes the build; implementation details below are developer choices.

Use a near-black background, cyan accent, generous spacing, bold typography, and a code-editor hero illustration. Include hero/contact CTA, skill grid, three data-driven project cards with local SVG placeholder images and live/source links, and a recruiter contact form. Use Aaron as an editable sample name. Clearly identify example projects and placeholder contact details.

Approach: App Router server page with small client components for navigation and form. This keeps static content lightweight while supporting validation. A fully client-rendered page is unnecessary; a backend/email service exceeds the requested functional-looking form. On valid submit, open a mailto draft and explain that the visitor must send it from their email app. No message is claimed to be delivered.

Strictly type project and form data. Require name, email, and message; company is optional. Reject whitespace-only required values and malformed email, preserve entered content, encode all mailto fields. Provide inline accessible errors, keyboard focus, a skip link, responsive mobile navigation, reduced-motion support, and contrast-conscious colors.

Deliver complete source and local run/customization instructions. Verify form behavior, type checking, production build, and desktop/mobile rendering if local browser tooling is available. No hosting is requested.
