import { FETCH_ALL_POSTS_QUERY } from '@/data/queries/FETCH_ALL_POSTS_QUERY';
import { sanityClient } from '@/lib/sanityConnection';

export default async function sitemap() {
	const query = FETCH_ALL_POSTS_QUERY;
	const posts = await sanityClient.fetch(query);

	const postEntries = posts.map(({ currentSlug, date }) => {
        
		return {
			url: `https://www.bloomandabode.com/blog/${currentSlug}`,
			lastmodified: date,
			priority: 0.8,
		};
	});

    return [
        {
            url: `https://www.bloomandabode.com/about`,
        },
        {
            url: `https://www.bloomandabode.com/home`,
        },
        {
            url: `https://www.bloomandabode.com/garden`,
        },
        {
            url: `https://www.bloomandabode.com/outdoor-living`,
        },
        {
            url: `https://www.bloomandabode.com/parenting`,
        },
        {
            url: `https://www.bloomandabode.com/shop`,
        },
        ...postEntries,
    ]
}
