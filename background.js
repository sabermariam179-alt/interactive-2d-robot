function drawBackground(ctx, canvas) {
    // 1. السماء
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. نجوم بسيطة في الخلفية
    ctx.fillStyle = "#ffffff";
    const stars = [
        [80, 60], [200, 100], [350, 50], [500, 90], [680, 40], [740, 120]
    ];
    stars.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
    });

    // 3. الأرضية (المنصة)
    ctx.fillStyle = "#16213e";
    ctx.fillRect(0, 380, canvas.width, canvas.height - 380);

    // خط فاصل نيون للأرضية
    ctx.strokeStyle = "#e94560";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 380);
    ctx.lineTo(canvas.width, 380);
    ctx.stroke();

    // 4. خطوط أرضية لإعطاء إحساس بالعمق والحركة
    ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 380);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
}
