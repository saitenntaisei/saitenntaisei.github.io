import React from "react";
import CodeShell from "../code/CodeShell.jsx";
import Line from "../code/Line.jsx";
import Token from "../code/Token.jsx";
import Footer from "../code/Footer.jsx";
import { LANGS, TOOLS } from "../skillData.js";
import ProjectLink from "./ProjectLink.jsx";

const HARDWARE = ["VfdTube", "Rp2040", "Gps", "NixieTube"];

export default function ProjectHeaderFile({ projects }) {
  const hardwareLine = 10;
  const langLine = hardwareLine + HARDWARE.length + 3;
  const toolLine = langLine + LANGS.length + 3;
  const usingLine = toolLine + TOOLS.length + 3;
  const structLine = usingLine + 3;
  const namespaceEndLine = structLine + 7;
  const externLine = namespaceEndLine + 2;

  return (
    <CodeShell footer={<Footer />}>
      <div className="px-4 py-4">
        <Line n={1}>
          <Token kind="pp">#ifndef</Token>{" "}
          <Token kind="nm">PROJECT_H_</Token>
        </Line>
        <Line n={2}>
          <Token kind="pp">#define</Token>{" "}
          <Token kind="nm">PROJECT_H_</Token>
        </Line>
        <Line n={3} />
        <Line n={4}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<string>"}</Token>
        </Line>
        <Line n={5}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<variant>"}</Token>
        </Line>
        <Line n={6}>
          <Token kind="pp">#include</Token>{" "}
          <Token kind="st">{"<vector>"}</Token>
        </Line>
        <Line n={7} />

        <Line n={8}>
          <Token kind="kw">namespace</Token>{" "}
          <Token kind="ty">project</Token>{" {"}
        </Line>
        <Line n={9} />

        <Line n={hardwareLine}>
          <Token kind="kw">enum class</Token>{" "}
          <Token kind="ty">Hardware</Token>{" {"}
        </Line>
        {HARDWARE.map((member, i) => (
          <Line key={member} n={hardwareLine + 1 + i}>
            {"  "}<Token kind="nm">{member}</Token>,
          </Line>
        ))}
        <Line n={hardwareLine + 1 + HARDWARE.length}>{"};"}</Line>
        <Line n={hardwareLine + 2 + HARDWARE.length} />

        <Line n={langLine}>
          <Token kind="kw">enum class</Token>{" "}
          <Token kind="ty">Lang</Token>{" {"}
        </Line>
        {LANGS.map((member, i) => (
          <Line key={member} n={langLine + 1 + i}>
            {"  "}<Token kind="nm">{member}</Token>,
          </Line>
        ))}
        <Line n={langLine + 1 + LANGS.length}>{"};"}</Line>
        <Line n={langLine + 2 + LANGS.length} />

        <Line n={toolLine}>
          <Token kind="kw">enum class</Token>{" "}
          <Token kind="ty">Tool</Token>{" {"}
        </Line>
        {TOOLS.map((member, i) => (
          <Line key={member} n={toolLine + 1 + i}>
            {"  "}<Token kind="nm">{member}</Token>,
          </Line>
        ))}
        <Line n={toolLine + 1 + TOOLS.length}>{"};"}</Line>
        <Line n={toolLine + 2 + TOOLS.length} />

        <Line n={usingLine}>
          <Token kind="kw">using</Token>{" "}
          <Token kind="ty">Skill</Token>{" = "}
          <Token kind="ty">std::variant</Token>{"<"}
          <Token kind="ty">Lang</Token>, <Token kind="ty">Tool</Token>
          {">;"}
        </Line>
        <Line n={usingLine + 1}>
          <Token kind="kw">using</Token>{" "}
          <Token kind="ty">StackItem</Token>{" = "}
          <Token kind="ty">std::variant</Token>{"<"}
          <Token kind="ty">Hardware</Token>, <Token kind="ty">Lang</Token>
          {">;"}
        </Line>
        <Line n={usingLine + 2} />

        <Line n={structLine}>
          <Token kind="kw">struct</Token>{" "}
          <Token kind="ty">PersonalProject</Token>{" {"}
        </Line>
        <Line n={structLine + 1}>
          {"  "}<Token kind="ty">std::string</Token>{" "}
          <Token kind="nm">title</Token>;
        </Line>
        <Line n={structLine + 2}>
          {"  "}<Token kind="ty">std::vector</Token>{"<"}
          <Token kind="ty">StackItem</Token>{"> "}
          <Token kind="nm">stack</Token>;
        </Line>
        <Line n={structLine + 3}>
          {"  "}<Token kind="ty">std::string</Token>{" "}
          <Token kind="nm">software</Token>;{"  "}
          <Token kind="cm">{"// repo URL"}</Token>
        </Line>
        <Line n={structLine + 4}>
          {"  "}<Token kind="ty">std::string</Token>{" "}
          <Token kind="nm">hardware</Token>;{"  "}
          <Token kind="cm">{"// repo URL"}</Token>
        </Line>
        <Line n={structLine + 5}>{"};"}</Line>
        <Line n={structLine + 6} />

        <Line n={namespaceEndLine}>
          {"}  "}<Token kind="cm">{"// namespace project"}</Token>
        </Line>
        <Line n={namespaceEndLine + 1} />
        {projects.map(({ id }, index) => (
          <Line key={id} n={externLine + index}>
            <Token kind="kw">extern</Token>{" "}
            <Token kind="ty">project::PersonalProject</Token>{" "}
            <ProjectLink id={id} />;
          </Line>
        ))}
        <Line n={externLine + projects.length} />
        <Line n={externLine + projects.length + 1}>
          <Token kind="pp">#endif</Token>{"  "}
          <Token kind="cm">{"// PROJECT_H_"}</Token>
        </Line>
      </div>
    </CodeShell>
  );
}
