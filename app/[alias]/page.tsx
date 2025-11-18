import clientPromise from "../../lib/mongo";
import { redirect } from "next/navigation";

export default async function AliasPage({
  params,
}: {
  params: Promise<{ alias: string }>;
}) {
  const { alias } = await params;

  const client = await clientPromise;
  const db = client.db("urlshortener");

  const entry = await db.collection("links").findOne({ alias });

  if (!entry) {
    return <h1 className="text-center mt-20 text-red-600">Alias not found</h1>;
  }

  redirect(entry.url);
}