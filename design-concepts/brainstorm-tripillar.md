# Tri-Pillar Portfolio Animation Brainstorm
## Srusti Sain -- Lab Automation | AI/ML | Neuroscience

---

## I. GLOBAL LAYOUT CONCEPT: "The Living Laboratory"

### Layout Philosophy
The three pillars are NOT side-by-side cards. They are **three interconnected organisms** that share a living ecosystem on the page. Think of it as a petri dish viewed under a microscope -- three distinct cultures growing, pulsing, and occasionally exchanging information across boundaries.

### Spatial Arrangement: "Venn Convergence"
- The three pillars occupy overlapping circular/organic regions on a full-viewport canvas.
- **Lab Automation** occupies the bottom-left zone.
- **AI / Machine Learning** occupies the bottom-right zone.
- **Neuroscience** occupies the top-center zone.
- Where they overlap, hybrid visual effects emerge:
  - Lab + AI overlap: automated protocol generation particles
  - AI + Neuro overlap: brain-computer interface data streams
  - Lab + Neuro overlap: neural tissue culture patterns
  - Center (all three): Srusti's name/identity, the convergence point
- On scroll, the pillars gently orbit and breathe, never static.
- Each pillar has a gravitational pull -- moving the cursor toward one causes the others to subtly recede and the focused one to bloom outward.

### Alternative Layout: "Triptych Panels"
- Three vertical panels that fill the viewport, separated by luminous seams.
- Panels are slightly overlapping with parallax depth.
- Hovering one panel causes it to push forward in Z-space (perspective transform) while the others tilt back.
- Each panel contains its own micro-world with distinct particle systems, color temperatures, and ambient sound (optional).

### Recommended Layout: "Orbital Triptych"
- Three distinct zones arranged in a triangle formation on a dark canvas.
- Connected by a living "neural highway" -- thin animated lines carrying data packets between all three.
- The highway pulses with activity, and each pillar's node glows in its signature color.
- At the center of the triangle: Srusti's monogram/logo, acting as the central hub.
- On load, the three zones emerge from the center outward, like cells dividing.

---

## II. HERO SECTION ENTRANCE ANIMATION

### Concept: "Protocol Boot Sequence"
The page opens like a lab instrument powering on. A cinematic boot sequence unfolds:

1. **Frame 0-500ms**: Black screen. A single blinking cursor appears bottom-left.
   - Text types: `initializing_portfolio.exe`
   - Monospace font, green-on-black terminal aesthetic.

2. **Frame 500-1200ms**: A horizontal scan line sweeps top-to-bottom across the viewport.
   - Behind the scan line, a faint grid materializes.
   - Each grid intersection point flickers into existence with a tiny cyan spark.

3. **Frame 1200-2000ms**: Three circles bloom from the center, expanding outward.
   - Each circle is drawn with a stroke-dasharray animation (SVG line draw).
   - They settle into the three pillar positions.
   - Each circle fills with its signature color gradient (very subtle).

4. **Frame 2000-3000ms**: Srusti's name assembles letter by letter.
   - Each letter is composed of tiny particles that fly in from the nearest pillar zone.
   - "S" comes from Lab zone (cyan particles), "R" from AI zone (amber), "U" from Neuro zone (violet), and so on in rotation.
   - Letters solidify from particle cloud into clean typography.
   - Subtitle fades in: "Lab Automation Engineer | AI Researcher | Neuroscience Explorer"

5. **Frame 3000-4000ms**: The connecting highways between pillars animate in.
   - SVG path drawing animation, with traveling dots (data packets).
   - The entire system settles into its idle breathing state.

### CSS/Canvas Techniques:
- Boot text: CSS `@keyframes` typing animation with `steps()` and blinking cursor via `border-right` toggle.
- Scan line: `linear-gradient` animated with `translateY` via `@keyframes`.
- Circle bloom: SVG `<circle>` with `stroke-dasharray` and `stroke-dashoffset` animation.
- Particle name assembly: Canvas 2D -- sample text path, generate particle positions, animate from random to target positions with easing.
- Data highways: SVG `<path>` with animated `stroke-dashoffset` and small `<circle>` elements animated along the path using `offset-path`.

