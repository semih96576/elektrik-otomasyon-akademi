/**
 * FAZ 2 - BÖLÜM 12: Mikroelektronik, Bataryalar ve Akıllı Telefonlar
 */

PanoApp.modules.push({
    category: "5. Elektronik ve Gömülü Sistemler",
    pages: [
        {
            id: "akilli_telefonlar",
            icon: "📱",
            badge: "Mikro Mimari",
            title: "Akıllı Telefonların İç Yapısı",
            description: "Cebimizdeki cam ve metal parçası nasıl oluyor da fotoğraf çekip, internete girip aynı anda müzik çalabiliyor? Bir telefonun anatomisi.",
            content: `
                <div class="grid-2">
                    <div class="card">
                        <div class="card-title">🧠 SoC (System on a Chip) Mimarisi</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            Bir bilgisayar kasasını açtığınızda Anakart, İşlemci (CPU), Ekran Kartı (GPU) ve RAM'i ayrı ayrı parçalar olarak görürsünüz. 
                        </p>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                            Telefonun içinde buna yer yoktur! <strong>SoC (Yongada Sistem)</strong> mimarisi sayesinde CPU, GPU, RAM, Yapay Zeka Çekirdeği (NPU) ve Modem (5G), hepsi <em>tek bir silikon yonganın (çipin) içine</em> sığdırılır. Apple A17 Bionic veya Snapdragon 8 Gen 3 buna örnektir.
                        </p>
                        <div class="info-box blue" style="font-size: 0.85rem;">
                            <strong>Transistör Çılgınlığı:</strong> İşlemciler, sadece elektrik akımına izin veren veya kesen (1 veya 0) elektronik anahtarlar olan Transistörlerden oluşur. Eskiden ampul büyüklüğündeydiler. Bugün bir iPhone işlemcisinin içinde <strong>19 Milyar</strong> adet mikroskobik transistör bulunur (3 Nanometre teknolojisi).
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">📡 İletişim: Antenler ve Sensörler</div>
                        <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                            <li><strong>Modem ve RF (Radyo Frekansı):</strong> Sesiniz mikrofonda dijital veriye (0101) çevrilir, RF çipi bunu elektromanyetik dalgalara (örneğin 2.4 GHz) dönüştürüp anten üzerinden baz istasyonuna fırlatır.</li>
                            <li><strong>Jiroskop ve İvmeölçer (MEMS):</strong> Telefonu yan çevirdiğinizde ekranın dönmesini sağlayan sensörlerdir. İçlerinde mikroskobik hareketli kütleler vardır.</li>
                            <li><strong>Kamera (CMOS Sensör):</strong> Mercekten gelen ışık (fotonlar), sensördeki milyonlarca piksele çarpar ve her biri ışığı elektriğe çevirir.</li>
                        </ul>
                    </div>
                </div>
            `
        },
        {
            id: "bataryalar",
            icon: "🔋",
            badge: "Kimyasal Enerji",
            title: "Akü ve Lityum Batarya Mantığı",
            description: "Elektriği depo edemeyiz, ancak onu kimyasal enerjiye çevirip cebimizde taşıyabiliriz. Endüstriyel kurşun-asit akülerden, telefonlardaki Lityum-İyon pillere geçiş.",
            content: `
                <div class="card">
                    <div class="card-title">⚡ Kurşun-Asit vs Lityum-İyon</div>
                    
                    <div class="grid-2">
                        <div>
                            <h4 style="color: var(--accent-amber); margin-bottom: 10px;">🚗 Arabalar ve UPS'ler: Kurşun-Asit Akü</h4>
                            <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                İçinde sülfürik asit ve kurşun plakalar bulunur. Çok ağırdırlar, enerji yoğunlukları düşüktür (aynı enerjiyi depolamak için devasa olmaları gerekir). Ancak <strong>anlık olarak inanılmaz yüksek akım (Amper)</strong> verebilirler (Araba marş motoru için şarttır).
                            </p>
                            
                            <h4 style="color: var(--accent-green); margin-bottom: 10px;">📱 Telefon ve Tesla'lar: Lityum-İyon</h4>
                            <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                Lityum dünyadaki en hafif metaldir. Bu piller küçücük hacme devasa enerji sığdırır. Akıllı telefonlarımızın bu kadar ince olmasının ve elektrikli araçların 500 km menzil yapmasının sebebi bu teknolojidir.
                            </p>
                        </div>

                        <div class="diagram-container">
                            <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" width="100%">
                                <!-- Lityum İyon Pil İç Yapısı -->
                                <rect x="50" y="20" width="200" height="150" fill="#1e293b" rx="8" stroke="#64748b" stroke-width="2"/>
                                
                                <!-- Anot (-) -->
                                <rect x="70" y="40" width="30" height="110" fill="#334155" stroke="#94a3b8"/>
                                <text x="85" y="30" fill="#ef4444" font-weight="bold" font-size="12" text-anchor="middle">(-)</text>
                                <text x="85" y="165" fill="#94a3b8" font-size="8" text-anchor="middle">Anot (Grafit)</text>

                                <!-- Katot (+) -->
                                <rect x="200" y="40" width="30" height="110" fill="#1d4ed8" stroke="#60a5fa"/>
                                <text x="215" y="30" fill="#10b981" font-weight="bold" font-size="12" text-anchor="middle">(+)</text>
                                <text x="215" y="165" fill="#60a5fa" font-size="8" text-anchor="middle">Katot (Lityum)</text>

                                <!-- Seperatör -->
                                <line x1="150" y1="35" x2="150" y2="155" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,4"/>
                                <text x="150" y="170" fill="#f59e0b" font-size="8" text-anchor="middle">Ayırıcı (Separator)</text>

                                <!-- Lityum İyonları Göçü -->
                                <circle cx="120" cy="70" r="5" fill="#fef08a"/>
                                <text x="120" y="72" fill="#000" font-size="6" text-anchor="middle">Li+</text>
                                <path d="M 110 70 L 90 70" fill="none" stroke="#fef08a" stroke-width="1" marker-end="url(#arrow)"/>
                                
                                <circle cx="170" cy="110" r="5" fill="#fef08a"/>
                                <text x="170" y="112" fill="#000" font-size="6" text-anchor="middle">Li+</text>
                                <path d="M 180 110 L 195 110" fill="none" stroke="#fef08a" stroke-width="1" marker-end="url(#arrow)"/>

                                <text x="150" y="100" fill="#cbd5e1" font-size="10" text-anchor="middle" font-weight="bold">ŞARJ / DEŞARJ</text>
                            </svg>
                        </div>
                    </div>
                </div>

                <div class="card" style="margin-top: 20px;">
                    <div class="card-title">🔋 Lityum-İyon Batarya BMS Simülasyonu</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Lityum piller inanılmaz tehlikelidir. Fazla şarj ederseniz (Overcharge) veya tamamen bitirirseniz (Overdischarge) patlayabilir veya ölebilirler. Bu yüzden telefonlarda <strong>BMS (Battery Management System)</strong> çipi bulunur. Şarj aletini ne kadar takılı bırakırsanız bırakın, BMS %100 olunca akımı keser!
                    </p>

                    <div class="simulator-panel" style="background: #000; border-radius: 12px; padding: 20px;">
                        <div class="grid-2" style="align-items: center;">
                            <!-- Batarya Görseli -->
                            <div style="display: flex; justify-content: center; align-items: center; position: relative;">
                                <div style="width: 100px; height: 180px; border: 4px solid #fff; border-radius: 10px; position: relative; padding: 4px;">
                                    <div style="position: absolute; top: -10px; left: 50%; transform: translateX(-50%); width: 30px; height: 6px; background: #fff; border-radius: 4px 4px 0 0;"></div>
                                    <!-- Doluluk seviyesi -->
                                    <div id="sim-batt-fill" style="position: absolute; bottom: 4px; left: 4px; right: 4px; height: 20%; background: #ef4444; border-radius: 4px; transition: height 0.3s, background 0.5s;"></div>
                                    
                                    <!-- % Yazısı -->
                                    <div id="sim-batt-pct" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); color: #fff; font-size: 1.5rem; font-weight: bold; font-family: monospace; text-shadow: 1px 1px 2px #000;">20%</div>
                                </div>
                                
                                <!-- Şarj İkonu -->
                                <div id="sim-batt-bolt" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 3rem; color: #f59e0b; opacity: 0; filter: drop-shadow(0 0 5px #f59e0b);">⚡</div>
                            </div>

                            <!-- BMS Kontrol Merkezi -->
                            <div style="background: #1e293b; padding: 15px; border-radius: 8px;">
                                <div style="color: #60a5fa; font-weight: bold; margin-bottom: 10px;">BMS (BATTERY MANAGEMENT)</div>
                                
                                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px; font-size: 0.85rem;">
                                    <div style="color: #94a3b8;">Hücre Voltajı: <br><span id="sim-batt-v" style="color: #fff; font-size: 1.2rem; font-family: monospace;">3.60 V</span></div>
                                    <div style="color: #94a3b8;">Akım (mA): <br><span id="sim-batt-a" style="color: #fff; font-size: 1.2rem; font-family: monospace;">-500 mA</span></div>
                                </div>

                                <div id="sim-bms-status" style="padding: 5px; background: rgba(245,158,11,0.2); color: #f59e0b; font-weight: bold; font-size: 0.8rem; text-align: center; border-radius: 4px; margin-bottom: 15px;">
                                    DEŞARJ OLUYOR (Telefon Kullanımda)
                                </div>

                                <button id="sim-batt-btn" class="tab-btn" style="background:#10b981; color:#fff; width:100%; padding:10px;" onclick="BattSim.toggleCharge()">🔌 Şarja Tak</button>
                            </div>
                        </div>
                    </div>
                </div>
            `,
            onLoad: function() {
                window.BattSim = {
                    pct: 20,
                    isCharging: false,
                    interval: null,

                    updateUI() {
                        const fill = document.getElementById('sim-batt-fill');
                        const pctTxt = document.getElementById('sim-batt-pct');
                        const voltTxt = document.getElementById('sim-batt-v');
                        const ampTxt = document.getElementById('sim-batt-a');
                        const statusBox = document.getElementById('sim-bms-status');
                        const bolt = document.getElementById('sim-batt-bolt');

                        fill.style.height = this.pct + '%';
                        pctTxt.innerText = this.pct + '%';

                        // Voltaj hesabı (3.0V = %0, 4.2V = %100 arası basitleştirilmiş)
                        const voltage = 3.0 + (this.pct * 1.2 / 100);
                        voltTxt.innerText = voltage.toFixed(2) + ' V';

                        // Renk
                        if(this.pct <= 20) fill.style.background = '#ef4444';
                        else if(this.pct <= 50) fill.style.background = '#f59e0b';
                        else fill.style.background = '#10b981';

                        if(this.isCharging) {
                            bolt.style.opacity = 1;
                            
                            if(this.pct >= 100) {
                                // Tam dolu, BMS akımı kesti
                                this.pct = 100;
                                ampTxt.innerText = '0 mA';
                                statusBox.innerText = 'BMS KORUMASI: Şarj Tamamlandı. Akım Kesildi.';
                                statusBox.style.background = 'rgba(16,185,129,0.2)';
                                statusBox.style.color = '#34d399';
                                bolt.style.opacity = 0; // Dolunca şarj işareti gitsin
                            } else {
                                // Şarj oluyor
                                ampTxt.innerText = '+2000 mA (Hızlı Şarj)';
                                ampTxt.style.color = '#10b981';
                                statusBox.innerText = 'ŞARJ OLUYOR';
                                statusBox.style.background = 'rgba(59,130,246,0.2)';
                                statusBox.style.color = '#60a5fa';
                            }
                        } else {
                            bolt.style.opacity = 0;
                            
                            if(this.pct <= 0) {
                                // Tam boş
                                this.pct = 0;
                                ampTxt.innerText = '0 mA';
                                statusBox.innerText = 'BMS KORUMASI: Telefon Kapandı. Alt Limit 3.0V.';
                                statusBox.style.background = 'rgba(239,68,68,0.2)';
                                statusBox.style.color = '#f87171';
                            } else {
                                // Deşarj oluyor
                                ampTxt.innerText = '-500 mA';
                                ampTxt.style.color = '#ef4444';
                                statusBox.innerText = 'DEŞARJ OLUYOR (Telefon Kullanımda)';
                                statusBox.style.background = 'rgba(245,158,11,0.2)';
                                statusBox.style.color = '#f59e0b';
                            }
                        }
                    },

                    toggleCharge() {
                        this.isCharging = !this.isCharging;
                        const btn = document.getElementById('sim-batt-btn');
                        
                        if(this.isCharging) {
                            btn.innerText = "🔌 Şarjdan Çıkar";
                            btn.style.background = "#ef4444";
                        } else {
                            btn.innerText = "🔌 Şarja Tak";
                            btn.style.background = "#10b981";
                        }

                        clearInterval(this.interval);
                        
                        this.interval = setInterval(() => {
                            if(this.isCharging) {
                                if(this.pct < 100) this.pct += 1;
                            } else {
                                if(this.pct > 0) this.pct -= 1;
                            }
                            this.updateUI();
                        }, 200); // Hızlı animasyon
                        
                        this.updateUI();
                    }
                };
                BattSim.updateUI();
                
                // Başlangıçta deşarj başlasın
                BattSim.interval = setInterval(() => {
                    if(!BattSim.isCharging && BattSim.pct > 0) {
                        BattSim.pct -= 1;
                        BattSim.updateUI();
                    }
                }, 1000);
            }
        }
    ]
});
