# Aakash Tomar portfolio

Static GitHub Pages site using HTML, CSS and vanilla JavaScript. No npm install or framework required. Existing public URLs and the resume path are unchanged.

## Editing

1. Edit content.cjs, the JSDoc-typed source for profile, skills, projects, jobs, education, outcomes, contacts and the engineering note. Keep project IDs stable. Order determines the first three featured projects. Omit optional repo, flow or image fields when unavailable. Use personal only for verified individual work.
2. Run node build.cjs from the repository root with Node 22. It refreshes the main content, metadata, shortcuts and discovery files in place. Edit page headers and footers in their existing HTML shells. Edit layouts in build.cjs, styles in assets/css/main.css and interactions in assets/js/main.js.
3. Run node --check assets/js/main.js and git diff --check. Open index.html locally or serve the folder over localhost. Verify all case links, mobile menu, Escape, Ctrl/Cmd+K, saved theme, reduced motion and PDF. Test both themes and rerun Lighthouse.
4. To update the resume, replace resume/resume.pdf with a reviewed public PDF. Keep private source documents outside the repository.

## Release only after approval

Review generated HTML alongside source changes. Merge the reviewed branch into master and push master only with explicit approval. GitHub Pages publishes the root of master automatically. Verify the Pages build, all URLs in sitemap.xml, the resume, social previews, custom 404 and mobile/desktop Lighthouse on the published origin. Revert the release commit if rollback is needed.

## Changes

- Replaced the blocking introduction with a static gradient and immediate hiring actions. Retained the navy palette and blue accent.
- Featured three case studies, linked the completed portfolio optimization capstone at ID 6 and kept ID 5 as an alias. Added two workflow diagrams, expandable employment history, grouped skills and an engineering note.
- Added accessible navigation, theme preferences, progress, shortcuts, optional browser transitions, structured data, social metadata and a custom 404.
- The previous website and original wording remain available on master at 5586703. Original images are preserved. The updated public resume uses the same URL and omits the phone number.

## Homepage Lighthouse 12.8.2

Scores in performance, accessibility, best practices and SEO order. Baseline was served by Pages and the preview by localhost, so these are different network conditions.

| Device | Before | Local preview |
| --- | --- | --- |
| Mobile | 57 / 100 / 100 / 91 | 100 / 100 / 100 / 100 |
| Desktop | 89 / 100 / 100 / 91 | 100 / 100 / 100 / 100 |

## TODO before publication

- Confirm the public email and LinkedIn destination, current role details and technologies at Integrated Travel.
- Confirm personal contributions to sentiment analysis and Slack bot. Supply verified results and authentic screenshots where available. Existing illustrations are decorative.
- Verify previous engagement, reliability, validation accuracy and Slack workload claims before reintroducing them.
- Test with assistive technology and a real mobile device. Query-based project pages share a static social preview. Recheck after any approved release.
