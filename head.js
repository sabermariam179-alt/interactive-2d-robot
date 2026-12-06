function drawHead(ctx, headAngle) {
    ctx.save();
    // نقل نقطة الارتكاز لمنتصف الرقبة عشان الرأس تلف صح
    ctx.translate(0, -65);
    ctx.rotate(headAngle * Math.PI / 180);

    // 1. الهوائي (Antenna)
    ctx.strokeStyle = "#bdc3c7";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -55);
    ctx.lineTo(0, -75);
    ctx.stroke();

    ctx.fillStyle = "#ff69b4";
    ctx.beginPath();
    ctx.arc(0, -78, 6, 0, Math.PI * 2);
    ctx.fill();

    // 2. صندوق الرأس
    ctx.fillStyle = "#34495e";
    ctx.strokeStyle = "#ecf0f1";
    ctx.lineWidth = 2;
    ctx.fillRect(-35, -55, 70, 55);
    ctx.strokeRect(-35, -55, 70, 55);

    // 3. العيون
    ctx.fillStyle = "#00f2fe";
    ctx.beginPath();
    ctx.arc(-15, -32, 8, 0, Math.PI * 2); // عين شمال
    ctx.arc(15, -32, 8, 0, Math.PI * 2);  // عين يمين
    ctx.fill();

    // 4. الفم
    ctx.fillStyle = "#ecf0f1";
    ctx.fillRect(-15, -14, 30, 6);

    ctx.restore();
}
