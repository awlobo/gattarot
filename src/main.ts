import "@fontsource/cinzel-decorative/700.css";
import source from "../content/tarot.md?raw";
import { board } from "./board";
import "./style.css";
import { saveImage } from "./image";
import { parseDeck, topics, type Card, type Topic } from "./schema";
import { searchCards } from "./search";
import { spreads, type Spread } from "./spreads";

interface Pick {
  card: Card | null;
  reversed: boolean;
}

const app = document.querySelector<HTMLElement>("#app")!;

const cards = parseDeck(source);
let spread: Spread = spreads[0];
let topic: Topic = "general";
let picks: Pick[] = emptyPicks();

function emptyPicks(): Pick[] {
  return spread.positions.map(() => ({ card: null, reversed: false }));
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function select(
  label: string,
  options: readonly { id: string; name: string }[],
  value: string,
  onChange: (id: string) => void,
): HTMLElement {
  const node = el(
    "select",
    {},
    ...options.map((option) => el("option", { value: option.id }, option.name)),
  );
  node.value = value;
  node.addEventListener("change", () => onChange(node.value));
  return el("label", {}, label, node);
}

function position(cards: Card[], index: number): HTMLElement {
  const { name, meaning } = spread.positions[index];
  const pick = picks[index];
  const section = el(
    "section",
    { id: `position-${index}` },
    el("h2", {}, `${index + 1}. ${name}`),
    el("p", { className: "hint" }, meaning),
  );

  if (!pick.card) {
    const results = el("ul", { className: "results" });
    const input = el("input", {
      type: "search",
      placeholder: "Busca la carta…",
      autocomplete: "off",
      ariaLabel: `Carta para ${name}`,
    });
    input.addEventListener("input", () => {
      const available = cards.filter((card) => !picks.some((p) => p.card === card));
      const found = searchCards(available, input.value);
      results.replaceChildren(
        ...found.map((card) => {
          const button = el("button", { type: "button" }, card.name);
          button.addEventListener("click", () => {
            pick.card = card;
            render();
          });
          return el("li", {}, button);
        }),
      );
      if (found.length === 0 && input.value.trim()) {
        results.append(el("li", { className: "hint" }, "Ninguna carta coincide."));
      }
    });
    const draw = el("button", { type: "button", className: "draw" }, "Al azar");
    draw.addEventListener("click", () => {
      const available = cards.filter((card) => !picks.some((p) => p.card === card));
      pick.card = available[Math.floor(Math.random() * available.length)];
      pick.reversed = Math.random() < 0.5;
      render();
    });
    section.append(el("div", { className: "search-row" }, input, draw), results);
    return section;
  }

  const change = el("button", { type: "button" }, "Cambiar");
  change.addEventListener("click", () => {
    pick.card = null;
    pick.reversed = false;
    render();
  });

  const reversed = el("input", { type: "checkbox", checked: pick.reversed });
  reversed.addEventListener("change", () => {
    pick.reversed = reversed.checked;
    render();
  });

  const meanings = pick.reversed ? pick.card.reversed : pick.card.upright;
  section.append(
    el("div", { className: "card-row" }, el("h3", {}, pick.card.name), change),
    el("label", { className: "check" }, reversed, "Invertida"),
    el("p", { className: "meaning" }, meanings[topic]),
  );
  return section;
}

function showPosition(index: number): void {
  const section = document.querySelector(`#position-${index}`)!;
  section.scrollIntoView({ behavior: "smooth", block: "center" });
  section.querySelector<HTMLInputElement>("input[type=search]")?.focus({ preventScroll: true });
}

function render(): void {
  const title = el("h1", {}, "Gattarot");

  const restart = el("button", { type: "button" }, "Nueva tirada");
  restart.addEventListener("click", () => {
    picks = emptyPicks();
    render();
  });

  const save = el("button", { type: "button", disabled: !picks.some((p) => p.card) }, "Guardar imagen");
  save.addEventListener("click", () => saveImage(spread, topic, picks));

  app.replaceChildren(
    title,
    el(
      "div",
      { className: "setup" },
      select("Tirada", spreads, spread.id, (id) => {
        spread = spreads.find((s) => s.id === id)!;
        picks = emptyPicks();
        render();
      }),
      select("Tema", topics, topic, (id) => {
        topic = id as Topic;
        render();
      }),
    ),
    board(spread, picks, showPosition),
    ...spread.positions.map((_, index) => position(cards, index)),
    el("div", { className: "actions" }, restart, save),
  );
}

render();
