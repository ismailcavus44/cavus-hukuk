"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Play, Check } from 'lucide-react';
import VideoModal from './VideoModal';

export default function VideoSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  // Video ID'yi direkt kullan - RKR9_KLctNQ
  const videoId = 'RKR9_KLctNQ';
  const videoUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <>
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Sol - Görsel + Video Butonu */}
            <div className="relative">
              <div className="aspect-[4/3] rounded overflow-hidden border border-gray-200">
                <Image
                  src="/images/video-kapak.webp"
                  alt="Neden bir avukatla çalışmalısınız - Çavuş Hukuk Bürosu"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Mavi Overlay */}
                <div className="absolute inset-0 bg-[#1C2A39]/50 rounded pointer-events-none"></div>
                {/* Video Play Butonu */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setIsModalOpen(true);
                    }}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-[#1C2A39] rounded-full flex items-center justify-center hover:bg-[#253545] transition-colors group cursor-pointer pointer-events-auto z-10"
                    aria-label="Videoyu oynat"
                    type="button"
                  >
                    <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white ml-1 group-hover:scale-110 transition-transform" fill="white" />
                  </button>
                </div>
              </div>
            </div>

            {/* Sağ - İçerik */}
            <div>
              <span className="text-red-600 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3 sm:mb-4 block">
                Neden bir avukatla çalışmalısınız?
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#121C2A] mb-4 sm:mb-6 leading-tight">
                Ticaret Hukuku Süreçlerinde Bilgi ve Değerlendirme
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 sm:mb-8">
                Ticaret hukuku kapsamında şirketlerin sözleşme hazırlığı, ticari uyuşmazlık süreçleri, alacak yönetimi ve kurumsal risklerin değerlendirilmesine ilişkin hukuki ihtiyaçları bu bölümde ele alıyoruz. Şirketlerin ticari faaliyetleri boyunca karşılaşabileceği sözleşmesel riskler, ödeme süreçleri ve ticari ilişkilerle ilgili konularda gerekli hukuki değerlendirmeler yapılarak süreçlerin mevzuata uygun şekilde ilerlemesi sağlanır. Ticaret ve şirketler hukuku kapsamındaki bu çalışmalar, işletmelerin ticari süreçlerini daha öngörülebilir ve düzenli bir çerçevede sürdürmesine katkı sunar.
              </p>

              {/* Bullet Points */}
              <ul className="space-y-3 sm:space-y-4 list-none">
                <li className="flex items-center gap-3 sm:gap-4">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#1C2A39] rounded-full flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" strokeWidth={3} />
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 font-medium m-0">Müvekkil Odaklı Çözümler ve Sonuçlar</p>
                </li>
                <li className="flex items-center gap-3 sm:gap-4">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#1C2A39] rounded-full flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" strokeWidth={3} />
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 font-medium m-0">Esnek, Değer Odaklı Yaklaşım</p>
                </li>
                <li className="flex items-center gap-3 sm:gap-4">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#1C2A39] rounded-full flex items-center justify-center flex-shrink-0" aria-hidden="true">
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" strokeWidth={3} />
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 font-medium m-0">Müvekkiller için güncellenmiş yasal risk uyarıları</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <VideoModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        videoUrl={videoUrl}
      />
    </>
  );
}

