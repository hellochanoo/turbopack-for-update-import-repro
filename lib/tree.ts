export type Node = { id: string; kind: string; parent: string | null };

const nodes: Record<string, Node> = {
  image: { id: "image", kind: "image", parent: "run" },
  run: { id: "run", kind: "run", parent: "paragraph" },
  paragraph: { id: "paragraph", kind: "paragraph", parent: null },
};

export function parentOf(id: string): Node | null {
  const parent = nodes[id].parent;
  return parent === null ? null : nodes[parent];
}
