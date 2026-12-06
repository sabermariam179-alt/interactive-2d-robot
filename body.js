function drawBody(ctx) {
    // 1. الرقبة
    ctx.fillStyle = "#7f8c8d";
    ctx.fillRect(-15, -65, 30, 20);

    // 2. الجسم الرئيسي (الجذع)
    ctx.fillStyle = "#2c3e50";
    ctx.strokeStyle = "#ecf0f1";
    ctx.lineWidth = 2;
    ctx.fillRect(-45, -45, 90, 100);
    ctx.strokeRect(-45, -45, 90, 100);

    // 3. شاشة طاقة على الصدر
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(-25, -25, 50, 35);

    // خط نبض داخل الشاشة
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-20, -7);
    ctx.lineTo(-8, -7);
    ctx.lineTo(-2, -18);
    ctx.lineTo(5, 3);
    ctx.lineTo(12, -7);
    ctx.lineTo(20, -7);
    ctx.stroke();

    // 4. أزرار تحكم أسفل الصدر
    ctx.fillStyle = "#f1c40f";
    ctx.beginPath();
    ctx.arc(-20, 30, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#2ecc71";
    ctx.beginPath();
    ctx.arc(0, 30, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e74c3c";
    ctx.beginPath();
    ctx.arc(20, 30, 5, 0, Math.PI * 2);
    ctx.fill();
}
