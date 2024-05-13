import Image from 'next/image';
import Heading from '../utils/typography';
import ButtonLink from '../utils/ButtonLink';
import dummyImage from '@/public/images/dummy-data/dummy-blog-featured.webp'

const FeaturedBlog = ({ data }) => {
	const { title, image, mainOpening, date } = data;
	return (
		<div className='max-w-5xl mx-auto grid gap-16 mt-24 mb-16'>
			<Heading title='Featured Today' />
			<div className=' lg:flex gap-8 place-items-center'>
				<div className='lg:w-3/5'>
					<Image
						src={dummyImage}
						alt={title}
						className='rounded-sm shadow shadow-primary/50'
					/>
				</div>
				<div className='grid  gap-4  p-4 lg:w-2/5 '>
					<h1 className='text-3xl font-bold'>{title}</h1>
                    <p>{date}</p>
					<p className="leading-8">{mainOpening}</p>
					<div className=" mt-2 ">
						<ButtonLink href={'/'} title='Read More' />
					</div>
				</div>
			</div>
		</div>
	);
};

export default FeaturedBlog;
