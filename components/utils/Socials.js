import { CiInstagram } from 'react-icons/ci';
import { PiPinterestLogoThin } from 'react-icons/pi';

const Socials = ({ placement }) => {
	return (
		<div
			className={`${placement === 'footer' ? 'flex gap-16 text-4xl' : 'grid gap-5 mr-5 text-3xl lg:text-5xl '}`}
		>
			<a
				href='https://www.instagram.com/bloomandabode?igsh=MTcybWZ0MXplc29kMg=='
				target='_blank'
				rel='noreferrer'
				aria-label={`Go to the instagram account of Bloom and Abode`}
			>
				<CiInstagram />
			</a>
			<a
				href='https://pin.it/6OzQynPrw'
				target='_blank'
				rel='noreferrer'
				aria-label={`Go to the pinterest account of Bloom and Abode`}
			>
				<PiPinterestLogoThin />
			</a>
		</div>
	);
};

export default Socials;
