import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  FileText, 
  Scale, 
  TrendingUp, 
  Shield, 
  Users, 
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  Clock,
  Building2,
  Briefcase,
  FileCheck,
  AlertCircle,
  MessageSquare,
  Award,
  Newspaper
} from 'lucide-react';
import Breadcrumb from '@/components/ui/Breadcrumb';
import TicaretBlogSlider from '@/components/ui/TicaretBlogSlider';
import SoruFormu from '@/components/ui/SoruFormu';
import VideoSection from '@/components/ui/VideoSection';
import { BreadcrumbSchema, FAQSchema, ServiceSchema, WebPageSchema } from '@/components/seo';
import { BASE_URL, IDS, PHONE, EMAIL, ADDRESS } from '@/components/seo/constants';

const pageUrl = `${BASE_URL}/ticaret-hukuku-avukati`;

export const metadata: Metadata = {
  title: {
    absolute: 'Ticaret Hukuku Avukatı - Av. İsmail Çavuş',
  },
  description:
    'Ankara\'da ticaret ve şirketler hukuku alanında sözleşme, şirket kuruluşu, alacak tahsili ve ticari uyuşmazlıklar için uzman avukatlık ve danışmanlık hizmeti.',
  keywords:
    'ticaret hukuku avukatı, ticari sözleşme avukatı, ticari alacak tahsili, ticaret hukuku danışmanlığı, ticaret hukuku ankara, şirket danışmanlığı',
  openGraph: {
    title: 'Ticaret Hukuku Avukatı - Av. İsmail Çavuş',
    description:
      'Ticari sözleşmeler, şirketler arası uyuşmazlıklar, ticari alacak tahsili ve kurumsal danışmanlık alanlarında uzman ticaret hukuku avukatı.',
    url: pageUrl,
    type: 'website',
    locale: 'tr_TR',
    siteName: 'Çavuş Hukuk Bürosu',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ticaret Hukuku Avukatı - Av. İsmail Çavuş',
    description:
      'Şirketlere yönelik ticari sözleşme, alacak tahsili ve uyuşmazlık yönetiminde stratejik hukuki danışmanlık.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: pageUrl,
  },
  other: {
    'article:section': 'Hukuki Hizmetler',
    'article:tag': 'ticaret hukuku, ticari sözleşmeler, ticari alacak tahsili',
  },
};

const hizmetler = [
  {
    icon: FileText,
    title: 'Ticari Sözleşmeler',
    description: 'Tedarik, distribütörlük, hizmet ve çerçeve sözleşmelerinin hazırlanması, revizyonu ve müzakeresi.',
    features: ['Sözleşme hazırlama', 'Cezai şart analizi', 'Risk değerlendirmesi'],
    image: '/images/ticari-sozlesme.webp'
  },
  {
    icon: Scale,
    title: 'Uyuşmazlık Yönetimi',
    description: 'Şirketler arası ticari uyuşmazlıkların arabuluculuk, ihtiyati tedbir ve dava yoluyla çözümü.',
    features: ['Arabuluculuk', 'İhtiyati tedbir', 'Dava yönetimi'],
    image: '/images/uyusmazlik-yonetimi.webp'
  },
  {
    icon: TrendingUp,
    title: 'Alacak Tahsili',
    description: 'Ticari alacakların tahsili, icra takibi, kambiyo senetleri ve borç yapılandırma süreçleri.',
    features: ['İcra takibi', 'Kambiyo takibi', 'Borç yapılandırma'],
    image: '/images/alacak-tahsili.webp'
  },
  {
    icon: Shield,
    title: 'KVKK Danışmanlığı',
    description: 'Kişisel verilerin korunması, veri işleme haritaları ve uyum programlarının kurulması.',
    features: ['Veri haritaları', 'Aydınlatma metinleri', 'Uyum programları'],
    image: '/images/kvkk.webp'
  },
  {
    icon: Users,
    title: 'Ortaklık Hukuku',
    description: 'Ortaklık anlaşmaları, hisse devri, yönetim değişiklikleri ve iç ihtilafların çözümü.',
    features: ['Ortaklık sözleşmeleri', 'Hisse devri', 'İhtilaf çözümü'],
    image: '/images/ortaklik.webp'
  },
  {
    icon: Briefcase,
    title: 'Ticari Ceza Hukuku',
    description: 'İhale suçları, sahtecilik, güveni kötüye kullanma ve dolandırıcılık dosyalarında savunma.',
    features: ['Savunma stratejisi', 'Delil yönetimi', 'Süreç takibi'],
    image: '/images/ticari-ceza.webp'
  }
];

