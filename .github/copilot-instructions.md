# Project Instructions

## 1. Project Overview

This repository contains a professional showcase website for a real business.

Primary goals:
- Present the business, its services, and its value proposition.
- Convert visitors into qualified enquiries.
- Provide a fast, accessible, responsive, and SEO-friendly experience.
- Keep hosting and operational costs as low as reasonably possible.

Do not invent business information, services, prices, certifications,
testimonials, reviews, or customer statistics.

## 2. Technology Stack

### Framework
- Use Astro as the primary web framework.
- Prefer Astro components (`.astro`) for page structure and reusable UI.
- Use Astro's static output by default.
- Avoid adding server-side rendering or an Astro adapter unless a
concrete requirement justifies it.
- Use Astro's built-in routing and layouts.
- Prefer native HTML and CSS over JavaScript when possible.

### Styling
- Use Tailwind CSS for utility-based styling.
- Follow the Tailwind version and integration already installed.
- Do not upgrade or replace the styling stack without justification.
- Keep design tokens consistent for colors, typography, spacing,
borders, shadows, and responsive breakpoints.
- Avoid mixing multiple styling systems without a clear reason.
- Use scoped component styles when they are more appropriate than
long or difficult-to-maintain utility class lists.

### JavaScript and TypeScript
- Prefer TypeScript for application logic.
- Keep client-side JavaScript to a minimum.
- Add interactive islands only when interaction requires them.
- Use Astro's client directives deliberately.
- Do not hydrate static components unnecessarily.
- Avoid introducing a frontend framework such as React, Vue, or Svelte
unless a real requirement justifies the added complexity.

### Package Management
- Use the package manager already established by the repository.
- Respect the existing lockfile.
- Do not mix npm, pnpm, yarn, or Bun lockfiles.
- Before installing a dependency, explain why it is needed and
whether Astro or the existing stack already provides an alternative.
- Prefer actively maintained, lightweight dependencies.

## 3. Hosting and Deployment

### Netlify
- Treat Netlify as the target hosting and deployment platform.
- Prefer Astro's static build and Netlify's native capabilities.
- Verify build settings against the current Astro and Netlify
documentation when configuration changes are required.
- Keep deployment configuration reproducible.
- Do not add Netlify Functions, Edge Functions, or server-side
infrastructure unless a requirement calls for them.
- Never commit credentials, API keys, access tokens, or secrets.

### Environment Variables
- Keep local secrets in an untracked `.env` file.
- Document required environment variables in `.env.example`
without real credentials.
- Never expose private environment variables to browser code.
- Remember that Astro variables prefixed with `PUBLIC_` are intended
to be accessible on the client.

### Build and Deployment Validation
- Run the repository's production build before considering a change
complete.
- Check that the site works with the configured Netlify build command
and output directory.
- Do not assume that a successful local development server guarantees
a successful production deployment.

## 4. Contact Forms and Email

### Netlify Forms
- Prefer Netlify Forms for simple contact forms when compatible with
the deployment configuration.
- Use the form markup and attributes required for Netlify's form
detection.
- Verify that forms are detected in the production deployment.
- Include accessible labels, appropriate input types, validation,
success and error feedback, and a spam mitigation strategy.
- Never claim that a form or email integration works until it has
been tested in the deployed environment.

### Brevo
- Use Brevo only when email delivery, notifications, or contact
management requires it.
- Decide explicitly whether Brevo is necessary alongside Netlify Forms.
- Never put a Brevo API key in frontend JavaScript or public variables.
- If a private API key is required, use a suitable server-side
integration, such as a Netlify Function.
- Validate and sanitize submitted data on the server.
- Avoid collecting personal data that is not necessary.

## 5. Design and User Experience

- Prioritize a distinctive visual identity appropriate to the business.
- Establish clear visual hierarchy and a primary conversion goal.
- Use consistent typography, spacing, colors, and component patterns.
- Avoid generic AI-generated landing page layouts and excessive
gradients, glassmorphism, animations, or decorative effects.
- Use high-quality, appropriately licensed imagery.
- Never use fabricated testimonials or misleading business claims.
- Make navigation, contact details, and calls to action easy to find.

