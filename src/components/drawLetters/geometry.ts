import type { LetterNode } from "./types";

export function buildLetterNodes(
  letters: string[],
  cx: number,
  cy: number,
  letterRadius: number,
  rotationOffset: number,
): LetterNode[] {
  const total = letters.length;
  return letters.map((ch, i) => {
    const angle = i * ((2 * Math.PI) / total) + rotationOffset;
    const x = cx + Math.cos(angle) * letterRadius;
    const y = cy + Math.sin(angle) * letterRadius;
    return { ch, x, y, i };
  });
}

export function findClosestNode(
  nodes: LetterNode[],
  x: number,
  y: number,
  hitRadius: number,
): LetterNode | null {
  let best: LetterNode | null = null;
  let bestDistance = Infinity;

  for (const node of nodes) {
    const distance = Math.hypot(node.x - x, node.y - y);
    if (distance < bestDistance) {
      bestDistance = distance;
      best = node;
    }
  }

  if (!best || bestDistance > hitRadius) return null;
  return best;
}
