import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadContent } from "./store/contentSlice.js";
import { useContent } from "./hooks/useContent.js";
import { mediaUrl } from "./api/client.js";

import Nav from "./components/Nav.jsx";
import Coordinator from "./components/Coordinator.jsx";
import Hero from "./components/Hero.jsx";
import QuoteRule from "./components/QuoteRule.jsx";
import Story from "./components/Story.jsx";
import Audience from "./components/Audience.jsx";
import Do from "./components/Do.jsx";
import Gallery from "./components/Gallery.jsx";
import Journey from "./components/Journey.jsx";
import Location from "./components/Location.jsx";
import Honest from "./components/Honest.jsx";
import Faq from "./components/Faq.jsx";
import Enquire from "./components/Enquire.jsx";
import Blocks from "./components/Blocks.jsx";
import Downloads from "./components/Downloads.jsx";
import Footer from "./components/Footer.jsx";
import Whatsapp from "./components/Whatsapp.jsx";

export default function App() {
  const dispatch = useDispatch();
  const status = useSelector((s) => s.content.status);
  const { c } = useContent();

  // Load content from the CMS API once on mount.
  useEffect(() => {
    dispatch(loadContent());
  }, [dispatch]);

  // Keep the document title, SEO description and favicon in sync with CMS content.
  useEffect(() => {
    if (c("meta.title")) document.title = c("meta.title");

    const desc = c("meta.description");
    if (desc) {
      let tag = document.querySelector('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", "description");
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", desc);
    }

    const icon = c("brand.logoIcon");
    if (icon) {
      let link = document.querySelector('link[rel="icon"]');
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "icon");
        document.head.appendChild(link);
      }
      link.setAttribute("href", mediaUrl(icon));
    }
  }, [c]);

  // Scroll-reveal — mirrors the original IntersectionObserver behaviour.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("show");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    document.querySelectorAll(".rv:not(.show)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [status]); // re-run after content settles so freshly-rendered nodes are observed

  return (
    <>
      <Coordinator />
      <Nav />
      <Hero />
      <QuoteRule prefix="quote1" />
      <Story />
      <Audience />
      <QuoteRule prefix="quote2" />
      <Do />
      <Gallery />
      <Journey />
      <Location />
      <Honest />
      <Faq />
      <Blocks />
      <Enquire />
      <Downloads />
      <Footer />
      <Whatsapp />
    </>
  );
}
