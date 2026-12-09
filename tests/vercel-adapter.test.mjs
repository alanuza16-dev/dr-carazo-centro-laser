import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/appointment-chat.js";

test("Vercel adapter serves Sofi health without secrets", async () => {
  const response = await handler.fetch(new Request("https://doctorcarazo.com/api/appointment-chat"));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).ok, true);
});

test("Vercel adapter rejects unsupported methods", async () => {
  const response = await handler.fetch(new Request("https://doctorcarazo.com/api/appointment-chat", { method: "PUT" }));
  assert.equal(response.status, 405);
});

test("Vercel adapter answers approved information without an AI key", async () => {
  const response = await handler.fetch(new Request("https://doctorcarazo.com/api/appointment-chat", {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://doctorcarazo.com" },
    body: JSON.stringify({ action: "info", message: "¿Qué es IncontiLase?" })
  }));
  assert.equal(response.status, 200);
  assert.match((await response.json()).reply, /INCONTILASE/i);
});
