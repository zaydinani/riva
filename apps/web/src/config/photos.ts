import type { City, Listing, Mode, PropertyType, Room } from '@/lib/data/schemas';

/**
 * Demo photos (template content). Hot-linked from Wikimedia Commons, Flickr and rawpixel through
 * Openverse, all under CC0, public domain, CC BY or CC BY-SA: keep `credit` + `source` with them
 * (they are listed in docs/PHOTO-CREDITS.md). Replace every one with the agency's own photos
 * before going live.
 */
export type Photo = {
  src: string;
  /** Title — author, licence. */
  credit: string;
  /** Page where the photo and its licence are published. */
  source: string;
  /** Which part stays in view when the photo is cropped (`object-position`), e.g. a face. */
  focus?: string;
};

/** Photos by what they show (listing galleries). */
export const roomPhotos: Record<Room, Photo[]> = {
  facade: [
    {
      src: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvdXB3azYxODc5NTY1LXdpa2ltZWRpYS1pbWFnZS1rb3djd3J0Zi5qcGc.jpg',
      credit: 'Greece white villa — unknown, CC0',
      source:
        'https://www.rawpixel.com/image/3285062/free-photo-image-greece-interior-design-architecture',
    },
  ],
  entrance: [
    {
      src: 'https://live.staticflickr.com/8103/8565680721_b4c9c133e0_b.jpg',
      credit: 'Bahia Palace, Marrakesh — pavlinajane, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/60291025@N05/8565680721',
    },
    {
      src: 'https://live.staticflickr.com/5041/5339954709_e8af9230d1_b.jpg',
      credit: 'marrakech: bahia palace — flequi, CC BY 2.0',
      source: 'https://www.flickr.com/photos/83085326@N00/5339954709',
    },
  ],
  'living-room': [
    {
      src: 'https://live.staticflickr.com/3797/10798143964_5fc2e95a00_b.jpg',
      credit: 'Modern living room interior | Design Loft — Foto Miki Digital, Public domain',
      source: 'https://www.flickr.com/photos/96511847@N04/10798143964',
    },
    {
      src: 'https://live.staticflickr.com/3768/9200493419_60e8f1ee79_b.jpg',
      credit: 'Modern living room interior | Design Loft — Foto Miki Digital, Public domain',
      source: 'https://www.flickr.com/photos/96511847@N04/9200493419',
    },
    {
      src: 'https://live.staticflickr.com/3702/9203762080_23f7b38ef9_b.jpg',
      credit: 'modern living room — Foto Miki Digital, Public domain',
      source: 'https://www.flickr.com/photos/96511847@N04/9203762080',
    },
    {
      src: 'https://live.staticflickr.com/3745/9200932367_e7d095cd99_b.jpg',
      credit: 'Modern living room — Foto Miki Digital, Public domain',
      source: 'https://www.flickr.com/photos/96511847@N04/9200932367',
    },
  ],
  kitchen: [
    {
      src: 'https://live.staticflickr.com/65535/54595477920_b229a439f4_b.jpg',
      credit:
        'Modern kitchen interior design featuring light colors and minimalist style with sleek cabinets and elegant countertops — nenadstojkovicart, CC BY 2.0',
      source: 'https://www.flickr.com/photos/202846129@N03/54595477920',
    },
    {
      src: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4MTI3NDc2NS1pbWFnZS1rd3Z3NXJ4dy5qcGc.jpg',
      credit: 'Free modern kitchen interior image — unknown, CC0',
      source: 'https://www.rawpixel.com/image/5912749/image-public-domain-kitchen-interior',
    },
    {
      src: 'https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMjczNjAzLWltYWdlLWt3dnkwOHJnLmpwZw.jpg',
      credit: 'Free modern kitchen interior image — unknown, CC0',
      source:
        'https://www.rawpixel.com/image/5924425/photo-image-public-domain-kitchen-living-room',
    },
    {
      src: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4NjU4MDk1LWltYWdlLWt3dnY4ZWkxLmpwZw.jpg',
      credit: 'Free modern kitchen interior image — unknown, CC0',
      source: 'https://www.rawpixel.com/image/5906894/photo-image-public-domain-kitchen-interior',
    },
  ],
  dining: [
    {
      src: 'https://live.staticflickr.com/5322/9199999759_5977a397a4_b.jpg',
      credit:
        'modern dining room interior with sea / ocean view — Foto Miki Digital, Public domain',
      source: 'https://www.flickr.com/photos/96511847@N04/9199999759',
    },
    {
      src: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L25zMTc4NzAtaW1hZ2Uta3d2eTl6NXQuanBn.jpg',
      credit: 'Free dining room interior design — unknown, CC0',
      source: 'https://www.rawpixel.com/image/5925977/photo-image-frame-light-public-domain',
    },
    {
      src: 'https://pd.w.org/2026/11/3646b01489d067d64.90441498-2048x1365.jpg',
      credit:
        'Modern home dining room interior featuring a marble-top dining table with six green cushioned chairs, white tiled flooring, recessed ceiling lights, and a glass-railing staircase in the background. — jubybivin, CC0',
      source: 'https://wordpress.org/photos/photo/3646b01489/',
    },
  ],
  bedroom: [
    {
      src: 'https://live.staticflickr.com/8144/29844388151_3d13063041_b.jpg',
      credit: 'Bedroom Interior Design — Paintzen, CC BY 2.0',
      source: 'https://www.flickr.com/photos/147489968@N06/29844388151',
    },
    {
      src: 'https://live.staticflickr.com/8421/29813589472_53bd1d15c6_b.jpg',
      credit: 'Master Bedroom Interior Design — Paintzen, CC BY 2.0',
      source: 'https://www.flickr.com/photos/147489968@N06/29813589472',
    },
    {
      src: 'https://live.staticflickr.com/8606/28277344163_ac44e6cfdc_b.jpg',
      credit:
        'OZEN BY ATMOSPHERE - EARTH VILLA BEDROOM INTERIOR WITH VIEW — Hasselkus PR, Public domain',
      source: 'https://www.flickr.com/photos/54550615@N03/28277344163',
    },
  ],
  bathroom: [
    {
      src: 'https://live.staticflickr.com/7829/46650341834_46a2676048_b.jpg',
      credit:
        'contemporary bathroom design, modern bathroom decorating idea — PickComfort, CC BY 2.0',
      source: 'https://www.flickr.com/photos/161816492@N07/46650341834',
    },
    {
      src: 'https://upload.wikimedia.org/wikipedia/commons/5/5b/Modern_Bathroom_Countertop.jpg',
      credit: 'Modern Bathroom Countertop — XanderL, CC BY-SA 4.0',
      source: 'https://commons.wikimedia.org/w/index.php?curid=69344351',
    },
    {
      src: 'https://live.staticflickr.com/65535/52489540534_da6f2d9dea_b.jpg',
      credit:
        'The modern bathrooms Inside the Straat Museum for Street Art and Graffiti - Amsterdam, Netherlands — Joetography LLC, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/59398780@N00/52489540534',
    },
    {
      src: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2ZsMzcxMzIyNzk4NDItaW1hZ2Uta3liZWpzb3UuanBn.jpg',
      credit: 'Modern bathroom interior — unknown, CC0',
      source: 'https://www.rawpixel.com/image/6042774/photo-image-public-domain-house-home',
    },
  ],
  terrace: [
    {
      src: 'https://live.staticflickr.com/2772/4246033755_de0264c7fd_b.jpg',
      credit: 'Tossa de Mar — obscure allusion, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/26158205@N04/4246033755',
    },
  ],
  'roof-terrace': [
    {
      src: 'https://live.staticflickr.com/65535/49123898421_e903625899_b.jpg',
      credit: 'Morocco - Marrakech - rooftop terrace cafe — muffinn, CC BY 2.0',
      source: 'https://www.flickr.com/photos/26445715@N00/49123898421',
    },
    {
      src: 'https://live.staticflickr.com/65535/49123404983_a8fcd3c00d_b.jpg',
      credit: 'Morocco - Marrakech - rooftop terrace cafe — muffinn, CC BY 2.0',
      source: 'https://www.flickr.com/photos/26445715@N00/49123404983',
    },
  ],
  balcony: [
    {
      src: 'https://live.staticflickr.com/2761/4428370279_abbf5b12c0_b.jpg',
      credit: 'Another View From Room 3319 — foilman, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/24484507@N00/4428370279',
    },
    {
      src: 'https://live.staticflickr.com/40/78862225_6164d28e4f_b.jpg',
      credit: 'Hotel Porto Santa Maria, Funchal, Madeira — Paul Stephenson, CC BY 2.0',
      source: 'https://www.flickr.com/photos/25979189@N00/78862225',
    },
    {
      src: 'https://live.staticflickr.com/2927/14320697667_86fb1270df_b.jpg',
      credit: 'Menorca — davidhc, CC BY 2.0',
      source: 'https://www.flickr.com/photos/90854662@N00/14320697667',
    },
  ],
  courtyard: [
    {
      src: 'https://live.staticflickr.com/40/152967063_bad14830b7_b.jpg',
      credit: 'Riad Nora — alexdecarvalho, CC BY 2.0',
      source: 'https://www.flickr.com/photos/51035823282@N01/152967063',
    },
    {
      src: 'https://live.staticflickr.com/7569/15920037111_f81ac9d50c_b.jpg',
      credit: 'Riad Malaika Essaouira - Sept 2014 - 20 — andynash, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/94611718@N00/15920037111',
    },
  ],
  pool: [
    {
      src: 'https://live.staticflickr.com/4136/4789359688_c5c16263bb_b.jpg',
      credit: 'Villa Paradiso — Jesse Wagstaff, CC BY 2.0',
      source: 'https://www.flickr.com/photos/49503128117@N01/4789359688',
    },
    {
      src: 'https://live.staticflickr.com/8207/8189925965_70a7b32960_b.jpg',
      credit: 'Pool — wwarby, CC BY 2.0',
      source: 'https://www.flickr.com/photos/26782864@N00/8189925965',
    },
    {
      src: 'https://live.staticflickr.com/42/125510752_fd15e7307f_b.jpg',
      credit: 'Finished Pool Construction — billjacobus1, CC BY 2.0',
      source: 'https://www.flickr.com/photos/67513462@N00/125510752',
    },
  ],
  garden: [
    {
      src: 'https://live.staticflickr.com/2455/3556973953_93032dff26_b.jpg',
      credit: 'Mediterranean Garden in May — Old Itch, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/71154825@N00/3556973953',
    },
    {
      src: 'https://live.staticflickr.com/1444/26662860732_ef904f5689_b.jpg',
      credit: 'mediterranean garden — nicolas.boullosa, CC BY 2.0',
      source: 'https://www.flickr.com/photos/90802476@N00/26662860732',
    },
  ],
  view: [
    {
      src: 'https://live.staticflickr.com/5184/5593811838_da36d3948d_b.jpg',
      credit: 'Cap Malabata - Tangiers — Mehdi iddar photography, CC BY 2.0',
      source: 'https://www.flickr.com/photos/60165824@N04/5593811838',
    },
    {
      src: 'https://live.staticflickr.com/65535/52420133389_1afc94c615_b.jpg',
      credit: 'Gibraltar — sky_hlv, CC BY 2.0',
      source: 'https://www.flickr.com/photos/91124353@N05/52420133389',
    },
    {
      src: 'https://live.staticflickr.com/4068/4252954055_42c8ec481c_b.jpg',
      credit: 'Jebel Musa - Gibraltar (3x) — BY-YOUR-⌘, CC BY 2.0',
      source: 'https://www.flickr.com/photos/35042256@N00/4252954055',
    },
  ],
};

