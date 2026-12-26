# ⚡ EEM Pro Akademi

**Elektrik-Elektronik Mühendisliği, Endüstriyel Otomasyon, Pano Tasarımı ve C++** alanlarında sıfırdan ileri seviyeye kapsamlı, tamamen istemci taraflı (kurulum gerektirmeyen) interaktif eğitim platformu.

> 🌐 **Sıfır bağımlılık:** Saf HTML, CSS ve Vanilla JavaScript ile geliştirilmiştir. Doğrudan tarayıcıda açılabilir veya tek tıkla GitHub Pages üzerinde yayınlanabilir.

---

## 🎯 Platform Modülleri

### 1. 📚 Ana Akademi — 60 Günlük Mühendislik Müfredatı (`pages/akademi.html`)
- **60 Günlük EEM Yol Haritası:** Atomdan Endüstri 4.0'a, Ohm Kanunu'ndan Modbus'a, PLC Ladder'dan EPLAN ve SCADA'ya uzanan yapılandırılmış dersler.
- **Günlük Dersler & Rastgele Quiz:** Öğrenilenleri pekiştirmek için etkileşimli soru bankası ve ilerleme takibi.
- **C++ 60 Günlük Müfredatı:** Temel sözdiziminden OOP, bellek yönetimi ve gömülü/endüstriyel C++ pratiklerine kadar 60 günlük modüler eğitim (`data/cpp/`).

### 2. ⚡ Gelişmiş Elektrik, Motor & Yangın Sistemleri (`pages/elektrik.html`)
- Temel elektrik kavramları (fazör diyagramı, güç üçgeni, aktif/reaktif/görünür güç, kompanzasyon)
- Jeneratör etiketi (nameplate) okuma simülasyonu
- **ComAp NT** kontrol paneli ve **ENTES RGSR** analizör eğitimleri
- **Siemens PLC S7-1200** Ladder (LAD) programlama simülasyonu
- Motor sistemleri ve yangın algılama sistemleri

### 3. 🔌 Profesyonel Pano Tasarımı Platformu (`pages/pano.html`)
- **30 Günlük Pano Bootcamp:** Adım adım pano mühendisliği ve endüstriyel saha uygulamaları (`day_01_to_05.js` – `day_26_to_30.js`).
- **15 Uzmanlık Modülü:**
  - Temel Elektrik & Pano Proje Tasarımı
  - Motor, VFD (Frekans İnvertörü), Jeneratör, Trafo & UPS
  - Sensör, SCADA, Endüstriyel Haberleşme & Gömülü Sistemler
  - Elektronik, Hidrolik-Pnömatik, Robotik & Sistem Bütünü
- İnteraktif SVG şemalar, simülasyon panelleri, konu sonu quizleri ve yerel (`localStorage`) ilerleme takibi.

---

## 📁 Proje Yapısı

```text
elektrik-otomasyon-akademi/
├── index.html                  # Ana portal (tüm modülleri tek arayüzde birleştirir)
├── pages/
│   ├── akademi.html            # 60 Günlük Ana Akademi + Günlük Dersler + C++
│   ├── elektrik.html           # Elektrik, Motor, PLC & Yangın Eğitim Platformu
│   └── pano.html               # Pano Tasarımı & 30 Günlük Bootcamp Platformu
├── assets/
│   ├── css/
│   │   └── style.css           # Ana Akademi stilleri
│   └── js/
│       ├── app.js              # Ana Akademi arayüz motoru
│       ├── cpp_engine.js       # C++ 60 Gün müfredat motoru
│       └── pano_engine.js      # Pano platformu motoru
├── data/
│   ├── akademi/                # Ana Akademi ve Günlük Dersler veri setleri
│   ├── cpp/                    # C++ 60 Günlük ders verileri (3 parça)
│   └── pano/                   # 30 Günlük Bootcamp + 15 uzmanlık modülü verileri
├── LICENSE
└── README.md
```

---

## 🚀 Kurulum ve Çalıştırma

Herhangi bir derleme (build) veya paket kurulumu gerektirmez.

### Seçenek 1: Doğrudan Tarayıcıda Açma
Projeyi indirdikten veya klonladıktan sonra kök dizindeki `index.html` dosyasına çift tıklayarak tarayıcınızda açabilirsiniz.

### Seçenek 2: Yerel Sunucu ile Çalıştırma (Önerilen)
```bash
git clone https://github.com/semih96576/elektrik-otomasyon-akademi.git
cd elektrik-otomasyon-akademi

# Node.js ile:
npx serve .

# veya Python ile:
python -m http.server 8000
```
Ardından tarayıcıda `http://localhost:8000` (veya `serve` çıktısındaki adres) üzerinden platformu açabilirsiniz.

### Seçenek 3: GitHub Pages ile Yayınlama
1. GitHub deposunda **Settings → Pages** bölümüne gidin.
2. **Source** olarak `Deploy from a branch`, dal olarak `main` ve klasör olarak `/ (root)` seçin.
3. Kaydettikten birkaç dakika sonra platformunuz canlı olarak yayınlanacaktır.

---

## 🛠️ Kullanılan Teknolojiler

- **HTML5 & CSS3** (Modern koyu tema, duyarlı grid düzenleri, SVG diyagramlar)
- **Vanilla JavaScript (ES6+)** (Modüler veri dosyaları, dinamik arayüz motorları, `localStorage` ilerleme kaydı)

---

## 📄 Lisans

Bu proje [MIT Lisansı](LICENSE) altında lisanslanmıştır.
