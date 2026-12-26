/**
 * BÖLÜM 1: Temel Kavramlar, Şönt Reaktör, Kompanzasyon, Bobin, Busbar
 */

PanoApp.modules.push({
    category: "1. Temel Altyapı ve Güç Kalitesi",
    pages: [
        {
            id: "kompanzasyon_temel",
            icon: "⚡",
            badge: "Güç Kalitesi Mantığı",
            title: "Kompanzasyon Sistemleri (Kondansatör & Şönt)",
            description: "Elektrik faturasında ceza yememek için reaktif gücü nasıl dengeliyoruz? Tesisin kalbi kompanzasyon panosunun iç yapısı.",
            content: `
                <div class="grid-2">
                    <div class="card">
                        <div class="card-title">🔋 Kompanzasyon Nedir, Neden Yapılır?</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                            Fabrikalardaki devasa asenkron motorlar, transformatörler ve bobinler çalışmak için manyetik alana ihtiyaç duyar. Bu manyetik alanı oluşturmak için şebekeden çekilen ancak işe dönüşmeyen güce <strong>Reaktif Güç (kVAr)</strong> denir.
                        </p>
                        <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px; margin-bottom: 15px;">
                            <li>Eğer çok fazla <strong>Endüktif (Motor)</strong> yükünüz varsa, şebekeden aşırı reaktif akım çekersiniz.</li>
                            <li>Kablolar gereksiz yere ısınır, şebekenin kapasitesi dolar.</li>
                            <li>Devlet der ki: <em>"Eğer aktif gücünün %20'sinden fazla endüktif reaktif çekersen sana ceza yazarım!"</em></li>
                        </ul>
                        <div class="info-box green">
                            <strong>Çözüm:</strong> Tesise zıt karakterli bir eleman bağlayarak bu gücü tesis içinde üretmek. Endüktif yüke karşı <strong>Kapasitör (Kondansatör)</strong> grupları devreye alınır.
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">🔌 Kondansatör Bankaları (Kapasitif)</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                            ENTES veya Klemsan gibi bir Reaktif Güç Kontrol Rölesi, ana şalterden geçen akımı ölçer. Eğer motorlar çalışıp endüktif yük artarsa, röle kontaktörleri çekerek devreye kondansatör gruplarını sokar.
                        </p>
                        <div class="diagram-container">
                            <svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg" width="100%">
                                <!-- Şebeke ve Bara -->
                                <line x1="50" y1="30" x2="350" y2="30" stroke="#ef4444" stroke-width="4" />
                                <line x1="50" y1="50" x2="350" y2="50" stroke="#f59e0b" stroke-width="4" />
                                <line x1="50" y1="70" x2="350" y2="70" stroke="#3b82f6" stroke-width="4" />
                                <text x="200" y="20" fill="#94a3b8" font-size="12" text-anchor="middle">Ana Dağıtım Barası (L1, L2, L3)</text>

                                <!-- Kondansatör Grubu 1 -->
                                <g transform="translate(100, 70)">
                                    <line x1="0" y1="0" x2="0" y2="30" stroke="#fff" stroke-width="2"/>
                                    <!-- Kontaktör -->
                                    <rect x="-12" y="30" width="24" height="20" fill="none" stroke="#10b981" stroke-width="2"/>
                                    <text x="0" y="44" fill="#10b981" font-size="10" text-anchor="middle">K1</text>
                                    <line x1="0" y1="50" x2="0" y2="70" stroke="#fff" stroke-width="2"/>
                                    <!-- Kondansatör sembolü -->
                                    <line x1="-15" y1="70" x2="15" y2="70" stroke="#3b82f6" stroke-width="3"/>
                                    <line x1="-15" y1="78" x2="15" y2="78" stroke="#3b82f6" stroke-width="3"/>
                                    <line x1="0" y1="78" x2="0" y2="95" stroke="#fff" stroke-width="2"/>
                                    <text x="0" y="112" fill="#3b82f6" font-size="12" text-anchor="middle" font-weight="bold">10 kVAr</text>
                                </g>

                                <!-- Kondansatör Grubu 2 -->
                                <g transform="translate(200, 70)">
                                    <line x1="0" y1="0" x2="0" y2="30" stroke="#fff" stroke-width="2"/>
                                    <!-- Kontaktör -->
                                    <rect x="-12" y="30" width="24" height="20" fill="none" stroke="#10b981" stroke-width="2"/>
                                    <text x="0" y="44" fill="#10b981" font-size="10" text-anchor="middle">K2</text>
                                    <line x1="0" y1="50" x2="0" y2="70" stroke="#fff" stroke-width="2"/>
                                    <!-- Kondansatör sembolü -->
                                    <line x1="-15" y1="70" x2="15" y2="70" stroke="#3b82f6" stroke-width="3"/>
                                    <line x1="-15" y1="78" x2="15" y2="78" stroke="#3b82f6" stroke-width="3"/>
                                    <line x1="0" y1="78" x2="0" y2="95" stroke="#fff" stroke-width="2"/>
                                    <text x="0" y="112" fill="#3b82f6" font-size="12" text-anchor="middle" font-weight="bold">25 kVAr</text>
                                </g>

                                <!-- Röle -->
                                <rect x="280" y="120" width="80" height="44" fill="#1e293b" stroke="#94a3b8" stroke-width="2" rx="4"/>
                                <text x="320" y="138" fill="#f8fafc" font-size="10" text-anchor="middle">ENTES RGSR</text>
                                <text x="320" y="154" fill="#10b981" font-size="10" text-anchor="middle" font-family="monospace">0.99</text>
                                <path d="M 280 135 C 240 135 220 110 212 110" fill="none" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4,4"/>
                                <text x="240" y="110" fill="#f59e0b" font-size="8">Tetikleme</text>
                            </svg>
                        </div>
                    </div>
                </div>

                <div class="card" style="margin-bottom:30px;">
                    <div class="card-title">🧱 Şönt Reaktör Nedir? (Ters Kompanzasyon)</div>
                    <div class="grid-2">
                        <div>
                            <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                Eskiden fabrikalarda hep motor (endüktif) olurdu. Ancak modern binalarda, veri merkezlerinde (Data Center), devasa LED aydınlatma sistemlerinde ve uzun yer altı kablolarında <strong>Kapasitif</strong> etki çok fazladır.
                            </p>
                            <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                Tesis şebekeye kapasitif güç basmaya başlar. Bu durumda kondansatör devreye almak işi daha da bozar! Kapasitif etkiyi sönümlemek için <strong>Endüktif yük</strong> bağlamamız gerekir.
                            </p>
                            <div class="info-box red">
                                <strong>Şönt Reaktör:</strong> Özünde devasa bir <strong>bobindir</strong> (Endüktör). Bilerek şebekeden endüktif reaktif güç çekmek ve kapasitif etkiyi nötrlemek için panoya konur. Fazla kapasitif yük çeken UPS'li veya LED'li tesislerin olmazsa olmazıdır.
                            </div>
                        </div>
                        <div class="diagram-container">
                             <!-- Şönt reaktör iç yapısı -->
                             <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" width="100%">
                                <rect x="50" y="20" width="200" height="160" fill="#1e293b" rx="8"/>
                                <text x="150" y="40" fill="#f8fafc" font-size="14" text-anchor="middle" font-weight="bold">3 FAZLI ŞÖNT REAKTÖR</text>
                                
                                <!-- Demir Çekirdek (Core) -->
                                <rect x="80" y="60" width="140" height="100" fill="none" stroke="#475569" stroke-width="15"/>
                                <line x1="120" y1="60" x2="120" y2="160" stroke="#475569" stroke-width="15"/>
                                <line x1="180" y1="60" x2="180" y2="160" stroke="#475569" stroke-width="15"/>

                                <!-- Bobin Sarımları (Coils) -->
                                <path d="M 70 80 Q 95 80 95 90 T 70 100 Q 95 100 95 110 T 70 120 Q 95 120 95 130 T 70 140" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
                                <path d="M 140 80 Q 165 80 165 90 T 140 100 Q 165 100 165 110 T 140 120 Q 165 120 165 130 T 140 140" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
                                <path d="M 210 80 Q 235 80 235 90 T 210 100 Q 235 100 235 110 T 210 120 Q 235 120 235 130 T 210 140" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>

                                <!-- Bağlantılar -->
                                <line x1="70" y1="80" x2="70" y2="5" stroke="#ef4444" stroke-width="3"/>
                                <text x="70" y="15" fill="#ef4444" font-size="10" text-anchor="middle">L1</text>
                                
                                <line x1="140" y1="80" x2="140" y2="5" stroke="#f59e0b" stroke-width="3"/>
                                <text x="140" y="15" fill="#f59e0b" font-size="10" text-anchor="middle">L2</text>
                                
                                <line x1="210" y1="80" x2="210" y2="5" stroke="#3b82f6" stroke-width="3"/>
                                <text x="210" y="15" fill="#3b82f6" font-size="10" text-anchor="middle">L3</text>
                                
                                <text x="150" y="185" fill="#ef4444" font-size="12" text-anchor="middle" font-weight="bold">+ Endüktif Yük (kVAr)</text>
                             </svg>
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: "busbar_sistemleri",
            icon: "🏗️",
            badge: "Enerji İletimi",
            title: "Busbar Sistemleri",
            description: "Kabloların yetersiz kaldığı büyük fabrikalarda devasa akımları nasıl taşıyoruz?",
            content: `
                <div class="card">
                    <div class="card-title">🏭 Busbar (Bara Sistemi) Nedir?</div>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Trafo ile Ana Dağıtım Panosu arasında 2000 Amper, 4000 Amper gibi devasa akımları taşımanız gerektiğinde, kol inceliğinde onlarca kablo çekmek inanılmaz zordur, çok ısınır ve yangın riski taşır.
                    </p>
                    <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                        Bunun yerine, üzeri epoksi yalıtkan kaplı, birbirine sıkıca preslenmiş dev <strong>Bakır (Cu) veya Alüminyum (Al) plakalar</strong> (baralar) metal bir muhafaza içinde taşınır. Buna Busbar denir.
                    </p>

                    <div class="grid-2">
                        <div class="diagram-container">
                            <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" width="100%">
                                <!-- Busbar Kesiti -->
                                <rect x="50" y="50" width="300" height="150" fill="#334155" rx="4" stroke="#64748b" stroke-width="3"/>
                                <text x="200" y="40" fill="#f8fafc" font-size="14" text-anchor="middle" font-weight="bold">COMPACT BUSBAR KESİTİ (4 İletkenli)</text>
                                
                                <!-- Dış Kasa -->
                                <rect x="60" y="60" width="280" height="130" fill="#1e293b" />
                                
                                <!-- Baralar -->
                                <!-- L1 -->
                                <rect x="80" y="80" width="40" height="90" fill="#f59e0b" rx="2"/>
                                <text x="100" y="130" fill="#000" font-size="12" font-weight="bold" text-anchor="middle">L1</text>
                                
                                <!-- L2 -->
                                <rect x="140" y="80" width="40" height="90" fill="#f59e0b" rx="2"/>
                                <text x="160" y="130" fill="#000" font-size="12" font-weight="bold" text-anchor="middle">L2</text>
                                
                                <!-- L3 -->
                                <rect x="200" y="80" width="40" height="90" fill="#f59e0b" rx="2"/>
                                <text x="220" y="130" fill="#000" font-size="12" font-weight="bold" text-anchor="middle">L3</text>
                                
                                <!-- N -->
                                <rect x="260" y="80" width="40" height="90" fill="#60a5fa" rx="2"/>
                                <text x="280" y="130" fill="#000" font-size="12" font-weight="bold" text-anchor="middle">N</text>

                                <!-- Yalıtım katmanları simülasyonu (aralar) -->
                                <rect x="125" y="80" width="10" height="90" fill="#ef4444" opacity="0.6"/>
                                <rect x="185" y="80" width="10" height="90" fill="#ef4444" opacity="0.6"/>
                                <rect x="245" y="80" width="10" height="90" fill="#ef4444" opacity="0.6"/>
                                
                                <path d="M 125 180 L 125 210 L 80 210" fill="none" stroke="#ef4444" stroke-width="2"/>
                                <text x="70" y="215" fill="#ef4444" font-size="11">Epoksi İzolasyon</text>
                                
                                <path d="M 50 150 L 20 150 L 20 180" fill="none" stroke="#94a3b8" stroke-width="2"/>
                                <text x="30" y="195" fill="#94a3b8" font-size="11">Alüminyum Kasa (Aynı zamanda Toprak - PE)</text>
                            </svg>
                        </div>
                        <div>
                            <div class="info-box blue">
                                <strong>Alüminyum Kasa (Gövde):</strong> Busbarın dışındaki metal kasa genellikle topraklama iletkeni (PE) olarak kullanılır. Bu nedenle kompakt busbarlarda genellikle 4 iletken (3 Faz + 1 Nötr) bulunur, gövde topraktır.
                            </div>
                            <h3 style="margin: 15px 0 10px; font-size: 1.1rem;">Neden Kablo Yerine Busbar?</h3>
                            <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                                <li><strong>Akım Taşıma Kapasitesi:</strong> 6000A'e kadar çıkabilir. Kabloda bu imkansıza yakındır.</li>
                                <li><strong>Yangın Güvenliği:</strong> Halojensizdir, zehirli gaz çıkarmaz.</li>
                                <li><strong>Modülerlik (Çıkış Kutuları):</strong> Fabrikada hattın ortasından bir makineye enerji almak isterseniz, çıkış (plug-in) kutusunu busbar üzerine takıp hemen enerji alabilirsiniz. Kabloyu kesip ek yapma derdi yoktur.</li>
                                <li><strong>Düşük Voltaj Düşümü:</strong> Empedansı çok düşüktür.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            `
        }
    ]
});
