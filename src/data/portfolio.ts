export const profile = {
  first: "Syamala",
  last: "Tunuguntla",
  email: "syamala.t@gmail.com",
  phone: "+1 309-532-8678",
  instagram: "syamala_tunuguntla",
  bio: [
    "I am a passionate and versatile actor with experience in web series, short films, and advertisements, bringing authenticity and emotional depth to every role I take on. My journey in acting has been driven by dedication, continuous learning, and a genuine love for storytelling.",
    "A Western & Semi-Classical dancer with a deep passion for performance, having showcased talent across multiple stages, with expressive facial artistry as a defining strength.",
  ],
  measurements: {
    Height: "5′3″",
    Hair: "Black",
    Eyes: "Brown",
    Waist: "29.5″",
    Hips: "32″",
    Weight: "118 lb",
    Shoe: "7",
  },
  pdf: "/portfolio.pdf",
  roles: ["Actor", "Model", "Dancer"],
  years: "2024 – 2026",
};

export type Group = [string, [string, string?][]];
export const work: Group[] = [
  [
    "Movies",
    [
      ["Desi Lolli", "USA, 2026"],
      ["H1b Uncool and MS Girl", "USA, 2026"],
      ["NRI Brahmachari 2", "USA, 2025"],
      ["Wrong Ride", "USA, 2026"],
    ],
  ],
  ["Web series", [["Radio Romeo", "USA, 2025"]]],
  ["Music videos", [["Neetho", "A film by Hemanth · YouTube"]]],
  [
    "Short films",
    [
      ["Bang", "2026"],
      ["Proposal", "2026"],
      ["Monalisa", "2025"],
    ],
  ],
  ["Ads", [["Several ad films for local businesses", "Dallas"]]],
  [
    "Pageants & modeling",
    [
      ["NY Fashion Week Model"],
      ["Joyalukkas Brilliance Diamond Show"],
      ["NATA Beautiful Smile Award"],
      ["Miss/Mrs. Telugu USA Finalist"],
    ],
  ],
];

const descriptions = [
  "seated by the water in a black checked dress",
  "looking over her shoulder by the water",
  "in a full-length red dress in the studio",
  "in profile wearing a red dress and drop earrings",
  "seated in a sari against a red backdrop",
  "in a red sari with flowers in her hair",
  "smiling in a red studio portrait",
  "in a dark evening gown by a railing",
  "seated on a rock by the lake",
  "wearing a jeweled headpiece and necklace",
  "in a full-length lavender outfit",
  "in a lavender outfit with gold jewelry",
  "seated under a red parasol",
  "in an orange top against a dark wall",
  "in a pink floral dress outdoors",
  "in an orange top with her hands in her pockets",
  "smiling in a red sari outdoors",
  "seated in a blue sari",
  "looking back in a dotted black top",
  "partly framed by a pale column",
  "leaning against a stone railing in a floral sari",
  "in a floral sari beneath trees",
  "standing on a walkway in a floral sari",
];
export const photos = descriptions.map((description, i) => {
  const path = "/images/" + String(i).padStart(2, "0");
  return {
    alt: "Syamala " + description,
    src: path + ".webp",
    thumb: path + "-small.webp",
  };
});
export const intro = { kicker: "Welcome", skip: "Skip intro" };
export const seo = {
  title: "Syamala Tunuguntla | Actor, Model & Dancer",
  description:
    "Syamala Tunuguntla’s acting credits, dance and modeling portfolio, photographs and contact information.",
};
export const links = ["About", "Projects", "Gallery", "Contact"];
export const instagram = "https://www.instagram.com/" + profile.instagram + "/";
export const two = (n: number) => String(n).padStart(2, "0");

// Each column lists album IDs from top to bottom. The sequence follows
// neighboring portraits, starting in the center of the mosaic.
export const gallery = {
  title: "Gallery",
  columns: [
    [7, 14, 4, 13],
    [10, 1, 17, 6, 21],
    [19, 9, 3, 18, 22],
    [15, 5, 0, 11, 16],
    [2, 8, 20, 12],
  ],
  sequence: [
    3, 9, 5, 0, 18, 6, 17, 1, 19, 10, 7, 14, 4, 13, 21, 22, 16, 11, 12, 20, 8,
    2, 15,
  ],
  // Face positions (percentages of the source width and height).
  focus: [
    [53, 33],
    [56, 28],
    [47, 17],
    [48, 25],
    [51, 29],
    [52, 17],
    [48, 14],
    [53, 21],
    [55, 25],
    [51, 33],
    [47, 17],
    [45, 19],
    [62, 35],
    [41, 26],
    [46, 26],
    [55, 28],
    [48, 19],
    [48, 19],
    [43, 34],
    [55, 31],
    [53, 28],
    [45, 19],
    [51, 24],
  ],
  interval: 3000,
};
