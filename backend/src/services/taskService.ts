import { Types } from "mongoose";
import { Task } from "../models/Task.js";

export async function listTasks(owner: Types.ObjectId) {
  return Task.find({ owner }).sort({ dueDate: 1, createdAt: -1 });
}

export async function createTask(owner: Types.ObjectId, input: TaskInput) {
  return Task.create({ ...input, owner });
}

export async function getTask(owner: Types.ObjectId, id: string) {
  const task = await Task.findById(id);
  if (!task) throw new Error("NOT_FOUND");
  assertOwner(task.owner, owner);
  return task;
}

export async function updateTask(owner: Types.ObjectId, id: string, input: Partial<TaskInput>) {
  const task = await Task.findById(id);
  if (!task) throw new Error("NOT_FOUND");
  assertOwner(task.owner, owner);
  Object.assign(task, input);
  return task.save();
}

export async function deleteTask(owner: Types.ObjectId, id: string) {
  const task = await Task.findById(id);
  if (!task) throw new Error("NOT_FOUND");
  assertOwner(task.owner, owner);
  await task.deleteOne();
}

function assertOwner(taskOwner: Types.ObjectId, owner: Types.ObjectId) {
  if (!taskOwner.equals(owner)) throw new Error("FORBIDDEN");
}

export interface TaskInput {
  title: string;
  description?: string;
  status: "todo" | "in_progress" | "done";
  dueDate: string;
}
