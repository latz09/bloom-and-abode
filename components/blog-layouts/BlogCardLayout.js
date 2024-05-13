import BlogCard from './BlogCard';

const BlogCardLayout = ({ data }) => {

	return (
		<div className='grid lg:grid-cols-3 gap-x-4 gap-y-20 max-w-5xl mx-auto  '>
			{data.map((blog) => (
				<BlogCard
					key={blog.id}
					category={blog.category}
					title={blog.title}
					image={blog.image}
				/>
			))}
			<BlogCard />
		</div>
	);
};

export default BlogCardLayout;
