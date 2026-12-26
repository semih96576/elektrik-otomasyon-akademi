/**
 * BÖLÜM 2: Asenkron Motor ve Motor Çeşitleri
 */

PanoApp.modules.push({
    category: "2. Motorlar ve Hareket Sistemleri",
    pages: [
        {
            id: "asenkron_motor",
            icon: "⚙️",
            badge: "Endüstrinin İşçisi",
            title: "3 Fazlı Asenkron Motorlar",
            description: "Dünyadaki elektriğin büyük kısmını tüketen, sanayinin bel kemiği Asenkron motorun iç yapısı, çalışma mantığı ve etiket okuma sanatı.",
            content: `
                <div class="grid-2">
                    <div class="card">
                        <div class="card-title">🔄 Çalışma Mantığı: Neden 'Asenkron'?</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            Motora 3 fazlı AC akım verdiğinizde, Stator (sabit kısım) üzerinde <strong>Dönen Manyetik Alan</strong> oluşur. Bu manyetik alan, ortadaki Rotor'u (dönen kısım) da beraberinde sürükler.
                        </p>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            Ancak bir sorun (veya özellik) vardır: Rotor <strong>hiçbir zaman</strong> manyetik alanın hızına (Senkron Hız) ulaşamaz. Eğer ulaşsaydı, manyetik çizgileri kesemez ve döndürme kuvveti (moment) üretemezdi.
                        </p>
                        <div class="info-box amber">
                            <strong>Kayma (Slip):</strong> Manyetik alan 1500 devirle (RPM) dönerken, motor mili 1450 devirle döner. Aradaki bu 50 devirlik farka 'Kayma' denir. Bu yüzden adı <strong>Asenkron</strong> (Senkron olmayan) motordur.
                        </div>
                    </div>

                    <div class="card">
                        <div class="card-title">🏗️ İç Yapı Kesiti</div>
                        <div class="diagram-container" style="background:#1e293b;">
                            <svg viewBox="0 0 300 250" xmlns="http://www.w3.org/2000/svg" width="100%">
                                <!-- Dış Gövde ve Soğutma Kanatçıkları -->
                                <rect x="40" y="40" width="220" height="170" fill="#334155" rx="10"/>
                                <path d="M 40 50 L 30 50 M 40 70 L 30 70 M 40 90 L 30 90 M 40 110 L 30 110 M 40 130 L 30 130 M 40 150 L 30 150 M 40 170 L 30 170" stroke="#334155" stroke-width="4"/>
                                <path d="M 260 50 L 270 50 M 260 70 L 270 70 M 260 90 L 270 90 M 260 110 L 270 110 M 260 130 L 270 130 M 260 150 L 270 150 M 260 170 L 270 170" stroke="#334155" stroke-width="4"/>
                                
                                <!-- Stator Sarımları -->
                                <circle cx="150" cy="125" r="70" fill="none" stroke="#f59e0b" stroke-width="15" stroke-dasharray="10, 5"/>
                                <text x="150" y="45" fill="#f59e0b" font-size="12" text-anchor="middle" font-weight="bold">Stator (Bobinler)</text>
                                
                                <!-- Sincap Kafesli Rotor -->
                                <circle cx="150" cy="125" r="45" fill="#94a3b8"/>
                                <circle cx="150" cy="125" r="35" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4, 4"/>
                                <circle cx="150" cy="125" r="25" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4, 4"/>
                                
                                <!-- Mil (Shaft) -->
                                <circle cx="150" cy="125" r="10" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
                                <text x="150" y="130" fill="#1e293b" font-size="10" text-anchor="middle" font-weight="bold">MİL</text>
                                
                                <path d="M 150 170 L 150 200 L 220 200" fill="none" stroke="#94a3b8" stroke-width="2"/>
                                <text x="225" y="205" fill="#94a3b8" font-size="11">Rotor (Sincap Kafes)</text>
                                
                                <!-- Rulmanlar -->
                                <rect x="95" y="115" width="5" height="20" fill="#ef4444"/>
                                <rect x="200" y="115" width="5" height="20" fill="#ef4444"/>
                            </svg>
                        </div>
                    </div>
                </div>

                <div class="card" style="margin-bottom:30px;">
                    <div class="card-title">🏷️ Siemens Motor Etiketi Okuma (Simülasyon)</div>
                    <p style="color:var(--text-muted); font-size: 0.9rem; margin-bottom: 15px;">Aşağıdaki etiket değerlerinin üzerine gelerek pano projesi ve sürücü (VFD) ayarları için ne anlama geldiklerini öğrenebilirsiniz.</p>
                    
                    <div style="background: linear-gradient(135deg, #cbd5e1, #94a3b8); border: 2px solid #475569; border-radius: 8px; padding: 20px; color: #0f172a; max-width: 600px; margin: 0 auto; font-family: monospace; box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
                        <div style="text-align:center; font-weight:900; font-size: 1.2rem; border-bottom: 2px solid #64748b; padding-bottom: 10px; margin-bottom: 15px;">SIEMENS 3~ Mot. 1LE1001-1AB4</div>
                        
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                            <div class="tag-hover" title="Motor gücü. Sürücü (Inverter) alırken minimum bu değerde olmalıdır.">
                                <strong>kW:</strong> <span style="color:#0369a1; font-weight:bold; font-size: 1.1rem;">5.5</span> (7.5 HP)
                            </div>
                            <div class="tag-hover" title="Bağlantı tipi. Δ (Üçgen) için 400V, Y (Yıldız) için 690V. Türkiye'de şebeke 400V olduğu için klemense Üçgen (Δ) köprü atılmalıdır.">
                                <strong>V:</strong> <span style="color:#b91c1c; font-weight:bold;">400 Δ</span> / 690 Y
                            </div>
                            <div class="tag-hover" title="Frekans. 50Hz = Türkiye standardı. Nominal hız bu frekansta alınır.">
                                <strong>Hz:</strong> <span style="font-weight:bold;">50</span>
                            </div>
                            <div class="tag-hover" title="Nominal Akım. Termik manyetik şalter (Motor Koruma) bu değere göre ayarlanır. Seçilecek kontaktör bu akımı taşımalıdır.">
                                <strong>A:</strong> <span style="color:#047857; font-weight:bold;">10.6 Δ</span> / 6.1 Y
                            </div>
                            <div class="tag-hover" title="Tam yükteki mil devri. (1500 - 1450 = 50 devir kayma)">
                                <strong>1/min (RPM):</strong> <span style="font-weight:bold;">1450</span>
                            </div>
                            <div class="tag-hover" title="Güç Faktörü. (0.83). Kompanzasyon hesabı yapılırken bu değere bakılır.">
                                <strong>cos φ:</strong> <span style="font-weight:bold;">0.83</span>
                            </div>
                            <div class="tag-hover" title="Koruma Sınıfı: Toz geçirmez, her yönden gelen su sıçramasına karşı korumalı. Sahada dışarı konabilir.">
                                <strong>IP:</strong> <span style="font-weight:bold; color:#6d28d9;">55</span>
                            </div>
                            <div class="tag-hover" title="İzolasyon sınıfı F (155°C). Çalışma sıcaklığı artarsa izolasyon erimez.">
                                <strong>Ins. Cl:</strong> <span style="font-weight:bold;">F</span>
                            </div>
                        </div>
                        <div style="margin-top: 15px; border-top: 1px dashed #64748b; padding-top: 10px; font-size: 0.8rem; text-align: center;">
                            IE3 Premium Efficiency - IEC 60034-1
                        </div>
                    </div>
                </div>
            `
        },
        {
            id: "diger_motorlar",
            icon: "🤖",
            badge: "Hassas Hareket",
            title: "Diğer Motor Çeşitleri (Servo, Step, BLDC)",
            description: "Klasik asenkron motorun yetmediği yerde, milimetrik pozisyonlama ve yüksek tork gereken robotik kollar ve CNC'lerde kullanılan motorlar.",
            content: `
                <div class="tabs">
                    <button class="tab-btn active" onclick="PanoApp.switchTab('motorTabs', 'servo')">Servo Motorlar</button>
                    <button class="tab-btn" onclick="PanoApp.switchTab('motorTabs', 'step')">Step (Adım) Motorlar</button>
                    <button class="tab-btn" onclick="PanoApp.switchTab('motorTabs', 'bldc')">Fırçasız DC (BLDC)</button>
                </div>

                <div id="motorTabs">
                    <div id="servo" class="tab-content" style="display:block;">
                        <div class="grid-2">
                            <div>
                                <h3 style="color:var(--accent-blue); margin-bottom: 15px;">🧠 Akıllı Motor: Servo Sistemi</h3>
                                <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                    Asenkron motora "dön" dersiniz, o döner. Yük bindiğinde hızı düşer. Ama CNC tezgahında veya robot kolda pozisyonun tam olarak <em>345.2 derece</em> olması gerekir.
                                </p>
                                <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px; margin-bottom: 15px;">
                                    <li><strong>Encoder:</strong> Motorun arkasında kaç derece döndüğünü saniyede binlerce kez ölçen optik bir sensör (Encoder) vardır.</li>
                                    <li><strong>Kapalı Çevrim (Closed Loop):</strong> Sürücü (Servo Drive), hedeflenen pozisyon ile encoder'dan gelen gerçek pozisyonu karşılaştırıp anlık hata düzeltmesi yapar.</li>
                                    <li>Sıfır hızda (dururken) bile maksimum tork tutma özelliğine sahiptir.</li>
                                </ul>
                            </div>
                            <div class="info-box blue">
                                <strong>Uygulama Alanları:</strong> CNC Eksenleri (X,Y,Z), Paketleme makinesi bıçakları, 6 Eksenli Robot Kollar, Enjeksiyon makineleri kalıp iticileri.
                            </div>
                        </div>
                    </div>

                    <div id="step" class="tab-content" style="display:none;">
                        <div class="grid-2">
                            <div>
                                <h3 style="color:var(--accent-amber); margin-bottom: 15px;">👣 Adım Adım: Step Motorlar</h3>
                                <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                    Sürekli dönmek yerine, sargılara belirli sırayla akım verilerek (pulse) adım adım dönen motorlardır. Tipik bir step motor 1 turu 200 adıma (her adım 1.8 derece) böler.
                                </p>
                                <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px; margin-bottom: 15px;">
                                    <li><strong>Açık Çevrim (Open Loop):</strong> Genelde arkasında encoder yoktur. "100 adım at" emri verilir, attığı varsayılır. Motor zorlanırsa adım kaçırabilir.</li>
                                    <li>Servolara göre çok daha ucuz ve kurulumu basittir.</li>
                                    <li>Yüksek hızlarda torku çok hızlı düşer (Servo'nun aksine).</li>
                                </ul>
                            </div>
                            <div class="info-box amber">
                                <strong>Uygulama Alanları:</strong> 3D Yazıcılar, kameralar, küçük CNC router'lar, konveyör bant pozisyonlama.
                            </div>
                        </div>
                    </div>

                    <div id="bldc" class="tab-content" style="display:none;">
                        <div class="grid-2">
                            <div>
                                <h3 style="color:var(--accent-green); margin-bottom: 15px;">🔋 Fırçaya Son: BLDC Motorlar</h3>
                                <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 15px;">
                                    Standart DC motorlarda akımı rotora iletmek için kömür (fırça) ve kolektör kullanılır. Bu aşınır, kıvılcım çıkarır ve bakım gerektirir. BLDC (Brushless DC) motorlarda ise rotor <strong>sabit mıknatıstır</strong>, fırça yoktur.
                                </p>
                                <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px; margin-bottom: 15px;">
                                    <li>Akımı Stator (sabit kısım) sargılarına elektronik bir devre (ESC - Electronic Speed Controller) sırayla verir.</li>
                                    <li>Son derece verimli, hafif ve yüksek devirlidirler.</li>
                                </ul>
                            </div>
                            <div class="info-box green">
                                <strong>Uygulama Alanları:</strong> Drone pervaneleri, elektrikli bisikletler (Hub motor), bilgisayar fanları, şarjlı matkaplar.
                            </div>
                        </div>
                    </div>
                </div>
                <style>
                    .tag-hover { padding: 5px; border-radius: 4px; transition: background 0.2s; cursor: help; }
                    .tag-hover:hover { background: rgba(255,255,255,0.3); }
                </style>
            `
        }
    ]
});
