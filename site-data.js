/* ROLUX STUDIOS - all site content lives in this one file.
   Edit the text between the quotes. Keep the commas, quotes and brackets exactly as they are.

   AFTER EDITING: the home page updates by itself. If you changed case studies, the journal or the
   press kit, also run   node prerender.js   once (it rebuilds work/*.html, journal.html, press.html,
   sitemap.xml and the search-engine fallbacks). Then upload the changed files.

   QUICK GUIDE
   siteUrl        your live address (change it if you move to a custom domain, then run prerender)
   contact        email / WhatsApp number (digits only, with country code) / phone shown on the site
   availability   the pulsing pill in the hero. open:true = orange dot, open:false = hollow dot
   form           endpoint: paste your Formspree (or Web3Forms) URL to receive briefs by email.
                  Leave it "" and the form hands the brief to WhatsApp / email instead. Both work.
   filterLabels   names of the filter buttons above the projects (a button shows only if a project uses it)
   projects       see "TO ADD A PROJECT" below
   services, process, faq, journal, press   plain lists of text - copy a block to add one
   estimator      the "What might it cost?" quiz. EDIT THE NUMBERS to your real pricing (KES).
                  low/high = range for a SMALL project; each size and timing multiplies it.
                  Set "enabled": false to hide the estimator completely.
   testimonials   add a real client quote and a strip appears under Selected work. Empty = hidden.
                  Example: { "quote": "They understood the problem before writing a line of code.",
                             "name": "Jane Doe", "role": "Founder, Example Ltd" }
   journal  iso   each post's date as YYYY-MM-DD (used by the RSS feed at feed.xml)
   case.gallery   2 or more screenshots turn a case-study header into a swipeable carousel:
                  [{ "src": "assets/x.webp", "alt": "what it shows", "caption": "Short label" }]

   TO ADD A PROJECT: copy one whole { ... } block inside "projects", paste it after the last block
   (with a comma between blocks) and change the words. Numbers and layout are automatic.
     title, category, status, live, description, tags, link {text,url}, apps [{text,url},{text,soon:true}],
     note, updated, media {type: phone | image | dual | specs, ...}
     kinds   which filter buttons it appears under, e.g. ["web"] or ["android","music"]
     slug + case   add both to give the project its own case-study page (see Mwalimu Swap below).
                   case.results is optional: [{ "value": "1,200+", "label": "Teachers registered" }]
   Put screenshots in the assets folder and write the name like "assets/yourfile.webp". */
