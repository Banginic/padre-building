import { PhotoData } from "@/features/projects/types";
import {
  pgTable,
  varchar,
  boolean,
  integer,
  jsonb,
  timestamp,
  uuid,
  text,
  unique,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  phone: varchar({ length: 255 }).notNull(),
  role: varchar({ length: 255 }).notNull().default("client"),
  password: varchar({ length: 255 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const galleries = pgTable("galleries", {
  id: uuid("id").defaultRandom().primaryKey(),
  photo: varchar({ length: 255 }).notNull(),
  photoPublicId: varchar({ length: 255 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const blogs = pgTable("blogs", {
  id: uuid("id").defaultRandom().primaryKey(),
  author: varchar("author", { length: 255 }).notNull().default(""),
  title: varchar("title", { length: 255 }).notNull().default(""), //tech, health, travel
  likes: varchar("likes", { length: 255 }).notNull().default("12k"),
  body: varchar("body", { length: 1000 }).notNull().default(""),
  slug: varchar("slug", { length: 100 }).notNull(),
  photo: varchar("photo", { length: 255 }).notNull().default(""),
  photoPublicId: varchar("photo_public_id", { length: 255 })
    .notNull()
    .default(""),
  avatar: varchar("avatar", { length: 255 }).notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const contacts = pgTable("contact_details", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projectInfo.id, { onDelete: "cascade" }),
  whatsApp: varchar("whats_app", { length: 255 }).notNull().default(""),
  email: varchar("email", { length: 255 }).notNull().default(""),
  phone: varchar("phone", { length: 255 }).notNull().default(""),
  facebook: varchar("facebook", { length: 255 }).notNull().default(""),
  instagram: varchar("instagram", { length: 255 }).notNull().default(""),
  tiktok: varchar("tiktok", { length: 255 }).notNull().default(""),
  youTube: varchar("you_tube", { length: 255 }).notNull().default(""),
  twitter: varchar("twitter", { length: 255 }).notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const projectInfo = pgTable("project_info", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectName: varchar("project_name", { length: 255 }).notNull().default(""),
  tagLine: varchar("tag_line", { length: 255 }).notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const locations = pgTable("location", {
  id: uuid("id").defaultRandom().primaryKey(),
  projectId: uuid("project_id")
    .notNull()
    .references(() => projectInfo.id, { onDelete: "cascade" }),
  country: varchar({ length: 255 }).notNull().default(""),
  state: varchar({ length: 255 }).notNull().default(""),
  city: varchar({ length: 255 }).notNull().default(""),
  address: varchar({ length: 255 }).notNull().default(""),
  currency: varchar({ length: 255 }).notNull().default("USD"),
  language: varchar({ length: 255 })
    .notNull()
    .default("English (United States)"),
  mapPin: jsonb("map_pin").notNull().default({ lat: "", lgn: "" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const messages = pgTable("messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 25 }).notNull(),
  email: varchar("email", { length: 30 }).notNull(),
  phone: varchar("phone", { length: 15 }).notNull(),
  subject: varchar("subject", { length: 50 }).notNull(),
  body: varchar("body", { length: 500 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const testimonials = pgTable("testimonials", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 25 }).notNull(),
  body: varchar("body", { length: 500 }).notNull(),
  projectName: varchar("project_name", { length: 50 }).notNull(),
  rating: integer("rating").notNull().default(5),
  photoPublicId: varchar("photoPublicId", { length: 255 })
    .notNull()
    .default(""),
  isVerified: boolean("is_verified").notNull().default(true),
  photo: varchar("photo", { length: 250 }).notNull().default(""),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});



export const productCategories = pgTable("product_categories", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description"),
  category: uuid("product_category").references(() => productCategories.id, {
    onDelete: "set null",
  }),
  price: integer("price"), // Store price in XAF
  photo: text("photo").notNull(),
  photoPublicId: text("photo_public_id").notNull(),
  inStock: boolean("in_stock").default(true).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});


export const employees = pgTable("employees", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull(),
  phone: varchar({ length: 255 }).notNull(),
  position: varchar({ length: 255 }).notNull(),
  qualification: varchar({ length: 255 }).notNull(),
  photo: varchar({ length: 255 }).notNull(),
  photoPublicId: varchar({ length: 255 }).notNull(),
  bio: varchar({ length: 500 }).notNull(),
  isActive: boolean().notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const news = pgTable("news", {
  id: uuid("id").defaultRandom().primaryKey(),
  subject: varchar({ length: 255 }).notNull(),
  body: varchar({ length: 500 }).notNull(),
  isActive: boolean().notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: varchar("slug", { length: 100 }).notNull(),
  projectName: varchar("project_name", { length: 100 }).notNull(),
  description: varchar("description", { length: 1000 }).notNull(),
  photos: jsonb("photos").$type<PhotoData[]>().notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const partners = pgTable("partners", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull().unique(),
  photo: varchar({ length: 255 }).notNull(),
  photoPublicId: varchar({ length: 255 }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});