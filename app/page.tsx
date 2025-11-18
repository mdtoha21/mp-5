"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setShortUrl("");

    const res = await fetch("/api/shorten", {
      method: "POST",
      body: JSON.stringify({ url, alias }),
    });

    const data = await res.json();
    console.log(data);

    if (!res.ok) {
      setError(data.error);
    } else {
      setShortUrl(data.shortUrl);
    }
  }

  return (
    <main className="flex flex-col items-center pt-20 space-y-5">
      <h1 className="text-4xl font-bold">URL Shortener</h1>

      <form onSubmit={handleSubmit} className="flex flex-col space-y-3 w-64">
        <input
          className="border p-2 rounded"
          placeholder="Full URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <input
          className="border p-2 rounded"
          placeholder="Alias"
          value={alias}
          onChange={(e) => setAlias(e.target.value)}
        />
        <button className="bg-blue-600 text-white p-2 rounded">
          Shorten
        </button>
      </form>

      {error && <p className="text-red-600">{error}</p>}

      {shortUrl && (
        <div className="flex flex-col items-center">
          <p className="font-semibold">Your short URL:</p>
          <button
            className="underline text-blue-600"
            onClick={() => navigator.clipboard.writeText(shortUrl)}
          >
            {shortUrl}
          </button>
        </div>
      )}
    </main>
  );
}
