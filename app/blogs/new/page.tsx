import { createBlog } from "../../actions/blogs"

const NewBlog = () => {
  return (
    <div>
      <br/>
      <h2>Create a new blog</h2>
      <form action={createBlog}>
        <div>
          <label>
            Title 
            <input type="text" name="title" required minLength={5} />
          </label>
        </div>
      <button type="submit">Create</button>
      </form>
      <br/>        
    </div>
  )
}

export default NewBlog