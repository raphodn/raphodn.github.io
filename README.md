# Website

This is the source code of [my personal website](https://raphodn.github.io/).

Built with [Gatsby](https://www.gatsbyjs.org/), a static-site generator powered by React & GraphQL.

<!-- START doctoc generated TOC please keep comment here to allow auto update -->
<!-- DON'T EDIT THIS SECTION, INSTEAD RE-RUN doctoc TO UPDATE -->


- [Installation](#installation)
- [Linting](#linting)
- [Plugins](#plugins)
- [Useful resources](#useful-resources)

<!-- END doctoc generated TOC please keep comment here to allow auto update -->

## Installation

1. Clone the repository

  ```
  git clone git@github.com:raphodn/raphodn.github.io.git
  ```

2. Install dependencies

  ```
  yarn
  ```

3. Run on localhost

  ```
  yarn dev // which is 'gatsby clean && gatsby develop'
  ```

  The app will be available at http://localhost:8000

  A GraphQL client will also be available at http://localhost:8000/___graphql

4. Build

  ```
  yarn build (which is gatsby build)
  ```

5. Deploy to Github Pages

  Automatic: every push to `main` (e.g. a merged PR) builds and deploys the website, with the [Deploy workflow](.github/workflows/deploy.yml). It can also be run manually from the Actions tab.

## Linting

The code is formatted with [Prettier](https://prettier.io/) (default options) and checked with [ESLint](https://eslint.org/). Both run in the CI on every PR.

```
yarn format // format the code
yarn format:check // check the formatting
yarn lint // run ESLint
```

To also run them on the changed files at each commit, install [pre-commit](https://pre-commit.com/) (e.g. `uv tool install pre-commit`), then:

```
pre-commit install
```

## Plugins

Gatsby plugins configured in `gatsby-config.js`, in order:

| Plugin | What it does |
| --- | --- |
| `babel-preset-gatsby` | Babel preset for Gatsby's JavaScript and JSX |
| `gatsby-plugin-react-helmet` | Server-side renders the `<head>` tags set with React Helmet (title, meta) |
| `gatsby-source-filesystem` | Reads `src/images`, `src/posts`, `src/pages` and `src/data` into the GraphQL layer (one entry per folder) |
| `gatsby-plugin-postcss` | Processes the CSS with PostCSS (imports, mixins, nesting, preset-env, cssnano) |
| `gatsby-transformer-sharp` / `gatsby-plugin-sharp` | Resize and optimize images, used by `gatsby-image` and `gatsby-remark-images` |
| `gatsby-transformer-remark` | Turns the markdown files (posts, project pages, `src/pages/*.md`) into HTML, with the remark plugins below |
| `gatsby-remark-embed-video` | Embeds YouTube / Vimeo videos from a link in markdown |
| `gatsby-remark-images` | Processes the images referenced in markdown (responsive, lazy-loaded) |
| `gatsby-remark-prismjs` | Syntax highlighting of code blocks |
| `gatsby-remark-twemoji-shortcut` | Renders `:emoji:` shortcuts as Twemoji images |
| `gatsby-remark-external-links` | Opens external links in a new tab with `rel="nofollow noopener noreferrer"` |
| `gatsby-transformer-json` / `gatsby-transformer-csv` | Expose the JSON and CSV files of `src/data` (work, skills, sitemap page, lists...) in GraphQL |
| `gatsby-plugin-manifest` | Generates the web manifest and the favicons / app icons from `src/images/icon.png` |
| `gatsby-plugin-sitemap` | Generates `public/sitemap.xml` at the end of the build, listing every page (served at https://raphodn.github.io/sitemap.xml) |
| `gatsby-plugin-robots-txt` | Generates `public/robots.txt`, allowing all crawlers and pointing to the sitemap (served at https://raphodn.github.io/robots.txt) |
| `gatsby-plugin-meta-redirect` | Writes an HTML redirect page for each `createRedirect` (old blog post URLs). Must stay last |

The generated files (`public/`) are not committed: run `yarn build` to produce them locally.

## Useful resources

Theme used: https://github.com/panr/gatsby-starter-hello-friend

Emoji cheat sheet:
- https://www.webfx.com/tools/emoji-cheat-sheet/
- https://emojipedia.org/