const surecAdimlar = [
  {
    number: '01',
    title: 'Hukuki Durum ve Sözleşme Analizi',
    description: 'Şirketin ticari faaliyetleri, ticari sözleşmeleri, alacak ilişkileri ve mevcut uyuşmazlıkları incelenir. Risk doğuran noktalar tespit edilir ve ticaret hukuku çerçevesinde değerlendirme yapılır.'
  },
  {
    number: '02',
    title: 'Ticari Risklerin Belirlenmesi ve Yol Haritası',
    description: 'Sözleşme envanteri, ödeme süreçleri, ticari kayıtlar ve taraf ilişkileri incelenerek şirket için hukuki risk alanları belirlenir. Alacak tahsili, ticari dava süreçleri ve uyuşmazlık yönetimi için plan oluşturulur.'
  },
  {
    number: '03',
    title: 'Hukuki Süreçlerin Uygulanması',
    description: 'Hazırlanan yol haritası doğrultusunda sözleşme hazırlama ve inceleme, alacak takibi, ihtar süreçleri, ticari dava dosyalarının takibi ve şirket içi hukuki işlemler yürütülür. Her adım ticaret hukuku hükümlerine uygun şekilde ilerler.'
  },
  {
    number: '04',
    title: 'Düzenli Bilgilendirme ve Süreç Takibi',
    description: 'Devam eden ticari uyuşmazlıklar, ödeme süreçleri, sözleşme revizyonları ve dava aşamaları düzenli olarak raporlanır. Şirket yönetimi süreç hakkında bilgilendirilir ve gerekli hukuki güncellemeler paylaşılır.'
  }
];

const faqData = [
  {
    question: 'Ticaret hukuku avukatı hangi konularda şirketlere destek olur?',
    answer:
      'Ticaret hukuku avukatı, şirketlerin sözleşme hazırlığı ve müzakeresi, ticari ilişki yönetimi, alacak tahsili süreçleri, şirket ortaklık yapısı, yönetim kurulu kararları, birleşme–devralma işlemleri ve ticari uyuşmazlıkların çözümü gibi tüm kritik alanlarında hukuki destek sağlar. Ayrıca Ankara ticaret hukuku avukatı perspektifiyle yerel mahkeme uygulamaları, sektörel regülasyonlar, risk analizi, uyum süreçleri, yatırımcı ilişkileri ve kurumsal yönetim gerekliliklerinin doğru şekilde uygulanmasına katkı sunar.',
  },
  {
    question: 'Ticari alacak tahsilinde hangi yöntemler uygulanır?',
    answer:
      'Ticari alacakların tahsilinde öncelik, şirketler için en hızlı ve düşük maliyetli çözümü sunan müzakere ve yapılandırma sürecidir. Sonuç alınamazsa; ilamsız icra takibi, kambiyo senetlerine dayalı takip, ihtiyati haciz, ticari rehin uygulamaları ve gerekli hâllerde genel mahkemelerde ticari dava açılması gündeme gelir. Profesyonel bir ticari alacak tahsili avukatı, süreci hem hukuken hem finansal açıdan optimize ederek tahsilat oranını artırır ve şirketi gereksiz zaman kaybından korur.',
  },
  {
    question: 'Şirket içi hukuki denetim ne sıklıkla yapılmalıdır?',
    answer:
      'Şirketlerde hukuki risklerin minimize edilmesi için ticaret hukuku danışmanlığı kapsamında yılda en az bir veya iki kez kapsamlı iç hukuk denetimi yapılması önerilir. Sözleşme hacmi yüksek, hızlı büyüyen, regülasyon yoğun (fintek, sağlık, lojistik, e-ticaret vb.) sektörlerde ise üçer aylık periyodik mini denetimler, sözleşme revizyonları ve uyum kontrolleri kritik önem taşır. Bu süreçler, şirketin hem TTK hem KVKK hem de ticari sözleşme standartlarına uygun şekilde ilerlemesini sağlar.',
  },
  {
    question: 'KVKK süreçleri ticaret hukuku danışmanlığının neresinde yer alır?',
    answer:
      'KVKK, ticaret hukuku danışmanlığının temel unsurlarındandır. Çünkü şirketlerin tedarik zinciri, çalışan yönetimi, müşteri ilişkileri ve üçüncü kişilerle veri paylaşımı doğrudan ticari sözleşmelere bağlıdır. Ticaret hukuku avukatı, veri işleme faaliyetlerini sözleşme zincirine entegre eder; VERBİS yükümlülüklerinden aydınlatma metinlerine, tedarikçi sözleşmelerinden gizlilik politikalarına kadar tüm süreçlerde hukuki uyum sağlar. Böylece şirket, hem idari para cezası risklerinden korunur hem de sürdürülebilir bir veri yönetim altyapısına sahip olur.',
  }
];

