import { afterEach, describe, expect, it, vi } from "vitest";
import { api } from "./client";

afterEach(() => vi.unstubAllGlobals());

describe("API client", () => {
  it("uses credentials and parses a successful response", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ tasks: [] }) });
    vi.stubGlobal("fetch", fetchMock);
    await expect(api.tasks()).resolves.toEqual({ tasks: [] });
    expect(fetchMock).toHaveBeenCalledWith("/api/tasks", expect.objectContaining({ credentials: "include" }));
  });

  it("surfaces API errors", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, json: async () => ({ error: "Accès refusé" }) }));
    await expect(api.tasks()).rejects.toThrow("Accès refusé");
  });
});
