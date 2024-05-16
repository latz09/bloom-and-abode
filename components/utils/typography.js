"use client"

import { motion } from 'framer-motion';

const Heading = ({ title }) => {
	return (
		<h1
			
			className='text-5xl leading-[3.2rem] lg:text-6xl font-bold uppercase text-center'
		>
			{title}
		</h1>
	);
};

export default Heading;

export const FeaturedHeading = ({ title }) => {
	return (
		<h2 className='text-3xl leading-[3rem] lg:text-4xl font-sembold uppercase text-center'>
			{title}
		</h2>
	);
};
export const AboutHeading = ({ title }) => {
	return (
		<h2 className='text-3xl leading-[3rem] lg:text-4xl font-semibold uppercase text-center'>
			{title}
		</h2>
	);
};
