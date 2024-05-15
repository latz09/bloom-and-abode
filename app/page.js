import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
import FeaturedBlog from '@/components/blog-layouts/FeaturedBlog';
import AmazonStore from '@/components/promotions/AmazonStore';
import Heading from '@/components/utils/typography';
// import { data } from '@/data/data/data.js';
import { FETCH_ALL_POSTS_QUERY } from '@/data/queries/FETCH_ALL_POSTS_QUERY';
import { sanityClient } from '@/lib/sanityConnection';

async function getAllPosts() {
	const query = FETCH_ALL_POSTS_QUERY;
	const data = await sanityClient.fetch(query);

	return data;
}
export const revalidate = 60; // revalidate this page every 60 seconds
export default async function Home() {
	const data = await getAllPosts();
	
	return (
		<main className='grid lg:gap-16 lg:pb-24 '>
			<div className='lg:hidden text-center bg-primary py-8'>
				<Heading title='The Latest' />
			</div>
			<div className="bg-dark text-dark"></div>

			<BlogCardLayout data={data} priority={true} />
			<FeaturedBlog data={data[0]} />
			<BlogCardLayout data={data} />
			<AmazonStore />
			<div className='mt-16 mb-8'>
				<Heading title='Archive' />
			</div>
			<BlogCardLayout data={data} />
		</main>
	);
}
