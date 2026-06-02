import { useContent } from "../hooks/useContent.js";
import { mediaUrl } from "../api/client.js";
import Html from "./Html.jsx";

const FADE = { "0.3s": "animate-fade-1", "0.55s": "animate-fade-2", "0.7s": "animate-fade-3", "0.85s": "animate-fade-4", "1s": "animate-fade-5" };
const fade = (delay) => `opacity-0 ${FADE[delay]}`;

const Arrow = () => (
  <svg className="transition-transform duration-300 group-hover:translate-x-1" width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GRAD =
  "linear-gradient(180deg, var(--paper) 0%, rgba(246,247,244,0.25) 30%, rgba(246,247,244,0.55) 75%, var(--paper) 100%), radial-gradient(ellipse 75% 60% at 22% 45%, rgba(246,247,244,0.72) 0%, transparent 65%)";

export default function Hero() {
  const { c, list } = useContent();
  const strip = list("hero.strip");

  return (
    <section className="relative z-[2] overflow-hidden pt-[150px] pb-20 msm:!py-[90px] msm:!pt-[130px]" id="top">
      <div
        className="absolute inset-0 z-0 pointer-events-none bg-cover opacity-[0.22] [background-position:center_42%] [filter:saturate(0.85)]"
        aria-hidden="true"
        style={{ backgroundImage: `url("${mediaUrl(c("hero.bgImage"))}")` }}
      >
        <div className="absolute inset-0" style={{ background: GRAD }} />
      </div>

      <div className="relative z-[1] mx-auto max-w-[1240px] px-[44px] msm:!px-[22px]">
        <Html
          as="h1"
          className={`font-fd text-[clamp(48px,6vw,84px)] font-light leading-[1.08] tracking-[-1.5px] text-ink max-w-[1000px] ${fade("0.3s")}`}
          value={c("hero.title")}
        />

        <div className="mt-[70px] grid grid-cols-[0.4fr_1fr] items-start gap-20 mlg:!grid-cols-1 mlg:!gap-10">
          <aside className={`font-fd italic text-[19px] font-light leading-[1.7] text-ink-m pt-1.5 border-t border-ink ${fade("0.55s")}`}>
            <Html as="span" className="block font-fm not-italic text-[10.5px] uppercase tracking-[2px] text-terra mb-[14px]" value={c("hero.pitchLede")} />
            {" "}<Html as="span" value={c("hero.pitch")} />
          </aside>

          <div>
            <Html as="p" className={`text-[16.5px] font-light leading-[1.85] text-ink-m max-w-[580px] ${fade("0.7s")}`} value={c("hero.body")} />
            <div className={`mt-9 flex flex-wrap items-center gap-[18px] ${fade("0.85s")}`}>
              <a href={c("hero.btnPrimaryHref")} className="group inline-flex items-center gap-2.5 rounded-[2px] bg-ink px-7 py-4 text-[14px] font-medium tracking-[0.3px] text-paper transition-all duration-300 ease-brand hover:-translate-y-0.5 hover:bg-terra">
                <Html as="span" value={c("hero.btnPrimary")} />
                <Arrow />
              </a>
              <a href={c("hero.btnSecondaryHref")} className="font-fd italic text-[17px] text-ink border-b border-ink pb-1 transition-all duration-300 hover:border-terra hover:text-terra">
                <Html as="span" value={c("hero.btnSecondary")} />
              </a>
            </div>
          </div>
        </div>

        <div className={`mt-24 grid grid-cols-4 gap-[14px] mlg:!grid-cols-2 msm:!gap-[10px] ${fade("1s")}`} aria-hidden="true">
          {strip.map((img, i) => (
            <div
              key={i}
              className="group aspect-[4/3] overflow-hidden border-8 border-cream shadow-[0_14px_36px_rgba(0,0,0,0.1)] transition-transform duration-500 ease-brand odd:-rotate-1 even:rotate-1 hover:z-[2] hover:-translate-y-1 hover:rotate-0"
            >
              <img src={mediaUrl(img)} alt="" className="h-full w-full object-cover transition-transform duration-[600ms] ease-brand group-hover:scale-105" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
