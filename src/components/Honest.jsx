import { useContent } from "../hooks/useContent.js";
import Html from "./Html.jsx";

export default function Honest() {
  const { c, list } = useContent();
  const cells = list("honest.cells");

  return (
    <section className="relative py-[130px] z-[2] msm:!py-[90px] bg-terra text-cream overflow-hidden before:content-[''] before:absolute before:inset-0 before:[background:radial-gradient(circle_at_20%_30%,rgba(0,0,0,0.18),transparent_60%),radial-gradient(circle_at_80%_80%,rgba(0,0,0,0.2),transparent_55%)] before:pointer-events-none">
      <div className="relative z-[1] max-w-[1240px] mx-auto px-11 pl-[130px] mlg:!pl-11 msm:!px-[22px]">
        <div className="chapter-label"><strong>VII.</strong>&nbsp;&nbsp;HONEST</div>

        <div className="rv">
          <Html
            as="span"
            className="font-fm text-[11px] text-white/75 tracking-[3px] uppercase mb-8 inline-flex items-center gap-[14px] before:content-[''] before:w-9 before:h-px before:bg-white/60"
            value={c("honest.eyebrow")}
          />
          <Html
            as="h1"
            className="font-fd text-[clamp(40px,5vw,78px)] font-light leading-[1.08] tracking-[-1.2px] text-cream max-w-[980px] mb-[50px] [&_em]:italic [&_em]:text-amber [&_strong]:font-bold"
            value={c("honest.heading")}
          />
        </div>

        <div className="grid grid-cols-2 gap-0 border-t border-b border-white/20 msm:grid-cols-1 rv d1">
          {cells.map((cell, i) => (
            <div
              className="p-8 px-9 border-r border-b border-white/20 [&:nth-child(2n)]:border-r-0 [&:nth-last-child(-n+2)]:border-b-0 msm:!border-r-0 msm:!py-[22px] msm:!px-6 msm:[&:nth-last-child(-n+2)]:border-b msm:[&:nth-last-child(-n+2)]:border-white/20 msm:[&:last-child]:!border-b-0"
              key={i}
            >
              <div className="font-fm text-[11px] tracking-[2px] text-white/60 mb-3">{cell.no}</div>
              <Html
                as="p"
                className="font-fd text-[22px] italic text-cream leading-[1.4] msm:!text-[19px] [&_strong]:font-bold [&_strong]:not-italic [&_strong]:text-amber [&_strong]:mr-[6px]"
                value={cell.text}
              />
            </div>
          ))}
        </div>

        <Html
          as="p"
          className="mt-12 font-fd text-[22px] italic font-light text-cream leading-[1.55] max-w-[760px] [&_strong]:font-bold [&_strong]:not-italic [&_strong]:text-amber rv d2"
          value={c("honest.tail")}
        />
      </div>
    </section>
  );
}
