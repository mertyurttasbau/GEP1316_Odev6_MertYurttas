# GEP1316 Kodlama Okuryazarlığı – Ödev 6: JavaScript ile Etkileşimli Sayfa ve Güvenlik Kontrolü

Bu depo, **GEP1316 Kodlama Okuryazarlığı** dersi kapsamında hazırlanan **Ödev 6** çalışmasını içerir[cite: 9]. Ödev 5'te oluşturulan kişisel dijital kartvizit ve portfolyo sayfasına JavaScript ile etkileşimler eklenmiş; üretilen kod güvenlik, gizlilik ve veri minimizasyonu açısından incelenmiştir[cite: 9, 10, 11].

## Bağlantılar

- **Güncellenmiş Kişisel Tanıtım Sayfam:** https://mertyurttasbau.github.io/GEP1316_Odev6_MertYurttas/
- **GitHub Deposu:** https://github.com/mertyurttasbau/GEP1316_Odev6_MertYurttas.git

## Proje İçeriği ve Etkileşimler

Sayfada değişkenler, koşul ifadeleri ve `addEventListener` olay dinleyicileri kullanılarak üç temel etkileşim kurgulanmıştır[cite: 9, 10, 11]:

- **Karanlık / Aydınlık Mod (`temaDegistir`):** Üst menüdeki tema düğmesi ile sayfa görünümünü koyu ve açık mod arasında değiştirir[cite: 10, 11].
- **Form Doğrulama (`formuDogrula`):** İletişim formu gönderilmeden önce ad, e-posta, mesaj uzunluğu ve bilgilendirme onay kutusu kontrollerini yapar; kullanıcıyı yönlendiren geri bildirim mesajları üretir[cite: 9, 10, 11].
- **Kategori Filtreleme (`kategorileriFiltrele`):** Çalışmaları *Tümü*, *3D Modelleme & Rigging*, *2D Animasyon & Animatic* ve *Karakter & Konsept* kategorilerine göre filtreler[cite: 10, 11].

## Güvenlik ve Gizlilik İncelemesi (Özet)

Form verilerini kaydeden örnek bir yapay zekâ çıktısı incelendiğinde; verilerin tarayıcıda `localStorage` üzerinde düz metin olarak saklanması, açık aydınlatma/onay metninin bulunmaması, iletişim için zorunlu olmayan ek alanların önerilmesi ve kullanıcı girdisinin `innerHTML` ile doğrudan sayfaya aktarılmasının XSS riski doğurabileceği görülmüştür[cite: 9]. Uygulamada `localStorage` ile kalıcı kayıt yapılmamış, çıktı yazdırırken `textContent` tercih edilmiş ve KVKK bilgilendirme onay kutusu eklenmiştir[cite: 9].

## Dosya Yapısı

- `index.html`: Sayfa iskeleti, çalışmalar ve iletişim formu[cite: 10].
- `style.css`: Tema değişkenleri, yerleşim ve duyarlı (responsive) tasarım kuralları[cite: 11].
- `script.js`: Tema geçişi, form doğrulama ve kategori filtreleme fonksiyonları[cite: 9].
- Görsel ve video dosyaları: Portfolyo ve kartvizit bölümünde yer alan medya içerikleri[cite: 10].

## Öğrenci Bilgileri

- **Ad Soyad:** Mert Yurttaş
- **Bölüm:** Çizgi Film ve Animasyon[cite: 10]
- **Ders:** GEP1316 Kodlama Okuryazarlığı (2026–2027 Güz)[cite: 9, 10]
