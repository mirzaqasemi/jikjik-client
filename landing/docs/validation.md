# Release validation

Verified locally in isolated Chromium against the production output at `/jikjik-client/`. Publication has not been performed.

- TypeScript checks for the original app and landing passed; repository ESLint passed.
- Required assets and production build passed. Landing runtime is independent of Docker and Matrix.
- English and Persian layouts checked at 320, 390, 768, 820, 1280 and 1366px, with no horizontal overflow in tested layouts.
- Every chat, group and profile gallery image loads; thumbnails select distinct captures. Feature text opens its corresponding screenshot.
- All six skill tabs switch to project-specific explanations, including shadcn/ui. Arrow keys, Home and End work.
- Dialog focus containment, Escape, focus restoration, mobile zoom and image panning passed.
- Mobile menu closes on Escape or an outside tap. Language control retains pill curvature on hover.
- Mobile menu opening and closing both interpolate smoothly; closed links are inert immediately. English/Persian, tablet, desktop hiding and reduced-motion behavior were checked after the transition update. The developer's placeholder dq badge was removed.
- Normal-motion reveal opacity is monotonic. Bottom scrolling remains stable with repeated downward wheel input; anchor navigation returns smoothly to the top.
- Runtime reduced-motion changes stop animation and reveal content. Blink, nod and wing poses were observed.
- Delayed profile image loading retains the same reserved height before and after decoding.
- All five sample people have distinct saved portrait avatars. Actual app captures wait for avatar decoding; no visible fallback initials remain in the captured flows. Direct chat avatar fallback to the other participant was verified in the local app.
- No runtime exceptions or failed production resources in the tested flows.
- Final independent design review: ship; no release blockers found.

These are browser-based checks, not certification on physical iOS/Android devices or every browser engine. Local review captures and test reports remain in ignored `.impeccable/review/`; local capture fixtures and source masters remain in ignored `.matrix/`.
