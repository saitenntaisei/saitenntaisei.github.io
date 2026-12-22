import React from "react";
import CodeShell from "../code/CodeShell.jsx";
import HeaderBar from "../code/HeaderBar.jsx";
import Line from "../code/Line.jsx";
import Token from "../code/Token.jsx";
import Footer from "../code/Footer.jsx";
import { LANGS, TOOLS } from "../skillData.js";
import ProjectLink from "./ProjectLink.jsx";

const HISTORY = [
  { company: "pixiv",    year: 2022, month: "April",     dur: { unit: "weeks", n: 26 } },
  { company: "DeNA",     year: 2023, month: "September", dur: { unit: "days",  n: 3  } },
  { company: "Wantedly", year: 2023, month: "September", dur: { unit: "weeks", n: 3  } },
  { company: "FixStars", year: 2025, month: "March",     dur: { unit: "weeks", n: 3  } },
  { company: "M3",       year: 2025, month: "August",    dur: { unit: "weeks", n: 2  } },
];

export default function HomeFile({ projects }) {
  const projectsLine = 26 + HISTORY.length;
  const mainLine = projectsLine + projects.length + 3;
  return (
    <CodeShell footer={<Footer />}>
      <HeaderBar />
      <div className="px-4 pb-4">
        <Line n={2}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<chrono>"}</Token>
        </Line>
        <Line n={3}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<iostream>"}</Token>
        </Line>
        <Line n={4}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<string>"}</Token>
        </Line>
        <Line n={5}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<vector>"}</Token>
        </Line>
        <Line n={6} />

        <Line n={7} id="L-about">
          <Token kind="kw">struct</Token>{" "}
          <Token kind="ty">Profile</Token>{" {"}
        </Line>
        <Line n={8}>
          {"  "}<Token kind="ty">std::string</Token>{" "}
          <Token kind="nm">name</Token>{" = "}
          <Token kind="st">"saiten"</Token>;
        </Line>
        <Line n={9}>
          {"  "}<Token kind="ty">Status</Token>{"      "}
          <Token kind="nm">status</Token>{" = { "}
          <Token kind="st">"Tokyo Institute of Technology"</Token>{", "}
          <Token kind="ty">Grade</Token>{"::"}<Token kind="nm">M2</Token>
          {" };"}
        </Line>
        <Line n={10}>
          {"  "}<Token kind="ty">Affiliation</Token>{" "}
          <Token kind="nm">affiliations</Token>[] = {"{"}
        </Line>
        <Line n={11}>
          {"    "}<Token kind="st">"デジタル創作同好会 traP"</Token>,
        </Line>
        <Line n={12}>
          {"    "}<Token kind="st">"ロボット技術研究会 Rogy"</Token>,
        </Line>
        <Line n={13}>{"  "}{"};"}</Line>
        <Line n={14}>{"};"}</Line>
        <Line n={15} />

        <Line n={16} id="L-skills">
          <Token kind="kw">static</Token>{" "}
          <Token kind="ty">std::vector</Token>{"<"}
          <Token kind="ty">Project::Skill</Token>{"> "}
          <Token kind="nm">skill</Token>{" = { "}
          {[...LANGS.map((m) => ["Lang", m]), ...TOOLS.map((m) => ["Tool", m])].map(
            ([type, member], i, all) => (
              <React.Fragment key={`${type}-${member}`}>
                <Token kind="ty">{type}</Token>::<Token kind="nm">{member}</Token>
                {i < all.length - 1 ? ", " : ""}
              </React.Fragment>
            )
          )}
          {" };"}
        </Line>
        <Line n={17} />

        <Line n={18} id="L-history">
          <Token kind="kw">struct</Token>{" "}
          <Token kind="ty">Internship</Token>{" {"}
        </Line>
        <Line n={19}>
          {"  "}<Token kind="ty">std::string</Token>{"             "}
          <Token kind="nm">company</Token>;
        </Line>
        <Line n={20}>
          {"  "}<Token kind="ty">std::chrono::year_month</Token>{" "}
          <Token kind="nm">start_date</Token>;
        </Line>
        <Line n={21}>
          {"  "}<Token kind="ty">std::chrono::days</Token>{"       "}
          <Token kind="nm">duration</Token>;
        </Line>
        <Line n={22}>{"};"}</Line>
        <Line n={23}>
          <Token kind="kw">constexpr</Token>{" "}
          <Token kind="ty">Internship</Token>{" "}
          <Token kind="nm">history</Token>[] = {"{"}
        </Line>
        {HISTORY.map((row, i) => (
          <Line key={row.company} n={24 + i}>
            {"  { "}
            <Token kind="st">{`"${row.company}"`}</Token>,{" "}
            <Token kind="ty">std::chrono::year</Token>{`{${row.year}}/`}
            <Token kind="ty">std::chrono::</Token><Token kind="nm">{row.month}</Token>,{" "}
            <Token kind="ty">{`std::chrono::${row.dur.unit}`}</Token>{`{${row.dur.n}}`}
            {" },"}
          </Line>
        ))}
        <Line n={24 + HISTORY.length}>{"};"}</Line>
        <Line n={25 + HISTORY.length} />

        {/* projects */}
        <Line n={projectsLine} id="L-projects">
          <Token kind="kw">static</Token>{" "}
          <Token kind="ty">std::vector</Token>{"<"}
          <Token kind="ty">Project::PersonalProject</Token>{"> "}
          <Token kind="nm">personalProjects</Token>{" = {"}
        </Line>
        {projects.map(({ id }, index) => (
          <Line key={id} n={projectsLine + 1 + index}>
            {"  "}<ProjectLink id={id} />,
          </Line>
        ))}
        <Line n={mainLine - 2}>{"};"}</Line>
        <Line n={mainLine - 1} />

        {/* main */}
        <Line n={mainLine}>
          <Token kind="kw">void</Token>{" "}
          <Token kind="fn">main</Token>(){" {"}
        </Line>
        <Line n={mainLine + 1}>
          {"  "}<Token kind="ty">std::cout</Token>{" << "}
          <Token kind="st">"Hello World!"</Token>{" << "}
          <Token kind="ty">std::endl</Token>;
        </Line>
        <Line n={mainLine + 2}>{"}"}</Line>
      </div>
    </CodeShell>
  );
}
