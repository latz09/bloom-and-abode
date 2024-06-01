import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
import FeaturedBlog from '@/components/blog-layouts/FeaturedBlog';
import { FETCH_CATEGORY_OF_POSTS_QUERY } from '@/data/queries/FETCH_CATEGORY_OF_POSTS_QUERY';
import { sanityClient } from '@/lib/sanityConnection';
import CategoryPageWrapper from '@/components/utils/CategoryPageWrapper';

export const metadata = {
	title: 'Parenting',
	description:
		'Parenting tips, tricks, and advice for the beginner and expert parent.',
};

const parentingPage = async () => {
	const category = 'Parenting';
	const categoryDisplayTitle = 'Parenting';
	const query = FETCH_CATEGORY_OF_POSTS_QUERY;
	const data = await sanityClient.fetch(query, { category });

	return (
		<CategoryPageWrapper className='max-w-7xl mx-auto grid gap-12 my-8'>
			<FeaturedBlog
				category={category.toLocaleLowerCase()}
				displayCategory={categoryDisplayTitle}
			/>
			<BlogCardLayout data={data} />
		</CategoryPageWrapper>
	);
};

export default parentingPage;
export const revalidate = 10;
