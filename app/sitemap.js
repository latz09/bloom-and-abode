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
        ...postEntries,
    ]
}
