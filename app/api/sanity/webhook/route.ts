import {SIGNATURE_HEADER_NAME, isValidSignature} from "@sanity/webhook";
import {revalidatePath, revalidateTag} from "next/cache";
import {NextResponse} from "next/server";

const cacheTags = [
  "sanity-articles",
  "sanity-categories",
  "sanity-homepage",
  "sanity-redirects",
];

const categoryPagePaths = [
  "/aktualitet",
  "/bote",
  "/edukim",
  "/ekonomi",
  "/histori",
  "/kosove",
  "/kulture",
  "/politike",
  "/rajoni",
  "/shendet",
  "/shkence",
  "/shqiperi",
  "/showbiz",
  "/sport",
  "/teknologji",
  "/turizem",
];

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;

  if (!secret) {
    return NextResponse.json(
      {error: "SANITY_REVALIDATE_SECRET is not configured"},
      {status: 503},
    );
  }

  const rawBody = await request.text();
  const signature = request.headers.get(SIGNATURE_HEADER_NAME);

  if (!signature || !(await isValidSignature(rawBody, signature, secret))) {
    return NextResponse.json({error: "Invalid webhook signature"}, {status: 401});
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({error: "Webhook payload must be valid JSON"}, {status: 400});
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return NextResponse.json({error: "Webhook payload must be a JSON object"}, {status: 400});
  }

  for (const tag of cacheTags) {
    revalidateTag(tag, {expire: 0});
  }

  revalidatePath("/", "page");
  revalidatePath("/lajme", "page");
  revalidatePath("/sitemap.xml");
  revalidatePath("/[category]", "page");
  revalidatePath("/[category]/[slug]", "page");
  for (const path of categoryPagePaths) {
    revalidatePath(path);
  }

  return NextResponse.json({revalidated: true});
}
