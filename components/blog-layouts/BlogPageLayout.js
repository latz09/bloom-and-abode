import FeaturedBlog from './FeaturedBlog';
import { FETCH_CATEGORY_OF_POSTS_QUERY } from '@/data/queries/FETCH_CATEGORY_OF_POSTS_QUERY';
import { sanityClient } from '@/lib/sanityConnection';
import BlogCardLayout from './BlogCardLayout';

const BlogPageLayout  = async ({  category }) => {
	
	
		const query = FETCH_CATEGORY_OF_POSTS_QUERY;
		const data = await sanityClient.fetch(query, { category });

	
	return (
		<div className='py-8 grid gap-16'>
			<div className="grid gap-4">
				<p className='uppercase text-center'>{category}</p>
				<FeaturedBlog category={'Parenting'} />
			</div>
			<BlogCardLayout data={data} />
		</div>
	);
};

export default BlogPageLayout;
