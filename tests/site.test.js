import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { build } from "astro";
import { JSDOM } from "jsdom";
import { parse } from "yaml";

async function content(name) {
  return parse(await readFile(new URL(`../src/content/${name}.yaml`, import.meta.url), "utf8"));
}

const projects = await content("projects");
const { enums, skills } = await content("skills");
const { internships, partTimeJobs } = await content("experience");
const profile = await content("profile");

let outDir;
let home;
let index;

before(async () => {
  // Astro moves prerendered assets with rename(), so keep output on the same filesystem.
  await mkdir(".astro", { recursive: true });
  outDir = await mkdtemp(".astro/test-");
  await build({ outDir, logLevel: "silent" });
  home = await page("/");
  index = await page("/projects/");
});

after(async () => {
  if (outDir) await rm(outDir, { recursive: true, force: true });
});

async function page(path) {
  const html = await readFile(join(outDir, path, "index.html"), "utf8");
  const doc = new JSDOM(html).window.document;
  // Astro can emit larger stylesheets as files instead of inline styles.
  for (const link of doc.querySelectorAll('link[rel="stylesheet"][href^="/"]')) {
    const style = doc.createElement("style");
    style.textContent = await readFile(join(outDir, link.getAttribute("href")), "utf8");
    link.replaceWith(style);
  }
  return doc;
}

function lines(doc) {
  return Array.from(doc.querySelectorAll(".line .content"), (line) => line.textContent);
}

function block(code, declaration, end = "};") {
  const start = code.indexOf(declaration);
  assert.notEqual(start, -1, declaration);
  const stop = code.indexOf(end, start + 1);
  assert.notEqual(stop, -1, `Missing closing line for ${declaration}`);
  return code.slice(start + 1, stop);
}

test("the build emits no JavaScript files or scripts on the home and index pages", async () => {
  const files = await readdir(outDir, { recursive: true });
  assert.deepEqual(files.filter((file) => /\.m?js$/.test(file)), []);
  assert.equal(home.scripts.length, 0);
  assert.equal(index.scripts.length, 0);
});

test("the home page links to project.h and has native section anchors", () => {
  assert.equal(home.querySelector('#L1 a[href="/projects/"]').textContent, '"project.h"');
  for (const section of ["about", "skills", "history", "projects", "links"]) {
    assert.ok(home.getElementById(`L-${section}`));
  }
});

test("sticky previews show the line five rows back and link to its original code", () => {
  const code = lines(home);
  const previews = home.querySelectorAll(".range");
  assert.equal(previews.length, code.length);
  previews.forEach((range, i) => {
    const n = i + 1;
    assert.equal(Number(range.style.getPropertyValue("--end")), n + 5);
    const preview = range.querySelector(".preview");
    assert.equal(home.defaultView.getComputedStyle(preview).position, "sticky");
    assert.equal(preview.querySelector("[inert] > span:first-child").textContent, String(n));
    assert.equal(preview.querySelector("[inert] > span:last-child").textContent, code[i]);
    const href = preview.querySelector(":scope > a").getAttribute("href");
    assert.equal(href, `#L${n}`);
    assert.equal(home.querySelector(`${href} .content`).textContent, code[i]);
  });
});

test("the home page preserves the profile and line spacing", () => {
  const code = lines(home);
  assert.equal(code[0], '#include "project.h"');
  assert.equal(code[1], "");
  assert.ok(code.includes(`  std::string_view name = "${profile.name}";`));
  assert.ok(code.includes(`  Status status = {"${profile.school}", Grade::${profile.grade}};`));
  assert.deepEqual(
    block(code, "  std::vector<Affiliation> affiliations = {", "  };"),
    profile.affiliations.map((name) => `      "${name}",`),
  );
});

test("the home page and project.h use string_view for all string fields", () => {
  for (const [doc, fields] of [[home, ["name", "company"]], [index, ["title", "software", "hardware"]]]) {
    const code = lines(doc);
    assert.ok(code.includes("#include <string_view>"));
    assert.ok(!code.includes("#include <string>"));
    for (const field of fields) {
      assert.ok(code.some((line) => line.startsWith(`  std::string_view ${field}`)), field);
    }
  }
});

test("syntax highlighting uses the VS Code Dark Modern palette", () => {
  assert.equal(home.defaultView.getComputedStyle(home.querySelector(".content")).color, "rgb(204, 204, 204)");
  const tokens = [...home.querySelectorAll(".content span"), ...index.querySelectorAll(".content span")];
  for (const [text, color] of [
    ["struct", "rgb(86, 156, 214)"],
    ["Profile", "rgb(78, 201, 176)"],
    ["std", "rgb(78, 201, 176)"],
    ["main", "rgb(220, 220, 170)"],
    ['"project.h"', "rgb(206, 145, 120)"],
    ["// repo URL", "rgb(106, 153, 85)"],
    ["name", "rgb(156, 220, 254)"],
    ["Present", "rgb(79, 193, 255)"],
    ["0", "rgb(181, 206, 168)"],
    ["#include", "rgb(197, 134, 192)"],
    ["return", "rgb(197, 134, 192)"],
    ["using", "rgb(197, 134, 192)"],
  ]) {
    const token = tokens.find((el) => el.textContent === text);
    assert.ok(token, text);
    const style = token.ownerDocument.defaultView.getComputedStyle(token);
    assert.equal(style.color, color, text);
    assert.equal(style.fontStyle, "normal", text);
  }
});

