/* ROLUX STUDIOS - site data. This is the only file you edit to add or change projects.
   Edit the text between quotes. Keep the commas and brackets exactly as they are.
   Save it next to index.html, upload it to GitHub, done. No other file needs touching.

   TO ADD A PROJECT: copy one whole { ... } block inside "projects" (from { to the matching },),
   paste it after the last one (put a comma between blocks) and change the words.
   Numbering (01, 02, 03 ...) and layout are automatic. New projects appear in the order listed.

   Fields (all optional except title and description):
     title, category, status, live (true = orange dot), description, tags [list],
     link {text, url}            one button-style link
     apps [{text,url}|{text,soon:true}]   "Get the apps" row
     note                        small line at the bottom
     updated                     shows "Last updated · ..." (use it for projects still being built)
     media.type:  "phone" (one tall screenshot, needs src, alt, label)
                  "image" (one wide picture, needs src, alt, label)
                  "dual"  (two screenshots: images [{src,alt},{src,alt}], label)
                  "specs" (a feature list: items [...], label)
                  or leave media out for a text-only card.
   Put screenshots in the assets folder and use "assets/yourfile.webp" (webp or jpg/png).

   VISITOR STATS: create a free account at goatcounter.com, pick a code (e.g. roluxstudios)
   and put it in "goatcounter" below. Leave it "" to switch stats off. */
window.SITE = {
  "stats": {
    "goatcounter": ""
  },
  "projects": [
    {
      "title": "Mwalimu Swap",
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
      "tags": [
        "Product design",
        "Node.js · Express",
        "PostgreSQL",
        "Full-stack"
      ],
      "link": {
        "text": "Visit live platform",
        "url": "https://mwalimuswap.co.ke/"
      }
    },
    {
      "title": "Nyimbo za Umoja",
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
      "tags": [
        "Web design",
        "Responsive interface",
        "GitHub Pages",
        "Android distribution"
      ],
      "link": {
        "text": "Visit published website",
        "url": "https://roluxstudios.github.io/nyimbo-za-umoja/"
      }
    },
    {
      "title": "Offline hymn applications",
      "category": "Mobile · Android",
      "status": "Application work",
      "media": {
        "type": "dual",
        "label": "Android · Hymn libraries",
        "images": [
          {
            "src": "assets/nyimbo-za-umoja-android.webp",
            "alt": "Nyimbo za Umoja Android hymn list interface"
          },
          {
            "src": "assets/majestic-hymnal-android.webp",
            "alt": "Majestic Hymnal Android hymn library interface"
          }
        ]
      },
      "description": "Android hymn-library experiences focused on readable song lists, search, saved favourites and convenient access to hymn content.",
      "tags": [
        "Java",
        "XML",
        "SQL",
        "Offline access"
      ],
      "apps": [
        {
          "text": "Nyimbo za Umoja",
          "url": "https://roluxstudios.github.io/nyimbo-za-umoja/"
        },
        {
          "text": "Majestic Hymnal",
          "soon": true
        }
      ],
      "note": "Built around a simple principle: essential content should remain accessible when an internet connection is not available."
    },
    {
      "title": "Android Media Player",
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
      "tags": [
        "Kotlin",
        "XML",
        "LibVLC",
        "Android"
      ],
      "updated": "Aug 2026"
    }
  ],
  "more": [
    {
      "kicker": "In development",
      "title": "HymnalApp",
      "description": "An Android hymnal being built to look like a printed hymn book. Staves, notes and lyrics are drawn from music data instead of scanned pages, so they stay sharp on every screen size.",
      "tags": [
        "Kotlin",
        "Jetpack Compose",
        "SQLite",
        "Verovio"
      ],
      "updated": "Nov 2026"
    }
  ]
};

(function(){var g=window.SITE&&SITE.stats&&SITE.stats.goatcounter;if(!g||location.protocol==="file:"||location.hostname==="localhost")return;var s=document.createElement("script");s.async=true;s.setAttribute("data-goatcounter","https://"+g+".goatcounter.com/count");s.src="https://gc.zgo.at/count.js";document.head.appendChild(s)})();
