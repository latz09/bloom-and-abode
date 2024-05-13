import { CiInstagram } from 'react-icons/ci';
import { PiPinterestLogoThin } from 'react-icons/pi';

const Socials = () => {
	return (
		<div className='flex gap-6 lg:gap-12 items-center mr-4'>
			<CiInstagram className='text-3xl lg:text-5xl ' />
			<PiPinterestLogoThin className='text-3xl lg:text-5xl' />
		</div>
	);
};

export default Socials;
