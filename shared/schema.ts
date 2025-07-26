import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  lookingFor: text("looking_for").notNull(),
  message: text("message"),
  agentPreference: text("agent_preference"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).pick({
  firstName: true,
  lastName: true,
  email: true,
  phone: true,
  lookingFor: true,
  message: true,
  agentPreference: true,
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
