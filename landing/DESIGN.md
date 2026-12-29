# JikJik landing design

## Overview
A simple brand-led showcase with real product screenshots followed by a frontend case study.

## Colors
Sunshine #f7ce46, ink #242820, background #fdfdf9, secondary text #62655c. Responsive section: #272e24 with light text.

## Typography
Self-hosted Figtree and Vazirmatn. Persian headings have looser line height and no negative letter spacing.

## Layout
1280px maximum width. Alternating screenshot and copy sections collapse below 800px. Compact phone rules below 450px. English is the initial language; Persian switches direction.

## Elevation & Depth
Soft offset shadows for app windows and device frames. Flat tinted feature surfaces. Screenshot captions sit outside the hero stage so they never cover the app interface.

## Shapes
Rounded feature regions and pill actions, with original screenshots inside device frames.

## Components
Pill language switch, mobile navigation disclosure, screenshot buttons, native modal gallery, feature rows, six technology tabs, frontend case study and contact links. Galleries include thumbnails, previous/next, 1–5× zoom and panning. Dialogs support Escape and focus restoration; navigation closes on Escape/outside tap.

Mobile navigation eases in with a small downward movement and fades out before becoming hidden. Closed navigation is inert immediately; reduced motion removes transitions. The hamburger and close icons crossfade with a short rotation. Developer biography starts with the name, without a placeholder monogram or portrait.

## Do's and Don'ts
Preserve accurate frontend/Matrix attribution, reduced-motion behavior and the required-image build guard. Never reconstruct screenshots or claim unsupported features.

Motion: headings and feature regions reveal once as they enter the viewport, with 800–1000ms exponential easing. Content remains visible without JavaScript animation support. Respect prefers-reduced-motion. Device frames stay upright with native 1280:800 and 390:844 screen ratios; use 3× source captures for sharp rendering.
Scroll entries start at 18% visibility with a 12% inset lower viewport boundary. Text enters once; screenshot depth responds reversibly to native scroll. No wheel interception is used. Smooth anchor navigation preserves native touch/trackpad behavior. An original yellow character blinks, nods and flaps with eased pose interpolation and quiet intervals. Live reduced-motion changes stop animation and reveal all content. Dialog WebP captures use proportional rounded clipping to remove edge artifacts; exact dimensions reserve space before loading.
