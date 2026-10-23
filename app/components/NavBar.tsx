"use client"
//import type { Metadata } from "next";
//import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"

export default function NavBar(){
    const { data: session} = useSession()

  return (
    <nav>
        <Link href="/">home</Link>
        {" | "}
        <Link href="/blogs">blogs</Link>
        {" | "}
        <Link href="/users">users</Link>
        {" | "}
        {session ? (
          <>
            <Link href="/blogs/new">create new blog</Link>
            {" | "}
            <em>{session.user?.name} logged in</em>{" "}
            <button onClick={() => signOut()}>logout</button>
          </>
        ) : (
          <>
          <Link href="/login">login</Link>
          {" | "}
          <Link href="/register">register</Link>
          </>
        )}
    </nav>
  )
}