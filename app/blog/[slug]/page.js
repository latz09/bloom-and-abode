import Head from 'next/head';
import { sanityClient } from '@/lib/sanityConnection';
import { FETCH_SINGLE_POST_QUERY } from '@/data/queries/FETCH_SINGLE_POST_QUERY';
import { FETCH_ALL_POSTS_QUERY } from '@/data/queries/FETCH_ALL_POSTS_QUERY';
import BlogPostLayout from '@/components/blog-layouts/BlogPostLayout';
import BlogPostWrapper from '@/components/utils/BlogPostWrapper';
import PostHead from '@/components/utils/PostHead';

export async function generateStaticParams() {
	const query = FETCH_ALL_POSTS_QUERY;
	const posts = await sanityClient.fetch(query);

	return posts.map(({slug}) => slug )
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

	
	return (
		<>
			<PostHead
				title={post.title}
				summary={post.seoSummary}
				image={post.imageUrl}
				slug={slug.current}
			/>
			<BlogPostWrapper>
				<BlogPostLayout data={post} />
			</BlogPostWrapper>
		</>
	);
}

export const revalidate = 10;
