/** One home on the map, with its texts already in the page's language. */
export type MapListing = {
  id: string;
  href: string;
  title: string;
  /** "Tangier · For sale" */
  place: string;
  reference: string;
  /** "6,900,000 MAD", "16,000 MAD / month" */
  price: string;
  /** On the pin: "6.9M", "16,000 / month" */
  shortPrice: string;
  /** "5 beds · 4 baths · 420 m²" */
  facts: string;
  photoLabel: string;
  photoCaption: string;
  /** Demo photo address. */
  photo?: string;
  underOffer: boolean;
  lat: number;
  lng: number;
};

export type ListingMapLabels = {
  /** Name of the map region. */
  map: string;
  /** "8 homes on the map · pick one to see it" */
  list: string;
  /** "See this home" */
  see: string;
  loading: string;
};
