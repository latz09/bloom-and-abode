export const FETCH_ALL_POSTS_QUERY = `
*[_type == 'blogPost'] | order(_createdAt desc) {
    title,
    category,
    "currentSlug":slug.current,
    "imageUrl": image.asset->url,
    mainImageCredit,
    id
  }
`;
