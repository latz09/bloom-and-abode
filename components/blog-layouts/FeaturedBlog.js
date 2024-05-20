import Image from 'next/image';
import Heading from '../utils/typography';
import ButtonLink from '../utils/ButtonLink';
import dummyImage from '@/public/images/dummy-data/dummy-blog-featured.webp';
import { urlFor } from '@/lib/imageUrlBulder';
import { FETCH_FEATURED_POST_QUERY } from '@/data/queries/FETCH_FEATURED_POST_QUERY';
import { sanityClient } from '@/lib/sanityConnection';
import Link from 'next/link';

import { formatDate } from '@/lib/formatDate';

async function getFeaturedPost(category) {
	const query = FETCH_FEATURED_POST_QUERY;
	const data = await sanityClient.fetch(query, { category });
console.log(data)
	return data;
}

const FeaturedBlog = async ({ category }) => {
	
	const featuredPost = await getFeaturedPost(category);
	const { title, date, mainOpening, subOpening, imageUrl, slug } =
		featuredPost[0].featuredPost;

	const formatedDate = formatDate()

	// console.log(featuredPost[0].featuredPost)

	return (
		<div className='max-w-7xl mx-auto grid gap-12 lg:gap-20 pb-16 '>
			<div>
				<p
					className={`${category === 'landing' ? 'hidden' : 'text-center uppercase mb-4'}`}
				>
					{category}
				</p>
				<Heading title='Featured Today' />
			</div>
			<div className=' lg:flex gap-2 place-items-center '>
				<div className='lg:w-1/2  grid place-items-center'>
					<Image
						src={urlFor(imageUrl).url()}
						alt={title}
						className='rounded-sm shadow shadow-primary/50'
						height={450}
						width={450}
						priority={true}
					/>
				</div>
				<div className='grid  gap-4  p-4 lg:w-1/2 '>
					<h1 className='text-5xl font-bold'>{title}</h1>
					<p>{formatedDate}</p>
					<p className='leading-8 text-xl'>{subOpening}</p>
					<div className=' mt-4 '>
						<ButtonLink href={`/blog/${slug.current}`} title='Read More' />
					</div>
				</div>
			</div>
		</div>
	);
};

export default FeaturedBlog;
