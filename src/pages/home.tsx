import React from "react";

import Hero from "../sections/Hero";
import About from "../sections/About";

export default function Home(): React.JSX.Element {
  return (
    <div>
      <Hero />
      <About />
      <footer />
    </div>
  );
}