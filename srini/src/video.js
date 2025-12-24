// VideoPreview.jsx (React)
import React, { useState } from "react";

export default function VideoPreview({ apiKey }) {
  const [videoId, setVideoId] = useState("");
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState("");

  const getVideoIdFromUrl = (url) => {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtu.be")) return u.pathname.slice(1);
      return new URLSearchParams(u.search).get("v");
    } catch {
      return url; // allow direct ID
    }
  };

  async function fetchMeta(id) {
    setError("");
    setMeta(null);
    if (!id) return setError("Enter a video id or URL");
    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?id=${id}&part=snippet,contentDetails,status&key=${apiKey}`
      );
      const data = await res.json();
      if (!data.items || data.items.length === 0) {
        setError("Video not found or API key restricted.");
        return;
      }
      setMeta(data.items[0]);
    } catch (e) {
      setError("Failed to fetch metadata.");
    }
  }

  const handlePreview = () => {
    const id = getVideoIdFromUrl(videoId.trim());
    fetchMeta(id);
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl mb-3">YouTube HQ preview (legal)</h2>
      <input
        className="w-full p-2 border rounded mb-2"
        placeholder="Paste YouTube URL or ID"
        value={videoId}
        onChange={(e) => setVideoId(e.target.value)}
      />
      <button onClick={handlePreview} className="px-3 py-1 bg-blue-600 text-white rounded">Preview</button>

      {error && <div className="mt-3 text-red-600">{error}</div>}

      {meta && (
        <div className="mt-4">
          <h3 className="text-xl">{meta.snippet.title}</h3>
          <p className="text-sm text-gray-600">{meta.snippet.channelTitle}</p>

          <div className="mt-3">
            <iframe
              title="youtube-player"
              width="100%"
              height="480"
              src={`https://www.youtube.com/embed/${meta.id}?rel=0&vq=hd1080`}
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <p className="mt-2">{meta.snippet.description}</p>
          <p className="mt-1 text-sm">License: {meta.status.license}</p>

          {meta.status.license === "creativeCommon" && (
            <div className="mt-2 text-green-700">This is Creative Commons — check license terms before reuse.</div>
          )}
        </div>
      )}
    </div>
  );
}
