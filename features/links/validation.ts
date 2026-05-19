import { z } from "zod";
import { CATEGORIES } from "@/utils/constants";

export const linkSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(100, "Title is too long"),
  affiliate_url: z.string().trim().url("Enter a valid URL"),
  description: z.string().trim().max(300, "Description is too long").or(z.literal("")),
  image_url: z.string().trim().url("Enter a valid image URL").or(z.literal("")),
  category: z.enum(CATEGORIES, { message: "Choose a category" }),
});

export type LinkValues = z.infer<typeof linkSchema>;
