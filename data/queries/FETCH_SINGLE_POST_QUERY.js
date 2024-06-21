// Place this function in your FETCH_SINGLE_POST_QUERY file.
export const FETCH_SINGLE_POST_QUERY = (slug) => `
*[_type == 'blogPost' && slug.current == "${slug}"][0] {
    title,
    _id,
    category,
    mainImageCredit,
    "imageUrl": image.asset->url,
    date,
    mainOpening,
    subOpening,
    slug,
    seoSummary,
    items[]{
        title,
        image,
        price,
        blurb,
        "affiliateLink": affiliateLink,
        imageCredit,
    },
    questions,
    closing

}
`;
