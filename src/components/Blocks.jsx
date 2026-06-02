import { useContent } from "../hooks/useContent.js";
import { mediaUrl } from "../api/client.js";
import Html from "./Html.jsx";

// Admin-built custom sections (text + image). Each block can have its own
// anchor `id`, so a navbar link (href "#that-id") scrolls to it. Hidden until
// the admin adds at least one block.
export default function Blocks() {
  const { list } = useContent();
  const blocks = list("blocks.items").filter((b) => b && (b.title || b.text || b.image));

  if (blocks.length === 0) return null;

  return (
    <>
      {blocks.map((b, i) => {
        const id = (b.id || "").trim().replace(/\s+/g, "-");
        return (
          <section key={i} id={id || undefined} className="relative py-[130px] z-[2] bg-white scroll-mt-[96px] [&+section]:border-t [&+section]:border-teal-l">
            <div className={`max-w-[1240px] mx-auto pr-11 pl-[130px] relative mlg:pl-11 msm:px-[22px] grid grid-cols-2 gap-[54px] items-center [@media(max-width:760px)]:!grid-cols-1 [@media(max-width:760px)]:gap-7${b.image ? "" : " !grid-cols-1 max-w-[760px]"}`}>
              {b.image && (
                <div className={`[&_img]:w-full [&_img]:h-auto [&_img]:rounded-[20px] [&_img]:shadow-[0_18px_44px_rgba(31,107,104,0.16)] rv${b.side === "left" ? "" : " order-2 [@media(max-width:760px)]:order-none"}`}>
                  <img src={mediaUrl(b.image)} alt={b.title || ""} />
                </div>
              )}
              <div className="rv d1">
                {b.title && <Html as="h2" className="font-fd font-light leading-[1.12] tracking-[-0.4px] text-ink text-[clamp(30px,3.4vw,46px)] m-0 mb-4" value={b.title} />}
                {b.text && <Html as="div" className="text-[16.5px] text-ink-m leading-[1.9] [&_p]:m-0 [&_p]:mb-[14px] [&_ul]:m-0 [&_ul]:mb-[14px] [&_ul]:ml-[1.2em] [&_ol]:m-0 [&_ol]:mb-[14px] [&_ol]:ml-[1.2em]" value={b.text} />}
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
