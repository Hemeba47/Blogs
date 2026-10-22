import { eq, sql } from "drizzle-orm";
import { db } from "../../db"
import { users, blogs } from "../../db/schema"

export const getUsers = async () => {
  return db.query.users.findMany()
}



export const getUsernameWithBlogs = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
    with: { blogs: true },
  })
}



export const getNotesByUserId = async (userId: number) => {
  return db.select().from(blogs).where(eq(blogs.userId, userId))
}

export const addBlog = async (title: string, author: string, likes: number) => {
  //väliaikainen random käyttäjänvalinta
  const user = await db.query.users.findFirst({ orderBy: sql`RANDOM` })
   if (!user) {throw new Error("No users found in the database to assign the blog to.")};
  // 1. Tallennetaan blogi antamalla url-kentälle väliaikainen arvo,
  // jotta .notNull() -rajoitus ei aiheuta virhettä.
  const [newBlog] = await db
    .insert(blogs)
    .values({
      title: title,
      author: author,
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