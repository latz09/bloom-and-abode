import Image from 'next/image';

const BlogCard = ({ category, title, image }) => {
	return (
		<div className='grid gap-4 bg-primary pb-4 lg:pb-0 lg:bg-light '>
			<Image
				src={image}
				alt={title}
				className='rounded-sm shadow shadow-primary/50  '
			/>
			<div className="grid gap-2 bg-primary lg:bg-light pb-6 lg:pb-0">
				<p className='mx-4 lg:mx-0 font-bold tracking-wider '>{category}</p>
				<h3 className='font-semibold text-xl mx-6 lg:mx-0  '>{title}</h3>
			</div>
		</div>
	);
};

export default BlogCard;
