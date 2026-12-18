import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100, "That name is too long."),
  email: z.email("Please enter a valid email address.").max(255, "That email is too long."),
  message: z
    .string()
    .trim()
    .min(1, "Please write a message.")
    .max(4000, "Please keep the message under 4,000 characters."),
  // Hidden field a person leaves empty; bots fill it.
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