---

## III. PILLAR 1: LAB AUTOMATION

### Color Palette

**Dark Mode:**
- Primary: `#00D4FF` (electric cyan -- liquid/fluid feel)
- Secondary: `#00FF88` (reagent green)
- Accent: `#39FF14` (indicator LED green)
- Background: `#06080F` darkening to `#030508`
- Glow: `rgba(0, 212, 255, 0.15)`
- Glass surfaces: `rgba(0, 212, 255, 0.04)`

**Light Mode:**
- Primary: `#0077B6` (deep science blue)
- Secondary: `#00A896` (teal green)
- Accent: `#023E8A` (navy)
- Background: `#F8FFFE` with subtle cyan tint
- Surfaces: `#FFFFFF` with `box-shadow: 0 1px 3px rgba(0,119,182,0.08)`
- Grid lines: `rgba(0, 119, 182, 0.06)`

### Visual Concept: "The Liquid Handler"
The user sees a cross-section of an automated liquid handling deck. A robotic arm with a multichannel pipette is positioned above a 96-well plate. Vials, reagent reservoirs, and tip racks populate the deck. Everything is rendered in clean, technical line art (SVG) with selective glow effects.

### Idle Animation: "Protocol in Progress"
A continuous animation loop showing the liquid handler performing a serial dilution:

1. The pipette head descends into a reagent reservoir (smooth translateY with ease-in-out).
2. Liquid "aspiration" -- small colored particles stream upward into the pipette tips (Canvas particle system with upward velocity, constrained to tip geometry).
3. The pipette head lifts and translates horizontally across the deck (translateX with slight mechanical easing -- not smooth bezier, but a subtle stepped motion to feel robotic).
4. Descends to the well plate. Droplets fall from tips into wells.
5. Each well that receives liquid fills with a spreading color bloom (radial gradient expanding).
6. Wells already filled gently pulse with a breathing glow.
7. After all 12 columns are filled, a brief "scan" effect sweeps across the plate (a bright line moving left to right).
8. Well values appear briefly as numbers, then fade.
9. Loop restarts with a new color/reagent.

### Expand Animation: "Deck Zoom"
When the user clicks to explore Lab Automation:

1. The camera "zooms into" the well plate -- the viewport crops to focus on the 96-well grid.
2. Each well transforms into a project card via `clip-path` morph (circle to rounded rectangle).
3. The well plate grid becomes the project grid layout.
4. Cards flip in with `rotateX(90deg)` to `rotateX(0)` stagger animation.
5. The liquid handler arm retracts upward and becomes the section header navigation bar.
6. Background transitions from dark deck surface to a subtle blueprint grid pattern.

### Specific Techniques:
- **Pipette movement**: CSS `transform` chains with `@keyframes` -- `translateY(-80px) -> translateY(0) -> translateX(300px) -> translateY(-80px)` etc. Use `animation-timing-function: cubic-bezier(0.25, 0.1, 0.25, 1.0)` for mechanical feel.
- **Liquid particles**: Canvas 2D particle emitter. Each particle has `{x, y, vx, vy, life, color}`. Emit from tip position, apply upward velocity for aspiration, downward for dispensing. Use `globalCompositeOperation: 'lighter'` for additive blending.
- **Well plate glow**: CSS `radial-gradient` background on well elements, animated from `0% opacity, scale(0)` to `100% opacity, scale(1)` with `ease-out`.
- **Scan line**: CSS pseudo-element with `linear-gradient(90deg, transparent, cyan, transparent)` animated with `translateX`.
- **Card morph**: CSS `clip-path: circle(50%)` transitioning to `clip-path: inset(0 round 12px)` with `transition: clip-path 0.6s cubic-bezier(0.16, 1, 0.3, 1)`.

