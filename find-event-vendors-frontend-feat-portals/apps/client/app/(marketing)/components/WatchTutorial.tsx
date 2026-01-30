'use client';

import React, { useEffect, useState } from 'react';
import { getVideo } from '../../../lib/blog-services';
import type { VideoData } from '../../../lib/types';

export default function WatchTutorial() {
  const [video, setVideo] = useState<VideoData | null>(null);

  useEffect(() => {
    getVideo().then(setVideo);
  }, []);

  if (!video) return <p>Loading video...</p>;

  // Prefer explicit video.url (could be a YouTube link), else use uploaded file URL
  const raw = video.url ?? (video.upload && (video.upload.data?.attributes?.url as string | undefined))

  const toEmbedUrl = (u?: string | null) => {
    if (!u) return null
    try {
      const parsed = new URL(u)
      const host = parsed.hostname.toLowerCase()
      // youtube.com/watch?v=ID
      if (host.includes('youtube.com')) {
        const v = parsed.searchParams.get('v')
        if (v) {
          const si = parsed.searchParams.get('si')
          return `https://www.youtube.com/embed/${v}${si ? `?si=${encodeURIComponent(si)}` : ''}`
        }
      }
      // youtu.be/ID
      if (host === 'youtu.be') {
        const id = parsed.pathname.split('/').filter(Boolean).pop()
        if (id) return `https://www.youtube.com/embed/${id}`
      }
      // already an embed link
      if (u.includes('youtube.com/embed')) return u
      return u
    } catch {
      // fallback: if it's a youtu.be short link without protocol
      if (u.startsWith('youtu.be/')) {
        const id = u.split('/').pop()
        if (id) return `https://www.youtube.com/embed/${id}`
      }
      return u
    }
  }

  const videoSrc = toEmbedUrl(raw)
  const isYouTube = Boolean(videoSrc && videoSrc.includes('youtube.com/embed'))

  return (
    <div className="max-w-6xl mx-auto pb-10">
      <h2 className="text-xl font-bold mb-4">{video.title}</h2>

      {videoSrc ? (
        isYouTube ? (
          <iframe
            width="100%"
            height="500"
            src={videoSrc}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="rounded-lg shadow-lg"
          />
        ) : (
          <video
            src={videoSrc}
            controls
            className="w-full h-auto rounded-lg shadow-lg"
          />
        )
      ) : (
        <p>No video available</p>
      )}
    </div>
  );
}
