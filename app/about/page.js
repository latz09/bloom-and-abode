import About from '@/components/about/About';
import RecentFaveBlogs from '@/components/blog-layouts/RecentFaveBlogs';
import EmailSubscribe from '@/components/navigation/MobileComponents';
import ButtonLink from '@/components/utils/ButtonLink';
import CategoryPageWrapper from '@/components/utils/CategoryPageWrapper';
import Socials from '@/components/utils/Socials';

const AboutPage = async () => {
	return (
		<CategoryPageWrapper>
			<div className='pt-8   grid gap-16 lg:gap-24 place-items-center'>
				<div className='grid place-items-center gap-10'>
					<About />

					<ButtonLink href='/' title='View My Store' />
				</div>
				<RecentFaveBlogs />
				
			</div>
		</CategoryPageWrapper>
	);
};

export default AboutPage;
