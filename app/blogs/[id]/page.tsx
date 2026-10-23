import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { newLike } from "../../actions/blogs"

const blogPage = async ({ params }: { params: Promise<{ id: string}> }) => {
    const { id } = await params
    const blog  = await getBlogById(Number(id))
    
    if (!blog) {
        notFound()
    }

    return (
        <div>
           <br /> 
            <h2>{blog.title} {" - "} {blog.author} </h2>
            <p>{"Likes: "} {blog.likes}</p>
            <p>{"Blog url: "} {blog.url}</p>            
            <form action={newLike}>
                <input type="hidden" name="id" value={blog.id}/>            
                <button type="submit">
                    {blog.likes}
                    Like</button>
            </form>
        </div>
    )
}
export default blogPage