/** Cover photos by kind of home. */
export const typePhotos: Record<PropertyType, Photo[]> = {
  apartment: [
    {
      src: 'https://live.staticflickr.com/5774/30452706885_b381615b01_b.jpg',
      credit:
        "2016.10 - 'A residential apartments building, as bridge' - Amsterdam photo of modern architecture - picture of heavy concrete construction - geotagged free urban picture, in public domain / Commons CCO; city photography, Fons Heijnsbroek, Netherlands — Amsterdam free photos & pictures of the Dutch city, CC0",
      source: 'https://www.flickr.com/photos/104736837@N03/30452706885',
    },
    {
      src: 'https://live.staticflickr.com/124/348609509_75933f23c3_b.jpg',
      credit: 'Apartment building — sylvar, CC BY 2.0',
      source: 'https://www.flickr.com/photos/44124401501@N01/348609509',
    },
  ],
  villa: [roomPhotos.pool[0] as Photo, roomPhotos.facade[0] as Photo],
  riad: [
    {
      src: 'https://live.staticflickr.com/65535/49184942186_6c9d7d83a8_b.jpg',
      credit: 'Riad, Marrakech, Morocco, 摩洛哥, — cattan2011, CC BY 2.0',
      source: 'https://www.flickr.com/photos/68166820@N08/49184942186',
    },
    {
      src: 'https://live.staticflickr.com/65535/51412368975_6dfd9bf0c4_b.jpg',
      credit: 'Riad, Marrakech, Morocco, 摩洛哥, — cattan2011, CC BY 2.0',
      source: 'https://www.flickr.com/photos/68166820@N08/51412368975',
    },
    {
      src: 'https://live.staticflickr.com/65535/53489110213_72000b1bb9_b.jpg',
      credit: 'Our Riad, Marrakech — John Leeson TO, CC BY 2.0',
      source: 'https://www.flickr.com/photos/111614824@N07/53489110213',
    },
  ],
  penthouse: [
    {
      src: 'https://live.staticflickr.com/8202/8216112273_456a17dea9_b.jpg',
      credit:
        'Acqua, luxury beachfront residential builiding at Punta del Este will resort by Arq. Rafael Viñoly | 121124-1111-jikatu — jikatu, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/7221539@N06/8216112273',
    },
    {
      src: 'https://live.staticflickr.com/4208/35648655185_d91beaa1a2_b.jpg',
      credit: 'Presidential Penthouse — Kirt Edblom, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/27190564@N02/35648655185',
    },
  ],
  townhouse: [
    {
      src: 'https://live.staticflickr.com/5223/5744052117_dea794a51d_b.jpg',
      credit: 'Moroccan House — jaycross, CC BY 2.0',
      source: 'https://www.flickr.com/photos/66151780@N00/5744052117',
    },
    {
      src: 'https://live.staticflickr.com/4020/4283149844_cdb332bd52_b.jpg',
      credit: 'A Moroccan Housing estate — AdamAxon, CC BY 2.0',
      source: 'https://www.flickr.com/photos/31545027@N03/4283149844',
    },
  ],
};

