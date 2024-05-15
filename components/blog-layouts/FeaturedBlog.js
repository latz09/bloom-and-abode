import Image from 'next/image';
import Heading from '../utils/typography';
import ButtonLink from '../utils/ButtonLink';
import dummyImage from '@/public/images/dummy-data/dummy-blog-featured.webp';
import { urlFor } from '@/lib/imageUrlBulder';
import { FETCH_FEATURED_POST_QUERY } from '@/data/queries/FETCH_FEATURED_POST_QUERY';
import { sanityClient } from '@/lib/sanityConnection';
import Link from 'next/link';

async function getFeaturedPost(category) {
	const query = FETCH_FEATURED_POST_QUERY;
	const data = await sanityClient.fetch(query, { category });

	return data;
}

const FeaturedBlog = async ({ category }) => {
	const featuredPost = await getFeaturedPost(category);
	const { title, date, mainOpening, imageUrl, slug } =
		featuredPost[0].featuredPost;

		

	return (
		
			<div className='max-w-5xl mx-auto grid gap-16 mt-24 mb-16'>
				<Heading title='Featured Today' />
				<div className=' lg:flex gap-8 place-items-center'>
					<div className='lg:w-3/5 grid place-items-center'>
						<Image
							src={urlFor(imageUrl).url()}
							alt={title}
							className='rounded-sm shadow shadow-primary/50'
							height={450}
							width={450}
						/>
					</div>
					<div className='grid  gap-4  p-4 lg:w-2/5 '>
						<h1 className='text-3xl font-bold'>{title}</h1>
						<p>{date}</p>
						<p className='leading-8'>{mainOpening}</p>
						<div className=' mt-2 '>
							<ButtonLink href={`/blog/${slug.current}`} title='Read More' />
						</div>
					</div>
				</div>
			</div>
		
	);
};

export default FeaturedBlog;
