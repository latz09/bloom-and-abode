import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
import FeaturedBlog from '@/components/blog-layouts/FeaturedBlog';
import AmazonStore from '@/components/promotions/AmazonStore';
import Slogan from '@/components/utils/Slogan';
import Socials from '@/components/utils/Socials';
import Heading from '@/components/utils/typography';
import { dummy_Blogs } from '@/data/dummy_blogs/dummy_blogs.js';

export default function Home() {
	return (
		<main className='grid lg:gap-16 lg:pb-24 '>
			<div className='lg:hidden text-center bg-primary py-8'>
				<Heading title='The Latest' />
			</div>

			<BlogCardLayout data={dummy_Blogs} priority={true} />
			<FeaturedBlog data={dummy_Blogs[0]} />
			<BlogCardLayout data={dummy_Blogs} />
			<AmazonStore />
			<div className='mt-16 mb-8'>
				<Heading title='Archive' />
			</div>
			<BlogCardLayout data={dummy_Blogs} />
		</main>
	);
}
