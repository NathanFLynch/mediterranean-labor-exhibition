/* =====================================================================
   EXHIBITION CONTENT — this is the only file you need to edit.
   =====================================================================

   HOW TO EDIT
   - Text goes between the backticks ` `  (you can paste whole paragraphs).
   - Leave a BLANK LINE between paragraphs.
   - Start a line with  ## Heading  to make a subheading inside the essay.
   - *single asterisks*  -> italics   (use for artwork / book titles)
   - **double asterisks** -> bold
   - [link text](https://example.com) -> a link
   - Put images in the  images/  folder, then write the file name,
     e.g.  image: "images/thessaloniki-then.jpg"
   - Any field you leave as "" is simply hidden.

   CHECK YOUR WORK
   - Open the site with  ?check  at the end of the address
     (e.g. index.html?check) to see word counts and missing info.
   ===================================================================== */

window.EXHIBIT = {
  title: "Mediterranean Labor and the Sea",
  subtitle: "Then and Now",
  author: "Nathan F. Lynch",
  course: "AHIS 373 · History and Theory of Photography · USC · Fall 2026",

  // Optional big background photo for the top of the page ("" for none)
  heroImage: "",

  // Labels shown above the two sides of every room
  labels: {
    then: "Then",
    thenSub: "1940s–1960s",
    now: "Now",
    nowSub: "Today",
  },

  /* ---------------- CONTEXTUALIZING ESSAY (1200–1600 words) ---------------- */
  essayTitle: "Introduction",
  essay: `
[Paste your essay here. Leave a blank line between paragraphs.]

[Second paragraph...]
`,

  /* ---------------- MAP SECTION ---------------- */
  mapTitle: "Explore the Coast",
  mapIntro: `[Optional: one or two sentences telling the viewer to click a location on the map.]`,

  /* ---------------- ROOMS (one per location on the map) ----------------
     Each room has a map pin (coords = [latitude, longitude]) and
     a "then" list and a "now" list of images. You can add more images
     to either list, or add/remove whole rooms by copying a { ... } block.
     The rooms below are placeholders based on your proposal; rename,
     move or delete them freely.
  ------------------------------------------------------------------------ */
  rooms: [
    {
      id: "aegina",
      name: "Aegina",
      place: "Greece",
      coords: [37.75, 23.43],
      intro: ``,
      then: [
        {
          image: "images/aegina-then.jpg",
          creator: "[Photographer]",
          title: "[Title]",
          date: "[Date]",
          medium: "[Medium]",
          size: "[Dimensions]",
          collection: "[Current collection / original publication]",
          source: "[Where you got the image]",
          sourceUrl: "",
          description: `[150–250 word description.]`,
        },
      ],
      now: [
        {
          image: "images/aegina-now.jpg",
          creator: "[Photographer]",
          title: "[Title]",
          date: "[Date]",
          medium: "[Medium]",
          size: "",
          collection: "[Publication / agency]",
          source: "[Where you got the image]",
          sourceUrl: "",
          description: `[150–250 word description.]`,
        },
      ],
    },

    {
      id: "thessaloniki",
      name: "Thessaloniki",
      place: "Greece",
      coords: [40.64, 22.94],
      intro: ``,
      then: [
        {
          image: "images/thessaloniki-then.jpg",
          creator: "[Photographer]",
          title: "[Title]",
          date: "[Date]",
          medium: "[Medium]",
          size: "[Dimensions]",
          collection: "[Current collection / original publication]",
          source: "[Where you got the image]",
          sourceUrl: "",
          description: `[150–250 word description.]`,
        },
      ],
      now: [
        {
          image: "images/thessaloniki-now.jpg",
          creator: "[Photographer]",
          title: "[Title]",
          date: "[Date]",
          medium: "[Medium]",
          size: "",
          collection: "[Publication / agency]",
          source: "[Where you got the image]",
          sourceUrl: "",
          description: `[150–250 word description.]`,
        },
      ],
    },

    {
      id: "trieste",
      name: "Trieste",
      place: "Italy",
      coords: [45.65, 13.77],
      intro: ``,
      then: [
        {
          image: "images/trieste-then.jpg",
          creator: "[Photographer]",
          title: "[Title]",
          date: "[Date]",
          medium: "[Medium]",
          size: "[Dimensions]",
          collection: "[Current collection / original publication]",
          source: "[Where you got the image]",
          sourceUrl: "",
          description: `[150–250 word description.]`,
        },
      ],
      now: [
        {
          image: "images/trieste-now.jpg",
          creator: "[Photographer]",
          title: "[Title]",
          date: "[Date]",
          medium: "[Medium]",
          size: "",
          collection: "[Publication / agency]",
          source: "[Where you got the image]",
          sourceUrl: "",
          description: `[150–250 word description.]`,
        },
      ],
    },

    {
      id: "balearic",
      name: "Balearic Islands",
      place: "Spain",
      coords: [39.57, 2.65],
      intro: ``,
      then: [
        {
          image: "images/balearic-then.jpg",
          creator: "[Photographer]",
          title: "[Title]",
          date: "[Date]",
          medium: "[Medium]",
          size: "[Dimensions]",
          collection: "[Current collection / original publication]",
          source: "[Where you got the image]",
          sourceUrl: "",
          description: `[150–250 word description.]`,
        },
      ],
      now: [
        {
          image: "images/balearic-now.jpg",
          creator: "[Photographer]",
          title: "[Title]",
          date: "[Date]",
          medium: "[Medium]",
          size: "",
          collection: "[Publication / agency]",
          source: "[Where you got the image]",
          sourceUrl: "",
          description: `[150–250 word description.]`,
        },
      ],
    },
  ],

  /* ---------------- OPTIONAL SUPPLEMENTARY IMAGES (no descriptions) ----------------
     Delete everything between the [ ] to hide this section.                      */
  supplementary: [
    // { image: "images/extra-1.jpg", caption: "Photographer, *Title*, date. Source: ..." },
  ],

  /* ---------------- WORKS CITED ----------------
     One entry per item, in quotes or backticks, separated by commas.          */
  worksCited: [
    `[Last, First. *Title*. Publisher, Year.]`,
  ],
};
