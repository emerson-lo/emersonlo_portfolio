# Scales Lab Architects card: desktop monitor mockup

A 10 second loop of the Scales Lab Architects homepage (scaleslab-site/index.html) on a desktop monitor, on the card's grey (`#F5F5F4`). There is no phone. The canvas is 1400×1000, the same as the JVMC card; the monitor is 1016 px wide and centred, so it stays clear of the sides the 13:10 tile trims.

## What happens
1. **Hero (0 to 2.6s):** the Pico Fairfax slide zooms out slowly and the Arcadia slide fades in over it, as the slideshow does on the site.
2. **Work (2.6 to 4.8s):** the page glides down to the Work grid. The cursor moves onto Pico Fairfax, the photo zooms inside its frame and the caption chip rises.
3. **Case study (4.8 to 7.6s):** a click opens the overlay. The thumbnail grows into the main photo slot (360ms), the dim and the card fade in, and the photo column scrolls to the next picture. A click on the close button shrinks the photo back into its tile (240ms).
4. **Return (7.8 to 9.4s):** the cursor leaves and the page glides back to the top, so the loop is seamless.

## Files
- `index.html`: the page the card embeds, with all styles. The sizes copy the live site at a 1600 × 1000 window, drawn at 0.6175 so it fills the 988 × 618 screen.
- `mockup.js`: builds the page once, then each frame only sets transforms and opacity. Edit it directly; there is no build step and no React.
- `sl/`: photos from scaleslab-site/images, scaled down (hero photos 1200 px wide, tiles 520 px).

Same runtime as the other cards: it sits on the first frame until the home page posts `{pikspot: 'play'}`, and `{pikspot: 'pause'}` freezes it. `?autoplay` plays at once; `?t=<seconds>` shows one frame.

**Colours:** red `#E2382F`, ink `rgba(0,0,0,.85)`, grey `#6B6B6B`, hairline `#E6E6E6`.
**Fonts:** Inter Tight 400 (headline, titles) from Google Fonts; Helvetica Neue for everything else, as on the site.
