import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import HomeFile from "./HomeFile.jsx";
import projects from "../content/projects.json";

describe("HomeFile", () => {
  it("renders the sticky header bar with an #include linking to projects", () => {
    render(<HomeFile projects={projects} />);
    expect(
      screen.getByRole("link", { name: /project\.h/ })
    ).toHaveAttribute("href", "/projects/");
  });

  it("renders profile struct fields", () => {
    render(<HomeFile projects={projects} />);
    expect(screen.getAllByText(/saiten/).length).toBeGreaterThan(0);
    expect(screen.getByText(/Tokyo Institute of Technology/)).toBeInTheDocument();
    expect(screen.getByText(/traP/)).toBeInTheDocument();
    expect(screen.getByText(/Rogy/)).toBeInTheDocument();
  });

  it("provides native targets for the section anchors", () => {
    render(<HomeFile projects={projects} />);
    for (const section of ["about", "skills", "history", "projects", "links"]) {
      expect(document.getElementById(`L-${section}`)).toBeInTheDocument();
    }
  });

  it("separates internships and part-time jobs", () => {
    const { container } = render(<HomeFile projects={projects} />);
    const text = container.textContent;
    const internshipsBlock = text.match(/Internships\[\]\s*=\s*\{([\s\S]*?)\};/)?.[1];
    const partTimeJobsBlock = text.match(/PartTimeJobs\[\]\s*=\s*\{([\s\S]*?)\};/)?.[1];

    expect(internshipsBlock).toBeDefined();
    expect(partTimeJobsBlock).toBeDefined();
    for (const company of ["DeNA", "Wantedly", "FixStars", "M3"]) {
      expect(internshipsBlock).toContain(`"${company}"`);
      expect(partTimeJobsBlock).not.toContain(`"${company}"`);
    }
    expect(partTimeJobsBlock).toContain('"pixiv"');
    expect(internshipsBlock).not.toContain('"pixiv"');
  });

  it("links to each project detail page", () => {
    render(<HomeFile projects={projects} />);
    expect(
      screen.getByRole("link", { name: /vfd_gps_clock/ })
    ).toHaveAttribute("href", "/projects/vfd-gps-clock/");
    expect(
      screen.getByRole("link", { name: /nixie_clock/ })
    ).toHaveAttribute("href", "/projects/nixie-clock/");
  });

  it("renders the footer with social links", () => {
    render(<HomeFile projects={projects} />);
    // The footer (rendered via <Footer />) carries the external profile
    // links now that void links() is gone from the file body.
    expect(screen.getByRole("link", { name: /X \/ Twitter/ })).toHaveAttribute(
      "href",
      "https://twitter.com/saitenntaisei"
    );
    expect(screen.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
      "href",
      "https://github.com/saitenntaisei"
    );
    expect(screen.getByRole("link", { name: /Qiita/ })).toHaveAttribute(
      "href",
      "https://qiita.com/saitenntaisei"
    );
  });
});
