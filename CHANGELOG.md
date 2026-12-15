# Changelog

This documentation tracks changes across versions, including new features, improvements, and breaking changes.

## v1.14.5

### Bug fixes

- About section: the profile picture stays inside the viewport on phones and at the 768px breakpoint, so no part of it is clipped out of reach (#716)
- Templates read `title`, `description` and `lastmod` through the Page methods (`.Title`, `.Description`, `.Lastmod`) instead of `.Params`, so Hugo 0.169+ no longer prints deprecation warnings on every build (#723)

### Maintenance

- CI: the fork-PR demo preview workflow no longer uses the `pull_request_target` trigger, which GitHub now blocks by default and which put a failed check on every Dependabot PR (#722)

## v1.14.4

### Maintenance

- Dependencies: update development dependencies (`js-yaml` 5.5.0 → 5.5.1, `@playwright/test` 1.65.1 → 1.65.2, `@types/node` 26.6.6 → 26.6.12) (#717, #718, #719)

## v1.14.3

### Accessibility

- Homepage projects: the images use the project title as alt text, so screen readers announce which picture each lightbox button opens (#706)
- Newsletter section: links in the black band, such as a privacy policy link in the note, use the band's text colour and an underline, so they meet WCAG AA contrast whatever the site's primary colour is (#707)

## v1.14.2

### Bug fixes

- Showcase: the tag-filter buttons have `type="button"`, so they no longer submit a form when the showcase sits inside one (#697)

## v1.14.1

### Bug fixes

- Links and secondary text meet WCAG AA contrast in both colour schemes (#689)

### Maintenance

- CI: the exampleSite e2e jobs install Dart Sass, so they run on Hugo 0.170+, which removed LibSass (#696)

## v1.14.0

### Upgrade notes

- **Hugo 0.170.0 and newer need Dart Sass.** Hugo 0.170.0 removed LibSass, so the theme's `css.Sass` calls fail with `no Dart Sass binary found in $PATH` unless a Dart Sass binary is installed (for example `brew install sass/sass/sass`, or the release archive in CI). This comes from Hugo, not from this release: v1.13.0 fails the same way on Hugo 0.170. Hugo 0.163.0–0.169.x with the `extended` edition still works without Dart Sass. The minimum Hugo version is unchanged at 0.163.0. See the README for details (#693)
- **`projects` pages get their own layouts.** Sites with `content/projects/` now render `/projects/` and each project page with the new layouts below, instead of `_default`. The homepage portfolio is unchanged, and no front matter change is required. To keep the old rendering, add your own `layouts/projects/list.html` and `layouts/projects/single.html` (#677)

### New features

- Projects section: a `/projects/` list page with cards, grouped by an optional `kind` front matter value (for example `open-source`, `professional`, `side-project`), and a project page with role, status, "Visit website" (`link`) and "Source code" (`repo`) buttons and an optional `related` list. New archetype fields and labels in all 14 languages (#677)

### Bug fixes

- Contact form: the submit button and the phone/email/address headings no longer render empty when the shortcode parameters are not set. They fall back to the translated defaults, and sites that defined the older `contact_button_text` / `contact_*_heading` keys keep their text (#679)
- Experience: `hideViewAll="true"` now hides the "View all" button even when `button3_text` is set (#678)
- Taxonomy list pages (`/tags/`, `/categories/`, …) are named in the page's own language (#680)
- Footer: the copyright notice wraps on narrow screens instead of being clipped (#684)

### Accessibility

- The document outline no longer skips heading levels (widget titles, "Share this post", and similar) (#676)
- The search form's submit button has an accessible name (#683)
- The theme switcher's accessible name contains its visible label (WCAG 2.5.3) (#688)
- Showcase screenshot links have an accessible name, also when the screenshot fails to load (#690)
- The blog post's "continue reading" block is a named navigation landmark instead of a nested `<aside>` (#692)

### Maintenance

- exampleSite: remove 59 dead internal links from the demo menus and homepages, with a test that fails on any new one (#678)
- CI: install Dart Sass in the Hugo `latest` build job (#693)

## v1.13.0

### Performance

- Reach 100 Lighthouse scores on mobile and desktop (#670)

### Bug fixes

- RTL: the hidden skip link no longer widens RTL pages (#671)

### Accessibility

- The search page has a page-level `<h1>` (#668)
- Experience company logos have real alt text (#669)
- The contact form's controls have accessible names (#672)

## v1.12.1

### Bug fixes

- Replace `resources.PostProcess`, deprecated in Hugo 0.164, with `templates.Defer` when building the CSS bundle. The warning is gone and the bundle is byte-identical; PostCSS/PurgeCSS still sees a complete `hugo_stats.json` (#653, #654)
- Critical CSS: the `<style data-generator="critical-css">` block is only emitted when there is CSS to inline, instead of an empty element in every page head. The block is now marked `data-critical`, and the README documents how to regenerate critical CSS without re-collecting the inlined block (#647)
- exampleSite: re-encode `internet-affairs.png` as a real PNG. It held JPEG bytes, which Hugo 0.168 rejects during resize (#660)
- exampleSite: replace the deprecated `imaging.quality` with per-format keys (#658)
- exampleSite: remove the duplicated page-level `<h1>` from the icons guide (#659)

### Maintenance

- Tests: commit the navbar RTL snapshot so fresh checkouts have a baseline (#650), and add a guard against duplicated page-level headings in exampleSite content (#659)

## v1.12.0

### Breaking changes

- Minimum Hugo version is now 0.163.0 (was 0.158.0). Older versions ignore the per-format image quality keys below, which would silently lower image quality to the default 75 (#649)

### Bug fixes

- Replace `imaging.quality`, deprecated in Hugo 0.163, with `imaging.jpeg.quality`, `imaging.webp.quality` and `imaging.avif.quality` (all 85, as before) (#648, #649)
- Social sharing: no longer runs `isset` on a nil map when a site has no `[params.sharing]`, which logged `calling IsSet with unsupported type "invalid"` warnings on every build. Behaviour is unchanged (#648, #649)

## v1.11.0

### New features

- Opt-in Plausible Analytics via `[params.analytics.plausible]` (`enabled`, `domain`, optional `script` for self-hosted instances); `domain` falls back to the site's host (#626)
- Per-page JSON-LD schema override: set a `schema` front matter param to a raw JSON string (YAML `|` block or TOML `"""`). A raw string is required because Hugo lowercases front matter keys, which would break case-sensitive schema.org properties. Invalid JSON fails the build (#627)

### Bug fixes

- Newsletter: keep element ids unique when a page and the footer both render the block (#635)
- i18n: add missing homepage section keys to the `es` and `fr` locales (#612)

### Maintenance

- Docs: raise the documented minimum Hugo version to 0.158.0 (#634)
- CI: sync `exampleSite` into adritian-demo on push to `main`, and open ExampleSite update PRs with a PAT so checks run without approval (#633, #614)

## v1.10.3

### Bug fixes

- Enforce the real minimum Hugo version (0.158.0) in `hugo.toml`, so builds on 0.156/0.157 fail loudly instead of silently rendering the wrong `dir` for RTL languages and empty language-switcher labels
- Restore the print stylesheet, which was silently dropped from the CSS bundle because `bootstrap-print-css` was never declared as a dependency
- Replace Hugo template APIs deprecated in 0.156/0.158 (`LanguageDirection`, `LanguageName`, `LanguageCode`, `site.Data`), removing the deprecation warnings from every build

### Maintenance

- Every e2e test file now honours `TEST_BASE_URL` instead of hardcoding port 1313; combined with `PLAYWRIGHT_PORT`, the suite can be pointed at a free port rather than silently reusing an unrelated Hugo server that already occupies 1313

## v1.10.2

### Bug fixes

- Newsletter: render inline markup in note and status messages (#585)
- CI: grant `contents: write` to the update-example-site workflow (#580)

## v1.10.1

### Bug fixes

- Respect an explicit `false` for `readingProgress` and `viewTransitions` (#576)
- Set `enableRobotsTXT` so `layouts/robots.txt` actually renders (#563)
- Restore default archetype scaffolding (#567)
- Remove inert config for suppressing footer section output (#569)
- Remove leftover debug `warnf` logging from home/footer templates (#565)
- Preview workflow: one preview PR per source PR, via a stable demo branch name (#574)

### Maintenance

- Modernize i18n files to a flat key-value format (#573)

## v1.10.0

### Bug fixes

- Meta description fallback chain now checks page params before i18n (#561)

## v1.9.15

### Bug fixes

- Set the minimum Hugo version to 0.156.0 in `hugo.toml` (#558)

## v1.9.14

### New features

- **Korean (ko) translation** (#541)

### Bug fixes

- Fix mobile card image aspect ratio (#523)
- exampleSite: fix deprecation warnings on Hugo 0.162.1 (#535)

### Maintenance

- Add Filip Vencelides to the showcase (#522)

## v1.9.13

### New features

- **Runtime color scheme switcher** — toggle between light and dark modes with a footer/header selector and automatic system preference detection (#507)
- **Cross-repo content sync for PR previews** — theme preview workflows now sync `exampleSite` content (blog posts, pages, assets, etc.) to the demo repo, so content changes get a live Vercel preview URL before merging (#519)

### Bug fixes

- Make code copy button hover-only on all pages, not just blog (#506, #510)

### Maintenance

- Dependency updates: `dompurify` (3.3.3 → 3.4.1), `postcss` (8.5.8 → 8.5.10), `autoprefixer` (10.4.27 → 10.5.0), `@types/node`

## v1.9.12

### Bug fixes

- Fix SEO: hreflang alternate links for multilingual sites, per-page meta descriptions, and BlogPosting structured data author fallback (#482)

## v1.9.11

### Security

- Fix DOM text reinterpreted as HTML in lightbox — harden `sanitizeURL` and restore safe `data:image/` support (#505)

### Accessibility

- Improve semantic HTML tags and accessibility across multiple components (#504)

### New features

- Showcase menu link added to exampleSite navigation for all 5 languages (#503)

### Maintenance

- Dependency updates: `@types/node`, `fuse.js`, `@playwright/test`

## v1.9.10

### New features

- **Responsive images with srcset and lazy loading** — new `responsive-image` partial and shortcode that generates `<picture>` elements with WebP srcset variants (400w/800w/1200w) via Hugo Pipes; falls back to plain `<img loading="lazy">` for static/external URLs (closes #415, #494)
- Blog list featured thumbnails automatically use the responsive image partial
- Documentation added to README and shortcodes reference page

## v1.9.9

### New features

- **Community showcase page** with verified sites built with Adritian (#497) — card grid with tag filters, auto-screenshots via microlink.io, and a submit CTA
- Dark mode code block styles extended to all layouts, not just blog pages

### Maintenance

- Dependency updates: `dompurify`, `postcss`, `picomatch`, `@types/node`

## v1.9.8

### Bug fixes

- Harden search runtime when Fuse.js or DOMPurify are unavailable — graceful fallback instead of crash (#488)
- Fix color selector hover contrast in dark and light mode (#486)
- Fix duplicate `btn:focus-visible` rule that turned buttons white in dark mode

### Maintenance

- Bump Hugo minimum version to `0.153.0` (#481)
- Updated documentation to reflect minimum version (#483)
- CI: run tests on push to main for branch protection checks (#478)

## v1.9.7

### New features

- `imgShape` parameter for `showcase-section` shortcode: `circle` (circular crop), `rounded` (soft corners), or omit for default behavior (#463)

## v1.9.6

### Bug fixes

- Fix dark mode code blocks — invisible text due to CSS specificity conflict between `.highlight pre` and `.chroma` selectors (#477)

## v1.9.5

### Bug fixes

- Improve typography consistency across sections — fix heading semantics (`h1` → `h2` in about section), line-height, and font-weight inconsistencies (#474)
- Fix Hugo deprecation warnings (#470, #471)

### New features

- `headingLevel` parameter for `about-section` shortcode — set to `"1"` for standalone pages where about is the primary heading

## v1.9.4

### Bug fixes

- Fix platform links not clickable after v1.9.3 — animation observer and z-index stacking issue (#459, #464)
- Fix Hugo v0.157.0 deprecation warnings (#462, #465)

### Maintenance

- Bump GitHub action workflows (#468)
- Fix workflow failures for external contributor (fork) PRs (#469)

## v1.9.3

### New features

- Reading progress bar for blog posts
- Bluesky and Mastodon social sharing buttons
- Native View Transitions API support for smooth page navigation
- BreadcrumbList JSON-LD structured data for SEO
- Lightweight image lightbox for blog and portfolio images

### Accessibility

- `prefers-reduced-motion` support: disables scroll-triggered animations, view transitions, and page transition overlays for users who prefer reduced motion

### Bug fixes

- Fix scroll animation timing and view transition conflicts (missing CSS keyframes, header height jump during transitions)
- Fix png-to-ico import for ESM default export compatibility

### Maintenance

- Improved theme metadata for Hugo directory and GitHub discoverability

## v1.8.6

### Search improvements

- Language-aware search index URLs for multilingual sites and subdirectory deployments
- Ability to opt out any page from search using `search: false`
- Search page excluded from the index by default
- Index now includes section/taxonomy metadata for richer filtering
- Search messaging aligned with i18n fallbacks

## v1.8.0

### RTL (Right-to-Left) Language Support

The theme now includes comprehensive RTL (Right-to-Left) language support for Arabic and Hebrew languages.

**New Features:**
- Full RTL styling for all theme components (navigation, forms, tables, breadcrumbs, etc.)
- Automatic RTL direction detection based on language configuration
- Image mirroring support with `rtl-mirror` class for directional images
- `rtl-no-mirror` class to prevent specific images from being mirrored
- RTL-aware styling for code blocks (which remain LTR), blockquotes, testimonials, and skills sections
- Comprehensive E2E test coverage for RTL functionality

**How to use:**

Add RTL languages to your `hugo.toml` configuration:

```toml
[languages.ar]
disabled = false
languageCode = 'ar'
languageDirection = 'rtl'
languageName = 'العربية'

[languages.he]
disabled = false
languageCode = 'he'
languageDirection = 'rtl'
languageName = 'עברית'
```

The theme will automatically apply RTL styling when `languageDirection = 'rtl'` is set. No additional configuration is required.

**Image mirroring:**

- Images with the class `rtl-mirror` will be automatically mirrored in RTL mode (useful for directional images like arrows, hands pointing, etc.)
- Images with the class `rtl-no-mirror` will not be mirrored even in RTL mode
- Showcase profile images are automatically mirrored in RTL mode

**Translation files:**

Arabic and Hebrew translation files are included in the `i18n` folder (`ar.yaml` and `he.yaml`). You can customize these translations as needed.

## v1.7.19

Adding a new page transition effect.
The new effect is applied to all pages, and is triggered when navigating through the site. It can be disabled in the `config.toml` file, under the `params.pageTransition` section.

By default, the effect is enabled.

## v1.7.12

__Introducing 🔎Search__
To be able to use the search functionality, you need to:

1.  add a new `module.mount` in your `hugo.toml` file (in the same place where you reference bootstrap files):

```
  ## Search & sanitization
  [[module.mounts]]
    source = "node_modules/fuse.js/dist/fuse.min.js"
    target = "static/js/fuse.min.js"
  [[module.mounts]]
    source = "node_modules/dompurify/dist/purify.min.js"
    target = "static/js/purify.min.js"
```

2. add the following to your `hugo.toml` file:

```
  home = ["HTML", "RSS", "JSON"]
```
Under the `outputs` area.

3. add a new page to your site, `content/search.md`:

```
---
title: "Search Results"
sitemap:
  priority : 0.1
layout: "search"
---
```

You can now test the search by visiting `/search` in your site. It should load a page [similar to what is displayed in GitHub](https://github.com/zetxek/adritian-free-hugo-theme/pull/272). If that's not the case, please [open a ticket in the theme issue tracker](https://github.com/zetxek/adritian-free-hugo-theme/issues).

## v1.7.8

This version introduces the `footer` content type to customize the content at the bottom of the page, allowing for sections (such as `contact-section` or `newsletter-section`) as well as content. 

A new shortcode (`text-section`) is introduced, to enable nicely wrapped text in some places such as the homepage or the footer.

## v1.7.4

The "home" item in the navigation (footer and header) is managed now in the configuration file (`hugo.toml`), instead of a hardcoded item (which couldn't be hidden).

See the PR [#249 for the content change](https://github.com/zetxek/adritian-free-hugo-theme/pull/249), in case you want to add the home item back (or edit its name/title or translations).

## v1.7.3

The theme has got rid of the `2x` strategy for responsive images. 
They are now generated automatically from the large resolution picture.

This means that the partials using `2x` accept only one image now. There's a new attribute, `scale`, that defines how much larger the high-res image is compared to the smaller one.
See the [PR #244 for more context](https://github.com/zetxek/adritian-free-hugo-theme/pull/244), and the [#198 PR in the demo repo for the content changes only](https://github.com/zetxek/adritian-demo/pull/198). 

## v1.7.0

This version introduces a brand new way of managing pages, and leveraging the existing the styles in different contexts, so they can be used in other pages than the homepage.

The main changes are:

- deprecation of `homepage.yml`. Stopped using some of its values (such as `hugo.Data.homepage.newsletter.enable`, given that the shortcodes can be rendered in any page, not only the home)
- introduction of numerous shortcodes, to replicate the same experience (in any page)

Aside from that:
- "education" comes now from its own content type
- fixed bugs where some buttons couldn't be hidden by not passing content
- deprecated dynamic content in `i18n` files - in favour of storing it in markdown files. For example, your page headings or descriptions won't be stored in these files anymore.

As usual, I have "dog-fed" the theme into my own website first. You can [see the PR showing the change](https://github.com/zetxek/adrianmoreno.info/pull/291) it took to migrate. The most significant file (that you can "copy-paste") is [home.md](https://github.com/zetxek/adrianmoreno.info/pull/291/files#diff-34cdd7812bb042723b4068c4df80283586271078662d619aa33f88e8e62d6fd2
).

You can also find a detailed PR for the demo site with [all the shortcodes in action](https://github.com/zetxek/adritian-demo/pull/182).


Note: I have tried to keep backwards compatibility up to a point. But **I recommend considering migrating your site to shortcodes**, if you want to keep updated with the upstream version. Support for `homepage.yml` will be less prioritary, and retired at some point, because of the complexity in mantaining multiple ways of passing content to the theme.

🛑 Alternatively, fix your theme to the last version `v1.6.1`, to prevent upgrading (losing the new features and improvements).

## v1.6.0

This version introduces the usage of [@zetxek/adritian-theme-helper](https://www.npmjs.com/package/adritian-theme-helper) to help initialize a site with the theme. This is not of much use to existing setups - but good to know.

Additionally, there are a number of [changes in HTML structure](https://github.com/zetxek/adritian-free-hugo-theme/pull/217/files) to ensure that the content is valid, including class renaming and change of element types.

Some of the changes are listed here in a an attempt to help you edit your custom CSS in case you depended on it:

- Prevent `p.lead` usage, preferring `div.lead` instead. This is done to prevent nested `<p>` elements or broken paragraphs, using a wrapping `div` instead.
- Fixed nested `main` elements in the `/blog` page, using instead `<main><div#main-content>`. 
- Prevented duplicated usage of the `#experience` id, by renaming it to `#experience-single` in `layouts/partials/experience.html` and `#experience-list` in `layouts/shortcodes/experience-list.html`.
- Removed wrapping `<p>` element in `layouts/partials/testimonial.html`.

I hope this doesn't cause too much trouble in your existing sites - and allows for a smooth transition to `v1.6.0` 🤞

## v1.5.12

The options to control how the language and theme selectors are displayed in the header and footer have been refactored, to enable control over each placement individually (footer and header).

There are 3 placements that can be controlled. For the color selector, it's always available; for the languae selector, it's available if the site is multilingual.

The configuration syntax is as follows:
```
[params.languages.selector.disable]
footer = false
header = false
mobileHeader = false

[params.colorTheme.selector.disable]
footer = false
header = false
mobileHeader = false
```

The default value is assumed to be `false` for all placements, meaning that the selector is displayed in all placements by default.

## v1.5.7

In order to have the (optional) print improvements for the CV, you need to add the following to your `config.toml` file:

In the mounts section:
```
[[module.mounts]]
source = "node_modules/bootstrap-print-css/css/bootstrap-print.css"
target = "assets/css/bootstrap-print.css"
```

In the `params` section, under the `plugins` section, add the following:

```
  [[params.plugins.css]]
  URL = "css/bootstrap-print.css"
```

Note: this will add about 1.1Kb to the total size of the CSS loaded.

## v1.5.3

A new parameter, `showJobCard`, has been added to the `experience` section in the `config.toml` file.
This allows you to hide the job card on the experience page.
See the [related PR #271](https://github.com/zetxek/adritian-free-hugo-theme/pull/182) for more information.

## v1.5.2

Added a new (optional) parameter, "logo", to display an image in the header.
See the [related PR #179](https://github.com/zetxek/adritian-free-hugo-theme/pull/179) for more information.

## v1.5.1

The theme uses bootstrap as a dependency, installed from npm.
This requires some steps in the site:

1. copy the theme `package.json` to your site, and run `npm install`
2. add the following section to the `hugo.toml` configuration to your site:

```
  [[module.mounts]]
    source = "node_modules/bootstrap/scss"
    target = "assets/scss/bootstrap"

  [[module.mounts]]
    source = "node_modules/bootstrap/dist/js"
    target = "assets/js/bootstrap"

  [[module.mounts]]
    source = "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
    target = "assets/js/vendor/bootstrap.bundle.min.js"
```


## v1.5.0

The theme has been updated to support Hugo modules.
This is now the recommended way to install the theme, as it allows for easier updates and contributions.

See https://github.com/zetxek/adrianmoreno.info/pull/270 for an example of how to update an existing site to switch from git submodule to Hugo module.

Some key steps:
- initialize the module in your site: `hugo mod init github.com/username/your-site`
- add the module to your `hugo.toml` file: `[[module.imports]] path = "github.com/zetxek/adritian-free-hugo-theme"`
- get the module: `hugo mod get -u`

To use a specific version of the theme, you can add the version to the module import: `[[module.imports]] path = "github.com/zetxek/adritian-free-hugo-theme@v2.0.0"`
To use an unpublished version of the theme, you can add the git reference to the `go.mod` file: `require github.com/zetxek/adritian-free-hugo-theme <any-git-reference>`, and then execute `hugo mod get -u`.


**Note**: if you use vercel to host your site, you will need to make sure that `go` is installed in the vercel build environment.
You can do this by adding the following to your `vercel.json` file: `"installCommand": "dnf -y install golang",`.

## v1.4.13

### Analytics section re-organized

In the [PR #121](https://github.com/zetxek/adritian-free-hugo-theme/pull/121), we moved the analytics config to a new section in the configuration for better extensibility and clarity.

Before:
```
  vercelPageInsights = false
  vercelAnalytics = false

  [params.google_analytics]
      code = "UA-XXXXX-Y"
      enabled = false
  [params.google_tag_manager]
      code = "GTM-XXXXX"
      enabled = false
```

After:
```
  [params.analytics]
  ## Analytics parameters.
  ### Supported so far: Vercel (Page Insights, Analytics)
  ### And Google (Tag Manager, Analytics)

  # controls vercel page insights - disabled by default
  # to enable, just set to true
  vercelPageInsights = false
  vercelAnalytics = false
  
  # google analytics and tag manager. to enable, set "enabled" to true
  # and add the tracking code (UA-something for analytics, GTM-something for tag manager)
  [params.analytics.googleAnalytics]
      code = "UA-XXXXX-Y"
      enabled = true
  [params.analytics.googleTagManager]
      code = "GTM-XXXXX"
      enabled = false
```

See the theme's [`exampleSite` hugo.toml](https://github.com/zetxek/adritian-free-hugo-theme/blob/main/exampleSite/hugo.toml) file for an example configuration.

### "Experience buttons" can be hidden

A new configuration option has been added to the experience buttons. 

Before:
```
experience:
  button:
    enable: true
    icon: "icon-linkedin"
    ## the url and text are localized, fill them in the i18n file
    ## keys: experience_button, experience_button_url
```

After:
```
experience:
  enable: true
  button:
    enable: true
    icon: "icon-linkedin"
    ## the url and text are localized, fill them in the i18n file
    ## keys: experience_button, experience_button_url
```

## v1.4.9

### Change 1: new translations keys

Added for the color switcher in the footer
- theme color switcher (`toggle_theme`) and themes (`theme_light`, `theme_dark`, `theme_auto`).

### Change 2: css files refactor

This version continues to align with Bootstrap extension capabilities.
You will need to change the import of CSS files in your `config.toml` file, in the `Plugins` section.

**Before:**
```
  # CSS Plugins
  [[params.plugins.css]]
  URL = "css/main.css"
  [[params.plugins.css]]
  URL = "css/custom.css"
  [[params.plugins.css]]
  URL = "css/adritian-icons.css"

  # JS Plugins
  [[params.plugins.js]]
  URL = "js/rad-animations.js"
  [[params.plugins.js]]
  URL = "js/sticky-header.js"
  [[params.plugins.js]]
  URL = "js/library/fontfaceobserver.js"

  # SCSS Plugins
  [[params.plugins.scss]]
  URL = "scss/adritian.scss"
```

**After:**

See that the `main.css` file is gone from CSS:
```
  # CSS Plugins
  [[params.plugins.css]]
  URL = "css/custom.css"
  [[params.plugins.css]]
  URL = "css/adritian-icons.css"

  # JS Plugins
  [[params.plugins.js]]
  URL = "js/rad-animations.js"
  [[params.plugins.js]]
  URL = "js/sticky-header.js"
  [[params.plugins.js]]
  URL = "js/library/fontfaceobserver.js"

  # SCSS Plugins
  [[params.plugins.scss]]
  URL = "scss/adritian.scss"
```

Also, added new parameters in `config.toml`:

```
# theme/color style 
[params.colorTheme]

## the following configuration would disable automatic theme selection
#  [params.colorTheme.auto]
#    disable = true
#  [params.colorTheme.forced]
#    theme = "dark"

## the following parameter will disable theme override in the footer
#  [params.colorTheme.selector.disable]
#  footer = true


## by default we allow override AND automatic selection
```

## v1.4.5

This version has aligned more the custom CSS with Bootstrap's extension capabilities.
You will need to change the import of CSS files in your `config.toml` file, in the `Plugins` section.

**Before:**

```
  # CSS Plugins
  [[params.plugins.css]]
  URL = "css/main.css"
  [[params.plugins.css]]
  URL = "css/adritian.css"
  [[params.plugins.css]]
  URL = "css/adritian-icons.css"
  [[params.plugins.css]]
  URL = "css/custom.css"

  (...)
  
  # SCSS Plugins
  [[params.plugins.scss]]
  URL = "scss/menu.scss"
  [[params.plugins.scss]]
  URL = "scss/bootstrap/bootstrap.scss"
```

**After:**
(note that `adritian.css` gets moved to the `scss` section, and it's not needed to import `bootstrap.scss` or `menu.scss` manually - as they are not included in `adritian.scss`)
```
  # CSS Plugins
  [[params.plugins.css]]
  URL = "css/main.css"
  [[params.plugins.css]]
  URL = "css/custom.css"
  [[params.plugins.css]]
  URL = "css/adritian-icons.css"

  # JS Plugins
  [[params.plugins.js]]
  URL = "js/rad-animations.js"
  [[params.plugins.js]]
  URL = "js/sticky-header.js"
  [[params.plugins.js]]
  URL = "js/library/fontfaceobserver.js"

  # SCSS Plugins
  [[params.plugins.scss]]
  URL = "scss/adritian.scss"
```

## v1.4.0

This version switches from the legacy, "embedded" Boostrap based on v4.3.1 (from the [original codebase](https://github.com/radity/raditian-free-hugo-theme/blob/daa341d4156986787611a01d075ca94233ff4d3b/static/css/main.css)) to the Scss-based version, [v5.3.3](https://getbootstrap.com/docs/5.3) (ast per december'24).

This requires some small adjustments in the `config.toml` file.

### Add build stats
Add the following:
```
[build]
  [build.buildStats]
    disableClasses = false
    disableIDs = false
    disableTags = false
    enable = true
```

### Add new `adritian.css` file

Add the following, under the `params.plugins.css` section:

```
  [[params.plugins.css]]
  URL = "css/adritian.css"
```

### ⚠️ Setup boostrap as Scss

Add the following, under the `params.plugins.scss` section:

```
  [[params.plugins.scss]]
  URL = "scss/bootstrap/bootstrap.scss"
```

See the contents of the [PR #94 in the demo site](https://github.com/zetxek/adritian-demo/pull/94/files) as an example.

## v1.3.4

In `config.toml`, replace
```
  [[params.plugins.css]]
  URL = "css/rad-icons.css"
```
by 
```
  [[params.plugins.css]]
  URL = "css/adritian-icons.css"
```

In your config/content files, replace:
- `icon-linkedin-fill` by `icon-linkedin`
- `icon-smile-fill` by `icon-user`
- `icon-arrow-right` by `icon-circle-arrow-right`
- `icon-mail-fill` by `icon-email`


## v1.2.x to v1.3.x

In `v1.3.x`, the [support for internationalization was added](https://github.com/zetxek/adritian-free-hugo-theme/pull/78).
This means that some of the content previously managed in the `homepage.yaml` file is now managed in `i18n/{language}.yaml`.

For example:
- the main page title was managed in `homepage.yml`:`showcase.title`, now it's managed in `i18n/{language}.yaml`:`logo_text1`
- the page logo was managed in `hugo.toml`:`params.logo` (`text1` and `text2`), now it's managed in `i18n/{language}.yaml`:`logo_text1` and `logo_text2`.

The reason for the change is to allow overriding almost any string in the theme in different content translations. 
