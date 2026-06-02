import { useContent } from "../hooks/useContent.js";
import Html from "./Html.jsx";

export default function Location() {
  const { c, list } = useContent();
  const distances = list("location.distances");

  return (
    <section className="relative py-[130px] z-[2] msm:py-[90px] bg-paper-2" id="location">
      <div className="max-w-[1240px] mx-auto pr-[44px] pl-[130px] relative mlg:!pl-[44px] msm:!px-[22px]">
        <div className="chapter-label"><strong>VI.</strong>&nbsp;&nbsp;WHERE</div>

        <div className="rv">
          <Html as="span" className="inline-block font-fm text-[11px] tracking-[2.5px] uppercase text-ink-l" value={c("location.eyebrow")} />
          <Html
            as="h2"
            className="font-fd font-light leading-[1.12] tracking-[-0.4px] text-ink"
            style={{ fontSize: "clamp(34px, 4vw, 52px)", margin: "20px 0 12px", maxWidth: "720px" }}
            value={c("location.heading")}
          />
          <Html as="p" style={{ fontSize: "16px", color: "var(--ink-m)", maxWidth: "580px", lineHeight: 1.85 }} value={c("location.intro")} />
        </div>

        <div className="grid grid-cols-2 gap-[70px] items-center mt-[50px] mlg:!grid-cols-1 mlg:!gap-[56px]">
          <div className="bg-cream p-10 relative border border-rule rv d1">
            <Html as="h3" className="font-fd italic text-[26px] text-ink mb-[22px] pb-[16px] border-b border-rule" value={c("location.cardTitle")} />
            <ul className="list-none">
              {distances.map((d, i) => (
                <li className="flex justify-between items-baseline py-[14px] border-b border-dashed border-rule text-[14.5px] text-ink last:border-b-0" key={i}>
                  <span>{d.place}</span>
                  <span className="flex-1 border-b border-dotted border-ink-l mx-[12px] translate-y-[-4px]"></span>
                  <span className="font-fd italic font-bold text-terra text-[17px]">{d.time}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 px-5 py-[18px] bg-paper text-[13.5px] text-ink-m leading-[1.7] border-l-[3px] border-terra">
              <Html as="strong" className="block font-fd italic text-[18px] text-ink mb-[4px]" value={c("location.addressTitle")} />
              <Html as="span" value={c("location.addressLine")} />
            </div>
          </div>

          <div className="relative aspect-[4/5] border-[12px] border-cream shadow-[0_24px_60px_rgba(0,0,0,0.12)] rotate-[-1deg] overflow-hidden [&_iframe]:w-full [&_iframe]:h-full [&_iframe]:border-0 [&_iframe]:block rv d2">
            <iframe
              src={c("location.mapSrc")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Map · Bannerghatta Road, Bengaluru"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
