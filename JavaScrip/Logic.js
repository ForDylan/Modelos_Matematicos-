// === GENERADOR LCG ===
document.getElementById("generate").addEventListener("click", () => {
    const seed = parseInt(document.getElementById("seed").value);
    const a = parseInt(document.getElementById("a").value);
    const c = parseInt(document.getElementById("c").value);
    const m = parseInt(document.getElementById("m").value);
    const n = parseInt(document.getElementById("n").value);

    if (isNaN(seed) || isNaN(a) || isNaN(c) || isNaN(m) || isNaN(n)) {
        alert("⚠️ Por favor, ingresa solo valores numéricos válidos.");
        return;
    }

    let x = seed;
    const data = [];
    const tbody = document.querySelector("#resultTable tbody");
    tbody.innerHTML = "";

    for (let i = 0; i < n; i++) {
        x = (a * x + c) % m;
        const r = (x / (m - 1)).toFixed(4);
        data.push(r);
        tbody.innerHTML += `<tr><td>${i + 1}</td><td>${x}</td><td>${r}</td></tr>`;
    }

    renderChart(data);
});

// === GRÁFICO LINEAL ===
let chartInstance;
function renderChart(data) {
    const ctx = document.getElementById("chart").getContext("2d");
    if (chartInstance) chartInstance.destroy();

    chartInstance = new Chart(ctx, {
        type: "line",
        data: {
            labels: data.map((_, i) => i + 1),
            datasets: [{
                label: "Valores Generados",
                data: data,
                borderColor: "#ff4b4b",
                borderWidth: 2,
                fill: true,
                backgroundColor: "rgba(255, 75, 75, 0.1)",
                tension: 0.3,
                pointRadius: 3,
                pointBackgroundColor: "#ff4b4b"
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: "#e0e0e0" } }
            },
            scales: {
                x: {
                    ticks: { color: "#bbb" },
                    grid: { color: "rgba(255,255,255,0.05)" }
                },
                y: {
                    min: 0, max: 1,
                    ticks: { color: "#bbb" },
                    grid: { color: "rgba(255,255,255,0.08)" }
                }
            }
        }
    });
}

// === FONDO GALÁCTICO INTERACTIVO ===
const canvas = document.getElementById("particles-bg");
const ctx = canvas.getContext("2d");

let particles = [];
let mouse = { x: null, y: null, radius: 100 };

// Ajustar tamaño al cambiar ventana
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

// Posición del mouse
window.addEventListener("mousemove", e => {
    mouse.x = e.x;
    mouse.y = e.y;
});
window.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
});

// Crear partículas
for (let i = 0; i < 100; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 0.5,
        dx: (Math.random() - 0.5) * 0.8,
        dy: (Math.random() - 0.5) * 0.8,
    });
}

// Dibujar y animar
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dibujar conexiones entre partículas cercanas
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 110) {
                ctx.strokeStyle = `rgba(255, 60, 60, ${1 - dist / 110})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }

    // Actualizar partículas
    for (let p of particles) {
        // Movimiento natural
        p.x += p.dx;
        p.y += p.dy;

        // Rebote en los bordes
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

        // Interacción con el mouse
        if (mouse.x && mouse.y) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < mouse.radius) {
                const angle = Math.atan2(dy, dx);
                const repel = (mouse.radius - dist) / mouse.radius;
                p.x -= Math.cos(angle) * repel * 3;
                p.y -= Math.sin(angle) * repel * 3;
            }
        }

        // Dibujo de partícula
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 80, 80, 0.85)";
        ctx.fill();
    }

    requestAnimationFrame(animate);
}
animate();
