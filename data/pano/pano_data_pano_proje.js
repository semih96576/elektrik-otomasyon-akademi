/**
 * BÖLÜM 4: Pano Bileşenleri ve Proje Okuma
 */

PanoApp.modules.push({
    category: "4. Pano Tasarımı ve Proje Okuma",
    pages: [
        {
            id: "pano_bilesenleri",
            icon: "🗄️",
            badge: "Donanım",
            title: "Pano İçindeki Şalt Malzemeler",
            description: "Bir elektrik panosunun kapağını açtığınızda karşınıza çıkacak her şey: Şalterler, kontaktörler, röleler, klemensler ve sigortalar.",
            content: `
                <div class="grid-3">
                    <div class="card">
                        <div class="card-title">🎚️ Şalterler (Kesiciler)</div>
                        <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                            <li><strong>TMŞ (Termik Manyetik Şalter):</strong> MCCB olarak bilinir. Hem aşırı akıma (termik) hem de kısa devreye (manyetik) karşı korur. Fabrikanın ana girişlerinde ve büyük dağıtımlarda kullanılır (örn: 100A - 1600A).</li>
                            <li><strong>W Otomat (MCB):</strong> Evlerdeki bildiğimiz sigortalar. Küçük linyeleri (ışık, priz, kumanda) korur (1A - 125A).</li>
                            <li><strong>Kaçak Akım Rölesi (RCD):</strong> Giren akımla çıkan akımı karşılaştırır. 30mA (İnsan Koruma) veya 300mA (Yangın Koruma) fark olursa devreyi anında keser.</li>
                        </ul>
                    </div>
                    
                    <div class="card">
                        <div class="card-title">🧲 Kontaktörler</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            Uzaktan kumanda edilebilen güçlü anahtarlardır. İçinde bir elektromıknatıs bobin (A1-A2) bulunur. 
                        </p>
                        <div class="info-box blue" style="padding: 10px; margin: 10px 0; font-size: 0.8rem;">
                            Bobine 24V DC veya 220V AC verildiğinde mıknatıslanır, yaylı paleti çeker ve 400V 100A'lik ana güç kontaklarını (L1-T1, L2-T2) birleştirerek motoru çalıştırır.
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">🧠 Kumanda Röleleri</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            Kontaktörün minyatürüdür. Motor sürmezler, sadece PLC sinyallerini çoğaltmak veya mantık (lojik) devreleri kurmak için kullanılırlar.
                        </p>
                        <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                            <li><strong>Zaman Rölesi:</strong> Bobin enerjilendikten 'X' saniye sonra kontağını çeker (Yıldız-Üçgen kalkışlarda şarttır).</li>
                            <li><strong>Faz Koruma Rölesi:</strong> Şebekede fazlardan biri koparsa, motorun yanmasını önlemek için sistemi kapatır.</li>
                        </ul>
                    </div>
                </div>
            `
        },
        {
            id: "proje_okuma",
            icon: "📐",
            badge: "EPLAN / AutoCAD",
            title: "Sıfırdan Pano Projesi Okuma",
            description: "Sayfa sayıları, çapraz referanslar, klemens numaraları... Karmaşık bir EPLAN projesi elinize geçtiğinde nereden başlamalısınız?",
            content: `
                <div class="card">
                    <div class="card-title">📖 Elektrik Projesinin Anatomisi</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Uluslararası bir otomasyon projesi (genellikle EPLAN ile çizilir) onlarca, bazen yüzlerce sayfadan oluşur. Bir motorun gücünü bir sayfada, onu süren kontaktörün bobinini bambaşka bir sayfada görürsünüz. Proje okumanın sırrı <strong>Çapraz Referansları (Cross-References)</strong> çözmektir.
                    </p>

                    <div class="grid-2">
                        <div class="diagram-container" style="background:#fff; border: 4px solid #1e293b; border-radius: 4px; padding: 10px;">
                            <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" width="100%">
                                <!-- Proje Anteti -->
                                <rect x="5" y="270" width="390" height="25" fill="none" stroke="#000" stroke-width="1"/>
                                <text x="10" y="285" fill="#000" font-size="8" font-family="sans-serif">Tarih: 2026-04-29</text>
                                <text x="150" y="285" fill="#000" font-size="10" font-family="sans-serif" font-weight="bold">ANA BESLEME VE MOTORLAR</text>
                                <text x="350" y="285" fill="#000" font-size="10" font-family="sans-serif">Sayfa: 12</text>
                                
                                <!-- Izgara (Grid) Sütunları (1-8 arası) -->
                                <text x="30" y="10" fill="#000" font-size="8">1</text>
                                <text x="80" y="10" fill="#000" font-size="8">2</text>
                                <text x="130" y="10" fill="#000" font-size="8">3</text>
                                <text x="180" y="10" fill="#000" font-size="8">4</text>
                                <text x="230" y="10" fill="#000" font-size="8">5</text>
                                <text x="280" y="10" fill="#000" font-size="8">6</text>
                                <text x="330" y="10" fill="#000" font-size="8">7</text>
                                <text x="380" y="10" fill="#000" font-size="8">8</text>
                                
                                <line x1="5" y1="15" x2="395" y2="15" stroke="#ccc" stroke-width="1"/>

                                <!-- L1, L2, L3 Bara -->
                                <line x1="20" y1="30" x2="380" y2="30" stroke="#000" stroke-width="2"/>
                                <text x="5" y="32" fill="#000" font-size="8">L1</text>
                                <line x1="20" y1="40" x2="380" y2="40" stroke="#000" stroke-width="2"/>
                                <text x="5" y="42" fill="#000" font-size="8">L2</text>
                                <line x1="20" y1="50" x2="380" y2="50" stroke="#000" stroke-width="2"/>
                                <text x="5" y="52" fill="#000" font-size="8">L3</text>
                                
                                <!-- Motor Çıkışı (Sütun 4) -->
                                <line x1="180" y1="30" x2="180" y2="70" stroke="#000" stroke-width="1"/>
                                <line x1="190" y1="40" x2="190" y2="70" stroke="#000" stroke-width="1"/>
                                <line x1="200" y1="50" x2="200" y2="70" stroke="#000" stroke-width="1"/>

                                <!-- Motor Koruma Şalteri (Q1) -->
                                <rect x="175" y="70" width="30" height="20" fill="none" stroke="#000" stroke-width="1"/>
                                <text x="160" y="82" fill="#000" font-size="8">Q1</text>
                                
                                <line x1="180" y1="90" x2="180" y2="110" stroke="#000" stroke-width="1"/>
                                <line x1="190" y1="90" x2="190" y2="110" stroke="#000" stroke-width="1"/>
                                <line x1="200" y1="90" x2="200" y2="110" stroke="#000" stroke-width="1"/>

                                <!-- Kontaktör Güç Kontakları (K1M) -->
                                <rect x="175" y="110" width="30" height="20" fill="none" stroke="#000" stroke-width="1"/>
                                <text x="150" y="122" fill="#000" font-size="8">K1M</text>
                                
                                <!-- Çapraz Referans Etiketi -->
                                <rect x="210" y="115" width="40" height="10" fill="#e2e8f0" stroke="#64748b"/>
                                <text x="212" y="123" fill="#b91c1c" font-size="7" font-weight="bold" cursor="pointer" title="Sayfa 24, Sütun 2'ye git!">/24.2</text>
                                
                                <line x1="180" y1="130" x2="180" y2="160" stroke="#000" stroke-width="1"/>
                                <line x1="190" y1="130" x2="190" y2="160" stroke="#000" stroke-width="1"/>
                                <line x1="200" y1="130" x2="200" y2="160" stroke="#000" stroke-width="1"/>

                                <!-- Klemensler (X1) -->
                                <circle cx="180" cy="160" r="2" fill="none" stroke="#000"/>
                                <text x="173" y="162" fill="#000" font-size="6">1</text>
                                <circle cx="190" cy="160" r="2" fill="none" stroke="#000"/>
                                <text x="183" y="162" fill="#000" font-size="6">2</text>
                                <circle cx="200" cy="160" r="2" fill="none" stroke="#000"/>
                                <text x="203" y="162" fill="#000" font-size="6">3</text>
                                <text x="160" y="162" fill="#000" font-size="8">X1</text>
                                
                                <!-- Kablo -->
                                <path d="M 175 180 L 205 180 L 190 190 Z" fill="none" stroke="#000"/>
                                <text x="210" y="185" fill="#000" font-size="6">W1 (4x2.5mm2)</text>

                                <!-- Motor (M1) -->
                                <circle cx="190" cy="220" r="15" fill="none" stroke="#000" stroke-width="1.5"/>
                                <text x="186" y="224" fill="#000" font-size="10" font-weight="bold">M</text>
                                <text x="194" y="226" fill="#000" font-size="6">3~</text>
                                <text x="170" y="245" fill="#000" font-size="8">M1 (Konveyör)</text>
                            </svg>
                        </div>
                        
                        <div>
                            <div class="info-box amber">
                                <strong>Altın Kural: /24.2 Ne Demek?</strong><br>
                                EPLAN projelerinde en sık göreceğiniz şey çapraz referans numaralarıdır. Şemada <strong>K1M</strong> kontaktörünün yanındaki <span style="color:#ef4444; font-weight:bold;">/24.2</span> yazısı şudur: 
                                <em>"Ben burada sadece ana güç kontaklarını gösteriyorum. Bu kontaktörü çektiren 24V Bobin devresini (A1-A2) arıyorsan, Sayfa 24, Sütun 2'ye git!"</em>
                            </div>
                            
                            <h4 style="margin: 15px 0 10px; color: var(--accent-blue);">Proje Cihaz Kodlamaları (IEC 81346)</h4>
                            <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                                <li><strong>Q :</strong> Anahtarlama elemanları, koruma şalterleri (Örn: Q1=Motor Koruma)</li>
                                <li><strong>K :</strong> Kontaktörler ve Röleler (Örn: K1M = Motor Kontaktörü)</li>
                                <li><strong>X :</strong> Klemens grupları (Panonun dış dünyaya açılan kapısı. X1, X2...)</li>
                                <li><strong>W :</strong> Kablolar ve İletkenler (Sahaya giden kablo)</li>
                                <li><strong>M :</strong> Motorlar</li>
                                <li><strong>F :</strong> Sigortalar (Otomatlar, Cam sigortalar)</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `
        }
    ]
});
