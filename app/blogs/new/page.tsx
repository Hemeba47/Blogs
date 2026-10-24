"use client"

import { useActionState} from "react"
import { createBlog } from "../../actions/blogs"

const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, {error: "", title: ""})
  return (
    <div>
      <br/>
      <h2>Create a new blog</h2>
      <form action={formAction} noValidate>
        <div>
          <label>
            Title 
            <input type="text" name="title" required minLength={5} />
          </label>
        </div>
      <button type="submit">Create</button>
      {state.error && <p style={{ color: "red "}}>{state.error}</p>}
      </form>
      <br/>        
    </div>
  )
}

export default NewBlog