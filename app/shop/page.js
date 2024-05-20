'use client';

import Heading from '@/components/utils/typography';
import { motion } from 'framer-motion';
const Shop = () => {
	return (
		<motion.div className='h-[60vh] grid place-items-center mx-2'
      initial = {{opacity: 0, scale: 0.5}}
        animate = {{opacity: 1, scale: 1}}
        exit = {{opacity: 0}}
        transition = {{duration: 3}}

        
        >
			<Heading title='COMING SOON' />
		</motion.div>
	);
};

export default Shop;
