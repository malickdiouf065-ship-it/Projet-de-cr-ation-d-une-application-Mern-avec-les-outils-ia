import type { Task, TaskInput, User } from "../types";

const API_URL = import.meta.env.VITE_API_URL ?? "/api";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error ?? "Une erreur est survenue");
  return body as T;
}

export const api = {
  me: () => request<{ user: User }>("/auth/me"),
  register: (data: { name: string; email: string; password: string }) =>
    request<{ user: User }>("/auth/register", { method: "POST", body: JSON.stringify(data) }),
  login: (data: { email: string; password: string }) =>
    request<{ user: User }>("/auth/login", { method: "POST", body: JSON.stringify(data) }),
  logout: () => request<{ message: string }>("/auth/logout", { method: "POST" }),
  tasks: () => request<{ tasks: Task[] }>("/tasks"),
  createTask: (data: TaskInput) => request<{ task: Task }>("/tasks", { method: "POST", body: JSON.stringify(data) }),
  task: (id: string) => request<{ task: Task }>(`/tasks/${id}`),
  updateTask: (id: string, data: Partial<TaskInput>) =>
    request<{ task: Task }>(`/tasks/${id}`, { method: "PATCH", body: JSON.stringify(data) }),
  deleteTask: (id: string) => request<{ message: string }>(`/tasks/${id}`, { method: "DELETE" }),
};
