/**
 * FAZ 2 - BÖLÜM 11: Gömülü Sistemler ve IoT (Arduino, ESP32, Raspberry Pi)
 */

PanoApp.modules.push({
    category: "5. Elektronik ve Gömülü Sistemler",
    pages: [
        {
            id: "gomulu_sistemler",
            icon: "💻",
            badge: "IoT ve Maker",
            title: "Arduino, ESP32 ve Raspberry Pi",
            description: "Devasa PLC'lerin pabucunu dama atan minik devler. Endüstri 4.0'ın ve Akıllı Evlerin arkasındaki mikrodenetleyiciler nasıl çalışır?",
            content: `
                <div class="tabs">
                    <button class="tab-btn active" onclick="PanoApp.switchTab('makerTabs', 'arduino')">Arduino (Başlangıç)</button>
                    <button class="tab-btn" onclick="PanoApp.switchTab('makerTabs', 'esp32')">ESP32 (IoT & Wi-Fi)</button>
                    <button class="tab-btn" onclick="PanoApp.switchTab('makerTabs', 'raspberry')">Raspberry Pi (Mini Bilgisayar)</button>
                </div>

                <div id="makerTabs">
                    <!-- ARDUINO -->
                    <div id="arduino" class="tab-content" style="display:block;">
                        <div class="grid-2">
                            <div>
                                <h3 style="color:var(--accent-blue); margin-bottom: 15px;">🛠️ Maker Dünyasına Giriş: Arduino UNO</h3>
                                <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                    Arduino, elektroniği yazılımla birleştirmenin en kolay yoludur. Üzerinde bir <strong>Mikrodenetleyici (ATmega328P)</strong> bulunur. Bu çip aslında minik, çok basit bir bilgisayardır (İşlemcisi, RAM'i ve hafızası tek bir silikon parçasının içindedir).
                                </p>
                                <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                                    <li><strong>Analog Girişler (A0-A5):</strong> Işık sensörü (LDR) veya sıcaklık sensörü (LM35) bağlayıp 0-5V arası değişen voltajı okursunuz (0-1023 arası dijital değere çevrilir).</li>
                                    <li><strong>Dijital Çıkışlar (Pin 0-13):</strong> 5V vererek LED yakar, Röle çektirir veya motor sürersiniz.</li>
                                    <li>C/C++ benzeri basit bir dille kodlanır (<code>setup()</code> ve <code>loop()</code> fonksiyonları).</li>
                                </ul>
                            </div>
                            <div class="diagram-container" style="background:#1e293b; padding:15px;">
                                <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" width="100%">
                                    <!-- Arduino Board -->
                                    <rect x="20" y="20" width="160" height="110" fill="#0284c7" rx="5"/>
                                    <!-- Çip -->
                                    <rect x="60" y="55" width="80" height="25" fill="#1e293b" rx="2"/>
                                    <text x="100" y="70" fill="#fff" font-size="8" text-anchor="middle">ATmega328P</text>
                                    <!-- Pinler -->
                                    <rect x="30" y="25" width="100" height="10" fill="#0f172a"/>
                                    <text x="80" y="33" fill="#fff" font-size="6" text-anchor="middle">Dijital Pinler (PWM)</text>
                                    
                                    <rect x="70" y="115" width="60" height="10" fill="#0f172a"/>
                                    <text x="100" y="123" fill="#fff" font-size="6" text-anchor="middle">Analog In (A0-A5)</text>

                                    <!-- USB -->
                                    <rect x="15" y="40" width="15" height="20" fill="#cbd5e1" stroke="#94a3b8"/>
                                    <!-- Güç Jakı -->
                                    <rect x="15" y="80" width="15" height="20" fill="#000"/>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <!-- ESP32 -->
                    <div id="esp32" class="tab-content" style="display:none;">
                        <div class="grid-2">
                            <div>
                                <h3 style="color:var(--accent-amber); margin-bottom: 15px;">🌐 IoT'nin Kralı: ESP32</h3>
                                <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                    Arduino harikadır ama <em>İnternete bağlanamaz</em>. Günümüzde her şeyin telefona bağlı olması (IoT - Nesnelerin İnterneti) gerekiyor. İşte burada sahneye ESP32 çıkıyor.
                                </p>
                                <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                                    <li><strong>Dahili Wi-Fi & Bluetooth:</strong> Çipin içinde kablosuz iletişim anteni bulunur. Kombiyi cepten açmanızı sağlayan rölenin beyni genellikle budur.</li>
                                    <li><strong>Çok Güçlü:</strong> Arduino 16 MHz hızındayken ESP32 240 MHz hızında çift çekirdekli çalışır.</li>
                                    <li>Giyilebilir teknolojiler, akıllı prizler ve sensör ağları için mükemmeldir. Üstelik çok ucuzdur (~$3).</li>
                                </ul>
                            </div>
                            <div class="info-box amber">
                                <strong>Gerçek Hayat Örneği:</strong> Akıllı tarım uygulamasında, tarladaki nem sensörünü okuyup Wi-Fi üzerinden AWS Bulutuna veya Blynk uygulamasına veri gönderen cihaz büyük ihtimalle bir ESP32'dir.
                            </div>
                        </div>
                    </div>

                    <!-- RASPBERRY PI -->
                    <div id="raspberry" class="tab-content" style="display:none;">
                        <div class="grid-2">
                            <div>
                                <h3 style="color:var(--accent-green); margin-bottom: 15px;">🍓 Gerçek Bir Bilgisayar: Raspberry Pi</h3>
                                <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                    Arduino ve ESP32 <em>Mikrodenetleyici</em>dir (İşletim sistemleri yoktur, sadece yüklediğiniz tek bir C kodunu sonsuza dek çalıştırırlar). 
                                    Raspberry Pi ise bir <strong>Mikroişlemci (SBC - Single Board Computer)</strong> kartıdır.
                                </p>
                                <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                                    <li>Üzerinde gerçek bir İşletim Sistemi (genellikle Linux tabanlı Raspberry Pi OS) çalışır.</li>
                                    <li>HDMI portuna monitör, USB portlarına klavye mouse takıp masaüstü bilgisayar gibi kullanabilirsiniz.</li>
                                    <li>Görüntü işleme (Kameradan yüz tanıma), web sunucusu barındırma, VPN kurma veya karmaşık yapay zeka algoritmaları koşturmak için kullanılır.</li>
                                </ul>
                            </div>
                            <div class="info-box green">
                                <strong>Kıyaslama:</strong> Motorun ne kadar döneceğini hesaplamak için <strong>Arduino/ESP32</strong> kullanılır. Kameradan geçen aracın plakasını okuyup veritabanında sorgulayan sistem ise <strong>Raspberry Pi</strong>'dir.
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card" style="margin-top: 20px;">
                    <div class="card-title">💡 Akıllı Ev Simülasyonu (ESP32 + Röle)</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Aşağıdaki telefon ekranından (IoT App) "Işığı Aç" komutunu gönderin. Wi-Fi üzerinden buluta giden veri, evdeki ESP32'ye ulaşacak ve ESP32 pini 5V yaparak Röleyi çektirecek.
                    </p>

                    <div class="grid-2" style="background:#0f172a; border-radius:8px; padding:20px; align-items:center;">
                        
                        <!-- Akıllı Telefon -->
                        <div style="width: 160px; height: 300px; background: #000; border: 8px solid #334155; border-radius: 20px; margin: 0 auto; position: relative;">
                            <div style="position: absolute; top: 10px; left: 50%; transform: translateX(-50%); width: 40px; height: 4px; background: #1e293b; border-radius: 2px;"></div>
                            <div style="padding: 20px 10px; text-align: center; color: #fff; margin-top: 20px;">
                                <div style="font-size: 0.8rem; color: #94a3b8; margin-bottom: 30px;">Smart Home App</div>
                                <div id="sim-app-status" style="font-size: 1.5rem; font-weight: bold; margin-bottom: 20px; color: #ef4444;">KAPALI</div>
                                <button onclick="IoT_Sim.toggleLight()" style="width: 80px; height: 80px; border-radius: 50%; border: none; background: #1e293b; color: #fff; font-size: 2rem; cursor: pointer; transition: 0.3s; box-shadow: 0 4px 6px rgba(0,0,0,0.3);" id="sim-app-btn">
                                    💡
                                </button>
                                <div id="sim-wifi-signal" style="margin-top: 30px; color: #3b82f6; opacity: 0; font-size: 0.8rem;">📡 Veri Gönderiliyor...</div>
                            </div>
                        </div>

                        <!-- ESP32 ve Röle Devresi -->
                        <div class="diagram-container" style="background:transparent; border:none;">
                            <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" width="100%">
                                <!-- Cloud -->
                                <path d="M 50 40 Q 60 20 80 20 Q 100 20 110 35 Q 130 30 140 50 Q 150 70 120 80 Q 90 90 70 80 Q 40 70 50 40" fill="#3b82f6" opacity="0.8"/>
                                <text x="95" y="55" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">AWS Cloud</text>
                                
                                <!-- Wi-Fi Sinyali -->
                                <path id="svg-wifi" d="M 95 90 L 95 130" fill="none" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4,4" opacity="0.3"/>

                                <!-- ESP32 -->
                                <rect x="75" y="130" width="40" height="60" fill="#1e293b" stroke="#cbd5e1"/>
                                <rect x="85" y="135" width="20" height="15" fill="#cbd5e1"/> <!-- Anten -->
                                <text x="95" y="165" fill="#fff" font-size="8" text-anchor="middle">ESP32</text>
                                <circle cx="110" cy="180" r="3" fill="#f59e0b"/> <!-- Pin D4 -->
                                <text x="125" y="183" fill="#94a3b8" font-size="6">D4</text>

                                <!-- Sinyal Kablosu -->
                                <path d="M 110 180 L 160 180" fill="none" stroke="#f59e0b" stroke-width="2" id="svg-wire-signal"/>

                                <!-- Röle Modülü -->
                                <rect x="160" y="160" width="40" height="30" fill="#b91c1c" rx="2"/>
                                <text x="180" y="178" fill="#fff" font-size="8" text-anchor="middle">5V Röle</text>
                                
                                <!-- 220V Kablo -->
                                <path d="M 200 165 L 240 165" fill="none" stroke="#ef4444" stroke-width="2"/> <!-- Faz (L) -->
                                <path d="M 240 165 L 240 100" fill="none" stroke="#ef4444" stroke-width="2" id="svg-wire-live"/> 

                                <!-- Lamba -->
                                <circle cx="240" cy="80" r="20" fill="#1e293b" stroke="#64748b" stroke-width="2" id="svg-lamp"/>
                                <path d="M 230 80 L 250 80 M 240 70 L 240 90" stroke="#64748b" stroke-width="1"/>
                                
                                <path d="M 240 60 L 240 20 L 290 20" fill="none" stroke="#3b82f6" stroke-width="2"/> <!-- Nötr (N) -->
                                <text x="290" y="15" fill="#94a3b8" font-size="8">Nötr</text>
                                <text x="200" y="160" fill="#ef4444" font-size="8">Faz (220V)</text>
                            </svg>
                        </div>
                    </div>
                </div>
            `,
            onLoad: function() {
                window.IoT_Sim = {
                    lightOn: false,
                    isProcessing: false,

                    toggleLight() {
                        if(this.isProcessing) return;
                        this.isProcessing = true;
                        this.lightOn = !this.lightOn;

                        // Telefonda Wi-Fi yollama animasyonu
                        const signalText = document.getElementById('sim-wifi-signal');
                        signalText.style.opacity = 1;

                        // SVG Wi-Fi animasyonu
                        const svgWifi = document.getElementById('svg-wifi');
                        svgWifi.style.opacity = 1;
                        svgWifi.style.stroke = '#10b981';

                        setTimeout(() => {
                            signalText.style.opacity = 0;
                            svgWifi.style.opacity = 0.3;
                            svgWifi.style.stroke = '#3b82f6';
                            
                            // ESP32 Pini 5V oldu
                            document.getElementById('svg-wire-signal').style.stroke = this.lightOn ? '#ef4444' : '#f59e0b';
                            
                            // Röle çekti, lamba yandı
                            document.getElementById('svg-lamp').style.fill = this.lightOn ? '#fef08a' : '#1e293b';
                            document.getElementById('svg-lamp').style.stroke = this.lightOn ? '#eab308' : '#64748b';
                            
                            // Telefon UI güncelle
                            const status = document.getElementById('sim-app-status');
                            status.innerText = this.lightOn ? 'AÇIK' : 'KAPALI';
                            status.style.color = this.lightOn ? '#10b981' : '#ef4444';
                            
                            const btn = document.getElementById('sim-app-btn');
                            btn.style.background = this.lightOn ? '#eab308' : '#1e293b';

                            this.isProcessing = false;
                        }, 800); // 800ms Ağ Gecikmesi (Latency) Simülasyonu
                    }
                };
            }
        }
    ]
});
