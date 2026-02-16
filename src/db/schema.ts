import { pgTable, uuid, text, timestamp, pgEnum } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum("role", ["CUSTOMER", "PRO", "ADMIN"]);

export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey(), 
  role: roleEnum("role").notNull().default("CUSTOMER"),
  name: text("name"),
  phone: text("phone").unique(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