/** One or two photos of each city. */
export const cityPhotos: Record<City, Photo[]> = {
  tangier: [
    {
      src: 'https://upload.wikimedia.org/wikipedia/commons/2/29/Tangier_-_44699733295.jpg',
      credit: 'Tangier - 44699733295 — Mike McBey, CC BY 2.0',
      source: 'https://commons.wikimedia.org/w/index.php?curid=90617827',
    },
    {
      src: 'https://live.staticflickr.com/1955/44699733295_9f7141c7df_b.jpg',
      credit: 'Tangier — M McBey, CC BY 2.0',
      source: 'https://www.flickr.com/photos/158652122@N02/44699733295',
    },
  ],
  marrakech: [
    {
      src: 'https://live.staticflickr.com/3008/3003990646_9391929d17_b.jpg',
      credit: 'Marrakech Rooftops — jonl1973, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/82916658@N00/3003990646',
    },
    {
      src: 'https://live.staticflickr.com/8622/15835756756_b9dd64acfc_b.jpg',
      credit: 'Medersa Ben Youssef Marrakech - Sept 2014 - 13 — andynash, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/94611718@N00/15835756756',
    },
  ],
  casablanca: [
    {
      src: 'https://live.staticflickr.com/4043/4671904807_a01a21727d_b.jpg',
      credit: 'Casablanca Mosque Hassan — laura0509, CC BY-SA 2.0',
      source: 'https://www.flickr.com/photos/38788519@N05/4671904807',
    },
    {
      src: 'https://live.staticflickr.com/104/276401971_77af2ae11b_b.jpg',
      credit: "The mosque Hassan II at dawn, Casablanca, Morocco — Milamber's portfolio, CC BY 2.0",
      source: 'https://www.flickr.com/photos/90956808@N00/276401971',
    },
  ],
};

