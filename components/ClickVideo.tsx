'use client';

import { useState } from 'react';
import { useT } from '@/components/I18n';

/** A picture with a play button. The video itself is only downloaded after the click. */
export default function ClickVideo({ src, poster, title, className = '' }: {
  src: string; poster: string; title: string; className?: string;
}) {
  const t = useT();
  const [playing, setPlaying] = useState(false);

  return (
    <div data-video={src} className={`relative overflow-hidden bg-black ${className}`}>
      {playing ? (
        <video src={src} poster={poster} controls autoPlay playsInline aria-label={title} className="absolute inset-0 w-full h-full object-contain" />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`${t("Play video")}: ${title}`}
          className="group absolute inset-0 w-full h-full cursor-pointer focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <img src={poster} alt="" loading="lazy" className="w-full h-full object-cover" />
          <span className="absolute left-4 bottom-4 flex items-center justify-center w-16 h-16 rounded-full bg-[#E30F13] text-white group-hover:bg-[#b80c10] transition-colors">
            <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 ml-1"><path d="M7 4.5v15l12-7.5z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
