import React, { useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Icon, Modal } from "./ui";
import {
  catalog,
  servicePath,
  businessNumber,
  whatsapp,
  industries,
  slug,
} from "./data";
export default function Chat({ brief }) {
  const [open, set] = useState(false),
    [q, ask] = useState("");
  const terms = q
    .toLowerCase()
    .split(/\W+/)
    .filter((n) => n.length > 1);
  const items = catalog
    .map((x) => [
      x,
      terms.filter((n) => x.name.toLowerCase().includes(n)).length,
    ])
    .sort((a, b) => b[1] - a[1])
    .filter((x) => x[1])
    .slice(0, 3);
  const industry = industries.find((n) =>
    terms.some((w) => n.toLowerCase().includes(w)),
  );
  return (
    <>
      <div className="floating">
        <Icon label="Service assistant" onClick={() => set(true)}>
          <MessageCircle />
        </Icon>
        <a aria-label="WhatsApp enquiry" href={whatsapp(businessNumber, brief)}>
          <FaWhatsapp />
        </a>
      </div>
      {open && (
        <Modal title="Service assistant" close={() => set(false)}>
          <p>
            Local guide · Tell me what you need. Leave personal details out.
          </p>
          <form
            className="row"
            onSubmit={(e) => {
              e.preventDefault();
              ask(e.target.elements.goal.value.trim());
            }}
          >
            <input
              aria-label="Business goal"
              name="goal"
              maxLength="250"
              required
              placeholder="I need a salon website"
            />
            <Icon label="Ask">
              <Send />
            </Icon>
          </form>
          {q && (
            <>
              <div className="bubble mine">{q}</div>
              <b>
                {items.length
                  ? "These services may fit your brief."
                  : "Try the guided questions to narrow your options."}
              </b>
              {items.map(([x]) => (
                <a className="text" key={x.id} href={servicePath(x)}>
                  {x.name}
                </a>
              ))}
              {industry && (
                <a href={"/industries/" + slug(industry)}>
                  Open {industry} prototype ↗
                </a>
              )}
            </>
          )}
          <a href="/discover">Start guided discovery →</a>
          <a
            className="primary"
            href={whatsapp(businessNumber, brief + "\n" + q)}
          >
            Discuss on WhatsApp
          </a>
        </Modal>
      )}
    </>
  );
}