const officePhotos = [
  {
    src: 'https://live.staticflickr.com/3122/2290703872_2d85d62829_b.jpg',
    credit: 'OurPatch Office Interior — Hunter!, CC BY-SA 2.0',
    source: 'https://www.flickr.com/photos/57784355@N00/2290703872',
  },
  {
    src: 'https://live.staticflickr.com/5612/15753765561_b8f0af5789_b.jpg',
    credit: 'Parkside - office interior 6 — University of Essex, CC BY 2.0',
    source: 'https://www.flickr.com/photos/46452859@N03/15753765561',
  },
];

const streetPhotos = [
  {
    src: 'https://live.staticflickr.com/7412/9489328497_46375eac1d_b.jpg',
    credit: "Colors of Tangier's medina — qcom, CC BY-SA 2.0",
    source: 'https://www.flickr.com/photos/11253414@N00/9489328497',
  },
  {
    src: 'https://live.staticflickr.com/4779/39929538915_4dd79fa3b2_b.jpg',
    credit: 'Tangier Medina — Travel4Brews, CC BY 2.0',
    source: 'https://www.flickr.com/photos/137952227@N05/39929538915',
  },
  {
    src: 'https://live.staticflickr.com/812/39929539205_fcab544c90_b.jpg',
    credit: 'Tangier Medina — Travel4Brews, CC BY 2.0',
    source: 'https://www.flickr.com/photos/137952227@N05/39929539205',
  },
];

