import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongo";

function isValidUrl(url: string) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  const { url, alias } = await req.json();

  if (!url || !alias) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  if (!isValidUrl(url)) {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }

  const client = await clientPromise;
  const db = client.db("urlshortener");

  // Check alias
  const existing = await db.collection("links").findOne({ alias });
  if (existing) {
    return NextResponse.json({ error: "Alias already taken" }, { status: 400 });
  }

  await db.collection("links").insertOne({
    alias,
    url,
    createdAt: new Date()
  });

  return NextResponse.json({ shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/${alias}` });
}
