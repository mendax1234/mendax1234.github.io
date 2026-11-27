# Wenbo (Daniel) Zhu's Academic Website

This repository powers a modern redesigned academic personal website based on Academic Pages and Minimal Mistakes. It keeps the Jekyll/GitHub Pages publishing model, but updates the visual system with compact cards, responsive grids, dark-mode friendly styling, data-driven academic previews, and a floating table of contents for long posts.

## Structure

- `_pages/`: About, blog archive, tag/category archives, sitemap, and 404.
- `_posts/`: published blog posts.
- `_data/`: `navigation.yml`, `ui-text.yml`, `news.yml`, `chips.yml`, and `research.yml`.
- `_includes/` and `_layouts/`: shared Jekyll templates, including the dormant data-driven chip and research sections.
- `_sass/layout/`: site and component styles.
- `assets/`: CSS, JavaScript, fonts, and other runtime assets.
- `images/`: profile, education, post images, and media previews.
- `scripts/`: local media preparation tools.

The unused draft/publication/talk/teaching collections, example pages, CV data, download files, and talk-map generator have been removed. Add future chips and research through YAML rather than the old collections.

## Local Development

Install Ruby/Bundler dependencies, then run:

```bash
bundle install
bundle exec jekyll serve
```

The site will be available at `http://localhost:4000`.

## JavaScript build tools

`package.json` is required only when changing the bundled JavaScript sources. The deployed site uses the committed `assets/js/main.min.js`; GitHub Pages does not need Node to serve it.

```bash
npm install
npm run build:js
```

This bundles jQuery, the responsive navigation plugin, and `assets/js/_main.js`. The other JavaScript modules are served directly. Keep the package manifest and source files so the bundle can be rebuilt. Docker/devcontainer configuration and the old Markdown generators have been removed.

## Media Guidelines

Use optimized JPG, PNG, WebP, or MP4 files. Keep file sizes modest because these images appear in repeated card lists.

| Surface | Ratio | Notes |
| --- | ---: | --- |
| Education logos | `16:9` | Transparent 600 × 338px WebP canvas; centered logo occupies 64% of the image width. Frame remains responsive. |
| Research/chip previews | `16:9` | Preview frames for the optional YAML-driven homepage sections. |
| Blog post media | `2:1` | Used in compact blog cards and social previews. Works best with clear subject matter and limited text. |

Research and chip rows use an image beside their text. On mobile, the image stacks above the text.

## Deployment

Push changes to the GitHub Pages branch for this repository. GitHub Pages builds the Jekyll site automatically.

## Media Optimization

Raster images added under `images/education`, `images/chips`,
`images/posts`, or `images/research` are automatically converted to WebP
by GitHub Actions. SVG files stay as SVG because they are already efficient
vector assets. Animated GIFs are converted to animated WebP without dropping
their frames. The workflow keeps the original raster image as the source,
creates a sibling `.webp` file, and updates site references whenever the WebP
payload is smaller. Inline images in blog posts also receive native lazy
loading and asynchronous decoding attributes.
Redundant WebP-only `<picture>` wrappers are collapsed automatically, and
controlled post videos receive `preload="none"` so they download only when a
visitor chooses to play them.

The recommended workflow is to optimize locally before committing. Set up the
local environment once:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r scripts\requirements.txt
```

For each new post:

1. Add the GIF, JPG, JPEG, or PNG under `images/posts`.
2. Reference the original filename in the post and provide meaningful `alt`
   text for each image.
3. Run:

   ```powershell
   .\.venv\Scripts\python.exe scripts\optimize_media.py --update-references
   ```

   A typical post image will then look like:

   ```html
   <img
     src="../images/posts/example/photo.webp"
     width="550"
     loading="lazy"
     decoding="async"
     alt="A meaningful description of the image">
   ```

4. Review and commit the original image, generated WebP, updated post, and
   `images/.webp-manifest.json` together.
5. Push the commit to GitHub.

Do not manually change the extension to `.webp`; the optimizer does so only
when WebP is smaller. It skips unchanged files, uses WebP quality 82, and
limits very wide images to 1920 pixels. Run
`python scripts/optimize_media.py --help` for configuration options.

GitHub Actions runs the same optimizer when source images or posts are pushed.
This is a safety net when the local step is forgotten; normally it finds
nothing to change. When it does find changes, it creates a second automated
commit, which causes another GitHub Pages deployment.

## Credits

This site is built from the Academic Pages/Minimal Mistakes ecosystem and customized for Wenbo (Daniel) Zhu's academic portfolio, writing, projects, and publications.


### Education logo sizing

Keep the existing responsive **16:9 education frames** and row layout. Adjust the logo inside the image rather than changing the frame dimensions.

- Export each logo on a **600 × 338px transparent canvas**.
- Center the visible logo at **384px wide (64% of the canvas width)**, preserving its aspect ratio. The surrounding transparent space keeps the mark smaller inside the existing frame.
- Current assets: `images/education/EPFL-trimmed.webp` and `images/education/NUS-trimmed.webp`, both **600 × 338px**. The filenames are retained for compatibility.
- CSS displays the entire canvas without additional image padding. The frame supplies the rounded corners and theme background.
- Originals remain unchanged. To regenerate, install Pillow (`python -m pip install Pillow`) and run `python scripts/prepare_education_logos.py` from the repository root. Change `LOGO_WIDTH` to adjust only the mark's size.

## Homepage research and chip data

The homepage intentionally continues to show **Coming soon** for Chip Gallery and Research. Its content is unchanged by the template cleanup.

Future entries live in `_data/chips.yml` and `_data/research.yml`; each currently contains two clearly marked placeholders. Replace these with your real content before enabling the sections. Both use:

- `id`: a unique identifier.
- `title`, `image`, `image_alt`, `description`: card content; descriptions support Markdown.
- `selected`: `true` for the initial Selected view, `false` for the All view only.
- `placeholder`: keep `true` for examples; remove it or set `false` for real work.
- `links`: a list of `{label, url, icon}` resources. Supported icons: `paper`, `code`, `website`, `video`. Use `[]` when there are no resources; no inactive buttons are generated.

Research also supports `authors` (each with `name`, optional `url`, and optional `markers`) and `venue`. Author markers such as `*`, `†`, and `§` render as superscripts. Chips support a `status` line.

When ready, replace the corresponding Coming soon paragraph in `_pages/about.md` with `{% include home/chip-gallery.html %}` or `{% include home/research.html %}`. Both templates use the shared `_includes/home/academic-entry.html` and preserve the Selected/All controls.
