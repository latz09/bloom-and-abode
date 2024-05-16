'use client';
import { motion } from 'framer-motion';

const BlogPostWrapper = ({ children }) => {
	return (
		<motion.div className='max-w-7xl mx-auto grid gap-12 my-8'
			initial={{ opacity: 0, scale:1.009 }}
			animate={{ opacity: 1, scale: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.8 }}
		>
			{children}
		</motion.div>
	);
};

export default BlogPostWrapper;
