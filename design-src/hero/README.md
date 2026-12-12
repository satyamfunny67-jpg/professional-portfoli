# Hero source (Stitch design)

Rebuild `public/hero.css` from this folder:

    npm i -D tailwindcss@3.4.17
    npx tailwindcss -c tailwind.config.js -i input.css -o ../../public/hero.css

Config uses `important: '#home'`, so every utility is scoped to the hero section and preflight is off.
Hero markup lives in `public/portfolio.html` (section `#home`), copied from `hero-src.html`.
The warrior picture is expected at `public/assets/hero-warrior.jpg` (not yet added).
