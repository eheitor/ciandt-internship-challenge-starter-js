const request = require("supertest");
const { createApp } = require("../src/app");

describe("Routes defaults", () => {
  it("returns 404 for unknown route", async () => {
    const app = createApp();
    const res = await request(app).get("/nope");
    expect(res.statusCode).toBe(404);
  });

  it("returns 501 for auth placeholder", async () => {
    const app = createApp();
    const res = await request(app).post("/auth/login").send({});
    expect(res.statusCode).toBe(501);
  });
});