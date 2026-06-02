import { useContent } from "../hooks/useContent.js";
import Html from "./Html.jsx";

// Shared pull-quote divider. `prefix` is "quote1" or "quote2".
export default function QuoteRule({ prefix }) {
  const { c } = useContent();
  return (
    <div className="relative z-[2] py-20 px-11 text-center msm:py-[60px] msm:px-[22px]">
      <blockquote className="max-w-[880px] mx-auto font-fd italic font-light text-[clamp(24px,2.6vw,36px)] leading-[1.5] text-ink msm:text-[22px]">
        <span className="block font-fd text-[80px] font-bold text-terra leading-[0.5] mb-6">“</span>
        <Html as="span" value={c(`${prefix}.text`)} />
      </blockquote>
      <Html
        as="cite"
        className="block mt-7 font-fm text-[11px] not-italic text-ink-l tracking-[2px] uppercase"
        value={c(`${prefix}.cite`)}
      />
    </div>
  );
}
