// import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
// import BlogPostLayout from '@/components/blog-layouts/BlogPostLayout';
// import Heading from '@/components/utils/typography';
// import { dummy_Blogs } from '@/data/dummy_blogs/dummy_blogs';

import { sanityClient } from '@/lib/sanityConnection';
import { FETCH_SINGLE_POST_QUERY } from '@/data/queries/FETCH_SINGLE_POST_QUERY';
import BlogPostLayout from '@/components/blog-layouts/BlogPostLayout';

async function getSinglePost(slug) {
	const query = FETCH_SINGLE_POST_QUERY(slug);
	const data = await sanityClient.fetch(query);

	return data;
}

async function BlogPost({ params }) {
	const { slug } = params;

	const post = await getSinglePost(slug);


	return (
		<>
			<BlogPostLayout data={post} />
		</>
	);
}

export default BlogPost;