test("Experience represents current work with Present and an optional duration", () => {
  const code = lines(home);
  assert.ok(code.includes("#include <optional>"));
  assert.ok(code.includes("constexpr auto Present = std::nullopt;"));
  assert.ok(block(code, "struct Experience {").includes("  std::optional<chrono::days> duration;"));
});

test("part-time jobs precede internships and both lists preserve their YAML order", () => {
  const code = lines(home);
  const sections = [["PartTimeJobs", partTimeJobs], ["Internships", internships]];
  assert.deepEqual(
    code.filter((line) => line.startsWith("constexpr Experience ")),
    sections.map(([name]) => `constexpr Experience ${name}[] = {`),
  );
  for (const [name, rows] of sections) {
    assert.deepEqual(
      block(code, `constexpr Experience ${name}[] = {`),
      rows.map(({ company, year, month, unit, duration }) => {
        const period = duration === "present" ? "Present" : `chrono::${unit}{${duration}}`;
        return `    {"${company}", chrono::year{${year}} / chrono::${month}, ${period}},`;
      }),
    );
  }
});

test("the footer includes copyright and social links", () => {
  const footer = home.querySelector("footer");
  assert.ok(footer.textContent.includes("© 2026 @saitenntaisei. All rights reserved."));
  const links = [...footer.querySelectorAll("a")];
  assert.deepEqual(links.map((link) => link.getAttribute("aria-label")), profile.socials.map(({ label }) => label));
  links.forEach((link, i) => {
    const { href, src, invert = false } = profile.socials[i];
    const icon = link.querySelector("img");
    assert.equal(link.getAttribute("href"), href);
    assert.equal(icon.getAttribute("src"), src);
    assert.equal(icon.classList.contains("invert"), invert);
  });
});

test("project.h preserves enum and member order", () => {
  const header = lines(index);
  assert.deepEqual(
    header.filter((line) => line.startsWith("enum class ")),
    Object.keys(enums).map((type) => `enum class ${type} {`),
  );
  for (const [type, members] of Object.entries(enums)) {
    assert.deepEqual(
      block(header, `enum class ${type} {`),
      members.map((member) => `  ${member},`),
    );
  }
});

test("the home page lists only the selected skills in YAML order", () => {
  assert.deepEqual(
    block(lines(home), "constexpr project::Skill Skills[] = {"),
    skills.map(({ type, member }) => `    project::${type}::${member},`),
  );
});

test("project.h declares each project and both pages link to projects in ID order", () => {
  const code = lines(index);
  assert.equal(code[0], "#ifndef PROJECT_H_");
  assert.ok(code.includes("namespace project {"));
  assert.ok(code.includes("struct PersonalProject {"));
  const ids = projects.map(({ id }) => id).sort((a, b) => a.localeCompare(b));
  const expectedLinks = ids.map((id) => [`/projects/${id}/`, id.replaceAll("-", "_")]);
  for (const doc of [home, index]) {
    const links = doc.querySelectorAll('.line a[href^="/projects/"]:not([href="/projects/"])');
    assert.deepEqual(Array.from(links, (link) => [link.getAttribute("href"), link.textContent]), expectedLinks);
  }
  for (const [, name] of expectedLinks) {
    assert.ok(code.includes(`extern project::PersonalProject ${name};`));
  }
});

for (const { id, title, stack, software, hardware, media } of projects) {
  test(`${id} renders the project, repositories and media without JavaScript`, async () => {
    const doc = await page(`/projects/${id}/`);
    assert.equal(doc.scripts.length, 0);
    assert.equal(doc.querySelector("astro-island"), null);
    assert.deepEqual(lines(doc), [
      `project::PersonalProject ${id.replaceAll("-", "_")} = {`,
      `    .title = "${title}",`,
      "    .stack = {",
      ...stack.map(({ type, member }) => `        project::${type}::${member},`),
      "    },",
      `    .software = "${software}",`,
      `    .hardware = "${hardware}",`,
      "};",
    ]);
    for (const repo of [software, hardware]) {
      assert.equal(doc.querySelector(`a[href="${repo}"]`).textContent, `"${repo}"`);
    }
    if (media.type === "video") {
      const video = doc.querySelector("video");
      assert.equal(video.getAttribute("src"), media.src);
      assert.equal(video.getAttribute("aria-label"), media.alt);
      for (const attr of ["autoplay", "loop", "muted", "playsinline"]) {
        assert.ok(video.hasAttribute(attr));
      }
    } else {
      assert.equal(doc.querySelector("img").getAttribute("src"), media.src);
      assert.equal(doc.querySelector("img").alt, media.alt);
    }
  });
}

test("line numbers are sequential and no template newlines leak into the code", async () => {
  const details = await Promise.all(projects.map(({ id }) => page(`/projects/${id}/`)));
  for (const doc of [home, index, ...details]) {
    const numbers = doc.querySelectorAll('span[aria-hidden="true"]');
    numbers.forEach((number, i) => assert.equal(number.textContent, String(i + 1)));
    for (const line of lines(doc)) assert.doesNotMatch(line, /[\r\n]/);
  }
});
