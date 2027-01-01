import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// The prose lives in docs/ in petebeegle-lab/orthanc, which is checked out at
// orthanc/. The site is docs only: no blog, no search plugin, no analytics, so it
// builds offline.
const config: Config = {
  title: 'orthanc',
  tagline: 'Claude Code agents, run from a GitHub Projects board',
  favicon: undefined,

  url: 'https://petebeegle-lab.github.io',
  baseUrl: '/orthanc-docs/',

  organizationName: 'petebeegle-lab',
  projectName: 'orthanc-docs',

  // A broken link, page or heading link fails the build, which fails CI.
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  // Plain .md stays CommonMark, so text with < or { in decisions.md can't
  // break the build. Only .mdx files are parsed as MDX.
  markdown: {format: 'detect', hooks: {onBrokenMarkdownLinks: 'throw'}},

  i18n: {defaultLocale: 'en', locales: ['en']},

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'orthanc/docs',
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
          // A function, because Docusaurus would add `path` to a plain URL.
          editUrl: ({docPath}) => `https://github.com/petebeegle-lab/orthanc/edit/main/docs/${docPath}`,
        },
        blog: false,
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'orthanc',
      items: [
        {
          href: 'https://github.com/petebeegle-lab/orthanc',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {style: 'dark', copyright: 'orthanc documentation'},
  } satisfies Preset.ThemeConfig,
};

export default config;
