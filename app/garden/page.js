import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
import FeaturedBlog from '@/components/blog-layouts/FeaturedBlog';
import { sanityClient } from '@/lib/sanityConnection';
import { FETCH_CATEGORY_OF_POSTS_QUERY } from '@/data/queries/FETCH_CATEGORY_OF_POSTS_QUERY';
import CategoryPageWrapper from '@/components/utils/CategoryPageWrapper';

export const metadata = {
	title: 'Garden',
	description:
		'Gardening tips, tricks, and advice for the beginner and expert gardener.',
};

const gardenPage = async () => {
	const category = 'Garden';
	const categoryDisplayTitle = 'Garden';
	const query = FETCH_CATEGORY_OF_POSTS_QUERY;
	const data = await sanityClient.fetch(query, { category });

	return (
		<CategoryPageWrapper className='max-w-7xl mx-auto grid gap-12 py-8'>
			<FeaturedBlog
				category={category.toLowerCase()}
				displayCategory={categoryDisplayTitle}
			/>

			<BlogCardLayout data={data} />
		</CategoryPageWrapper>
	);
};

export default gardenPage;
export const revalidate = 10;
