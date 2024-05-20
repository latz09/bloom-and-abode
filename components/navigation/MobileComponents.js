'use client';

import Link from 'next/link';
import Logo from './Logo';
import { navigationLinks } from '@/data/navigation/navigation-links';
import { CiMenuBurger } from 'react-icons/ci';
import { AiOutlineClose } from 'react-icons/ai';
import Slogan from '../utils/Slogan';
import React, { useState, useEffect } from 'react';
import Socials from '../utils/Socials';
import { motion, AnimatePresence } from 'framer-motion';
import EmailSubscribe from '../utils/EmailSubscribe';

export const NavbarHead = ({ toggleMenu }) => {
	return (
		<div className='flex items-center justify-between'>
			<div className='flex-1'></div>{' '}
			{/* Empty div to balance the flex spacing */}
			<div className='flex-1 flex justify-center scale-150'>
				<Logo />
			</div>
			<div className='flex-1 flex justify-end mr-8 text-4xl'>
				<CiMenuBurger onClick={toggleMenu} />
			</div>
		</div>
	);
};

export const MenuModal = ({ closeMenu }) => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ duration: 0.8 }}
			className='fixed inset-0 bg-light flex flex-col justify-evenly z-50'
		>
			<CloseModalButton closeMenu={closeMenu} />

			<motion.div
				initial={{ x: '-100%' }}
				animate={{ x: 0 }}
				transition={{ duration: 0.5 }}
				className='flex-1 flex flex-col gap-4 justify-center bg-dark text-primary shadow-lg shadow-light/40 z-10 '
			>
				<TopHalf closeMenu={closeMenu} />
			</motion.div>
			<motion.div
				initial={{ x: '100%' }}
				animate={{ x: 0 }}
				transition={{ duration: 0.5 }}
				className='py-6 flex justify-center items-center bg-primary '
			>
				<BottomHalf closeMenu={closeMenu} />
			</motion.div>
		</motion.div>
	);
};

const CloseModalButton = ({ closeMenu }) => {
	return (
		<button
			className='absolute top-5 right-5 text-4xl text-primary/60 z-20'
			onClick={closeMenu}
		>
			<AiOutlineClose /> {/* Icon for the close button */}
		</button>
	);
};

const TopHalf = ({ closeMenu }) => {
	return (
		<div className='grid gap-16'>
			<NavLinks closeMenu={closeMenu} />
			<div className='place-self-center'>
				<Socials placement='footer' />
			</div>
		</div>
	);
};

const BottomHalf = ({ closeMenu }) => {
	return (
		<div className='flex flex-col place-items-center gap-12 py-8'>
			{/* <EmailSubscribe /> */}

			<div className='grid place-items-center ' onClick={closeMenu}>
				<Logo logoType='house' />
			</div>
		</div>
	);
};

const NavLinks = ({ closeMenu }) => {
	return (
		<div
			className='grid grid-cols-2 gap-y-7  place-items-center  w-full '
			onClick={closeMenu}
		>
			{navigationLinks.map((link) => (
				<Link
					key={link.title}
					href={link.href}
					role='link'
					aria-label={`Go to the ${link.title} category`}
				>
					<span className='text-lg font-bold hover:text-dark/70 transition duration-700 tracking-wider'>
						{link.title}
					</span>
				</Link>
			))}
		</div>
	);
};
