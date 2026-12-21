import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, Send, Trash2, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Icon, Modal, store, useUI } from "./ui";
import { servicePath, businessNumber, whatsapp, industries } from "./data";
import { respond } from "./assistant";
import { proposedRates, formatINR } from "../src/data/estimate";
export default function Chat({ brief }) {
  const [open, set] = useState(false),
    [history, save] = store("assistant", []),
    [consent, allow] = useState(false),
    [limit, warn] = useState(false);
  const { t } = useUI(),
    box = useRef(),
    sent = useRef([]);
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight;
  }, [history, open]);
  function ask(q) {
    q = q.trim().slice(0, 250);
    if (!q) return;
    const now = Date.now();
    sent.current = sent.current.filter((x) => now - x < 10000);
    if (sent.current.length >= 10) {
      warn(true);
      return;
    }
    sent.current.push(now);
    warn(false);
    allow(false);
    const last = history.at(-1),
      r = respond(q, last);
    save(
      [
        ...history,
        { q, ids: r.ids, j: r.j, context: { ids: last?.ids, j: last?.j } },
      ].slice(-12),
    );
  }
  const last = history.at(-1),
    current = last && respond(last.q, last.context);
  const message = [
    brief,
    ...history.slice(-3).map((x) => x.q),
    current?.items.map((x) => x.name).join(", "),
    industries[current?.j],
  ]
    .filter(Boolean)
    .join("\n");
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
        <Modal
          title={t("Service assistant", "सेवा सहायक")}
          close={() => {
            set(false);
            allow(false);
          }}
        >
          <div className="assistant">
            <div className="between">
              <b>
                {t(
                  "Automated • Local rules • No AI",
                  "स्वचालित • स्थानीय नियम • एआई नहीं",
                )}
              </b>
              <Icon
                label="Clear conversation"
                onClick={() => {
                  save([]);
                  allow(false);
                  warn(false);
                }}
              >
                <Trash2 />
              </Icon>
            </div>
            <small>
              {t(
                "Last 12 questions stay in this tab. Omit personal details.",
                "इस टैब में आखिरी 12 सवाल रहते हैं। निजी जानकारी न लिखें।",
              )}
            </small>
            <div
              className="thread"
              ref={box}
              role="log"
              aria-label="Conversation"
            >
              {!history.length && (
                <div className="answer">
                  {t(
                    "What would you like to build? Try “kirana stock”, “सैलून बुकिंग” or any of 599 services.",
                    "क्या बनाना है? “किराना स्टॉक” या “सैलून बुकिंग” लिखें।",
                  )}
                </div>
              )}
              {history.map(({ q, context }, i) => {
                const r = respond(q, context),
                  web = r.items.some((x) => x.num === "01") || r.j === 10;
                return (
                  <div key={i + q} className="turn">
                    <div className="bubble mine">{q}</div>
                    <div className="answer">
                      {r.unknown ? (
                        <>
                          {t(
                            "I couldn’t match that. Try a shorter keyword or use the guided questions.",
                            "मेल नहीं मिला। एक छोटा शब्द लिखें या सुझाव देखें।",
                          )}{" "}
                          <a href="/discover">
                            {t("Find services", "सुझाव देखें")} →
                          </a>
                        </>
                      ) : (
                        <>
                          {r.price ? (
                            <p>
                              {web
                                ? t(
                                    "Starter website estimate from ",
                                    "वेबसाइट का अनुमान ",
                                  ) +
                                  formatINR(proposedRates.starter) +
                                  t(". Scope changes the total.", " से।")
                                : t(
                                    "Custom services need a written quote. The calculator estimates websites.",
                                    "अन्य सेवाओं के लिए कोटेशन लें। कैलकुलेटर वेबसाइट का अनुमान देता है।",
                                  )}
                            </p>
                          ) : (
                            r.items.length > 0 &&
                            t(
                              "These services may fit your brief.",
                              "ये सेवाएँ आपके लिए उपयोगी हो सकती हैं।",
                            )
                          )}
                          {r.links.map((x) => (
                            <a key={x.path} className="text" href={x.path}>
                              {x.name} ↗
                            </a>
                          ))}
                          {r.items.map((x) => (
                            <a
                              key={x.id}
                              className="text"
                              href={servicePath(x)}
                            >
                              {x.name} ↗
                            </a>
                          ))}
                          {(r.demo || r.j >= 0) && (
                            <a className="text" href={r.tool}>
                              KhataSaathi · {industries[r.j] || "12 tools"} ·
                              Demo ↗
                            </a>
                          )}
                          {r.price && (
                            <a className="text" href="/pricing">
                              {t("Calculate estimate", "अनुमान लगाएँ")} →
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="row wrap">
              {[
                t("Website", "वेबसाइट"),
                t("Pricing", "कीमत"),
                t("KhataSaathi demo", "डेमो"),
                t("Logo design", "लोगो डिजाइन"),
              ].map((q) => (
                <button className="chip" key={q} onClick={() => ask(q)}>
                  {q}
                </button>
              ))}
            </div>
            <form
              className="row"
              onSubmit={(e) => {
                e.preventDefault();
                ask(e.target.elements.goal.value);
                e.target.reset();
              }}
            >
              <input
                name="goal"
                aria-label="Business goal"
                required
                maxLength="250"
                placeholder={t(
                  "Ask in English, Hindi or Hinglish",
                  "अपना सवाल लिखें",
                )}
              />
              <Icon label="Ask">
                <Send />
              </Icon>
            </form>
            {limit && (
              <small role="alert">
                Please wait 10 seconds before trying again.
              </small>
            )}
            {last && (
              <>
                <label className="row">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => allow(e.target.checked)}
                  />
                  {t(
                    "Include my brief, last 3 questions and suggestions in a WhatsApp draft.",
                    "WhatsApp ड्राफ़्ट में विवरण, अंतिम 3 सवाल और सुझाव जोड़ें।",
                  )}
                </label>
                {consent && (
                  <a
                    className="primary"
                    href={whatsapp(businessNumber, message)}
                  >
                    WhatsApp <ArrowUpRight />
                  </a>
                )}
              </>
            )}
            <div className="between">
              <a className="text" href="/services">
                599 {t("services", "सेवाएँ")}
              </a>
              <a className="text" href="/pricing">
                {t("Estimate", "अनुमान")} →
              </a>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
