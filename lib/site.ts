/** Global site configuration — single source of truth for brand, contact, and SEO defaults. */

export const siteConfig = {
  name: "SouthStar Charters",
  tagline: "No Bad Bite",
  description:
    "Explore the best tourist spots of New York Harbor and fish the Jersey Shore with SouthStar Charters. Private harbor tours, inshore and offshore fishing charters, and spearfishing from Staten Island, NY.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://southstarchartersnj.com",
  ogImage: "/images/gallery/southstar_gallery_5.webp",

  contact: {
    phone: "(833) 464-8687", // national toll-free booking line
    phoneTel: "+18334648687",
    email: "info@southstarchartersnj.com",
    // Primary NAP anchor = the verified Wyckoff Business Profile.
    address: {
      street: "431 Lafayette Ave",
      city: "Wyckoff",
      state: "NJ",
      zip: "07481",
    },
  },

  /**
   * Locations. Wyckoff is the canonical NAP / sole LocalBusiness anchor; the
   * marinas are DEPARTURE POINTS we operate from (not separate businesses).
   * Marina phones are departure-point info only — booking is the toll-free line
   * above. Coordinates come from the owner's verified Google Business profiles.
   * (No Wyckoff coordinate is published, so the anchor carries no geo.)
   */
  locations: {
    primary: {
      name: "SouthStar Charters NJ / NY",
      role: "Main office",
      address: {
        street: "431 Lafayette Ave",
        city: "Wyckoff",
        state: "NJ",
        zip: "07481",
      },
    },
    departurePoints: [
      {
        name: "Bayview Harbor",
        role: "Departure point",
        address: {
          street: "1301 Bayview Ave",
          city: "Barnegat Light",
          state: "NJ",
          zip: "08006",
        },
        geo: { lat: 39.7543491, lng: -74.1119982 },
        marinaPhone: "(609) 494-7450",
        speciesHref: "/species",
        fishery:
          "Our primary offshore canyon and HMS grounds — bluefin, yellowfin, bigeye, albacore, mahi, wahoo, and swordfish — plus seasonal striped bass.",
      },
      {
        name: "Atlantis Marina",
        role: "Departure point",
        address: {
          street: "183 Mansion Ave",
          city: "Staten Island",
          state: "NY",
          zip: "10308",
        },
        geo: { lat: 40.5435574, lng: -74.1414529 },
        marinaPhone: "(718) 966-9700",
        speciesHref: "/species#striped-bass",
        fishery: "Seasonal striped bass.",
      },
      {
        // Owner-requested departure point (2026-12-14). Address, coordinates
        // and marina line are from Palisades Interstate Park public sources
        // (njpalisades.org; Englewood Picnic Area GPS) — VERIFY with owner.
        name: "Englewood Boat Basin",
        role: "Departure point",
        address: {
          street: "Henry Hudson Drive",
          city: "Englewood Cliffs",
          state: "NJ",
          zip: "07632",
        },
        geo: { lat: 40.875925, lng: -73.946678 },
        marinaPhone: "(201) 518-6954",
        speciesHref: "/species",
        fishery:
          "On the Hudson River below the Palisades cliffs in Palisades Interstate Park, just north of the George Washington Bridge.",
        /**
         * Opening as of 2026-12-29. Sources, all owner-verifiable:
         *  - Marina season May 1 – Oct 15: Englewood Marina, LLC "Summer 2026
         *    Contract Agreement and Regulations" (clause 2), which also sets the
         *    Oct 15 haul-out for winter storage. 2027 dates not yet published
         *    by the marina — VERIFY before the season, then update this block.
         *  - Striped bass season April 1 – Nov 30 north of the George Washington
         *    Bridge, and closed to striper fishing Dec 1 – Mar 31: NYSDEC
         *    "Striped Bass" and "Tidal Hudson River Special Regulations".
         *  - Fluke May 4 – Sept 25 (2026 NJ rules): NJ DEP "Attention Anglers".
         *  - Bluefish / weakfish presence: NJ DEP 2026 Marine Digest
         *    "Where and When to Catch Fish" (bluefish Apr–Dec, weakfish May–Nov).
         *  - Park hours, 5 mph basin limit, alcohol, after-hours parking:
         *    Palisades Interstate Park regulations page.
         *  - Saltwater Registry: individual anglers 16 and older must register,
         *    except those fishing solely aboard a registered for-hire vessel:
         *    NJDEP Saltwater Registry FAQ.
         * No bag or size limits are published in this copy. Limits change by
         * notice and differ either side of the state line — VERIFY each season
         * before quoting any number on the site.
         */
        englewoodTrips: {
          title: "Trips from Englewood Boat Basin",
          intro:
            "Englewood is our Hudson River dock, about two miles north of the George Washington Bridge. The river fishes differently from the ocean, so these are the trips we run from here.",
          seasonNote:
            "The marina's summer season runs May 1 to October 15, which sets the edges of our Englewood calendar. Fuel dock hours are 9 AM to 5 PM daily from May 1 through November 1.",
          items: [
            {
              name: "Spring Striped Bass",
              months: "May – June",
              detail:
                "Striped bass push up the Hudson to spawn each spring. New York's Hudson River season opens April 1, and our Englewood trips start when the marina opens on May 1.",
            },
            {
              name: "Summer Striped Bass, Dawn and Dusk",
              months: "June – August",
              detail:
                "Bass hold in the river through the summer. Short early-morning and evening trips fish the coolest, quietest hours on the water.",
            },
            {
              name: "Summer Mixed Bag",
              months: "May – September",
              detail:
                "Fluke, bluefish and weakfish in the same stretch of river. New Jersey's fluke season runs May 4 to September 25.",
            },
            {
              name: "Sunset and Skyline Cruise",
              months: "May – September",
              detail:
                "A non-fishing cruise south past the George Washington Bridge, with the Manhattan skyline to one side and the Palisades cliffs to the other. The park closes at 9 PM from April through October, so these trips are back before then.",
            },
            {
              name: "Fall Striped Bass",
              months: "September – October 15",
              detail:
                "The fall feed is the last window here. The marina's summer contracts end October 15, so our Englewood trips stop for the year after that.",
            },
          ],
          rules: {
            title: "Park rules that affect your trip",
            items: [
              "Park hours are 6 AM to 9 PM April through October and 6 AM to 7 PM November through March. After-hours and overnight parking are prohibited.",
              "Boat basin and anchorage areas are a 5 mph zone.",
              "All state size and possession limits apply. Striped bass rules differ on either side of the George Washington Bridge, so the captain briefs the rules in force for your trip. If you also fish from shore on your own, anglers 16 and older need the free New Jersey Saltwater Registry permit; fishing solely aboard a registered charter vessel is exempt.",
              "Alcohol is not allowed in the park without a park permit, so please leave it in the car or on the boat.",
            ],
          },
          sourceLabel: "Palisades Interstate Park",
          sourceHref: "https://njpalisades.org/boating/",
          rulesHref: "https://njpalisades.org/regulations/",
          seasonSourceLabel: "New York State DEC (Hudson River striped bass)",
          seasonSourceHref:
            "https://dec.ny.gov/things-to-do/freshwater-fishing/regulations/tidal-hudson-river-special-regulations",
          limitsSourceLabel: "NJ Fish & Wildlife marine seasons",
          limitsSourceHref:
            "https://dep.nj.gov/njfw/fishing/marine/seasons-and-regulations/",
        },
        nearby: {
          title: "Hiking near Englewood Boat Basin",
          intro:
            "The boat basin sits inside Palisades Interstate Park, so there is a lot to do on land before or after your trip.",
          items: [
            {
              name: "Shore Trail (white markers)",
              detail:
                "A wide, level path along the Hudson. About a mile south of the boat basin is Ross Dock Picnic Area.",
            },
            {
              name: "Dyckman Hill Trail (yellow markers)",
              detail:
                "Climbs about 340 feet from the boat basin to the Long Path on top of the cliffs.",
            },
            {
              name: "Long Path (aqua markers)",
              detail:
                "Runs along the top of the Palisades, with views over the river and down to the boat basin.",
            },
            {
              name: "Carpenter\u2019s Loop",
              detail:
                "Moderate. About 5.5 miles, 2.5 hours round trip, and can be shortened by about half. Starts and ends at Englewood Picnic Area.",
            },
            {
              name: "Clinton Point Hike",
              detail: "Challenging. About 8 miles, 5 hours round trip.",
            },
            {
              name: "Englewood Picnic Area",
              detail:
                "Next to the boat basin, with picnic tables, grills, restrooms, a playground and Bloomer\u2019s Beach. Grounds are open year-round; restrooms may be closed in winter. Metered parking April through October.",
            },
          ],
          sourceLabel: "Palisades Interstate Park (NJ)",
          sourceHref: "https://njpalisades.org/englewood/",
          mapHref: "https://njpalisades.org/wp-content/uploads/2025/03/hikeEnglewood.pdf",
        },
      },
    ],
    /**
     * Additional pickup locations the owner operates from but for which no
     * verified coordinates or marina phone are published. They carry name +
     * town only — no map link, no phone, nothing invented. Not NAP anchors.
     */
    pickupLocations: [
      { name: "Light House Marina", city: "Barnegat Light", state: "NJ" },
      { name: "Shark River", city: "Belmar", state: "NJ" },
    ],
  },

  social: {
    facebook: "https://www.facebook.com/southstarchartersnjny/",
    instagram: "https://www.instagram.com/southstarfishingcharters/",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Harbor Tours", href: "/harbor-tours" },
    { label: "Fishing Charters", href: "/fishing-charters" },
    { label: "Species & Seasons", href: "/species" },
    { label: "Rates", href: "/rates" },
    { label: "About", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "FAQ", href: "/faq" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
