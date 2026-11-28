import React from "react";
import { Helmet } from "react-helmet";

import {
  Navbar,
  Footer,
  Landing,
  About,
  Skills,
  Testimonials,
  Education,
  Experience,
  Contacts,
  Projects,
  Services,
  Achievement,
} from "../../components";

function Main() {
  return (
    <div>
      <Helmet>
        <title>
          Bhaskar Kumar - Frontend Engineer | React.js, Next.js Developer
          Portfolio
        </title>
      </Helmet>
      <Navbar />
      <main>
        <Landing />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Testimonials />
        <Achievement />
        <Projects />
        <Education />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default Main;
