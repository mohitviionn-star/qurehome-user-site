import { useContent } from "../hooks/useContent.js";
import Html from "./Html.jsx";

export default function Audience() {
  const { c, list } = useContent();
  const cards = list("audience.cards");
  const delays = ["d1", "d2", "d3", "d4"];

  return (
    <section className="relative py-[130px] z-[2] msm:py-[90px] bg-cream" id="audience">
      <div className="max-w-[1240px] mx-auto pr-11 pl-[130px] relative mlg:!pl-11 msm:!px-[22px]">
        <div className="chapter-label"><strong>II.</strong>&nbsp;&nbsp;WHO IT'S FOR</div>

        <div className="rv">
          <Html as="span" className="inline-block font-fm text-[11px] tracking-[2.5px] uppercase text-terra" value={c("audience.eyebrow")} />
          <Html
            as="h2"
            className="font-fd font-light leading-[1.12] tracking-[-0.4px] text-ink"
            style={{ fontSize: "clamp(34px, 4vw, 52px)", margin: "20px 0 10px", maxWidth: "880px" }}
            value={c("audience.heading")}
          />
        </div>

        <div className="grid grid-cols-2 gap-7 mt-12 mlg:!grid-cols-1 mlg:!gap-[22px]">
          {cards.map((card, i) => (
            <article className={`bg-paper pt-[38px] px-[38px] pb-8 border border-rule relative transition-all duration-[0.4s] ease-brand overflow-hidden after:content-[''] after:absolute after:-top-[14px] after:-right-[14px] after:w-14 after:h-14 after:bg-paper after:border-b after:border-l after:border-rule after:rotate-45 after:shadow-[-2px_2px_4px_rgba(0,0,0,0.03)] hover:bg-cream hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(0,0,0,0.07)] rv ${delays[i % delays.length]}`} key={i}>
              <div className="font-fm text-[11px] text-ink-l tracking-[2px] mb-[18px]">{card.no}</div>
              <Html as="p" className="font-fd text-2xl font-normal italic text-terra mb-4" value={card.greet} />
              <Html as="p" className="text-[15px] font-light text-ink-m leading-[1.85] mb-[18px]" value={card.body} />
              <span className="inline-block font-fm text-[10.5px] text-ink tracking-[1.5px] uppercase pt-[14px] border-t border-rule mt-1.5 before:content-['—_'] before:text-terra">{card.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
