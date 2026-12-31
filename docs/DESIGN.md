# 365 days: Hack Club community references

## Sites actually inspected

On 31 December 2026, the live pages below were opened and their screenshots inspected, alongside their public repositories. These references replace the previous printed-calendar direction.

| Website | Repository | Observation used in this design |
| --- | --- | --- |
| https://scraps.hackclub.com/ | https://github.com/hackclub/scraps | Primary reference: black-and-white community drawings, a small navigation, direct language and plenty of empty space |
| https://swirl.hackclub.com/ | https://github.com/hackclub/swirl | A recognisable illustrated identity and a simple participation action |
| https://highseas.hackclub.com/ | https://github.com/hackclub/high-seas | The illustration establishes the setting; interface controls support it |

Juice's repository was read, but its live website stopped at a browser verification checkpoint. No claim is made to have inspected its visual design.

No third-party website code, page copy or layout was copied. The design uses broad observations from these sites: a community illustration, an informal wordmark, simple navigation and very little homepage copy. It retains the site's own sticky-note functionality.

## Community artwork

Hero artwork: **dino sealing letters**, from `hackclub/dinosaurs`:

https://github.com/hackclub/dinosaurs/blob/main/dinosaur_sealing_letters_with_wax.png

The image was opened at its actual raw URL and visually inspected. The repository identifies its licence as MIT. The image is referenced from the original host, without editing, recolouring or generating a replacement. Visible credits link back to the source collection. The repository credits Nathaniel the Alligator as Orpheus's creator and includes community contributions; do not represent this image as original work by this project.

Image URL: https://raw.githubusercontent.com/hackclub/dinosaurs/main/dinosaur_sealing_letters_with_wax.png

Flag: https://assets.hackclub.com/flag-standalone-bw.svg (official Hack Club asset). Used as a link to Hack Club, not a claim of official project sponsorship. The About dialog explicitly describes the site as independent.

These are remote assets. The page needs a network connection to load them. No local copies are bundled. To self-host, obtain the original files and preserve their original notices and applicable licence text. No third-party art was copied out of the Scraps, Swirl or High Seas repos.

## Final interface

- White background, black text and compact outlined navigation.
- A community-made Orpheus drawing next to `365 days.` and `what do you want to do this year?`.
- One `leave a note` action and a short inclusion line.
- A pastel sticky-note wall with titles, short descriptions, names and stars.
- No numbered marketing sections, calendar illustration, slogans, resource list, artificial statistics or invented member accounts.
- Existing note reading, editing, deletion, stars, reports, moderation and HCA integration retained.
- System fonts: Comic Sans MS/Chalkboard SE/Bradley Hand for handwritten headings, Trebuchet MS/Arial for interface text. The exact fallback differs by operating system. No external font requests.

## Example content

The preview notes remain original project ideas informed by official Hack Club resources, not real submissions. All stars start at zero. Source links appear inside the full example text, so the homepage stays short.

Sources: https://sprig.hackclub.com/ , https://blot.hackclub.com/ , https://clubs.hackclub.com/ , https://jams.hackclub.com/ , https://solder.hackclub.com/ , https://github.com/hackclub . No current reward or programme-availability promises are made.

## Validation

Run `node scripts/preview.mjs`, `node scripts/check-source.mjs`, and `node scripts/check-preview.mjs`. The preview uses the same CSS and hero markup as the application. Its interactions have separate dependency-free JavaScript.

The preview checks use a minimal DOM harness, not a real browser. They cover search, note reading, zero stars, visitor sign-in prompts, filters and empty states. Full Next.js/TypeScript, live HCA and database tests remain unverified because package downloads were blocked. Local file rendering was blocked by browser policy earlier in the task; the final site has not been visually inspected. The research websites and the original dinosaur image were visually inspected.
