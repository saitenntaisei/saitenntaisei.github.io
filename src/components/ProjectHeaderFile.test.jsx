import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ProjectHeaderFile from "./ProjectHeaderFile.jsx";
import projects from "../content/projects.json";

describe("ProjectHeaderFile", () => {
  it("renders the PROJECT_H_ include guard", () => {
    render(<ProjectHeaderFile projects={projects} />);
    expect(screen.getAllByText(/PROJECT_H_/).length).toBeGreaterThan(0);
  });

  it("renders the project namespace and PersonalProject struct", () => {
    render(<ProjectHeaderFile projects={projects} />);
    expect(screen.getByText(/^project$/)).toBeInTheDocument();
    expect(screen.getByText(/^PersonalProject$/)).toBeInTheDocument();
  });

  it("lists every Hardware enum member", () => {
    render(<ProjectHeaderFile projects={projects} />);
    for (const member of ["VfdTube", "Rp2040", "Gps", "NixieTube"]) {
      expect(screen.getByText(member)).toBeInTheDocument();
    }
  });

  it("links each extern declaration to its generated project page", () => {
    render(<ProjectHeaderFile projects={projects} />);
    for (const { id } of projects) {
      const link = screen.getByRole("link", { name: id.replaceAll("-", "_") });
      expect(link).toHaveAttribute("href", `/projects/${id}/`);
    }
  });
});
