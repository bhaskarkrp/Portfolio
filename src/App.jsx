import React, { Suspense, lazy, useContext, useLayoutEffect } from "react";
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from "react-router-dom";

import { ThemeContext } from "./contexts/ThemeContext";
import Main from "./pages/Main/Main";
import BackToTop from "./components/BackToTop/BackToTop";

// Secondary pages load on demand to keep the home page bundle small
const ProjectPage = lazy(() => import("./pages/Project/ProjectPage"));
const GetTweets = lazy(() => import("./components/GetTweets/GetTweets"));
import ScrollToTop from "./utils/ScrollToTop";

import "./App.css";

function App() {
  const { theme } = useContext(ThemeContext);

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
    "--on-accent": isDark ? "#0b0d12" : "#ffffff",
  };

  // Applied to :root so portals (drawer, snackbar) also get the tokens.
  // Layout effect avoids a flash of the wrong colours on theme change.
  useLayoutEffect(() => {
    Object.entries(themeVars).forEach(([key, value]) =>
      document.documentElement.style.setProperty(key, value)
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme]);

  return (
    <div className="app">
      <Router>
        <ScrollToTop />
        <Suspense fallback={null}>
          <Switch>
            <Route path="/" exact component={Main} />
            <Route path="/projects" exact component={ProjectPage} />
            <Route path="/get-tweets" exact component={GetTweets} />
            <Redirect to="/" />
          </Switch>
        </Suspense>
      </Router>
      <BackToTop />
    </div>
  );
}

export default App;
