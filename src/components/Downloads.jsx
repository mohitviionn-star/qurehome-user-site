import { useContent } from "../hooks/useContent.js";
import { mediaUrl } from "../api/client.js";
import Html from "./Html.jsx";

// "Brochures & documents" — renders the admin-managed PDF list.
// Hidden entirely until at least one PDF is added, so the site looks unchanged
// until the admin places a document.
export default function Downloads() {
  const { c, list } = useContent();
  const items = list("downloads.items").filter((it) => it && it.file);

  if (items.length === 0) return null;

  return (
    <section className="relative py-[130px] z-[2] bg-paper" id="downloads">
      <div className="max-w-[1240px] mx-auto pr-11 pl-[130px] relative mlg:pl-11 msm:px-[22px]">
        <div className="rv">
          <Html as="span" className="inline-block font-fm text-[11px] tracking-[2.5px] uppercase text-amber-d" value={c("downloads.eyebrow")} />
          <Html
            as="h2"
            className="font-fd font-light leading-[1.12] tracking-[-0.4px] text-ink"
            style={{ fontSize: "clamp(34px, 4vw, 52px)", margin: "20px 0 12px", maxWidth: "720px" }}
            value={c("downloads.heading")}
          />
          <Html as="p" style={{ fontSize: "16px", color: "var(--ink-m)", maxWidth: "580px", lineHeight: 1.85 }} value={c("downloads.intro")} />
        </div>

        <div className="mt-[38px] grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[18px] rv d1">
          {items.map((it, i) => (
            <a
              className="group flex items-center gap-4 px-[22px] py-5 bg-white border border-teal-l rounded-2xl no-underline text-ink shadow-[0_6px_20px_rgba(31,107,104,0.06)] transition-[transform,box-shadow,border-color] duration-[.25s] ease-[ease] hover:-translate-y-[3px] hover:border-teal hover:shadow-[0_14px_30px_rgba(31,107,104,0.14)]"
              key={i}
              href={mediaUrl(it.file)}
              target="_blank"
              rel="noopener"
              download
            >
              <span className="text-[30px] leading-none">📄</span>
              <span className="flex flex-col flex-1 min-w-0">
                <span className="font-fd text-[18px] font-bold text-ink">{it.title || "Document"}</span>
                {it.desc && <span className="text-[13.5px] text-ink-m mt-[3px] leading-[1.5]">{it.desc}</span>}
              </span>
              <span className="flex-shrink-0 text-[13px] font-semibold text-white bg-teal px-[14px] py-2 rounded-full transition-[background] duration-[.25s] ease-[ease] group-hover:bg-teal-d">Download&nbsp;↓</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
