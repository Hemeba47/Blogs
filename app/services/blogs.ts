// Defining blog structure for Typescript
export interface Blog {
  id: number;
  title: string;
  author: string;
  url: string;
  likes: number;
}
// Example blogs so there is something to show at start
const blogs = [
  { id: 1, 
    title: "Plogi", 
    author: "Marjukka", 
    url: "https://blogs-me-08ad.vercel.app/blogs/1", 
    likes: 0 },
  { id: 2, 
    title: "Kehonrakennus-päiväkirjani", 
    author: "Joonatan",
    url: "https://blogs-me-08ad.vercel.app/blogs/2", 
    likes: 0 },
];
let nextId = 3

export const getBlogs = () => {
  return blogs
}

export const addBlog = async (title: string, author: string, url: string, likes: number): Promise<Blog> => {
  const newBlog: Blog = {
    id: blogs.length > 0 ? Math.max(...blogs.map(b => b.id)) + 1 : 1,
    title,
    author,
    url,
    likes,
  };
  blogs.push({id: nextId++, title, author, url, likes});
  return newBlog;
};

export const getBlogById = (id: number) => {
 return blogs.find((blog) => blog.id === id)
} 

export const submitLike = (id: number) => {
 const blog = blogs.find((blog) => blog.id === id);
  if (blog) {
    blog.likes++
  }
};

export const mostLikedFirst = (): Blog[] => { 
  // Sort by the likes parameter in descending order
  blogs.sort((a, b) => b.likes - a.likes);
  return blogs
};

// Filtering of blogs by title (not case-insensitive)
export const filterBlogs = (searchParams: string) => {
  const searchTermLowerCase = searchParams.toLowerCase();
  const filteredBlogs = blogs.filter(blog => 
    blog.title.toLowerCase().includes(searchTermLowerCase)
  );
  console.log (filteredBlogs);
  return filteredBlogs;
};