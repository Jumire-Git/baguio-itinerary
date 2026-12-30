// Starting point: Megatower 7 Residences, Honeymoon Road, Baguio City
const CONDO = {
  id: "condo",
  name: "Megatower 7 Condo",
  subtitle: "Honeymoon Road (Starting Point)",
  lat: 16.41902,
  lng: 120.59890,
  photoTip: "Confirm the exact pin upon arrival (Honeymoon Rd / A. Rimando Rd).",
  bestTime: "Anytime",
  commute: {
    jeep: "Aurora Hill / Trancoville / Rimando Rd jeep",
    terminal: "Sa baba ng Session Rd / Magsaysay Ave (or Harrison Rd)",
    fare: "~₱13–₱15",
    note: "Sabihin sa driver: 'Megatower / Honeymoon Rd lang po.'"
  }
};

// Bus drop-off before heading to the condo
const BUS_TERMINAL = {
  id: "victory-liner",
  name: "Victory Liner Bus Terminal",
  subtitle: "Upper Session Rd / Marcoville (Bus Drop-off)",
  lat: 16.4057,
  lng: 120.6025,
  photoTip: "Pagbaba ng bus, may mga taxi sa labas ng terminal papuntang Megatower 7 Condo (~10–15 mins).",
  bestTime: "Arrival & Departure Point",
  commute: {
    jeep: "Pwede mag-taxi straight to Megatower 7 (~₱80–₱120) or walk down to Session Rd",
    terminal: "Upper Session Rd / Utility Rd",
    fare: "~₱80–₱120 (Taxi to Condo)",
    note: "Sabihin sa taxi driver: 'Megatower 7, Honeymoon Road po.'"
  }
};

const DAY_INFO = {
  1: {
    label: "Day 1",
    theme: "Walk lang near condo"
  },
  2: {
    label: "Day 2",
    theme: "Ride to scenic spots"
  },
  3: {
    label: "Day 3",
    theme: "Pasalubong before going home"
  }
};

