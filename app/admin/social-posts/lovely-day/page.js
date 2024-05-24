
import SocialPostListing from '@/components/admin/SocialPostListings';
import { FETCH_ALL_POSTS_QUERY } from '@/data/queries/FETCH_ALL_POSTS_QUERY';
import { sanityClient } from '@/lib/sanityConnection';
import Image from 'next/image';

const SocialPost = async () => {
	const query = FETCH_ALL_POSTS_QUERY;
	const data = await sanityClient.fetch(query);

	

	return (
		<div className='grid gap-2 bg-primary/80  py-[.30001rem'>
			{data.map((post, index) => {
				return (
					<SocialPostListing
						key={post.title}
						image={post.imageUrl}
						title={post.title}
                        category={post.category}
                        index={index}
					/>
				);
			})}
		</div>
	);
};

export default SocialPost;

export const revalidate = 10;
