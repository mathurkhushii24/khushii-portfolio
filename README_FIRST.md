KHUSHII MATHUR — ARCHITECTURE PORTFOLIO
======================================

This is a complete static website designed for GitHub Pages. It uses one continuous scrolling page with working section navigation and project jump links.

WHAT IS INCLUDED
----------------
index.html               Main website structure
styles.css               Visual design, responsive layouts and animations
script.js                Navigation, project rendering and content loading
content/site-settings.json  Editable personal details and image paths
content/projects.json       Five editable project records
.pages.yml                Pages CMS configuration
assets/hero-collage.png   The people-free architectural collage supplied for the hero
assets/ombre-gradient.png The gradient palette background
assets/walk-man.gif       Transparent walking-cycle silhouette
assets/walk-woman.gif     Transparent walking-cycle silhouette
assets/uploads/           Upload replacement images here using Pages CMS
assets/files/             CV and other downloadable files

INSTALL ON GITHUB PAGES
-----------------------
1. Download and extract the ZIP.
2. Open the extracted folder named khushii-portfolio-rebuild.
3. Upload EVERYTHING INSIDE that folder into the ROOT of your existing GitHub repository.
4. Keep the folder structure intact. In particular, upload the assets and content folders and the hidden .pages.yml file.
5. Commit directly to the main branch.
6. Wait for GitHub Pages to deploy, then hard-refresh the published site (Ctrl+Shift+R).

IMPORTANT: Do not upload the ZIP itself or the outer folder. Upload the contents directly into the repository root. If .pages.yml is not visible in Windows File Explorer, enable View > Show > Hidden items.

PAGES CMS CONTENT EDITOR
------------------------
The .pages.yml file configures Pages CMS to edit site settings and the five project records.

1. Visit https://app.pagescms.org/ and sign in with GitHub.
2. Install/authorise the Pages CMS GitHub App for your account and select your portfolio repository.
3. Pages CMS reads .pages.yml from the repository root.
4. Open Site settings to replace the collage, portrait, tagline, about text, CV and contact links.
5. Open Projects to edit project titles, cover images, descriptions, technical notes and gallery images.
6. Saving in Pages CMS commits the changes to GitHub. GitHub Pages then republishes the site.

The public website does not contain an in-page admin panel. Content editing happens securely through your authorised Pages CMS / GitHub account.

REPLACING IMAGES
----------------
- Hero collage: Site settings > Hero collage image.
- About portrait: Site settings > About portrait.
- Project covers: Projects > Project cover image.
- Project galleries: Projects > Project image gallery.
- CV: Site settings > CV PDF.

The first four project records are your known projects. The fifth entry is intentionally a placeholder for a project you have not yet selected. No project drawings or specifications have been fabricated.

ANIMATION NOTES
---------------
The hero collage is a stationary image. The black people are separate transparent GIF elements. Their walking cycles animate independently, while CSS moves each figure along a separate path over the staircase. The page respects reduced-motion preferences by hiding the moving figures when a visitor has requested reduced motion.

If the scale or path of a walker needs adjusting for your final collage image, change the walker rules near the top of styles.css (@keyframes walk-a, walk-b, walk-c, walk-d and walk-e).

GITHUB PAGES PATHS
------------------
All site paths are relative (for example assets/hero-collage.png) so the site works both as a GitHub project site and as a root Pages site. Pages CMS media paths that begin with / are normalised by script.js for project-site compatibility.
