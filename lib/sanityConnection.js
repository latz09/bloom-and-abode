import { createClient } from 'next-sanity';

export const sanityClient = createClient({
	projectId: 's65sinu8',
	dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
	apiVersion: '2022-03-07',
	useCdn: false,
	token: process.env.SANITY_API_TOKEN, // Include the token here
});
