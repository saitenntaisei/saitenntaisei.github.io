import React from "react";
import CodeShell from "../code/CodeShell.jsx";
import HeaderBar from "../code/HeaderBar.jsx";
import Line from "../code/Line.jsx";
import Token from "../code/Token.jsx";
import Footer from "../code/Footer.jsx";
import { LANGS, TOOLS } from "../skillData.js";
import ProjectLink from "./ProjectLink.jsx";

const INTERNSHIPS = [
  { company: "DeNA",     year: 2023, month: "September", dur: { unit: "days",  n: 3  } },
  { company: "Wantedly", year: 2023, month: "September", dur: { unit: "weeks", n: 3  } },
  { company: "FixStars", year: 2025, month: "March",     dur: { unit: "weeks", n: 3  } },
  { company: "M3",       year: 2025, month: "August",    dur: { unit: "weeks", n: 2  } },
];

const PART_TIME_JOBS = [
  { company: "pixiv",    year: 2022, month: "April",     dur: { unit: "weeks", n: 26 } },
];

function ExperienceLine({ row, n }) {
  return (
    <Line n={n}>
      {"    {"}
      <Token kind="st">{`"${row.company}"`}</Token>,{" "}
      <Token kind="ty">chrono::year</Token>{`{${row.year}} / `}
      <Token kind="ty">chrono::</Token><Token kind="nm">{row.month}</Token>,{" "}
      <Token kind="ty">{`chrono::${row.dur.unit}`}</Token>{`{${row.dur.n}}`}
      {"},"}
    </Line>
  );
}

