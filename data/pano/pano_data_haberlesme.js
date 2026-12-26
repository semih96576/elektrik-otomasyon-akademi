/**
 * EK MODÜL: Endüstriyel Haberleşme
 */

PanoApp.modules.push({
    category: "4. Otomasyon ve Veri Toplama",
    pages: [
        {
            id: "endustriyel_haberlesme",
            icon: "🔌",
            badge: "Haberleşme",
            title: "Modbus ve Profinet (Veri Yolları)",
            description: "Sensörler, Sürücüler ve PLC'ler birbirleriyle nasıl konuşur? 1 ve 0'ların endüstriyel dansı.",
            content: `
                <div class="card">
                    <div class="card-title">📡 Neden Haberleşme Protokollerine İhtiyaç Var?</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Klasik yöntemde her bir sensör için PLC'ye ayrı bir kablo çekmeniz gerekir. Bir fabrikada 500 sensör varsa, 500 kablo çekmek imkansızdır. <strong>Haberleşme Bus'ları</strong> sayesinde tek bir ağ kablosu üzerinden binlerce cihazla konuşabilirsiniz.
                    </p>
                    
                    <div class="grid-2">
                        <div style="background:rgba(59,130,246,0.1); border-left: 4px solid #3b82f6; padding:15px; border-radius:4px;">
                            <h4 style="color:#60a5fa;">Modbus RTU (RS485)</h4>
                            <p style="color:#94a3b8; font-size:0.9rem; margin-top:5px;">
                                Sanayinin dedesidir. 1979'da çıktı ama hala her cihazda var. Çok yavaştır, ancak 1.2 kilometre mesafeye kadar sadece 2 tel üzerinden kusursuz iletişim sağlar. <strong>Master - Slave</strong> mantığı ile çalışır.
                            </p>
                        </div>
                        <div style="background:rgba(16,185,129,0.1); border-left: 4px solid #10b981; padding:15px; border-radius:4px;">
                            <h4 style="color:#34d399;">Profinet / EtherCAT</h4>
                            <p style="color:#94a3b8; font-size:0.9rem; margin-top:5px;">
                                Modern, ethernet (RJ45) tabanlı hız canavarlarıdır. Saniyenin binde biri hızında tepki verir. Hassas servo motorların eşzamanlı çalışabilmesi için şarttır.
                            </p>
                        </div>
                    </div>
                </div>

                <div class="card" style="margin-top: 20px;">
                    <div class="card-title">💻 Modbus Register Simülasyonu</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        PLC (Master), bir sıcaklık sensörünün (Slave ID: 5) ölçtüğü değeri okumak istiyor. Modbus'ta veriler <strong>Register (Adres)</strong> numaralarında tutulur.
                    </p>

                    <div class="simulator-panel" style="background:#0f172a; border-radius:8px; padding:20px; display:flex; justify-content:space-between; align-items:center;">
                        
                        <!-- PLC (Master) -->
                        <div style="background:#1e293b; padding:15px; border-radius:8px; width:45%;">
                            <div style="color:#60a5fa; font-weight:bold; margin-bottom:10px;">PLC (Master)</div>
                            <button class="tab-btn" style="background:#3b82f6; color:#fff; width:100%; padding:10px;" onclick="ModbusSim.sendRequest()">Adres 40001'i Oku (ID:5)</button>
                            <div id="modbus-plc-screen" style="margin-top:15px; background:#000; color:#10b981; font-family:monospace; padding:10px; border-radius:4px; font-size:0.9rem; min-height:40px;">
                                Bekleniyor...
                            </div>
                        </div>

                        <!-- Kablo ve Animasyon -->
                        <div style="flex:1; padding: 0 15px; position:relative;">
                            <div style="height:4px; background:#475569; width:100%;"></div>
                            <div id="modbus-packet" style="position:absolute; top:-6px; left:0; width:30px; height:16px; background:#f59e0b; border-radius:8px; opacity:0; transition: left 0.5s linear;"></div>
                        </div>

                        <!-- Sensör (Slave) -->
                        <div style="background:#1e293b; padding:15px; border-radius:8px; width:40%;">
                            <div style="color:#f59e0b; font-weight:bold; margin-bottom:10px;">Sensör (Slave ID: 5)</div>
                            <div style="font-family:monospace; color:#cbd5e1; font-size:0.85rem; line-height:1.6;">
                                Reg 40001: <span style="color:#10b981;" id="sim-sensor-val">245</span> (Sıcaklık)<br>
                                Reg 40002: <span style="color:#3b82f6;">80</span> (Nem)
                            </div>
                        </div>
                    </div>
                </div>
            `,
            onLoad: function() {
                window.ModbusSim = {
                    isBusy: false,
                    sendRequest() {
                        if(this.isBusy) return;
                        this.isBusy = true;
                        
                        const plcScreen = document.getElementById('modbus-plc-screen');
                        const packet = document.getElementById('modbus-packet');
                        const sensorVal = document.getElementById('sim-sensor-val').innerText;
                        
                        plcScreen.innerText = "TX: [05] [03] [40001] ...";
                        plcScreen.style.color = "#f59e0b";
                        
                        // İleri git (Request)
                        packet.style.background = "#f59e0b";
                        packet.style.opacity = 1;
                        packet.style.left = "0%";
                        
                        setTimeout(() => {
                            packet.style.left = "calc(100% - 30px)";
                            
                            // Geri dön (Response)
                            setTimeout(() => {
                                packet.style.background = "#10b981";
                                packet.style.left = "0%";
                                
                                setTimeout(() => {
                                    packet.style.opacity = 0;
                                    plcScreen.innerText = "RX: Başarılı! Sıcaklık = " + (sensorVal/10).toFixed(1) + " °C";
                                    plcScreen.style.color = "#10b981";
                                    
                                    // Sensör değerini rastgele değiştir
                                    document.getElementById('sim-sensor-val').innerText = Math.floor(230 + Math.random() * 30);
                                    
                                    this.isBusy = false;
                                }, 500);
                            }, 500);
                        }, 500);
                    }
                }
            }
        }
    ]
});
