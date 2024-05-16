import About from '@/components/about/About';
import RecentFaveBlogs from '@/components/blog-layouts/RecentFaveBlogs';

const AboutPage = async () => {
	return (
		<div className='pt-12 pb-24  grid gap-8 lg:gap-16'>
			<About />
			<RecentFaveBlogs />
		</div>
	);
};

export default AboutPage;
