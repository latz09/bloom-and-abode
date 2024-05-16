import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
import FeaturedBlog from '@/components/blog-layouts/FeaturedBlog';
import { sanityClient } from '@/lib/sanityConnection';
import CategoryPageWrapper from '@/components/utils/CategoryPageWrapper';

const gardenPage = async () => {
	const category = 'garden';
    const garden = [];
	// const query = FETCH_CATEGORY_OF_POSTS_QUERY;
	// const data = await sanityClient.fetch(query, { category });
	// console.log(data);
	return (
		<CategoryPageWrapper className='max-w-7xl mx-auto grid gap-12 my-8'>
			<FeaturedBlog category={category} />
			<BlogCardLayout data={garden} />
		</CategoryPageWrapper>
	);
};

export default gardenPage;
export const revalidate = 10;