'use client';

import Link from 'next/link';
import Logo from './Logo';
import { navigationLinks } from '@/data/navigation/navigation-links';
import { useState, useEffect } from 'react';

import { MenuModal, NavbarHead } from './MobileComponents';
const Navbar = () => {
	return (
		<>
			<div className=' bg-light'>
				<div className='block lg:hidden'>
					<MobileNav />
				</div>
				<div className='hidden lg:block  '>
					<DesktopNav />
				</div>
			</div>
		</>
	);
};

export default Navbar;

const MobileNav = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen);
	};

	// Close the menu when a link is clicked
	const closeMenu = () => {
		setIsMenuOpen(false);
	};

	// Handle the body scroll lock
	useEffect(() => {
		if (isMenuOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
	}, [isMenuOpen]);

	return (
		<div className='relative'>
			<NavbarHead toggleMenu={toggleMenu} />
			{isMenuOpen && <MenuModal closeMenu={closeMenu} />}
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
					<Link
						key={link.title}
						href={link.href}
						role='link'
						aria-label={`Go to the ${link.title} category`}
						className='px-2 '
					>
						{link.title}
					</Link>
				))}
			</div>
			<div className='mx-auto'>
				<Logo />
			</div>
			<div className='flex gap-6 justify-end flex-1  '>
				{rightLinks.map((link) => (
					<Link
						key={link.title}
						href={link.href}
						role='link'
						aria-label={`Go to the ${link.title} category`}
						className='px-2 '
					>
						{link.title}
					</Link>
				))}
			</div>
		</div>
	);
};
