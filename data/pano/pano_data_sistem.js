/**
 * BÖLÜM 5: Otomasyon, İnternet, GES ve Sistem Bütünü
 */

PanoApp.modules.push({
    category: "5. Otomasyon ve Yeni Nesil Sistemler",
    pages: [
        {
            id: "sifirdan_otomasyon",
            icon: "🤖",
            badge: "PLC & HMI",
            title: "Sıfırdan Otomasyon Mantığı",
            description: "Klasik röleli sistemlerden akıllı PLC'lere geçiş. Bir otomasyon panosu nasıl çalışır, ekranlara veriler nasıl gelir?",
            content: `
                <div class="grid-2">
                    <div>
                        <div class="card" style="margin-bottom: 20px;">
                            <div class="card-title">🔌 Otomasyonun Evrimi</div>
                            <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                                Eskiden bir motoru "Start'a basınca çalışsın, 10 saniye sonra dursun, su deposu dolarsa çalışmasın" şeklinde kontrol etmek için onlarca zaman rölesi, kontaktör ve metrelerce kablo kullanılırdı (Röleli Lojik).
                            </p>
                            <p style="color:var(--text-muted); line-height: 1.6;">
                                Şimdi ise tüm bu karmaşık mantık <strong>PLC (Programlanabilir Lojik Kontrolör)</strong> içindeki yazılımla (örn: Ladder Diyagramı) hallediliyor.
                            </p>
                        </div>
                        <div class="info-box green">
                            <strong>PLC'nin 3 Temel Adımı:</strong><br>
                            1. <strong>Girişleri Oku (Inputs - I):</strong> Butonlara basıldı mı? Sensör su gördü mü?<br>
                            2. <strong>Yazılımı İşle:</strong> Kodu satır satır çalıştırıp karar ver.<br>
                            3. <strong>Çıkışları Güncelle (Outputs - Q):</strong> Kontaktörü çek (motoru başlat), lambayı yak.
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">🖥️ Pano Üzerindeki Ekranlar (HMI)</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            Pano kapağında gördüğünüz dokunmatik ekranlara <strong>HMI (Human Machine Interface - İnsan Makine Arayüzü)</strong> denir.
                        </p>
                        <div class="diagram-container" style="background:#1e293b; padding: 15px;">
                            <svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" width="100%">
                                <!-- HMI -->
                                <rect x="20" y="20" width="80" height="60" fill="#334155" rx="4" stroke="#64748b" stroke-width="2"/>
                                <rect x="30" y="30" width="60" height="40" fill="#0f172a"/>
                                <text x="60" y="55" fill="#10b981" font-size="10" text-anchor="middle">Dokunmatik</text>
                                <text x="60" y="95" fill="#f8fafc" font-size="12" text-anchor="middle" font-weight="bold">HMI</text>
                                
                                <!-- Haberleşme Kablosu -->
                                <path d="M 100 50 L 200 50" fill="none" stroke="#ef4444" stroke-width="3" stroke-dasharray="4,4"/>
                                <text x="150" y="40" fill="#ef4444" font-size="10" text-anchor="middle">Ethernet / RS485</text>
                                
                                <!-- PLC -->
                                <rect x="200" y="20" width="80" height="100" fill="#334155" rx="4" stroke="#64748b" stroke-width="2"/>
                                <rect x="210" y="30" width="60" height="20" fill="#cbd5e1"/>
                                <text x="240" y="45" fill="#000" font-size="10" text-anchor="middle" font-weight="bold">SIEMENS S7</text>
                                <text x="240" y="80" fill="#f8fafc" font-size="12" text-anchor="middle" font-weight="bold">PLC</text>
                                
                                <!-- I/O -->
                                <path d="M 240 120 L 240 140" fill="none" stroke="#f59e0b" stroke-width="2"/>
                                <text x="240" y="148" fill="#f59e0b" font-size="8" text-anchor="middle">Sensörler / Valfler</text>
                            </svg>
                        </div>
                        <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                            <li>HMI ekranının <em>kendisi</em> karar vermez. O sadece PLC'nin içindeki değişkenleri (sıcaklık, hız) okur ve ekrana çizer.</li>
                            <li>Ekranda bir butona bastığınızda, HMI kablo üzerinden (genellikle Ethernet veya RS485) PLC'ye "M0.1 hafıza bitini aktif et" der. Gerisini PLC halleder.</li>
                        </ul>
                    </div>
                </div>
            `
        },
        {
            id: "iot_ve_ges",
            icon: "☀️",
            badge: "Geleceğin Teknolojileri",
            title: "Endüstriyel İnternet ve GES Kurulumu",
            description: "Panoları internete nasıl bağlıyoruz? Çatıdaki güneş panelleri şebekeyle nasıl entegre çalışıyor?",
            content: `
                <div class="tabs">
                    <button class="tab-btn active" onclick="PanoApp.switchTab('yeniTabs', 'internet')">🌐 Endüstriyel İnternet (IoT)</button>
                    <button class="tab-btn" onclick="PanoApp.switchTab('yeniTabs', 'ges')">☀️ Güneş Enerjisi (GES)</button>
                </div>

                <div id="yeniTabs">
                    <div id="internet" class="tab-content" style="display:block;">
                        <div class="card">
                            <div class="card-title">📡 Bir Panoyu İnternete Çıkarmak</div>
                            <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                Evdeki bilgisayarınızı internete bağlamak kolaydır. Peki içinden 380V geçen gürültülü bir panodaki PLC'yi güvenle buluta (Cloud) nasıl aktarırız?
                            </p>
                            
                            <div class="grid-3" style="gap: 15px;">
                                <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); padding: 15px; border-radius: 8px;">
                                    <h4 style="color: var(--accent-blue); margin-bottom: 10px;">1. Modbus Ağını Kur</h4>
                                    <p style="color:var(--text-muted); font-size: 0.85rem;">Panodaki enerji analizörü (ENTES), jeneratör modülü (ComAp) ve PLC kendi aralarında genellikle <strong>Modbus RTU (RS485)</strong> veya <strong>Profinet/Modbus TCP</strong> ile konuşur.</p>
                                </div>
                                <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); padding: 15px; border-radius: 8px;">
                                    <h4 style="color: var(--accent-amber); margin-bottom: 10px;">2. IoT Gateway (Router)</h4>
                                    <p style="color:var(--text-muted); font-size: 0.85rem;">Panoya endüstriyel tip bir 4G/LTE Router takılır. Bu cihaz PLC'den gelen verileri okur, şifreler (VPN) ve internete basar.</p>
                                </div>
                                <div style="background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); padding: 15px; border-radius: 8px;">
                                    <h4 style="color: var(--accent-green); margin-bottom: 10px;">3. Bulut (SCADA)</h4>
                                    <p style="color:var(--text-muted); font-size: 0.85rem;">Veriler AWS veya Azure gibi sunuculardaki bir SCADA yazılımına (örn: Ignition, Node-RED) ulaşır. Cep telefonunuzdan anlık kW tüketimini izlersiniz.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div id="ges" class="tab-content" style="display:none;">
                        <div class="card">
                            <div class="card-title">☀️ GES (Güneş Enerji Santrali) Kurulum Mantığı</div>
                            <div class="grid-2">
                                <div>
                                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                        Çatıya panel koymakla iş bitmez. Güneş panelleri <strong>Doğru Akım (DC)</strong> üretir (örn: 600V DC). Oysa fabrika ve şebeke <strong>Alternatif Akım (AC - 400V 50Hz)</strong> ile çalışır.
                                    </p>
                                    <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                                        <li><strong>İnverter (Evirici):</strong> Sistemin kalbidir. DC'yi AC'ye çevirir. Aynı zamanda şebekenin 50Hz frekansı ile kendini tam olarak <strong>Senkronize</strong> eder.</li>
                                        <li><strong>Çift Yönlü Sayaç:</strong> Tesiste üretilen enerji önce içeride tüketilir (öz tüketim). Kalan fazla enerji şebekeye satılır. Sayaç hem giren hem çıkan enerjiyi ölçer.</li>
                                        <li><strong>Şebeke Yoksa GES de Yok:</strong> "Elektrik kesilince güneş var, fabrikam çalışır" <strong>YALANDIR</strong> (Akü/Hibrit sistem yoksa). Şebeke kesildiğinde İnverter, güvenlik gereği (şebekeye bakım yapan işçiyi çarpmamak için) üretimi anında durdurur (Anti-Islanding).</li>
                                    </ul>
                                </div>
                                <div class="diagram-container">
                                    <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" width="100%">
                                        <!-- Güneş Paneli -->
                                        <rect x="20" y="20" width="60" height="40" fill="#0284c7" stroke="#e0f2fe" stroke-width="2"/>
                                        <line x1="40" y1="20" x2="40" y2="60" stroke="#e0f2fe" stroke-width="1"/>
                                        <line x1="60" y1="20" x2="60" y2="60" stroke="#e0f2fe" stroke-width="1"/>
                                        <text x="50" y="80" fill="#38bdf8" font-size="10" text-anchor="middle">Paneller (DC)</text>
                                        
                                        <!-- İnverter -->
                                        <path d="M 80 40 L 130 40" fill="none" stroke="#ef4444" stroke-width="2"/>
                                        <rect x="130" y="10" width="50" height="60" fill="#334155" rx="4"/>
                                        <text x="155" y="30" fill="#f8fafc" font-size="12" text-anchor="middle" font-weight="bold">DC</text>
                                        <line x1="135" y1="40" x2="175" y2="40" stroke="#94a3b8" stroke-width="1"/>
                                        <text x="155" y="55" fill="#f8fafc" font-size="12" text-anchor="middle" font-weight="bold">AC</text>
                                        <text x="155" y="85" fill="#f8fafc" font-size="10" text-anchor="middle">İnverter</text>
                                        
                                        <!-- Sayaç ve Şebeke -->
                                        <path d="M 180 40 L 220 40" fill="none" stroke="#10b981" stroke-width="2"/>
                                        <circle cx="240" cy="40" r="20" fill="none" stroke="#f59e0b" stroke-width="2"/>
                                        <text x="240" y="44" fill="#f59e0b" font-size="12" text-anchor="middle">M</text>
                                        <text x="240" y="75" fill="#f59e0b" font-size="10" text-anchor="middle">Çift Yönlü</text>
                                        
                                        <!-- Fabrika Yükü -->
                                        <path d="M 200 40 L 200 120 L 220 120" fill="none" stroke="#10b981" stroke-width="2"/>
                                        <rect x="220" y="100" width="50" height="40" fill="#64748b"/>
                                        <text x="245" y="125" fill="#fff" font-size="10" text-anchor="middle">Fabrika</text>

                                        <path d="M 260 40 L 290 40" fill="none" stroke="#10b981" stroke-width="2"/>
                                        <text x="275" y="30" fill="#10b981" font-size="10" text-anchor="middle">Şebeke</text>
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `
        }
    ]
});
