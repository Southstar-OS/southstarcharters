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
