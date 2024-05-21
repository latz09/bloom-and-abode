import { FETCH_CATEGORY_OF_POSTS_QUERY } from '@/data/queries/FETCH_CATEGORY_OF_POSTS_QUERY';
import { sanityClient } from '@/lib/sanityConnection';
import BlogCardLayout from './BlogCardLayout';

const BlogsByCategories = async ({ category, id }) => {
	const query = FETCH_CATEGORY_OF_POSTS_QUERY;
	const data = await sanityClient.fetch(query, { category });

	// Use the filter method to remove the item with the matching id
	const filteredData = data.filter((item) => item._id !== id);

	return (
		<div>
			<BlogCardLayout data={filteredData} />
		</div>
	);
};

export default BlogsByCategories;
