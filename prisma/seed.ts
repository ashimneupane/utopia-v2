import { PrismaClient } from "../src/generated/prisma/client.js";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const adapter = new PrismaLibSql({ url: "file:prisma/dev.db" });
const prisma = new PrismaClient({ adapter });

// Unsplash image helper
const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?w=1200&q=80`;

// Gallery images pool (Nepal/Himalaya themed)
const galleryPool = [
  "1571401835393-8c5f35328320",
  "1523059530290-dc3f0c0efa4b",
  "1544735716-392fe2489ffa",
  "1454496522488-7a8e488e8606",
  "1506905925346-21bda4d32df4",
  "1580655653885-65763b2597d0",
  "1486911278844-a81c5267e227",
  "1469521669194-babb45599def",
  "1580655653885-65763b2597d0",
  "1545652985-5edd365b12eb",
  "1494500764479-0c8f2919a3d8",
  "1571401835393-8c5f35328320",
  "1529245856710-60e1ebc8ee89",
  "1454496522488-7a8e488e8606",
  "1560415755-bd80d06eda60",
  "1545569341-9eb8b30979d9",
  "1520250497591-112f2f40a3f4",
  "1483728642387-6f3bdd18a408",
];

function pickGallery(exclude: string, count: number): string[] {
  const pool = galleryPool.filter((id) => id !== exclude);
  const picked: string[] = [];
  const used = new Set<number>();
  while (picked.length < count) {
    const idx = Math.floor(Math.random() * pool.length);
    if (!used.has(idx)) {
      used.add(idx);
      picked.push(unsplash(pool[idx]));
    }
  }
  return picked;
}

interface TrekSeed {
  name: string;
  slug: string;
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
  heroImageId: string;
  featured: boolean;
  itinerary: {
    day: number;
    title: string;
    description: string;
    altitude: number;
    distance: string;
    accommodation: string;
  }[];
}

const treks: TrekSeed[] = [
  {
    name: "Everest Base Camp Trek",
    slug: "everest-base-camp",
    region: "Everest",
    difficulty: "Hard",
    duration: 14,
    maxAltitude: 5364,
    price: 1400,
    shortDescription:
      "Stand at the foot of the world's highest peak and witness the raw grandeur of the Khumbu region on this iconic 14-day adventure.",
    description:
      "The Everest Base Camp Trek is the ultimate bucket-list adventure, taking you through the legendary Khumbu Valley to the base of Mount Everest at 5,364 meters. Along the way, you'll cross suspension bridges draped with prayer flags, pass through authentic Sherpa villages, and visit the historic Tengboche Monastery with its jaw-dropping backdrop of Ama Dablam.\n\nThe trek begins with a thrilling flight into Lukla, one of the world's most dramatic airports, and gradually ascends through rhododendron forests, alpine meadows, and glacial moraines. Acclimatization days in Namche Bazaar and Dingboche let you explore side trails and soak in panoramic views of Lhotse, Nuptse, and Everest itself.\n\nReaching Base Camp is an emotional milestone — standing where legendary mountaineers have launched their summit bids, surrounded by the Khumbu Icefall's towering seracs. The bonus hike to Kala Patthar at sunrise delivers what many consider the finest Everest panorama anywhere on earth.",
    highlights: [
      "Fly into Lukla — one of the world's most thrilling airports",
      "Visit the sacred Tengboche Monastery beneath Ama Dablam",
      "Stand at Everest Base Camp (5,364m) beside the Khumbu Icefall",
      "Sunrise from Kala Patthar (5,545m) with 360° Himalayan views",
      "Experience Sherpa culture in Namche Bazaar",
      "Cross high suspension bridges over the Dudh Kosi river",
    ],
    bestSeasons: ["March", "April", "May", "October", "November"],
    groupSizeMin: 2,
    groupSizeMax: 14,
    heroImageId: "1544735716-392fe2489ffa",
    featured: true,
    itinerary: [
      { day: 1, title: "Arrival in Kathmandu", description: "Arrive at Tribhuvan International Airport and transfer to your hotel in Thamel. Attend a pre-trek briefing and gear check in the evening.", altitude: 1400, distance: "0 km", accommodation: "Hotel" },
      { day: 2, title: "Fly to Lukla, trek to Phakding", description: "Take the exhilarating 35-minute flight to Lukla (2,840m) and begin trekking along the Dudh Kosi river. The trail passes through pine forests and small Sherpa settlements to Phakding.", altitude: 2610, distance: "8 km", accommodation: "Teahouse" },
      { day: 3, title: "Phakding to Namche Bazaar", description: "Cross several suspension bridges and enter Sagarmatha National Park. The steep climb to Namche offers your first views of Everest on a clear day.", altitude: 3440, distance: "11 km", accommodation: "Teahouse" },
      { day: 4, title: "Acclimatization day in Namche Bazaar", description: "Explore the vibrant Sherpa capital with its Saturday market, museum, and bakeries. An optional hike to the Everest View Hotel provides stunning panoramic views.", altitude: 3440, distance: "5 km", accommodation: "Teahouse" },
      { day: 5, title: "Namche Bazaar to Tengboche", description: "Trek through rhododendron forests to the famous Tengboche Monastery, the spiritual heart of the Khumbu. Attend evening prayers if timing permits.", altitude: 3860, distance: "10 km", accommodation: "Teahouse" },
      { day: 6, title: "Tengboche to Dingboche", description: "Descend through forest before climbing along the Imja Khola valley. The landscape opens up as you leave the treeline and enter alpine terrain.", altitude: 4410, distance: "9 km", accommodation: "Teahouse" },
      { day: 7, title: "Acclimatization day in Dingboche", description: "Hike up Nangkartshang Peak for incredible views of Makalu, Lhotse, and the Imja Valley. Rest and hydrate for the days ahead.", altitude: 4410, distance: "4 km", accommodation: "Teahouse" },
      { day: 8, title: "Dingboche to Lobuche", description: "Pass the memorial cairns dedicated to fallen climbers at Thukla Pass. The trail follows the lateral moraine of the Khumbu Glacier.", altitude: 4940, distance: "8 km", accommodation: "Teahouse" },
      { day: 9, title: "Lobuche to Gorak Shep", description: "Trek across rocky moraines with views of Pumori and Nuptse. Arrive at the last settlement before Base Camp, nestled on a sandy lake bed.", altitude: 5170, distance: "6 km", accommodation: "Teahouse" },
      { day: 10, title: "Gorak Shep to Everest Base Camp and back", description: "The emotional highlight — reach Everest Base Camp (5,364m) beside the Khumbu Icefall. Spend time soaking in the atmosphere before returning to Gorak Shep.", altitude: 5170, distance: "12 km", accommodation: "Teahouse" },
      { day: 11, title: "Gorak Shep to Kala Patthar, descend to Pheriche", description: "Pre-dawn hike to Kala Patthar (5,545m) for a breathtaking sunrise over Everest. Descend through the valley to the village of Pheriche.", altitude: 4280, distance: "15 km", accommodation: "Teahouse" },
      { day: 12, title: "Pheriche to Namche Bazaar", description: "Retrace the route back through Tengboche and down to Namche. Enjoy the thicker air and warmer temperatures as you descend.", altitude: 3440, distance: "20 km", accommodation: "Teahouse" },
      { day: 13, title: "Namche Bazaar to Lukla", description: "The final trekking day follows the Dudh Kosi back down to Lukla. Celebrate with your crew at a farewell dinner.", altitude: 2840, distance: "19 km", accommodation: "Teahouse" },
      { day: 14, title: "Fly to Kathmandu", description: "Early morning flight back to Kathmandu. Free time for shopping or sightseeing. Transfer to your hotel with memories to last a lifetime.", altitude: 1400, distance: "0 km", accommodation: "Hotel" },
    ],
  },
  {
    name: "Annapurna Circuit Trek",
    slug: "annapurna-circuit",
    region: "Annapurna",
    difficulty: "Hard",
    duration: 18,
    maxAltitude: 5416,
    price: 1200,
    shortDescription:
      "Complete the legendary full circuit of the Annapurna massif, crossing the iconic Thorong La Pass at 5,416m through the most diverse landscapes in Nepal.",
    description:
      "The Annapurna Circuit is widely regarded as one of the greatest long-distance treks in the world. Spanning 18 days, it circumnavigates the entire Annapurna massif, passing through lush subtropical valleys, arid Tibetan-style plateaus, and over the mighty Thorong La Pass — one of the highest trekking passes on earth.\n\nStarting from the lowlands of Besisahar, the trail winds through terraced rice paddies, dense rhododendron forests, and traditional Gurung and Thakali villages. As you gain altitude, the scenery transforms dramatically: the green valleys give way to a stark, beautiful landscape reminiscent of the Tibetan Plateau around Manang.\n\nThe crowning achievement is crossing Thorong La at 5,416 meters, rewarded with a descent to the sacred temple town of Muktinath. The final days through the Kali Gandaki — the world's deepest gorge — reveal yet another facet of Nepal's extraordinary diversity.",
    highlights: [
      "Cross Thorong La Pass at 5,416m — one of the world's highest trekking passes",
      "Visit the sacred Hindu and Buddhist temple of Muktinath",
      "Trek through the Kali Gandaki, the world's deepest gorge",
      "Experience diverse landscapes from subtropical to alpine to arid",
      "Stay in traditional Gurung and Thakali villages",
      "Panoramic views of Annapurna, Dhaulagiri, and Manaslu ranges",
    ],
    bestSeasons: ["March", "April", "May", "October", "November"],
    groupSizeMin: 2,
    groupSizeMax: 14,
    heroImageId: "1454496522488-7a8e488e8606",
    featured: false,
    itinerary: [
      { day: 1, title: "Kathmandu to Besisahar", description: "Drive from Kathmandu through winding mountain roads to the trek starting point. Enjoy views of terraced hillsides and river valleys.", altitude: 760, distance: "0 km (drive)", accommodation: "Teahouse" },
      { day: 2, title: "Besisahar to Bahundanda", description: "Begin trekking through subtropical lowlands past rice paddies and waterfalls. The trail follows the Marsyangdi River upstream.", altitude: 1310, distance: "14 km", accommodation: "Teahouse" },
      { day: 3, title: "Bahundanda to Chamje", description: "Descend to the river and cross a dramatic suspension bridge. Pass through dense forest and small villages clinging to hillsides.", altitude: 1410, distance: "12 km", accommodation: "Teahouse" },
      { day: 4, title: "Chamje to Dharapani", description: "Trek through a narrow valley with towering rock walls. Cross between Lamjung and Manang districts through a mix of forest and farmland.", altitude: 1860, distance: "15 km", accommodation: "Teahouse" },
      { day: 5, title: "Dharapani to Chame", description: "Enter the Manang district as the valley widens. First glimpses of the Annapurna II and Lamjung Himal appear ahead.", altitude: 2670, distance: "14 km", accommodation: "Teahouse" },
      { day: 6, title: "Chame to Upper Pisang", description: "Walk through an apple orchard region and deep pine forests. A dramatic bend in the trail reveals the immense north face of Annapurna II.", altitude: 3300, distance: "15 km", accommodation: "Teahouse" },
      { day: 7, title: "Upper Pisang to Manang", description: "Choose the high route via Ghyaru for sweeping views of the Annapurna range. Descend to the medieval-looking village of Manang.", altitude: 3540, distance: "16 km", accommodation: "Teahouse" },
      { day: 8, title: "Acclimatization day in Manang", description: "Explore the ancient village, visit the Himalayan Rescue Association clinic, or hike to Gangapurna Lake for views of the glacier.", altitude: 3540, distance: "5 km", accommodation: "Teahouse" },
      { day: 9, title: "Manang to Yak Kharka", description: "Continue ascending into alpine terrain beyond the treeline. The air thins noticeably and the landscape becomes stark and beautiful.", altitude: 4018, distance: "10 km", accommodation: "Teahouse" },
      { day: 10, title: "Yak Kharka to Thorong Phedi", description: "Ascend to the base camp for Thorong La. Prepare gear and rest early for the pre-dawn crossing the next morning.", altitude: 4525, distance: "8 km", accommodation: "Teahouse" },
      { day: 11, title: "Cross Thorong La Pass to Muktinath", description: "The biggest day — start before dawn and climb steadily to the pass at 5,416m. Descend steeply to the sacred town of Muktinath.", altitude: 3800, distance: "16 km", accommodation: "Teahouse" },
      { day: 12, title: "Muktinath to Jomsom", description: "Visit the famous Muktinath temple, sacred to both Hindus and Buddhists. Descend through the arid landscape of Upper Mustang into the Kali Gandaki valley.", altitude: 2720, distance: "18 km", accommodation: "Teahouse" },
      { day: 13, title: "Jomsom to Marpha", description: "Short trek through the windswept Kali Gandaki valley to the charming apple-brandy village of Marpha. Enjoy the famous apple pie.", altitude: 2670, distance: "7 km", accommodation: "Teahouse" },
      { day: 14, title: "Marpha to Ghasa", description: "Trek deeper into the Kali Gandaki gorge between the massive Annapurna and Dhaulagiri massifs. The vegetation becomes lusher.", altitude: 2010, distance: "18 km", accommodation: "Teahouse" },
      { day: 15, title: "Ghasa to Tatopani", description: "Descend through waterfalls and lush forest to the natural hot springs of Tatopani. Soak your tired muscles in the thermal pools.", altitude: 1190, distance: "16 km", accommodation: "Teahouse" },
      { day: 16, title: "Tatopani to Ghorepani", description: "A challenging ascent up stone steps through terraced fields and rhododendron forest to the ridge-top village of Ghorepani.", altitude: 2860, distance: "12 km", accommodation: "Teahouse" },
      { day: 17, title: "Ghorepani to Nayapul, drive to Pokhara", description: "Optional pre-dawn hike to Poon Hill for sunrise. Descend through forest to Nayapul and drive to lakeside Pokhara.", altitude: 820, distance: "14 km + drive", accommodation: "Hotel" },
      { day: 18, title: "Pokhara to Kathmandu", description: "Free morning by Phewa Lake. Fly or drive back to Kathmandu for a farewell dinner and certificate ceremony.", altitude: 1400, distance: "0 km (travel)", accommodation: "Hotel" },
    ],
  },
  {
    name: "Annapurna Base Camp Trek",
    slug: "annapurna-base-camp",
    region: "Annapurna",
    difficulty: "Moderate",
    duration: 10,
    maxAltitude: 4130,
    price: 900,
    shortDescription:
      "Trek into the heart of the Annapurna Sanctuary and stand in a natural amphitheater surrounded by towering 7,000m and 8,000m peaks.",
    description:
      "The Annapurna Base Camp Trek takes you into one of the most spectacular mountain amphitheaters on Earth. Over 10 days, you'll journey from the subtropical lowlands near Pokhara into the frozen heart of the Annapurna Sanctuary, a glacial basin encircled by a wall of giants including Annapurna I (8,091m), Machapuchare (6,993m), and Hiunchuli.\n\nThe approach follows the Modi Khola valley through Gurung villages, bamboo forests, and steep stone staircases carved into the hillside. The transition from lush greenery to glacial terrain happens remarkably fast, making every day feel like a new world.\n\nBase Camp itself sits at 4,130m in a vast natural colosseum. Sunrise here — when golden light creeps down the surrounding walls — is one of the most iconic moments in all of trekking.",
    highlights: [
      "Stand inside the Annapurna Sanctuary amphitheater at 4,130m",
      "Sunrise over Machapuchare (Fishtail Peak) and Annapurna I",
      "Trek through bamboo and rhododendron forests",
      "Experience warm Gurung hospitality in traditional villages",
      "Witness the dramatic transition from jungle to glacier",
    ],
    bestSeasons: ["March", "April", "May", "October", "November"],
    groupSizeMin: 2,
    groupSizeMax: 12,
    heroImageId: "1506905925346-21bda4d32df4",
    featured: true,
    itinerary: [
      { day: 1, title: "Drive Kathmandu to Pokhara", description: "Scenic drive or short flight to Pokhara, Nepal's lakeside city. Free time to explore the colorful Lakeside area.", altitude: 820, distance: "0 km (drive)", accommodation: "Hotel" },
      { day: 2, title: "Drive to Nayapul, trek to Tikhedhunga", description: "Drive to the trailhead at Nayapul and begin trekking through rice terraces and small villages along the Modi Khola.", altitude: 1540, distance: "7 km", accommodation: "Teahouse" },
      { day: 3, title: "Tikhedhunga to Ghorepani", description: "Climb the famous stone staircase of 3,300 steps through oak and rhododendron forest. Arrive at the ridge-top village with stunning views.", altitude: 2860, distance: "10 km", accommodation: "Teahouse" },
      { day: 4, title: "Poon Hill sunrise, trek to Tadapani", description: "Pre-dawn hike to Poon Hill (3,210m) for panoramic sunrise over Dhaulagiri and Annapurna. Continue through dense forest to Tadapani.", altitude: 2630, distance: "11 km", accommodation: "Teahouse" },
      { day: 5, title: "Tadapani to Chhomrong", description: "Descend through moss-draped forest, then climb to the large Gurung village of Chhomrong perched high above the Modi Khola.", altitude: 2170, distance: "9 km", accommodation: "Teahouse" },
      { day: 6, title: "Chhomrong to Deurali", description: "Descend steeply to the river, then climb through bamboo forest and past waterfalls into the narrowing Annapurna Sanctuary.", altitude: 3230, distance: "10 km", accommodation: "Teahouse" },
      { day: 7, title: "Deurali to Annapurna Base Camp", description: "Pass through Machapuchare Base Camp with its stunning Fishtail views. Continue to ABC as the sanctuary opens into a vast glacier basin.", altitude: 4130, distance: "9 km", accommodation: "Teahouse" },
      { day: 8, title: "Explore ABC, descend to Bamboo", description: "Watch sunrise paint the surrounding peaks gold. Spend the morning absorbing the views, then begin the descent through forest.", altitude: 2310, distance: "15 km", accommodation: "Teahouse" },
      { day: 9, title: "Bamboo to Jhinu Danda", description: "Continue descending through lush vegetation. Reach Jhinu and reward yourself with a soak in the riverside natural hot springs.", altitude: 1780, distance: "10 km", accommodation: "Teahouse" },
      { day: 10, title: "Jhinu to Nayapul, drive to Pokhara", description: "Final descent to the road head. Drive back to Pokhara for a celebratory meal overlooking Phewa Lake.", altitude: 820, distance: "8 km + drive", accommodation: "Hotel" },
    ],
  },
  {
    name: "Langtang Valley Trek",
    slug: "langtang-valley",
    region: "Langtang",
    difficulty: "Moderate",
    duration: 11,
    maxAltitude: 3870,
    price: 800,
    shortDescription:
      "Explore the closest Himalayan valley to Kathmandu, where Tamang culture, glacial scenery, and world-class cheese come together.",
    description:
      "The Langtang Valley Trek offers an incredible Himalayan experience just a day's drive from Kathmandu. Over 11 days, you'll travel through one of Nepal's most beautiful and culturally rich valleys, home to the Tamang people whose Tibetan-influenced traditions remain vibrant and welcoming.\n\nThe trail follows the Langtang Khola through dense forests alive with birdlife, past thundering waterfalls, and into wide alpine meadows backed by the glaciated peaks of Langtang Lirung (7,234m) and Ganesh Himal. The region was hit hard by the 2015 earthquake, and the resilient rebuilding of Langtang village is deeply moving to witness.\n\nA highlight is the side trip to Kyanjin Ri or Tserko Ri for extraordinary panoramic views. The valley is also famous for its yak cheese factory at Kyanjin Gompa — the highest cheese factory in the world.",
    highlights: [
      "Closest Himalayan trek to Kathmandu — no flights needed",
      "Visit Kyanjin Gompa and the world's highest cheese factory",
      "Hike Kyanjin Ri for 360° views of Langtang Lirung glacier",
      "Experience Tamang hospitality and Tibetan Buddhist culture",
      "Walk through pristine forests rich in red panda habitat",
    ],
    bestSeasons: ["March", "April", "May", "October", "November"],
    groupSizeMin: 2,
    groupSizeMax: 12,
    heroImageId: "1580655653885-65763b2597d0",
    featured: false,
    itinerary: [
      { day: 1, title: "Kathmandu to Syabrubesi", description: "Scenic drive along winding mountain roads through Trisuli valley to the trailhead village. Pass through Tamang settlements and terraced fields.", altitude: 1550, distance: "0 km (drive)", accommodation: "Teahouse" },
      { day: 2, title: "Syabrubesi to Lama Hotel", description: "Enter Langtang National Park and trek through dense forest of oak and rhododendron. The trail follows the Langtang Khola upstream.", altitude: 2380, distance: "11 km", accommodation: "Teahouse" },
      { day: 3, title: "Lama Hotel to Langtang Village", description: "Continue through forest into more open terrain. The valley widens and the first views of Langtang Lirung appear. Visit the rebuilt Langtang village.", altitude: 3430, distance: "12 km", accommodation: "Teahouse" },
      { day: 4, title: "Langtang Village to Kyanjin Gompa", description: "Trek through alpine meadows dotted with yak pastures. Arrive at Kyanjin Gompa with its ancient monastery and cheese factory.", altitude: 3870, distance: "7 km", accommodation: "Teahouse" },
      { day: 5, title: "Acclimatization day at Kyanjin Gompa", description: "Hike to Kyanjin Ri (4,773m) or Tserko Ri (5,033m) for extraordinary views. Visit the gompa and sample fresh yak cheese.", altitude: 3870, distance: "6 km", accommodation: "Teahouse" },
      { day: 6, title: "Kyanjin Gompa to Lama Hotel", description: "Retrace the route back down the valley enjoying different perspectives. The descent through forest is fast and pleasant.", altitude: 2380, distance: "19 km", accommodation: "Teahouse" },
      { day: 7, title: "Lama Hotel to Thulo Syabru", description: "Cross the river and climb to the Tamang village of Thulo Syabru, perched on a ridge with wonderful valley views.", altitude: 2230, distance: "10 km", accommodation: "Teahouse" },
      { day: 8, title: "Thulo Syabru to Shin Gompa", description: "Climb through dense rhododendron forest to a high ridge with views of the Ganesh Himal range. Visit the small monastery.", altitude: 3250, distance: "8 km", accommodation: "Teahouse" },
      { day: 9, title: "Shin Gompa to Gosaikunda", description: "Ascend through alpine terrain to the sacred Gosaikunda Lake (4,380m), an important Hindu and Buddhist pilgrimage site.", altitude: 4380, distance: "9 km", accommodation: "Teahouse" },
      { day: 10, title: "Gosaikunda to Dhunche", description: "Descend from the lake through forests back to the district headquarters of Dhunche. Long but rewarding descent day.", altitude: 1960, distance: "18 km", accommodation: "Teahouse" },
      { day: 11, title: "Dhunche to Kathmandu", description: "Drive back to Kathmandu through beautiful hill country. Arrive by afternoon with time to explore or rest.", altitude: 1400, distance: "0 km (drive)", accommodation: "Hotel" },
    ],
  },
  {
    name: "Manaslu Circuit Trek",
    slug: "manaslu-circuit",
    region: "Manaslu",
    difficulty: "Hard",
    duration: 16,
    maxAltitude: 5106,
    price: 1500,
    shortDescription:
      "Circle the world's eighth-highest peak on a remote, restricted-area trek that rivals the Annapurna Circuit with a fraction of the crowds.",
    description:
      "The Manaslu Circuit Trek is Nepal's best-kept trekking secret — a spectacular 16-day journey around Mount Manaslu (8,163m), the eighth-highest peak in the world. Requiring a special restricted-area permit, this trek sees far fewer trekkers than the Annapurna or Everest regions, offering a genuinely remote and unspoiled experience.\n\nThe trail follows the Budhi Gandaki gorge through dramatic narrows, past thundering waterfalls, and into increasingly Tibetan-influenced villages. Prayer wheels line the path, mani walls stretch for hundreds of meters, and ancient gompas cling to cliffsides. The cultural immersion is as powerful as the mountain scenery.\n\nThe Larkya La Pass (5,106m) is the trek's climactic crossing — a breathtaking snow-covered col with views of Manaslu's north face, Himlung, Cheo Himal, and Annapurna II. The descent into the Marsyangdi valley completes a loop of extraordinary variety.",
    highlights: [
      "Cross the Larkya La Pass at 5,106m with Manaslu north face views",
      "Trek through restricted-area villages with few other tourists",
      "Experience authentic Tibetan-Buddhist culture and monasteries",
      "Walk through the dramatic Budhi Gandaki gorge",
      "See Manaslu (8,163m), the world's eighth-highest mountain, up close",
      "Pass centuries-old mani walls and prayer flag forests",
    ],
    bestSeasons: ["March", "April", "May", "September", "October", "November"],
    groupSizeMin: 2,
    groupSizeMax: 12,
    heroImageId: "1486911278844-a81c5267e227",
    featured: false,
    itinerary: [
      { day: 1, title: "Kathmandu to Soti Khola", description: "Long drive from Kathmandu to the trailhead at Soti Khola. Pass through lush lowlands and subtropical valleys.", altitude: 730, distance: "0 km (drive)", accommodation: "Teahouse" },
      { day: 2, title: "Soti Khola to Machha Khola", description: "Trek along the Budhi Gandaki river through rice paddies and sal forest. Several river crossings on suspension bridges.", altitude: 870, distance: "14 km", accommodation: "Teahouse" },
      { day: 3, title: "Machha Khola to Jagat", description: "Continue through the narrowing gorge with dramatic cliff scenery. Hot springs near Tatopani offer a trailside soak.", altitude: 1340, distance: "13 km", accommodation: "Teahouse" },
      { day: 4, title: "Jagat to Deng", description: "Trek through a tight gorge section with towering walls. Cross to the west bank and enter more remote territory.", altitude: 1860, distance: "15 km", accommodation: "Teahouse" },
      { day: 5, title: "Deng to Namrung", description: "The landscape shifts to pine forests and Tibetan-style villages. Prayer flags and mani walls become frequent sights.", altitude: 2630, distance: "14 km", accommodation: "Teahouse" },
      { day: 6, title: "Namrung to Samagaon", description: "Magnificent views of Manaslu open up as you approach the major trading village of Samagaon beside a glacial lake.", altitude: 3530, distance: "13 km", accommodation: "Teahouse" },
      { day: 7, title: "Acclimatization day in Samagaon", description: "Explore the village, visit the ancient Pungyen Gompa, or hike to viewpoints for close-up views of Manaslu's massive south face.", altitude: 3530, distance: "5 km", accommodation: "Teahouse" },
      { day: 8, title: "Samagaon to Samdo", description: "Trek through high yak pastures and sparse vegetation to the last permanent settlement before the pass.", altitude: 3860, distance: "8 km", accommodation: "Teahouse" },
      { day: 9, title: "Acclimatization day in Samdo", description: "Hike toward the Tibetan border for views into the vast Tibetan Plateau. Rest and prepare for the pass crossing.", altitude: 3860, distance: "6 km", accommodation: "Teahouse" },
      { day: 10, title: "Samdo to Dharamsala (Larkya BC)", description: "Ascend to the basic stone lodge at Dharamsala, the high camp before Larkya La. Stunning sunset over the peaks.", altitude: 4460, distance: "7 km", accommodation: "Basic Lodge" },
      { day: 11, title: "Cross Larkya La Pass, descend to Bimthang", description: "Pre-dawn start for the pass crossing at 5,106m. Extraordinary views of Manaslu's north face, then a long steep descent to Bimthang.", altitude: 3720, distance: "18 km", accommodation: "Teahouse" },
      { day: 12, title: "Bimthang to Dharapani", description: "Descend through rhododendron forests and alpine meadows back to the treeline. Join the Annapurna Circuit trail at Dharapani.", altitude: 1860, distance: "20 km", accommodation: "Teahouse" },
      { day: 13, title: "Dharapani to Jagat (Marsyangdi)", description: "Trek along the Marsyangdi valley through traditional villages and terraced hillsides. Comfortable lower-altitude walking.", altitude: 1300, distance: "16 km", accommodation: "Teahouse" },
      { day: 14, title: "Jagat to Besisahar", description: "Final day on the trail following the river downstream to the roadhead town of Besisahar.", altitude: 760, distance: "14 km", accommodation: "Teahouse" },
      { day: 15, title: "Besisahar to Kathmandu", description: "Drive back to Kathmandu through the scenic Prithvi Highway along the Trisuli River. Arrive by evening.", altitude: 1400, distance: "0 km (drive)", accommodation: "Hotel" },
      { day: 16, title: "Departure day", description: "Transfer to the airport or free time in Kathmandu for sightseeing and souvenir shopping.", altitude: 1400, distance: "0 km", accommodation: "Hotel" },
    ],
  },
  {
    name: "Mardi Himal Trek",
    slug: "mardi-himal",
    region: "Annapurna",
    difficulty: "Easy",
    duration: 7,
    maxAltitude: 4500,
    price: 650,
    shortDescription:
      "A hidden gem off-the-beaten-path trek with stunning close-up views of Machapuchare and Mardi Himal — perfect for adventurers with limited time.",
    description:
      "The Mardi Himal Trek is one of Nepal's newest and most exciting trekking routes, offering spectacular Himalayan views without the crowds of more established trails. In just 7 days, you'll climb from lush rhododendron forests to a dramatic high camp perched on a ridge with Machapuchare's south face filling the sky.\n\nUnlike the well-trodden ABC trail, Mardi Himal follows a narrow ridge that climbs steeply through dense forest before emerging above the treeline into a world of rock, ice, and panoramic mountain views. The trail was only officially opened in 2012, and teahouses are simple but welcoming.\n\nThe viewpoint at High Camp is genuinely breathtaking — you're face to face with Machapuchare (Fishtail), with Annapurna South, Hiunchuli, and Mardi Himal creating a wall of snow-capped peaks. It's an extraordinary reward for a relatively short trek.",
    highlights: [
      "Close-up views of Machapuchare (Fishtail) from the ridge camp",
      "Off-the-beaten-path with far fewer trekkers",
      "Walk along a dramatic knife-edge ridge above the clouds",
      "Beautiful rhododendron forests (stunning in spring)",
      "Perfect short trek for those with limited time",
    ],
    bestSeasons: ["March", "April", "May", "October", "November", "December"],
    groupSizeMin: 2,
    groupSizeMax: 10,
    heroImageId: "1469521669194-babb45599def",
    featured: true,
    itinerary: [
      { day: 1, title: "Drive Kathmandu to Pokhara", description: "Scenic drive or short flight to the lakeside city of Pokhara. Free time to explore and prepare for the trek.", altitude: 820, distance: "0 km (drive)", accommodation: "Hotel" },
      { day: 2, title: "Drive to Kande, trek to Forest Camp", description: "Short drive to Kande and begin trekking up through terraced farms and into dense rhododendron forest.", altitude: 2520, distance: "7 km", accommodation: "Teahouse" },
      { day: 3, title: "Forest Camp to Low Camp", description: "Continue climbing through beautiful moss-draped forest. Break through the treeline to Low Camp with first mountain views.", altitude: 2990, distance: "5 km", accommodation: "Teahouse" },
      { day: 4, title: "Low Camp to High Camp", description: "Ascend along the increasingly dramatic ridge. Views open up spectacularly as you reach the exposed High Camp beneath Mardi Himal.", altitude: 3580, distance: "6 km", accommodation: "Teahouse" },
      { day: 5, title: "High Camp to Upper Viewpoint and back", description: "Early morning hike to the upper viewpoint (4,500m) for extraordinary sunrise views of Machapuchare, Annapurna South, and the surrounding peaks. Return to High Camp.", altitude: 3580, distance: "6 km", accommodation: "Teahouse" },
      { day: 6, title: "High Camp to Siding Village", description: "Descend the ridge through forest on an alternative route to the Gurung village of Siding. Enjoy village hospitality and views.", altitude: 1700, distance: "12 km", accommodation: "Teahouse" },
      { day: 7, title: "Siding to Pokhara", description: "Trek down to the road and drive back to Pokhara. Celebrate with a lakeside dinner and views of the peaks you just trekked beneath.", altitude: 820, distance: "5 km + drive", accommodation: "Hotel" },
    ],
  },
  {
    name: "Ghorepani Poon Hill Trek",
    slug: "ghorepani-poon-hill",
    region: "Annapurna",
    difficulty: "Easy",
    duration: 5,
    maxAltitude: 3210,
    price: 500,
    shortDescription:
      "The perfect short Himalayan trek — climb to Poon Hill for one of Nepal's most iconic sunrises over Dhaulagiri and the Annapurna range.",
    description:
      "The Ghorepani Poon Hill Trek is Nepal's most popular short trek, and for good reason. In just 5 days, you'll experience the full magic of the Himalayas — from lush rhododendron forests ablaze with spring blooms to one of the most iconic sunrise viewpoints in all of Asia.\n\nThe trek follows well-maintained stone staircases through beautiful Magar and Gurung villages, where warm hospitality and delicious dal bhat fuel your journey. The forests are some of Nepal's finest, with ancient rhododendrons forming cathedral-like canopies overhead — in March and April, they explode in reds, pinks, and whites.\n\nThe highlight is the pre-dawn climb to Poon Hill (3,210m), where you watch the sun rise over an unbroken wall of Himalayan giants — Dhaulagiri (8,167m), Annapurna I (8,091m), Machapuchare, and dozens more peaks glowing in alpenglow. It's a moment that defines why people come to Nepal.",
    highlights: [
      "Iconic sunrise from Poon Hill over Dhaulagiri and Annapurna",
      "Walk through Nepal's finest rhododendron forests",
      "Stay in charming Gurung and Magar villages",
      "Perfect for beginners and families — no extreme altitude",
      "Combine with Annapurna Base Camp for a longer adventure",
    ],
    bestSeasons: ["March", "April", "May", "October", "November", "December"],
    groupSizeMin: 2,
    groupSizeMax: 15,
    heroImageId: "1580655653885-65763b2597d0",
    featured: true,
    itinerary: [
      { day: 1, title: "Drive to Nayapul, trek to Tikhedhunga", description: "Drive from Pokhara to the trailhead at Nayapul. Trek through rice terraces and Magar villages along the Bhurungdi Khola.", altitude: 1540, distance: "7 km", accommodation: "Teahouse" },
      { day: 2, title: "Tikhedhunga to Ghorepani", description: "Climb the famous 3,300 stone steps through oak and rhododendron forest. The steep ascent rewards with increasingly grand views.", altitude: 2860, distance: "10 km", accommodation: "Teahouse" },
      { day: 3, title: "Poon Hill sunrise, trek to Tadapani", description: "Wake at 4:30am to climb Poon Hill (3,210m) for the legendary sunrise. Return for breakfast, then trek through pristine forest to Tadapani.", altitude: 2630, distance: "11 km", accommodation: "Teahouse" },
      { day: 4, title: "Tadapani to Ghandruk", description: "Descend through forest to the showcase Gurung village of Ghandruk, with its stone houses, museum, and magnificent Annapurna views.", altitude: 1940, distance: "8 km", accommodation: "Teahouse" },
      { day: 5, title: "Ghandruk to Nayapul, drive to Pokhara", description: "Final descent through terraced fields and villages to Nayapul. Drive back to Pokhara for a farewell lunch by the lake.", altitude: 820, distance: "10 km + drive", accommodation: "Hotel" },
    ],
  },
  {
    name: "Upper Mustang Trek",
    slug: "upper-mustang",
    region: "Mustang",
    difficulty: "Moderate",
    duration: 14,
    maxAltitude: 3800,
    price: 2200,
    shortDescription:
      "Journey into the forbidden kingdom of Lo Manthang, a hidden Tibetan enclave of ancient monasteries, cave cities, and dramatic desert landscapes.",
    description:
      "The Upper Mustang Trek is a journey into another world — the ancient forbidden kingdom of Lo, which was only opened to trekkers in 1992. This 14-day adventure takes you beyond the rain shadow of the Himalayas into a stark, stunning landscape of eroded canyons, red and ochre cliffs, and wind-carved formations that feel more like Utah than Nepal.\n\nThe cultural experience is extraordinary. Lo Manthang, the walled capital, is a living medieval city with four monasteries, a royal palace, and a way of life that has changed little in centuries. The people are ethnically Tibetan, and their Buddhist traditions, festivals, and art are among the best-preserved in the Himalayan region.\n\nThis is a restricted-area trek requiring a special permit (USD 500, included in the price), which keeps numbers low and the experience exclusive. The wind-scoured landscape, ancient cave dwellings, and sky-burial sites create an atmosphere unlike anything else in Nepal.",
    highlights: [
      "Explore the walled city of Lo Manthang — Nepal's hidden kingdom",
      "Discover 1,000-year-old cave monasteries with ancient murals",
      "Trek through dramatic red desert canyons and eroded formations",
      "Experience authentic Tibetan Buddhist culture and ceremonies",
      "Visit the ancient sky caves — some of the world's greatest archaeological mysteries",
      "Restricted-area permit keeps the experience uncrowded and authentic",
    ],
    bestSeasons: ["March", "April", "May", "June", "September", "October"],
    groupSizeMin: 2,
    groupSizeMax: 10,
    heroImageId: "1545652985-5edd365b12eb",
    featured: false,
    itinerary: [
      { day: 1, title: "Fly Kathmandu to Pokhara, then to Jomsom", description: "Two scenic flights bring you to the windy airstrip at Jomsom in the Kali Gandaki valley. Explore the town and acclimatize.", altitude: 2720, distance: "0 km (flights)", accommodation: "Teahouse" },
      { day: 2, title: "Jomsom to Kagbeni", description: "Short trek along the Kali Gandaki to the medieval village of Kagbeni, the gateway to Upper Mustang. Visit the ancient monastery.", altitude: 2810, distance: "10 km", accommodation: "Teahouse" },
      { day: 3, title: "Kagbeni to Chele", description: "Enter the restricted zone and trek into a landscape of red cliffs and eroded canyons. Cross the dramatic Kali Gandaki gorge.", altitude: 3050, distance: "12 km", accommodation: "Teahouse" },
      { day: 4, title: "Chele to Syangboche", description: "Climb over two passes through stark desert scenery. Pass through whitewashed villages clinging to cliffsides.", altitude: 3475, distance: "14 km", accommodation: "Teahouse" },
      { day: 5, title: "Syangboche to Ghami", description: "Trek past the longest mani wall in Nepal and through barley fields irrigated by ancient channels.", altitude: 3520, distance: "13 km", accommodation: "Teahouse" },
      { day: 6, title: "Ghami to Tsarang", description: "Cross a dramatic canyon and visit the enormous Tsarang monastery with its collection of ancient Tibetan manuscripts and thangkas.", altitude: 3560, distance: "11 km", accommodation: "Teahouse" },
      { day: 7, title: "Tsarang to Lo Manthang", description: "The climactic arrival at the walled capital. Enter through the ancient gate into a compact city of monasteries, the royal palace, and traditional mud-brick houses.", altitude: 3800, distance: "10 km", accommodation: "Teahouse" },
      { day: 8, title: "Explore Lo Manthang", description: "Full day exploring the four monasteries, royal palace, and local artisans. Visit the restored cave monastery of Jhong.", altitude: 3800, distance: "5 km", accommodation: "Teahouse" },
      { day: 9, title: "Lo Manthang to Yara (via Ghar Gompa)", description: "Take the alternative return route via the ancient Ghar Gompa cave monastery. Descend to the village of Yara.", altitude: 3650, distance: "14 km", accommodation: "Teahouse" },
      { day: 10, title: "Yara to Tangbe", description: "Explore the famous sky caves and dramatic erosion formations near Luri Gompa. Trek through orchards and wind-carved landscapes.", altitude: 3060, distance: "12 km", accommodation: "Teahouse" },
      { day: 11, title: "Tangbe to Chhusang", description: "Rejoin the main trail and descend through the colorful village of Tetang. The canyon walls display layers of geological history.", altitude: 2980, distance: "11 km", accommodation: "Teahouse" },
      { day: 12, title: "Chhusang to Kagbeni", description: "Return to the gateway village of Kagbeni. Last chance to explore the atmospheric lanes and monastery.", altitude: 2810, distance: "9 km", accommodation: "Teahouse" },
      { day: 13, title: "Kagbeni to Jomsom", description: "Trek back along the Kali Gandaki with tailwinds to Jomsom. Celebrate the trek with a farewell dinner.", altitude: 2720, distance: "10 km", accommodation: "Teahouse" },
      { day: 14, title: "Fly Jomsom to Pokhara to Kathmandu", description: "Morning flight to Pokhara, connecting to Kathmandu. Transfer to your hotel with memories of the forbidden kingdom.", altitude: 1400, distance: "0 km (flights)", accommodation: "Hotel" },
    ],
  },
  {
    name: "Kanchenjunga Base Camp Trek",
    slug: "kanchenjunga-base-camp",
    region: "Kanchenjunga",
    difficulty: "Extreme",
    duration: 20,
    maxAltitude: 5143,
    price: 2500,
    shortDescription:
      "Venture to the base of the world's third-highest mountain in Nepal's wildest and most remote trekking region — a true expedition-style adventure.",
    description:
      "The Kanchenjunga Base Camp Trek is the ultimate adventure for experienced trekkers seeking genuine remoteness and raw, unspoiled wilderness. This 20-day expedition takes you to the foot of Kanchenjunga (8,586m), the third-highest mountain in the world, through some of the most isolated and biodiverse terrain in the Himalayas.\n\nStarting from the lowland town of Taplejung in far-eastern Nepal, the trail passes through dense tropical forests, crossing raging rivers and climbing through bamboo groves into alpine meadows and glacial valleys. The region is home to snow leopards, red pandas, and Himalayan black bears, though sightings require extraordinary luck.\n\nThe trek visits both the north and south base camps, offering different perspectives of Kanchenjunga's massive bulk. The north base camp at Pangpema (5,143m) is one of the most spectacular viewpoints in the Himalayas — a vast amphitheater of ice-fluted walls and hanging glaciers. This is a restricted-area trek with few teahouses, making it a true wilderness experience.",
    highlights: [
      "Stand at Pangpema Base Camp (5,143m) beneath the world's third-highest peak",
      "Trek through untouched wilderness with virtually no other trekkers",
      "Experience extraordinary biodiversity from jungle to glacier",
      "Visit both north and south Kanchenjunga base camps",
      "Restricted-area permit ensures a genuine wilderness experience",
      "Cross high passes with views into Sikkim and Tibet",
    ],
    bestSeasons: ["March", "April", "May", "October", "November"],
    groupSizeMin: 2,
    groupSizeMax: 10,
    heroImageId: "1494500764479-0c8f2919a3d8",
    featured: false,
    itinerary: [
      { day: 1, title: "Fly Kathmandu to Bhadrapur, drive to Taplejung", description: "Fly to eastern Nepal and drive through tea gardens and rice terraces to the trailhead town of Taplejung.", altitude: 1820, distance: "0 km (travel)", accommodation: "Teahouse" },
      { day: 2, title: "Taplejung to Chirwa", description: "Descend from Taplejung and follow the Tamur River through subtropical forest and Limbu villages.", altitude: 1270, distance: "15 km", accommodation: "Teahouse" },
      { day: 3, title: "Chirwa to Sukathum", description: "Continue along the river valley through dense vegetation. Cross several tributaries and pass small settlements.", altitude: 1576, distance: "12 km", accommodation: "Teahouse" },
      { day: 4, title: "Sukathum to Amjilosa", description: "Steep climb through bamboo forests. The valley narrows and the trail becomes more challenging.", altitude: 2308, distance: "10 km", accommodation: "Teahouse" },
      { day: 5, title: "Amjilosa to Gyabla", description: "Continue ascending through rhododendron forests with increasing mountain views. Enter more Tibetan-influenced territory.", altitude: 2730, distance: "9 km", accommodation: "Teahouse" },
      { day: 6, title: "Gyabla to Ghunsa", description: "Arrive at the major settlement of Ghunsa, a Tibetan village with a gompa and prayer wheels. Acclimatize and explore.", altitude: 3595, distance: "11 km", accommodation: "Teahouse" },
      { day: 7, title: "Acclimatization day in Ghunsa", description: "Rest day in this charming village. Explore the monastery, interact with local Tibetan families, and prepare for higher altitude.", altitude: 3595, distance: "4 km", accommodation: "Teahouse" },
      { day: 8, title: "Ghunsa to Khambachen", description: "Trek through high alpine terrain with yak pastures and dramatic views of Jannu (7,710m). The landscape grows increasingly wild.", altitude: 4050, distance: "12 km", accommodation: "Teahouse" },
      { day: 9, title: "Acclimatization day in Khambachen", description: "Hike to viewpoints for stunning views of Jannu and the surrounding peaks. Rest and hydrate for the final push.", altitude: 4050, distance: "5 km", accommodation: "Teahouse" },
      { day: 10, title: "Khambachen to Lhonak", description: "Enter the glacial zone with stark moraines and frozen ponds. The vegetation disappears as you approach the high camp.", altitude: 4780, distance: "10 km", accommodation: "Camping" },
      { day: 11, title: "Lhonak to Pangpema Base Camp and back", description: "The climactic day — trek to Pangpema North Base Camp (5,143m) in a vast amphitheater beneath Kanchenjunga's north face. Return to Lhonak.", altitude: 4780, distance: "14 km", accommodation: "Camping" },
      { day: 12, title: "Lhonak to Ghunsa", description: "Long descent retracing the route back to Ghunsa. Enjoy the warmer air and hot meals in the village.", altitude: 3595, distance: "22 km", accommodation: "Teahouse" },
      { day: 13, title: "Ghunsa to Sele Le", description: "Climb out of the valley over the Sele La Pass connecting the north and south approaches to Kanchenjunga.", altitude: 4290, distance: "12 km", accommodation: "Camping" },
      { day: 14, title: "Sele Le to Tseram", description: "Cross the Mirgin La and descend to the south side. Trek through beautiful high-altitude meadows and rhododendron forests.", altitude: 3870, distance: "14 km", accommodation: "Teahouse" },
      { day: 15, title: "Tseram to Ramche", description: "Trek deeper into the Yalung valley toward the south face of Kanchenjunga. Mountain views become increasingly dramatic.", altitude: 4360, distance: "8 km", accommodation: "Camping" },
      { day: 16, title: "Ramche to Oktang (South BC) and back to Tseram", description: "Visit the south base camp viewpoint at Oktang with views of the Yalung Glacier. Return to Tseram for the night.", altitude: 3870, distance: "16 km", accommodation: "Teahouse" },
      { day: 17, title: "Tseram to Tortong", description: "Descend through forests and past waterfalls. The trail drops steadily back into warmer, greener terrain.", altitude: 2995, distance: "14 km", accommodation: "Teahouse" },
      { day: 18, title: "Tortong to Yamphudin", description: "Continue descending through Limbu villages and farmland. Enjoy the hospitality of this remote community.", altitude: 2080, distance: "12 km", accommodation: "Teahouse" },
      { day: 19, title: "Yamphudin to Taplejung", description: "Final trekking day with a long descent and then re-ascent to the district center of Taplejung.", altitude: 1820, distance: "18 km", accommodation: "Teahouse" },
      { day: 20, title: "Fly to Kathmandu", description: "Drive to Suketar airstrip and fly back to Kathmandu. Farewell dinner and certificate ceremony.", altitude: 1400, distance: "0 km (travel)", accommodation: "Hotel" },
    ],
  },
  {
    name: "Gosaikunda Lake Trek",
    slug: "gosaikunda-lake",
    region: "Langtang",
    difficulty: "Moderate",
    duration: 7,
    maxAltitude: 4380,
    price: 700,
    shortDescription:
      "A spiritual journey to sacred alpine lakes nestled at 4,380m, revered by Hindu and Buddhist pilgrims and surrounded by breathtaking mountain scenery.",
    description:
      "The Gosaikunda Lake Trek is a beautiful 7-day journey to one of Nepal's most sacred pilgrimage sites — a chain of alpine lakes at over 4,000 meters in the Langtang National Park. The main lake, Gosaikunda, is believed by Hindus to have been created by Lord Shiva's trident, and thousands of pilgrims visit during the annual Janai Purnima festival.\n\nThe trek begins from Dhunche and climbs steadily through dense forests of oak, pine, and rhododendron, passing through Tamang villages with their distinctive stone houses and Buddhist prayer flags. Above the treeline, the landscape transforms into alpine meadows and rocky terrain, with increasingly spectacular mountain views.\n\nAt 4,380 meters, Gosaikunda is a pristine glacial lake surrounded by rocky peaks, with a large boulder in the center said to be a shrine to Shiva. The clarity of the water, the silence of the high altitude, and the spiritual significance of the place create a profoundly moving experience.",
    highlights: [
      "Visit the sacred Gosaikunda Lake at 4,380m",
      "Trek through pristine rhododendron and pine forests",
      "Experience Tamang culture and Buddhist monasteries",
      "Panoramic views of Langtang, Ganesh, and Manaslu ranges",
      "Combine with Langtang Valley for a longer adventure",
    ],
    bestSeasons: ["March", "April", "May", "September", "October", "November"],
    groupSizeMin: 2,
    groupSizeMax: 12,
    heroImageId: "1571401835393-8c5f35328320",
    featured: false,
    itinerary: [
      { day: 1, title: "Kathmandu to Dhunche", description: "Drive through the scenic hills north of Kathmandu to the gateway town of Dhunche. Enter Langtang National Park.", altitude: 1960, distance: "0 km (drive)", accommodation: "Teahouse" },
      { day: 2, title: "Dhunche to Sing Gompa", description: "Climb through terraced fields and dense forest to the ridgetop settlement of Sing Gompa, home to a cheese factory and small monastery.", altitude: 3250, distance: "8 km", accommodation: "Teahouse" },
      { day: 3, title: "Sing Gompa to Gosaikunda", description: "Ascend above the treeline through alpine meadows with expanding mountain views. Arrive at the sacred lake by afternoon.", altitude: 4380, distance: "9 km", accommodation: "Teahouse" },
      { day: 4, title: "Explore Gosaikunda Lakes", description: "Spend the day exploring the chain of sacred lakes. Hike to viewpoints for panoramic views of the Langtang and Ganesh Himal ranges.", altitude: 4380, distance: "6 km", accommodation: "Teahouse" },
      { day: 5, title: "Gosaikunda to Ghopte", description: "Trek along the ridge past several more lakes with extraordinary views. Descend to the small settlement of Ghopte.", altitude: 3440, distance: "10 km", accommodation: "Teahouse" },
      { day: 6, title: "Ghopte to Kutumsang", description: "Descend through rhododendron forests back into warmer terrain. Arrive at the village of Kutumsang with views back to the high peaks.", altitude: 2470, distance: "14 km", accommodation: "Teahouse" },
      { day: 7, title: "Kutumsang to Chisapani, drive to Kathmandu", description: "Final trek to Chisapani with its panoramic Himalayan views from Everest to Annapurna. Drive back to Kathmandu.", altitude: 1400, distance: "10 km + drive", accommodation: "Hotel" },
    ],
  },
];

// Generate departure dates for each trek (2026, March-December)
function generateDepartures(
  trekSlug: string,
  duration: number
): { date: Date; availableSpots: number; status: string }[] {
  const departures: { date: Date; availableSpots: number; status: string }[] = [];
  const months = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; // March(2) to December(11), 0-indexed

  // Popular treks get more departures
  const popular = [
    "everest-base-camp",
    "annapurna-circuit",
    "annapurna-base-camp",
    "ghorepani-poon-hill",
    "mardi-himal",
  ];
  const isPopular = popular.includes(trekSlug);

  for (const month of months) {
    // Best seasons get more departure dates
    const isBestSeason = [2, 3, 4, 9, 10].includes(month); // Mar, Apr, May, Oct, Nov
    const datesPerMonth = isBestSeason ? (isPopular ? 3 : 2) : isPopular ? 1 : 0;

    const daySpacing = Math.floor(28 / (datesPerMonth + 1));
    for (let i = 0; i < datesPerMonth; i++) {
      const day = Math.min((i + 1) * daySpacing, 28);
      departures.push({
        date: new Date(2026, month, day),
        availableSpots: Math.floor(Math.random() * 8) + 6,
        status: "open",
      });
    }
  }

  return departures;
}

async function main() {
  console.log("🌄 Seeding Himalayan Utopia database...\n");

  // Clear existing data
  await prisma.review.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.itinerary.deleteMany();
  await prisma.departureDate.deleteMany();
  await prisma.trek.deleteMany();
  await prisma.user.deleteMany();

  console.log("Cleared existing data.\n");

  // Create sample users for reviews
  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: "Sarah Johnson",
        email: "sarah@example.com",
        passwordHash: "$2a$10$placeholder_hash_sarah",
        nationality: "USA",
      },
    }),
    prisma.user.create({
      data: {
        name: "Marcus Weber",
        email: "marcus@example.com",
        passwordHash: "$2a$10$placeholder_hash_marcus",
        nationality: "Germany",
      },
    }),
    prisma.user.create({
      data: {
        name: "Yuki Tanaka",
        email: "yuki@example.com",
        passwordHash: "$2a$10$placeholder_hash_yuki",
        nationality: "Japan",
      },
    }),
  ]);

  console.log(`Created ${users.length} sample users.\n`);

  // Create treks
  for (const trek of treks) {
    const gallery = pickGallery(trek.heroImageId, 4);

    const created = await prisma.trek.create({
      data: {
        name: trek.name,
        slug: trek.slug,
        region: trek.region,
        difficulty: trek.difficulty,
        duration: trek.duration,
        maxAltitude: trek.maxAltitude,
        price: trek.price,
        shortDescription: trek.shortDescription,
        description: trek.description,
        highlights: JSON.stringify(trek.highlights),
        bestSeasons: JSON.stringify(trek.bestSeasons),
        groupSizeMin: trek.groupSizeMin,
        groupSizeMax: trek.groupSizeMax,
        heroImage: unsplash(trek.heroImageId),
        images: JSON.stringify(gallery),
        featured: trek.featured,
        itinerary: {
          create: trek.itinerary.map((day) => ({
            day: day.day,
            title: day.title,
            description: day.description,
            altitude: day.altitude,
            distance: day.distance,
            accommodation: day.accommodation,
          })),
        },
        departureDates: {
          create: generateDepartures(trek.slug, trek.duration),
        },
      },
    });

    console.log(`  ✅ ${trek.name} (${trek.itinerary.length} days, ${trek.difficulty})`);
  }

  // Add reviews for featured treks
  const featuredTreks = await prisma.trek.findMany({
    where: { featured: true },
  });

  const reviewData: {
    trekSlug: string;
    reviews: { userId: number; rating: number; comment: string }[];
  }[] = [
    {
      trekSlug: "everest-base-camp",
      reviews: [
        {
          userId: 0,
          rating: 5,
          comment:
            "An absolutely life-changing experience. Standing at Base Camp with the Khumbu Icefall towering above was the most emotional moment of my life. Our guide was incredibly knowledgeable about Sherpa culture and made sure we acclimatized properly. The sunrise from Kala Patthar alone is worth the journey.",
        },
        {
          userId: 1,
          rating: 5,
          comment:
            "Physically demanding but so rewarding. The teahouses were comfortable, the food was surprisingly good, and the views just kept getting better each day. The acclimatization day in Namche was perfect for exploring. I would do this trek again in a heartbeat.",
        },
        {
          userId: 2,
          rating: 4,
          comment:
            "Incredible trek with stunning scenery at every turn. The only reason for 4 stars instead of 5 is the crowds on the trail during peak season. I would recommend going in late October or November for fewer people. The Tengboche monastery visit was a spiritual highlight.",
        },
      ],
    },
    {
      trekSlug: "annapurna-base-camp",
      reviews: [
        {
          userId: 0,
          rating: 5,
          comment:
            "The Annapurna Sanctuary is like walking into a cathedral of mountains. Waking up at ABC surrounded by 8,000m peaks on all sides was surreal. The hot springs at Jhinu were the perfect way to end the trek. Highly recommended for anyone wanting a challenging but achievable Himalayan experience.",
        },
        {
          userId: 2,
          rating: 5,
          comment:
            "Perfect trek for intermediate trekkers. Not too long, not too easy. The variety of landscapes from bamboo forest to glacial moraine is incredible. The Gurung villages are charming and the hospitality is genuine. My favorite trek in Nepal so far.",
        },
      ],
    },
    {
      trekSlug: "mardi-himal",
      reviews: [
        {
          userId: 1,
          rating: 5,
          comment:
            "What a hidden gem! We barely saw any other trekkers for the entire trip. The ridge walk above the clouds with Machapuchare right in front of us was absolutely magical. Perfect for those who want dramatic mountain views without a long commitment.",
        },
        {
          userId: 0,
          rating: 4,
          comment:
            "Great short trek with amazing views. The teahouses at High Camp are basic but the view more than makes up for it. The forest section on day 2 is beautiful, especially during rhododendron season. Would have loved one more day to explore the upper viewpoint area.",
        },
      ],
    },
    {
      trekSlug: "ghorepani-poon-hill",
      reviews: [
        {
          userId: 2,
          rating: 5,
          comment:
            "The perfect introduction to trekking in Nepal. Poon Hill sunrise was everything I dreamed of — the whole Himalayan range lit up in gold. The rhododendron forests in March were spectacular, and the Gurung village of Ghandruk was a cultural highlight. Easy enough for beginners but still feels like a real adventure.",
        },
        {
          userId: 1,
          rating: 4,
          comment:
            "Great trek for beginners. The stone steps on day 2 are tough on the knees but the views from Ghorepani make it worthwhile. The teahouses are some of the best in Nepal. Would have preferred an extra day to explore Ghandruk more. Still, an incredible 5-day experience.",
        },
        {
          userId: 0,
          rating: 5,
          comment:
            "I have done this trek three times now and it never gets old. Each season brings something different — spring for rhododendrons, autumn for crystal-clear views. The sunrise at Poon Hill is one of those moments that stays with you forever. Cannot recommend it enough.",
        },
      ],
    },
  ];

  for (const { trekSlug, reviews } of reviewData) {
    const trek = featuredTreks.find((t) => t.slug === trekSlug);
    if (!trek) continue;

    let totalRating = 0;
    for (const review of reviews) {
      await prisma.review.create({
        data: {
          trekId: trek.id,
          userId: users[review.userId].id,
          rating: review.rating,
          comment: review.comment,
        },
      });
      totalRating += review.rating;
    }

    // Update trek rating and review count
    await prisma.trek.update({
      where: { id: trek.id },
      data: {
        rating: totalRating / reviews.length,
        reviewCount: reviews.length,
      },
    });

    console.log(`  📝 Added ${reviews.length} reviews for ${trek.name}`);
  }

  // Summary
  const trekCount = await prisma.trek.count();
  const itineraryCount = await prisma.itinerary.count();
  const departureCount = await prisma.departureDate.count();
  const reviewCount = await prisma.review.count();

  console.log("\n🏔️  Seeding complete!");
  console.log(`   ${trekCount} treks`);
  console.log(`   ${itineraryCount} itinerary days`);
  console.log(`   ${departureCount} departure dates`);
  console.log(`   ${reviewCount} reviews`);
  console.log(`   ${users.length} users`);
}

main()
  .catch((e) => {
    console.error("Seeding error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
