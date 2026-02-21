/* ═══════════════════════════════════════════════════
   AYSAM BSC Simulator — Logic & Data
   ═══════════════════════════════════════════════════ */

const COLORS = {
    financial: { main: '#10b981', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)' },
    clients: { main: '#3b82f6', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.25)' },
    processes: { main: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
    learning: { main: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.25)' },
};

// ——— DATA: Source Systems ———
const SYSTEMS = [
    { id: 'jdedwards', icon: '📊', name: 'JDEdwards', desc: 'Contable / Inventario', cat: 'Financiero', color: COLORS.financial },
    { id: 'manantial', icon: '💧', name: 'Manantial', desc: 'Catastro / Usuarios', cat: 'Comercial', color: COLORS.clients },
    { id: 'sigere', icon: '📈', name: 'SIGERE', desc: 'Gestión de Reclamos', cat: 'Operativo', color: COLORS.processes },
    { id: 'scada', icon: '🏭', name: 'SCADA', desc: 'Telemetría / Automatismo', cat: 'Operativo', color: COLORS.processes },
    { id: 'geomap', icon: '🗺️', name: 'GeOMap', desc: 'GIS / Infraestructura', cat: 'Operativo', color: COLORS.processes },
    { id: 'orion', icon: '🎯', name: 'ORION', desc: 'Gestión de Campo', cat: 'Operativo', color: COLORS.processes },
    { id: 'acuario', icon: '🐟', name: 'Acuario', desc: 'Calidad de Agua', cat: 'Operativo', color: COLORS.processes },
    { id: 'iot', icon: '📡', name: 'IOT Sensors', desc: 'Sensores Remotos', cat: 'Operativo', color: COLORS.processes },
    { id: 'i2o', icon: '🌊', name: 'I2O Water', desc: 'Optimización de Presión', cat: 'Operativo', color: COLORS.processes },
    { id: 'diamante', icon: '💎', name: 'Diamante', desc: 'Recursos Humanos', cat: 'Institucional', color: COLORS.learning },
    { id: 'gv', icon: '🚗', name: 'GV', desc: 'Gestión de Flota / Logística', cat: 'Operativo', color: COLORS.processes },
    { id: 'app', icon: '📱', name: 'App Usuarios', desc: 'Autogestión Cliente', cat: 'Comercial', color: COLORS.clients },
    { id: 'gv_combus', icon: '⛽', name: 'GV Combustible', desc: 'Control de Insumos', cat: 'Financiero', color: COLORS.financial },
    { id: 'horcones', icon: '⛰️', name: 'Horcones', desc: 'Capacitación Interna', cat: 'Institucional', color: COLORS.learning },
    { id: 'sitrack', icon: '🛰️', name: 'Sitrack', desc: 'GPS en Tiempo Real', cat: 'Operativo', color: COLORS.processes },
    { id: 'apex', icon: '🚀', name: 'APEX Apps', desc: 'Desarrollos Low-Code', cat: 'Innovación', color: COLORS.learning },
    { id: 'telefonia', icon: '📞', name: 'Telefonía IP', desc: 'Atención al Cliente', cat: 'Comercial', color: COLORS.clients }
];

// ——— DATA: Balanced Scorecard ———
const PERSPECTIVES = [
    {
        id: 'financial', name: 'Financiera', icon: '💰',
        color: 'var(--c-financial)', bg: 'var(--c-financial-bg)', border: 'var(--c-financial-border)',
        glow: 'rgba(16,185,129,0.15)',
        strategic: 'Garantizar la sostenibilidad económica y maximizar la eficiencia en el uso de los recursos.',
        kpis: [
            {
                objective: 'Asegurar la sostenibilidad financiera del servicio',
                indicator: 'Coeficiente de Cobertura de Costos Operacionales (Ingresos / Gastos)',
                value: '1.12', unit: 'ratio', gaugePercent: 78, target: 'Meta: ≥ 1.15',
                initiative: 'Optimizar la estructura de costos operativos mediante la integración de datos de JDEdwards y Manantial en tiempo real.',
                systems: ['jdedwards', 'manantial', 'gv_combus']
            },
            {
                objective: 'Incrementar la recaudación genuina',
                indicator: '% de Eficiencia de Recaudación (Recaudado / Facturado)',
                value: '84%', unit: '', gaugePercent: 84, target: 'Meta: 90%',
                initiative: 'Implementar modelos predictivos sobre el comportamiento de pago combinando datos comerciales de Manantial y Call Center.',
                systems: ['manantial', 'telefonia', 'app']
            },
            {
                objective: 'Reducir pérdidas por mantenimiento reactivo',
                indicator: 'Ratio de Inversión Preventiva vs Correctiva',
                value: '0.45', unit: 'ratio', gaugePercent: 45, target: 'Meta: ≥ 0.8',
                initiative: 'Centralizar el historial de costos de mantenimiento del SIGERE y cruzarlo con el inventario de JDEdwards.',
                systems: ['jdedwards', 'sigere', 'orion']
            }
        ]
    },
    {
        id: 'clients', name: 'Clientes / Comunidad', icon: '🤝',
        color: 'var(--c-clients)', bg: 'var(--c-clients-bg)', border: 'var(--c-clients-border)',
        glow: 'rgba(59,130,246,0.15)',
        strategic: 'Lograr la excelencia en el servicio y la satisfacción del usuario mendocino.',
        kpis: [
            {
                objective: 'Mejorar la experiencia de atención al cliente',
                indicator: 'Índice de Satisfacción del Usuario (NPS)',
                value: '6.2', unit: 'pts', gaugePercent: 62, target: 'Meta: 8.5',
                initiative: 'Unificar los canales de contacto (App, Teléfono, Web) en un Single Source of Truth para seguimiento rápido.',
                systems: ['app', 'telefonia', 'manantial']
            },
            {
                objective: 'Garantizar la continuidad del servicio',
                indicator: 'Tiempo Promedio de Interrupción del Servicio (TIS)',
                value: '4.5', unit: 'hs', gaugePercent: 55, target: 'Meta: < 3 hs',
                initiative: 'Utilizar datos de presión y caudal de SCADA para detectar cortes antes que el usuario genere el reclamo.',
                systems: ['scada', 'iot', 'sigere']
            },
            {
                objective: 'Reducir el tiempo de respuesta a reclamos',
                indicator: '% de Reclamos Resueltos en Término (< 48hs)',
                value: '72%', unit: '', gaugePercent: 72, target: 'Meta: 85%',
                initiative: 'Optimizar las rutas de las cuadrillas integrando ORION con el GPS de Sitrack y el GIS (GeOMap).',
                systems: ['orion', 'sitrack', 'geomap']
            }
        ]
    },
    {
        id: 'processes', name: 'Procesos Internos', icon: '⚙️',
        color: 'var(--c-processes)', bg: 'var(--c-processes-bg)', border: 'var(--c-processes-border)',
        glow: 'rgba(245,158,11,0.15)',
        strategic: 'Optimizar la operación mediante tecnología, datos y eficiencia hídrica.',
        kpis: [
            {
                objective: 'Reducir el Agua No Contabilizada (ANC)',
                indicator: '% de Pérdidas de Agua en Red',
                value: '38%', unit: '', gaugePercent: 62, target: 'Meta: < 25%',
                initiative: 'Integrar balances hídricos comparando macro-medición (SCADA) con micro-medición (IoT) y usuarios.',
                systems: ['scada', 'iot', 'acuario']
            },
            {
                objective: 'Mejorar la eficiencia de mantenimiento de flota',
                indicator: 'Consumo promedio de combustible por KM recorrido',
                value: '12.5', unit: 'L/100km', gaugePercent: 70, target: 'Meta: 11.0',
                initiative: 'Monitorear comportamientos de conducción y uso de flota mediante GV y Sitrack.',
                systems: ['gv', 'gv_combus', 'sitrack']
            },
            {
                objective: 'Lograr la automatización de activos críticos',
                indicator: '% de Estaciones con Tele-control Operativo',
                value: '54%', unit: '', gaugePercent: 54, target: 'Meta: 80%',
                initiative: 'Expandir la red de sensores IOT e integrarlos al DW para gestión remota centralizada.',
                systems: ['scada', 'iot', 'i2o']
            }
        ]
    },
    {
        id: 'learning', name: 'Aprendizaje y Crecimiento', icon: '💡',
        color: 'var(--c-learning)', bg: 'var(--c-learning-bg)', border: 'var(--c-learning-border)',
        glow: 'rgba(139,92,246,0.15)',
        strategic: 'Fomentar la innovación, el desarrollo del talento y la cultura basada en datos.',
        kpis: [
            {
                objective: 'Impulsar la agilidad en el desarrollo de soluciones',
                indicator: 'Cantidad de Micro-soluciones desplegadas en APEX',
                value: '14', unit: 'apps', gaugePercent: 70, target: 'Meta: 20 anual',
                initiative: 'Capacitar a los equipos en el uso de Oracle APEX para digitalizar procesos manuales rápidamente.',
                systems: ['apex', 'horcones']
            },
            {
                objective: 'Mejorar la calidad y gobernanza de los datos',
                indicator: '% de Datos de Activos Validados en GIS/DW',
                value: '81%', unit: '', gaugePercent: 81, target: 'Meta: 95%',
                initiative: 'Implementar procesos de limpieza (Data Cleaning) automatizados en el ETL del Data Warehouse.',
                systems: ['geomap', 'sigere', 'manantial']
            },
            {
                objective: 'Mejorar competencias tecnológicas y capacidad de cambio',
                indicator: 'Horas de Capacitación por Empleado en Sistemas Críticos',
                value: '24', unit: 'hrs/emp', gaugePercent: 60, target: 'Meta: ≥ 40 hrs/emp',
                initiative: 'Desarrollar programas de formación continua en APEX, SCADA/IOT y Gestión de Datos.',
                systems: ['horcones', 'gv', 'diamante']
            }
        ]
    }
];

// ——— DATA: Management Command Center ———
const MANAGEMENT_KPIS = [
    {
        id: 'claim_rate', name: 'Tasa de Reclamos por Zona', indicator: 'Reclamos / 1000 Clientes por Distrito',
        value: '14.2', unit: 'reclamos', trend: 'down', gaugePercent: 82,
        systems: ['manantial', 'orion', 'geomap']
    },
    {
        id: 'field_closure', name: 'Efectividad del Cierre en Campo', indicator: '% Reclamos Resueltos en Primera Visita',
        value: '78%', unit: '', trend: 'up', gaugePercent: 78,
        systems: ['app', 'sigere', 'diamante']
    },
    {
        id: 'logistic_performance', name: 'Desempeño Logístico', indicator: 'Uso de Zonificación / Optimización de Rutas',
        value: '91%', unit: '', trend: 'up', gaugePercent: 91,
        systems: ['sitrack', 'sigere', 'geomap']
    },
    {
        id: 'backlog', name: 'Backlog de Reclamos Pendientes', indicator: 'Total de Órdenes de Trabajo Abiertas > 48hs',
        value: '243', unit: 'OTs', trend: 'down', gaugePercent: 65,
        systems: ['manantial', 'orion', 'apex']
    }
];

// ——— DATA: AI Chatbot Step 5 ———
const CHAT_DATA = [
    {
        question: "¿Cómo está el nivel de reclamos hoy?",
        answer: "El nivel de reclamos actual es de 14.2 por cada 1000 clientes. Se observa una tendencia a la baja del 8% respecto a la semana pasada.",
        miniDash: { title: "Tasa de Reclamos", val: "14.2", percent: 85 }
    },
    {
        question: "¿Existe algún riesgo operativo detectado?",
        answer: "Sí, el sistema SCADA y los sensores I2O han detectado una anomalía de presión en el Caudalímetro Sector 4. Los modelos predictivos indican un 75% de probabilidad de rotura de canal en las próximas 12 horas si el flujo supera los 150 l/s.",
        prediction: { text: "ALERTA: Posible desborde en Canal Colector Norte (75% riesgo)", type: "critical" }
    },
    {
        question: "¿Cuál es la proyección de cobranza para fin de mes?",
        answer: "Basado en los datos históricos de JDEdwards y la tendencia de los últimos 3 meses, la proyección de recaudación para este mes es de $4.2M, lo que representa un cumplimiento del 92% de la meta financiera.",
        miniDash: { title: "Proyección Cobranza", val: "$4.12M", percent: 92 }
    }
];

// ——— STATE ———
let currentStep = 1;
let currentPerspective = 0;
let isSimulating = false;
let gaugesAnimated = false;
let chatTyping = false;

// ——— INIT ———
document.addEventListener('DOMContentLoaded', () => {
    renderSourceSystems();
    renderDWFlow();
    renderBSCTabs();
    renderBSCContent(0);
    initBackgroundCanvas();
    navigateToStep(1);
});

// ——— NAVIGATION ———
function navigateToStep(step) {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.step-btn').forEach(btn => {
        const s = parseInt(btn.getAttribute('data-step'));
        btn.classList.remove('active', 'completed');
        if (s < step) btn.classList.add('completed');
        if (s === step) btn.classList.add('active');
    });

    const target = document.getElementById(`step-${step}`);
    if (target) {
        target.classList.add('active');
        target.style.animation = 'none';
        target.offsetHeight;
        target.style.animation = '';
    }

    currentStep = step;

    if ((step === 3 || step === 4) && !gaugesAnimated) {
        if (step === 4) renderCommandCenter();
        setTimeout(() => animateGauges(), 300);
        gaugesAnimated = true;
    } else if (step === 4) {
        renderCommandCenter();
        setTimeout(() => animateGauges(), 100);
    } else if (step === 5) {
        renderChatbot();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ——— STEP 1: RENDER SOURCE SYSTEMS ———
function renderSourceSystems() {
    const grid = document.getElementById('systems-grid');
    grid.innerHTML = SYSTEMS.map(sys => `
        <div class="system-card" style="--card-accent:${sys.color.main}">
            <span class="system-icon">${sys.icon}</span>
            <span class="system-name">${sys.name}</span>
            <span class="system-desc">${sys.desc}</span>
            <span class="system-category" style="--cat-color:${sys.color.main};--cat-bg:${sys.color.bg};--cat-border:${sys.color.border}">${sys.cat}</span>
        </div>
    `).join('');
}

// ——— STEP 2: RENDER DW FLOW ———
function renderDWFlow() {
    const flow = document.getElementById('dw-flow');
    const particles = '<div class="flow-particle"></div>'.repeat(5);
    flow.innerHTML = `
        <div class="flow-column flow-sources">
            <span class="flow-sources-title">Sistemas Fuente</span>
            <div class="mini-systems">
                ${SYSTEMS.slice(0, 15).map(s => `<div class="mini-sys" title="${s.name}: ${s.desc}">${s.icon}</div>`).join('')}
            </div>
        </div>
        <div class="flow-connector" id="fc-in">
            <span class="flow-label">ETL · Extracción</span>
            ${particles}
        </div>
        <div class="flow-column flow-dw">
            <div class="dw-node" id="dw-node">
                <span class="dw-node-icon">🏛️</span>
                <span class="dw-node-label">Data Warehouse</span>
                <span class="dw-node-sub">Fuente Única de Verdad</span>
            </div>
        </div>
        <div class="flow-connector" id="fc-out">
            <span class="flow-label">BI · Análisis</span>
            ${particles}
        </div>
        <div class="flow-column flow-output">
            <div class="output-node" id="output-node">
                <span class="output-icon">📊</span>
                <span class="output-label">BSC</span>
            </div>
            <span class="flow-output-title">Command Center</span>
        </div>
    `;
}

function simulateFlow() {
    const btn = document.getElementById('btn-simulate');
    if (isSimulating) { stopSimulation(); return; }
    isSimulating = true;
    btn.textContent = '⏹ Detener Simulación';
    btn.classList.add('simulating');

    const minis = document.querySelectorAll('.mini-sys');
    minis.forEach((m, i) => setTimeout(() => m.classList.add('active'), i * 50));

    setTimeout(() => document.getElementById('fc-in').classList.add('simulating'), minis.length * 50);
    setTimeout(() => document.getElementById('dw-node').classList.add('active'), minis.length * 50 + 800);
    setTimeout(() => document.getElementById('fc-out').classList.add('simulating'), minis.length * 50 + 1200);
    setTimeout(() => document.getElementById('output-node').classList.add('active'), minis.length * 50 + 2000);
}

function stopSimulation() {
    isSimulating = false;
    const btn = document.getElementById('btn-simulate');
    btn.textContent = '▶ Simular Flujo de Datos';
    btn.classList.remove('simulating');
    document.querySelectorAll('.mini-sys, .flow-connector, .dw-node, .output-node').forEach(el => el.classList.remove('active', 'simulating'));
}

// ——— STEP 3: RENDER BSC ———
function renderBSCTabs() {
    const tabs = document.getElementById('bsc-tabs');
    tabs.innerHTML = PERSPECTIVES.map((p, i) => `
        <button class="bsc-tab ${i === 0 ? 'active' : ''}" 
                style="--tab-bg:${p.bg};--tab-border:${p.border};--tab-color:${p.color};--tab-glow:${p.glow}" 
                onclick="switchPerspective(${i})">
            <span class="bsc-tab-icon">${p.icon}</span> ${p.name}
        </button>
    `).join('');
}

function switchPerspective(index) {
    currentPerspective = index;
    document.querySelectorAll('.bsc-tab').forEach((t, i) => t.classList.toggle('active', i === index));
    renderBSCContent(index);
    setTimeout(() => animateGauges(), 100);
}

function renderBSCContent(index) {
    const p = PERSPECTIVES[index];
    const CIRC = 2 * Math.PI * 38;
    const sysMap = {};
    SYSTEMS.forEach(s => sysMap[s.id] = s);

    document.getElementById('bsc-strategic-obj').innerHTML = `
        <div class="obj-label">Objetivo Estratégico — Perspectiva ${p.name}</div>
        <div class="obj-text">${p.strategic}</div>
    `;

    document.getElementById('bsc-cards').innerHTML = p.kpis.map(kpi => `
        <div class="kpi-card" style="--kpi-color:${p.color}">
            <div class="kpi-header">
                <svg class="kpi-gauge" viewBox="0 0 90 90">
                    <circle class="gauge-bg" cx="45" cy="45" r="38"/>
                    <circle class="gauge-fill" cx="45" cy="45" r="38" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC}" data-target="${CIRC * (1 - kpi.gaugePercent / 100)}"/>
                    <text class="gauge-value" x="45" y="42" fill="white">${kpi.value}</text>
                    <text class="gauge-label" x="45" y="55">${kpi.unit || kpi.target}</text>
                </svg>
                <div class="kpi-info">
                    <div class="kpi-objective">${kpi.objective}</div>
                    <div class="kpi-indicator">${kpi.indicator}</div>
                </div>
            </div>
            <div class="kpi-body">
                <div class="kpi-section-label">Iniciativa Estratégica</div>
                <div class="kpi-initiative">${kpi.initiative}</div>
                <div class="kpi-section-label">Sistemas / Fuentes de Datos</div>
                <div class="kpi-systems">
                    ${kpi.systems.map(sid => {
        const s = sysMap[sid];
        return s ? `<span class="kpi-system-tag"><span class="tag-icon">${s.icon}</span>${s.name}</span>` : '';
    }).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// ——— STEP 4: RENDER COMMAND CENTER ———
function renderCommandCenter() {
    const container = document.getElementById('management-dashboard');
    const CIRC = 2 * Math.PI * 38;
    const sysMap = {};
    SYSTEMS.forEach(s => sysMap[s.id] = s);

    container.innerHTML = `<div class="dashboard-grid">${MANAGEMENT_KPIS.map(kpi => `
        <div class="kpi-card management-card" style="--kpi-color: var(--accent-light)">
            <div class="kpi-header">
                <svg class="kpi-gauge" viewBox="0 0 90 90">
                    <circle class="gauge-bg" cx="45" cy="45" r="38"/>
                    <circle class="gauge-fill" cx="45" cy="45" r="38" stroke-dasharray="${CIRC}" stroke-dashoffset="${CIRC}" data-target="${CIRC * (1 - kpi.gaugePercent / 100)}"/>
                    <text class="gauge-value" x="45" y="42" fill="white">${kpi.value}</text>
                    <text class="gauge-label" x="45" y="55">${kpi.unit || ''}</text>
                </svg>
                <div class="kpi-info">
                    <div class="kpi-objective">${kpi.name}</div>
                    <div class="kpi-indicator" style="color: var(--text-secondary)">${kpi.indicator}</div>
                    <div class="kpi-trend ${kpi.trend}">${kpi.trend === 'up' ? '↗' : '↘'} Tendencia</div>
                </div>
            </div>
            <div class="kpi-body">
                <div class="kpi-section-label">Fuentes de Datos</div>
                <div class="kpi-systems">
                    ${kpi.systems.map(sid => {
        const s = sysMap[sid];
        return s ? `<span class="kpi-system-tag"><span class="tag-icon">${s.icon}</span>${s.name}</span>` : '';
    }).join('')}
                </div>
            </div>
        </div>`).join('')}</div>`;
}

// ——— STEP 5: AI INSIGHT CHATBOT ———
function renderChatbot() {
    const suggestions = document.getElementById('chat-suggestions');
    suggestions.innerHTML = CHAT_DATA.map((item, index) => `
        <div class="suggestion-chip" onclick="handleChatInteraction(${index})">${item.question}</div>
    `).join('');
}

function handleChatInteraction(index) {
    if (chatTyping) return;
    const data = CHAT_DATA[index];
    const win = document.getElementById('chat-window');

    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user';
    userMsg.innerHTML = `<div class="chat-bubble">${data.question}</div>`;
    win.appendChild(userMsg);
    win.scrollTop = win.scrollHeight;

    chatTyping = true;
    const typing = document.createElement('div');
    typing.className = 'chat-message ai';
    typing.innerHTML = `<div class="typing-indicator">Analizando Data Warehouse...</div>`;
    win.appendChild(typing);
    win.scrollTop = win.scrollHeight;

    setTimeout(() => {
        typing.remove();
        const aiMsg = document.createElement('div');
        aiMsg.className = 'chat-message ai';
        let content = `<div class="chat-bubble">${data.answer}</div>`;
        if (data.miniDash) {
            content += `<div class="mini-dash">
                <div class="mini-dash-header"><span class="mini-dash-title">${data.miniDash.title}</span><span class="mini-dash-val">${data.miniDash.val}</span></div>
                <div class="mini-dash-bar-container"><div class="mini-dash-bar" style="width:0%" id="bar-${index}"></div></div>
            </div>`;
        }
        if (data.prediction) {
            content += `<div class="prediction-box ${data.prediction.type}"><strong>PREDICCIÓN:</strong> ${data.prediction.text}</div>`;
        }
        aiMsg.innerHTML = content;
        win.appendChild(aiMsg);
        win.scrollTop = win.scrollHeight;
        if (data.miniDash) setTimeout(() => { document.getElementById(`bar-${index}`).style.width = `${data.miniDash.percent}%`; }, 100);
        chatTyping = false;
    }, 1200);
}

// ——— SHARED ANIMATIONS ———
function animateGauges() {
    document.querySelectorAll('.gauge-fill').forEach(circle => {
        circle.style.strokeDashoffset = circle.dataset.target;
    });
}

function initBackgroundCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];
    function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
    window.addEventListener('resize', resize);
    resize();
    for (let i = 0; i < 60; i++) particles.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.5 + 0.5 });
    function draw() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
            if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(0, 180, 216, 0.1)'; ctx.fill();
        });
        requestAnimationFrame(draw);
    }
    draw();
}
