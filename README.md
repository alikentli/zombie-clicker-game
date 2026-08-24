# 🧟 Zombie Clicker - Apokaliptik Klik Oyunu

Zombileri yok ederek altın topla, güçlen ve daha da güçlü zombilere karşı savaş! Web tabanlı, mobil uyumlu ve görsel açıdan zengin bir clicker oyunu.

## 🎮 Oyun Özellikleri

### Temel Mekanikler
- **Tıklama Sistemi**: Zombiye tıklayarak hasar ver ve altın kazan
- **Kritik İsabet**: Şans eseri hasar 1.5x artabilir
- **Otomatik Tıklama**: Binaları satın alarak otomatik hasar al
- **Seviye Sistemi**: Her 25 zombi öldürmede seviye yüksel
- **Zorluk Artışı**: Her 10 zombi de yeni zombinin sağlığı artar

### Yükseltmeler (⚔️)
1. **💪 Hasar Artışı** (50 gold)
   - Maliyet: 50 gold
   - Etki: Tık başına +1 hasar

2. **⚡ Kritik İsabet** (150 gold)
   - Maliyet: 150 gold
   - Etki: +5% kritik şans (her seviye)

3. **💰 Gold Çarpanı** (200 gold)
   - Maliyet: 200 gold
   - Etki: +0.25x gold çarpanı

4. **🤖 Oto-Tıklayıcı** (500 gold)
   - Maliyet: 500 gold
   - Etki: +1 zombi/saniye

5. **🏆 Çift Gold** (1000 gold)
   - Maliyet: 1000 gold
   - Etki: +0.5x gold çarpanı

### Binalar (🏗️)
Otomatik hasar sağlayan yapıları satın al:

| Bina | Emoji | Maliyeti | Hasar/Sn |
|------|-------|----------|----------|
| Okçu Kamp | 🏹 | 100 gold | 0.1 |
| Savaşçı Kulesi | ⚔️ | 500 gold | 1.0 |
| Büyücü Menaresi | 🧙 | 2000 gold | 5.0 |
| Ejderha İstasyonu | 🐉 | 10000 gold | 50.0 |

### İstatistikler (📈)
- Toplam Zombi Öldürüldü
- Toplam Gold Kazanıldı
- Oturum Süresi
- Anlık Tık Gücü
- Otomatik Tık Hızı
- Gold Çarpanı

## 🎯 Oyun Stratejisi

### Erken Aşama (0-1000 gold)
1. Temel hasar yükseltmelerini al
2. İlk binaları (Okçu Kamp) satın almaya başla
3. Gold çarpanı yükseltmelerini düşün

### Orta Aşama (1000-50000 gold)
1. Otomatik tıklayıcıyı maksimum yap
2. Savaşçı Kuleleri satın al
3. Kritik İsabet şansını artır

### İleri Aşama (50000+ gold)
1. Büyücü Menarelerini satın al
2. Ejderha İstasyonlarını topla
3. Tüm yükseltmeleri maksimum yap

## 📱 Mobil Uyumluluk

Oyun tüm ekran boyutlarında optimize edilmiştir:
- **Masaüstü**: Tam 3 sütunlu grid layout
- **Tablet**: 1-2 sütun layout
- **Mobil**: Dikey tek sütun layout

Tüm butonlar dokunmatik arayüzler için boyutlandırılmıştır.

## 💾 Oyun Kaydetme

Oyun otomatik olarak 30 saniyede bir LocalStorage'a kaydedilir. Tarayıcıyı kapatıp açtığınızda oyunuz kaldığı yerden devam eder!

**Neler Kaydedilir:**
- Toplam Zombi Öldürme
- Gold Miktarı
- Tüm Yükseltme Seviyeleri
- Tüm Bina Sayıları
- Oyuncu Seviyesi

## 🚀 Hızlı Başlangıç

### 1. Oyunu Aç
```
index.html dosyasını tarayıcınızda açın
```

### 2. Zombiye Tıkla
Merkezde bulunan 🧟 emojiye tıkla ve hasar ver!

### 3. Gold Kazan
Her Zombi öldürmede:
- 10 gold × çarpan
- İstatistik güncelle

### 4. Yükseltme Satın Al
Sağ panelden veya "Yükseltmeler" sekmesinden:
- Hasar artır
- Kritik şans ekle
- Gold çarpanı yükselt
- Otomatik tık hızını artır

### 5. Binalar İnşa Et
"Binalar" sekmesinden:
- Otomatik hasar kaynakları ekle
- Pasif gelir oluştur

## 🎨 Görsel Tasarım

### Renk Şeması
- **Arka Plan**: Koyu mavi/mor gradient
- **Highlight**: Neon mavi (#00d4ff)
- **Gold**: Altın sarı (#ffd700)
- **Health**: Yeşil (#00ff88)
- **Vurgu**: Pembe (#ff006e)

### Animasyonlar
- Zombi nefes alıp verme animasyonu
- Tıklama yanıp sönme efekti
- Hasar float-up efekti
- Tab geçiş fade-in animasyonu
- Seviye yükseliş bildirimi

## 📊 Gelecek Güncellemeler

### Planlanan Özellikler
- [ ] Boss Zombiler (İlk her 100 zombide)
- [ ] Başarı Rozetleri
- [ ] Leaderboard Sistemi
- [ ] Tema Seçimi (Açık/Koyu)
- [ ] Ses Efektleri
- [ ] Prestige Sistemi (Sıfırla ve bonus al)
- [ ] Özel Etkinlikler
- [ ] Yetenek Ağacı
- [ ] Sosyal Paylaşım
- [ ] Çevrimiçi Çok Oyunculu

## 🛠️ Teknik Detaylar

### Dosya Yapısı
```
zombie-clicker-game/
├── index.html      # HTML Yapı
├── styles.css      # Tasarım ve Animasyonlar
├── game.js         # Oyun Mantığı ve Mekanikler
└── README.md       # Bu Dosya
```

### Tarayıcı Desteği
- Chrome/Chromium ✅
- Firefox ✅
- Safari ✅
- Edge ✅
- Mobil Tarayıcılar ✅

### LocalStorage Kullanımı
Oyun verileri `zombieClickerSave` anahtarında saklanır:
- Maksimum boyut: ~5-10 MB
- Veri yapısı: JSON
- Otomatik kaydetme: 30 saniyede bir

## 🐛 Bilinen Sorunlar

- Çok hızlı tıklamada animasyon kıpırdayabilir (normal davranış)
- Çok sayıda floating damage birbirine karışabilir (yüksek performans makinelerde problem değil)

## 💡 İpuçları ve Tricks

1. **Çift Tıkla**: Hızlı tıklamak daha çok hasar verir
2. **Mobil Tip**: Parmağı kaldırmadan kaydırarak tıklayabilirsin
3. **Binaları Öncelik Ver**: İlk binalar ROI açısından en iyisidir
4. **Artı Çarpanları Topla**: Gold çarpanı exponential büyüme sağlar
5. **Boş Alan Tıkla**: Zombi olmayan alana tıklamak sayılmaz

## 📞 İletişim ve Geri Bildirim

Sorular, öneriler veya hata bildirimleri için GitHub Issues açabilirsiniz!

## 📄 Lisans

Bu proje açık kaynaklıdır ve özgürce kullanılabilir.

---

**Son Güncelleme**: 2026-08-24

**Sürüm**: 1.0.0 Beta

🧟 **Zombileri Yok Et, İmparatorluk Kur!** 🧟
