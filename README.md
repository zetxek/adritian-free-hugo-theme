# Adritian Free Hugo Theme
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/zetxek/adritian-demo) [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fzetxek%2Fadritian-demo&project-name=my-adritian-site&repository-name=my-adritian-site&env=HUGO_VERSION&envDescription=Hugo%20version%20to%20build%20with%20%280.163.0%20or%20newer%29&envLink=https%3A%2F%2Fgithub.com%2Fgohugoio%2Fhugo%2Freleases) [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/zetxek/adritian-demo) [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/zetxek/adritian-demo) [![Use this template for GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Use%20this%20template-2ea44f?logo=github)](https://github.com/zetxek/adritian-demo/generate)

A modern, fast and extensible Hugo theme for personal websites and professional landing pages - with blog and portfolio support

[![Hugo](https://img.shields.io/badge/Hugo-%3E%3D0.163.0-ff4088?logo=hugo)](https://gohugo.io/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://github.com/zetxek/adritian-free-hugo-theme/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/zetxek/adritian-free-hugo-theme)](https://github.com/zetxek/adritian-free-hugo-theme/stargazers)
[![GitHub last commit](https://img.shields.io/github/last-commit/zetxek/adritian-free-hugo-theme)](https://github.com/zetxek/adritian-free-hugo-theme/commits/main)
[![GitHub release](https://img.shields.io/github/v/release/zetxek/adritian-free-hugo-theme)](https://github.com/zetxek/adritian-free-hugo-theme/releases)
[![Vercel Deploy](https://deploy-badge.vercel.app/vercel/adritian-demo?name=demo)](https://adritian-demo.vercel.app/)
[![Test example site](https://github.com/zetxek/adritian-free-hugo-theme/actions/workflows/test-example-site.yml/badge.svg)](https://github.com/zetxek/adritian-free-hugo-theme/actions/workflows/test-example-site.yml)

## 🚀 Key Features

- 🏎️ Fast, minimalistic code (no jQuery or other javascript frameworks)
- 🖼️ Bootstrap v5 (`v5.3.8`) CSS framework with Scss customization
- 📚 Multi-language (i18n) support with RTL (Right-to-Left) language support
- 🛠️ Custom content types (work experience, education, projects/work showcase, testimonials, blog)
- 🧰 Multiple shortcodes to customize your landing page in any way you want
- 🔎 Lightning fast search (powered by [fuse.js](https://www.fusejs.io/))
- 💯 Perfect Lighthouse scores (Performance, Accessibility, SEO)
- 🌚 Automatic dark/light theme switching, with manual override
- 🖨️ Print-friendly CV template 
- 🔧 Technical Skills showcase with visual skill bars and categories
- ⚡ Vercel-ready with Analytics & Speed Insights support
- 🖼️ Menus with icon support
- 🔗 **Related posts** - Automatically display related content based on tags
- 📤 **Social sharing buttons** - Built-in sharing for Twitter/X, LinkedIn, Facebook, Bluesky, Mastodon, and Email
- 📑 **Table of Contents** - Auto-generated, sticky TOC for blog posts
- 💬 **Comments integration** - Support for Disqus, Giscus, and Utterances
- ⏱️ **Reading time display** - Estimated reading time for blog posts
- 📊 **Reading progress bar** - Scroll progress indicator at the top of blog posts
- ♿ **Reduced motion support** - Respects `prefers-reduced-motion` for accessible animations
- 🏷️ **Enhanced taxonomy support** - Improved tags, categories, authors, and series display
- 🎬 **View Transitions** - Smooth native page transitions with `prefers-reduced-motion` support

The theme focuses on accessibility, high performance, and usability (it's very easy to get started). It's extendable by adding your own styles or content types, and it has a solid foundation on which to build.

Some of the best applications for the theme are for minimalistic websites, single-page applications, and personal portfolios. It has a contact form you can customize to your mail address without setting up a backend.

> [!TIP]
> Do you like the theme? 🌟 Star the repo on GitHub to help make it more visible

## Live demo & Preview

You can see it live at [www.adrianmoreno.info](https://www.adrianmoreno.info) (my personal website), as well as in these screenshots of the homepage, shown across three of the theme's seven built-in color schemes (Ocean, Default, Warm) in both light and dark modes:

<table>
	<tbody>
	<tr>
		<td>
			<img src="https://raw.githubusercontent.com/zetxek/adritian-free-hugo-theme/main/images/screenshot.png" alt="Adritian theme homepage in three color schemes (Ocean, Default, Warm) — light mode"/>
		</td>
	</tr>
	<tr>
		<td>
			<img src="https://raw.githubusercontent.com/zetxek/adritian-free-hugo-theme/main/images/screenshot-dark.png" alt="Adritian theme homepage in three color schemes (Ocean, Default, Warm) — dark mode"/>
		</td>
	</tr>
	</tbody>
</table>

The dark color variation is selected automatically based on browser settings, and a color switcher is available in the footer and the mobile menu for visitors to override. The theme ships with **7 built-in color schemes** — see them all in the [color schemes blog post](https://adritian-demo.vercel.app/blog/color-schemes/).

Other relevant repositories related to this theme are:

1. [adritian-theme-helper](https://github.com/zetxek/adritian-theme-helper): npm package helper, used to bootstrap the theme. It helps initialize a site with the right content and configuration files.
1. A full-featured site, [my personal website](https://www.adrianmoreno.info) [in github too](https://github.com/zetxek/adrianmoreno.info), so you can see how the theme can look real-life (including deployment scripts).
1. A simpler [demo site for the theme, adritian-demo](https://adritian-demo.vercel.app/) ([and its code](https://github.com/zetxek/adritian-demo)), where the demo content comes from. Author page example: https://adritian-demo.vercel.app/authors/adrian-moreno-pena/.
1. The same demo site, in a [git submodules integration](https://github.com/zetxek/adritian-git-submodule-demo).

💡 For more inspiration, check the [community showcase](https://adritian-demo.vercel.app/showcase) to see real websites built with Adritian.

✨ This theme is entirely free and open source. We welcome your ideas, feedback, and contributions! If you find it useful, please give it a GitHub star to show your support.

## Quickstart

#### Install Hugo

This is a theme for the website generator Hugo. To use it, you must install Hugo by following [the official guide](https://gohugo.io/getting-started/installing/).

**We recommend installing the theme as a [Hugo module](https://gohugo.io/hugo-modules/) (recommended, and explained below).** This is the most powerful way to install the theme, will allow you to combine it with other modules, and is probably the easiest way to update across theme versions.

Another alternative is to use [git submodules](https://gohugo.io/getting-started/quick-start/#create-a-site) or to [download the theme as a zip file](https://github.com/zetxek/adritian-free-hugo-theme/releases) and copy the files to your site`*`. But that will make your site "stuck in time" and more difficult to upgrade. **This is not recommended or supported directly**.

> **On the release files:** `*` from the version `v1.5.4` the theme available as a zip file in the [releases page](https://github.com/zetxek/adritian-free-hugo-theme/releases) contains the `node_modules` folder, so you don't need to install it separately. This is a convenience for edge cases that might have problems installing the theme as a module or downloading many files.__

### As a Hugo Module (recommended)

> **Note:** Before proceeding, **Ensure you have Go and Hugo installed** and that you have created a new Hugo project.
As a pre-requirement, you will need Hugo set up and running. You can follow [the official guide for it](https://gohugo.io/categories/installation/).

The theme requires Hugo version `0.163.0` or newer (extended version). If you get errors regarding missing functionalities, check if you have the latest version of Hugo available.

> **Hugo 0.170.0 and newer need Dart Sass.** Hugo 0.170.0 removed the `extended` edition and LibSass. The theme compiles SCSS with `css.Sass`, so the build fails with `no Dart Sass binary found in $PATH` unless you [install Dart Sass](https://gohugo.io/functions/css/sass/#dart-sass) (for example `brew install sass/sass/sass`, or the release archive in CI). On Hugo 0.163.0–0.169.x, the `extended` edition is still enough.
>
> Dart Sass 1.x and 2.x both work. Theme versions up to `v1.14.5` only build with 1.x: on 2.x they stop with `Undefined operation "red(...) > 0"`.
>
> If your site has its own copy of `adritian.scss`, or another stylesheet that imports Bootstrap, add this line before its other imports so that it also builds with 2.x:
>
> ```
> {{ if ge hugo.Version "0.170.0" }}@import "removed-color-functions";{{ end }}
> ```

> **Note:** the multilingual config in `exampleSite/hugo.toml` (`direction`, `label`, `locale` per language) uses key names Hugo introduced in `v0.158.0`. On older Hugo versions these keys are silently ignored rather than raising an error, which shows up as missing language labels and incorrect `dir`/RTL rendering — so if you copy that config, make sure you're on `0.158.0`+.

**Note:** as mentioned, the theme supports both Hugo modules and git submodules. You should use Hugo modules to install the theme in the most maintainable way. If you prefer git submodules you can follow these [older instructions](https://gohugobrasil.netlify.app/themes/installing-and-using-themes/) or the next ones as help:

<details>
<summary>Step-by-step instructions to setup the theme as a hugo module</summary>

1. Create a new Hugo site (this will create a new folder): `hugo new site <your website's name>`
1. Enter the newly created folder: `cd <your website's name>/`
1. Initialize the Hugo Module system in your site if you haven't already: `hugo mod init github.com/username/your-site` (_you don't need to host your website on GitHub, you can add anything as a name_)
1. Install the theme as a module: `hugo mod get -u github.com/zetxek/adritian-free-hugo-theme`
1. Add the following to your `hugo.toml`, to set the theme as active: 

```
[module]
[[module.imports]]
path = "github.com/zetxek/adritian-free-hugo-theme"
```

6. Prepare the `package.json` file: `hugo mod npm pack`
7. Install the dependencies: `npm install`. This will include Bootstrap (needed for styling) and the helper script [adritian-theme-helper](https://github.com/zetxek/adritian-theme-helper). 
8. Run the initial content downloader: `./node_modules/@zetxek/adritian-theme-helper/dist/scripts/download-content.js`. This will download the demo content from the [adritian-demo](https://github.com/zetxek/adritian-demo) repository and copy it to your site, for a quick start (including translations, images, configuration and content)
</details>


### Running the site

The initial configuration allows you to have a base to edit and adapt to your site, and see the available functionalities.
**Make sure to edit `baseURL`, `title` and `description`**. You can edit the header links, as well as the languages to your needs.

After you have installed the `npm` packages and setup the initial contents, you can

1. Start Hugo with `hugo server`...
1. 🎉 The theme is alive on http://localhost:1313/

For next steps and guidance on where to customize your content, [check the demo site](https://adritian-demo.vercel.app/). 
You can check the demo site help page for other installation methods (such as submodules or manual configuration). 

### Additional features and configuration

The theme is extensible and customizable in multiple areas, and it can be tricky to figure out exactly what to edit. This is a guide (that is complemented by the [demo site](https://adritian-demo.vercel.app/)).

<img width="1395" alt="image" src="https://github.com/user-attachments/assets/270c4445-5354-441a-ab23-21d91762e33c" />

#### Multi-language support

https://github.com/user-attachments/assets/030e765a-275f-4141-88e0-b854ebe551da

The theme implements the [internationalization (i18n) system by Hugo](https://gohugo.io/content-management/multilingual/), to enable multilingual sites.

See the content in the  `i18n` folder to edit the translations, and the configuration `hugo.toml` to define your active languages. The theme includes translations for:

- **English** (`en`)
- **Spanish** (`es`)
- **French** (`fr`)
- **German** (`de`)
- **Dutch** (`nl`)
- **Danish** (`da`)
- **Italian** (`it`)
- **Portuguese** (`pt`)
- **Swedish** (`sv`)
- **Norwegian** (`no`)
- **Polish** (`pl`)
- **Korean** (`ko`)
- **Arabic** (`ar`) - with full RTL support
- **Hebrew** (`he`) - with full RTL support

The theme includes comprehensive RTL (Right-to-Left) language support for Arabic and Hebrew. When a language is configured with `direction = 'rtl'` in `hugo.toml`, the theme automatically applies RTL styling to all components including navigation, forms, tables, code blocks, blockquotes, breadcrumbs, and more. Images can be automatically mirrored using the `rtl-mirror` class, or prevented from mirroring with `rtl-no-mirror`.

The example site has 3 enabled languages by default (`en`, `es`, and `fr`). You can enable additional languages by adding them to your `hugo.toml` configuration, or disable the provided ones (by setting `disabled` to `true` on the languages you don't need).

Most of the content is expected to be translated via the content system of Hugo:

- [by file name](https://gohugo.io/content-management/multilingual/#translation-by-file-name)
- [by content directory](https://gohugo.io/content-management/multilingual/#translation-by-content-directory) 

Note: The introduction of i18n support was done in the version `v1.3.0` and it has breaking changes due to the way in which the content was managed. You can read about the upgrade path in [CHANGELOG.md](CHANGELOG.md). In the version `v1.7.0` the usage of Hugo's content management was expanded, to use less `i18n` strings and more file name/content directory based translations.

#### Editing the theme content

You can check the repository [adritian-demo](https://github.com/zetxek/adritian-demo) for a reference implementation, as well as the [theme website](https://adritian-demo.vercel.app/) (https://adritian-demo.vercel.app/), to get a visual guide on how to edit the content. 

Following the initial setup instructions you will get a "ready-to-use" version of the site, with sample content for you to edit and customize.

#### Technical Skills Showcase

The theme includes a dedicated Technical Skills showcase section that allows you to visually display your skills with progress bars and categorization:

- Create a `/skills` section in your site with customizable skill categories
- Each skill has a name and, if you want, a proficiency level, years of experience and a description. What you leave out is not shown
- Visual skill bars automatically use your theme's primary color
- Full dark mode support with appropriate contrast
- Responsive design for all device sizes
- Accessible through navigation menu with multilingual support

To use this feature, create a `skills/_index.md` file with structured front matter for your skill categories and individual skills. The theme will automatically generate a visually appealing skills showcase page.

#### Favicons and web manifest

The theme auto-generates favicons and the web manifest from a single high-resolution source image.
By default it looks for `assets/icons/favicon.png` and uses Hugo image processing to produce
16×16, 32×32, 180×180, 192×192, and 512×512 assets. The `favicon.ico` file is generated
via `npm run favicons` (and is automatically run in the `npm run serve` and `npm run build` scripts).

You can override any individual path via `params.favicons`, or drop your own files in your site’s
`static/` directory using the same paths. Uncommenting any of the override lines below disables
that generated asset and uses the static file at that path (or an absolute URL) instead. The
manifest is generated using your site title and the `params.themeColor` value (falling back to
`#478079`).

```toml
[params.favicons]
# Optional: provide a different source image for auto-generation
source = "icons/favicon.png"

# Optional: override any generated file with a static one
favicon = "/favicon.ico"
icon16 = "/icons/icon-16.png"
icon32 = "/icons/icon-32.png"
appleTouch = "/icons/apple-touch-icon.png"
icon192 = "/icons/icon-192.png"
icon512 = "/icons/icon-512.png"
manifest = "/site.webmanifest"
```

If you need custom names or colors in the manifest, place your own manifest file at the path above
(or update `manifest` to point to a custom location).

#### Color schemes

The theme ships with 7 named color schemes that change the primary accent color across the entire site:

| Scheme | Light color | Dark color | Vibe |
|--------|-------------|------------|------|
| `default` | `#478079` | `#66b2a9` | Current look — teal |
| `ocean` | `#1a6b8a` | `#4db8d4` | Blues and teals |
| `forest` | `#2d7a3f` | `#5cb85c` | Greens, earthy tones |
| `rose` | `#b5495b` | `#e07689` | Warm pinks and reds |
| `slate` | `#546e7a` | `#90a4ae` | Cool greys, neutral |
| `midnight` | `#3f3d99` | `#7c7ae6` | Deep dark with purple accents |
| `warm` | `#c17817` | `#e8a94f` | Ambers and oranges |

👉 **See all 7 schemes side-by-side (light + dark), with code samples and a live switcher demo, in the [Color schemes blog post](https://adritian-demo.vercel.app/blog/color-schemes/).**

Colors are applied at build time to every component (links, buttons, tags, progress bars, focus rings, etc.) in both light and dark modes. No JavaScript is required.

**Option 1 — Use a named built-in scheme:**

```toml
[params]
colorScheme = "ocean"  # default | ocean | forest | rose | slate | midnight | warm
```

**Option 2 — Set your own brand colors directly:**

```toml
[params.primaryColor]
light = "#c0392b"  # your brand primary color (used in light mode)
dark  = "#e74c3c"  # brighter variant for dark mode (improves contrast)
```

`params.primaryColor` takes precedence over `colorScheme` when both are set. The `dark` value is optional — if omitted it falls back to the `light` value (though providing a brighter shade improves dark-mode readability).

**Option 3 — Add a custom named scheme:**

Add a file at `data/colorSchemes.yaml` in your Hugo site (Hugo merges it with the theme's own):

```yaml
mybrand:
  name: "My Brand"
  light: "#c0392b"
  dark:  "#e74c3c"
```

Then select it in `hugo.toml`:

```toml
[params]
colorScheme = "mybrand"
```

This approach also makes the scheme available in the [live switcher](#live-switcher) if you enable it.

**Live scheme switcher:** To let visitors switch between schemes without rebuilding, enable the
runtime switcher:

```toml
[params.colorSchemeSwitcher]
enable = true
```

This adds a dropdown to the header and footer and loads a small CSS override file per scheme for instant switching. See it in action on the [demo site](https://adritian-demo.vercel.app/).

You can suppress the dropdown in one location without disabling it globally:

```toml
[params.colorSchemeSwitcher.selector.disable]
header = false
footer = true   # hide from footer only
```

You can also embed the picker inline on any page or post using the `color-scheme-selector` shortcode:

```
{{</* color-scheme-selector */>}}
```

> [!TIP]
> **Useful during development.** Even if you don't plan to ship the switcher to visitors, enabling
> it while you build your site lets you preview every scheme against your real content — profile
> photo, blog posts, project thumbnails — without editing `hugo.toml` and restarting `hugo server`
> each time. Once you've settled on a color, set `colorScheme` in your config and disable the
> switcher for production.

> [!NOTE]
> The live switcher requires JavaScript. Theme users who want a static build-time color change
> with no added JS should use Option 1 or 2 above and leave `colorSchemeSwitcher` disabled (the default).

#### Analytics

The theme supports Vercel (Page Insights, Analytics), Google (Tag Manager, Analytics) and
Plausible out of the box. All are opt-in and disabled by default. Configure them in your site
`hugo.toml`:

```toml
[params.analytics]
vercelPageInsights = false
vercelAnalytics = false

[params.analytics.googleAnalytics]
code = "UA-XXXXX-Y"
enabled = false

[params.analytics.googleTagManager]
code = "GTM-XXXXX"
enabled = false

[params.analytics.plausible]
enabled = false
domain = "" # e.g. example.com - defaults to the site's host when empty
# script = "https://plausible.io/js/script.js" # optional override, e.g. for a self-hosted instance
```

#### SEO and social metadata

The theme leverages Hugo's embedded templates for Open Graph and Twitter cards, and adds JSON-LD
metadata and canonical URLs. Configure these in your site `hugo.toml`:

```toml
# Default Open Graph/Twitter image (used by Hugo embedded templates)
images = ["/img/og-img.png"]

[params.social]
twitter = "your_handle" # used for twitter:site (add @ is automatic)

[params.seo]
siteName = "Your site name"
siteDescription = "Short description of your site"
siteImage = "/img/og-img.png"

[params.seo.person]
name = "Your Name"
url = "https://example.com"
sameAs = ["https://github.com/youruser", "https://www.linkedin.com/in/youruser/"]

# Alternatively, use organization metadata
[params.seo.organization]
name = "Your Company"
url = "https://example.com"
logo = "/img/logo.png"
sameAs = ["https://www.linkedin.com/company/yourcompany"]
```

Blog posts can provide a featured image for JSON-LD with front matter:

```toml
[images]
featured_image = "/img/blog/my-post.png"
```

Blog posts can also specify an author for JSON-LD structured data via front matter:

```yaml
author: "Jane Doe"
# or multiple authors
authors:
  - "Jane Doe"
  - "John Smith"
```

When `seo.person` or `seo.organization` are not configured at the site level, the theme falls back
to the page's `author` or `authors` front matter for the BlogPosting schema.

##### Per-page JSON-LD schema

Any page can add its own JSON-LD (e.g. `FAQPage`, `Product`, `Event`) via a `schema` front-matter
param. It is appended after the theme's own JSON-LD (`WebSite`, `Person`/`Organization`,
`BlogPosting`) — it does not replace it.

The value **must be a raw JSON string**, not a YAML/TOML map. Use a YAML block scalar (`|`) so the
JSON is parsed at build time and fails the build if it's invalid:

```yaml
schema: |
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do I preview content changes before merging?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Open a PR against the theme repo — the preview workflow syncs exampleSite content to a live demo deploy automatically."
        }
      }
    ]
  }
```

Why a string and not a map: Hugo lowercases every front-matter param key, including nested and
quoted ones, so a YAML/TOML map with `mainEntity` or `acceptedAnswer` would be exposed to templates
as `mainentity` / `acceptedanswer`. schema.org properties are case-sensitive, so that map would
render invalid JSON-LD. A raw JSON string keeps its casing intact through `transform.Unmarshal`.

Notes:
- Open Graph/Twitter cards are rendered by Hugo's embedded templates (`opengraph.html`, `twitter_cards.html`).
- Canonical URLs are emitted automatically from each page permalink.
- JSON-LD includes `WebSite` metadata for all pages and `BlogPosting` for blog posts.
- **Meta descriptions** use a per-page fallback chain: page `description` front matter → auto-generated page summary (truncated to 155 characters) → `params.seo.siteDescription` → `params.description` → i18n `head_description` (now empty). This ensures each page gets a unique, relevant description for search engines.
- **hreflang alternate links** are automatically generated on multilingual sites for all translated pages, helping search engines serve the correct language version to users.

> [!IMPORTANT]
> **Title & description i18n migration.** The `head_title` and `head_description` i18n keys are now empty. If you previously relied on i18n yaml files for translated site titles or descriptions, migrate to Hugo's standard per-language config in your `hugo.toml`:
>
> ```toml
> [languages.en]
> title = "My Site"
> weight = 1
>
> [languages.en.params]
> description = "My personal portfolio"
>
> [languages.de]
> title = "Meine Website"
> weight = 2
>
> [languages.de.params]
> description = "Mein persönliches Portfolio"
> ```
>
> This is the standard Hugo approach (used by PaperMod, Stack, geekdoc, and others) and keeps your translations in your own config — safe from theme updates.

#### Responsive Images

The theme includes a `responsive-image` partial and shortcode that generates a `<picture>` element with WebP srcset variants and lazy loading.

For images stored in the `assets/` directory, Hugo Pipes produces srcset entries at 400w, 800w, and 1200w (WebP + original format). Images in `static/` or external URLs fall back to a plain `<img loading="lazy">`.

**Featured post thumbnails** on the blog list page automatically use the partial — no configuration needed.

**In blog post content**, use the shortcode:

```
{{</* responsive-image src="images/my-photo.jpg" alt="Description" */>}}
```

Parameters:

| Parameter | Description | Default |
|-----------|-------------|---------|
| `src` | Image path relative to `assets/` (or a static/external URL) | required |
| `alt` | Alt text | `""` |
| `class` | CSS class(es) for the `<img>` | — |
| `sizes` | `sizes` attribute for layout hint | `"100vw"` |

For best results, place blog images in `assets/` (e.g. `assets/images/blog/`) rather than `static/` so Hugo Pipes can process them.

#### Critical CSS

If `assets/css/critical.css` exists and is non-empty, its content is inlined into `<head>` as:

```html
<style data-generator="critical-css" data-critical>
  /* ... */
</style>
```

The theme ships a placeholder (an empty comment) at that path, so nothing is emitted until you populate it.

The `data-critical` attribute marks the block so the [`critical`](https://github.com/addyosmani/critical) npm package recognises it as its own prior output and skips it when collecting a page's input CSS. That only works for `critical`'s *static* engine — its *render* engine instead walks the stylesheets of the already-loaded page, so it does **not** skip this block. If you regenerate `critical.css` by pointing `critical --engine render` at a built page that still has this block inlined, it re-collects the same rules every time the file grows. Measured on the reference site (issue #524): 29,769 B → 201,935 B over five runs, with ~3,820 of 4,121 rules duplicated and per-page HTML growing from 60 KB to 235 KB.

To regenerate `critical.css` safely, feed `critical` a copy of the built page with the block stripped out first (`npm i -D critical` in your site root; the render engine also needs a browser — `npx playwright install chromium`):

```sh
hugo build
cp public/index.html public/index.critical-source.html
perl -0pe 's/<style data-generator="?critical-css"?[^>]*>.*?<\/style>//s' -i public/index.critical-source.html
./node_modules/.bin/critical public/index.critical-source.html --engine render --out assets/css/critical.css
rm public/index.critical-source.html
```

Keeping the copy inside `public/` (rather than moving it elsewhere) is what lets its relative stylesheet URLs resolve. Running this twice in a row should produce the same `critical.css` both times — if it doesn't, the block wasn't fully stripped.

#### Shortcodes

The theme has multiple shortcodes available for use in the content, so you can customize your homepage (or any other page) as you want. You can read about them in the [shortcodes page](https://adritian-demo.vercel.app/blog/shortcodes). Since version `v1.7.0,` this is the preferred way to set up your theme content and translations, as that's the most flexible system.

You can see the shortcodes in use in the demo site's pages, like

- [home page](https://adritian-demo.vercel.app/) [`(source)`](https://raw.githubusercontent.com/zetxek/adritian-demo/refs/heads/main/content/home/home.md)
- [CV page](https://adritian-demo.vercel.app/cv) [`(source)`](https://raw.githubusercontent.com/zetxek/adritian-demo/refs/heads/main/content/cv.md)

#### Search

Search runs entirely in the browser using Fuse.js and a JSON index generated by Hugo. It is language-aware (for sites with translations) and works in subdirectory deployments by default.

- The search index is served from the language-specific `index.json` (for example `/es/index.json`)
- The search form uses `relLangURL`, so language prefixes and subdirectories work out of the box
- You can exclude any page from search with `search: false` in front matter

Read the full walkthrough (including how the index is built and how to customize it) in the demo blog: [Search improvements: multilingual, reliable, and configurable](https://adritian-demo.vercel.app/blog/search-improvements/).

#### View Transitions

The theme uses the native [View Transitions API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) for smooth page-to-page transitions. The header and footer stay stable while main content cross-fades. This is progressive enhancement — browsers without support navigate normally.

Enabled by default. To disable:

```toml
[params]
viewTransitions = false
```

Animations are automatically disabled when the user has `prefers-reduced-motion: reduce` enabled.

#### Contact form
_(optional, if you want to use the contact form)_ edit the key `contact` in your `homepage.yml` file, to customize your mail address. Sign up in [formspree](https://formspree.io) to redirect mails to your own.

It can be rendered in any page via the `contact-section` shortcode.

#### Newsletter form

Rendered via the `newsletter-section` shortcode. The theme's own footer includes one copy of this shortcode on every page (see `exampleSite/content/footer/footer.md`), so a page that also adds its own `{{</* newsletter-section */>}}` ends up with two instances in the same document.

To keep every id unique when that happens, the footer's own copy always keeps its original, unsuffixed ids (`rad-subscription`, `rad-subscription-email`, ...), and a content page's own instance is automatically suffixed `-content` (`rad-subscription-content`, ...) whenever the site's footer also renders a newsletter block. If a site only ever renders the newsletter block once — the common case — nothing changes: that single instance keeps the classic unsuffixed ids either way. Pass `id_suffix="something"` on a shortcode call to pick your own suffix, or `id_suffix=""` to force the legacy unsuffixed ids back onto a content-page instance.

#### Blog

Two layouts are available for the blog:
- `default` (full-width for posts)
- `sidebar` (sidebar with recent posts and categories)

| Default Layout | Sidebar Layout |
|---------------|----------------|
| ![Default blog layout with full width content](https://github.com/zetxek/adritian-free-hugo-theme/raw/main/images/blog-default.jpeg) | ![Blog layout with sidebar showing recent posts](https://github.com/zetxek/adritian-free-hugo-theme/raw/main/images/blog-sidebar.jpeg) |
| Full width posts | Posts with left sidebar |
| Clean, focused reading experience | Shows recent posts and categories |
| Maximizes content area | 25% width sidebar by default |
| Best for image-heavy posts | Helps with site navigation |

<img width="1271" alt="image" src="https://github.com/user-attachments/assets/1821a3b7-f572-4958-8c4f-bd1687cc8f71">


To use the blog, you can use the content type "blog", and render it in the URL `/blog`.
You can add a menu link to it in `hugo.toml`.

The posts will be markdown files stored in the `content/blog` folder.

The layout can be configured in the `hugo.toml` file, under the `[params.blog]` section:

```toml
[params.blog]
layout = "sidebar-right"     # options: default (no sidebar), sidebar, sidebar-right
sidebarWidth = "25"          # percentage width of the sidebar (when using sidebar layouts)
narrowContent = true         # if true, limits content width to 720px for better readability (default: true)
showCategories = true        # show categories in the sidebar
showRecentPosts = true       # show recent posts in the sidebar
recentPostCount = 5          # number of recent posts to display
listStyle = "summary"        # options: simple, summary
listLayout = "default"       # options: default, cards
readingProgress = true       # show a reading progress bar at the top of blog posts (default: true)
```

**Configuration options:**
- `layout`: Choose between `default` (no sidebar), `sidebar` (left sidebar), or `sidebar-right` (right sidebar)
- `sidebarWidth`: Set the percentage width of the sidebar (e.g., "25" for 25%)
- `narrowContent`: When set to `true` (default), limits the blog content width to 720px for optimal readability. Set to `false` for full-width content
- `showCategories`: Display category links in the sidebar
- `showRecentPosts`: Display recent posts in the sidebar
- `recentPostCount`: Number of recent posts to show in the sidebar
- `listStyle`: Choose between `simple` (title and date only) or `summary` (includes excerpt)
- `listLayout`: Choose between `default` (featured + list) or `cards` (stats header + card grid)
- `readingProgress`: Show a thin progress bar at the top of blog posts indicating scroll position (default: `true`)

##### Blog Post Features

**Reading Progress Bar**

A thin progress bar appears at the top of each blog post, filling as the reader scrolls through the article. It is enabled by default and respects `prefers-reduced-motion`. To disable it:

```toml
[params.blog]
readingProgress = false
```

**Related Posts**

The theme automatically shows related posts at the end of each blog post based on shared tags and publish dates. This is powered by Hugo's built-in related content feature.

**Table of Contents**

Enable a table of contents for any blog post by adding these parameters to your post's frontmatter:

```yaml
---
toc: true
tocSticky: true  # optional, makes TOC sticky on desktop
---
```

The TOC automatically generates from your post headings and only appears when the post has more than 400 words.

**Social Sharing**

Social sharing buttons are enabled by default for all blog posts. You can customize which platforms appear in your `hugo.toml`:

```toml
[params.sharing]
  enabled = true
  twitter = true
  linkedin = true
  facebook = true
  email = true
  bluesky = true    # opt-in: set to true to show
  mastodon = true   # opt-in: set to true to show
```

**Comments**

The theme supports popular comment systems. Configure in your `hugo.toml`:

```toml
[params.comments]
  enabled = true
  provider = "giscus"  # options: "disqus", "giscus", "utterances"
  
  # For Giscus (GitHub Discussions)
  [params.comments.giscus]
    repo = "username/repo"
    repoId = "your-repo-id"
    category = "General"
    categoryId = "your-category-id"
  
  # For Utterances (GitHub Issues)
  [params.comments.utterances]
    repo = "username/repo"
    issueTerm = "pathname"
    theme = "preferred-color-scheme"
```

For Disqus, set your `disqusShortname` in the site configuration.

**Reading Time & Metadata**

Blog posts automatically display:
- Estimated reading time
- Word count
- Publication date
- Last modified date (if `lastmod` is set in frontmatter)

**Authors & Series**

You can group posts by author and series using taxonomies:

```toml
authors = ["Jane Doe"]
series = ["Hugo Basics"]
series_order = 2 # optional, to order posts inside the series
```

To customize author or series pages, create term content files:
- `hugo new authors/jane-doe/_index.md`
- `hugo new series/hugo-basics/_index.md`

Author pages support extra metadata when defined in the term content front matter:

```yaml
---
title: "Jane Doe"
name: "Jane Doe"
role: "Staff Writer"
avatar: "/img/authors/jane.jpg"
bio: "Writes about Hugo and design systems."
links:
  - label: "Website"
    url: "https://example.com"
  - label: "GitHub"
    url: "https://github.com/janedoe"
---
```

Blog posts display author links automatically:
- If you use the `authors` taxonomy, the post header links to each author page.
- As a fallback, plain `author` or `authors` front matter strings also render a link (to `/authors/<slug>/`).

The post meta section also labels Topics and Tags for clarity.

Performance note: the fallback author matching scans up to `params.authorFallbackLimit` regular pages (default: 500). For large sites, prefer the `authors` taxonomy.

#### Reduced Motion Accessibility

The theme automatically respects the `prefers-reduced-motion` OS/browser setting. When enabled, scroll-triggered animations show content immediately, the page transition overlay is skipped, and hover transforms are disabled. No configuration required.

#### (Job) Experience

This functionality and content is especially suited for personal professional sites, showcasing the work experience: 

<img width="1444" alt="SCR-20240624-uaoi" src="https://github.com/zetxek/adritian-free-hugo-theme/assets/240085/9ea86d6a-62c6-4c4f-96ba-8450fa24dd68">

It can be used to render job experience, projects and/or clients. Each experience/project has a duration, job title, company name, location and description/excerpt as well as a longer text. 

The experience is managed through a specific content type (see `content/experience` for an example).
You can use `hugo new experience/experience-name.md` (replacing `experience-name` by the name of the job experience).
This will create the content in the `content/experience` folder, following the `experience` archetype.

The following fields are used from the file's Front Matter: `title`, `jobTitle`, `company`, `location`, `duration`. 
You can find a sample experience file content here:

```
---
date: 2007-12-01T00:00:00+01:00
draft: false
title: "Job #1"
jobTitle: "Junior Intern"
company: "Internet Affairs Inc. "
location: "Stavanger, Norway"
duration: "2022-2024"

---
### Fixing the world, one byte at a time

The beginning of a great career. 
```

The experience can be displayed in several locations and different styles:

| Shortcode usage | Experience page | Single experience item | Print-friendly list |
|---------------|----------------|----------------|----------------|
| ![Experience list with shortcode](https://github.com/user-attachments/assets/7e974632-824c-494c-9dbc-67bb96992517) | ![Experience page](https://github.com/user-attachments/assets/ad53f815-2bd4-4723-a9a1-28be2c01461a) | ![Single experience page](https://github.com/user-attachments/assets/97a20b98-df5c-4e07-9b2e-d7aba75ec81b) | ![CV Experience](https://github.com/user-attachments/assets/7d2d7e4b-a23c-4be7-9617-da7232ea11a7) |
| Experience list rendered via shortcode | Experience list in /experience | Experience item in in single page | Full-width print-friendly experience 
| [🔗](https://adritian-demo.vercel.app/#experience-single) By using the shortcode `experience-section`: in a page (such as your homepage), with a limited number of experiences (controlled by the config parameter `homepageExperienceCount` in the file `hugo.toml`). The summary is displayed, as well as an introduction text and optional links | [🔗](https://adritian-demo.vercel.app/experience) Automatically, in the **Experience page**, in `/experience`, with a list of all experiences (no limit). The summary is displayed for each item, as well as a introduction text and optional links. | [🔗](https://adritian-demo.vercel.app/experience/job-1/) Individual experience page (such as `/experience/job-1`), where all details are displayed, and links to the other descriptions are available to navigate. | [🔗](https://adritian-demo.vercel.app/cv) Using the shortcode `experience-list` you can generate a list of experience that is not interactive - good for print-friendly layouts.

## Showcase

The theme includes a **showcase page** to display websites built with Adritian. See it live at [adritian-demo.vercel.app/showcase](https://adritian-demo.vercel.app/showcase).

To add the showcase to your own site:

1. Create `content/showcase.md` with `layout: "showcase"` in the frontmatter
2. Create `data/showcase.yml` with your site entries:

```yaml
sites:
  - name: "Site Name"
    url: "https://example.com"
    description: "Short description."
    github: "username"
    repo: "username/repo-name"
    tags: [portfolio, blog]
```

3. Add a menu link in `hugo.toml` (optional):

```toml
[[languages.en.menus.header]]
name = "Showcase"
URL = "/showcase"
weight = 5
```

The page features tag-based filtering, auto-generated screenshots via [microlink.io](https://microlink.io), and a community submission CTA linking to a GitHub issue template.

**Built something with Adritian?** [Submit your site](https://github.com/zetxek/adritian-free-hugo-theme/issues/new?template=showcase-submission.md) to be featured!

## Troubleshooting

This theme is a version of the one found on my website [adrianmoreno.info](https://www.adrianmoreno.info). If you run into trouble, [you can check the code on my website](https://github.com/zetxek/adrianmoreno.info) for reference.

If you have improvements for the theme, you are very welcome to make a PR if you are able 💕. Otherwise - see below for how to get help (and maybe help others with the same problem).

## Testing

The theme includes comprehensive E2E tests using Playwright to ensure all features work correctly.

### Running Tests

```bash
# Run all tests
npm test

# Run E2E tests only
npm run test:e2e

# Run new features tests specifically
npm run test:e2e:new-features

# Run tests in UI mode (interactive)
npm run test:e2e:ui
```

### Test Coverage

The test suite includes **27 comprehensive tests** for the new blog features:
- Related Posts functionality
- Social Sharing buttons (Twitter, LinkedIn, Facebook, Email)
- Table of Contents generation and navigation
- Enhanced reading metadata (reading time, word count, dates)
- Dark mode compatibility
- Responsive design
- Accessibility features
- Multilingual support
- Performance validation

See `tests/README.md` for detailed testing documentation.

### Common issues 

- The site fails to build. Look for the last line of the stacktrace - if you find mentions to missing files, such as in
```
Error: error building site: TOCSS: failed to transform "/scss/adritian.scss" (text/x-scss): ".../.cache/hugo_cache/modules/filecache/modules/pkg/mod/github.com/zetxek/adritian-free-hugo-theme@v1.5.6/assets/scss/adritian.scss:1:1": File to import not found or unreadable: bootstrap/bootstrap.
```
Make sure that you have the dependencies installed. Check the troubleshooting steps in the [following issue](https://github.com/zetxek/adritian-free-hugo-theme/issues/194#issuecomment-2634193132).

- The site renders in a weird-looking way, or you miss content. Check that the co
