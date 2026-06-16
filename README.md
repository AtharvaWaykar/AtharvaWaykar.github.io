# Atharva Waykar Portfolio

This is a static, data-driven portfolio site built from your resume so it can be hosted on GitHub Pages or any similar static host.

## What is easy to extend

- Add new projects by editing [`content.js`](./content.js).
- Attach images or videos by placing files in `media/` and referencing them from each project's `media` array.
- Add new sections by copying one of the existing data-rendering blocks in [`script.js`](./script.js).

## Local preview

If you want to preview it locally, run a simple static server from this folder and open it in the browser.

## Suggested media layout

```text
media/
  vectorstore/
    screenshot-1.png
    demo.mp4
  uav-pipeline/
    diagram.png
```

## Notes

- The site is intentionally static so it is easy to host.
- The content file is the single source of truth for resume-driven sections.
- The layout already includes empty media shelves, so screenshots and videos can be added later without redesigning the page.
