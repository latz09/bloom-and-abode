import { sanityClient } from '@/lib/sanityConnection';
import { FETCH_RECENT_FAVE_POSTS_QUERY } from '@/data/queries/FETCH_RECENT_FAVE_POSTS_QUERY';
import { FeaturedHeading } from '../utils/typography';
import BlogCardLayout from './BlogCardLayout';
import ButtonLink from '../utils/ButtonLink';
import About from '../about/About';

const RecentFaveBlogs = async ({  }) => {
	const query = FETCH_RECENT_FAVE_POSTS_QUERY;
	const allPosts = await sanityClient.fetch(query);

	return (
		<div className='grid gap-8 lg:gap-16'>

			<FeaturedHeading title='My Recent Faves' />
			<BlogCardLayout data={allPosts[0].selectedPosts} />
		</div>
	);
};

export default RecentFaveBlogs;
export const revalidate = 10;
