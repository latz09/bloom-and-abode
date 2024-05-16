import { createClient } from 'next-sanity';

export const sanityClient = createClient({
    projectId:  's65sinu8',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2022-03-07', // use the latest API version you are comfortable with
    useCdn: false
});

