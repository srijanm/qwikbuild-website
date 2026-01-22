"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";

interface MediaDisplayProps {
  src?: string;
  type?: "image" | "video";
  alt?: string;
  poster?: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  showPlayButton?: boolean;
  placeholder?: string;
}

export default function MediaDisplay({
  src,
  type = "image",
  alt = "",
  poster,
  className = "",
  fill = true,
  width,
  height,
  autoPlay = true,
  loop = true,
  muted = true,
  showPlayButton = false,
  placeholder = "Media",
}: MediaDisplayProps) {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [hasError, setHasError] = useState(false);

  // Show placeholder if no src or error
  if (!src || hasError) {
    return (
      <div className={`flex items-center justify-center bg-gray-100 ${className}`}>
        <div className="text-center p-4">
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-3">
            <Play className="w-6 h-6 text-gray-400 ml-1" />
          </div>
          <p className="text-sm text-gray-500">{placeholder}</p>
        </div>
      </div>
    );
  }

  // Render video
  if (type === "video") {
    return (
      <div className={`relative ${className}`}>
        <video
          src={src}
          poster={poster}
          autoPlay={autoPlay}
          loop={loop}
          muted={muted}
          playsInline
          className="w-full h-full object-cover"
          onError={() => setHasError(true)}
        />
        {showPlayButton && !isPlaying && (
          <button
            onClick={() => setIsPlaying(true)}
            className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors"
          >
            <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
              <Play className="w-6 h-6 text-gray-800 ml-1" />
            </div>
          </button>
        )}
      </div>
    );
  }

  // Render image
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover ${className}`}
        onError={() => setHasError(true)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width || 800}
      height={height || 600}
      className={`object-cover ${className}`}
      onError={() => setHasError(true)}
    />
  );
}
