import { eq, ilike } from "drizzle-orm"
import { db } from "../../db"
import { blogs } from "../../db/schema"

// Filtering of blogs by title (not case-insensitive)
export const filterBlogs = async (searchParams: string) => {
  const filteredBlogs = await db.query.blogs.findMany({
  where: ilike(blogs.title, `%${searchParams}%`),
})
  console.log (filteredBlogs);
  return filteredBlogs;
};

export const getBlogs = async (searchParams: string) => {
  if (searchParams) {
    filterBlogs(searchParams)
  }
  return db.query.blogs.findMany()
};



export const addBlog = async (title: string, author: string, url: string, likes: number) => {
  await db.insert(blogs).values({ title, author, url, likes })
};

export const getBlogById = async (id: number) => {
 return db.query.blogs.findFirst({
  where: eq(blogs.id, id),
})
} 


export const submitLike = async (id: number, likes: number) => {
  const blog = await getBlogById(id)
  if (blog) {
    await db
     .update(blogs)
     .set({ likes: likes +1 })
     .where(eq(blogs.id, id))
  }
};

export const mostLikedFirst = async () => {
  db.query.blogs.findMany()
  return db.select().from(blogs).orderBy(blogs.likes);
};

//export const mosttLikedFirst = (): Blog[] => { 
  // Sort by the likes parameter in descending order
  //blogs.sort((a, b) => b.likes - a.likes);
  //return blogs
//};


