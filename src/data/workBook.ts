import { photos, work } from "./portfolio";

type Media = {
  portrait: number;
  description?: string;
  trailer?: string;
};

// Gallery portraits stand in for project stills. Replace example.com URLs with official trailers.
const media: Record<string, Media> = {
  "Desi Lolli": { portrait: 6, trailer: "https://example.com/trailers/desi-lolli" },
  "H1b Uncool and MS Girl": { portrait: 1, trailer: "https://example.com/trailers/h1b" },
  "NRI Brahmachari 2": { portrait: 4, trailer: "https://example.com/trailers/nri-2" },
  "Wrong Ride": { portrait: 18, trailer: "https://example.com/trailers/wrong-ride" },
  "Radio Romeo": { portrait: 8, trailer: "https://example.com/trailers/radio-romeo" },
  Neetho: { portrait: 5 },
  Bang: { portrait: 15, trailer: "https://example.com/trailers/bang" },
  Proposal: { portrait: 14, trailer: "https://example.com/trailers/proposal" },
  Monalisa: { portrait: 19, trailer: "https://example.com/trailers/monalisa" },
  Ads: { portrait: 13 },
  "Pageants & modeling": { portrait: 9 },
};

export const book = {
  title: "Projects",
  subtitle: "In Frame",
  cover: photos[3],
  open: "Open book",
  close: "Close book",
  previous: "Previous",
  next: "Next",
  trailer: "Watch trailer",
  pending: "Trailer coming soon",
};

export const pages = work.flatMap(([category, entries]) => {
  const grouped = category === "Ads" || category === "Pageants & modeling";
  const items = grouped ? [category] : entries.map(([title]) => title);
  return items.map((title, index) => {
    const { portrait, description, trailer } = media[title] ?? { portrait: 3 };
    const detail = entries[index][1];
    const credits = grouped
      ? entries.map(([name, location]) => location ? name + " in " + location : name)
      : [];
    const year = detail?.split(", ").pop();
    const summaries: Record<string, string> = {
      Movies: "A film featuring Syamala Tunuguntla in the USA (" + year + ").",
      "Web series": "Syamala’s web series work in the USA (" + year + ").",
      "Short films": "A " + year + " short film featuring Syamala Tunuguntla.",
    };
    return { title, category, credits, image: photos[portrait],
      description: description ?? (grouped ? "" : summaries[category] ?? detail),
      trailer };
  });
});
