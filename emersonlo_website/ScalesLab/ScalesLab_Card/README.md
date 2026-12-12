# Scales Lab Architects card: desktop monitor mockup

A 23 second loop of the Scales Lab Architects homepage (scaleslab-site/index.html) and its thank-you page on a desktop monitor, on the card's grey (`#F5F5F4`). There is no phone. The canvas is 1400×1000, the same as the JVMC card; the monitor is 1016 px wide and centred, so it stays clear of the sides the 13:10 tile trims.

## What happens
1. **Hero (0 to 2.4s):** the Pico Fairfax slide zooms out slowly and the Arcadia slide fades in over it, as the slideshow does on the site.
2. **Scroll (2.4 to 12.7s):** the page glides down in steps: Work (the cursor rests on Pico Fairfax, its photo zooms and the caption rises), further down the grid, Services, The Process, About, then Contact. Each block fades in and rises 12px as it comes into view, as on the site: opacity over 400ms and the rise over 450ms on `cubic-bezier(0.23, 1, 0.32, 1)`, with blocks arriving together staggered by 40ms (160ms at most). Reveal times are worked out from the scroll path, the way the site's IntersectionObserver sees it (bottom 6% trimmed).
3. **Form (12.7 to 19.6s):** the cursor clicks into each field and types a name, email and site address, picks "Property owner / landlord" from the "I am a" menu, writes a line about the project, and clicks Send (red on hover).
4. **Thank you (19.8 to 22.8s):** thanks.html: the photo eases out of its zoom, "Thank you." and the button rise in, and a click on "Back to the site" returns to the hero, whose first slide is the same photo, so the loop is seamless.

## Files
- `index.html`: the page the card embeds, with all styles. The sizes copy the live site at a 1600 × 1000 window, drawn at 0.6175 so it fills the 988 × 618 screen.
- `mockup.js`: builds the page once, then each frame only sets transforms, opacity and the typed text. The timings are the constants near the top of the script section (MOVES, TYPE, SEND, THANKS, HOME). Edit it directly; there is no build step and no React.
- `sl/`: photos from scaleslab-site/images, scaled down (hero photos 1200 px wide, tiles 520 px, About photos 900 and 520 px, the Contact silhouette 460 px).

Same runtime as the other cards: it sits on the first frame until the home page posts `{pikspot: 'play'}`, and `{pikspot: 'pause'}` freezes it. `?autoplay` plays at once; `?t=<seconds>` shows one frame.

**Colours:** red `#E2382F`, ink `rgba(0,0,0,.85)`, grey `#6B6B6B`, hairline `#E6E6E6`.
**Fonts:** Inter Tight 400 (headline, titles) from Google Fonts; Helvetica Neue for everything else, as on the site.
