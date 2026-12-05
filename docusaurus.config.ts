import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import {SITEMAP_IGNORE_PATTERNS} from './src/config/noIndexRoutes';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Tergo Wiki',
  tagline: 'Documentação oficial do teclado ergonômico Tergo Sofle',
  favicon: 'logo/logo_icon_l_png.png',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://docs.tecladoergonomico.com.br',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'TergoTeclados', // Usually your GitHub org/user name.
  projectName: 'Tergo-Sofle-Documentation', // Usually your repo name.
  deploymentBranch: 'gh-pages',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'pt-BR',
    locales: ['pt-BR'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl:
            'https://github.com/TergoTeclados/Tergo-Sofle-Documentation/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          ignorePatterns: SITEMAP_IGNORE_PATTERNS,
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    function llmsTxtPlugin(context) {
      return {
        name: 'tergo-llms-txt',
        async postBuild({outDir}) {
          const scriptUrl = pathToFileURL(
            path.join(context.siteDir, 'scripts', 'generate-llms.mjs'),
          ).href;
          const {generateLlms} = await import(scriptUrl);
          const result = generateLlms({repoRoot: context.siteDir, outDir});
          console.log(
            `[tergo-llms-txt] Gerados llms.txt (${(result.llmsTxtBytes / 1024).toFixed(1)} KB), llms-full.txt (${(result.llmsFullTxtBytes / 1024).toFixed(1)} KB) e ${result.count} arquivos .md em llms/.`,
          );
        },
      };
    },
  ],

  themeConfig: {
    algolia: {
      // The application ID provided by Algolia
      appId: 'TUZ2MWH83T',

      // Public API key: it is safe to commit it
      apiKey: '84fb31d203f8198c8a614fef3e0345b7',

      indexName: 'Tergo Sofle docs',

      // Optional: see doc section below
      contextualSearch: false,

      // Optional: Specify domains where the navigation should occur through window.location instead on history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate with window.location.href to them.
      // externalUrlRegex: 'external\\.com|domain\\.com',

      // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
      // replaceSearchResultPathname: {
      //   from: '/Tergo-Sofle-Documentation/',
      //   to: '/Tergo-Sofle-Documentation/',
      // },

      // Optional: Algolia search parameters
      // searchParameters: {},

      // Optional: path for search page that enabled by default (`false` to disable it)
      // searchPagePath: 'search',

      // Optional: whether the insights feature is enabled or not on Docsearch (`false` by default)
      // insights: false,

      // Optional: whether you want to use the new Ask AI feature (undefined by default)
      // askAi: 'YOUR_ALGOLIA_ASK_AI_ASSISTANT_ID',

      //... other Algolia params
    },
    colorMode: {
      respectPrefersColorScheme: true,
      defaultMode: 'dark',
    },
    // Replace with your project's social card
    image: 'img/logo_full_png_v2_branco.png',
    metadata: [
      {
        name: 'algolia-site-verification',
        content: '4384C9508F6A5A1E',
      },
      {
        name: 'google-site-verification',
        content: 'c7qtVWv4FL6sgZnKC1UABogLz8lvXKo0YZmf4ULqnP0',
      },
    ],
    navbar: {
      title: 'Tergo Wiki',
      logo: {
        alt: 'Tergo Teclados Logo',
        src: 'logo/logo_black.png',
        srcDark: 'logo/logo_white.png',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentação',
        },
        {
          to: '/docs/FIRMWARE',
          position: 'left',
          label: 'Firmware',
        },
        {
          href: 'https://tecladoergonomico.com.br/',
          label: 'Site oficial',
        },
        // {to: '/blog', label: 'Blog', position: 'left'},
        // {
        //   href: 'https://github.com/TergoTeclados',
        //   label: 'GitHub',
        //   position: 'right',
        // },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Documentação',
              to: '/docs/intro',
            },
            {
              label: 'Firmware e Atualizações',
              to: '/docs/FIRMWARE',
            },
          ],
        },
        {
          title: 'Links',
          items: [
            {
              label: 'Github',
              href: 'https://github.com/TergoTeclados/',
            },
            {
              label: 'Site',
              href: 'https://tecladoergonomico.com.br/',
            },
            {
              label: 'Comprar',
              href: 'https://tecladoergonomico.com.br/produto/tergo-sofle',
            },
          ],
        },
        {
          title: 'Mais',
          items: [
            {
              label: 'Instagram',
              href: 'https://www.instagram.com/tergoteclados/',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Tergo Tecnologias LTDA`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
