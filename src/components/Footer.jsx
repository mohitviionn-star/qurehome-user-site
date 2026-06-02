import { useContent } from "../hooks/useContent.js";
import { mediaUrl } from "../api/client.js";
import Html from "./Html.jsx";

function Col({ title, links }) {
  return (
    <div>
      <Html as="h4" className="font-fm text-[11px] tracking-[2px] uppercase text-terra mb-[22px]" value={title} />
      <ul className="list-none">
        {links.map((l, i) => (
          <li className="mb-[10px]" key={i}>
            <a
              className="font-fd italic text-[17px] text-ink transition-colors duration-200 hover:text-terra"
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener" : undefined}
            >
              <Html as="span" value={l.label} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { c, list } = useContent();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-[2] bg-paper text-ink-m p-[80px_44px_40px] border-t border-t-ink msm:!p-[60px_22px_32px]">
      <div className="max-w-[1240px] mx-auto">
        <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] gap-[60px] pb-14 border-b border-rule mlg:!grid-cols-2 mlg:!gap-10 msm:!grid-cols-1 msm:!gap-8">
          <div>
            <img className="h-[50px] mb-5" src={mediaUrl(c("brand.logoMain"))} alt="QureHome" />
            <Html as="p" className="font-fd italic text-[17px] text-ink leading-[1.55] max-w-[320px]" value={c("footer.tagline")} />
            <Html as="div" className="mt-[30px] p-[14px_18px] border-l-[3px] border-l-terra bg-cream font-fb not-italic text-xs text-ink-m leading-[1.7] max-w-[380px]" value={c("footer.disclaim")} />
          </div>

          <Col title={c("footer.colTitle1")} links={list("footer.col1")} />
          <Col title={c("footer.colTitle2")} links={list("footer.col2")} />
          <Col title={c("footer.colTitle3")} links={list("footer.col3")} />
        </div>

        <div className="pt-7 flex justify-between items-center flex-wrap gap-4 font-fm text-[11px] text-ink-l tracking-[1.5px] uppercase msm:!flex-col msm:!items-start">
          <span className="[&_strong]:text-terra">
            © {year} <Html as="span" value={c("footer.copyright")} />
          </span>
          <Html as="span" value={c("footer.copyright2")} />
        </div>
      </div>
    </footer>
  );
}
