import React from "react";
import Token from "../code/Token.jsx";

export default function ProjectLink({ id }) {
  return (
    <a href={`/projects/${id}/`} className="hover:underline">
      <Token kind="nm">{id.replaceAll("-", "_")}</Token>
    </a>
  );
}
