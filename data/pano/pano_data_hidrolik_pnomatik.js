/**
 * EK MODÜL: Pnömatik ve Hidrolik Sistemler
 */

PanoApp.modules.push({
    category: "5. Akışkan Gücü ve Mekanik",
    pages: [
        {
            id: "pnomatik_valf",
            icon: "💨",
            badge: "Basınçlı Hava",
            title: "Pnömatik Silindir ve Valf Simülasyonu",
            description: "Hava basıncı ile mekanik hareket nasıl sağlanır? 5/2 Yön Denetim Valfi ve Çift Etkili Silindir.",
            content: `
                <div class="card">
                    <div class="card-title">🌬️ 5/2 Valf ve Pnömatik Silindir</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Endüstrideki otomasyon makinalarının kolları genellikle elektrik motoruyla değil, hava basıncıyla çalışır. Pnömatik silindire bir taraftan hava verip diğer taraftan havayı tahliye ederek ileri-geri hareket elde edilir.
                    </p>
                    
                    <div class="simulator-panel" style="background: #111827; border: 2px solid #374151;">
                        <div class="grid-2">
                            <!-- Valf Kontrolü -->
                            <div>
                                <div style="color: #60a5fa; font-weight: bold; margin-bottom: 10px;">PLC KONTROL ÇIKIŞI</div>
                                <p style="color: #94a3b8; font-size: 0.85rem; margin-bottom: 15px;">
                                    PLC, pnömatik valfin bobinine (solenoid) 24V enerji gönderir.
                                </p>
                                <button class="tab-btn" id="btn-valf-ileri" style="background:#3b82f6; color:#fff; width:100%; margin-bottom:10px; padding:15px;" onmousedown="PnomatikSim.valfTetikle(true)" onmouseup="PnomatikSim.valfTetikle(false)" onmouseleave="PnomatikSim.valfTetikle(false)">24V Gönder (İleri İt)</button>
                                <div style="font-size:0.8rem; color:#ef4444;" id="valf-durum">Durum: Enerjisiz (Yay geri dönüşlü - Geri)</div>
                            </div>
                            
                            <!-- Mekanik Simülasyon -->
                            <div style="position: relative; height: 180px; background: #030712; border-radius: 8px; border: 1px solid #1f2937; overflow: hidden; padding: 20px;">
                                
                                <!-- Silindir Gövdesi -->
                                <div style="position: absolute; top: 40px; left: 20px; width: 140px; height: 60px; border: 3px solid #64748b; background: rgba(255,255,255,0.05); border-radius: 4px;"></div>
                                
                                <!-- Piston Mili (Rod) -->
                                <div id="sim-pnomatik-rod" style="position: absolute; top: 60px; left: 30px; width: 100px; height: 20px; background: #cbd5e1; transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1); display: flex; align-items: center;">
                                    <div style="width: 20px; height: 54px; background: #94a3b8; position: absolute; left: 0; top: -17px; border-radius: 2px;"></div>
                                </div>
                                
                                <!-- Hava Boruları -->
                                <!-- İleri portu -->
                                <div style="position: absolute; top: 100px; left: 40px; width: 10px; height: 30px; background: #475569;"></div>
                                <div id="pipe-ileri" style="position: absolute; top: 100px; left: 42px; width: 6px; height: 0; background: #3b82f6; transition: height 0.2s;"></div>
                                
                                <!-- Geri portu -->
                                <div style="position: absolute; top: 100px; left: 130px; width: 10px; height: 30px; background: #475569;"></div>
                                <div id="pipe-geri" style="position: absolute; top: 100px; left: 132px; width: 6px; height: 30px; background: #3b82f6; transition: height 0.2s;"></div>

                                <div style="position: absolute; top: 140px; left: 20px; right: 20px; height: 2px; background: #334155;"></div>
                                <text style="position: absolute; top: 150px; left: 60px; color: #10b981; font-weight: bold;" id="sim-basinc-txt">Sistem Basıncı: 6 Bar</text>
                            </div>
                        </div>
                    </div>
                </div>
            `,
            onLoad: function() {
                window.PnomatikSim = {
                    valfTetikle(aktif) {
                        const rod = document.getElementById('sim-pnomatik-rod');
                        const durumTxt = document.getElementById('valf-durum');
                        const btn = document.getElementById('btn-valf-ileri');
                        const pipeIleri = document.getElementById('pipe-ileri');
                        const pipeGeri = document.getElementById('pipe-geri');

                        if(aktif) {
                            rod.style.left = '120px'; // İleri çıktı
                            durumTxt.innerText = "Durum: Enerjili (İleri Hareket)";
                            durumTxt.style.color = "#10b981";
                            btn.style.background = "#2563eb";
                            pipeIleri.style.height = "30px";
                            pipeGeri.style.height = "0px";
                        } else {
                            rod.style.left = '30px'; // Geri döndü
                            durumTxt.innerText = "Durum: Enerjisiz (Yay geri dönüşlü - Geri)";
                            durumTxt.style.color = "#ef4444";
                            btn.style.background = "#3b82f6";
                            pipeIleri.style.height = "0px";
                            pipeGeri.style.height = "30px";
                        }
                    }
                }
            }
        }
    ]
});
