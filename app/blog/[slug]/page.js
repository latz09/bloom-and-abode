// import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
// import BlogPostLayout from '@/components/blog-layouts/BlogPostLayout';
// import Heading from '@/components/utils/typography';
// import { dummy_Blogs } from '@/data/dummy_blogs/dummy_blogs';

import { sanityClient } from '@/lib/sanityConnection';
import { FETCH_SINGLE_POST_QUERY } from '@/data/queries/FETCH_SINGLE_POST_QUERY';
import BlogPostLayout from '@/components/blog-layouts/BlogPostLayout';
import BlogPostWrapper from '@/components/utils/BlogPostWrapper';




export default async function BlogPost({ params }) {
	const { slug } = params; // Params are automatically provided by the App Router

	const query = FETCH_SINGLE_POST_QUERY(slug);
	const post = await sanityClient.fetch(query);

	return (
		<>
			<BlogPostWrapper>
				<BlogPostLayout data={post} />
			</BlogPostWrapper>
		</>
	);
}

export const revalidate = 10;


