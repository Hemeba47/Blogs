"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { addBlog, submitLike, filterBlogs } from "../../services/blogs"

export const createBlog = async (formData: FormData) => {
  const id = Number(formData.get("id"))
  const title = formData.get("title") as string
  const author= formData.get("author") as string
  const url = "https://blogs-puce-eta.vercel.app/" + `/blogs/${id}`
  const likes = 0
  await addBlog(title, author, url, likes)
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