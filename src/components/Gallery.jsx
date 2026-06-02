import { useContent } from "../hooks/useContent.js";
import { mediaUrl } from "../api/client.js";
import Html from "./Html.jsx";

// Reveal delay pattern matching the original markup per gallery cell.
const DELAY = { g1: "d1", g2: "d2", g3: "d3", g4: "", g5: "d1", g6: "d2", g7: "", g8: "d1" };

// .g1..g8 grid spans across breakpoints: base 12-col, mlg 6-col, msm 2-col.
const SPAN = {
  g1: "col-span-7 row-span-2 mlg:!col-span-6 mlg:!row-span-2 msm:!col-span-2 msm:!row-span-2",
  g2: "col-span-5 mlg:!col-span-3 msm:!col-span-1 msm:!row-span-1",
  g3: "col-span-5 mlg:!col-span-3 msm:!col-span-1 msm:!row-span-1",
  g4: "col-span-4 mlg:!col-span-2 msm:!col-span-1 msm:!row-span-1",
  g5: "col-span-4 mlg:!col-span-2 msm:!col-span-1 msm:!row-span-1",
  g6: "col-span-4 mlg:!col-span-2 msm:!col-span-1 msm:!row-span-1",
  g7: "col-span-6 mlg:!col-span-3 msm:!col-span-1 msm:!row-span-1",
  g8: "col-span-6 mlg:!col-span-3 msm:!col-span-1 msm:!row-span-1",
};

export default function Gallery() {
  const { c, list } = useContent();
  const items = list("gallery.items");

  return (
    <section
      className="relative z-[2] overflow-hidden bg-ink text-cream py-[130px] msm:!py-[90px] before:content-[''] before:absolute before:inset-0 before:pointer-events-none before:bg-[radial-gradient(ellipse_60%_60%_at_15%_25%,rgba(199,71,58,0.14),transparent_60%),radial-gradient(ellipse_50%_55%_at_85%_80%,rgba(242,178,51,0.09),transparent_55%)]"
      id="gallery"
    >
      <div className="relative z-[1] max-w-[1240px] mx-auto pr-[44px] pl-[130px] mlg:!pl-[44px] msm:!pl-[22px] msm:!pr-[22px]">
        <div className="chapter-label"><strong>IV.</strong>&nbsp;&nbsp;THE HOME</div>

        <div className="rv flex justify-between items-end mb-[56px] flex-wrap gap-[22px]">
          <div>
            <Html
              as="span"
              className="inline-block font-fm text-[11px] tracking-[2.5px] uppercase text-amber"
              value={c("gallery.eyebrow")}
            />
            <Html
              as="h2"
              className="font-fd font-light leading-[1.12] tracking-[-0.4px] text-cream [&_em]:text-amber [&_em]:italic"
              style={{ fontSize: "clamp(34px, 4vw, 52px)", margin: "20px 0 12px" }}
              value={c("gallery.heading")}
            />
            <Html as="p" className="!text-[rgba(252,247,238,0.62)]" style={{ fontSize: "15.5px", maxWidth: "560px", lineHeight: 1.85 }} value={c("gallery.intro")} />
          </div>
          <Html
            as="span"
            className="inline-flex items-center gap-[10px] font-fm text-[11px] text-[rgba(252,247,238,0.55)] tracking-[1.5px] uppercase before:content-['◆'] before:text-[9px] before:text-amber"
            value={c("gallery.cue")}
          />
        </div>

        <div className="grid grid-cols-12 auto-rows-[230px] gap-[14px] mlg:!grid-cols-6 mlg:!auto-rows-[200px] msm:!grid-cols-2 msm:!auto-rows-[160px] msm:!gap-[10px]">
          {items.map((it, i) => {
            const delay = DELAY[it.cls] ?? "";
            const span = SPAN[it.cls] ?? "";
            return (
              <figure
                className={`group relative overflow-hidden rounded-[4px] bg-[rgba(0,0,0,0.4)] cursor-pointer isolate rv ${span} ${delay}`.trim()}
                key={i}
              >
                <img
                  className="w-full h-full object-cover filter saturate-[0.92] brightness-[0.96] transition-[transform,filter] duration-[900ms] ease-brand group-hover:scale-[1.06] group-hover:saturate-[1.05] group-hover:brightness-100"
                  src={mediaUrl(it.img)}
                  alt={it.alt || ""}
                />
                {it.corner && (
                  <span className="absolute top-[14px] left-[14px] font-fm text-[10.5px] text-[rgba(252,247,238,0.7)] tracking-[2px] uppercase bg-[rgba(0,0,0,0.36)] [backdrop-filter:blur(8px)] [-webkit-backdrop-filter:blur(8px)] py-[6px] px-[12px] rounded-[100px] z-[2]">
                    {it.corner}
                  </span>
                )}
                <figcaption className="absolute left-0 right-0 bottom-0 pt-[28px] px-[24px] pb-[22px] bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.7)_70%,rgba(0,0,0,0.85)_100%)] z-[2] pointer-events-none">
                  <Html
                    as="div"
                    className="font-fd text-[22px] font-medium text-cream leading-[1.2] mb-[4px] tracking-[-0.2px] msm:!text-[17px]"
                    value={it.name}
                  />
                  <Html
                    as="div"
                    className="font-fd italic text-[14.5px] text-[rgba(252,247,238,0.85)] leading-[1.5] opacity-0 max-h-0 overflow-hidden translate-y-[6px] transition-[opacity,max-height,transform] duration-[450ms] ease-brand group-hover:opacity-100 group-hover:max-h-[80px] group-hover:translate-y-0 msm:!text-[12.5px]"
                    value={it.line}
                  />
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
