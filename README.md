# Wenbo (Daniel) Zhu's website

The source for [my personal website](https://mendax1234.github.io/), where I write about university life, projects, and research. Built with Jekyll and hosted on GitHub Pages.

## Run locally

You'll need Ruby and Bundler:

```sh
bundle install
bundle exec jekyll serve
```

Open `http://localhost:4000`. Restart the server after editing `_config.yml`.

To publish, push to the repository's GitHub Pages branch.

## Where to edit

| What you're changing | Where it lives |
| --- | --- |
| Homepage | `_pages/about.md` |
| Blog posts | `_posts/` |
| Navigation and news | `_data/navigation.yml`, `_data/news.yml` |
| Site settings and profile | `_config.yml` |
| Shared HTML and layouts | `_includes/`, `_layouts/` |
| Styles | `_sass/layout/` |
| JavaScript | `assets/js/` |
| Images | `images/` |

Chip Gallery and Research show “Coming soon” for now. When there's work to add, replace the examples in `_data/chips.yml` and `_data/research.yml`, and remove or disable their `placeholder` flags. The sample entries show the available fields; `selected` controls which entries appear in the initial Selected view.

To display them, replace the matching paragraph in `_pages/about.md` with `{% include home/chip-gallery.html %}` or `{% include home/research.html %}`.

## Adding images

Put post images in `images/posts/` and give them useful alt text. Reference the original filename, then let the optimizer generate WebP files and update the references when it produces a smaller file.

Set up the Python tools once (PowerShell):

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r scripts\requirements.txt
```

After adding images, run:

```powershell
.\.venv\Scripts\python.exe scripts\optimize_media.py --update-references
```

Review and commit the originals, generated WebP files, changed references, and `images/.webp-manifest.json` together. GitHub Actions also runs the optimizer on relevant pushes, but doing it locally lets you review the result before publishing. Run the script with `--help` for options.

Use 2:1 images for blog card previews and 16:9 for chip and research previews. These ratios apply to previews, not every image inside a post.

Education logos use a 600 × 338px transparent canvas with the logo centered at 384px wide. Run `python scripts/prepare_education_logos.py` to regenerate them; change `LOGO_WIDTH` in that script to resize the logo inside the existing frame.

## Changing JavaScript

Only jQuery, `assets/js/plugins/jquery.greedy-navigation.js`, and `assets/js/_main.js` go into the committed bundle. After changing those sources, rebuild it:

```sh
npm install
npm run build:js
```

Commit `assets/js/main.min.js` with the source changes. The other JavaScript files are served directly and need no build step.

The theme started with [Academic Pages](https://github.com/academicpages/academicpages.github.io) and [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes).
