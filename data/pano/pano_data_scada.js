/**
 * FAZ 2 - BÖLÜM 10: SCADA ve Proses Kontrol
 */

PanoApp.modules.push({
    category: "4. Otomasyon ve Veri Toplama",
    pages: [
        {
            id: "scada_sistemi",
            icon: "🎛️",
            badge: "Sistem İzleme",
            title: "SCADA (Merkezi Kontrol ve Veri Toplama)",
            description: "Sahadaki yüzlerce motoru, vanayı ve tankı dev ekranlardan nasıl kontrol ediyoruz? Fabrikanın beynine hoş geldiniz.",
            content: `
                <div class="card" style="margin-bottom: 20px;">
                    <div class="card-title">🖥️ SCADA Nedir? Ne İşe Yarar?</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                        SCADA (Supervisory Control and Data Acquisition), fabrikanın tüm noktalarındaki PLC'leri tek bir merkeze bağlayan devasa bir yazılımdır. Pano üzerindeki minik HMI ekranlarının ağabeyidir. WinCC, Ignition, Wonderware gibi markalar meşhurdur.
                    </p>
                    <div class="info-box blue">
                        <strong>Temel Görevleri:</strong>
                        <ol style="margin-top: 5px; margin-left: 20px;">
                            <li><strong>Görselleştirme (P&ID):</strong> Fabrikayı animasyonlu borular, tanklar ve valfler olarak ekrana çizer.</li>
                            <li><strong>Alarm Yönetimi:</strong> Basınç artarsa kırmızı alarmlar yakar, SMS veya Mail atar.</li>
                            <li><strong>Trend (Grafik):</strong> Son 1 yılın sıcaklık verisini Excel gibi saklar ve grafik çizer (Veritabanı bağlantısı).</li>
                        </ol>
                    </div>
                </div>

                <div class="card">
                    <div class="card-title">🏭 İnteraktif Mini SCADA Ekranı</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Aşağıdaki mini prosesi SCADA operatörü gibi yönetin. Pompaları açın, valfleri kontrol edin ve tankı taşırmamaya çalışın!
                    </p>

                    <div class="simulator-panel" style="background: #111827; border-radius: 8px; border: 2px solid #374151; padding: 20px;">
                        
                        <!-- SCADA Header -->
                        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid #374151; padding-bottom: 10px; margin-bottom: 20px;">
                            <div style="font-weight: bold; color: #94a3b8; font-family: monospace;">TESİS 1 - SU ARITMA ÜNİTESİ</div>
                            <div id="scada-clock" style="color: #10b981; font-family: monospace; font-weight: bold;">--:--:--</div>
                        </div>

                        <!-- Process Area -->
                        <div style="position: relative; height: 250px; background: #030712; border: 1px solid #1f2937; border-radius: 4px; overflow: hidden;">
                            
                            <!-- Su Kaynağı -->
                            <div style="position: absolute; top: 180px; left: -20px; width: 60px; height: 40px; background: #1d4ed8; border-radius: 20px;"></div>
                            
                            <!-- Boru 1 (Kaynaktan Pompaya) -->
                            <div style="position: absolute; top: 195px; left: 30px; width: 40px; height: 10px; background: #374151;"></div>
                            
                            <!-- Pompa (P1) -->
                            <div id="scada-pump" style="position: absolute; top: 180px; left: 70px; width: 40px; height: 40px; border-radius: 50%; background: #334155; border: 3px solid #94a3b8; display: flex; align-items: center; justify-content: center; cursor: pointer;" onclick="ScadaSim.togglePump()">
                                <div style="width: 20px; height: 20px; border-radius: 50%; background: #ef4444;" id="scada-pump-led"></div>
                            </div>
                            <text style="position: absolute; top: 225px; left: 80px; color: #94a3b8; font-size: 0.7rem; font-weight: bold;">P1</text>

                            <!-- Boru 2 (Pompadan Tanka Dikey) -->
                            <div style="position: absolute; top: 50px; left: 85px; width: 10px; height: 130px; background: #374151;">
                                <div id="pipe-flow-1" style="width: 100%; height: 0%; background: #3b82f6; transition: height 0.5s; position: absolute; bottom: 0;"></div>
                            </div>

                            <!-- Boru 3 (Pompadan Tanka Yatay) -->
                            <div style="position: absolute; top: 50px; left: 95px; width: 100px; height: 10px; background: #374151;">
                                <div id="pipe-flow-2" style="width: 0%; height: 100%; background: #3b82f6; transition: width 0.5s;"></div>
                            </div>

                            <!-- Ana Tank -->
                            <div style="position: absolute; top: 60px; left: 195px; width: 80px; height: 130px; border: 4px solid #64748b; border-top: none; background: #1e293b; border-radius: 0 0 10px 10px; overflow: hidden;">
                                <div id="scada-tank-water" style="position: absolute; bottom: 0; width: 100%; height: 20%; background: rgba(59,130,246,0.6); transition: height 0.3s;"></div>
                            </div>
                            <!-- Tank Sensör Değeri -->
                            <div style="position: absolute; top: 100px; left: 200px; width: 70px; text-align: center; color: #fff; font-weight: bold; font-family: monospace; z-index: 10; text-shadow: 1px 1px 2px #000;" id="scada-tank-lvl">20 %</div>

                            <!-- Boru 4 (Tahliye Yatay) -->
                            <div style="position: absolute; top: 170px; left: 275px; width: 40px; height: 10px; background: #374151;">
                                <div id="pipe-flow-3" style="width: 0%; height: 100%; background: #3b82f6; transition: width 0.3s;"></div>
                            </div>

                            <!-- Valf (V1) -->
                            <div id="scada-valve" style="position: absolute; top: 160px; left: 315px; width: 20px; height: 30px; background: #334155; border: 2px solid #94a3b8; cursor: pointer;" onclick="ScadaSim.toggleValve()">
                                <!-- Kelebek -->
                                <div id="scada-valve-flap" style="width: 2px; height: 26px; background: #ef4444; margin: 0 auto; transition: transform 0.3s;"></div>
                            </div>
                            <text style="position: absolute; top: 195px; left: 315px; color: #94a3b8; font-size: 0.7rem; font-weight: bold;">V1</text>

                            <!-- Boru 5 (Tahliye Çıkış) -->
                            <div style="position: absolute; top: 170px; left: 335px; width: 40px; height: 10px; background: #374151;">
                                <div id="pipe-flow-4" style="width: 0%; height: 100%; background: #3b82f6; transition: width 0.3s;"></div>
                            </div>

                        </div>

                        <!-- SCADA Alarm Banner -->
                        <div id="scada-alarm-banner" style="margin-top: 15px; padding: 10px; background: #1e293b; color: #94a3b8; font-family: monospace; font-size: 0.85rem; border-left: 4px solid #3b82f6;">
                            [SİSTEM MESAJI] Her şey normal. Tesis beklemede.
                        </div>

                    </div>
                </div>
            `,
            onLoad: function() {
                window.ScadaSim = {
                    pumpOn: false,
                    valveOpen: false,
                    tankLevel: 20.0, // Yüzde
                    interval: null,

                    init() {
                        // Saat
                        setInterval(() => {
                            document.getElementById('scada-clock').innerText = new Date().toLocaleTimeString('tr-TR');
                        }, 1000);

                        // Fizik motoru
                        this.interval = setInterval(() => this.loop(), 200);
                    },

                    togglePump() {
                        this.pumpOn = !this.pumpOn;
                        const led = document.getElementById('scada-pump-led');
                        led.style.background = this.pumpOn ? '#10b981' : '#ef4444';
                        
                        // Boru animasyonu
                        document.getElementById('pipe-flow-1').style.height = this.pumpOn ? '100%' : '0%';
                        setTimeout(() => {
                            document.getElementById('pipe-flow-2').style.width = this.pumpOn ? '100%' : '0%';
                        }, this.pumpOn ? 500 : 0);
                        
                        if(this.pumpOn) this.setAlarm("[BİLGİ] P1 Pompası manuel başlatıldı.", "#3b82f6");
                        else this.setAlarm("[BİLGİ] P1 Pompası durduruldu.", "#94a3b8");
                    },

                    toggleValve() {
                        this.valveOpen = !this.valveOpen;
                        const flap = document.getElementById('scada-valve-flap');
                        flap.style.transform = this.valveOpen ? 'rotate(90deg)' : 'rotate(0deg)';
                        flap.style.background = this.valveOpen ? '#10b981' : '#ef4444';
                        
                        if(this.valveOpen) this.setAlarm("[BİLGİ] V1 Tahliye Valfi açıldı.", "#3b82f6");
                        else this.setAlarm("[BİLGİ] V1 Tahliye Valfi kapatıldı.", "#94a3b8");
                    },

                    loop() {
                        // Su doldurma
                        if(this.pumpOn) {
                            this.tankLevel += 0.8;
                        }

                        // Su boşaltma
                        if(this.valveOpen && this.tankLevel > 0) {
                            this.tankLevel -= 1.2;
                            document.getElementById('pipe-flow-3').style.width = '100%';
                            document.getElementById('pipe-flow-4').style.width = '100%';
                        } else {
                            document.getElementById('pipe-flow-3').style.width = '0%';
                            document.getElementById('pipe-flow-4').style.width = '0%';
                        }

                        // Sınırlar
                        if(this.tankLevel > 100) {
                            this.tankLevel = 100;
                            // Otomatik koruma (Interlock)
                            if(this.pumpOn) {
                                this.togglePump();
                                this.setAlarm("[ALARM] TANK TAŞMA SEVİYESİ! P1 Pompası acil durduruldu (Interlock).", "#ef4444");
                            }
                        }
                        if(this.tankLevel < 0) this.tankLevel = 0;

                        // UI Güncelle
                        document.getElementById('scada-tank-water').style.height = this.tankLevel + '%';
                        document.getElementById('scada-tank-lvl').innerText = this.tankLevel.toFixed(1) + ' %';
                        
                        // Alarm durumu
                        if(this.tankLevel > 90) {
                            document.getElementById('scada-tank-lvl').style.color = '#ef4444';
                        } else if(this.tankLevel < 10) {
                            document.getElementById('scada-tank-lvl').style.color = '#f59e0b';
                        } else {
                            document.getElementById('scada-tank-lvl').style.color = '#fff';
                        }
                    },

                    setAlarm(msg, color) {
                        const banner = document.getElementById('scada-alarm-banner');
                        banner.innerText = msg;
                        banner.style.borderLeftColor = color;
                        banner.style.color = color;
                    }
                };
                ScadaSim.init();
            }
        }
    ]
});
