// Static trek data for frontend rendering before API is wired up
export interface TrekData {
  id: string;
  slug: string;
  name: string;
  region: string;
  difficulty: string;
  duration: number;
  maxAltitude: number;
  price: number;
  shortDescription: string;
  description: string;
  highlights: string[];
  bestSeasons: string[];
  groupSizeMin: number;
  groupSizeMax: number;
  heroImage: string;
  images: string[];
  rating: number;
  reviewCount: number;
  featured: boolean;
  itinerary: {
    day: number;
    title: string;
    description: string;
    altitude: number;
    distance: string;
    accommodation: string;
  }[];
  departureDates: {
    date: string;
    availableSpots: number;
    status: string;
  }[];
  reviews: {
    id: string;
    userName: string;
    rating: number;
    comment: string;
    date: string;
  }[];
}

export const treksData: TrekData[] = [
  {
    id: "1",
    slug: "everest-base-camp",
    name: "Everest Base Camp Trek",
    region: "Everest",
    difficulty: "Hard",
    duration: 14,
    maxAltitude: 5364,
    price: 1800,
    shortDescription:
      "Journey to the foot of the world's highest peak through Sherpa villages and ancient monasteries.",
    description:
      "The Everest Base Camp trek is the adventure of a lifetime. Walk in the footsteps of legends like Edmund Hillary and Tenzing Norgay as you make your way through the Khumbu region to the base of Mount Everest. This iconic trek takes you through lush rhododendron forests, across suspension bridges over roaring rivers, past colorful Sherpa villages, and into the high-altitude wonderland of the Khumbu Glacier. Stand at Kala Patthar for the most breathtaking panoramic view of Everest, Lhotse, Nuptse, and Ama Dablam. Along the way, visit the famous Tengboche Monastery, experience the warm hospitality of teahouse lodges, and gain a deep appreciation for the Sherpa culture that makes this region so special.",
    highlights: [
      "Stand at Everest Base Camp (5,364m) at the foot of the world's tallest peak",
      "Sunrise from Kala Patthar with panoramic Himalayan views",
      "Visit Tengboche Monastery, the highest monastery in the Khumbu",
      "Fly into Lukla — one of the most thrilling airport landings",
      "Trek through authentic Sherpa villages and experience local culture",
      "Cross dramatic suspension bridges over the Dudh Kosi river",
    ],
    bestSeasons: ["March-May", "September-November"],
    groupSizeMin: 2,
    groupSizeMax: 12,
    heroImage:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1920&q=80",
    images: [
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
      "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?w=800&q=80",
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=800&q=80",
      "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=800&q=80",
    ],
    rating: 4.8,
    reviewCount: 124,
    featured: true,
    itinerary: [
      { day: 1, title: "Kathmandu to Lukla, trek to Phakding", description: "Fly from Kathmandu to Lukla (2,840m) on a thrilling mountain flight. Trek through pine forests to Phakding.", altitude: 2610, distance: "8 km", accommodation: "Teahouse" },
      { day: 2, title: "Phakding to Namche Bazaar", description: "Cross suspension bridges and ascend steeply to the bustling Sherpa capital of Namche Bazaar.", altitude: 3440, distance: "11 km", accommodation: "Teahouse" },
      { day: 3, title: "Acclimatization day in Namche", description: "Rest day with optional hike to Everest View Hotel for your first glimpse of Everest. Explore Namche's shops and museum.", altitude: 3440, distance: "5 km", accommodation: "Teahouse" },
      { day: 4, title: "Namche to Tengboche", description: "Trek through rhododendron forests with stunning views of Ama Dablam, Everest, and Lhotse. Visit Tengboche Monastery.", altitude: 3860, distance: "10 km", accommodation: "Teahouse" },
      { day: 5, title: "Tengboche to Dingboche", description: "Descend through forests and cross rivers before climbing to the high-altitude village of Dingboche.", altitude: 4410, distance: "12 km", accommodation: "Teahouse" },
      { day: 6, title: "Acclimatization day in Dingboche", description: "Hike to Nagarzhang peak for panoramic views. Rest and prepare for higher altitudes.", altitude: 4410, distance: "4 km", accommodation: "Teahouse" },
      { day: 7, title: "Dingboche to Lobuche", description: "Trek along the lateral moraine of the Khumbu Glacier past memorials to fallen climbers.", altitude: 4940, distance: "10 km", accommodation: "Teahouse" },
      { day: 8, title: "Lobuche to Gorak Shep, visit EBC", description: "Trek to Gorak Shep, drop bags, and continue to Everest Base Camp. Stand at the foot of the world's highest mountain.", altitude: 5364, distance: "13 km", accommodation: "Teahouse" },
      { day: 9, title: "Gorak Shep to Kala Patthar, descend to Pheriche", description: "Early morning hike to Kala Patthar (5,545m) for sunrise over Everest. Descend to Pheriche.", altitude: 4240, distance: "16 km", accommodation: "Teahouse" },
      { day: 10, title: "Pheriche to Namche Bazaar", description: "Long descent through familiar terrain back to Namche. Celebrate the achievement.", altitude: 3440, distance: "20 km", accommodation: "Teahouse" },
      { day: 11, title: "Namche to Lukla", description: "Final trekking day descending to Lukla. Farewell dinner with the team.", altitude: 2840, distance: "19 km", accommodation: "Teahouse" },
      { day: 12, title: "Fly Lukla to Kathmandu", description: "Morning flight back to Kathmandu. Transfer to hotel. Free time for sightseeing or shopping.", altitude: 1400, distance: "Flight", accommodation: "Hotel" },
    ],
    departureDates: [
      { date: "2026-03-15", availableSpots: 8, status: "open" },
      { date: "2026-04-05", availableSpots: 4, status: "open" },
      { date: "2026-09-20", availableSpots: 10, status: "open" },
      { date: "2026-10-10", availableSpots: 6, status: "open" },
    ],
    reviews: [
      { id: "r1", userName: "Sarah M.", rating: 5, comment: "Absolutely life-changing experience. Our guide Pemba was incredible — knowledgeable, patient, and always looking out for the group. The views from Kala Patthar at sunrise are something I'll never forget.", date: "2025-11-12" },
      { id: "r2", userName: "James K.", rating: 5, comment: "Well-organized from start to finish. The teahouses were comfortable, food was surprisingly good, and the Sherpa team made us feel like family. EBC itself is surreal.", date: "2025-10-28" },
      { id: "r3", userName: "Anika P.", rating: 4, comment: "Challenging but incredibly rewarding. Acclimatization days were crucial. The team took great care of everyone's health. Only wish we had one more day to explore Namche.", date: "2025-10-05" },
    ],
  },
  {
    id: "2",
    slug: "annapurna-circuit",
    name: "Annapurna Circuit Trek",
    region: "Annapurna",
    difficulty: "Moderate",
    duration: 18,
    maxAltitude: 5416,
    price: 1500,
    shortDescription:
      "Circle the entire Annapurna massif crossing the legendary Thorong La Pass at 5,416m.",
    description:
      "The Annapurna Circuit is widely regarded as one of the greatest long-distance treks in the world. This epic journey takes you around the entire Annapurna massif, through an astonishing diversity of landscapes — from subtropical lowlands and lush rice paddies to arid high-altitude deserts reminiscent of Tibet. Cross the legendary Thorong La Pass at 5,416m, visit the sacred temple of Muktinath, and soak in natural hot springs in Tatopani. The cultural diversity is equally stunning, passing through Hindu villages, Buddhist monasteries, and communities of Gurung, Thakali, and Manangba people.",
    highlights: [
      "Cross Thorong La Pass (5,416m) — one of the world's highest trekking passes",
      "Experience diverse landscapes from subtropical to alpine",
      "Visit the sacred Muktinath Temple",
      "Soak in natural hot springs at Tatopani",
      "Trek through traditional Gurung and Thakali villages",
      "Stunning views of Annapurna, Dhaulagiri, and Manaslu ranges",
    ],
    bestSeasons: ["March-May", "October-November"],
    groupSizeMin: 2,
    groupSizeMax: 14,
    heroImage:
      "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=1920&q=80",
    images: [
      "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=800&q=80",
      "https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=800&q=80",
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=800&q=80",
      "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?w=800&q=80",
    ],
    rating: 4.7,
    reviewCount: 98,
    featured: true,
    itinerary: [
      { day: 1, title: "Kathmandu to Besisahar", description: "Drive from Kathmandu to Besisahar, the gateway to the Annapurna Circuit.", altitude: 760, distance: "Drive", accommodation: "Guesthouse" },
      { day: 2, title: "Besisahar to Chamje", description: "Trek along the Marsyangdi river through lush subtropical forests.", altitude: 1430, distance: "14 km", accommodation: "Teahouse" },
      { day: 3, title: "Chamje to Bagarchap", description: "Enter the Manang district with views of Annapurna II.", altitude: 2160, distance: "12 km", accommodation: "Teahouse" },
      { day: 4, title: "Bagarchap to Chame", description: "Trek through pine forests to the district headquarters of Manang.", altitude: 2710, distance: "12 km", accommodation: "Teahouse" },
      { day: 5, title: "Chame to Upper Pisang", description: "Views of Annapurna II unfold as you climb through deepening valleys.", altitude: 3300, distance: "15 km", accommodation: "Teahouse" },
    ],
    departureDates: [
      { date: "2026-03-20", availableSpots: 10, status: "open" },
      { date: "2026-04-15", availableSpots: 6, status: "open" },
      { date: "2026-10-05", availableSpots: 12, status: "open" },
    ],
    reviews: [
      { id: "r4", userName: "Michael T.", rating: 5, comment: "The diversity of this trek is unmatched. Every day felt like a completely different world. Crossing Thorong La was the hardest thing I've ever done but also the most rewarding.", date: "2025-11-20" },
      { id: "r5", userName: "Lisa R.", rating: 4, comment: "Beautiful trek with incredible cultural experiences. The Thakali food was a highlight! Some sections of the trail are now paved roads, but the high passes more than make up for it.", date: "2025-10-15" },
    ],
  },
  {
    id: "3",
    slug: "langtang-valley",
    name: "Langtang Valley Trek",
    region: "Langtang",
    difficulty: "Moderate",
    duration: 10,
    maxAltitude: 4984,
    price: 900,
    shortDescription:
      "Explore the stunning Langtang Valley, known as the valley of glaciers, close to Kathmandu.",
    description:
      "The Langtang Valley Trek offers a perfect balance of natural beauty and cultural immersion without the crowds of the Everest or Annapurna regions. Known as the 'Valley of Glaciers,' Langtang is the closest trekking region to Kathmandu and features pristine forests, alpine meadows, and glacial moraines beneath the towering peaks of Langtang Lirung (7,227m). The Tamang people of this region have deep Tibetan roots, and their warm hospitality and unique culture add a special dimension to this trek. Visit the famous Kyanjin Gompa monastery and climb Tserko Ri for breathtaking panoramic views.",
    highlights: [
      "Trek through the stunning 'Valley of Glaciers'",
      "Climb Tserko Ri (4,984m) for 360-degree Himalayan panorama",
      "Visit the ancient Kyanjin Gompa monastery",
      "Experience authentic Tamang culture and hospitality",
      "Taste fresh yak cheese at the local cheese factory",
      "Fewer crowds than Everest and Annapurna regions",
    ],
    bestSeasons: ["March-May", "October-December"],
    groupSizeMin: 2,
    groupSizeMax: 12,
    heroImage:
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=1920&q=80",
    images: [
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=800&q=80",
      "https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=800&q=80",
      "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=800&q=80",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    ],
    rating: 4.6,
    reviewCount: 67,
    featured: true,
    itinerary: [
      { day: 1, title: "Kathmandu to Syabrubesi", description: "Scenic drive from Kathmandu through terraced hillsides to Syabrubesi.", altitude: 1550, distance: "Drive", accommodation: "Guesthouse" },
      { day: 2, title: "Syabrubesi to Lama Hotel", description: "Trek through oak and rhododendron forests along the Langtang Khola.", altitude: 2380, distance: "12 km", accommodation: "Teahouse" },
      { day: 3, title: "Lama Hotel to Langtang Village", description: "Continue through forests into the widening valley with views of Langtang Lirung.", altitude: 3430, distance: "13 km", accommodation: "Teahouse" },
      { day: 4, title: "Langtang Village to Kyanjin Gompa", description: "Enter the high glacial valley and visit the historic Kyanjin Gompa monastery and cheese factory.", altitude: 3870, distance: "7 km", accommodation: "Teahouse" },
      { day: 5, title: "Climb Tserko Ri, return to Kyanjin Gompa", description: "Early morning ascent of Tserko Ri for stunning 360-degree panoramic views of the Langtang range.", altitude: 4984, distance: "8 km", accommodation: "Teahouse" },
    ],
    departureDates: [
      { date: "2026-03-10", availableSpots: 10, status: "open" },
      { date: "2026-04-20", availableSpots: 8, status: "open" },
      { date: "2026-10-15", availableSpots: 10, status: "open" },
    ],
    reviews: [
      { id: "r6", userName: "Emma W.", rating: 5, comment: "Hidden gem! Less crowded than EBC and equally beautiful. The Tamang people are incredibly welcoming. Tserko Ri sunrise was the highlight of my trip.", date: "2025-11-05" },
      { id: "r7", userName: "David L.", rating: 4, comment: "Great trek for those with limited time. The valley is stunning and the yak cheese is surprisingly delicious. Would recommend to anyone looking for a shorter alternative.", date: "2025-10-22" },
    ],
  },
  {
    id: "4",
    slug: "manaslu-circuit",
    name: "Manaslu Circuit Trek",
    region: "Manaslu",
    difficulty: "Hard",
    duration: 16,
    maxAltitude: 5106,
    price: 2200,
    shortDescription:
      "Trek around the eighth highest mountain in the world on this remote, restricted-area adventure.",
    description:
      "The Manaslu Circuit is Nepal's best-kept trekking secret. This restricted-area trek circles the eighth highest mountain in the world, Manaslu (8,163m), through landscapes that rival the Annapurna Circuit but with a fraction of the trekkers. Cross the dramatic Larkya La Pass at 5,106m, trek through ancient Tibetan Buddhist villages with centuries-old monasteries, and experience a part of Nepal that few outsiders ever see. The trail passes through diverse ecosystems from subtropical forests to high-altitude arid zones, offering encounters with rare wildlife including the Himalayan tahr and snow leopard habitat. This is the trek for those seeking authentic, off-the-beaten-path Himalayan adventure.",
    highlights: [
      "Cross the spectacular Larkya La Pass (5,106m)",
      "Trek around Manaslu, the world's 8th highest peak",
      "Explore ancient Tibetan Buddhist monasteries",
      "Experience one of Nepal's most restricted trekking regions",
      "Diverse landscapes from subtropical to high alpine",
      "Far fewer trekkers than Everest or Annapurna",
    ],
    bestSeasons: ["March-May", "September-November"],
    groupSizeMin: 2,
    groupSizeMax: 10,
    heroImage:
      "https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=1920&q=80",
    images: [
      "https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=800&q=80",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
      "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=800&q=80",
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=800&q=80",
    ],
    rating: 4.9,
    reviewCount: 42,
    featured: true,
    itinerary: [
      { day: 1, title: "Kathmandu to Soti Khola", description: "Drive through scenic countryside to the trek starting point at Soti Khola.", altitude: 730, distance: "Drive", accommodation: "Guesthouse" },
      { day: 2, title: "Soti Khola to Machha Khola", description: "Trek along the Budhi Gandaki River through subtropical forests.", altitude: 930, distance: "14 km", accommodation: "Teahouse" },
      { day: 3, title: "Machha Khola to Jagat", description: "Cross suspension bridges and pass through Gurung villages.", altitude: 1340, distance: "16 km", accommodation: "Teahouse" },
      { day: 4, title: "Jagat to Deng", description: "Enter the restricted area with dramatic canyon landscapes.", altitude: 1860, distance: "14 km", accommodation: "Teahouse" },
      { day: 5, title: "Deng to Namrung", description: "The landscape transforms as you climb into Tibetan-influenced territory.", altitude: 2660, distance: "15 km", accommodation: "Teahouse" },
    ],
    departureDates: [
      { date: "2026-03-25", availableSpots: 6, status: "open" },
      { date: "2026-04-18", availableSpots: 8, status: "open" },
      { date: "2026-09-28", availableSpots: 6, status: "open" },
      { date: "2026-10-20", availableSpots: 4, status: "open" },
    ],
    reviews: [
      { id: "r8", userName: "Thomas H.", rating: 5, comment: "If you want authentic Himalayan trekking without the crowds, this is it. The Larkya La crossing was epic. Our guide's knowledge of local culture made this unforgettable.", date: "2025-11-15" },
      { id: "r9", userName: "Yuki S.", rating: 5, comment: "The most beautiful trek I've ever done. Ancient monasteries, pristine nature, and hardly any other trekkers. Felt like exploring a hidden world.", date: "2025-10-30" },
    ],
  },
  {
    id: "5",
    slug: "upper-mustang",
    name: "Upper Mustang Trek",
    region: "Mustang",
    difficulty: "Moderate",
    duration: 12,
    maxAltitude: 3810,
    price: 2800,
    shortDescription:
      "Venture into the forbidden kingdom of Lo with its dramatic desert landscapes and ancient cave cities.",
    description:
      "Upper Mustang, the former Kingdom of Lo, was closed to outsiders until 1992. This restricted-area trek takes you into a landscape that feels more like Tibet than Nepal — a high-altitude desert of eroded canyons, wind-carved cliffs, and ancient cave dwellings. The walled city of Lo Manthang, the capital of this medieval kingdom, remains one of the best-preserved examples of traditional Tibetan culture anywhere in the world. Explore centuries-old monasteries with priceless murals, mysterious sky caves, and a way of life that has changed little over the centuries.",
    highlights: [
      "Explore the medieval walled city of Lo Manthang",
      "Visit ancient sky caves dating back thousands of years",
      "Trek through dramatic desert canyon landscapes",
      "Experience one of the world's last intact Tibetan cultures",
      "See priceless Buddhist murals in ancient monasteries",
      "Cross the Kali Gandaki, the world's deepest gorge",
    ],
    bestSeasons: ["May-October"],
    groupSizeMin: 2,
    groupSizeMax: 10,
    heroImage:
      "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?w=1920&q=80",
    images: [
      "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?w=800&q=80",
      "https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=800&q=80",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
      "https://images.unsplash.com/photo-1486911278844-a81c5267e227?w=800&q=80",
    ],
    rating: 4.8,
    reviewCount: 35,
    featured: false,
    itinerary: [
      { day: 1, title: "Kathmandu to Jomsom", description: "Fly from Kathmandu to Pokhara, then to Jomsom in the Kali Gandaki valley.", altitude: 2720, distance: "Flight", accommodation: "Guesthouse" },
      { day: 2, title: "Jomsom to Kagbeni", description: "Short trek to the gateway village of Kagbeni at the entrance to Upper Mustang.", altitude: 2810, distance: "10 km", accommodation: "Guesthouse" },
      { day: 3, title: "Kagbeni to Chele", description: "Enter the restricted area and climb through dramatic red canyon landscapes.", altitude: 3050, distance: "14 km", accommodation: "Guesthouse" },
    ],
    departureDates: [
      { date: "2026-05-10", availableSpots: 6, status: "open" },
      { date: "2026-06-05", availableSpots: 8, status: "open" },
      { date: "2026-09-15", availableSpots: 6, status: "open" },
    ],
    reviews: [
      { id: "r10", userName: "Rachel B.", rating: 5, comment: "Like stepping back in time. Lo Manthang is extraordinary — the murals, the king's palace, the ancient monasteries. This trek changed my perspective on what travel can be.", date: "2025-09-18" },
    ],
  },
  {
    id: "6",
    slug: "annapurna-base-camp",
    name: "Annapurna Base Camp Trek",
    region: "Annapurna",
    difficulty: "Moderate",
    duration: 10,
    maxAltitude: 4130,
    price: 1100,
    shortDescription:
      "Trek into the heart of the Annapurna sanctuary surrounded by towering peaks on all sides.",
    description:
      "The Annapurna Base Camp trek takes you deep into the Annapurna Sanctuary — a natural amphitheater surrounded by some of Nepal's most dramatic peaks. Trek through lush bamboo forests, terraced farmland, and Gurung villages before ascending into the high alpine zone. The base camp itself sits at 4,130m in a spectacular glacial basin surrounded by Annapurna I (8,091m), Machapuchare (6,993m), Hiunchuli, and a ring of other peaks that create one of the most dramatic mountain panoramas in the Himalaya. Shorter and lower than Everest Base Camp, this trek is ideal for those seeking a challenging but accessible Himalayan experience.",
    highlights: [
      "Stand in the Annapurna Sanctuary surrounded by 8,000m peaks",
      "Sunrise over Machapuchare (Fishtail Mountain)",
      "Trek through the enchanting bamboo and rhododendron forests",
      "Experience Gurung village culture and hospitality",
      "Natural hot springs at Jhinu Danda",
      "Dramatic approach through Modi Khola gorge",
    ],
    bestSeasons: ["March-May", "October-December"],
    groupSizeMin: 2,
    groupSizeMax: 14,
    heroImage:
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=1920&q=80",
    images: [
      "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80",
      "https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=800&q=80",
      "https://images.unsplash.com/photo-1571401835393-8c5f35328320?w=800&q=80",
      "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?w=800&q=80",
    ],
    rating: 4.7,
    reviewCount: 89,
    featured: false,
    itinerary: [
      { day: 1, title: "Kathmandu to Pokhara", description: "Scenic drive or short flight to the lakeside city of Pokhara.", altitude: 820, distance: "Drive/Flight", accommodation: "Hotel" },
      { day: 2, title: "Pokhara to Ghandruk", description: "Drive to Nayapul and trek to the beautiful Gurung village of Ghandruk.", altitude: 1940, distance: "7 km", accommodation: "Teahouse" },
      { day: 3, title: "Ghandruk to Chhomrong", description: "Trek through terraced fields with views of Annapurna South and Machapuchare.", altitude: 2170, distance: "8 km", accommodation: "Teahouse" },
      { day: 4, title: "Chhomrong to Bamboo", description: "Descend to the Chhomrong River and trek into bamboo forests.", altitude: 2310, distance: "9 km", accommodation: "Teahouse" },
      { day: 5, title: "Bamboo to Annapurna Base Camp", description: "Trek through the Modi Khola gorge into the sanctuary to reach base camp.", altitude: 4130, distance: "14 km", accommodation: "Teahouse" },
    ],
    departureDates: [
      { date: "2026-03-12", availableSpots: 12, status: "open" },
      { date: "2026-04-08", availableSpots: 8, status: "open" },
      { date: "2026-10-10", availableSpots: 10, status: "open" },
      { date: "2026-11-05", availableSpots: 14, status: "open" },
    ],
    reviews: [
      { id: "r11", userName: "Carlos M.", rating: 5, comment: "Waking up at ABC surrounded by towering peaks was the most awe-inspiring moment of my life. The trek through the bamboo forest felt like entering another world.", date: "2025-11-08" },
      { id: "r12", userName: "Julia F.", rating: 4, comment: "Perfect trek for those who want a Himalayan adventure without committing to two weeks. The hot springs at Jhinu were a wonderful surprise on the way down.", date: "2025-10-20" },
    ],
  },
];
