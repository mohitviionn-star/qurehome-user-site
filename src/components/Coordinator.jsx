import { useEffect, useRef, useState } from "react";
import { useContent } from "../hooks/useContent.js";
import Html from "./Html.jsx";

export default function Coordinator() {
  const { c } = useContent();
  const [show, setShow] = useState(false);
  const [greet, setGreet] = useState(false);
  const greetedRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 300) setShow(true);
      if (!greetedRef.current && y > 1200) {
        greetedRef.current = true;
        setGreet(true);
        setTimeout(() => setGreet(false), 9000);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside
      className={`fixed bottom-6 right-6 z-[80] flex flex-col items-end gap-3 pointer-events-none transition-[opacity,transform] duration-500 ease-brand ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
      }`}
      id="coord"
      aria-label="Your coordinator"
    >
      <div
        className={`pointer-events-auto bg-cream text-ink pt-[14px] pr-[18px] pb-[14px] pl-5 rounded-[16px_16px_4px_16px] font-fd italic text-[14.5px] leading-[1.45] max-w-[260px] shadow-[0_18px_40px_rgba(0,0,0,0.18)] border border-rule relative [&_strong]:font-bold [&_strong]:not-italic [&_strong]:text-terra ${
          greet ? "block animate-bubble-in" : "hidden"
        }`}
        id="coordGreeting"
      >
        <button
          className="absolute top-1.5 right-2 text-[14px] leading-none text-ink-l font-fb bg-transparent border-none p-1 hover:text-terra"
          aria-label="Dismiss"
          onClick={() => setGreet(false)}
        >
          ×
        </button>
        <Html as="span" value={c("coord.greeting")} />
      </div>
      <a
        className="pointer-events-auto flex items-center gap-3 pt-3 pr-[18px] pb-3 pl-3 bg-ink text-cream rounded-[100px] shadow-[0_14px_36px_rgba(0,0,0,0.28)] transition-all duration-300 ease-brand no-underline cursor-pointer hover:bg-terra hover:-translate-y-0.5 hover:shadow-[0_20px_50px_rgba(199,71,58,0.4)]"
        href={c("coord.whatsapp")}
        target="_blank"
        rel="noopener"
      >
        <div className="w-[38px] h-[38px] rounded-full bg-amber text-ink font-fd italic font-bold text-[16px] flex items-center justify-center shrink-0">
          {c("coord.avatar")}
        </div>
        <div className="flex flex-col gap-0.5 pr-1">
          <Html
            as="div"
            className="font-fb text-[12.5px] font-medium tracking-[0.2px]"
            value={c("coord.name")}
          />
          <div className="font-fb text-[11px] text-white/65 flex items-center gap-1.5">
            <span className="w-[7px] h-[7px] rounded-full bg-[#2dd66b] shadow-[0_0_0_0_rgba(45,214,107,0.7)] animate-dot-pulse"></span>{" "}
            <Html as="span" value={c("coord.status")} />
          </div>
        </div>
      </a>
    </aside>
  );
}
