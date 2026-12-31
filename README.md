# vmaxfit 3.0 (React, Tailwind CSS, GSAP)

    npm install
    npm run dev

## Structure

    src/
      assets/images, assets/videos
      components/ScrollLine     shared across pages
      hooks/useInView.js        scroll-into-view trigger
      pages/Home/Home.jsx
      pages/Home/components     sections used only by Home
      styles/index.css          colours, font, animations

- Colours: edit the `--color-*` values in `src/styles/index.css`.
- Font: loaded in `index.html`, applied through `--font-sans`.
