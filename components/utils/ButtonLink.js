import Link from 'next/link';

const ButtonLink = ({ title, href, external }) => {
	// If the link is external, render an <a> tag that opens in a new tab
	if (external) {
		return (
			<a
				href={href}
				target='_blank' // Ensures the link opens in a new tab
				rel='noopener noreferrer' // Security measure for opening links to external sites
				className='bg-dark text-light px-8 py-4 rounded-sm text-lg shadow-lg shadow-dark/40'
				aria-label={`Go to ${title}`}
			>
				<button className='w-full h-full'>{title}</button>
			</a>
		);
	}

	// If the link is not external, use the Next.js Link component
	return (
		<Link href={href} aria-label={`Go to the ${title} page`}>
			<button className='bg-dark text-light px-8 py-4 rounded-sm text-lg shadow-lg shadow-dark/40'>
				{title}
			</button>
		</Link>
	);
};

export default ButtonLink;
