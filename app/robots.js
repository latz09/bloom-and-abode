export default function robots() {
	return {
		rules: [
			{
				userAgent: '*',
				allow: '/',
				disallow: '/admin',
                frequency: 'daily',
				
			},
		],
		sitemap: 'https://www.bloomandabode.com/sitemap.xml',
	};
}
