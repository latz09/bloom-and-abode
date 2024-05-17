import logo1 from '@/public/images/logos/just-text.png';
import logo2 from '@/public/images/logos/side-by-side-transparent-large.png';
import Image from 'next/image';
import Link from 'next/link';

const Logo = ({logoType}) => {
	if (logoType === 'house') {
		return (
			<div>
				<Link href='/' className="">
					<Image src={logo2} alt='Side by Side logo' height={120} />
				</Link>
			</div>
		);
	} else {
		return (
			<div>
				<Link href='/'>
					<Image src={logo1} alt='Side by Side logo' />
				</Link>
			</div>
		);
	}

};

export default Logo;
