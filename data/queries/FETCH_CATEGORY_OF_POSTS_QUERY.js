export const FETCH_CATEGORY_OF_POSTS_QUERY = `
*[_type == 'blogPost' && category == $category] | order(_createdAt desc) {
    title,
    category,
    "currentSlug": slug.current,
    "imageUrl": image.asset->url,
    _id
}
`
