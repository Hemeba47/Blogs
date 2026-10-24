"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { addBlog, submitLike, filterBlogs } from "../services/blogs"
import { auth } from "@/auth"

export const createBlog = async (
  prevState: { error: string; title?: string },
  formData: FormData) => {
  const session = await auth()
  if (!session) {
    redirect("/login")
  }
  //const id = Number(formData.get("id"))
  const title = formData.get("title") as string
  
  if (!title || title.length < 5) {
    return { 
      error: "Blog title must be at least 5 characters long",
      title: title // Lähetetään kirjoitettu arvo takaisin lomakkeelle
    }
  }
  const likes = 0
  await addBlog(title, likes)
  revalidatePath("/blogs")
  redirect("/blogs")
}

export const newLike = async (formData: FormData) => {
  const id = Number(formData.get("id"))
  const likes = Number(formData.get("likes"))
  //const title = formData.get("title") as string
  //const author = formData.get("author") as string
  //const url = formData.get("url") as string
  await submitLike(id, likes)
  revalidatePath(`/blogs/${id}`)
  revalidatePath("/blogs/")
}

export const searchBlogs = async (formData: FormData) => {
    const searchParams = String(formData.get("title"))
    console.log("waiting filterng")
    await filterBlogs(searchParams)
    revalidatePath('/blogs')
    redirect(`/blogs?filter=${encodeURIComponent(searchParams)}`);
}