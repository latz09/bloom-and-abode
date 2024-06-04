export const FETCH_INSTAGRAM_FEATURED_QUERY = `
*[_type == "featuredOnInstagram"] {
  posts[] {
    "imageUrl": image.asset->url,
    title,
    link,
    date
  } | order(date desc)
}
`;