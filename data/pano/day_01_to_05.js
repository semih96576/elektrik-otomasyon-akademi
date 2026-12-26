/**
 * 30 GÜNLÜK BOOTCAMP - MODÜL 1: Temel Şalt, Tesisat ve Koruma
 * Gün 1 - Gün 5
 */

PanoApp.modules.push({
    category: "Modül 1: Temel Şalt ve Koruma (Gün 1-5)",
    days: [
        {
            id: "gun_01",
            icon: "🛡️",
            badge: "Gün 1",
            title: "TMŞ, MCB ve Kaçak Akım (RCD) Derinlemesine",
            description: "Bir panonun kapağını açtığınızda hayatınızı emanet ettiğiniz o kara kutular (şalterler) tam olarak neye göre açma yapar? Kesme kapasitesi (kA) neden hayati önem taşır?",
            content: `    <div style=\"padding:20px; font-size:1.05rem; line-height:1.8; color:var(--text-main);\">        <h2 style=\"color:var(--accent-amber); font-size:1.8rem; margin-bottom:15px;\">🛠️ TMŞ, MCB ve Kaçak Akım (RCD) Derinlemesine (Kapsamlı Tasarım Rehberi)</h2>        <p style=\"font-size:1.15rem; color:var(--text-muted); margin-bottom:20px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:15px;\">            Bir panonun kapağını açtığınızda hayatınızı emanet ettiğiniz o kara kutular (şalterler) tam olarak neye göre açma yapar? Kesme kapasitesi (kA) neden hayati önem taşır?        </p>        <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">1. Panoda Mühendislik Standardı ve Tasarım Felsefesi</h3>        <p>Endüstriyel pano tasarımı (Control Panel Design), sahada IEC 61439 standartlarına tam uyumu şart koşan bir uzmanlıktır. Elektriksel gürültülerin filtrelenmesi, EMC/EMI uyumluluğu, termal yönetim (pano içi sıcaklık hesaplaması) ve IP koruma sınıfı tasarımın başından kalibre edilir. Bir panoyu tasarlamak sadece şalt malzemelerini dizmek değil; kısa devre termik/manyetik dayanımları (Icu/Ics), güç formasyonları (Form 1\'den Form 4b\'ye kadar ayrım), kısa devre akımlarında barların elektrodinamik kuvvetlere dayanımı gibi ileri mühendislik hesaplarını yönetmektir.</p>                <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">2. Ekipman Seçimi: Termik Eğriler, Kaskad Bağlantı ve Derating</h3>        <p>Pano içi sıcaklık 45-50°C\'yi bulduğunda tüm şalt cihazlarının nominal akım taşıma kapasiteleri \'Derating\' eğrisine göre düşer. 100A çeken bir motor için salt 100A termik manyetik şalter seçilmez; demeraj akımı, sıcaklık katsayısı ve IEC selektivite tablosuna göre back-up (kaskad) koruma sağlanır.</p>        <ul style=\"background:rgba(255,255,255,0.03); padding:20px 20px 20px 40px; border-radius:10px;\">            <li><strong>Şalt Yerleşimi:</strong> Yüksek akım çeken VFD/Sürücüler ve Trafolar panonun altına konur (sıcak hava yukarı kalkar).</li>            <li><strong>Sinyal İzolasyonu:</strong> 24V DC analog (4-20mA) sinyal kabloları ile 400V AC güç kabloları asla paralel ve aynı kablo kanalında çekilmez (Elektromanyetik girişim, EMI). Aralarında en az 15 cm mesafe veya metal seperatör kullanılır.</li>            <li><strong>Topraklama Bütünlüğü:</strong> Panonun her kapağı, sacı, montaj plakası ortak topraklama barasına sarı-yeşil 10mm² - 16mm² flexible kablo ile sıkıca bağlanır. (LOTO güvenliği)</li>        </ul>        <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">3. Akım, Isınma ve Kablo Boyutlandırma Hesabı (Saha Sırrı)</h3>        <p>Hesaplarda gerilim düşümü (e) %3\'ü (%5\'i) geçmemelidir. Bunun için In (Nominal Akım) = P / (1.732 * U * cosφ * verim) formülü uygulanır. Çıkan In değerinin ~1.25 katı olan kablo kesiti, açık havada toprak altında (K1 faktörü) ya da kablo kanalında birden çok hat olarak (Kk faktörü) döşendiğinde ne kadar düşüyorsa o kadar emniyet marjı bırakılır.</p>        <table style=\"width:100%; border-collapse:collapse; margin-top:15px; font-size:0.95rem; background:rgba(0,0,0,0.15); border:1px solid rgba(255,255,255,0.1);\">            <tr style=\"background:rgba(245,158,11,0.2);\">                <th style=\"padding:12px; text-align:left;\">Hesap Türü</th>                <th style=\"padding:12px; text-align:left;\">Formül Özeti</th>                <th style=\"padding:12px; text-align:left;\">Endüstriyel Pratikteki Kullanımı</th>            </tr>            <tr>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">Bara Taşıma Kapasitesi</td>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">I_bara(A) ~ A(mm²) x 2 (Kabaca)</td>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">Hesaplanan akım değerleri katalog verisi ile cross-check edilir. Bakır bara kesitlerinde ısınma (Δt) testleri yapılır.</td>            </tr>            <tr>                <td style=\"padding:12px;\">Şasi Termal Dağılımı</td>                <td style=\"padding:12px;\">Q = U x A x ΔT</td>                <td style=\"padding:12px;\">Pano yüzey alanına göre hesap yapılarak (örneğin Rittal Therm) fan ve aspiratörlerin debisi cfm olarak seçilir.</td>            </tr>        </table>                <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">4. Olası Arızalar, Formlar (Troubleshooting & Real World)</h3>        <p>Sahada en sık rastlanan pano arızalarından biri <strong>\'Gevşek Bağlantı (Loose Connection)\'</strong> tır. Pabuç veya yüksük sıkılmayan noktalarda oluşan arklar, termoplastik yanmasına ve yangınlara sebep olur. Tork anahtarı kullanılarak klemensler (Weidmüller, Wago) uygun Newton-metre (Nm) kuvvetiyle sıkılmalıdır. PLC tarafına bağlanacak input sinyalleri mutlaka Röle izolasyonundan (interface relay) geçirilmeli, kısa devrelerin CPU\'yu yakması önlenmelidir.</p>                <p style=\"margin-top:20px; font-weight:bold; color:#10b981;\">✔ Bu dersin sonunda: Tasarım dokümanlarını (EPLAN / AutoCAD) sadece okumakla kalmayacak, mühendislik tolerans alanlarını hesaplayıp hata aramasını usta seviyesinde yapabileceksiniz.</p>    </div>    `,
            onLoad: function() {
                window.Day1Sim = {
                    createShortCircuit() {
                        const kaLimit = parseInt(document.getElementById('sim-ka-select').value) * 1000;
                        const currentValEl = document.getElementById('sim-current-val');
                        const resultEl = document.getElementById('sim-ka-result');
                        
                        // Kısa devre akımı 8.000 ile 12.000 amper arası bir şey olsun
                        const faultCurrent = Math.floor(Math.random() * 4000) + 8000; 
                        
                        currentValEl.innerText = faultCurrent + " A";
                        currentValEl.style.color = "#ef4444";
                        resultEl.style.display = "block";
                        
                        if (faultCurrent <= kaLimit) {
                            resultEl.style.color = "#34d399";
                            resultEl.innerHTML = `[BAŞARILI] Oluşan Kısa Devre Akımı: ${faultCurrent} A. Şalterinizin kesme kapasitesi (${kaLimit} A) bu akımı güvenle kesmeye yetti. Manyetik koruma devreyi 5 milisaniyede açtı!`;
                        } else {
                            resultEl.style.color = "#f87171";
                            resultEl.innerHTML = `[FELAKET] Oluşan Kısa Devre Akımı: ${faultCurrent} A. Şalterinizin kesme kapasitesi sadece ${kaLimit} A! <br><br>Şalterin içindeki ark söndürme odası yetersiz kaldı. Kontaklar sıcaktan birbirine KAYNADI. Şalter patladı ve tesisata alev yürüyor!`;
                        }
                        
                        // 3 saniye sonra normale dön
                        setTimeout(() => {
                            currentValEl.innerText = "16 A";
                            currentValEl.style.color = "#10b981";
                        }, 4000);
                    }
                }
            }
        },
        {
            id: "gun_02",
            icon: "🧲",
            badge: "Gün 2",
            title: "Kontaktör, Termik ve Kumanda Röleleri",
            description: "Bir motorun kalbine iniyoruz. Kontaktör nasıl çalışır, neden yapışır? Termik röle ile faz koruma rölesi arasındaki fark nedir?",
            content: `    <div style=\"padding:20px; font-size:1.05rem; line-height:1.8; color:var(--text-main);\">        <h2 style=\"color:var(--accent-amber); font-size:1.8rem; margin-bottom:15px;\">🛠️ Kontaktör, Termik ve Kumanda Röleleri (Kapsamlı Tasarım Rehberi)</h2>        <p style=\"font-size:1.15rem; color:var(--text-muted); margin-bottom:20px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:15px;\">            Bir motorun kalbine iniyoruz. Kontaktör nasıl çalışır, neden yapışır? Termik röle ile faz koruma rölesi arasındaki fark nedir?        </p>        <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">1. Panoda Mühendislik Standardı ve Tasarım Felsefesi</h3>        <p>Endüstriyel pano tasarımı (Control Panel Design), sahada IEC 61439 standartlarına tam uyumu şart koşan bir uzmanlıktır. Elektriksel gürültülerin filtrelenmesi, EMC/EMI uyumluluğu, termal yönetim (pano içi sıcaklık hesaplaması) ve IP koruma sınıfı tasarımın başından kalibre edilir. Bir panoyu tasarlamak sadece şalt malzemelerini dizmek değil; kısa devre termik/manyetik dayanımları (Icu/Ics), güç formasyonları (Form 1\'den Form 4b\'ye kadar ayrım), kısa devre akımlarında barların elektrodinamik kuvvetlere dayanımı gibi ileri mühendislik hesaplarını yönetmektir.</p>                <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">2. Ekipman Seçimi: Termik Eğriler, Kaskad Bağlantı ve Derating</h3>        <p>Pano içi sıcaklık 45-50°C\'yi bulduğunda tüm şalt cihazlarının nominal akım taşıma kapasiteleri \'Derating\' eğrisine göre düşer. 100A çeken bir motor için salt 100A termik manyetik şalter seçilmez; demeraj akımı, sıcaklık katsayısı ve IEC selektivite tablosuna göre back-up (kaskad) koruma sağlanır.</p>        <ul style=\"background:rgba(255,255,255,0.03); padding:20px 20px 20px 40px; border-radius:10px;\">            <li><strong>Şalt Yerleşimi:</strong> Yüksek akım çeken VFD/Sürücüler ve Trafolar panonun altına konur (sıcak hava yukarı kalkar).</li>            <li><strong>Sinyal İzolasyonu:</strong> 24V DC analog (4-20mA) sinyal kabloları ile 400V AC güç kabloları asla paralel ve aynı kablo kanalında çekilmez (Elektromanyetik girişim, EMI). Aralarında en az 15 cm mesafe veya metal seperatör kullanılır.</li>            <li><strong>Topraklama Bütünlüğü:</strong> Panonun her kapağı, sacı, montaj plakası ortak topraklama barasına sarı-yeşil 10mm² - 16mm² flexible kablo ile sıkıca bağlanır. (LOTO güvenliği)</li>        </ul>        <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">3. Akım, Isınma ve Kablo Boyutlandırma Hesabı (Saha Sırrı)</h3>        <p>Hesaplarda gerilim düşümü (e) %3\'ü (%5\'i) geçmemelidir. Bunun için In (Nominal Akım) = P / (1.732 * U * cosφ * verim) formülü uygulanır. Çıkan In değerinin ~1.25 katı olan kablo kesiti, açık havada toprak altında (K1 faktörü) ya da kablo kanalında birden çok hat olarak (Kk faktörü) döşendiğinde ne kadar düşüyorsa o kadar emniyet marjı bırakılır.</p>        <table style=\"width:100%; border-collapse:collapse; margin-top:15px; font-size:0.95rem; background:rgba(0,0,0,0.15); border:1px solid rgba(255,255,255,0.1);\">            <tr style=\"background:rgba(245,158,11,0.2);\">                <th style=\"padding:12px; text-align:left;\">Hesap Türü</th>                <th style=\"padding:12px; text-align:left;\">Formül Özeti</th>                <th style=\"padding:12px; text-align:left;\">Endüstriyel Pratikteki Kullanımı</th>            </tr>            <tr>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">Bara Taşıma Kapasitesi</td>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">I_bara(A) ~ A(mm²) x 2 (Kabaca)</td>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">Hesaplanan akım değerleri katalog verisi ile cross-check edilir. Bakır bara kesitlerinde ısınma (Δt) testleri yapılır.</td>            </tr>            <tr>                <td style=\"padding:12px;\">Şasi Termal Dağılımı</td>                <td style=\"padding:12px;\">Q = U x A x ΔT</td>                <td style=\"padding:12px;\">Pano yüzey alanına göre hesap yapılarak (örneğin Rittal Therm) fan ve aspiratörlerin debisi cfm olarak seçilir.</td>            </tr>        </table>                <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">4. Olası Arızalar, Formlar (Troubleshooting & Real World)</h3>        <p>Sahada en sık rastlanan pano arızalarından biri <strong>\'Gevşek Bağlantı (Loose Connection)\'</strong> tır. Pabuç veya yüksük sıkılmayan noktalarda oluşan arklar, termoplastik yanmasına ve yangınlara sebep olur. Tork anahtarı kullanılarak klemensler (Weidmüller, Wago) uygun Newton-metre (Nm) kuvvetiyle sıkılmalıdır. PLC tarafına bağlanacak input sinyalleri mutlaka Röle izolasyonundan (interface relay) geçirilmeli, kısa devrelerin CPU\'yu yakması önlenmelidir.</p>                <p style=\"margin-top:20px; font-weight:bold; color:#10b981;\">✔ Bu dersin sonunda: Tasarım dokümanlarını (EPLAN / AutoCAD) sadece okumakla kalmayacak, mühendislik tolerans alanlarını hesaplayıp hata aramasını usta seviyesinde yapabileceksiniz.</p>    </div>    `,
            onLoad: function() {
                window.Day2Sim = {
                    isLatched: false, // Mühürleme durumu

                    updateLines() {
                        const wire1 = document.getElementById('wire-1');
                        const wire2 = document.getElementById('wire-2');
                        const wire3 = document.getElementById('wire-3');
                        const wire4 = document.getElementById('wire-4');
                        const wM1 = document.getElementById('wire-muhur-1');
                        const wM2 = document.getElementById('wire-muhur-2');
                        const contactor = document.getElementById('contactor');

                        // Stop kapalıysa wire2 ye kadar elektrik gelir
                        wire1.style.stroke = '#ef4444';
                        wire2.style.stroke = '#ef4444';
                        wM1.style.stroke = '#ef4444';

                        if(this.isLatched) {
                            wire3.style.stroke = '#ef4444';
                            wM2.style.stroke = '#ef4444';
                            contactor.style.fill = '#f59e0b'; // Çekili
                        } else {
                            wire3.style.stroke = '#fff';
                            wM2.style.stroke = '#fff';
                            contactor.style.fill = '#334155'; // Bırakmış
                        }
                    },

                    pressStart() {
                        if(this.isLatched) return; // Zaten çalışıyorsa bişey yapma
                        
                        // Start butonu kapanır (Açık kontak kapanır)
                        document.getElementById('sw-start').setAttribute('d', 'M 65 95 L 85 95');
                        
                        // Akım kontaktöre ulaşır
                        this.isLatched = true;
                        
                        // Kontaktör çekince kendi NO kontağı da kapanır (MÜHÜRLEME)
                        document.getElementById('sw-muhur').setAttribute('d', 'M 125 95 L 145 95');
                        
                        this.updateLines();
                    },

                    releaseStart() {
                        // Start butonu geri açılır (Yaylıdır)
                        document.getElementById('sw-start').setAttribute('d', 'M 65 100 L 85 95');
                        // Ancak isLatched (mühürleme kontağı) hala kapalı olduğu için kontaktör çekili kalır.
                        this.updateLines();
                    },

                    pressStop() {
                        // Stop butonuna basılınca akım tamamen kesilir
                        document.getElementById('sw-stop').setAttribute('d', 'M 70 55 L 90 50');
                        
                        this.isLatched = false;
                        
                        // Kontaktör bırakınca mühürleme kontağı da açılır
                        document.getElementById('sw-muhur').setAttribute('d', 'M 125 100 L 145 95');
                        
                        this.updateLines();
                        
                        // Stop butonu yaylıdır, geri gelir
                        setTimeout(() => {
                            document.getElementById('sw-stop').setAttribute('d', 'M 70 60 L 90 60');
                            this.updateLines();
                        }, 300);
                    }
                }
            }
        },
        {
            id: "gun_03",
            icon: "🌍",
            badge: "Gün 3",
            title: "Topraklama, Meger ve İzolasyon",
            description: "Şebekede nötr koparsa ne olur? Ekipmanlarımızı neden toprağa gömeriz? Ve motor yanmadan önce bunu Meger (İzolasyon) testi ile nasıl anlarız?",
            content: `    <div style=\"padding:20px; font-size:1.05rem; line-height:1.8; color:var(--text-main);\">        <h2 style=\"color:var(--accent-amber); font-size:1.8rem; margin-bottom:15px;\">🛠️ Topraklama, Meger ve İzolasyon (Kapsamlı Tasarım Rehberi)</h2>        <p style=\"font-size:1.15rem; color:var(--text-muted); margin-bottom:20px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:15px;\">            Şebekede nötr koparsa ne olur? Ekipmanlarımızı neden toprağa gömeriz? Ve motor yanmadan önce bunu Meger (İzolasyon) testi ile nasıl anlarız?        </p>        <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">1. Panoda Mühendislik Standardı ve Tasarım Felsefesi</h3>        <p>Endüstriyel pano tasarımı (Control Panel Design), sahada IEC 61439 standartlarına tam uyumu şart koşan bir uzmanlıktır. Elektriksel gürültülerin filtrelenmesi, EMC/EMI uyumluluğu, termal yönetim (pano içi sıcaklık hesaplaması) ve IP koruma sınıfı tasarımın başından kalibre edilir. Bir panoyu tasarlamak sadece şalt malzemelerini dizmek değil; kısa devre termik/manyetik dayanımları (Icu/Ics), güç formasyonları (Form 1\'den Form 4b\'ye kadar ayrım), kısa devre akımlarında barların elektrodinamik kuvvetlere dayanımı gibi ileri mühendislik hesaplarını yönetmektir.</p>                <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">2. Ekipman Seçimi: Termik Eğriler, Kaskad Bağlantı ve Derating</h3>        <p>Pano içi sıcaklık 45-50°C\'yi bulduğunda tüm şalt cihazlarının nominal akım taşıma kapasiteleri \'Derating\' eğrisine göre düşer. 100A çeken bir motor için salt 100A termik manyetik şalter seçilmez; demeraj akımı, sıcaklık katsayısı ve IEC selektivite tablosuna göre back-up (kaskad) koruma sağlanır.</p>        <ul style=\"background:rgba(255,255,255,0.03); padding:20px 20px 20px 40px; border-radius:10px;\">            <li><strong>Şalt Yerleşimi:</strong> Yüksek akım çeken VFD/Sürücüler ve Trafolar panonun altına konur (sıcak hava yukarı kalkar).</li>            <li><strong>Sinyal İzolasyonu:</strong> 24V DC analog (4-20mA) sinyal kabloları ile 400V AC güç kabloları asla paralel ve aynı kablo kanalında çekilmez (Elektromanyetik girişim, EMI). Aralarında en az 15 cm mesafe veya metal seperatör kullanılır.</li>            <li><strong>Topraklama Bütünlüğü:</strong> Panonun her kapağı, sacı, montaj plakası ortak topraklama barasına sarı-yeşil 10mm² - 16mm² flexible kablo ile sıkıca bağlanır. (LOTO güvenliği)</li>        </ul>        <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">3. Akım, Isınma ve Kablo Boyutlandırma Hesabı (Saha Sırrı)</h3>        <p>Hesaplarda gerilim düşümü (e) %3\'ü (%5\'i) geçmemelidir. Bunun için In (Nominal Akım) = P / (1.732 * U * cosφ * verim) formülü uygulanır. Çıkan In değerinin ~1.25 katı olan kablo kesiti, açık havada toprak altında (K1 faktörü) ya da kablo kanalında birden çok hat olarak (Kk faktörü) döşendiğinde ne kadar düşüyorsa o kadar emniyet marjı bırakılır.</p>        <table style=\"width:100%; border-collapse:collapse; margin-top:15px; font-size:0.95rem; background:rgba(0,0,0,0.15); border:1px solid rgba(255,255,255,0.1);\">            <tr style=\"background:rgba(245,158,11,0.2);\">                <th style=\"padding:12px; text-align:left;\">Hesap Türü</th>                <th style=\"padding:12px; text-align:left;\">Formül Özeti</th>                <th style=\"padding:12px; text-align:left;\">Endüstriyel Pratikteki Kullanımı</th>            </tr>            <tr>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">Bara Taşıma Kapasitesi</td>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">I_bara(A) ~ A(mm²) x 2 (Kabaca)</td>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">Hesaplanan akım değerleri katalog verisi ile cross-check edilir. Bakır bara kesitlerinde ısınma (Δt) testleri yapılır.</td>            </tr>            <tr>                <td style=\"padding:12px;\">Şasi Termal Dağılımı</td>                <td style=\"padding:12px;\">Q = U x A x ΔT</td>                <td style=\"padding:12px;\">Pano yüzey alanına göre hesap yapılarak (örneğin Rittal Therm) fan ve aspiratörlerin debisi cfm olarak seçilir.</td>            </tr>        </table>                <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">4. Olası Arızalar, Formlar (Troubleshooting & Real World)</h3>        <p>Sahada en sık rastlanan pano arızalarından biri <strong>\'Gevşek Bağlantı (Loose Connection)\'</strong> tır. Pabuç veya yüksük sıkılmayan noktalarda oluşan arklar, termoplastik yanmasına ve yangınlara sebep olur. Tork anahtarı kullanılarak klemensler (Weidmüller, Wago) uygun Newton-metre (Nm) kuvvetiyle sıkılmalıdır. PLC tarafına bağlanacak input sinyalleri mutlaka Röle izolasyonundan (interface relay) geçirilmeli, kısa devrelerin CPU\'yu yakması önlenmelidir.</p>                <p style=\"margin-top:20px; font-weight:bold; color:#10b981;\">✔ Bu dersin sonunda: Tasarım dokümanlarını (EPLAN / AutoCAD) sadece okumakla kalmayacak, mühendislik tolerans alanlarını hesaplayıp hata aramasını usta seviyesinde yapabileceksiniz.</p>    </div>    `,
            onLoad: function() {
                window.Day3Sim = {
                    voltage: 500,
                    interval: null,

                    setVoltage(v) {
                        this.voltage = v;
                        document.querySelectorAll('#btn-500v, [onclick^="Day3Sim.setVoltage"]').forEach(b => {
                            b.style.background = '#334155';
                            b.style.border = 'none';
                        });
                        event.target.style.background = '#1e293b';
                        event.target.style.border = '2px solid #fff';
                    },

                    startTest() {
                        const scenario = document.getElementById('sim-motor-scenario').value;
                        const display = document.getElementById('sim-meger-display');
                        const result = document.getElementById('sim-meger-result');
                        
                        document.getElementById('btn-test').style.transform = 'scale(0.95)';
                        document.getElementById('btn-test').style.background = '#b91c1c';

                        display.style.color = '#ef4444'; // Test sırasında kırmızı

                        let currentVal = 0;
                        let targetVal = 0;

                        if(scenario === 'healthy') {
                            targetVal = 500 + Math.random() * 200; // > 500 MΩ
                            result.innerHTML = "<strong>[SAĞLAM]</strong>: İzolasyon mükemmel. Sargılar ile gövde arasında hiçbir elektrik sızıntısı yok. Motor güvenle çalıştırılabilir.";
                            result.style.borderLeftColor = "#10b981";
                        } else if(scenario === 'wet') {
                            targetVal = 1.5 + Math.random() * 2; // 1.5 - 3.5 MΩ
                            result.innerHTML = "<strong>[DİKKAT - NEMLİ]</strong>: Direnç sınırda (1 MΩ'a çok yakın). Motorun içine rutubet veya su sızmış. Motoru hemen çalıştırmayın! Fırınlanarak kurutulması ve tekrar test edilmesi gerekir.";
                            result.style.borderLeftColor = "#f59e0b";
                        } else {
                            targetVal = 0.01 + Math.random() * 0.05; // 0 MΩ (Kısa devre)
                            result.innerHTML = "<strong>[YANMIŞ/KISA DEVRE]</strong>: Direnç SIFIR! Bobin emayesi erimiş ve bakır teller motorun demir gövdesine yapışmış. Eğer enerji verirseniz anında şalter patlar. Bobinaja gidecek (Sarıma).";
                            result.style.borderLeftColor = "#ef4444";
                        }

                        this.interval = setInterval(() => {
                            currentVal += (targetVal - currentVal) * 0.2;
                            if(currentVal > 500) display.innerText = ">500";
                            else display.innerText = currentVal.toFixed(2);
                        }, 50);
                    },

                    stopTest() {
                        clearInterval(this.interval);
                        document.getElementById('btn-test').style.transform = 'scale(1)';
                        document.getElementById('btn-test').style.background = '#ef4444';
                        document.getElementById('sim-meger-display').innerText = "---";
                        document.getElementById('sim-meger-display').style.color = '#10b981';
                    }
                }
            }
        },
        {
            id: "gun_04",
            icon: "⚡",
            badge: "Gün 4",
            title: "Reaktif Güç, Kompanzasyon ve Şönt Reaktör",
            description: "Elektrik faturasında gördüğünüz o devasa 'Reaktif Ceza' bedeli nereden geliyor? Görünür, Aktif ve Reaktif güç (Bira bardağı analojisi) nedir?",
            content: `    <div style=\"padding:20px; font-size:1.05rem; line-height:1.8; color:var(--text-main);\">        <h2 style=\"color:var(--accent-amber); font-size:1.8rem; margin-bottom:15px;\">🛠️ Reaktif Güç, Kompanzasyon ve Şönt Reaktör (Kapsamlı Tasarım Rehberi)</h2>        <p style=\"font-size:1.15rem; color:var(--text-muted); margin-bottom:20px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:15px;\">            Elektrik faturasında gördüğünüz o devasa \'Reaktif Ceza\' bedeli nereden geliyor? Görünür, Aktif ve Reaktif güç (Bira bardağı analojisi) nedir?        </p>        <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">1. Panoda Mühendislik Standardı ve Tasarım Felsefesi</h3>        <p>Endüstriyel pano tasarımı (Control Panel Design), sahada IEC 61439 standartlarına tam uyumu şart koşan bir uzmanlıktır. Elektriksel gürültülerin filtrelenmesi, EMC/EMI uyumluluğu, termal yönetim (pano içi sıcaklık hesaplaması) ve IP koruma sınıfı tasarımın başından kalibre edilir. Bir panoyu tasarlamak sadece şalt malzemelerini dizmek değil; kısa devre termik/manyetik dayanımları (Icu/Ics), güç formasyonları (Form 1\'den Form 4b\'ye kadar ayrım), kısa devre akımlarında barların elektrodinamik kuvvetlere dayanımı gibi ileri mühendislik hesaplarını yönetmektir.</p>                <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">2. Ekipman Seçimi: Termik Eğriler, Kaskad Bağlantı ve Derating</h3>        <p>Pano içi sıcaklık 45-50°C\'yi bulduğunda tüm şalt cihazlarının nominal akım taşıma kapasiteleri \'Derating\' eğrisine göre düşer. 100A çeken bir motor için salt 100A termik manyetik şalter seçilmez; demeraj akımı, sıcaklık katsayısı ve IEC selektivite tablosuna göre back-up (kaskad) koruma sağlanır.</p>        <ul style=\"background:rgba(255,255,255,0.03); padding:20px 20px 20px 40px; border-radius:10px;\">            <li><strong>Şalt Yerleşimi:</strong> Yüksek akım çeken VFD/Sürücüler ve Trafolar panonun altına konur (sıcak hava yukarı kalkar).</li>            <li><strong>Sinyal İzolasyonu:</strong> 24V DC analog (4-20mA) sinyal kabloları ile 400V AC güç kabloları asla paralel ve aynı kablo kanalında çekilmez (Elektromanyetik girişim, EMI). Aralarında en az 15 cm mesafe veya metal seperatör kullanılır.</li>            <li><strong>Topraklama Bütünlüğü:</strong> Panonun her kapağı, sacı, montaj plakası ortak topraklama barasına sarı-yeşil 10mm² - 16mm² flexible kablo ile sıkıca bağlanır. (LOTO güvenliği)</li>        </ul>        <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">3. Akım, Isınma ve Kablo Boyutlandırma Hesabı (Saha Sırrı)</h3>        <p>Hesaplarda gerilim düşümü (e) %3\'ü (%5\'i) geçmemelidir. Bunun için In (Nominal Akım) = P / (1.732 * U * cosφ * verim) formülü uygulanır. Çıkan In değerinin ~1.25 katı olan kablo kesiti, açık havada toprak altında (K1 faktörü) ya da kablo kanalında birden çok hat olarak (Kk faktörü) döşendiğinde ne kadar düşüyorsa o kadar emniyet marjı bırakılır.</p>        <table style=\"width:100%; border-collapse:collapse; margin-top:15px; font-size:0.95rem; background:rgba(0,0,0,0.15); border:1px solid rgba(255,255,255,0.1);\">            <tr style=\"background:rgba(245,158,11,0.2);\">                <th style=\"padding:12px; text-align:left;\">Hesap Türü</th>                <th style=\"padding:12px; text-align:left;\">Formül Özeti</th>                <th style=\"padding:12px; text-align:left;\">Endüstriyel Pratikteki Kullanımı</th>            </tr>            <tr>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">Bara Taşıma Kapasitesi</td>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">I_bara(A) ~ A(mm²) x 2 (Kabaca)</td>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">Hesaplanan akım değerleri katalog verisi ile cross-check edilir. Bakır bara kesitlerinde ısınma (Δt) testleri yapılır.</td>            </tr>            <tr>                <td style=\"padding:12px;\">Şasi Termal Dağılımı</td>                <td style=\"padding:12px;\">Q = U x A x ΔT</td>                <td style=\"padding:12px;\">Pano yüzey alanına göre hesap yapılarak (örneğin Rittal Therm) fan ve aspiratörlerin debisi cfm olarak seçilir.</td>            </tr>        </table>                <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">4. Olası Arızalar, Formlar (Troubleshooting & Real World)</h3>        <p>Sahada en sık rastlanan pano arızalarından biri <strong>\'Gevşek Bağlantı (Loose Connection)\'</strong> tır. Pabuç veya yüksük sıkılmayan noktalarda oluşan arklar, termoplastik yanmasına ve yangınlara sebep olur. Tork anahtarı kullanılarak klemensler (Weidmüller, Wago) uygun Newton-metre (Nm) kuvvetiyle sıkılmalıdır. PLC tarafına bağlanacak input sinyalleri mutlaka Röle izolasyonundan (interface relay) geçirilmeli, kısa devrelerin CPU\'yu yakması önlenmelidir.</p>                <p style=\"margin-top:20px; font-weight:bold; color:#10b981;\">✔ Bu dersin sonunda: Tasarım dokümanlarını (EPLAN / AutoCAD) sadece okumakla kalmayacak, mühendislik tolerans alanlarını hesaplayıp hata aramasını usta seviyesinde yapabileceksiniz.</p>    </div>    `
        },
        {
            id: "gun_05",
            icon: "🏗️",
            badge: "Gün 5",
            title: "Busbar Sistemleri ve Kablolama",
            description: "Fabrikalarda neden kalın, kapkara kablolar yerine tavandan metal borular (Busbar) geçiriyoruz? 6000 Ampere kadar akım nasıl taşınır?",
            content: `    <div style=\"padding:20px; font-size:1.05rem; line-height:1.8; color:var(--text-main);\">        <h2 style=\"color:var(--accent-amber); font-size:1.8rem; margin-bottom:15px;\">🛠️ Busbar Sistemleri ve Kablolama (Kapsamlı Tasarım Rehberi)</h2>        <p style=\"font-size:1.15rem; color:var(--text-muted); margin-bottom:20px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:15px;\">            Fabrikalarda neden kalın, kapkara kablolar yerine tavandan metal borular (Busbar) geçiriyoruz? 6000 Ampere kadar akım nasıl taşınır?        </p>        <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">1. Panoda Mühendislik Standardı ve Tasarım Felsefesi</h3>        <p>Endüstriyel pano tasarımı (Control Panel Design), sahada IEC 61439 standartlarına tam uyumu şart koşan bir uzmanlıktır. Elektriksel gürültülerin filtrelenmesi, EMC/EMI uyumluluğu, termal yönetim (pano içi sıcaklık hesaplaması) ve IP koruma sınıfı tasarımın başından kalibre edilir. Bir panoyu tasarlamak sadece şalt malzemelerini dizmek değil; kısa devre termik/manyetik dayanımları (Icu/Ics), güç formasyonları (Form 1\'den Form 4b\'ye kadar ayrım), kısa devre akımlarında barların elektrodinamik kuvvetlere dayanımı gibi ileri mühendislik hesaplarını yönetmektir.</p>                <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">2. Ekipman Seçimi: Termik Eğriler, Kaskad Bağlantı ve Derating</h3>        <p>Pano içi sıcaklık 45-50°C\'yi bulduğunda tüm şalt cihazlarının nominal akım taşıma kapasiteleri \'Derating\' eğrisine göre düşer. 100A çeken bir motor için salt 100A termik manyetik şalter seçilmez; demeraj akımı, sıcaklık katsayısı ve IEC selektivite tablosuna göre back-up (kaskad) koruma sağlanır.</p>        <ul style=\"background:rgba(255,255,255,0.03); padding:20px 20px 20px 40px; border-radius:10px;\">            <li><strong>Şalt Yerleşimi:</strong> Yüksek akım çeken VFD/Sürücüler ve Trafolar panonun altına konur (sıcak hava yukarı kalkar).</li>            <li><strong>Sinyal İzolasyonu:</strong> 24V DC analog (4-20mA) sinyal kabloları ile 400V AC güç kabloları asla paralel ve aynı kablo kanalında çekilmez (Elektromanyetik girişim, EMI). Aralarında en az 15 cm mesafe veya metal seperatör kullanılır.</li>            <li><strong>Topraklama Bütünlüğü:</strong> Panonun her kapağı, sacı, montaj plakası ortak topraklama barasına sarı-yeşil 10mm² - 16mm² flexible kablo ile sıkıca bağlanır. (LOTO güvenliği)</li>        </ul>        <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">3. Akım, Isınma ve Kablo Boyutlandırma Hesabı (Saha Sırrı)</h3>        <p>Hesaplarda gerilim düşümü (e) %3\'ü (%5\'i) geçmemelidir. Bunun için In (Nominal Akım) = P / (1.732 * U * cosφ * verim) formülü uygulanır. Çıkan In değerinin ~1.25 katı olan kablo kesiti, açık havada toprak altında (K1 faktörü) ya da kablo kanalında birden çok hat olarak (Kk faktörü) döşendiğinde ne kadar düşüyorsa o kadar emniyet marjı bırakılır.</p>        <table style=\"width:100%; border-collapse:collapse; margin-top:15px; font-size:0.95rem; background:rgba(0,0,0,0.15); border:1px solid rgba(255,255,255,0.1);\">            <tr style=\"background:rgba(245,158,11,0.2);\">                <th style=\"padding:12px; text-align:left;\">Hesap Türü</th>                <th style=\"padding:12px; text-align:left;\">Formül Özeti</th>                <th style=\"padding:12px; text-align:left;\">Endüstriyel Pratikteki Kullanımı</th>            </tr>            <tr>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">Bara Taşıma Kapasitesi</td>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">I_bara(A) ~ A(mm²) x 2 (Kabaca)</td>                <td style=\"padding:12px; border-bottom:1px solid rgba(255,255,255,0.05);\">Hesaplanan akım değerleri katalog verisi ile cross-check edilir. Bakır bara kesitlerinde ısınma (Δt) testleri yapılır.</td>            </tr>            <tr>                <td style=\"padding:12px;\">Şasi Termal Dağılımı</td>                <td style=\"padding:12px;\">Q = U x A x ΔT</td>                <td style=\"padding:12px;\">Pano yüzey alanına göre hesap yapılarak (örneğin Rittal Therm) fan ve aspiratörlerin debisi cfm olarak seçilir.</td>            </tr>        </table>                <h3 style=\"color:var(--accent-blue); font-size:1.4rem; margin-top:25px;\">4. Olası Arızalar, Formlar (Troubleshooting & Real World)</h3>        <p>Sahada en sık rastlanan pano arızalarından biri <strong>\'Gevşek Bağlantı (Loose Connection)\'</strong> tır. Pabuç veya yüksük sıkılmayan noktalarda oluşan arklar, termoplastik yanmasına ve yangınlara sebep olur. Tork anahtarı kullanılarak klemensler (Weidmüller, Wago) uygun Newton-metre (Nm) kuvvetiyle sıkılmalıdır. PLC tarafına bağlanacak input sinyalleri mutlaka Röle izolasyonundan (interface relay) geçirilmeli, kısa devrelerin CPU\'yu yakması önlenmelidir.</p>                <p style=\"margin-top:20px; font-weight:bold; color:#10b981;\">✔ Bu dersin sonunda: Tasarım dokümanlarını (EPLAN / AutoCAD) sadece okumakla kalmayacak, mühendislik tolerans alanlarını hesaplayıp hata aramasını usta seviyesinde yapabileceksiniz.</p>    </div>    `
        }
    ]
});
