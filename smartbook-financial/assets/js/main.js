/**
 * SmartBook CDI - Controlador Central de Pestañas Naturales, Datos y Modals Expandidos
 */

// Repositorio de datos fluidos y limpios sin numeraciones ni etiquetas cruzadas
const tabContentData = {
    inversion: {
        title: "Inversión Inicial",
        text: "Reúne todo el dinero que se necesita para diseñar, programar y lanzar la aplicación móvil. Aquí entran las horas de trabajo dedicadas al diseño visual de las pantallas, la programación del código nativo en Kotlin, las pruebas de rendimiento en diferentes emuladores, la configuración de la seguridad para proteger los datos y el pago de la licencia para poder publicar la aplicación en la tienda de Google Play Store."
    },
    costos: {
        title: "Costos de Operación",
        text: "Son los gastos fijos necesarios para mantener la aplicación al aire y funcionando de forma fluida. Contempla el soporte técnico preventivo para corregir cualquier fallo del código, el monitoreo del backend y el pago de los servidores cloud para almacenar y sincronizar los datos de los libros y usuarios del Centro de Idiomas de CECAR en tiempo real. Suben de forma escalonada: Año 1: $25M, Año 2: $30M y Año 3: $35M."
    },
    ingresos: {
        title: "Proyección de Ingresos",
        text: "Estima el dinero que entrará a la institución gracias a la utilización del software móvil. Tomando como base la métrica oficial de usuarios activos que acceden a los servicios del Centro de Idiomas bajo el pago de una anualidad de $50.000 COP, los ingresos brutos crecen a medida que se masifica la app: Año 1: $50M (1.000 usuarios), Año 2: $100M (2.000 usuarios) y Año 3: $175M (3.500 usuarios)."
    },
    indicadores: {
        title: "Indicadores de Rentabilidad",
        text: "Representan las herramientas contables que usamos para comprobar de manera matemática si la inversión conviene. El Valor Presente Neto (VPN) traslada las ganancias del futuro a pesos del presente para medir la creación de valor real. Por otro lado, la Tasa Interna de Retorno (TIR) calcula el rendimiento porcentual interno para compararlo con la tasa mínima esperada del 10%."
    }
};

