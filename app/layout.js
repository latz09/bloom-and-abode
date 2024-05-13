import './globals.css';
import Navbar from '../components/navigation/Navbar';
import { Playfair_Display } from 'next/font/google';
import Slogan from '@/components/utils/Slogan';
import Socials from '@/components/utils/Socials';
import Footer from '@/components/navigation/Footer';

const playfairDisplay = Playfair_Display({ subsets: ['latin'] });
const RootLayout = ({ children }) => {
	return (
		<html lang='en'>
			<body className={`${playfairDisplay.className} text-dark`}>
				<div className='sticky top-0 z-50 py-4 shadow shadow-primary/30 bg-light '>
					<Navbar />
				</div>
				<div className='hidden lg:block h-14 bg-primary'></div>
				<div className='flex justify-between items-center max-w-5xl mx-auto lg:pt-4 lg:pb-10'>
					<Slogan />
					<Socials />
				</div>
				<div>{children}</div>
				<Footer />
			</body>
		</html>
	);
};

export default RootLayout;
