const postCssPresetEnv = require(`postcss-preset-env`)
const postCSSNested = require('postcss-nested')
const postCSSUrl = require('postcss-url')
const postCSSImports = require('postcss-import')
const cssnano = require('cssnano')
const postCSSMixins = require('postcss-mixins')

module.exports = {
  siteMetadata: {
    siteUrl: `https://raphodn.github.io`,
    title: `Raphael Odini · open-source web developer`,
    description: `A space to share things I care about, projects and notes. Also my resume :)`,
    copyrights: '',
    author: `@raphodn`,
    logo: {
      src: '',
      alt: '',
    },
    logoText: 'Raphael Odini',
    defaultTheme: 'dark',
    postsPerPage: 5,
    showMenuItems: 5,
    menuMoreText: 'Show more',
    mainMenu: [
      {
        title: 'About',
        path: '/about',
      },
      {
        title: 'Work',
        path: '/work',
      },
      {
        title: 'Projects',
        path: '/projects',
      },
      {
        title: 'Blog',
        path: '/blog',
      },
      {
        title: 'Uses',
        path: '/uses',
      },
      {
        title: 'Lists',
        path: '/lists',
      },
    ],
  },
  plugins: [
    `babel-preset-gatsby`,
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `posts`,
        path: `${__dirname}/src/posts`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `pages`,
        path: `${__dirname}/src/pages`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data`,
        path: `${__dirname}/src/data`,
      },
    },
    {
      resolve: `gatsby-plugin-postcss`,
      options: {
        postCssPlugins: [
          postCSSUrl(),
          postCSSImports(),
          postCSSMixins(),
          postCSSNested(),
          postCssPresetEnv({
            importFrom: 'src/styles/variables.css',
            stage: 1,
            preserve: false,
          }),
          cssnano({
            preset: 'default',
          }),
        ],
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: 'gatsby-remark-embed-video',
            options: {
              related: false,
              noIframeBorder: true,
            },
          },
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 800,
              quality: 100,
            },
          },
          {
            resolve: `gatsby-remark-prismjs`,
            options: {
              classPrefix: 'language-',
              inlineCodeMarker: null,
              aliases: {},
              showLineNumbers: false,
              noInlineHighlight: false,
            },
          },
          {
            resolve: `gatsby-remark-twemoji-shortcut`,
            options: {},
          },
          {
            resolve: `gatsby-remark-external-links`,
          },
        ],
      },
    },
    `gatsby-transformer-json`,
    `gatsby-transformer-csv`,
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `raphael-odini-website`,
        short_name: `raphael-odini-website`,
        start_url: `/`,
        background_color: `#292a2d`,
        theme_color: `#292a2d`,
        display: `minimal-ui`,
        icon: `src/images/icon.png`,
      },
    },
    // Both plugins write into public/ at the end of the build, nothing is committed:
    // /sitemap.xml lists every page for search engines, /robots.txt points to it.
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        exclude: [`/404`, `/404.html`, `/dev-404-page`],
      },
    },
    {
      resolve: `gatsby-plugin-robots-txt`,
      options: {
        host: `https://raphodn.github.io`,
        sitemap: `https://raphodn.github.io/sitemap.xml`,
        policy: [{ userAgent: `*`, allow: `/` }],
      },
    },
    // keep last: writes the redirect pages after the build
    `gatsby-plugin-meta-redirect`,
  ],
}
