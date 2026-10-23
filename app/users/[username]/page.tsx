import Link from "next/link"
import { notFound } from "next/navigation"
import { getUserWithBlogsByUsername } from "../../services/users"

const UserPage = async ({ params }: { params: Promise<{ username: string }> }) => {
  const { username } = await params
  
  // Haetaan käyttäjä ja blogit yhdellä Drizzle-liitoskyselyllä
  const user = await getUserWithBlogsByUsername(String(username));

  if (!user) {
    notFound()
  }
  return (
    <div>
      <h2>{user.name}</h2>
      <p>Username: {user.username}</p>
      <h3>Blogs</h3>
      <ul>
        {user.blogs.map((blog) => (
            <li key={blog.id}>
              <Link href={`/blogs/${blog.id}`}> {blog.title} - {blog.author} </Link>
              <p>{"Likes: "} {blog.likes}</p>
              <br />
            </li>
        ))}
      </ul>
    </div>
  )
}
export default UserPage