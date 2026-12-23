import type { Card } from "./schema";
import type { Spread } from "./spreads";

interface Pick {
  card: Card | null;
  reversed: boolean;
}

// Original drawings, one per suit, plus a cat face for the major arcana.
const art: Record<string, string> = {
  major: '<path d="M8 6 16 13q4-2 8 0l8-7v18q-1 11-12 11T8 24Z"/><circle cx="15" cy="21" r="2.5" class="hole"/><circle cx="25" cy="21" r="2.5" class="hole"/>',
  cups: '<path d="M9 7h22q0 15-9 17v6h7v4H11v-4h7v-6Q9 22 9 7Z"/>',
  wands: '<path d="m10 33 17-26 5 3-17 26Z"/><path d="M19 19q-9 0-10-8 9 0 10 8Zm4 3q9-2 11 6-8 3-11-6Z"/>',
  swords: '<path d="m20 3 4 6v17h-8V9Z"/><path d="M10 26h20v4h-8v7h-4v-7h-8Z"/>',
  pentacles: '<circle cx="20" cy="20" r="14"/><path d="m20 10 3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z" class="hole"/>',
};

const roman = ["0","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];
const ranks: Record<number, string> = { 1: "As", 11: "Sota", 12: "Cab.", 13: "Reina", 14: "Rey" };

function span(className: string, text = ""): HTMLSpanElement {
  return Object.assign(document.createElement("span"), { className, textContent: text });
}

function face(card: Card, reversed: boolean): HTMLSpanElement {
  const [suit, number] = card.id.split("-");
  const n = Number(number);
  const drawing = span(reversed ? "face reversed" : "face");
  drawing.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true">${art[suit] ?? art.major}</svg>`;
  drawing.prepend(span("rank", suit === "major" ? roman[n] : (ranks[n] ?? String(n))));
  return drawing;
}

/** The spread as laid on the table. Tapping a tile calls onSelect with its position. */
export function board(spread: Spread, picks: Pick[], onSelect: (index: number) => void): HTMLElement {
  const layout = spread.layout ?? spread.positions.map((_, i) => [i + 1, 1]);
  const container = document.createElement("div");
  container.className = "board";
  container.style.setProperty("--columns", String(Math.max(...layout.map(([column]) => column))));

  picks.forEach(({ card, reversed }, index) => {
    const [column, row] = layout[index];
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = card ? "tile" : "tile empty";
    tile.style.gridColumn = String(column);
    tile.style.gridRow = `${row} / span 2`;
    tile.append(span("position", String(index + 1)));
    if (card) {
      tile.append(face(card, reversed), span("name", card.name));
      if (reversed) tile.append(span("flag", "invertida"));
    } else {
      tile.append(span("name", spread.positions[index].name));
    }
    tile.addEventListener("click", () => onSelect(index));
    container.append(tile);
  });
  return container;
}
