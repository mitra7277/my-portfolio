import React, {
  createContext,
  useContext,
  useRef,
  useState,
  useEffect,
} from "react";
import {
  Moon,
  Sun,
  Pause,
  Play,
  X,
  ArrowUpRight,
  Languages,
  Download,
} from "lucide-react";
export const Context = createContext({});
export const useUI = () => useContext(Context);
export const path = location.pathname.replace(/\/+$/, "") || "/";
export function store(key, seed) {
  const k = "mk.v1." + key;
  const [v, set] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(k)) ?? seed;
    } catch {
      return seed;
    }
  });
  useEffect(() => {
    try {
      sessionStorage.setItem(k, JSON.stringify(v));
    } catch {}
  }, [v, k]);
  return [v, set];
}
export const Logo = () => (
  <a className="brand" href="/">
    <img width="36" height="36" alt="" src="/mark.svg" />
    Mitranjan<span>Studio</span>
  </a>
);
export function Icon({ label, children, ...rest }) {
  return (
    <button className="icon" title={label} aria-label={label} {...rest}>
      {children}
    </button>
  );
}
export function Tools() {
  const { night, setNight, pause, setPause, hi, setHi } = useUI();
  return (
    <div className="row tools">
      <Icon
        label={night ? "Light mode" : "Dark mode"}
        onClick={() => setNight(!night)}
      >
        {night ? <Sun /> : <Moon />}
      </Icon>
      <Icon
        label={pause ? "Resume motion" : "Pause motion"}
        onClick={() => setPause(!pause)}
      >
        {pause ? <Play /> : <Pause />}
      </Icon>
      <button
        className="lang"
        onClick={() => setHi(!hi)}
        lang={hi ? "en" : "hi"}
      >
        {hi ? "EN" : "हिं"}
      </button>
    </div>
  );
}
export function Modal({ title, close, children }) {
  const ref = useRef();
  React.useLayoutEffect(() => {
    const d = ref.current;
    const opener = document.activeElement;
    d.showModal();
    return () => {
      d.close();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);
  function cycleFocus(event) {
    if (event.key !== "Tab") return;
    const controls = [
      ...ref.current.querySelectorAll(
        'button:enabled, input:enabled, a[href], select:enabled, textarea:enabled, summary, [tabindex="0"]',
      ),
    ].filter((node) => node.getClientRects().length);
    const first = controls[0],
      last = controls.at(-1);
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }
  return (
    <dialog
      ref={ref}
      onKeyDown={cycleFocus}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="stack">
        <div className="between">
          <h2>{title}</h2>
          <Icon label="Close dialog" onClick={close}>
            <X />
          </Icon>
        </div>
        {path.endsWith("-demo") && (
          <small className="demo-reminder">
            Interactive Demo — No real transactions or client records.
          </small>
        )}
        {children}
      </div>
    </dialog>
  );
}
export const State = ({ children }) => (
  <span
    className={
      "status " +
      (/Paid|Live|Active|Completed|Approved|Resolved|Available/.test(children)
        ? "green"
        : /Pending|Await|Due|Open|Partial/.test(children)
          ? "gold"
          : "")
    }
  >
    {children}
  </span>
);
export const Empty = ({ children }) => (
  <div className="empty" role="status">
    {children || "No matching records. Try another search."}
  </div>
);
export function Select({ label, value, onChange, items }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {items.map((x) =>
        Array.isArray(x) ? (
          <option key={x[0]} value={x[0]}>
            {x[1]}
          </option>
        ) : (
          <option key={x}>{x}</option>
        ),
      )}
    </select>
  );
}
export function PDFButton({ title, lines, label = "Download PDF" }) {
  const [state, set] = useState("");
  return (
    <button
      className="outline"
      disabled={state === "Preparing…"}
      onClick={async () => {
        set("Preparing…");
        try {
          await (await import("./pdf")).download(title, lines);
          set("");
        } catch {
          set("Retry download");
        }
      }}
    >
      <Download />
      {state || label}
    </button>
  );
}
