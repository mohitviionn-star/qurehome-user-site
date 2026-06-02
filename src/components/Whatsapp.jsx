import { useContent } from "../hooks/useContent.js";

export default function Whatsapp() {
  const { c } = useContent();
  return (
    <a
      className="fixed bottom-6 right-6 z-[95] w-[60px] h-[60px] bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-[0_14px_36px_rgba(37,211,102,0.42)] transition-all duration-300 ease-brand hover:scale-[1.08] before:content-[''] before:absolute before:-inset-[6px] before:rounded-full before:bg-[rgba(37,211,102,0.3)] before:-z-10 before:animate-wa-pulse"
      href={c("coord.whatsapp")}
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.6-.8-2.7-1.4-3.8-3.3-.3-.5.3-.5.8-1.5.1-.2.1-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1 2.9 1.2 3.1c.1.2 2 3.1 5 4.3 1.8.7 2.5.8 3.4.7.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.2-.3-.3-.6-.4zM12 22a10 10 0 0 1-5.1-1.4L2 22l1.4-4.7A10 10 0 1 1 12 22zm0-18a8 8 0 0 0-6.9 12l.1.2-.8 2.8 2.9-.8.2.1A8 8 0 1 0 12 4z" />
      </svg>
    </a>
  );
}
