import type { Card, Topic } from "./schema";
import { topics } from "./schema";
import type { Spread } from "./spreads";

interface Pick {
  card: Card | null;
  reversed: boolean;
}

const WIDTH = 1080;
const PAD = 64;

function color(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function draw(spread: Spread, topic: Topic, picks: Pick[]): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const steps: (() => void)[] = [];
  let y = PAD;

  // Wraps the text to the image width and queues it for drawing.
  function write(text: string, size: number, fill: string, weight = 400, family = "system-ui, sans-serif"): void {
    const font = `${weight} ${size}px ${family}`;
    ctx.font = font;
    for (const paragraph of text.split("\n")) {
      let line = "";
      const flush = () => {
        const [content, top] = [line, y];
        steps.push(() => {
          ctx.font = font;
          ctx.fillStyle = fill;
          ctx.fillText(content, PAD, top);
        });
        y += size * 1.4;
      };
      for (const word of paragraph.split(" ")) {
        const next = line ? `${line} ${word}` : word;
        if (line && ctx.measureText(next).width > WIDTH - PAD * 2) {
          flush();
          line = word;
        } else {
          line = next;
        }
      }
      flush();
    }
  }

  const topicName = topics.find((t) => t.id === topic)!.name;
  write("Gattarot", 64, color("--accent"), 700, '"Cinzel Decorative", serif');
  write(`${spread.name} · ${topicName} · ${new Date().toLocaleDateString("es")}`, 30, color("--muted"));

  picks.forEach(({ card, reversed }, index) => {
    if (!card) return;
    y += 40;
    write(`${index + 1}. ${spread.positions[index].name}`, 34, color("--accent"), 700);
    write(`${card.name}${reversed ? " (invertida)" : ""}`, 40, color("--text"), 700);
    write((reversed ? card.reversed : card.upright)[topic], 32, color("--text"));
  });

  canvas.width = WIDTH;
  canvas.height = y + PAD;
  ctx.fillStyle = color("--bg");
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textBaseline = "top";
  steps.forEach((step) => step());
  return canvas;
}

/** Shares the reading as a PNG on touch devices and downloads it elsewhere. */
export function saveImage(spread: Spread, topic: Topic, picks: Pick[]): void {
  draw(spread, topic, picks).toBlob(async (blob) => {
    if (!blob) return;
    const file = new File([blob], `gattarot-${spread.id}.png`, { type: "image/png" });
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) {
      // Rejects when the share menu is closed without sharing.
      await navigator.share({ files: [file] }).catch(() => {});
      return;
    }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
}
