# Kystleik design system

This is a small, code-based design system built around the existing website. Use it as a shared foundation and extend it when concrete needs arise. It follows the idea of atomic design: simple building blocks are combined into larger patterns, templates, and pages. Atoms, molecules, organisms, templates, and pages describe composition; the number of token levels is independent of those categories.

## Three design token levels

Tokens live in `styles/tokens.module.css`, on the `theme` class applied to `body`. Their values are inherited by components and are available to both server and client components.

1. **Reference / primitive (`--kl-ref-*`)**: raw colors, fonts, and spacing, such as `--kl-ref-color-ocean-800`.
2. **Semantic (`--kl-sys-*`)**: the purpose of a value in the interface, such as `--kl-sys-color-text` and `--kl-sys-color-surface`.
3. **Component (`--kl-button-*`, `--kl-card-*`, `--kl-hero-*`, etc.)**: decisions for a particular component, such as `--kl-button-background`. These generally refer to semantic tokens and can be overridden locally when needed.

Add new values at the reference level, assign them a semantic role, and add component tokens where a component needs its own choices. Avoid using raw colors directly in new components. Tokens are CSS custom properties rather than class names and can support additional themes later. Only one theme exists today; do not claim dark-mode support until its colors and contrast have been tested.

The brand colors come from the existing SVG logo: navy `#0A1F44` and light blue `#CCE5FF`. They are available as brand tokens and guide the colors of surfaces, text, and actions. Preserve them as a starting point, especially because they are already used on merchandise. Check contrast and consistency with existing materials before making substantial changes.

## Components and patterns

- `components/ui/button.js` and `button.module.css` provide a reusable link styled as a button. `variant="dark"` selects the dark variant. Use a native `<button>` for actions that do not navigate, and create an accessible component for that when needed.
- `Cards`, `RichText`, `Shell`, and `Home` in `lib/view.js` are the existing patterns. Visual rules for these and the pages live in `styles/site.module.css`. As patterns grow, move them to their own component directories with dedicated CSS Modules.
- CSS Modules are the default for new components and page templates. Avoid global selectors and names that depend on other components. Sanity images are adapted through the image URL and `next/image`.
- Preserve semantic HTML, keyboard focus, sufficient contrast, reduced motion, and mobile layouts. Use tooling and manual checks for new components; tokens alone do not guarantee accessibility.

## External components and AI

Maintained shadcn components can be added when needed and adapted to the semantic tokens. They have their own requirements and should be introduced for a concrete use case. [AI SDK UI](https://ai-sdk.dev/docs/ai-sdk-ui/overview) provides hooks for AI chat, completion, and structured data, not general buttons or cards. No AI interface is installed on the site. For a future AI feature, assess the current SDK version, service, privacy implications, and UI components at that time.

Run `npm run lint` and `npm run build`, and check Norwegian and English pages on mobile and desktop after changes to the design system.
