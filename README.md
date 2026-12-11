# CSS-Isolated Shadow DOM Embed Pattern (`all: initial`)

Zero-dependency Vanilla JS reference pattern for embedding floating voice/support launchers inside WordPress, Shopify, Wix, Webflow, or Squarespace themes without global CSS leaks.

- **Production integrations guide:** [https://voice.universomaoai.com/integrations](https://voice.universomaoai.com/integrations)
- **Support:** `support@universomaoai.com`

## Why Shadow DOM + `:host { all: initial; }`
- Prevents WordPress themes or Tailwind/Bootstrap resets from distorting button spacing, typography, or contrast.
- Keeps z-index (`2147483000`) and keyboard accessibility self-contained.

## Files
- `shadow-widget.js` — Standalone Shadow DOM launcher helper.
- `demo.html` — Minimal local preview page.
- `LICENSE` — MIT License.
