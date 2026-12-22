import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ProjectHeaderFile from "./ProjectHeaderFile.jsx";
import projects from "../content/projects.json";

describe("ProjectHeaderFile", () => {
  it("renders the PROJECT_HPP include guard", () => {
    render(<ProjectHeaderFile projects={projects} />);
    expect(screen.getAllByText(/PROJECT_HPP/).length).toBeGreaterThan(0);
  });

  it("renders the Project namespace and PersonalProject struct", () => {
    render(<ProjectHeaderFile projects={projects} />);
    expect(screen.getByText(/^Project$/)).toBeInTheDocument();
    expect(screen.getByText(/^PersonalProject$/)).toBeInTheDocument();
  });

  it("lists every Hardware enum member", () => {
    render(<ProjectHeaderFile projects={projects} />);
    for (const member of ["VFD_TUBE", "RP2040", "GPS", "NIXIE_TUBE"]) {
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