### Micro-interactions:
- Hovering a well causes the pipette to move toward it and a tooltip to show project name.
- Clicking a well triggers a "dispensing" particle effect before revealing the project.
- Well colors map to project categories (green = Hamilton, blue = Beckman, amber = custom).
- A small status bar at the bottom shows "PROTOCOL: Serial Dilution | STEP: 7/12 | STATUS: Running" with live-updating text.

---

## IV. PILLAR 2: AI / MACHINE LEARNING

### Color Palette

**Dark Mode:**
- Primary: `#FFB800` (warm amber -- computation heat)
- Secondary: `#FF6B35` (inference orange)
- Accent: `#FF4F5E` (coral red -- attention/importance)
- Tertiary: `#A855F7` (purple -- neural/deep learning)
- Background: `#0A0A0F` with warm undertones
- Glow: `rgba(255, 184, 0, 0.12)`
- Code surface: `rgba(255, 184, 0, 0.03)`

**Light Mode:**
- Primary: `#D97706` (amber 600)
- Secondary: `#EA580C` (orange 600)
- Accent: `#DC2626` (red 600)
- Tertiary: `#7C3AED` (violet 600)
- Background: `#FFFBF0` warm cream
- Surfaces: `#FFFFFF` with warm shadow `box-shadow: 0 2px 8px rgba(217, 119, 6, 0.06)`

### Visual Concept: "The Neural Forge"
A stylized representation of a neural network being trained in real-time. The visualization shows:
- An input layer on the left (data nodes pulsing with incoming data).
- Hidden layers in the middle (neurons firing, connections strengthening/weakening).
- An output layer on the right (predictions materializing as text/classifications).
- Below the network: a live training loss curve being plotted point by point.

### Idle Animation: "Training Loop"
A perpetual training cycle:

1. **Data Ingestion (0-2s)**: On the left side, raw data representations stream in -- tiny glyphs representing text, images, numbers. They enter input nodes and cause them to pulse.

2. **Forward Pass (2-4s)**: A wave of activation propagates left-to-right through the network.
   - Each neuron lights up in sequence with a slight delay (stagger).
   - Connection lines glow as signal passes through them.
   - The intensity of each connection's glow represents its weight (randomly varying).
   - Some connections are bright (high weight), others barely visible (low weight).

3. **Output Generation (4-5s)**: The final layer produces a result -- a small text label fades in ("prediction: 94.2% confidence").

4. **Backpropagation (5-7s)**: A reverse wave (right-to-left) in a different color (coral/red).
   - Connection weights visually adjust -- some grow brighter, others dim.
   - This creates a beautiful wave of color change sweeping backward.

5. **Loss Update (7-8s)**: The loss curve at the bottom plots a new point, slightly lower than the last, showing the model improving.

6. **Epoch Counter**: A small counter increments: "Epoch 147 -> 148" with a satisfying tick.

### Expand Animation: "Model Deployment"
When clicked:

1. The neural network "compiles" -- all connections flash simultaneously, then the network collapses inward like a star going supernova.
2. It compresses into a single glowing orb (the "model").
3. The orb expands into a terminal/code window -- the model is now deployed.
4. Project cards materialize from lines of code that write themselves out of the terminal.
5. Each card has a live "inference" micro-animation: data goes in one side, a result comes out the other.
6. The background transitions to show flowing data streams (Matrix-style but with actual ML terms: "gradient", "softmax", "attention", "embedding").

