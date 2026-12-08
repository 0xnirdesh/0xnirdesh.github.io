// Matte Neural Console — Interactive AI Portfolio Logic

(function () {
  // 0. Mobile Navigation Drawer
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.innerHTML = open ? '&#10005;' : '&#9776;';
    });
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.innerHTML = '&#9776;';
      });
    });
  }

  // 1. Live Interactive Neural Network Canvas (Mouse + Touch)
  const canvas = document.getElementById('neural-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let nodes = [];
    let pointer = { x: null, y: null };
    let w = 0;
    let h = 0;

    function initCanvas() {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = Array.from({ length: 22 }, (_, i) => ({
        x: (i / 21) * Math.max(w - 36, 40) + 18,
        y: 16 + Math.random() * Math.max(h - 32, 20),
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: i % 5 === 0 ? 3.4 : 2.1,
        hub: i % 5 === 0
      }));
    }

    function updatePointer(clientX, clientY) {
      const r = canvas.getBoundingClientRect();
      pointer.x = clientX - r.left;
      pointer.y = clientY - r.top;
    }

    canvas.addEventListener('mousemove', (e) => updatePointer(e.clientX, e.clientY));
    canvas.addEventListener('mouseleave', () => { pointer.x = null; pointer.y = null; });
    canvas.addEventListener('touchstart', (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    canvas.addEventListener('touchmove', (e) => {
      if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    canvas.addEventListener('touchend', () => { pointer.x = null; pointer.y = null; });

    function animate() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 10 || a.x > w - 10) a.vx *= -1;
        if (a.y < 10 || a.y > h - 10) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 105) {
            const alpha = (1 - dist / 105) * 0.35;
            ctx.strokeStyle = `rgba(217, 160, 102, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.x !== null) {
          const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pd < 115) {
            ctx.strokeStyle = `rgba(241, 243, 245, ${(1 - pd / 115) * 0.45})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      nodes.forEach((n) => {
        ctx.fillStyle = n.hub ? 'rgba(217, 160, 102, 0.92)' : 'rgba(229, 231, 235, 0.48)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(animate);
    }

    initCanvas();
    animate();
    window.addEventListener('resize', initCanvas);
  }

  // 2. Ask Portfolio Assistant
  const assistantKnowledge = {
    ml: 'GridGuardAI: XGBoost trained on 42,372 smart-meter series (100 engineered features). Test metrics @ threshold 0.60 -> ROC-AUC: 0.8094, PR-AUC: 0.4369, Accuracy: 0.91.',
    cv: 'Adaptive Traffic Signal Control (Ongoing): Python + YOLOv8 + OpenCV pipeline analyzing live intersection video feeds to adjust green/red durations dynamically by vehicle density, with automatic emergency ambulance override.',
    gramcare: 'GramCare AI (Ongoing Development): AI-based rural healthcare assistance platform built with Python, Flask, and SQLite to make healthcare-related information and support more accessible to village and underserved communities.',
    cloud: 'Verified Credentials: AWS Certified Solutions Architect – Associate (Apr 2026 – Apr 2029, ID: 1a8d513baf5048e487922bb39d8aca66), AWS Academy Cloud Foundations (20 hrs), IIT Mandi 6-day AI/ML Training, & IEEE UP Leadership Meet 2026.',
    stack: 'Tech Stack: Python, C, C++ (foundational), NumPy, Pandas, Matplotlib, scikit-learn, XGBoost, YOLOv8, OpenCV, Flask, SQL, MySQL, SQLite, Git, GitHub, and AWS.',
    geointel: 'GeoIntel — Delhi Spatial Intelligence System: SQL + Flask + Leaflet map analyzing 508 hospitals, 2,065 bus stops, 253 metro stations, 900 banks, ward demographics (Population, Literacy, AQI, Flood Risk), and nearest facilities.',
    contact: 'Reach Nirdesh Kumar: nirdesh07k@gmail.com | +91 7056077152 | github.com/0xnirdesh | linkedin.com/in/nirdesh-kumar-579217411 | Greater Noida, UP.'
  };

  const assistantOutput = document.getElementById('assistant-output');
  const promptChips = document.querySelectorAll('.prompt-chip');
  const promptInput = document.getElementById('assistant-input');
  const promptForm = document.getElementById('assistant-form');

  function setAssistantReply(text) {
    if (!assistantOutput) return;
    assistantOutput.textContent = text;
  }

  promptChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      promptChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const key = chip.getAttribute('data-topic');
      if (assistantKnowledge[key]) setAssistantReply(assistantKnowledge[key]);
    });
  });

  if (promptForm && promptInput) {
    promptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = promptInput.value.trim().toLowerCase();
      if (!q) return;
      promptChips.forEach((c) => c.classList.remove('active'));
      if (q.includes('traffic') || q.includes('yolo') || q.includes('opencv') || q.includes('ambulance') || q.includes('cv')) {
        setAssistantReply(assistantKnowledge.cv);
      } else if (q.includes('gram') || q.includes('rural') || q.includes('health')) {
        setAssistantReply(assistantKnowledge.gramcare);
      } else if (q.includes('grid') || q.includes('xgb') || q.includes('auc') || q.includes('ml') || q.includes('theft')) {
        setAssistantReply(assistantKnowledge.ml);
      } else if (q.includes('aws') || q.includes('iit') || q.includes('cert') || q.includes('ieee')) {
        setAssistantReply(assistantKnowledge.cloud);
      } else if (q.includes('geo') || q.includes('delhi') || q.includes('map') || q.includes('spatial')) {
        setAssistantReply(assistantKnowledge.geointel);
      } else if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('linkedin') || q.includes('hire')) {
        setAssistantReply(assistantKnowledge.contact);
      } else {
        setAssistantReply(assistantKnowledge.stack);
      }
      promptInput.value = '';
    });
  }

  // 3. Interactive AI Model Showcase Tabs & Simulations
  const labStage = document.getElementById('lab-stage');
  const labTabs = document.querySelectorAll('.lab-tab');
  let activeLab = 'cv';
  let trafficMode = 'normal';
  let meterSample = 'theft';
  let geoRadius = '5.0 km';
  let gramView = 'overview';

  function renderLab() {
    if (!labStage) return;

    if (activeLab === 'cv') {
      const isAmb = trafficMode === 'ambulance';
      labStage.innerHTML = `
        <div class="lab-toolbar">
          <span style="color:var(--muted)">Intersection Feed Simulator (Ongoing • Python + YOLOv8 + OpenCV)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm ${!isAmb ? 'btn-accent' : 'btn-outline'}" data-traffic="normal">Dense Lane</button>
            <button class="btn btn-sm ${isAmb ? 'btn-accent' : 'btn-outline'}" style="${isAmb ? 'background:var(--danger);color:#111215;' : ''}" data-traffic="ambulance">+ Ambulance Override</button>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;" class="mono">
          <span>CAM_04 • INTERSECTION_NORTH • 30 FPS</span>
          <span style="color:${isAmb ? 'var(--danger)' : 'var(--sage)'};font-weight:700;">
            ${isAmb ? 'EMERGENCY PRIORITY OVERRIDE' : 'ADAPTIVE TIMING ACTIVE'}
          </span>
        </div>

        <!-- Simulated Camera Frame with Live YOLOv8 Detections -->
        <div class="sim-viewport">
          <svg viewBox="0 0 640 165" role="img" aria-label="YOLOv8 traffic detection frame">
            <!-- Road surface & lane markings -->
            <rect x="0" y="0" width="640" height="165" fill="#121418" />
            <rect x="0" y="24" width="640" height="118" fill="#181b21" />
            <line x1="0" y1="63" x2="640" y2="63" stroke="#2d323d" stroke-width="2" stroke-dasharray="14 10" />
            <line x1="0" y1="103" x2="640" y2="103" stroke="#2d323d" stroke-width="2" stroke-dasharray="14 10" />
            <!-- Stop line -->
            <line x1="538" y1="24" x2="538" y2="142" stroke="#9ca3af" stroke-width="3" stroke-opacity="0.45" />

            <!-- Car detection -->
            <g>
              <rect x="48" y="32" width="112" height="24" rx="4" fill="#232833" stroke="#d9a066" stroke-width="1.5" stroke-dasharray="4 3" />
              <rect x="48" y="16" width="68" height="15" rx="3" fill="#d9a066" />
              <text x="53" y="27" fill="#111215" font-size="10" font-family="monospace" font-weight="700">car 0.94</text>
            </g>

            <!-- Bus detection -->
            <g>
              <rect x="210" y="70" width="150" height="26" rx="4" fill="#232833" stroke="#d9a066" stroke-width="1.5" stroke-dasharray="4 3" />
              <rect x="210" y="54" width="68" height="15" rx="3" fill="#d9a066" />
              <text x="215" y="65" fill="#111215" font-size="10" font-family="monospace" font-weight="700">bus 0.89</text>
            </g>

            <!-- Lane 3: Ambulance or Motorcycle -->
            ${isAmb ? `
              <g>
                <rect x="330" y="110" width="164" height="26" rx="4" fill="rgba(223,122,122,0.18)" stroke="#df7a7a" stroke-width="2" />
                <rect x="330" y="94" width="112" height="15" rx="3" fill="#df7a7a" />
                <text x="335" y="105" fill="#111215" font-size="10" font-family="monospace" font-weight="700">AMBULANCE 0.97</text>
              </g>
            ` : `
              <g>
                <rect x="395" y="112" width="90" height="22" rx="4" fill="#232833" stroke="#d9a066" stroke-width="1.5" stroke-dasharray="4 3" />
                <rect x="395" y="96" width="96" height="15" rx="3" fill="#d9a066" />
                <text x="400" y="107" fill="#111215" font-size="10" font-family="monospace" font-weight="700">moto 0.91</text>
              </g>
            `}

            <!-- Signal Controller Unit -->
            <rect x="562" y="34" width="54" height="96" rx="8" fill="#111215" stroke="#2a2e37" stroke-width="1.5" />
            <circle cx="589" cy="56" r="10" fill="${isAmb ? '#2a2e37' : '#2a2e37'}" />
            <circle cx="589" cy="82" r="10" fill="#2a2e37" />
            <circle cx="589" cy="108" r="10" fill="${isAmb ? '#df7a7a' : '#7fb095'}" />
            <text x="589" y="148" text-anchor="middle" fill="${isAmb ? '#df7a7a' : '#7fb095'}" font-size="10" font-family="monospace" font-weight="700">
              ${isAmb ? 'OVERRIDE' : 'GREEN'}
            </text>
          </svg>
        </div>

        <div class="bbox-grid">
          <div class="bbox-card">
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--accent)">car</span><span>0.94</span></div>
            <div style="color:var(--muted);margin-top:4px;">bbox [48, 32]</div>
          </div>
          <div class="bbox-card">
            <div style="display:flex;justify-content:space-between;"><span style="color:var(--accent)">bus</span><span>0.89</span></div>
            <div style="color:var(--muted);margin-top:4px;">bbox [210, 70]</div>
          </div>
          ${isAmb ? `
            <div class="bbox-card emergency">
              <div style="display:flex;justify-content:space-between;font-weight:700;"><span>AMBULANCE</span><span>0.97</span></div>
              <div style="margin-top:4px;">OVERRIDE_TRIGGER=1</div>
            </div>
          ` : `
            <div class="bbox-card">
              <div style="display:flex;justify-content:space-between;"><span style="color:var(--accent)">motorcycle</span><span>0.91</span></div>
              <div style="color:var(--muted);margin-top:4px;">bbox [395, 112]</div>
            </div>
          `}
        </div>

        <div class="metrics-3">
          <div class="metric-box">
            <div class="lbl">Vehicle Density</div>
            <div class="val">${isAmb ? 'High + Emergency' : '18 vehicles / lane'}</div>
          </div>
          <div class="metric-box">
            <div class="lbl">Signal Decision</div>
            <div class="val" style="color:${isAmb ? 'var(--danger)' : 'var(--sage)'};">${isAmb ? 'GREEN OVERRIDE' : 'GREEN (EXTENDED)'}</div>
          </div>
          <div class="metric-box">
            <div class="lbl">Cycle Allocation</div>
            <div class="val">${isAmb ? 'Immediate Clear' : '45s (Base 25s)'}</div>
          </div>
        </div>

        <div class="metric-box" style="color:var(--muted);line-height:1.5;">
          Pipeline: OpenCV Frame Capture &rarr; YOLOv8 Object Detection &rarr; ${isAmb ? 'Emergency Vehicle Priority Interrupt' : 'Density-Weighted Red/Green Timer'}.
        </div>
      `;

      labStage.querySelectorAll('[data-traffic]').forEach((btn) => {
        btn.addEventListener('click', () => {
          trafficMode = btn.getAttribute('data-traffic');
          renderLab();
        });
      });
    } else if (activeLab === 'ml') {
      const isTheft = meterSample === 'theft';
      const curvePoints = isTheft
        ? '18,36 72,34 126,38 180,32 234,35 288,82 342,88 396,86 450,90 504,84 558,89 612,86'
        : '18,48 72,42 126,46 180,40 234,44 288,39 342,45 396,41 450,43 504,38 558,42 612,40';

      labStage.innerHTML = `
        <div class="lab-toolbar">
          <span style="color:var(--muted)">Smart-Meter Anomaly Explorer (XGBoost • 100 Engineered Features)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm ${isTheft ? 'btn-accent' : 'btn-outline'}" style="${isTheft ? 'background:var(--danger);color:#111215;' : ''}" data-meter="theft">Flagged Meter #412</button>
            <button class="btn btn-sm ${!isTheft ? 'btn-accent' : 'btn-outline'}" data-meter="normal">Normal Meter #104</button>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;" class="mono">
          <span>${isTheft ? 'METER_ID #412 • SUSPICIOUS CONSUMPTION DROP' : 'METER_ID #104 • NORMAL BASELINE'}</span>
          <span style="color:${isTheft ? 'var(--danger)' : 'var(--sage)'};font-weight:700;">
            ${isTheft ? 'P(Theft) = 0.87 (Thresh 0.60)' : 'P(Theft) = 0.08 (Normal)'}
          </span>
        </div>

        <!-- Consumption Series Visualization -->
        <div class="sim-viewport">
          <svg viewBox="0 0 640 110" role="img" aria-label="Smart meter consumption curve">
            <line x1="18" y1="22" x2="622" y2="22" stroke="#242832" stroke-width="1" />
            <line x1="18" y1="56" x2="622" y2="56" stroke="#242832" stroke-width="1" stroke-dasharray="4 4" />
            <line x1="18" y1="90" x2="622" y2="90" stroke="#242832" stroke-width="1" />
            <polyline fill="none" stroke="${isTheft ? '#df7a7a' : '#7fb095'}" stroke-width="2.5" points="${curvePoints}" />
            <text x="20" y="16" fill="#9ca3af" font-size="10" font-family="monospace">kWh Normalized Consumption Window (1033-day series)</text>
            <text x="618" y="16" text-anchor="end" fill="${isTheft ? '#df7a7a' : '#7fb095'}" font-size="10" font-family="monospace">
              ${isTheft ? 'Anomaly: Sudden Drop Detected' : 'Status: Consistent Profile'}
            </text>
          </svg>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;padding:2px 0;">
          <div class="bar-row">
            <span style="color:var(--muted)">raw_slope</span>
            <div class="bar-track"><div class="bar-fill" style="width:${isTheft ? '88%' : '22%'};background:${isTheft ? 'var(--danger)' : 'var(--sage)'};"></div></div>
            <span style="text-align:right;">${isTheft ? '-0.64' : '+0.04'}</span>
          </div>
          <div class="bar-row">
            <span style="color:var(--muted)">raw_std</span>
            <div class="bar-track"><div class="bar-fill" style="width:${isTheft ? '76%' : '30%'};background:${isTheft ? 'var(--danger)' : 'var(--sage)'};"></div></div>
            <span style="text-align:right;">${isTheft ? '0.038' : '0.011'}</span>
          </div>
          <div class="bar-row">
            <span style="color:var(--muted)">norm_autocorr</span>
            <div class="bar-track"><div class="bar-fill" style="width:${isTheft ? '72%' : '18%'};background:${isTheft ? 'var(--danger)' : 'var(--sage)'};"></div></div>
            <span style="text-align:right;">${isTheft ? 'Break' : 'Stable'}</span>
          </div>
          <div class="bar-row">
            <span style="color:var(--muted)">zero_streak</span>
            <div class="bar-track"><div class="bar-fill" style="width:${isTheft ? '65%' : '10%'};background:${isTheft ? 'var(--accent)' : 'var(--sage)'};"></div></div>
            <span style="text-align:right;">${isTheft ? '14 days' : '0 days'}</span>
          </div>
        </div>

        <div class="cm-grid">
          <div class="metric-box"><div class="lbl">Test ROC-AUC</div><div class="val" style="color:var(--accent);">0.8094</div></div>
          <div class="metric-box"><div class="lbl">Test Accuracy</div><div class="val">91% (n=6,358)</div></div>
          <div class="metric-box"><div class="lbl">Confusion Matrix</div><div class="val">TN 5531 / TP 229</div></div>
          <div class="metric-box"><div class="lbl">Batch Latency</div><div class="val">0.19s / 500</div></div>
        </div>

        <div class="metric-box" style="color:var(--muted);line-height:1.5;">
          Split: Train 29,659 / Val 6,355 / Test 6,358 &bull; Class Balance: 38,757 Normal / 3,615 Theft &bull; PR-AUC: 0.4369
        </div>
      `;

      labStage.querySelectorAll('[data-meter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          meterSample = btn.getAttribute('data-meter');
          renderLab();
        });
      });
    } else if (activeLab === 'geo') {
      const radii = ['500m', '1.0 km', '2.0 km', '5.0 km', '10.0 km'];
      const multiplier = geoRadius === '500m' ? 1 : geoRadius === '1.0 km' ? 2 : geoRadius === '2.0 km' ? 4 : geoRadius === '5.0 km' ? 8 : 14;
      const ringRadius = geoRadius === '500m' ? 24 : geoRadius === '1.0 km' ? 38 : geoRadius === '2.0 km' ? 52 : geoRadius === '5.0 km' ? 66 : 78;

      labStage.innerHTML = `
        <div class="lab-toolbar">
          <span style="color:var(--muted)">GeoIntel — Delhi Spatial Query Console (SQL + Flask + Leaflet)</span>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${radii.map((r) => `<button class="btn btn-sm ${geoRadius === r ? 'btn-accent' : 'btn-outline'}" data-radius="${r}">${r}</button>`).join('')}
          </div>
        </div>

        <div class="metric-box">
          <div style="color:var(--accent);word-break:break-word;" class="mono">SELECT ward_name, population, literacy, avg_aqi, flood_risk FROM wards WHERE ward_no = 88;</div>
          <div style="color:var(--muted);margin-top:4px;">Ward No. 88: QASABPURA &bull; Active Search Radius: ${geoRadius}</div>
        </div>

        <!-- Spatial Radar & Proximity Visual -->
        <div class="sim-viewport">
          <svg viewBox="0 0 640 165" role="img" aria-label="Ward spatial proximity radar">
            <rect x="0" y="0" width="640" height="165" fill="#121418" />
            <!-- Left: Concentric Radius Radar -->
            <g transform="translate(115, 82)">
              <circle r="76" fill="none" stroke="#242832" stroke-width="1" />
              <circle r="52" fill="none" stroke="#242832" stroke-width="1" />
              <circle r="26" fill="none" stroke="#242832" stroke-width="1" />
              <circle r="${ringRadius}" fill="rgba(217,160,102,0.10)" stroke="#d9a066" stroke-width="1.5" stroke-dasharray="4 3" />
              <circle r="5" fill="#d9a066" />
              <circle cx="18" cy="-12" r="4" fill="#7fb095" />
              <circle cx="-26" cy="18" r="4" fill="#7fb095" />
              <circle cx="34" cy="22" r="4" fill="#df7a7a" />
              <text x="0" y="68" text-anchor="middle" fill="#9ca3af" font-size="10" font-family="monospace">Radius ${geoRadius}</text>
            </g>
            <!-- Right: Proximity Breakdown -->
            <g transform="translate(230, 26)" font-family="monospace" font-size="11">
              <text x="0" y="0" fill="#d9a066" font-weight="700">NEAREST ESSENTIAL FACILITIES (WARD 88)</text>
              <text x="0" y="28" fill="#f1f3f5">Bus Stop  • Unnamed Stop</text>
              <text x="385" y="28" text-anchor="end" fill="#7fb095">264.2m</text>
              <rect x="0" y="34" width="385" height="5" rx="2.5" fill="#242832" />
              <rect x="0" y="34" width="96" height="5" rx="2.5" fill="#7fb095" />

              <text x="0" y="58" fill="#f1f3f5">Bank      • Indraprastha Sehkari</text>
              <text x="385" y="58" text-anchor="end" fill="#d9a066">515.4m</text>
              <rect x="0" y="64" width="385" height="5" rx="2.5" fill="#242832" />
              <rect x="0" y="64" width="165" height="5" rx="2.5" fill="#d9a066" />

              <text x="0" y="88" fill="#f1f3f5">Hospital  • Sunder Lal Jain Eye</text>
              <text x="385" y="88" text-anchor="end" fill="#d9a066">593.8m</text>
              <rect x="0" y="94" width="385" height="5" rx="2.5" fill="#242832" />
              <rect x="0" y="94" width="195" height="5" rx="2.5" fill="#d9a066" />

              <text x="0" y="118" fill="#f1f3f5">Fire Stn  • Unnamed Station</text>
              <text x="385" y="118" text-anchor="end" fill="#df7a7a">1051.0m</text>
              <rect x="0" y="124" width="385" height="5" rx="2.5" fill="#242832" />
              <rect x="0" y="124" width="315" height="5" rx="2.5" fill="#df7a7a" />
            </g>
          </svg>
        </div>

        <div class="metrics-3">
          <div class="metric-box"><div class="lbl">Population</div><div class="val">39,082</div></div>
          <div class="metric-box"><div class="lbl">Literacy Rate</div><div class="val">87.23%</div></div>
          <div class="metric-box"><div class="lbl">Avg AQI / Flood</div><div class="val">150 &bull; None</div></div>
        </div>

        <div class="metric-box" style="color:var(--muted);line-height:1.5;">
          Active Zone Summary (${geoRadius}): ~${Math.min(508, multiplier * 6)} hospitals &amp; regional transit nodes indexed across Delhi layers.
        </div>
      `;

      labStage.querySelectorAll('[data-radius]').forEach((btn) => {
        btn.addEventListener('click', () => {
          geoRadius = btn.getAttribute('data-radius');
          renderLab();
        });
      });
    } else {
      const isOverview = gramView === 'overview';
      labStage.innerHTML = `
        <div class="lab-toolbar">
          <span style="color:var(--muted)">GramCare AI — Rural Healthcare Assistance (Ongoing • Python + Flask + SQLite)</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn btn-sm ${isOverview ? 'btn-accent' : 'btn-outline'}" data-gram="overview">Overview &amp; Problem</button>
            <button class="btn btn-sm ${!isOverview ? 'btn-accent' : 'btn-outline'}" data-gram="roadmap">Objectives &amp; Roadmap</button>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;" class="mono">
          <span>DOMAIN // HEALTHCARE TECHNOLOGY</span>
          <span style="color:var(--sage);font-weight:700;">ONGOING DEVELOPMENT</span>
        </div>

        <!-- Clean Healthcare System Architecture Flow -->
        <div class="sim-viewport">
          <svg viewBox="0 0 640 92" role="img" aria-label="GramCare AI platform flow">
            <rect x="0" y="0" width="640" height="92" fill="#121418" />
            <rect x="16" y="18" width="170" height="56" rx="8" fill="#181a1f" stroke="#2a2e37" />
            <text x="101" y="42" text-anchor="middle" fill="#7fb095" font-size="11" font-family="monospace" font-weight="700">RURAL RESIDENT</text>
            <text x="101" y="59" text-anchor="middle" fill="#9ca3af" font-size="10" font-family="monospace">Village Community Access</text>

            <line x1="186" y1="46" x2="230" y2="46" stroke="#7fb095" stroke-width="1.5" stroke-dasharray="4 3" />

            <rect x="230" y="18" width="180" height="56" rx="8" fill="#181a1f" stroke="#7fb095" stroke-width="1.5" />
            <text x="320" y="42" text-anchor="middle" fill="#f1f3f5" font-size="11" font-family="monospace" font-weight="700">GRAMCARE AI CORE</text>
            <text x="320" y="59" text-anchor="middle" fill="#9ca3af" font-size="10" font-family="monospace">Python • Flask • SQLite</text>

            <line x1="410" y1="46" x2="454" y2="46" stroke="#7fb095" stroke-width="1.5" stroke-dasharray="4 3" />

            <rect x="454" y="18" width="170" height="56" rx="8" fill="#181a1f" stroke="#2a2e37" />
            <text x="539" y="42" text-anchor="middle" fill="#7fb095" font-size="11" font-family="monospace" font-weight="700">HEALTH SUPPORT</text>
            <text x="539" y="59" text-anchor="middle" fill="#9ca3af" font-size="10" font-family="monospace">Clear Info &amp; Guidance</text>
          </svg>
        </div>

        ${isOverview ? `
          <div class="metric-box" style="line-height:1.6;">
            <div class="lbl" style="color:var(--sage);">PROJECT OVERVIEW</div>
            <div style="margin-top:4px;">Designed to make healthcare-related information and assistance more accessible to people living in villages and underserved communities.</div>
          </div>
          <div class="metric-box" style="line-height:1.6;">
            <div class="lbl" style="color:var(--sage);">PROBLEM STATEMENT</div>
            <div style="margin-top:4px;color:var(--muted);">Rural communities often face barriers in accessing clear, timely healthcare information and structured support through simple digital channels.</div>
          </div>
        ` : `
          <div class="metric-box" style="line-height:1.65;">
            <div class="lbl" style="color:var(--sage);">CORE OBJECTIVES</div>
            <div style="margin-top:4px;color:var(--muted);">
              1. Improve access to healthcare-related information &bull; 2. Make assistance accessible to rural communities &bull; 3. Build a simple, user-friendly platform &bull; 4. Explore AI to simplify healthcare info &amp; support.
            </div>
          </div>
          <div class="metric-box" style="line-height:1.6;">
            <div class="lbl" style="color:var(--sage);">DEVELOPMENT ROADMAP</div>
            <div style="margin-top:4px;color:var(--muted);">
              Phase 1 (Ongoing): Flask &amp; SQLite base &bull; Phase 2 (Planned): Village-accessible workflows &bull; Phase 3 (Exploratory): AI info simplification (pending validation).
            </div>
          </div>
        `}

        <div class="metrics-3">
          <div class="metric-box"><div class="lbl">Confirmed Stack</div><div class="val">Python &bull; Flask &bull; SQLite</div></div>
          <div class="metric-box"><div class="lbl">Target Audience</div><div class="val">Rural Communities</div></div>
          <div class="metric-box"><div class="lbl">Media / Demo</div><div class="val" style="color:var(--muted);">Reserved Slot</div></div>
        </div>
      `;

      labStage.querySelectorAll('[data-gram]').forEach((btn) => {
        btn.addEventListener('click', () => {
          gramView = btn.getAttribute('data-gram');
          renderLab();
        });
      });
    }
  }

  labTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      labTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeLab = tab.getAttribute('data-lab');
      renderLab();
    });
  });

  renderLab();

  // 4. GridGuard Screenshot Switcher
  const ggImg = document.getElementById('gridguard-img');
  const ggMediaBtns = document.querySelectorAll('[data-gg-src]');
  ggMediaBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      ggMediaBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (ggImg) {
        ggImg.src = btn.getAttribute('data-gg-src');
        ggImg.setAttribute('data-modal-src', btn.getAttribute('data-gg-src'));
        ggImg.setAttribute('data-modal-title', btn.getAttribute('data-gg-title'));
      }
    });
  });

  // 5. Lightbox Modal for Project Screenshots & Certificates
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalClose = document.getElementById('modal-close');

  function openModal(src, title) {
    if (!modal || !modalImg || !modalTitle) return;
    modalImg.src = src;
    modalTitle.textContent = title || 'Preview';
    modal.classList.add('open');
  }

  function closeModal() {
    if (modal) modal.classList.remove('open');
  }

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-modal-src') || el.getAttribute('src');
      const title = el.getAttribute('data-modal-title') || el.getAttribute('alt') || 'Preview';
      if (src) openModal(src, title);
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();
