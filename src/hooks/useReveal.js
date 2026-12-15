import { useEffect, useRef } from "react";

const revealSelector = [
  ".section-heading",
  ".section-kicker-row",
  ".capability-item",
  ".project-card",
  ".service-card",
  ".demo-browser",
  ".process-step",
  ".about-heading",
  ".about-content",
  ".skill-group",
  ".experience-item",
  ".education-record",
  ".certification-panel",
  ".achievement-panel",
  ".estimator-layout",
  ".faq-item",
  ".contact-aside",
  ".contact-form",
  ".project-detail-header",
  ".project-detail > .project-visual",
  ".project-gallery .project-visual",
  ".project-case-content section",
  ".project-facts",
  ".related-links a",
].join(",");

export default function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      root.querySelectorAll(revealSelector).forEach((item) => {
        item.dataset.motionReveal = "visible";
      });
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.motionReveal = "visible";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );

    const scan = (nodes) => {
      const candidates = [];
      nodes.forEach((node) => {
        if (!(node instanceof Element)) return;
        if (node.matches(revealSelector)) candidates.push(node);
        candidates.push(...node.querySelectorAll(revealSelector));
      });

      candidates.forEach((item) => {
        if (item.dataset.motionReveal) return;
        const siblings = Array.from(item.parentElement?.children || []);
        const index = siblings.indexOf(item);
        item.style.setProperty("--motion-reveal-delay", `${(index % 4) * 55}ms`);
        item.dataset.motionReveal = "pending";
        observer.observe(item);
      });
    };

    scan([root]);
    const mutations = new MutationObserver((records) => {
      const addedNodes = records.flatMap((record) => Array.from(record.addedNodes));
      scan(addedNodes);
    });
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return ref;
}