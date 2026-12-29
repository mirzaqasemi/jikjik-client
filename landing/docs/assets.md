# Asset provenance

All 14 app captures show the actual React application connected to a local Matrix Synapse server. They were photographed in a fresh isolated Chromium context at 3× pixel density. Diana, Maya, Noah, Sara and Leo are fictional local sample profiles; all conversation content is sample data. No personal account or desktop browser was used. The application interface was not reconstructed.

| Capture family | Actual screen |
| --- | --- |
| chat-desktop | Desktop conversation with Maya; 1280 × 800 CSS pixels |
| chat-mobile | The same conversation at 390 × 844 CSS pixels |
| chat-feature | A separate conversation with Noah |
| contact-search | Real contact search for Maya and chat previews |
| sending-pending | Actual optimistic message while its request is pending |
| sending-retry | Actual failed message and manual retry control |
| group | Unsaved group creation with public/private options |
| group-members | Weekend plans membership list |
| group-invite | Actual invitation dialog with Leo selected; invitation not submitted |
| group-edit | Editable group name, description and avatar controls |
| group-search | Discovery of the public Creative corner room |
| profile | Filled edit-profile form with the sample account's portrait |
| profile-overview | Diana's profile details |
| blocked-contacts | Actual blocked-contact list containing sample Sara |

The pending and failed captures use a deliberately delayed, rejected message request in the isolated local test browser. The app displays its own real sending/error UI. The retry was then allowed through to Synapse and confirmed successful. The test exposed and fixed SDK local-echo handling in `src/services/backend.ts`; it is excluded from Diana's authorship claim.

Screenshot processing is limited to cropping the actual dialog, removing its decorative border/shadow during capture, preserving transparency, resizing and WebP encoding. Proportional clipping removes residual edge pixels. Original aspect ratios and dimensions are recorded in `src/screenshots.ts`; responsive variants reduce download size and high-resolution versions are available in the gallery. No original JPEG/PNG masters are shipped alongside the WebP variants.

The JikJik icon comes from `public/icons/jik-jik-192.png`. Figtree comes from the existing `@fontsource-variable/figtree` package; Vazirmatn from official `@fontsource-variable/vazirmatn` 6.0.1. Both are self-hosted with license files.

Each of the five sample people has a distinct AI-generated studio portrait, created with the built-in image generation tool and uploaded to that sample account in Matrix. They are fictional faces, including the stand-in used for the sample account named Diana; they do not represent photographs of the actual developer or other real people. Portraits use a consistent friendly photographic style with different faces and soft background colors. All affected screenshots and thumbnails were recaptured from the application after the avatars were saved. The group icons use the existing JikJik icon. Portrait masters remain in ignored `.matrix/portraits/`; only their appearance inside actual app captures is shipped.

The original mascot and its transparent eight-pose atlas were generated using the built-in image generation tool: an original butter-yellow clay/plush bird with olive eyes, peach cheeks, orange beak and feet, and a swept speech-bubble curl tuft. The atlas contains neutral, half blink, closed eyes, reopening, nod down, curious tilt, half-open wings and raised wings. It is an original JikJik character rather than a copy of an existing brand mascot. The shipped 1024 × 512 WebP atlas is interpolated on canvas, pauses offscreen and in hidden tabs, and honors reduced motion.

`social-preview.jpg` is a 1200 × 630 composition of the real desktop capture, existing app icon, original mascot and portfolio text. Its metadata uses the expected GitHub Pages URL; publication still requires a successful Pages deployment.
