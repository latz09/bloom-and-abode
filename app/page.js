import About from '@/components/about/About';
import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
import FeaturedBlog from '@/components/blog-layouts/FeaturedBlog';
import RecentFaveBlogs from '@/components/blog-layouts/RecentFaveBlogs';
import AmazonStore from '@/components/promotions/AmazonStore';
import ButtonLink from '@/components/utils/ButtonLink';
import Slogan from '@/components/utils/Slogan';
import Socials from '@/components/utils/Socials';
import Heading from '@/components/utils/typography';
// import { data } from '@/data/data/data.js';
import { FETCH_ALL_POSTS_QUERY } from '@/data/queries/FETCH_ALL_POSTS_QUERY';

import { sanityClient } from '@/lib/sanityConnection';

async function getAllPosts() {
	const query = FETCH_ALL_POSTS_QUERY;
	const data = await sanityClient.fetch(query);

	return data;
}

export const revalidate = 10;

export default async function Home() {
	const data = await getAllPosts();

	return (
		<main>
			<div className='flex justify-between items-center max-w-5xl mx-auto lg:pt-4 lg:pb-10 w-full'>
				<Slogan />
				<Socials />
			</div>
			<div className='lg:hidden text-center bg-primary py-8'>
				<Heading title='The Latest' />
			</div>
			<div className='bg-dark text-dark'></div>
			<div className='grid gap-16 lg:gap-32 lg:pb-24'>
				<BlogCardLayout data={data} priority={true} />
				<div className='mt-12'>
					<FeaturedBlog category='landing' />
				</div>
			
				<RecentFaveBlogs needLink={true} />
				<AmazonStore />
			</div>
		</main>
	);
}
