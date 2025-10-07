export type Niche = {
  id: string;
  title: string;
  description: string;
};

export type DesignIdea = {
  id: string;
  phrase: string;
  title: string;
  mainTag: string;
  description: string;
  tags: string[];
};

function uid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return (crypto as any).randomUUID();
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function randomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

function sampleOne<T>(arr: T[]): T {
  return arr[randomInt(arr.length)];
}

function sampleMany<T>(arr: T[], count: number): T[] {
  const copy = [...arr];
  const picked: T[] = [];
  while (picked.length < Math.min(count, arr.length)) {
    const idx = randomInt(copy.length);
    picked.push(copy.splice(idx, 1)[0]);
  }
  return picked;
}

function toTitleCase(text: string): string {
  return text
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .trim()
    .replace(/\s+/g, "");
}

const nicheCores = [
  "quiet jazz nights",
  "retro arcade daydreams",
  "cozy astronaut sketches",
  "soft grunge botanicals",
  "nocturnal library club",
  "analog surf poetry",
  "rainy city postcards",
  "gentle cottage punk",
  "sleepy galaxy cafe",
  "sun faded record store",
  "minimal tide lines",
  "wildflower blueprint",
  "desert motel mirage",
  "cloudy mountain letters",
  "warm neon nostalgia",
];

const feelingOpeners = [
  "Feels like",
  "It lingers like",
  "A small moment of",
  "A steady breath of",
  "Soft and a little bit",
  "Somewhere between",
];

const feelingTrails = [
  "coffee steam on a cold morning",
  "ink on warm paper",
  "late buses and kind eyes",
  "salt air and vinyl hiss",
  "quiet rooms with open windows",
  "moonlight on thrifted denim",
  "hands stained with paint",
  "lucky finds and soft echoes",
];

export function generateNiches(count = 5): Niche[] {
  return sampleMany(nicheCores, count).map((core) => {
    const opener = sampleOne(feelingOpeners);
    const trail = sampleOne(feelingTrails);
    const title = toTitleCase(core);
    const description = `${opener} ${trail}.`;
    return { id: uid(), title, description };
  });
}

const storeEndings = [
  "Studio",
  "Press",
  "Atelier",
  "Works",
  "Lab",
  "Room",
  "House",
  "Club",
];

const firstNames = [
  "mara",
  "leo",
  "ari",
  "noa",
  "ravi",
  "sora",
  "niko",
  "lena",
  "jun",
  "zara",
  "miles",
  "kai",
];

export function generateStoreNames(nicheTitle: string): string[] {
  const words = nicheTitle.toLowerCase().split(/\s+/).filter(Boolean);
  const head = toTitleCase(sampleOne(words));
  const tail = toTitleCase(sampleOne(words.filter((w) => w !== head.toLowerCase())) || head);
  const endingChoices = sampleMany(storeEndings, 3);
  const raw = [
    `${head} ${endingChoices[0]}`,
    `${tail} ${endingChoices[1]}`,
    `${head} ${tail}`,
  ];
  // Ensure uniqueness and brandable feel
  const unique = Array.from(new Set(raw)).slice(0, 3);
  return unique;
}

export function generateStoreBio(nicheTitle: string): string {
  const moods = [
    "small stories stitched into cotton",
    "art made slow and sincere",
    "quiet color with a heartbeat",
    "pieces that feel lived in",
    "nostalgia you can fold and wear",
    "lines that breathe like morning air",
  ];
  const lineA = `I draw ${nicheTitle.toLowerCase()} the way I remember it.`;
  const lineB = sampleOne(moods);
  const lineC = sampleOne([
    "every drop is a tiny love letter",
    "made for friends I have not met yet",
    "honest work with ink under the nails",
    "soft edges, steady intention",
  ]);
  return `${lineA} ${lineB}. ${lineC}.`;
}

export function generateEmails(storeName: string, nicheTitle: string): string[] {
  const base = slugify(storeName || nicheTitle);
  const first = sampleOne(firstNames);
  const options = [
    `${base}studio@gmail.com`,
    `${base}shop@gmail.com`,
    `artby${first}@gmail.com`,
  ];
  return Array.from(new Set(options));
}

const ideaPhrases = [
  "leave room for the quiet",
  "soft chaos gentle heart",
  "i keep small galaxies in my pocket",
  "made of coffee and moonlight",
  "talk less paint more",
  "stay kind stay curious",
  "the ocean knows my name",
  "books before bedtime",
  "vintage soul modern mess",
  "call your inner child",
  "plants make good listeners",
  "dream in analog",
  "late night sketch club",
  "make it with feeling",
];

const tagPool = [
  "vintage",
  "minimal",
  "cozy",
  "retro",
  "indie",
  "analog",
  "botanical",
  "cosmic",
  "ocean",
  "library",
  "nocturnal",
  "grunge",
  "soft",
  "clean",
  "line",
  "art",
  "gift",
  "tee",
  "aesthetic",
  "poetry",
];

function titleFromPhrase(phrase: string): string {
  const words = phrase.split(/\s+/);
  const short = words.slice(0, Math.min(3, words.length)).join(" ");
  return toTitleCase(short);
}

function ideaMainTag(nicheTitle: string): string {
  const nicheWord = nicheTitle.split(/\s+/)[0] || "art";
  const candidates = [nicheWord.toLowerCase(), ...sampleMany(tagPool, 3)];
  return candidates[0];
}

export function generateDesignIdeas(nicheTitle: string, count = 4): DesignIdea[] {
  const phrases = sampleMany(ideaPhrases, count);
  return phrases.map((phrase) => {
    const title = titleFromPhrase(phrase);
    const mainTag = ideaMainTag(nicheTitle);
    const descBits = [
      "ink that remembers the warmth of a hand",
      "a little imperfect in the best way",
      "made to feel familiar the first time you wear it",
      "quiet on the surface with a brave center",
    ];
    const description = `${toTitleCase(phrase)}. ${sampleOne(descBits)}.`;

    const nicheWords = nicheTitle.toLowerCase().split(/\s+/);
    const tagsRaw = Array.from(
      new Set([
        mainTag,
        ...nicheWords,
        ...sampleMany(tagPool, 9),
      ])
    );
    const tags = tagsRaw.slice(0, 12);

    return {
      id: uid(),
      phrase,
      title,
      mainTag,
      description,
      tags,
    };
  });
}
