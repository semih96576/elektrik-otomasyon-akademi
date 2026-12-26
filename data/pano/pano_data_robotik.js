/**
 * EK MODÜL: Endüstriyel Robotik
 */

PanoApp.modules.push({
    category: "6. Robotik ve İleri Otomasyon",
    pages: [
        {
            id: "robot_kol_kinematik",
            icon: "🦾",
            badge: "Robotik",
            title: "Endüstriyel Robot Kol (Kinematik)",
            description: "Bir robot kol hedefine nasıl ulaşır? Eksenler, eklemler ve Forward/Inverse Kinematik mantığı.",
            content: `
                <div class="grid-2">
                    <div class="card">
                        <div class="card-title">📐 Kinematik Nedir?</div>
                        <p style="color:var(--text-muted); line-height: 1.6; margin-bottom: 10px;">
                            Robot kollar sadece bir sürü servo motordan ibarettir. Uç işlevcisinin (Örn: Kaynak pensesi) havada X, Y, Z koordinatlarına gitmesini sağlamak için her bir motorun kaç derece döneceğini hesaplamaya <strong>Kinematik</strong> denir.
                        </p>
                        <ul style="color:var(--text-muted); line-height: 1.6; padding-left: 20px;">
                            <li><strong>Forward Kinematik:</strong> Motor açılarını biliyorsunuz, "Acaba uç noktası nereye gitti?" sorusunun cevabıdır.</li>
                            <li><strong>Inverse (Ters) Kinematik:</strong> Uç noktanın gitmesi gereken X, Y, Z hedefini biliyorsunuz, "Bu hedefe gitmek için HANGİ motoru kaç derece çevirmeliyim?" sorusunun karmaşık matematiğidir.</li>
                        </ul>
                    </div>

                    <div class="card">
                        <div class="card-title">🦾 Robot Kol Simülasyonu</div>
                        <div class="simulator-panel" style="background:#000; border:1px solid #334155; padding:20px; display:flex; flex-direction:column; align-items:center;">
                            
                            <div style="width: 100%; height: 200px; background: #0f172a; position: relative; border-bottom: 4px solid #475569; overflow: hidden; border-radius: 8px 8px 0 0;">
                                <!-- Robot Base -->
                                <div style="position: absolute; bottom: 0; left: 150px; width: 40px; height: 20px; background: #64748b; border-radius: 4px 4px 0 0;"></div>
                                
                                <!-- Link 1 -->
                                <div id="sim-robot-link1" style="position: absolute; bottom: 10px; left: 170px; width: 6px; height: 80px; background: #f59e0b; transform-origin: bottom center; transform: rotate(30deg); transition: transform 0.5s;">
                                    <!-- Joint 1 -->
                                    <div style="position: absolute; bottom: -5px; left: -5px; width: 16px; height: 16px; border-radius: 50%; background: #3b82f6;"></div>
                                    
                                    <!-- Link 2 -->
                                    <div id="sim-robot-link2" style="position: absolute; top: 0; left: 0; width: 6px; height: 70px; background: #10b981; transform-origin: top center; transform: rotate(-60deg); transition: transform 0.5s;">
                                        <!-- Joint 2 -->
                                        <div style="position: absolute; top: -5px; left: -5px; width: 16px; height: 16px; border-radius: 50%; background: #ef4444;"></div>
                                        
                                        <!-- Tool (End Effector) -->
                                        <div style="position: absolute; bottom: -8px; left: -4px; width: 14px; height: 14px; background: #fff; border-radius: 2px;"></div>
                                    </div>
                                </div>
                            </div>
                            
                            <div style="width:100%; margin-top:15px;">
                                <div style="color:#94a3b8; font-size:0.8rem; margin-bottom:5px;">Eksen 1 (Omuz): <span id="val-j1">30</span>°</div>
                                <input type="range" id="slider-j1" min="-90" max="90" value="30" style="width:100%;" oninput="RobotSim.update()">
                                
                                <div style="color:#94a3b8; font-size:0.8rem; margin-top:10px; margin-bottom:5px;">Eksen 2 (Dirsek): <span id="val-j2">-60</span>°</div>
                                <input type="range" id="slider-j2" min="-150" max="150" value="-60" style="width:100%;" oninput="RobotSim.update()">
                            </div>
                        </div>
                    </div>
                </div>
            `,
            onLoad: function() {
                window.RobotSim = {
                    update() {
                        const j1 = document.getElementById('slider-j1').value;
                        const j2 = document.getElementById('slider-j2').value;
                        
                        document.getElementById('val-j1').innerText = j1;
                        document.getElementById('val-j2').innerText = j2;
                        
                        document.getElementById('sim-robot-link1').style.transform = `rotate(${j1}deg)`;
                        document.getElementById('sim-robot-link2').style.transform = `rotate(${j2}deg)`;
                    }
                }
            }
        }
    ]
});
