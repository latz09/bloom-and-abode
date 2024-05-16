'use client';
import { motion } from 'framer-motion';

const CategoryPageWrapper = ({ children }) => {
	return (
		<motion.div className='max-w-7xl mx-auto grid gap-12 pt-8 lg:pb-24'
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.8 }}
		>
			{children}
		</motion.div>
	);
};

export default CategoryPageWrapper;
