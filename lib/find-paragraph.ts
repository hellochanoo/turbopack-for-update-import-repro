import { parentOf } from "./tree";

export function withContinue(id: string): string | null {
  for (let node = parentOf(id); node; node = parentOf(node.id)) {
    if (node.kind !== "paragraph") continue;
    return node.id;
  }
  return null;
}

export function withoutContinue(id: string): string | null {
  for (let node = parentOf(id); node; node = parentOf(node.id)) {
    if (node.kind === "paragraph") {
      return node.id;
    }
  }
  return null;
}
