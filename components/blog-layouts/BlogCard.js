import Image from 'next/image';

const BlogCard = ({ category, title, image }) => {
	return (
		<div className='grid gap-4'>
			<Image
				src={image}
				alt={title}
				className='rounded-sm shadow shadow-primary/50  '
			/>
			<p className="mx-4 lg:mx-0 font-bold tracking-wider">{category}</p>
			<h3 className="font-semibold text-xl mx-6 lg:mx-0  ">{title}</h3>
		</div>
	);
};

export default BlogCard;
