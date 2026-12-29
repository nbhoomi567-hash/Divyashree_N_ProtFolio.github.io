# Divyashree N — Portfolio

A responsive, static HTML/CSS/JavaScript portfolio based on the supplied December 2026 resume and the previous portfolio. No npm, framework, backend, paid hosting, or API key is required.

## Folder structure

```
index.html
styles.css
script.js
README.md
.nojekyll
assets/
  Divyashree_Resume.pdf
  profile.jpg                     (optional — add your own photo)
  projects/                       (optional — add real project screenshots)
    snap-deals.jpg
    career-guidance.jpg
    esg-reporting.jpg
  certificates/                   (add your actual certificate images)
    python-essentials-1.jpg
    python-essentials-2.jpg
    research-methodology-ipr.jpg
    cloud-computing.jpg
```

Only the resume is supplied in the package. Photo, screenshots and certificates have not been provided. The site displays a monogram, project covers, and simple issuer labels as fallbacks; these are not fabricated certificates or screenshots. Preview controls activate automatically when each actual image is available.

## 1. Preview locally

1. Extract the ZIP file.
2. Open the extracted folder in VS Code.
3. Open `index.html` in your browser, or use the Live Server extension if installed in VS Code.
4. Test the navigation, theme toggle, project filters, resume download and certificate previews.

## 2. Add certificates

1. Collect your real certificate images. Save them as JPG files, ideally with readable text and reasonable file sizes.
2. Put each file in `assets/certificates/` with exactly these names:

| Certificate | Filename |
| --- | --- |
| Python Essentials 1 | python-essentials-1.jpg |
| Python Essentials 2 | python-essentials-2.jpg |
| Research Methodology & IPR | research-methodology-ipr.jpg |
| Cloud Computing | cloud-computing.jpg |

If your images are PNG, use their real extension and edit the corresponding `data-src` attribute in index.html. Renaming a PNG extension to JPG does not actually convert the image. Filenames are case-sensitive on GitHub Pages.

When the image loads, its preview appears automatically. Clicking it opens a large view and an option to open the original image. Escape or the close button exits the preview.

To add another certificate, copy an existing `<article class="cert-card"> ... </article>` inside the certifications section in index.html. Update the title, issuer, alt text, aria-label, and data-src filename, then put the new actual image in the certificates folder. No JavaScript change is required.

## 3. Add optional profile and project images

- Save a professional headshot at `assets/profile.jpg` (a square or portrait photo is recommended).
- Save genuine screenshots as `assets/projects/snap-deals.jpg`, `assets/projects/career-guidance.jpg`, and `assets/projects/esg-reporting.jpg`.
- For a different filename or image extension, edit the appropriate data-src in index.html.
- If you do not want to share a photo or screenshots, leave the files absent and the designed fallbacks will stay visible.

## 4. Update your existing GitHub Pages portfolio

Your existing repository: https://github.com/nbhoomi567-hash/Divyashree_N_PortFolio.github.io

Your previous published URL: https://nbhoomi567-hash.github.io/Divyashree_N_PortFolio.github.io/

These are taken from your earlier portfolio information, not live-verified here.

1. Sign in to your GitHub account and open the existing portfolio repository.
2. Before editing, keep a local backup of the old files.
3. Extract the downloaded ZIP. Upload its contents (not the ZIP and not an extra containing folder) to the repository's configured publishing folder. In the usual root setup, index.html, styles.css, script.js, .nojekyll and assets/ must sit at the repository root.
4. On GitHub, use Add file → Upload files to upload the extracted files and folders, or use Git locally. Confirm the files are in the right locations before committing.
5. Keep unrelated existing assets unless you intentionally want to delete them.
6. Open Settings → Pages. If the site is already working, leave the existing source configuration unchanged. If setting up from scratch, use Deploy from a branch, select your publishing branch (usually main), and choose /(root) if the files were placed at the root.
7. Commit the changes and wait for GitHub Pages to finish deploying. Reopen the published link or hard refresh if an older cached version appears.
8. Test the public portfolio on a phone and desktop. Check that the PDF downloads, LinkedIn/GitHub links open correctly, and each uploaded certificate is viewable.

### Optional Git workflow (from a clone of your existing repository)

Copy the package's files and folders into the cloned repository. Then, on the branch used for publishing:

```bash
git status
git add index.html styles.css script.js README.md .nojekyll assets/
git commit -m "Redesign portfolio and add certificate gallery"
git push
```

If the repository uses a README you want to preserve, do not overwrite that README; keep this guide locally instead. Do not force-push.

## 5. Keep the portfolio current

- Replace assets/Divyashree_Resume.pdf with your updated resume whenever needed.
- Update descriptions, internships, achievements, skills, and education in index.html.
- Edit styles.css to customize color variables, spacing and layout.
- Edit script.js only if changing interactions.
- All authentic certificate images should be legible and genuinely yours. Review them for private information (certificate IDs, signatures, addresses, QR codes) before making them public; redact sensitive details if appropriate.
- The current resume and phone number are included, as in your original portfolio. Remove anything you prefer not to publish, including from the PDF itself.
- The portfolio uses the updated LinkedIn address from the supplied resume. Confirm social URLs before publishing. Individual project repository URLs were not present in the supplied source, so the site links to your GitHub profile without inventing repository links.

Made with HTML5, CSS3 and vanilla JavaScript.
