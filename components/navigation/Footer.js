import { navigationLinks } from '@/data/navigation/navigation-links';
import brandingLogo from '@/public/images/logos/side-by-side-transparent-large.png';
import Image from 'next/image';
import Link from 'next/link';
import Socials from '../utils/Socials';
import EmailSubscribe from '../utils/EmailSubscribe';

const Footer = () => {
	return (
		<div className='pt-12 bg-primary grid '>
			{/* <div className='mx-auto mb-16'>
				<EmailSubscribe color='dark'/>
			</div> */}
			<div className='max-w-5xl mx-auto grid gap-8 place-items-center'>
				<Branding />
				<NavLinks />
			</div>
			<div className='bg-dark text-light mt-12 lg:mt-16 grid place-items-center gap-8 pt-6 pb-4'>
				<Socials placement='footer' />
				<LegalLinks />
			</div>
		</div>
	);
};

export default Footer;

const NavLinks = () => {
	return (
		<div className='grid grid-cols-3 gap-y-6 lg:grid-cols-6 place-items-center  w-full '>
			{navigationLinks.map((link) => (
				<Link
					key={link.title}
					href={link.href}
					role='link'
					aria-label={`Go to the ${link.title} page`}
				>
					<span className='lg:text-lg font-bold hover:text-dark/70 transition duration-700'>
						{link.title}
					</span>
				</Link>
			))}
		</div>
	);
};

const Branding = () => {
	return (
		<div className='flex items-center gap-2'>
			<Link href='/' role='link' aria-label={`Go to the home page`}>
				<Image
					src={brandingLogo}
					alt='logo'
					className='lg:w-2/3 px-2 lg:mx-auto'
				/>
			</Link>
		</div>
	);
};

const LegalLinks = () => {
	return (
		<div className='grid place-items-center gap-4 md:gap-8 md:flex md:items-center '>
			<Link
				href='/legal/privacy-policy'
				role='link'
				aria-label={`Go to the Privacy Policy page`}
			>
				<span className='text-sm lg:text-base tracking-wider text-light/70 hover:text-light transition duration-700 p-2 lg:p-4 '>
					Privacy Policy
				</span>
			</Link>
			<Link
				href='/legal/terms-and-conditions'
				role='link'
				aria-label={`Go to the Terms and Conditions page`}
			>
				<span className='text-sm lg:text-base tracking-wider text-light/70 hover:text-light transition duration-700 p-2 lg:p-4 '>
					Terms and Conditions
				</span>
			</Link>
		</div>
	);
};
