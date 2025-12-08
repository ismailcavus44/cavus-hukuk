"use client";

import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function SoruFormu() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    question: ''
  });
  const [loading, setLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [showKvkkModal, setShowKvkkModal] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!kvkkAccepted) {
      setSubmitStatus('error');
      setSubmitMessage('Lütfen KVKK Aydınlatma Metni\'ni kabul ediniz.');
      return;
    }

    setLoading(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          subject: 'Ticaret Hukuku - Soru',
          message: formData.question
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitStatus('success');
        setSubmitMessage('Sorunuz başarıyla gönderildi. En kısa sürede size dönüş yapacağız.');
        setFormData({
          name: '',
          phone: '',
          question: ''
        });
        setKvkkAccepted(false);
      } else {
        setSubmitStatus('error');
        setSubmitMessage(data.error || 'Bir hata oluştu. Lütfen tekrar deneyiniz.');
      }
    } catch (error) {
      setSubmitStatus('error');
      setSubmitMessage('Bağlantı hatası. Lütfen tekrar deneyiniz.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="bg-white rounded border border-gray-200 p-6 shadow-sm">
        {submitStatus === 'success' && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded text-green-700 text-sm">
            {submitMessage}
          </div>
        )}
        {submitStatus === 'error' && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
            {submitMessage}
          </div>
        )}
        <div className="space-y-4">
        <div>
          <label htmlFor="soru-name" className="block text-sm font-medium text-gray-700 mb-1.5">
            İsim Soyisim
          </label>
          <input
            type="text"
            id="soru-name"
            name="name"
            placeholder="İsim Soyisim"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="soru-phone" className="block text-sm font-medium text-gray-700 mb-1.5">
            Telefon
          </label>
          <input
            type="tel"
            id="soru-phone"
            name="phone"
            placeholder="Telefon"
            value={formData.phone}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-sm"
            required
          />
        </div>
        <div>
          <label htmlFor="soru-question" className="block text-sm font-medium text-gray-700 mb-1.5">
            Sorunuz
          </label>
          <textarea
            id="soru-question"
            name="question"
            placeholder="Sorunuz"
            rows={3}
            value={formData.question}
            onChange={handleInputChange}
            className="w-full px-4 py-2.5 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent text-sm resize-none"
            required
          ></textarea>
        </div>
        
        {/* KVKK Checkbox */}
        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            id="kvkk-soru"
            checked={kvkkAccepted}
            onChange={(e) => setKvkkAccepted(e.target.checked)}
            className="mt-1 w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500 flex-shrink-0"
          />
          <label htmlFor="kvkk-soru" className="text-xs text-gray-700 leading-relaxed">
            <span className="text-red-600">*</span> Kişisel verilerimin işlenmesine ilişkin{' '}
            <button
              type="button"
              onClick={() => setShowKvkkModal(true)}
              className="text-red-600 hover:text-red-700 underline"
            >
              KVKK Aydınlatma Metni
            </button>
            'ni okudum ve kabul ediyorum.
          </label>
        </div>

        <button
          type="submit"
          disabled={loading || !kvkkAccepted}
          className={`w-full text-sm font-semibold py-2.5 rounded transition-colors ${
            loading || !kvkkAccepted
              ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
              : 'bg-red-600 text-white hover:bg-red-700'
          }`}
        >
          {loading ? 'Gönderiliyor...' : 'Gönder'}
        </button>
        </div>
      </form>

      {/* KVKK Modal */}
      {showKvkkModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">KVKK Aydınlatma Metni</h3>
              <button
                onClick={() => setShowKvkkModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="px-6 py-4 text-sm text-gray-700 leading-relaxed">
              <h4 className="font-semibold text-base mb-4">KİŞİSEL VERİLERİN KORUNMASI KANUNU ("KVKK") KAPSAMINDA AYDINLATMA METNİ</h4>
              <p className="mb-4">
                İşbu Aydınlatma Metni, ismailcavus.av.tr internet sitesinde yer alan "İletişim Formu" üzerinden paylaştığınız kişisel verilerin, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") ve ilgili mevzuat çerçevesinde, veri sorumlusu sıfatıyla Av. İsmail Çavuş tarafından hangi kapsamda işleneceği, saklanacağı ve korunacağı konusunda sizi bilgilendirmek amacıyla hazırlanmıştır.
              </p>
              
              <h5 className="font-semibold mb-2">1. İşlenen Kişisel Veriler</h5>
              <p className="mb-4">
                İletişim formu aracılığıyla aşağıdaki kişisel verileriniz toplanmakta ve işlenmektedir:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-1">
                <li>Ad Soyad</li>
                <li>Telefon Numarası</li>
                <li>Konu</li>
                <li>Mesaj İçeriği</li>
              </ul>

              <h5 className="font-semibold mb-2">2. Kişisel Verilerin İşlenme Amacı</h5>
              <p className="mb-4">
                Toplanan kişisel verileriniz, aşağıdaki amaçlarla işlenmektedir:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-1">
                <li>İletişim formu üzerinden gönderilen mesajların değerlendirilmesi ve yanıtlanması,</li>
                <li>Hukuki danışmanlık taleplerinin karşılanması,</li>
                <li>Müvekkil ilişkilerinin yönetilmesi,</li>
                <li>Yasal yükümlülüklerin yerine getirilmesi.</li>
              </ul>

              <h5 className="font-semibold mb-2">3. Kişisel Verilerin İşlenme Hukuki Sebepleri</h5>
              <p className="mb-4">
                Kişisel verileriniz, doğrudan tarafınızca iletişim formu aracılığıyla elektronik ortamda iletilmekte olup; KVKK'nın 5. maddesinde yer alan aşağıdaki hukuki sebeplere dayanarak işlenmektedir:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-1">
                <li>Açık rızanızın alınması (KVKK m.5/1),</li>
                <li>Bir hakkın tesisi, kullanılması veya korunması için veri işlemenin zorunlu olması (KVKK m.5/2-e),</li>
                <li>İlgili kişinin kendisi tarafından alenileştirilmiş verilerin işlenmesi (KVKK m.5/2-d),</li>
                <li>İlgili kişinin temel hak ve özgürlüklerine zarar vermemek kaydıyla, veri sorumlusunun meşru menfaatleri için veri işlenmesinin zorunlu olması (KVKK m.5/2-f).</li>
              </ul>

              <h5 className="font-semibold mb-2">4. Kişisel Verilerin Aktarılması</h5>
              <p className="mb-4">
                Kişisel verileriniz hiçbir şekilde üçüncü kişilere pazarlama amaçlı olarak aktarılmamakta, yetkili kamu kurum ve kuruluşlarından gelen talepler haricinde hiçbir kişi ya da kurumla paylaşılmamaktadır. Veriler yalnızca yasal yükümlülüklerin yerine getirilmesi, yetkili makamlar tarafından talep edilmesi, bilgi sistemleri hizmeti sunan teknik destek firmalarının hizmet sağlaması gibi durumlarda, veri işleyen sıfatıyla sınırlı teknik hizmet sağlayıcılarla paylaşılabilir.
              </p>

              <h5 className="font-semibold mb-2">5. Kişisel Verilerinizin Saklama Süresi</h5>
              <p className="mb-4">
                Kişisel verileriniz iletişim formu üzerinden yapılan başvurulara ilişkin yasal zamanaşımı süresi (10 yıl) boyunca, daha uzun süreli bir saklama zorunluluğu bulunmadıkça, talebinizin sonuçlandırılması sonrasında en geç 1 yıl içinde silinir, yok edilir veya anonim hale getirilir.
              </p>

              <h5 className="font-semibold mb-2">6. KVKK Kapsamındaki Haklarınız</h5>
              <p className="mb-2">KVKK'nın 11. maddesi uyarınca, aşağıdaki haklara sahipsiniz:</p>
              <ul className="list-disc list-inside mb-4 space-y-1">
                <li>Kişisel verinizin işlenip işlenmediğini öğrenme,</li>
                <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
                <li>İşleme amacını ve bu amaca uygun kullanılıp kullanılmadığını öğrenme,</li>
                <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri öğrenme,</li>
                <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
                <li>KVKK'ya uygun olarak silinmesini veya yok edilmesini isteme,</li>
                <li>Bu işlemlerin üçüncü kişilere bildirilmesini talep etme,</li>
                <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi sonucu aleyhe bir sonucun ortaya çıkmasına itiraz etme,</li>
                <li>Kanuna aykırı olarak işlenmiş olması sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme.</li>
              </ul>
              <p className="mb-4">
                Bu haklarınızı kullanmak için info@ismailcavus.av.tr adresine e-posta gönderebilirsiniz.
              </p>

              <h5 className="font-semibold mb-2">7. Gizlilik ve Veri Güvenliği</h5>
              <p className="mb-4">
                Kişisel verileriniz, teknik ve idari güvenlik önlemleri alınarak korunmaktadır. Verileriniz, yetkisiz erişim, değiştirme, ifşa veya imha edilmesine karşı güvence altına alınmıştır.
              </p>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={() => {
                    setShowKvkkModal(false);
                    setKvkkAccepted(true);
                  }}
                  className="w-full bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 transition-colors text-sm font-semibold"
                >
                  Kabul Ediyorum
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