### Specific Techniques:
- **Neural network graph**: SVG `<circle>` for neurons, SVG `<line>` or `<path>` for connections. Use `stroke-opacity` animated via CSS for weight visualization.
- **Activation propagation**: JavaScript `requestAnimationFrame` loop. For each frame, calculate which neurons should be "active" based on a time-offset wave function: `active = Math.sin(time * speed - nodeIndex * delay) > threshold`.
- **Backprop wave**: Same technique, reversed direction, different color. Use CSS `filter: hue-rotate()` or direct color interpolation.
- **Loss curve**: Canvas 2D `lineTo()` drawing, or SVG `<polyline>` with animated `points` attribute. Use `requestAnimationFrame` to add new points and smooth with quadratic bezier interpolation.
- **Network collapse**: GSAP-style animation (or Web Animations API) -- all nodes animate to center point with `scale(0)` and `opacity(0)`, staggered by distance from center.
- **Code typing**: CSS keyframe animation with `width` from 0 to 100% and `overflow: hidden` on each line, staggered with `animation-delay`.
- **Data stream background**: Canvas with strings of text characters falling/flowing, using `globalAlpha` fade and `fillText()`.

### Micro-interactions:
- Hovering a neuron shows its activation value and a tooltip with its "role" (e.g., "Feature Extractor Layer 3, Neuron 42").
- Clicking a connection makes it pulse and shows the weight value.
- The loss curve responds to cursor position -- moving cursor left shows earlier training, right shows later.
- A "prompt" input field where visitors can type, and the neural network animates a response (purely cosmetic, pre-scripted responses about Srusti's AI projects).

---

## V. PILLAR 3: NEUROSCIENCE

### Color Palette

**Dark Mode:**
- Primary: `#A855F7` (electric violet -- synaptic)
- Secondary: `#E879F9` (fuchsia/pink -- neural tissue)
- Accent: `#818CF8` (indigo -- brainwave blue)
- Tertiary: `#F472B6` (pink -- biological warmth)
- Background: `#0B0514` deep purple-black
- Glow: `rgba(168, 85, 247, 0.15)`
- Synaptic flash: `rgba(232, 121, 249, 0.6)`

**Light Mode:**
- Primary: `#7C3AED` (violet 600)
- Secondary: `#C026D3` (fuchsia 600)
- Accent: `#4F46E5` (indigo 600)
- Background: `#F8F5FF` soft lavender white
- Surfaces: `#FFFFFF` with violet shadow: `box-shadow: 0 2px 8px rgba(124, 58, 237, 0.06)`

### Visual Concept: "The Synapse Garden"
An abstract, stylized brain cross-section viewed from above. Instead of anatomical accuracy, the brain is represented as a garden of neurons -- organic, branching structures that grow, connect, and fire. Think bioluminescent deep-sea creatures meets botanical illustration.

### Idle Animation: "Synaptic Symphony"
A continuous cycle of neural activity:

1. **Resting State (continuous)**: Neurons are drawn as organic, tree-like structures with branching dendrites. They sway gently as if underwater (subtle CSS transform oscillation). A low-frequency "breathing" pulsation in their soma (cell body).

2. **Spontaneous Firing (random, every 1-3s)**:
   - A random neuron's soma flashes bright violet.
   - An electrical pulse (action potential) races down its axon -- visualized as a bright dot traveling along the axon path (SVG `offset-path` animation).
   - When the pulse reaches the synaptic terminals, it triggers a "neurotransmitter release" -- a burst of tiny particles spraying across the synaptic cleft.
   - These particles reach the next neuron's dendrites, causing it to light up and potentially fire too.
   - This cascading effect creates chains of activation that ripple across the brain map.

3. **EEG Waveform (continuous)**: Along the bottom of the section, a real-time EEG trace scrolls.
   - Multiple channels (alpha, beta, theta, delta) rendered as overlapping waves in different violet/indigo shades.
   - Waves are generated procedurally using sine waves with frequency modulation.
   - When a neuron fires above, the corresponding EEG channel shows a spike.

4. **Brain Region Highlighting (cycling, 5s intervals)**:
   - Different brain regions softly illuminate in sequence: prefrontal cortex, hippocampus, visual cortex, motor cortex.
   - Each region has a label that fades in/out.
   - The illumination is a soft gradient overlay, not a hard boundary.

### Expand Animation: "Deep Dive"
When clicked:

1. The viewpoint zooms into a single synapse -- a massive scale shift, like using a microscope.
2. The macro brain view dissolves into a detailed synaptic cleft visualization.
3. Vesicles containing neurotransmitter molecules are visible, docking at the membrane.
4. The synaptic cleft "opens up" and becomes the page content area.
5. Each neurotransmitter vesicle morphs into a project card (circle to rectangle `clip-path` morph).
6. Project cards have a biological membrane border -- subtly animated with a lipid bilayer effect (two parallel wavy lines).
7. Background shows drifting molecular structures and ion channels.

### Specific Techniques:
- **Neuron rendering**: SVG `<path>` elements with organic bezier curves. Generate procedurally using L-system branching algorithms, or hand-draw a few neuron shapes and vary them with CSS transforms.
- **Underwater sway**: CSS `@keyframes sway { 0% { transform: rotate(-0.5deg) } 50% { transform: rotate(0.5deg) } }` with varied `animation-duration` per neuron (2-4s).
- **Action potential travel**: SVG `<circle>` with `offset-path: path(...)` matching the axon's SVG path. `offset-distance` animated 0% to 100%.
- **Neurotransmitter burst**: Canvas particle system. On synapse arrival, emit 20-40 particles with random velocity in a cone shape toward the post-synaptic neuron. Particles have short lifespan (500ms), gravity-like pull toward target dendrite.
- **EEG waves**: Canvas 2D. For each channel, plot: `y = amplitude * sin(x * frequency + time * speed) + noise`. Use `beginPath() -> moveTo -> lineTo -> stroke()`. Add Perlin noise for organic feel.
- **Cascade firing**: Graph traversal algorithm. Each neuron has connections to others. When one fires, after a delay, connected neurons fire if their "accumulated input" exceeds a threshold. Simple integrate-and-fire model.
- **Zoom transition**: CSS `transform: scale(20)` with `transform-origin` set to the clicked synapse position. Combined with `opacity` crossfade to the detailed view.

### Micro-interactions:
- Hovering a neuron shows its type (pyramidal, interneuron, etc.) and a fun fact.
- Clicking a neuron forces it to fire -- the user can trigger cascades manually.
- The EEG waveform responds to mouse movement speed -- fast mouse movement creates "beta waves" (high frequency), slow movement creates "alpha waves" (relaxed).
- A "brain region" legend appears on hover showing which projects map to which cognitive domain.

---

## VI. LIGHT/DARK MODE TOGGLE

### Concept: "The Microscope Iris"
The toggle is NOT a boring switch or sun/moon icon. It is a **microscope aperture diaphragm** -- the mechanical iris that controls light in a microscope.

**Design:**
- A circular element (40-48px) showing an iris diaphragm pattern -- 6-8 overlapping blade shapes arranged in a circle.
- In **dark mode**: The iris is nearly closed (small aperture), letting only a faint point of light through the center. The blades are dark metallic with subtle edge highlights.
- In **light mode**: The iris is wide open, the center floods with warm white light. The blades are retracted to the edges, showing their metallic sheen.

**Toggle Animation:**
- Clicking triggers the iris blades to rotate and sweep open/closed (300-400ms).
- Each blade is an SVG `<path>` that rotates around a pivot point.
- As the iris opens: the page background transitions from dark to light, and the light "floods" outward from the toggle's position as a radial wipe (using `clip-path: circle()` expanding from the toggle's center).
- As the iris closes: darkness sweeps inward toward the toggle, like a camera lens closing.