/** A stable choice from a list: the same seed always gives the same photo. */
export function pickPhoto(photos: readonly Photo[], seed: string): Photo {
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return photos[hash % photos.length] as Photo;
}

/** A listing's cover photo, from its kind of home. */
export function listingCoverPhoto(listing: Pick<Listing, 'id' | 'type'>): Photo {
  return pickPhoto(typePhotos[listing.type], listing.id);
}

/** A listing's photo of one room. */
export function listingRoomPhoto(listing: Pick<Listing, 'id'>, room: Room): Photo {
  return pickPhoto(roomPhotos[room], `${listing.id}-${room}`);
}

/** The photo of each offer on the home page ("Three ways to find a home"). */
export const offerPhotos: Record<Mode, Photo> = {
  buy: roomPhotos.pool[0] as Photo,
  rent: roomPhotos['living-room'][0] as Photo,
  stay: typePhotos.riad[0] as Photo,
};

/** "Just listed" banner on the home page (the newest home is a restored riad): 5120 px wide. */
const justListedPhoto: Photo = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Riad_Papillon_patio_at_night.jpg',
  credit: 'Riad Papillon patio at night — Marrakechriads, CC BY-SA 3.0',
  source: 'https://commons.wikimedia.org/wiki/File:Riad_Papillon_patio_at_night.jpg',
};

/** Last photo of the home page, under the newsletter: summer on the Strait (4096 px wide). */
const summerBeachPhoto: Photo = {
  src: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Dalia_beach_we_can_see_gibraltar.jpg',
  credit: 'Dalia beach, we can see Gibraltar — Abdelkarim chaara, CC BY-SA 4.0',
  source: 'https://commons.wikimedia.org/wiki/File:Dalia_beach_we_can_see_gibraltar.jpg',
  focus: '50% 80%',
};

/** Photos of the agency's pages. */
export const pagePhotos = {
  justListed: justListedPhoto,
  newsletter: summerBeachPhoto,
  aboutHero: streetPhotos[0] as Photo,
  aboutStory: officePhotos[0] as Photo,
  whoWeAre: streetPhotos[1] as Photo,
  ownerHero: roomPhotos.facade[0] as Photo,
  office: (city: City) => pickPhoto(cityPhotos[city], `office-${city}`),
  officeInside: officePhotos,
  whyRiva: {
    bathroom: roomPhotos.bathroom[0] as Photo,
    terrace: roomPhotos.terrace[0] as Photo,
    living: roomPhotos['living-room'][1] as Photo,
  },
};

