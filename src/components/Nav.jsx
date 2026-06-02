import { useEffect, useState } from "react";
import { useContent } from "../hooks/useContent.js";
import { mediaUrl } from "../api/client.js";
import Html from "./Html.jsx";

const bar = "block w-[22px] h-[1.6px] bg-ink transition-all duration-300";
const mobLink = "font-fd text-[28px] italic text-ink py-4 border-b border-rule";

export default function Nav() {
  const { c, list } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [mobOpen, setMobOpen] = useState(false);
  const links = list("nav.links");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobOpen ? "hidden" : "";
  }, [mobOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-[90] flex items-center justify-between px-[44px] msm:!px-[22px] border-b
          backdrop-blur-[14px] backdrop-saturate-[1.4] transition-all duration-[350ms] ease-brand msm:!py-[14px] ${
            scrolled
              ? "py-[19px] bg-[rgba(246,247,244,0.96)] border-rule"
              : "py-[27px] bg-[rgba(246,247,244,0.85)] border-transparent"
          }`}
      >
        <a href="#top" className="flex items-center gap-4">
          <img
            src={mediaUrl(c("brand.logoMain"))}
            alt="QureHome"
            className={`w-auto transition-[height] duration-300 ease-brand ${scrolled ? "h-9" : "h-11"}`}
          />
          <span className="font-fm text-[10.5px] uppercase tracking-[1.5px] text-ink-l border-l border-rule pl-[14px] ml-1 msm:hidden">
            <Html as="strong" className="text-terra font-medium" value={c("brand.navIssue")} />
          </span>
        </a>

        <ul className="flex items-center gap-7 list-none msm:hidden">
          {links.map((l, i) => (
            <li key={i}>
              <a href={l.href} className="font-fd text-[15px] italic text-ink-m relative transition-colors duration-[250ms] hover:text-terra">
                <Html as="span" value={l.label} />
              </a>
            </li>
          ))}
          <li>
            <a
              href={c("nav.ctaHref")}
              className="font-fb not-italic text-[13px] font-medium bg-ink text-paper px-[18px] py-[10px] rounded-[2px] tracking-[0.3px] transition-all duration-[250ms] hover:bg-terra hover:text-white"
            >
              <Html as="span" value={c("nav.ctaLabel")} />
            </a>
          </li>
        </ul>

        <button
          className="hidden msm:flex flex-col gap-[5px] p-1.5 cursor-pointer"
          aria-label="Menu"
          onClick={() => setMobOpen((o) => !o)}
        >
          <span className={`${bar} ${mobOpen ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`${bar} ${mobOpen ? "opacity-0" : ""}`} />
          <span className={`${bar} ${mobOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-[89] bg-paper pt-[110px] px-8 pb-8 flex flex-col transition-transform duration-[400ms] ease-brand ${
          mobOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {links.map((l, i) => (
          <a key={i} href={l.href} onClick={() => setMobOpen(false)} className={mobLink}>
            <Html as="span" value={l.label} />
          </a>
        ))}
        <a href={c("nav.ctaHref")} onClick={() => setMobOpen(false)} className={mobLink}>
          <Html as="span" value={c("nav.ctaLabel")} /> →
        </a>
      </div>
    </>
  );
}