document.addEventListener("DOMContentLoaded", function() {
    
    // ==========================================
    // 1. ANIMACIONES DE CARGA AL HACER SCROLL
    // ==========================================
    const sections = document.querySelectorAll('.content-section, .simulador-section');
    
    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: "0px"
    };

    const sectionObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('fade-in-section');
                observer.unobserve(entry.target); // Solo anima una vez
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ==========================================
    // 2. MANEJO DE PESTAÑAS HORIZONTALES (TABS)
    // ==========================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const contentBox = document.getElementById('tab-content-box');

    if(tabButtons.length > 0 && contentBox) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');

                const targetTab = this.getAttribute('data-tab');
                const data = tabContentData[targetTab];

                if(data) {
                    contentBox.style.opacity = 0;
                    contentBox.style.transform = "translateY(10px)";
                    contentBox.style.transition = "all 0.25s ease";
                    
                    setTimeout(() => {
                        contentBox.innerHTML = `
                            <h3>${data.title}</h3>
                            <p>${data.text}</p>
                        `;
                        contentBox.style.opacity = 1;
                        contentBox.style.transform = "translateY(0)";
                    }, 250);
                }
            });
        });
    }

    // ==========================================
    // 3. CONTROL DE MODALS EMERGENTES INTERACTIVOS
    // ==========================================
    const configuracionModals = [
        { triggerId: 'trigger-inversion', modalId: 'modal-inversion' },
        { triggerId: 'trigger-costos', modalId: 'modal-costos' },
        { triggerId: 'trigger-vpn', modalId: 'modal-vpn' },
        { triggerId: 'trigger-tir', modalId: 'modal-tir' }
    ];

    configuracionModals.forEach(cfg => {
        const trigger = document.getElementById(cfg.triggerId);
        const modal = document.getElementById(cfg.modalId);

        if(trigger && modal) {
            trigger.addEventListener('click', function() {
                modal.classList.add('active');
            });

            const closeBtn = modal.querySelector('.modal-close-btn');
            if(closeBtn) {
                closeBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    modal.classList.remove('active');
                });
            }

            modal.addEventListener('click', function(e) {
                if(e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        }
    });

    // ==========================================
    // 4. MOTOR FINANCIERO (MÓVIL CORPORATIVO)
    // ==========================================
    const INVERSION_TOTAL = 120000000;
    const TASA_OPORTUNIDAD = 0.10; 
    
    const ingresosArray = [50000000, 100000000, 175000000]; 
    const costosArray = [25000000, 30000000, 35000000];    
    const flujosNetosArray = [25000000, 70000000, 140000000]; 

    // Ecuación exacta de Valor Presente Neto (VPN)
    let vpnCalculado = -INVERSION_TOTAL;
    for (let i = 0; i < flujosNetosArray.length; i++) {
        vpnCalculado += flujosNetosArray[i] / Math.pow(1 + TASA_OPORTUNIDAD, i + 1);
    }

    // Algoritmo por bisección para resolver la TIR
    const calcularTirMetodo = (inversion, flujos) => {
        let min = 0.0, max = 5.0, tir = 0.0;
        for (let i = 0; i < 100; i++) {
            tir = (min + max) / 2;
            let vpnEval = -inversion;
            for (let t = 0; t < flujos.length; t++) {
                vpnEval += flujos[t] / Math.pow(1 + tir, t + 1);
            }
            if (Math.abs(vpnEval) < 0.001) return tir;
            if (vpnEval > 0) min = tir; else max = tir;
        }
        return tir;
    };
    const tirCalculada = calcularTirMetodo(INVERSION_TOTAL, flujosNetosArray);

    const formatCOP = (valor) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(valor);

    // Inyectar datos principales en las KPI Cards
    if(document.getElementById("kpi-inversion")) document.getElementById("kpi-inversion").textContent = formatCOP(INVERSION_TOTAL);
    if(document.getElementById("kpi-costos")) document.getElementById("kpi-costos").textContent = formatCOP(costosArray[0]);
    if(document.getElementById("kpi-vpn")) document.getElementById("kpi-vpn").textContent = formatCOP(vpnCalculado);
    if(document.getElementById("kpi-tir")) document.getElementById("kpi-tir").textContent = `${(tirCalculada * 100).toFixed(2)}%`;

    // Inyectar datos internos dentro de los Modals
    if(document.getElementById("modal-txt-vpn")) document.getElementById("modal-txt-vpn").textContent = formatCOP(vpnCalculado);
    if(document.getElementById("modal-txt-tir")) document.getElementById("modal-txt-tir").textContent = `${(tirCalculada * 100).toFixed(2)}% Anual`;

    // ==========================================
    // 5. INYECCIÓN DE LA MATRIZ DE CAJA MULTIANUAL
    // ==========================================
    const tableBody = document.getElementById("table-flows-body");
    if(tableBody) {
        tableBody.innerHTML = "";
        
        // Fila Inicial Año 0 (Desembolso de Inversión)
        tableBody.innerHTML += `
            <tr>
                <td><strong>Año 0</strong></td>
                <td style="color:var(--text-secondary);">$0</td>
                <td>${formatCOP(INVERSION_TOTAL)}</td>
                <td style="color:var(--primary-red); font-weight:600;">-${formatCOP(INVERSION_TOTAL)}</td>
            </tr>
        `;

        // Filas operativas del horizonte (Años 1 a 3)
        for (let i = 0; i < 3; i++) {
            tableBody.innerHTML += `
                <tr>
                    <td>Año ${i + 1}</td>
                    <td>${formatCOP(ingresosArray[i])}</td>
                    <td>${formatCOP(costosArray[i])}</td>
                    <td style="color:var(--accent-green); font-weight:600;">${formatCOP(flujosNetosArray[i])}</td>
                </tr>
            `;
        }
    }

    // ==========================================
    // 6. INYECCIÓN GRÁFICA DE VECTORES EN EL DIAGRAMA
    // ==========================================
    const barsContainer = document.getElementById("chart-bars-container");
    if(barsContainer) {
        barsContainer.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; width:50px; position:relative;">
                <span style="font-size:0.7rem; font-weight:700; color:var(--primary-red); position:absolute; top:0;">-120M</span>
                <div class="vector-arrow-bar bar-down"></div>
                <span style="font-size:0.7rem; color:var(--text-secondary); margin-top:4px;">Año 0</span>
            </div>
        `;
        
        const labelM = ["25M", "70M", "140M"];
        for (let i = 0; i < 3; i++) {
            barsContainer.innerHTML += `
                <div style="display:flex; flex-direction:column; align-items:center; width:50px; position:relative;">
                    <span style="font-size:0.7rem; font-weight:700; color:var(--accent-green); position:absolute; bottom:65px;">+${labelM[i]}</span>
                    <div class="vector-arrow-bar bar-up"></div>
                    <span style="font-size:0.7rem; color:var(--text-secondary); margin-top:4px;">Año ${i + 1}</span>
                </div>
            `;
        }
    }

    // ==========================================
    // 7. EMISIÓN DEL VEREDICTO DE INVERSIÓN
    // ==========================================
    const vText = document.getElementById("veredicto-text");
    const vDesc = document.getElementById("veredicto-desc");
    const vIcon = document.getElementById("veredicto-icon");

    if (vText && vDesc && vIcon) {
        if (vpnCalculado > 0 && tirCalculada > TASA_OPORTUNIDAD) {
            vIcon.textContent = "check_circle";
            vIcon.style.color = "var(--accent-green)";
            vText.textContent = "Alternativa Viable · Proyecto Aceptado";
            vDesc.innerHTML = `De acuerdo con los criterios financieros evaluados en la asignatura, el desarrollo de la aplicación móvil **es completamente viable y rentable** ya que el VPN arroja un saldo positivo de ${formatCOP(vpnCalculado)}. Así mismo, la rentabilidad interna del ${(tirCalculada * 100).toFixed(2)}% supera con creces el 10.00% mínimo esperado por la institución, lo que demuestra que modernizar el Centro de Idiomas con el ecosistema SmartBook es una decisión estratégica excelente.`;
        }
    }
});