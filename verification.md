# KPL Engineers homepage review

[Inspect the desktop and mobile captures](study/index.html) · [Open the site](site/index.html)

## What was checked

- The three supplied 1920 × 1080 HEVC clips were sampled across their full durations. The edit uses the entrance shot through frame 106 and both room films through frame 120. Web encodes omit audio.
- The original opening and finished house images match in roofline, storeys, balcony, entry and camera position. The entrance insert has a round pier in place of the exterior visualisation's rectangular pier. This is a conceptual tour.
- Chrome screenshots were inspected at 1440 × 900 and 390 × 844 across the opening, all seven stages, the transitions, and the services, comparison, gallery, materials and contact areas. Additional layout checks included tablet, small-phone and landscape views.
- The on-screen review caught a font preload error in local-file mode, a clipped phone action, stray hardware on the wardrobe doors, and a compositing problem on a fast zoom. Updated captures and browser checks were run after the fixes.
- The final browser test passed for 1440 × 900 and 390 × 844 with animation, and for 820 × 1180 using the local HTML file with reduced motion. The test checks chapter controls in both directions, all three video seeks, menu navigation, comparison by keyboard, gallery switching, window configuration, service enquiries and form validation. It intercepts WhatsApp drafts locally. No enquiry was sent.
- In a local 26.5-second scroll recording, Chrome reported 1,587 animation callbacks. The longest interval was 83 ms. This sample describes the recording environment. It does not predict performance on other hardware.
- Tests used Chrome emulation. Safari on a physical iPhone, live WhatsApp delivery, a hosted CDN and real-world network conditions have not been verified.

## Repeating the review

Run `npm start`, then `npm test` in another terminal. To regenerate the comparison sheet, run `npm run review -- 1440x900,390x844 story,transitions,below` followed by `node study/proof.mjs`. Chrome and the development dependencies are required. The static build does not require Node.
