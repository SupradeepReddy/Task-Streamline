import { z } from "zod";

export const PriorityEnum = z.enum(["high", "medium", "low"]);
export type Priority = z.infer<typeof PriorityEnum>;

export const TaskSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  dueDate: z.date().optional(),
  priority: PriorityEnum,
  completed: z.boolean().default(false),
  createdAt: z.date(),
});

export type Task = z.infer<typeof TaskSchema>;

export interface User {
  id: string;
  name: string;
  email: string;
}

export const MOCK_USER: User = {
  id: "1",
  name: "Demo User",
  email: "demo@example.com",
};
