const curriculumData = [];
const langs = ["C / C++ (Gömülü Sistemlerin Dili)", "Python (Yüksek Seviye & IoT)", "Otomasyon (Ladder Logic/PLC)"];
const daysList = [
    ["Yazılımın Temeli ve Değişkenler", "Algoritmalar ve Donanım Analojisi", "Karar Yapıları (If-Else) ve Röle Kontrol", "Döngüler (For/While)", "Diziler ve Sensör Verisi Toplama", "Fonksiyonlar", "Pointerlar ve Donanım Adresi", "Struct ve Çoklu Veri Yönetimi", "Seri Haberleşme (UART/I2C)", "Gelişmiş Gömülü C Mimarisi"],
    ["Python'a Giriş ve Veri Tipleri", "Listeler ve Sözlükler", "Döngüler ve Veri Analizi", "Fonksiyonlar ve Modüller", "Dosya Okuma (Log Analizi)", "Pandas ile Enerji Verisi", "Matplotlib ile Grafik Çizimi", "MQTT ile IoT Katmanı", "Hata Yakalama (Try-Except)", "Python ile Pano Paneli"],
    ["PLC Temelleri ve Donanım Yapısı", "LAD / Merdiven Mantığı", "Açık ve Kapalı Kontaklar", "Çıkış Bobinleri ve Röle Çekme", "Mühürleme (Latching)", "Zamanlayıcılar (TON)", "Zamanlayıcılar (TOF)", "Sayıcılar (CTU/CTD)", "Karşılaştırma Komutları", "Gerçek Saha Süreç Kontrolü"]
];

let dayCounter = 1;
for (let langIdx = 0; langIdx < langs.length; langIdx++) {
    for (let d = 0; d < 10; d++) {
        let topic = daysList[langIdx][d];
        
        curriculumData.push({
            day: dayCounter,
            title: `Gün ${dayCounter}: ${topic}`,
            language: langs[langIdx],
            realLife: `${topic} konusu endüstride kritik bir alandır. Tüm kodlamalar EEM altyapısına uygun işlenir.`,
            theory: `
                <h3>Hoş Geldin Meslektaşım! (GÜN ${dayCounter})</h3>
                <p>Bu ders devasa bir sayfaya dönüştürüldü. Sen bir Elektrik-Elektronik Mühendisisin ve <strong>${topic}</strong> konusu senin sahada PLC, sensör, veya SCADA tasarlarken kullanacağın ana dildir.</p>
                <h4>1. Kapsamlı Teorik Bilgi</h4>
                <p>Sadece kodu yazıp geçmek amatörlüktür. Yazdığın her kod mikrodenetleyicide veya PLC CPU'sunda ms seviyesinde tarama zamanı (scan time) yaratır. Gecikmeler mekanik sistemlere zarar verebilir.</p>
                <h4>2. Donanım Senaryosu</h4>
                <ul>
                    <li><strong>Mikroişlemci/PLC Uyum:</strong> Bu kod satırları donanımın I/O pinleri üzerinde koşturulduğunda röleler çekecek.</li>
                    <li><strong>Güvenlik Marjı:</strong> Watchdog Timer (Bekçi Köpeği) veya Hata Yakalama blokları eklemezsen yazılım kilitlenir, makine yanar.</li>
                </ul>
                <div style="background:rgba(16, 185, 129, 0.1); border-left:4px solid #10b981; padding:15px; margin:20px 0;">
                    <strong>🧠 Profesyonel Tavsiye:</strong> Kod organizasyonunda Clean Code mantığını izlemezsen, bakım mühendisi sistem çöktüğünde senin yazdığın koda bakıp nerede hata olduğunu bulamaz. Kapsamlı yorum satırı, sabit değişken tanımlamaları EEM'nin şartıdır.
                </div>
            `,
            practice: {
                theory: "Sektör Pratiği Sorusu",
                question: `${topic} mantığı aşağıdakilerden hangisinde en çok kullanılır?`,
                options: [
                    "Sistem arıza tespiti ve loglama",
                    "Elektriksel kablo kalınlığı seçimi",
                    "Pano sacı montajı",
                    "Aydınlatma armatürü rengi seçimi"
                ],
                correct: 0,
                successMsg: "Tebrikler! Yazılım ve donanım mantığını EEM bakış açısıyla doğru eşleştirdin.",
                errorMsg: "Yanlış Cevap. Mühendislikte mantığı kodla dijital dünyaya aktarırız."
            },
            codeTask: {
                instruction: `Aşağıdaki alana ${topic} prensibine uygun basit bir sözdizimi yazın.`,
                solution: "// Çözüm kodu donanımsal yapıyı temsil etmelidir.."
            }
        });
        dayCounter++;
    }
}
