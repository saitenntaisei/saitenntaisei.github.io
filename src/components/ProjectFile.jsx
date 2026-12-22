import React from "react";
import CodeShell from "../code/CodeShell.jsx";
import Line from "../code/Line.jsx";
import Token from "../code/Token.jsx";
import Footer from "../code/Footer.jsx";

export default function ProjectFile({ project }) {
  const { id, title, stack, media } = project;
  const name = id.replaceAll("-", "_");
  return (
    <CodeShell
      footer={<Footer />}
      hero={
        <div className="px-4 pb-6 flex justify-center">
          {media.type === "video" ? (
            <div className="relative aspect-square w-full max-w-sm sm:max-w-lg overflow-clip">
              <video
                src={media.src}
                aria-label={media.alt}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 h-full max-w-none rounded-lg border border-[#30363d]"
                autoPlay
                loop
                muted
                playsInline
              />
            </div>
          ) : (
            <img
              src={media.src}
              alt={media.alt}
              className="w-full max-w-2xl rounded-lg border border-[#30363d]"
            />
          )}
        </div>
      }
    >
      <div className="px-4 py-4">
        <Line n={1}>
          <Token kind="ty">project::PersonalProject</Token>{" "}
          <Token kind="nm">{name}</Token>{" = {"}
        </Line>
        <Line n={2}>
          {"    ."}<Token kind="nm">title</Token>{" = "}
          <Token kind="st">{`"${title}"`}</Token>,
        </Line>
        <Line n={3}>
          {"    ."}<Token kind="nm">stack</Token>{" = {"}
        </Line>
        {stack.map(({ type, member }, index) => (
          <Line key={`${type}-${member}`} n={4 + index}>
            {"        "}<Token kind="ty">{`project::${type}`}</Token>::
            <Token kind="nm">{member}</Token>,
          </Line>
        ))}
        <Line n={4 + stack.length}>{"    },"}</Line>
        {["software", "hardware"].map((field, index) => (
          <Line key={field} n={5 + stack.length + index}>
            {"    ."}<Token kind="nm">{field}</Token>{" = "}
            <a
              href={project[field]}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              <Token kind="st">{`"${project[field]}"`}</Token>
            </a>
            ,
          </Line>
        ))}
        <Line n={7 + stack.length}>{"};"}</Line>
      </div>
    </CodeShell>
  );
}
