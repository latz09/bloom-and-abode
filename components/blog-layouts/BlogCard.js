'use client';

import { urlFor } from '@/lib/imageUrlBulder';
import Image from 'next/image';
import Link from 'next/link';
import { FaLongArrowAltRight } from 'react-icons/fa';
import { motion } from 'framer-motion';
import backUpImage from '@/public/images/logos/stacked.png';
const BlogCard = ({
	category,
	title,
	image,
	priority,
	slug,
	
}) => {
	const checkedPostCategory = category ==='Outdoor-Living' ? 'Outdoor Living' : category
	return (
		<Link
			href={`/blog/${slug}`}
			role='link'
			aria-label={`Read more about ${title}`}
		>
			<motion.div
				className=' '
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 0.05, duration: 1 }}
			>
				<div className='grid gap-4  bg-primary pb-4 lg:pb-0 lg:bg-light '>
					<div className='relative '>
						<div>
							
								<Image
									src={image ? urlFor(image).url() : backUpImage} // This will fetch the correct URL from Sanity
									alt={title}
									className=' rounded-sm shadow shadow-primary/50 mx-auto'
									height={550}
									width={550}
									priority={priority}
								/>
							
							<div className='lg:hidden absolute -bottom-4 right-0  mr-10 text-lg  bg-dark/70 rounded-full text-light p-3 shadow-lg shadow-dark/30 z-40'>
								<FaLongArrowAltRight />
							</div>
							
						</div>
					</div>
					<div className='grid gap-2 bg-primary lg:bg-light pb-6 lg:pb-0'>
						<category className='mx-4 lg:mx-0 font-bold tracking-wider uppercase'>
							{checkedPostCategory}
						</category>
						<h2 className='font-semibold text-xl mx-6 lg:mx-0'>{title}</h2>
					</div>
				</div>
			</motion.div>
		</Link>
	);
};

export default BlogCard;
