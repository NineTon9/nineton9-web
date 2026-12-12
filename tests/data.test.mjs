import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
function load(
  file,
  fetch = async () => {
    throw new Error("Offline");
  },
) {
  const lifetimes = [];
  const context = {
    exports: {},
    process: { env: {} },
    URL,
    AbortSignal,
    fetch,
    require: () => ({ cacheLife: (value) => lifetimes.push(value) }),
  };
  const source = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  vm.runInNewContext(source, context);
  return { api: context.exports, lifetimes };
}
const repo = (name) => ({
  id: 1,
  name,
  description: null,
  language: null,
  stargazers_count: 0,
  forks_count: 0,
});
test("featured repositories exclude infrastructure and retain real zero counts", async () => {
  const { api, lifetimes } = load("src/lib/github.ts", async () => ({
    ok: true,
    json: async () => [repo(".github"), repo("project")],
  }));
  const result = await api.getRepositories();
  assert.equal(result.length, 1);
  assert.equal(result[0].name, "project");
  assert.equal(result[0].stargazers_count, 0);
  assert.equal(lifetimes.at(-1), "hours");
});
test("empty projects remain distinct from API failures", async () => {
  for (const data of [[], [repo(".github")]]) {
    const { api } = load("src/lib/github.ts", async () => ({
      ok: true,
      json: async () => data,
    }));
    assert.equal((await api.getRepositories()).length, 0);
  }
  for (const fetch of [
    async () => ({ ok: false, status: 403 }),
    async () => ({ ok: true, json: async () => [{ invalid: true }] }),
    async () => {
      throw new Error("Timeout");
    },
  ]) {
    const { api, lifetimes } = load("src/lib/github.ts", fetch);
    assert.equal(await api.getRepositories(), null);
    assert.equal(lifetimes.at(-1), "minutes");
  }
});
test("unavailable profiles preserve supplied identity without invented details", async () => {
  const { api } = load("src/lib/github.ts");
  const member = await api.getMember("dinuka03");
  assert.equal(member.login, "dinuka03");
  assert.equal(member.name, null);
  assert.equal(member.bio, null);
  assert.equal(member.avatar_url, null);
});
test("profile data only accepts the GitHub avatar host", async () => {
  const { api } = load("src/lib/github.ts", async () => ({
    ok: true,
    json: async () => ({
      login: "dinuka03",
      name: "Example test name",
      avatar_url: "https://example.com/avatar.png",
    }),
  }));
  assert.equal((await api.getMember("dinuka03")).avatar_url, null);
});
test("SEO uses a confirmed HTTPS origin and rejects unsafe or ambiguous URLs", () => {
  const { api } = load("src/lib/site.ts");
  assert.equal(api.productionOrigin(), "https://nineton9-web.vercel.app");
  assert.equal(
    api.productionOrigin("https://example.com/"),
    "https://example.com",
  );
  for (const value of [
    "http://example.com",
    "https://localhost",
    "https://127.0.0.1",
    "https://example.com/path",
    "https://example.com?x=1",
    "https://user:pass@example.com",
    "invalid",
  ])
    assert.throws(() => api.productionOrigin(value));
});
