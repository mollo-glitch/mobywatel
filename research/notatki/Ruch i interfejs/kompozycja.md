# Visual composition references for the Spinka entry/login screen and visual identity

> **How these notes were gathered (read first)**
> - **Access date for every source: 2026-11-25.** All eight sites were opened directly in headless Chromium (Playwright, 1440x900, deviceScaleFactor 1) or with curl. I looked at every screenshot I describe. Screenshots are in `/tmp/claude-0/-home-user-mobywatel/24486ad4-283a-5470-aea6-5ed5f510060c/scratchpad/ref/kompozycja/` (file names are given in brackets, e.g. [supply.png]). That scratchpad folder is temporary.
> - **Confidence labels:** **H** = I saw it on the page, or read it in computed CSS or source code. **M** = the site states it, but the text is AI-generated or interpreted (Refero DESIGN.md pages), or I inferred it from a single screenshot. **L** = indirect evidence only.
> - **Access limits:**
>   - Third-party image CDNs did not load, so thumbnails on Refero, 21st.dev and Oversight Supply show up as empty frames.
>   - **cdn.21st.dev was blocked**, so I could **not see any rendered 21st.dev component preview**. The 21st.dev findings come from each component's public "About" text, its public demo code (`Usage.tsx`), its tags and licence, and **one** MIT source file fetched from GitHub.
>   - 21st.dev's own source endpoint replied `403 {"error":"Authentication required"}`, and the page says "The component's own source comes with a free account". I did not create an account or get around the gate.
>   - **app.haikei.app (the generator app) was blocked** (ERR_TUNNEL_CONNECTION_FAILED). Haikei findings come from its marketing, generators, pricing and terms pages only.
> - Downloaded content was treated as data. No logins, no accounts.
> - Fonts and animations quoted as "computed" came from `getComputedStyle` and `document.getAnimations()` on page load.

## 1. Entry/login composition beyond "white card on gradient": layouts, light/dark environments, restrained motion, depth, background treatments (incl. SVG generators)

### Takeaway
The most useful references for a credible public-service entry screen are the **editorial, near-monochrome systems with one accent colour**: Refero's Ramp, Steep and Brex style sheets, and the layout of Refero's own style pages. Oversight Supply is useful for its **nested "bezel" panel and two-tone headline**. The best 21st.dev sign-in patterns are **flow patterns** (identifier-first, QR or number-match approval on a phone, pending buttons), not visual effects. For backgrounds, a hand-written **inline SVG `<pattern>` of dots or hairlines**, or a single low-contrast wave/step band, is enough. This is what ooorganize/sssurf on fffuel and Layered Steps/Waves on Haikei generate. Blobs, blurry gradients, holographic/neon/glitch effects and WebGL shaders all signal "generic AI SaaS" and should be avoided.

### Cited Findings

