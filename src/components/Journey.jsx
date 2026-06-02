import { useContent } from "../hooks/useContent.js";
import Html from "./Html.jsx";

export default function Journey() {
  const { c, list } = useContent();
  const rows = list("journey.rows");
  const delays = ["d1", "d2", "d3", "d4"];

  return (
    <section className="relative py-[130px] z-[2] msm:py-[90px] bg-paper">
      <div className="max-w-[1240px] mx-auto pr-[44px] pl-[130px] relative mlg:!pl-[44px] msm:!px-[22px]">
        <div className="chapter-label"><strong>V.</strong>&nbsp;&nbsp;A STAY</div>

        <div className="rv">
          <Html as="span" className="inline-block font-fm text-[11px] tracking-[2.5px] uppercase text-ink-l" value={c("journey.eyebrow")} />
          <Html
            as="h2"
            className="font-fd font-light leading-[1.12] tracking-[-0.4px] text-ink"
            style={{ fontSize: "clamp(34px, 4vw, 52px)", margin: "20px 0 12px", maxWidth: "720px" }}
            value={c("journey.heading")}
          />
          <Html as="p" style={{ fontSize: "16px", color: "var(--ink-m)", maxWidth: "580px", lineHeight: 1.85 }} value={c("journey.intro")} />
        </div>

        <div className="grid grid-cols-[1fr] gap-0 mt-[56px] relative before:content-[''] before:absolute before:left-[140px] before:top-[30px] before:bottom-[30px] before:w-px before:bg-[repeating-linear-gradient(to_bottom,#1a1a1a_0_6px,transparent_6px_14px)] msm:before:left-[25px]">
          {rows.map((r, i) => (
            <div className={`grid grid-cols-[140px_0.8fr_1fr] gap-9 py-10 border-b border-rule items-start last:border-b-0 msm:!grid-cols-[50px_1fr] msm:!gap-[18px] rv ${delays[i % delays.length]}`} key={i}>
              <div
                className="font-fd text-2xl font-bold italic text-terra bg-paper pr-[14px] text-left relative z-[1] leading-[1.1] msm:!text-[28px] msm:w-[50px] [&_span]:block [&_span]:font-fb [&_span]:text-[11px] [&_span]:not-italic [&_span]:font-medium [&_span]:text-ink-l [&_span]:tracking-[1.5px] [&_span]:uppercase [&_span]:mt-[10px]"
                dangerouslySetInnerHTML={{ __html: `${r.roman}<span>${r.sub}</span>` }}
              />
              <Html as="h3" className="font-fd text-[26px] font-normal text-ink leading-[1.2] [&_em]:italic [&_em]:text-terra" value={r.title} />
              <Html as="p" className="text-[15px] font-light text-ink-m leading-[1.85] msm:!col-[1/-1] msm:!pt-[6px]" value={r.desc} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
