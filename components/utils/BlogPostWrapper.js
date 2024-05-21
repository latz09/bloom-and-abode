'use client';
import { motion } from 'framer-motion';

const BlogPostWrapper = ({ children }) => {
	return (
		<motion.div className='max-w-7xl mx-auto grid gap-12 pt-8 lg:pb-16'
			initial={{ opacity: 0, y:30 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.8 }}
		>
			{children}
		</motion.div>
	);
};

export default BlogPostWrapper;
