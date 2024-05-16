export const FETCH_RECENT_FAVE_POSTS_QUERY = `
*[_type == "recentFaveBlogPosts"]{
    selectedPosts[]->{
      title,
      category,
      date,
      subOpening,
      mainOpening,
      "imageUrl": image.asset->url,
      "currentSlug":slug.current,
    }
  }
`;


