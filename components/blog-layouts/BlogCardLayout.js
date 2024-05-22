import BlogCard from './BlogCard';

const BlogCardLayout = ({ data, priority }) => {
	
	return (
		<div className='grid lg:grid-cols-3 place-items-center gap-x-4 gap-y-20 max-w-5xl mx-auto  bg-dark/10 lg:bg-light '>
			{data.map((blog, ) => (
				<BlogCard
					key={blog.currentSlug}
					id={blog.id}
					category={blog.category}
					title={blog.title}
					image={blog.imageUrl}
					imageCredit={blog.mainImageCredit}
					priority={priority}
					slug={blog.currentSlug}
				/>
			))}
			
		</div>
	);
};

export default BlogCardLayout;

export const revalidate = 10;