export default function HomeFile({ projects }) {
  const skills = [
    ...LANGS.map((m) => ["Lang", m]),
    ...TOOLS.map((m) => ["Tool", m]),
  ];
  const skillsLine = 20;
  const historyLine = skillsLine + skills.length + 3;
  const internshipsLine = historyLine + 6;
  const partTimeJobsLine = internshipsLine + INTERNSHIPS.length + 3;
  const projectsLine = partTimeJobsLine + PART_TIME_JOBS.length + 3;
  const mainLine = projectsLine + projects.length + 3;
  return (
    <CodeShell footer={<Footer />}>
      <HeaderBar />
      <div className="px-4 pb-4">
        <Line n={2} />
        <Line n={3}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<chrono>"}</Token>
        </Line>
        <Line n={4}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<iostream>"}</Token>
        </Line>
        <Line n={5}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<string>"}</Token>
        </Line>
        <Line n={6}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<string_view>"}</Token>
        </Line>
        <Line n={7}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<vector>"}</Token>
        </Line>
        <Line n={8} />

        <Line n={9}>
          <Token kind="kw">namespace</Token>{" "}
          <Token kind="ty">chrono</Token>{" = "}
          <Token kind="ty">std::chrono</Token>;
        </Line>
        <Line n={10} />

        <Line n={11} id="L-about">
          <Token kind="kw">struct</Token>{" "}
          <Token kind="ty">Profile</Token>{" {"}
        </Line>
        <Line n={12}>
          {"  "}<Token kind="ty">std::string</Token>{" "}
          <Token kind="nm">name</Token>{" = "}
          <Token kind="st">"saiten"</Token>;
        </Line>
        <Line n={13}>
          {"  "}<Token kind="ty">Status</Token>{" "}
          <Token kind="nm">status</Token>{" = {"}
          <Token kind="st">"Tokyo Institute of Technology"</Token>{", "}
          <Token kind="ty">Grade</Token>{"::"}<Token kind="nm">M2</Token>
          {"};"}
        </Line>
        <Line n={14}>
          {"  "}<Token kind="ty">std::vector</Token>{"<"}
          <Token kind="ty">Affiliation</Token>{"> "}
          <Token kind="nm">affiliations</Token>{" = {"}
        </Line>
        <Line n={15}>
          {"      "}<Token kind="st">"デジタル創作同好会 traP"</Token>,
        </Line>
        <Line n={16}>
          {"      "}<Token kind="st">"ロボット技術研究会 Rogy"</Token>,
        </Line>
        <Line n={17}>{"  "}{"};"}</Line>
        <Line n={18}>{"};"}</Line>
        <Line n={19} />

        <Line n={skillsLine} id="L-skills">
          <Token kind="kw">constexpr</Token>{" "}
          <Token kind="ty">project::Skill</Token>{" "}
          <Token kind="nm">Skills</Token>[] = {"{"}
        </Line>
        {skills.map(([type, member], i) => (
          <Line key={`${type}-${member}`} n={skillsLine + 1 + i}>
            {"    "}<Token kind="ty">{`project::${type}`}</Token>::
            <Token kind="nm">{member}</Token>,
          </Line>
        ))}
        <Line n={skillsLine + 1 + skills.length}>{"};"}</Line>
        <Line n={skillsLine + 2 + skills.length} />

        <Line n={historyLine} id="L-history">
          <Token kind="kw">struct</Token>{" "}
          <Token kind="ty">Experience</Token>{" {"}
        </Line>
        <Line n={historyLine + 1}>
          {"  "}<Token kind="ty">std::string_view</Token>{" "}
          <Token kind="nm">company</Token>;
        </Line>
        <Line n={historyLine + 2}>
          {"  "}<Token kind="ty">chrono::year_month</Token>{" "}
          <Token kind="nm">start_date</Token>;
        </Line>
        <Line n={historyLine + 3}>
          {"  "}<Token kind="ty">chrono::days</Token>{" "}
          <Token kind="nm">duration</Token>;
        </Line>
        <Line n={historyLine + 4}>{"};"}</Line>
        <Line n={historyLine + 5} />
        <Line n={internshipsLine}>
          <Token kind="kw">constexpr</Token>{" "}
          <Token kind="ty">Experience</Token>{" "}
          <Token kind="nm">Internships</Token>[] = {"{"}
        </Line>
        {INTERNSHIPS.map((row, i) => (
          <ExperienceLine
            key={`${row.company}-${row.year}-${row.month}`}
            row={row}
            n={internshipsLine + 1 + i}
          />
        ))}
        <Line n={internshipsLine + 1 + INTERNSHIPS.length}>{"};"}</Line>
        <Line n={internshipsLine + 2 + INTERNSHIPS.length} />
        <Line n={partTimeJobsLine}>
          <Token kind="kw">constexpr</Token>{" "}
          <Token kind="ty">Experience</Token>{" "}
          <Token kind="nm">PartTimeJobs</Token>[] = {"{"}
        </Line>
        {PART_TIME_JOBS.map((row, i) => (
          <ExperienceLine
            key={`${row.company}-${row.year}-${row.month}`}
            row={row}
            n={partTimeJobsLine + 1 + i}
          />
        ))}
        <Line n={partTimeJobsLine + 1 + PART_TIME_JOBS.length}>{"};"}</Line>
        <Line n={partTimeJobsLine + 2 + PART_TIME_JOBS.length} />

        {/* projects */}
        <Line n={projectsLine} id="L-projects">
          <Token kind="kw">const</Token>{" "}
          <Token kind="ty">std::vector</Token>{"<"}
          <Token kind="ty">project::PersonalProject</Token>{"> "}
          <Token kind="nm">PersonalProjects</Token>{" = {"}
        </Line>
        {projects.map(({ id }, index) => (
          <Line key={id} n={projectsLine + 1 + index}>
            {"    "}<ProjectLink id={id} />,
          </Line>
        ))}
        <Line n={mainLine - 2}>{"};"}</Line>
        <Line n={mainLine - 1} />

        {/* main */}
        <Line n={mainLine}>
          <Token kind="kw">int</Token>{" "}
          <Token kind="fn">main</Token>(){" {"}
        </Line>
        <Line n={mainLine + 1}>
          {"  "}<Token kind="ty">std::cout</Token>{" << "}
          <Token kind="st">"Hello World!"</Token>{" << "}
          <Token kind="ty">std::endl</Token>;
        </Line>
        <Line n={mainLine + 2}>
          {"  "}<Token kind="kw">return</Token> 0;
        </Line>
        <Line n={mainLine + 3}>{"}"}</Line>
      </div>
    </CodeShell>
  );
}
