'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import OptimizedImage from '@/components/ui/OptimizedImage';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  slug: string;
  author: string;
  date: string;
  categories: string;
}

const TicaretBlogSlider = () => {
  const [yazilar, setYazilar] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchTicaretBlogs = async () => {
      try {
        const { data, error } = await supabase
          .from('blog_yazilari')
          .select('*')
          .eq('show_on_ticaret_page', true)
          .order('date', { ascending: false })
          .limit(12);

        if (error) {
          console.error('Blog yazıları yüklenirken hata:', error);
          return;
        }

        setYazilar(data || []);
      } catch (error) {
        console.error('Blog yazıları yüklenirken hata:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTicaretBlogs();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = 400;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (loading) {
    return (
      <div className="flex gap-6 overflow-hidden">
        {[...Array(3)].map((_, index) => (
          <div key={index} className="flex-shrink-0 w-[380px] bg-white rounded border border-gray-200 overflow-hidden animate-pulse">
            <div className="h-52 bg-gray-200"></div>
            <div className="p-6">
              <div className="h-4 bg-gray-200 rounded mb-3"></div>
              <div className="h-4 bg-gray-200 rounded mb-3 w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (yazilar.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">
          Henüz bu sayfada gösterilecek blog yazısı bulunmuyor.
        </p>
        <p className="text-gray-400 text-sm mt-2">
          Admin panelinden blog yazılarını &quot;Ticaret Hukuku Sayfasında Göster&quot; olarak işaretleyebilirsiniz.
        </p>
      </div>
    );
  }

  return (
    <div className="relative px-16">
      {/* Sol Ok */}
      <button
        onClick={() => scroll('left')}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
        aria-label="Önceki"
      >
        <ChevronLeft className="w-6 h-6 text-gray-700" />
      </button>

      {/* Slider Container */}
      <div
        ref={sliderRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {yazilar.map((yazi) => (
          <Link
            key={yazi.id}
            href={`/${yazi.slug || yazi.id}`}
            className="flex-shrink-0 w-[380px] bg-white rounded border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group"
          >
            {/* Görsel */}
            <div className="relative h-52 w-full overflow-hidden">
              {yazi.image ? (
                <OptimizedImage
                  src={yazi.image}
                  alt={yazi.title}
                  width={380}
                  height={208}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="380px"
                />
              ) : (
                <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                  <Calendar className="w-12 h-12 text-gray-300" />
                </div>
              )}
            </div>

            {/* İçerik */}
            <div className="p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
                {yazi.title}
              </h3>
              <p className="text-gray-700 text-sm font-medium mb-3">
                Av. İsmail Çavuş
              </p>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {yazi.excerpt
                  ? yazi.excerpt.replace(/&nbsp;/g, ' ').substring(0, 120) + (yazi.excerpt.length > 120 ? '...' : '')
                  : 'Blog yazısının özeti burada görünecek...'}
              </p>
              <div className="flex items-center text-sm text-gray-500">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{new Date(yazi.date).toLocaleDateString('tr-TR')}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Sağ Ok */}
      <button
        onClick={() => scroll('right')}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200"
        aria-label="Sonraki"
      >
        <ChevronRight className="w-6 h-6 text-gray-700" />
      </button>
    </div>
  );
};

export default TicaretBlogSlider;

