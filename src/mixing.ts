/** Positions refer to the hidden, already uniformly shuffled World deck. */
export function cut<T>(cards: readonly T[], at: number): T[] {
  return [...cards.slice(at), ...cards.slice(0, at)];
}
export function collect(cards: readonly { id: number; x: number; y: number }[], fromRight: boolean): number[] {
  // Sweep from the chosen edge. For two overlapping edges, collect the nearer corner first.
  return [...cards]
    .sort((a, b) => (fromRight ? b.x - a.x : a.x - b.x) || b.y - a.y || a.id - b.id)
    .map((card) => card.id);
}
export function riffle(cards: readonly number[], random = Math.random): number[] {
  let split = 0;
  for (let i = 0; i < cards.length; i++) if (random() < 0.5) split++;
  const result: number[] = [];
  for (let a = 0, b = split; a < split || b < cards.length;) {
    const remaining = split - a + cards.length - b;
    result.push(random() * remaining < split - a ? cards[a++] : cards[b++]);
  }
  return result;
}
