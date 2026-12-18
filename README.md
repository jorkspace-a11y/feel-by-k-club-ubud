# FEEL by K-Club Ubud

Static copy of https://feel-by-k-club-ubud.contact-metapacific.chatgpt.site/ without the host-injected Cloudflare challenge. GitHub Pages serves main at the repository root. Update the static files here and push to publish. Changes in ChatGPT Sites do not sync automatically.

## Viewer performance

The phone hero is selected by the browser. The viewer warms up after first paint and caches four meshes. Without WebGL2, dragging uses a lighter preview and restores full detail on release.

For future changes, check all 14 machines across four categories. Compare the default canvas against the original, test rotation, pinch, reset and photo modes, then repeat with WebGL2 disabled. Verify on physical phones before making device-specific performance claims.

On a mobile tap before warm-up, a lightweight software-rendered mesh responds to gestures while WebGL starts. Full resolution takes over after the first paint and any active gesture. To test this path, delay idle callbacks until after opening the viewer, rotate, release, and confirm the angle persists. Bump asset versions in index.html when changing the viewer scripts together.

## Visit and footer

The #visit footer uses the supplied Meadow Rise design. The six ridges, mist, and wildflowers in img/meadow were rendered ahead of time from the supplied drawing functions (seed 3). The animation runs in CSS with reduced-motion support. Keep the experience buttons in sync with the four categories in feel.js. After edits, test the header visit link, footer filters, contact links and 3D viewer on desktop and mobile.
