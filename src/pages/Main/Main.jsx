import React from "react";
import { Helmet } from "react-helmet";

import {
  Navbar,
  Footer,
  Landing,
  CaseStudies,
  Experience,
  Testimonials,
  Achievement,
  About,
  Projects,
  Services,
  Contacts,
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
        <CaseStudies />
        <Experience />
        <Testimonials />
        <Achievement />
        <About />
        <Projects />
        <Services />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default Main;
