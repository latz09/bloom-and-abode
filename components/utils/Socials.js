import { CiInstagram } from 'react-icons/ci';
import { PiPinterestLogoThin } from 'react-icons/pi';

const Socials = ({ placement }) => {
	return (
		<div
			className={`${placement === 'footer' ? 'flex gap-16 text-4xl' : 'grid gap-5 mr-5 text-3xl lg:text-5xl '}`}
		>
			<CiInstagram />
			<PiPinterestLogoThin />
		</div>
	);
};

export default Socials;
