import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
import FeaturedBlog from '@/components/blog-layouts/FeaturedBlog';
import { FETCH_CATEGORY_OF_POSTS_QUERY } from '@/data/queries/FETCH_CATEGORY_OF_POSTS_QUERY';
import { sanityClient } from '@/lib/sanityConnection';
import CategoryPageWrapper from '@/components/utils/CategoryPageWrapper';



export const metadata = {
	title: 'Outdoor Living',
	description: 'Outdoor living spaces, outdoor furniture, and outdoor living ideas to make the most of your outdoor space.',
};


const outdoorLivingPage = async () => {
	const category = 'Outdoor-Living';
	const categoryDisplayTitle = 'Outdoor Living';
	const query = FETCH_CATEGORY_OF_POSTS_QUERY ;
	const data = await sanityClient.fetch(query, { category });
	console.log(data)
    
	return (
		<CategoryPageWrapper className='max-w-7xl mx-auto grid gap-12 my-8'>
			<FeaturedBlog category={category.toLocaleLowerCase()} displayCategory={categoryDisplayTitle} />
			<BlogCardLayout data={data} />
		</CategoryPageWrapper>
	);
};

export default outdoorLivingPage;
export const revalidate = 10;