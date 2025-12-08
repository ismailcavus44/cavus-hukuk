"use client";

import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
}

export default function VideoModal({ isOpen, onClose, videoUrl }: VideoModalProps) {
  // YouTube URL'ini embed formatına çevir
  const getEmbedUrl = (url: string) => {
    let videoId = '';
    
    // https://youtu.be/RKR9_KLctNQ formatı
    if (url.includes('youtu.be/')) {
      const match = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
      videoId = match ? match[1] : '';
    }
    // https://www.youtube.com/watch?v=RKR9_KLctNQ formatı
    else if (url.includes('youtube.com/watch')) {
      const match = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
      videoId = match ? match[1] : '';
    }
    // Zaten embed formatındaysa video ID'yi çıkar
    else if (url.includes('youtube.com/embed/')) {
      const match = url.match(/embed\/([a-zA-Z0-9_-]+)/);
      videoId = match ? match[1] : '';
    }
    
    if (videoId) {
      // En basit embed URL'i - hiçbir ek parametre yok
      return `https://www.youtube.com/embed/${videoId}`;
    }
    
    return url;
  };

  const embedUrl = getEmbedUrl(videoUrl);

  // ESC tuşu ile kapatma
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Scroll'u engelle
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[9999] p-4"
      onClick={onClose}
    >
      <div 
        className="relative bg-black rounded w-full max-w-5xl aspect-video z-[10000]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Kapat Butonu */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
          aria-label="Videoyu kapat"
        >
          <X size={32} />
        </button>

        {/* YouTube Video Embed */}
        <iframe
          src={embedUrl}
          className="w-full h-full rounded border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          title="YouTube video player"
          loading="lazy"
        />
        
        {/* Hata durumunda alternatif mesaj */}
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 text-white text-center p-4 rounded" style={{ display: 'none' }} id="video-error">
          <div>
            <p className="text-lg font-semibold mb-2">Video yüklenemedi</p>
            <p className="text-sm text-gray-300 mb-4">
              Video embed izinlerinin açık olduğundan emin olun.
            </p>
            <a 
              href={`https://www.youtube.com/watch?v=${embedUrl.split('/embed/')[1]?.split('?')[0] || ''}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-500 hover:text-red-400 underline"
            >
              Videoyu YouTube'da aç
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

