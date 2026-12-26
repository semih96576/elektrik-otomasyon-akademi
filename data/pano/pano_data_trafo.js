/**
 * FAZ 2 - BÖLÜM 6: Trafo ve Orta Gerilim (OG) Dağıtımı
 */

PanoApp.modules.push({
    category: "6. Trafo ve Orta Gerilim (OG)",
    pages: [
        {
            id: "trafo_ve_og",
            icon: "⚡",
            badge: "Şebeke Girişi",
            title: "Trafo Merkezleri ve Kademe Ayarı",
            description: "Şebekeden gelen 34.500 Volt (34.5 kV) enerjiyi fabrikanın kullanabileceği 400 Volt seviyesine güvenli şekilde indiren sistemler.",
            content: `
                <div class="grid-2">
                    <div class="card">
                        <div class="card-title">🏭 OG Hücreleri (Orta Gerilim)</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                            Büyük fabrikalar enerjiyi sokaktaki direkten 400V olarak değil, TEDAŞ/TEİAŞ'tan <strong>34.5 kV (Orta Gerilim)</strong> olarak satın alırlar. Bu enerji tesise girdiğinde önce OG Hücrelerine (Switchgear) gelir.
                        </p>
                        <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                            <li><strong>Giriş Hücresi:</strong> Şebekenin tesise girdiği ana şalter.</li>
                            <li><strong>Ölçü Hücresi:</strong> Faturanın kesildiği, akım ve gerilim trafolarının (Akım ve Voltajı ölçecek kadar küçülten trafolar) bulunduğu bölme.</li>
                            <li><strong>Çıkış (Trafo Koruma) Hücresi:</strong> Trafoyu koruyan kesici veya sigortalı yük ayırıcının bulunduğu bölme.</li>
                        </ul>
                        <div class="info-box red">
                            <strong>Neden SF6 Gazı?</strong> 34.500 Volt havada çok kolay atlama (ark) yapar. Anahtarlama yaparken (şalteri açıp kapatırken) oluşan devasa arkı söndürmek için hücrelerin içi yalıtkanlığı havadan çok daha yüksek olan <strong>Kükürt Hekzaflorür (SF6)</strong> gazı ile doldurulur veya vakum teknolojisi (VCB) kullanılır.
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">🔋 Kuru Tip vs Yağlı Tip Dağıtım Trafosu</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            OG hücrelerinden çıkan 34.5 kV kablolar Trafoya girer ve 400V olarak çıkar.
                        </p>
                        <table style="width: 100%; color: var(--text-muted); font-size: 0.9rem; text-align: left; border-collapse: collapse; margin-top: 15px;">
                            <thead>
                                <tr style="border-bottom: 1px solid var(--border-color); color: var(--text-main);">
                                    <th style="padding: 8px;">Özellik</th>
                                    <th style="padding: 8px; color: #f59e0b;">Yağlı Tip Trafo</th>
                                    <th style="padding: 8px; color: #10b981;">Kuru (Dökme Reçine) Tip</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                    <td style="padding: 8px; font-weight: bold;">Soğutma & İzolasyon</td>
                                    <td style="padding: 8px;">Mineral Yağ (ONAN)</td>
                                    <td style="padding: 8px;">Hava / Epoksi Reçine (AN/AF)</td>
                                </tr>
                                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                    <td style="padding: 8px; font-weight: bold;">Yangın Riski</td>
                                    <td style="padding: 8px; color: #ef4444;">Yüksek (Yağ yanıcıdır)</td>
                                    <td style="padding: 8px; color: #34d399;">Çok Düşük (Kendi söner)</td>
                                </tr>
                                <tr style="border-bottom: 1px solid rgba(255,255,255,0.05);">
                                    <td style="padding: 8px; font-weight: bold;">Kullanım Yeri</td>
                                    <td style="padding: 8px;">Dış mekan, Direk üstü</td>
                                    <td style="padding: 8px;">Bina içi, AVM, Fabrika bodrumu</td>
                                </tr>
                                <tr>
                                    <td style="padding: 8px; font-weight: bold;">Bakım</td>
                                    <td style="padding: 8px;">Yağ testi, silikajel değişimi</td>
                                    <td style="padding: 8px;">Sadece toz alma (Az bakım)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="card" style="margin-top: 20px;">
                    <div class="card-title">🎛️ Trafo Kademe (Tap Changer) Simülasyonu</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Trafoların primer (giriş) sargılarında sarım sayısını değiştirmeye yarayan bir şalter (Kademe Şalteri) bulunur. Şebeke voltajı dalgalandığında, çıkışın tam 400V kalması için kademe ayarı yapılır. Genellikle boşta (enerjisizken) yapılır. 
                    </p>
                    <div class="simulator-panel" style="background: #1e293b; border-color: #3b82f6;">
                        <div class="grid-3" style="align-items: center; text-align: center;">
                            <div>
                                <div style="color: #64748b; font-weight: bold; margin-bottom: 5px;">OG ŞEBEKE (GİRİŞ)</div>
                                <div id="sim-og-v" style="font-size: 2rem; font-weight: 900; color: #f59e0b; font-family: monospace;">34.50 kV</div>
                                <input type="range" id="sim-og-slider" min="30.00" max="36.00" step="0.10" value="34.50" style="width: 100%; margin-top: 10px;" oninput="TrafoSim.updateGrid(this.value)">
                                <div style="font-size: 0.8rem; color: #94a3b8; margin-top: 5px;">TEDAŞ'tan gelen gerilim (Dalgalanabilir)</div>
                            </div>
                            
                            <div style="border-left: 2px dashed #475569; border-right: 2px dashed #475569; padding: 0 15px;">
                                <div style="color: #64748b; font-weight: bold; margin-bottom: 5px;">TRAFO KADEMESİ</div>
                                <div id="sim-tap-display" style="font-size: 2.5rem; font-weight: 900; color: #3b82f6;">3</div>
                                <div style="display: flex; justify-content: center; gap: 10px; margin-top: 10px;">
                                    <button class="tab-btn" style="background: #334155; color: #fff;" onclick="TrafoSim.changeTap(-1)">- Düşür</button>
                                    <button class="tab-btn" style="background: #334155; color: #fff;" onclick="TrafoSim.changeTap(1)">+ Yükselt</button>
                                </div>
                                <div id="sim-tap-ratio" style="font-size: 0.85rem; color: #94a3b8; margin-top: 10px;">Çevrim Oranı: 86.25</div>
                            </div>
                            
                            <div>
                                <div style="color: #64748b; font-weight: bold; margin-bottom: 5px;">AG ÇIKIŞ (FABRİKA)</div>
                                <div id="sim-ag-v" style="font-size: 2rem; font-weight: 900; color: #10b981; font-family: monospace;">400 V</div>
                                <div id="sim-ag-status" style="margin-top: 15px; padding: 5px 10px; background: rgba(16,185,129,0.2); color: #34d399; border-radius: 4px; font-size: 0.9rem; font-weight: bold;">İDEAL VOLTAJ</div>
                            </div>
                        </div>
                        <div style="margin-top: 20px; font-size: 0.85rem; color: #cbd5e1; text-align: center;">
                            <strong>Görev:</strong> Şebeke voltajını kaydırıcıyla (slider) değiştirin. Eğer fabrika çıkışınız 400V'un çok altına düşerse, trafo kademesini değiştirerek çıkışı tekrar 400V seviyesine ayarlayın! (Dikkat: Ters orantı vardır. Kademe düşerse çıkış voltajı artar).
                        </div>
                    </div>
                </div>
            `,
            onLoad: function() {
                window.TrafoSim = {
                    ogV: 34.50, // kV
                    tap: 3,     // Kademe 1 ile 5 arası (3 = nominal)
                    
                    // Kademe oranları (Örnek standart değerler)
                    // 1: +5% (36.22 kV), 2: +2.5% (35.36 kV), 3: Nominal (34.5 kV), 4: -2.5% (33.64 kV), 5: -5% (32.77 kV)
                    // Formül: V_çıkış = V_giriş / Çevrim_Oranı
                    ratios: {
                        1: 36.225 / 0.4, // 90.56
                        2: 35.362 / 0.4, // 88.40
                        3: 34.500 / 0.4, // 86.25
                        4: 33.637 / 0.4, // 84.09
                        5: 32.775 / 0.4  // 81.93
                    },

                    updateGrid(val) {
                        this.ogV = parseFloat(val);
                        document.getElementById('sim-og-v').innerText = this.ogV.toFixed(2) + ' kV';
                        this.calculateAG();
                    },

                    changeTap(direction) {
                        let newTap = this.tap + direction;
                        if(newTap >= 1 && newTap <= 5) {
                            this.tap = newTap;
                            document.getElementById('sim-tap-display').innerText = this.tap;
                            document.getElementById('sim-tap-ratio').innerText = "Çevrim Oranı: " + this.ratios[this.tap].toFixed(2);
                            this.calculateAG();
                        }
                    },

                    calculateAG() {
                        const ratio = this.ratios[this.tap];
                        const agV = (this.ogV * 1000) / ratio;
                        
                        const agDisplay = document.getElementById('sim-ag-v');
                        const statusBox = document.getElementById('sim-ag-status');
                        
                        agDisplay.innerText = agV.toFixed(0) + ' V';
                        
                        if(agV >= 390 && agV <= 410) {
                            agDisplay.style.color = '#10b981';
                            statusBox.style.background = 'rgba(16,185,129,0.2)';
                            statusBox.style.color = '#34d399';
                            statusBox.innerText = 'İDEAL VOLTAJ';
                        } else if (agV < 390) {
                            agDisplay.style.color = '#f59e0b';
                            statusBox.style.background = 'rgba(245,158,11,0.2)';
                            statusBox.style.color = '#fbbf24';
                            statusBox.innerText = 'DÜŞÜK VOLTAJ! Kademe düşürün.';
                        } else {
                            agDisplay.style.color = '#ef4444';
                            statusBox.style.background = 'rgba(239,68,68,0.2)';
                            statusBox.style.color = '#f87171';
                            statusBox.innerText = 'YÜKSEK VOLTAJ! Cihazlar yanabilir. Kademe artırın.';
                        }
                    }
                };
                TrafoSim.calculateAG();
            }
        }
    ]
});
