/**
 * Demo page content for each listing (invented, like the listings): description, amenities,
 * places nearby and the figures of the offer. Keyed by listing id; validated with
 * `listingDetailsSchema` when the site builds, and every listing must have an entry.
 */
export const listingDetails = {
  'l-0142': {
    description: [
      {
        en: 'A two-floor villa at the end of a quiet lane on the hill above the sea, built in 2015 and kept in very good condition. The living room, kitchen and one bedroom are on the ground floor and open onto a covered terrace, the pool and a 900 m² garden of olive trees and bougainvillea.',
        fr: 'Une villa sur deux niveaux au bout d’une ruelle calme, sur la colline au-dessus de la mer, construite en 2015 et très bien entretenue. Au rez-de-chaussée, le séjour, la cuisine et une chambre donnent sur une terrasse couverte, la piscine et un jardin de 900 m² planté d’oliviers et de bougainvilliers.',
        ar: 'فيلا من طابقين في آخر زقاق هادئ على التلة المطلة على البحر، بُنيت سنة 2015 وحالتها جيدة جدًا. في الطابق الأرضي غرفة المعيشة والمطبخ وغرفة نوم، تطل كلها على شرفة مسقوفة والمسبح وحديقة مساحتها 900 م² فيها أشجار زيتون وجهنمية.',
      },
      {
        en: 'Upstairs, four bedrooms face west over the Strait; on a clear day you can see Spain from the main bedroom. Sold unfurnished, with a garage for two cars and the title deed ready for the notary.',
        fr: 'À l’étage, quatre chambres regardent le détroit vers l’ouest ; par temps clair, on voit l’Espagne depuis la chambre principale. Vendue non meublée, avec un garage pour deux voitures et un titre foncier prêt pour le notaire.',
        ar: 'في الطابق العلوي أربع غرف نوم تطل غربًا على المضيق، وفي الأيام الصافية تُرى إسبانيا من غرفة النوم الرئيسية. تُباع غير مفروشة، مع مرآب لسيارتين ورسم عقاري جاهز لدى الموثق.',
      },
    ],
    amenities: [
      {
        id: 'fitted-kitchen',
        note: {
          en: 'Gas hob, oven, dishwasher',
          fr: 'Plaque gaz, four, lave-vaisselle',
          ar: 'موقد غاز، فرن، غسالة صحون',
        },
      },
      {
        id: 'air-con',
        note: {
          en: 'Bedrooms and living room',
          fr: 'Chambres et séjour',
          ar: 'غرف النوم وغرفة المعيشة',
        },
      },
      { id: 'central-heating' },
      { id: 'fireplace', note: { en: 'Living room', fr: 'Séjour', ar: 'غرفة المعيشة' } },
      { id: 'double-glazing' },
      { id: 'laundry' },
      { id: 'storage' },
      {
        id: 'pool',
        note: { en: '10 × 4 m, salt water', fr: '10 × 4 m, eau salée', ar: '10 × 4 م، ماء مالح' },
      },
      {
        id: 'garden',
        note: {
          en: '900 m², olive trees, watering system',
          fr: '900 m², oliviers, arrosage automatique',
          ar: '900 م²، أشجار زيتون، نظام سقي',
        },
      },
      {
        id: 'terrace',
        note: {
          en: 'Covered, 40 m², next to the kitchen',
          fr: 'Couverte, 40 m², à côté de la cuisine',
          ar: 'مسقوفة، 40 م²، بجانب المطبخ',
        },
      },
      {
        id: 'sea-view',
        note: {
          en: 'The Strait, from every bedroom',
          fr: 'Le détroit, depuis chaque chambre',
          ar: 'المضيق من كل غرف النوم',
        },
      },
      { id: 'barbecue' },
      { id: 'outdoor-shower' },
      {
        id: 'garage',
        note: {
          en: '2 cars, plus 2 outside',
          fr: '2 voitures, plus 2 dehors',
          ar: 'سيارتان، واثنتان في الخارج',
        },
      },
      {
        id: 'gated',
        note: { en: 'Electric gate', fr: 'Portail électrique', ar: 'بوابة كهربائية' },
      },
      { id: 'alarm' },
      { id: 'solar-water' },
      { id: 'fibre' },
      {
        id: 'water-tank',
        note: { en: '3,000 L with pump', fr: '3 000 L avec pompe', ar: '3000 لتر مع مضخة' },
      },
    ],
    nearby: [
      {
        place: 'beach',
        name: { en: 'Rmilat', fr: 'Rmilat', ar: 'الرميلات' },
        km: 1.2,
        minutes: 4,
        by: 'drive',
      },
      { place: 'medina', km: 4.5, minutes: 12, by: 'drive' },
      { place: 'school', km: 2.1, minutes: 6, by: 'drive' },
      { place: 'supermarket', km: 1.5, minutes: 5, by: 'drive' },
      {
        place: 'station',
        name: { en: 'Tanger Ville', fr: 'Tanger Ville', ar: 'طنجة المدينة' },
        km: 7,
        minutes: 15,
        by: 'drive',
      },
      {
        place: 'airport',
        name: { en: 'Ibn Battouta', fr: 'Ibn Battouta', ar: 'ابن بطوطة' },
        km: 17,
        minutes: 25,
        by: 'drive',
      },
    ],
    sale: { yearBuilt: 2015, floors: 2 },
  },

  'l-0388': {
    description: [
      {
        en: 'A three-bedroom apartment on the fourth floor of a 2010 building on the Corniche, with a 24 m² terrace facing the ocean. The living room and the main bedroom open onto it; the kitchen is fitted and the building has a lift, a concierge and two parking spaces in the basement.',
        fr: 'Un appartement de trois chambres au quatrième étage d’un immeuble de 2010 sur la Corniche, avec une terrasse de 24 m² face à l’océan. Le séjour et la chambre principale y donnent ; la cuisine est équipée et l’immeuble a un ascenseur, un concierge et deux places au sous-sol.',
        ar: 'شقة بثلاث غرف نوم في الطابق الرابع من عمارة بُنيت سنة 2010 على الكورنيش، مع شرفة مساحتها 24 م² مواجهة للمحيط. تطل عليها غرفة المعيشة وغرفة النوم الرئيسية، والمطبخ مجهز، وفي العمارة مصعد وحارس وموقفان في الطابق السفلي.',
      },
    ],
    amenities: [
      { id: 'fitted-kitchen' },
      { id: 'air-con' },
      { id: 'double-glazing' },
      { id: 'storage' },
      {
        id: 'terrace',
        note: {
          en: '24 m², facing the ocean',
          fr: '24 m², face à l’océan',
          ar: '24 م²، مواجهة للمحيط',
        },
      },
      { id: 'sea-view' },
      { id: 'lift' },
      { id: 'concierge' },
      {
        id: 'parking',
        note: {
          en: '2 spaces in the basement',
          fr: '2 places au sous-sol',
          ar: 'موقفان في الطابق السفلي',
        },
      },
      { id: 'fibre' },
    ],
    nearby: [
      {
        place: 'corniche',
        name: { en: 'Aïn Diab', fr: 'Aïn Diab', ar: 'عين الذئاب' },
        minutes: 3,
        by: 'walk',
      },
      { place: 'tram', minutes: 6, by: 'walk' },
      { place: 'supermarket', km: 0.8, minutes: 10, by: 'walk' },
      { place: 'school', km: 2.4, minutes: 8, by: 'drive' },
      {
        place: 'station',
        name: { en: 'Casa Voyageurs', fr: 'Casa Voyageurs', ar: 'الدار البيضاء المسافرين' },
        km: 9,
        minutes: 20,
        by: 'drive',
      },
      {
        place: 'airport',
        name: { en: 'Mohammed V', fr: 'Mohammed V', ar: 'محمد الخامس' },
        km: 35,
        minutes: 40,
        by: 'drive',
      },
    ],
    sale: { yearBuilt: 2010, floors: 1 },
  },

  'l-0415': {
    description: [
      {
        en: 'A furnished penthouse on the top floor of a quiet building in Gauthier, with a 30 m² roof terrace for long evenings. Three bedrooms, two bathrooms and an open kitchen; the furniture is new and the flat is ready to move into.',
        fr: 'Un penthouse meublé au dernier étage d’un immeuble calme de Gauthier, avec un toit-terrasse de 30 m² pour les longues soirées. Trois chambres, deux salles de bains et une cuisine ouverte ; le mobilier est neuf et l’appartement est prêt à vivre.',
        ar: 'بنتهاوس مفروش في الطابق الأخير من عمارة هادئة في حي غوتييه، مع سطح مساحته 30 م² للأمسيات الطويلة. ثلاث غرف نوم وحمّامان ومطبخ مفتوح، والأثاث جديد والشقة جاهزة للسكن.',
      },
    ],
    amenities: [
      { id: 'furnished', note: { en: 'New furniture', fr: 'Mobilier neuf', ar: 'أثاث جديد' } },
      { id: 'fitted-kitchen' },
      { id: 'air-con' },
      { id: 'washing-machine' },
      { id: 'wifi' },
      {
        id: 'roof-terrace',
        note: { en: '30 m², with shade', fr: '30 m², avec ombrage', ar: '30 م² مع مظلة' },
      },
      { id: 'lift' },
      { id: 'concierge' },
      { id: 'parking', note: { en: '1 space', fr: '1 place', ar: 'موقف واحد' } },
    ],
    nearby: [
      {
        place: 'park',
        name: { en: 'Arab League Park', fr: 'Parc de la Ligue arabe', ar: 'حديقة الجامعة العربية' },
        minutes: 8,
        by: 'walk',
      },
      { place: 'tram', minutes: 4, by: 'walk' },
      { place: 'supermarket', minutes: 5, by: 'walk' },
      { place: 'school', km: 1.5, minutes: 6, by: 'drive' },
      { place: 'corniche', km: 4, minutes: 12, by: 'drive' },
    ],
    rent: { depositMonths: 2, charges: 800, minLeaseMonths: 12, availableFrom: '2027-01-01' },
  },

  'l-0451': {
    description: [
      {
        en: 'A riad near the Bab Doukkala gate, restored in 2019 with tadelakt walls and the old cedar doors kept. Four bedrooms open onto the courtyard and its orange tree; the stairs lead to a roof terrace with a view over the medina to the Atlas.',
        fr: 'Un riad près de Bab Doukkala, restauré en 2019 avec des murs en tadelakt et les anciennes portes en cèdre conservées. Quatre chambres donnent sur le patio et son oranger ; l’escalier mène à un toit-terrasse avec vue sur la médina jusqu’à l’Atlas.',
        ar: 'رياض قرب باب دكالة، رُمّم سنة 2019 بجدران من التادلاكت مع الإبقاء على أبواب الأرز القديمة. أربع غرف نوم تطل على الفناء وشجرة البرتقال فيه، ويقود الدرج إلى سطح يطل على المدينة العتيقة وصولًا إلى الأطلس.',
      },
    ],
    amenities: [
      { id: 'fitted-kitchen' },
      { id: 'air-con' },
      { id: 'fireplace', note: { en: 'Salon', fr: 'Salon', ar: 'الصالون' } },
      {
        id: 'roof-terrace',
        note: { en: 'View of the Atlas', fr: 'Vue sur l’Atlas', ar: 'إطلالة على الأطلس' },
      },
      { id: 'outdoor-dining' },
      { id: 'solar-water' },
      { id: 'fibre' },
    ],
    nearby: [
      {
        place: 'medina',
        name: { en: 'Jemaa el-Fna', fr: 'Jemaa el-Fna', ar: 'جامع الفنا' },
        minutes: 15,
        by: 'walk',
      },
      { place: 'supermarket', minutes: 8, by: 'walk' },
      {
        place: 'park',
        name: { en: 'Majorelle Garden', fr: 'Jardin Majorelle', ar: 'حديقة ماجوريل' },
        km: 2,
        minutes: 8,
        by: 'drive',
      },
      {
        place: 'station',
        name: { en: 'Marrakech', fr: 'Marrakech', ar: 'مراكش' },
        km: 3,
        minutes: 10,
        by: 'drive',
      },
      {
        place: 'airport',
        name: { en: 'Menara', fr: 'Ménara', ar: 'المنارة' },
        km: 7,
        minutes: 18,
        by: 'drive',
      },
    ],
    sale: { yearBuilt: 1930, floors: 2 },
  },

  'l-0460': {
    description: [
      {
        en: 'A bright two-bedroom apartment on Malabata beach, a few steps from the sand. The living room and the balcony face the bay, the kitchen has all you need for a week, and the building has a lift and a guard at night.',
        fr: 'Un appartement lumineux de deux chambres sur la plage de Malabata, à quelques pas du sable. Le séjour et le balcon regardent la baie, la cuisine a tout ce qu’il faut pour une semaine, et l’immeuble a un ascenseur et un gardien la nuit.',
        ar: 'شقة مضيئة بغرفتي نوم على شاطئ مالاباطا، على بُعد خطوات من الرمل. غرفة المعيشة والشرفة تطلان على الخليج، والمطبخ فيه كل ما يلزم لأسبوع، وفي العمارة مصعد وحارس ليلي.',
      },
    ],
    amenities: [
      { id: 'wifi', note: { en: 'Fibre', fr: 'Fibre', ar: 'ألياف بصرية' } },
      { id: 'air-con' },
      { id: 'fitted-kitchen' },
      { id: 'washing-machine' },
      { id: 'linen' },
      { id: 'balcony', note: { en: 'Facing the bay', fr: 'Face à la baie', ar: 'مواجهة للخليج' } },
      { id: 'sea-view' },
      { id: 'lift' },
      { id: 'guard' },
    ],
    nearby: [
      {
        place: 'beach',
        name: { en: 'Malabata', fr: 'Malabata', ar: 'مالاباطا' },
        minutes: 2,
        by: 'walk',
      },
      { place: 'supermarket', minutes: 6, by: 'walk' },
      { place: 'medina', km: 5, minutes: 12, by: 'drive' },
      {
        place: 'station',
        name: { en: 'Tanger Ville', fr: 'Tanger Ville', ar: 'طنجة المدينة' },
        km: 3,
        minutes: 8,
        by: 'drive',
      },
    ],
    stay: {
      minNights: 2,
      cleaningFee: 250,
      deposit: 1500,
      checkIn: '15:00',
      checkOut: '11:00',
      pets: 'no',
      smoking: 'outside',
      parties: false,
      children: true,
      bookedNights: [
        '2026-12-18',
        '2026-12-19',
        '2026-12-20',
        '2026-12-30',
        '2026-12-31',
        '2027-01-01',
      ],
    },
  },

  'l-0433': {
    description: [
      {
        en: 'A single-storey villa behind high white walls, fifteen minutes from the medina by car. Five bedrooms open onto a garden of palm and olive trees, and the private pool gets sun until late afternoon.',
        fr: 'Une villa de plain-pied derrière de hauts murs blancs, à quinze minutes de la médina en voiture. Cinq chambres donnent sur un jardin de palmiers et d’oliviers, et la piscine privée reste au soleil jusqu’en fin d’après-midi.',
        ar: 'فيلا من طابق واحد خلف أسوار بيضاء عالية، على بُعد خمس عشرة دقيقة بالسيارة من المدينة العتيقة. خمس غرف نوم تطل على حديقة نخيل وزيتون، والمسبح الخاص مشمس حتى آخر العصر.',
      },
      {
        en: 'It suits families and groups of friends: a big kitchen, a table for ten under the pergola, and a roof terrace with a view of the Atlas on clear days. The road outside is quiet; the nearest shops are five minutes away by car, so you will want one.',
        fr: 'Elle convient aux familles et aux groupes d’amis : une grande cuisine, une table pour dix sous la pergola et un toit-terrasse avec vue sur l’Atlas par temps clair. La route est calme ; les premiers commerces sont à cinq minutes en voiture, mieux vaut en avoir une.',
        ar: 'تناسب العائلات ومجموعات الأصدقاء: مطبخ كبير، وطاولة لعشرة أشخاص تحت العريشة، وسطح يطل على الأطلس في الأيام الصافية. الطريق أمامها هادئ، وأقرب المحلات على بُعد خمس دقائق بالسيارة، لذا ستحتاج إلى سيارة.',
      },
    ],
    amenities: [
      { id: 'wifi', note: { en: 'Fast, fibre', fr: 'Rapide, fibre', ar: 'سريع، ألياف بصرية' } },
      { id: 'air-con', note: { en: 'In every room', fr: 'Dans chaque pièce', ar: 'في كل الغرف' } },
      { id: 'fitted-kitchen' },
      { id: 'washing-machine' },
      { id: 'linen' },
      {
        id: 'pool',
        note: { en: '10 × 4 m', fr: '10 × 4 m', ar: '10 × 4 م' },
      },
      { id: 'garden', note: { en: 'Palm trees', fr: 'Palmiers', ar: 'نخيل' } },
      { id: 'roof-terrace' },
      { id: 'outdoor-dining', note: { en: 'For 10', fr: 'Pour 10', ar: 'لعشرة أشخاص' } },
      { id: 'sun-loungers' },
      { id: 'parking', note: { en: '2 cars', fr: '2 voitures', ar: 'سيارتان' } },
      { id: 'guard', note: { en: 'At night', fr: 'La nuit', ar: 'ليلًا' } },
    ],
    nearby: [
      {
        place: 'medina',
        name: { en: 'Jemaa el-Fna', fr: 'Jemaa el-Fna', ar: 'جامع الفنا' },
        minutes: 15,
        by: 'drive',
      },
      {
        place: 'airport',
        name: { en: 'Menara', fr: 'Ménara', ar: 'المنارة' },
        minutes: 20,
        by: 'drive',
      },
      { place: 'supermarket', minutes: 5, by: 'drive' },
      {
        place: 'station',
        name: { en: 'Marrakech', fr: 'Marrakech', ar: 'مراكش' },
        minutes: 18,
        by: 'drive',
      },
    ],
    stay: {
      pool: 'private',
      minNights: 2,
      cleaningFee: 400,
      deposit: 3000,
      checkIn: '15:00',
      checkOut: '11:00',
      pets: 'on-request',
      smoking: 'outside',
      parties: false,
      children: true,
      bookedNights: [
        '2026-12-19',
        '2026-12-20',
        '2026-12-21',
        '2026-12-22',
        '2026-12-23',
        '2026-12-24',
        '2026-12-25',
        '2026-12-26',
        '2026-12-31',
        '2027-01-01',
        '2027-01-02',
        '2027-01-16',
        '2027-01-17',
      ],
    },
  },

  'l-0397': {
    description: [
      {
        en: 'A small flat in the old medina, behind the port, with a private terrace above the rooftops. One bedroom, a shower room and a kitchenette; everything you need for a few nights in the city centre, on foot.',
        fr: 'Un petit appartement dans l’ancienne médina, derrière le port, avec une terrasse privée au-dessus des toits. Une chambre, une salle d’eau et une kitchenette : tout pour quelques nuits au centre-ville, à pied.',
        ar: 'شقة صغيرة في المدينة القديمة خلف الميناء، مع شرفة خاصة فوق الأسطح. غرفة نوم وحمّام ومطبخ صغير، كل ما تحتاجه لبضع ليالٍ في وسط المدينة، سيرًا على الأقدام.',
      },
    ],
    amenities: [
      { id: 'wifi' },
      { id: 'air-con' },
      { id: 'linen' },
      { id: 'workspace' },
      {
        id: 'terrace',
        note: {
          en: 'Private, above the rooftops',
          fr: 'Privée, au-dessus des toits',
          ar: 'خاصة، فوق الأسطح',
        },
      },
      { id: 'outdoor-dining' },
    ],
    nearby: [
      { place: 'medina', minutes: 1, by: 'walk' },
      { place: 'tram', minutes: 7, by: 'walk' },
      { place: 'corniche', km: 3, minutes: 10, by: 'drive' },
      {
        place: 'station',
        name: { en: 'Casa Port', fr: 'Casa Port', ar: 'الدار البيضاء الميناء' },
        minutes: 9,
        by: 'walk',
      },
    ],
    stay: {
      minNights: 2,
      cleaningFee: 150,
      deposit: 1000,
      checkIn: '14:00',
      checkOut: '11:00',
      pets: 'no',
      smoking: 'outside',
      parties: false,
      children: true,
      bookedNights: [
        '2026-12-11',
        '2026-12-12',
        '2026-12-24',
        '2026-12-25',
        '2027-01-08',
        '2027-01-09',
      ],
    },
  },

  'l-0472': {
    description: [
      {
        en: 'A three-bedroom townhouse in the Marshan district, built around a tiled patio that keeps it cool in summer. Unfurnished, with a fitted kitchen and a small roof terrace; the street is quiet and the schools are close.',
        fr: 'Une maison de ville de trois chambres dans le quartier du Marshan, construite autour d’un patio carrelé qui garde la fraîcheur l’été. Non meublée, avec une cuisine équipée et un petit toit-terrasse ; la rue est calme et les écoles sont proches.',
        ar: 'منزل من ثلاث غرف نوم في حي مرشان، مبني حول فناء مبلّط يبقيه باردًا في الصيف. غير مفروش، مع مطبخ مجهز وسطح صغير، والشارع هادئ والمدارس قريبة.',
      },
    ],
    amenities: [
      { id: 'fitted-kitchen' },
      { id: 'laundry' },
      { id: 'storage' },
      { id: 'terrace', note: { en: 'Tiled patio', fr: 'Patio carrelé', ar: 'فناء مبلّط' } },
      { id: 'roof-terrace' },
      { id: 'solar-water' },
      { id: 'fibre' },
    ],
    nearby: [
      { place: 'medina', minutes: 10, by: 'walk' },
      { place: 'school', minutes: 6, by: 'walk' },
      { place: 'supermarket', km: 1.2, minutes: 5, by: 'drive' },
      { place: 'beach', km: 3, minutes: 10, by: 'drive' },
    ],
    rent: { depositMonths: 2, charges: 0, minLeaseMonths: 12, availableFrom: '2026-12-15' },
  },

  'l-0420': {
    description: [
      {
        en: 'A family villa on the Route de l’Ourika, on a 950 m² plot with a lawn, fruit trees and a pool. Four bedrooms, a large living room opening onto the garden and a separate guest room above the garage.',
        fr: 'Une villa familiale sur la route de l’Ourika, sur un terrain de 950 m² avec pelouse, arbres fruitiers et piscine. Quatre chambres, un grand séjour ouvert sur le jardin et une chambre d’amis indépendante au-dessus du garage.',
        ar: 'فيلا عائلية على طريق أوريكا، على أرض مساحتها 950 م² فيها عشب وأشجار مثمرة ومسبح. أربع غرف نوم، وغرفة معيشة كبيرة مفتوحة على الحديقة، وغرفة ضيوف مستقلة فوق المرآب.',
      },
    ],
    amenities: [
      { id: 'fitted-kitchen' },
      { id: 'air-con' },
      { id: 'fireplace' },
      { id: 'laundry' },
      { id: 'pool' },
      {
        id: 'garden',
        note: {
          en: 'Lawn and fruit trees',
          fr: 'Pelouse et arbres fruitiers',
          ar: 'عشب وأشجار مثمرة',
        },
      },
      { id: 'terrace' },
      { id: 'barbecue' },
      { id: 'garage' },
      { id: 'gated' },
      { id: 'water-tank' },
    ],
    nearby: [
      { place: 'medina', km: 9, minutes: 20, by: 'drive' },
      { place: 'golf', km: 4, minutes: 8, by: 'drive' },
      { place: 'school', km: 6, minutes: 12, by: 'drive' },
      { place: 'supermarket', km: 3, minutes: 6, by: 'drive' },
      {
        place: 'airport',
        name: { en: 'Menara', fr: 'Ménara', ar: 'المنارة' },
        km: 14,
        minutes: 22,
        by: 'drive',
      },
    ],
    sale: { yearBuilt: 2008, floors: 2 },
  },

  'l-0466': {
    description: [
      {
        en: 'A two-bedroom apartment on the ground floor of a small residence in Californie, with its own garden behind the living room. Unfurnished, with a fitted kitchen, a parking space and a pool shared with eight flats.',
        fr: 'Un appartement de deux chambres en rez-de-jardin dans une petite résidence de Californie, avec son propre jardin derrière le séjour. Non meublé, avec une cuisine équipée, une place de parking et une piscine partagée avec huit appartements.',
        ar: 'شقة بغرفتي نوم في الطابق الأرضي من إقامة صغيرة في حي كاليفورنيا، مع حديقة خاصة خلف غرفة المعيشة. غير مفروشة، مع مطبخ مجهز وموقف سيارة ومسبح مشترك مع ثماني شقق.',
      },
    ],
    amenities: [
      { id: 'fitted-kitchen' },
      { id: 'air-con' },
      { id: 'storage' },
      { id: 'garden', note: { en: 'Private, 60 m²', fr: 'Privatif, 60 m²', ar: 'خاصة، 60 م²' } },
      { id: 'pool', note: { en: 'Shared', fr: 'Partagée', ar: 'مشترك' } },
      { id: 'parking' },
      { id: 'gated' },
      { id: 'guard' },
    ],
    nearby: [
      { place: 'school', minutes: 5, by: 'drive' },
      { place: 'supermarket', minutes: 4, by: 'drive' },
      { place: 'beach', km: 4, minutes: 10, by: 'drive' },
      {
        place: 'station',
        name: { en: 'Tanger Ville', fr: 'Tanger Ville', ar: 'طنجة المدينة' },
        km: 6,
        minutes: 14,
        by: 'drive',
      },
    ],
    rent: { depositMonths: 2, charges: 400, minLeaseMonths: 12, availableFrom: '2027-02-01' },
  },

  'l-0478': {
    description: [
      {
        en: 'A penthouse on the eighth floor of a new building on the bay, with a wraparound terrace and a view from the port to Cap Malabata. Four bedrooms with their own bathrooms, a large living room and a kitchen with an island.',
        fr: 'Un penthouse au huitième étage d’un immeuble neuf sur la baie, avec une terrasse tout autour et une vue du port jusqu’au cap Malabata. Quatre chambres avec salle de bains, un grand séjour et une cuisine avec îlot.',
        ar: 'بنتهاوس في الطابق الثامن من عمارة جديدة على الخليج، مع شرفة تحيط به وإطلالة من الميناء حتى رأس مالاباطا. أربع غرف نوم لكل منها حمّامها، وغرفة معيشة كبيرة ومطبخ بجزيرة.',
      },
    ],
    amenities: [
      { id: 'fitted-kitchen', note: { en: 'With an island', fr: 'Avec îlot', ar: 'بجزيرة' } },
      { id: 'air-con' },
      { id: 'central-heating' },
      { id: 'double-glazing' },
      {
        id: 'terrace',
        note: { en: 'All around, 90 m²', fr: 'Tout autour, 90 m²', ar: 'تحيط بالشقة، 90 م²' },
      },
      { id: 'sea-view' },
      { id: 'lift' },
      { id: 'concierge' },
      { id: 'parking', note: { en: '2 spaces', fr: '2 places', ar: 'موقفان' } },
      { id: 'fibre' },
    ],
    nearby: [
      { place: 'beach', minutes: 3, by: 'walk' },
      { place: 'medina', km: 2, minutes: 7, by: 'drive' },
      {
        place: 'station',
        name: { en: 'Tanger Ville', fr: 'Tanger Ville', ar: 'طنجة المدينة' },
        minutes: 12,
        by: 'walk',
      },
      {
        place: 'airport',
        name: { en: 'Ibn Battouta', fr: 'Ibn Battouta', ar: 'ابن بطوطة' },
        km: 15,
        minutes: 22,
        by: 'drive',
      },
    ],
    sale: { yearBuilt: 2024, floors: 1 },
  },

  'l-0474': {
    description: [
      {
        en: 'A three-bedroom riad in the heart of the medina, around a courtyard with a fountain and a lemon tree. Breakfast can be served on the roof terrace; the souks are at the end of the lane.',
        fr: 'Un riad de trois chambres au cœur de la médina, autour d’un patio avec fontaine et citronnier. Le petit-déjeuner peut être servi sur le toit-terrasse ; les souks sont au bout de la ruelle.',
        ar: 'رياض بثلاث غرف نوم في قلب المدينة العتيقة، حول فناء فيه نافورة وشجرة ليمون. يمكن تقديم الفطور على السطح، والأسواق في آخر الزقاق.',
      },
    ],
    amenities: [
      { id: 'wifi' },
      { id: 'air-con' },
      { id: 'linen' },
      { id: 'fitted-kitchen' },
      {
        id: 'roof-terrace',
        note: {
          en: 'Breakfast on request',
          fr: 'Petit-déjeuner sur demande',
          ar: 'الفطور عند الطلب',
        },
      },
      { id: 'outdoor-dining' },
      { id: 'sun-loungers' },
    ],
    nearby: [
      {
        place: 'medina',
        name: { en: 'Jemaa el-Fna', fr: 'Jemaa el-Fna', ar: 'جامع الفنا' },
        minutes: 8,
        by: 'walk',
      },
      {
        place: 'park',
        name: { en: 'Koutoubia gardens', fr: 'Jardins de la Koutoubia', ar: 'حدائق الكتبية' },
        minutes: 12,
        by: 'walk',
      },
      {
        place: 'airport',
        name: { en: 'Menara', fr: 'Ménara', ar: 'المنارة' },
        minutes: 15,
        by: 'drive',
      },
      {
        place: 'station',
        name: { en: 'Marrakech', fr: 'Marrakech', ar: 'مراكش' },
        minutes: 12,
        by: 'drive',
      },
    ],
    stay: {
      minNights: 2,
      cleaningFee: 300,
      deposit: 2000,
      checkIn: '15:00',
      checkOut: '11:00',
      pets: 'no',
      smoking: 'outside',
      parties: false,
      children: true,
      bookedNights: [
        '2026-12-13',
        '2026-12-14',
        '2026-12-27',
        '2026-12-28',
        '2026-12-29',
        '2027-01-20',
      ],
    },
  },
};
