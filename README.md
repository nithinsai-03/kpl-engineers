# KPL Engineers

A single walk through a Nellore home connects the exposed concrete of the entrance to the walnut joinery, daylight and warm lamps of the finished rooms.

[Open the homepage](site/index.html) · [Motion notes](motion.md) · [Storyboard](plan.md) · [V2 screen archive](study/index.html) · [Checks](verification.md)

## Running the site

The self-contained static build is in `site/`. Open `site/index.html` in Chrome or run `npm start` from this project and visit [the local preview](http://127.0.0.1:4173/). A static host should serve that directory at its root, with support for HTTP byte ranges and the correct MP4 and WebM MIME types.

For development, install dependencies with `npm ci`, edit the React components in `src/` or the style sheet in `site/`, and run `npm run build`. This keeps the original esbuild workflow. The Three.js timber screen is a separate bundle loaded only near the Why KPL section. On browsers without WebGL, the room underneath remains visible.

## V3 typography

The headings use Hanken Grotesk. The existing KPL wordmark, labels and body use Manrope. The Latin variable WOFF2 files and OFL licences live in `site/assets/`. The first section of `site/style.css` defines the responsive type scale, spacing, surfaces and text colours. The site serves its own fonts and preserves the direct file preview.

## Media

The entrance, living room and wardrobe use the owner's three 1920 × 1080 Higgsfield clips. The source files are untouched. The static build contains silent H.264 and VP9 encodes with short keyframe intervals and five stills per scene. The three clips are each 121 frames at 24 fps. To reproduce those derivatives from the same files, use `sh study/prepare.sh living.mp4 bedroom.mp4 entrance.mp4` with FFmpeg installed. For shots with different runtimes, adjust the frame positions and the five-second seek map in `src/film.js`.

The exterior uses matched architectural renders. The walkthrough is a design illustration. The entrance close-up has a circular pier while the exterior render has a rectangular pier. The portfolio is labelled as design visualisations. Replace these images with approved project photos before presenting the gallery as built client work.

## Enquiries

The form prepares a message for the visitor to review and send through WhatsApp. It does not store leads or email them. The contact number, map and Instagram link come from the existing KPL homepage. Confirm the product wording and business details before public launch.

## Checks

With the local server running and Chrome installed, `npm test` checks navigation, media seeking, reduced motion, the before/after slider, the gallery, window options and forms. Tests intercept outgoing messages locally. `npm run review -- 1440x900,390x844 story,transitions,below,tabs` captures both widths. Run `node study/proof.mjs` to update the local screen review. The comparison layouts use saved screenshots of the previous site. `node study/tour.mjs` records the live scroll sequence and converts the silent preview using FFmpeg. `node study/interior-tour.mjs` records the handoff from the final reveal through the new sections. Review files are stored separately from the public build.
