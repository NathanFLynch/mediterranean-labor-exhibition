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
    thenSub: "1930s–1950s",
    now: "Now",
    nowSub: "Today",
  },

  /* ---------------- CONTEXTUALIZING ESSAY (1200–1600 words) ---------------- */
  essayTitle: "Introduction",
  essay: `
Photographs of Mediterranean laborers offer a starting point for understanding the work behind coastal life. Beyond the aesthetic shorelines and coastal cities, daily life demanded constant physical effort. The sea was both a beautiful setting and a workplace that was the backbone of local communities. It played a major role in coastal residents' identity. While modern methods and technology have taken over the Mediterranean coast, this exhibition places both historical and modern scenes together to show how technology and commercialization have transformed Mediterranean coastal living. By placing older photographs of Mediterranean fishermen, dockworkers, and markets alongside modern coastal industry, this exhibition highlights the tensions that are created by the clash of economic opportunity and the preservation of tradition, while also showing how photography can romanticize the hard work that is the backbone of coastal life.

Traditional ocean labor connected communities through shared benefit. Markets, fishermen, and dockworkers worked harmoniously to bring prosperity directly to their communities. A common example is a fisherman catching fish and then selling it at a local market. Workers could see the fruits of their labor directly. Modern labor systems along the coast are not as community-centered. Dockworkers import and export goods to places they rarely see directly. Modern coastal markets are filled with goods imported from across the globe. This new way of living isn't a problem; it brings great economic opportunity for many people. However, it is a big step away from tradition. Coastal laborers have been used to seeing the direct benefits of their labor, which gives them a sense of belonging. New commercialized work methods make it feel like their labor has no real benefit. They feel like just a piece of a machine. This leads to pushback against modern systems and ideologies that romanticize the old ways of living. While many regions have fallen victim to this separation, the Mediterranean is trying to balance economic benefits with preserving tradition. In a research paper by Anne Altmayer on Mediterranean fishing, she states that about 80% of fishing operations in the Mediterranean are local and small-scale. However, these fishing operations do not catch enough fish to supply their area alone. This means imports remain the driving force in markets. This shows how powerful Mediterranean people's identity is tied to ocean labor. While these fishing operations still make up a small share of total demand, they bring a sense of shared benefit in coastal Mediterranean communities. While the Mediterranean local fishing scene remains largely ingrained in their identity, other coastal roles, like dockworkers and vendors, have changed significantly.

Modernization changes the skills that workers use. Modern mechanized equipment brings major economic benefits to coastal regions where physical labor once dominated ports. Before there were cranes and shipping containers, there were pulleys and barrels. One person can now control a crane and do all the heavy lifting that used to take multiple people long, strenuous hours. This kind of technological change is evident across the Mediterranean. This change is obviously better from an economic viewpoint because goods can be loaded and unloaded much faster with far less effort. However, the continuously changing skill set for coastal jobs is hard to keep up with. This can lead to workers who are unable to adapt being pushed out of their jobs. For many traditional Mediterranean laborers, their identity is directly tied to their work and the sea. However, the modern skills workers use on the job are not typical of traditional labor ideologies. Traditional coastal labor is characteristically physically demanding. Modern labor systems do not meet this characteristic, allowing that sense of identity to slowly fade. This tradeoff of loss of tradition for economic gain seems like a good system since Mediterranean countries will be able to prosper more; however, there are mixed opinions on this economic growth.

Growth in oceanside industry does not mean that every worker will benefit. For the most part, commercial expansion helps local economies by connecting the Mediterranean coast to global markets. This creates more jobs through infrastructure development and more opportunities to sell goods. However, this expansion into the global market has been shown to push out small business operators, such as vendors, because they can’t compete with the technology and prices commercial businesses offer. While most people benefit from this economic growth, traditional small markets and fisheries are becoming obsolete. As many local businesses are pushed out and global enterprises continue to grow, control over products shifts to distant places. Leaving coastal communities unable to participate in many of the benefits of the modernized systems of labor. As coastal laborers lose their control over their identity, whether it be due to commercialized fishing or modern technologies making their work obsolete, it is easy to romanticize the old way of Mediterranean living.

To value traditional life, we must acknowledge its drawbacks. It is easy to look back on the past and forget the complications it involved. Modern nostalgia might make traditional Mediterranean labor seem freer and more personal, but for most people, that was not the case. While it is true that there may have been more simplicity, there were definitely more hardships. Dockworkers and fishermen, for example, worked long hours early in the morning, dominated by physical labor. And while there may have been pride in their work, it was definitely not easy. Financial uncertainty was also a major factor. For example, if a fisherman does not catch anything good in a day, then he comes back with nothing to show for his work, and he does not get money for selling his fish that day. These aspects are often overlooked due to nostalgia. Just because some aspects of older living are not ideal does not mean that all the good aspects of the traditional way of coastal laboring cannot be continued. While it may seem to many people that modern technology appeared overnight, this is not correct. Technological advancements have come over time through many small steps, driven by events and globalization. Through all these steps, Mediterranean communities have adapted them into their lives. However, as technology continues to grow, maintaining traditions becomes increasingly important. The sense of community that older coastal Mediterranean communities felt should be preserved and adapted by any means necessary, as that community identity is very beneficial.

In Mediterranean coastal communities, the sea is both a workplace and a source of identity for many. It serves as a hub for traditions to grow and flourish. Yet in modern times large changes have occurred in these areas. Over time, there has been significant growth, leading to more opportunities and less physically demanding work for people. However, pressure has also been placed on small businesses and older workers who are unable to adapt to current labor systems. Many see progress as only economic gain, but economic gain does not benefit everyone equally. Mediterranean coastal communities should instead evaluate development through metrics like communal living conditions and cultural continuity. Changing markets have put communities under outside influence. Raising the question of whether these changes have been forced upon communities. It should be up to the communities themselves to shape their ways of living in relation to modern technology and demand so that their individual traditions and relation to the ocean can live on.
`,

  /* ---------------- MAP SECTION ---------------- */
  mapTitle: "Explore the Coast",
  mapIntro: ``,

  /* ---------------- ROOMS (one per location on the map) ----------------
     Each room has a map pin (coords = [latitude, longitude]) and
     a "then" list and a "now" list of images.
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
          creator: "Voula Th. Papaioannou",
          title: "Fishermen on the Island of Aegina",
          date: "ca. 1950",
          medium: "Black-and-white negative",
          size: "w60 × h60 cm (as listed by source)",
          collection: "Benaki Museum, Athens (ΦΑ_6_Β8531α)",
          source: "Google Arts & Culture",
          sourceUrl: "https://artsandculture.google.com/asset/fishermen-on-the-island-of-aegina/yQG5DUQYJF0Uvw",
          description: `This photograph exemplifies the tedious work fishermen had to do during this time. Seeing how many workers are needed for this one fishing net puts into perspective the sheer amount of work required. A noticeable aspect of this photograph is that half the people are wearing shirts and pants, while the other half appear to be younger, shirtless and pantless workers. These younger men are likely learning from the older men, showing how traditional Mediterranean labor methods emphasized shared knowledge and skills. The photographer, Voula Papaioannou, was a Greek photographer whose main passion was photographing the people of Greece. Her photojournalistic practice of capturing her country's coastal labor speaks to the shared identity that these men had with many others at this time. Viewed through a modern lens, the black-and-white palette and sharp contrast between the black net and the white clothing bring a sense of simplicity and nostalgia to the viewer.`,
        },
      ],
      now: [
        {
          image: "images/aegina-now.jpg",
          creator: "Photographer unknown",
          title: "Fishing boats in the harbor of Aegina",
          date: "n.d.",
          medium: "Digital photograph",
          size: "",
          collection: "Published on the DialSc website, “Aegina” page",
          source: "DialSc, “Aegina”",
          sourceUrl: "https://www.dialsc.gr/en/aegina/",
          description: `At first glance, this modern picture may seem unrelated to the older picture of Aegina. However, one small detail stands out once you understand it. The multiple cylindrical metal pieces on the boats are fishing net winches. Unlike in the picture on the left, where multiple people had to manually sift through and set up fishing nets, these winches can roll up nets at the push of a button, allowing even a lone fisherman to run an entire boat and significantly reducing the required manpower. This technological advancement is one of many that have reshaped coastal labor practices in the Mediterranean. Because less manpower is required, modern fishing boats can be very small and have little deck space. Thus showing the stark contrast between modern and older fishing practices. Additionally, the bright blues and oranges in this picture further visualize this difference when compared to the black-and-white of the left picture.`,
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
          creator: "Socrates Iordanidis",
          title: "Work at the Harbor, Thessaloniki",
          date: "n.d., postwar period",
          medium: "Silver gelatin film",
          size: "6 × 6 cm",
          collection: "MOMus – Thessaloniki Museum of Photography",
          source: "Google Arts & Culture",
          sourceUrl: "https://artsandculture.google.com/asset/work-at-the-harbor-thessaloniki/LgEhc5BDzqsTKw",
          description: `It's hard to tell whether this picture was planned by Iordanidis, since it just screams hard work. The cigarette in the mouth, the loose floppy shirt, and the multiple figures behind watching enhance the feel of the image. Socrates Iordanidis was a Greek photographer from Thessaloniki who enjoyed capturing images that showed the subtle contrast between the historical and the modern. In his time, modern technological changes were still underway following the recent end of WW2. It is interesting to see that even then, Iordanidis noticed changing traditions and adaptation to the postwar boost in technology. Through a modern lens, however, people often overlook that technology is always evolving and that adaptations have been made over long periods of time. There was not just one big jump in technology. But there were many jumps throughout history, driven by events and discoveries that forced people to adapt their way of life.`,
        },
      ],
      now: [
        {
          image: "images/thessaloniki-now.jpg",
          creator: "Photographer unknown",
          title: "Port of Thessaloniki container terminal",
          date: "published 2019",
          medium: "Digital photograph",
          size: "",
          collection: "Published in Yiannis Rogan, “Port of Thessaloniki – Container Terminal,” Rogan Associates, September 9, 2019",
          source: "Rogan Associates",
          sourceUrl: "https://www.roganassoc.gr/port-of-thessaloniki-container-terminal/",
          description: `Seeing a bird's-eye view of this port brings the sheer scale into perspective. Anyone who has been near a shipping container knows how large they are compared to a human. In this terminal, the containers are scattered around like boxes compared to the gigantic cargo ships. This picture draws a direct parallel to the picture on the left because of the scale of the modern port. In the picture on the left, multiple men are working to move sacks onto a boat using a simple pulley system. In this picture, mechanical cranes and trucks can haul all of this cargo much faster and with less manpower than before. Thus further emphasizing the changes in labor. These pictures were taken no more than 70 years apart, and the difference in technology is incredible. Additionally, the brightly colored shipping containers and deep blue water contrast heavily with the original black-and-white picture.`,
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
          creator: "Paul Strand",
          title: "Port, Adriatic, Italy",
          date: "1952",
          medium: "Gelatin silver print",
          size: "11.7 × 14.9 cm (4 5/8 × 5 7/8 in.)",
          collection: "National Gallery of Art, Washington, DC, Southwestern Bell Corporation Paul Strand Collection (1991.216.45)",
          source: "National Gallery of Art",
          sourceUrl: "https://www.nga.gov/artworks/74151-port-adriatic-italy",
          description: `Now in Italy there is a calm port with small boats littering the water. It is unknown what type of boats these are, but the most interesting part of this picture is the fact that they are all the same. The sense of simplicity being portrayed by all of the boats just bobbing in the calm water brings a nostalgic feeling to the viewer. Additionally, the overgrown stone structure in the background makes the picture feel much older than it actually is. Since the picture was taken in 1952, the stone structure is uncharacteristic for this time. It is unknown exactly where this photograph was taken, which leaves the viewer to question if this view was standard in many areas. The fact that no people appear in this picture is important. Since the picture is black and white, we have even less information about why no one is in the area; it could be stormy or nearing sunset, and the viewers have no clues.`,
        },
      ],
      now: [
        {
          image: "images/trieste-now.jpg",
          creator: "Photographer unknown",
          title: "Workers and cargo ship at the Port of Trieste",
          date: "published 2026",
          medium: "Digital photograph",
          size: "",
          collection: "Published in Riccardo Coretti, “Port of Trieste: Authority Revokes Decree on DFDS Ships,” AdriaPorts, December 2, 2026",
          source: "AdriaPorts",
          sourceUrl: "https://www.adriaports.com/en/logistics/port-of-trieste-authority-revokes-decree-on-dfds-ships/",
          description: `This picture gives the viewer a sense of smallness. It is arranged in a way that almost sets up the scale like a ladder. Firstly we have the two workers in their hi-vis vests. Second, just to their right, a truck hauls a massive shipping container that dwarfs the two construction workers. That container is filled to the brim with a ridiculous amount of cargo compared to the two men. Third, we see a massive cargo ship that fills the entire background. This cargo ship can carry hundreds to thousands of containers. The scale shown highlights the changes brought by modern technology and what it allows people to do. Compared to the picture on the left, where the numerous boats could carry only one or two people and nothing else, these machines can carry much more. Systems like this are almost impossible for local businesses to compete with because they offer much more variety and a greater total amount of product.`,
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
          creator: "Denise Bellon (French, 1902–1999)",
          title: "Fisherman Mending His Nets, Ibiza, Balearic Islands, Spain",
          date: "1935 (per museum record)",
          medium: "Ferrotyped gelatin silver print",
          size: "11 3/8 × 9 in.",
          collection: "Syracuse University Art Museum, Gift of Dr. James and Debra Pearl (2021.0410)",
          source: "Syracuse University Art Museum Online Collections",
          sourceUrl: "https://onlinecollections.syr.edu/objects/44609/fisherman-mending-his-nets-ibiza-balearic-islands-spain-a",
          description: `The tender, deliberate care this man puts into mending his fishing net is wonderful. Simple tedious work like this was the backbone of traditional Mediterranean labor. An interesting aspect about this photograph is the two small cats in the background. The cats seem intrigued by the man working on his net. The cats bring a sense of calm to the picture as they carefully watch what the man is doing. This calmness feeds into the nostalgia. However, another important reminder is that a photographer is also behind the camera. The cats may also be looking at the photographer, carefully examining them, which reminds the viewer that photographs are taken not just by a camera but by a real person behind it. Additionally, the stone steps and white buildings in the background are distinctly Mediterranean. Showing how deeply rooted labor by the sea is in Mediterranean coastal living.`,
        },
      ],
      now: [
        {
          image: "images/balearic-now.jpg",
          creator: "Photographer unknown",
          title: "Supermarket aisle",
          date: "published 2026",
          medium: "Digital photograph",
          size: "",
          collection: "Published in “What Supermarkets Open on August 15: Hours of Mercadona, Carrefour, Lidl, Aldi, and DIA,” Demócrata, August 11, 2026",
          source: "Demócrata",
          sourceUrl: "https://www.democrata.es/en/economy/what-supermarkets-open-on-august-15-hours-of-mercadona-carrefour-lidl-aldi-and-dia/",
          description: `The sharp contrast between this picture and the one on the left is very noticeable. The bright overhead lights and the glass casings on all the aisles are hard to miss. One important aspect is that all of the items in this picture are either packaged, frozen, or both. This is especially striking because it means that not a single item in that market was made locally. They were all shipped from somewhere, packaged, and then shipped to the Balearic Islands for sale. That connection Mediterranean laborers and buyers once had with vendors selling their own products and catch is gone because of mass commercialization. In relation to the left picture, there is an interesting connection between the two. In the left one, the fisherman is fixing his net, most likely after a day of fishing, and some pieces of it are ripped. Now, after his day of work, he is forced to fix his net monotonously for the next day. In the picture on the right, major elements of mass consumerism are present. While the fisherman back then had to work to fix his net, many people today buy food packaged in layers of plastic and trash that will end up being thrown out. This idea of reusability and single-use items has only recently become a topic of discussion. Just like in the left picture, there is no question whether the man should fix his net.`,
        },
      ],
    },
  ],

  /* ---------------- OPTIONAL SUPPLEMENTARY IMAGES (no descriptions) ---------------- */
  supplementary: [
    // { image: "images/extra-1.jpg", caption: "Photographer, *Title*, date. Source: ..." },
  ],

  /* ---------------- WORKS CITED (Chicago style, alphabetical) ---------------- */
  worksCited: [
    `Altmayer, Anne. *The Mediterranean Fishing Area: State of Play*. Briefing. European Parliamentary Research Service, November 12, 2024. [https://www.europarl.europa.eu/RegData/etudes/BRIE/2024/766245/EPRS_BRI(2024)766245_EN.pdf](https://www.europarl.europa.eu/RegData/etudes/BRIE/2024/766245/EPRS_BRI%282024%29766245_EN.pdf).`,
    `Bellon, Denise. *Fisherman Mending His Nets, Ibiza, Balearic Islands, Spain*. 1935. Ferrotyped gelatin silver print, 11 3/8 × 9 in. Syracuse University Art Museum, 2021.0410. [https://onlinecollections.syr.edu/objects/44609/fisherman-mending-his-nets-ibiza-balearic-islands-spain-a](https://onlinecollections.syr.edu/objects/44609/fisherman-mending-his-nets-ibiza-balearic-islands-spain-a).`,
    `Coretti, Riccardo. “Port of Trieste: Authority Revokes Decree on DFDS Ships.” *AdriaPorts*, December 2, 2026. [https://www.adriaports.com/en/logistics/port-of-trieste-authority-revokes-decree-on-dfds-ships/](https://www.adriaports.com/en/logistics/port-of-trieste-authority-revokes-decree-on-dfds-ships/).`,
    `DialSc. “Aegina.” Accessed December 4, 2026. [https://www.dialsc.gr/en/aegina/](https://www.dialsc.gr/en/aegina/).`,
    `Iordanidis, Socrates. *Work at the Harbor, Thessaloniki*. Postwar period, n.d. Silver gelatin film, 6 × 6 cm. MOMus – Thessaloniki Museum of Photography. Google Arts & Culture. [https://artsandculture.google.com/asset/work-at-the-harbor-thessaloniki/LgEhc5BDzqsTKw](https://artsandculture.google.com/asset/work-at-the-harbor-thessaloniki/LgEhc5BDzqsTKw).`,
    `Papaioannou, Voula Th. *Fishermen on the Island of Aegina*. Ca. 1950. Black-and-white negative. Benaki Museum, Athens. Google Arts & Culture. [https://artsandculture.google.com/asset/fishermen-on-the-island-of-aegina/yQG5DUQYJF0Uvw](https://artsandculture.google.com/asset/fishermen-on-the-island-of-aegina/yQG5DUQYJF0Uvw).`,
    `Rogan, Yiannis. “Port of Thessaloniki – Container Terminal.” Rogan Associates, September 9, 2019. [https://www.roganassoc.gr/port-of-thessaloniki-container-terminal/](https://www.roganassoc.gr/port-of-thessaloniki-container-terminal/).`,
    `Strand, Paul. *Port, Adriatic, Italy*. 1952. Gelatin silver print, 11.7 × 14.9 cm. National Gallery of Art, Washington, DC, Southwestern Bell Corporation Paul Strand Collection, 1991.216.45. [https://www.nga.gov/artworks/74151-port-adriatic-italy](https://www.nga.gov/artworks/74151-port-adriatic-italy).`,
    `“What Supermarkets Open on August 15: Hours of Mercadona, Carrefour, Lidl, Aldi, and DIA.” *Demócrata*, August 11, 2026. [https://www.democrata.es/en/economy/what-supermarkets-open-on-august-15-hours-of-mercadona-carrefour-lidl-aldi-and-dia/](https://www.democrata.es/en/economy/what-supermarkets-open-on-august-15-hours-of-mercadona-carrefour-lidl-aldi-and-dia/).`,
  ],
};