**Technical Implementation:**
- 6-8 SVG path elements arranged radially.
- Each blade has `transform-origin` set to its pivot point.
- CSS transition: `transform: rotate(30deg)` (closed) to `rotate(0deg)` (open), staggered by 20ms per blade.
- Page theme transition: CSS custom properties animated via `transition` on `<html>` element.
- Radial wipe: `clip-path: circle(0% at [toggle-x] [toggle-y])` expanding to `circle(150%)` over 600ms.
- Fallback: If performance is a concern, use a simpler crossfade (opacity transition on a full-viewport overlay).

**Position:** Fixed in the top-right corner, or integrated into the central hub between the three pillars.

---

## VII. PROJECT/ACHIEVEMENT REVEAL ANIMATIONS

### Concept: "Lab Results Materializing"

Each project card appears as if it is a lab result developing on a chromatography plate or a photograph developing in a darkroom.

**Card Entrance Sequence:**
1. Cards start as faint outlines -- barely visible wireframes with a subtle shimmer.
2. As the user scrolls them into view (Intersection Observer), a "development wash" sweeps across from left to right.
3. Behind the wash line, content materializes: first the background color, then the title, then the description, then tags/chips.
4. Each layer appears with a slight delay (staggered by 50-100ms).
5. When fully revealed, the card has a subtle "just developed" glow that fades after 1s.

