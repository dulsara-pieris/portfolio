import React from "react";

import AboutMe from "../sections/AboutMe";
import Skills from "../sections/skills";
import GithubContribution from "../components/GithubContribution";

export default function Home(): React.JSX.Element {
  return (
    <div>
        <AboutMe />
        <Skills />
        <GithubContribution />
      <footer />
    </div>
  );
}