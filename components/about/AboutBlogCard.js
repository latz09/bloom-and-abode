import Link from 'next/link';
import Image from 'next/image';
import { FaLongArrowAltRight } from 'react-icons/fa';
import { urlFor } from '@/lib/imageUrlBulder';

const AboutBlogCard = ({ category, title, image, id, priority, slug }) => {
	// console.log(image)
	return (
		<Link href={`/blog/${slug}`}>
			<div
				className=' '
				initial={{ opacity: 0 }}
				whileInView={{ opacity: 1 }}
				transition={{ delay: 0.05, duration: 1 }}
			>
				
				<div className='grid gap-4  bg-light pb-4 lg:pb-0  '>
					<div className='relative '>
						<div>
							{image && (
								<Image
									src={urlFor(image).url()} // This will fetch the correct URL from Sanity
									alt={title}
									className='rounded-sm shadow shadow-primary/50 mx-auto'
									height={550}
									width={550}
									priority={priority}
								/>
							)}
							<div className='lg:hidden absolute -bottom-4 right-0  mr-10 text-lg  bg-dark/70 rounded-full text-light p-3 shadow-lg shadow-dark/30'>
								<FaLongArrowAltRight />
							</div>
						</div>
					</div>
					<div className='grid gap-2   pb-6 lg:pb-0'>
						<p className='mx-4 lg:mx-0 font-bold tracking-wider uppercase'>
							{category}
						</p>
						<h3 className='font-semibold text-xl mx-6 lg:mx-0'>{title}</h3>
					</div>
				</div>
			</div>
		</Link>
	);
};

export default AboutBlogCard;
