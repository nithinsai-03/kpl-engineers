# KPL Engineers homepage review

[Open the V3 site](site/index.html) · [V2 screen archive](study/index.html)

## V3 review

The baseline is the local `v-2` revision `44bd1f6`. Three type studies used the shell, the living room and the entrance service at 1440 × 900 and 390 × 844. Hanken Grotesk and Manrope kept the question in three lines and left the doorway visible. The other studies used Newsreader with DM Sans and Inter with Instrument Sans.

- Compared 339 pairs of local captures at 1920 × 1080, 1440 × 900, 1280 × 720, 820 × 1180, 390 × 844 and 360 × 800. The review covers the seven stages, transitions, eight services, comparison, gallery, six viewer captions, window studies, dialogs, navigation, form and footer. Full-resolution comparisons are separate from the static build.
- Sampled contrast behind text at settled frames. The foundation and contact labels needed more contrast. Checked those again after adjusting the foreground and the local gradient. Partial fades and every possible frame of the video are outside this measurement.
- Chromium reported zero layout shift in the initial local load samples at the six sizes. Both WOFF2 files were used over HTTP and when opening the HTML directly. The gallery, tabs, forms, slider, video seeking, window design, message drafts and reduced motion are covered by `npm test`.
- Additional landscape checks found the comparison could cover the service index when there was little vertical room. The short layout uses the portrait handoff so the visitor can scroll through the controls first.
- The entrance footage still changes perspective at the door. The test environment covers Chrome emulation. Physical devices, Safari, a production connection and WhatsApp delivery remain unverified.

## V2 review

- The three supplied 1920 × 1080 HEVC clips were sampled across their full durations. The edit uses the entrance shot through frame 106 and both room films through frame 120. Web encodes omit audio.
- The original opening and finished house images match in roofline, storeys, balcony, entry and camera position. The entrance insert has a round pier in place of the exterior visualisation's rectangular pier. This is a conceptual tour.
- Chrome screenshots were inspected at 1440 × 900 and 390 × 844 across the opening, all seven stages, the transitions, and the services, comparison, gallery, materials and contact areas. Additional layout checks included tablet, small-phone and landscape views.
- The on-screen review caught a font preload error in local-file mode, a clipped phone action, stray hardware on the wardrobe doors, and a compositing problem on a fast zoom. Updated captures and browser checks were run after the fixes.
- For the redesign, the entrance shot, all eight services, the gallery and details, louvre transition, three installation states, open sash, form and their handoffs were compared at both requested widths. The review includes an expandable original desktop view at each main stop. Extra captures covered 360 × 720, 820 × 1180 and 1024 × 768.
- The new close-up echoes the exterior’s brass pull and four walnut panels. The perspective and planting still change slightly. The site measurement and profile are illustrations. The final sliding test uses layered images and preserves the view of the garden.
- The final browser test passed for 1440 × 900 and 390 × 844 with animation, and for 820 × 1180 using the local HTML file with reduced motion. The test checks chapter controls in both directions, all three video seeks, menu navigation, comparison by dragging and keyboard, all six gallery subjects and all eight service tabs, opening and closing the sash, window configuration, photo advice, service enquiries and contact form validation. It intercepts WhatsApp drafts locally. No enquiry was sent.
- In a local 26.5-second scroll recording, Chrome reported 1,587 animation callbacks. The longest interval was 83 ms. This sample describes the recording environment. It does not predict performance on other hardware.
- Tests used Chrome emulation. Safari on a physical iPhone, live WhatsApp delivery, a hosted CDN and real-world network conditions have not been verified.

## Repeating the review

Run `npm start`, then `npm test` in another terminal. To regenerate the comparison sheet, run `npm run review -- 1440x900,390x844 story,transitions,below,tabs` followed by `node study/proof.mjs`. Run `node study/interior-tour.mjs` for the post-reveal walkthrough. Chrome and the development dependencies are required. The static build does not require Node.