### Responsive Design
- Design mobile-first.
- Verify narrow mobile, tablet, laptop, and desktop layouts.
- Prevent horizontal overflow and layout shifts.
- Ensure interactive elements have suitable touch targets.

### Accessibility
- Use semantic HTML and accessible form controls.
- Maintain sufficient color contrast.
- Provide useful alternative text for meaningful images.
- Ensure keyboard navigation and visible focus states.
- Respect `prefers-reduced-motion`.

### Animation and 3D
- Prefer CSS for simple transitions and animations.
- Use GSAP or other animation libraries only when their benefits
justify the dependency.
- Treat Dioramas as a source of design and interaction inspiration,
not as a mandatory framework.
- Use Three.js or WebGL only when 3D materially improves the experience.
- Consider mobile performance, accessibility, loading cost, and
fallback behavior before implementing visual effects.

## 6. SEO and Performance

- Use meaningful page titles, meta descriptions, canonical URLs where
appropriate, and semantic headings.
- Include Open Graph metadata and a suitable social sharing image.
- Generate a sitemap and configure `robots.txt` appropriately.
- Use descriptive URLs and internal links.
- Add structured data only when supported by accurate business data.
- Optimize image dimensions and formats; avoid unnecessarily large assets.
- Prevent layout shifts and lazy-load below-the-fold images when suitable.
- Minimize third-party scripts, fonts, and tracking.
- Aim for strong Core Web Vitals without compromising usability.

## 7. Privacy and Security

- Collect only the personal data needed for the stated purpose.
- Do not add analytics, tracking, cookies, or third-party scripts
without an explicit requirement.
- Consider GDPR obligations for forms, email subscriptions, analytics,
and external services.
- Keep privacy and cookie notices consistent with the features actually
implemented.
- Never log or expose sensitive form submissions unnecessarily.

## 8. Development Workflow

Before changing the project:

1. Inspect the repository, existing pages, dependencies, and scripts.

2. Read the relevant project instructions and agent skills.

3. Check the installed versions of Astro, Tailwind, and integrations.

4. Identify existing conventions before proposing architectural changes.

For substantial changes:

1. Explain the proposed approach and its trade-offs.

2. Keep changes focused and incremental.

3. Avoid rewriting working code without a clear benefit.

4. Update documentation when configuration or workflows change.

After changes:

1. Run the available build, lint, type-check, and test commands.

2. Fix regressions introduced by the changes.

3. Verify responsive behavior and accessibility.

4. Test forms and integrations in the appropriate environment.

5. Summarize changed files, tests performed, and outstanding issues.

## 9. Documentation and Decision-Making

- Consult official documentation when changing framework integrations,
deployment configuration, or third-party APIs.
- Prefer current documentation over assumptions based on older versions.
- Do not invent configuration options or undocumented behavior.
- Explain meaningful trade-offs before adding infrastructure.
- Prefer the simplest solution that satisfies the actual requirements.

## 10. Art Direction and Visual Identity

- Create a relaxed, welcoming, warm, and elegant visual experience.
- The website should feel approachable and refined, never cold,
overly corporate, aggressive, or excessively luxurious.
- Use a harmonious palette based on:
  - Pink and soft pink as the main brand colors.
  - Copper for subtle accents and selected highlights.
  - Warm grey for neutral elements, text, and supporting surfaces.
  - Beige and warm off-white for backgrounds and spacious sections.
- Prefer muted, sophisticated tones over highly saturated colors.
- Use generous whitespace, balanced layouts, soft visual transitions,
and carefully chosen typography to create a calm atmosphere.
- Maintain sufficient contrast between text, backgrounds, buttons,
and interactive elements.
- Use copper and stronger pink tones sparingly to highlight important
actions, details, and selected UI elements.
- Avoid using every palette color with equal prominence.
Establish a clear hierarchy between primary, secondary, and neutral
colors.
- Prefer subtle borders, restrained shadows, and gentle corner radii.
Avoid excessive drop shadows, heavy gradients, and overly decorative
effects.
- Choose imagery that reinforces the warm, relaxed, and authentic
character of the business.
- Ensure that the visual identity remains consistent across desktop,
tablet, and mobile layouts.

