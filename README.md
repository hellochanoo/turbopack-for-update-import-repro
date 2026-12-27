# Turbopack: import binding left unrewritten in a `for` update expression

When a `for` loop body always ends in `return` (or `throw`) except for a `continue`, Turbopack rewrites the imported name in the loop initializer but not in the update expression. The code throws `ReferenceError` at runtime.

```ts
import { parentOf } from "./tree";

for (let node = parentOf(id); node; node = parentOf(node.id)) {
  if (node.kind !== "paragraph") continue;
  return node.id;
}
```

## Steps

```bash
npm install
npm run dev # or: npm run build && npm run start
curl http://localhost:3000/api/repro
```

| Bundler | `withContinue` | `withoutContinue` |
| --- | --- | --- |
| Turbopack (`next dev`, `next build`) | `ReferenceError: parentOf is not defined` | `paragraph` |
| webpack (`next dev --webpack`, `next build --webpack`) | `paragraph` | `paragraph` |

Checked with Next.js 16.6.0-canary.37 and 16.5.3.
