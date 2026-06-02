import { useContent } from "../hooks/useContent.js";
import { mediaUrl } from "../api/client.js";
import Html from "./Html.jsx";

export default function Story() {
  const { c } = useContent();
  return (
    <section className="relative py-[130px] z-[2] msm:!py-[90px]" id="story">
      <div className="max-w-[1240px] mx-auto pt-0 pr-[44px] pb-0 pl-[130px] relative mlg:!pl-[44px] msm:!py-0 msm:!px-[22px]">
        <div className="chapter-label"><strong>I.</strong>&nbsp;&nbsp;THE IDEA</div>

        <div className="grid grid-cols-[1.05fr_0.95fr] gap-[80px] items-start mlg:!grid-cols-1 mlg:!gap-[56px] rv">
          <div>
            <Html as="span" className="font-fm text-[11px] text-terra tracking-[2.5px] uppercase mb-[14px] inline-block" value={c("story.chNo")} />
            <Html as="h2" className="font-fd text-[clamp(36px,4vw,56px)] font-light leading-[1.12] tracking-[-0.5px] text-ink mb-[30px]" value={c("story.heading")} />

            <div className="[&_p]:text-[17px] [&_p]:font-light [&_p]:text-ink-m [&_p]:leading-[1.85] [&_p]:mb-[22px] [&_p_strong]:text-ink [&_p_strong]:font-medium">
              <Html as="p" className="first-letter:font-fd first-letter:font-bold first-letter:float-left first-letter:text-[5.2em] first-letter:leading-[0.85] first-letter:pt-[6px] first-letter:pr-[14px] first-letter:pb-0 first-letter:pl-0 first-letter:text-terra" value={c("story.p1")} />
              <Html as="p" value={c("story.p2")} />
              <Html as="p" value={c("story.p3")} />
            </div>

            <div className="mt-[36px] pt-[22px] border-t border-rule">
              <Html as="div" className="font-fd italic text-[22px] text-terra font-normal mb-[4px]" value={c("story.sig")} />
              <Html as="div" className="font-fm text-[10.5px] text-ink-l tracking-[1.5px] uppercase" value={c("story.role")} />
            </div>
          </div>

          <div className="relative h-[620px] mlg:!h-[540px] msm:!h-[480px] rv d1" aria-hidden="true">
            <figure className="absolute bg-cream pt-[14px] px-[14px] pb-[50px] shadow-[0_22px_50px_rgba(0,0,0,0.16)] transition-[transform,box-shadow] duration-500 ease-brand hover:!translate-y-[-6px] hover:!rotate-0 hover:shadow-[0_30px_70px_rgba(0,0,0,0.22)] hover:z-[5] top-0 left-0 w-[64%] h-[380px] rotate-[-3deg] mlg:!w-[70%] mlg:!h-[320px] msm:!w-[80%] msm:!h-[280px] msm:!left-0">
              <img className="w-full object-cover h-[290px]" src={mediaUrl(c("story.photo1"))} alt="" />
              <Html as="figcaption" className="absolute bottom-[16px] left-[14px] right-[14px] text-center font-fd italic text-[14px] text-ink-m" value={c("story.photo1cap")} />
            </figure>
            <figure className="absolute bg-cream pt-[14px] px-[14px] pb-[50px] shadow-[0_22px_50px_rgba(0,0,0,0.16)] transition-[transform,box-shadow] duration-500 ease-brand hover:!translate-y-[-6px] hover:!rotate-0 hover:shadow-[0_30px_70px_rgba(0,0,0,0.22)] hover:z-[5] top-[240px] right-0 w-[56%] h-[360px] rotate-[2.5deg] mlg:!w-[60%] mlg:!h-[320px] mlg:!top-[200px] msm:!w-[70%] msm:!h-[280px] msm:!right-0 msm:!top-[180px]">
              <img className="w-full object-cover h-[270px]" src={mediaUrl(c("story.photo2"))} alt="" />
              <Html as="figcaption" className="absolute bottom-[16px] left-[14px] right-[14px] text-center font-fd italic text-[14px] text-ink-m" value={c("story.photo2cap")} />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