/**
 * Demo portraits (CC0 stock photos of models from StockSnap) for the invented advisors, by first
 * name, and the invented reviews, by key. Replace with the agency's team and real clients.
 */
export const advisorPhotos: Record<string, Photo> = {
  Yasmine: {
    src: 'https://cdn.stocksnap.io/img-thumbs/960w/KSXH58AKBR.jpg',
    credit: 'Woman Portrait — Candace McDaniel, CC0',
    source: 'https://stocksnap.io/photo/woman-portrait-KSXH58AKBR',
    focus: '80% 30%',
  },
  Omar: {
    src: 'https://cdn.stocksnap.io/img-thumbs/960w/7BQNRHB6EX.jpg',
    credit: 'Business Man — Direct Media, CC0',
    source: 'https://stocksnap.io/photo/business-man-7BQNRHB6EX',
  },
  Salma: {
    src: 'https://cdn.stocksnap.io/img-thumbs/960w/ZEXCRGH1GV.jpg',
    credit: 'Woman Portrait — Joseph L. Etchingham, CC0',
    source: 'https://stocksnap.io/photo/woman-portrait-ZEXCRGH1GV',
  },
  Karim: {
    src: 'https://cdn.stocksnap.io/img-thumbs/960w/IVZBYWKEFM.jpg',
    credit: 'Business Man — Direct Media, CC0',
    source: 'https://stocksnap.io/photo/business-man-IVZBYWKEFM',
  },
};

export const reviewPhotos: Record<string, Photo> = {
  nadia: {
    src: 'https://cdn.stocksnap.io/img-thumbs/960w/VDJ2M0I91U.jpg',
    credit: 'Smiling Woman — Matt Moloney, CC0',
    source: 'https://stocksnap.io/photo/smiling-woman-VDJ2M0I91U',
  },
  mehdi: {
    src: 'https://cdn.stocksnap.io/img-thumbs/960w/RK2MKDNDJQ.jpg',
    credit: 'Smiling Man — Matt Moloney, CC0',
    source: 'https://stocksnap.io/photo/smiling-man-RK2MKDNDJQ',
  },
  khadija: {
    src: 'https://cdn.stocksnap.io/img-thumbs/960w/IDO6DVW9KN.jpg',
    credit: 'Smiling Woman — Matt Moloney, CC0',
    source: 'https://stocksnap.io/photo/smiling-woman-IDO6DVW9KN',
  },
  youssef: {
    src: 'https://cdn.stocksnap.io/img-thumbs/960w/A92FDFKT0F.jpg',
    credit: 'Business Man — Direct Media, CC0',
    source: 'https://stocksnap.io/photo/business-man-A92FDFKT0F',
    focus: '50% 25%',
  },
  imane: {
    src: 'https://cdn.stocksnap.io/img-thumbs/960w/J2PTEFNZTE.jpg',
    credit: 'Woman Portrait — Matt Moloney, CC0',
    source: 'https://stocksnap.io/photo/woman-portrait-J2PTEFNZTE',
    focus: '50% 20%',
  },
  hamza: {
    src: 'https://cdn.stocksnap.io/img-thumbs/960w/3LMPSCJQGQ.jpg',
    credit: 'Smiling Man — Matt Moloney, CC0',
    source: 'https://stocksnap.io/photo/smiling-man-3LMPSCJQGQ',
  },
};

/** Every photo once, for the credits page. */
export const allPhotos: Photo[] = [
  ...new Map(
    [
      ...Object.values(roomPhotos).flat(),
      ...Object.values(typePhotos).flat(),
      ...Object.values(cityPhotos).flat(),
      ...officePhotos,
      ...streetPhotos,
      justListedPhoto,
      summerBeachPhoto,
      ...Object.values(advisorPhotos),
      ...Object.values(reviewPhotos),
    ].map((photo) => [photo.src, photo]),
  ).values(),
];
