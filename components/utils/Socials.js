import { CiInstagram } from 'react-icons/ci';
import { PiPinterestLogoThin } from 'react-icons/pi';

const Socials = () => {
	return (
		<div className='grid gap-5 mr-5'>
			<CiInstagram className='text-3xl lg:text-5xl ' />
			<PiPinterestLogoThin className='text-3xl lg:text-5xl' />
		</div>
	);
};

export default Socials;
