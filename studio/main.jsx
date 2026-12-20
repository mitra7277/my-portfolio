import React, { Suspense, lazy, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./style.css";
import { Context, store, path } from "./ui";
const Portal = lazy(() => import("./Portal"));
const Site = lazy(() => import("./Site"));
const local =
  import.meta.env.MODE === "private" &&
  ["localhost", "127.0.0.1"].includes(location.hostname);
const Admin =
  import.meta.env.MODE === "private" ? lazy(() => import("./Admin")) : null;
function Root() {
  const [night, setNight] = store("night", false),
    [pause, setPause] = store("pause", false),
    [hi, setHi] = store("hi", false);
  document.documentElement.dataset.theme = night ? "night" : "day";
  document.documentElement.dataset.pause = pause ? "yes" : "no";
  document.documentElement.lang = hi ? "hi" : "en";
  const t = (a, b) => (hi && b ? b : a);
  return (
    <Context.Provider
      value={{ night, setNight, pause, setPause, hi, setHi, t, local }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Suspense
        fallback={
          <div className="skeleton" role="status">
            Loading workspace…
          </div>
        }
      >
        {path === "/client-demo" ? (
          <Portal />
        ) : local && path === "/admin-demo" ? (
          <Admin />
        ) : (
          <Site />
        )}
      </Suspense>
    </Context.Provider>
  );
}
createRoot(document.getElementById("root")).render(<Root />);
