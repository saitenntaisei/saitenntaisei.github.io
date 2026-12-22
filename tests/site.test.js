// @vitest-environment node
import { mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { build } from "astro";
import { JSDOM } from "jsdom";
import { afterAll, beforeAll, expect, it, vi } from "vitest";

const projects = [
  ["/projects/nixie-clock/", "Nixie Tube Clock"],
  ["/projects/vfd-gps-clock/", "VFD Tube GPS Clock"],
];

let outDir;
beforeAll(async () => {
  // Astro moves prerendered assets with rename(), so keep output on the same filesystem.
  await mkdir(".astro", { recursive: true });
  outDir = await mkdtemp(".astro/test-");
  await build({ outDir, logLevel: "silent" });
}, 30000);

afterAll(async () => {
  await rm(outDir, { recursive: true, force: true });
});

async function page(path) {
  const html = await readFile(join(outDir, path, "index.html"), "utf8");
  return new JSDOM(html).window.document;
}

it("links the home page and project index to static project pages", async () => {
  const home = await page("/");
  const index = await page("/projects/");
  expect(home.querySelector('a[href="/projects/"]')?.textContent).toContain("project.hpp");
  expect(home.getElementById("L-about")).not.toBeNull();
  expect(index.body.textContent).toContain("PROJECT_HPP");
  for (const [path] of projects) {
    expect(home.querySelector(`a[href="${path}"]`)).not.toBeNull();
    expect(index.querySelector(`a[href="${path}"]`)).not.toBeNull();
  }
});

it.each(projects)("prerenders %s without hydration", async (path, title) => {
  const project = await page(path);
  expect(project.body.textContent).toContain(title);
  expect(project.querySelector("astro-island")).toBeNull();
});

it("redirects legacy bookmarks on load and hash changes, preserving home anchors", async () => {
  const home = await page("/");
  const script = [...home.scripts].find((el) => el.textContent.includes("hashchange"));
  const window = new EventTarget();
  window.location = { hash: "#/projects", replace: vi.fn() };
  runInNewContext(script.textContent, { window });
  expect(window.location.replace).toHaveBeenCalledWith("/projects/");

  for (const [path] of projects) {
    window.location.hash = "#" + path.slice(0, -1);
    window.dispatchEvent(new Event("hashchange"));
    expect(window.location.replace).toHaveBeenLastCalledWith(path);
  }
  window.location.replace.mockClear();
  for (const hash of ["#L-about", "#/projects/unknown"]) {
    window.location.hash = hash;
    window.dispatchEvent(new Event("hashchange"));
    expect(window.location.replace).not.toHaveBeenCalled();
  }
});
