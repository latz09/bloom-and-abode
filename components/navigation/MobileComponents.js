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
			className='fixed inset-0 bg-light flex flex-col justify-evenly'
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
				<BottomHalf />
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
		<div className='grid gap-7 pb-8 '>
			<div className='   text-center tracking-wider opacity-80 uppercase '>
				Shop By Category
			</div>
			<div className='grid grid-cols-2 gap-x-4 gap-y-8 px-8 place-items-center  py-4'>
				{navigationLinks.slice(0, 6).map((link, index) => (
					<div key={index} className='col-span-1'>
						<Link href={link.href} passHref>
							<span className='text-lg tracking-widest' onClick={closeMenu}>
								{link.title}
							</span>
						</Link>
					</div>
				))}
			</div>
			<div className='place-self-center  '>
				<EmailSubscribe />
			</div>
		</div>
	);
};

const BottomHalf = () => {
	return (
		<div className='flex flex-col place-items-center pt-8'>
			<Socials placement='footer' />

			<div className="grid place-items-center mt-12">
				<Logo logoType='house' />
				<Logo />
			</div>
		</div>
	);
};

const EmailSubscribe = ({ color }) => {
	const [email, setEmail] = useState('');

	const handleSubmit = (event) => {
		event.preventDefault();
		// Here you would typically handle the email submission,
		// such as sending it to a server or an API endpoint.
		console.log('Subscribed with:', email);
		// Reset the input after submit
		setEmail('');
	};

	return (
		<form onSubmit={handleSubmit} className='flex items-center space-x-6'>
			<input
				type='email'
				placeholder='Enter your email'
				className={`${color === 'dark' ? 'text-dark border-dark/40 bg-light focus:outline-none focus:border-dark/50 focus:bg-primary' : ' bg-primary text-dark  hover:bg-light'} px-4 py-2 border' font-bold`}
				value={email}
				onChange={(e) => setEmail(e.target.value)}
				required
			/>

			<button
				type='submit'
				className={`${color === 'dark' ? 'bg-dark text-light' : ' bg-primary text-dark font-bold hover:bg-light'} px-4 py-2 shadow-lg`}
			>
				Subscribe Now
			</button>
		</form>
	);
};

export default EmailSubscribe;
