import { redirect } from "next/navigation";

/**
 * Catches every address that has no page. Wrong Lab addresses go to the Lab,
 * the rest go home. The redirect is temporary, so browsers don't remember it
 * if a page is added at that address later.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ missing: string[] }> },
) {
  const { missing } = await params;

  // A missing build file must fail as one, not come back as the home page.
  if (missing[0] === "_next") return new Response(null, { status: 404 });

  redirect(missing[0] === "lab" ? "/lab" : "/");
}
