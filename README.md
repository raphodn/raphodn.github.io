# Website

This is the source code of [my personal website](https://raphodn.github.io/).

Built with [Gatsby](https://www.gatsbyjs.org/), a static-site generator powered by React & GraphQL.

<!-- START doctoc generated TOC please keep comment here to allow auto update -->
<!-- DON'T EDIT THIS SECTION, INSTEAD RE-RUN doctoc TO UPDATE -->


- [Installation](#installation)
- [SEO](#seo)
- [Branches](#branches)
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

## SEO

`/sitemap.xml` and `/robots.txt` are not in the repository: `gatsby-plugin-sitemap` and `gatsby-plugin-robots-txt` (see `gatsby-config.js`) generate them in `public/` at the end of every build, so every page is listed automatically. They are served on the live site at https://raphodn.github.io/sitemap.xml and https://raphodn.github.io/robots.txt. To look at them locally, run `yarn build` and open `public/sitemap.xml` and `public/robots.txt`.

## Branches

`main` raw code & pages

## Useful resources

Theme used: https://github.com/panr/gatsby-starter-hello-friend

Emoji cheat sheet:
- https://www.webfx.com/tools/emoji-cheat-sheet/
- https://emojipedia.org/
