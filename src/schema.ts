export const topics = [
  { id: "general", name: "General" },
  { id: "amor", name: "Amor" },
  { id: "trabajo", name: "Trabajo" },
] as const;

export type Topic = (typeof topics)[number]["id"];

export type Meanings = Record<Topic, string>;

export interface Card {
  id: string;
  name: string;
  upright: Meanings;
  reversed: Meanings;
}

const sides = { Derecha: "upright", Invertida: "reversed" } as const;

/** Reads content/tarot.md, throwing an error that names the line or card. */
export function parseDeck(markdown: string): Card[] {
  const cards: Card[] = [];
  let card: Card | undefined;
  let side: "upright" | "reversed" | undefined;

  markdown.split(/\r?\n/).forEach((line, index) => {
    let match;
    if ((match = line.match(/^## (.+)/))) {
      card = { id: "", name: match[1].trim(), upright: empty(), reversed: empty() };
      side = undefined;
      cards.push(card);
    } else if (!card || line.trim() === "") {
      return; // introduction and blank lines
    } else if ((match = line.match(/^id:\s*(\S+)/))) {
      card.id = match[1];
    } else if ((match = line.match(/^### (Derecha|Invertida)\s*$/))) {
      side = sides[match[1] as keyof typeof sides];
    } else if (side && (match = line.match(/^\*\*(General|Amor|Trabajo):\*\*\s*(.*)/))) {
      card[side][match[1].toLowerCase() as Topic] = match[2].trim();
    } else {
      throw new Error(`tarot.md, línea ${index + 1}: no se entiende "${line}"`);
    }
  });

  if (cards.length === 0) throw new Error("tarot.md no tiene cartas.");
  const ids = new Set<string>();
  for (const { id, name, upright, reversed } of cards) {
    if (!id || ids.has(id)) throw new Error(`${name}: falta el id o está repetido.`);
    ids.add(id);
    for (const { id: topic } of topics) {
      if (!upright[topic] || !reversed[topic]) throw new Error(`${name}: falta un texto de ${topic}.`);
    }
  }
  return cards;
}

function empty(): Meanings {
  return { general: "", amor: "", trabajo: "" };
}
