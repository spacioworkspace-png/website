/** Public Google reviews of Spacio Workspace, word for word. Do not edit, shorten or invent these. */
export type GoogleQuote = { id: string; text: string; author: string };

export const GOOGLE_QUOTES: GoogleQuote[] = [
  { id: "quiet", text: "Quiet, peaceful and safe.", author: "Anjana A. Talikoti" },
  { id: "internet", text: "Speed wifi , neat and clean workspace!", author: "Vien 24" },
  {
    id: "people",
    text: "Great co-working space. The owner is extremely friendly and helpful, and the environment is clean and well-organized.",
    author: "Yuktha Katta",
  },
  {
    id: "desk",
    text: "Great co-working space with fast internet, spacious desks, and a friendly community. The staff is supportive and the location is very convenient. Highly recommended for freelancers and startups.",
    author: "Prashanth Shetty",
  },
  {
    id: "meeting",
    text: "Shaan from Spacio Workspace Team has been very helpful with quick replies and coordination work for booking meeting space.",
    author: "Shehanaz S",
  },
  {
    id: "south",
    text: "One of the best in south banglore. Good wifi, clam space.",
    author: "Manipal Parjapath",
  },
];

export function getQuote(id: string) {
  return GOOGLE_QUOTES.find((quote) => quote.id === id);
}