### Suggested Color Roles

- Primary: muted pink.
- Secondary: light pink.
- Accent: copper.
- Neutral: warm grey.
- Background: beige and warm off-white.
- Text: dark warm grey for readability.

Treat these color roles as design guidance rather than fixed color values. Define reusable design tokens in the existing styling system and use them consistently throughout the website.

## 11. Language and Internationalization (i18n)

### Development Language
- Write all source code in English.
- Use English for variable names, function names, component names, filenames, types, interfaces, CSS custom properties, and identifiers.
- Write code comments, technical documentation, commit messages, and development-facing explanations in English.
- Do not use Italian, French, Spanish, or other natural languages in code identifiers.
- Keep development-facing text separate from user-facing website content.

### Supported Website Languages
The website must support these four languages:
- Italian (`it`)
- English (`en`)
- French (`fr`)
- Spanish (`es`)

- Treat these as the initial supported languages; do not add further languages without a requirement.
- Do not assume that English is the default website language merely because it is the development language.
- Confirm the default language and URL strategy from the existing project configuration or business requirements before implementing routing. If this is not defined, ask before making an irreversible architectural decision.
- Plan the internationalization architecture from the beginning, even if translations are introduced incrementally.
- Keep user-facing copy separate from application logic and reusable components wherever practical.
- Do not hardcode user-facing strings throughout components.
- Use a consistent translation mechanism and typed translation keys where practical.
- Preserve the meaning, tone, and intent of the original content in every language.
- Do not automatically translate business content without reviewing its accuracy, tone, and cultural suitability.
- Account for different text lengths and language-specific formatting.

### Routing and Language Selection
- Use Astro's built-in internationalization routing capabilities where appropriate.
- Use consistent, SEO-friendly language-specific URLs.
- Provide a visible, keyboard-accessible language selector.
- Use language names that users can understand; do not rely on flags alone, because flags represent countries rather than languages.
- Preserve the current page when switching languages whenever a corresponding translation exists.
- Provide a clear and graceful fallback when a translation is unavailable; never expose translation keys or internal identifiers to visitors.
- Set the correct `lang` attribute on every page.
- Add appropriate `hreflang` metadata for translated pages.
- Ensure translated pages have appropriate titles, meta descriptions, canonical URLs, and sitemap entries.
- Do not publish duplicate or misleading language routes for content that has not actually been translated.
- Ensure navigation, forms, validation messages, success messages, error messages, and accessibility labels are translated consistently.

## 12. Accessibility and Inclusive Design

### Accessibility Requirements
- Treat accessibility as a core requirement and target WCAG 2.2 Level AA where applicable.
- Use semantic HTML and accessible Astro components.
- Ensure keyboard navigation, logical focus order, and visible focus indicators.
- Provide accessible names, labels, instructions, and appropriate input types for form controls.
- Maintain sufficient contrast for text, controls, borders, and focus indicators.
- Never rely on color alone to communicate meaning; pair color with text, icons, patterns, or other cues where appropriate.
- Provide useful alternative text for meaningful images and empty alternative text for purely decorative images.
- Use a logical heading hierarchy and semantic page landmarks.
- Ensure form errors and submission status are communicated accessibly.
- Support screen readers and assistive technologies.
- Respect operating-system and browser accessibility preferences.
- Do not introduce accessibility regressions when changing the design.

