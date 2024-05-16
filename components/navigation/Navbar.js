import Link from 'next/link';
import Logo from './Logo';
import { navigationLinks } from '@/data/navigation/navigation-links';
import { CiMenuBurger } from 'react-icons/ci';
import Slogan from '../utils/Slogan';

const Navbar = () => {
	return (
		<div className='  '>
			<div className=' bg-light'>
				<div className='block lg:hidden'>
					<MobileNav />
				</div>
				<div className='hidden lg:block  '>
					<DesktopNav />
				</div>
			</div>
			{/* <div>
				<div className='hidden lg:block h-24 bg-primary '></div>
				<Slogan />
			</div> */}
		</div>
	);
};

export default Navbar;

const MobileNav = () => {
	return (
		<div className='flex items-center justify-between'>
			<div className='flex-1'></div>{' '}
			{/* Empty div to balance the flex spacing */}
			<div className='flex-1 flex justify-center scale-150 '>
				<Logo />
			</div>
			<div className='flex-1 flex justify-end mr-8 text-4xl '>
				<CiMenuBurger />
			</div>
		</div>
	);
};

const DesktopNav = () => {
	// Splitting navigation links into two groups
	const leftLinks = navigationLinks.slice(0, 3);
	const rightLinks = navigationLinks.slice(3);

	return (
		<div className='flex gap-4 items-center justify-between w-full font-bold max-w-7xl mx-auto uppercase tracking-widest px-2 text-center'>
			<div className='flex gap-6 justify-start flex-1'>
				{leftLinks.map((link) => (
					<Link key={link.title} href={link.href} className='px-2 '>
						{link.title}
					</Link>
				))}
			</div>
			<div className='mx-auto'>
				<Logo />
			</div>
			<div className='flex gap-6 justify-end flex-1  '>
				{rightLinks.map((link) => (
					<Link key={link.title} href={link.href} className='px-2 '>
						{link.title}
					</Link>
				))}
			</div>
		</div>
	);
};
