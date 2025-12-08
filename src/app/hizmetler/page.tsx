import type { Metadata } from 'next';
import React, { useMemo } from 'react';
import Link from 'next/link';
import { ChevronRight, Heart, Briefcase, Shield, Building2, Scale, Users, Award, Clock, CheckCircle } from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';

import AIChatbot from '@/components/ui/AIChatbot';
import { hizmetler } from '@/data';
import { BreadcrumbSchema, WebPageSchema, ServiceCatalogSchema } from '@/components/seo';
import { BASE_URL, ORG_NAME, IDS } from '@/components/seo/constants';

export const metadata: Metadata = {
  title: 'Hizmet Alanlarımız',
  description: 'Avukat İsmail Çavuş tarafından sunulan ceza, boşanma, iş ve ticaret hukuku alanlarındaki profesyonel avukatlık hizmetlerini hemen inceleyin.',
  keywords: 'Çavuş Hukuk Bürosu, Av. İsmail Çavuş, Ankara Avukat, İş Hukuku, Ceza Hukuku, Aile Hukuku, İdare Hukuku, Gayrimenkul Hukuku, Tazminat Hukuku, Boşanma, Ticaret Hukuku',
  openGraph: {
    title: 'Hizmet Alanlarımız',
    description: 'Avukat İsmail Çavuş tarafından sunulan ceza, boşanma, iş ve ticaret hukuku alanlarındaki profesyonel avukatlık hizmetlerini hemen inceleyin.',
    type: 'website',
    locale: 'tr_TR',
    url: 'https://www.ismailcavus.av.tr/hizmetler',
    siteName: 'Çavuş Hukuk Bürosu',
    images: [
      {
        url: 'https://www.ismailcavus.av.tr/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Çavuş Hukuk Bürosu Hizmet Alanları',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hizmet Alanlarımız - Çavuş Hukuk Bürosu',
    description: 'Avukat İsmail Çavuş tarafından sunulan ceza, boşanma, iş ve ticaret hukuku alanlarındaki profesyonel avukatlık hizmetlerini hemen inceleyin.',
    images: ['https://www.ismailcavus.av.tr/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.ismailcavus.av.tr/hizmetler',
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
  },
};

const HizmetlerPage = () => {
  // Hizmetler verilerini useMemo ile optimize et - LCP için kritik
  const hizmetler = useMemo(() => [
    {
      id: 'ticaret-hukuku',
      baslik: 'Ticaret Hukuku',
      aciklama: 'Ticari sözleşmeler, şirketler arası uyuşmazlıklar, ticari alacak tahsili ve kurumsal danışmanlık hizmetleri.',
      icon: Briefcase,
      link: '/ticaret-hukuku-avukati',
      detaylar: [
        'Ticari sözleşmelerin hazırlanması ve revizesi',
        'Şirketler arası uyuşmazlıkların çözümü',
        'Ticari alacak tahsili ve icra takibi',
        'KVKK ve uyum danışmanlığı',
        'Ortaklık ilişkileri ve hisse devri',
        'Ticari ceza dosyaları'
      ],
      ozellikler: [
        'Ticaret hukuku alanında uzmanlık',
        'Kurumsal danışmanlık hizmeti',
        'Önleyici hukuk yaklaşımı',
        'Şirket odaklı çözümler'
      ]
    },
    {
      id: 'vergi-hukuku',
      baslik: 'Vergi Hukuku',
      aciklama: 'Vergi uyuşmazlıkları, vergi davaları, idari itirazlar ve vergi cezalarına karşı savunma hizmetleri.',
      icon: Building2,
      link: '/hizmetler/vergi-hukuku',
      detaylar: [
        'Vergi uyuşmazlıklarında temsil',
        'Vergi davaları ve itiraz süreçleri',
        'Vergi incelemesi savunması',
        'Vergi cezalarına karşı hukuki destek',
        'Vergi planlaması danışmanlığı',
        'Transfer fiyatlandırması hukuku'
      ],
      ozellikler: [
        'Vergi hukuku alanında uzmanlık',
        'Mali müşavirlerle entegre çalışma',
        'Stratejik hukuki danışmanlık',
        'Müvekkil haklarının korunması'
      ]
    },
    {
      id: 'is-hukuku',
      baslik: 'İş Hukuku',
      aciklama: 'İşçi-işveren uyuşmazlıkları, iş sözleşmeleri, iş güvenliği ve sosyal güvenlik konularında hukuki danışmanlık.',
      icon: Shield,
      link: '/hizmetler/is-hukuku',
      detaylar: [
        'İş sözleşmesi hazırlama ve müzakereler',
        'İşçi alacakları ve tazminat hesaplamaları',
        'İşe iade davaları',
        'İş kazası ve meslek hastalığı davaları',
        'Toplu iş hukuku ve sendika işlemleri',
        'Sosyal güvenlik hukuku danışmanlığı'
      ],
      ozellikler: [
        'İş hukuku alanında hizmet',
        'İş hukuku danışmanlığı',
        'Dava süreci yönetimi',
        'Müvekkil haklarının korunması'
      ]
    },
    {
      id: 'ceza-hukuku',
      baslik: 'Ceza Hukuku',
      aciklama: 'Ceza davalarında savunma, soruşturma ve kovuşturma süreçlerinde hukuki danışmanlık ve temsil.',
      icon: Heart,
      link: '/hizmetler/ceza-hukuku',
      detaylar: [
        'Ceza davalarında savunma',
        'Soruşturma ve kovuşturma süreçleri',
        'Beyaz yaka suçları savunması',
        'Mali suçlar ve uyuşturucu suçları',
        'Şiddet suçları savunması',
        'Ceza hukuku danışmanlığı'
      ],
      ozellikler: [
        'Ceza hukuku alanında uzmanlık',
        'Savunma stratejisi geliştirme',
        'Delil toplama ve değerlendirme',
        'Müvekkil haklarının korunması'
      ]
    },
    {
      id: 'idare-hukuku',
      baslik: 'İdare Hukuku',
      aciklama: 'Kamu kurumları ile vatandaşlar arasındaki uyuşmazlıklarda hukuki danışmanlık ve temsil.',
      icon: Scale,
      link: '/hizmetler/idare-hukuku',
      detaylar: [
        'İdari işlemlerin iptali davaları',
        'Tam yargı davaları',
        'Kamu personeli hukuku danışmanlığı',
        'Vergi uyuşmazlıkları',
        'İdari yargı süreçleri',
        'Kamu hukuku danışmanlığı'
      ],
      ozellikler: [
        'İdare hukuku alanında uzmanlık',
        'Kamu hukuku danışmanlığı',
        'İdari süreç yönetimi',
        'Vatandaş haklarının korunması'
      ]
    },
    {
      id: 'miras-hukuku',
      baslik: 'Miras Hukuku',
      aciklama: 'Miras davaları, vasiyetname, miras paylaşımı ve miras hukuku konularında danışmanlık.',
      icon: Scale,
      link: '/hizmetler/miras-hukuku',
      detaylar: [
        'Vasiyetname hazırlama ve düzenleme',
        'Mirasçılık belgesi işlemleri',
        'Miras paylaşımı ve tenkis davaları',
        'Mirasın reddi ve mirasçılıktan çıkarma',
        'Miras davaları ve uyuşmazlık çözümü',
        'Dijital varlıkların miras hukuku'
      ],
      ozellikler: [
        'Miras hukuku alanında hizmet',
        'Miras hukuku danışmanlığı',
        'Vasiyetname hizmeti',
        'Müvekkil odaklı yaklaşım'
      ]
    }
  ], []);

  return (
    <>


      <main className="bg-white min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-white py-4 relative z-10 border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-6">
            <Breadcrumb 
              items={[
                { label: 'Hizmet Alanlarımız' }
              ]} 
            />
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative py-8 bg-white">
          <div className="relative max-w-6xl mx-auto px-6">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4 text-red-600">
                Hizmet Alanlarımız
              </h1>
              <p className="text-lg max-w-2xl mx-auto leading-relaxed text-gray-600">
                Deneyimli avukatlarımız, çeşitli hukuk alanlarında size kapsamlı danışmanlık hizmeti sunmaktadır.
                Her alanda uzmanlaşmış ekibimizle hukuki sorunlarınıza profesyonel çözümler üretiyoruz.
              </p>
            </div>
          </div>
        </section>

        {/* Hizmetler Grid - CLS için optimize edilmiş */}
        <section aria-labelledby="hizmetler-baslik" className="max-w-6xl mx-auto px-6">
          <h2 id="hizmetler-baslik" className="sr-only">Hizmet Alanlarımız</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {hizmetler.map((hizmet) => {
              const IconComponent = hizmet.icon;
              
              return (
                <article key={hizmet.id} className="group h-full">
                  <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-red-200 h-full flex flex-col">
                  {/* Header */}
                  <header className="flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 rounded-xl flex items-center justify-center shadow-sm" aria-hidden="true">
                        <IconComponent size={36} className="text-red-600" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-gray-900 mb-2">{hizmet.baslik}</h3>
                        <p className="text-gray-600 leading-relaxed">{hizmet.aciklama}</p>
                      </div>
                    </div>
                  </header>

                  {/* Detaylar */}
                  <section className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Hizmet Kapsamı</h4>
                    <ul className="space-y-2" role="list">
                      {hizmet.detaylar.map((detay, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle size={16} className="text-red-600 mt-1 flex-shrink-0" aria-hidden="true" />
                          <span className="text-gray-600">{detay}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* Özellikler */}
                  <section className="mb-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Sürece Yaklaşımımız</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3" role="list">
                      {hizmet.ozellikler.map((ozellik, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Award size={14} className="text-red-500 flex-shrink-0" aria-hidden="true" />
                          <span className="text-sm text-gray-600">{ozellik}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* CTA Button */}
                  <footer className="flex justify-between items-center pt-6 border-t border-gray-100 mt-auto">
                    <Link
                      href={hizmet.link}
                      className="inline-flex items-center px-6 py-3 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                      aria-label={`${hizmet.baslik} hakkında detaylı bilgi`}
                    >
                      Detaylı Bilgi
                      <ChevronRight size={16} className="ml-2" aria-hidden="true" />
                    </Link>
                    <div className="text-sm text-gray-500">
                      <Clock size={14} className="inline mr-1" aria-hidden="true" />
                      Etkili Çözüm
                    </div>
                  </footer>
                </div>
              </article>
            );
          })}
          </div>
        </section>

      </main>

      <AIChatbot />

      {/* SEO Schemas */}
      <WebPageSchema
        title="Hizmet Alanlarımız"
        description="Avukat İsmail Çavuş tarafından sunulan ceza, boşanma, iş ve ticaret hukuku alanlarındaki profesyonel avukatlık hizmetlerini hemen inceleyin."
        url={`${BASE_URL}/hizmetler`}
        isPartOf={IDS.website}
        about={IDS.organization}
        breadcrumbId={`${BASE_URL}/hizmetler#breadcrumb`}
      />

      <BreadcrumbSchema 
        items={[
          { name: 'Ana Sayfa', url: BASE_URL },
          { name: 'Hizmetler', url: `${BASE_URL}/hizmetler` }
        ]}
        url={`${BASE_URL}/hizmetler`}
      />

      <ServiceCatalogSchema
        name={`${ORG_NAME} Hizmet Kataloğu`}
        description="Ankara'da sunulan hukuki hizmetler"
        url={`${BASE_URL}/hizmetler`}
        services={[
          {
            '@type': 'Service' as const,
            name: 'Trafik Değer Kaybı',
            description: 'Araç değer kaybı tazminatı ve sigorta tahkim süreçleri',
            serviceType: 'Trafik Değer Kaybı',
            alternateName: 'Araç değer kaybı',
            providerId: IDS.local
          },
          {
            '@type': 'Service' as const,
            name: 'Trafik Kazası Tazminat (Yaralamalı-Ölümlü)',
            description: 'Yaralamalı ve ölümlü trafik kazası tazminat davaları',
            serviceType: 'Trafik Kazası Tazminatı',
            alternateName: 'Yaralamalı-Ölümlü Trafik Kazası Tazminatı',
            providerId: IDS.local
          },
          {
            '@type': 'Service' as const,
            name: 'İş Kazası',
            description: 'İş kazası tazminatı ve SGK süreçleri',
            serviceType: 'İş Kazası',
            alternateName: 'İş Kazası Tazminatı',
            providerId: IDS.local
          },
          {
            '@type': 'Service' as const,
            name: 'Ceza Hukuku',
            description: 'Soruşturma ve kovuşturma süreçlerinde savunma',
            serviceType: 'Ceza Hukuku',
            alternateName: 'Soruşturma/Kovuşturma Savunması',
            providerId: IDS.local
          }
        ]}
      />
    </>
  );
};

export default HizmetlerPage; 