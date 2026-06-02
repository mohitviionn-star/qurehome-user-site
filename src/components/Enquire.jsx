import { useState } from "react";
import { useContent } from "../hooks/useContent.js";
import { submitEnquiry } from "../api/client.js";
import Html from "./Html.jsx";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Enquire() {
  const { c, list } = useContent();
  const contacts = list("enquire.contacts");
  const hospitals = list("enquire.hospitals");
  const stayLengths = list("enquire.stayLengths");

  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    hospital: hospitals[0] || "", arrival: "", stayLength: stayLengths[0] || "", message: "",
  });
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      await submitEnquiry(form);
      setState("sent");
    } catch (err) {
      setError(err.message || "Something went wrong.");
      setState("error");
    }
  };

  return (
    <section className="relative py-[130px] z-[2] msm:!py-[90px] overflow-hidden bg-ink text-paper before:content-[''] before:absolute before:inset-0 before:pointer-events-none before:[background:radial-gradient(circle_at_80%_20%,rgba(199,71,58,0.2),transparent_55%),radial-gradient(circle_at_15%_90%,rgba(242,178,51,0.1),transparent_55%)]" id="enquire">
      <div className="max-w-[1240px] mx-auto pr-[44px] pl-[130px] relative mlg:!pl-[44px] msm:!px-[22px]">
        <div className="chapter-label"><strong>✉</strong>&nbsp;&nbsp;SEND A NOTE</div>

        <div className="relative z-[1] grid grid-cols-[0.95fr_1fr] gap-20 items-center mlg:!grid-cols-1 mlg:!gap-14">
          <div className="rv">
            <Html as="span" className="inline-block font-fm text-[11px] tracking-[2.5px] uppercase text-amber" value={c("enquire.eyebrow")} />
            <Html as="h2" className="font-fd text-[clamp(40px,4.5vw,64px)] font-light leading-[1.1] tracking-[-1px] text-cream my-6 [&_em]:italic [&_em]:text-amber" value={c("enquire.heading")} />
            <Html as="p" className="text-base font-light text-white/78 leading-[1.85] max-w-[460px]" value={c("enquire.body")} />

            <div className="mt-9 flex flex-col gap-[14px]">
              {contacts.map((ct, i) => (
                <a
                  className="flex items-center gap-4 font-fd italic text-lg text-cream py-[10px] border-b border-white/15 transition-[color,padding-left] duration-200 hover:text-amber hover:pl-2"
                  href={ct.href}
                  key={i}
                  target={ct.href.startsWith("http") ? "_blank" : undefined}
                  rel={ct.href.startsWith("http") ? "noopener" : undefined}
                >
                  <span className="font-fm not-italic text-[10.5px] text-white/50 tracking-[2px] w-7">{String(i + 1).padStart(2, "0")}</span>
                  <Html as="span" value={ct.label} />
                </a>
              ))}
            </div>
          </div>

          <form className="rv d1 relative bg-cream text-ink p-[44px_40px] shadow-[0_40px_100px_rgba(0,0,0,0.36)] before:content-[''] before:absolute before:top-3 before:left-3 before:right-3 before:bottom-3 before:border before:border-rule before:pointer-events-none msm:!p-[32px_26px]" onSubmit={onSubmit}>
            <div className="relative mb-7 pb-[18px] border-b border-rule">
              <Html as="span" className="font-fm text-[10.5px] text-terra tracking-[2px] uppercase" value={c("enquire.cardTag")} />
              <Html as="h3" className="font-fd text-[26px] font-normal italic text-ink mt-[6px]" value={c("enquire.cardTitle")} />
            </div>

            {state === "sent" ? (
              <p style={{ fontFamily: "var(--fd)", fontStyle: "italic", fontSize: "17px", padding: "30px 0" }}>
                Thank you — your coordinator will write back shortly.
              </p>
            ) : (
              <>
                <div className="relative mb-[18px]">
                  <label className="block font-fm text-[10.5px] text-ink-l tracking-[1.5px] uppercase mb-2">Your name *</label>
                  <input className="w-full py-3 px-0 bg-transparent border-none border-b border-b-ink rounded-none text-[15px] text-ink outline-none font-fb transition-colors duration-200 focus:border-b-terra" type="text" required placeholder="Full name" value={form.name} onChange={set("name")} />
                </div>

                <div className="grid grid-cols-2 gap-[22px] msm:!grid-cols-1 msm:!gap-0">
                  <div className="relative mb-[18px]">
                    <label className="block font-fm text-[10.5px] text-ink-l tracking-[1.5px] uppercase mb-2">Phone *</label>
                    <input className="w-full py-3 px-0 bg-transparent border-none border-b border-b-ink rounded-none text-[15px] text-ink outline-none font-fb transition-colors duration-200 focus:border-b-terra" type="tel" required placeholder="+91 …" value={form.phone} onChange={set("phone")} />
                  </div>
                  <div className="relative mb-[18px]">
                    <label className="block font-fm text-[10.5px] text-ink-l tracking-[1.5px] uppercase mb-2">Email</label>
                    <input className="w-full py-3 px-0 bg-transparent border-none border-b border-b-ink rounded-none text-[15px] text-ink outline-none font-fb transition-colors duration-200 focus:border-b-terra" type="email" placeholder="you@example.com" value={form.email} onChange={set("email")} />
                  </div>
                </div>

                <div className="relative mb-[18px]">
                  <label className="block font-fm text-[10.5px] text-ink-l tracking-[1.5px] uppercase mb-2">Hospital you're going to</label>
                  <select className="w-full py-3 px-0 bg-transparent border-none border-b border-b-ink rounded-none text-[15px] text-ink outline-none font-fb transition-colors duration-200 focus:border-b-terra" value={form.hospital} onChange={set("hospital")}>
                    {hospitals.map((h, i) => <option key={i}>{h}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-[22px] msm:!grid-cols-1 msm:!gap-0">
                  <div className="relative mb-[18px]">
                    <label className="block font-fm text-[10.5px] text-ink-l tracking-[1.5px] uppercase mb-2">Approx. arrival</label>
                    <input className="w-full py-3 px-0 bg-transparent border-none border-b border-b-ink rounded-none text-[15px] text-ink outline-none font-fb transition-colors duration-200 focus:border-b-terra" type="date" value={form.arrival} onChange={set("arrival")} />
                  </div>
                  <div className="relative mb-[18px]">
                    <label className="block font-fm text-[10.5px] text-ink-l tracking-[1.5px] uppercase mb-2">Stay length</label>
                    <select className="w-full py-3 px-0 bg-transparent border-none border-b border-b-ink rounded-none text-[15px] text-ink outline-none font-fb transition-colors duration-200 focus:border-b-terra" value={form.stayLength} onChange={set("stayLength")}>
                      {stayLengths.map((s, i) => <option key={i}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="relative mb-[18px]">
                  <label className="block font-fm text-[10.5px] text-ink-l tracking-[1.5px] uppercase mb-2">Anything we should know? (optional)</label>
                  <textarea
                    className="w-full py-3 px-0 bg-transparent border-none border-b border-b-ink rounded-none text-[15px] text-ink outline-none font-fb transition-colors duration-200 focus:border-b-terra resize-y min-h-[64px]"
                    placeholder="Number of guests, accessibility needs, dietary preferences…"
                    value={form.message}
                    onChange={set("message")}
                  ></textarea>
                </div>

                <button type="submit" className="w-full p-[17px] bg-ink text-cream border-none rounded-sm font-fb text-sm font-medium tracking-[0.3px] mt-[14px] cursor-pointer inline-flex items-center justify-center gap-[10px] transition-all duration-300 ease-brand hover:bg-terra hover:-translate-y-px" disabled={state === "sending"}>
                  {state === "sending" ? "Sending…" : "Send note"}
                  <Arrow />
                </button>
                {state === "error" && (
                  <p className="text-center mt-[14px] font-fd italic text-[13px]" style={{ color: "var(--terra)" }}>{error}</p>
                )}
                <Html as="p" className="text-center mt-[14px] font-fd italic text-[13px] text-ink-l" value={c("enquire.note")} />
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
