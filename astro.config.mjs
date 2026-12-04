// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://docs.opencanvas.tech',
	integrations: [
		starlight({
			title: 'OpenCanvas Docs',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/opencanvas-tech/docs' }],
			editLink: { baseUrl: 'https://github.com/opencanvas-tech/docs/edit/main/' },
			sidebar: [
				{
					label: 'Partner+',
					items: [
						{
							label: 'MCP server',
							items: [
								{ label: 'Overview', slug: 'partnerplus/mcp' },
								{ label: 'Connect', slug: 'partnerplus/mcp/connect' },
								{ label: 'Tools', slug: 'partnerplus/mcp/tools' },
								{ label: 'Security and permissions', slug: 'partnerplus/mcp/security' },
								{ label: 'Rate limits', slug: 'partnerplus/mcp/rate-limits' },
							],
						},
					],
				},
			],
		}),
	],
});
