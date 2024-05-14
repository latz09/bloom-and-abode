import BlogCardLayout from '@/components/blog-layouts/BlogCardLayout';
import BlogPostLayout from '@/components/blog-layouts/BlogPostLayout';
import Heading from '@/components/utils/typography';
import { dummy_Blogs } from '@/data/dummy_blogs/dummy_blogs';

export async function generateStaticParams() {
	const paths = dummy_Blogs.map((blog) => ({
		id: blog.id.toString(),
	}));

	return paths;
}

export async function generateMetadata({ params }) {
	const blog = dummy_Blogs.find((blog) => blog.id.toString() === params.id);

	if (!blog) {
		return {
			notFound: true,
		};
	}

	return {
		title: blog.title,
		description: blog.mainOpening,
	};
}

const BlogPost = ({ params }) => {
	const blog = dummy_Blogs.find((blog) => blog.id.toString() === params.id);

	if (!blog) {
		return <div>Blog post not found</div>;
	}

	return (
		<div className='grid gap-8 pb-16 lg:mb-12'>
			<BlogPostLayout data={blog} />
			<div className="grid gap-8">
                <Heading title='Related Blogs' />
				<BlogCardLayout data={dummy_Blogs.slice(0, 3)} />
			</div>
		</div>
	);
};

export default BlogPost;
