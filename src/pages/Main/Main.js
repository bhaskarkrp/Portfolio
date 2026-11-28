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
import { headerData } from "../../data/headerData";

function Main() {
  return (
    <div>
      <Helmet>
        <title>{headerData.name} - Portfolio</title>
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
        {/* {<Blog />} */}
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default Main;
