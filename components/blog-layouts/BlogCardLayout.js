import BlogCard from './BlogCard';

const BlogCardLayout = ({ data }) => {
	
	return (
		<div className='grid lg:grid-cols-3 gap-x-4 gap-y-20 max-w-5xl mx-auto  bg-dark/10 lg:bg-light '>
			{data.map((blog, index) => (
				<BlogCard
					// key={blog.id}
					key={index}
					category={blog.category}
					title={blog.title}
					image={blog.image}
				/>
			))}
			
		</div>
	);
};

export default BlogCardLayout;
