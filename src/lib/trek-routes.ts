/**
 * Real GPS coordinates for each trek's daily waypoints.
 * Used by the animated trek map component.
 */

export interface TrekWaypoint {
  day: number;
  name: string;
  lat: number;
  lng: number;
  altitude: number; // meters
}

export interface TrekRoute {
  slug: string;
  center: [number, number];
  zoom: number;
  waypoints: TrekWaypoint[];
}

export const trekRoutes: Record<string, TrekRoute> = {
  "everest-base-camp": {
    slug: "everest-base-camp",
    center: [27.88, 86.83],
    zoom: 11,
    waypoints: [
      { day: 1, name: "Kathmandu", lat: 27.7172, lng: 85.324, altitude: 1400 },
      { day: 2, name: "Lukla → Phakding", lat: 27.687, lng: 86.7298, altitude: 2610 },
      { day: 3, name: "Namche Bazaar", lat: 27.8069, lng: 86.7141, altitude: 3440 },
      { day: 4, name: "Namche (Acclimatization)", lat: 27.8069, lng: 86.7141, altitude: 3440 },
      { day: 5, name: "Tengboche", lat: 27.8367, lng: 86.7641, altitude: 3860 },
      { day: 6, name: "Dingboche", lat: 27.8955, lng: 86.832, altitude: 4410 },
      { day: 7, name: "Dingboche (Acclimatization)", lat: 27.8955, lng: 86.832, altitude: 4410 },
      { day: 8, name: "Lobuche", lat: 27.9493, lng: 86.8116, altitude: 4940 },
      { day: 9, name: "Gorak Shep", lat: 27.9805, lng: 86.829, altitude: 5170 },
      { day: 10, name: "Everest Base Camp", lat: 28.0025, lng: 86.8528, altitude: 5364 },
      { day: 11, name: "Kala Patthar → Pheriche", lat: 27.8951, lng: 86.8199, altitude: 4280 },
      { day: 12, name: "Namche Bazaar", lat: 27.8069, lng: 86.7141, altitude: 3440 },
      { day: 13, name: "Lukla", lat: 27.687, lng: 86.7298, altitude: 2840 },
      { day: 14, name: "Kathmandu", lat: 27.7172, lng: 85.324, altitude: 1400 },
    ],
  },
  "annapurna-circuit": {
    slug: "annapurna-circuit",
    center: [28.65, 84.2],
    zoom: 10,
    waypoints: [
      { day: 1, name: "Besisahar", lat: 28.2353, lng: 84.3756, altitude: 760 },
      { day: 2, name: "Bahundanda", lat: 28.3335, lng: 84.3972, altitude: 1310 },
      { day: 3, name: "Chamje", lat: 28.3913, lng: 84.3874, altitude: 1410 },
      { day: 4, name: "Dharapani", lat: 28.4699, lng: 84.4284, altitude: 1860 },
      { day: 5, name: "Chame", lat: 28.5507, lng: 84.2349, altitude: 2670 },
      { day: 6, name: "Upper Pisang", lat: 28.6277, lng: 84.1884, altitude: 3300 },
      { day: 7, name: "Manang", lat: 28.6667, lng: 84.0167, altitude: 3540 },
      { day: 8, name: "Manang (Acclimatization)", lat: 28.6667, lng: 84.0167, altitude: 3540 },
      { day: 9, name: "Yak Kharka", lat: 28.7067, lng: 83.9525, altitude: 4018 },
      { day: 10, name: "Thorong Phedi", lat: 28.7545, lng: 83.9256, altitude: 4525 },
      { day: 11, name: "Thorong La → Muktinath", lat: 28.8175, lng: 83.8692, altitude: 3800 },
      { day: 12, name: "Jomsom", lat: 28.7806, lng: 83.729, altitude: 2720 },
      { day: 13, name: "Marpha", lat: 28.7543, lng: 83.6829, altitude: 2670 },
      { day: 14, name: "Ghasa", lat: 28.6175, lng: 83.5483, altitude: 2010 },
      { day: 15, name: "Tatopani", lat: 28.4937, lng: 83.4969, altitude: 1190 },
      { day: 16, name: "Ghorepani", lat: 28.3965, lng: 83.4998, altitude: 2860 },
      { day: 17, name: "Nayapul → Pokhara", lat: 28.2096, lng: 83.9856, altitude: 820 },
      { day: 18, name: "Kathmandu", lat: 27.7172, lng: 85.324, altitude: 1400 },
    ],
  },
  "annapurna-base-camp": {
    slug: "annapurna-base-camp",
    center: [28.45, 83.82],
    zoom: 11,
    waypoints: [
      { day: 1, name: "Pokhara", lat: 28.2096, lng: 83.9856, altitude: 820 },
      { day: 2, name: "Tikhedhunga", lat: 28.3711, lng: 83.6562, altitude: 1540 },
      { day: 3, name: "Ghorepani", lat: 28.3965, lng: 83.4998, altitude: 2860 },
      { day: 4, name: "Poon Hill → Tadapani", lat: 28.3886, lng: 83.6467, altitude: 2630 },
      { day: 5, name: "Chhomrong", lat: 28.3775, lng: 83.8202, altitude: 2170 },
      { day: 6, name: "Deurali", lat: 28.4261, lng: 83.8523, altitude: 3230 },
      { day: 7, name: "Annapurna Base Camp", lat: 28.5307, lng: 83.8777, altitude: 4130 },
      { day: 8, name: "Bamboo", lat: 28.4073, lng: 83.8388, altitude: 2310 },
      { day: 9, name: "Jhinu Danda", lat: 28.3681, lng: 83.816, altitude: 1780 },
      { day: 10, name: "Nayapul → Pokhara", lat: 28.2096, lng: 83.9856, altitude: 820 },
    ],
  },
  "langtang-valley": {
    slug: "langtang-valley",
    center: [28.16, 85.48],
    zoom: 11,
    waypoints: [
      { day: 1, name: "Syabrubesi", lat: 28.1617, lng: 85.338, altitude: 1550 },
      { day: 2, name: "Lama Hotel", lat: 28.1922, lng: 85.4233, altitude: 2380 },
      { day: 3, name: "Langtang Village", lat: 28.2132, lng: 85.5162, altitude: 3430 },
      { day: 4, name: "Kyanjin Gompa", lat: 28.2108, lng: 85.5616, altitude: 3870 },
      { day: 5, name: "Kyanjin Ri (Acclimatization)", lat: 28.2217, lng: 85.5678, altitude: 4773 },
      { day: 6, name: "Lama Hotel", lat: 28.1922, lng: 85.4233, altitude: 2380 },
      { day: 7, name: "Thulo Syabru", lat: 28.1567, lng: 85.3681, altitude: 2230 },
      { day: 8, name: "Shin Gompa", lat: 28.1143, lng: 85.3788, altitude: 3250 },
      { day: 9, name: "Gosaikunda", lat: 28.0837, lng: 85.4161, altitude: 4380 },
      { day: 10, name: "Dhunche", lat: 28.1104, lng: 85.2912, altitude: 1960 },
      { day: 11, name: "Kathmandu", lat: 27.7172, lng: 85.324, altitude: 1400 },
    ],
  },
  "manaslu-circuit": {
    slug: "manaslu-circuit",
    center: [28.5, 84.85],
    zoom: 10,
    waypoints: [
      { day: 1, name: "Soti Khola", lat: 28.2258, lng: 84.8292, altitude: 730 },
      { day: 2, name: "Machha Khola", lat: 28.2894, lng: 84.8611, altitude: 870 },
      { day: 3, name: "Jagat", lat: 28.3647, lng: 84.8378, altitude: 1340 },
      { day: 4, name: "Deng", lat: 28.4362, lng: 84.8015, altitude: 1860 },
      { day: 5, name: "Namrung", lat: 28.4957, lng: 84.7402, altitude: 2630 },
      { day: 6, name: "Samagaon", lat: 28.5919, lng: 84.6342, altitude: 3530 },
      { day: 7, name: "Samagaon (Acclimatization)", lat: 28.5919, lng: 84.6342, altitude: 3530 },
      { day: 8, name: "Samdo", lat: 28.6407, lng: 84.6053, altitude: 3860 },
      { day: 9, name: "Samdo (Acclimatization)", lat: 28.6407, lng: 84.6053, altitude: 3860 },
      { day: 10, name: "Dharamsala (Larkya BC)", lat: 28.6782, lng: 84.5623, altitude: 4460 },
      { day: 11, name: "Larkya La → Bimthang", lat: 28.6615, lng: 84.4356, altitude: 3720 },
      { day: 12, name: "Dharapani", lat: 28.4699, lng: 84.4284, altitude: 1860 },
      { day: 13, name: "Jagat (Marsyangdi)", lat: 28.3647, lng: 84.3878, altitude: 1300 },
      { day: 14, name: "Besisahar", lat: 28.2353, lng: 84.3756, altitude: 760 },
      { day: 15, name: "Kathmandu", lat: 27.7172, lng: 85.324, altitude: 1400 },
      { day: 16, name: "Departure", lat: 27.7172, lng: 85.324, altitude: 1400 },
    ],
  },
  "mardi-himal": {
    slug: "mardi-himal",
    center: [28.4, 83.92],
    zoom: 12,
    waypoints: [
      { day: 1, name: "Pokhara", lat: 28.2096, lng: 83.9856, altitude: 820 },
      { day: 2, name: "Kande → Forest Camp", lat: 28.3497, lng: 83.9154, altitude: 2520 },
      { day: 3, name: "Low Camp", lat: 28.3891, lng: 83.9142, altitude: 2990 },
      { day: 4, name: "High Camp", lat: 28.4393, lng: 83.9288, altitude: 3580 },
      { day: 5, name: "Mardi Himal Viewpoint", lat: 28.4747, lng: 83.9371, altitude: 4500 },
      { day: 6, name: "Siding Village", lat: 28.3386, lng: 83.9478, altitude: 1700 },
      { day: 7, name: "Pokhara", lat: 28.2096, lng: 83.9856, altitude: 820 },
    ],
  },
  "ghorepani-poon-hill": {
    slug: "ghorepani-poon-hill",
    center: [28.38, 83.7],
    zoom: 12,
    waypoints: [
      { day: 1, name: "Nayapul → Tikhedhunga", lat: 28.3711, lng: 83.6562, altitude: 1540 },
      { day: 2, name: "Ghorepani", lat: 28.3965, lng: 83.4998, altitude: 2860 },
      { day: 3, name: "Poon Hill → Tadapani", lat: 28.3886, lng: 83.6467, altitude: 2630 },
      { day: 4, name: "Ghandruk", lat: 28.3782, lng: 83.8032, altitude: 1940 },
      { day: 5, name: "Nayapul → Pokhara", lat: 28.2096, lng: 83.9856, altitude: 820 },
    ],
  },
  "upper-mustang": {
    slug: "upper-mustang",
    center: [29.0, 83.85],
    zoom: 10,
    waypoints: [
      { day: 1, name: "Jomsom", lat: 28.7806, lng: 83.729, altitude: 2720 },
      { day: 2, name: "Kagbeni", lat: 28.8324, lng: 83.783, altitude: 2810 },
      { day: 3, name: "Chele", lat: 28.8861, lng: 83.8252, altitude: 3050 },
      { day: 4, name: "Syangboche", lat: 28.9445, lng: 83.8617, altitude: 3475 },
      { day: 5, name: "Ghami", lat: 28.985, lng: 83.8905, altitude: 3520 },
      { day: 6, name: "Tsarang", lat: 29.0423, lng: 83.9145, altitude: 3560 },
      { day: 7, name: "Lo Manthang", lat: 29.0918, lng: 83.9575, altitude: 3800 },
      { day: 8, name: "Lo Manthang (Explore)", lat: 29.0918, lng: 83.9575, altitude: 3800 },
      { day: 9, name: "Yara (via Ghar Gompa)", lat: 29.0244, lng: 83.9822, altitude: 3650 },
      { day: 10, name: "Tangbe", lat: 28.9423, lng: 83.8754, altitude: 3060 },
      { day: 11, name: "Chhusang", lat: 28.8941, lng: 83.8355, altitude: 2980 },
      { day: 12, name: "Kagbeni", lat: 28.8324, lng: 83.783, altitude: 2810 },
      { day: 13, name: "Jomsom", lat: 28.7806, lng: 83.729, altitude: 2720 },
      { day: 14, name: "Kathmandu", lat: 27.7172, lng: 85.324, altitude: 1400 },
    ],
  },
  "kanchenjunga-base-camp": {
    slug: "kanchenjunga-base-camp",
    center: [27.65, 87.85],
    zoom: 10,
    waypoints: [
      { day: 1, name: "Taplejung", lat: 27.3528, lng: 87.6624, altitude: 1820 },
      { day: 2, name: "Chirwa", lat: 27.3869, lng: 87.6885, altitude: 1270 },
      { day: 3, name: "Sukathum", lat: 27.4278, lng: 87.7211, altitude: 1576 },
      { day: 4, name: "Amjilosa", lat: 27.4783, lng: 87.7589, altitude: 2308 },
      { day: 5, name: "Gyabla", lat: 27.5191, lng: 87.7854, altitude: 2730 },
      { day: 6, name: "Ghunsa", lat: 27.5602, lng: 87.8124, altitude: 3595 },
      { day: 7, name: "Ghunsa (Acclimatization)", lat: 27.5602, lng: 87.8124, altitude: 3595 },
      { day: 8, name: "Khambachen", lat: 27.6176, lng: 87.8756, altitude: 4050 },
      { day: 9, name: "Khambachen (Acclimatization)", lat: 27.6176, lng: 87.8756, altitude: 4050 },
      { day: 10, name: "Lhonak", lat: 27.6808, lng: 87.9214, altitude: 4780 },
      { day: 11, name: "Pangpema Base Camp", lat: 27.7032, lng: 87.9584, altitude: 5143 },
      { day: 12, name: "Ghunsa", lat: 27.5602, lng: 87.8124, altitude: 3595 },
      { day: 13, name: "Sele Le", lat: 27.5156, lng: 87.7762, altitude: 4290 },
      { day: 14, name: "Tseram", lat: 27.4883, lng: 87.8421, altitude: 3870 },
      { day: 15, name: "Ramche", lat: 27.5134, lng: 87.8892, altitude: 4360 },
      { day: 16, name: "Oktang (South BC) → Tseram", lat: 27.4883, lng: 87.8421, altitude: 3870 },
      { day: 17, name: "Tortong", lat: 27.4156, lng: 87.7923, altitude: 2995 },
      { day: 18, name: "Yamphudin", lat: 27.3684, lng: 87.7403, altitude: 2080 },
      { day: 19, name: "Taplejung", lat: 27.3528, lng: 87.6624, altitude: 1820 },
      { day: 20, name: "Kathmandu", lat: 27.7172, lng: 85.324, altitude: 1400 },
    ],
  },
  "gosaikunda-lake": {
    slug: "gosaikunda-lake",
    center: [28.07, 85.39],
    zoom: 12,
    waypoints: [
      { day: 1, name: "Dhunche", lat: 28.1104, lng: 85.2912, altitude: 1960 },
      { day: 2, name: "Sing Gompa", lat: 28.1143, lng: 85.3788, altitude: 3250 },
      { day: 3, name: "Gosaikunda", lat: 28.0837, lng: 85.4161, altitude: 4380 },
      { day: 4, name: "Gosaikunda Lakes (Explore)", lat: 28.0837, lng: 85.4161, altitude: 4380 },
      { day: 5, name: "Ghopte", lat: 28.0358, lng: 85.4656, altitude: 3440 },
      { day: 6, name: "Kutumsang", lat: 27.9871, lng: 85.4963, altitude: 2470 },
      { day: 7, name: "Chisapani → Kathmandu", lat: 27.7172, lng: 85.324, altitude: 1400 },
    ],
  },
};
