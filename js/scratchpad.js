/* ==========================================================================
   PIZARRA DE CÁLCULO RÁPIDO (CANVAS TÁCTIL / MOUSE) - ASTROAULA
   ========================================================================== */
(function () {
    let drawing = false;
    let color = "#1e293b";

    function getCanvas() {
        return document.getElementById("scratchpad-canvas");
    }

    function getPos(canvas, e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
        const scaleX = canvas.width / rect.width;
        const scaleY = canvas.height / rect.height;
        return {
            x: (clientX - rect.left) * scaleX,
            y: (clientY - rect.top) * scaleY
        };
    }

    window.toggleScratchpad = function () {
        if (window.sfx) sfx.click();
        const panel = document.getElementById("scratchpad-panel");
        const btn = document.getElementById("btn-scratchpad");
        if (!panel) return;
        const willShow = panel.classList.contains("hidden");
        panel.classList.toggle("hidden", !willShow);
        if (btn) btn.classList.toggle("is-toggled", willShow);
    };

    window.setScratchColor = function (hex) {
        color = hex;
        if (window.sfx) sfx.click();
    };

    window.clearScratchpad = function () {
        const canvas = getCanvas();
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        if (window.sfx) sfx.click();
    };

    window.addEventListener("DOMContentLoaded", function () {
        const canvas = getCanvas();
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.lineWidth = 3;

        const startDraw = (e) => {
            e.preventDefault();
            drawing = true;
            const pos = getPos(canvas, e);
            ctx.strokeStyle = color;
            ctx.beginPath();
            ctx.moveTo(pos.x, pos.y);
        };

        const moveDraw = (e) => {
            if (!drawing) return;
            e.preventDefault();
            const pos = getPos(canvas, e);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        };

        const endDraw = () => {
            if (!drawing) return;
            drawing = false;
            ctx.closePath();
        };

        canvas.addEventListener("mousedown", startDraw);
        canvas.addEventListener("mousemove", moveDraw);
        window.addEventListener("mouseup", endDraw);

        canvas.addEventListener("touchstart", startDraw, { passive: false });
        canvas.addEventListener("touchmove", moveDraw, { passive: false });
        window.addEventListener("touchend", endDraw);
    });
})();
