// Canonical default content for the QureHome site.
// Every editable element of the original HTML lives here as a Content row.
// The SAME data is mirrored in user-site/src/data/defaultContent.js so the
// public site still renders pixel-identically if the API is unreachable.
//
// type: TEXT | TEXTAREA | HTML | IMAGE | PDF | LINK | JSON

const IMG = (p) => `1_Resources/2_Qurehome photos/${p}`;

export const contentItems = [
  // ── META ──
  { key: "meta.title", group: "meta", label: "Browser tab title", type: "TEXT",
    value: "QureHome — Field Notes from a Recovery Home · Bengaluru" },
  { key: "meta.description", group: "meta", label: "SEO description", type: "TEXTAREA",
    value: "A home, minutes from Apollo and Fortis. For patients and the families who travel with them. Bengaluru." },

  // ── BRAND ──
  { key: "brand.logoMain", group: "brand", label: "Nav / footer logo (with text)", type: "IMAGE",
    value: "1_Resources/1_Brand colors and logo/Qure_Home_Logo_Trimmed.png" },
  { key: "brand.logoIcon", group: "brand", label: "Favicon / icon logo", type: "IMAGE",
    value: "1_Resources/1_Brand colors and logo/Qure_Home_Logo_Icon_Transparent.png" },
  { key: "brand.navIssue", group: "brand", label: "Nav location badge", type: "TEXT", value: "Bengaluru" },

  // ── NAV ──
  { key: "nav.links", group: "nav", label: "Navigation links", type: "JSON",
    value: JSON.stringify([
      { label: "The Idea", href: "#story" },
      { label: "Who It's For", href: "#audience" },
      { label: "What We Do", href: "#do" },
      { label: "The Home", href: "#gallery" },
      { label: "Where", href: "#location" },
      { label: "Questions", href: "#faq" },
    ]) },
  { key: "nav.ctaLabel", group: "nav", label: "Nav button label", type: "TEXT", value: "Send a note" },
  { key: "nav.ctaHref", group: "nav", label: "Nav button link", type: "LINK", value: "#enquire" },

  // ── COORDINATOR (floating card) ──
  { key: "coord.greeting", group: "coordinator", label: "Greeting bubble", type: "HTML",
    value: "Hi — I'm <strong>your QureHome coordinator.</strong> Anything you'd like to ask while you look around?" },
  { key: "coord.avatar", group: "coordinator", label: "Avatar initials", type: "TEXT", value: "QH" },
  { key: "coord.name", group: "coordinator", label: "Coordinator name", type: "TEXT", value: "Your coordinator" },
  { key: "coord.status", group: "coordinator", label: "Status line", type: "TEXT", value: "Usually replies within an hour" },
  { key: "coord.whatsapp", group: "coordinator", label: "WhatsApp link", type: "LINK", value: "https://wa.me/917892341731" },

  // ── HERO ──
  { key: "hero.title", group: "hero", label: "Hero headline", type: "HTML",
    value: "Healing begins<br>with <span class=\"red\">feeling at home.</span>" },
  { key: "hero.pitchLede", group: "hero", label: "Pitch lede", type: "TEXT", value: "Hello —" },
  { key: "hero.pitch", group: "hero", label: "Pitch paragraph", type: "TEXTAREA",
    value: "You come home. We made a home for that — minutes from the hospital, with three bedrooms, a kitchen, and one phone number that does the rest." },
  { key: "hero.body", group: "hero", label: "Hero body paragraph", type: "TEXTAREA",
    value: "QureHome is a furnished, comfortable home for patients and the families who travel with them for treatment in Bengaluru. We're not a hospital. We're the place you come back to, every evening of treatment — and the coordinator who picks up at 11 pm to sort a cab." },
  { key: "hero.btnPrimary", group: "hero", label: "Primary button label", type: "TEXT", value: "Send us a note" },
  { key: "hero.btnPrimaryHref", group: "hero", label: "Primary button link", type: "LINK", value: "#enquire" },
  { key: "hero.btnSecondary", group: "hero", label: "Secondary link label", type: "TEXT", value: "Read the story" },
  { key: "hero.btnSecondaryHref", group: "hero", label: "Secondary link", type: "LINK", value: "#story" },
  { key: "hero.bgImage", group: "hero", label: "Hero background image", type: "IMAGE", value: IMG("Living area.png") },
  { key: "hero.strip", group: "hero", label: "Hero photo strip (4 images)", type: "JSON",
    value: JSON.stringify([
      IMG("Living area.png"), IMG("3 room 1.png"), IMG("5 kitchen.png"), IMG("outside.png"),
    ]) },

  // ── QUOTE 1 ──
  { key: "quote1.text", group: "quote1", label: "Quote text", type: "HTML",
    value: "Hospitals do <em>treatment</em>. Hotels do <em>hospitality</em>.<br>Nobody was doing <em>the in&#8209;between.</em>" },
  { key: "quote1.cite", group: "quote1", label: "Quote citation", type: "TEXT", value: "— Why we started" },

  // ── STORY (Chapter I) ──
  { key: "story.chNo", group: "story", label: "Section kicker", type: "TEXT", value: "Come in" },
  { key: "story.heading", group: "story", label: "Heading", type: "HTML",
    value: "A home, <em>not a hotel.</em><br>A coordinator, <em>not a concierge.</em><br>And a <span class=\"red\">kitchen</span> — that turned out to matter the most." },
  { key: "story.p1", group: "story", label: "Paragraph 1 (drop cap)", type: "HTML",
    value: "<strong>We kept meeting families</strong> sleeping in hospital waiting chairs, eating from canteens, washing in public restrooms — and watching their loved one recover with nowhere of their own to rest. Hospitals do treatment beautifully. Nobody had built the place you came back to." },
  { key: "story.p2", group: "story", label: "Paragraph 2", type: "HTML",
    value: "So we did. <strong>Three bedrooms</strong> on Bannerghatta Road, minutes from Apollo and Fortis. A working kitchen for the days you actually want to cook your own dal. A long sofa. Daily housekeeping. <strong>One coordinator</strong> who picks up the phone, knows your name, and sorts the small things you shouldn't have to chase." },
  { key: "story.p3", group: "story", label: "Paragraph 3", type: "HTML",
    value: "It's a real home. <strong>Not a clinic. Not a hotel.</strong> Something simpler and rarer: the place that holds your family steady while everything else feels uncertain." },
  { key: "story.sig", group: "story", label: "Signature", type: "TEXT", value: "— The QureHome team" },
  { key: "story.role", group: "story", label: "Signature role", type: "TEXT", value: "Bengaluru · Est. 2024" },
  { key: "story.photo1", group: "story", label: "Photo 1", type: "IMAGE", value: IMG("Living area.png") },
  { key: "story.photo1cap", group: "story", label: "Photo 1 caption", type: "TEXT", value: "The room you come back to." },
  { key: "story.photo2", group: "story", label: "Photo 2", type: "IMAGE", value: IMG("outside.png") },
  { key: "story.photo2cap", group: "story", label: "Photo 2 caption", type: "TEXT", value: "Look for the Qure Home sign." },

  // ── AUDIENCE (Chapter II) ──
  { key: "audience.eyebrow", group: "audience", label: "Eyebrow", type: "TEXT", value: "Who comes to stay" },
  { key: "audience.heading", group: "audience", label: "Heading", type: "HTML",
    value: "Four kinds of <em>letters</em><br>we get every week — and how we answer them." },
  { key: "audience.cards", group: "audience", label: "Audience cards", type: "JSON",
    value: JSON.stringify([
      { no: "No. 01 · International patient", greet: "Dear friend flying in for treatment,", body: "Tell us your flight. Your coordinator will be at the door with keys, water, and the WiFi password. Multilingual support, hospital adjacent, kitchen stocked if you ask.", tag: "Airport pickup arranged" },
      { no: "No. 02 · Outstation patient", greet: "Dear traveller from another city,", body: "Stay close to the hospital, not across the city. Three bedrooms for the whole family who came along, a kettle that's yours, and one number to call for everything else.", tag: "Weekly & monthly stays" },
      { no: "No. 03 · Local Bengaluru patient", greet: "Dear neighbour at a hard moment,", body: "You live in the city, but a 7 a.m. cab through traffic for chemo isn't recovery — it's exhaustion. Be five minutes from the hospital. Sleep an extra hour.", tag: "Short or extended stays" },
      { no: "No. 04 · Family & caregivers", greet: "Dear person who came along,", body: "You aren't an afterthought. You're the reason healing happens at home. We honour the parent, the partner, the friend who flew in. There's a bed and a chair with your name on it.", tag: "Always welcome" },
    ]) },

  // ── QUOTE 2 ──
  { key: "quote2.text", group: "quote2", label: "Quote text", type: "HTML",
    value: "The hardest part of someone else's treatment<br>is finding a <em>quiet place</em> to be there for it." },
  { key: "quote2.cite", group: "quote2", label: "Quote citation", type: "TEXT", value: "— A guest, after week two" },

  // ── DO (Chapter III) ──
  { key: "do.eyebrow", group: "do", label: "Eyebrow", type: "TEXT", value: "What we do · What we arrange" },
  { key: "do.heading", group: "do", label: "Heading", type: "HTML", value: "What's <em>ours.</em> What we <em>arrange.</em>" },
  { key: "do.intro", group: "do", label: "Intro", type: "TEXTAREA",
    value: "We're honest about the line. What we provide directly is what we take responsibility for. What we arrange, we coordinate from trusted partners — so you don't have to chase anyone." },
  { key: "do.provideTitle", group: "do", label: "Left column title", type: "HTML", value: "What we do <em>directly</em>" },
  { key: "do.provideTag", group: "do", label: "Left column tag", type: "TEXT", value: "↳ On us" },
  { key: "do.provideList", group: "do", label: "Left column list", type: "JSON",
    value: JSON.stringify([
      "A furnished, ready-to-move-in apartment",
      "Daily housekeeping & fresh linen",
      "A dedicated coordinator who knows your name",
      "Clean air, good light, hygienic environment",
      "Accessibility-friendly bathrooms & elevator access",
      "A quiet space designed for recovery, not transit",
    ]) },
  { key: "do.arrangeTitle", group: "do", label: "Right column title", type: "HTML", value: "What we <em>arrange</em>" },
  { key: "do.arrangeTag", group: "do", label: "Right column tag", type: "TEXT", value: "↳ Trusted partners" },
  { key: "do.arrangeList", group: "do", label: "Right column list", type: "JSON",
    value: JSON.stringify([
      "Cooks & home-style meals, tiffin services",
      "Cabs, airport pickup, hospital drop",
      "Domestic help on request",
      "Pharmacy & medicine delivery to the door",
      "Coordination of any clinical visits with your hospital",
      "Anything else your stay needs — just ask",
    ]) },
  { key: "do.footnote", group: "do", label: "Footnote", type: "TEXTAREA",
    value: "“None of our partners are on the QureHome payroll. We coordinate. They deliver. You get one phone number — and the small things stop being your problem.”" },

  // ── GALLERY (Chapter IV) ──
  { key: "gallery.eyebrow", group: "gallery", label: "Eyebrow", type: "TEXT", value: "Have a look around" },
  { key: "gallery.heading", group: "gallery", label: "Heading", type: "HTML", value: "Step inside, <em>quietly.</em>" },
  { key: "gallery.intro", group: "gallery", label: "Intro", type: "TEXTAREA",
    value: "Three bedrooms, a full kitchen, a long sofa, a dining table that fits the whole family. These are real photographs of the home — not stock." },
  { key: "gallery.cue", group: "gallery", label: "Hover cue", type: "TEXT", value: "Hover a photo for the story" },
  { key: "gallery.items", group: "gallery", label: "Gallery photos", type: "JSON",
    value: JSON.stringify([
      { cls: "g1", img: IMG("Living area.png"), alt: "Living area", corner: "The room you come back to", name: "Living area", line: "A long sofa, soft light, a room that breathes." },
      { cls: "g2", img: IMG("3 room 1.png"), alt: "Bedroom one", name: "Bedroom one", line: "For the patient, mostly." },
      { cls: "g3", img: IMG("4 room 2.png"), alt: "Bedroom two", name: "Bedroom two", line: "For whoever came along." },
      { cls: "g4", img: IMG("2 dining area.png"), alt: "Dining", name: "Dining", line: "A table that fits a family." },
      { cls: "g5", img: IMG("5 kitchen.png"), alt: "Kitchen", name: "Kitchen", line: "Cook what you actually want to eat." },
      { cls: "g6", img: IMG("toilet 1.png"), alt: "Bathroom", name: "Bathroom", line: "Clean. Accessible. Hygienic." },
      { cls: "g7", img: IMG("toilet 2.png"), alt: "Bathroom two", name: "Bathroom two", line: "Grab rails. Elevator access." },
      { cls: "g8", img: IMG("outside.png"), alt: "Building exterior", corner: "Look for the sign", name: "The building", line: "Bannerghatta Road · Bengaluru." },
    ]) },

  // ── JOURNEY (Chapter V) ──
  { key: "journey.eyebrow", group: "journey", label: "Eyebrow", type: "TEXT", value: "How a stay works" },
  { key: "journey.heading", group: "journey", label: "Heading", type: "HTML", value: "Day by day, <em>with you.</em>" },
  { key: "journey.intro", group: "journey", label: "Intro", type: "TEXTAREA",
    value: "We've kept the path simple, because you've already got enough to think about." },
  { key: "journey.rows", group: "journey", label: "Journey steps", type: "JSON",
    value: JSON.stringify([
      { roman: "Before", sub: "You're planning", title: "You send <em>a note.</em>", desc: "A few lines on which hospital, when you're arriving, and how many of you are coming. Your coordinator replies within hours with availability and a clear all-inclusive quote." },
      { roman: "Day&nbsp;1", sub: "Arrival day", title: "You <em>arrive.</em>", desc: "Airport pickup is arranged. Your coordinator meets you at the door, hands you the keys, walks you through the home, points out the pharmacy, and answers everything." },
      { roman: "During", sub: "The treatment days", title: "You <em>focus.</em>", desc: "Transport to and from the hospital, meals, errands, pharmacy runs — handled. You focus on treatment and on each other. We coordinate the rest." },
      { roman: "After", sub: "Post-discharge", title: "You <em>recover, gently.</em>", desc: "Stay as long as recovery takes. We continue coordinating support after discharge — clinical visits with your hospital, nursing partners on request, daily comforts." },
    ]) },

  // ── LOCATION (Chapter VI) ──
  { key: "location.eyebrow", group: "location", label: "Eyebrow", type: "TEXT", value: "Where to find us" },
  { key: "location.heading", group: "location", label: "Heading", type: "HTML",
    value: "On <em>Bannerghatta Road,</em><br>at the heart of treatment." },
  { key: "location.intro", group: "location", label: "Intro", type: "TEXTAREA",
    value: "We chose the corridor most patients travel to anyway — Apollo, Fortis, and the cluster of clinics around them. Short cab rides. Walkable for some. Quiet at night." },
  { key: "location.cardTitle", group: "location", label: "Distance card title", type: "TEXT", value: "From the front door, by car" },
  { key: "location.distances", group: "location", label: "Distances", type: "JSON",
    value: JSON.stringify([
      { place: "Apollo Hospitals, Bannerghatta", time: "10 min" },
      { place: "Fortis Hospital, Bannerghatta", time: "10 min" },
      { place: "Pharmacies & labs nearby", time: "5 min" },
      { place: "Kempegowda Airport", time: "~ 1 hr" },
      { place: "Nearest metro station", time: "8 min" },
    ]) },
  { key: "location.addressTitle", group: "location", label: "Address title", type: "TEXT", value: "Bannerghatta Road, Bengaluru" },
  { key: "location.addressLine", group: "location", label: "Address line", type: "TEXT", value: "Near Apollo & Fortis · Areas: Arekere, Gottigere, JP Nagar" },
  { key: "location.mapSrc", group: "location", label: "Google Maps embed URL", type: "LINK",
    value: "https://www.google.com/maps?q=Apollo+Hospital+Bannerghatta+Road+Bengaluru&output=embed" },

  // ── HONEST (Chapter VII) ──
  { key: "honest.eyebrow", group: "honest", label: "Eyebrow", type: "TEXT", value: "Said up front" },
  { key: "honest.heading", group: "honest", label: "Heading", type: "HTML", value: "What QureHome <em>is not.</em>" },
  { key: "honest.cells", group: "honest", label: "Honest cells", type: "JSON",
    value: JSON.stringify([
      { no: "No. 01", text: "<strong>Not</strong> a hospital, clinic, or nursing home." },
      { no: "No. 02", text: "<strong>Not</strong> a place that employs doctors or nurses." },
      { no: "No. 03", text: "<strong>Not</strong> a source of medical advice or prescriptions." },
      { no: "No. 04", text: "<strong>Not</strong> a nursing agency or healthcare provider." },
    ]) },
  { key: "honest.tail", group: "honest", label: "Closing paragraph", type: "HTML",
    value: "For anything clinical, you'll be in the care of your hospital and doctors — <strong>exactly where you should be.</strong> We're the home you come back to. The kitchen you cook in. The coordinator who picks up at 11 pm to sort a cab. The space that holds your family while everything else feels uncertain." },

  // ── FAQ ──
  { key: "faq.eyebrow", group: "faq", label: "Eyebrow", type: "TEXT", value: "Questions sent to the coordinator" },
  { key: "faq.heading", group: "faq", label: "Heading", type: "HTML", value: "The most-asked, <em>answered.</em>" },
  { key: "faq.intro", group: "faq", label: "Intro", type: "TEXTAREA",
    value: "Don't see your question? Send a note on WhatsApp. The coordinator usually replies within an hour." },
  { key: "faq.items", group: "faq", label: "FAQ items", type: "JSON",
    value: JSON.stringify([
      { q: "How close are you to the hospitals?", a: "Within 3 km — about a 10-minute drive — of Apollo and Fortis on Bannerghatta Road. We're in the Arekere, Gottigere, and JP Nagar area, the same corridor most patients travel anyway." },
      { q: "Can I cook my own food?", a: "Yes — the home has a fully equipped kitchen. We can also help arrange a cook, tiffin service, or specific dietary meal options through our partners if you'd prefer not to cook." },
      { q: "Is airport pickup arranged?", a: "Yes. Tell us your flight, and your coordinator will arrange a pickup through our trusted transport partners. It's included in weekly stay packages, or available as an add-on." },
      { q: "Is the home accessible?", a: "The building has elevator access. Bathrooms are designed for comfort and ease of use — wheelchair-friendly entrances, grab rails, adapted spaces. Tell us your specific needs before arrival so we can prepare the home accordingly." },
      { q: "Can you arrange a nurse, cook, or cab?", a: "We coordinate with trusted third-party providers for cooks, cabs, pharmacies, domestic help, and post-discharge nursing visits. We're not a nursing agency ourselves — we connect you with vetted partners and handle the back-and-forth." },
      { q: "How long can I stay?", a: "From a few nights to several months. Most guests stay 7 to 21 days for post-surgical recovery or outpatient treatment cycles. Long-term stays are very welcome — just let us know in advance so we can plan with you." },
      { q: "How do I book or get pricing?", a: "Send a note below or on WhatsApp with your hospital, approximate dates, and number of guests. Your coordinator will reply with availability and a clear, all-inclusive quote." },
    ]) },

  // ── ENQUIRE ──
  { key: "enquire.eyebrow", group: "enquire", label: "Eyebrow", type: "TEXT", value: "Correspondence" },
  { key: "enquire.heading", group: "enquire", label: "Heading", type: "HTML", value: "Send a note.<br><em>Get a real reply.</em>" },
  { key: "enquire.body", group: "enquire", label: "Body", type: "TEXTAREA",
    value: "Tell us a little about your stay and your coordinator will write back — usually within a few hours, often faster on WhatsApp." },
  { key: "enquire.contacts", group: "enquire", label: "Contact links", type: "JSON",
    value: JSON.stringify([
      { label: "+91 78923 41731", href: "tel:+917892341731" },
      { label: "info@qurehome.com", href: "mailto:info@qurehome.com" },
      { label: "WhatsApp the coordinator", href: "https://wa.me/917892341731" },
    ]) },
  { key: "enquire.cardTag", group: "enquire", label: "Form card tag", type: "TEXT", value: "QureHome · Reply card" },
  { key: "enquire.cardTitle", group: "enquire", label: "Form card title", type: "TEXT", value: "Tell us about your stay" },
  { key: "enquire.hospitals", group: "enquire", label: "Hospital options", type: "JSON",
    value: JSON.stringify(["Apollo Hospitals, Bannerghatta", "Fortis Hospital, Bannerghatta", "Other / I'll explain below"]) },
  { key: "enquire.stayLengths", group: "enquire", label: "Stay length options", type: "JSON",
    value: JSON.stringify(["1–6 nights", "7–21 nights", "22+ nights", "Not sure yet"]) },
  { key: "enquire.note", group: "enquire", label: "Form footnote", type: "TEXT",
    value: "No spam, ever. Your details are used only to plan your stay." },

  // ── CUSTOM SECTIONS (admin-built text + image blocks) ──
  { key: "blocks.items", group: "blocks", label: "Custom sections (text + image)", type: "JSON",
    value: '[{"id":"our-section","title":"Your new section","text":"This is a sample section — edit it or delete it. Put your text on one side and a photo on the other. Give it an id (here: our-section), then add a navbar link pointing to #our-section.","image":"1_Resources/2_Qurehome photos/Living area.png","side":"right"}]' },

  // ── DOWNLOADS (Brochures & PDFs) ──
  { key: "downloads.eyebrow", group: "downloads", label: "Eyebrow", type: "TEXT", value: "Take it with you" },
  { key: "downloads.heading", group: "downloads", label: "Heading", type: "HTML", value: "Brochures &amp; <em>documents.</em>" },
  { key: "downloads.intro", group: "downloads", label: "Intro", type: "TEXTAREA",
    value: "Download and share our brochure and details with your family." },
  { key: "downloads.items", group: "downloads", label: "Download files (PDF)", type: "JSON", value: "[]" },

  // ── FOOTER ──
  { key: "footer.tagline", group: "footer", label: "Footer tagline", type: "HTML", value: "Healing with comfort,<br>care &amp; family." },
  { key: "footer.disclaim", group: "footer", label: "Footer disclaimer", type: "TEXTAREA",
    value: "QureHome is a hospitality & coordination service. We are not a hospital, clinic, nursing home, or healthcare provider." },
  { key: "footer.colTitle1", group: "footer", label: "Footer column 1 title", type: "TEXT", value: "Take a look" },
  { key: "footer.col1", group: "footer", label: "Footer column 1 links", type: "JSON",
    value: JSON.stringify([
      { label: "The Idea", href: "#story" }, { label: "Who It's For", href: "#audience" },
      { label: "What We Do", href: "#do" }, { label: "The Home", href: "#gallery" },
    ]) },
  { key: "footer.colTitle2", group: "footer", label: "Footer column 2 title", type: "TEXT", value: "Practical" },
  { key: "footer.col2", group: "footer", label: "Footer column 2 links", type: "JSON",
    value: JSON.stringify([
      { label: "Where We Are", href: "#location" }, { label: "Questions", href: "#faq" },
      { label: "Send a Note", href: "#enquire" }, { label: "Partner with us", href: "#enquire" },
    ]) },
  { key: "footer.colTitle3", group: "footer", label: "Footer column 3 title", type: "TEXT", value: "Contact" },
  { key: "footer.col3", group: "footer", label: "Footer column 3 links", type: "JSON",
    value: JSON.stringify([
      { label: "+91 78923 41731", href: "tel:+917892341731" },
      { label: "info@qurehome.com", href: "mailto:info@qurehome.com" },
      { label: "WhatsApp", href: "https://wa.me/917892341731" },
      { label: "Bannerghatta Road", href: "#location" },
    ]) },
  { key: "footer.copyright", group: "footer", label: "Copyright line", type: "HTML",
    value: "QureHome · <strong>Bannerghatta Road</strong> · Bengaluru" },
  { key: "footer.copyright2", group: "footer", label: "Footer bottom-right", type: "TEXT",
    value: "Hospitality + coordination · Open every day" },
];

export default contentItems;
