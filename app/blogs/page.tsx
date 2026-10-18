import Link from "next/link"
import { getBlogs, mostLikedFirst, filterBlogs} from "../services/blogs"
import { searchBlogs } from "./actions/blogs"

const Blogs = async ({ 
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  const query = await searchParams
  const filterValue = query.filter || ""
  const blogs =  filterValue ? filterBlogs(filterValue) : getBlogs();
  mostLikedFirst()

  return (
  
    <div>
      <br />
      <form action={searchBlogs}>
        <div>
          <label>
            Title 
            <input type="text"
             name="title"
             defaultValue={filterValue}
             />
          </label>
        </div>
      <button type="submit">Search by title</button>
      </form>
      <br />
      <br />
      <div>
        <h2>Blogs:</h2>
        <br />
        <ul>
          {blogs.map(blog => (
            <li key={blog.id}>
              <Link href={`/blogs/${blog.id}`}> {blog.title} - {blog.author} </Link>
              <p>{"Likes: "} {blog.likes}</p>
              <br />
          </li>
          ))}
        </ul>
      </div>
  </div>
  )
}
export default Blogs

// Add a search feature to the blogs list that allows the user to filter blogs by title. Implement the feature using URL search parameters
// and a Server Component, following the same pattern used in the notes app. The search term should be reflected in the URL
// e.g. /blogs?filter=next) so that the filtered view can be bookmarked and shared. 
// 
// Add a text input and a search button to the page.
// Submitting the form should update the URL and re-render the list with only the matching blogs: