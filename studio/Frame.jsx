import React, { useState } from "react";
import { Logo, Icon, Tools, Modal, useUI } from "./ui";
import { notice } from "./demo";
import {
  RotateCcw,
  PanelLeftClose,
  PanelLeftOpen,
  Menu,
  X,
  ArrowUpRight,
  ShieldCheck,
  FlaskConical,
} from "lucide-react";
export default function Frame({
  admin = false,
  nav,
  page,
  go,
  reset,
  children,
  actions,
  identity,
}) {
  const [mini, toggle] = useState(false),
    [open, show] = useState(false),
    [confirm, set] = useState(false);
  const { local, t } = useUI();
  const links = (
    <>
      {nav.map(([n, I, h]) => (
        <button
          key={n}
          title={n}
          aria-current={page === n ? "page" : undefined}
          onClick={() => {
            go(n);
            show(false);
          }}
        >
          <I />
          <span>{t(n, h)}</span>
        </button>
      ))}
    </>
  );
  return (
    <div className={"portal " + (mini ? "mini" : "")}>
      <div className="ribbon">
        <span>
          <FlaskConical />
          {notice}
        </span>
        <button onClick={() => set(true)}>
          <RotateCcw /> Reset Demo
        </button>
      </div>
      <aside>
        <Logo />
        <div className="sub">{admin ? "Admin preview" : "Client portal"}</div>
        <nav>{links}</nav>
        <div className="grow" />
        {local && (
          <a className="sideLink" href={admin ? "/client-demo" : "/admin-demo"}>
            <ShieldCheck />
            <span>{admin ? "Client demo" : "Admin preview"}</span>
          </a>
        )}
        <a className="sideLink" href="/">
          <ArrowUpRight />
          <span>Studio website</span>
        </a>
      </aside>
      <div className="workspace">
        <header className="between">
          <div className="row">
            <Icon
              label={mini ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => toggle(!mini)}
              data-desktop
            >
              {mini ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Icon>
            <Icon
              label="Open navigation"
              data-mobile
              onClick={() => show(true)}
            >
              <Menu />
            </Icon>
            <span className="crumb">
              {admin ? "Admin preview" : "Client portal"}　/
            </span>
            <b>{t(page, nav.find((x) => x[0] === page)?.[2])}</b>
          </div>
          <div className="row">
            <Tools />
            {actions}
            {identity}
          </div>
        </header>
        <main id="main" key={page} className="board stack enter">
          {children}
        </main>
      </div>
      {open && (
        <Modal title="Navigation" close={() => show(false)}>
          <nav className="mobileNav">
            {links}
            <a href="/">Studio website</a>
            {local && (
              <a href={admin ? "/client-demo" : "/admin-demo"}>
                {admin ? "Client demo" : "Admin preview"}
              </a>
            )}
          </nav>
          <Tools />
        </Modal>
      )}
      {confirm && (
        <Modal title="Reset Demo?" close={() => set(false)}>
          <p>
            This restores the fictional records and clears your changes in this
            workspace.
          </p>
          <button
            className="primary"
            onClick={() => {
              reset();
              set(false);
            }}
          >
            Restore sample data
          </button>
        </Modal>
      )}
    </div>
  );
}
