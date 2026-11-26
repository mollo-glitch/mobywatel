# Motion-design references for Spinka (60fps.design, Designeer, Rare UI)

Scope: concrete motion lessons a team can build without a library (CSS transitions, `@keyframes`, Web Animations API) for a Polish citizen-services mobile prototype. All access on **2026-11-25**. Confidence is per finding: **H** = read directly in source code or page text; **M** = seen in demo video frames or page descriptions; **L** = inferred.

How each site was reached (this affects confidence):
- **60fps.design**: the HTML pages loaded (server-rendered Framer site, read with Playwright and curl). The shot videos are hosted on `video.gumlet.io`, and the session proxy refused that host (HTTP 403), so **no 60fps video was watched or measured**. Findings come from the written shot descriptions and the SwiftUI code on the free "Snippets" pages.
- **designeer.xyz**: Cloudflare's bot challenge blocked every HTML page and the API, in both Playwright and curl. Only `https://designeer.xyz/llms.txt` and `https://designeer.xyz/llms-full.txt` loaded.
- **rareui.com / www.rareui.com**: Vercel Security Checkpoint ("Failed to verify your browser, Code 21", HTTP 429) on all three component pages in headless Chromium. Instead the public repo was shallow-cloned (`git clone --depth 1`, HEAD `0e9f0ef`, committed 2026-11-21). The component source, the docs metadata in `lib/components.ts` (the same text the site shows) and the demo MP4s in `public/componentdemos/` were read, and frames were extracted from the MP4s with ffmpeg and viewed. The code was read only, never executed or installed.

---

## 1. 60fps.design: what it is, how it shows motion, and what transfers

### Takeaway
60fps.design is a large, tagged library of short screen recordings of motion in iOS apps (2,150 shots from 499 apps on the access date). Its free SwiftUI "Snippets" pages carry exact timings, and they share a style: one fast spring that is almost critically damped (response about 0.25–0.35 s, damping fraction about 0.83–0.88), a secondary element that starts about 100 ms after the main one, staggers of about 45 ms, and an explicit `reduceMotion` path that swaps the spring for a 0.06–0.15 s ease-out. That style suits a public-service app. The galleries also show a lot of celebratory, decorative and constantly moving motion that Spinka should not copy.

