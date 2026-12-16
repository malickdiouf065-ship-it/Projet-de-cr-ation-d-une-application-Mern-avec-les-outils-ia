import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { clearDatabase } from "./setup.js";

async function createAccount(email = "alice@example.com") {
  const response = await request(app).post("/api/auth/register").send({
    name: "Alice Martin",
    email,
    password: "MotDePasse123!",
  });
  return response.headers["set-cookie"] as string[];
}

describe("task routes", () => {
  beforeEach(clearDatabase);

  it("requires authentication for task CRUD", async () => {
    expect((await request(app).get("/api/tasks")).status).toBe(401);
    expect((await request(app).post("/api/tasks").send({})).status).toBe(401);
  });

  it("creates, lists, updates and deletes a task", async () => {
    const cookie = await createAccount();
    const created = await request(app).post("/api/tasks").set("Cookie", cookie).send({
      title: "Préparer la présentation",
      description: "Finaliser les chiffres",
      status: "todo",
      dueDate: "2026-12-16",
    });
    expect(created.status).toBe(201);

    const id = created.body.task._id;
    expect((await request(app).get("/api/tasks").set("Cookie", cookie)).body.tasks).toHaveLength(1);

    const updated = await request(app).patch(`/api/tasks/${id}`).set("Cookie", cookie).send({ status: "done" });
    expect(updated.status).toBe(200);
    expect(updated.body.task.status).toBe("done");

    expect((await request(app).delete(`/api/tasks/${id}`).set("Cookie", cookie)).status).toBe(200);
    expect((await request(app).get("/api/tasks").set("Cookie", cookie)).body.tasks).toHaveLength(0);
  });

  it("does not expose another user's task", async () => {
    const alice = await createAccount("alice@example.com");
    const bob = await createAccount("bob@example.com");
    const created = await request(app).post("/api/tasks").set("Cookie", alice).send({
      title: "Privée",
      status: "todo",
      dueDate: "2026-12-16",
    });
    const response = await request(app).get(`/api/tasks/${created.body.task._id}`).set("Cookie", bob);
    expect(response.status).toBe(403);
  });
});
