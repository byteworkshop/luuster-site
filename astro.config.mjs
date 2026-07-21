import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const site = process.env.SITE_URL ?? 'http://localhost:4321';
const base = process.env.BASE_PATH || undefined;

export default defineConfig({
  site,
  base,
  integrations: [
    starlight({
      title: 'Luuster',
      description: 'A focused multiplatform client for Music Assistant.',
      favicon: '/brand/favicon.svg',
      customCss: ['./src/styles/starlight.css'],
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/byteworkshop/luuster' },
      ],
      sidebar: [
        { label: 'Documentation home', slug: 'docs' },
        {
          label: 'Getting started',
          items: [
            { label: 'What is Luuster?', slug: 'docs/getting-started/what-is-luuster' },
            { label: 'Install and connect', slug: 'docs/getting-started/install-and-connect' },
          ],
        },
        {
          label: 'Using Luuster',
          items: [
            { label: 'Browse your library', slug: 'docs/guides/library-and-browse' },
            { label: 'Players and queues', slug: 'docs/guides/players-and-queues' },
            { label: 'Playback on this device', slug: 'docs/guides/local-playback' },
          ],
        },
        {
          label: 'Help',
          items: [
            { label: 'Troubleshooting', slug: 'docs/help/troubleshooting' },
            { label: 'Report a problem', slug: 'docs/help/report-a-problem' },
          ],
        },
        {
          label: 'About',
          items: [
            { label: 'Project status', slug: 'docs/about/project-status' },
            { label: 'Website maintenance', slug: 'docs/about/website-maintenance' },
          ],
        },
      ],
      lastUpdated: true,
      editLink: {
        baseUrl: 'https://github.com/byteworkshop/luuster-site/edit/main/',
      },
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'theme-color',
            content: '#17151f',
          },
        },
      ],
    }),
  ],
});
