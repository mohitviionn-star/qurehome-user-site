import { useState } from "react";
import { useContent } from "../hooks/useContent.js";
import Html from "./Html.jsx";

export default function Faq() {
  const { c, list } = useContent();
  const items = list("faq.items");
  // First item open by default, matching the original.
  const [open, setOpen] = useState(0);

  return (
    <section className="relative py-[130px] z-[2] msm:!py-[90px] bg-cream" id="faq">
      <div className="max-w-[1240px] mx-auto pr-[44px] pl-[130px] relative mlg:!pl-[44px] msm:!px-[22px]">
        <div className="chapter-label"><strong>?</strong>&nbsp;&nbsp;QUESTIONS</div>

        <div className="grid grid-cols-[0.85fr_1.4fr] gap-20 items-start mlg:!grid-cols-1 mlg:!gap-14">
          <div className="rv [&_p]:font-fd [&_p]:italic [&_p]:text-[19px] [&_p]:text-ink-m [&_p]:leading-[1.7] [&_p]:mt-[22px] [&_p]:max-w-[340px]">
            <Html
              as="span"
              className="inline-block font-fm text-[11px] tracking-[2.5px] uppercase text-ink-l"
              value={c("faq.eyebrow")}
            />
            <Html
              as="h2"
              className="font-fd font-light leading-[1.12] tracking-[-0.4px] text-ink [&_em]:italic [&_.accent]:text-terra [&_.accent]:italic [&_.teal]:text-teal [&_.teal]:italic"
              style={{ fontSize: "clamp(34px, 4vw, 52px)", margin: "20px 0 8px" }}
              value={c("faq.heading")}
            />
            <Html as="p" value={c("faq.intro")} />
          </div>

          <div className="rv d1">
            {items.map((it, i) => (
              <div className="border-b border-rule py-[6px] first:border-t first:border-rule" key={i}>
                <button
                  className="group w-full grid grid-cols-[56px_1fr_36px] gap-[18px] items-center py-6 text-left transition-colors duration-200 msm:!grid-cols-[40px_1fr_32px]"
                  onClick={() => setOpen((cur) => (cur === i ? -1 : i))}
                >
                  <span className="font-fd italic font-bold text-[22px] text-terra">{String(i + 1).padStart(2, "0")}.</span>
                  <Html
                    as="span"
                    className="font-fd text-[21px] font-normal text-ink leading-[1.35] not-italic group-hover:text-terra msm:!text-[17px]"
                    value={it.q}
                  />
                  <span
                    className={`flex items-center justify-center w-8 h-8 border rounded-full text-[18px] leading-none transition-all duration-[0.35s] ease-brand ${
                      open === i
                        ? "rotate-45 bg-terra border-terra text-white"
                        : "border-ink text-ink"
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-[max-height] duration-[0.4s] ease-brand ${
                    open === i ? "max-h-[360px]" : "max-h-0"
                  }`}
                >
                  <Html
                    as="div"
                    className="pt-[6px] pb-7 pl-[74px] text-[15px] font-normal text-ink-m leading-[1.85] max-w-[88%] msm:!pl-[52px]"
                    value={it.a}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