const TicaretHukukuPage = () => {
  const currentPageUrl = `${BASE_URL}/ticaret-hukuku-avukati`;
  const breadcrumbItems = [
    { name: 'Ana Sayfa', url: BASE_URL },
    { name: 'Hizmetler', url: `${BASE_URL}/hizmetler` },
    { name: 'Ticaret Hukuku', url: currentPageUrl },
  ];
  return (
    <>
      <WebPageSchema
        title="Ankara Ticaret Hukuku Avukatı | Ticari Sözleşmeler & Alacak Yönetimi – İsmail Çavuş"
        description="Şirketlere özel ticaret hukuku danışmanlığı. Ticari sözleşme hazırlanması, alacak tahsili, uyuşmazlık çözümü ve kurumsal uyum hizmetleri."
        url={currentPageUrl}
        isPartOf={IDS.website}
        about={IDS.organization}
        breadcrumbId={`${currentPageUrl}#breadcrumb`}
        mentions={IDS.person}
      />
      <BreadcrumbSchema items={breadcrumbItems} url={currentPageUrl} />
      <ServiceSchema
        name="Ticaret Hukuku Avukatı"
        description="Ticari sözleşmeler, şirketler arası uyuşmazlıklar ve ticari alacak tahsili için Ankara merkezli ticaret hukuku danışmanlığı."
        url={currentPageUrl}
        serviceType="Ticaret Hukuku"
        alternateName="Ticaret Hukuku Avukatı (Ankara)"
        providerId={IDS.local}
        areaServed={{ '@type': 'City', name: 'Ankara' }}
        audience="Şirketler, Yatırımcılar, Yönetim Kurulları"
      />
      <FAQSchema items={faqData} />
      
      {/* LegalService Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LegalService",
            "name": "Çavuş Hukuk Bürosu - Ankara Ticaret Avukatı",
            "description": "Ankara'da ticaret ve şirketler hukuku alanında şirket kuruluşu, sözleşme hazırlanması, ticari alacak tahsili ve ticari uyuşmazlıklar konusunda hukuki danışmanlık ve avukatlık hizmeti.",
            "url": currentPageUrl,
            "telephone": PHONE,
            "email": EMAIL,
            "priceRange": "$$",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": ADDRESS.streetAddress,
              "addressLocality": ADDRESS.addressLocality,
              "addressRegion": ADDRESS.addressRegion,
              "postalCode": ADDRESS.postalCode,
              "addressCountry": ADDRESS.addressCountry
            },
            "areaServed": {
              "@type": "City",
              "name": "Ankara"
            },
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "09:00",
                "closes": "18:00"
              }
            ],
            "founder": {
              "@type": "Person",
              "name": "Av. İsmail Çavuş",
              "jobTitle": "Avukat"
            },
            "serviceType": [
              "Ticaret Hukuku",
              "Şirketler Hukuku",
              "Şirket Kuruluşu",
              "Ticari Sözleşme Hazırlama",
              "Ticari Alacak Tahsili",
              "Şirketler Birleşme ve Devralma",
              "Ticari Uyuşmazlıkların Çözümü"
            ]
          })
        }}
      />
      
      <main className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              {/* Sol - İçerik */}
              <div>
                <p className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 bg-red-50 rounded mb-4 sm:mb-6">
                  <Building2 className="w-3 h-3 sm:w-4 sm:h-4 text-red-600 mr-2" />
                  <span className="text-xs sm:text-sm font-semibold text-red-600">Kurumsal Hukuk</span>
                </p>
                
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                  Ticaret Hukuku Avukatı
                </h1>
                
                <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  Ticaret Hukuku Avukatı olarak, işletmelerin ticari sözleşmelerinin hazırlanması ve revizyonundan alacakların tahsiline, ticari ilişkilerden doğan uyuşmazlıkların çözümüne ve müzakere süreçlerinin yönetimine kadar tüm ticari faaliyetlerinde uzman hukuk desteği sağlıyoruz.
                </p>

                <div>
                  <Link
                    href="/iletisim"
                    className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-red-600 text-white text-sm sm:text-base font-semibold rounded hover:bg-red-700 transition-all shadow-lg hover:shadow-xl"
                  >
                    İletişime Geç
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                  </Link>
                </div>
              </div>

              {/* Sağ - Görsel Alan */}
              <div className="relative hidden lg:block">
                <div className="aspect-[4/3] rounded overflow-hidden border border-gray-200">
                  <Image
                    src="/images/ticaret-hero.png"
                    alt="Ticaret Hukuku - Kurumsal Danışmanlık"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
                </div>
              </div>
            </div>
          </section>

        {/* 3 Kart Section */}
        <section className="bg-white py-12 sm:py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Kart 1 - Danışmanlık Hizmeti */}
              <div className="bg-white rounded overflow-hidden flex flex-col h-full border border-gray-200 shadow-sm hover:shadow-md transition">
                <div className="bg-red-50 p-4 sm:p-6 border-b border-red-100">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-red-100 rounded flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 text-red-700" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-red-600">
                      Danışmanlık Hizmeti
                    </h2>
                  </div>
                </div>
                <div className="p-4 sm:p-6 flex flex-col flex-grow">
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed flex-grow mb-4 sm:mb-6">
                    Ticaret hukuku avukatı kadromuz, şirketlere özel ticari sözleşme hazırlama, sözleşme denetimi, ticari risk yönetimi ve kurumsal uyuşmazlıkların önleyici şekilde çözümlenmesi alanlarında profesyonel danışmanlık sunmaktadır. Şirket avukatı, kurumsal hukuk danışmanı ve ticari sözleşme avukatı ihtiyacınızı tek merkezden karşılayarak işletmenize sürdürülebilir hukuki güvenlik sağlıyoruz. Ticari faaliyetlerinize uygun en doğru hukuki stratejiyi ilk görüşmede belirleyelim.
                  </p>
                  <Link
                    href="/iletisim"
                    className="inline-flex items-center text-red-600 hover:text-red-700 transition-colors group text-sm font-medium"
                  >
                    İletişime Geç
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Kart 2 - Yılların Tecrübesi */}
              <div className="bg-white rounded overflow-hidden flex flex-col h-full border border-gray-200 shadow-sm hover:shadow-md transition">
                <div className="bg-red-50 p-4 sm:p-6 border-b border-red-100">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-red-100 rounded flex items-center justify-center">
                      <Award className="w-6 h-6 sm:w-7 sm:h-7 text-red-700" strokeWidth={1.5} />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-red-600">
                      Mesleki Tecrübemiz
              </h2>
                  </div>
                </div>
                <div className="p-4 sm:p-6 flex flex-col flex-grow">
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed flex-grow mb-4 sm:mb-6">
                    Ticaret hukuku alanında çalışan avukatlar, alacak tahsili, ticari dava süreçleri, şirketler arası sözleşme uyuşmazlıkları ve kurumsal icra işlemlerinde işletmelere hukuki rehberlik sağlar. Ticari uyuşmazlık avukatlığı ve şirketler hukuku kapsamında yürütülen çalışmalar, işletmelerin mevzuata uygun karar almasına ve süreçleri doğru yönetmesine katkı sunar. Ticaret hukukuna ilişkin ihtiyaçlarda, şirketlere sürecin niteliğine uygun hukuki değerlendirme ve yol haritası hazırlanır.
                  </p>
                  <Link
                    href="/hakkimizda" 
                    className="inline-flex items-center text-red-600 hover:text-red-700 transition-colors group text-sm font-medium"
                  >
                    Hakkımızda
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                    </div>
                  </div>

              {/* Kart 3 - Haberler & Röportajlar */}
              <div className="bg-white rounded overflow-hidden flex flex-col h-full border border-gray-200 shadow-sm hover:shadow-md transition md:col-span-2 lg:col-span-1">
                <div className="bg-red-50 p-4 sm:p-6 border-b border-red-100">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-red-100 rounded flex items-center justify-center">
                      <Newspaper className="w-6 h-6 sm:w-7 sm:h-7 text-red-700" strokeWidth={1.5} />
            </div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-red-600">
                      Haberler & Röportajlar
                </h2>
              </div>
                </div>
                <div className="p-4 sm:p-6 flex flex-col flex-grow">
                  <p className="text-sm sm:text-base text-gray-700 leading-relaxed flex-grow mb-4 sm:mb-6">
                    Ticaret hukuku avukatı perspektifiyle hazırladığımız analizler; güncel mevzuat değişikliklerini, ticari riskleri ve şirketlerin karşılaşabileceği hukuki süreçleri yakından takip etmenizi sağlar. Ulusal basında yer alan röportajlarımızda ticaret hukuku uygulamaları, şirket avukatlığı, ticari sözleşme yönetimi ve kurumsal uyuşmazlık çözümü konularındaki uzman görüşlerimizle iş dünyasına rehberlik ediyoruz. Hukuk ve ticaret ilişkisine dair en güncel bilgilere buradan ulaşabilirsiniz.
                  </p>
                  <Link 
                    href="/blog" 
                    className="inline-flex items-center text-red-600 hover:text-red-700 transition-colors group text-sm font-medium"
                  >
                    Basında Biz
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
            </div>
                    </div>
            </div>
          </section>

        {/* İçerik Section - Görsel + Metin */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              {/* Sol - Görsel */}
              <div className="relative order-2 lg:order-1 hidden lg:block">
                <div className="aspect-[4/3] rounded overflow-hidden border border-gray-200">
                  <Image
                    src="/images/neden-ticaret.png"
                    alt="Ticaret Hukuku Neden Şirketler İçin Kritik"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>

              {/* Sağ - Metin */}
              <div className="order-1 lg:order-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                  Ticaret Hukuku Neden Şirketler İçin Kritik Bir Alandır?
              </h2>
                <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    Ticaret hukuku avukatı desteği, şirketlerin sözleşme hazırlığı, tedarik ilişkileri, ödeme süreçleri ve uyum yükümlülükleri gibi tüm ticari faaliyetlerinde hukuki güvenlik sağlar. Yanlış yapılandırılmış bir sözleşme, geciken tahsilatlar veya hatalı yönetilen bir süreç; işletmeler için finansal kayıp, operasyonel aksama ve gereksiz uyuşmazlık riskleri oluşturabilir.
              </p>
              <p>
                    Ankara ticaret hukuku avukatı olarak sunduğumuz hizmet, yerel mahkeme uygulamalarını ve sektörel dinamikleri dikkate alan stratejik bir yaklaşım sunar. 6102 sayılı TTK kapsamında sözleşme yönetimi, ticari ilişkiler, alacak tahsili ve şirket içi süreçlerde hızlı, uygulanabilir ve şirketlere özel hukuki çözümler üreterek ticari operasyonların sürdürülebilir ve güvenli şekilde ilerlemesini sağlarız.
                  </p>
                </div>
                {/* Ayırıcı Çizgi */}
                <div className="border-t border-gray-200 mt-8"></div>
                {/* İmza Alanı */}
                <div className="flex flex-col items-end mt-4 sm:mt-6">
                  <Image
                    src="/images/imza.png"
                    alt="Av. İsmail Çavuş İmza"
                    width={350}
                    height={94}
                    className="-mb-2 w-[250px] sm:w-[350px] h-auto"
                  />
                  <div className="text-center w-[250px] sm:w-[350px]">
                    <p className="text-gray-900 font-medium text-base sm:text-lg">İsmail Çavuş</p>
                    <p className="text-gray-600 font-medium text-base sm:text-lg">Kurucu Avukat</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </section>

        {/* Hizmetler Grid */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12 lg:mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                Ticaret Hukuku Hizmetlerimiz
                </h2>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-4xl mx-auto px-6 sm:px-8">
                Şirketlerin ticari faaliyetleri sırasında ortaya çıkan sözleşme, alacak, uyuşmazlık ve diğer ticaret hukuku süreçlerine yönelik hukuki değerlendirmeler sunuyoruz.
              </p>
            </div>

            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {hizmetler.map((hizmet, index) => {
                const Icon = hizmet.icon;
                
                return (
                  <div
                    key={index}
                    className="relative h-[300px] sm:h-[350px] lg:h-[400px] rounded overflow-hidden group cursor-pointer border-2 border-gray-200 group-hover:border-red-600 transition-colors duration-300"
                  >
                    {/* Görsel Arka Plan */}
                    <div className="absolute inset-0">
                      <Image
                        src={hizmet.image}
                        alt={hizmet.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    </div>

                    {/* Lacivert Filigran Overlay - Her zaman görünür */}
                    <div className="absolute inset-0 bg-[#1C2A39]/50" />

                    {/* Kırmızı Filigran Overlay - Hover'da görünür */}
                    <div className="absolute inset-0 bg-gradient-to-br from-red-600/0 to-red-700/0 group-hover:from-red-600/85 group-hover:to-red-700/85 transition-all duration-300" />

                    {/* Başlık - Her zaman görünür (alt kısımda) */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 bg-gradient-to-t from-black/70 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 backdrop-blur-sm rounded flex items-center justify-center border border-white/30 flex-shrink-0">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                        </div>
                        <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white drop-shadow-lg">
                          {hizmet.title}
                        </h3>
                      </div>
                    </div>

                    {/* İçerik - Hover'da görünür */}
                    <div className="absolute inset-0 p-4 sm:p-6 lg:p-8 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="text-white">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded flex items-center justify-center mb-3 sm:mb-4">
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                        
                        <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">
                          {hizmet.title}
                        </h3>
                        
                        <p className="text-white/90 mb-4 sm:mb-6 leading-relaxed text-xs sm:text-sm">
                          {hizmet.description}
                        </p>

                        <ul className="space-y-1.5 sm:space-y-2">
                          {hizmet.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center text-xs sm:text-sm text-white/90">
                              <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-white mr-2 flex-shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            </div>
          </section>

        {/* Süreç Adımları */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                Ticaret Hukuku Çalışma Sürecimiz
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
                Ticaret hukuku kapsamında şirketlere sunulan hukuki süreç yönetimi.
              </p>
            </div>

            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {surecAdimlar.map((adim, index) => (
                <div key={index}>
                  <div className="bg-gray-50 rounded p-4 sm:p-6 border-l-4 border-red-600 h-full hover:bg-gray-100 transition-colors">
                    <span className="block text-3xl sm:text-4xl font-bold text-red-600 mb-2 sm:mb-3">
                      {adim.number}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                      {adim.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">
                      {adim.description}
                    </p>
                  </div>
                    </div>
                  ))}
                </div>
              </div>
          </section>


        {/* FAQ Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12 lg:mb-16">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                Sık Sorulan Sorular
              </h2>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600">
                Ticaret hukuku kapsamında şirketlerin sözleşme süreçleri, ticari ilişkileri, alacak yönetimi ve kurumsal uyum yükümlülükleriyle ilgili en sık sorulan konuları bu bölümde yanıtlıyoruz.
              </p>
              </div>

            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {faqData.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4 flex items-start">
                    <span className="flex-shrink-0 mr-2 sm:mr-3 mt-0.5">
                      <AlertCircle className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                    </span>
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed ml-7 sm:ml-9">
                    {faq.answer}
                  </p>
                    </div>
                  ))}
            </div>
          </div>
        </section>

        {/* Soru CTA Section */}
        <section className="py-12 sm:py-16 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-8">
              {/* Sol - Başlık ve Açıklama */}
              <div className="lg:max-w-2xl">
                <span className="text-red-600 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3 sm:mb-4 block">
                  Sizin İçin Yanıtlayalım
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#121C2A] mb-3 sm:mb-4 leading-tight">
                  Bizlere Sıkça Sorulan Sorular
                </h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4 sm:mb-6">
                  Ticaret hukuku ile ilgili konularda bilgi almak, şirketinizin sözleşme ve ticari süreçlerine ilişkin soruları netleştirmek için bizimle iletişime geçebilirsiniz. Şirketlere ticaret ve şirketler hukuku kapsamında ihtiyaç duydukları hukuki değerlendirmeleri sunuyoruz.
                </p>
                <div className="w-24 h-0.5 bg-red-600"></div>
              </div>

              {/* Sağ - Soru Formu */}
              <div className="flex-shrink-0 w-full lg:w-auto lg:min-w-[400px]">
                <SoruFormu />
                </div>
              </div>
            </div>
          </section>

        {/* Neden Bizi Seçmelisiniz Section */}
        <VideoSection />

        {/* Hero Banner Section */}
        <section className="relative py-12 sm:py-16 lg:py-20">
          {/* Arka Plan Görseli */}
          <div className="absolute inset-0">
            <Image
src="/images/arka-plan-gorsel.webp"
                alt="Hukuk Danışmanlığı"
              fill
              className="object-cover"
              sizes="100vw"
            />
            {/* Karanlık Overlay */}
            <div className="absolute inset-0 bg-[#1C2A39]/80"></div>
          </div>

          {/* İçerik */}
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Üst Başlık (Eyebrow) */}
            <span className="text-gray-400 text-xs sm:text-sm font-medium tracking-widest uppercase mb-4 sm:mb-6 block">
              Ticaret Hukuku Süreçlerinde Destek Sunuyoruz
            </span>

            {/* Ana Başlık */}
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight px-2">
              Ticaret Hukuku Konusunda Bilgi Almak İster misiniz?
                </h2>

            {/* Açıklama Metni */}
            <p className="text-gray-300 text-xs sm:text-sm lg:text-base leading-relaxed mb-6 sm:mb-8 lg:mb-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              Ticaret hukuku kapsamındaki şirket işlemleri, sözleşme süreçleri, alacak yönetimi ve ticari uyuşmazlıklar konusunda gerekli hukuki değerlendirmeleri sunarak süreçlerin mevzuata uygun ilerlemesine yardımcı oluyoruz. Şirketlerin ticari faaliyetleri sırasında ortaya çıkan hukuki ihtiyaçlar, ilgili mevzuat çerçevesinde analiz edilerek uygun çözüm yolları belirlenir. Bu yaklaşım, ticaret hukuku süreçlerinin daha düzenli, öngörülebilir ve sağlıklı bir şekilde yönetilmesine katkı sağlar.
            </p>

            {/* CTA Butonu */}
            <a
              href="tel:+905053989981"
              className="inline-flex items-center bg-red-600 text-white text-sm sm:text-base font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded hover:bg-red-700 transition-colors"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
              <span className="hidden sm:inline">+90 505 398 99 81</span>
              <span className="sm:hidden">Ara</span>
            </a>
            </div>
          </section>

        {/* Ticaret Hukuku Makaleleri Section */}
        <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8 sm:mb-12">
              <span className="text-red-600 text-xs sm:text-sm font-medium tracking-widest uppercase mb-3 sm:mb-4 block">
                Güncel Makaleler
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                Ticaret Hukuku Yazıları
              </h2>
              <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto px-4">
                Ticaret hukuku alanındaki güncel gelişmeler, mevzuat değişiklikleri ve uzman görüşlerimizi inceleyin.
              </p>
            </div>

            <TicaretBlogSlider />
            </div>
          </section>

      </main>
    </>
  );
};

export default TicaretHukukuPage;