### Cited Findings
- **What it is.** The homepage title reads "60fps: UI animations from the best iOS apps". On the access date the counters showed Shots 2150, Apps 499, App Sites 96, Motion 83, Snippets 32 and Storyboards 67. Shots are tagged by Gestures (Drag, Flick, Hold, Long Press, Swipe, Tap, Typing and others), Patterns (Card Stack, Carousel, Error State, Loading, Shared Element, Success State, Voice and others), Effects (Blur, Bounce, Morph, Parallax, Spring Physics, Stagger and others) and Elements (Bottom Sheet, Button, Segmented Control, Tabs, Toast and others). (H) — [60fps home](https://60fps.design), accessed 2026-11-25
- **Paywall.** Filter pages show only the first few shots free. The text reads "Access all shot filters with PRO subscription". (H) — [Shared Element filter](https://60fps.design/shots/filter/shared-element), accessed 2026-11-25
- **Shot detail pages** have a long description, tags and "Copy prompt". Example: Peaks Card Scale Morph, a shared-element collapse: "Upon tapping the close button on the full-screen Sleep detail view, the dark modal collapses into its corresponding card position within the Insights dashboard. The polygonal radar graph and sleep score seamlessly scale and reposition to fit the compact card, while surrounding health metric cards, headers, and the bottom navigation bar fade and settle into view with smooth spring easing." Tags: Morph, Shared Element, Shrink, Spring Physics, Tap. (H for the text; the video was not seen) — [Peaks shot](https://60fps.design/shots/peaks-card-scale-morph-interaction), accessed 2026-11-25
- **Shared-element definition on the site:** "Shared element transitions connect two different screens by morphing a single visual piece, such as an icon or image, from one layout into another." (H) — [Shared Element filter](https://60fps.design/shots/filter/shared-element)
- **Tabs:** "Airbnb features springy tab switches inside a search overlay … Netflix scrolls a horizontal pill-tab navigation bar to center the selected tab." Airbnb's own shot: "Switching top category tabs updates the active pill button and reloads content feeds with clean fade transitions." (H) — [Tabs filter](https://60fps.design/shots/filter/tabs); [Airbnb tactile tab button](https://60fps.design/shots/airbnb-tactile-tab-button-interaction)
- **Card stack / carousel with depth:** "CRED uses a three dimensional carousel with spring-loaded physics to let people flip through rewards." CRED Autopay: "An automatic bill card stack cycles through items before expanding into a vertical list on step transition." (H) — [Card Stack filter](https://60fps.design/shots/filter/card-stack); [CRED autopay stack](https://60fps.design/shots/cred-autopay-bills-stack-animation)
- **Typing indicator:** "Honk slides in a typing indicator pill with springy motion and Superlist reveals tasks with realistic typing." (H) — [Typing filter](https://60fps.design/shots/filter/typing)
- **Voice / mic feedback:** "Perplexity features a real-time waveform visualizer that pulses with the track, ChatGPT morphs organic shapes for assistant states, and Grok glows with a pulsing gradient in the input bar." Monogram: "A hold-to-talk voice prompt morphs into a focused mic state with a dynamic liquid blur effect, transitioning to a search pill and content reveal." Avec: "A seamless hold-to-talk voice input interaction that transitions from recording to AI-generated email text with dynamic tooltips." ChatGPT: "An animated organic gradient voice orb collapses and transitions smoothly back to the chat home screen." (H) — [Voice filter](https://60fps.design/shots/filter/voice); [Monogram](https://60fps.design/shots/monogram-tap-and-hold-mic-liquid-blur-pulse-interaction); [Avec](https://60fps.design/shots/avec-hold-and-speak-interaction); [ChatGPT](https://60fps.design/shots/chatgpt-voice-blob-gradient-interaction)
- **Bottom sheet:** Plasma: "An offer card expands into a full dark-mode bottom sheet with smooth spring physics and background blur." (H) — [Plasma sheet](https://60fps.design/shots/plasma-duo-style-bottom-sheet-open-interaction)
- **Success, error and loading framing on the site:** Success is "Designers use spring physics, confetti explosions, and scale animations to stage these celebratory moments." Error is "Duolingo triggers a wiggle animation … Cards slide into view with sudden shakes and scaling text to grab attention." Loading examples include "CRED plays a slot-machine spin with bouncy reward reveals". Calmer examples also exist. Wabi: "A meditative full-screen gradient loading state with glowing orbs that softly blurs and fades into personalized recommendations." Revolut card ready: "A 3D gradient debit card smoothly scales and rotates into place." (H) — [Success State](https://60fps.design/shots/filter/success-state); [Error State](https://60fps.design/shots/filter/error-state); [Loading](https://60fps.design/shots/filter/loading); [Wabi](https://60fps.design/shots/wabi-soothing-loading-fade-reveal-animation); [Revolut](https://60fps.design/shots/revolut-card-ready-animation)
- **Snippet with exact values: Cancel button expands to confirm** ("grows into a full width red Cancel Recording button to ask for confirmation"). The code comment reads "A fast expansion followed by a short, quiet settle", and the code is `reduceMotion ? .easeOut(duration: 0.12) : .spring(response: 0.35, dampingFraction: 0.88)`. A light impact haptic fires on request (`UIImpactFeedbackGenerator(style: .light)`) and a selection haptic on resume. (H) — [snippet](https://60fps.design/snippets/cancel-button-expand-to-confirm-interaction), accessed 2026-11-25
- **Snippet: Dropdown menu expand morph** ("a small topic chip grows into a large rounded card of options and shrinks back into place"):
  - The surface is `reduceMotion ? .easeOut(duration: 0.15) : .spring(response: 0.34, dampingFraction: 0.88)`, with the comment "quick, barely bouncy spring".
  - "The body starts to show 100ms into the growth" (`Task.sleep(... reduceMotion ? 0 : 100)`).
  - The items use `.spring(response: 0.25, dampingFraction: 0.83).delay(0.045 * index)`, with the comment "The first pill appears about 0.13s into expansion; the others follow every 45ms". Under reduced motion they use `.easeOut(duration: 0.12)`. When hiding they use `.easeOut(duration: 0.06)`.
  - Under reduced motion the geometry jumps straight to its final size (`expanded || reduceMotion ? 350 : …`).
  (H) — [snippet](https://60fps.design/snippets/dropdown-menu-expand-morph-interaction)
- **Snippet: Subscribe button change.** It uses `.easeInOut(duration: 0.30)`, or `nil` under reduced motion, with the comment "Keeping the shared letters still makes the small suffix motion readable". Only the changing suffix moves (`suffixY = -7`). (H) — [snippet](https://60fps.design/snippets/subscribe-button-change-interaction)
- **Snippet: Graph scrub highlight.** The values are `.easeOut(duration: 0.12)` for the first highlight ("within roughly seven frames of the 60fps reference"), `.easeOut(duration: 0.16)` for a deliberate catch-up "of about 160ms", and `.easeOut(duration: 0.20)` for the summary returning. All are `nil` under reduced motion. (H) — [snippet](https://60fps.design/snippets/graph-scrub-highlight-glow-interaction)

### Inferences
- **What makes it distinctive:** real production recordings, finely tagged, with a written description of the choreography. It works as a vocabulary for naming motion ("card scale morph", "pill tab", "typing pill") in briefs.
- **Shared motion recipe in the snippets** (L, from 4 snippets only):
  - The primary motion is a near-critically-damped spring of about 0.35 s.
  - Dependent content waits about 100 ms, then staggers at about 45 ms per item.
  - Exits are 2–3× faster than entrances (0.06 s versus 0.25–0.35 s).
  - Reduced motion keeps a very short ease-out fade (0.12–0.15 s) and snaps the geometry. It does not remove all feedback.
- **CSS/WAAPI translation for Spinka** (L; the values were computed by simulating the spring, see section 7):
  - A SwiftUI spring with response 0.35 s and damping fraction 0.88 equals stiffness ≈ 322 and damping ≈ 31.6 at mass 1, with about 0.2 % overshoot, settling in about 500 ms. In CSS: `linear(0, 0.122, 0.345, 0.552, 0.72, 0.837, 0.913, 0.957, 0.981, 0.994, 1, 1.002, 1.002, 1.002, 1.001, 1.001, 1)` over about 500 ms. Most of the movement is done by about 300 ms, so `cubic-bezier(0.22, 1, 0.36, 1)` at 320–380 ms is a close, simpler stand-in.
  - The stagger is `delay: 100 + i * 45` ms in `element.animate()`.
- **Shared element without a library:** use the View Transitions API (`document.startViewTransition` with matching `view-transition-name` on the card and the detail header) where the browser supports it. Otherwise use FLIP: measure both rects, `animate()` the transform from the inverse, and let the surroundings fade in after a delay of about 100 ms, as in the Peaks description.
- **Tabs:** move a single indicator pill between tabs with a short spring (about 0.25 s, ζ ≈ 0.83). Cross-fade the content with opacity only ("clean fade transitions", as at Airbnb) instead of sliding whole pages.
- **Card stacks with depth:** give the cards behind a small offset (for example `translateY(8px * i) scale(1 - 0.04 * i)`) and lower opacity. Move the front card on swipe. Expand the stack into a list using FLIP (the CRED Autopay idea). Do not auto-cycle the cards.
- **Avoid in a public-service app:** the auto-cycling stack (CRED), slot-machine and confetti success moments, wiggles or shakes with "sudden … scaling text", gravity-letter "playful" errors (Elevate), 3D card rotations, liquid-blur mic effects and constantly pulsing gradients (Grok, ChatGPT orb). These are brand-play patterns from fintech and gaming apps, not task-completion patterns.

### Gaps
- No 60fps video was watched or measured, because the proxy blocked `video.gumlet.io`. All timings for 60fps shots other than the 4 snippets are unknown.
- Only the first few shots per filter are visible without PRO. Most snippets (32 in total) were not opened. Only 4 were read.
- No login-transition, toggle or segmented-control shot was examined in detail.

---

## 2. Designeer.xyz: what it is and how it relates

### Takeaway
Designeer is a hand-curated catalogue of resources, not a motion library or component set. On the access date it listed both 60fps and Rare UI, which confirms they are recognised references. Its interactive pages could not be reached (Cloudflare challenge), so no motion of its own could be studied.

### Cited Findings
- "Designeer (https://designeer.xyz) is an independently curated catalogue run by Dhruv Jaradi. It holds 693 published listings in 4 collections (Inspiration, Resources, Tools, Portfolios) and 180 Finds, visual work picked from X and around the web and credited to who made it. Every listing is reviewed by hand; inclusion is editorial and cannot be bought, and paid placements are labelled." (H) — [designeer.xyz/llms.txt](https://designeer.xyz/llms.txt), accessed 2026-11-25
- The Resources collection includes "Motion & 3D: Animation, shaders and three-dimensional assets. (28 listings)". Examples: Three.js, Book of Shaders, Paper Shaders and Motion Primitives ("Animated React components powered by Motion"). (H) — [llms-full.txt](https://designeer.xyz/llms-full.txt)
- It lists "60fps … Recordings of interfaces that move well" (Inspiration → Galleries) and "Rare UI … Unique animated UI components for React (Components, Free)". It also lists portfolios of motion-focused design engineers, for example "Emil Kowalski … Creator of Sonner, Vaul, and animations" and "Rauno Freiberg … Author of Interaction Guidelines at Vercel". (H) — [llms-full.txt](https://designeer.xyz/llms-full.txt)
- **Access:** every HTML page, `/info.md`, `/resources.md` and `/api/catalog?q=motion` returned Cloudflare "Just a moment…" (HTTP 403) to curl. Playwright got the same challenge page. WebFetch could not resolve the host. (H, observed directly)
- A web search found third-party descriptions that disagree: one directory calls it a Figma-to-React tool. The site's own llms.txt describes a catalogue, so the third-party claim is treated as wrong. (M) — WebSearch results, 2026-11-25 (for example [toolify](https://www.toolify.ai/tool/designeer), [completeaitraining](https://completeaitraining.com/ai-tools/designeer.md))

### Inferences
- For Spinka, Designeer is a discovery index: useful for finding motion references, with no motion specifications of its own to adapt.
- The Cloudflare challenge page (not Designeer's design) used keyframe animations with typical micro-timings. This is a curiosity and should not be cited as a Designeer reference.

### Gaps
- The site's own UI motion and its "Finds" clips (motion recordings from X) could not be viewed.

---

## 3. Rare UI and StepPlayer: icon morph, stepped progress, press feedback

### Takeaway
Rare UI (a shadcn registry, built on React and the `motion` library) is distinctive for small, precise micro-interactions. Its springs are short (0.25–0.42 s) with low bounce (0.14–0.3). Every component has an explicit reduced-motion branch that sets `duration: 0`. StepPlayer is a direct model for a progress or onboarding step indicator in Spinka. The active dot widens into a bar that fills over time. The play, pause and replay icon morphs, or cross-fades where a morph would look wrong. The button scales to 0.88 on tap.

### Cited Findings
- **Repo self-description:** "A shadcn registry of rare, ready-to-use components and animations … Every component is animated with Motion, honors `prefers-reduced-motion`, and installs straight into your codebase." `package.json` depends on `"motion": "^12.40.0"`. StepPlayer also needs `flubber`, an SVG path-morph library. (H) — [README](https://github.com/swamimalode07/rare-ui/blob/main/README.md); [lib/components.ts](https://github.com/swamimalode07/rare-ui/blob/main/lib/components.ts), commit 0e9f0ef, accessed 2026-11-25
- **StepPlayer description (as on the site):** "An iOS-style stepped progress track with a play, pause and replay control. The active step stretches into a bar that fills as it plays." Interaction: "The current step stretches into a bar and fills as it runs, then shrinks to a filled dot when it hands off to the next one. Press again to pause mid-fill; the play icon splits into the pause bars as it goes. At the end it fades into a replay arrow. Steps can be clicked to jump." (H) — [lib/components.ts](https://github.com/swamimalode07/rare-ui/blob/main/lib/components.ts) (entry `/components/stepplayer`)
- **Exact timings** (H) — [step-player.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/step-player.tsx):
  - `WIDTH_SPRING = { type: 'spring', duration: 0.42, bounce: 0.14 }` animates the dot ⇄ bar width.
  - `ICON_SPRING = { type: 'spring', duration: 0.32, bounce: 0.22 }` drives the play ⇄ pause path morph.
  - `TAP_SPRING = { type: 'spring', duration: 0.25, bounce: 0.3 }` with `whileTap: { scale: 0.88 }` on the control.
  - `ICON_FADE = { duration: 0.26, ease: [0.32, 0.72, 0, 1] }` cross-dissolves to the replay icon. Comment: "replay has no sensible vertex match, so it cross dissolves instead".
  - The incoming and outgoing icons also scale from `ENTER_SCALE = 0.82` to 1, tied to their opacity.
  - The step colour change uses Tailwind `transition-colors duration-300 motion-reduce:transition-none`.
  - Seekable dots grow to `scale: 1.35` on hover and shrink to `scale: 0.85` on tap.
  - The fill is driven frame by frame with `requestAnimationFrame` against `performance.now()`, and the default step `duration = 4000` ms.
  - Under reduced motion: `transition = shouldReduceMotion ? { duration: 0 } : WIDTH_SPRING`, the tap scale is disabled, and the icon swaps instantly.
- **Accessibility details in StepPlayer** (H) — same file:
  - Minimum hit area `MIN_HIT = 44` px, with an invisible extended button above and below each dot.
  - `aria-label` "Play/Pause/Replay"; the track has `role="group"` with `aria-label` "Step n of N"; the active step has `aria-current="step"`.
  - The code comment says the proportions were "traced from the iOS reference".
- **Demo video frames** (stepplayer.mp4, 11 s at 30 fps, sampled at 5 fps): the track sits in a dark rounded pill with a separate round button. The first step is a long bar with a lighter fill growing left to right, followed by four dots. The icon alternates play ⇄ pause with intermediate morph frames. A "Step 1 of 5" caption sits below. (M) — [public/componentdemos/stepplayer.mp4](https://github.com/swamimalode07/rare-ui/blob/main/public/componentdemos/stepplayer.mp4)

### Inferences
- **What makes it feel natural** (L): the width change is a spring with very little overshoot (bounce 0.14). The icon morph keeps the visual mass continuous (the triangle splits into two bars). Where a morph would look wrong, a quick cross-fade with a slight scale is used instead. The press scale (0.88) is strong but short (0.25 s).
- **Vanilla adaptation for Spinka** (L):
  - Width: `el.animate([{width: from}, {width: to}], {duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)'})`, or `transition: width 420ms linear(...)` using the spring table in section 7. Better still, animate `transform: scaleX` on an inner bar to avoid layout work.
  - Fill: a CSS `@keyframes` from `scaleX(0)` to `scaleX(1)` with `transform-origin: left`, controlled by `animation-play-state` for pause and resume. No requestAnimationFrame is needed.
  - Icon: SVG path `d` interpolation is not portable in CSS. Prefer two stacked icons that cross-fade with `opacity` and `scale(0.82 → 1)` over 260 ms `cubic-bezier(0.32, 0.72, 0, 1)`, as Rare UI does for replay.
  - Press feedback: `:active { transform: scale(0.96) }` with a 100–150 ms transition is enough for full-width buttons. Rare UI's 0.88 is meant for small round icon buttons.
- **Use cases:** an onboarding carousel indicator, multi-step form progress ("Krok 2 z 4"), and a story-style intro. For a public-service app, avoid auto-advancing steps by default. When auto-advance exists (as in StepPlayer), there must be a visible pause control, which StepPlayer has (this also follows WCAG 2.2.2 Pause, Stop, Hide).

### Gaps
- The live page www.rareui.com/components/stepplayer could not be viewed (Vercel checkpoint 429). Behaviour comes from source code and the repo demo video.

---

## 4. Rare UI GridReveal: a loading-to-content reveal for images

### Takeaway
GridReveal is a canvas loading state. It starts as 4 cells and recursively splits the largest cell (180 cells in total) until the real image lands. Its pacing is honest: progress approaches a 0.9 ceiling exponentially and never claims completion before the data arrives. The visual effect is decorative and too heavy for Spinka. The **pacing logic** and the **status pill** are what transfer.

### Cited Findings
- **Description:** "A loading state for AI images that turns into the real picture when it arrives." Interaction: "Press Generate and the frame opens as four cells, then keeps splitting the biggest one in two until it becomes the picture. Busy parts of the image sharpen first, and a status pill sits in the bottom left until it lands. Honors prefers-reduced-motion by holding a still frame." (H) — [lib/components.ts](https://github.com/swamimalode07/rare-ui/blob/main/lib/components.ts)
- **Constants and pacing** (H) — [grid-reveal.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/grid-reveal.tsx):
  - `CELLS = 180`, `OPENING_CELLS = 4`.
  - `HOLD = 0.9`, commented "hold short of the end so the run can never finish before the image does".
  - `WAIT_CAP = 0.72`, commented "the grid stops splitting here while waiting, leaving arrival somewhere to go".
  - `MORPH = 0.055` is the per-cell split time in progress units. `COLOR_MS = 420`.
  - Self-paced progress: `HOLD * (1 - Math.exp(-elapsed / duration))`, commented "never reaches its ceiling, so a job that outruns the estimate keeps creeping".
  - Two-stage exponential smoothing: `eased += (target - eased) * (1 - exp(-dt*5.5))` and `split += (wanted - split) * (1 - exp(-dt*4))`.
  - Each cell eases with a cubic ease-out, `1 - (1 - t)^3`.
- **Performance hygiene** (H) — same file:
  - An IntersectionObserver with `rootMargin: "150px"` stops the requestAnimationFrame loop when the component is off screen ("no reason to animate a frame nobody is looking at").
  - The loop cancels itself once settled ("nothing moves after this, so stop burning frames").
  - `dt` is clamped to 0.05 s.
- **Status pill** (H) — same file:
  - Opacity and layout change over 0.28 s with `ease: [0.4, 0, 0.2, 1]` (Material standard).
  - Caption text swaps with `AnimatePresence mode="popLayout"` (fade 0.28 s).
  - A shimmer sweeps across the text: `backgroundPosition ["105% 0%","-5% 0%"]`, 1.6 s, `ease [0.45, 0, 0.55, 1]`, `repeat: Infinity`, `repeatDelay: 0.5`. It is disabled when `reduce` is on, which falls back to static `text-white/75`.
  - The demo's captions progress through "Starting to generate", then "Creating image", then "Adding detail".
- **Accessibility:** the canvas gets `role="img"` with `aria-label={alt}`, or `aria-hidden` when there is no alt. (H) — same file
- **Demo frames** (imagegen.mp4, 13.8 s, sampled at 2 fps): the finished orange sky image, then a dark empty frame with the pill "Starting to generate", then a grey mosaic of progressively smaller squares ("Creating image"), then a coloured mosaic resolving into the photo. (M) — [public/componentdemos/imagegen.mp4](https://github.com/swamimalode07/rare-ui/blob/main/public/componentdemos/imagegen.mp4)

### Inferences
- **Adaptable to Spinka** (L):
  1. **Honest progress for slow government calls** (document download, a status check). Advance a determinate-looking bar on `p = 0.9 * (1 - Math.exp(-t / estimateMs))`, hold below 0.9, and only complete when the response arrives. Finish with a 200–300 ms ease-out to 100 %.
  2. **A step-by-step status caption** in a small pill that changes text as phases advance (for example "Łączenie z rejestrem…", then "Weryfikacja…", then "Gotowe"). Swap the text with a 280 ms opacity cross-fade. Announce it with `aria-live="polite"` (GridReveal itself does not; other Rare UI components do, see section 6).
  3. **Pause off-screen loops** with IntersectionObserver, and stop the loop when the animation settles.
- **Avoid** (L): the 180-cell mosaic and the infinitely repeating text shimmer, which are decorative. For skeleton screens, a static or very slow shimmer that stops entirely under `prefers-reduced-motion` is enough.

### Gaps
- The live page could not be viewed (Vercel checkpoint). No timing for the mosaic as a whole was measured beyond reading the code.

---

## 5. Rare UI FluidOrb: an ambient "assistant / voice" orb

### Takeaway
FluidOrb is a WebGL shader orb with fractal-noise colour drift, "inspired by ChatGPT's voice mode". It moves constantly without user input. In reduced motion it freezes on one frame. Spinka should treat it as the pattern to avoid for idle state. If a voice or assistant affordance is needed, its motion should be driven by real input level or state changes, not by ambient drift.

### Cited Findings
- **Description:** "An animated WebGL orb with drifting fluid shading, inspired by ChatGPT's voice mode." Interaction: "Ambient — the color patches drift left, right, up, down and diagonally on their own, blending and reforming with no interaction required. Honors prefers-reduced-motion by holding a still frame." Colour options: `#1A73F2` (default), `#FF3B30`, `#F75001`, `#34C759`. (H) — [lib/components.ts](https://github.com/swamimalode07/rare-ui/blob/main/lib/components.ts)
- **Implementation** (H) — [fluid-orb.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/fluid-orb.tsx):
  - A full-screen-quad fragment shader. Time is scaled by `t = u_time * 0.22`, so the drift is very slow.
  - The shading is 3-octave fbm noise with domain warping, mixed white → light tint → colour with a vertical gradient, inside a circle mask.
  - It is drawn with requestAnimationFrame every frame and DPR is capped at 2.
  - Reduced motion is read **once** with `window.matchMedia('(prefers-reduced-motion: reduce)').matches`. There is no change listener, so a preference change after mount is not honoured.
  - Unlike GridReveal, there is **no IntersectionObserver**, so it keeps rendering while off screen.
  - The canvas has no accessible role or label.
- **Demo frames** (fluidorb.mp4, 13.7 s, 1 fps): a soft white-to-blue sphere whose highlights shift slightly between frames. Picking the red and then orange swatches changes the colour (the change appears instant across the 1 s samples). (M) — [public/componentdemos/fluidorb.mp4](https://github.com/swamimalode07/rare-ui/blob/main/public/componentdemos/fluidorb.mp4)
- The 60fps Voice category describes the same family of effects: "ChatGPT morphs organic shapes for assistant states … Grok glows with a pulsing gradient". (H) — [Voice filter](https://60fps.design/shots/filter/voice)

### Inferences
- **What to adapt** (L): the colour logic (white highlight to brand tint, light from the top) can become a **static** CSS `radial-gradient` "assistant" avatar. For voice input, map the microphone level (Web Audio `AnalyserNode` RMS) to `transform: scale(1 + 0.15 * level)` on a circle, or to the heights of 3–5 bars, smoothed with the same exponential smoothing GridReveal uses (`v += (target - v) * (1 - exp(-dt * k))`). The motion then means "I hear you", and it stops when the user stops speaking.
- **Avoid** (L): continuous ambient WebGL motion. It drains battery on low-end phones, distracts, has no semantic meaning, and here ignores live preference changes. If any loop is used, listen for `matchMedia(...).addEventListener('change', …)`, pause it off screen and on `document.hidden`, and stop it after a timeout.

### Gaps
- No measurement of the orb's GPU or battery cost.

---

## 6. Other Rare UI micro-interactions with exact values (press, toggle/icon swap, typing/streaming, voice, toast success/error, OTP/password = login)

### Takeaway
Across the Rare UI library the same tokens recur, and they translate directly to CSS or WAAPI:
- Ease-out `cubic-bezier(0.22, 1, 0.36, 1)` (used in 4 files).
- iOS-like `cubic-bezier(0.32, 0.72, 0, 1)`.
- Tap-scale springs of about 0.25 s with bounce about 0.3.
- Near-critical springs (stiffness 320–520, damping 30–36).
- Exits about 2× faster than entrances.
- Staggers of 16–70 ms.
- A small error shake: x = [0, −5, 4, −2, 0] px over 320 ms.
- A success "draw" of a stroke over 0.3–0.45 s.

One component (StreamingResponse) already uses the plain Web Animations API.

### Cited Findings
- **Shared easing constants** (H):
  - `EASE_OUT = [0.22, 1, 0.36, 1]` in [task-list.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/task-list.tsx), [scroll-progress.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/scroll-progress.tsx), github-activity.tsx and animated-counter.tsx (as `EASE`).
  - `EASE = [0.32, 0.72, 0, 1]` and `EASE_LID = [0.34, 1.1, 0.64, 1]` (slight overshoot) in [delete-button.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/delete-button.tsx).
- **Button press** (H):
  - StepPlayer: `whileTap scale 0.88`, spring duration 0.25, bounce 0.3.
  - VoiceNote: `whileTap scale 0.9` with `TAP = spring 0.25/0.3` — [voice-note.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/voice-note.tsx).
  - DeleteButton: `TAP = { duration: 0.2, ease: [0.32,0.72,0,1] }`.
  - GridReveal demo button: Tailwind `transition-transform active:scale-95`, turned off when disabled (`aria-disabled:active:scale-100`) — [gridreveal demo](https://github.com/swamimalode07/rare-ui/blob/main/app/components/(docs)/gridreveal/demo.tsx).
- **Two-stage confirm button (DeleteButton)** (H) — [delete-button.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/delete-button.tsx):
  - `WIDTH 0.62 s`, `LID 0.6 s (EASE_LID)`, `WALL 0.56 s`.
  - `IN 0.44 s, delay 0.14` with `staggerChildren: 0.07`. `OUT 0.3 s`. `SWAP 0.22 s`. `SETTLE 0.45 s`.
  - A `role="status" aria-live="polite"` sr-only region.
- **Icon/state swap (AI status)** (H) — [ai-status.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/ai-status.tsx):
  - `SWAP = spring 0.5 / bounce 0.15`. `ICON = spring 0.55 / bounce 0.35`.
  - Icon enter from `{scale: 0.5, opacity: 0, rotate: -30, filter: blur(4px)}` and exit to `rotate: 30`.
  - Looping "thinking" glyphs run 2.4 s and 1.2 s with `repeat: Infinity`. They are disabled when `reduced`. The row has `role="status"`.
- **Model picker / menu open-close** (H) — [model-picker.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/model-picker.tsx): `OPEN spring 0.42/0.14`, `CLOSE spring 0.36/0.06` (closing is faster and has no bounce), `SLIDE 0.3/0.12`, `TRACK 0.18/0`, `ROLL 0.42/0.1`.
- **Tab / nav indicator** (H) — [gooey-nav.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/gooey-nav.tsx): `SPRING = stiffness 200, damping 28, mass 1`. Colour fades in over 400 ms and out over 0 ms (`FADE_IN duration-[400ms]`, `FADE_OUT duration-0`).
- **Typing / streaming text (pure WAAPI)** (H) — [streaming-response.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/streaming-response.tsx):
  - Each new word runs `el.animate([{filter:'blur(5px)'},{filter:'blur(0px)'}], {duration: 260, delay, easing:'cubic-bezier(0.2, 0.7, 0.3, 1)', fill:'backwards'})`.
  - In parallel: `el.animate([{opacity:0},{opacity:1}], {duration: 520, delay, easing:'cubic-bezier(0.25, 0.6, 0.35, 1)', fill:'backwards'})`.
  - Optionally a colour "ink" to settled colour over 520 ms.
  - `delay = min(n * 16, 60)` ms, with the comment "words that mount in the same frame stagger in reading order".
  - `GLIDE_MS = 180` with `cubic-bezier(0.25, 0.8, 0.3, 1)`.
  - Dots and pop elements: `POP spring 0.4/0.45`, `SWAP spring 0.35/0.2`, container `staggerChildren: 0.05`.
- **Toast success/error/loading** (H) — [toast.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/toast.tsx):
  - Glyph `POP = stiffness 520, damping 30`. Tile `SETTLE = stiffness 320, damping 36`, commented "critically damped, so the tile eases in without the glyph's bounce".
  - Checkmark/X stroke draw: `DRAW = 0.3 s easeOut, delay 0.1`.
  - `ARRIVAL = 0.32`, commented "sonner's enter slide is 400ms, so the icon waits for most of it before popping in".
  - For a promise result: the spinner leaves with `LEAVE = 0.14 s easeIn`, then the tile gives "one small bump", scale `[1, 1.08, 1]` over 0.4 s.
  - Under reduced motion everything uses `INSTANT = { duration: 0 }`.
- **OTP input (login/verification)** (H) — [otp-input.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/otp-input.tsx):
  - Error shake: `SHAKE = [0, -5, 4, -2, 0]` px on the row, `duration 0.32, easeOut`, skipped when `reduceMotion`. The error ring appears with `ring-2 ring-[#FF3B30]/70 delay-150`.
  - Digits roll in from `y: 110%` with `ROLL_SPRING stiffness 500 damping 34`. When cleared they exit downwards; otherwise they exit upwards.
  - The caret glides between cells with `CARET_SPRING 500/40` and blinks with `duration 1.1, times [0,.5,.5,1], linear, infinite`.
  - On success each cell's outline is drawn with `pathLength 0 → 1`, `0.45 s easeOut`, `delay 0.15 + index * 0.05`.
- **Password input** (H) — [password-input.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/password-input.tsx):
  - `SPRING 520/32`, `LID_SPRING 500/34` (eye icon), `SWAP 0.12 s easeOut`, `REVEAL 0.32 s [0.22,1,0.36,1]`.
  - Characters stagger with `delay: index * 0.04`.
  - The strength or status text has `aria-live="polite"`.
- **Task list (checkbox toggle)** (H) — [task-list.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/task-list.tsx):
  - `FILL 0.24 s`, `POP 0.34 s` with scale `[1, 1.08, 1]`, `TICK 0.22 s delay 0.06`, `STRIKE 0.38 s` (ease-in-out).
  - Reorder spring `320/30`. An `aria-live="polite"` status item.
- **Voice note (mic/audio)** (H) — [voice-note.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/voice-note.tsx):
  - `GLOW = 0.5 s [0.22,1,0.36,1]`, `ICON = spring 0.34/0.2`.
  - The waveform is 40 bars of deterministic amplitudes (`buildWaveform`), not live input.
- **Notification bell** (H) — [notification-bell.tsx](https://github.com/swamimalode07/rare-ui/blob/main/components/ui/notification-bell.tsx): "low damping so it keeps swinging for a bit" (stiffness 220, damping 10). The badge enters with `stiffness 600 damping 20` from `scale 0`.

### Inferences
- **Mapping to Spinka needs** (L):
  - *Button press:* `transform: scale(.97)` on `:active`, 120 ms in and 200 ms out with `cubic-bezier(0.22, 1, 0.36, 1)`. Keep it under reduced motion, because it is feedback, not decoration. Alternatively replace it with a colour or opacity change.
  - *Toggles/checkbox:* move the thumb with a 240 ms `cubic-bezier(0.32, 0.72, 0, 1)` transition. Draw the check with `stroke-dashoffset` over 220 ms after a 60 ms delay (TaskList TICK). Skip the 1.08 pop or make it very small.
  - *Tab/icon state:* cross-fade the outline and filled icons (opacity plus `scale(.9 → 1)`, about 200–260 ms). Move one indicator pill with a ζ ≈ 0.85 spring (`linear()` in section 7), about 350 ms.
  - *Typing indicator (assistant chat):* three dots, each `@keyframes` opacity 0.3 → 1 → 0.3 (and optionally translateY −2 px), 1.2 s, offset by 150–200 ms. Under reduced motion show static "…" plus "Asystent pisze" text. Stream incoming words with the StreamingResponse WAAPI recipe above, but drop the blur (expensive on low-end Android) and keep the 16–60 ms opacity stagger.
  - *Loading → success:* the spinner fades out over 140 ms ease-in, then the success tile and check draw (300 ms, 100 ms delay). This "LEAVE then BUMP" sequence avoids overlapping states.
  - *Error:* the OTP shake (−5/4/−2 px over 320 ms) is small and readable. Always pair it with a colour ring, an icon and text, and replace it with a colour-only change under reduced motion. Add `aria-live` or focus management for the error message.
  - *Login transition:* the OTP success outline stagger (450 ms plus 50 ms per cell) is a calm "verified" moment. Then do a single cross-fade or shared-element move of the app header into the dashboard (View Transitions), not a celebratory sequence.
- **Avoid** (L): the notification-bell swinging (damping 10), the rotating and blurred icon swaps in AI status, infinite "thinking" loops beyond the actual wait, and staggers longer than about 300 ms in total on lists.

### Gaps
- None of these components were run live (site blocked; code intentionally not executed). Values come from source only.
- The exact mapping from Motion's `{duration, bounce}` to stiffness and damping was not verified against Motion's source. Section 7's conversions for those cases are approximate.

---

## 7. Licensing of Rare UI, and spring-to-CSS conversion for Spinka

### Takeaway
Rare UI is **not** plain MIT. It is "MIT + Commons Clause License Condition v1.0 + Attribution". Code may be used and modified inside a product, including commercially. Any shipped part requires a **visible credit link to https://rareui.com** and keeping the copyright notice. Redistributing or selling the components themselves, including "a ported version", is forbidden. For Spinka the safest approach is to reimplement from the **numbers and ideas** recorded here, not to copy code. Any code that is copied verbatim must carry the notice, and the prototype needs a visible credit.

### Cited Findings
- **LICENSE text (key clauses):**
  - "MIT + Commons Clause License Condition v1.0 + Attribution. Copyright (c) 2026 Swami Malode."
  - Permission is granted "to use, copy, modify, merge, publish, and distribute the Software as part of an application, website, or product".
  - "Any project that ships any part of the Software must credit Rare UI with a visible link to https://rareui.com, placed where a visitor or user can find it, such as a site footer, an about page, a credits screen or a README. The credit and the copyright notice above must not be removed from the source you copied."
  - "You may use this Software, including for any commercial purpose, so long as you do not sell, sublicense, or redistribute the components themselves, whether alone, in a bundle, or as a ported version."
  (H) — [LICENSE](https://github.com/swamimalode07/rare-ui/blob/main/LICENSE), commit 0e9f0ef, accessed 2026-11-25
- **README:** "Use, modify and ship the components in anything you build, personal or commercial, closed source included … You may not sell, sublicense or redistribute the components themselves, alone, in a bundle, or ported to another framework … The name Rare UI, the logo and the site design are not covered by the license." (H) — [README](https://github.com/swamimalode07/rare-ui/blob/main/README.md)
- The 60fps snippets have no licence visible in the fetched HTML. (H for absence in the pages read; L that no licence exists anywhere on the site)
- **Spring → CSS `linear()` conversions** (derived by numerically simulating a mass-spring with mass 1 in a local Python script; these are calculations, not quotes; sampled at 17 points):
  - SwiftUI `spring(response .35, dampingFraction .88)` ≈ k 322, c 31.6, ζ 0.88, overshoot about 0.2 %, settles in about 510 ms: `linear(0, 0.122, 0.345, 0.552, 0.72, 0.837, 0.913, 0.957, 0.981, 0.994, 1, 1.002, 1.002, 1.002, 1.001, 1.001, 1)`.
  - SwiftUI `spring(response .25, dampingFraction .83)` ≈ k 632, c 41.7, overshoot about 0.8 %, settles in about 390 ms: `linear(0, 0.137, 0.381, 0.616, 0.784, 0.893, 0.956, 0.989, 1.003, 1.008, 1.007, 1.006, 1.004, 1.002, 1.001, 1.001, 1)`.
  - Motion `stiffness 320, damping 36` (Rare UI toast SETTLE) ≈ ζ 1.01, no overshoot, about 560 ms: `linear(0, 0.135, 0.361, 0.562, 0.714, 0.82, 0.888, 0.931, 0.958, 0.975, 0.985, 0.991, 0.995, 0.997, 0.998, 0.999, 1)`.
  - Motion `stiffness 500, damping 34` (OTP ROLL) ≈ ζ 0.76, overshoot about 2.3 %, about 410 ms.
  - Motion `stiffness 520, damping 30` (toast POP) ≈ ζ 0.66, overshoot about 6 %, about 500 ms. This is already visibly bouncy.

### Inferences
- **Suggested Spinka motion tokens** (L; a synthesis of the values above, not taken from any single source):
  - `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` for entrances and reveals.
  - `--ease-ios: cubic-bezier(0.32, 0.72, 0, 1)` for sheets, toggles and icon swaps.
  - `--ease-in: cubic-bezier(0.4, 0, 1, 1)` for exits.
  - `--ease-standard: cubic-bezier(0.4, 0, 0.2, 1)` for colour and opacity.
  - `--spring-calm`: the SwiftUI 0.35/0.88 `linear()` above, about 500 ms, for shared elements, sheets and the tab pill.
  - Durations: press 120 ms; icon swap 200–260 ms; tab pill 300–350 ms; sheet or dialog 350–420 ms in and 200–250 ms out; page or shared element 400–500 ms; stagger 30–50 ms per item, capped at about 6 items or 300 ms in total.
  - Reduced motion, following the 60fps snippets: replace movement and scale with a ≤ 150 ms opacity cross-fade, snap the geometry, stop all loops, and keep state feedback (colour, icon, text, `aria-live`).
- **Implementation notes** (L):
  - `linear()` easing is supported in current Chromium, Firefox and Safari 17.2+. Provide a `cubic-bezier` fallback first in the cascade.
  - In WAAPI, pass the same `linear(...)` string as `easing`.
  - Check `matchMedia('(prefers-reduced-motion: reduce)')` and listen for `change`. FluidOrb fails at this.
- **Licence decision for the team** (L): ideas and timing values are generally not protected by copyright in the way code is. Re-coding the patterns in vanilla JS/CSS from these notes avoids the attribution and "ported version" questions. If a file is copied, add the copyright notice and a visible "Rare UI — rareui.com" credit (for example on an "O aplikacji" / credits screen). Do not publish the port as a reusable component library.

### Gaps
- No legal review was done. Whether a vanilla re-implementation that closely follows the source counts as "a ported version" is an interpretation question for the team or counsel.
- The `linear()` tables are derived calculations and have not been compared side by side with the original apps' recordings, because the videos were not reachable.
