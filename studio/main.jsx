import React, { Suspense, lazy, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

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
  const [night, setNight] = store("night", true),
    [pause, setPause] = store("pause", false),
    [hi, setHi] = store("hi", false);
  useEffect(() => {
    if (pause) return;
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const aura = document.createElement("div");
    aura.className = "studio-pointer-aura";
    aura.setAttribute("aria-hidden", "true");
    document.body.appendChild(aura);
    let frame = 0;
    const move = (event) => {
      if (event.pointerType !== "mouse" || !media.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        aura.style.setProperty("--pointer-x", `${event.clientX}px`);
        aura.style.setProperty("--pointer-y", `${event.clientY}px`);
        aura.classList.add("is-visible");
        aura.classList.toggle(
          "is-active",
          Boolean(
            event.target.closest?.(
              "a, button, input, select, textarea, summary, [role='button']",
            ),
          ),
        );
      });
    };
    const hide = () => aura.classList.remove("is-visible");
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", hide);
    document.addEventListener("pointerleave", hide);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", hide);
      document.removeEventListener("pointerleave", hide);
      aura.remove();
    };
  }, [pause]);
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
