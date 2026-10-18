import { pgTable, serial, text } from "drizzle-orm/pg-core"

export const notes = pgTable("blogs", {
  id: serial("id").primaryKey(),
  title: text("content").notNull(),
  author: text("author").notNull(),
  url: text("url").notNull(),
  likes: serial("likes").notNull(),
})