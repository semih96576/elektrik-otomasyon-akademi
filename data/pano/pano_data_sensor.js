/**
 * FAZ 2 - BÖLÜM 9: Sensörler ve 4-20mA Analog Sinyal
 */

PanoApp.modules.push({
    category: "4. Otomasyon ve Veri Toplama",
    pages: [
        {
            id: "sensorler_analog",
            icon: "🎛️",
            badge: "Enstrümantasyon",
            title: "Sensörler ve 4-20mA Dünyası",
            description: "Bir tankın içindeki su seviyesini veya bir fırının sıcaklığını metrelerce ötedeki panoya (PLC'ye) en güvenilir şekilde nasıl aktarırız?",
            content: `
                <div class="grid-2">
                    <div class="card">
                        <div class="card-title">1️⃣ Dijital (PNP/NPN) Sensörler</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            Sadece iki durumları vardır: <strong>VAR (1)</strong> veya <strong>YOK (0)</strong>.
                        </p>
                        <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                            <li><strong>İndüktif Sensör:</strong> Sadece metali algılar. Robot kolun ev pozisyonunu (Home) bulması veya konveyörden geçen kutuların sayılması için kullanılır.</li>
                            <li><strong>Kapasitif Sensör:</strong> Plastik, su, ahşap her şeyi algılayabilir. Plastik bir şişenin içindeki su seviyesini dışarıdan görmek için kullanılır.</li>
                            <li><strong>Optik (Fotoelektrik):</strong> Lazer veya kızılötesi ışıkla çalışır. Emniyet bariyerleri veya uzak mesafe parça algılamada kullanılır.</li>
                        </ul>
                    </div>

                    <div class="card">
                        <div class="card-title">2️⃣ Analog (4-20mA) Sensörler</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            "Var veya Yok" demek yetmez. Bazen "Tankın içinde <em>kaç metre</em> su var?", "Boru içindeki basınç <em>kaç bar</em>?" gibi sürekli değişen değerlere ihtiyaç duyarız.
                        </p>
                        <div class="info-box blue" style="font-size: 0.85rem;">
                            <strong>Neden 0-10V yerine 4-20mA kullanıyoruz?</strong><br>
                            Eğer PLC'ye 0-10V gönderen bir sensör kullansaydık ve kablo kopsaydı, PLC 0V okuyacaktı. 0V, "Sensör arızalı" mı demek, yoksa "Basınç sıfır" mı demek bilemeyiz! <br>
                            Ancak 4-20mA standardında "Sıfır" değeri için 4mA akım gönderilir. Eğer PLC 0mA okursa, kablonun koptuğunu kesin olarak anlar ve alarm verir! (Canlı Sıfır kuralı).
                        </div>
                    </div>
                </div>

                <div class="card" style="margin-top: 20px;">
                    <div class="card-title">⚖️ Analog Sinyal Ölçeklendirme (Scaling) Simülasyonu</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Sensör su seviyesini ölçer ve PLC'ye 4 ile 20mA arası bir akım basar. PLC (Siemens S7-1200) bu akımı analog girişinden (AI) okur ve kendi içinde dijital bir sayıya (0 ile 27648 arası) dönüştürür. PLC yazılımcısı (Siz), <code>NORM_X</code> ve <code>SCALE_X</code> blokları ile bu dijital sayıyı tekrar insanın anlayabileceği litre veya metre cinsine çevirirsiniz.
                    </p>

                    <div class="simulator-panel" style="background: #0f172a; border-color: #3b82f6;">
                        <div class="grid-3" style="align-items: center; text-align: center;">
                            <!-- Tank (Fiziksel Dünyası) -->
                            <div style="display: flex; flex-direction: column; align-items: center;">
                                <div style="color: #60a5fa; font-weight: bold; margin-bottom: 10px;">FİZİKSEL ORTAM</div>
                                <div style="position: relative; width: 100px; height: 150px; background: #1e293b; border: 3px solid #64748b; border-top: none; border-radius: 0 0 10px 10px;">
                                    <!-- Sensör -->
                                    <div style="position: absolute; top: -15px; left: 35px; width: 30px; height: 15px; background: #f59e0b; border-radius: 4px;"></div>
                                    <div style="position: absolute; top: 0; left: 50%; border-left: 1px dashed #f59e0b; height: 150px;"></div>
                                    
                                    <!-- Su seviyesi -->
                                    <div id="sim-water" style="position: absolute; bottom: 0; left: 0; width: 100%; height: 50%; background: rgba(59,130,246,0.6); transition: height 0.2s;"></div>
                                </div>
                                <input type="range" id="sim-level-slider" min="0" max="10" step="0.1" value="5" style="width: 100%; margin-top: 20px;" oninput="SensorSim.updateLevel(this.value)">
                                <div id="sim-physical-val" style="margin-top: 10px; font-weight: bold; color: #fff;">Su Seviyesi: 5.0 Metre</div>
                                <div style="font-size: 0.75rem; color: #94a3b8;">(Sensör Kapasitesi: 0 - 10m)</div>
                            </div>

                            <!-- Kablo (Akım Dünyası) -->
                            <div style="border-left: 2px dashed #475569; border-right: 2px dashed #475569; padding: 0 15px; display: flex; flex-direction: column; justify-content: center; height: 100%;">
                                <div style="color: #f59e0b; font-weight: bold; margin-bottom: 10px;">KABLO (4-20mA)</div>
                                <div style="font-size: 2.5rem; font-family: monospace; color: #f59e0b; font-weight: bold;" id="sim-ma-val">12.00</div>
                                <div style="color: #f59e0b;">mA</div>
                                
                                <div style="margin-top: 20px;">
                                    <button class="tab-btn" style="background: #ef4444; color: #fff; padding: 8px; font-size: 0.8rem;" onclick="SensorSim.cutCable()">✂️ Kabloyu Kopar</button>
                                </div>
                            </div>

                            <!-- PLC (Dijital Dünya) -->
                            <div style="display: flex; flex-direction: column; justify-content: center;">
                                <div style="color: #10b981; font-weight: bold; margin-bottom: 10px;">PLC İÇİ (S7-1200)</div>
                                <div style="background: #1e293b; padding: 15px; border-radius: 8px;">
                                    <div style="font-size: 0.8rem; color: #94a3b8;">Analog Giriş (IW64):</div>
                                    <div style="font-size: 2rem; font-family: monospace; color: #fff; font-weight: bold;" id="sim-plc-raw">13824</div>
                                    <div style="font-size: 0.7rem; color: #64748b;">(0 - 27648 arası Raw Değer)</div>
                                    
                                    <div style="margin-top: 15px; border-top: 1px solid #475569; padding-top: 10px;">
                                        <div style="font-size: 0.8rem; color: #94a3b8;">HMI Ekranında Görünen (SCALE):</div>
                                        <div style="font-size: 1.5rem; color: #10b981; font-weight: bold;" id="sim-plc-scaled">5.0 M</div>
                                    </div>
                                    
                                    <div id="sim-alarm" style="margin-top: 15px; padding: 5px; background: rgba(239,68,68,0.2); color: #f87171; border-radius: 4px; font-weight: bold; font-size: 0.85rem; display: none;">
                                        ⚠️ ALARM: KABLO KOPTU (0mA)
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `,
            onLoad: function() {
                window.SensorSim = {
                    level: 5.0, // 0 - 10m arası
                    cableCut: false,

                    updateLevel(val) {
                        if(this.cableCut) return; // Kablo kopuksa sensör seviyesi değişse de sinyal gitmez (Slider oynayabilir ama fiziksel olarak)
                        
                        this.level = parseFloat(val);
                        document.getElementById('sim-water').style.height = (this.level * 10) + '%';
                        document.getElementById('sim-physical-val').innerText = `Su Seviyesi: ${this.level.toFixed(1)} Metre`;
                        
                        this.calculateSignals();
                    },

                    calculateSignals() {
                        const maDisplay = document.getElementById('sim-ma-val');
                        const rawDisplay = document.getElementById('sim-plc-raw');
                        const scaleDisplay = document.getElementById('sim-plc-scaled');
                        const alarmBox = document.getElementById('sim-alarm');

                        if(this.cableCut) {
                            maDisplay.innerText = "0.00";
                            rawDisplay.innerText = "0"; // Veya hata kodu
                            scaleDisplay.innerText = "HATA";
                            scaleDisplay.style.color = "#ef4444";
                            alarmBox.style.display = "block";
                        } else {
                            // 0-10m = 4-20mA doğrusal orantı
                            // 0m -> 4mA
                            // 10m -> 20mA
                            const mA = 4 + (this.level * 1.6); // (20-4)/10 = 1.6
                            maDisplay.innerText = mA.toFixed(2);

                            // PLC Siemens Analog Input (0-27648)
                            // 4mA = 0 (Siemens akım modülünde bazen 4mA altı direkt eksiye düşer ama biz ideal varsayıyoruz 4mA=0)
                            // Veya 0-20mA için 0-27648 ise, 4mA = 5530
                            // Biz basit olması için 4mA=0, 20mA=27648 diyelim.
                            const raw = Math.round((this.level / 10) * 27648);
                            rawDisplay.innerText = raw;

                            scaleDisplay.innerText = this.level.toFixed(1) + " M";
                            scaleDisplay.style.color = "#10b981";
                            alarmBox.style.display = "none";
                        }
                    },

                    cutCable() {
                        this.cableCut = !this.cableCut;
                        if(this.cableCut) {
                            document.querySelector('button[onclick="SensorSim.cutCable()"]').innerText = "🔌 Kabloyu Tamir Et";
                            document.querySelector('button[onclick="SensorSim.cutCable()"]').style.background = "#10b981";
                        } else {
                            document.querySelector('button[onclick="SensorSim.cutCable()"]').innerText = "✂️ Kabloyu Kopar";
                            document.querySelector('button[onclick="SensorSim.cutCable()"]').style.background = "#ef4444";
                        }
                        this.calculateSignals();
                    }
                };
                SensorSim.calculateSignals();
            }
        }
    ]
});
