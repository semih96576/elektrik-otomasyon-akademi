/**
 * FAZ 2 - BÖLÜM 8: UPS Sistemleri ve Bataryalar
 */

PanoApp.modules.push({
    category: "3. Enerji Kaynakları ve Kontrol",
    pages: [
        {
            id: "ups_ve_aku",
            icon: "🔋",
            badge: "Kesintisiz Enerji",
            title: "UPS ve Akü Sistemleri",
            description: "Şebeke kesildiği anda jeneratör devreye girene kadar geçen o karanlık 10-15 saniyede ameliyathaneler ve veri merkezleri nasıl ayakta kalır?",
            content: `
                <div class="card" style="margin-bottom: 20px;">
                    <div class="card-title">🔌 Neden UPS'e İhtiyacımız Var?</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                        Jeneratörlerin motoru hemen çalışmaz, marş basması, frekansı oturtması yaklaşık 10 ila 15 saniye sürer. Ancak bir veri merkezindeki (Data Center) sunucunun elektriği 20 milisaniye (0.02 saniye) kesilirse tüm sistem resetlenir, veriler kaybolur.
                    </p>
                    <p style="color:var(--text-muted); line-height: 1.6;">
                        İşte UPS (Uninterruptible Power Supply), şebeke ile kritik yük arasında duran devasa bir akü ve inverter grubudur. 
                    </p>
                </div>

                <div class="grid-2">
                    <div class="card">
                        <div class="card-title">🔄 Online (Çift Çevrim) UPS Mimarisi</div>
                        <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px; margin-bottom: 15px;">
                            <li><strong>Çevrim 1 (AC -> DC):</strong> Şebekeden gelen kirli ve dalgalı 400V AC, doğrultucu (Rectifier) ile saf DC'ye çevrilir ve Aküleri doldurur.</li>
                            <li><strong>Çevrim 2 (DC -> AC):</strong> Bu DC enerji Inverter ile tekrar yepyeni, mükemmel sinüs dalgalı ve stabil bir 400V AC'ye çevrilip yüke verilir.</li>
                        </ul>
                        <div class="info-box green">
                            Yük, <strong>hiçbir zaman</strong> doğrudan şebekeye bağlı değildir. Sürekli olarak pillerden ve Inverter'dan beslenir. Şebeke kesildiğinde zaten yük pilden beslendiği için kesintiyi <strong>sıfır milisaniye (0 ms)</strong> olarak hisseder!
                        </div>
                    </div>
                    
                    <div class="diagram-container">
                        <svg viewBox="0 0 450 250" xmlns="http://www.w3.org/2000/svg" width="100%">
                            <!-- Şebeke -->
                            <rect x="20" y="80" width="40" height="40" fill="none" stroke="#10b981" stroke-width="2"/>
                            <text x="40" y="105" fill="#10b981" font-size="20" text-anchor="middle">⚡</text>
                            <text x="40" y="135" fill="#10b981" font-size="10" text-anchor="middle" font-weight="bold">Şebeke</text>

                            <!-- Rectifier -->
                            <path d="M 60 100 L 120 100" fill="none" stroke="#f59e0b" stroke-width="2"/>
                            <rect x="120" y="70" width="60" height="60" fill="#334155" rx="4"/>
                            <text x="150" y="95" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">Rectifier</text>
                            <text x="150" y="115" fill="#f59e0b" font-size="8" text-anchor="middle">AC &rarr; DC</text>

                            <!-- DC Bara ve Akü -->
                            <path d="M 180 100 L 260 100" fill="none" stroke="#ef4444" stroke-width="3"/>
                            
                            <path d="M 220 100 L 220 160" fill="none" stroke="#ef4444" stroke-width="3"/>
                            <rect x="200" y="160" width="40" height="50" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
                            <rect x="205" y="155" width="10" height="5" fill="#ef4444"/>
                            <rect x="225" y="155" width="10" height="5" fill="#3b82f6"/>
                            <text x="220" y="190" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">Aküler</text>
                            
                            <!-- Inverter -->
                            <rect x="260" y="70" width="60" height="60" fill="#334155" rx="4"/>
                            <text x="290" y="95" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">Inverter</text>
                            <text x="290" y="115" fill="#10b981" font-size="8" text-anchor="middle">DC &rarr; AC</text>

                            <!-- Kritik Yük -->
                            <path d="M 320 100 L 380 100" fill="none" stroke="#10b981" stroke-width="2"/>
                            <rect x="380" y="80" width="50" height="40" fill="#0f172a" stroke="#fff" stroke-width="2"/>
                            <text x="405" y="105" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">Sunucu</text>

                            <!-- Statik Bypass -->
                            <path d="M 80 100 L 80 30 L 290 30 L 290 70" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4"/>
                            <rect x="160" y="20" width="50" height="20" fill="#000" stroke="#94a3b8"/>
                            <text x="185" y="34" fill="#94a3b8" font-size="8" text-anchor="middle">Bypass</text>
                        </svg>
                    </div>
                </div>

                <div class="card" style="margin-top: 20px;">
                    <div class="card-title">💥 UPS Transfer Simülasyonu</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Şebeke kesildi! Panodaki kontaktörlerin, akünün ve jeneratörün birbirleriyle nasıl uyum içinde çalıştığını görün.
                    </p>
                    
                    <div class="simulator-panel" style="background: #0f172a;">
                        <div style="display:flex; justify-content:space-between; margin-bottom:20px; font-family:'JetBrains Mono', monospace; font-size: 0.9rem;">
                            <div style="text-align:center;">
                                <div style="color:#64748b; margin-bottom:5px;">ŞEBEKE (MAINS)</div>
                                <div id="ups-mains-status" style="font-weight:bold; color:#10b981; font-size:1.2rem;">400 V</div>
                            </div>
                            <div style="text-align:center;">
                                <div style="color:#64748b; margin-bottom:5px;">UPS (AKÜ)</div>
                                <div id="ups-batt-status" style="font-weight:bold; color:#f59e0b; font-size:1.2rem;">%100 (Şarj)</div>
                            </div>
                            <div style="text-align:center;">
                                <div style="color:#64748b; margin-bottom:5px;">JENERATÖR</div>
                                <div id="ups-gen-status" style="font-weight:bold; color:#64748b; font-size:1.2rem;">DURUYOR</div>
                            </div>
                            <div style="text-align:center; padding-left: 20px; border-left: 2px solid #334155;">
                                <div style="color:#64748b; margin-bottom:5px;">KRİTİK YÜK</div>
                                <div id="ups-load-status" style="font-weight:bold; color:#10b981; font-size:1.2rem;">ENERJİLİ (400V)</div>
                            </div>
                        </div>

                        <div style="background:#000; padding:15px; border-radius:8px; height:120px; overflow-y:auto; color:#a3e635; font-family:monospace; font-size:0.85rem; margin-bottom:15px;" id="ups-log">
                            > Sistem normal. Yük UPS üzerinden şebekeden besleniyor...<br>
                        </div>

                        <div style="display:flex; gap:10px;">
                            <button class="tab-btn" style="background:#ef4444; color:#fff; width:100%;" onclick="UPSSim.failMains()">⚡ ŞEBEKEYİ KES (TRAFO PATLADI!)</button>
                            <button class="tab-btn" style="background:#10b981; color:#fff; width:100%;" onclick="UPSSim.restoreMains()">⚡ ŞEBEKEYİ GERİ VER</button>
                        </div>
                    </div>
                </div>
            `,
            onLoad: function() {
                window.UPSSim = {
                    mainsOk: true,
                    genRunning: false,
                    battery: 100,
                    timer: null,
                    battInterval: null,

                    log(msg, color="#a3e635") {
                        const logBox = document.getElementById('ups-log');
                        const time = new Date().toLocaleTimeString('tr-TR', {hour12:false, hour:'2-digit', minute:'2-digit', second:'2-digit'});
                        logBox.innerHTML += `<span style="color:${color}">[${time}] ${msg}</span><br>`;
                        logBox.scrollTop = logBox.scrollHeight;
                    },

                    updateUI() {
                        const mStatus = document.getElementById('ups-mains-status');
                        if(this.mainsOk) { mStatus.innerText = '400 V'; mStatus.style.color = '#10b981'; }
                        else { mStatus.innerText = '0 V'; mStatus.style.color = '#ef4444'; }

                        const gStatus = document.getElementById('ups-gen-status');
                        if(this.genRunning) { gStatus.innerText = 'ÇALIŞIYOR (400V)'; gStatus.style.color = '#3b82f6'; }
                        else { gStatus.innerText = 'DURUYOR'; gStatus.style.color = '#64748b'; }

                        const bStatus = document.getElementById('ups-batt-status');
                        if(this.mainsOk || this.genRunning) {
                            bStatus.innerText = `%${this.battery} (Şarjda)`;
                            bStatus.style.color = '#10b981';
                        } else {
                            bStatus.innerText = `%${this.battery} (DEŞARJ!)`;
                            bStatus.style.color = '#ef4444';
                        }
                    },

                    failMains() {
                        if(!this.mainsOk) return;
                        this.mainsOk = false;
                        this.log("!!! ŞEBEKE KESİLDİ !!!", "#ef4444");
                        this.log("UPS Rectifier kapandı. Inverter aküleri sömürüyor. Kesinti süresi: 0 ms.", "#f59e0b");
                        this.updateUI();

                        // Akü deşarjı başlasın
                        this.battInterval = setInterval(() => {
                            if(this.battery > 0) this.battery--;
                            this.updateUI();
                        }, 500);

                        // Jeneratöre start komutu gider (Genelde 2-3 sn gecikmeli)
                        setTimeout(() => {
                            this.log("Jeneratör modülü (ComAp) şebeke yokluğunu teyit etti. Marş basılıyor...", "#94a3b8");
                            
                            // Jeneratör 10 sn sonra devreye girer
                            this.timer = setTimeout(() => {
                                this.genRunning = true;
                                this.log("Jeneratör 1500 RPM / 50 Hz'e ulaştı. Jeneratör şalteri (GCB) kapandı.", "#3b82f6");
                                this.log("UPS Rectifier tekrar devrede! Enerji Jeneratörden alınıp yüke temizlenerek veriliyor.", "#10b981");
                                clearInterval(this.battInterval); // Akü deşarjı durur
                                this.updateUI();
                            }, 10000);
                        }, 2000);
                    },

                    restoreMains() {
                        if(this.mainsOk) return;
                        this.mainsOk = true;
                        this.log("Şebeke geri geldi. Gerilim stabil...", "#10b981");
                        this.updateUI();

                        if(this.genRunning) {
                            this.log("Şebeke ile Jeneratör senkronize ediliyor (Opsiyonel). Jeneratör şalteri (GCB) açılıyor, Şebeke şalteri (MCB) kapanıyor.", "#94a3b8");
                            setTimeout(() => {
                                this.genRunning = false;
                                this.log("Jeneratör soğutma moduna geçti ve durdu. Sistem normale döndü.", "#34d399");
                                this.updateUI();
                                // Aküleri şarj et
                                clearInterval(this.battInterval);
                                this.battery = 100;
                                this.updateUI();
                            }, 5000);
                        } else {
                            // Jeneratör daha çalışmadan şebeke geldiyse iptal et
                            clearTimeout(this.timer);
                            clearInterval(this.battInterval);
                            this.battery = 100;
                            this.log("Jeneratör çalışmadan şebeke geri geldi. Marş iptal edildi.", "#34d399");
                            this.updateUI();
                        }
                    }
                };
            }
        }
    ]
});
