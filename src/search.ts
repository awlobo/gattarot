import type { Card } from "./schema";

const numbers: Record<string, string> = {
  "1": "as", "2": "dos", "3": "tres", "4": "cuatro", "5": "cinco",
  "6": "seis", "7": "siete", "8": "ocho", "9": "nueve", "10": "diez",
};

function normalize(value: string): string {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

/** Cards whose name contains every typed word, ignoring accents and case. */
export function searchCards(cards: Card[], query: string, limit = 8): Card[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return cards
    .filter((card) => {
      const name = normalize(card.name);
      const nameWords = name.split(" ");
      return words.every((word) =>
        word in numbers ? nameWords.includes(numbers[word]) : name.includes(word),
      );
    })
    .slice(0, limit);
}