**Card Hover Effects:**
- Lift with perspective tilt (3D transform based on cursor position within card).
- A soft light source follows the cursor across the card surface (dynamic gradient overlay).
- Border glows in the pillar's signature color.
- A "scan line" sweeps across the card continuously while hovered.

**Card Click/Expand:**
- Card scales up smoothly from its position (FLIP animation technique).
- Other cards blur and recede (`filter: blur(4px)` + `scale(0.95)` + `opacity(0.3)`).
- Expanded card shows full project details with sub-animations:
  - Tech stack pills slide in from the left, staggered.
  - Project images/screenshots fade in with a Ken Burns effect (slow zoom).
  - Links/buttons pulse once to draw attention.

**Achievement Badges:**
- Achievements appear as "specimen labels" -- rectangular with a colored stripe on the left edge.
- On scroll-reveal, they stamp into place with a slight bounce and a "stamped" pseudo-element overlay flash.
- Gold/special achievements have a foil stamp effect (animated linear-gradient shimmer on hover).

### Technical Implementation:
- **Development wash**: CSS pseudo-element with `linear-gradient(90deg, transparent 0%, rgba(pillar-color, 0.3) 50%, transparent 100%)` animated with `translateX(-100%)` to `translateX(100%)`.
- **3D tilt**: JavaScript mousemove handler calculating `rotateX` and `rotateY` based on cursor position relative to card center. Use `perspective(800px)` on parent.
- **FLIP expand**: Record card's `getBoundingClientRect()` before and after state change. Calculate delta. Apply inverse transform, then animate to identity transform.
- **Stagger**: CSS `animation-delay: calc(var(--index) * 80ms)` with `--index` set via inline style or `nth-child`.
- **Foil stamp shimmer**: `background: linear-gradient(110deg, transparent 30%, rgba(255,215,0,0.4) 50%, transparent 70%)` with `background-size: 200%` animated from `background-position: 100%` to `0%`.

---

## VIII. RESUME DOWNLOAD BUTTON

### Concept: "The Centrifuge Tube"

The download button is shaped like a laboratory centrifuge tube (an elongated rounded-bottom rectangle).

**Resting State:**
- The tube shape contains a gradient fill that looks like a layered sample -- multiple colored bands representing different resume sections (experience = cyan, education = amber, skills = green, etc.).
- The fill level subtly oscillates (very gentle sine wave on fill height), as if the sample is settling.
- Small label text: "Download CV" in monospace, positioned like a tube label.

**Hover State:**
- The tube begins to "spin" -- a rotational blur effect on the colored bands, as if the centrifuge is starting.
- The bands begin to separate more distinctly (the gradient transitions sharpen).
- A speed indicator appears: "3000 RPM" that ticks up.
- A subtle vibration effect (CSS `translateX` alternating 1px left/right at high frequency via `@keyframes`).

