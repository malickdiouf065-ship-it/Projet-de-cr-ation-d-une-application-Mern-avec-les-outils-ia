import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";
import { app } from "../src/app.js";
import { clearDatabase } from "./setup.js";

describe("auth routes", () => {
  beforeEach(clearDatabase);

  it("registers a user and sets an HTTP-only session cookie", async () => {
    const response = await request(app).post("/api/auth/register").send({
      name: "Alice Martin",
      email: "alice@example.com",
      password: "MotDePasse123!",
    });

    expect(response.status).toBe(201);
    expect(response.body.user).toMatchObject({ name: "Alice Martin", email: "alice@example.com" });
    expect(response.headers["set-cookie"][0]).toContain("HttpOnly");
  });

  it("rejects protected access without a token", async () => {
    const response = await request(app).get("/api/auth/me");
    expect(response.status).toBe(401);
  });

  it("rejects an invalid token", async () => {
    const response = await request(app).get("/api/auth/me").set("Cookie", "token=invalid-token");
    expect(response.status).toBe(401);
  });

  it("logs in and returns the current account", async () => {
    await request(app).post("/api/auth/register").send({
      name: "Alice Martin",
      email: "alice@example.com",
      password: "MotDePasse123!",
    });
    const login = await request(app).post("/api/auth/login").send({
      email: "alice@example.com",
      password: "MotDePasse123!",
    });
    expect(login.status).toBe(200);

    const me = await request(app).get("/api/auth/me").set("Cookie", login.headers["set-cookie"]);
    expect(me.status).toBe(200);
    expect(me.body.user.email).toBe("alice@example.com");
  });
});
