import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
import FeaturedBlog from '@/components/blog-layouts/FeaturedBlog';
import { sanityClient } from '@/lib/sanityConnection';
import { FETCH_CATEGORY_OF_POSTS_QUERY } from '@/data/queries/FETCH_CATEGORY_OF_POSTS_QUERY';

import CategoryPageWrapper from '@/components/utils/CategoryPageWrapper';

const gardenPage = async () => {
	const category = 'Garden';
	const query = `*[_type == 'blogPost' && category == $category] | order(_createdAt desc) {
		title,
		category,
		"currentSlug": slug.current,
		"imageUrl": image.asset->url,
		_id
	}`
	const data = await sanityClient.fetch(query, { category });
	console.log(data)
	return (
		<CategoryPageWrapper className='max-w-7xl mx-auto grid gap-12 my-8'>
			<FeaturedBlog category={category.toLowerCase()} />
			<BlogCardLayout data={data} />
		</CategoryPageWrapper>
	);
};

export default gardenPage;
export const revalidate = 10;