window.SITE = {
  "siteUrl": "https://roluxstudios.github.io/roluxstudios/",

  "contact": {
    "email": "roluxstudios735@gmail.com",
    "whatsapp": "254710641256",
    "phone": "+254 710 641 256"
  },

  "availability": {
    "open": true,
    "label": "Taking new projects",
    "detail": "2027 slots open",
    "href": "#brief"
  },

  "form": {
    "endpoint": "",
    "types": ["Web platform", "Website", "Android app", "Product design", "Not sure yet"],
    "budgets": ["Under KES 50,000", "KES 50,000 – 150,000", "KES 150,000 – 500,000", "KES 500,000+", "Not sure yet"],
    "timelines": ["As soon as possible", "Within 1–2 months", "In 3+ months", "Flexible"]
  },

  "filterLabels": { "web": "Web", "android": "Android", "music": "Music" },

  "testimonials": [],

  "estimator": {
    "enabled": true,
    "currency": "KES",
    "disclaimer": "Indicative only. Your written proposal sets the real price.",
    "types": [
      { "label": "Web platform", "low": 150000, "high": 400000 },
      { "label": "Website", "low": 40000, "high": 120000 },
      { "label": "Android app", "low": 120000, "high": 350000 },
      { "label": "Product design", "low": 20000, "high": 60000 }
    ],
    "sizes": [
      { "label": "Small", "note": "A focused first version", "mult": 1 },
      { "label": "Medium", "note": "More features and user accounts", "mult": 1.8 },
      { "label": "Large", "note": "A full product with several roles and workflows", "mult": 3 }
    ],
    "timings": [
      { "label": "Flexible", "mult": 1 },
      { "label": "In 3+ months", "mult": 1 },
      { "label": "Within 1–2 months", "mult": 1.1 },
      { "label": "As soon as possible", "mult": 1.25 }
    ],
    "budgetBreaks": [50000, 150000, 500000]
  },

  "projects": [
    {
      "title": "Mwalimu Swap",
      "slug": "mwalimu-swap",
      "kinds": ["web"],
      "category": "Education · Web platform",
      "status": "Live",
      "live": true,
      "media": {
        "type": "phone",
        "src": "assets/mwalimu-swap-mobile.webp",
        "alt": "Mwalimu Swap mobile website showing its teacher mobility homepage",
        "label": "Live platform · Kenya"
      },
      "description": "A private teacher-mobility platform designed to help TSC-employed teachers discover compatible mutual station-swap partners through structured profiles, verification and a coordinated matching process.",
      "tags": ["Product design", "Node.js · Express", "PostgreSQL", "Full-stack"],
      "link": { "text": "Visit live platform", "url": "https://mwalimuswap.co.ke/" },
      "case": {
        "tagline": "A private platform that helps teachers find a compatible station-swap partner, and trust who they’re matching with.",
        "role": "Product design · Full-stack development",
        "platform": "Web · Phone-first",
        "problem": [
          "Teachers employed by the TSC who want to change stations often need a counterpart: someone posted where they want to be, who wants to be where they are. Finding that person informally is slow, uncertain and hard to verify.",
          "The need was never another listings page. It was a way to find a compatible partner, and to trust that the person on the other side is who they say they are."
        ],
        "approach": [
          "We began by mapping what a workable swap actually requires, then designed structured profiles around those facts instead of free-form posts. Structure is what makes matching possible.",
          "Verification and a coordinated matching process came before visual polish, because on a platform like this trust is the product. The interface is designed phone-first and stays deliberately calm and plain."
        ],
        "built": [
          "Structured teacher profiles built around swap-relevant details",
          "Verification before a profile can take part in matching",
          "A coordinated process for pairing compatible partners",
          "A Node.js and Express back end with a PostgreSQL database",
          "A private, phone-first interface"
        ],
        "results": []
      }
    },
    {
      "title": "Nyimbo za Umoja",
      "slug": "nyimbo-za-umoja",
      "kinds": ["web", "music"],
      "category": "Music · Web experience",
      "status": "Published",
      "live": true,
      "media": {
        "type": "phone",
        "src": "assets/nyimbo-za-umoja-web.webp",
        "alt": "Nyimbo za Umoja website homepage on a mobile screen",
        "label": "Published project · Web"
      },
      "description": "A digital home for Swahili gospel hymns, bringing together a carefully presented collection, accessible browsing and a straightforward route to the Android application.",
      "tags": ["Web design", "Responsive interface", "GitHub Pages", "Android distribution"],
      "link": { "text": "Visit published website", "url": "https://roluxstudios.github.io/nyimbo-za-umoja/" },
      "case": {
        "tagline": "A digital home for Swahili gospel hymns: quick to browse, easy to read and one tap from the Android app.",
        "role": "Web design · Front-end development",
        "platform": "Web · Responsive",
        "gallery": [
          { "src": "assets/nyimbo-za-umoja-web.webp", "alt": "Nyimbo za Umoja website on a phone", "caption": "Website" },
          { "src": "assets/nyimbo-za-umoja-android.webp", "alt": "Nyimbo za Umoja Android hymn list", "caption": "Android app" }
        ],
        "problem": [
          "A hymn collection is only useful if people can find the right song quickly, on whatever phone they have, often on a slow connection.",
          "The collection needed a home that felt as considered as the music: easy to browse, light to load and clear about where to get the app."
        ],
        "approach": [
          "We kept the website deliberately light: a responsive, browse-first interface with plenty of room for the hymns themselves. Static hosting on GitHub Pages keeps it fast, dependable and free to run.",
          "The website and the Android application are designed as a pair, so visitors move from reading to installing without friction."
        ],
        "built": [
          "A carefully presented hymn collection",
          "Accessible browsing that works on any screen size",
          "A responsive interface with a calm reading experience",
          "A clear route to the Android application",
          "Static hosting on GitHub Pages"
        ],
        "results": []
      }
    },
    {
      "title": "Offline hymn applications",
      "slug": "offline-hymn-apps",
      "kinds": ["android", "music"],
      "category": "Mobile · Android",
      "status": "Application work",
      "media": {
        "type": "dual",
        "label": "Android · Hymn libraries",
        "images": [
          { "src": "assets/nyimbo-za-umoja-android.webp", "alt": "Nyimbo za Umoja Android hymn list interface" },
          { "src": "assets/majestic-hymnal-android.webp", "alt": "Majestic Hymnal Android hymn library interface" }
        ]
      },
      "description": "Android hymn-library experiences focused on readable song lists, search, saved favourites and convenient access to hymn content.",
      "tags": ["Java", "XML", "SQL", "Offline access"],
      "apps": [
        { "text": "Nyimbo za Umoja", "url": "https://roluxstudios.github.io/nyimbo-za-umoja/" },
        { "text": "Majestic Hymnal", "soon": true }
      ],
      "note": "Built around a simple principle: essential content should remain accessible when an internet connection is not available.",
      "case": {
        "tagline": "Android hymn libraries that keep working where the signal doesn’t.",
        "role": "Android development · Interface design",
        "platform": "Android · Offline-first",
        "gallery": [
          { "src": "assets/nyimbo-za-umoja-android.webp", "alt": "Nyimbo za Umoja Android hymn list interface", "caption": "Nyimbo za Umoja" },
          { "src": "assets/majestic-hymnal-android.webp", "alt": "Majestic Hymnal Android hymn library interface", "caption": "Majestic Hymnal" }
        ],
        "problem": [
          "Hymn books are used in places where connectivity is least reliable: churches, gatherings, travel. An app that needs the internet to show a hymn fails at exactly the moment it’s needed.",
          "The brief was simple to state and demanding to deliver: every hymn, always available."
        ],
        "approach": [
          "Content lives on the device in a local SQL database, so lists, search and favourites respond instantly with no network at all. The interface is built around readable song lists and fast search, with large, comfortable text.",
          "The same foundations support more than one hymn library, which lets new collections follow without starting from scratch."
        ],
        "built": [
          "Readable song lists designed for quick scanning",
          "Search across the whole hymn library",
          "Saved favourites kept on the device",
          "A local SQL database so everything works offline",
          "Two libraries: Nyimbo za Umoja (available) and Majestic Hymnal (coming soon)"
        ],
        "results": []
      }
    },
    {
      "title": "Android Media Player",
      "slug": "android-media-player",
      "kinds": ["android"],
      "category": "Mobile · Media",
      "status": "Android app",
      "media": {
        "type": "specs",
        "label": "Android · Media",
        "items": [
          "Vertical reels feed",
          "Library grid with video thumbnails",
          "Audio playback with lock-screen controls",
          "Picture-in-picture",
          "Subtitle support",
          "Playback speed control"
        ]
      },
      "description": "A native Android media player built on LibVLC for broad codec support, with a vertical reels feed, a library grid, background audio and a dedicated mobile interface.",
      "tags": ["Kotlin", "XML", "LibVLC", "Android"],
      "updated": "Aug 2026",
      "case": {
        "tagline": "A native Android player built to play whatever you throw at it, and to feel at home on a phone.",
        "role": "Android development · Interface design",
        "platform": "Android · Native",
        "problem": [
          "Many players either do too little or bury the essentials. We wanted one app that handles almost any file, feels natural on a phone and treats quick vertical clips and a full video library as equally important."
        ],
        "approach": [
          "LibVLC provides the playback engine, which gives broad codec support from the start. Around it we designed two distinct experiences: a vertical reels feed for quick browsing and a library grid with thumbnails for deliberate viewing.",
          "Background audio with lock-screen controls, picture-in-picture, subtitles and playback speed are treated as core features, not extras."
        ],
        "built": [
          "A vertical reels feed",
          "A library grid with video thumbnails",
          "Audio playback with lock-screen controls",
          "Picture-in-picture",
          "Subtitle support and playback speed control",
          "A native Kotlin and XML interface on top of LibVLC"
        ],
        "results": []
      }
    }
  ],

  "more": [
    {
      "kicker": "In development",
      "title": "HymnalApp",
      "kinds": ["android", "music"],
      "description": "An Android hymnal being built to look like a printed hymn book. Staves, notes and lyrics are drawn from music data instead of scanned pages, so they stay sharp on every screen size.",
      "tags": ["Kotlin", "Jetpack Compose", "SQLite", "Verovio"],
      "updated": "Nov 2026"
    }
  ],

  "services": [
    {
      "title": "Web platforms & products",
      "description": "Full-stack applications with accounts, databases and real workflows, from the first problem to a live, maintainable system.",
      "deliverables": ["Product scoping & user flows", "Node.js · Express · PostgreSQL build", "Verification, roles & admin tools", "Deployment & hand-over"],
      "timeline": "6–12 weeks",
      "from": ""
    },
    {
      "title": "Websites & digital experiences",
      "description": "Considered, fast, responsive websites and landing pages with a distinct visual language and clear hierarchy.",
      "deliverables": ["Editorial & visual direction", "Responsive front-end", "SEO foundations & performance", "Content structure"],
      "timeline": "2–4 weeks",
      "from": ""
    },
    {
      "title": "Android applications",
      "description": "Native apps built for real conditions: offline-first, readable and dependable on the phones people actually use.",
      "deliverables": ["Java / Kotlin native build", "Local data & search", "Media & audio features", "Play Store-ready package"],
      "timeline": "6–10 weeks",
      "from": ""
    },
    {
      "title": "Product design & consulting",
      "description": "Not ready to build? Turn a loose idea into a clear plan: the problem, the flows, the priorities and a realistic first version.",
      "deliverables": ["Discovery conversation", "User flows & wireframes", "Feature prioritisation", "A build roadmap"],
      "timeline": "1–2 weeks",
      "from": ""
    }
  ],

  "process": [
    { "title": "Brief", "text": "You tell us the problem. A short call or a written brief is enough to start." },
    { "title": "Scope", "text": "We define what to build first, what can wait and what it will take, in a clear written proposal." },
    { "title": "Design", "text": "Flows, interface and visual language, shared early so decisions are made on something you can see." },
    { "title": "Build", "text": "Engineering in short cycles with regular working previews, not a reveal at the end." },
    { "title": "Launch & grow", "text": "We launch, watch how people really use it and improve from evidence. Support continues after go-live." }
  ],

  "faq": [
    {
      "q": "What do you build?",
      "a": "Web platforms, websites, native Android applications and product design. If your idea is a practical digital tool, we’ll tell you honestly whether we’re the right fit, and if we’re not, we’ll say so."
    },
    {
      "q": "How much does a project cost?",
      "a": "Every project is scoped individually, because cost depends on features, data and integrations. After a short conversation you receive a written proposal with a clear scope and price. The budget range in the brief form only helps us suggest the right size of solution."
    },
    {
      "q": "How long does a project take?",
      "a": "A focused website can take two to four weeks. A full web platform or Android app typically takes six to twelve. Your proposal includes a timeline, and we tell you early if scope and deadline don’t fit together."
    },
    {
      "q": "How do we work together?",
      "a": "A short call, then a written scope. After that you get regular working previews and one clear point of contact. We communicate over WhatsApp, email or video call, whichever suits you."
    },
    {
      "q": "How do I pay?",
      "a": "By M-Pesa or bank transfer. Projects are billed in stages: a deposit to begin, payments at agreed milestones and a final balance at launch."
    },
    {
      "q": "Who owns the finished work?",
      "a": "You do. Once the final payment is made you receive the source code, design files and account access you need to run and grow your product."
    },
    {
      "q": "Do you work with clients outside Kenya?",
      "a": "Yes. The studio is based in Kenya and works remotely with clients anywhere, comfortably across time zones."
    },
    {
      "q": "Do you support projects after launch?",
      "a": "Yes. Every launch includes a short stabilisation period, and ongoing maintenance, hosting help and improvements are available afterwards."
    }
  ],

  "journalTopics": [
    { "tag": "Release", "desc": "What shipped, what changed and what is inside." },
    { "tag": "In development", "desc": "Work in progress, shared while it is still taking shape." },
    { "tag": "Principle", "desc": "The beliefs behind how we build, and what we choose not to do." },
    { "tag": "Studio", "desc": "News and notes about the studio itself." }
  ],

  "journal": [
    {
      "slug": "new-studio-site",
      "iso": "2026-12-05",
      "date": "Dec 2026",
      "tag": "Studio",
      "cover": { "image": "assets/studio-photo.webp", "alt": "A sunlit studio desk with a laptop, notebook and a ROLUX mug" },
      "title": "A new home for the studio",
      "summary": "Case studies, services, a project brief and this journal: what’s new on the site and why.",
      "body": [
        "ROLUX STUDIOS has a new site. Alongside the work you’ll now find case studies, a services page, a way to send a project brief and, here, a journal.",
        "The case studies explain the thinking behind each project, not just how it looks. The brief form exists for the opposite reason: to make starting a conversation easy for anyone with an idea.",
        "We’ll use this journal for short notes: releases, decisions and lessons from building things. No filler, no schedule, just what’s worth writing down."
      ]
    },
    {
      "slug": "hymnalapp-music-data",
      "iso": "2026-11-18",
      "date": "Nov 2026",
      "tag": "In development",
      "cover": { "image": "assets/majestic-hymnal-notation-android.webp", "alt": "Majestic Hymnal showing \"The Lily of the Valley\" with staves and notes drawn from music data" },
      "title": "HymnalApp: drawing hymns from music data",
      "summary": "Why we’re rendering staves and notes from data instead of scanning pages.",
      "body": [
        "Most digital hymnals are scanned pages: fixed in size, soft when zoomed and awkward on small screens. HymnalApp takes a different route. Staves, notes and lyrics are drawn from music data, so every hymn is rendered fresh at the size of the screen in your hand.",
        "The goal is a hymnal that looks like a printed hymn book and stays sharp everywhere. Under the surface that means:",
        { "list": ["Music stored as data rather than images", "Notation rendered with Verovio", "A native Kotlin app using Jetpack Compose", "SQLite for fast, local, offline access"] },
        "It’s still in development, and we’ll share more as it takes shape."
      ]
    },
    {
      "slug": "media-player-inside",
      "iso": "2026-08-20",
      "date": "Aug 2026",
      "tag": "Release",
      "title": "Inside the Android Media Player",
      "summary": "A quick tour of what the player does and the engine underneath it.",
      "body": [
        "The Android Media Player is built on LibVLC, which gives it broad codec support out of the box. On top of that sits an interface designed for phones.",
        { "list": ["A vertical reels feed for quick browsing", "A library grid with video thumbnails", "Audio playback with lock-screen controls", "Picture-in-picture", "Subtitle support", "Playback speed control"] },
        "The aim was a player that quietly handles whatever you open and stays out of the way while it does."
      ]
    },
    {
      "slug": "offline-first",
      "iso": "2026-10-08",
      "date": "Oct 2026",
      "tag": "Principle",
      "cover": { "image": "assets/majestic-hymnal-android.webp", "alt": "Majestic Hymnal Android application" },
      "title": "Why our hymn apps work offline",
      "summary": "Essential content should still be there when the connection isn’t.",
      "body": [
        "Hymn books are used in churches, at gatherings and on the road: places where a signal can’t be assumed. An app that needs the internet to show a hymn fails exactly when it’s needed.",
        "So our hymn apps keep their content on the device, in a local database. Lists, search and favourites respond instantly, with or without a connection.",
        "It’s a small decision with a large effect, and it’s a principle we apply well beyond hymn books: essential content should remain accessible when an internet connection is not available."
      ]
    }
  ],

  "press": {
    "notes": {
      "about": "Independent, practical and unhurried. We build digital things people actually use: calm to look at, careful underneath.",
      "logos": "Use the symbol where space is tight, such as app icons, avatars and favicons. Use the full logo wherever the name needs to be read. A version for dark backgrounds is included.",
      "colour": "Navy, orange and gold carry the brand. Cream and brown carry the wordmark. Orange is the signal, so use it sparingly.",
      "type": "A serif for ideas, a sans for clarity and a mono for detail.",
      "facts": "The essentials, ready to quote.",
      "rules": "A few simple rules keep the mark looking the way it was drawn.",
      "contact": "Interviews, images or anything not covered here."
    },
    "short": "ROLUX STUDIOS is an independent digital product and software studio in Kenya, building thoughtful web platforms and Android applications.",
    "long": "ROLUX STUDIOS is an independent digital product and software studio based in Kenya. The studio combines product thinking, interface craft and software engineering to build practical web platforms, thoughtful websites and offline-first Android applications across education, music and everyday digital tools. Its motto is Innovate. Develop. Inspire.",
    "logos": [
      { "name": "Symbol", "src": "assets/brand/rolux-symbol.svg", "format": "vector", "h": 150, "files": [ { "label": "SVG", "href": "assets/brand/rolux-symbol.svg" }, { "label": "PNG", "href": "assets/brand/rolux-symbol-transparent.png" } ] },
      { "name": "Symbol on navy", "src": "assets/brand/rolux-symbol-on-navy.png", "format": "PNG 2048px", "h": 210 },
      { "name": "Symbol on white", "src": "assets/brand/rolux-symbol-on-white.png", "format": "PNG 2048px", "h": 210 },
      { "name": "Full logo", "src": "assets/brand/rolux-logo-preview.webp", "format": "vector", "h": 240, "files": [ { "label": "SVG", "href": "assets/brand/rolux-logo.svg" }, { "label": "PNG", "href": "assets/brand/rolux-logo.png" } ] },
      { "name": "Full logo · dark backgrounds", "src": "assets/brand/rolux-logo-dark-preview.webp", "format": "vector", "h": 240, "files": [ { "label": "SVG", "href": "assets/brand/rolux-logo-dark.svg" }, { "label": "PNG", "href": "assets/brand/rolux-logo-dark.png" } ] }
    ],
    "colors": [
      { "name": "Brand navy", "hex": "#121C37", "note": "Logo background" },
      { "name": "Brand orange", "hex": "#F8892D", "note": "The R symbol and accents" },
      { "name": "Cream", "hex": "#FDF3E7", "note": "Full-logo background" },
      { "name": "Wordmark brown", "hex": "#291B12", "note": "The word ROLUX" },
      { "name": "Studio gold", "hex": "#855D22", "note": "STUDIOS and the tagline" },
      { "name": "Rust", "hex": "#A94A08", "note": "Orange tuned for text on light backgrounds" }
    ],
    "type": [
      { "name": "Playfair Display", "role": "Website headlines", "fam": "serif", "sample": "Ideas made useful." },
      { "name": "DM Sans", "role": "Website text", "fam": "sans", "sample": "Thoughtful work, clear intent." },
      { "name": "DM Mono", "role": "Website labels", "fam": "mono", "sample": "INNOVATE · DEVELOP · INSPIRE" },
      { "name": "Manrope", "role": "Website wordmark & interface", "fam": "display", "sample": "ROLUX STUDIOS" }
    ],
    "facts": [
      ["Studio", "ROLUX STUDIOS"],
      ["Motto", "Innovate. Develop. Inspire."],
      ["Based in", "Kenya"],
      ["Focus", "Web platforms, Android applications and product design"],
      ["Website", "roluxstudios.github.io/roluxstudios"]
    ],
    "rules": [
      "Use the supplied logo files. Please don’t retype or redraw the wordmark.",
      "Write the name in capitals: ROLUX STUDIOS.",
      "Leave clear space around the logo at least the height of its first letter.",
      "Don’t recolour, stretch, rotate or add effects to the logo.",
      "On busy backgrounds, place the logo on a plain Night or Paper panel."
    ]
  }
};
