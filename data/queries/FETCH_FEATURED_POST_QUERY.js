export const FETCH_FEATURED_POST_QUERY = `
*[_type == "featuredBlogPost" && category == $category]{
    "category": category,
    "featuredPost": selectedPost->{
      title,
      date,
      "imageUrl": image.asset->url,
      slug
    }
  }
`;
