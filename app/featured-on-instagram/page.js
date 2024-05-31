import AnimateUp from '@/components/utils/animations/AnimateUp';
import Heading, {
	AboutHeading,
	FeaturedHeading,
} from '@/components/utils/typography';
import { FETCH_INSTAGRAM_FEATURED_QUERY } from '@/data/queries/FETCH_INSTAGRAM_FEAUTURED_QUERY';
import { sanityClient } from '@/lib/sanityConnection';
import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
	title: 'Featured On Instagram',
	description:
		'Check out our latest features on Instagram.',
};

const featuredOnInstagram = async () => {
	const query = FETCH_INSTAGRAM_FEATURED_QUERY;
	const dataAsArray = await sanityClient.fetch(query);
	const data = dataAsArray[0].posts;

	return (
		<div className='max-w-5xl mx-auto pt-12 pb-32 grid gap-24 '>
			<div>
				<Heading title='Featured on Instagram' />
			</div>
			<div className='grid lg:grid-cols-3 gap-x-16 gap-y-24 lg:gap-y-32 place-items-center '>
				{data.map((post, index) => {
					return (
						<AnimateUp key={index}>
							<div
								key={index}
								className='lg:hover:scale-95 transition duration-700 hover:shadow-md hover:shadow-dark/20  '
							>
								<a
									href={post.link}
									target='_blank'
									rel='noopener noreferrer'
									className=''
								>
									<div className=''>
										<Image
											src={post.imageUrl}
											alt={post.title}
											width={500}
											height={500}
											className=''
											quality={100}
										/>
										<div className=' '>
											<h2 className='text-dark text-xl bg-light font-bold text-center py-8 lg:py-4 '>
												{post.title}
											</h2>
										</div>
									</div>
								</a>
							</div>
						</AnimateUp>
					);
				})}
			</div>
		</div>
	);
};

export default featuredOnInstagram;
export const revalidate = 10;
