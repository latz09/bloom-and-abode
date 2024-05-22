import { Analytics } from '@vercel/analytics/react';
import './globals.css';
import Navbar from '../components/navigation/Navbar';
import { Playfair_Display } from 'next/font/google';
import Slogan from '@/components/utils/Slogan';
import Socials from '@/components/utils/Socials';
import Footer from '@/components/navigation/Footer';

const playfairDisplay = Playfair_Display({ subsets: ['latin'] });

export const metadata = {
	metadataBase: new URL('https://www.bloomandabode.com'),
	title: {
		default: 'Bloom and Abode - Home, Garden, & Beyond',
		template: `%s | Bloom and Abode`,
	},
	description:
		'Discover the best in home and garden with Bloom & Abode! Join a savvy mom of two as she shares expertly curated products and tips for creating a beatuiful, effortless living space.  Whether your are looking to simplify your indoor or enhance your outdoor, we have you covered',
	twitter: {
		card: 'summary_large_image',
	},
};

const RootLayout = ({ children }) => {
	return (
		<html lang='en'>
			<body className={`${playfairDisplay.className} text-dark`}>
				<div className='sticky top-0 z-50 py-4 shadow shadow-primary/30 bg-light '>
					<Navbar />
				</div>
				<div className='hidden lg:block h-14 bg-primary'></div>

				<div>{children}</div>
				<Analytics />
				<Footer />
			</body>
		</html>
	);
};

export default RootLayout;
