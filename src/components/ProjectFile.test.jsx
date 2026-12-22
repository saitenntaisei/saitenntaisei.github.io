import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ProjectFile from "./ProjectFile.jsx";
import projects from "../content/projects.json";

describe("ProjectFile", () => {
  it("renders the Nixie clock, its repositories and the demo video", () => {
    const nixie = projects.find(({ id }) => id === "nixie-clock");
    render(<ProjectFile project={nixie} />);
    expect(screen.getByText(/Nixie Tube Clock/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /nixiecontrol/ })
    ).toHaveAttribute("href", "https://github.com/saitenntaisei/nixiecontrol");
    expect(
      screen.getByRole("link", { name: /nixie9v/ })
    ).toHaveAttribute("href", "https://github.com/saitenntaisei/nixie9v");
    expect(screen.getByLabelText("Nixie tube clock demo")).toHaveAttribute(
      "src",
      "/material/nixie.mp4"
    );
  });

  it("renders the VFD clock, its repositories and the preview image", () => {
    const vfd = projects.find(({ id }) => id === "vfd-gps-clock");
    render(<ProjectFile project={vfd} />);
    expect(screen.getByText(/VFD Tube GPS Clock/)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /gps-clock(?!-pcb)/ })
    ).toHaveAttribute("href", "https://github.com/saitenntaisei/gps-clock");
    expect(
      screen.getByRole("link", { name: /gps-clock-pcb/ })
    ).toHaveAttribute("href", "https://github.com/saitenntaisei/gps-clock-pcb");
    expect(screen.getByRole("img", { name: "VFD Tube GPS Clock" })).toHaveAttribute(
      "src",
      "/material/vfd.jpg"
    );
  });

  it.each(projects)("uses Google C++ Style designated initialization for $id", (project) => {
    const { container } = render(<ProjectFile project={project} />);
    const lines = Array.from(container.querySelectorAll('[data-role="line-content"]'));
    const name = project.id.replaceAll("-", "_");
    expect(lines.map((line) => line.textContent)).toEqual([
      `project::PersonalProject ${name} = {`,
      `    .title = "${project.title}",`,
      `    .stack = {`,
      ...project.stack.map(({ type, member }) => `        project::${type}::${member},`),
      `    },`,
      `    .software = "${project.software}",`,
      `    .hardware = "${project.hardware}",`,
      `};`,
    ]);
  });
});
