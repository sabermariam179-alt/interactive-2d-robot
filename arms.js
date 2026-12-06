function drawArms(ctx, armAngle) {
    // --- الدراع الشمال ---
    ctx.save();
    ctx.translate(-55, -35); // مفصل الكتف الشمال
    ctx.rotate(armAngle * Math.PI / 180);

    // مفصل الكتف
    ctx.fillStyle = "#ff69b4";
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();

    // الدراع
    ctx.fillStyle = "#95a5a6";
    ctx.fillRect(-8, 0, 16, 70);

    // الكف (كماشة بسيطة)
    ctx.fillStyle = "#e74c3c";
    ctx.fillRect(-10, 70, 20, 12);
    ctx.restore();

    // --- الدراع اليمين ---
    ctx.save();
    ctx.translate(55, -35); // مفصل الكتف اليمين
    ctx.rotate(-armAngle * Math.PI / 180); // بيتحرك في الاتجاه المعاكس

    // مفصل الكتف
    ctx.fillStyle = "#ff69b4";
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.fill();

    // الدراع
    ctx.fillStyle = "#95a5a6";
    ctx.fillRect(-8, 0, 16, 70);

    // الكف
    ctx.fillStyle = "#e74c3c";
    ctx.fillRect(-10, 70, 20, 12);
    ctx.restore();
}