**Click/Download State:**
- The centrifuge reaches "max speed" -- the bands are fully separated, tube is spinning (rotation animation).
- A "pellet" forms at the bottom (the concentrated result of the centrifugation = your resume).
- The pellet ejects downward as a download icon, and the file download begins.
- A satisfying "completion" state: "SEPARATION COMPLETE" text, green checkmark.

**Alternative Concept: "The Pipette Dispense"**
- Button shaped like a pipette tip with liquid inside.
- On hover, the liquid begins to draw up (aspiration animation).
- On click, the liquid dispenses downward as the file downloads -- a droplet falls.
- The droplet morphs into a PDF/document icon as it falls.
- A small "volume" display shows "1 CV" dispensed.

### Technical Implementation:
- **Tube shape**: CSS `border-radius: 8px 8px 50% 50%` or SVG path for precise shape.
- **Layered gradient**: `linear-gradient(to bottom, var(--cyan) 0% 25%, var(--amber) 25% 50%, var(--green) 50% 75%, var(--violet) 75% 100%)` with animated `background-position`.
- **Centrifuge spin**: CSS `@keyframes spin { to { transform: rotate(360deg) } }` applied to an inner element.
- **Band separation**: Animate gradient stops. Use CSS custom properties for gradient positions and transition them.
- **Vibration**: `@keyframes vibrate { 0%, 100% { transform: translateX(0) } 25% { transform: translateX(1px) } 75% { transform: translateX(-1px) } }` with `animation-duration: 50ms`.
- **Pellet ejection**: Pseudo-element with `@keyframes eject { from { transform: translateY(0) scale(1) } to { transform: translateY(60px) scale(0.5) } }`.

---

## IX. NAVIGATION & SCROLLING

### Concept: "Protocol Step Indicator"
The scroll/section indicator is styled as a laboratory protocol checklist running vertically along the left edge.

- Each section is a protocol step: "Step 1: Initialize System" (hero), "Step 2: Lab Automation", "Step 3: AI/ML", "Step 4: Neuroscience", "Step 5: Contact".
- Steps have status indicators:
  - Upcoming: Empty circle, dimmed text.
  - Current: Pulsing dot (cyan), bold text, a connecting line animates downward.
  - Completed: Filled circle with checkmark, slightly dimmed.
- The connecting line between steps fills progressively as the user scrolls, like a progress bar in a lab protocol.

### Scroll-triggered Atmospheric Effects:
- As the user scrolls between pillars, the background particle system transitions:
  - Lab section: Particles are structured, grid-like, orderly (representing automation precision).
  - AI section: Particles form flowing streams and cluster into network patterns.
  - Neuro section: Particles become organic, branching, neuron-like.
- The transition between particle behaviors is smooth, morphing over the scroll distance between sections.
- Background hue subtly shifts: cyan-dominant -> amber-dominant -> violet-dominant.

---

## X. ADDITIONAL CREATIVE DETAILS

### Cursor Design: "The Pipette Tip"
- Custom cursor shaped like a micropipette tip (small SVG).
- In Lab section: cursor leaves tiny droplet trails that fade.
- In AI section: cursor becomes a data point with trailing coordinates `(x, y)` in monospace.
- In Neuro section: cursor becomes a synaptic probe with an electrical arc effect on click.

### Loading State: "Sample Preparation"
If the page has any loading time:
- A centrifuge spinner (not a boring circle -- actual centrifuge rotor spinning).
- Text: "Preparing samples..." -> "Calibrating instruments..." -> "Running analysis..." -> "Results ready."
- Each message appears for ~800ms with a typewriter effect.

### Easter Eggs:
- Konami code triggers a "lab disco" mode -- all pillars flash in sync, EEG goes wild, the neural network does the wave.
- Typing "LIMS" anywhere activates a brief Laboratory Information Management System interface overlay.
- Clicking all three pillar centers within 2 seconds triggers a "convergence event" -- all three animations merge into one unified visualization for 5 seconds.
- Idle for 60 seconds: a "screensaver" mode activates -- an aquarium of fluorescent proteins floating across the screen.

