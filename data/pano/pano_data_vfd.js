/**
 * FAZ 2 - BÖLÜM 7: Motor Sürücüleri (VFD / Inverter)
 */

PanoApp.modules.push({
    category: "2. Motorlar ve Hareket Sistemleri",
    pages: [
        {
            id: "vfd_surucu",
            icon: "🎛️",
            badge: "Hız Kontrolü",
            title: "VFD (Değişken Frekanslı Sürücü)",
            description: "Motoru direkt 400V şebekeye bağlamak yerine araya VFD (İnverter) koyduğumuzda ne olur? Kalkış akımını nasıl düşürürüz ve hızı nasıl ayarlarız?",
            content: `
                <div class="grid-2">
                    <div class="card">
                        <div class="card-title">🔍 Sürücünün (VFD) İç Yapısı</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            Sürücü (VFD), 50Hz şebeke elektriğini doğrudan motora vermez. Önce AC'yi DC'ye çevirir (Doğrultucu), sonra bu DC voltajı çok hızlı anahtarlayarak (IGBT ile PWM) istenen frekansta <em>sahte</em> bir AC üretir (Evirici).
                        </p>
                        <div class="diagram-container" style="background:#1e293b; border-color:#8b5cf6;">
                            <svg viewBox="0 0 400 150" xmlns="http://www.w3.org/2000/svg" width="100%">
                                <!-- Şebeke Girişi -->
                                <text x="20" y="50" fill="#f8fafc" font-size="10">AC Giriş</text>
                                <text x="20" y="65" fill="#f59e0b" font-size="10" font-weight="bold">400V 50Hz</text>
                                <line x1="10" y1="80" x2="60" y2="80" stroke="#f59e0b" stroke-width="2"/>
                                <line x1="10" y1="90" x2="60" y2="90" stroke="#f59e0b" stroke-width="2"/>
                                <line x1="10" y1="100" x2="60" y2="100" stroke="#f59e0b" stroke-width="2"/>

                                <!-- Rectifier (Doğrultucu) -->
                                <rect x="60" y="40" width="80" height="80" fill="#334155" rx="4" stroke="#94a3b8"/>
                                <text x="100" y="70" fill="#f8fafc" font-size="12" text-anchor="middle" font-weight="bold">Rectifier</text>
                                <text x="100" y="90" fill="#94a3b8" font-size="9" text-anchor="middle">(Diyotlar)</text>
                                <text x="100" y="105" fill="#ef4444" font-size="9" text-anchor="middle">AC -> DC</text>

                                <!-- DC Bara -->
                                <line x1="140" y1="60" x2="220" y2="60" stroke="#ef4444" stroke-width="3"/>
                                <line x1="140" y1="100" x2="220" y2="100" stroke="#3b82f6" stroke-width="3"/>
                                <text x="180" y="40" fill="#f8fafc" font-size="10" text-anchor="middle" font-weight="bold">DC Bara (Bus)</text>
                                <text x="180" y="85" fill="#f8fafc" font-size="12" text-anchor="middle" font-weight="bold">~560V DC</text>
                                <!-- Kondansatör (Filtre) -->
                                <line x1="180" y1="60" x2="180" y2="75" stroke="#fff" stroke-width="2"/>
                                <line x1="170" y1="75" x2="190" y2="75" stroke="#fff" stroke-width="2"/>
                                <line x1="170" y1="85" x2="190" y2="85" stroke="#fff" stroke-width="2"/>
                                <line x1="180" y1="85" x2="180" y2="100" stroke="#fff" stroke-width="2"/>

                                <!-- Inverter (Evirici) -->
                                <rect x="220" y="40" width="80" height="80" fill="#334155" rx="4" stroke="#94a3b8"/>
                                <text x="260" y="70" fill="#f8fafc" font-size="12" text-anchor="middle" font-weight="bold">Inverter</text>
                                <text x="260" y="90" fill="#94a3b8" font-size="9" text-anchor="middle">(IGBT PWM)</text>
                                <text x="260" y="105" fill="#10b981" font-size="9" text-anchor="middle">DC -> AC</text>

                                <!-- Motora Çıkış -->
                                <line x1="300" y1="80" x2="350" y2="80" stroke="#10b981" stroke-width="2"/>
                                <line x1="300" y1="90" x2="350" y2="90" stroke="#10b981" stroke-width="2"/>
                                <line x1="300" y1="100" x2="350" y2="100" stroke="#10b981" stroke-width="2"/>
                                <text x="375" y="65" fill="#10b981" font-size="10" font-weight="bold">0 - 400V</text>
                                <text x="375" y="80" fill="#10b981" font-size="10" font-weight="bold">0 - 50Hz</text>
                                <circle cx="375" cy="100" r="15" fill="none" stroke="#fff" stroke-width="2"/>
                                <text x="375" y="104" fill="#fff" font-size="10" text-anchor="middle">M</text>
                            </svg>
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">📉 Kalkış Akımı ve Rampa (Ramp-up)</div>
                        <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                            <li><strong>Direkt Yol Verme (DOL):</strong> Motoru doğrudan şalterle 400V'a bağlarsanız, motor nominal akımının <strong>6 ila 8 katı</strong> akım çeker. 10A'lik motor anlık 70A çeker, şebekeyi çöktürür.</li>
                            <li><strong>Sürücü (VFD):</strong> Gerilimi ve frekansı yavaş yavaş (örneğin 5 saniyede) 0'dan 50Hz'e çıkarır. Böylece motor kalkışta asla 10A'i geçmez. </li>
                            <li>Buna <em>Rampa Süresi (Acceleration Time)</em> denir. Duruş için de <em>Yavaşlama Rampası (Deceleration Time)</em> ayarlanır.</li>
                        </ul>
                        <div class="info-box red" style="margin-top:10px; font-size:0.8rem;">
                            <strong>Frenleme Direnci (Braking Resistor):</strong> Ağır bir fanı VFD ile durdurmaya çalışırsanız, fanın ataleti motoru "Jeneratör" gibi çalıştırır. Motor VFD'ye enerji basar. DC Bara voltajı 800V'a fırlar. VFD patlamamak için bu enerjiyi ısıya çevirmek zorundadır. Panonun üstündeki ızgaralı dev ısıtıcılar (Direnç) bu işe yarar.
                        </div>
                    </div>
                </div>

                <div class="card" style="margin-top: 20px;">
                    <div class="card-title">🎛️ VFD Parametre ve Rampa Simülasyonu</div>
                    <div class="simulator-panel" style="background: #0f172a; border-color: #1e293b;">
                        <div class="grid-3" style="gap:20px;">
                            
                            <!-- Parametre Ayarları -->
                            <div style="background: #1e293b; padding: 15px; border-radius: 8px;">
                                <div style="color: #60a5fa; font-weight: bold; margin-bottom: 10px; font-size: 0.9rem;">⚙️ PARAMETRELER</div>
                                <div style="margin-bottom: 10px;">
                                    <label style="color: #94a3b8; font-size: 0.8rem;">Hedef Frekans (Hz): <span id="lbl-target-hz" style="color:#fff;">50</span></label>
                                    <input type="range" id="sim-target-hz" min="10" max="60" value="50" style="width: 100%;" oninput="document.getElementById('lbl-target-hz').innerText = this.value">
                                </div>
                                <div style="margin-bottom: 10px;">
                                    <label style="color: #94a3b8; font-size: 0.8rem;">Kalkış Rampası (sn): <span id="lbl-acc-time" style="color:#fff;">5</span></label>
                                    <input type="range" id="sim-acc-time" min="1" max="15" value="5" style="width: 100%;" oninput="document.getElementById('lbl-acc-time').innerText = this.value">
                                </div>
                                <div>
                                    <label style="color: #94a3b8; font-size: 0.8rem;">Duruş Rampası (sn): <span id="lbl-dec-time" style="color:#fff;">3</span></label>
                                    <input type="range" id="sim-dec-time" min="1" max="15" value="3" style="width: 100%;" oninput="document.getElementById('lbl-dec-time').innerText = this.value">
                                </div>
                            </div>

                            <!-- VFD Ekranı -->
                            <div style="background: #000; padding: 15px; border-radius: 8px; border: 2px solid #334155; display: flex; flex-direction: column; justify-content: center; align-items: center;">
                                <div style="color: #f59e0b; font-family: 'JetBrains Mono', monospace; font-size: 2.5rem; font-weight: bold;" id="vfd-display-hz">0.0</div>
                                <div style="color: #64748b; font-size: 0.8rem;">Hz (Frekans)</div>
                                <div style="color: #10b981; font-family: 'JetBrains Mono', monospace; font-size: 1.5rem; font-weight: bold; margin-top: 10px;" id="vfd-display-amp">0.0 A</div>
                                <div style="color: #64748b; font-size: 0.8rem;">Akım (Nominal: 10A)</div>
                                <div id="vfd-status" style="margin-top:10px; color:#ef4444; font-size:0.8rem; font-weight:bold;">STOP</div>
                            </div>

                            <!-- Kontroller -->
                            <div style="display: flex; flex-direction: column; justify-content: center; gap: 10px;">
                                <button class="tab-btn" style="background:#10b981; color:#fff; padding: 15px; font-size: 1.1rem;" onclick="VFDSim.run()">▶ RUN</button>
                                <button class="tab-btn" style="background:#ef4444; color:#fff; padding: 15px; font-size: 1.1rem;" onclick="VFDSim.stop()">🛑 STOP</button>
                            </div>

                        </div>
                    </div>
                </div>
            `,
            onLoad: function() {
                window.VFDSim = {
                    currentHz: 0.0,
                    currentAmp: 0.0,
                    interval: null,
                    status: 'STOP', // STOP, ACC, DEC, RUN

                    updateUI() {
                        document.getElementById('vfd-display-hz').innerText = this.currentHz.toFixed(1);
                        document.getElementById('vfd-display-amp').innerText = this.currentAmp.toFixed(1) + ' A';
                        const statusEl = document.getElementById('vfd-status');
                        statusEl.innerText = this.status;
                        
                        if(this.status === 'STOP') statusEl.style.color = '#ef4444';
                        else if(this.status === 'RUN') statusEl.style.color = '#10b981';
                        else statusEl.style.color = '#f59e0b'; // ACC veya DEC
                    },

                    run() {
                        if(this.status === 'ACC' || this.status === 'RUN') return;
                        clearInterval(this.interval);
                        
                        const targetHz = parseFloat(document.getElementById('sim-target-hz').value);
                        const accTime = parseFloat(document.getElementById('sim-acc-time').value);
                        
                        // 1 saniyede Hz artışı
                        const stepHz = targetHz / (accTime * 10); // 100ms interval
                        this.status = 'ACC';

                        this.interval = setInterval(() => {
                            this.currentHz += stepHz;
                            // Akım simülasyonu: Kalkışta nominal akımın (10A) max %120'sini (12A) çeker. (Direkt yol vermedeki gibi 60A çekmez!)
                            this.currentAmp = 8 + Math.random() * 2; 

                            if(this.currentHz >= targetHz) {
                                this.currentHz = targetHz;
                                this.currentAmp = 6 + (targetHz / 50) * 4; // Yüke oturduğunda akım stabilize olur (max 10A)
                                this.status = 'RUN';
                                clearInterval(this.interval);
                            }
                            this.updateUI();
                        }, 100);
                    },

                    stop() {
                        if(this.status === 'STOP' || this.status === 'DEC') return;
                        clearInterval(this.interval);

                        const decTime = parseFloat(document.getElementById('sim-dec-time').value);
                        // Mevcut Hz'den 0'a inmek için
                        const stepHz = this.currentHz / (decTime * 10);
                        this.status = 'DEC';

                        this.interval = setInterval(() => {
                            this.currentHz -= stepHz;
                            // Rejeneratif etki: Motor jeneratör gibi davranır
                            this.currentAmp = 0; 

                            if(this.currentHz <= 0) {
                                this.currentHz = 0;
                                this.status = 'STOP';
                                clearInterval(this.interval);
                            }
                            this.updateUI();
                        }, 100);
                    }
                };
                VFDSim.updateUI();
            }
        }
    ]
});
