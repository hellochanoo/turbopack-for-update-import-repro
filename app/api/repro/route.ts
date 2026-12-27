import { withContinue, withoutContinue } from "../../../lib/find-paragraph";

export const dynamic = "force-dynamic";

function run(find: (id: string) => string | null) {
  try {
    return find("image");
  } catch (error) {
    return String(error);
  }
}

export function GET() {
  return Response.json({
    withContinue: run(withContinue),
    withoutContinue: run(withoutContinue),
  });
}
