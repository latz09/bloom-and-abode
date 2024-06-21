import { sanityClient } from '@/lib/sanityConnection';
import { FETCH_SINGLE_POST_QUERY } from '@/data/queries/FETCH_SINGLE_POST_QUERY';
import { FETCH_ALL_POSTS_QUERY } from '@/data/queries/FETCH_ALL_POSTS_QUERY';
// import { generateFAQSchema } from '@/lib/generateSchemaMarkup';
import BlogPostLayout from '@/components/blog-layouts/BlogPostLayout';
import BlogPostWrapper from '@/components/utils/BlogPostWrapper';
import BlogsByCategories from '@/components/blog-layouts/BlogsByCategory';

export async function generateStaticParams() {
	const query = FETCH_ALL_POSTS_QUERY;
	const posts = await sanityClient.fetch(query);

	return posts.map(({ slug }) => slug);
}

export async function generateMetadata({ params }) {
	const { slug } = params; // Params are automatically provided by the App Router

	const query = FETCH_SINGLE_POST_QUERY(slug);
	const post = await sanityClient.fetch(query);

	return {
		title: post.title,
		description: post.seoSummary,
		openGraph: {
			images: [
				{
					url: post.imageUrl,
					alt: post.title,
				},
			],
		},
	};
}

export default async function BlogPost({ params }) {
	const { slug } = params; // Params are automatically provided by the App Router

	const query = FETCH_SINGLE_POST_QUERY(slug);
	const post = await sanityClient.fetch(query);
	

	// let faqSchema = null;
	// if (post.questions && post.questions.length > 0) {
	// 	faqSchema = generateFAQSchema(post.questions);
	// }

	return (
		<>
			<BlogPostWrapper>
				<BlogPostLayout data={post} />
				<BlogsByCategories category={post.category} id={post._id} />
			</BlogPostWrapper>
			{/* {
				post.questions !== null ? (
					<script
						type='application/ld+json'
						dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
					/>
				) : null
			} */}
			
		</>
	);
}

export const revalidate = 10;