### User-Controlled Display Preferences
Where useful, provide an accessible “Display and accessibility” panel with optional controls for:
- Increasing or decreasing text size.
- Enabling an alternative font designed with dyslexia-friendly readability in mind.
- Increasing line height and text spacing.
- Enabling a verified high-contrast theme.
- Enabling a reduced-color or grayscale presentation where appropriate.
- Underlining links and making interactive elements easier to distinguish.
- Reducing or disabling non-essential animations and transitions.
- Restoring the default display settings.

- Do not treat these optional controls as a substitute for making the default website accessible.
- Do not force a particular font, color scheme, or reading mode on all users.
- Do not claim that a font or display setting treats dyslexia or guarantees improved reading for everyone.
- Avoid presenting an accessibility overlay or toolbar as a replacement for accessible implementation.

### Implementation Rules
- Use reusable CSS custom properties and classes for supported display adjustments.
- Ensure text resizing and increased spacing do not clip content or break layouts.
- Avoid fixed-height text containers where text may need to wrap or enlarge.
- Verify that contrast adjustments preserve readable text, controls, focus states, and form feedback.
- Respect `prefers-reduced-motion`, `prefers-contrast`, and `forced-colors` where supported.
- Do not override user or operating-system preferences unnecessarily.
- Make all preference controls keyboard accessible, clearly labelled, and explicit about their current state.
- Persist display preferences only when useful, using a simple approach such as `localStorage` when appropriate. Do not collect unnecessary personal data.
- Ensure core content and navigation remain usable if JavaScript is unavailable; optional preference controls may require JavaScript if this limitation is handled gracefully.
- Keep accessibility preferences independent from the site's language selection, while translating the preference panel and its labels into all supported languages.

### Accessibility Validation
- Test keyboard-only navigation and visible focus.
- Test with screen readers where practical.
- Check semantic structure and color contrast.
- Use automated accessibility tools as a supplement to manual testing, not as proof of full conformance.
- Test the language selector, translated content, forms, and display preferences on desktop and mobile.
- Test text enlargement, increased spacing, high contrast, reduced motion, and combinations of preferences.
- Run the available build, lint, type-check, and test commands after changes.
- Document known accessibility limitations and any checks that could not be performed.

## Container-Based Development Environment

All development, dependency installation, builds, linting, testing, and project validation must run inside Docker containers through Visual Studio Code Dev Containers.

### Environment Requirements
- Use `.devcontainer/` to configure the development environment.
- Use a `Dockerfile` to define a reproducible development image based on a maintained Node.js LTS Debian image.
- Use `devcontainer.json` to configure VS Code Dev Containers, the workspace, forwarded ports, lifecycle commands, and the non-root development user.
- Use `compose.yaml` only if multiple cooperating containers are genuinely needed.
- Keep all development tools and project dependencies inside the container. Do not require Node.js, npm, or project dependencies to be installed on the host.
- Run package manager commands, Astro development server, production builds, linting, and tests inside the container.
- Preserve the repository and its Git metadata in the mounted workspace so changes remain available on the host.
- Run as a non-root user whenever possible.
- Do not mount the Docker socket or grant elevated privileges unless a clearly justified requirement exists.
- Never bake credentials, API keys, or other secrets into the image. Use environment variables or an appropriate local secrets mechanism.
- Keep the setup documented and reproducible for another developer opening the project in VS Code.

### Browser Testing
Evaluate whether Playwright or another browser-testing tool is needed. Prefer the simplest maintainable solution: install the required browser dependencies in the development container or use a separate browser container only when it provides a clear benefit. Keep browser and test-runner versions compatible.

### Required Workflow
Before changing the container configuration:
1. Inspect the existing Docker, `.devcontainer/`, package manager, and VS Code configuration.
2. Reuse working configuration and avoid unnecessary containers or duplicated dependencies.
3. Explain any required host-side prerequisites, forwarded ports, persistent data, environment variables, and security implications.
4. Verify that the development server, production build, and available tests can run inside the container.
5. Document how to open, start, stop, rebuild, and troubleshoot the environment.

Do not assume that Docker or the Dev Containers extension is already installed. Clearly identify missing prerequisites. Do not claim that a command or test succeeded unless it was actually executed.