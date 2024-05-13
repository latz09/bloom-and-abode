import { navigationLinks } from '@/data/navigation/navigation-links';
import brandingLogo from '@/public/images/logos/side-by-side-transparent-large.png';
import Image from 'next/image';
import Link from 'next/link';
import Socials from '../utils/Socials';

const Footer = () => {
	return (
		<div className="py-12 bg-primary ">
			<div className='max-w-5xl mx-auto grid gap-8 place-items-center'>
				<Branding />
				<NavLinks />
                <Socials />
			</div>
		</div>
	);
};

export default Footer;

const NavLinks = () => {
	return (
		<div className='flex flex-col lg:flex-row items-cener justify-between gap-4  w-full mb-4'>
			{navigationLinks.map((link) => (
				<Link key={link.id} href={link.href}>
					<span className='lg:text-lg font-bold hover:text-dark/70 transition duration-700'>{link.title}</span>
				</Link>
			))}
		</div>
	);
};

const Branding = () => {
	return (
		<div className='flex items-center gap-2'>
			<Link href='/'>
				<Image src={brandingLogo} alt='logo' className="lg:w-2/3 px-2 lg:mx-auto" />
			</Link>
		</div>
	);
};
