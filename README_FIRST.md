# KHUSHII MATHUR — ARCHITECTURE PORTFOLIO

A complete, single-page, vertically scrolling architecture portfolio built with HTML, CSS and JavaScript for GitHub Pages.

## What is included

- Continuous scrolling homepage with sticky anchor navigation.
- Hero collage using the supplied people-free architectural collage.
- Independent SVG walking figures layered over a stationary collage. The figures have animated arms, legs and body bob, plus separate paths across the stair composition.
- Five project archive entries linked to five detailed project sections on the same page.
- Editable About portrait and statement.
- CV download and Contact links.
- Exact six-colour palette plus restrained editorial accents and atmospheric gradients.
- Mobile-responsive layouts and reduced-motion support.
- `.pages.yml` configuration for the free hosted Pages CMS workflow.

## Deploy to GitHub Pages

1. Extract this ZIP.
2. Upload **all files and folders inside** this directory to the root of your GitHub repository. Do not upload the ZIP itself.
3. Commit the upload to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Set Source to **Deploy from a branch**, Branch to **main**, Folder to **/(root)**, then Save.
6. Wait for the `pages build and deployment` workflow to complete.
7. Open the GitHub Pages URL and hard-refresh if needed.

All site paths are relative, so this works both for a project site such as `username.github.io/repository/` and a user site such as `username.github.io/`.

## Update text, projects and images without editing code

This bundle includes `.pages.yml` for Pages CMS.

1. Open https://app.pagescms.org and sign in using the GitHub account that owns the portfolio repository.
2. Install/authorise the Pages CMS GitHub App for this repository when prompted.
3. Open the portfolio repository.
4. The sidebar should show **Site settings** and **Portfolio projects**.
5. Use Site settings to replace the hero collage, upload your portrait, edit your tagline and About text, upload your CV PDF and add email/LinkedIn links.
6. Use Portfolio projects to replace each project cover, edit the project descriptions and upload gallery images with captions.
7. Save. Pages CMS commits the content changes to GitHub. GitHub Pages then republishes the updated site.

The public website does not expose an admin route. Editing is done through the authenticated Pages CMS service connected to your GitHub repository. The repository itself is public because GitHub Pages free hosting uses public repositories.

### Image upload locations

- Images: `assets/uploads/`
- CV and other documents: `assets/documents/`
- Main hero collage currently lives at `assets/hero-collage.webp`.
- Gradient reference lives at `assets/ombre-gradient.webp`.

When replacing the hero collage through Pages CMS, select the new image in **Site settings → Hero collage image**. Do not delete the existing default image until the replacement is saved and the live page has been checked.

## Important content notes

- The first four project titles and summaries are based on information Khushii has supplied.
- The fifth project is intentionally a placeholder.
- No awards, project dimensions, technical specifications, professional experience or contact details have been invented.
- Project image areas display designed placeholders until real project images are uploaded.
- Keep the project `id` values unchanged (`planetarium`, `hospital`, `passenger-plaza`, `lighting-research`, `project-five`) because these are the internal anchor targets used by the cards.

## About the walking silhouettes

The hero's people are separate inline SVG shapes; they are not baked into the collage image. Their articulated arms and legs animate independently while SVG motion paths move the figures along the stair and landing paths. The collage image is stationary.

The paths and figure scale are tuned to the supplied 1672 × 941 collage. If you replace the collage with a different composition, the figure paths may need repositioning in `index.html`.

The animation is decorative and does not rely on an external animation service. Users with reduced-motion enabled will not see the animated walkers.

## Editing code later

- `index.html`: page structure and SVG walking figures.
- `styles.css`: all visual styles, layout, colours and animation keyframes.
- `script.js`: content rendering, project links, navigation and data loading.
- `content/site-settings.json`: editable site details.
- `content/projects.json`: editable project data.
- `.pages.yml`: Pages CMS editor configuration.

## Before publishing professionally

Replace your portrait placeholder, project covers/galleries, CV, email and LinkedIn. Check all project descriptions and add only details that accurately reflect your work.