### Sound Design (Optional, User-Togglable):
- Lab: Soft mechanical whirring, liquid aspiration/dispensing sounds, quiet beeps.
- AI: Subtle digital processing sounds, soft keystroke clicks, a gentle "inference" chime.
- Neuro: Organic ambient sounds, neural firing pops (like synaptic crackles), EEG monitor steady beep.
- All sounds would be Web Audio API generated, not audio files, for minimal load impact.

### Performance Considerations:
- Use `will-change: transform` sparingly and only on actively animating elements.
- Canvas animations should use `requestAnimationFrame` and throttle to 30fps on mobile.
- Implement `IntersectionObserver` to pause animations for off-screen sections.
- Use CSS `contain: layout paint` on pillar sections to prevent layout thrashing.
- Provide a "reduce motion" toggle beyond the OS-level `prefers-reduced-motion` -- a visible button for users who want a calmer experience.
- Lazy-load pillar content and animations -- only initialize a pillar's canvas/particle system when it enters the viewport or when the user interacts with it.

---

## XI. RESPONSIVE DESIGN NOTES

### Mobile (< 768px):
- Pillars stack vertically instead of the triangular layout.
- Each pillar becomes a full-width card with a condensed version of its animation (simpler particle count, fewer neurons, smaller neural network).
- The "expand" interaction becomes a tap-to-expand accordion rather than a viewport takeover.
- Protocol navigator moves to the bottom as a horizontal progress bar.
- Resume button becomes a floating action button (FAB) at bottom-right.
- Cursor effects disabled (touch devices).

### Tablet (768px - 1024px):
- Pillars in a 2+1 layout (two pillars side by side, one below centered).
- Animations at medium fidelity.
- Touch-friendly hover states triggered by tap-and-hold.

### Desktop (> 1024px):
- Full triangular/orbital layout.
- All animations at full fidelity.
- Custom cursor active.
- Keyboard navigation: Tab through pillars, Enter to expand, Escape to collapse.

---

## XII. TECH STACK RECOMMENDATIONS

- **Animation Engine**: GSAP (GreenSock) for complex timeline sequencing, or vanilla CSS + Web Animations API for simpler interactions.
- **Particle Systems**: Canvas 2D for performance. Consider PixiJS if WebGL effects are desired (e.g., bloom, blur shaders).
- **SVG Animations**: Native SVG + CSS transitions for the neural network graph, neuron structures, and iris toggle.
- **Scroll Effects**: Intersection Observer API for scroll-triggered reveals. Optional: GSAP ScrollTrigger for parallax and scrub animations.
- **State Management**: Vanilla JavaScript with CSS custom properties for theme switching. No framework needed for a portfolio site.
- **Build**: Single HTML file with inlined CSS/JS for maximum performance, or Vite for development convenience with a single-file output build.

---

## XIII. SUMMARY: THE EXPERIENCE

A visitor arrives and watches a cinematic boot sequence -- the portfolio powers on like a sophisticated instrument. Three living worlds emerge: a precision liquid handler executing protocols, a neural network training itself, and a garden of neurons firing in cascading patterns. These three worlds are connected by data highways, with Srusti's identity at the convergence point.

The visitor explores each world by clicking in. Projects reveal themselves through domain-appropriate metaphors: wells filling with results, models being deployed, synaptic vesicles delivering discoveries. Every hover, click, and scroll triggers a thoughtful micro-interaction rooted in the visual language of science.

The microscope iris toggle flips between light and dark with a satisfying mechanical sweep. The resume downloads via a centrifuge separation metaphor. Even the cursor tells a story, transforming as it crosses domain boundaries.

This is not a resume website. This is an interactive museum exhibition of Srusti Sain's interdisciplinary practice.
