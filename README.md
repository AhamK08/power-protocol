# Power Protocol — Coaching by Sagnik Das

A one-page website for **Power Protocol**, an independent fitness and strength coaching service run by coach **Sagnik Das**. Visitors can read about the coach, compare the four coaching programs, see real training and competition-day photographs, read what four athletes and one client say about the coaching, and enquire by phone or Instagram.

Built for the **Website Development Final Project**, BBA (Digital Business and Entrepreneurship), IIM Bangalore. The business owner has approved the student project and the use of the business's own materials.

- Live site: _add the Netlify URL after deployment_
- Repository: _add the GitHub URL after pushing_
- Enquiries: phone +91 6294637508 and Instagram https://www.instagram.com/power_protocol/

## Technology stack

| Layer | Choice |
| --- | --- |
| Structure | HTML5, semantic elements (`header`, `nav`, `main`, `section`, `figure`, `footer`, `dialog`) |
| Style | CSS3: custom properties, Grid, Flexbox, fluid `clamp()` sizing, media queries |
| Behaviour | Vanilla JavaScript (ES6), no libraries |
| Fonts | Google Fonts: Anton (headlines), Barlow Condensed (labels and buttons), Barlow (body text) |
| Hosting | Netlify, deployed from GitHub with no build step |

No frameworks, no package manager and no build command.

## Features

1. **Responsive navigation.** Inline links on wide screens; a hamburger menu at 1280px and below that opens a full-screen list, closes on link click or Escape, and updates `aria-expanded`.
2. **Navigation behaviour.** Smooth scrolling to sections, a header that turns solid after scrolling, and a highlight on the link for the section currently in view.
3. **Programs rendered from data.** The four program cards are built by JavaScript from an array of objects (`programs` in `script.js`).
4. **Working category filters.** All, Strength, Physique and Return to training. The grid is cleared and re-rendered with matching programs, and a status line announces the result.
5. **Athlete cards and testimonials rendered from data.** Athlete photo cards come from the `athletes` array. Testimonial cards come from `athletes` plus a `clients` array, so each name, thumbnail and statement stay together. Anyone with no `testimonial` gets no quote card, and the block hides itself if there are none.
6. **FAQ accordion.** Real buttons with `aria-expanded` and `aria-controls`; arrow keys, Home and End move between questions.
7. **Photo lightbox.** Athlete and community photos open in a native `<dialog>` with previous, next, close, arrow-key and Escape support. Focus returns to the photo that opened it.
8. **Accessibility.** Skip link, one `h1`, ordered headings, alt text on every photo, visible focus outlines, touch-friendly controls, and `prefers-reduced-motion` support.

### Course concepts and where to find them

| Concept | Where |
| --- | --- |
| Variables, constants | `INSTAGRAM_URL`, `lightboxIndex`, `shown` in `script.js` |
| Arrays and objects | `programs`, `athletes`, `clients`, `CATEGORY_LABELS` |
| Loops | `for...of` in `renderPrograms`, `renderAthletes`, `createList`; `forEach` on buttons and links |
| Functions | `createProgramCard`, `renderPrograms`, `renderTestimonials`, `setFilter`, `setMenu`, `setPanel`, `openLightbox` and others |
| Conditionals | Filter matching, photo-or-plate media, optional program note, skipping athletes with no statement, keyboard handling |
| DOM selection | `getElementById`, `querySelector`, `querySelectorAll`, `closest` |
| DOM manipulation | `createElement`, `appendChild`, `textContent`, `setAttribute`, `dataset`, `hidden` |
| Event listeners | `click`, `keydown`, `scroll`, `close`, media-query `change` |
| `classList` | `toggle`, `add`, `remove`, `contains` for the menu, filters, header and scroll lock |
| CSS Grid | Section layout, program grid, timeline, athlete grid, testimonial grid, community mosaic, contact details, footer |
| Flexbox | Header, buttons, hero, filter row, cards |
| Custom properties | Colour, type, spacing tokens in `:root`; a per-card `--accent` |
| Media queries | 1280px (menu), 960px (tablet), 640px (phone), reduced motion |

## Design

The palette comes from the Power Protocol student T-shirt: near-black `#181516`, charcoal `#262122`, vintage gold `#E7C78C`, rose red `#AD413A`, serpent green `#587454`, flame orange `#E77D47` and ivory `#F4EBDD`. Gold carries headlines and branding. Red, orange and green are used sparingly: the small "loaded bar" of plates beside each section number, card accents and the timeline bar.

The site uses a text wordmark. The skull-and-serpent artwork appears only in the real photograph of the T-shirt and has not been redrawn or presented as a logo.

## File structure

```
power-protocol/
├── index.html              Page structure and content
├── style.css               All styling and responsive rules
├── script.js               Data, rendering and interactions
├── README.md               This file
├── assets/
│   ├── favicon.svg         Text monogram for the browser tab
│   └── images/
│       ├── coach-sagnik-hero.jpg            Hero portrait
│       ├── coach-sagnik-deadlift.jpg        Coach section and gallery
│       ├── coach-sagnik-squat.jpg           Powerlifting card and gallery
│       ├── training-barbell.jpg             Powerbuilding card and gallery
│       ├── physique-stage.jpg               Bodybuilding card and gallery
│       ├── physique-back-pose.jpg           Gallery
│       ├── team-competition-day.jpg         Community gallery
│       ├── merch-power-protocol-tee.jpg     Community centrepiece
│       ├── client-aham-kundu-thumb.jpg      Aham Kundu's testimonial thumbnail
│       ├── athlete-ayushman-01.jpg          Ayushman (medal and hand signs)
│       ├── athlete-ayushman-01-thumb.jpg    His testimonial thumbnail
│       ├── athlete-ayushman-02.jpg          Ayushman (holding medal up)
│       ├── athlete-ayushman-02-thumb.jpg    His testimonial thumbnail
│       ├── athlete-indra.jpg                Indra
│       ├── athlete-indra-thumb.jpg          His testimonial thumbnail
│       ├── athlete-sresth.jpg               Sresth (white T-shirt)
│       └── athlete-sresth-thumb.jpg         His testimonial thumbnail
└── docs/
    ├── wireframe.html      Desktop and mobile wireframe (documentation only)
    └── wireframe.png       Image of the wireframe for the submission PDF
```