// Tourist spots and food places
const PLACES = [
  // --- DAY 1: Walk near the condo ---
  {
    id: "cathedral",
    name: "Baguio Cathedral",
    type: "tourist",
    day: 1,
    lat: 16.4127,
    lng: 120.5984,
    image: "images/cathedral.jpg",
    rating: 4.7,
    reviews: "8.2k",
    tag: "⛪ Heritage",
    fee: "Free",
    traffic: "🟡 Moderate near Session Rd (heavy 4–7 PM)",
    photoTip: "Best angle ng twin pink spires ay sa baba ng stairs or sa harap ng patio.",
    bestTime: "7:00 AM – 9:00 AM (konti pa tao, maganda ang light)",
    commute: {
      jeep: "Any jeep going to Session Rd / Downtown",
      terminal: "Along Rimando Rd / Bonifacio St",
      fare: "~₱13",
      note: "Walkable lang from Session Rd (aakyat sa Cathedral stairs)."
    }
  },
  {
    id: "session-road",
    name: "Session Road",
    type: "tourist",
    day: 1,
    lat: 16.4125,
    lng: 120.5972,
    image: "images/session-road.jpg",
    rating: 4.6,
    reviews: "5.4k",
    tag: "☕ City Walk",
    fee: "Free",
    traffic: "🔴 Heavy 4–7 PM & weekends (best to walk)",
    photoTip: "Mag-pic sa overpass or side ng road para kita yung buong view ng Session Road.",
    bestTime: "4:00 PM – 5:30 PM (golden hour bago mag-bukas mga lights)",
    commute: {
      jeep: "Any downtown / Session Rd jeep",
      terminal: "Along Bonifacio St / Magsaysay Ave",
      fare: "~₱13",
      note: "Drop off sa Malcolm Square or Upper Session Rd."
    }
  },
  {
    id: "burnham-park",
    name: "Burnham Park",
    type: "tourist",
    day: 1,
    lat: 16.4095,
    lng: 120.5948,
    image: "images/burnham-park.jpg",
    rating: 4.5,
    reviews: "24k",
    tag: "🚣 Park & Lake",
    fee: "Free (Boat ₱150–₱200)",
    traffic: "🟡 Moderate (busy around Harrison Rd 5–9 PM)",
    photoTip: "Sa tabi ng Burnham Lake with the boats and pine trees sa background.",
    bestTime: "6:30 AM – 8:30 AM (chill pa, may fog minsan, and calm ang water)",
    commute: {
      jeep: "Any downtown / Harrison Rd / Burnham jeep",
      terminal: "Harrison Rd or Session Rd",
      fare: "~₱13",
      note: "Baba sa Harrison Rd or Jose Abad Santos Dr."
    }
  },
  {
    id: "night-market",
    name: "Baguio Night Market",
    type: "tourist",
    day: 1,
    lat: 16.4126,
    lng: 120.5949,
    image: "images/night-market.jpg",
    rating: 4.4,
    reviews: "11k",
    tag: "🍢 Street Food",
    fee: "Free entry",
    traffic: "🔴 Harrison Rd closed to cars 9 PM+ (walk only)",
    photoTip: "Wide shot ng mga lights and street food stalls sa Harrison Road.",
    bestTime: "9:00 PM – 10:30 PM (open na ang night market)",
    commute: {
      jeep: "Any downtown / Harrison Rd jeep",
      terminal: "Session Rd / Magsaysay Ave",
      fare: "~₱13",
      note: "Walkable din pabalik or may mga jeep & taxi sa dulo ng Harrison."
    }
  },

  // --- DAY 2: Ride out ---
  {
    id: "mines-view",
    name: "Mines View Park",
    type: "tourist",
    day: 2,
    lat: 16.41968,
    lng: 120.62727,
    image: "images/mines-view.jpg",
    rating: 4.4,
    reviews: "18k",
    tag: "🏔️ Viewpoint",
    fee: "Free (₱10–₱20 CR)",
    traffic: "🔴 Heavy 9:30 AM–4 PM on weekends (go early!)",
    photoTip: "Sa viewing deck facing the mountains. Cute din magpa-pic with the St. Bernard.",
    bestTime: "6:30 AM – 8:30 AM (clear pa ang view before mag-fog sa hapon)",
    commute: {
      jeep: "Mines View Park jeep",
      terminal: "Lower Mabini St (near Session Rd / Malcolm Square)",
      fare: "~₱15–₱18",
      note: "Dadaan din ito ng Botanical Garden, Wright Park, at The Mansion."
    }
  },
  {
    id: "wright-park",
    name: "Wright Park",
    type: "tourist",
    day: 2,
    lat: 16.41533,
    lng: 120.6185,
    image: "images/wright-park.jpg",
    rating: 4.4,
    reviews: "14k",
    tag: "🌲 Pine Trees",
    fee: "Free (Horseback ₱300+/hr)",
    traffic: "🟡 Moderate along Leonard Wood / Pacdal",
    photoTip: "Sa dulo ng Pool of Pines para sa reflection shot ng pine trees sa water.",
    bestTime: "8:00 AM – 10:00 AM (calm ang water and soft ang light)",
    commute: {
      jeep: "Mines View Park jeep",
      terminal: "Lower Mabini St (near Session Rd)",
      fare: "~₱15",
      note: "Sabihin sa driver: 'Wright Park lang po.'"
    }
  },
  {
    id: "the-mansion",
    name: "The Mansion",
    type: "tourist",
    day: 2,
    lat: 16.41222,
    lng: 120.62139,
    image: "images/the-mansion.jpg",
    rating: 4.5,
    reviews: "9.8k",
    tag: "🏛️ Landmark",
    fee: "Free",
    traffic: "🟡 Moderate (walkable from Wright Park)",
    photoTip: "Sa harap ng black-and-gold gate para kita yung white mansion sa gitna.",
    bestTime: "8:30 AM – 10:30 AM (sakto after Wright Park)",
    commute: {
      jeep: "Mines View Park jeep",
      terminal: "Lower Mabini St (or walk from Wright Park)",
      fare: "~₱15",
      note: "Just across the road from Wright Park Pool of Pines."
    }
  },
  {
    id: "camp-john-hay",
    name: "Camp John Hay",
    type: "tourist",
    day: 2,
    lat: 16.39891,
    lng: 120.60946,
    image: "images/camp-john-hay.jpg",
    rating: 4.7,
    reviews: "16k",
    tag: "🌿 Forest Trail",
    fee: "Free (Bell House ₱50)",
    traffic: "🟢 Smooth inside (moderate at Loakan gate 4–6 PM)",
    photoTip: "Sa Yellow Trail, Bell House, or sa gitna ng tall pine trees.",
    bestTime: "2:30 PM – 4:30 PM (ganda ng sunlight through the trees)",
    commute: {
      jeep: "Loakan or Scout Barrio jeep",
      terminal: "T. Claudio St / Perfecto St (near Session Rd / Igorot Garden)",
      fare: "~₱15",
      note: "Ask the driver to drop you at Camp John Hay main gate."
    }
  },

  // --- DAY 3: Light day ---
  {
    id: "public-market",
    name: "Baguio Public Market",
    type: "tourist",
    day: 3,
    lat: 16.41531,
    lng: 120.59464,
    image: "images/public-market.jpg",
    rating: 4.5,
    reviews: "13k",
    tag: "🍓 Pasalubong",
    fee: "Free",
    traffic: "🔴 Heavy along Magsaysay Ave 9 AM–6 PM",
    photoTip: "Colorful strawberries, flowers, and walis tambo sa mga stalls.",
    bestTime: "7:30 AM – 9:30 AM (fresh pa lahat and mas madali mamili)",
    commute: {
      jeep: "Any Market / Magsaysay Ave jeep",
      terminal: "Along Bonifacio St / Session Rd",
      fare: "~₱13",
      note: "Baba sa Magsaysay Ave / Baguio Public Market."
    }
  },

  // --- MORE BAGUIO SPOTS (Optional to add per day) ---
  {
    id: "bencab-museum",
    name: "BenCab Museum",
    type: "tourist",
    day: null,
    lat: 16.41053,
    lng: 120.55044,
    image: "images/bencab-museum.jpg",
    rating: 4.8,
    reviews: "5.9k",
    tag: "🎨 Museum",
    fee: "₱200 (₱150 Senior/Student) • Closed Mon",
    traffic: "🟢 Usually smooth along Asin Rd",
    photoTip: "May mountain view deck sa likod ng museum at magandang gallery lighting sa loob.",
    bestTime: "9:00 AM – 11:30 AM (open Tue–Sun, tahimik sa umaga)",
    commute: {
      jeep: "Asin Road (Km. 6) jeep",
      terminal: "Upper Kayang St (near City Hall / Public Market)",
      fare: "~₱20–₱25",
      note: "Sabihin sa driver: 'BenCab Museum po.'"
    }
  },
  {
    id: "mirador-park",
    name: "Mirador Heritage & Eco Park",
    type: "tourist",
    day: null,
    lat: 16.4136,
    lng: 120.5833,
    image: "images/mirador-park.jpg",
    rating: 4.7,
    reviews: "4.5k",
    tag: "⛩️ Eco Park",
    fee: "₱100",
    traffic: "🟡 Narrow uphill road (moderate 3–5 PM)",
    photoTip: "Sikat sa Japanese Peace Gate (Torii), bamboo grove, at sunset overlooking view.",
    bestTime: "7:00 AM – 9:30 AM or 4:30 PM – 5:45 PM",
    commute: {
      jeep: "Lourdes Grotto – Dominican Hill jeep",
      terminal: "Zandueta St / Kayang St (near Abanao Square)",
      fare: "~₱14–₱15",
      note: "Malapit lang sa Lourdes Grotto; pwede lakarin pababa."
    }
  },
  {
    id: "botanical-garden",
    name: "Baguio Botanical Garden",
    type: "tourist",
    day: null,
    lat: 16.41456,
    lng: 120.61319,
    image: "images/botanical-garden.jpg",
    rating: 4.6,
    reviews: "11k",
    tag: "🌺 Garden",
    fee: "₱100 (₱50 Baguio resident/Senior)",
    traffic: "🟡 Moderate along Leonard Wood Rd",
    photoTip: "Maganda sa Japanese tunnel, colorful flower beds, at giant pine trees.",
    bestTime: "8:00 AM – 10:30 AM (fresh ang hangin at maganda ang light)",
    commute: {
      jeep: "Mines View Park jeep",
      terminal: "Lower Mabini St (near Session Rd)",
      fare: "~₱14–₱15",
      note: "Sabihin sa driver: 'Botanical Garden lang po.'"
    }
  },
  {
    id: "tam-awan-village",
    name: "Tam-awan Village",
    type: "tourist",
    day: null,
    lat: 16.42997,
    lng: 120.57663,
    image: "images/tam-awan-village.jpg",
    rating: 4.6,
    reviews: "3.7k",
    tag: "🏡 Culture & Art",
    fee: "₱60 (₱40 Senior/Student)",
    traffic: "🟢 Usually smooth along Longlong Rd",
    photoTip: "Traditional Ifugao huts sa gilid ng bundok—maganda ang view sa top deck.",
    bestTime: "9:00 AM – 11:00 AM or 3:30 PM – 5:00 PM",
    commute: {
      jeep: "Tam-awan / Pinsao / Longlong jeep",
      terminal: "Kayang St / Magsaysay Ave (near Public Market)",
      fare: "~₱15",
      note: "Sabihin sa driver: 'Tam-awan Village po.'"
    }
  },
  {
    id: "lourdes-grotto",
    name: "Lourdes Grotto",
    type: "tourist",
    day: null,
    lat: 16.4096,
    lng: 120.5806,
    image: "images/lourdes-grotto.jpg",
    rating: 4.6,
    reviews: "6.1k",
    tag: "⛪ Viewpoint",
    fee: "Free (Donation)",
    traffic: "🟡 Moderate around Dominican Hill",
    photoTip: "Overlooking city view mula sa taas pagkatapos ng 252 steps.",
    bestTime: "7:00 AM – 9:30 AM (hindi pa mainit umakyat)",
    commute: {
      jeep: "Lourdes Grotto – Dominican Hill jeep",
      terminal: "Zandueta St / Kayang St (near Abanao Square)",
      fare: "~₱14–₱15",
      note: "Baba malapit sa hagdan ng Lourdes Grotto."
    }
  },
  {
    id: "good-shepherd",
    name: "Good Shepherd Convent",
    type: "tourist",
    day: null,
    lat: 16.4132,
    lng: 120.6322,
    image: "images/good-shepherd.jpg",
    rating: 4.7,
    reviews: "7.3k",
    tag: "🫙 Ube Jam",
    fee: "Free entry",
    traffic: "🔴 Heavy on Gibraltar Rd 9:30 AM–4 PM weekends",
    photoTip: "Mountain view deck sa likod + bili ng famous Ube Jam at Strawberry Jam.",
    bestTime: "8:00 AM – 10:00 AM (bago maubos ang Ube Jam)",
    commute: {
      jeep: "Mines View Park jeep",
      terminal: "Lower Mabini St (or walk from Mines View Park)",
      fare: "~₱15–₱18",
      note: "5-minute walk lang mula Mines View Park."
    }
  },
  {
    id: "bell-church",
    name: "Bell Church",
    type: "tourist",
    day: null,
    lat: 16.43142,
    lng: 120.59847,
    image: "images/bell-church.jpg",
    rating: 4.5,
    reviews: "4.8k",
    tag: "🏮 Temple",
    fee: "Free",
    traffic: "🔴 Heavy on Km. 3–4 La Trinidad highway",
    photoTip: "Red Chinese archways, pagodas, at dragon details na may pine trees sa likod.",
    bestTime: "8:00 AM – 11:00 AM",
    commute: {
      jeep: "La Trinidad / Buyagan / Balili jeep",
      terminal: "Magsaysay Ave (near Center Mall)",
      fare: "~₱15",
      note: "Sabihin sa driver: 'Bell Church lang po' (before La Trinidad)."
    }
  },
  {
    id: "strawberry-farm",
    name: "La Trinidad Strawberry Farm",
    type: "tourist",
    day: null,
    lat: 16.4774,
    lng: 120.5855,
    image: "images/strawberry-farm.jpg",
    rating: 4.4,
    reviews: "14k",
    tag: "🍓 Farm",
    fee: "Free entry (Picking ₱450–₱600/kg)",
    traffic: "🔴 Very heavy 9 AM–5 PM along La Trinidad highway",
    photoTip: "Wide shot ng strawberry rows; masarap din ang strawberry taho at ice cream.",
    bestTime: "7:00 AM – 9:30 AM (bago mag-traffic sa La Trinidad)",
    commute: {
      jeep: "La Trinidad (Buyagan or Balili) jeep",
      terminal: "Magsaysay Ave (near Center Mall / Slaughterhouse)",
      fare: "~₱18–₱22",
      note: "Confirm with driver na dadaan ng Strawberry Farm."
    }
  },
  {
    id: "diplomat-hotel",
    name: "Diplomat Hotel (Dominican Hill)",
    type: "tourist",
    day: null,
    lat: 16.4041,
    lng: 120.5863,
    image: "images/diplomat-hotel.jpg",
    rating: 4.4,
    reviews: "4.2k",
    tag: "🏚️ Heritage",
    fee: "Free (₱20–₱50 parking)",
    traffic: "🟢 Usually smooth",
    photoTip: "Dramatic stone arches at city view mula sa rooftop/courtyard.",
    bestTime: "8:00 AM – 10:30 AM or 4:00 PM – 5:30 PM",
    commute: {
      jeep: "Dominican Hill – Lourdes Grotto jeep",
      terminal: "Zandueta St / Kayang St (near Abanao Square)",
      fare: "~₱14–₱15",
      note: "Sabihin sa driver: 'Diplomat Hotel / Dominican Hill po.'"
    }
  },
  {
    id: "igorot-stone-kingdom",
    name: "Igorot Stone Kingdom",
    type: "tourist",
    day: null,
    lat: 16.43169,
    lng: 120.57513,
    image: "images/igorot-stone-kingdom.jpg",
    rating: 4.3,
    reviews: "8.5k",
    tag: "🪨 Stone Park",
    fee: "₱100 (₱80 Senior/Child)",
    traffic: "🟡 Moderate near Longlong Rd on weekends",
    photoTip: "Stone towers at castle-like walls with mountain backdrop.",
    bestTime: "8:30 AM – 10:30 AM (less crowd)",
    commute: {
      jeep: "Longlong / Tam-awan jeep",
      terminal: "Kayang St / Magsaysay Ave (near Public Market)",
      fare: "~₱15",
      note: "Malapit lang sa Tam-awan Village along Longlong Rd."
    }
  },
  {
    id: "sm-baguio",
    name: "SM City Baguio (Sky Terrace)",
    type: "tourist",
    day: null,
    lat: 16.4089,
    lng: 120.5992,
    image: "images/sm-baguio.jpg",
    rating: 4.6,
    reviews: "31k",
    tag: "🌅 Sunset View",
    fee: "Free",
    traffic: "🔴 Heavy around Upper Session / Rotonda 4–7 PM",
    photoTip: "Sa Sky Terrace sa itaas para sa panoramic sunset view ng Baguio mountains.",
    bestTime: "4:45 PM – 6:00 PM (sunset + city lights)",
    commute: {
      jeep: "Any Session Rd / Upper Session jeep",
      terminal: "Along Bonifacio St / Session Rd",
      fare: "~₱13",
      note: "Lakad lang pataas mula sa dulo ng Session Rd."
    }
  },
  {
    id: "teachers-camp",
    name: "Baguio Teachers' Camp",
    type: "tourist",
    day: null,
    lat: 16.4122,
    lng: 120.6081,
    image: "images/teachers-camp.jpg",
    rating: 4.5,
    reviews: "3.2k",
    tag: "🌲 Heritage Park",
    fee: "Free",
    traffic: "🟡 Moderate along Leonard Wood Rd",
    photoTip: "Quiet pine-lined lanes, heritage wooden cottages, at oval field.",
    bestTime: "7:00 AM – 9:30 AM (peaceful morning walk)",
    commute: {
      jeep: "Mines View Park jeep",
      terminal: "Lower Mabini St (near Session Rd)",
      fare: "~₱14",
      note: "Sabihin sa driver: 'Teachers Camp lang po.'"
    }
  },
  {
    id: "baguio-museum",
    name: "Baguio Museum",
    type: "tourist",
    day: null,
    lat: 16.4070,
    lng: 120.5984,
    image: "images/baguio-museum.jpg",
    rating: 4.4,
    reviews: "1.6k",
    tag: "🏛️ Museum",
    fee: "₱100 (Closed Mon)",
    traffic: "🟡 Moderate along Gov. Pack Rd",
    photoTip: "Cordillera heritage building sa Gov. Pack Rd; magandang indoor stop pag umuulan.",
    bestTime: "9:00 AM – 4:00 PM (Tue–Sun)",
    commute: {
      jeep: "Any Session Rd / Gov. Pack Rd jeep",
      terminal: "Along Bonifacio St / Session Rd",
      fare: "~₱13",
      note: "Katabi lang ng UP Baguio / Gov. Pack Rd."
    }
  },
  {
    id: "lions-head",
    name: "Lion's Head (Kennon Road)",
    type: "tourist",
    day: null,
    lat: 16.3675,
    lng: 120.6059,
    image: "images/lions-head.jpg",
    rating: 4.5,
    reviews: "9.4k",
    tag: "🦁 Iconic Landmark",
    fee: "Free",
    traffic: "🟡 Moderate (watch for Kennon Rd advisories)",
    photoTip: "Classic Baguio photo stop sa harap ng malaking Lion's Head sculpture.",
    bestTime: "7:30 AM – 9:30 AM (less traffic along Kennon Rd)",
    commute: {
      jeep: "Camp 7 / Kennon Rd jeep",
      terminal: "Gov. Pack Rd / Burnham area",
      fare: "~₱18–₱22",
      note: "Pwede rin daanan kung galing o pabalik via Kennon Rd."
    }
  },
  {
    id: "stobosa",
    name: "StoBoSa Valley of Colors",
    type: "tourist",
    day: null,
    lat: 16.4442,
    lng: 120.5891,
    image: "images/stobosa.jpg",
    rating: 4.5,
    reviews: "4.9k",
    tag: "🎨 Colorful Houses",
    fee: "Free",
    traffic: "🔴 Heavy along La Trinidad highway 9 AM–5 PM",
    photoTip: "Take a wide shot mula sa hanging bridge sa tapat ng colorful hillside mural.",
    bestTime: "7:30 AM – 9:30 AM (maganda ang ilaw sa mga bahay)",
    commute: {
      jeep: "La Trinidad / Buyagan / Balili jeep",
      terminal: "Magsaysay Ave (near Center Mall)",
      fare: "~₱15",
      note: "Sabihin sa driver: 'StoBoSa / Valley of Colors po' (lagpas lang ng Bell Church)."
    }
  },
  {
    id: "pma-baguio",
    name: "Philippine Military Academy (PMA)",
    type: "tourist",
    day: null,
    lat: 16.3609,
    lng: 120.6197,
    image: "images/pma-baguio.jpg",
    rating: 4.7,
    reviews: "6.8k",
    tag: "🎖️ Heritage",
    fee: "Free (Valid ID required)",
    traffic: "🟢 Usually smooth along Loakan Rd",
    photoTip: "Vintage tanks, planes, treehouse, at wide parade grounds sa Fort del Pilar.",
    bestTime: "8:00 AM – 11:00 AM (bring valid ID for gate entry)",
    commute: {
      jeep: "PMA / Fort del Pilar or Kias jeep",
      terminal: "Perfecto St / T. Claudio St (near Session Rd)",
      fare: "~₱20–₱25",
      note: "Ask driver to drop you at PMA main gate."
    }
  },
  {
    id: "bamboo-sanctuary",
    name: "Baguio Bamboo Sanctuary",
    type: "tourist",
    day: null,
    lat: 16.4190,
    lng: 120.6225,
    image: "images/bamboo-sanctuary.jpg",
    rating: 4.6,
    reviews: "2.1k",
    tag: "🎋 Nature Walk",
    fee: "₱50 (Donation)",
    traffic: "🟡 Moderate near Pacdal / Mines View",
    photoTip: "Peaceful bamboo grove pathway inside St. Francis Xavier Seminary.",
    bestTime: "8:00 AM – 10:30 AM",
    commute: {
      jeep: "Mines View Park or Pacdal jeep",
      terminal: "Lower Mabini St (near Session Rd)",
      fare: "~₱15",
      note: "Malapit sa Mines View / Pacdal Liteng area."
    }
  },
  {
    id: "mount-costa",
    name: "Mount Costa (La Trinidad)",
    type: "tourist",
    day: null,
    lat: 16.4450,
    lng: 120.5500,
    image: "images/mount-costa.jpg",
    rating: 4.6,
    reviews: "2.6k",
    tag: "🌸 Gardens",
    fee: "₱350 (Closed Mon)",
    traffic: "🟢 Smooth inside Lamtang (moderate on Marcos Hwy)",
    photoTip: "24 themed gardens, pine trails, at mirror-pond views sa Lamtang.",
    bestTime: "9:00 AM – 11:30 AM (open Tue–Sun)",
    commute: {
      jeep: "Lamtang / Puguis jeep (or Taxi ~20 mins)",
      terminal: "Magsaysay Ave / Baguio Public Market",
      fare: "~₱22–₱28 (Jeep) / ~₱250 (Taxi)",
      note: "Maganda kung naka-taxi or private car."
    }
  },
  {
    id: "mt-kalugong",
    name: "Mt. Kalugong Eco-Park",
    type: "tourist",
    day: null,
    lat: 16.4593,
    lng: 120.5965,
    image: "images/mt-kalugong.jpg",
    rating: 4.6,
    reviews: "3.1k",
    tag: "⛰️ Rock Formations",
    fee: "₱100",
    traffic: "🟡 Moderate going through La Trinidad",
    photoTip: "Limestone rock formations, bamboo swing, at overlooking view ng La Trinidad valley.",
    bestTime: "6:30 AM – 9:00 AM (sea of clouds minsan sa umaga)",
    commute: {
      jeep: "La Trinidad jeep + short walk/trike",
      terminal: "Magsaysay Ave (near Center Mall)",
      fare: "~₱20 + ₱50 trike",
      note: "Baba sa Tawang / Tomay, La Trinidad then akyat sa eco-park."
    }
  },
  {
    id: "asin-hot-springs",
    name: "Asin Hot Springs (Tuba)",
    type: "tourist",
    day: null,
    lat: 16.4343,
    lng: 120.5063,
    image: "images/asin-hot-springs.jpg",
    rating: 4.4,
    reviews: "2.9k",
    tag: "♨️ Hot Springs",
    fee: "₱100–₱200",
    traffic: "🟢 Smooth along Asin Rd",
    photoTip: "Warm mountain spring pools at river valley views lagpas ng BenCab Museum.",
    bestTime: "8:00 AM – 11:00 AM or late afternoon",
    commute: {
      jeep: "Asin Road jeep",
      terminal: "Upper Kayang St (near City Hall)",
      fare: "~₱30–₱35",
      note: "Lagpas ng BenCab Museum (~35–45 mins from Baguio proper)."
    }
  },
  {
    id: "mt-ulap",
    name: "Mt. Ulap Eco-Trail (Itogon)",
    type: "tourist",
    day: null,
    lat: 16.2904,
    lng: 120.6312,
    image: "images/mt-ulap.jpg",
    rating: 4.8,
    reviews: "4.4k",
    tag: "🥾 Day Hike",
    fee: "₱100 reg + ₱800–₱1,000 guide/group",
    traffic: "🟢 Smooth early morning",
    photoTip: "Famous Gungal Rock ridge and pine-covered grasslands (whole-day hike).",
    bestTime: "5:30 AM jump-off (needs guide & registration at Brgy. Ampucao)",
    commute: {
      jeep: "Ampucao / Philex jeep",
      terminal: "Lakandula St / Center Mall area",
      fare: "~₱50–₱60 (~45 mins)",
      note: "Register at Ampucao Brgy. Hall before hiking."
    }
  },
  {
    id: "northern-blossom",
    name: "Northern Blossom (Atok, Benguet)",
    type: "tourist",
    day: null,
    lat: 16.6270,
    lng: 120.7680,
    image: "images/northern-blossom.jpg",
    rating: 4.8,
    reviews: "7.5k",
    tag: "🌷 Day Trip (Far)",
    fee: "₱250–₱300 (Closed Sun)",
    traffic: "🟡 Halsema Hwy foggy/slow (leave 5–6 AM)",
    photoTip: "Terraced cabbage roses & mountain sea of clouds (~1.5–2 hrs from Baguio).",
    bestTime: "6:00 AM – 8:30 AM (sobrang lamig—magdala ng jacket!)",
    commute: {
      jeep: "Atok / Abatan / Sagada bus or van",
      terminal: "Dangwa Terminal / Slaughterhouse Bus Terminal",
      fare: "~₱100–₱130 (~1.5–2 hrs)",
      note: "Sabihin sa driver: 'Sayangan / Northern Blossom po.'"
    }
  },
  {
    id: "bridal-veil-falls",
    name: "Bridal Veil Falls (Kennon Rd)",
    type: "tourist",
    day: null,
    lat: 16.2492,
    lng: 120.5430,
    rating: 4.4,
    reviews: "1.8k",
    tag: "💧 Waterfall (Far)",
    fee: "Free (₱20–₱50 bridge/view)",
    traffic: "🟡 Moderate along Kennon Rd",
    photoTip: "Tall waterfall right along Kennon Road (Camp 1, Tuba)—great stopover.",
    bestTime: "8:00 AM – 11:00 AM",
    commute: {
      jeep: "Rosario / Sison / Kennon Rd bus or jeep",
      terminal: "Gov. Pack Rd",
      fare: "~₱40–₱60 (~40 mins)",
      note: "Nasa Kennon Rd papuntang Rosario, La Union."
    }
  },

  // --- FOOD PLACES ---
  {
    id: "vizcos",
    name: "Vizco's Restaurant & Cake Shop",
    type: "food",
    foodCategory: "coffee",
    tag: "🍰 Bakery & Cafe",
    lat: 16.4123,
    lng: 120.5979,
    rating: 4.6,
    reviews: "4.1k",
    photoTip: "Sikat sa Strawberry Shortcake—masarap pang-merienda sa Session Road.",
    bestTime: "10:00 AM – 8:00 PM"
  },
  {
    id: "oh-my-gulay",
    name: "Oh My Gulay!",
    type: "food",
    foodCategory: "filipino",
    tag: "🥗 Veggie & Art",
    lat: 16.4141,
    lng: 120.5974,
    rating: 4.6,
    reviews: "2.8k",
    photoTip: "Nasa 5th floor ng La Azotea Bldg; may indoor garden, art, and masarap na veggie food.",
    bestTime: "11:00 AM – 8:00 PM"
  },
  {
    id: "good-taste",
    name: "Good Taste Restaurant (Otek)",
    type: "food",
    foodCategory: "filipino",
    tag: "🍽️ Filipino-Chinese",
    lat: 16.41165,
    lng: 120.59201,
    rating: 4.5,
    reviews: "15k",
    photoTip: "Big servings and sulit na Chinese-Filipino food near Burnham Park.",
    bestTime: "Open 24 hours (less line before 11 AM or after 2 PM)"
  },
  {
    id: "canto-bogchi",
    name: "Canto Bogchi Joint",
    type: "food",
    foodCategory: "casual",
    tag: "🍖 Grill & Ribs",
    lat: 16.4079,
    lng: 120.5946,
    rating: 4.6,
    reviews: "5.2k",
    photoTip: "Famous Lomo Ribs sa Kisad Road, near Burnham Park.",
    bestTime: "10:00 AM – 9:00 PM"
  },
  {
    id: "hill-station",
    name: "Hill Station (Casa Vallejo)",
    type: "food",
    foodCategory: "casual",
    tag: "🍷 Heritage Dining",
    lat: 16.40956,
    lng: 120.60043,
    rating: 4.6,
    reviews: "2.3k",
    photoTip: "Cozy heritage resto sa Upper Session Road; masarap ang coffee and pasta.",
    bestTime: "11:00 AM – 9:00 PM"
  },
  {
    id: "choco-late-batirol",
    name: "Choco-Laté de Batirol",
    type: "food",
    foodCategory: "coffee",
    tag: "☕ Coffee & Tsokolate",
    lat: 16.40559,
    lng: 120.61658,
    rating: 4.5,
    reviews: "3.9k",
    photoTip: "Hot tsokolate de batirol and suman under the pine trees sa Camp John Hay.",
    bestTime: "7:00 AM – 9:00 PM"
  },
  {
    id: "grumpy-joe",
    name: "Grumpy Joe (Gibraltar Rd)",
    type: "food",
    foodCategory: "casual",
    tag: "🍕 Pizza & Pasta",
    lat: 16.41799,
    lng: 120.62073,
    rating: 4.6,
    reviews: "3.4k",
    photoTip: "Near Wright Park and Mines View; sikat sa pizza, pasta, and fried chicken.",
    bestTime: "10:00 AM – 9:00 PM"
  },
  {
    id: "farmers-daughter",
    name: "Farmer's Daughter Restaurant",
    type: "food",
    foodCategory: "filipino",
    tag: "🍽️ Cordillera Food",
    lat: 16.42954,
    lng: 120.57617,
    rating: 4.7,
    reviews: "3.1k",
    photoTip: "Authentic Cordillera food (Pinikpikan, Smoked Meat) katabi ng Tam-awan Village.",
    bestTime: "8:00 AM – 8:00 PM"
  },
  {
    id: "arcas-yard",
    name: "Arca's Yard Cafe",
    type: "food",
    foodCategory: "coffee",
    tag: "☕ View Cafe",
    lat: 16.4250,
    lng: 120.62083,
    rating: 4.7,
    reviews: "1.9k",
    photoTip: "Cozy mountain-view cafe along Ambuklao Rd; famous sa kamote pie at cloud tea.",
    bestTime: "9:00 AM – 6:30 PM"
  },
  {
    id: "lemon-and-olives",
    name: "Lemon and Olives Greek Taverna",
    type: "food",
    foodCategory: "casual",
    tag: "🥗 Mediterranean",
    lat: 16.4125,
    lng: 120.6275,
    rating: 4.6,
    reviews: "2.4k",
    photoTip: "Greek food with pine-tree veranda view sa Outlook Drive, near Wright Park.",
    bestTime: "11:00 AM – 9:00 PM"
  },
  {
    id: "cafe-by-the-ruins",
    name: "Café by the Ruins",
    type: "food",
    foodCategory: "coffee",
    tag: "☕ Heritage Cafe",
    lat: 16.41298,
    lng: 120.59175,
    rating: 4.6,
    reviews: "4.6k",
    photoTip: "Iconic Baguio heritage cafe near City Hall / Burnham; must-try ang Baguio bread & tsokolate.",
    bestTime: "7:30 AM – 8:30 PM"
  },
  {
    id: "ili-likha",
    name: "Ili-Likha Artists Village",
    type: "food",
    foodCategory: "filipino",
    tag: "🍽️ Food Hub",
    lat: 16.4138,
    lng: 120.5974,
    rating: 4.6,
    reviews: "3.8k",
    photoTip: "Artistic treehouse food hub off Assumption Rd (near Session Rd); maraming local food stalls.",
    bestTime: "10:00 AM – 8:00 PM"
  },
  {
    id: "tsokolateria",
    name: "Tsokolateria Artisanal Cafe",
    type: "food",
    foodCategory: "coffee",
    tag: "☕ Coffee & Tsokolate",
    lat: 16.4132,
    lng: 120.5993,
    rating: 4.6,
    reviews: "2.9k",
    photoTip: "Cozy tablea chocolate cafe at Igorot Stairs (Upper Session Rd); try the Tsokolate-eh & Bibingka.",
    bestTime: "8:00 AM – 9:00 PM"
  },
  {
    id: "solibao",
    name: "Solibao Restaurant (Burnham)",
    type: "food",
    foodCategory: "filipino",
    tag: "🍽️ Filipino",
    lat: 16.4119,
    lng: 120.5932,
    rating: 4.4,
    reviews: "2.5k",
    photoTip: "Classic Filipino comfort food right beside Burnham Lake; sikat sa Pichi-Pichi and Sinigang.",
    bestTime: "7:00 AM – 9:00 PM"
  },
  {
    id: "amare-la-cucina",
    name: "Amare La Cucina (Outlook Dr)",
    type: "food",
    foodCategory: "casual",
    tag: "🍕 Wood-Fired Pizza",
    lat: 16.40974,
    lng: 120.6230,
    rating: 4.7,
    reviews: "3.6k",
    photoTip: "Brick-oven wood-fired pizza & baby back ribs near Wright Park / The Mansion.",
    bestTime: "11:00 AM – 9:30 PM"
  },
  {
    id: "foam-coffee",
    name: "Foam Coffee (Shuntug Rd)",
    type: "food",
    foodCategory: "coffee",
    tag: "☕ 24h Coffee",
    lat: 16.4131,
    lng: 120.5960,
    rating: 4.5,
    reviews: "2.1k",
    photoTip: "Modern 24/7 cafe with pastries & specialty coffee near Burnham Park / City Hall.",
    bestTime: "Open 24 hours"
  },
  {
    id: "hatch-coffee",
    name: "Hatch Coffee (Easter Rd)",
    type: "food",
    foodCategory: "coffee",
    tag: "☕ Garden Cafe",
    lat: 16.4238,
    lng: 120.58982,
    rating: 4.7,
    reviews: "1.8k",
    photoTip: "Chill garden cafe with great burgers, grilled cheese, & specialty coffee on the way to Tam-awan.",
    bestTime: "8:00 AM – 7:00 PM"
  },
  {
    id: "craft-1945",
    name: "Craft 1945 (Outlook Dr)",
    type: "food",
    foodCategory: "casual",
    tag: "🍽️ Spanish-Filipino",
    lat: 16.41257,
    lng: 120.61675,
    rating: 4.6,
    reviews: "1.5k",
    photoTip: "Spanish-Filipino restaurant in a heritage wooden house near Wright Park & The Mansion.",
    bestTime: "11:00 AM – 9:00 PM"
  },
  {
    id: "jollibee-session",
    name: "Jollibee (Session Road)",
    type: "food",
    foodCategory: "fastfood",
    tag: "🍔 Fast Food",
    lat: 16.41286,
    lng: 120.59753,
    rating: 4.3,
    reviews: "2.7k",
    photoTip: "Quick Chickenjoy & breakfast stop right along Session Road.",
    bestTime: "Open 24 hours"
  },
  {
    id: "mcdo-malcolm",
    name: "McDonald's (Malcolm Square)",
    type: "food",
    foodCategory: "fastfood",
    tag: "🍔 Fast Food",
    lat: 16.4135,
    lng: 120.5960,
    rating: 4.3,
    reviews: "3.1k",
    photoTip: "Quick coffee, fries & burgers at the foot of Session Road (near Mines View jeep terminal).",
    bestTime: "Open 24 hours"
  }
];