**Refero Styles: catalogue of style references (H for the page, M for DESIGN.md content)**
- The Refero homepage is a centred, light layout. It pairs a **serif display H1 ("kalice", 64px/400)** with a **sans UI face (neueMontreal, 16px/530)** and adds a large pill search bar and prompt chips like "Editorial magazine", "Non-boring enterprise" and "Light minimal SaaS". The only animation on load is a 10s rotating label [refero.png]. H — [Refero Styles](https://styles.refero.design)
- Each style page is itself a **split layout**. The left column holds a large preview, the serif name and an editorial description; the right column holds the DESIGN.md/Tailwind/CSS-variables/tokens panel in monospace [refero-steep.png]. H — [Refero: Steep](https://styles.refero.design/style/75fdb89f-ca64-41b3-af36-7a78bd09448e)
- Refero says its data is interpreted: "Source measurements are normalized; roles and recommendations are interpreted… HTML examples are reconstructions, not source components." The extracted text also contradicts itself. The Wise palette says lime should not be promoted "to the primary CTA color", but the DO list says to use lime "exclusively for primary action fills". Brex's Ember is described both as "decorative… low-frequency emphasis" and as the colour for "exactly one purpose per region: the primary action". **Treat Refero style sheets as directional (M), not authoritative.** — [Refero: Steep](https://styles.refero.design/style/75fdb89f-ca64-41b3-af36-7a78bd09448e), [Refero: Wise](https://styles.refero.design/style/367c0c6e-73a7-441c-a8ff-91d139ac60dc), [Refero: Brex](https://styles.refero.design/style/b58d92f6-68a8-4358-8fc9-6ea58e6d483b)
- **Ramp**, "Editorial finance desk… a single neon highlighter":
  - The interface is near-monochrome: warm off-white canvas Bone `#f4f2f0`, white cards, Hairline `#e5e7eb` borders, Ink `#0c0a08` text.
  - One chartreuse accent `#e4f222` "appears only where money moves — CTAs, live counters, active states".
  - Components are "flat, hairline-bordered, and shadow-free: cards rest on borders, not shadows". Radii are 6px buttons/tags, 10px inputs, 16px cards.
  - Don'ts: "Don't center body text or headlines… consistently left-aligned"; "Don't add decorative gradients, illustrations, or stock photography".
  - Motion is "moderate and utility-focused rather than decorative".
  - M — [Refero: Ramp](https://styles.refero.design/style/b38702a0-75ab-474c-9106-00b624535825)
- **Steep**, "serif analytics on warm paper":
  - The system is ~97% achromatic. One peach accent surface `#fbe1d1` is used "at most once per page", with Sienna `#5d2a1a` as its ink.
  - "Product surfaces… presented as floating artifacts around the headline, not nested in a dashboard shell."
  - "Don't apply drop shadows to content cards… only floating product artifacts earn elevation."
  - Each filled pill button is paired with a ghost pill.
  - M — [Refero: Steep](https://styles.refero.design/style/75fdb89f-ca64-41b3-af36-7a78bd09448e)
- **Brex**, "White concrete, single ember":
  - Dark surfaces (Abyss `#000710` footer, Carbon `#15191e` announcement bar) frame a white body, creating "a hard light/dark bookend that makes the white sections feel taller".
  - "Don't use shadows for card elevation… relies on Paper/Fog contrast and 1px Mist borders."
  - Radius is 12px on every interactive surface and 6px on tags. "Don't mix border-radius values within a component group… never 8px or 10px as compromises."
  - M — [Refero: Brex](https://styles.refero.design/style/b58d92f6-68a8-4358-8fc9-6ea58e6d483b)
- **Wise**: "Invert section backgrounds from white to Forest Ink to create rhythm". "Pair a filled primary CTA with an underlined text link as the secondary action — never two filled buttons side by side". "Don't introduce gradients, drop shadows beyond hairline borders, or decorative blurs — the system is flat by design." M — [Refero: Wise](https://styles.refero.design/style/367c0c6e-73a7-441c-a8ff-91d139ac60dc)
- Refero names every style with a **one-line material metaphor plus a single accent**, for example "Typeset terminal on white paper" (Vercel), "warm paper notebook" (Notion), "Warm cream editorial spread" (Intercom), "midnight precision instrument" (Linear). H — [Refero Styles](https://styles.refero.design)

**Oversight Supply: app-shell and hero composition (H)**
- The layout is a floating left **sidebar card**, rounded and white, on a warm light-grey canvas. Nav icons are filled and monochrome, with right-aligned counts (192, 70, 189).
- The hero is a **nested "bezel" panel**: a white outer frame with a thin gap around an inner light-grey panel. On the right sit **three tilted, stacked template cards** (dark, rust-orange, white) with soft drop shadows. These cards are the only strongly elevated objects [supply.png].
- The primary button is a black pill with a warm orange glow below it. The secondary button is a white pill with a hairline border. The eyebrow chip is uppercase and tracked, with an orange dot ("FOR CLAUDE, CURSOR, V0 & MORE").
- No CSS animations were running at load.
- H — [Oversight Supply](https://supply.madebyoversight.com)
- Its free sections are named "Scroll story" (Signal & Soil, Condensation, Transmission, Florilegium, Joiner) plus a "Portfolio hero" (Collage). The previews did not load, so I could not assess them. H (names only) — [Oversight Supply](https://supply.madebyoversight.com)

**Bencho: interaction library, motion tokens (H)**
- The hero is centred on white. **Halftone dot fields** fade in from the left and right edges but stay out of the text area. One black pill CTA. Below it, a row of grey "verb" chips (Hover, Press, Drag, Slide, Swipe, Type, Select, Loading) and block cards on a 6% ink tint (`rgba(23,24,26,0.06)`) with **28px radius and no shadow** [bencho.png]. H — [Bencho](https://bencho.dev/)
- Load animations (computed):
  - `hero-rise` 620ms on six hero elements (a staggered rise)
  - `logo-pop` 360ms
  - `block-in` 420ms
  - `hdl-meta` 220ms
  - `pro-banner-hue` 8000ms (only on the promo banner)
  - H — [Bencho](https://bencho.dev/)
- Button transitions (computed):
  - Main buttons: `transform 0.24s cubic-bezier(0.28, 1.3, 0.36, 1)` (a slight overshoot spring), `opacity 0.18s`, `background 0.2s`, `color 0.16s`.
  - Other buttons: `scale 0.16s cubic-bezier(0.22, 1, 0.36, 1)` or `scale 0.2s cubic-bezier(0.3, 0.9, 0.4, 1)`.
  - Every button has `border-radius: 999px` and no shadow.
  - H — [Bencho](https://bencho.dev/)
- Its tagline for tactile feedback is "Alive to the touch — Every block answers your hand. Press Send." Blocks relevant to auth include **One-time code**, **Label input**, **Rolling counter** and **Toast stack**. I could not open the block internals. The `/blocks/...` URLs rendered the homepage grid, and the inputs were not in the DOM before interaction. H (names) — [Bencho](https://bencho.dev/), [Bencho: one-time-code](https://bencho.dev/blocks/one-time-code)

**Piixpal and Stick It Up: playful "living" decoration (H). Mainly lessons in what to avoid.**
- **Piixpal**:
  - The page sits on a dotted-grid canvas. The giant pixel wordmark is built from square cells and uses a **hard lime offset shadow** for depth: no blur, a solid colour shifted a few pixels.
  - Pixel creatures "crawl on your headings… perch on your buttons", are "cursor-shy", and can be "draggable / throwable".
  - Computed animations: `dot-hop` 3.6s and many `twinkle` loops of 2.7–5.4s [piixpal.png].
  - Distribution: "One script tag, zero dependencies". The full bundle is "about 265 KB gzipped" via jsDelivr.
  - H — [Piixpal](https://piixpal.dvkk.dev), [Piixpal install](https://piixpal.dvkk.dev/components/install.html)
- **Stick It Up**:
  - The H1 is Geist 72px/400 with **sticker icons set inline inside the headline text** (globe, flame, peace hand). More stickers float around the hero with white die-cut outlines and drop shadows.
  - Computed animations: `pop` 650ms and `float` 5–7s loops. The pack advertises "Drag, tilt and pop built in" [stickitup.png].
  - H — [Stick It Up](https://stickitupx.com/)

**Haikei: SVG background generator (H for the marketing pages; the app itself could not be reached)**
- Haikei recommends itself for exactly this use: "Whether you are designing **login screens**, banner backgrounds… Select one of our generators, choose your canvas size and add your brand colors". It suggests starting with "Blob scene, Low poly grid, or Layered waves". H — [Haikei](https://haikei.app/)
- Generators listed include:
  - Blob ("Originating with Blobmaker")
  - Wave
  - Blurry Gradient
  - Circle Scatter
  - Blob Scene
  - Layered Waves
  - Stacked Waves
  - Blob Scatter
  - Low Poly Grid ("crumpled paper effect")
  - Layered Peaks
  - Stacked Peaks
  - Polygon Scatter
  - Layered Steps
  - Stacked Steps ("textured backgrounds using shades of a given color")
  - Symbol Scatter
  - …and more (the list was truncated in my capture)
  - H — [Haikei generators](https://haikei.app/generators/)
- Pricing: the Basic plan is free with "No credit cards, no signup, 15 generators… Export as SVG and PNG, Unlimited SVG downloads, Unlimited medium resolution PNG downloads, 9 basic canvas templates". The Pro plan is "Coming soon". H — [Haikei pricing](https://haikei.app/pricing/)
- The Haikei landing page is dark and uses a lavender-purple pill CTA and a blue-green blurry-gradient demo canvas [haikei.png]. This is the "purple AI gradient" look the brief says to avoid. H — [Haikei](https://haikei.app/)

**fffuel: SVG generators (H)**
- fffuel describes itself as "a collection of color tools and free SVG generators for gradients, patterns, textures, shapes & backgrounds" and lists about 60 tools. Most relevant here:
  - nnnoise (noise texture)
  - gggrain (grainy gradient)
  - ooorganize (SVG grid patterns)
  - sssurf (waves)
  - rrrepeat (repeating shapes)
  - ssspot (organic speck patterns)
  - rrreplicate (line patterns)
  - sssquiggly (wavy lines)
  - eeencode (SVG to Base64 for CSS)
  - rrrasterize (SVG to PNG)
  - H — [fffuel](https://www.fffuel.co/)
- **nnnoise** builds noise textures to tile "via CSS background images… instead of having a solid-colored background, you could generate a very subtle SVG texture… for a more organic feel". Controls: fractal noise vs turbulence, frequency, opacity, light-source colour, surface scale, elevation, specularity. H — [fffuel nnnoise](https://www.fffuel.co/nnnoise/)
- **gggrain** uses SVG filters (`feTurbulence`, `feComponentTransfer`, `feColorMatrix`). fffuel warns: "The resulting SVG files are lightweight in size, but they can require a lot from the CPU to render because of the way SVG filters work… turn the resulting gradients into a raster image format like JPEG, WebP or AVIF." H — [fffuel gggrain](https://www.fffuel.co/gggrain/)
- Measured output size in the DOM:
  - **sssurf**: the default wave SVG was **~1.3 KB** (12 elements).
  - **ooorganize**: the default 12x12 dot grid was **~8 KB** (170 elements). The default colour is purple `hsl(261, 60%, 38%)`.
  - The ooorganize patterns "are designed to be seamless when tiled" [fffuel-sssurf.png, fffuel-ooorganize.png].
  - H — [fffuel sssurf](https://www.fffuel.co/sssurf/), [fffuel ooorganize](https://www.fffuel.co/ooorganize/)
- llleaves warns that the heavy maths "can become slow to use in certain browser" (a note dated February 2022). H — [fffuel llleaves](https://www.fffuel.co/llleaves/)

**21st.dev: landing composition (H)**
- The hero uses a **lavender/blue blurred swirl gradient**, an extra-bold tightly tracked headline ("Just copy-paste real designs.") and an electric-blue CTA [21st.png]. "Top today" featured "Liquid Metal Hero", "Hover Preview" and "Hero ASCII". The popular list is dominated by "shader-animation", "web-gl-shader", "background-paths", "animated-glowing-search-bar", "dotted-surface", "wireframe-dotted-globe" and "liquid-shader". H — [21st.dev](https://21st.dev/)

### Inferences
- **Recommended entry composition 1: asymmetric editorial split.** This combines Ramp/Steep/Brex and Refero's own style pages.
  - **Left (~5/12):** left-aligned content. An uppercase tracked eyebrow ("PROTOTYP · DANE FIKCYJNE"), a large display headline, a short lead paragraph, then the sign-in actions. One filled primary button plus a text-link secondary, following the Wise rule.
  - **Right (~7/12):** a **single "floating artifact"**, such as a fictional ID or document card or a phone showing an approval prompt. Per Steep's rule, it is the **only** element with a real shadow, set on a warm-paper or tinted panel.
  - **Mobile:** the artifact collapses above the form at reduced size, or is hidden.
- **Recommended entry composition 2: the flow is the hero.** The visual is the sign-in mechanism itself: a QR code or a number-match ring next to a stylised phone (see 21st.dev number-match and QR login below). This fits a citizen-services app, where signing in from a phone is the core story, better than any abstract illustration.
- **Recommended entry composition 3: Supply-style bezel.** One inner panel inside a hairline outer frame on a slightly darker canvas, with a two-tone headline. This gives depth without glass or gradients. Keep the radii moderate (12–16px), not Supply's or Bencho's 24–28px.
- **Light vs dark:**
  - Default to **light, warm paper** (Ramp's Bone `#f4f2f0` direction), which reads as official and documentary.
  - Use dark as a **frame**, Brex-style: a dark top status/announcement strip or footer, or a dark artifact panel. Avoid a fully dark "midnight shader" login.
  - Offer a proper dark theme through tokens, as separate surface/ink pairs, not by inverting colours.
- **Backgrounds suited to a trustworthy public service** (pick one at most):
  - (a) A dot or hairline grid at 4–8% ink opacity, ooorganize-style, written as an inline SVG `<pattern>` with one `<circle>`. That is a few hundred bytes, against the ~8 KB of the explicit 12x12 export.
  - (b) A single **Layered Steps / Stacked Waves** band along the bottom or one edge, in 2–3 tints of the accent, ~1–2 KB inline SVG (sssurf scale).
  - (c) A very subtle **noise/grain** overlay at ≤5% opacity, ideally **rasterised to a small tiling WebP/PNG**, or used as a small `feTurbulence` tile. fffuel itself warns about the CPU cost of filters.
  - Avoid blobs, Blob Scene, Blurry Gradient, Low Poly, holographic, neon, psychedelic, glitch, watercolour, 3D "dddepth" shapes and WebGL shaders. They read as decorative SaaS or AI, and some carry a real performance cost.
- **Restrained motion for entry:**
  - One staggered rise on first paint (Bencho's 620ms is the upper bound; 300–450ms is safer for repeat visits).
  - A press spring on buttons (`cubic-bezier(0.28,1.3,0.36,1)` at ~240ms, Bencho).
  - A countdown ring or QR "scan" pulse only while waiting for approval.
  - Skip all decorative loops in `prefers-reduced-motion: reduce`. **No ambient "living" elements** (Piixpal creatures, floating stickers, orbiting icons, border light beams) on a login screen. They distract while the user is entering credentials.
- **Lighting and depth without glassmorphism:** use hairline borders plus a tonal step between surfaces (Paper/Fog) as the elevation primitive. Reserve one soft, large-radius shadow for the single hero artifact. A Piixpal-style **hard offset shadow** (solid colour, 0 blur) is an option for one focal element. It is distinctive and cheap, but should stay very subtle in a government-adjacent context.
- **Avoid:**
  - Haikei's and 21st.dev's own lavender/purple-blue gradient look.
  - Centred hero plus pill search, the generic SaaS layout.
  - 28–32px radius cards.
  - Two filled buttons side by side.
  - Anything that imitates official government branding: the eagle, gov.pl red, official app names. Spinka is unofficial.

### Gaps
- The Haikei generator app (app.haikei.app) was blocked, so I could not measure Haikei export size or SVG structure, or see the full generator list.
- Rendered previews of 21st.dev components (cdn.21st.dev blocked), Oversight Supply section previews and the Refero preview images did not load. The visual claims about them rest on text descriptions.
- I could not check whether Piixpal honours `prefers-reduced-motion`. A grep of the static HTML found no match, but the logic may be in its JS bundle.
- nnnoise rendered a blank canvas in the headless capture (probably a transparent default at low contrast), so I have no measured noise-SVG size.

## 2. Typography hierarchy and type pairing

### Takeaway
Distinctive references get their hierarchy from **one expressive display face, set large and tight, plus one quiet sans**. The display face is a serif (Refero kalice, Steep Signifier), a heavy grotesque (Wise Sans 900) or a characterful grotesque (Bricolage, Plus Jakarta, Tasa Orbiter); the sans is usually Inter. Hierarchy then comes from **size, tracking and grey value** rather than many weights. Two recurring small devices are **two-tone headlines** (grey phrase plus black phrase) and **uppercase, tracked micro-labels**.

### Cited Findings
- Refero homepage (computed): H1 **kalice 64px/400** (serif), H2 kalice 52px/400. UI and body **neueMontreal 16px/530**, small text 12–13px/500, H3 neueMontreal 20px/600. H — [Refero Styles](https://styles.refero.design)
- Ramp (Refero):
  - One face (lausanne) at **weight 400 only**, so that "hierarchy comes from size and tracking". The scale is a Minor Third (1.2) from 16px; display is 64px with line-height 1.0.
  - Uppercase micro-labels at 10px take +0.018em tracking.
  - Fallback is "Inter, IBM Plex Sans, or Söhne".
  - M — [Refero: Ramp](https://styles.refero.design/style/b38702a0-75ab-474c-9106-00b624535825)
- Steep (Refero):
  - Signifier serif at 400 only, in sizes 44/64/90px, tracked -0.015 to -0.025em.
  - Body in Söhne with "half-step weights (430, 450, 480)… without jumping to bold".
  - Fallbacks: "GT Sectra, Tiempos Headline, Source Serif 4, or ui-serif/Georgia".
  - M — [Refero: Steep](https://styles.refero.design/style/75fdb89f-ca64-41b3-af36-7a78bd09448e)
- Brex (Refero): Inter with "aggressive negative tracking (-0.01 to -0.03em) at every size" (-0.03em at 72px, -0.02em at 36px, -0.01em at ≤24px). A Flecha display face is used only for hero statements. Body paragraphs are left-aligned with a max-width of about 640px. M — [Refero: Brex](https://styles.refero.design/style/b58d92f6-68a8-4358-8fc9-6ea58e6d483b)
- Wise (Refero): Wise Sans 900 for display ("Used sparingly: hero, section openers"), with Inter for the rest. "Inter does the quiet work while Wise Sans shouts." M — [Refero: Wise](https://styles.refero.design/style/367c0c6e-73a7-441c-a8ff-91d139ac60dc)
- Oversight Supply (computed):
  - H1 **Tasa Orbiter 52px/500**, H2 28px/500, H3 14px/500. Body is Inter 15px, UI 13px.
  - The **two-tone headline** puts "Premium website templates," in mid-grey and "ready for Claude." in black. Section titles repeat the device ("Webflow picks, **hand-selected by Oversight.**" with the second half in grey).
  - H — [Oversight Supply](https://supply.madebyoversight.com)
- Bencho (computed): H1 **Plus Jakarta Sans 52px/600**, H2 44px/600, body Inter 16px. In the subtitle, key phrases are darker inside a grey sentence ("A library of **interactive React components** and **micro-interactions**…") [bencho.png]. H — [Bencho](https://bencho.dev/)
- Piixpal (computed): **Bricolage Grotesque** H1 60px/760, H2 68px/760, body 19.5px/400, plus the **Silkscreen** pixel font for small labels ("NO.01 · CRAWL"). H — [Piixpal](https://piixpal.dvkk.dev)
- Stick It Up (computed): **Geist** H1 72px/400, H2 48px/400, with **Geist Mono** for the `npm i` command. H — [Stick It Up](https://stickitupx.com/)
- fffuel uses **Space Grotesk** everywhere. Haikei uses the system stack (`-apple-system`) at H1 72px/700. H — [fffuel](https://www.fffuel.co/), [Haikei](https://haikei.app/)

### Inferences
- **Suggested pairing direction for Spinka:**
  - A display face used only at ≥28px: a serif for an "official document / editorial" feel, or a characterful grotesque for "modern civic".
  - Plus one workhorse sans for everything else.
  - Pick **2–3 weights total** and use grey value (ink/secondary/tertiary) for hierarchy, as Ramp and Steep do.
- **Polish diacritics are a hard requirement** (ą ć ę ł ń ó ś ź ż, uppercase too). Several faces above are commercial (Söhne, Signifier, lausanne, Wise Sans, Flecha) and cannot be used.
  - Open-licence candidates worth testing: Inter, Geist, Plus Jakarta Sans, Bricolage Grotesque and Source Serif 4, which Refero itself names as a Signifier fallback.
  - *This research did not verify their licences or Polish glyph coverage.* Check them before adopting.
- Use tight negative tracking on large headings (-0.02 to -0.03em) and positive tracking on small uppercase labels (+0.04 to +0.08em). This one rule gives an "editorial" feel without extra decoration.
- A two-tone headline suits an entry screen, e.g. "Twoje sprawy urzędowe" in grey + "w jednym miejscu." in ink. Check that the grey part passes WCAG AA contrast at its size.
- Keep body text left-aligned (Ramp, Brex). Centring is acceptable for a one-line headline only.

### Gaps
- I did not measure line-heights or tracking from live CSS on Supply, Bencho or Piixpal (only size and weight). Ramp, Steep and Brex tracking values are Refero's interpretations (M).
- I did not test any candidate font for Polish glyph quality.

## 3. Elevation, borders, surface contrast, icon consistency

### Takeaway
Across the references, **borders and tonal surface steps carry elevation, not shadows**:
- Ramp, Brex and Wise are explicitly flat.
- Bencho cards are a 6% ink tint with no shadow.
- Steep allows a shadow only on "floating product artifacts".

Shadows are reserved for one focal object (Supply's stacked cards, Steep's artifacts). Each system keeps a **small fixed radius scale** and refuses in-between values.

### Cited Findings
- Ramp: "Express card elevation with 1px #e5e7eb borders on #ffffff fills — avoid box-shadow except for the nav's inset white highlight". Radii: 6px buttons/tags, 10px inputs, 12px wash cards, 16px content cards. M — [Refero: Ramp](https://styles.refero.design/style/b38702a0-75ab-474c-9106-00b624535825)
- Brex: canvas Paper `#ffffff` with Fog `#f3f3f7` for section contrast and 1px Mist borders. 12px radius on everything interactive, 6px on tags, "never 8px or 10px as compromises". Body text Graphite `#60646c`, helper text Pewter `#6f737b`. M — [Refero: Brex](https://styles.refero.design/style/b58d92f6-68a8-4358-8fc9-6ea58e6d483b)
- Steep: radii are 9999px buttons, 24px cards, 16px inputs/small cards, 20px elevated cards. Named elevation levels: "Floating Product Artifact", "Modal / Overlay Card", "Dropdown / Popover". M — [Refero: Steep](https://styles.refero.design/style/75fdb89f-ca64-41b3-af36-7a78bd09448e)
- Wise: pills (9999px) for buttons, tags and nav; 10px for cards and inputs; 28px for large cards. Elevation levels: Cards, Elevated panels, Input/button focus, Icon containers. M — [Refero: Wise](https://styles.refero.design/style/367c0c6e-73a7-441c-a8ff-91d139ac60dc)
- Bencho (computed): block cards have `border-radius: 28px`, background `rgba(23,24,26,0.06)`, `box-shadow: none`. Buttons have 999px radius and no shadow; one inner control has 11px radius. H — [Bencho](https://bencho.dev/)
- Oversight Supply [supply.png]:
  - The sidebar and the info cards are white on a light-grey canvas with large radii.
  - The hero uses a nested frame (white outer bezel, grey inner panel).
  - Only the tilted template stack gets a strong drop shadow.
  - Status chips are colour-coded tints ("FREE" green, "AI-READY" lavender).
  - Sidebar icons are a single filled, monochrome set.
  - H — [Oversight Supply](https://supply.madebyoversight.com)
- 21st.dev's app-shell preview uses outline icons (Home, Components, Themes, Templates, Apps, Icons, Video) in one consistent stroke style, light-grey selected states and "New" tint badges [21st.png]. Most listed components depend on `lucide-react`. H — [21st.dev](https://21st.dev/), [21st.dev sign-in list](https://21st.dev/community/components/s/sign-in)
- Piixpal draws depth with **hard, unblurred offset shadows** in lime on its wordmark, code panel and buttons [piixpal.png]. Stick It Up uses **white die-cut outlines plus a soft drop shadow** on stickers [stickitup.png]. H — [Piixpal](https://piixpal.dvkk.dev), [Stick It Up](https://stickitupx.com/)

### Inferences
- **Suggested token set for Spinka:**
  - Surfaces: canvas (warm off-white), surface (white), sunken (canvas -3% L), and inverse (deep ink for the dark frame).
  - Borders: hairline 1px at about `#e5e7eb` equivalent, plus a stronger 1px for inputs.
  - **Two shadows only**: `focus` (a ring, not a shadow) and `artifact` (one soft, large-blur shadow for the hero object and modals).
- **Radius scale: 6 / 10 / 14** (chips / inputs and buttons / cards), or a 12-everywhere rule like Brex. Avoid 24–32px cards and pill-everything for a public-service tone. Pills suit chips and toggles.
- **Icons:** one family, one stroke width (e.g. 1.5px outline at 20/24px), one corner style. Use filled variants only for the active nav state. Supply's filled sidebar set and 21st.dev's outline set each stay consistent internally. Do not mix the two inside a component.
- **Status colour:** use tinted chips (Supply) rather than saturated fills. Reserve the single brand accent for the primary action, as all four Refero fintech sheets agree.

### Gaps
- I did not extract actual shadow values (`box-shadow` strings) from Supply or Refero. Refero's shadow tokens were labels only in the text dump.
- I found no reference page that documents its icon grid or stroke rules. The icon observations come from screenshots only (M).

## 4. 21st.dev: real login/auth/sign-in and form-field components (structure, focus, password toggle, validation, loading, success)

### Takeaway
The 21st.dev sign-in catalogue holds two groups:
- **Effect-driven cards to avoid**: "Liquid Glass Sign-in", "Smoke Login", "Sign in card" with "animated light beams traveling along the borders", "Modern Animated Sign In" with orbiting tech icons, and dark-blue radial-gradient cards.
- **Well-specified flow components worth studying.** Identifier-first login, QR-scan login with password fallback, number-match push approval, push-approval verification and the Dice UI `usePending` pattern all document debounced detection, in-button progress, disabled alternatives, `aria-live` announcements, focus moved to the result heading, expiry states and `prefers-reduced-motion`.

### Cited Findings
- The sign-in category page says "Find 28 sign-in React components built with Tailwind CSS", while its filter chip shows "Sign-in 96". The two counts disagree. Listed titles include:
  - Pro Sign-in Animation
  - Modern & Stunning sign in
  - Clean & Minimal sign in
  - Split Sign In Form
  - Magic Link Sign In
  - Smoke Login
  - Liquid Glass Sign-in
  - Identifier First Login
  - QR Code Scan Login Form with Password Fallback
  - One Time Password Sign In Card
  - Number Match Sign In
  - Push Approval Card
  - Auth Divider
  - Pending
  - Family Sign In Drawer
  - Gamified Login Card
  - H — [21st.dev sign-in](https://21st.dev/community/components/s/sign-in)
- **Split Sign In Form** (@diarmuradi): "A two-column sign-in page with an email/password form, a show/hide password toggle, social login buttons, and a testimonial panel on the side." Depends on next and lucide-react. Tags include "Split Screen". Published 10/19/2026. H — [21st.dev: Split Sign In Form](https://21st.dev/@diarmuradi/components/sign-in-3)
- **Identifier First Login** (@dhxwhy, MIT):
  - "One field finds the right sign-in method, with detection after you finish typing and one clear switch to the suggested action."
  - "Hints stay quiet while you type; detection waits **400ms after your last edit, or happens immediately on Enter or blur**."
  - "The same provider button **moves into the primary position** when your email matches a route."
  - "Choosing a social or password action **keeps the layout still, with brief in-button progress and disabled alternatives**."
  - It includes "a last-used badge, expandable password fallback, biometric progress… accessible method announcements, reduced-motion support".
  - "Client routes are presentation hints; resolve routing and account availability on your server. Supply only locally remembered accounts, never an account directory."
  - The demo is a scripted sequence (type email, then `pending`, then `success`).
  - H — [21st.dev: Identifier First Login](https://21st.dev/@dhxwhy/components/identifier-first-login)
- **QR Code Scan Login with Password Fallback** (@dhxwhy, MIT): "pairs QR scanning with email sign-in… to help people move from phone to desktop. Includes scan motion, confirmation, expiry, refresh, and a sliding password form; controlled status and callbacks; keyboard access, reduced motion, and light/dark themes… the component makes no requests… no animation library." H — [21st.dev: QR Code Scan Login](https://21st.dev/@dhxwhy/components/qr-code-scan-login)
- **Number Match Sign In** (@ham7a311, MIT): "a laptop shows a number and a phone mock asks the user to tap the matching one, with a countdown ring, wrong-pick retry, approval pulse, and expiry states". The demo uses `theme="paper"` on a warm `#ece8e0` background. H — [21st.dev: Number Match Sign In](https://21st.dev/@ham7a311/components/number-match-sign-in)
- Number Match source, read in full from its public MIT GitHub file (H) — [NumberMatchSignIn.tsx](https://raw.githubusercontent.com/ham7a311/Vitrine/main/src/registry/auth/number-match-sign-in/NumberMatchSignIn.tsx):
  - **State machine:** `waiting`, `asked`, `wrong`, approved (`done`), `denied` and `expired`, all exposed as `data-state` on the section.
  - **Countdown ring:** an inline SVG `circle` with `pathLength={1}` and `strokeDashoffset = 1 - left/ttl` (default ttl 60s).
  - **Number display:** rendered in a span with `aria-live="polite" aria-atomic="true"` and a screen-reader-only prefix "Your number is". The span is re-keyed per number so it re-animates.
  - **Result step:** the heading has `tabIndex={-1}` and a ref, so focus moves to "Signed in" / "Request expired" / "Sign-in stopped".
  - **Escape hatch:** a "Use another way to sign in" text button is always present.
  - **Motion:** a `motion` prop (`full` | `reduced`) plus `matchMedia("(prefers-reduced-motion: reduce)")`. In reduced mode the next request arrives after 300ms instead of 1400ms.
  - **Microcopy:** "Nothing was approved in time. Send a new request when your phone is with you." and "No one is signed in. If this wasn't you, change your password."
  - The phone mock is `role="group" aria-label="Your phone (demo)"`. Hidden notification content uses `aria-hidden` and `tabIndex=-1` when inactive.
- **Push Approval / Verify Identity 3** (@felipemenezes098): "prompts the user to confirm a sign-in request from their trusted device while waiting for approval". H — [21st.dev: Verify Identity 3](https://21st.dev/@felipemenezes098/components/verify-identity-3)
- **Pending** (Dice UI, MIT): "applies pending/loading state to any interactive element, **blocking clicks and keyboard activation with proper ARIA attributes**." The demo:
  - disables both inputs while pending;
  - the submit button spreads `pendingProps`, shows a spinning `Loader2` icon and swaps its label "Sign in" to "Signing in...";
  - then shows "Successfully signed in!" (green) for 2s;
  - labels are real `<Label htmlFor>` elements, and inputs use `type="email"` / `type="password"` with `required`.
  - H — [21st.dev: Pending form demo](https://21st.dev/@diceui/components/pending/pending-form-demo)
- **Auth form with spinner** (cnippet): "email and password fields whose submit button shows an inline loading spinner while signing in and a success state when done." H — [21st.dev: v-spinner-14](https://21st.dev/@cnippet-dev/components/v-spinner-14)
- **OTP card** (@ahmedmayara): "a 6-digit input UI" with react-hook-form and Zod validation. H — [21st.dev: One Time Password Sign In Card](https://21st.dev/@ahmedmayara/components/one-time-password-sign-in-card)
- **Clean & Minimal sign in** (@preetsuthar17 / HextaUI, MIT): "Clean and minimal sign in component with form data validation". H — [21st.dev: Clean & Minimal sign in](https://21st.dev/@preetsuthar17/components/clean-minimal-sign-in)
- **Effect-led examples:**
  - "Sign in card 2": "subtle animated light beams traveling along the borders, creating an elegant, high-tech aesthetic", using framer-motion.
  - "Sign in form" (Ruixen): "deep blue background accented by subtle radial gradients".
  - "Modern Animated Sign In": demo imports `Ripple`, `AuthTabs`, `TechOrbitDisplay` with orbiting icons.
  - "Modern & Stunning sign in": "Dark theme".
  - H — [21st.dev: Sign in card 2](https://21st.dev/@jatin-yadav05/components/sign-in-card-2), [21st.dev: Ruixen sign-in form](https://21st.dev/@ruixen.ui/components/sign-in-form), [21st.dev: Modern Animated Sign In](https://21st.dev/@arunachalam/components/modern-animated-sign-in), [21st.dev: Modern & Stunning sign in](https://21st.dev/@preetsuthar17/components/modern-stunning-sign-in)
- **Licensing varies per component.** Several show "MIT License" (Number Match, Identifier First, QR login, Pending, Login Minimal, Clean & Minimal). Others (Sign in card 2, OTP card, Minimal Auth Page) showed **no licence field**. The component source is gated behind a free account. H — the component pages above; [21st.dev source endpoint (403)](https://21st.dev/r/diarmuradi/sign-in-3)

### Inferences
- **Structure to adopt for Spinka's sign-in (vanilla JS):**
  1. **Identifier first.** One field (e.g. a fictional login or PESEL-like ID), validated on blur/Enter or after ~400ms idle, never on each keystroke.
  2. **Choose a method** without layout shift. The suggested method moves into the primary slot; the other methods stay as quiet secondary links.
  3. **Approve on the phone** with a QR code or number match: countdown ring (SVG `pathLength=1`), `aria-live="polite"` for the number and status, and an "Use another way to sign in" escape.
  4. **Pending**: the button keeps its width, shows a spinner plus a verb ("Logowanie…"), and sets `aria-busy`/`aria-disabled`; alternatives are disabled.
  5. **Result**: move focus to the result heading (`tabindex="-1"`), keep a short success state, then transition to the dashboard.
  6. **Expiry/denied** states use plain, non-blaming copy, as in the Number Match strings.
- **Password field:** a show/hide toggle as a real `<button type="button">` with `aria-pressed` and a label change ("Pokaż hasło" / "Ukryj hasło"), as in the Split Sign In Form. Keep `autocomplete="current-password"` (an inference from common practice, not seen in source).
- **Focus states:** none of the inspected sources gave focus-ring CSS (previews were blocked). Specify our own ring: 2px accent plus 2px offset, visible on both light and dark surfaces.
- **Motion budget for auth:**
  - spinner while pending;
  - one 200–300ms success tick or check-draw (the Number Match `nm__tick` SVG path pattern);
  - ring countdown;
  - a 1–2 scale "approval pulse" at most.
  - Everything else is static. The reduced-motion branch shortens delays as well as disabling animation (Number Match: 1400ms → 300ms).
- **Avoid:** border light beams, orbiting icons, smoke, liquid glass, dark-blue radial gradients, testimonial panels (irrelevant to a public service), and social-login button rows (not applicable to a citizen ID flow).

### Gaps
- I saw no rendered 21st.dev component (cdn.21st.dev blocked), so I cannot describe their actual focus rings, error-message placement or transition timing, except for Number Match, whose source I read.
- I did not read the identifier-first and QR-login sources. Their author's site (ccgather.com) was not fetched; only the 21st.dev descriptions were used.
- Bencho's "Label input" and "One-time code" blocks could not be inspected interactively: the inputs were not in the DOM at load, and the block URLs rendered the homepage grid.

---

### Licence summary for anything that might be reused (all accessed 2026-11-25)
| Source | Licence as stated | Reuse note | Conf. |
|---|---|---|---|
| fffuel generated images | "free to use the Images for both personal and commercial projects. No attribution is required… You cannot sublicense, resell, share, transfer, or otherwise redistribute the Images." — [fffuel licence](https://www.fffuel.co/license/) | Embedding in our app is allowed. A public repo containing the raw SVG could arguably count as "share/redistribute", so it is safer to **hand-write equivalent simple patterns** (dots, hairlines, a wave path). | H (text) |
| Haikei outputs | The Terms cover user-posted Content and the service IP ("exclusive property of z creative labs GmbH"). **No explicit clause on generated-asset licensing was found.** Pricing advertises "Unlimited SVG downloads". — [Haikei terms](https://haikei.app/terms/), [Haikei pricing](https://haikei.app/pricing/) | Unclear. Prefer self-authored SVG, or ask Haikei (hi@haikei.app is listed on the site). | M |
| Piixpal | MIT ("Copyright (c) 2026 Piixpal contributors") — [LICENSE](https://raw.githubusercontent.com/diiviikk5/Piixpal/main/LICENSE) | Reusable, but stylistically unsuitable. | H |
| Stick It Up | MIT ("Copyright (c) 2026 Samiran De") — [LICENSE](https://raw.githubusercontent.com/Sam721166/stick-it-up/main/LICENSE) | Reusable, but stylistically unsuitable. | H |
| Bencho | "The free blocks are MIT. The Pro blocks are yours to use… but not to hand on as blocks." — [Bencho licence](https://bencho.dev/licence) | Free blocks only. Motion values (easing and durations) are observations, not copied code. | H |
| 21st.dev components | Per component: MIT on Number Match, Identifier First, QR login, Pending, Login Minimal, Clean & Minimal; none shown on others. Source is gated behind an account. | Use patterns, not code. Number Match is MIT on GitHub if code reuse is ever wanted (keep the notice). | H |
| Refero DESIGN.md | Describes third-party brands (Ramp, Wise, Brex…). | Use as principles only. Do not copy brand palettes or identities. | M |
| Oversight Supply templates | Premium/paid templates; licence page not read. | Do not reuse. | L |
