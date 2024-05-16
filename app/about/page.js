import About from '@/components/about/About';
import { sanityClient } from '@/lib/sanityConnection';
import { FETCH_ALL_POSTS_QUERY } from '@/data/queries/FETCH_ALL_POSTS_QUERY';

import AboutBlogCard from '@/components/about/AboutBlogCard';
import { FeaturedHeading } from '@/components/utils/typography';
import BlogCard from '@/components/blog-layouts/BlogCard';

const AboutPage = async () => {
	const query = FETCH_ALL_POSTS_QUERY;
	const allPosts = await sanityClient.fetch(query);

	return (
		<div className='pt-12 pb-24  grid gap-8 lg:gap-16'>
			<About />
			<FeaturedHeading title='My Recent Faves' />

			<div className='grid lg:grid-cols-3 max-w-5xl mx-auto gap-16'>
				{allPosts.map((post, index) => (
					<div key={index} className='h-full'>
						<AboutBlogCard
							title={post.title}
							date={post.date}
							image={post.image}
							category={post.category}
							mainOpening={post.mainOpening}
							subOpening={post.subOpening}
							slug={post.currentSlug}
						/>
					</div>
				))}
			</div>
		</div>
	);
};

export default AboutPage;
