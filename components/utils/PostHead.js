import Head from 'next/head';

const PostHead = ({ title, summary, image, slug }) => {
	return (
		<Head>
			<title>{title}</title>
			<meta
				name='description'
				content={summary || 'Fallback description if summary is missing.'}
			/>
			<meta property='og:title' content={title} />
			<meta property='og:description' content={summary} />
			<meta property='og:image' content={image} />
			<meta
				property='og:url'
				content={`https://www.bloomandabode.com/blog/${slug}`}
			/>
			<link rel='canonical' href={`https://www.bloomandabode.com/blog/${slug}`} />
			<meta name='twitter:card' content='summary_large_image' />
			<meta name='twitter:title' content={title} />
			<meta name='twitter:description' content={summary} />
			<meta name='twitter:image' content={image} />
			<meta property='og:type' content='article' />
			<meta property='og:locale' content='en_US' />
			<meta charSet='utf-8' />
			<meta name='viewport' content='width=device-width, initial-scale=1' />
            <meta name="robots" content="index, follow" />
		</Head>
	);
};

export default PostHead;
