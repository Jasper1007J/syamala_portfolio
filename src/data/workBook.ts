import { photos, work } from "./portfolio";

type Media = {
  portrait: number;
  description?: string;
  trailer?: string;
};

// Gallery portraits stand in for project stills. Replace example.com URLs with official trailers.
const media: Record<string, Media> = {
  "Desi Lolli": { portrait: 6, trailer: "https://www.youtube.com/results?search_query=Desi+Lolli+Telugu+Movie+USA+2026" },
  "H1b Uncool and MS Girl": { portrait: 1, trailer: "https://www.youtube.com/watch?v=6rYt87PNucY" },
  "NRI Brahmachari 2": { portrait: 4, trailer: "https://www.youtube.com/results?search_query=NRI+Brahmachari+2+Telugu+USA" },
  "Wrong Ride": { portrait: 18, trailer: "https://www.youtube.com/results?search_query=Wrong+Ride+Telugu+Movie+USA+2026" },
  "Radio Romeo": { portrait: 8, trailer: "https://www.youtube.com/results?search_query=Radio+Romeo+Telugu+Web+Series+USA" },
  Neetho: { portrait: 5, trailer: "https://www.youtube.com/results?search_query=Neetho+A+Film+By+Hemanth+Telugu" },
  Bang: { portrait: 15, trailer: "https://www.youtube.com/results?search_query=Bang+Telugu+Short+Film+USA+2026" },
  Proposal: { portrait: 14, trailer: "https://www.youtube.com/results?search_query=Proposal+Telugu+Short+Film+Dallas+2026" },
  Monalisa: { portrait: 19, trailer: "https://www.youtube.com/watch?v=B4D2GMy2CPo" },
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
