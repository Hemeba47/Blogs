import { desc, eq, ilike, sql} from "drizzle-orm";
import { db } from "@/db"
import { blogs, users } from "@/db/schema"
import { getCurrentUser } from "./session"


//export const mosttLikedFirst = (): Blog[] => { 
  // Sort by the likes parameter in descending order
  //blogs.sort((a, b) => b.likes - a.likes);
  //return blogs
//};

// Filtering of blogs by title (not case-insensitive)
export const filterBlogs = async (searchParams: string) => {
  const filteredBlogs = db.query.blogs.findMany({
  where: ilike(blogs.title, `%${searchParams}%`),
  orderBy: [
      desc(blogs.likes)
    ],
  })
  console.log (filteredBlogs);
  return filteredBlogs;
};

export const getBlogs = async (searchParams?: string) => {
  if (searchParams) {
    return filterBlogs(searchParams)
  }
  return db.query.blogs.findMany({
    orderBy: [
      desc(blogs.likes)
    ],
})
};



export const addBlog = async (title: string, likes: number) => {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error("Not logged in")
  }
  // 1. Tallennetaan blogi antamalla url-kentälle väliaikainen arvo,
  // jotta .notNull() -rajoitus ei aiheuta virhettä.
  const [newBlog] = await db
    .insert(blogs)
    .values({
      title: title,
      author: user.name,
      url: "",
      likes: likes,
      userId: user.id
    })
    .returning({ id: blogs.id });

  // 2. Muodostetaan lopullinen URL-osoite luodun ID:n avulla
  const blogUrl = "https://blogs-puce-eta.vercel.app/" + `/blogs/${blogs.id}` ;

  // 3. Päivitetään väliaikaisen url-osoitteen tilalle oikea osoite
  const [updatedBlog] = await db
    .update(blogs)
    .set({ url: blogUrl })
    .where(eq(blogs.id, newBlog.id))
    .returning();

  return updatedBlog;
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
     .set({
      likes: sql`${blog.likes} + 1`,
      })
     .where(eq(blogs.id, id))
  }
};