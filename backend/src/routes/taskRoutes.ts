import { Router } from "express";
import { z } from "zod";
import { requireAuth } from "../middleware/auth.js";
import { createTask, deleteTask, getTask, listTasks, updateTask } from "../services/taskService.js";

export const taskRoutes = Router();
taskRoutes.use(requireAuth);

const taskSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().max(2000).optional().default(""),
  status: z.enum(["todo", "in_progress", "done"]),
  dueDate: z.coerce.date(),
});

taskRoutes.get("/", async (req, res, next) => {
  try { res.json({ tasks: await listTasks(req.user!.id) }); } catch (error) { next(error); }
});

taskRoutes.post("/", async (req, res, next) => {
  try {
    const input = taskSchema.parse(req.body);
    res.status(201).json({ task: await createTask(req.user!.id, { ...input, dueDate: input.dueDate.toISOString() }) });
  } catch (error) { next(error); }
});

taskRoutes.get("/:id", async (req, res, next) => {
  try { res.json({ task: await getTask(req.user!.id, req.params.id) }); } catch (error) { next(error); }
});

taskRoutes.patch("/:id", async (req, res, next) => {
  try {
    const input = taskSchema.partial().parse(req.body);
    const { dueDate, ...fields } = input;
    const update: Partial<Parameters<typeof updateTask>[2]> = {
      ...fields,
      ...(dueDate ? { dueDate: dueDate.toISOString() } : {}),
    };
    res.json({ task: await updateTask(req.user!.id, req.params.id, update) });
  } catch (error) { next(error); }
});

taskRoutes.delete("/:id", async (req, res, next) => {
  try {
    await deleteTask(req.user!.id, req.params.id);
    res.json({ message: "Tâche supprimée" });
  } catch (error) { next(error); }
});
