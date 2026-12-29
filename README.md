# dabbler.pro

Static marketing site. The app lives at app.dabbler.pro.

- Pages are generated: edit `tools/build.py`, then run `python3 tools/build.py`. Do not edit the root `.html` files by hand.
- Legal text is kept word for word in `tools/legal/*.html`; the build only restyles it.
- Settings (store links, public feed URL, form endpoint, email): `assets/js/config.js`.
- Design system: `assets/css/tokens.css` (copied from the Dabbler DS), `assets/img/icons.svg` (Iconsax), fonts Gloock and Glory in `assets/fonts`.
- Games, Classes and Venues on the home page show only when `feedUrl` returns at least a minimum number of items.
