'use client';
import { PiPinterestLogoThin } from 'react-icons/pi';
import { PinterestShareButton } from 'next-share';

const ShareButtons = ({ slug, imageSrc, description }) => {
    console.log(description);
	return (
		<div className='grid place-items-center '>
			<PinterestShareButton
				url={`https://www.bloomandabode.com/${slug}`}
                media={imageSrc}
                aria-label={`Share this post on Pinterest`}
                description={description}
                title={description}
                blankTarget={true}
				className='transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-110'
			>
				<div className="p-2 bg-light text-[#C8232C] rounded-full border border-[#C8232C]/60 shadow-lg">
					<PiPinterestLogoThin className='text-3xl ' />
				</div>
			</PinterestShareButton>
		</div>
	);
};

export default ShareButtons;
