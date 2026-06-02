import { useContent } from "../hooks/useContent.js";
import Html from "./Html.jsx";

export default function Do() {
  const { c, list } = useContent();
  const provide = list("do.provideList");
  const arrange = list("do.arrangeList");

  return (
    <section className="relative py-[130px] z-[2] msm:py-[90px] bg-paper" id="do">
      <div className="max-w-[1240px] mx-auto pr-11 pl-[130px] relative mlg:!pl-11 msm:!px-[22px]">
        <div className="chapter-label"><strong>III.</strong>&nbsp;&nbsp;WHAT WE DO</div>

        <div className="rv">
          <Html as="span" className="inline-block font-fm text-[11px] tracking-[2.5px] uppercase text-amber-d" value={c("do.eyebrow")} />
          <Html
            as="h2"
            className="font-fd font-light leading-[1.12] tracking-[-0.4px] text-ink"
            style={{ fontSize: "clamp(34px, 4vw, 52px)", margin: "20px 0 14px", maxWidth: "880px" }}
            value={c("do.heading") + ' <span class="underline-doodle" style="display:inline-block;"></span>'}
          />
          <Html as="p" style={{ fontSize: "16px", color: "var(--ink-m)", lineHeight: 1.85, maxWidth: "640px" }} value={c("do.intro")} />
        </div>

        <div className="grid grid-cols-2 gap-[50px] mt-14 mlg:!grid-cols-1 mlg:!gap-[22px]">
          <div className="bg-cream border-t-4 border-terra pt-11 px-10 pb-9 relative rv d1">
            <div className="flex items-baseline justify-between mb-[30px] pb-4 border-b border-rule">
              <Html as="h3" className="font-fd text-[28px] font-normal italic text-ink flex-1 mr-4" value={c("do.provideTitle")} />
              <Html as="span" className="font-fm text-[10.5px] tracking-[2px] uppercase text-terra" value={c("do.provideTag")} />
            </div>
            <ul className="list-none">
              {provide.map((item, i) => <Html as="li" key={i} className="flex items-start gap-[14px] py-[14px] border-b border-dashed border-rule text-[15.5px] font-normal text-ink leading-[1.55] last:border-b-0 before:content-['✓'] before:text-terra before:flex-shrink-0 before:font-fd before:italic before:font-bold before:text-[18px] before:leading-[1.4] before:w-[22px]" value={item} />)}
            </ul>
          </div>

          <div className="bg-cream border-t-4 border-amber pt-11 px-10 pb-9 relative rv d2">
            <div className="flex items-baseline justify-between mb-[30px] pb-4 border-b border-rule">
              <Html as="h3" className="font-fd text-[28px] font-normal italic text-ink flex-1 mr-4" value={c("do.arrangeTitle")} />
              <Html as="span" className="font-fm text-[10.5px] tracking-[2px] uppercase text-amber-d" value={c("do.arrangeTag")} />
            </div>
            <ul className="list-none">
              {arrange.map((item, i) => <Html as="li" key={i} className="flex items-start gap-[14px] py-[14px] border-b border-dashed border-rule text-[15.5px] font-normal text-ink leading-[1.55] last:border-b-0 before:content-['→'] before:text-amber-d before:flex-shrink-0 before:font-fd before:italic before:font-bold before:text-[18px] before:leading-[1.4] before:w-[22px]" value={item} />)}
            </ul>
          </div>

          <Html as="p" className="col-[1/-1] text-center font-fd italic text-[18px] text-ink-m max-w-[720px] mt-[30px] mx-auto mb-0 py-[22px] px-7 border-t border-b border-ink rv d3" value={c("do.footnote")} />
        </div>
      </div>
    </section>
  );
}
