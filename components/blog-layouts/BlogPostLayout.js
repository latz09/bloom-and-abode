import Image from 'next/image';
import Heading from '../utils/typography';
import ButtonLink from '../utils/ButtonLink';
import { urlFor } from '@/lib/imageUrlBulder';
import { formatDate } from '@/lib/formatDate';
import SocialPost from '@/app/admin/social-posts/lovely-day/page';
import ShareButtons from '../utils/ShareButtons';
import backUpImage from '@/public/images/logos/stacked.png';

const BlogPostLayout = ({ data }) => {
	const formattedDate = formatDate();
	const checkedPostCategory = data.category ==='Outdoor-Living' ? 'Outdoor Living' : data.category


	return (
		<div className='max-w-4xl mx-auto grid gap-12 pb-16 mt-5 lg:mt-12'>
			<BlogHeadiing
				title={data.title}
				date={formattedDate}
				image={data.imageUrl}
				mainImageCredit={data.mainImageCredit}
				alt={data.slug.current}
				category={checkedPostCategory}
				slug={data.slug.current}
				mainOpening={data.mainOpening}
			/>
			<BlogOpening
				mainOpening={data.mainOpening}
				subOpening={data.subOpening}
			/>
			<BlogItems items={data.items} alt={data.slug.current} />
			<Closing closing={data.closing} />
			<span className='text-center italic opacity-90'>
				This post may contain affiliate links
			</span>
		</div>
	);
};

export default BlogPostLayout;

const BlogHeadiing = ({
	title,
	date,
	image,
	category,
	alt,
	mainImageCredit,
	slug,
	mainOpening,
}) => {
	
	return (
		<div className='grid gap-4 place-items-center '>
			<div className='grid gap-4 place-items-center mx-2 '>
				<h4 className=' w-full text-center'>{category}</h4>
				<Heading title={title} />
				<span className='text-xl lg:text-2xl mb-4 w-full text-center'>
					{date}
				</span>
			</div>

			<Image src={image ? image : backUpImage} alt={alt} priority={true} width={550} height={550} />

			<div className='grid gap-4 mt-1 text-center'>
				<p className='text-sm opacity-80 mb-2'>{mainImageCredit}</p>
				{/* <div>
					<ShareButtons slug={slug} imageSrc={image}
						description={mainOpening}
					/>
				</div> */}
				<p className=' font-bold opacity-90 '>{title}</p>
			</div>
		</div>
	);
};

const BlogOpening = ({ mainOpening, subOpening }) => {
	return (
		<div className='grid gap-4  mx-3 lg:mx-0 text-center  '>
			<p className='text-lg leading-8'>{mainOpening}</p>
			<p className='text-2xl  font-bold lg:mr-4 leading-8'>{subOpening}</p>
		</div>
	);
};

const BlogItems = ({ items, alt }) => {
	return (
		<div className='grid gap-16'>
			{items.map((item, index) => (
				<div key={index}>
					<BlogItem
						title={item.title}
						index={index}
						image={item.image}
						alt={alt}
						price={item.price}
						blurb={item.blurb}
						href={item.affiliateLink}
						imageCredit={item.imageCredit}
					/>
				</div>
			))}
		</div>
	);
};

const BlogItem = ({
	title,
	index,
	image,
	price,
	blurb,
	alt,
	href,
	imageCredit,
}) => {
	return (
		<div className='py-4 border-t-2  border-primary grid place-items-center '>
			<span className='text-7xl text-primary mb-3'>{index + 1}</span>
			<p className='text-3xl lg:text-5xl mb-8 text-center lg:text-start px-3	'>
				{title}
			</p>
			<div className='my-4 grid lg:grid-cols-2 gap-8 lg:gap-16'>
				<div className="grid place-items-center">
					<a
						href={href}
						aria-label={`Learn more about ${title} now`}
						target='_blank'
						rel='noopener noreferrer'
					>
						<Image
							src={urlFor(image).url()}
							alt={alt}
							width={550}
							height={550}
							className='shadow-md lg:shadow-lg shadow-primary/50 place-self-center'
						/>
						<div className='text-sm lg:text-base text-center mt-2 opacity-70'>
							{imageCredit}
						</div>
					</a>
				</div>
				<div className='grid place-items-center gap-8'>
					<span className='text-3xl'>{price}</span>
					<p className='leading-8 lg:text-justify px-3 lg:px-0 text-center mb-4'>
						{blurb}
					</p>
					<ButtonLink title='Buy Now' href={href} external={true} />
				</div>
			</div>
		</div>
	);
};

const Closing = ({ closing }) => {
	return (
		<div className=' mx-3 lg:mx-0 text-center '>
			<p className='text-lg leading-8 font-bold'>{closing}</p>
		</div>
	);
};
