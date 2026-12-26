/**
 * BÖLÜM 3: Jeneratör ve Senkronizasyon (ComAp)
 */

PanoApp.modules.push({
    category: "3. Enerji Kaynakları ve Kontrol",
    pages: [
        {
            id: "jenerator_etiketi",
            icon: "🏭",
            badge: "Acil Güç Kaynağı",
            title: "Jeneratör Etiketi ve İç Yapı",
            description: "Şebeke kesildiğinde hayat kurtaran Dizel Jeneratör gruplarının anatomisi, Prime/Standby farkı ve etiket değerlerinin projedeki karşılığı.",
            content: `
                <div class="card">
                    <div class="card-title">🔍 Jeneratör Etiketi İnceleme (Standby vs Prime)</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 20px;">
                        Jeneratör alırken en sık yapılan hata Standby (Acil durum) gücü ile Prime (Sürekli) gücü karıştırmaktır. Etikette yazan en büyük değer her zaman <strong>Standby</strong>'dır.
                    </p>
                    
                    <div class="grid-2">
                        <div style="background: linear-gradient(to bottom right, #1a1c29, #2d3748); border: 2px solid #fbbf24; border-radius: 12px; padding: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
                            <div style="text-align: center; color: #fbbf24; font-weight: 900; font-size: 1.2rem; border-bottom: 1px solid rgba(251, 191, 36, 0.3); padding-bottom: 10px; margin-bottom: 15px; letter-spacing: 2px;">
                                AKSA POWER GENERATION
                            </div>
                            <table style="width: 100%; color: #e2e8f0; font-family: monospace; font-size: 0.95rem;">
                                <tbody>
                                    <tr><td style="padding: 6px 0; color:#94a3b8;">Model:</td><td style="font-weight:bold; text-align:right;">ADG-500</td></tr>
                                    <tr><td style="padding: 6px 0; color:#94a3b8;">Standby Power (ESP):</td><td style="font-weight:bold; text-align:right; color:#f87171;">500 kVA / 400 kW</td></tr>
                                    <tr><td style="padding: 6px 0; color:#94a3b8;">Prime Power (PRP):</td><td style="font-weight:bold; text-align:right; color:#34d399;">450 kVA / 360 kW</td></tr>
                                    <tr><td style="padding: 6px 0; color:#94a3b8;">Voltage:</td><td style="font-weight:bold; text-align:right;">400 / 231 V</td></tr>
                                    <tr><td style="padding: 6px 0; color:#94a3b8;">Current (Standby):</td><td style="font-weight:bold; text-align:right;">721 A</td></tr>
                                    <tr><td style="padding: 6px 0; color:#94a3b8;">Frequency:</td><td style="font-weight:bold; text-align:right;">50 Hz</td></tr>
                                    <tr><td style="padding: 6px 0; color:#94a3b8;">RPM:</td><td style="font-weight:bold; text-align:right;">1500 rev/min</td></tr>
                                    <tr><td style="padding: 6px 0; color:#94a3b8;">Power Factor (cosφ):</td><td style="font-weight:bold; text-align:right;">0.8</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <div>
                            <div class="info-box red">
                                <strong>Standby Power (ESP):</strong> Şebeke kesildiğinde devreye giren jeneratörün üretebileceği <em>maksimum</em> güçtür. Tesis bu güçte <strong>sürekli çalıştırılamaz</strong> (yılda max ~500 saat ve ortalama %70 yükte).
                            </div>
                            <div class="info-box green">
                                <strong>Prime Power (PRP):</strong> Şebekenin hiç olmadığı bir şantiyede, jeneratörü 7/24 ana kaynak olarak kullanacaksanız bakmanız gereken değer budur. Yüzde 100 yükte sürekli çalışabilir (12 saatte bir 1 saat %10 aşırı yüke izin verilir).
                            </div>
                            <div class="info-box amber">
                                <strong>1500 RPM ve 50 Hz İlişkisi:</strong> Alternatörün sargı yapısı (4 kutup) sabittir. 50 Hz frekans elde etmek için dizel motorun milinin <strong>tam olarak 1500 devir/dakika</strong> ile dönmesi şarttır. Motorun devri düşerse frekans 49, 48 Hz'e düşer, sistemler arızalanır.
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: "comap_nt",
            icon: "🖥️",
            badge: "İnteraktif Simülatör",
            title: "ComAp InteliGen NT Paneli",
            description: "Jeneratörlerin beyni olan senkronizasyon ve kontrol panelleri nasıl çalışır? Şebeke kesintisi senaryosunu test edin.",
            content: `
                <div class="grid-2">
                    <div class="simulator-panel">
                        <div style="text-align: center; color: #64748b; font-size: 0.8rem; margin-bottom: 10px; font-weight: bold;">InteliGen NT - GENSET CONTROLLER</div>
                        
                        <!-- Ekran -->
                        <div style="background: #a3e635; border: 4px solid #4d7c0f; border-radius: 8px; padding: 15px; font-family: 'JetBrains Mono', monospace; color: #14532d; min-height: 150px; margin-bottom: 20px;">
                            <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #65a30d; padding-bottom: 5px; margin-bottom: 10px; font-weight: bold;">
                                <div id="sim-mode">MODE: AUT</div>
                                <div id="sim-state">Ready</div>
                            </div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 0.9rem;">
                                <div>Gen V: <span id="sim-gen-v" style="font-weight:bold;">0 V</span></div>
                                <div>Mains V: <span id="sim-mains-v" style="font-weight:bold;">400 V</span></div>
                                <div>Gen F: <span id="sim-gen-hz" style="font-weight:bold;">0.0 Hz</span></div>
                                <div>RPM: <span id="sim-rpm" style="font-weight:bold;">0</span></div>
                                <div>Load: <span id="sim-kw" style="font-weight:bold;">0 kW</span></div>
                                <div>MCB: <span id="sim-mcb" style="font-weight:bold; color: #b91c1c;">CLOSED</span></div>
                                <div>GCB: <span id="sim-gcb" style="font-weight:bold;">OPEN</span></div>
                            </div>
                        </div>

                        <!-- Butonlar -->
                        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
                            <button id="btn-mode-man" class="tab-btn" style="background:#334155; color:#fff;" onclick="ComApSim.setMode('MAN')">MAN</button>
                            <button id="btn-mode-aut" class="tab-btn" style="background:#10b981; color:#fff;" onclick="ComApSim.setMode('AUT')">AUT</button>
                            <button id="btn-mode-off" class="tab-btn" style="background:#334155; color:#fff;" onclick="ComApSim.setMode('OFF')">OFF</button>
                            
                            <button class="tab-btn" style="background:#ef4444; color:#fff;" onclick="ComApSim.stopGen()">🛑 STOP</button>
                            <button class="tab-btn" style="background:#3b82f6; color:#fff;" onclick="ComApSim.toggleGCB()">GCB On/Off</button>
                            <button class="tab-btn" style="background:#10b981; color:#fff;" onclick="ComApSim.startGen()">🟢 START</button>
                        </div>
                    </div>

                    <div>
                        <div class="card">
                            <div class="card-title">⚡ Senaryo: Şebeke Kesintisi Testi</div>
                            <p style="color:var(--text-muted); font-size: 0.9rem; margin-bottom: 15px;">
                                Modül AUT (Otomatik) konumundayken şebekeyi kesin. Kontrolörün sırasıyla yapacağı adımları (Marş basma, voltaj/frekans oturtma, şalter transferi) ekrandan izleyin.
                            </p>
                            <button class="tab-btn" style="background:#ef4444; color:#fff; width: 100%; padding: 15px; font-size: 1.1rem; border: 2px solid #b91c1c;" onclick="ComApSim.cutMains()">🔌 ŞEBEKEYİ KES (MAINS FAIL)</button>
                            <button class="tab-btn" style="background:#3b82f6; color:#fff; width: 100%; padding: 10px; margin-top: 10px;" onclick="ComApSim.restoreMains()">⚡ ŞEBEKEYİ GERİ VER (MAINS RETURN)</button>
                        </div>
                        
                        <div class="info-box blue" style="font-size: 0.85rem;">
                            <strong>Terminoloji:</strong><br>
                            - <strong>MCB (Mains Circuit Breaker):</strong> Şebeke Ana Şalteri.<br>
                            - <strong>GCB (Generator Circuit Breaker):</strong> Jeneratör Ana Şalteri.<br>
                            - İki şalter arasında <em>Elektriksel ve Mekanik Kilitleme (Interlock)</em> vardır. İkisi aynı anda kapanıp şebeke ile jeneratörü çakıştıramaz (Senkron sistemler hariç).
                        </div>
                    </div>
                </div>
            `,
            onLoad: function() {
                // Simülasyon objesini global scope'a bağla
                window.ComApSim = {
                    mode: 'AUT', // OFF, MAN, AUT
                    state: 'Ready',
                    mainsV: 400,
                    genV: 0,
                    genHz: 0.0,
                    rpm: 0,
                    kw: 0,
                    mcb: true, // true = closed (şebeke hatta)
                    gcb: false, // false = open (jen hatta değil)
                    running: false,
                    timer: null,
                    
                    updateUI() {
                        document.getElementById('sim-mode').innerText = 'MODE: ' + this.mode;
                        document.getElementById('sim-state').innerText = this.state;
                        document.getElementById('sim-gen-v').innerText = Math.round(this.genV) + ' V';
                        document.getElementById('sim-mains-v').innerText = Math.round(this.mainsV) + ' V';
                        document.getElementById('sim-gen-hz').innerText = this.genHz.toFixed(1) + ' Hz';
                        document.getElementById('sim-rpm').innerText = Math.round(this.rpm);
                        document.getElementById('sim-kw').innerText = this.kw + ' kW';
                        
                        const mcbEl = document.getElementById('sim-mcb');
                        mcbEl.innerText = this.mcb ? 'CLOSED' : 'OPEN';
                        mcbEl.style.color = this.mcb ? '#b91c1c' : '#14532d'; // Kapalıysa kırmızı (tehlike), açıksa yeşil
                        
                        const gcbEl = document.getElementById('sim-gcb');
                        gcbEl.innerText = this.gcb ? 'CLOSED' : 'OPEN';
                        gcbEl.style.color = this.gcb ? '#b91c1c' : '#14532d';
                        
                        document.getElementById('btn-mode-man').style.background = this.mode === 'MAN' ? '#f59e0b' : '#334155';
                        document.getElementById('btn-mode-aut').style.background = this.mode === 'AUT' ? '#10b981' : '#334155';
                        document.getElementById('btn-mode-off').style.background = this.mode === 'OFF' ? '#ef4444' : '#334155';
                    },
                    
                    setMode(m) {
                        this.mode = m;
                        if(m === 'OFF') this.stopGen();
                        this.updateUI();
                    },
                    
                    startGen() {
                        if(this.mode === 'OFF' || this.running) return;
                        this.state = 'Starting...';
                        this.running = true;
                        this.updateUI();
                        
                        // Marş simülasyonu
                        let step = 0;
                        this.timer = setInterval(() => {
                            step++;
                            if(step < 10) {
                                this.rpm += 150;
                                this.genHz += 5;
                                this.genV += 40;
                            } else {
                                clearInterval(this.timer);
                                this.rpm = 1500;
                                this.genHz = 50.0;
                                this.genV = 400;
                                this.state = 'Running';
                                
                                // AUT modundaysa ve şebeke yoksa transfer yap
                                if(this.mode === 'AUT' && this.mainsV === 0) {
                                    setTimeout(() => this.transferToGen(), 1000);
                                }
                            }
                            this.updateUI();
                        }, 200);
                    },
                    
                    stopGen() {
                        clearInterval(this.timer);
                        if(this.gcb) this.toggleGCB(); // Önce yükten at
                        this.state = 'Stopping...';
                        this.updateUI();
                        
                        let step = 0;
                        this.timer = setInterval(() => {
                            step++;
                            if(step < 10 && this.rpm > 0) {
                                this.rpm -= 150;
                                this.genHz -= 5;
                                this.genV -= 40;
                                if(this.rpm < 0) this.rpm = 0;
                                if(this.genHz < 0) this.genHz = 0;
                                if(this.genV < 0) this.genV = 0;
                            } else {
                                clearInterval(this.timer);
                                this.rpm = 0;
                                this.genHz = 0;
                                this.genV = 0;
                                this.running = false;
                                this.state = 'Ready';
                            }
                            this.updateUI();
                        }, 200);
                    },
                    
                    toggleGCB() {
                        if(this.mode !== 'MAN') return; // Sadece manuelde elle atılır
                        if(!this.running || this.genV < 380) return; // Motor çalışmıyorsa kapatılamaz
                        if(this.mcb && !this.gcb) {
                            alert('HATA: Elektriksel Kilitleme (Interlock)! Önce şebeke şalterini açmalısınız.');
                            return;
                        }
                        this.gcb = !this.gcb;
                        this.kw = this.gcb ? 250 : 0; // Sahte yük
                        this.updateUI();
                    },
                    
                    cutMains() {
                        this.mainsV = 0;
                        this.mcb = false;
                        if(this.gcb) this.kw = 0;
                        this.updateUI();
                        
                        if(this.mode === 'AUT' && !this.running) {
                            this.state = 'Mains Fail! Delay...';
                            this.updateUI();
                            setTimeout(() => {
                                if(this.mainsV === 0 && this.mode === 'AUT') this.startGen();
                            }, 2000); // 2 sn şebeke bekleme süresi
                        }
                    },
                    
                    restoreMains() {
                        this.mainsV = 400;
                        this.updateUI();
                        
                        if(this.mode === 'AUT' && this.running) {
                            this.state = 'Mains Return! Delay...';
                            this.updateUI();
                            setTimeout(() => {
                                if(this.mainsV > 380 && this.mode === 'AUT') this.transferToMains();
                            }, 3000); // 3 sn şebeke dönüş bekleme
                        } else if (!this.running) {
                            this.mcb = true;
                            this.updateUI();
                        }
                    },
                    
                    transferToGen() {
                        this.state = 'Transferring to GEN...';
                        this.mcb = false; // Önce şebekeyi aç (zaten kapalı ama emin olalım)
                        this.updateUI();
                        setTimeout(() => {
                            this.gcb = true; // Jen'i kapat
                            this.kw = 250; // Yükü al
                            this.state = 'Running on GEN';
                            this.updateUI();
                        }, 1000); // Geçiş süresi
                    },
                    
                    transferToMains() {
                        this.state = 'Transferring to MAINS...';
                        this.gcb = false; // Önce Jen'i yükten at
                        this.kw = 0;
                        this.updateUI();
                        setTimeout(() => {
                            this.mcb = true; // Şebekeyi hatta al
                            this.state = 'Cooling...';
                            this.updateUI();
                            setTimeout(() => {
                                if(this.mode === 'AUT') this.stopGen();
                            }, 3000); // 3 sn soğutma (gerçekte 3-5 dk'dır)
                        }, 1000);
                    }
                };
                
                ComApSim.updateUI();
            }
        }
    ]
});
