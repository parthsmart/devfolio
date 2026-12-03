# Live deployment verification

Checked in a fresh Chrome session on December 3, 2026. [Open the public DevFolio page](https://parthsmart.github.io/devfolio/).

- The homepage and stylesheet each returned HTTP 200. Both responses matched the PR’s source files after normalizing line endings.
- Chrome found the header and navigation, the About and Projects sections, and the contact footer. It computed Flexbox for the header and Grid for the project list.
- The keyboard skip link focused the main content, and the Projects navigation link opened the Projects section.
- All three linked GitHub project pages returned HTTP 200. The footer exposed the email, GitHub, and LinkedIn links.

| Viewport width | Project columns | Document width |
| --- | ---: | ---: |
| 320 px | 1 | 320 px |
| 390 px | 1 | 390 px |
| 768 px | 2 | 768 px |
| 1280 px | 3 | 1280 px |

The document width matched the viewport at each size.

[Full-page desktop screenshot at 1280 px](desktop-1280.png) · [Full-page mobile screenshot at 390 px](mobile-390.png)
