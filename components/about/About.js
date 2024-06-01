import ButtonLink from '../utils/ButtonLink';
import Socials from '../utils/Socials';
import { AboutHeading, FeaturedHeading } from '../utils/typography';

const About = () => {
	return (
		<div className='grid gap-2 lg:gap-4 mx-2 place-items-center '>
			<div className='mb-4'>
				<Socials placement='footer' />
			</div>
			<AboutHeading title="Hi, I'm Emily" />
			<FeaturedHeading title='Welcome to Bloom & Abode,' />
			<p className='text-lg lg:text-xl text-center leading-8 lg:leading-10 max-w-3xl mx-auto px-3'>
				{`where I curate the best home and garden products so you don't have to. As
				a thirty-something mom of two, I understand the importance of finding
				products that simplify and bring joy to your everyday life. Join me as I
				share my favorite finds and tips to cultivate a beautiful and effortless
				living space, indoors and out.`}
			</p>
			<div className="mt-4">
			<ButtonLink href='/featured-on-instagram' title='View My Store ' role='link'
					aria-label={`Go to the view my store page`} /></div>
		</div>
	);
};

export default About;

// Hi, I'm Emily. Welcome to Bloom & Abode, where I curate the best home and garden products so you don't have to. As a thirty-something mom of two, I understand the importance of finding products that simplify and bring joy to your everyday life. Join me as I share my favorite finds and tips to cultivate a beautiful and effortless living space, indoors and out.
