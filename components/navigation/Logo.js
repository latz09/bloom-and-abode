import logo from '@/public/images/logos/just-text.png';
import Image from 'next/image';
import Link from 'next/link';

const Logo = () => {
	return (
		<div>
			<Link href='/'>
				<Image src={logo} alt='Side by Side logo' />
			</Link>
		</div>
	);
};

export default Logo;
