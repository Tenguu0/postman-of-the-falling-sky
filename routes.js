// POSTMAN OF THE FALLING SKY — game data
// Routes, upgrades, mystery letters, and paint unlocks.
// Exposed as window.POSTMAN_DATA for the game scripts.

window.POSTMAN_DATA = {
  routes: [
    {
      id: "snow-ring",
      name: "Snow Ring",
      biome: "snow",
      material: "Frostglass",
      sky: "#a8d8f0",
      fog: "#d9eef8",
      road: "#eef6fb",
      accent: "#3a9ad9",
      length: 900,
      stars: 24,
      obstacles: 20,
      gaps: 2,
      rewardStars: 30,
      desc: "Deliver the first letter across a frozen ring where the road sparkles like broken glass."
    },
    {
      id: "neon-city",
      name: "Neon City",
      biome: "city",
      material: "Neon Filament",
      sky: "#141433",
      fog: "#2a1e5c",
      road: "#23233d",
      accent: "#ff2e88",
      length: 1100,
      stars: 30,
      obstacles: 28,
      gaps: 3,
      rewardStars: 45,
      desc: "Race through a city that never sleeps, where every sign points somewhere impossible."
    },
    {
      id: "whale-desert",
      name: "Whale Desert",
      biome: "desert",
      material: "Whalebone Sand",
      sky: "#f7c873",
      fog: "#f2d8a7",
      road: "#e0aa5e",
      accent: "#2e8b8b",
      length: 1300,
      stars: 36,
      obstacles: 32,
      gaps: 4,
      rewardStars: 60,
      desc: "Cross a golden desert where giant whales swim slowly through the dunes."
    },
    {
      id: "undersea-road",
      name: "Undersea Road",
      biome: "ocean",
      material: "Coral Pearl",
      sky: "#063a5e",
      fog: "#0a5a7a",
      road: "#0d6e8c",
      accent: "#ffd166",
      length: 1500,
      stars: 42,
      obstacles: 38,
      gaps: 5,
      rewardStars: 80,
      desc: "Drive beneath the waves on a road of coral, watched by fish that glow like lanterns."
    },
    {
      id: "mushroom-forest",
      name: "Mushroom Forest",
      biome: "forest",
      material: "Glowspore",
      sky: "#1d3b2a",
      fog: "#2f5d3f",
      road: "#3d6b45",
      accent: "#ff8fab",
      length: 1700,
      stars: 48,
      obstacles: 44,
      gaps: 6,
      rewardStars: 105,
      desc: "Weave between towering mushrooms that breathe soft light into the dark."
    },
    {
      id: "upside-down-city",
      name: "Skyline City",
      biome: "inverted-city",
      material: "Gravity Brick",
      sky: "#5b4a8a",
      fog: "#8a7bb8",
      road: "#4a3f6b",
      accent: "#ffd93d",
      length: 1900,
      stars: 54,
      obstacles: 50,
      gaps: 8,
      rewardStars: 135,
      desc: "Deliver mail on the sky road above the rooftops, where the whole city waves from below."
    },
    {
      id: "volcano-ring",
      name: "Volcano Ring",
      biome: "volcano",
      material: "Ember Obsidian",
      sky: "#2b0f0f",
      fog: "#5c1f14",
      road: "#3a2320",
      accent: "#ff6b35",
      length: 2150,
      stars: 62,
      obstacles: 58,
      gaps: 9,
      rewardStars: 175,
      desc: "Circle a sleeping volcano on a road of black glass, one heartbeat above the fire."
    },
    {
      id: "moon-ring",
      name: "Moon Ring",
      biome: "moon",
      material: "Moon Dust",
      sky: "#050510",
      fog: "#1a1a33",
      road: "#8a8aa3",
      accent: "#f4f1de",
      length: 2400,
      stars: 72,
      obstacles: 66,
      gaps: 11,
      rewardStars: 240,
      desc: "Make the final delivery around the Moon, where the little sun is waiting for its letter."
    }
  ],

  upgrades: [
    {
      id: "engine",
      name: "Engine",
      icon: "⚙️",
      desc: "A stronger engine for higher top speed on every ring.",
      levels: [
        { level: 1, cost: 20, value: 1.15, desc: "+15% top speed" },
        { level: 2, cost: 50, value: 1.30, desc: "+30% top speed" },
        { level: 3, cost: 110, value: 1.50, desc: "+50% top speed" }
      ]
    },
    {
      id: "magnet",
      name: "Star Magnet",
      icon: "🧲",
      desc: "Pull nearby stars toward your little mail van.",
      levels: [
        { level: 1, cost: 15, value: 3, desc: "Attract stars within 3 units" },
        { level: 2, cost: 40, value: 5, desc: "Attract stars within 5 units" },
        { level: 3, cost: 90, value: 8, desc: "Attract stars within 8 units" }
      ]
    },
    {
      id: "armor",
      name: "Armor",
      icon: "🛡️",
      desc: "Extra plating so one crash will not end the delivery.",
      levels: [
        { level: 1, cost: 25, value: 1, desc: "Survive 1 extra crash" },
        { level: 2, cost: 60, value: 2, desc: "Survive 2 extra crashes" },
        { level: 3, cost: 130, value: 3, desc: "Survive 3 extra crashes" }
      ]
    },
    {
      id: "tires",
      name: "Tires",
      icon: "🛞",
      desc: "Grippier tires for sharper steering and steadier flips.",
      levels: [
        { level: 1, cost: 15, value: 1.20, desc: "+20% steering grip" },
        { level: 2, cost: 45, value: 1.40, desc: "+40% steering grip" },
        { level: 3, cost: 100, value: 1.65, desc: "+65% steering grip" }
      ]
    },
    {
      id: "tank",
      name: "Star Tank",
      icon: "⛽",
      desc: "A bigger tank so the sky cannot run out beneath you.",
      levels: [
        { level: 1, cost: 20, value: 1.25, desc: "+25% fuel" },
        { level: 2, cost: 55, value: 1.50, desc: "+50% fuel" },
        { level: 3, cost: 120, value: 1.85, desc: "+85% fuel" }
      ]
    },
    {
      id: "horn",
      name: "Horn",
      icon: "📯",
      desc: "A cheerful horn that scares obstacles out of your way.",
      levels: [
        { level: 1, cost: 10, value: 4, desc: "Clear obstacles within 4 units" },
        { level: 2, cost: 35, value: 6, desc: "Clear obstacles within 6 units" },
        { level: 3, cost: 80, value: 9, desc: "Clear obstacles within 9 units" }
      ]
    }
  ],

  letters: [
    {
      id: "letter-1",
      routeId: "snow-ring",
      title: "Letter I — No Return Address",
      from: "A Stranger",
      text: "Dear Postman, thank you for carrying what no one else would. Please do not open this yet — just keep driving toward the light."
    },
    {
      id: "letter-2",
      routeId: "neon-city",
      title: "Letter II — City Lights",
      from: "A Stranger",
      text: "I used to live where the signs never turn off. If you pass my old window, wave for me — I cannot go back anymore."
    },
    {
      id: "letter-3",
      routeId: "whale-desert",
      title: "Letter III — Slow Whales",
      from: "A Stranger",
      text: "The whales remember every road the sky has lost. Ride gently, Postman; some of us are still learning how to let go."
    },
    {
      id: "letter-4",
      routeId: "undersea-road",
      title: "Letter IV — Underwater",
      from: "A Stranger",
      text: "Down here, even tears learn to float. I am sorry I never said goodbye properly — this letter is me trying."
    },
    {
      id: "letter-5",
      routeId: "mushroom-forest",
      title: "Letter V — Small Lights",
      from: "A Stranger",
      text: "When the forest goes dark, the smallest lights matter most. You have been one of them, even if you never knew."
    },
    {
      id: "letter-6",
      routeId: "upside-down-city",
      title: "Letter VI — Skyline",
      from: "A Stranger",
      text: "Everything I loved is down there in the city lights, and somehow it still holds together. Maybe we will too."
    },
    {
      id: "letter-7",
      routeId: "volcano-ring",
      title: "Letter VII — Almost There",
      from: "A Stranger",
      text: "I am scared of the fire, Postman, but I am more scared of leaving this unsaid. One more ring — please, do not stop now."
    },
    {
      id: "letter-8",
      routeId: "moon-ring",
      title: "Letter VIII — The Little Sun",
      from: "Your Little Sun",
      text: "It was me all along — the little sun who fell from the sky and waited on the Moon. Thank you for bringing my light home; now open your hands, Postman, and let morning begin."
    }
  ],

  paints: [
    {
      id: "postman-red",
      name: "Postman Orange",
      color: "#ff7a45",
      accent: "#f4f1de",
      costSeals: 0,
      unlockSeals: 0,
      desc: "The classic orange of the Falling Sky postal service."
    },
    {
      id: "snow-white",
      name: "Snow White",
      color: "#f1faee",
      accent: "#3a9ad9",
      costSeals: 1,
      unlockSeals: 1,
      desc: "Clean as fresh snow on the first ring."
    },
    {
      id: "neon-pink",
      name: "Neon Pink",
      color: "#ff2e88",
      accent: "#00f5d4",
      costSeals: 2,
      unlockSeals: 2,
      desc: "Bright enough to be seen from the city far below."
    },
    {
      id: "whale-teal",
      name: "Whale Teal",
      color: "#2e8b8b",
      accent: "#ffd166",
      costSeals: 4,
      unlockSeals: 4,
      desc: "The deep teal of whales swimming through sand and sea."
    },
    {
      id: "little-sun-gold",
      name: "Little Sun Gold",
      color: "#ffb703",
      accent: "#fff3b0",
      costSeals: 8,
      unlockSeals: 8,
      desc: "Gold for the postman who carried the morning home."
    }
  ]
};
