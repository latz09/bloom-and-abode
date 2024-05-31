"use client"
import { motion } from 'framer-motion';

const AnimateUp = ({children}) => {
    return (  
        <motion.div
            initial={{ y: 60, opacity: 0, scale: 0.9}}
            whileInView={{ y: 0, opacity: 1, scale: 1}}
            transition={{ duration: 1, delay: 0.1}}
        >
            {children}
        </motion.div>
    );
}
 
export default AnimateUp;