import React, { useContext, useEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from "react-router-dom";

import { ThemeContext } from "./contexts/ThemeContext";
import { Main, ProjectPage } from "./pages";
import { Skills, Education, Experience, Achievement, Services, Testimonials, GetTweets } from "./components";

import { BackToTop } from "./components";
import ScrollToTop from "./utils/ScrollToTop";

import "./App.css";

function App() {
  const { theme } = useContext(ThemeContext);

  console.log("%cBHASKAR KUMAR", `color:${theme.primary}; font-size:50px`);
  // console.log = console.warn = console.error = () => {};

  const isDark = theme.type === "dark";
  const themeVars = {
    "--accent": theme.primary,
    "--accent-soft": `${theme.primary}1f`,
    "--accent-border": `${theme.primary}59`,
    "--bg": theme.secondary,
    "--surface": isDark ? "#12151c" : "#ffffff",
    "--surface-2": isDark ? "#181c25" : "#f1f2f4",
    "--border": isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
    "--border-strong": isDark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.16)",
    "--text": theme.tertiary,
    "--muted": isDark ? "#9aa3b2" : "#5b6270",
  };

  // Applied to :root so portals (drawer, snackbar) also get the tokens
  useEffect(() => {
    Object.entries(themeVars).forEach(([key, value]) =>
      document.documentElement.style.setProperty(key, value)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  return (
    <div className="app">
      <Router>
        <ScrollToTop />
        <Switch>
          <Route path="/" exact component={Main} />
          {/* <Route path="/blog" exact component={BlogPage} /> */}
          <Route path="/#projects" exact component={ProjectPage} />
          <Route path="/#skills" exact component={Skills} />
          <Route path="/#education" exact component={Education} />
          <Route path="/#experience" exact component={Experience} />
          <Route path="/#achievement" exact component={Achievement} />
          <Route path="/#services" exact component={Services} />
          <Route path="/#testimonials" exact component={Testimonials} />
          <Route path="/projects" exact component={ProjectPage} />
          <Route path="/get-tweets" exact component={GetTweets} />

          <Redirect to="/" />
        </Switch>
      </Router>
      <BackToTop />
    </div>
  );
}

export default App;
