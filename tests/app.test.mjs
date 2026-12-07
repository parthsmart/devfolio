import test from "node:test";
import assert from "node:assert/strict";
import {
  createProjectFilter,
  fetchProjectStats,
  scheduleUiFlush,
  validateContactForm,
  parseHashRoute
} from "../app.js";

test("createProjectFilter uses closure cache and filters by category", () => {
  const filter = createProjectFilter();
  const all = filter("All");
  assert.equal(all.length, 3);
  const health = filter("Health");
  assert.equal(health.length, 1);
  assert.equal(health[0].slug, "jeevanswar");
  // Same cached reference on repeat call
  assert.strictEqual(filter("health"), health);
});

test("fetchProjectStats converts callback API to Promise", async () => {
  const stats = await fetchProjectStats("mistakememo");
  assert.equal(stats.slug, "mistakememo");
  assert.equal(stats.status, "active");

  await assert.rejects(() => fetchProjectStats("missing"), /Unknown project/);
});

test("scheduleUiFlush runs microtask before macrotask in the event loop", async () => {
  const order = [];
  await new Promise((resolve) => {
    scheduleUiFlush(
      (m) => order.push(m),
      (m) => {
        order.push(m);
        resolve();
      }
    );
  });
  assert.deepEqual(order, ["microtask", "macrotask"]);
});

test("validateContactForm validates inputs and returns structured errors", () => {
  const invalid = validateContactForm({ name: "A", email: "bad", message: "hi" });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: " Parth ",
    email: "parth@example.com",
    message: "Hello, I would like to collaborate!"
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.sanitized.name, "Parth");
});

test("parseHashRoute parses client-side project routes", () => {
  assert.deepEqual(parseHashRoute("#/project/jeevanswar"), {
    route: "project",
    slug: "jeevanswar"
  });
  assert.deepEqual(parseHashRoute("#projects"), {
    route: "home",
    slug: null
  });
});