All paths are relative, so the site works from any folder or domain.

## Run it locally

1. Download or clone the repository.
2. Open `index.html` in a browser. Nothing needs installing.

Optional, for a local server: `python3 -m http.server 8000` in the project folder, then visit `http://localhost:8000`.

## Deploy: GitHub and Netlify

1. Create a **public** repository on GitHub, for example `power-protocol`.
2. Upload every file and folder from this project, keeping the structure above (`index.html` must sit at the top level).
3. In Netlify choose **Add new site → Import an existing project → GitHub** and pick the repository.
4. Leave **Build command** empty and set **Publish directory** to `/` (the repository root). Deploy.
5. Copy the Netlify URL and the GitHub URL into the top of this README and into the final submission PDF.

Every later push to the repository redeploys the site automatically.

## Updating content

- **Programs:** edit the `programs` array near the top of `script.js`. To give a card a photo, set its `image` to an object with `src`, `alt`, `width` and `height`; leave it as `null` to keep the plate-ring panel.
- **Athletes and testimonials:** edit the `athletes` array in `script.js`. Each athlete's `testimonial` text and `thumb` image sit in the same object as their name and photo. Set `testimonial` to an empty string to remove one statement.
- **Replacing a photo:** save the new file in `assets/images/` under the same file name. The current photos are cropped from Instagram screenshots, so original full-resolution files will look sharper.
- **Client cards:** edit the `clients` array in `script.js`. A client card looks the same as an athlete card; `role` and `detail` set the two small lines under the name.
- **Phone number:** it appears in five places in `index.html` (coach facts, FAQ, contact button, contact details, footer). Search for `6294637508` to change them all.

## Attribution and permissions

- **Photographs and merchandise artwork** belong to Power Protocol and the people pictured. They are used with the business owner's approval for this student project. The images were cropped to remove Instagram interface elements and are otherwise unedited.
- **Athlete photographs and testimonials** are included on the understanding that each athlete has agreed to appear and has approved the statement published under their name. The four statements are reproduced word for word as supplied. Remove an athlete by deleting their entry from the `athletes` array.
- **Client progress card:** Aham Kundu's statement and thumbnail are his own and are used at his request. No weights, measurements or other figures are stated, and the section carries an "Individual results vary" note.
- **Coach experience statement** (over 9 years of training experience; multiple state-level powerlifting champions and national-level participants coached) and the **phone number** are published as supplied for the business.
- **Stage, back-pose and barbell photographs** were supplied by the business. The people in them are not named on the site.
- **Fonts:** Anton, Barlow and Barlow Condensed, served by Google Fonts under the SIL Open Font License.
- **Not included on purpose:** prices, email, address, certifications, client numbers and individual competition placings. None were supplied, so none are shown. The "ESTD. 2019" on the T-shirt is visible in the photograph but is not stated as the founding date anywhere in the site copy.
- Return-to-training coaching is described as non-clinical. The site states that Power Protocol does not diagnose or treat injuries.

## Change log

**Version 3 (7 December 2026)**

- The stand-alone client transformation section is gone. It is now one testimonial card, the same size and design as the athlete cards: Aham Kundu, Client progress, 8-month transformation.
- The "In their own words" heading moved into the first cell of the testimonial grid, so the five cards sit in an even grid.
- Added Sagnik Das's experience statement to The Coach section, with two new fact rows.
- Added the phone number +91 6294637508 as a tap-to-call button and a contact detail, and to the coach facts, FAQ and footer.
- Section rail numbers after Athletes moved up by one. The lightbox now covers 11 photographs.
- Removed the four `client-story-*.jpg` files; added `client-aham-kundu-thumb.jpg`.

**Version 2 (7 December 2026)**

- Added the "In their own words" testimonial cards for Ayushman (hand signs), Sresth, Indra and Ayushman (holding medal), each with a thumbnail cropped from that athlete's own photograph. The holding note was removed.
- Added four client photographs to the eight-month story section.
- Added the stage photograph to the Bodybuilding card and the barbell photograph to the Powerbuilding card.
- Added a second gallery row in Community: on stage, back pose, barbell work.
- The lightbox now covers 15 photographs.
- No change to colours, fonts, layout system, filters, menu, accordion or lightbox behaviour.

**Version 1 (7 December 2026)**: first complete build.

## Testing

Checked in headless Chrome at 320, 360, 390, 640, 768, 820, 960, 1024, 1280, 1366, 1440 and 1920px wide: no horizontal overflow, no broken images and no JavaScript errors. The menu, filters, accordion and lightbox were exercised by script at phone and desktop sizes. It has not been tested by hand on physical phones, Safari or Firefox; do that after deployment.
