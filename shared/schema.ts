import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  goals: text("goals"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions)
  .pick({
    name: true,
    email: true,
    phone: true,
    goals: true,
  })
  .extend({
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().optional().refine(
      (phone) => {
        if (!phone || phone === "") return true; // Optional field
        // Phone regex for US format: (XXX) XXX-XXXX, XXX-XXX-XXXX, or XXXXXXXXXX
        const phoneRegex = /^(\([0-9]{3}\)\s?|[0-9]{3}[-\s]?)[0-9]{3}[-\s]?[0-9]{4}$/;
        return phoneRegex.test(phone);
      },
      {
        message: "Please enter a valid phone number (e.g., (704) 555-0123)",
      }
    ),
    website: z.string().optional(), // Honeypot field
  });

export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

// Agent data types
export interface Agent {
  id: string;
  name: string;
  title: string;
  rank: number;
  phone: string;
  email: string;
  image: string;
  description: string;
  stats: {
    volume: string;
    transactions: string;
    experience: string;
  };
  specialties: string[];
}
